// Liten MQTT 3.1.1-klient over WebSocket: legger ut lagrede (retained) meldinger og leser dem tilbake.
const te=new TextEncoder(),td=new TextDecoder();const str=s=>{const b=te.encode(s);return[b.length>>8,b.length&255,...b];};
const pk=(h,b)=>{const l=[];let n=b.length;do{let d=n%128;n=Math.floor(n/128);l.push(n?d|128:d);}while(n);return new Uint8Array([h,...l,...b]);};
// pub: [[emne,tekst]] · sub: emnefilter eller null. Gir {sent:[emner som er bekreftet], msgs:[[emne,tekst]]}
export function mqtt(url,{pub=[],sub=null,quiet=700,ms=9000}){return new Promise((res,rej)=>{let ws,buf=new Uint8Array(0),q,done=false,subOk=!sub;const sent=[],msgs=[],left=new Map();
  const end=e=>{if(done)return;done=true;clearTimeout(to);clearTimeout(q);try{ws.send(pk(0xe0,[]));ws.close();}catch(_){}e&&!sent.length&&!subOk?rej(e):res({sent,msgs,ok:subOk});};const to=setTimeout(()=>end(new Error('tidsavbrudd')),ms);
  const calm=()=>{clearTimeout(q);if(subOk&&!left.size)q=setTimeout(()=>end(),sub?quiet:0);};
  try{ws=new WebSocket(url,'mqtt');}catch(e){end(e);return;}ws.binaryType='arraybuffer';ws.onerror=()=>end(new Error('ingen kontakt'));ws.onclose=()=>end(new Error('lukket'));
  ws.onopen=()=>ws.send(pk(0x10,[...str('MQTT'),4,2,0,30,...str('gf'+Math.random().toString(36).slice(2,14))]));
  ws.onmessage=e=>{const a=new Uint8Array(e.data),c=new Uint8Array(buf.length+a.length);c.set(buf);c.set(a,buf.length);buf=c;
    for(;;){if(buf.length<2)return;let n=0,k=1,m=1,b;do{if(k>=buf.length)return;b=buf[k++];n+=(b&127)*m;m*=128;}while(b&128&&k<5);if(buf.length<k+n)return;const h=buf[0],p=buf.slice(k,k+n);buf=buf.slice(k+n);const t=h>>4;
      if(t==2){if(p[1]){end(new Error('avvist'));return;}let i=1;for(const[tp,tx]of pub){left.set(++i,tp);ws.send(pk(0x33,[...str(tp),i>>8,i&255,...te.encode(tx)]));}if(sub)ws.send(pk(0x82,[0,1,...str(sub),0]));calm();}
      else if(t==4){const i=p[0]<<8|p[1];if(left.has(i)){sent.push(left.get(i));left.delete(i);}calm();}
      else if(t==9){subOk=p[2]!=0x80;if(!subOk){end(new Error('avvist'));return;}calm();}
      else if(t==3){const l=p[0]<<8|p[1],o=2+l+((h>>1&3)?2:0);msgs.push([td.decode(p.slice(2,2+l)),td.decode(p.slice(o))]);calm();}}};});}
