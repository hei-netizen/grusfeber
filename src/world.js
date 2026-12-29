import * as T from 'three';
import {THEMES} from './themes.js';
import * as G from './geo.js';
import {CELL,TILE,ground,gridVal,proj} from './track.js';
import {Hash} from './physics.js';
import {rng,noise,clamp,lerp,smooth,hash2} from './util.js';
const lin=h=>new T.Color().setHex(h);
let NT;export function noiseTex(){if(NT)return NT;const n=256,d=new Uint8Array(n*n*4);const per=(x,y,f,s)=>{const X=x/n*f,Y=y/n*f,xi=Math.floor(X),yi=Math.floor(Y);let u=X-xi,v=Y-yi;u=u*u*(3-2*u);v=v*v*(3-2*v);const h=(a,b)=>hash2(((a%f)+f)%f,((b%f)+f)%f,s);return lerp(lerp(h(xi,yi),h(xi+1,yi),u),lerp(h(xi,yi+1),h(xi+1,yi+1),u),v);};
  const fb=(x,y,f,s,o)=>{let a=.5,r=0,t=0;for(let i=0;i<o;i++){r+=a*per(x,y,f<<i,s+i);t+=a;a*=.5;}return r/t;};
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){const k=(y*n+x)*4;d[k]=fb(x,y,4,1,5)*255;d[k+1]=fb(x,y,16,9,4)*255;d[k+2]=per(x,y,128,21)*255;d[k+3]=fb(x,y,8,31,2)*255;}
  NT=new T.DataTexture(d,n,n);NT.wrapS=NT.wrapT=T.RepeatWrapping;NT.magFilter=T.LinearFilter;NT.minFilter=T.LinearMipmapLinearFilter;NT.generateMipmaps=true;NT.anisotropy=4;NT.needsUpdate=true;return NT;}
