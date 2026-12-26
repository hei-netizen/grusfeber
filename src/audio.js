import {clamp,lerp,damp} from './util.js';
export class Audio{constructor(){this.on=true;this.voice=true;}
  start(){if(this.x){if(this.x.state!='running')this.x.resume();return;}const X=window.AudioContext||window.webkitAudioContext;if(!X)return;try{navigator.audioSession&&(navigator.audioSession.type='playback');}catch(e){}
    const x=this.x=new X();x.resume();this.master=x.createGain();const cp=x.createDynamicsCompressor();cp.threshold.value=-14;cp.ratio.value=5;const hp=x.createBiquadFilter();hp.type='highpass';hp.frequency.value=38;this.master.connect(hp);hp.connect(cp);cp.connect(x.destination);this.master.gain.value=this.on?.8:0;
    const sr=x.sampleRate,rnd=()=>Math.random()*2-1;
    this.noise=x.createBuffer(1,sr*2,sr);{const d=this.noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=rnd();}
    // motor: eksospulser med resonans, spilt av i takt med turtallet
    const eng=(ras,seed)=>{const f=60,cyc=16,n=Math.round(sr/f*cyc),b=x.createBuffer(1,n,sr),d=b.getChannelData(0);for(let c=0;c<cyc;c++){const a=1+[0,.16,-.1,.08][c%4]+Math.sin(c*seed)*.06,o=Math.round(c*sr/f+[0,.0005,-.0003,.0004][c%4]*sr);for(let i=0;i<sr*.075;i++){const t=i/sr,k=((o+i)%n+n)%n;let v=Math.exp(-t*62)*Math.sin(6.283*92*t)*1.1+Math.exp(-t*85)*Math.sin(6.283*(188+ras*26)*t)*.75+Math.exp(-t*130)*Math.sin(6.283*410*t)*.4*ras+Math.exp(-t*210)*Math.sin(6.283*930*t)*.26*ras+Math.exp(-t*170)*rnd()*.2*ras;d[k]+=v*a;}}let m=0;for(const v of d)m=Math.max(m,Math.abs(v));for(let i=0;i<n;i++)d[i]=Math.tanh(d[i]/m*(1.2+ras*1.4));return b;};
    const loop=(b,g,node)=>{const s=x.createBufferSource();s.buffer=b;s.loop=true;const v=x.createGain();v.gain.value=g;s.connect(node||v);if(node)node.connect(v);v.connect(this.master);s.start();return{s,v,node};};
    const f=(t,fr,q=1)=>{const n=x.createBiquadFilter();n.type=t;n.frequency.value=fr;n.Q.value=q;return n;};
    this.eOn=loop(eng(1,1.7),0,f('lowpass',2400,.6));this.eOff=loop(eng(.25,2.9),0,f('lowpass',900,.6));
    this.grus=loop(this.noise,0,f('bandpass',900,.55));this.vind=loop(this.noise,0,f('lowpass',420,.4));this.skr=loop(this.noise,0,f('bandpass',2300,.8));
    const w=x.createOscillator();w.type='sine';const wg=x.createGain();wg.gain.value=0;w.connect(wg);wg.connect(this.master);w.start();this.tur={o:w,g:wg};this.boost=0;}
  set(on){this.on=on;if(this.x)this.master.gain.setTargetAtTime(on?.8:0,this.x.currentTime,.05);}
  frame(c,thr,dt,mute){const x=this.x;if(!x)return;const T=x.currentTime,s=(p,v,k=.04)=>p.setTargetAtTime(v,T,k);const m=mute?0:1,rp=c.rpm,fr=rp/60*2/60;s(this.eOn.s.playbackRate,fr,.02);s(this.eOff.s.playbackRate,fr,.02);const u=(rp-1000)/6500;s(this.eOn.v.gain,m*(thr>.1?.2+.2*u:.05));s(this.eOff.v.gain,m*(thr>.1?.1:.2+.08*u));s(this.eOn.node.frequency,900+u*3600+thr*900);s(this.eOff.node.frequency,420+u*1100);
    const sp=c.speed,on=c.wh.some(w=>w.on),sl=Math.max(...c.wh.map(w=>w.slip)),off=Math.max(...c.wh.map(w=>w.sf||0));s(this.grus.v.gain,m*(on?clamp(sp/38,0,1)*.2:0));s(this.grus.node.frequency,480+sp*24-off*260);s(this.skr.v.gain,m*(on?sl*clamp(sp/14,0,1)*.13:0));s(this.vind.v.gain,m*clamp(sp/52,0,1)**2*.2);
    this.boost=damp(this.boost,thr*clamp(u*1.6-.2,0,1),thr>.1?2.4:9,dt);s(this.tur.g.gain,m*this.boost*.016);s(this.tur.o.frequency,2600+this.boost*5200);}
  burst(t,fr,q,g,l,sweep=0,wet=0){const x=this.x;if(!x)return;const s=x.createBufferSource();s.buffer=this.noise;const f=x.createBiquadFilter();f.type=t;f.frequency.setValueAtTime(fr,x.currentTime);if(sweep)f.frequency.exponentialRampToValueAtTime(sweep,x.currentTime+l);f.Q.value=q;const v=x.createGain();v.gain.setValueAtTime(g,x.currentTime);v.gain.exponentialRampToValueAtTime(.001,x.currentTime+l);s.connect(f);f.connect(v);v.connect(this.master);s.start(0,Math.random()*1.4);s.stop(x.currentTime+l);}
  tone(fr,l,g=.15,type='triangle',to){const x=this.x;if(!x)return;const o=x.createOscillator(),v=x.createGain();o.type=type;o.frequency.setValueAtTime(fr,x.currentTime);if(to)o.frequency.exponentialRampToValueAtTime(to,x.currentTime+l);v.gain.setValueAtTime(g,x.currentTime);v.gain.exponentialRampToValueAtTime(.001,x.currentTime+l);o.connect(v);v.connect(this.master);o.start();o.stop(x.currentTime+l);}
  back(){this.burst('lowpass',1500,1,.75,.13,220);this.tone(140,.1,.4,'square',45);if(Math.random()<.5)setTimeout(()=>this.burst('lowpass',1900,1,.5,.09,300),70+Math.random()*60);}
  blow(){if(this.boost>.35){this.burst('bandpass',3800,1.4,.2*this.boost,.26,1300);}}
  thud(a){this.burst('lowpass',320,.7,.7*a+.12,.2,70);this.tone(75,.18,.45*a,'sine',34);}
  crash(a){this.thud(a);this.burst('bandpass',1700,.6,.5*a,.3,400);this.burst('highpass',3500,.6,.25*a,.18);}
  beep(hi){this.tone(hi?1040:520,hi?.55:.2,.22,'square');}
  gate(good){this.tone(880,.12,.13);setTimeout(()=>this.tone(good?1320:660,.22,.13),90);}
  say(t){if(!this.voice||!this.on||!window.speechSynthesis)return;const S=speechSynthesis;if(this.v===undefined||!this.v){const v=S.getVoices();this.v=v.find(a=>/^(nb|no|nn)/i.test(a.lang))||null;}if(!this.v)return;const u=new SpeechSynthesisUtterance(t);u.voice=this.v;u.lang=this.v.lang;u.rate=1.28;u.volume=1;if(S.pending)S.cancel();S.speak(u);}
}
