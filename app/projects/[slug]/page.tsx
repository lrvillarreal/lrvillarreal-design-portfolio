import Link from 'next/link';
import Plate from '../plate';
import Gallery from '../gallery';
import {notFound} from 'next/navigation';
import {entries,projectMedia} from '../catalog';
import s from '../projects.module.css';

type Props = {params:Promise<{slug:string}>};
export const generateStaticParams = () => entries.map(({slug})=>({slug}));
export async function generateMetadata({params}:Props) {
  const {slug} = await params;
  const project = entries.find(p=>p.slug===slug);
  return {title:project ? `${project.title} — Luis Villarreal` : 'Project not found'};
}
export default async function ProjectPage({params}:Props){
  const {slug} = await params;
  const project = entries.find(p=>p.slug===slug);
  if (!project) notFound();
  const {images,videos} = await projectMedia(project);
  return <main className={`shell ${s.detail}`}><header className={s.top}><Link href="/" aria-label="Luis Villarreal, home">LV<span>.</span></Link><Link className={s.back} href="/#projects">← Back to projects</Link></header>
    <div className={s.hero}><div><p className={s.label}>{project.category}</p><h1>{project.title}<span>.</span></h1>
    <p className={s.desc}>{project.description}</p>
    {!!project.technologies?.length && <ul className={s.tags} aria-label="Technologies">{project.technologies.map(t=><li key={t}>{t}</li>)}</ul>}
    {(project.live || project.code) && <div className={s.tags}>{project.live && <a className={s.button} href={project.live}>View Live</a>}{project.code && <a className={s.button} href={project.code}>View Code</a>}</div>}
    </div><Plate src={images[0]} title={project.category} count={images.length}/></div>
    <Gallery title={project.title} images={images}/>{videos.map(src=><video className={s.video} key={src} controls preload="metadata" aria-label={`${project.title} video`} src={src}/>)}
  </main>;
}
