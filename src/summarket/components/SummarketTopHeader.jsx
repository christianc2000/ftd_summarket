import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { correctHeight, smoothlyMenu } from '../../utils/layoutHelpers';

export default function SummarketTopHeader({ whiteBg = true, onLogout }) {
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
    if ('localStorage' in window && window.localStorage) {
      localStorage.setItem('collapse_menu', $('body').hasClass('mini-navbar') ? 'on' : 'off');
    }
    smoothlyMenu();
    setTimeout(() => {
      correctHeight();
      $(window).trigger('resize');
    }, 400);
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
              <input type="text" placeholder="Buscar..." className="form-control" name="top-search" />
            </div>
          </form>
        </div>
        <ul className="nav navbar-top-links navbar-right">
          <li className="welcome-item">
            <span className="m-r-sm text-muted welcome-message">Summarket</span>
          </li>
          <li className={menuClass('alerts')}>
            <a className="dropdown-toggle count-info" href="#" onClick={(event) => toggleMenu('alerts', event)}>
              <i className="fa fa-bell" /> <span className="label label-primary">5</span>
            </a>
            <ul className="dropdown-menu dropdown-alerts">
              <li>
                <span className="dropdown-item">
                  <div>
                    <i className="fa fa-info-circle fa-fw" /> Módulos Fase 0 activos
                    <span className="float-right text-muted small">Ahora</span>
                  </div>
                </span>
              </li>
              <li className="dropdown-divider" />
              <li>
                <span className="dropdown-item text-muted text-center">
                  <strong>Notificaciones</strong> — próximamente con alertas de stock
                </span>
              </li>
            </ul>
          </li>
          <li>
            <Link to="/dashboards/dashboard_1">Demo Inspinia</Link>
          </li>
          <li>
            <a href="#" onClick={onLogout}>
              <i className="fa fa-sign-out" /> Salir
            </a>
          </li>
        </ul>
      </nav>
    </div>
  );
}
