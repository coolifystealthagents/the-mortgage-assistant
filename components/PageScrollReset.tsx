'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

/** Open listing clicks at the article top without overriding back/forward or explicit hash links. */
export default function PageScrollReset() {
  const pathname = usePathname();
  const historyNavigation = useRef(false);
  const initial = useRef(true);

  useEffect(() => {
    const onPopState = () => {
      historyNavigation.current = true;
    };
    const onClick = (event: MouseEvent) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (event.target instanceof Element && event.target.closest('a[href]')) historyNavigation.current = false;
    };
    window.addEventListener('popstate', onPopState);
    document.addEventListener('click', onClick, true);
    return () => {
      window.removeEventListener('popstate', onPopState);
      document.removeEventListener('click', onClick, true);
    };
  }, []);

  useEffect(() => {
    if (initial.current) {
      initial.current = false;
      return;
    }
    if (historyNavigation.current) {
      historyNavigation.current = false;
      return;
    }
    if (window.location.hash) return;

    const reset = () => {
      const root = document.documentElement;
      const previousBehavior = root.style.scrollBehavior;
      root.style.scrollBehavior = 'auto';
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      root.scrollTop = 0;
      document.body.scrollTop = 0;
      root.style.scrollBehavior = previousBehavior;
    };

    reset();
    const frame = window.requestAnimationFrame(reset);
    return () => window.cancelAnimationFrame(frame);
  }, [pathname]);

  return null;
}
