import { useEffect } from 'react';
import { bindLayoutHelpers } from '../utils/layoutHelpers';

export function useLayoutHelpers() {
  useEffect(() => {
    bindLayoutHelpers();
    return () => {
      window.jQuery?.(window).off('load.inspinia resize.inspinia');
    };
  }, []);
}
