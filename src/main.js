import * as T from 'three';
import {STAGES,daily} from './stages.js';
import {makeTrack,ground} from './track.js';
import {Car,CARS,bot,COM} from './physics.js';
import {World} from './world.js';
import {buildCar,LOOK} from './carmodel.js';
import {Dust,Skid,Post} from './fx.js';
import {Audio} from './audio.js';
import {setup} from './ctl.js';
import {Net,clean,newCode,MAX} from './net.js';
import {Liste} from './liste.js';
import {Remote} from './remote.js';
import {clamp,lerp,damp,smooth,fmt} from './util.js';
const $=s=>document.querySelector(s),V='v2';
const ls={get(k,d){try{const v=localStorage.getItem('grus.'+k);return v==null?d:JSON.parse(v);}catch(e){return d;}},set(k,v){try{localStorage.setItem('grus.'+k,JSON.stringify(v));}catch(e){}}};
const Q=new URLSearchParams(location.search),touch=matchMedia('(pointer:coarse)').matches||Q.has('touch');
const opt=Object.assign({auto:touch,sound:true,voice:true,cam:0,car:'rev',stage:0,name:'',st:'sone',sens:1,drift:false},ls.get('opt',{}));const saveOpt=()=>ls.set('opt',opt);if(!['sone','hel','pil'].includes(opt.st))opt.st='sone';opt.sens=clamp(+opt.sens||1,.4,2);
const mob=touch||innerWidth<700;const qual={sh:mob?1536:2048,tr:1,gr:mob?.7:1,lod:mob?.8:1};
const cv=$('#c');const ren=new T.WebGLRenderer({canvas:cv,antialias:false,powerPreference:'high-performance',stencil:false});ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFShadowMap;ren.toneMapping=T.NoToneMapping;ren.setClearColor(0x101622);
const post=new Post(ren),cam=new T.PerspectiveCamera(65,1,.25,1600),au=new Audio();au.on=opt.sound;au.voice=opt.voice;
let maxD=Math.min(devicePixelRatio||1,mob?2:1.75),scale=Q.has('lav')?.5:1;
function resize(){const w=innerWidth,h=innerHeight,d=maxD*scale;ren.setPixelRatio(d);ren.setSize(w,h,false);post.size(Math.max(8,Math.round(w*d)),Math.max(8,Math.round(h*d)));cam.aspect=w/h;}
function hudSize(){const H=[...document.querySelectorAll('canvas[data-w]')];for(const c of H){const D=Math.min(3,devicePixelRatio||1);c.width=c.dataset.w*D;c.height=c.dataset.h*D;c.getContext('2d').setTransform(D,0,0,D,0,0);}}
addEventListener('resize',()=>{resize();hudSize();if(mode=='menu')draw();else if(race&&race.cur)showNote(race.cur);});
// ---------- oppsett av etappe
let rally=null,hintN=ls.get('hint',0),hintT=0;let W,tr,car,model,ghostM,dust,skid,spot,stage,mode='load',race,demoT=0,STG=[...STAGES,daily()];
const TH=()=>W.th;
const medals=t=>[['Legende',t.est*.985,'#7fe3ff'],['Gull',t.est*1.07,'#ffcf33'],['Sølv',t.est*1.2,'#d5dce6'],['Bronse',t.est*1.42,'#e0935a']];
const key=()=>V+'.'+stage.id;
function load(i,force){if(stage===STG[i]&&W&&!force)return;stage=STG[i];if(W)W.dispose();tr=makeTrack(stage);W=new World(tr,qual);post.f.uniforms.ex.value=W.th.exp;post.f.uniforms.sa.value=W.th.sat;post.br.uniforms.th.value=W.th.night?.75:1.25;
  dust=new Dust(W.scene);dust.m.uniforms.lit.value=W.th.night?.16:stage.theme=='host'?.72:.95;skid=new Skid(W.scene,W.th.night?0x1c1a1c:W.th.rut);dustC=new T.Color(W.th.dust);model=null;ghostM=null;setCar();}
let dustC=new T.Color();const flame=new T.Color(1,.42,.1),spark=new T.Color(.42,.33,.24),smoke=new T.Color(.3,.3,.32);
let glow;
function setCar(){if(model)W.scene.remove(model.root);if(glow)W.scene.remove(glow);model=buildCar(opt.car,false,mp?COL[slot(mp.net.me)]:null);W.scene.add(model.root);glow=new T.PointLight(0xff7a2a,0,9,1.6);W.scene.add(glow);
  if(W.th.night){for(const k of[-1,1]){const s=new T.SpotLight(0xfff0cc,k>0?95:42,190,k>0?.4:.7,.9,.5);s.position.set(k*.5,.15,1.9);s.target.position.set(k*(k>0?-.6:.8),k>0?-.9:-1.6,k>0?24:14);model.root.add(s,s.target);}model.hl.emissiveIntensity=4;}
  car=new Car(tr,CARS[opt.car]);car.obst=W.obst;snap();}
let P0,P1,Q0,Q1,D0=0,D1=0;function snap(){P0=[...car.p];P1=[...car.p];Q0=[...car.q];Q1=[...car.q];for(const w of car.wh)w.vc=w.c;}
// ---------- input
const K={},tch={st:0,gas:0,brk:0,hb:0,l:0,r:0};let stS=0;
addEventListener('keydown',e=>{if(e.target.tagName=='INPUT'||document.body.classList.contains('edit'))return;const km=ctl.km;if(km[e.code]){K[km[e.code]]=1;e.preventDefault();}if(e.repeat)return;if(km[e.code]=='R'&&mode=='race')resetCar();if(km[e.code]=='C')nextCam();if(e.code=='Escape'||e.code=='KeyP')pause();if(e.code=='Backspace'&&!rally&&!mp&&(mode=='race'||mode=='done'||mode=='count'))begin();if(e.code=='Enter'){if(vis('#menu'))begin();else if(mode=='done'&&$('#res').classList.contains('vis'))$('#again').click();}});
addEventListener('keyup',e=>{if(ctl.km[e.code])K[ctl.km[e.code]]=0;});addEventListener('blur',()=>{for(const k in K)K[k]=0;});
{for(const e of['contextmenu','gesturestart','dblclick'])document.addEventListener(e,x=>x.preventDefault());document.addEventListener('touchmove',e=>{if(!e.target.closest('.scroll'))e.preventDefault();},{passive:false});}
let padB={};function input(dt){let s=Math.max(K.l||0,tch.l)-Math.max(K.r||0,tch.r),t=K.u||0,b=K.d||0,h=!!K.h,an=false;s+=tch.st;t=Math.max(t,tch.gas);b=Math.max(b,tch.brk);h=h||!!tch.hb;if(tch.st)an=true;
  const p=[...(navigator.getGamepads?.()||[])].find(a=>a&&a.connected);if(p){const a=p.axes[0]||0;if(Math.abs(a)>.09){s-=Math.sign(a)*Math.pow((Math.abs(a)-.09)/.91,1.3/opt.sens);an=true;}t=Math.max(t,p.buttons[7]?.value||0);b=Math.max(b,p.buttons[6]?.value||0);h=h||p.buttons[0]?.pressed;const ed=(i,f)=>{const q=p.buttons[i]?.pressed;if(q&&!padB[i])f();padB[i]=q;};ed(3,()=>mode=='race'&&resetCar());ed(4,nextCam);ed(9,()=>mp?pause():vis('#menu')||mode=='done'?begin():mode!='menu'&&pause());}
  if(touch&&opt.auto&&mode=='race'&&b<.1)t=1;s=clamp(s,-1,1);const r=an?16:(s==0||s*stS<0?9:4.6)*opt.sens;stS+=clamp(s-stS,-r*dt,r*dt);return{steer:stS,thr:t,brk:b,hb:h,drift:opt.drift};}
