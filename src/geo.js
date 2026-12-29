import * as T from 'three';
import {hash2} from './util.js';
const C=h=>new T.Color().setHex(h);
// Slår sammen deler til én geometri med vertexfarger og flate normaler
export function bake(parts){const P=[],N=[],K=[];const v=new T.Vector3(),a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),ab=new T.Vector3(),ac=new T.Vector3(),col=new T.Color();
  for(const p of parts){let g=p.g.index?p.g.toNonIndexed():p.g;const A=g.attributes.position;const m=new T.Matrix4();m.compose(new T.Vector3(...(p.p||[0,0,0])),new T.Quaternion().setFromEuler(new T.Euler(...(p.r||[0,0,0]))),new T.Vector3(...(p.s||[1,1,1])));
    const flip=m.determinant()<0;const pts=[];for(let i=0;i<A.count;i++){v.fromBufferAttribute(A,i);if(p.j){const h=(k)=>hash2(Math.round(v.x*97),Math.round(v.y*97),Math.round(v.z*97)+k*131+(p.seed||0))-.5;const x=h(1),y=h(2),z=h(3);v.x+=x*p.j;v.y+=y*p.j;v.z+=z*p.j;}if(p.f)p.f(v);v.applyMatrix4(m);pts.push(v.clone());}
    for(let i=0;i<pts.length;i+=3){a.copy(pts[i]);b.copy(pts[flip?i+2:i+1]);c.copy(pts[flip?i+1:i+2]);const n=ab.subVectors(b,a).cross(ac.subVectors(c,a)).normalize().clone();
      for(const q of[a,b,c]){P.push(q.x,q.y,q.z);N.push(n.x,n.y,n.z);if(typeof p.c=='function')p.c(q,n,col);else col.setHex(p.c);K.push(col.r,col.g,col.b);}}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('color',new T.Float32BufferAttribute(K,3));g.computeBoundingSphere();return g;}
