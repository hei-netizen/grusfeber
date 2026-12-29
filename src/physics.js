import {ground,gnormal,nearest,proj} from './track.js';
import {walls} from './city.js';
import {clamp,lerp,smooth} from './util.js';
export const CARS={
  rev:{mass:1150,dr:.85,power:235e3,front:.42,mu:1.0,brake:1,stab:3.4,rear:1.06,steer:1,top:[54,86,120,156,204]},
  loppa:{mass:900,dr:.5,power:158e3,front:1,mu:1.05,stab:2.2,rear:1,brake:1.05,steer:1.12,top:[50,80,112,146,186]},
  elgen:{mass:1290,dr:.3,power:262e3,front:0,mu:1.0,stab:3,rear:1.09,brake:.97,steer:1.05,top:[58,92,128,166,214]},
};
export const COM=.566,WR=.33,WX=.76,WZ=1.27;
const AT=.05,L0=.36;
export const FING={vink:.9,side:14,k:5.2,driv:12,snu:2.75};
export class Car{
  constructor(track,spec){this.t=track;this.c=spec;this.m=spec.mass;this.I=[spec.mass*1.3,spec.mass*1.45,spec.mass*.42];
    this.p=[0,0,0];this.v=[0,0,0];this.q=[0,0,0,1];this.w=[0,0,0];this.R=new Float64Array(9);
    this.wh=[0,1,2,3].map(i=>({x:i%2?-WX:WX,z:i<2?WZ:-WZ,c:.07,on:true,slip:0,spin:0,rot:0,road:true,N:0,cx:0,cy:0,cz:0,sf:0}));
    this.ev=[];this.obst=null;this.reset(track.start);}
  reset(i){const t=this.t,th=t.TH[i];this.snu=null;this.ht=this.fh=0;this.idx=i;this.p=[t.X[i],ground(t,t.X[i],t.Z[i])+COM+.03,t.Z[i]];
    this.v=[0,0,0];this.w=[0,0,0];const n=gnormal(t,this.p[0],this.p[2],[0,1,0]);
    const fx=Math.sin(th),fz=Math.cos(th),d=n[0]*fx+n[2]*fz;let f=[fx-n[0]*d,-n[1]*d,fz-n[2]*d];const l=Math.hypot(...f);f=f.map(a=>a/l);
    const x=[n[1]*f[2]-n[2]*f[1],n[2]*f[0]-n[0]*f[2],n[0]*f[1]-n[1]*f[0]];this.q=fromBasis(x,n,f);this.mat();
    this.gear=1;this.rpm=1100;this.shift=0;this.delta=0;this.air=0;this.thrP=0;this.beta=0;this.s=i;this.lat=0;this.spinT=0;this.flip=0;}
  mat(){const[x,y,z,w]=this.q,R=this.R;R[0]=1-2*(y*y+z*z);R[1]=2*(x*y+z*w);R[2]=2*(x*z-y*w);R[3]=2*(x*y-z*w);R[4]=1-2*(x*x+z*z);R[5]=2*(y*z+x*w);R[6]=2*(x*z+y*w);R[7]=2*(y*z-x*w);R[8]=1-2*(x*x+y*y);}
  get yaw(){return this.w[1];}set yaw(a){this.w[1]=a;}get I1(){return this.I[1];}
  get speed(){return Math.hypot(this.v[0],this.v[1],this.v[2]);}
  step(dt,inp){
    const{t,c,m,R,p,v,w}=this,X=[R[0],R[1],R[2]],Y=[R[3],R[4],R[5]],Zf=[R[6],R[7],R[8]];
    this.idx=nearest(t,p[0],p[2],this.idx,10);const pr=proj(t,p[0],p[2],this.idx);this.s=pr.s;this.lat=pr.lat;this.halfW=pr.w;
    const vf=dot(v,Zf),vl=dot(v,X),sp=Math.hypot(vf,vl);const beta=sp>3?Math.atan2(vl,Math.abs(vf)):0;this.beta=beta;this.vf=vf;
    // styring med lett kontra-hjelp
    const maxD=lerp(.56,.17,smooth(sp,4,40))*c.steer;
    let tgt=inp.steer*maxD;if(vf>4)tgt+=clamp(beta,-.7,.7)*.62;tgt=clamp(tgt,-.66,.66);
    this.delta+=clamp(tgt-this.delta,-4.2*dt,4.2*dt);
    // motor og girkasse
    const kmh=Math.abs(vf)*3.6,top=c.top;let thr=inp.thr,rev=false;
    if(inp.brk>.1&&vf<1.2&&thr<.1){rev=true;}
    this.spinT=lerp(this.spinT,0,dt*3);
    const slipR=1+this.spinT*.35;let rpmT=1000+kmh/top[this.gear-1]*6400*slipR;if(rev)rpmT=1200+kmh*90;
    if(this.shift>0){this.shift-=dt;thr=0;if(this.shift<=0){this.gear=this.next;}}
    else if(!rev){if(rpmT>7250&&this.gear<5&&kmh>top[this.gear-1]*.93){this.next=this.gear+1;this.shift=.17;if(inp.thr>.5)this.ev.push('back');this.ev.push('up');}
      else if(this.gear>1&&kmh<top[this.gear-2]*(inp.brk>.2?.84:.7)){this.next=this.gear-1;this.shift=.11;this.ev.push('down');if(inp.brk>.3&&Math.random()<.5)this.ev.push('back');}}
    if(inp.thr>.7&&kmh<30)rpmT=Math.max(rpmT,4600+Math.sin(this.rpm)*60);
    if(this.air>.15&&inp.thr>.5)rpmT=Math.min(7500,rpmT+1500);
    this.rpm+=(clamp(rpmT,1000,7600)-this.rpm)*Math.min(1,dt*(this.shift>0?9:16));
    if(this.thrP>.6&&inp.thr<.2&&this.rpm>4800)this.ev.push('lift');this.thrP=inp.thr;
    let Fd=thr*Math.min(c.power/Math.max(Math.abs(vf),6),m*13.5-this.gear*900);if(inp.nos)Fd+=thr*m*5.2;if(kmh>top[4]*(inp.nos?1.3:1))Fd=0;
    if(rev)Fd=vf>-9?-m*4.5*inp.brk:0;const Fb=rev?0:inp.brk*m*10.5*c.brake;
    const F=[0,-m*9.81,0],T=[0,0,0],n=[0,1,0];let on=0;const dw=inp.drift&&!inp.hb&&vf>4?smooth(Math.abs(inp.steer),.3,.8)*smooth(sp,8,15)*(1-smooth(Math.abs(beta),.3,.6))*(c.dr??1):0;this.dr=(this.dr||0)+(dw-(this.dr||0))*Math.min(1,dt*(dw>(this.dr||0)?5:3));const DR=this.dr;const grip=(t.o.grip??1)*1.12*c.mu;
    for(let i=0;i<4;i++){const h=this.wh[i],rx=X[0]*h.x+Y[0]*AT+Zf[0]*h.z,ry=X[1]*h.x+Y[1]*AT+Zf[1]*h.z,rz=X[2]*h.x+Y[2]*AT+Zf[2]*h.z;
      const ax=p[0]+rx,ay=p[1]+ry,az=p[2]+rz;const g=ground(t,ax-Y[0]*.55,az-Y[2]*.55);gnormal(t,ax,az,n);
      const un=Math.max(.35,dot(Y,n));const dist=(ay-g-Y[1]*0)*n[1]/un;let comp=L0+WR-dist;
      const front=i<2;h.slip=0;h.on=comp>0&&Y[1]>.2;
      if(!h.on){h.c+=(-.12-h.c)*Math.min(1,dt*10);h.N=0;h.spin=lerp(h.spin,thr*40+Math.abs(vf)/WR*.8,dt*4);h.rot+=h.spin*dt;continue;}
      on++;comp=Math.min(comp,.42);h.c=clamp(comp,-.12,.27);
      const px=rx-Y[0]*(dist-.2),py=ry-Y[1]*(dist-.2),pz=rz-Y[2]*(dist-.2);
      const vx=v[0]+w[1]*pz-w[2]*py,vy=v[1]+w[2]*px-w[0]*pz,vz=v[2]+w[0]*py-w[1]*px;const vn=vx*n[0]+vy*n[1]+vz*n[2];
      let N=m*33*comp-vn*m*(vn<0?2.9:2.3);if(comp>.24)N+=m*190*(comp-.24);N=clamp(N,0,m*26);h.N=N;
      const d=front?this.delta:0,cd=Math.cos(d),sd=Math.sin(d);let fx=Zf[0]*cd+X[0]*sd,fy=Zf[1]*cd+X[1]*sd,fz=Zf[2]*cd+X[2]*sd;
      let k=fx*n[0]+fy*n[1]+fz*n[2];fx-=n[0]*k;fy-=n[1]*k;fz-=n[2]*k;k=1/Math.hypot(fx,fy,fz);fx*=k;fy*=k;fz*=k;
      const lx=n[1]*fz-n[2]*fy,ly=n[2]*fx-n[0]*fz,lz=n[0]*fy-n[1]*fx;
      const vlo=vx*fx+vy*fy+vz*fz,vla=vx*lx+vy*ly+vz*lz;
      const cw=nearest(t,p[0]+px,p[2]+pz,this.idx,4),wl=Math.abs(proj(t,p[0]+px,p[2]+pz,cw).lat),e=wl-t.W[cw];h.road=e<.3;
      const off=smooth(e,0,1.6);h.sf=off;const mu=grip*lerp(1,.74,off)*(front?1:(c.rear??1.04)*(1-.3*DR));const M=mu*N;
      const a=Math.atan2(vla,Math.abs(vlo)+.6);let Fy=-Math.sin(1.42*Math.atan(9.5*a))*M;
      let Fx=Fd*(front?c.front:1-c.front)*.5*(1);if(Fb>0)Fx-=Math.sign(vlo)*Math.min(1,Math.abs(vlo)*1.2)*Fb*(front?.3:.2);
      if(inp.hb&&!front){const sl=Math.hypot(vlo,vla)+.4;Fx=-vlo/sl*M*.62;Fy=-vla/sl*M*.68;h.slip=Math.min(1,sl/8);h.spin=0;}
      else{const lim=M*.96;let ov=0;if(Math.abs(Fx)>lim){ov=Math.abs(Fx)/lim-1;Fx=Math.sign(Fx)*lim*(1-Math.min(.12,ov*.1));}
        const left=Math.sqrt(Math.max(0,1-(Fx/(M+1))**2));Fy*=Math.max(front?.62:c.front>0?.72:.62,left);
        if(ov>0&&Fx>0){this.spinT=Math.min(1.2,this.spinT+ov*dt*5);h.slip=Math.min(1,.3+ov*.6);}
        h.slip=Math.max(h.slip,smooth(Math.abs(a),.12,.5)*smooth(sp,3,12));if(inp.brk>.6&&!rev&&sp>4)h.slip=Math.max(h.slip,.55);
        h.spin=vlo/WR*(1+(ov>0?this.spinT*.8:0));}
      h.rot+=h.spin*dt;
      const rr=N*(.012+off*.085)+off*vlo*vlo*.35;Fx-=Math.sign(vlo)*Math.min(Math.abs(vlo),1)*rr;
      const Gx=n[0]*N+fx*Fx+lx*Fy,Gy=n[1]*N+fy*Fx+ly*Fy,Gz=n[2]*N+fz*Fx+lz*Fy;
      F[0]+=Gx;F[1]+=Gy;F[2]+=Gz;T[0]+=py*Gz-pz*Gy;T[1]+=pz*Gx-px*Gz;T[2]+=px*Gy-py*Gx;
      h.cx=p[0]+rx-Y[0]*dist;h.cy=g;h.cz=p[2]+rz-Y[2]*dist;}
    const V=this.speed,dr=.52*V;F[0]-=dr*v[0];F[1]-=dr*v[1]*.4;F[2]-=dr*v[2];
    const wasAir=this.air;this.air=on?0:this.air+dt;if(on&&wasAir>.28)this.ev.push(['land',Math.min(1,wasAir),Math.abs(this.vy0||0)]);if(!on)this.vy0=v[1];
    // stabilitet
    const wy=dot(w,Y);if(on>=2){let kd=(c.stab??3)+smooth(Math.abs(beta),.45,1)*2.2;if(inp.hb)kd*=.25;
      const lim=grip*10.2/Math.max(sp,6);const want=clamp(vf*Math.tan(inp.steer*maxD*.9)/2.54,-lim,lim)*(inp.hb?1.6:1+.4*DR);add(T,Y,(want-wy)*kd*this.I[1]);
      if(!inp.hb&&sp>8)add(T,Y,beta*this.I[1]*smooth(Math.abs(beta),.3,.8)*5.5);}
    else{gnormal(t,p[0],p[2],n);const tx=Y[1]*n[2]-Y[2]*n[1],ty=Y[2]*n[0]-Y[0]*n[2],tz=Y[0]*n[1]-Y[1]*n[0];const K=m*5.5;T[0]+=tx*K-w[0]*m*1.7;T[1]+=ty*K-w[1]*m*1.2;T[2]+=tz*K-w[2]*m*1.7;}
    // én finger: fingeren bestemmer sladdvinkelen, farten følger med rundt
    if(inp.fing!=null){const f=inp.fing,af=Math.abs(f);this.ht=af>.93?(this.ht||0)+dt:0;
      // helt ut og holdt der: bilen kastes rundt på like lang tid uansett fart
      if(!this.snu&&this.ht>.22&&on>2&&sp>1.5)this.snu={s:Math.sign(f),v:Math.max(sp,9),r:0,t:0};}else this.snu=null;
    const sn=this.snu;if(sn){sn.t+=dt;sn.r+=wy*dt;const f=inp.fing,hold=f*sn.s>.8,bt=Math.atan2(vl,vf),rundt=Math.abs(sn.r)>1.5;if(!hold&&(!rundt||(Math.abs(bt)<.22&&vf>2))||sn.t>1&&sp<1&&!hold)this.snu=null;
      else if(on>1){const k=smooth(sn.t,0,.16),hl=Math.hypot(Zf[0],Zf[2])||1,nx=Zf[0]/hl,nz=Zf[2]/hl;let ax=0,az=0,wt;
        if(hold){wt=sn.s*FING.snu*(Math.abs(bt)>2.7&&bt*sn.s<0?.6:1);const D=Math.max(20,sn.v*.82),hx=v[0]/(sp+.01),hz=v[2]/(sp+.01),ro=Math.min(sp*2.5,D*.9)*sn.s;if(sp>8){ax-=hx*D;az-=hz*D;}else{ax+=nx*13;az+=nz*13;}ax+=hz*ro;az-=hx*ro;}
        else{wt=f*1.3;const q=clamp(vl*7,-30,30),g=vf<0?30:inp.brk>.1?-8:15;ax=nx*g-nz*q;az=nz*g+nx*q;}
        F[0]+=(ax*m-F[0])*k;F[2]+=(az*m-F[2])*k;add(T,Y,clamp((wt-wy)*26,-60,60)*this.I[1]*k);for(const h of this.wh)if(h.on)h.slip=Math.max(h.slip,.8);}}
    if(inp.fing!=null&&!this.snu&&on>2&&vf>2){const f=inp.fing,af=Math.abs(f),k=smooth(sp,5,12),fh=this.fh=af>.85?Math.min(1.5,(this.fh||0)+dt):0,b0=-Math.sign(f)*(Math.pow(af,1.05)*FING.vink+.25*smooth(fh,.4,1.4))*smooth(sp,7,17),phi=f*Math.min(1.55,grip*FING.side/Math.max(sp,5))*(1-.35*this.wh.reduce((a,h)=>a+(h.on?h.sf:0),0)/4);
      add(T,Y,clamp((phi+FING.k*(beta-b0)-wy)*24,-34,34)*this.I[1]*k);const hx=v[0]/sp,hz=v[2]/sp,sF=F[0]*hz-F[2]*hx,ds=clamp(m*sp*phi-sF,-m*9,m*9)*k;F[0]+=hz*ds;F[2]-=hx*ds;const pu=inp.brk>.1?0:thr*Math.sin(Math.min(1,Math.abs(beta)))*m*FING.driv*(1-smooth(kmh,120,175))*k;F[0]+=hx*pu;F[2]+=hz*pu;}
    // karosseri mot bakken
    for(let i=0;i<8;i++){const x=i&1?.78:-.78,y=i&2?.72:-.3,z=i&4?1.95:-1.95;const rx=X[0]*x+Y[0]*y+Zf[0]*z*(i&2?.45:1),ry=X[1]*x+Y[1]*y+Zf[1]*z*(i&2?.45:1),rz=X[2]*x+Y[2]*y+Zf[2]*z*(i&2?.45:1);
      const pen=ground(t,p[0]+rx,p[2]+rz)-(p[1]+ry);if(pen<=0)continue;const vx=v[0]+w[1]*rz-w[2]*ry,vy=v[1]+w[2]*rx-w[0]*rz,vz=v[2]+w[0]*ry-w[1]*rx;
      const N=clamp(m*70*Math.min(pen,.4)-vy*m*3.5,0,m*30),q=.4*N/(Math.hypot(vx,vz)+.5),Gx=-vx*q,Gz=-vz*q;F[0]+=Gx;F[1]+=N;F[2]+=Gz;T[0]+=ry*Gz-rz*N;T[1]+=rz*Gx-rx*Gz;T[2]+=rx*N-ry*Gx;
      if(vy<-3)this.ev.push(['hit',Math.min(1,-vy/10)]);}
    for(let i=0;i<3;i++)v[i]+=F[i]/m*dt;
    const bx=dot(T,X)/this.I[0],by=dot(T,Y)/this.I[1],bz=dot(T,Zf)/this.I[2];for(let i=0;i<3;i++)w[i]+=(X[i]*bx+Y[i]*by+Zf[i]*bz)*dt;
    const wl=Math.hypot(...w);if(wl>7){const k=7/wl;w[0]*=k;w[1]*=k;w[2]*=k;}
    if(this.obst)this.collide(X,Zf);if(t.open)walls(this,t);
    for(let i=0;i<3;i++)p[i]+=v[i]*dt;
    const q=this.q,[a,b,cc,d]=q,hx=w[0]*dt*.5,hy=w[1]*dt*.5,hz=w[2]*dt*.5;
    q[0]+=hx*d+hy*cc-hz*b;q[1]+=hy*d+hz*a-hx*cc;q[2]+=hz*d+hx*b-hy*a;q[3]+=-hx*a-hy*b-hz*cc;const l=1/Math.hypot(...q);for(let i=0;i<4;i++)q[i]*=l;this.mat();
    this.flip=R[4]<.35?this.flip+dt:0;
  }
  // sammenstøt med en annen bil: egen bil får sin halvdel av støtet, svaret sendes til den andre
  bump(o,quiet){const{p,v,w,R}=this,r=.87;if(Math.abs(p[1]-o.p[1])>1.35)return null;const dx=p[0]-o.p[0],dz=p[2]-o.p[2];if(dx*dx+dz*dz>20)return null;let bd=2*r,b=null;
    for(const a of[-1.2,0,1.2])for(const c of[-1.2,0,1.2]){const x=dx+R[6]*a-o.R[6]*c,z=dz+R[8]*a-o.R[8]*c,d=Math.hypot(x,z);if(d<bd){bd=d;b=[x,z,a,c];}}
    if(!b)return null;let nx=1,nz=0;if(bd>1e-3){nx=b[0]/bd;nz=b[1]/bd;}const pen=2*r-bd;p[0]+=nx*pen*.5;p[2]+=nz*pen*.5;o.p[0]-=nx*pen*.5;o.p[2]-=nz*pen*.5;
    const rx=R[6]*b[2]-nx*r,rz=R[8]*b[2]-nz*r,qx=o.R[6]*b[3]+nx*r,qz=o.R[8]*b[3]+nz*r;const vx=v[0]+w[1]*rz-o.v[0]-o.yaw*qz,vz=v[2]-w[1]*rx-o.v[2]+o.yaw*qx,vn=vx*nx+vz*nz;if(vn>=0||quiet)return null;
    const im=1/this.m,io=1/o.m,iI=1/this.I[1],iO=1/o.I1,rn=rz*nx-rx*nz,qn=qz*nx-qx*nz;const j=-1.4*vn/(im+io+rn*rn*iI+qn*qn*iO);const tx=-nz,tz=nx,vt=vx*tx+vz*tz,rt=rz*tx-rx*tz,qt=qz*tx-qx*tz;const jt=clamp(-vt/(im+io+rt*rt*iI+qt*qt*iO),-.3*j,.3*j);
    const fx=nx*j+tx*jt,fz=nz*j+tz*jt;v[0]+=fx*im;v[2]+=fz*im;v[1]+=Math.min(1.4,j*im*.16);w[1]+=(rn*j+rt*jt)*iI;const ov=[-fx*io,-fz*io],ow=-(qn*j+qt*jt)*iO;o.v[0]+=ov[0];o.v[2]+=ov[1];o.yaw+=ow;
    return{a:Math.min(1,-vn/9),dv:ov,dw:ow};}
  collide(X,Z){const{p,v,w}=this;this.obst.query(p[0],p[2],3.4,o=>{
      if(p[1]-COM>o.y+o.h)return;
      const dx=o.x-p[0],dz=o.z-p[2];const a=dx*X[0]+dz*X[2],b=dx*Z[0]+dz*Z[2];const ca=clamp(a,-.84,.84),cb=clamp(b,-2.02,2.02);const ex=a-ca,ez=b-cb;const d=Math.hypot(ex,ez);if(d>o.r)return;
      if(o.soft){if(!o.hit){o.hit=true;const s=this.speed;this.ev.push(['soft',o,s]);v[0]*=o.keep;v[2]*=o.keep;}return;}
      let nx,nz;if(d>1e-4){nx=-(ex*X[0]+ez*Z[0])/d;nz=-(ex*X[2]+ez*Z[2])/d;}else{const l=Math.hypot(dx,dz)||1;nx=-dx/l;nz=-dz/l;}const l=Math.hypot(nx,nz)||1;nx/=l;nz/=l;
      const pen=o.r-d;p[0]+=nx*pen;p[2]+=nz*pen;const rx=X[0]*ca+Z[0]*cb,rz=X[2]*ca+Z[2]*cb;const vx=v[0]+w[1]*rz,vz=v[2]-w[1]*rx;const vn=vx*nx+vz*nz;if(vn>=0)return;
      const rn=rz*nx-rx*nz,im=1/this.m,iI=1/(this.I[1]*1.6);const j=-(1.22)*vn/(im+rn*rn*iI);const tx=-nz,tz=nx,vt=vx*tx+vz*tz,rt=rz*tx-rx*tz;const jt=clamp(-vt/(im+rt*rt*iI),-.25*j,.25*j);
      v[0]+=(nx*j+tx*jt)*im;v[2]+=(nz*j+tz*jt)*im;w[1]+=(rn*j+rt*jt)*iI;this.ev.push(['crash',Math.min(1,-vn/14),o]);});}
}
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];const add=(T,A,k)=>{T[0]+=A[0]*k;T[1]+=A[1]*k;T[2]+=A[2]*k;};
function fromBasis(x,y,z){const m00=x[0],m10=x[1],m20=x[2],m01=y[0],m11=y[1],m21=y[2],m02=z[0],m12=z[1],m22=z[2],t=m00+m11+m22;let s;
  if(t>0){s=.5/Math.sqrt(t+1);return[(m21-m12)*s,(m02-m20)*s,(m10-m01)*s,.25/s];}
  if(m00>m11&&m00>m22){s=2*Math.sqrt(1+m00-m11-m22);return[.25*s,(m01+m10)/s,(m02+m20)/s,(m21-m12)/s];}
  if(m11>m22){s=2*Math.sqrt(1+m11-m00-m22);return[(m01+m10)/s,.25*s,(m12+m21)/s,(m02-m20)/s];}
  s=2*Math.sqrt(1+m22-m00-m11);return[(m02+m20)/s,(m12+m21)/s,.25*s,(m10-m01)/s];}
