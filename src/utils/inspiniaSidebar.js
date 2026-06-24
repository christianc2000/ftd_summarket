import { correctHeight } from './layoutHelpers';

function localStorageSupport() {
  return 'localStorage' in window && window.localStorage !== null;
}

function destroySlimScroll(selector) {
  const $ = window.jQuery;
  if (!$?.fn?.slimScroll) return;

  $(selector).each(function destroy() {
    try {
      $(this).slimScroll({ destroy: true });
    } catch {
      // not initialized
    }
  });
}

function initSidebarSlimScroll() {
  const $ = window.jQuery;
  if (!$?.fn?.slimScroll) return;

  const body = $('body');
  if (body.hasClass('fixed-sidebar') || body.hasClass('canvas-menu')) {
    destroySlimScroll('.sidebar-collapse');
    $('.sidebar-collapse').slimScroll({
      height: '100%',
      railOpacity: 0.9,
      wheelStep: 10,
    });
  }
}

function applySkinFromLocalStorage() {
  const $ = window.jQuery;
  if (!$ || !localStorageSupport()) return;

  const body = $('body');
  const collapse = localStorage.getItem('collapse_menu');
  const fixedsidebar = localStorage.getItem('fixedsidebar');
  const fixednavbar = localStorage.getItem('fixednavbar');
  const boxedlayout = localStorage.getItem('boxedlayout');
  const fixedfooter = localStorage.getItem('fixedfooter');

  if (fixedsidebar === 'on') {
    body.addClass('fixed-sidebar');
  }

  if (collapse === 'on' && !body.hasClass('body-small')) {
    body.addClass('mini-navbar');
  }

  if (fixednavbar === 'on') {
    $('.navbar-static-top').removeClass('navbar-static-top').addClass('navbar-fixed-top');
    body.addClass('fixed-nav');
  }

  if (boxedlayout === 'on') {
    body.addClass('boxed-layout');
  }

  if (fixedfooter === 'on') {
    $('.footer').addClass('fixed');
  }
}

function applySummarketSidebarLayout() {
  const $ = window.jQuery;
  if (!$) return;

  const body = $('body');
  body.removeClass('fixed-sidebar', 'canvas-menu');

  if (localStorageSupport() && localStorage.getItem('collapse_menu') === 'on' && !body.hasClass('body-small')) {
    body.addClass('mini-navbar');
  }
}

export function initInspiniaSidebar(options = {}) {
  const $ = window.jQuery;
  if (!$?.fn?.metisMenu) return;

  if (options.summarket) {
    applySummarketSidebarLayout();
  } else {
    applySkinFromLocalStorage();
  }

  const $menu = $('#side-menu');
  if (!$menu.length) return;

  try {
    $menu.metisMenu('dispose');
  } catch {
    // first init
  }

  const sideMenu = $menu.metisMenu();
  $menu.off('shown.metisMenu.inspinia').on('shown.metisMenu.inspinia', () => {
    correctHeight();
    initSidebarSlimScroll();
  });

  initSidebarSlimScroll();
  correctHeight();

  return sideMenu;
}

export function teardownInspiniaSidebar() {
  const $ = window.jQuery;
  if (!$) return;

  $('#side-menu').off('shown.metisMenu.inspinia');
  try {
    $('#side-menu').metisMenu('dispose');
  } catch {
    // ignore
  }
  destroySlimScroll('.sidebar-collapse');
}
