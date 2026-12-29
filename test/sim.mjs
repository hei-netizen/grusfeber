const B=new URL('../src/',import.meta.url).href;
const{makeTrack}=await import(B+'track.js');const{Car,CARS,bot}=await import(B+'physics.js');const{STAGES,daily,ORKEN}=await import(B+'stages.js');
const only=process.argv[2];
for(const S of [...STAGES,daily(),ORKEN])for(const cn of (only?[only]:Object.keys(CARS))){const t0=performance.now();const t=makeTrack(S);const tg=performance.now()-t0;const c=new Car(t,CARS[cn]);let T=0,off=0,air=0,mb=0,mx=0,flips=0,resets=0,last=0,lt=0;
 while(c.s<t.finish&&T<400){const i=bot(c,1);c.step(1/120,i);T+=1/120;if(Math.abs(c.lat)>c.halfW+1)off+=1/120;if(c.air>.1)air+=1/120;mb=Math.max(mb,Math.abs(c.beta));mx=Math.max(mx,c.speed);if(c.flip>1.5||Math.abs(c.lat)>28){resets++;c.reset(Math.round(c.s));}
  if(T-lt>6){if(c.s-last<3){resets++;c.reset(Math.min(t.N-1,Math.round(c.s)+5));}last=c.s;lt=T;}c.ev.length=0;if(!isFinite(c.p[0])){console.log('NaN',T);break;}}
 console.log(S.id.padEnd(12),cn.padEnd(6),'gen',tg.toFixed(0)+'ms','est',t.est.toFixed(1),'bot',T.toFixed(1),'snitt',(t.length/T*3.6).toFixed(0),'maks',(mx*3.6).toFixed(0),'utenfor',off.toFixed(1),'luft',air.toFixed(1),'β',mb.toFixed(2),'reset',resets,'svinger',t.notes.filter(n=>!n.jump).length,'hopp',t.notes.filter(n=>n.jump).length,t.nx+'x'+t.nz);}
