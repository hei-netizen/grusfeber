// Åpen by: terreng, veinett og bygninger. Ren data, så den kan testes uten skjerm.
import {rng,noise,clamp,lerp,smooth} from './util.js';
import {CELL,TILE,speedProfile} from './track.js';
export const CITY={id:'by',name:'Åpen by',ny:true,open:true,sub:'Kjør fritt · løp, politi, nitro',theme:'by',seed:5,grip:1.06};
const HALF=1472,PITCH=110,G=3,CY=6,SEA=1.5;
const ringR=a=>930+55*Math.sin(2*a+.6)+38*Math.sin(3*a);const ringP=d=>{const a=d*Math.PI/180,r=ringR(a);return[Math.cos(a)*r,Math.sin(a)*r];};
const PIER=[-250,250,-1215,-985];
function base(x,z){const r=Math.hypot(x,z);let y=CY+((noise(x/210,z/210,3)*.5+.5)*17+(noise(x/70,z/70,4)+1)*1.5)*smooth(r,480,700);
  const m=Math.hypot(x,z-1230);y+=66*smooth(m,390,10);y+=smooth(r,1230,1470)*(70+noise(x/120,z/120,9)*40)*smooth(z,-900,-500);
  y=lerp(y,CY,smooth(-z,780,900)*smooth(700-Math.abs(x),0,200));y=lerp(y,-9,smooth(-z,1010,1100)*(1-smooth(z,-900,-500)));return y;}
const inPier=(x,z,m=0)=>x>PIER[0]-m&&x<PIER[1]+m&&z>PIER[2]-m&&z<PIER[3]+30+m;
export const inTown=(x,z)=>Math.abs(x)<G*PITCH+9&&Math.abs(z)<G*PITCH+9;
const nat=(x,z)=>inPier(x,z)?CY-.6:base(x,z);
// myk kurve gjennom punkter
function curve(P,closed){const o=[],n=P.length,g=i=>closed?P[(i%n+n)%n]:P[clamp(i,0,n-1)];for(let i=0;i<(closed?n:n-1);i++){const a=g(i-1),b=g(i),c=g(i+1),d=g(i+2),L=Math.hypot(c[0]-b[0],c[1]-b[1]),k=Math.max(2,Math.round(L/6));for(let j=0;j<k;j++){const t=j/k,f=q=>.5*(2*b[q]+(c[q]-a[q])*t+(2*a[q]-5*b[q]+4*c[q]-d[q])*t*t+(3*b[q]-a[q]-3*c[q]+d[q])*t*t*t);o.push([f(0),f(1)]);}}if(!closed)o.push(P[n-1]);return o;}
// rette strekk med avrundede hjørner
function bend(P,r){const o=[P[0]];for(let i=1;i<P.length-1;i++){const a=P[i-1],b=P[i],c=P[i+1],la=Math.hypot(a[0]-b[0],a[1]-b[1]),lc=Math.hypot(c[0]-b[0],c[1]-b[1]),k=Math.min(r,la/2,lc/2),p=[b[0]+(a[0]-b[0])/la*k,b[1]+(a[1]-b[1])/la*k],q=[b[0]+(c[0]-b[0])/lc*k,b[1]+(c[1]-b[1])/lc*k];for(let j=0;j<=6;j++){const t=j/6,u=1-t;o.push([u*u*p[0]+2*u*t*b[0]+t*t*q[0],u*u*p[1]+2*u*t*b[1]+t*t*q[1]]);}}o.push(P[P.length-1]);return o;}
function resample(P,st){const o=[[...P[0]]];let need=st;for(let i=1;i<P.length;i++){let a=P[i-1];const b=P[i];let L=Math.hypot(b[0]-a[0],b[1]-a[1]);while(L>=need){const t=need/L;a=[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];o.push(a);L-=need;need=st;}need-=L;}return o;}
// kjørelinje med ett punkt per meter, i samme form som en etappe (brukes av robotsjåføren)
export function route(P,o={}){const p=resample(P,1),N=p.length,X=new Float32Array(N),Z=new Float32Array(N),TH=new Float32Array(N),K=new Float32Array(N),KB=new Float32Array(N),W=new Float32Array(N).fill(o.w||5.5);p.forEach((a,i)=>{X[i]=a[0];Z[i]=a[1];});for(let i=0;i<N;i++){const a=Math.max(0,i-1),b=Math.min(N-1,i+1);TH[i]=Math.atan2(X[b]-X[a],Z[b]-Z[a]);if(i){while(TH[i]-TH[i-1]>Math.PI)TH[i]-=2*Math.PI;while(TH[i]-TH[i-1]<-Math.PI)TH[i]+=2*Math.PI;}}
  for(let i=1;i<N;i++)K[i]=TH[i]-TH[i-1];for(let i=0;i<N;i++){let s=0,c=0;for(let j=Math.max(0,i-6);j<=Math.min(N-1,i+6);j++){s+=K[j];c++;}KB[i]=s/c;}
  const t={o:{grip:o.grip??1},N,X,Z,TH,K,KB,W,BK:new Float32Array(N),start:Math.min(o.start??24,N-2),finish:N-(o.slutt??30)};speedProfile(t);return t;}