const grad=(lo,hi,y0,y1,snow)=>{const A=C(lo),B=C(hi),S=C(0xf2f6fb);return(q,n,c)=>{const t=T.MathUtils.clamp((q.y-y0)/(y1-y0),0,1)*.6+T.MathUtils.clamp(n.y*.5+.35,0,1)*.4;c.copy(A).lerp(B,t);if(snow&&n.y>.12)c.lerp(S,Math.min(1,(n.y-.12)*2.6)*snow);};};
export function trees(th){const o={};const sn=th.snow||0;const tr=C(th.trunk),tk=(q,n,c)=>{c.copy(tr).multiplyScalar(.75+.35*Math.max(0,n.x*.6+.4));};
  const gran=(seed,lo)=>{const t=lo?3:6,p=[{g:new T.CylinderGeometry(.16,.3,2.2,lo?4:6,1,true),p:[0,1,0],c:tk}];const H=11.5;
    for(let i=0;i<t;i++){const u=i/t,r=(2.55*(1-u)+.35)*(1+.12*Math.sin(seed+i*2.1)),h=lo?5.2:3.1;p.push({g:new T.ConeGeometry(r,h,lo?5:8,1,false),p:[Math.sin(seed+i)*.1,1.5+u*(H-2.6)+h/2,Math.cos(seed*2+i)*.1],r:[.04*Math.sin(i+seed),i*1.3+seed,.04*Math.cos(i)],j:lo?0:.42,seed:seed*7+i,c:grad(th.con[0],th.con[1],2,H,sn)});}return bake(p);};
  const furu=(seed,lo)=>{const p=[{g:new T.CylinderGeometry(.17,.34,9,lo?4:6,lo?1:3,true),p:[0,4.4,0],f:v=>{v.x+=Math.sin(v.y*.4+seed)*.22;},c:(q,n,c)=>{c.setHex(q.y>4?0xa8693f:0x6b4a3a).multiplyScalar(.8+.3*Math.max(0,n.x));}}];
    const B=[[0,9.6,0,2.2],[1.4,8.2,.5,1.5],[-1.3,8.6,-.6,1.6],[.2,11,.3,1.3]];(lo?B.slice(0,2):B).forEach((b,i)=>p.push({g:new T.IcosahedronGeometry(b[3],lo?0:1),p:[b[0],b[1],b[2]],s:[1.15,.55,1.15],j:lo?0:.4,seed:seed+i*5,c:grad(th.con[0],th.con[1],7,12,sn)}));return bake(p);};
  const lauv=(seed,lo,pal,white)=>{const p=[{g:new T.CylinderGeometry(white?.1:.2,white?.19:.42,4.6,lo?4:6,lo?1:3,true),p:[0,2.2,0],f:v=>{v.x+=Math.sin(v.y*.5+seed)*.2;},c:white?(q,n,c)=>{const d=hash2(Math.round(q.y*2.2),Math.round(Math.atan2(q.z,q.x)*1.3),3)<.22;c.setHex(d?0x3a3432:0xe9e4da);}:tk}];
    if(!lo&&!white){p.push({g:new T.CylinderGeometry(.08,.17,2.6,5,1,true),p:[.75,4.3,.1],r:[0,0,-.75],c:tk},{g:new T.CylinderGeometry(.08,.16,2.4,5,1,true),p:[-.6,4.5,-.2],r:[.2,0,.65],c:tk});}
    const B=white?[[0,6,0,1.5],[.5,7.6,.2,1.25],[-.6,4.9,.3,1.1],[.7,5,-.4,1.05],[0,8.9,0,.8]]:[[0,6.9,0,2.2],[1.7,5.7,.4,1.7],[-1.7,6,-.3,1.8],[.3,5.6,-1.6,1.5],[-.2,8.6,.2,1.45],[.1,5.5,1.5,1.4]];
    (lo?B.slice(0,3):B).forEach((b,i)=>p.push({g:new T.IcosahedronGeometry(b[3]*(lo?1.15:1),lo?0:1),p:[b[0]+Math.sin(seed*3+i)*.3,b[1],b[2]+Math.cos(seed*5+i)*.3],s:[1.12,white?1:.82,1.12],j:lo?0:b[3]*.3,seed:seed*3+i,c:grad(pal[0],pal[1],4,9.5,sn*.9)}));return bake(p);};
  o.gran=[[gran(1),gran(1,1)],[gran(4.4),gran(4.4,1)]];o.furu=[[furu(1),furu(1,1)]];o.lauv=[[lauv(1,0,th.leaf[0]),lauv(1,1,th.leaf[0])],[lauv(3.3,0,th.leaf[1]),lauv(3.3,1,th.leaf[1])]];o.bjork=[[lauv(2,0,th.leaf[0],1),lauv(2,1,th.leaf[0],1)],[lauv(5,0,th.leaf[1],1),lauv(5,1,th.leaf[1],1)]];
  return o;}
