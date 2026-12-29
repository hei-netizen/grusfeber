// Felles lys for alle materialer: støvtåke med sol i, normalkart, kantlys og gjennomlys. Alt er regnet ut i kode og styres av ett sett uniformer.
import * as T from 'three';
export const U={uSd:{value:new T.Vector3(0,1,0)},uSc:{value:new T.Color()},uSg:{value:new T.Color()},uHz:{value:.2},uHy:{value:0},uFx:{value:1},uLt:{value:0},uNo:{value:null},uNn:{value:null}};
const rep=(s,a,b)=>s.includes(a)?s.replace(a,b):s;
// o: {stein, bark (gjennomlys 0-1), kant, lakk}
export function lapp(m,o={}){if(!m||m.userData.lapp||!/^Mesh(Lambert|Standard|Basic)Material$/.test(m.type))return m;m.userData.lapp=1;const org=m.onBeforeCompile,basic=m.type=='MeshBasicMaterial',k=JSON.stringify(o)+org.toString();if(basic&&m.fog===false)return m;
  m.customProgramCacheKey=()=>k;m.onBeforeCompile=(s,r)=>{org.call(m,s,r);Object.assign(s.uniforms,U);
    s.vertexShader=rep(rep(s.vertexShader,'#include <common>','#include <common>\nvarying vec3 vLw;varying vec3 vLo;'),'#include <fog_vertex>','#include <fog_vertex>\n{vec4 q=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nq=instanceMatrix*q;\n#endif\nvLw=(modelMatrix*q).xyz;vLo=transformed;}');
    let f=rep(s.fragmentShader,'#include <common>','#include <common>\nvarying vec3 vLw;varying vec3 vLo;uniform vec3 uSd,uSc,uSg;uniform float uHz,uHy,uFx,uLt;uniform sampler2D uNo,uNn;');
    f=rep(f,'#include <fog_fragment>',`
     #ifdef USE_FOG
     {vec3 fv=normalize(vLw-cameraPosition);float fs=max(dot(fv,uSd),0.),ff=smoothstep(fogNear,fogFar,vFogDepth);
      float lav=exp(-max(vLw.y-uHy,0.)*.05);ff=clamp(ff+uHz*lav*(1.-exp(-vFogDepth*.011))*(.45+1.1*texture2D(uNo,vLw.xz*.0035+uLt*.004).r),0.,1.);
      gl_FragColor.rgb=mix(gl_FragColor.rgb,mix(fogColor,uSg,pow(fs,5.)*.8),ff);}
     #endif`);
    if(!basic){if(o.stein)f=rep(f,'#include <normal_fragment_maps>',`#include <normal_fragment_maps>
      if(uFx>.5){vec3 wn=abs(inverseTransformDirection(normal,viewMatrix));vec2 q=wn.y>.6?vLw.xz:wn.x>wn.z?vLw.zy:vLw.xy;vec2 b=texture2D(uNn,q*.05).xy+texture2D(uNn,q*.12).xy-1.;normal=normalize(normal+vec3(b,b.x-b.y)*.95);
       float la=texture2D(uNo,vec2(vLw.y*.045,(vLw.x+vLw.z)*.004)).g,sp=texture2D(uNo,q*.028).g;diffuseColor.rgb*=.62+.75*la;diffuseColor.rgb*=1.-.45*(1.-smoothstep(.0,.03,abs(sp-.5)));}`);
     if(o.lakk)f=rep(rep(f,'#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
      {float n=texture2D(uNo,vLo.zy*.55+vLo.x*.21).g,sk=clamp(smoothstep(.62,.1,vLo.y+.55)*.75+smoothstep(.56,.7,n)*.35,0.,1.)*smoothstep(.3,.62,n+.1);roughnessFactor=mix(roughnessFactor+.12*n,.95,sk);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.2,.13,.08),sk*.6);}`),'#include <dummy>','');
     f=rep(f,'#include <opaque_fragment>',`{vec3 Lv=normalize((viewMatrix*vec4(uSd,0.)).xyz),Vv=normalize(vViewPosition);float bak=max(dot(-Vv,Lv),0.),kr=1.-abs(dot(normalize(normal),Vv));
      outgoingLight+=diffuseColor.rgb*uSc*(kr*kr*kr*(.12+.75*bak*bak)*${(o.kant??.8).toFixed(2)}+bak*bak*bak*${(o.bark||0).toFixed(2)});}
      #include <opaque_fragment>`);}
    s.fragmentShader=f;};return m;}
