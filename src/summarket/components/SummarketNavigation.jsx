import { useCallback, useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { initInspiniaSidebar } from '../../utils/inspiniaSidebar';
import { summarketNavigationMenu } from '../config/navigationMenu';
import { useAuth } from '../auth/AuthContext';

function isPathActive(pathname, path) {
  if (!path) return false;
  return pathname === path || pathname.startsWith(`${path}/`);
}

function isGroupActive(pathname, item) {
  if (item.routePath && isPathActive(pathname, item.routePath)) return true;
  if (!item.children?.length) return false;
  return item.children.some((child) => isGroupActive(pathname, child));
}

function MenuItems({ items, level, pathname }) {
  return items.map((item) => {
    const key = `${level}-${item.id}`;

    if (item.children?.length) {
      const active = isGroupActive(pathname, item);
      const listClass =
        level === 0
          ? `nav nav-second-level collapse${active ? ' in' : ''}`
          : `nav nav-third-level collapse${active ? ' in' : ''}`;

      return (
        <li key={key} className={active ? 'active' : ''}>
          <a href="#">
            {item.name}
            <span className="fa arrow" />
          </a>
          <ul className={listClass}>
            <MenuItems items={item.children} level={level + 1} pathname={pathname} />
          </ul>
        </li>
      );
    }

    if (!item.routePath) {
      return null;
    }

    return (
      <li key={key} className={isPathActive(pathname, item.routePath) ? 'active' : ''}>
        <Link to={item.routePath}>{item.name}</Link>
      </li>
    );
  });
}

export default function SummarketNavigation() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [profileOpen, setProfileOpen] = useState(false);

  // Menú estático Fase 0 (plan v3). Menú dinámico API deshabilitado:
  // const { menus } = useAuth();
  // const visibleMenus = filterNavMenus(menus);
  const visibleMenus = summarketNavigationMenu;

  const toggleProfile = useCallback((event) => {
    event.preventDefault();
    event.stopPropagation();
    setProfileOpen((open) => !open);
  }, []);

  const onLogout = useCallback(
    async (event) => {
      event.preventDefault();
      await logout();
      navigate('/summarket/login');
    },
    [logout, navigate],
  );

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
    const timer = setTimeout(() => initInspiniaSidebar({ summarket: true }), 200);
    return () => clearTimeout(timer);
  }, [location.pathname, visibleMenus.length]);

  const profileClass = `dropdown profile-element${profileOpen ? ' open show' : ''}`;

  return (
    <nav className="navbar-default navbar-static-side" role="navigation">
      <div className="sidebar-collapse">
        <ul className="nav metismenu" id="side-menu">
          <li className="nav-header">
            <div className={profileClass}>
              <img alt="profile" className="rounded-circle" src="/img/profile_small.jpg" />
              <a className="dropdown-toggle" href="#" onClick={toggleProfile}>
                <span className="block m-t-xs font-bold">{user?.displayName ?? 'Summarket'}</span>
                <span className="text-muted text-xs block">
                  {user?.email ?? ''} <b className="caret" />
                </span>
              </a>
              <ul className="dropdown-menu animated fadeInRight m-t-xs">
                <li>
                  <a href="#" className="dropdown-item" onClick={onLogout}>
                    Salir
                  </a>
                </li>
              </ul>
            </div>
            <div className="logo-element">SM</div>
          </li>
          {visibleMenus.map((item) => {
            if (item.children?.length) {
              const active = isGroupActive(location.pathname, item);
              return (
                <li key={item.id} className={active ? 'active' : ''}>
                  <a href="#">
                    {item.icon && <i className={`fa ${item.icon}`} />}
                    <span className="nav-label">{item.name}</span>
                    <span className="fa arrow" />
                  </a>
                  <ul className={`nav nav-second-level collapse${active ? ' in' : ''}`}>
                    <MenuItems items={item.children} level={1} pathname={location.pathname} />
                  </ul>
                </li>
              );
            }

            if (!item.routePath) {
              return null;
            }

            return (
              <li key={item.id} className={isPathActive(location.pathname, item.routePath) ? 'active' : ''}>
                <Link to={item.routePath}>
                  {item.icon && <i className={`fa ${item.icon}`} />}
                  <span className="nav-label">{item.name}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
