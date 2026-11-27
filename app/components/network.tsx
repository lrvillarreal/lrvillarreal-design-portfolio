"use client";
import { useId, useLayoutEffect, useRef } from 'react';

// The two lower branches meet the spires in the original 1024-unit illustration.
const points = [[673,273],[596,230],[551,161],[612,112],[691,137],[755,87],[842,116],[875,176],[824,220],[812,408],[746,258],[733,190]];
const facets = [[1,11],[2,4],[3,5],[4,11],[5,7],[6,8],[8,11],[10,8],[0,10],[1,4]];
const route = 'M673 273 L596 230 Q564 206 551 161 L612 112 L691 137 L755 87 L842 116 Q863 141 875 176 L824 220 Q812 311 812 408 L746 258 L733 190 Z';
const speed = (61 + Math.hypot(95,49) + Math.hypot(55,28) + 213) * 1.06 / 3.01;

export function Network() {
  const svg = useRef<SVGSVGElement>(null), id = useId();
  useLayoutEffect(() => {
    const el = svg.current!, path = el.querySelector('path[data-route]') as SVGPathElement;
    const length = path.getTotalLength(), travel = length / speed;
    const duration = (travel + .25) * 1000;
    const pulse = el.querySelector('.travel')!.animate([
      { strokeDashoffset: '0', opacity: 0 },
      { strokeDashoffset: '-1', opacity: 1, offset: .01 * travel / (travel + .25) },
      { strokeDashoffset: '-100', opacity: 1, offset: travel / (travel + .25) },
      { strokeDashoffset: '-100', opacity: 0, offset: travel / (travel + .25) },
      { strokeDashoffset: '-100', opacity: 0 }
    ], { duration, iterations: Infinity });
    const media = matchMedia('(prefers-reduced-motion: reduce)'), cover = el.closest<HTMLElement>('.cover')!;
    const update = () => { if (media.matches || cover.style.getPropertyValue('--motion-state') !== 'running') pulse.pause(); else pulse.play(); };
    const observer = new MutationObserver(update); observer.observe(cover, {attributes:true, attributeFilter:['style']});
    media.addEventListener('change',update); update();
    return () => {pulse.cancel();observer.disconnect();media.removeEventListener('change',update);};
  }, []);
  return <svg ref={svg} className="castle-network" style={{visibility:'visible'}} viewBox="0 0 1024 1024" aria-hidden="true" fill="none">
    <defs><radialGradient id={id}><stop stopColor="#a7eed6" stopOpacity=".24"/><stop offset="1" stopColor="#a7eed6" stopOpacity="0"/></radialGradient></defs>
    <g className="connections"><path d={route} data-route=""/>{facets.map(([a,b],i) => <path key={i} d={`M${points[a]} L${points[b]}`} opacity={i%3===0 ? .42 : .72} strokeDasharray={i%3===0 ? '3 5' : undefined}/>)}</g>
    <path d="M673 273 L706 304 Q756 330 812 408" strokeWidth="1.8" opacity=".65"/>
    {[points[0], points[9]].map(([x,y])=><g key={x}><circle cx={x} cy={y} r="18" fill={`url(#${id})`} stroke="none"/><ellipse cx={x} cy={y} rx="6" ry="2.5" fill="#bff9e3" stroke="none"/></g>)}
    <circle cx="733" cy="190" r="29" fill={`url(#${id})`} stroke="none"/>
    <path className="hub-ring" d="M733 177l11 6.5v13L733 203l-11-6.5v-13z"/>
    <g className="nodes">{points.map(([x,y],i) => <g key={i} transform={`translate(${x} ${y})`}>{i===11 || i%4===0 ? <path d={i===11?'M0 -6l6 6-6 6-6-6z':'M0 -4l4 4-4 4-4-4z'}/> : <circle r={i%2===0?3.2:2.7}/>}</g>)}</g>
    <path className="travel" d={route} pathLength="100" strokeDasharray="1.6 98.4"/>
  </svg>;
}
