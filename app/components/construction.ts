import * as T from 'three';
import {bricks,clamp,ease,inspection,stepTime,grab,release} from './castle-plan';
import {box,brickModel,material,robotModel} from './builder-model';
const V=(x:number,y:number,z:number)=>new T.Vector3(x,y,z),mix=T.MathUtils.lerp;
export function workshop(scene:T.Scene){
 const base=box(scene,6.9,.15,4.6,'#373c43',0,-.075,.18,.065),rows=15,cols=23;
 const studs=new T.InstancedMesh(new T.CylinderGeometry(.075,.08,.048,10),material('#424750'),rows*cols);const matrix=new T.Matrix4();for(let x=0;x<cols;x++)for(let z=0;z<rows;z++)studs.setMatrixAt(x*rows+z,matrix.makeTranslation((x-11)*.29,.019,(z-7)*.29+.18));base.add(studs);studs.position.y=.074;
 box(scene,2.55,.22,2.04,'#bca889',.99,.11,-.37);for(const x of [.16,1.82]){box(scene,.54,1.08,.76,'#ebcc93',x,.76,-.37);box(scene,.55,.12,.76,'#b79b69',x,.68,-.37);}
 const parts=bricks.map(b=>brickModel(scene,b)), bot=robotModel(scene), seated=new Set<number>();let held=-1,phase:'inspect'|'build'|'lit'|'reset'='inspect',time=0,index=0,cycle=0,litAt=0,elapsed=0;
 const home=V(-1.62,1.68,.42), wrist=new T.Vector3(), start=new T.Vector3(),end=new T.Vector3();
 function reset(){seated.clear();held=-1;parts.forEach((o,i)=>{scene.add(o);o.position.fromArray(bricks[i].supply);o.rotation.set(0, supplyYaw(i),0);});phase='inspect';time=0;index=0;}
 function supplyYaw(i:number){return bricks[i].shape==='arch'?Math.PI/2:0;}
 function pick(i:number){if(held===i)return;const o=parts[i];bot.grip.add(o);o.position.set(0,-bricks[i].size[1],0);o.rotation.set(0,0,0);held=i;}
 function seat(i:number){if(held!==i)pick(i);const o=parts[i];scene.add(o);o.position.fromArray(bricks[i].target);o.rotation.set(0,bricks[i].angle,0);seated.add(i);held=-1;}
 const stand=(i:number)=>-1.62+.27*(i%3);
 function pose(p:number,i:number){const b=bricks[i],height=b.size[1];start.fromArray(b.supply);start.y+=height;end.fromArray(b.target);end.y+=height;const prev=i?new T.Vector3(...bricks[i-1].target).add(V(-.15,bricks[i-1].size[1]+.32,.08)):home;
 const travel=ease((p-grab)/(.84-grab)),lift=Math.sin(Math.PI*travel);let yaw=supplyYaw(i);if(p<grab){const u=ease(p/grab);wrist.copy(prev).lerp(start,u);wrist.y+=.38*Math.sin(Math.PI*u);}else if(p<release){wrist.copy(start).lerp(end,travel);wrist.y+=lift*(1.00+.22*(i%3))+Math.sin(Math.PI*Math.sqrt(travel))*.24;wrist.z+=lift*(.38+.08*(i%2));yaw=mix(yaw,b.angle,ease((travel-.26)/.62));}else{wrist.copy(end).add(V(-.15,.32,.08).multiplyScalar(ease((p-release)/(1-release))));yaw=b.angle;}
 const a=i?stand(i-1): -1.62, dest=stand(i), feet=[0,1].map(k=>ease((p-k*.21)/.21)),fx=feet.map(u=>mix(a,dest,u)),fy=feet.map(u=>Math.sin(Math.PI*u)*Math.min(.17,Math.abs(dest-a)));
 bot.pose((fx[0]+fx[1])/2,-.12,fx,fy,wrist,.34+.22*travel,.4+.45*Math.sin(p*Math.PI),p>=grab&&p<release,.04*Math.sin(p*6.28));bot.grip.rotation.y=yaw;
 }
 function observe(t:number){const u=ease(t/.9),last=bricks[17],h=new T.Vector3(...last.target).add(V(-.15,last.size[1]+.32,.08)).lerp(home,u);h.y+=.23*Math.sin(Math.PI*clamp((t-.95)/.75));const fx=[0,1].map(k=>mix(stand(17),-1.65,ease((t-k*.42)/.42)));bot.pose((fx[0]+fx[1])/2,-.12,fx,fx.map((_,k)=>.14*Math.sin(Math.PI*clamp((t-k*.42)/.42))),h,.45,-.2,false,.09*Math.sin(2*Math.PI*clamp((t-1)/.8)));}
 reset();function staticPose(){for(let i=0;i<parts.length;i++)seat(i);observe(3);}
 function tick(dt:number,lighting:number){elapsed+=dt;while(dt>1e-8){const limit=phase==='inspect'?inspection:phase==='build'?stepTime:phase==='lit'?lighting:2;const d=Math.min(dt,limit-time);dt-=d;time+=d;
 if(phase==='inspect'){bot.pose(-1.62,-.12,[-1.62,-1.62],[0,0],home,.3+.12*Math.sin(time),.25,false,.12*Math.sin(time*2));}
 if(phase==='build'){const p=time/stepTime;pose(p,index);if(p>=grab&&!seated.has(index)&&held<0)pick(index);if(p>=release&&!seated.has(index)){seat(index);if(seated.size===bricks.length){phase='lit';litAt=elapsed-dt-(p-release)*stepTime;time=(p-release)*stepTime;continue;}}}
 if(phase==='lit')observe(time);
 if(time>=limit-1e-8){time=0;if(phase==='inspect')phase='build';else if(phase==='build')index++;else if(phase==='lit')phase='reset';else{reset();cycle++;}}}
 return {phase,time,cycle,litAt,seated:seated.size,held};}
 return {tick,staticPose,reset,parts,bot};
}
