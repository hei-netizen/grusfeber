import {rng,noise,clamp,lerp,smooth} from './util.js';
// Radius per sving-grad (1 = hårnål, 6 = nesten rett)
const RAD=[0,17,27,42,66,105,170];
export const CELL=2,TILE=32,PRE=70,POST=170;
export function makeTrack(o){
  for(let a=0;a<60;a++){const t=tryTrack({...o,seed:o.seed+a*7919});if(t)return t;}
  throw new Error('fant ingen bane');
}
function tryTrack(o){
  const R=rng(o.seed),L=o.length,total=PRE+L+POST;
  const K=new Float32Array(total+1),notes=[],straights=[];
  let s=PRE+60,h=0;const w=o.mix||[0,1,2,3,3,2,1];const wsum=w.reduce((a,b)=>a+b);
  let last=0;
  while(s<PRE+L-60){
    let r=R()*wsum,g=1;for(let i=1;i<7;i++){r-=w[i];if(r<=0){g=i;break;}}
    const rad=RAD[g]*(0.9+R()*.25);
    let dir=R()<.5?1:-1;if(Math.abs(h)>.5&&R()<.85)dir=-Math.sign(h);else if(last&&R()<.35)dir=-last;
    const maxA=[0,2.7,1.9,1.5,1.2,.9,.6][g],minA=[0,1.9,1.1,.7,.5,.35,.22][g];
    let ang=minA+R()*(maxA-minA);
    const lim=1.6;const room=lim-dir*h;ang=Math.min(ang,room);
    if(ang<minA*.7){last=dir;s+=3;h+=0;if(R()<.5)continue;dir=-dir;ang=minA+R()*(maxA-minA)*.6;if(lim-dir*h<ang)continue;}
    const len=ang*rad*1.3,n=Math.round(len);
    if(s+n>PRE+L-40)break;
    let sum=0;const prof=[];for(let i=0;i<n;i++){const u=(i+.5)/n;const p=smooth(u,0,.3)*smooth(1-u,0,.3);prof.push(p);sum+=p;}
    for(let i=0;i<n;i++)K[s+i]=dir*ang*prof[i]/sum;
    notes.push({s,e:s+n,dir,g,ang,long:n>70&&g<6&&ang>1.1});
    h+=dir*ang;last=dir;
    const gap=R()<.22?90+R()*110:R()<.45?8+R()*16:25+R()*50;
    straights.push([s+n,Math.round(gap)]);s+=n+Math.round(gap);
  }
  const N=total+1,X=new Float32Array(N),Z=new Float32Array(N),Y=new Float32Array(N),TH=new Float32Array(N),BK=new Float32Array(N),W=new Float32Array(N);
  let x=0,z=0,th=0;
  for(let i=0;i<N;i++){X[i]=x;Z[i]=z;TH[i]=th;const m=th+K[i]*.5;x+=Math.sin(m);z+=Math.cos(m);th+=K[i];}
  // ikke for nær seg selv
  for(let i=0;i<N;i+=6)for(let j=i+110;j<N;j+=6){const dx=X[i]-X[j],dz=Z[i]-Z[j];if(dx*dx+dz*dz<54*54)return null;}
  const ns=o.seed%9973,A=o.hills??1;
  const nat=(x,z)=>A*(noise(x/430,z/430,ns)*30+noise(x/150,z/150,ns+1)*8)+noise(x/42,z/42,ns+2)*1.5+noise(x/14,z/14,ns+3)*.35;
  let y0=new Float32Array(N);for(let i=0;i<N;i++)y0[i]=nat(X[i],Z[i]);
  const blur=(a,r)=>{const p=new Float64Array(N+1);for(let i=0;i<N;i++)p[i+1]=p[i]+a[i];const b=new Float32Array(N);for(let i=0;i<N;i++){const lo=Math.max(0,i-r),hi=Math.min(N-1,i+r);b[i]=(p[hi+1]-p[lo])/(hi-lo+1);}return b;};
  y0=blur(blur(blur(y0,24),18),8);
  // vann: veien løftes til en molo over fjorden
  let water=null;if(o.water){water=[...y0].sort((a,b)=>a-b)[Math.floor(N*o.water)];const f=water+1.5;for(let i=0;i<N;i++){const u=(y0[i]-f)/1.2;y0[i]=u>20?y0[i]:f+1.2*Math.log1p(Math.exp(u));}}
  // hopp og bølger på rettstrekkene
  for(const[a,g]of straights){
    if(g>62&&R()<(o.jumps??.7)){const c=a+Math.round(g*(.45+R()*.15)),H=1.25+R()*.75,D=13+R()*4;
      for(let i=-40;i<=40;i++){const k=c+i;if(k<0||k>=N)continue;const up=i<0?smooth(i,-D*1.5,0):1-smooth(i,1,D*1.15);y0[k]+=H*up;}
      notes.push({s:c-8,e:c+10,jump:true,big:H>1.6});
    }else if(g>34&&R()<.6){const c=a+4,m=Math.min(4,Math.floor(g/15));for(let i=0;i<m*14&&c+i<N;i++)y0[c+i]+=.22*(1-Math.cos(i/14*6.2832));}
  }
  Y.set(blur(y0,2));
  const kb=blur(K,7);
  for(let i=0;i<N;i++){const k=kb[i];BK[i]=clamp(k*(o.bank??9),-.27,.27);
    const nw=noise(i/170,3.3,ns+7);W[i]=lerp(o.w0??3.3,o.w1??4.9,smooth(nw,-.5,.5))+Math.min(1,Math.abs(k)*14);}
  notes.sort((a,b)=>a.s-b.s);
  const tr={o,N,X,Y,Z,TH,K,KB:kb,BK,W,notes,nat,water,start:PRE,finish:PRE+L,length:L};
  tr.gates=[];const ng=o.gates||12;for(let i=1;i<=ng;i++)tr.gates.push(Math.round(PRE+L*i/ng));
  raster(tr);speedProfile(tr);return tr;
}
function raster(t){
  const{X,Z,N}=t;let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(let i=0;i<N;i++){x0=Math.min(x0,X[i]);x1=Math.max(x1,X[i]);z0=Math.min(z0,Z[i]);z1=Math.max(z1,Z[i]);}
  const TS=CELL*TILE,M=200;x0=Math.floor((x0-M)/TS)*TS;z0=Math.floor((z0-M)/TS)*TS;
  const tx=Math.ceil((x1+M-x0)/TS),tz=Math.ceil((z1+M-z0)/TS),nx=tx*TILE+1,nz=tz*TILE+1;
  const D2=new Float32Array(nx*nz).fill(1e6),ID=new Uint16Array(nx*nz),SW=new Float32Array(nx*nz),SY=new Float32Array(nx*nz);
  const r=46;
  for(let i=0;i<N;i++){const px=(X[i]-x0)/CELL,pz=(Z[i]-z0)/CELL,rc=r/CELL;
    for(let b=Math.ceil(pz-rc);b<=pz+rc;b++)for(let a=Math.ceil(px-rc);a<=px+rc;a++){
      const dx=(a-px)*CELL,dz=(b-pz)*CELL,d2=dx*dx+dz*dz;if(d2>r*r)continue;const k=b*nx+a;
      if(d2<D2[k]){D2[k]=d2;ID[k]=i;}const w=1/((d2+4)*(d2+4));SW[k]+=w;SY[k]+=w*t.Y[i];}}
  const tiles=new Uint8Array(tx*tz);const need=165;
  for(let i=0;i<N;i+=8)for(let b=0;b<tz;b++){const cz=z0+(b+.5)*TS-Z[i];if(Math.abs(cz)>need+TS)continue;for(let a=0;a<tx;a++){const cx=x0+(a+.5)*TS-X[i];if(cx*cx+cz*cz<need*need)tiles[b*tx+a]=1;}}
  const H=new Float32Array(nx*nz).fill(-999),LAT=new Float32Array(nx*nz).fill(60),DI=new Float32Array(nx*nz).fill(60),WI=new Float32Array(nx*nz).fill(4);
  for(let tb=0;tb<tz;tb++)for(let ta=0;ta<tx;ta++){if(!tiles[tb*tx+ta])continue;
    for(let b=tb*TILE;b<=tb*TILE+TILE;b++)for(let a=ta*TILE;a<=ta*TILE+TILE;a++){const k=b*nx+a;if(H[k]>-998)continue;
      const x=x0+a*CELL,z=z0+b*CELL,n=t.nat(x,z);if(D2[k]>r*r){H[k]=n;continue;}
      const q=proj(t,x,z,ID[k]);const e=Math.abs(q.lat)-q.w;LAT[k]=q.lat;DI[k]=Math.sqrt(D2[k]);WI[k]=q.w;
      const lc=clamp(q.lat,-q.w-1,q.w+1);let yr=q.y-Math.tan(q.bank)*lc;
      const out=-Math.sign(q.bank)*q.lat>0,bm=out?smooth(Math.abs(q.bank),.05,.2):0;
      yr+=bm*1.35*smooth(e,-.5,2.8);yr-=.32*(1-bm)*smooth(e,.4,1.8)*(1-smooth(e,2.2,5));
      if(e<0)yr+=noise(x/5.5,z/5.5,77)*.035;
      const av=SY[k]/SW[k]+(yr-q.y);const ex=lerp(yr,av,smooth(e,1,7));
      H[k]=t.water!=null?lerp(ex,Math.min(n,n<t.water+3?t.water-1.5:n),smooth(e,2.5,13)):lerp(ex,n,smooth(e,3,25));}}
  Object.assign(t,{x0,z0,nx,nz,tx,tz,tiles,H,LAT,DI,WI});
}
export function proj(t,x,z,i){if(t.open){const d=openDist(t,x,z);return{s:0,lat:Math.max(0,d),y:0,bank:0,w:0,k:0};}
  const s0=Math.sin(t.TH[i]),c0=Math.cos(t.TH[i]);const dx=x-t.X[i],dz=z-t.Z[i];const ds=clamp(dx*s0+dz*c0,-3,3);const lat=dx*c0-dz*s0;
  let f=clamp(i+ds,0,t.N-1.001);const a=Math.floor(f),u=f-a;const I=A=>A[a]+(A[a+1]-A[a])*u;
  return{s:f,lat,y:I(t.Y),bank:I(t.BK),w:I(t.W),k:I(t.KB)};
}
const openDist=(t,x,z)=>{const a=Math.round((x-t.x0)/CELL),b=Math.round((z-t.z0)/CELL);return a<0||b<0||a>=t.nx||b>=t.nz?60:t.DI[b*t.nx+a];};
export function nearest(t,x,z,i,r=8){if(t.open)return 0;let b=i,bd=1e18;const lo=Math.max(0,i-r),hi=Math.min(t.N-1,i+r);for(let j=lo;j<=hi;j++){const dx=x-t.X[j],dz=z-t.Z[j],d=dx*dx+dz*dz;if(d<bd){bd=d;b=j;}}return b;}
export function ground(t,x,z){const fx=(x-t.x0)/CELL,fz=(z-t.z0)/CELL;const a=Math.floor(fx),b=Math.floor(fz);if(a<0||b<0||a>=t.nx-1||b>=t.nz-1)return t.nat(x,z);
  const k=b*t.nx+a,u=fx-a,v=fz-b,H=t.H;const h00=H[k],h10=H[k+1],h01=H[k+t.nx],h11=H[k+t.nx+1];if(h00<-998||h11<-998||h10<-998||h01<-998)return t.nat(x,z);
  return u+v<1?h00+(h10-h00)*u+(h01-h00)*v:h11+(h01-h11)*(1-u)+(h10-h11)*(1-v);}
