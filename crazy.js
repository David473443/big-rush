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
// a friendly giant buried up to the chin. You drive in at the mouth, past the teeth and brain, and out at the back of the neck
function giantHead(s0){const PR=[[-1,16.5],[4,17.2],[10,18.4],[17,18.6],[24,16.8],[30,12.5],[34,7],[36.4,1.2]],R=y=>{let i=1;while(i<PR.length-1&&PR[i][0]<y)i++;const[a,p]=PR[i-1],[b,q]=PR[i];return mix(p,q,clamp((y-a)/(b-a),0,1))},hole=(u,y)=>(u/8.9)**2+(y/7.9)**2<1,sk=C('#c9835a'),s2=C('#a9643f'),hr=C('#2a1a14'),h3=C('#4a2c1e');
 warp(96,44,(i,j)=>{const t=i/96*2*PI+PI,y=-1+j/44*37.4,f=cos(t),r=R(y)*(1+(noise(f*2+7,sin(t)*2+y*.06)-.5)*.05),u=-sin(t)*r,hair=y>25.5+f*3.5+noise(t*9,2)*2.6||f<-.15&&y>11+noise(t*9,5)*3;return[s0-f*r,u,y+(hair?noise(t*16,y*.5)*.9:0),hair?lerpC(hr,h3,noise(t*18,y*.3)):lerpC(sk,s2,noise(t*3,y*.12)*.9-.1),hole(sin((i+.5)/96*2*PI)*r,y+.4)]},FM.bark);
 // inside: red mouth first, then the folds of the brain
 warp(44,34,(i,j)=>{const x=-17.6+i/44*35.2,t=j/34*PI,b=smooth((x+3)/7),n=i&&i<44?mix(i%4<1?.5:0,abs(sin(t*9+sin(x*.9)*2.2+noise(x*.4,t*4)*5))*1.5,b):0;return[s0+x,cos(t)*(9.1-n),sin(t)*(8-n)-.4,lerpC(lerpC(C('#c83a44'),C('#7c1626'),noise(x*.4,t*4)),lerpC(C('#ff9fb4'),C('#c8546f'),1-n/1.5),b)]},FM.bark);
 const W_='#fffaf0',g=M('face',()=>{const p=[];for(const q of[-1,1])p.push([ball(3.5,26,20),W_,q*6.3,20.6,13.6],[ball(1.95,20,16),'#3a8f5c',q*5.9,20.3,15.8],[ball(1.15,16,12),'#0c0c10',q*5.75,20.2,17],[ball(.42,10,8),'#ffffff',q*5.75+.8,21.2,17.75],[lump(ball(3.75,22,12).scale(1,.42,1),.06,1),'#a9643f',q*6.3,23.2,13.5,.25],[lump(box(6.4,1.3,1.6),.3,.8),'#2a1a14',q*6.4,26,15.2,0,q*.25,q*-.14],[lump(ball(3.4,16,14).scale(.5,1.25,.9),.16,.5),'#c9835a',q*19,17,-.5,0,0,q*-.16],[ball(1.7,12,10).scale(.5,1.2,.8),'#8f4f33',q*19.9,17,.5]);
  p.push([lump(ball(3.1,20,16).scale(1,1,.95),.1,.5),'#d08a60',0,13.9,18.6],[lump(ball(1.9,14,12),.1,.6),'#d08a60',-2.5,12.9,17.8],[lump(ball(1.9,14,12),.1,.6),'#d08a60',2.5,12.9,17.8],[ball(.8,10,8),'#6a3422',-1.7,11.9,19.2],[ball(.8,10,8),'#6a3422',1.7,11.9,19.2]);
  for(let i=0;i<=44;i++){const t=i/44*PI;p.push([ball(1.15,10,8),'#c4525a',cos(t)*9.9,sin(t)*8.7-.3,17.2-abs(cos(t))*1.6,0,0,t,1,1,1])}
  for(let i=0;i<9;i++){const t=PI*(.2+.6*i/8);p.push([lump(box(1.45,1.9,.9),.08,.8),W_,cos(t)*8.5,sin(t)*7.3-.1,16.2,0,0,t-PI/2])}
  p.push([cone(.85,3,12),'#e0566a',0,6.4,4,PI],[ball(.95,12,10),'#e0566a',0,5.1,4]);return model(p)});const m=new T.Mesh(g,FM.roof);m.castShadow=m.receiveShadow=true;m.applyMatrix4(place(s0,0,0));scene.add(m);far(m,s0-20,s0+20,330)}
