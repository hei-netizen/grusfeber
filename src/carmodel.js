import * as T from 'three';
import {COM,WR,WX,WZ} from './physics.js';
import {clamp,smooth} from './util.js';
import {lapp} from './lys.js';
export const LOOK={
  rev:{name:'Rev Turbo',info:'Firehjulstrekk · 320 hk',col:0xb00a12,stripe:0xf4efe4,num:'7',plate:'GF 1986',badge:'REV TURBO',
    low:[[-2.06,.36],[-2.11,.56],[-2.04,.9],[-1.96,.955],[-1.36,.985],[.98,.97],[1.92,.8],[2.08,.68],[2.11,.42],[2.0,.3]],top:[[-1.42,.96],[-.74,1.36],[.22,1.385],[1.02,.95]],wing:1,scoop:1},
  loppa:{name:'Loppa GTI',info:'Forhjulstrekk · lett og snill',col:0xf0b608,stripe:0x1d2430,num:'22',plate:'LO 1991',badge:'LOPPA GTI',
    low:[[-1.86,.36],[-1.92,.56],[-1.9,.93],[-1.84,.98],[-1.3,1.0],[1.0,.98],[1.78,.86],[1.93,.72],[1.96,.42],[1.86,.3]],top:[[-1.86,.96],[-1.5,1.42],[.12,1.45],[1.04,.96]],lip:1},
  elgen:{name:'Elgen 242',info:'Bakhjulstrekk · brede sladder',col:0x14509c,stripe:0xf5a11c,num:'42',plate:'EL 1979',badge:'ELGEN 242',
    low:[[-2.2,.38],[-2.26,.58],[-2.2,.9],[-2.13,.97],[-1.3,1.0],[.92,.99],[2.02,.9],[2.16,.8],[2.2,.42],[2.08,.3]],top:[[-1.36,.97],[-.88,1.4],[.14,1.42],[.8,.97]],box:1,lip:1},
};
const std=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.45,metalness:.05,...o});
function text(s,w,h,bg,fg,font){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');if(bg){x.fillStyle=bg;x.fillRect(0,0,w,h);}x.fillStyle=fg;x.font=font;x.textAlign='center';x.textBaseline='middle';x.fillText(s,w/2,h*.54);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t;}
function outline(g,w){const p=g.attributes.position,m=new Map(),k=i=>Math.round(p.getX(i)*200)+','+Math.round(p.getY(i)*200)+','+Math.round(p.getZ(i)*200);const n=g.attributes.normal;
  for(let i=0;i<p.count;i++){const a=m.get(k(i))||[0,0,0];a[0]+=n.getX(i);a[1]+=n.getY(i);a[2]+=n.getZ(i);m.set(k(i),a);}
  const N=new Float32Array(p.count*3);for(let i=0;i<p.count;i++){const a=m.get(k(i)),l=Math.hypot(...a)||1;N[i*3]=a[0]/l;N[i*3+1]=a[1]/l;N[i*3+2]=a[2]/l;}
  const o=new T.BufferGeometry();o.setAttribute('position',p);o.setAttribute('normal',new T.BufferAttribute(N,3));
  return new T.Mesh(o,new T.ShaderMaterial({side:T.BackSide,uniforms:{w:{value:w}},vertexShader:'uniform float w;void main(){vec4 p=modelViewMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*normal);p.xyz+=n*w*clamp(-p.z*.16,.6,2.4);gl_Position=projectionMatrix*p;}',fragmentShader:'void main(){gl_FragColor=vec4(.012,.012,.016,1.);}'}));}
// slår sammen faste deler per materiale, så mange biler tåles på mobil
export function mergeCar(m){for(const g of[m.body,...m.wheels.map(w=>w.sp)]){const by=new Map();for(const o of[...g.children]){if(!o.isMesh||o.material.map)continue;const sh=o.material.type=='ShaderMaterial',k=sh?'o'+o.material.uniforms.w.value:o.material.uuid;if(!by.has(k))by.set(k,{m:o.material,sh,a:[]});by.get(k).a.push(o);}
  for(const{m:mt,sh,a}of by.values()){if(a.length<2)continue;const P=[],N=[];for(const o of a){o.updateMatrix();let q=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();q.applyMatrix4(o.matrix);for(const v of q.attributes.position.array)P.push(v);for(const v of q.attributes.normal.array)N.push(v);g.remove(o);}
    const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(P,3));q.setAttribute('normal',new T.Float32BufferAttribute(N,3));const o=new T.Mesh(q,mt);o.castShadow=!sh;g.add(o);}}}
