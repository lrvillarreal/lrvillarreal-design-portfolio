"use client";
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Network } from './network';

export default function Assembly() {
  const host = useRef<HTMLElement>(null);
  const [paused, setPaused] = useState(false);
  const [loaded, setLoaded] = useState<string[]>([]);
  const [assembled, setAssembled] = useState(false);
  const ready = loaded.length === 4;
  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const finish = () => { if (media.matches) setAssembled(true); };
    finish(); media.addEventListener('change', finish);
    return () => media.removeEventListener('change', finish);
  }, []);
  useEffect(() => {
    const cover = host.current!.closest<HTMLElement>('.cover')!;
    let visible = false;
    const update = () => cover.style.setProperty('--motion-state', visible && !document.hidden && !paused ? 'running' : 'paused');
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); });
    observer.observe(cover);
    document.addEventListener('visibilitychange', update);
    update();
    return () => { observer.disconnect(); document.removeEventListener('visibilitychange', update); };
  }, [paused]);
  return <figure className="assembly" ref={host} aria-label="An ivory robot beside a brick castle beneath a glowing mint network.">
    <div className="scene" aria-hidden="true" data-ready={ready} data-assembled={assembled}>
      {['workbench','cap','cone','arm'].map(name => <Image key={name} src={`/${name}.webp`} alt="" data-piece={name} width={1024} height={1024} loading="eager" unoptimized
        onLoad={() => setLoaded(previous => previous.includes(name) ? previous : [...previous,name])}
        onAnimationEnd={event => { if(name==='cone' && event.animationName==='insert')setAssembled(true); }} />)}
      {assembled && <Network />}
    </div>
    <button type="button" className="motion-toggle" aria-label={paused ? 'Resume hero animations' : 'Pause hero animations'} onClick={() => setPaused(value => !value)}>
      <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d={paused ? 'M4 2l9 6-9 6z' : 'M4 2h2.5v12H4zm5.5 0H12v12H9.5z'}/></svg>
    </button>
  </figure>;
}
