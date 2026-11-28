import Link from 'next/link';
import Image from 'next/image';
import {entries, projectMedia} from '../projects/catalog';
import s from '../projects/projects.module.css';

export default async function Projects() {
  return <section className={s.section} id="projects" aria-labelledby="projects-title" tabIndex={-1}>
    <p className={s.label}>02 / Work index</p><h2 id="projects-title">Projects</h2>
    <div className={s.grid}>{await Promise.all(entries.map(async (entry,i)=>{
      const {images} = await projectMedia(entry);
      return <Link key={entry.slug} className={s.card} href={`/projects/${entry.slug}`}>
        {images[0] ? <Image alt="" src={images[0]} fill sizes="(max-width:680px) 90vw, 45vw"/> : <span className={s.number} aria-hidden="true">0{i+1}</span>}
        <div className={s.caption}><div><small>Case file / 0{i+1}</small><h3>{entry.title}</h3></div><span className={s.button}>View Details <span aria-hidden="true">↗</span></span></div>
      </Link>;
    }))}</div>
  </section>;
}
