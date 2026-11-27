export type XYZ = [number, number, number];
export type Brick = { id: string; step: number; size: XYZ; target: XYZ; supply: XYZ; angle: number; color: string; shape: 'block'|'arch'|'roof' };
const cream='#ebcc93', ivory='#fff1cd', gold='#ecaa31', blue='#225ac2', orange='#ee6526';
const entries: [string, XYZ, XYZ, string, Brick['shape']?, number?][] = [];
for(const [i,[x,z]] of [[.16,-1.02],[1.82,-1.02],[.16,.28],[1.82,.28]].entries()) entries.push([`foot-${i}`, [.6,.42,.56],[x,.22,z],cream]);
for(const [i,[x,z]] of [[.16,-1.02],[1.82,-1.02],[.16,.28],[1.82,.28]].entries()) entries.push([`pier-${i}`, [.6,.66,.56],[x,.64,z],i%2?ivory:gold]);
entries.push(['rear-arch',[2.26,.64,.56],[.99,1.30,-1.02],ivory,'arch'],['gate-arch',[2.26,.64,.56],[.99,1.30,.28],blue,'arch'],['left-wall',[.74,.35,.56],[.16,1.30,-.37],cream,'block',Math.PI/2],['right-wall',[.74,.35,.56],[1.82,1.30,-.37],cream,'block',Math.PI/2]);
for(const [i,[x,z]] of [[.16,-1.02],[1.82,-1.02],[.16,.28],[1.82,.28]].entries()) entries.push([`turret-${i}`,[.5,i<2?.62:.25,.5],[x,1.94,z],i<2?ivory:gold]);
entries.push(['west-spire',[.65,.82,.65],[.16,2.56,-1.02],orange,'roof'],['east-spire',[.65,.82,.65],[1.82,2.56,-1.02],blue,'roof']);
// Stacks are loaded bottom-first in reverse pick order, keeping every pickup exposed.
const stacks=[[-2.65,1.50],[-1.79,1.50],[-.92,1.50],[-.05,1.50],[1.18,1.75],[2.22,1.55]];
const station=[0,1,2,3,0,1,2,3,4,5,4,5,0,1,2,3,4,5], heights=stacks.map(()=>.09);
export const bricks:Brick[]=entries.map(([id,size,target,color,shape='block',angle=0],i)=>({id,step:i+1,size,target,color,shape,angle,supply:[0,0,0]}));
for(let i=bricks.length-1;i>=0;i--){const s=station[i];bricks[i].supply=[stacks[s][0],heights[s],stacks[s][1]];heights[s]+=bricks[i].size[1]+.008;}
export const inspection=3, stepTime=1.92, grab=.29, release=.89;
export const clamp=(x:number)=>Math.max(0,Math.min(1,x));
export const ease=(x:number)=>{x=clamp(x);return x*x*(3-2*x);};
