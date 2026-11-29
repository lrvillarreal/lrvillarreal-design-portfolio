'use client';

import {useEffect, useRef} from 'react';

export default function ProjectTrace() {
  const svg = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const node = svg.current;
    if (!node || window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    const line = node.querySelector('path')!;
    line.style.strokeDashoffset = '1';
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      line.animate([{strokeDashoffset: '1'}, {strokeDashoffset: '0'}], {duration: 800, easing: 'ease-out'});
      line.style.strokeDashoffset = '0';
      observer.disconnect();
    }, {threshold: 1, rootMargin: '0px 0px -6% 0px'});
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return <svg ref={svg} aria-hidden="true" width="144" height="32" viewBox="0 0 144 32" style={{display:'block', marginTop:-26, color:'var(--orange)', pointerEvents:'none'}}><circle cx="4" cy="6" r="2.8" fill="currentColor"/><path d="M4 6 H112 L128 22 V32" fill="none" stroke="currentColor" strokeWidth="1.25" pathLength="1" strokeDasharray="1"/></svg>;
}
