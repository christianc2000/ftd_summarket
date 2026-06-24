import { useEffect } from 'react';

export default function Progress() {
  useEffect(() => {
    document.body.classList.add('pace-done');

    const script = document.createElement('script');
    script.src = '/vendor/pace/pace.min.js';
    document.body.appendChild(script);

    return () => {
      script.remove();
    };
  }, []);

  return null;
}
