import { correctHeight } from './layoutHelpers';

export function ensureGlobalJQuery() {
  if (window.jQuery?.fn) {
    return Promise.resolve(window.jQuery);
  }

  return new Promise((resolve) => {
    const script = document.createElement('script');
    script.src = '/js/jquery-3.1.1.min.js';
    script.onload = () => resolve(window.jQuery);
    script.onerror = () => {
      console.error('Failed to load jQuery from /js/jquery-3.1.1.min.js');
      resolve();
    };
    document.head.appendChild(script);
  });
}

export function initBootstrapDropdowns(container) {
  const $ = window.jQuery;
  if (!$?.fn?.dropdown) return;

  const $scope = container ? $(container) : $(document);
  $scope.find('.dropdown-toggle').each(function initDropdown() {
    const $toggle = $(this);
    if (!$toggle.data('bs.dropdown')) {
      $toggle.dropdown();
    }
  });
}

export function initPageContent(container) {
  const $ = window.jQuery;
  if (!$) return;

  const $c = container ? $(container) : $('.inspinia-html-page');

  $c.find('.collapse-link')
    .off('click.inspinia-page')
    .on('click.inspinia-page', function onCollapseClick(e) {
      e.preventDefault();
      const ibox = $(this).closest('div.ibox');
      const button = $(this).find('i');
      const content = ibox.children('.ibox-content');
      content.slideToggle(200);
      button.toggleClass('fa-chevron-up').toggleClass('fa-chevron-down');
      ibox.toggleClass('').toggleClass('border-bottom');
      setTimeout(() => {
        if ($.plot) {
          ibox.resize();
        }
        ibox.find('[id^=map-]').resize();
      }, 50);
    });

  $c.find('.close-link')
    .off('click.inspinia-page')
    .on('click.inspinia-page', function onCloseClick(e) {
      e.preventDefault();
      $(this).closest('div.ibox').remove();
    });

  $c.find('.fullscreen-link')
    .off('click.inspinia-page')
    .on('click.inspinia-page', function onFullscreenClick(e) {
      e.preventDefault();
      const ibox = $(this).closest('div.ibox');
      const button = $(this).find('i');
      $('body').toggleClass('fullscreen-ibox-mode');
      button.toggleClass('fa-expand').toggleClass('fa-compress');
      ibox.toggleClass('fullscreen');
      setTimeout(() => {
        $(window).trigger('resize');
      }, 100);
    });

  $c.find('[data-toggle="tooltip"]').tooltip({ container: 'body' });
  initBootstrapDropdowns($c[0]);
  correctHeight();
}
