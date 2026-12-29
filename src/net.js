// Rom for flerspiller: verten er navet, gjestene kobler seg rett til verten (WebRTC via PeerJS).
import {Peer} from 'peerjs';
const PRE='grusfeber-r1-',AB='ABCDEFGHJKLMNPRSTUVWXYZ';export const MAX=6;
export const clean=s=>String(s??'').replace(/[^\p{L}\p{N} _.\-!]/gu,'').trim().slice(0,12);
export const newCode=()=>Array.from({length:4},()=>AB[Math.floor(Math.random()*AB.length)]).join('');
export class Net{
  constructor(cb){this.cb=cb;this.con=new Map();this.me=0;this.dead=false;this.next=1;this.rtt=new Map();
    this.vis=()=>{if(!document.hidden)this.wake();};document.addEventListener('visibilitychange',this.vis);
    this.tick=setInterval(()=>this.beat(),1000);}
  wake(){const p=this.peer;if(!this.dead&&p&&!p.destroyed&&p.disconnected){try{p.reconnect();}catch(e){}}}
  open(id){const p=this.peer=id?new Peer(id):new Peer();p.on('disconnected',()=>setTimeout(()=>this.wake(),1500));return p;}
  again(f,ms){clearTimeout(this.rt);this.rt=setTimeout(()=>{if(!this.dead)f();},ms);}
  host(code){this.isHost=true;this.code=code;const p=this.open(PRE+code);
    p.on('open',()=>this.cb.open?.());
    p.on('error',e=>{if(this.dead)return;if(e.type=='unavailable-id'){if(this.was)this.again(()=>{p.destroy();this.host(this.code);},2500);else{p.destroy();this.host(newCode());}}else if(p.destroyed)this.again(()=>this.host(this.code),2500);else if(e.type!='peer-unavailable')this.cb.trouble?.(e.type);});
    p.on('open',()=>this.was=true);
    p.on('connection',c=>{const id=this.next++;c.on('open',()=>{if(this.con.size>=MAX-1){c.send({k:'full'});setTimeout(()=>c.close(),500);return;}c.seen=performance.now();this.con.set(id,c);c.send({k:'you',id});});
      c.on('data',m=>{if(!m||typeof m!='object'||!this.con.has(id))return;c.seen=performance.now();if(m.k=='po'){const r=performance.now()-m.t;if(r>=0&&r<5000)this.rtt.set(id,this.rtt.has(id)?this.rtt.get(id)*.7+r*.3:r);return;}m.f=id;
        if(m.k=='s'||m.k=='h'||m.k=='fin')for(const[j,d]of this.con)if(j!=id&&(m.k!='h'||m.to==j))this.raw(d,m);
        if(m.k!='h'||m.to===0)this.cb.msg(m);});
      const bye=()=>{if(this.con.get(id)===c){this.con.delete(id);this.rtt.delete(id);this.cb.left?.(id);}};c.on('close',bye);c.on('error',bye);c.bye=bye;});}
  join(code){this.isHost=false;this.code=code;this.t0=this.t0||performance.now();const p=this.open();
    const link=()=>{if(this.dead||this.up)return;const c=p.connect(PRE+code,{reliable:true,serialization:'json'});this.c=c;const w=setTimeout(()=>{if(!this.up&&!this.dead){c.close();retry();}},9000);
      c.on('open',()=>{clearTimeout(w);this.up=true;c.seen=performance.now();this.con.set(0,c);this.cb.open?.();});
      c.on('data',m=>{if(!m||typeof m!='object'||this.dead)return;c.seen=performance.now();if(m.k=='pi'){this.raw(c,{k:'po',t:m.t});return;}if(m.k=='you'){this.me=m.id;return;}if(m.f==null)m.f=0;this.cb.msg(m);});
      const bye=()=>{if(this.up&&this.con.get(0)===c){this.con.clear();this.cb.lost?.();}};c.on('close',bye);c.on('error',bye);c.bye=bye;};
    const retry=()=>{if(this.dead||this.up)return;if(performance.now()-this.t0>90000){this.cb.fail?.();return;}this.cb.wait?.();this.again(()=>{if(p.destroyed){this.join(code);return;}if(p.disconnected){this.wake();this.again(link,1500);return;}link();},2000);};
    p.on('open',link);p.on('error',e=>{if(!this.dead&&!this.up)retry();});}
  beat(){const n=performance.now();for(const[,c]of this.con){if(this.isHost)this.raw(c,{k:'pi',t:n});
      // borte lenge = regnes som ute; en skjult fane får litt slakk
      if(!document.hidden&&n-c.seen>30000&&n-(this.lastBeat||n)<3000)c.bye?.();}
    if(this.lastBeat&&n-this.lastBeat>3000)for(const[,c]of this.con)c.seen=n;this.lastBeat=n;}
  raw(c,m){if(c.open)try{c.send(m);}catch(e){}}
  send(m){for(const c of this.con.values())this.raw(c,m);}
  to(id,m){const c=this.con.get(id);if(c)this.raw(c,m);}
  close(){if(this.dead)return;this.dead=true;clearInterval(this.tick);clearTimeout(this.rt);document.removeEventListener('visibilitychange',this.vis);const p=this.peer;for(const c of this.con.values())try{c.close();}catch(e){}setTimeout(()=>p&&p.destroy(),200);}
}
