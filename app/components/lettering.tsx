"use client";
import { useState } from 'react';
import styles from './lettering.module.css';

export function Wave({text, delay}: {text: string; delay: number}) {
  const [pointed,setPointed]=useState(false);
  const automatic=delay>0;
  return <span className={automatic?'wave-mask':styles.line} aria-hidden="true" data-pointed={!automatic && pointed}
    onPointerEnter={event=>{if(!automatic && event.pointerType==='mouse')setPointed(true)}} onPointerLeave={()=>setPointed(false)}>
    {Array.from(text,(ch,i)=><span className={automatic?'wave-glyph':styles.letter} data-copy={ch} key={i} style={{animationDelay:`${delay+i*.018}s`}}>{ch}</span>)}
  </span>;
}
