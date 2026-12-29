// Styring: innstillinger, flytting av knapper og valgfrie taster.
import {clamp} from './util.js';
const $=s=>document.querySelector(s);
const MOV={rail:'#rail',bL:'#bL',bR:'#bR',gas:'#bGas',brk:'#bBrk',hb:'#bHb',nos:'#bNos',br:'#br'};
export const DEF={u:['ArrowUp','KeyW'],d:['ArrowDown','KeyS'],l:['ArrowLeft','KeyA'],r:['ArrowRight','KeyD'],h:['Space'],R:['KeyR'],C:['KeyC'],n:['ShiftLeft','KeyN'],E:['KeyE']};
const NAVN={u:'Gass',d:'Brems / rygg',l:'Venstre',r:'Høyre',h:'Håndbrekk',R:'Tilbake på veien',C:'Bytt kamera',n:'Nitro (i byen)',E:'Start løp (i byen)'};
const kn=c=>({ArrowUp:'Pil opp',ArrowDown:'Pil ned',ArrowLeft:'Pil venstre',ArrowRight:'Pil høyre',Space:'Mellomrom',ShiftLeft:'Venstre shift',ShiftRight:'Høyre shift',ControlLeft:'Venstre ctrl'}[c]||c.replace(/^Key|^Digit/,'').replace(/^Numpad/,'Num '));
export function setup({opt,save,touch,K,tch,show,back}){
  const km={};const keys=()=>{for(const k in km)delete km[k];const mine=opt.keys||{},taken=new Set(Object.values(mine));for(const a in DEF)for(const c of(mine[a]?[mine[a]]:DEF[a].filter(c=>!taken.has(c))))km[c]=a;};keys();
  const ori=()=>innerWidth>innerHeight?'l':'p',lay=()=>(opt.lay||={},opt.lay[ori()]||={});
  function layout(){const L=lay();for(const k in MOV){const e=$(MOV[k]),o=L[k];if(!o){e.style.cssText='';continue;}
      const w=e.offsetWidth*o.k/2/innerWidth,h=e.offsetHeight*o.k/2/innerHeight,x=clamp(o.x,Math.min(w,.5),Math.max(1-w,.5)),y=clamp(o.y,Math.min(h,.5),Math.max(1-h,.5));
      e.style.cssText=`left:${x*100}%;top:${y*100}%;right:auto;bottom:auto;transform-origin:50% 50%;transform:translate(-50%,-50%) scale(${o.k})`;}
    const z=$('#steer'),r=L.rail;z.style.cssText='';if(opt.st!='hel'&&opt.st!='fin'&&r){const right=r.x>.5;z.style.left=right?'48%':'0';const h=ori()=='l'?.7:.52;z.style.height=h*100+'%';z.style.bottom='auto';z.style.top=clamp(r.y-h/2,0,1-h)*100+'%';}}
  const cur=k=>{const e=$(MOV[k]),r=e.getBoundingClientRect();return{x:(r.left+r.width/2)/innerWidth,y:(r.top+r.height/2)/innerHeight,k:k=='br'?r.width/e.offsetWidth||1:lay()[k]?.k||1};};
  // ---- styreflate
  {const z=$('#steer'),k=$('#knob'),rail=$('#rail'),tc=$('#tc');let id=null,x0=0,y0=0;
    const mv=e=>{if(opt.st=='fin'){const R=Math.min(170,innerWidth*.32)/Math.max(1,opt.sens);let d=(e.clientX-(opt.finFri?x0:innerWidth/2))/R;if(Math.abs(d)>1){if(opt.finFri)x0=e.clientX-Math.sign(d)*R;d=Math.sign(d);}y0=Math.min(y0,e.clientY);const dv=opt.sens<1?Math.sign(d)*Math.pow(Math.abs(d),1/opt.sens):d;const n=clamp((e.clientY-y0-95)/60,0,1);tch.st=opt.finSnu?-dv:dv;tch.ned=n;k.style.transform=`translate(${d*(rail.offsetWidth-k.offsetWidth)/2}px,${n*24}px)`;tc.classList.toggle('ned',n>.15);return;}const R=Math.min(92,innerWidth*.2)/opt.sens;let d=(e.clientX-x0)/R;if(Math.abs(d)>1){x0=e.clientX-Math.sign(d)*R;d=Math.sign(d);}tch.st=-Math.sign(d)*Math.pow(Math.abs(d),1.25);k.style.transform=`translateX(${d*54}px)`;};
    z.addEventListener('pointerdown',e=>{if(id!=null)return;id=e.pointerId;try{z.setPointerCapture(id);}catch(_){}x0=e.clientX;y0=e.clientY;tch.st=0;tc.classList.add('dra');if(opt.st=='fin')mv(e);if(opt.st=='hel')rail.style.cssText=`left:${e.clientX}px;top:${e.clientY}px;bottom:auto;transform:translate(-50%,-50%)`;e.preventDefault();});
    z.addEventListener('pointermove',e=>{if(e.pointerId==id)mv(e);});const up=e=>{if(e&&e.pointerId!=id)return;id=null;tch.st=tch.ned=0;k.style.transform='';tc.classList.remove('dra','ned');};for(const u of['pointerup','pointercancel','lostpointercapture'])z.addEventListener(u,up);
    for(const[b,n]of[['#bGas','gas'],['#bBrk','brk'],['#bHb','hb'],['#bL','l'],['#bR','r'],['#bNos','nos']]){const el=$(b);const s=v=>e=>{tch[n]=v;el.classList.toggle('on',!!v);e.preventDefault();if(v)try{el.setPointerCapture(e.pointerId);}catch(_){}};el.addEventListener('pointerdown',s(1));for(const u of['pointerup','pointercancel','lostpointercapture'])el.addEventListener(u,s(0));}}
  // ---- flytt knappene
  let sel=null,drag=null;const pick=k=>{for(const q in MOV)$(MOV[q]).classList.toggle('sel',q==k);sel=k;$('#eTxt').textContent=k?'Dra den dit du vil. Endre størrelsen her:':'Dra knappene dit du vil ha dem';for(const b of['#eMin','#ePlus'])$(b).disabled=!k;};
  const editing=()=>document.body.classList.contains('edit');
  function edit(on){document.body.classList.toggle('edit',on);pick(null);drag=null;if(on)show(null);else{save();layout();show('set');}}
  addEventListener('pointerdown',e=>{if(!editing()||e.target.closest('#ed'))return;e.stopPropagation();e.preventDefault();let k=null;for(const q in MOV)if(e.target.closest(MOV[q]))k=q;pick(k);if(!k)return;const c=cur(k);drag={k,id:e.pointerId,dx:c.x-e.clientX/innerWidth,dy:c.y-e.clientY/innerHeight,s:c.k};},true);
  addEventListener('pointermove',e=>{if(!drag||e.pointerId!=drag.id)return;lay()[drag.k]={x:e.clientX/innerWidth+drag.dx,y:e.clientY/innerHeight+drag.dy,k:drag.s};layout();},true);
  for(const u of['pointerup','pointercancel'])addEventListener(u,e=>{if(drag&&e.pointerId==drag.id){const c=cur(drag.k);lay()[drag.k]={x:c.x,y:c.y,k:drag.s};drag=null;save();}},true);
  const size=f=>{if(!sel)return;const c=cur(sel);lay()[sel]={x:c.x,y:c.y,k:clamp(c.k*f,.6,1.9)};layout();save();};
  const on=(s,f)=>$(s).addEventListener('click',f);
  on('#eMin',()=>size(1/1.12));on('#ePlus',()=>size(1.12));on('#eOk',()=>edit(false));on('#eNull',()=>{opt.lay[ori()]={};layout();pick(null);save();});
  on('#eSpeil',()=>{const c={};for(const k in MOV)if($(MOV[k]).offsetWidth)c[k]=cur(k);for(const k in c)lay()[k]={...c[k],x:1-c[k].x};layout();pick(null);save();});
  // ---- innstillinger
  let wait=null;
  function draw(){for(const b of document.querySelectorAll('#segS button'))b.classList.toggle('on',b.dataset.v==opt.st);$('#stInfo').textContent={fin:'Fingeren styrer bakenden. Dra til høyre: bakenden går til høyre og bilen svinger til venstre. Den snur så lenge du holder, fortere jo lenger ut. Slipp, så drar den dit snuten peker. Dra langt ned: brems. Gassen går av seg selv.',sone:'Dra i feltet med tommelen. Feltet kan flyttes.',hel:'Dra hvor som helst på skjermen. Knappene virker fortsatt.',pil:'To knapper, venstre og høyre. Begge kan flyttes.'}[opt.st];
    $('#sensV').textContent=Math.round(opt.sens*100)+' %';$('#sensB').style.width=(opt.sens-.4)/1.6*100+'%';$('#oDrift').classList.toggle('on',opt.drift);$('#oAuto').classList.toggle('on',opt.auto);
    document.body.classList.toggle('auto',opt.auto||opt.st=='fin');for(const[b,k]of[['#oSnu','finSnu'],['#oFri','finFri']]){$(b).style.display=opt.st=='fin'?'':'none';$(b).classList.toggle('on',!!opt[k]);}$('#oDrift').style.display=$('#oAuto').style.display=opt.st=='fin'?'none':'';for(const v of['fin','sone','hel','pil'])document.body.classList.toggle('st-'+v,opt.st==v);
    const box=$('#keyL');box.textContent='';for(const a in DEF){const b=document.createElement('button'),n=document.createElement('span'),v=document.createElement('b');n.textContent=NAVN[a];v.textContent=wait==a?'Trykk en tast …':(opt.keys?.[a]?[opt.keys[a]]:DEF[a].filter(c=>km[c]==a)).map(kn).join(' / ')||'Ingen';b.append(n,v);b.classList.toggle('on',wait==a);b.onclick=()=>{wait=wait==a?null:a;b.blur();draw();};box.append(b);}}
  addEventListener('keydown',e=>{if(!wait)return;e.preventDefault();e.stopImmediatePropagation();if(!['Escape','Enter','Backspace','KeyP'].includes(e.code)){opt.keys||={};for(const a in opt.keys)if(opt.keys[a]==e.code)delete opt.keys[a];opt.keys[wait]=e.code;keys();for(const k in K)K[k]=0;save();}wait=null;draw();},true);
  for(const b of document.querySelectorAll('#segS button'))b.addEventListener('click',()=>{opt.st=b.dataset.v;tch.st=tch.l=tch.r=0;save();draw();layout();});
  const sens=d=>{opt.sens=clamp(Math.round((opt.sens+d)*10)/10,.4,2);save();draw();};on('#sMin',()=>sens(-.1));on('#sPlus',()=>sens(.1));
  on('#oSnu',()=>{opt.finSnu=!opt.finSnu;save();draw();});on('#oFri',()=>{opt.finFri=!opt.finFri;save();draw();});on('#oDrift',()=>{opt.drift=!opt.drift;save();draw();});on('#oAuto',()=>{opt.auto=!opt.auto;save();draw();layout();});on('#oFlytt',()=>edit(true));on('#oKeys',()=>{opt.keys={};keys();save();draw();});
  on('#setOk',()=>{wait=null;back();});
  addEventListener('resize',()=>{if(editing())pick(null);layout();});draw();layout();
  return{km,draw,layout,open(){draw();show('set');}};
}
