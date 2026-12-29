// Fører som bruker én finger: ser framover på veien, 0,18 s reaksjon, litt skjelving. node test/finger.mjs <bil> [navn=verdi ...]
const B=new URL('../src/',import.meta.url).href;
const{makeTrack}=await import(B+'track.js');const{Car,CARS,bot,FING}=await import(B+'physics.js');const{STAGES}=await import(B+'stages.js');
const cn=process.argv[2]||'rev';for(const a of process.argv.slice(3)){const[k,v]=a.split('=');FING[k]=+v;}let sum=0,su=0,ss=0,sr=0,L=[];
for(const S of STAGES){const t=makeTrack(S),c=new Car(t,CARS[cn]);let T=0,off=0,res=0,sl=0,last=0,lt=0,q=[],st=0,mb=0,tick=0,u={s:0,b:0};
 while(c.s<t.finish&&T<300){if(tick++%6==0){const sp=c.speed,la=Math.min(t.X.length-1,Math.round(c.s+5+sp*.62)),vx=sp>3?c.v[0]:c.R[6],vz=sp>3?c.v[2]:c.R[8];const tn=Math.atan2(t.X[la]-c.p[0],t.Z[la]-c.p[2]),W=a=>Math.atan2(Math.sin(a),Math.cos(a)),en=W(tn-Math.atan2(c.R[6],c.R[8])),ev=W(tn-Math.atan2(vx,vz)),wt=(en*.55+ev*.45)*(+process.env.G||2.4),e=Math.sign(wt)*Math.pow(Math.min(1,Math.abs(wt)/FING.snu),1/FING.kurve);q.push({s:Math.max(-1,Math.min(1,e*.9+Math.sin(T*3.1)*.04)),b:bot(c,.86).brk>.2?1:0});if(q.length>3)u=q.shift();}
  st+=Math.max(-16/120,Math.min(16/120,u.s-st));c.step(1/120,{steer:st,thr:u.b?0:1,brk:u.b,hb:false,fing:st});T+=1/120;if(Math.abs(c.lat)>c.halfW+.6)off+=1/120;mb=Math.max(mb,Math.abs(c.beta));if(Math.abs(c.beta)>.2)sl+=1/120;
  if(t.water!=null&&c.p[1]<t.water+.1||c.flip>1.4||Math.abs(c.lat)>30||(T-lt>5&&Math.abs(c.s-last)<3)){res++;c.reset(Math.round(c.s)-4);}if(T-lt>5){last=c.s;lt=T;}c.ev.length=0;}
 L.push(`${S.id} ${T.toFixed(0)}/${t.est.toFixed(0)} ute ${off.toFixed(1)} sladd ${sl.toFixed(0)} maks ${mb.toFixed(2)} res ${res}`);sum+=T/t.est;su+=off;ss+=sl/T;sr+=res;}
console.log(cn,process.argv.slice(3).join(' '),'| tid/est',(sum/5).toFixed(3),'ute',su.toFixed(1),'sladd',(ss*20).toFixed(0)+'%','reset',sr,process.argv.length<4?'\n  '+L.join('\n  '):'');
