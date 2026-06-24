import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { initInspiniaSidebar, teardownInspiniaSidebar } from '../utils/inspiniaSidebar';

/**
 * Inspinia sidebar plugins must run after React mounts #side-menu.
 * inspinia.js in index.html runs too early (before the menu exists).
 */
export function useInspiniaSidebar() {
  const location = useLocation();

  useEffect(() => {
    let timer;

    const boot = () => {
      initInspiniaSidebar();
      window.jQuery?.(window).trigger('resize');
    };

    timer = setTimeout(boot, 0);

    return () => {
      clearTimeout(timer);
      teardownInspiniaSidebar();
    };
  }, [location.pathname]);
}
