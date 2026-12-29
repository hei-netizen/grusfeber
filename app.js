var W0=Object.create;var Kh=Object.defineProperty;var X0=Object.getOwnPropertyDescriptor;var q0=Object.getOwnPropertyNames;var Y0=Object.getPrototypeOf,$0=Object.prototype.hasOwnProperty;var J0=i=>{throw TypeError(i)};var Z0=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},Ya=(i,e)=>{for(var t in e)Kh(i,t,{get:e[t],enumerable:!0})},K0=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of q0(e))!$0.call(i,s)&&s!==t&&Kh(i,s,{get:()=>e[s],enumerable:!(n=X0(e,s))||n.enumerable});return i};var up=(i,e,t)=>(t=i!=null?W0(Y0(i)):{},K0(e||!i||!i.__esModule?Kh(t,"default",{value:i,enumerable:!0}):t,i));var uo=(i,e,t)=>e.has(i)?J0("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(i):e.set(i,t);var _d=Z0((ZE,xd)=>{"use strict";var _e={};_e.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)};_e.localCName=_e.generateIdentifier();_e.splitLines=function(i){return i.trim().split(`
`).map(e=>e.trim())};_e.splitSections=function(i){return i.split(`
m=`).map((t,n)=>(n>0?"m="+t:t).trim()+`\r
`)};_e.getDescription=function(i){let e=_e.splitSections(i);return e&&e[0]};_e.getMediaSections=function(i){let e=_e.splitSections(i);return e.shift(),e};_e.matchPrefix=function(i,e){return _e.splitLines(i).filter(t=>t.indexOf(e)===0)};_e.parseCandidate=function(i){let e;i.indexOf("a=candidate:")===0?e=i.substring(12).split(" "):e=i.substring(10).split(" ");let t={foundation:e[0],component:{1:"rtp",2:"rtcp"}[e[1]]||e[1],protocol:e[2].toLowerCase(),priority:parseInt(e[3],10),ip:e[4],address:e[4],port:parseInt(e[5],10),type:e[7]};for(let n=8;n<e.length;n+=2)switch(e[n]){case"raddr":t.relatedAddress=e[n+1];break;case"rport":t.relatedPort=parseInt(e[n+1],10);break;case"tcptype":t.tcpType=e[n+1];break;case"ufrag":t.ufrag=e[n+1],t.usernameFragment=e[n+1];break;default:t[e[n]]===void 0&&(t[e[n]]=e[n+1]);break}return t};_e.writeCandidate=function(i){let e=[];e.push(i.foundation);let t=i.component;t==="rtp"?e.push(1):t==="rtcp"?e.push(2):e.push(t),e.push(i.protocol.toUpperCase()),e.push(i.priority),e.push(i.address||i.ip),e.push(i.port);let n=i.type;return e.push("typ"),e.push(n),n!=="host"&&i.relatedAddress&&i.relatedPort!==void 0&&(e.push("raddr"),e.push(i.relatedAddress),e.push("rport"),e.push(i.relatedPort)),i.tcpType&&i.protocol.toLowerCase()==="tcp"&&(e.push("tcptype"),e.push(i.tcpType)),(i.usernameFragment||i.ufrag)&&(e.push("ufrag"),e.push(i.usernameFragment||i.ufrag)),"candidate:"+e.join(" ")};_e.parseIceOptions=function(i){return i.substring(14).split(" ")};_e.parseRtpMap=function(i){let e=i.substring(9).split(" "),t={payloadType:parseInt(e.shift(),10)};return e=e[0].split("/"),t.name=e[0],t.clockRate=parseInt(e[1],10),t.channels=e.length===3?parseInt(e[2],10):1,t.numChannels=t.channels,t};_e.writeRtpMap=function(i){let e=i.payloadType;i.preferredPayloadType!==void 0&&(e=i.preferredPayloadType);let t=i.channels||i.numChannels||1;return"a=rtpmap:"+e+" "+i.name+"/"+i.clockRate+(t!==1?"/"+t:"")+`\r
`};_e.parseExtmap=function(i){let e=i.substring(9).split(" ");return{id:parseInt(e[0],10),direction:e[0].indexOf("/")>0?e[0].split("/")[1]:"sendrecv",uri:e[1],attributes:e.slice(2).join(" ")}};_e.writeExtmap=function(i){return"a=extmap:"+(i.id||i.preferredId)+(i.direction&&i.direction!=="sendrecv"?"/"+i.direction:"")+" "+i.uri+(i.attributes?" "+i.attributes:"")+`\r
`};_e.parseFmtp=function(i){let e={},t=i.substring(i.indexOf(" ")+1).split(";");for(let n=0;n<t.length;n++){let[s,...r]=t[n].trim().split("=");e[s.trim()]=r.length?r.join("="):void 0}return e};_e.writeFmtp=function(i){let e="",t=i.payloadType;if(i.preferredPayloadType!==void 0&&(t=i.preferredPayloadType),i.parameters&&Object.keys(i.parameters).length){let n=[];Object.keys(i.parameters).forEach(s=>{i.parameters[s]!==void 0?n.push(s+"="+i.parameters[s]):n.push(s)}),e+="a=fmtp:"+t+" "+n.join(";")+`\r
`}return e};_e.parseRtcpFb=function(i){let e=i.substring(i.indexOf(" ")+1).split(" ");return{type:e.shift(),parameter:e.join(" ")}};_e.writeRtcpFb=function(i){let e="",t=i.payloadType;return i.preferredPayloadType!==void 0&&(t=i.preferredPayloadType),i.rtcpFeedback&&i.rtcpFeedback.length&&i.rtcpFeedback.forEach(n=>{e+="a=rtcp-fb:"+t+" "+n.type+(n.parameter&&n.parameter.length?" "+n.parameter:"")+`\r
`}),e};_e.parseSsrcMedia=function(i){let e=i.indexOf(" "),t={ssrc:parseInt(i.substring(7,e),10)},n=i.indexOf(":",e);return n>-1?(t.attribute=i.substring(e+1,n),t.value=i.substring(n+1)):t.attribute=i.substring(e+1),t};_e.parseSsrcGroup=function(i){let e=i.substring(13).split(" ");return{semantics:e.shift(),ssrcs:e.map(t=>parseInt(t,10))}};_e.getMid=function(i){let e=_e.matchPrefix(i,"a=mid:")[0];if(e)return e.substring(6)};_e.parseFingerprint=function(i){let e=i.substring(14).split(" ");return{algorithm:e[0].toLowerCase(),value:e[1].toUpperCase()}};_e.getDtlsParameters=function(i,e){return{role:"auto",fingerprints:_e.matchPrefix(i+e,"a=fingerprint:").map(_e.parseFingerprint)}};_e.writeDtlsParameters=function(i,e){let t="a=setup:"+e+`\r
`;return i.fingerprints.forEach(n=>{t+="a=fingerprint:"+n.algorithm+" "+n.value+`\r
`}),t};_e.parseCryptoLine=function(i){let e=i.substring(9).split(" ");return{tag:parseInt(e[0],10),cryptoSuite:e[1],keyParams:e[2],sessionParams:e.slice(3)}};_e.writeCryptoLine=function(i){return"a=crypto:"+i.tag+" "+i.cryptoSuite+" "+(typeof i.keyParams=="object"?_e.writeCryptoKeyParams(i.keyParams):i.keyParams)+(i.sessionParams?" "+i.sessionParams.join(" "):"")+`\r
`};_e.parseCryptoKeyParams=function(i){if(i.indexOf("inline:")!==0)return null;let e=i.substring(7).split("|");return{keyMethod:"inline",keySalt:e[0],lifeTime:e[1],mkiValue:e[2]?e[2].split(":")[0]:void 0,mkiLength:e[2]?e[2].split(":")[1]:void 0}};_e.writeCryptoKeyParams=function(i){return i.keyMethod+":"+i.keySalt+(i.lifeTime?"|"+i.lifeTime:"")+(i.mkiValue&&i.mkiLength?"|"+i.mkiValue+":"+i.mkiLength:"")};_e.getCryptoParameters=function(i,e){return _e.matchPrefix(i+e,"a=crypto:").map(_e.parseCryptoLine)};_e.getIceParameters=function(i,e){let t=_e.matchPrefix(i+e,"a=ice-ufrag:")[0],n=_e.matchPrefix(i+e,"a=ice-pwd:")[0];return t&&n?{usernameFragment:t.substring(12),password:n.substring(10)}:null};_e.writeIceParameters=function(i){let e="a=ice-ufrag:"+i.usernameFragment+`\r
a=ice-pwd:`+i.password+`\r
`;return i.iceLite&&(e+=`a=ice-lite\r
`),e};_e.parseRtpParameters=function(i){let e={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},n=_e.splitLines(i)[0].split(" ");e.profile=n[2];for(let r=3;r<n.length;r++){let o=n[r],a=_e.matchPrefix(i,"a=rtpmap:"+o+" ")[0];if(a){let c=_e.parseRtpMap(a),l=_e.matchPrefix(i,"a=fmtp:"+o+" ");switch(c.parameters=l.length?_e.parseFmtp(l[0]):{},c.rtcpFeedback=_e.matchPrefix(i,"a=rtcp-fb:"+o+" ").map(_e.parseRtcpFb),e.codecs.push(c),c.name.toUpperCase()){case"RED":case"ULPFEC":e.fecMechanisms.push(c.name.toUpperCase());break;default:break}}}_e.matchPrefix(i,"a=extmap:").forEach(r=>{e.headerExtensions.push(_e.parseExtmap(r))});let s=_e.matchPrefix(i,"a=rtcp-fb:* ").map(_e.parseRtcpFb);return e.codecs.forEach(r=>{s.forEach(o=>{r.rtcpFeedback.find(c=>c.type===o.type&&c.parameter===o.parameter)||r.rtcpFeedback.push(o)})}),e};_e.writeRtpDescription=function(i,e){let t="";t+="m="+i+" ",t+=e.codecs.length>0?"9":"0",t+=" "+(e.profile||"UDP/TLS/RTP/SAVPF")+" ",t+=e.codecs.map(s=>s.preferredPayloadType!==void 0?s.preferredPayloadType:s.payloadType).join(" ")+`\r
`,t+=`c=IN IP4 0.0.0.0\r
`,t+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,e.codecs.forEach(s=>{t+=_e.writeRtpMap(s),t+=_e.writeFmtp(s),t+=_e.writeRtcpFb(s)});let n=0;return e.codecs.forEach(s=>{s.maxptime>n&&(n=s.maxptime)}),n>0&&(t+="a=maxptime:"+n+`\r
`),e.headerExtensions&&e.headerExtensions.forEach(s=>{t+=_e.writeExtmap(s)}),t};_e.parseRtpEncodingParameters=function(i){let e=[],t=_e.parseRtpParameters(i),n=t.fecMechanisms.indexOf("RED")!==-1,s=t.fecMechanisms.indexOf("ULPFEC")!==-1,r=_e.matchPrefix(i,"a=ssrc:").map(h=>_e.parseSsrcMedia(h)).filter(h=>h.attribute==="cname"),o=r.length>0&&r[0].ssrc,a,c=_e.matchPrefix(i,"a=ssrc-group:FID").map(h=>h.substring(17).split(" ").map(f=>parseInt(f,10)));c.length>0&&c[0].length>1&&c[0][0]===o&&(a=c[0][1]),t.codecs.forEach(h=>{if(h.name.toUpperCase()==="RTX"&&h.parameters.apt){let u={ssrc:o,codecPayloadType:parseInt(h.parameters.apt,10)};o&&a&&(u.rtx={ssrc:a}),e.push(u),n&&(u=JSON.parse(JSON.stringify(u)),u.fec={ssrc:o,mechanism:s?"red+ulpfec":"red"},e.push(u))}}),e.length===0&&o&&e.push({ssrc:o});let l=_e.matchPrefix(i,"b=");return l.length&&(l[0].indexOf("b=TIAS:")===0?l=parseInt(l[0].substring(7),10):l[0].indexOf("b=AS:")===0?l=parseInt(l[0].substring(5),10)*1e3*.95-2e3*8:l=void 0,e.forEach(h=>{h.maxBitrate=l})),e};_e.parseRtcpParameters=function(i){let e={},t=_e.matchPrefix(i,"a=ssrc:").map(r=>_e.parseSsrcMedia(r)).filter(r=>r.attribute==="cname")[0];t&&(e.cname=t.value,e.ssrc=t.ssrc);let n=_e.matchPrefix(i,"a=rtcp-rsize");e.reducedSize=n.length>0,e.compound=n.length===0;let s=_e.matchPrefix(i,"a=rtcp-mux");return e.mux=s.length>0,e};_e.writeRtcpParameters=function(i){let e="";return i.reducedSize&&(e+=`a=rtcp-rsize\r
`),i.mux&&(e+=`a=rtcp-mux\r
`),i.ssrc!==void 0&&i.cname&&(e+="a=ssrc:"+i.ssrc+" cname:"+i.cname+`\r
`),e};_e.parseMsid=function(i){let e,t=_e.matchPrefix(i,"a=msid:");if(t.length===1)return e=t[0].substring(7).split(" "),{stream:e[0],track:e[1]};let n=_e.matchPrefix(i,"a=ssrc:").map(s=>_e.parseSsrcMedia(s)).filter(s=>s.attribute==="msid");if(n.length>0)return e=n[0].value.split(" "),{stream:e[0],track:e[1]}};_e.parseSctpDescription=function(i){let e=_e.parseMLine(i),t=_e.matchPrefix(i,"a=max-message-size:"),n;t.length>0&&(n=parseInt(t[0].substring(19),10)),isNaN(n)&&(n=65536);let s=_e.matchPrefix(i,"a=sctp-port:");if(s.length>0)return{port:parseInt(s[0].substring(12),10),protocol:e.fmt,maxMessageSize:n};let r=_e.matchPrefix(i,"a=sctpmap:");if(r.length>0){let o=r[0].substring(10).split(" ");return{port:parseInt(o[0],10),protocol:o[1],maxMessageSize:n}}};_e.writeSctpDescription=function(i,e){let t=[];return i.protocol!=="DTLS/SCTP"?t=["m="+i.kind+" 9 "+i.protocol+" "+e.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+e.port+`\r
`]:t=["m="+i.kind+" 9 "+i.protocol+" "+e.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+e.port+" "+e.protocol+` 65535\r
`],e.maxMessageSize!==void 0&&t.push("a=max-message-size:"+e.maxMessageSize+`\r
`),t.join("")};_e.generateSessionId=function(){return Math.random().toString().substr(2,22)};_e.writeSessionBoilerplate=function(i,e,t){let n,s=e!==void 0?e:2;return i?n=i:n=_e.generateSessionId(),`v=0\r
o=`+(t||"thisisadapterortc")+" "+n+" "+s+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`};_e.getDirection=function(i,e){let t=_e.splitLines(i);for(let n=0;n<t.length;n++)switch(t[n]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return t[n].substring(2);default:}return e?_e.getDirection(e):"sendrecv"};_e.getKind=function(i){return _e.splitLines(i)[0].split(" ")[0].substring(2)};_e.isRejected=function(i){return i.split(" ",2)[1]==="0"};_e.parseMLine=function(i){let t=_e.splitLines(i)[0].substring(2).split(" ");return{kind:t[0],port:parseInt(t[1],10),protocol:t[2],fmt:t.slice(3).join(" ")}};_e.parseOLine=function(i){let t=_e.matchPrefix(i,"o=")[0].substring(2).split(" ");return{username:t[0],sessionId:t[1],sessionVersion:parseInt(t[2],10),netType:t[3],addressType:t[4],address:t[5]}};_e.isValidSDP=function(i){if(typeof i!="string"||i.length===0)return!1;let e=_e.splitLines(i);for(let t=0;t<e.length;t++)if(e[t].length<2||e[t].charAt(1)!=="=")return!1;return!0};typeof xd=="object"&&(xd.exports=_e)});var Jp=0,Ou=1,Zp=2;var Ys=1,Kp=2,zr=3,ys=0,nn=1,un=2,$s=0,Gr=1,Bu=2,ku=3,zu=4,jp=5;var Js=100,Qp=101,em=102,tm=103,nm=104,im=200,sm=201,rm=202,om=203,Gu=204,Vu=205,am=206,cm=207,lm=208,hm=209,um=210,fm=211,dm=212,pm=213,mm=214,Ec=0,Ac=1,Cc=2,Pr=3,Rc=4,Pc=5,Ic=6,Lc=7,al=0,gm=1,xm=2,ti=0,Hu=1,Wu=2,Xu=3,qu=4,Yu=5,$u=6,Ju=7;var Zu=300,ts=301,Ms=302,sa=303,ra=304,Ir=1e3,wi=1001,Dc=1002,qt=1003,cl=1004;var Ku=1005;var xn=1006,_m=1007;var ns=1008;var On=1009,ju=1010,Qu=1011,Vr=1012,ll=1013,pi=1014,Xn=1015,Bn=1016,hl=1017,ul=1018,Zs=1020,ef=35902,tf=35899,nf=1021,sf=1022,mi=1023,Ai=1026,Di=1027,fl=1028,dl=1029,Ss=1030,pl=1031;var ml=1033,oa=33776,aa=33777,ca=33778,la=33779,gl=35840,xl=35841,_l=35842,vl=35843,yl=36196,Ml=37492,Sl=37496,bl=37488,Tl=37489,ha=37490,wl=37491,El=37808,Al=37809,Cl=37810,Rl=37811,Pl=37812,Il=37813,Ll=37814,Dl=37815,Nl=37816,Ul=37817,Fl=37818,Ol=37819,Bl=37820,kl=37821,zl=36492,Gl=36494,Vl=36495,Hl=36283,Wl=36284,ua=36285,Xl=36286;var To=2300,Nc=2301,Tc=2302,bu=2303,Tu=2400,wu=2401,Eu=2402;var vm=3200;var fa=0,ym=1,is="",hn="srgb",wo="srgb-linear",Eo="linear",Pt="srgb";var wc=7680;var Mm=519,Sm=512,bm=513,Tm=514,rf=515,wm=516,Em=517,of=518,af=519,Am=35044,Ks=35048;var cf="300 es",Qn=2e3,Lr=2001;function j0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Q0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Q0.Float16Array=Float16Array);function ex(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ao(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Cm(){let i=Ao("canvas");return i.style.display="block",i}var fp={},Dr=null;function lf(...i){let e="THREE."+i.shift();Dr?Dr("log",e,...i):console.log(e,...i)}function Rm(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ct(...i){i=Rm(i);let e="THREE."+i.shift();if(Dr)Dr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function at(...i){i=Rm(i);let e="THREE."+i.shift();if(Dr)Dr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ei(...i){let e=i.join(" ");e in fp||(fp[e]=!0,ct(...i))}function Pm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Im={[Ec]:Ec,[Cc]:Ic,[Rc]:Rc,[Pr]:Pc,[Ac]:Ac,[Ic]:Cc,[Lc]:Lc,[Pc]:Pr},Ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],dp=1234567,yo=Math.PI/180,zs=180/Math.PI;function js(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]+"-"+Sn[e&255]+Sn[e>>8&255]+"-"+Sn[e>>16&15|64]+Sn[e>>24&255]+"-"+Sn[t&63|128]+Sn[t>>8&255]+"-"+Sn[t>>16&255]+Sn[t>>24&255]+Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]).toLowerCase()}function xt(i,e,t){return Math.max(e,Math.min(t,i))}function hf(i,e){return(i%e+e)%e}function tx(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function nx(i,e,t){return i!==e?(t-i)/(e-i):0}function Mo(i,e,t){return(1-t)*i+t*e}function ix(i,e,t,n){return Mo(i,e,1-Math.exp(-t*n))}function sx(i,e=1){return e-Math.abs(hf(i,e*2)-e)}function rx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function ox(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function ax(i,e){return i+Math.floor(Math.random()*(e-i+1))}function cx(i,e){return i+Math.random()*(e-i)}function lx(i){return i*(.5-Math.random())}function hx(i){i!==void 0&&(dp=i);let e=dp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ux(i){return i*yo}function fx(i){return i*zs}function dx(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function px(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function da(i){return Math.pow(2,Math.floor(Math.log2(i)))}function mx(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*p,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*p,a*l);break;case"ZYZ":i.set(c*p,c*d,a*h,a*l);break;default:ct("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function uf(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Lm(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=uf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Dm(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=uf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ql={DEG2RAD:yo,RAD2DEG:zs,generateUUID:js,clamp:xt,euclideanModulo:hf,mapLinear:tx,inverseLerp:nx,lerp:Mo,damp:ix,pingpong:sx,smoothstep:rx,smootherstep:ox,randInt:ax,randFloat:cx,randFloatSpread:lx,seededRandom:hx,degToRad:ux,radToDeg:fx,isPowerOfTwo:dx,ceilPowerOfTwo:px,floorPowerOfTwo:da,setQuaternionFromProperEuler:mx,normalize:Dm,denormalize:Lm},xf=class xf{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};xf.prototype.isVector2=!0;var ve=xf,Jt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],_=r[o+3];if(u!==_||c!==f||l!==d||h!==p){let m=c*f+l*d+h*p+u*_;m<0&&(f=-f,d=-d,p=-p,_=-_,m=-m);let x=1-a;if(m<.9995){let y=Math.acos(m),w=Math.sin(y);x=Math.sin(x*y)/w,a=Math.sin(a*y)/w,c=c*x+f*a,l=l*x+d*a,h=h*x+p*a,u=u*x+_*a}else{c=c*x+f*a,l=l*x+d*a,h=h*x+p*a,u=u*x+_*a;let y=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=y,l*=y,h*=y,u*=y}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+h*u+c*d-l*f,e[t+1]=c*p+h*f+l*u-a*d,e[t+2]=l*p+h*d+a*f-c*u,e[t+3]=h*p-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"YZX":this._x=f*h*u+l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u-f*d*p;break;case"XZY":this._x=f*h*u-l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u+f*d*p;break;default:ct("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},_f=class _f{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return jh.copy(this).projectOnVector(e),this.sub(jh)}reflect(e){return this.sub(jh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};_f.prototype.isVector3=!0;var B=_f,jh=new B,pp=new Jt,vf=class vf{constructor(e,t,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],_=s[0],m=s[3],x=s[6],y=s[1],w=s[4],M=s[7],C=s[2],b=s[5],g=s[8];return r[0]=o*_+a*y+c*C,r[3]=o*m+a*w+c*b,r[6]=o*x+a*M+c*g,r[1]=l*_+h*y+u*C,r[4]=l*m+h*w+u*b,r[7]=l*x+h*M+u*g,r[2]=f*_+d*y+p*C,r[5]=f*m+d*w+p*b,r[8]=f*x+d*M+p*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,p=t*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=u*_,e[1]=(s*l-h*n)*_,e[2]=(a*n-s*o)*_,e[3]=f*_,e[4]=(h*t-s*c)*_,e[5]=(s*r-a*t)*_,e[6]=d*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return Ei("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Qh.makeScale(e,t)),this}rotate(e){return Ei("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Qh.makeRotation(-e)),this}translate(e,t){return Ei("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Qh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};vf.prototype.isMatrix3=!0;var ft=vf,Qh=new ft,mp=new ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gp=new ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gx(){let i={enabled:!0,workingColorSpace:wo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Pt&&(s.r=Zi(s.r),s.g=Zi(s.g),s.b=Zi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Pt&&(s.r=Rr(s.r),s.g=Rr(s.g),s.b=Rr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===is?Eo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[wo]:{primaries:e,whitePoint:n,transfer:Eo,toXYZ:mp,fromXYZ:gp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:e,whitePoint:n,transfer:Pt,toXYZ:mp,fromXYZ:gp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),i}var bt=gx();function Zi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Rr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var mr,Uc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{mr===void 0&&(mr=Ao("canvas")),mr.width=e.width,mr.height=e.height;let s=mr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=mr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ao("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Zi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Zi(t[n]/255)*255):t[n]=Zi(t[n]);return{data:t,width:e.width,height:e.height}}else return ct("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},xx=0,Nr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xx++}),this.uuid=js(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(eu(s[o].image)):r.push(eu(s[o]))}else r=eu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function eu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Uc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ct("Texture: Unable to serialize Texture."),{})}var _x=0,tu=new B,Ln=class i extends Ci{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=wi,s=wi,r=xn,o=ns,a=mi,c=On,l=i.DEFAULT_ANISOTROPY,h=is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_x++}),this.uuid=js(),this.name="",this.source=new Nr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ft,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(tu).x}get height(){return this.source.getSize(tu).y}get depth(){return this.source.getSize(tu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ct(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ct(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Zu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ir:e.x=e.x-Math.floor(e.x);break;case wi:e.x=e.x<0?0:1;break;case Dc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ir:e.y=e.y-Math.floor(e.y);break;case wi:e.y=e.y<0?0:1;break;case Dc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ln.DEFAULT_IMAGE=null;Ln.DEFAULT_MAPPING=Zu;Ln.DEFAULT_ANISOTROPY=1;var yf=class yf{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=xt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],p=c[9],_=c[2],m=c[6],x=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(p+m)<.1&&Math.abs(l+d+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(l+1)/2,M=(d+1)/2,C=(x+1)/2,b=(h+f)/4,g=(u+_)/4,v=(p+m)/4;return w>M&&w>C?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=b/n,r=g/n):M>C?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=b/s,r=v/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=g/r,s=v/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-p)*(m-p)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(u-_)/y,this.z=(f-h)/y,this.w=Math.acos((l+d+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this.w=xt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this.w=xt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};yf.prototype.isVector4=!0;var Bt=yf,Fc=class extends Ci{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Bt(0,0,e,t),this.scissorTest=!1,this.viewport=new Bt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ln({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:xn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=e,c.height=t,c.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Nr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends Fc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Co=class extends Ln{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=qt,this.minFilter=qt,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Oc=class extends Ln{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=qt,this.minFilter=qt,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ol=class ol{constructor(e,t,n,s,r,o,a,c,l,h,u,f,d,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,f,d,p,_,m)}set(e,t,n,s,r,o,a,c,l,h,u,f,d,p,_,m){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=c,x[2]=l,x[6]=h,x[10]=u,x[14]=f,x[3]=d,x[7]=p,x[11]=_,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ol().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/gr.setFromMatrixColumn(e,0).length(),r=1/gr.setFromMatrixColumn(e,1).length(),o=1/gr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,p=a*h,_=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+p*l,t[5]=f-_*l,t[9]=-a*c,t[2]=_-f*l,t[6]=p+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,p=l*h,_=l*u;t[0]=f+_*a,t[4]=p*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-p,t[6]=_+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,p=l*h,_=l*u;t[0]=f-_*a,t[4]=-o*u,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*h,t[9]=_-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,p=a*h,_=a*u;t[0]=c*h,t[4]=p*l-d,t[8]=f*l+_,t[1]=c*u,t[5]=_*l+f,t[9]=d*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,p=a*c,_=a*l;t[0]=c*h,t[4]=_-f*u,t[8]=p*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+p,t[10]=f-_*u}else if(e.order==="XZY"){let f=o*c,d=o*l,p=a*c,_=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+_,t[5]=o*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=a*h,t[10]=_*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vx,e,yx)}lookAt(e,t,n){let s=this.elements;return Gn.subVectors(e,t),Gn.lengthSq()===0&&(Gn.z=1),Gn.normalize(),ls.crossVectors(n,Gn),ls.lengthSq()===0&&(Math.abs(n.z)===1?Gn.x+=1e-4:Gn.z+=1e-4,Gn.normalize(),ls.crossVectors(n,Gn)),ls.normalize(),$a.crossVectors(Gn,ls),s[0]=ls.x,s[4]=$a.x,s[8]=Gn.x,s[1]=ls.y,s[5]=$a.y,s[9]=Gn.y,s[2]=ls.z,s[6]=$a.z,s[10]=Gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],_=n[6],m=n[10],x=n[14],y=n[3],w=n[7],M=n[11],C=n[15],b=s[0],g=s[4],v=s[8],A=s[12],E=s[1],L=s[5],D=s[9],P=s[13],O=s[2],N=s[6],k=s[10],F=s[14],H=s[3],V=s[7],J=s[11],ue=s[15];return r[0]=o*b+a*E+c*O+l*H,r[4]=o*g+a*L+c*N+l*V,r[8]=o*v+a*D+c*k+l*J,r[12]=o*A+a*P+c*F+l*ue,r[1]=h*b+u*E+f*O+d*H,r[5]=h*g+u*L+f*N+d*V,r[9]=h*v+u*D+f*k+d*J,r[13]=h*A+u*P+f*F+d*ue,r[2]=p*b+_*E+m*O+x*H,r[6]=p*g+_*L+m*N+x*V,r[10]=p*v+_*D+m*k+x*J,r[14]=p*A+_*P+m*F+x*ue,r[3]=y*b+w*E+M*O+C*H,r[7]=y*g+w*L+M*N+C*V,r[11]=y*v+w*D+M*k+C*J,r[15]=y*A+w*P+M*F+C*ue,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],_=e[7],m=e[11],x=e[15],y=c*d-l*f,w=a*d-l*u,M=a*f-c*u,C=o*d-l*h,b=o*f-c*h,g=o*u-a*h;return t*(_*y-m*w+x*M)-n*(p*y-m*C+x*b)+s*(p*w-_*C+x*g)-r*(p*M-_*b+m*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],h=e[10];return t*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],_=e[13],m=e[14],x=e[15],y=t*a-n*o,w=t*c-s*o,M=t*l-r*o,C=n*c-s*a,b=n*l-r*a,g=s*l-r*c,v=h*_-u*p,A=h*m-f*p,E=h*x-d*p,L=u*m-f*_,D=u*x-d*_,P=f*x-d*m,O=y*P-w*D+M*L+C*E-b*A+g*v;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/O;return e[0]=(a*P-c*D+l*L)*N,e[1]=(s*D-n*P-r*L)*N,e[2]=(_*g-m*b+x*C)*N,e[3]=(f*b-u*g-d*C)*N,e[4]=(c*E-o*P-l*A)*N,e[5]=(t*P-s*E+r*A)*N,e[6]=(m*M-p*g-x*w)*N,e[7]=(h*g-f*M+d*w)*N,e[8]=(o*D-a*E+l*v)*N,e[9]=(n*E-t*D-r*v)*N,e[10]=(p*b-_*M+x*y)*N,e[11]=(u*M-h*b-d*y)*N,e[12]=(a*A-o*L-c*v)*N,e[13]=(t*L-n*A+s*v)*N,e[14]=(_*w-p*C-m*y)*N,e[15]=(h*C-u*w+f*y)*N,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,p=r*u,_=o*h,m=o*u,x=a*u,y=c*l,w=c*h,M=c*u,C=n.x,b=n.y,g=n.z;return s[0]=(1-(_+x))*C,s[1]=(d+M)*C,s[2]=(p-w)*C,s[3]=0,s[4]=(d-M)*b,s[5]=(1-(f+x))*b,s[6]=(m+y)*b,s[7]=0,s[8]=(p+w)*g,s[9]=(m-y)*g,s[10]=(1-(f+_))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=gr.set(s[0],s[1],s[2]).length(),a=gr.set(s[4],s[5],s[6]).length(),c=gr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),li.copy(this);let l=1/o,h=1/a,u=1/c;return li.elements[0]*=l,li.elements[1]*=l,li.elements[2]*=l,li.elements[4]*=h,li.elements[5]*=h,li.elements[6]*=h,li.elements[8]*=u,li.elements[9]*=u,li.elements[10]*=u,t.setFromRotationMatrix(li),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,s,r,o,a=Qn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),p,_;if(c)p=r/(o-r),_=o*r/(o-r);else if(a===Qn)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Lr)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Qn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),p,_;if(c)p=1/(o-r),_=o/(o-r);else if(a===Qn)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===Lr)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};ol.prototype.isMatrix4=!0;var Tt=ol,gr=new B,li=new Tt,vx=new B(0,0,0),yx=new B(1,1,1),ls=new B,$a=new B,Gn=new B,xp=new Tt,_p=new Jt,ei=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(xt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-xt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(xt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:ct("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _p.setFromEuler(this),this.setFromQuaternion(_p,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ei.DEFAULT_ORDER="XYZ";var Ro=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Mx=0,vp=new B,xr=new Jt,Xi=new Tt,Ja=new B,fo=new B,Sx=new B,bx=new Jt,yp=new B(1,0,0),Mp=new B(0,1,0),Sp=new B(0,0,1),bp={type:"added"},Tx={type:"removed"},_r={type:"childadded",child:null},nu={type:"childremoved",child:null},iu=!0,su=!0,vn=class i extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mx++}),this.uuid=js(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new B,t=new ei,n=new Jt,s=new B(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Tt},normalMatrix:{value:new ft}}),this.matrix=new Tt,this.matrixWorld=new Tt,this.matrixAutoUpdate=iu,this.matrixWorldAutoUpdate=su,this.matrixWorldNeedsUpdate=!1,this.layers=new Ro,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.multiply(xr),this}rotateOnWorldAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.premultiply(xr),this}rotateX(e){return this.rotateOnAxis(yp,e)}rotateY(e){return this.rotateOnAxis(Mp,e)}rotateZ(e){return this.rotateOnAxis(Sp,e)}translateOnAxis(e,t){return vp.copy(e).applyQuaternion(this.quaternion),this.position.add(vp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yp,e)}translateY(e){return this.translateOnAxis(Mp,e)}translateZ(e){return this.translateOnAxis(Sp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ja.copy(e):Ja.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),fo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(fo,Ja,this.up):Xi.lookAt(Ja,fo,this.up),this.quaternion.setFromRotationMatrix(Xi),s&&(Xi.extractRotation(s.matrixWorld),xr.setFromRotationMatrix(Xi),this.quaternion.premultiply(xr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(at("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bp),_r.child=e,this.dispatchEvent(_r),_r.child=null):at("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Tx),nu.child=e,this.dispatchEvent(nu),nu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bp),_r.child=e,this.dispatchEvent(_r),_r.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fo,e,Sx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fo,bx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),iu}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),iu=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),su}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),su=e}};vn.DEFAULT_UP=new B(0,1,0);var Fn=class extends vn{constructor(){super(),this.isGroup=!0,this.type="Group"}},wx={type:"move"},Ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),x=this._getHandJoint(l,_);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(wx)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Fn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Nm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hi={h:0,s:0,l:0},Ns={h:0,s:0,l:0};function ru(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var it=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=bt.workingColorSpace){return this.r=e,this.g=t,this.b=n,bt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=bt.workingColorSpace){if(e=hf(e,1),t=xt(t,0,1),n=xt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=ru(o,r,e+1/3),this.g=ru(o,r,e),this.b=ru(o,r,e-1/3)}return bt.colorSpaceToWorking(this,s),this}setStyle(e,t=hn){function n(r){r!==void 0&&parseFloat(r)<1&&ct("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ct("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);ct("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hn){let n=Nm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ct("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zi(e.r),this.g=Zi(e.g),this.b=Zi(e.b),this}copyLinearToSRGB(e){return this.r=Rr(e.r),this.g=Rr(e.g),this.b=Rr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hn){return bt.workingToColorSpace(bn.copy(this),e),Math.round(xt(bn.r*255,0,255))*65536+Math.round(xt(bn.g*255,0,255))*256+Math.round(xt(bn.b*255,0,255))}getHexString(e=hn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bt.workingColorSpace){bt.workingToColorSpace(bn.copy(this),t);let n=bn.r,s=bn.g,r=bn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=bt.workingColorSpace){return bt.workingToColorSpace(bn.copy(this),t),e.r=bn.r,e.g=bn.g,e.b=bn.b,e}getStyle(e=hn){bt.workingToColorSpace(bn.copy(this),e);let t=bn.r,n=bn.g,s=bn.b;return e!==hn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(hi),this.setHSL(hi.h+e,hi.s+t,hi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(hi),e.getHSL(Ns),hi.s===0&&(hi.h=Ns.h),Ns.s===0&&(Ns.h=hi.h);let n=Mo(hi.h,Ns.h,t),s=Mo(hi.s,Ns.s,t),r=Mo(hi.l,Ns.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new it;it.NAMES=Nm;var Po=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new it(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Gs=class extends vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ei,this.environmentIntensity=1,this.environmentRotation=new ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ui=new B,qi=new B,ou=new B,Yi=new B,vr=new B,yr=new B,Tp=new B,au=new B,cu=new B,lu=new B,hu=new Bt,uu=new Bt,fu=new Bt,Io=class i{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ui.subVectors(e,t),s.cross(ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ui.subVectors(s,t),qi.subVectors(n,t),ou.subVectors(e,t);let o=ui.dot(ui),a=ui.dot(qi),c=ui.dot(ou),l=qi.dot(qi),h=qi.dot(ou),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,p=(o*h-a*c)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Yi)===null?!1:Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Yi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Yi.x),c.addScaledVector(o,Yi.y),c.addScaledVector(a,Yi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return hu.setScalar(0),uu.setScalar(0),fu.setScalar(0),hu.fromBufferAttribute(e,t),uu.fromBufferAttribute(e,n),fu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(hu,r.x),o.addScaledVector(uu,r.y),o.addScaledVector(fu,r.z),o}static isFrontFacing(e,t,n,s){return ui.subVectors(n,t),qi.subVectors(e,t),ui.cross(qi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ui.subVectors(this.c,this.b),qi.subVectors(this.a,this.b),ui.cross(qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;vr.subVectors(s,n),yr.subVectors(r,n),au.subVectors(e,n);let c=vr.dot(au),l=yr.dot(au);if(c<=0&&l<=0)return t.copy(n);cu.subVectors(e,s);let h=vr.dot(cu),u=yr.dot(cu);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),t.copy(n).addScaledVector(vr,o);lu.subVectors(e,r);let d=vr.dot(lu),p=yr.dot(lu);if(p>=0&&d<=p)return t.copy(r);let _=d*l-c*p;if(_<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(yr,a);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return Tp.subVectors(r,s),a=(u-h)/(u-h+(d-p)),t.copy(s).addScaledVector(Tp,a);let x=1/(m+_+f);return o=_*x,a=f*x,t.copy(n).addScaledVector(vr,o).addScaledVector(yr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ri=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,fi):fi.fromBufferAttribute(r,o),fi.applyMatrix4(e.matrixWorld),this.expandByPoint(fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Za.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Za.copy(n.boundingBox)),Za.applyMatrix4(e.matrixWorld),this.union(Za)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,fi),fi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(po),Ka.subVectors(this.max,po),Mr.subVectors(e.a,po),Sr.subVectors(e.b,po),br.subVectors(e.c,po),!du(Ex,Mr,Sr,br,Ka)))return!1;hs.subVectors(Sr,Mr),us.subVectors(br,Sr),Us.subVectors(Mr,br);let t=[0,-hs.z,hs.y,0,-us.z,us.y,0,-Us.z,Us.y,hs.z,0,-hs.x,us.z,0,-us.x,Us.z,0,-Us.x,-hs.y,hs.x,0,-us.y,us.x,0,-Us.y,Us.x,0];return du(t,Mr,Sr,br,Ka)?(ja.crossVectors(hs,us),t=[ja.x,ja.y,ja.z],du(t,Mr,Sr,br,Ka)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},$i=[new B,new B,new B,new B,new B,new B,new B,new B],fi=new B,Za=new Ri,Mr=new B,Sr=new B,br=new B,hs=new B,us=new B,Us=new B,po=new B,Ka=new B,ja=new B,Fs=new B,Ex=[1,0,0,0,1,0,0,0,1];function du(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Fs.fromArray(i,r);let a=s.x*Math.abs(Fs.x)+s.y*Math.abs(Fs.y)+s.z*Math.abs(Fs.z),c=e.dot(Fs),l=t.dot(Fs),h=n.dot(Fs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Kt=new B,Qa=new ve,Ax=0,Vt=class extends Ci{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ax++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Am,this.updateRanges=[],this.gpuType=Xn,this.version=0,this._normalizationScale=e!==void 0?uf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Qa.fromBufferAttribute(this,t),Qa.applyMatrix3(e),this.setXY(t,Qa.x,Qa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Lm(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Dm(e,this.array)}};var Lo=class extends Vt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Do=class extends Vt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var mt=class extends Vt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Cx=new Ri,mo=new B,pu=new B,Ki=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Cx.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;mo.subVectors(e,this.center);let t=mo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(mo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(mo.copy(e.center).add(pu)),this.expandByPoint(mo.copy(e.center).sub(pu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Rx=0,jn=new Tt,mu=new vn,Tr=new B,Vn=new Ri,go=new Ri,bi=new B,ec=new B,tc=new B,Nt=class i extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rx++}),this.uuid=js(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(j0(e)?Do:Lo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ft().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return jn.makeRotationFromQuaternion(e),this.applyMatrix4(jn),this}rotateX(e){return jn.makeRotationX(e),this.applyMatrix4(jn),this}rotateY(e){return jn.makeRotationY(e),this.applyMatrix4(jn),this}rotateZ(e){return jn.makeRotationZ(e),this.applyMatrix4(jn),this}translate(e,t,n){return jn.makeTranslation(e,t,n),this.applyMatrix4(jn),this}scale(e,t,n){return jn.makeScale(e,t,n),this.applyMatrix4(jn),this}lookAt(e){return mu.lookAt(e),mu.updateMatrix(),this.applyMatrix4(mu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Tr).negate(),this.translate(Tr.x,Tr.y,Tr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new mt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ct("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Vn.setFromBufferAttribute(r),this.morphTargetsRelative?(ec.addVectors(this.boundingBox.min,Vn.min),tc.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint(ec),this.boundingBox.expandByPoint(tc)):(this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&at('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ki);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if(Vn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];go.setFromBufferAttribute(a),this.morphTargetsRelative?(ec.addVectors(Vn.min,go.min),tc.addVectors(Vn.max,go.max),Vn.expandByPoint(ec),Vn.expandByPoint(tc)):(Vn.expandByPoint(go.min),Vn.expandByPoint(go.max))}Vn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)bi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(bi));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)bi.fromBufferAttribute(a,l),c&&(Tr.fromBufferAttribute(e,l),bi.add(Tr)),s=Math.max(s,n.distanceToSquared(bi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&at('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){at("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Vt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let A=0;A<n.count;A++)a[A]=new B,c[A]=new B;let h=new B,u=new B,f=new B,d=new ve,p=new ve,_=new ve,m=new B,x=new B;function y(A,E,L){l[A]=l[E]=l[L]=1,h.fromBufferAttribute(n,A),u.fromBufferAttribute(n,E),f.fromBufferAttribute(n,L),d.fromBufferAttribute(r,A),p.fromBufferAttribute(r,E),_.fromBufferAttribute(r,L),u.sub(h),f.sub(h),p.sub(d),_.sub(d);let D=1/(p.x*_.y-_.x*p.y);isFinite(D)&&(m.copy(u).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(D),x.copy(f).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(D),a[A].add(m),a[E].add(m),a[L].add(m),c[A].add(x),c[E].add(x),c[L].add(x))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let A=0,E=w.length;A<E;++A){let L=w[A],D=L.start,P=L.count;for(let O=D,N=Math.min(e.count,D+P);O<N;O+=3)y(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let M=new B,C=new B,b=new B,g=new B;function v(A){b.fromBufferAttribute(s,A),g.copy(b);let E=a[A];M.copy(E),M.sub(b.multiplyScalar(b.dot(E))).normalize(),M.lengthSq()===0&&(Math.abs(g.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(g,M).normalize()),C.crossVectors(g,E);let D=C.dot(c[A])<0?-1:1;o.setXYZW(A,M.x,M.y,M.z,D)}for(let A=0,E=n.count;A<E;++A)l[A]&&v(A);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Vt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new B,r=new B,o=new B,a=new B,c=new B,l=new B,h=new B,u=new B;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)bi.fromBufferAttribute(e,t),bi.normalize(),e.setXYZ(t,bi.x,bi.y,bi.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,p=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*h;for(let x=0;x<h;x++)f[p++]=l[d++]}return new Vt(f,h,u)}if(this.index===null)return ct("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var gu=new B,Px=new B,Ix=new ft,di=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=gu.subVectors(n,t).cross(Px.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(gu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ix.getNormalMatrix(e),s=this.coplanarPoint(gu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Lx=0,Pi=class extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lx++}),this.uuid=js(),this.name="",this.type="Material",this.blending=Gr,this.side=ys,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gu,this.blendDst=Vu,this.blendEquation=Js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=Pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wc,this.stencilZFail=wc,this.stencilZPass=wc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ct(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ct(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new it().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new di().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ve().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ve().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ji=new B,xu=new B,nc=new B,ic=new B,No=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ji)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ji.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ji.copy(this.origin).addScaledVector(this.direction,t),Ji.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){xu.copy(e).add(t).multiplyScalar(.5),nc.copy(t).sub(e).normalize(),ic.copy(this.origin).sub(xu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(nc),a=ic.dot(this.direction),c=-ic.dot(nc),l=ic.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*c-a,f=o*a-c,p=r*h,u>=0)if(f>=-p)if(f<=p){let _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=p?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(xu).addScaledVector(nc,f),d}intersectSphere(e,t){if(e.radius<0)return null;Ji.subVectors(e.center,this.origin);let n=Ji.dot(this.direction),s=Ji.dot(Ji)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ji)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,u=e.x-o.x,f=e.y-o.y,d=e.z-o.z,p=t.x-o.x,_=t.y-o.y,m=t.z-o.z,x=n.x-o.x,y=n.y-o.y,w=n.z-o.z,M=Math.abs(c),C=Math.abs(l),b=Math.abs(h),g,v,A,E,L,D,P,O,N,k,F,H;if(M>=C&&M>=b?(A=c,D=u,N=p,H=x,c>=0?(g=l,v=h,E=f,L=d,P=_,O=m,k=y,F=w):(g=h,v=l,E=d,L=f,P=m,O=_,k=w,F=y)):C>=b?(A=l,D=f,N=_,H=y,l>=0?(g=h,v=c,E=d,L=u,P=m,O=p,k=w,F=x):(g=c,v=h,E=u,L=d,P=p,O=m,k=x,F=w)):(A=h,D=d,N=m,H=w,h>=0?(g=c,v=l,E=u,L=f,P=p,O=_,k=x,F=y):(g=l,v=c,E=f,L=u,P=_,O=p,k=y,F=x)),A===0)return null;let V=g/A,J=v/A,ue=1/A,Ee=E-V*D,et=L-J*D,te=P-V*N,xe=O-J*N,De=k-V*H,ze=F-J*H,Ae=De*xe-ze*te,Oe=Ee*ze-et*De,j=te*et-xe*Ee;if(s){if(Ae<0||Oe<0||j<0)return null}else if((Ae<0||Oe<0||j<0)&&(Ae>0||Oe>0||j>0))return null;let K=Ae+Oe+j;if(K===0)return null;let ne=ue*(Ae*D+Oe*N+j*H);return(K>0?ne<0:ne>0)?null:this.at(ne/K,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ji=class extends Pi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=al,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},wp=new Tt,Os=new No,sc=new Ki,Ep=new B,rc=new B,oc=new B,ac=new B,Ap=new B,Cp=new B,Rp=new B,cc=new ve,lc=new ve,hc=new ve,_u=new Bt,uc=new Bt,Pp=new B,fc=new B,_t=class extends vn{constructor(e=new Nt,t=new ji){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(o&&c){uc.setScalar(0);for(let l=0,h=o.length;l<h;l++){let u=c[l];u!==0&&(_u.fromBufferAttribute(o[l],t),a?uc.addScaledVector(_u,u):uc.addScaledVector(_u.sub(n),u))}n.add(uc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),sc.copy(n.boundingSphere),sc.applyMatrix4(r),Os.copy(e.ray).recast(e.near),!(sc.containsPoint(Os.origin)===!1&&(Os.intersectSphere(sc,Ep)===null||Os.origin.distanceToSquared(Ep)>(e.far-e.near)**2))&&(wp.copy(r).invert(),Os.copy(e.ray).applyMatrix4(wp),!(n.boundingBox!==null&&Os.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Os)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){let m=f[p],x=o[m.materialIndex],y=Math.max(m.start,d.start),w=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=y,C=w;M<C;M+=3){let b=a.getX(M),g=a.getX(M+1),v=a.getX(M+2);s=dc(this,x,e,n,l,h,u,b,g,v),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=p,x=_;m<x;m+=3){let y=a.getX(m),w=a.getX(m+1),M=a.getX(m+2);s=dc(this,o,e,n,l,h,u,y,w,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){let m=f[p],x=o[m.materialIndex],y=Math.max(m.start,d.start),w=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let M=y,C=w;M<C;M+=3){let b=M,g=M+1,v=M+2;s=dc(this,x,e,n,l,h,u,b,g,v),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let m=p,x=_;m<x;m+=3){let y=m,w=m+1,M=m+2;s=dc(this,o,e,n,l,h,u,y,w,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Dx(i,e,t,n,s,r,o,a){let c;if(e.side===nn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===ys,a),c===null)return null;fc.copy(a),fc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(fc);return l<t.near||l>t.far?null:{distance:l,point:fc.clone(),object:i}}function dc(i,e,t,n,s,r,o,a,c,l){i.getVertexAttribute("position",a,rc),i.getVertexAttribute("position",c,oc),i.getVertexAttribute("position",l,ac);let h=Dx(i,e,t,n,rc,oc,ac,Pp);if(h){let u=new B;Io.getBarycoord(Pp,rc,oc,ac,u),s&&(i.getVertexAttribute("uv",a,cc),i.getVertexAttribute("uv",c,lc),i.getVertexAttribute("uv",l,hc),h.uv=new ve().addScaledVector(cc,u.x).addScaledVector(lc,u.y).addScaledVector(hc,u.z)),r&&(i.getVertexAttribute("uv1",a,cc),i.getVertexAttribute("uv1",c,lc),i.getVertexAttribute("uv1",l,hc),h.uv1=new ve().addScaledVector(cc,u.x).addScaledVector(lc,u.y).addScaledVector(hc,u.z)),o&&(i.getVertexAttribute("normal",a,Ap),i.getVertexAttribute("normal",c,Cp),i.getVertexAttribute("normal",l,Rp),h.normal=new B().addScaledVector(Ap,u.x).addScaledVector(Cp,u.y).addScaledVector(Rp,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new B,materialIndex:0};Io.getNormal(rc,oc,ac,f.normal),h.face=f,h.barycoord=u}return h}var Vs=class extends Ln{constructor(e=null,t=1,n=1,s,r,o,a,c,l=qt,h=qt,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Uo=class extends Vt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},wr=new Tt,Ip=new Tt,pc=[],Lp=new Ri,Nx=new Tt,xo=new _t,_o=new Ki,Hs=class extends _t{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Uo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Nx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ri),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,wr),Lp.copy(e.boundingBox).applyMatrix4(wr),this.boundingBox.union(Lp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ki),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,wr),_o.copy(e.boundingSphere).applyMatrix4(wr),this.boundingSphere.union(_o)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(xo.geometry=this.geometry,xo.material=this.material,xo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_o.copy(this.boundingSphere),_o.applyMatrix4(n),e.ray.intersectsSphere(_o)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,wr),Ip.multiplyMatrices(n,wr),xo.matrixWorld=Ip,xo.raycast(e,pc);for(let o=0,a=pc.length;o<a;o++){let c=pc[o];c.instanceId=r,c.object=this,t.push(c)}pc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Uo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vs(new Float32Array(s*this.count),s,this.count,fl,Xn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Bs=new Ki,Ux=new ve(.5,.5),mc=new B,ds=class{constructor(e=new di,t=new di,n=new di,s=new di,r=new di,o=new di){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Qn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],_=r[9],m=r[10],x=r[11],y=r[12],w=r[13],M=r[14],C=r[15];if(s[0].setComponents(l-o,d-h,x-p,C-y).normalize(),s[1].setComponents(l+o,d+h,x+p,C+y).normalize(),s[2].setComponents(l+a,d+u,x+_,C+w).normalize(),s[3].setComponents(l-a,d-u,x-_,C-w).normalize(),n)s[4].setComponents(c,f,m,M).normalize(),s[5].setComponents(l-c,d-f,x-m,C-M).normalize();else if(s[4].setComponents(l-c,d-f,x-m,C-M).normalize(),t===Qn)s[5].setComponents(l+c,d+f,x+m,C+M).normalize();else if(t===Lr)s[5].setComponents(c,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Bs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Bs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Bs)}intersectsSprite(e){Bs.center.set(0,0,0);let t=Ux.distanceTo(e.center);return Bs.radius=.7071067811865476+t,Bs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Bs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(mc.x=s.normal.x>0?e.max.x:e.min.x,mc.y=s.normal.y>0?e.max.y:e.min.y,mc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(mc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Dp=new Tt,Bc=class i{constructor(){this.coordinateSystem=Qn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Dp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ds),n[s].setFromProjectionMatrix(Dp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ds),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var kc=class extends Pi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new it(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Np=new Tt,Au=new No,gc=new Ki,xc=new B,Fo=class extends vn{constructor(e=new Nt,t=new kc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),gc.copy(n.boundingSphere),gc.applyMatrix4(s),gc.radius+=r,e.ray.intersectsSphere(gc)===!1)return;Np.copy(s).invert(),Au.copy(e.ray).applyMatrix4(Np);let a=r/s.getMaxScaleOnAxis(),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=f,_=d;p<_;p++){let m=l.getX(p);xc.fromBufferAttribute(u,m),Up(xc,m,c,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,_=d;p<_;p++)xc.fromBufferAttribute(u,p),Up(xc,p,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Up(i,e,t,n,s,r,o){let a=Au.distanceSqToPoint(i);if(a<t){let c=new B;Au.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Oo=class extends Ln{constructor(e=[],t=ts,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ps=class extends Ln{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Qi=class extends Ln{constructor(e,t,n=pi,s,r,o,a=qt,c=qt,l,h=Ai,u=1){if(h!==Ai&&h!==Di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Nr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Bo=class extends Qi{constructor(e,t=pi,n=ts,s,r,o=qt,a=qt,c,l=Ai){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ko=class extends Ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},lt=class i extends Nt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new mt(l,3)),this.setAttribute("normal",new mt(h,3)),this.setAttribute("uv",new mt(u,2));function p(_,m,x,y,w,M,C,b,g,v,A){let E=M/g,L=C/v,D=M/2,P=C/2,O=b/2,N=g+1,k=v+1,F=0,H=0,V=new B;for(let J=0;J<k;J++){let ue=J*L-P;for(let Ee=0;Ee<N;Ee++){let et=Ee*E-D;V[_]=et*y,V[m]=ue*w,V[x]=O,l.push(V.x,V.y,V.z),V[_]=0,V[m]=0,V[x]=b>0?1:-1,h.push(V.x,V.y,V.z),u.push(Ee/g),u.push(1-J/v),F+=1}}for(let J=0;J<v;J++)for(let ue=0;ue<g;ue++){let Ee=f+ue+N*J,et=f+ue+N*(J+1),te=f+(ue+1)+N*(J+1),xe=f+(ue+1)+N*J;c.push(Ee,et,xe),c.push(et,te,xe),H+=6}a.addGroup(d,H,A),d+=H,f+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var zo=class i extends Nt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new B,h=new ve;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new mt(o,3)),this.setAttribute("normal",new mt(a,3)),this.setAttribute("uv",new mt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Lt=class i extends Nt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,_=[],m=n/2,x=0;y(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new mt(u,3)),this.setAttribute("normal",new mt(f,3)),this.setAttribute("uv",new mt(d,2));function y(){let M=new B,C=new B,b=0,g=(t-e)/n;for(let v=0;v<=r;v++){let A=[],E=v/r,L=E*(t-e)+e;for(let D=0;D<=s;D++){let P=D/s,O=P*c+a,N=Math.sin(O),k=Math.cos(O);C.x=L*N,C.y=-E*n+m,C.z=L*k,u.push(C.x,C.y,C.z),M.set(N,g,k).normalize(),f.push(M.x,M.y,M.z),d.push(P,1-E),A.push(p++)}_.push(A)}for(let v=0;v<s;v++)for(let A=0;A<r;A++){let E=_[A][v],L=_[A+1][v],D=_[A+1][v+1],P=_[A][v+1];(e>0||A!==0)&&(h.push(E,L,P),b+=3),(t>0||A!==r-1)&&(h.push(L,D,P),b+=3)}l.addGroup(x,b,0),x+=b}function w(M){let C=p,b=new ve,g=new B,v=0,A=M===!0?e:t,E=M===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,m*E,0),f.push(0,E,0),d.push(.5,.5),p++;let L=p;for(let D=0;D<=s;D++){let O=D/s*c+a,N=Math.cos(O),k=Math.sin(O);g.x=A*k,g.y=m*E,g.z=A*N,u.push(g.x,g.y,g.z),f.push(0,E,0),b.x=N*.5+.5,b.y=k*.5*E+.5,d.push(b.x,b.y),p++}for(let D=0;D<s;D++){let P=C+D,O=L+D;M===!0?h.push(O,O+1,P):h.push(O+1,O,P),v+=3}l.addGroup(x,v,M===!0?1:2),x+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ms=class i extends Lt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Go=class i extends Nt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new mt(r,3)),this.setAttribute("normal",new mt(r.slice(),3)),this.setAttribute("uv",new mt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let w=new B,M=new B,C=new B;for(let b=0;b<t.length;b+=3)d(t[b+0],w),d(t[b+1],M),d(t[b+2],C),c(w,M,C,y)}function c(y,w,M,C){let b=C+1,g=[];for(let v=0;v<=b;v++){g[v]=[];let A=y.clone().lerp(M,v/b),E=w.clone().lerp(M,v/b),L=b-v;for(let D=0;D<=L;D++)D===0&&v===b?g[v][D]=A:g[v][D]=A.clone().lerp(E,D/L)}for(let v=0;v<b;v++)for(let A=0;A<2*(b-v)-1;A++){let E=Math.floor(A/2);A%2===0?(f(g[v][E+1]),f(g[v+1][E]),f(g[v][E])):(f(g[v][E+1]),f(g[v+1][E+1]),f(g[v+1][E]))}}function l(y){let w=new B;for(let M=0;M<r.length;M+=3)w.x=r[M+0],w.y=r[M+1],w.z=r[M+2],w.normalize().multiplyScalar(y),r[M+0]=w.x,r[M+1]=w.y,r[M+2]=w.z}function h(){let y=new B;for(let w=0;w<r.length;w+=3){y.x=r[w+0],y.y=r[w+1],y.z=r[w+2];let M=m(y)/2/Math.PI+.5,C=x(y)/Math.PI+.5;o.push(M,1-C)}p(),u()}function u(){for(let y=0;y<o.length;y+=6){let w=o[y+0],M=o[y+2],C=o[y+4],b=Math.max(w,M,C),g=Math.min(w,M,C);b>.9&&g<.1&&(w<.2&&(o[y+0]+=1),M<.2&&(o[y+2]+=1),C<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,w){let M=y*3;w.x=e[M+0],w.y=e[M+1],w.z=e[M+2]}function p(){let y=new B,w=new B,M=new B,C=new B,b=new ve,g=new ve,v=new ve;for(let A=0,E=0;A<r.length;A+=9,E+=6){y.set(r[A+0],r[A+1],r[A+2]),w.set(r[A+3],r[A+4],r[A+5]),M.set(r[A+6],r[A+7],r[A+8]),b.set(o[E+0],o[E+1]),g.set(o[E+2],o[E+3]),v.set(o[E+4],o[E+5]),C.copy(y).add(w).add(M).divideScalar(3);let L=m(C);_(b,E+0,y,L),_(g,E+2,w,L),_(v,E+4,M,L)}}function _(y,w,M,C){C<0&&y.x===1&&(o[w]=y.x-1),M.x===0&&M.z===0&&(o[w]=C/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function x(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Hn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ct("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new ve:new B);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new B,s=[],r=[],o=[],a=new B,c=new Tt;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new B)}r[0]=new B,o[0]=new B;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(xt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(xt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Fr=class extends Hn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ve){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},zc=class extends Fr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ff(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Fp=new B,Op=new B,vu=new ff,yu=new ff,Mu=new ff,Gc=class extends Hn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new B){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Op.subVectors(s[0],s[1]).add(s[0]),l=Op);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Fp.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Fp),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),vu.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,p,_,m),yu.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,p,_,m),Mu.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,p,_,m)}else this.curveType==="catmullrom"&&(vu.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),yu.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Mu.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(vu.calc(c),yu.calc(c),Mu.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new B().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Bp(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function Fx(i,e){let t=1-i;return t*t*e}function Ox(i,e){return 2*(1-i)*i*e}function Bx(i,e){return i*i*e}function So(i,e,t,n){return Fx(i,e)+Ox(i,t)+Bx(i,n)}function kx(i,e){let t=1-i;return t*t*t*e}function zx(i,e){let t=1-i;return 3*t*t*i*e}function Gx(i,e){return 3*(1-i)*i*i*e}function Vx(i,e){return i*i*i*e}function bo(i,e,t,n,s){return kx(i,e)+zx(i,t)+Gx(i,n)+Vx(i,s)}var Vo=class extends Hn{constructor(e=new ve,t=new ve,n=new ve,s=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ve){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(bo(e,s.x,r.x,o.x,a.x),bo(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Vc=class extends Hn{constructor(e=new B,t=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new B){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(bo(e,s.x,r.x,o.x,a.x),bo(e,s.y,r.y,o.y,a.y),bo(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ho=class extends Hn{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Hc=class extends Hn{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wo=class extends Hn{constructor(e=new ve,t=new ve,n=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ve){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(So(e,s.x,r.x,o.x),So(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wc=class extends Hn{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(So(e,s.x,r.x,o.x),So(e,s.y,r.y,o.y),So(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xo=class extends Hn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Bp(a,c.x,l.x,h.x,u.x),Bp(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ve().fromArray(s))}return this}},Cu=Object.freeze({__proto__:null,ArcCurve:zc,CatmullRomCurve3:Gc,CubicBezierCurve:Vo,CubicBezierCurve3:Vc,EllipseCurve:Fr,LineCurve:Ho,LineCurve3:Hc,QuadraticBezierCurve:Wo,QuadraticBezierCurve3:Wc,SplineCurve:Xo}),Xc=class extends Hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Cu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Cu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},qo=class extends Xc{constructor(e){super(),this.type="Path",this.currentPoint=new ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ho(this.currentPoint.clone(),new ve(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Wo(this.currentPoint.clone(),new ve(e,t),new ve(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Vo(this.currentPoint.clone(),new ve(e,t),new ve(n,s),new ve(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Xo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new Fr(e,t,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ii=class extends qo{constructor(e){super(e),this.uuid=js(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new qo().fromJSON(s))}return this}};function Hx(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Um(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=$x(i,e,r,t)),i.length>80*t){a=i[0],c=i[1];let h=a,u=c;for(let f=t;f<s;f+=t){let d=i[f],p=i[f+1];d<a&&(a=d),p<c&&(c=p),d>h&&(h=d),p>u&&(u=p)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Yo(r,o,t,a,c,l,0),o}function Um(i,e,t,n,s){let r;if(s===r_(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=kp(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=kp(o/n|0,i[o],i[o+1],r);return r&&Or(r,r.next)&&(Jo(r),r=r.next),r}function Ws(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Or(t,t.next)||Xt(t.prev,t,t.next)===0)){if(Jo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Yo(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Qx(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Xx(i,n,s,r):Wx(i)){e.push(c.i,i.i,l.i),Jo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=qx(Ws(i),e),Yo(i,e,t,n,s,r,2)):o===2&&Yx(i,e,t,n,s,r):Yo(Ws(i),e,t,n,s,r,1);break}}}function Wx(i){let e=i.prev,t=i,n=i.next;if(Xt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&vo(s,a,r,c,o,l,p.x,p.y)&&Xt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Xx(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Xt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,c,l),p=Math.min(h,u,f),_=Math.max(a,c,l),m=Math.max(h,u,f),x=Ru(d,p,e,t,n),y=Ru(_,m,e,t,n),w=i.prevZ,M=i.nextZ;for(;w&&w.z>=x&&M&&M.z<=y;){if(w.x>=d&&w.x<=_&&w.y>=p&&w.y<=m&&w!==s&&w!==o&&vo(a,h,c,u,l,f,w.x,w.y)&&Xt(w.prev,w,w.next)>=0||(w=w.prevZ,M.x>=d&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&vo(a,h,c,u,l,f,M.x,M.y)&&Xt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;w&&w.z>=x;){if(w.x>=d&&w.x<=_&&w.y>=p&&w.y<=m&&w!==s&&w!==o&&vo(a,h,c,u,l,f,w.x,w.y)&&Xt(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;M&&M.z<=y;){if(M.x>=d&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&vo(a,h,c,u,l,f,M.x,M.y)&&Xt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function qx(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Or(n,s)&&Om(n,t,t.next,s)&&$o(n,s)&&$o(s,n)&&(e.push(n.i,t.i,s.i),Jo(t),Jo(t.next),t=i=s),t=t.next}while(t!==i);return Ws(t)}function Yx(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&n_(o,a)){let c=Bm(o,a);o=Ws(o,o.next),c=Ws(c,c.next),Yo(o,e,t,n,s,r,0),Yo(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function $x(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=Um(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(t_(l))}s.sort(Jx);for(let r=0;r<s.length;r++)t=Zx(s[r],t);return t}function Jx(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Zx(i,e){let t=Kx(i,e);if(!t)return e;let n=Bm(t,i);return Ws(n,n.next),Ws(t,t.next)}function Kx(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Or(i,t))return t;do{if(Or(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Fm(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);$o(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&jx(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function jx(i,e){return Xt(i.prev,i,e.prev)<0&&Xt(e.next,i,i.next)<0}function Qx(i,e,t,n){let s=i;do s.z===0&&(s.z=Ru(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,e_(s)}function e_(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Ru(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function t_(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Fm(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function vo(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Fm(i,e,t,n,s,r,o,a)}function n_(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!i_(i,e)&&($o(i,e)&&$o(e,i)&&s_(i,e)&&(Xt(i.prev,i,e.prev)||Xt(i,e.prev,e))||Or(i,e)&&Xt(i.prev,i,i.next)>0&&Xt(e.prev,e,e.next)>0)}function Xt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Or(i,e){return i.x===e.x&&i.y===e.y}function Om(i,e,t,n){let s=vc(Xt(i,e,t)),r=vc(Xt(i,e,n)),o=vc(Xt(t,n,i)),a=vc(Xt(t,n,e));return!!(s!==r&&o!==a||s===0&&_c(i,t,e)||r===0&&_c(i,n,e)||o===0&&_c(t,i,n)||a===0&&_c(t,e,n))}function _c(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function vc(i){return i>0?1:i<0?-1:0}function i_(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Om(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function $o(i,e){return Xt(i.prev,i,i.next)<0?Xt(i,e,i.next)>=0&&Xt(i,i.prev,e)>=0:Xt(i,e,i.prev)<0||Xt(i,i.next,e)<0}function s_(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Bm(i,e){let t=Pu(i.i,i.x,i.y),n=Pu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function kp(i,e,t,n){let s=Pu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Jo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Pu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function r_(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Iu=class{static triangulate(e,t,n=2){return Hx(e,t,n)}},ks=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];zp(e),Gp(n,e);let o=e.length;t.forEach(zp);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Gp(n,t[c]);let a=Iu.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function zp(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Gp(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var gs=class i extends Nt{constructor(e=new Ii([new ve(.5,.5),new ve(-.5,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new mt(s,3)),this.setAttribute("uv",new mt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:o_,w,M=!1,C,b,g,v;if(x){w=x.getSpacedPoints(h),M=!0,f=!1;let W=x.isCatmullRomCurve3?x.closed:!1;C=x.computeFrenetFrames(h,W),b=new B,g=new B,v=new B}f||(m=0,d=0,p=0,_=0);let A=a.extractPoints(l),E=A.shape,L=A.holes;!ks.isClockWise(E)&&(E=E.reverse());for(let W=0,se=L.length;W<se;W++){let Y=L[W];ks.isClockWise(Y)&&(L[W]=Y.reverse())}function P(W){let Y=10000000000000001e-36,ie=W[0];for(let de=1;de<=W.length;de++){let Re=de%W.length,Te=W[Re],Ze=Te.x-ie.x,le=Te.y-ie.y,ye=Ze*Ze+le*le,I=Math.max(Math.abs(Te.x),Math.abs(Te.y),Math.abs(ie.x),Math.abs(ie.y)),st=Y*I*I;if(ye<=st){W.splice(Re,1),de--;continue}ie=Te}}P(E),L.forEach(P);let O=L.length,N=E;for(let W=0;W<O;W++){let se=L[W];E=E.concat(se)}function k(W,se,Y){return se||at("ExtrudeGeometry: vec does not exist"),W.clone().addScaledVector(se,Y)}let F=E.length;function H(W,se,Y){let ie,de,Re,Te=W.x-se.x,Ze=W.y-se.y,le=Y.x-W.x,ye=Y.y-W.y,I=Te*Te+Ze*Ze,st=Te*ye-Ze*le;if(Math.abs(st)>Number.EPSILON){let Le=Math.sqrt(I),We=Math.sqrt(le*le+ye*ye),fe=se.x-Ze/Le,tt=se.y+Te/Le,Ie=Y.x-ye/We,Ge=Y.y+le/We,R=((Ie-fe)*ye-(Ge-tt)*le)/(Te*ye-Ze*le);ie=fe+Te*R-W.x,de=tt+Ze*R-W.y;let S=ie*ie+de*de;if(S<=2)return new ve(ie,de);Re=Math.sqrt(S/2)}else{let Le=!1;Te>Number.EPSILON?le>Number.EPSILON&&(Le=!0):Te<-Number.EPSILON?le<-Number.EPSILON&&(Le=!0):Math.sign(Ze)===Math.sign(ye)&&(Le=!0),Le?(ie=-Ze,de=Te,Re=Math.sqrt(I)):(ie=Te,de=Ze,Re=Math.sqrt(I/2))}return new ve(ie/Re,de/Re)}let V=[];for(let W=0,se=N.length,Y=se-1,ie=W+1;W<se;W++,Y++,ie++)Y===se&&(Y=0),ie===se&&(ie=0),V[W]=H(N[W],N[Y],N[ie]);let J=[],ue,Ee=V.concat();for(let W=0,se=O;W<se;W++){let Y=L[W];ue=[];for(let ie=0,de=Y.length,Re=de-1,Te=ie+1;ie<de;ie++,Re++,Te++)Re===de&&(Re=0),Te===de&&(Te=0),ue[ie]=H(Y[ie],Y[Re],Y[Te]);J.push(ue),Ee=Ee.concat(ue)}let et;if(m===0)et=ks.triangulateShape(N,L);else{let W=[],se=[];for(let Y=0;Y<m;Y++){let ie=Y/m,de=d*Math.cos(ie*Math.PI/2),Re=p*Math.sin(ie*Math.PI/2)+_;for(let Te=0,Ze=N.length;Te<Ze;Te++){let le=k(N[Te],V[Te],Re);Oe(le.x,le.y,-de),ie===0&&W.push(le)}for(let Te=0,Ze=O;Te<Ze;Te++){let le=L[Te];ue=J[Te];let ye=[];for(let I=0,st=le.length;I<st;I++){let Le=k(le[I],ue[I],Re);Oe(Le.x,Le.y,-de),ie===0&&ye.push(Le)}ie===0&&se.push(ye)}}et=ks.triangulateShape(W,se)}let te=et.length,xe=p+_;for(let W=0;W<F;W++){let se=f?k(E[W],Ee[W],xe):E[W];M?(g.copy(C.normals[0]).multiplyScalar(se.x),b.copy(C.binormals[0]).multiplyScalar(se.y),v.copy(w[0]).add(g).add(b),Oe(v.x,v.y,v.z)):Oe(se.x,se.y,0)}for(let W=1;W<=h;W++)for(let se=0;se<F;se++){let Y=f?k(E[se],Ee[se],xe):E[se];M?(g.copy(C.normals[W]).multiplyScalar(Y.x),b.copy(C.binormals[W]).multiplyScalar(Y.y),v.copy(w[W]).add(g).add(b),Oe(v.x,v.y,v.z)):Oe(Y.x,Y.y,u/h*W)}for(let W=m-1;W>=0;W--){let se=W/m,Y=d*Math.cos(se*Math.PI/2),ie=p*Math.sin(se*Math.PI/2)+_;for(let de=0,Re=N.length;de<Re;de++){let Te=k(N[de],V[de],ie);Oe(Te.x,Te.y,u+Y)}for(let de=0,Re=L.length;de<Re;de++){let Te=L[de];ue=J[de];for(let Ze=0,le=Te.length;Ze<le;Ze++){let ye=k(Te[Ze],ue[Ze],ie);M?Oe(ye.x,ye.y+w[h-1].y,w[h-1].x+Y):Oe(ye.x,ye.y,u+Y)}}}De(),ze();function De(){let W=s.length/3;if(f){let se=0,Y=F*se;for(let ie=0;ie<te;ie++){let de=et[ie];j(de[2]+Y,de[1]+Y,de[0]+Y)}se=h+m*2,Y=F*se;for(let ie=0;ie<te;ie++){let de=et[ie];j(de[0]+Y,de[1]+Y,de[2]+Y)}}else{for(let se=0;se<te;se++){let Y=et[se];j(Y[2],Y[1],Y[0])}for(let se=0;se<te;se++){let Y=et[se];j(Y[0]+F*h,Y[1]+F*h,Y[2]+F*h)}}n.addGroup(W,s.length/3-W,0)}function ze(){let W=s.length/3,se=0;Ae(N,se),se+=N.length;for(let Y=0,ie=L.length;Y<ie;Y++){let de=L[Y];Ae(de,se),se+=de.length}n.addGroup(W,s.length/3-W,1)}function Ae(W,se){let Y=W.length;for(;--Y>=0;){let ie=Y,de=Y-1;de<0&&(de=W.length-1);for(let Re=0,Te=h+m*2;Re<Te;Re++){let Ze=F*Re,le=F*(Re+1),ye=se+ie+Ze,I=se+de+Ze,st=se+de+le,Le=se+ie+le;K(ye,I,st,Le)}}}function Oe(W,se,Y){c.push(W),c.push(se),c.push(Y)}function j(W,se,Y){ne(W),ne(se),ne(Y);let ie=s.length/3,de=y.generateTopUV(n,s,ie-3,ie-2,ie-1);Z(de[0]),Z(de[1]),Z(de[2])}function K(W,se,Y,ie){ne(W),ne(se),ne(ie),ne(se),ne(Y),ne(ie);let de=s.length/3,Re=y.generateSideWallUV(n,s,de-6,de-3,de-2,de-1);Z(Re[0]),Z(Re[1]),Z(Re[3]),Z(Re[1]),Z(Re[2]),Z(Re[3])}function ne(W){s.push(c[W*3+0]),s.push(c[W*3+1]),s.push(c[W*3+2])}function Z(W){r.push(W.x),r.push(W.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return a_(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Cu[s.type]().fromJSON(s)),new i(n,e.options)}},o_={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new ve(r,o),new ve(a,c),new ve(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],p=e[s*3+2],_=e[r*3],m=e[r*3+1],x=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ve(o,1-c),new ve(l,1-u),new ve(f,1-p),new ve(_,1-x)]:[new ve(a,1-c),new ve(h,1-u),new ve(d,1-p),new ve(m,1-x)]}};function a_(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var es=class i extends Go{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Zo=class i extends Go{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Tn=class i extends Nt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,f=t/c,d=[],p=[],_=[],m=[];for(let x=0;x<h;x++){let y=x*f-o;for(let w=0;w<l;w++){let M=w*u-r;p.push(M,-y,0),_.push(0,0,1),m.push(w/a),m.push(1-x/c)}}for(let x=0;x<c;x++)for(let y=0;y<a;y++){let w=y+l*x,M=y+l*(x+1),C=y+1+l*(x+1),b=y+1+l*x;d.push(w,M,b),d.push(M,C,b)}this.setIndex(d),this.setAttribute("position",new mt(p,3)),this.setAttribute("normal",new mt(_,3)),this.setAttribute("uv",new mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ko=class i extends Nt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new B,f=new B,d=[],p=[],_=[],m=[];for(let x=0;x<=n;x++){let y=[],w=x/n,M=o+w*a,C=e*Math.cos(M),b=Math.sqrt(e*e-C*C),g=0;x===0&&o===0?g=.5/t:x===n&&c===Math.PI&&(g=-.5/t);for(let v=0;v<=t;v++){let A=v/t,E=s+A*r;u.x=-b*Math.cos(E),u.y=C,u.z=b*Math.sin(E),p.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(A+g,1-w),y.push(l++)}h.push(y)}for(let x=0;x<n;x++)for(let y=0;y<t;y++){let w=h[x][y+1],M=h[x][y],C=h[x+1][y],b=h[x+1][y+1];(x!==0||o>0)&&d.push(w,M,b),(x!==n-1||c<Math.PI)&&d.push(M,C,b)}this.setIndex(d),this.setAttribute("position",new mt(p,3)),this.setAttribute("normal",new mt(_,3)),this.setAttribute("uv",new mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Qs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Vp(s))s.isRenderTargetTexture?(ct("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Vp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function wn(i){let e={};for(let t=0;t<i.length;t++){let n=Qs(i[t]);for(let s in n)e[s]=n[s]}return e}function Vp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function c_(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function df(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:bt.workingColorSpace}var km={clone:Qs,merge:wn},l_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,h_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zt=class extends Pi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=l_,this.fragmentShader=h_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qs(e.uniforms),this.uniformsGroups=c_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new it().setHex(s.value);break;case"v2":this.uniforms[n].value=new ve().fromArray(s.value);break;case"v3":this.uniforms[n].value=new B().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Bt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ft().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Tt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},qc=class extends Zt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Li=class extends Pi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new it(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fa,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Dn=class extends Pi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fa,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=al,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Yc=class extends Pi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},$c=class extends Pi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Er(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function yc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var xs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Jc=class extends xs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Tu,endingEnd:Tu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case wu:r=e,a=2*t-n;break;case Eu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case wu:o=e,c=2*n-t;break;case Eu:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),_=p*p,m=_*p,x=-f*m+2*f*_-f*p,y=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*p+1,w=(-1-d)*m+(1.5+d)*_+.5*p,M=d*m-d*_;for(let C=0;C!==a;++C)r[C]=x*o[h+C]+y*o[l+C]+w*o[c+C]+M*o[u+C];return r}},Zc=class extends xs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},Kc=class extends xs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},jc=class extends xs{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(s-t),_=1-p;for(let m=0;m!==a;++m)r[m]=o[l+m]*_+o[c+m]*p;return r}let f=a*2,d=e-1;for(let p=0;p!==a;++p){let _=o[l+p],m=o[c+p],x=d*f+p*2,y=u[x],w=u[x+1],M=e*f+p*2,C=h[M],b=h[M+1],g=f_(n,t,y,C,s);r[p]=zm(g,_,w,b,m)}return r}};function zm(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function u_(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function f_(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=zm(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let c=u_(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Wn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Er(t,this.TimeBufferType),this.values=Er(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Er(e.times,Array),values:Er(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),yc(e.settings)&&(n.settings={inTangents:Er(e.settings.inTangents,Array),outTangents:Er(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Kc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Zc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Jc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new jc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case To:t=this.InterpolantFactoryMethodDiscrete;break;case Nc:t=this.InterpolantFactoryMethodLinear;break;case Tc:t=this.InterpolantFactoryMethodSmooth;break;case bu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ct("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return To;case this.InterpolantFactoryMethodLinear:return Nc;case this.InterpolantFactoryMethodSmooth:return Tc;case this.InterpolantFactoryMethodBezier:return bu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;yc(this.settings)&&(Hp(this.settings.inTangents,e),Hp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;yc(this.settings)&&(Wp(this.settings.inTangents,e),Wp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(at("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(at("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){at("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){at("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&ex(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){at("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Tc,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let _=t[u+p];if(_!==t[f+p]||_!==t[d+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,yc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Hp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Wp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Wn.prototype.ValueTypeName="";Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=Nc;var _s=class extends Wn{constructor(e,t,n){super(e,t,n)}};_s.prototype.ValueTypeName="bool";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=To;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var Qc=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}};Qc.prototype.ValueTypeName="color";var el=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}};el.prototype.ValueTypeName="number";var tl=class extends xs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)Jt.slerpFlat(r,0,o,l-a,o,l,c);return r}},jo=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new tl(this.times,this.values,this.getValueSize(),e)}};jo.prototype.ValueTypeName="quaternion";jo.prototype.InterpolantFactoryMethodSmooth=void 0;var vs=class extends Wn{constructor(e,t,n){super(e,t,n)}};vs.prototype.ValueTypeName="string";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=To;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var nl=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}};nl.prototype.ValueTypeName="vector";var il=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Gm=new il,sl=class{constructor(e){this.manager=e!==void 0?e:Gm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};sl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xs=class extends vn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new it(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Qo=class extends Xs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new it(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Su=new Tt,Xp=new B,qp=new B,Br=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.mapType=On,this.map=null,this.mapPass=null,this.matrix=new Tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ds,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new Bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Xp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Xp),qp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(qp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Su.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Su,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Lr||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(Su)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Mc=new B,Sc=new Jt,Ti=new B,ea=class extends vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Tt,this.projectionMatrix=new Tt,this.projectionMatrixInverse=new Tt,this.coordinateSystem=Qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Mc,Sc,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mc,Sc,Ti.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Mc,Sc,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mc,Sc,Ti.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},fs=new B,Yp=new ve,$p=new ve,gn=class extends ea{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=zs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(yo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return zs*2*Math.atan(Math.tan(yo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fs.x,fs.y).multiplyScalar(-e/fs.z),fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fs.x,fs.y).multiplyScalar(-e/fs.z)}getViewSize(e,t){return this.getViewBounds(e,Yp,$p),t.subVectors($p,Yp)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(yo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Lu=class extends Br{constructor(){super(new gn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=zs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ta=class extends Xs{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.target=new vn,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Lu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Du=class extends Br{constructor(){super(new gn(90,1,.5,500)),this.isPointLightShadow=!0}},na=class extends Xs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Du}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},qs=class extends ea{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Nu=class extends Br{constructor(){super(new qs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ia=class extends Xs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.target=new vn,this.shadow=new Nu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ar=-90,Cr=1,kr=class extends vn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new gn(Ar,Cr,e,t);s.layers=this.layers,this.add(s);let r=new gn(Ar,Cr,e,t);r.layers=this.layers,this.add(r);let o=new gn(Ar,Cr,e,t);o.layers=this.layers,this.add(o);let a=new gn(Ar,Cr,e,t);a.layers=this.layers,this.add(a);let c=new gn(Ar,Cr,e,t);c.layers=this.layers,this.add(c);let l=new gn(Ar,Cr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Lr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},rl=class extends gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var pf="\\[\\]\\.:\\/",d_=new RegExp("["+pf+"]","g"),mf="[^"+pf+"]",p_="[^"+pf.replace("\\.","")+"]",m_=/((?:WC+[\/:])*)/.source.replace("WC",mf),g_=/(WCOD+)?/.source.replace("WCOD",p_),x_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mf),__=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mf),v_=new RegExp("^"+m_+g_+x_+__+"$"),y_=["material","materials","bones","map"],bc=["__proto__","constructor","prototype"],Uu=class{constructor(e,t,n){let s=n||Gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Gt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(d_,"")}static parseTrackName(e){let t=v_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);y_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ct("PropertyBinding: No target node found for track: "+this.path+".");return}if(bc.includes(n)||bc.includes(t.objectIndex)||bc.includes(s)||bc.includes(r)){at("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){at("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){at("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){at("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){at("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){at("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;at("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){at("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Gt.Composite=Uu;Gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Gt.prototype.GetterByBindingType=[Gt.prototype._getValue_direct,Gt.prototype._getValue_array,Gt.prototype._getValue_arrayElement,Gt.prototype._getValue_toArray];Gt.prototype.SetterByBindingTypeAndVersioning=[[Gt.prototype._setValue_direct,Gt.prototype._setValue_direct_setNeedsUpdate,Gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_array,Gt.prototype._setValue_array_setNeedsUpdate,Gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_arrayElement,Gt.prototype._setValue_arrayElement_setNeedsUpdate,Gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_fromArray,Gt.prototype._setValue_fromArray_setNeedsUpdate,Gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var p1=new Float32Array(1);var Mf=class Mf{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Mf.prototype.isMatrix2=!0;var Fu=Mf;function gf(i,e,t,n){let s=M_(n);switch(t){case nf:return i*e;case fl:return i*e/s.components*s.byteLength;case dl:return i*e/s.components*s.byteLength;case Ss:return i*e*2/s.components*s.byteLength;case pl:return i*e*2/s.components*s.byteLength;case sf:return i*e*3/s.components*s.byteLength;case mi:return i*e*4/s.components*s.byteLength;case ml:return i*e*4/s.components*s.byteLength;case oa:case aa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ca:case la:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xl:case vl:return Math.max(i,16)*Math.max(e,8)/4;case gl:case _l:return Math.max(i,8)*Math.max(e,8)/2;case yl:case Ml:case bl:case Tl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Sl:case ha:case wl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case El:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Al:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Cl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Rl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Pl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Il:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Bl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case kl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case zl:case Gl:case Vl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Hl:case Wl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ua:case Xl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function M_(i){switch(i){case On:case ju:return{byteLength:1,components:1};case Vr:case Qu:case Bn:return{byteLength:2,components:1};case hl:case ul:return{byteLength:2,components:4};case pi:case ll:case Xn:return{byteLength:4,components:1};case ef:case tf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ct("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function lg(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function b_(i){let e=new WeakMap;function t(c,l){let h=c.array,u=c.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,h,u),c.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:f}}function n(c,l,h){let u=l.array,f=l.updateRanges;if(i.bindBuffer(h,c),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){let _=f[d],m=f[p];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++d,f[d]=m)}f.length=d+1;for(let p=0,_=f.length;p<_;p++){let m=f[p];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=e.get(c);(!u||u.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=e.get(c);if(h===void 0)e.set(c,t(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:o,update:a}}var T_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,w_=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,E_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,A_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,C_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,R_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,P_=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,I_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,L_=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,D_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,N_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,U_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,F_=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,O_=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,B_=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,k_=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,z_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,G_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,V_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,H_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,W_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,X_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,q_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Y_=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,$_=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,J_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Z_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,K_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,j_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Q_="gl_FragColor = linearToOutputTexel( gl_FragColor );",ev=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,nv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,iv=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,sv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ov=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,av=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hv=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,uv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dv=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pv=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,mv=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,gv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xv=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_v=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vv=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Mv=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Sv=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,bv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Tv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wv=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Ev=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Av=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Iv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Dv=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Uv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ov=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Bv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kv=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,zv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Vv=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Hv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,qv=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Yv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$v=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jv=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Qv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ey=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ty=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ny=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,iy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ry=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,oy=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,ay=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,cy=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,ly=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hy=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,uy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fy=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,dy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,py=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,my=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gy=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,xy=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,_y=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,vy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,yy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,My=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Sy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,by=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ty=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ey=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ay=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ry=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Py=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Iy=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Ly=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Dy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ny=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Uy=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Fy=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Oy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,By=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ky=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,zy=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gy=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Vy=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hy=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Wy=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Xy=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,qy=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Yy=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,$y=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jy=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Zy=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ky=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,jy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Qy=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,eM=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,tM=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,nM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,gt={alphahash_fragment:T_,alphahash_pars_fragment:w_,alphamap_fragment:E_,alphamap_pars_fragment:A_,alphatest_fragment:C_,alphatest_pars_fragment:R_,aomap_fragment:P_,aomap_pars_fragment:I_,batching_pars_vertex:L_,batching_vertex:D_,begin_vertex:N_,beginnormal_vertex:U_,bsdfs:F_,iridescence_fragment:O_,bumpmap_pars_fragment:B_,clipping_planes_fragment:k_,clipping_planes_pars_fragment:z_,clipping_planes_pars_vertex:G_,clipping_planes_vertex:V_,color_fragment:H_,color_pars_fragment:W_,color_pars_vertex:X_,color_vertex:q_,common:Y_,defaultnormal_vertex:$_,displacementmap_pars_vertex:J_,displacementmap_vertex:Z_,emissivemap_fragment:K_,emissivemap_pars_fragment:j_,colorspace_fragment:Q_,colorspace_pars_fragment:ev,envmap_fragment:tv,envmap_common_pars_fragment:nv,envmap_pars_fragment:iv,envmap_pars_vertex:sv,envmap_physical_pars_fragment:mv,envmap_vertex:rv,fog_vertex:ov,fog_pars_vertex:av,fog_fragment:cv,fog_pars_fragment:lv,gradientmap_pars_fragment:hv,lightmap_pars_fragment:uv,lights_lambert_fragment:fv,lights_lambert_pars_fragment:dv,lights_pars_begin:pv,lights_toon_fragment:gv,lights_toon_pars_fragment:xv,lights_phong_fragment:_v,lights_phong_pars_fragment:vv,lights_physical_fragment:yv,lights_physical_pars_fragment:Mv,lights_fragment_begin:Sv,lights_fragment_maps:bv,lights_fragment_end:Tv,lightprobes_pars_fragment:wv,logdepthbuf_fragment:Ev,logdepthbuf_pars_fragment:Av,logdepthbuf_pars_vertex:Cv,logdepthbuf_vertex:Rv,map_fragment:Pv,map_pars_fragment:Iv,map_particle_fragment:Lv,map_particle_pars_fragment:Dv,metalnessmap_fragment:Nv,metalnessmap_pars_fragment:Uv,morphinstance_vertex:Fv,morphcolor_vertex:Ov,morphnormal_vertex:Bv,morphtarget_pars_vertex:kv,morphtarget_vertex:zv,normal_fragment_begin:Gv,normal_fragment_maps:Vv,normal_pars_fragment:Hv,normal_pars_vertex:Wv,normal_vertex:Xv,normalmap_pars_fragment:qv,clearcoat_normal_fragment_begin:Yv,clearcoat_normal_fragment_maps:$v,clearcoat_pars_fragment:Jv,iridescence_pars_fragment:Zv,opaque_fragment:Kv,packing:jv,premultiplied_alpha_fragment:Qv,project_vertex:ey,dithering_fragment:ty,dithering_pars_fragment:ny,roughnessmap_fragment:iy,roughnessmap_pars_fragment:sy,shadowmap_pars_fragment:ry,shadowmap_pars_vertex:oy,shadowmap_vertex:ay,shadowmask_pars_fragment:cy,skinbase_vertex:ly,skinning_pars_vertex:hy,skinning_vertex:uy,skinnormal_vertex:fy,specularmap_fragment:dy,specularmap_pars_fragment:py,tonemapping_fragment:my,tonemapping_pars_fragment:gy,transmission_fragment:xy,transmission_pars_fragment:_y,uv_pars_fragment:vy,uv_pars_vertex:yy,uv_vertex:My,worldpos_vertex:Sy,background_vert:by,background_frag:Ty,backgroundCube_vert:wy,backgroundCube_frag:Ey,cube_vert:Ay,cube_frag:Cy,depth_vert:Ry,depth_frag:Py,distance_vert:Iy,distance_frag:Ly,equirect_vert:Dy,equirect_frag:Ny,linedashed_vert:Uy,linedashed_frag:Fy,meshbasic_vert:Oy,meshbasic_frag:By,meshlambert_vert:ky,meshlambert_frag:zy,meshmatcap_vert:Gy,meshmatcap_frag:Vy,meshnormal_vert:Hy,meshnormal_frag:Wy,meshphong_vert:Xy,meshphong_frag:qy,meshphysical_vert:Yy,meshphysical_frag:$y,meshtoon_vert:Jy,meshtoon_frag:Zy,points_vert:Ky,points_frag:jy,shadow_vert:Qy,shadow_frag:eM,sprite_vert:tM,sprite_frag:nM},ga=class extends _n{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Oo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new lt(5,5,5),r=new Zt({name:"CubemapFromEquirect",uniforms:Qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:$s});r.uniforms.tEquirect.value=t;let o=new _t(s,r),a=t.minFilter;return t.minFilter===ns&&(t.minFilter=xn),new kr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Jl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new kr(1,10,null),this._boxMesh=new _t(new lt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ts||e.mapping===Ms?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Vm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Zl(i,e,t){return new ga(i,{minFilter:ns,generateMipmaps:e,type:Bn,colorSpace:wo,depthBuffer:t})}function Wr(i,e,t){return new Zt({name:i,uniforms:e,vertexShader:gt.cube_vert,fragmentShader:t,side:nn,blending:$s,depthTest:!1,depthWrite:!1})}function Vm(i){return Wr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Hm(i){return Wr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var iM=256,Wm=256,sM=512,Tf=class{constructor(e){this._cubeMapGenerator=new Jl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(da(6/r),16),iM),a=Math.min(2*o,Wm),c=2/a,l=2/o,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Zl(o,!1,!1),n.texture.minFilter=xn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=rM());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ts||e.mapping===Ms?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(da(s),Wm),sM);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Zl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function rM(){return Wr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var ke={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},envMapRotation:{value:new ft},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},Ui={basic:{uniforms:wn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:gt.meshbasic_vert,fragmentShader:gt.meshbasic_frag},lambert:{uniforms:wn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new it(0)},envMapIntensity:{value:1}}]),vertexShader:gt.meshlambert_vert,fragmentShader:gt.meshlambert_frag},phong:{uniforms:wn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:gt.meshphong_vert,fragmentShader:gt.meshphong_frag},standard:{uniforms:wn([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag},toon:{uniforms:wn([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new it(0)}}]),vertexShader:gt.meshtoon_vert,fragmentShader:gt.meshtoon_frag},matcap:{uniforms:wn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:gt.meshmatcap_vert,fragmentShader:gt.meshmatcap_frag},points:{uniforms:wn([ke.points,ke.fog]),vertexShader:gt.points_vert,fragmentShader:gt.points_frag},dashed:{uniforms:wn([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gt.linedashed_vert,fragmentShader:gt.linedashed_frag},depth:{uniforms:wn([ke.common,ke.displacementmap]),vertexShader:gt.depth_vert,fragmentShader:gt.depth_frag},normal:{uniforms:wn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:gt.meshnormal_vert,fragmentShader:gt.meshnormal_frag},sprite:{uniforms:wn([ke.sprite,ke.fog]),vertexShader:gt.sprite_vert,fragmentShader:gt.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gt.background_vert,fragmentShader:gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ft}},vertexShader:gt.backgroundCube_vert,fragmentShader:gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gt.cube_vert,fragmentShader:gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gt.equirect_vert,fragmentShader:gt.equirect_frag},distance:{uniforms:wn([ke.common,ke.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gt.distance_vert,fragmentShader:gt.distance_frag},shadow:{uniforms:wn([ke.lights,ke.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:gt.shadow_vert,fragmentShader:gt.shadow_frag}};Ui.physical={uniforms:wn([Ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ft},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag};var Yl={r:0,b:0,g:0},oM=new Tt,hg=new ft;hg.set(-1,0,0,0,1,0,0,0,1);function aM(i,e,t,n,s,r){let o=new it(0),a=s===!0?0:1,c,l,h=null,u=0,f=null,d=new WeakMap,p=null;function _(C){let b=C.isScene===!0?C.background:null;if(b&&b.isTexture){let g=b.mapping;(g===ts||g===Ms||g===sa||g===ra)&&C.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(C):b=e.get(b)}return b}function m(C){let b=C.background,g=d.get(C);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},d.set(C,g));let v=C.backgroundBlurriness;if(g.texture!==b||g.version!==b.pmremVersion||g.blurriness!==v){let A=b.image;if(!(A&&(b.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;p===null&&(p=new Tf(i)),g.renderTarget=p.fromTexture(b,v,g.renderTarget),g.texture!==b&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),b.addEventListener("dispose",g.onTextureDispose),g.texture=b),g.version=b.pmremVersion,g.blurriness=v}return g.renderTarget.texture}function x(C){let b=!1,g=_(C);g===null?w(o,a):g&&g.isColor&&(w(g,1),b=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?t.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(C,b){let g=_(b);g&&g.isCubeTexture?(l===void 0&&(l=new _t(new lt(1,1,1),new Zt({name:"BackgroundCubeMaterial",uniforms:Qs(Ui.backgroundCube.uniforms),vertexShader:Ui.backgroundCube.vertexShader,fragmentShader:Ui.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(v,A,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=g,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(oM.makeRotationFromEuler(b.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(hg),l.material.toneMapped=bt.getTransfer(g.colorSpace)!==Pt,(h!==g||u!==g.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=g,u=g.version,f=i.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new _t(new Tn(2,2),new Zt({name:"BackgroundMaterial",uniforms:Qs(Ui.background.uniforms),vertexShader:Ui.background.vertexShader,fragmentShader:Ui.background.fragmentShader,side:ys,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=bt.getTransfer(g.colorSpace)!==Pt,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||u!==g.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,u=g.version,f=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null))}function w(C,b){C.getRGB(Yl,df(i)),t.buffers.color.setClear(Yl.r,Yl.g,Yl.b,b,r)}function M(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(C,b=1){o.set(C),a=b,w(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(C){a=C,w(o,a)},render:x,addToRenderList:y,dispose:M}}function cM(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(L,D,P,O,N){let k=!1,F=u(L,O,P,D);r!==F&&(r=F,l(r.object)),k=d(L,O,P,N),k&&p(L,O,P,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,M(L,D,P,O),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function c(){return i.createVertexArray()}function l(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function u(L,D,P,O){let N=O.wireframe===!0,k=n[D.id];k===void 0&&(k={},n[D.id]=k);let F=L.isInstancedMesh===!0?L.id:0,H=k[F];H===void 0&&(H={},k[F]=H);let V=H[P.id];V===void 0&&(V={},H[P.id]=V);let J=V[N];return J===void 0&&(J=f(c()),V[N]=J),J}function f(L){let D=[],P=[],O=[];for(let N=0;N<t;N++)D[N]=0,P[N]=0,O[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:P,attributeDivisors:O,object:L,attributes:{},index:null}}function d(L,D,P,O){let N=r.attributes,k=D.attributes,F=0,H=P.getAttributes();for(let V in H)if(H[V].location>=0){let ue=N[V],Ee=k[V];if(Ee===void 0&&(V==="instanceMatrix"&&L.instanceMatrix&&(Ee=L.instanceMatrix),V==="instanceColor"&&L.instanceColor&&(Ee=L.instanceColor)),ue===void 0||ue.attribute!==Ee||Ee&&ue.data!==Ee.data)return!0;F++}return r.attributesNum!==F||r.index!==O}function p(L,D,P,O){let N={},k=D.attributes,F=0,H=P.getAttributes();for(let V in H)if(H[V].location>=0){let ue=k[V];ue===void 0&&(V==="instanceMatrix"&&L.instanceMatrix&&(ue=L.instanceMatrix),V==="instanceColor"&&L.instanceColor&&(ue=L.instanceColor));let Ee={};Ee.attribute=ue,ue&&ue.data&&(Ee.data=ue.data),N[V]=Ee,F++}r.attributes=N,r.attributesNum=F,r.index=O}function _(){let L=r.newAttributes;for(let D=0,P=L.length;D<P;D++)L[D]=0}function m(L){x(L,0)}function x(L,D){let P=r.newAttributes,O=r.enabledAttributes,N=r.attributeDivisors;P[L]=1,O[L]===0&&(i.enableVertexAttribArray(L),O[L]=1),N[L]!==D&&(i.vertexAttribDivisor(L,D),N[L]=D)}function y(){let L=r.newAttributes,D=r.enabledAttributes;for(let P=0,O=D.length;P<O;P++)D[P]!==L[P]&&(i.disableVertexAttribArray(P),D[P]=0)}function w(L,D,P,O,N,k,F){F===!0?i.vertexAttribIPointer(L,D,P,N,k):i.vertexAttribPointer(L,D,P,O,N,k)}function M(L,D,P,O){_();let N=O.attributes,k=P.getAttributes(),F=D.defaultAttributeValues;for(let H in k){let V=k[H];if(V.location>=0){let J=N[H];if(J===void 0&&(H==="instanceMatrix"&&L.instanceMatrix&&(J=L.instanceMatrix),H==="instanceColor"&&L.instanceColor&&(J=L.instanceColor)),J!==void 0){let ue=J.normalized,Ee=J.itemSize,et=e.get(J);if(et===void 0)continue;let te=et.buffer,xe=et.type,De=et.bytesPerElement,ze=xe===i.INT||xe===i.UNSIGNED_INT||J.gpuType===ll;if(J.isInterleavedBufferAttribute){let Ae=J.data,Oe=Ae.isInterleavedBuffer===!0?Ae.stride:Ae.itemSize,j=J.offset;if(Ae.isInstancedInterleavedBuffer||Ae.isInstancedBufferAttribute){for(let K=0;K<V.locationSize;K++)x(V.location+K,Ae.meshPerAttribute);L.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Ae.meshPerAttribute*Ae.count)}else for(let K=0;K<V.locationSize;K++)m(V.location+K);i.bindBuffer(i.ARRAY_BUFFER,te);for(let K=0;K<V.locationSize;K++)w(V.location+K,Ee/V.locationSize,xe,ue,Oe*De,(j+Ee/V.locationSize*K)*De,ze)}else{if(J.isInstancedBufferAttribute){for(let Ae=0;Ae<V.locationSize;Ae++)x(V.location+Ae,J.meshPerAttribute);L.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Ae=0;Ae<V.locationSize;Ae++)m(V.location+Ae);i.bindBuffer(i.ARRAY_BUFFER,te);for(let Ae=0;Ae<V.locationSize;Ae++)w(V.location+Ae,Ee/V.locationSize,xe,ue,Ee*De,Ee/V.locationSize*Ae*De,ze)}}else if(F!==void 0){let ue=F[H];if(ue!==void 0)switch(ue.length){case 2:i.vertexAttrib2fv(V.location,ue);break;case 3:i.vertexAttrib3fv(V.location,ue);break;case 4:i.vertexAttrib4fv(V.location,ue);break;default:i.vertexAttrib1fv(V.location,ue)}}}}y()}function C(){A();for(let L in n){let D=n[L];for(let P in D){let O=D[P];for(let N in O){let k=O[N];for(let F in k)h(k[F].object),delete k[F];delete O[N]}}delete n[L]}}function b(L){if(n[L.id]===void 0)return;let D=n[L.id];for(let P in D){let O=D[P];for(let N in O){let k=O[N];for(let F in k)h(k[F].object),delete k[F];delete O[N]}}delete n[L.id]}function g(L){for(let D in n){let P=n[D];for(let O in P){let N=P[O];if(N[L.id]===void 0)continue;let k=N[L.id];for(let F in k)h(k[F].object),delete k[F];delete N[L.id]}}}function v(L){for(let D in n){let P=n[D],O=L.isInstancedMesh===!0?L.id:0,N=P[O];if(N!==void 0){for(let k in N){let F=N[k];for(let H in F)h(F[H].object),delete F[H];delete N[k]}delete P[O],Object.keys(P).length===0&&delete n[D]}}}function A(){E(),o=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:E,dispose:C,releaseStatesOfGeometry:b,releaseStatesOfObject:v,releaseStatesOfProgram:g,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function lM(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function a(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let f=0;for(let d=0;d<h;d++)f+=l[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function hM(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==mi&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let v=g===Bn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==On&&g!==Xn&&!v&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(ct("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&ct("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&ct("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:M,maxSamples:C,samples:b}}function uM(i){let e=this,t=null,n=0,s=!1,r=!1,o=new di,a=new ft,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,x=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):l();else{let y=r?0:n,w=y*4,M=x.clippingState||null;c.value=M,M=h(p,f,w,d);for(let C=0;C!==w;++C)M[C]=t[C];x.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,p){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=c.value,p!==!0||m===null){let x=d+_*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<x)&&(m=new Float32Array(x));for(let w=0,M=d;w!==_;++w,M+=4)o.copy(u[w]).applyMatrix4(y,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var Xm=256,fM=3,dM=20,ug=256,fg=16,pM=3,mM=new B,gM=new it,Kl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Jl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=mM}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,_=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(e.background=c.getClearColor(gM));let m=new kr(n,s,h);return m.position.copy(a),m.update(c,e),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=p,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Xm,da(e))}_fromTexture(e,t){e.mapping===ts||e.mapping===Ms?this._setSize(e.image.length===0?Xm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Zl(e,!1,!1),n=Math.log2(e)-fM;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Zl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=xM(),this._integrationMaterial=_M());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/fg);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-pM)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(ug*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=vM());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function xM(){return Wr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ug}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function _M(){return Wr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:fg}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function vM(){return Wr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${dM}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function yM(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===sa||d===ra)if(e.has(f)){let p=e.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let _=new ga(p.height);return _.fromEquirectangularTexture(i,f),e.set(f,_),f.addEventListener("dispose",l),a(_.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===sa||d===ra,_=d===ts||d===Ms;if(p||_){let m=t.get(f),x=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return n===null&&(n=new Kl(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let y=f.image;return p&&y&&y.height>0||_&&y&&c(y)?(n===null&&(n=new Kl(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,d){return d===sa?f.mapping=ts:d===ra&&(f.mapping=Ms),f}function c(f){let d=0,p=6;for(let _=0;_<p;_++)f[_]!==void 0&&d++;return d===p}function l(f){let d=f.target;d.removeEventListener("dispose",l);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function MM(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ei("WebGLRenderer: "+n+" extension not supported."),s}}}function SM(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let _=r.get(p);_&&(e.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function h(p){let _=p.attributes;for(let m in _)e.update(_[m],i.ARRAY_BUFFER)}function u(p){let _=p.index,m=p.attributes.position,x=0;if(m===void 0)return;let y=_!==null?_.count:m.count-1,w=m.count>=65535?Do:Lo,M=new w(Math.ceil(y/3)*6,1),C=M.array;if(_!==null){let g=_.array;x=_.version;for(let v=0,A=0;v<y;v+=3){let E=g[v+0],L=g[v+1],D=g[v+2];C[A++]=E,C[A++]=L,C[A++]=L,C[A++]=D,C[A++]=D,C[A++]=E}}else{x=m.version;for(let g=0,v=0;g<y;g+=3){let A=g+0,E=g+1,L=g+2;C[v++]=A,C[v++]=E,C[v++]=E,C[v++]=L,C[v++]=L,C[v++]=A}}M.version=x;let b=r.get(p);b&&e.remove(b),r.set(p,M)}function f(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let _=s[p].deref();_!==void 0&&c(_)}}return{get:l,update:h,getWireframeAttribute:f,dispose:d}}function bM(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,f){i.drawElements(n,f,r,u*o),t.update(f,n,1)}function l(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*o,d),t.update(f,n,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let _=0;for(let m=0;m<d;m++)_+=f[m];t.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function TM(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:at("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function wM(i,e,t){let n=new WeakMap,s=new Bt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let A=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],w=0;d===!0&&(w=1),p===!0&&(w=2),_===!0&&(w=3);let M=a.attributes.position.count*w,C=1;M>e.maxTextureSize&&(C=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let b=new Float32Array(M*C*4*u),g=new Co(b,M,C,u);g.type=Xn,g.needsUpdate=!0;let v=w*4;for(let E=0;E<u;E++){let L=m[E],D=x[E],P=y[E],O=M*C*4*E;for(let N=0;N<L.count;N++){let k=N*v;d===!0&&(s.fromBufferAttribute(L,N),b[O+k+0]=s.x,b[O+k+1]=s.y,b[O+k+2]=s.z,b[O+k+3]=0),p===!0&&(s.fromBufferAttribute(D,N),b[O+k+4]=s.x,b[O+k+5]=s.y,b[O+k+6]=s.z,b[O+k+7]=0),_===!0&&(s.fromBufferAttribute(P,N),b[O+k+8]=s.x,b[O+k+9]=s.y,b[O+k+10]=s.z,b[O+k+11]=P.itemSize===4?s.w:1)}}f={count:u,texture:g,size:new ve(M,C)},n.set(a,f),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];let p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function EM(i,e,t,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var AM={[Hu]:"LINEAR_TONE_MAPPING",[Wu]:"REINHARD_TONE_MAPPING",[Xu]:"CINEON_TONE_MAPPING",[qu]:"ACES_FILMIC_TONE_MAPPING",[$u]:"AGX_TONE_MAPPING",[Ju]:"NEUTRAL_TONE_MAPPING",[Yu]:"CUSTOM_TONE_MAPPING"};function CM(i,e,t,n,s,r){let o=new _n(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new Nt;h.setAttribute("position",new mt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new mt([0,2,0,0,2,0],2));let u=new qc({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new _t(h,u),d=new qs(-1,1,1,-1,0,1),p=null,_=null,m=!1,x,y=null,w=[],M=!1,C=performance.now();this.setSize=function(b,g){o.setSize(b,g),a!==null&&a.setSize(b,g),c!==null&&c.setSize(b,g);for(let v=0;v<w.length;v++){let A=w[v];A.setSize&&A.setSize(b,g)}},this.setEffects=function(b){w=b,M=w.length>0&&w[0].isRenderPass===!0;let g=o.width,v=o.height;w.length>0&&a===null&&(a=new _n(g,v,{type:Bn,depthBuffer:!1,stencilBuffer:!1}),c=new _n(g,v,{type:Bn,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&w.some(E=>E.needsDepthTexture===!0);A!==(o.depthTexture!==null)&&(A===!0&&l===null&&(l=new Qi(g,v),r===!0&&(l.format=Di,l.type=Zs)),o.dispose(),o.depthTexture=A?l:null,o.resolveDepthBuffer=A,o.storeMultisampledDepthBuffer=A);for(let E=0;E<w.length;E++){let L=w[E];L.setSize&&L.setSize(g,v),A&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(l)}},this.begin=function(b,g){if(m||b.toneMapping===ti&&w.length===0)return!1;if(y=g,g!==null){let v=g.width,A=g.height;(o.width!==v||o.height!==A)&&this.setSize(v,A)}return M===!1&&b.setRenderTarget(o),x=b.toneMapping,b.toneMapping=ti,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=x,m=!0;let g=performance.now(),v=(g-C)/1e3;C=g;let A=o,E=a;for(let L=0;L<w.length;L++){let D=w[L];D.enabled!==!1&&(D.render(b,E,A,v),D.needsSwap!==!1&&(A=E,E=E===a?c:a))}if(p!==b.outputColorSpace||_!==b.toneMapping){p=b.outputColorSpace,_=b.toneMapping,u.defines={},bt.getTransfer(p)===Pt&&(u.defines.SRGB_TRANSFER="");let L=AM[_];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=A.texture,b.setRenderTarget(y),b.render(f,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var dg=new Ln,pg=new Qi(1,1),mg=new Bo(1),gg=new Co,xg=new Oc,_g=new Oo,qm=[],Ym=[],$m=new Float32Array(16),Jm=new Float32Array(9),Zm=new Float32Array(4);function Xr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=qm[s];if(r===void 0&&(r=new Float32Array(s),qm[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function sn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function rn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ql(i,e){let t=Ym[e];t===void 0&&(t=new Int32Array(e),Ym[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function RM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function PM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2fv(this.addr,e),rn(t,e)}}function IM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(sn(t,e))return;i.uniform3fv(this.addr,e),rn(t,e)}}function LM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4fv(this.addr,e),rn(t,e)}}function DM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;Zm.set(n),i.uniformMatrix2fv(this.addr,!1,Zm),rn(t,n)}}function NM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;Jm.set(n),i.uniformMatrix3fv(this.addr,!1,Jm),rn(t,n)}}function UM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;$m.set(n),i.uniformMatrix4fv(this.addr,!1,$m),rn(t,n)}}function FM(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function OM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2iv(this.addr,e),rn(t,e)}}function BM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;i.uniform3iv(this.addr,e),rn(t,e)}}function kM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4iv(this.addr,e),rn(t,e)}}function zM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function GM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2uiv(this.addr,e),rn(t,e)}}function VM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;i.uniform3uiv(this.addr,e),rn(t,e)}}function HM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4uiv(this.addr,e),rn(t,e)}}function eh(i){return i.version===0&&(i.compareFunction=af,i.needsUpdate=!0),i}function WM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=eh(pg):r=dg,t.setTexture2D(e||r,s)}function XM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||xg,s)}function qM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=eh(mg):r=_g,t.setTextureCube(e||r,s)}function YM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||gg,s)}function $M(i){switch(i){case 5126:return RM;case 35664:return PM;case 35665:return IM;case 35666:return LM;case 35674:return DM;case 35675:return NM;case 35676:return UM;case 5124:case 35670:return FM;case 35667:case 35671:return OM;case 35668:case 35672:return BM;case 35669:case 35673:return kM;case 5125:return zM;case 36294:return GM;case 36295:return VM;case 36296:return HM;case 35678:case 36198:case 36298:case 36306:case 35682:return WM;case 35679:case 36299:case 36307:return XM;case 35680:case 36300:case 36308:case 36293:return qM;case 36289:case 36303:case 36311:case 36292:return YM}}function JM(i,e){i.uniform1fv(this.addr,e)}function ZM(i,e){let t=Xr(e,this.size,2);i.uniform2fv(this.addr,t)}function KM(i,e){let t=Xr(e,this.size,3);i.uniform3fv(this.addr,t)}function jM(i,e){let t=Xr(e,this.size,4);i.uniform4fv(this.addr,t)}function QM(i,e){let t=Xr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function eS(i,e){let t=Xr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function tS(i,e){let t=Xr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function nS(i,e){i.uniform1iv(this.addr,e)}function iS(i,e){i.uniform2iv(this.addr,e)}function sS(i,e){i.uniform3iv(this.addr,e)}function rS(i,e){i.uniform4iv(this.addr,e)}function oS(i,e){i.uniform1uiv(this.addr,e)}function aS(i,e){i.uniform2uiv(this.addr,e)}function cS(i,e){i.uniform3uiv(this.addr,e)}function lS(i,e){i.uniform4uiv(this.addr,e)}function hS(i,e,t){let n=this.cache,s=e.length,r=Ql(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=eh(pg):o=dg;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function uS(i,e,t){let n=this.cache,s=e.length,r=Ql(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||xg,r[o])}function fS(i,e,t){let n=this.cache,s=e.length,r=Ql(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=eh(mg):o=_g;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function dS(i,e,t){let n=this.cache,s=e.length,r=Ql(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||gg,r[o])}function pS(i){switch(i){case 5126:return JM;case 35664:return ZM;case 35665:return KM;case 35666:return jM;case 35674:return QM;case 35675:return eS;case 35676:return tS;case 5124:case 35670:return nS;case 35667:case 35671:return iS;case 35668:case 35672:return sS;case 35669:case 35673:return rS;case 5125:return oS;case 36294:return aS;case 36295:return cS;case 36296:return lS;case 35678:case 36198:case 36298:case 36306:case 35682:return hS;case 35679:case 36299:case 36307:return uS;case 35680:case 36300:case 36308:case 36293:return fS;case 36289:case 36303:case 36311:case 36292:return dS}}var wf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=$M(t.type)}},Ef=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=pS(t.type)}},Af=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Sf=/(\w+)(\])?(\[|\.)?/g;function Km(i,e){i.seq.push(e),i.map[e.id]=e}function mS(i,e,t){let n=i.name,s=n.length;for(Sf.lastIndex=0;;){let r=Sf.exec(n),o=Sf.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Km(t,l===void 0?new wf(a,i,e):new Ef(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Af(a),Km(t,u)),t=u}}}var Hr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);mS(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function jm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var gS=37297,xS=0;function _S(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Qm=new ft;function vS(i){bt._getMatrix(Qm,bt.workingColorSpace,i);let e=`mat3( ${Qm.elements.map(t=>t.toFixed(4))} )`;switch(bt.getTransfer(i)){case Eo:return[e,"LinearTransferOETF"];case Pt:return[e,"sRGBTransferOETF"];default:return ct("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function eg(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+_S(i.getShaderSource(e),a)}else return r}function yS(i,e){let t=vS(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var MS={[Hu]:"Linear",[Wu]:"Reinhard",[Xu]:"Cineon",[qu]:"ACESFilmic",[$u]:"AgX",[Ju]:"Neutral",[Yu]:"Custom"};function SS(i,e){let t=MS[e];return t===void 0?(ct("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var $l=new B;function bS(){bt.getLuminanceCoefficients($l);let i=$l.x.toFixed(4),e=$l.y.toFixed(4),t=$l.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function TS(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ma).join(`
`)}function wS(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ES(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ma(i){return i!==""}function tg(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ng(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var AS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cf(i){return i.replace(AS,CS)}function CS(i,e){let t=gt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Cf(t)}var RS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ig(i){return i.replace(RS,PS)}function PS(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function sg(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var IS={[Ys]:"SHADOWMAP_TYPE_PCF",[zr]:"SHADOWMAP_TYPE_VSM"};function LS(i){return IS[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var DS={[Ms]:"ENVMAP_MODE_REFRACTION"};function NS(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":DS[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var US={[al]:"ENVMAP_BLENDING_MULTIPLY",[gm]:"ENVMAP_BLENDING_MIX",[xm]:"ENVMAP_BLENDING_ADD"};function FS(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":US[i.combine]||"ENVMAP_BLENDING_NONE"}function OS(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=LS(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=NS(t),u=FS(t),f=TS(t),d=wS(r),p=s.createProgram(),_,m,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ma).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ma).join(`
`),m.length>0&&(m+=`
`)):(_=[sg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ma).join(`
`),m=[sg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ti?"#define TONE_MAPPING":"",t.toneMapping!==ti?gt.tonemapping_pars_fragment:"",t.toneMapping!==ti?SS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",gt.colorspace_pars_fragment,yS("linearToOutputTexel",t.outputColorSpace),bS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ma).join(`
`)),o=Cf(o),o=tg(o,t),o=ng(o,t),a=Cf(a),a=tg(a,t),a=ng(a,t),o=ig(o),a=ig(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===cf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===cf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=x+_+o,w=x+m+a,M=jm(s,s.VERTEX_SHADER,y),C=jm(s,s.FRAGMENT_SHADER,w);s.attachShader(p,M),s.attachShader(p,C),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(E){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(p)||"",D=s.getShaderInfoLog(M)||"",P=s.getShaderInfoLog(C)||"",O=L.trim(),N=D.trim(),k=P.trim(),F=!0,H=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,C);else{let V=eg(s,M,"vertex"),J=eg(s,C,"fragment");at("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+O+`
`+V+`
`+J)}else O!==""?ct("WebGLProgram: Program Info Log:",O):(N===""||k==="")&&(H=!1);H&&(E.diagnostics={runnable:F,programLog:O,vertexShader:{log:N,prefix:_},fragmentShader:{log:k,prefix:m}})}s.deleteShader(M),s.deleteShader(C),g=new Hr(s,p),v=ES(s,p)}let g;this.getUniforms=function(){return g===void 0&&b(this),g};let v;this.getAttributes=function(){return v===void 0&&b(this),v};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(p,gS)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=xS++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=C,this}var BS=0,Rf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Pf(e),t.set(e,n)),n}},Pf=class{constructor(e){this.id=BS++,this.code=e,this.usedTimes=0}};function kS(i){return i===Ss||i===ha||i===ua}function zS(i,e,t,n,s,r){let o=new Ro,a=new Rf,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(g){return c.add(g),g===0?"uv":`uv${g}`}function p(g,v,A,E,L,D){let P=E.fog,O=L.geometry,N=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?E.environment:null,k=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,F=e.get(g.envMap||N,k),H=f[g.type],V=n.precision;g.precision!==null&&(V=n.getMaxPrecision(g.precision),V!==g.precision&&ct("WebGLProgram.getParameters:",g.precision,"not supported, using",V,"instead."));let J=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ue=J!==void 0?J.length:0,Ee=0;O.morphAttributes.position!==void 0&&(Ee=1),O.morphAttributes.normal!==void 0&&(Ee=2),O.morphAttributes.color!==void 0&&(Ee=3);let et,te,xe,De;if(H){let Be=Ui[H];et=Be.vertexShader,te=Be.fragmentShader}else{et=g.vertexShader,te=g.fragmentShader;let Be=a.getVertexShaderStage(g),ut=a.getFragmentShaderStage(g);a.update(g,Be,ut),xe=Be.id,De=ut.id}let ze=i.getRenderTarget(),Ae=i.state.buffers.depth.getReversed(),Oe=L.isInstancedMesh===!0,j=L.isBatchedMesh===!0,K=!!g.map,ne=!!g.matcap,Z=!!F,W=Z&&F.isPMREMTexture===!0,se=!!g.aoMap,Y=!!g.lightMap,ie=!!g.bumpMap&&g.wireframe===!1,de=!!g.normalMap,Re=!!g.displacementMap,Te=!!g.emissiveMap,Ze=!!g.metalnessMap,le=!!g.roughnessMap,ye=g.anisotropy>0,I=g.clearcoat>0,st=g.diffuseRoughness>0,Le=g.dispersion>0,We=g.retroreflectivity>0,fe=g.iridescence>0,tt=g.sheen>0,Ie=g.transmission>0,Ge=ye&&!!g.anisotropyMap,R=I&&!!g.clearcoatMap,S=I&&!!g.clearcoatNormalMap,X=I&&!!g.clearcoatRoughnessMap,pe=st&&!!g.diffuseRoughnessMap,ce=fe&&!!g.iridescenceMap,Ce=fe&&!!g.iridescenceThicknessMap,Pe=tt&&!!g.sheenColorMap,ae=tt&&!!g.sheenRoughnessMap,re=!!g.specularMap,Se=!!g.specularColorMap,Ve=!!g.specularIntensityMap,U=Ie&&!!g.transmissionMap,oe=Ie&&!!g.thicknessMap,me=!!g.gradientMap,be=!!g.alphaMap,we=g.alphaTest>0,Fe=!!g.alphaHash,ot=!!g.extensions,ge=ti;g.toneMapped&&(ze===null||ze.isXRRenderTarget===!0)&&(ge=i.toneMapping);let dt=W?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Ye={shaderID:H,shaderType:g.type,shaderName:g.name,vertexShader:et,fragmentShader:te,defines:g.defines,customVertexShaderID:xe,customFragmentShaderID:De,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:V,batching:j,batchingColor:j&&L._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&L.instanceColor!==null,instancingMorph:Oe&&L.morphTexture!==null,outputColorSpace:ze===null?i.outputColorSpace:ze.isXRRenderTarget===!0?ze.texture.colorSpace:bt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:K,matcap:ne,envMap:Z,envMapMode:Z&&F.mapping,envMapPMREM:W,envMapMaxLod:W?dt.length-1:null,envMapSize:W?dt[0].width:null,aoMap:se,lightMap:Y,bumpMap:ie,normalMap:de,displacementMap:Re,emissiveMap:Te,normalMapObjectSpace:de&&g.normalMapType===ym,normalMapTangentSpace:de&&g.normalMapType===fa,packedNormalMap:de&&g.normalMapType===fa&&kS(g.normalMap.format),metalnessMap:Ze,roughnessMap:le,anisotropy:ye,anisotropyMap:Ge,clearcoat:I,clearcoatMap:R,clearcoatNormalMap:S,clearcoatRoughnessMap:X,diffuseRoughness:st,diffuseRoughnessMap:pe,dispersion:Le,retroreflection:We,iridescence:fe,iridescenceMap:ce,iridescenceThicknessMap:Ce,sheen:tt,sheenColorMap:Pe,sheenRoughnessMap:ae,specularMap:re,specularColorMap:Se,specularIntensityMap:Ve,transmission:Ie,transmissionMap:U,thicknessMap:oe,gradientMap:me,opaque:g.transparent===!1&&g.blending===Gr&&g.alphaToCoverage===!1,alphaMap:be,alphaTest:we,alphaHash:Fe,combine:g.combine,mapUv:K&&d(g.map.channel),aoMapUv:se&&d(g.aoMap.channel),lightMapUv:Y&&d(g.lightMap.channel),bumpMapUv:ie&&d(g.bumpMap.channel),normalMapUv:de&&d(g.normalMap.channel),displacementMapUv:Re&&d(g.displacementMap.channel),emissiveMapUv:Te&&d(g.emissiveMap.channel),metalnessMapUv:Ze&&d(g.metalnessMap.channel),roughnessMapUv:le&&d(g.roughnessMap.channel),anisotropyMapUv:Ge&&d(g.anisotropyMap.channel),clearcoatMapUv:R&&d(g.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&d(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pe&&d(g.diffuseRoughnessMap.channel),iridescenceMapUv:ce&&d(g.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&d(g.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&d(g.sheenColorMap.channel),sheenRoughnessMapUv:ae&&d(g.sheenRoughnessMap.channel),specularMapUv:re&&d(g.specularMap.channel),specularColorMapUv:Se&&d(g.specularColorMap.channel),specularIntensityMapUv:Ve&&d(g.specularIntensityMap.channel),transmissionMapUv:U&&d(g.transmissionMap.channel),thicknessMapUv:oe&&d(g.thicknessMap.channel),alphaMapUv:be&&d(g.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(de||ye),vertexNormals:!!O.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!O.attributes.uv&&(K||be),fog:!!P,useFog:g.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||O.attributes.normal===void 0&&de===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Ae,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:Ee,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(Be=>Be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:ge,decodeVideoTexture:K&&g.map.isVideoTexture===!0&&bt.getTransfer(g.map.colorSpace)===Pt,decodeVideoTextureEmissive:Te&&g.emissiveMap.isVideoTexture===!0&&bt.getTransfer(g.emissiveMap.colorSpace)===Pt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===un,flipSided:g.side===nn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:ot&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ot&&g.extensions.multiDraw===!0||j)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ye.vertexUv1s=c.has(1),Ye.vertexUv2s=c.has(2),Ye.vertexUv3s=c.has(3),c.clear(),Ye}function _(g){let v=[];if(g.shaderID?v.push(g.shaderID):(v.push(g.customVertexShaderID),v.push(g.customFragmentShaderID)),g.defines!==void 0)for(let A in g.defines)v.push(A),v.push(g.defines[A]);return g.isRawShaderMaterial===!1&&(m(v,g),x(v,g)),v.push(g.customProgramCacheKey),v.join()}function m(g,v){g.push(v.precision),g.push(v.outputColorSpace),g.push(v.envMapMode),g.push(v.envMapPMREM),g.push(v.envMapMaxLod),g.push(v.envMapSize),g.push(v.mapUv),g.push(v.alphaMapUv),g.push(v.lightMapUv),g.push(v.aoMapUv),g.push(v.bumpMapUv),g.push(v.normalMapUv),g.push(v.displacementMapUv),g.push(v.emissiveMapUv),g.push(v.metalnessMapUv),g.push(v.roughnessMapUv),g.push(v.anisotropyMapUv),g.push(v.clearcoatMapUv),g.push(v.clearcoatNormalMapUv),g.push(v.clearcoatRoughnessMapUv),g.push(v.diffuseRoughnessMapUv),g.push(v.iridescenceMapUv),g.push(v.iridescenceThicknessMapUv),g.push(v.sheenColorMapUv),g.push(v.sheenRoughnessMapUv),g.push(v.specularMapUv),g.push(v.specularColorMapUv),g.push(v.specularIntensityMapUv),g.push(v.transmissionMapUv),g.push(v.thicknessMapUv),g.push(v.combine),g.push(v.fogExp2),g.push(v.sizeAttenuation),g.push(v.morphTargetsCount),g.push(v.numSunLights),g.push(v.numDirLights),g.push(v.numPointLights),g.push(v.numSpotLights),g.push(v.numSpotLightMaps),g.push(v.numHemiLights),g.push(v.numRectAreaLights),g.push(v.numSunLightShadows),g.push(v.numDirLightShadows),g.push(v.numPointLightShadows),g.push(v.numSpotLightShadows),g.push(v.numSpotLightShadowsWithMaps),g.push(v.numLightProbeGrids),g.push(v.shadowMapType),g.push(v.toneMapping),g.push(v.numClippingPlanes),g.push(v.numClipIntersection),g.push(v.depthPacking)}function x(g,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function y(g){let v=f[g.type],A;if(v){let E=Ui[v];A=km.clone(E.uniforms)}else A=g.uniforms;return A}function w(g,v){let A=h.get(v);return A!==void 0?++A.usedTimes:(A=new OS(i,v,g,s),l.push(A),h.set(v,A)),A}function M(g){if(--g.usedTimes===0){let v=l.indexOf(g);l[v]=l[l.length-1],l.pop(),h.delete(g.cacheKey),g.destroy()}}function C(g){a.remove(g)}function b(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:y,acquireProgram:w,releaseProgram:M,releaseShaderCache:C,programs:l,dispose:b}}function GS(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function VS(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function rg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function og(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,_,m,x){let y=i[e];return y===void 0?(y={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:_,renderOrder:f.renderOrder,z:m,group:x},i[e]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=p,y.materialVariant=o(f),y.groupOrder=_,y.renderOrder=f.renderOrder,y.z=m,y.group=x),e++,y}function c(f,d,p,_,m,x,y){y.reversedDepth===!0&&(m=-m);let w=a(f,d,p,_,m,x);p.transmission>0?n.push(w):p.transparent===!0?s.push(w):t.push(w)}function l(f,d,p,_,m,x){let y=a(f,d,p,_,m,x);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):t.unshift(y)}function h(f,d){t.length>1&&t.sort(f||VS),n.length>1&&n.sort(d||rg),s.length>1&&s.sort(d||rg)}function u(){for(let f=e,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function HS(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new og,i.set(n,[o])):s>=r.length?(o=new og,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function WS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new B,color:new it};break;case"SpotLight":t={position:new B,direction:new B,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new it,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new it,groundColor:new it};break;case"RectAreaLight":t={color:new it,position:new B,halfWidth:new B,halfHeight:new B};break}return i[e.id]=t,t}}}function XS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var qS=0;function YS(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function $S(i){let e=new WS,t=XS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new B,r=new Tt,o=new Tt;function a(l){let h=0,u=0,f=0,d=0,p=0,_=0,m=0,x=0,y=0,w=0,M=0,C=0,b=0,g=0,v=0,A=0;l.sort(YS);for(let L=0,D=l.length;L<D;L++){let P=l[L],O=P.color,N=P.intensity,k=P.distance,F=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ss?F=P.shadow.map.texture:F=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=O.r*N,u+=O.g*N,f+=O.b*N;else if(P.isSunLight){let H=e.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let V=P.shadow,J=t.get(P);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[p]=J,n.sunShadowMap[p]=F;let ue=V.getViewportCount();for(let Ee=0;Ee<ue;Ee++)n.sunShadowMatrix[_+Ee]=V.getMatrix(Ee),n.sunShadowCascade[_+Ee]=V._cascadeData[Ee];_+=ue,p++}n.sun[d]=H,d++}else if(P.isDirectionalLight){let H=e.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let V=P.shadow,J=t.get(P);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,n.directionalShadow[m]=J,n.directionalShadowMap[m]=F,n.directionalShadowMatrix[m]=P.shadow.matrix,C++}n.directional[m]=H,m++}else if(P.isSpotLight){let H=e.get(P);H.position.setFromMatrixPosition(P.matrixWorld),H.color.copy(O).multiplyScalar(N),H.distance=k,H.coneCos=Math.cos(P.angle),H.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),H.decay=P.decay,n.spot[y]=H;let V=P.shadow;if(P.map&&(n.spotLightMap[v]=P.map,v++,V.updateMatrices(P),P.castShadow&&A++),n.spotLightMatrix[y]=V.matrix,P.castShadow){let J=t.get(P);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,n.spotShadow[y]=J,n.spotShadowMap[y]=F,g++}y++}else if(P.isRectAreaLight){let H=e.get(P);H.color.copy(O).multiplyScalar(N),H.halfWidth.set(P.width*.5,0,0),H.halfHeight.set(0,P.height*.5,0),n.rectArea[w]=H,w++}else if(P.isPointLight){let H=e.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),H.distance=P.distance,H.decay=P.decay,P.castShadow){let V=P.shadow,J=t.get(P);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,J.shadowCameraNear=V.camera.near,J.shadowCameraFar=V.camera.far,n.pointShadow[x]=J,n.pointShadowMap[x]=F,n.pointShadowMatrix[x]=P.shadow.matrix,b++}n.point[x]=H,x++}else if(P.isHemisphereLight){let H=e.get(P);H.skyColor.copy(P.color).multiplyScalar(N),H.groundColor.copy(P.groundColor).multiplyScalar(N),n.hemi[M]=H,M++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ke.LTC_FLOAT_1,n.rectAreaLTC2=ke.LTC_FLOAT_2):(n.rectAreaLTC1=ke.LTC_HALF_1,n.rectAreaLTC2=ke.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let E=n.hash;(E.sunLength!==d||E.directionalLength!==m||E.pointLength!==x||E.spotLength!==y||E.rectAreaLength!==w||E.hemiLength!==M||E.numSunShadows!==p||E.numDirectionalShadows!==C||E.numPointShadows!==b||E.numSpotShadows!==g||E.numSpotMaps!==v)&&(n.sun.length=d,n.directional.length=m,n.spot.length=y,n.rectArea.length=w,n.point.length=x,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+v-A,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=A,E.sunLength=d,E.directionalLength=m,E.pointLength=x,E.spotLength=y,E.rectAreaLength=w,E.hemiLength=M,E.numSunShadows=p,E.numDirectionalShadows=C,E.numPointShadows=b,E.numSpotShadows=g,E.numSpotMaps=v,n.version=qS++)}function c(l,h){let u=0,f=0,d=0,p=0,_=0,m=0,x=h.matrixWorldInverse;for(let y=0,w=l.length;y<w;y++){let M=l[y];if(M.isSunLight){let C=n.sun[u];C.direction.setFromMatrixPosition(M.matrixWorld),C.direction.transformDirection(x),u++}else if(M.isDirectionalLight){let C=n.directional[f];C.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(x),f++}else if(M.isSpotLight){let C=n.spot[p];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(x),C.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(x),p++}else if(M.isRectAreaLight){let C=n.rectArea[_];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(x),o.identity(),r.copy(M.matrixWorld),r.premultiply(x),o.extractRotation(r),C.halfWidth.set(M.width*.5,0,0),C.halfHeight.set(0,M.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){let C=n.point[d];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(x),d++}else if(M.isHemisphereLight){let C=n.hemi[m];C.direction.setFromMatrixPosition(M.matrixWorld),C.direction.transformDirection(x),m++}}}return{setup:a,setupView:c,state:n}}function ag(i){let e=new $S(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function c(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function l(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function JS(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new ag(i),e.set(s,[a])):r>=o.length?(a=new ag(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var ZS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,KS=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,jS=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],QS=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],cg=new Tt,pa=new B,bf=new B;function eb(i,e,t){let n=new ds,s=new ve,r=new ve,o=new Bt,a=new Yc,c=new $c,l={},h=t.maxTextureSize,u={[ys]:nn,[nn]:ys,[un]:un},f=new Zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:ZS,fragmentShader:KS}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Nt;p.setAttribute("position",new Vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new _t(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ys;let x=this.type;this.render=function(b,g,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Kp&&(ct("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ys);let A=i.getRenderTarget(),E=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),D=i.state;D.setBlending($s),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let P=x!==this.type;P&&g.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(N=>N.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,N=b.length;O<N;O++){let k=b[O],F=k.shadow;if(F===void 0){ct("WebGLShadowMap:",k,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let H=F.getFrameExtents();s.multiply(H),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,F.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=V,F.map===null||P===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===zr){if(k.isPointLight){ct("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new _n(s.x,s.y,{format:Ss,type:Bn,minFilter:xn,magFilter:xn,generateMipmaps:!1}),F.map.texture.name=k.name+".shadowMap",F.map.depthTexture=new Qi(s.x,s.y,Xn),F.map.depthTexture.name=k.name+".shadowMapDepth",F.map.depthTexture.format=Ai,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=qt,F.map.depthTexture.magFilter=qt}else k.isPointLight?(F.map=new ga(s.x),F.map.depthTexture=new Bo(s.x,pi)):(F.map=new _n(s.x,s.y),F.map.depthTexture=new Qi(s.x,s.y,pi)),F.map.depthTexture.name=k.name+".shadowMap",F.map.depthTexture.format=Ai,this.type===Ys?(F.map.depthTexture.compareFunction=V?of:rf,F.map.depthTexture.minFilter=xn,F.map.depthTexture.magFilter=xn):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=qt,F.map.depthTexture.magFilter=qt);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let J=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();k.isPointLight!==!0&&F.updateMatrices(k,v);let ue=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:v.layers;for(let Ee=0;Ee<J;Ee++){let et=F.getCamera(Ee);if(k.isPointLight){let te=F.camera,xe=F.matrix,De=k.distance||te.far;De!==te.far&&(te.far=De,te.updateProjectionMatrix()),pa.setFromMatrixPosition(k.matrixWorld),te.position.copy(pa),bf.copy(te.position),bf.add(jS[Ee]),te.up.copy(QS[Ee]),te.lookAt(bf),te.updateMatrixWorld(),xe.makeTranslation(-pa.x,-pa.y,-pa.z),cg.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),F._frustum.setFromProjectionMatrix(cg,te.coordinateSystem,te.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,Ee),i.clear();else{Ee===0&&(i.setRenderTarget(F.map),i.clear());let te=F.getViewport(Ee);o.set(r.x*te.x,r.y*te.y,r.x*te.z,r.y*te.w),D.viewport(o)}n=F.getFrustum(Ee),M(g,v,et,k,ue,this.type)}F.isPointLightShadow!==!0&&this.type===zr&&y(F,v),F.needsUpdate=!1}x=this.type,m.needsUpdate=!1,i.setRenderTarget(A,E,L)};function y(b,g){let v=e.update(_);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new _n(s.x,s.y,{format:Ss,type:Bn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(g,null,v,f,_,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(g,null,v,d,_,null)}function w(b,g,v,A){let E=null,L=v.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)E=L;else if(E=v.isPointLight===!0?c:a,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let D=E.uuid,P=g.uuid,O=l[D];O===void 0&&(O={},l[D]=O);let N=O[P];N===void 0&&(N=E.clone(),O[P]=N,g.addEventListener("dispose",C)),E=N}if(E.visible=g.visible,E.wireframe=g.wireframe,A===zr?E.side=g.shadowSide!==null?g.shadowSide:g.side:E.side=g.shadowSide!==null?g.shadowSide:u[g.side],E.alphaMap=g.alphaMap,E.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,E.map=g.map,E.clipShadows=g.clipShadows,E.clippingPlanes=g.clippingPlanes,E.clipIntersection=g.clipIntersection,E.displacementMap=g.displacementMap,E.displacementScale=g.displacementScale,E.displacementBias=g.displacementBias,E.wireframeLinewidth=g.wireframeLinewidth,E.linewidth=g.linewidth,v.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let D=i.properties.get(E);D.light=v}return E}function M(b,g,v,A,E,L){if(b.visible===!1)return;if(b.layers.test(E)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&L===zr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,b.matrixWorld);let O=e.update(b),N=b.material;if(Array.isArray(N)){let k=O.groups;for(let F=0,H=k.length;F<H;F++){let V=k[F],J=N[V.materialIndex];if(J&&J.visible){let ue=w(b,J,A,L);b.onBeforeShadow(i,b,g,v,O,ue,V),i.renderBufferDirect(v,null,O,ue,b,V),b.onAfterShadow(i,b,g,v,O,ue,V)}}}else if(N.visible){let k=w(b,N,A,L);b.onBeforeShadow(i,b,g,v,O,k,null),i.renderBufferDirect(v,null,O,k,b,null),b.onAfterShadow(i,b,g,v,O,k,null)}}let P=b.children;for(let O=0,N=P.length;O<N;O++)M(P[O],g,v,A,E,L)}function C(b){b.target.removeEventListener("dispose",C);for(let v in l){let A=l[v],E=b.target.uuid;E in A&&(A[E].dispose(),delete A[E])}}}function tb(i,e){function t(){let U=!1,oe=new Bt,me=null,be=new Bt(0,0,0,0);return{setMask:function(we){me!==we&&!U&&(i.colorMask(we,we,we,we),me=we)},setLocked:function(we){U=we},setClear:function(we,Fe,ot,ge,dt){dt===!0&&(we*=ge,Fe*=ge,ot*=ge),oe.set(we,Fe,ot,ge),be.equals(oe)===!1&&(i.clearColor(we,Fe,ot,ge),be.copy(oe))},reset:function(){U=!1,me=null,be.set(-1,0,0,0)}}}function n(){let U=!1,oe=!1,me=null,be=null,we=null;return{setReversed:function(Fe){if(oe!==Fe){let ot=e.get("EXT_clip_control");Fe?ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.ZERO_TO_ONE_EXT):ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.NEGATIVE_ONE_TO_ONE_EXT),oe=Fe;let ge=we;we=null,this.setClear(ge)}},getReversed:function(){return oe},setTest:function(Fe){Fe?Ae(i.DEPTH_TEST):Oe(i.DEPTH_TEST)},setMask:function(Fe){me!==Fe&&!U&&(i.depthMask(Fe),me=Fe)},setFunc:function(Fe){if(oe&&(Fe=Im[Fe]),be!==Fe){switch(Fe){case Ec:i.depthFunc(i.NEVER);break;case Ac:i.depthFunc(i.ALWAYS);break;case Cc:i.depthFunc(i.LESS);break;case Pr:i.depthFunc(i.LEQUAL);break;case Rc:i.depthFunc(i.EQUAL);break;case Pc:i.depthFunc(i.GEQUAL);break;case Ic:i.depthFunc(i.GREATER);break;case Lc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}be=Fe}},setLocked:function(Fe){U=Fe},setClear:function(Fe){we!==Fe&&(we=Fe,oe&&(Fe=1-Fe),i.clearDepth(Fe))},reset:function(){U=!1,me=null,be=null,we=null,oe=!1}}}function s(){let U=!1,oe=null,me=null,be=null,we=null,Fe=null,ot=null,ge=null,dt=null;return{setTest:function(Ye){U||(Ye?Ae(i.STENCIL_TEST):Oe(i.STENCIL_TEST))},setMask:function(Ye){oe!==Ye&&!U&&(i.stencilMask(Ye),oe=Ye)},setFunc:function(Ye,Be,ut){(me!==Ye||be!==Be||we!==ut)&&(i.stencilFunc(Ye,Be,ut),me=Ye,be=Be,we=ut)},setOp:function(Ye,Be,ut){(Fe!==Ye||ot!==Be||ge!==ut)&&(i.stencilOp(Ye,Be,ut),Fe=Ye,ot=Be,ge=ut)},setLocked:function(Ye){U=Ye},setClear:function(Ye){dt!==Ye&&(i.clearStencil(Ye),dt=Ye)},reset:function(){U=!1,oe=null,me=null,be=null,we=null,Fe=null,ot=null,ge=null,dt=null}}}let r=new t,o=new n,a=new s,c={},l=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],_=null,m=!1,x=null,y=null,w=null,M=null,C=null,b=null,g=null,v=new it(0,0,0),A=0,E=!1,L=null,D=null,P=null,O=null,N=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,H=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(V)[1]),F=H>=1):V.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),F=H>=2);let J=null,ue={},Ee=i.getParameter(i.SCISSOR_BOX),et=i.getParameter(i.VIEWPORT),te=new Bt().fromArray(Ee),xe=new Bt().fromArray(et);function De(U,oe,me,be){let we=new Uint8Array(4),Fe=i.createTexture();i.bindTexture(U,Fe),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ot=0;ot<me;ot++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(oe,0,i.RGBA,1,1,be,0,i.RGBA,i.UNSIGNED_BYTE,we):i.texImage2D(oe+ot,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,we);return Fe}let ze={};ze[i.TEXTURE_2D]=De(i.TEXTURE_2D,i.TEXTURE_2D,1),ze[i.TEXTURE_CUBE_MAP]=De(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ze[i.TEXTURE_2D_ARRAY]=De(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ze[i.TEXTURE_3D]=De(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Ae(i.DEPTH_TEST),o.setFunc(Pr),de(!1),Re(Ou),Ae(i.CULL_FACE),Y($s);function Ae(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function Oe(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function j(U,oe){return U===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===oe&&f[i.READ_FRAMEBUFFER]===oe?!1:(i.bindFramebuffer(i.FRAMEBUFFER,oe),f[i.DRAW_FRAMEBUFFER]=oe,f[i.READ_FRAMEBUFFER]=oe,!0):f[U]===oe?!1:(i.bindFramebuffer(U,oe),f[U]=oe,!0)}function K(U){return U===i.FRAMEBUFFER&&(U=i.DRAW_FRAMEBUFFER),f[U]||null}function ne(U,oe){let me=p,be=!1;if(U){me=d.get(oe),me===void 0&&(me=[],d.set(oe,me));let we=U.textures;if(me.length!==we.length||me[0]!==i.COLOR_ATTACHMENT0){for(let Fe=0,ot=we.length;Fe<ot;Fe++)me[Fe]=i.COLOR_ATTACHMENT0+Fe;me.length=we.length,be=!0}}else me[0]!==i.BACK&&(me[0]=i.BACK,be=!0);be&&i.drawBuffers(me)}function Z(U){return _!==U?(i.useProgram(U),_=U,!0):!1}let W={[Js]:i.FUNC_ADD,[Qp]:i.FUNC_SUBTRACT,[em]:i.FUNC_REVERSE_SUBTRACT};W[tm]=i.MIN,W[nm]=i.MAX;let se={[im]:i.ZERO,[sm]:i.ONE,[rm]:i.SRC_COLOR,[Gu]:i.SRC_ALPHA,[um]:i.SRC_ALPHA_SATURATE,[lm]:i.DST_COLOR,[am]:i.DST_ALPHA,[om]:i.ONE_MINUS_SRC_COLOR,[Vu]:i.ONE_MINUS_SRC_ALPHA,[hm]:i.ONE_MINUS_DST_COLOR,[cm]:i.ONE_MINUS_DST_ALPHA,[fm]:i.CONSTANT_COLOR,[dm]:i.ONE_MINUS_CONSTANT_COLOR,[pm]:i.CONSTANT_ALPHA,[mm]:i.ONE_MINUS_CONSTANT_ALPHA};function Y(U,oe,me,be,we,Fe,ot,ge,dt,Ye){if(U===$s){m===!0&&(Oe(i.BLEND),m=!1);return}if(m===!1&&(Ae(i.BLEND),m=!0),U!==jp){if(U!==x||Ye!==E){if((y!==Js||C!==Js)&&(i.blendEquation(i.FUNC_ADD),y=Js,C=Js),Ye)switch(U){case Gr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bu:i.blendFunc(i.ONE,i.ONE);break;case ku:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:at("WebGLState: Invalid blending: ",U);break}else switch(U){case Gr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ku:at("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zu:at("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:at("WebGLState: Invalid blending: ",U);break}w=null,M=null,b=null,g=null,v.set(0,0,0),A=0,x=U,E=Ye}return}we=we||oe,Fe=Fe||me,ot=ot||be,(oe!==y||we!==C)&&(i.blendEquationSeparate(W[oe],W[we]),y=oe,C=we),(me!==w||be!==M||Fe!==b||ot!==g)&&(i.blendFuncSeparate(se[me],se[be],se[Fe],se[ot]),w=me,M=be,b=Fe,g=ot),(ge.equals(v)===!1||dt!==A)&&(i.blendColor(ge.r,ge.g,ge.b,dt),v.copy(ge),A=dt),x=U,E=!1}function ie(U,oe){U.side===un?Oe(i.CULL_FACE):Ae(i.CULL_FACE);let me=U.side===nn;oe&&(me=!me),de(me),U.blending===Gr&&U.transparent===!1?Y($s):Y(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let be=U.stencilWrite;a.setTest(be),be&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ze(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Ae(i.SAMPLE_ALPHA_TO_COVERAGE):Oe(i.SAMPLE_ALPHA_TO_COVERAGE)}function de(U){L!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),L=U)}function Re(U){U!==Jp?(Ae(i.CULL_FACE),U!==D&&(U===Ou?i.cullFace(i.BACK):U===Zp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Oe(i.CULL_FACE),D=U}function Te(U){U!==P&&(F&&i.lineWidth(U),P=U)}function Ze(U,oe,me){U?(Ae(i.POLYGON_OFFSET_FILL),(O!==oe||N!==me)&&(O=oe,N=me,o.getReversed()&&(oe=-oe,me=-me),i.polygonOffset(oe,me))):Oe(i.POLYGON_OFFSET_FILL)}function le(U){U?Ae(i.SCISSOR_TEST):Oe(i.SCISSOR_TEST)}function ye(U){U===void 0&&(U=i.TEXTURE0+k-1),J!==U&&(i.activeTexture(U),J=U)}function I(U,oe,me){me===void 0&&(J===null?me=i.TEXTURE0+k-1:me=J);let be=ue[me];be===void 0&&(be={type:void 0,texture:void 0},ue[me]=be),(be.type!==U||be.texture!==oe)&&(J!==me&&(i.activeTexture(me),J=me),i.bindTexture(U,oe||ze[U]),be.type=U,be.texture=oe)}function st(){let U=ue[J];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Le(){try{i.compressedTexImage2D(...arguments)}catch(U){at("WebGLState:",U)}}function We(){try{i.compressedTexImage3D(...arguments)}catch(U){at("WebGLState:",U)}}function fe(){try{i.texSubImage2D(...arguments)}catch(U){at("WebGLState:",U)}}function tt(){try{i.texSubImage3D(...arguments)}catch(U){at("WebGLState:",U)}}function Ie(){try{i.compressedTexSubImage2D(...arguments)}catch(U){at("WebGLState:",U)}}function Ge(){try{i.compressedTexSubImage3D(...arguments)}catch(U){at("WebGLState:",U)}}function R(){try{i.texStorage2D(...arguments)}catch(U){at("WebGLState:",U)}}function S(){try{i.texStorage3D(...arguments)}catch(U){at("WebGLState:",U)}}function X(){try{i.texImage2D(...arguments)}catch(U){at("WebGLState:",U)}}function pe(){try{i.texImage3D(...arguments)}catch(U){at("WebGLState:",U)}}function ce(U){return u[U]!==void 0?u[U]:i.getParameter(U)}function Ce(U,oe){u[U]!==oe&&(i.pixelStorei(U,oe),u[U]=oe)}function Pe(U){te.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),te.copy(U))}function ae(U){xe.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),xe.copy(U))}function re(U,oe){let me=l.get(oe);me===void 0&&(me=new WeakMap,l.set(oe,me));let be=me.get(U);be===void 0&&(be=i.getUniformBlockIndex(oe,U.name),i.uniformBlockBinding(oe,be,be),me.set(U,be))}function Se(U,oe,me){let we=l.get(oe).get(U);c[we]!==me&&(i.bindBufferBase(i.UNIFORM_BUFFER,we,me),c[we]=me)}function Ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},J=null,ue={},f={},c={},d=new WeakMap,p=[],_=null,m=!1,x=null,y=null,w=null,M=null,C=null,b=null,g=null,v=new it(0,0,0),A=0,E=!1,L=null,D=null,P=null,O=null,N=null,te.set(0,0,i.canvas.width,i.canvas.height),xe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Ae,disable:Oe,bindFramebuffer:j,getBoundFramebuffer:K,drawBuffers:ne,useProgram:Z,setBlending:Y,setMaterial:ie,setFlipSided:de,setCullFace:Re,setLineWidth:Te,setPolygonOffset:Ze,setScissorTest:le,activeTexture:ye,bindTexture:I,unbindTexture:st,compressedTexImage2D:Le,compressedTexImage3D:We,texImage2D:X,texImage3D:pe,pixelStorei:Ce,getParameter:ce,updateUBOMapping:re,uniformBlockBinding:Se,texStorage2D:R,texStorage3D:S,texSubImage2D:fe,texSubImage3D:tt,compressedTexSubImage2D:Ie,compressedTexSubImage3D:Ge,scissor:Pe,viewport:ae,reset:Ve}}function nb(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ve,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,_=new FinalizationRegistry(R=>p.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(R,S){return m?new OffscreenCanvas(R,S):Ao("canvas")}function y(R,S,X){let pe=1,ce=Ge(R);if((ce.width>X||ce.height>X)&&(pe=X/Math.max(ce.width,ce.height)),pe<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Ce=Math.floor(pe*ce.width),Pe=Math.floor(pe*ce.height);f===void 0&&(f=x(Ce,Pe));let ae=S?x(Ce,Pe):f;return ae.width=Ce,ae.height=Pe,ae.getContext("2d").drawImage(R,0,0,Ce,Pe),ct("WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+Ce+"x"+Pe+")."),ae}else return"data"in R&&ct("WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),R;return R}function w(R){return R.type===Xn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function M(R){i.generateMipmap(R)}function C(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(R,S,X,pe,ce,Ce=!1){if(R!==null){if(i[R]!==void 0)return i[R];ct("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Pe;pe&&(Pe=e.get("EXT_texture_norm16"),Pe||ct("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ae=S;if(S===i.RED&&(X===i.FLOAT&&(ae=i.R32F),X===i.HALF_FLOAT&&(ae=i.R16F),X===i.UNSIGNED_BYTE&&(ae=i.R8),X===i.UNSIGNED_SHORT&&Pe&&(ae=Pe.R16_EXT),X===i.SHORT&&Pe&&(ae=Pe.R16_SNORM_EXT)),S===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(ae=i.R8UI),X===i.UNSIGNED_SHORT&&(ae=i.R16UI),X===i.UNSIGNED_INT&&(ae=i.R32UI),X===i.BYTE&&(ae=i.R8I),X===i.SHORT&&(ae=i.R16I),X===i.INT&&(ae=i.R32I)),S===i.RG&&(X===i.FLOAT&&(ae=i.RG32F),X===i.HALF_FLOAT&&(ae=i.RG16F),X===i.UNSIGNED_BYTE&&(ae=i.RG8),X===i.UNSIGNED_SHORT&&Pe&&(ae=Pe.RG16_EXT),X===i.SHORT&&Pe&&(ae=Pe.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(ae=i.RG8UI),X===i.UNSIGNED_SHORT&&(ae=i.RG16UI),X===i.UNSIGNED_INT&&(ae=i.RG32UI),X===i.BYTE&&(ae=i.RG8I),X===i.SHORT&&(ae=i.RG16I),X===i.INT&&(ae=i.RG32I)),S===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(ae=i.RGB8UI),X===i.UNSIGNED_SHORT&&(ae=i.RGB16UI),X===i.UNSIGNED_INT&&(ae=i.RGB32UI),X===i.BYTE&&(ae=i.RGB8I),X===i.SHORT&&(ae=i.RGB16I),X===i.INT&&(ae=i.RGB32I)),S===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(ae=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(ae=i.RGBA16UI),X===i.UNSIGNED_INT&&(ae=i.RGBA32UI),X===i.BYTE&&(ae=i.RGBA8I),X===i.SHORT&&(ae=i.RGBA16I),X===i.INT&&(ae=i.RGBA32I)),S===i.RGB&&(X===i.UNSIGNED_SHORT&&Pe&&(ae=Pe.RGB16_EXT),X===i.SHORT&&Pe&&(ae=Pe.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(ae=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(ae=i.R11F_G11F_B10F)),S===i.RGBA){let re=Ce?Eo:bt.getTransfer(ce);X===i.FLOAT&&(ae=i.RGBA32F),X===i.HALF_FLOAT&&(ae=i.RGBA16F),X===i.UNSIGNED_BYTE&&(ae=re===Pt?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&Pe&&(ae=Pe.RGBA16_EXT),X===i.SHORT&&Pe&&(ae=Pe.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(ae=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(ae=i.RGB5_A1)}return(ae===i.R16F||ae===i.R32F||ae===i.RG16F||ae===i.RG32F||ae===i.RGBA16F||ae===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function g(R,S){let X;return R?S===null||S===pi||S===Zs?X=i.DEPTH24_STENCIL8:S===Xn?X=i.DEPTH32F_STENCIL8:S===Vr&&(X=i.DEPTH24_STENCIL8,ct("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===pi||S===Zs?X=i.DEPTH_COMPONENT24:S===Xn?X=i.DEPTH_COMPONENT32F:S===Vr&&(X=i.DEPTH_COMPONENT16),X}function v(R,S){return w(R)===!0||R.isFramebufferTexture&&R.minFilter!==qt&&R.minFilter!==xn?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function A(R){let S=new WeakRef(R);n.get(R).__ref=S,p.add(S),_.register(R,S,S)}function E(R){let S=n.get(R).__ref;S!==void 0&&(p.delete(S),_.unregister(S))}function L(R){P(R.target)}function D(R){O(R.target)}function P(R){R.removeEventListener("dispose",L),E(R),k(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function O(R){R.removeEventListener("dispose",D),E(R),H(R)}function N(){for(let R of p){let S=R.deref();S!==void 0&&(S.isRenderTarget===!0?O(S):P(S))}p.clear(),u.clear()}function k(R){let S=n.get(R);if(S.__webglInit===void 0)return;let X=R.source,pe=d.get(X);if(pe){let ce=pe[S.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&F(R),Object.keys(pe).length===0&&d.delete(X)}n.remove(R)}function F(R){let S=n.get(R);i.deleteTexture(S.__webglTexture);let X=R.source,pe=d.get(X);delete pe[S.__cacheKey],o.memory.textures--}function H(R){let S=n.get(R);S.__depthDisposeCallback&&S.__depthDisposeCallback();let X=R.depthTexture;if(X&&X.renderTarget===R&&P(X),R.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(S.__webglFramebuffer[ce]))for(let Ce=0;Ce<S.__webglFramebuffer[ce].length;Ce++)i.deleteFramebuffer(S.__webglFramebuffer[ce][Ce]);else i.deleteFramebuffer(S.__webglFramebuffer[ce]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[ce])}else{if(Array.isArray(S.__webglFramebuffer))for(let ce=0;ce<S.__webglFramebuffer.length;ce++)i.deleteFramebuffer(S.__webglFramebuffer[ce]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ce=0;ce<S.__webglColorRenderbuffer.length;ce++)S.__webglColorRenderbuffer[ce]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[ce]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let pe=R.textures;for(let ce=0,Ce=pe.length;ce<Ce;ce++){let Pe=n.get(pe[ce]);Pe.__webglTexture&&(i.deleteTexture(Pe.__webglTexture),o.memory.textures--),n.remove(pe[ce])}n.remove(R)}let V=0;function J(){V=0}function ue(){return V}function Ee(R){V=R}function et(){let R=V;return R>=s.maxTextures&&ct("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,R}function te(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.mipmapsAutoUpdate),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function xe(R,S){let X=n.get(R);if(R.isVideoTexture&&tt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&X.__version!==R.version){let pe=R.image;if(pe===null)ct("WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)ct("WebGLRenderer: Texture marked for update but image is incomplete");else{Y(X,R,S);return}}else R.isExternalTexture&&(X.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+S)}function De(R,S){let X=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){Y(X,R,S);return}else R.isExternalTexture&&(X.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+S)}function ze(R,S){let X=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){Y(X,R,S);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+S)}function Ae(R,S){let X=n.get(R);if(R.version>0&&X.__version!==R.version){ie(X,R,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+S)}let Oe={[Ir]:i.REPEAT,[wi]:i.CLAMP_TO_EDGE,[Dc]:i.MIRRORED_REPEAT},j={[qt]:i.NEAREST,[cl]:i.NEAREST_MIPMAP_NEAREST,[Ku]:i.NEAREST_MIPMAP_LINEAR,[xn]:i.LINEAR,[_m]:i.LINEAR_MIPMAP_NEAREST,[ns]:i.LINEAR_MIPMAP_LINEAR},K={[Sm]:i.NEVER,[af]:i.ALWAYS,[bm]:i.LESS,[rf]:i.LEQUAL,[Tm]:i.EQUAL,[of]:i.GEQUAL,[wm]:i.GREATER,[Em]:i.NOTEQUAL};function ne(R,S){let X=S.magFilter,pe=S.minFilter;if(S.type===Xn&&S.format!==Ai&&S.format!==Di&&e.has("OES_texture_float_linear")===!1&&((X!==qt||pe!==qt&&pe!==cl)&&Ei("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=qt,pe=pe!==qt&&pe!==xn&&S.mipmaps.length>0?cl:qt),i.texParameteri(R,i.TEXTURE_WRAP_S,Oe[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Oe[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Oe[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,j[X]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,j[pe]),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,K[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===qt||S.minFilter!==Ku&&S.minFilter!==ns||S.type===Xn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let ce=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,ce.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Z(R,S){let X=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",L),A(S));let pe=S.source,ce=d.get(pe);ce===void 0&&(ce={},d.set(pe,ce));let Ce=te(S);if(Ce!==R.__cacheKey){ce[Ce]===void 0&&(ce[Ce]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),ce[Ce].usedTimes++;let Pe=ce[R.__cacheKey];Pe!==void 0&&(ce[R.__cacheKey].usedTimes--,Pe.usedTimes===0&&F(S)),R.__cacheKey=Ce,R.__webglTexture=ce[Ce].texture}return X}function W(R,S,X){return Math.floor(Math.floor(R/X)/S)}function se(R,S,X,pe){let Ce=R.updateRanges;if(Ce.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,X,pe,S.data);else{Ce.sort((Ve,U)=>Ve.start-U.start);let Pe=0;for(let Ve=1;Ve<Ce.length;Ve++){let U=Ce[Pe],oe=Ce[Ve],me=U.start+U.count,be=W(oe.start,S.width,4),we=W(U.start,S.width,4);oe.start<=me+1&&be===we&&W(oe.start+oe.count-1,S.width,4)===be?U.count=Math.max(U.count,oe.start+oe.count-U.start):(++Pe,Ce[Pe]=oe)}Ce.length=Pe+1;let ae=t.getParameter(i.UNPACK_ROW_LENGTH),re=t.getParameter(i.UNPACK_SKIP_PIXELS),Se=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let Ve=0,U=Ce.length;Ve<U;Ve++){let oe=Ce[Ve],me=Math.floor(oe.start/4),be=Math.ceil(oe.count/4),we=me%S.width,Fe=Math.floor(me/S.width),ot=be,ge=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,we),t.pixelStorei(i.UNPACK_SKIP_ROWS,Fe),t.texSubImage2D(i.TEXTURE_2D,0,we,Fe,ot,ge,X,pe,S.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ae),t.pixelStorei(i.UNPACK_SKIP_PIXELS,re),t.pixelStorei(i.UNPACK_SKIP_ROWS,Se)}}function Y(R,S,X){let pe=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(pe=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(pe=i.TEXTURE_3D);let ce=Z(R,S),Ce=S.source;t.bindTexture(pe,R.__webglTexture,i.TEXTURE0+X);let Pe=n.get(Ce);if(Ce.version!==Pe.__version||ce===!0){if(t.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let ge=bt.getPrimaries(bt.workingColorSpace),dt=S.colorSpace===is?null:bt.getPrimaries(S.colorSpace),Ye=S.colorSpace===is||ge===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let re=y(S.image,!1,s.maxTextureSize);re=Ie(S,re);let Se=r.convert(S.format,S.colorSpace),Ve=r.convert(S.type),U=b(S.internalFormat,Se,Ve,S.normalized,S.colorSpace,S.isVideoTexture);ne(pe,S);let oe,me=S.mipmaps,be=S.isVideoTexture!==!0,we=Pe.__version===void 0||ce===!0,Fe=Ce.dataReady,ot=v(S,re);if(S.isDepthTexture)U=g(S.format===Di,S.type),we&&(be?t.texStorage2D(i.TEXTURE_2D,1,U,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,U,re.width,re.height,0,Se,Ve,null));else if(S.isDataTexture)if(me.length>0){be&&we&&t.texStorage2D(i.TEXTURE_2D,ot,U,me[0].width,me[0].height);for(let ge=0,dt=me.length;ge<dt;ge++)oe=me[ge],be?Fe&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,oe.width,oe.height,Se,Ve,oe.data):t.texImage2D(i.TEXTURE_2D,ge,U,oe.width,oe.height,0,Se,Ve,oe.data);S.generateMipmaps=!1}else be?(we&&t.texStorage2D(i.TEXTURE_2D,ot,U,re.width,re.height),Fe&&se(S,re,Se,Ve)):t.texImage2D(i.TEXTURE_2D,0,U,re.width,re.height,0,Se,Ve,re.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){be&&we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ot,U,me[0].width,me[0].height,re.depth);for(let ge=0,dt=me.length;ge<dt;ge++)if(oe=me[ge],S.format!==mi)if(Se!==null)if(be){if(Fe)if(S.layerUpdates.size>0){let Ye=gf(oe.width,oe.height,S.format,S.type);for(let Be of S.layerUpdates){let ut=oe.data.subarray(Be*Ye/oe.data.BYTES_PER_ELEMENT,(Be+1)*Ye/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,Be,oe.width,oe.height,1,Se,ut)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,oe.width,oe.height,re.depth,Se,oe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ge,U,oe.width,oe.height,re.depth,0,oe.data,0,0);else ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else be?Fe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,oe.width,oe.height,re.depth,Se,Ve,oe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ge,U,oe.width,oe.height,re.depth,0,Se,Ve,oe.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{be&&we&&t.texStorage2D(i.TEXTURE_2D,ot,U,me[0].width,me[0].height);for(let ge=0,dt=me.length;ge<dt;ge++)oe=me[ge],S.format!==mi?Se!==null?be?Fe&&t.compressedTexSubImage2D(i.TEXTURE_2D,ge,0,0,oe.width,oe.height,Se,oe.data):t.compressedTexImage2D(i.TEXTURE_2D,ge,U,oe.width,oe.height,0,oe.data):ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):be?Fe&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,oe.width,oe.height,Se,Ve,oe.data):t.texImage2D(i.TEXTURE_2D,ge,U,oe.width,oe.height,0,Se,Ve,oe.data)}else if(S.isDataArrayTexture)if(be){if(we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ot,U,re.width,re.height,re.depth),Fe)if(S.layerUpdates.size>0){let ge=gf(re.width,re.height,S.format,S.type);for(let dt of S.layerUpdates){let Ye=re.data.subarray(dt*ge/re.data.BYTES_PER_ELEMENT,(dt+1)*ge/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,dt,re.width,re.height,1,Se,Ve,Ye)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,Se,Ve,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,U,re.width,re.height,re.depth,0,Se,Ve,re.data);else if(S.isData3DTexture)be?(we&&t.texStorage3D(i.TEXTURE_3D,ot,U,re.width,re.height,re.depth),Fe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,Se,Ve,re.data)):t.texImage3D(i.TEXTURE_3D,0,U,re.width,re.height,re.depth,0,Se,Ve,re.data);else if(S.isFramebufferTexture){if(we)if(be)t.texStorage2D(i.TEXTURE_2D,ot,U,re.width,re.height);else{let ge=re.width,dt=re.height;for(let Ye=0;Ye<ot;Ye++)t.texImage2D(i.TEXTURE_2D,Ye,U,ge,dt,0,Se,Ve,null),ge>>=1,dt>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ge=i.canvas;if(ge.getAttribute("content")!=="drawable"&&ge.setAttribute("content","drawable"),re.hasAttribute("drawable")||re.setAttribute("drawable",""),re.parentNode!==ge){ge.appendChild(re),u.add(S),ge.onpaint=ut=>{let Wt=ut.changedElements;for(let mn of u)Wt.includes(mn.image)&&(mn.needsUpdate=!0)},ge.requestPaint();return}let dt;try{dt=ge.getElementImageDefaultSize(re)}catch(ut){if(ut.name!=="InvalidStateError")throw ut;ge.requestPaint();return}let Ye=Math.ceil(dt.width),Be=Math.ceil(dt.height);if(Ye===0||Be===0)return;(we||R.__width!==Ye||R.__height!==Be)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ye,Be,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Ye,R.__height=Be),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,re,{width:Ye,height:Be}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(me.length>0){if(be&&we){let ge=Ge(me[0]);t.texStorage2D(i.TEXTURE_2D,ot,U,ge.width,ge.height)}for(let ge=0,dt=me.length;ge<dt;ge++)oe=me[ge],be?Fe&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Se,Ve,oe):t.texImage2D(i.TEXTURE_2D,ge,U,Se,Ve,oe);S.generateMipmaps=!1}else if(be){if(we){let ge=Ge(re);t.texStorage2D(i.TEXTURE_2D,ot,U,ge.width,ge.height)}Fe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Se,Ve,re)}else t.texImage2D(i.TEXTURE_2D,0,U,Se,Ve,re);w(S)&&S.mipmapsAutoUpdate===!0&&M(pe),Pe.__version=Ce.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function ie(R,S,X){if(S.image.length!==6)return;let pe=Z(R,S),ce=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+X);let Ce=n.get(ce);if(ce.version!==Ce.__version||pe===!0){t.activeTexture(i.TEXTURE0+X);let Pe=bt.getPrimaries(bt.workingColorSpace),ae=S.colorSpace===is?null:bt.getPrimaries(S.colorSpace),re=S.colorSpace===is||Pe===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let Se=S.isCompressedTexture||S.image[0].isCompressedTexture,Ve=S.image[0]&&S.image[0].isDataTexture,U=[];for(let Be=0;Be<6;Be++)!Se&&!Ve?U[Be]=y(S.image[Be],!0,s.maxCubemapSize):U[Be]=Ve?S.image[Be].image:S.image[Be],U[Be]=Ie(S,U[Be]);let oe=U[0],me=r.convert(S.format,S.colorSpace),be=r.convert(S.type),we=b(S.internalFormat,me,be,S.normalized,S.colorSpace),Fe=S.isVideoTexture!==!0,ot=Ce.__version===void 0||pe===!0,ge=ce.dataReady,dt=v(S,oe);ne(i.TEXTURE_CUBE_MAP,S);let Ye;if(S.isDepthTexture){if(we=g(S.format===Di,S.type),ot)if(Fe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,we,oe.width,oe.height);else for(let Be=0;Be<6;Be++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,we,oe.width,oe.height,0,me,be,null)}else if(Se){Fe&&ot&&t.texStorage2D(i.TEXTURE_CUBE_MAP,dt,we,oe.width,oe.height);for(let Be=0;Be<6;Be++){Ye=U[Be].mipmaps;for(let ut=0;ut<Ye.length;ut++){let Wt=Ye[ut];S.format!==mi?me!==null?Fe?ge&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,ut,0,0,Wt.width,Wt.height,me,Wt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,ut,we,Wt.width,Wt.height,0,Wt.data):ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,ut,0,0,Wt.width,Wt.height,me,be,Wt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,ut,we,Wt.width,Wt.height,0,me,be,Wt.data)}}}else{if(Ye=S.mipmaps,Fe&&ot){Ye.length>0&&dt++;let Be=Ge(U[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,dt,we,Be.width,Be.height)}for(let Be=0;Be<6;Be++)if(Ve){Fe?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,U[Be].width,U[Be].height,me,be,U[Be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,we,U[Be].width,U[Be].height,0,me,be,U[Be].data);for(let ut=0;ut<Ye.length;ut++){let mn=Ye[ut].image[Be].image;Fe?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,ut+1,0,0,mn.width,mn.height,me,be,mn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,ut+1,we,mn.width,mn.height,0,me,be,mn.data)}}else{Fe?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,me,be,U[Be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,we,me,be,U[Be]);for(let ut=0;ut<Ye.length;ut++){let Wt=Ye[ut];Fe?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,ut+1,0,0,me,be,Wt.image[Be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,ut+1,we,me,be,Wt.image[Be])}}}w(S)&&S.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),Ce.__version=ce.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function de(R,S,X,pe,ce,Ce){let Pe=r.convert(X.format,X.colorSpace),ae=r.convert(X.type),re=b(X.internalFormat,Pe,ae,X.normalized,X.colorSpace),Se=n.get(S),Ve=n.get(X);if(Ve.__renderTarget=S,!Se.__hasExternalTextures){let U=Math.max(1,S.width>>Ce),oe=Math.max(1,S.height>>Ce);ce===i.TEXTURE_3D||ce===i.TEXTURE_2D_ARRAY?t.texImage3D(ce,Ce,re,U,oe,S.depth,0,Pe,ae,null):t.texImage2D(ce,Ce,re,U,oe,0,Pe,ae,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),fe(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,ce,Ve.__webglTexture,0,We(S)):(ce===i.TEXTURE_2D||ce>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pe,ce,Ve.__webglTexture,Ce),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Re(R,S,X){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer){let pe=S.depthTexture,ce=pe&&pe.isDepthTexture?pe.type:null,Ce=g(S.stencilBuffer,ce),Pe=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;fe(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,We(S),Ce,S.width,S.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,We(S),Ce,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Ce,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pe,i.RENDERBUFFER,R)}else{let pe=S.textures;for(let ce=0;ce<pe.length;ce++){let Ce=pe[ce],Pe=r.convert(Ce.format,Ce.colorSpace),ae=r.convert(Ce.type),re=b(Ce.internalFormat,Pe,ae,Ce.normalized,Ce.colorSpace);fe(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,We(S),re,S.width,S.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,We(S),re,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,re,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Te(R,S,X){let pe=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ce=n.get(S.depthTexture);ce.__renderTarget=S;let Ce=pe?S.depthTexture.image[0]:S.depthTexture.image;(!ce.__webglTexture||Ce.width!==S.width||Ce.height!==S.height)&&(Ce.width=S.width,Ce.height=S.height,S.depthTexture.needsUpdate=!0),pe?Ae(S.depthTexture,0):xe(S.depthTexture,0);let Pe=ce.__webglTexture,ae=We(S),re=pe?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,Se=S.depthTexture.format===Di?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Ai)fe(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Se,re,Pe,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,Se,re,Pe,0);else if(S.depthTexture.format===Di)fe(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Se,re,Pe,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,Se,re,Pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ze(R){let S=n.get(R),X=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let pe=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),pe){let ce=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,pe.removeEventListener("dispose",ce)};pe.addEventListener("dispose",ce),S.__depthDisposeCallback=ce}S.__boundDepthTexture=pe}if(R.depthTexture&&!S.__autoAllocateDepthBuffer)if(X)for(let pe=0;pe<6;pe++)Te(S.__webglFramebuffer[pe],R,pe);else R.texture.mipmaps.length>0?Te(S.__webglFramebuffer[0],R,0):Te(S.__webglFramebuffer,R,0);else if(X){S.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[pe]),S.__webglDepthbuffer[pe]===void 0)S.__webglDepthbuffer[pe]=i.createRenderbuffer(),Re(S.__webglDepthbuffer[pe],R,!1);else{let ce=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=S.__webglDepthbuffer[pe];i.bindRenderbuffer(i.RENDERBUFFER,Ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,Ce)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Re(S.__webglDepthbuffer,R,!1);else{let ce=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,Ce)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function le(R,S,X){let pe=n.get(R);S!==void 0&&de(pe.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&Ze(R)}function ye(R){let S=R.texture,X=n.get(R),pe=n.get(S);R.addEventListener("dispose",D),A(R);let ce=R.textures,Ce=R.isWebGLCubeRenderTarget===!0,Pe=ce.length>1;if(Pe||(pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture()),pe.__version=S.version,o.memory.textures++),Ce){X.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(S.mipmaps.length>0){X.__webglFramebuffer[ae]=[];for(let re=0;re<S.mipmaps.length;re++)X.__webglFramebuffer[ae][re]=i.createFramebuffer()}else X.__webglFramebuffer[ae]=i.createFramebuffer()}else{if(S.mipmaps.length>0){X.__webglFramebuffer=[];for(let ae=0;ae<S.mipmaps.length;ae++)X.__webglFramebuffer[ae]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(Pe)for(let ae=0,re=ce.length;ae<re;ae++){let Se=n.get(ce[ae]);Se.__webglTexture===void 0&&(Se.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&fe(R)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ae=0;ae<ce.length;ae++){let re=ce[ae];X.__webglColorRenderbuffer[ae]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[ae]);let Se=r.convert(re.format,re.colorSpace),Ve=r.convert(re.type),U=b(re.internalFormat,Se,Ve,re.normalized,re.colorSpace,R.isXRRenderTarget===!0),oe=We(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,U,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,X.__webglColorRenderbuffer[ae])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),Re(X.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ce){t.bindTexture(i.TEXTURE_CUBE_MAP,pe.__webglTexture),ne(i.TEXTURE_CUBE_MAP,S);for(let ae=0;ae<6;ae++)if(S.mipmaps.length>0)for(let re=0;re<S.mipmaps.length;re++)de(X.__webglFramebuffer[ae][re],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,re);else de(X.__webglFramebuffer[ae],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);w(S)?M(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(Pe){for(let ae=0,re=ce.length;ae<re;ae++){let Se=ce[ae],Ve=n.get(Se),U=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(U=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(U,Ve.__webglTexture),ne(U,Se),de(X.__webglFramebuffer,R,Se,i.COLOR_ATTACHMENT0+ae,U,0),w(Se)&&M(U)}t.unbindTexture()}else{let ae=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ae=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,pe.__webglTexture),ne(ae,S),S.mipmaps.length>0)for(let re=0;re<S.mipmaps.length;re++)de(X.__webglFramebuffer[re],R,S,i.COLOR_ATTACHMENT0,ae,re);else de(X.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,ae,0);w(S)?M(ae):S.mipmaps.length>0&&i.texParameteri(ae,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&Ze(R)}function I(R){let S=R.textures;for(let X=0,pe=S.length;X<pe;X++){let ce=S[X];if(w(ce)&&ce.mipmapsAutoUpdate===!0){let Ce=C(R),Pe=n.get(ce).__webglTexture;t.bindTexture(Ce,Pe),M(Ce),t.unbindTexture()}}}let st=[];function Le(R){if(R.samples>0){if(fe(R)===!1){let S=R.textures,X=R.width,pe=R.height,ce=i.COLOR_BUFFER_BIT,Ce=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=n.get(R),ae=S.length>1;if(ae)for(let Se=0;Se<S.length;Se++)t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Se=0;Se<S.length;Se++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ce|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ce|=i.STENCIL_BUFFER_BIT)),ae){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[Se]);let Ve=n.get(S[Se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ve,0)}i.blitFramebuffer(0,0,X,pe,0,0,X,pe,ce,i.NEAREST),c===!0&&(st.length=0,st.push(i.COLOR_ATTACHMENT0+Se),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&st.push(Ce),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,st))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ae)for(let Se=0;Se<S.length;Se++){t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[Se]);let Ve=n.get(S[Se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,Ve,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let S=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function We(R){return Math.min(s.maxSamples,R.samples)}function fe(R){let S=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function tt(R){let S=o.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function Ie(R,S){let X=R.colorSpace,pe=R.format,ce=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||X!==wo&&X!==is&&(bt.getTransfer(X)===Pt?(pe!==mi||ce!==On)&&ct("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):at("WebGLTextures: Unsupported texture color space:",X)),S}function Ge(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=et,this.resetTextureUnits=J,this.getTextureUnits=ue,this.setTextureUnits=Ee,this.setTexture2D=xe,this.setTexture2DArray=De,this.setTexture3D=ze,this.setTextureCube=Ae,this.rebindTextures=le,this.setupRenderTarget=ye,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=Le,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=de,this.useMultisampledRTT=fe,this.dispose=N}function ib(i,e){function t(n,s=is){let r,o=bt.getTransfer(s);if(n===On)return i.UNSIGNED_BYTE;if(n===hl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ul)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ef)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===tf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ju)return i.BYTE;if(n===Qu)return i.SHORT;if(n===Vr)return i.UNSIGNED_SHORT;if(n===ll)return i.INT;if(n===pi)return i.UNSIGNED_INT;if(n===Xn)return i.FLOAT;if(n===Bn)return i.HALF_FLOAT;if(n===nf)return i.ALPHA;if(n===sf)return i.RGB;if(n===mi)return i.RGBA;if(n===Ai)return i.DEPTH_COMPONENT;if(n===Di)return i.DEPTH_STENCIL;if(n===fl)return i.RED;if(n===dl)return i.RED_INTEGER;if(n===Ss)return i.RG;if(n===pl)return i.RG_INTEGER;if(n===ml)return i.RGBA_INTEGER;if(n===oa||n===aa||n===ca||n===la)if(o===Pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===oa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===oa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===la)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===gl||n===xl||n===_l||n===vl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===gl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_l)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===yl||n===Ml||n===Sl||n===bl||n===Tl||n===ha||n===wl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===yl||n===Ml)return o===Pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Sl)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===bl)return r.COMPRESSED_R11_EAC;if(n===Tl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ha)return r.COMPRESSED_RG11_EAC;if(n===wl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===El||n===Al||n===Cl||n===Rl||n===Pl||n===Il||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===kl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===El)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Al)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Cl)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Rl)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Pl)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Il)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ll)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dl)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Nl)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ul)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fl)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ol)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Bl)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===kl)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zl||n===Gl||n===Vl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===zl)return o===Pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Gl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Hl||n===Wl||n===ua||n===Xl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Hl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ua)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var sb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rb=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,If=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ko(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Zt({vertexShader:sb,fragmentShader:rb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _t(new Tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lf=class extends Ci{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,p=null,_=typeof XRWebGLBinding<"u",m=new If,x={},y=t.getContextAttributes(),w=null,M=null,C=[],b=[],g=new ve,v=null,A=null,E=new gn;E.viewport=new Bt;let L=new gn;L.viewport=new Bt;let D=[E,L],P=new rl,O=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let xe=C[te];return xe===void 0&&(xe=new Ur,C[te]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function(te){let xe=C[te];return xe===void 0&&(xe=new Ur,C[te]=xe),xe.getGripSpace()},this.getHand=function(te){let xe=C[te];return xe===void 0&&(xe=new Ur,C[te]=xe),xe.getHandSpace()};function k(te){let xe=b.indexOf(te.inputSource);if(xe===-1)return;let De=C[xe];De!==void 0&&(De.update(te.inputSource,te.frame,l||o),De.dispatchEvent({type:te.type,data:te.inputSource}))}function F(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",H);for(let te=0;te<C.length;te++){let xe=b[te];xe!==null&&(b[te]=null,C[te].disconnect(xe))}O=null,N=null,m.reset();for(let te in x)delete x[te];if(e.setRenderTarget(w),d=null,f=null,u=null,s=null,M=null,et.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(g.width,g.height,!1),A!==null){let te=A.camera;te.fov=A.fov,te.zoom=A.zoom,te.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){r=te,n.isPresenting===!0&&ct("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){a=te,n.isPresenting===!0&&ct("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(te){l=te},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(te){if(s=te,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",F),s.addEventListener("inputsourceschange",H),y.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(g),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let De=null,ze=null,Ae=null;y.depth&&(Ae=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,De=y.stencil?Di:Ai,ze=y.stencil?Zs:pi);let Oe={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Oe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new _n(f.textureWidth,f.textureHeight,{format:mi,type:On,depthTexture:new Qi(f.textureWidth,f.textureHeight,ze,void 0,void 0,void 0,void 0,void 0,void 0,De),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let De={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,De),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new _n(d.framebufferWidth,d.framebufferHeight,{format:mi,type:On,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),et.setContext(s),et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(te){for(let xe=0;xe<te.removed.length;xe++){let De=te.removed[xe],ze=b.indexOf(De);ze>=0&&(b[ze]=null,C[ze].disconnect(De))}for(let xe=0;xe<te.added.length;xe++){let De=te.added[xe],ze=b.indexOf(De);if(ze===-1){for(let Oe=0;Oe<C.length;Oe++)if(Oe>=b.length){b.push(De),ze=Oe;break}else if(b[Oe]===null){b[Oe]=De,ze=Oe;break}if(ze===-1)break}let Ae=C[ze];Ae&&Ae.connect(De)}}function V(te,xe){xe===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(xe.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(s===null)return;let xe=te.near,De=te.far;m.texture!==null&&(m.depthNear>0&&(xe=m.depthNear),m.depthFar>0&&(De=m.depthFar)),P.near=L.near=E.near=xe,P.far=L.far=E.far=De,(O!==P.near||N!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),O=P.near,N=P.far),P.layers.mask=te.layers.mask|6,E.layers.mask=P.layers.mask&-5,L.layers.mask=P.layers.mask&-3;let ze=te.parent,Ae=P.cameras;V(P,ze);for(let Oe=0;Oe<Ae.length;Oe++)V(Ae[Oe],ze);P.projectionMatrix.copy(E.projectionMatrix),P.projectionMatrixInverse.copy(E.projectionMatrixInverse),A===null&&te.isPerspectiveCamera&&(A={camera:te,fov:te.fov,zoom:te.zoom}),J(te,P,ze)};function J(te,xe,De){De===null?te.matrix.copy(xe.matrixWorld):(te.matrix.copy(De.matrixWorld),te.matrix.invert(),te.matrix.multiply(xe.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(xe.projectionMatrix),te.projectionMatrixInverse.copy(xe.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=zs*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(te){c=te,f!==null&&(f.fixedFoveation=te),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=te)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(te){return x[te]};let ue=null;function Ee(te,xe){if(h=xe.getViewerPose(l||o),p=xe,h!==null){let De=h.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let ze=!1;De.length!==P.cameras.length&&(P.cameras.length=0,ze=!0);for(let K=0;K<De.length;K++){let ne=De[K],Z=null;if(d!==null)Z=d.getViewport(ne);else{let se=u.getViewSubImage(f,ne);Z=se.viewport,K===0&&(e.setRenderTargetTextures(M,se.colorTexture,se.depthStencilTexture),e.setRenderTarget(M))}let W=D[K];W===void 0&&(W=new gn,W.layers.enable(K),W.viewport=new Bt,D[K]=W),W.matrix.fromArray(ne.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.projectionMatrix.fromArray(ne.projectionMatrix),W.projectionMatrixInverse.copy(W.projectionMatrix).invert(),W.viewport.set(Z.x,Z.y,Z.width,Z.height),K===0&&(P.matrix.copy(W.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),ze===!0&&P.cameras.push(W)}let Ae=s.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let K=u.getDepthInformation(De[0]);K&&K.isValid&&K.texture&&m.init(K,s.renderState)}if(Ae&&Ae.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let K=0;K<De.length;K++){let ne=De[K].camera;if(ne){let Z=x[ne];Z||(Z=new ko,x[ne]=Z);let W=u.getCameraImage(ne);Z.sourceTexture=W}}}}for(let De=0;De<C.length;De++){let ze=b[De],Ae=C[De];ze!==null&&Ae!==void 0&&Ae.update(ze,xe,l||o)}ue&&ue(te,xe),xe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xe}),p=null}let et=new lg;et.setAnimationLoop(Ee),this.setAnimationLoop=function(te){ue=te},this.dispose=function(){}}},ob=new Tt,vg=new ft;vg.set(-1,0,0,0,1,0,0,0,1);function ab(i,e){function t(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,df(i)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,y,w,M){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),u(m,x)):x.isMeshPhongMaterial?(r(m,x),h(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),f(m,x),x.isMeshPhysicalMaterial&&d(m,x,M)):x.isMeshMatcapMaterial?(r(m,x),p(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),_(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(o(m,x),x.isLineDashedMaterial&&a(m,x)):x.isPointsMaterial?c(m,x,y,w):x.isSpriteMaterial?l(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,t(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===nn&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,t(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===nn&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,t(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,t(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let y=e.get(x),w=y.envMap,M=y.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(ob.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(vg),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,m.aoMapTransform))}function o(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform))}function a(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function c(m,x,y,w){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*y,m.scale.value=w*.5,x.map&&(m.map.value=x.map,t(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function l(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function u(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function f(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function d(m,x,y){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===nn&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,x){x.matcap&&(m.matcap.value=x.matcap)}function _(m,x){let y=e.get(x).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function cb(i,e,t,n){let s={},r={};function o(y,w){let M=w.program;n.uniformBlockBinding(y,M,s[y.id])}function a(y,w){let M=s[y.id];M===void 0&&(p(y),M=c(y),s[y.id]=M,y.addEventListener("dispose",m));let C=w.program;n.updateUBOMapping(y,C);let b=e.render.frame;r[y.id]!==b&&(l(y),r[y.id]=b)}function c(y){let w=i.createBuffer(),M=y.__size,C=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,M,C),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function l(y){let w=s[y.id],M=y.uniforms,C=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let b=0,g=M.length;b<g;b++){let v=M[b];if(Array.isArray(v))for(let A=0,E=v.length;A<E;A++)h(v[A],b,A,C);else h(v,b,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,w,M,C){if(f(y,w,M,C)===!0){let b=y.__offset,g=y.value;if(Array.isArray(g)){let v=0;for(let A=0;A<g.length;A++){let E=g[A],L=_(E,!0);u(E,y.__data,v),v+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,y.__data)}}function u(y,w,M){typeof y=="number"||typeof y=="boolean"?w[M]=y:y.isMatrix3?(w[M]=y.elements[0],w[M+1]=y.elements[1],w[M+2]=y.elements[2],w[M+3]=0,w[M+4]=y.elements[3],w[M+5]=y.elements[4],w[M+6]=y.elements[5],w[M+7]=0,w[M+8]=y.elements[6],w[M+9]=y.elements[7],w[M+10]=y.elements[8],w[M+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-M),M):y.toArray(w,M)}function f(y,w,M,C){let b=y.value,g=w+"_"+M;if(Array.isArray(b)){C[g]===void 0&&(C[g]=[]);let v=C[g],A=!1;for(let E=0;E<b.length;E++)d(b[E],v,E)===!0&&(A=!0);return A}return d(b,C,g)}function d(y,w,M){if(w[M]===void 0)return typeof y=="number"||typeof y=="boolean"?w[M]=y:ArrayBuffer.isView(y)?w[M]=y.slice():w[M]=y.clone(),!0;{let C=w[M];if(typeof y=="number"||typeof y=="boolean"){if(C!==y)return w[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(C.equals(y)===!1)return C.copy(y),!0}}return!1}function p(y){let w=y.uniforms,M=0,C=16;for(let g=0,v=w.length;g<v;g++){let A=Array.isArray(w[g])?w[g]:[w[g]];for(let E=0,L=A.length;E<L;E++){let D=A[E],P=Array.isArray(D.value)?D.value:[D.value],O=Array.isArray(w[g])||Array.isArray(D.value),N=M;for(let F=0,H=P.length;F<H;F++){let V=P[F],J=_(V,O),ue=M%C,Ee=ue%J.boundary,et=ue+Ee;M+=Ee,et!==0&&C-et<J.storage&&(M+=C-et),F===0&&(N=M),M+=J.storage}let k=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new k((M-N)/Float32Array.BYTES_PER_ELEMENT),D.__offset=N}}let b=M%C;return b>0&&(M+=C-b),y.__size=M,y.__cache={},this}function _(y,w){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?ct("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):ct("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(y){let w=y.target;w.removeEventListener("dispose",m),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function x(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:x}}var lb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ni=null;function hb(){return Ni===null&&(Ni=new Vs(lb,16,16,Ss,Bn),Ni.name="DFG_LUT",Ni.minFilter=xn,Ni.magFilter=xn,Ni.wrapS=wi,Ni.wrapT=wi,Ni.generateMipmaps=!1,Ni.needsUpdate=!0),Ni}var jl=class{constructor(e={}){let{canvas:t=Cm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=On}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=d,m=new Set([ml,pl,dl]),x=new Set([On,pi,Vr,Zs,hl,ul]),y=new Uint32Array(4),w=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,b=null,g=[],v=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,L=!1,D=null,P=null,O=null,N=null;this._outputColorSpace=hn;let k=0,F=0,H=null,V=-1,J=null,ue=new Bt,Ee=new Bt,et=null,te=new it(0),xe=0,De=t.width,ze=t.height,Ae=1,Oe=null,j=null,K=new Bt(0,0,De,ze),ne=new Bt(0,0,De,ze),Z=!1,W=new ds,se=new Bc,Y=!1,ie=!1,de=new Tt,Re=new B,Te=new Bt,Ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},le=!1;function ye(){return H===null?Ae:1}let I=n;function st(T,z){return t.getContext(T,z)}let Le,We,fe,tt,Ie,Ge,R,S,X,pe,ce,Ce,Pe,ae,re,Se,Ve,U,oe,me,be,we,Fe;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",dt,!1),t.addEventListener("webglcontextrestored",Ye,!1),t.addEventListener("webglcontextcreationerror",Be,!1),I===null){let z="webgl2";if(I=st(z,T),I===null)throw st(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ot()}catch(T){throw t.removeEventListener("webglcontextlost",dt,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),at("WebGLRenderer: "+T.message),T}function ot(){Le=new MM(I),Le.init(),be=new ib(I,Le),We=new hM(I,Le,e,be),fe=new tb(I,Le),We.reversedDepthBuffer&&f&&fe.buffers.depth.setReversed(!0),P=I.createFramebuffer(),O=I.createFramebuffer(),N=I.createFramebuffer(),tt=new TM(I),Ie=new GS,Ge=new nb(I,Le,fe,Ie,We,be,tt),R=new yM(E),S=new b_(I),we=new cM(I,S),X=new SM(I,S,tt,we),pe=new EM(I,X,S,we,tt),U=new wM(I,We,Ge),re=new uM(Ie),ce=new zS(E,R,Le,We,we,re),Ce=new ab(E,Ie),Pe=new HS,ae=new JS(Le),Ve=new aM(E,R,fe,pe,p,c),Se=new eb(E,pe,We),Fe=new cb(I,tt,We,fe),oe=new lM(I,Le,tt),me=new bM(I,Le,tt),tt.programs=ce.programs,E.capabilities=We,E.extensions=Le,E.properties=Ie,E.renderLists=Pe,E.shadowMap=Se,E.state=fe,E.info=tt}_!==On&&(A=new CM(_,t.width,t.height,a,s,r));let ge=new Lf(E,I);this.xr=ge,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let T=Le.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Le.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Ae},this.setPixelRatio=function(T){T===void 0||T===Ae||(Ae=T,this.setSize(De,ze,!1))},this.getSize=function(T){return T.set(De,ze)},this.setSize=function(T,z,ee=!0){if(ge.isPresenting){ct("WebGLRenderer: Can't change size while VR device is presenting.");return}De=T,ze=z,t.width=Math.floor(T*Ae),t.height=Math.floor(z*Ae),ee===!0&&(t.style.width=T+"px",t.style.height=z+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,T,z)},this.getDrawingBufferSize=function(T){return T.set(De*Ae,ze*Ae).floor()},this.setDrawingBufferSize=function(T,z,ee){De=T,ze=z,Ae=ee,t.width=Math.floor(T*ee),t.height=Math.floor(z*ee),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,T,z)},this.setEffects=function(T){if(_===On){at("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let z=0;z<T.length;z++)if(T[z].isOutputPass===!0){ct("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ue)},this.getViewport=function(T){return T.copy(K)},this.setViewport=function(T,z,ee,q){T.isVector4?K.set(T.x,T.y,T.z,T.w):K.set(T,z,ee,q),fe.viewport(ue.copy(K).multiplyScalar(ye()).round())},this.getScissor=function(T){return T.copy(ne)},this.setScissor=function(T,z,ee,q){T.isVector4?ne.set(T.x,T.y,T.z,T.w):ne.set(T,z,ee,q),fe.scissor(Ee.copy(ne).multiplyScalar(ye()).round())},this.getScissorTest=function(){return Z},this.setScissorTest=function(T){fe.setScissorTest(Z=T)},this.setOpaqueSort=function(T){Oe=T},this.setTransparentSort=function(T){j=T},this.getClearColor=function(T){return T.copy(Ve.getClearColor())},this.setClearColor=function(){Ve.setClearColor(...arguments)},this.getClearAlpha=function(){return Ve.getClearAlpha()},this.setClearAlpha=function(){Ve.setClearAlpha(...arguments)},this.clear=function(T=!0,z=!0,ee=!0){let q=0;if(T){let $=!1;if(H!==null){let Ne=H.texture.format;$=m.has(Ne)}if($){let Ne=H.texture.type,Ke=x.has(Ne),Ue=Ve.getClearColor(),He=Ve.getClearAlpha(),rt=Ue.r,ht=Ue.g,St=Ue.b;Ke?(y[0]=rt,y[1]=ht,y[2]=St,y[3]=He,I.clearBufferuiv(I.COLOR,0,y)):(w[0]=rt,w[1]=ht,w[2]=St,w[3]=He,I.clearBufferiv(I.COLOR,0,w))}else q|=I.COLOR_BUFFER_BIT}z&&(q|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&(q|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&I.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),D=T},this.dispose=function(){t.removeEventListener("webglcontextlost",dt,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),A!==null&&A.dispose(),Ve.dispose(),Pe.dispose(),ae.dispose(),Ge.dispose(),Ie.dispose(),R.dispose(),pe.dispose(),X.dispose(),we.dispose(),Fe.dispose(),ce.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",dr),ge.removeEventListener("sessionend",pr),Pn.stop()};function dt(T){T.preventDefault(),lf("WebGLRenderer: Context Lost."),L=!0}function Ye(){lf("WebGLRenderer: Context Restored."),L=!1;let T=tt.autoReset,z=Se.enabled,ee=Se.autoUpdate,q=Se.needsUpdate,$=Se.type;ot(),tt.autoReset=T,Se.enabled=z,Se.autoUpdate=ee,Se.needsUpdate=q,Se.type=$}function Be(T){at("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ut(T){let z=T.target;z.removeEventListener("dispose",ut),Wt(z)}function Wt(T){mn(T),Ie.remove(T)}function mn(T){let z=Ie.get(T).programs;z!==void 0&&(z.forEach(function(ee){ce.releaseProgram(ee)}),(T.isShaderMaterial||T.isNodeMaterial)&&ce.releaseShaderCache(T))}this.renderBufferDirect=function(T,z,ee,q,$,Ne){z===null&&(z=Ze);let Ke=$.isMesh&&$.matrixWorld.determinantAffine()<0,Ue=G0(T,z,ee,q,$);fe.setMaterial(q,Ke);let He=ee.index,rt=1;if(q.wireframe===!0){if(He=X.getWireframeAttribute(ee),He===void 0)return;rt=2}let ht=ee.drawRange,St=ee.attributes.position,nt=ht.start*rt,yt=(ht.start+ht.count)*rt;Ne!==null&&(nt=Math.max(nt,Ne.start*rt),yt=Math.min(yt,(Ne.start+Ne.count)*rt)),He!==null?(nt=Math.max(nt,0),yt=Math.min(yt,He.count)):St!=null&&(nt=Math.max(nt,0),yt=Math.min(yt,St.count));let $t=yt-nt;if($t<0||$t===1/0)return;we.setup($,q,Ue,ee,He);let Ot,Dt=oe;if(He!==null&&(Ot=S.get(He),Dt=me,Dt.setIndex(Ot)),$.isMesh)q.wireframe===!0?(fe.setLineWidth(q.wireframeLinewidth*ye()),Dt.setMode(I.LINES)):Dt.setMode(I.TRIANGLES);else if($.isLine){let yn=q.linewidth;yn===void 0&&(yn=1),fe.setLineWidth(yn*ye()),$.isLineSegments?Dt.setMode(I.LINES):$.isLineLoop?Dt.setMode(I.LINE_LOOP):Dt.setMode(I.LINE_STRIP)}else $.isPoints?Dt.setMode(I.POINTS):$.isSprite&&Dt.setMode(I.TRIANGLES);if($.isBatchedMesh)if(Le.get("WEBGL_multi_draw"))Dt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let yn=$._multiDrawStarts,je=$._multiDrawCounts,In=$._multiDrawCount,Rt=He?S.get(He).bytesPerElement:1,Ls=Ie.get(q).currentProgram.getUniforms();for(let Mn=0;Mn<In;Mn++)Ls.setValue(I,"_gl_DrawID",Mn),Dt.render(yn[Mn]/Rt,je[Mn])}else if($.isInstancedMesh)Dt.renderInstances(nt,$t,$.count);else if(ee.isInstancedBufferGeometry){let yn=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,je=Math.min(ee.instanceCount,yn);Dt.renderInstances(nt,$t,je)}else Dt.render(nt,$t)};function Rn(T,z,ee,q){D!==null&&T.isNodeMaterial&&D.setObject(q,T),Y===!0&&re.setState(T,ee,!1),T.transparent===!0&&T.side===un&&T.forceSinglePass===!1?(T.side=nn,T.needsUpdate=!0,ho(T,z,q),T.side=ys,T.needsUpdate=!0,ho(T,z,q),T.side=un):ho(T,z,q)}this.compile=function(T,z,ee=null){ee===null&&(ee=T),D!==null&&D.renderStart(T,z,ee),b=ae.get(ee),b.init(z),v.push(b),ee.traverseVisible(function($){$.isLight&&$.layers.test(z.layers)&&(b.pushLight($),$.castShadow&&b.pushShadow($))}),T!==ee&&T.traverseVisible(function($){$.isLight&&$.layers.test(z.layers)&&(b.pushLight($),$.castShadow&&b.pushShadow($))}),b.setupLights(),D!==null&&D.updateLights(b.state.lightsArray),ie=this.localClippingEnabled,Y=re.init(this.clippingPlanes,ie),Y===!0&&re.setGlobalState(this.clippingPlanes,z),D!==null&&Se.render(b.state.shadowsArray,ee,z);let q=new Set;return T.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Ne=$.material;if(Ne)if(Array.isArray(Ne))for(let Ke=0;Ke<Ne.length;Ke++){let Ue=Ne[Ke];Rn(Ue,ee,z,$),q.add(Ue)}else Rn(Ne,ee,z,$),q.add(Ne)}),b=v.pop(),D!==null&&D.renderEnd(),q},this.compileAsync=function(T,z,ee=null){let q=this.compile(T,z,ee);return new Promise($=>{function Ne(){if(q.forEach(function(Ke){let He=Ie.get(Ke).currentProgram;(He===void 0||He.isReady())&&q.delete(Ke)}),q.size===0){$(T);return}setTimeout(Ne,10)}Le.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let co=null;function lo(T){co&&co(T)}function dr(){Pn.stop()}function pr(){Pn.start()}let Pn=new lg;Pn.setAnimationLoop(lo),typeof self<"u"&&Pn.setContext(self),this.setAnimationLoop=function(T){co=T,ge.setAnimationLoop(T),T===null?Pn.stop():Pn.start()},ge.addEventListener("sessionstart",dr),ge.addEventListener("sessionend",pr),this.render=function(T,z){if(z!==void 0&&z.isCamera!==!0){at("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;D!==null&&D.renderStart(T,z);let ee=ge.enabled===!0&&ge.isPresenting===!0,q=A!==null&&(H===null||ee)&&A.begin(E,H);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(z),z=ge.getCamera()),T.isScene===!0&&T.onBeforeRender(E,T,z,H),b=ae.get(T,v.length),b.init(z),b.state.textureUnits=Ge.getTextureUnits(),v.push(b),de.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?se.setFromArrayCamera(z):W.setFromProjectionMatrix(de,Qn,z.reversedDepth),ie=this.localClippingEnabled,Y=re.init(this.clippingPlanes,ie),C=Pe.get(T,g.length),C.init(),g.push(C),this.info.render.frame++,ge.enabled===!0&&ge.isPresenting===!0){let Ke=E.xr.getDepthSensingMesh();Ke!==null&&Mi(Ke,z,-1/0,E.sortObjects)}Mi(T,z,0,E.sortObjects),C.finish(),D!==null&&D.updateLights(b.state.lightsArray),E.sortObjects===!0&&C.sort(Oe,j),le=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,le&&Ve.addToRenderList(C,T),this.info.autoReset===!0&&this.info.reset(),Y===!0&&re.beginShadows();let $=b.state.shadowsArray;if(Se.render($,T,z),Y===!0&&re.endShadows(),(q&&A.hasRenderPass())===!1){let Ke=C.opaque,Ue=C.transmissive;if(b.setupLights(),z.isArrayCamera){let He=z.cameras;if(Ue.length>0)for(let rt=0,ht=He.length;rt<ht;rt++){let St=He[rt];sp(Ke,Ue,T,St)}le&&Ve.render(T);for(let rt=0,ht=He.length;rt<ht;rt++){let St=He[rt];Wa(C,T,St,St.viewport)}}else Ue.length>0&&sp(Ke,Ue,T,z),le&&Ve.render(T),Wa(C,T,z)}H!==null&&F===0&&(Ge.updateMultisampleRenderTarget(H),Ge.updateRenderTargetMipmap(H)),q&&A.end(E),T.isScene===!0&&T.onAfterRender(E,T,z),we.resetDefaultState(),V=-1,J=null,v.pop(),v.length>0?(b=v[v.length-1],Ge.setTextureUnits(b.state.textureUnits),Y===!0&&re.setGlobalState(E.clippingPlanes,b.state.camera)):b=null,g.pop(),g.length>0?C=g[g.length-1]:C=null,D!==null&&D.renderEnd()};function Mi(T,z,ee,q){if(T.visible===!1)return;if(T.layers.test(z.layers)){if(T.isGroup)ee=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(z);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){let Ke=z.isArrayCamera?se:W;if(!T.frustumCulled||T.intersectsFrustum(Ke)){q&&Te.setFromMatrixPosition(T.matrixWorld).applyMatrix4(de);let Ue=pe.update(T),He=T.material;He.visible&&C.push(T,Ue,He,ee,Te.z,null,z)}}else if(T.isMesh||T.isLine||T.isPoints){let Ke=z.isArrayCamera?se:W;if(!T.frustumCulled||T.intersectsFrustum(Ke)){let Ue=pe.update(T),He=T.material;if(q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Te.copy(T.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),Te.copy(Ue.boundingSphere.center)),Te.applyMatrix4(T.matrixWorld).applyMatrix4(de)),Array.isArray(He)){let rt=Ue.groups;for(let ht=0,St=rt.length;ht<St;ht++){let nt=rt[ht],yt=He[nt.materialIndex];yt&&yt.visible&&C.push(T,Ue,yt,ee,Te.z,nt,z)}}else He.visible&&C.push(T,Ue,He,ee,Te.z,null,z)}}}let Ne=T.children;for(let Ke=0,Ue=Ne.length;Ke<Ue;Ke++)Mi(Ne[Ke],z,ee,q)}function Wa(T,z,ee,q){let{opaque:$,transmissive:Ne,transparent:Ke}=T;b.setupLightsView(ee),Y===!0&&re.setGlobalState(E.clippingPlanes,ee),q&&fe.viewport(ue.copy(q)),$.length>0&&Xa($,z,ee),Ne.length>0&&Xa(Ne,z,ee),Ke.length>0&&Xa(Ke,z,ee),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function sp(T,z,ee,q){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[q.id]===void 0){let nt=Le.has("EXT_color_buffer_half_float")||Le.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[q.id]=new _n(1,1,{generateMipmaps:!0,type:nt?Bn:On,minFilter:ns,samples:Math.max(4,We.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:bt.workingColorSpace})}let Ne=b.state.transmissionRenderTarget[q.id],Ke=q.viewport||ue;Ne.setSize(Ke.z*E.transmissionResolutionScale,Ke.w*E.transmissionResolutionScale);let Ue=E.getRenderTarget(),He=E.getActiveCubeFace(),rt=E.getActiveMipmapLevel();E.setRenderTarget(Ne),E.getClearColor(te),xe=E.getClearAlpha(),xe<1&&E.setClearColor(16777215,.5),E.clear(),le&&Ve.render(ee);let ht=E.toneMapping;E.toneMapping=ti;let St=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),b.setupLightsView(q),Y===!0&&re.setGlobalState(E.clippingPlanes,q),Xa(T,ee,q),Ge.updateMultisampleRenderTarget(Ne),Ge.updateRenderTargetMipmap(Ne),Le.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let yt=0,$t=z.length;yt<$t;yt++){let Ot=z[yt],{object:Dt,geometry:yn,material:je,group:In}=Ot;if(je.side===un&&Dt.layers.test(q.layers)){let Rt=je.side;je.side=nn,je.needsUpdate=!0,rp(Dt,ee,q,yn,je,In),je.side=Rt,je.needsUpdate=!0,nt=!0}}nt===!0&&(Ge.updateMultisampleRenderTarget(Ne),Ge.updateRenderTargetMipmap(Ne))}E.setRenderTarget(Ue,He,rt),E.setClearColor(te,xe),St!==void 0&&(q.viewport=St),E.toneMapping=ht}function Xa(T,z,ee){let q=z.isScene===!0?z.overrideMaterial:null;for(let $=0,Ne=T.length;$<Ne;$++){let Ke=T[$],{object:Ue,geometry:He,group:rt}=Ke,ht=Ke.material;ht.allowOverride===!0&&q!==null&&(ht=q),Ue.layers.test(ee.layers)&&rp(Ue,z,ee,He,ht,rt)}}function rp(T,z,ee,q,$,Ne){D!==null&&$.isNodeMaterial&&D.setObject(T,$),T.onBeforeRender(E,z,ee,q,$,Ne),T.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),$.onBeforeRender(E,z,ee,q,T,Ne),$.transparent===!0&&$.side===un&&$.forceSinglePass===!1?($.side=nn,$.needsUpdate=!0,E.renderBufferDirect(ee,z,q,$,T,Ne),$.side=ys,$.needsUpdate=!0,E.renderBufferDirect(ee,z,q,$,T,Ne),$.side=un):E.renderBufferDirect(ee,z,q,$,T,Ne),T.onAfterRender(E,z,ee,q,$,Ne)}function op(T){let z=0;for(let ee of T)ee.texture!==null&&z++;return z}function ho(T,z,ee){z.isScene!==!0&&(z=Ze);let q=Ie.get(T),$=b.state.lights,Ne=b.state.shadowsArray,Ke=$.state.version,Ue=ce.getParameters(T,$.state,Ne,z,ee,b.state.lightProbeGridArray),He=ce.getProgramCacheKey(Ue),rt=q.programs;q.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?z.environment:null,q.fog=z.fog;let ht=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;q.envMap=R.get(T.envMap||q.environment,ht),q.envMapRotation=q.environment!==null&&T.envMap===null?z.environmentRotation:T.envMapRotation,rt===void 0&&(T.addEventListener("dispose",ut),rt=new Map,q.programs=rt,q.programVariants=new Map);let St=rt.get(He);if(St!==void 0){if(q.currentProgram===St&&q.lightsStateVersion===Ke)return cp(T,Ue),St}else Ue.uniforms=ce.getUniforms(T),D!==null&&T.isNodeMaterial&&D.build(T,ee,Ue),T.onBeforeCompile(Ue,E),St=ce.acquireProgram(Ue,He),rt.set(He,St),q.uniforms=Ue.uniforms;let nt=q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(nt.clippingPlanes=re.uniform),cp(T,Ue),q.needsLights=H0(T),q.lightsStateVersion=Ke,q.needsLights&&(nt.ambientLightColor.value=$.state.ambient,nt.sunLights.value=$.state.sun,nt.sunLightShadows.value=$.state.sunShadow,nt.directionalLights.value=$.state.directional,nt.directionalLightShadows.value=$.state.directionalShadow,nt.spotLights.value=$.state.spot,nt.spotLightShadows.value=$.state.spotShadow,nt.rectAreaLights.value=$.state.rectArea,nt.ltc_1.value=$.state.rectAreaLTC1,nt.ltc_2.value=$.state.rectAreaLTC2,nt.pointLights.value=$.state.point,nt.pointLightShadows.value=$.state.pointShadow,nt.hemisphereLights.value=$.state.hemi,nt.sunShadowMatrix.value=$.state.sunShadowMatrix,nt.sunShadowCascade.value=$.state.sunShadowCascade,nt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,nt.spotLightMatrix.value=$.state.spotLightMatrix,nt.spotLightMap.value=$.state.spotLightMap,nt.pointShadowMatrix.value=$.state.pointShadowMatrix),q.numLightProbeGrids=op(b.state.lightProbeGridArray),q.currentProgram=St,q.uniformsList=null,St}function z0(T,z,ee,q,$){let Ne=Ie.get(T),Ke=Ne.currentProgram.id+","+q+","+$,Ue=Ne.programVariants.get(Ke);return Ue===void 0?(Ue=ho(T,z,ee),Ne.programVariants.set(Ke,Ue)):(Ne.currentProgram=Ue,Ne.uniformsList=null,Ne.outputColorSpace=q,Ne.toneMapping=$),Ue}function ap(T){if(T.uniformsList===null){let z=T.currentProgram.getUniforms();T.uniformsList=Hr.seqWithValue(z.seq,T.uniforms)}return T.uniformsList}function cp(T,z){let ee=Ie.get(T);ee.outputColorSpace=z.outputColorSpace,ee.batching=z.batching,ee.batchingColor=z.batchingColor,ee.instancing=z.instancing,ee.instancingColor=z.instancingColor,ee.instancingMorph=z.instancingMorph,ee.skinning=z.skinning,ee.morphTargets=z.morphTargets,ee.morphNormals=z.morphNormals,ee.morphColors=z.morphColors,ee.morphTargetsCount=z.morphTargetsCount,ee.numClippingPlanes=z.numClippingPlanes,ee.numIntersection=z.numClipIntersection,ee.vertexAlphas=z.vertexAlphas,ee.vertexTangents=z.vertexTangents,ee.toneMapping=z.toneMapping}function G0(T,z,ee,q,$){z.isScene!==!0&&(z=Ze),Ge.resetTextureUnits();let Ne=z.fog,Ke=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?z.environment:null,Ue=H===null?E.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:bt.workingColorSpace,He=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,rt=R.get(q.envMap||Ke,He),ht=q.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,St=!!ee.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),nt=!!ee.morphAttributes.position,yt=!!ee.morphAttributes.normal,$t=!!ee.morphAttributes.color,Ot=ti;q.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Ot=E.toneMapping);let Dt=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,yn=Dt!==void 0?Dt.length:0,je=Ie.get(q),In=b.state.lights;if(Y===!0&&(ie===!0||T!==J)){let zt=T===J&&q.id===V;re.setState(q,T,zt)}let Rt=!1,Ls=!1;q.version===je.__version?je.needsLights&&je.lightsStateVersion!==In.state.version||$.isBatchedMesh&&je.batching===!1||!$.isBatchedMesh&&je.batching===!0||$.isBatchedMesh&&je.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&je.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&je.instancing===!1||!$.isInstancedMesh&&je.instancing===!0||$.isSkinnedMesh&&je.skinning===!1||!$.isSkinnedMesh&&je.skinning===!0||$.isInstancedMesh&&je.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&je.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&je.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&je.instancingMorph===!1&&$.morphTexture!==null||je.envMap!==rt||q.fog===!0&&je.fog!==Ne||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==re.numPlanes||je.numIntersection!==re.numIntersection)||je.vertexAlphas!==ht||je.vertexTangents!==St||je.morphTargets!==nt||je.morphNormals!==yt||je.morphColors!==$t||je.morphTargetsCount!==yn||je.numLightProbeGrids!==op(b.state.lightProbeGridArray)?Rt=!0:(je.outputColorSpace!==Ue||je.toneMapping!==Ot)&&(Ls=!0):(Rt=!0,je.__version=q.version);let Mn=je.currentProgram;(Rt===!0||Ls===!0)&&(Mn=Ls===!0?z0(q,z,$,Ue,Ot):ho(q,z,$),D&&q.isNodeMaterial&&D.onUpdateProgram(q,Mn,je));let qa=!1,cs=!1,Ds=!1,Et=Mn.getUniforms(),ln=je.uniforms;if(fe.useProgram(Mn.program)&&(qa=!0,cs=!0,Ds=!0),q.id!==V&&(V=q.id,cs=!0),qa||J!==T){fe.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Et.setValue(I,"projectionMatrix",T.projectionMatrix),Et.setValue(I,"viewMatrix",T.matrixWorldInverse);let tn=Et.map.cameraPosition;tn!==void 0&&tn.setValue(I,Re.setFromMatrixPosition(T.matrixWorld)),We.logarithmicDepthBuffer&&Et.setValue(I,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Et.setValue(I,"isOrthographic",T.isOrthographicCamera===!0),J!==T&&(J=T,cs=!0,Ds=!0)}if(je.needsLights&&(In.state.sunShadowMap.length>0&&Et.setValue(I,"sunShadowMap",In.state.sunShadowMap,Ge),In.state.directionalShadowMap.length>0&&Et.setValue(I,"directionalShadowMap",In.state.directionalShadowMap,Ge),In.state.spotShadowMap.length>0&&Et.setValue(I,"spotShadowMap",In.state.spotShadowMap,Ge),In.state.pointShadowMap.length>0&&Et.setValue(I,"pointShadowMap",In.state.pointShadowMap,Ge)),$.isSkinnedMesh){Et.setOptional(I,$,"bindMatrix"),Et.setOptional(I,$,"bindMatrixInverse");let zt=$.skeleton;zt&&(zt.boneTexture===null&&zt.computeBoneTexture(),Et.setValue(I,"boneTexture",zt.boneTexture,Ge))}$.isBatchedMesh&&(Et.setOptional(I,$,"batchingTexture"),Et.setValue(I,"batchingTexture",$._matricesTexture,Ge),Et.setOptional(I,$,"batchingIdTexture"),Et.setValue(I,"batchingIdTexture",$._indirectTexture,Ge),Et.setOptional(I,$,"batchingColorTexture"),$._colorsTexture!==null&&Et.setValue(I,"batchingColorTexture",$._colorsTexture,Ge));let ci=ee.morphAttributes;if((ci.position!==void 0||ci.normal!==void 0||ci.color!==void 0)&&U.update($,ee,Mn),(cs||je.receiveShadow!==$.receiveShadow)&&(je.receiveShadow=$.receiveShadow,Et.setValue(I,"receiveShadow",$.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&z.environment!==null&&(ln.envMapIntensity.value=z.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=hb()),cs){if(Et.setValue(I,"toneMappingExposure",E.toneMappingExposure),je.needsLights&&V0(ln,Ds),Ne&&q.fog===!0&&Ce.refreshFogUniforms(ln,Ne),Ce.refreshMaterialUniforms(ln,q,Ae,ze,b.state.transmissionRenderTarget[T.id]),je.needsLights&&je.numLightProbeGrids>0){let zt=M,tn=0;for(let Si of b.state.lightProbeGridArray)Si.texture!==null&&(zt.textures[tn]=Si.texture,zt.min[tn]=Si.boundingBox.min,zt.max[tn]=Si.boundingBox.max,zt.resolution[tn]=Si.resolution,zt.intensity[tn]=Si.intensity,tn++);for(let Si in zt)zt[Si].length=tn;ln.probesSH.value=zt.textures,ln.probesMin.value=zt.min,ln.probesMax.value=zt.max,ln.probesResolution.value=zt.resolution,ln.probesIntensity.value=zt.intensity}Hr.upload(I,ap(je),ln,Ge)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Hr.upload(I,ap(je),ln,Ge),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Et.setValue(I,"center",$.center),Et.setValue(I,"modelViewMatrix",$.modelViewMatrix),Et.setValue(I,"normalMatrix",$.normalMatrix),Et.setValue(I,"modelMatrix",$.matrixWorld),q.uniformsGroups!==void 0){let zt=q.uniformsGroups;for(let tn=0,Si=zt.length;tn<Si;tn++){let hp=zt[tn];Fe.update(hp,Mn),Fe.bind(hp,Mn)}}return Mn}function V0(T,z){T.ambientLightColor.needsUpdate=z,T.sunLights.needsUpdate=z,T.sunLightShadows.needsUpdate=z,T.directionalLights.needsUpdate=z,T.directionalLightShadows.needsUpdate=z,T.pointLights.needsUpdate=z,T.pointLightShadows.needsUpdate=z,T.spotLights.needsUpdate=z,T.spotLightShadows.needsUpdate=z,T.rectAreaLights.needsUpdate=z,T.hemisphereLights.needsUpdate=z}function H0(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(T,z,ee){let q=Ie.get(T);q.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Ie.get(T.texture).__webglTexture=z,Ie.get(T.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:ee,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,z){let ee=Ie.get(T);ee.__webglFramebuffer=z,ee.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(T,z=0,ee=0){H=T,k=z,F=ee;let q=null,$=!1,Ne=!1;if(T){let Ue=Ie.get(T);if(Ue.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(I.FRAMEBUFFER,Ue.__webglFramebuffer),ue.copy(T.viewport),Ee.copy(T.scissor),et=T.scissorTest,fe.viewport(ue),fe.scissor(Ee),fe.setScissorTest(et),V=-1;return}else if(Ue.__webglFramebuffer===void 0)Ge.setupRenderTarget(T);else if(Ue.__hasExternalTextures)Ge.rebindTextures(T,Ie.get(T.texture).__webglTexture,Ie.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let ht=T.depthTexture;if(Ue.__boundDepthTexture!==ht){if(ht!==null&&Ie.has(ht)&&(T.width!==ht.image.width||T.height!==ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(T)}}let He=T.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(Ne=!0);let rt=Ie.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(rt[z])?q=rt[z][ee]:q=rt[z],$=!0):T.samples>0&&Ge.useMultisampledRTT(T)===!1?q=Ie.get(T).__webglMultisampledFramebuffer:Array.isArray(rt)?q=rt[ee]:q=rt,ue.copy(T.viewport),Ee.copy(T.scissor),et=T.scissorTest}else ue.copy(K).multiplyScalar(Ae).round(),Ee.copy(ne).multiplyScalar(Ae).round(),et=Z;if(ee!==0&&(q=P),fe.bindFramebuffer(I.FRAMEBUFFER,q)&&fe.drawBuffers(T,q),fe.viewport(ue),fe.scissor(Ee),fe.setScissorTest(et),$){let Ue=Ie.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ue.__webglTexture,ee)}else if(Ne){let Ue=z;for(let He=0;He<T.textures.length;He++){let rt=Ie.get(T.textures[He]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+He,rt.__webglTexture,ee,Ue)}}else if(T!==null&&ee!==0){let Ue=Ie.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ue.__webglTexture,ee)}V=-1};function lp(T){let z=Ie.get(T);return(z.__readFormat!==T.format||z.__readType!==T.type)&&(z.__readFormat=T.format,z.__readType=T.type,z.__formatReadable=We.textureFormatReadable(T.format),z.__typeReadable=We.textureTypeReadable(T.type)),z}this.readRenderTargetPixels=function(T,z,ee,q,$,Ne,Ke,Ue=0){if(!(T&&T.isWebGLRenderTarget)){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let He=Ie.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ke!==void 0&&(He=He[Ke]),Array.isArray(He)&&(He=He[0]),He){let rt=fe.getBoundFramebuffer(I.READ_FRAMEBUFFER);fe.bindFramebuffer(I.READ_FRAMEBUFFER,He);try{let ht=T.textures[Ue],St=ht.format,nt=ht.type;T.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ue);let yt=lp(ht);if(yt.__formatReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(yt.__typeReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=T.width-q&&ee>=0&&ee<=T.height-$&&I.readPixels(z,ee,q,$,be.convert(St),be.convert(nt),Ne)}finally{fe.bindFramebuffer(I.READ_FRAMEBUFFER,rt)}}},this.readRenderTargetPixelsAsync=async function(T,z,ee,q,$,Ne,Ke,Ue=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let He=Ie.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ke!==void 0&&(He=He[Ke]),Array.isArray(He)&&(He=He[0]),He)if(z>=0&&z<=T.width-q&&ee>=0&&ee<=T.height-$){let rt=fe.getBoundFramebuffer(I.READ_FRAMEBUFFER);fe.bindFramebuffer(I.READ_FRAMEBUFFER,He);let ht=T.textures[Ue],St=ht.format,nt=ht.type;T.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ue);let yt=lp(ht);if(yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $t=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,$t),I.bufferData(I.PIXEL_PACK_BUFFER,Ne.byteLength,I.STREAM_READ),I.readPixels(z,ee,q,$,be.convert(St),be.convert(nt),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),fe.bindFramebuffer(I.READ_FRAMEBUFFER,rt);let Ot=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Pm(I,Ot,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,$t),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Ne),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer($t),I.deleteSync(Ot),Ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,z=null,ee=0){let q=Math.pow(2,-ee),$=Math.floor(T.image.width*q),Ne=Math.floor(T.image.height*q),Ke=z!==null?z.x:0,Ue=z!==null?z.y:0;Ge.setTexture2D(T,0),fe.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,ee,0,0,Ke,Ue,$,Ne),fe.unbindTexture()},this.copyTextureToTexture=function(T,z,ee=null,q=null,$=0,Ne=0){let Ke,Ue,He,rt,ht,St,nt,yt,$t,Ot=T.isCompressedTexture?T.mipmaps[Ne]:T.image;if(ee!==null)Ke=ee.max.x-ee.min.x,Ue=ee.max.y-ee.min.y,He=ee.isBox3?ee.max.z-ee.min.z:1,rt=ee.min.x,ht=ee.min.y,St=ee.isBox3?ee.min.z:0;else{let Et=Math.pow(2,-$);Ke=Math.floor(T.width*Et),Ue=Math.floor(T.height*Et),T.isDataArrayTexture?He=Ot.depth:T.isData3DTexture?He=Math.floor(Ot.depth*Et):He=1,rt=0,ht=0,St=0}q!==null?(nt=q.x,yt=q.y,$t=q.z):(nt=0,yt=0,$t=0);let Dt=be.convert(z.format),yn=be.convert(z.type),je;z.isData3DTexture?(Ge.setTexture3D(z,0),je=I.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Ge.setTexture2DArray(z,0),je=I.TEXTURE_2D_ARRAY):(Ge.setTexture2D(z,0),je=I.TEXTURE_2D),fe.activeTexture(I.TEXTURE0),fe.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,z.flipY),fe.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),fe.pixelStorei(I.UNPACK_ALIGNMENT,z.unpackAlignment);let In=fe.getParameter(I.UNPACK_ROW_LENGTH),Rt=fe.getParameter(I.UNPACK_IMAGE_HEIGHT),Ls=fe.getParameter(I.UNPACK_SKIP_PIXELS),Mn=fe.getParameter(I.UNPACK_SKIP_ROWS),qa=fe.getParameter(I.UNPACK_SKIP_IMAGES);fe.pixelStorei(I.UNPACK_ROW_LENGTH,Ot.width),fe.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ot.height),fe.pixelStorei(I.UNPACK_SKIP_PIXELS,rt),fe.pixelStorei(I.UNPACK_SKIP_ROWS,ht),fe.pixelStorei(I.UNPACK_SKIP_IMAGES,St);let cs=T.isDataArrayTexture||T.isData3DTexture,Ds=z.isDataArrayTexture||z.isData3DTexture;if(T.isDepthTexture){let Et=Ie.get(T),ln=Ie.get(z),ci=Ie.get(Et.__renderTarget),zt=Ie.get(ln.__renderTarget);fe.bindFramebuffer(I.READ_FRAMEBUFFER,ci.__webglFramebuffer),fe.bindFramebuffer(I.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let tn=0;tn<He;tn++)cs&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ie.get(T).__webglTexture,$,St+tn),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ie.get(z).__webglTexture,Ne,$t+tn)),I.blitFramebuffer(rt,ht,rt+Ke,ht+Ue,nt,yt,nt+Ke,yt+Ue,I.DEPTH_BUFFER_BIT,I.NEAREST);fe.bindFramebuffer(I.READ_FRAMEBUFFER,null),fe.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if($!==0||T.isRenderTargetTexture||Ie.has(T)){let Et=Ie.get(T),ln=Ie.get(z);fe.bindFramebuffer(I.READ_FRAMEBUFFER,O),fe.bindFramebuffer(I.DRAW_FRAMEBUFFER,N);for(let ci=0;ci<He;ci++)cs?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Et.__webglTexture,$,St+ci):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Et.__webglTexture,$),Ds?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ln.__webglTexture,Ne,$t+ci):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ln.__webglTexture,Ne),$!==0?I.blitFramebuffer(rt,ht,rt+Ke,ht+Ue,nt,yt,nt+Ke,yt+Ue,I.COLOR_BUFFER_BIT,I.NEAREST):Ds?I.copyTexSubImage3D(je,Ne,nt,yt,$t+ci,rt,ht,Ke,Ue):I.copyTexSubImage2D(je,Ne,nt,yt,rt,ht,Ke,Ue);fe.bindFramebuffer(I.READ_FRAMEBUFFER,null),fe.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Ds?T.isDataTexture||T.isData3DTexture?I.texSubImage3D(je,Ne,nt,yt,$t,Ke,Ue,He,Dt,yn,Ot.data):z.isCompressedArrayTexture?I.compressedTexSubImage3D(je,Ne,nt,yt,$t,Ot.width,Ot.height,He,Dt,Ot.data):I.texSubImage3D(je,Ne,nt,yt,$t,Ke,Ue,He,Dt,yn,Ot):T.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Ne,nt,yt,Ke,Ue,Dt,yn,Ot.data):T.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Ne,nt,yt,Ot.width,Ot.height,Dt,Ot.data):I.texSubImage2D(I.TEXTURE_2D,Ne,nt,yt,Ke,Ue,Dt,yn,Ot);fe.pixelStorei(I.UNPACK_ROW_LENGTH,In),fe.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Rt),fe.pixelStorei(I.UNPACK_SKIP_PIXELS,Ls),fe.pixelStorei(I.UNPACK_SKIP_ROWS,Mn),fe.pixelStorei(I.UNPACK_SKIP_IMAGES,qa),Ne===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&I.generateMipmap(je),fe.unbindTexture()},this.initRenderTarget=function(T){Ie.get(T).__webglFramebuffer===void 0&&Ge.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ge.setTextureCube(T,0):T.isData3DTexture?Ge.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ge.setTexture2DArray(T,0):Ge.setTexture2D(T,0),fe.unbindTexture()},this.resetState=function(){k=0,F=0,H=null,fe.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=bt._getUnpackColorSpace()}};var bs=[{id:"furumoen",name:"Furumoen",sub:"Sommer \xB7 rask skogsvei",seed:4101,length:2600,gates:10,mix:[0,0,1,3,4,3,1],theme:"sommer",grip:1},{id:"bjorkelia",name:"Bj\xF8rkelia",sub:"H\xF8stkveld \xB7 smalt og svingete",seed:777,length:2800,gates:10,mix:[0,1,3,4,3,1,0],w0:3,w1:4.2,theme:"host",grip:.97,jumps:.6},{id:"vidda",name:"Vintervidda",sub:"Sn\xF8 og is \xB7 t\xE5lmodighet",seed:9090,length:2700,gates:10,mix:[0,.4,2,3,4,3,1],theme:"vinter",grip:.76,bank:9,jumps:.6,hills:1.1},{id:"natt",name:"Nattskogen",sub:"M\xF8rkt \xB7 stol p\xE5 kartleseren",seed:31337,length:3e3,gates:12,mix:[0,.7,2,3,3,2,1],theme:"natt",grip:1,jumps:.9},{id:"fjord",name:"Fjordveien",ny:!0,sub:"Midnattssol ved vannet",seed:606,length:2800,gates:10,mix:[0,.5,2,3,3,3,1],w0:4,w1:5.2,theme:"fjord",grip:1,jumps:.8,hills:.8,water:.72}];function th(i=new Date){let e=i.getFullYear()*1e4+(i.getMonth()+1)*100+i.getDate(),t=["sommer","host","vinter","natt"][e%4];return{id:"dag"+e,name:"Dagens etappe",sub:i.getDate()+"."+(i.getMonth()+1)+" \xB7 ny bane hver dag",seed:e%1000003,length:2400,gates:10,mix:[0,.5,2,3,3,2,1],theme:t,grip:t=="vinter"?.76:1,daily:!0}}var qe=(i,e,t)=>i<e?e:i>t?t:i,Yt=(i,e,t)=>i+(e-i)*t,Mt=(i,e,t)=>{let n=qe((i-e)/(t-e),0,1);return n*n*(3-2*n)},qn=(i,e,t,n)=>i+(e-i)*(1-Math.exp(-t*n));function nh(i){let e=i>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Fi(i,e,t=0){let n=Math.imul(i|0,374761393)^Math.imul(e|0,668265263)^Math.imul(t|0,1274126177);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}function ni(i,e,t=0){let n=Math.floor(i),s=Math.floor(e),r=i-n,o=e-s;r=r*r*r*(r*(r*6-15)+10),o=o*o*o*(o*(o*6-15)+10);let a=Fi(n,s,t),c=Fi(n+1,s,t),l=Fi(n,s+1,t),h=Fi(n+1,s+1,t);return(a+(c-a)*r+(l-a)*o+(a-c-l+h)*r*o)*2-1}var on=i=>{if(i==null||!isFinite(i))return"\u2013";let e=Math.floor(i/60),t=i-e*60;return e+":"+(t<10?"0":"")+t.toFixed(3)};var ub=[0,17,27,42,66,105,170],It=2,jt=32,er=70,fb=170;function Df(i){for(let e=0;e<60;e++){let t=db({...i,seed:i.seed+e*7919});if(t)return t}throw new Error("fant ingen bane")}function db(i){let e=nh(i.seed),t=i.length,n=er+t+fb,s=new Float32Array(n+1),r=[],o=[],a=er+60,c=0,l=i.mix||[0,1,2,3,3,2,1],h=l.reduce((N,k)=>N+k),u=0;for(;a<er+t-60;){let N=e()*h,k=1;for(let Oe=1;Oe<7;Oe++)if(N-=l[Oe],N<=0){k=Oe;break}let F=ub[k]*(.9+e()*.25),H=e()<.5?1:-1;Math.abs(c)>.5&&e()<.85?H=-Math.sign(c):u&&e()<.35&&(H=-u);let V=[0,2.7,1.9,1.5,1.2,.9,.6][k],J=[0,1.9,1.1,.7,.5,.35,.22][k],ue=J+e()*(V-J),Ee=1.6,et=Ee-H*c;if(ue=Math.min(ue,et),ue<J*.7&&(u=H,a+=3,c+=0,e()<.5||(H=-H,ue=J+e()*(V-J)*.6,Ee-H*c<ue)))continue;let te=ue*F*1.3,xe=Math.round(te);if(a+xe>er+t-40)break;let De=0,ze=[];for(let Oe=0;Oe<xe;Oe++){let j=(Oe+.5)/xe,K=Mt(j,0,.3)*Mt(1-j,0,.3);ze.push(K),De+=K}for(let Oe=0;Oe<xe;Oe++)s[a+Oe]=H*ue*ze[Oe]/De;r.push({s:a,e:a+xe,dir:H,g:k,ang:ue,long:xe>70&&k<6&&ue>1.1}),c+=H*ue,u=H;let Ae=e()<.22?90+e()*110:e()<.45?8+e()*16:25+e()*50;o.push([a+xe,Math.round(Ae)]),a+=xe+Math.round(Ae)}let f=n+1,d=new Float32Array(f),p=new Float32Array(f),_=new Float32Array(f),m=new Float32Array(f),x=new Float32Array(f),y=new Float32Array(f),w=0,M=0,C=0;for(let N=0;N<f;N++){d[N]=w,p[N]=M,m[N]=C;let k=C+s[N]*.5;w+=Math.sin(k),M+=Math.cos(k),C+=s[N]}for(let N=0;N<f;N+=6)for(let k=N+110;k<f;k+=6){let F=d[N]-d[k],H=p[N]-p[k];if(F*F+H*H<2916)return null}let b=i.seed%9973,g=i.hills??1,v=(N,k)=>g*(ni(N/430,k/430,b)*30+ni(N/150,k/150,b+1)*8)+ni(N/42,k/42,b+2)*1.5+ni(N/14,k/14,b+3)*.35,A=new Float32Array(f);for(let N=0;N<f;N++)A[N]=v(d[N],p[N]);let E=(N,k)=>{let F=new Float64Array(f+1);for(let V=0;V<f;V++)F[V+1]=F[V]+N[V];let H=new Float32Array(f);for(let V=0;V<f;V++){let J=Math.max(0,V-k),ue=Math.min(f-1,V+k);H[V]=(F[ue+1]-F[J])/(ue-J+1)}return H};A=E(E(E(A,24),18),8);let L=null;if(i.water){L=[...A].sort((k,F)=>k-F)[Math.floor(f*i.water)];let N=L+1.5;for(let k=0;k<f;k++){let F=(A[k]-N)/1.2;A[k]=F>20?A[k]:N+1.2*Math.log1p(Math.exp(F))}}for(let[N,k]of o)if(k>62&&e()<(i.jumps??.7)){let F=N+Math.round(k*(.45+e()*.15)),H=1.25+e()*.75,V=13+e()*4;for(let J=-40;J<=40;J++){let ue=F+J;if(ue<0||ue>=f)continue;let Ee=J<0?Mt(J,-V*1.5,0):1-Mt(J,1,V*1.15);A[ue]+=H*Ee}r.push({s:F-8,e:F+10,jump:!0,big:H>1.6})}else if(k>34&&e()<.6){let F=N+4,H=Math.min(4,Math.floor(k/15));for(let V=0;V<H*14&&F+V<f;V++)A[F+V]+=.22*(1-Math.cos(V/14*6.2832))}_.set(E(A,2));let D=E(s,7);for(let N=0;N<f;N++){let k=D[N];x[N]=qe(k*(i.bank??9),-.27,.27);let F=ni(N/170,3.3,b+7);y[N]=Yt(i.w0??3.3,i.w1??4.9,Mt(F,-.5,.5))+Math.min(1,Math.abs(k)*14)}r.sort((N,k)=>N.s-k.s);let P={o:i,N:f,X:d,Y:_,Z:p,TH:m,K:s,KB:D,BK:x,W:y,notes:r,nat:v,water:L,start:er,finish:er+t,length:t};P.gates=[];let O=i.gates||12;for(let N=1;N<=O;N++)P.gates.push(Math.round(er+t*N/O));return pb(P),mb(P),P}function pb(i){let{X:e,Z:t,N:n}=i,s=1e9,r=-1e9,o=1e9,a=-1e9;for(let A=0;A<n;A++)s=Math.min(s,e[A]),r=Math.max(r,e[A]),o=Math.min(o,t[A]),a=Math.max(a,t[A]);let c=It*jt,l=200;s=Math.floor((s-l)/c)*c,o=Math.floor((o-l)/c)*c;let h=Math.ceil((r+l-s)/c),u=Math.ceil((a+l-o)/c),f=h*jt+1,d=u*jt+1,p=new Float32Array(f*d).fill(1e6),_=new Uint16Array(f*d),m=new Float32Array(f*d),x=new Float32Array(f*d),y=46;for(let A=0;A<n;A++){let E=(e[A]-s)/It,L=(t[A]-o)/It,D=y/It;for(let P=Math.ceil(L-D);P<=L+D;P++)for(let O=Math.ceil(E-D);O<=E+D;O++){let N=(O-E)*It,k=(P-L)*It,F=N*N+k*k;if(F>y*y)continue;let H=P*f+O;F<p[H]&&(p[H]=F,_[H]=A);let V=1/((F+4)*(F+4));m[H]+=V,x[H]+=V*i.Y[A]}}let w=new Uint8Array(h*u),M=165;for(let A=0;A<n;A+=8)for(let E=0;E<u;E++){let L=o+(E+.5)*c-t[A];if(!(Math.abs(L)>M+c))for(let D=0;D<h;D++){let P=s+(D+.5)*c-e[A];P*P+L*L<M*M&&(w[E*h+D]=1)}}let C=new Float32Array(f*d).fill(-999),b=new Float32Array(f*d).fill(60),g=new Float32Array(f*d).fill(60),v=new Float32Array(f*d).fill(4);for(let A=0;A<u;A++)for(let E=0;E<h;E++)if(w[A*h+E])for(let L=A*jt;L<=A*jt+jt;L++)for(let D=E*jt;D<=E*jt+jt;D++){let P=L*f+D;if(C[P]>-998)continue;let O=s+D*It,N=o+L*It,k=i.nat(O,N);if(p[P]>y*y){C[P]=k;continue}let F=ih(i,O,N,_[P]),H=Math.abs(F.lat)-F.w;b[P]=F.lat,g[P]=Math.sqrt(p[P]),v[P]=F.w;let V=qe(F.lat,-F.w-1,F.w+1),J=F.y-Math.tan(F.bank)*V,ue=-Math.sign(F.bank)*F.lat>0,Ee=ue?Mt(Math.abs(F.bank),.05,.2):0;J+=Ee*1.35*Mt(H,-.5,2.8),J-=.32*(1-Ee)*Mt(H,.4,1.8)*(1-Mt(H,2.2,5)),H<0&&(J+=ni(O/5.5,N/5.5,77)*.035);let et=x[P]/m[P]+(J-F.y),te=Yt(J,et,Mt(H,1,7));C[P]=i.water!=null?Yt(te,Math.min(k,k<i.water+3?i.water-1.5:k),Mt(H,2.5,13)):Yt(te,k,Mt(H,3,25))}Object.assign(i,{x0:s,z0:o,nx:f,nz:d,tx:h,tz:u,tiles:w,H:C,LAT:b,DI:g,WI:v})}function ih(i,e,t,n){let s=Math.sin(i.TH[n]),r=Math.cos(i.TH[n]),o=e-i.X[n],a=t-i.Z[n],c=qe(o*s+a*r,-3,3),l=o*r-a*s,h=qe(n+c,0,i.N-1.001),u=Math.floor(h),f=h-u,d=p=>p[u]+(p[u+1]-p[u])*f;return{s:h,lat:l,y:d(i.Y),bank:d(i.BK),w:d(i.W),k:d(i.KB)}}function Nf(i,e,t,n,s=8){let r=n,o=1e18,a=Math.max(0,n-s),c=Math.min(i.N-1,n+s);for(let l=a;l<=c;l++){let h=e-i.X[l],u=t-i.Z[l],f=h*h+u*u;f<o&&(o=f,r=l)}return r}function fn(i,e,t){let n=(e-i.x0)/It,s=(t-i.z0)/It,r=Math.floor(n),o=Math.floor(s);if(r<0||o<0||r>=i.nx-1||o>=i.nz-1)return i.nat(e,t);let a=o*i.nx+r,c=n-r,l=s-o,h=i.H,u=h[a],f=h[a+1],d=h[a+i.nx],p=h[a+i.nx+1];return u<-998||p<-998||f<-998||d<-998?i.nat(e,t):c+l<1?u+(f-u)*c+(d-u)*l:p+(d-p)*(1-c)+(f-p)*(1-l)}function sh(i,e,t,n){let r=fn(i,e-.9,t)-fn(i,e+.9,t),o=fn(i,e,t-.9)-fn(i,e,t+.9),a=1/Math.hypot(r,2*.9,o);return n[0]=r*a,n[1]=2*.9*a,n[2]=o*a,n}function Ts(i,e,t,n){let s=Math.round((t-i.x0)/It),r=Math.round((n-i.z0)/It);return s<0||r<0||s>=i.nx||r>=i.nz?60:e[r*i.nx+s]}function mb(i){let e=(i.o.grip??1)*8.6,t=new Float32Array(i.N);for(let r=0;r<i.N;r++){let o=Math.abs(i.KB[r])+1e-5;t[r]=Math.min(52,Math.sqrt((e+Math.abs(i.BK[r])*7)/o))}for(let r=i.N-2;r>=0;r--)t[r]=Math.min(t[r],Math.sqrt(t[r+1]**2+2*e*.72));i.V=t;let n=0,s=0;for(let r=i.start;r<i.finish;r++){let o=Math.min(e*.7,190/Math.max(n,1))-6e-4*n*n;n=Math.min(t[r],Math.sqrt(n*n+2*Math.max(o,.1))),s+=1/Math.max(n,1)}i.est=s}var Yn={rev:{mass:1150,dr:.85,power:235e3,front:.42,mu:1,brake:1,stab:3.4,rear:1.06,steer:1,top:[54,86,120,156,204]},loppa:{mass:900,dr:.5,power:158e3,front:1,mu:1.05,stab:2.2,rear:1,brake:1.05,steer:1.12,top:[50,80,112,146,186]},elgen:{mass:1290,dr:.3,power:262e3,front:0,mu:1,stab:3,rear:1.09,brake:.97,steer:1.05,top:[58,92,128,166,214]}},nr=.566,Oi=.33,rh=.76,Bi=1.27,Uf=.05,gb=.36,xa=class{constructor(e,t){this.t=e,this.c=t,this.m=t.mass,this.I=[t.mass*1.3,t.mass*1.45,t.mass*.42],this.p=[0,0,0],this.v=[0,0,0],this.q=[0,0,0,1],this.w=[0,0,0],this.R=new Float64Array(9),this.wh=[0,1,2,3].map(n=>({x:n%2?-rh:rh,z:n<2?Bi:-Bi,c:.07,on:!0,slip:0,spin:0,rot:0,road:!0,N:0,cx:0,cy:0,cz:0,sf:0})),this.ev=[],this.obst=null,this.reset(e.start)}reset(e){let t=this.t,n=t.TH[e];this.idx=e,this.p=[t.X[e],fn(t,t.X[e],t.Z[e])+nr+.03,t.Z[e]],this.v=[0,0,0],this.w=[0,0,0];let s=sh(t,this.p[0],this.p[2],[0,1,0]),r=Math.sin(n),o=Math.cos(n),a=s[0]*r+s[2]*o,c=[r-s[0]*a,-s[1]*a,o-s[2]*a],l=Math.hypot(...c);c=c.map(u=>u/l);let h=[s[1]*c[2]-s[2]*c[1],s[2]*c[0]-s[0]*c[2],s[0]*c[1]-s[1]*c[0]];this.q=xb(h,s,c),this.mat(),this.gear=1,this.rpm=1100,this.shift=0,this.delta=0,this.air=0,this.thrP=0,this.beta=0,this.s=e,this.lat=0,this.spinT=0,this.flip=0}mat(){let[e,t,n,s]=this.q,r=this.R;r[0]=1-2*(t*t+n*n),r[1]=2*(e*t+n*s),r[2]=2*(e*n-t*s),r[3]=2*(e*t-n*s),r[4]=1-2*(e*e+n*n),r[5]=2*(t*n+e*s),r[6]=2*(e*n+t*s),r[7]=2*(t*n-e*s),r[8]=1-2*(e*e+t*t)}get speed(){return Math.hypot(this.v[0],this.v[1],this.v[2])}step(e,t){let{t:n,c:s,m:r,R:o,p:a,v:c,w:l}=this,h=[o[0],o[1],o[2]],u=[o[3],o[4],o[5]],f=[o[6],o[7],o[8]];this.idx=Nf(n,a[0],a[2],this.idx,10);let d=ih(n,a[0],a[2],this.idx);this.s=d.s,this.lat=d.lat,this.halfW=d.w;let p=tr(c,f),_=tr(c,h),m=Math.hypot(p,_),x=m>3?Math.atan2(_,Math.abs(p)):0;this.beta=x,this.vf=p;let y=Yt(.56,.17,Mt(m,4,40))*s.steer,w=t.steer*y;p>4&&(w+=qe(x,-.7,.7)*.62),w=qe(w,-.66,.66),this.delta+=qe(w-this.delta,-4.2*e,4.2*e);let M=Math.abs(p)*3.6,C=s.top,b=t.thr,g=!1;t.brk>.1&&p<1.2&&b<.1&&(g=!0),this.spinT=Yt(this.spinT,0,e*3);let v=1+this.spinT*.35,A=1e3+M/C[this.gear-1]*6400*v;g&&(A=1200+M*90),this.shift>0?(this.shift-=e,b=0,this.shift<=0&&(this.gear=this.next)):g||(A>7250&&this.gear<5&&M>C[this.gear-1]*.93?(this.next=this.gear+1,this.shift=.17,t.thr>.5&&this.ev.push("back"),this.ev.push("up")):this.gear>1&&M<C[this.gear-2]*(t.brk>.2?.84:.7)&&(this.next=this.gear-1,this.shift=.11,this.ev.push("down"),t.brk>.3&&Math.random()<.5&&this.ev.push("back"))),t.thr>.7&&M<30&&(A=Math.max(A,4600+Math.sin(this.rpm)*60)),this.air>.15&&t.thr>.5&&(A=Math.min(7500,A+1500)),this.rpm+=(qe(A,1e3,7600)-this.rpm)*Math.min(1,e*(this.shift>0?9:16)),this.thrP>.6&&t.thr<.2&&this.rpm>4800&&this.ev.push("lift"),this.thrP=t.thr;let E=b*Math.min(s.power/Math.max(Math.abs(p),6),r*13.5-this.gear*900);M>C[4]&&(E=0),g&&(E=p>-9?-r*4.5*t.brk:0);let L=g?0:t.brk*r*10.5*s.brake,D=[0,-r*9.81,0],P=[0,0,0],O=[0,1,0],N=0,k=t.drift&&!t.hb&&p>4?Mt(Math.abs(t.steer),.3,.8)*Mt(m,8,15)*(1-Mt(Math.abs(x),.3,.6))*(s.dr??1):0;this.dr=(this.dr||0)+(k-(this.dr||0))*Math.min(1,e*(k>(this.dr||0)?5:3));let F=this.dr,H=(n.o.grip??1)*1.12*s.mu;for(let Y=0;Y<4;Y++){let ie=this.wh[Y],de=h[0]*ie.x+u[0]*Uf+f[0]*ie.z,Re=h[1]*ie.x+u[1]*Uf+f[1]*ie.z,Te=h[2]*ie.x+u[2]*Uf+f[2]*ie.z,Ze=a[0]+de,le=a[1]+Re,ye=a[2]+Te,I=fn(n,Ze-u[0]*.55,ye-u[2]*.55);sh(n,Ze,ye,O);let st=Math.max(.35,tr(u,O)),Le=(le-I-u[1]*0)*O[1]/st,We=gb+Oi-Le,fe=Y<2;if(ie.slip=0,ie.on=We>0&&u[1]>.2,!ie.on){ie.c+=(-.12-ie.c)*Math.min(1,e*10),ie.N=0,ie.spin=Yt(ie.spin,b*40+Math.abs(p)/Oi*.8,e*4),ie.rot+=ie.spin*e;continue}N++,We=Math.min(We,.42),ie.c=qe(We,-.12,.27);let tt=de-u[0]*(Le-.2),Ie=Re-u[1]*(Le-.2),Ge=Te-u[2]*(Le-.2),R=c[0]+l[1]*Ge-l[2]*Ie,S=c[1]+l[2]*tt-l[0]*Ge,X=c[2]+l[0]*Ie-l[1]*tt,pe=R*O[0]+S*O[1]+X*O[2],ce=r*33*We-pe*r*(pe<0?2.9:2.3);We>.24&&(ce+=r*190*(We-.24)),ce=qe(ce,0,r*26),ie.N=ce;let Ce=fe?this.delta:0,Pe=Math.cos(Ce),ae=Math.sin(Ce),re=f[0]*Pe+h[0]*ae,Se=f[1]*Pe+h[1]*ae,Ve=f[2]*Pe+h[2]*ae,U=re*O[0]+Se*O[1]+Ve*O[2];re-=O[0]*U,Se-=O[1]*U,Ve-=O[2]*U,U=1/Math.hypot(re,Se,Ve),re*=U,Se*=U,Ve*=U;let oe=O[1]*Ve-O[2]*Se,me=O[2]*re-O[0]*Ve,be=O[0]*Se-O[1]*re,we=R*re+S*Se+X*Ve,Fe=R*oe+S*me+X*be,ot=Nf(n,a[0]+tt,a[2]+Ge,this.idx,4),ge=Math.abs(ih(n,a[0]+tt,a[2]+Ge,ot).lat),dt=ge-n.W[ot];ie.road=dt<.3;let Ye=Mt(dt,0,1.6);ie.sf=Ye;let ut=H*Yt(1,.74,Ye)*(fe?1:(s.rear??1.04)*(1-.3*F))*ce,Wt=Math.atan2(Fe,Math.abs(we)+.6),mn=-Math.sin(1.42*Math.atan(9.5*Wt))*ut,Rn=E*(fe?s.front:1-s.front)*.5*1;if(L>0&&(Rn-=Math.sign(we)*Math.min(1,Math.abs(we)*1.2)*L*(fe?.3:.2)),t.hb&&!fe){let Pn=Math.hypot(we,Fe)+.4;Rn=-we/Pn*ut*.62,mn=-Fe/Pn*ut*.68,ie.slip=Math.min(1,Pn/8),ie.spin=0}else{let Pn=ut*.96,Mi=0;Math.abs(Rn)>Pn&&(Mi=Math.abs(Rn)/Pn-1,Rn=Math.sign(Rn)*Pn*(1-Math.min(.12,Mi*.1)));let Wa=Math.sqrt(Math.max(0,1-(Rn/(ut+1))**2));mn*=Math.max(fe?.62:s.front>0?.72:.62,Wa),Mi>0&&Rn>0&&(this.spinT=Math.min(1.2,this.spinT+Mi*e*5),ie.slip=Math.min(1,.3+Mi*.6)),ie.slip=Math.max(ie.slip,Mt(Math.abs(Wt),.12,.5)*Mt(m,3,12)),t.brk>.6&&!g&&m>4&&(ie.slip=Math.max(ie.slip,.55)),ie.spin=we/Oi*(1+(Mi>0?this.spinT*.8:0))}ie.rot+=ie.spin*e;let co=ce*(.012+Ye*.085)+Ye*we*we*.35;Rn-=Math.sign(we)*Math.min(Math.abs(we),1)*co;let lo=O[0]*ce+re*Rn+oe*mn,dr=O[1]*ce+Se*Rn+me*mn,pr=O[2]*ce+Ve*Rn+be*mn;D[0]+=lo,D[1]+=dr,D[2]+=pr,P[0]+=Ie*pr-Ge*dr,P[1]+=Ge*lo-tt*pr,P[2]+=tt*dr-Ie*lo,ie.cx=a[0]+de-u[0]*Le,ie.cy=I,ie.cz=a[2]+Te-u[2]*Le}let V=this.speed,J=.52*V;D[0]-=J*c[0],D[1]-=J*c[1]*.4,D[2]-=J*c[2];let ue=this.air;this.air=N?0:this.air+e,N&&ue>.28&&this.ev.push(["land",Math.min(1,ue),Math.abs(this.vy0||0)]),N||(this.vy0=c[1]);let Ee=tr(l,u);if(N>=2){let Y=(s.stab??3)+Mt(Math.abs(x),.45,1)*2.2;t.hb&&(Y*=.25);let ie=H*10.2/Math.max(m,6),de=qe(p*Math.tan(t.steer*y*.9)/2.54,-ie,ie)*(t.hb?1.6:1+.4*F);yg(P,u,(de-Ee)*Y*this.I[1]),!t.hb&&m>8&&yg(P,u,x*this.I[1]*Mt(Math.abs(x),.3,.8)*5.5)}else{sh(n,a[0],a[2],O);let Y=u[1]*O[2]-u[2]*O[1],ie=u[2]*O[0]-u[0]*O[2],de=u[0]*O[1]-u[1]*O[0],Re=r*5.5;P[0]+=Y*Re-l[0]*r*1.7,P[1]+=ie*Re-l[1]*r*1.2,P[2]+=de*Re-l[2]*r*1.7}for(let Y=0;Y<8;Y++){let ie=Y&1?.78:-.78,de=Y&2?.72:-.3,Re=Y&4?1.95:-1.95,Te=h[0]*ie+u[0]*de+f[0]*Re*(Y&2?.45:1),Ze=h[1]*ie+u[1]*de+f[1]*Re*(Y&2?.45:1),le=h[2]*ie+u[2]*de+f[2]*Re*(Y&2?.45:1),ye=fn(n,a[0]+Te,a[2]+le)-(a[1]+Ze);if(ye<=0)continue;let I=c[0]+l[1]*le-l[2]*Ze,st=c[1]+l[2]*Te-l[0]*le,Le=c[2]+l[0]*Ze-l[1]*Te,We=qe(r*70*Math.min(ye,.4)-st*r*3.5,0,r*30),fe=.4*We/(Math.hypot(I,Le)+.5),tt=-I*fe,Ie=-Le*fe;D[0]+=tt,D[1]+=We,D[2]+=Ie,P[0]+=Ze*Ie-le*We,P[1]+=le*tt-Te*Ie,P[2]+=Te*We-Ze*tt,st<-3&&this.ev.push(["hit",Math.min(1,-st/10)])}for(let Y=0;Y<3;Y++)c[Y]+=D[Y]/r*e;let et=tr(P,h)/this.I[0],te=tr(P,u)/this.I[1],xe=tr(P,f)/this.I[2];for(let Y=0;Y<3;Y++)l[Y]+=(h[Y]*et+u[Y]*te+f[Y]*xe)*e;let De=Math.hypot(...l);if(De>7){let Y=7/De;l[0]*=Y,l[1]*=Y,l[2]*=Y}this.obst&&this.collide(h,f);for(let Y=0;Y<3;Y++)a[Y]+=c[Y]*e;let ze=this.q,[Ae,Oe,j,K]=ze,ne=l[0]*e*.5,Z=l[1]*e*.5,W=l[2]*e*.5;ze[0]+=ne*K+Z*j-W*Oe,ze[1]+=Z*K+W*Ae-ne*j,ze[2]+=W*K+ne*Oe-Z*Ae,ze[3]+=-ne*Ae-Z*Oe-W*j;let se=1/Math.hypot(...ze);for(let Y=0;Y<4;Y++)ze[Y]*=se;this.mat(),this.flip=o[4]<.35?this.flip+e:0}bump(e,t){let{p:n,v:s,w:r,R:o}=this,a=.87;if(Math.abs(n[1]-e.p[1])>1.35)return null;let c=n[0]-e.p[0],l=n[2]-e.p[2];if(c*c+l*l>20)return null;let h=2*a,u=null;for(let et of[-1.2,0,1.2])for(let te of[-1.2,0,1.2]){let xe=c+o[6]*et-e.R[6]*te,De=l+o[8]*et-e.R[8]*te,ze=Math.hypot(xe,De);ze<h&&(h=ze,u=[xe,De,et,te])}if(!u)return null;let f=1,d=0;h>.001&&(f=u[0]/h,d=u[1]/h);let p=2*a-h;n[0]+=f*p*.5,n[2]+=d*p*.5,e.p[0]-=f*p*.5,e.p[2]-=d*p*.5;let _=o[6]*u[2]-f*a,m=o[8]*u[2]-d*a,x=e.R[6]*u[3]+f*a,y=e.R[8]*u[3]+d*a,w=s[0]+r[1]*m-e.v[0]-e.yaw*y,M=s[2]-r[1]*_-e.v[2]+e.yaw*x,C=w*f+M*d;if(C>=0||t)return null;let b=1/this.m,g=1/e.m,v=1/this.I[1],A=1/e.I1,E=m*f-_*d,L=y*f-x*d,D=-1.4*C/(b+g+E*E*v+L*L*A),P=-d,O=f,N=w*P+M*O,k=m*P-_*O,F=y*P-x*O,H=qe(-N/(b+g+k*k*v+F*F*A),-.3*D,.3*D),V=f*D+P*H,J=d*D+O*H;s[0]+=V*b,s[2]+=J*b,s[1]+=Math.min(1.4,D*b*.16),r[1]+=(E*D+k*H)*v;let ue=[-V*g,-J*g],Ee=-(L*D+F*H)*A;return e.v[0]+=ue[0],e.v[2]+=ue[1],e.yaw+=Ee,{a:Math.min(1,-C/9),dv:ue,dw:Ee}}collide(e,t){let{p:n,v:s,w:r}=this;this.obst.query(n[0],n[2],3.4,o=>{if(n[1]-nr>o.y+o.h)return;let a=o.x-n[0],c=o.z-n[2],l=a*e[0]+c*e[2],h=a*t[0]+c*t[2],u=qe(l,-.84,.84),f=qe(h,-2.02,2.02),d=l-u,p=h-f,_=Math.hypot(d,p);if(_>o.r)return;if(o.soft){if(!o.hit){o.hit=!0;let H=this.speed;this.ev.push(["soft",o,H]),s[0]*=o.keep,s[2]*=o.keep}return}let m,x;if(_>1e-4)m=-(d*e[0]+p*t[0])/_,x=-(d*e[2]+p*t[2])/_;else{let H=Math.hypot(a,c)||1;m=-a/H,x=-c/H}let y=Math.hypot(m,x)||1;m/=y,x/=y;let w=o.r-_;n[0]+=m*w,n[2]+=x*w;let M=e[0]*u+t[0]*f,C=e[2]*u+t[2]*f,b=s[0]+r[1]*C,g=s[2]-r[1]*M,v=b*m+g*x;if(v>=0)return;let A=C*m-M*x,E=1/this.m,L=1/(this.I[1]*1.6),D=-1.22*v/(E+A*A*L),P=-x,O=m,N=b*P+g*O,k=C*P-M*O,F=qe(-N/(E+k*k*L),-.25*D,.25*D);s[0]+=(m*D+P*F)*E,s[2]+=(x*D+O*F)*E,r[1]+=(A*D+k*F)*L,this.ev.push(["crash",Math.min(1,-v/14),o])})}},tr=(i,e)=>i[0]*e[0]+i[1]*e[1]+i[2]*e[2],yg=(i,e,t)=>{i[0]+=e[0]*t,i[1]+=e[1]*t,i[2]+=e[2]*t};function xb(i,e,t){let n=i[0],s=i[1],r=i[2],o=e[0],a=e[1],c=e[2],l=t[0],h=t[1],u=t[2],f=n+a+u,d;return f>0?(d=.5/Math.sqrt(f+1),[(c-h)*d,(l-r)*d,(s-o)*d,.25/d]):n>a&&n>u?(d=2*Math.sqrt(1+n-a-u),[.25*d,(o+s)/d,(l+r)/d,(c-h)/d]):a>u?(d=2*Math.sqrt(1+a-n-u),[(o+s)/d,.25*d,(h+c)/d,(l-r)/d]):(d=2*Math.sqrt(1+u-n-a),[(l+r)/d,(h+c)/d,.25*d,(s-o)/d])}var oh=class{constructor(e=8){this.c=e,this.m=new Map}add(e){let t=Math.floor(e.x/this.c)*73856+Math.floor(e.z/this.c),n=this.m.get(t);n||this.m.set(t,n=[]),n.push(e)}query(e,t,n,s){let r=this.c;for(let o=Math.floor((e-n)/r);o<=Math.floor((e+n)/r);o++)for(let a=Math.floor((t-n)/r);a<=Math.floor((t+n)/r);a++){let c=this.m.get(o*73856+a);if(c)for(let l of c)s(l)}}};function ah(i,e=1){let t=i.t,n=i.speed,s=5+n*.42,r=Math.min(t.N-2,Math.round(i.s+s)),o=t.KB[Math.min(t.N-1,r+4)],a=qe(o*38,-1,1)*Math.max(0,t.W[r]-1.7),c=t.TH[r],l=t.X[r]+Math.cos(c)*a-i.p[0],h=t.Z[r]-Math.sin(c)*a-i.p[2],u=i.R,f=l*u[6]+h*u[8],d=l*u[0]+h*u[2],p=Math.atan2(d,f),m=t.V[Math.min(t.N-1,Math.round(i.s+3+n*.12))]*e-n;return{steer:qe(p*3.2-i.w[1]*.12,-1,1),thr:m>0?qe(m*.5+.15,0,1)*(Math.abs(i.beta)>.6?.5:1):0,brk:m<-1?qe(-m*.25,0,1):0,hb:!1}}var Mg={sommer:{sky:[3111128,9422062,14478322],cloud:16777215,cl:.6,fog:12178402,fogD:[35,400],sun:[-.75,.62],sunC:16772816,sunI:2.7,hemi:[13624063,10132088,1.9],road:[13609087,12424043],rut:8150084,grass:[8229200,9676129],forest:6255424,shoulder:13481882,trees:[["gran",.42],["lauv",.38],["furu",.2]],leaf:[[8033360,11123560],[6850128,10006624]],con:[5073994,8231522],trunk:6965819,tuft:[11978358,8362578],flowers:[16777215,16046154,13073376],exp:1.3,sat:1.12,dust:13610632,dustA:.5,hill:[8364200,10336708]},host:{sky:[3891102,15770986,16767392],cloud:16768192,cl:.56,fog:15251852,fogD:[30,370],sun:[.55,.27],sunC:16763794,sunI:2.8,hemi:[13226224,9732202,1.8],road:[12887684,11439980],rut:6967616,grass:[10127944,11770453],forest:8022584,shoulder:12559494,trees:[["bjork",.52],["gran",.3],["lauv",.18]],leaf:[[14258734,15775808],[12870442,14715448]],con:[3888192,6453068],trunk:5914680,tuft:[13676640,11045448],flowers:[15253616,14182976],exp:1.45,sat:1.12,dust:14199936,dustA:.5,hill:[11109514,13672588]},vinter:{sky:[4885200,11850990,15397624],cloud:16777215,cl:.58,fog:14017775,fogD:[30,370],sun:[-.5,.36],sunC:16770756,sunI:2,hemi:[13624063,11583704,1.45],road:[13884388,12569304],rut:9411762,grass:[15660024,14871283],forest:14082284,shoulder:16054266,trees:[["gran",.74],["bjork",.16],["furu",.1]],leaf:[[13621474,15265524],[12898267,14871025]],con:[3824212,6061172],trunk:5521980,snow:1,tuft:[13220234,14673646],flowers:null,exp:1.3,sat:1.08,dust:16054527,dustA:.62,hill:[10729938,13031142]},fjord:{sky:[3428510,15044498,16765856],cloud:16763316,cl:.55,fog:15775637,fogD:[45,430],sun:[.42,.2],sunC:16758396,sunI:3,hemi:[13420788,9206904,1.85],road:[12825250,11180428],rut:7035989,grass:[7508058,9742174],forest:6190920,shoulder:12168354,trees:[["bjork",.5],["gran",.3],["furu",.2]],leaf:[[8362572,11845476],[7113288,10663004]],con:[4154192,7180128],trunk:6178364,tuft:[12763248,8822866],flowers:[16777215,13073376,15227530],exp:1.35,sat:1.15,dust:14270376,dustA:.45,hill:[6972822,11109273],dens:.3,water:[1006200,3123368]},natt:{sky:[462114,1386058,2834534],cloud:3360366,cl:.5,fog:1451071,fogD:[30,300],sun:[-.6,.55],sunC:9416959,sunI:.75,hemi:[4874912,2634314,1.25],road:[12162938,10649698],rut:6967359,grass:[7373392,8688988],forest:5531196,shoulder:12429454,trees:[["gran",.6],["furu",.25],["lauv",.15]],leaf:[[6126152,8229976],[5599306,7704661]],con:[4153416,6258776],trunk:5980213,tuft:[10136676,8362578],flowers:[16777215],exp:1.3,sat:1.08,dust:11902084,dustA:.42,hill:[1714764,2241624],night:1}};var ch=i=>new it().setHex(i);function En(i){let e=[],t=[],n=[],s=new B,r=new B,o=new B,a=new B,c=new B,l=new B,h=new it;for(let f of i){let p=(f.g.index?f.g.toNonIndexed():f.g).attributes.position,_=new Tt;_.compose(new B(...f.p||[0,0,0]),new Jt().setFromEuler(new ei(...f.r||[0,0,0])),new B(...f.s||[1,1,1]));let m=_.determinant()<0,x=[];for(let y=0;y<p.count;y++){if(s.fromBufferAttribute(p,y),f.j){let w=g=>Fi(Math.round(s.x*97),Math.round(s.y*97),Math.round(s.z*97)+g*131+(f.seed||0))-.5,M=w(1),C=w(2),b=w(3);s.x+=M*f.j,s.y+=C*f.j,s.z+=b*f.j}f.f&&f.f(s),s.applyMatrix4(_),x.push(s.clone())}for(let y=0;y<x.length;y+=3){r.copy(x[y]),o.copy(x[m?y+2:y+1]),a.copy(x[m?y+1:y+2]);let w=c.subVectors(o,r).cross(l.subVectors(a,r)).normalize().clone();for(let M of[r,o,a])e.push(M.x,M.y,M.z),t.push(w.x,w.y,w.z),typeof f.c=="function"?f.c(M,w,h):h.setHex(f.c),n.push(h.r,h.g,h.b)}}let u=new Nt;return u.setAttribute("position",new mt(e,3)),u.setAttribute("normal",new mt(t,3)),u.setAttribute("color",new mt(n,3)),u.computeBoundingSphere(),u}var _a=(i,e,t,n,s)=>{let r=ch(i),o=ch(e),a=ch(15922939);return(c,l,h)=>{let u=ql.clamp((c.y-t)/(n-t),0,1)*.6+ql.clamp(l.y*.5+.35,0,1)*.4;h.copy(r).lerp(o,u),s&&l.y>.12&&h.lerp(a,Math.min(1,(l.y-.12)*2.6)*s)}};function Sg(i){let e={},t=i.snow||0,n=ch(i.trunk),s=(c,l,h)=>{h.copy(n).multiplyScalar(.75+.35*Math.max(0,l.x*.6+.4))},r=(c,l)=>{let h=l?3:6,u=[{g:new Lt(.16,.3,2.2,l?4:6,1,!0),p:[0,1,0],c:s}],f=11.5;for(let d=0;d<h;d++){let p=d/h,_=(2.55*(1-p)+.35)*(1+.12*Math.sin(c+d*2.1)),m=l?5.2:3.1;u.push({g:new ms(_,m,l?5:8,1,!1),p:[Math.sin(c+d)*.1,1.5+p*(f-2.6)+m/2,Math.cos(c*2+d)*.1],r:[.04*Math.sin(d+c),d*1.3+c,.04*Math.cos(d)],j:l?0:.42,seed:c*7+d,c:_a(i.con[0],i.con[1],2,f,t)})}return En(u)},o=(c,l)=>{let h=[{g:new Lt(.17,.34,9,l?4:6,l?1:3,!0),p:[0,4.4,0],f:f=>{f.x+=Math.sin(f.y*.4+c)*.22},c:(f,d,p)=>{p.setHex(f.y>4?11036991:7031354).multiplyScalar(.8+.3*Math.max(0,d.x))}}],u=[[0,9.6,0,2.2],[1.4,8.2,.5,1.5],[-1.3,8.6,-.6,1.6],[.2,11,.3,1.3]];return(l?u.slice(0,2):u).forEach((f,d)=>h.push({g:new es(f[3],l?0:1),p:[f[0],f[1],f[2]],s:[1.15,.55,1.15],j:l?0:.4,seed:c+d*5,c:_a(i.con[0],i.con[1],7,12,t)})),En(h)},a=(c,l,h,u)=>{let f=[{g:new Lt(u?.1:.2,u?.19:.42,4.6,l?4:6,l?1:3,!0),p:[0,2.2,0],f:p=>{p.x+=Math.sin(p.y*.5+c)*.2},c:u?(p,_,m)=>{let x=Fi(Math.round(p.y*2.2),Math.round(Math.atan2(p.z,p.x)*1.3),3)<.22;m.setHex(x?3814450:15328474)}:s}];!l&&!u&&f.push({g:new Lt(.08,.17,2.6,5,1,!0),p:[.75,4.3,.1],r:[0,0,-.75],c:s},{g:new Lt(.08,.16,2.4,5,1,!0),p:[-.6,4.5,-.2],r:[.2,0,.65],c:s});let d=u?[[0,6,0,1.5],[.5,7.6,.2,1.25],[-.6,4.9,.3,1.1],[.7,5,-.4,1.05],[0,8.9,0,.8]]:[[0,6.9,0,2.2],[1.7,5.7,.4,1.7],[-1.7,6,-.3,1.8],[.3,5.6,-1.6,1.5],[-.2,8.6,.2,1.45],[.1,5.5,1.5,1.4]];return(l?d.slice(0,3):d).forEach((p,_)=>f.push({g:new es(p[3]*(l?1.15:1),l?0:1),p:[p[0]+Math.sin(c*3+_)*.3,p[1],p[2]+Math.cos(c*5+_)*.3],s:[1.12,u?1:.82,1.12],j:l?0:p[3]*.3,seed:c*3+_,c:_a(h[0],h[1],4,9.5,t*.9)})),En(f)};return e.gran=[[r(1),r(1,1)],[r(4.4),r(4.4,1)]],e.furu=[[o(1),o(1,1)]],e.lauv=[[a(1,0,i.leaf[0]),a(1,1,i.leaf[0])],[a(3.3,0,i.leaf[1]),a(3.3,1,i.leaf[1])]],e.bjork=[[a(2,0,i.leaf[0],1),a(2,1,i.leaf[0],1)],[a(5,0,i.leaf[1],1),a(5,1,i.leaf[1],1)]],e}function Ff(i,e){return En([{g:new es(1,1),s:[1.2,.75,1],j:.5,seed:i,c:_a(7171178,10197137,-.6,.8,e)}])}function bg(i){return En([[0,.5,0,.8],[.7,.4,.2,.55],[-.6,.38,-.2,.6]].map((e,t)=>({g:new es(e[3],1),p:e.slice(0,3),s:[1,.8,1],j:.28,seed:t,c:_a(i.leaf[0][0],i.leaf[0][1],0,1.2,i.snow)})))}function Tg(){let i=new Nt,e=[],t=[];for(let n=0;n<5;n++){let s=n*2.4,r=.1+.05*n,o=Math.cos(s)*r,a=Math.sin(s)*r,c=.35+.3*(n*7%5)/5,l=.045,h=Math.cos(s)*.16,u=Math.sin(s)*.16,f=-Math.sin(s+.7)*l,d=Math.cos(s+.7)*l;e.push(o-f,0,a-d,o+f,0,a+d,o+h,c,a+u),t.push(.62,.62,.62,.62,.62,.62,1.15,1.15,1.15)}return i.setAttribute("position",new mt(e,3)),i.setAttribute("color",new mt(t,3)),i.setAttribute("normal",new mt(new Array(15).fill([0,1,0]).flat(),3)),i}function wg(){return En([{g:new ms(.02,.4,3),p:[0,.2,0],c:7178821},{g:new Zo(.075),p:[0,.42,0],s:[1.2,.6,1.2],c:16777215}])}function Eg(i,e,t,n,s){let r=s?2.6:.35;return En([{g:new lt(.16,.8,.2),p:[-.1,.4,0],c:e},{g:new lt(.16,.8,.2),p:[.1,.4,0],c:e},{g:new Lt(.2,.25,.68,6),p:[0,1.1,0],s:[1,1,.75],c:i},{g:new Lt(.065,.075,.62,5),p:[.3,s?1.55:1.12,0],r:[0,0,s?-.35:r],c:i},{g:new Lt(.065,.075,.62,5),p:[-.3,s?1.55:1.12,0],r:[0,0,s?.35:-r],c:i},{g:new es(.16,1),p:[0,1.62,0],c:t},{g:new Lt(.13,.18,.16,7),p:[0,1.74,0],c:n}])}function Ag(i){let n=(o,a,c)=>{c.setHex(i?15922939:7307846),a.y<.2&&c.setHex(4864560)},s=[{g:new lt(7,3,5),p:[0,1.5,0],c:10104612},{g:new lt(7.4,.5,5.4),p:[0,.1,0],c:7828333}],r=new Ii([new ve(-2.5,0),new ve(2.5,0),new ve(0,1.9)]);s.push({g:new gs(r,{depth:7,bevelEnabled:!1}),p:[-3.5,3,0],r:[0,Math.PI/2,0],c:10104612});for(let o of[-1,1])s.push({g:new lt(7.9,.28,3.6),p:[0,3.98,o*1.42],r:[o*.65,0,0],c:n});s.push({g:new lt(.8,1.9,.8),p:[1.8,5,.5],c:9275264},{g:new lt(1,2,.12),p:[-1.2,1.3,2.52],c:3099196});for(let o of[.6,2.3])s.push({g:new lt(1.2,1.1,.1),p:[o,1.8,2.51],c:15789282},{g:new lt(.94,.84,.12),p:[o,1.8,2.53],c:16766090});for(let o of[-3.5,3.5])for(let a of[-2.5,2.5])s.push({g:new lt(.18,3.1,.18),p:[o,1.5,a],c:15789282});for(let o of[-1.1,1.1])for(let a of[-3.52,3.52])s.push({g:new lt(.1,.9,.9),p:[a,1.8,o],c:15789282},{g:new lt(.13,.7,.7),p:[a,1.8,o],c:16766090});return En(s)}function Cg(){let t=[{g:new lt(.75,.95,1.9),p:[0,1.75,0],j:.12,c:5060908},{g:new lt(.6,.85,.7),p:[0,2.05,.95],r:[-.4,0,0],j:.1,c:5060908},{g:new lt(.32,.38,.95),p:[0,2.45,1.6],r:[.35,0,0],c:5060908},{g:new lt(.12,.35,.12),p:[0,1.95,1.3],c:5060908}];for(let n of[-.24,.24])for(let s of[-.75,.7])t.push({g:new Lt(.09,.07,1.45,5),p:[n,.7,s],c:9405042});for(let n of[-1,1]){t.push({g:new lt(.75,.06,.4),p:[n*.6,2.95,1.25],r:[0,n*.3,n*.35],c:12100484});for(let s=0;s<4;s++)t.push({g:new ms(.05,.35,4),p:[n*(.4+s*.2),3.15+s*.07,1.4-s*.08],c:13219220})}return En(t)}function Rg(){let i=[];for(let t=0;t<2;t++)for(let n of[-.09,.09])i.push({g:new Lt(.045,.05,1.5,5),p:[n,.6,t*1.5-1.5],c:9406074});for(let t=0;t<7;t++)i.push({g:new Lt(.035,.045,2.5,4),p:[0,.62,-1.6+t*.42],r:[.95,0,0],c:t%2?10195589:8748144});return En(i)}function Pg(){return En([{g:new Lt(.62,.62,1.15,12),p:[0,.6,0],r:[0,0,Math.PI/2],j:.05,c:(i,e,t)=>{t.setHex(Math.abs(e.x)>.8?15126414:13610594)}}])}function Ig(){let i=[];return[[0,.3],[.62,.3],[-.62,.3],[.31,.83],[-.31,.83],[0,1.36]].forEach(([e,t],n)=>i.push({g:new Lt(.29,.31,5,8),p:[e,t,n%3*.15],r:[Math.PI/2,0,0],c:(s,r,o)=>{o.setHex(Math.abs(r.z)>.8?14727557:7295296)}})),En(i)}function Lg(i){let e=[{g:new ms(2.5,1.1,4),p:[0,2.75,0],r:[0,Math.PI/4,0],c:i}];for(let t of[-1.6,1.6])for(let n of[-1.6,1.6])e.push({g:new Lt(.05,.05,2.3,5),p:[t,1.1,n],c:14606046});return e.push({g:new lt(2.6,.9,.7),p:[0,.45,-1.1],c:15921126}),En(e)}var Ht=i=>new it().setHex(i),ii;function Of(){if(ii)return ii;let i=256,e=new Uint8Array(i*i*4),t=(s,r,o,a)=>{let c=s/i*o,l=r/i*o,h=Math.floor(c),u=Math.floor(l),f=c-h,d=l-u;f=f*f*(3-2*f),d=d*d*(3-2*d);let p=(_,m)=>Fi((_%o+o)%o,(m%o+o)%o,a);return Yt(Yt(p(h,u),p(h+1,u),f),Yt(p(h,u+1),p(h+1,u+1),f),d)},n=(s,r,o,a,c)=>{let l=.5,h=0,u=0;for(let f=0;f<c;f++)h+=l*t(s,r,o<<f,a+f),u+=l,l*=.5;return h/u};for(let s=0;s<i;s++)for(let r=0;r<i;r++){let o=(s*i+r)*4;e[o]=n(r,s,4,1,5)*255,e[o+1]=n(r,s,16,9,4)*255,e[o+2]=t(r,s,128,21)*255,e[o+3]=n(r,s,8,31,2)*255}return ii=new Vs(e,i,i),ii.wrapS=ii.wrapT=Ir,ii.magFilter=xn,ii.minFilter=ns,ii.generateMipmaps=!0,ii.anisotropy=4,ii.needsUpdate=!0,ii}function Bf(i,e=512,t=96,n="#ff5a1f",s="#fff6e8"){let r=document.createElement("canvas");r.width=e,r.height=t;let o=r.getContext("2d");o.fillStyle=n,o.fillRect(0,0,e,t),o.fillStyle="#10151f";for(let c=0;c<e/12;c++)c%2?o.fillRect(c*12,0,12,8):o.fillRect(c*12,t-8,12,8);o.fillStyle=s,o.font=`italic 800 ${t*.62}px "Barlow Condensed",sans-serif`,o.textAlign="center",o.textBaseline="middle",o.fillText(i,e/2,t*.53);let a=new ps(r);return a.colorSpace=hn,a.anisotropy=4,a}var lh=class{constructor(e,t){this.t=e,this.q=t;let n=this.th=Mg[e.o.theme],s=this.scene=new Gs;this.time={value:0},this.obst=new oh,this.break=[],this.fly=[],this.people=[],this.clusters=[],s.fog=new Po(Ht(n.fog),n.fogD[0],n.fogD[1]);let[r,o]=n.sun;this.sd=new B(Math.sin(r)*Math.cos(o),Math.sin(o),-Math.cos(r)*Math.cos(o)*-1);let a=this.sun=new ia(n.sunC,n.sunI);a.castShadow=!0;let c=62;Object.assign(a.shadow.camera,{left:-c,right:c,top:c,bottom:-c,near:10,far:330}),a.shadow.mapSize.set(t.sh,t.sh),a.shadow.bias=-6e-4,a.shadow.normalBias=.06,s.add(a,a.target),s.add(this.hemi=new Qo(n.hemi[0],n.hemi[1],n.hemi[2])),this.sky(),this.terrain(),e.water!=null&&this.lake(),this.place()}sky(){let e=this.th,t=new Zt({side:nn,depthWrite:!1,fog:!1,uniforms:{a:{value:Ht(e.sky[0])},b:{value:Ht(e.sky[1])},c:{value:Ht(e.sky[2])},cc:{value:Ht(e.cloud)},sc:{value:Ht(e.sunC)},sd:{value:this.sd},n:{value:Of()},t:this.time,cl:{value:e.cl},night:{value:e.night||0}},vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:`varying vec3 d;uniform vec3 a,b,c,cc,sc,sd;uniform sampler2D n;uniform float t,cl,night;
    void main(){vec3 v=normalize(d);float h=max(v.y,0.);vec3 k=mix(c,b,smoothstep(0.,.16,h));k=mix(k,a,smoothstep(.1,.62,h));
    float sd_=max(dot(v,sd),0.);vec2 u=v.xz/(h+.22);float w=texture2D(n,u*.035+t*.0006).a;float x=texture2D(n,u*.11+vec2(w*.09)+t*.0011).r*.72+w*.42;x+=(texture2D(n,u*.5).g-.5)*.05;
    float f=smoothstep(cl,cl+.07,x-.02)*smoothstep(.01,.12,v.y);float sh=smoothstep(cl+.02,cl+.3,x);
    if(night>.5){vec2 g=v.xz/(h+.35)*46.;vec2 id=floor(g);float r=fract(sin(dot(id,vec2(12.9,78.2)))*43758.5);vec2 o=fract(g)-.5-vec2(fract(r*17.)-.5,fract(r*31.)-.5)*.6;k+=step(.86,r)*smoothstep(.09,.0,length(o))*(.4+r)*vec3(.8,.9,1.)*(1.-f);k+=vec3(.85,.93,1.)*smoothstep(.9988,.9991,sd_)*1.6;
     float au=texture2D(n,vec2(v.x*.6+t*.004,.3)).r;float band=exp(-pow((v.y-.34-au*.22)/.13,2.));k+=vec3(.08,.75,.42)*band*(.25+.6*texture2D(n,vec2(v.x*5.+t*.01,.7)).g)*smoothstep(-.2,.6,v.z)*.55;}
    else k+=sc*(pow(sd_,900.)*9.+pow(sd_,40.)*.32+pow(sd_,6.)*.16);
    k=mix(k,mix(cc*1.7,mix(cc,b,.3)*1.15,sh)*(night>.5?.5:1.)+sc*pow(sd_,8.)*.25*(1.-night),f*.93);gl_FragColor=vec4(k,1.);}`}),n=new _t(new Ko(10,24,16),t);n.frustumCulled=!1,n.renderOrder=-10,this.scene.add(n),this.skyM=n;let s=[],r=[],o=[],a=90;for(let h=0;h<2;h++){let u=Ht(e.hill[1-h]),f=Ht(e.sky[2]),d=h?760:940,p=s.length/3;for(let _=0;_<=a;_++){let m=_/a*6.28318,x=_%a,y=(h?26:62)+(ni(x*.31,h*9,5)*.5+.5)*(h?46:95)+Fi(x,h,3)*(h?9:20);s.push(Math.cos(m)*d,-60,Math.sin(m)*d,Math.cos(m)*d,y,Math.sin(m)*d),r.push(f.r,f.g,f.b);let w=u.clone().lerp(f,.12);if(r.push(w.r,w.g,w.b),_<a){let M=p+_*2;o.push(M,M+1,M+2,M+1,M+3,M+2)}}}let c=new Nt;c.setAttribute("position",new mt(s,3)),c.setAttribute("color",new mt(r,3)),c.setIndex(o);let l=this.hills=new _t(c,new ji({vertexColors:!0,fog:!1,side:un}));l.frustumCulled=!1,l.renderOrder=-9,this.scene.add(l)}terrain(){let e=this.t,t=this.th,n=this.scene,s={nT:{value:Of()},r0:{value:Ht(t.road[0])},r1:{value:Ht(t.road[1])},rr:{value:Ht(t.rut)},g0:{value:Ht(t.grass[0])},g1:{value:Ht(t.grass[1])},gf:{value:Ht(t.forest)},sh:{value:Ht(t.shoulder)},snow:{value:t.snow||0},wl:{value:e.water??-9999}},r=new Dn({color:16777215});r.onBeforeCompile=m=>{Object.assign(m.uniforms,s),m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aR;varying vec3 vR;varying vec3 vW;varying vec3 vN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vR=aR;vW=position;vN=normal;`),m.fragmentShader=m.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vR;varying vec3 vW;varying vec3 vN;uniform sampler2D nT;uniform vec3 r0,r1,rr,g0,g1,gf,sh;uniform float snow,wl;`).replace("#include <color_fragment>",`
       vec2 P=vW.xz;vec4 n1=texture2D(nT,P*.011),n2=texture2D(nT,P*.052),n3=texture2D(nT,P*.27);
       float lat=vR.x,al=abs(lat),e=al-vR.z+(n2.g-.5)*1.9+(n3.r-.5)*.8;float near=1.-step(14.,vR.y);
       vec3 road=mix(r0,r1,smoothstep(.3,.7,n1.g*.6+n2.r*.4));road*=.95+.1*n3.g+(n3.b-.5)*.07;
       float wob=(texture2D(nT,P*.004).r-.5)*3.4,rt=0.;
       rt+=exp(-pow((lat-.82-wob)/.17,2.))+exp(-pow((lat+.82-wob)/.17,2.));
       float w2=(texture2D(nT,P*.0053+.37).r-.5)*5.;rt+=.75*(exp(-pow((lat-.8-w2)/.15,2.))+exp(-pow((lat+.8-w2)/.15,2.)));
       float w3=(texture2D(nT,P*.0031+.71).a-.5)*5.;rt+=.55*(exp(-pow((lat-.8-w3)/.14,2.))+exp(-pow((lat+.8-w3)/.14,2.)));
       road=mix(road,rr,clamp(rt,0.,1.)*(.34+.3*n2.a));
       road=mix(road,sh,smoothstep(-1.5,-.2,e)*.55);
       vec3 gr=mix(g0,g1,smoothstep(.35,.65,n1.r));gr=mix(gr,gf,smoothstep(7.,17.,vR.y-vR.z)*(.55+.45*n2.a));gr*=.86+.28*n3.g*mix(1.,.5,snow)+.12*n2.r;
       gr=mix(gr,sh*.96,(1.-smoothstep(.2,1.9,e+(n3.g-.5)*2.2))*.5*near);
       float sl=smoothstep(.955,.86,vN.y+(n3.r-.5)*.07)*(1.-smoothstep(5.,16.,al-vR.z))*near;gr=mix(gr,mix(r1*.62,rr,n3.g*.6),sl*mix(.85,.35,snow));
       gr=mix(gr,sh*.8,1.-smoothstep(.25,1.3,vW.y-wl+(n3.g-.5)*.8));float rm=(1.-smoothstep(-.18,.22,e))*near;diffuseColor.rgb*=mix(gr,road,rm);`)};let o=m=>{let x=[],y=jt+1;for(let w=0;w<jt;w+=m)for(let M=0;M<jt;M+=m){let C=w*y+M,b=C+m,g=C+m*y,v=g+m;x.push(C,g,b,b,g,v)}return new Vt(new Uint16Array(x),1)},a=o(1),c=o(4);this.tilesM=[];let l=(m,x)=>{let y=x*e.nx+m;return m>=0&&x>=0&&m<e.nx&&x<e.nz&&e.H[y]>-998?e.H[y]:e.nat(e.x0+m*It,e.z0+x*It)};for(let m=0;m<e.tz;m++)for(let x=0;x<e.tx;x++){if(!e.tiles[m*e.tx+x])continue;let y=jt+1,w=new Float32Array(y*y*3),M=new Float32Array(y*y*3),C=new Float32Array(y*y*3),b=0;for(let L=0;L<y;L++)for(let D=0;D<y;D++,b+=3){let P=x*jt+D,O=m*jt+L,N=O*e.nx+P;w[b]=e.x0+P*It,w[b+1]=e.H[N],w[b+2]=e.z0+O*It;let k=l(P-1,O)-l(P+1,O),F=l(P,O-1)-l(P,O+1),H=1/Math.hypot(k,It*2,F);M[b]=k*H,M[b+1]=It*2*H,M[b+2]=F*H,C[b]=e.LAT[N],C[b+1]=e.DI[N],C[b+2]=e.WI[N]}let g=L=>{let D=new Nt;D.setAttribute("position",v),D.setAttribute("normal",A),D.setAttribute("aR",E),D.setIndex(L),D.computeBoundingSphere();let P=new _t(D,r);return P.receiveShadow=!0,P.matrixAutoUpdate=!1,n.add(P),P},v=new Vt(w,3),A=new Vt(M,3),E=new Vt(C,3);this.tilesM.push({x:e.x0+(x+.5)*jt*It,z:e.z0+(m+.5)*jt*It,hi:g(a),lo:g(c)})}let h=32,u=500,f=Math.ceil((e.nx*It+2*u)/h),d=Math.ceil((e.nz*It+2*u)/h),p=new Tn(f*h,d*h,f,d);p.rotateX(-Math.PI/2),p.translate(e.x0-u+f*h/2,0,e.z0-u+d*h/2);let _=p.attributes.position;for(let m=0;m<_.count;m++){let x=_.getX(m),y=_.getZ(m),w=e.nat(x,y)-2,M=Math.round((x-e.x0)/It),C=Math.round((y-e.z0)/It);for(let[b,g]of[[0,0],[16,0],[-16,0],[0,16],[0,-16]]){let v=M+b,A=C+g;if(v>=0&&A>=0&&v<e.nx&&A<e.nz){let E=A*e.nx+v;e.DI[E]<58&&(w=Math.min(w,e.H[E]-14))}}_.setY(m,w)}p.computeVertexNormals(),n.add(new _t(p,new Dn({color:t.forest})))}lake(){let e=this.th,t=new Zt({transparent:!0,uniforms:{n:{value:Of()},t:this.time,d:{value:Ht(e.water[0])},s:{value:Ht(e.water[1])},a:{value:Ht(e.sky[0])},b:{value:Ht(e.sky[1])},c:{value:Ht(e.sky[2])},fg:{value:Ht(e.fog)},sc:{value:Ht(e.sunC)},sd:{value:this.sd},fr:{value:new ve(...e.fogD)}},vertexShader:"varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`varying vec3 w;uniform sampler2D n;uniform float t;uniform vec3 d,s,a,b,c,fg,sc,sd;uniform vec2 fr;
    void main(){vec3 v=cameraPosition-w;float l=length(v);v/=l;vec2 p=w.xz;float g1=texture2D(n,p*.021+t*vec2(.006,.004)).g,g2=texture2D(n,p*.034-t*vec2(.005,.008)+.4).g,g3=texture2D(n,p*.11+t*vec2(.02,-.012)).r,g4=texture2D(n,p.yx*.13+t*.015).r;
     float k=.34/(1.+l*.012);vec3 N=normalize(vec3((g1-.5)+(g3-.5)*.6,1./k*.5,(g2-.5)+(g4-.5)*.6));float f=.04+.72*pow(1.-max(dot(N,v),0.),4.);vec3 r=reflect(-v,N);float h=abs(r.y);vec3 sk=mix(mix(c,b,smoothstep(0.,.18,h)),a,smoothstep(.12,.6,h));
     float sp=max(dot(normalize(vec3(r.x,h,r.z)),sd),0.);vec3 q=mix(mix(d,s,smoothstep(.4,.62,g1)*.45),sk,f)+sc*(pow(sp,350.)*5.+pow(sp,24.)*.35);q+=smoothstep(.66,.74,g3*.5+g2*.5)*.12;
     q=mix(q,fg,smoothstep(fr.x*2.,fr.y*1.5,l)*.85);gl_FragColor=vec4(q,mix(.8,1.,smoothstep(8.,60.,l)));}`}),n=new Tn(2600,2600);n.rotateX(-Math.PI/2);let s=this.water=new _t(n,t);s.position.y=this.t.water,s.frustumCulled=!1,s.renderOrder=2,this.scene.add(s)}place(){let e=this.t,t=this.th,n=nh(e.o.seed+5),s=this.scene,r=this.q,o=new Dn({vertexColors:!0});this.vm=o;let a=new Dn({vertexColors:!0}),c=this.time;a.onBeforeCompile=j=>{j.uniforms.uT=c,j.vertexShader=j.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
float ph=instanceMatrix[3].x*.13+instanceMatrix[3].z*.09;float sw=position.y*position.y*.0011;transformed.x+=sin(uT*1.3+ph)*sw;transformed.z+=cos(uT*1.05+ph*1.7)*sw*.7;
#endif`)};let l=j=>e.water==null||j.y>e.water+.35,h=[],u=(j,K)=>{let ne=qe(Math.round(j),0,e.N-1),Z=Math.cos(e.TH[ne]),W=Math.sin(e.TH[ne]),se=e.X[ne]+Z*K,Y=e.Z[ne]-W*K;return{x:se,z:Y,y:fn(e,se,Y),th:e.TH[ne],w:e.W[ne],i:ne}},f=(j,K,ne)=>Ts(e,e.DI,j,K)>ne,d={},p=(j,K)=>d[j]||(d[j]=K()),_=(j,K,ne,Z=1,W=o)=>{let se=new _t(j,W);return se.position.set(K.x,K.y,K.z),se.rotation.y=ne,se.scale.setScalar(Z),se.castShadow=se.receiveShadow=!0,s.add(se),se.visible=!1,this.break.push(se),se},m=(j,K,ne,Z,W,se)=>{let Y={x:K.x,z:K.z,y:K.y,r:ne,h:Z,soft:!0,keep:W,mesh:j,kind:se};this.obst.add(Y),j.userData.o=Y,j.userData.p0=j.position.clone(),j.userData.r0=j.quaternion.clone()},x=(j,K,ne,Z)=>this.obst.add({x:j.x,z:j.z,y:j.y,r:K,h:ne,kind:Z}),y=p("pole",()=>En([{g:new Lt(.035,.035,1.5,5),p:[0,.7,0],c:12106946}])),w=j=>{let K=document.createElement("canvas");K.width=K.height=96;let ne=K.getContext("2d");ne.fillStyle="#ffcf1a",ne.fillRect(0,0,96,96),ne.strokeStyle="#14171d",ne.lineWidth=17,ne.beginPath(),j>0?(ne.moveTo(62,16),ne.lineTo(32,48),ne.lineTo(62,80)):(ne.moveTo(34,16),ne.lineTo(64,48),ne.lineTo(34,80)),ne.stroke();let Z=new ps(K);return Z.colorSpace=hn,new Dn({map:Z,emissive:16777215,emissiveMap:Z,emissiveIntensity:t.night?.22:.06})},M={1:w(1),[-1]:w(-1)},C=new lt(.8,.8,.04);for(let j of e.notes){if(j.jump){for(let K=0;K<4;K++)this.crowd(u(j.s+4+K*2,(K%2?1:-1)*(e.W[j.s]+7.5+n()*3)),n);continue}if(j.g<=4)for(let K=j.s+(j.e-j.s)*.22;K<j.e-3;K+=j.g<3?8:12){let ne=u(K,-j.dir*(e.W[Math.round(K)]+3+n()*.4)),Z=_(y,ne,ne.th+Math.PI),W=new _t(C,M[j.dir]);W.position.y=1.5,W.castShadow=!0,Z.add(W),m(Z,ne,.1,2,.985,"skilt")}if(j.g<=3)for(let K=0;K<3;K++){let ne=(j.s+j.e)/2+(K-1)*1.35,Z=u(ne,j.dir*(e.W[Math.round(ne)]+1.1));m(_(p("bale",Pg),Z,Z.th+Math.PI/2+n()*.2),Z,.6,1.2,.86,"ball")}if(j.g<=3&&n()<.8){let K=u((j.s+j.e)/2,-j.dir*(e.W[j.s]+11));for(let ne=0;ne<4+n()*5;ne++)this.crowd(u((j.s+j.e)/2+n()*14-7,-j.dir*(e.W[j.s]+9.5+n()*3.5)),n);h.push([K.x,K.z,8])}}let b=j=>En([{g:new Lt(.03,.045,4.4,5),p:[0,2.2,0],c:2764083},{g:new lt(.05,3.1,.72,1,6,2),p:[0,2.75,.38],f:K=>{K.x+=Math.sin(K.y*2)*.07,K.z>.1&&(K.y-=.22)},c:(K,ne,Z)=>{Z.setHex(Math.floor((K.y+9)*1.6)%2?j:16249316)}}]);e.gates.forEach((j,K)=>{if(K!=e.gates.length-1)for(let ne of[-1,1]){let Z=u(j,ne*(e.W[j]+1.3));m(_(p("flag",()=>b(16734751)),Z,Z.th+(ne>0?Math.PI/2:-Math.PI/2)*-1),Z,.12,3,.985,"flagg")}});let g=(j,K,ne)=>{let Z=u(j,0),W=Z.w+1.5,se=new Fn;se.position.set(Z.x,0,Z.z),se.rotation.y=Z.th;let Y=e.Y[Z.i]+5.4;for(let Te of[-1,1]){let Ze=u(j,Te*W),le=Y-Ze.y+.5,ye=new _t(new lt(.55,le,.55),new Dn({color:1382948}));ye.position.set(Te*W,Ze.y+le/2-.3,0),ye.castShadow=!0,se.add(ye),x(Ze,.42,6,"port");let I=new _t(new lt(.6,1.3,.6),new Dn({color:ne}));I.position.set(Te*W,Ze.y+1,0),se.add(I)}let ie=new Dn({map:Bf(K,1024,120,ne),emissive:16777215,emissiveMap:Bf(K,1024,120,ne),emissiveIntensity:(t.night,.5)}),de=new Dn({color:1382948}),Re=new _t(new lt(W*2+.9,1.25,.5),[de,de,de,de,ie,ie]);Re.position.y=Y,Re.castShadow=!0,se.add(Re),s.add(se);for(let Te=0;Te<12;Te++)this.crowd(u(j+n()*26-11,(n()<.5?1:-1)*(Z.w+7+n()*4)),n);for(let Te of[-1,1]){let Ze=u(j-12*Te,Te*(Z.w+13));l(Ze)&&(_(p("tent"+Te,()=>Lg(Te>0?16734751:2060240)),Ze,Ze.th+Te*Math.PI/2*-1),x(Ze,1.9,2.4,"telt"),h.push([Ze.x,Ze.z,6]))}};g(e.start+3,"GRUSFEBER  \u2022  START","#ff5a1f"),g(e.finish,"M\xC5L  \u2022  M\xC5L  \u2022  M\xC5L","#1c8f5a");let v=["GRUSFEBER","VAFFEL & KAFFE","BRUNOST RACING","ELGEN DEKK","FULL GASS"];for(let j=0;j<9;j++){let K=e.start+150+j*(e.length-250)/9+n()*60,ne=n()<.5?1:-1,Z=u(K,ne*(e.W[Math.round(K)]+2.6)),W=["#ff5a1f","#12305c","#7a3b12","#1c8f5a","#b01622"][j%5],se=new Dn({map:p("ad"+j%5,()=>Bf(v[j%5],512,96,W)),side:un}),Y=_(p("adg",()=>new lt(4.4,.82,.06).translate(0,.62,0)),Z,Z.th+Math.PI/2+ne*.18,1,se);m(Y,Z,.5,1,.96,"reklame")}let A=(j,K,ne)=>{for(let Z=0;Z<ne;Z++){let W=u(j+Z*3,K*(e.W[Math.round(j)]+3.2));l(W)&&m(_(p("fence",Rg),W,W.th),W,.3,1.2,.965,"gjerde")}};for(let j=0;j<6;j++){let K=e.start+60+(j+n()*.7)*(e.length-60)/6,ne=n()<.5?1:-1,Z=u(K,ne*(21+n()*7));if(!f(Z.x,Z.z,17)||!l(Z))continue;Z.y-=.35,_(p("hytte",()=>Ag(t.snow)),Z,Z.th+(ne>0?-Math.PI/2:Math.PI/2)+n()*.5);for(let se of[-1.8,1.8])x({x:Z.x+Math.cos(Z.th)*0+Math.sin(Z.th)*se,z:Z.z+Math.cos(Z.th)*se,y:Z.y},2.7,5,"hytte");h.push([Z.x,Z.z,9]);let W=u(K,ne*14);h.push([W.x,W.z,7]),A(K-12,ne,8)}for(let j=0;j<4;j++){let K=e.start+200+(j+n())*(e.length-300)/4,ne=n()<.5?1:-1,Z=u(K,ne*(11+n()*6));f(Z.x,Z.z,9)&&l(Z)&&(_(p("elg",Cg),Z,Z.th+ne*-1.2+n(),1.05),x(Z,.8,2.5,"elg"),h.push([Z.x,Z.z,3]))}for(let j=0;j<9;j++){let K=e.start+80+n()*e.length,ne=n()<.5?1:-1,Z=u(K,ne*(9+n()*4));if(f(Z.x,Z.z,8)&&l(Z)){_(p("logs",Ig),Z,Z.th+n()*.3);for(let W of[-1.7,0,1.7])x({x:Z.x+Math.sin(Z.th)*W,z:Z.z+Math.cos(Z.th)*W,y:Z.y},.95,1.7,"t\xF8mmer");h.push([Z.x,Z.z,4])}}let E=96,L=new Map,D=(j,K,ne,Z,W,se,Y,ie)=>{let de=Math.floor(K/E)+"|"+Math.floor(Z/E),Re=L.get(de);Re||L.set(de,Re={x:(Math.floor(K/E)+.5)*E,z:(Math.floor(Z/E)+.5)*E,m:{}}),(Re.m[j]||(Re.m[j]=[])).push([K,ne,Z,W,se,Y,ie])},P=Sg(t),O=(j,K)=>{let ne=ni(j/60,K/60,8)*.35+n(),Z=0;for(let[W,se]of t.trees)if(Z+=se,ne<Z)return W;return t.trees[t.trees.length-1][0]},N=e.x0+(e.nx-1)*It,k=e.z0+(e.nz-1)*It,F=(j,K)=>{let ne=Math.floor((j-e.x0)/(It*jt)),Z=Math.floor((K-e.z0)/(It*jt));return ne>=0&&Z>=0&&ne<e.tx&&Z<e.tz&&e.tiles[Z*e.tx+ne]},H=0,V=4.6;for(let j=e.z0;j<k;j+=V)for(let K=e.x0;K<N;K+=V){if(!F(K,j))continue;let ne=n(),Z=K+n()*V,W=j+n()*V,se=Ts(e,e.DI,Z,W),Y=se>46,ie=ni(Z/34,W/34,4)*.5+.5;if(ne>(Y?.19:.3+.6*ie)*r.tr*(t.dens||1))continue;let de=Y?4:Ts(e,e.WI,Z,W);if(se<de+3.6+(1-ie)*3.4+n()*1.5)continue;let Re=1;for(let I of h)if((I[0]-Z)**2+(I[1]-W)**2<I[2]*I[2]){Re=0;break}if(!Re)continue;let Te=O(Z,W),Ze=n()*P[Te].length|0,le=(.8+n()*.42+(n()<.22?.45:0))*(Y?1.15:1.08),ye=fn(e,Z,W)-.15;l({y:ye})&&(D(Te+Ze,Z,ye,W,le,n()*6.28,.82+n()*.34,.9+n()*.3),H++,se<44&&this.obst.add({x:Z,z:W,y:ye,r:(Te=="bjork"?.2:.34)*le,h:9,kind:"tre"}))}this.nTrees=H;let J=2.1*(r.gr<1?1.35:1);for(let j=e.z0;j<k;j+=J)for(let K=e.x0;K<N;K+=J){let ne=K+n()*J,Z=j+n()*J,W=Ts(e,e.DI,ne,Z);if(W>27)continue;let se=Ts(e,e.WI,ne,Z);if(W<se+.9||n()>(W<se+10?.85:.4))continue;let Y=fn(e,ne,Z)-.03,ie=n();if(l({y:Y}))if(ie<.012&&W>se+4){let de=.35+n()*.75;D("rock"+(n()<.5?0:1),ne,Y,Z,de,n()*6,.9+n()*.2,1),de>.6&&this.obst.add({x:ne,z:Z,y:Y,r:de*.85,h:de,kind:"stein"})}else ie<.03&&W>se+2.5?D("bush",ne,Y,Z,.5+n()*.8,n()*6,.85+n()*.3,1):ie<.1&&t.flowers&&ni(ne/12,Z/12,31)>0?D("fl"+(n()*t.flowers.length|0),ne,Y,Z,.8+n()*.6,n()*6,1,1):(!t.snow||ie<.35)&&D("tuft"+(n()<.5?0:1),ne,Y,Z,.7+n()*1,n()*6,.85+n()*.3,.8+n()*.6)}let ue=Tg(),Ee={rock0:[Ff(1,t.snow)],rock1:[Ff(5,t.snow)],bush:[bg(t)],tuft0:[ue],tuft1:[ue]};for(let j in P)P[j].forEach((K,ne)=>Ee[j+ne]=K);(t.flowers||[]).forEach((j,K)=>Ee["fl"+K]=[wg()]);let et=new Dn({vertexColors:!0,side:un});et.onBeforeCompile=j=>{j.uniforms.uT=c,j.vertexShader=j.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
transformed.x+=sin(uT*2.4+instanceMatrix[3].x*.6+instanceMatrix[3].z*.4)*position.y*.16;
#endif`),j.fragmentShader=j.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);`)};let te=new Tt,xe=new Jt,De=new B(0,1,0),ze=new B,Ae=new B,Oe=new it;for(let j of L.values()){let K={x:j.x,z:j.z,hi:[],lo:[],near:[]};for(let ne in j.m){let Z=j.m[ne],W=Ee[ne],se=/^(tuft|fl)/.test(ne),Y=/^(rock|bush)/.test(ne),ie=new Hs(W[0],se?et:Y?o:a,Z.length),de=/^tuft/.test(ne)?Ht(t.tuft[+ne[4]]):/^fl/.test(ne)?Ht(t.flowers[+ne[2]]):null;if(Z.forEach((Re,Te)=>{ze.set(Re[0],Re[1],Re[2]),xe.setFromAxisAngle(De,Re[4]),Ae.set(Re[3],Re[3]*Re[6],Re[3]),ie.setMatrixAt(Te,te.compose(ze,xe,Ae)),Oe.setScalar(Re[5]),de?Oe.multiply(de):Oe.r*=.96+.08*(Te*7%5)/5,ie.setColorAt(Te,Oe)}),ie.computeBoundingSphere(),ie.receiveShadow=!se||r.gr>=1,ie.castShadow=!se,s.add(ie),se?K.near.push(ie):K.hi.push(ie),W[1]){let Re=new Hs(W[1],a,0);Re.instanceMatrix=ie.instanceMatrix,Re.instanceColor=ie.instanceColor,Re.count=Z.length,Re.boundingSphere=ie.boundingSphere,s.add(Re),K.lo.push(Re)}else Y&&K.near.push(K.hi.pop())}this.clusters.push(K)}this.crowdBuild()}crowd(e,t){this.t.water!=null&&e.y<this.t.water+.35||Ts(this.t,this.t.DI,e.x,e.z)<Ts(this.t,this.t.WI,e.x,e.z)+5.5||this.people.push({x:e.x,z:e.z,y:e.y,ph:t()*6,v:t()*6|0,ry:0,s:.92+t()*.16,dx:0,dz:0})}crowdBuild(){let e=[14169386,2386104,15773740,3116891,15262938,8011670],t=[2503242,3815998,5982776],n=[15778974,14263420,9198140],s=[1843248,13115434,15986918,2775706];this.pm=e.map((r,o)=>{let a=this.people.filter(l=>l.v==o),c=new Hs(Eg(r,t[o%3],n[o%3],s[o%4],o%2),this.vm,Math.max(1,a.length));return c.count=a.length,a.forEach((l,h)=>{l.m=c,l.k=h}),c.castShadow=!0,c.frustumCulled=!1,this.scene.add(c),c})}update(e,t,n,s){this.time.value+=e;let r=this.fogFar||this.th.fogD[1];if(this.skyM.position.set(t,0,n),this.hills.position.set(t,this.water?this.t.water-8:this.camY-14,n),this.water&&this.water.position.set(t,this.t.water,n),this.tick=(this.tick||0)+1,this.tick%6==1){for(let u of this.tilesM){let f=Math.hypot(u.x-t,u.z-n);u.hi.visible=f<150,u.lo.visible=!u.hi.visible&&f<r+60}for(let u of this.clusters){let f=Math.hypot(u.x-t,u.z-n),d=f<125*this.q.lod;for(let p of u.hi)p.visible=d;for(let p of u.lo)p.visible=!d&&f<r+60;for(let p of u.near)p.visible=f<118}for(let u of this.break){let f=Math.hypot(u.position.x-t,u.position.z-n);u.visible=f<230}}for(let u=this.fly.length-1;u>=0;u--){let f=this.fly[u],d=f.o;f.v.y-=14*e,d.position.addScaledVector(f.v,e);let p=fn(this.t,d.position.x,d.position.z)+.1;d.position.y<p&&(d.position.y=p,f.v.y*=-.35,f.v.x*=.6,f.v.z*=.6,f.w.multiplyScalar(.5)),d.rotateOnWorldAxis(f.w.clone().normalize(),f.w.length()*e),f.t-=e,f.t<0&&this.fly.splice(u,1)}let o=vb,a=yb,c=Mb,l=Sb,h=bb;for(let u of this.people){let f=u.x+u.dx,d=u.z+u.dz;if(Math.hypot(f-t,d-n)>190&&u.init)continue;u.init=1;let _=0;if(s){let m=f-s.p[0],x=d-s.p[2],y=Math.hypot(m,x);u.ry=Math.atan2(-m,-x),y<70&&(_=Math.abs(Math.sin(this.time.value*7+u.ph))*.22*Mt(70-y,0,40)),y<5.5&&(u.dx+=m/y*9*e,u.dz+=x/y*9*e)}o.compose(c.set(f,fn(this.t,f,d)+_,d),a.setFromAxisAngle(h,u.ry),l.setScalar(u.s)),u.m.setMatrixAt(u.k,o),u.m.instanceMatrix.needsUpdate=!0}}hit(e,t){this.fly.push({o:e.mesh,v:new B(t[0]*.75+(Math.random()-.5)*3,3+Math.random()*3+Math.hypot(t[0],t[2])*.12,t[2]*.75+(Math.random()-.5)*3),w:new B(Math.random()*8-4,Math.random()*6-3,Math.random()*8-4),t:4})}restore(){this.fly.length=0;for(let e of this.break){let t=e.userData.o;t&&t.hit&&(t.hit=!1,e.position.copy(e.userData.p0),e.quaternion.copy(e.userData.r0))}for(let e of this.people)e.dx=e.dz=0}light(e,t,n,s,r){let o=this.sun,a=124/this.q.sh*2,c=new B(e+s*34,t,n+r*34);c.x=Math.round(c.x/a)*a,c.y=Math.round(c.y/a)*a,c.z=Math.round(c.z/a)*a,o.target.position.copy(c),o.position.copy(c).addScaledVector(this.sd,170)}dispose(){this.sun.dispose(),this.scene.traverse(e=>{if(e.geometry&&e.geometry.dispose(),e.isInstancedMesh&&e.dispose(),e.material)for(let t of[].concat(e.material))t.map&&t.map!==ii&&t.map.dispose(),t.dispose()})}},vb=new Tt,yb=new Jt,Mb=new B,Sb=new B,bb=new B(0,1,0);var rs={rev:{name:"Rev Turbo",info:"Firehjulstrekk \xB7 320 hk",col:11536914,stripe:16052196,num:"7",plate:"GF 1986",badge:"REV TURBO",low:[[-2.06,.36],[-2.11,.56],[-2.04,.9],[-1.96,.955],[-1.36,.985],[.98,.97],[1.92,.8],[2.08,.68],[2.11,.42],[2,.3]],top:[[-1.42,.96],[-.74,1.36],[.22,1.385],[1.02,.95]],wing:1,scoop:1},loppa:{name:"Loppa GTI",info:"Forhjulstrekk \xB7 lett og snill",col:15775240,stripe:1909808,num:"22",plate:"LO 1991",badge:"LOPPA GTI",low:[[-1.86,.36],[-1.92,.56],[-1.9,.93],[-1.84,.98],[-1.3,1],[1,.98],[1.78,.86],[1.93,.72],[1.96,.42],[1.86,.3]],top:[[-1.86,.96],[-1.5,1.42],[.12,1.45],[1.04,.96]],lip:1},elgen:{name:"Elgen 242",info:"Bakhjulstrekk \xB7 brede sladder",col:1331356,stripe:16097564,num:"42",plate:"EL 1979",badge:"ELGEN 242",low:[[-2.2,.38],[-2.26,.58],[-2.2,.9],[-2.13,.97],[-1.3,1],[.92,.99],[2.02,.9],[2.16,.8],[2.2,.42],[2.08,.3]],top:[[-1.36,.97],[-.88,1.4],[.14,1.42],[.8,.97]],box:1,lip:1}},ss=(i,e={})=>new Li({color:i,roughness:.45,metalness:.05,...e});function hh(i,e,t,n,s,r){let o=document.createElement("canvas");o.width=e,o.height=t;let a=o.getContext("2d");n&&(a.fillStyle=n,a.fillRect(0,0,e,t)),a.fillStyle=s,a.font=r,a.textAlign="center",a.textBaseline="middle",a.fillText(i,e/2,t*.54);let c=new ps(o);return c.colorSpace=hn,c.anisotropy=4,c}function Dg(i,e){let t=i.attributes.position,n=new Map,s=c=>Math.round(t.getX(c)*200)+","+Math.round(t.getY(c)*200)+","+Math.round(t.getZ(c)*200),r=i.attributes.normal;for(let c=0;c<t.count;c++){let l=n.get(s(c))||[0,0,0];l[0]+=r.getX(c),l[1]+=r.getY(c),l[2]+=r.getZ(c),n.set(s(c),l)}let o=new Float32Array(t.count*3);for(let c=0;c<t.count;c++){let l=n.get(s(c)),h=Math.hypot(...l)||1;o[c*3]=l[0]/h,o[c*3+1]=l[1]/h,o[c*3+2]=l[2]/h}let a=new Nt;return a.setAttribute("position",t),a.setAttribute("normal",new Vt(o,3)),new _t(a,new Zt({side:nn,uniforms:{w:{value:e}},vertexShader:"uniform float w;void main(){vec4 p=modelViewMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*normal);p.xyz+=n*w*clamp(-p.z*.16,.6,2.4);gl_Position=projectionMatrix*p;}",fragmentShader:"void main(){gl_FragColor=vec4(.012,.012,.016,1.);}"}))}function Ng(i){for(let e of[i.body,...i.wheels.map(t=>t.sp)]){let t=new Map;for(let n of[...e.children]){if(!n.isMesh||n.material.map)continue;let s=n.material.type=="ShaderMaterial",r=s?"o"+n.material.uniforms.w.value:n.material.uuid;t.has(r)||t.set(r,{m:n.material,sh:s,a:[]}),t.get(r).a.push(n)}for(let{m:n,sh:s,a:r}of t.values()){if(r.length<2)continue;let o=[],a=[];for(let h of r){h.updateMatrix();let u=h.geometry.index?h.geometry.toNonIndexed():h.geometry.clone();u.applyMatrix4(h.matrix);for(let f of u.attributes.position.array)o.push(f);for(let f of u.attributes.normal.array)a.push(f);e.remove(h)}let c=new Nt;c.setAttribute("position",new mt(o,3)),c.setAttribute("normal",new mt(a,3));let l=new _t(c,n);l.castShadow=!s,e.add(l)}}}function va(i,e,t){let n=t==null?rs[i]:{...rs[i],col:t},s=new Fn,r=new Fn;s.add(r),r.position.y=-nr;let o=[],a=ss(n.col,{roughness:.4,metalness:.05}),c=ss(1316379,{roughness:.8}),l=ss(2503743,{roughness:.12,metalness:.35}),h=ss(n.stripe,{roughness:.5}),u=ss(11120053,{roughness:.35,metalness:.7}),f=.8,d=.045,p=(le,ye=.016)=>{let I=Dg(le,ye);return r.add(I),I},_=(le,ye,I,st)=>{let Le=new _t(le,ye);return I&&Le.position.set(...I),st&&Le.rotation.set(...st),Le.castShadow=!0,r.add(Le),Le},m=new Ii,x=n.low;m.moveTo(...x[0]);for(let le=1;le<x.length;le++)m.lineTo(...x[le]);let y=.43,w=.3,M=Math.asin((w-Oi)/y);for(let le of[Bi,-Bi]){m.lineTo(le+y*Math.cos(M),w);for(let ye=1;ye<=12;ye++){let I=M+(Math.PI-2*M)*ye/12;m.lineTo(le+y*Math.cos(I),Oi+y*Math.sin(I))}}m.closePath();let C=(le,ye,I)=>{let st=new gs(le,{depth:2*ye,bevelEnabled:!0,bevelSize:d,bevelThickness:d,bevelOffset:-d,bevelSegments:2});st.translate(0,0,-ye),st.rotateY(-Math.PI/2);let Le=st.attributes.position;for(let tt=0;tt<Le.count;tt++){let Ie=[-Le.getX(tt),Le.getY(tt),Le.getZ(tt)];I(Ie),Le.setXYZ(tt,...Ie)}let We=[];if(!st.index){let tt=Le.array;for(let Ie=0;Ie<Le.count;Ie+=3)for(let Ge=0;Ge<3;Ge++){let R=tt[(Ie+1)*3+Ge];tt[(Ie+1)*3+Ge]=tt[(Ie+2)*3+Ge],tt[(Ie+2)*3+Ge]=R}}return st.computeVertexNormals(),st},b=x[7][0],g=le=>{let ye=Mt(Math.abs(le[2]),1.55,2.3);le[0]*=1-(n.box?.05:.1)*ye,le[1]>.78&&(le[0]*=1-.06*Mt(le[1],.78,1))},v=C(m,f-d,g);_(v,a),p(v);let A=n.top,E=A[0][1],L=A[2][1],D=le=>1-(n.box?.17:.23)*qe((le-E)/(L-E),0,1.1),P=f*.955,O=new Ii(A.map(le=>new ve(...le))),N=C(O,P-d,le=>{le[0]*=D(le[1])});_(N,a),p(N);let k=(le,ye)=>{let I=new Nt;I.setAttribute("position",new mt(le.flat(),3));let st=[];for(let We=1;We<le.length-1;We++)st.push(0,We,We+1);I.setIndex(st),I.computeVertexNormals();let Le=new _t(I,ye);return r.add(Le),Le},F=l.clone();F.side=un;let H=(le,ye,I)=>[le[0]+(ye[0]-le[0])*I,le[1]+(ye[1]-le[1])*I],V=(le,ye,I)=>{let st=[-(ye[1]-le[1]),ye[0]-le[0]],Le=Math.hypot(...st),We=Math.sign(st[0])==I?1:-1,fe=[st[0]/Le*We*.012,st[1]/Le*We*.012],tt=H(le,ye,.17),Ie=H(le,ye,.88),Ge=P*D(tt[1])-.09,R=P*D(Ie[1])-.09;k([[Ge,tt[1]+fe[1],tt[0]+fe[0]],[-Ge,tt[1]+fe[1],tt[0]+fe[0]],[-R,Ie[1]+fe[1],Ie[0]+fe[0]],[R,Ie[1]+fe[1],Ie[0]+fe[0]]],F)};V(A[0],A[1],-1),V(A[3],A[2],1);for(let le of[-1,1]){let ye=E+.09,I=L-.075,st=Ge=>A[0][0]+(A[1][0]-A[0][0])*qe((Ge-A[0][1])/(A[1][1]-A[0][1]),0,1)+.15,Le=Ge=>A[3][0]+(A[2][0]-A[3][0])*qe((Ge-A[3][1])/(A[2][1]-A[3][1]),0,1)-.13,We=Ge=>le*(P*D(Ge)+.006),fe=-.28;k([[We(ye),ye,st(ye)],[We(ye),ye,fe-.05],[We(I),I,fe-.05],[We(I),I,st(I)]],F),k([[We(ye),ye,fe+.05],[We(ye),ye,Le(ye)],[We(I),I,Le(I)],[We(I),I,fe+.05]],F);for(let Ge of[Bi,-Bi]){let R=new Ii;R.absarc(0,0,.5,-.02,Math.PI+.02),R.absarc(0,0,.415,Math.PI+.02,-.02,!0);let S=new gs(R,{depth:.1,bevelEnabled:!0,bevelSize:.012,bevelThickness:.02,bevelSegments:1,curveSegments:10});S.rotateY(-Math.PI/2),S.translate(le>0?f+.06:-f+.04,Oi,Ge),_(S,a),p(S,.012);let X=_(new zo(.44,14),c,[le*(f-.22),Oi+.02,Ge],[0,le*Math.PI/2,0]);X.castShadow=!1}let tt=new _t(new Tn(1.7,.11),h);tt.position.set(le*(f+.004),.47,0),tt.rotation.y=le*Math.PI/2,r.add(tt);let Ie=new _t(new Tn(.42,.42),new Li({map:hh(n.num,128,128,"#f6f2e8","#15181e",'800 100px "Barlow Condensed",sans-serif'),roughness:.6}));Ie.position.set(le*(f+.006),.735,.05),Ie.rotation.y=le*Math.PI/2,r.add(Ie),_(new lt(.17,.12,.1),a,[le*(f+.06),1.03,.68]),_(new lt(.24,.24,.02),c,[le*.72,.2,-Bi-.46])}let J=x[1][0],ue=x[8][0],Ee=new lt(1.6,.2,.2),et=Ee.clone().translate(0,.44,J+.03);_(et,a),p(et,.014);let te=Ee.clone().translate(0,.42,ue-.03);_(te,a),p(te,.014),_(new lt(1.45,.09,.16),c,[0,.3,J+.06]);let xe=x[2][0]-.035,De=.74,ze=new Li({color:16722460,emissive:16718344,emissiveIntensity:.55,roughness:.3}),Ae=ss(16751148,{emissive:16742928,emissiveIntensity:.2}),Oe=ss(16117728);_(new lt(1.5,.23,.05),c,[0,De,xe+.005]);for(let le of[-1,1])_(new lt(.38,.115,.05),ze,[le*.54,De+.045,xe-.012]),_(new lt(.2,.06,.05),Ae,[le*.63,De-.06,xe-.012]),_(new lt(.16,.06,.05),Oe,[le*.44,De-.06,xe-.012]);let j=(le,ye,I,st,Le=Math.PI)=>{let We=new _t(new Tn(ye,I),new Li({map:le,roughness:.6}));return We.position.set(...st),We.rotation.y=Le,r.add(We),We};j(hh(n.badge,256,64,"#14161b","#e8e4da",'600 40px "Barlow Condensed",sans-serif'),.66,.165,[0,De+.01,xe-.024]),j(hh(n.plate,256,60,"#f4f4f0","#101218",'800 50px "Barlow Condensed",sans-serif'),.52,.125,[0,.46,J-.075]);let K=new Li({color:16774876,emissive:16773320,emissiveIntensity:.35});_(new lt(1.42,.17,.05),c,[0,.62,ue-0]);for(let le of[-1,1]){_(new lt(.32,.15,.05),K,[le*.52,.62,ue+.015]);let ye=_(new Lt(.1,.1,.08,12),K,[le*.2,.6,ue+.07],[Math.PI/2,0,0])}if(_(new Lt(.045,.048,.2,10),u,[-.42,.3,J-.06],[Math.PI/2,0,0]),n.wing){let le=new lt(1.42,.035,.26).translate(0,1.17,x[3][0]+.02);_(le,a),p(le,.012);for(let ye of[-1,1]){let I=new lt(.04,.17,.34).translate(ye*.72,1.17,x[3][0]+.02);_(I,h),p(I,.01),_(new lt(.05,.2,.12),c,[ye*.45,1.05,x[3][0]+.05])}}if(n.lip){let le=n.box?1:L-.01,ye=n.box?x[3][0]+.02:A[1][0]-.1,I=new lt(n.box?1.45:1.15,.05,.24).translate(0,le+.02,ye);_(I,c)}if(n.scoop){let le=new lt(.4,.09,.42).translate(0,L+.03,-.02);_(le,a),p(le,.01)}let ne=new _t(new Tn(.5,.5),new Li({map:hh(n.num,128,128,"#f6f2e8","#15181e",'800 100px "Barlow Condensed",sans-serif'),roughness:.6}));ne.position.set(0,L+.008,-.42),ne.rotation.set(-Math.PI/2,0,Math.PI),n.scoop&&(ne.position.z=-.46),r.add(ne);let Z=new _t(new Tn(.34,.86),h),W=x[5],se=x[6];Z.position.set(0,(W[1]+se[1])/2+.012,(W[0]+se[0])/2),Z.rotation.x=-Math.PI/2+Math.atan2(W[1]-se[1],se[0]-W[0]),r.add(Z);let Y=[],ie=new Lt(Oi,Oi,.23,20);ie.rotateZ(Math.PI/2);let de=new Lt(.215,.2,.05,14);de.rotateZ(Math.PI/2);let Re=new lt(.03,.36,.06),Te=ss(1513499,{roughness:.95}),Ze=ss(n.wing?15789282:12172740,{roughness:.4,metalness:.3});for(let le=0;le<4;le++){let ye=new Fn,I=new Fn;ye.add(I);let st=le%2?-1:1,Le=new _t(ie,Te);Le.castShadow=!0,I.add(Le);let We=Dg(ie,.01);I.add(We);let fe=new _t(de,c);fe.position.x=st*.1,I.add(fe);for(let tt=0;tt<4;tt++){let Ie=new _t(Re,Ze);Ie.position.x=st*.128,Ie.rotation.x=tt*Math.PI/4,I.add(Ie)}s.add(ye),Y.push({g:ye,sp:I,k:st})}return e&&s.traverse(le=>{le.isMesh&&(le.castShadow=!1,le.material=le.material.type=="ShaderMaterial"?new ji({visible:!1}):new ji({color:10479871,transparent:!0,opacity:.2,depthWrite:!1}))}),{root:s,body:r,wheels:Y,red:ze,hl:K,exhaust:new B(-.42,.3-nr,J-.22),pose(le,ye,I,st){s.position.set(...le),s.quaternion.set(...ye);for(let Le=0;Le<4;Le++){let We=Y[Le],fe=I?I[Le]:null,tt=fe?fe.vc:.07;We.g.position.set(We.k*rh,.05-(.36-tt),Le<2?Bi:-Bi),We.g.rotation.y=Le<2?st:0,We.sp.rotation.x=fe?fe.rot:0}}}}var uh=class{constructor(e,t=520){this.n=t,this.i=0,this.p=[];let n=this.g=new Nt;this.P=new Float32Array(t*3),this.A=new Float32Array(t*4),this.C=new Float32Array(t*3);for(let r=0;r<t;r++)this.p.push({t:0,l:1});n.setAttribute("position",new Vt(this.P,3).setUsage(Ks)),n.setAttribute("a",new Vt(this.A,4).setUsage(Ks)),n.setAttribute("c",new Vt(this.C,3).setUsage(Ks)),this.m=new Zt({transparent:!0,depthWrite:!1,uniforms:{h:{value:800},lit:{value:1}},vertexShader:"attribute vec4 a;attribute vec3 c;varying vec4 v;varying vec3 k;uniform float h;void main(){v=a;k=c;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=min(a.x*h/max(-p.z,.5),h*.55);v.y*=smoothstep(1.5,6.,-p.z);}",fragmentShader:"varying vec4 v;varying vec3 k;uniform float lit;void main(){vec2 p=gl_PointCoord-.5;float r=length(p)*2.;if(r>1.)discard;float s=mix(pow(1.-r,1.3),1.-smoothstep(.55,.9,r),v.w);gl_FragColor=vec4(k*(v.z>0.?v.z:lit),v.y*s);}"});let s=this.o=new Fo(n,this.m);s.frustumCulled=!1,s.renderOrder=5,e.add(s)}emit(e,t,n,s,r,o,a,c,l,h,u,f=0,d=0,p=0){let _=this.p[this.i];this.i=(this.i+1)%this.n,Object.assign(_,{x:e,y:t,z:n,vx:s,vy:r,vz:o,s:a,gr:c,t:l,l,al:h,r:u.r,gg:u.g,b:u.b,glow:f,hard:d,g:p})}update(e){for(let t=0;t<this.n;t++){let n=this.p[t];if(n.t>0){n.t-=e,n.vy-=n.g*e;let r=n.g?1:Math.exp(-2.2*e);n.vx*=r,n.vy*=r,n.vz*=r,n.x+=n.vx*e,n.y+=n.vy*e,n.z+=n.vz*e,n.s+=n.gr*e}let s=Math.max(0,n.t/n.l);this.P[t*3]=n.x||0,this.P[t*3+1]=n.t>0?n.y:-999,this.P[t*3+2]=n.z||0,this.A[t*4]=n.s||0,this.A[t*4+1]=n.t>0?n.al*s*Math.min(1,(1-s)*9+.15):0,this.A[t*4+2]=n.glow||0,this.A[t*4+3]=n.hard||0,this.C[t*3]=n.r||0,this.C[t*3+1]=n.gg||0,this.C[t*3+2]=n.b||0}for(let t of["position","a","c"])this.g.attributes[t].needsUpdate=!0}},fh=class{constructor(e,t,n=1400){this.n=n,this.i=0,this.last=[null,null,null,null];let s=this.g=new Nt;this.P=new Float32Array(n*12),this.A=new Float32Array(n*4);let r=new Uint32Array(n*6);for(let c=0;c<n;c++)r.set([c*4,c*4+1,c*4+2,c*4+1,c*4+3,c*4+2],c*6);s.setAttribute("position",new Vt(this.P,3).setUsage(Ks)),s.setAttribute("a",new Vt(this.A,1).setUsage(Ks)),s.setIndex(new Vt(r,1));let o=new Zt({transparent:!0,depthWrite:!1,side:un,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6,uniforms:{c:{value:new it(t).multiplyScalar(.42)}},vertexShader:"attribute float a;varying float v;varying float z;void main(){v=a;vec4 p=modelViewMatrix*vec4(position,1.);z=-p.z;gl_Position=projectionMatrix*p;}",fragmentShader:"varying float v;varying float z;uniform vec3 c;void main(){gl_FragColor=vec4(c,v*(1.-smoothstep(50.,110.,z)));}"}),a=new _t(s,o);a.frustumCulled=!1,a.renderOrder=1,e.add(a)}add(e,t,n,s,r){let o=this.last[e];if(r<=0){this.last[e]=null;return}if(!o){this.last[e]={x:t,y:n,z:s,a:r,l:null};return}let a=t-o.x,c=s-o.z,l=Math.hypot(a,c);if(l<.35)return;if(l>4){this.last[e]={x:t,y:n,z:s,a:r,l:null};return}let h=-c/l*.1,u=a/l*.1,f=this.i;this.i=(f+1)%this.n;let d=o.l||[o.x-h,o.y,o.z-u,o.x+h,o.y,o.z+u],p=[t-h,n,s-u,t+h,n,s+u];this.P.set([...d,...p],f*12),this.A.set([o.a,o.a,r,r],f*4),this.last[e]={x:t,y:n,z:s,a:r,l:p};let _=this.g.attributes.position,m=this.g.attributes.a;_.needsUpdate=m.needsUpdate=!0}clear(){this.P.fill(0),this.A.fill(0),this.last=[null,null,null,null],this.g.attributes.position.needsUpdate=this.g.attributes.a.needsUpdate=!0}},dh=class{constructor(e){this.r=e;let t={type:Bn,samples:4};this.a=new _n(4,4,t);let n={type:Bn,depthBuffer:!1};this.b=new _n(4,4,n),this.c=new _n(4,4,n),this.cam=new qs(-1,1,1,-1,0,1),this.sc=new Gs,this.q=new _t(new Tn(2,2)),this.q.frustumCulled=!1,this.sc.add(this.q);let s="varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}";this.br=new Zt({depthTest:!1,uniforms:{t:{value:null},p:{value:new ve},th:{value:1}},vertexShader:s,fragmentShader:"varying vec2 u;uniform sampler2D t;uniform vec2 p;uniform float th;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i<2?-1.:1.,(i==0||i==2)?-1.:1.);vec3 s=min(texture2D(t,u+o*p).rgb,vec3(12.));float l=max(s.r,max(s.g,s.b));c+=s*smoothstep(th,th+1.4,l);}gl_FragColor=vec4(c*.25,1.);}"}),this.bl=new Zt({depthTest:!1,uniforms:{t:{value:null},d:{value:new ve}},vertexShader:s,fragmentShader:"varying vec2 u;uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,u).rgb*.2;for(int i=1;i<5;i++){float f=float(i);float w=.4*exp(-f*f*.16)*.62;c+=(texture2D(t,u+d*f*1.5).rgb+texture2D(t,u-d*f*1.5).rgb)*w;}gl_FragColor=vec4(c,1.);}"}),this.f=new Zt({depthTest:!1,uniforms:{t:{value:null},b:{value:null},ex:{value:1},sa:{value:1},bl:{value:0},c:{value:new ve(.5,.45)},as:{value:1},fade:{value:0}},vertexShader:s,fragmentShader:`varying vec2 u;uniform sampler2D t,b;uniform float ex,sa,bl,as,fade;uniform vec2 c;
     vec3 tm(vec3 x){vec3 y=1.-exp(-x*1.12);return mix(y,y*y*(3.-2.*y),.18);}
     void main(){vec2 d=u-c;vec2 q=d*vec2(as,1.);float r=length(q);float m=smoothstep(.2,.95,r)*bl;vec3 k=vec3(0.);float j=fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.23)))*43758.5);for(int i=0;i<7;i++){float f=(float(i)+j)/7.;k+=texture2D(t,u-d*m*f).rgb;}k/=7.;k+=texture2D(b,u).rgb*.55;
     k=tm(k*ex);float l=dot(k,vec3(.3,.59,.11));k=mix(vec3(l),k,sa);k*=1.-.22*smoothstep(.45,1.15,length(d*vec2(1.15,1.15))*1.35);k=mix(1.055*pow(max(k,0.),vec3(1./2.4))-.055,k*12.92,step(k,vec3(.0031308)));k*=1.-fade;gl_FragColor=vec4(k+(j-.5)/255.,1.);}`})}size(e,t){this.a.setSize(e,t),this.b.setSize(e>>2,t>>2),this.c.setSize(e>>2,t>>2),this.w=e,this.h=t}pass(e,t){this.q.material=e,this.r.setRenderTarget(t),this.r.render(this.sc,this.cam)}render(e,t){let n=this.r;n.setRenderTarget(this.a),n.render(e,t),this.br.uniforms.t.value=this.a.texture,this.br.uniforms.p.value.set(1/this.w,1/this.h),this.pass(this.br,this.b);let s=this.bl.uniforms;s.t.value=this.b.texture,s.d.value.set(4/this.w,0),this.pass(this.bl,this.c),s.t.value=this.c.texture,s.d.value.set(0,4/this.h),this.pass(this.bl,this.b),this.f.uniforms.t.value=this.a.texture,this.f.uniforms.b.value=this.b.texture,this.f.uniforms.as.value=Math.min(1.4,this.w/this.h),this.pass(this.f,null)}};var ph=class{constructor(){this.on=!0,this.voice=!0}start(){if(this.x){this.x.state!="running"&&this.x.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}let t=this.x=new e;t.resume(),this.master=t.createGain();let n=t.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=5;let s=t.createBiquadFilter();s.type="highpass",s.frequency.value=38,this.master.connect(s),s.connect(n),n.connect(t.destination),this.master.gain.value=this.on?.8:0;let r=t.sampleRate,o=()=>Math.random()*2-1;this.noise=t.createBuffer(1,r*2,r);{let f=this.noise.getChannelData(0);for(let d=0;d<f.length;d++)f[d]=o()}let a=(f,d)=>{let m=Math.round(r/60*16),x=t.createBuffer(1,m,r),y=x.getChannelData(0);for(let M=0;M<16;M++){let C=1+[0,.16,-.1,.08][M%4]+Math.sin(M*d)*.06,b=Math.round(M*r/60+[0,5e-4,-3e-4,4e-4][M%4]*r);for(let g=0;g<r*.075;g++){let v=g/r,A=((b+g)%m+m)%m,E=Math.exp(-v*62)*Math.sin(6.283*92*v)*1.1+Math.exp(-v*85)*Math.sin(6.283*(188+f*26)*v)*.75+Math.exp(-v*130)*Math.sin(6.283*410*v)*.4*f+Math.exp(-v*210)*Math.sin(6.283*930*v)*.26*f+Math.exp(-v*170)*o()*.2*f;y[A]+=E*C}}let w=0;for(let M of y)w=Math.max(w,Math.abs(M));for(let M=0;M<m;M++)y[M]=Math.tanh(y[M]/w*(1.2+f*1.4));return x},c=(f,d,p)=>{let _=t.createBufferSource();_.buffer=f,_.loop=!0;let m=t.createGain();return m.gain.value=d,_.connect(p||m),p&&p.connect(m),m.connect(this.master),_.start(),{s:_,v:m,node:p}},l=(f,d,p=1)=>{let _=t.createBiquadFilter();return _.type=f,_.frequency.value=d,_.Q.value=p,_};this.eOn=c(a(1,1.7),0,l("lowpass",2400,.6)),this.eOff=c(a(.25,2.9),0,l("lowpass",900,.6)),this.grus=c(this.noise,0,l("bandpass",900,.55)),this.vind=c(this.noise,0,l("lowpass",420,.4)),this.skr=c(this.noise,0,l("bandpass",2300,.8));let h=t.createOscillator();h.type="sine";let u=t.createGain();u.gain.value=0,h.connect(u),u.connect(this.master),h.start(),this.tur={o:h,g:u},this.boost=0}set(e){this.on=e,this.x&&this.master.gain.setTargetAtTime(e?.8:0,this.x.currentTime,.05)}frame(e,t,n,s){let r=this.x;if(!r)return;let o=r.currentTime,a=(m,x,y=.04)=>m.setTargetAtTime(x,o,y),c=s?0:1,l=e.rpm,h=l/60*2/60;a(this.eOn.s.playbackRate,h,.02),a(this.eOff.s.playbackRate,h,.02);let u=(l-1e3)/6500;a(this.eOn.v.gain,c*(t>.1?.2+.2*u:.05)),a(this.eOff.v.gain,c*(t>.1?.1:.2+.08*u)),a(this.eOn.node.frequency,900+u*3600+t*900),a(this.eOff.node.frequency,420+u*1100);let f=e.speed,d=e.wh.some(m=>m.on),p=Math.max(...e.wh.map(m=>m.slip)),_=Math.max(...e.wh.map(m=>m.sf||0));a(this.grus.v.gain,c*(d?qe(f/38,0,1)*.2:0)),a(this.grus.node.frequency,480+f*24-_*260),a(this.skr.v.gain,c*(d?p*qe(f/14,0,1)*.13:0)),a(this.vind.v.gain,c*qe(f/52,0,1)**2*.2),this.boost=qn(this.boost,t*qe(u*1.6-.2,0,1),t>.1?2.4:9,n),a(this.tur.g.gain,c*this.boost*.016),a(this.tur.o.frequency,2600+this.boost*5200)}burst(e,t,n,s,r,o=0,a=0){let c=this.x;if(!c)return;let l=c.createBufferSource();l.buffer=this.noise;let h=c.createBiquadFilter();h.type=e,h.frequency.setValueAtTime(t,c.currentTime),o&&h.frequency.exponentialRampToValueAtTime(o,c.currentTime+r),h.Q.value=n;let u=c.createGain();u.gain.setValueAtTime(s,c.currentTime),u.gain.exponentialRampToValueAtTime(.001,c.currentTime+r),l.connect(h),h.connect(u),u.connect(this.master),l.start(0,Math.random()*1.4),l.stop(c.currentTime+r)}tone(e,t,n=.15,s="triangle",r){let o=this.x;if(!o)return;let a=o.createOscillator(),c=o.createGain();a.type=s,a.frequency.setValueAtTime(e,o.currentTime),r&&a.frequency.exponentialRampToValueAtTime(r,o.currentTime+t),c.gain.setValueAtTime(n,o.currentTime),c.gain.exponentialRampToValueAtTime(.001,o.currentTime+t),a.connect(c),c.connect(this.master),a.start(),a.stop(o.currentTime+t)}back(){this.burst("lowpass",1500,1,.75,.13,220),this.tone(140,.1,.4,"square",45),Math.random()<.5&&setTimeout(()=>this.burst("lowpass",1900,1,.5,.09,300),70+Math.random()*60)}blow(){this.boost>.35&&this.burst("bandpass",3800,1.4,.2*this.boost,.26,1300)}thud(e){this.burst("lowpass",320,.7,.7*e+.12,.2,70),this.tone(75,.18,.45*e,"sine",34)}crash(e){this.thud(e),this.burst("bandpass",1700,.6,.5*e,.3,400),this.burst("highpass",3500,.6,.25*e,.18)}beep(e){this.tone(e?1040:520,e?.55:.2,.22,"square")}gate(e){this.tone(880,.12,.13),setTimeout(()=>this.tone(e?1320:660,.22,.13),90)}say(e){if(!this.voice||!this.on||!window.speechSynthesis)return;let t=speechSynthesis;if(this.v===void 0||!this.v){let s=t.getVoices();this.v=s.find(r=>/^(nb|no|nn)/i.test(r.lang))||null}if(!this.v)return;let n=new SpeechSynthesisUtterance(e);n.voice=this.v,n.lang=this.v.lang,n.rate=1.28,n.volume=1,t.pending&&t.cancel(),t.speak(n)}};var an=i=>document.querySelector(i),os={rail:"#rail",bL:"#bL",bR:"#bR",gas:"#bGas",brk:"#bBrk",hb:"#bHb",br:"#br"},mh={u:["ArrowUp","KeyW"],d:["ArrowDown","KeyS"],l:["ArrowLeft","KeyA"],r:["ArrowRight","KeyD"],h:["Space"],R:["KeyR"],C:["KeyC"]},Tb={u:"Gass",d:"Brems / rygg",l:"Venstre",r:"H\xF8yre",h:"H\xE5ndbrekk",R:"Tilbake p\xE5 veien",C:"Bytt kamera"},wb=i=>({ArrowUp:"Pil opp",ArrowDown:"Pil ned",ArrowLeft:"Pil venstre",ArrowRight:"Pil h\xF8yre",Space:"Mellomrom",ShiftLeft:"Venstre shift",ShiftRight:"H\xF8yre shift",ControlLeft:"Venstre ctrl"})[i]||i.replace(/^Key|^Digit/,"").replace(/^Numpad/,"Num ");function Ug({opt:i,save:e,touch:t,K:n,tch:s,show:r,back:o}){let a={},c=()=>{for(let A in a)delete a[A];let g=i.keys||{},v=new Set(Object.values(g));for(let A in mh)for(let E of g[A]?[g[A]]:mh[A].filter(L=>!v.has(L)))a[E]=A};c();let l=()=>innerWidth>innerHeight?"l":"p",h=()=>(i.lay||={},i.lay[l()]||={});function u(){let g=h();for(let E in os){let L=an(os[E]),D=g[E];if(!D){L.style.cssText="";continue}let P=L.offsetWidth*D.k/2/innerWidth,O=L.offsetHeight*D.k/2/innerHeight,N=qe(D.x,Math.min(P,.5),Math.max(1-P,.5)),k=qe(D.y,Math.min(O,.5),Math.max(1-O,.5));L.style.cssText=`left:${N*100}%;top:${k*100}%;right:auto;bottom:auto;transform-origin:50% 50%;transform:translate(-50%,-50%) scale(${D.k})`}let v=an("#steer"),A=g.rail;if(v.style.cssText="",i.st!="hel"&&A){let E=A.x>.5;v.style.left=E?"48%":"0";let L=l()=="l"?.7:.52;v.style.height=L*100+"%",v.style.bottom="auto",v.style.top=qe(A.y-L/2,0,1-L)*100+"%"}}let f=g=>{let v=an(os[g]),A=v.getBoundingClientRect();return{x:(A.left+A.width/2)/innerWidth,y:(A.top+A.height/2)/innerHeight,k:g=="br"?A.width/v.offsetWidth||1:h()[g]?.k||1}};{let g=an("#steer"),v=an("#knob"),A=an("#rail"),E=an("#tc"),L=null,D=0,P=N=>{let k=Math.min(92,innerWidth*.2)/i.sens,F=(N.clientX-D)/k;Math.abs(F)>1&&(D=N.clientX-Math.sign(F)*k,F=Math.sign(F)),s.st=-Math.sign(F)*Math.pow(Math.abs(F),1.25),v.style.transform=`translateX(${F*54}px)`};g.addEventListener("pointerdown",N=>{if(L==null){L=N.pointerId;try{g.setPointerCapture(L)}catch{}D=N.clientX,s.st=0,E.classList.add("dra"),i.st=="hel"&&(A.style.cssText=`left:${N.clientX}px;top:${N.clientY}px;bottom:auto;transform:translate(-50%,-50%)`),N.preventDefault()}}),g.addEventListener("pointermove",N=>{N.pointerId==L&&P(N)});let O=N=>{N&&N.pointerId!=L||(L=null,s.st=0,v.style.transform="",E.classList.remove("dra"))};for(let N of["pointerup","pointercancel","lostpointercapture"])g.addEventListener(N,O);for(let[N,k]of[["#bGas","gas"],["#bBrk","brk"],["#bHb","hb"],["#bL","l"],["#bR","r"]]){let F=an(N),H=V=>J=>{if(s[k]=V,F.classList.toggle("on",!!V),J.preventDefault(),V)try{F.setPointerCapture(J.pointerId)}catch{}};F.addEventListener("pointerdown",H(1));for(let V of["pointerup","pointercancel","lostpointercapture"])F.addEventListener(V,H(0))}}let d=null,p=null,_=g=>{for(let v in os)an(os[v]).classList.toggle("sel",v==g);d=g,an("#eTxt").textContent=g?"Dra den dit du vil. Endre st\xF8rrelsen her:":"Dra knappene dit du vil ha dem";for(let v of["#eMin","#ePlus"])an(v).disabled=!g},m=()=>document.body.classList.contains("edit");function x(g){document.body.classList.toggle("edit",g),_(null),p=null,g?r(null):(e(),u(),r("set"))}addEventListener("pointerdown",g=>{if(!m()||g.target.closest("#ed"))return;g.stopPropagation(),g.preventDefault();let v=null;for(let E in os)g.target.closest(os[E])&&(v=E);if(_(v),!v)return;let A=f(v);p={k:v,id:g.pointerId,dx:A.x-g.clientX/innerWidth,dy:A.y-g.clientY/innerHeight,s:A.k}},!0),addEventListener("pointermove",g=>{!p||g.pointerId!=p.id||(h()[p.k]={x:g.clientX/innerWidth+p.dx,y:g.clientY/innerHeight+p.dy,k:p.s},u())},!0);for(let g of["pointerup","pointercancel"])addEventListener(g,v=>{if(p&&v.pointerId==p.id){let A=f(p.k);h()[p.k]={x:A.x,y:A.y,k:p.s},p=null,e()}},!0);let y=g=>{if(!d)return;let v=f(d);h()[d]={x:v.x,y:v.y,k:qe(v.k*g,.6,1.9)},u(),e()},w=(g,v)=>an(g).addEventListener("click",v);w("#eMin",()=>y(1/1.12)),w("#ePlus",()=>y(1.12)),w("#eOk",()=>x(!1)),w("#eNull",()=>{i.lay[l()]={},u(),_(null),e()}),w("#eSpeil",()=>{let g={};for(let v in os)an(os[v]).offsetWidth&&(g[v]=f(v));for(let v in g)h()[v]={...g[v],x:1-g[v].x};u(),_(null),e()});let M=null;function C(){for(let v of document.querySelectorAll("#segS button"))v.classList.toggle("on",v.dataset.v==i.st);an("#stInfo").textContent={sone:"Dra i feltet med tommelen. Feltet kan flyttes.",hel:"Dra hvor som helst p\xE5 skjermen. Knappene virker fortsatt.",pil:"To knapper, venstre og h\xF8yre. Begge kan flyttes."}[i.st],an("#sensV").textContent=Math.round(i.sens*100)+" %",an("#sensB").style.width=(i.sens-.4)/1.6*100+"%",an("#oDrift").classList.toggle("on",i.drift),an("#oAuto").classList.toggle("on",i.auto),document.body.classList.toggle("auto",i.auto);for(let v of["sone","hel","pil"])document.body.classList.toggle("st-"+v,i.st==v);let g=an("#keyL");g.textContent="";for(let v in mh){let A=document.createElement("button"),E=document.createElement("span"),L=document.createElement("b");E.textContent=Tb[v],L.textContent=M==v?"Trykk en tast \u2026":(i.keys?.[v]?[i.keys[v]]:mh[v].filter(D=>a[D]==v)).map(wb).join(" / ")||"Ingen",A.append(E,L),A.classList.toggle("on",M==v),A.onclick=()=>{M=M==v?null:v,A.blur(),C()},g.append(A)}}addEventListener("keydown",g=>{if(M){if(g.preventDefault(),g.stopImmediatePropagation(),!["Escape","Enter","Backspace","KeyP"].includes(g.code)){i.keys||={};for(let v in i.keys)i.keys[v]==g.code&&delete i.keys[v];i.keys[M]=g.code,c();for(let v in n)n[v]=0;e()}M=null,C()}},!0);for(let g of document.querySelectorAll("#segS button"))g.addEventListener("click",()=>{i.st=g.dataset.v,s.st=s.l=s.r=0,e(),C(),u()});let b=g=>{i.sens=qe(Math.round((i.sens+g)*10)/10,.4,2),e(),C()};return w("#sMin",()=>b(-.1)),w("#sPlus",()=>b(.1)),w("#oDrift",()=>{i.drift=!i.drift,e(),C()}),w("#oAuto",()=>{i.auto=!i.auto,e(),C(),u()}),w("#oFlytt",()=>x(!0)),w("#oKeys",()=>{i.keys={},c(),e(),C()}),w("#setOk",()=>{M=null,o()}),addEventListener("resize",()=>{m()&&_(null),u()}),C(),u(),{km:a,draw:C,layout:u,open(){C(),r("set")}}}var kf=class{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(e){this.flush(),this._parts.push(e)}append(e){this._pieces.push(e)}flush(){if(this._pieces.length>0){let e=new Uint8Array(this._pieces);this._parts.push(e),this._pieces=[]}}toArrayBuffer(){let e=[];for(let t of this._parts)e.push(t);return Eb(e).buffer}};function Eb(i){let e=0;for(let s of i)e+=s.byteLength;let t=new Uint8Array(e),n=0;for(let s of i){let r=new Uint8Array(s.buffer,s.byteOffset,s.byteLength);t.set(r,n),n+=s.byteLength}return t}function Vf(i){return new zf(i).unpack()}function Hf(i){let e=new Gf,t=e.pack(i);return t instanceof Promise?t.then(()=>e.getBuffer()):e.getBuffer()}var zf=class{constructor(e){this.index=0,this.dataBuffer=e,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){let e=this.unpack_uint8();if(e<128)return e;if((e^224)<32)return(e^224)-32;let t;if((t=e^160)<=15)return this.unpack_raw(t);if((t=e^176)<=15)return this.unpack_string(t);if((t=e^144)<=15)return this.unpack_array(t);if((t=e^128)<=15)return this.unpack_map(t);switch(e){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return t=this.unpack_uint16(),this.unpack_string(t);case 217:return t=this.unpack_uint32(),this.unpack_string(t);case 218:return t=this.unpack_uint16(),this.unpack_raw(t);case 219:return t=this.unpack_uint32(),this.unpack_raw(t);case 220:return t=this.unpack_uint16(),this.unpack_array(t);case 221:return t=this.unpack_uint32(),this.unpack_array(t);case 222:return t=this.unpack_uint16(),this.unpack_map(t);case 223:return t=this.unpack_uint32(),this.unpack_map(t)}}unpack_uint8(){let e=this.dataView[this.index]&255;return this.index++,e}unpack_uint16(){let e=this.read(2),t=(e[0]&255)*256+(e[1]&255);return this.index+=2,t}unpack_uint32(){let e=this.read(4),t=((e[0]*256+e[1])*256+e[2])*256+e[3];return this.index+=4,t}unpack_uint64(){let e=this.read(8),t=((((((e[0]*256+e[1])*256+e[2])*256+e[3])*256+e[4])*256+e[5])*256+e[6])*256+e[7];return this.index+=8,t}unpack_int8(){let e=this.unpack_uint8();return e<128?e:e-256}unpack_int16(){let e=this.unpack_uint16();return e<32768?e:e-65536}unpack_int32(){let e=this.unpack_uint32();return e<2**31?e:e-2**32}unpack_int64(){let e=this.unpack_uint64();return e<2**63?e:e-2**64}unpack_raw(e){if(this.length<this.index+e)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${e} ${this.length}`);let t=this.dataBuffer.slice(this.index,this.index+e);return this.index+=e,t}unpack_string(e){let t=this.read(e),n=0,s="",r,o;for(;n<e;)r=t[n],r<160?(o=r,n++):(r^192)<32?(o=(r&31)<<6|t[n+1]&63,n+=2):(r^224)<16?(o=(r&15)<<12|(t[n+1]&63)<<6|t[n+2]&63,n+=3):(o=(r&7)<<18|(t[n+1]&63)<<12|(t[n+2]&63)<<6|t[n+3]&63,n+=4),s+=String.fromCodePoint(o);return this.index+=e,s}unpack_array(e){let t=new Array(e);for(let n=0;n<e;n++)t[n]=this.unpack();return t}unpack_map(e){let t={};for(let n=0;n<e;n++){let s=this.unpack();t[s]=this.unpack()}return t}unpack_float(){let e=this.unpack_uint32(),t=e>>31,n=(e>>23&255)-127,s=e&8388607|8388608;return(t===0?1:-1)*s*2**(n-23)}unpack_double(){let e=this.unpack_uint32(),t=this.unpack_uint32(),n=e>>31,s=(e>>20&2047)-1023,o=(e&1048575|1048576)*2**(s-20)+t*2**(s-52);return(n===0?1:-1)*o}read(e){let t=this.index;if(t+e<=this.length)return this.dataView.subarray(t,t+e);throw new Error("BinaryPackFailure: read index out of range")}},Gf=class{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(e){if(typeof e=="string")this.pack_string(e);else if(typeof e=="number")Math.floor(e)===e?this.pack_integer(e):this.pack_double(e);else if(typeof e=="boolean")e===!0?this._bufferBuilder.append(195):e===!1&&this._bufferBuilder.append(194);else if(e===void 0)this._bufferBuilder.append(192);else if(typeof e=="object")if(e===null)this._bufferBuilder.append(192);else{let t=e.constructor;if(e instanceof Array){let n=this.pack_array(e);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else if(e instanceof ArrayBuffer)this.pack_bin(new Uint8Array(e));else if("BYTES_PER_ELEMENT"in e){let n=e;this.pack_bin(new Uint8Array(n.buffer,n.byteOffset,n.byteLength))}else if(e instanceof Date)this.pack_string(e.toString());else{if(e instanceof Blob)return e.arrayBuffer().then(n=>{this.pack_bin(new Uint8Array(n)),this._bufferBuilder.flush()});if(t==Object||t.toString().startsWith("class")){let n=this.pack_object(e);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${t.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof e}" not yet supported`);this._bufferBuilder.flush()}pack_bin(e){let t=e.length;if(t<=15)this.pack_uint8(160+t);else if(t<=65535)this._bufferBuilder.append(218),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(t);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_string(e){let t=this._textEncoder.encode(e),n=t.length;if(n<=15)this.pack_uint8(176+n);else if(n<=65535)this._bufferBuilder.append(216),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(n);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_array(e){let t=e.length;if(t<=15)this.pack_uint8(144+t);else if(t<=65535)this._bufferBuilder.append(220),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(t);else throw new Error("Invalid length");let n=s=>{if(s<t){let r=this.pack(e[s]);return r instanceof Promise?r.then(()=>n(s+1)):n(s+1)}};return n(0)}pack_integer(e){if(e>=-32&&e<=127)this._bufferBuilder.append(e&255);else if(e>=0&&e<=255)this._bufferBuilder.append(204),this.pack_uint8(e);else if(e>=-128&&e<=127)this._bufferBuilder.append(208),this.pack_int8(e);else if(e>=0&&e<=65535)this._bufferBuilder.append(205),this.pack_uint16(e);else if(e>=-32768&&e<=32767)this._bufferBuilder.append(209),this.pack_int16(e);else if(e>=0&&e<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(e);else if(e>=-2147483648&&e<=2147483647)this._bufferBuilder.append(210),this.pack_int32(e);else if(e>=-9223372036854776e3&&e<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(e);else if(e>=0&&e<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(e);else throw new Error("Invalid integer")}pack_double(e){let t=0;e<0&&(t=1,e=-e);let n=Math.floor(Math.log(e)/Math.LN2),s=e/2**n-1,r=Math.floor(s*2**52),o=2**32,a=t<<31|n+1023<<20|r/o&1048575,c=r%o;this._bufferBuilder.append(203),this.pack_int32(a),this.pack_int32(c)}pack_object(e){let t=Object.keys(e),n=t.length;if(n<=15)this.pack_uint8(128+n);else if(n<=65535)this._bufferBuilder.append(222),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(n);else throw new Error("Invalid length");let s=r=>{if(r<t.length){let o=t[r];if(e.hasOwnProperty(o)){this.pack(o);let a=this.pack(e[o]);if(a instanceof Promise)return a.then(()=>s(r+1))}return s(r+1)}};return s(0)}pack_uint8(e){this._bufferBuilder.append(e)}pack_uint16(e){this._bufferBuilder.append(e>>8),this._bufferBuilder.append(e&255)}pack_uint32(e){let t=e&4294967295;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_uint64(e){let t=e/4294967296,n=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}pack_int8(e){this._bufferBuilder.append(e&255)}pack_int16(e){this._bufferBuilder.append((e&65280)>>8),this._bufferBuilder.append(e&255)}pack_int32(e){this._bufferBuilder.append(e>>>24&255),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_int64(e){let t=Math.floor(e/4294967296),n=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}constructor(){this._bufferBuilder=new kf,this._textEncoder=new TextEncoder}};var Og=!0,Bg=!0;function Yr(i,e,t){let n=i.match(e);return n&&n.length>=t&&parseFloat(n[t],10)}function ki(i,e,t){if(!i.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){ya("Unable to polyfill events");return}let s=i.RTCPeerConnection.prototype,r=s.addEventListener;s.addEventListener=function(a,c){if(a!==e)return r.apply(this,arguments);let l=h=>{let u=t(h);u&&(c.handleEvent?c.handleEvent(u):c(u))};return this._eventMap=this._eventMap||{},this._eventMap[e]||(this._eventMap[e]=new Map),this._eventMap[e].set(c,l),r.apply(this,[a,l])};let o=s.removeEventListener;s.removeEventListener=function(a,c){if(a!==e||!this._eventMap||!this._eventMap[e])return o.apply(this,arguments);if(!this._eventMap[e].has(c))return o.apply(this,arguments);let l=this._eventMap[e].get(c);return this._eventMap[e].delete(c),this._eventMap[e].size===0&&delete this._eventMap[e],Object.keys(this._eventMap).length===0&&delete this._eventMap,o.apply(this,[a,l])},Object.defineProperty(s,"on"+e,{get(){return this["_on"+e]},set(a){this["_on"+e]&&(this.removeEventListener(e,this["_on"+e]),delete this["_on"+e]),a&&this.addEventListener(e,this["_on"+e]=a)},enumerable:!0,configurable:!0})}function kg(i){return typeof i!="boolean"?new Error("Argument type: "+typeof i+". Please use a boolean."):(Og=i,i?"adapter.js logging disabled":"adapter.js logging enabled")}function zg(i){return typeof i!="boolean"?new Error("Argument type: "+typeof i+". Please use a boolean."):(Bg=!i,"adapter.js deprecation warnings "+(i?"disabled":"enabled"))}function ya(){if(typeof window=="object"){if(Og)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function $r(i,e){Bg&&console.warn(i+" is deprecated, please use "+e+" instead.")}function Gg(i){let e={browser:null,version:null};if(typeof i>"u"||!i.navigator||!i.navigator.userAgent)return e.browser="Not a browser.",e;let{navigator:t}=i;if(t.userAgentData&&t.userAgentData.brands){let n=t.userAgentData.brands.find(s=>s.brand==="Chromium");if(n){let s=parseInt(n.version,10);if(s>=90)return{browser:"chrome",version:s}}}if(t.mozGetUserMedia)e.browser="firefox",e.version=parseInt(Yr(t.userAgent,/Firefox\/(\d+)\./,1));else if(t.webkitGetUserMedia||i.isSecureContext===!1&&i.webkitRTCPeerConnection)e.browser="chrome",e.version=parseInt(Yr(t.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(i.RTCPeerConnection&&t.userAgent.match(/AppleWebKit\/(\d+)\./))e.browser="safari",e.version=parseInt(Yr(t.userAgent,/AppleWebKit\/(\d+)\./,1)),e.supportsUnifiedPlan=i.RTCRtpTransceiver&&"currentDirection"in i.RTCRtpTransceiver.prototype,e._safariVersion=Yr(t.userAgent,/Version\/(\d+(\.?\d+))/,1);else return e.browser="Not a supported browser.",e;return e}function Fg(i){return Object.prototype.toString.call(i)==="[object Object]"}function Xf(i){return Fg(i)?Object.keys(i).reduce(function(e,t){let n=Fg(i[t]),s=n?Xf(i[t]):i[t],r=n&&!Object.keys(s).length;return s===void 0||r?e:Object.assign(e,{[t]:s})},{}):i}function Wf(i,e,t){!e||t.has(e.id)||(t.set(e.id,e),Object.keys(e).forEach(n=>{n.endsWith("Id")?Wf(i,i.get(e[n]),t):n.endsWith("Ids")&&e[n].forEach(s=>{Wf(i,i.get(s),t)})}))}function qf(i,e,t){let n=t?"outbound-rtp":"inbound-rtp",s=new Map;if(e===null)return s;let r=[];return i.forEach(o=>{o.type==="track"&&o.trackIdentifier===e.id&&r.push(o)}),r.forEach(o=>{i.forEach(a=>{a.type===n&&a.trackId===o.id&&Wf(i,a,s)})}),s}var _h={};Ya(_h,{fixNegotiationNeeded:()=>jf,shimAddTrackRemoveTrack:()=>Kf,shimAddTrackRemoveTrackWithNative:()=>Hg,shimGetSendersWithDtmf:()=>Jf,shimGetUserMedia:()=>gh,shimMediaStream:()=>Yf,shimOnTrack:()=>$f,shimPeerConnection:()=>xh,shimSenderReceiverGetStats:()=>Zf});var Vg=ya;function gh(i,e){if(e.version>=64)return;let t=i&&i.navigator;if(!t.mediaDevices)return;let n=function(a){if(typeof a!="object"||a.mandatory||a.optional)return a;let c={};return Object.keys(a).forEach(l=>{if(l==="require"||l==="advanced"||l==="mediaSource")return;let h=typeof a[l]=="object"?a[l]:{ideal:a[l]};h.exact!==void 0&&typeof h.exact=="number"&&(h.min=h.max=h.exact);let u=function(f,d){return f?f+d.charAt(0).toUpperCase()+d.slice(1):d==="deviceId"?"sourceId":d};if(h.ideal!==void 0){c.optional=c.optional||[];let f={};typeof h.ideal=="number"?(f[u("min",l)]=h.ideal,c.optional.push(f),f={},f[u("max",l)]=h.ideal,c.optional.push(f)):(f[u("",l)]=h.ideal,c.optional.push(f))}h.exact!==void 0&&typeof h.exact!="number"?(c.mandatory=c.mandatory||{},c.mandatory[u("",l)]=h.exact):["min","max"].forEach(f=>{h[f]!==void 0&&(c.mandatory=c.mandatory||{},c.mandatory[u(f,l)]=h[f])})}),a.advanced&&(c.optional=(c.optional||[]).concat(a.advanced)),c},s=function(a,c){if(e.version>=61)return c(a);if(a=JSON.parse(JSON.stringify(a)),a&&typeof a.audio=="object"){let l=function(h,u,f){u in h&&!(f in h)&&(h[f]=h[u],delete h[u])};a=JSON.parse(JSON.stringify(a)),l(a.audio,"autoGainControl","googAutoGainControl"),l(a.audio,"noiseSuppression","googNoiseSuppression"),a.audio=n(a.audio)}if(a&&typeof a.video=="object"){let l=a.video.facingMode;l=l&&(typeof l=="object"?l:{ideal:l});let h=e.version<66;if(l&&(l.exact==="user"||l.exact==="environment"||l.ideal==="user"||l.ideal==="environment")&&!(t.mediaDevices.getSupportedConstraints&&t.mediaDevices.getSupportedConstraints().facingMode&&!h)){delete a.video.facingMode;let u;if(l.exact==="environment"||l.ideal==="environment"?u=["back","rear"]:(l.exact==="user"||l.ideal==="user")&&(u=["front"]),u)return t.mediaDevices.enumerateDevices().then(f=>{f=f.filter(p=>p.kind==="videoinput");let d=f.find(p=>u.some(_=>p.label.toLowerCase().includes(_)));return!d&&f.length&&u.includes("back")&&(d=f[f.length-1]),d&&(a.video.deviceId=l.exact?{exact:d.deviceId}:{ideal:d.deviceId}),a.video=n(a.video),Vg("chrome: "+JSON.stringify(a)),c(a)})}a.video=n(a.video)}return Vg("chrome: "+JSON.stringify(a)),c(a)},r=function(a){return e.version>=64?a:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[a.name]||a.name,message:a.message,constraint:a.constraint||a.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},o=function(a,c,l){s(a,h=>{t.webkitGetUserMedia(h,c,u=>{l&&l(r(u))})})};if(t.getUserMedia=o.bind(t),t.mediaDevices.getUserMedia){let a=t.mediaDevices.getUserMedia.bind(t.mediaDevices);t.mediaDevices.getUserMedia=function(c){return s(c,l=>a(l).then(h=>{if(l.audio&&!h.getAudioTracks().length||l.video&&!h.getVideoTracks().length)throw h.getTracks().forEach(u=>{u.stop()}),new DOMException("","NotFoundError");return h},h=>Promise.reject(r(h))))}}}function Yf(i){i.MediaStream=i.MediaStream||i.webkitMediaStream}function $f(i,e){if(!(e.version>102))if(typeof i=="object"&&i.RTCPeerConnection&&!("ontrack"in i.RTCPeerConnection.prototype)){Object.defineProperty(i.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(n){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=n)},enumerable:!0,configurable:!0});let t=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=s=>{s.stream.addEventListener("addtrack",r=>{let o;i.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===r.track.id):o={track:r.track};let a=new Event("track");a.track=r.track,a.receiver=o,a.transceiver={receiver:o},a.streams=[s.stream],this.dispatchEvent(a)}),s.stream.getTracks().forEach(r=>{let o;i.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===r.id):o={track:r};let a=new Event("track");a.track=r,a.receiver=o,a.transceiver={receiver:o},a.streams=[s.stream],this.dispatchEvent(a)})},this.addEventListener("addstream",this._ontrackpoly)),t.apply(this,arguments)}}else ki(i,"track",t=>(t.transceiver||Object.defineProperty(t,"transceiver",{value:{receiver:t.receiver}}),t))}function Jf(i){if(typeof i=="object"&&i.RTCPeerConnection&&!("getSenders"in i.RTCPeerConnection.prototype)&&"createDTMFSender"in i.RTCPeerConnection.prototype){let e=function(s,r){return{track:r,get dtmf(){return this._dtmf===void 0&&(r.kind==="audio"?this._dtmf=s.createDTMFSender(r):this._dtmf=null),this._dtmf},_pc:s}};if(!i.RTCPeerConnection.prototype.getSenders){i.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};let s=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addTrack=function(a,c){let l=s.apply(this,arguments);return l||(l=e(this,a),this._senders.push(l)),l};let r=i.RTCPeerConnection.prototype.removeTrack;i.RTCPeerConnection.prototype.removeTrack=function(a){r.apply(this,arguments);let c=this._senders.indexOf(a);c!==-1&&this._senders.splice(c,1)}}let t=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(r){this._senders=this._senders||[],t.apply(this,[r]),r.getTracks().forEach(o=>{this._senders.push(e(this,o))})};let n=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(r){this._senders=this._senders||[],n.apply(this,[r]),r.getTracks().forEach(o=>{let a=this._senders.find(c=>c.track===o);a&&this._senders.splice(this._senders.indexOf(a),1)})}}else if(typeof i=="object"&&i.RTCPeerConnection&&"getSenders"in i.RTCPeerConnection.prototype&&"createDTMFSender"in i.RTCPeerConnection.prototype&&i.RTCRtpSender&&!("dtmf"in i.RTCRtpSender.prototype)){let e=i.RTCPeerConnection.prototype.getSenders;i.RTCPeerConnection.prototype.getSenders=function(){let n=e.apply(this,[]);return n.forEach(s=>s._pc=this),n},Object.defineProperty(i.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function Zf(i,e){if(e.version>=67||!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender&&i.RTCRtpReceiver))return;if(!("getStats"in i.RTCRtpSender.prototype)){let n=i.RTCPeerConnection.prototype.getSenders;n&&(i.RTCPeerConnection.prototype.getSenders=function(){let o=n.apply(this,[]);return o.forEach(a=>a._pc=this),o});let s=i.RTCPeerConnection.prototype.addTrack;s&&(i.RTCPeerConnection.prototype.addTrack=function(){let o=s.apply(this,arguments);return o._pc=this,o}),i.RTCRtpSender.prototype.getStats=function(){let o=this;return this._pc.getStats().then(a=>qf(a,o.track,!0))}}if(!("getStats"in i.RTCRtpReceiver.prototype)){let n=i.RTCPeerConnection.prototype.getReceivers;n&&(i.RTCPeerConnection.prototype.getReceivers=function(){let r=n.apply(this,[]);return r.forEach(o=>o._pc=this),r}),ki(i,"track",s=>(s.receiver._pc=s.srcElement,s)),i.RTCRtpReceiver.prototype.getStats=function(){let r=this;return this._pc.getStats().then(o=>qf(o,r.track,!1))}}if(!("getStats"in i.RTCRtpSender.prototype&&"getStats"in i.RTCRtpReceiver.prototype))return;let t=i.RTCPeerConnection.prototype.getStats;i.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof i.MediaStreamTrack){let s=arguments[0],r,o,a;return this.getSenders().forEach(c=>{c.track===s&&(r?a=!0:r=c)}),this.getReceivers().forEach(c=>(c.track===s&&(o?a=!0:o=c),c.track===s)),a||r&&o?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):r?r.getStats():o?o.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return t.apply(this,arguments)}}function Hg(i){i.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(o=>this._shimmedLocalStreams[o][0])};let e=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addTrack=function(o,a){if(!a)return e.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};let c=e.apply(this,arguments);return this._shimmedLocalStreams[a.id]?this._shimmedLocalStreams[a.id].indexOf(c)===-1&&this._shimmedLocalStreams[a.id].push(c):this._shimmedLocalStreams[a.id]=[a,c],c};let t=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(o){this._shimmedLocalStreams=this._shimmedLocalStreams||{},o.getTracks().forEach(l=>{if(this.getSenders().find(u=>u.track===l))throw new DOMException("Track already exists.","InvalidAccessError")});let a=this.getSenders();t.apply(this,arguments);let c=this.getSenders().filter(l=>a.indexOf(l)===-1);this._shimmedLocalStreams[o.id]=[o].concat(c)};let n=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[o.id],n.apply(this,arguments)};let s=i.RTCPeerConnection.prototype.removeTrack;i.RTCPeerConnection.prototype.removeTrack=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},o&&Object.keys(this._shimmedLocalStreams).forEach(a=>{let c=this._shimmedLocalStreams[a].indexOf(o);c!==-1&&this._shimmedLocalStreams[a].splice(c,1),this._shimmedLocalStreams[a].length===1&&delete this._shimmedLocalStreams[a]}),s.apply(this,arguments)}}function Kf(i,e){if(!i.RTCPeerConnection)return;if(i.RTCPeerConnection.prototype.addTrack&&e.version>=65)return Hg(i);let t=i.RTCPeerConnection.prototype.getLocalStreams;i.RTCPeerConnection.prototype.getLocalStreams=function(){let h=t.apply(this);return this._reverseStreams=this._reverseStreams||{},h.map(u=>this._reverseStreams[u.id])};let n=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(h){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},h.getTracks().forEach(u=>{if(this.getSenders().find(d=>d.track===u))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[h.id]){let u=new i.MediaStream(h.getTracks());this._streams[h.id]=u,this._reverseStreams[u.id]=h,h=u}n.apply(this,[h])};let s=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(h){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},s.apply(this,[this._streams[h.id]||h]),delete this._reverseStreams[this._streams[h.id]?this._streams[h.id].id:h.id],delete this._streams[h.id]},i.RTCPeerConnection.prototype.addTrack=function(h,u){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");let f=[].slice.call(arguments,1);if(f.length!==1||!f[0].getTracks().find(_=>_===h))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(_=>_.track===h))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};let p=this._streams[u.id];if(p)p.addTrack(h),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{let _=new i.MediaStream([h]);this._streams[u.id]=_,this._reverseStreams[_.id]=u,this.addStream(_)}return this.getSenders().find(_=>_.track===h)};function r(l,h){let u=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(f=>{let d=l._reverseStreams[f],p=l._streams[d.id];u=u.replace(new RegExp(p.id,"g"),d.id)}),new RTCSessionDescription({type:h.type,sdp:u})}function o(l,h){let u=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(f=>{let d=l._reverseStreams[f],p=l._streams[d.id];u=u.replace(new RegExp(d.id,"g"),p.id)}),new RTCSessionDescription({type:h.type,sdp:u})}["createOffer","createAnswer"].forEach(function(l){let h=i.RTCPeerConnection.prototype[l],u={[l](){let f=arguments;return arguments.length&&typeof arguments[0]=="function"?h.apply(this,[p=>{let _=r(this,p);f[0].apply(null,[_])},p=>{f[1]&&f[1].apply(null,p)},arguments[2]]):h.apply(this,arguments).then(p=>r(this,p))}};i.RTCPeerConnection.prototype[l]=u[l]});let a=i.RTCPeerConnection.prototype.setLocalDescription;i.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?a.apply(this,arguments):(arguments[0]=o(this,arguments[0]),a.apply(this,arguments))};let c=Object.getOwnPropertyDescriptor(i.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(i.RTCPeerConnection.prototype,"localDescription",{get(){let l=c.get.apply(this);return l.type===""?l:r(this,l)}}),i.RTCPeerConnection.prototype.removeTrack=function(h){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!h._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(h._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let f;Object.keys(this._streams).forEach(d=>{this._streams[d].getTracks().find(_=>h.track===_)&&(f=this._streams[d])}),f&&(f.getTracks().length===1?this.removeStream(this._reverseStreams[f.id]):f.removeTrack(h.track),this.dispatchEvent(new Event("negotiationneeded")))}}function xh(i,e){!i.RTCPeerConnection&&i.webkitRTCPeerConnection&&(i.RTCPeerConnection=i.webkitRTCPeerConnection),i.RTCPeerConnection&&e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let n=i.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?i.RTCIceCandidate:i.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};i.RTCPeerConnection.prototype[t]=s[t]})}function jf(i,e){e.version>102||ki(i,"negotiationneeded",t=>{let n=t.target;if(!((e.version<72||n.getConfiguration&&n.getConfiguration().sdpSemantics==="plan-b")&&n.signalingState!=="stable"))return t})}var Mh={};Ya(Mh,{shimAddTransceiver:()=>rd,shimCreateAnswer:()=>cd,shimCreateOffer:()=>ad,shimGetDisplayMedia:()=>Wg,shimGetParameters:()=>od,shimGetStats:()=>ed,shimGetUserMedia:()=>vh,shimOnTrack:()=>Qf,shimPeerConnection:()=>yh,shimRTCDataChannel:()=>sd,shimReceiverGetStats:()=>nd,shimRemoveStream:()=>id,shimSenderGetStats:()=>td});function vh(i,e){let t=i&&i.navigator;if(!t.mediaDevices)return;let n=i&&i.MediaStreamTrack;if(t.getUserMedia=function(s,r,o){$r("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),t.mediaDevices.getUserMedia(s).then(r,o)},!(e.version>55&&"autoGainControl"in t.mediaDevices.getSupportedConstraints())){let s=function(o,a,c){a in o&&!(c in o)&&(o[c]=o[a],delete o[a])},r=t.mediaDevices.getUserMedia.bind(t.mediaDevices);if(t.mediaDevices.getUserMedia=function(o){return typeof o=="object"&&typeof o.audio=="object"&&(o=JSON.parse(JSON.stringify(o)),s(o.audio,"autoGainControl","mozAutoGainControl"),s(o.audio,"noiseSuppression","mozNoiseSuppression")),r(o)},n&&n.prototype.getSettings){let o=n.prototype.getSettings;n.prototype.getSettings=function(){let a=o.apply(this,arguments);return s(a,"mozAutoGainControl","autoGainControl"),s(a,"mozNoiseSuppression","noiseSuppression"),a}}if(n&&n.prototype.applyConstraints){let o=n.prototype.applyConstraints;n.prototype.applyConstraints=function(a){return this.kind==="audio"&&typeof a=="object"&&(a=JSON.parse(JSON.stringify(a)),s(a,"autoGainControl","mozAutoGainControl"),s(a,"noiseSuppression","mozNoiseSuppression")),o.apply(this,[a])}}}}function Wg(i,e){i.navigator.mediaDevices&&(i.navigator.mediaDevices&&"getDisplayMedia"in i.navigator.mediaDevices||(i.navigator.mediaDevices.getDisplayMedia=function(n){if(!(n&&n.video)){let s=new DOMException("getDisplayMedia without video constraints is undefined");return s.name="NotFoundError",s.code=8,Promise.reject(s)}return n.video===!0?n.video={mediaSource:e}:n.video.mediaSource=e,i.navigator.mediaDevices.getUserMedia(n)}))}function Qf(i){typeof i=="object"&&i.RTCTrackEvent&&"receiver"in i.RTCTrackEvent.prototype&&!("transceiver"in i.RTCTrackEvent.prototype)&&Object.defineProperty(i.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function yh(i,e){typeof i!="object"||!(i.RTCPeerConnection||i.mozRTCPeerConnection)||(!i.RTCPeerConnection&&i.mozRTCPeerConnection&&(i.RTCPeerConnection=i.mozRTCPeerConnection),e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let n=i.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?i.RTCIceCandidate:i.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};i.RTCPeerConnection.prototype[t]=s[t]}))}function ed(i,e){if(typeof i!="object"||!(i.RTCPeerConnection||i.mozRTCPeerConnection)||e.version>=151)return;let t={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},n=i.RTCPeerConnection.prototype.getStats;i.RTCPeerConnection.prototype.getStats=function(){let[r,o,a]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):n.apply(this,[r||null]).then(c=>{if(e.version<53&&!o)try{c.forEach(l=>{l.type=t[l.type]||l.type})}catch(l){if(l.name!=="TypeError")throw l;c.forEach((h,u)=>{c.set(u,Object.assign({},h,{type:t[h.type]||h.type}))})}return c}).then(o,a)}}function td(i){if(!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender)||i.RTCRtpSender&&"getStats"in i.RTCRtpSender.prototype)return;let e=i.RTCPeerConnection.prototype.getSenders;e&&(i.RTCPeerConnection.prototype.getSenders=function(){let s=e.apply(this,[]);return s.forEach(r=>r._pc=this),s});let t=i.RTCPeerConnection.prototype.addTrack;t&&(i.RTCPeerConnection.prototype.addTrack=function(){let s=t.apply(this,arguments);return s._pc=this,s}),i.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function nd(i){if(!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender)||i.RTCRtpSender&&"getStats"in i.RTCRtpReceiver.prototype)return;let e=i.RTCPeerConnection.prototype.getReceivers;e&&(i.RTCPeerConnection.prototype.getReceivers=function(){let n=e.apply(this,[]);return n.forEach(s=>s._pc=this),n}),ki(i,"track",t=>(t.receiver._pc=t.srcElement,t)),i.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function id(i){!i.RTCPeerConnection||"removeStream"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.removeStream=function(t){$r("removeStream","removeTrack"),this.getSenders().forEach(n=>{n.track&&t.getTracks().includes(n.track)&&this.removeTrack(n)})})}function sd(i){i.DataChannel&&!i.RTCDataChannel&&(i.RTCDataChannel=i.DataChannel)}function rd(i,e){if(!(typeof i=="object"&&i.RTCPeerConnection)||e.version>=110)return;let t=i.RTCPeerConnection.prototype.addTransceiver;t&&(i.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let s=arguments[1]&&arguments[1].sendEncodings;s===void 0&&(s=[]),s=[...s];let r=s.length>0;r&&s.forEach(a=>{if("rid"in a&&!/^[a-z0-9]{0,16}$/i.test(a.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in a&&!(parseFloat(a.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in a&&!(parseFloat(a.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});let o=t.apply(this,arguments);if(r){let{sender:a}=o,c=a.getParameters();(!("encodings"in c)||c.encodings.length===1&&Object.keys(c.encodings[0]).length===0)&&(c.encodings=s,a.sendEncodings=s,this.setParametersPromises.push(a.setParameters(c).then(()=>{delete a.sendEncodings}).catch(()=>{delete a.sendEncodings})))}return o})}function od(i,e){if(!(typeof i=="object"&&i.RTCRtpSender)||e.version>=110)return;let t=i.RTCRtpSender.prototype.getParameters;t&&(i.RTCRtpSender.prototype.getParameters=function(){let s=t.apply(this,arguments);return"encodings"in s||(s.encodings=[].concat(this.sendEncodings||[{}])),s})}function ad(i,e){if(!(typeof i=="object"&&i.RTCPeerConnection)||e.version>=110)return;let t=i.RTCPeerConnection.prototype.createOffer;i.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}function cd(i,e){if(!(typeof i=="object"&&i.RTCPeerConnection)||e.version>=110)return;let t=i.RTCPeerConnection.prototype.createAnswer;i.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}var Sh={};Ya(Sh,{shimAudioContext:()=>gd,shimCallbacksAPI:()=>ud,shimConstraints:()=>Xg,shimCreateOfferLegacy:()=>md,shimGetUserMedia:()=>fd,shimLocalStreamsAPI:()=>ld,shimRTCIceServerUrls:()=>dd,shimRemoteStreamsAPI:()=>hd,shimTrackEventTransceiver:()=>pd});function ld(i){if(!(typeof i!="object"||!i.RTCPeerConnection)){if("getLocalStreams"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in i.RTCPeerConnection.prototype)){let e=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addStream=function(n){this._localStreams||(this._localStreams=[]),this._localStreams.includes(n)||this._localStreams.push(n),n.getAudioTracks().forEach(s=>e.call(this,s,n)),n.getVideoTracks().forEach(s=>e.call(this,s,n))},i.RTCPeerConnection.prototype.addTrack=function(n,...s){return s&&s.forEach(r=>{this._localStreams?this._localStreams.includes(r)||this._localStreams.push(r):this._localStreams=[r]}),e.apply(this,arguments)}}"removeStream"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.removeStream=function(t){this._localStreams||(this._localStreams=[]);let n=this._localStreams.indexOf(t);if(n===-1)return;this._localStreams.splice(n,1);let s=t.getTracks();this.getSenders().forEach(r=>{s.includes(r.track)&&this.removeTrack(r)})})}}function hd(i){if(!(typeof i!="object"||!i.RTCPeerConnection)&&("getRemoteStreams"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in i.RTCPeerConnection.prototype))){Object.defineProperty(i.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(t){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=t),this.addEventListener("track",this._onaddstreampoly=n=>{n.streams.forEach(s=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(s))return;this._remoteStreams.push(s);let r=new Event("addstream");r.stream=s,this.dispatchEvent(r)})})}});let e=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){let n=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(s){s.streams.forEach(r=>{if(n._remoteStreams||(n._remoteStreams=[]),n._remoteStreams.indexOf(r)>=0)return;n._remoteStreams.push(r);let o=new Event("addstream");o.stream=r,n.dispatchEvent(o)})}),e.apply(n,arguments)}}}function ud(i){if(typeof i!="object"||!i.RTCPeerConnection)return;let e=i.RTCPeerConnection.prototype,t=e.createOffer,n=e.createAnswer,s=e.setLocalDescription,r=e.setRemoteDescription,o=e.addIceCandidate;e.createOffer=function(l,h){let u=arguments.length>=2?arguments[2]:arguments[0],f=t.apply(this,[u]);return h?(f.then(l,h),Promise.resolve()):f},e.createAnswer=function(l,h){let u=arguments.length>=2?arguments[2]:arguments[0],f=n.apply(this,[u]);return h?(f.then(l,h),Promise.resolve()):f};let a=function(c,l,h){let u=s.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u};e.setLocalDescription=a,a=function(c,l,h){let u=r.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u},e.setRemoteDescription=a,a=function(c,l,h){let u=o.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u},e.addIceCandidate=a}function fd(i){let e=i&&i.navigator;if(e.mediaDevices&&e.mediaDevices.getUserMedia){let t=e.mediaDevices,n=t.getUserMedia.bind(t);e.mediaDevices.getUserMedia=s=>n(Xg(s))}!e.getUserMedia&&e.mediaDevices&&e.mediaDevices.getUserMedia&&(e.getUserMedia=function(n,s,r){e.mediaDevices.getUserMedia(n).then(s,r)}.bind(e))}function Xg(i){return i&&i.video!==void 0?Object.assign({},i,{video:Xf(i.video)}):i}function dd(i){if(!i.RTCPeerConnection)return;let e=i.RTCPeerConnection;i.RTCPeerConnection=function(n,s){if(n&&n.iceServers){let r=[];for(let o=0;o<n.iceServers.length;o++){let a=n.iceServers[o];a.urls===void 0&&a.url?($r("RTCIceServer.url","RTCIceServer.urls"),a=JSON.parse(JSON.stringify(a)),a.urls=a.url,delete a.url,r.push(a)):r.push(n.iceServers[o])}n.iceServers=r}return new e(n,s)},i.RTCPeerConnection.prototype=e.prototype,"generateCertificate"in e&&Object.defineProperty(i.RTCPeerConnection,"generateCertificate",{get(){return e.generateCertificate}})}function pd(i){typeof i=="object"&&i.RTCTrackEvent&&"receiver"in i.RTCTrackEvent.prototype&&!("transceiver"in i.RTCTrackEvent.prototype)&&Object.defineProperty(i.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function md(i){let e=i.RTCPeerConnection.prototype.createOffer;i.RTCPeerConnection.prototype.createOffer=function(n){if(n){typeof n.offerToReceiveAudio<"u"&&(n.offerToReceiveAudio=!!n.offerToReceiveAudio);let s=this.getTransceivers().find(o=>o.receiver.track.kind==="audio");n.offerToReceiveAudio===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):n.offerToReceiveAudio===!0&&!s&&this.addTransceiver("audio",{direction:"recvonly"}),typeof n.offerToReceiveVideo<"u"&&(n.offerToReceiveVideo=!!n.offerToReceiveVideo);let r=this.getTransceivers().find(o=>o.receiver.track.kind==="video");n.offerToReceiveVideo===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):n.offerToReceiveVideo===!0&&!r&&this.addTransceiver("video",{direction:"recvonly"})}return e.apply(this,arguments)}}function gd(i){typeof i!="object"||i.AudioContext||(i.AudioContext=i.webkitAudioContext)}var vd={};Ya(vd,{removeExtmapAllowMixed:()=>wh,shimAddIceCandidateNullOrEmpty:()=>Ta,shimConnectionState:()=>Th,shimMaxMessageSize:()=>Sa,shimParameterlessSetLocalDescription:()=>wa,shimRTCIceCandidate:()=>Ma,shimRTCIceCandidateRelayProtocol:()=>bh,shimSendThrowTypeError:()=>ba});var Jr=up(_d());function Ma(i){if(!i.RTCIceCandidate||i.RTCIceCandidate&&"foundation"in i.RTCIceCandidate.prototype)return;let e=i.RTCIceCandidate;i.RTCIceCandidate=function(n){if(typeof n=="object"&&n.candidate&&n.candidate.indexOf("a=")===0&&(n=JSON.parse(JSON.stringify(n)),n.candidate=n.candidate.substring(2)),n.candidate&&n.candidate.length){let s=new e(n),r=Jr.default.parseCandidate(n.candidate);for(let o in r)o in s||Object.defineProperty(s,o,{value:r[o]});return s.toJSON=function(){return{candidate:s.candidate,sdpMid:s.sdpMid,sdpMLineIndex:s.sdpMLineIndex,usernameFragment:s.usernameFragment}},s}return new e(n)},i.RTCIceCandidate.prototype=e.prototype,ki(i,"icecandidate",t=>(t.candidate&&Object.defineProperty(t,"candidate",{value:new i.RTCIceCandidate(t.candidate),writable:"false"}),t))}function bh(i){!i.RTCIceCandidate||i.RTCIceCandidate&&"relayProtocol"in i.RTCIceCandidate.prototype||ki(i,"icecandidate",e=>{if(e.candidate){let t=Jr.default.parseCandidate(e.candidate.candidate);t.type==="relay"&&(e.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[t.priority>>24])}return e})}function Sa(i,e){if(!i.RTCPeerConnection||e.browser==="chrome"&&e.version>102||e.browser==="firefox"&&e.version>=113)return;"sctp"in i.RTCPeerConnection.prototype||Object.defineProperty(i.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});let t=function(a){if(!a||!a.sdp)return!1;let c=Jr.default.splitSections(a.sdp);return c.shift(),c.some(l=>{let h=Jr.default.parseMLine(l);return h&&h.kind==="application"&&h.protocol.indexOf("SCTP")!==-1})},n=function(a){let c=a.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(c===null||c.length<2)return-1;let l=parseInt(c[1],10);return l!==l?-1:l},s=function(a){let c=65536;return e.browser==="firefox"&&(e.version<57?a===-1?c=16384:c=2147483637:e.version<60?c=e.version===57?65535:65536:c=2147483637),c},r=function(a,c){let l=65536;e.browser==="firefox"&&e.version===57&&(l=65535);let h=Jr.default.matchPrefix(a.sdp,"a=max-message-size:");return h.length>0?l=parseInt(h[0].substring(19),10):e.browser==="firefox"&&c!==-1&&(l=2147483637),l},o=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,e.browser==="chrome"&&e.version>=76){let{sdpSemantics:c}=this.getConfiguration();c==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(t(arguments[0])){let c=n(arguments[0]),l=s(c),h=r(arguments[0],c),u;l===0&&h===0?u=Number.POSITIVE_INFINITY:l===0||h===0?u=Math.max(l,h):u=Math.min(l,h);let f={};Object.defineProperty(f,"maxMessageSize",{get(){return u}}),this._sctp=f}return o.apply(this,arguments)}}function ba(i,e){if(!(i.RTCPeerConnection&&"createDataChannel"in i.RTCPeerConnection.prototype)||e.browser==="chrome"&&e.version>=149||e.browser==="firefox"&&e.version>60)return;function t(s,r){let o=s.send;s.send=function(){let c=arguments[0],l=c.length||c.size||c.byteLength;if(s.readyState==="open"&&r.sctp&&l>r.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+r.sctp.maxMessageSize+" bytes)");return o.apply(s,arguments)}}let n=i.RTCPeerConnection.prototype.createDataChannel;i.RTCPeerConnection.prototype.createDataChannel=function(){let r=n.apply(this,arguments);return t(r,this),r},ki(i,"datachannel",s=>(t(s.channel,s.target),s))}function Th(i){if(!i.RTCPeerConnection||"connectionState"in i.RTCPeerConnection.prototype)return;let e=i.RTCPeerConnection.prototype;Object.defineProperty(e,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(e,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(t){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),t&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=t)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(t=>{let n=e[t];e[t]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=s=>{let r=s.target;if(r._lastConnectionState!==r.connectionState){r._lastConnectionState=r.connectionState;let o=new Event("connectionstatechange",s);r.dispatchEvent(o)}return s},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),n.apply(this,arguments)}})}function wh(i,e){if(!i.RTCPeerConnection||e.browser==="chrome"&&e.version>=71||e.browser==="safari"&&e._safariVersion>=13.1)return;let t=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(s){if(s&&s.sdp&&s.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){let r=s.sdp.split(`
`).filter(o=>o.trim()!=="a=extmap-allow-mixed").join(`
`);i.RTCSessionDescription&&s instanceof i.RTCSessionDescription?arguments[0]=new i.RTCSessionDescription({type:s.type,sdp:r}):s.sdp=r}return t.apply(this,arguments)}}function Ta(i,e){if(!(i.RTCPeerConnection&&i.RTCPeerConnection.prototype))return;let t=i.RTCPeerConnection.prototype.addIceCandidate;!t||t.length===0||(i.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(e.browser==="chrome"&&e.version<78||e.browser==="firefox"&&e.version<68||e.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():t.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function wa(i,e){if(!(i.RTCPeerConnection&&i.RTCPeerConnection.prototype))return;let t=i.RTCPeerConnection.prototype.setLocalDescription;!t||t.length===0||(i.RTCPeerConnection.prototype.setLocalDescription=function(){let s=arguments[0]||{};if(typeof s!="object"||s.type&&s.sdp)return t.apply(this,arguments);if(s={type:s.type,sdp:s.sdp},!s.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":s.type="offer";break;default:s.type="answer";break}return s.sdp||s.type!=="offer"&&s.type!=="answer"?t.apply(this,[s]):(s.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(o=>t.apply(this,[o]))})}var Ab=up(_d());function qg({window:i}={},e={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){let t=ya,n=Gg(i),s={browserDetails:n,commonShim:vd,extractVersion:Yr,disableLog:kg,disableWarnings:zg,sdp:Ab};switch(n.browser){case"chrome":if(!_h||!xh||!e.shimChrome)return t("Chrome shim is not included in this adapter release."),s;if(n.version===null)return t("Chrome shim can not determine version, not shimming."),s;t("adapter.js shimming chrome."),s.browserShim=_h,Ta(i,n),wa(i,n),gh(i,n),Yf(i,n),xh(i,n),$f(i,n),Kf(i,n),Jf(i,n),Zf(i,n),jf(i,n),Ma(i,n),bh(i,n),Th(i,n),Sa(i,n),ba(i,n),wh(i,n);break;case"firefox":if(!Mh||!yh||!e.shimFirefox)return t("Firefox shim is not included in this adapter release."),s;t("adapter.js shimming firefox."),s.browserShim=Mh,Ta(i,n),wa(i,n),vh(i,n),yh(i,n),ed(i,n),Qf(i,n),id(i,n),td(i,n),nd(i,n),sd(i,n),rd(i,n),od(i,n),ad(i,n),cd(i,n),Ma(i,n),Th(i,n),Sa(i,n),ba(i,n);break;case"safari":if(!Sh||!e.shimSafari)return t("Safari shim is not included in this adapter release."),s;t("adapter.js shimming safari."),s.browserShim=Sh,Ta(i,n),wa(i,n),dd(i,n),md(i,n),ud(i,n),ld(i,n),hd(i,n),pd(i,n),fd(i,n),gd(i,n),Ma(i,n),bh(i,n),Sa(i,n),ba(i,n),wh(i,n);break;default:t("Unsupported browser!");break}return s}var Cb=qg({window:typeof window>"u"?void 0:window}),yd=Cb;function rr(i,e,t,n){Object.defineProperty(i,e,{get:t,set:n,enumerable:!0,configurable:!0})}var Ah=class{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=e=>{let t=[],n=e.byteLength,s=Math.ceil(n/this.chunkedMTU),r=0,o=0;for(;o<n;){let a=Math.min(n,o+this.chunkedMTU),c=e.slice(o,a),l={__peerData:this._dataCount,n:r,data:c,total:s};t.push(l),o=a,r++}return this._dataCount++,t}}};function Rb(i){let e=0;for(let s of i)e+=s.byteLength;let t=new Uint8Array(e),n=0;for(let s of i)t.set(s,n),n+=s.byteLength;return t}var Md=yd.default||yd,Ea=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){let i=this.getBrowser(),e=this.getVersion();return this.supportedBrowsers.includes(i)?i==="chrome"?e>=this.minChromeVersion:i==="firefox"?e>=this.minFirefoxVersion:i==="safari"?!this.isIOS&&e>=this.minSafariVersion:!1:!1}getBrowser(){return Md.browserDetails.browser}getVersion(){return Md.browserDetails.version||0}isUnifiedPlanSupported(){let i=this.getBrowser(),e=Md.browserDetails.version||0;if(i==="chrome"&&e<this.minChromeVersion)return!1;if(i==="firefox"&&e>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let t,n=!1;try{t=new RTCPeerConnection,t.addTransceiver("audio"),n=!0}catch{}finally{t&&t.close()}return n}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},Pb=i=>!i||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(i),$g=()=>Math.random().toString(36).slice(2),Yg={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"},Sd=class extends Ah{noop(){}blobToArrayBuffer(e,t){let n=new FileReader;return n.onload=function(s){s.target&&t(s.target.result)},n.readAsArrayBuffer(e),n}binaryStringToArrayBuffer(e){let t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n)&255;return t.buffer}isSecure(){return location.protocol==="https:"}constructor(...e){super(...e),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=Yg,this.browser=Ea.getBrowser(),this.browserVersion=Ea.getVersion(),this.pack=Hf,this.unpack=Vf,this.supports=(function(){let t={browser:Ea.isBrowserSupported(),webRTC:Ea.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!t.webRTC)return t;let n;try{n=new RTCPeerConnection(Yg),t.audioVideo=!0;let s;try{s=n.createDataChannel("_PEERJSTEST",{ordered:!0}),t.data=!0,t.reliable=!!s.ordered;try{s.binaryType="blob",t.binaryBlob=!Ea.isIOS}catch{}}catch{}finally{s&&s.close()}}catch{}finally{n&&n.close()}return t})(),this.validateId=Pb,this.randomToken=$g}},kn=new Sd,Ib="PeerJS: ";var bd=class{get logLevel(){return this._logLevel}set logLevel(e){this._logLevel=e}log(...e){this._logLevel>=3&&this._print(3,...e)}warn(...e){this._logLevel>=2&&this._print(2,...e)}error(...e){this._logLevel>=1&&this._print(1,...e)}setLogFunction(e){this._print=e}_print(e,...t){let n=[Ib,...t];for(let s in n)n[s]instanceof Error&&(n[s]="("+n[s].name+") "+n[s].message);e>=3?console.log(...n):e>=2?console.warn("WARNING",...n):e>=1&&console.error("ERROR",...n)}constructor(){this._logLevel=0}},Qe=new bd,Nd={},Lb=Object.prototype.hasOwnProperty,Nn="~";function Pa(){}Object.create&&(Pa.prototype=Object.create(null),new Pa().__proto__||(Nn=!1));function Db(i,e,t){this.fn=i,this.context=e,this.once=t||!1}function Jg(i,e,t,n,s){if(typeof t!="function")throw new TypeError("The listener must be a function");var r=new Db(t,n||i,s),o=Nn?Nn+e:e;return i._events[o]?i._events[o].fn?i._events[o]=[i._events[o],r]:i._events[o].push(r):(i._events[o]=r,i._eventsCount++),i}function Eh(i,e){--i._eventsCount===0?i._events=new Pa:delete i._events[e]}function Cn(){this._events=new Pa,this._eventsCount=0}Cn.prototype.eventNames=function(){var e=[],t,n;if(this._eventsCount===0)return e;for(n in t=this._events)Lb.call(t,n)&&e.push(Nn?n.slice(1):n);return Object.getOwnPropertySymbols?e.concat(Object.getOwnPropertySymbols(t)):e};Cn.prototype.listeners=function(e){var t=Nn?Nn+e:e,n=this._events[t];if(!n)return[];if(n.fn)return[n.fn];for(var s=0,r=n.length,o=new Array(r);s<r;s++)o[s]=n[s].fn;return o};Cn.prototype.listenerCount=function(e){var t=Nn?Nn+e:e,n=this._events[t];return n?n.fn?1:n.length:0};Cn.prototype.emit=function(e,t,n,s,r,o){var a=Nn?Nn+e:e;if(!this._events[a])return!1;var c=this._events[a],l=arguments.length,h,u;if(c.fn){switch(c.once&&this.removeListener(e,c.fn,void 0,!0),l){case 1:return c.fn.call(c.context),!0;case 2:return c.fn.call(c.context,t),!0;case 3:return c.fn.call(c.context,t,n),!0;case 4:return c.fn.call(c.context,t,n,s),!0;case 5:return c.fn.call(c.context,t,n,s,r),!0;case 6:return c.fn.call(c.context,t,n,s,r,o),!0}for(u=1,h=new Array(l-1);u<l;u++)h[u-1]=arguments[u];c.fn.apply(c.context,h)}else{var f=c.length,d;for(u=0;u<f;u++)switch(c[u].once&&this.removeListener(e,c[u].fn,void 0,!0),l){case 1:c[u].fn.call(c[u].context);break;case 2:c[u].fn.call(c[u].context,t);break;case 3:c[u].fn.call(c[u].context,t,n);break;case 4:c[u].fn.call(c[u].context,t,n,s);break;default:if(!h)for(d=1,h=new Array(l-1);d<l;d++)h[d-1]=arguments[d];c[u].fn.apply(c[u].context,h)}}return!0};Cn.prototype.on=function(e,t,n){return Jg(this,e,t,n,!1)};Cn.prototype.once=function(e,t,n){return Jg(this,e,t,n,!0)};Cn.prototype.removeListener=function(e,t,n,s){var r=Nn?Nn+e:e;if(!this._events[r])return this;if(!t)return Eh(this,r),this;var o=this._events[r];if(o.fn)o.fn===t&&(!s||o.once)&&(!n||o.context===n)&&Eh(this,r);else{for(var a=0,c=[],l=o.length;a<l;a++)(o[a].fn!==t||s&&!o[a].once||n&&o[a].context!==n)&&c.push(o[a]);c.length?this._events[r]=c.length===1?c[0]:c:Eh(this,r)}return this};Cn.prototype.removeAllListeners=function(e){var t;return e?(t=Nn?Nn+e:e,this._events[t]&&Eh(this,t)):(this._events=new Pa,this._eventsCount=0),this};Cn.prototype.off=Cn.prototype.removeListener;Cn.prototype.addListener=Cn.prototype.on;Cn.prefixed=Nn;Cn.EventEmitter=Cn;Nd=Cn;var or={};rr(or,"ConnectionType",()=>Es);rr(or,"PeerErrorType",()=>Qt);rr(or,"BaseConnectionErrorType",()=>Td);rr(or,"DataConnectionErrorType",()=>Ud);rr(or,"SerializationType",()=>Dh);rr(or,"SocketEventType",()=>ws);rr(or,"ServerMessageType",()=>An);var Es=(function(i){return i.Data="data",i.Media="media",i})({}),Qt=(function(i){return i.BrowserIncompatible="browser-incompatible",i.Disconnected="disconnected",i.InvalidID="invalid-id",i.InvalidKey="invalid-key",i.Network="network",i.PeerUnavailable="peer-unavailable",i.SslUnavailable="ssl-unavailable",i.ServerError="server-error",i.SocketError="socket-error",i.SocketClosed="socket-closed",i.UnavailableID="unavailable-id",i.WebRTC="webrtc",i})({}),Td=(function(i){return i.NegotiationFailed="negotiation-failed",i.ConnectionClosed="connection-closed",i})({}),Ud=(function(i){return i.NotOpenYet="not-open-yet",i.MessageToBig="message-too-big",i})({}),Dh=(function(i){return i.Binary="binary",i.BinaryUTF8="binary-utf8",i.JSON="json",i.None="raw",i})({}),ws=(function(i){return i.Message="message",i.Disconnected="disconnected",i.Error="error",i.Close="close",i})({}),An=(function(i){return i.Heartbeat="HEARTBEAT",i.Candidate="CANDIDATE",i.Offer="OFFER",i.Answer="ANSWER",i.Open="OPEN",i.Error="ERROR",i.IdTaken="ID-TAKEN",i.InvalidKey="INVALID-KEY",i.Leave="LEAVE",i.Expire="EXPIRE",i})({}),Zg="1.5.5",wd=class extends Nd.EventEmitter{constructor(e,t,n,s,r,o=5e3){super(),this.pingInterval=o,this._disconnected=!0,this._messagesQueue=[];let a=e?"wss://":"ws://";this._baseUrl=a+t+":"+n+s+"peerjs?key="+r}start(e,t){this._id=e;let n=`${this._baseUrl}&id=${e}&token=${t}`;this._socket||!this._disconnected||(this._socket=new WebSocket(n+"&version="+Zg),this._disconnected=!1,this._socket.onmessage=s=>{let r;try{r=JSON.parse(s.data),Qe.log("Server message received:",r)}catch{Qe.log("Invalid server message",s.data);return}this.emit(ws.Message,r)},this._socket.onclose=s=>{this._disconnected||(Qe.log("Socket closed.",s),this._cleanup(),this._disconnected=!0,this.emit(ws.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),Qe.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){Qe.log("Cannot send heartbeat, because socket closed");return}let e=JSON.stringify({type:An.Heartbeat});this._socket.send(e),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){let e=[...this._messagesQueue];this._messagesQueue=[];for(let t of e)this.send(t)}send(e){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(e);return}if(!e.type){this.emit(ws.Error,"Invalid message");return}if(!this._wsOpen())return;let t=JSON.stringify(e);this._socket.send(t)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}},Ch=class{constructor(e){this.connection=e}startConnection(e){let t=this._startPeerConnection();if(this.connection.peerConnection=t,this.connection.type===Es.Media&&e._stream&&this._addTracksToConnection(e._stream,t),e.originator){let n=this.connection,s={ordered:!!e.reliable},r=t.createDataChannel(n.label,s);n._initializeDataChannel(r),this._makeOffer()}else this.handleSDP("OFFER",e.sdp)}_startPeerConnection(){Qe.log("Creating RTCPeerConnection.");let e=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(e),e}_setupListeners(e){let t=this.connection.peer,n=this.connection.connectionId,s=this.connection.type,r=this.connection.provider;Qe.log("Listening for ICE candidates."),e.onicecandidate=o=>{!o.candidate||!o.candidate.candidate||(Qe.log(`Received ICE candidates for ${t}:`,o.candidate),r.socket.send({type:An.Candidate,payload:{candidate:o.candidate,type:s,connectionId:n},dst:t}))},e.oniceconnectionstatechange=()=>{switch(e.iceConnectionState){case"failed":Qe.log("iceConnectionState is failed, closing connections to "+t),this.connection.emitError(Td.NegotiationFailed,"Negotiation of connection to "+t+" failed."),this.connection.close();break;case"closed":Qe.log("iceConnectionState is closed, closing connections to "+t),this.connection.emitError(Td.ConnectionClosed,"Connection to "+t+" closed."),this.connection.close();break;case"disconnected":Qe.log("iceConnectionState changed to disconnected on the connection with "+t);break;case"completed":e.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",e.iceConnectionState)},Qe.log("Listening for data channel"),e.ondatachannel=o=>{Qe.log("Received data channel");let a=o.channel;r.getConnection(t,n)._initializeDataChannel(a)},Qe.log("Listening for remote stream"),e.ontrack=o=>{Qe.log("Received remote stream");let a=o.streams[0],c=r.getConnection(t,n);if(c.type===Es.Media){let l=c;this._addStreamToMediaConnection(a,l)}}}cleanup(){Qe.log("Cleaning up PeerConnection to "+this.connection.peer);let e=this.connection.peerConnection;if(!e)return;this.connection.peerConnection=null,e.onicecandidate=e.oniceconnectionstatechange=e.ondatachannel=e.ontrack=()=>{};let t=e.signalingState!=="closed",n=!1,s=this.connection.dataChannel;s&&(n=!!s.readyState&&s.readyState!=="closed"),(t||n)&&e.close()}async _makeOffer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let n=await e.createOffer(this.connection.options.constraints);Qe.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await e.setLocalDescription(n),Qe.log("Set localDescription:",n,`for:${this.connection.peer}`);let s={sdp:n,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===Es.Data){let r=this.connection;s={...s,label:r.label,reliable:r.reliable,serialization:r.serialization}}t.socket.send({type:An.Offer,payload:s,dst:this.connection.peer})}catch(s){s!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(t.emitError(Qt.WebRTC,s),Qe.log("Failed to setLocalDescription, ",s))}}catch(n){t.emitError(Qt.WebRTC,n),Qe.log("Failed to createOffer, ",n)}}async _makeAnswer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let n=await e.createAnswer();Qe.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await e.setLocalDescription(n),Qe.log("Set localDescription:",n,`for:${this.connection.peer}`),t.socket.send({type:An.Answer,payload:{sdp:n,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(s){t.emitError(Qt.WebRTC,s),Qe.log("Failed to setLocalDescription, ",s)}}catch(n){t.emitError(Qt.WebRTC,n),Qe.log("Failed to create answer, ",n)}}async handleSDP(e,t){t=new RTCSessionDescription(t);let n=this.connection.peerConnection,s=this.connection.provider;Qe.log("Setting remote description",t);let r=this;try{await n.setRemoteDescription(t),Qe.log(`Set remoteDescription:${e} for:${this.connection.peer}`),e==="OFFER"&&await r._makeAnswer()}catch(o){s.emitError(Qt.WebRTC,o),Qe.log("Failed to setRemoteDescription, ",o)}}async handleCandidate(e){Qe.log("handleCandidate:",e);try{await this.connection.peerConnection.addIceCandidate(e),Qe.log(`Added ICE candidate for:${this.connection.peer}`)}catch(t){this.connection.provider.emitError(Qt.WebRTC,t),Qe.log("Failed to handleCandidate, ",t)}}_addTracksToConnection(e,t){if(Qe.log(`add tracks from stream ${e.id} to peer connection`),!t.addTrack)return Qe.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");e.getTracks().forEach(n=>{t.addTrack(n,e)})}_addStreamToMediaConnection(e,t){Qe.log(`add stream ${e.id} to media connection ${t.connectionId}`),t.addStream(e)}},Rh=class extends Nd.EventEmitter{emitError(e,t){Qe.error("Error:",t),this.emit("error",new Ed(`${e}`,t))}},Ed=class extends Error{constructor(e,t){typeof t=="string"?super(t):(super(),Object.assign(this,t)),this.type=e}},Ph=class extends Rh{get open(){return this._open}constructor(e,t,n){super(),this.peer=e,this.provider=t,this.options=n,this._open=!1,this.metadata=n.metadata}},Pd,Ca=class Ca extends Ph{get type(){return Es.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(e,t,n){super(e,t,n),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||Ca.ID_PREFIX+kn.randomToken(),this._negotiator=new Ch(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Qe.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{Qe.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(e){Qe.log("Receiving stream",e),this._remoteStream=e,super.emit("stream",e)}handleMessage(e){let t=e.type,n=e.payload;switch(e.type){case An.Answer:this._negotiator.handleSDP(t,n.sdp),this._open=!0;break;case An.Candidate:this._negotiator.handleCandidate(n.candidate);break;default:Qe.warn(`Unrecognized message type:${t} from peer:${this.peer}`);break}}answer(e,t={}){if(this._localStream){Qe.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=e,t&&t.sdpTransform&&(this.options.sdpTransform=t.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:e});let n=this.provider._getMessages(this.connectionId);for(let s of n)this.handleMessage(s);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}};Pd=new WeakMap,uo(Ca,Pd,Ca.ID_PREFIX="mc_");var Ih=Ca,Ad=class{constructor(e){this._options=e}_buildRequest(e){let t=this._options.secure?"https":"http",{host:n,port:s,path:r,key:o}=this._options,a=new URL(`${t}://${n}:${s}${r}${o}/${e}`);return a.searchParams.set("ts",`${Date.now()}${Math.random()}`),a.searchParams.set("version",Zg),fetch(a.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{let e=await this._buildRequest("id");if(e.status!==200)throw new Error(`Error. Status:${e.status}`);return e.text()}catch(e){Qe.error("Error retrieving ID",e);let t="";throw this._options.path==="/"&&this._options.host!==kn.CLOUD_HOST&&(t=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+t)}}async listAllPeers(){try{let e=await this._buildRequest("peers");if(e.status!==200){if(e.status===401){let t="";throw this._options.host===kn.CLOUD_HOST?t="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":t="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+t)}throw new Error(`Error. Status:${e.status}`)}return e.json()}catch(e){throw Qe.error("Error retrieving list peers",e),new Error("Could not get list peers from the server."+e)}}},Id,Ld,sr=class sr extends Ph{get type(){return Es.Data}constructor(e,t,n){super(e,t,n),this.connectionId=this.options.connectionId||sr.ID_PREFIX+$g(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new Ch(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Qe.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=t=>{Qe.log(`DC#${this.connectionId} dc onmessage:`,t.data)},this.dataChannel.onclose=()=>{Qe.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(e,t=!1){if(!this.open){this.emitError(Ud.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(e,t)}async handleMessage(e){let t=e.payload;switch(e.type){case An.Answer:await this._negotiator.handleSDP(e.type,t.sdp);break;case An.Candidate:await this._negotiator.handleCandidate(t.candidate);break;default:Qe.warn("Unrecognized message type:",e.type,"from peer:",this.peer);break}}};Id=new WeakMap,Ld=new WeakMap,uo(sr,Id,sr.ID_PREFIX="dc_"),uo(sr,Ld,sr.MAX_BUFFERED_AMOUNT=8388608);var Lh=sr,Ia=class extends Lh{get bufferSize(){return this._bufferSize}_initializeDataChannel(e){super._initializeDataChannel(e),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",t=>this._handleDataMessage(t))}_bufferedSend(e){(this._buffering||!this._trySend(e))&&(this._buffer.push(e),this._bufferSize=this._buffer.length)}_trySend(e){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>Lh.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(e)}catch(t){return Qe.error(`DC#:${this.connectionId} Error when sending:`,t),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;let e=this._buffer[0];this._trySend(e)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...e){super(...e),this._buffer=[],this._bufferSize=0,this._buffering=!1}},Aa=class extends Ia{close(e){super.close(e),this._chunkedData={}}constructor(e,t,n){super(e,t,n),this.chunker=new Ah,this.serialization=Dh.Binary,this._chunkedData={}}_handleDataMessage({data:e}){let t=Vf(e),n=t.__peerData;if(n){if(n.type==="close"){this.close();return}this._handleChunk(t);return}this.emit("data",t)}_handleChunk(e){let t=e.__peerData,n=this._chunkedData[t]||{data:[],count:0,total:e.total};if(n.data[e.n]=new Uint8Array(e.data),n.count++,this._chunkedData[t]=n,n.total===n.count){delete this._chunkedData[t];let s=Rb(n.data);this._handleDataMessage({data:s})}}_send(e,t){let n=Hf(e);if(n instanceof Promise)return this._send_blob(n);if(!t&&n.byteLength>this.chunker.chunkedMTU){this._sendChunks(n);return}this._bufferedSend(n)}async _send_blob(e){let t=await e;if(t.byteLength>this.chunker.chunkedMTU){this._sendChunks(t);return}this._bufferedSend(t)}_sendChunks(e){let t=this.chunker.chunk(e);Qe.log(`DC#${this.connectionId} Try to send ${t.length} chunks...`);for(let n of t)this.send(n,!0)}},Cd=class extends Ia{_handleDataMessage({data:e}){super.emit("data",e)}_send(e,t){this._bufferedSend(e)}constructor(...e){super(...e),this.serialization=Dh.None}},Rd=class extends Ia{_handleDataMessage({data:e}){let t=this.parse(this.decoder.decode(e)),n=t.__peerData;if(n&&n.type==="close"){this.close();return}this.emit("data",t)}_send(e,t){let n=this.encoder.encode(this.stringify(e));if(n.byteLength>=kn.chunkedMTU){this.emitError(Ud.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(n)}constructor(...e){super(...e),this.serialization=Dh.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}};var Dd,Ra=class Ra extends Rh{get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){let e=Object.create(null);for(let[t,n]of this._connections)e[t]=n;return e}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(e,t){super(),this._serializers={raw:Cd,json:Rd,binary:Aa,"binary-utf8":Aa,default:Aa},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let n;if(e&&e.constructor==Object?t=e:e&&(n=e.toString()),t={debug:0,host:kn.CLOUD_HOST,port:kn.CLOUD_PORT,path:"/",key:Ra.DEFAULT_KEY,token:kn.randomToken(),config:kn.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...t},this._options=t,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==kn.CLOUD_HOST?this._options.secure=kn.isSecure():this._options.host==kn.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&Qe.setLogFunction(this._options.logFunction),Qe.logLevel=this._options.debug||0,this._api=new Ad(t),this._socket=this._createServerConnection(),!kn.supports.audioVideo&&!kn.supports.data){this._delayedAbort(Qt.BrowserIncompatible,"The current browser does not support WebRTC");return}if(n&&!kn.validateId(n)){this._delayedAbort(Qt.InvalidID,`ID "${n}" is invalid`);return}n?this._initialize(n):this._api.retrieveId().then(s=>this._initialize(s)).catch(s=>this._abort(Qt.ServerError,s))}_createServerConnection(){let e=new wd(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return e.on(ws.Message,t=>{this._handleMessage(t)}),e.on(ws.Error,t=>{this._abort(Qt.SocketError,t)}),e.on(ws.Disconnected,()=>{this.disconnected||(this.emitError(Qt.Network,"Lost connection to server."),this.disconnect())}),e.on(ws.Close,()=>{this.disconnected||this._abort(Qt.SocketClosed,"Underlying socket is already closed.")}),e}_initialize(e){this._id=e,this.socket.start(e,this._options.token)}_handleMessage(e){let t=e.type,n=e.payload,s=e.src;switch(t){case An.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case An.Error:this._abort(Qt.ServerError,n.msg);break;case An.IdTaken:this._abort(Qt.UnavailableID,`ID "${this.id}" is taken`);break;case An.InvalidKey:this._abort(Qt.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case An.Leave:Qe.log(`Received leave message from ${s}`),this._cleanupPeer(s),this._connections.delete(s);break;case An.Expire:this.emitError(Qt.PeerUnavailable,`Could not connect to peer ${s}`);break;case An.Offer:{let r=n.connectionId,o=this.getConnection(s,r);if(o&&(o.close(),Qe.warn(`Offer received for existing Connection ID:${r}`)),n.type===Es.Media){let c=new Ih(s,this,{connectionId:r,_payload:n,metadata:n.metadata});o=c,this._addConnection(s,o),this.emit("call",c)}else if(n.type===Es.Data){let c=new this._serializers[n.serialization](s,this,{connectionId:r,_payload:n,metadata:n.metadata,label:n.label,serialization:n.serialization,reliable:n.reliable});o=c,this._addConnection(s,o),this.emit("connection",c)}else{Qe.warn(`Received malformed connection type:${n.type}`);return}let a=this._getMessages(r);for(let c of a)o.handleMessage(c);break}default:{if(!n){Qe.warn(`You received a malformed message from ${s} of type ${t}`);return}let r=n.connectionId,o=this.getConnection(s,r);o&&o.peerConnection?o.handleMessage(e):r?this._storeMessage(r,e):Qe.warn("You received an unrecognized message:",e);break}}}_storeMessage(e,t){this._lostMessages.has(e)||this._lostMessages.set(e,[]),this._lostMessages.get(e).push(t)}_getMessages(e){let t=this._lostMessages.get(e);return t?(this._lostMessages.delete(e),t):[]}connect(e,t={}){if(t={serialization:"default",...t},this.disconnected){Qe.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(Qt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}let n=new this._serializers[t.serialization](e,this,t);return this._addConnection(e,n),n}call(e,t,n={}){if(this.disconnected){Qe.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(Qt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!t){Qe.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}let s=new Ih(e,this,{...n,_stream:t});return this._addConnection(e,s),s}_addConnection(e,t){Qe.log(`add connection ${t.type}:${t.connectionId} to peerId:${e}`),this._connections.has(e)||this._connections.set(e,[]),this._connections.get(e).push(t)}_removeConnection(e){let t=this._connections.get(e.peer);if(t){let n=t.indexOf(e);n!==-1&&t.splice(n,1)}this._lostMessages.delete(e.connectionId)}getConnection(e,t){let n=this._connections.get(e);if(!n)return null;for(let s of n)if(s.connectionId===t)return s;return null}_delayedAbort(e,t){setTimeout(()=>{this._abort(e,t)},0)}_abort(e,t){Qe.error("Aborting!"),this.emitError(e,t),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(Qe.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(let e of this._connections.keys())this._cleanupPeer(e),this._connections.delete(e);this.socket.removeAllListeners()}_cleanupPeer(e){let t=this._connections.get(e);if(t)for(let n of t)n.close()}disconnect(){if(this.disconnected)return;let e=this.id;Qe.log(`Disconnect peer with ID:${e}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=e,this._id=null,this.emit("disconnected",e)}reconnect(){if(this.disconnected&&!this.destroyed)Qe.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)Qe.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(e=t=>{}){this._api.listAllPeers().then(t=>e(t)).catch(t=>this._abort(Qt.ServerError,t))}};Dd=new WeakMap,uo(Ra,Dd,Ra.DEFAULT_KEY="peerjs");var La=Ra;var Kg="grusfeber-r1-",jg="ABCDEFGHJKLMNPRSTUVWXYZ",Fd=6,ar=i=>String(i??"").replace(/[^\p{L}\p{N} _.\-!]/gu,"").trim().slice(0,12),Od=()=>Array.from({length:4},()=>jg[Math.floor(Math.random()*jg.length)]).join(""),Da=class{constructor(e){this.cb=e,this.con=new Map,this.me=0,this.dead=!1,this.next=1,this.rtt=new Map,this.vis=()=>{document.hidden||this.wake()},document.addEventListener("visibilitychange",this.vis),this.tick=setInterval(()=>this.beat(),1e3)}wake(){let e=this.peer;if(!this.dead&&e&&!e.destroyed&&e.disconnected)try{e.reconnect()}catch{}}open(e){let t=this.peer=e?new La(e):new La;return t.on("disconnected",()=>setTimeout(()=>this.wake(),1500)),t}again(e,t){clearTimeout(this.rt),this.rt=setTimeout(()=>{this.dead||e()},t)}host(e){this.isHost=!0,this.code=e;let t=this.open(Kg+e);t.on("open",()=>this.cb.open?.()),t.on("error",n=>{this.dead||(n.type=="unavailable-id"?this.was?this.again(()=>{t.destroy(),this.host(this.code)},2500):(t.destroy(),this.host(Od())):t.destroyed?this.again(()=>this.host(this.code),2500):n.type!="peer-unavailable"&&this.cb.trouble?.(n.type))}),t.on("open",()=>this.was=!0),t.on("connection",n=>{let s=this.next++;n.on("open",()=>{if(this.con.size>=Fd-1){n.send({k:"full"}),setTimeout(()=>n.close(),500);return}n.seen=performance.now(),this.con.set(s,n),n.send({k:"you",id:s})}),n.on("data",o=>{if(!(!o||typeof o!="object"||!this.con.has(s))){if(n.seen=performance.now(),o.k=="po"){let a=performance.now()-o.t;a>=0&&a<5e3&&this.rtt.set(s,this.rtt.has(s)?this.rtt.get(s)*.7+a*.3:a);return}if(o.f=s,o.k=="s"||o.k=="h"||o.k=="fin")for(let[a,c]of this.con)a!=s&&(o.k!="h"||o.to==a)&&this.raw(c,o);(o.k!="h"||o.to===0)&&this.cb.msg(o)}});let r=()=>{this.con.get(s)===n&&(this.con.delete(s),this.rtt.delete(s),this.cb.left?.(s))};n.on("close",r),n.on("error",r),n.bye=r})}join(e){this.isHost=!1,this.code=e,this.t0=this.t0||performance.now();let t=this.open(),n=()=>{if(this.dead||this.up)return;let r=t.connect(Kg+e,{reliable:!0,serialization:"json"});this.c=r;let o=setTimeout(()=>{!this.up&&!this.dead&&(r.close(),s())},9e3);r.on("open",()=>{clearTimeout(o),this.up=!0,r.seen=performance.now(),this.con.set(0,r),this.cb.open?.()}),r.on("data",c=>{if(!(!c||typeof c!="object"||this.dead)){if(r.seen=performance.now(),c.k=="pi"){this.raw(r,{k:"po",t:c.t});return}if(c.k=="you"){this.me=c.id;return}c.f==null&&(c.f=0),this.cb.msg(c)}});let a=()=>{this.up&&this.con.get(0)===r&&(this.con.clear(),this.cb.lost?.())};r.on("close",a),r.on("error",a),r.bye=a},s=()=>{if(!(this.dead||this.up)){if(performance.now()-this.t0>9e4){this.cb.fail?.();return}this.cb.wait?.(),this.again(()=>{if(t.destroyed){this.join(e);return}if(t.disconnected){this.wake(),this.again(n,1500);return}n()},2e3)}};t.on("open",n),t.on("error",r=>{!this.dead&&!this.up&&s()})}beat(){let e=performance.now();for(let[,t]of this.con)this.isHost&&this.raw(t,{k:"pi",t:e}),!document.hidden&&e-t.seen>3e4&&e-(this.lastBeat||e)<3e3&&t.bye?.();if(this.lastBeat&&e-this.lastBeat>3e3)for(let[,t]of this.con)t.seen=e;this.lastBeat=e}raw(e,t){if(e.open)try{e.send(t)}catch{}}send(e){for(let t of this.con.values())this.raw(t,e)}to(e,t){let n=this.con.get(e);n&&this.raw(n,t)}close(){if(this.dead)return;this.dead=!0,clearInterval(this.tick),clearTimeout(this.rt),document.removeEventListener("visibilitychange",this.vis);let e=this.peer;for(let t of this.con.values())try{t.close()}catch{}setTimeout(()=>e&&e.destroy(),200)}};var e0=new TextEncoder,Qg=new TextDecoder,Nh=i=>{let e=e0.encode(i);return[e.length>>8,e.length&255,...e]},Uh=(i,e)=>{let t=[],n=e.length;do{let s=n%128;n=Math.floor(n/128),t.push(n?s|128:s)}while(n);return new Uint8Array([i,...t,...e])};function Bd(i,{pub:e=[],sub:t=null,quiet:n=700,ms:s=9e3}){return new Promise((r,o)=>{let a,c=new Uint8Array(0),l,h=!1,u=!t,f=[],d=[],p=new Map,_=y=>{if(!h){h=!0,clearTimeout(m),clearTimeout(l);try{a.send(Uh(224,[])),a.close()}catch{}y&&!f.length&&!u?o(y):r({sent:f,msgs:d,ok:u})}},m=setTimeout(()=>_(new Error("tidsavbrudd")),s),x=()=>{clearTimeout(l),u&&!p.size&&(l=setTimeout(()=>_(),t?n:0))};try{a=new WebSocket(i,"mqtt")}catch(y){_(y);return}a.binaryType="arraybuffer",a.onerror=()=>_(new Error("ingen kontakt")),a.onclose=()=>_(new Error("lukket")),a.onopen=()=>a.send(Uh(16,[...Nh("MQTT"),4,2,0,30,...Nh("gf"+Math.random().toString(36).slice(2,14))])),a.onmessage=y=>{let w=new Uint8Array(y.data),M=new Uint8Array(c.length+w.length);for(M.set(c),M.set(w,c.length),c=M;;){if(c.length<2)return;let C=0,b=1,g=1,v;do{if(b>=c.length)return;v=c[b++],C+=(v&127)*g,g*=128}while(v&128&&b<5);if(c.length<b+C)return;let A=c[0],E=c.slice(b,b+C);c=c.slice(b+C);let L=A>>4;if(L==2){if(E[1]){_(new Error("avvist"));return}let D=1;for(let[P,O]of e)p.set(++D,P),a.send(Uh(51,[...Nh(P),D>>8,D&255,...e0.encode(O)]));t&&a.send(Uh(130,[0,1,...Nh(t),0])),x()}else if(L==4){let D=E[0]<<8|E[1];p.has(D)&&(f.push(p.get(D)),p.delete(D)),x()}else if(L==9){if(u=E[2]!=128,!u){_(new Error("avvist"));return}x()}else if(L==3){let D=E[0]<<8|E[1],P=2+D+(A>>1&3?2:0);d.push([Qg.decode(E.slice(2,2+D)),Qg.decode(E.slice(P))]),x()}}}})}var Nb="grusfeber-k7q2m9",t0="wss://broker.hivemq.com:8884/mqtt",Ub="https://raw.githubusercontent.com/hei-netizen/grusfeber/toppliste/liste.json",zd=i=>String(i??"").replace(/[^\p{L}\p{N} _.\-!]/gu,"").trim().slice(0,12),Gd=i=>i&&typeof i.e=="string"&&/^[a-z]{3,12}\d{0,8}$/.test(i.e)&&Number.isFinite(i.t)&&i.t>30&&i.t<1500&&typeof i.d=="string"&&/^[a-z0-9]{8,24}$/.test(i.d)&&zd(i.n).length>0;function kd(i,e,t){if(!Gd(e))return!1;let n=i[e.e]||={},s=n[e.d],r=zd(e.n),o=String(e.c||"").slice(0,8);if(!s)return n[e.d]={n:r,t:e.t,c:o,u:t},!0;let a=!1;return e.t<s.t&&(s.t=e.t,s.c=o,a=!0),t>s.u&&r!=s.n&&(s.n=r,a=!0),a&&(s.u=Math.max(s.u,t)),a}var Fb=async i=>(await Bd(t0,{sub:i+"/#"})).msgs.flatMap(([e,t])=>{try{let n=JSON.parse(t);return Gd(n)&&e==`${i}/${n.e}/${n.d}`?[[n,Math.min(+n.u||0,Date.now()/1e3+3600)]]:[]}catch{return[]}}),Fh=class{constructor(e,t,n=Nb){this.ls=e,this.live=t,this.topic=n,this.L=e.get("liste",{}),this.id=e.get("enhet",null),/^[a-z0-9]{8,24}$/.test(this.id||"")||(this.id=[...crypto.getRandomValues(new Uint8Array(12))].map(s=>(s%36).toString(36)).join(""),e.set("enhet",this.id))}async hent(){let[e,t]=await Promise.all([fetch(Ub+"?"+Math.floor(Date.now()/6e4)).then(s=>s.ok?s.text():"").catch(()=>null),Fb(this.topic).catch(()=>null)]),n=null;try{e&&(n=JSON.parse(e).e)}catch{}if(n||t){n=n&&typeof n=="object"?n:{};for(let[s,r]of t||[])kd(n,s,r);this.seen=structuredClone(n),this.L=n,this.ls.set("liste",n)}return this.ok=!!(n||t),this.ok}async send(e,t){if(!this.live||!e)return;let n=[],s=Math.floor(Date.now()/1e3);for(let[r,o]of t){let a={e:r,t:+(+o.t).toFixed(3),n:e,c:o.c,d:this.id,u:s};if(!Gd(a))continue;kd(this.L,a,s);let c=this.seen?.[r]?.[this.id];(!c||c.t>a.t||c.n!=e)&&n.push([`${this.topic}/${r}/${this.id}`,JSON.stringify(a)])}if(this.ls.set("liste",this.L),!!n.length)try{let r=await Bd(t0,{pub:n});for(let[o,a]of n)if(r.sent.includes(o)){let c=JSON.parse(a);kd(this.seen||={},c,s)}}catch{}}top(e,t=0){return Object.entries(this.L[e]||{}).map(([n,s])=>({...s,d:n,n:zd(s.n)||"F\xF8rer"})).filter(n=>Number.isFinite(n.t)&&n.t>t).sort((n,s)=>n.t-s.t)}};var As=new Jt,Vd=new Jt,n0=new B(0,1,0),Oh=new Jt,Hd=(i,e)=>Array.isArray(i)&&i.length==e&&i.every(Number.isFinite),Bh=class{constructor(e,t,n,s){this.id=e,this.name=t,this.car=n,this.col=s,this.c=Yn[n],this.m=this.c.mass,this.I1=this.m*1.45,this.p=[0,0,0],this.v=[0,0,0],this.q=[0,0,0,1],this.yaw=0,this.R=new Float64Array(9),this.s=0,this.n=null,this.age=99,this.soft=0,this.hitT=-9,this.gh=!0,this.rot=0,this.delta=0,this.seq=-1e9,this.fin=null,this.model=va(n,!1,s),Ng(this.model),this.wh=[0,1,2,3].map(()=>({vc:.07,rot:0})),this.model.root.visible=!1}packet(e){if(!Number.isFinite(e.t)||e.t<=this.seq||!Hd(e.p,3)||!Hd(e.q,4)||!Hd(e.v,3))return;let t=Math.hypot(...e.q);if(t<.5)return;this.seq=e.t;let n=!this.n;this.n={t:e.t,p:e.p,q:e.q.map(s=>s/t),v:e.v.map(s=>qe(s,-90,90)),w:qe(+e.w||0,-7,7)},this.s=+e.s||0,this.gh=!!e.g,this.delta=qe(+e.d||0,-.7,.7),this.brk=!!e.b,this.age=0,(n||e.g&&this.dist()>6)&&this.snap()}dist(){return Math.hypot(this.n.p[0]-this.p[0],this.n.p[1]-this.p[1],this.n.p[2]-this.p[2])}snap(){this.p=[...this.n.p],this.v=[...this.n.v],this.q=[...this.n.q],this.yaw=this.n.w}step(e,t){let n=this.n;if(!n)return;this.age+=e;let s=qe(t-n.t,0,.4),r=this.soft>0?2.5:11;this.soft-=e;let o=1-Math.exp(-r*e),a=0;if(this.age>.6)for(let d=0;d<3;d++)this.v[d]*=1-Math.min(1,e*3);for(let d=0;d<3;d++){let p=n.p[d]+n.v[d]*s;this.p[d]+=this.v[d]*e;let _=p-this.p[d];a+=_*_,this.p[d]+=_*o,this.age<.6&&(this.v[d]+=(n.v[d]-this.v[d])*o)}a>196&&this.snap(),Vd.set(...n.q),Oh.setFromAxisAngle(n0,n.w*s),Vd.premultiply(Oh),this.soft>0?(As.set(...this.q),Oh.setFromAxisAngle(n0,this.yaw*e),As.premultiply(Oh)):(As.set(...this.q),this.yaw=n.w),As.slerp(Vd,o),this.q=[As.x,As.y,As.z,As.w];let[c,l,h,u]=this.q,f=this.R;f[0]=1-2*(l*l+h*h),f[2]=2*(c*h-l*u),f[6]=2*(c*h+l*u),f[7]=2*(l*h-c*u),f[8]=1-2*(c*c+l*l),this.rot+=(this.v[0]*f[6]+this.v[2]*f[8])/.33*e}get solid(){return this.n&&!this.gh&&this.age<1.2&&this.fin==null}draw(){let e=!!this.n&&this.age<8;if(this.model.root.visible=e,!!e){for(let t of this.wh)t.rot=this.rot;this.model.pose(this.p,this.q,this.wh,this.delta),this.model.red.emissiveIntensity=this.brk?4.2:.6}}};var he=i=>document.querySelector(i),to="v2",Un={get(i,e){try{let t=localStorage.getItem("grus."+i);return t==null?e:JSON.parse(t)}catch{return e}},set(i,e){try{localStorage.setItem("grus."+i,JSON.stringify(e))}catch{}}},$n=new URLSearchParams(location.search),fr=matchMedia("(pointer:coarse)").matches||$n.has("touch"),Xe=Object.assign({auto:fr,sound:!0,voice:!0,cam:0,car:"rev",stage:0,name:"",st:"sone",sens:1,drift:!1},Un.get("opt",{})),Hi=()=>Un.set("opt",Xe);["sone","hel","pil"].includes(Xe.st)||(Xe.st="sone");Xe.sens=qe(+Xe.sens||1,.4,2);var Gh=fr||innerWidth<700,Ob={sh:Gh?1536:2048,tr:1,gr:Gh?.7:1,lod:Gh?.8:1},Bb=he("#c"),Vi=new jl({canvas:Bb,antialias:!1,powerPreference:"high-performance",stencil:!1});Vi.shadowMap.enabled=!0;Vi.shadowMap.type=Ys;Vi.toneMapping=ti;Vi.setClearColor(1054242);var jr=new dh(Vi),Ut=new gn(65,1,.25,1600),Ct=new ph;Ct.on=Xe.sound;Ct.voice=Xe.voice;var l0=Math.min(devicePixelRatio||1,Gh?2:1.75),si=$n.has("lav")?.5:1;function Hh(){let i=innerWidth,e=innerHeight,t=l0*si;Vi.setPixelRatio(t),Vi.setSize(i,e,!1),jr.size(Math.max(8,Math.round(i*t)),Math.max(8,Math.round(e*t))),Ut.aspect=i/e}function h0(){let i=[...document.querySelectorAll("canvas[data-w]")];for(let e of i){let t=Math.min(3,devicePixelRatio||1);e.width=e.dataset.w*t,e.height=e.dataset.h*t,e.getContext("2d").setTransform(t,0,0,t,0,0)}}addEventListener("resize",()=>{Hh(),h0(),Je=="menu"?Va():Me&&Me.cur&&g0(Me.cur)});var ai=null,Yd=Un.get("hint",0),Wd=0,vt,$e,Q,ri,zn,Jn,as;var cn,Je="load",Me,hr=0,kt=[...bs,th()];var u0=i=>[["Legende",i.est*.985,"#7fe3ff"],["Gull",i.est*1.07,"#ffcf33"],["S\xF8lv",i.est*1.2,"#d5dce6"],["Bronse",i.est*1.42,"#e0935a"]],Ua=()=>to+"."+cn.id;function f0(i,e){cn===kt[i]&&vt&&!e||(cn=kt[i],vt&&vt.dispose(),$e=Df(cn),vt=new lh($e,Ob),jr.f.uniforms.ex.value=vt.th.exp,jr.f.uniforms.sa.value=vt.th.sat,jr.br.uniforms.th.value=vt.th.night?.75:1.25,Jn=new uh(vt.scene),Jn.m.uniforms.lit.value=vt.th.night?.16:cn.theme=="host"?.72:.95,as=new fh(vt.scene,vt.th.night?1841692:vt.th.rut),Ba=new it(vt.th.dust),ri=null,zn=null,ro())}var Ba=new it,kb=new it(1,.42,.1),d0=new it(.42,.33,.24),zb=new it(.3,.3,.32),lr;function ro(){if(ri&&vt.scene.remove(ri.root),lr&&vt.scene.remove(lr),ri=va(Xe.car,!1,G?za[t1(G.net.me)]:null),vt.scene.add(ri.root),lr=new na(16742954,0,9,1.6),vt.scene.add(lr),vt.th.night){for(let i of[-1,1]){let e=new ta(16773324,i>0?95:42,190,i>0?.4:.7,.9,.5);e.position.set(i*.5,.15,1.9),e.target.position.set(i*(i>0?-.6:.8),i>0?-.9:-1.6,i>0?24:14),ri.root.add(e,e.target)}ri.hl.emissiveIntensity=4}Q=new xa($e,Yn[Xe.car]),Q.obst=vt.obst,yi()}var Fa,Oa,Jd,Zd,p0=0,m0=0;function yi(){Fa=[...Q.p],Oa=[...Q.p],Jd=[...Q.q],Zd=[...Q.q];for(let i of Q.wh)i.vc=i.c}var gi={},zi={st:0,gas:0,brk:0,hb:0,l:0,r:0},kh=0;addEventListener("keydown",i=>{if(i.target.tagName=="INPUT"||document.body.classList.contains("edit"))return;let e=ka.km;e[i.code]&&(gi[e[i.code]]=1,i.preventDefault()),!i.repeat&&(e[i.code]=="R"&&Je=="race"&&Qr(),e[i.code]=="C"&&jd(),(i.code=="Escape"||i.code=="KeyP")&&no(),i.code=="Backspace"&&!ai&&!G&&(Je=="race"||Je=="done"||Je=="count")&&Kn(),i.code=="Enter"&&(ao("#menu")?Kn():Je=="done"&&he("#res").classList.contains("vis")&&he("#again").click()))});addEventListener("keyup",i=>{ka.km[i.code]&&(gi[ka.km[i.code]]=0)});addEventListener("blur",()=>{for(let i in gi)gi[i]=0});{for(let i of["contextmenu","gesturestart","dblclick"])document.addEventListener(i,e=>e.preventDefault());document.addEventListener("touchmove",i=>{i.target.closest(".scroll")||i.preventDefault()},{passive:!1})}var i0={};function Gb(i){let e=Math.max(gi.l||0,zi.l)-Math.max(gi.r||0,zi.r),t=gi.u||0,n=gi.d||0,s=!!gi.h,r=!1;e+=zi.st,t=Math.max(t,zi.gas),n=Math.max(n,zi.brk),s=s||!!zi.hb,zi.st&&(r=!0);let o=[...navigator.getGamepads?.()||[]].find(c=>c&&c.connected);if(o){let c=o.axes[0]||0;Math.abs(c)>.09&&(e-=Math.sign(c)*Math.pow((Math.abs(c)-.09)/.91,1.3/Xe.sens),r=!0),t=Math.max(t,o.buttons[7]?.value||0),n=Math.max(n,o.buttons[6]?.value||0),s=s||o.buttons[0]?.pressed;let l=(h,u)=>{let f=o.buttons[h]?.pressed;f&&!i0[h]&&u(),i0[h]=f};l(3,()=>Je=="race"&&Qr()),l(4,jd),l(9,()=>G?no():ao("#menu")||Je=="done"?Kn():Je!="menu"&&no())}fr&&Xe.auto&&Je=="race"&&n<.1&&(t=1),e=qe(e,-1,1);let a=r?16:(e==0||e*kh<0?9:4.6)*Xe.sens;return kh+=qe(e-kh,-a*i,a*i),{steer:kh,thr:t,brk:n,hb:s,drift:Xe.drift}}var en=(()=>{let i=new URLSearchParams(location.hash.slice(1)),e=parseFloat(i.get("t"));return!i.get("e")||!(e>10&&e<2e3)?null:{e:i.get("e"),t:e,n:(i.get("n")||"Noen").slice(0,16)}})();function pn(i){for(let e of document.querySelectorAll(".scr"))e.classList.toggle("vis",e.id==i);document.body.dataset.mode=Je}function Kn(){if(Ct.start(),Yd<2&&fr&&Xe.st!="pil"&&(he("#hint").textContent=Xe.st=="hel"?"Dra hvor som helst for \xE5 styre":"Dra her for \xE5 styre",he("#hint").classList.add("vis")),window.speechSynthesis&&!Kn.v){Kn.v=1,speechSynthesis.getVoices();try{let i=new SpeechSynthesisUtterance(" ");i.volume=0,speechSynthesis.speak(i)}catch{}}vt.restore(),as.clear(),Q.reset($e.start-6),G&&a1(),Q.ev.length=0,yi(),At=null,Je="count",Me={t:0,g:0,sp:[],ni:0,rec:[],ct:3.6,last:4,resets:0,ghost:G?null:Un.get(Ua()+".gh",null),stuck:0},zn&&(vt.scene.remove(zn.root),zn=null),Me.ghost&&(zn=va(Me.ghost.c in Yn?Me.ghost.c:"rev",!0),vt.scene.add(zn.root),zn.root.visible=!1),he("#gateTot").textContent=$e.gates.length,he("#gate").textContent=0,he("#split").className="",oo(),pn(null)}function Qr(){Q.reset(Math.min($e.N-2,Math.max($e.start-6,Math.round(Me.maxS||Q.s)-4))),yi(),At=null,Me.resets++,Me.stuck=0,G&&(G.gh=2.5),as.last=[null,null,null,null]}function no(){if(G){Me&&Je!="menu"&&Je!="done"&&pn(ao("#pause")?null:"pause");return}Je=="race"||Je=="count"?(Me.prev=Je,Je="pause",pn("pause"),Ct.frame(Q,0,.1,!0)):Je=="pause"&&(Je=Me.prev,pn(null))}document.addEventListener("visibilitychange",()=>{document.hidden?(!G&&(Je=="race"||Je=="count")&&no(),Ct.x&&Ct.x.suspend()):Ct.x&&Ct.x.resume()});function xi(i,e){let t=he("#split");t.textContent=i,t.className="vis "+e,clearTimeout(xi.t),xi.t=setTimeout(()=>t.className="",2600)}var Vb=["","h\xE5rn\xE5l","to","tre","fire","fem","seks"];function g0(i){let e=he("#note");e.className="vis",he("#nTxt").textContent=i.jump?i.big?"STORT HOPP":"HOPP":(i.dir>0?"VENSTRE ":"H\xD8YRE ")+(i.g==1?"H\xC5RN\xC5L":i.g),he("#nSub").textContent=i.long?"LANG":"",he("#note").style.setProperty("--nc",i.jump?"#ff5a1f":["","#e5243b","#ff5a1f","#ff9d1f","#ffd21f","#a8d83a","#55c878"][i.g]);let t=he("#nIco").getContext("2d");if(t.clearRect(0,0,44,44),t.lineWidth=6,t.lineCap="round",t.lineJoin="round",t.strokeStyle="#10151f",t.beginPath(),i.jump)t.moveTo(5,34),t.quadraticCurveTo(20,30,26,14),t.moveTo(32,34),t.lineTo(40,34),t.moveTo(17,15),t.lineTo(26,13),t.lineTo(30,22);else{let n=[0,2.6,1.75,1.35,1,.65,.38][i.g],s=-i.dir,r=22-s*7,o=40,a=0;t.moveTo(r,o),o-=9,t.lineTo(r,o);for(let h=0;h<12;h++)a+=n/12,r+=Math.sin(a)*s*2.1,o-=Math.cos(a)*2.1,t.lineTo(r,o);let c=Math.sin(a)*s,l=-Math.cos(a);t.moveTo(r-c*7-l*7,o-l*7+c*7),t.lineTo(r+c*2,o+l*2),t.lineTo(r-c*7+l*7,o-l*7-c*7)}t.stroke()}function oo(){he("#note").className=""}function Hb(){if(G){u1();return}Je="done";let i=Me.t,e=Un.get(Ua()+".pb",null),t=!e||i<e.t;t&&(Un.set(Ua()+".pb",{t:i,sp:Me.sp,c:Xe.car}),Un.set(Ua()+".gh",{c:Xe.car,r:Me.rec}));let n=u0($e),s=n.findIndex(o=>i<=o[1]);he("#rMed").textContent=s<0?"I M\xC5L":n[s][0].toUpperCase(),he("#rMed").style.color=s<0?"#fff6e8":n[s][2],he("#rTime").textContent=on(i),he("#rName").textContent=cn.name+" \xB7 "+rs[Xe.car].name,he("#rPb").textContent=t?e?"Ny personlig rekord! "+(i-e.t).toFixed(3)+" s":"F\xF8rste tid satt. Sp\xF8kelsesbilen venter p\xE5 deg.":"Rekorden din: "+on(e.t)+" (+"+(i-e.t).toFixed(3)+")";let r=s<0?3:s-1;if(he("#rNext").textContent=r>=0?`Neste: ${n[r][0]} p\xE5 ${on(n[r][1])}`:"Du slo alle tidene v\xE5re.",en&&en.e==cn.id&&(he("#rNext").textContent=i<en.t?`Du slo ${en.n} med ${(en.t-i).toFixed(3)} s!`:`${en.n} leder med ${(i-en.t).toFixed(3)} s`),he("#again").textContent="KJ\xD8R IGJEN",he("#bShare").style.display="",ai){ai.t.push(i);let o=ai.t.reduce((c,l)=>c+l,0),a=ai.t.length;if(he("#bShare").style.display="none",he("#rName").textContent=`Etappe ${a} av ${bs.length} \xB7 ${cn.name}`,a<bs.length)he("#rNext").textContent="Samlet tid: "+on(o),he("#again").textContent="NESTE: "+kt[a].name.toUpperCase();else{let c=Un.get(to+".rally5",null),l=!c||o<c;l&&Un.set(to+".rally5",o),he("#rMed").textContent="RALLY FULLF\xD8RT",he("#rTime").textContent=on(o),he("#rPb").textContent=l?c?"Ny rekord for hele rallyet! "+(o-c).toFixed(3)+" s":"F\xF8rste samlede tid satt.":"Rekorden din: "+on(c),he("#rNext").textContent="Siste etappe: "+on(i),he("#again").textContent="FERDIG"}}e1(),he("#rMeds").innerHTML=n.slice().reverse().map(o=>`<i style="--c:${o[2]}" class="${i<=o[1]?"on":""}"><b></b>${o[0]}<span>${on(o[1]).slice(0,-2)}</span></i>`).join(""),Ct.gate(!0),t&&setTimeout(()=>Ct.tone(1568,.5,.14),260),setTimeout(()=>{Je=="done"&&pn("res")},1500),pn(null),oo()}async function Wb(){let i=Xe.name||prompt("Navnet ditt p\xE5 utfordringen?","")||"";i=i.replace(/[<>&"]/g,"").slice(0,16),Xe.name=i,Hi();let e=location.origin+location.pathname+"#"+new URLSearchParams({e:cn.id,t:Me.t.toFixed(3),n:i||"Noen"}),t=`Jeg kj\xF8rte ${cn.name} p\xE5 ${on(Me.t)} i Grusfeber. Sl\xE5r du den?`;try{if(navigator.share){await navigator.share({title:"Grusfeber",text:t,url:e});return}}catch(n){if(n.name=="AbortError")return}try{await navigator.clipboard.writeText(t+" "+e),he("#bShare").textContent="Lenken er kopiert"}catch{prompt("Kopier lenken:",e)}}var Na=0,Vh=0,Gi=0,Zn={steer:0,thr:0,brk:0,hb:!1},Ps=1/120;function x0(i){let e;Je=="menu"?(e=ah(Q,.86),hr+=i,(Q.s>$e.finish-40||M0()||Q.flip>2||Math.abs(Q.lat)>26||hr>6&&Q.speed<1.5)&&(Q.reset($e.start+20),yi(),hr=0,At=null)):Je=="count"?e={steer:0,thr:Math.max(gi.u||0,zi.gas),brk:1,hb:!0}:Je=="done"?(e=ah(Q,.5),Q.s>$e.finish+70&&(e.thr=0,e.brk=Q.vf>1?.8:0,e.hb=!0)):e=$n.has("bot")?ah(Q,+$n.get("bot")||1):Gb(i),Zn=e,Na+=i;let t=0;for(;Na>=Ps&&t<13;){if(Na-=Ps,t++,Fa=[...Q.p],Jd=[...Q.q],p0=Q.delta,Je=="count"){let n=[...Q.p];Q.step(Ps,{steer:0,thr:0,brk:1,hb:!0}),Q.p[0]=n[0],Q.p[2]=n[2],Q.v[0]=Q.v[2]=0,Q.w[1]=0,Q.rpm=qn(Q.rpm,e.thr>.3?6200:1300,6,Ps),Q.gear=1}else Q.step(Ps,e);G&&Me&&c1(),Oa=[...Q.p],Zd=[...Q.q],m0=Q.delta,Je=="race"&&!G&&(Me.t+=Ps);for(let n of Q.ev)Kd(n);Q.ev.length=0}t==13&&(Na=0)}function Kd(i){let e=Je=="menu",t=Array.isArray(i)?i[0]:i;if(t=="back"||t=="lift"&&Math.random()<.65)Vh=.13,e||Ct.back(),t=="lift"&&!e&&Ct.blow();else if(t=="lift"||t=="up")e||(Ct.blow(),t=="up"&&Ct.burst("bandpass",700,1,.12,.06));else if(t=="land"){Gi=Math.max(Gi,i[1]*.5),e||Ct.thud(qe(i[2]/7+i[1]*.3,.1,1));for(let n=0;n<14;n++){let s=Q.wh[n%4];Jn.emit(s.cx||Q.p[0],(s.cy||Q.p[1]-.5)+.1,s.cz||Q.p[2],Q.v[0]*.3+Ft(3),1+Ft(1),Q.v[2]*.3+Ft(3),.7,2.4,.9,vt.th.dustA,Ba)}}else if(t=="hit")Gi=Math.max(Gi,i[1]*.6),e||Ct.thud(i[1]);else if(t=="crash"){Gi=Math.max(Gi,.25+i[1]),e||Ct.crash(qe(i[1]*1.3+.1,0,1));for(let n=0;n<8;n++)Jn.emit(Q.p[0]+Q.R[6]*1.8,Q.p[1],Q.p[2]+Q.R[8]*1.8,Ft(5),2+Ft(2),Ft(5),.12,0,.8,1,d0,0,1,12);navigator.vibrate&&!e&&navigator.vibrate(40)}else if(t=="soft"){vt.hit(i[1],Q.v),e||Ct.thud(.3);let n=i[1];if(n.kind=="ball")for(let s=0;s<12;s++)Jn.emit(n.x,n.y+.6,n.z,Q.v[0]*.4+Ft(5),2+Ft(2),Q.v[2]*.4+Ft(5),.16,0,1,1,new it(14269034),0,1,9)}}var Ft=i=>(Math.random()-.5)*2*i,Xd=0;function _0(i){let e=Q.speed;Xd+=i;let t=Xd>1/70;t&&(Xd=0);for(let c=0;c<4;c++){let l=Q.wh[c],h=cn.theme=="vinter";if(l.on&&e>2){let u=qe(l.slip*1.1+.12*Mt(e,8,30),0,1);as.add(c,l.cx,l.cy+.035,l.cz,l.road?qe(.16+l.slip*.7,0,.75)*(h?.6:1):.22),t&&(c>1||l.slip>.3)&&Math.random()<u+.55*Mt(e,6,20)&&Jn.emit(l.cx-Q.R[6]*.3,l.cy+.12,l.cz-Q.R[8]*.3,Q.v[0]*.18+Ft(.9),.5+Math.random()*1.1,Q.v[2]*.18+Ft(.9),.35,1.7+u*2.2,.7+Math.random()*.8,vt.th.dustA*(.42+u*.75)*(Je=="menu"?.4:1),Ba),t&&l.slip>.25&&Math.random()<l.slip*.8&&Jn.emit(l.cx,l.cy+.08,l.cz,-Q.R[6]*(2+Math.random()*5)*.6+Q.v[0]*.45+Ft(1.6),1.6+Math.random()*2.6,-Q.R[8]*(2+Math.random()*5)*.6+Q.v[2]*.45+Ft(1.6),.055,0,.6,1,h?Ba:d0,0,1,10)}else as.add(c,0,0,0,0)}let n=Q.R,s=ri.exhaust,r=Q.p[0]+n[0]*s.x+n[3]*s.y+n[6]*s.z,o=Q.p[1]+n[1]*s.x+n[4]*s.y+n[7]*s.z,a=Q.p[2]+n[2]*s.x+n[5]*s.y+n[8]*s.z;if(Vh>0){Vh-=i;for(let c=0;c<3;c++)Jn.emit(r,o,a,Q.v[0]-n[6]*(3+Math.random()*5)+Ft(.4),Q.v[1]+Ft(.4),Q.v[2]-n[8]*(3+Math.random()*5)+Ft(.4),.2+Math.random()*.14,-.6,.09+Math.random()*.06,1,kb,5+Math.random()*4);if(lr.position.set(r-n[6]*.5,o+.15,a-n[8]*.5),lr.intensity=vt.th.night?42:26,Vh<=0)for(let c=0;c<2;c++)Jn.emit(r,o,a,Q.v[0]*.5,.6,Q.v[2]*.5,.2,1.4,.5,.25,zb)}else lr.intensity=0;Jn.update(i)}var At=null,Xb=[[6.2,2.05,1.05,0],[8.2,3,1.2,0],[0,0,0,1]];function jd(){Xe.cam=(Xe.cam+1)%3,At=null,Hi()}var cr=new Jt,v0=new Jt,$d=new B,Zr=new B;function qb(i,e,t){let n=Ut.aspect<1,s=new B(0,0,1).applyQuaternion(t),r=Q.speed,o=s.x,a=s.z;if(r>5){let u=Math.hypot(Q.v[0],Q.v[2])||1,f=.5*Mt(r,5,14)*(Q.vf>0?1:0);o=Yt(o,Q.v[0]/u,f),a=Yt(a,Q.v[2]/u,f)}let c=Math.atan2(o,a);if(Je=="menu"){let u=performance.now()/1e3*.16;At=null;let f=5.6+(n?1.3:0),d=e.x+Math.sin(c+2.6+Math.sin(u)*1.1)*f,p=e.z+Math.cos(c+2.6+Math.sin(u)*1.1)*f,_=Math.max(fn($e,d,p)+.55,e.y+.75+Math.sin(u*1.7)*.35);dn.x=dn.i?qn(dn.x,d,7,i):d,dn.y=dn.i?qn(dn.y,_,5,i):_,dn.z=dn.i?qn(dn.z,p,7,i):p,dn.i=1;let m=dn.x-e.x,x=dn.z-e.z,y=Math.hypot(m,x);y>f*1.25&&(dn.x=e.x+m/y*f*1.25,dn.z=e.z+x/y*f*1.25),Ut.position.set(dn.x,dn.y,dn.z),Zr.set(e.x,e.y+(n?-.35:.15),e.z),Ut.up.set(0,1,0),Ut.lookAt(Zr),Ut.fov=n?62:44,n||Ut.setViewOffset(1e3,1e3,innerHeight<=520?190:-150,0,1e3,1e3),Ut.updateProjectionMatrix();return}dn.i=0,Ut.view&&Ut.clearViewOffset();let l=Xb[Xe.cam];if(l[3])$d.set(0,.78,.2).applyQuaternion(t).add(e),Ut.position.copy($d),Zr.set(0,.35,12).applyQuaternion(t).add(e),Ut.up.set(0,1,0).lerp(new B(0,1,0).applyQuaternion(t),.6).normalize(),Ut.lookAt(Zr),Ut.fov=(n?80:66)+Mt(r,10,50)*10;else{let u=Math.asin(qe(s.y,-.6,.6));At||(At={yaw:c,y:e.y,pit:u,d:l[0]+(n?2.5:0),roll:0,fv:0});let f=c-At.yaw;f=Math.atan2(Math.sin(f),Math.cos(f)),At.yaw+=f*(1-Math.exp(-6.2*i)),At.y=qn(At.y,e.y,Q.air>.05?7:15,i),At.pit=qn(At.pit,u,3.2,i);let d=Zn.thr-Zn.brk*1.3,p=l[0]+(n?2.5:0);At.d=qn(At.d,p+d*.32+Mt(r,8,48)*.5,2.6,i),At.roll=qn(At.roll,qe(f*.35,-.05,.05),4,i);let _=At.d,m=l[1]+(n?.75:0)-Math.sin(At.pit)*_*.75,x=e.x-Math.sin(At.yaw)*_,y=e.z-Math.cos(At.yaw)*_,w=At.y+m;w=Math.max(w,fn($e,x,y)+.75),Ut.position.set(x,w,y),Zr.set(e.x+Math.sin(At.yaw)*4,At.y+l[2]-(n?.55:0)+Math.sin(At.pit)*4,e.z+Math.cos(At.yaw)*4),Ut.up.set(Math.cos(At.yaw)*At.roll,1,-Math.sin(At.yaw)*At.roll).normalize(),Ut.lookAt(Zr),Ut.fov=(n?66:56)+Mt(r,8,50)*(n?17:19)}Gi=Math.max(0,Gi-i*2.2);let h=Gi*Gi*.16+Mt(r,15,50)*.006*(Q.air?0:1);Ut.rotateX(Ft(h)),Ut.rotateY(Ft(h)),Ut.rotateZ(Ft(h*.7)),Ut.updateProjectionMatrix()}var dn={x:0,y:0,z:0},Kr=he("#rpm").getContext("2d"),wt=he("#map").getContext("2d"),s0=0;function Yb(){if(s0++,he("#time").textContent=on(Me?Me.t:0),s0%2)return;let i=Math.round(Math.abs(Q.vf||0)*3.6);he("#spd").textContent=i;let e=he("#gear"),t=Q.shift>0;e.textContent=t?"N":Q.vf<-1?"R":Q.gear,e.style.color=t?"#ffd21f":"#fff6e8",he("#hb").classList.toggle("on",!!Zn.hb),he("#dist").textContent=(Math.max(0,$e.finish-Q.s)/1e3).toFixed(2);let n=qe(-Zn.steer,-1,1),s=he("#iS").style;s.left=(n<0?50+n*50:50)+"%",s.width=Math.max(3,Math.abs(n)*50)+"%",he("#iT").style.width=Zn.thr*100+"%",he("#iB").style.width=Zn.brk*100+"%",Kr.clearRect(0,0,110,84);let r=qe((Q.rpm-800)/6800,0,1),o=13,a=Math.PI*.93,c=Math.PI*2.07;for(let m=0;m<o;m++){let x=m/o,y=a+(c-a)*x+.02,w=a+(c-a)*(m+1)/o-.02;Kr.beginPath(),Kr.arc(55,56,44,y,w),Kr.lineWidth=10;let M=x<r;Kr.strokeStyle=M?x>.84?"#ff2f45":r>.9?"#ffe04a":"#ff7a1f":x>.84?"rgba(160,30,45,.55)":"rgba(16,21,31,.5)",Kr.stroke()}wt.clearRect(0,0,104,62);let l=Math.round(Q.s),h=.27,u=$e.TH[Math.min($e.N-1,l)],f=Math.cos(u),d=Math.sin(u),p=m=>{let x=$e.X[m]-Q.p[0],y=$e.Z[m]-Q.p[2];return[52-(x*f-y*d)*h,52-(x*d+y*f)*h]};wt.lineJoin=wt.lineCap="round";for(let[m,x]of[[7,"rgba(16,21,31,.45)"],[4.2,"#fff6e8"]]){wt.beginPath();for(let y=Math.max(0,l-24);y<Math.min($e.N,l+215);y+=4){let w=p(y);wt.lineTo(w[0],w[1])}wt.lineWidth=m,wt.strokeStyle=x,wt.stroke()}for(let m of $e.gates)if(m>l&&m<l+215){let x=p(m);wt.fillStyle="#ff5a1f",wt.beginPath(),wt.arc(x[0],x[1],3.4,0,7),wt.fill()}if(G)for(let m of G.R.values()){let x=m.p[0]-Q.p[0],y=m.p[2]-Q.p[2];wt.fillStyle=qh(m.col),wt.strokeStyle="#10151f",wt.lineWidth=1.2,wt.beginPath(),wt.arc(52-(x*f-y*d)*h,52-(x*d+y*f)*h,3.6,0,7),wt.fill(),wt.stroke()}let _=Math.atan2(Q.R[6],Q.R[8])-u;wt.save(),wt.translate(52,52),wt.rotate(-_),wt.fillStyle="#ff5a1f",wt.strokeStyle="#10151f",wt.lineWidth=1.4,wt.beginPath(),wt.moveTo(0,-8),wt.lineTo(5.5,6),wt.lineTo(0,3),wt.lineTo(-5.5,6),wt.closePath(),wt.fill(),wt.stroke(),wt.restore()}function y0(i){if(G&&Me&&l1(i),Je=="count"){if(Me.wait)return;G?Me.ct=.6-Yh():Me.ct-=i;let a=Math.ceil(Me.ct-.6);if(a!=Me.last){Me.last=a;let c=he("#cnt");a>0&&a<=3?(c.textContent=a,Ct.beep(!1),c.className="",c.offsetWidth,c.className="pop"):a<=0&&(c.textContent="KJ\xD8R!",c.className="",c.offsetWidth,c.className="pop go",Ct.beep(!0),Je="race",ao("#pause")?document.body.dataset.mode=Je:pn(null))}return}if(Je!="race")return;let e=Q.s;fr&&Yd<2&&(Math.abs(zi.st)>.2&&(Wd+=i),(Wd>1.2||Me.t>9)&&(he("#hint").classList.remove("vis"),Me.hd||(Me.hd=1,Wd>1.2&&(Yd=2,Un.set("hint",2))))),Me.maxS=Math.max(Me.maxS||0,Math.abs(Q.lat)<Q.halfW+4?e:0);let t=Me.pb===void 0?Me.pb=Un.get(Ua()+".pb",null):Me.pb;for(;Me.g<$e.gates.length&&e>=$e.gates[Me.g];){Me.sp.push(Me.t);let a=Me.g++;if(he("#gate").textContent=Me.g,Me.g==$e.gates.length){Hb();return}let c=!G&&t&&t.sp[a];if(en&&!G&&en.e==cn.id&&!c&&(c=en.t*($e.gates[a]-$e.start)/$e.length),c){let l=Me.t-c;xi((l<0?"\u2212":"+")+Math.abs(l).toFixed(2),l<0?"good":"bad"),Ct.gate(l<0)}else xi("PORT "+Me.g+"  "+on(Me.t).slice(0,-1),"neu"),Ct.gate(!0)}let n=$e.notes,s=26+Q.speed*2.1;for(;Me.ni<n.length&&n[Me.ni].s<e+s;){let a=n[Me.ni++];a.e<e||a.g!=6&&(Me.cur=a,g0(a),Ct.say(a.jump?a.big?"stort hopp":"hopp":(a.dir>0?"venstre ":"h\xF8yre ")+Vb[a.g]+(a.long?", lang":"")))}Me.cur&&e>Me.cur.e-6&&(Me.cur=null,oo()),Math.floor(Me.t*10)>=Me.rec.length/7&&Me.rec.length<7*3e3&&Me.rec.push(...Q.p.map(a=>+a.toFixed(2)),...Q.q.map(a=>+a.toFixed(3))),M0()&&(Zb(),Qr(),xi("PLASK!","bad")),(Math.abs(Q.lat)>30||Q.flip>1.4)&&(Qr(),xi("TILBAKE P\xC5 VEIEN","bad")),Me.stuck=Zn.thr>.5&&Q.speed<1.2?Me.stuck+i:Math.max(0,Me.stuck-i*2),Me.stuck>2.4&&(Qr(),xi("TILBAKE P\xC5 VEIEN","bad"));let o=Q.vf>4&&Q.R[6]*Math.sin($e.TH[Q.idx])+Q.R[8]*Math.cos($e.TH[Q.idx])<-.3;he("#wrong").classList.toggle("vis",o)}function $b(i){if(!zn||!Me||!Me.ghost)return;let e=Me.ghost.r,t=Me.t*10,n=Math.floor(t),s=Je=="race"&&(n+1)*7<e.length-6;if(zn.root.visible=s,!s)return;let r=t-n,o=n*7,a=o+7,c=[0,1,2].map(h=>Yt(e[o+h],e[a+h],r));cr.set(e[o+3],e[o+4],e[o+5],e[o+6]).slerp(v0.set(e[a+3],e[a+4],e[a+5],e[a+6]),r);let l=Math.hypot(c[0]-Q.p[0],c[2]-Q.p[2]);zn.root.visible=l>2.6,zn.pose(c,[cr.x,cr.y,cr.z,cr.w],null,0)}var M0=()=>$e.water!=null&&Q.p[1]<$e.water+.1,Jb=new it(.9,.95,1);function Zb(){for(let i=0;i<40;i++)Jn.emit(Q.p[0]+Ft(1.5),$e.water+.1,Q.p[2]+Ft(1.5),Q.v[0]*.25+Ft(4),4+Math.random()*5,Q.v[2]*.25+Ft(4),.3,1.2,1.1,.8,Jb,0,0,11);Ct.burst("lowpass",1400,.7,.7,.6,300)}var ao=i=>he(i).classList.contains("vis"),S0="menu",Qd=i=>{S0=i,ka.open()},ka=Ug({opt:Xe,save:Hi,touch:fr,K:gi,tch:zi,show:i=>pn(i),back:()=>pn(S0)}),oi=new Fh(Un,(location.hostname=="hei-netizen.github.io"||$n.has("liste"))&&!$n.has("bot"),$n.get("liste")||void 0),ur=0,Kb={},jb=()=>kt.map(i=>[i.id,Un.get(to+"."+i.id+".pb",null)]).filter(i=>i[1]),b0=i=>Kb[i.id]??=(i===cn?$e:Df(i)).est;function Xh(){return oi.send(ar(Xe.name),jb())}function T0(i){he("#nIn").value=ar(Xe.name),he("#nOk").onclick=()=>{let e=ar(he("#nIn").value);if(!e){he("#nIn").focus();return}he("#nIn").blur(),Xe.name=e,Xe.navnOk=!0,Hi(),Xh().then(io),i()},pn("navn")}function ep(){ur=Xe.stage,io(),pn("topp"),oi.hent().then(Xh).then(io)}function io(){if(!ao("#topp"))return;let i=kt[ur],e=oi.top(i.id,b0(i)*.8),t=e.findIndex(r=>r.d==oi.id);he("#tSt").textContent=i.name,he("#tHvem").textContent="Du kj\xF8rer som "+Xe.name;let n=he("#tL");n.textContent="";let s=(r,o)=>{let a=document.createElement("div"),c=document.createElement("u"),l=document.createElement("span"),h=document.createElement("i");if(c.textContent=o+1,l.textContent=r.n+(r.d==oi.id?" (deg)":""),r.c in Yn){let u=document.createElement("small");u.textContent=rs[r.c].name,l.append(u)}h.textContent=on(r.t),a.classList.toggle("meg",r.d==oi.id),a.append(c,l,h),n.append(a)};if(e.slice(0,10).forEach(s),t>9&&s(e[t],t),!e.length){let r=document.createElement("p");r.textContent=oi.ok===!1?"F\xE5r ikke hentet topplisten n\xE5.":"Ingen tider enn\xE5. Bli den f\xF8rste!",n.append(r)}}function Qb(){let i=kt.indexOf(cn);Wi(),ep(),ur=Math.max(0,i),io()}function e1(){let i=he("#rTopp");i.textContent="";let e=cn;Xh().then(()=>oi.hent()).then(t=>{if(!t||e!==cn||Je!="done")return;let n=oi.top(e.id,b0(e)*.8),s=n.findIndex(r=>r.d==oi.id);s>=0&&(i.textContent=s?`Du er nr. ${s+1} p\xE5 topplisten. ${n[0].n} leder med ${on(n[0].t)}`:"Du leder topplisten!")})}var za=[14692382,3112416,15907084,3519082,11554774,16052196],qh=i=>"#"+i.toString(16).padStart(6,"0"),G=null;function t1(i){let e=G.pl.find(t=>t.id===i);return e?e.sl:0}var Yh=()=>(performance.now()-G.t0)/1e3,_i=i=>{he("#mpMsg").textContent=i||""};function eo(){_i(""),he("#mpIn").value=Xe.name,he("#mpCode").value="",he("#mpA").style.display="",he("#mpB").style.display="none",pn("mp")}function w0(){return Xe.name=ar(he("#mpIn").value)||Xe.name||"F\xF8rer "+Math.floor(10+Math.random()*89),he("#mpIn").value=Xe.name,Hi(),Xe.name}function E0(){Ct.start(),G={pl:[],R:new Map,n:0,rdy:new Set,grid:[],gh:0,fin:new Map,hit:new Map,t0:0,tx:0}}function Ga(i){for(let e of["#mpHost","#mpJoin"])he(e).disabled=i;he("#mpAvbryt").style.display=i?"":"none"}function n1(){if(G)return;let i=w0();E0(),Ga(!0),_i("Lager rom \u2026"),G.stage=Xe.stage,G.pl=[{id:0,n:i,c:Xe.car,sl:0}],G.net=new Da({open(){G&&(Ga(!1),_i(""),np())},trouble(e){G&&!G.open&&_i("F\xE5r ikke kontakt med romtjenesten. Pr\xF8ver igjen \u2026")},msg:i1,left(e){if(!G)return;let t=G.pl.find(n=>n.id==e);t&&(G.pl=G.pl.filter(n=>n.id!=e),Me&&xi(t.n+" forlot l\xF8pet","neu"),so(),Wh(),Zh())}}),G.net.host(Od())}function A0(i){if(G)return;if(i=String(i).toUpperCase().replace(/[^A-Z]/g,"").slice(0,4),eo(),he("#mpCode").value=i,i.length<4){_i("Koden har fire bokstaver.");return}let e=w0();E0(),Ga(!0),_i("Kobler til rom "+i+" \u2026"),G.net=new Da({open(){G.net.send({k:"hi",n:e,c:Xe.car})},wait(){_i("Venter p\xE5 verten. Verten m\xE5 ha spillet \xE5pent p\xE5 skjermen.")},fail(){Is(),eo(),_i("Fant ikke rommet. Sjekk koden, og at verten har spillet \xE5pent.")},lost(){Is(),eo(),_i("Mistet kontakten med verten.")},msg:s1}),G.net.join(i)}function Is(){let i=G;i&&(clearTimeout(i.to),tp(),G=null,Je="menu",i.net.close(),Ga(!1),Me=null,location.hash.includes("rom=")&&history.replaceState(null,"",location.pathname+location.search),he("#tags").textContent="",document.body.classList.remove("mp"),he("#split").className="",ro(),Wi())}function tp(){for(let i of G.R.values())vt.scene.remove(i.model.root),i.model.root.traverse(e=>{e.geometry&&e.geometry.dispose()}),i.tag.remove();G.R.clear()}function so(){!G||!G.net.isHost||(G.net.send({k:"lob",pl:G.pl,st:kt[G.stage].id,on:!!Me}),Jh())}function r0(i){return Array.isArray(i)?i.slice(0,Fd).filter(e=>e&&Number.isInteger(e.id)).map(e=>({id:e.id,n:ar(e.n)||"F\xF8rer",c:e.c in Yn?e.c:"rev",sl:qe(e.sl|0,0,5)})):[]}function o0(i){let e=kt.findIndex(t=>t.id===i);if(e<0&&/^dag\d{8}$/.test(i)){let t=i.slice(3);e=bs.length,kt[e]=th(new Date(+t.slice(0,4),+t.slice(4,6)-1,+t.slice(6)))}return Math.max(0,e)}function i1(i){if(!G)return;let e=i.f;if(i.k=="hi"){if(G.pl.some(s=>s.id==e))return;let t=new Set(G.pl.map(s=>s.sl)),n=0;for(;t.has(n);)n++;G.pl.push({id:e,n:ar(i.n)||"F\xF8rer",c:i.c in Yn?i.c:"rev",sl:Math.min(n,5)}),so(),Ct.gate(!0)}else if(i.k=="car"){let t=G.pl.find(n=>n.id==e);t&&i.c in Yn&&(t.c=i.c,so())}else i.k=="rdy"?i.n===G.n&&(G.rdy.add(e),Wh()):C0(i)}function s1(i){if(G)if(i.k=="full")Is(),eo(),_i("Rommet er fullt.");else if(i.k=="lob"){let e=!G.pl.length;G.pl=r0(i.pl),G.on=!!i.on,G.stage=o0(String(i.st)),e&&Ga(!1),Me?Zh():e||!ao("#mp")?np():Jh()}else i.k=="go"?(G.pl=r0(i.pl),G.stage=o0(String(i.st)),G.n=i.n,L0(()=>G.net.send({k:"rdy",n:G.n}))):i.k=="ct"&&i.n===G.n&&Me?D0(qe(+i.in||0,0,8e3)):i.k=="lobby"?F0():C0(i)}function C0(i){if(!Me)return;let e=G.R.get(i.f);if(e){if(i.k=="s")i.n===G.n&&e.packet(i);else if(i.k=="fin"){let t=+i.t;i.n===G.n&&t>10&&t<3e3&&!G.fin.has(i.f)&&(G.fin.set(i.f,t),e.fin=t,xi(e.name+" er i m\xE5l","neu"),Zh())}else if(i.k=="h"){let t=i.d;if(Je!="race"||G.gh>0||!Array.isArray(t)||t.length!=3||!t.every(Number.isFinite))return;let n=performance.now();if(n-(G.hit.get(i.f)||-1e9)<320)return;G.hit.set(i.f,n);let s=Math.hypot(t[0],t[1]),r=s>16?16/s:1;Q.v[0]+=t[0]*r,Q.v[2]+=t[1]*r,Q.v[1]+=Math.min(1.2,s*.12),Q.w[1]+=qe(t[2],-3.5,3.5),e.soft=.18,Kd(["crash",Math.min(1,s/6)])}}}function np(){if(!G)return;G.open=!0,document.body.classList.add("mp"),Je="menu",Me&&(Me=null,tp(),he("#tags").textContent=""),he("#mpA").style.display="none",he("#mpB").style.display="",_i("");let i=()=>{G&&(Je="menu",ro(),Q.reset($e.start+20),yi(),hr=0,vt.restore(),as.clear(),oo(),he("#wrong").classList.remove("vis"),he("#hint").classList.remove("vis"),he("#split").className="",pn("mp"),Jh())};$h(G.stage,i)}function $h(i,e){cn===kt[i]?e():vi?setTimeout(()=>G&&$h(i,e),120):Ha(i,e)}function Jh(){if(!G||!G.open)return;let i=G.net.isHost,e=kt[G.stage];he("#lCode").textContent=G.net.code,he("#lSt").textContent=e.name,he("#lSu").textContent=e.sub,he("#lCar").textContent=rs[Xe.car].name,he("#lCi").textContent=rs[Xe.car].info;for(let s of["#lsL","#lsR"])he(s).style.visibility=i?"":"hidden";let t=he("#lPl");t.textContent="";for(let s of G.pl){let r=document.createElement("div"),o=document.createElement("b"),a=document.createElement("span"),c=document.createElement("i");o.style.background=qh(za[s.sl]),a.textContent=s.n+(s.id===G.net.me?" (deg)":s.id===0?" (vert)":""),c.textContent=rs[s.c].name,r.append(o,a,c),t.append(r)}let n=he("#lGo");n.disabled=!i||G.pl.length<2,n.textContent=i?G.pl.length<2?"VENTER P\xC5 SPILLERE":"START L\xD8PET":G.on?"L\xD8PET ER I GANG":"VENTER P\xC5 VERTEN",!Me&&Je=="menu"&&cn!==e&&$h(G.stage,()=>{!G||Me||(Q.reset($e.start+20),yi(),hr=0,pn("mp"))})}function R0(i){!G.net.isHost||vi||(G.stage=(G.stage+i+kt.length)%kt.length,so())}function P0(i){let e=Object.keys(Yn);Xe.car=e[(e.indexOf(Xe.car)+i+e.length)%e.length],Hi();let t=Q.s;ro(),Q.reset(Math.round(qe(t,$e.start,$e.finish-60))),yi(),as.last=[null,null,null,null],G.net.isHost?(G.pl[0].c=Xe.car,so()):(G.net.send({k:"car",c:Xe.car}),Jh())}async function r1(){let i=location.origin+location.pathname+"#rom="+G.net.code,e="Bli med og kj\xF8r mot meg i Grusfeber! Romkode "+G.net.code;try{if(navigator.share){await navigator.share({title:"Grusfeber",text:e,url:i});return}}catch(t){if(t.name=="AbortError")return}try{await navigator.clipboard.writeText(i),he("#lDel").textContent="Lenken er kopiert",setTimeout(()=>he("#lDel").textContent="Inviter",2e3)}catch{prompt("Kopier lenken:",i)}}function I0(){if(!G||!G.net.isHost||G.pl.length<2||vi)return;G.n++,G.rdy=new Set,G.net.send({k:"go",n:G.n,st:kt[G.stage].id,pl:G.pl});let i=G.n;clearTimeout(G.to),G.to=setTimeout(()=>G&&G.n==i&&Wh(!0),12e3),L0(()=>{G.rdy.add(0),Wh()})}function L0(i){let e=G.n,t=()=>{if(!(!G||G.n!==e)){tp(),G.fin=new Map,G.hit=new Map,G.gh=0,G.t0=1e15,G.done=!1,he("#tags").textContent="",ro(),Kn(),Me.wait=!0;for(let n of G.pl){if(n.id===G.net.me)continue;let s=new Bh(n.id,n.n,n.c,za[n.sl]);s.tag=document.createElement("div"),s.tag.textContent=n.n,s.tag.style.borderColor=qh(za[n.sl]),he("#tags").append(s.tag),vt.scene.add(s.model.root),G.R.set(n.id,s);let r=o1(n.id);s.p=r.p,s.q=r.q,s.n={t:-99,p:[...r.p],q:[...r.q],v:[0,0,0],w:0},s.age=0,s.gh=!0}xi("Venter p\xE5 de andre \u2026","neu"),clearTimeout(xi.t),i()}};$h(G.stage,t)}function Wh(i){if(!G||!G.net.isHost||!Me||!Me.wait||!G.rdy.has(0)||!i&&G.pl.some(t=>!G.rdy.has(t.id)))return;clearTimeout(G.to);let e=3400;for(let t of G.pl)t.id&&G.net.to(t.id,{k:"ct",n:G.n,in:e-Math.min(400,(G.net.rtt.get(t.id)||60)/2)});D0(e)}function D0(i){!Me||!Me.wait||(Me.wait=!1,G.t0=performance.now()+i,he("#split").className="")}function o1(i){let e=Math.max(0,G.pl.findIndex(n=>n.id===i)),t=new xa($e,Yn[G.pl[e]?.c||"rev"]);return N0(t,e),{p:[...t.p],q:[...t.q]}}function N0(i,e){let t=$e.start-6-(e>>1)*7-(e&1)*2;i.reset(t);let n=(e&1?-1:1)*1.55,s=$e.TH[t];i.p[0]+=Math.cos(s)*n,i.p[2]-=Math.sin(s)*n,i.p[1]=fn($e,i.p[0],i.p[2])+nr+.03}function a1(){N0(Q,Math.max(0,G.pl.findIndex(i=>i.id===G.net.me)))}function c1(){let i=Yh();for(let e of G.R.values()){if(e.step(Ps,i),Je!="race"||G.gh>0||!e.solid)continue;let t=performance.now(),n=Q.bump(e,t-(G.hit.get(e.id)||-1e9)<120);if(!n)continue;let s=Math.hypot(...n.dv);e.soft=.18,n.a>.07&&(G.hit.set(e.id,t),Kd(["crash",n.a]),s>.5&&G.net.send({k:"h",to:e.id,n:G.n,d:[n.dv[0],n.dv[1],n.dw],f:G.net.me}))}}function l1(i){let e=Yh();if(Je=="race"&&(Me.t=Math.max(0,e)),Je=="count")for(let s of G.R.values())s.step(i,-99);if(G.gh>0&&(G.gh-=i,G.gh<=0))for(let s of G.R.values())s.solid&&Math.hypot(s.p[0]-Q.p[0],s.p[2]-Q.p[2])<4.4&&(G.gh=.2);if(G.tx+=i,G.tx>.048&&!Me.wait){G.tx=0;let s=(r,o)=>r.map(a=>+a.toFixed(o));G.net.send({k:"s",n:G.n,f:G.net.me,t:+e.toFixed(3),p:s(Q.p,2),q:s(Q.q,4),v:s(Q.v,2),w:+Q.w[1].toFixed(2),d:+Q.delta.toFixed(2),b:Zn.brk>.05?1:0,s:+Q.s.toFixed(1),g:G.gh>0||Je!="race"?1:0})}let t=U0(),n=t.findIndex(s=>s.id===G.net.me);he("#plc").innerHTML=n+1+"<small>/"+t.length+"</small>"}function U0(){return G.pl.filter(i=>i.id===G.net.me||G.R.has(i.id)).map(i=>({...i,t:G.fin.get(i.id),s:i.id===G.net.me?Q.s:G.R.get(i.id).s})).sort((i,e)=>(i.t??1e9)-(e.t??1e9)||e.s-i.s)}var Cs=new B;function h1(i){for(let e of G.R.values()){e.draw();let t=e.tag.style;Cs.set(e.p[0],e.p[1]+1.55,e.p[2]);let n=Cs.distanceTo(Ut.position);Cs.project(Ut);let s=e.model.root.visible&&Cs.z<1&&Math.abs(Cs.x)<1.1&&Math.abs(Cs.y)<1.1&&n<160;t.display=s?"":"none",s&&(t.transform=`translate(${(Cs.x*.5+.5)*innerWidth}px,${(.5-Cs.y*.5)*innerHeight}px) translate(-50%,-100%) scale(${qe(14/n,.6,1).toFixed(2)})`),Math.hypot(e.v[0],e.v[2])>6&&e.age<1&&n<90&&Math.random()<.45&&Jn.emit(e.p[0]-e.R[6]*1.6+Ft(.7),e.p[1]-.4,e.p[2]-e.R[8]*1.6+Ft(.7),e.v[0]*.18+Ft(.9),.6+Math.random(),e.v[2]*.18+Ft(.9),.4,2.4,1,vt.th.dustA*.7,Ba)}}function u1(){let i=Yh();Je="done",G.fin.set(G.net.me,i),G.net.send({k:"fin",n:G.n,t:+i.toFixed(3),f:G.net.me}),Ct.gate(!0),pn(null),oo(),he("#wrong").classList.remove("vis"),setTimeout(()=>{G&&Me&&Je=="done"&&(G.done=!0,Zh(),pn("mres"))},1300)}function Zh(){if(!G||!Me||!G.done)return;let i=U0(),e=i.findIndex(r=>r.id===G.net.me),t=i.every(r=>r.t!=null);he("#mPl").textContent=e==0?"DU VANT!":e+1+". PLASS";let n=he("#mList");n.textContent="",i.forEach((r,o)=>{let a=document.createElement("div"),c=document.createElement("b"),l=document.createElement("span"),h=document.createElement("i");c.style.background=qh(za[r.sl]),l.textContent=o+1+". "+r.n,h.textContent=r.t!=null?o&&i[0].t!=null?"+"+(r.t-i[0].t).toFixed(2):on(r.t):"kj\xF8rer \u2026",a.append(c,l,h),n.append(a)});let s=G.net.isHost;he("#mIgjen").style.display=s?"":"none",he("#mIgjen").textContent=t?"OMKAMP":"OMKAMP N\xC5",he("#mLobby").style.display=s?"":"none",he("#mVent").textContent=s?"":"Verten starter neste l\xF8p"}function F0(){G&&(clearTimeout(G.to),G.net.isHost&&G.net.send({k:"lobby"}),Me=Me||{},np(),G.net.isHost&&so())}var qd=0,Rs=16,zh=0,a0=99,c0=!1;function O0(i){requestAnimationFrame(O0);let e=Math.min(.1,(i-qd)/1e3||.016),t=i-qd;if(qd=i,!vt||Je=="load")return;if(!document.hidden&&t<200&&(Rs=Yt(Rs,t,.04),++zh>75&&!$n.has("fast")&&(Rs>20.5&&si>.5&&!c0?(si==1&&(a0=Rs),si=Math.max(.5,si*.87),si<.7&&Rs>a0*.93&&Rs<36&&(si=1,c0=!0),Hh(),zh=0):Rs<17.2&&si<1&&zh>420&&(si=Math.min(1,si*1.07),Hh(),zh=200))),Je!="pause"){x0(e),y0(e),_0(e);for(let o of Q.wh)o.vc=qn(o.vc??o.c,o.c,28,e)}let n=Je=="pause"?1:Na/Ps,s=$d.clone().set(Yt(Fa[0],Oa[0],n),Yt(Fa[1],Oa[1],n),Yt(Fa[2],Oa[2],n));cr.set(...Jd).slerp(v0.set(...Zd),n);let r=cr.clone();ri.pose([s.x,s.y,s.z],[r.x,r.y,r.z,r.w],Q.wh,Yt(p0,m0,n)),ri.root.visible=!(Xe.cam==2&&Je!="menu"),ri.red.emissiveIntensity=qn(ri.red.emissiveIntensity,Zn.brk>.05||Zn.hb?4.2:vt.th.night?1.1:.5,22,e),Je!="pause"&&qb(e,s,r),$b(),G&&Me&&h1(s),vt.camY=Ut.position.y,vt.light(s.x,s.y,s.z,Math.sin($e.TH[Q.idx]),Math.cos($e.TH[Q.idx])),vt.update(Je=="pause"?0:e,s.x,s.z,Q),Ct.frame(Q,Zn.thr,e,Je=="menu"||Je=="pause"||Je=="done"&&he("#res").classList.contains("vis")),Jn.m.uniforms.h.value=innerHeight*l0*si/(2*Math.tan(Ut.fov*Math.PI/360)),jr.f.uniforms.bl.value=Je=="menu"?.03:Mt(Q.speed,16,54)*.13,Vi.info.autoReset=!1,Vi.info.reset(),jr.render(vt.scene,Ut),Je!="menu"&&Yb(),window.__f=(window.__f||0)+1}function Wi(){if(ai=null,cn!==kt[Xe.stage]){Ha(Xe.stage,Wi);return}Je="menu",he("#hint").classList.remove("vis"),Me=null,zn&&(vt.scene.remove(zn.root),zn=null),vt.restore(),as.clear(),Q.reset($e.start+20),yi(),hr=0,oo(),he("#wrong").classList.remove("vis"),Va(),pn("menu")}function Va(){let i=kt[Xe.stage],e=Un.get(to+"."+i.id+".pb",null);he("#sName").textContent=i.name,he("#sNy").classList.toggle("vis",!!i.ny),he("#sSub").textContent=i.sub;let t=u0($e),n=e?t.findIndex(p=>e.t<=p[1]):-1;he("#sInfo").innerHTML=`<i><u>LENGDE</u>${(i.length/1e3).toFixed(1)} km</i><i><u>REKORD</u>${e?on(e.t):"\u2013"}</i><i><u>${n>=0?"MEDALJE":"GULL"}</u><em style="color:${n>=0?t[n][2]:t[1][2]}">${n>=0?t[n][0]:on(t[1][1]).slice(0,-2)}</em></i>`;let s=Un.get(to+".rally5",null);he("#rally").innerHTML="HELE RALLYET<span>"+(s?"rekord "+on(s):bs.length+" etapper, samlet tid")+"</span>",he("#dots").innerHTML=kt.map((p,_)=>`<b class="${_==Xe.stage?"on":""}"></b>`).join("");let r=rs[Xe.car];he("#cName").textContent=r.name,he("#cInfo").textContent=r.info,he("#sw").style.background="#"+r.col.toString(16).padStart(6,"0"),he("#chal").classList.toggle("vis",!!(en&&en.e==i.id)),en&&(he("#chal").textContent=`${en.n} utfordrer deg: ${on(en.t)}`),he("#tSnd").classList.toggle("on",Xe.sound),he("#tVoice").classList.toggle("on",Xe.voice),ka.draw();let o=he("#sMap").getContext("2d");o.clearRect(0,0,120,72);let a=1e9,c=-1e9,l=1e9,h=-1e9;for(let p=$e.start;p<=$e.finish;p+=5)a=Math.min(a,$e.X[p]),c=Math.max(c,$e.X[p]),l=Math.min(l,$e.Z[p]),h=Math.max(h,$e.Z[p]);let u=Math.min(108/(h-l),60/(c-a)),f=p=>60+($e.Z[p]-(l+h)/2)*u,d=p=>36+($e.X[p]-(a+c)/2)*u;o.lineWidth=3,o.lineJoin="round",o.strokeStyle="#fff6e8",o.beginPath();for(let p=$e.start;p<=$e.finish;p+=5)o.lineTo(f(p),d(p));o.stroke(),o.fillStyle="#ff5a1f",o.beginPath(),o.arc(f($e.start),d($e.start),4.5,0,7),o.fill(),o.fillStyle="#3ddc84",o.beginPath(),o.arc(f($e.finish),d($e.finish),4.5,0,7),o.fill()}var vi=!1;function Ha(i,e){vi||(vi=!0,he("#fade").classList.add("on"),setTimeout(()=>{f0(i),e(),setTimeout(()=>{he("#fade").classList.remove("on"),vi=!1},60)},190))}function B0(){Ct.start(),ai={i:0,t:[]},Ha(0,Kn)}function f1(){ai.i++,Ha(ai.i,Kn)}function ip(i){vi||(Xe.stage=(Xe.stage+i+kt.length)%kt.length,Hi(),Ha(Xe.stage,Wi))}function k0(i){let e=Object.keys(Yn);Xe.car=e[(e.indexOf(Xe.car)+i+e.length)%e.length],Hi();let t=Q.s;ro(),Q.reset(Math.round(qe(t,$e.start,$e.finish-60))),yi(),hr=0,as.last=[null,null,null,null],Va()}var pt=(i,e)=>he(i).addEventListener("click",e);pt("#sL",()=>ip(-1));pt("#sR",()=>ip(1));pt("#cL",()=>k0(-1));pt("#cR",()=>k0(1));pt("#go",()=>!vi&&Kn());pt("#again",()=>ai?ai.i<bs.length-1?f1():Wi():Kn());pt("#rally",()=>!vi&&B0());pt("#bShare",Wb);pt("#toMenu",Wi);pt("#pMenu",()=>G?Is():Wi());pt("#tCtl",()=>Qd("menu"));pt("#pCtl",()=>Qd("pause"));pt("#pRe",()=>{G||(ai?B0():Kn())});pt("#pGo",no);pt("#hPause",no);pt("#hReset",()=>Je=="race"&&Qr());pt("#hCam",jd);pt("#tSnd",()=>{Xe.sound=!Xe.sound,Ct.set(Xe.sound),Hi(),Va()});pt("#tVoice",()=>{Xe.voice=!Xe.voice,Ct.voice=Xe.voice,Hi(),Va()});{let i=null;he("#card").addEventListener("pointerdown",e=>i=e.clientX),addEventListener("pointerup",e=>{i!=null&&Je=="menu"&&Math.abs(e.clientX-i)>50&&ip(e.clientX<i?1:-1),i=null})}document.body.classList.toggle("touch",fr);pt("#topOpen",()=>!vi&&ep());pt("#tL1",()=>{ur=(ur+kt.length-1)%kt.length,io()});pt("#tR1",()=>{ur=(ur+1)%kt.length,io()});pt("#tOk",()=>{Wi()});pt("#tNavn",()=>T0(ep));pt("#rListe",Qb);he("#nIn").addEventListener("keydown",i=>{i.key=="Enter"&&he("#nOk").click()});pt("#mpOpen",()=>!vi&&eo());pt("#mpHost",n1);pt("#mpJoin",()=>A0(he("#mpCode").value));pt("#mpAvbryt",()=>{Is(),eo()});pt("#mpBack",()=>G?Is():Wi());pt("#lGo",I0);pt("#lDel",r1);pt("#lsL",()=>R0(-1));pt("#lsR",()=>R0(1));pt("#lcL",()=>P0(-1));pt("#lcR",()=>P0(1));pt("#lUt",Is);pt("#mIgjen",I0);pt("#mLobby",F0);pt("#mUt",Is);pt("#lCtl",()=>Qd("mp"));(async()=>{Hh(),h0();try{await Promise.all(['600 20px "Barlow Condensed"','800 20px "Barlow Condensed"','italic 800 20px "Barlow Condensed"'].map(n=>document.fonts.load(n)))}catch{}await new Promise(n=>setTimeout(n,30)),Yn[Xe.car]||(Xe.car="rev");let i=qe(Xe.stage|0,0,kt.length-1);if(en&&/^dag\d{8}$/.test(en.e)){let n=en.e.slice(3);kt[bs.length]=th(new Date(+n.slice(0,4),+n.slice(4,6)-1,+n.slice(6)))}if(en){let n=kt.findIndex(s=>s.id==en.e);n>=0&&(i=n)}$n.has("etappe")&&(i=qe(+$n.get("etappe")|0,0,kt.length-1)),Xe.stage=i,f0(i),Wi(),requestAnimationFrame(O0),setTimeout(()=>he("#fade").classList.remove("on"),120),window.__g={au:Ct,get car(){return Q},get tr(){return $e},get W(){return vt},get mode(){return Je},get race(){return Me},get mp(){return G},lst:oi,get input(){return Zn},sync(){yi(),At=null},opt:Xe,ren:Vi,begin:Kn,put(n){if(Q.reset(Math.round(n)),yi(),At=null,Me){let s=$e.notes.findIndex(r=>r.s>n);Me.ni=s<0?$e.notes.length:s}},get scale(){return si},get ft(){return Rs},adv(n){for(let s=0;s<n;s+=1/60)x0(1/60),y0(1/60),_0(1/60);At=null}},$n.has("start")&&Kn();let e=new URLSearchParams(location.hash.slice(1)).get("rom"),t=()=>{e?A0(e):$n.has("start")||pn("menu")};!Xe.navnOk&&!$n.has("start")?T0(t):t(),oi.hent().then(Xh)})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
