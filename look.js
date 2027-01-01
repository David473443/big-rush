// THE LOOK: sky scattering, sun haze, Gerstner water, smoke, bloom and blur.
const SUN=new T.Vector3(.55,.62,-.56).normalize(),KEY=new T.Vector3(.62,.86,.42).normalize();
// picture quality: low=1 switches off the heavy parts (see setGfx in game.js). PML lists every patched paint so they all change together
const GQ={low:0},PML=[];
const U={t:{value:0},cam:{value:new T.Vector3()},dim:{value:1}};
const SKYF=`uniform float uT;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+7.1;a*=.5;}return s;}
const vec3 SUN=vec3(${SUN.x.toFixed(5)},${SUN.y.toFixed(5)},${SUN.z.toFixed(5)});
vec3 scat(vec3 d){float m=max(dot(d,SUN),0.),y=max(d.y,0.);
 vec3 c=mix(vec3(.33,.64,1.),vec3(.03,.19,.76),1.-exp(-y*3.4));c+=vec3(.42,.46,.5)*pow(m,18.)*.4;return c;}
// the same sky, a little paler: what far things fade into
vec3 mist(vec3 d){return mix(scat(vec3(d.x,max(d.y,.015),d.z)),vec3(.66,.83,1.),.36);}`;
const sky=new T.Mesh(new T.SphereGeometry(900,40,24),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:{uT:U.t},vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w*.999999;}',
fragmentShader:SKYF+`varying vec3 d;void main(){vec3 v=normalize(d);vec3 c=scat(v);float m=max(dot(v,SUN),0.);
 float disc=smoothstep(.9985,.9992,m);c=mix(c,vec3(13.,12.8,12.),disc);
 if(v.y>.01){vec2 p=v.xz/(v.y+.16);float n=fb(p*vec2(.9,1.7)+uT*.006),k=smoothstep(.5,.78,n)*smoothstep(.02,.16,v.y),l=fb(p*vec2(.9,1.7)+SUN.xz*.35+uT*.006);
  vec3 cc=mix(vec3(.62,.72,.86),vec3(1.25),clamp((n-l)*3.+.6,0.,1.));c=mix(c,cc,k*.55);}
 vec2 a=normalize(v.xz+1e-5)*2.2;for(int i=0;i<3;i++){float f=float(i),e=.075-.018*f+.05*(fb(a*(3.+f*2.)+f*9.+20.)-.5)*(1.5-.3*f);float q=smoothstep(e+.0025,e-.0015,v.y);vec3 hc=mix(mist(vec3(v.x,.02,v.z)),vec3(.10,.27,.16),.22+.2*f);c=mix(c,hc,q);}
 gl_FragColor=vec4(c,1.);}`}));sky.frustumCulled=false;sky.renderOrder=1;// drawn after the solid things, so hidden sky costs nothing
// haze colour depends on where the sun is, so distance glows toward it
T.ShaderChunk.fog_pars_vertex='varying vec3 vWP;';
T.ShaderChunk.fog_vertex=`vec4 wpF=vec4(transformed,1.);
#ifdef USE_INSTANCING
wpF=instanceMatrix*wpF;
#endif
vWP=(modelMatrix*wpF).xyz;`;
T.ShaderChunk.fog_pars_fragment=SKYF+'varying vec3 vWP;';
T.ShaderChunk.fog_fragment=`{vec3 fd=vWP-cameraPosition;float fl=length(fd);vec3 fv=fd/fl;float ff=1.-exp(-pow(fl*.0017,1.45));ff*=mix(1.,.55,smoothstep(0.,60.,vWP.y-cameraPosition.y));gl_FragColor.rgb=mix(gl_FragColor.rgb,mist(fv),clamp(ff,0.,1.));}`;
// soft shadows: eight looks around a small circle, turned a little at every dot, and a gentle end at the edge of the shadow area
{const c=T.ShaderChunk.shadowmap_pars_fragment,a=c.indexOf('#elif defined( SHADOWMAP_TYPE_PCF_SOFT )'),b=c.indexOf('#elif defined( SHADOWMAP_TYPE_VSM )',a);T.ShaderChunk.shadowmap_pars_fragment=c.slice(0,a)+`#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
 vec2 tx=1./shadowMapSize;
 #ifdef LOWQ
 shadow=(texture2DCompare(shadowMap,shadowCoord.xy+tx*vec2(-.5,-.5),shadowCoord.z)+texture2DCompare(shadowMap,shadowCoord.xy+tx*vec2(.5,-.5),shadowCoord.z)+texture2DCompare(shadowMap,shadowCoord.xy+tx*vec2(-.5,.5),shadowCoord.z)+texture2DCompare(shadowMap,shadowCoord.xy+tx*vec2(.5,.5),shadowCoord.z))*.25;
 #else
 float an=6.2832*fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));shadow=0.;tx*=shadowRadius;
 for(int i=0;i<8;i++){float fi=float(i),r=sqrt((fi+.5)/8.),t=fi*2.39996+an;shadow+=texture2DCompare(shadowMap,shadowCoord.xy+tx*r*vec2(cos(t),sin(t)),shadowCoord.z);}shadow/=8.;
 #endif
 vec2 eg=abs(shadowCoord.xy-.5)*2.;shadow=mix(shadow,1.,smoothstep(.82,1.,max(eg.x,eg.y)));
 `+c.slice(b)}