let C=null;
export function makeCity(){if(C)return C;const roads=[];const add=(n,P,w,ty,lamp,closed)=>{const p=resample(closed?[...P,P[0]]:P,3);roads.push({n,p,w,ty,lamp,closed});};
  const ring=[];for(let d=0;d<360;d+=6)ring.push(ringP(d));const ringC=curve(ring,true);add('ring',ringC,9,1,48,true);
  for(let k=-G;k<=G;k++){const e=G*PITCH;const w=k==0?8:6.2;add('a'+k,[[k*PITCH,-e],[k*PITCH,e]],w,1,36);add('s'+k,[[-e,k*PITCH],[e,k*PITCH]],w,1,36);}
  const e=G*PITCH,xr=(a0)=>ringP(a0);const cross=(ax,sg)=>{let b=0,bd=1e9;for(let d=0;d<360;d+=.1){const q=ringP(d);const off=Math.abs(q[1-ax]);if(q[ax]*sg>0&&off<bd){bd=off;b=q;}}return b;};
  const rE=cross(0,1),rW=cross(0,-1),rN=cross(1,1),rS=cross(1,-1);add('E',[[e,0],[rE[0],0]],8,1,42);add('V',[[-e,0],[rW[0],0]],7,1,42);add('N',[[0,e],[0,rN[1]]],8,1,42);add('S',[[0,-e],[0,rS[1]]],8,1,42);
  const mtn=curve([xr(67),[345,985],[372,1115],[262,1215],[150,1120],[60,1130],[0,1225],[-95,1170],[-205,1255],[-335,1165],[-320,1010],xr(112)]);add('fjell',mtn,5.4,2,0);
  const skog=curve([xr(-33),[640,-300],[560,-120],[575,0],[660,130],[590,270],xr(34)]);add('skog',skog,5,2,0);
  const vill=bend([[-e,-110],[-480,-110],[-480,-230],[-740,-230],[-740,230],[-480,230],[-480,110],[-e,110]],26);add('villa',vill,5.2,1,44);add('villa2',[[-610,-230],[-610,230]],5,1,44);
  const ind=bend([[-220,-e],[-220,-620],[220,-620],[220,-e]],24);add('industri',ind,6.5,1,44);add('kai',[[0,rS[1]],[0,-1150]],8,1,46);
  // høyder på veiene
  for(const r of roads){const y=r.p.map(a=>nat(a[0],a[1])),k=r.n=='fjell'?16:14;for(let q=0;q<2;q++){const c=[...y];for(let i=0;i<y.length;i++){let s=0,n=0;for(let j=-k;j<=k;j++){const u=r.closed?(i+j+y.length)%y.length:clamp(i+j,0,y.length-1);s+=c[u];n++;}y[i]=s/n;}}r.y=y;}
  const x0=-HALF,z0=-HALF,tx=2*HALF/(CELL*TILE),tz=tx,nx=tx*TILE+1,nz=nx,n=nx*nz;const H=new Float32Array(n),D=new Float32Array(n).fill(60),SW=new Float32Array(n),SY=new Float32Array(n),TY=new Uint8Array(n);
  {const s=4,m=(nx-1)/s+1,L=new Float32Array(m*m);for(let b=0;b<m;b++)for(let a=0;a<m;a++)L[b*m+a]=base(x0+a*s*CELL,z0+b*s*CELL);for(let b=0;b<nz;b++)for(let a=0;a<nx;a++){const i=Math.min(m-2,a/s|0),j=Math.min(m-2,b/s|0),u=a/s-i,v=b/s-j,k=j*m+i;H[b*nx+a]=(L[k]*(1-u)+L[k+1]*u)*(1-v)+(L[k+m]*(1-u)+L[k+m+1]*u)*v;}}
  for(const r of roads)for(let i=0;i<r.p.length;i++){const[px,pz]=r.p[i],R=r.w+24,a0=Math.ceil((px-R-x0)/CELL),a1=Math.floor((px+R-x0)/CELL),b0=Math.ceil((pz-R-z0)/CELL),b1=Math.floor((pz+R-z0)/CELL);for(let b=Math.max(0,b0);b<=Math.min(nz-1,b1);b++)for(let a=Math.max(0,a0);a<=Math.min(nx-1,a1);a++){const dx=x0+a*CELL-px,dz=z0+b*CELL-pz,d2=dx*dx+dz*dz;if(d2>R*R)continue;const k=b*nx+a,d=Math.sqrt(d2)-r.w;if(d<D[k]){D[k]=d;TY[k]=r.ty;}const w=1/((d2+9)*(d2+9));SW[k]+=w;SY[k]+=w*r.y[i];}}
  for(let b=0;b<nz;b++)for(let a=0;a<nx;a++){const k=b*nx+a,x=x0+a*CELL,z=z0+b*CELL;if(SW[k]>0)H[k]=lerp(SY[k]/SW[k],H[k],smooth(D[k],2,21));if(inPier(x,z)){H[k]=lerp(CY-.6,H[k],smooth(z,-985,-958));if(H[k]<CY-.6)H[k]=CY-.6;D[k]=Math.min(D[k],-1);TY[k]=3;}else if(inTown(x,z)){D[k]=Math.min(D[k],-.5);if(!TY[k])TY[k]=3;}}
  // ramper: [x,z,retning,lengde,høyde,halv bredde]
  const ramps=[[0,-1120,Math.PI,18,2.6,5],[-150,-1080,Math.PI/2,16,2.2,5],[150,-1090,-Math.PI/2,16,2.2,5],[610,0,Math.PI/2,20,2,6.5],[-55,55,Math.PI/2,14,1.7,5],[0,560,0,20,1.9,6.5]];
  for(const[rx,rz,h,L,Hh,w]of ramps){const s=Math.sin(h),c=Math.cos(h);for(let b=Math.ceil((rz-30-z0)/CELL);b<=(rz+30-z0)/CELL;b++)for(let a=Math.ceil((rx-30-x0)/CELL);a<=(rx+30-x0)/CELL;a++){const dx=x0+a*CELL-rx,dz=z0+b*CELL-rz,f=dx*s+dz*c,l=Math.abs(dx*c-dz*s);if(l>w+.5||f<-L||f>1.2)continue;const u=(f+L)/L;H[b*nx+a]+=Hh*Math.min(1,u)*Math.min(1,u*.55+.45);}}
  const t=C={o:CITY,open:true,nat:(x,z)=>inPier(x,z)?CY-.6:base(x,z)-(Math.abs(x)>HALF||Math.abs(z)>HALF?0:0),water:SEA,x0,z0,nx,nz,tx,tz,H,DI:D,TY,W:new Float32Array(1),half:HALF,roads,ramps,notes:[],gates:[],boxes:[],length:roads.reduce((s,r)=>s+r.p.length*3,0)};
  const dist=(x,z)=>{const a=Math.round((x-x0)/CELL),b=Math.round((z-z0)/CELL);return a<0||b<0||a>=nx||b>=nz?60:D[b*nx+a];};t.dist=dist;
  t.gy=(x,z)=>H[clamp(Math.round((z-z0)/CELL),0,nz-1)*nx+clamp(Math.round((x-x0)/CELL),0,nx-1)];
  // bygninger: {x,z,hx,hz,y,h,k} k: 0 høyhus 1 lav gård 2 industri 3 container 4 villa
  const R=rng(77),B=t.boxes;const box=(x,z,hx,hz,h,k,c)=>{const o={x,z,hx,hz,h,k,c:c??R(),y:t.gy(x,z)-.6};B.push(o);return o;};
  t.parks=[];for(let i=-G;i<G;i++)for(let j=-G;j<G;j++){const cx=(i+.5)*PITCH,cz=(j+.5)*PITCH;if((i==-1&&j==0)||(i==2&&j==-3)||(i==-3&&j==2)){t.parks.push([cx,cz,44]);continue;}const r=Math.hypot(cx,cz)/330,I=43;const cut=R();
      const lot=(a,b,c,d)=>{const m=1.6,hx=(b-a)/2-m,hz=(d-c)/2-m;const tall=R()<.75-r*.45;const h=tall?35+R()*50+(1-Math.min(1,r))*75*R():11+R()*18;box(cx+(a+b)/2,cz+(c+d)/2,hx,hz,h,tall?0:1);if(tall&&R()<.5&&h>55)box(cx+(a+b)/2,cz+(c+d)/2,hx*.62,hz*.62,h+10+R()*22,0);};
      if(cut<.3){lot(-I,-2,-I,I);lot(8,I,-I,-6);lot(8,I,6,I);}else if(cut<.65){lot(-I,-7,-I,-7);lot(7,I,-I,-7);lot(-I,-7,7,I);lot(7,I,7,I);}else{lot(-I,I,-I,-9);lot(-I,-9,9,I);lot(9,I,9,I);}}
  const fits=(x,z,hx,hz,m)=>{for(let a=-hx-m;a<=hx+m;a+=Math.min(4,hx+m))for(let b=-hz-m;b<=hz+m;b+=Math.min(4,hz+m))if(dist(x+a,z+b)<1.5||inTown(x+a,z+b))return false;return B.every(o=>Math.abs(o.x-x)>o.hx+hx+m||Math.abs(o.z-z)>o.hz+hz+m);};
  for(let i=0;i<260;i++){const x=(R()-.5)*760,z=-380-R()*470,hx=9+R()*16,hz=9+R()*14;if(fits(x,z,hx,hz,5))box(x,z,hx,hz,7+R()*9,2);}
  for(let i=0;i<420;i++){const x=-400-R()*430,z=(R()-.5)*620;if(fits(x,z,5.2,4.2,5)&&dist(x,z)<22)box(x,z,5.2,4.2,4.6,4);}
  for(const s of[-1,1])for(let i=0;i<5;i++)for(let j=0;j<4;j++){if(R()<.25)continue;const x=s*(195+(i%2)*26),z=-1010-j*47-(i>>1)*9;if(Math.abs(z+1085)<16)continue;const st=1+(R()*3|0);for(let q=0;q<st;q++)if(!B.some(o=>o.k==3&&Math.abs(o.x-x)<7&&Math.abs(o.z-z)<2.8&&o.lv==q)){const o=box(x,z,6.1,1.25,2.6,3);o.y=CY-.6+q*2.6;o.lv=q;o.top=1;}}
  const bc=t.bc=48,bm=t.bm=new Map();for(const o of B){if(o.lv>0)continue;for(let i=Math.floor((o.x-o.hx-2)/bc);i<=Math.floor((o.x+o.hx+2)/bc);i++)for(let j=Math.floor((o.z-o.hz-2)/bc);j<=Math.floor((o.z+o.hz+2)/bc);j++){const k=i*4096+j;(bm.get(k)||bm.set(k,[]).get(k)).push(o);}}
  t.inside=(x,z,y,m=0)=>{const a=bm.get(Math.floor(x/bc)*4096+Math.floor(z/bc));if(!a)return false;for(const o of a)if(y<o.y+o.h+m&&Math.abs(x-o.x)<o.hx+m&&Math.abs(z-o.z)<o.hz+m)return true;return false;};
  t.sight=(a,b)=>{const L=Math.hypot(b[0]-a[0],b[2]-a[2]),n=Math.ceil(L/4);for(let i=1;i<n;i++){const u=i/n;if(t.inside(lerp(a[0],b[0],u),lerp(a[2],b[2],u),lerp(a[1],b[1],u),.5))return false;}return true;};
  t.near=(x,z,skip=0)=>{let bd=1e18,b=null;for(const r of roads)for(let i=1;i<r.p.length-1;i+=2){const d=(r.p[i][0]-x)**2+(r.p[i][1]-z)**2;if(d<bd&&d>=skip*skip){bd=d;b={r,i,x:r.p[i][0],z:r.p[i][1],th:Math.atan2(r.p[i+1][0]-r.p[i-1][0],r.p[i+1][1]-r.p[i-1][1]),d:0};}}b.d=Math.sqrt(bd);return b;};
  // ruter: gategrid [kolonne,rad] i PITCH
  const g=(a,b)=>[a*PITCH,b*PITCH],fl=P=>bend(P,17);const ringFrom=(a,b)=>{const o=[];const s=b>a?3:-3;for(let d=a;s>0?d<=b:d>=b;d+=s)o.push(ringP(d));return o;};const ang=q=>Math.atan2(q[1],q[0])*180/Math.PI;
  const aN=ang([0,rN[1]]),aE=0,aS=ang([0,rS[1]]);
  t.events=[
    {id:'sentrum',n:'Sentrumsrunden',kr:3000,c:0xff3d81,r:route(fl([g(-1,-2.9),g(-1,1),g(1,1),g(1,-1),g(3,-1),g(3,3),g(-3,3),g(-3,-2),g(0,-2),g(0,2.2)]),{w:5.5})},
    {id:'ringen',n:'Motorveien rundt',kr:6000,c:0x35d6ff,r:route(curve(ringFrom(-80,276)),{w:8.5})},
    {id:'fjellet',n:'Fjelløpet',kr:5000,c:0xffb52e,r:route(bend([g(0,1.2),[0,rN[1]],...curve(ringFrom(aN-3,69)),...mtn.slice(3)],16),{w:4.6,grip:.92})},
    {id:'havna',n:'Havneløpet',kr:4000,c:0x7dff6a,r:route(bend([[0,-640],[220,-620],[220,-330],[110,-330],[110,-220],[-220,-220],[-220,-620],[0,-620],[0,rS[1]],[0,-1060]],17),{w:5.5})}];
  for(const v of t.events){v.g=[];const L=v.r.finish-v.r.start,n=Math.round(L/170);for(let i=1;i<=n;i++)v.g.push(Math.round(v.r.start+L*i/n));}
  const tour=route(bend([g(0,-2.5),g(0,1),g(2,1),g(2,0),[rE[0],0],...curve(ringFrom(4,aN-3)),[0,rN[1]-20],g(0,0)],17),{w:6});Object.assign(t,{tour,X:tour.X,Z:tour.Z,TH:tour.TH,KB:tour.KB,V:tour.V,N:tour.N,start:40,finish:tour.N-40,est:1});
  t.traps=[[0,150,0],[-150,0,0],[...ringP(35),0],[...ringP(155),0],[...ringP(-45),0],[0,-480,0]].map(([x,z])=>{const q=t.near(x,z);return{x:q.x,z:q.z,th:q.th,w:q.r.w};});
  t.loot=[];const L0=[[0,1229],[372,1115],[-335,1165],[0,-1185],[-230,-1200],[230,-1200],[-55,55],[275,-275],[-275,275],[560,-120],[660,130],[-740,230],[-610,0],[-740,-230],[220,-620],[-220,-620],[330,330],[-330,-330],[...ringP(90)],[...ringP(200)]];for(const[x,z]of L0)t.loot.push({x,z,y:t.gy(x,z)+1.3});
  return t;}
