import * as T from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import type { Brick } from './castle-plan';
const materials=new Map<string,T.MeshStandardMaterial>();
export function material(color:string){let m=materials.get(color);if(!m){m=new T.MeshStandardMaterial({color,roughness:.32,metalness:color==='#323741'?.65:.08});materials.set(color,m);}return m;}
export function mesh(p:T.Object3D,g:T.BufferGeometry,c:string,x=0,y=0,z=0){const m=new T.Mesh(g,material(c));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;p.add(m);return m;}
export function box(p:T.Object3D,w:number,h:number,d:number,c:string,x=0,y=0,z=0,r=.025){return mesh(p,new RoundedBoxGeometry(w,h,d,2,Math.min(r,w/2,h/2,d/2)),c,x,y,z);}
const ivory='#f5e5c0',metal='#323741',blue='#225ac2',orange='#ee6526',black='#111820';
function orb(p:T.Object3D,r:number,c:string,x=0,y=0,z=0){return mesh(p,new T.SphereGeometry(r,16,12),c,x,y,z);}
function disk(p:T.Object3D,r:number,h:number,c:string,x:number,y:number,z:number){return mesh(p,new T.CylinderGeometry(r,r,h,20),c,x,y,z);}
export function group(p:T.Object3D){const o=new T.Group();p.add(o);return o;}
export function brickModel(root:T.Object3D,b:Brick){const g=group(root),[w,h,d]=b.size;g.name=b.id;
  if(b.shape==='roof'){mesh(g,new T.ConeGeometry(w/2,h,16),b.color,0,h/2);disk(g,w*.50,.09,b.color,0,.045,0);}
  else if(b.shape==='arch'){const s=new T.Shape(),r=w*.32;s.moveTo(-w/2,0);s.lineTo(-r,0);s.absellipse(0,0,r,h*.79,Math.PI,0,true,0);s.lineTo(w/2,0);s.lineTo(w/2,h);s.lineTo(-w/2,h);s.closePath();mesh(g,new T.ExtrudeGeometry(s,{depth:d-.03,bevelEnabled:true,bevelSegments:2,bevelSize:.012,bevelThickness:.012,curveSegments:16}),b.color,0,.012,-d/2+.015);}
  else box(g,w-.008,h-.008,d-.008,b.color,0,h/2,0);
  if(b.shape!=='roof'){const n=Math.max(1,Math.round(w/.31)),m=Math.max(1,Math.round(d/.31));const studs=new T.InstancedMesh(new T.CylinderGeometry(.083,.083,.055,12),material(b.color),n*m);const mat=new T.Matrix4();for(let i=0;i<n;i++)for(let j=0;j<m;j++)studs.setMatrixAt(i*m+j,mat.makeTranslation((i+.5-n/2)*w/n,h+.021,(j+.5-m/2)*d/m));g.add(studs);}return g;
}
function rod(parent:T.Object3D,r:number,color:string){return mesh(parent,new T.CylinderGeometry(r,r*.85,1,16),color);}
const up=new T.Vector3(0,1,0), delta=new T.Vector3();
function link(o:T.Object3D,a:T.Vector3,b:T.Vector3){delta.subVectors(b,a);o.position.copy(a).lerp(b,.5);o.scale.y=delta.length();o.quaternion.setFromUnitVectors(up,delta.normalize());}
function limb(p:T.Object3D,rad:number,c:string){const upper=rod(p,rad,metal),lower=rod(p,rad*1.23,c),joint=orb(p,rad*1.18,black);return (a:T.Vector3,b:T.Vector3,bend:T.Vector3)=>{link(upper,a,bend);link(lower,bend,b);joint.position.copy(bend);};}
const v=(x:number,y:number,z:number)=>new T.Vector3(x,y,z);
export function robotModel(scene:T.Scene){const torso=group(scene);box(torso,.88,.92,.70,ivory,0,0,0,.23);box(torso,.48,.21,.04,metal,0,.13,.35,.07);box(torso,.27,.035,.05,'#98edd4',0,.13,.377);disk(torso,.33,.17,metal,0,-.49,0);box(torso,.74,.34,.58,ivory,0,-.68,0,.15);disk(torso,.23,.3,metal,0,.55,0);
 const head=group(torso);head.position.y=1.04;box(head,1.43,1.14,1.08,ivory,0,0,0,.30);box(head,1.20,.86,.23,black,0,-.015,.49,.23);
 for(const sign of [-1,1]){box(head,.10,.20,.052,'#a1ffde',sign*.28,.045,.616,.05);const ear=disk(head,.23,.11,orange,sign*.70,-.04,0);ear.rotation.z=Math.PI/2;const cap=disk(head,.16,.04,'#b44e1e',sign*.774,-.04,0);cap.rotation.z=Math.PI/2;disk(head,.089,.08,blue,sign*.18,.593,0);}
 const smile=new T.QuadraticBezierCurve3(v(-.14,-.16,.616),v(0,-.32,.65),v(.14,-.16,.616));mesh(head,new T.TubeGeometry(smile,14,.023,6,false),'#a1ffde');
 const grip=group(scene),fingers=[-1,1].map(s=>box(grip,.073,.21,.14,metal,s*.14,.02,0,.025));box(grip,.36,.12,.23,ivory,0,.15,0,.045);
 const active=limb(scene,.108,blue), idle=limb(scene,.105,blue), free=box(scene,.24,.28,.23,metal);
 const shoulders=[-1,1].map(s=>orb(torso,.185,metal,s*.47,.25,0));const legs=[-1,1].map(()=>limb(scene,.117,ivory));const shoes=[-1,1].map(()=>box(scene,.34,.22,.52,ivory,0,0,0,.09));
 function pose(x:number,z:number,footX:number[],footLift:number[],hand:T.Vector3,yaw:number,focus:number,closed:boolean,nod:number){torso.position.set(x,1.56+(footLift[0]+footLift[1])*.13,z);torso.rotation.set(focus*.08,yaw,focus*-.09);head.rotation.set(.10+focus*.18+nod,.09+focus*.15,-.08+nod*.2);torso.updateMatrixWorld(true);
 shoulders.forEach((j,i)=>{const a=j.getWorldPosition(new T.Vector3());if(i){const elbow=a.clone().lerp(hand,.48);elbow.z-=.28;elbow.y+=.16+.16*Math.cos(focus*3);active(a,hand.clone().add(v(0,.18,0)),elbow);}else{const end=a.clone().add(v(-.26,-.85,.26+focus*.11));idle(a,end,a.clone().add(v(-.31,-.43,-.04)));free.position.copy(end);}});
 grip.position.copy(hand);fingers.forEach((f,i)=>f.position.x=(i?1:-1)*(closed?.13:.21));
 legs.forEach((draw,i)=>{const side=i?1:-1,hip=torso.localToWorld(v(.24*side,-.68,0));const foot=v(footX[i]+side*.24,.19+footLift[i],z+side*-.06);shoes[i].position.copy(foot);shoes[i].rotation.y=yaw*.65;draw(hip,foot,hip.clone().lerp(foot,.55).add(v(0,0,.10+footLift[i])));});}
 return {grip,pose};
}
