// 3D ASSETS: every model is built here from shapes, with colours painted onto the points. Models face -z.
const C=c=>new T.Color(c).convertSRGBToLinear();
const box=(x,y,z)=>new T.BoxGeometry(x,y,z),cyl=(a,b,h,n=10)=>new T.CylinderGeometry(a,b,h,n),ball=(r,a=10,b=8)=>new T.SphereGeometry(r,a,b),cone=(r,h,n=8)=>new T.ConeGeometry(r,h,n);
const lathe=(p,n=12)=>new T.LatheGeometry(p.map(q=>new T.Vector2(q[0],q[1])),n);
const torus=(r,t,a=6,b=14)=>new T.TorusGeometry(r,t,a,b);
// side outline [forward, up] pulled out to a width with soft edges
function side(pts,w,b=.08){const s=new T.Shape(pts.map(p=>new T.Vector2(p[0],p[1]))),g=new T.ExtrudeGeometry(s,{depth:w-2*b,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:2,curveSegments:4});g.translate(0,0,-(w-2*b)/2);g.rotateY(PI/2);return g}
const lump=(g,k,f=2,sd=0)=>{const a=g.attributes.position;for(let i=0;i<a.count;i++){const x=a.getX(i),y=a.getY(i),z=a.getZ(i),q=1+(noise(x*f+sd+40,y*f+z*f*1.3+40)-.5)*k;a.setXYZ(i,x*q,y*q,z*q)}g.computeVertexNormals();return g};
function model(parts){const p=[],n=[],c=[];for(const[g0,col,x=0,y=0,z=0,rx=0,ry=0,rz=0,sx=1,sy=sx,sz=sx]of parts){const g=g0.index?g0.toNonIndexed():g0.clone();g.applyMatrix4(new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),new T.Vector3(sx,sy,sz)));const k=C(col);const P=g.attributes.position.array,N=g.attributes.normal.array;for(let i=0;i<P.length;i++){p.push(P[i]);n.push(N[i])}for(let i=0;i<P.length;i+=3)c.push(k.r,k.g,k.b)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));return g}
const cacheM={},M=(k,f)=>cacheM[k]||(cacheM[k]=f());
// Scenery is named, not built: `add` (world.js) places the smooth model f with these settings. The models are made by blender/scenery*.py and traffic.py
const nm=(f,o)=>(i=0,j)=>({f:typeof f==='string'?f:f(i,j),...(typeof o==='function'?o(i,j):o)}),of=(a,i)=>a[abs(i)%a.length];
const HC=['#ffd27a','#ff9f7a','#8fd3c8','#ffe9c2','#f7b7c8','#a9d977','#8fc3f2'];
const A={
house:nm(i=>'house'+i%2,i=>({tint:of(HC,i)})),stilt:nm('stilt',i=>({tint:of(['#ffd27a','#7fd3e0','#ff9f7a','#a9e077','#f7b7c8'],i)})),tower:nm(i=>'tower'+i%3,i=>({tint:of(['#ffffff','#ffeccb','#d8f0ff'],i)})),hut:nm('hut'),
umbrella:nm(i=>'acacia'+i%2),baobab:nm('baobab'),mango:nm(i=>'tree'+i%2),palm:nm('palm'),mangrove:nm('mangrove'),puff:nm('puff'),
rock:nm(i=>'rock'+i%2),mound:nm('mound'),cow:nm('cow',i=>({tint:of(['#ffffff','#ffd9a8','#e8b088'],i)})),antelope:nm('ante'),canoe:nm('canoe',i=>({tint:of(['#2f9be0','#ff7a2e','#ffcf2e'],i)})),
lamp:nm('lampp'),flag:nm('flag'),gantry:nm('gantryb'),seg:nm('seg'),pillar:nm('pilr'),gate:nm('gate'),tyres:nm('tyresb'),drum:nm('drumb'),crate:nm('crateb'),
coin:()=>M('coin',()=>model([[cyl(.42,.42,.09,20),'#ffb81f',0,0,0,PI/2],[torus(.4,.06,6,20),'#ffdc6b'],...[0,1,2,3,4].map(k=>[cone(.115,.29,4).rotateY(PI/4).translate(0,.13,0),'#a65f00',0,0,0,0,0,k*PI*.4,1,1,.75])]))
};
