// THE CRAZY STUFF: giant trees and logs you drive through, plus moving obstacles.
const aim=v=>new T.Matrix4().makeRotationFromQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),v));
const CROWN=[];Object.assign(A,{
crown:()=>M('crown',()=>{const r=rng(12),b='#b47a5a',p=[];for(let k=0;k<15;k++){const a=k*2.4,t=.35+(k%5)*.2,l=8+r()*5,x=cos(a),z=sin(a),bx=x*3.4,bz=z*3.4,y=30,dx=sin(t)*l,dy=cos(t)*l;p.push([cyl(.45,1.5,l,14),b,bx+x*dx/2,y+dy/2,bz+z*dx/2,0,-a,-t]);const ex=bx+x*dx,ez=bz+z*dx,ey=y+dy;for(let q=0;q<4;q++){const a2=a+(q-1.5)*.7,t2=.2+r()*.9,l2=3+r()*3;p.push([cyl(.08,.42,l2,5),b,ex+cos(a2)*sin(t2)*l2*.45,ey+cos(t2)*l2*.45,ez+sin(a2)*sin(t2)*l2*.45,0,-a2,-t2]);if(q%2)CROWN.push([ex+cos(a2)*sin(t2)*l2,ey+cos(t2)*l2,ez+sin(a2)*sin(t2)*l2])}}return model(p)}),
roots:()=>M('roots',()=>{const b='#a56a45',p=[];for(const x of[-1,1])p.push([lump(cyl(.35,.75,6.5,10),.2,1.2),b,x*3,.55,-1,1.45,x*.42,0],[lump(cyl(.2,.5,3.4,8),.2,1.4),b,x*3.2,1.5,-15,.3,0,-x*1.15],[cyl(.42,.42,.1,10),'#ffd9a0',x*4.75,2.2,-15,0,0,-x*1.15]);return model(p)})});
const bark=(t,y,k=0)=>lerpC(lerpC(C('#b0714f'),C('#865038'),smooth(noise(t*14,y*.1+k)*1.4-.2)),C('#d39a70'),noise(t*5+5,y*.2)*.6);
// a baobab big enough to drive through
function hollowTree(s0){const PR=[[-1,19.4],[3,17.5],[9,18],[15,17.6],[21,14],[26,9],[31,6]],R=y=>{let i=1;while(i<PR.length-1&&PR[i][0]<y)i++;const[a,p]=PR[i-1],[b,q]=PR[i];return mix(p,q,smooth((y-a)/(b-a)))},hole=(u,y)=>(u/8.9)**2+(y/7.9)**2<1;
 warp(90,38,(i,j)=>{const t=i/90*2*PI+PI,y=-1+j/38*33,r=R(y)*(1+(noise(cos(t)*2.4+7,sin(t)*2.4+y*.07)-.5)*.16)+(noise(t*11,y*.1)-.5)*.8,u=-sin(t)*r;return[s0-cos(t)*r,u,y,bark(t,y),hole(sin((i+.5)/90*2*PI)*r,y+.4)]},FM.bark);
 warp(30,26,(i,j)=>{const x=-17.4+i/30*34.8,t=j/26*PI,n=i&&i<30?(noise(x*.8,t*5)-.5)*1.1+(i%4<1?-.25:.1):0;return[s0+x,cos(t)*(9.1-n),sin(t)*(8-n)-.4,lerpC(C('#d98f62'),C('#8a5238'),noise(x*.3,t*4)*1.2-.1)]},FM.bark);
 const lip=M('lip',()=>{const p=[];for(let i=0;i<=40;i++){const t=i/40*PI,k=.75+noise(i*1.7,3)*.6;p.push([lump(ball(1.1,10,8),.3,1.1,i*3),'#a86a4c',cos(t)*9.7,sin(t)*8.4-.3,(i%3-1)*.4,0,0,t,k,1.5,1.3*k])}return model(p)});for(const q of[-1,1])add(lip,s0+q*15.9,0,{y:0});add(A.crown(),s0,0,{y:0});for(const[x,y,z]of CROWN)add(A.puff(),s0-z,x,{y,k:3.4,yaw:x})}