// ants as long as your car, walking on the walls of their nest. Two drawings of the legs take turns
const antG=k=>M('ant'+k,()=>{const c='#7a2a16',d='#511808',p=[[lump(ball(.62,16,12).scale(.9,.85,1.5),.05,1),c,0,.95,1.5],[ball(.36,12,10).scale(.9,.9,1.5),d,0,.86,.25],[lump(ball(.46,14,12).scale(1.05,.9,1),.05,1),c,0,.98,-.75],[ball(.13,8,6),'#0b0b0c',-.33,1.12,-1.02],[ball(.13,8,6),'#0b0b0c',.33,1.12,-1.02]];for(const q of[-1,1]){for(let i=0;i<3;i++){const w=((i+(q>0?1:0)+k)%2?1:-1)*.22,z=-.15+i*.42,z2=z+(i-1)*.75+w;p.push(tube([q*.2,.85,z],[q*1.0,1.35,(z+z2)/2],.06,d),tube([q*1.0,1.35,(z+z2)/2],[q*1.55,0,z2],.045,d))}p.push(tube([q*.15,1.3,-1.05],[q*.42,1.85,-1.45],.035,d),tube([q*.42,1.85,-1.45],[q*.5,1.6,-2.15],.03,d),tube([q*.16,.82,-1.15],[q*.05,.72,-1.55],.06,d))}return model(p)});
let antM=null;const ANTN=34,ants=[];function buildAnts(){const r=rng(5),[a,b]=TUN.rock;for(let i=0;i<ANTN;i++){const wall=i<26;ants.push({s:a+r()*(b-a),t:wall?(r()<.5?.16+r()*.9:PI-.16-r()*.9):0,w:wall,u:(r()<.5?-1:1)*(W(a)+3+r()*9),d:r()<.5?-1:1,v:2.2+r()*2.6,k:.75+r()*.5,p:r()*9});if(!wall)ants[i].s=r()<.5?a-8-r()*55:b+6+r()*40}
 antM=[0,1].map(k=>{const m=new T.InstancedMesh(antG(k),new T.MeshStandardMaterial({vertexColors:true,roughness:.32,metalness:.1}),ANTN);m.frustumCulled=false;m.castShadow=true;scene.add(m);return m});
 // nursery: eggs, and glowing mushrooms for light
 const egg=M('eggs',()=>{const p=[],q=rng(3);for(let i=0;i<11;i++)p.push([ball(.34,12,10).scale(1,1,1.45),'#fff3dc',(q()-.5)*2.4,.25+q()*.5,(q()-.5)*2.6,0,q()*6,q()]);return model(p)}),mu=M('mush',()=>model([[cyl(.1,.16,1.1,8),'#e9dcc0',0,.55],[ball(.55,14,8).scale(1,.6,1),'#59e0c8',0,1.1],[cyl(.07,.11,.7,8),'#e9dcc0',.6,.35,.2],[ball(.36,12,8).scale(1,.6,1),'#8af0ff',.6,.72,.2]]));
 for(let s=a+7;s<b-4;s+=6.5)for(const q of[-1,1]){const e=r()<.55,m=new T.Mesh(e?egg:mu,e?FM.roof:MAT.glow);m.applyMatrix4(place(s+r()*3,q*(W(s)+.55),0,r()*6,e?.8:.75));scene.add(far(m,s-3,s+3,150))}}
const aX=new T.Vector3(),aY=new T.Vector3(),aZ=new T.Vector3(),aP=new T.Vector3(),aQ=new T.Vector3(),aM=new T.Matrix4(),aS=new T.Vector3();
function stepAnts(dt,t){if(!antM)return;const[a,b]=TUN.rock,on=viewS>a-240&&viewS<b+50;for(const m of antM)m.visible=on;if(!on)return;const k=floor(t*9)%2;antM[0].visible=k===0;antM[1].visible=k===1;ants.forEach((n,i)=>{n.s+=n.d*n.v*dt;if(n.w){if(n.s>b-2)n.d=-1;if(n.s<a+2)n.d=1}else if(n.s>b+50)n.s=a-65;else if(n.s<a-65)n.s=b+50;else if(n.s>a-5&&n.s<b+4)n.d*=-1,n.s+=n.d*6*dt+n.d*.5;
  const at=(s,o)=>n.w?pos(s,cos(n.t+sin(s*.2+n.p)*.1)*10.3,sin(n.t+sin(s*.2+n.p)*.1)*8.1-1.2,o):pos(s,n.u,surf(s,n.u),o);at(n.s,aP);at(n.s+n.d*.6,aQ);aZ.copy(aP).sub(aQ).normalize();if(n.w){pos(n.s,0,2.6,aY).sub(aP).normalize()}else aY.set(0,1,0);aX.crossVectors(aY,aZ).normalize();aY.crossVectors(aZ,aX);aM.makeBasis(aX,aY,aZ).scale(aS.setScalar(n.k)).setPosition(aP);for(const m of antM)m.setMatrixAt(i,aM)});for(const m of antM)m.instanceMatrix.needsUpdate=true}
// a fallen giant you ride along the top of
function bigLog(p){const n=p.b-p.a;warp(n,18,(i,j)=>{const x=i,k=min(1,x/p.rise),t=j/18*PI,r=1+(noise(t*8,x*.25)-.5)*.14*min(1,sin(t)<.95?1:.2),w=1.3+1.5*k;return[p.a+x,p.u-cos(t)*w*r,p.h*k*sin(t)*(sin(t)>.93?1:r)+.02,lerpC(C('#b87449'),C('#8a5233'),smooth(noise(t*12,x*.1)*1.4-.2))]},FM.bark);add(A.roots(),p.a+4,p.u,{y:0})}
// ravine walls and floor under the missing road
function ravine(g){const n=g[1]-g[0];warp(n,14,(i,j)=>{const s=g[0]+i,u=(j/7-1)*(W(s)+.6),k=i===0||i===n?0:min(1,min(i,n-i)/3),d=i&&i<n?noise(s*.7,u*.5)*1.4:0;return[s,u,-k*13+d,lerpC(C('#9c4524'),C('#4a1d12'),k*.8+noise(u*.5,s)*.2)]},FM.rock)}
let birds;const BN=16;
function buildSet(){giantHead(BAO[1]);for(const s of BAO){if(s===BAO[0])hollowTree(s);for(const q of[-1,1])add(A.baobab(q>0?1:2),s+q*7,q*(q>0?33:29),{k:1.9,sink:.6,yaw:q})}for(const p of ramps)if(p.rise)bigLog(p);for(const g of RAV)ravine(g);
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