export function buildCar(id,ghost,col){
  const L=col==null?LOOK[id]:{...LOOK[id],col},root=new T.Group(),body=new T.Group();root.add(body);body.position.y=-COM;const mats=[];
  const paint=std(L.col,{roughness:.3,metalness:.18}),dark=std(0x14161b,{roughness:.8}),glass=std(0x26343f,{roughness:.12,metalness:.35}),white=std(L.stripe,{roughness:.5}),steel=std(0xc9cdd5,{roughness:.16,metalness:1});
  const hw=.8,B=.045;
  const ol=(g,w=.016)=>{const m=outline(g,w);body.add(m);return m;};
  const mesh=(g,m,p,r)=>{const o=new T.Mesh(g,m);if(p)o.position.set(...p);if(r)o.rotation.set(...r);o.castShadow=true;body.add(o);return o;};
  // underkropp med hjulbuer
  const s=new T.Shape(),l=L.low;s.moveTo(...l[0]);for(let i=1;i<l.length;i++)s.lineTo(...l[i]);const ar=.43,yb=.3,ay=Math.asin((yb-WR)/ar);
  for(const z of[WZ,-WZ]){s.lineTo(z+ar*Math.cos(ay),yb);for(let i=1;i<=12;i++){const a=ay+(Math.PI-2*ay)*i/12;s.lineTo(z+ar*Math.cos(a),WR+ar*Math.sin(a));}}s.closePath();
  const ext=(sh,w,f)=>{const g=new T.ExtrudeGeometry(sh,{depth:2*w,bevelEnabled:true,bevelSize:B,bevelThickness:B,bevelOffset:-B,bevelSegments:2});g.translate(0,0,-w);g.rotateY(-Math.PI/2);const p=g.attributes.position;for(let i=0;i<p.count;i++){const v=[-p.getX(i),p.getY(i),p.getZ(i)];f(v);p.setXYZ(i,...v);}
    const ix=[];const q=g.index;if(!q){const a=p.array;for(let i=0;i<p.count;i+=3){for(let k=0;k<3;k++){const t=a[(i+1)*3+k];a[(i+1)*3+k]=a[(i+2)*3+k];a[(i+2)*3+k]=t;}}}g.computeVertexNormals();return g;};
  const front=l[7][0];const tapL=v=>{const e=smooth(Math.abs(v[2]),1.55,2.3);v[0]*=1-(L.box?.05:.1)*e;if(v[1]>.78)v[0]*=1-.06*smooth(v[1],.78,1);};
  const low=ext(s,hw-B,tapL);mesh(low,paint);ol(low);
  const t=L.top,yB=t[0][1],yT=t[2][1];const tap=y=>1-(L.box?.17:.23)*clamp((y-yB)/(yT-yB),0,1.1);const hwT=hw*.955;
  const ts=new T.Shape(t.map(a=>new T.Vector2(...a)));const top=ext(ts,hwT-B,v=>{v[0]*=tap(v[1]);});mesh(top,paint);ol(top);
  // vinduer
  const quad=(pts,m)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pts.flat(),3));const ix=[];for(let i=1;i<pts.length-1;i++)ix.push(0,i,i+1);g.setIndex(ix);g.computeVertexNormals();const o=new T.Mesh(g,m);body.add(o);return o;};
  const gm=glass.clone();gm.side=T.DoubleSide;const P=(a,b,u)=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u];
  const glassEnd=(a,b,dir)=>{const n=[-(b[1]-a[1]),b[0]-a[0]],ln=Math.hypot(...n);const sg=Math.sign(n[0])==dir?1:-1;const off=[n[0]/ln*sg*.012,n[1]/ln*sg*.012];const p0=P(a,b,.17),p1=P(a,b,.88);const w0=hwT*tap(p0[1])-.09,w1=hwT*tap(p1[1])-.09;quad([[w0,p0[1]+off[1],p0[0]+off[0]],[-w0,p0[1]+off[1],p0[0]+off[0]],[-w1,p1[1]+off[1],p1[0]+off[0]],[w1,p1[1]+off[1],p1[0]+off[0]]],gm);};
  glassEnd(t[0],t[1],-1);glassEnd(t[3],t[2],1);
  for(const k of[-1,1]){const y0=yB+.09,y1=yT-.075;const zr=y=>t[0][0]+(t[1][0]-t[0][0])*clamp((y-t[0][1])/(t[1][1]-t[0][1]),0,1)+.15,zf=y=>t[3][0]+(t[2][0]-t[3][0])*clamp((y-t[3][1])/(t[2][1]-t[3][1]),0,1)-.13;const X=y=>k*(hwT*tap(y)+.006);const mid=-.28;
    quad([[X(y0),y0,zr(y0)],[X(y0),y0,mid-.05],[X(y1),y1,mid-.05],[X(y1),y1,zr(y1)]],gm);quad([[X(y0),y0,mid+.05],[X(y0),y0,zf(y0)],[X(y1),y1,zf(y1)],[X(y1),y1,mid+.05]],gm);
    // skjermbreddere
    for(const z of[WZ,-WZ]){const a=new T.Shape();a.absarc(0,0,.5,-.02,Math.PI+.02);a.absarc(0,0,.415,Math.PI+.02,-.02,true);const g=new T.ExtrudeGeometry(a,{depth:.1,bevelEnabled:true,bevelSize:.012,bevelThickness:.02,bevelSegments:1,curveSegments:10});g.rotateY(-Math.PI/2);g.translate(k>0?hw+.06:-hw+.04,WR,z);mesh(g,paint);ol(g,.012);
      const d=mesh(new T.CircleGeometry(.44,14),dark,[k*(hw-.22),WR+.02,z],[0,k*Math.PI/2,0]);d.castShadow=false;}
    // dørnummer og stripe
    const st=new T.Mesh(new T.PlaneGeometry(1.7,.11),white);st.position.set(k*(hw+.004),.47,0);st.rotation.y=k*Math.PI/2;body.add(st);
    const nm=new T.Mesh(new T.PlaneGeometry(.42,.42),new T.MeshStandardMaterial({map:text(L.num,128,128,'#f6f2e8','#15181e','800 100px "Barlow Condensed",sans-serif'),roughness:.6}));nm.position.set(k*(hw+.006),.735,.05);nm.rotation.y=k*Math.PI/2;body.add(nm);
    mesh(new T.BoxGeometry(.17,.12,.1),paint,[k*(hw+.06),1.03,.68]);
    mesh(new T.BoxGeometry(.24,.24,.02),dark,[k*.72,.2,-WZ-.46]);
  }
  const zb=l[1][0],ze=l[8][0];
  const bump=new T.BoxGeometry(1.6,.2,.2);const rb=bump.clone().translate(0,.44,zb+.03);mesh(rb,paint);ol(rb,.014);const fb=bump.clone().translate(0,.42,ze-.03);mesh(fb,paint);ol(fb,.014);
  mesh(new T.BoxGeometry(1.45,.09,.16),dark,[0,.3,zb+.06]);
  // baklys
  const zl=l[2][0]-.035,yl=.74;const red=new T.MeshStandardMaterial({color:0xff2a1c,emissive:0xff1a08,emissiveIntensity:.55,roughness:.3}),amb=std(0xff9a2c,{emissive:0xff7a10,emissiveIntensity:.2}),wl=std(0xf5efe0);
  mesh(new T.BoxGeometry(1.5,.23,.05),dark,[0,yl,zl+.005]);for(const k of[-1,1]){mesh(new T.BoxGeometry(.38,.115,.05),red,[k*.54,yl+.045,zl-.012]);mesh(new T.BoxGeometry(.2,.06,.05),amb,[k*.63,yl-.06,zl-.012]);mesh(new T.BoxGeometry(.16,.06,.05),wl,[k*.44,yl-.06,zl-.012]);}
  const flat=(tx,w,h,p,ry=Math.PI)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:tx,roughness:.6}));m.position.set(...p);m.rotation.y=ry;body.add(m);return m;};
  flat(text(L.badge,256,64,'#14161b','#e8e4da','600 40px "Barlow Condensed",sans-serif'),.66,.165,[0,yl+.01,zl-.024]);
  flat(text(L.plate,256,60,'#f4f4f0','#101218','800 50px "Barlow Condensed",sans-serif'),.52,.125,[0,.46,zb-.075]);
  // front
  const hl=new T.MeshStandardMaterial({color:0xfff6dc,emissive:0xfff0c8,emissiveIntensity:.35});mesh(new T.BoxGeometry(1.42,.17,.05),dark,[0,.62,ze-.0]);for(const k of[-1,1]){mesh(new T.BoxGeometry(.32,.15,.05),hl,[k*.52,.62,ze+.015]);const lp=mesh(new T.CylinderGeometry(.1,.1,.08,12),hl,[k*.2,.6,ze+.07],[Math.PI/2,0,0]);}
  // eksos
  mesh(new T.CylinderGeometry(.045,.048,.2,10),steel,[-.42,.3,zb-.06],[Math.PI/2,0,0]);
  if(L.wing){const w=new T.BoxGeometry(1.42,.035,.26).translate(0,1.17,l[3][0]+.02);mesh(w,paint);ol(w,.012);for(const k of[-1,1]){const e=new T.BoxGeometry(.04,.17,.34).translate(k*.72,1.17,l[3][0]+.02);mesh(e,white);ol(e,.01);mesh(new T.BoxGeometry(.05,.2,.12),dark,[k*.45,1.05,l[3][0]+.05]);}}
  if(L.lip){const y=L.box?1.0:yT-.01,z=L.box?l[3][0]+.02:t[1][0]-.1;const w=new T.BoxGeometry(L.box?1.45:1.15,.05,.24).translate(0,y+.02,z);mesh(w,dark);}
  if(L.scoop){const g=new T.BoxGeometry(.4,.09,.42).translate(0,yT+.03,-.02);mesh(g,paint);ol(g,.01);}
  const rn=new T.Mesh(new T.PlaneGeometry(.5,.5),new T.MeshStandardMaterial({map:text(L.num,128,128,'#f6f2e8','#15181e','800 100px "Barlow Condensed",sans-serif'),roughness:.6}));rn.position.set(0,yT+.008,-.42);rn.rotation.set(-Math.PI/2,0,Math.PI);if(L.scoop)rn.position.z=-.46;body.add(rn);
  const hs=new T.Mesh(new T.PlaneGeometry(.34,.86),white);const h0=l[5],h1=l[6];hs.position.set(0,(h0[1]+h1[1])/2+.012,(h0[0]+h1[0])/2);hs.rotation.x=-Math.PI/2+Math.atan2(h0[1]-h1[1],h1[0]-h0[0]);body.add(hs);
  // hjul
  const wheels=[];const tire=new T.CylinderGeometry(WR,WR,.23,20);tire.rotateZ(Math.PI/2);const rim=new T.CylinderGeometry(.215,.2,.05,14);rim.rotateZ(Math.PI/2);const spoke=new T.BoxGeometry(.03,.36,.06);const tm=std(0x17181b,{roughness:.95}),rm=std(L.wing?0xf0ece2:0xb9bdc4,{roughness:.22,metalness:.6});
  for(let i=0;i<4;i++){const g=new T.Group(),sp=new T.Group();g.add(sp);const k=i%2?-1:1;const a=new T.Mesh(tire,tm);a.castShadow=true;sp.add(a);const o=outline(tire,.01);sp.add(o);const r=new T.Mesh(rim,dark);r.position.x=k*.1;sp.add(r);for(let j=0;j<4;j++){const q=new T.Mesh(spoke,rm);q.position.x=k*.128;q.rotation.x=j*Math.PI/4;sp.add(q);}
    root.add(g);wheels.push({g,sp,k});}
  // mørk kontaktskygge under bilen (billig AO)
  if(!ghost){const g=new T.PlaneGeometry(2.7,5.2).rotateX(-Math.PI/2),b=new T.Mesh(g,new T.ShaderMaterial({transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-5,polygonOffsetUnits:-10,vertexShader:'varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 u;void main(){vec2 q=abs(u);float a=(1.-smoothstep(.35,1.,q.x))*(1.-smoothstep(.55,1.,q.y));gl_FragColor=vec4(0.,0.,0.,a*.6);}'}));b.position.y=.09-COM;b.renderOrder=2;root.add(b);root.traverse(o=>{if(o.isMesh)lapp(o.material,o.material===paint?{lakk:1,kant:1.1}:{kant:.9});});}
  if(ghost)root.traverse(o=>{if(o.isMesh){o.castShadow=false;o.material=o.material.type=='ShaderMaterial'?new T.MeshBasicMaterial({visible:false}):new T.MeshBasicMaterial({color:0x9fe8ff,transparent:true,opacity:.2,depthWrite:false});}});
  return{root,body,wheels,red,hl,exhaust:new T.Vector3(-.42,.3-COM,zb-.22),
    pose(p,q,wh,delta){root.position.set(...p);root.quaternion.set(...q);for(let i=0;i<4;i++){const w=wheels[i],h=wh?wh[i]:null;const c=h?h.vc:.07;w.g.position.set(w.k*WX,.05-(.36-c),i<2?WZ:-WZ);w.g.rotation.y=i<2?delta:0;w.sp.rotation.x=h?h.rot:0;}}};
}
