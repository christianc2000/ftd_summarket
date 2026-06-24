import { useEffect } from 'react';
import { useBodyClass } from '../hooks/useBodyClass';

const BLANK_DEFAULT_CLASSES = 'gray-bg landing-page no-skin-config';

export default function BlankLayout({ route, children }) {
  const bodyClass = route?.bodyClass ?? route?.meta?.bodyClass;

  useBodyClass(bodyClass);

  useEffect(() => {
    return () => {
      document.body.classList.remove(...BLANK_DEFAULT_CLASSES.split(/\s+/));
    };
  }, []);

  return (
    <div className="blank-layout">
      {children}
    </div>
  );
}
