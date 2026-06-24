import { useEffect, useRef } from 'react';
import { ensureGlobalJQuery, initPageContent } from '../../utils/pagePlugins';

const loadedScripts = {};
const loadedStyles = {};

function isInitScript(src) {
  return /\/demo\//.test(src) || /-demo\.js$/.test(src);
}

function loadStyle(href) {
  const normalized = href.replace(/^\//, '');
  if (loadedStyles[normalized]) {
    return Promise.resolve();
  }

  return new Promise((resolve) => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = `/${normalized}`;
    link.onload = () => {
      loadedStyles[normalized] = true;
      resolve();
    };
    link.onerror = () => resolve();
    document.head.appendChild(link);
  });
}

function loadScript(src) {
  const normalized = src.replace(/^\//, '');

  return ensureGlobalJQuery().then(($) => {
    if (!$) return undefined;

    if (isInitScript(normalized)) {
      return $.getScript(`/${normalized}`).catch(() => undefined);
    }

    if (loadedScripts[normalized]) {
      return Promise.resolve();
    }

    return new Promise((resolve) => {
      const script = document.createElement('script');
      script.src = `/${normalized}`;
      script.onload = () => {
        loadedScripts[normalized] = true;
        resolve();
      };
      script.onerror = () => resolve();
      document.body.appendChild(script);
    });
  });
}

function loadAssets(meta) {
  const css = meta.linkHrefs ?? [];
  const scripts = meta.scriptSrcs ?? [];

  return ensureGlobalJQuery()
    .then(() =>
      css.reduce((chain, href) => chain.then(() => loadStyle(href)), Promise.resolve()),
    )
    .then(() =>
      scripts.reduce((chain, src) => chain.then(() => loadScript(src)), Promise.resolve()),
    );
}

function unwrapReadyWrapper(code) {
  if (!code) return code;

  const patterns = [
    /^\s*\$\(\s*document\s*\)\.ready\s*\(\s*function\s*\(\s*\)\s*\{([\s\S]*)\}\s*\)\s*;?\s*$/,
    /^\s*\$\(\s*function\s*\(\s*\)\s*\{([\s\S]*)\}\s*\)\s*;?\s*$/,
  ];

  for (const pattern of patterns) {
    const match = code.match(pattern);
    if (match) return match[1];
  }

  return code;
}

function runInlineScript(code, container) {
  if (!code?.trim()) return;

  const $ = window.jQuery;
  if (!$) {
    console.warn('HtmlPage: jQuery not available for inline script');
    return;
  }

  const body = unwrapReadyWrapper(code);

  try {
    const fn = new Function('$', 'jQuery', 'container', body);
    fn($, $, container);
  } catch (error) {
    console.warn('HtmlPage script error:', error);
  }
}

function refreshCharts(container) {
  const $ = window.jQuery;
  if (!$) return;

  const $root = container ? $(container) : $('.inspinia-html-page');

  $root.find('.flot-chart-content').each(function refreshPlot() {
    const $el = $(this);
    const plot = $el.data('plot');
    if (plot?.resize) {
      plot.resize();
      plot.setupGrid();
      plot.draw();
    }
  });

  $(window).trigger('resize');
}

export default function HtmlPage({ content, meta = {} }) {
  const containerRef = useRef(null);
  const bodyClassesRef = useRef(null);

  useEffect(() => {
    let initTimer;
    let resizeTimer;
    let cancelled = false;

    loadAssets(meta).then(() => {
      if (cancelled) return undefined;

      if (meta.bodyClass && window.jQuery) {
        bodyClassesRef.current = meta.bodyClass;
        window.jQuery('body').addClass(meta.bodyClass);
      }

      return new Promise((resolve) => {
        initTimer = setTimeout(resolve, 50);
      });
    }).then(() => {
      if (cancelled) return;

      const container = containerRef.current;

      if (meta.inlineScript) {
        runInlineScript(meta.inlineScript, container);
      }

      if (container) {
        initPageContent(container);
      }

      resizeTimer = setTimeout(() => {
        refreshCharts(container);
      }, 150);
    });

    return () => {
      cancelled = true;
      clearTimeout(initTimer);
      clearTimeout(resizeTimer);

      if (bodyClassesRef.current && window.jQuery) {
        window.jQuery('body').removeClass(bodyClassesRef.current);
        bodyClassesRef.current = null;
      }
    };
  }, [content, meta]);

  return (
    <div
      ref={containerRef}
      className="inspinia-html-page"
      dangerouslySetInnerHTML={{ __html: content }}
    />
  );
}
