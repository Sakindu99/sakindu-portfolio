'use client';

import { useEffect, useRef, type ReactNode } from 'react';

/** Keep the original SVG composition; animate it only while it can be seen. */
export function ArtworkMotion({children}: {children: ReactNode}) {
  const figure = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = figure.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      element.dataset.inView = String(entry.isIntersecting);
    });
    const updateVisibility = () => {
      element.dataset.pageVisible = String(!document.hidden);
    };
    observer.observe(element);
    updateVisibility();
    document.addEventListener('visibilitychange', updateVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', updateVisibility);
    };
  }, []);

  return <figure ref={figure} className="systems-art" aria-label="An abstract illustration connecting data, software, and intelligent systems">
    {children}
  </figure>;
}
