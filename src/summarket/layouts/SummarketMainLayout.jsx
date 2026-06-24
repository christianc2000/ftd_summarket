import { useEffect } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import Footer from '../../components/layout/Footer';
import Progress from '../../components/layout/Progress';
import { useInspiniaSidebar } from '../../hooks/useInspiniaSidebar';
import { useLayoutHelpers } from '../../hooks/useLayoutHelpers';
import { bindLayoutHelpers } from '../../utils/layoutHelpers';
import { useAuth } from '../auth/AuthContext';
import SummarketNavigation from '../components/SummarketNavigation';
import SummarketTopHeader from '../components/SummarketTopHeader';
import '../styles/summarket-layout.css';

export default function SummarketMainLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();
  const isDashboard = location.pathname.startsWith('/summarket/dashboard');

  useLayoutHelpers();
  useInspiniaSidebar();

  useEffect(() => {
    document.body.classList.add('pace-done');
    document.body.classList.remove('gray-bg', 'fixed-sidebar', 'canvas-menu');
    bindLayoutHelpers();
    return () => {
      document.body.classList.remove('fixed-sidebar', 'canvas-menu');
    };
  }, []);

  useEffect(() => {
    bindLayoutHelpers();
    window.jQuery?.(window).trigger('resize');
  }, [location.pathname]);

  const onLogout = async (event) => {
    event.preventDefault();
    await logout();
    navigate('/summarket/login');
  };

  return (
    <div id="wrapper">
      <Progress />
      <SummarketNavigation />

      <div id="page-wrapper" className="gray-bg">
        <SummarketTopHeader whiteBg={isDashboard} onLogout={onLogout} />
        <Outlet key={location.pathname} />
        <Footer />
      </div>
    </div>
  );
}
