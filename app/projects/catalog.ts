import { readdir } from 'node:fs/promises';
import path from 'node:path';

type Entry = { slug:string; title:string; category:string; description?:string; technologies:string[]; live:string; code:string; engineering:string; flow:string[] };
export const entries: Entry[] = [
  {
    slug:'project-01',
    title:'Scoundrel', category:'Game systems',
    live:'https://scoundrel-game-pwa-iota.vercel.app/', code:'https://github.com/lrvillarreal/scoundrel-game-pwa',
    technologies:['React','TypeScript','Vite','Service Worker'],
    engineering:'The rules engine is separate from the interface. Seeded decks make runs repeatable, so the regression suite can simulate 200 complete games and check that combat and scoring stay consistent.',
    flow:['Card selection','Rules engine','Updated game state'],
    description:'A one-player card dungeon. Explore rooms, choose your encounters, and manage health and weapons to survive the expedition.',
  },
  {
    slug:'project-02',
    title:'Recipes', category:'Recipe discovery',
    live:'https://recipe-app-five-steel.vercel.app/', code:'https://github.com/lrvillarreal/recipe-app',
    technologies:['React','TypeScript','TanStack Query','Express','IndexedDB'],
    engineering:'The Express API fetches recipes from TheMealDB. Saving a favorite writes the full recipe to IndexedDB, so its ingredients and cooking steps remain available when the kitchen loses its connection.',
    flow:['Recipe search','Express API','Recipe detail'],
    description:'Kitchen Atlas brings recipes from around the world together. Explore dishes by category, save favorites, and follow ingredients and cooking instructions.',
  },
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