// støt mot vegger
export function walls(c,t){const{p,v,w,R}=c;for(const s of[-1.2,0,1.2]){const cx=p[0]+R[6]*s,cz=p[2]+R[8]*s,a=t.bm.get(Math.floor(cx/t.bc)*4096+Math.floor(cz/t.bc));if(!a)continue;for(const o of a){if(p[1]-.5>o.y+o.h)continue;const dx=cx-o.x,dz=cz-o.z,ax=Math.abs(dx)-o.hx,az=Math.abs(dz)-o.hz;if(ax>.87||az>.87)continue;let nx=0,nz=0,pen;
      if(ax>0&&az>0){const d=Math.hypot(ax,az);if(d>.87)continue;nx=Math.sign(dx)*ax/d;nz=Math.sign(dz)*az/d;pen=.87-d;}else if(ax>az){nx=Math.sign(dx)||1;pen=.87-ax;}else{nz=Math.sign(dz)||1;pen=.87-az;}
      p[0]+=nx*pen;p[2]+=nz*pen;const rx=R[6]*s-nx*.87,rz=R[8]*s-nz*.87,vx=v[0]+w[1]*rz,vz=v[2]-w[1]*rx,vn=vx*nx+vz*nz;if(vn>=0)continue;const im=1/c.m,iI=1/(c.I[1]*1.6),rn=rz*nx-rx*nz,j=-1.25*vn/(im+rn*rn*iI),X=-nz,Z=nx,vt=vx*X+vz*Z,rt=rz*X-rx*Z,jt=clamp(-vt/(im+rt*rt*iI),-.18*j,.18*j);v[0]+=(nx*j+X*jt)*im;v[2]+=(nz*j+Z*jt)*im;w[1]+=(rn*j+rt*jt)*iI;if(-vn>1)c.ev.push(['crash',Math.min(1,-vn/16),o]);}}}