// a fallen giant you ride along the top of
function bigLog(p){const n=p.b-p.a;warp(n,18,(i,j)=>{const x=i,k=min(1,x/p.rise),t=j/18*PI,r=1+(noise(t*8,x*.25)-.5)*.14*min(1,sin(t)<.95?1:.2),w=1.3+1.5*k;return[p.a+x,p.u-cos(t)*w*r,p.h*k*sin(t)*(sin(t)>.93?1:r)+.02,lerpC(C('#b87449'),C('#8a5233'),smooth(noise(t*12,x*.1)*1.4-.2))]},FM.bark);add(A.roots(),p.a+4,p.u,{y:0})}
// ravine walls and floor under the missing road
function ravine(g){const n=g[1]-g[0];warp(n,14,(i,j)=>{const s=g[0]+i,u=(j/7-1)*(W(s)+.6),k=i===0||i===n?0:min(1,min(i,n-i)/3),d=i&&i<n?noise(s*.7,u*.5)*1.4:0;return[s,u,-k*13+d,lerpC(C('#9c4524'),C('#4a1d12'),k*.8+noise(u*.5,s)*.2)]},FM.rock)}
let birds;const BN=16;
function buildSet(){for(const s of BAO){hollowTree(s);for(const q of[-1,1])add(A.baobab(q>0?1:2),s+q*7,q*(q>0?33:29),{k:1.9,sink:.6,yaw:q})}for(const p of ramps)if(p.rise)bigLog(p);for(const g of RAV)ravine(g);
 const r=rng(41);for(const[s0,u0,n]of[[890,24,9],[1040,-27,12],[1085,26,12],[1135,-24,9],[2215,24,8],[2300,-26,10],[2565,28,8]])for(let i=0;i<n;i++)add(A.antelope(i),s0+(r()-.5)*32,u0+(r()-.5)*13,{yaw:(r()-.5)*5,k:.95+r()*.35});
 const g=geo([0,0,-.35,.12,0,.3,-.12,0,.3, 0,0,-.15,1.1,.22,.12,.1,0,.2, 0,0,-.15,-.1,0,.2,-1.1,.22,.12],Array(9).fill([0,1,0]).flat(),Array(27).fill(.02));birds=new T.InstancedMesh(g,patch(new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide}),{plain:1}),BN);birds.frustumCulled=false;scene.add(birds)}
const bq=new T.Quaternion(),bs=new T.Vector3(),bm=new T.Matrix4(),bv=new T.Vector3(),BUP=new T.Vector3(0,1,0);
function stepBirds(t){for(let i=0;i<BN;i++){const f=i<9?0:1,k=(t*(f?.055:.04)+f*.5)%1,u=(k*2-1)*60*(f?-1:1)+(i%4)*2.4;pos(viewS+62+f*26+(i%5)*2.6+sin(t*.6+i)*1.2,u,15+f*4+sin(i*2.1+t*.8)*1.6,bv);birds.setMatrixAt(i,bm.compose(bv,bq.setFromAxisAngle(BUP,(f?PI/2:-PI/2)+.25),bs.set(1.1,1.1*sin(t*11+i*1.7)*2.4,1.1)))}birds.instanceMatrix.needsUpdate=true}
// moving obstacles. Each one sets its own place every frame.
const rollU=(o,t)=>sin(o.ph+t*.7)*(W(o.s)-1.7);
const CZ_={
 thorn(o,dt,on){o.ph+=dt*1.15;o.u=sin(o.ph)*(W(o.s)-1.6);o.y=1.62;o.rz=-o.u/1.6},
 boulder(o,dt,on){if(on&&o.s-P.s<105&&!inGap(o.s-3))o.s-=dt*7;o.y=1.55+abs(sin(o.s*.35))*.35;o.rx=-(o.s0-o.s)/-1.7},
 gtyre(o,dt,on){if(on&&o.s-P.s<115&&!inGap(o.s-3))o.s-=dt*8.5;o.u=o.u0+sin((o.s0-o.s)*.09)*1.5;o.y=1.7+abs(sin(o.s*.28))*.6;o.rx=(o.s0-o.s)/1.7},
 wreck(o,dt){o.ph+=dt*1.4;const a=sin(o.ph)*.98;o.rz=a;o.u=sin(a)*7;o.y=9.6-cos(a)*7-.9},
 slog(o,dt){CZ_.wreck(o,dt)},
 sweep(o,dt){o.ph+=dt*1.1;o.y=0;o.ry=o.ph},
 // rolls from one side of the road to the other and back. rollU is also used by the rivals to steer round it
 fall(o,dt){o.ph+=dt*.7;o.u=rollU(o,0);o.y=1.1;o.rz=-o.u/1.1},
 croc(o,dt){o.ph+=dt*1.5;const q=o.u0<0?-1:1;o.u=q*(6.9+sin(o.ph)*3.4);o.y=0;o.jaw.rotation.x=.12+.55*abs(sin(o.ph*2.6))},
 stamp(o,dt,on){if(on&&!o.go&&o.s-P.s<P.v*2.3&&o.s>P.s)o.go=1;if(o.go&&abs(o.u)<40){const q=o.u0<0?1:-1;o.u+=q*10*dt;o.ph+=dt*13;o.y=abs(sin(o.ph))*.5;o.rx=sin(o.ph)*.16}}};
