// Kjøres av GitHub: henter nye tider og oppdaterer liste.json. Bruk: node tools/samle.mjs <fil>
import fs from 'fs';import {merge,les,TOPIC} from '../src/liste.js';import {STAGES,daily} from '../src/stages.js';import {makeTrack} from '../src/track.js';
const f=process.argv[2];let D={e:{}};try{D=JSON.parse(fs.readFileSync(f,'utf8'));}catch(e){if(fs.existsSync(f))throw e;}
const nye=await les(TOPIC);
const est={},day=new Date(Date.now()-4*864e5).toISOString().slice(0,10).replace(/-/g,''),tom=new Date(Date.now()+2*864e5).toISOString().slice(0,10).replace(/-/g,'');
const min=e=>{if(e in est)return est[e];let S=STAGES.find(s=>s.id==e);const d=/^dag(\d{4})(\d\d)(\d\d)$/.exec(e);if(!S&&d&&e.slice(3)>=day&&e.slice(3)<=tom)S=daily(new Date(+d[1],d[2]-1,+d[3]));return est[e]=S&&S.id==e?makeTrack(S).est*.8:Infinity;};
let n=0;for(const[m,u]of nye)if(m&&m.t>min(m.e)&&merge(D.e,m,u))n++;
for(const e in D.e){if(e.startsWith('dag')&&e.slice(3)<day){delete D.e[e];continue;}D.e[e]=Object.fromEntries(Object.entries(D.e[e]).sort((a,b)=>a[1].t-b[1].t).slice(0,200));}
fs.writeFileSync(f,JSON.stringify(D));console.log(n,'nye av',nye.length);process.exit(0);
