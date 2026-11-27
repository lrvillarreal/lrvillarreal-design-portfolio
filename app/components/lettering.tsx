"use client";
import styles from './lettering.module.css';

export function SignalText({text,variant='headline'}:{text:string;variant?:'headline'|'accent'|'monogram'}) {
  return <span aria-hidden="true" className={`${styles.line} ${styles[variant]}`} data-ink={text}
    onPointerMove={event=>{
      if(event.pointerType!=='mouse')return;
      const el=event.currentTarget, bounds=el.getBoundingClientRect();
      el.style.setProperty('--spot',`${event.clientX-bounds.left}px`);
      el.dataset.lit='true';
    }} onPointerLeave={event=>{delete event.currentTarget.dataset.lit;}}>{text}</span>;
}
