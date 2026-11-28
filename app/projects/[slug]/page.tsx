import Link from 'next/link';
import Image from 'next/image';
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
  return <main className={`shell ${s.detail}`}><Link className={s.back} href="/#projects">← Back to projects</Link>
    <p className={s.label}>Project archive / {slug.slice(-2)}</p><h1>{project.title}</h1>
    <p>{project.description || 'Case study notes have not been published yet.'}</p>
    {!!project.technologies?.length && <ul className={s.tags} aria-label="Technologies">{project.technologies.map(t=><li key={t}>{t}</li>)}</ul>}
    {(project.live || project.code) && <div className={s.tags}>{project.live && <a className={s.button} href={project.live}>View Live</a>}{project.code && <a className={s.button} href={project.code}>View Code</a>}</div>}
    {images.length+videos.length>0 && <section className={s.gallery}><h2>Project gallery</h2>{images.map((src,i)=><Image key={src} src={src} alt={`${project.title} — ${decodeURIComponent(src.split('/').pop()!).replace(/\.[^.]+$/,'').replace(/[-_]/g,' ')} (image ${i+1})`} width={1400} height={900} sizes="90vw"/>)}{videos.map(src=><video key={src} controls preload="metadata" aria-label={`${project.title} video`} src={src}/>)}</section>}
  </main>;
}