export function banner(txt,w=512,h=96,bg='#ff5a1f',fg='#fff6e8'){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.fillStyle=bg;x.fillRect(0,0,w,h);x.fillStyle='#10151f';for(let i=0;i<w/12;i++){if(i%2)x.fillRect(i*12,0,12,8);else x.fillRect(i*12,h-8,12,8);}x.fillStyle=fg;x.font=`italic 800 ${h*.62}px "Barlow Condensed",sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText(txt,w/2,h*.53);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t;}
export class World{
  constructor(track,q){this.t=track;this.q=q;const th=this.th=THEMES[track.o.theme];const sc=this.scene=new T.Scene();this.time={value:0};this.obst=new Hash();this.break=[];this.fly=[];this.people=[];this.clusters=[];
    sc.fog=new T.Fog(lin(th.fog),th.fogD[0],th.fogD[1]);
    const[az,el]=th.sun;this.sd=new T.Vector3(Math.sin(az)*Math.cos(el),Math.sin(el),-Math.cos(az)*Math.cos(el)*-1);
    const sun=this.sun=new T.DirectionalLight(th.sunC,th.sunI);sun.castShadow=true;const S=62;Object.assign(sun.shadow.camera,{left:-S,right:S,top:S,bottom:-S,near:10,far:330});sun.shadow.mapSize.set(q.sh,q.sh);sun.shadow.bias=-.0006;sun.shadow.normalBias=.06;sc.add(sun,sun.target);
    sc.add(this.hemi=new T.HemisphereLight(th.hemi[0],th.hemi[1],th.hemi[2]));
    this.sky();this.terrain();if(track.water!=null)this.lake();this.place();}
  sky(){const th=this.th;const m=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:{a:{value:lin(th.sky[0])},b:{value:lin(th.sky[1])},c:{value:lin(th.sky[2])},cc:{value:lin(th.cloud)},sc:{value:lin(th.sunC)},sd:{value:this.sd},n:{value:noiseTex()},t:this.time,cl:{value:th.cl},night:{value:th.night||0},aur:{value:th.aur??1}},
    vertexShader:'varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}',
    fragmentShader:`varying vec3 d;uniform vec3 a,b,c,cc,sc,sd;uniform sampler2D n;uniform float t,cl,night,aur;
    void main(){vec3 v=normalize(d);float h=max(v.y,0.);vec3 k=mix(c,b,smoothstep(0.,.16,h));k=mix(k,a,smoothstep(.1,.62,h));
    float sd_=max(dot(v,sd),0.);vec2 u=v.xz/(h+.22);float w=texture2D(n,u*.035+t*.0006).a;float x=texture2D(n,u*.11+vec2(w*.09)+t*.0011).r*.72+w*.42;x+=(texture2D(n,u*.5).g-.5)*.05;
    float f=smoothstep(cl,cl+.07,x-.02)*smoothstep(.01,.12,v.y);float sh=smoothstep(cl+.02,cl+.3,x);
    if(night>.5){vec2 g=v.xz/(h+.35)*46.;vec2 id=floor(g);float r=fract(sin(dot(id,vec2(12.9,78.2)))*43758.5);vec2 o=fract(g)-.5-vec2(fract(r*17.)-.5,fract(r*31.)-.5)*.6;k+=step(.86,r)*smoothstep(.09,.0,length(o))*(.4+r)*vec3(.8,.9,1.)*(1.-f);k+=vec3(.85,.93,1.)*smoothstep(.9988,.9991,sd_)*1.6;
     float au=texture2D(n,vec2(v.x*.6+t*.004,.3)).r;float band=exp(-pow((v.y-.34-au*.22)/.13,2.));k+=vec3(.08,.75,.42)*band*(.25+.6*texture2D(n,vec2(v.x*5.+t*.01,.7)).g)*smoothstep(-.2,.6,v.z)*.55*aur;}
    else k+=sc*(pow(sd_,900.)*9.+pow(sd_,40.)*.32+pow(sd_,6.)*.16);
    k=mix(k,mix(cc*1.7,mix(cc,b,.3)*1.15,sh)*(night>.5?.5:1.)+sc*pow(sd_,8.)*.25*(1.-night),f*.93);gl_FragColor=vec4(k,1.);}`});
    const s=new T.Mesh(new T.SphereGeometry(10,24,16),m);s.frustumCulled=false;s.renderOrder=-10;this.scene.add(s);this.skyM=s;
    const P=[],K=[],I=[];const N=90;for(let l=0;l<2;l++){const col=lin(th.hill[1-l]),f=lin(th.sky[2]);const R=l?760:940;const o=P.length/3;for(let i=0;i<=N;i++){const a=i/N*6.28318,q=i%N;const hh=(l?26:62)+(noise(q*.31,l*9,5)*.5+.5)*(l?46:95)+hash2(q,l,3)*(l?9:20);P.push(Math.cos(a)*R,-60,Math.sin(a)*R,Math.cos(a)*R,hh,Math.sin(a)*R);K.push(f.r,f.g,f.b);const c=col.clone().lerp(f,.12);K.push(c.r,c.g,c.b);if(i<N){const k=o+i*2;I.push(k,k+1,k+2,k+1,k+3,k+2);}}}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(K,3));g.setIndex(I);const h=this.hills=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,fog:false,side:T.DoubleSide}));h.frustumCulled=false;h.renderOrder=-9;this.scene.add(h);}
  terrain(){const t=this.t,th=this.th,sc=this.scene;const u={nT:{value:noiseTex()},r0:{value:lin(th.road[0])},r1:{value:lin(th.road[1])},rr:{value:lin(th.rut)},g0:{value:lin(th.grass[0])},g1:{value:lin(th.grass[1])},gf:{value:lin(th.forest)},sh:{value:lin(th.shoulder)},snow:{value:th.snow||0},wl:{value:t.water??-9999}};
    const mat=new T.MeshLambertMaterial({color:0xffffff});mat.onBeforeCompile=s=>{Object.assign(s.uniforms,u);
      s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 aR;varying vec3 vR;varying vec3 vW;varying vec3 vN;').replace('#include <begin_vertex>','#include <begin_vertex>\nvR=aR;vW=position;vN=normal;');
      s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vR;varying vec3 vW;varying vec3 vN;uniform sampler2D nT;uniform vec3 r0,r1,rr,g0,g1,gf,sh;uniform float snow,wl;').replace('#include <color_fragment>',`
       vec2 P=vW.xz;vec4 n1=texture2D(nT,P*.011),n2=texture2D(nT,P*.052),n3=texture2D(nT,P*.27);
       float lat=vR.x,al=abs(lat),e=al-vR.z+(n2.g-.5)*1.9+(n3.r-.5)*.8;float near=1.-step(14.,vR.y);
       vec3 road=mix(r0,r1,smoothstep(.3,.7,n1.g*.6+n2.r*.4));road*=.95+.1*n3.g+(n3.b-.5)*.07;
       float wob=(texture2D(nT,P*.004).r-.5)*3.4,rt=0.;
       rt+=exp(-pow((lat-.82-wob)/.17,2.))+exp(-pow((lat+.82-wob)/.17,2.));
       float w2=(texture2D(nT,P*.0053+.37).r-.5)*5.;rt+=.75*(exp(-pow((lat-.8-w2)/.15,2.))+exp(-pow((lat+.8-w2)/.15,2.)));
       float w3=(texture2D(nT,P*.0031+.71).a-.5)*5.;rt+=.55*(exp(-pow((lat-.8-w3)/.14,2.))+exp(-pow((lat+.8-w3)/.14,2.)));
       road=mix(road,rr,clamp(rt,0.,1.)*(.34+.3*n2.a));
       road=mix(road,sh,smoothstep(-1.5,-.2,e)*.55);
       vec3 gr=mix(g0,g1,smoothstep(.35,.65,n1.r));gr=mix(gr,gf,smoothstep(7.,17.,vR.y-vR.z)*(.55+.45*n2.a));gr*=.86+.28*n3.g*mix(1.,.5,snow)+.12*n2.r;
       gr=mix(gr,sh*.96,(1.-smoothstep(.2,1.9,e+(n3.g-.5)*2.2))*.5*near);
       float sl=smoothstep(.955,.86,vN.y+(n3.r-.5)*.07)*(1.-smoothstep(5.,16.,al-vR.z))*near;gr=mix(gr,mix(r1*.62,rr,n3.g*.6),sl*mix(.85,.35,snow));
       gr=mix(gr,sh*.8,1.-smoothstep(.25,1.3,vW.y-wl+(n3.g-.5)*.8));float rm=(1.-smoothstep(-.18,.22,e))*near;diffuseColor.rgb*=mix(gr,road,rm);`);};
    const sharedIx=st=>{const I=[];const w=TILE+1;for(let b=0;b<TILE;b+=st)for(let a=0;a<TILE;a+=st){const k=b*w+a,k1=k+st,k2=k+st*w,k3=k2+st;I.push(k,k2,k1,k1,k2,k3);}return new T.BufferAttribute(new Uint16Array(I),1);};const i1=sharedIx(1),i4=sharedIx(4);this.tilesM=[];
    const hAt=(a,b)=>{const k=b*t.nx+a;if(a>=0&&b>=0&&a<t.nx&&b<t.nz&&t.H[k]>-998)return t.H[k];return t.nat(t.x0+a*CELL,t.z0+b*CELL);};
    for(let tb=0;tb<t.tz;tb++)for(let ta=0;ta<t.tx;ta++){if(!t.tiles[tb*t.tx+ta])continue;const w=TILE+1,P=new Float32Array(w*w*3),N=new Float32Array(w*w*3),A=new Float32Array(w*w*3);let o=0;
      for(let b=0;b<w;b++)for(let a=0;a<w;a++,o+=3){const ga=ta*TILE+a,gb=tb*TILE+b,k=gb*t.nx+ga;P[o]=t.x0+ga*CELL;P[o+1]=t.H[k];P[o+2]=t.z0+gb*CELL;const nx=hAt(ga-1,gb)-hAt(ga+1,gb),nz=hAt(ga,gb-1)-hAt(ga,gb+1),l=1/Math.hypot(nx,CELL*2,nz);N[o]=nx*l;N[o+1]=CELL*2*l;N[o+2]=nz*l;A[o]=t.LAT[k];A[o+1]=t.DI[k];A[o+2]=t.WI[k];}
      const mk=ix=>{const g=new T.BufferGeometry();g.setAttribute('position',pa);g.setAttribute('normal',na);g.setAttribute('aR',aa);g.setIndex(ix);g.computeBoundingSphere();const m=new T.Mesh(g,mat);m.receiveShadow=true;m.matrixAutoUpdate=false;sc.add(m);return m;};const pa=new T.BufferAttribute(P,3),na=new T.BufferAttribute(N,3),aa=new T.BufferAttribute(A,3);
      this.tilesM.push({x:t.x0+(ta+.5)*TILE*CELL,z:t.z0+(tb+.5)*TILE*CELL,hi:mk(i1),lo:mk(i4)});}
    // grovt underlag utenfor korridoren
    const s=32,ex=500,nx=Math.ceil((t.nx*CELL+2*ex)/s),nz=Math.ceil((t.nz*CELL+2*ex)/s);const g=new T.PlaneGeometry(nx*s,nz*s,nx,nz);g.rotateX(-Math.PI/2);g.translate(t.x0-ex+nx*s/2,0,t.z0-ex+nz*s/2);const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);let y=t.nat(x,z)-2;const a=Math.round((x-t.x0)/CELL),b=Math.round((z-t.z0)/CELL);for(const[da,db]of[[0,0],[16,0],[-16,0],[0,16],[0,-16]]){const A=a+da,B=b+db;if(A>=0&&B>=0&&A<t.nx&&B<t.nz){const k=B*t.nx+A;if(t.DI[k]<58)y=Math.min(y,t.H[k]-14);}}p.setY(i,y);}
    g.computeVertexNormals();sc.add(new T.Mesh(g,new T.MeshLambertMaterial({color:th.forest})));}
  lake(){const th=this.th;const m=new T.ShaderMaterial({transparent:true,uniforms:{n:{value:noiseTex()},t:this.time,d:{value:lin(th.water[0])},s:{value:lin(th.water[1])},a:{value:lin(th.sky[0])},b:{value:lin(th.sky[1])},c:{value:lin(th.sky[2])},fg:{value:lin(th.fog)},sc:{value:lin(th.sunC)},sd:{value:this.sd},fr:{value:new T.Vector2(...th.fogD)}},
    vertexShader:'varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',
    fragmentShader:`varying vec3 w;uniform sampler2D n;uniform float t;uniform vec3 d,s,a,b,c,fg,sc,sd;uniform vec2 fr;
    void main(){vec3 v=cameraPosition-w;float l=length(v);v/=l;vec2 p=w.xz;float g1=texture2D(n,p*.021+t*vec2(.006,.004)).g,g2=texture2D(n,p*.034-t*vec2(.005,.008)+.4).g,g3=texture2D(n,p*.11+t*vec2(.02,-.012)).r,g4=texture2D(n,p.yx*.13+t*.015).r;
     float k=.34/(1.+l*.012);vec3 N=normalize(vec3((g1-.5)+(g3-.5)*.6,1./k*.5,(g2-.5)+(g4-.5)*.6));float f=.04+.72*pow(1.-max(dot(N,v),0.),4.);vec3 r=reflect(-v,N);float h=abs(r.y);vec3 sk=mix(mix(c,b,smoothstep(0.,.18,h)),a,smoothstep(.12,.6,h));
     float sp=max(dot(normalize(vec3(r.x,h,r.z)),sd),0.);vec3 q=mix(mix(d,s,smoothstep(.4,.62,g1)*.45),sk,f)+sc*(pow(sp,350.)*5.+pow(sp,24.)*.35);q+=smoothstep(.66,.74,g3*.5+g2*.5)*.12;
     q=mix(q,fg,smoothstep(fr.x*2.,fr.y*1.5,l)*.85);gl_FragColor=vec4(q,mix(.8,1.,smoothstep(8.,60.,l)));}`});
    const g=new T.PlaneGeometry(2600,2600);g.rotateX(-Math.PI/2);const o=this.water=new T.Mesh(g,m);o.position.y=this.t.water;o.frustumCulled=false;o.renderOrder=2;this.scene.add(o);}
  place(){const t=this.t,th=this.th,R=rng(t.o.seed+5),sc=this.scene,q=this.q;const vm=new T.MeshLambertMaterial({vertexColors:true});this.vm=vm;
    const wm=new T.MeshLambertMaterial({vertexColors:true});const time=this.time;wm.onBeforeCompile=s=>{s.uniforms.uT=time;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform float uT;').replace('#include <begin_vertex>','#include <begin_vertex>\n#ifdef USE_INSTANCING\nfloat ph=instanceMatrix[3].x*.13+instanceMatrix[3].z*.09;float sw=position.y*position.y*.0011;transformed.x+=sin(uT*1.3+ph)*sw;transformed.z+=cos(uT*1.05+ph*1.7)*sw*.7;\n#endif');};
    const dry=p=>t.water==null||p.y>t.water+.35;const clear=[];const at=(s,lat)=>{const i=clamp(Math.round(s),0,t.N-1),c=Math.cos(t.TH[i]),n=Math.sin(t.TH[i]);const x=t.X[i]+c*lat,z=t.Z[i]-n*lat;return{x,z,y:ground(t,x,z),th:t.TH[i],w:t.W[i],i};};
    const free=(x,z,r)=>gridVal(t,t.DI,x,z)>r;const G1={};const geo=(k,f)=>G1[k]||(G1[k]=f());
    const mesh=(g,p,ry,s=1,m=vm)=>{const o=new T.Mesh(g,m);o.position.set(p.x,p.y,p.z);o.rotation.y=ry;o.scale.setScalar(s);o.castShadow=o.receiveShadow=true;sc.add(o);o.visible=false;this.break.push(o);return o;};
    const soft=(o,p,r,h,keep,kind)=>{const b={x:p.x,z:p.z,y:p.y,r,h,soft:true,keep,mesh:o,kind};this.obst.add(b);o.userData.o=b;o.userData.p0=o.position.clone();o.userData.r0=o.quaternion.clone();};
    const solid=(p,r,h,kind)=>this.obst.add({x:p.x,z:p.z,y:p.y,r,h,kind});
    // skilt ved svinger
    const pole=geo('pole',()=>G.bake([{g:new T.CylinderGeometry(.035,.035,1.5,5),p:[0,.7,0],c:0xb8bcc2}]));
    const chev=d=>{const c=document.createElement('canvas');c.width=c.height=96;const x=c.getContext('2d');x.fillStyle='#ffcf1a';x.fillRect(0,0,96,96);x.strokeStyle='#14171d';x.lineWidth=17;x.beginPath();if(d>0){x.moveTo(62,16);x.lineTo(32,48);x.lineTo(62,80);}else{x.moveTo(34,16);x.lineTo(64,48);x.lineTo(34,80);}x.stroke();const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;return new T.MeshLambertMaterial({map:tx,emissive:0xffffff,emissiveMap:tx,emissiveIntensity:th.night?.22:.06});};const cm={1:chev(1),[-1]:chev(-1)};const cg=new T.BoxGeometry(.8,.8,.04);
    for(const n of t.notes){if(n.jump){for(let k=0;k<4;k++)this.crowd(at(n.s+4+k*2,(k%2?1:-1)*(t.W[n.s]+7.5+R()*3)),R);continue;}
      if(n.g<=4)for(let s=n.s+(n.e-n.s)*.22;s<n.e-3;s+=n.g<3?8:12){const p=at(s,-n.dir*(t.W[Math.round(s)]+3+R()*.4));const o=mesh(pole,p,p.th+Math.PI);const b=new T.Mesh(cg,cm[n.dir]);b.position.y=1.5;b.castShadow=true;o.add(b);soft(o,p,.1,2,.985,'skilt');}
      if(n.g<=3)for(let k=0;k<3;k++){const s=(n.s+n.e)/2+(k-1)*1.35;const p=at(s,n.dir*(t.W[Math.round(s)]+1.1));soft(mesh(geo('bale',G.bale),p,p.th+Math.PI/2+R()*.2),p,.6,1.2,.86,'ball');}
      if(n.g<=3&&R()<.8){const m=at((n.s+n.e)/2,-n.dir*(t.W[n.s]+11));for(let k=0;k<4+R()*5;k++)this.crowd(at((n.s+n.e)/2+R()*14-7,-n.dir*(t.W[n.s]+9.5+R()*3.5)),R);clear.push([m.x,m.z,8]);}}
    // porter med flagg
    const flag=(col)=>G.bake([{g:new T.CylinderGeometry(.03,.045,4.4,5),p:[0,2.2,0],c:0x2a2d33},{g:new T.BoxGeometry(.05,3.1,.72,1,6,2),p:[0,2.75,.38],f:v=>{v.x+=Math.sin(v.y*2)*.07;if(v.z>.1)v.y-=.22;},c:(q,n,c)=>{c.setHex(Math.floor((q.y+9)*1.6)%2?col:0xf7f1e4);}}]);
    t.gates.forEach((s,i)=>{if(i==t.gates.length-1)return;for(const k of[-1,1]){const p=at(s,k*(t.W[s]+1.3));soft(mesh(geo('flag',()=>flag(0xff5a1f)),p,p.th+(k>0?Math.PI/2:-Math.PI/2)*-1),p,.12,3,.985,'flagg');}});
    // start og mål
    const arch=(s,txt,bg)=>{const c=at(s,0),w=c.w+1.5;const g=new T.Group();g.position.set(c.x,0,c.z);g.rotation.y=c.th;const top=t.Y[c.i]+5.4;for(const k of[-1,1]){const p=at(s,k*w);const h=top-p.y+.5;const m=new T.Mesh(new T.BoxGeometry(.55,h,.55),new T.MeshLambertMaterial({color:0x151a24}));m.position.set(k*w,p.y+h/2-.3,0);m.castShadow=true;g.add(m);solid(p,.42,6,'port');const b=new T.Mesh(new T.BoxGeometry(.6,1.3,.6),new T.MeshLambertMaterial({color:bg}));b.position.set(k*w,p.y+1,0);g.add(b);}
      const m=new T.MeshLambertMaterial({map:banner(txt,1024,120,bg),emissive:0xffffff,emissiveMap:banner(txt,1024,120,bg),emissiveIntensity:th.night?.5:.5}),dk=new T.MeshLambertMaterial({color:0x151a24});const b=new T.Mesh(new T.BoxGeometry(w*2+.9,1.25,.5),[dk,dk,dk,dk,m,m]);b.position.y=top;b.castShadow=true;g.add(b);sc.add(g);for(let k=0;k<12;k++)this.crowd(at(s+R()*26-11,(R()<.5?1:-1)*(c.w+7+R()*4)),R);
      for(const k of[-1,1]){const p=at(s-12*k,k*(c.w+13));if(!dry(p))continue;mesh(geo('tent'+k,()=>G.tent(k>0?0xff5a1f:0x1f6fd0)),p,p.th+k*Math.PI/2*-1);solid(p,1.9,2.4,'telt');clear.push([p.x,p.z,6]);}};
    arch(t.start+3,'GRUSFEBER  •  START','#ff5a1f');arch(t.finish,'MÅL  •  MÅL  •  MÅL','#1c8f5a');
    const ads=['GRUSFEBER','VAFFEL & KAFFE','BRUNOST RACING','ELGEN DEKK','FULL GASS'];for(let i=0;i<9;i++){const s=t.start+150+i*(t.length-250)/9+R()*60;const k=R()<.5?1:-1,p=at(s,k*(t.W[Math.round(s)]+2.6));const c=['#ff5a1f','#12305c','#7a3b12','#1c8f5a','#b01622'][i%5];const m=new T.MeshLambertMaterial({map:geo('ad'+i%5,()=>banner(ads[i%5],512,96,c)),side:T.DoubleSide});const o=mesh(geo('adg',()=>new T.BoxGeometry(4.4,.82,.06).translate(0,.62,0)),p,p.th+Math.PI/2+k*.18,1,m);soft(o,p,.5,1,.96,'reklame');}
    // hytter, skigard, elg, tømmer
    const line=(s0,k,n)=>{for(let i=0;i<n;i++){const p=at(s0+i*3,k*(t.W[Math.round(s0)]+3.2));if(dry(p))soft(mesh(geo('fence',G.fence),p,p.th),p,.3,1.2,.965,'gjerde');}};
    for(let i=0;i<6;i++){const s=t.start+60+(i+R()*.7)*(t.length-60)/6;const k=R()<.5?1:-1;const p=at(s,k*(21+R()*7));if(!free(p.x,p.z,17)||!dry(p))continue;p.y-=.35;mesh(geo('hytte',()=>G.hytte(th.snow)),p,p.th+(k>0?-Math.PI/2:Math.PI/2)+R()*.5);for(const d of[-1.8,1.8])solid({x:p.x+Math.cos(p.th)*0+Math.sin(p.th)*d,z:p.z+Math.cos(p.th)*d,y:p.y},2.7,5,'hytte');clear.push([p.x,p.z,9]);const a=at(s,k*14);clear.push([a.x,a.z,7]);line(s-12,k,8);}
    for(let i=0;i<4;i++){const s=t.start+200+(i+R())*(t.length-300)/4,k=R()<.5?1:-1,p=at(s,k*(11+R()*6));if(free(p.x,p.z,9)&&dry(p)){mesh(geo('elg',G.elg),p,p.th+k*-1.2+R(),1.05);solid(p,.8,2.5,'elg');clear.push([p.x,p.z,3]);}}
    for(let i=0;i<9;i++){const s=t.start+80+R()*t.length,k=R()<.5?1:-1,p=at(s,k*(9+R()*4));if(free(p.x,p.z,8)&&dry(p)){mesh(geo('logs',G.logs),p,p.th+R()*.3);for(const d of[-1.7,0,1.7])solid({x:p.x+Math.sin(p.th)*d,z:p.z+Math.cos(p.th)*d,y:p.y},.95,1.7,'tømmer');clear.push([p.x,p.z,4]);}}
    // skog i klynger
    const CL=96,bk=new Map(),put=(key,x,y,z,s,ry,tint,sy)=>{const k=Math.floor(x/CL)+'|'+Math.floor(z/CL);let c=bk.get(k);if(!c)bk.set(k,c={x:(Math.floor(x/CL)+.5)*CL,z:(Math.floor(z/CL)+.5)*CL,m:{}});(c.m[key]||(c.m[key]=[])).push([x,y,z,s,ry,tint,sy]);};
    const kinds=G.trees(th);const pick=(x,z)=>{const v=noise(x/60,z/60,8)*.35+R();let a=0;for(const[k,p]of th.trees){a+=p;if(v<a)return k;}return th.trees[th.trees.length-1][0];};
    const X1=t.x0+(t.nx-1)*CELL,Z1=t.z0+(t.nz-1)*CELL;const inT=(x,z)=>{const a=Math.floor((x-t.x0)/(CELL*TILE)),b=Math.floor((z-t.z0)/(CELL*TILE));return a>=0&&b>=0&&a<t.tx&&b<t.tz&&t.tiles[b*t.tx+a];};
    let nT=0;const st=4.6;for(let z=t.z0;z<Z1;z+=st)for(let x=t.x0;x<X1;x+=st){if(!inT(x,z))continue;const h=R(),jx=x+R()*st,jz=z+R()*st;const d=gridVal(t,t.DI,jx,jz);const far=d>46;const dn=noise(jx/34,jz/34,4)*.5+.5;if(h>(far?.19:.3+.6*dn)*q.tr*(th.dens||1))continue;const w=far?4:gridVal(t,t.WI,jx,jz);if(d<w+3.6+(1-dn)*3.4+R()*1.5)continue;let ok=1;for(const c of clear)if((c[0]-jx)**2+(c[1]-jz)**2<c[2]*c[2]){ok=0;break;}if(!ok)continue;
      const k=pick(jx,jz),v=(R()*kinds[k].length)|0,s=(.8+R()*.42+(R()<.22?.45:0))*(far?1.15:1.08),y=ground(t,jx,jz)-.15;if(!dry({y}))continue;put(k+v,jx,y,jz,s,R()*6.28,.82+R()*.34,.9+R()*.3);nT++;if(d<44)this.obst.add({x:jx,z:jz,y,r:(k=='bjork'?.2:.34)*s,h:9,kind:'tre'});}
    this.nTrees=nT;
    const st2=2.1*(q.gr<1?1.35:1);for(let z=t.z0;z<Z1;z+=st2)for(let x=t.x0;x<X1;x+=st2){const jx=x+R()*st2,jz=z+R()*st2;const d=gridVal(t,t.DI,jx,jz);if(d>27)continue;const w=gridVal(t,t.WI,jx,jz);if(d<w+.9||R()>(d<w+10?.85:.4))continue;const y=ground(t,jx,jz)-.03,r=R();if(!dry({y}))continue;
      if(r<.012&&d>w+4){const s=.35+R()*.75;put('rock'+(R()<.5?0:1),jx,y,jz,s,R()*6,.9+R()*.2,1);if(s>.6)this.obst.add({x:jx,z:jz,y,r:s*.85,h:s,kind:'stein'});}
      else if(r<.03&&d>w+2.5)put('bush',jx,y,jz,.5+R()*.8,R()*6,.85+R()*.3,1);else if(r<.1&&th.flowers&&noise(jx/12,jz/12,31)>0)put('fl'+((R()*th.flowers.length)|0),jx,y,jz,.8+R()*.6,R()*6,1,1);else if(!th.snow||r<.35)put('tuft'+(R()<.5?0:1),jx,y,jz,.7+R()*1.0,R()*6,.85+R()*.3,.8+R()*.6);}
    const tg=G.tuft(),geos={rock0:[G.rock(1,th.snow)],rock1:[G.rock(5,th.snow)],bush:[G.bush(th)],tuft0:[tg],tuft1:[tg]};for(const k in kinds)kinds[k].forEach((g,i)=>geos[k+i]=g);(th.flowers||[]).forEach((c,i)=>geos['fl'+i]=[G.flower()]);
    const dm=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});dm.onBeforeCompile=s=>{s.uniforms.uT=time;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform float uT;').replace('#include <begin_vertex>','#include <begin_vertex>\n#ifdef USE_INSTANCING\ntransformed.x+=sin(uT*2.4+instanceMatrix[3].x*.6+instanceMatrix[3].z*.4)*position.y*.16;\n#endif');s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\nnormal=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);');};
    const M=new T.Matrix4(),Q=new T.Quaternion(),U=new T.Vector3(0,1,0),V=new T.Vector3(),SS=new T.Vector3(),C=new T.Color();
    for(const c of bk.values()){const e={x:c.x,z:c.z,hi:[],lo:[],near:[]};for(const key in c.m){const a=c.m[key],g=geos[key],small=/^(tuft|fl)/.test(key),mid=/^(rock|bush)/.test(key);const m=new T.InstancedMesh(g[0],small?dm:mid?vm:wm,a.length);const base=/^tuft/.test(key)?lin(th.tuft[+key[4]]):/^fl/.test(key)?lin(th.flowers[+key[2]]):null;
        a.forEach((o,i)=>{V.set(o[0],o[1],o[2]);Q.setFromAxisAngle(U,o[4]);SS.set(o[3],o[3]*o[6],o[3]);m.setMatrixAt(i,M.compose(V,Q,SS));C.setScalar(o[5]);if(base)C.multiply(base);else C.r*=.96+.08*((i*7)%5)/5;m.setColorAt(i,C);});
        m.computeBoundingSphere();m.receiveShadow=!small||q.gr>=1;m.castShadow=!small;sc.add(m);if(small)e.near.push(m);else e.hi.push(m);if(g[1]){const l=new T.InstancedMesh(g[1],wm,0);l.instanceMatrix=m.instanceMatrix;l.instanceColor=m.instanceColor;l.count=a.length;l.boundingSphere=m.boundingSphere;sc.add(l);e.lo.push(l);}else if(mid)e.near.push(e.hi.pop());}
      this.clusters.push(e);}
    this.crowdBuild();}
  crowd(p,R){if(this.t.water!=null&&p.y<this.t.water+.35||gridVal(this.t,this.t.DI,p.x,p.z)<gridVal(this.t,this.t.WI,p.x,p.z)+5.5)return;this.people.push({x:p.x,z:p.z,y:p.y,ph:R()*6,v:(R()*6)|0,ry:0,s:.92+R()*.16,dx:0,dz:0});}
  crowdBuild(){const J=[0xd8352a,0x2468b8,0xf0b02c,0x2f8f5b,0xe8e4da,0x7a3f96],P=[0x26324a,0x3a3a3e,0x5b4a38],S=[0xf0c49e,0xd9a47c,0x8c5a3c],H=[0x1c2030,0xc8202a,0xf3f0e6,0x2a5a9a];this.pm=J.map((j,i)=>{const n=this.people.filter(p=>p.v==i);const m=new T.InstancedMesh(G.person(j,P[i%3],S[i%3],H[i%4],i%2),this.vm,Math.max(1,n.length));m.count=n.length;n.forEach((p,k)=>{p.m=m;p.k=k;});m.castShadow=true;m.frustumCulled=false;this.scene.add(m);return m;});}
  update(dt,cx,cz,car){this.time.value+=dt;const f=this.fogFar||this.th.fogD[1];this.skyM.position.set(cx,0,cz);this.hills.position.set(cx,this.water?this.t.water-8:this.camY-14,cz);if(this.water)this.water.position.set(cx,this.t.water,cz);
    this.tick=(this.tick||0)+1;if(this.tick%6==1){for(const t of this.tilesM){const d=Math.hypot(t.x-cx,t.z-cz);t.hi.visible=d<150;t.lo.visible=!t.hi.visible&&d<f+60;}
      for(const c of this.clusters){const d=Math.hypot(c.x-cx,c.z-cz);const h=d<125*this.q.lod;for(const m of c.hi)m.visible=h;for(const m of c.lo)m.visible=!h&&d<f+60;for(const m of c.near)m.visible=d<118;}
      for(const o of this.break){const d=Math.hypot(o.position.x-cx,o.position.z-cz);o.visible=d<230;}}
    for(let i=this.fly.length-1;i>=0;i--){const b=this.fly[i],o=b.o;b.v.y-=14*dt;o.position.addScaledVector(b.v,dt);const g=ground(this.t,o.position.x,o.position.z)+.1;if(o.position.y<g){o.position.y=g;b.v.y*=-.35;b.v.x*=.6;b.v.z*=.6;b.w.multiplyScalar(.5);}o.rotateOnWorldAxis(b.w.clone().normalize(),b.w.length()*dt);b.t-=dt;if(b.t<0)this.fly.splice(i,1);}
    const M=UM,Q=UQ,V=UV,S=US,Y=UY;for(const p of this.people){const x=p.x+p.dx,z=p.z+p.dz,d=Math.hypot(x-cx,z-cz);if(d>190&&p.init)continue;p.init=1;let hop=0;if(car){const ax=x-car.p[0],az=z-car.p[2],r=Math.hypot(ax,az);p.ry=Math.atan2(-ax,-az);if(r<70)hop=Math.abs(Math.sin(this.time.value*7+p.ph))*.22*smooth(70-r,0,40);if(r<5.5){p.dx+=ax/r*9*dt;p.dz+=az/r*9*dt;}}
      M.compose(V.set(x,ground(this.t,x,z)+hop,z),Q.setFromAxisAngle(Y,p.ry),S.setScalar(p.s));p.m.setMatrixAt(p.k,M);p.m.instanceMatrix.needsUpdate=true;}}
  hit(o,v){this.fly.push({o:o.mesh,v:new T.Vector3(v[0]*.75+(Math.random()-.5)*3,3+Math.random()*3+Math.hypot(v[0],v[2])*.12,v[2]*.75+(Math.random()-.5)*3),w:new T.Vector3(Math.random()*8-4,Math.random()*6-3,Math.random()*8-4),t:4});}
  restore(){this.fly.length=0;for(const o of this.break){const b=o.userData.o;if(b&&b.hit){b.hit=false;o.position.copy(o.userData.p0);o.quaternion.copy(o.userData.r0);}}for(const p of this.people){p.dx=p.dz=0;}}
  light(x,y,z,fx,fz){const s=this.sun,step=124/this.q.sh*2;const c=new T.Vector3(x+fx*34,y,z+fz*34);c.x=Math.round(c.x/step)*step;c.y=Math.round(c.y/step)*step;c.z=Math.round(c.z/step)*step;s.target.position.copy(c);s.position.copy(c).addScaledVector(this.sd,170);}
  dispose(){this.sun.dispose();this.scene.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.isInstancedMesh)o.dispose();if(o.material)for(const m of[].concat(o.material)){if(m.map&&m.map!==NT)m.map.dispose();m.dispose();}});}
}
const UM=new T.Matrix4(),UQ=new T.Quaternion(),UV=new T.Vector3(),US=new T.Vector3(),UY=new T.Vector3(0,1,0);
