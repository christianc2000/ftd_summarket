import { useEffect } from 'react';
import Footer from '../components/layout/Footer';
import Progress from '../components/layout/Progress';
import { useLayoutHelpers } from '../hooks/useLayoutHelpers';
import { useBodyClass } from '../hooks/useBodyClass';

export default function TopNavLayout({ route, children }) {
  const bodyClass = route?.bodyClass ?? route?.meta?.bodyClass;

  useLayoutHelpers();
  useBodyClass(`top-navigation ${bodyClass ?? ''}`.trim());

  useEffect(() => {
    return () => {
      document.body.classList.remove('top-navigation');
    };
  }, []);

  return (
    <div id="wrapper">
      <Progress />
      <div id="page-wrapper" className="gray-bg">
        {children}
        <Footer />
      </div>
    </div>
  );
}