export function rock(seed,sn,sand){return bake([{g:new T.IcosahedronGeometry(1,1),s:[1.2,.75,1],j:.5,seed,c:sand?grad(0x8a4526,0xc9764a,-.6,.8):grad(0x6d6c6a,0x9b9891,-.6,.8,sn)}]);}
// fjellvegg i ørkenen: hyller i lag, mørkere nederst i sprekkene
export function klippe(seed,lo){const A=C(0x8c3f22),B=C(0xc8683a),D=C(0xe09a62),g=new T.CylinderGeometry(1,1,1,lo?9:18,lo?4:11,false);return bake([{g,p:[0,0,0],f:v=>{const u=v.y+.5,a=Math.atan2(v.z,v.x),r0=Math.hypot(v.x,v.z);if(r0>.01){const h=Math.floor(u*4.99)/4,s=hash2(Math.round(a*2.6+20),seed,3),n=hash2(Math.round(a*7+40),Math.round(u*11),seed);const r=9.4*(1.12-.42*h-.1*u)*(.74+.42*s)*(.92+.16*n);v.x=Math.cos(a)*r*1.25;v.z=Math.sin(a)*r;v.y=u*(20+7*s)-1;}else v.y=u*24-1;},c:(q,n,c)=>{const l=hash2(Math.round(q.y*.55),seed,7);c.copy(A).lerp(B,l).lerp(D,Math.max(0,n.y)*.6);c.multiplyScalar(.6+.4*T.MathUtils.clamp(q.y/9,0,1));}}]);}
export function bush(th){return bake([[0,.5,0,.8],[.7,.4,.2,.55],[-.6,.38,-.2,.6]].map((b,i)=>({g:new T.IcosahedronGeometry(b[3],1),p:b.slice(0,3),s:[1,.8,1],j:.28,seed:i,c:grad(th.leaf[0][0],th.leaf[0][1],0,1.2,th.snow)})));}
export function tuft(){const g=new T.BufferGeometry(),P=[],K=[];for(let i=0;i<5;i++){const a=i*2.4,r=.1+.05*i,x=Math.cos(a)*r,z=Math.sin(a)*r,h=.35+.3*((i*7)%5)/5,w=.045,lx=Math.cos(a)*.16,lz=Math.sin(a)*.16;const px=-Math.sin(a+.7)*w,pz=Math.cos(a+.7)*w;P.push(x-px,0,z-pz,x+px,0,z+pz,x+lx,h,z+lz);K.push(.62,.62,.62,.62,.62,.62,1.15,1.15,1.15);}
  g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(K,3));g.setAttribute('normal',new T.Float32BufferAttribute(new Array(15).fill([0,1,0]).flat(),3));return g;}
export function flower(){return bake([{g:new T.ConeGeometry(.02,.4,3),p:[0,.2,0],c:0x6d8a45},{g:new T.OctahedronGeometry(.075),p:[0,.42,0],s:[1.2,.6,1.2],c:0xffffff}]);}
export function person(jacket,pants,skin,hat,pose){const arm=pose?2.6:.35;return bake([
  {g:new T.BoxGeometry(.16,.8,.2),p:[-.1,.4,0],c:pants},{g:new T.BoxGeometry(.16,.8,.2),p:[.1,.4,0],c:pants},{g:new T.CylinderGeometry(.2,.25,.68,6),p:[0,1.1,0],s:[1,1,.75],c:jacket},
  {g:new T.CylinderGeometry(.065,.075,.62,5),p:[.3,pose?1.55:1.12,0],r:[0,0,pose?-.35:arm],c:jacket},{g:new T.CylinderGeometry(.065,.075,.62,5),p:[-.3,pose?1.55:1.12,0],r:[0,0,pose?.35:-arm],c:jacket},
  {g:new T.IcosahedronGeometry(.16,1),p:[0,1.62,0],c:skin},{g:new T.CylinderGeometry(.13,.18,.16,7),p:[0,1.74,0],c:hat}]);}
export function hytte(sn){const R=0x9a2f24,W=0xf0ece2;const roof=(q,n,c)=>{c.setHex(sn?0xf2f6fb:0x6f8246);if(n.y<.2)c.setHex(0x4a3a30);};const p=[{g:new T.BoxGeometry(7,3,5),p:[0,1.5,0],c:R},{g:new T.BoxGeometry(7.4,.5,5.4),p:[0,.1,0],c:0x77736d}];
  const s=new T.Shape([new T.Vector2(-2.5,0),new T.Vector2(2.5,0),new T.Vector2(0,1.9)]);p.push({g:new T.ExtrudeGeometry(s,{depth:7,bevelEnabled:false}),p:[-3.5,3,0],r:[0,Math.PI/2,0],c:R});
  for(const k of[-1,1])p.push({g:new T.BoxGeometry(7.9,.28,3.6),p:[0,3.98,k*1.42],r:[k*.65,0,0],c:roof});
  p.push({g:new T.BoxGeometry(.8,1.9,.8),p:[1.8,5,.5],c:0x8d8780},{g:new T.BoxGeometry(1,2,.12),p:[-1.2,1.3,2.52],c:0x2f4a3c});
  for(const x of[.6,2.3])p.push({g:new T.BoxGeometry(1.2,1.1,.1),p:[x,1.8,2.51],c:W},{g:new T.BoxGeometry(.94,.84,.12),p:[x,1.8,2.53],c:0xffd48a});
  for(const x of[-3.5,3.5])for(const z of[-2.5,2.5])p.push({g:new T.BoxGeometry(.18,3.1,.18),p:[x,1.5,z],c:W});
  for(const z of[-1.1,1.1])for(const x of[-3.52,3.52])p.push({g:new T.BoxGeometry(.1,.9,.9),p:[x,1.8,z],c:W},{g:new T.BoxGeometry(.13,.7,.7),p:[x,1.8,z],c:0xffd48a});return bake(p);}
