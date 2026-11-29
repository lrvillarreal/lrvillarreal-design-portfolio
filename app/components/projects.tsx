import Link from 'next/link';
import {entries, projectMedia} from '../projects/catalog';
import ProjectTrace from './project-trace';
import Plate from '../projects/plate';
import s from '../projects/projects.module.css';

export default async function Projects() {
  return <section className={s.section} id="projects" aria-labelledby="projects-title" tabIndex={-1}>
    <p className={s.label}>02 / Selected work</p><h2 id="projects-title">Featured projects<span>.</span></h2>
    <ProjectTrace/>
    <div className={s.grid}>{await Promise.all(entries.map(async entry=>{
      const {images} = await projectMedia(entry);
      return <Link key={entry.slug} className={s.card} href={`/projects/${entry.slug}`}>
        <Plate src={images[0]} title={entry.category} count={images.length}/>
        <div className={s.caption}><h3>{entry.title}</h3><span>View details ↗</span></div>
      </Link>;
    }))}</div>
  </section>;
}
