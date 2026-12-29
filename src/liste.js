// Felles toppliste. Nye tider legges ut på en åpen MQTT-tjeneste (HiveMQ), og en GitHub-jobb samler dem i liste.json.
import {mqtt} from './mqtt.js';
export const TOPIC='grusfeber-k7q2m9',URL_='wss://broker.hivemq.com:8884/mqtt';const RAW='https://raw.githubusercontent.com/hei-netizen/grusfeber/toppliste/liste.json';
export const clean=s=>String(s??'').replace(/[^\p{L}\p{N} _.\-!]/gu,'').trim().slice(0,12);
export const okEntry=m=>m&&typeof m.e=='string'&&/^[a-z]{3,12}\d{0,8}$/.test(m.e)&&Number.isFinite(m.t)&&m.t>30&&m.t<1500&&typeof m.d=='string'&&/^[a-z0-9]{8,24}$/.test(m.d)&&clean(m.n).length>0;
// L: {etappe:{enhet:{n,t,c,u}}} – beste tid per enhet, nyeste navn
export function merge(L,m,u){if(!okEntry(m))return false;const E=L[m.e]||={},o=E[m.d],n=clean(m.n),c=String(m.c||'').slice(0,8);if(!o){E[m.d]={n,t:m.t,c,u};return true;}let r=false;if(m.t<o.t){o.t=m.t;o.c=c;r=true;}if(u>o.u&&n!=o.n){o.n=n;r=true;}if(r)o.u=Math.max(o.u,u);return r;}
export const les=async topic=>(await mqtt(URL_,{sub:topic+'/#'})).msgs.flatMap(([t,x])=>{try{const m=JSON.parse(x);return okEntry(m)&&t==`${topic}/${m.e}/${m.d}`?[[m,Math.min(+m.u||0,Date.now()/1000+3600)]]:[];}catch(e){return[];}});
export class Liste{
  constructor(ls,live,topic=TOPIC){this.ls=ls;this.live=live;this.topic=topic;this.L=ls.get('liste',{});this.id=ls.get('enhet',null);if(!/^[a-z0-9]{8,24}$/.test(this.id||'')){this.id=[...crypto.getRandomValues(new Uint8Array(12))].map(b=>(b%36).toString(36)).join('');ls.set('enhet',this.id);}}
  async hent(){const[a,b]=await Promise.all([fetch(RAW+'?'+Math.floor(Date.now()/6e4)).then(r=>r.ok?r.text():'').catch(()=>null),les(this.topic).catch(()=>null)]);
    let L=null;try{if(a)L=JSON.parse(a).e;}catch(e){}if(L||b){L=L&&typeof L=='object'?L:{};for(const[m,u]of b||[])merge(L,m,u);this.seen=structuredClone(L);this.L=L;this.ls.set('liste',L);}this.ok=!!(L||b);return this.ok;}
  // sender egne rekorder som mangler på listen, eller som ligger der med gammelt navn eller dårligere tid
  async send(navn,rek){if(!this.live||!navn)return;const pub=[],u=Math.floor(Date.now()/1000);for(const[e,p]of rek){const m={e,t:+(+p.t).toFixed(3),n:navn,c:p.c,d:this.id,u};if(!okEntry(m))continue;merge(this.L,m,u);const o=this.seen?.[e]?.[this.id];if(!o||o.t>m.t||o.n!=navn)pub.push([`${this.topic}/${e}/${this.id}`,JSON.stringify(m)]);}
    this.ls.set('liste',this.L);if(!pub.length)return;try{const r=await mqtt(URL_,{pub});for(const[t,x]of pub)if(r.sent.includes(t)){const m=JSON.parse(x);merge(this.seen||={},m,u);}}catch(_){}}
  top(e,min=0){return Object.entries(this.L[e]||{}).map(([d,o])=>({...o,d,n:clean(o.n)||'Fører'})).filter(o=>Number.isFinite(o.t)&&o.t>min).sort((a,b)=>a.t-b.t);}
}