export class Hash{constructor(c=8){this.c=c;this.m=new Map();}
  add(o){const k=Math.floor(o.x/this.c)*73856+Math.floor(o.z/this.c);let a=this.m.get(k);if(!a)this.m.set(k,a=[]);a.push(o);}
  query(x,z,r,f){const c=this.c;for(let i=Math.floor((x-r)/c);i<=Math.floor((x+r)/c);i++)for(let j=Math.floor((z-r)/c);j<=Math.floor((z+r)/c);j++){const a=this.m.get(i*73856+j);if(a)for(const o of a)f(o);}}}
export function bot(car,skill=1){const t=car.t,sp=car.speed,la=5+sp*.42;const i=Math.min(t.N-2,Math.round(car.s+la));const k=t.KB[Math.min(t.N-1,i+4)];const off=clamp(k*38,-1,1)*Math.max(0,t.W[i]-1.7);
  const th=t.TH[i];const tx=t.X[i]+Math.cos(th)*off-car.p[0],tz=t.Z[i]-Math.sin(th)*off-car.p[2];const R=car.R;const f=tx*R[6]+tz*R[8],l=tx*R[0]+tz*R[2];const a=Math.atan2(l,f);
  const vt=t.V[Math.min(t.N-1,Math.round(car.s+3+sp*.12))]*skill;const e=vt-sp;
  return{steer:clamp(a*3.2-car.w[1]*.12,-1,1),thr:e>0?clamp(e*.5+.15,0,1)*(Math.abs(car.beta)>.6?.5:1):0,brk:e<-1?clamp(-e*.25,0,1):0,hb:false};}
