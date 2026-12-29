// En motspillers bil: beregnes videre mellom nettpakkene, og kan kollideres med.
import * as T from 'three';
import {buildCar,mergeCar} from './carmodel.js';
import {CARS} from './physics.js';
import {clamp} from './util.js';
const qa=new T.Quaternion(),qb=new T.Quaternion(),UP=new T.Vector3(0,1,0),qy=new T.Quaternion();
const num=(a,n)=>Array.isArray(a)&&a.length==n&&a.every(Number.isFinite);
export class Remote{
  constructor(id,name,car,col){this.id=id;this.name=name;this.car=car;this.col=col;this.c=CARS[car];this.m=this.c.mass;this.I1=this.m*1.45;
    this.p=[0,0,0];this.v=[0,0,0];this.q=[0,0,0,1];this.yaw=0;this.R=new Float64Array(9);this.s=0;this.n=null;this.age=99;this.soft=0;this.hitT=-9;this.gh=true;this.rot=0;this.delta=0;this.seq=-1e9;this.fin=null;
    this.model=buildCar(car,false,col);mergeCar(this.model);this.wh=[0,1,2,3].map(()=>({vc:.07,rot:0}));this.model.root.visible=false;}
  packet(m){if(!Number.isFinite(m.t)||m.t<=this.seq||!num(m.p,3)||!num(m.q,4)||!num(m.v,3))return;const l=Math.hypot(...m.q);if(l<.5)return;this.seq=m.t;const first=!this.n;
    this.n={t:m.t,p:m.p,q:m.q.map(a=>a/l),v:m.v.map(a=>clamp(a,-90,90)),w:clamp(+m.w||0,-7,7)};this.s=+m.s||0;this.gh=!!m.g;this.delta=clamp(+m.d||0,-.7,.7);this.brk=!!m.b;this.age=0;if(first||m.g&&this.dist()>6)this.snap();}
  dist(){return Math.hypot(this.n.p[0]-this.p[0],this.n.p[1]-this.p[1],this.n.p[2]-this.p[2]);}
  snap(){this.p=[...this.n.p];this.v=[...this.n.v];this.q=[...this.n.q];this.yaw=this.n.w;}
  step(dt,now){const n=this.n;if(!n)return;this.age+=dt;const e=clamp(now-n.t,0,.4);const k=this.soft>0?2.5:11;this.soft-=dt;const f=1-Math.exp(-k*dt);let far=0;
    if(this.age>.6)for(let i=0;i<3;i++)this.v[i]*=1-Math.min(1,dt*3);
    for(let i=0;i<3;i++){const g=n.p[i]+n.v[i]*e;this.p[i]+=this.v[i]*dt;const d=g-this.p[i];far+=d*d;this.p[i]+=d*f;if(this.age<.6)this.v[i]+=(n.v[i]-this.v[i])*f;}
    if(far>196)this.snap();
    qb.set(...n.q);qy.setFromAxisAngle(UP,n.w*e);qb.premultiply(qy);if(this.soft>0){qa.set(...this.q);qy.setFromAxisAngle(UP,this.yaw*dt);qa.premultiply(qy);}else{qa.set(...this.q);this.yaw=n.w;}
    qa.slerp(qb,f);this.q=[qa.x,qa.y,qa.z,qa.w];const[x,y,z,w]=this.q,R=this.R;R[0]=1-2*(y*y+z*z);R[2]=2*(x*z-y*w);R[6]=2*(x*z+y*w);R[7]=2*(y*z-x*w);R[8]=1-2*(x*x+y*y);
    this.rot+=(this.v[0]*R[6]+this.v[2]*R[8])/.33*dt;}
  get solid(){return this.n&&!this.gh&&this.age<1.2&&this.fin==null;}
  draw(){const on=!!this.n&&this.age<8;this.model.root.visible=on;if(!on)return;for(const w of this.wh)w.rot=this.rot;this.model.pose(this.p,this.q,this.wh,this.delta);this.model.red.emissiveIntensity=this.brk?4.2:.6;}
}
