import Image from 'next/image';
import s from './projects.module.css';

export default function Plate({src, title, count}:{src?:string;title:string;count:number}) {
  return <div className={s.plate} aria-hidden="true"><div className={s.rail}><span>LV / INTERFACE STUDIES</span><span>+ &nbsp; +</span></div><div className={s.mount}>{src && <Image src={src} alt="" fill sizes="(max-width:680px) 80vw, 420px"/>}</div><div className={s.rail}><span>{title}</span><span>{String(count).padStart(2,'0')} VIEWS</span></div></div>;
}