export function elg(){const B=0x4d392c,L=0x8f8272;const p=[{g:new T.BoxGeometry(.75,.95,1.9),p:[0,1.75,0],j:.12,c:B},{g:new T.BoxGeometry(.6,.85,.7),p:[0,2.05,.95],r:[-.4,0,0],j:.1,c:B},{g:new T.BoxGeometry(.32,.38,.95),p:[0,2.45,1.6],r:[.35,0,0],c:B},{g:new T.BoxGeometry(.12,.35,.12),p:[0,1.95,1.3],c:B}];
  for(const x of[-.24,.24])for(const z of[-.75,.7])p.push({g:new T.CylinderGeometry(.09,.07,1.45,5),p:[x,.7,z],c:L});
  for(const k of[-1,1]){p.push({g:new T.BoxGeometry(.75,.06,.4),p:[k*.6,2.95,1.25],r:[0,k*.3,k*.35],c:0xb8a384});for(let i=0;i<4;i++)p.push({g:new T.ConeGeometry(.05,.35,4),p:[k*(.4+i*.2),3.15+i*.07,1.4-i*.08],c:0xc9b594});}return bake(p);}
export function fence(){const p=[];const G=0x8f867a;for(let i=0;i<2;i++){for(const o of[-.09,.09])p.push({g:new T.CylinderGeometry(.045,.05,1.5,5),p:[o,.6,i*1.5-1.5],c:G});}
  for(let i=0;i<7;i++)p.push({g:new T.CylinderGeometry(.035,.045,2.5,4),p:[0,.62,-1.6+i*.42],r:[.95,0,0],c:i%2?0x9b9285:0x857c70});return bake(p);}
export function bale(){return bake([{g:new T.CylinderGeometry(.62,.62,1.15,12),p:[0,.6,0],r:[0,0,Math.PI/2],j:.05,c:(q,n,c)=>{c.setHex(Math.abs(n.x)>.8?0xe6cf8e:0xcfae62);}}]);}
export function logs(){const p=[];[[0,.3],[.62,.3],[-.62,.3],[.31,.83],[-.31,.83],[0,1.36]].forEach(([x,y],i)=>p.push({g:new T.CylinderGeometry(.29,.31,5,8),p:[x,y,(i%3)*.15],r:[Math.PI/2,0,0],c:(q,n,c)=>{c.setHex(Math.abs(n.z)>.8?0xe0b985:0x6f5140);}}));return bake(p);}
export function tent(col){const p=[{g:new T.ConeGeometry(2.5,1.1,4),p:[0,2.75,0],r:[0,Math.PI/4,0],c:col}];for(const x of[-1.6,1.6])for(const z of[-1.6,1.6])p.push({g:new T.CylinderGeometry(.05,.05,2.3,5),p:[x,1.1,z],c:0xdedede});p.push({g:new T.BoxGeometry(2.6,.9,.7),p:[0,.45,-1.1],c:0xf2efe6});return bake(p);}