function cv(w,h,f,rep){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);if(rep)t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t}
const grain=cv(256,256,(g,w,h)=>{const d=g.createImageData(w,h),N=(x,y,f)=>{const X=x/w*f,Y=y/h*f,i=floor(X),j=floor(Y),a=smooth(X-i),b=smooth(Y-j),q=(m,n)=>h2((m%f)+f*7,(n%f)+f*13);return mix(mix(q(i,j),q(i+1,j),a),mix(q(i,j+1),q(i+1,j+1),a),b)};for(let y=0;y<h;y++)for(let x=0;x<w;x++){const v=N(x,y,6)*.36+N(x,y,16)*.26+N(x,y,48)*.2+N(x,y,120)*.18,k=(y*w+x)*4;d.data[k]=v*255;d.data[k+1]=N(x,y,30)*255;d.data[k+2]=N(x,y,90)*255;d.data[k+3]=255}g.putImageData(d,0,0)},true);
// painted model material: adds surface grain, bumps, dirt, and turns dark blue areas into glass
function patch(m,o={}){PML.push(m);m.onBeforeCompile=s=>{if(o.hop||o.flag)s.vertexShader=s.vertexShader.replace('void main() {',(o.hop?'attribute float part;vec3 pal(float k){k=fract(k)*6.;return k<1.?vec3(.8,.03,.02):k<2.?vec3(1.,.45,.01):k<3.?vec3(.02,.13,.68):k<4.?vec3(.01,.36,.09):k<5.?vec3(.95):vec3(.32,.03,.5);}':'')+'uniform float uT;\nvoid main() {').replace('#include <begin_vertex>',o.hop?`#include <begin_vertex>
 {float ph=instanceMatrix[3].x*3.7+instanceMatrix[3].z*2.3,hk=fract(sin(ph*12.9)*437.5);vColor=color*(part<.5?mix(vec3(.12,.045,.022),vec3(.33,.15,.075),hk):part<1.5?instanceColor:part<2.5?pal(hk*7.):vec3(1.));float h=abs(sin(uT*4.6+ph));transformed.y+=h*h*.3*step(.35,fract(ph*1.3));transformed.x+=sin(uT*8.+ph)*.13*smoothstep(1.25,1.95,position.y)*step(.24,abs(position.x));transformed.x+=sin(uT*2.3+ph)*.05*position.y;}`:`#include <begin_vertex>
 {float ph=instanceMatrix[3].x+instanceMatrix[3].z,k=position.x/1.9;transformed.z+=sin(position.x*3.2-uT*6.+ph)*.2*k;transformed.y+=sin(position.x*2.1-uT*4.+ph)*.06*k-.1*k*k;}`);s.uniforms.uT=U.t;s.uniforms.uG={value:grain};s.uniforms.uDim=U.dim;
 if(o.wind)s.vertexShader=s.vertexShader.replace('void main() {','uniform float uT;\nvoid main() {').replace('#include <begin_vertex>',`#include <begin_vertex>
 {vec3 q=(modelMatrix*vec4(position,1.)).xyz;
 #ifdef USE_INSTANCING
 q=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
 #endif
 float w=${o.wind};transformed.x+=sin(uT*2.1+q.x*.35+q.z*.5)*w+sin(uT*5.3+q.x*1.7+q.z)*w*.3;transformed.z+=cos(uT*1.7+q.z*.4)*w*.6;}`);
 s.fragmentShader=s.fragmentShader.replace('void main() {','uniform sampler2D uG;uniform float uDim;\nvec3 tri(vec3 n,float k){vec3 a=abs(n);a/=a.x+a.y+a.z;return texture2D(uG,vWP.zy*k).rgb*a.x+texture2D(uG,vWP.xz*k).rgb*a.y+texture2D(uG,vWP.xy*k).rgb*a.z;}\nvoid main() {')
 .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
 float glass=0.;vec3 gN=normalize(cross(dFdx(vWP),dFdy(vWP)));
 ${o.plain?'':`{vec3 b0=vColor;glass=step(b0.r*1.5,b0.b)*step(dot(b0,vec3(.33)),.1)*step(b0.b,.15);
 vec3 g1=tri(gN,${o.k||'.11'}),g2=tri(gN,${o.k2||'.6'});float gr=g1.r*.55+g2.r*.45;diffuseColor.rgb*=mix(1.,.52+gr*.98,${o.g||'.75'}*(1.-glass));roughnessFactor=mix(clamp(roughnessFactor+(gr-.5)*.35,.05,1.),.07,glass);}`}`)
 .replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nmetalnessFactor=mix(metalnessFactor,.75,glass);')
 .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 ${o.plain||o.nob?'':`{float hh=tri(gN,${o.k2||'.6'}).r*${o.b||'.09'}+tri(gN,${o.k||'.11'}).r*${o.b||'.09'}*2.;vec3 sX=dFdx(-vViewPosition),sY=dFdy(-vViewPosition);vec3 R1=cross(sY,normal),R2=cross(normal,sX);float dt=dot(sX,R1);vec3 gd=sign(dt)*(dFdx(hh)*R1+dFdy(hh)*R2);normal=normalize(mix(normalize(abs(dt)*normal-gd),normal,max(glass,smoothstep(40.,90.,length(vViewPosition)))));}`}`)
 .replace('#include <fog_fragment>',`gl_FragColor.rgb*=uDim;${o.leaf?'gl_FragColor.rgb+=diffuseColor.rgb*vec3(.8,.9,.3)*pow(max(dot(normalize(vWP-cameraPosition),SUN),0.),3.)*.14;':''}\n#include <fog_fragment>`)
 // small uneven wear on everything plain, so walls, leaves, kerbs and roads are not one flat plastic. Roads also shine where tyres polish them
 .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
 #ifndef LOWQ
 ${o.plain&&o.toy!==1&&!o.flag?`{vec3 aN=abs(gN);vec2 gq=aN.y>.6?vWP.xz:aN.x>aN.z?vWP.zy:vWP.xy;vec2 gg=texture2D(uG,gq*.17).rg;float w=gg.x*.6+gg.y*.4-.5;
 ${o.road?'float tk=exp(-pow((abs(vUv.x-.5)-.315)*13.,2.))+exp(-pow((vUv.x-.5)*13.,2.));roughnessFactor=clamp(roughnessFactor+w*.5-tk*.2,.16,1.);diffuseColor.rgb*=1.+w*.16;':'roughnessFactor=clamp(roughnessFactor+w*.4,.05,1.);diffuseColor.rgb*=1.+w*.2;'}}`:''}
 #endif`);if(GQ.low)s.fragmentShader='#define LOWQ\n'+s.fragmentShader};m.customProgramCacheKey=()=>JSON.stringify(o)+GQ.low;return m}
const MAT={
 solid:patch(new T.MeshStandardMaterial({vertexColors:true,roughness:.82,metalness:0})),
 land:patch(new T.MeshStandardMaterial({vertexColors:true,roughness:.95}),{k:'.045',k2:'.33',g:'.35',b:'.12'}),
 paint:patch(new T.MeshPhysicalMaterial({vertexColors:true,roughness:.62,metalness:0,clearcoat:.3,clearcoatRoughness:.5}),{g:'.14',b:'.004',k:'.2'}),
 paint2:patch(new T.MeshPhysicalMaterial({vertexColors:true,roughness:.5,metalness:.05,clearcoat:.6,clearcoatRoughness:.2}),{g:'.5',b:'.012',k:'.21'}),
 ramp:patch(new T.MeshStandardMaterial({vertexColors:true,roughness:.75}),{plain:1}),
 grass:patch(new T.MeshStandardMaterial({vertexColors:true,roughness:1,side:T.DoubleSide}),{plain:1,leaf:1,wind:'.16*position.y'}),
 glow:new T.MeshBasicMaterial({vertexColors:true,color:new T.Color(5,4,3)})};
// Gerstner water
const water=new T.Mesh(new T.PlaneGeometry(560,560,96,96).rotateX(-PI/2),new T.ShaderMaterial({defines:{},uniforms:{uT:U.t,uG:{value:grain},uE:{value:null},uC:{value:new T.Color('#2d4a42').convertSRGBToLinear()}},vertexShader:`uniform float uT;varying vec3 w,n;
void g(vec2 d,float L,float A,float s,inout vec3 p,inout vec3 tx,inout vec3 tz,vec2 x){d=normalize(d);float k=6.2831/L,f=k*(dot(d,x)-s*uT),S=sin(f),K=cos(f),q=A*.9;p+=vec3(d.x*q*K,A*S,d.y*q*K);tx+=vec3(-d.x*d.x*q*k*S,d.x*A*k*K,-d.x*d.y*q*k*S);tz+=vec3(-d.x*d.y*q*k*S,d.y*A*k*K,-d.y*d.y*q*k*S);}
void main(){vec4 q=modelMatrix*vec4(position,1.);vec3 p=q.xyz,tx=vec3(1,0,0),tz=vec3(0,0,1);vec2 x=q.xz;g(vec2(1,.4),19.,.16,2.6,p,tx,tz,x);g(vec2(-.5,1),11.,.09,2.1,p,tx,tz,x);g(vec2(.3,-1),6.7,.05,1.8,p,tx,tz,x);g(vec2(1,.9),4.3,.035,1.4,p,tx,tz,x);w=p;n=normalize(cross(tz,tx));gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
fragmentShader:SKYF+`uniform vec3 uC;uniform sampler2D uG,uE;varying vec3 w,n;float rp(vec2 a){return texture2D(uG,a*.056+uT*vec2(.022,.013)).r*1.3+texture2D(uG,a*.143-uT*vec2(.021,.034)).r*.65;}
void main(){vec3 v=normalize(w-cameraPosition);float L=length(w-cameraPosition);vec2 a=w.xz;float e=.2;float f0=rp(a),fx=rp(a+vec2(e,0)),fz=rp(a+vec2(0,e));
 vec3 N=normalize(n+vec3(f0-fx,0.,f0-fz)*(.55/(1.+L*.012)));vec3 r=reflect(v,N);r.y=abs(r.y)+.02;float F=.04+.96*pow(1.-max(dot(-v,N),0.),5.);vec3 rs=scat(vec3(r.x,r.y+.12,r.z))*vec3(.68,.85,1.);
 #ifndef LOWQ
 {vec3 q=normalize(r);rs=mix(rs,texture2D(uE,vec2(atan(q.z,q.x)*.159155+.5,asin(clamp(q.y,0.,1.))*.31831+.5)).rgb*1.5,.6);}
 #endif
 vec3 c=mix(uC*(.5+.6*N.y+f0*.25),rs,clamp(F,0.,.62));c+=vec3(3.6,3.7,3.8)*pow(max(dot(r,SUN),0.),420.)+vec3(.30,.34,.38)*pow(max(dot(r,SUN),0.),28.)*.4;
 float ff=.8*(1.-exp(-pow(L*.0026,1.5)));gl_FragColor=vec4(mix(c,mist(vec3(v.x,.015,v.z)),ff),1.);}`}));water.frustumCulled=false;
// smoke and dust: soft lit puffs
const NS=150,puffs=Array.from({length:NS},()=>({a:0,l:1}));let pI=0;
const puffG=new T.InstancedBufferGeometry().copy(new T.PlaneGeometry(2,2)),pA=new T.InstancedBufferAttribute(new Float32Array(NS*4),4),pB=new T.InstancedBufferAttribute(new Float32Array(NS*4),4);puffG.setAttribute('A',pA);puffG.setAttribute('B',pB);puffG.instanceCount=NS;
const smoke=new T.Mesh(puffG,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uT:U.t},vertexShader:'attribute vec4 A,B;varying vec2 q;varying vec4 b;varying float s;void main(){q=position.xy;b=B;s=A.x*3.7+A.z;vec4 m=viewMatrix*vec4(A.xyz,1.);m.xy+=position.xy*A.w;gl_Position=projectionMatrix*m;}',
fragmentShader:SKYF+'varying vec2 q;varying vec4 b;varying float s;void main(){float r=length(q),n=fb(q*1.6+s+uT*.25),n2=fb((q+vec2(-.25,.3))*1.6+s+uT*.25),d=smoothstep(1.,.15,r+(n-.5)*.95)*b.a;if(d<.01)discard;float l=clamp(.5+(n-n2)*2.4+q.y*.2-q.x*.12,.2,1.);gl_FragColor=vec4(b.rgb*mix(1.,l,.6)*1.15,d);}'}));smoke.frustumCulled=false;smoke.renderOrder=5;
function puff(x,y,z,vx,vy,vz,s,g,l,c,a){const p=puffs[pI=(pI+1)%NS];Object.assign(p,{x,y,z,vx,vy,vz,s,g,l,m:l,c,a})}
function stepSmoke(dt){const o=puffs.filter(p=>p.a&&p.l>0);for(const p of o){p.l-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.vx*=1-dt*1.6;p.vz*=1-dt*1.6;p.s+=p.g*dt;p.d=(p.x-U.cam.value.x)**2+(p.z-U.cam.value.z)**2}o.sort((a,b)=>b.d-a.d);for(let i=0;i<NS;i++){const p=o[i];if(p&&p.l>0){const t=p.l/p.m;pA.setXYZW(i,p.x,p.y,p.z,p.s);pB.setXYZW(i,p.c.r,p.c.g,p.c.b,p.a*min(1,t*1.6)*min(1,(1-t)*9))}else pA.setXYZW(i,0,-999,0,0)}pA.needsUpdate=pB.needsUpdate=true}
// fireworks: bright sparks that fly out, slow down, fall and twinkle away
const SN=900,spk=Array.from({length:SN},()=>({l:0})),skP=new T.BufferAttribute(new Float32Array(SN*3),3),skC=new T.BufferAttribute(new Float32Array(SN*4),4),skG=new T.BufferGeometry();let skN=0;skG.setAttribute('position',skP);skG.setAttribute('C',skC);
const sparks=new T.Points(skG,new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{uH:{value:500}},vertexShader:'attribute vec4 C;uniform float uH;varying vec3 c;void main(){c=C.rgb;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=clamp(C.a*uH/max(.5,-m.z),0.,46.);}',fragmentShader:'varying vec3 c;void main(){float r=length(gl_PointCoord-.5)*2.;if(r>1.)discard;float k=pow(1.-r,2.2);gl_FragColor=vec4(c*k*3.4+vec3(k*k*k)*1.6,1.);}'}));sparks.frustumCulled=false;sparks.renderOrder=6;
const FWK=['#e9a58c','#ffe2a0','#a9d6ea','#c9e3b4','#e8c9a0','#c3bde6','#f0b878'].map(c=>C(c));
function spark(x,y,z,vx,vy,vz,l,s,c){Object.assign(spk[skN=(skN+1)%SN],{x,y,z,vx,vy,vz,l,m:l,s,c})}
// n sparks in a ball, in one or two colours, with a few white ones that crackle at the end
function burst(x,y,z,n,sp,life,c1,c2){n=Math.ceil(n*.55);life*=.85;for(let i=0;i<n;i++){const a=i*2.39996,h=1-2*(i+.5)/n,q=Math.sqrt(1-h*h),k=sp*(i%5?.82+Math.random()*.3:.4);spark(x,y,z,Math.cos(a)*q*k,h*k+1.5,Math.sin(a)*q*k,life*(.65+Math.random()*.5),i%7?.17:.12,i%7?(i&1&&c2?c2:c1):FWK[1])}}
function stepSparks(dt,H){sparks.material.uniforms.uH.value=H;for(let i=0;i<SN;i++){const p=spk[i];if(p.l>0){p.l-=dt;const d=1-Math.min(.9,dt*2.1);p.vx*=d;p.vy=p.vy*d-5.5*dt;p.vz*=d;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;const t=Math.max(0,p.l/p.m),k=Math.min(1,t*2.2)*(t<.4&&Math.random()<.35?.15:1);skP.setXYZ(i,p.x,p.y,p.z);skC.setXYZW(i,p.c.r*k,p.c.g*k,p.c.b*k,p.s*(.5+t*.7))}else if(skC.getW(i)){skC.setW(i,0);skP.setXYZ(i,0,-999,0)}}skP.needsUpdate=skC.needsUpdate=true}
// final picture: bloom, speed blur, film colour
function makePost(R,smooth){const FS=new T.OrthographicCamera(-1,1,1,-1,0,1),q=new T.Mesh(new T.PlaneGeometry(2,2)),sc=new T.Scene();sc.add(q);q.frustumCulled=false;const vs='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',o={type:T.HalfFloatType,format:T.RGBAFormat,minFilter:T.LinearFilter,magFilter:T.LinearFilter};let A=new T.WebGLMultisampleRenderTarget(4,4,o),B=[0,1,2,3].map(()=>new T.WebGLRenderTarget(4,4,{...o,depthBuffer:false}));A.samples=smooth;let lo=0;
 const mk=(u,f)=>new T.ShaderMaterial({uniforms:u,vertexShader:vs,fragmentShader:'varying vec2 v;'+f,depthTest:false,depthWrite:false});
 const br=mk({t:{value:null}},'uniform sampler2D t;void main(){vec3 c=min(texture2D(t,v).rgb,vec3(12.));float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(2.1,6.,l),1.);}');
 const bl=mk({t:{value:null},d:{value:new T.Vector2()}},'uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,v).rgb*.227;c+=(texture2D(t,v+d*1.385).rgb+texture2D(t,v-d*1.385).rgb)*.316;c+=(texture2D(t,v+d*3.23).rgb+texture2D(t,v-d*3.23).rgb)*.0703;gl_FragColor=vec4(c,1.);}');
 const fin=mk({t:{value:null},b1:{value:null},b2:{value:null},sp:{value:0},ex:{value:1},c:{value:new T.Vector2(.5,.6)},tm:U.t},`uniform sampler2D t,b1,b2;uniform float sp,ex,tm;uniform vec2 c;vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
 void main(){vec2 d=v-c;float r=length(d*vec2(.8,1.)),k=sp*smoothstep(.16,.75,r);vec3 a=vec3(0.);
 #ifdef LOWQ
 k=0.;
 #endif
 float j=fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.23)))*43758.5);if(k>.002){for(int i=0;i<10;i++)a+=min(texture2D(t,v-d*k*(float(i)+j)/10.).rgb,vec3(9.));a/=10.;}else a=texture2D(t,v).rgb;

 #ifndef LOWQ
 a+=texture2D(b1,v).rgb*.17+texture2D(b2,v).rgb*.13;
 #endif
 a*=ex*(1.-.16*pow(length(v-.5)*1.25,2.6));a=aces(a*.74);a=pow(a,vec3(1./2.2));
 // film colour: a soft S-curve, cool shadows, clean white highlights, quiet colours lifted more than loud ones
 a=mix(a,a*a*(3.-2.*a),.26);float l=dot(a,vec3(.3,.59,.11)),hi=max(a.r,max(a.g,a.b)),st=hi-min(a.r,min(a.g,a.b));a=mix(vec3(l),a,.84-.12*st);a+=vec3(-.010,.001,.020)*(1.-smoothstep(0.,.5,l));a=clamp(a,0.,1.);a+=(j-.5)*.014;gl_FragColor=vec4(a,1.);}`);
 const pass=(m,to)=>{q.material=m;R.setRenderTarget(to);R.render(sc,FS)};
 return{fin,low(v,n){lo=v;if(A.samples!==n){A.samples=n;A.dispose()}fin.defines=v?{LOWQ:1}:{};fin.needsUpdate=true},size(w,h){A.setSize(w,h);B[0].setSize(w>>2,h>>2);B[1].setSize(w>>2,h>>2);B[2].setSize(w>>4||1,h>>4||1);B[3].setSize(w>>4||1,h>>4||1)},
 render(s,c){R.setRenderTarget(A);R.render(s,c);if(lo){fin.uniforms.t.value=A.texture;pass(fin,null);return}br.uniforms.t.value=A.texture;pass(br,B[0]);const go=(a,b,n)=>{for(let i=0;i<n;i++){bl.uniforms.t.value=a.texture;bl.uniforms.d.value.set(1/a.width,0);pass(bl,b);bl.uniforms.t.value=b.texture;bl.uniforms.d.value.set(0,1/a.height);pass(bl,a)}};go(B[0],B[1],1);bl.uniforms.t.value=B[0].texture;bl.uniforms.d.value.set(0,0);pass(bl,B[2]);go(B[2],B[3],2);fin.uniforms.t.value=A.texture;fin.uniforms.b1.value=B[0].texture;fin.uniforms.b2.value=B[2].texture;pass(fin,null)}}}