// ---------- løpet
const challenge=(()=>{const h=new URLSearchParams(location.hash.slice(1));const t=parseFloat(h.get('t'));if(!h.get('e')||!(t>10&&t<2000))return null;return{e:h.get('e'),t,n:(h.get('n')||'Noen').slice(0,16)};})();
function show(id){for(const s of document.querySelectorAll('.scr'))s.classList.toggle('vis',s.id==id);document.body.dataset.mode=mode;}
function begin(){au.start();if(hintN<2&&touch&&opt.st!='pil'){$('#hint').textContent=opt.st=='hel'?'Dra hvor som helst for å styre':'Dra her for å styre';$('#hint').classList.add('vis');}if(window.speechSynthesis&&!begin.v){begin.v=1;speechSynthesis.getVoices();try{const u=new SpeechSynthesisUtterance(' ');u.volume=0;speechSynthesis.speak(u);}catch(e){}}W.restore();skid.clear();car.reset(tr.start-6);if(mp)grid();car.ev.length=0;snap();camS=null;mode='count';race={t:0,g:0,sp:[],ni:0,rec:[],ct:3.6,last:4,resets:0,ghost:mp?null:ls.get(key()+'.gh',null),stuck:0};
  if(ghostM){W.scene.remove(ghostM.root);ghostM=null;}if(race.ghost){ghostM=buildCar(race.ghost.c in CARS?race.ghost.c:'rev',true);W.scene.add(ghostM.root);ghostM.root.visible=false;}
  $('#gateTot').textContent=tr.gates.length;$('#gate').textContent=0;$('#split').className='';hideNote();show(null);}
function resetCar(){car.reset(Math.min(tr.N-2,Math.max(tr.start-6,Math.round(race.maxS||car.s)-4)));snap();camS=null;race.resets++;race.stuck=0;if(mp)mp.gh=2.5;skid.last=[null,null,null,null];}
function pause(){if(mp){if(race&&mode!='menu'&&mode!='done')show(vis('#pause')?null:'pause');return;}if(mode=='race'||mode=='count'){race.prev=mode;mode='pause';show('pause');au.frame(car,0,.1,true);}else if(mode=='pause'){mode=race.prev;show(null);}}
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(!mp&&(mode=='race'||mode=='count'))pause();if(au.x)au.x.suspend();}else if(au.x)au.x.resume();});
function split(txt,c){const s=$('#split');s.textContent=txt;s.className='vis '+c;clearTimeout(split.t);split.t=setTimeout(()=>s.className='',2600);}
const words=['','hårnål','to','tre','fire','fem','seks'];
function showNote(n){const el=$('#note');el.className='vis';$('#nTxt').textContent=n.jump?(n.big?'STORT HOPP':'HOPP'):(n.dir>0?'VENSTRE ':'HØYRE ')+(n.g==1?'HÅRNÅL':n.g);$('#nSub').textContent=n.long?'LANG':'';$('#note').style.setProperty('--nc',n.jump?'#ff5a1f':['','#e5243b','#ff5a1f','#ff9d1f','#ffd21f','#a8d83a','#55c878'][n.g]);
  const x=$('#nIco').getContext('2d');x.clearRect(0,0,44,44);x.lineWidth=6;x.lineCap='round';x.lineJoin='round';x.strokeStyle='#10151f';x.beginPath();if(n.jump){x.moveTo(5,34);x.quadraticCurveTo(20,30,26,14);x.moveTo(32,34);x.lineTo(40,34);x.moveTo(17,15);x.lineTo(26,13);x.lineTo(30,22);}else{const a=[0,2.6,1.75,1.35,1,.65,.38][n.g],d=-n.dir;let px=22-d*7,py=40,h=0;x.moveTo(px,py);py-=9;x.lineTo(px,py);for(let i=0;i<12;i++){h+=a/12;px+=Math.sin(h)*d*2.1;py-=Math.cos(h)*2.1;x.lineTo(px,py);}const hx=Math.sin(h)*d,hy=-Math.cos(h);x.moveTo(px-hx*7-hy*7,py-hy*7+hx*7);x.lineTo(px+hx*2,py+hy*2);x.lineTo(px-hx*7+hy*7,py-hy*7-hx*7);}x.stroke();}
function hideNote(){$('#note').className='';}
function finish(){if(mp){mpFinish();return;}mode='done';const t=race.t,best=ls.get(key()+'.pb',null),pb=!best||t<best.t;if(pb){ls.set(key()+'.pb',{t,sp:race.sp,c:opt.car});ls.set(key()+'.gh',{c:opt.car,r:race.rec});}
  const M=medals(tr);let i=M.findIndex(m=>t<=m[1]);$('#rMed').textContent=i<0?'I MÅL':M[i][0].toUpperCase();$('#rMed').style.color=i<0?'#fff6e8':M[i][2];$('#rTime').textContent=fmt(t);$('#rName').textContent=stage.name+' · '+LOOK[opt.car].name;
  $('#rPb').textContent=pb?(best?'Ny personlig rekord! '+(t-best.t).toFixed(3)+' s':'Første tid satt. Spøkelsesbilen venter på deg.'):'Rekorden din: '+fmt(best.t)+' (+'+(t-best.t).toFixed(3)+')';const nx=i<0?3:i-1;$('#rNext').textContent=nx>=0?`Neste: ${M[nx][0]} på ${fmt(M[nx][1])}`:'Du slo alle tidene våre.';
  if(challenge&&challenge.e==stage.id)$('#rNext').textContent=t<challenge.t?`Du slo ${challenge.n} med ${(challenge.t-t).toFixed(3)} s!`:`${challenge.n} leder med ${(t-challenge.t).toFixed(3)} s`;
  $('#again').textContent='KJØR IGJEN';$('#bShare').style.display='';if(rally){rally.t.push(t);const sum=rally.t.reduce((a,b)=>a+b,0),n=rally.t.length;$('#bShare').style.display='none';$('#rName').textContent=`Etappe ${n} av ${STAGES.length} · ${stage.name}`;if(n<STAGES.length){$('#rNext').textContent='Samlet tid: '+fmt(sum);$('#again').textContent='NESTE: '+STG[n].name.toUpperCase();}else{const bt=ls.get(V+'.rally5',null),nb=!bt||sum<bt;if(nb)ls.set(V+'.rally5',sum);$('#rMed').textContent='RALLY FULLFØRT';$('#rTime').textContent=fmt(sum);$('#rPb').textContent=nb?(bt?'Ny rekord for hele rallyet! '+(sum-bt).toFixed(3)+' s':'Første samlede tid satt.'):'Rekorden din: '+fmt(bt);$('#rNext').textContent='Siste etappe: '+fmt(t);$('#again').textContent='FERDIG';}}
  rank();$('#rMeds').innerHTML=M.slice().reverse().map(m=>`<i style="--c:${m[2]}" class="${t<=m[1]?'on':''}"><b></b>${m[0]}<span>${fmt(m[1]).slice(0,-2)}</span></i>`).join('');au.gate(true);if(pb)setTimeout(()=>au.tone(1568,.5,.14),260);setTimeout(()=>{if(mode=='done')show('res');},1500);show(null);hideNote();}