export function gnormal(t,x,z,o){const e=.9;const nx=ground(t,x-e,z)-ground(t,x+e,z),nz=ground(t,x,z-e)-ground(t,x,z+e),l=1/Math.hypot(nx,2*e,nz);o[0]=nx*l;o[1]=2*e*l;o[2]=nz*l;return o;}
export function gridVal(t,A,x,z){const a=Math.round((x-t.x0)/CELL),b=Math.round((z-t.z0)/CELL);if(a<0||b<0||a>=t.nx||b>=t.nz)return 60;return A[b*t.nx+a];}
export function speedProfile(t){const mu=(t.o.grip??1)*8.6,V=new Float32Array(t.N);
  for(let i=0;i<t.N;i++){const k=Math.abs(t.KB[i])+1e-5;V[i]=Math.min(52,Math.sqrt((mu+Math.abs(t.BK[i])*7)/k));}
  for(let i=t.N-2;i>=0;i--)V[i]=Math.min(V[i],Math.sqrt(V[i+1]**2+2*mu*.72));
  t.V=V;let v=0,T=0;for(let i=t.start;i<t.finish;i++){const acc=Math.min(mu*.7,190/Math.max(v,1))-.0006*v*v;v=Math.min(V[i],Math.sqrt(v*v+2*Math.max(acc,.1)));T+=1/Math.max(v,1);}
  t.est=T;}
