import Link from 'next/link';
import Navigation from '../../components/navigation';
import {siteIcon} from '../../site-icon';
import Plate from '../plate';
import Gallery from '../gallery';
import e from '../engineering.module.css';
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
  return <><Navigation icon={siteIcon} detail/><main className={`shell ${s.detail}`}><Link className={s.back} href="/#projects">← Back to projects</Link>
    <div className={s.hero}><div><p className={s.label}>{project.category}</p><h1>{project.title}<span>.</span></h1>
    <p className={s.desc}>{project.description}</p>
    <div className={e.actions}><a href={project.live} target="_blank" rel="noreferrer">View Live <span aria-hidden="true">↗</span></a><a href={project.code} target="_blank" rel="noreferrer">View Code <span aria-hidden="true">↗</span></a></div>
    <ul className={e.chips} aria-label="Technology stack">{project.technologies.map(t=><li key={t}>{t}</li>)}</ul>
    </div><Plate src={images[0]} title={project.category} count={images.length}/></div>
    <section className={e.system}><div><p className={s.label}>Engineering notes</p><h2>How it works</h2></div><div><ol className={e.flow}>{project.flow.map(step=><li key={step}>{step}</li>)}</ol><p className={s.desc}>{project.engineering}</p></div></section>
    <Gallery title={project.title} images={images}/>{videos.map(src=><video className={s.video} key={src} controls preload="metadata" aria-label={`${project.title} video`} src={src}/>)}
  </main></>;
}
