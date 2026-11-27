// Coordinates use the original illustration's 1024-unit viewBox, so beam speed scales with the artwork.
const points=[[634,234],[490,256],[466,193],[509,146],[591,164],[632,105],[713,127],[772,105],[841,158],[813,226],[762,281],[686,272]];
const ring=[0,1,2,3,4,5,6,7,8,9,10,11,0];
const links=[...ring.slice(1).map((end,i)=>[ring[i],end]),[0,4],[0,6],[0,9],[1,4],[4,6],[6,8],[6,9],[9,11]];
const paths=links.map(([a,b],i)=>{const [x,y]=points[a],[u,v]=points[b];return `M${x} ${y} `+(i%3===1?`Q${(x+u)/2+7} ${(y+v)/2-8} ${u} ${v}`:`L${u} ${v}`)});
export const speed=(61+Math.hypot(95,49)+Math.hypot(55,28)+213)*1.06/(7*.43);
export function Network(){return <svg className="castle-network" viewBox="0 0 1024 1024" aria-hidden="true"><g className="connections">{paths.map((d,i)=><path key={i} d={d}/>)}</g><circle className="hub-ring" cx={634} cy={234} r={13}/><g className="nodes">{points.map(([cx,cy],i)=><circle key={i} cx={cx} cy={cy} r={i===0?5.5:2.8+i%3*.5}/>)}</g><path className="travel" d={paths.slice(0,12).map((d,i)=>i?d.replace(/^M[\d ]+ (?=[QL])/,''):d).join(' ')}/></svg>}
export function networkDriver(svg:SVGSVGElement){
  const edges=[...svg.querySelectorAll<SVGPathElement>('.connections path')].slice(0,12), pulse=svg.querySelector<SVGPathElement>('.travel')!, nodes=[...svg.querySelectorAll<SVGCircleElement>('.nodes circle')];
  let length=0;const stops=edges.map(e=>{const s=length;length+=e.getTotalLength();return s;});
  const lap=length/speed, intro=.9, pause=.25, duration=intro+2*lap+pause;
  function draw(t:number,staticView=false){svg.style.visibility=t<0?'hidden':'visible';if(t<0)return;
    const run=t-intro, d=run<0||staticView?-1:run<=lap?run*speed:run<lap+pause?-1:Math.min(length,(run-lap-pause)*speed);
    svg.style.opacity=String(staticView?1:Math.min(1,t*3));nodes.forEach((n,i)=>{const diff=Math.min(Math.abs(d-stops[i]),Math.abs(d-length-stops[i]));n.style.opacity=String(staticView?.85:Math.min(1,Math.max(0,t*2.5-i*.10))*(d>=0&&diff<25?1:.62));n.style.fill=d>=0&&diff<25?'#effff9':'#a2eed5';});
    pulse.style.opacity=d<0?'0':'.95';pulse.style.strokeDasharray=`18 ${length+22}`;pulse.style.strokeDashoffset=String(18-d);
  }return {draw,duration,lap,length};
}
