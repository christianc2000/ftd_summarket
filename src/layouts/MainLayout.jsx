import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Footer from '../components/layout/Footer';
import Navigation from '../components/layout/Navigation';
import Progress from '../components/layout/Progress';
import RightSidebar from '../components/layout/RightSidebar';
import TopHeader from '../components/layout/TopHeader';
import { getPageWrapperClass } from '../config/pageWrapperClasses';
import { getShowSmallChat, getTopbarWhiteBg } from '../config/layoutOptions';
import { useLayoutHelpers } from '../hooks/useLayoutHelpers';
import { useInspiniaSidebar } from '../hooks/useInspiniaSidebar';
import { useBodyClass } from '../hooks/useBodyClass';
import { bindLayoutHelpers } from '../utils/layoutHelpers';

export default function MainLayout({ route, children }) {
  const location = useLocation();
  const bodyClass = route?.bodyClass ?? route?.meta?.bodyClass;

  useLayoutHelpers();
  useInspiniaSidebar();
  useBodyClass(bodyClass);

  useEffect(() => {
    document.body.classList.add('pace-done');
    bindLayoutHelpers();

    return () => {
      document.body.classList.remove('fixed-sidebar', 'canvas-menu');
      if (bodyClass) {
        document.body.classList.remove(...bodyClass.split(/\s+/));
      }
    };
  }, [bodyClass]);

  const wrapperClass = getPageWrapperClass(location.pathname);
  const showCloseCanvas = bodyClass === 'canvas-menu';

  return (
    <div id="wrapper">
      <Progress />
      <Navigation showCloseCanvas={showCloseCanvas} />

      <div id="page-wrapper" className={wrapperClass}>
        <TopHeader whiteBg={getTopbarWhiteBg(location.pathname)} />
        {children}
        <Footer />
      </div>

      <RightSidebar
        pathname={location.pathname}
        showSmallChat={getShowSmallChat(location.pathname)}
      />
    </div>
  );
}
