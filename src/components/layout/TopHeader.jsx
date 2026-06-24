import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { correctHeight, smoothlyMenu } from '../../utils/layoutHelpers';

export default function TopHeader({ whiteBg = false }) {
  const navRef = useRef(null);
  const [openMenu, setOpenMenu] = useState(null);

  useEffect(() => {
    const onDocumentClick = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setOpenMenu(null);
      }
    };

    document.addEventListener('click', onDocumentClick);
    return () => document.removeEventListener('click', onDocumentClick);
  }, []);

  const onMinimalize = useCallback((event) => {
    event.preventDefault();
    const $ = window.jQuery;
    if (!$) return;

    $('body').toggleClass('mini-navbar');
    smoothlyMenu();
    setTimeout(() => {
      correctHeight();
      $(window).trigger('resize');
    }, 400);
  }, []);

  const onRightSidebarToggle = useCallback((event) => {
    event.preventDefault();
    event.stopPropagation();
    window.jQuery?.('#right-sidebar').toggleClass('sidebar-open');
  }, []);

  const toggleMenu = useCallback((menu, event) => {
    event.preventDefault();
    event.stopPropagation();
    setOpenMenu((current) => (current === menu ? null : menu));
  }, []);

  const menuClass = (menu) => `dropdown${openMenu === menu ? ' open show' : ''}`;
  const navClass = `navbar navbar-static-top${whiteBg ? ' white-bg' : ''}`;

  return (
    <div className="row border-bottom">
      <nav ref={navRef} className={navClass} role="navigation" style={{ marginBottom: 0 }}>
        <div className="navbar-header">
          <button
            type="button"
            className="navbar-minimalize minimalize-styl-2 btn btn-primary"
            onClick={onMinimalize}
          >
            <i className="fa fa-bars" />
          </button>
          <form role="search" className="navbar-form-custom" onSubmit={(event) => event.preventDefault()}>
            <div className="form-group">
              <input
                type="text"
                placeholder="Search for something..."
                className="form-control"
                name="top-search"
                id="top-search"
              />
            </div>
          </form>
        </div>
        <ul className="nav navbar-top-links navbar-right">
          <li className="welcome-item">
            <span className="m-r-sm text-muted welcome-message">Welcome to Summarket.</span>
          </li>
          <li className={menuClass('messages')}>
            <a className="dropdown-toggle count-info" href="#" onClick={(event) => toggleMenu('messages', event)}>
              <i className="fa fa-envelope" /> <span className="label label-warning">16</span>
            </a>
            <ul className="dropdown-menu dropdown-messages dropdown-menu-right">
              <li>
                <div className="dropdown-messages-box">
                  <Link className="dropdown-item float-left" to="/app/profile">
                    <img alt="user" className="rounded-circle" src="/img/a7.jpg" />
                  </Link>
                  <div className="media-body">
                    <small className="float-right">46h ago</small>
                    <strong>Mike Loreipsum</strong> started following <strong>Monica Smith</strong>.
                    <br />
                    <small className="text-muted">3 days ago at 7:58 pm</small>
                  </div>
                </div>
              </li>
              <li className="dropdown-divider" />
              <li>
                <div className="text-center link-block">
                  <Link to="/mailbox/inbox" className="dropdown-item">
                    <i className="fa fa-envelope" /> <strong>Read All Messages</strong>
                  </Link>
                </div>
              </li>
            </ul>
          </li>
          <li className={menuClass('alerts')}>
            <a className="dropdown-toggle count-info" href="#" onClick={(event) => toggleMenu('alerts', event)}>
              <i className="fa fa-bell" /> <span className="label label-primary">8</span>
            </a>
            <ul className="dropdown-menu dropdown-alerts">
              <li>
                <Link to="/mailbox/inbox" className="dropdown-item">
                  <div>
                    <i className="fa fa-envelope fa-fw" /> You have 16 messages
                    <span className="float-right text-muted small">4 minutes ago</span>
                  </div>
                </Link>
              </li>
              <li className="dropdown-divider" />
              <li>
                <div className="text-center link-block">
                  <Link to="/ui/notifications_tooltips" className="dropdown-item">
                    <strong>See All Alerts</strong>
                    <i className="fa fa-angle-right" />
                  </Link>
                </div>
              </li>
            </ul>
          </li>
          <li>
            <Link to="/login">
              <i className="fa fa-sign-out" /> Log out
            </Link>
          </li>
          <li>
            <button type="button" className="right-sidebar-toggle btn-link" onClick={onRightSidebarToggle}>
              <i className="fa fa-tasks" />
            </button>
          </li>
        </ul>
      </nav>
    </div>
  );
}