async function share(){let n=opt.name||prompt('Navnet ditt på utfordringen?','')||'';n=n.replace(/[<>&"]/g,'').slice(0,16);opt.name=n;saveOpt();const u=location.origin+location.pathname+'#'+new URLSearchParams({e:stage.id,t:race.t.toFixed(3),n:n||'Noen'});const text=`Jeg kjørte ${stage.name} på ${fmt(race.t)} i Grusfeber. Slår du den?`;try{if(navigator.share){await navigator.share({title:'Grusfeber',text,url:u});return;}}catch(e){if(e.name=='AbortError')return;}try{await navigator.clipboard.writeText(text+' '+u);$('#bShare').textContent='Lenken er kopiert';}catch(e){prompt('Kopier lenken:',u);}}
// ---------- simulering
let acc=0,flT=0,shake=0,lastIn={steer:0,thr:0,brk:0,hb:false};const DT=1/120;
function sim(dt){let inp;if(mode=='menu'){inp=bot(car,.86);demoT+=dt;if(car.s>tr.finish-40||wet()||car.flip>2||Math.abs(car.lat)>26||(demoT>6&&car.speed<1.5)){car.reset(tr.start+20);snap();demoT=0;camS=null;}}else if(mode=='count')inp={steer:0,thr:Math.max(K.u||0,tch.gas),brk:1,hb:true};else if(mode=='done'){inp=bot(car,.5);if(car.s>tr.finish+70){inp.thr=0;inp.brk=car.vf>1?.8:0;inp.hb=true;}}else inp=Q.has('bot')?bot(car,+Q.get('bot')||1):input(dt);lastIn=inp;
  acc+=dt;let n=0;while(acc>=DT&&n<13){acc-=DT;n++;P0=[...car.p];Q0=[...car.q];D0=car.delta;
    if(mode=='count'){const p=[...car.p];car.step(DT,{steer:0,thr:0,brk:1,hb:true});car.p[0]=p[0];car.p[2]=p[2];car.v[0]=car.v[2]=0;car.w[1]=0;car.rpm=damp(car.rpm,inp.thr>.3?6200:1300,6,DT);car.gear=1;}else car.step(DT,inp);if(mp&&race)contacts();
    P1=[...car.p];Q1=[...car.q];D1=car.delta;if(mode=='race'&&!mp)race.t+=DT;for(const e of car.ev)event(e);car.ev.length=0;}
  if(n==13)acc=0;}
function event(e){const mute=mode=='menu';const k=Array.isArray(e)?e[0]:e;
  if(k=='back'||(k=='lift'&&Math.random()<.65)){flT=.13;if(!mute)au.back();if(k=='lift'&&!mute)au.blow();}
  else if(k=='lift'||k=='up'){if(!mute){au.blow();if(k=='up')au.burst('bandpass',700,1,.12,.06);}}
  else if(k=='land'){shake=Math.max(shake,e[1]*.5);if(!mute)au.thud(clamp(e[2]/7+e[1]*.3,.1,1));for(let i=0;i<14;i++){const w=car.wh[i%4];dust.emit(w.cx||car.p[0],(w.cy||car.p[1]-.5)+.1,w.cz||car.p[2],car.v[0]*.3+rn(3),1+rn(1),car.v[2]*.3+rn(3),.7,2.4,.9,W.th.dustA,dustC);}}
  else if(k=='hit'){shake=Math.max(shake,e[1]*.6);if(!mute)au.thud(e[1]);}
  else if(k=='crash'){shake=Math.max(shake,.25+e[1]);if(!mute)au.crash(clamp(e[1]*1.3+.1,0,1));for(let i=0;i<8;i++)dust.emit(car.p[0]+car.R[6]*1.8,car.p[1],car.p[2]+car.R[8]*1.8,rn(5),2+rn(2),rn(5),.12,0,.8,1,spark,0,1,12);if(navigator.vibrate&&!mute)navigator.vibrate(40);}
  else if(k=='soft'){W.hit(e[1],car.v);if(!mute)au.thud(.3);const o=e[1];if(o.kind=='ball')for(let i=0;i<12;i++)dust.emit(o.x,o.y+.6,o.z,car.v[0]*.4+rn(5),2+rn(2),car.v[2]*.4+rn(5),.16,0,1,1,new T.Color(0xd9ba6a),0,1,9);}}
const rn=a=>(Math.random()-.5)*2*a;
let dAcc=0;function effects(dt){const sp=car.speed;dAcc+=dt;const go=dAcc>1/70;if(go)dAcc=0;for(let i=0;i<4;i++){const w=car.wh[i];const ice=stage.theme=='vinter';if(w.on&&sp>2){const wet=clamp(w.slip*1.1+.12*smooth(sp,8,30),0,1);skid.add(i,w.cx,w.cy+.035,w.cz,w.road?clamp(.16+w.slip*.7,0,.75)*(ice?.6:1):.22);
      if(go&&(i>1||w.slip>.3)&&Math.random()<wet+.55*smooth(sp,6,20)){dust.emit(w.cx-car.R[6]*.3,w.cy+.12,w.cz-car.R[8]*.3,car.v[0]*.18+rn(.9),.5+Math.random()*1.1,car.v[2]*.18+rn(.9),.35,1.7+wet*2.2,.7+Math.random()*.8,W.th.dustA*(.42+wet*.75)*(mode=='menu'?.4:1),dustC);}
      if(go&&w.slip>.25&&Math.random()<w.slip*.8)dust.emit(w.cx,w.cy+.08,w.cz,-car.R[6]*(2+Math.random()*5)*.6+car.v[0]*.45+rn(1.6),1.6+Math.random()*2.6,-car.R[8]*(2+Math.random()*5)*.6+car.v[2]*.45+rn(1.6),.055,0,.6,1,ice?dustC:spark,0,1,10);
    }else skid.add(i,0,0,0,0);}
  const R=car.R,e=model.exhaust;const ex=car.p[0]+R[0]*e.x+R[3]*e.y+R[6]*e.z,ey=car.p[1]+R[1]*e.x+R[4]*e.y+R[7]*e.z,ez=car.p[2]+R[2]*e.x+R[5]*e.y+R[8]*e.z;if(flT>0){flT-=dt;for(let i=0;i<3;i++)dust.emit(ex,ey,ez,car.v[0]-R[6]*(3+Math.random()*5)+rn(.4),car.v[1]+rn(.4),car.v[2]-R[8]*(3+Math.random()*5)+rn(.4),.2+Math.random()*.14,-.6,.09+Math.random()*.06,1,flame,5+Math.random()*4);glow.position.set(ex-R[6]*.5,ey+.15,ez-R[8]*.5);glow.intensity=W.th.night?42:26;if(flT<=0)for(let i=0;i<2;i++)dust.emit(ex,ey,ez,car.v[0]*.5,.6,car.v[2]*.5,.2,1.4,.5,.25,smoke);}else glow.intensity=0;dust.update(dt);}
// ---------- kamera
let camS=null;const CAMS=[[6.2,2.05,1.05,0],[8.2,3.0,1.2,0],[0,0,0,1]];function nextCam(){opt.cam=(opt.cam+1)%3;camS=null;saveOpt();}
const q0=new T.Quaternion(),q1=new T.Quaternion(),vp=new T.Vector3(),look=new T.Vector3();
function camera(dt,p,q){const port=cam.aspect<1;const f=new T.Vector3(0,0,1).applyQuaternion(q),sp=car.speed;let hx=f.x,hz=f.z;if(sp>5){const l=Math.hypot(car.v[0],car.v[2])||1,m=.5*smooth(sp,5,14)*(car.vf>0?1:0);hx=lerp(hx,car.v[0]/l,m);hz=lerp(hz,car.v[2]/l,m);}const yaw=Math.atan2(hx,hz);
  if(mode=='menu'){const t=performance.now()/1000*.16;camS=null;const r=5.6+(port?1.3:0);const x=p.x+Math.sin(yaw+2.6+Math.sin(t)*1.1)*r,z=p.z+Math.cos(yaw+2.6+Math.sin(t)*1.1)*r;let y=Math.max(ground(tr,x,z)+.55,p.y+.75+Math.sin(t*1.7)*.35);menuC.x=menuC.i?damp(menuC.x,x,7,dt):x;menuC.y=menuC.i?damp(menuC.y,y,5,dt):y;menuC.z=menuC.i?damp(menuC.z,z,7,dt):z;menuC.i=1;const dx=menuC.x-p.x,dz=menuC.z-p.z,d=Math.hypot(dx,dz);if(d>r*1.25){menuC.x=p.x+dx/d*r*1.25;menuC.z=p.z+dz/d*r*1.25;}cam.position.set(menuC.x,menuC.y,menuC.z);look.set(p.x,p.y+(port?-.35:.15),p.z);cam.up.set(0,1,0);cam.lookAt(look);cam.fov=port?62:44;if(!port)cam.setViewOffset(1000,1000,innerHeight<=520?190:-150,0,1000,1000);cam.updateProjectionMatrix();return;}menuC.i=0;if(cam.view)cam.clearViewOffset();
  const C=CAMS[opt.cam];if(C[3]){vp.set(0,.78,.2).applyQuaternion(q).add(p);cam.position.copy(vp);look.set(0,.35,12).applyQuaternion(q).add(p);cam.up.set(0,1,0).lerp(new T.Vector3(0,1,0).applyQuaternion(q),.6).normalize();cam.lookAt(look);cam.fov=(port?80:66)+smooth(sp,10,50)*10;}
  else{const pit=Math.asin(clamp(f.y,-.6,.6));if(!camS)camS={yaw,y:p.y,pit,d:C[0]+(port?2.5:0),roll:0,fv:0};let dy=yaw-camS.yaw;dy=Math.atan2(Math.sin(dy),Math.cos(dy));camS.yaw+=dy*(1-Math.exp(-6.2*dt));camS.y=damp(camS.y,p.y,car.air>.05?7:15,dt);camS.pit=damp(camS.pit,pit,3.2,dt);const ac=lastIn.thr-lastIn.brk*1.3;const C0=C[0]+(port?2.5:0);camS.d=damp(camS.d,C0+ac*.32+smooth(sp,8,48)*.5,2.6,dt);camS.roll=damp(camS.roll,clamp(dy*.35,-.05,.05),4,dt);
    const d=camS.d,h=C[1]+(port?.75:0)-Math.sin(camS.pit)*d*.75;let x=p.x-Math.sin(camS.yaw)*d,z=p.z-Math.cos(camS.yaw)*d,y=camS.y+h;y=Math.max(y,ground(tr,x,z)+.75);cam.position.set(x,y,z);look.set(p.x+Math.sin(camS.yaw)*4,camS.y+C[2]-(port?.55:0)+Math.sin(camS.pit)*4,p.z+Math.cos(camS.yaw)*4);cam.up.set(Math.cos(camS.yaw)*camS.roll,1,-Math.sin(camS.yaw)*camS.roll).normalize();cam.lookAt(look);cam.fov=(port?66:56)+smooth(sp,8,50)*(port?17:19);}
  shake=Math.max(0,shake-dt*2.2);const s=shake*shake*.16+smooth(sp,15,50)*.006*(car.air?0:1);cam.rotateX(rn(s));cam.rotateY(rn(s));cam.rotateZ(rn(s*.7));cam.updateProjectionMatrix();}
const menuC={x:0,y:0,z:0};
// ---------- HUD
const rc=$('#rpm').getContext('2d'),mc=$('#map').getContext('2d');let hudN=0;
function hud(){hudN++;$('#time').textContent=fmt(race?race.t:0);if(hudN%2)return;const k=Math.round(Math.abs(car.vf||0)*3.6);$('#spd').textContent=k;const g=$('#gear'),n=car.shift>0;g.textContent=n?'N':car.vf<-1?'R':car.gear;g.style.color=n?'#ffd21f':'#fff6e8';$('#hb').classList.toggle('on',!!lastIn.hb);
  $('#dist').textContent=(Math.max(0,tr.finish-car.s)/1000).toFixed(2);const st=clamp(-lastIn.steer,-1,1);const b=$('#iS').style;b.left=(st<0?50+st*50:50)+'%';b.width=Math.max(3,Math.abs(st)*50)+'%';$('#iT').style.width=lastIn.thr*100+'%';$('#iB').style.width=lastIn.brk*100+'%';
  rc.clearRect(0,0,110,84);const u=clamp((car.rpm-800)/6800,0,1),N=13,a0=Math.PI*.93,a1=Math.PI*2.07;for(let i=0;i<N;i++){const f=i/N,a=a0+(a1-a0)*f+.02,c=a0+(a1-a0)*(i+1)/N-.02;rc.beginPath();rc.arc(55,56,44,a,c);rc.lineWidth=10;const on=f<u;rc.strokeStyle=on?(f>.84?'#ff2f45':u>.9?'#ffe04a':'#ff7a1f'):(f>.84?'rgba(160,30,45,.55)':'rgba(16,21,31,.5)');rc.stroke();}
  mc.clearRect(0,0,104,62);const i0=Math.round(car.s),sc=.27;const th=tr.TH[Math.min(tr.N-1,i0)],cs=Math.cos(th),sn=Math.sin(th);const pt=i=>{const dx=tr.X[i]-car.p[0],dz=tr.Z[i]-car.p[2];return[52-(dx*cs-dz*sn)*sc,52-(dx*sn+dz*cs)*sc];};mc.lineJoin=mc.lineCap='round';for(const[w,c]of[[7,'rgba(16,21,31,.45)'],[4.2,'#fff6e8']]){mc.beginPath();for(let i=Math.max(0,i0-24);i<Math.min(tr.N,i0+215);i+=4){const p=pt(i);mc.lineTo(p[0],p[1]);}mc.lineWidth=w;mc.strokeStyle=c;mc.stroke();}for(const g of tr.gates)if(g>i0&&g<i0+215){const p=pt(g);mc.fillStyle='#ff5a1f';mc.beginPath();mc.arc(p[0],p[1],3.4,0,7);mc.fill();}
  if(mp)for(const r of mp.R.values()){const dx=r.p[0]-car.p[0],dz=r.p[2]-car.p[2];mc.fillStyle=css(r.col);mc.strokeStyle='#10151f';mc.lineWidth=1.2;mc.beginPath();mc.arc(52-(dx*cs-dz*sn)*sc,52-(dx*sn+dz*cs)*sc,3.6,0,7);mc.fill();mc.stroke();}
  const h=Math.atan2(car.R[6],car.R[8])-th;mc.save();mc.translate(52,52);mc.rotate(-h);mc.fillStyle='#ff5a1f';mc.strokeStyle='#10151f';mc.lineWidth=1.4;mc.beginPath();mc.moveTo(0,-8);mc.lineTo(5.5,6);mc.lineTo(0,3);mc.lineTo(-5.5,6);mc.closePath();mc.fill();mc.stroke();mc.restore();}
// ---------- løpslogikk
function logic(dt){if(mp&&race)mpTick(dt);if(mode=='count'){if(race.wait)return;if(mp)race.ct=.6-mpNow();else race.ct-=dt;const c=Math.ceil(race.ct-.6);if(c!=race.last){race.last=c;const el=$('#cnt');if(c>0&&c<=3){el.textContent=c;au.beep(false);el.className='';void el.offsetWidth;el.className='pop';}else if(c<=0){el.textContent='KJØR!';el.className='';void el.offsetWidth;el.className='pop go';au.beep(true);mode='race';if(!vis('#pause'))show(null);else document.body.dataset.mode=mode;}}return;}
  if(mode!='race')return;const s=car.s;if(touch&&hintN<2){if(Math.abs(tch.st)>.2)hintT+=dt;if(hintT>1.2||race.t>9){$('#hint').classList.remove('vis');if(!race.hd){race.hd=1;if(hintT>1.2){hintN=2;ls.set('hint',2);}}}}race.maxS=Math.max(race.maxS||0,Math.abs(car.lat)<car.halfW+4?s:0);const pb=race.pb===undefined?(race.pb=ls.get(key()+'.pb',null)):race.pb;
  while(race.g<tr.gates.length&&s>=tr.gates[race.g]){race.sp.push(race.t);const i=race.g++;$('#gate').textContent=race.g;if(race.g==tr.gates.length){finish();return;}let ref=!mp&&pb&&pb.sp[i];if(challenge&&!mp&&challenge.e==stage.id&&!ref)ref=challenge.t*(tr.gates[i]-tr.start)/tr.length;if(ref){const d=race.t-ref;split((d<0?'−':'+')+Math.abs(d).toFixed(2),d<0?'good':'bad');au.gate(d<0);}else{split('PORT '+race.g+'  '+fmt(race.t).slice(0,-1),'neu');au.gate(true);}}
  const N=tr.notes,ah=26+car.speed*2.1;while(race.ni<N.length&&N[race.ni].s<s+ah){const n=N[race.ni++];if(n.e<s)continue;if(n.g==6)continue;race.cur=n;showNote(n);au.say(n.jump?(n.big?'stort hopp':'hopp'):(n.dir>0?'venstre ':'høyre ')+words[n.g]+(n.long?', lang':''));}
  if(race.cur&&s>race.cur.e-6){race.cur=null;hideNote();}
  const f=Math.floor(race.t*10);if(f>=race.rec.length/7&&race.rec.length<7*3000)race.rec.push(...car.p.map(a=>+a.toFixed(2)),...car.q.map(a=>+a.toFixed(3)));
  if(wet()){splash();resetCar();split('PLASK!','bad');}
  if(Math.abs(car.lat)>30||car.flip>1.4){resetCar();split('TILBAKE PÅ VEIEN','bad');}
  race.stuck=(lastIn.thr>.5&&car.speed<1.2)?race.stuck+dt:Math.max(0,race.stuck-dt*2);if(race.stuck>2.4){resetCar();split('TILBAKE PÅ VEIEN','bad');}
  const wrong=car.vf>4&&(car.R[6]*Math.sin(tr.TH[car.idx])+car.R[8]*Math.cos(tr.TH[car.idx]))<-.3;$('#wrong').classList.toggle('vis',wrong);}
function ghost(a){if(!ghostM||!race||!race.ghost)return;const r=race.ghost.r,t=race.t*10,i=Math.floor(t);const vis=mode=='race'&&(i+1)*7<r.length-6;ghostM.root.visible=vis;if(!vis)return;const u=t-i,o=i*7,b=o+7;const p=[0,1,2].map(k=>lerp(r[o+k],r[b+k],u));q0.set(r[o+3],r[o+4],r[o+5],r[o+6]).slerp(q1.set(r[b+3],r[b+4],r[b+5],r[b+6]),u);const d=Math.hypot(p[0]-car.p[0],p[2]-car.p[2]);ghostM.root.visible=d>2.6;ghostM.pose(p,[q0.x,q0.y,q0.z,q0.w],null,0);}
// ---------- vann
const wet=()=>tr.water!=null&&car.p[1]<tr.water+.1;const foam=new T.Color(.9,.95,1);
function splash(){for(let i=0;i<40;i++)dust.emit(car.p[0]+rn(1.5),tr.water+.1,car.p[2]+rn(1.5),car.v[0]*.25+rn(4),4+Math.random()*5,car.v[2]*.25+rn(4),.3,1.2,1.1,.8,foam,0,0,11);au.burst('lowpass',1400,.7,.7,.6,300);}
// ---------- styring
const vis=s=>$(s).classList.contains('vis');let setFrom='menu';const openSet=f=>{setFrom=f;ctl.open();};
const ctl=setup({opt,save:saveOpt,touch,K,tch,show:id=>show(id),back:()=>show(setFrom)});
// ---------- navn og toppliste
const lst=new Liste(ls,(location.hostname=='hei-netizen.github.io'||Q.has('liste'))&&!Q.has('bot'),Q.get('liste')||undefined);let tIx=0;const estC={};
const recs=()=>STG.map(s=>[s.id,ls.get(V+'.'+s.id+'.pb',null)]).filter(a=>a[1]);
const estOf=s=>estC[s.id]??=(s===stage?tr:makeTrack(s)).est;
function sync(){return lst.send(clean(opt.name),recs());}
function askName(next){$('#nIn').value=clean(opt.name);$('#nOk').onclick=()=>{const n=clean($('#nIn').value);if(!n){$('#nIn').focus();return;}$('#nIn').blur();opt.name=n;opt.navnOk=true;saveOpt();sync().then(tDraw);next();};show('navn');}
function openTop(){tIx=opt.stage;tDraw();show('topp');lst.hent().then(sync).then(tDraw);}
function tDraw(){if(!vis('#topp'))return;const s=STG[tIx],T=lst.top(s.id,estOf(s)*.8),me=T.findIndex(a=>a.d==lst.id);$('#tSt').textContent=s.name;$('#tHvem').textContent='Du kjører som '+opt.name;const L=$('#tL');L.textContent='';
  const row=(o,i)=>{const d=document.createElement('div'),b=document.createElement('u'),n=document.createElement('span'),c=document.createElement('i');b.textContent=i+1;n.textContent=o.n+(o.d==lst.id?' (deg)':'');if(o.c in CARS){const m=document.createElement('small');m.textContent=LOOK[o.c].name;n.append(m);}c.textContent=fmt(o.t);d.classList.toggle('meg',o.d==lst.id);d.append(b,n,c);L.append(d);};
  T.slice(0,10).forEach(row);if(me>9)row(T[me],me);if(!T.length){const d=document.createElement('p');d.textContent=lst.ok===false?'Får ikke hentet topplisten nå.':'Ingen tider ennå. Bli den første!';L.append(d);}}
function openTop2(){const i=STG.indexOf(stage);menu();openTop();tIx=Math.max(0,i);tDraw();}
function rank(){const el=$('#rTopp');el.textContent='';const s=stage;sync().then(()=>lst.hent()).then(ok=>{if(!ok||s!==stage||mode!='done')return;const T=lst.top(s.id,estOf(s)*.8),i=T.findIndex(a=>a.d==lst.id);if(i>=0)el.textContent=i?`Du er nr. ${i+1} på topplisten. ${T[0].n} leder med ${fmt(T[0].t)}`:'Du leder topplisten!';});}
// ---------- flerspiller
const COL=[0xe0301e,0x2f7de0,0xf2b90c,0x35b26a,0xb04fd6,0xf4efe4];const css=c=>'#'+c.toString(16).padStart(6,'0');
let mp=null;function slot(id){const p=mp.pl.find(a=>a.id===id);return p?p.sl:0;}
const mpNow=()=>(performance.now()-mp.t0)/1000;
const say=t=>{$('#mpMsg').textContent=t||'';};
function mpScreen(){say('');$('#mpIn').value=opt.name;$('#mpCode').value='';$('#mpA').style.display='';$('#mpB').style.display='none';show('mp');}
function myName(){opt.name=clean($('#mpIn').value)||opt.name||'Fører '+Math.floor(10+Math.random()*89);$('#mpIn').value=opt.name;saveOpt();return opt.name;}
function mpNew(){au.start();mp={pl:[],R:new Map(),n:0,rdy:new Set(),grid:[],gh:0,fin:new Map(),hit:new Map(),t0:0,tx:0};}
function waitUI(on){for(const b of['#mpHost','#mpJoin'])$(b).disabled=on;$('#mpAvbryt').style.display=on?'':'none';}
function hostRoom(){if(mp)return;const n=myName();mpNew();waitUI(true);say('Lager rom …');mp.stage=opt.stage;mp.pl=[{id:0,n,c:opt.car,sl:0}];
  mp.net=new Net({open(){if(!mp)return;waitUI(false);say('');lobby();},trouble(t){if(mp&&!mp.open)say('Får ikke kontakt med romtjenesten. Prøver igjen …');},msg:onHost,left(id){if(!mp)return;const p=mp.pl.find(a=>a.id==id);if(!p)return;mp.pl=mp.pl.filter(a=>a.id!=id);if(race)split(p.n+' forlot løpet','neu');sendLob();checkReady();standings();}});mp.net.host(newCode());}
function joinRoom(code){if(mp)return;code=String(code).toUpperCase().replace(/[^A-Z]/g,'').slice(0,4);mpScreen();$('#mpCode').value=code;if(code.length<4){say('Koden har fire bokstaver.');return;}const n=myName();mpNew();waitUI(true);say('Kobler til rom '+code+' …');
  mp.net=new Net({open(){mp.net.send({k:'hi',n,c:opt.car});},wait(){say('Venter på verten. Verten må ha spillet åpent på skjermen.');},fail(){leave();mpScreen();say('Fant ikke rommet. Sjekk koden, og at verten har spillet åpent.');},lost(){leave();mpScreen();say('Mistet kontakten med verten.');},msg:onGuest});mp.net.join(code);}
function leave(){const m=mp;if(!m)return;clearTimeout(m.to);clearRemotes();mp=null;mode='menu';m.net.close();waitUI(false);race=null;if(location.hash.includes('rom='))history.replaceState(null,'',location.pathname+location.search);$('#tags').textContent='';document.body.classList.remove('mp');$('#split').className='';setCar();menu();}
function clearRemotes(){for(const r of mp.R.values()){W.scene.remove(r.model.root);r.model.root.traverse(o=>{if(o.geometry)o.geometry.dispose();});r.tag.remove();}mp.R.clear();}
function sendLob(){if(!mp||!mp.net.isHost)return;mp.net.send({k:'lob',pl:mp.pl,st:STG[mp.stage].id,on:!!race});lobDraw();}
function okPl(a){return Array.isArray(a)?a.slice(0,MAX).filter(p=>p&&Number.isInteger(p.id)).map(p=>({id:p.id,n:clean(p.n)||'Fører',c:p.c in CARS?p.c:'rev',sl:clamp(p.sl|0,0,5)})):[];}
function stageIx(id){let i=STG.findIndex(s=>s.id===id);if(i<0&&/^dag\d{8}$/.test(id)){const e=id.slice(3);i=STAGES.length;STG[i]=daily(new Date(+e.slice(0,4),+e.slice(4,6)-1,+e.slice(6)));}return Math.max(0,i);}
function onHost(m){if(!mp)return;const id=m.f;
  if(m.k=='hi'){if(mp.pl.some(p=>p.id==id))return;const used=new Set(mp.pl.map(p=>p.sl));let sl=0;while(used.has(sl))sl++;mp.pl.push({id,n:clean(m.n)||'Fører',c:m.c in CARS?m.c:'rev',sl:Math.min(sl,5)});sendLob();au.gate(true);}
  else if(m.k=='car'){const p=mp.pl.find(a=>a.id==id);if(p&&m.c in CARS){p.c=m.c;sendLob();}}
  else if(m.k=='rdy'){if(m.n===mp.n){mp.rdy.add(id);checkReady();}}
  else common(m);}
function onGuest(m){if(!mp)return;
  if(m.k=='full'){leave();mpScreen();say('Rommet er fullt.');}
  else if(m.k=='lob'){const first=!mp.pl.length;mp.pl=okPl(m.pl);mp.on=!!m.on;mp.stage=stageIx(String(m.st));if(first)waitUI(false);if(!race){if(first||!vis('#mp'))lobby();else lobDraw();}else standings();}
  else if(m.k=='go'){mp.pl=okPl(m.pl);mp.stage=stageIx(String(m.st));mp.n=m.n;startMp(()=>mp.net.send({k:'rdy',n:mp.n}));}
  else if(m.k=='ct'&&m.n===mp.n&&race){count(clamp(+m.in||0,0,8000));}
  else if(m.k=='lobby'){toLobby();}
  else common(m);}
function common(m){if(!race)return;const r=mp.R.get(m.f);if(!r)return;if(m.k=='s'){if(m.n===mp.n)r.packet(m);}
  else if(m.k=='fin'){const t=+m.t;if(m.n===mp.n&&t>10&&t<3000&&!mp.fin.has(m.f)){mp.fin.set(m.f,t);r.fin=t;split(r.name+' er i mål','neu');standings();}}
  else if(m.k=='h'){const d=m.d;if(mode!='race'||mp.gh>0||!Array.isArray(d)||d.length!=3||!d.every(Number.isFinite))return;const n=performance.now();if(n-(mp.hit.get(m.f)||-1e9)<320)return;mp.hit.set(m.f,n);const l=Math.hypot(d[0],d[1]),k=l>16?16/l:1;car.v[0]+=d[0]*k;car.v[2]+=d[1]*k;car.v[1]+=Math.min(1.2,l*.12);car.w[1]+=clamp(d[2],-3.5,3.5);r.soft=.18;event(['crash',Math.min(1,l/6)]);}}
// ---- lobby
function lobby(){if(!mp)return;mp.open=true;document.body.classList.add('mp');mode='menu';if(race){race=null;clearRemotes();$('#tags').textContent='';}$('#mpA').style.display='none';$('#mpB').style.display='';say('');const go=()=>{if(!mp)return;mode='menu';setCar();car.reset(tr.start+20);snap();demoT=0;W.restore();skid.clear();hideNote();$('#wrong').classList.remove('vis');$('#hint').classList.remove('vis');$('#split').className='';show('mp');lobDraw();};swapTo(mp.stage,go);}
function swapTo(i,f){if(stage===STG[i])f();else if(busy)setTimeout(()=>mp&&swapTo(i,f),120);else swap(i,f);}
function lobDraw(){if(!mp||!mp.open)return;const h=mp.net.isHost,s=STG[mp.stage];$('#lCode').textContent=mp.net.code;$('#lSt').textContent=s.name;$('#lSu').textContent=s.sub;$('#lCar').textContent=LOOK[opt.car].name;$('#lCi').textContent=LOOK[opt.car].info;for(const b of['#lsL','#lsR'])$(b).style.visibility=h?'':'hidden';
  const L=$('#lPl');L.textContent='';for(const p of mp.pl){const d=document.createElement('div'),b=document.createElement('b'),n=document.createElement('span'),c=document.createElement('i');b.style.background=css(COL[p.sl]);n.textContent=p.n+(p.id===mp.net.me?' (deg)':p.id===0?' (vert)':'');c.textContent=LOOK[p.c].name;d.append(b,n,c);L.append(d);}
  const g=$('#lGo');g.disabled=!h||mp.pl.length<2;g.textContent=h?(mp.pl.length<2?'VENTER PÅ SPILLERE':'START LØPET'):mp.on?'LØPET ER I GANG':'VENTER PÅ VERTEN';
  if(!race&&mode=='menu'&&stage!==s)swapTo(mp.stage,()=>{if(!mp||race)return;car.reset(tr.start+20);snap();demoT=0;show('mp');});}
function lobStage(d){if(!mp.net.isHost||busy)return;mp.stage=(mp.stage+d+STG.length)%STG.length;sendLob();}
function lobCar(d){const k=Object.keys(CARS);opt.car=k[(k.indexOf(opt.car)+d+k.length)%k.length];saveOpt();const s=car.s;setCar();car.reset(Math.round(clamp(s,tr.start,tr.finish-60)));snap();skid.last=[null,null,null,null];if(mp.net.isHost){mp.pl[0].c=opt.car;sendLob();}else{mp.net.send({k:'car',c:opt.car});lobDraw();}}
async function invite(){const u=location.origin+location.pathname+'#rom='+mp.net.code,text='Bli med og kjør mot meg i Grusfeber! Romkode '+mp.net.code;try{if(navigator.share){await navigator.share({title:'Grusfeber',text,url:u});return;}}catch(e){if(e.name=='AbortError')return;}try{await navigator.clipboard.writeText(u);$('#lDel').textContent='Lenken er kopiert';setTimeout(()=>$('#lDel').textContent='Inviter',2000);}catch(e){prompt('Kopier lenken:',u);}}
// ---- løp
function hostGo(){if(!mp||!mp.net.isHost||mp.pl.length<2||busy)return;mp.n++;mp.rdy=new Set();mp.net.send({k:'go',n:mp.n,st:STG[mp.stage].id,pl:mp.pl});const n=mp.n;clearTimeout(mp.to);mp.to=setTimeout(()=>mp&&mp.n==n&&checkReady(true),12000);startMp(()=>{mp.rdy.add(0);checkReady();});}
function startMp(f){const n=mp.n;const go=()=>{if(!mp||mp.n!==n)return;clearRemotes();mp.fin=new Map();mp.hit=new Map();mp.gh=0;mp.t0=1e15;mp.done=false;$('#tags').textContent='';setCar();begin();race.wait=true;
    for(const p of mp.pl){if(p.id===mp.net.me)continue;const r=new Remote(p.id,p.n,p.c,COL[p.sl]);r.tag=document.createElement('div');r.tag.textContent=p.n;r.tag.style.borderColor=css(COL[p.sl]);$('#tags').append(r.tag);W.scene.add(r.model.root);mp.R.set(p.id,r);const g=gridPos(p.id);r.p=g.p;r.q=g.q;r.n={t:-99,p:[...g.p],q:[...g.q],v:[0,0,0],w:0};r.age=0;r.gh=true;}
    split('Venter på de andre …','neu');clearTimeout(split.t);f();};swapTo(mp.stage,go);}
function checkReady(force){if(!mp||!mp.net.isHost||!race||!race.wait||!mp.rdy.has(0))return;if(!force&&mp.pl.some(p=>!mp.rdy.has(p.id)))return;clearTimeout(mp.to);const ms=3400;for(const p of mp.pl)if(p.id)mp.net.to(p.id,{k:'ct',n:mp.n,in:ms-Math.min(400,(mp.net.rtt.get(p.id)||60)/2)});count(ms);}
function count(ms){if(!race||!race.wait)return;race.wait=false;mp.t0=performance.now()+ms;$('#split').className='';}
function gridPos(id){const i=Math.max(0,mp.pl.findIndex(p=>p.id===id)),c=new Car(tr,CARS[mp.pl[i]?.c||'rev']);place(c,i);return{p:[...c.p],q:[...c.q]};}
function place(c,i){const s=tr.start-6-(i>>1)*7-(i&1)*2;c.reset(s);const l=(i&1?-1:1)*1.55,th=tr.TH[s];c.p[0]+=Math.cos(th)*l;c.p[2]-=Math.sin(th)*l;c.p[1]=ground(tr,c.p[0],c.p[2])+COM+.03;}
function grid(){place(car,Math.max(0,mp.pl.findIndex(p=>p.id===mp.net.me)));}
function contacts(){const now=mpNow();for(const r of mp.R.values()){r.step(DT,now);if(mode!='race'||mp.gh>0||!r.solid)continue;const t=performance.now();const h=car.bump(r,t-(mp.hit.get(r.id)||-1e9)<120);if(!h)continue;const l=Math.hypot(...h.dv);r.soft=.18;if(h.a>.07){mp.hit.set(r.id,t);event(['crash',h.a]);if(l>.5)mp.net.send({k:'h',to:r.id,n:mp.n,d:[h.dv[0],h.dv[1],h.dw],f:mp.net.me});}}}
function mpTick(dt){const now=mpNow();if(mode=='race')race.t=Math.max(0,now);
  if(mode=='count')for(const r of mp.R.values())r.step(dt,-99);
  if(mp.gh>0){mp.gh-=dt;if(mp.gh<=0)for(const r of mp.R.values())if(r.solid&&Math.hypot(r.p[0]-car.p[0],r.p[2]-car.p[2])<4.4)mp.gh=.2;}
  mp.tx+=dt;if(mp.tx>.048&&!race.wait){mp.tx=0;const f=(a,n)=>a.map(x=>+x.toFixed(n));mp.net.send({k:'s',n:mp.n,f:mp.net.me,t:+now.toFixed(3),p:f(car.p,2),q:f(car.q,4),v:f(car.v,2),w:+car.w[1].toFixed(2),d:+car.delta.toFixed(2),b:lastIn.brk>.05?1:0,s:+car.s.toFixed(1),g:mp.gh>0||mode!='race'?1:0});}
  const o=order(),i=o.findIndex(a=>a.id===mp.net.me);$('#plc').innerHTML=(i+1)+'<small>/'+o.length+'</small>';}
function order(){return mp.pl.filter(p=>p.id===mp.net.me||mp.R.has(p.id)).map(p=>({...p,t:mp.fin.get(p.id),s:p.id===mp.net.me?car.s:mp.R.get(p.id).s})).sort((a,b)=>(a.t??1e9)-(b.t??1e9)||b.s-a.s);}
const pv=new T.Vector3();function mpDraw(p){for(const r of mp.R.values()){r.draw();const st=r.tag.style;pv.set(r.p[0],r.p[1]+1.55,r.p[2]);const d=pv.distanceTo(cam.position);pv.project(cam);const on=r.model.root.visible&&pv.z<1&&Math.abs(pv.x)<1.1&&Math.abs(pv.y)<1.1&&d<160;st.display=on?'':'none';if(on)st.transform=`translate(${(pv.x*.5+.5)*innerWidth}px,${(.5-pv.y*.5)*innerHeight}px) translate(-50%,-100%) scale(${clamp(14/d,.6,1).toFixed(2)})`;
    const sp=Math.hypot(r.v[0],r.v[2]);if(sp>6&&r.age<1&&d<90&&Math.random()<.45)dust.emit(r.p[0]-r.R[6]*1.6+rn(.7),r.p[1]-.4,r.p[2]-r.R[8]*1.6+rn(.7),r.v[0]*.18+rn(.9),.6+Math.random(),r.v[2]*.18+rn(.9),.4,2.4,1,W.th.dustA*.7,dustC);}}
function mpFinish(){const t=mpNow();mode='done';mp.fin.set(mp.net.me,t);mp.net.send({k:'fin',n:mp.n,t:+t.toFixed(3),f:mp.net.me});au.gate(true);show(null);hideNote();$('#wrong').classList.remove('vis');setTimeout(()=>{if(mp&&race&&mode=='done'){mp.done=true;standings();show('mres');}},1300);}
function standings(){if(!mp||!race||!mp.done)return;const o=order(),i=o.findIndex(a=>a.id===mp.net.me),all=o.every(a=>a.t!=null);$('#mPl').textContent=i==0?'DU VANT!':(i+1)+'. PLASS';const L=$('#mList');L.textContent='';o.forEach((p,k)=>{const d=document.createElement('div'),b=document.createElement('b'),n=document.createElement('span'),c=document.createElement('i');b.style.background=css(COL[p.sl]);n.textContent=(k+1)+'. '+p.n;c.textContent=p.t!=null?(k&&o[0].t!=null?'+'+(p.t-o[0].t).toFixed(2):fmt(p.t)):'kjører …';d.append(b,n,c);L.append(d);});
  const h=mp.net.isHost;$('#mIgjen').style.display=h?'':'none';$('#mIgjen').textContent=all?'OMKAMP':'OMKAMP NÅ';$('#mLobby').style.display=h?'':'none';$('#mVent').textContent=h?'':'Verten starter neste løp';}
function toLobby(){if(!mp)return;clearTimeout(mp.to);if(mp.net.isHost)mp.net.send({k:'lobby'});race=race||{};lobby();if(mp.net.isHost)sendLob();}
// ---------- hovedløkke
let last=0,ft=16,ftN=0,ft1=99,lockS=false;function frame(now){requestAnimationFrame(frame);let dt=Math.min(.1,(now-last)/1000||.016);const raw=now-last;last=now;if(!W||mode=='load')return;
  if(!document.hidden&&raw<200){ft=lerp(ft,raw,.04);if(++ftN>75&&!Q.has('fast')){if(ft>20.5&&scale>.5&&!lockS){if(scale==1)ft1=ft;scale=Math.max(.5,scale*.87);if(scale<.7&&ft>ft1*.93&&ft<36){scale=1;lockS=true;}resize();ftN=0;}else if(ft<17.2&&scale<1&&ftN>420){scale=Math.min(1,scale*1.07);resize();ftN=200;}}}
  if(mode!='pause'){sim(dt);logic(dt);effects(dt);for(const w of car.wh)w.vc=damp(w.vc??w.c,w.c,28,dt);}
  const a=mode=='pause'?1:acc/DT;const p=vp.clone().set(lerp(P0[0],P1[0],a),lerp(P0[1],P1[1],a),lerp(P0[2],P1[2],a));q0.set(...Q0).slerp(q1.set(...Q1),a);const q=q0.clone();model.pose([p.x,p.y,p.z],[q.x,q.y,q.z,q.w],car.wh,lerp(D0,D1,a));model.root.visible=!(opt.cam==2&&mode!='menu');model.red.emissiveIntensity=damp(model.red.emissiveIntensity,lastIn.brk>.05||lastIn.hb?4.2:W.th.night?1.1:.5,22,dt);
  if(mode!='pause')camera(dt,p,q);ghost();if(mp&&race)mpDraw(p);W.camY=cam.position.y;W.light(p.x,p.y,p.z,Math.sin(tr.TH[car.idx]),Math.cos(tr.TH[car.idx]));W.update(mode=='pause'?0:dt,p.x,p.z,car);
  au.frame(car,lastIn.thr,dt,mode=='menu'||mode=='pause'||mode=='done'&&$('#res').classList.contains('vis'));
  dust.m.uniforms.h.value=innerHeight*maxD*scale/(2*Math.tan(cam.fov*Math.PI/360));post.f.uniforms.bl.value=mode=='menu'?.03:smooth(car.speed,16,54)*.13;ren.info.autoReset=false;ren.info.reset();post.render(W.scene,cam);if(mode!='menu')hud();window.__f=(window.__f||0)+1;}
// ---------- meny
function menu(){rally=null;if(stage!==STG[opt.stage]){swap(opt.stage,menu);return;}mode='menu';$('#hint').classList.remove('vis');race=null;if(ghostM){W.scene.remove(ghostM.root);ghostM=null;}W.restore();skid.clear();car.reset(tr.start+20);snap();demoT=0;hideNote();$('#wrong').classList.remove('vis');draw();show('menu');}
function draw(){const s=STG[opt.stage];const pb=ls.get(V+'.'+s.id+'.pb',null);$('#sName').textContent=s.name;$('#sNy').classList.toggle('vis',!!s.ny);$('#sSub').textContent=s.sub;const M=medals(tr);const mi=pb?M.findIndex(m=>pb.t<=m[1]):-1;$('#sInfo').innerHTML=`<i><u>LENGDE</u>${(s.length/1000).toFixed(1)} km</i><i><u>REKORD</u>${pb?fmt(pb.t):'–'}</i><i><u>${mi>=0?'MEDALJE':'GULL'}</u><em style="color:${mi>=0?M[mi][2]:M[1][2]}">${mi>=0?M[mi][0]:fmt(M[1][1]).slice(0,-2)}</em></i>`;
  const rt=ls.get(V+'.rally5',null);$('#rally').innerHTML='HELE RALLYET<span>'+(rt?'rekord '+fmt(rt):STAGES.length+' etapper, samlet tid')+'</span>';$('#dots').innerHTML=STG.map((_,i)=>`<b class="${i==opt.stage?'on':''}"></b>`).join('');const L=LOOK[opt.car];$('#cName').textContent=L.name;$('#cInfo').textContent=L.info;$('#sw').style.background='#'+L.col.toString(16).padStart(6,'0');$('#chal').classList.toggle('vis',!!(challenge&&challenge.e==s.id));if(challenge)$('#chal').textContent=`${challenge.n} utfordrer deg: ${fmt(challenge.t)}`;
  $('#tSnd').classList.toggle('on',opt.sound);$('#tVoice').classList.toggle('on',opt.voice);ctl.draw();
  const c=$('#sMap').getContext('2d');c.clearRect(0,0,120,72);let a=1e9,b=-1e9,d=1e9,e=-1e9;for(let i=tr.start;i<=tr.finish;i+=5){a=Math.min(a,tr.X[i]);b=Math.max(b,tr.X[i]);d=Math.min(d,tr.Z[i]);e=Math.max(e,tr.Z[i]);}const k=Math.min(108/(e-d),60/(b-a));const X=i=>60+(tr.Z[i]-(d+e)/2)*k,Y=i=>36+(tr.X[i]-(a+b)/2)*k;c.lineWidth=3;c.lineJoin='round';c.strokeStyle='#fff6e8';c.beginPath();for(let i=tr.start;i<=tr.finish;i+=5)c.lineTo(X(i),Y(i));c.stroke();c.fillStyle='#ff5a1f';c.beginPath();c.arc(X(tr.start),Y(tr.start),4.5,0,7);c.fill();c.fillStyle='#3ddc84';c.beginPath();c.arc(X(tr.finish),Y(tr.finish),4.5,0,7);c.fill();}
let busy=false;
function swap(i,f){if(busy)return;busy=true;$('#fade').classList.add('on');setTimeout(()=>{load(i);f();setTimeout(()=>{$('#fade').classList.remove('on');busy=false;},60);},190);}
function startRally(){au.start();rally={i:0,t:[]};swap(0,begin);}
function nextRally(){rally.i++;swap(rally.i,begin);}
function pickStage(d){if(busy)return;opt.stage=(opt.stage+d+STG.length)%STG.length;saveOpt();swap(opt.stage,menu);}
function pickCar(d){const k=Object.keys(CARS);opt.car=k[(k.indexOf(opt.car)+d+k.length)%k.length];saveOpt();const s=car.s;setCar();car.reset(Math.round(clamp(s,tr.start,tr.finish-60)));snap();demoT=0;skid.last=[null,null,null,null];draw();}
const on=(s,f)=>$(s).addEventListener('click',f);on('#sL',()=>pickStage(-1));on('#sR',()=>pickStage(1));on('#cL',()=>pickCar(-1));on('#cR',()=>pickCar(1));on('#go',()=>!busy&&begin());on('#again',()=>rally?(rally.i<STAGES.length-1?nextRally():menu()):begin());on('#rally',()=>!busy&&startRally());on('#bShare',share);on('#toMenu',menu);on('#pMenu',()=>mp?leave():menu());on('#tCtl',()=>openSet('menu'));on('#pCtl',()=>openSet('pause'));on('#pRe',()=>{if(mp)return;if(rally){startRally();}else begin();});on('#pGo',pause);on('#hPause',pause);on('#hReset',()=>mode=='race'&&resetCar());on('#hCam',nextCam);
on('#tSnd',()=>{opt.sound=!opt.sound;au.set(opt.sound);saveOpt();draw();});on('#tVoice',()=>{opt.voice=!opt.voice;au.voice=opt.voice;saveOpt();draw();});
{let x=null;$('#card').addEventListener('pointerdown',e=>x=e.clientX);addEventListener('pointerup',e=>{if(x!=null&&mode=='menu'&&Math.abs(e.clientX-x)>50)pickStage(e.clientX<x?1:-1);x=null;});}
document.body.classList.toggle('touch',touch);
on('#topOpen',()=>!busy&&openTop());on('#tL1',()=>{tIx=(tIx+STG.length-1)%STG.length;tDraw();});on('#tR1',()=>{tIx=(tIx+1)%STG.length;tDraw();});on('#tOk',()=>{menu();});on('#tNavn',()=>askName(openTop));on('#rListe',openTop2);$('#nIn').addEventListener('keydown',e=>{if(e.key=='Enter')$('#nOk').click();});on('#mpOpen',()=>!busy&&mpScreen());on('#mpHost',hostRoom);on('#mpJoin',()=>joinRoom($('#mpCode').value));on('#mpAvbryt',()=>{leave();mpScreen();});on('#mpBack',()=>mp?leave():menu());on('#lGo',hostGo);on('#lDel',invite);on('#lsL',()=>lobStage(-1));on('#lsR',()=>lobStage(1));on('#lcL',()=>lobCar(-1));on('#lcR',()=>lobCar(1));on('#lUt',leave);on('#mIgjen',hostGo);on('#mLobby',toLobby);on('#mUt',leave);on('#lCtl',()=>openSet('mp'));
(async()=>{resize();hudSize();try{await Promise.all(['600 20px "Barlow Condensed"','800 20px "Barlow Condensed"','italic 800 20px "Barlow Condensed"'].map(f=>document.fonts.load(f)));}catch(e){}await new Promise(r=>setTimeout(r,30));if(!CARS[opt.car])opt.car='rev';let i=clamp(opt.stage|0,0,STG.length-1);if(challenge&&/^dag\d{8}$/.test(challenge.e)){const e=challenge.e.slice(3);STG[STAGES.length]=daily(new Date(+e.slice(0,4),+e.slice(4,6)-1,+e.slice(6)));}if(challenge){const k=STG.findIndex(s=>s.id==challenge.e);if(k>=0)i=k;}if(Q.has('etappe'))i=clamp(+Q.get('etappe')|0,0,STG.length-1);opt.stage=i;load(i);menu();requestAnimationFrame(frame);setTimeout(()=>$('#fade').classList.remove('on'),120);
  window.__g={au,get car(){return car;},get tr(){return tr;},get W(){return W;},get mode(){return mode;},get race(){return race;},get mp(){return mp;},lst,get input(){return lastIn;},sync(){snap();camS=null;},opt,ren,begin,put(s){car.reset(Math.round(s));snap();camS=null;if(race){const i=tr.notes.findIndex(n=>n.s>s);race.ni=i<0?tr.notes.length:i;}},get scale(){return scale;},get ft(){return ft;},adv(sec){for(let t=0;t<sec;t+=1/60){sim(1/60);logic(1/60);effects(1/60);}camS=null;}};
  if(Q.has('start'))begin();const rom=new URLSearchParams(location.hash.slice(1)).get('rom');const inn=()=>{if(rom)joinRoom(rom);else if(!Q.has('start'))show('menu');};if(!opt.navnOk&&!Q.has('start'))askName(inn);else inn();lst.hent().then(sync);})();
