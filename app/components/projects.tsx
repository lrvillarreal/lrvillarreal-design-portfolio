import Link from 'next/link';
import {entries, projectMedia} from '../projects/catalog';
import e from '../projects/engineering.module.css';
import Plate from '../projects/plate';
import s from '../projects/projects.module.css';

export default async function Projects() {
  return <section className={s.section} id="projects" aria-labelledby="projects-title" tabIndex={-1}>
    <p className={s.label}>02 / Selected work</p><h2 id="projects-title">Featured projects<span>.</span></h2>
    <div className={s.grid}>{await Promise.all(entries.map(async entry=>{
      const {images} = await projectMedia(entry);
      return <Link key={entry.slug} className={s.card} href={`/projects/${entry.slug}`}>
        <Plate src={images[0]} title={entry.category} count={images.length}/>
        <div className={s.caption}><h3>{entry.title}</h3><span>View details ↗</span></div>
      </Link>;
    }))}</div>
    <aside className={e.system} aria-label="AI engineering"><div><p className={s.label}>AI engineering</p><h3>A tool for Codex</h3></div><div><ol className={e.flow}><li>Codex CLI</li><li>MCP server</li><li>convertToCaps</li></ol><p className={s.desc}>A small experiment in giving an AI assistant a tool: Codex interprets a plain-language request, then calls a Node.js server to convert the supplied text to uppercase.</p><a className={e.source} href="https://github.com/lrvillarreal/my-first-mcp-server" target="_blank" rel="noreferrer">Explore the MCP implementation ↗</a></div></aside>
  </section>;
}
