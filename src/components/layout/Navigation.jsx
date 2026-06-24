import { useCallback, useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import navigationMenu from '../../config/navigationMenu';

function isPathActive(pathname, path) {
  if (!path) return false;
  return pathname === path || pathname.startsWith(`${path}/`);
}

function isGroupActive(pathname, item) {
  if (item.path && isPathActive(pathname, item.path)) return true;
  if (!item.children) return false;
  return item.children.some((child) => isGroupActive(pathname, child));
}

function badgeClassName(item, fallback = 'label-info') {
  return `label ${item.badgeClass ?? fallback} pull-right`;
}

function tagClassName(item, fallback = 'label-primary') {
  return `label ${item.tagClass ?? fallback} pull-right`;
}

function MenuItems({ items, level, pathname }) {
  return items.map((item, index) => {
    const itemKey = `menu-${level}-${index}-${item.label}`;

    if (item.children?.length) {
      const active = isGroupActive(pathname, item);
      const listClass =
        level === 0
          ? `nav nav-second-level collapse${active ? ' in' : ''}`
          : `nav nav-third-level collapse${active ? ' in' : ''}`;

      return (
        <li key={itemKey} className={active ? 'active' : ''}>
          <a href="#">
            {item.label}
            <span className="fa arrow" />
          </a>
          <ul className={listClass}>
            <MenuItems items={item.children} level={level + 1} pathname={pathname} />
          </ul>
        </li>
      );
    }

    if (item.href) {
      return (
        <li key={itemKey}>
          <a href={item.href}>{item.label}</a>
        </li>
      );
    }

    return (
      <li key={itemKey} className={isPathActive(pathname, item.path) ? 'active' : ''}>
        <Link to={item.path}>{item.label}</Link>
      </li>
    );
  });
}

export default function Navigation({ showCloseCanvas = false }) {
  const location = useLocation();
  const [profileOpen, setProfileOpen] = useState(false);

  const toggleProfile = useCallback((event) => {
    event.preventDefault();
    event.stopPropagation();
    setProfileOpen((open) => !open);
  }, []);

  useEffect(() => {
    const onDocumentClick = (event) => {
      if (!event.target.closest('.profile-element')) {
        setProfileOpen(false);
      }
    };

    document.addEventListener('click', onDocumentClick);
    return () => document.removeEventListener('click', onDocumentClick);
  }, []);

  useEffect(() => {
    const $ = window.jQuery;
    if (!$) return undefined;

    const onCanvasClose = (event) => {
      event.preventDefault();
      $('body').toggleClass('mini-navbar');
    };

    $('.close-canvas-menu').off('click.inspinia').on('click.inspinia', onCanvasClose);
    return () => $('.close-canvas-menu').off('click.inspinia');
  }, [location.pathname]);

  const profileClass = `dropdown profile-element${profileOpen ? ' open show' : ''}`;

  return (
    <nav className="navbar-default navbar-static-side" role="navigation">
      <div className="sidebar-collapse">
        {showCloseCanvas && (
          <a className="close-canvas-menu" href="#" onClick={(event) => event.preventDefault()}>
            <i className="fa fa-times" />
          </a>
        )}
        <ul className="nav metismenu" id="side-menu">
          <li className="nav-header">
            <div className={profileClass}>
              <img alt="profile" className="rounded-circle" src="/img/profile_small.jpg" />
              <a className="dropdown-toggle" href="#" onClick={toggleProfile}>
                <span className="block m-t-xs font-bold">Summarket</span>
                <span className="text-muted text-xs block">
                  Admin <b className="caret" />
                </span>
              </a>
              <ul className="dropdown-menu animated fadeInRight m-t-xs">
                <li><Link to="/app/profile" className="dropdown-item">Profile</Link></li>
                <li><Link to="/app/contacts" className="dropdown-item">Contacts</Link></li>
                <li><Link to="/mailbox/inbox" className="dropdown-item">Mailbox</Link></li>
                <li className="dropdown-divider" />
                <li><Link to="/login" className="dropdown-item">Logout</Link></li>
              </ul>
            </div>
            <div className="logo-element">SM+</div>
          </li>
          {navigationMenu.map((item, index) => {
            if (item.children?.length) {
              const active = isGroupActive(location.pathname, item);
              return (
                <li key={`${item.label}-${index}`} className={active ? 'active' : ''}>
                  <a href="#">
                    <i className={`fa ${item.icon}`} />
                    <span className="nav-label">{item.label}</span>
                    {item.badge && (
                      <span className={badgeClassName(item, 'label-warning')}>{item.badge}</span>
                    )}
                    {item.tag && (
                      <span className={tagClassName(item)}>{item.tag}</span>
                    )}
                    <span className="fa arrow" />
                  </a>
                  <ul className={`nav nav-second-level collapse${active ? ' in' : ''}`}>
                    <MenuItems items={item.children} level={1} pathname={location.pathname} />
                  </ul>
                </li>
              );
            }

            return (
              <li
                key={item.path || `${item.label}-${index}`}
                className={`${isPathActive(location.pathname, item.path) ? 'active ' : ''}${item.className ?? ''}`}
              >
                <Link to={item.path}>
                  <i className={`fa ${item.icon}`} />
                  <span className="nav-label">{item.label}</span>
                  {item.badge && (
                    <span className={badgeClassName(item)}>{item.badge}</span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
