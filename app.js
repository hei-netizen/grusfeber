var Qx=Object.create;var Ku=Object.defineProperty;var t_=Object.getOwnPropertyDescriptor;var e_=Object.getOwnPropertyNames;var n_=Object.getPrototypeOf,i_=Object.prototype.hasOwnProperty;var s_=i=>{throw TypeError(i)};var r_=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}},Hc=(i,t)=>{for(var e in t)Ku(i,e,{get:t[e],enumerable:!0})},o_=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of e_(t))!i_.call(i,s)&&s!==e&&Ku(i,s,{get:()=>t[s],enumerable:!(n=t_(t,s))||n.enumerable});return i};var vm=(i,t,e)=>(e=i!=null?Qx(n_(i)):{},o_(t||!i||!i.__esModule?Ku(e,"default",{value:i,enumerable:!0}):e,i));var ea=(i,t,e)=>t.has(i)?s_("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(i):t.set(i,e);var Sp=r_((AA,Mp)=>{"use strict";var Ct={};Ct.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)};Ct.localCName=Ct.generateIdentifier();Ct.splitLines=function(i){return i.trim().split(`
`).map(t=>t.trim())};Ct.splitSections=function(i){return i.split(`
m=`).map((e,n)=>(n>0?"m="+e:e).trim()+`\r
`)};Ct.getDescription=function(i){let t=Ct.splitSections(i);return t&&t[0]};Ct.getMediaSections=function(i){let t=Ct.splitSections(i);return t.shift(),t};Ct.matchPrefix=function(i,t){return Ct.splitLines(i).filter(e=>e.indexOf(t)===0)};Ct.parseCandidate=function(i){let t;i.indexOf("a=candidate:")===0?t=i.substring(12).split(" "):t=i.substring(10).split(" ");let e={foundation:t[0],component:{1:"rtp",2:"rtcp"}[t[1]]||t[1],protocol:t[2].toLowerCase(),priority:parseInt(t[3],10),ip:t[4],address:t[4],port:parseInt(t[5],10),type:t[7]};for(let n=8;n<t.length;n+=2)switch(t[n]){case"raddr":e.relatedAddress=t[n+1];break;case"rport":e.relatedPort=parseInt(t[n+1],10);break;case"tcptype":e.tcpType=t[n+1];break;case"ufrag":e.ufrag=t[n+1],e.usernameFragment=t[n+1];break;default:e[t[n]]===void 0&&(e[t[n]]=t[n+1]);break}return e};Ct.writeCandidate=function(i){let t=[];t.push(i.foundation);let e=i.component;e==="rtp"?t.push(1):e==="rtcp"?t.push(2):t.push(e),t.push(i.protocol.toUpperCase()),t.push(i.priority),t.push(i.address||i.ip),t.push(i.port);let n=i.type;return t.push("typ"),t.push(n),n!=="host"&&i.relatedAddress&&i.relatedPort!==void 0&&(t.push("raddr"),t.push(i.relatedAddress),t.push("rport"),t.push(i.relatedPort)),i.tcpType&&i.protocol.toLowerCase()==="tcp"&&(t.push("tcptype"),t.push(i.tcpType)),(i.usernameFragment||i.ufrag)&&(t.push("ufrag"),t.push(i.usernameFragment||i.ufrag)),"candidate:"+t.join(" ")};Ct.parseIceOptions=function(i){return i.substring(14).split(" ")};Ct.parseRtpMap=function(i){let t=i.substring(9).split(" "),e={payloadType:parseInt(t.shift(),10)};return t=t[0].split("/"),e.name=t[0],e.clockRate=parseInt(t[1],10),e.channels=t.length===3?parseInt(t[2],10):1,e.numChannels=e.channels,e};Ct.writeRtpMap=function(i){let t=i.payloadType;i.preferredPayloadType!==void 0&&(t=i.preferredPayloadType);let e=i.channels||i.numChannels||1;return"a=rtpmap:"+t+" "+i.name+"/"+i.clockRate+(e!==1?"/"+e:"")+`\r
`};Ct.parseExtmap=function(i){let t=i.substring(9).split(" ");return{id:parseInt(t[0],10),direction:t[0].indexOf("/")>0?t[0].split("/")[1]:"sendrecv",uri:t[1],attributes:t.slice(2).join(" ")}};Ct.writeExtmap=function(i){return"a=extmap:"+(i.id||i.preferredId)+(i.direction&&i.direction!=="sendrecv"?"/"+i.direction:"")+" "+i.uri+(i.attributes?" "+i.attributes:"")+`\r
`};Ct.parseFmtp=function(i){let t={},e=i.substring(i.indexOf(" ")+1).split(";");for(let n=0;n<e.length;n++){let[s,...r]=e[n].trim().split("=");t[s.trim()]=r.length?r.join("="):void 0}return t};Ct.writeFmtp=function(i){let t="",e=i.payloadType;if(i.preferredPayloadType!==void 0&&(e=i.preferredPayloadType),i.parameters&&Object.keys(i.parameters).length){let n=[];Object.keys(i.parameters).forEach(s=>{i.parameters[s]!==void 0?n.push(s+"="+i.parameters[s]):n.push(s)}),t+="a=fmtp:"+e+" "+n.join(";")+`\r
`}return t};Ct.parseRtcpFb=function(i){let t=i.substring(i.indexOf(" ")+1).split(" ");return{type:t.shift(),parameter:t.join(" ")}};Ct.writeRtcpFb=function(i){let t="",e=i.payloadType;return i.preferredPayloadType!==void 0&&(e=i.preferredPayloadType),i.rtcpFeedback&&i.rtcpFeedback.length&&i.rtcpFeedback.forEach(n=>{t+="a=rtcp-fb:"+e+" "+n.type+(n.parameter&&n.parameter.length?" "+n.parameter:"")+`\r
`}),t};Ct.parseSsrcMedia=function(i){let t=i.indexOf(" "),e={ssrc:parseInt(i.substring(7,t),10)},n=i.indexOf(":",t);return n>-1?(e.attribute=i.substring(t+1,n),e.value=i.substring(n+1)):e.attribute=i.substring(t+1),e};Ct.parseSsrcGroup=function(i){let t=i.substring(13).split(" ");return{semantics:t.shift(),ssrcs:t.map(e=>parseInt(e,10))}};Ct.getMid=function(i){let t=Ct.matchPrefix(i,"a=mid:")[0];if(t)return t.substring(6)};Ct.parseFingerprint=function(i){let t=i.substring(14).split(" ");return{algorithm:t[0].toLowerCase(),value:t[1].toUpperCase()}};Ct.getDtlsParameters=function(i,t){return{role:"auto",fingerprints:Ct.matchPrefix(i+t,"a=fingerprint:").map(Ct.parseFingerprint)}};Ct.writeDtlsParameters=function(i,t){let e="a=setup:"+t+`\r
`;return i.fingerprints.forEach(n=>{e+="a=fingerprint:"+n.algorithm+" "+n.value+`\r
`}),e};Ct.parseCryptoLine=function(i){let t=i.substring(9).split(" ");return{tag:parseInt(t[0],10),cryptoSuite:t[1],keyParams:t[2],sessionParams:t.slice(3)}};Ct.writeCryptoLine=function(i){return"a=crypto:"+i.tag+" "+i.cryptoSuite+" "+(typeof i.keyParams=="object"?Ct.writeCryptoKeyParams(i.keyParams):i.keyParams)+(i.sessionParams?" "+i.sessionParams.join(" "):"")+`\r
`};Ct.parseCryptoKeyParams=function(i){if(i.indexOf("inline:")!==0)return null;let t=i.substring(7).split("|");return{keyMethod:"inline",keySalt:t[0],lifeTime:t[1],mkiValue:t[2]?t[2].split(":")[0]:void 0,mkiLength:t[2]?t[2].split(":")[1]:void 0}};Ct.writeCryptoKeyParams=function(i){return i.keyMethod+":"+i.keySalt+(i.lifeTime?"|"+i.lifeTime:"")+(i.mkiValue&&i.mkiLength?"|"+i.mkiValue+":"+i.mkiLength:"")};Ct.getCryptoParameters=function(i,t){return Ct.matchPrefix(i+t,"a=crypto:").map(Ct.parseCryptoLine)};Ct.getIceParameters=function(i,t){let e=Ct.matchPrefix(i+t,"a=ice-ufrag:")[0],n=Ct.matchPrefix(i+t,"a=ice-pwd:")[0];return e&&n?{usernameFragment:e.substring(12),password:n.substring(10)}:null};Ct.writeIceParameters=function(i){let t="a=ice-ufrag:"+i.usernameFragment+`\r
a=ice-pwd:`+i.password+`\r
`;return i.iceLite&&(t+=`a=ice-lite\r
`),t};Ct.parseRtpParameters=function(i){let t={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},n=Ct.splitLines(i)[0].split(" ");t.profile=n[2];for(let r=3;r<n.length;r++){let o=n[r],a=Ct.matchPrefix(i,"a=rtpmap:"+o+" ")[0];if(a){let c=Ct.parseRtpMap(a),l=Ct.matchPrefix(i,"a=fmtp:"+o+" ");switch(c.parameters=l.length?Ct.parseFmtp(l[0]):{},c.rtcpFeedback=Ct.matchPrefix(i,"a=rtcp-fb:"+o+" ").map(Ct.parseRtcpFb),t.codecs.push(c),c.name.toUpperCase()){case"RED":case"ULPFEC":t.fecMechanisms.push(c.name.toUpperCase());break;default:break}}}Ct.matchPrefix(i,"a=extmap:").forEach(r=>{t.headerExtensions.push(Ct.parseExtmap(r))});let s=Ct.matchPrefix(i,"a=rtcp-fb:* ").map(Ct.parseRtcpFb);return t.codecs.forEach(r=>{s.forEach(o=>{r.rtcpFeedback.find(c=>c.type===o.type&&c.parameter===o.parameter)||r.rtcpFeedback.push(o)})}),t};Ct.writeRtpDescription=function(i,t){let e="";e+="m="+i+" ",e+=t.codecs.length>0?"9":"0",e+=" "+(t.profile||"UDP/TLS/RTP/SAVPF")+" ",e+=t.codecs.map(s=>s.preferredPayloadType!==void 0?s.preferredPayloadType:s.payloadType).join(" ")+`\r
`,e+=`c=IN IP4 0.0.0.0\r
`,e+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,t.codecs.forEach(s=>{e+=Ct.writeRtpMap(s),e+=Ct.writeFmtp(s),e+=Ct.writeRtcpFb(s)});let n=0;return t.codecs.forEach(s=>{s.maxptime>n&&(n=s.maxptime)}),n>0&&(e+="a=maxptime:"+n+`\r
`),t.headerExtensions&&t.headerExtensions.forEach(s=>{e+=Ct.writeExtmap(s)}),e};Ct.parseRtpEncodingParameters=function(i){let t=[],e=Ct.parseRtpParameters(i),n=e.fecMechanisms.indexOf("RED")!==-1,s=e.fecMechanisms.indexOf("ULPFEC")!==-1,r=Ct.matchPrefix(i,"a=ssrc:").map(h=>Ct.parseSsrcMedia(h)).filter(h=>h.attribute==="cname"),o=r.length>0&&r[0].ssrc,a,c=Ct.matchPrefix(i,"a=ssrc-group:FID").map(h=>h.substring(17).split(" ").map(u=>parseInt(u,10)));c.length>0&&c[0].length>1&&c[0][0]===o&&(a=c[0][1]),e.codecs.forEach(h=>{if(h.name.toUpperCase()==="RTX"&&h.parameters.apt){let f={ssrc:o,codecPayloadType:parseInt(h.parameters.apt,10)};o&&a&&(f.rtx={ssrc:a}),t.push(f),n&&(f=JSON.parse(JSON.stringify(f)),f.fec={ssrc:o,mechanism:s?"red+ulpfec":"red"},t.push(f))}}),t.length===0&&o&&t.push({ssrc:o});let l=Ct.matchPrefix(i,"b=");return l.length&&(l[0].indexOf("b=TIAS:")===0?l=parseInt(l[0].substring(7),10):l[0].indexOf("b=AS:")===0?l=parseInt(l[0].substring(5),10)*1e3*.95-2e3*8:l=void 0,t.forEach(h=>{h.maxBitrate=l})),t};Ct.parseRtcpParameters=function(i){let t={},e=Ct.matchPrefix(i,"a=ssrc:").map(r=>Ct.parseSsrcMedia(r)).filter(r=>r.attribute==="cname")[0];e&&(t.cname=e.value,t.ssrc=e.ssrc);let n=Ct.matchPrefix(i,"a=rtcp-rsize");t.reducedSize=n.length>0,t.compound=n.length===0;let s=Ct.matchPrefix(i,"a=rtcp-mux");return t.mux=s.length>0,t};Ct.writeRtcpParameters=function(i){let t="";return i.reducedSize&&(t+=`a=rtcp-rsize\r
`),i.mux&&(t+=`a=rtcp-mux\r
`),i.ssrc!==void 0&&i.cname&&(t+="a=ssrc:"+i.ssrc+" cname:"+i.cname+`\r
`),t};Ct.parseMsid=function(i){let t,e=Ct.matchPrefix(i,"a=msid:");if(e.length===1)return t=e[0].substring(7).split(" "),{stream:t[0],track:t[1]};let n=Ct.matchPrefix(i,"a=ssrc:").map(s=>Ct.parseSsrcMedia(s)).filter(s=>s.attribute==="msid");if(n.length>0)return t=n[0].value.split(" "),{stream:t[0],track:t[1]}};Ct.parseSctpDescription=function(i){let t=Ct.parseMLine(i),e=Ct.matchPrefix(i,"a=max-message-size:"),n;e.length>0&&(n=parseInt(e[0].substring(19),10)),isNaN(n)&&(n=65536);let s=Ct.matchPrefix(i,"a=sctp-port:");if(s.length>0)return{port:parseInt(s[0].substring(12),10),protocol:t.fmt,maxMessageSize:n};let r=Ct.matchPrefix(i,"a=sctpmap:");if(r.length>0){let o=r[0].substring(10).split(" ");return{port:parseInt(o[0],10),protocol:o[1],maxMessageSize:n}}};Ct.writeSctpDescription=function(i,t){let e=[];return i.protocol!=="DTLS/SCTP"?e=["m="+i.kind+" 9 "+i.protocol+" "+t.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+t.port+`\r
`]:e=["m="+i.kind+" 9 "+i.protocol+" "+t.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+t.port+" "+t.protocol+` 65535\r
`],t.maxMessageSize!==void 0&&e.push("a=max-message-size:"+t.maxMessageSize+`\r
`),e.join("")};Ct.generateSessionId=function(){return Math.random().toString().substr(2,22)};Ct.writeSessionBoilerplate=function(i,t,e){let n,s=t!==void 0?t:2;return i?n=i:n=Ct.generateSessionId(),`v=0\r
o=`+(e||"thisisadapterortc")+" "+n+" "+s+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`};Ct.getDirection=function(i,t){let e=Ct.splitLines(i);for(let n=0;n<e.length;n++)switch(e[n]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return e[n].substring(2);default:}return t?Ct.getDirection(t):"sendrecv"};Ct.getKind=function(i){return Ct.splitLines(i)[0].split(" ")[0].substring(2)};Ct.isRejected=function(i){return i.split(" ",2)[1]==="0"};Ct.parseMLine=function(i){let e=Ct.splitLines(i)[0].substring(2).split(" ");return{kind:e[0],port:parseInt(e[1],10),protocol:e[2],fmt:e.slice(3).join(" ")}};Ct.parseOLine=function(i){let e=Ct.matchPrefix(i,"o=")[0].substring(2).split(" ");return{username:e[0],sessionId:e[1],sessionVersion:parseInt(e[2],10),netType:e[3],addressType:e[4],address:e[5]}};Ct.isValidSDP=function(i){if(typeof i!="string"||i.length===0)return!1;let t=Ct.splitLines(i);for(let e=0;e<t.length;e++)if(t[e].length<2||t[e].charAt(1)!=="=")return!1;return!0};typeof Mp=="object"&&(Mp.exports=Ct)});var o0=0,Bf=1,a0=2;var yr=1,c0=2,To=3,Gs=0,dn=1,je=2,Mr=0,wo=1,ps=2,zf=3,Gf=4,l0=5;var Sr=100,h0=101,u0=102,f0=103,d0=104,p0=200,m0=201,g0=202,x0=203,Vf=204,Hf=205,_0=206,v0=207,y0=208,M0=209,S0=210,b0=211,T0=212,w0=213,E0=214,wl=0,El=1,Al=2,fo=3,Cl=4,Rl=5,Pl=6,Il=7,ah=0,A0=1,C0=2,fi=0,Wf=1,Xf=2,qf=3,Yf=4,$f=5,Zf=6,Jf=7;var Kf=300,ms=301,Vs=302,Ja=303,Ka=304,pr=1e3,Oi=1001,Ll=1002,en=1003,ch=1004;var jf=1005;var yn=1006,R0=1007;var Xi=1008;var qn=1009,Qf=1010,td=1011,Eo=1012,lh=1013,Ai=1014,ri=1015,Yn=1016,hh=1017,uh=1018,br=1020,ed=35902,nd=35899,id=1021,sd=1022,Ci=1023,Bi=1026,qi=1027,fh=1028,dh=1029,Hs=1030,ph=1031;var mh=1033,ja=33776,Qa=33777,tc=33778,ec=33779,gh=35840,xh=35841,_h=35842,vh=35843,yh=36196,Mh=37492,Sh=37496,bh=37488,Th=37489,nc=37490,wh=37491,Eh=37808,Ah=37809,Ch=37810,Rh=37811,Ph=37812,Ih=37813,Lh=37814,Dh=37815,Nh=37816,Uh=37817,Fh=37818,Oh=37819,kh=37820,Bh=37821,zh=36492,Gh=36494,Vh=36495,Hh=36283,Wh=36284,ic=36285,Xh=36286;var ga=2300,Dl=2301,bl=2302,wf=2303,Ef=2400,Af=2401,Cf=2402;var P0=3200;var sc=0,I0=1,gs="",ln="srgb",xa="srgb-linear",_a="linear",Oe="srgb";var Tl=7680;var L0=519,D0=512,N0=513,U0=514,rd=515,F0=516,O0=517,od=518,ad=519,cd=35044,Tr=35048;var ld="300 es",hi=2e3,po=2001;function a_(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var c_={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(c_.Float16Array=Float16Array);function l_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function va(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function k0(){let i=va("canvas");return i.style.display="block",i}var ym={},mo=null;function ya(...i){let t="THREE."+i.shift();mo?mo("log",t,...i):console.log(t,...i)}function B0(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function fe(...i){i=B0(i);let t="THREE."+i.shift();if(mo)mo("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ue(...i){i=B0(i);let t="THREE."+i.shift();if(mo)mo("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ki(...i){let t=i.join(" ");t in ym||(ym[t]=!0,fe(...i))}function z0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var G0={[wl]:wl,[Al]:Pl,[Cl]:Cl,[fo]:Rl,[El]:El,[Pl]:Al,[Il]:Il,[Rl]:fo},zi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Mm=1234567,fa=Math.PI/180,mr=180/Math.PI;function xs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pn[i&255]+Pn[i>>8&255]+Pn[i>>16&255]+Pn[i>>24&255]+"-"+Pn[t&255]+Pn[t>>8&255]+"-"+Pn[t>>16&15|64]+Pn[t>>24&255]+"-"+Pn[e&63|128]+Pn[e>>8&255]+"-"+Pn[e>>16&255]+Pn[e>>24&255]+Pn[n&255]+Pn[n>>8&255]+Pn[n>>16&255]+Pn[n>>24&255]).toLowerCase()}function be(i,t,e){return Math.max(t,Math.min(e,i))}function hd(i,t){return(i%t+t)%t}function h_(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function u_(i,t,e){return i!==t?(e-i)/(t-i):0}function da(i,t,e){return(1-e)*i+e*t}function f_(i,t,e,n){return da(i,t,1-Math.exp(-e*n))}function d_(i,t=1){return t-Math.abs(hd(i,t*2)-t)}function p_(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function m_(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function g_(i,t){return i+Math.floor(Math.random()*(t-i+1))}function x_(i,t){return i+Math.random()*(t-i)}function __(i){return i*(.5-Math.random())}function v_(i){i!==void 0&&(Mm=i);let t=Mm+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function y_(i){return i*fa}function M_(i){return i*mr}function S_(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function b_(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function rc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function T_(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),f=r((t-n)/2),u=o((t-n)/2),d=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*f,c*u,a*l);break;case"YZY":i.set(c*u,a*h,c*f,a*l);break;case"ZXZ":i.set(c*f,c*u,a*h,a*l);break;case"XZX":i.set(a*h,c*p,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*p,a*l);break;case"ZYZ":i.set(c*p,c*d,a*h,a*l);break;default:fe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function qh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ud(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=qh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function fd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=qh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var oc={DEG2RAD:fa,RAD2DEG:mr,generateUUID:xs,clamp:be,euclideanModulo:hd,mapLinear:h_,inverseLerp:u_,lerp:da,damp:f_,pingpong:d_,smoothstep:p_,smootherstep:m_,randInt:g_,randFloat:x_,randFloatSpread:__,seededRandom:v_,degToRad:y_,radToDeg:M_,isPowerOfTwo:S_,ceilPowerOfTwo:b_,floorPowerOfTwo:rc,setQuaternionFromProperEuler:T_,normalize:fd,denormalize:ud},_d=class _d{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};_d.prototype.isVector2=!0;var Tt=_d,qe=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],p=r[o+2],_=r[o+3];if(f!==_||c!==u||l!==d||h!==p){let m=c*u+l*d+h*p+f*_;m<0&&(u=-u,d=-d,p=-p,_=-_,m=-m);let x=1-a;if(m<.9995){let y=Math.acos(m),S=Math.sin(y);x=Math.sin(x*y)/S,a=Math.sin(a*y)/S,c=c*x+u*a,l=l*x+d*a,h=h*x+p*a,f=f*x+_*a}else{c=c*x+u*a,l=l*x+d*a,h=h*x+p*a,f=f*x+_*a;let y=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=y,l*=y,h*=y,f*=y}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*f+c*d-l*u,t[e+1]=c*p+h*u+l*f-a*d,t[e+2]=l*p+h*d+a*u-c*f,t[e+3]=h*p-a*f-c*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),f=a(r/2),u=c(n/2),d=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=u*h*f+l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f+u*d*p;break;case"YZX":this._x=u*h*f+l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f-u*d*p;break;case"XZY":this._x=u*h*f-l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f+u*d*p;break;default:fe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(be(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},vd=class vd{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Sm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Sm.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+c*l+o*f-a*h,this.y=n+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this.z=be(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this.z=be(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ju.copy(this).projectOnVector(t),this.sub(ju)}reflect(t){return this.sub(ju.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};vd.prototype.isVector3=!0;var W=vd,ju=new W,Sm=new qe,yd=class yd{constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],_=s[0],m=s[3],x=s[6],y=s[1],S=s[4],M=s[7],C=s[2],b=s[5],g=s[8];return r[0]=o*_+a*y+c*C,r[3]=o*m+a*S+c*b,r[6]=o*x+a*M+c*g,r[1]=l*_+h*y+f*C,r[4]=l*m+h*S+f*b,r[7]=l*x+h*M+f*g,r[2]=u*_+d*y+p*C,r[5]=u*m+d*S+p*b,r[8]=u*x+d*M+p*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,u=a*c-h*r,d=l*r-o*c,p=e*f+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=f*_,t[1]=(s*l-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=u*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return ki("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Qu.makeScale(t,e)),this}rotate(t){return ki("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Qu.makeRotation(-t)),this}translate(t,e){return ki("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Qu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};yd.prototype.isMatrix3=!0;var xe=yd,Qu=new xe,bm=new xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tm=new xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function w_(){let i={enabled:!0,workingColorSpace:xa,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Oe&&(s.r=hs(s.r),s.g=hs(s.g),s.b=hs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Oe&&(s.r=uo(s.r),s.g=uo(s.g),s.b=uo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gs?_a:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[xa]:{primaries:t,whitePoint:n,transfer:_a,toXYZ:bm,fromXYZ:Tm,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:t,whitePoint:n,transfer:Oe,toXYZ:bm,fromXYZ:Tm,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),i}var Ce=w_();function hs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function uo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Yr,Nl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Yr===void 0&&(Yr=va("canvas")),Yr.width=t.width,Yr.height=t.height;let s=Yr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Yr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=va("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=hs(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(hs(e[n]/255)*255):e[n]=hs(e[n]);return{data:e,width:t.width,height:t.height}}else return fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},E_=0,go=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:E_++}),this.uuid=xs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(tf(s[o].image)):r.push(tf(s[o]))}else r=tf(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function tf(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Nl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(fe("Texture: Unable to serialize Texture."),{})}var A_=0,ef=new W,Vn=class i extends zi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Oi,s=Oi,r=yn,o=Xi,a=Ci,c=qn,l=i.DEFAULT_ANISOTROPY,h=gs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:A_++}),this.uuid=xs(),this.name="",this.source=new go(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ef).x}get height(){return this.source.getSize(ef).y}get depth(){return this.source.getSize(ef).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){fe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){fe(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case pr:t.x=t.x-Math.floor(t.x);break;case Oi:t.x=t.x<0?0:1;break;case Ll:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case pr:t.y=t.y-Math.floor(t.y);break;case Oi:t.y=t.y<0?0:1;break;case Ll:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=Kf;Vn.DEFAULT_ANISOTROPY=1;var Md=class Md{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=be(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],d=c[5],p=c[9],_=c[2],m=c[6],x=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(p+m)<.1&&Math.abs(l+d+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(l+1)/2,M=(d+1)/2,C=(x+1)/2,b=(h+u)/4,g=(f+_)/4,v=(p+m)/4;return S>M&&S>C?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=b/n,r=g/n):M>C?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=b/s,r=v/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=g/r,s=v/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(f-_)/y,this.z=(u-h)/y,this.w=Math.acos((l+d+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this.z=be(this.z,t.z,e.z),this.w=be(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this.z=be(this.z,t,e),this.w=be(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Md.prototype.isVector4=!0;var Ye=Md,Ul=class extends zi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ye(0,0,t,e),this.scissorTest=!1,this.viewport=new Ye(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Vn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:yn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=t,c.height=e,c.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new go(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mn=class extends Ul{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ma=class extends Vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fl=class extends Vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var oh=class oh{constructor(t,e,n,s,r,o,a,c,l,h,f,u,d,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,f,u,d,p,_,m)}set(t,e,n,s,r,o,a,c,l,h,f,u,d,p,_,m){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=c,x[2]=l,x[6]=h,x[10]=f,x[14]=u,x[3]=d,x[7]=p,x[11]=_,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new oh().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/$r.setFromMatrixColumn(t,0).length(),r=1/$r.setFromMatrixColumn(t,1).length(),o=1/$r.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,p=a*h,_=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=d+p*l,e[5]=u-_*l,e[9]=-a*c,e[2]=_-u*l,e[6]=p+d*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*h,d=c*f,p=l*h,_=l*f;e[0]=u+_*a,e[4]=p*a-d,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=_+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*h,d=c*f,p=l*h,_=l*f;e[0]=u-_*a,e[4]=-o*f,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=_-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*h,d=o*f,p=a*h,_=a*f;e[0]=c*h,e[4]=p*l-d,e[8]=u*l+_,e[1]=c*f,e[5]=_*l+u,e[9]=d*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,d=o*l,p=a*c,_=a*l;e[0]=c*h,e[4]=_-u*f,e[8]=p*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*f+p,e[10]=u-_*f}else if(t.order==="XZY"){let u=o*c,d=o*l,p=a*c,_=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+_,e[5]=o*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=a*h,e[10]=_*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(C_,t,R_)}lookAt(t,e,n){let s=this.elements;return ei.subVectors(t,e),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),Cs.crossVectors(n,ei),Cs.lengthSq()===0&&(Math.abs(n.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),Cs.crossVectors(n,ei)),Cs.normalize(),Wc.crossVectors(ei,Cs),s[0]=Cs.x,s[4]=Wc.x,s[8]=ei.x,s[1]=Cs.y,s[5]=Wc.y,s[9]=ei.y,s[2]=Cs.z,s[6]=Wc.z,s[10]=ei.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],_=n[6],m=n[10],x=n[14],y=n[3],S=n[7],M=n[11],C=n[15],b=s[0],g=s[4],v=s[8],A=s[12],w=s[1],N=s[5],I=s[9],L=s[13],U=s[2],k=s[6],B=s[10],G=s[14],$=s[3],Z=s[7],K=s[11],ft=s[15];return r[0]=o*b+a*w+c*U+l*$,r[4]=o*g+a*N+c*k+l*Z,r[8]=o*v+a*I+c*B+l*K,r[12]=o*A+a*L+c*G+l*ft,r[1]=h*b+f*w+u*U+d*$,r[5]=h*g+f*N+u*k+d*Z,r[9]=h*v+f*I+u*B+d*K,r[13]=h*A+f*L+u*G+d*ft,r[2]=p*b+_*w+m*U+x*$,r[6]=p*g+_*N+m*k+x*Z,r[10]=p*v+_*I+m*B+x*K,r[14]=p*A+_*L+m*G+x*ft,r[3]=y*b+S*w+M*U+C*$,r[7]=y*g+S*N+M*k+C*Z,r[11]=y*v+S*I+M*B+C*K,r[15]=y*A+S*L+M*G+C*ft,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],_=t[7],m=t[11],x=t[15],y=c*d-l*u,S=a*d-l*f,M=a*u-c*f,C=o*d-l*h,b=o*u-c*h,g=o*f-a*h;return e*(_*y-m*S+x*M)-n*(p*y-m*C+x*b)+s*(p*S-_*C+x*g)-r*(p*M-_*b+m*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],_=t[13],m=t[14],x=t[15],y=e*a-n*o,S=e*c-s*o,M=e*l-r*o,C=n*c-s*a,b=n*l-r*a,g=s*l-r*c,v=h*_-f*p,A=h*m-u*p,w=h*x-d*p,N=f*m-u*_,I=f*x-d*_,L=u*x-d*m,U=y*L-S*I+M*N+C*w-b*A+g*v;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/U;return t[0]=(a*L-c*I+l*N)*k,t[1]=(s*I-n*L-r*N)*k,t[2]=(_*g-m*b+x*C)*k,t[3]=(u*b-f*g-d*C)*k,t[4]=(c*w-o*L-l*A)*k,t[5]=(e*L-s*w+r*A)*k,t[6]=(m*M-p*g-x*S)*k,t[7]=(h*g-u*M+d*S)*k,t[8]=(o*I-a*w+l*v)*k,t[9]=(n*w-e*I-r*v)*k,t[10]=(p*b-_*M+x*y)*k,t[11]=(f*M-h*b-d*y)*k,t[12]=(a*A-o*N-c*v)*k,t[13]=(e*N-n*A+s*v)*k,t[14]=(_*S-p*C-m*y)*k,t[15]=(h*C-f*S+u*y)*k,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,u=r*l,d=r*h,p=r*f,_=o*h,m=o*f,x=a*f,y=c*l,S=c*h,M=c*f,C=n.x,b=n.y,g=n.z;return s[0]=(1-(_+x))*C,s[1]=(d+M)*C,s[2]=(p-S)*C,s[3]=0,s[4]=(d-M)*b,s[5]=(1-(u+x))*b,s[6]=(m+y)*b,s[7]=0,s[8]=(p+S)*g,s[9]=(m-y)*g,s[10]=(1-(u+_))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=$r.set(s[0],s[1],s[2]).length(),a=$r.set(s[4],s[5],s[6]).length(),c=$r.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Mi.copy(this);let l=1/o,h=1/a,f=1/c;return Mi.elements[0]*=l,Mi.elements[1]*=l,Mi.elements[2]*=l,Mi.elements[4]*=h,Mi.elements[5]*=h,Mi.elements[6]*=h,Mi.elements[8]*=f,Mi.elements[9]*=f,Mi.elements[10]*=f,e.setFromRotationMatrix(Mi),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=hi,c=!1){let l=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),p,_;if(c)p=r/(o-r),_=o*r/(o-r);else if(a===hi)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===po)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=hi,c=!1){let l=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),p,_;if(c)p=1/(o-r),_=o/(o-r);else if(a===hi)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===po)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};oh.prototype.isMatrix4=!0;var Te=oh,$r=new W,Mi=new Te,C_=new W(0,0,0),R_=new W(1,1,1),Cs=new W,Wc=new W,ei=new W,wm=new Te,Em=new qe,ui=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-be(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(be(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-be(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(be(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return wm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wm,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Em.setFromEuler(this),this.setFromQuaternion(Em,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ui.DEFAULT_ORDER="XYZ";var Sa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},P_=0,Am=new W,Zr=new qe,rs=new Te,Xc=new W,na=new W,I_=new W,L_=new qe,Cm=new W(1,0,0),Rm=new W(0,1,0),Pm=new W(0,0,1),Im={type:"added"},D_={type:"removed"},Jr={type:"childadded",child:null},nf={type:"childremoved",child:null},sf=!0,rf=!0,Sn=class i extends zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:P_++}),this.uuid=xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new W,e=new ui,n=new qe,s=new W(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Te},normalMatrix:{value:new xe}}),this.matrix=new Te,this.matrixWorld=new Te,this.matrixAutoUpdate=sf,this.matrixWorldAutoUpdate=rf,this.matrixWorldNeedsUpdate=!1,this.layers=new Sa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Zr.setFromAxisAngle(t,e),this.quaternion.multiply(Zr),this}rotateOnWorldAxis(t,e){return Zr.setFromAxisAngle(t,e),this.quaternion.premultiply(Zr),this}rotateX(t){return this.rotateOnAxis(Cm,t)}rotateY(t){return this.rotateOnAxis(Rm,t)}rotateZ(t){return this.rotateOnAxis(Pm,t)}translateOnAxis(t,e){return Am.copy(t).applyQuaternion(this.quaternion),this.position.add(Am.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Cm,t)}translateY(t){return this.translateOnAxis(Rm,t)}translateZ(t){return this.translateOnAxis(Pm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(rs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Xc.copy(t):Xc.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),na.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rs.lookAt(na,Xc,this.up):rs.lookAt(Xc,na,this.up),this.quaternion.setFromRotationMatrix(rs),s&&(rs.extractRotation(s.matrixWorld),Zr.setFromRotationMatrix(rs),this.quaternion.premultiply(Zr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ue("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Im),Jr.child=t,this.dispatchEvent(Jr),Jr.child=null):ue("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(D_),nf.child=t,this.dispatchEvent(nf),nf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),rs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),rs.multiply(t.parent.matrixWorld)),t.applyMatrix4(rs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Im),Jr.child=t,this.dispatchEvent(Jr),Jr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(na,t,I_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(na,L_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ki('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),sf}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ki('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),sf=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ki('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),rf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ki('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),rf=t}};Sn.DEFAULT_UP=new W(0,1,0);var vn=class extends Sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},N_={type:"move"},xo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),x=this._getHandJoint(l,_);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;l.inputState.pinching&&u>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(N_)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new vn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},V0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},cr={h:0,s:0,l:0};function of(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ce.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ce.workingColorSpace){if(t=hd(t,1),e=be(e,0,1),n=be(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=of(o,r,t+1/3),this.g=of(o,r,t),this.b=of(o,r,t-1/3)}return Ce.colorSpaceToWorking(this,s),this}setStyle(t,e=ln){function n(r){r!==void 0&&parseFloat(r)<1&&fe("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:fe("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);fe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ln){let n=V0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):fe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=hs(t.r),this.g=hs(t.g),this.b=hs(t.b),this}copyLinearToSRGB(t){return this.r=uo(t.r),this.g=uo(t.g),this.b=uo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ln){return Ce.workingToColorSpace(In.copy(this),t),Math.round(be(In.r*255,0,255))*65536+Math.round(be(In.g*255,0,255))*256+Math.round(be(In.b*255,0,255))}getHexString(t=ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ce.workingColorSpace){Ce.workingToColorSpace(In.copy(this),e);let n=In.r,s=In.g,r=In.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Ce.workingColorSpace){return Ce.workingToColorSpace(In.copy(this),e),t.r=In.r,t.g=In.g,t.b=In.b,t}getStyle(t=ln){Ce.workingToColorSpace(In.copy(this),t);let e=In.r,n=In.g,s=In.b;return t!==ln?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Si),this.setHSL(Si.h+t,Si.s+e,Si.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Si),t.getHSL(cr),Si.s===0&&(Si.h=cr.h),cr.s===0&&(cr.h=Si.h);let n=da(Si.h,cr.h,e),s=da(Si.s,cr.s,e),r=da(Si.l,cr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new Zt;Zt.NAMES=V0;var ba=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Zt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ls=class extends Sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ui,this.environmentIntensity=1,this.environmentRotation=new ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},bi=new W,os=new W,af=new W,as=new W,Kr=new W,jr=new W,Lm=new W,cf=new W,lf=new W,hf=new W,uf=new Ye,ff=new Ye,df=new Ye,_o=class i{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),bi.subVectors(t,e),s.cross(bi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){bi.subVectors(s,e),os.subVectors(n,e),af.subVectors(t,e);let o=bi.dot(bi),a=bi.dot(os),c=bi.dot(af),l=os.dot(os),h=os.dot(af),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(l*c-a*h)*u,p=(o*h-a*c)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,as)===null?!1:as.x>=0&&as.y>=0&&as.x+as.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,as)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,as.x),c.addScaledVector(o,as.y),c.addScaledVector(a,as.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return uf.setScalar(0),ff.setScalar(0),df.setScalar(0),uf.fromBufferAttribute(t,e),ff.fromBufferAttribute(t,n),df.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(uf,r.x),o.addScaledVector(ff,r.y),o.addScaledVector(df,r.z),o}static isFrontFacing(t,e,n,s){return bi.subVectors(n,e),os.subVectors(t,e),bi.cross(os).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bi.subVectors(this.c,this.b),os.subVectors(this.a,this.b),bi.cross(os).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Kr.subVectors(s,n),jr.subVectors(r,n),cf.subVectors(t,n);let c=Kr.dot(cf),l=jr.dot(cf);if(c<=0&&l<=0)return e.copy(n);lf.subVectors(t,s);let h=Kr.dot(lf),f=jr.dot(lf);if(h>=0&&f<=h)return e.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(n).addScaledVector(Kr,o);hf.subVectors(t,r);let d=Kr.dot(hf),p=jr.dot(hf);if(p>=0&&d<=p)return e.copy(r);let _=d*l-c*p;if(_<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(jr,a);let m=h*p-d*f;if(m<=0&&f-h>=0&&d-p>=0)return Lm.subVectors(r,s),a=(f-h)/(f-h+(d-p)),e.copy(s).addScaledVector(Lm,a);let x=1/(m+_+u);return o=_*x,a=u*x,e.copy(n).addScaledVector(Kr,o).addScaledVector(jr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Gi=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ti.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ti.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ti.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ti):Ti.fromBufferAttribute(r,o),Ti.applyMatrix4(t.matrixWorld),this.expandByPoint(Ti);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qc.copy(n.boundingBox)),qc.applyMatrix4(t.matrixWorld),this.union(qc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ti),Ti.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ia),Yc.subVectors(this.max,ia),Qr.subVectors(t.a,ia),to.subVectors(t.b,ia),eo.subVectors(t.c,ia),!pf(U_,Qr,to,eo,Yc)))return!1;Rs.subVectors(to,Qr),Ps.subVectors(eo,to),lr.subVectors(Qr,eo);let e=[0,-Rs.z,Rs.y,0,-Ps.z,Ps.y,0,-lr.z,lr.y,Rs.z,0,-Rs.x,Ps.z,0,-Ps.x,lr.z,0,-lr.x,-Rs.y,Rs.x,0,-Ps.y,Ps.x,0,-lr.y,lr.x,0];return pf(e,Qr,to,eo,Yc)?($c.crossVectors(Rs,Ps),e=[$c.x,$c.y,$c.z],pf(e,Qr,to,eo,Yc)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ti).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ti).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(cs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),cs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),cs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),cs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),cs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),cs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),cs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),cs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(cs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},cs=[new W,new W,new W,new W,new W,new W,new W,new W],Ti=new W,qc=new Gi,Qr=new W,to=new W,eo=new W,Rs=new W,Ps=new W,lr=new W,ia=new W,Yc=new W,$c=new W,hr=new W,U_=[1,0,0,0,1,0,0,0,1];function pf(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){hr.fromArray(i,r);let a=s.x*Math.abs(hr.x)+s.y*Math.abs(hr.y)+s.z*Math.abs(hr.z),c=t.dot(hr),l=e.dot(hr),h=n.dot(hr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var cn=new W,Zc=new Tt,F_=0,Ue=class extends zi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:F_++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=cd,this.updateRanges=[],this.gpuType=ri,this.version=0,this._normalizationScale=t!==void 0?qh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Zc.fromBufferAttribute(this,e),Zc.applyMatrix3(t),this.setXY(e,Zc.x,Zc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix3(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix4(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyNormalMatrix(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.transformDirection(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ud(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):fd(t,this.array)}};var Ta=class extends Ue{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var wa=class extends Ue{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var _e=class extends Ue{constructor(t,e,n){super(new Float32Array(t),e,n)}},O_=new Gi,sa=new W,mf=new W,us=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):O_.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;sa.subVectors(t,this.center);let e=sa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(sa,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(mf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(sa.copy(t.center).add(mf)),this.expandByPoint(sa.copy(t.center).sub(mf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},k_=0,li=new Te,gf=new Sn,no=new W,ni=new Gi,ra=new Gi,Ui=new W,Jc=new W,Kc=new W,Fe=class i extends zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:k_++}),this.uuid=xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(a_(t)?wa:Ta)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new xe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return li.makeRotationFromQuaternion(t),this.applyMatrix4(li),this}rotateX(t){return li.makeRotationX(t),this.applyMatrix4(li),this}rotateY(t){return li.makeRotationY(t),this.applyMatrix4(li),this}rotateZ(t){return li.makeRotationZ(t),this.applyMatrix4(li),this}translate(t,e,n){return li.makeTranslation(t,e,n),this.applyMatrix4(li),this}scale(t,e,n){return li.makeScale(t,e,n),this.applyMatrix4(li),this}lookAt(t){return gf.lookAt(t),gf.updateMatrix(),this.applyMatrix4(gf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(no).negate(),this.translate(no.x,no.y,no.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new _e(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ni.setFromBufferAttribute(r),this.morphTargetsRelative?(Jc.addVectors(this.boundingBox.min,ni.min),Kc.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(Jc),this.boundingBox.expandByPoint(Kc)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new us);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let n=this.boundingSphere.center;if(ni.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ra.setFromBufferAttribute(a),this.morphTargetsRelative?(Jc.addVectors(ni.min,ra.min),Kc.addVectors(ni.max,ra.max),ni.expandByPoint(Jc),ni.expandByPoint(Kc)):(ni.expandByPoint(ra.min),ni.expandByPoint(ra.max))}ni.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ui.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ui));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ui.fromBufferAttribute(a,l),c&&(no.fromBufferAttribute(t,l),Ui.add(no)),s=Math.max(s,n.distanceToSquared(Ui))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ue(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let A=0;A<n.count;A++)a[A]=new W,c[A]=new W;let h=new W,f=new W,u=new W,d=new Tt,p=new Tt,_=new Tt,m=new W,x=new W;function y(A,w,N){l[A]=l[w]=l[N]=1,h.fromBufferAttribute(n,A),f.fromBufferAttribute(n,w),u.fromBufferAttribute(n,N),d.fromBufferAttribute(r,A),p.fromBufferAttribute(r,w),_.fromBufferAttribute(r,N),f.sub(h),u.sub(h),p.sub(d),_.sub(d);let I=1/(p.x*_.y-_.x*p.y);isFinite(I)&&(m.copy(f).multiplyScalar(_.y).addScaledVector(u,-p.y).multiplyScalar(I),x.copy(u).multiplyScalar(p.x).addScaledVector(f,-_.x).multiplyScalar(I),a[A].add(m),a[w].add(m),a[N].add(m),c[A].add(x),c[w].add(x),c[N].add(x))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let A=0,w=S.length;A<w;++A){let N=S[A],I=N.start,L=N.count;for(let U=I,k=Math.min(t.count,I+L);U<k;U+=3)y(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let M=new W,C=new W,b=new W,g=new W;function v(A){b.fromBufferAttribute(s,A),g.copy(b);let w=a[A];M.copy(w),M.sub(b.multiplyScalar(b.dot(w))).normalize(),M.lengthSq()===0&&(Math.abs(g.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(g,M).normalize()),C.crossVectors(g,w);let I=C.dot(c[A])<0?-1:1;o.setXYZW(A,M.x,M.y,M.z,I)}for(let A=0,w=n.count;A<w;++A)l[A]&&v(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ue(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new W,r=new W,o=new W,a=new W,c=new W,l=new W,h=new W,f=new W;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ui.fromBufferAttribute(t,e),Ui.normalize(),t.setXYZ(e,Ui.x,Ui.y,Ui.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,f=a.normalized,u=new l.constructor(c.length*h),d=0,p=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*h;for(let x=0;x<h;x++)u[p++]=l[d++]}return new Ue(u,h,f)}if(this.index===null)return fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let u=l[h],d=t(u,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let d=l[f];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ol=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=cd,this.updateRanges=[],this.version=0,this.uuid=xs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Dm(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Dm(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Dm(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=xs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Gn=new W,Ea=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?qh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Gn.fromBufferAttribute(this,e),Gn.applyMatrix4(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Gn.fromBufferAttribute(this,e),Gn.applyNormalMatrix(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Gn.fromBufferAttribute(this,e),Gn.transformDirection(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ya("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ue(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ya("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ud(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):fd(t,this.data.array)}},xf=new W,B_=new W,z_=new xe,wi=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=xf.subVectors(n,e).cross(B_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(xf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||z_.getNormalMatrix(t),s=this.coplanarPoint(xf).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},G_=0,Ei=class extends zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:G_++}),this.uuid=xs(),this.name="",this.type="Material",this.blending=wo,this.side=Gs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vf,this.blendDst=Hf,this.blendEquation=Sr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=fo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=L0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Tl,this.stencilZFail=Tl,this.stencilZPass=Tl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){fe(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){fe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new wi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Tt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Tt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},vo=class extends Ei{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},io,oa=new W,so=new W,ro=new W,oo=new Tt,aa=new Tt,H0=new Te,jc=new W,ca=new W,Qc=new W,Nm=new Tt,_f=new Tt,Um=new Tt,Aa=class extends Sn{constructor(t=new vo){if(super(),this.isSprite=!0,this.type="Sprite",io===void 0){io=new Fe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ol(e,5);io.setIndex([0,1,2,0,2,3]),io.setAttribute("position",new Ea(n,3,0,!1)),io.setAttribute("uv",new Ea(n,2,3,!1))}this.geometry=io,this.material=t,this.center=new Tt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ue('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),so.setFromMatrixScale(this.matrixWorld),H0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ro.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&so.multiplyScalar(-ro.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;tl(jc.set(-.5,-.5,0),ro,o,so,s,r),tl(ca.set(.5,-.5,0),ro,o,so,s,r),tl(Qc.set(.5,.5,0),ro,o,so,s,r),Nm.set(0,0),_f.set(1,0),Um.set(1,1);let a=t.ray.intersectTriangle(jc,ca,Qc,!1,oa);if(a===null&&(tl(ca.set(-.5,.5,0),ro,o,so,s,r),_f.set(0,1),a=t.ray.intersectTriangle(jc,Qc,ca,!1,oa),a===null))return;let c=t.ray.origin.distanceTo(oa);c<t.near||c>t.far||e.push({distance:c,point:oa.clone(),uv:_o.getInterpolation(oa,jc,ca,Qc,Nm,_f,Um,new Tt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function tl(i,t,e,n,s,r){oo.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(aa.x=r*oo.x-s*oo.y,aa.y=s*oo.x+r*oo.y):aa.copy(oo),i.copy(t),i.x+=aa.x,i.y+=aa.y,i.applyMatrix4(H0)}var ls=new W,vf=new W,el=new W,nl=new W,Ca=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ls)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ls.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ls.copy(this.origin).addScaledVector(this.direction,e),ls.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){vf.copy(t).add(e).multiplyScalar(.5),el.copy(e).sub(t).normalize(),nl.copy(this.origin).sub(vf);let r=t.distanceTo(e)*.5,o=-this.direction.dot(el),a=nl.dot(this.direction),c=-nl.dot(el),l=nl.lengthSq(),h=Math.abs(1-o*o),f,u,d,p;if(h>0)if(f=o*c-a,u=o*a-c,p=r*h,f>=0)if(u>=-p)if(u<=p){let _=1/h;f*=_,u*=_,d=f*(f+o*u+2*a)+u*(o*f+u+2*c)+l}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;else u<=-p?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l):u<=p?(f=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(vf).addScaledVector(el,u),d}intersectSphere(t,e){if(t.radius<0)return null;ls.subVectors(t.center,this.origin);let n=ls.dot(this.direction),s=ls.dot(ls)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ls)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,d=t.z-o.z,p=e.x-o.x,_=e.y-o.y,m=e.z-o.z,x=n.x-o.x,y=n.y-o.y,S=n.z-o.z,M=Math.abs(c),C=Math.abs(l),b=Math.abs(h),g,v,A,w,N,I,L,U,k,B,G,$;if(M>=C&&M>=b?(A=c,I=f,k=p,$=x,c>=0?(g=l,v=h,w=u,N=d,L=_,U=m,B=y,G=S):(g=h,v=l,w=d,N=u,L=m,U=_,B=S,G=y)):C>=b?(A=l,I=u,k=_,$=y,l>=0?(g=h,v=c,w=d,N=f,L=m,U=p,B=S,G=x):(g=c,v=h,w=f,N=d,L=p,U=m,B=x,G=S)):(A=h,I=d,k=m,$=S,h>=0?(g=c,v=l,w=f,N=u,L=p,U=_,B=x,G=y):(g=l,v=c,w=u,N=f,L=_,U=p,B=y,G=x)),A===0)return null;let Z=g/A,K=v/A,ft=1/A,yt=w-Z*I,jt=N-K*I,H=L-Z*k,ct=U-K*k,mt=B-Z*$,_t=G-K*$,vt=mt*ct-_t*H,q=yt*_t-jt*mt,et=H*jt-ct*yt;if(s){if(vt<0||q<0||et<0)return null}else if((vt<0||q<0||et<0)&&(vt>0||q>0||et>0))return null;let Q=vt+q+et;if(Q===0)return null;let F=ft*(vt*I+q*k+et*$);return(Q>0?F<0:F>0)?null:this.at(F/Q,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ln=class extends Ei{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Fm=new Te,ur=new Ca,il=new us,Om=new W,sl=new W,rl=new W,ol=new W,km=new W,Bm=new W,zm=new W,al=new Tt,cl=new Tt,ll=new Tt,yf=new Ye,hl=new Ye,Gm=new W,ul=new W,ce=class extends Sn{constructor(t=new Fe,e=new Ln){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(o&&c){hl.setScalar(0);for(let l=0,h=o.length;l<h;l++){let f=c[l];f!==0&&(yf.fromBufferAttribute(o[l],e),a?hl.addScaledVector(yf,f):hl.addScaledVector(yf.sub(n),f))}n.add(hl)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),il.copy(n.boundingSphere),il.applyMatrix4(r),ur.copy(t.ray).recast(t.near),!(il.containsPoint(ur.origin)===!1&&(ur.intersectSphere(il,Om)===null||ur.origin.distanceToSquared(Om)>(t.far-t.near)**2))&&(Fm.copy(r).invert(),ur.copy(t.ray).applyMatrix4(Fm),!(n.boundingBox!==null&&ur.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ur)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=u.length;p<_;p++){let m=u[p],x=o[m.materialIndex],y=Math.max(m.start,d.start),S=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=y,C=S;M<C;M+=3){let b=a.getX(M),g=a.getX(M+1),v=a.getX(M+2);s=fl(this,x,t,n,l,h,f,b,g,v),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=p,x=_;m<x;m+=3){let y=a.getX(m),S=a.getX(m+1),M=a.getX(m+2);s=fl(this,o,t,n,l,h,f,y,S,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,_=u.length;p<_;p++){let m=u[p],x=o[m.materialIndex],y=Math.max(m.start,d.start),S=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let M=y,C=S;M<C;M+=3){let b=M,g=M+1,v=M+2;s=fl(this,x,t,n,l,h,f,b,g,v),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let m=p,x=_;m<x;m+=3){let y=m,S=m+1,M=m+2;s=fl(this,o,t,n,l,h,f,y,S,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function V_(i,t,e,n,s,r,o,a){let c;if(t.side===dn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Gs,a),c===null)return null;ul.copy(a),ul.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(ul);return l<e.near||l>e.far?null:{distance:l,point:ul.clone(),object:i}}function fl(i,t,e,n,s,r,o,a,c,l){i.getVertexAttribute("position",a,sl),i.getVertexAttribute("position",c,rl),i.getVertexAttribute("position",l,ol);let h=V_(i,t,e,n,sl,rl,ol,Gm);if(h){let f=new W;_o.getBarycoord(Gm,sl,rl,ol,f),s&&(i.getVertexAttribute("uv",a,al),i.getVertexAttribute("uv",c,cl),i.getVertexAttribute("uv",l,ll),h.uv=new Tt().addScaledVector(al,f.x).addScaledVector(cl,f.y).addScaledVector(ll,f.z)),r&&(i.getVertexAttribute("uv1",a,al),i.getVertexAttribute("uv1",c,cl),i.getVertexAttribute("uv1",l,ll),h.uv1=new Tt().addScaledVector(al,f.x).addScaledVector(cl,f.y).addScaledVector(ll,f.z)),o&&(i.getVertexAttribute("normal",a,km),i.getVertexAttribute("normal",c,Bm),i.getVertexAttribute("normal",l,zm),h.normal=new W().addScaledVector(km,f.x).addScaledVector(Bm,f.y).addScaledVector(zm,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new W,materialIndex:0};_o.getNormal(sl,rl,ol,u.normal),h.face=u,h.barycoord=f}return h}var Ds=class extends Vn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=en,h=en,f,u){super(null,o,a,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ns=class extends Ue{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ao=new Te,Vm=new Te,dl=[],Hm=new Gi,H_=new Te,la=new ce,ha=new us,An=class extends ce{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ns(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,H_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Gi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ao),Hm.copy(t.boundingBox).applyMatrix4(ao),this.boundingBox.union(Hm)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new us),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ao),ha.copy(t.boundingSphere).applyMatrix4(ao),this.boundingSphere.union(ha)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(la.geometry=this.geometry,la.material=this.material,la.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ha.copy(this.boundingSphere),ha.applyMatrix4(n),t.ray.intersectsSphere(ha)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ao),Vm.multiplyMatrices(n,ao),la.matrixWorld=Vm,la.raycast(t,dl);for(let o=0,a=dl.length;o<a;o++){let c=dl[o];c.instanceId=r,c.object=this,e.push(c)}dl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ns(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ds(new Float32Array(s*this.count),s,this.count,fh,ri));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},fr=new us,W_=new Tt(.5,.5),pl=new W,Us=class{constructor(t=new wi,e=new wi,n=new wi,s=new wi,r=new wi,o=new wi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=hi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],_=r[9],m=r[10],x=r[11],y=r[12],S=r[13],M=r[14],C=r[15];if(s[0].setComponents(l-o,d-h,x-p,C-y).normalize(),s[1].setComponents(l+o,d+h,x+p,C+y).normalize(),s[2].setComponents(l+a,d+f,x+_,C+S).normalize(),s[3].setComponents(l-a,d-f,x-_,C-S).normalize(),n)s[4].setComponents(c,u,m,M).normalize(),s[5].setComponents(l-c,d-u,x-m,C-M).normalize();else if(s[4].setComponents(l-c,d-u,x-m,C-M).normalize(),e===hi)s[5].setComponents(l+c,d+u,x+m,C+M).normalize();else if(e===po)s[5].setComponents(c,u,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),fr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),fr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(fr)}intersectsSprite(t){fr.center.set(0,0,0);let e=W_.distanceTo(t.center);return fr.radius=.7071067811865476+e,fr.applyMatrix4(t.matrixWorld),this.intersectsSphere(fr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(pl.x=s.normal.x>0?t.max.x:t.min.x,pl.y=s.normal.y>0?t.max.y:t.min.y,pl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(pl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Wm=new Te,kl=class i{constructor(){this.coordinateSystem=hi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Wm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Us),n[s].setFromProjectionMatrix(Wm,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Us),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Bl=class extends Ei{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Xm=new Te,Rf=new Ca,ml=new us,gl=new W,Ra=class extends Sn{constructor(t=new Fe,e=new Bl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ml.copy(n.boundingSphere),ml.applyMatrix4(s),ml.radius+=r,t.ray.intersectsSphere(ml)===!1)return;Xm.copy(s).invert(),Rf.copy(t.ray).applyMatrix4(Xm);let a=r/s.getMaxScaleOnAxis(),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){let u=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=u,_=d;p<_;p++){let m=l.getX(p);gl.fromBufferAttribute(f,m),qm(gl,m,c,s,t,e,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let p=u,_=d;p<_;p++)gl.fromBufferAttribute(f,p),qm(gl,p,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function qm(i,t,e,n,s,r,o){let a=Rf.distanceSqToPoint(i);if(a<e){let c=new W;Rf.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Pa=class extends Vn{constructor(t=[],e=ms,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Vi=class extends Vn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var fs=class extends Vn{constructor(t,e,n=Ai,s,r,o,a=en,c=en,l,h=Bi,f=1){if(h!==Bi&&h!==qi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new go(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ia=class extends fs{constructor(t,e=Ai,n=ms,s,r,o=en,a=en,c,l=Bi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},La=class extends Vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ae=class i extends Fe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new _e(l,3)),this.setAttribute("normal",new _e(h,3)),this.setAttribute("uv",new _e(f,2));function p(_,m,x,y,S,M,C,b,g,v,A){let w=M/g,N=C/v,I=M/2,L=C/2,U=b/2,k=g+1,B=v+1,G=0,$=0,Z=new W;for(let K=0;K<B;K++){let ft=K*N-L;for(let yt=0;yt<k;yt++){let jt=yt*w-I;Z[_]=jt*y,Z[m]=ft*S,Z[x]=U,l.push(Z.x,Z.y,Z.z),Z[_]=0,Z[m]=0,Z[x]=b>0?1:-1,h.push(Z.x,Z.y,Z.z),f.push(yt/g),f.push(1-K/v),G+=1}}for(let K=0;K<v;K++)for(let ft=0;ft<g;ft++){let yt=u+ft+k*K,jt=u+ft+k*(K+1),H=u+(ft+1)+k*(K+1),ct=u+(ft+1)+k*K;c.push(yt,jt,ct),c.push(jt,H,ct),$+=6}a.addGroup(d,$,A),d+=$,u+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Da=class i extends Fe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new W,h=new Tt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new _e(o,3)),this.setAttribute("normal",new _e(a,3)),this.setAttribute("uv",new _e(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Re=class i extends Fe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,_=[],m=n/2,x=0;y(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new _e(f,3)),this.setAttribute("normal",new _e(u,3)),this.setAttribute("uv",new _e(d,2));function y(){let M=new W,C=new W,b=0,g=(e-t)/n;for(let v=0;v<=r;v++){let A=[],w=v/r,N=w*(e-t)+t;for(let I=0;I<=s;I++){let L=I/s,U=L*c+a,k=Math.sin(U),B=Math.cos(U);C.x=N*k,C.y=-w*n+m,C.z=N*B,f.push(C.x,C.y,C.z),M.set(k,g,B).normalize(),u.push(M.x,M.y,M.z),d.push(L,1-w),A.push(p++)}_.push(A)}for(let v=0;v<s;v++)for(let A=0;A<r;A++){let w=_[A][v],N=_[A+1][v],I=_[A+1][v+1],L=_[A][v+1];(t>0||A!==0)&&(h.push(w,N,L),b+=3),(e>0||A!==r-1)&&(h.push(N,I,L),b+=3)}l.addGroup(x,b,0),x+=b}function S(M){let C=p,b=new Tt,g=new W,v=0,A=M===!0?t:e,w=M===!0?1:-1;for(let I=1;I<=s;I++)f.push(0,m*w,0),u.push(0,w,0),d.push(.5,.5),p++;let N=p;for(let I=0;I<=s;I++){let U=I/s*c+a,k=Math.cos(U),B=Math.sin(U);g.x=A*B,g.y=m*w,g.z=A*k,f.push(g.x,g.y,g.z),u.push(0,w,0),b.x=k*.5+.5,b.y=B*.5*w+.5,d.push(b.x,b.y),p++}for(let I=0;I<s;I++){let L=C+I,U=N+I;M===!0?h.push(U,U+1,L):h.push(U+1,U,L),v+=3}l.addGroup(x,v,M===!0?1:2),x+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Fs=class i extends Re{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Na=class i extends Fe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new _e(r,3)),this.setAttribute("normal",new _e(r.slice(),3)),this.setAttribute("uv",new _e(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let S=new W,M=new W,C=new W;for(let b=0;b<e.length;b+=3)d(e[b+0],S),d(e[b+1],M),d(e[b+2],C),c(S,M,C,y)}function c(y,S,M,C){let b=C+1,g=[];for(let v=0;v<=b;v++){g[v]=[];let A=y.clone().lerp(M,v/b),w=S.clone().lerp(M,v/b),N=b-v;for(let I=0;I<=N;I++)I===0&&v===b?g[v][I]=A:g[v][I]=A.clone().lerp(w,I/N)}for(let v=0;v<b;v++)for(let A=0;A<2*(b-v)-1;A++){let w=Math.floor(A/2);A%2===0?(u(g[v][w+1]),u(g[v+1][w]),u(g[v][w])):(u(g[v][w+1]),u(g[v+1][w+1]),u(g[v+1][w]))}}function l(y){let S=new W;for(let M=0;M<r.length;M+=3)S.x=r[M+0],S.y=r[M+1],S.z=r[M+2],S.normalize().multiplyScalar(y),r[M+0]=S.x,r[M+1]=S.y,r[M+2]=S.z}function h(){let y=new W;for(let S=0;S<r.length;S+=3){y.x=r[S+0],y.y=r[S+1],y.z=r[S+2];let M=m(y)/2/Math.PI+.5,C=x(y)/Math.PI+.5;o.push(M,1-C)}p(),f()}function f(){for(let y=0;y<o.length;y+=6){let S=o[y+0],M=o[y+2],C=o[y+4],b=Math.max(S,M,C),g=Math.min(S,M,C);b>.9&&g<.1&&(S<.2&&(o[y+0]+=1),M<.2&&(o[y+2]+=1),C<.2&&(o[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function d(y,S){let M=y*3;S.x=t[M+0],S.y=t[M+1],S.z=t[M+2]}function p(){let y=new W,S=new W,M=new W,C=new W,b=new Tt,g=new Tt,v=new Tt;for(let A=0,w=0;A<r.length;A+=9,w+=6){y.set(r[A+0],r[A+1],r[A+2]),S.set(r[A+3],r[A+4],r[A+5]),M.set(r[A+6],r[A+7],r[A+8]),b.set(o[w+0],o[w+1]),g.set(o[w+2],o[w+3]),v.set(o[w+4],o[w+5]),C.copy(y).add(S).add(M).divideScalar(3);let N=m(C);_(b,w+0,y,N),_(g,w+2,S,N),_(v,w+4,M,N)}}function _(y,S,M,C){C<0&&y.x===1&&(o[S]=y.x-1),M.x===0&&M.z===0&&(o[S]=C/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function x(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var ii=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){fe("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Tt:new W);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new W,s=[],r=[],o=[],a=new W,c=new Te;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new W)}r[0]=new W,o[0]=new W;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(be(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(be(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},yo=class extends ii{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Tt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,d=l-this.aY;c=u*h-d*f+this.aX,l=u*f+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},zl=class extends yo{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function dd(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+f)+(c-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Ym=new W,$m=new W,Mf=new dd,Sf=new dd,bf=new dd,Gl=class extends ii{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new W){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:($m.subVectors(s[0],s[1]).add(s[0]),l=$m);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ym.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ym),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),Mf.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,p,_,m),Sf.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,p,_,m),bf.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,p,_,m)}else this.curveType==="catmullrom"&&(Mf.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),Sf.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),bf.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return n.set(Mf.calc(c),Sf.calc(c),bf.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new W().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Zm(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function X_(i,t){let e=1-i;return e*e*t}function q_(i,t){return 2*(1-i)*i*t}function Y_(i,t){return i*i*t}function pa(i,t,e,n){return X_(i,t)+q_(i,e)+Y_(i,n)}function $_(i,t){let e=1-i;return e*e*e*t}function Z_(i,t){let e=1-i;return 3*e*e*i*t}function J_(i,t){return 3*(1-i)*i*i*t}function K_(i,t){return i*i*i*t}function ma(i,t,e,n,s){return $_(i,t)+Z_(i,e)+J_(i,n)+K_(i,s)}var Ua=class extends ii{constructor(t=new Tt,e=new Tt,n=new Tt,s=new Tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Tt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ma(t,s.x,r.x,o.x,a.x),ma(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Vl=class extends ii{constructor(t=new W,e=new W,n=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new W){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ma(t,s.x,r.x,o.x,a.x),ma(t,s.y,r.y,o.y,a.y),ma(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Fa=class extends ii{constructor(t=new Tt,e=new Tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Tt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Hl=class extends ii{constructor(t=new W,e=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new W){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Oa=class extends ii{constructor(t=new Tt,e=new Tt,n=new Tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Tt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(pa(t,s.x,r.x,o.x),pa(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wl=class extends ii{constructor(t=new W,e=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new W){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(pa(t,s.x,r.x,o.x),pa(t,s.y,r.y,o.y),pa(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ka=class extends ii{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Tt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Zm(a,c.x,l.x,h.x,f.x),Zm(a,c.y,l.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Tt().fromArray(s))}return this}},Pf=Object.freeze({__proto__:null,ArcCurve:zl,CatmullRomCurve3:Gl,CubicBezierCurve:Ua,CubicBezierCurve3:Vl,EllipseCurve:yo,LineCurve:Fa,LineCurve3:Hl,QuadraticBezierCurve:Oa,QuadraticBezierCurve3:Wl,SplineCurve:ka}),Xl=class extends ii{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Pf[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Pf[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ba=class extends Xl{constructor(t){super(),this.type="Path",this.currentPoint=new Tt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Fa(this.currentPoint.clone(),new Tt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Oa(this.currentPoint.clone(),new Tt(t,e),new Tt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Ua(this.currentPoint.clone(),new Tt(t,e),new Tt(n,s),new Tt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ka(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new yo(t,e,n,s,r,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Hi=class extends Ba{constructor(t){super(t),this.uuid=xs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ba().fromJSON(s))}return this}};function j_(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=W0(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=iv(i,t,r,e)),i.length>80*e){a=i[0],c=i[1];let h=a,f=c;for(let u=e;u<s;u+=e){let d=i[u],p=i[u+1];d<a&&(a=d),p<c&&(c=p),d>h&&(h=d),p>f&&(f=p)}l=Math.max(h-a,f-c),l=l!==0?32767/l:0}return za(r,o,e,a,c,l,0),o}function W0(i,t,e,n,s){let r;if(s===pv(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Jm(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Jm(o/n|0,i[o],i[o+1],r);return r&&Mo(r,r.next)&&(Va(r),r=r.next),r}function gr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Mo(e,e.next)||tn(e.prev,e,e.next)===0)){if(Va(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function za(i,t,e,n,s,r,o){if(!i)return;!o&&r&&cv(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?tv(i,n,s,r):Q_(i)){t.push(c.i,i.i,l.i),Va(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=ev(gr(i),t),za(i,t,e,n,s,r,2)):o===2&&nv(i,t,e,n,s,r):za(gr(i),t,e,n,s,r,1);break}}}function Q_(i){let t=i.prev,e=i,n=i.next;if(tn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),f=Math.min(a,c,l),u=Math.max(s,r,o),d=Math.max(a,c,l),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&ua(s,a,r,c,o,l,p.x,p.y)&&tn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function tv(i,t,e,n){let s=i.prev,r=i,o=i.next;if(tn(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,f=r.y,u=o.y,d=Math.min(a,c,l),p=Math.min(h,f,u),_=Math.max(a,c,l),m=Math.max(h,f,u),x=If(d,p,t,e,n),y=If(_,m,t,e,n),S=i.prevZ,M=i.nextZ;for(;S&&S.z>=x&&M&&M.z<=y;){if(S.x>=d&&S.x<=_&&S.y>=p&&S.y<=m&&S!==s&&S!==o&&ua(a,h,c,f,l,u,S.x,S.y)&&tn(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=d&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&ua(a,h,c,f,l,u,M.x,M.y)&&tn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=x;){if(S.x>=d&&S.x<=_&&S.y>=p&&S.y<=m&&S!==s&&S!==o&&ua(a,h,c,f,l,u,S.x,S.y)&&tn(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=y;){if(M.x>=d&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&ua(a,h,c,f,l,u,M.x,M.y)&&tn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function ev(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Mo(n,s)&&q0(n,e,e.next,s)&&Ga(n,s)&&Ga(s,n)&&(t.push(n.i,e.i,s.i),Va(e),Va(e.next),e=i=s),e=e.next}while(e!==i);return gr(e)}function nv(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&uv(o,a)){let c=Y0(o,a);o=gr(o,o.next),c=gr(c,c.next),za(o,t,e,n,s,r,0),za(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function iv(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=W0(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(hv(l))}s.sort(sv);for(let r=0;r<s.length;r++)e=rv(s[r],e);return e}function sv(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function rv(i,t){let e=ov(i,t);if(!e)return t;let n=Y0(e,i);return gr(n,n.next),gr(e,e.next)}function ov(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Mo(i,e))return e;do{if(Mo(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&X0(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);Ga(e,i)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&av(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function av(i,t){return tn(i.prev,i,t.prev)<0&&tn(t.next,i,i.next)<0}function cv(i,t,e,n){let s=i;do s.z===0&&(s.z=If(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,lv(s)}function lv(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function If(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function hv(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function X0(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function ua(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&X0(i,t,e,n,s,r,o,a)}function uv(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!fv(i,t)&&(Ga(i,t)&&Ga(t,i)&&dv(i,t)&&(tn(i.prev,i,t.prev)||tn(i,t.prev,t))||Mo(i,t)&&tn(i.prev,i,i.next)>0&&tn(t.prev,t,t.next)>0)}function tn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Mo(i,t){return i.x===t.x&&i.y===t.y}function q0(i,t,e,n){let s=_l(tn(i,t,e)),r=_l(tn(i,t,n)),o=_l(tn(e,n,i)),a=_l(tn(e,n,t));return!!(s!==r&&o!==a||s===0&&xl(i,e,t)||r===0&&xl(i,n,t)||o===0&&xl(e,i,n)||a===0&&xl(e,t,n))}function xl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function _l(i){return i>0?1:i<0?-1:0}function fv(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&q0(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ga(i,t){return tn(i.prev,i,i.next)<0?tn(i,t,i.next)>=0&&tn(i,i.prev,t)>=0:tn(i,t,i.prev)<0||tn(i,i.next,t)<0}function dv(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Y0(i,t){let e=Lf(i.i,i.x,i.y),n=Lf(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Jm(i,t,e,n){let s=Lf(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Va(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Lf(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function pv(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Df=class{static triangulate(t,e,n=2){return j_(t,e,n)}},dr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Km(t),jm(n,t);let o=t.length;e.forEach(Km);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,jm(n,e[c]);let a=Df.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Km(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function jm(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Os=class i extends Fe{constructor(t=new Hi([new Tt(.5,.5),new Tt(-.5,.5),new Tt(-.5,-.5),new Tt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new _e(s,3)),this.setAttribute("uv",new _e(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:mv,S,M=!1,C,b,g,v;if(x){S=x.getSpacedPoints(h),M=!0,u=!1;let R=x.isCatmullRomCurve3?x.closed:!1;C=x.computeFrenetFrames(h,R),b=new W,g=new W,v=new W}u||(m=0,d=0,p=0,_=0);let A=a.extractPoints(l),w=A.shape,N=A.holes;!dr.isClockWise(w)&&(w=w.reverse());for(let R=0,O=N.length;R<O;R++){let z=N[R];dr.isClockWise(z)&&(N[R]=z.reverse())}function L(R){let z=10000000000000001e-36,j=R[0];for(let ot=1;ot<=R.length;ot++){let Et=ot%R.length,wt=R[Et],Rt=wt.x-j.x,st=wt.y-j.y,gt=Rt*Rt+st*st,D=Math.max(Math.abs(wt.x),Math.abs(wt.y),Math.abs(j.x),Math.abs(j.y)),Xt=z*D*D;if(gt<=Xt){R.splice(Et,1),ot--;continue}j=wt}}L(w),N.forEach(L);let U=N.length,k=w;for(let R=0;R<U;R++){let O=N[R];w=w.concat(O)}function B(R,O,z){return O||ue("ExtrudeGeometry: vec does not exist"),R.clone().addScaledVector(O,z)}let G=w.length;function $(R,O,z){let j,ot,Et,wt=R.x-O.x,Rt=R.y-O.y,st=z.x-R.x,gt=z.y-R.y,D=wt*wt+Rt*Rt,Xt=wt*gt-Rt*st;if(Math.abs(Xt)>Number.EPSILON){let Pt=Math.sqrt(D),$t=Math.sqrt(st*st+gt*gt),xt=O.x-Rt/Pt,te=O.y+wt/Pt,Nt=z.x-gt/$t,Ht=z.y+st/$t,P=((Nt-xt)*gt-(Ht-te)*st)/(wt*gt-Rt*st);j=xt+wt*P-R.x,ot=te+Rt*P-R.y;let T=j*j+ot*ot;if(T<=2)return new Tt(j,ot);Et=Math.sqrt(T/2)}else{let Pt=!1;wt>Number.EPSILON?st>Number.EPSILON&&(Pt=!0):wt<-Number.EPSILON?st<-Number.EPSILON&&(Pt=!0):Math.sign(Rt)===Math.sign(gt)&&(Pt=!0),Pt?(j=-Rt,ot=wt,Et=Math.sqrt(D)):(j=wt,ot=Rt,Et=Math.sqrt(D/2))}return new Tt(j/Et,ot/Et)}let Z=[];for(let R=0,O=k.length,z=O-1,j=R+1;R<O;R++,z++,j++)z===O&&(z=0),j===O&&(j=0),Z[R]=$(k[R],k[z],k[j]);let K=[],ft,yt=Z.concat();for(let R=0,O=U;R<O;R++){let z=N[R];ft=[];for(let j=0,ot=z.length,Et=ot-1,wt=j+1;j<ot;j++,Et++,wt++)Et===ot&&(Et=0),wt===ot&&(wt=0),ft[j]=$(z[j],z[Et],z[wt]);K.push(ft),yt=yt.concat(ft)}let jt;if(m===0)jt=dr.triangulateShape(k,N);else{let R=[],O=[];for(let z=0;z<m;z++){let j=z/m,ot=d*Math.cos(j*Math.PI/2),Et=p*Math.sin(j*Math.PI/2)+_;for(let wt=0,Rt=k.length;wt<Rt;wt++){let st=B(k[wt],Z[wt],Et);q(st.x,st.y,-ot),j===0&&R.push(st)}for(let wt=0,Rt=U;wt<Rt;wt++){let st=N[wt];ft=K[wt];let gt=[];for(let D=0,Xt=st.length;D<Xt;D++){let Pt=B(st[D],ft[D],Et);q(Pt.x,Pt.y,-ot),j===0&&gt.push(Pt)}j===0&&O.push(gt)}}jt=dr.triangulateShape(R,O)}let H=jt.length,ct=p+_;for(let R=0;R<G;R++){let O=u?B(w[R],yt[R],ct):w[R];M?(g.copy(C.normals[0]).multiplyScalar(O.x),b.copy(C.binormals[0]).multiplyScalar(O.y),v.copy(S[0]).add(g).add(b),q(v.x,v.y,v.z)):q(O.x,O.y,0)}for(let R=1;R<=h;R++)for(let O=0;O<G;O++){let z=u?B(w[O],yt[O],ct):w[O];M?(g.copy(C.normals[R]).multiplyScalar(z.x),b.copy(C.binormals[R]).multiplyScalar(z.y),v.copy(S[R]).add(g).add(b),q(v.x,v.y,v.z)):q(z.x,z.y,f/h*R)}for(let R=m-1;R>=0;R--){let O=R/m,z=d*Math.cos(O*Math.PI/2),j=p*Math.sin(O*Math.PI/2)+_;for(let ot=0,Et=k.length;ot<Et;ot++){let wt=B(k[ot],Z[ot],j);q(wt.x,wt.y,f+z)}for(let ot=0,Et=N.length;ot<Et;ot++){let wt=N[ot];ft=K[ot];for(let Rt=0,st=wt.length;Rt<st;Rt++){let gt=B(wt[Rt],ft[Rt],j);M?q(gt.x,gt.y+S[h-1].y,S[h-1].x+z):q(gt.x,gt.y,f+z)}}}mt(),_t();function mt(){let R=s.length/3;if(u){let O=0,z=G*O;for(let j=0;j<H;j++){let ot=jt[j];et(ot[2]+z,ot[1]+z,ot[0]+z)}O=h+m*2,z=G*O;for(let j=0;j<H;j++){let ot=jt[j];et(ot[0]+z,ot[1]+z,ot[2]+z)}}else{for(let O=0;O<H;O++){let z=jt[O];et(z[2],z[1],z[0])}for(let O=0;O<H;O++){let z=jt[O];et(z[0]+G*h,z[1]+G*h,z[2]+G*h)}}n.addGroup(R,s.length/3-R,0)}function _t(){let R=s.length/3,O=0;vt(k,O),O+=k.length;for(let z=0,j=N.length;z<j;z++){let ot=N[z];vt(ot,O),O+=ot.length}n.addGroup(R,s.length/3-R,1)}function vt(R,O){let z=R.length;for(;--z>=0;){let j=z,ot=z-1;ot<0&&(ot=R.length-1);for(let Et=0,wt=h+m*2;Et<wt;Et++){let Rt=G*Et,st=G*(Et+1),gt=O+j+Rt,D=O+ot+Rt,Xt=O+ot+st,Pt=O+j+st;Q(gt,D,Xt,Pt)}}}function q(R,O,z){c.push(R),c.push(O),c.push(z)}function et(R,O,z){F(R),F(O),F(z);let j=s.length/3,ot=y.generateTopUV(n,s,j-3,j-2,j-1);X(ot[0]),X(ot[1]),X(ot[2])}function Q(R,O,z,j){F(R),F(O),F(j),F(O),F(z),F(j);let ot=s.length/3,Et=y.generateSideWallUV(n,s,ot-6,ot-3,ot-2,ot-1);X(Et[0]),X(Et[1]),X(Et[3]),X(Et[1]),X(Et[2]),X(Et[3])}function F(R){s.push(c[R*3+0]),s.push(c[R*3+1]),s.push(c[R*3+2])}function X(R){r.push(R.x),r.push(R.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return gv(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Pf[s.type]().fromJSON(s)),new i(n,t.options)}},mv={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new Tt(r,o),new Tt(a,c),new Tt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],d=t[s*3+1],p=t[s*3+2],_=t[r*3],m=t[r*3+1],x=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Tt(o,1-c),new Tt(l,1-f),new Tt(u,1-p),new Tt(_,1-x)]:[new Tt(a,1-c),new Tt(h,1-f),new Tt(d,1-p),new Tt(m,1-x)]}};function gv(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ds=class i extends Na{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var xr=class i extends Na{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},on=class i extends Fe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,f=t/a,u=e/c,d=[],p=[],_=[],m=[];for(let x=0;x<h;x++){let y=x*u-o;for(let S=0;S<l;S++){let M=S*f-r;p.push(M,-y,0),_.push(0,0,1),m.push(S/a),m.push(1-x/c)}}for(let x=0;x<c;x++)for(let y=0;y<a;y++){let S=y+l*x,M=y+l*(x+1),C=y+1+l*(x+1),b=y+1+l*x;d.push(S,M,b),d.push(M,C,b)}this.setIndex(d),this.setAttribute("position",new _e(p,3)),this.setAttribute("normal",new _e(_,3)),this.setAttribute("uv",new _e(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ha=class i extends Fe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new W,u=new W,d=[],p=[],_=[],m=[];for(let x=0;x<=n;x++){let y=[],S=x/n,M=o+S*a,C=t*Math.cos(M),b=Math.sqrt(t*t-C*C),g=0;x===0&&o===0?g=.5/e:x===n&&c===Math.PI&&(g=-.5/e);for(let v=0;v<=e;v++){let A=v/e,w=s+A*r;f.x=-b*Math.cos(w),f.y=C,f.z=b*Math.sin(w),p.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),m.push(A+g,1-S),y.push(l++)}h.push(y)}for(let x=0;x<n;x++)for(let y=0;y<e;y++){let S=h[x][y+1],M=h[x][y],C=h[x+1][y],b=h[x+1][y+1];(x!==0||o>0)&&d.push(S,M,b),(x!==n-1||c<Math.PI)&&d.push(M,C,b)}this.setIndex(d),this.setAttribute("position",new _e(p,3)),this.setAttribute("normal",new _e(_,3)),this.setAttribute("uv",new _e(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function wr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Qm(s))s.isRenderTargetTexture?(fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Qm(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Dn(i){let t={};for(let e=0;e<i.length;e++){let n=wr(i[e]);for(let s in n)t[s]=n[s]}return t}function Qm(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function xv(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function pd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ce.workingColorSpace}var $0={clone:wr,merge:Dn},_v=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ke=class extends Ei{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_v,this.fragmentShader=vv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=wr(t.uniforms),this.uniformsGroups=xv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Zt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Tt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new W().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ye().fromArray(s.value);break;case"m3":this.uniforms[n].value=new xe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Te().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ql=class extends ke{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Wi=class extends Ei{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sc,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var $e=class extends Ei{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sc,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=ah,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Yl=class extends Ei{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=P0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},$l=class extends Ei{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function co(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function vl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ks=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Zl=class extends ks{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ef,endingEnd:Ef}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Af:r=t,a=2*e-n;break;case Cf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Af:o=t,c=2*n-e;break;case Cf:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),_=p*p,m=_*p,x=-u*m+2*u*_-u*p,y=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*p+1,S=(-1-d)*m+(1.5+d)*_+.5*p,M=d*m-d*_;for(let C=0;C!==a;++C)r[C]=x*o[h+C]+y*o[l+C]+S*o[c+C]+M*o[f+C];return r}},Jl=class extends ks{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*f+o[c+u]*h;return r}},Kl=class extends ks{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},jl=class extends ks{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(n-e)/(s-e),_=1-p;for(let m=0;m!==a;++m)r[m]=o[l+m]*_+o[c+m]*p;return r}let u=a*2,d=t-1;for(let p=0;p!==a;++p){let _=o[l+p],m=o[c+p],x=d*u+p*2,y=f[x],S=f[x+1],M=t*u+p*2,C=h[M],b=h[M+1],g=Mv(n,e,y,C,s);r[p]=Z0(g,_,S,b,m)}return r}};function Z0(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function yv(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Mv(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Z0(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=yv(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var si=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=co(e,this.TimeBufferType),this.values=co(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:co(t.times,Array),values:co(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),vl(t.settings)&&(n.settings={inTangents:co(t.settings.inTangents,Array),outTangents:co(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Kl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Jl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new jl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ga:e=this.InterpolantFactoryMethodDiscrete;break;case Dl:e=this.InterpolantFactoryMethodLinear;break;case bl:e=this.InterpolantFactoryMethodSmooth;break;case wf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return fe("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ga;case this.InterpolantFactoryMethodLinear:return Dl;case this.InterpolantFactoryMethodSmooth:return bl;case this.InterpolantFactoryMethodBezier:return wf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;vl(this.settings)&&(t0(this.settings.inTangents,t),t0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;vl(this.settings)&&(e0(this.settings.inTangents,t),e0(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ue("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ue("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){ue("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){ue("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&l_(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){ue("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===bl,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let f=a*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){let _=e[f+p];if(_!==e[u+p]||_!==e[d+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,vl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function t0(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function e0(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}si.prototype.ValueTypeName="";si.prototype.TimeBufferType=Float32Array;si.prototype.ValueBufferType=Float32Array;si.prototype.DefaultInterpolation=Dl;var Bs=class extends si{constructor(t,e,n){super(t,e,n)}};Bs.prototype.ValueTypeName="bool";Bs.prototype.ValueBufferType=Array;Bs.prototype.DefaultInterpolation=ga;Bs.prototype.InterpolantFactoryMethodLinear=void 0;Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ql=class extends si{constructor(t,e,n,s){super(t,e,n,s)}};Ql.prototype.ValueTypeName="color";var th=class extends si{constructor(t,e,n,s){super(t,e,n,s)}};th.prototype.ValueTypeName="number";var eh=class extends ks{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)qe.slerpFlat(r,0,o,l-a,o,l,c);return r}},Wa=class extends si{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new eh(this.times,this.values,this.getValueSize(),t)}};Wa.prototype.ValueTypeName="quaternion";Wa.prototype.InterpolantFactoryMethodSmooth=void 0;var zs=class extends si{constructor(t,e,n){super(t,e,n)}};zs.prototype.ValueTypeName="string";zs.prototype.ValueBufferType=Array;zs.prototype.DefaultInterpolation=ga;zs.prototype.InterpolantFactoryMethodLinear=void 0;zs.prototype.InterpolantFactoryMethodSmooth=void 0;var nh=class extends si{constructor(t,e,n,s){super(t,e,n,s)}};nh.prototype.ValueTypeName="vector";var ih=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let d=l[f],p=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},J0=new ih,sh=class{constructor(t){this.manager=t!==void 0?t:J0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};sh.DEFAULT_MATERIAL_NAME="__DEFAULT";var _r=class extends Sn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Xa=class extends _r{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Tf=new Te,n0=new W,i0=new W,So=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Tt(512,512),this.mapType=qn,this.map=null,this.mapPass=null,this.matrix=new Te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Us,this._frameExtents=new Tt(1,1),this._viewportCount=1,this._viewports=[new Ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;n0.setFromMatrixPosition(t.matrixWorld),e.position.copy(n0),i0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(i0),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Tf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Tf,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===po||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(Tf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},yl=new W,Ml=new qe,Fi=new W,qa=class extends Sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Te,this.projectionMatrix=new Te,this.projectionMatrixInverse=new Te,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(yl,Ml,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yl,Ml,Fi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(yl,Ml,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yl,Ml,Fi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Is=new W,s0=new Tt,r0=new Tt,En=class extends qa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=mr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(fa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return mr*2*Math.atan(Math.tan(fa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Is.x,Is.y).multiplyScalar(-t/Is.z),Is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Is.x,Is.y).multiplyScalar(-t/Is.z)}getViewSize(t,e){return this.getViewBounds(t,s0,r0),e.subVectors(r0,s0)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(fa*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Nf=class extends So{constructor(){super(new En(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=mr*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Ya=class extends _r{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.target=new Sn,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Nf}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},Uf=class extends So{constructor(){super(new En(90,1,.5,500)),this.isPointLightShadow=!0}},$a=class extends _r{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Uf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},vr=class extends qa{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ff=class extends So{constructor(){super(new vr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Za=class extends _r{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.target=new Sn,this.shadow=new Ff}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var lo=-90,ho=1,bo=class extends Sn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new En(lo,ho,t,e);s.layers=this.layers,this.add(s);let r=new En(lo,ho,t,e);r.layers=this.layers,this.add(r);let o=new En(lo,ho,t,e);o.layers=this.layers,this.add(o);let a=new En(lo,ho,t,e);a.layers=this.layers,this.add(a);let c=new En(lo,ho,t,e);c.layers=this.layers,this.add(c);let l=new En(lo,ho,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===hi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===po)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},rh=class extends En{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var md="\\[\\]\\.:\\/",Sv=new RegExp("["+md+"]","g"),gd="[^"+md+"]",bv="[^"+md.replace("\\.","")+"]",Tv=/((?:WC+[\/:])*)/.source.replace("WC",gd),wv=/(WCOD+)?/.source.replace("WCOD",bv),Ev=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gd),Av=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gd),Cv=new RegExp("^"+Tv+wv+Ev+Av+"$"),Rv=["material","materials","bones","map"],Sl=["__proto__","constructor","prototype"],Of=class{constructor(t,e,n){let s=n||Je.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Je=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Sv,"")}static parseTrackName(t){let e=Cv.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Rv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){fe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Sl.includes(n)||Sl.includes(e.objectIndex)||Sl.includes(s)||Sl.includes(r)){ue("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ue("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ue("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ue("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ue("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){ue("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;ue("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){ue("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Je.Composite=Of;Je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Je.prototype.GetterByBindingType=[Je.prototype._getValue_direct,Je.prototype._getValue_array,Je.prototype._getValue_arrayElement,Je.prototype._getValue_toArray];Je.prototype.SetterByBindingTypeAndVersioning=[[Je.prototype._setValue_direct,Je.prototype._setValue_direct_setNeedsUpdate,Je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_array,Je.prototype._setValue_array_setNeedsUpdate,Je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_arrayElement,Je.prototype._setValue_arrayElement_setNeedsUpdate,Je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_fromArray,Je.prototype._setValue_fromArray_setNeedsUpdate,Je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var PT=new Float32Array(1);var Sd=class Sd{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Sd.prototype.isMatrix2=!0;var kf=Sd;function xd(i,t,e,n){let s=Pv(n);switch(e){case id:return i*t;case fh:return i*t/s.components*s.byteLength;case dh:return i*t/s.components*s.byteLength;case Hs:return i*t*2/s.components*s.byteLength;case ph:return i*t*2/s.components*s.byteLength;case sd:return i*t*3/s.components*s.byteLength;case Ci:return i*t*4/s.components*s.byteLength;case mh:return i*t*4/s.components*s.byteLength;case ja:case Qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case tc:case ec:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xh:case vh:return Math.max(i,16)*Math.max(t,8)/4;case gh:case _h:return Math.max(i,8)*Math.max(t,8)/2;case yh:case Mh:case bh:case Th:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Sh:case nc:case wh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Eh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ah:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ch:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Rh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ph:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ih:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Lh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Dh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Nh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Uh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Fh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Oh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case kh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Bh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case zh:case Gh:case Vh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Hh:case Wh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ic:case Xh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Pv(i){switch(i){case qn:case Qf:return{byteLength:1,components:1};case Eo:case td:case Yn:return{byteLength:2,components:1};case hh:case uh:return{byteLength:2,components:4};case Ai:case lh:case ri:return{byteLength:4,components:1};case ed:case nd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function _g(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Lv(i){let t=new WeakMap;function e(c,l){let h=c.array,f=c.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,h,f),c.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,l,h){let f=l.array,u=l.updateRanges;if(i.bindBuffer(h,c),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let p=1;p<u.length;p++){let _=u[d],m=u[p];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++d,u[d]=m)}u.length=d+1;for(let p=0,_=u.length;p<_;p++){let m=u[p];i.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(i.deleteBuffer(l.buffer),t.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let f=t.get(c);(!f||f.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,e(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:o,update:a}}var Dv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nv=`#ifdef USE_ALPHAHASH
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
#endif`,Uv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ov=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bv=`#ifdef USE_AOMAP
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
#endif`,zv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gv=`#ifdef USE_BATCHING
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
#endif`,Vv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qv=`#ifdef USE_IRIDESCENCE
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
#endif`,Yv=`#ifdef USE_BUMPMAP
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
#endif`,$v=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Qv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ty=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ey=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ny=`#define PI 3.141592653589793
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
} // validated`,iy=`vec3 transformedNormal = objectNormal;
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
#endif`,sy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ry=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,oy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ay=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cy="gl_FragColor = linearToOutputTexel( gl_FragColor );",ly=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hy=`#ifdef USE_ENVMAP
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
#endif`,uy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,fy=`#ifdef USE_ENVMAP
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
#endif`,dy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,py=`#ifdef USE_ENVMAP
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
#endif`,my=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_y=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vy=`#ifdef USE_GRADIENTMAP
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
}`,yy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,My=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,by=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ty=`#ifdef USE_ANISOTROPY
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
#endif`,wy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ey=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ay=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ry=`PhysicalMaterial material;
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
#endif`,Py=`uniform sampler2D dfgLUT;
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
}`,Iy=`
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
#endif`,Ly=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ny=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Uy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Oy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ky=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,By=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vy=`#if defined( USE_POINTS_UV )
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
#endif`,Hy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qy=`#if defined( USE_MORPHCOLORS )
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
#endif`,Yy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$y=`#ifdef USE_MORPHTARGETS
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
#endif`,Zy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ky=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,e1=`#ifdef USE_NORMALMAP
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
#endif`,n1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,i1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,s1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,r1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,o1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,a1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,c1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,l1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,h1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,u1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,f1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,d1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,p1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,g1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,x1=`float getShadowMask() {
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
}`,_1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,v1=`#ifdef USE_SKINNING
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
#endif`,y1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,M1=`#ifdef USE_SKINNING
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
#endif`,S1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,b1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,T1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,w1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,E1=`#ifdef USE_TRANSMISSION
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
#endif`,A1=`#ifdef USE_TRANSMISSION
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
#endif`,C1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,L1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,D1=`uniform sampler2D t2D;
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
}`,N1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U1=`uniform float backgroundBlurriness;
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
}`,F1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k1=`#include <common>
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
}`,B1=`#if DEPTH_PACKING == 3200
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
}`,z1=`#define DISTANCE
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
}`,G1=`#define DISTANCE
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
}`,V1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,H1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W1=`uniform float scale;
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
}`,X1=`uniform vec3 diffuse;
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
}`,q1=`#include <common>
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
}`,Y1=`uniform vec3 diffuse;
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
}`,$1=`#define LAMBERT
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
}`,Z1=`#define LAMBERT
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
}`,J1=`#define MATCAP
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
}`,K1=`#define MATCAP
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
}`,j1=`#define NORMAL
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
}`,Q1=`#define NORMAL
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
}`,tM=`#define PHONG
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
}`,eM=`#define PHONG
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
}`,nM=`#define STANDARD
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
}`,iM=`#define STANDARD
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
}`,sM=`#define TOON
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
}`,rM=`#define TOON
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
}`,oM=`uniform float size;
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
}`,aM=`uniform vec3 diffuse;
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
}`,cM=`#include <common>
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
}`,lM=`uniform vec3 color;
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
}`,hM=`uniform float rotation;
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
}`,uM=`uniform vec3 diffuse;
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
}`,ye={alphahash_fragment:Dv,alphahash_pars_fragment:Nv,alphamap_fragment:Uv,alphamap_pars_fragment:Fv,alphatest_fragment:Ov,alphatest_pars_fragment:kv,aomap_fragment:Bv,aomap_pars_fragment:zv,batching_pars_vertex:Gv,batching_vertex:Vv,begin_vertex:Hv,beginnormal_vertex:Wv,bsdfs:Xv,iridescence_fragment:qv,bumpmap_pars_fragment:Yv,clipping_planes_fragment:$v,clipping_planes_pars_fragment:Zv,clipping_planes_pars_vertex:Jv,clipping_planes_vertex:Kv,color_fragment:jv,color_pars_fragment:Qv,color_pars_vertex:ty,color_vertex:ey,common:ny,defaultnormal_vertex:iy,displacementmap_pars_vertex:sy,displacementmap_vertex:ry,emissivemap_fragment:oy,emissivemap_pars_fragment:ay,colorspace_fragment:cy,colorspace_pars_fragment:ly,envmap_fragment:hy,envmap_common_pars_fragment:uy,envmap_pars_fragment:fy,envmap_pars_vertex:dy,envmap_physical_pars_fragment:Ty,envmap_vertex:py,fog_vertex:my,fog_pars_vertex:gy,fog_fragment:xy,fog_pars_fragment:_y,gradientmap_pars_fragment:vy,lightmap_pars_fragment:yy,lights_lambert_fragment:My,lights_lambert_pars_fragment:Sy,lights_pars_begin:by,lights_toon_fragment:wy,lights_toon_pars_fragment:Ey,lights_phong_fragment:Ay,lights_phong_pars_fragment:Cy,lights_physical_fragment:Ry,lights_physical_pars_fragment:Py,lights_fragment_begin:Iy,lights_fragment_maps:Ly,lights_fragment_end:Dy,lightprobes_pars_fragment:Ny,logdepthbuf_fragment:Uy,logdepthbuf_pars_fragment:Fy,logdepthbuf_pars_vertex:Oy,logdepthbuf_vertex:ky,map_fragment:By,map_pars_fragment:zy,map_particle_fragment:Gy,map_particle_pars_fragment:Vy,metalnessmap_fragment:Hy,metalnessmap_pars_fragment:Wy,morphinstance_vertex:Xy,morphcolor_vertex:qy,morphnormal_vertex:Yy,morphtarget_pars_vertex:$y,morphtarget_vertex:Zy,normal_fragment_begin:Jy,normal_fragment_maps:Ky,normal_pars_fragment:jy,normal_pars_vertex:Qy,normal_vertex:t1,normalmap_pars_fragment:e1,clearcoat_normal_fragment_begin:n1,clearcoat_normal_fragment_maps:i1,clearcoat_pars_fragment:s1,iridescence_pars_fragment:r1,opaque_fragment:o1,packing:a1,premultiplied_alpha_fragment:c1,project_vertex:l1,dithering_fragment:h1,dithering_pars_fragment:u1,roughnessmap_fragment:f1,roughnessmap_pars_fragment:d1,shadowmap_pars_fragment:p1,shadowmap_pars_vertex:m1,shadowmap_vertex:g1,shadowmask_pars_fragment:x1,skinbase_vertex:_1,skinning_pars_vertex:v1,skinning_vertex:y1,skinnormal_vertex:M1,specularmap_fragment:S1,specularmap_pars_fragment:b1,tonemapping_fragment:T1,tonemapping_pars_fragment:w1,transmission_fragment:E1,transmission_pars_fragment:A1,uv_pars_fragment:C1,uv_pars_vertex:R1,uv_vertex:P1,worldpos_vertex:I1,background_vert:L1,background_frag:D1,backgroundCube_vert:N1,backgroundCube_frag:U1,cube_vert:F1,cube_frag:O1,depth_vert:k1,depth_frag:B1,distance_vert:z1,distance_frag:G1,equirect_vert:V1,equirect_frag:H1,linedashed_vert:W1,linedashed_frag:X1,meshbasic_vert:q1,meshbasic_frag:Y1,meshlambert_vert:$1,meshlambert_frag:Z1,meshmatcap_vert:J1,meshmatcap_frag:K1,meshnormal_vert:j1,meshnormal_frag:Q1,meshphong_vert:tM,meshphong_frag:eM,meshphysical_vert:nM,meshphysical_frag:iM,meshtoon_vert:sM,meshtoon_frag:rM,points_vert:oM,points_frag:aM,shadow_vert:cM,shadow_frag:lM,sprite_vert:hM,sprite_frag:uM},lc=class extends Mn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Pa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ae(5,5,5),r=new ke({name:"CubemapFromEquirect",uniforms:wr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:dn,blending:Mr});r.uniforms.tEquirect.value=e;let o=new ce(s,r),a=e.minFilter;return e.minFilter===Xi&&(e.minFilter=yn),new bo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Zh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new bo(1,10,null),this._boxMesh=new ce(new ae(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ms||t.mapping===Vs?(this._cubemapMaterial===null&&(this._cubemapMaterial=j0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=K0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=j0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=K0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Jh(i,t,e){return new lc(i,{minFilter:Xi,generateMipmaps:t,type:Yn,colorSpace:xa,depthBuffer:e})}function Ro(i,t,e){return new ke({name:i,uniforms:t,vertexShader:ye.cube_vert,fragmentShader:e,side:dn,blending:Mr,depthTest:!1,depthWrite:!1})}function K0(i){return Ro(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function j0(i){return Ro(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var fM=256,Q0=256,dM=512,wd=class{constructor(t){this._cubeMapGenerator=new Zh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(rc(6/r),16),fM),a=Math.min(2*o,Q0),c=2/a,l=2/o,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Jh(o,!1,!1),n.texture.minFilter=yn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=pM());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ms||t.mapping===Vs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(rc(s),Q0),dM);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Jh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function pM(){return Ro("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Wt={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xe}},envmap:{envMap:{value:null},envMapRotation:{value:new xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xe},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0},uvTransform:{value:new xe}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}}},$i={basic:{uniforms:Dn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.fog]),vertexShader:ye.meshbasic_vert,fragmentShader:ye.meshbasic_frag},lambert:{uniforms:Dn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new Zt(0)},envMapIntensity:{value:1}}]),vertexShader:ye.meshlambert_vert,fragmentShader:ye.meshlambert_frag},phong:{uniforms:Dn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ye.meshphong_vert,fragmentShader:ye.meshphong_frag},standard:{uniforms:Dn([Wt.common,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.roughnessmap,Wt.metalnessmap,Wt.fog,Wt.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag},toon:{uniforms:Dn([Wt.common,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.gradientmap,Wt.fog,Wt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:ye.meshtoon_vert,fragmentShader:ye.meshtoon_frag},matcap:{uniforms:Dn([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,{matcap:{value:null}}]),vertexShader:ye.meshmatcap_vert,fragmentShader:ye.meshmatcap_frag},points:{uniforms:Dn([Wt.points,Wt.fog]),vertexShader:ye.points_vert,fragmentShader:ye.points_frag},dashed:{uniforms:Dn([Wt.common,Wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ye.linedashed_vert,fragmentShader:ye.linedashed_frag},depth:{uniforms:Dn([Wt.common,Wt.displacementmap]),vertexShader:ye.depth_vert,fragmentShader:ye.depth_frag},normal:{uniforms:Dn([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,{opacity:{value:1}}]),vertexShader:ye.meshnormal_vert,fragmentShader:ye.meshnormal_frag},sprite:{uniforms:Dn([Wt.sprite,Wt.fog]),vertexShader:ye.sprite_vert,fragmentShader:ye.sprite_frag},background:{uniforms:{uvTransform:{value:new xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ye.background_vert,fragmentShader:ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xe}},vertexShader:ye.backgroundCube_vert,fragmentShader:ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ye.cube_vert,fragmentShader:ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ye.equirect_vert,fragmentShader:ye.equirect_frag},distance:{uniforms:Dn([Wt.common,Wt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ye.distance_vert,fragmentShader:ye.distance_frag},shadow:{uniforms:Dn([Wt.lights,Wt.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:ye.shadow_vert,fragmentShader:ye.shadow_frag}};$i.physical={uniforms:Dn([$i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xe},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new xe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xe},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xe},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xe},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xe},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xe}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag};var Yh={r:0,b:0,g:0},mM=new Te,vg=new xe;vg.set(-1,0,0,0,1,0,0,0,1);function gM(i,t,e,n,s,r){let o=new Zt(0),a=s===!0?0:1,c,l,h=null,f=0,u=null,d=new WeakMap,p=null;function _(C){let b=C.isScene===!0?C.background:null;if(b&&b.isTexture){let g=b.mapping;(g===ms||g===Vs||g===Ja||g===Ka)&&C.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(C):b=t.get(b)}return b}function m(C){let b=C.background,g=d.get(C);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},d.set(C,g));let v=C.backgroundBlurriness;if(g.texture!==b||g.version!==b.pmremVersion||g.blurriness!==v){let A=b.image;if(!(A&&(b.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;p===null&&(p=new wd(i)),g.renderTarget=p.fromTexture(b,v,g.renderTarget),g.texture!==b&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),b.addEventListener("dispose",g.onTextureDispose),g.texture=b),g.version=b.pmremVersion,g.blurriness=v}return g.renderTarget.texture}function x(C){let b=!1,g=_(C);g===null?S(o,a):g&&g.isColor&&(S(g,1),b=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?e.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(C,b){let g=_(b);g&&g.isCubeTexture?(l===void 0&&(l=new ce(new ae(1,1,1),new ke({name:"BackgroundCubeMaterial",uniforms:wr($i.backgroundCube.uniforms),vertexShader:$i.backgroundCube.vertexShader,fragmentShader:$i.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(v,A,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=g,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(mM.makeRotationFromEuler(b.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(vg),l.material.toneMapped=Ce.getTransfer(g.colorSpace)!==Oe,(h!==g||f!==g.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=g,f=g.version,u=i.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new ce(new on(2,2),new ke({name:"BackgroundMaterial",uniforms:wr($i.background.uniforms),vertexShader:$i.background.vertexShader,fragmentShader:$i.background.fragmentShader,side:Gs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=Ce.getTransfer(g.colorSpace)!==Oe,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||f!==g.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,f=g.version,u=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null))}function S(C,b){C.getRGB(Yh,pd(i)),e.buffers.color.setClear(Yh.r,Yh.g,Yh.b,b,r)}function M(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(C,b=1){o.set(C),a=b,S(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(C){a=C,S(o,a)},render:x,addToRenderList:y,dispose:M}}function xM(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(N,I,L,U,k){let B=!1,G=f(N,U,L,I);r!==G&&(r=G,l(r.object)),B=d(N,U,L,k),B&&p(N,U,L,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,M(N,I,L,U),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function c(){return i.createVertexArray()}function l(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function f(N,I,L,U){let k=U.wireframe===!0,B=n[I.id];B===void 0&&(B={},n[I.id]=B);let G=N.isInstancedMesh===!0?N.id:0,$=B[G];$===void 0&&($={},B[G]=$);let Z=$[L.id];Z===void 0&&(Z={},$[L.id]=Z);let K=Z[k];return K===void 0&&(K=u(c()),Z[k]=K),K}function u(N){let I=[],L=[],U=[];for(let k=0;k<e;k++)I[k]=0,L[k]=0,U[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:L,attributeDivisors:U,object:N,attributes:{},index:null}}function d(N,I,L,U){let k=r.attributes,B=I.attributes,G=0,$=L.getAttributes();for(let Z in $)if($[Z].location>=0){let ft=k[Z],yt=B[Z];if(yt===void 0&&(Z==="instanceMatrix"&&N.instanceMatrix&&(yt=N.instanceMatrix),Z==="instanceColor"&&N.instanceColor&&(yt=N.instanceColor)),ft===void 0||ft.attribute!==yt||yt&&ft.data!==yt.data)return!0;G++}return r.attributesNum!==G||r.index!==U}function p(N,I,L,U){let k={},B=I.attributes,G=0,$=L.getAttributes();for(let Z in $)if($[Z].location>=0){let ft=B[Z];ft===void 0&&(Z==="instanceMatrix"&&N.instanceMatrix&&(ft=N.instanceMatrix),Z==="instanceColor"&&N.instanceColor&&(ft=N.instanceColor));let yt={};yt.attribute=ft,ft&&ft.data&&(yt.data=ft.data),k[Z]=yt,G++}r.attributes=k,r.attributesNum=G,r.index=U}function _(){let N=r.newAttributes;for(let I=0,L=N.length;I<L;I++)N[I]=0}function m(N){x(N,0)}function x(N,I){let L=r.newAttributes,U=r.enabledAttributes,k=r.attributeDivisors;L[N]=1,U[N]===0&&(i.enableVertexAttribArray(N),U[N]=1),k[N]!==I&&(i.vertexAttribDivisor(N,I),k[N]=I)}function y(){let N=r.newAttributes,I=r.enabledAttributes;for(let L=0,U=I.length;L<U;L++)I[L]!==N[L]&&(i.disableVertexAttribArray(L),I[L]=0)}function S(N,I,L,U,k,B,G){G===!0?i.vertexAttribIPointer(N,I,L,k,B):i.vertexAttribPointer(N,I,L,U,k,B)}function M(N,I,L,U){_();let k=U.attributes,B=L.getAttributes(),G=I.defaultAttributeValues;for(let $ in B){let Z=B[$];if(Z.location>=0){let K=k[$];if(K===void 0&&($==="instanceMatrix"&&N.instanceMatrix&&(K=N.instanceMatrix),$==="instanceColor"&&N.instanceColor&&(K=N.instanceColor)),K!==void 0){let ft=K.normalized,yt=K.itemSize,jt=t.get(K);if(jt===void 0)continue;let H=jt.buffer,ct=jt.type,mt=jt.bytesPerElement,_t=ct===i.INT||ct===i.UNSIGNED_INT||K.gpuType===lh;if(K.isInterleavedBufferAttribute){let vt=K.data,q=vt.isInterleavedBuffer===!0?vt.stride:vt.itemSize,et=K.offset;if(vt.isInstancedInterleavedBuffer||vt.isInstancedBufferAttribute){for(let Q=0;Q<Z.locationSize;Q++)x(Z.location+Q,vt.meshPerAttribute);N.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let Q=0;Q<Z.locationSize;Q++)m(Z.location+Q);i.bindBuffer(i.ARRAY_BUFFER,H);for(let Q=0;Q<Z.locationSize;Q++)S(Z.location+Q,yt/Z.locationSize,ct,ft,q*mt,(et+yt/Z.locationSize*Q)*mt,_t)}else{if(K.isInstancedBufferAttribute){for(let vt=0;vt<Z.locationSize;vt++)x(Z.location+vt,K.meshPerAttribute);N.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let vt=0;vt<Z.locationSize;vt++)m(Z.location+vt);i.bindBuffer(i.ARRAY_BUFFER,H);for(let vt=0;vt<Z.locationSize;vt++)S(Z.location+vt,yt/Z.locationSize,ct,ft,yt*mt,yt/Z.locationSize*vt*mt,_t)}}else if(G!==void 0){let ft=G[$];if(ft!==void 0)switch(ft.length){case 2:i.vertexAttrib2fv(Z.location,ft);break;case 3:i.vertexAttrib3fv(Z.location,ft);break;case 4:i.vertexAttrib4fv(Z.location,ft);break;default:i.vertexAttrib1fv(Z.location,ft)}}}}y()}function C(){A();for(let N in n){let I=n[N];for(let L in I){let U=I[L];for(let k in U){let B=U[k];for(let G in B)h(B[G].object),delete B[G];delete U[k]}}delete n[N]}}function b(N){if(n[N.id]===void 0)return;let I=n[N.id];for(let L in I){let U=I[L];for(let k in U){let B=U[k];for(let G in B)h(B[G].object),delete B[G];delete U[k]}}delete n[N.id]}function g(N){for(let I in n){let L=n[I];for(let U in L){let k=L[U];if(k[N.id]===void 0)continue;let B=k[N.id];for(let G in B)h(B[G].object),delete B[G];delete k[N.id]}}}function v(N){for(let I in n){let L=n[I],U=N.isInstancedMesh===!0?N.id:0,k=L[U];if(k!==void 0){for(let B in k){let G=k[B];for(let $ in G)h(G[$].object),delete G[$];delete k[B]}delete L[U],Object.keys(L).length===0&&delete n[I]}}}function A(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:w,dispose:C,releaseStatesOfGeometry:b,releaseStatesOfObject:v,releaseStatesOfProgram:g,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function _M(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let d=0;d<h;d++)u+=l[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function vM(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==Ci&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let v=g===Yn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==qn&&g!==ri&&!v&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(fe("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&fe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&fe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:M,maxSamples:C,samples:b}}function yM(i){let t=this,e=null,n=0,s=!1,r=!1,o=new wi,a=new xe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,x=i.get(f);if(!s||p===null||p.length===0||r&&!m)r?h(null):l();else{let y=r?0:n,S=y*4,M=x.clippingState||null;c.value=M,M=h(p,u,S,d);for(let C=0;C!==S;++C)M[C]=e[C];x.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,p){let _=f!==null?f.length:0,m=null;if(_!==0){if(m=c.value,p!==!0||m===null){let x=d+_*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<x)&&(m=new Float32Array(x));for(let S=0,M=d;S!==_;++S,M+=4)o.copy(f[S]).applyMatrix4(y,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var tg=256,MM=3,SM=20,yg=256,Mg=16,bM=3,TM=new W,wM=new Zt,Co=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Zh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=TM}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,u=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,_=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(t.background=c.getClearColor(wM));let m=new bo(n,s,h);return m.position.copy(a),m.update(c,t),c.autoClear=f,c.autoClearColor=u,c.autoClearDepth=d,c.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(tg,rc(t))}_fromTexture(t,e){t.mapping===ms||t.mapping===Vs?this._setSize(t.image.length===0?tg:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Jh(t,!1,!1),n=Math.log2(t)-MM;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Jh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=EM(),this._integrationMaterial=AM());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Mg);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-bM)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(yg*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=CM());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function EM(){return Ro("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${yg}u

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
	`)}function AM(){return Ro("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Mg}},`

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
	`)}function CM(){return Ro("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${SM}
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
	`)}function RM(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Ja||d===Ka)if(t.has(u)){let p=t.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let _=new lc(p.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",l),a(_.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===Ja||d===Ka,_=d===ms||d===Vs;if(p||_){let m=e.get(u),x=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==x)return n===null&&(n=new Co(i)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let y=u.image;return p&&y&&y.height>0||_&&y&&c(y)?(n===null&&(n=new Co(i)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,d){return d===Ja?u.mapping=ms:d===Ka&&(u.mapping=Vs),u}function c(u){let d=0,p=6;for(let _=0;_<p;_++)u[_]!==void 0&&d++;return d===p}function l(u){let d=u.target;d.removeEventListener("dispose",l);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function PM(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ki("WebGLRenderer: "+n+" extension not supported."),s}}}function IM(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(p){let _=p.attributes;for(let m in _)t.update(_[m],i.ARRAY_BUFFER)}function f(p){let _=p.index,m=p.attributes.position,x=0;if(m===void 0)return;let y=_!==null?_.count:m.count-1,S=m.count>=65535?wa:Ta,M=new S(Math.ceil(y/3)*6,1),C=M.array;if(_!==null){let g=_.array;x=_.version;for(let v=0,A=0;v<y;v+=3){let w=g[v+0],N=g[v+1],I=g[v+2];C[A++]=w,C[A++]=N,C[A++]=N,C[A++]=I,C[A++]=I,C[A++]=w}}else{x=m.version;for(let g=0,v=0;g<y;g+=3){let A=g+0,w=g+1,N=g+2;C[v++]=A,C[v++]=w,C[v++]=w,C[v++]=N,C[v++]=N,C[v++]=A}}M.version=x;let b=r.get(p);b&&t.remove(b),r.set(p,M)}function u(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let _=s[p].deref();_!==void 0&&c(_)}}return{get:l,update:h,getWireframeAttribute:u,dispose:d}}function LM(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,u){i.drawElements(n,u,r,f*o),e.update(u,n,1)}function l(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*o,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let _=0;for(let m=0;m<d;m++)_+=u[m];e.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function DM(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:ue("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function NM(i,t,e){let n=new WeakMap,s=new Ye;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let A=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",A)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],S=0;d===!0&&(S=1),p===!0&&(S=2),_===!0&&(S=3);let M=a.attributes.position.count*S,C=1;M>t.maxTextureSize&&(C=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*C*4*f),g=new Ma(b,M,C,f);g.type=ri,g.needsUpdate=!0;let v=S*4;for(let w=0;w<f;w++){let N=m[w],I=x[w],L=y[w],U=M*C*4*w;for(let k=0;k<N.count;k++){let B=k*v;d===!0&&(s.fromBufferAttribute(N,k),b[U+B+0]=s.x,b[U+B+1]=s.y,b[U+B+2]=s.z,b[U+B+3]=0),p===!0&&(s.fromBufferAttribute(I,k),b[U+B+4]=s.x,b[U+B+5]=s.y,b[U+B+6]=s.z,b[U+B+7]=0),_===!0&&(s.fromBufferAttribute(L,k),b[U+B+8]=s.x,b[U+B+9]=s.y,b[U+B+10]=s.z,b[U+B+11]=L.itemSize===4?s.w:1)}}u={count:f,texture:g,size:new Tt(M,C)},n.set(a,u),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];let p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function UM(i,t,e,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,f=l.geometry,u=t.get(l,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var FM={[Wf]:"LINEAR_TONE_MAPPING",[Xf]:"REINHARD_TONE_MAPPING",[qf]:"CINEON_TONE_MAPPING",[Yf]:"ACES_FILMIC_TONE_MAPPING",[Zf]:"AGX_TONE_MAPPING",[Jf]:"NEUTRAL_TONE_MAPPING",[$f]:"CUSTOM_TONE_MAPPING"};function OM(i,t,e,n,s,r){let o=new Mn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new Fe;h.setAttribute("position",new _e([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new _e([0,2,0,0,2,0],2));let f=new ql({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ce(h,f),d=new vr(-1,1,1,-1,0,1),p=null,_=null,m=!1,x,y=null,S=[],M=!1,C=performance.now();this.setSize=function(b,g){o.setSize(b,g),a!==null&&a.setSize(b,g),c!==null&&c.setSize(b,g);for(let v=0;v<S.length;v++){let A=S[v];A.setSize&&A.setSize(b,g)}},this.setEffects=function(b){S=b,M=S.length>0&&S[0].isRenderPass===!0;let g=o.width,v=o.height;S.length>0&&a===null&&(a=new Mn(g,v,{type:Yn,depthBuffer:!1,stencilBuffer:!1}),c=new Mn(g,v,{type:Yn,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&S.some(w=>w.needsDepthTexture===!0);A!==(o.depthTexture!==null)&&(A===!0&&l===null&&(l=new fs(g,v),r===!0&&(l.format=qi,l.type=br)),o.dispose(),o.depthTexture=A?l:null,o.resolveDepthBuffer=A,o.storeMultisampledDepthBuffer=A);for(let w=0;w<S.length;w++){let N=S[w];N.setSize&&N.setSize(g,v),A&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(l)}},this.begin=function(b,g){if(m||b.toneMapping===fi&&S.length===0)return!1;if(y=g,g!==null){let v=g.width,A=g.height;(o.width!==v||o.height!==A)&&this.setSize(v,A)}return M===!1&&b.setRenderTarget(o),x=b.toneMapping,b.toneMapping=fi,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=x,m=!0;let g=performance.now(),v=(g-C)/1e3;C=g;let A=o,w=a;for(let N=0;N<S.length;N++){let I=S[N];I.enabled!==!1&&(I.render(b,w,A,v),I.needsSwap!==!1&&(A=w,w=w===a?c:a))}if(p!==b.outputColorSpace||_!==b.toneMapping){p=b.outputColorSpace,_=b.toneMapping,f.defines={},Ce.getTransfer(p)===Oe&&(f.defines.SRGB_TRANSFER="");let N=FM[_];N&&(f.defines[N]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=A.texture,b.setRenderTarget(y),b.render(u,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var Sg=new Vn,bg=new fs(1,1),Tg=new Ia(1),wg=new Ma,Eg=new Fl,Ag=new Pa,eg=[],ng=[],ig=new Float32Array(16),sg=new Float32Array(9),rg=new Float32Array(4);function Po(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=eg[s];if(r===void 0&&(r=new Float32Array(s),eg[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function pn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function mn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function jh(i,t){let e=ng[t];e===void 0&&(e=new Int32Array(t),ng[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function kM(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function BM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2fv(this.addr,t),mn(e,t)}}function zM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(pn(e,t))return;i.uniform3fv(this.addr,t),mn(e,t)}}function GM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4fv(this.addr,t),mn(e,t)}}function VM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;rg.set(n),i.uniformMatrix2fv(this.addr,!1,rg),mn(e,n)}}function HM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;sg.set(n),i.uniformMatrix3fv(this.addr,!1,sg),mn(e,n)}}function WM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;ig.set(n),i.uniformMatrix4fv(this.addr,!1,ig),mn(e,n)}}function XM(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function qM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2iv(this.addr,t),mn(e,t)}}function YM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;i.uniform3iv(this.addr,t),mn(e,t)}}function $M(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4iv(this.addr,t),mn(e,t)}}function ZM(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function JM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2uiv(this.addr,t),mn(e,t)}}function KM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;i.uniform3uiv(this.addr,t),mn(e,t)}}function jM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4uiv(this.addr,t),mn(e,t)}}function Qh(i){return i.version===0&&(i.compareFunction=ad,i.needsUpdate=!0),i}function QM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Qh(bg):r=Sg,e.setTexture2D(t||r,s)}function tS(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Eg,s)}function eS(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Qh(Tg):r=Ag,e.setTextureCube(t||r,s)}function nS(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||wg,s)}function iS(i){switch(i){case 5126:return kM;case 35664:return BM;case 35665:return zM;case 35666:return GM;case 35674:return VM;case 35675:return HM;case 35676:return WM;case 5124:case 35670:return XM;case 35667:case 35671:return qM;case 35668:case 35672:return YM;case 35669:case 35673:return $M;case 5125:return ZM;case 36294:return JM;case 36295:return KM;case 36296:return jM;case 35678:case 36198:case 36298:case 36306:case 35682:return QM;case 35679:case 36299:case 36307:return tS;case 35680:case 36300:case 36308:case 36293:return eS;case 36289:case 36303:case 36311:case 36292:return nS}}function sS(i,t){i.uniform1fv(this.addr,t)}function rS(i,t){let e=Po(t,this.size,2);i.uniform2fv(this.addr,e)}function oS(i,t){let e=Po(t,this.size,3);i.uniform3fv(this.addr,e)}function aS(i,t){let e=Po(t,this.size,4);i.uniform4fv(this.addr,e)}function cS(i,t){let e=Po(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function lS(i,t){let e=Po(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function hS(i,t){let e=Po(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function uS(i,t){i.uniform1iv(this.addr,t)}function fS(i,t){i.uniform2iv(this.addr,t)}function dS(i,t){i.uniform3iv(this.addr,t)}function pS(i,t){i.uniform4iv(this.addr,t)}function mS(i,t){i.uniform1uiv(this.addr,t)}function gS(i,t){i.uniform2uiv(this.addr,t)}function xS(i,t){i.uniform3uiv(this.addr,t)}function _S(i,t){i.uniform4uiv(this.addr,t)}function vS(i,t,e){let n=this.cache,s=t.length,r=jh(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Qh(bg):o=Sg;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function yS(i,t,e){let n=this.cache,s=t.length,r=jh(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Eg,r[o])}function MS(i,t,e){let n=this.cache,s=t.length,r=jh(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Qh(Tg):o=Ag;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function SS(i,t,e){let n=this.cache,s=t.length,r=jh(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||wg,r[o])}function bS(i){switch(i){case 5126:return sS;case 35664:return rS;case 35665:return oS;case 35666:return aS;case 35674:return cS;case 35675:return lS;case 35676:return hS;case 5124:case 35670:return uS;case 35667:case 35671:return fS;case 35668:case 35672:return dS;case 35669:case 35673:return pS;case 5125:return mS;case 36294:return gS;case 36295:return xS;case 36296:return _S;case 35678:case 36198:case 36298:case 36306:case 35682:return vS;case 35679:case 36299:case 36307:return yS;case 35680:case 36300:case 36308:case 36293:return MS;case 36289:case 36303:case 36311:case 36292:return SS}}var Ed=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=iS(e.type)}},Ad=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=bS(e.type)}},Cd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},bd=/(\w+)(\])?(\[|\.)?/g;function og(i,t){i.seq.push(t),i.map[t.id]=t}function TS(i,t,e){let n=i.name,s=n.length;for(bd.lastIndex=0;;){let r=bd.exec(n),o=bd.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){og(e,l===void 0?new Ed(a,i,t):new Ad(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Cd(a),og(e,f)),e=f}}}var Ao=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);TS(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function ag(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var wS=37297,ES=0;function AS(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var cg=new xe;function CS(i){Ce._getMatrix(cg,Ce.workingColorSpace,i);let t=`mat3( ${cg.elements.map(e=>e.toFixed(4))} )`;switch(Ce.getTransfer(i)){case _a:return[t,"LinearTransferOETF"];case Oe:return[t,"sRGBTransferOETF"];default:return fe("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function lg(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+AS(i.getShaderSource(t),a)}else return r}function RS(i,t){let e=CS(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var PS={[Wf]:"Linear",[Xf]:"Reinhard",[qf]:"Cineon",[Yf]:"ACESFilmic",[Zf]:"AgX",[Jf]:"Neutral",[$f]:"Custom"};function IS(i,t){let e=PS[t];return e===void 0?(fe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var $h=new W;function LS(){Ce.getLuminanceCoefficients($h);let i=$h.x.toFixed(4),t=$h.y.toFixed(4),e=$h.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function DS(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cc).join(`
`)}function NS(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function US(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function cc(i){return i!==""}function hg(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ug(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var FS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rd(i){return i.replace(FS,OS)}function OS(i,t){let e=ye[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Rd(e)}var kS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fg(i){return i.replace(kS,BS)}function BS(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function dg(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var zS={[yr]:"SHADOWMAP_TYPE_PCF",[To]:"SHADOWMAP_TYPE_VSM"};function GS(i){return zS[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var VS={[Vs]:"ENVMAP_MODE_REFRACTION"};function HS(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":VS[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var WS={[ah]:"ENVMAP_BLENDING_MULTIPLY",[A0]:"ENVMAP_BLENDING_MIX",[C0]:"ENVMAP_BLENDING_ADD"};function XS(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":WS[i.combine]||"ENVMAP_BLENDING_NONE"}function qS(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=GS(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=HS(e),f=XS(e),u=DS(e),d=NS(r),p=s.createProgram(),_,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(cc).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(cc).join(`
`),m.length>0&&(m+=`
`)):(_=[dg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cc).join(`
`),m=[dg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fi?"#define TONE_MAPPING":"",e.toneMapping!==fi?ye.tonemapping_pars_fragment:"",e.toneMapping!==fi?IS("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ye.colorspace_pars_fragment,RS("linearToOutputTexel",e.outputColorSpace),LS(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(cc).join(`
`)),o=Rd(o),o=hg(o,e),o=ug(o,e),a=Rd(a),a=hg(a,e),a=ug(a,e),o=fg(o),a=fg(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===ld?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ld?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=x+_+o,S=x+m+a,M=ag(s,s.VERTEX_SHADER,y),C=ag(s,s.FRAGMENT_SHADER,S);s.attachShader(p,M),s.attachShader(p,C),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(w){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(p)||"",I=s.getShaderInfoLog(M)||"",L=s.getShaderInfoLog(C)||"",U=N.trim(),k=I.trim(),B=L.trim(),G=!0,$=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,C);else{let Z=lg(s,M,"vertex"),K=lg(s,C,"fragment");ue("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+U+`
`+Z+`
`+K)}else U!==""?fe("WebGLProgram: Program Info Log:",U):(k===""||B==="")&&($=!1);$&&(w.diagnostics={runnable:G,programLog:U,vertexShader:{log:k,prefix:_},fragmentShader:{log:B,prefix:m}})}s.deleteShader(M),s.deleteShader(C),g=new Ao(s,p),v=US(s,p)}let g;this.getUniforms=function(){return g===void 0&&b(this),g};let v;this.getAttributes=function(){return v===void 0&&b(this),v};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(p,wS)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ES++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=C,this}var YS=0,Pd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Id(t),e.set(t,n)),n}},Id=class{constructor(t){this.id=YS++,this.code=t,this.usedTimes=0}};function $S(i){return i===Hs||i===nc||i===ic}function ZS(i,t,e,n,s,r){let o=new Sa,a=new Pd,c=new Set,l=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(g){return c.add(g),g===0?"uv":`uv${g}`}function p(g,v,A,w,N,I){let L=w.fog,U=N.geometry,k=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?w.environment:null,B=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,G=t.get(g.envMap||k,B),$=u[g.type],Z=n.precision;g.precision!==null&&(Z=n.getMaxPrecision(g.precision),Z!==g.precision&&fe("WebGLProgram.getParameters:",g.precision,"not supported, using",Z,"instead."));let K=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,ft=K!==void 0?K.length:0,yt=0;U.morphAttributes.position!==void 0&&(yt=1),U.morphAttributes.normal!==void 0&&(yt=2),U.morphAttributes.color!==void 0&&(yt=3);let jt,H,ct,mt;if($){let Vt=$i[$];jt=Vt.vertexShader,H=Vt.fragmentShader}else{jt=g.vertexShader,H=g.fragmentShader;let Vt=a.getVertexShaderStage(g),ge=a.getFragmentShaderStage(g);a.update(g,Vt,ge),ct=Vt.id,mt=ge.id}let _t=i.getRenderTarget(),vt=i.state.buffers.depth.getReversed(),q=N.isInstancedMesh===!0,et=N.isBatchedMesh===!0,Q=!!g.map,F=!!g.matcap,X=!!G,R=X&&G.isPMREMTexture===!0,O=!!g.aoMap,z=!!g.lightMap,j=!!g.bumpMap&&g.wireframe===!1,ot=!!g.normalMap,Et=!!g.displacementMap,wt=!!g.emissiveMap,Rt=!!g.metalnessMap,st=!!g.roughnessMap,gt=g.anisotropy>0,D=g.clearcoat>0,Xt=g.diffuseRoughness>0,Pt=g.dispersion>0,$t=g.retroreflectivity>0,xt=g.iridescence>0,te=g.sheen>0,Nt=g.transmission>0,Ht=gt&&!!g.anisotropyMap,P=D&&!!g.clearcoatMap,T=D&&!!g.clearcoatNormalMap,tt=D&&!!g.clearcoatRoughnessMap,Mt=Xt&&!!g.diffuseRoughnessMap,dt=xt&&!!g.iridescenceMap,Ft=xt&&!!g.iridescenceThicknessMap,Ot=te&&!!g.sheenColorMap,ut=te&&!!g.sheenRoughnessMap,lt=!!g.specularMap,It=!!g.specularColorMap,qt=!!g.specularIntensityMap,V=Nt&&!!g.transmissionMap,ht=Nt&&!!g.thicknessMap,St=!!g.gradientMap,Lt=!!g.alphaMap,Ut=g.alphaTest>0,zt=!!g.alphaHash,he=!!g.extensions,bt=fi;g.toneMapped&&(_t===null||_t.isXRRenderTarget===!0)&&(bt=i.toneMapping);let ve=R?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,ee={shaderID:$,shaderType:g.type,shaderName:g.name,vertexShader:jt,fragmentShader:H,defines:g.defines,customVertexShaderID:ct,customFragmentShaderID:mt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:Z,batching:et,batchingColor:et&&N._colorsTexture!==null,instancing:q,instancingColor:q&&N.instanceColor!==null,instancingMorph:q&&N.morphTexture!==null,outputColorSpace:_t===null?i.outputColorSpace:_t.isXRRenderTarget===!0?_t.texture.colorSpace:Ce.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Q,matcap:F,envMap:X,envMapMode:X&&G.mapping,envMapPMREM:R,envMapMaxLod:R?ve.length-1:null,envMapSize:R?ve[0].width:null,aoMap:O,lightMap:z,bumpMap:j,normalMap:ot,displacementMap:Et,emissiveMap:wt,normalMapObjectSpace:ot&&g.normalMapType===I0,normalMapTangentSpace:ot&&g.normalMapType===sc,packedNormalMap:ot&&g.normalMapType===sc&&$S(g.normalMap.format),metalnessMap:Rt,roughnessMap:st,anisotropy:gt,anisotropyMap:Ht,clearcoat:D,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:tt,diffuseRoughness:Xt,diffuseRoughnessMap:Mt,dispersion:Pt,retroreflection:$t,iridescence:xt,iridescenceMap:dt,iridescenceThicknessMap:Ft,sheen:te,sheenColorMap:Ot,sheenRoughnessMap:ut,specularMap:lt,specularColorMap:It,specularIntensityMap:qt,transmission:Nt,transmissionMap:V,thicknessMap:ht,gradientMap:St,opaque:g.transparent===!1&&g.blending===wo&&g.alphaToCoverage===!1,alphaMap:Lt,alphaTest:Ut,alphaHash:zt,combine:g.combine,mapUv:Q&&d(g.map.channel),aoMapUv:O&&d(g.aoMap.channel),lightMapUv:z&&d(g.lightMap.channel),bumpMapUv:j&&d(g.bumpMap.channel),normalMapUv:ot&&d(g.normalMap.channel),displacementMapUv:Et&&d(g.displacementMap.channel),emissiveMapUv:wt&&d(g.emissiveMap.channel),metalnessMapUv:Rt&&d(g.metalnessMap.channel),roughnessMapUv:st&&d(g.roughnessMap.channel),anisotropyMapUv:Ht&&d(g.anisotropyMap.channel),clearcoatMapUv:P&&d(g.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&d(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Mt&&d(g.diffuseRoughnessMap.channel),iridescenceMapUv:dt&&d(g.iridescenceMap.channel),iridescenceThicknessMapUv:Ft&&d(g.iridescenceThicknessMap.channel),sheenColorMapUv:Ot&&d(g.sheenColorMap.channel),sheenRoughnessMapUv:ut&&d(g.sheenRoughnessMap.channel),specularMapUv:lt&&d(g.specularMap.channel),specularColorMapUv:It&&d(g.specularColorMap.channel),specularIntensityMapUv:qt&&d(g.specularIntensityMap.channel),transmissionMapUv:V&&d(g.transmissionMap.channel),thicknessMapUv:ht&&d(g.thicknessMap.channel),alphaMapUv:Lt&&d(g.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ot||gt),vertexNormals:!!U.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!U.attributes.uv&&(Q||Lt),fog:!!L,useFog:g.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||U.attributes.normal===void 0&&ot===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:vt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:yt,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(Vt=>Vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:bt,decodeVideoTexture:Q&&g.map.isVideoTexture===!0&&Ce.getTransfer(g.map.colorSpace)===Oe,decodeVideoTextureEmissive:wt&&g.emissiveMap.isVideoTexture===!0&&Ce.getTransfer(g.emissiveMap.colorSpace)===Oe,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===je,flipSided:g.side===dn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:he&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(he&&g.extensions.multiDraw===!0||et)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return ee.vertexUv1s=c.has(1),ee.vertexUv2s=c.has(2),ee.vertexUv3s=c.has(3),c.clear(),ee}function _(g){let v=[];if(g.shaderID?v.push(g.shaderID):(v.push(g.customVertexShaderID),v.push(g.customFragmentShaderID)),g.defines!==void 0)for(let A in g.defines)v.push(A),v.push(g.defines[A]);return g.isRawShaderMaterial===!1&&(m(v,g),x(v,g)),v.push(g.customProgramCacheKey),v.join()}function m(g,v){g.push(v.precision),g.push(v.outputColorSpace),g.push(v.envMapMode),g.push(v.envMapPMREM),g.push(v.envMapMaxLod),g.push(v.envMapSize),g.push(v.mapUv),g.push(v.alphaMapUv),g.push(v.lightMapUv),g.push(v.aoMapUv),g.push(v.bumpMapUv),g.push(v.normalMapUv),g.push(v.displacementMapUv),g.push(v.emissiveMapUv),g.push(v.metalnessMapUv),g.push(v.roughnessMapUv),g.push(v.anisotropyMapUv),g.push(v.clearcoatMapUv),g.push(v.clearcoatNormalMapUv),g.push(v.clearcoatRoughnessMapUv),g.push(v.diffuseRoughnessMapUv),g.push(v.iridescenceMapUv),g.push(v.iridescenceThicknessMapUv),g.push(v.sheenColorMapUv),g.push(v.sheenRoughnessMapUv),g.push(v.specularMapUv),g.push(v.specularColorMapUv),g.push(v.specularIntensityMapUv),g.push(v.transmissionMapUv),g.push(v.thicknessMapUv),g.push(v.combine),g.push(v.fogExp2),g.push(v.sizeAttenuation),g.push(v.morphTargetsCount),g.push(v.numSunLights),g.push(v.numDirLights),g.push(v.numPointLights),g.push(v.numSpotLights),g.push(v.numSpotLightMaps),g.push(v.numHemiLights),g.push(v.numRectAreaLights),g.push(v.numSunLightShadows),g.push(v.numDirLightShadows),g.push(v.numPointLightShadows),g.push(v.numSpotLightShadows),g.push(v.numSpotLightShadowsWithMaps),g.push(v.numLightProbeGrids),g.push(v.shadowMapType),g.push(v.toneMapping),g.push(v.numClippingPlanes),g.push(v.numClipIntersection),g.push(v.depthPacking)}function x(g,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function y(g){let v=u[g.type],A;if(v){let w=$i[v];A=$0.clone(w.uniforms)}else A=g.uniforms;return A}function S(g,v){let A=h.get(v);return A!==void 0?++A.usedTimes:(A=new qS(i,v,g,s),l.push(A),h.set(v,A)),A}function M(g){if(--g.usedTimes===0){let v=l.indexOf(g);l[v]=l[l.length-1],l.pop(),h.delete(g.cacheKey),g.destroy()}}function C(g){a.remove(g)}function b(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:y,acquireProgram:S,releaseProgram:M,releaseShaderCache:C,programs:l,dispose:b}}function JS(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function KS(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function pg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function mg(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,p,_,m,x){let y=i[t];return y===void 0?(y={id:u.id,object:u,geometry:d,material:p,materialVariant:o(u),groupOrder:_,renderOrder:u.renderOrder,z:m,group:x},i[t]=y):(y.id=u.id,y.object=u,y.geometry=d,y.material=p,y.materialVariant=o(u),y.groupOrder=_,y.renderOrder=u.renderOrder,y.z=m,y.group=x),t++,y}function c(u,d,p,_,m,x,y){y.reversedDepth===!0&&(m=-m);let S=a(u,d,p,_,m,x);p.transmission>0?n.push(S):p.transparent===!0?s.push(S):e.push(S)}function l(u,d,p,_,m,x){let y=a(u,d,p,_,m,x);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):e.unshift(y)}function h(u,d){e.length>1&&e.sort(u||KS),n.length>1&&n.sort(d||pg),s.length>1&&s.sort(d||pg)}function f(){for(let u=t,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:f,sort:h}}function jS(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new mg,i.set(n,[o])):s>=r.length?(o=new mg,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function QS(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new W,color:new Zt};break;case"SpotLight":e={position:new W,direction:new W,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function tb(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var eb=0;function nb(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ib(i){let t=new QS,e=tb(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new W,r=new Te,o=new Te;function a(l){let h=0,f=0,u=0,d=0,p=0,_=0,m=0,x=0,y=0,S=0,M=0,C=0,b=0,g=0,v=0,A=0;l.sort(nb);for(let N=0,I=l.length;N<I;N++){let L=l[N],U=L.color,k=L.intensity,B=L.distance,G=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Hs?G=L.shadow.map.texture:G=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=U.r*k,f+=U.g*k,u+=U.b*k;else if(L.isSunLight){let $=t.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Z=L.shadow,K=e.get(L);K.shadowIntensity=Z.intensity,K.shadowBias=Z.bias,K.shadowNormalBias=Z.normalBias,K.shadowRadius=Z.radius,K.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[p]=K,n.sunShadowMap[p]=G;let ft=Z.getViewportCount();for(let yt=0;yt<ft;yt++)n.sunShadowMatrix[_+yt]=Z.getMatrix(yt),n.sunShadowCascade[_+yt]=Z._cascadeData[yt];_+=ft,p++}n.sun[d]=$,d++}else if(L.isDirectionalLight){let $=t.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Z=L.shadow,K=e.get(L);K.shadowIntensity=Z.intensity,K.shadowBias=Z.bias,K.shadowNormalBias=Z.normalBias,K.shadowRadius=Z.radius,K.shadowMapSize=Z.mapSize,n.directionalShadow[m]=K,n.directionalShadowMap[m]=G,n.directionalShadowMatrix[m]=L.shadow.matrix,C++}n.directional[m]=$,m++}else if(L.isSpotLight){let $=t.get(L);$.position.setFromMatrixPosition(L.matrixWorld),$.color.copy(U).multiplyScalar(k),$.distance=B,$.coneCos=Math.cos(L.angle),$.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),$.decay=L.decay,n.spot[y]=$;let Z=L.shadow;if(L.map&&(n.spotLightMap[v]=L.map,v++,Z.updateMatrices(L),L.castShadow&&A++),n.spotLightMatrix[y]=Z.matrix,L.castShadow){let K=e.get(L);K.shadowIntensity=Z.intensity,K.shadowBias=Z.bias,K.shadowNormalBias=Z.normalBias,K.shadowRadius=Z.radius,K.shadowMapSize=Z.mapSize,n.spotShadow[y]=K,n.spotShadowMap[y]=G,g++}y++}else if(L.isRectAreaLight){let $=t.get(L);$.color.copy(U).multiplyScalar(k),$.halfWidth.set(L.width*.5,0,0),$.halfHeight.set(0,L.height*.5,0),n.rectArea[S]=$,S++}else if(L.isPointLight){let $=t.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),$.distance=L.distance,$.decay=L.decay,L.castShadow){let Z=L.shadow,K=e.get(L);K.shadowIntensity=Z.intensity,K.shadowBias=Z.bias,K.shadowNormalBias=Z.normalBias,K.shadowRadius=Z.radius,K.shadowMapSize=Z.mapSize,K.shadowCameraNear=Z.camera.near,K.shadowCameraFar=Z.camera.far,n.pointShadow[x]=K,n.pointShadowMap[x]=G,n.pointShadowMatrix[x]=L.shadow.matrix,b++}n.point[x]=$,x++}else if(L.isHemisphereLight){let $=t.get(L);$.skyColor.copy(L.color).multiplyScalar(k),$.groundColor.copy(L.groundColor).multiplyScalar(k),n.hemi[M]=$,M++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Wt.LTC_FLOAT_1,n.rectAreaLTC2=Wt.LTC_FLOAT_2):(n.rectAreaLTC1=Wt.LTC_HALF_1,n.rectAreaLTC2=Wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let w=n.hash;(w.sunLength!==d||w.directionalLength!==m||w.pointLength!==x||w.spotLength!==y||w.rectAreaLength!==S||w.hemiLength!==M||w.numSunShadows!==p||w.numDirectionalShadows!==C||w.numPointShadows!==b||w.numSpotShadows!==g||w.numSpotMaps!==v)&&(n.sun.length=d,n.directional.length=m,n.spot.length=y,n.rectArea.length=S,n.point.length=x,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+v-A,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=A,w.sunLength=d,w.directionalLength=m,w.pointLength=x,w.spotLength=y,w.rectAreaLength=S,w.hemiLength=M,w.numSunShadows=p,w.numDirectionalShadows=C,w.numPointShadows=b,w.numSpotShadows=g,w.numSpotMaps=v,n.version=eb++)}function c(l,h){let f=0,u=0,d=0,p=0,_=0,m=0,x=h.matrixWorldInverse;for(let y=0,S=l.length;y<S;y++){let M=l[y];if(M.isSunLight){let C=n.sun[f];C.direction.setFromMatrixPosition(M.matrixWorld),C.direction.transformDirection(x),f++}else if(M.isDirectionalLight){let C=n.directional[u];C.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(x),u++}else if(M.isSpotLight){let C=n.spot[p];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(x),C.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(x),p++}else if(M.isRectAreaLight){let C=n.rectArea[_];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(x),o.identity(),r.copy(M.matrixWorld),r.premultiply(x),o.extractRotation(r),C.halfWidth.set(M.width*.5,0,0),C.halfHeight.set(0,M.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){let C=n.point[d];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(x),d++}else if(M.isHemisphereLight){let C=n.hemi[m];C.direction.setFromMatrixPosition(M.matrixWorld),C.direction.transformDirection(x),m++}}}return{setup:a,setupView:c,state:n}}function gg(i){let t=new ib(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function c(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function l(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function sb(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new gg(i),t.set(s,[a])):r>=o.length?(a=new gg(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var rb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ob=`uniform sampler2D shadow_pass;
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
}`,ab=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],cb=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],xg=new Te,ac=new W,Td=new W;function lb(i,t,e){let n=new Us,s=new Tt,r=new Tt,o=new Ye,a=new Yl,c=new $l,l={},h=e.maxTextureSize,f={[Gs]:dn,[dn]:Gs,[je]:je},u=new ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:rb,fragmentShader:ob}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new Fe;p.setAttribute("position",new Ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ce(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yr;let x=this.type;this.render=function(b,g,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===c0&&(fe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=yr);let A=i.getRenderTarget(),w=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Mr),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let L=x!==this.type;L&&g.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(k=>k.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,k=b.length;U<k;U++){let B=b[U],G=B.shadow;if(G===void 0){fe("WebGLShadowMap:",B,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let $=G.getFrameExtents();s.multiply($),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,G.mapSize.y=r.y));let Z=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=Z,G.map===null||L===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===To){if(B.isPointLight){fe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Mn(s.x,s.y,{format:Hs,type:Yn,minFilter:yn,magFilter:yn,generateMipmaps:!1}),G.map.texture.name=B.name+".shadowMap",G.map.depthTexture=new fs(s.x,s.y,ri),G.map.depthTexture.name=B.name+".shadowMapDepth",G.map.depthTexture.format=Bi,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=en,G.map.depthTexture.magFilter=en}else B.isPointLight?(G.map=new lc(s.x),G.map.depthTexture=new Ia(s.x,Ai)):(G.map=new Mn(s.x,s.y),G.map.depthTexture=new fs(s.x,s.y,Ai)),G.map.depthTexture.name=B.name+".shadowMap",G.map.depthTexture.format=Bi,this.type===yr?(G.map.depthTexture.compareFunction=Z?od:rd,G.map.depthTexture.minFilter=yn,G.map.depthTexture.magFilter=yn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=en,G.map.depthTexture.magFilter=en);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let K=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();B.isPointLight!==!0&&G.updateMatrices(B,v);let ft=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:v.layers;for(let yt=0;yt<K;yt++){let jt=G.getCamera(yt);if(B.isPointLight){let H=G.camera,ct=G.matrix,mt=B.distance||H.far;mt!==H.far&&(H.far=mt,H.updateProjectionMatrix()),ac.setFromMatrixPosition(B.matrixWorld),H.position.copy(ac),Td.copy(H.position),Td.add(ab[yt]),H.up.copy(cb[yt]),H.lookAt(Td),H.updateMatrixWorld(),ct.makeTranslation(-ac.x,-ac.y,-ac.z),xg.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),G._frustum.setFromProjectionMatrix(xg,H.coordinateSystem,H.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,yt),i.clear();else{yt===0&&(i.setRenderTarget(G.map),i.clear());let H=G.getViewport(yt);o.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),I.viewport(o)}n=G.getFrustum(yt),M(g,v,jt,B,ft,this.type)}G.isPointLightShadow!==!0&&this.type===To&&y(G,v),G.needsUpdate=!1}x=this.type,m.needsUpdate=!1,i.setRenderTarget(A,w,N)};function y(b,g){let v=t.update(_);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new Mn(s.x,s.y,{format:Hs,type:Yn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(g,null,v,u,_,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(g,null,v,d,_,null)}function S(b,g,v,A){let w=null,N=v.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(N!==void 0)w=N;else if(w=v.isPointLight===!0?c:a,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let I=w.uuid,L=g.uuid,U=l[I];U===void 0&&(U={},l[I]=U);let k=U[L];k===void 0&&(k=w.clone(),U[L]=k,g.addEventListener("dispose",C)),w=k}if(w.visible=g.visible,w.wireframe=g.wireframe,A===To?w.side=g.shadowSide!==null?g.shadowSide:g.side:w.side=g.shadowSide!==null?g.shadowSide:f[g.side],w.alphaMap=g.alphaMap,w.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,w.map=g.map,w.clipShadows=g.clipShadows,w.clippingPlanes=g.clippingPlanes,w.clipIntersection=g.clipIntersection,w.displacementMap=g.displacementMap,w.displacementScale=g.displacementScale,w.displacementBias=g.displacementBias,w.wireframeLinewidth=g.wireframeLinewidth,w.linewidth=g.linewidth,v.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let I=i.properties.get(w);I.light=v}return w}function M(b,g,v,A,w,N){if(b.visible===!1)return;if(b.layers.test(w)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&N===To)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,b.matrixWorld);let U=t.update(b),k=b.material;if(Array.isArray(k)){let B=U.groups;for(let G=0,$=B.length;G<$;G++){let Z=B[G],K=k[Z.materialIndex];if(K&&K.visible){let ft=S(b,K,A,N);b.onBeforeShadow(i,b,g,v,U,ft,Z),i.renderBufferDirect(v,null,U,ft,b,Z),b.onAfterShadow(i,b,g,v,U,ft,Z)}}}else if(k.visible){let B=S(b,k,A,N);b.onBeforeShadow(i,b,g,v,U,B,null),i.renderBufferDirect(v,null,U,B,b,null),b.onAfterShadow(i,b,g,v,U,B,null)}}let L=b.children;for(let U=0,k=L.length;U<k;U++)M(L[U],g,v,A,w,N)}function C(b){b.target.removeEventListener("dispose",C);for(let v in l){let A=l[v],w=b.target.uuid;w in A&&(A[w].dispose(),delete A[w])}}}function hb(i,t){function e(){let V=!1,ht=new Ye,St=null,Lt=new Ye(0,0,0,0);return{setMask:function(Ut){St!==Ut&&!V&&(i.colorMask(Ut,Ut,Ut,Ut),St=Ut)},setLocked:function(Ut){V=Ut},setClear:function(Ut,zt,he,bt,ve){ve===!0&&(Ut*=bt,zt*=bt,he*=bt),ht.set(Ut,zt,he,bt),Lt.equals(ht)===!1&&(i.clearColor(Ut,zt,he,bt),Lt.copy(ht))},reset:function(){V=!1,St=null,Lt.set(-1,0,0,0)}}}function n(){let V=!1,ht=!1,St=null,Lt=null,Ut=null;return{setReversed:function(zt){if(ht!==zt){let he=t.get("EXT_clip_control");zt?he.clipControlEXT(he.LOWER_LEFT_EXT,he.ZERO_TO_ONE_EXT):he.clipControlEXT(he.LOWER_LEFT_EXT,he.NEGATIVE_ONE_TO_ONE_EXT),ht=zt;let bt=Ut;Ut=null,this.setClear(bt)}},getReversed:function(){return ht},setTest:function(zt){zt?vt(i.DEPTH_TEST):q(i.DEPTH_TEST)},setMask:function(zt){St!==zt&&!V&&(i.depthMask(zt),St=zt)},setFunc:function(zt){if(ht&&(zt=G0[zt]),Lt!==zt){switch(zt){case wl:i.depthFunc(i.NEVER);break;case El:i.depthFunc(i.ALWAYS);break;case Al:i.depthFunc(i.LESS);break;case fo:i.depthFunc(i.LEQUAL);break;case Cl:i.depthFunc(i.EQUAL);break;case Rl:i.depthFunc(i.GEQUAL);break;case Pl:i.depthFunc(i.GREATER);break;case Il:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Lt=zt}},setLocked:function(zt){V=zt},setClear:function(zt){Ut!==zt&&(Ut=zt,ht&&(zt=1-zt),i.clearDepth(zt))},reset:function(){V=!1,St=null,Lt=null,Ut=null,ht=!1}}}function s(){let V=!1,ht=null,St=null,Lt=null,Ut=null,zt=null,he=null,bt=null,ve=null;return{setTest:function(ee){V||(ee?vt(i.STENCIL_TEST):q(i.STENCIL_TEST))},setMask:function(ee){ht!==ee&&!V&&(i.stencilMask(ee),ht=ee)},setFunc:function(ee,Vt,ge){(St!==ee||Lt!==Vt||Ut!==ge)&&(i.stencilFunc(ee,Vt,ge),St=ee,Lt=Vt,Ut=ge)},setOp:function(ee,Vt,ge){(zt!==ee||he!==Vt||bt!==ge)&&(i.stencilOp(ee,Vt,ge),zt=ee,he=Vt,bt=ge)},setLocked:function(ee){V=ee},setClear:function(ee){ve!==ee&&(i.clearStencil(ee),ve=ee)},reset:function(){V=!1,ht=null,St=null,Lt=null,Ut=null,zt=null,he=null,bt=null,ve=null}}}let r=new e,o=new n,a=new s,c={},l=new WeakMap,h={},f={},u={},d=new WeakMap,p=[],_=null,m=!1,x=null,y=null,S=null,M=null,C=null,b=null,g=null,v=new Zt(0,0,0),A=0,w=!1,N=null,I=null,L=null,U=null,k=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,$=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(Z)[1]),G=$>=1):Z.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),G=$>=2);let K=null,ft={},yt=i.getParameter(i.SCISSOR_BOX),jt=i.getParameter(i.VIEWPORT),H=new Ye().fromArray(yt),ct=new Ye().fromArray(jt);function mt(V,ht,St,Lt){let Ut=new Uint8Array(4),zt=i.createTexture();i.bindTexture(V,zt),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let he=0;he<St;he++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(ht,0,i.RGBA,1,1,Lt,0,i.RGBA,i.UNSIGNED_BYTE,Ut):i.texImage2D(ht+he,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ut);return zt}let _t={};_t[i.TEXTURE_2D]=mt(i.TEXTURE_2D,i.TEXTURE_2D,1),_t[i.TEXTURE_CUBE_MAP]=mt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),_t[i.TEXTURE_2D_ARRAY]=mt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),_t[i.TEXTURE_3D]=mt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),vt(i.DEPTH_TEST),o.setFunc(fo),ot(!1),Et(Bf),vt(i.CULL_FACE),z(Mr);function vt(V){h[V]!==!0&&(i.enable(V),h[V]=!0)}function q(V){h[V]!==!1&&(i.disable(V),h[V]=!1)}function et(V,ht){return V===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===ht&&u[i.READ_FRAMEBUFFER]===ht?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ht),u[i.DRAW_FRAMEBUFFER]=ht,u[i.READ_FRAMEBUFFER]=ht,!0):u[V]===ht?!1:(i.bindFramebuffer(V,ht),u[V]=ht,!0)}function Q(V){return V===i.FRAMEBUFFER&&(V=i.DRAW_FRAMEBUFFER),u[V]||null}function F(V,ht){let St=p,Lt=!1;if(V){St=d.get(ht),St===void 0&&(St=[],d.set(ht,St));let Ut=V.textures;if(St.length!==Ut.length||St[0]!==i.COLOR_ATTACHMENT0){for(let zt=0,he=Ut.length;zt<he;zt++)St[zt]=i.COLOR_ATTACHMENT0+zt;St.length=Ut.length,Lt=!0}}else St[0]!==i.BACK&&(St[0]=i.BACK,Lt=!0);Lt&&i.drawBuffers(St)}function X(V){return _!==V?(i.useProgram(V),_=V,!0):!1}let R={[Sr]:i.FUNC_ADD,[h0]:i.FUNC_SUBTRACT,[u0]:i.FUNC_REVERSE_SUBTRACT};R[f0]=i.MIN,R[d0]=i.MAX;let O={[p0]:i.ZERO,[m0]:i.ONE,[g0]:i.SRC_COLOR,[Vf]:i.SRC_ALPHA,[S0]:i.SRC_ALPHA_SATURATE,[y0]:i.DST_COLOR,[_0]:i.DST_ALPHA,[x0]:i.ONE_MINUS_SRC_COLOR,[Hf]:i.ONE_MINUS_SRC_ALPHA,[M0]:i.ONE_MINUS_DST_COLOR,[v0]:i.ONE_MINUS_DST_ALPHA,[b0]:i.CONSTANT_COLOR,[T0]:i.ONE_MINUS_CONSTANT_COLOR,[w0]:i.CONSTANT_ALPHA,[E0]:i.ONE_MINUS_CONSTANT_ALPHA};function z(V,ht,St,Lt,Ut,zt,he,bt,ve,ee){if(V===Mr){m===!0&&(q(i.BLEND),m=!1);return}if(m===!1&&(vt(i.BLEND),m=!0),V!==l0){if(V!==x||ee!==w){if((y!==Sr||C!==Sr)&&(i.blendEquation(i.FUNC_ADD),y=Sr,C=Sr),ee)switch(V){case wo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ps:i.blendFunc(i.ONE,i.ONE);break;case zf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ue("WebGLState: Invalid blending: ",V);break}else switch(V){case wo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ps:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case zf:ue("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gf:ue("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ue("WebGLState: Invalid blending: ",V);break}S=null,M=null,b=null,g=null,v.set(0,0,0),A=0,x=V,w=ee}return}Ut=Ut||ht,zt=zt||St,he=he||Lt,(ht!==y||Ut!==C)&&(i.blendEquationSeparate(R[ht],R[Ut]),y=ht,C=Ut),(St!==S||Lt!==M||zt!==b||he!==g)&&(i.blendFuncSeparate(O[St],O[Lt],O[zt],O[he]),S=St,M=Lt,b=zt,g=he),(bt.equals(v)===!1||ve!==A)&&(i.blendColor(bt.r,bt.g,bt.b,ve),v.copy(bt),A=ve),x=V,w=!1}function j(V,ht){V.side===je?q(i.CULL_FACE):vt(i.CULL_FACE);let St=V.side===dn;ht&&(St=!St),ot(St),V.blending===wo&&V.transparent===!1?z(Mr):z(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let Lt=V.stencilWrite;a.setTest(Lt),Lt&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Rt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?vt(i.SAMPLE_ALPHA_TO_COVERAGE):q(i.SAMPLE_ALPHA_TO_COVERAGE)}function ot(V){N!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),N=V)}function Et(V){V!==o0?(vt(i.CULL_FACE),V!==I&&(V===Bf?i.cullFace(i.BACK):V===a0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):q(i.CULL_FACE),I=V}function wt(V){V!==L&&(G&&i.lineWidth(V),L=V)}function Rt(V,ht,St){V?(vt(i.POLYGON_OFFSET_FILL),(U!==ht||k!==St)&&(U=ht,k=St,o.getReversed()&&(ht=-ht,St=-St),i.polygonOffset(ht,St))):q(i.POLYGON_OFFSET_FILL)}function st(V){V?vt(i.SCISSOR_TEST):q(i.SCISSOR_TEST)}function gt(V){V===void 0&&(V=i.TEXTURE0+B-1),K!==V&&(i.activeTexture(V),K=V)}function D(V,ht,St){St===void 0&&(K===null?St=i.TEXTURE0+B-1:St=K);let Lt=ft[St];Lt===void 0&&(Lt={type:void 0,texture:void 0},ft[St]=Lt),(Lt.type!==V||Lt.texture!==ht)&&(K!==St&&(i.activeTexture(St),K=St),i.bindTexture(V,ht||_t[V]),Lt.type=V,Lt.texture=ht)}function Xt(){let V=ft[K];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function Pt(){try{i.compressedTexImage2D(...arguments)}catch(V){ue("WebGLState:",V)}}function $t(){try{i.compressedTexImage3D(...arguments)}catch(V){ue("WebGLState:",V)}}function xt(){try{i.texSubImage2D(...arguments)}catch(V){ue("WebGLState:",V)}}function te(){try{i.texSubImage3D(...arguments)}catch(V){ue("WebGLState:",V)}}function Nt(){try{i.compressedTexSubImage2D(...arguments)}catch(V){ue("WebGLState:",V)}}function Ht(){try{i.compressedTexSubImage3D(...arguments)}catch(V){ue("WebGLState:",V)}}function P(){try{i.texStorage2D(...arguments)}catch(V){ue("WebGLState:",V)}}function T(){try{i.texStorage3D(...arguments)}catch(V){ue("WebGLState:",V)}}function tt(){try{i.texImage2D(...arguments)}catch(V){ue("WebGLState:",V)}}function Mt(){try{i.texImage3D(...arguments)}catch(V){ue("WebGLState:",V)}}function dt(V){return f[V]!==void 0?f[V]:i.getParameter(V)}function Ft(V,ht){f[V]!==ht&&(i.pixelStorei(V,ht),f[V]=ht)}function Ot(V){H.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),H.copy(V))}function ut(V){ct.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),ct.copy(V))}function lt(V,ht){let St=l.get(ht);St===void 0&&(St=new WeakMap,l.set(ht,St));let Lt=St.get(V);Lt===void 0&&(Lt=i.getUniformBlockIndex(ht,V.name),i.uniformBlockBinding(ht,Lt,Lt),St.set(V,Lt))}function It(V,ht,St){let Ut=l.get(ht).get(V);c[Ut]!==St&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ut,St),c[Ut]=St)}function qt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},K=null,ft={},u={},c={},d=new WeakMap,p=[],_=null,m=!1,x=null,y=null,S=null,M=null,C=null,b=null,g=null,v=new Zt(0,0,0),A=0,w=!1,N=null,I=null,L=null,U=null,k=null,H.set(0,0,i.canvas.width,i.canvas.height),ct.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:vt,disable:q,bindFramebuffer:et,getBoundFramebuffer:Q,drawBuffers:F,useProgram:X,setBlending:z,setMaterial:j,setFlipSided:ot,setCullFace:Et,setLineWidth:wt,setPolygonOffset:Rt,setScissorTest:st,activeTexture:gt,bindTexture:D,unbindTexture:Xt,compressedTexImage2D:Pt,compressedTexImage3D:$t,texImage2D:tt,texImage3D:Mt,pixelStorei:Ft,getParameter:dt,updateUBOMapping:lt,uniformBlockBinding:It,texStorage2D:P,texStorage3D:T,texSubImage2D:xt,texSubImage3D:te,compressedTexSubImage2D:Nt,compressedTexSubImage3D:Ht,scissor:Ot,viewport:ut,reset:qt}}function ub(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Tt,h=new WeakMap,f=new Set,u,d=new WeakMap,p=new Set,_=new FinalizationRegistry(P=>p.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,T){return m?new OffscreenCanvas(P,T):va("canvas")}function y(P,T,tt){let Mt=1,dt=Ht(P);if((dt.width>tt||dt.height>tt)&&(Mt=tt/Math.max(dt.width,dt.height)),Mt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Ft=Math.floor(Mt*dt.width),Ot=Math.floor(Mt*dt.height);u===void 0&&(u=x(Ft,Ot));let ut=T?x(Ft,Ot):u;return ut.width=Ft,ut.height=Ot,ut.getContext("2d").drawImage(P,0,0,Ft,Ot),fe("WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+Ft+"x"+Ot+")."),ut}else return"data"in P&&fe("WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),P;return P}function S(P){return P.type===ri&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function M(P){i.generateMipmap(P)}function C(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(P,T,tt,Mt,dt,Ft=!1){if(P!==null){if(i[P]!==void 0)return i[P];fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Ot;Mt&&(Ot=t.get("EXT_texture_norm16"),Ot||fe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ut=T;if(T===i.RED&&(tt===i.FLOAT&&(ut=i.R32F),tt===i.HALF_FLOAT&&(ut=i.R16F),tt===i.UNSIGNED_BYTE&&(ut=i.R8),tt===i.UNSIGNED_SHORT&&Ot&&(ut=Ot.R16_EXT),tt===i.SHORT&&Ot&&(ut=Ot.R16_SNORM_EXT)),T===i.RED_INTEGER&&(tt===i.UNSIGNED_BYTE&&(ut=i.R8UI),tt===i.UNSIGNED_SHORT&&(ut=i.R16UI),tt===i.UNSIGNED_INT&&(ut=i.R32UI),tt===i.BYTE&&(ut=i.R8I),tt===i.SHORT&&(ut=i.R16I),tt===i.INT&&(ut=i.R32I)),T===i.RG&&(tt===i.FLOAT&&(ut=i.RG32F),tt===i.HALF_FLOAT&&(ut=i.RG16F),tt===i.UNSIGNED_BYTE&&(ut=i.RG8),tt===i.UNSIGNED_SHORT&&Ot&&(ut=Ot.RG16_EXT),tt===i.SHORT&&Ot&&(ut=Ot.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(tt===i.UNSIGNED_BYTE&&(ut=i.RG8UI),tt===i.UNSIGNED_SHORT&&(ut=i.RG16UI),tt===i.UNSIGNED_INT&&(ut=i.RG32UI),tt===i.BYTE&&(ut=i.RG8I),tt===i.SHORT&&(ut=i.RG16I),tt===i.INT&&(ut=i.RG32I)),T===i.RGB_INTEGER&&(tt===i.UNSIGNED_BYTE&&(ut=i.RGB8UI),tt===i.UNSIGNED_SHORT&&(ut=i.RGB16UI),tt===i.UNSIGNED_INT&&(ut=i.RGB32UI),tt===i.BYTE&&(ut=i.RGB8I),tt===i.SHORT&&(ut=i.RGB16I),tt===i.INT&&(ut=i.RGB32I)),T===i.RGBA_INTEGER&&(tt===i.UNSIGNED_BYTE&&(ut=i.RGBA8UI),tt===i.UNSIGNED_SHORT&&(ut=i.RGBA16UI),tt===i.UNSIGNED_INT&&(ut=i.RGBA32UI),tt===i.BYTE&&(ut=i.RGBA8I),tt===i.SHORT&&(ut=i.RGBA16I),tt===i.INT&&(ut=i.RGBA32I)),T===i.RGB&&(tt===i.UNSIGNED_SHORT&&Ot&&(ut=Ot.RGB16_EXT),tt===i.SHORT&&Ot&&(ut=Ot.RGB16_SNORM_EXT),tt===i.UNSIGNED_INT_5_9_9_9_REV&&(ut=i.RGB9_E5),tt===i.UNSIGNED_INT_10F_11F_11F_REV&&(ut=i.R11F_G11F_B10F)),T===i.RGBA){let lt=Ft?_a:Ce.getTransfer(dt);tt===i.FLOAT&&(ut=i.RGBA32F),tt===i.HALF_FLOAT&&(ut=i.RGBA16F),tt===i.UNSIGNED_BYTE&&(ut=lt===Oe?i.SRGB8_ALPHA8:i.RGBA8),tt===i.UNSIGNED_SHORT&&Ot&&(ut=Ot.RGBA16_EXT),tt===i.SHORT&&Ot&&(ut=Ot.RGBA16_SNORM_EXT),tt===i.UNSIGNED_SHORT_4_4_4_4&&(ut=i.RGBA4),tt===i.UNSIGNED_SHORT_5_5_5_1&&(ut=i.RGB5_A1)}return(ut===i.R16F||ut===i.R32F||ut===i.RG16F||ut===i.RG32F||ut===i.RGBA16F||ut===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ut}function g(P,T){let tt;return P?T===null||T===Ai||T===br?tt=i.DEPTH24_STENCIL8:T===ri?tt=i.DEPTH32F_STENCIL8:T===Eo&&(tt=i.DEPTH24_STENCIL8,fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ai||T===br?tt=i.DEPTH_COMPONENT24:T===ri?tt=i.DEPTH_COMPONENT32F:T===Eo&&(tt=i.DEPTH_COMPONENT16),tt}function v(P,T){return S(P)===!0||P.isFramebufferTexture&&P.minFilter!==en&&P.minFilter!==yn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function A(P){let T=new WeakRef(P);n.get(P).__ref=T,p.add(T),_.register(P,T,T)}function w(P){let T=n.get(P).__ref;T!==void 0&&(p.delete(T),_.unregister(T))}function N(P){L(P.target)}function I(P){U(P.target)}function L(P){P.removeEventListener("dispose",N),w(P),B(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&f.delete(P)}function U(P){P.removeEventListener("dispose",I),w(P),$(P)}function k(){for(let P of p){let T=P.deref();T!==void 0&&(T.isRenderTarget===!0?U(T):L(T))}p.clear(),f.clear()}function B(P){let T=n.get(P);if(T.__webglInit===void 0)return;let tt=P.source,Mt=d.get(tt);if(Mt){let dt=Mt[T.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&G(P),Object.keys(Mt).length===0&&d.delete(tt)}n.remove(P)}function G(P){let T=n.get(P);i.deleteTexture(T.__webglTexture);let tt=P.source,Mt=d.get(tt);delete Mt[T.__cacheKey],o.memory.textures--}function $(P){let T=n.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();let tt=P.depthTexture;if(tt&&tt.renderTarget===P&&L(tt),P.isWebGLCubeRenderTarget)for(let dt=0;dt<6;dt++){if(Array.isArray(T.__webglFramebuffer[dt]))for(let Ft=0;Ft<T.__webglFramebuffer[dt].length;Ft++)i.deleteFramebuffer(T.__webglFramebuffer[dt][Ft]);else i.deleteFramebuffer(T.__webglFramebuffer[dt]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[dt])}else{if(Array.isArray(T.__webglFramebuffer))for(let dt=0;dt<T.__webglFramebuffer.length;dt++)i.deleteFramebuffer(T.__webglFramebuffer[dt]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let dt=0;dt<T.__webglColorRenderbuffer.length;dt++)T.__webglColorRenderbuffer[dt]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[dt]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let Mt=P.textures;for(let dt=0,Ft=Mt.length;dt<Ft;dt++){let Ot=n.get(Mt[dt]);Ot.__webglTexture&&(i.deleteTexture(Ot.__webglTexture),o.memory.textures--),n.remove(Mt[dt])}n.remove(P)}let Z=0;function K(){Z=0}function ft(){return Z}function yt(P){Z=P}function jt(){let P=Z;return P>=s.maxTextures&&fe("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),Z+=1,P}function H(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function ct(P,T){let tt=n.get(P);if(P.isVideoTexture&&te(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&tt.__version!==P.version){let Mt=P.image;if(Mt===null)fe("WebGLRenderer: Texture marked for update but no image data found.");else if(Mt.complete===!1)fe("WebGLRenderer: Texture marked for update but image is incomplete");else{z(tt,P,T);return}}else P.isExternalTexture&&(tt.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,tt.__webglTexture,i.TEXTURE0+T)}function mt(P,T){let tt=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&tt.__version!==P.version){z(tt,P,T);return}else P.isExternalTexture&&(tt.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,tt.__webglTexture,i.TEXTURE0+T)}function _t(P,T){let tt=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&tt.__version!==P.version){z(tt,P,T);return}e.bindTexture(i.TEXTURE_3D,tt.__webglTexture,i.TEXTURE0+T)}function vt(P,T){let tt=n.get(P);if(P.version>0&&tt.__version!==P.version){j(tt,P,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture,i.TEXTURE0+T)}let q={[pr]:i.REPEAT,[Oi]:i.CLAMP_TO_EDGE,[Ll]:i.MIRRORED_REPEAT},et={[en]:i.NEAREST,[ch]:i.NEAREST_MIPMAP_NEAREST,[jf]:i.NEAREST_MIPMAP_LINEAR,[yn]:i.LINEAR,[R0]:i.LINEAR_MIPMAP_NEAREST,[Xi]:i.LINEAR_MIPMAP_LINEAR},Q={[D0]:i.NEVER,[ad]:i.ALWAYS,[N0]:i.LESS,[rd]:i.LEQUAL,[U0]:i.EQUAL,[od]:i.GEQUAL,[F0]:i.GREATER,[O0]:i.NOTEQUAL};function F(P,T){let tt=T.magFilter,Mt=T.minFilter;if(T.type===ri&&T.format!==Bi&&T.format!==qi&&t.has("OES_texture_float_linear")===!1&&((tt!==en||Mt!==en&&Mt!==ch)&&ki("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),tt=en,Mt=Mt!==en&&Mt!==yn&&T.mipmaps.length>0?ch:en),i.texParameteri(P,i.TEXTURE_WRAP_S,q[T.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,q[T.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,q[T.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,et[tt]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,et[Mt]),T.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Q[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===en||T.minFilter!==jf&&T.minFilter!==Xi||T.type===ri&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let dt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,dt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function X(P,T){let tt=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",N),A(T));let Mt=T.source,dt=d.get(Mt);dt===void 0&&(dt={},d.set(Mt,dt));let Ft=H(T);if(Ft!==P.__cacheKey){dt[Ft]===void 0&&(dt[Ft]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,tt=!0),dt[Ft].usedTimes++;let Ot=dt[P.__cacheKey];Ot!==void 0&&(dt[P.__cacheKey].usedTimes--,Ot.usedTimes===0&&G(T)),P.__cacheKey=Ft,P.__webglTexture=dt[Ft].texture}return tt}function R(P,T,tt){return Math.floor(Math.floor(P/tt)/T)}function O(P,T,tt,Mt){let Ft=P.updateRanges;if(Ft.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,tt,Mt,T.data);else{Ft.sort((qt,V)=>qt.start-V.start);let Ot=0;for(let qt=1;qt<Ft.length;qt++){let V=Ft[Ot],ht=Ft[qt],St=V.start+V.count,Lt=R(ht.start,T.width,4),Ut=R(V.start,T.width,4);ht.start<=St+1&&Lt===Ut&&R(ht.start+ht.count-1,T.width,4)===Lt?V.count=Math.max(V.count,ht.start+ht.count-V.start):(++Ot,Ft[Ot]=ht)}Ft.length=Ot+1;let ut=e.getParameter(i.UNPACK_ROW_LENGTH),lt=e.getParameter(i.UNPACK_SKIP_PIXELS),It=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let qt=0,V=Ft.length;qt<V;qt++){let ht=Ft[qt],St=Math.floor(ht.start/4),Lt=Math.ceil(ht.count/4),Ut=St%T.width,zt=Math.floor(St/T.width),he=Lt,bt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ut),e.pixelStorei(i.UNPACK_SKIP_ROWS,zt),e.texSubImage2D(i.TEXTURE_2D,0,Ut,zt,he,bt,tt,Mt,T.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ut),e.pixelStorei(i.UNPACK_SKIP_PIXELS,lt),e.pixelStorei(i.UNPACK_SKIP_ROWS,It)}}function z(P,T,tt){let Mt=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Mt=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Mt=i.TEXTURE_3D);let dt=X(P,T),Ft=T.source;e.bindTexture(Mt,P.__webglTexture,i.TEXTURE0+tt);let Ot=n.get(Ft);if(Ft.version!==Ot.__version||dt===!0){if(e.activeTexture(i.TEXTURE0+tt),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let bt=Ce.getPrimaries(Ce.workingColorSpace),ve=T.colorSpace===gs?null:Ce.getPrimaries(T.colorSpace),ee=T.colorSpace===gs||bt===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let lt=y(T.image,!1,s.maxTextureSize);lt=Nt(T,lt);let It=r.convert(T.format,T.colorSpace),qt=r.convert(T.type),V=b(T.internalFormat,It,qt,T.normalized,T.colorSpace,T.isVideoTexture);F(Mt,T);let ht,St=T.mipmaps,Lt=T.isVideoTexture!==!0,Ut=Ot.__version===void 0||dt===!0,zt=Ft.dataReady,he=v(T,lt);if(T.isDepthTexture)V=g(T.format===qi,T.type),Ut&&(Lt?e.texStorage2D(i.TEXTURE_2D,1,V,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,V,lt.width,lt.height,0,It,qt,null));else if(T.isDataTexture)if(St.length>0){Lt&&Ut&&e.texStorage2D(i.TEXTURE_2D,he,V,St[0].width,St[0].height);for(let bt=0,ve=St.length;bt<ve;bt++)ht=St[bt],Lt?zt&&e.texSubImage2D(i.TEXTURE_2D,bt,0,0,ht.width,ht.height,It,qt,ht.data):e.texImage2D(i.TEXTURE_2D,bt,V,ht.width,ht.height,0,It,qt,ht.data);T.generateMipmaps=!1}else Lt?(Ut&&e.texStorage2D(i.TEXTURE_2D,he,V,lt.width,lt.height),zt&&O(T,lt,It,qt)):e.texImage2D(i.TEXTURE_2D,0,V,lt.width,lt.height,0,It,qt,lt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Lt&&Ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,he,V,St[0].width,St[0].height,lt.depth);for(let bt=0,ve=St.length;bt<ve;bt++)if(ht=St[bt],T.format!==Ci)if(It!==null)if(Lt){if(zt)if(T.layerUpdates.size>0){let ee=xd(ht.width,ht.height,T.format,T.type);for(let Vt of T.layerUpdates){let ge=ht.data.subarray(Vt*ee/ht.data.BYTES_PER_ELEMENT,(Vt+1)*ee/ht.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,bt,0,0,Vt,ht.width,ht.height,1,It,ge)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,bt,0,0,0,ht.width,ht.height,lt.depth,It,ht.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,bt,V,ht.width,ht.height,lt.depth,0,ht.data,0,0);else fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Lt?zt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,bt,0,0,0,ht.width,ht.height,lt.depth,It,qt,ht.data):e.texImage3D(i.TEXTURE_2D_ARRAY,bt,V,ht.width,ht.height,lt.depth,0,It,qt,ht.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Lt&&Ut&&e.texStorage2D(i.TEXTURE_2D,he,V,St[0].width,St[0].height);for(let bt=0,ve=St.length;bt<ve;bt++)ht=St[bt],T.format!==Ci?It!==null?Lt?zt&&e.compressedTexSubImage2D(i.TEXTURE_2D,bt,0,0,ht.width,ht.height,It,ht.data):e.compressedTexImage2D(i.TEXTURE_2D,bt,V,ht.width,ht.height,0,ht.data):fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Lt?zt&&e.texSubImage2D(i.TEXTURE_2D,bt,0,0,ht.width,ht.height,It,qt,ht.data):e.texImage2D(i.TEXTURE_2D,bt,V,ht.width,ht.height,0,It,qt,ht.data)}else if(T.isDataArrayTexture)if(Lt){if(Ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,he,V,lt.width,lt.height,lt.depth),zt)if(T.layerUpdates.size>0){let bt=xd(lt.width,lt.height,T.format,T.type);for(let ve of T.layerUpdates){let ee=lt.data.subarray(ve*bt/lt.data.BYTES_PER_ELEMENT,(ve+1)*bt/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ve,lt.width,lt.height,1,It,qt,ee)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,It,qt,lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,V,lt.width,lt.height,lt.depth,0,It,qt,lt.data);else if(T.isData3DTexture)Lt?(Ut&&e.texStorage3D(i.TEXTURE_3D,he,V,lt.width,lt.height,lt.depth),zt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,It,qt,lt.data)):e.texImage3D(i.TEXTURE_3D,0,V,lt.width,lt.height,lt.depth,0,It,qt,lt.data);else if(T.isFramebufferTexture){if(Ut)if(Lt)e.texStorage2D(i.TEXTURE_2D,he,V,lt.width,lt.height);else{let bt=lt.width,ve=lt.height;for(let ee=0;ee<he;ee++)e.texImage2D(i.TEXTURE_2D,ee,V,bt,ve,0,It,qt,null),bt>>=1,ve>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let bt=i.canvas;if(bt.getAttribute("content")!=="drawable"&&bt.setAttribute("content","drawable"),lt.hasAttribute("drawable")||lt.setAttribute("drawable",""),lt.parentNode!==bt){bt.appendChild(lt),f.add(T),bt.onpaint=ge=>{let Qe=ge.changedElements;for(let wn of f)Qe.includes(wn.image)&&(wn.needsUpdate=!0)},bt.requestPaint();return}let ve;try{ve=bt.getElementImageDefaultSize(lt)}catch(ge){if(ge.name!=="InvalidStateError")throw ge;bt.requestPaint();return}let ee=Math.ceil(ve.width),Vt=Math.ceil(ve.height);if(ee===0||Vt===0)return;(Ut||P.__width!==ee||P.__height!==Vt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,ee,Vt,0,i.RGBA,i.UNSIGNED_BYTE,null),P.__width=ee,P.__height=Vt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,lt,{width:ee,height:Vt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(St.length>0){if(Lt&&Ut){let bt=Ht(St[0]);e.texStorage2D(i.TEXTURE_2D,he,V,bt.width,bt.height)}for(let bt=0,ve=St.length;bt<ve;bt++)ht=St[bt],Lt?zt&&e.texSubImage2D(i.TEXTURE_2D,bt,0,0,It,qt,ht):e.texImage2D(i.TEXTURE_2D,bt,V,It,qt,ht);T.generateMipmaps=!1}else if(Lt){if(Ut){let bt=Ht(lt);e.texStorage2D(i.TEXTURE_2D,he,V,bt.width,bt.height)}zt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,It,qt,lt)}else e.texImage2D(i.TEXTURE_2D,0,V,It,qt,lt);S(T)&&T.mipmapsAutoUpdate===!0&&M(Mt),Ot.__version=Ft.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function j(P,T,tt){if(T.image.length!==6)return;let Mt=X(P,T),dt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+tt);let Ft=n.get(dt);if(dt.version!==Ft.__version||Mt===!0){e.activeTexture(i.TEXTURE0+tt);let Ot=Ce.getPrimaries(Ce.workingColorSpace),ut=T.colorSpace===gs?null:Ce.getPrimaries(T.colorSpace),lt=T.colorSpace===gs||Ot===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let It=T.isCompressedTexture||T.image[0].isCompressedTexture,qt=T.image[0]&&T.image[0].isDataTexture,V=[];for(let Vt=0;Vt<6;Vt++)!It&&!qt?V[Vt]=y(T.image[Vt],!0,s.maxCubemapSize):V[Vt]=qt?T.image[Vt].image:T.image[Vt],V[Vt]=Nt(T,V[Vt]);let ht=V[0],St=r.convert(T.format,T.colorSpace),Lt=r.convert(T.type),Ut=b(T.internalFormat,St,Lt,T.normalized,T.colorSpace),zt=T.isVideoTexture!==!0,he=Ft.__version===void 0||Mt===!0,bt=dt.dataReady,ve=v(T,ht);F(i.TEXTURE_CUBE_MAP,T);let ee;if(T.isDepthTexture){if(Ut=g(T.format===qi,T.type),he)if(zt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ut,ht.width,ht.height);else for(let Vt=0;Vt<6;Vt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,Ut,ht.width,ht.height,0,St,Lt,null)}else if(It){zt&&he&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ve,Ut,ht.width,ht.height);for(let Vt=0;Vt<6;Vt++){ee=V[Vt].mipmaps;for(let ge=0;ge<ee.length;ge++){let Qe=ee[ge];T.format!==Ci?St!==null?zt?bt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,ge,0,0,Qe.width,Qe.height,St,Qe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,ge,Ut,Qe.width,Qe.height,0,Qe.data):fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):zt?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,ge,0,0,Qe.width,Qe.height,St,Lt,Qe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,ge,Ut,Qe.width,Qe.height,0,St,Lt,Qe.data)}}}else{if(ee=T.mipmaps,zt&&he){ee.length>0&&ve++;let Vt=Ht(V[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ve,Ut,Vt.width,Vt.height)}for(let Vt=0;Vt<6;Vt++)if(qt){zt?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,0,0,V[Vt].width,V[Vt].height,St,Lt,V[Vt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,Ut,V[Vt].width,V[Vt].height,0,St,Lt,V[Vt].data);for(let ge=0;ge<ee.length;ge++){let wn=ee[ge].image[Vt].image;zt?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,ge+1,0,0,wn.width,wn.height,St,Lt,wn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,ge+1,Ut,wn.width,wn.height,0,St,Lt,wn.data)}}else{zt?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,0,0,St,Lt,V[Vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,Ut,St,Lt,V[Vt]);for(let ge=0;ge<ee.length;ge++){let Qe=ee[ge];zt?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,ge+1,0,0,St,Lt,Qe.image[Vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,ge+1,Ut,St,Lt,Qe.image[Vt])}}}S(T)&&T.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),Ft.__version=dt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function ot(P,T,tt,Mt,dt,Ft){let Ot=r.convert(tt.format,tt.colorSpace),ut=r.convert(tt.type),lt=b(tt.internalFormat,Ot,ut,tt.normalized,tt.colorSpace),It=n.get(T),qt=n.get(tt);if(qt.__renderTarget=T,!It.__hasExternalTextures){let V=Math.max(1,T.width>>Ft),ht=Math.max(1,T.height>>Ft);dt===i.TEXTURE_3D||dt===i.TEXTURE_2D_ARRAY?e.texImage3D(dt,Ft,lt,V,ht,T.depth,0,Ot,ut,null):e.texImage2D(dt,Ft,lt,V,ht,0,Ot,ut,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),xt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Mt,dt,qt.__webglTexture,0,$t(T)):(dt===i.TEXTURE_2D||dt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Mt,dt,qt.__webglTexture,Ft),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Et(P,T,tt){if(i.bindRenderbuffer(i.RENDERBUFFER,P),T.depthBuffer){let Mt=T.depthTexture,dt=Mt&&Mt.isDepthTexture?Mt.type:null,Ft=g(T.stencilBuffer,dt),Ot=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;xt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$t(T),Ft,T.width,T.height):tt?i.renderbufferStorageMultisample(i.RENDERBUFFER,$t(T),Ft,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Ft,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ot,i.RENDERBUFFER,P)}else{let Mt=T.textures;for(let dt=0;dt<Mt.length;dt++){let Ft=Mt[dt],Ot=r.convert(Ft.format,Ft.colorSpace),ut=r.convert(Ft.type),lt=b(Ft.internalFormat,Ot,ut,Ft.normalized,Ft.colorSpace);xt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$t(T),lt,T.width,T.height):tt?i.renderbufferStorageMultisample(i.RENDERBUFFER,$t(T),lt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,lt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function wt(P,T,tt){let Mt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let dt=n.get(T.depthTexture);dt.__renderTarget=T;let Ft=Mt?T.depthTexture.image[0]:T.depthTexture.image;(!dt.__webglTexture||Ft.width!==T.width||Ft.height!==T.height)&&(Ft.width=T.width,Ft.height=T.height,T.depthTexture.needsUpdate=!0),Mt?vt(T.depthTexture,0):ct(T.depthTexture,0);let Ot=dt.__webglTexture,ut=$t(T),lt=Mt?i.TEXTURE_CUBE_MAP_POSITIVE_X+tt:i.TEXTURE_2D,It=T.depthTexture.format===qi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Bi)xt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,It,lt,Ot,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,It,lt,Ot,0);else if(T.depthTexture.format===qi)xt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,It,lt,Ot,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,It,lt,Ot,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Rt(P){let T=n.get(P),tt=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let Mt=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Mt){let dt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Mt.removeEventListener("dispose",dt)};Mt.addEventListener("dispose",dt),T.__depthDisposeCallback=dt}T.__boundDepthTexture=Mt}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(tt)for(let Mt=0;Mt<6;Mt++)wt(T.__webglFramebuffer[Mt],P,Mt);else P.texture.mipmaps.length>0?wt(T.__webglFramebuffer[0],P,0):wt(T.__webglFramebuffer,P,0);else if(tt){T.__webglDepthbuffer=[];for(let Mt=0;Mt<6;Mt++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[Mt]),T.__webglDepthbuffer[Mt]===void 0)T.__webglDepthbuffer[Mt]=i.createRenderbuffer(),Et(T.__webglDepthbuffer[Mt],P,!1);else{let dt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ft=T.__webglDepthbuffer[Mt];i.bindRenderbuffer(i.RENDERBUFFER,Ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,Ft)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Et(T.__webglDepthbuffer,P,!1);else{let dt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ft=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,Ft)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function st(P,T,tt){let Mt=n.get(P);T!==void 0&&ot(Mt.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),tt!==void 0&&Rt(P)}function gt(P){let T=P.texture,tt=n.get(P),Mt=n.get(T);P.addEventListener("dispose",I),A(P);let dt=P.textures,Ft=P.isWebGLCubeRenderTarget===!0,Ot=dt.length>1;if(Ot||(Mt.__webglTexture===void 0&&(Mt.__webglTexture=i.createTexture()),Mt.__version=T.version,o.memory.textures++),Ft){tt.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(T.mipmaps.length>0){tt.__webglFramebuffer[ut]=[];for(let lt=0;lt<T.mipmaps.length;lt++)tt.__webglFramebuffer[ut][lt]=i.createFramebuffer()}else tt.__webglFramebuffer[ut]=i.createFramebuffer()}else{if(T.mipmaps.length>0){tt.__webglFramebuffer=[];for(let ut=0;ut<T.mipmaps.length;ut++)tt.__webglFramebuffer[ut]=i.createFramebuffer()}else tt.__webglFramebuffer=i.createFramebuffer();if(Ot)for(let ut=0,lt=dt.length;ut<lt;ut++){let It=n.get(dt[ut]);It.__webglTexture===void 0&&(It.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&xt(P)===!1){tt.__webglMultisampledFramebuffer=i.createFramebuffer(),tt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,tt.__webglMultisampledFramebuffer);for(let ut=0;ut<dt.length;ut++){let lt=dt[ut];tt.__webglColorRenderbuffer[ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,tt.__webglColorRenderbuffer[ut]);let It=r.convert(lt.format,lt.colorSpace),qt=r.convert(lt.type),V=b(lt.internalFormat,It,qt,lt.normalized,lt.colorSpace,P.isXRRenderTarget===!0),ht=$t(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,ht,V,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,tt.__webglColorRenderbuffer[ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(tt.__webglDepthRenderbuffer=i.createRenderbuffer(),Et(tt.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ft){e.bindTexture(i.TEXTURE_CUBE_MAP,Mt.__webglTexture),F(i.TEXTURE_CUBE_MAP,T);for(let ut=0;ut<6;ut++)if(T.mipmaps.length>0)for(let lt=0;lt<T.mipmaps.length;lt++)ot(tt.__webglFramebuffer[ut][lt],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,lt);else ot(tt.__webglFramebuffer[ut],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);S(T)?M(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Ot){for(let ut=0,lt=dt.length;ut<lt;ut++){let It=dt[ut],qt=n.get(It),V=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(V=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(V,qt.__webglTexture),F(V,It),ot(tt.__webglFramebuffer,P,It,i.COLOR_ATTACHMENT0+ut,V,0),S(It)&&M(V)}e.unbindTexture()}else{let ut=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ut=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,Mt.__webglTexture),F(ut,T),T.mipmaps.length>0)for(let lt=0;lt<T.mipmaps.length;lt++)ot(tt.__webglFramebuffer[lt],P,T,i.COLOR_ATTACHMENT0,ut,lt);else ot(tt.__webglFramebuffer,P,T,i.COLOR_ATTACHMENT0,ut,0);S(T)?M(ut):T.mipmaps.length>0&&i.texParameteri(ut,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&Rt(P)}function D(P){let T=P.textures;for(let tt=0,Mt=T.length;tt<Mt;tt++){let dt=T[tt];if(S(dt)&&dt.mipmapsAutoUpdate===!0){let Ft=C(P),Ot=n.get(dt).__webglTexture;e.bindTexture(Ft,Ot),M(Ft),e.unbindTexture()}}}let Xt=[];function Pt(P){if(P.samples>0){if(xt(P)===!1){let T=P.textures,tt=P.width,Mt=P.height,dt=i.COLOR_BUFFER_BIT,Ft=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ot=n.get(P),ut=T.length>1;if(ut)for(let It=0;It<T.length;It++)e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let It=0;It<T.length;It++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(dt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(dt|=i.STENCIL_BUFFER_BIT)),ut){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ot.__webglColorRenderbuffer[It]);let qt=n.get(T[It]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,qt,0)}i.blitFramebuffer(0,0,tt,Mt,0,0,tt,Mt,dt,i.NEAREST),c===!0&&(Xt.length=0,Xt.push(i.COLOR_ATTACHMENT0+It),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Xt.push(Ft),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Xt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ut)for(let It=0;It<T.length;It++){e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,Ot.__webglColorRenderbuffer[It]);let qt=n.get(T[It]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,qt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&c){let T=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function $t(P){return Math.min(s.maxSamples,P.samples)}function xt(P){let T=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function te(P){let T=o.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function Nt(P,T){let tt=P.colorSpace,Mt=P.format,dt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||tt!==xa&&tt!==gs&&(Ce.getTransfer(tt)===Oe?(Mt!==Ci||dt!==qn)&&fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ue("WebGLTextures: Unsupported texture color space:",tt)),T}function Ht(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=jt,this.resetTextureUnits=K,this.getTextureUnits=ft,this.setTextureUnits=yt,this.setTexture2D=ct,this.setTexture2DArray=mt,this.setTexture3D=_t,this.setTextureCube=vt,this.rebindTextures=st,this.setupRenderTarget=gt,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=xt,this.dispose=k}function fb(i,t){function e(n,s=gs){let r,o=Ce.getTransfer(s);if(n===qn)return i.UNSIGNED_BYTE;if(n===hh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===uh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ed)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Qf)return i.BYTE;if(n===td)return i.SHORT;if(n===Eo)return i.UNSIGNED_SHORT;if(n===lh)return i.INT;if(n===Ai)return i.UNSIGNED_INT;if(n===ri)return i.FLOAT;if(n===Yn)return i.HALF_FLOAT;if(n===id)return i.ALPHA;if(n===sd)return i.RGB;if(n===Ci)return i.RGBA;if(n===Bi)return i.DEPTH_COMPONENT;if(n===qi)return i.DEPTH_STENCIL;if(n===fh)return i.RED;if(n===dh)return i.RED_INTEGER;if(n===Hs)return i.RG;if(n===ph)return i.RG_INTEGER;if(n===mh)return i.RGBA_INTEGER;if(n===ja||n===Qa||n===tc||n===ec)if(o===Oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ja)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===tc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ec)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ja)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===tc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ec)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===gh||n===xh||n===_h||n===vh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===gh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_h)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===yh||n===Mh||n===Sh||n===bh||n===Th||n===nc||n===wh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===yh||n===Mh)return o===Oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Sh)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===bh)return r.COMPRESSED_R11_EAC;if(n===Th)return r.COMPRESSED_SIGNED_R11_EAC;if(n===nc)return r.COMPRESSED_RG11_EAC;if(n===wh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Eh||n===Ah||n===Ch||n===Rh||n===Ph||n===Ih||n===Lh||n===Dh||n===Nh||n===Uh||n===Fh||n===Oh||n===kh||n===Bh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Eh)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ah)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ch)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Rh)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ph)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ih)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Lh)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dh)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Nh)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Uh)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fh)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Oh)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===kh)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bh)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zh||n===Gh||n===Vh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===zh)return o===Oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Gh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Hh||n===Wh||n===ic||n===Xh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Hh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ic)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===br?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var db=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pb=`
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

}`,Ld=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new La(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ke({vertexShader:db,fragmentShader:pb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ce(new on(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dd=class extends zi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,u=null,d=null,p=null,_=typeof XRWebGLBinding<"u",m=new Ld,x={},y=e.getContextAttributes(),S=null,M=null,C=[],b=[],g=new Tt,v=null,A=null,w=new En;w.viewport=new Ye;let N=new En;N.viewport=new Ye;let I=[w,N],L=new rh,U=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let ct=C[H];return ct===void 0&&(ct=new xo,C[H]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(H){let ct=C[H];return ct===void 0&&(ct=new xo,C[H]=ct),ct.getGripSpace()},this.getHand=function(H){let ct=C[H];return ct===void 0&&(ct=new xo,C[H]=ct),ct.getHandSpace()};function B(H){let ct=b.indexOf(H.inputSource);if(ct===-1)return;let mt=C[ct];mt!==void 0&&(mt.update(H.inputSource,H.frame,l||o),mt.dispatchEvent({type:H.type,data:H.inputSource}))}function G(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",$);for(let H=0;H<C.length;H++){let ct=b[H];ct!==null&&(b[H]=null,C[H].disconnect(ct))}U=null,k=null,m.reset();for(let H in x)delete x[H];if(t.setRenderTarget(S),d=null,u=null,f=null,s=null,M=null,jt.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(g.width,g.height,!1),A!==null){let H=A.camera;H.fov=A.fov,H.zoom=A.zoom,H.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",G),s.addEventListener("inputsourceschange",$),y.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(g),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let mt=null,_t=null,vt=null;y.depth&&(vt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=y.stencil?qi:Bi,_t=y.stencil?br:Ai);let q={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(q),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new Mn(u.textureWidth,u.textureHeight,{format:Ci,type:qn,depthTexture:new fs(u.textureWidth,u.textureHeight,_t,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let mt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,mt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Mn(d.framebufferWidth,d.framebufferHeight,{format:Ci,type:qn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),jt.setContext(s),jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function $(H){for(let ct=0;ct<H.removed.length;ct++){let mt=H.removed[ct],_t=b.indexOf(mt);_t>=0&&(b[_t]=null,C[_t].disconnect(mt))}for(let ct=0;ct<H.added.length;ct++){let mt=H.added[ct],_t=b.indexOf(mt);if(_t===-1){for(let q=0;q<C.length;q++)if(q>=b.length){b.push(mt),_t=q;break}else if(b[q]===null){b[q]=mt,_t=q;break}if(_t===-1)break}let vt=C[_t];vt&&vt.connect(mt)}}function Z(H,ct){ct===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(ct.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let ct=H.near,mt=H.far;m.texture!==null&&(m.depthNear>0&&(ct=m.depthNear),m.depthFar>0&&(mt=m.depthFar)),L.near=N.near=w.near=ct,L.far=N.far=w.far=mt,(U!==L.near||k!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),U=L.near,k=L.far),L.layers.mask=H.layers.mask|6,w.layers.mask=L.layers.mask&-5,N.layers.mask=L.layers.mask&-3;let _t=H.parent,vt=L.cameras;Z(L,_t);for(let q=0;q<vt.length;q++)Z(vt[q],_t);L.projectionMatrix.copy(w.projectionMatrix),L.projectionMatrixInverse.copy(w.projectionMatrixInverse),A===null&&H.isPerspectiveCamera&&(A={camera:H,fov:H.fov,zoom:H.zoom}),K(H,L,_t)};function K(H,ct,mt){mt===null?H.matrix.copy(ct.matrixWorld):(H.matrix.copy(mt.matrixWorld),H.matrix.invert(),H.matrix.multiply(ct.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(ct.projectionMatrix),H.projectionMatrixInverse.copy(ct.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=mr*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(H){c=H,u!==null&&(u.fixedFoveation=H),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=H)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(H){return x[H]};let ft=null;function yt(H,ct){if(h=ct.getViewerPose(l||o),p=ct,h!==null){let mt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let _t=!1;mt.length!==L.cameras.length&&(L.cameras.length=0,_t=!0);for(let Q=0;Q<mt.length;Q++){let F=mt[Q],X=null;if(d!==null)X=d.getViewport(F);else{let O=f.getViewSubImage(u,F);X=O.viewport,Q===0&&(t.setRenderTargetTextures(M,O.colorTexture,O.depthStencilTexture),t.setRenderTarget(M))}let R=I[Q];R===void 0&&(R=new En,R.layers.enable(Q),R.viewport=new Ye,I[Q]=R),R.matrix.fromArray(F.transform.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale),R.projectionMatrix.fromArray(F.projectionMatrix),R.projectionMatrixInverse.copy(R.projectionMatrix).invert(),R.viewport.set(X.x,X.y,X.width,X.height),Q===0&&(L.matrix.copy(R.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),_t===!0&&L.cameras.push(R)}let vt=s.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let Q=f.getDepthInformation(mt[0]);Q&&Q.isValid&&Q.texture&&m.init(Q,s.renderState)}if(vt&&vt.includes("camera-access")&&_){t.state.unbindTexture(),f=n.getBinding();for(let Q=0;Q<mt.length;Q++){let F=mt[Q].camera;if(F){let X=x[F];X||(X=new La,x[F]=X);let R=f.getCameraImage(F);X.sourceTexture=R}}}}for(let mt=0;mt<C.length;mt++){let _t=b[mt],vt=C[mt];_t!==null&&vt!==void 0&&vt.update(_t,ct,l||o)}ft&&ft(H,ct),ct.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ct}),p=null}let jt=new _g;jt.setAnimationLoop(yt),this.setAnimationLoop=function(H){ft=H},this.dispose=function(){}}},mb=new Te,Cg=new xe;Cg.set(-1,0,0,0,1,0,0,0,1);function gb(i,t){function e(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,pd(i)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,y,S,M){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),f(m,x)):x.isMeshPhongMaterial?(r(m,x),h(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),u(m,x),x.isMeshPhysicalMaterial&&d(m,x,M)):x.isMeshMatcapMaterial?(r(m,x),p(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),_(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(o(m,x),x.isLineDashedMaterial&&a(m,x)):x.isPointsMaterial?c(m,x,y,S):x.isSpriteMaterial?l(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,e(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===dn&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,e(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===dn&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,e(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,e(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let y=t.get(x),S=y.envMap,M=y.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(mb.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Cg),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,m.aoMapTransform))}function o(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform))}function a(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function c(m,x,y,S){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*y,m.scale.value=S*.5,x.map&&(m.map.value=x.map,e(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function l(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function f(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function u(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function d(m,x,y){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===dn&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,x){x.matcap&&(m.matcap.value=x.matcap)}function _(m,x){let y=t.get(x).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function xb(i,t,e,n){let s={},r={};function o(y,S){let M=S.program;n.uniformBlockBinding(y,M,s[y.id])}function a(y,S){let M=s[y.id];M===void 0&&(p(y),M=c(y),s[y.id]=M,y.addEventListener("dispose",m));let C=S.program;n.updateUBOMapping(y,C);let b=t.render.frame;r[y.id]!==b&&(l(y),r[y.id]=b)}function c(y){let S=i.createBuffer(),M=y.__size,C=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,M,C),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function l(y){let S=s[y.id],M=y.uniforms,C=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let b=0,g=M.length;b<g;b++){let v=M[b];if(Array.isArray(v))for(let A=0,w=v.length;A<w;A++)h(v[A],b,A,C);else h(v,b,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,S,M,C){if(u(y,S,M,C)===!0){let b=y.__offset,g=y.value;if(Array.isArray(g)){let v=0;for(let A=0;A<g.length;A++){let w=g[A],N=_(w,!0);f(w,y.__data,v),v+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,y.__data)}}function f(y,S,M){typeof y=="number"||typeof y=="boolean"?S[M]=y:y.isMatrix3?(S[M]=y.elements[0],S[M+1]=y.elements[1],S[M+2]=y.elements[2],S[M+3]=0,S[M+4]=y.elements[3],S[M+5]=y.elements[4],S[M+6]=y.elements[5],S[M+7]=0,S[M+8]=y.elements[6],S[M+9]=y.elements[7],S[M+10]=y.elements[8],S[M+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-M),M):y.toArray(S,M)}function u(y,S,M,C){let b=y.value,g=S+"_"+M;if(Array.isArray(b)){C[g]===void 0&&(C[g]=[]);let v=C[g],A=!1;for(let w=0;w<b.length;w++)d(b[w],v,w)===!0&&(A=!0);return A}return d(b,C,g)}function d(y,S,M){if(S[M]===void 0)return typeof y=="number"||typeof y=="boolean"?S[M]=y:ArrayBuffer.isView(y)?S[M]=y.slice():S[M]=y.clone(),!0;{let C=S[M];if(typeof y=="number"||typeof y=="boolean"){if(C!==y)return S[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(C.equals(y)===!1)return C.copy(y),!0}}return!1}function p(y){let S=y.uniforms,M=0,C=16;for(let g=0,v=S.length;g<v;g++){let A=Array.isArray(S[g])?S[g]:[S[g]];for(let w=0,N=A.length;w<N;w++){let I=A[w],L=Array.isArray(I.value)?I.value:[I.value],U=Array.isArray(S[g])||Array.isArray(I.value),k=M;for(let G=0,$=L.length;G<$;G++){let Z=L[G],K=_(Z,U),ft=M%C,yt=ft%K.boundary,jt=ft+yt;M+=yt,jt!==0&&C-jt<K.storage&&(M+=C-jt),G===0&&(k=M),M+=K.storage}let B=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new B((M-k)/Float32Array.BYTES_PER_ELEMENT),I.__offset=k}}let b=M%C;return b>0&&(M+=C-b),y.__size=M,y.__cache={},this}function _(y,S){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):fe("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(y){let S=y.target;S.removeEventListener("dispose",m),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function x(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:x}}var _b=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Yi=null;function vb(){return Yi===null&&(Yi=new Ds(_b,16,16,Hs,Yn),Yi.name="DFG_LUT",Yi.minFilter=yn,Yi.magFilter=yn,Yi.wrapS=Oi,Yi.wrapT=Oi,Yi.generateMipmaps=!1,Yi.needsUpdate=!0),Yi}var Kh=class{constructor(t={}){let{canvas:e=k0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=qn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=d,m=new Set([mh,ph,dh]),x=new Set([qn,Ai,Eo,br,hh,uh]),y=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,b=null,g=[],v=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,N=!1,I=null,L=null,U=null,k=null;this._outputColorSpace=ln;let B=0,G=0,$=null,Z=-1,K=null,ft=new Ye,yt=new Ye,jt=null,H=new Zt(0),ct=0,mt=e.width,_t=e.height,vt=1,q=null,et=null,Q=new Ye(0,0,mt,_t),F=new Ye(0,0,mt,_t),X=!1,R=new Us,O=new kl,z=!1,j=!1,ot=new Te,Et=new W,wt=new Ye,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function gt(){return $===null?vt:1}let D=n;function Xt(E,Y){return e.getContext(E,Y)}let Pt,$t,xt,te,Nt,Ht,P,T,tt,Mt,dt,Ft,Ot,ut,lt,It,qt,V,ht,St,Lt,Ut,zt;try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ve,!1),e.addEventListener("webglcontextrestored",ee,!1),e.addEventListener("webglcontextcreationerror",Vt,!1),D===null){let Y="webgl2";if(D=Xt(Y,E),D===null)throw Xt(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}he()}catch(E){throw e.removeEventListener("webglcontextlost",ve,!1),e.removeEventListener("webglcontextrestored",ee,!1),e.removeEventListener("webglcontextcreationerror",Vt,!1),ue("WebGLRenderer: "+E.message),E}function he(){Pt=new PM(D),Pt.init(),Lt=new fb(D,Pt),$t=new vM(D,Pt,t,Lt),xt=new hb(D,Pt),$t.reversedDepthBuffer&&u&&xt.buffers.depth.setReversed(!0),L=D.createFramebuffer(),U=D.createFramebuffer(),k=D.createFramebuffer(),te=new DM(D),Nt=new JS,Ht=new ub(D,Pt,xt,Nt,$t,Lt,te),P=new RM(w),T=new Lv(D),Ut=new xM(D,T),tt=new IM(D,T,te,Ut),Mt=new UM(D,tt,T,Ut,te),V=new NM(D,$t,Ht),lt=new yM(Nt),dt=new ZS(w,P,Pt,$t,Ut,lt),Ft=new gb(w,Nt),Ot=new jS,ut=new sb(Pt),qt=new gM(w,P,xt,Mt,p,c),It=new lb(w,Mt,$t),zt=new xb(D,te,$t,xt),ht=new _M(D,Pt,te),St=new LM(D,Pt,te),te.programs=dt.programs,w.capabilities=$t,w.extensions=Pt,w.properties=Nt,w.renderLists=Ot,w.shadowMap=It,w.state=xt,w.info=te}_!==qn&&(A=new OM(_,e.width,e.height,a,s,r));let bt=new Dd(w,D);this.xr=bt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let E=Pt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Pt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return vt},this.setPixelRatio=function(E){E===void 0||E===vt||(vt=E,this.setSize(mt,_t,!1))},this.getSize=function(E){return E.set(mt,_t)},this.setSize=function(E,Y,at=!0){if(bt.isPresenting){fe("WebGLRenderer: Can't change size while VR device is presenting.");return}mt=E,_t=Y,e.width=Math.floor(E*vt),e.height=Math.floor(Y*vt),at===!0&&(e.style.width=E+"px",e.style.height=Y+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,E,Y)},this.getDrawingBufferSize=function(E){return E.set(mt*vt,_t*vt).floor()},this.setDrawingBufferSize=function(E,Y,at){mt=E,_t=Y,vt=at,e.width=Math.floor(E*at),e.height=Math.floor(Y*at),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,E,Y)},this.setEffects=function(E){if(_===qn){ue("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let Y=0;Y<E.length;Y++)if(E[Y].isOutputPass===!0){fe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(ft)},this.getViewport=function(E){return E.copy(Q)},this.setViewport=function(E,Y,at,it){E.isVector4?Q.set(E.x,E.y,E.z,E.w):Q.set(E,Y,at,it),xt.viewport(ft.copy(Q).multiplyScalar(gt()).round())},this.getScissor=function(E){return E.copy(F)},this.setScissor=function(E,Y,at,it){E.isVector4?F.set(E.x,E.y,E.z,E.w):F.set(E,Y,at,it),xt.scissor(yt.copy(F).multiplyScalar(gt()).round())},this.getScissorTest=function(){return X},this.setScissorTest=function(E){xt.setScissorTest(X=E)},this.setOpaqueSort=function(E){q=E},this.setTransparentSort=function(E){et=E},this.getClearColor=function(E){return E.copy(qt.getClearColor())},this.setClearColor=function(){qt.setClearColor(...arguments)},this.getClearAlpha=function(){return qt.getClearAlpha()},this.setClearAlpha=function(){qt.setClearAlpha(...arguments)},this.clear=function(E=!0,Y=!0,at=!0){let it=0;if(E){let rt=!1;if($!==null){let kt=$.texture.format;rt=m.has(kt)}if(rt){let kt=$.texture.type,ne=x.has(kt),Bt=qt.getClearColor(),Yt=qt.getClearAlpha(),le=Bt.r,pe=Bt.g,Ae=Bt.b;ne?(y[0]=le,y[1]=pe,y[2]=Ae,y[3]=Yt,D.clearBufferuiv(D.COLOR,0,y)):(S[0]=le,S[1]=pe,S[2]=Ae,S[3]=Yt,D.clearBufferiv(D.COLOR,0,S))}else it|=D.COLOR_BUFFER_BIT}Y&&(it|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),at&&(it|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),it!==0&&D.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),I=E},this.dispose=function(){e.removeEventListener("webglcontextlost",ve,!1),e.removeEventListener("webglcontextrestored",ee,!1),e.removeEventListener("webglcontextcreationerror",Vt,!1),A!==null&&A.dispose(),qt.dispose(),Ot.dispose(),ut.dispose(),Ht.dispose(),Nt.dispose(),P.dispose(),Mt.dispose(),tt.dispose(),Ut.dispose(),zt.dispose(),dt.dispose(),bt.dispose(),bt.removeEventListener("sessionstart",Xr),bt.removeEventListener("sessionend",qr),Bn.stop()};function ve(E){E.preventDefault(),ya("WebGLRenderer: Context Lost."),N=!0}function ee(){ya("WebGLRenderer: Context Restored."),N=!1;let E=te.autoReset,Y=It.enabled,at=It.autoUpdate,it=It.needsUpdate,rt=It.type;he(),te.autoReset=E,It.enabled=Y,It.autoUpdate=at,It.needsUpdate=it,It.type=rt}function Vt(E){ue("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ge(E){let Y=E.target;Y.removeEventListener("dispose",ge),Qe(Y)}function Qe(E){wn(E),Nt.remove(E)}function wn(E){let Y=Nt.get(E).programs;Y!==void 0&&(Y.forEach(function(at){dt.releaseProgram(at)}),(E.isShaderMaterial||E.isNodeMaterial)&&dt.releaseShaderCache(E))}this.renderBufferDirect=function(E,Y,at,it,rt,kt){Y===null&&(Y=Rt);let ne=rt.isMesh&&rt.matrixWorld.determinantAffine()<0,Bt=Jx(E,Y,at,it,rt);xt.setMaterial(it,ne);let Yt=at.index,le=1;if(it.wireframe===!0){if(Yt=tt.getWireframeAttribute(at),Yt===void 0)return;le=2}let pe=at.drawRange,Ae=at.attributes.position,oe=pe.start*le,we=(pe.start+pe.count)*le;kt!==null&&(oe=Math.max(oe,kt.start*le),we=Math.min(we,(kt.start+kt.count)*le)),Yt!==null?(oe=Math.max(oe,0),we=Math.min(we,Yt.count)):Ae!=null&&(oe=Math.max(oe,0),we=Math.min(we,Ae.count));let rn=we-oe;if(rn<0||rn===1/0)return;Ut.setup(rt,it,Bt,at,Yt);let Xe,He=ht;if(Yt!==null&&(Xe=T.get(Yt),He=St,He.setIndex(Xe)),rt.isMesh)it.wireframe===!0?(xt.setLineWidth(it.wireframeLinewidth*gt()),He.setMode(D.LINES)):He.setMode(D.TRIANGLES);else if(rt.isLine){let Cn=it.linewidth;Cn===void 0&&(Cn=1),xt.setLineWidth(Cn*gt()),rt.isLineSegments?He.setMode(D.LINES):rt.isLineLoop?He.setMode(D.LINE_LOOP):He.setMode(D.LINE_STRIP)}else rt.isPoints?He.setMode(D.POINTS):rt.isSprite&&He.setMode(D.TRIANGLES);if(rt.isBatchedMesh)if(Pt.get("WEBGL_multi_draw"))He.renderMultiDraw(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount);else{let Cn=rt._multiDrawStarts,ie=rt._multiDrawCounts,zn=rt._multiDrawCount,Ne=Yt?T.get(Yt).bytesPerElement:1,or=Nt.get(it).currentProgram.getUniforms();for(let Rn=0;Rn<zn;Rn++)or.setValue(D,"_gl_DrawID",Rn),He.render(Cn[Rn]/Ne,ie[Rn])}else if(rt.isInstancedMesh)He.renderInstances(oe,rn,rt.count);else if(at.isInstancedBufferGeometry){let Cn=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,ie=Math.min(at.instanceCount,Cn);He.renderInstances(oe,rn,ie)}else He.render(oe,rn)};function kn(E,Y,at,it){I!==null&&E.isNodeMaterial&&I.setObject(it,E),z===!0&&lt.setState(E,at,!1),E.transparent===!0&&E.side===je&&E.forceSinglePass===!1?(E.side=dn,E.needsUpdate=!0,ta(E,Y,it),E.side=Gs,E.needsUpdate=!0,ta(E,Y,it),E.side=je):ta(E,Y,it)}this.compile=function(E,Y,at=null){at===null&&(at=E),I!==null&&I.renderStart(E,Y,at),b=ut.get(at),b.init(Y),v.push(b),at.traverseVisible(function(rt){rt.isLight&&rt.layers.test(Y.layers)&&(b.pushLight(rt),rt.castShadow&&b.pushShadow(rt))}),E!==at&&E.traverseVisible(function(rt){rt.isLight&&rt.layers.test(Y.layers)&&(b.pushLight(rt),rt.castShadow&&b.pushShadow(rt))}),b.setupLights(),I!==null&&I.updateLights(b.state.lightsArray),j=this.localClippingEnabled,z=lt.init(this.clippingPlanes,j),z===!0&&lt.setGlobalState(this.clippingPlanes,Y),I!==null&&It.render(b.state.shadowsArray,at,Y);let it=new Set;return E.traverse(function(rt){if(!(rt.isMesh||rt.isPoints||rt.isLine||rt.isSprite))return;let kt=rt.material;if(kt)if(Array.isArray(kt))for(let ne=0;ne<kt.length;ne++){let Bt=kt[ne];kn(Bt,at,Y,rt),it.add(Bt)}else kn(kt,at,Y,rt),it.add(kt)}),b=v.pop(),I!==null&&I.renderEnd(),it},this.compileAsync=function(E,Y,at=null){let it=this.compile(E,Y,at);return new Promise(rt=>{function kt(){if(it.forEach(function(ne){let Yt=Nt.get(ne).currentProgram;(Yt===void 0||Yt.isReady())&&it.delete(ne)}),it.size===0){rt(E);return}setTimeout(kt,10)}Pt.get("KHR_parallel_shader_compile")!==null?kt():setTimeout(kt,10)})};let jo=null;function Qo(E){jo&&jo(E)}function Xr(){Bn.stop()}function qr(){Bn.start()}let Bn=new _g;Bn.setAnimationLoop(Qo),typeof self<"u"&&Bn.setContext(self),this.setAnimationLoop=function(E){jo=E,bt.setAnimationLoop(E),E===null?Bn.stop():Bn.start()},bt.addEventListener("sessionstart",Xr),bt.addEventListener("sessionend",qr),this.render=function(E,Y){if(Y!==void 0&&Y.isCamera!==!0){ue("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;I!==null&&I.renderStart(E,Y);let at=bt.enabled===!0&&bt.isPresenting===!0,it=A!==null&&($===null||at)&&A.begin(w,$);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),bt.enabled===!0&&bt.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(bt.cameraAutoUpdate===!0&&bt.updateCamera(Y),Y=bt.getCamera()),E.isScene===!0&&E.onBeforeRender(w,E,Y,$),b=ut.get(E,v.length),b.init(Y),b.state.textureUnits=Ht.getTextureUnits(),v.push(b),ot.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?O.setFromArrayCamera(Y):R.setFromProjectionMatrix(ot,hi,Y.reversedDepth),j=this.localClippingEnabled,z=lt.init(this.clippingPlanes,j),C=Ot.get(E,g.length),C.init(),g.push(C),this.info.render.frame++,bt.enabled===!0&&bt.isPresenting===!0){let ne=w.xr.getDepthSensingMesh();ne!==null&&Di(ne,Y,-1/0,w.sortObjects)}Di(E,Y,0,w.sortObjects),C.finish(),I!==null&&I.updateLights(b.state.lightsArray),w.sortObjects===!0&&C.sort(q,et),st=bt.enabled===!1||bt.isPresenting===!1||bt.hasDepthSensing()===!1,st&&qt.addToRenderList(C,E),this.info.autoReset===!0&&this.info.reset(),z===!0&&lt.beginShadows();let rt=b.state.shadowsArray;if(It.render(rt,E,Y),z===!0&&lt.endShadows(),(it&&A.hasRenderPass())===!1){let ne=C.opaque,Bt=C.transmissive;if(b.setupLights(),Y.isArrayCamera){let Yt=Y.cameras;if(Bt.length>0)for(let le=0,pe=Yt.length;le<pe;le++){let Ae=Yt[le];fm(ne,Bt,E,Ae)}st&&qt.render(E);for(let le=0,pe=Yt.length;le<pe;le++){let Ae=Yt[le];zc(C,E,Ae,Ae.viewport)}}else Bt.length>0&&fm(ne,Bt,E,Y),st&&qt.render(E),zc(C,E,Y)}$!==null&&G===0&&(Ht.updateMultisampleRenderTarget($),Ht.updateRenderTargetMipmap($)),it&&A.end(w),E.isScene===!0&&E.onAfterRender(w,E,Y),Ut.resetDefaultState(),Z=-1,K=null,v.pop(),v.length>0?(b=v[v.length-1],Ht.setTextureUnits(b.state.textureUnits),z===!0&&lt.setGlobalState(w.clippingPlanes,b.state.camera)):b=null,g.pop(),g.length>0?C=g[g.length-1]:C=null,I!==null&&I.renderEnd()};function Di(E,Y,at,it){if(E.visible===!1)return;if(E.layers.test(Y.layers)){if(E.isGroup)at=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(Y);else if(E.isLight)b.pushLight(E),E.castShadow&&b.pushShadow(E);else if(E.isSprite){let ne=Y.isArrayCamera?O:R;if(!E.frustumCulled||E.intersectsFrustum(ne)){it&&wt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ot);let Bt=Mt.update(E),Yt=E.material;Yt.visible&&C.push(E,Bt,Yt,at,wt.z,null,Y)}}else if(E.isMesh||E.isLine||E.isPoints){let ne=Y.isArrayCamera?O:R;if(!E.frustumCulled||E.intersectsFrustum(ne)){let Bt=Mt.update(E),Yt=E.material;if(it&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),wt.copy(E.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),wt.copy(Bt.boundingSphere.center)),wt.applyMatrix4(E.matrixWorld).applyMatrix4(ot)),Array.isArray(Yt)){let le=Bt.groups;for(let pe=0,Ae=le.length;pe<Ae;pe++){let oe=le[pe],we=Yt[oe.materialIndex];we&&we.visible&&C.push(E,Bt,we,at,wt.z,oe,Y)}}else Yt.visible&&C.push(E,Bt,Yt,at,wt.z,null,Y)}}}let kt=E.children;for(let ne=0,Bt=kt.length;ne<Bt;ne++)Di(kt[ne],Y,at,it)}function zc(E,Y,at,it){let{opaque:rt,transmissive:kt,transparent:ne}=E;b.setupLightsView(at),z===!0&&lt.setGlobalState(w.clippingPlanes,at),it&&xt.viewport(ft.copy(it)),rt.length>0&&Gc(rt,Y,at),kt.length>0&&Gc(kt,Y,at),ne.length>0&&Gc(ne,Y,at),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function fm(E,Y,at,it){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[it.id]===void 0){let oe=Pt.has("EXT_color_buffer_half_float")||Pt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[it.id]=new Mn(1,1,{generateMipmaps:!0,type:oe?Yn:qn,minFilter:Xi,samples:Math.max(4,$t.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ce.workingColorSpace})}let kt=b.state.transmissionRenderTarget[it.id],ne=it.viewport||ft;kt.setSize(ne.z*w.transmissionResolutionScale,ne.w*w.transmissionResolutionScale);let Bt=w.getRenderTarget(),Yt=w.getActiveCubeFace(),le=w.getActiveMipmapLevel();w.setRenderTarget(kt),w.getClearColor(H),ct=w.getClearAlpha(),ct<1&&w.setClearColor(16777215,.5),w.clear(),st&&qt.render(at);let pe=w.toneMapping;w.toneMapping=fi;let Ae=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),b.setupLightsView(it),z===!0&&lt.setGlobalState(w.clippingPlanes,it),Gc(E,at,it),Ht.updateMultisampleRenderTarget(kt),Ht.updateRenderTargetMipmap(kt),Pt.has("WEBGL_multisampled_render_to_texture")===!1){let oe=!1;for(let we=0,rn=Y.length;we<rn;we++){let Xe=Y[we],{object:He,geometry:Cn,material:ie,group:zn}=Xe;if(ie.side===je&&He.layers.test(it.layers)){let Ne=ie.side;ie.side=dn,ie.needsUpdate=!0,dm(He,at,it,Cn,ie,zn),ie.side=Ne,ie.needsUpdate=!0,oe=!0}}oe===!0&&(Ht.updateMultisampleRenderTarget(kt),Ht.updateRenderTargetMipmap(kt))}w.setRenderTarget(Bt,Yt,le),w.setClearColor(H,ct),Ae!==void 0&&(it.viewport=Ae),w.toneMapping=pe}function Gc(E,Y,at){let it=Y.isScene===!0?Y.overrideMaterial:null;for(let rt=0,kt=E.length;rt<kt;rt++){let ne=E[rt],{object:Bt,geometry:Yt,group:le}=ne,pe=ne.material;pe.allowOverride===!0&&it!==null&&(pe=it),Bt.layers.test(at.layers)&&dm(Bt,Y,at,Yt,pe,le)}}function dm(E,Y,at,it,rt,kt){I!==null&&rt.isNodeMaterial&&I.setObject(E,rt),E.onBeforeRender(w,Y,at,it,rt,kt),E.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),rt.onBeforeRender(w,Y,at,it,E,kt),rt.transparent===!0&&rt.side===je&&rt.forceSinglePass===!1?(rt.side=dn,rt.needsUpdate=!0,w.renderBufferDirect(at,Y,it,rt,E,kt),rt.side=Gs,rt.needsUpdate=!0,w.renderBufferDirect(at,Y,it,rt,E,kt),rt.side=je):w.renderBufferDirect(at,Y,it,rt,E,kt),E.onAfterRender(w,Y,at,it,rt,kt)}function pm(E){let Y=0;for(let at of E)at.texture!==null&&Y++;return Y}function ta(E,Y,at){Y.isScene!==!0&&(Y=Rt);let it=Nt.get(E),rt=b.state.lights,kt=b.state.shadowsArray,ne=rt.state.version,Bt=dt.getParameters(E,rt.state,kt,Y,at,b.state.lightProbeGridArray),Yt=dt.getProgramCacheKey(Bt),le=it.programs;it.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?Y.environment:null,it.fog=Y.fog;let pe=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;it.envMap=P.get(E.envMap||it.environment,pe),it.envMapRotation=it.environment!==null&&E.envMap===null?Y.environmentRotation:E.envMapRotation,le===void 0&&(E.addEventListener("dispose",ge),le=new Map,it.programs=le,it.programVariants=new Map);let Ae=le.get(Yt);if(Ae!==void 0){if(it.currentProgram===Ae&&it.lightsStateVersion===ne)return gm(E,Bt),Ae}else Bt.uniforms=dt.getUniforms(E),I!==null&&E.isNodeMaterial&&I.build(E,at,Bt),E.onBeforeCompile(Bt,w),Ae=dt.acquireProgram(Bt,Yt),le.set(Yt,Ae),it.uniforms=Bt.uniforms;let oe=it.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(oe.clippingPlanes=lt.uniform),gm(E,Bt),it.needsLights=jx(E),it.lightsStateVersion=ne,it.needsLights&&(oe.ambientLightColor.value=rt.state.ambient,oe.sunLights.value=rt.state.sun,oe.sunLightShadows.value=rt.state.sunShadow,oe.directionalLights.value=rt.state.directional,oe.directionalLightShadows.value=rt.state.directionalShadow,oe.spotLights.value=rt.state.spot,oe.spotLightShadows.value=rt.state.spotShadow,oe.rectAreaLights.value=rt.state.rectArea,oe.ltc_1.value=rt.state.rectAreaLTC1,oe.ltc_2.value=rt.state.rectAreaLTC2,oe.pointLights.value=rt.state.point,oe.pointLightShadows.value=rt.state.pointShadow,oe.hemisphereLights.value=rt.state.hemi,oe.sunShadowMatrix.value=rt.state.sunShadowMatrix,oe.sunShadowCascade.value=rt.state.sunShadowCascade,oe.directionalShadowMatrix.value=rt.state.directionalShadowMatrix,oe.spotLightMatrix.value=rt.state.spotLightMatrix,oe.spotLightMap.value=rt.state.spotLightMap,oe.pointShadowMatrix.value=rt.state.pointShadowMatrix),it.numLightProbeGrids=pm(b.state.lightProbeGridArray),it.currentProgram=Ae,it.uniformsList=null,Ae}function Zx(E,Y,at,it,rt){let kt=Nt.get(E),ne=kt.currentProgram.id+","+it+","+rt,Bt=kt.programVariants.get(ne);return Bt===void 0?(Bt=ta(E,Y,at),kt.programVariants.set(ne,Bt)):(kt.currentProgram=Bt,kt.uniformsList=null,kt.outputColorSpace=it,kt.toneMapping=rt),Bt}function mm(E){if(E.uniformsList===null){let Y=E.currentProgram.getUniforms();E.uniformsList=Ao.seqWithValue(Y.seq,E.uniforms)}return E.uniformsList}function gm(E,Y){let at=Nt.get(E);at.outputColorSpace=Y.outputColorSpace,at.batching=Y.batching,at.batchingColor=Y.batchingColor,at.instancing=Y.instancing,at.instancingColor=Y.instancingColor,at.instancingMorph=Y.instancingMorph,at.skinning=Y.skinning,at.morphTargets=Y.morphTargets,at.morphNormals=Y.morphNormals,at.morphColors=Y.morphColors,at.morphTargetsCount=Y.morphTargetsCount,at.numClippingPlanes=Y.numClippingPlanes,at.numIntersection=Y.numClipIntersection,at.vertexAlphas=Y.vertexAlphas,at.vertexTangents=Y.vertexTangents,at.toneMapping=Y.toneMapping}function Jx(E,Y,at,it,rt){Y.isScene!==!0&&(Y=Rt),Ht.resetTextureUnits();let kt=Y.fog,ne=it.isMeshStandardMaterial||it.isMeshLambertMaterial||it.isMeshPhongMaterial?Y.environment:null,Bt=$===null?w.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Ce.workingColorSpace,Yt=it.isMeshStandardMaterial||it.isMeshLambertMaterial&&!it.envMap||it.isMeshPhongMaterial&&!it.envMap,le=P.get(it.envMap||ne,Yt),pe=it.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,Ae=!!at.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),oe=!!at.morphAttributes.position,we=!!at.morphAttributes.normal,rn=!!at.morphAttributes.color,Xe=fi;it.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Xe=w.toneMapping);let He=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,Cn=He!==void 0?He.length:0,ie=Nt.get(it),zn=b.state.lights;if(z===!0&&(j===!0||E!==K)){let Ze=E===K&&it.id===Z;lt.setState(it,E,Ze)}let Ne=!1,or=!1;it.version===ie.__version?ie.needsLights&&ie.lightsStateVersion!==zn.state.version||rt.isBatchedMesh&&ie.batching===!1||!rt.isBatchedMesh&&ie.batching===!0||rt.isBatchedMesh&&ie.batchingColor===!0&&rt._colorsTexture===null||rt.isBatchedMesh&&ie.batchingColor===!1&&rt._colorsTexture!==null||rt.isInstancedMesh&&ie.instancing===!1||!rt.isInstancedMesh&&ie.instancing===!0||rt.isSkinnedMesh&&ie.skinning===!1||!rt.isSkinnedMesh&&ie.skinning===!0||rt.isInstancedMesh&&ie.instancingColor===!0&&rt.instanceColor===null||rt.isInstancedMesh&&ie.instancingColor===!1&&rt.instanceColor!==null||rt.isInstancedMesh&&ie.instancingMorph===!0&&rt.morphTexture===null||rt.isInstancedMesh&&ie.instancingMorph===!1&&rt.morphTexture!==null||ie.envMap!==le||it.fog===!0&&ie.fog!==kt||ie.numClippingPlanes!==void 0&&(ie.numClippingPlanes!==lt.numPlanes||ie.numIntersection!==lt.numIntersection)||ie.vertexAlphas!==pe||ie.vertexTangents!==Ae||ie.morphTargets!==oe||ie.morphNormals!==we||ie.morphColors!==rn||ie.morphTargetsCount!==Cn||ie.numLightProbeGrids!==pm(b.state.lightProbeGridArray)?Ne=!0:(ie.outputColorSpace!==Bt||ie.toneMapping!==Xe)&&(or=!0):(Ne=!0,ie.__version=it.version);let Rn=ie.currentProgram;(Ne===!0||or===!0)&&(Rn=or===!0?Zx(it,Y,rt,Bt,Xe):ta(it,Y,rt),I&&it.isNodeMaterial&&I.onUpdateProgram(it,Rn,ie));let Vc=!1,As=!1,ar=!1,Ie=Rn.getUniforms(),_n=ie.uniforms;if(xt.useProgram(Rn.program)&&(Vc=!0,As=!0,ar=!0),it.id!==Z&&(Z=it.id,As=!0),Vc||K!==E){xt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Ie.setValue(D,"projectionMatrix",E.projectionMatrix),Ie.setValue(D,"viewMatrix",E.matrixWorldInverse);let fn=Ie.map.cameraPosition;fn!==void 0&&fn.setValue(D,Et.setFromMatrixPosition(E.matrixWorld)),$t.logarithmicDepthBuffer&&Ie.setValue(D,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&Ie.setValue(D,"isOrthographic",E.isOrthographicCamera===!0),K!==E&&(K=E,As=!0,ar=!0)}if(ie.needsLights&&(zn.state.sunShadowMap.length>0&&Ie.setValue(D,"sunShadowMap",zn.state.sunShadowMap,Ht),zn.state.directionalShadowMap.length>0&&Ie.setValue(D,"directionalShadowMap",zn.state.directionalShadowMap,Ht),zn.state.spotShadowMap.length>0&&Ie.setValue(D,"spotShadowMap",zn.state.spotShadowMap,Ht),zn.state.pointShadowMap.length>0&&Ie.setValue(D,"pointShadowMap",zn.state.pointShadowMap,Ht)),rt.isSkinnedMesh){Ie.setOptional(D,rt,"bindMatrix"),Ie.setOptional(D,rt,"bindMatrixInverse");let Ze=rt.skeleton;Ze&&(Ze.boneTexture===null&&Ze.computeBoneTexture(),Ie.setValue(D,"boneTexture",Ze.boneTexture,Ht))}rt.isBatchedMesh&&(Ie.setOptional(D,rt,"batchingTexture"),Ie.setValue(D,"batchingTexture",rt._matricesTexture,Ht),Ie.setOptional(D,rt,"batchingIdTexture"),Ie.setValue(D,"batchingIdTexture",rt._indirectTexture,Ht),Ie.setOptional(D,rt,"batchingColorTexture"),rt._colorsTexture!==null&&Ie.setValue(D,"batchingColorTexture",rt._colorsTexture,Ht));let yi=at.morphAttributes;if((yi.position!==void 0||yi.normal!==void 0||yi.color!==void 0)&&V.update(rt,at,Rn),(As||ie.receiveShadow!==rt.receiveShadow)&&(ie.receiveShadow=rt.receiveShadow,Ie.setValue(D,"receiveShadow",rt.receiveShadow)),(it.isMeshStandardMaterial||it.isMeshLambertMaterial||it.isMeshPhongMaterial)&&it.envMap===null&&Y.environment!==null&&(_n.envMapIntensity.value=Y.environmentIntensity),_n.dfgLUT!==void 0&&(_n.dfgLUT.value=vb()),As){if(Ie.setValue(D,"toneMappingExposure",w.toneMappingExposure),ie.needsLights&&Kx(_n,ar),kt&&it.fog===!0&&Ft.refreshFogUniforms(_n,kt),Ft.refreshMaterialUniforms(_n,it,vt,_t,b.state.transmissionRenderTarget[E.id]),ie.needsLights&&ie.numLightProbeGrids>0){let Ze=M,fn=0;for(let Ni of b.state.lightProbeGridArray)Ni.texture!==null&&(Ze.textures[fn]=Ni.texture,Ze.min[fn]=Ni.boundingBox.min,Ze.max[fn]=Ni.boundingBox.max,Ze.resolution[fn]=Ni.resolution,Ze.intensity[fn]=Ni.intensity,fn++);for(let Ni in Ze)Ze[Ni].length=fn;_n.probesSH.value=Ze.textures,_n.probesMin.value=Ze.min,_n.probesMax.value=Ze.max,_n.probesResolution.value=Ze.resolution,_n.probesIntensity.value=Ze.intensity}Ao.upload(D,mm(ie),_n,Ht)}if(it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(Ao.upload(D,mm(ie),_n,Ht),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&Ie.setValue(D,"center",rt.center),Ie.setValue(D,"modelViewMatrix",rt.modelViewMatrix),Ie.setValue(D,"normalMatrix",rt.normalMatrix),Ie.setValue(D,"modelMatrix",rt.matrixWorld),it.uniformsGroups!==void 0){let Ze=it.uniformsGroups;for(let fn=0,Ni=Ze.length;fn<Ni;fn++){let _m=Ze[fn];zt.update(_m,Rn),zt.bind(_m,Rn)}}return Rn}function Kx(E,Y){E.ambientLightColor.needsUpdate=Y,E.sunLights.needsUpdate=Y,E.sunLightShadows.needsUpdate=Y,E.directionalLights.needsUpdate=Y,E.directionalLightShadows.needsUpdate=Y,E.pointLights.needsUpdate=Y,E.pointLightShadows.needsUpdate=Y,E.spotLights.needsUpdate=Y,E.spotLightShadows.needsUpdate=Y,E.rectAreaLights.needsUpdate=Y,E.hemisphereLights.needsUpdate=Y}function jx(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(E,Y,at){let it=Nt.get(E);it.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,it.__autoAllocateDepthBuffer===!1&&(it.__useRenderToTexture=!1),Nt.get(E.texture).__webglTexture=Y,Nt.get(E.depthTexture).__webglTexture=it.__autoAllocateDepthBuffer?void 0:at,it.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,Y){let at=Nt.get(E);at.__webglFramebuffer=Y,at.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(E,Y=0,at=0){$=E,B=Y,G=at;let it=null,rt=!1,kt=!1;if(E){let Bt=Nt.get(E);if(Bt.__useDefaultFramebuffer!==void 0){xt.bindFramebuffer(D.FRAMEBUFFER,Bt.__webglFramebuffer),ft.copy(E.viewport),yt.copy(E.scissor),jt=E.scissorTest,xt.viewport(ft),xt.scissor(yt),xt.setScissorTest(jt),Z=-1;return}else if(Bt.__webglFramebuffer===void 0)Ht.setupRenderTarget(E);else if(Bt.__hasExternalTextures)Ht.rebindTextures(E,Nt.get(E.texture).__webglTexture,Nt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let pe=E.depthTexture;if(Bt.__boundDepthTexture!==pe){if(pe!==null&&Nt.has(pe)&&(E.width!==pe.image.width||E.height!==pe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ht.setupDepthRenderbuffer(E)}}let Yt=E.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(kt=!0);let le=Nt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(le[Y])?it=le[Y][at]:it=le[Y],rt=!0):E.samples>0&&Ht.useMultisampledRTT(E)===!1?it=Nt.get(E).__webglMultisampledFramebuffer:Array.isArray(le)?it=le[at]:it=le,ft.copy(E.viewport),yt.copy(E.scissor),jt=E.scissorTest}else ft.copy(Q).multiplyScalar(vt).round(),yt.copy(F).multiplyScalar(vt).round(),jt=X;if(at!==0&&(it=L),xt.bindFramebuffer(D.FRAMEBUFFER,it)&&xt.drawBuffers(E,it),xt.viewport(ft),xt.scissor(yt),xt.setScissorTest(jt),rt){let Bt=Nt.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Bt.__webglTexture,at)}else if(kt){let Bt=Y;for(let Yt=0;Yt<E.textures.length;Yt++){let le=Nt.get(E.textures[Yt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Yt,le.__webglTexture,at,Bt)}}else if(E!==null&&at!==0){let Bt=Nt.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Bt.__webglTexture,at)}Z=-1};function xm(E){let Y=Nt.get(E);return(Y.__readFormat!==E.format||Y.__readType!==E.type)&&(Y.__readFormat=E.format,Y.__readType=E.type,Y.__formatReadable=$t.textureFormatReadable(E.format),Y.__typeReadable=$t.textureTypeReadable(E.type)),Y}this.readRenderTargetPixels=function(E,Y,at,it,rt,kt,ne,Bt=0){if(!(E&&E.isWebGLRenderTarget)){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Yt=Nt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ne!==void 0&&(Yt=Yt[ne]),Array.isArray(Yt)&&(Yt=Yt[0]),Yt){let le=xt.getBoundFramebuffer(D.READ_FRAMEBUFFER);xt.bindFramebuffer(D.READ_FRAMEBUFFER,Yt);try{let pe=E.textures[Bt],Ae=pe.format,oe=pe.type;E.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Bt);let we=xm(pe);if(we.__formatReadable===!1){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(we.__typeReadable===!1){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=E.width-it&&at>=0&&at<=E.height-rt&&D.readPixels(Y,at,it,rt,Lt.convert(Ae),Lt.convert(oe),kt)}finally{xt.bindFramebuffer(D.READ_FRAMEBUFFER,le)}}},this.readRenderTargetPixelsAsync=async function(E,Y,at,it,rt,kt,ne,Bt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Yt=Nt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ne!==void 0&&(Yt=Yt[ne]),Array.isArray(Yt)&&(Yt=Yt[0]),Yt)if(Y>=0&&Y<=E.width-it&&at>=0&&at<=E.height-rt){let le=xt.getBoundFramebuffer(D.READ_FRAMEBUFFER);xt.bindFramebuffer(D.READ_FRAMEBUFFER,Yt);let pe=E.textures[Bt],Ae=pe.format,oe=pe.type;E.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Bt);let we=xm(pe);if(we.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(we.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let rn=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,rn),D.bufferData(D.PIXEL_PACK_BUFFER,kt.byteLength,D.STREAM_READ),D.readPixels(Y,at,it,rt,Lt.convert(Ae),Lt.convert(oe),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),xt.bindFramebuffer(D.READ_FRAMEBUFFER,le);let Xe=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await z0(D,Xe,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,rn),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,kt),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(rn),D.deleteSync(Xe),kt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,Y=null,at=0){let it=Math.pow(2,-at),rt=Math.floor(E.image.width*it),kt=Math.floor(E.image.height*it),ne=Y!==null?Y.x:0,Bt=Y!==null?Y.y:0;Ht.setTexture2D(E,0),xt.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,at,0,0,ne,Bt,rt,kt),xt.unbindTexture()},this.copyTextureToTexture=function(E,Y,at=null,it=null,rt=0,kt=0){let ne,Bt,Yt,le,pe,Ae,oe,we,rn,Xe=E.isCompressedTexture?E.mipmaps[kt]:E.image;if(at!==null)ne=at.max.x-at.min.x,Bt=at.max.y-at.min.y,Yt=at.isBox3?at.max.z-at.min.z:1,le=at.min.x,pe=at.min.y,Ae=at.isBox3?at.min.z:0;else{let Ie=Math.pow(2,-rt);ne=Math.floor(E.width*Ie),Bt=Math.floor(E.height*Ie),E.isDataArrayTexture?Yt=Xe.depth:E.isData3DTexture?Yt=Math.floor(Xe.depth*Ie):Yt=1,le=0,pe=0,Ae=0}it!==null?(oe=it.x,we=it.y,rn=it.z):(oe=0,we=0,rn=0);let He=Lt.convert(Y.format),Cn=Lt.convert(Y.type),ie;Y.isData3DTexture?(Ht.setTexture3D(Y,0),ie=D.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(Ht.setTexture2DArray(Y,0),ie=D.TEXTURE_2D_ARRAY):(Ht.setTexture2D(Y,0),ie=D.TEXTURE_2D),xt.activeTexture(D.TEXTURE0),xt.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,Y.flipY),xt.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),xt.pixelStorei(D.UNPACK_ALIGNMENT,Y.unpackAlignment);let zn=xt.getParameter(D.UNPACK_ROW_LENGTH),Ne=xt.getParameter(D.UNPACK_IMAGE_HEIGHT),or=xt.getParameter(D.UNPACK_SKIP_PIXELS),Rn=xt.getParameter(D.UNPACK_SKIP_ROWS),Vc=xt.getParameter(D.UNPACK_SKIP_IMAGES);xt.pixelStorei(D.UNPACK_ROW_LENGTH,Xe.width),xt.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Xe.height),xt.pixelStorei(D.UNPACK_SKIP_PIXELS,le),xt.pixelStorei(D.UNPACK_SKIP_ROWS,pe),xt.pixelStorei(D.UNPACK_SKIP_IMAGES,Ae);let As=E.isDataArrayTexture||E.isData3DTexture,ar=Y.isDataArrayTexture||Y.isData3DTexture;if(E.isDepthTexture){let Ie=Nt.get(E),_n=Nt.get(Y),yi=Nt.get(Ie.__renderTarget),Ze=Nt.get(_n.__renderTarget);xt.bindFramebuffer(D.READ_FRAMEBUFFER,yi.__webglFramebuffer),xt.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ze.__webglFramebuffer);for(let fn=0;fn<Yt;fn++)As&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Nt.get(E).__webglTexture,rt,Ae+fn),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Nt.get(Y).__webglTexture,kt,rn+fn)),D.blitFramebuffer(le,pe,le+ne,pe+Bt,oe,we,oe+ne,we+Bt,D.DEPTH_BUFFER_BIT,D.NEAREST);xt.bindFramebuffer(D.READ_FRAMEBUFFER,null),xt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(rt!==0||E.isRenderTargetTexture||Nt.has(E)){let Ie=Nt.get(E),_n=Nt.get(Y);xt.bindFramebuffer(D.READ_FRAMEBUFFER,U),xt.bindFramebuffer(D.DRAW_FRAMEBUFFER,k);for(let yi=0;yi<Yt;yi++)As?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ie.__webglTexture,rt,Ae+yi):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ie.__webglTexture,rt),ar?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,_n.__webglTexture,kt,rn+yi):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,_n.__webglTexture,kt),rt!==0?D.blitFramebuffer(le,pe,le+ne,pe+Bt,oe,we,oe+ne,we+Bt,D.COLOR_BUFFER_BIT,D.NEAREST):ar?D.copyTexSubImage3D(ie,kt,oe,we,rn+yi,le,pe,ne,Bt):D.copyTexSubImage2D(ie,kt,oe,we,le,pe,ne,Bt);xt.bindFramebuffer(D.READ_FRAMEBUFFER,null),xt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ar?E.isDataTexture||E.isData3DTexture?D.texSubImage3D(ie,kt,oe,we,rn,ne,Bt,Yt,He,Cn,Xe.data):Y.isCompressedArrayTexture?D.compressedTexSubImage3D(ie,kt,oe,we,rn,Xe.width,Xe.height,Yt,He,Xe.data):D.texSubImage3D(ie,kt,oe,we,rn,ne,Bt,Yt,He,Cn,Xe):E.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,kt,oe,we,ne,Bt,He,Cn,Xe.data):E.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,kt,oe,we,Xe.width,Xe.height,He,Xe.data):D.texSubImage2D(D.TEXTURE_2D,kt,oe,we,ne,Bt,He,Cn,Xe);xt.pixelStorei(D.UNPACK_ROW_LENGTH,zn),xt.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ne),xt.pixelStorei(D.UNPACK_SKIP_PIXELS,or),xt.pixelStorei(D.UNPACK_SKIP_ROWS,Rn),xt.pixelStorei(D.UNPACK_SKIP_IMAGES,Vc),kt===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&D.generateMipmap(ie),xt.unbindTexture()},this.initRenderTarget=function(E){Nt.get(E).__webglFramebuffer===void 0&&Ht.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ht.setTextureCube(E,0):E.isData3DTexture?Ht.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ht.setTexture2DArray(E,0):Ht.setTexture2D(E,0),xt.unbindTexture()},this.resetState=function(){B=0,G=0,$=null,xt.reset(),Ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ce._getUnpackColorSpace()}};var Ws=[{id:"furumoen",name:"Furumoen",sub:"Sommer \xB7 rask skogsvei",seed:4101,length:2600,gates:10,mix:[0,0,1,3,4,3,1],theme:"sommer",grip:1},{id:"bjorkelia",name:"Bj\xF8rkelia",sub:"H\xF8stkveld \xB7 smalt og svingete",seed:777,length:2800,gates:10,mix:[0,1,3,4,3,1,0],w0:3,w1:4.2,theme:"host",grip:.97,jumps:.6},{id:"vidda",name:"Vintervidda",sub:"Sn\xF8 og is \xB7 t\xE5lmodighet",seed:9090,length:2700,gates:10,mix:[0,.4,2,3,4,3,1],theme:"vinter",grip:.76,bank:9,jumps:.6,hills:1.1},{id:"natt",name:"Nattskogen",sub:"M\xF8rkt \xB7 stol p\xE5 kartleseren",seed:31337,length:3e3,gates:12,mix:[0,.7,2,3,3,2,1],theme:"natt",grip:1,jumps:.9},{id:"fjord",name:"Fjordveien",sub:"Midnattssol ved vannet",seed:606,length:2800,gates:10,mix:[0,.5,2,3,3,3,1],w0:4,w1:5.2,theme:"fjord",grip:1,jumps:.8,hills:.8,water:.72}],Rg={id:"orken",name:"Rust\xF8rkenen",sub:"Solnedgang \xB7 st\xF8v og fjellvegger",ny:1,seed:1207,length:2900,gates:10,mix:[0,.3,1.4,3,4,3,1.4],w0:4.4,w1:6,theme:"orken",grip:.95,jumps:.8,hills:.55};function tu(i=new Date){let t=i.getFullYear()*1e4+(i.getMonth()+1)*100+i.getDate(),e=["sommer","host","vinter","natt"][t%4];return{id:"dag"+t,name:"Dagens etappe",sub:i.getDate()+"."+(i.getMonth()+1)+" \xB7 ny bane hver dag",seed:t%1000003,length:2400,gates:10,mix:[0,.5,2,3,3,2,1],theme:e,grip:e=="vinter"?.76:1,daily:!0}}var Dt=(i,t,e)=>i<t?t:i>e?e:i,Ee=(i,t,e)=>i+(t-i)*e,Qt=(i,t,e)=>{let n=Dt((i-t)/(e-t),0,1);return n*n*(3-2*n)},bn=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n));function Xs(i){let t=i>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function $n(i,t,e=0){let n=Math.imul(i|0,374761393)^Math.imul(t|0,668265263)^Math.imul(e|0,1274126177);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}function an(i,t,e=0){let n=Math.floor(i),s=Math.floor(t),r=i-n,o=t-s;r=r*r*r*(r*(r*6-15)+10),o=o*o*o*(o*(o*6-15)+10);let a=$n(n,s,e),c=$n(n+1,s,e),l=$n(n,s+1,e),h=$n(n+1,s+1,e);return(a+(c-a)*r+(l-a)*o+(a-c-l+h)*r*o)*2-1}var nn=i=>{if(i==null||!isFinite(i))return"\u2013";let t=Math.floor(i/60),e=i-t*60;return t+":"+(e<10?"0":"")+e.toFixed(3)};var yb=[0,17,27,42,66,105,170],re=2,Be=32,Er=70,Mb=170;function Nd(i){for(let t=0;t<60;t++){let e=Sb({...i,seed:i.seed+t*7919});if(e)return e}throw new Error("fant ingen bane")}function Sb(i){let t=Xs(i.seed),e=i.length,n=Er+e+Mb,s=new Float32Array(n+1),r=[],o=[],a=Er+60,c=0,l=i.mix||[0,1,2,3,3,2,1],h=l.reduce((k,B)=>k+B),f=0;for(;a<Er+e-60;){let k=t()*h,B=1;for(let q=1;q<7;q++)if(k-=l[q],k<=0){B=q;break}let G=yb[B]*(.9+t()*.25),$=t()<.5?1:-1;Math.abs(c)>.5&&t()<.85?$=-Math.sign(c):f&&t()<.35&&($=-f);let Z=[0,2.7,1.9,1.5,1.2,.9,.6][B],K=[0,1.9,1.1,.7,.5,.35,.22][B],ft=K+t()*(Z-K),yt=1.6,jt=yt-$*c;if(ft=Math.min(ft,jt),ft<K*.7&&(f=$,a+=3,c+=0,t()<.5||($=-$,ft=K+t()*(Z-K)*.6,yt-$*c<ft)))continue;let H=ft*G*1.3,ct=Math.round(H);if(a+ct>Er+e-40)break;let mt=0,_t=[];for(let q=0;q<ct;q++){let et=(q+.5)/ct,Q=Qt(et,0,.3)*Qt(1-et,0,.3);_t.push(Q),mt+=Q}for(let q=0;q<ct;q++)s[a+q]=$*ft*_t[q]/mt;r.push({s:a,e:a+ct,dir:$,g:B,ang:ft,long:ct>70&&B<6&&ft>1.1}),c+=$*ft,f=$;let vt=t()<.22?90+t()*110:t()<.45?8+t()*16:25+t()*50;o.push([a+ct,Math.round(vt)]),a+=ct+Math.round(vt)}let u=n+1,d=new Float32Array(u),p=new Float32Array(u),_=new Float32Array(u),m=new Float32Array(u),x=new Float32Array(u),y=new Float32Array(u),S=0,M=0,C=0;for(let k=0;k<u;k++){d[k]=S,p[k]=M,m[k]=C;let B=C+s[k]*.5;S+=Math.sin(B),M+=Math.cos(B),C+=s[k]}for(let k=0;k<u;k+=6)for(let B=k+110;B<u;B+=6){let G=d[k]-d[B],$=p[k]-p[B];if(G*G+$*$<2916)return null}let b=i.seed%9973,g=i.hills??1,v=(k,B)=>g*(an(k/430,B/430,b)*30+an(k/150,B/150,b+1)*8)+an(k/42,B/42,b+2)*1.5+an(k/14,B/14,b+3)*.35,A=new Float32Array(u);for(let k=0;k<u;k++)A[k]=v(d[k],p[k]);let w=(k,B)=>{let G=new Float64Array(u+1);for(let Z=0;Z<u;Z++)G[Z+1]=G[Z]+k[Z];let $=new Float32Array(u);for(let Z=0;Z<u;Z++){let K=Math.max(0,Z-B),ft=Math.min(u-1,Z+B);$[Z]=(G[ft+1]-G[K])/(ft-K+1)}return $};A=w(w(w(A,24),18),8);let N=null;if(i.water){N=[...A].sort((B,G)=>B-G)[Math.floor(u*i.water)];let k=N+1.5;for(let B=0;B<u;B++){let G=(A[B]-k)/1.2;A[B]=G>20?A[B]:k+1.2*Math.log1p(Math.exp(G))}}for(let[k,B]of o)if(B>62&&t()<(i.jumps??.7)){let G=k+Math.round(B*(.45+t()*.15)),$=1.25+t()*.75,Z=13+t()*4;for(let K=-40;K<=40;K++){let ft=G+K;if(ft<0||ft>=u)continue;let yt=K<0?Qt(K,-Z*1.5,0):1-Qt(K,1,Z*1.15);A[ft]+=$*yt}r.push({s:G-8,e:G+10,jump:!0,big:$>1.6})}else if(B>34&&t()<.6){let G=k+4,$=Math.min(4,Math.floor(B/15));for(let Z=0;Z<$*14&&G+Z<u;Z++)A[G+Z]+=.22*(1-Math.cos(Z/14*6.2832))}_.set(w(A,2));let I=w(s,7);for(let k=0;k<u;k++){let B=I[k];x[k]=Dt(B*(i.bank??9),-.27,.27);let G=an(k/170,3.3,b+7);y[k]=Ee(i.w0??3.3,i.w1??4.9,Qt(G,-.5,.5))+Math.min(1,Math.abs(B)*14)}r.sort((k,B)=>k.s-B.s);let L={o:i,N:u,X:d,Y:_,Z:p,TH:m,K:s,KB:I,BK:x,W:y,notes:r,nat:v,water:N,start:Er,finish:Er+e,length:e};L.gates=[];let U=i.gates||12;for(let k=1;k<=U;k++)L.gates.push(Math.round(Er+e*k/U));return bb(L),Ud(L),L}function bb(i){let{X:t,Z:e,N:n}=i,s=1e9,r=-1e9,o=1e9,a=-1e9;for(let A=0;A<n;A++)s=Math.min(s,t[A]),r=Math.max(r,t[A]),o=Math.min(o,e[A]),a=Math.max(a,e[A]);let c=re*Be,l=200;s=Math.floor((s-l)/c)*c,o=Math.floor((o-l)/c)*c;let h=Math.ceil((r+l-s)/c),f=Math.ceil((a+l-o)/c),u=h*Be+1,d=f*Be+1,p=new Float32Array(u*d).fill(1e6),_=new Uint16Array(u*d),m=new Float32Array(u*d),x=new Float32Array(u*d),y=46;for(let A=0;A<n;A++){let w=(t[A]-s)/re,N=(e[A]-o)/re,I=y/re;for(let L=Math.ceil(N-I);L<=N+I;L++)for(let U=Math.ceil(w-I);U<=w+I;U++){let k=(U-w)*re,B=(L-N)*re,G=k*k+B*B;if(G>y*y)continue;let $=L*u+U;G<p[$]&&(p[$]=G,_[$]=A);let Z=1/((G+4)*(G+4));m[$]+=Z,x[$]+=Z*i.Y[A]}}let S=new Uint8Array(h*f),M=165;for(let A=0;A<n;A+=8)for(let w=0;w<f;w++){let N=o+(w+.5)*c-e[A];if(!(Math.abs(N)>M+c))for(let I=0;I<h;I++){let L=s+(I+.5)*c-t[A];L*L+N*N<M*M&&(S[w*h+I]=1)}}let C=new Float32Array(u*d).fill(-999),b=new Float32Array(u*d).fill(60),g=new Float32Array(u*d).fill(60),v=new Float32Array(u*d).fill(4);for(let A=0;A<f;A++)for(let w=0;w<h;w++)if(S[A*h+w])for(let N=A*Be;N<=A*Be+Be;N++)for(let I=w*Be;I<=w*Be+Be;I++){let L=N*u+I;if(C[L]>-998)continue;let U=s+I*re,k=o+N*re,B=i.nat(U,k);if(p[L]>y*y){C[L]=B;continue}let G=eu(i,U,k,_[L]),$=Math.abs(G.lat)-G.w;b[L]=G.lat,g[L]=Math.sqrt(p[L]),v[L]=G.w;let Z=Dt(G.lat,-G.w-1,G.w+1),K=G.y-Math.tan(G.bank)*Z,ft=-Math.sign(G.bank)*G.lat>0,yt=ft?Qt(Math.abs(G.bank),.05,.2):0;K+=yt*1.35*Qt($,-.5,2.8),K-=.32*(1-yt)*Qt($,.4,1.8)*(1-Qt($,2.2,5)),$<0&&(K+=an(U/5.5,k/5.5,77)*.035);let jt=x[L]/m[L]+(K-G.y),H=Ee(K,jt,Qt($,1,7));C[L]=i.water!=null?Ee(H,Math.min(B,B<i.water+3?i.water-1.5:B),Qt($,2.5,13)):Ee(H,B,Qt($,3,25))}Object.assign(i,{x0:s,z0:o,nx:u,nz:d,tx:h,tz:f,tiles:S,H:C,LAT:b,DI:g,WI:v})}function eu(i,t,e,n){if(i.open){let p=Tb(i,t,e);return{s:0,lat:Math.max(0,p),y:0,bank:0,w:0,k:0}}let s=Math.sin(i.TH[n]),r=Math.cos(i.TH[n]),o=t-i.X[n],a=e-i.Z[n],c=Dt(o*s+a*r,-3,3),l=o*r-a*s,h=Dt(n+c,0,i.N-1.001),f=Math.floor(h),u=h-f,d=p=>p[f]+(p[f+1]-p[f])*u;return{s:h,lat:l,y:d(i.Y),bank:d(i.BK),w:d(i.W),k:d(i.KB)}}var Tb=(i,t,e)=>{let n=Math.round((t-i.x0)/re),s=Math.round((e-i.z0)/re);return n<0||s<0||n>=i.nx||s>=i.nz?60:i.DI[s*i.nx+n]};function Ar(i,t,e,n,s=8){if(i.open)return 0;let r=n,o=1e18,a=Math.max(0,n-s),c=Math.min(i.N-1,n+s);for(let l=a;l<=c;l++){let h=t-i.X[l],f=e-i.Z[l],u=h*h+f*f;u<o&&(o=u,r=l)}return r}function Ge(i,t,e){let n=(t-i.x0)/re,s=(e-i.z0)/re,r=Math.floor(n),o=Math.floor(s);if(r<0||o<0||r>=i.nx-1||o>=i.nz-1)return i.nat(t,e);let a=o*i.nx+r,c=n-r,l=s-o,h=i.H,f=h[a],u=h[a+1],d=h[a+i.nx],p=h[a+i.nx+1];return f<-998||p<-998||u<-998||d<-998?i.nat(t,e):c+l<1?f+(u-f)*c+(d-f)*l:p+(d-p)*(1-c)+(u-p)*(1-l)}function qs(i,t,e,n){let r=Ge(i,t-.9,e)-Ge(i,t+.9,e),o=Ge(i,t,e-.9)-Ge(i,t,e+.9),a=1/Math.hypot(r,2*.9,o);return n[0]=r*a,n[1]=2*.9*a,n[2]=o*a,n}function Ys(i,t,e,n){let s=Math.round((e-i.x0)/re),r=Math.round((n-i.z0)/re);return s<0||r<0||s>=i.nx||r>=i.nz?60:t[r*i.nx+s]}function Ud(i){let t=(i.o.grip??1)*8.6,e=new Float32Array(i.N);for(let r=0;r<i.N;r++){let o=Math.abs(i.KB[r])+1e-5;e[r]=Math.min(52,Math.sqrt((t+Math.abs(i.BK[r])*7)/o))}for(let r=i.N-2;r>=0;r--)e[r]=Math.min(e[r],Math.sqrt(e[r+1]**2+2*t*.72));i.V=e;let n=0,s=0;for(let r=i.start;r<i.finish;r++){let o=Math.min(t*.7,190/Math.max(n,1))-6e-4*n*n;n=Math.min(e[r],Math.sqrt(n*n+2*Math.max(o,.1))),s+=1/Math.max(n,1)}i.est=s}var Bd={id:"by",name:"\xC5pen by",ny:!0,open:!0,sub:"Kj\xF8r fritt \xB7 l\xF8p, politi, nitro",theme:"by",seed:5,grip:1.06},Io=1472,di=110,Zi=3,$s=6,wb=1.5,Eb=i=>930+55*Math.sin(2*i+.6)+38*Math.sin(3*i),vs=i=>{let t=i*Math.PI/180,e=Eb(t);return[Math.cos(t)*e,Math.sin(t)*e]},nu=[-250,250,-1215,-985];function Od(i,t){let e=Math.hypot(i,t),n=$s+((an(i/210,t/210,3)*.5+.5)*17+(an(i/70,t/70,4)+1)*1.5)*Qt(e,480,700),s=Math.hypot(i,t-1230);return n+=66*Qt(s,390,10),n+=Qt(e,1230,1470)*(70+an(i/120,t/120,9)*40)*Qt(t,-900,-500),n=Ee(n,$s,Qt(-t,780,900)*Qt(700-Math.abs(i),0,200)),n=Ee(n,-9,Qt(-t,1010,1100)*(1-Qt(t,-900,-500))),n}var kd=(i,t,e=0)=>i>nu[0]-e&&i<nu[1]+e&&t>nu[2]-e&&t<nu[3]+30+e,uc=(i,t)=>Math.abs(i)<Zi*di+9&&Math.abs(t)<Zi*di+9,Ab=(i,t)=>kd(i,t)?$s-.6:Od(i,t);function Lo(i,t){let e=[],n=i.length,s=r=>t?i[(r%n+n)%n]:i[Dt(r,0,n-1)];for(let r=0;r<(t?n:n-1);r++){let o=s(r-1),a=s(r),c=s(r+1),l=s(r+2),h=Math.hypot(c[0]-a[0],c[1]-a[1]),f=Math.max(2,Math.round(h/6));for(let u=0;u<f;u++){let d=u/f,p=_=>.5*(2*a[_]+(c[_]-o[_])*d+(2*o[_]-5*a[_]+4*c[_]-l[_])*d*d+(3*a[_]-o[_]-3*c[_]+l[_])*d*d*d);e.push([p(0),p(1)])}}return t||e.push(i[n-1]),e}function Do(i,t){let e=[i[0]];for(let n=1;n<i.length-1;n++){let s=i[n-1],r=i[n],o=i[n+1],a=Math.hypot(s[0]-r[0],s[1]-r[1]),c=Math.hypot(o[0]-r[0],o[1]-r[1]),l=Math.min(t,a/2,c/2),h=[r[0]+(s[0]-r[0])/a*l,r[1]+(s[1]-r[1])/a*l],f=[r[0]+(o[0]-r[0])/c*l,r[1]+(o[1]-r[1])/c*l];for(let u=0;u<=6;u++){let d=u/6,p=1-d;e.push([p*p*h[0]+2*p*d*r[0]+d*d*f[0],p*p*h[1]+2*p*d*r[1]+d*d*f[1]])}}return e.push(i[i.length-1]),e}function Pg(i,t){let e=[[...i[0]]],n=t;for(let s=1;s<i.length;s++){let r=i[s-1],o=i[s],a=Math.hypot(o[0]-r[0],o[1]-r[1]);for(;a>=n;){let c=n/a;r=[r[0]+(o[0]-r[0])*c,r[1]+(o[1]-r[1])*c],e.push(r),a-=n,n=t}n-=a}return e}function hc(i,t={}){let e=Pg(i,1),n=e.length,s=new Float32Array(n),r=new Float32Array(n),o=new Float32Array(n),a=new Float32Array(n),c=new Float32Array(n),l=new Float32Array(n).fill(t.w||5.5);e.forEach((f,u)=>{s[u]=f[0],r[u]=f[1]});for(let f=0;f<n;f++){let u=Math.max(0,f-1),d=Math.min(n-1,f+1);if(o[f]=Math.atan2(s[d]-s[u],r[d]-r[u]),f){for(;o[f]-o[f-1]>Math.PI;)o[f]-=2*Math.PI;for(;o[f]-o[f-1]<-Math.PI;)o[f]+=2*Math.PI}}for(let f=1;f<n;f++)a[f]=o[f]-o[f-1];for(let f=0;f<n;f++){let u=0,d=0;for(let p=Math.max(0,f-6);p<=Math.min(n-1,f+6);p++)u+=a[p],d++;c[f]=u/d}let h={o:{grip:t.grip??1},N:n,X:s,Z:r,TH:o,K:a,KB:c,W:l,BK:new Float32Array(n),start:Math.min(t.start??24,n-2),finish:n-(t.slutt??30)};return Ud(h),h}var Fd=null;function Ig(){if(Fd)return Fd;let i=[],t=(q,et,Q,F,X,R)=>{let O=Pg(R?[...et,et[0]]:et,3);i.push({n:q,p:O,w:Q,ty:F,lamp:X,closed:R})},e=[];for(let q=0;q<360;q+=6)e.push(vs(q));let n=Lo(e,!0);t("ring",n,9,1,48,!0);for(let q=-Zi;q<=Zi;q++){let et=Zi*di,Q=q==0?8:6.2;t("a"+q,[[q*di,-et],[q*di,et]],Q,1,36),t("s"+q,[[-et,q*di],[et,q*di]],Q,1,36)}let s=Zi*di,r=q=>vs(q),o=(q,et)=>{let Q=0,F=1e9;for(let X=0;X<360;X+=.1){let R=vs(X),O=Math.abs(R[1-q]);R[q]*et>0&&O<F&&(F=O,Q=R)}return Q},a=o(0,1),c=o(0,-1),l=o(1,1),h=o(1,-1);t("E",[[s,0],[a[0],0]],8,1,42),t("V",[[-s,0],[c[0],0]],7,1,42),t("N",[[0,s],[0,l[1]]],8,1,42),t("S",[[0,-s],[0,h[1]]],8,1,42);let f=Lo([r(67),[345,985],[372,1115],[262,1215],[150,1120],[60,1130],[0,1225],[-95,1170],[-205,1255],[-335,1165],[-320,1010],r(112)]);t("fjell",f,5.4,2,0);let u=Lo([r(-33),[640,-300],[560,-120],[575,0],[660,130],[590,270],r(34)]);t("skog",u,5,2,0);let d=Do([[-s,-110],[-480,-110],[-480,-230],[-740,-230],[-740,230],[-480,230],[-480,110],[-s,110]],26);t("villa",d,5.2,1,44),t("villa2",[[-610,-230],[-610,230]],5,1,44);let p=Do([[-220,-s],[-220,-620],[220,-620],[220,-s]],24);t("industri",p,6.5,1,44),t("kai",[[0,h[1]],[0,-1150]],8,1,46);for(let q of i){let et=q.p.map(F=>Ab(F[0],F[1])),Q=q.n=="fjell"?16:14;for(let F=0;F<2;F++){let X=[...et];for(let R=0;R<et.length;R++){let O=0,z=0;for(let j=-Q;j<=Q;j++){let ot=q.closed?(R+j+et.length)%et.length:Dt(R+j,0,et.length-1);O+=X[ot],z++}et[R]=O/z}}q.y=et}let _=-Io,m=-Io,x=2*Io/(re*Be),y=x,S=x*Be+1,M=S,C=S*M,b=new Float32Array(C),g=new Float32Array(C).fill(60),v=new Float32Array(C),A=new Float32Array(C),w=new Uint8Array(C);{let et=(S-1)/4+1,Q=new Float32Array(et*et);for(let F=0;F<et;F++)for(let X=0;X<et;X++)Q[F*et+X]=Od(_+X*4*re,m+F*4*re);for(let F=0;F<M;F++)for(let X=0;X<S;X++){let R=Math.min(et-2,X/4|0),O=Math.min(et-2,F/4|0),z=X/4-R,j=F/4-O,ot=O*et+R;b[F*S+X]=(Q[ot]*(1-z)+Q[ot+1]*z)*(1-j)+(Q[ot+et]*(1-z)+Q[ot+et+1]*z)*j}}for(let q of i)for(let et=0;et<q.p.length;et++){let[Q,F]=q.p[et],X=q.w+24,R=Math.ceil((Q-X-_)/re),O=Math.floor((Q+X-_)/re),z=Math.ceil((F-X-m)/re),j=Math.floor((F+X-m)/re);for(let ot=Math.max(0,z);ot<=Math.min(M-1,j);ot++)for(let Et=Math.max(0,R);Et<=Math.min(S-1,O);Et++){let wt=_+Et*re-Q,Rt=m+ot*re-F,st=wt*wt+Rt*Rt;if(st>X*X)continue;let gt=ot*S+Et,D=Math.sqrt(st)-q.w;D<g[gt]&&(g[gt]=D,w[gt]=q.ty);let Xt=1/((st+9)*(st+9));v[gt]+=Xt,A[gt]+=Xt*q.y[et]}}for(let q=0;q<M;q++)for(let et=0;et<S;et++){let Q=q*S+et,F=_+et*re,X=m+q*re;v[Q]>0&&(b[Q]=Ee(A[Q]/v[Q],b[Q],Qt(g[Q],2,21))),kd(F,X)?(b[Q]=Ee($s-.6,b[Q],Qt(X,-985,-958)),b[Q]<$s-.6&&(b[Q]=$s-.6),g[Q]=Math.min(g[Q],-1),w[Q]=3):uc(F,X)&&(g[Q]=Math.min(g[Q],-.5),w[Q]||(w[Q]=3))}let N=[[0,-1120,Math.PI,18,2.6,5],[-150,-1080,Math.PI/2,16,2.2,5],[150,-1090,-Math.PI/2,16,2.2,5],[610,0,Math.PI/2,20,2,6.5],[-55,55,Math.PI/2,14,1.7,5],[0,560,0,20,1.9,6.5]];for(let[q,et,Q,F,X,R]of N){let O=Math.sin(Q),z=Math.cos(Q);for(let j=Math.ceil((et-30-m)/re);j<=(et+30-m)/re;j++)for(let ot=Math.ceil((q-30-_)/re);ot<=(q+30-_)/re;ot++){let Et=_+ot*re-q,wt=m+j*re-et,Rt=Et*O+wt*z;if(Math.abs(Et*z-wt*O)>R+.5||Rt<-F||Rt>1.2)continue;let gt=(Rt+F)/F;b[j*S+ot]+=X*Math.min(1,gt)*Math.min(1,gt*.55+.45)}}let I=Fd={o:Bd,open:!0,nat:(q,et)=>kd(q,et)?$s-.6:Od(q,et)-(Math.abs(q)>Io||Math.abs(et)>Io,0),water:wb,x0:_,z0:m,nx:S,nz:M,tx:x,tz:y,H:b,DI:g,TY:w,W:new Float32Array(1),half:Io,roads:i,ramps:N,notes:[],gates:[],boxes:[],length:i.reduce((q,et)=>q+et.p.length*3,0)},L=(q,et)=>{let Q=Math.round((q-_)/re),F=Math.round((et-m)/re);return Q<0||F<0||Q>=S||F>=M?60:g[F*S+Q]};I.dist=L,I.gy=(q,et)=>b[Dt(Math.round((et-m)/re),0,M-1)*S+Dt(Math.round((q-_)/re),0,S-1)];let U=Xs(77),k=I.boxes,B=(q,et,Q,F,X,R,O)=>{let z={x:q,z:et,hx:Q,hz:F,h:X,k:R,c:O??U(),y:I.gy(q,et)-.6};return k.push(z),z};I.parks=[];for(let q=-Zi;q<Zi;q++)for(let et=-Zi;et<Zi;et++){let Q=(q+.5)*di,F=(et+.5)*di;if(q==-1&&et==0||q==2&&et==-3||q==-3&&et==2){I.parks.push([Q,F,44]);continue}let X=Math.hypot(Q,F)/330,R=43,O=U(),z=(j,ot,Et,wt)=>{let st=(ot-j)/2-1.6,gt=(wt-Et)/2-1.6,D=U()<.75-X*.45,Xt=D?35+U()*50+(1-Math.min(1,X))*75*U():11+U()*18;B(Q+(j+ot)/2,F+(Et+wt)/2,st,gt,Xt,D?0:1),D&&U()<.5&&Xt>55&&B(Q+(j+ot)/2,F+(Et+wt)/2,st*.62,gt*.62,Xt+10+U()*22,0)};O<.3?(z(-R,-2,-R,R),z(8,R,-R,-6),z(8,R,6,R)):O<.65?(z(-R,-7,-R,-7),z(7,R,-R,-7),z(-R,-7,7,R),z(7,R,7,R)):(z(-R,R,-R,-9),z(-R,-9,9,R),z(9,R,9,R))}let G=(q,et,Q,F,X)=>{for(let R=-Q-X;R<=Q+X;R+=Math.min(4,Q+X))for(let O=-F-X;O<=F+X;O+=Math.min(4,F+X))if(L(q+R,et+O)<1.5||uc(q+R,et+O))return!1;return k.every(R=>Math.abs(R.x-q)>R.hx+Q+X||Math.abs(R.z-et)>R.hz+F+X)};for(let q=0;q<260;q++){let et=(U()-.5)*760,Q=-380-U()*470,F=9+U()*16,X=9+U()*14;G(et,Q,F,X,5)&&B(et,Q,F,X,7+U()*9,2)}for(let q=0;q<420;q++){let et=-400-U()*430,Q=(U()-.5)*620;G(et,Q,5.2,4.2,5)&&L(et,Q)<22&&B(et,Q,5.2,4.2,4.6,4)}for(let q of[-1,1])for(let et=0;et<5;et++)for(let Q=0;Q<4;Q++){if(U()<.25)continue;let F=q*(195+et%2*26),X=-1010-Q*47-(et>>1)*9;if(Math.abs(X+1085)<16)continue;let R=1+(U()*3|0);for(let O=0;O<R;O++)if(!k.some(z=>z.k==3&&Math.abs(z.x-F)<7&&Math.abs(z.z-X)<2.8&&z.lv==O)){let z=B(F,X,6.1,1.25,2.6,3);z.y=$s-.6+O*2.6,z.lv=O,z.top=1}}let $=I.bc=48,Z=I.bm=new Map;for(let q of k)if(!(q.lv>0))for(let et=Math.floor((q.x-q.hx-2)/$);et<=Math.floor((q.x+q.hx+2)/$);et++)for(let Q=Math.floor((q.z-q.hz-2)/$);Q<=Math.floor((q.z+q.hz+2)/$);Q++){let F=et*4096+Q;(Z.get(F)||Z.set(F,[]).get(F)).push(q)}I.inside=(q,et,Q,F=0)=>{let X=Z.get(Math.floor(q/$)*4096+Math.floor(et/$));if(!X)return!1;for(let R of X)if(Q<R.y+R.h+F&&Math.abs(q-R.x)<R.hx+F&&Math.abs(et-R.z)<R.hz+F)return!0;return!1},I.sight=(q,et)=>{let Q=Math.hypot(et[0]-q[0],et[2]-q[2]),F=Math.ceil(Q/4);for(let X=1;X<F;X++){let R=X/F;if(I.inside(Ee(q[0],et[0],R),Ee(q[2],et[2],R),Ee(q[1],et[1],R),.5))return!1}return!0},I.near=(q,et,Q=0)=>{let F=1e18,X=null;for(let R of i)for(let O=1;O<R.p.length-1;O+=2){let z=(R.p[O][0]-q)**2+(R.p[O][1]-et)**2;z<F&&z>=Q*Q&&(F=z,X={r:R,i:O,x:R.p[O][0],z:R.p[O][1],th:Math.atan2(R.p[O+1][0]-R.p[O-1][0],R.p[O+1][1]-R.p[O-1][1]),d:0})}return X.d=Math.sqrt(F),X};let K=(q,et)=>[q*di,et*di],ft=q=>Do(q,17),yt=(q,et)=>{let Q=[],F=et>q?3:-3;for(let X=q;F>0?X<=et:X>=et;X+=F)Q.push(vs(X));return Q},jt=q=>Math.atan2(q[1],q[0])*180/Math.PI,H=jt([0,l[1]]),ct=0,mt=jt([0,h[1]]);I.events=[{id:"sentrum",n:"Sentrumsrunden",kr:3e3,c:16727425,r:hc(ft([K(-1,-2.9),K(-1,1),K(1,1),K(1,-1),K(3,-1),K(3,3),K(-3,3),K(-3,-2),K(0,-2),K(0,2.2)]),{w:5.5})},{id:"ringen",n:"Motorveien rundt",kr:6e3,c:3528447,r:hc(Lo(yt(-80,276)),{w:8.5})},{id:"fjellet",n:"Fjell\xF8pet",kr:5e3,c:16758062,r:hc(Do([K(0,1.2),[0,l[1]],...Lo(yt(H-3,69)),...f.slice(3)],16),{w:4.6,grip:.92})},{id:"havna",n:"Havnel\xF8pet",kr:4e3,c:8257386,r:hc(Do([[0,-640],[220,-620],[220,-330],[110,-330],[110,-220],[-220,-220],[-220,-620],[0,-620],[0,h[1]],[0,-1060]],17),{w:5.5})}];for(let q of I.events){q.g=[];let et=q.r.finish-q.r.start,Q=Math.round(et/170);for(let F=1;F<=Q;F++)q.g.push(Math.round(q.r.start+et*F/Q))}let _t=hc(Do([K(0,-2.5),K(0,1),K(2,1),K(2,0),[a[0],0],...Lo(yt(4,H-3)),[0,l[1]-20],K(0,0)],17),{w:6});Object.assign(I,{tour:_t,X:_t.X,Z:_t.Z,TH:_t.TH,KB:_t.KB,V:_t.V,N:_t.N,start:40,finish:_t.N-40,est:1}),I.traps=[[0,150,0],[-150,0,0],[...vs(35),0],[...vs(155),0],[...vs(-45),0],[0,-480,0]].map(([q,et])=>{let Q=I.near(q,et);return{x:Q.x,z:Q.z,th:Q.th,w:Q.r.w}}),I.loot=[];let vt=[[0,1229],[372,1115],[-335,1165],[0,-1185],[-230,-1200],[230,-1200],[-55,55],[275,-275],[-275,275],[560,-120],[660,130],[-740,230],[-610,0],[-740,-230],[220,-620],[-220,-620],[330,330],[-330,-330],[...vs(90)],[...vs(200)]];for(let[q,et]of vt)I.loot.push({x:q,z:et,y:I.gy(q,et)+1.3});return I}function Lg(i,t){let{p:e,v:n,w:s,R:r}=i;for(let o of[-1.2,0,1.2]){let a=e[0]+r[6]*o,c=e[2]+r[8]*o,l=t.bm.get(Math.floor(a/t.bc)*4096+Math.floor(c/t.bc));if(l)for(let h of l){if(e[1]-.5>h.y+h.h)continue;let f=a-h.x,u=c-h.z,d=Math.abs(f)-h.hx,p=Math.abs(u)-h.hz;if(d>.87||p>.87)continue;let _=0,m=0,x;if(d>0&&p>0){let B=Math.hypot(d,p);if(B>.87)continue;_=Math.sign(f)*d/B,m=Math.sign(u)*p/B,x=.87-B}else d>p?(_=Math.sign(f)||1,x=.87-d):(m=Math.sign(u)||1,x=.87-p);e[0]+=_*x,e[2]+=m*x;let y=r[6]*o-_*.87,S=r[8]*o-m*.87,M=n[0]+s[1]*S,C=n[2]-s[1]*y,b=M*_+C*m;if(b>=0)continue;let g=1/i.m,v=1/(i.I[1]*1.6),A=S*_-y*m,w=-1.25*b/(g+A*A*v),N=-m,I=_,L=M*N+C*I,U=S*N-y*I,k=Dt(-L/(g+U*U*v),-.18*w,.18*w);n[0]+=(_*w+N*k)*g,n[2]+=(m*w+I*k)*g,s[1]+=(A*w+U*k)*v,-b>1&&i.ev.push(["crash",Math.min(1,-b/16),h])}}}var Nn={rev:{mass:1150,dr:.85,power:235e3,front:.42,mu:1,brake:1,stab:3.4,rear:1.06,steer:1,top:[54,86,120,156,204]},loppa:{mass:900,dr:.5,power:158e3,front:1,mu:1.05,stab:2.2,rear:1,brake:1.05,steer:1.12,top:[50,80,112,146,186]},elgen:{mass:1290,dr:.3,power:262e3,front:0,mu:1,stab:3,rear:1.09,brake:.97,steer:1.05,top:[58,92,128,166,214]}},Ki=.566,Ji=.33,iu=.76,ji=1.27,zd=.05,Cb=.36,Rb={snu:2.5,kurve:1.35,glid:2.1,by:1.75,rett:5.5,driv:5,med:.35,brems:1.5},Zs=class{constructor(t,e){this.t=t,this.c=e,this.m=e.mass,this.I=[e.mass*1.3,e.mass*1.45,e.mass*.42],this.p=[0,0,0],this.v=[0,0,0],this.q=[0,0,0,1],this.w=[0,0,0],this.R=new Float64Array(9),this.wh=[0,1,2,3].map(n=>({x:n%2?-iu:iu,z:n<2?ji:-ji,c:.07,on:!0,slip:0,spin:0,rot:0,road:!0,N:0,cx:0,cy:0,cz:0,sf:0})),this.ev=[],this.obst=null,this.reset(t.start)}reset(t){let e=this.t,n=e.TH[t];this.idx=t,this.p=[e.X[t],Ge(e,e.X[t],e.Z[t])+Ki+.03,e.Z[t]],this.v=[0,0,0],this.w=[0,0,0];let s=qs(e,this.p[0],this.p[2],[0,1,0]),r=Math.sin(n),o=Math.cos(n),a=s[0]*r+s[2]*o,c=[r-s[0]*a,-s[1]*a,o-s[2]*a],l=Math.hypot(...c);c=c.map(f=>f/l);let h=[s[1]*c[2]-s[2]*c[1],s[2]*c[0]-s[0]*c[2],s[0]*c[1]-s[1]*c[0]];this.q=Pb(h,s,c),this.mat(),this.gear=1,this.rpm=1100,this.shift=0,this.delta=0,this.air=0,this.thrP=0,this.beta=0,this.s=t,this.lat=0,this.spinT=0,this.flip=0}mat(){let[t,e,n,s]=this.q,r=this.R;r[0]=1-2*(e*e+n*n),r[1]=2*(t*e+n*s),r[2]=2*(t*n-e*s),r[3]=2*(t*e-n*s),r[4]=1-2*(t*t+n*n),r[5]=2*(e*n+t*s),r[6]=2*(t*n+e*s),r[7]=2*(e*n-t*s),r[8]=1-2*(t*t+e*e)}get yaw(){return this.w[1]}set yaw(t){this.w[1]=t}get I1(){return this.I[1]}get speed(){return Math.hypot(this.v[0],this.v[1],this.v[2])}step(t,e){let{t:n,c:s,m:r,R:o,p:a,v:c,w:l}=this,h=[o[0],o[1],o[2]],f=[o[3],o[4],o[5]],u=[o[6],o[7],o[8]];this.idx=Ar(n,a[0],a[2],this.idx,10);let d=eu(n,a[0],a[2],this.idx);this.s=d.s,this.lat=d.lat,this.halfW=d.w;let p=Cr(c,u),_=Cr(c,h),m=Math.hypot(p,_),x=m>3?Math.atan2(_,Math.abs(p)):0;this.beta=x,this.vf=p;let y=Ee(.56,.17,Qt(m,4,40))*s.steer,S=e.steer*y;p>4&&(S+=Dt(x,-.7,.7)*.62),S=Dt(S,-.66,.66),this.delta+=Dt(S-this.delta,-4.2*t,4.2*t);let M=Math.abs(p)*3.6,C=s.top,b=e.thr,g=!1;e.brk>.1&&p<1.2&&b<.1&&(g=!0),this.spinT=Ee(this.spinT,0,t*3);let v=1+this.spinT*.35,A=1e3+M/C[this.gear-1]*6400*v;g&&(A=1200+M*90),this.shift>0?(this.shift-=t,b=0,this.shift<=0&&(this.gear=this.next)):g||(A>7250&&this.gear<5&&M>C[this.gear-1]*.93?(this.next=this.gear+1,this.shift=.17,e.thr>.5&&this.ev.push("back"),this.ev.push("up")):this.gear>1&&M<C[this.gear-2]*(e.brk>.2?.84:.7)&&(this.next=this.gear-1,this.shift=.11,this.ev.push("down"),e.brk>.3&&Math.random()<.5&&this.ev.push("back"))),e.thr>.7&&M<30&&(A=Math.max(A,4600+Math.sin(this.rpm)*60)),this.air>.15&&e.thr>.5&&(A=Math.min(7500,A+1500)),this.rpm+=(Dt(A,1e3,7600)-this.rpm)*Math.min(1,t*(this.shift>0?9:16)),this.thrP>.6&&e.thr<.2&&this.rpm>4800&&this.ev.push("lift"),this.thrP=e.thr;let w=b*Math.min(s.power/Math.max(Math.abs(p),6),r*13.5-this.gear*900);e.nos&&(w+=b*r*5.2),M>C[4]*(e.nos?1.3:1)&&(w=0),g&&(w=p>-9?-r*4.5*e.brk:0);let N=g?0:e.brk*r*10.5*s.brake,I=[0,-r*9.81,0],L=[0,0,0],U=[0,1,0],k=0,B=e.drift&&!e.hb&&p>4?Qt(Math.abs(e.steer),.3,.8)*Qt(m,8,15)*(1-Qt(Math.abs(x),.3,.6))*(s.dr??1):0;this.dr=(this.dr||0)+(B-(this.dr||0))*Math.min(1,t*(B>(this.dr||0)?5:3));let G=this.dr,$=(n.o.grip??1)*1.12*s.mu;for(let z=0;z<4;z++){let j=this.wh[z],ot=h[0]*j.x+f[0]*zd+u[0]*j.z,Et=h[1]*j.x+f[1]*zd+u[1]*j.z,wt=h[2]*j.x+f[2]*zd+u[2]*j.z,Rt=a[0]+ot,st=a[1]+Et,gt=a[2]+wt,D=Ge(n,Rt-f[0]*.55,gt-f[2]*.55);qs(n,Rt,gt,U);let Xt=Math.max(.35,Cr(f,U)),Pt=(st-D-f[1]*0)*U[1]/Xt,$t=Cb+Ji-Pt,xt=z<2;if(j.slip=0,j.on=$t>0&&f[1]>.2,!j.on){j.c+=(-.12-j.c)*Math.min(1,t*10),j.N=0,j.spin=Ee(j.spin,b*40+Math.abs(p)/Ji*.8,t*4),j.rot+=j.spin*t;continue}k++,$t=Math.min($t,.42),j.c=Dt($t,-.12,.27);let te=ot-f[0]*(Pt-.2),Nt=Et-f[1]*(Pt-.2),Ht=wt-f[2]*(Pt-.2),P=c[0]+l[1]*Ht-l[2]*Nt,T=c[1]+l[2]*te-l[0]*Ht,tt=c[2]+l[0]*Nt-l[1]*te,Mt=P*U[0]+T*U[1]+tt*U[2],dt=r*33*$t-Mt*r*(Mt<0?2.9:2.3);$t>.24&&(dt+=r*190*($t-.24)),dt=Dt(dt,0,r*26),j.N=dt;let Ft=xt?this.delta:0,Ot=Math.cos(Ft),ut=Math.sin(Ft),lt=u[0]*Ot+h[0]*ut,It=u[1]*Ot+h[1]*ut,qt=u[2]*Ot+h[2]*ut,V=lt*U[0]+It*U[1]+qt*U[2];lt-=U[0]*V,It-=U[1]*V,qt-=U[2]*V,V=1/Math.hypot(lt,It,qt),lt*=V,It*=V,qt*=V;let ht=U[1]*qt-U[2]*It,St=U[2]*lt-U[0]*qt,Lt=U[0]*It-U[1]*lt,Ut=P*lt+T*It+tt*qt,zt=P*ht+T*St+tt*Lt,he=Ar(n,a[0]+te,a[2]+Ht,this.idx,4),bt=Math.abs(eu(n,a[0]+te,a[2]+Ht,he).lat),ve=bt-n.W[he];j.road=ve<.3;let ee=Qt(ve,0,1.6);j.sf=ee;let ge=$*Ee(1,.74,ee)*(xt?1:(s.rear??1.04)*(1-.3*G))*dt,Qe=Math.atan2(zt,Math.abs(Ut)+.6),wn=-Math.sin(1.42*Math.atan(9.5*Qe))*ge,kn=w*(xt?s.front:1-s.front)*.5*1;if(N>0&&(kn-=Math.sign(Ut)*Math.min(1,Math.abs(Ut)*1.2)*N*(xt?.3:.2)),e.hb&&!xt){let Bn=Math.hypot(Ut,zt)+.4;kn=-Ut/Bn*ge*.62,wn=-zt/Bn*ge*.68,j.slip=Math.min(1,Bn/8),j.spin=0}else{let Bn=ge*.96,Di=0;Math.abs(kn)>Bn&&(Di=Math.abs(kn)/Bn-1,kn=Math.sign(kn)*Bn*(1-Math.min(.12,Di*.1)));let zc=Math.sqrt(Math.max(0,1-(kn/(ge+1))**2));wn*=Math.max(xt?.62:s.front>0?.72:.62,zc),Di>0&&kn>0&&(this.spinT=Math.min(1.2,this.spinT+Di*t*5),j.slip=Math.min(1,.3+Di*.6)),j.slip=Math.max(j.slip,Qt(Math.abs(Qe),.12,.5)*Qt(m,3,12)),e.brk>.6&&!g&&m>4&&(j.slip=Math.max(j.slip,.55)),j.spin=Ut/Ji*(1+(Di>0?this.spinT*.8:0))}j.rot+=j.spin*t;let jo=dt*(.012+ee*.085)+ee*Ut*Ut*.35;kn-=Math.sign(Ut)*Math.min(Math.abs(Ut),1)*jo;let Qo=U[0]*dt+lt*kn+ht*wn,Xr=U[1]*dt+It*kn+St*wn,qr=U[2]*dt+qt*kn+Lt*wn;I[0]+=Qo,I[1]+=Xr,I[2]+=qr,L[0]+=Nt*qr-Ht*Xr,L[1]+=Ht*Qo-te*qr,L[2]+=te*Xr-Nt*Qo,j.cx=a[0]+ot-f[0]*Pt,j.cy=D,j.cz=a[2]+wt-f[2]*Pt}let Z=this.speed,K=.52*Z;I[0]-=K*c[0],I[1]-=K*c[1]*.4,I[2]-=K*c[2];let ft=this.air;this.air=k?0:this.air+t,k&&ft>.28&&this.ev.push(["land",Math.min(1,ft),Math.abs(this.vy0||0)]),k||(this.vy0=c[1]);let yt=Cr(l,f);if(k>=2){let z=(s.stab??3)+Qt(Math.abs(x),.45,1)*2.2;e.hb&&(z*=.25);let j=$*10.2/Math.max(m,6),ot=Dt(p*Math.tan(e.steer*y*.9)/2.54,-j,j)*(e.hb?1.6:1+.4*G);Gd(L,f,(ot-yt)*z*this.I[1]),!e.hb&&m>8&&Gd(L,f,x*this.I[1]*Qt(Math.abs(x),.3,.8)*5.5)}else{qs(n,a[0],a[2],U);let z=f[1]*U[2]-f[2]*U[1],j=f[2]*U[0]-f[0]*U[2],ot=f[0]*U[1]-f[1]*U[0],Et=r*5.5;L[0]+=z*Et-l[0]*r*1.7,L[1]+=j*Et-l[1]*r*1.2,L[2]+=ot*Et-l[2]*r*1.7}if(e.fing!=null&&k>1){let z=e.fing,j=Math.abs(z),ot=Math.hypot(u[0],u[2])||1,Et=u[0]/ot,wt=u[2]/ot,Rt=c[0]*Et+c[2]*wt,st=c[0]*wt-c[2]*Et,gt=Qt(m,.8,4),D=Rb,Xt=this.wh.reduce((T,tt)=>T+(tt.on?tt.sf:0),0)/4,Pt=Math.sign(z)*D.snu*Math.pow(j,D.kurve),$t=Ee(D.rett,n.open?D.by:D.glid,Qt(j,.04,.3))*(1-.18*Xt),xt=Math.max(24,m*1.05),te=Dt(-st*$t,-xt,xt),Nt=Math.min(w/r,9.5)+(b>.1&&e.brk<.1?D.driv*Math.min(1,Math.abs(st)/(m+1))*(1-Qt(M,100,170)):0)+(Rt>0?Math.abs(te)*D.med:e.brk<.1?24*Qt(-Rt,-.5,2):0);g?Nt=w/r:e.brk>.1&&(Nt-=Math.sign(Rt)*Math.min(1,Math.abs(Rt))*11*e.brk),Nt-=Rt*Math.abs(Rt)*(45e-5+.0014*Xt)+Math.sign(Rt)*Math.min(1,Math.abs(Rt))*(.12+.9*Xt);let Ht=D.brems*Qt(Math.abs(Math.atan2(st,Rt)),.65,1.3)*Qt(j,.55,.95)*Qt(m,9,18);I[0]+=((Et*Nt+wt*te-c[0]*Ht)*r-I[0])*gt,I[2]+=((wt*Nt-Et*te-c[2]*Ht)*r-I[2])*gt,Gd(L,f,Dt((Pt-yt)*26,-60,60)*this.I[1]*gt);let P=Math.abs(Math.atan2(st,Math.abs(Rt)+.5));if(m>3)for(let T of this.wh)T.on&&(T.slip=Math.max(T.slip,Qt(P,.12,.5)))}for(let z=0;z<8;z++){let j=z&1?.78:-.78,ot=z&2?.72:-.3,Et=z&4?1.95:-1.95,wt=h[0]*j+f[0]*ot+u[0]*Et*(z&2?.45:1),Rt=h[1]*j+f[1]*ot+u[1]*Et*(z&2?.45:1),st=h[2]*j+f[2]*ot+u[2]*Et*(z&2?.45:1),gt=Ge(n,a[0]+wt,a[2]+st)-(a[1]+Rt);if(gt<=0)continue;let D=c[0]+l[1]*st-l[2]*Rt,Xt=c[1]+l[2]*wt-l[0]*st,Pt=c[2]+l[0]*Rt-l[1]*wt,$t=Dt(r*70*Math.min(gt,.4)-Xt*r*3.5,0,r*30),xt=.4*$t/(Math.hypot(D,Pt)+.5),te=-D*xt,Nt=-Pt*xt;I[0]+=te,I[1]+=$t,I[2]+=Nt,L[0]+=Rt*Nt-st*$t,L[1]+=st*te-wt*Nt,L[2]+=wt*$t-Rt*te,Xt<-3&&this.ev.push(["hit",Math.min(1,-Xt/10)])}for(let z=0;z<3;z++)c[z]+=I[z]/r*t;let jt=Cr(L,h)/this.I[0],H=Cr(L,f)/this.I[1],ct=Cr(L,u)/this.I[2];for(let z=0;z<3;z++)l[z]+=(h[z]*jt+f[z]*H+u[z]*ct)*t;let mt=Math.hypot(...l);if(mt>7){let z=7/mt;l[0]*=z,l[1]*=z,l[2]*=z}this.obst&&this.collide(h,u),n.open&&Lg(this,n);for(let z=0;z<3;z++)a[z]+=c[z]*t;let _t=this.q,[vt,q,et,Q]=_t,F=l[0]*t*.5,X=l[1]*t*.5,R=l[2]*t*.5;_t[0]+=F*Q+X*et-R*q,_t[1]+=X*Q+R*vt-F*et,_t[2]+=R*Q+F*q-X*vt,_t[3]+=-F*vt-X*q-R*et;let O=1/Math.hypot(..._t);for(let z=0;z<4;z++)_t[z]*=O;this.mat(),this.flip=o[4]<.35?this.flip+t:0}bump(t,e){let{p:n,v:s,w:r,R:o}=this,a=.87;if(Math.abs(n[1]-t.p[1])>1.35)return null;let c=n[0]-t.p[0],l=n[2]-t.p[2];if(c*c+l*l>20)return null;let h=2*a,f=null;for(let jt of[-1.2,0,1.2])for(let H of[-1.2,0,1.2]){let ct=c+o[6]*jt-t.R[6]*H,mt=l+o[8]*jt-t.R[8]*H,_t=Math.hypot(ct,mt);_t<h&&(h=_t,f=[ct,mt,jt,H])}if(!f)return null;let u=1,d=0;h>.001&&(u=f[0]/h,d=f[1]/h);let p=2*a-h;n[0]+=u*p*.5,n[2]+=d*p*.5,t.p[0]-=u*p*.5,t.p[2]-=d*p*.5;let _=o[6]*f[2]-u*a,m=o[8]*f[2]-d*a,x=t.R[6]*f[3]+u*a,y=t.R[8]*f[3]+d*a,S=s[0]+r[1]*m-t.v[0]-t.yaw*y,M=s[2]-r[1]*_-t.v[2]+t.yaw*x,C=S*u+M*d;if(C>=0||e)return null;let b=1/this.m,g=1/t.m,v=1/this.I[1],A=1/t.I1,w=m*u-_*d,N=y*u-x*d,I=-1.4*C/(b+g+w*w*v+N*N*A),L=-d,U=u,k=S*L+M*U,B=m*L-_*U,G=y*L-x*U,$=Dt(-k/(b+g+B*B*v+G*G*A),-.3*I,.3*I),Z=u*I+L*$,K=d*I+U*$;s[0]+=Z*b,s[2]+=K*b,s[1]+=Math.min(1.4,I*b*.16),r[1]+=(w*I+B*$)*v;let ft=[-Z*g,-K*g],yt=-(N*I+G*$)*A;return t.v[0]+=ft[0],t.v[2]+=ft[1],t.yaw+=yt,{a:Math.min(1,-C/9),dv:ft,dw:yt}}collide(t,e){let{p:n,v:s,w:r}=this;this.obst.query(n[0],n[2],3.4,o=>{if(n[1]-Ki>o.y+o.h)return;let a=o.x-n[0],c=o.z-n[2],l=a*t[0]+c*t[2],h=a*e[0]+c*e[2],f=Dt(l,-.84,.84),u=Dt(h,-2.02,2.02),d=l-f,p=h-u,_=Math.hypot(d,p);if(_>o.r)return;if(o.soft){if(!o.hit){o.hit=!0;let $=this.speed;this.ev.push(["soft",o,$]),s[0]*=o.keep,s[2]*=o.keep}return}let m,x;if(_>1e-4)m=-(d*t[0]+p*e[0])/_,x=-(d*t[2]+p*e[2])/_;else{let $=Math.hypot(a,c)||1;m=-a/$,x=-c/$}let y=Math.hypot(m,x)||1;m/=y,x/=y;let S=o.r-_;n[0]+=m*S,n[2]+=x*S;let M=t[0]*f+e[0]*u,C=t[2]*f+e[2]*u,b=s[0]+r[1]*C,g=s[2]-r[1]*M,v=b*m+g*x;if(v>=0)return;let A=C*m-M*x,w=1/this.m,N=1/(this.I[1]*1.6),I=-1.22*v/(w+A*A*N),L=-x,U=m,k=b*L+g*U,B=C*L-M*U,G=Dt(-k/(w+B*B*N),-.25*I,.25*I);s[0]+=(m*I+L*G)*w,s[2]+=(x*I+U*G)*w,r[1]+=(A*I+B*G)*N,this.ev.push(["crash",Math.min(1,-v/14),o])})}},Cr=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],Gd=(i,t,e)=>{i[0]+=t[0]*e,i[1]+=t[1]*e,i[2]+=t[2]*e};function Pb(i,t,e){let n=i[0],s=i[1],r=i[2],o=t[0],a=t[1],c=t[2],l=e[0],h=e[1],f=e[2],u=n+a+f,d;return u>0?(d=.5/Math.sqrt(u+1),[(c-h)*d,(l-r)*d,(s-o)*d,.25/d]):n>a&&n>f?(d=2*Math.sqrt(1+n-a-f),[.25*d,(o+s)/d,(l+r)/d,(c-h)/d]):a>f?(d=2*Math.sqrt(1+a-n-f),[(o+s)/d,.25*d,(h+c)/d,(l-r)/d]):(d=2*Math.sqrt(1+f-n-a),[(l+r)/d,(h+c)/d,.25*d,(s-o)/d])}var su=class{constructor(t=8){this.c=t,this.m=new Map}add(t){let e=Math.floor(t.x/this.c)*73856+Math.floor(t.z/this.c),n=this.m.get(e);n||this.m.set(e,n=[]),n.push(t)}query(t,e,n,s){let r=this.c;for(let o=Math.floor((t-n)/r);o<=Math.floor((t+n)/r);o++)for(let a=Math.floor((e-n)/r);a<=Math.floor((e+n)/r);a++){let c=this.m.get(o*73856+a);if(c)for(let l of c)s(l)}}};function Rr(i,t=1){let e=i.t,n=i.speed,s=5+n*.42,r=Math.min(e.N-2,Math.round(i.s+s)),o=e.KB[Math.min(e.N-1,r+4)],a=Dt(o*38,-1,1)*Math.max(0,e.W[r]-1.7),c=e.TH[r],l=e.X[r]+Math.cos(c)*a-i.p[0],h=e.Z[r]-Math.sin(c)*a-i.p[2],f=i.R,u=l*f[6]+h*f[8],d=l*f[0]+h*f[2],p=Math.atan2(d,u),m=e.V[Math.min(e.N-1,Math.round(i.s+3+n*.12))]*t-n;return{steer:Dt(p*3.2-i.w[1]*.12,-1,1),thr:m>0?Dt(m*.5+.15,0,1)*(Math.abs(i.beta)>.6?.5:1):0,brk:m<-1?Dt(-m*.25,0,1):0,hb:!1}}var Dg={sommer:{sky:[3111128,9422062,14478322],cloud:16777215,cl:.6,fog:12178402,fogD:[35,400],sun:[-.75,.62],sunC:16772816,sunI:2.7,hemi:[13624063,10132088,1.9],road:[13609087,12424043],rut:8150084,grass:[8229200,9676129],forest:6255424,shoulder:13481882,trees:[["gran",.42],["lauv",.38],["furu",.2]],leaf:[[8033360,11123560],[6850128,10006624]],con:[5073994,8231522],trunk:6965819,tuft:[11978358,8362578],flowers:[16777215,16046154,13073376],exp:1.53,sat:1.2,dust:13610632,dustA:.5,hill:[8364200,10336708]},host:{sky:[3891102,15770986,16767392],cloud:16768192,cl:.56,fog:15251852,fogD:[30,370],sun:[.55,.27],sunC:16763794,sunI:2.8,hemi:[13226224,9732202,1.8],road:[12887684,11439980],rut:6967616,grass:[10127944,11770453],forest:8022584,shoulder:12559494,trees:[["bjork",.52],["gran",.3],["lauv",.18]],leaf:[[14258734,15775808],[12870442,14715448]],con:[3888192,6453068],trunk:5914680,tuft:[13676640,11045448],flowers:[15253616,14182976],exp:1.71,sat:1.2,dust:14199936,dustA:.5,hill:[11109514,13672588]},vinter:{sky:[4885200,11850990,15397624],cloud:16777215,cl:.58,fog:14017775,fogD:[30,370],sun:[-.5,.36],sunC:16770756,sunI:2,hemi:[13624063,11583704,1.45],road:[13884388,12569304],rut:9411762,grass:[15660024,14871283],forest:14082284,shoulder:16054266,trees:[["gran",.74],["bjork",.16],["furu",.1]],leaf:[[13621474,15265524],[12898267,14871025]],con:[3824212,6061172],trunk:5521980,snow:1,tuft:[13220234,14673646],flowers:null,exp:1.53,sat:1.16,dust:16054527,dustA:.62,hill:[10729938,13031142]},fjord:{sky:[3428510,15044498,16765856],cloud:16763316,cl:.55,fog:15775637,fogD:[45,430],sun:[.42,.2],sunC:16758396,sunI:3,hemi:[13420788,9206904,1.85],road:[12825250,11180428],rut:7035989,grass:[7508058,9742174],forest:6190920,shoulder:12168354,trees:[["bjork",.5],["gran",.3],["furu",.2]],leaf:[[8362572,11845476],[7113288,10663004]],con:[4154192,7180128],trunk:6178364,tuft:[12763248,8822866],flowers:[16777215,13073376,15227530],exp:1.59,sat:1.23,dust:14270376,dustA:.45,hill:[6972822,11109273],dens:.3,water:[1006200,3123368]},orken:{sky:[12157518,15774314,16769702],cloud:16769200,cl:.66,fog:15315578,fogD:[60,520],sun:[.3,.2],sunC:16761468,sunI:3.5,hemi:[15255732,10115642,1.35],sand:1,dis:.42,road:[13208154,11891526],rut:7224614,grass:[12151098,13600848],forest:11033138,shoulder:13603940,trees:[],leaf:[[9071162,11571280],[8018996,10518600]],con:[5921332,8156228],trunk:6965812,tuft:[12622424,10122304],flowers:null,exp:1.29,sat:1.08,dust:14458988,dustA:.6,hill:[11822911,14064232]},by:{sky:[725040,3811942,11556476],cloud:5521530,cl:.54,fog:4861790,fogD:[70,560],sun:[-.7,.6],sunC:10466047,sunI:.8,hemi:[6974644,3813444,1.35],aur:0,road:[4473924,3355443],rut:3354682,grass:[5204554,6586458],forest:3952704,shoulder:8945800,trees:[["gran",.45],["lauv",.35],["bjork",.2]],leaf:[[5206088,7903836],[4745284,7114584]],con:[3496010,5405276],trunk:5521466,tuft:[8362594,7113298],flowers:null,exp:1.89,sat:1.26,dust:10130080,dustA:.3,hill:[2761552,4863080],water:[729144,1923704],night:1},natt:{sky:[462114,1386058,2834534],cloud:3360366,cl:.5,fog:1451071,fogD:[30,300],sun:[-.6,.55],sunC:9416959,sunI:.75,hemi:[4874912,2634314,1.25],road:[12162938,10649698],rut:6967359,grass:[7373392,8688988],forest:5531196,shoulder:12429454,trees:[["gran",.6],["furu",.25],["lauv",.15]],leaf:[[6126152,8229976],[5599306,7704661]],con:[4153416,6258776],trunk:5980213,tuft:[10136676,8362578],flowers:[16777215],exp:1.82,sat:1.16,dust:11902084,dustA:.42,hill:[1714764,2241624],night:1}};var Pr=i=>new Zt().setHex(i);function gn(i){let t=[],e=[],n=[],s=new W,r=new W,o=new W,a=new W,c=new W,l=new W,h=new Zt;for(let u of i){let p=(u.g.index?u.g.toNonIndexed():u.g).attributes.position,_=new Te;_.compose(new W(...u.p||[0,0,0]),new qe().setFromEuler(new ui(...u.r||[0,0,0])),new W(...u.s||[1,1,1]));let m=_.determinant()<0,x=[];for(let y=0;y<p.count;y++){if(s.fromBufferAttribute(p,y),u.j){let S=g=>$n(Math.round(s.x*97),Math.round(s.y*97),Math.round(s.z*97)+g*131+(u.seed||0))-.5,M=S(1),C=S(2),b=S(3);s.x+=M*u.j,s.y+=C*u.j,s.z+=b*u.j}u.f&&u.f(s),s.applyMatrix4(_),x.push(s.clone())}for(let y=0;y<x.length;y+=3){r.copy(x[y]),o.copy(x[m?y+2:y+1]),a.copy(x[m?y+1:y+2]);let S=c.subVectors(o,r).cross(l.subVectors(a,r)).normalize().clone();for(let M of[r,o,a])t.push(M.x,M.y,M.z),e.push(S.x,S.y,S.z),typeof u.c=="function"?u.c(M,S,h):h.setHex(u.c),n.push(h.r,h.g,h.b)}}let f=new Fe;return f.setAttribute("position",new _e(t,3)),f.setAttribute("normal",new _e(e,3)),f.setAttribute("color",new _e(n,3)),f.computeBoundingSphere(),f}var No=(i,t,e,n,s)=>{let r=Pr(i),o=Pr(t),a=Pr(15922939);return(c,l,h)=>{let f=oc.clamp((c.y-e)/(n-e),0,1)*.6+oc.clamp(l.y*.5+.35,0,1)*.4;h.copy(r).lerp(o,f),s&&l.y>.12&&h.lerp(a,Math.min(1,(l.y-.12)*2.6)*s)}};function ru(i){let t={},e=i.snow||0,n=Pr(i.trunk),s=(c,l,h)=>{h.copy(n).multiplyScalar(.75+.35*Math.max(0,l.x*.6+.4))},r=(c,l)=>{let h=l?3:6,f=[{g:new Re(.16,.3,2.2,l?4:6,1,!0),p:[0,1,0],c:s}],u=11.5;for(let d=0;d<h;d++){let p=d/h,_=(2.55*(1-p)+.35)*(1+.12*Math.sin(c+d*2.1)),m=l?5.2:3.1;f.push({g:new Fs(_,m,l?5:8,1,!1),p:[Math.sin(c+d)*.1,1.5+p*(u-2.6)+m/2,Math.cos(c*2+d)*.1],r:[.04*Math.sin(d+c),d*1.3+c,.04*Math.cos(d)],j:l?0:.42,seed:c*7+d,c:No(i.con[0],i.con[1],2,u,e)})}return gn(f)},o=(c,l)=>{let h=[{g:new Re(.17,.34,9,l?4:6,l?1:3,!0),p:[0,4.4,0],f:u=>{u.x+=Math.sin(u.y*.4+c)*.22},c:(u,d,p)=>{p.setHex(u.y>4?11036991:7031354).multiplyScalar(.8+.3*Math.max(0,d.x))}}],f=[[0,9.6,0,2.2],[1.4,8.2,.5,1.5],[-1.3,8.6,-.6,1.6],[.2,11,.3,1.3]];return(l?f.slice(0,2):f).forEach((u,d)=>h.push({g:new ds(u[3],l?0:1),p:[u[0],u[1],u[2]],s:[1.15,.55,1.15],j:l?0:.4,seed:c+d*5,c:No(i.con[0],i.con[1],7,12,e)})),gn(h)},a=(c,l,h,f)=>{let u=[{g:new Re(f?.1:.2,f?.19:.42,4.6,l?4:6,l?1:3,!0),p:[0,2.2,0],f:p=>{p.x+=Math.sin(p.y*.5+c)*.2},c:f?(p,_,m)=>{let x=$n(Math.round(p.y*2.2),Math.round(Math.atan2(p.z,p.x)*1.3),3)<.22;m.setHex(x?3814450:15328474)}:s}];!l&&!f&&u.push({g:new Re(.08,.17,2.6,5,1,!0),p:[.75,4.3,.1],r:[0,0,-.75],c:s},{g:new Re(.08,.16,2.4,5,1,!0),p:[-.6,4.5,-.2],r:[.2,0,.65],c:s});let d=f?[[0,6,0,1.5],[.5,7.6,.2,1.25],[-.6,4.9,.3,1.1],[.7,5,-.4,1.05],[0,8.9,0,.8]]:[[0,6.9,0,2.2],[1.7,5.7,.4,1.7],[-1.7,6,-.3,1.8],[.3,5.6,-1.6,1.5],[-.2,8.6,.2,1.45],[.1,5.5,1.5,1.4]];return(l?d.slice(0,3):d).forEach((p,_)=>u.push({g:new ds(p[3]*(l?1.15:1),l?0:1),p:[p[0]+Math.sin(c*3+_)*.3,p[1],p[2]+Math.cos(c*5+_)*.3],s:[1.12,f?1:.82,1.12],j:l?0:p[3]*.3,seed:c*3+_,c:No(h[0],h[1],4,9.5,e*.9)})),gn(u)};return t.gran=[[r(1),r(1,1)],[r(4.4),r(4.4,1)]],t.furu=[[o(1),o(1,1)]],t.lauv=[[a(1,0,i.leaf[0]),a(1,1,i.leaf[0])],[a(3.3,0,i.leaf[1]),a(3.3,1,i.leaf[1])]],t.bjork=[[a(2,0,i.leaf[0],1),a(2,1,i.leaf[0],1)],[a(5,0,i.leaf[1],1),a(5,1,i.leaf[1],1)]],t}function Ir(i,t,e){return gn([{g:new ds(1,1),s:[1.2,.75,1],j:.5,seed:i,c:e?No(9061670,13203018,-.6,.8):No(7171178,10197137,-.6,.8,t)}])}function Lr(i,t){let e=Pr(9191202),n=Pr(13133882),s=Pr(14719586),r=new Re(1,1,1,t?9:18,t?4:11,!1);return gn([{g:r,p:[0,0,0],f:o=>{let a=o.y+.5,c=Math.atan2(o.z,o.x);if(Math.hypot(o.x,o.z)>.01){let h=Math.floor(a*4.99)/4,f=$n(Math.round(c*2.6+20),i,3),u=$n(Math.round(c*7+40),Math.round(a*11),i),d=9.4*(1.12-.42*h-.1*a)*(.74+.42*f)*(.92+.16*u);o.x=Math.cos(c)*d*1.25,o.z=Math.sin(c)*d,o.y=a*(20+7*f)-1}else o.y=a*24-1},c:(o,a,c)=>{let l=$n(Math.round(o.y*.55),i,7);c.copy(e).lerp(n,l).lerp(s,Math.max(0,a.y)*.6),c.multiplyScalar(.6+.4*oc.clamp(o.y/9,0,1))}}])}function Ng(i){return gn([[0,.5,0,.8],[.7,.4,.2,.55],[-.6,.38,-.2,.6]].map((t,e)=>({g:new ds(t[3],1),p:t.slice(0,3),s:[1,.8,1],j:.28,seed:e,c:No(i.leaf[0][0],i.leaf[0][1],0,1.2,i.snow)})))}function Ug(){let i=new Fe,t=[],e=[];for(let n=0;n<5;n++){let s=n*2.4,r=.1+.05*n,o=Math.cos(s)*r,a=Math.sin(s)*r,c=.35+.3*(n*7%5)/5,l=.045,h=Math.cos(s)*.16,f=Math.sin(s)*.16,u=-Math.sin(s+.7)*l,d=Math.cos(s+.7)*l;t.push(o-u,0,a-d,o+u,0,a+d,o+h,c,a+f),e.push(.62,.62,.62,.62,.62,.62,1.15,1.15,1.15)}return i.setAttribute("position",new _e(t,3)),i.setAttribute("color",new _e(e,3)),i.setAttribute("normal",new _e(new Array(15).fill([0,1,0]).flat(),3)),i}function Fg(){return gn([{g:new Fs(.02,.4,3),p:[0,.2,0],c:7178821},{g:new xr(.075),p:[0,.42,0],s:[1.2,.6,1.2],c:16777215}])}function Og(i,t,e,n,s){let r=s?2.6:.35;return gn([{g:new ae(.16,.8,.2),p:[-.1,.4,0],c:t},{g:new ae(.16,.8,.2),p:[.1,.4,0],c:t},{g:new Re(.2,.25,.68,6),p:[0,1.1,0],s:[1,1,.75],c:i},{g:new Re(.065,.075,.62,5),p:[.3,s?1.55:1.12,0],r:[0,0,s?-.35:r],c:i},{g:new Re(.065,.075,.62,5),p:[-.3,s?1.55:1.12,0],r:[0,0,s?.35:-r],c:i},{g:new ds(.16,1),p:[0,1.62,0],c:e},{g:new Re(.13,.18,.16,7),p:[0,1.74,0],c:n}])}function ou(i){let n=(o,a,c)=>{c.setHex(i?15922939:7307846),a.y<.2&&c.setHex(4864560)},s=[{g:new ae(7,3,5),p:[0,1.5,0],c:10104612},{g:new ae(7.4,.5,5.4),p:[0,.1,0],c:7828333}],r=new Hi([new Tt(-2.5,0),new Tt(2.5,0),new Tt(0,1.9)]);s.push({g:new Os(r,{depth:7,bevelEnabled:!1}),p:[-3.5,3,0],r:[0,Math.PI/2,0],c:10104612});for(let o of[-1,1])s.push({g:new ae(7.9,.28,3.6),p:[0,3.98,o*1.42],r:[o*.65,0,0],c:n});s.push({g:new ae(.8,1.9,.8),p:[1.8,5,.5],c:9275264},{g:new ae(1,2,.12),p:[-1.2,1.3,2.52],c:3099196});for(let o of[.6,2.3])s.push({g:new ae(1.2,1.1,.1),p:[o,1.8,2.51],c:15789282},{g:new ae(.94,.84,.12),p:[o,1.8,2.53],c:16766090});for(let o of[-3.5,3.5])for(let a of[-2.5,2.5])s.push({g:new ae(.18,3.1,.18),p:[o,1.5,a],c:15789282});for(let o of[-1.1,1.1])for(let a of[-3.52,3.52])s.push({g:new ae(.1,.9,.9),p:[a,1.8,o],c:15789282},{g:new ae(.13,.7,.7),p:[a,1.8,o],c:16766090});return gn(s)}function kg(){let e=[{g:new ae(.75,.95,1.9),p:[0,1.75,0],j:.12,c:5060908},{g:new ae(.6,.85,.7),p:[0,2.05,.95],r:[-.4,0,0],j:.1,c:5060908},{g:new ae(.32,.38,.95),p:[0,2.45,1.6],r:[.35,0,0],c:5060908},{g:new ae(.12,.35,.12),p:[0,1.95,1.3],c:5060908}];for(let n of[-.24,.24])for(let s of[-.75,.7])e.push({g:new Re(.09,.07,1.45,5),p:[n,.7,s],c:9405042});for(let n of[-1,1]){e.push({g:new ae(.75,.06,.4),p:[n*.6,2.95,1.25],r:[0,n*.3,n*.35],c:12100484});for(let s=0;s<4;s++)e.push({g:new Fs(.05,.35,4),p:[n*(.4+s*.2),3.15+s*.07,1.4-s*.08],c:13219220})}return gn(e)}function Bg(){let i=[];for(let e=0;e<2;e++)for(let n of[-.09,.09])i.push({g:new Re(.045,.05,1.5,5),p:[n,.6,e*1.5-1.5],c:9406074});for(let e=0;e<7;e++)i.push({g:new Re(.035,.045,2.5,4),p:[0,.62,-1.6+e*.42],r:[.95,0,0],c:e%2?10195589:8748144});return gn(i)}function zg(){return gn([{g:new Re(.62,.62,1.15,12),p:[0,.6,0],r:[0,0,Math.PI/2],j:.05,c:(i,t,e)=>{e.setHex(Math.abs(t.x)>.8?15126414:13610594)}}])}function Gg(){let i=[];return[[0,.3],[.62,.3],[-.62,.3],[.31,.83],[-.31,.83],[0,1.36]].forEach(([t,e],n)=>i.push({g:new Re(.29,.31,5,8),p:[t,e,n%3*.15],r:[Math.PI/2,0,0],c:(s,r,o)=>{o.setHex(Math.abs(r.z)>.8?14727557:7295296)}})),gn(i)}function Vg(i){let t=[{g:new Fs(2.5,1.1,4),p:[0,2.75,0],r:[0,Math.PI/4,0],c:i}];for(let e of[-1.6,1.6])for(let n of[-1.6,1.6])t.push({g:new Re(.05,.05,2.3,5),p:[e,1.1,n],c:14606046});return t.push({g:new ae(2.6,.9,.7),p:[0,.45,-1.1],c:15921126}),gn(t)}var Hn={uSd:{value:new W(0,1,0)},uSc:{value:new Zt},uSg:{value:new Zt},uHz:{value:.2},uHy:{value:0},uFx:{value:1},uLt:{value:0},uNo:{value:null},uNn:{value:null}},Js=(i,t,e)=>i.includes(t)?i.replace(t,e):i;function au(i,t={}){if(!i||i.userData.lapp||!/^Mesh(Lambert|Standard|Basic)Material$/.test(i.type))return i;i.userData.lapp=1;let e=i.onBeforeCompile,n=i.type=="MeshBasicMaterial",s=JSON.stringify(t)+e.toString();return n&&i.fog===!1||(i.customProgramCacheKey=()=>s,i.onBeforeCompile=(r,o)=>{e.call(i,r,o),Object.assign(r.uniforms,Hn),r.vertexShader=Js(Js(r.vertexShader,"#include <common>",`#include <common>
varying vec3 vLw;varying vec3 vLo;`),"#include <fog_vertex>",`#include <fog_vertex>
{vec4 q=vec4(transformed,1.);
#ifdef USE_INSTANCING
q=instanceMatrix*q;
#endif
vLw=(modelMatrix*q).xyz;vLo=transformed;}`);let a=Js(r.fragmentShader,"#include <common>",`#include <common>
varying vec3 vLw;varying vec3 vLo;uniform vec3 uSd,uSc,uSg;uniform float uHz,uHy,uFx,uLt;uniform sampler2D uNo,uNn;`);a=Js(a,"#include <fog_fragment>",`
     #ifdef USE_FOG
     {vec3 fv=normalize(vLw-cameraPosition);float fs=max(dot(fv,uSd),0.),ff=smoothstep(fogNear,fogFar,vFogDepth);
      float lav=exp(-max(vLw.y-uHy,0.)*.05);ff=clamp(ff+uHz*lav*(1.-exp(-vFogDepth*.011))*(.45+1.1*texture2D(uNo,vLw.xz*.0035+uLt*.004).r),0.,1.);
      gl_FragColor.rgb=mix(gl_FragColor.rgb,mix(fogColor,uSg,pow(fs,5.)*.8),ff);}
     #endif`),n||(t.stein&&(a=Js(a,"#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      if(uFx>.5){vec3 wn=abs(inverseTransformDirection(normal,viewMatrix));vec2 q=wn.y>.6?vLw.xz:wn.x>wn.z?vLw.zy:vLw.xy;vec2 b=texture2D(uNn,q*.05).xy+texture2D(uNn,q*.12).xy-1.;normal=normalize(normal+vec3(b,b.x-b.y)*.95);
       float la=texture2D(uNo,vec2(vLw.y*.045,(vLw.x+vLw.z)*.004)).g,sp=texture2D(uNo,q*.028).g;diffuseColor.rgb*=.62+.75*la;diffuseColor.rgb*=1.-.45*(1.-smoothstep(.0,.03,abs(sp-.5)));}`)),t.lakk&&(a=Js(Js(a,"#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
      {float n=texture2D(uNo,vLo.zy*.55+vLo.x*.21).g,sk=clamp(smoothstep(.62,.1,vLo.y+.55)*.75+smoothstep(.56,.7,n)*.35,0.,1.)*smoothstep(.3,.62,n+.1);roughnessFactor=mix(roughnessFactor+.12*n,.95,sk);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.2,.13,.08),sk*.6);}`),"#include <dummy>","")),a=Js(a,"#include <opaque_fragment>",`{vec3 Lv=normalize((viewMatrix*vec4(uSd,0.)).xyz),Vv=normalize(vViewPosition);float bak=max(dot(-Vv,Lv),0.),kr=1.-abs(dot(normalize(normal),Vv));
      outgoingLight+=diffuseColor.rgb*uSc*(kr*kr*kr*(.12+.75*bak*bak)*${(t.kant??.8).toFixed(2)}+bak*bak*bak*${(t.bark||0).toFixed(2)});}
      #include <opaque_fragment>`)),r.fragmentShader=a}),i}var Ke=i=>new Zt().setHex(i),pi;function Ks(){if(pi)return pi;let i=256,t=new Uint8Array(i*i*4),e=(s,r,o,a)=>{let c=s/i*o,l=r/i*o,h=Math.floor(c),f=Math.floor(l),u=c-h,d=l-f;u=u*u*(3-2*u),d=d*d*(3-2*d);let p=(_,m)=>$n((_%o+o)%o,(m%o+o)%o,a);return Ee(Ee(p(h,f),p(h+1,f),u),Ee(p(h,f+1),p(h+1,f+1),u),d)},n=(s,r,o,a,c)=>{let l=.5,h=0,f=0;for(let u=0;u<c;u++)h+=l*e(s,r,o<<u,a+u),f+=l,l*=.5;return h/f};for(let s=0;s<i;s++)for(let r=0;r<i;r++){let o=(s*i+r)*4;t[o]=n(r,s,4,1,5)*255,t[o+1]=n(r,s,16,9,4)*255,t[o+2]=e(r,s,128,21)*255,t[o+3]=n(r,s,8,31,2)*255}return pi=new Ds(t,i,i),pi.wrapS=pi.wrapT=pr,pi.magFilter=yn,pi.minFilter=Xi,pi.generateMipmaps=!0,pi.anisotropy=4,pi.needsUpdate=!0,pi}var Ri;function Ib(){if(Ri)return Ri;let i=Ks().image.data,t=256,e=new Uint8Array(t*t*4),n=(s,r,o)=>i[((r+t)%t*t+(s+t)%t)*4+o];for(let s=0;s<t;s++)for(let r=0;r<t;r++){let o=(s*t+r)*4;[[1,2.6],[2,.5]].forEach(([a,c],l)=>{e[o+l*2]=Dt(128+(n(r-1,s,a)-n(r+1,s,a))*c*2,0,255),e[o+l*2+1]=Dt(128+(n(r,s-1,a)-n(r,s+1,a))*c*2,0,255)})}return Ri=new Ds(e,t,t),Ri.wrapS=Ri.wrapT=pr,Ri.magFilter=yn,Ri.minFilter=Xi,Ri.generateMipmaps=!0,Ri.anisotropy=4,Ri.needsUpdate=!0,Ri}function Dr(i,t=512,e=96,n="#ff5a1f",s="#fff6e8"){let r=document.createElement("canvas");r.width=t,r.height=e;let o=r.getContext("2d");o.fillStyle=n,o.fillRect(0,0,t,e),o.fillStyle="#10151f";for(let c=0;c<t/12;c++)c%2?o.fillRect(c*12,0,12,8):o.fillRect(c*12,e-8,12,8);o.fillStyle=s,o.font=`italic 800 ${e*.62}px "Barlow Condensed",sans-serif`,o.textAlign="center",o.textBaseline="middle",o.fillText(i,t/2,e*.53);let a=new Vi(r);return a.colorSpace=ln,a.anisotropy=4,a}var Uo=class{constructor(t,e){this.t=t,this.q=e;let n=this.th=Dg[t.o.theme],s=this.scene=new Ls;this.time={value:0},this.obst=new su,this.break=[],this.fly=[],this.people=[],this.clusters=[],s.fog=new ba(Ke(n.fog),n.fogD[0],n.fogD[1]);let[r,o]=n.sun;this.sd=new W(Math.sin(r)*Math.cos(o),Math.sin(o),-Math.cos(r)*Math.cos(o)*-1);let a=this.sun=new Za(n.sunC,n.sunI);a.castShadow=!0;let c=62;Object.assign(a.shadow.camera,{left:-c,right:c,top:c,bottom:-c,near:10,far:330}),a.shadow.mapSize.set(e.sh,e.sh),a.shadow.bias=-6e-4,a.shadow.normalBias=.06,s.add(a,a.target),s.add(this.hemi=new Xa(n.hemi[0],n.hemi[1],n.hemi[2])),a.shadow.radius=n.night?1:2.2,Hn.uNo.value=Ks(),Hn.uNn.value=Ib(),Hn.uSd.value.copy(this.sd),Hn.uSc.value.copy(a.color).multiplyScalar(n.night?n.sunI*.5:n.sunI*.8),Hn.uSg.value.copy(Ke(n.sunC)).multiplyScalar(n.night?.35:1.05),Hn.uHz.value=n.dis??(n.night?.1:.11),this.sky(),this.terrain(),t.water!=null&&this.lake(),this.place(),s.traverse(l=>{for(let h of[].concat(l.material||[]))au(h,h.userData.lys||{})})}miljo(t){let e=new Co(t),n=new Ls,s=new ce(this.skyM.geometry,this.skyM.material);s.frustumCulled=!1,n.add(s),this.env=e.fromScene(n,.02,.1,100),e.dispose(),this.scene.environment=this.env.texture,this.scene.environmentIntensity=this.th.night?.7:.5}sky(){let t=this.th,e=new ke({side:dn,depthWrite:!1,fog:!1,uniforms:{a:{value:Ke(t.sky[0])},b:{value:Ke(t.sky[1])},c:{value:Ke(t.sky[2])},cc:{value:Ke(t.cloud)},sc:{value:Ke(t.sunC)},sd:{value:this.sd},n:{value:Ks()},t:this.time,cl:{value:t.cl},night:{value:t.night||0},aur:{value:t.aur??1}},vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:`varying vec3 d;uniform vec3 a,b,c,cc,sc,sd;uniform sampler2D n;uniform float t,cl,night,aur;
    void main(){vec3 v=normalize(d);float h=max(v.y,0.);vec3 k=mix(c,b,smoothstep(0.,.16,h));k=mix(k,a,smoothstep(.1,.62,h));k=mix(k,c*.22,smoothstep(-.02,-.3,v.y));
    float sd_=max(dot(v,sd),0.);vec2 u=v.xz/(h+.22);float w=texture2D(n,u*.035+t*.0006).a;float x=texture2D(n,u*.11+vec2(w*.09)+t*.0011).r*.72+w*.42;x+=(texture2D(n,u*.5).g-.5)*.05;
    float f=smoothstep(cl,cl+.07,x-.02)*smoothstep(.01,.12,v.y);float sh=smoothstep(cl+.02,cl+.3,x);
    if(night>.5){vec2 g=v.xz/(h+.35)*46.;vec2 id=floor(g);float r=fract(sin(dot(id,vec2(12.9,78.2)))*43758.5);vec2 o=fract(g)-.5-vec2(fract(r*17.)-.5,fract(r*31.)-.5)*.6;k+=step(.86,r)*smoothstep(.09,.0,length(o))*(.4+r)*vec3(.8,.9,1.)*(1.-f);k+=vec3(.85,.93,1.)*smoothstep(.9988,.9991,sd_)*1.6;
     float au=texture2D(n,vec2(v.x*.6+t*.004,.3)).r;float band=exp(-pow((v.y-.34-au*.22)/.13,2.));k+=vec3(.08,.75,.42)*band*(.25+.6*texture2D(n,vec2(v.x*5.+t*.01,.7)).g)*smoothstep(-.2,.6,v.z)*.55*aur;}
    else k+=sc*(pow(sd_,900.)*9.+pow(sd_,40.)*.32+pow(sd_,6.)*.16);
    k=mix(k,mix(cc*1.7,mix(cc,b,.3)*1.15,sh)*(night>.5?.5:1.)+sc*pow(sd_,8.)*.25*(1.-night),f*.93);gl_FragColor=vec4(k,1.);}`}),n=new ce(new Ha(10,24,16),e);n.frustumCulled=!1,n.renderOrder=-10,this.scene.add(n),this.skyM=n;let s=[],r=[],o=[],a=90;for(let h=0;h<2;h++){let f=Ke(t.hill[1-h]),u=Ke(t.sky[2]),d=h?760:940,p=s.length/3;for(let _=0;_<=a;_++){let m=_/a*6.28318,x=_%a,y=t.sand?(h?34:70)+Math.round(Dt(an(x*.23,h*9,5)*1.6+.7,0,2.4)*2)/2*(h?26:46)+$n(x,h,3)*7:(h?26:62)+(an(x*.31,h*9,5)*.5+.5)*(h?46:95)+$n(x,h,3)*(h?9:20);s.push(Math.cos(m)*d,-60,Math.sin(m)*d,Math.cos(m)*d,y,Math.sin(m)*d),r.push(u.r,u.g,u.b);let S=f.clone().lerp(u,.12);if(r.push(S.r,S.g,S.b),_<a){let M=p+_*2;o.push(M,M+1,M+2,M+1,M+3,M+2)}}}let c=new Fe;c.setAttribute("position",new _e(s,3)),c.setAttribute("color",new _e(r,3)),c.setIndex(o);let l=this.hills=new ce(c,new Ln({vertexColors:!0,fog:!1,side:je}));l.frustumCulled=!1,l.renderOrder=-9,this.scene.add(l)}terrain(){let t=this.t,e=this.th,n=this.scene,s={nT:{value:Ks()},r0:{value:Ke(e.road[0])},r1:{value:Ke(e.road[1])},rr:{value:Ke(e.rut)},g0:{value:Ke(e.grass[0])},g1:{value:Ke(e.grass[1])},gf:{value:Ke(e.forest)},sh:{value:Ke(e.shoulder)},uSand:{value:e.sand||0},uBu:{value:e.night?.45:.7},uTi:this.time,snow:{value:e.snow||0},wl:{value:t.water??-9999}},r=new $e({color:16777215});r.onBeforeCompile=m=>{Object.assign(m.uniforms,s),m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aR;varying vec3 vR;varying vec3 vW;varying vec3 vN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vR=aR;vW=position;vN=normal;`),m.fragmentShader=m.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vR;varying vec3 vW;varying vec3 vN;uniform sampler2D nT;uniform vec3 r0,r1,rr,g0,g1,gf,sh;uniform float snow,wl,uSand,uTi,uBu;`).replace("#include <color_fragment>",`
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
       if(uSand>.5){float bl=texture2D(nT,P*.19).g;gr*=.8+.4*texture2D(nT,vec2(P.x*.02+n2.r*.2,P.y*.07)).g;gr*=1.-.42*(1.-smoothstep(0.,.03,abs(bl-.5)))*smoothstep(.45,.6,n1.a);road*=1.-.25*(1.-smoothstep(0.,.02,abs(bl-.5)));}
       float sl=smoothstep(.955,.86,vN.y+(n3.r-.5)*.07)*(1.-smoothstep(5.,16.,al-vR.z))*near;gr=mix(gr,mix(r1*.62,rr,n3.g*.6),sl*mix(.85,.35,snow));
       gr=mix(gr,sh*.8,1.-smoothstep(.25,1.3,vW.y-wl+(n3.g-.5)*.8));float rm=(1.-smoothstep(-.18,.22,e))*near;diffuseColor.rgb*=mix(gr,road,rm);
       if(vW.y<wl){vec2 cq=P*.12;float c1=texture2D(nT,cq+uTi*.012).g,c2=texture2D(nT,cq*1.3-uTi*.01+.3).g;diffuseColor.rgb*=1.+3.*pow(1.-abs(c1+c2-1.)*2.,14.)*smoothstep(-5.,-.1,vW.y-wl);}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
       {float nf=1.-smoothstep(25.,95.,vViewPosition.z);if(uFx>.5&&nf>0.){vec4 a=texture2D(uNn,vW.xz*.045),b=texture2D(uNn,vW.xz*.23);vec2 q=((a.xy-.5)*.55+(b.xy-.5)*.45+(b.zw-.5)*.35)*mix(uBu,1.,uSand);vec3 wn=normalize(vN+vec3(q.x,0.,q.y)*nf*(1.-.5*snow));normal=normalize((viewMatrix*vec4(wn,0.)).xyz);}}`)};let o=m=>{let x=[],y=Be+1;for(let S=0;S<Be;S+=m)for(let M=0;M<Be;M+=m){let C=S*y+M,b=C+m,g=C+m*y,v=g+m;x.push(C,g,b,b,g,v)}return new Ue(new Uint16Array(x),1)},a=o(1),c=o(4);this.tilesM=[];let l=(m,x)=>{let y=x*t.nx+m;return m>=0&&x>=0&&m<t.nx&&x<t.nz&&t.H[y]>-998?t.H[y]:t.nat(t.x0+m*re,t.z0+x*re)};for(let m=0;m<t.tz;m++)for(let x=0;x<t.tx;x++){if(!t.tiles[m*t.tx+x])continue;let y=Be+1,S=new Float32Array(y*y*3),M=new Float32Array(y*y*3),C=new Float32Array(y*y*3),b=0;for(let N=0;N<y;N++)for(let I=0;I<y;I++,b+=3){let L=x*Be+I,U=m*Be+N,k=U*t.nx+L;S[b]=t.x0+L*re,S[b+1]=t.H[k],S[b+2]=t.z0+U*re;let B=l(L-1,U)-l(L+1,U),G=l(L,U-1)-l(L,U+1),$=1/Math.hypot(B,re*2,G);M[b]=B*$,M[b+1]=re*2*$,M[b+2]=G*$,C[b]=t.LAT[k],C[b+1]=t.DI[k],C[b+2]=t.WI[k]}let g=N=>{let I=new Fe;I.setAttribute("position",v),I.setAttribute("normal",A),I.setAttribute("aR",w),I.setIndex(N),I.computeBoundingSphere();let L=new ce(I,r);return L.receiveShadow=!0,L.matrixAutoUpdate=!1,n.add(L),L},v=new Ue(S,3),A=new Ue(M,3),w=new Ue(C,3);this.tilesM.push({x:t.x0+(x+.5)*Be*re,z:t.z0+(m+.5)*Be*re,hi:g(a),lo:g(c)})}let h=32,f=500,u=Math.ceil((t.nx*re+2*f)/h),d=Math.ceil((t.nz*re+2*f)/h),p=new on(u*h,d*h,u,d);p.rotateX(-Math.PI/2),p.translate(t.x0-f+u*h/2,0,t.z0-f+d*h/2);let _=p.attributes.position;for(let m=0;m<_.count;m++){let x=_.getX(m),y=_.getZ(m),S=t.nat(x,y)-2,M=Math.round((x-t.x0)/re),C=Math.round((y-t.z0)/re);for(let[b,g]of[[0,0],[16,0],[-16,0],[0,16],[0,-16]]){let v=M+b,A=C+g;if(v>=0&&A>=0&&v<t.nx&&A<t.nz){let w=A*t.nx+v;t.DI[w]<58&&(S=Math.min(S,t.H[w]-14))}}_.setY(m,S)}p.computeVertexNormals(),n.add(new ce(p,new $e({color:e.forest})))}lake(){let t=this.th,e=new ke({transparent:!0,uniforms:{n:{value:Ks()},t:this.time,d:{value:Ke(t.water[0])},s:{value:Ke(t.water[1])},a:{value:Ke(t.sky[0])},b:{value:Ke(t.sky[1])},c:{value:Ke(t.sky[2])},fg:{value:Ke(t.fog)},sc:{value:Ke(t.sunC)},sd:{value:this.sd},fr:{value:new Tt(...t.fogD)}},vertexShader:"varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`varying vec3 w;uniform sampler2D n;uniform float t;uniform vec3 d,s,a,b,c,fg,sc,sd;uniform vec2 fr;
    void main(){vec3 v=cameraPosition-w;float l=length(v);v/=l;vec2 p=w.xz;float g1=texture2D(n,p*.021+t*vec2(.006,.004)).g,g2=texture2D(n,p*.034-t*vec2(.005,.008)+.4).g,g3=texture2D(n,p*.11+t*vec2(.02,-.012)).r,g4=texture2D(n,p.yx*.13+t*.015).r;
     float k=.34/(1.+l*.012);vec3 N=normalize(vec3((g1-.5)+(g3-.5)*.6,1./k*.5,(g2-.5)+(g4-.5)*.6));float f=.04+.72*pow(1.-max(dot(N,v),0.),4.);vec3 r=reflect(-v,N);float h=abs(r.y);vec3 sk=mix(mix(c,b,smoothstep(0.,.18,h)),a,smoothstep(.12,.6,h));
     float sp=max(dot(normalize(vec3(r.x,h,r.z)),sd),0.);vec3 q=mix(mix(d,s,smoothstep(.4,.62,g1)*.45),sk,f)+sc*(pow(sp,350.)*5.+pow(sp,24.)*.35);q+=smoothstep(.66,.74,g3*.5+g2*.5)*.12;
     q=mix(q,fg,smoothstep(fr.x*2.,fr.y*1.5,l)*.85);gl_FragColor=vec4(q,mix(.8,1.,smoothstep(8.,60.,l)));}`}),n=new on(2600,2600);n.rotateX(-Math.PI/2);let s=this.water=new ce(n,e);s.position.y=this.t.water,s.frustumCulled=!1,s.renderOrder=2,this.scene.add(s)}place(){let t=this.t,e=this.th,n=Xs(t.o.seed+5),s=this.scene,r=this.q,o=new $e({vertexColors:!0});this.vm=o;let a=new $e({vertexColors:!0});a.userData.lys={stein:1,kant:.7};let c=new $e({vertexColors:!0});c.userData.lys={bark:.4};let l=this.time;c.onBeforeCompile=F=>{F.uniforms.uT=l,F.vertexShader=F.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
float ph=instanceMatrix[3].x*.13+instanceMatrix[3].z*.09;float sw=position.y*position.y*.0011;transformed.x+=sin(uT*1.3+ph)*sw;transformed.z+=cos(uT*1.05+ph*1.7)*sw*.7;
#endif`)};let h=F=>t.water==null||F.y>t.water+.35,f=[],u=(F,X)=>{let R=Dt(Math.round(F),0,t.N-1),O=Math.cos(t.TH[R]),z=Math.sin(t.TH[R]),j=t.X[R]+O*X,ot=t.Z[R]-z*X;return{x:j,z:ot,y:Ge(t,j,ot),th:t.TH[R],w:t.W[R],i:R}},d=(F,X,R)=>Ys(t,t.DI,F,X)>R,p={},_=(F,X)=>p[F]||(p[F]=X()),m=(F,X,R,O=1,z=o)=>{let j=new ce(F,z);return j.position.set(X.x,X.y,X.z),j.rotation.y=R,j.scale.setScalar(O),j.castShadow=j.receiveShadow=!0,s.add(j),j.visible=!1,this.break.push(j),j},x=(F,X,R,O,z,j)=>{let ot={x:X.x,z:X.z,y:X.y,r:R,h:O,soft:!0,keep:z,mesh:F,kind:j};this.obst.add(ot),F.userData.o=ot,F.userData.p0=F.position.clone(),F.userData.r0=F.quaternion.clone()},y=(F,X,R,O)=>this.obst.add({x:F.x,z:F.z,y:F.y,r:X,h:R,kind:O}),S=_("pole",()=>gn([{g:new Re(.035,.035,1.5,5),p:[0,.7,0],c:12106946}])),M=F=>{let X=document.createElement("canvas");X.width=X.height=96;let R=X.getContext("2d");R.fillStyle="#ffcf1a",R.fillRect(0,0,96,96),R.strokeStyle="#14171d",R.lineWidth=17,R.beginPath(),F>0?(R.moveTo(62,16),R.lineTo(32,48),R.lineTo(62,80)):(R.moveTo(34,16),R.lineTo(64,48),R.lineTo(34,80)),R.stroke();let O=new Vi(X);return O.colorSpace=ln,new $e({map:O,emissive:16777215,emissiveMap:O,emissiveIntensity:e.night?.22:.06})},C={1:M(1),[-1]:M(-1)},b=new ae(.8,.8,.04);for(let F of t.notes){if(F.jump){for(let X=0;X<4;X++)this.crowd(u(F.s+4+X*2,(X%2?1:-1)*(t.W[F.s]+7.5+n()*3)),n);continue}if(F.g<=4)for(let X=F.s+(F.e-F.s)*.22;X<F.e-3;X+=F.g<3?8:12){let R=u(X,-F.dir*(t.W[Math.round(X)]+3+n()*.4)),O=m(S,R,R.th+Math.PI),z=new ce(b,C[F.dir]);z.position.y=1.5,z.castShadow=!0,O.add(z),x(O,R,.1,2,.985,"skilt")}if(F.g<=3)for(let X=0;X<3;X++){let R=(F.s+F.e)/2+(X-1)*1.35,O=u(R,F.dir*(t.W[Math.round(R)]+1.1));x(m(_("bale",zg),O,O.th+Math.PI/2+n()*.2),O,.6,1.2,.86,"ball")}if(F.g<=3&&n()<.8){let X=u((F.s+F.e)/2,-F.dir*(t.W[F.s]+11));for(let R=0;R<4+n()*5;R++)this.crowd(u((F.s+F.e)/2+n()*14-7,-F.dir*(t.W[F.s]+9.5+n()*3.5)),n);f.push([X.x,X.z,8])}}let g=F=>gn([{g:new Re(.03,.045,4.4,5),p:[0,2.2,0],c:2764083},{g:new ae(.05,3.1,.72,1,6,2),p:[0,2.75,.38],f:X=>{X.x+=Math.sin(X.y*2)*.07,X.z>.1&&(X.y-=.22)},c:(X,R,O)=>{O.setHex(Math.floor((X.y+9)*1.6)%2?F:16249316)}}]),v=new $e({vertexColors:!0});v.userData.lys={bark:.9},v.onBeforeCompile=F=>{F.uniforms.uT=l,F.vertexShader=F.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.x+=sin(uT*7.+position.z*5.+position.y*1.5)*.16*smoothstep(.05,.7,position.z);`)},t.gates.forEach((F,X)=>{if(X!=t.gates.length-1)for(let R of[-1,1]){let O=u(F,R*(t.W[F]+1.3));x(m(_("flag",()=>g(16734751)),O,O.th+(R>0?Math.PI/2:-Math.PI/2)*-1,1,v),O,.12,3,.985,"flagg")}});let A=(F,X,R)=>{let O=u(F,0),z=O.w+1.5,j=new vn;j.position.set(O.x,0,O.z),j.rotation.y=O.th;let ot=t.Y[O.i]+5.4;for(let st of[-1,1]){let gt=u(F,st*z),D=ot-gt.y+.5,Xt=new ce(new ae(.55,D,.55),new $e({color:1382948}));Xt.position.set(st*z,gt.y+D/2-.3,0),Xt.castShadow=!0,j.add(Xt),y(gt,.42,6,"port");let Pt=new ce(new ae(.6,1.3,.6),new $e({color:R}));Pt.position.set(st*z,gt.y+1,0),j.add(Pt)}let Et=new $e({map:Dr(X,1024,120,R),emissive:16777215,emissiveMap:Dr(X,1024,120,R),emissiveIntensity:(e.night,.5)}),wt=new $e({color:1382948}),Rt=new ce(new ae(z*2+.9,1.25,.5),[wt,wt,wt,wt,Et,Et]);Rt.position.y=ot,Rt.castShadow=!0,j.add(Rt),s.add(j);for(let st=0;st<12;st++)this.crowd(u(F+n()*26-11,(n()<.5?1:-1)*(O.w+7+n()*4)),n);for(let st of[-1,1]){let gt=u(F-12*st,st*(O.w+13));h(gt)&&(m(_("tent"+st,()=>Vg(st>0?16734751:2060240)),gt,gt.th+st*Math.PI/2*-1),y(gt,1.9,2.4,"telt"),f.push([gt.x,gt.z,6]))}};A(t.start+3,"GRUSFEBER  \u2022  START","#ff5a1f"),A(t.finish,"M\xC5L  \u2022  M\xC5L  \u2022  M\xC5L","#1c8f5a");let w=["GRUSFEBER","VAFFEL & KAFFE","BRUNOST RACING","ELGEN DEKK","FULL GASS"];for(let F=0;F<9;F++){let X=t.start+150+F*(t.length-250)/9+n()*60,R=n()<.5?1:-1,O=u(X,R*(t.W[Math.round(X)]+2.6)),z=["#ff5a1f","#12305c","#7a3b12","#1c8f5a","#b01622"][F%5],j=new $e({map:_("ad"+F%5,()=>Dr(w[F%5],512,96,z)),side:je}),ot=m(_("adg",()=>new ae(4.4,.82,.06).translate(0,.62,0)),O,O.th+Math.PI/2+R*.18,1,j);x(ot,O,.5,1,.96,"reklame")}let N=(F,X,R)=>{for(let O=0;O<R;O++){let z=u(F+O*3,X*(t.W[Math.round(F)]+3.2));h(z)&&x(m(_("fence",Bg),z,z.th),z,.3,1.2,.965,"gjerde")}};if(!e.sand)for(let F=0;F<6;F++){let X=t.start+60+(F+n()*.7)*(t.length-60)/6,R=n()<.5?1:-1,O=u(X,R*(21+n()*7));if(!d(O.x,O.z,17)||!h(O))continue;O.y-=.35,m(_("hytte",()=>ou(e.snow)),O,O.th+(R>0?-Math.PI/2:Math.PI/2)+n()*.5);for(let j of[-1.8,1.8])y({x:O.x+Math.cos(O.th)*0+Math.sin(O.th)*j,z:O.z+Math.cos(O.th)*j,y:O.y},2.7,5,"hytte");f.push([O.x,O.z,9]);let z=u(X,R*14);f.push([z.x,z.z,7]),N(X-12,R,8)}if(!e.sand)for(let F=0;F<4;F++){let X=t.start+200+(F+n())*(t.length-300)/4,R=n()<.5?1:-1,O=u(X,R*(11+n()*6));d(O.x,O.z,9)&&h(O)&&(m(_("elg",kg),O,O.th+R*-1.2+n(),1.05),y(O,.8,2.5,"elg"),f.push([O.x,O.z,3]))}if(!e.sand)for(let F=0;F<9;F++){let X=t.start+80+n()*t.length,R=n()<.5?1:-1,O=u(X,R*(9+n()*4));if(d(O.x,O.z,8)&&h(O)){m(_("logs",Gg),O,O.th+n()*.3);for(let z of[-1.7,0,1.7])y({x:O.x+Math.sin(O.th)*z,z:O.z+Math.cos(O.th)*z,y:O.y},.95,1.7,"t\xF8mmer");f.push([O.x,O.z,4])}}let I=96,L=new Map,U=(F,X,R,O,z,j,ot,Et)=>{let wt=Math.floor(X/I)+"|"+Math.floor(O/I),Rt=L.get(wt);Rt||L.set(wt,Rt={x:(Math.floor(X/I)+.5)*I,z:(Math.floor(O/I)+.5)*I,m:{}}),(Rt.m[F]||(Rt.m[F]=[])).push([X,R,O,z,j,ot,Et])},k=ru(e),B=(F,X)=>{let R=an(F/60,X/60,8)*.35+n(),O=0;for(let[z,j]of e.trees)if(O+=j,R<O)return z;return e.trees[e.trees.length-1][0]},G=t.x0+(t.nx-1)*re,$=t.z0+(t.nz-1)*re,Z=(F,X)=>{let R=Math.floor((F-t.x0)/(re*Be)),O=Math.floor((X-t.z0)/(re*Be));return R>=0&&O>=0&&R<t.tx&&O<t.tz&&t.tiles[O*t.tx+R]},K=0;if(e.sand){for(let F=6;F<t.N-4;F+=13)for(let X of[-1,1]){let R=an(F/70,X*5,12)>.12,O=R?21+n()*9:44+n()*48,z=u(F+n()*8,X*O);if(n()<.3||!d(z.x,z.z,R?17:36)||f.some(ot=>(ot[0]-z.x)**2+(ot[1]-z.z)**2<(ot[2]+9)**2))continue;let j=R?.5+n()*.35:.9+n()*1.1;U("klippe"+(n()*3|0),z.x,z.y-1.5,z.z,j,n()*6.28,.85+n()*.3,.75+n()*.6),R&&this.obst.add({x:z.x,z:z.z,y:z.y,r:8.2*j,h:20,kind:"stein"})}for(let F=20;F<t.N-4;F+=5.5){let X=n()<.5?1:-1,R=u(F,X*(t.W[Math.round(F)]+3+n()*n()*26)),O=.35+n()*n()*2.2;!d(R.x,R.z,t.W[R.i]+2.2+O)||f.some(z=>(z[0]-R.x)**2+(z[1]-R.z)**2<z[2]**2)||(U("blokk"+(n()*2|0),R.x,R.y-.1,R.z,O,n()*6.28,.85+n()*.3,.8+n()*.4),O>.5&&this.obst.add({x:R.x,z:R.z,y:R.y,r:O*.95,h:O,kind:"stein"}))}}let ft=e.sand?1e9:4.6;for(let F=t.z0;F<$;F+=ft)for(let X=t.x0;X<G;X+=ft){if(!Z(X,F))continue;let R=n(),O=X+n()*ft,z=F+n()*ft,j=Ys(t,t.DI,O,z),ot=j>46,Et=an(O/34,z/34,4)*.5+.5;if(R>(ot?.19:.3+.6*Et)*r.tr*(e.dens||1))continue;let wt=ot?4:Ys(t,t.WI,O,z);if(j<wt+3.6+(1-Et)*3.4+n()*1.5)continue;let Rt=1;for(let Pt of f)if((Pt[0]-O)**2+(Pt[1]-z)**2<Pt[2]*Pt[2]){Rt=0;break}if(!Rt)continue;let st=B(O,z),gt=n()*k[st].length|0,D=(.8+n()*.42+(n()<.22?.45:0))*(ot?1.15:1.08),Xt=Ge(t,O,z)-.15;h({y:Xt})&&(U(st+gt,O,Xt,z,D,n()*6.28,.82+n()*.34,.9+n()*.3),K++,j<44&&this.obst.add({x:O,z,y:Xt,r:(st=="bjork"?.2:.34)*D,h:9,kind:"tre"}))}this.nTrees=K;let yt=2.1*(r.gr<1?1.35:1);for(let F=t.z0;F<$;F+=yt)for(let X=t.x0;X<G;X+=yt){let R=X+n()*yt,O=F+n()*yt,z=Ys(t,t.DI,R,O);if(z>27)continue;let j=Ys(t,t.WI,R,O);if(z<j+.9||n()>(z<j+10?.85:.4))continue;let ot=Ge(t,R,O)-.03,Et=n();if(h({y:ot}))if(Et<.012&&z>j+4){let wt=.35+n()*.75;U("rock"+(n()<.5?0:1),R,ot,O,wt,n()*6,.9+n()*.2,1),wt>.6&&this.obst.add({x:R,z:O,y:ot,r:wt*.85,h:wt,kind:"stein"})}else Et<.03&&z>j+2.5?U("bush",R,ot,O,.5+n()*.8,n()*6,.85+n()*.3,1):Et<.1&&e.flowers&&an(R/12,O/12,31)>0?U("fl"+(n()*e.flowers.length|0),R,ot,O,.8+n()*.6,n()*6,1,1):(!e.snow||Et<.35)&&U("tuft"+(n()<.5?0:1),R,ot,O,.7+n()*1,n()*6,.85+n()*.3,.8+n()*.6)}let jt=Ug(),H={klippe0:[Lr(1),Lr(1,1)],klippe1:[Lr(4),Lr(4,1)],klippe2:[Lr(8),Lr(8,1)],blokk0:[Ir(3,0,e.sand),Ir(3,0,e.sand)],blokk1:[Ir(9,0,e.sand),Ir(9,0,e.sand)],rock0:[Ir(1,e.snow)],rock1:[Ir(5,e.snow)],bush:[Ng(e)],tuft0:[jt],tuft1:[jt]};for(let F in k)k[F].forEach((X,R)=>H[F+R]=X);(e.flowers||[]).forEach((F,X)=>H["fl"+X]=[Fg()]);let ct=new $e({vertexColors:!0,side:je});ct.userData.lys={bark:.55,kant:0},ct.onBeforeCompile=F=>{F.uniforms.uT=l,F.vertexShader=F.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
transformed.x+=sin(uT*2.4+instanceMatrix[3].x*.6+instanceMatrix[3].z*.4)*position.y*.16;
#endif`),F.fragmentShader=F.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);`)};let mt=new Te,_t=new qe,vt=new W(0,1,0),q=new W,et=new W,Q=new Zt;for(let F of L.values()){let X={x:F.x,z:F.z,hi:[],lo:[],near:[]};for(let R in F.m){let O=F.m[R],z=H[R],j=/^(tuft|fl)/.test(R),ot=/^(rock|bush)/.test(R),Et=new An(z[0],j?ct:/^(rock|klippe|blokk)/.test(R)?a:ot?o:c,O.length),wt=/^tuft/.test(R)?Ke(e.tuft[+R[4]]):/^fl/.test(R)?Ke(e.flowers[+R[2]]):null;if(O.forEach((Rt,st)=>{q.set(Rt[0],Rt[1],Rt[2]),_t.setFromAxisAngle(vt,Rt[4]),et.set(Rt[3],Rt[3]*Rt[6],Rt[3]),Et.setMatrixAt(st,mt.compose(q,_t,et)),Q.setScalar(Rt[5]),wt?Q.multiply(wt):Q.r*=.96+.08*(st*7%5)/5,Et.setColorAt(st,Q)}),Et.computeBoundingSphere(),Et.receiveShadow=!j||r.gr>=1,Et.castShadow=!j,s.add(Et),j?X.near.push(Et):X.hi.push(Et),z[1]){let Rt=new An(z[1],/^(klippe|blokk)/.test(R)?a:c,0);Rt.instanceMatrix=Et.instanceMatrix,Rt.instanceColor=Et.instanceColor,Rt.count=O.length,Rt.boundingSphere=Et.boundingSphere,s.add(Rt),X.lo.push(Rt)}else ot&&X.near.push(X.hi.pop())}this.clusters.push(X)}this.crowdBuild()}crowd(t,e){this.t.water!=null&&t.y<this.t.water+.35||Ys(this.t,this.t.DI,t.x,t.z)<Ys(this.t,this.t.WI,t.x,t.z)+5.5||this.people.push({x:t.x,z:t.z,y:t.y,ph:e()*6,v:e()*6|0,ry:0,s:.92+e()*.16,dx:0,dz:0})}crowdBuild(){let t=[14169386,2386104,15773740,3116891,15262938,8011670],e=[2503242,3815998,5982776],n=[15778974,14263420,9198140],s=[1843248,13115434,15986918,2775706];this.pm=t.map((r,o)=>{let a=this.people.filter(l=>l.v==o),c=new An(Og(r,e[o%3],n[o%3],s[o%4],o%2),this.vm,Math.max(1,a.length));return c.count=a.length,a.forEach((l,h)=>{l.m=c,l.k=h}),c.castShadow=!0,c.frustumCulled=!1,this.scene.add(c),c})}update(t,e,n,s){this.time.value+=t,Hn.uLt.value=this.time.value,s&&(this.hy=s.p[1]),Hn.uHy.value=this.hy||0;let r=this.fogFar||this.th.fogD[1];if(this.skyM.position.set(e,0,n),this.hills.position.set(e,this.water?this.t.water-8:this.camY-14,n),this.water&&this.water.position.set(e,this.t.water,n),this.tick=(this.tick||0)+1,this.tick%6==1){for(let f of this.tilesM){let u=Math.hypot(f.x-e,f.z-n);f.hi.visible=u<150,f.lo.visible=!f.hi.visible&&u<r+60}for(let f of this.clusters){let u=Math.hypot(f.x-e,f.z-n),d=u<125*this.q.lod;for(let p of f.hi)p.visible=d;for(let p of f.lo)p.visible=!d&&u<r+60;for(let p of f.near)p.visible=u<118}for(let f of this.break){let u=Math.hypot(f.position.x-e,f.position.z-n);f.visible=u<230}}for(let f=this.fly.length-1;f>=0;f--){let u=this.fly[f],d=u.o;u.v.y-=14*t,d.position.addScaledVector(u.v,t);let p=Ge(this.t,d.position.x,d.position.z)+.1;d.position.y<p&&(d.position.y=p,u.v.y*=-.35,u.v.x*=.6,u.v.z*=.6,u.w.multiplyScalar(.5)),d.rotateOnWorldAxis(u.w.clone().normalize(),u.w.length()*t),u.t-=t,u.t<0&&this.fly.splice(f,1)}let o=Lb,a=Db,c=Nb,l=Ub,h=Fb;for(let f of this.people){let u=f.x+f.dx,d=f.z+f.dz;if(Math.hypot(u-e,d-n)>190&&f.init)continue;f.init=1;let _=0;if(s){let m=u-s.p[0],x=d-s.p[2],y=Math.hypot(m,x);f.ry=Math.atan2(-m,-x),y<70&&(_=Math.abs(Math.sin(this.time.value*7+f.ph))*.22*Qt(70-y,0,40)),y<5.5&&(f.dx+=m/y*9*t,f.dz+=x/y*9*t)}o.compose(c.set(u,Ge(this.t,u,d)+_,d),a.setFromAxisAngle(h,f.ry),l.setScalar(f.s)),f.m.setMatrixAt(f.k,o),f.m.instanceMatrix.needsUpdate=!0}}hit(t,e){this.fly.push({o:t.mesh,v:new W(e[0]*.75+(Math.random()-.5)*3,3+Math.random()*3+Math.hypot(e[0],e[2])*.12,e[2]*.75+(Math.random()-.5)*3),w:new W(Math.random()*8-4,Math.random()*6-3,Math.random()*8-4),t:4})}restore(){this.fly.length=0;for(let t of this.break){let e=t.userData.o;e&&e.hit&&(e.hit=!1,t.position.copy(t.userData.p0),t.quaternion.copy(t.userData.r0))}for(let t of this.people)t.dx=t.dz=0}light(t,e,n,s,r){let o=this.sun,a=124/this.q.sh*2,c=new W(t+s*34,e,n+r*34);c.x=Math.round(c.x/a)*a,c.y=Math.round(c.y/a)*a,c.z=Math.round(c.z/a)*a,o.target.position.copy(c),o.position.copy(c).addScaledVector(this.sd,170)}dispose(){this.sun.dispose(),this.env?.dispose(),this.scene.traverse(t=>{if(t.geometry&&t.geometry.dispose(),t.isInstancedMesh&&t.dispose(),t.material)for(let e of[].concat(t.material))e.map&&e.map!==pi&&e.map.dispose(),e.dispose()})}},Lb=new Te,Db=new qe,Nb=new W,Ub=new W,Fb=new W(0,1,0);var Ms={rev:{name:"Rev Turbo",info:"Firehjulstrekk \xB7 320 hk",col:11536914,stripe:16052196,num:"7",plate:"GF 1986",badge:"REV TURBO",low:[[-2.06,.36],[-2.11,.56],[-2.04,.9],[-1.96,.955],[-1.36,.985],[.98,.97],[1.92,.8],[2.08,.68],[2.11,.42],[2,.3]],top:[[-1.42,.96],[-.74,1.36],[.22,1.385],[1.02,.95]],wing:1,scoop:1},loppa:{name:"Loppa GTI",info:"Forhjulstrekk \xB7 lett og snill",col:15775240,stripe:1909808,num:"22",plate:"LO 1991",badge:"LOPPA GTI",low:[[-1.86,.36],[-1.92,.56],[-1.9,.93],[-1.84,.98],[-1.3,1],[1,.98],[1.78,.86],[1.93,.72],[1.96,.42],[1.86,.3]],top:[[-1.86,.96],[-1.5,1.42],[.12,1.45],[1.04,.96]],lip:1},elgen:{name:"Elgen 242",info:"Bakhjulstrekk \xB7 brede sladder",col:1331356,stripe:16097564,num:"42",plate:"EL 1979",badge:"ELGEN 242",low:[[-2.2,.38],[-2.26,.58],[-2.2,.9],[-2.13,.97],[-1.3,1],[.92,.99],[2.02,.9],[2.16,.8],[2.2,.42],[2.08,.3]],top:[[-1.36,.97],[-.88,1.4],[.14,1.42],[.8,.97]],box:1,lip:1}},ys=(i,t={})=>new Wi({color:i,roughness:.45,metalness:.05,...t});function cu(i,t,e,n,s,r){let o=document.createElement("canvas");o.width=t,o.height=e;let a=o.getContext("2d");n&&(a.fillStyle=n,a.fillRect(0,0,t,e)),a.fillStyle=s,a.font=r,a.textAlign="center",a.textBaseline="middle",a.fillText(i,t/2,e*.54);let c=new Vi(o);return c.colorSpace=ln,c.anisotropy=4,c}function Wg(i,t){let e=i.attributes.position,n=new Map,s=c=>Math.round(e.getX(c)*200)+","+Math.round(e.getY(c)*200)+","+Math.round(e.getZ(c)*200),r=i.attributes.normal;for(let c=0;c<e.count;c++){let l=n.get(s(c))||[0,0,0];l[0]+=r.getX(c),l[1]+=r.getY(c),l[2]+=r.getZ(c),n.set(s(c),l)}let o=new Float32Array(e.count*3);for(let c=0;c<e.count;c++){let l=n.get(s(c)),h=Math.hypot(...l)||1;o[c*3]=l[0]/h,o[c*3+1]=l[1]/h,o[c*3+2]=l[2]/h}let a=new Fe;return a.setAttribute("position",e),a.setAttribute("normal",new Ue(o,3)),new ce(a,new ke({side:dn,uniforms:{w:{value:t}},vertexShader:"uniform float w;void main(){vec4 p=modelViewMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*normal);p.xyz+=n*w*clamp(-p.z*.16,.6,2.4);gl_Position=projectionMatrix*p;}",fragmentShader:"void main(){gl_FragColor=vec4(.012,.012,.016,1.);}"}))}function lu(i){for(let t of[i.body,...i.wheels.map(e=>e.sp)]){let e=new Map;for(let n of[...t.children]){if(!n.isMesh||n.material.map)continue;let s=n.material.type=="ShaderMaterial",r=s?"o"+n.material.uniforms.w.value:n.material.uuid;e.has(r)||e.set(r,{m:n.material,sh:s,a:[]}),e.get(r).a.push(n)}for(let{m:n,sh:s,a:r}of e.values()){if(r.length<2)continue;let o=[],a=[];for(let h of r){h.updateMatrix();let f=h.geometry.index?h.geometry.toNonIndexed():h.geometry.clone();f.applyMatrix4(h.matrix);for(let u of f.attributes.position.array)o.push(u);for(let u of f.attributes.normal.array)a.push(u);t.remove(h)}let c=new Fe;c.setAttribute("position",new _e(o,3)),c.setAttribute("normal",new _e(a,3));let l=new ce(c,n);l.castShadow=!s,t.add(l)}}}function Nr(i,t,e){let n=e==null?Ms[i]:{...Ms[i],col:e},s=new vn,r=new vn;s.add(r),r.position.y=-Ki;let o=[],a=ys(n.col,{roughness:.3,metalness:.18}),c=ys(1316379,{roughness:.8}),l=ys(2503743,{roughness:.12,metalness:.35}),h=ys(n.stripe,{roughness:.5}),f=ys(13225429,{roughness:.16,metalness:1}),u=.8,d=.045,p=(st,gt=.016)=>{let D=Wg(st,gt);return r.add(D),D},_=(st,gt,D,Xt)=>{let Pt=new ce(st,gt);return D&&Pt.position.set(...D),Xt&&Pt.rotation.set(...Xt),Pt.castShadow=!0,r.add(Pt),Pt},m=new Hi,x=n.low;m.moveTo(...x[0]);for(let st=1;st<x.length;st++)m.lineTo(...x[st]);let y=.43,S=.3,M=Math.asin((S-Ji)/y);for(let st of[ji,-ji]){m.lineTo(st+y*Math.cos(M),S);for(let gt=1;gt<=12;gt++){let D=M+(Math.PI-2*M)*gt/12;m.lineTo(st+y*Math.cos(D),Ji+y*Math.sin(D))}}m.closePath();let C=(st,gt,D)=>{let Xt=new Os(st,{depth:2*gt,bevelEnabled:!0,bevelSize:d,bevelThickness:d,bevelOffset:-d,bevelSegments:2});Xt.translate(0,0,-gt),Xt.rotateY(-Math.PI/2);let Pt=Xt.attributes.position;for(let te=0;te<Pt.count;te++){let Nt=[-Pt.getX(te),Pt.getY(te),Pt.getZ(te)];D(Nt),Pt.setXYZ(te,...Nt)}let $t=[];if(!Xt.index){let te=Pt.array;for(let Nt=0;Nt<Pt.count;Nt+=3)for(let Ht=0;Ht<3;Ht++){let P=te[(Nt+1)*3+Ht];te[(Nt+1)*3+Ht]=te[(Nt+2)*3+Ht],te[(Nt+2)*3+Ht]=P}}return Xt.computeVertexNormals(),Xt},b=x[7][0],g=st=>{let gt=Qt(Math.abs(st[2]),1.55,2.3);st[0]*=1-(n.box?.05:.1)*gt,st[1]>.78&&(st[0]*=1-.06*Qt(st[1],.78,1))},v=C(m,u-d,g);_(v,a),p(v);let A=n.top,w=A[0][1],N=A[2][1],I=st=>1-(n.box?.17:.23)*Dt((st-w)/(N-w),0,1.1),L=u*.955,U=new Hi(A.map(st=>new Tt(...st))),k=C(U,L-d,st=>{st[0]*=I(st[1])});_(k,a),p(k);let B=(st,gt)=>{let D=new Fe;D.setAttribute("position",new _e(st.flat(),3));let Xt=[];for(let $t=1;$t<st.length-1;$t++)Xt.push(0,$t,$t+1);D.setIndex(Xt),D.computeVertexNormals();let Pt=new ce(D,gt);return r.add(Pt),Pt},G=l.clone();G.side=je;let $=(st,gt,D)=>[st[0]+(gt[0]-st[0])*D,st[1]+(gt[1]-st[1])*D],Z=(st,gt,D)=>{let Xt=[-(gt[1]-st[1]),gt[0]-st[0]],Pt=Math.hypot(...Xt),$t=Math.sign(Xt[0])==D?1:-1,xt=[Xt[0]/Pt*$t*.012,Xt[1]/Pt*$t*.012],te=$(st,gt,.17),Nt=$(st,gt,.88),Ht=L*I(te[1])-.09,P=L*I(Nt[1])-.09;B([[Ht,te[1]+xt[1],te[0]+xt[0]],[-Ht,te[1]+xt[1],te[0]+xt[0]],[-P,Nt[1]+xt[1],Nt[0]+xt[0]],[P,Nt[1]+xt[1],Nt[0]+xt[0]]],G)};Z(A[0],A[1],-1),Z(A[3],A[2],1);for(let st of[-1,1]){let gt=w+.09,D=N-.075,Xt=Ht=>A[0][0]+(A[1][0]-A[0][0])*Dt((Ht-A[0][1])/(A[1][1]-A[0][1]),0,1)+.15,Pt=Ht=>A[3][0]+(A[2][0]-A[3][0])*Dt((Ht-A[3][1])/(A[2][1]-A[3][1]),0,1)-.13,$t=Ht=>st*(L*I(Ht)+.006),xt=-.28;B([[$t(gt),gt,Xt(gt)],[$t(gt),gt,xt-.05],[$t(D),D,xt-.05],[$t(D),D,Xt(D)]],G),B([[$t(gt),gt,xt+.05],[$t(gt),gt,Pt(gt)],[$t(D),D,Pt(D)],[$t(D),D,xt+.05]],G);for(let Ht of[ji,-ji]){let P=new Hi;P.absarc(0,0,.5,-.02,Math.PI+.02),P.absarc(0,0,.415,Math.PI+.02,-.02,!0);let T=new Os(P,{depth:.1,bevelEnabled:!0,bevelSize:.012,bevelThickness:.02,bevelSegments:1,curveSegments:10});T.rotateY(-Math.PI/2),T.translate(st>0?u+.06:-u+.04,Ji,Ht),_(T,a),p(T,.012);let tt=_(new Da(.44,14),c,[st*(u-.22),Ji+.02,Ht],[0,st*Math.PI/2,0]);tt.castShadow=!1}let te=new ce(new on(1.7,.11),h);te.position.set(st*(u+.004),.47,0),te.rotation.y=st*Math.PI/2,r.add(te);let Nt=new ce(new on(.42,.42),new Wi({map:cu(n.num,128,128,"#f6f2e8","#15181e",'800 100px "Barlow Condensed",sans-serif'),roughness:.6}));Nt.position.set(st*(u+.006),.735,.05),Nt.rotation.y=st*Math.PI/2,r.add(Nt),_(new ae(.17,.12,.1),a,[st*(u+.06),1.03,.68]),_(new ae(.24,.24,.02),c,[st*.72,.2,-ji-.46])}let K=x[1][0],ft=x[8][0],yt=new ae(1.6,.2,.2),jt=yt.clone().translate(0,.44,K+.03);_(jt,a),p(jt,.014);let H=yt.clone().translate(0,.42,ft-.03);_(H,a),p(H,.014),_(new ae(1.45,.09,.16),c,[0,.3,K+.06]);let ct=x[2][0]-.035,mt=.74,_t=new Wi({color:16722460,emissive:16718344,emissiveIntensity:.55,roughness:.3}),vt=ys(16751148,{emissive:16742928,emissiveIntensity:.2}),q=ys(16117728);_(new ae(1.5,.23,.05),c,[0,mt,ct+.005]);for(let st of[-1,1])_(new ae(.38,.115,.05),_t,[st*.54,mt+.045,ct-.012]),_(new ae(.2,.06,.05),vt,[st*.63,mt-.06,ct-.012]),_(new ae(.16,.06,.05),q,[st*.44,mt-.06,ct-.012]);let et=(st,gt,D,Xt,Pt=Math.PI)=>{let $t=new ce(new on(gt,D),new Wi({map:st,roughness:.6}));return $t.position.set(...Xt),$t.rotation.y=Pt,r.add($t),$t};et(cu(n.badge,256,64,"#14161b","#e8e4da",'600 40px "Barlow Condensed",sans-serif'),.66,.165,[0,mt+.01,ct-.024]),et(cu(n.plate,256,60,"#f4f4f0","#101218",'800 50px "Barlow Condensed",sans-serif'),.52,.125,[0,.46,K-.075]);let Q=new Wi({color:16774876,emissive:16773320,emissiveIntensity:.35});_(new ae(1.42,.17,.05),c,[0,.62,ft-0]);for(let st of[-1,1]){_(new ae(.32,.15,.05),Q,[st*.52,.62,ft+.015]);let gt=_(new Re(.1,.1,.08,12),Q,[st*.2,.6,ft+.07],[Math.PI/2,0,0])}if(_(new Re(.045,.048,.2,10),f,[-.42,.3,K-.06],[Math.PI/2,0,0]),n.wing){let st=new ae(1.42,.035,.26).translate(0,1.17,x[3][0]+.02);_(st,a),p(st,.012);for(let gt of[-1,1]){let D=new ae(.04,.17,.34).translate(gt*.72,1.17,x[3][0]+.02);_(D,h),p(D,.01),_(new ae(.05,.2,.12),c,[gt*.45,1.05,x[3][0]+.05])}}if(n.lip){let st=n.box?1:N-.01,gt=n.box?x[3][0]+.02:A[1][0]-.1,D=new ae(n.box?1.45:1.15,.05,.24).translate(0,st+.02,gt);_(D,c)}if(n.scoop){let st=new ae(.4,.09,.42).translate(0,N+.03,-.02);_(st,a),p(st,.01)}let F=new ce(new on(.5,.5),new Wi({map:cu(n.num,128,128,"#f6f2e8","#15181e",'800 100px "Barlow Condensed",sans-serif'),roughness:.6}));F.position.set(0,N+.008,-.42),F.rotation.set(-Math.PI/2,0,Math.PI),n.scoop&&(F.position.z=-.46),r.add(F);let X=new ce(new on(.34,.86),h),R=x[5],O=x[6];X.position.set(0,(R[1]+O[1])/2+.012,(R[0]+O[0])/2),X.rotation.x=-Math.PI/2+Math.atan2(R[1]-O[1],O[0]-R[0]),r.add(X);let z=[],j=new Re(Ji,Ji,.23,20);j.rotateZ(Math.PI/2);let ot=new Re(.215,.2,.05,14);ot.rotateZ(Math.PI/2);let Et=new ae(.03,.36,.06),wt=ys(1513499,{roughness:.95}),Rt=ys(n.wing?15789282:12172740,{roughness:.22,metalness:.6});for(let st=0;st<4;st++){let gt=new vn,D=new vn;gt.add(D);let Xt=st%2?-1:1,Pt=new ce(j,wt);Pt.castShadow=!0,D.add(Pt);let $t=Wg(j,.01);D.add($t);let xt=new ce(ot,c);xt.position.x=Xt*.1,D.add(xt);for(let te=0;te<4;te++){let Nt=new ce(Et,Rt);Nt.position.x=Xt*.128,Nt.rotation.x=te*Math.PI/4,D.add(Nt)}s.add(gt),z.push({g:gt,sp:D,k:Xt})}if(!t){let st=new on(2.7,5.2).rotateX(-Math.PI/2),gt=new ce(st,new ke({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-10,vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;void main(){vec2 q=abs(u);float a=(1.-smoothstep(.35,1.,q.x))*(1.-smoothstep(.55,1.,q.y));gl_FragColor=vec4(0.,0.,0.,a*.6);}"}));gt.position.y=.09-Ki,gt.renderOrder=2,s.add(gt),s.traverse(D=>{D.isMesh&&au(D.material,D.material===a?{lakk:1,kant:1.1}:{kant:.9})})}return t&&s.traverse(st=>{st.isMesh&&(st.castShadow=!1,st.material=st.material.type=="ShaderMaterial"?new Ln({visible:!1}):new Ln({color:10479871,transparent:!0,opacity:.2,depthWrite:!1}))}),{root:s,body:r,wheels:z,red:_t,hl:Q,exhaust:new W(-.42,.3-Ki,K-.22),pose(st,gt,D,Xt){s.position.set(...st),s.quaternion.set(...gt);for(let Pt=0;Pt<4;Pt++){let $t=z[Pt],xt=D?D[Pt]:null,te=xt?xt.vc:.07;$t.g.position.set($t.k*iu,.05-(.36-te),Pt<2?ji:-ji),$t.g.rotation.y=Pt<2?Xt:0,$t.sp.rotation.x=xt?xt.rot:0}}}}var hu=class{constructor(t,e=520){this.n=e,this.i=0,this.p=[];let n=this.g=new Fe;this.P=new Float32Array(e*3),this.A=new Float32Array(e*4),this.C=new Float32Array(e*3);for(let r=0;r<e;r++)this.p.push({t:0,l:1});n.setAttribute("position",new Ue(this.P,3).setUsage(Tr)),n.setAttribute("a",new Ue(this.A,4).setUsage(Tr)),n.setAttribute("c",new Ue(this.C,3).setUsage(Tr)),this.m=new ke({transparent:!0,depthWrite:!1,uniforms:{h:{value:800},lit:{value:1}},vertexShader:"attribute vec4 a;attribute vec3 c;varying vec4 v;varying vec3 k;uniform float h;void main(){v=a;k=c;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=min(a.x*h/max(-p.z,.5),h*.55);v.y*=smoothstep(1.5,6.,-p.z);}",fragmentShader:"varying vec4 v;varying vec3 k;uniform float lit;void main(){vec2 p=gl_PointCoord-.5;float r=length(p)*2.;if(r>1.)discard;float s=mix(pow(1.-r,1.3),1.-smoothstep(.55,.9,r),v.w);gl_FragColor=vec4(k*(v.z>0.?v.z:lit),v.y*s);}"});let s=this.o=new Ra(n,this.m);s.frustumCulled=!1,s.renderOrder=5,t.add(s)}emit(t,e,n,s,r,o,a,c,l,h,f,u=0,d=0,p=0){let _=this.p[this.i];this.i=(this.i+1)%this.n,Object.assign(_,{x:t,y:e,z:n,vx:s,vy:r,vz:o,s:a,gr:c,t:l,l,al:h,r:f.r,gg:f.g,b:f.b,glow:u,hard:d,g:p})}update(t){for(let e=0;e<this.n;e++){let n=this.p[e];if(n.t>0){n.t-=t,n.vy-=n.g*t;let r=n.g?1:Math.exp(-2.2*t);n.vx*=r,n.vy*=r,n.vz*=r,n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t,n.s+=n.gr*t}let s=Math.max(0,n.t/n.l);this.P[e*3]=n.x||0,this.P[e*3+1]=n.t>0?n.y:-999,this.P[e*3+2]=n.z||0,this.A[e*4]=n.s||0,this.A[e*4+1]=n.t>0?n.al*s*Math.min(1,(1-s)*9+.15):0,this.A[e*4+2]=n.glow||0,this.A[e*4+3]=n.hard||0,this.C[e*3]=n.r||0,this.C[e*3+1]=n.gg||0,this.C[e*3+2]=n.b||0}for(let e of["position","a","c"])this.g.attributes[e].needsUpdate=!0}},uu=class{constructor(t,e,n=1400){this.n=n,this.i=0,this.last=[null,null,null,null];let s=this.g=new Fe;this.P=new Float32Array(n*12),this.A=new Float32Array(n*4);let r=new Uint32Array(n*6);for(let c=0;c<n;c++)r.set([c*4,c*4+1,c*4+2,c*4+1,c*4+3,c*4+2],c*6);s.setAttribute("position",new Ue(this.P,3).setUsage(Tr)),s.setAttribute("a",new Ue(this.A,1).setUsage(Tr)),s.setIndex(new Ue(r,1));let o=new ke({transparent:!0,depthWrite:!1,side:je,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6,uniforms:{c:{value:new Zt(e).multiplyScalar(.42)}},vertexShader:"attribute float a;varying float v;varying float z;void main(){v=a;vec4 p=modelViewMatrix*vec4(position,1.);z=-p.z;gl_Position=projectionMatrix*p;}",fragmentShader:"varying float v;varying float z;uniform vec3 c;void main(){gl_FragColor=vec4(c,v*(1.-smoothstep(50.,110.,z)));}"}),a=new ce(s,o);a.frustumCulled=!1,a.renderOrder=1,t.add(a)}add(t,e,n,s,r){let o=this.last[t];if(r<=0){this.last[t]=null;return}if(!o){this.last[t]={x:e,y:n,z:s,a:r,l:null};return}let a=e-o.x,c=s-o.z,l=Math.hypot(a,c);if(l<.35)return;if(l>4){this.last[t]={x:e,y:n,z:s,a:r,l:null};return}let h=-c/l*.1,f=a/l*.1,u=this.i;this.i=(u+1)%this.n;let d=o.l||[o.x-h,o.y,o.z-f,o.x+h,o.y,o.z+f],p=[e-h,n,s-f,e+h,n,s+f];this.P.set([...d,...p],u*12),this.A.set([o.a,o.a,r,r],u*4),this.last[t]={x:e,y:n,z:s,a:r,l:p};let _=this.g.attributes.position,m=this.g.attributes.a;_.addUpdateRange(u*12,12),m.addUpdateRange(u*4,4),_.needsUpdate=m.needsUpdate=!0}clear(){for(let t of["position","a"])this.g.attributes[t].clearUpdateRanges();this.P.fill(0),this.A.fill(0),this.last=[null,null,null,null],this.g.attributes.position.needsUpdate=this.g.attributes.a.needsUpdate=!0}},fu=class{constructor(t){this.r=t;let e={type:Yn,samples:4};this.a=new Mn(4,4,e);let n={type:Yn,depthBuffer:!1};this.b=new Mn(4,4,n),this.c=new Mn(4,4,n),this.d=new Mn(4,4,n),this.sol=new W(.5,.5,0),this.cam=new vr(-1,1,1,-1,0,1),this.sc=new Ls,this.q=new ce(new on(2,2)),this.q.frustumCulled=!1,this.sc.add(this.q);let s="varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}";this.br=new ke({depthTest:!1,uniforms:{t:{value:null},p:{value:new Tt},th:{value:1}},vertexShader:s,fragmentShader:"varying vec2 u;uniform sampler2D t;uniform vec2 p;uniform float th;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i<2?-1.:1.,(i==0||i==2)?-1.:1.);vec3 s=min(texture2D(t,u+o*p).rgb,vec3(12.));float l=max(s.r,max(s.g,s.b));c+=s*smoothstep(th,th+1.4,l);}gl_FragColor=vec4(c*.25,1.);}"}),this.bl=new ke({depthTest:!1,uniforms:{t:{value:null},d:{value:new Tt}},vertexShader:s,fragmentShader:"varying vec2 u;uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,u).rgb*.2;for(int i=1;i<5;i++){float f=float(i);float w=.4*exp(-f*f*.16)*.62;c+=(texture2D(t,u+d*f*1.5).rgb+texture2D(t,u-d*f*1.5).rgb)*w;}gl_FragColor=vec4(c,1.);}"}),this.ry=new ke({depthTest:!1,uniforms:{t:{value:null},s:{value:this.sol}},vertexShader:s,fragmentShader:"varying vec2 u;uniform sampler2D t;uniform vec3 s;void main(){vec2 d=(s.xy-u)/14.;float j=fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.23)))*43758.5),w=1.;vec2 p=u+d*j;vec3 c=vec3(0.);for(int i=0;i<12;i++){c+=min(texture2D(t,p).rgb,vec3(3.))*w;w*=.9;p+=d;}gl_FragColor=vec4(c/7.*s.z,1.);}"}),this.f=new ke({depthTest:!1,uniforms:{t:{value:null},b:{value:null},y:{value:null},yk:{value:0},ex:{value:1},sa:{value:1},bl:{value:0},c:{value:new Tt(.5,.45)},as:{value:1},fade:{value:0}},vertexShader:s,fragmentShader:`varying vec2 u;uniform sampler2D t,b,y;uniform float yk,ex,sa,bl,as,fade;uniform vec2 c;
     vec3 tm(vec3 x){// ACES filmkurve (Hill)
      x=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*x;x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.432951)+.238081);return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*x,0.,1.);}
     void main(){vec2 d=u-c;vec2 q=d*vec2(as,1.);float r=length(q);float m=smoothstep(.2,.95,r)*bl;vec3 k=vec3(0.);float j=fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.23)))*43758.5);if(m<.0015)k=texture2D(t,u).rgb;else{for(int i=0;i<6;i++){float f=(float(i)+j)/6.;k+=texture2D(t,u-d*m*f).rgb;}k/=6.;}k+=texture2D(b,u).rgb*.6;if(yk>.01)k+=texture2D(y,u).rgb*yk;
     k=tm(k*ex);float l=dot(k,vec3(.3,.59,.11));k=mix(vec3(l),k,sa);k*=1.-.22*smoothstep(.45,1.15,length(d*vec2(1.15,1.15))*1.35);k=mix(1.055*pow(max(k,0.),vec3(1./2.4))-.055,k*12.92,step(k,vec3(.0031308)));k*=1.-fade;gl_FragColor=vec4(k+(j-.5)/255.,1.);}`})}size(t,e){this.a.setSize(t,e),this.b.setSize(t>>2,e>>2),this.c.setSize(t>>2,e>>2),this.d.setSize(t>>2,e>>2),this.w=t,this.h=e}pass(t,e){this.q.material=t,this.r.setRenderTarget(e),this.r.render(this.sc,this.cam)}render(t,e){let n=this.r;n.setRenderTarget(this.a),n.render(t,e),this.br.uniforms.t.value=this.a.texture,this.br.uniforms.p.value.set(1/this.w,1/this.h),this.pass(this.br,this.b),(this.f.uniforms.yk.value=this.sol.z>.01?1:0)&&(this.ry.uniforms.t.value=this.b.texture,this.pass(this.ry,this.d),this.f.uniforms.y.value=this.d.texture);let r=this.bl.uniforms;r.t.value=this.b.texture,r.d.value.set(4/this.w,0),this.pass(this.bl,this.c),r.t.value=this.c.texture,r.d.value.set(0,4/this.h),this.pass(this.bl,this.b),this.f.uniforms.t.value=this.a.texture,this.f.uniforms.b.value=this.b.texture,this.f.uniforms.as.value=Math.min(1.4,this.w/this.h),this.pass(this.f,null)}};var du=class{constructor(){this.on=!0,this.voice=!0}start(){if(this.x){this.x.state!="running"&&this.x.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}let e=this.x=new t;e.resume(),this.master=e.createGain();let n=e.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=5;let s=e.createBiquadFilter();s.type="highpass",s.frequency.value=38,this.master.connect(s),s.connect(n),n.connect(e.destination),this.master.gain.value=this.on?.8:0;let r=e.sampleRate,o=()=>Math.random()*2-1;this.noise=e.createBuffer(1,r*2,r);{let u=this.noise.getChannelData(0);for(let d=0;d<u.length;d++)u[d]=o()}let a=(u,d)=>{let m=Math.round(r/60*16),x=e.createBuffer(1,m,r),y=x.getChannelData(0);for(let M=0;M<16;M++){let C=1+[0,.16,-.1,.08][M%4]+Math.sin(M*d)*.06,b=Math.round(M*r/60+[0,5e-4,-3e-4,4e-4][M%4]*r);for(let g=0;g<r*.075;g++){let v=g/r,A=((b+g)%m+m)%m,w=Math.exp(-v*62)*Math.sin(6.283*92*v)*1.1+Math.exp(-v*85)*Math.sin(6.283*(188+u*26)*v)*.75+Math.exp(-v*130)*Math.sin(6.283*410*v)*.4*u+Math.exp(-v*210)*Math.sin(6.283*930*v)*.26*u+Math.exp(-v*170)*o()*.2*u;y[A]+=w*C}}let S=0;for(let M of y)S=Math.max(S,Math.abs(M));for(let M=0;M<m;M++)y[M]=Math.tanh(y[M]/S*(1.2+u*1.4));return x},c=(u,d,p)=>{let _=e.createBufferSource();_.buffer=u,_.loop=!0;let m=e.createGain();return m.gain.value=d,_.connect(p||m),p&&p.connect(m),m.connect(this.master),_.start(),{s:_,v:m,node:p}},l=(u,d,p=1)=>{let _=e.createBiquadFilter();return _.type=u,_.frequency.value=d,_.Q.value=p,_};this.eOn=c(a(1,1.7),0,l("lowpass",2400,.6)),this.eOff=c(a(.25,2.9),0,l("lowpass",900,.6)),this.grus=c(this.noise,0,l("bandpass",900,.55)),this.vind=c(this.noise,0,l("lowpass",420,.4)),this.skr=c(this.noise,0,l("bandpass",2300,.8));let h=e.createOscillator();h.type="sine";let f=e.createGain();f.gain.value=0,h.connect(f),f.connect(this.master),h.start(),this.tur={o:h,g:f},this.boost=0}set(t){this.on=t,this.x&&this.master.gain.setTargetAtTime(t?.8:0,this.x.currentTime,.05)}frame(t,e,n,s){let r=this.x;if(!r)return;let o=r.currentTime,a=(m,x,y=.04)=>m.setTargetAtTime(x,o,y),c=s?0:1,l=t.rpm,h=l/60*2/60;a(this.eOn.s.playbackRate,h,.02),a(this.eOff.s.playbackRate,h,.02);let f=(l-1e3)/6500;a(this.eOn.v.gain,c*(e>.1?.2+.2*f:.05)),a(this.eOff.v.gain,c*(e>.1?.1:.2+.08*f)),a(this.eOn.node.frequency,900+f*3600+e*900),a(this.eOff.node.frequency,420+f*1100);let u=t.speed,d=t.wh.some(m=>m.on),p=Math.max(...t.wh.map(m=>m.slip)),_=Math.max(...t.wh.map(m=>m.sf||0));a(this.grus.v.gain,c*(d?Dt(u/38,0,1)*.2:0)),a(this.grus.node.frequency,480+u*24-_*260),a(this.skr.v.gain,c*(d?p*Dt(u/14,0,1)*.13:0)),a(this.vind.v.gain,c*Dt(u/52,0,1)**2*.2),this.boost=bn(this.boost,e*Dt(f*1.6-.2,0,1),e>.1?2.4:9,n),a(this.tur.g.gain,c*this.boost*.016),a(this.tur.o.frequency,2600+this.boost*5200)}burst(t,e,n,s,r,o=0,a=0){let c=this.x;if(!c)return;let l=c.createBufferSource();l.buffer=this.noise;let h=c.createBiquadFilter();h.type=t,h.frequency.setValueAtTime(e,c.currentTime),o&&h.frequency.exponentialRampToValueAtTime(o,c.currentTime+r),h.Q.value=n;let f=c.createGain();f.gain.setValueAtTime(s,c.currentTime),f.gain.exponentialRampToValueAtTime(.001,c.currentTime+r),l.connect(h),h.connect(f),f.connect(this.master),l.start(0,Math.random()*1.4),l.stop(c.currentTime+r)}tone(t,e,n=.15,s="triangle",r){let o=this.x;if(!o)return;let a=o.createOscillator(),c=o.createGain();a.type=s,a.frequency.setValueAtTime(t,o.currentTime),r&&a.frequency.exponentialRampToValueAtTime(r,o.currentTime+e),c.gain.setValueAtTime(n,o.currentTime),c.gain.exponentialRampToValueAtTime(.001,o.currentTime+e),a.connect(c),c.connect(this.master),a.start(),a.stop(o.currentTime+e)}back(){this.burst("lowpass",1500,1,.75,.13,220),this.tone(140,.1,.4,"square",45),Math.random()<.5&&setTimeout(()=>this.burst("lowpass",1900,1,.5,.09,300),70+Math.random()*60)}blow(){this.boost>.35&&this.burst("bandpass",3800,1.4,.2*this.boost,.26,1300)}thud(t){this.burst("lowpass",320,.7,.7*t+.12,.2,70),this.tone(75,.18,.45*t,"sine",34)}crash(t){this.thud(t),this.burst("bandpass",1700,.6,.5*t,.3,400),this.burst("highpass",3500,.6,.25*t,.18)}beep(t){this.tone(t?1040:520,t?.55:.2,.22,"square")}gate(t){this.tone(880,.12,.13),setTimeout(()=>this.tone(t?1320:660,.22,.13),90)}say(t){if(!this.voice||!this.on||!window.speechSynthesis)return;let e=speechSynthesis;if(this.v===void 0||!this.v){let s=e.getVoices();this.v=s.find(r=>/^(nb|no|nn)/i.test(r.lang))||null}if(!this.v)return;let n=new SpeechSynthesisUtterance(t);n.voice=this.v,n.lang=this.v.lang,n.rate=1.28,n.volume=1,e.pending&&e.cancel(),e.speak(n)}};var Fo=i=>new Zt().setHex(i),pu=class extends Uo{terrain(){let t=this.t,e=this.scene,n=this.th;this.tilesM=[],this.TL=[];let s=this.tm=new $e({vertexColors:!0});s.onBeforeCompile=u=>{u.uniforms.nT={value:Ks()},u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=position;`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;uniform sampler2D nT;`).replace("#include <color_fragment>",`#include <color_fragment>
vec2 P=vW.xz;diffuseColor.rgb*=.72+.36*texture2D(nT,P*.031).g+.3*texture2D(nT,P*.21).r-.05;`)};let r=[Fo(n.grass[0]),Fo(n.grass[1])],o=Fo(6710895),a=Fo(7629426),c=Fo(10720388),l=new Zt;this.mk=(u,d,p)=>{let _=Be/p+1,m=new Float32Array(_*_*3),x=new Float32Array(_*_*3),y=new Float32Array(_*_*3),S=0;for(let g=0;g<_;g++)for(let v=0;v<_;v++,S+=3){let A=u*Be+v*p,w=d*Be+g*p,N=w*t.nx+A,I=t.x0+A*re,L=t.z0+w*re,U=(Z,K)=>t.H[Dt(w+K,0,t.nz-1)*t.nx+Dt(A+Z,0,t.nx-1)];m[S]=I,m[S+1]=t.H[N]-(p>1?.25:0),m[S+2]=L;let k=U(-1,0)-U(1,0),B=U(0,-1)-U(0,1),G=1/Math.hypot(k,re*2,B);x[S]=k*G,x[S+1]=re*2*G,x[S+2]=B*G;let $=t.parks.some(Z=>Math.abs(I-Z[0])<Z[2]-1&&Math.abs(L-Z[1])<Z[2]-1);(t.TY[N]==3||uc(I,L))&&!$?l.copy(o):(l.copy(r[0]).lerp(r[1],Qt(an(I/60,L/60,12),-.4,.4)),l.lerp(a,Qt(re*2*G,.9,.76)),l.lerp(c,Qt(t.H[N]-t.water,1.6,.5))),y[S]=l.r,y[S+1]=l.g,y[S+2]=l.b}let M=new Fe;M.setAttribute("position",new Ue(m,3)),M.setAttribute("normal",new Ue(x,3)),M.setAttribute("color",new Ue(y,3));let C=(this.ix||={})[p];if(!C){let g=[];for(let v=0;v<_-1;v++)for(let A=0;A<_-1;A++){let w=v*_+A;g.push(w,w+_,w+1,w+1,w+_,w+_+1)}C=this.ix[p]=new Ue(new Uint16Array(g),1)}M.setIndex(C),M.computeBoundingSphere();let b=new ce(M,s);return b.receiveShadow=!0,b.matrixAutoUpdate=!1,e.add(b),b};for(let u=0;u<t.tz;u++)for(let d=0;d<t.tx;d++)this.TL.push({a:d,b:u,x:t.x0+(d+.5)*Be*re,z:t.z0+(u+.5)*Be*re,hi:null,lo:null});let h=new on(6400,6400,64,64);h.rotateX(-Math.PI/2);let f=h.attributes.position;for(let u=0;u<f.count;u++){let d=f.getX(u),p=f.getZ(u);f.setY(u,Math.max(Math.abs(d),Math.abs(p))<t.half+60?-30:t.nat(d,p)-3)}h.computeVertexNormals(),e.add(new ce(h,new $e({color:n.forest}))),this.roads()}roads(){let t=this.t,e=this.scene,n=24,s=new Map;t.roads.forEach((o,a)=>o.p.forEach(c=>{let l=Math.floor(c[0]/n)*4096+Math.floor(c[1]/n);(s.get(l)||s.set(l,[]).get(l)).push([c[0],c[1],o.w,a])})),this.other=(o,a,c)=>{let l=99,h=Math.floor(o/n),f=Math.floor(a/n);for(let u=h-1;u<=h+1;u++)for(let d=f-1;d<=f+1;d++)for(let p of s.get(u*4096+d)||[])p[3]!=c&&(l=Math.min(l,Math.hypot(p[0]-o,p[1]-a)-p[2]));return l};let r=new $e({color:16777215,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4});r.onBeforeCompile=o=>{Object.assign(o.uniforms,{nT:{value:Ks()},sk:{value:Fo(this.th.sky[1])}}),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aR;attribute float aT;varying vec4 vR;varying float vT;varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vR=aR;vT=aT;vW=position;transformed.y+=min(distance(position,cameraPosition)*.0035,1.6);`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vR;varying float vT;varying vec3 vW;uniform sampler2D nT;uniform vec3 sk;float ln(float d,float w){float a=fwidth(d);return 1.-smoothstep(w,w+a+.01,abs(d));}`).replace("#include <color_fragment>",`
       vec2 P=vW.xz;float n=texture2D(nT,P*.05).g,f=texture2D(nT,P*.6).b;float la=vR.x,w=vR.z,mk=smoothstep(.45,.9,vR.w);
       vec3 as=vec3(.052,.054,.064)*(.75+.5*n+.25*f);float tr=exp(-pow((abs(abs(la)-w*.5)-.8)/.35,2.));as*=1.-.18*tr;
       float hw=step(8.7,w),dash=step(fract(vR.y/9.),.45);float m=ln(abs(la)-w+.45,.07);m=max(m,hw*ln(abs(la)-w*.5,.07)*dash);vec3 mc=vec3(.62);float cy=mix(ln(la,.07)*dash,ln(abs(la)-.16,.06),hw);
       as=mix(as,mc,m*mk*.85);as=mix(as,mix(mc,vec3(.75,.5,.08),hw),cy*mk*.85);
       vec3 gr=mix(vec3(.36,.24,.16),vec3(.27,.18,.12),n)*(.8+.4*f);gr*=1.-.35*tr;diffuseColor.rgb=mix(as,gr,vT);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
       {vec3 V=normalize(vViewPosition);float fr=pow(1.-clamp(dot(normalize(vNormal),V),0.,1.),4.);float pu=smoothstep(.42,.66,texture2D(nT,P*.018).r*.6+n*.4);totalEmissiveRadiance+=sk*fr*(.1+.4*pu)*(1.-vT);}`)},this.chunks=[],t.roads.forEach((o,a)=>{let c=o.p.length,l=o.closed;for(let h=0;h<c-1+(l?1:0);h+=50){let f=[],u=[],d=[],p=[],_=[],m=[0,1,0],x=0;for(let g=h;g<=Math.min(h+50,l?c:c-1);g++,x++){let v=B=>o.p[l?(B+c)%c:Dt(B,0,c-1)],A=v(g),w=v(g-1),N=v(g+1),I=Math.hypot(N[0]-w[0],N[1]-w[1])||1,L=(N[0]-w[0])/I,U=(N[1]-w[1])/I,k=Dt(this.other(A[0],A[1],a)/3.5,0,1);for(let B=0;B<5;B++){let G=(B-2)/2*o.w,$=A[0]+U*G,Z=A[1]-L*G;if(qs(t,$,Z,m),f.push($,Ge(t,$,Z)+(o.ty==2?.03:.055),Z),p.push(...m),u.push(G,g*3,o.w,k),d.push(o.ty==2?1:0),x&&B){let K=x*5+B;_.push(K-6,K-1,K-5,K-5,K-1,K)}}}if(x<2)continue;let y=new Fe;y.setAttribute("position",new _e(f,3)),y.setAttribute("normal",new _e(p,3)),y.setAttribute("aR",new _e(u,4)),y.setAttribute("aT",new _e(d,1));let S=(g,v)=>[f[_[v]*3]-f[_[g]*3],f[_[v]*3+2]-f[_[g]*3+2]],M=S(0,1),C=S(0,2);if(M[1]*C[0]-M[0]*C[1]<0)for(let g=0;g<_.length;g+=3){let v=_[g+1];_[g+1]=_[g+2],_[g+2]=v}y.setIndex(_),y.computeBoundingSphere();let b=new ce(y,r);b.receiveShadow=!0,b.matrixAutoUpdate=!1,e.add(b),this.chunks.push(b)}})}place(){let t=this.t,e=this.th,n=this.scene,s=Xs(9),r=this.q,o=this.vm=new $e({vertexColors:!0}),a=new Te,c=new qe,l=new W(0,1,0),h=new W,f=new W,u=t.boxes.filter(H=>H.k!=4),d=new ae(1,1,1).translate(0,.5,0),p=new Float32Array(u.length*4),_=new Float32Array(u.length),m=new $e({color:16777215});m.onBeforeCompile=H=>{H.vertexShader=H.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aS;attribute float aH;varying vec3 vP;varying vec3 vO;varying vec4 vS;varying float vH;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vP=position*aS.xyz;vO=normal;vS=aS;vH=aH;`),H.fragmentShader=H.fragmentShader.replace("#include <common>",`#include <common>
       varying vec3 vP;varying vec3 vO;varying vec4 vS;varying float vH;vec3 bE;float h1(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453);}vec3 pal(float s){return s<.2?vec3(1.,.16,.45):s<.4?vec3(.1,.75,1.):s<.6?vec3(1.,.55,.1):s<.8?vec3(.55,.25,1.):vec3(.2,1.,.6);}`).replace("#include <color_fragment>",`
       bE=vec3(0.);float kd=floor(vS.w),sd=fract(vS.w)*1.02;float u=abs(vO.x)>.5?vP.z:vP.x,v=vP.y;float side=step(abs(vO.y),.5);vec3 c;
       if(kd>2.5){c=sd<.25?vec3(.5,.09,.05):sd<.5?vec3(.05,.2,.42):sd<.75?vec3(.5,.28,.04):vec3(.07,.32,.24);c*=.8+.2*smoothstep(-.3,.3,sin(u*14.));}
       else if(kd>1.5){c=mix(vec3(.2,.21,.24),vec3(.27,.2,.18),step(.5,sd))*(.85+.15*sin(u*9.));vec2 w=vec2(u/5.,(v-3.5)/2.);vec2 g=fract(w);float in_=step(.12,g.x)*step(g.x,.88)*step(.25,g.y)*step(g.y,.8)*step(3.5,v)*step(v,5.5)*side;bE+=in_*vec3(1.,.72,.36)*step(.45,h1(vec3(floor(w),sd*91.)))*.9;c*=1.-.6*in_;}
       else{vec2 sz=kd<.5?vec2(2.4,3.5):vec2(3.,3.2);vec2 w=vec2(u,v-4.4)/sz,g=fract(w),id=floor(w);float fw=clamp(fwidth(w.x)*1.6,0.,1.);
        float in_=(kd<.5?step(.08,g.x)*step(g.x,.92)*step(.16,g.y)*step(g.y,.9):step(.24,g.x)*step(g.x,.76)*step(.22,g.y)*step(g.y,.8))*step(4.4,v)*step(v,vH-1.2)*side;in_=mix(in_,.55*step(4.4,v)*side,fw);
        c=kd<.5?mix(vec3(.05,.065,.1),vec3(.1,.08,.12),sd):mix(vec3(.24,.13,.1),vec3(.22,.2,.19),step(.5,sd));float r=h1(vec3(id,sd*57.+floor(vO.x*2.+vO.z*3.))),fl=h1(vec3(id.y,sd*31.,2.));float lit=step(kd<.5?.66:.6,r*.72+fl*.36);lit=mix(lit,.3,fw);
        vec3 wc=mix(vec3(1.,.68,.32),vec3(.55,.78,1.),step(.62,fract(r*7.3+sd)));c=mix(c,vec3(.03,.045,.075),in_);bE+=in_*lit*wc*(.35+.75*fract(r*13.7));
        float shop=side*step(.5,v)*step(v,3.4)*step(.06,fract(u/6.));float si=floor(u/6.),sf=fract(u/6.);vec3 sc=mix(vec3(1.,.66,.34),pal(fract(sd*3.+si*.37)),.6);bE+=shop*sc*step(.3,h1(vec3(si,sd,5.)))*(.12+.5*smoothstep(.6,3.3,v))*(1.-.6*step(v,.7+1.3*h1(vec3(floor(sf*9.),si,sd))))*(1.-.7*step(abs(sf-.5),.012));bE+=side*step(3.5,v)*step(v,3.85)*pal(fract(sd*5.))*1.4;
        if(kd<.5&&sd>.35)bE+=side*step(vH-.9,v)*pal(fract(sd*9.))*2.4;}
       if(side<.5)c=vec3(.09,.09,.105);diffuseColor.rgb=c;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=bE;`)};let x=new An(d,m,u.length);u.forEach((H,ct)=>{x.setMatrixAt(ct,a.compose(h.set(H.x,H.y,H.z),c.identity(),f.set(H.hx*2,H.h,H.hz*2))),p.set([H.hx*2,H.h,H.hz*2,H.k+H.c*.97],ct*4),_[ct]=H.h}),d.setAttribute("aS",new Ns(p,4)),d.setAttribute("aH",new Ns(_,1)),x.castShadow=x.receiveShadow=!0,x.frustumCulled=!1,n.add(x);let y=t.boxes.filter(H=>H.k==4),S=new An(ou(0),o,y.length);y.forEach((H,ct)=>S.setMatrixAt(ct,a.compose(h.set(H.x,H.y+.35,H.z),c.setFromAxisAngle(l,ct%2*Math.PI),f.set(1.35,1.1,1.5)))),S.castShadow=!0,S.receiveShadow=!0,S.frustumCulled=!1,n.add(S);let M=this.lamps=[];t.roads.forEach((H,ct)=>{if(!H.lamp)return;let mt=Math.round(H.lamp/3);for(let _t=Math.round(mt/2),vt=0;_t<H.p.length-1;_t+=mt,vt++){let q=H.p[_t],et=H.p[Math.max(0,_t-1)],Q=H.p[_t+1],F=Math.hypot(Q[0]-et[0],Q[1]-et[1])||1,X=(Q[0]-et[0])/F,R=(Q[1]-et[1])/F;for(let O of H.w>8.5?[-1,1]:[vt%2?-1:1]){let z=O*(H.w+1.1),j=q[0]+R*z,ot=q[1]-X*z;this.other(j,ot,ct)<1.2||t.inside(j,ot,8,.3)||M.push({x:j,z:ot,y:Ge(t,j,ot),ry:Math.atan2(-R*O,X*O)})}}});let C=this.lampG=gn([{g:new Re(.06,.1,7,6),p:[0,3.5,0],c:3948616},{g:new ae(.1,.1,2.2),p:[0,7,.95],c:3948616}]),b=new ae(.3,.09,.8).translate(0,6.93,1.7),g=new on(19,19).rotateX(-Math.PI/2).translate(0,.16,3.2),v=new ke({transparent:!0,depthWrite:!1,blending:ps,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-12,vertexShader:"varying vec2 u;varying float z;void main(){u=uv-.5;vec4 p=modelViewMatrix*instanceMatrix*vec4(position,1.);z=-p.z;p.xyz*=.997;gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec2 u;varying float z;void main(){float r=length(u)*2.;gl_FragColor=vec4(vec3(1.,.62,.3)*pow(max(1.-r,0.),1.7)*.34*(1.-smoothstep(120.,330.,z)),1.);}"});this.LM=[new An(C,o,M.length),new An(b,new Ln({color:new Zt(3.4,2.3,1.2)}),M.length),new An(g,v,M.length)],this.lampSet=(H,ct)=>{let mt=M[H];a.compose(h.set(mt.x,mt.y,mt.z),c.setFromAxisAngle(l,mt.ry),f.setScalar(ct?1:0));for(let _t of this.LM)_t.setMatrixAt(H,a),_t.instanceMatrix.needsUpdate=!0},M.forEach((H,ct)=>{this.lampSet(ct,!0),H.o={x:H.x,z:H.z,y:H.y,r:.12,h:7,soft:!0,keep:.95,kind:"lampe",li:ct},this.obst.add(H.o)}),this.LM[0].castShadow=!1,this.LM[2].renderOrder=3;for(let H of this.LM)H.frustumCulled=!1,n.add(H);let A=["GRUSFEBER","VAFFEL & KAFFE","BRUNOST RACING","ELGEN DEKK","FULL GASS","NATT\xC5PENT"],w=["#ff2d6f","#0a6cff","#7a2cff","#0fa36b","#ff5a1f","#c81e3a"],N=A.map((H,ct)=>{let mt=Dr(H,512,96,w[ct]);return new Ln({map:mt,color:new Zt(.85,.85,.85)})}),I=new on(1,1);t.boxes.filter(H=>H.k<2&&H.h>12&&H.hx>10&&H.hz>10).forEach((H,ct)=>{if(ct%2)return;let mt=ct%4==0,_t=(mt?H.x:H.z)>0?-1:1,vt=new ce(I,N[(ct>>1)%6]),q=Math.min(17,(mt?H.hz:H.hx)*1.5);vt.scale.set(q,q*.19,1),vt.position.set(mt?H.x+_t*(H.hx+.15):H.x,H.y+7.4,mt?H.z:H.z+_t*(H.hz+.15)),vt.rotation.y=mt?_t*Math.PI/2:_t>0?0:Math.PI,n.add(vt)});let L=document.createElement("canvas");L.width=64,L.height=128;let U=L.getContext("2d");U.fillStyle="#14171d",U.fillRect(0,0,64,128),U.strokeStyle="#ffb300",U.lineWidth=13;for(let H=-1;H<4;H++)U.beginPath(),U.moveTo(0,H*42+40),U.lineTo(32,H*42+12),U.lineTo(64,H*42+40),U.stroke();let k=new Vi(L);k.colorSpace=ln;let B=new $e({map:k,emissive:16777215,emissiveMap:k,emissiveIntensity:.55,side:je,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8});for(let[H,ct,mt,_t,,vt]of t.ramps){let q=new on(1,1,6,14),et=q.attributes.position;for(let F=0;F<et.count;F++){let X=et.getX(F)*2*(vt-.6),R=(et.getY(F)-.5)*_t+.2,O=H+Math.sin(mt)*R+Math.cos(mt)*X,z=ct+Math.cos(mt)*R-Math.sin(mt)*X;et.setXYZ(F,O,Ge(t,O,z)+.1,z)}q.computeVertexNormals();let Q=new ce(q,B);Q.receiveShadow=!0,n.add(Q)}let G=128,$=new Map,Z=ru(e),K=(H,ct,mt,_t,vt,q,et,Q)=>{let F=Math.floor(ct/G)+"|"+Math.floor(_t/G),X=$.get(F);X||$.set(F,X={x:(Math.floor(ct/G)+.5)*G,z:(Math.floor(_t/G)+.5)*G,m:{}}),(X.m[H]||=[]).push([ct,mt,_t,vt,q,et,Q])},ft=(H,ct)=>{let mt=Ge(t,H,ct);if(mt<t.water+1.2)return;let _t=s(),vt=e.trees[0][0];for(let[F,X]of e.trees)if(vt=F,(_t-=X)<0)break;let q=s()*Z[vt].length|0,et=.85+s()*.7;K(vt+q,H,mt-.15,ct,et,s()*6.28,.8+s()*.35,.9+s()*.3),t.dist(H,ct)<34&&this.obst.add({x:H,z:ct,y:mt,r:.32*et,h:9,kind:"tre"})},yt=8.5/Math.sqrt(r.lod||1);for(let H=-1400;H<1400;H+=yt)for(let ct=-1400;ct<1400;ct+=yt){let mt=ct+s()*yt,_t=H+s()*yt;uc(mt,_t)||t.dist(mt,_t)<4.5||s()>Qt(an(mt/95,_t/95,21),-.25,.45)*.62+.03||t.inside(mt,_t,9,3)||ft(mt,_t)}for(let H of t.parks)for(let ct=0;ct<16;ct++){let mt=H[0]+(s()-.5)*78,_t=H[1]+(s()-.5)*78;t.ramps.every(vt=>Math.hypot(vt[0]-mt,vt[1]-_t)>24)&&t.loot.every(vt=>Math.hypot(vt.x-mt,vt.z-_t)>7)&&ft(mt,_t)}let jt=new Zt;for(let H of $.values()){let ct={x:H.x,z:H.z,hi:[],lo:[],near:[]};for(let mt in H.m){let _t=H.m[mt],vt=Z[mt.slice(0,-1)][+mt.slice(-1)],q=new An(vt[0],o,_t.length);_t.forEach((Q,F)=>{q.setMatrixAt(F,a.compose(h.set(Q[0],Q[1],Q[2]),c.setFromAxisAngle(l,Q[4]),f.set(Q[3],Q[3]*Q[6],Q[3]))),q.setColorAt(F,jt.setScalar(Q[5]))}),q.computeBoundingSphere(),q.castShadow=!0,n.add(q),ct.hi.push(q);let et=new An(vt[1],o,0);et.instanceMatrix=q.instanceMatrix,et.instanceColor=q.instanceColor,et.count=_t.length,et.boundingSphere=q.boundingSphere,n.add(et),ct.lo.push(et)}this.clusters.push(ct)}}update(t,e,n,s){super.update(t,e,n,null);let r=this.th.fogD[1];if(this.tick%6==1||!this.warm){let o=this.warm?3:999;for(let a of this.TL){let c=Math.hypot(a.x-e,a.z-n),l=c<150,h=!l&&c<r+70;l&&!a.hi&&(o-- >0||c<75)&&(a.hi=this.mk(a.a,a.b,1)),c<r+120&&!a.lo&&o-- >0&&(a.lo=this.mk(a.a,a.b,4)),a.hi&&(a.hi.visible=l,c>420&&(this.scene.remove(a.hi),a.hi.geometry.dispose(),a.hi=null)),a.lo&&(a.lo.visible=h||l&&!a.hi)}this.warm=!0;for(let a of this.chunks){let c=a.geometry.boundingSphere;a.visible=Math.hypot(c.center.x-e,c.center.z-n)<r+c.radius}}}hit(t,e){if(t.li==null){super.hit(t,e);return}this.lampSet(t.li,!1);let n=new ce(this.lampG,this.vm),s=this.lamps[t.li];n.position.set(s.x,s.y,s.z),n.rotation.y=s.ry,this.scene.add(n),(this.felt||=[]).push(n),super.hit({mesh:n},[e[0]*.8,e[1],e[2]*.8]),this.felt.length>10&&this.scene.remove(this.felt.shift())}restore(){super.restore();for(let t of this.felt||[])this.scene.remove(t);this.felt=[],this.lamps.forEach((t,e)=>{t.o.hit&&(t.o.hit=!1,this.lampSet(e,!0))})}};var Qi=i=>document.querySelector(i),Vd=i=>Math.round(i).toLocaleString("nb-NO")+" kr",mu=new Te,Ur=new W,js=new W,Qs=new W,Oo=new qe,gu=class{constructor(t){this.x=t,this.t=t.tr,this.S=Object.assign({kr:0,loot:[],best:{},trap:{},vant:[]},t.ls.get("by",{})),this.nos=.6,this.traf=[],this.riv=[],this.cops=[],this.trail=[],this.ev=null,this.grp=new vn,t.W.scene.add(this.grp),this.demoS=this.t.start,this.markers(),this.map()}save(){this.x.ls.set("by",this.S)}give(t,e){this.S.kr=Math.max(0,this.S.kr+t),this.save(),this.x.split(e+"  "+(t<0?"\u2212":"+")+Vd(Math.abs(t)),t<0?"bad":"good")}markers(){let t=this.grp,e=a=>{let c=new ce(new Re(1,1,1,28,1,!0).translate(0,.5,0),new ke({transparent:!0,depthWrite:!1,side:je,blending:ps,uniforms:{c:{value:new Zt(a)},t:this.x.W.time},vertexShader:"varying vec2 u;varying float z;void main(){u=uv;vec4 p=modelViewMatrix*vec4(position,1.);z=-p.z;gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec2 u;varying float z;uniform vec3 c;uniform float t;void main(){float a=pow(max(1.-u.y,0.),2.2)*(.12+.88*smoothstep(6.,24.,z));a*=.75+.25*sin(u.y*60.-t*5.);gl_FragColor=vec4(c*a*1.1,1.);}"}));return t.add(c),c};for(let a of this.t.events){let c=a.r,l=c.start;a.x=c.X[l],a.z=c.Z[l];let h=Ge(this.t,a.x,a.z);a.m=e(a.c),a.m.position.set(a.x,h,a.z),a.m.scale.set(5,26,5);let f="#"+a.c.toString(16).padStart(6,"0"),u=new Aa(new vo({map:Dr(a.n.toUpperCase(),512,96,"#10151f",f),color:11579568,depthWrite:!1}));u.scale.set(11,2.1,1),u.position.set(a.x,h+7,a.z),t.add(u),a.s=u}this.gate=e(16742954),this.gate2=e(10116351);for(let a of[this.gate,this.gate2])a.visible=!1,a.scale.set(7,16,7);this.lm=new An(new xr(1),new Ln({color:new Zt(2.2,1.6,.2)}),this.t.loot.length),this.lm.frustumCulled=!1,t.add(this.lm);let n=new Re(.08,.08,3.4,6),s=new ae(.8,.9,.6),r=new $e({color:9080728}),o=new Ln({color:new Zt(1.6,.5,.08)});for(let a of this.t.traps){let c=a.w+2,l=a.x+Math.cos(a.th)*c,h=a.z-Math.sin(a.th)*c,f=Ge(this.t,l,h),u=new ce(n,r),d=new ce(s,o);u.position.set(l,f+1.7,h),d.position.set(l,f+3.5,h),d.rotation.y=a.th,t.add(u,d),a.cd=0}}map(){let t=this.t,e=this.mk=.36,n=Math.round(t.half*2*e),s=this.mc=document.createElement("canvas");s.width=s.height=n;let r=s.getContext("2d"),o=(a,c)=>[(a+t.half)*e,(c+t.half)*e];r.fillStyle="#1c6b86",r.globalAlpha=.75;for(let a=0;a<n;a+=3)for(let c=0;c<n;c+=3)t.gy(a/e-t.half,c/e-t.half)<t.water&&r.fillRect(a,c,3,3);r.fillStyle="#5d6478";for(let a of t.boxes)if(a.k<3){let c=o(a.x-a.hx,a.z-a.hz);r.fillRect(c[0],c[1],a.hx*2*e,a.hz*2*e)}r.globalAlpha=1,r.lineJoin="round";for(let a of[0,1])for(let c of t.roads)r.beginPath(),c.p.forEach(l=>r.lineTo(...o(...l))),c.closed&&r.closePath(),r.lineWidth=(c.w*2+(a?0:7))*e*1.25,r.strokeStyle=a?c.ty==2?"#d8a878":"#fff6e8":"#10151f",r.stroke()}body(t,e,n){let s=Nr(t,!1,e);if(n){let o=(a,c)=>{let l=new ce(new ae(.5,.14,.24),new Ln({color:a}));return l.position.set(c*.3,1.53,-.15),s.body.add(l),l};s.bl=o(2250239,-1),s.rl=o(16719904,1)}let r=[s.bl,s.rl].filter(Boolean);for(let o of r)s.body.remove(o);lu(s);for(let o of r)s.body.add(o);return this.x.W.scene.add(s.root),s}kill(t){this.x.W.scene.remove(t.m.root),t.m.root.traverse(e=>e.geometry&&e.geometry.dispose())}clear(){for(let t of[...this.traf,...this.riv,...this.cops])this.kill(t);this.traf=[],this.riv=[],this.cops=[],this.hot=0,this.ev=null,this.gate.visible=this.gate2.visible=!1,this.siren(0),Qi("#act").style.display="none",Qi("#jag").style.display="none";for(let t of this.t.events)t.m.visible=t.s.visible=!0}start(){if(this.clear(),this.solo=!this.x.mp(),this.trail=[],this.dr=0,this.drT=0,this.T=0,this.wl=0,this.solo){let t=["loppa","elgen","loppa","rev"],e=[9082536,2907208,14209732,8006458,3227999,12882746,4868690,10137784];for(let n=0;n<(this.x.mob?7:12);n++){let s={m:this.body(t[n%4],e[n%8]),p:[0,0,0],v:[0,0,0],R:new Float64Array(9),yaw:0,mass:1,m0:1150,I1:1700,loose:0,rot:0};this.traf.push(s),this.spawn(s,30+n*14)}}}spawn(t,e){let n=this.x.car();for(let s=0;s<60;s++){let r=this.t.roads,o=r[Math.floor(Math.random()*r.length)];if(o.ty==2||o.n=="kai")continue;let a=2+Math.random()*(o.p.length-5),c=o.p[a|0],l=Math.hypot(c[0]-n.p[0],c[1]-n.p[2]);if(!(l<e||l>300||this.traf.some(h=>h!=t&&h.r&&Math.hypot(h.p[0]-c[0],h.p[2]-c[1])<16))){t.r=o,t.i=a,t.dir=Math.random()<.5?1:-1,t.sp=o.w>8.5?19:11,t.cs=t.sp,t.loose=0,t.on=!0,this.follow(t,0);return}}t.on=!1,t.p=[0,-99,0]}follow(t,e){let n=t.r,s=n.p.length;if(t.i+=t.dir*t.cs*e/3,n.closed)t.i=(t.i+s)%s;else if(t.i<2||t.i>s-3){t.r=null;return}let r=y=>n.p[n.closed?(y+s)%s:Dt(y,0,s-1)],o=Math.floor(t.i),a=t.i-o,c=r(o),l=r(o+1),h=r(o-1),f=r(o+2),u=Ee(l[0]-h[0],f[0]-c[0],a)*t.dir,d=Ee(l[1]-h[1],f[1]-c[1],a)*t.dir,p=Math.hypot(u,d)||1,_=u/p,m=d/p,x=-n.w*.5;t.p[0]=Ee(c[0],l[0],a)+m*x,t.p[2]=Ee(c[1],l[1],a)-_*x,t.v=[_*t.cs,0,m*t.cs],t.h=Math.atan2(_,m),t.yaw=0,this.sit(t)}sit(t){let e=[0,1,0];qs(this.t,t.p[0],t.p[2],e),t.p[1]=Ge(this.t,t.p[0],t.p[2])+Ki+.03,js.set(...e),Qs.set(Math.sin(t.h),0,Math.cos(t.h)),Ur.crossVectors(js,Qs).normalize(),Qs.crossVectors(Ur,js),mu.makeBasis(Ur,js,Qs),Oo.setFromRotationMatrix(mu),t.q=[Oo.x,Oo.y,Oo.z,Oo.w];let n=t.R;n[0]=Ur.x,n[1]=Ur.y,n[2]=Ur.z,n[3]=js.x,n[4]=js.y,n[5]=js.z,n[6]=Qs.x,n[7]=Qs.y,n[8]=Qs.z}hitT(t){t.loose||(t.loose=.01)}step(t){let e=this.x.car(),n=this.x.live();for(let r of this.traf)if(r.on)if(r.loose){r.loose+=t;let o=Math.hypot(r.v[0],r.v[2]),a=Math.max(0,1-6.5*t/Math.max(o,.5));r.v[0]*=a,r.v[2]*=a,r.yaw*=1-1.6*t,r.p[0]+=r.v[0]*t,r.p[2]+=r.v[2]*t,r.h+=r.yaw*t,this.sit(r)}else r.r&&(this.follow(r,t),r.r||(r.on=!1,r.p=[0,-99,0]));if(!n)return;for(let r of this.riv){let o=r.r;r.s=Ar(o,r.c.p[0],r.c.p[2],r.s,14);let a;r.s>=o.finish?a={steer:0,thr:0,brk:1,hb:!1}:a=Rr({t:o,s:r.s,speed:r.c.speed,p:r.c.p,R:r.c.R,w:r.c.w,beta:r.c.beta},r.sk),r.c.step(t,a),this.own(r)}for(let r of this.cops)r.c.step(t,this.chase(r,e)),this.own(r);let s=[...this.riv,...this.cops];for(let r of s)this.meet(e,r.c,r,!0);for(let r of this.traf)r.on&&this.meet(e,this.tb(r),r,!0);for(let r=0;r<s.length;r++){for(let o=r+1;o<s.length;o++)s[r].c.bump(s[o].c);for(let o of this.traf)o.on&&Math.abs(o.p[0]-s[r].c.p[0])<5&&Math.abs(o.p[2]-s[r].c.p[2])<5&&s[r].c.bump(this.tb(o))&&this.hitT(o)}}tb(t){return t.b||(t.b={get p(){return t.p},get v(){return t.v},get R(){return t.R},get yaw(){return t.yaw},set yaw(e){t.yaw=e},m:1150,I1:1700})}own(t){for(let e of t.c.ev)e[0]=="soft"&&this.x.W.hit(e[1],t.c.v);t.c.ev.length=0}meet(t,e,n){let s=t.bump(e);if(s&&(n.loose!=null&&this.hitT(n),s.a>.08)){let r=performance.now();r-(n.ht||0)>150&&(n.ht=r,this.x.event(["crash",s.a]),n.cop&&!this.hot&&this.alarm())}}alarm(){!this.solo||this.ev||this.hot||(this.hot=1,this.hotT=0,this.esc=0,this.bust=0,this.x.big("POLITI!","go"),this.addCop())}addCop(){if(this.cops.length>=3)return;let t=this.x.car(),e=this.trail,n=null;for(let o=e.length-1;o>=0;o--)if(Math.hypot(e[o][0]-t.p[0],e[o][1]-t.p[2])>70){n=e[o];break}let s;if(n&&Math.hypot(n[0]-t.p[0],n[1]-t.p[2])<140)s=Math.atan2(t.p[0]-n[0],t.p[2]-n[1]);else{let o=this.t.near(t.p[0],t.p[2],75);n=[o.x,o.z],s=o.th}let r={cop:!0,c:new Zs(this.t,{...Nn.elgen,front:.4,power:3e5,mu:1.08,top:[60,98,138,184,236]}),m:this.body("elgen",15659509,!0),st:0,rev:0};this.set(r.c,n[0],n[1],s),r.c.obst=this.x.W.obst,r.c.v=[Math.sin(s)*18,0,Math.cos(s)*18],this.cops.push(r)}set(t,e,n,s){let r=this.t,o=[r.X,r.Z,r.TH];r.X=[e],r.Z=[n],r.TH=[s],t.reset(0),[r.X,r.Z,r.TH]=o}chase(t,e){let n=t.c.p,s=t.c.R,r=Math.hypot(e.p[0]-n[0],e.p[2]-n[2]);t.k=(t.k||0)+1,t.k%12==1&&(t.see=r<160&&this.t.sight(n,e.p));let o,a;if(t.see){let p=Dt(r/40,0,.7);o=e.p[0]+e.v[0]*p,a=e.p[2]+e.v[2]*p}else{let p=this.trail,_=-1,m=1e9;for(let y=0;y<p.length;y++){let S=(p[y][0]-n[0])**2+(p[y][1]-n[2])**2;S<m&&(m=S,_=y)}let x=p[Math.min(p.length-1,_+2+Math.round(t.c.speed*.07))]||[e.p[0],e.p[2]];o=x[0],a=x[1]}let c=o-n[0],l=a-n[2],h=Math.atan2(c*s[0]+l*s[2],c*s[6]+l*s[8]),f=t.c.speed;if(t.rev>0)return t.rev-=1/120,{steer:-Math.sign(h),thr:0,brk:1,hb:!1};t.st=f<1.5&&r>11?t.st+1/120:0,t.st>1&&(t.rev=1.1,t.st=0);let u=Math.min(62,Math.abs(h)>.9?9:Math.abs(h)>.45?17:Math.abs(h)>.2?30:62,Math.max(8,e.speed+6+r*.22)),d=(e.speed<4&&r<9.5?0:e.speed<4&&r<22?Math.min(u,7):u)-f;return{steer:Dt(h*2.6-t.c.w[1]*.14,-1,1),thr:d>0?Dt(d*.4+.2,0,1):0,brk:d<-2?Dt(-d*.2,0,1):0,hb:!1}}police(t){let e=this.x.car();if(!this.hot)return;this.hotT+=t;let n=1e9;for(let s of this.cops){let r=Math.hypot(s.c.p[0]-e.p[0],s.c.p[2]-e.p[2]);n=Math.min(n,r),(s.c.flip>1.5||s.c.p[1]<this.t.water||r>330)&&(this.kill(s),this.cops=this.cops.filter(o=>o!=s))}if(this.hotT>[0,18,45,1e9][Math.max(1,this.cops.length)]&&this.esc<1&&this.addCop(),this.cops.length||(n=999),this.esc=n>95?this.esc+t:Math.max(0,this.esc-t*2),this.bust=n<13&&e.speed<4?this.bust+t:Math.max(0,this.bust-t),this.near=n,this.esc>6)this.end(),this.give(800+Math.round(this.hotT)*40,"DU SLAPP UNNA");else if(this.bust>2.2){let s=Math.min(3e3,Math.round(this.S.kr*.1));this.end(),this.x.big("TATT!",""),this.give(-s,"BOT"),this.x.place(null)}}end(){for(let t of this.cops)this.kill(t);this.cops=[],this.hot=0,this.siren(0),this.wl=8}siren(t){let e=this.x.au;if(e.x){if(!this.so){if(!t)return;let n=e.x.createOscillator(),s=e.x.createGain(),r=e.x.createOscillator(),o=e.x.createGain();n.type="triangle",n.frequency.value=880,r.type="square",r.frequency.value=1.1,o.gain.value=170,r.connect(o),o.connect(n.frequency),s.gain.value=0,n.connect(s),s.connect(e.master),n.start(),r.start(),this.so=s}this.so.gain.setTargetAtTime(t,e.x.currentTime,.15)}}act(){if(this.x.live()){if(this.ev){this.quit();return}this.at&&!this.hot&&this.go(this.at)}}go(t){let e=this.x.car(),n=t.r;this.clearRiv(),this.ev={e:t,g:0,ti:0,s:n.start};let s=[3112416,15907084,3519082],r=["rev","elgen","loppa"],o=(a,c)=>[n.X[a]+Math.cos(n.TH[a])*c,n.Z[a]-Math.sin(n.TH[a])*c,n.TH[a]];if(this.solo)for(let a=0;a<3;a++){let c={c:new Zs(this.t,Nn[r[a]]),m:this.body(r[a],s[a]),r:n,sk:[.97,.92,.9][a],k0:[.97,.92,.9][a],s:n.start};c.c.obst=this.x.W.obst,this.set(c.c,...o(n.start-(a>>1)*8-(a&1)*4,a&1?1.8:-1.8)),this.riv.push(c)}this.x.place(o(n.start-(this.solo?14:0),1.8));for(let a of this.t.events)a.m.visible=a.s.visible=!1;this.x.split(t.n.toUpperCase(),"neu");for(let a of this.traf)Math.hypot(a.p[0]-e.p[0],a.p[2]-e.p[2])<70&&this.spawn(a,120);this.solo&&this.x.count()}clearRiv(){for(let t of this.riv)this.kill(t);this.riv=[]}quit(){this.ev=null,this.clearRiv(),this.gate.visible=this.gate2.visible=!1;for(let t of this.t.events)t.m.visible=t.s.visible=!0}race(t){let e=this.ev;if(!e)return;let n=e.e,s=n.r,r=this.x.car();e.ti+=t,e.s=Ar(s,r.p[0],r.p[2],e.s,40);let o=s.finish-s.start,a=l=>n.g[l];if(e.g<n.g.length){let l=a(e.g);Math.hypot(s.X[l]-r.p[0],s.Z[l]-r.p[2])<15&&(e.g++,this.x.au.gate(!0))}for(let l of this.riv){let h=l.s-e.s;l.sk=Dt(l.k0-h*9e-4,.8,1.04),l.lt=(l.lt||0)+t,l.lt>4&&(Math.abs(l.s-(l.ls||0))<4&&l.s<s.finish&&this.set(l.c,s.X[l.s],s.Z[l.s],s.TH[l.s]),l.ls=l.s,l.lt=0),l.s>=s.finish&&!l.fin&&(l.fin=e.ti)}if(e.pl=1+this.riv.filter(l=>l.fin||l.s>e.s).length,e.g>=n.g.length){let l=1+this.riv.filter(u=>u.fin).length,h=this.S.best[n.id],f=!h||e.ti<h;f&&(this.S.best[n.id]=+e.ti.toFixed(3)),l==1&&this.solo&&!this.S.vant.includes(n.id)&&this.S.vant.push(n.id),this.quit(),this.x.big(this.solo?l+". PLASS":nn(e.ti),"go"),this.give(this.solo?Math.round(n.kr*[1,.5,.25,.1][l-1]):500,nn(e.ti)+(f?" \xB7 REKORD":"")),this.x.au.gate(!0);return}let c=[this.gate,this.gate2];for(let l=0;l<2;l++){let h=a(e.g+l);c[l].visible=h!=null,h!=null&&c[l].position.set(s.X[h],Ge(this.t,s.X[h],s.Z[h])-.5,s.Z[h])}}tick(t){let e=this.x.car();this.T+=t,this.wl-=t;let n=this.trail,s=n[n.length-1];(!s||Math.hypot(s[0]-e.p[0],s[1]-e.p[2])>5)&&(n.push([e.p[0],e.p[2]]),n.length>160&&n.shift());for(let h of this.traf){let f=Math.hypot(h.p[0]-e.p[0],h.p[2]-e.p[2]);if(!h.on||f>320||h.loose>7&&f>45)this.spawn(h,h.on||this.T>1?130:40);else if(!h.loose){let u=h.sp,d=[h.R[6],h.R[8]];for(let p of[e,...this.traf,...this.riv.map(_=>_.c)]){if(p===h||!p.p)continue;let _=p.p[0]-h.p[0],m=p.p[2]-h.p[2],x=_*d[0]+m*d[1];x>0&&x<17&&Math.abs(_*d[1]-m*d[0])<2.4&&(u=Math.min(u,Math.max(0,(x-7)*1.4)))}h.cs=bn(h.cs,u,2.2,t)}}let r=e.air==0,o=Math.abs(e.beta);if(r&&o>.3&&e.vf>8?(this.dr+=t*e.speed*o*9,this.drT=.7):(this.drT-=t)<0&&this.dr&&(this.dr>150&&this.give(Math.round(this.dr/2),"SLADD"),this.dr=0),this.nos=Dt(this.nos+t*(this.use?-.3:.035+(o>.3&&e.vf>8?.14:0)),0,1),e.air>.9&&!this.fly&&(this.fly=!0),r&&this.fly&&(this.fly=!1,this.give(300,"HOPP")),this.t.loot.forEach((h,f)=>{!this.S.loot.includes(f)&&Math.hypot(h.x-e.p[0],h.z-e.p[2])<3.4&&Math.abs(h.y-e.p[1])<3&&(this.S.loot.push(f),this.x.au.tone(1320,.3,.15),this.give(500,`FUNNET ${this.S.loot.length} AV ${this.t.loot.length}`))}),this.t.traps.forEach((h,f)=>{if(h.cd-=t,h.cd<0&&Math.hypot(h.x-e.p[0],h.z-e.p[2])<h.w+2){h.cd=4;let u=Math.round(e.speed*3.6);if(u<60)return;let d=this.S.trap[f]||0,p=u>d;p&&(this.S.trap[f]=u,this.save()),this.x.au.tone(2e3,.08,.2,"square"),this.x.split(`FARTSBOKS ${u} KM/T${p?" \xB7 REKORD":""}`,p?"good":"neu"),u>120&&this.wl<0&&this.alarm()}}),((this.atT=(this.atT||0)-t)<0||this.ev)&&(this.at=null),!this.ev&&this.T>1.3)for(let h of this.t.events)Math.hypot(h.x-e.p[0],h.z-e.p[2])<14&&(this.at=h,this.atT=2.5);this.race(t),this.solo&&this.police(t);let a=Qi("#act"),c=this.ev?"AVBRYT L\xD8PET":this.at?this.hot?"RIST AV POLITIET F\xD8RST":"START "+this.at.n.toUpperCase()+" \xB7 "+Vd(this.at.kr):"";a.textContent!=c&&(a.textContent=c),a.style.display=c?"":"none",a.classList.toggle("sm",!!this.ev);let l=Qi("#jag");l.style.display=this.hot?"":"none",this.hot&&(Qi("#jagT").textContent=this.bust>.3?"STOPP IKKE!":this.esc>.2?"DU SLIPPER UNNA \u2026":"POLITIET ER ETTER DEG",Qi("#jagB").style.width=(this.bust>.3?this.bust/2.2:this.esc/6)*100+"%",Qi("#jagB").style.background=this.bust>.3?"#ff2f45":"#3ddc84",this.siren(Dt(1.3-this.near/150,0,1)*.05))}draw(t){let e=this.x.W.time.value,n=this.x.car(),s=[0,1,2,3].map(()=>({vc:.07,rot:0}));for(let r of this.traf){let o=Math.hypot(r.p[0]-n.p[0],r.p[2]-n.p[2]);if(r.m.root.visible=r.on&&o<300,!(!r.on||!r.q)){r.rot+=Math.hypot(r.v[0],r.v[2])/.33*t;for(let a of s)a.rot=r.rot;r.m.pose(r.p,r.q,s,0),r.m.hl.emissiveIntensity=3,r.m.red.emissiveIntensity=r.cs<r.sp*.7?4:1.2}}for(let r of[...this.riv,...this.cops]){for(let o of r.c.wh)o.vc=bn(o.vc??o.c,o.c,28,t);if(r.m.pose(r.c.p,r.c.q,r.c.wh,r.c.delta),r.m.hl.emissiveIntensity=3,r.m.red.emissiveIntensity=1.4,r.cop){let o=Math.sin(e*14)>0;r.m.bl.material.color.setRGB(o?.3:.02,o?.9:.03,o?6:.2),r.m.rl.material.color.setRGB(o?.2:6,.03,.03)}}this.t.loot.forEach((r,o)=>{let a=this.S.loot.includes(o)?0:.7;mu.compose(Ur.set(r.x,r.y+Math.sin(e*2+o)*.2,r.z),Oo.setFromAxisAngle(js.set(0,1,0),e*1.7+o),Qs.set(a,a*1.3,a)),this.lm.setMatrixAt(o,mu)}),this.lm.instanceMatrix.needsUpdate=!0}hud(t,e,n,s){let r=this.ev;Qi("#time").textContent=r?nn(r.ti).slice(0,-1):Vd(this.S.kr),Qi("#bySm").textContent=r?(this.solo?r.pl+". PLASS \xB7 ":"")+`PORT ${r.g} AV ${r.e.g.length}`:this.dr>60?"SLADD "+Math.round(this.dr/2):"FRI KJ\xD8RING",Qi("#nosB").style.width=this.nos*100+"%";let o=this.x.car(),a=.2,c=Math.atan2(o.R[6],o.R[8]),l=Math.cos(c),h=Math.sin(c),f=e/2,u=n*.68;if(t.clearRect(0,0,e,n),t.save(),t.translate(f,u),t.transform(-l*a/this.mk,-h*a/this.mk,h*a/this.mk,-l*a/this.mk,0,0),t.translate(-(o.p[0]+this.t.half)*this.mk,-(o.p[2]+this.t.half)*this.mk),t.drawImage(this.mc,0,0),r){let p=r.e.r;t.beginPath();for(let _=Math.max(p.start,r.s);_<=Math.min(p.finish,r.s+1500);_+=8)t.lineTo((p.X[_]+this.t.half)*this.mk,(p.Z[_]+this.t.half)*this.mk);t.lineWidth=6,t.strokeStyle="#ff5a1f",t.stroke()}t.restore();let d=(p,_,m,x=3.4,y)=>{let S=p-o.p[0],M=_-o.p[2],C=(-S*l+M*h)*a,b=(-S*h-M*l)*a;if(y){let g=Math.max(Math.abs(C)/(e/2-6),b<0?-b/(u-6):b/(n-u-6),1);C/=g,b/=g}t.fillStyle=m,t.strokeStyle="#10151f",t.lineWidth=1.2,t.beginPath(),t.arc(f+C,u+b,x,0,7),t.fill(),t.stroke()};if(r){let p=r.e.r,_=r.e.g[r.g];_&&d(p.X[_],p.Z[_],"#ffb52e",4.4,!0)}else for(let p of this.t.events)d(p.x,p.z,"#"+p.c.toString(16).padStart(6,"0"),4.4,!0);for(let p of this.t.traps)d(p.x,p.z,"#ff8a30",2.2);for(let p of this.riv)d(p.c.p[0],p.c.p[2],"#6fc3ff");for(let p of this.cops)d(p.c.p[0],p.c.p[2],Math.sin(this.T*12)>0?"#ff2f45":"#3f6bff",4);for(let p of s||[])d(p.p[0],p.p[2],p.c,3.8,!0);t.fillStyle="#ff5a1f",t.strokeStyle="#10151f",t.lineWidth=1.4,t.beginPath(),t.moveTo(f,u-8),t.lineTo(f+5.5,u+6),t.lineTo(f,u+3),t.lineTo(f-5.5,u+6),t.closePath(),t.fill(),t.stroke()}demo(t){let e=this.t.tour;return this.demoS=Ar(e,t.p[0],t.p[2],this.demoS,14),Rr({t:e,s:this.demoS,speed:t.speed,p:t.p,R:t.R,w:t.w,beta:t.beta},.72)}};var sn=i=>document.querySelector(i),Ss={rail:"#rail",bL:"#bL",bR:"#bR",gas:"#bGas",brk:"#bBrk",hb:"#bHb",nos:"#bNos",br:"#br"},xu={u:["ArrowUp","KeyW"],d:["ArrowDown","KeyS"],l:["ArrowLeft","KeyA"],r:["ArrowRight","KeyD"],h:["Space"],R:["KeyR"],C:["KeyC"],n:["ShiftLeft","KeyN"],E:["KeyE"]},Ob={u:"Gass",d:"Brems / rygg",l:"Venstre",r:"H\xF8yre",h:"H\xE5ndbrekk",R:"Tilbake p\xE5 veien",C:"Bytt kamera",n:"Nitro (i byen)",E:"Start l\xF8p (i byen)"},kb=i=>({ArrowUp:"Pil opp",ArrowDown:"Pil ned",ArrowLeft:"Pil venstre",ArrowRight:"Pil h\xF8yre",Space:"Mellomrom",ShiftLeft:"Venstre shift",ShiftRight:"H\xF8yre shift",ControlLeft:"Venstre ctrl"})[i]||i.replace(/^Key|^Digit/,"").replace(/^Numpad/,"Num ");function Xg({opt:i,save:t,touch:e,K:n,tch:s,show:r,back:o}){let a={},c=()=>{for(let A in a)delete a[A];let g=i.keys||{},v=new Set(Object.values(g));for(let A in xu)for(let w of g[A]?[g[A]]:xu[A].filter(N=>!v.has(N)))a[w]=A};c();let l=()=>innerWidth>innerHeight?"l":"p",h=()=>(i.lay||={},i.lay[l()]||={});function f(){let g=h();for(let w in Ss){let N=sn(Ss[w]),I=g[w];if(!I){N.style.cssText="";continue}let L=N.offsetWidth*I.k/2/innerWidth,U=N.offsetHeight*I.k/2/innerHeight,k=Dt(I.x,Math.min(L,.5),Math.max(1-L,.5)),B=Dt(I.y,Math.min(U,.5),Math.max(1-U,.5));N.style.cssText=`left:${k*100}%;top:${B*100}%;right:auto;bottom:auto;transform-origin:50% 50%;transform:translate(-50%,-50%) scale(${I.k})`}let v=sn("#steer"),A=g.rail;if(v.style.cssText="",i.st!="hel"&&i.st!="fin"&&A){let w=A.x>.5;v.style.left=w?"48%":"0";let N=l()=="l"?.7:.52;v.style.height=N*100+"%",v.style.bottom="auto",v.style.top=Dt(A.y-N/2,0,1-N)*100+"%"}}let u=g=>{let v=sn(Ss[g]),A=v.getBoundingClientRect();return{x:(A.left+A.width/2)/innerWidth,y:(A.top+A.height/2)/innerHeight,k:g=="br"?A.width/v.offsetWidth||1:h()[g]?.k||1}};{let g=sn("#steer"),v=sn("#knob"),A=sn("#rail"),w=sn("#tc"),N=null,I=0,L=0,U=B=>{if(i.st=="fin"){let Z=Math.min(170,innerWidth*.32)/Math.max(1,i.sens),K=(B.clientX-(i.finFri?I:innerWidth/2))/Z;Math.abs(K)>1&&(i.finFri&&(I=B.clientX-Math.sign(K)*Z),K=Math.sign(K)),L=Math.min(L,B.clientY);let ft=i.sens<1?Math.sign(K)*Math.pow(Math.abs(K),1/i.sens):K,yt=Dt((B.clientY-L-95)/60,0,1);s.st=i.finSnu?-ft:ft,s.ned=yt,v.style.transform=`translate(${K*(A.offsetWidth-v.offsetWidth)/2}px,${yt*24}px)`,w.classList.toggle("ned",yt>.15);return}let G=Math.min(92,innerWidth*.2)/i.sens,$=(B.clientX-I)/G;Math.abs($)>1&&(I=B.clientX-Math.sign($)*G,$=Math.sign($)),s.st=-Math.sign($)*Math.pow(Math.abs($),1.25),v.style.transform=`translateX(${$*54}px)`};g.addEventListener("pointerdown",B=>{if(N==null){N=B.pointerId;try{g.setPointerCapture(N)}catch{}I=B.clientX,L=B.clientY,s.st=0,w.classList.add("dra"),i.st=="fin"&&U(B),i.st=="hel"&&(A.style.cssText=`left:${B.clientX}px;top:${B.clientY}px;bottom:auto;transform:translate(-50%,-50%)`),B.preventDefault()}}),g.addEventListener("pointermove",B=>{B.pointerId==N&&U(B)});let k=B=>{B&&B.pointerId!=N||(N=null,s.st=s.ned=0,v.style.transform="",w.classList.remove("dra","ned"))};for(let B of["pointerup","pointercancel","lostpointercapture"])g.addEventListener(B,k);for(let[B,G]of[["#bGas","gas"],["#bBrk","brk"],["#bHb","hb"],["#bL","l"],["#bR","r"],["#bNos","nos"]]){let $=sn(B),Z=K=>ft=>{if(s[G]=K,$.classList.toggle("on",!!K),ft.preventDefault(),K)try{$.setPointerCapture(ft.pointerId)}catch{}};$.addEventListener("pointerdown",Z(1));for(let K of["pointerup","pointercancel","lostpointercapture"])$.addEventListener(K,Z(0))}}let d=null,p=null,_=g=>{for(let v in Ss)sn(Ss[v]).classList.toggle("sel",v==g);d=g,sn("#eTxt").textContent=g?"Dra den dit du vil. Endre st\xF8rrelsen her:":"Dra knappene dit du vil ha dem";for(let v of["#eMin","#ePlus"])sn(v).disabled=!g},m=()=>document.body.classList.contains("edit");function x(g){document.body.classList.toggle("edit",g),_(null),p=null,g?r(null):(t(),f(),r("set"))}addEventListener("pointerdown",g=>{if(!m()||g.target.closest("#ed"))return;g.stopPropagation(),g.preventDefault();let v=null;for(let w in Ss)g.target.closest(Ss[w])&&(v=w);if(_(v),!v)return;let A=u(v);p={k:v,id:g.pointerId,dx:A.x-g.clientX/innerWidth,dy:A.y-g.clientY/innerHeight,s:A.k}},!0),addEventListener("pointermove",g=>{!p||g.pointerId!=p.id||(h()[p.k]={x:g.clientX/innerWidth+p.dx,y:g.clientY/innerHeight+p.dy,k:p.s},f())},!0);for(let g of["pointerup","pointercancel"])addEventListener(g,v=>{if(p&&v.pointerId==p.id){let A=u(p.k);h()[p.k]={x:A.x,y:A.y,k:p.s},p=null,t()}},!0);let y=g=>{if(!d)return;let v=u(d);h()[d]={x:v.x,y:v.y,k:Dt(v.k*g,.6,1.9)},f(),t()},S=(g,v)=>sn(g).addEventListener("click",v);S("#eMin",()=>y(1/1.12)),S("#ePlus",()=>y(1.12)),S("#eOk",()=>x(!1)),S("#eNull",()=>{i.lay[l()]={},f(),_(null),t()}),S("#eSpeil",()=>{let g={};for(let v in Ss)sn(Ss[v]).offsetWidth&&(g[v]=u(v));for(let v in g)h()[v]={...g[v],x:1-g[v].x};f(),_(null),t()});let M=null;function C(){for(let v of document.querySelectorAll("#segS button"))v.classList.toggle("on",v.dataset.v==i.st);sn("#stInfo").textContent={fin:"Fingeren styrer bakenden. Dra til h\xF8yre: bakenden g\xE5r til h\xF8yre og bilen svinger til venstre. Den snur s\xE5 lenge du holder, fortere jo lenger ut. Slipp, s\xE5 drar den dit snuten peker. Dra langt ned: brems. Gassen g\xE5r av seg selv.",sone:"Dra i feltet med tommelen. Feltet kan flyttes.",hel:"Dra hvor som helst p\xE5 skjermen. Knappene virker fortsatt.",pil:"To knapper, venstre og h\xF8yre. Begge kan flyttes."}[i.st],sn("#sensV").textContent=Math.round(i.sens*100)+" %",sn("#sensB").style.width=(i.sens-.4)/1.6*100+"%",sn("#oDrift").classList.toggle("on",i.drift),sn("#oAuto").classList.toggle("on",i.auto),document.body.classList.toggle("auto",i.auto||i.st=="fin");for(let[v,A]of[["#oSnu","finSnu"],["#oFri","finFri"]])sn(v).style.display=i.st=="fin"?"":"none",sn(v).classList.toggle("on",!!i[A]);sn("#oDrift").style.display=sn("#oAuto").style.display=i.st=="fin"?"none":"";for(let v of["fin","sone","hel","pil"])document.body.classList.toggle("st-"+v,i.st==v);let g=sn("#keyL");g.textContent="";for(let v in xu){let A=document.createElement("button"),w=document.createElement("span"),N=document.createElement("b");w.textContent=Ob[v],N.textContent=M==v?"Trykk en tast \u2026":(i.keys?.[v]?[i.keys[v]]:xu[v].filter(I=>a[I]==v)).map(kb).join(" / ")||"Ingen",A.append(w,N),A.classList.toggle("on",M==v),A.onclick=()=>{M=M==v?null:v,A.blur(),C()},g.append(A)}}addEventListener("keydown",g=>{if(M){if(g.preventDefault(),g.stopImmediatePropagation(),!["Escape","Enter","Backspace","KeyP"].includes(g.code)){i.keys||={};for(let v in i.keys)i.keys[v]==g.code&&delete i.keys[v];i.keys[M]=g.code,c();for(let v in n)n[v]=0;t()}M=null,C()}},!0);for(let g of document.querySelectorAll("#segS button"))g.addEventListener("click",()=>{i.st=g.dataset.v,s.st=s.l=s.r=0,t(),C(),f()});let b=g=>{i.sens=Dt(Math.round((i.sens+g)*10)/10,.4,2),t(),C()};return S("#sMin",()=>b(-.1)),S("#sPlus",()=>b(.1)),S("#oSnu",()=>{i.finSnu=!i.finSnu,t(),C()}),S("#oFri",()=>{i.finFri=!i.finFri,t(),C()}),S("#oDrift",()=>{i.drift=!i.drift,t(),C()}),S("#oAuto",()=>{i.auto=!i.auto,t(),C(),f()}),S("#oFlytt",()=>x(!0)),S("#oKeys",()=>{i.keys={},c(),t(),C()}),S("#setOk",()=>{M=null,o()}),addEventListener("resize",()=>{m()&&_(null),f()}),C(),f(),{km:a,draw:C,layout:f,open(){C(),r("set")}}}var Hd=class{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(t){this.flush(),this._parts.push(t)}append(t){this._pieces.push(t)}flush(){if(this._pieces.length>0){let t=new Uint8Array(this._pieces);this._parts.push(t),this._pieces=[]}}toArrayBuffer(){let t=[];for(let e of this._parts)t.push(e);return Bb(t).buffer}};function Bb(i){let t=0;for(let s of i)t+=s.byteLength;let e=new Uint8Array(t),n=0;for(let s of i){let r=new Uint8Array(s.buffer,s.byteOffset,s.byteLength);e.set(r,n),n+=s.byteLength}return e}function qd(i){return new Wd(i).unpack()}function Yd(i){let t=new Xd,e=t.pack(i);return e instanceof Promise?e.then(()=>t.getBuffer()):t.getBuffer()}var Wd=class{constructor(t){this.index=0,this.dataBuffer=t,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){let t=this.unpack_uint8();if(t<128)return t;if((t^224)<32)return(t^224)-32;let e;if((e=t^160)<=15)return this.unpack_raw(e);if((e=t^176)<=15)return this.unpack_string(e);if((e=t^144)<=15)return this.unpack_array(e);if((e=t^128)<=15)return this.unpack_map(e);switch(t){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return e=this.unpack_uint16(),this.unpack_string(e);case 217:return e=this.unpack_uint32(),this.unpack_string(e);case 218:return e=this.unpack_uint16(),this.unpack_raw(e);case 219:return e=this.unpack_uint32(),this.unpack_raw(e);case 220:return e=this.unpack_uint16(),this.unpack_array(e);case 221:return e=this.unpack_uint32(),this.unpack_array(e);case 222:return e=this.unpack_uint16(),this.unpack_map(e);case 223:return e=this.unpack_uint32(),this.unpack_map(e)}}unpack_uint8(){let t=this.dataView[this.index]&255;return this.index++,t}unpack_uint16(){let t=this.read(2),e=(t[0]&255)*256+(t[1]&255);return this.index+=2,e}unpack_uint32(){let t=this.read(4),e=((t[0]*256+t[1])*256+t[2])*256+t[3];return this.index+=4,e}unpack_uint64(){let t=this.read(8),e=((((((t[0]*256+t[1])*256+t[2])*256+t[3])*256+t[4])*256+t[5])*256+t[6])*256+t[7];return this.index+=8,e}unpack_int8(){let t=this.unpack_uint8();return t<128?t:t-256}unpack_int16(){let t=this.unpack_uint16();return t<32768?t:t-65536}unpack_int32(){let t=this.unpack_uint32();return t<2**31?t:t-2**32}unpack_int64(){let t=this.unpack_uint64();return t<2**63?t:t-2**64}unpack_raw(t){if(this.length<this.index+t)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${t} ${this.length}`);let e=this.dataBuffer.slice(this.index,this.index+t);return this.index+=t,e}unpack_string(t){let e=this.read(t),n=0,s="",r,o;for(;n<t;)r=e[n],r<160?(o=r,n++):(r^192)<32?(o=(r&31)<<6|e[n+1]&63,n+=2):(r^224)<16?(o=(r&15)<<12|(e[n+1]&63)<<6|e[n+2]&63,n+=3):(o=(r&7)<<18|(e[n+1]&63)<<12|(e[n+2]&63)<<6|e[n+3]&63,n+=4),s+=String.fromCodePoint(o);return this.index+=t,s}unpack_array(t){let e=new Array(t);for(let n=0;n<t;n++)e[n]=this.unpack();return e}unpack_map(t){let e={};for(let n=0;n<t;n++){let s=this.unpack();e[s]=this.unpack()}return e}unpack_float(){let t=this.unpack_uint32(),e=t>>31,n=(t>>23&255)-127,s=t&8388607|8388608;return(e===0?1:-1)*s*2**(n-23)}unpack_double(){let t=this.unpack_uint32(),e=this.unpack_uint32(),n=t>>31,s=(t>>20&2047)-1023,o=(t&1048575|1048576)*2**(s-20)+e*2**(s-52);return(n===0?1:-1)*o}read(t){let e=this.index;if(e+t<=this.length)return this.dataView.subarray(e,e+t);throw new Error("BinaryPackFailure: read index out of range")}},Xd=class{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(t){if(typeof t=="string")this.pack_string(t);else if(typeof t=="number")Math.floor(t)===t?this.pack_integer(t):this.pack_double(t);else if(typeof t=="boolean")t===!0?this._bufferBuilder.append(195):t===!1&&this._bufferBuilder.append(194);else if(t===void 0)this._bufferBuilder.append(192);else if(typeof t=="object")if(t===null)this._bufferBuilder.append(192);else{let e=t.constructor;if(t instanceof Array){let n=this.pack_array(t);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else if(t instanceof ArrayBuffer)this.pack_bin(new Uint8Array(t));else if("BYTES_PER_ELEMENT"in t){let n=t;this.pack_bin(new Uint8Array(n.buffer,n.byteOffset,n.byteLength))}else if(t instanceof Date)this.pack_string(t.toString());else{if(t instanceof Blob)return t.arrayBuffer().then(n=>{this.pack_bin(new Uint8Array(n)),this._bufferBuilder.flush()});if(e==Object||e.toString().startsWith("class")){let n=this.pack_object(t);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${e.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof t}" not yet supported`);this._bufferBuilder.flush()}pack_bin(t){let e=t.length;if(e<=15)this.pack_uint8(160+e);else if(e<=65535)this._bufferBuilder.append(218),this.pack_uint16(e);else if(e<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(e);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_string(t){let e=this._textEncoder.encode(t),n=e.length;if(n<=15)this.pack_uint8(176+n);else if(n<=65535)this._bufferBuilder.append(216),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(n);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_array(t){let e=t.length;if(e<=15)this.pack_uint8(144+e);else if(e<=65535)this._bufferBuilder.append(220),this.pack_uint16(e);else if(e<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(e);else throw new Error("Invalid length");let n=s=>{if(s<e){let r=this.pack(t[s]);return r instanceof Promise?r.then(()=>n(s+1)):n(s+1)}};return n(0)}pack_integer(t){if(t>=-32&&t<=127)this._bufferBuilder.append(t&255);else if(t>=0&&t<=255)this._bufferBuilder.append(204),this.pack_uint8(t);else if(t>=-128&&t<=127)this._bufferBuilder.append(208),this.pack_int8(t);else if(t>=0&&t<=65535)this._bufferBuilder.append(205),this.pack_uint16(t);else if(t>=-32768&&t<=32767)this._bufferBuilder.append(209),this.pack_int16(t);else if(t>=0&&t<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(t);else if(t>=-2147483648&&t<=2147483647)this._bufferBuilder.append(210),this.pack_int32(t);else if(t>=-9223372036854776e3&&t<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(t);else if(t>=0&&t<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(t);else throw new Error("Invalid integer")}pack_double(t){let e=0;t<0&&(e=1,t=-t);let n=Math.floor(Math.log(t)/Math.LN2),s=t/2**n-1,r=Math.floor(s*2**52),o=2**32,a=e<<31|n+1023<<20|r/o&1048575,c=r%o;this._bufferBuilder.append(203),this.pack_int32(a),this.pack_int32(c)}pack_object(t){let e=Object.keys(t),n=e.length;if(n<=15)this.pack_uint8(128+n);else if(n<=65535)this._bufferBuilder.append(222),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(n);else throw new Error("Invalid length");let s=r=>{if(r<e.length){let o=e[r];if(t.hasOwnProperty(o)){this.pack(o);let a=this.pack(t[o]);if(a instanceof Promise)return a.then(()=>s(r+1))}return s(r+1)}};return s(0)}pack_uint8(t){this._bufferBuilder.append(t)}pack_uint16(t){this._bufferBuilder.append(t>>8),this._bufferBuilder.append(t&255)}pack_uint32(t){let e=t&4294967295;this._bufferBuilder.append((e&4278190080)>>>24),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_uint64(t){let e=t/4294967296,n=t%2**32;this._bufferBuilder.append((e&4278190080)>>>24),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}pack_int8(t){this._bufferBuilder.append(t&255)}pack_int16(t){this._bufferBuilder.append((t&65280)>>8),this._bufferBuilder.append(t&255)}pack_int32(t){this._bufferBuilder.append(t>>>24&255),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_int64(t){let e=Math.floor(t/4294967296),n=t%2**32;this._bufferBuilder.append((e&4278190080)>>>24),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}constructor(){this._bufferBuilder=new Hd,this._textEncoder=new TextEncoder}};var Yg=!0,$g=!0;function ko(i,t,e){let n=i.match(t);return n&&n.length>=e&&parseFloat(n[e],10)}function ts(i,t,e){if(!i.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){fc("Unable to polyfill events");return}let s=i.RTCPeerConnection.prototype,r=s.addEventListener;s.addEventListener=function(a,c){if(a!==t)return r.apply(this,arguments);let l=h=>{let f=e(h);f&&(c.handleEvent?c.handleEvent(f):c(f))};return this._eventMap=this._eventMap||{},this._eventMap[t]||(this._eventMap[t]=new Map),this._eventMap[t].set(c,l),r.apply(this,[a,l])};let o=s.removeEventListener;s.removeEventListener=function(a,c){if(a!==t||!this._eventMap||!this._eventMap[t])return o.apply(this,arguments);if(!this._eventMap[t].has(c))return o.apply(this,arguments);let l=this._eventMap[t].get(c);return this._eventMap[t].delete(c),this._eventMap[t].size===0&&delete this._eventMap[t],Object.keys(this._eventMap).length===0&&delete this._eventMap,o.apply(this,[a,l])},Object.defineProperty(s,"on"+t,{get(){return this["_on"+t]},set(a){this["_on"+t]&&(this.removeEventListener(t,this["_on"+t]),delete this["_on"+t]),a&&this.addEventListener(t,this["_on"+t]=a)},enumerable:!0,configurable:!0})}function Zg(i){return typeof i!="boolean"?new Error("Argument type: "+typeof i+". Please use a boolean."):(Yg=i,i?"adapter.js logging disabled":"adapter.js logging enabled")}function Jg(i){return typeof i!="boolean"?new Error("Argument type: "+typeof i+". Please use a boolean."):($g=!i,"adapter.js deprecation warnings "+(i?"disabled":"enabled"))}function fc(){if(typeof window=="object"){if(Yg)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function Bo(i,t){$g&&console.warn(i+" is deprecated, please use "+t+" instead.")}function Kg(i){let t={browser:null,version:null};if(typeof i>"u"||!i.navigator||!i.navigator.userAgent)return t.browser="Not a browser.",t;let{navigator:e}=i;if(e.userAgentData&&e.userAgentData.brands){let n=e.userAgentData.brands.find(s=>s.brand==="Chromium");if(n){let s=parseInt(n.version,10);if(s>=90)return{browser:"chrome",version:s}}}if(e.mozGetUserMedia)t.browser="firefox",t.version=parseInt(ko(e.userAgent,/Firefox\/(\d+)\./,1));else if(e.webkitGetUserMedia||i.isSecureContext===!1&&i.webkitRTCPeerConnection)t.browser="chrome",t.version=parseInt(ko(e.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(i.RTCPeerConnection&&e.userAgent.match(/AppleWebKit\/(\d+)\./))t.browser="safari",t.version=parseInt(ko(e.userAgent,/AppleWebKit\/(\d+)\./,1)),t.supportsUnifiedPlan=i.RTCRtpTransceiver&&"currentDirection"in i.RTCRtpTransceiver.prototype,t._safariVersion=ko(e.userAgent,/Version\/(\d+(\.?\d+))/,1);else return t.browser="Not a supported browser.",t;return t}function qg(i){return Object.prototype.toString.call(i)==="[object Object]"}function Zd(i){return qg(i)?Object.keys(i).reduce(function(t,e){let n=qg(i[e]),s=n?Zd(i[e]):i[e],r=n&&!Object.keys(s).length;return s===void 0||r?t:Object.assign(t,{[e]:s})},{}):i}function $d(i,t,e){!t||e.has(t.id)||(e.set(t.id,t),Object.keys(t).forEach(n=>{n.endsWith("Id")?$d(i,i.get(t[n]),e):n.endsWith("Ids")&&t[n].forEach(s=>{$d(i,i.get(s),e)})}))}function Jd(i,t,e){let n=e?"outbound-rtp":"inbound-rtp",s=new Map;if(t===null)return s;let r=[];return i.forEach(o=>{o.type==="track"&&o.trackIdentifier===t.id&&r.push(o)}),r.forEach(o=>{i.forEach(a=>{a.type===n&&a.trackId===o.id&&$d(i,a,s)})}),s}var yu={};Hc(yu,{fixNegotiationNeeded:()=>np,shimAddTrackRemoveTrack:()=>ep,shimAddTrackRemoveTrackWithNative:()=>Qg,shimGetSendersWithDtmf:()=>Qd,shimGetUserMedia:()=>_u,shimMediaStream:()=>Kd,shimOnTrack:()=>jd,shimPeerConnection:()=>vu,shimSenderReceiverGetStats:()=>tp});var jg=fc;function _u(i,t){if(t.version>=64)return;let e=i&&i.navigator;if(!e.mediaDevices)return;let n=function(a){if(typeof a!="object"||a.mandatory||a.optional)return a;let c={};return Object.keys(a).forEach(l=>{if(l==="require"||l==="advanced"||l==="mediaSource")return;let h=typeof a[l]=="object"?a[l]:{ideal:a[l]};h.exact!==void 0&&typeof h.exact=="number"&&(h.min=h.max=h.exact);let f=function(u,d){return u?u+d.charAt(0).toUpperCase()+d.slice(1):d==="deviceId"?"sourceId":d};if(h.ideal!==void 0){c.optional=c.optional||[];let u={};typeof h.ideal=="number"?(u[f("min",l)]=h.ideal,c.optional.push(u),u={},u[f("max",l)]=h.ideal,c.optional.push(u)):(u[f("",l)]=h.ideal,c.optional.push(u))}h.exact!==void 0&&typeof h.exact!="number"?(c.mandatory=c.mandatory||{},c.mandatory[f("",l)]=h.exact):["min","max"].forEach(u=>{h[u]!==void 0&&(c.mandatory=c.mandatory||{},c.mandatory[f(u,l)]=h[u])})}),a.advanced&&(c.optional=(c.optional||[]).concat(a.advanced)),c},s=function(a,c){if(t.version>=61)return c(a);if(a=JSON.parse(JSON.stringify(a)),a&&typeof a.audio=="object"){let l=function(h,f,u){f in h&&!(u in h)&&(h[u]=h[f],delete h[f])};a=JSON.parse(JSON.stringify(a)),l(a.audio,"autoGainControl","googAutoGainControl"),l(a.audio,"noiseSuppression","googNoiseSuppression"),a.audio=n(a.audio)}if(a&&typeof a.video=="object"){let l=a.video.facingMode;l=l&&(typeof l=="object"?l:{ideal:l});let h=t.version<66;if(l&&(l.exact==="user"||l.exact==="environment"||l.ideal==="user"||l.ideal==="environment")&&!(e.mediaDevices.getSupportedConstraints&&e.mediaDevices.getSupportedConstraints().facingMode&&!h)){delete a.video.facingMode;let f;if(l.exact==="environment"||l.ideal==="environment"?f=["back","rear"]:(l.exact==="user"||l.ideal==="user")&&(f=["front"]),f)return e.mediaDevices.enumerateDevices().then(u=>{u=u.filter(p=>p.kind==="videoinput");let d=u.find(p=>f.some(_=>p.label.toLowerCase().includes(_)));return!d&&u.length&&f.includes("back")&&(d=u[u.length-1]),d&&(a.video.deviceId=l.exact?{exact:d.deviceId}:{ideal:d.deviceId}),a.video=n(a.video),jg("chrome: "+JSON.stringify(a)),c(a)})}a.video=n(a.video)}return jg("chrome: "+JSON.stringify(a)),c(a)},r=function(a){return t.version>=64?a:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[a.name]||a.name,message:a.message,constraint:a.constraint||a.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},o=function(a,c,l){s(a,h=>{e.webkitGetUserMedia(h,c,f=>{l&&l(r(f))})})};if(e.getUserMedia=o.bind(e),e.mediaDevices.getUserMedia){let a=e.mediaDevices.getUserMedia.bind(e.mediaDevices);e.mediaDevices.getUserMedia=function(c){return s(c,l=>a(l).then(h=>{if(l.audio&&!h.getAudioTracks().length||l.video&&!h.getVideoTracks().length)throw h.getTracks().forEach(f=>{f.stop()}),new DOMException("","NotFoundError");return h},h=>Promise.reject(r(h))))}}}function Kd(i){i.MediaStream=i.MediaStream||i.webkitMediaStream}function jd(i,t){if(!(t.version>102))if(typeof i=="object"&&i.RTCPeerConnection&&!("ontrack"in i.RTCPeerConnection.prototype)){Object.defineProperty(i.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(n){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=n)},enumerable:!0,configurable:!0});let e=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=s=>{s.stream.addEventListener("addtrack",r=>{let o;i.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===r.track.id):o={track:r.track};let a=new Event("track");a.track=r.track,a.receiver=o,a.transceiver={receiver:o},a.streams=[s.stream],this.dispatchEvent(a)}),s.stream.getTracks().forEach(r=>{let o;i.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===r.id):o={track:r};let a=new Event("track");a.track=r,a.receiver=o,a.transceiver={receiver:o},a.streams=[s.stream],this.dispatchEvent(a)})},this.addEventListener("addstream",this._ontrackpoly)),e.apply(this,arguments)}}else ts(i,"track",e=>(e.transceiver||Object.defineProperty(e,"transceiver",{value:{receiver:e.receiver}}),e))}function Qd(i){if(typeof i=="object"&&i.RTCPeerConnection&&!("getSenders"in i.RTCPeerConnection.prototype)&&"createDTMFSender"in i.RTCPeerConnection.prototype){let t=function(s,r){return{track:r,get dtmf(){return this._dtmf===void 0&&(r.kind==="audio"?this._dtmf=s.createDTMFSender(r):this._dtmf=null),this._dtmf},_pc:s}};if(!i.RTCPeerConnection.prototype.getSenders){i.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};let s=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addTrack=function(a,c){let l=s.apply(this,arguments);return l||(l=t(this,a),this._senders.push(l)),l};let r=i.RTCPeerConnection.prototype.removeTrack;i.RTCPeerConnection.prototype.removeTrack=function(a){r.apply(this,arguments);let c=this._senders.indexOf(a);c!==-1&&this._senders.splice(c,1)}}let e=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(r){this._senders=this._senders||[],e.apply(this,[r]),r.getTracks().forEach(o=>{this._senders.push(t(this,o))})};let n=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(r){this._senders=this._senders||[],n.apply(this,[r]),r.getTracks().forEach(o=>{let a=this._senders.find(c=>c.track===o);a&&this._senders.splice(this._senders.indexOf(a),1)})}}else if(typeof i=="object"&&i.RTCPeerConnection&&"getSenders"in i.RTCPeerConnection.prototype&&"createDTMFSender"in i.RTCPeerConnection.prototype&&i.RTCRtpSender&&!("dtmf"in i.RTCRtpSender.prototype)){let t=i.RTCPeerConnection.prototype.getSenders;i.RTCPeerConnection.prototype.getSenders=function(){let n=t.apply(this,[]);return n.forEach(s=>s._pc=this),n},Object.defineProperty(i.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function tp(i,t){if(t.version>=67||!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender&&i.RTCRtpReceiver))return;if(!("getStats"in i.RTCRtpSender.prototype)){let n=i.RTCPeerConnection.prototype.getSenders;n&&(i.RTCPeerConnection.prototype.getSenders=function(){let o=n.apply(this,[]);return o.forEach(a=>a._pc=this),o});let s=i.RTCPeerConnection.prototype.addTrack;s&&(i.RTCPeerConnection.prototype.addTrack=function(){let o=s.apply(this,arguments);return o._pc=this,o}),i.RTCRtpSender.prototype.getStats=function(){let o=this;return this._pc.getStats().then(a=>Jd(a,o.track,!0))}}if(!("getStats"in i.RTCRtpReceiver.prototype)){let n=i.RTCPeerConnection.prototype.getReceivers;n&&(i.RTCPeerConnection.prototype.getReceivers=function(){let r=n.apply(this,[]);return r.forEach(o=>o._pc=this),r}),ts(i,"track",s=>(s.receiver._pc=s.srcElement,s)),i.RTCRtpReceiver.prototype.getStats=function(){let r=this;return this._pc.getStats().then(o=>Jd(o,r.track,!1))}}if(!("getStats"in i.RTCRtpSender.prototype&&"getStats"in i.RTCRtpReceiver.prototype))return;let e=i.RTCPeerConnection.prototype.getStats;i.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof i.MediaStreamTrack){let s=arguments[0],r,o,a;return this.getSenders().forEach(c=>{c.track===s&&(r?a=!0:r=c)}),this.getReceivers().forEach(c=>(c.track===s&&(o?a=!0:o=c),c.track===s)),a||r&&o?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):r?r.getStats():o?o.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return e.apply(this,arguments)}}function Qg(i){i.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(o=>this._shimmedLocalStreams[o][0])};let t=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addTrack=function(o,a){if(!a)return t.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};let c=t.apply(this,arguments);return this._shimmedLocalStreams[a.id]?this._shimmedLocalStreams[a.id].indexOf(c)===-1&&this._shimmedLocalStreams[a.id].push(c):this._shimmedLocalStreams[a.id]=[a,c],c};let e=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(o){this._shimmedLocalStreams=this._shimmedLocalStreams||{},o.getTracks().forEach(l=>{if(this.getSenders().find(f=>f.track===l))throw new DOMException("Track already exists.","InvalidAccessError")});let a=this.getSenders();e.apply(this,arguments);let c=this.getSenders().filter(l=>a.indexOf(l)===-1);this._shimmedLocalStreams[o.id]=[o].concat(c)};let n=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[o.id],n.apply(this,arguments)};let s=i.RTCPeerConnection.prototype.removeTrack;i.RTCPeerConnection.prototype.removeTrack=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},o&&Object.keys(this._shimmedLocalStreams).forEach(a=>{let c=this._shimmedLocalStreams[a].indexOf(o);c!==-1&&this._shimmedLocalStreams[a].splice(c,1),this._shimmedLocalStreams[a].length===1&&delete this._shimmedLocalStreams[a]}),s.apply(this,arguments)}}function ep(i,t){if(!i.RTCPeerConnection)return;if(i.RTCPeerConnection.prototype.addTrack&&t.version>=65)return Qg(i);let e=i.RTCPeerConnection.prototype.getLocalStreams;i.RTCPeerConnection.prototype.getLocalStreams=function(){let h=e.apply(this);return this._reverseStreams=this._reverseStreams||{},h.map(f=>this._reverseStreams[f.id])};let n=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(h){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},h.getTracks().forEach(f=>{if(this.getSenders().find(d=>d.track===f))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[h.id]){let f=new i.MediaStream(h.getTracks());this._streams[h.id]=f,this._reverseStreams[f.id]=h,h=f}n.apply(this,[h])};let s=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(h){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},s.apply(this,[this._streams[h.id]||h]),delete this._reverseStreams[this._streams[h.id]?this._streams[h.id].id:h.id],delete this._streams[h.id]},i.RTCPeerConnection.prototype.addTrack=function(h,f){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");let u=[].slice.call(arguments,1);if(u.length!==1||!u[0].getTracks().find(_=>_===h))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(_=>_.track===h))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};let p=this._streams[f.id];if(p)p.addTrack(h),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{let _=new i.MediaStream([h]);this._streams[f.id]=_,this._reverseStreams[_.id]=f,this.addStream(_)}return this.getSenders().find(_=>_.track===h)};function r(l,h){let f=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(u=>{let d=l._reverseStreams[u],p=l._streams[d.id];f=f.replace(new RegExp(p.id,"g"),d.id)}),new RTCSessionDescription({type:h.type,sdp:f})}function o(l,h){let f=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(u=>{let d=l._reverseStreams[u],p=l._streams[d.id];f=f.replace(new RegExp(d.id,"g"),p.id)}),new RTCSessionDescription({type:h.type,sdp:f})}["createOffer","createAnswer"].forEach(function(l){let h=i.RTCPeerConnection.prototype[l],f={[l](){let u=arguments;return arguments.length&&typeof arguments[0]=="function"?h.apply(this,[p=>{let _=r(this,p);u[0].apply(null,[_])},p=>{u[1]&&u[1].apply(null,p)},arguments[2]]):h.apply(this,arguments).then(p=>r(this,p))}};i.RTCPeerConnection.prototype[l]=f[l]});let a=i.RTCPeerConnection.prototype.setLocalDescription;i.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?a.apply(this,arguments):(arguments[0]=o(this,arguments[0]),a.apply(this,arguments))};let c=Object.getOwnPropertyDescriptor(i.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(i.RTCPeerConnection.prototype,"localDescription",{get(){let l=c.get.apply(this);return l.type===""?l:r(this,l)}}),i.RTCPeerConnection.prototype.removeTrack=function(h){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!h._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(h._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let u;Object.keys(this._streams).forEach(d=>{this._streams[d].getTracks().find(_=>h.track===_)&&(u=this._streams[d])}),u&&(u.getTracks().length===1?this.removeStream(this._reverseStreams[u.id]):u.removeTrack(h.track),this.dispatchEvent(new Event("negotiationneeded")))}}function vu(i,t){!i.RTCPeerConnection&&i.webkitRTCPeerConnection&&(i.RTCPeerConnection=i.webkitRTCPeerConnection),i.RTCPeerConnection&&t.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(e){let n=i.RTCPeerConnection.prototype[e],s={[e](){return arguments[0]=new(e==="addIceCandidate"?i.RTCIceCandidate:i.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};i.RTCPeerConnection.prototype[e]=s[e]})}function np(i,t){t.version>102||ts(i,"negotiationneeded",e=>{let n=e.target;if(!((t.version<72||n.getConfiguration&&n.getConfiguration().sdpSemantics==="plan-b")&&n.signalingState!=="stable"))return e})}var bu={};Hc(bu,{shimAddTransceiver:()=>lp,shimCreateAnswer:()=>fp,shimCreateOffer:()=>up,shimGetDisplayMedia:()=>tx,shimGetParameters:()=>hp,shimGetStats:()=>sp,shimGetUserMedia:()=>Mu,shimOnTrack:()=>ip,shimPeerConnection:()=>Su,shimRTCDataChannel:()=>cp,shimReceiverGetStats:()=>op,shimRemoveStream:()=>ap,shimSenderGetStats:()=>rp});function Mu(i,t){let e=i&&i.navigator;if(!e.mediaDevices)return;let n=i&&i.MediaStreamTrack;if(e.getUserMedia=function(s,r,o){Bo("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),e.mediaDevices.getUserMedia(s).then(r,o)},!(t.version>55&&"autoGainControl"in e.mediaDevices.getSupportedConstraints())){let s=function(o,a,c){a in o&&!(c in o)&&(o[c]=o[a],delete o[a])},r=e.mediaDevices.getUserMedia.bind(e.mediaDevices);if(e.mediaDevices.getUserMedia=function(o){return typeof o=="object"&&typeof o.audio=="object"&&(o=JSON.parse(JSON.stringify(o)),s(o.audio,"autoGainControl","mozAutoGainControl"),s(o.audio,"noiseSuppression","mozNoiseSuppression")),r(o)},n&&n.prototype.getSettings){let o=n.prototype.getSettings;n.prototype.getSettings=function(){let a=o.apply(this,arguments);return s(a,"mozAutoGainControl","autoGainControl"),s(a,"mozNoiseSuppression","noiseSuppression"),a}}if(n&&n.prototype.applyConstraints){let o=n.prototype.applyConstraints;n.prototype.applyConstraints=function(a){return this.kind==="audio"&&typeof a=="object"&&(a=JSON.parse(JSON.stringify(a)),s(a,"autoGainControl","mozAutoGainControl"),s(a,"noiseSuppression","mozNoiseSuppression")),o.apply(this,[a])}}}}function tx(i,t){i.navigator.mediaDevices&&(i.navigator.mediaDevices&&"getDisplayMedia"in i.navigator.mediaDevices||(i.navigator.mediaDevices.getDisplayMedia=function(n){if(!(n&&n.video)){let s=new DOMException("getDisplayMedia without video constraints is undefined");return s.name="NotFoundError",s.code=8,Promise.reject(s)}return n.video===!0?n.video={mediaSource:t}:n.video.mediaSource=t,i.navigator.mediaDevices.getUserMedia(n)}))}function ip(i){typeof i=="object"&&i.RTCTrackEvent&&"receiver"in i.RTCTrackEvent.prototype&&!("transceiver"in i.RTCTrackEvent.prototype)&&Object.defineProperty(i.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function Su(i,t){typeof i!="object"||!(i.RTCPeerConnection||i.mozRTCPeerConnection)||(!i.RTCPeerConnection&&i.mozRTCPeerConnection&&(i.RTCPeerConnection=i.mozRTCPeerConnection),t.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(e){let n=i.RTCPeerConnection.prototype[e],s={[e](){return arguments[0]=new(e==="addIceCandidate"?i.RTCIceCandidate:i.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};i.RTCPeerConnection.prototype[e]=s[e]}))}function sp(i,t){if(typeof i!="object"||!(i.RTCPeerConnection||i.mozRTCPeerConnection)||t.version>=151)return;let e={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},n=i.RTCPeerConnection.prototype.getStats;i.RTCPeerConnection.prototype.getStats=function(){let[r,o,a]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):n.apply(this,[r||null]).then(c=>{if(t.version<53&&!o)try{c.forEach(l=>{l.type=e[l.type]||l.type})}catch(l){if(l.name!=="TypeError")throw l;c.forEach((h,f)=>{c.set(f,Object.assign({},h,{type:e[h.type]||h.type}))})}return c}).then(o,a)}}function rp(i){if(!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender)||i.RTCRtpSender&&"getStats"in i.RTCRtpSender.prototype)return;let t=i.RTCPeerConnection.prototype.getSenders;t&&(i.RTCPeerConnection.prototype.getSenders=function(){let s=t.apply(this,[]);return s.forEach(r=>r._pc=this),s});let e=i.RTCPeerConnection.prototype.addTrack;e&&(i.RTCPeerConnection.prototype.addTrack=function(){let s=e.apply(this,arguments);return s._pc=this,s}),i.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function op(i){if(!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender)||i.RTCRtpSender&&"getStats"in i.RTCRtpReceiver.prototype)return;let t=i.RTCPeerConnection.prototype.getReceivers;t&&(i.RTCPeerConnection.prototype.getReceivers=function(){let n=t.apply(this,[]);return n.forEach(s=>s._pc=this),n}),ts(i,"track",e=>(e.receiver._pc=e.srcElement,e)),i.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function ap(i){!i.RTCPeerConnection||"removeStream"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.removeStream=function(e){Bo("removeStream","removeTrack"),this.getSenders().forEach(n=>{n.track&&e.getTracks().includes(n.track)&&this.removeTrack(n)})})}function cp(i){i.DataChannel&&!i.RTCDataChannel&&(i.RTCDataChannel=i.DataChannel)}function lp(i,t){if(!(typeof i=="object"&&i.RTCPeerConnection)||t.version>=110)return;let e=i.RTCPeerConnection.prototype.addTransceiver;e&&(i.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let s=arguments[1]&&arguments[1].sendEncodings;s===void 0&&(s=[]),s=[...s];let r=s.length>0;r&&s.forEach(a=>{if("rid"in a&&!/^[a-z0-9]{0,16}$/i.test(a.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in a&&!(parseFloat(a.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in a&&!(parseFloat(a.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});let o=e.apply(this,arguments);if(r){let{sender:a}=o,c=a.getParameters();(!("encodings"in c)||c.encodings.length===1&&Object.keys(c.encodings[0]).length===0)&&(c.encodings=s,a.sendEncodings=s,this.setParametersPromises.push(a.setParameters(c).then(()=>{delete a.sendEncodings}).catch(()=>{delete a.sendEncodings})))}return o})}function hp(i,t){if(!(typeof i=="object"&&i.RTCRtpSender)||t.version>=110)return;let e=i.RTCRtpSender.prototype.getParameters;e&&(i.RTCRtpSender.prototype.getParameters=function(){let s=e.apply(this,arguments);return"encodings"in s||(s.encodings=[].concat(this.sendEncodings||[{}])),s})}function up(i,t){if(!(typeof i=="object"&&i.RTCPeerConnection)||t.version>=110)return;let e=i.RTCPeerConnection.prototype.createOffer;i.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>e.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):e.apply(this,arguments)}}function fp(i,t){if(!(typeof i=="object"&&i.RTCPeerConnection)||t.version>=110)return;let e=i.RTCPeerConnection.prototype.createAnswer;i.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>e.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):e.apply(this,arguments)}}var Tu={};Hc(Tu,{shimAudioContext:()=>yp,shimCallbacksAPI:()=>mp,shimConstraints:()=>ex,shimCreateOfferLegacy:()=>vp,shimGetUserMedia:()=>gp,shimLocalStreamsAPI:()=>dp,shimRTCIceServerUrls:()=>xp,shimRemoteStreamsAPI:()=>pp,shimTrackEventTransceiver:()=>_p});function dp(i){if(!(typeof i!="object"||!i.RTCPeerConnection)){if("getLocalStreams"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in i.RTCPeerConnection.prototype)){let t=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addStream=function(n){this._localStreams||(this._localStreams=[]),this._localStreams.includes(n)||this._localStreams.push(n),n.getAudioTracks().forEach(s=>t.call(this,s,n)),n.getVideoTracks().forEach(s=>t.call(this,s,n))},i.RTCPeerConnection.prototype.addTrack=function(n,...s){return s&&s.forEach(r=>{this._localStreams?this._localStreams.includes(r)||this._localStreams.push(r):this._localStreams=[r]}),t.apply(this,arguments)}}"removeStream"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.removeStream=function(e){this._localStreams||(this._localStreams=[]);let n=this._localStreams.indexOf(e);if(n===-1)return;this._localStreams.splice(n,1);let s=e.getTracks();this.getSenders().forEach(r=>{s.includes(r.track)&&this.removeTrack(r)})})}}function pp(i){if(!(typeof i!="object"||!i.RTCPeerConnection)&&("getRemoteStreams"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in i.RTCPeerConnection.prototype))){Object.defineProperty(i.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(e){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=e),this.addEventListener("track",this._onaddstreampoly=n=>{n.streams.forEach(s=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(s))return;this._remoteStreams.push(s);let r=new Event("addstream");r.stream=s,this.dispatchEvent(r)})})}});let t=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){let n=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(s){s.streams.forEach(r=>{if(n._remoteStreams||(n._remoteStreams=[]),n._remoteStreams.indexOf(r)>=0)return;n._remoteStreams.push(r);let o=new Event("addstream");o.stream=r,n.dispatchEvent(o)})}),t.apply(n,arguments)}}}function mp(i){if(typeof i!="object"||!i.RTCPeerConnection)return;let t=i.RTCPeerConnection.prototype,e=t.createOffer,n=t.createAnswer,s=t.setLocalDescription,r=t.setRemoteDescription,o=t.addIceCandidate;t.createOffer=function(l,h){let f=arguments.length>=2?arguments[2]:arguments[0],u=e.apply(this,[f]);return h?(u.then(l,h),Promise.resolve()):u},t.createAnswer=function(l,h){let f=arguments.length>=2?arguments[2]:arguments[0],u=n.apply(this,[f]);return h?(u.then(l,h),Promise.resolve()):u};let a=function(c,l,h){let f=s.apply(this,[c]);return h?(f.then(l,h),Promise.resolve()):f};t.setLocalDescription=a,a=function(c,l,h){let f=r.apply(this,[c]);return h?(f.then(l,h),Promise.resolve()):f},t.setRemoteDescription=a,a=function(c,l,h){let f=o.apply(this,[c]);return h?(f.then(l,h),Promise.resolve()):f},t.addIceCandidate=a}function gp(i){let t=i&&i.navigator;if(t.mediaDevices&&t.mediaDevices.getUserMedia){let e=t.mediaDevices,n=e.getUserMedia.bind(e);t.mediaDevices.getUserMedia=s=>n(ex(s))}!t.getUserMedia&&t.mediaDevices&&t.mediaDevices.getUserMedia&&(t.getUserMedia=function(n,s,r){t.mediaDevices.getUserMedia(n).then(s,r)}.bind(t))}function ex(i){return i&&i.video!==void 0?Object.assign({},i,{video:Zd(i.video)}):i}function xp(i){if(!i.RTCPeerConnection)return;let t=i.RTCPeerConnection;i.RTCPeerConnection=function(n,s){if(n&&n.iceServers){let r=[];for(let o=0;o<n.iceServers.length;o++){let a=n.iceServers[o];a.urls===void 0&&a.url?(Bo("RTCIceServer.url","RTCIceServer.urls"),a=JSON.parse(JSON.stringify(a)),a.urls=a.url,delete a.url,r.push(a)):r.push(n.iceServers[o])}n.iceServers=r}return new t(n,s)},i.RTCPeerConnection.prototype=t.prototype,"generateCertificate"in t&&Object.defineProperty(i.RTCPeerConnection,"generateCertificate",{get(){return t.generateCertificate}})}function _p(i){typeof i=="object"&&i.RTCTrackEvent&&"receiver"in i.RTCTrackEvent.prototype&&!("transceiver"in i.RTCTrackEvent.prototype)&&Object.defineProperty(i.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function vp(i){let t=i.RTCPeerConnection.prototype.createOffer;i.RTCPeerConnection.prototype.createOffer=function(n){if(n){typeof n.offerToReceiveAudio<"u"&&(n.offerToReceiveAudio=!!n.offerToReceiveAudio);let s=this.getTransceivers().find(o=>o.receiver.track.kind==="audio");n.offerToReceiveAudio===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):n.offerToReceiveAudio===!0&&!s&&this.addTransceiver("audio",{direction:"recvonly"}),typeof n.offerToReceiveVideo<"u"&&(n.offerToReceiveVideo=!!n.offerToReceiveVideo);let r=this.getTransceivers().find(o=>o.receiver.track.kind==="video");n.offerToReceiveVideo===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):n.offerToReceiveVideo===!0&&!r&&this.addTransceiver("video",{direction:"recvonly"})}return t.apply(this,arguments)}}function yp(i){typeof i!="object"||i.AudioContext||(i.AudioContext=i.webkitAudioContext)}var bp={};Hc(bp,{removeExtmapAllowMixed:()=>Au,shimAddIceCandidateNullOrEmpty:()=>gc,shimConnectionState:()=>Eu,shimMaxMessageSize:()=>pc,shimParameterlessSetLocalDescription:()=>xc,shimRTCIceCandidate:()=>dc,shimRTCIceCandidateRelayProtocol:()=>wu,shimSendThrowTypeError:()=>mc});var zo=vm(Sp());function dc(i){if(!i.RTCIceCandidate||i.RTCIceCandidate&&"foundation"in i.RTCIceCandidate.prototype)return;let t=i.RTCIceCandidate;i.RTCIceCandidate=function(n){if(typeof n=="object"&&n.candidate&&n.candidate.indexOf("a=")===0&&(n=JSON.parse(JSON.stringify(n)),n.candidate=n.candidate.substring(2)),n.candidate&&n.candidate.length){let s=new t(n),r=zo.default.parseCandidate(n.candidate);for(let o in r)o in s||Object.defineProperty(s,o,{value:r[o]});return s.toJSON=function(){return{candidate:s.candidate,sdpMid:s.sdpMid,sdpMLineIndex:s.sdpMLineIndex,usernameFragment:s.usernameFragment}},s}return new t(n)},i.RTCIceCandidate.prototype=t.prototype,ts(i,"icecandidate",e=>(e.candidate&&Object.defineProperty(e,"candidate",{value:new i.RTCIceCandidate(e.candidate),writable:"false"}),e))}function wu(i){!i.RTCIceCandidate||i.RTCIceCandidate&&"relayProtocol"in i.RTCIceCandidate.prototype||ts(i,"icecandidate",t=>{if(t.candidate){let e=zo.default.parseCandidate(t.candidate.candidate);e.type==="relay"&&(t.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[e.priority>>24])}return t})}function pc(i,t){if(!i.RTCPeerConnection||t.browser==="chrome"&&t.version>102||t.browser==="firefox"&&t.version>=113)return;"sctp"in i.RTCPeerConnection.prototype||Object.defineProperty(i.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});let e=function(a){if(!a||!a.sdp)return!1;let c=zo.default.splitSections(a.sdp);return c.shift(),c.some(l=>{let h=zo.default.parseMLine(l);return h&&h.kind==="application"&&h.protocol.indexOf("SCTP")!==-1})},n=function(a){let c=a.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(c===null||c.length<2)return-1;let l=parseInt(c[1],10);return l!==l?-1:l},s=function(a){let c=65536;return t.browser==="firefox"&&(t.version<57?a===-1?c=16384:c=2147483637:t.version<60?c=t.version===57?65535:65536:c=2147483637),c},r=function(a,c){let l=65536;t.browser==="firefox"&&t.version===57&&(l=65535);let h=zo.default.matchPrefix(a.sdp,"a=max-message-size:");return h.length>0?l=parseInt(h[0].substring(19),10):t.browser==="firefox"&&c!==-1&&(l=2147483637),l},o=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,t.browser==="chrome"&&t.version>=76){let{sdpSemantics:c}=this.getConfiguration();c==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(e(arguments[0])){let c=n(arguments[0]),l=s(c),h=r(arguments[0],c),f;l===0&&h===0?f=Number.POSITIVE_INFINITY:l===0||h===0?f=Math.max(l,h):f=Math.min(l,h);let u={};Object.defineProperty(u,"maxMessageSize",{get(){return f}}),this._sctp=u}return o.apply(this,arguments)}}function mc(i,t){if(!(i.RTCPeerConnection&&"createDataChannel"in i.RTCPeerConnection.prototype)||t.browser==="chrome"&&t.version>=149||t.browser==="firefox"&&t.version>60)return;function e(s,r){let o=s.send;s.send=function(){let c=arguments[0],l=c.length||c.size||c.byteLength;if(s.readyState==="open"&&r.sctp&&l>r.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+r.sctp.maxMessageSize+" bytes)");return o.apply(s,arguments)}}let n=i.RTCPeerConnection.prototype.createDataChannel;i.RTCPeerConnection.prototype.createDataChannel=function(){let r=n.apply(this,arguments);return e(r,this),r},ts(i,"datachannel",s=>(e(s.channel,s.target),s))}function Eu(i){if(!i.RTCPeerConnection||"connectionState"in i.RTCPeerConnection.prototype)return;let t=i.RTCPeerConnection.prototype;Object.defineProperty(t,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(t,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(e){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),e&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=e)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(e=>{let n=t[e];t[e]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=s=>{let r=s.target;if(r._lastConnectionState!==r.connectionState){r._lastConnectionState=r.connectionState;let o=new Event("connectionstatechange",s);r.dispatchEvent(o)}return s},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),n.apply(this,arguments)}})}function Au(i,t){if(!i.RTCPeerConnection||t.browser==="chrome"&&t.version>=71||t.browser==="safari"&&t._safariVersion>=13.1)return;let e=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(s){if(s&&s.sdp&&s.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){let r=s.sdp.split(`
`).filter(o=>o.trim()!=="a=extmap-allow-mixed").join(`
`);i.RTCSessionDescription&&s instanceof i.RTCSessionDescription?arguments[0]=new i.RTCSessionDescription({type:s.type,sdp:r}):s.sdp=r}return e.apply(this,arguments)}}function gc(i,t){if(!(i.RTCPeerConnection&&i.RTCPeerConnection.prototype))return;let e=i.RTCPeerConnection.prototype.addIceCandidate;!e||e.length===0||(i.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(t.browser==="chrome"&&t.version<78||t.browser==="firefox"&&t.version<68||t.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():e.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function xc(i,t){if(!(i.RTCPeerConnection&&i.RTCPeerConnection.prototype))return;let e=i.RTCPeerConnection.prototype.setLocalDescription;!e||e.length===0||(i.RTCPeerConnection.prototype.setLocalDescription=function(){let s=arguments[0]||{};if(typeof s!="object"||s.type&&s.sdp)return e.apply(this,arguments);if(s={type:s.type,sdp:s.sdp},!s.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":s.type="offer";break;default:s.type="answer";break}return s.sdp||s.type!=="offer"&&s.type!=="answer"?e.apply(this,[s]):(s.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(o=>e.apply(this,[o]))})}var zb=vm(Sp());function nx({window:i}={},t={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){let e=fc,n=Kg(i),s={browserDetails:n,commonShim:bp,extractVersion:ko,disableLog:Zg,disableWarnings:Jg,sdp:zb};switch(n.browser){case"chrome":if(!yu||!vu||!t.shimChrome)return e("Chrome shim is not included in this adapter release."),s;if(n.version===null)return e("Chrome shim can not determine version, not shimming."),s;e("adapter.js shimming chrome."),s.browserShim=yu,gc(i,n),xc(i,n),_u(i,n),Kd(i,n),vu(i,n),jd(i,n),ep(i,n),Qd(i,n),tp(i,n),np(i,n),dc(i,n),wu(i,n),Eu(i,n),pc(i,n),mc(i,n),Au(i,n);break;case"firefox":if(!bu||!Su||!t.shimFirefox)return e("Firefox shim is not included in this adapter release."),s;e("adapter.js shimming firefox."),s.browserShim=bu,gc(i,n),xc(i,n),Mu(i,n),Su(i,n),sp(i,n),ip(i,n),ap(i,n),rp(i,n),op(i,n),cp(i,n),lp(i,n),hp(i,n),up(i,n),fp(i,n),dc(i,n),Eu(i,n),pc(i,n),mc(i,n);break;case"safari":if(!Tu||!t.shimSafari)return e("Safari shim is not included in this adapter release."),s;e("adapter.js shimming safari."),s.browserShim=Tu,gc(i,n),xc(i,n),xp(i,n),vp(i,n),mp(i,n),dp(i,n),pp(i,n),_p(i,n),gp(i,n),yp(i,n),dc(i,n),wu(i,n),pc(i,n),mc(i,n),Au(i,n);break;default:e("Unsupported browser!");break}return s}var Gb=nx({window:typeof window>"u"?void 0:window}),Tp=Gb;function kr(i,t,e,n){Object.defineProperty(i,t,{get:e,set:n,enumerable:!0,configurable:!0})}var Ru=class{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=t=>{let e=[],n=t.byteLength,s=Math.ceil(n/this.chunkedMTU),r=0,o=0;for(;o<n;){let a=Math.min(n,o+this.chunkedMTU),c=t.slice(o,a),l={__peerData:this._dataCount,n:r,data:c,total:s};e.push(l),o=a,r++}return this._dataCount++,e}}};function Vb(i){let t=0;for(let s of i)t+=s.byteLength;let e=new Uint8Array(t),n=0;for(let s of i)e.set(s,n),n+=s.byteLength;return e}var wp=Tp.default||Tp,_c=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){let i=this.getBrowser(),t=this.getVersion();return this.supportedBrowsers.includes(i)?i==="chrome"?t>=this.minChromeVersion:i==="firefox"?t>=this.minFirefoxVersion:i==="safari"?!this.isIOS&&t>=this.minSafariVersion:!1:!1}getBrowser(){return wp.browserDetails.browser}getVersion(){return wp.browserDetails.version||0}isUnifiedPlanSupported(){let i=this.getBrowser(),t=wp.browserDetails.version||0;if(i==="chrome"&&t<this.minChromeVersion)return!1;if(i==="firefox"&&t>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let e,n=!1;try{e=new RTCPeerConnection,e.addTransceiver("audio"),n=!0}catch{}finally{e&&e.close()}return n}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},Hb=i=>!i||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(i),sx=()=>Math.random().toString(36).slice(2),ix={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"},Ep=class extends Ru{noop(){}blobToArrayBuffer(t,e){let n=new FileReader;return n.onload=function(s){s.target&&e(s.target.result)},n.readAsArrayBuffer(t),n}binaryStringToArrayBuffer(t){let e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n)&255;return e.buffer}isSecure(){return location.protocol==="https:"}constructor(...t){super(...t),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=ix,this.browser=_c.getBrowser(),this.browserVersion=_c.getVersion(),this.pack=Yd,this.unpack=qd,this.supports=(function(){let e={browser:_c.isBrowserSupported(),webRTC:_c.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!e.webRTC)return e;let n;try{n=new RTCPeerConnection(ix),e.audioVideo=!0;let s;try{s=n.createDataChannel("_PEERJSTEST",{ordered:!0}),e.data=!0,e.reliable=!!s.ordered;try{s.binaryType="blob",e.binaryBlob=!_c.isIOS}catch{}}catch{}finally{s&&s.close()}}catch{}finally{n&&n.close()}return e})(),this.validateId=Hb,this.randomToken=sx}},Zn=new Ep,Wb="PeerJS: ";var Ap=class{get logLevel(){return this._logLevel}set logLevel(t){this._logLevel=t}log(...t){this._logLevel>=3&&this._print(3,...t)}warn(...t){this._logLevel>=2&&this._print(2,...t)}error(...t){this._logLevel>=1&&this._print(1,...t)}setLogFunction(t){this._print=t}_print(t,...e){let n=[Wb,...e];for(let s in n)n[s]instanceof Error&&(n[s]="("+n[s].name+") "+n[s].message);t>=3?console.log(...n):t>=2?console.warn("WARNING",...n):t>=1&&console.error("ERROR",...n)}constructor(){this._logLevel=0}},se=new Ap,kp={},Xb=Object.prototype.hasOwnProperty,Wn="~";function Sc(){}Object.create&&(Sc.prototype=Object.create(null),new Sc().__proto__||(Wn=!1));function qb(i,t,e){this.fn=i,this.context=t,this.once=e||!1}function rx(i,t,e,n,s){if(typeof e!="function")throw new TypeError("The listener must be a function");var r=new qb(e,n||i,s),o=Wn?Wn+t:t;return i._events[o]?i._events[o].fn?i._events[o]=[i._events[o],r]:i._events[o].push(r):(i._events[o]=r,i._eventsCount++),i}function Cu(i,t){--i._eventsCount===0?i._events=new Sc:delete i._events[t]}function Fn(){this._events=new Sc,this._eventsCount=0}Fn.prototype.eventNames=function(){var t=[],e,n;if(this._eventsCount===0)return t;for(n in e=this._events)Xb.call(e,n)&&t.push(Wn?n.slice(1):n);return Object.getOwnPropertySymbols?t.concat(Object.getOwnPropertySymbols(e)):t};Fn.prototype.listeners=function(t){var e=Wn?Wn+t:t,n=this._events[e];if(!n)return[];if(n.fn)return[n.fn];for(var s=0,r=n.length,o=new Array(r);s<r;s++)o[s]=n[s].fn;return o};Fn.prototype.listenerCount=function(t){var e=Wn?Wn+t:t,n=this._events[e];return n?n.fn?1:n.length:0};Fn.prototype.emit=function(t,e,n,s,r,o){var a=Wn?Wn+t:t;if(!this._events[a])return!1;var c=this._events[a],l=arguments.length,h,f;if(c.fn){switch(c.once&&this.removeListener(t,c.fn,void 0,!0),l){case 1:return c.fn.call(c.context),!0;case 2:return c.fn.call(c.context,e),!0;case 3:return c.fn.call(c.context,e,n),!0;case 4:return c.fn.call(c.context,e,n,s),!0;case 5:return c.fn.call(c.context,e,n,s,r),!0;case 6:return c.fn.call(c.context,e,n,s,r,o),!0}for(f=1,h=new Array(l-1);f<l;f++)h[f-1]=arguments[f];c.fn.apply(c.context,h)}else{var u=c.length,d;for(f=0;f<u;f++)switch(c[f].once&&this.removeListener(t,c[f].fn,void 0,!0),l){case 1:c[f].fn.call(c[f].context);break;case 2:c[f].fn.call(c[f].context,e);break;case 3:c[f].fn.call(c[f].context,e,n);break;case 4:c[f].fn.call(c[f].context,e,n,s);break;default:if(!h)for(d=1,h=new Array(l-1);d<l;d++)h[d-1]=arguments[d];c[f].fn.apply(c[f].context,h)}}return!0};Fn.prototype.on=function(t,e,n){return rx(this,t,e,n,!1)};Fn.prototype.once=function(t,e,n){return rx(this,t,e,n,!0)};Fn.prototype.removeListener=function(t,e,n,s){var r=Wn?Wn+t:t;if(!this._events[r])return this;if(!e)return Cu(this,r),this;var o=this._events[r];if(o.fn)o.fn===e&&(!s||o.once)&&(!n||o.context===n)&&Cu(this,r);else{for(var a=0,c=[],l=o.length;a<l;a++)(o[a].fn!==e||s&&!o[a].once||n&&o[a].context!==n)&&c.push(o[a]);c.length?this._events[r]=c.length===1?c[0]:c:Cu(this,r)}return this};Fn.prototype.removeAllListeners=function(t){var e;return t?(e=Wn?Wn+t:t,this._events[e]&&Cu(this,e)):(this._events=new Sc,this._eventsCount=0),this};Fn.prototype.off=Fn.prototype.removeListener;Fn.prototype.addListener=Fn.prototype.on;Fn.prefixed=Wn;Fn.EventEmitter=Fn;kp=Fn;var Br={};kr(Br,"ConnectionType",()=>er);kr(Br,"PeerErrorType",()=>hn);kr(Br,"BaseConnectionErrorType",()=>Cp);kr(Br,"DataConnectionErrorType",()=>Bp);kr(Br,"SerializationType",()=>Uu);kr(Br,"SocketEventType",()=>tr);kr(Br,"ServerMessageType",()=>Un);var er=(function(i){return i.Data="data",i.Media="media",i})({}),hn=(function(i){return i.BrowserIncompatible="browser-incompatible",i.Disconnected="disconnected",i.InvalidID="invalid-id",i.InvalidKey="invalid-key",i.Network="network",i.PeerUnavailable="peer-unavailable",i.SslUnavailable="ssl-unavailable",i.ServerError="server-error",i.SocketError="socket-error",i.SocketClosed="socket-closed",i.UnavailableID="unavailable-id",i.WebRTC="webrtc",i})({}),Cp=(function(i){return i.NegotiationFailed="negotiation-failed",i.ConnectionClosed="connection-closed",i})({}),Bp=(function(i){return i.NotOpenYet="not-open-yet",i.MessageToBig="message-too-big",i})({}),Uu=(function(i){return i.Binary="binary",i.BinaryUTF8="binary-utf8",i.JSON="json",i.None="raw",i})({}),tr=(function(i){return i.Message="message",i.Disconnected="disconnected",i.Error="error",i.Close="close",i})({}),Un=(function(i){return i.Heartbeat="HEARTBEAT",i.Candidate="CANDIDATE",i.Offer="OFFER",i.Answer="ANSWER",i.Open="OPEN",i.Error="ERROR",i.IdTaken="ID-TAKEN",i.InvalidKey="INVALID-KEY",i.Leave="LEAVE",i.Expire="EXPIRE",i})({}),ox="1.5.5",Rp=class extends kp.EventEmitter{constructor(t,e,n,s,r,o=5e3){super(),this.pingInterval=o,this._disconnected=!0,this._messagesQueue=[];let a=t?"wss://":"ws://";this._baseUrl=a+e+":"+n+s+"peerjs?key="+r}start(t,e){this._id=t;let n=`${this._baseUrl}&id=${t}&token=${e}`;this._socket||!this._disconnected||(this._socket=new WebSocket(n+"&version="+ox),this._disconnected=!1,this._socket.onmessage=s=>{let r;try{r=JSON.parse(s.data),se.log("Server message received:",r)}catch{se.log("Invalid server message",s.data);return}this.emit(tr.Message,r)},this._socket.onclose=s=>{this._disconnected||(se.log("Socket closed.",s),this._cleanup(),this._disconnected=!0,this.emit(tr.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),se.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){se.log("Cannot send heartbeat, because socket closed");return}let t=JSON.stringify({type:Un.Heartbeat});this._socket.send(t),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){let t=[...this._messagesQueue];this._messagesQueue=[];for(let e of t)this.send(e)}send(t){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(t);return}if(!t.type){this.emit(tr.Error,"Invalid message");return}if(!this._wsOpen())return;let e=JSON.stringify(t);this._socket.send(e)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}},Pu=class{constructor(t){this.connection=t}startConnection(t){let e=this._startPeerConnection();if(this.connection.peerConnection=e,this.connection.type===er.Media&&t._stream&&this._addTracksToConnection(t._stream,e),t.originator){let n=this.connection,s={ordered:!!t.reliable},r=e.createDataChannel(n.label,s);n._initializeDataChannel(r),this._makeOffer()}else this.handleSDP("OFFER",t.sdp)}_startPeerConnection(){se.log("Creating RTCPeerConnection.");let t=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(t),t}_setupListeners(t){let e=this.connection.peer,n=this.connection.connectionId,s=this.connection.type,r=this.connection.provider;se.log("Listening for ICE candidates."),t.onicecandidate=o=>{!o.candidate||!o.candidate.candidate||(se.log(`Received ICE candidates for ${e}:`,o.candidate),r.socket.send({type:Un.Candidate,payload:{candidate:o.candidate,type:s,connectionId:n},dst:e}))},t.oniceconnectionstatechange=()=>{switch(t.iceConnectionState){case"failed":se.log("iceConnectionState is failed, closing connections to "+e),this.connection.emitError(Cp.NegotiationFailed,"Negotiation of connection to "+e+" failed."),this.connection.close();break;case"closed":se.log("iceConnectionState is closed, closing connections to "+e),this.connection.emitError(Cp.ConnectionClosed,"Connection to "+e+" closed."),this.connection.close();break;case"disconnected":se.log("iceConnectionState changed to disconnected on the connection with "+e);break;case"completed":t.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",t.iceConnectionState)},se.log("Listening for data channel"),t.ondatachannel=o=>{se.log("Received data channel");let a=o.channel;r.getConnection(e,n)._initializeDataChannel(a)},se.log("Listening for remote stream"),t.ontrack=o=>{se.log("Received remote stream");let a=o.streams[0],c=r.getConnection(e,n);if(c.type===er.Media){let l=c;this._addStreamToMediaConnection(a,l)}}}cleanup(){se.log("Cleaning up PeerConnection to "+this.connection.peer);let t=this.connection.peerConnection;if(!t)return;this.connection.peerConnection=null,t.onicecandidate=t.oniceconnectionstatechange=t.ondatachannel=t.ontrack=()=>{};let e=t.signalingState!=="closed",n=!1,s=this.connection.dataChannel;s&&(n=!!s.readyState&&s.readyState!=="closed"),(e||n)&&t.close()}async _makeOffer(){let t=this.connection.peerConnection,e=this.connection.provider;try{let n=await t.createOffer(this.connection.options.constraints);se.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await t.setLocalDescription(n),se.log("Set localDescription:",n,`for:${this.connection.peer}`);let s={sdp:n,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===er.Data){let r=this.connection;s={...s,label:r.label,reliable:r.reliable,serialization:r.serialization}}e.socket.send({type:Un.Offer,payload:s,dst:this.connection.peer})}catch(s){s!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(e.emitError(hn.WebRTC,s),se.log("Failed to setLocalDescription, ",s))}}catch(n){e.emitError(hn.WebRTC,n),se.log("Failed to createOffer, ",n)}}async _makeAnswer(){let t=this.connection.peerConnection,e=this.connection.provider;try{let n=await t.createAnswer();se.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await t.setLocalDescription(n),se.log("Set localDescription:",n,`for:${this.connection.peer}`),e.socket.send({type:Un.Answer,payload:{sdp:n,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(s){e.emitError(hn.WebRTC,s),se.log("Failed to setLocalDescription, ",s)}}catch(n){e.emitError(hn.WebRTC,n),se.log("Failed to create answer, ",n)}}async handleSDP(t,e){e=new RTCSessionDescription(e);let n=this.connection.peerConnection,s=this.connection.provider;se.log("Setting remote description",e);let r=this;try{await n.setRemoteDescription(e),se.log(`Set remoteDescription:${t} for:${this.connection.peer}`),t==="OFFER"&&await r._makeAnswer()}catch(o){s.emitError(hn.WebRTC,o),se.log("Failed to setRemoteDescription, ",o)}}async handleCandidate(t){se.log("handleCandidate:",t);try{await this.connection.peerConnection.addIceCandidate(t),se.log(`Added ICE candidate for:${this.connection.peer}`)}catch(e){this.connection.provider.emitError(hn.WebRTC,e),se.log("Failed to handleCandidate, ",e)}}_addTracksToConnection(t,e){if(se.log(`add tracks from stream ${t.id} to peer connection`),!e.addTrack)return se.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");t.getTracks().forEach(n=>{e.addTrack(n,t)})}_addStreamToMediaConnection(t,e){se.log(`add stream ${t.id} to media connection ${e.connectionId}`),e.addStream(t)}},Iu=class extends kp.EventEmitter{emitError(t,e){se.error("Error:",e),this.emit("error",new Pp(`${t}`,e))}},Pp=class extends Error{constructor(t,e){typeof e=="string"?super(e):(super(),Object.assign(this,e)),this.type=t}},Lu=class extends Iu{get open(){return this._open}constructor(t,e,n){super(),this.peer=t,this.provider=e,this.options=n,this._open=!1,this.metadata=n.metadata}},Np,yc=class yc extends Lu{get type(){return er.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(t,e,n){super(t,e,n),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||yc.ID_PREFIX+Zn.randomToken(),this._negotiator=new Pu(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(t){this.dataChannel=t,this.dataChannel.onopen=()=>{se.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{se.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(t){se.log("Receiving stream",t),this._remoteStream=t,super.emit("stream",t)}handleMessage(t){let e=t.type,n=t.payload;switch(t.type){case Un.Answer:this._negotiator.handleSDP(e,n.sdp),this._open=!0;break;case Un.Candidate:this._negotiator.handleCandidate(n.candidate);break;default:se.warn(`Unrecognized message type:${e} from peer:${this.peer}`);break}}answer(t,e={}){if(this._localStream){se.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=t,e&&e.sdpTransform&&(this.options.sdpTransform=e.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:t});let n=this.provider._getMessages(this.connectionId);for(let s of n)this.handleMessage(s);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}};Np=new WeakMap,ea(yc,Np,yc.ID_PREFIX="mc_");var Du=yc,Ip=class{constructor(t){this._options=t}_buildRequest(t){let e=this._options.secure?"https":"http",{host:n,port:s,path:r,key:o}=this._options,a=new URL(`${e}://${n}:${s}${r}${o}/${t}`);return a.searchParams.set("ts",`${Date.now()}${Math.random()}`),a.searchParams.set("version",ox),fetch(a.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{let t=await this._buildRequest("id");if(t.status!==200)throw new Error(`Error. Status:${t.status}`);return t.text()}catch(t){se.error("Error retrieving ID",t);let e="";throw this._options.path==="/"&&this._options.host!==Zn.CLOUD_HOST&&(e=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+e)}}async listAllPeers(){try{let t=await this._buildRequest("peers");if(t.status!==200){if(t.status===401){let e="";throw this._options.host===Zn.CLOUD_HOST?e="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":e="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+e)}throw new Error(`Error. Status:${t.status}`)}return t.json()}catch(t){throw se.error("Error retrieving list peers",t),new Error("Could not get list peers from the server."+t)}}},Up,Fp,Or=class Or extends Lu{get type(){return er.Data}constructor(t,e,n){super(t,e,n),this.connectionId=this.options.connectionId||Or.ID_PREFIX+sx(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new Pu(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(t){this.dataChannel=t,this.dataChannel.onopen=()=>{se.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=e=>{se.log(`DC#${this.connectionId} dc onmessage:`,e.data)},this.dataChannel.onclose=()=>{se.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(t){if(t?.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(t,e=!1){if(!this.open){this.emitError(Bp.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(t,e)}async handleMessage(t){let e=t.payload;switch(t.type){case Un.Answer:await this._negotiator.handleSDP(t.type,e.sdp);break;case Un.Candidate:await this._negotiator.handleCandidate(e.candidate);break;default:se.warn("Unrecognized message type:",t.type,"from peer:",this.peer);break}}};Up=new WeakMap,Fp=new WeakMap,ea(Or,Up,Or.ID_PREFIX="dc_"),ea(Or,Fp,Or.MAX_BUFFERED_AMOUNT=8388608);var Nu=Or,bc=class extends Nu{get bufferSize(){return this._bufferSize}_initializeDataChannel(t){super._initializeDataChannel(t),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",e=>this._handleDataMessage(e))}_bufferedSend(t){(this._buffering||!this._trySend(t))&&(this._buffer.push(t),this._bufferSize=this._buffer.length)}_trySend(t){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>Nu.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(t)}catch(e){return se.error(`DC#:${this.connectionId} Error when sending:`,e),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;let t=this._buffer[0];this._trySend(t)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(t){if(t?.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...t){super(...t),this._buffer=[],this._bufferSize=0,this._buffering=!1}},vc=class extends bc{close(t){super.close(t),this._chunkedData={}}constructor(t,e,n){super(t,e,n),this.chunker=new Ru,this.serialization=Uu.Binary,this._chunkedData={}}_handleDataMessage({data:t}){let e=qd(t),n=e.__peerData;if(n){if(n.type==="close"){this.close();return}this._handleChunk(e);return}this.emit("data",e)}_handleChunk(t){let e=t.__peerData,n=this._chunkedData[e]||{data:[],count:0,total:t.total};if(n.data[t.n]=new Uint8Array(t.data),n.count++,this._chunkedData[e]=n,n.total===n.count){delete this._chunkedData[e];let s=Vb(n.data);this._handleDataMessage({data:s})}}_send(t,e){let n=Yd(t);if(n instanceof Promise)return this._send_blob(n);if(!e&&n.byteLength>this.chunker.chunkedMTU){this._sendChunks(n);return}this._bufferedSend(n)}async _send_blob(t){let e=await t;if(e.byteLength>this.chunker.chunkedMTU){this._sendChunks(e);return}this._bufferedSend(e)}_sendChunks(t){let e=this.chunker.chunk(t);se.log(`DC#${this.connectionId} Try to send ${e.length} chunks...`);for(let n of e)this.send(n,!0)}},Lp=class extends bc{_handleDataMessage({data:t}){super.emit("data",t)}_send(t,e){this._bufferedSend(t)}constructor(...t){super(...t),this.serialization=Uu.None}},Dp=class extends bc{_handleDataMessage({data:t}){let e=this.parse(this.decoder.decode(t)),n=e.__peerData;if(n&&n.type==="close"){this.close();return}this.emit("data",e)}_send(t,e){let n=this.encoder.encode(this.stringify(t));if(n.byteLength>=Zn.chunkedMTU){this.emitError(Bp.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(n)}constructor(...t){super(...t),this.serialization=Uu.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}};var Op,Mc=class Mc extends Iu{get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){let t=Object.create(null);for(let[e,n]of this._connections)t[e]=n;return t}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(t,e){super(),this._serializers={raw:Lp,json:Dp,binary:vc,"binary-utf8":vc,default:vc},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let n;if(t&&t.constructor==Object?e=t:t&&(n=t.toString()),e={debug:0,host:Zn.CLOUD_HOST,port:Zn.CLOUD_PORT,path:"/",key:Mc.DEFAULT_KEY,token:Zn.randomToken(),config:Zn.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...e},this._options=e,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==Zn.CLOUD_HOST?this._options.secure=Zn.isSecure():this._options.host==Zn.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&se.setLogFunction(this._options.logFunction),se.logLevel=this._options.debug||0,this._api=new Ip(e),this._socket=this._createServerConnection(),!Zn.supports.audioVideo&&!Zn.supports.data){this._delayedAbort(hn.BrowserIncompatible,"The current browser does not support WebRTC");return}if(n&&!Zn.validateId(n)){this._delayedAbort(hn.InvalidID,`ID "${n}" is invalid`);return}n?this._initialize(n):this._api.retrieveId().then(s=>this._initialize(s)).catch(s=>this._abort(hn.ServerError,s))}_createServerConnection(){let t=new Rp(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return t.on(tr.Message,e=>{this._handleMessage(e)}),t.on(tr.Error,e=>{this._abort(hn.SocketError,e)}),t.on(tr.Disconnected,()=>{this.disconnected||(this.emitError(hn.Network,"Lost connection to server."),this.disconnect())}),t.on(tr.Close,()=>{this.disconnected||this._abort(hn.SocketClosed,"Underlying socket is already closed.")}),t}_initialize(t){this._id=t,this.socket.start(t,this._options.token)}_handleMessage(t){let e=t.type,n=t.payload,s=t.src;switch(e){case Un.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case Un.Error:this._abort(hn.ServerError,n.msg);break;case Un.IdTaken:this._abort(hn.UnavailableID,`ID "${this.id}" is taken`);break;case Un.InvalidKey:this._abort(hn.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case Un.Leave:se.log(`Received leave message from ${s}`),this._cleanupPeer(s),this._connections.delete(s);break;case Un.Expire:this.emitError(hn.PeerUnavailable,`Could not connect to peer ${s}`);break;case Un.Offer:{let r=n.connectionId,o=this.getConnection(s,r);if(o&&(o.close(),se.warn(`Offer received for existing Connection ID:${r}`)),n.type===er.Media){let c=new Du(s,this,{connectionId:r,_payload:n,metadata:n.metadata});o=c,this._addConnection(s,o),this.emit("call",c)}else if(n.type===er.Data){let c=new this._serializers[n.serialization](s,this,{connectionId:r,_payload:n,metadata:n.metadata,label:n.label,serialization:n.serialization,reliable:n.reliable});o=c,this._addConnection(s,o),this.emit("connection",c)}else{se.warn(`Received malformed connection type:${n.type}`);return}let a=this._getMessages(r);for(let c of a)o.handleMessage(c);break}default:{if(!n){se.warn(`You received a malformed message from ${s} of type ${e}`);return}let r=n.connectionId,o=this.getConnection(s,r);o&&o.peerConnection?o.handleMessage(t):r?this._storeMessage(r,t):se.warn("You received an unrecognized message:",t);break}}}_storeMessage(t,e){this._lostMessages.has(t)||this._lostMessages.set(t,[]),this._lostMessages.get(t).push(e)}_getMessages(t){let e=this._lostMessages.get(t);return e?(this._lostMessages.delete(t),e):[]}connect(t,e={}){if(e={serialization:"default",...e},this.disconnected){se.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(hn.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}let n=new this._serializers[e.serialization](t,this,e);return this._addConnection(t,n),n}call(t,e,n={}){if(this.disconnected){se.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(hn.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!e){se.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}let s=new Du(t,this,{...n,_stream:e});return this._addConnection(t,s),s}_addConnection(t,e){se.log(`add connection ${e.type}:${e.connectionId} to peerId:${t}`),this._connections.has(t)||this._connections.set(t,[]),this._connections.get(t).push(e)}_removeConnection(t){let e=this._connections.get(t.peer);if(e){let n=e.indexOf(t);n!==-1&&e.splice(n,1)}this._lostMessages.delete(t.connectionId)}getConnection(t,e){let n=this._connections.get(t);if(!n)return null;for(let s of n)if(s.connectionId===e)return s;return null}_delayedAbort(t,e){setTimeout(()=>{this._abort(t,e)},0)}_abort(t,e){se.error("Aborting!"),this.emitError(t,e),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(se.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(let t of this._connections.keys())this._cleanupPeer(t),this._connections.delete(t);this.socket.removeAllListeners()}_cleanupPeer(t){let e=this._connections.get(t);if(e)for(let n of e)n.close()}disconnect(){if(this.disconnected)return;let t=this.id;se.log(`Disconnect peer with ID:${t}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=t,this._id=null,this.emit("disconnected",t)}reconnect(){if(this.disconnected&&!this.destroyed)se.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)se.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(t=e=>{}){this._api.listAllPeers().then(e=>t(e)).catch(e=>this._abort(hn.ServerError,e))}};Op=new WeakMap,ea(Mc,Op,Mc.DEFAULT_KEY="peerjs");var Tc=Mc;var ax="grusfeber-r1-",cx="ABCDEFGHJKLMNPRSTUVWXYZ",zp=6,zr=i=>String(i??"").replace(/[^\p{L}\p{N} _.\-!]/gu,"").trim().slice(0,12),Gp=()=>Array.from({length:4},()=>cx[Math.floor(Math.random()*cx.length)]).join(""),wc=class{constructor(t){this.cb=t,this.con=new Map,this.me=0,this.dead=!1,this.next=1,this.rtt=new Map,this.vis=()=>{document.hidden||this.wake()},document.addEventListener("visibilitychange",this.vis),this.tick=setInterval(()=>this.beat(),1e3)}wake(){let t=this.peer;if(!this.dead&&t&&!t.destroyed&&t.disconnected)try{t.reconnect()}catch{}}open(t){let e=this.peer=t?new Tc(t):new Tc;return e.on("disconnected",()=>setTimeout(()=>this.wake(),1500)),e}again(t,e){clearTimeout(this.rt),this.rt=setTimeout(()=>{this.dead||t()},e)}host(t){this.isHost=!0,this.code=t;let e=this.open(ax+t);e.on("open",()=>this.cb.open?.()),e.on("error",n=>{this.dead||(n.type=="unavailable-id"?this.was?this.again(()=>{e.destroy(),this.host(this.code)},2500):(e.destroy(),this.host(Gp())):e.destroyed?this.again(()=>this.host(this.code),2500):n.type!="peer-unavailable"&&this.cb.trouble?.(n.type))}),e.on("open",()=>this.was=!0),e.on("connection",n=>{let s=this.next++;n.on("open",()=>{if(this.con.size>=zp-1){n.send({k:"full"}),setTimeout(()=>n.close(),500);return}n.seen=performance.now(),this.con.set(s,n),n.send({k:"you",id:s})}),n.on("data",o=>{if(!(!o||typeof o!="object"||!this.con.has(s))){if(n.seen=performance.now(),o.k=="po"){let a=performance.now()-o.t;a>=0&&a<5e3&&this.rtt.set(s,this.rtt.has(s)?this.rtt.get(s)*.7+a*.3:a);return}if(o.f=s,o.k=="s"||o.k=="h"||o.k=="fin")for(let[a,c]of this.con)a!=s&&(o.k!="h"||o.to==a)&&this.raw(c,o);(o.k!="h"||o.to===0)&&this.cb.msg(o)}});let r=()=>{this.con.get(s)===n&&(this.con.delete(s),this.rtt.delete(s),this.cb.left?.(s))};n.on("close",r),n.on("error",r),n.bye=r})}join(t){this.isHost=!1,this.code=t,this.t0=this.t0||performance.now();let e=this.open(),n=()=>{if(this.dead||this.up)return;let r=e.connect(ax+t,{reliable:!0,serialization:"json"});this.c=r;let o=setTimeout(()=>{!this.up&&!this.dead&&(r.close(),s())},9e3);r.on("open",()=>{clearTimeout(o),this.up=!0,r.seen=performance.now(),this.con.set(0,r),this.cb.open?.()}),r.on("data",c=>{if(!(!c||typeof c!="object"||this.dead)){if(r.seen=performance.now(),c.k=="pi"){this.raw(r,{k:"po",t:c.t});return}if(c.k=="you"){this.me=c.id;return}c.f==null&&(c.f=0),this.cb.msg(c)}});let a=()=>{this.up&&this.con.get(0)===r&&(this.con.clear(),this.cb.lost?.())};r.on("close",a),r.on("error",a),r.bye=a},s=()=>{if(!(this.dead||this.up)){if(performance.now()-this.t0>9e4){this.cb.fail?.();return}this.cb.wait?.(),this.again(()=>{if(e.destroyed){this.join(t);return}if(e.disconnected){this.wake(),this.again(n,1500);return}n()},2e3)}};e.on("open",n),e.on("error",r=>{!this.dead&&!this.up&&s()})}beat(){let t=performance.now();for(let[,e]of this.con)this.isHost&&this.raw(e,{k:"pi",t}),!document.hidden&&t-e.seen>3e4&&t-(this.lastBeat||t)<3e3&&e.bye?.();if(this.lastBeat&&t-this.lastBeat>3e3)for(let[,e]of this.con)e.seen=t;this.lastBeat=t}raw(t,e){if(t.open)try{t.send(e)}catch{}}send(t){for(let e of this.con.values())this.raw(e,t)}to(t,e){let n=this.con.get(t);n&&this.raw(n,e)}close(){if(this.dead)return;this.dead=!0,clearInterval(this.tick),clearTimeout(this.rt),document.removeEventListener("visibilitychange",this.vis);let t=this.peer;for(let e of this.con.values())try{e.close()}catch{}setTimeout(()=>t&&t.destroy(),200)}};var hx=new TextEncoder,lx=new TextDecoder,Fu=i=>{let t=hx.encode(i);return[t.length>>8,t.length&255,...t]},Ou=(i,t)=>{let e=[],n=t.length;do{let s=n%128;n=Math.floor(n/128),e.push(n?s|128:s)}while(n);return new Uint8Array([i,...e,...t])};function Vp(i,{pub:t=[],sub:e=null,quiet:n=700,ms:s=9e3}){return new Promise((r,o)=>{let a,c=new Uint8Array(0),l,h=!1,f=!e,u=[],d=[],p=new Map,_=y=>{if(!h){h=!0,clearTimeout(m),clearTimeout(l);try{a.send(Ou(224,[])),a.close()}catch{}y&&!u.length&&!f?o(y):r({sent:u,msgs:d,ok:f})}},m=setTimeout(()=>_(new Error("tidsavbrudd")),s),x=()=>{clearTimeout(l),f&&!p.size&&(l=setTimeout(()=>_(),e?n:0))};try{a=new WebSocket(i,"mqtt")}catch(y){_(y);return}a.binaryType="arraybuffer",a.onerror=()=>_(new Error("ingen kontakt")),a.onclose=()=>_(new Error("lukket")),a.onopen=()=>a.send(Ou(16,[...Fu("MQTT"),4,2,0,30,...Fu("gf"+Math.random().toString(36).slice(2,14))])),a.onmessage=y=>{let S=new Uint8Array(y.data),M=new Uint8Array(c.length+S.length);for(M.set(c),M.set(S,c.length),c=M;;){if(c.length<2)return;let C=0,b=1,g=1,v;do{if(b>=c.length)return;v=c[b++],C+=(v&127)*g,g*=128}while(v&128&&b<5);if(c.length<b+C)return;let A=c[0],w=c.slice(b,b+C);c=c.slice(b+C);let N=A>>4;if(N==2){if(w[1]){_(new Error("avvist"));return}let I=1;for(let[L,U]of t)p.set(++I,L),a.send(Ou(51,[...Fu(L),I>>8,I&255,...hx.encode(U)]));e&&a.send(Ou(130,[0,1,...Fu(e),0])),x()}else if(N==4){let I=w[0]<<8|w[1];p.has(I)&&(u.push(p.get(I)),p.delete(I)),x()}else if(N==9){if(f=w[2]!=128,!f){_(new Error("avvist"));return}x()}else if(N==3){let I=w[0]<<8|w[1],L=2+I+(A>>1&3?2:0);d.push([lx.decode(w.slice(2,2+I)),lx.decode(w.slice(L))]),x()}}}})}var Yb="grusfeber-k7q2m9",ux="wss://broker.hivemq.com:8884/mqtt",$b="https://raw.githubusercontent.com/hei-netizen/grusfeber/toppliste/liste.json",Wp=i=>String(i??"").replace(/[^\p{L}\p{N} _.\-!]/gu,"").trim().slice(0,12),Xp=i=>i&&typeof i.e=="string"&&/^[a-z]{3,12}\d{0,8}$/.test(i.e)&&Number.isFinite(i.t)&&i.t>30&&i.t<1500&&typeof i.d=="string"&&/^[a-z0-9]{8,24}$/.test(i.d)&&Wp(i.n).length>0;function Hp(i,t,e){if(!Xp(t))return!1;let n=i[t.e]||={},s=n[t.d],r=Wp(t.n),o=String(t.c||"").slice(0,8);if(!s)return n[t.d]={n:r,t:t.t,c:o,u:e},!0;let a=!1;return t.t<s.t&&(s.t=t.t,s.c=o,a=!0),e>s.u&&r!=s.n&&(s.n=r,a=!0),a&&(s.u=Math.max(s.u,e)),a}var Zb=async i=>(await Vp(ux,{sub:i+"/#"})).msgs.flatMap(([t,e])=>{try{let n=JSON.parse(e);return Xp(n)&&t==`${i}/${n.e}/${n.d}`?[[n,Math.min(+n.u||0,Date.now()/1e3+3600)]]:[]}catch{return[]}}),ku=class{constructor(t,e,n=Yb){this.ls=t,this.live=e,this.topic=n,this.L=t.get("liste",{}),this.id=t.get("enhet",null),/^[a-z0-9]{8,24}$/.test(this.id||"")||(this.id=[...crypto.getRandomValues(new Uint8Array(12))].map(s=>(s%36).toString(36)).join(""),t.set("enhet",this.id))}async hent(){let[t,e]=await Promise.all([fetch($b+"?"+Math.floor(Date.now()/6e4)).then(s=>s.ok?s.text():"").catch(()=>null),Zb(this.topic).catch(()=>null)]),n=null;try{t&&(n=JSON.parse(t).e)}catch{}if(n||e){n=n&&typeof n=="object"?n:{};for(let[s,r]of e||[])Hp(n,s,r);this.seen=structuredClone(n),this.L=n,this.ls.set("liste",n)}return this.ok=!!(n||e),this.ok}async send(t,e){if(!this.live||!t)return;let n=[],s=Math.floor(Date.now()/1e3);for(let[r,o]of e){let a={e:r,t:+(+o.t).toFixed(3),n:t,c:o.c,d:this.id,u:s};if(!Xp(a))continue;Hp(this.L,a,s);let c=this.seen?.[r]?.[this.id];(!c||c.t>a.t||c.n!=t)&&n.push([`${this.topic}/${r}/${this.id}`,JSON.stringify(a)])}if(this.ls.set("liste",this.L),!!n.length)try{let r=await Vp(ux,{pub:n});for(let[o,a]of n)if(r.sent.includes(o)){let c=JSON.parse(a);Hp(this.seen||={},c,s)}}catch{}}top(t,e=0){return Object.entries(this.L[t]||{}).map(([n,s])=>({...s,d:n,n:Wp(s.n)||"F\xF8rer"})).filter(n=>Number.isFinite(n.t)&&n.t>e).sort((n,s)=>n.t-s.t)}};var nr=new qe,qp=new qe,fx=new W(0,1,0),Bu=new qe,Yp=(i,t)=>Array.isArray(i)&&i.length==t&&i.every(Number.isFinite),zu=class{constructor(t,e,n,s){this.id=t,this.name=e,this.car=n,this.col=s,this.c=Nn[n],this.m=this.c.mass,this.I1=this.m*1.45,this.p=[0,0,0],this.v=[0,0,0],this.q=[0,0,0,1],this.yaw=0,this.R=new Float64Array(9),this.s=0,this.n=null,this.age=99,this.soft=0,this.hitT=-9,this.gh=!0,this.rot=0,this.delta=0,this.seq=-1e9,this.fin=null,this.model=Nr(n,!1,s),lu(this.model),this.wh=[0,1,2,3].map(()=>({vc:.07,rot:0})),this.model.root.visible=!1}packet(t){if(!Number.isFinite(t.t)||t.t<=this.seq||!Yp(t.p,3)||!Yp(t.q,4)||!Yp(t.v,3))return;let e=Math.hypot(...t.q);if(e<.5)return;this.seq=t.t;let n=!this.n;this.n={t:t.t,p:t.p,q:t.q.map(s=>s/e),v:t.v.map(s=>Dt(s,-90,90)),w:Dt(+t.w||0,-7,7)},this.s=+t.s||0,this.gh=!!t.g,this.delta=Dt(+t.d||0,-.7,.7),this.brk=!!t.b,this.age=0,(n||t.g&&this.dist()>6)&&this.snap()}dist(){return Math.hypot(this.n.p[0]-this.p[0],this.n.p[1]-this.p[1],this.n.p[2]-this.p[2])}snap(){this.p=[...this.n.p],this.v=[...this.n.v],this.q=[...this.n.q],this.yaw=this.n.w}step(t,e){let n=this.n;if(!n)return;this.age+=t;let s=Dt(e-n.t,0,.4),r=this.soft>0?2.5:11;this.soft-=t;let o=1-Math.exp(-r*t),a=0;if(this.age>.6)for(let d=0;d<3;d++)this.v[d]*=1-Math.min(1,t*3);for(let d=0;d<3;d++){let p=n.p[d]+n.v[d]*s;this.p[d]+=this.v[d]*t;let _=p-this.p[d];a+=_*_,this.p[d]+=_*o,this.age<.6&&(this.v[d]+=(n.v[d]-this.v[d])*o)}a>196&&this.snap(),qp.set(...n.q),Bu.setFromAxisAngle(fx,n.w*s),qp.premultiply(Bu),this.soft>0?(nr.set(...this.q),Bu.setFromAxisAngle(fx,this.yaw*t),nr.premultiply(Bu)):(nr.set(...this.q),this.yaw=n.w),nr.slerp(qp,o),this.q=[nr.x,nr.y,nr.z,nr.w];let[c,l,h,f]=this.q,u=this.R;u[0]=1-2*(l*l+h*h),u[2]=2*(c*h-l*f),u[6]=2*(c*h+l*f),u[7]=2*(l*h-c*f),u[8]=1-2*(c*c+l*l),this.rot+=(this.v[0]*u[6]+this.v[2]*u[8])/.33*t}get solid(){return this.n&&!this.gh&&this.age<1.2&&this.fin==null}draw(){let t=!!this.n&&this.age<8;if(this.model.root.visible=t,!!t){for(let e of this.wh)e.rot=this.rot;this.model.pose(this.p,this.q,this.wh,this.delta),this.model.red.emissiveIntensity=this.brk?4.2:.6}}};var pt=i=>document.querySelector(i),Xo="v2",On={get(i,t){try{let e=localStorage.getItem("grus."+i);return e==null?t:JSON.parse(e)}catch{return t}},set(i,t){try{localStorage.setItem("grus."+i,JSON.stringify(t))}catch{}}},ai=new URLSearchParams(location.search),ns=matchMedia("(pointer:coarse)").matches||ai.has("touch"),Gt=Object.assign({auto:ns,sound:!0,voice:!0,cam:0,car:"rev",stage:0,name:"",st:ns?"fin":"sone",sens:1,drift:!1},On.get("opt",{})),Li=()=>On.set("opt",Gt);ns&&!Gt.finSett&&(Gt.finSett=1,Gt.st="fin",Gt.sens=1);["fin","sone","hel","pil"].includes(Gt.st)||(Gt.st="sone");Gt.sens=Dt(+Gt.sens||1,.4,2);var Pc=ns||innerWidth<700,Jb={sh:Pc?1536:2048,tr:1,gr:Pc?.7:1,lod:Pc?.8:1},Kb=pt("#c"),ti=new Kh({canvas:Kb,antialias:!1,powerPreference:"high-performance",stencil:!1});ti.shadowMap.enabled=!0;ti.shadowMap.type=yr;ti.toneMapping=fi;ti.setClearColor(1054242);var ws=new fu(ti),De=new En(65,1,.25,1600),Le=new du;Le.on=Gt.sound;Le.voice=Gt.voice;var vx=Math.min(devicePixelRatio||1,Pc?1.8:1.75),mi=ai.has("lav")?.5:1;function Gu(){let i=innerWidth,t=innerHeight,e=vx*mi;ti.setPixelRatio(e),ti.setSize(i,t,!1),ws.size(Math.max(8,Math.round(i*e)),Math.max(8,Math.round(t*e))),De.aspect=i/t}function em(){let i=[...document.querySelectorAll("canvas[data-w]")];for(let t of i){let e=Math.min(3,devicePixelRatio||1);t.width=t.dataset.w*e,t.height=t.dataset.h*e,t.getContext("2d").setTransform(e,0,0,e,0,0)}}addEventListener("resize",()=>{Gu(),em(),Kt=="menu"?kc():At&&At.cur&&Ex(At.cur)});var _i=null,Qp=On.get("hint",0),$p=0,me,Jt,nt,Jn,Kn,jn,is;var We,Kt="load",At,Hr=0,Ve=[...Ws,tu(),Rg,Bd],de=null;Gt.bySett||(Gt.bySett=1,Gt.stage=Ve.length-1,Li());var yx=i=>[["Legende",i.est*.985,"#7fe3ff"],["Gull",i.est*1.07,"#ffcf33"],["S\xF8lv",i.est*1.2,"#d5dce6"],["Bronse",i.est*1.42,"#e0935a"]],Ic=()=>Xo+"."+We.id;function Mx(i,t){We===Ve[i]&&me&&!t||(We=Ve[i],de&&(de.clear(),de=null),me&&me.dispose(),Jt=We.open?Ig():Nd(We),me=new(We.open?pu:Uo)(Jt,Jb),document.body.classList.toggle("by",!!We.open),pt("#map").dataset.w=We.open?136:104,pt("#map").dataset.h=We.open?96:62,em(),ws.f.uniforms.ex.value=me.th.exp,ws.f.uniforms.sa.value=me.th.sat,ws.br.uniforms.th.value=We.open?1.05:me.th.night?.75:1.25,jn=new hu(me.scene),jn.m.uniforms.lit.value=me.th.night?.16:We.theme=="host"?.72:.95,is=new uu(me.scene,me.th.night?1841692:me.th.rut),Ho=new Zt(me.th.dust),We.open&&(de=new gu({car:()=>nt,W:me,tr:Jt,au:Le,ls:On,split:Qn,event:Wu,mob:Pc,mp:()=>J,live:()=>Kt=="race",place:wx,big(e,n){let s=pt("#cnt");s.textContent=e,s.className="",s.offsetWidth,s.className="pop liten "+n},count(){At.ct=3.6,At.last=4,Kt="count",xn(null)}})),Jn=null,Kn=null,me.miljo(ti),Zo(),ti.setRenderTarget(ws.a),ti.compile(me.scene,De),ti.setRenderTarget(null))}var Ho=new Zt,jb=new Zt(1,.42,.1),Sx=new Zt(.42,.33,.24),Qb=new Zt(.3,.3,.32),tT=new Zt(1,1,1.05),Vr,Vu;function eT(){let i=new vn,t=new ke({transparent:!0,depthWrite:!1,side:je,blending:ps,uniforms:{t:me.time,k:{value:0}},vertexShader:"varying float a;varying vec3 n,v;uniform float t,k;void main(){a=uv.y;vec3 p=position;float w=1.-a;p.xy*=1.+.25*sin(t*70.+w*9.)*w;p.xy+=vec2(sin(t*41.+w*7.),cos(t*53.+w*6.))*.05*w*w;p.z*=k*(.85+.2*sin(t*90.));vec4 q=modelViewMatrix*vec4(p,1.);n=normalMatrix*normal;v=-q.xyz;gl_Position=projectionMatrix*q;}",fragmentShader:"varying float a;varying vec3 n,v;uniform float k;void main(){float f=pow(abs(dot(normalize(n),normalize(v))),1.6);vec3 c=mix(vec3(2.6,.55,.08),vec3(7.,4.6,2.2),smoothstep(.25,.95,a*f+.15*a));gl_FragColor=vec4(c*f*smoothstep(0.,.55,a)*min(k*1.4,1.),1.);}"}),e=Jn.exhaust;for(let n of[1,-1]){let s=new ce(new Re(.075,.13,1.9,12,8,!0).translate(0,-.95,0).rotateX(Math.PI/2),t);s.position.set(e.x*n,e.y,e.z+.06),s.frustumCulled=!1,i.add(s)}return i.visible=!1,i.m=t,i}function Zo(){if(Jn&&me.scene.remove(Jn.root),Vr&&me.scene.remove(Vr),Jn=Nr(Gt.car,!1,J?Uc[gT(J.net.me)]:null),me.scene.add(Jn.root),Vu=eT(),Jn.root.add(Vu),Vr=new $a(16742954,0,9,1.6),me.scene.add(Vr),me.th.night){for(let i of[-1,1]){let t=new Ya(16773324,(i>0?95:42)*(We.open?.42:1),190,i>0?.4:.7,.9,.5);t.position.set(i*.5,.15,1.9),t.target.position.set(i*(i>0?-.6:.8),i>0?-.9:-1.6,i>0?24:14),Jn.root.add(t,t.target)}Jn.hl.emissiveIntensity=4}nt=new Zs(Jt,Nn[Gt.car]),nt.obst=me.obst,vi()}var Lc,Dc,nm,im,bx=0,Tx=0;function vi(){Lc=[...nt.p],Dc=[...nt.p],nm=[...nt.q],im=[...nt.q];for(let i of nt.wh)i.vc=i.c}var gi={},oi={st:0,gas:0,brk:0,hb:0,l:0,r:0,nos:0,ned:0},Ec=0;addEventListener("keydown",i=>{if(i.target.tagName=="INPUT"||document.body.classList.contains("edit"))return;let t=Nc.km;t[i.code]&&(gi[t[i.code]]=1,i.preventDefault()),!i.repeat&&(t[i.code]=="R"&&Kt=="race"&&Es(),t[i.code]=="C"&&sm(),t[i.code]=="E"&&de&&de.act(),(i.code=="Escape"||i.code=="KeyP")&&qo(),i.code=="Backspace"&&!_i&&!J&&(Kt=="race"||Kt=="done"||Kt=="count")&&ci(),i.code=="Enter"&&(Ko("#menu")?ci():Kt=="done"&&pt("#res").classList.contains("vis")&&pt("#again").click()))});addEventListener("keyup",i=>{Nc.km[i.code]&&(gi[Nc.km[i.code]]=0)});addEventListener("blur",()=>{for(let i in gi)gi[i]=0});{for(let i of["contextmenu","gesturestart","dblclick"])document.addEventListener(i,t=>t.preventDefault());document.addEventListener("touchmove",i=>{i.target.closest(".scroll")||i.preventDefault()},{passive:!1})}var dx={},Zp=0;function nT(i){Zp=0;let t=Math.max(gi.l||0,oi.l)-Math.max(gi.r||0,oi.r),e=gi.u||0,n=gi.d||0,s=!!gi.h,r=!1;t+=oi.st,e=Math.max(e,oi.gas),n=Math.max(n,oi.brk,oi.ned||0),s=s||!!oi.hb,oi.st&&(r=!0);let o=[...navigator.getGamepads?.()||[]].find(l=>l&&l.connected);if(o){let l=o.axes[0]||0;Math.abs(l)>.09&&(t-=Math.sign(l)*Math.pow((Math.abs(l)-.09)/.91,1.3/Gt.sens),r=!0),e=Math.max(e,o.buttons[7]?.value||0),n=Math.max(n,o.buttons[6]?.value||0),s=s||o.buttons[0]?.pressed;let h=(f,u)=>{let d=o.buttons[f]?.pressed;d&&!dx[f]&&u(),dx[f]=d};h(3,()=>Kt=="race"&&Es()),h(4,sm),h(1,()=>de&&de.act()),o.buttons[2]?.pressed&&(Zp=1),h(9,()=>J?qo():Ko("#menu")||Kt=="done"?ci():Kt!="menu"&&qo())}let a=ns&&Gt.st=="fin";ns&&(Gt.auto||a)&&Kt=="race"&&n<.1&&(e=1),t=Dt(t,-1,1);let c=r?16:(t==0||t*Ec<0?9:4.6)*Gt.sens;return Ec+=Dt(t-Ec,-c*i,c*i),{steer:Ec,thr:e,brk:n,hb:s,drift:Gt.drift,fing:a&&!s?Ec:null,nos:de&&(gi.n||oi.nos||Zp)&&de.nos>.02&&e>.2?de.use=!0:(de&&(de.use=!1),!1)}}var un=(()=>{let i=new URLSearchParams(location.hash.slice(1)),t=parseFloat(i.get("t"));return!i.get("e")||!(t>10&&t<2e3)?null:{e:i.get("e"),t,n:(i.get("n")||"Noen").slice(0,16)}})();function xn(i){for(let t of document.querySelectorAll(".scr"))t.classList.toggle("vis",t.id==i);document.body.dataset.mode=Kt}function ci(){if(Le.start(),Qp<2&&ns&&Gt.st!="pil"&&(pt("#hint").textContent=Gt.st=="fin"?Gt.finSnu?"Dra dit du vil svinge":"Dra h\xF8yre = bilen svinger venstre":Gt.st=="hel"?"Dra hvor som helst for \xE5 styre":"Dra her for \xE5 styre",pt("#hint").classList.add("vis")),window.speechSynthesis&&!ci.v){ci.v=1,speechSynthesis.getVoices();try{let i=new SpeechSynthesisUtterance(" ");i.volume=0,speechSynthesis.speak(i)}catch{}}me.restore(),is.clear(),nt.reset(Jt.start-6),J&&ST(),nt.ev.length=0,vi(),Me=null,Kt="count",At={t:0,g:0,sp:[],ni:0,rec:[],ct:3.6,last:4,resets:0,ghost:J?null:On.get(Ic()+".gh",null),stuck:0},Kn&&(me.scene.remove(Kn.root),Kn=null),At.ghost&&(Kn=Nr(At.ghost.c in Nn?At.ghost.c:"rev",!0),me.scene.add(Kn.root),Kn.root.visible=!1),pt("#gateTot").textContent=Jt.gates.length,pt("#gate").textContent=0,pt("#split").className="",Jo(),de&&de.start(),xn(null)}function wx(i){if(!i){let t=Jt.near(nt.p[0],nt.p[2]),e=Math.cos(t.th)*nt.R[8]+Math.sin(t.th)*nt.R[6]<0?Math.PI:0;i=[t.x,t.z,t.th+e]}de.set(nt,...i),de.trail.length=0,vi(),Me=null,At.stuck=0,is.last=[null,null,null,null]}function Es(){if(Jt.open){wx(),At.resets++,J&&(J.gh=2.5);return}nt.reset(Math.min(Jt.N-2,Math.max(Jt.start-6,Math.round(At.maxS||nt.s)-4))),vi(),Me=null,At.resets++,At.stuck=0,J&&(J.gh=2.5),is.last=[null,null,null,null]}function qo(){if(J){At&&Kt!="menu"&&Kt!="done"&&xn(Ko("#pause")?null:"pause");return}Kt=="race"||Kt=="count"?(At.prev=Kt,Kt="pause",xn("pause"),Le.frame(nt,0,.1,!0)):Kt=="pause"&&(Kt=At.prev,xn(null))}document.addEventListener("visibilitychange",()=>{document.hidden?(!J&&(Kt=="race"||Kt=="count")&&qo(),Le.x&&Le.x.suspend()):Le.x&&Le.x.resume()});function Qn(i,t){let e=pt("#split");e.textContent=i,e.className="vis "+t,clearTimeout(Qn.t),Qn.t=setTimeout(()=>e.className="",2600)}var iT=["","h\xE5rn\xE5l","to","tre","fire","fem","seks"];function Ex(i){let t=pt("#note");t.className="vis",pt("#nTxt").textContent=i.jump?i.big?"STORT HOPP":"HOPP":(i.dir>0?"VENSTRE ":"H\xD8YRE ")+(i.g==1?"H\xC5RN\xC5L":i.g),pt("#nSub").textContent=i.long?"LANG":"",pt("#note").style.setProperty("--nc",i.jump?"#ff5a1f":["","#e5243b","#ff5a1f","#ff9d1f","#ffd21f","#a8d83a","#55c878"][i.g]);let e=pt("#nIco").getContext("2d");if(e.clearRect(0,0,44,44),e.lineWidth=6,e.lineCap="round",e.lineJoin="round",e.strokeStyle="#10151f",e.beginPath(),i.jump)e.moveTo(5,34),e.quadraticCurveTo(20,30,26,14),e.moveTo(32,34),e.lineTo(40,34),e.moveTo(17,15),e.lineTo(26,13),e.lineTo(30,22);else{let n=[0,2.6,1.75,1.35,1,.65,.38][i.g],s=-i.dir,r=22-s*7,o=40,a=0;e.moveTo(r,o),o-=9,e.lineTo(r,o);for(let h=0;h<12;h++)a+=n/12,r+=Math.sin(a)*s*2.1,o-=Math.cos(a)*2.1,e.lineTo(r,o);let c=Math.sin(a)*s,l=-Math.cos(a);e.moveTo(r-c*7-l*7,o-l*7+c*7),e.lineTo(r+c*2,o+l*2),e.lineTo(r-c*7+l*7,o-l*7-c*7)}e.stroke()}function Jo(){pt("#note").className=""}function sT(){if(J){AT();return}Kt="done";let i=At.t,t=On.get(Ic()+".pb",null),e=!t||i<t.t;e&&(On.set(Ic()+".pb",{t:i,sp:At.sp,c:Gt.car}),On.set(Ic()+".gh",{c:Gt.car,r:At.rec}));let n=yx(Jt),s=n.findIndex(o=>i<=o[1]);pt("#rMed").textContent=s<0?"I M\xC5L":n[s][0].toUpperCase(),pt("#rMed").style.color=s<0?"#fff6e8":n[s][2],pt("#rTime").textContent=nn(i),pt("#rName").textContent=We.name+" \xB7 "+Ms[Gt.car].name,pt("#rPb").textContent=e?t?"Ny personlig rekord! "+(i-t.t).toFixed(3)+" s":"F\xF8rste tid satt. Sp\xF8kelsesbilen venter p\xE5 deg.":"Rekorden din: "+nn(t.t)+" (+"+(i-t.t).toFixed(3)+")";let r=s<0?3:s-1;if(pt("#rNext").textContent=r>=0?`Neste: ${n[r][0]} p\xE5 ${nn(n[r][1])}`:"Du slo alle tidene v\xE5re.",un&&un.e==We.id&&(pt("#rNext").textContent=i<un.t?`Du slo ${un.n} med ${(un.t-i).toFixed(3)} s!`:`${un.n} leder med ${(i-un.t).toFixed(3)} s`),pt("#again").textContent="KJ\xD8R IGJEN",pt("#bShare").style.display="",_i){_i.t.push(i);let o=_i.t.reduce((c,l)=>c+l,0),a=_i.t.length;if(pt("#bShare").style.display="none",pt("#rName").textContent=`Etappe ${a} av ${Ws.length} \xB7 ${We.name}`,a<Ws.length)pt("#rNext").textContent="Samlet tid: "+nn(o),pt("#again").textContent="NESTE: "+Ve[a].name.toUpperCase();else{let c=On.get(Xo+".rally5",null),l=!c||o<c;l&&On.set(Xo+".rally5",o),pt("#rMed").textContent="RALLY FULLF\xD8RT",pt("#rTime").textContent=nn(o),pt("#rPb").textContent=l?c?"Ny rekord for hele rallyet! "+(o-c).toFixed(3)+" s":"F\xF8rste samlede tid satt.":"Rekorden din: "+nn(c),pt("#rNext").textContent="Siste etappe: "+nn(i),pt("#again").textContent="FERDIG"}}mT(),pt("#rMeds").innerHTML=n.slice().reverse().map(o=>`<i style="--c:${o[2]}" class="${i<=o[1]?"on":""}"><b></b>${o[0]}<span>${nn(o[1]).slice(0,-2)}</span></i>`).join(""),Le.gate(!0),e&&setTimeout(()=>Le.tone(1568,.5,.14),260),setTimeout(()=>{Kt=="done"&&xn("res")},1500),xn(null),Jo()}async function rT(){let i=Gt.name||prompt("Navnet ditt p\xE5 utfordringen?","")||"";i=i.replace(/[<>&"]/g,"").slice(0,16),Gt.name=i,Li();let t=location.origin+location.pathname+"#"+new URLSearchParams({e:We.id,t:At.t.toFixed(3),n:i||"Noen"}),e=`Jeg kj\xF8rte ${We.name} p\xE5 ${nn(At.t)} i Grusfeber. Sl\xE5r du den?`;try{if(navigator.share){await navigator.share({title:"Grusfeber",text:e,url:t});return}}catch(n){if(n.name=="AbortError")return}try{await navigator.clipboard.writeText(e+" "+t),pt("#bShare").textContent="Lenken er kopiert"}catch{prompt("Kopier lenken:",t)}}var Rc=0,sr=0,es=0,Xn={steer:0,thr:0,brk:0,hb:!1},Ts=1/120;function Ax(i){let t;Kt=="menu"?(t=de?de.demo(nt):Rr(nt,.86),Hr+=i,((de?de.demoS:nt.s)>Jt.finish-40||rm()||nt.flip>2||Math.abs(nt.lat)>26||Hr>6&&nt.speed<1.5)&&(nt.reset(Jt.start+20),de&&(de.demoS=Jt.start+20),vi(),Hr=0,Me=null)):Kt=="count"?t={steer:0,thr:Math.max(gi.u||0,oi.gas),brk:1,hb:!0}:Kt=="done"?(t=Rr(nt,.5),nt.s>Jt.finish+70&&(t.thr=0,t.brk=nt.vf>1?.8:0,t.hb=!0)):t=ai.has("bot")?Rr(nt,+ai.get("bot")||1):nT(i),Xn=t,Rc+=i;let e=0;for(;Rc>=Ts&&e<13;){if(Rc-=Ts,e++,Lc=[...nt.p],nm=[...nt.q],bx=nt.delta,Kt=="count"){let n=[...nt.p];nt.step(Ts,{steer:0,thr:0,brk:1,hb:!0}),nt.p[0]=n[0],nt.p[2]=n[2],nt.v[0]=nt.v[2]=0,nt.w[1]=0,nt.rpm=bn(nt.rpm,t.thr>.3?6200:1300,6,Ts),nt.gear=1}else nt.step(Ts,t);J&&At&&bT(),de&&At&&de.step(Ts),Dc=[...nt.p],im=[...nt.q],Tx=nt.delta,Kt=="race"&&!J&&(At.t+=Ts);for(let n of nt.ev)Wu(n);nt.ev.length=0}e==13&&(Rc=0)}function Wu(i){let t=Kt=="menu",e=Array.isArray(i)?i[0]:i;if(e=="back"||e=="lift"&&Math.random()<.65)sr=.13,t||Le.back(),e=="lift"&&!t&&Le.blow();else if(e=="lift"||e=="up")t||(Le.blow(),e=="up"&&Le.burst("bandpass",700,1,.12,.06));else if(e=="land"){es=Math.max(es,i[1]*.5),t||Le.thud(Dt(i[2]/7+i[1]*.3,.1,1));for(let n=0;n<14;n++){let s=nt.wh[n%4];jn.emit(s.cx||nt.p[0],(s.cy||nt.p[1]-.5)+.1,s.cz||nt.p[2],nt.v[0]*.3+ze(3),1+ze(1),nt.v[2]*.3+ze(3),.7,2.4,.9,me.th.dustA,Ho)}}else if(e=="hit")es=Math.max(es,i[1]*.6),t||Le.thud(i[1]);else if(e=="crash"){es=Math.max(es,.25+i[1]),t||Le.crash(Dt(i[1]*1.3+.1,0,1));for(let n=0;n<8;n++)jn.emit(nt.p[0]+nt.R[6]*1.8,nt.p[1],nt.p[2]+nt.R[8]*1.8,ze(5),2+ze(2),ze(5),.12,0,.8,1,Sx,0,1,12);navigator.vibrate&&!t&&navigator.vibrate(40)}else if(e=="soft"){me.hit(i[1],nt.v),t||Le.thud(.3);let n=i[1];if(n.kind=="ball")for(let s=0;s<12;s++)jn.emit(n.x,n.y+.6,n.z,nt.v[0]*.4+ze(5),2+ze(2),nt.v[2]*.4+ze(5),.16,0,1,1,new Zt(14269034),0,1,9)}}var ze=i=>(Math.random()-.5)*2*i,Jp=0;function Cx(i){let t=nt.speed;Jp+=i;let e=Jp>1/70;e&&(Jp=0);for(let l=0;l<4;l++){let h=nt.wh[l],f=We.theme=="vinter";if(h.on&&t>2){let u=Dt(h.slip*1.1+.12*Qt(t,8,30),0,1);is.add(l,h.cx,h.cy+.035,h.cz,h.road?Dt(.16+h.slip*.7,0,.75)*(f?.6:1):.22),e&&(l>1||h.slip>.3)&&Math.random()<u+.55*Qt(t,6,20)&&jn.emit(h.cx-nt.R[6]*.3,h.cy+.12,h.cz-nt.R[8]*.3,nt.v[0]*.18+ze(.9),.5+Math.random()*1.1,nt.v[2]*.18+ze(.9),.35,1.7+u*2.2,.7+Math.random()*.8,me.th.dustA*(.42+u*.75)*(Kt=="menu"?.4:1),Ho),e&&h.slip>.25&&Math.random()<h.slip*.8&&jn.emit(h.cx,h.cy+.08,h.cz,-nt.R[6]*(2+Math.random()*5)*.6+nt.v[0]*.45+ze(1.6),1.6+Math.random()*2.6,-nt.R[8]*(2+Math.random()*5)*.6+nt.v[2]*.45+ze(1.6),.055,0,.6,1,f?Ho:Sx,0,1,10),e&&l>1&&Xn.fing!=null&&Math.abs(nt.beta)>.16&&Math.random()<.75&&jn.emit(h.cx,h.cy+.15,h.cz,nt.v[0]*.12+ze(1.1),.6+Math.random()*1.3,nt.v[2]*.12+ze(1.1),.4,2.3+Math.abs(nt.beta)*1.8,.8+Math.random()*.7,.62*Qt(Math.abs(nt.beta),.1,.35),h.road?tT:Ho)}else is.add(l,0,0,0,0)}let n=nt.R,s=Jn.exhaust,r=nt.p[0]+n[0]*s.x+n[3]*s.y+n[6]*s.z,o=nt.p[1]+n[1]*s.x+n[4]*s.y+n[7]*s.z,a=nt.p[2]+n[2]*s.x+n[5]*s.y+n[8]*s.z;if(sr>0){sr-=i;for(let l=0;l<3;l++)jn.emit(r,o,a,nt.v[0]-n[6]*(3+Math.random()*5)+ze(.4),nt.v[1]+ze(.4),nt.v[2]-n[8]*(3+Math.random()*5)+ze(.4),.2+Math.random()*.14,-.6,.09+Math.random()*.06,1,jb,5+Math.random()*4);if(Vr.position.set(r-n[6]*.5,o+.15,a-n[8]*.5),Vr.intensity=me.th.night?42:26,sr<=0)for(let l=0;l<2;l++)jn.emit(r,o,a,nt.v[0]*.5,.6,nt.v[2]*.5,.2,1.4,.5,.25,Qb)}else Vr.intensity=0;jn.update(i);let c=Vu.m.uniforms.k;c.value=bn(c.value,de&&de.use?1:sr>0?.45:0,sr>0?22:14,i),Vu.visible=c.value>.03}var Me=null,px=0,oT=[[6.2,2.05,1.05,0],[8.2,3,1.2,0],[0,0,0,1]];function sm(){Gt.cam=(Gt.cam+1)%3,Me=null,Li()}var Gr=new qe,Rx=new qe,tm=new W,Go=new W;function aT(i,t,e){let n=De.aspect<1,s=new W(0,0,1).applyQuaternion(e),r=nt.speed,o=s.x,a=s.z;if(r>5){let f=Math.hypot(nt.v[0],nt.v[2])||1,u=.5*Qt(r,5,14)*Qt(nt.vf/r,-.1,.5);o=Ee(o,nt.v[0]/f,u),a=Ee(a,nt.v[2]/f,u)}let c=Math.atan2(o,a);if(Xn.fing!=null&&r>2){let f=Math.atan2(s.x,s.z),u=Math.atan2(nt.v[0],nt.v[2])-f;u=Math.atan2(Math.sin(u),Math.cos(u)),c=f+Dt(u,-.85,.85)*Qt(Math.PI-Math.abs(u),0,.7)*Qt(r,2,8)}if(Kt=="menu"){let f=performance.now()/1e3*.16;Me=null;let u=5.6+(n?1.3:0),d=t.x+Math.sin(c+2.6+Math.sin(f)*1.1)*u,p=t.z+Math.cos(c+2.6+Math.sin(f)*1.1)*u,_=Math.max(Ge(Jt,d,p)+.55,t.y+.75+Math.sin(f*1.7)*.35);Tn.x=Tn.i?bn(Tn.x,d,7,i):d,Tn.y=Tn.i?bn(Tn.y,_,5,i):_,Tn.z=Tn.i?bn(Tn.z,p,7,i):p,Tn.i=1;let m=Tn.x-t.x,x=Tn.z-t.z,y=Math.hypot(m,x);y>u*1.25&&(Tn.x=t.x+m/y*u*1.25,Tn.z=t.z+x/y*u*1.25),De.position.set(Tn.x,Tn.y,Tn.z),Go.set(t.x,t.y+(n?-.35:.15),t.z),De.up.set(0,1,0),De.lookAt(Go),De.fov=n?62:44,n||De.setViewOffset(1e3,1e3,innerHeight<=520?190:-150,0,1e3,1e3),De.updateProjectionMatrix();return}Tn.i=0,De.view&&De.clearViewOffset();let l=oT[Gt.cam];if(l[3])tm.set(0,.78,.2).applyQuaternion(e).add(t),De.position.copy(tm),Go.set(0,.35,12).applyQuaternion(e).add(t),De.up.set(0,1,0).lerp(new W(0,1,0).applyQuaternion(e),.6).normalize(),De.lookAt(Go),De.fov=(n?80:66)+Qt(r,10,50)*10;else{let f=Math.asin(Dt(s.y,-.6,.6));Me||(Me={yaw:c,y:t.y,pit:f,d:l[0]+(n?2.5:0),roll:0,fv:0});let u=c-Me.yaw;u=Math.atan2(Math.sin(u),Math.cos(u)),Me.yaw+=u*(1-Math.exp(-6.2*i)),Me.y=bn(Me.y,t.y,nt.air>.05?7:15,i),Me.pit=bn(Me.pit,f,3.2,i);let d=Xn.thr-Xn.brk*1.3,p=l[0]+(n?2.5:0);if(Me.d=bn(Me.d,p+d*.32+Qt(r,8,48)*.5,2.6,i),Me.roll=bn(Me.roll,Dt(u*.35,-.05,.05),4,i),de)for(let M=0;M<12&&Jt.inside(t.x-Math.sin(Me.yaw)*(Me.d+.4),t.z-Math.cos(Me.yaw)*(Me.d+.4),t.y+2,.35);M++)Me.d=Math.max(2.4,Me.d-.5);let _=Me.d,m=l[1]+(n?.75:0)-Math.sin(Me.pit)*_*.75,x=t.x-Math.sin(Me.yaw)*_,y=t.z-Math.cos(Me.yaw)*_,S=Me.y+m;S=Math.max(S,Ge(Jt,x,y)+.75),De.position.set(x,S,y),Go.set(t.x+Math.sin(Me.yaw)*4,Me.y+l[2]-(n?.55:0)+Math.sin(Me.pit)*4,t.z+Math.cos(Me.yaw)*4),De.up.set(Math.cos(Me.yaw)*Me.roll,1,-Math.sin(Me.yaw)*Me.roll).normalize(),De.lookAt(Go),De.fov=(n?66:56)+Qt(r,8,50)*(n?17:19)+(px=bn(px,de&&de.use?9:0,6,i))}es=Math.max(0,es-i*2.2);let h=es*es*.16+Qt(r,15,50)*.006*(nt.air?0:1);De.rotateX(ze(h)),De.rotateY(ze(h)),De.rotateZ(ze(h*.7)),De.updateProjectionMatrix()}var Tn={x:0,y:0,z:0},Vo=pt("#rpm").getContext("2d"),Pe=pt("#map").getContext("2d"),mx=0;function cT(){if(mx++,de||(pt("#time").textContent=nn(At?At.t:0)),mx%2)return;let i=Math.round(Math.abs(nt.vf||0)*3.6);pt("#spd").textContent=i;let t=pt("#gear"),e=nt.shift>0;t.textContent=e?"N":nt.vf<-1?"R":nt.gear,t.style.color=e?"#ffd21f":"#fff6e8",pt("#hb").classList.toggle("on",!!Xn.hb),pt("#dist").textContent=(Math.max(0,Jt.finish-nt.s)/1e3).toFixed(2);let n=Dt(-Xn.steer,-1,1),s=pt("#iS").style;s.left=(n<0?50+n*50:50)+"%",s.width=Math.max(3,Math.abs(n)*50)+"%",pt("#iT").style.width=Xn.thr*100+"%",pt("#iB").style.width=Xn.brk*100+"%",Vo.clearRect(0,0,110,84);let r=Dt((nt.rpm-800)/6800,0,1),o=13,a=Math.PI*.93,c=Math.PI*2.07;for(let m=0;m<o;m++){let x=m/o,y=a+(c-a)*x+.02,S=a+(c-a)*(m+1)/o-.02;Vo.beginPath(),Vo.arc(55,56,44,y,S),Vo.lineWidth=10;let M=x<r;Vo.strokeStyle=M?x>.84?"#ff2f45":r>.9?"#ffe04a":"#ff7a1f":x>.84?"rgba(160,30,45,.55)":"rgba(16,21,31,.5)",Vo.stroke()}if(de){de.hud(Pe,136,96,J?[...J.R.values()].filter(m=>m.n).map(m=>({p:m.p,c:Fc(m.col)})):null);return}Pe.clearRect(0,0,104,62);let l=Math.round(nt.s),h=.27,f=Jt.TH[Math.min(Jt.N-1,l)],u=Math.cos(f),d=Math.sin(f),p=m=>{let x=Jt.X[m]-nt.p[0],y=Jt.Z[m]-nt.p[2];return[52-(x*u-y*d)*h,52-(x*d+y*u)*h]};Pe.lineJoin=Pe.lineCap="round";for(let[m,x]of[[7,"rgba(16,21,31,.45)"],[4.2,"#fff6e8"]]){Pe.beginPath();for(let y=Math.max(0,l-24);y<Math.min(Jt.N,l+215);y+=4){let S=p(y);Pe.lineTo(S[0],S[1])}Pe.lineWidth=m,Pe.strokeStyle=x,Pe.stroke()}for(let m of Jt.gates)if(m>l&&m<l+215){let x=p(m);Pe.fillStyle="#ff5a1f",Pe.beginPath(),Pe.arc(x[0],x[1],3.4,0,7),Pe.fill()}if(J)for(let m of J.R.values()){let x=m.p[0]-nt.p[0],y=m.p[2]-nt.p[2];Pe.fillStyle=Fc(m.col),Pe.strokeStyle="#10151f",Pe.lineWidth=1.2,Pe.beginPath(),Pe.arc(52-(x*u-y*d)*h,52-(x*d+y*u)*h,3.6,0,7),Pe.fill(),Pe.stroke()}let _=Math.atan2(nt.R[6],nt.R[8])-f;Pe.save(),Pe.translate(52,52),Pe.rotate(-_),Pe.fillStyle="#ff5a1f",Pe.strokeStyle="#10151f",Pe.lineWidth=1.4,Pe.beginPath(),Pe.moveTo(0,-8),Pe.lineTo(5.5,6),Pe.lineTo(0,3),Pe.lineTo(-5.5,6),Pe.closePath(),Pe.fill(),Pe.stroke(),Pe.restore()}function Px(i){if(J&&At&&TT(i),Kt=="count"){if(At.wait)return;J?At.ct=.6-qu():At.ct-=i;let a=Math.ceil(At.ct-.6);if(a!=At.last){At.last=a;let c=pt("#cnt");a>0&&a<=3?(c.textContent=a,Le.beep(!1),c.className="",c.offsetWidth,c.className="pop"):a<=0&&(c.textContent="KJ\xD8R!",c.className="",c.offsetWidth,c.className="pop go",Le.beep(!0),Kt="race",Ko("#pause")?document.body.dataset.mode=Kt:xn(null))}return}if(Kt!="race")return;if(de){hT(i);return}let t=nt.s;ns&&Qp<2&&(Math.abs(oi.st)>.2&&($p+=i),($p>1.2||At.t>9)&&(pt("#hint").classList.remove("vis"),At.hd||(At.hd=1,$p>1.2&&(Qp=2,On.set("hint",2))))),At.maxS=Math.max(At.maxS||0,Math.abs(nt.lat)<nt.halfW+4?t:0);let e=At.pb===void 0?At.pb=On.get(Ic()+".pb",null):At.pb;for(;At.g<Jt.gates.length&&t>=Jt.gates[At.g];){At.sp.push(At.t);let a=At.g++;if(pt("#gate").textContent=At.g,At.g==Jt.gates.length){sT();return}let c=!J&&e&&e.sp[a];if(un&&!J&&un.e==We.id&&!c&&(c=un.t*(Jt.gates[a]-Jt.start)/Jt.length),c){let l=At.t-c;Qn((l<0?"\u2212":"+")+Math.abs(l).toFixed(2),l<0?"good":"bad"),Le.gate(l<0)}else Qn("PORT "+At.g+"  "+nn(At.t).slice(0,-1),"neu"),Le.gate(!0)}let n=Jt.notes,s=26+nt.speed*2.1;for(;At.ni<n.length&&n[At.ni].s<t+s;){let a=n[At.ni++];a.e<t||a.g!=6&&(At.cur=a,Ex(a),Le.say(a.jump?a.big?"stort hopp":"hopp":(a.dir>0?"venstre ":"h\xF8yre ")+iT[a.g]+(a.long?", lang":"")))}At.cur&&t>At.cur.e-6&&(At.cur=null,Jo()),Math.floor(At.t*10)>=At.rec.length/7&&At.rec.length<7*3e3&&At.rec.push(...nt.p.map(a=>+a.toFixed(2)),...nt.q.map(a=>+a.toFixed(3))),rm()&&(Ix(),Es(),Qn("PLASK!","bad")),(Math.abs(nt.lat)>30||nt.flip>1.4)&&(Es(),Qn("TILBAKE P\xC5 VEIEN","bad")),At.stuck=Xn.thr>.5&&nt.speed<1.2?At.stuck+i:Math.max(0,At.stuck-i*2),At.stuck>2.4&&(Es(),Qn("TILBAKE P\xC5 VEIEN","bad"));let o=nt.vf>4&&nt.R[6]*Math.sin(Jt.TH[nt.idx])+nt.R[8]*Math.cos(Jt.TH[nt.idx])<-.3;pt("#wrong").classList.toggle("vis",o)}function lT(i){if(!Kn||!At||!At.ghost)return;let t=At.ghost.r,e=At.t*10,n=Math.floor(e),s=Kt=="race"&&(n+1)*7<t.length-6;if(Kn.root.visible=s,!s)return;let r=e-n,o=n*7,a=o+7,c=[0,1,2].map(h=>Ee(t[o+h],t[a+h],r));Gr.set(t[o+3],t[o+4],t[o+5],t[o+6]).slerp(Rx.set(t[a+3],t[a+4],t[a+5],t[a+6]),r);let l=Math.hypot(c[0]-nt.p[0],c[2]-nt.p[2]);Kn.root.visible=l>2.6,Kn.pose(c,[Gr.x,Gr.y,Gr.z,Gr.w],null,0)}function hT(i){At.t>7&&pt("#hint").classList.remove("vis"),de.tick(i),de.use&&(sr=Math.max(sr,.06)),rm()?(Ix(),Es(),Qn("PLASK!","bad")):nt.flip>1.4?Es():Math.max(Math.abs(nt.p[0]),Math.abs(nt.p[2]))>Jt.half-25&&(Es(),Qn("HER SLUTTER KARTET","neu"))}var rm=()=>Jt.water!=null&&nt.p[1]<Jt.water+.1,uT=new Zt(.9,.95,1);function Ix(){for(let i=0;i<40;i++)jn.emit(nt.p[0]+ze(1.5),Jt.water+.1,nt.p[2]+ze(1.5),nt.v[0]*.25+ze(4),4+Math.random()*5,nt.v[2]*.25+ze(4),.3,1.2,1.1,.8,uT,0,0,11);Le.burst("lowpass",1400,.7,.7,.6,300)}var Ko=i=>pt(i).classList.contains("vis"),Lx="menu",om=i=>{Lx=i,Nc.open()},Nc=Xg({opt:Gt,save:Li,touch:ns,K:gi,tch:oi,show:i=>xn(i),back:()=>xn(Lx)}),xi=new ku(On,(location.hostname=="hei-netizen.github.io"||ai.has("liste"))&&!ai.has("bot"),ai.get("liste")||void 0),Wr=0,fT={},dT=()=>Ve.filter(i=>!i.open).map(i=>[i.id,On.get(Xo+"."+i.id+".pb",null)]).filter(i=>i[1]),Dx=i=>fT[i.id]??=(i===We?Jt:Nd(i)).est;function Xu(){return xi.send(zr(Gt.name),dT())}function Nx(i){pt("#nIn").value=zr(Gt.name),pt("#nOk").onclick=()=>{let t=zr(pt("#nIn").value);if(!t){pt("#nIn").focus();return}pt("#nIn").blur(),Gt.name=t,Gt.navnOk=!0,Li(),Xu().then(Yo),i()},xn("navn")}function am(){Wr=Gt.stage%(Ve.length-1),Yo(),xn("topp"),xi.hent().then(Xu).then(Yo)}function Yo(){if(!Ko("#topp"))return;let i=Ve[Wr],t=xi.top(i.id,Dx(i)*.8),e=t.findIndex(r=>r.d==xi.id);pt("#tSt").textContent=i.name,pt("#tHvem").textContent="Du kj\xF8rer som "+Gt.name;let n=pt("#tL");n.textContent="";let s=(r,o)=>{let a=document.createElement("div"),c=document.createElement("u"),l=document.createElement("span"),h=document.createElement("i");if(c.textContent=o+1,l.textContent=r.n+(r.d==xi.id?" (deg)":""),r.c in Nn){let f=document.createElement("small");f.textContent=Ms[r.c].name,l.append(f)}h.textContent=nn(r.t),a.classList.toggle("meg",r.d==xi.id),a.append(c,l,h),n.append(a)};if(t.slice(0,10).forEach(s),e>9&&s(t[e],e),!t.length){let r=document.createElement("p");r.textContent=xi.ok===!1?"F\xE5r ikke hentet topplisten n\xE5.":"Ingen tider enn\xE5. Bli den f\xF8rste!",n.append(r)}}function pT(){let i=Ve.indexOf(We);ss(),am(),Wr=Math.max(0,i),Yo()}function mT(){let i=pt("#rTopp");i.textContent="";let t=We;Xu().then(()=>xi.hent()).then(e=>{if(!e||t!==We||Kt!="done")return;let n=xi.top(t.id,Dx(t)*.8),s=n.findIndex(r=>r.d==xi.id);s>=0&&(i.textContent=s?`Du er nr. ${s+1} p\xE5 topplisten. ${n[0].n} leder med ${nn(n[0].t)}`:"Du leder topplisten!")})}var Uc=[14692382,3112416,15907084,3519082,11554774,16052196],Fc=i=>"#"+i.toString(16).padStart(6,"0"),J=null;function gT(i){let t=J.pl.find(e=>e.id===i);return t?t.sl:0}var qu=()=>(performance.now()-J.t0)/1e3,Pi=i=>{pt("#mpMsg").textContent=i||""};function Wo(){Pi(""),pt("#mpIn").value=Gt.name,pt("#mpCode").value="",pt("#mpA").style.display="",pt("#mpB").style.display="none",xn("mp")}function Ux(){return Gt.name=zr(pt("#mpIn").value)||Gt.name||"F\xF8rer "+Math.floor(10+Math.random()*89),pt("#mpIn").value=Gt.name,Li(),Gt.name}function Fx(){Le.start(),J={pl:[],R:new Map,n:0,rdy:new Set,grid:[],gh:0,fin:new Map,hit:new Map,t0:0,tx:0}}function Oc(i){for(let t of["#mpHost","#mpJoin"])pt(t).disabled=i;pt("#mpAvbryt").style.display=i?"":"none"}function xT(){if(J)return;let i=Ux();Fx(),Oc(!0),Pi("Lager rom \u2026"),J.stage=Gt.stage,J.pl=[{id:0,n:i,c:Gt.car,sl:0}],J.net=new wc({open(){J&&(Oc(!1),Pi(""),lm())},trouble(t){J&&!J.open&&Pi("F\xE5r ikke kontakt med romtjenesten. Pr\xF8ver igjen \u2026")},msg:_T,left(t){if(!J)return;let e=J.pl.find(n=>n.id==t);e&&(J.pl=J.pl.filter(n=>n.id!=t),At&&Qn(e.n+" forlot l\xF8pet","neu"),$o(),Hu(),Zu())}}),J.net.host(Gp())}function Ox(i){if(J)return;if(i=String(i).toUpperCase().replace(/[^A-Z]/g,"").slice(0,4),Wo(),pt("#mpCode").value=i,i.length<4){Pi("Koden har fire bokstaver.");return}let t=Ux();Fx(),Oc(!0),Pi("Kobler til rom "+i+" \u2026"),J.net=new wc({open(){J.net.send({k:"hi",n:t,c:Gt.car})},wait(){Pi("Venter p\xE5 verten. Verten m\xE5 ha spillet \xE5pent p\xE5 skjermen.")},fail(){rr(),Wo(),Pi("Fant ikke rommet. Sjekk koden, og at verten har spillet \xE5pent.")},lost(){rr(),Wo(),Pi("Mistet kontakten med verten.")},msg:vT}),J.net.join(i)}function rr(){let i=J;i&&(clearTimeout(i.to),cm(),J=null,Kt="menu",i.net.close(),Oc(!1),At=null,location.hash.includes("rom=")&&history.replaceState(null,"",location.pathname+location.search),pt("#tags").textContent="",document.body.classList.remove("mp"),pt("#split").className="",Zo(),ss())}function cm(){for(let i of J.R.values())me.scene.remove(i.model.root),i.model.root.traverse(t=>{t.geometry&&t.geometry.dispose()}),i.tag.remove();J.R.clear()}function $o(){!J||!J.net.isHost||(J.net.send({k:"lob",pl:J.pl,st:Ve[J.stage].id,on:!!At}),$u())}function gx(i){return Array.isArray(i)?i.slice(0,zp).filter(t=>t&&Number.isInteger(t.id)).map(t=>({id:t.id,n:zr(t.n)||"F\xF8rer",c:t.c in Nn?t.c:"rev",sl:Dt(t.sl|0,0,5)})):[]}function xx(i){let t=Ve.findIndex(e=>e.id===i);if(t<0&&/^dag\d{8}$/.test(i)){let e=i.slice(3);t=Ws.length,Ve[t]=tu(new Date(+e.slice(0,4),+e.slice(4,6)-1,+e.slice(6)))}return Math.max(0,t)}function _T(i){if(!J)return;let t=i.f;if(i.k=="hi"){if(J.pl.some(s=>s.id==t))return;let e=new Set(J.pl.map(s=>s.sl)),n=0;for(;e.has(n);)n++;J.pl.push({id:t,n:zr(i.n)||"F\xF8rer",c:i.c in Nn?i.c:"rev",sl:Math.min(n,5)}),$o(),Le.gate(!0)}else if(i.k=="car"){let e=J.pl.find(n=>n.id==t);e&&i.c in Nn&&(e.c=i.c,$o())}else i.k=="rdy"?i.n===J.n&&(J.rdy.add(t),Hu()):kx(i)}function vT(i){if(J)if(i.k=="full")rr(),Wo(),Pi("Rommet er fullt.");else if(i.k=="lob"){let t=!J.pl.length;J.pl=gx(i.pl),J.on=!!i.on,J.stage=xx(String(i.st)),t&&Oc(!1),At?Zu():t||!Ko("#mp")?lm():$u()}else i.k=="go"?(J.pl=gx(i.pl),J.stage=xx(String(i.st)),J.n=i.n,Vx(()=>J.net.send({k:"rdy",n:J.n}))):i.k=="ct"&&i.n===J.n&&At?Hx(Dt(+i.in||0,0,8e3)):i.k=="lobby"?hm():kx(i)}function kx(i){if(!At)return;let t=J.R.get(i.f);if(t){if(i.k=="s")i.n===J.n&&t.packet(i);else if(i.k=="fin"){let e=+i.t;i.n===J.n&&e>10&&e<3e3&&!J.fin.has(i.f)&&(J.fin.set(i.f,e),t.fin=e,Qn(t.name+" er i m\xE5l","neu"),Zu())}else if(i.k=="h"){let e=i.d;if(Kt!="race"||J.gh>0||!Array.isArray(e)||e.length!=3||!e.every(Number.isFinite))return;let n=performance.now();if(n-(J.hit.get(i.f)||-1e9)<320)return;J.hit.set(i.f,n);let s=Math.hypot(e[0],e[1]),r=s>16?16/s:1;nt.v[0]+=e[0]*r,nt.v[2]+=e[1]*r,nt.v[1]+=Math.min(1.2,s*.12),nt.w[1]+=Dt(e[2],-3.5,3.5),t.soft=.18,Wu(["crash",Math.min(1,s/6)])}}}function lm(){if(!J)return;de&&de.clear(),J.open=!0,document.body.classList.add("mp"),document.body.classList.toggle("vert",!!J.net.isHost),Kt="menu",At&&(At=null,cm(),pt("#tags").textContent=""),pt("#mpA").style.display="none",pt("#mpB").style.display="",Pi("");let i=()=>{J&&(Kt="menu",Zo(),nt.reset(Jt.start+20),vi(),Hr=0,me.restore(),is.clear(),Jo(),pt("#wrong").classList.remove("vis"),pt("#hint").classList.remove("vis"),pt("#split").className="",xn("mp"),$u())};Yu(J.stage,i)}function Yu(i,t){We===Ve[i]?t():Ii?setTimeout(()=>J&&Yu(i,t),120):Bc(i,t)}function $u(){if(!J||!J.open)return;let i=J.net.isHost,t=Ve[J.stage];pt("#lCode").textContent=J.net.code,pt("#lSt").textContent=t.name,pt("#lSu").textContent=t.sub,pt("#lCar").textContent=Ms[Gt.car].name,pt("#lCi").textContent=Ms[Gt.car].info;for(let s of["#lsL","#lsR"])pt(s).style.visibility=i?"":"hidden";let e=pt("#lPl");e.textContent="";for(let s of J.pl){let r=document.createElement("div"),o=document.createElement("b"),a=document.createElement("span"),c=document.createElement("i");o.style.background=Fc(Uc[s.sl]),a.textContent=s.n+(s.id===J.net.me?" (deg)":s.id===0?" (vert)":""),c.textContent=Ms[s.c].name,r.append(o,a,c),e.append(r)}let n=pt("#lGo");n.disabled=!i||J.pl.length<2,n.textContent=i?J.pl.length<2?"VENTER P\xC5 SPILLERE":"START L\xD8PET":J.on?"L\xD8PET ER I GANG":"VENTER P\xC5 VERTEN",!At&&Kt=="menu"&&We!==t&&Yu(J.stage,()=>{!J||At||(nt.reset(Jt.start+20),vi(),Hr=0,xn("mp"))})}function Bx(i){!J.net.isHost||Ii||(J.stage=(J.stage+i+Ve.length)%Ve.length,$o())}function zx(i){let t=Object.keys(Nn);Gt.car=t[(t.indexOf(Gt.car)+i+t.length)%t.length],Li();let e=nt.s;Zo(),nt.reset(Math.round(Dt(e,Jt.start,Jt.finish-60))),vi(),is.last=[null,null,null,null],J.net.isHost?(J.pl[0].c=Gt.car,$o()):(J.net.send({k:"car",c:Gt.car}),$u())}async function yT(){let i=location.origin+location.pathname+"#rom="+J.net.code,t="Bli med og kj\xF8r mot meg i Grusfeber! Romkode "+J.net.code;try{if(navigator.share){await navigator.share({title:"Grusfeber",text:t,url:i});return}}catch(e){if(e.name=="AbortError")return}try{await navigator.clipboard.writeText(i),pt("#lDel").textContent="Lenken er kopiert",setTimeout(()=>pt("#lDel").textContent="Inviter",2e3)}catch{prompt("Kopier lenken:",i)}}function Gx(){if(!J||!J.net.isHost||J.pl.length<2||Ii)return;J.n++,J.rdy=new Set,J.net.send({k:"go",n:J.n,st:Ve[J.stage].id,pl:J.pl});let i=J.n;clearTimeout(J.to),J.to=setTimeout(()=>J&&J.n==i&&Hu(!0),12e3),Vx(()=>{J.rdy.add(0),Hu()})}function Vx(i){let t=J.n,e=()=>{if(!(!J||J.n!==t)){cm(),J.fin=new Map,J.hit=new Map,J.gh=0,J.t0=1e15,J.done=!1,pt("#tags").textContent="",Zo(),ci(),At.wait=!0;for(let n of J.pl){if(n.id===J.net.me)continue;let s=new zu(n.id,n.n,n.c,Uc[n.sl]);s.tag=document.createElement("div"),s.tag.textContent=n.n,s.tag.style.borderColor=Fc(Uc[n.sl]),pt("#tags").append(s.tag),me.scene.add(s.model.root),J.R.set(n.id,s);let r=MT(n.id);s.p=r.p,s.q=r.q,s.n={t:-99,p:[...r.p],q:[...r.q],v:[0,0,0],w:0},s.age=0,s.gh=!0}Qn("Venter p\xE5 de andre \u2026","neu"),clearTimeout(Qn.t),i()}};Yu(J.stage,e)}function Hu(i){if(!J||!J.net.isHost||!At||!At.wait||!J.rdy.has(0)||!i&&J.pl.some(e=>!J.rdy.has(e.id)))return;clearTimeout(J.to);let t=3400;for(let e of J.pl)e.id&&J.net.to(e.id,{k:"ct",n:J.n,in:t-Math.min(400,(J.net.rtt.get(e.id)||60)/2)});Hx(t)}function Hx(i){!At||!At.wait||(At.wait=!1,J.t0=performance.now()+i,pt("#split").className="")}function MT(i){let t=Math.max(0,J.pl.findIndex(n=>n.id===i)),e=new Zs(Jt,Nn[J.pl[t]?.c||"rev"]);return Wx(e,t),{p:[...e.p],q:[...e.q]}}function Wx(i,t){let e=Jt.start-6-(t>>1)*7-(t&1)*2;i.reset(e);let n=(t&1?-1:1)*1.55,s=Jt.TH[e];i.p[0]+=Math.cos(s)*n,i.p[2]-=Math.sin(s)*n,i.p[1]=Ge(Jt,i.p[0],i.p[2])+Ki+.03}function ST(){Wx(nt,Math.max(0,J.pl.findIndex(i=>i.id===J.net.me)))}function bT(){let i=qu();for(let t of J.R.values()){if(t.step(Ts,i),Kt!="race"||J.gh>0||!t.solid)continue;let e=performance.now(),n=nt.bump(t,e-(J.hit.get(t.id)||-1e9)<120);if(!n)continue;let s=Math.hypot(...n.dv);t.soft=.18,n.a>.07&&(J.hit.set(t.id,e),Wu(["crash",n.a]),s>.5&&J.net.send({k:"h",to:t.id,n:J.n,d:[n.dv[0],n.dv[1],n.dw],f:J.net.me}))}}function TT(i){let t=qu();if(Kt=="race"&&(At.t=Math.max(0,t)),Kt=="count")for(let s of J.R.values())s.step(i,-99);if(J.gh>0&&(J.gh-=i,J.gh<=0))for(let s of J.R.values())s.solid&&Math.hypot(s.p[0]-nt.p[0],s.p[2]-nt.p[2])<4.4&&(J.gh=.2);if(J.tx+=i,J.tx>.048&&!At.wait){J.tx=0;let s=(r,o)=>r.map(a=>+a.toFixed(o));J.net.send({k:"s",n:J.n,f:J.net.me,t:+t.toFixed(3),p:s(nt.p,2),q:s(nt.q,4),v:s(nt.v,2),w:+nt.w[1].toFixed(2),d:+nt.delta.toFixed(2),b:Xn.brk>.05?1:0,s:+nt.s.toFixed(1),g:J.gh>0||Kt!="race"?1:0})}let e=Xx(),n=e.findIndex(s=>s.id===J.net.me);pt("#plc").innerHTML=n+1+"<small>/"+e.length+"</small>"}function Xx(){return J.pl.filter(i=>i.id===J.net.me||J.R.has(i.id)).map(i=>({...i,t:J.fin.get(i.id),s:i.id===J.net.me?nt.s:J.R.get(i.id).s})).sort((i,t)=>(i.t??1e9)-(t.t??1e9)||t.s-i.s)}var Ac=new W;function wT(){De.updateMatrixWorld(),De.getWorldDirection(Ac);let i=me.th.night||Hn.uFx.value<.5?0:Qt(Ac.dot(me.sd),.45,.85);i>.01?(Ac.copy(De.position).addScaledVector(me.sd,500).project(De),ws.sol.set(Ac.x*.5+.5,Ac.y*.5+.5,i*(me.th.sand?.3:.2))):ws.sol.z=0}var ir=new W;function ET(i){for(let t of J.R.values()){t.draw();let e=t.tag.style;ir.set(t.p[0],t.p[1]+1.55,t.p[2]);let n=ir.distanceTo(De.position);ir.project(De);let s=t.model.root.visible&&ir.z<1&&Math.abs(ir.x)<1.1&&Math.abs(ir.y)<1.1&&n<160;e.display=s?"":"none",s&&(e.transform=`translate(${(ir.x*.5+.5)*innerWidth}px,${(.5-ir.y*.5)*innerHeight}px) translate(-50%,-100%) scale(${Dt(14/n,.6,1).toFixed(2)})`),Math.hypot(t.v[0],t.v[2])>6&&t.age<1&&n<90&&Math.random()<.45&&jn.emit(t.p[0]-t.R[6]*1.6+ze(.7),t.p[1]-.4,t.p[2]-t.R[8]*1.6+ze(.7),t.v[0]*.18+ze(.9),.6+Math.random(),t.v[2]*.18+ze(.9),.4,2.4,1,me.th.dustA*.7,Ho)}}function AT(){let i=qu();Kt="done",J.fin.set(J.net.me,i),J.net.send({k:"fin",n:J.n,t:+i.toFixed(3),f:J.net.me}),Le.gate(!0),xn(null),Jo(),pt("#wrong").classList.remove("vis"),setTimeout(()=>{J&&At&&Kt=="done"&&(J.done=!0,Zu(),xn("mres"))},1300)}function Zu(){if(!J||!At||!J.done)return;let i=Xx(),t=i.findIndex(r=>r.id===J.net.me),e=i.every(r=>r.t!=null);pt("#mPl").textContent=t==0?"DU VANT!":t+1+". PLASS";let n=pt("#mList");n.textContent="",i.forEach((r,o)=>{let a=document.createElement("div"),c=document.createElement("b"),l=document.createElement("span"),h=document.createElement("i");c.style.background=Fc(Uc[r.sl]),l.textContent=o+1+". "+r.n,h.textContent=r.t!=null?o&&i[0].t!=null?"+"+(r.t-i[0].t).toFixed(2):nn(r.t):"kj\xF8rer \u2026",a.append(c,l,h),n.append(a)});let s=J.net.isHost;pt("#mIgjen").style.display=s?"":"none",pt("#mIgjen").textContent=e?"OMKAMP":"OMKAMP N\xC5",pt("#mLobby").style.display=s?"":"none",pt("#mVent").textContent=s?"":"Verten starter neste l\xF8p"}function hm(){J&&(clearTimeout(J.to),J.net.isHost&&J.net.send({k:"lobby"}),At=At||{},lm(),J.net.isHost&&$o())}var Kp=0,bs=16,Cc=0,_x=99,jp=!1;function qx(i){requestAnimationFrame(qx);let t=Math.min(.1,(i-Kp)/1e3||.016),e=i-Kp;if(Kp=i,!me||Kt=="load")return;if(!document.hidden&&e<200&&(bs=Ee(bs,e,.04),++Cc>50&&!ai.has("fast")&&(bs>20.5&&Hn.uFx.value>.5&&!jp?(Hn.uFx.value=0,Cc=0):bs>20.5&&mi>.5&&!jp?(mi==1&&(_x=bs),mi=Math.max(.5,mi*.87),mi<.7&&bs>_x*.93&&bs<36&&(mi=1,jp=!0,Hn.uFx.value=1),Gu(),Cc=0):bs<17.2&&mi<1&&Cc>420&&(mi=Math.min(1,mi*1.07),Gu(),Cc=200))),Kt!="pause"){Ax(t),Px(t),Cx(t);for(let o of nt.wh)o.vc=bn(o.vc??o.c,o.c,28,t)}let n=Kt=="pause"?1:Rc/Ts,s=tm.clone().set(Ee(Lc[0],Dc[0],n),Ee(Lc[1],Dc[1],n),Ee(Lc[2],Dc[2],n));Gr.set(...nm).slerp(Rx.set(...im),n);let r=Gr.clone();Jn.pose([s.x,s.y,s.z],[r.x,r.y,r.z,r.w],nt.wh,Ee(bx,Tx,n)),Jn.root.visible=!(Gt.cam==2&&Kt!="menu"),Jn.red.emissiveIntensity=bn(Jn.red.emissiveIntensity,Xn.brk>.05||Xn.hb?4.2:me.th.night?1.1:.5,22,t),Kt!="pause"&&aT(t,s,r),lT(),J&&At&&ET(s),me.camY=De.position.y,de&&de.draw(Kt=="pause"?0:t);{let o=Jt.open?Math.atan2(nt.R[6],nt.R[8]):Jt.TH[nt.idx];me.light(s.x,s.y,s.z,Math.sin(o),Math.cos(o))}me.update(Kt=="pause"?0:t,s.x,s.z,nt),Le.frame(nt,Xn.thr,t,Kt=="menu"||Kt=="pause"||Kt=="done"&&pt("#res").classList.contains("vis")),jn.m.uniforms.h.value=innerHeight*vx*mi/(2*Math.tan(De.fov*Math.PI/360)),ws.f.uniforms.bl.value=Kt=="menu"?.03:Qt(nt.speed,16,54)*.13,ti.info.autoReset=!1,ti.info.reset(),wT(),ws.render(me.scene,De),Kt!="menu"&&cT(),window.__f=(window.__f||0)+1}function ss(){if(_i=null,de&&de.clear(),We!==Ve[Gt.stage]){Bc(Gt.stage,ss);return}Kt="menu",pt("#hint").classList.remove("vis"),At=null,Kn&&(me.scene.remove(Kn.root),Kn=null),me.restore(),is.clear(),nt.reset(Jt.start+20),vi(),Hr=0,Jo(),pt("#wrong").classList.remove("vis"),kc(),xn("menu")}function kc(){let i=Ve[Gt.stage],t=On.get(Xo+"."+i.id+".pb",null);pt("#sName").textContent=i.name,pt("#sNy").classList.toggle("vis",!!i.ny),pt("#sSub").textContent=i.sub;let e=yx(Jt),n=t?e.findIndex(p=>t.t<=p[1]):-1;pt("#sInfo").innerHTML=i.open&&de?`<i><u>VEI</u>${(Jt.length/1e3).toFixed(0)} km</i><i><u>PENGER</u>${Math.round(de.S.kr).toLocaleString("nb-NO")} kr</i><i><u>L\xD8P VUNNET</u>${de.S.vant.length}/${Jt.events.length}</i>`:`<i><u>LENGDE</u>${(i.length/1e3).toFixed(1)} km</i><i><u>REKORD</u>${t?nn(t.t):"\u2013"}</i><i><u>${n>=0?"MEDALJE":"GULL"}</u><em style="color:${n>=0?e[n][2]:e[1][2]}">${n>=0?e[n][0]:nn(e[1][1]).slice(0,-2)}</em></i>`;let s=On.get(Xo+".rally5",null);pt("#rally").innerHTML="HELE RALLYET<span>"+(s?"rekord "+nn(s):Ws.length+" etapper, samlet tid")+"</span>",pt("#dots").innerHTML=Ve.map((p,_)=>`<b class="${_==Gt.stage?"on":""}"></b>`).join("");let r=Ms[Gt.car];pt("#cName").textContent=r.name,pt("#cInfo").textContent=r.info,pt("#sw").style.background="#"+r.col.toString(16).padStart(6,"0"),pt("#chal").classList.toggle("vis",!!(un&&un.e==i.id)),un&&(pt("#chal").textContent=`${un.n} utfordrer deg: ${nn(un.t)}`),pt("#tSnd").classList.toggle("on",Gt.sound),pt("#tVoice").classList.toggle("on",Gt.voice),Nc.draw();let o=pt("#sMap").getContext("2d");if(o.clearRect(0,0,120,72),i.open){de&&o.drawImage(de.mc,24,0,72,72);return}let a=1e9,c=-1e9,l=1e9,h=-1e9;for(let p=Jt.start;p<=Jt.finish;p+=5)a=Math.min(a,Jt.X[p]),c=Math.max(c,Jt.X[p]),l=Math.min(l,Jt.Z[p]),h=Math.max(h,Jt.Z[p]);let f=Math.min(108/(h-l),60/(c-a)),u=p=>60+(Jt.Z[p]-(l+h)/2)*f,d=p=>36+(Jt.X[p]-(a+c)/2)*f;o.lineWidth=3,o.lineJoin="round",o.strokeStyle="#fff6e8",o.beginPath();for(let p=Jt.start;p<=Jt.finish;p+=5)o.lineTo(u(p),d(p));o.stroke(),o.fillStyle="#ff5a1f",o.beginPath(),o.arc(u(Jt.start),d(Jt.start),4.5,0,7),o.fill(),o.fillStyle="#3ddc84",o.beginPath(),o.arc(u(Jt.finish),d(Jt.finish),4.5,0,7),o.fill()}var Ii=!1;function Bc(i,t){Ii||(Ii=!0,pt("#fade").classList.add("on"),setTimeout(()=>{Mx(i),t(),setTimeout(()=>{pt("#fade").classList.remove("on"),Ii=!1},60)},190))}function Yx(){Le.start(),_i={i:0,t:[]},Bc(0,ci)}function CT(){_i.i++,Bc(_i.i,ci)}function um(i){Ii||(Gt.stage=(Gt.stage+i+Ve.length)%Ve.length,Li(),Bc(Gt.stage,ss))}function $x(i){let t=Object.keys(Nn);Gt.car=t[(t.indexOf(Gt.car)+i+t.length)%t.length],Li();let e=nt.s;Zo(),nt.reset(Math.round(Dt(e,Jt.start,Jt.finish-60))),vi(),Hr=0,is.last=[null,null,null,null],kc()}var Se=(i,t)=>pt(i).addEventListener("click",t);Se("#sL",()=>um(-1));Se("#sR",()=>um(1));Se("#cL",()=>$x(-1));Se("#cR",()=>$x(1));Se("#go",()=>!Ii&&ci());Se("#again",()=>_i?_i.i<Ws.length-1?CT():ss():ci());Se("#rally",()=>!Ii&&Yx());Se("#bShare",rT);Se("#toMenu",ss);Se("#pMenu",()=>J?rr():ss());Se("#tCtl",()=>om("menu"));Se("#pCtl",()=>om("pause"));Se("#pLob",hm);Se("#pRe",()=>{J||(_i?Yx():ci())});Se("#pGo",qo);var Ju=(i,t)=>{pt(i).addEventListener("pointerdown",e=>{e.preventDefault(),t()}),Se(i,e=>{e.detail||t()})};Ju("#act",()=>Kt=="race"&&de&&de.act());Ju("#hPause",qo);Ju("#hReset",()=>Kt=="race"&&Es());Ju("#hCam",sm);Se("#tSnd",()=>{Gt.sound=!Gt.sound,Le.set(Gt.sound),Li(),kc()});Se("#tVoice",()=>{Gt.voice=!Gt.voice,Le.voice=Gt.voice,Li(),kc()});{let i=null;pt("#card").addEventListener("pointerdown",t=>i=t.clientX),addEventListener("pointerup",t=>{i!=null&&Kt=="menu"&&Math.abs(t.clientX-i)>50&&um(t.clientX<i?1:-1),i=null})}document.body.classList.toggle("touch",ns);Se("#topOpen",()=>!Ii&&am());Se("#tL1",()=>{Wr=(Wr+Ve.length-2)%(Ve.length-1),Yo()});Se("#tR1",()=>{Wr=(Wr+1)%(Ve.length-1),Yo()});Se("#tOk",()=>{ss()});Se("#tNavn",()=>Nx(am));Se("#rListe",pT);pt("#nIn").addEventListener("keydown",i=>{i.key=="Enter"&&pt("#nOk").click()});Se("#mpOpen",()=>!Ii&&Wo());Se("#mpHost",xT);Se("#mpJoin",()=>Ox(pt("#mpCode").value));Se("#mpAvbryt",()=>{rr(),Wo()});Se("#mpBack",()=>J?rr():ss());Se("#lGo",Gx);Se("#lDel",yT);Se("#lsL",()=>Bx(-1));Se("#lsR",()=>Bx(1));Se("#lcL",()=>zx(-1));Se("#lcR",()=>zx(1));Se("#lUt",rr);Se("#mIgjen",Gx);Se("#mLobby",hm);Se("#mUt",rr);Se("#lCtl",()=>om("mp"));(async()=>{Gu(),em();try{await Promise.all(['600 20px "Barlow Condensed"','800 20px "Barlow Condensed"','italic 800 20px "Barlow Condensed"'].map(n=>document.fonts.load(n)))}catch{}await new Promise(n=>setTimeout(n,30)),Nn[Gt.car]||(Gt.car="rev");let i=Dt(Gt.stage|0,0,Ve.length-1);if(un&&/^dag\d{8}$/.test(un.e)){let n=un.e.slice(3);Ve[Ws.length]=tu(new Date(+n.slice(0,4),+n.slice(4,6)-1,+n.slice(6)))}if(un){let n=Ve.findIndex(s=>s.id==un.e);n>=0&&(i=n)}ai.has("etappe")&&(i=Dt(+ai.get("etappe")|0,0,Ve.length-1)),Gt.stage=i,Mx(i),ss(),requestAnimationFrame(qx),setTimeout(()=>pt("#fade").classList.remove("on"),120),window.__g={au:Le,get car(){return nt},get tr(){return Jt},get W(){return me},get mode(){return Kt},get race(){return At},get mp(){return J},get by(){return de},lst:xi,get input(){return Xn},tch:oi,sync(){vi(),Me=null},opt:Gt,ren:ti,begin:ci,put(n){if(nt.reset(Math.round(n)),vi(),Me=null,At){let s=Jt.notes.findIndex(r=>r.s>n);At.ni=s<0?Jt.notes.length:s}},get scale(){return mi},get ft(){return bs},adv(n){for(let s=0;s<n;s+=1/60)Ax(1/60),Px(1/60),Cx(1/60);Me=null}},ai.has("start")&&ci();let t=new URLSearchParams(location.hash.slice(1)).get("rom"),e=()=>{t?Ox(t):ai.has("start")||xn("menu")};!Gt.navnOk&&!ai.has("start")?Nx(e):e(),xi.hent().then(Xu)})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
