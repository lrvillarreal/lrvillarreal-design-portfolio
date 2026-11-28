import { readdir } from 'node:fs/promises';
import path from 'node:path';

type Entry = { slug:string; title:string; description?:string; technologies?:string[]; live?:string; code?:string };
export const entries: Entry[] = [
  {slug:'project-01',title:'Project 01'},
  {slug:'project-02',title:'Project 02'},
];
export async function projectMedia(entry:Entry) {
  const base = `/projects/${entry.slug}`;
  let files: string[] = [];
  try {
    files = (await readdir(path.join(process.cwd(),'public',base),{withFileTypes:true})).filter(f=>f.isFile()).map(f=>f.name).sort((a,b)=>Number(/^cover\./i.test(b))-Number(/^cover\./i.test(a)) || a.localeCompare(b,'en',{numeric:true}));
  } catch (error) { if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error; }
  const url = (file:string) => `${base}/${encodeURIComponent(file)}`;
  return {images:files.filter(f=>/\.(png|jpe?g|webp|avif)$/i.test(f)).map(url), videos:files.filter(f=>/\.(webm|mp4)$/i.test(f)).map(url)};
}
