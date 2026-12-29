export const STAGES=[
  {id:'furumoen',name:'Furumoen',sub:'Sommer · rask skogsvei',seed:4101,length:2600,gates:10,mix:[0,0,1,3,4,3,1],theme:'sommer',grip:1},
  {id:'bjorkelia',name:'Bjørkelia',sub:'Høstkveld · smalt og svingete',seed:777,length:2800,gates:10,mix:[0,1,3,4,3,1,0],w0:3.0,w1:4.2,theme:'host',grip:.97,jumps:.6},
  {id:'vidda',name:'Vintervidda',sub:'Snø og is · tålmodighet',seed:9090,length:2700,gates:10,mix:[0,.4,2,3,4,3,1],theme:'vinter',grip:.76,bank:9,jumps:.6,hills:1.1},
  {id:'natt',name:'Nattskogen',sub:'Mørkt · stol på kartleseren',seed:31337,length:3000,gates:12,mix:[0,.7,2,3,3,2,1],theme:'natt',grip:1,jumps:.9},
  {id:'fjord',name:'Fjordveien',sub:'Midnattssol ved vannet',seed:606,length:2800,gates:10,mix:[0,.5,2,3,3,3,1],w0:4,w1:5.2,theme:'fjord',grip:1,jumps:.8,hills:.8,water:.72},
];
export const ORKEN={id:'orken',name:'Rustørkenen',sub:'Solnedgang · støv og fjellvegger',ny:1,seed:1207,length:2900,gates:10,mix:[0,.3,1.4,3,4,3,1.4],w0:4.4,w1:6,theme:'orken',grip:.95,jumps:.8,hills:.55};
export function daily(d=new Date()){const n=d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate();const th=['sommer','host','vinter','natt'][n%4];
  return{id:'dag'+n,name:'Dagens etappe',sub:d.getDate()+'.'+(d.getMonth()+1)+' · ny bane hver dag',seed:n%1000003,length:2400,gates:10,mix:[0,.5,2,3,3,2,1],theme:th,grip:th=='vinter'?.76:1,daily:true};}
