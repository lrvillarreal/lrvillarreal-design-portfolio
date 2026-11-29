'use client';
import Image from 'next/image';
import {useRef,useState} from 'react';
import s from './projects.module.css';

export default function Gallery({title,images}:{title:string;images:string[]}) {
  const dialog=useRef<HTMLDialogElement>(null);
  const [index,setIndex]=useState<number|null>(null);
  if (!images.length) return null;
  const step=(delta:number)=>setIndex(i=>((i??0)+delta+images.length)%images.length);
  const number=(i:number)=>String(i+1).padStart(2,'0');
  return <section className={s.gallery} aria-label="Interface gallery"><div className={s.galleryHead}><h2>Interface gallery</h2><p>Select a view to enlarge ↗</p></div>
    <div className={s.tray}>{images.map((src,i)=><button type="button" key={src} className={s.thumb} aria-label={`Enlarge ${title} screenshot ${i+1}`} onClick={()=>{setIndex(i);dialog.current?.showModal()}}><span className={s.frame}><Image src={src} alt="" fill sizes="(max-width:600px) 40vw, 160px"/></span><span className={s.readout}>VIEW {number(i)} <span>↗</span></span></button>)}</div>
    <dialog className={s.dialog} ref={dialog} aria-label={`${title} image viewer`} onClose={()=>setIndex(null)} onKeyDown={e=>{if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)}}>{index!==null && <><div className={s.controls}><strong>{title}</strong><button onClick={()=>dialog.current?.close()} autoFocus>Close ×</button></div><Image key={images[index]} src={images[index]} width={1600} height={900} unoptimized alt={`${title}, screenshot ${index+1}`} className={s.full}/><div className={s.controls}><a href={images[index]} target="_blank" rel="noreferrer">Open original ↗</a><div><button aria-label="Previous image" onClick={()=>step(-1)}>←</button><span aria-live="polite">{number(index)} / {number(images.length-1)}</span><button aria-label="Next image" onClick={()=>step(1)}>→</button></div></div></>}</dialog>
  </section>;
}
