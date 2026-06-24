export function correctHeight() {
  const $ = window.jQuery;
  if (!$) return;

  const pageWrapper = $('#page-wrapper');
  const navbarHeight = $('nav.navbar-default').height();
  let wrapperHeight = pageWrapper.height();

  if (navbarHeight > wrapperHeight) {
    pageWrapper.css('min-height', `${navbarHeight}px`);
  }

  if (navbarHeight <= wrapperHeight) {
    if (navbarHeight < $(window).height()) {
      pageWrapper.css('min-height', `${$(window).height()}px`);
    } else {
      pageWrapper.css('min-height', `${navbarHeight}px`);
    }
  }

  if ($('body').hasClass('fixed-nav')) {
    if (navbarHeight > wrapperHeight) {
      pageWrapper.css('min-height', `${navbarHeight}px`);
    } else {
      pageWrapper.css('min-height', `${$(window).height() - 60}px`);
    }
  }
}

export function detectBody() {
  const $ = window.jQuery;
  if (!$) return;

  if ($(document).width() < 769) {
    $('body').addClass('body-small');
  } else {
    $('body').removeClass('body-small');
  }
}

export function smoothlyMenu() {
  const $ = window.jQuery;
  if (!$) return;

  if (!$('body').hasClass('mini-navbar') || $('body').hasClass('body-small')) {
    $('#side-menu').hide();
    setTimeout(() => {
      $('#side-menu').fadeIn(400);
    }, 200);
  } else if ($('body').hasClass('fixed-sidebar')) {
    $('#side-menu').hide();
    setTimeout(() => {
      $('#side-menu').fadeIn(400);
    }, 100);
  } else {
    $('#side-menu').removeAttr('style');
  }
}

export function bindLayoutHelpers() {
  const $ = window.jQuery;
  if (!$) return;

  $(window)
    .off('load.inspinia resize.inspinia')
    .on('load.inspinia resize.inspinia', () => {
      correctHeight();
      detectBody();
    });

  $('.metismenu a')
    .off('click.inspinia')
    .on('click.inspinia', () => {
      setTimeout(correctHeight, 300);
    });
}
