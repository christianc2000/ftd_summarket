import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import rightSidebarHtml from './RightSidebar.html?raw';
import smallChatHtml from './smallChat.html?raw';

function initSlimScroll($el, options) {
  const $ = window.jQuery;
  if (!$?.fn?.slimScroll || !$el.length) return;

  try {
    $el.slimScroll({ destroy: true });
  } catch {
    // slimScroll not initialized yet
  }
  $el.slimScroll(options);
}

export default function RightSidebar({ showSmallChat = false }) {
  const location = useLocation();

  useEffect(() => {
    const $ = window.jQuery;
    if (!$) return undefined;

    const onOpenSmallChat = (event) => {
      event.preventDefault();
      event.stopPropagation();
      const $link = $(event.currentTarget);
      $link.children('i').toggleClass('fa-comments').toggleClass('fa-times');
      $('.small-chat-box').toggleClass('active');
    };

    $(document).on('click.rsidebar-chat', '.open-small-chat', onOpenSmallChat);

    return () => {
      $(document).off('click.rsidebar-chat');
    };
  }, [showSmallChat]);

  useEffect(() => {
    const $ = window.jQuery;
    if (!$) return;

    $('#right-sidebar').removeClass('sidebar-open');
    $('.small-chat-box').removeClass('active');

    const $sidebar = $('#right-sidebar .sidebar-container');
    initSlimScroll($sidebar, {
      height: '100%',
      railOpacity: 0.4,
      wheelStep: 10,
    });

    if (showSmallChat) {
      initSlimScroll($('.small-chat-box .content'), {
        height: '234px',
        railOpacity: 0.4,
      });
    }

    $('#right-sidebar a[data-toggle="tab"]')
      .off('click.rsidebar-tab')
      .on('click.rsidebar-tab', function onTabClick(event) {
        event.preventDefault();
        $(this).tab('show');
      });
  }, [location.pathname, showSmallChat]);

  return (
    <div>
      {showSmallChat ? (
        <div dangerouslySetInnerHTML={{ __html: smallChatHtml }} />
      ) : null}
      <div dangerouslySetInnerHTML={{ __html: rightSidebarHtml }} />
    </div>
  );
}
