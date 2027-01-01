// BUILDS THE MAP: ground, road, scenery and set pieces, in 80 m blocks.
const vis=[],far=(m,a,b,d)=>{vis.push([m,a,b,d]);return m};
const scene=new T.Scene(),CH=80,chunks={},signs=[],ramps=[],pads=[];
const chunk=s=>{const k=floor((s-S0)/CH);return chunks[k]||(chunks[k]={k,solid:{p:[],n:[],c:[]},grass:[]})};
const m4=new T.Matrix4(),v3=new T.Vector3(),n3=new T.Matrix3();
function place(s,u,y,yaw=0,k=1,ky=k,kx=k){const p=pos(s,u,y);return new T.Matrix4().compose(p,new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),-head(s)-yaw),new T.Vector3(kx,ky,k))}
function add(g,s,u,o={}){if(s<FS&&!o.force)return;if(g.f){setOf(g.f,s,u,{...o,tint:g.tint});return}if(!o.force&&o.y===undefined&&(inRav(s,2)||inCut(s,u,1.7)))return;const y=o.y===undefined?surf(s,u)-(o.sink||0):o.y,m=place(s,u,y,o.yaw||0,o.k||1,o.ky,o.kx),c=chunk(s),t=o.tint||1,put=(d,a,b,col,dark)=>{n3.getNormalMatrix(m);const H=a.length;for(let i=0;i<H;i+=3){const ly=a[i+1];v3.set(a[i],a[i+1],a[i+2]).applyMatrix4(m);d.p.push(v3.x,v3.y,v3.z);v3.set(b[i],b[i+1],b[i+2]).applyMatrix3(n3).normalize();d.n.push(v3.x,v3.y,v3.z);const q=(dark?mix(.55,1,clamp(ly/1.6+.1,0,1)):1)*t;d.c.push(col[i]*q,col[i+1]*q,col[i+2]*q)}};
 const A=g.attributes;put(c.solid,A.position.array,A.normal.array,A.color.array,o.y===undefined);}
const geo=(p,n,c,u)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));if(u)g.setAttribute('uv',new T.Float32BufferAttribute(u,2));return g};
const mesh=(g,m,cast=true,rec=true)=>{const o=new T.Mesh(g,m);o.castShadow=cast;o.receiveShadow=rec;scene.add(o);return o};
// curved surface mapped along the route: f(i,j) gives [s,u,y,colour,skip]
function warp(ni,nj,f,mat=FM.wall,cast=true){const p=[],c=[],ix=[],sk=[];for(let i=0;i<=ni;i++)for(let j=0;j<=nj;j++){const[s,u,y,k,x]=f(i,j);pos(s,u,y,v3);p.push(v3.x,v3.y,v3.z);c.push(k.r,k.g,k.b);sk.push(x)}const w=nj+1;for(let i=0;i<ni;i++)for(let j=0;j<nj;j++){const a=i*w+j;if(sk[a])continue;ix.push(a,a+1,a+w,a+1,a+w+1,a+w)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setIndex(ix);g.computeVertexNormals();return far(mesh(g,mat,cast),f(0,0)[0],f(ni,0)[0],ni>60&&nj>36?900:320)}
const lerpC=(a,b,t)=>a.clone().lerp(b,clamp(t,0,1));
const GC={mk:C('#5fae2c'),mk2:C('#8ccf3e'),bed:C('#2f8f86'),sv:C('#cf9a34'),sv2:C('#86b338'),sv3:C('#dcae48'),gu:C('#e0592c'),gu2:C('#ffa25e'),gu3:C('#b8401f'),gt:C('#7cc23a'),dl:C('#6cbf36'),mud:C('#9a6a3c'),ct:C('#5fb531'),pv:C('#86cf40')};
const LG=[C('#5fae2c'),C('#86c93a')];function landCol(s,u,y,d){const c=landCol0(s,u,y,d),k=1-smooth((s-FS+10)/30);return k?c.lerp(lerpC(LG[0],LG[1],noise(s/7,u/7+40)*1.3-.15),k):c}
function landCol0(s,u,y,d){const z=zw(s),n=noise(s/9+3,u/9+70),m=noise(s/31,u/31+20),o=new T.Color(0,0,0),a=(c,w)=>{o.r+=c.r*w;o.g+=c.g*w;o.b+=c.b*w};
 a(lerpC(GC.mk,GC.mk2,n),z[0]);a(GC.bed,z[1]);a(lerpC(lerpC(GC.sv,GC.sv2,m*1.5-.3),GC.sv3,smooth(1-d/3.5)+n*.35-.1),z[2]);
 const st=.5+.5*sin(y*3.1+n*2.5);a(d>5.5?lerpC(GC.gu,GC.gt,(d-5.5)/6+n-.4):lerpC(lerpC(GC.gu,GC.gu2,smooth(st)*.8),GC.gu3,n*1.1-.5),z[3]);
 a(lerpC(GC.mud,GC.dl,(y+1.3)*1.2+n*.4),z[4]);a(d<5.5?GC.pv:lerpC(GC.ct,GC.pv,m*1.1-.3),z[5]);return o}
const DL=[0,.35,1,2.2,3.8,6,9,13,18,25,34,46,62,84,112,150,200,300,460];
function buildLand(){for(let s=S0;s<S1-CH;s+=CH)for(const sd of[-1,1]){const p=[],n=[],c=[],ix=[],W1=DL.length,rows=CH/4;const a=new T.Vector3,b=new T.Vector3,e=new T.Vector3;for(let i=0;i<=rows;i++)for(let j=0;j<W1;j++){const S=s+i*4,w=W(S),u=sd*(w+DL[j]),f=(q,r)=>{const y=terr(q,r)-(j?0:.02)-(j===W1-1?30:0);return pos(q,r,y,new T.Vector3)};a.copy(f(S,u));p.push(a.x,a.y,a.z);b.copy(f(S+1,u)).sub(a);e.copy(f(S,u+1)).sub(a);b.cross(e).normalize();if(b.y<0)b.negate();n.push(b.x,b.y,b.z);const k=landCol(S,u,terr(S,u),DL[j]);c.push(k.r,k.g,k.b)}
 for(let i=0;i<rows;i++)for(let j=0;j<W1-1;j++){const q=i*W1+j;sd>0?ix.push(q,q+1,q+W1,q+1,q+W1+1,q+W1):ix.push(q,q+W1,q+1,q+1,q+W1,q+W1+1)}const g=geo(p,n,c);g.setIndex(ix);far(mesh(g,MAT.land,false),s,s+CH,560)}}
const RK=[[S0,FL,'tar'],[FL,860,'tar'],[860,1385,'clay'],[1385,1750,'red'],[1750,1874,'plank'],[1874,2016,'pipe'],[2016,2170,'plank'],[2170,S1-90,'tar']];
function buildRoad(){const mats={};for(const[a,b,k]of RK){mats[k]=mats[k]||filmRoad(k);for(let s=a;s<b;s+=CH){const e=min(b,s+CH),p=[],n=[],c=[],uv=[],ix=[];const N=12,rows=Math.ceil((e-s)/2);for(let i=0;i<=rows;i++){const S=min(e,s+i*2),w=W(S);for(let j=0;j<=N;j++){const u=(j/N*2-1)*w,g=ground(S,u);pos(S,u,g,v3);p.push(v3.x,v3.y,v3.z);const q=pos(S,u+.1,ground(S,u+.1),new T.Vector3).sub(v3),t=pos(S+.5,u,ground(S+.5,u),new T.Vector3).sub(v3);q.cross(t).normalize();if(q.y<0)q.negate();n.push(q.x,q.y,q.z);c.push(1,1,1);uv.push(j/N,S/15)}}
  for(let i=0;i<rows;i++){if(inGap(s+i*2+1))continue;for(let j=0;j<N;j++){const q=i*(N+1)+j;ix.push(q,q+1,q+N+1,q+1,q+N+2,q+N+1)}}const g=geo(p,n,c,uv);g.setIndex(ix);far(mesh(g,mats[k],false),s,e,520)}}}
function sign(txt,s,u,o={}){if(s<FS&&!o.force)return;if(!o.force&&inCut(s,u,2))return;const w=o.w||3.4,h=o.h||.95,t=cv(512,Math.round(512*h/w),(g,W,H)=>{g.fillStyle=o.bg||'#14161c';g.fillRect(0,0,W,H);for(let i=0;i<500;i++){g.fillStyle=random()<.5?'rgba(0,0,0,.07)':'rgba(255,255,255,.05)';g.fillRect(random()*W,random()*H,3+random()*12,2)}g.strokeStyle=o.fg||'#fff';g.lineWidth=7;g.strokeRect(9,9,W-18,H-18);g.fillStyle=o.fg||'#fff';g.textAlign='center';g.textBaseline='middle';const L=txt.split('|');let z=H/L.length*.78;do g.font=`800 ${z-=2}px "Barlow Condensed","Arial Narrow",Arial`;while(L.some(l=>g.measureText(l).width>W-54));L.forEach((l,i)=>g.fillText(l,W/2,H*(i+.5)/L.length+(i?-6:6)*(L.length>1)+3))});t.encoding=T.sRGBEncoding;
 const m=new T.Mesh(new T.PlaneGeometry(w,h),patch(new T.MeshStandardMaterial({map:t,roughness:.6}),{plain:1}));m.applyMatrix4(place(s,u,(o.y===undefined?surf(s,u)+2.3:o.y),-(o.yaw||0)));m.castShadow=false;m.receiveShadow=true;scene.add(m);far(m,s,s,190);
 if(!o.nopole){const y=surf(s,u);for(const q of[-w*.36,w*.36])add(M('pst',()=>model([[box(.09,3.2,.09),'#ffffff',0,1.2]])),s+.08,u+q*cos(o.yaw||0),{force:o.force})}else if(o.back)add(M('bk'+w+h,()=>model([[box(w+.12,h+.12,.08),'#ffffff']])),s+.16,u,{y:o.y,yaw:-(o.yaw||0)})}
const {random}=Math;
// arrow boards on the outside of every bend, facing the cars as they arrive
function bendSigns(){for(const[a,b,d]of BENDS){const q=d>0?-1:1,n=abs(d)>90?6:5;for(let i=0;i<n;i++){const s=a+(b-a)*(.12+.7*i/(n-1));if(s>TUN.rock[0]-6&&s<TUN.rock[1]+4||s>TUN.pipe[0]-8&&s<TUN.pipe[1]+8||inGap(s)||inCut(s,q*(W(s)+1),1))continue;const wet=WATER.some(w=>s>w[0]-12&&s<w[1]+8);sign(d>0?'> > >':'< < <',s,q*(W(s)+.7),{w:3.6,h:1.15,bg:'#14161c',fg:'#ffc62e',y:ground(s,W(s))+1.9,yaw:head(s)-head(s-24),force:1,nopole:wet})}}}
function buildScenery(){bendSigns();const r=rng(2026),pk=a=>a[floor(r()*a.length)],R=(a,b)=>a+r()*(b-a);
 sign('SLOW DOWN|CHECKPOINT',345,-(W(345)+1.6),{w:3,h:1.2,bg:'#16357a'});
 // --- Lagoon bridge
 for(let s=436;s<866;s+=10)if(s<630||s>660)add(A.seg(),s,0,{y:0,kx:W(s)/10.2});for(const s of[634.6,658.4])add(A.seg(),s,0,{y:0,kx:W(s)/10.2});
 for(let s=456;s<846;s+=30)add(A.pillar(),s,0,{y:0,kx:W(s)/10.2});for(let s=450;s<846;s+=26)for(const q of[-1,1])if(abs(s-646)>14)add(A.lamp(),s+(q>0?13:0),q*(W(s)+.55),{y:0,yaw:q>0?PI:0});
 for(let i=0;i<64;i++){const s=R(470,835),sd=pk([-1,1]),u=sd*R(17,95);add(A.stilt(floor(r()*4)),s,u,{y:-4.6+R(0,.7),yaw:R(-.6,.6)+(sd<0?PI/2:-PI/2),k:R(.8,1.15)})}for(let i=0;i<26;i++)add(A.canoe(i%2),R(465,840),pk([-1,1])*R(16,60),{y:-6.9,yaw:r()*6.3});
 for(let i=0;i<9;i++)add(A.tower(i%4),R(470,900),pk([-1,1])*R(125,190),{y:-12,yaw:r()});
 sign('CAUTION|BROKEN SPAN AHEAD',560,W(560)-.6,{w:3.4,h:1.2,bg:'#f3b41b',fg:'#1b1a16',y:2.6});sign('JUMP AHEAD',612,-(W(612)-.5),{w:2.8,h:.9,bg:'#c4221b',y:2.6});
 // --- Savanna
 for(let i=0;i<34;i++){const s=R(885,1390),sd=pk([-1,1]),d=R(9,75);if(abs(s-945)<30&&d<45||s>1195&&s<1340&&d<62)continue;add(A.baobab(i%3),s,sd*(W(s)+d),{yaw:r()*6,k:R(.75,1.35),sink:.3})}
 for(let i=0;i<64;i++){const s=R(870,1400),sd=pk([-1,1]),d=R(6,110);if(abs(s-945)<30&&d<45||s>1195&&s<1340&&d<62)continue;add(A.umbrella(i%4),s,sd*(W(s)+d),{yaw:r()*6,k:R(.75,1.5),sink:.2})}
 for(let i=0;i<46;i++){const s=R(870,1390),sd=pk([-1,1]),d=R(2.5,40);if(s>1200&&s<1335)continue;add(pk([A.rock(i%4),A.mound(),A.rock(i%4)]),s,sd*(W(s)+d),{yaw:r()*6,k:R(.5,1.7),sink:.15})}
 for(const[s0,u0]of[[1120,25],[1195,-32]])for(let i=0;i<6;i++){const a=i*1.05;add(A.hut(i%2),s0+cos(a)*8,u0+sin(a)*8,{yaw:a+PI,sink:.15,k:R(.85,1.05)})}
 for(let i=0;i<26;i++){const s=pk([1000,1080,1180])+R(-14,14);add(A.cow(i%3),s,pk([-1,1])*R(15,36),{yaw:r()*6.3,k:R(.85,1.1)})}
 sign('SAFARI|PLAINS',884,W(884)+1,{w:3.8,h:1.4,yaw:-.15});sign('ANIMALS|CROSSING',972,-(W(972)+1),{w:3.4,h:1.2,bg:'#f3b41b',fg:'#1b1a16',yaw:.15});
 buildRock();buildSet();
 // --- Gully
 for(let i=0;i<60;i++){const s=R(1395,1735),sd=pk([-1,1]),d=R(9,90);add(pk([A.palm(i%3),A.mango(i%3),A.umbrella(i%4)]),s,sd*(W(s)+d),{yaw:r()*6,k:R(.8,1.3),sink:.2})}
 for(let i=0;i<14;i++){const s=1420+i*22+R(-5,5),sd=i%2?1:-1;if(i%3===0)add(A.house(i%6,1+i%2),s,sd*(W(s)+14),{yaw:sd<0?PI/2:-PI/2,sink:.4})}
 for(const s of[1476,1590,1684]){warp(2,30,(i,j)=>[s+i*1.1,(j/30*2-1)*(W(s)+6),9.6-sin(j/30*PI)*1.5+(i%2)*.05,C(j%2?'#c98444':'#eba765')]);for(const q of[-1,1])warp(1,30,(i,j)=>[s+1.1+q*1.05,(j/30*2-1)*(W(s)+6),10.6-sin(j/30*PI)*1.5+i*.09,C('#ffe08a')])}
 sign('RED CANYON|ROCKS AHEAD',1352,-(W(1352)+1),{w:3.6,h:1.35,yaw:.15,bg:'#f3b41b',fg:'#1b1a16'});
 // --- Delta
 for(let i=0;i<190;i++){const s=R(1768,2160),sd=pk([-1,1]),d=R(3.5,85),u=sd*(W(s)+d);add(r()<.7?A.mangrove(i%4):A.palm(i%3),s,u,{y:max(terr(s,u),-2.1)-.1,yaw:r()*6,k:R(.8,1.4)})}
 for(let i=0;i<30;i++){const s=R(1775,2150);if(s>1870&&s<2020&&r()<.6)continue;const u=pk([-1,1])*R(15,40);add(A.stilt(floor(r()*4)),s,u,{y:R(.2,.8),yaw:u<0?PI/2:-PI/2,k:R(.8,1)});add(A.canoe(i%2),s+6,u*.8,{y:-1.8,yaw:r()*6})}
 for(const[s,u]of[[1960,62],[2090,-80],[2230,96]]){add(M('flare',()=>model([[cyl(.45,.8,24,16),'#ffffff',0,12],...[4,10,16,22].map(y=>[cyl(.72-y*.012,.78-y*.012,2,16),'#e8321f',0,y])])),s,u,{y:-2});flames.push([s,u])}
 buildPipe();sign('RIVER|DELTA',1766,W(1766)+1,{w:3.8,h:1.35,yaw:-.15});sign('OLD PIPE|NO SMOKING',1866,-(W(1866)+.6),{w:2.8,h:1.1,bg:'#c4221b',yaw:.1});
 // --- Abuja
 for(let i=0;i<30;i++){const s=2200+i*17+R(-4,4),sd=i%2?1:-1;add(A.tower(floor(r()*4)),s,sd*(W(s)+R(48,120)),{yaw:R(-.2,.2)})}for(let s=2190;s<2760;s+=17)for(const q of[-1,1]){if(abs(s-BAO[1])>24&&r()<.6)add(r()<.7?A.umbrella(floor(r()*4)):A.palm(floor(r()*3)),s,q*(W(s)+R(6,30)),{yaw:r()*6,k:R(.8,1.05)});if(s>2560&&floor(s/17)%2)add(A.lamp(),s+8,q*(W(s)+1),{yaw:q>0?PI:0});if(s>2545)add(A.flag(),s+5,q*(W(s)+2))}
 sign('FINAL|SPRINT',2184,W(2184)+1.2,{w:4,h:1.4,yaw:-.15});
 add(A.gate(),LEN,0,{y:0,kx:1.25});sign('FINISH',LEN-1.52,0,{w:15,h:1.7,y:10.75,nopole:1,bg:'#14161c'});
 add(M('line',()=>{const p=[];for(let i=0;i<28;i++)for(let j=0;j<3;j++)p.push([box(.78,.03,.78),(i+j)%2?'#fff':'#141414',-10.53+i*.78,.03,j*.78]);return model(p)}),LEN,0,{y:0,kx:W(LEN)/10.95});
 // hills and clouds all the way
 for(let s=520,i=0;s<2950;s+=130,i++)for(const q of[-1,1])if(r()<.75)put('hill'+i%2,s+R(-30,30),q*R(210,290),{y:-10,k:R(.8,1.35),ky:R(.8,1.5),yaw:r()*6});
 for(let s=300;s<3000;s+=70)put('cloud'+floor(r()*2),s,pk([-1,1])*R(130,460),{y:R(95,190),k:R(1,2.3),yaw:r()*6});
 // grass
 for(let i=0;i<15500;i++){const s=R(862,1400),sd=pk([-1,1]),d=.4+r()*r()*46;if(s>1212&&s<1330&&d<26||inRav(s,1)||abs(s-945)<21&&d<14)continue;const u=sd*(W(s)+d);inCut(s,u,.5)||chunk(s).grass.push(place(s,u,terr(s,u)-.04,r()*6.3,R(.7,1.55)*(d<2?.6:1)))}
 for(let i=0;i<4200;i++){const s=R(1395,1750),sd=pk([-1,1]),u=sd*(W(s)+R(6.5,26));inCut(s,u,.5)||chunk(s).grass.push(place(s,u,terr(s,u)-.04,r()*6.3,R(.6,1.2)))}
 for(let i=0;i<13000;i++){const lag=i%2,s=lag?R(FS,440):R(2175,2740),sd=pk([-1,1]),d=.3+r()*r()*34,u=sd*(W(s)+d);if(inRav(s,1)||abs(s-2425)<21&&d<14)continue;inCut(s,u,.5)||chunk(s).grass.push(place(s,u,terr(s,u)-.04,r()*6.3,R(.55,1.25)*(d<2?.6:1)))}
}
const flames=[],glow=[];
// the great granite dome with a road tunnel
function buildRock(){buildAnts();const[a,b]=TUN.rock,P=[[a,11.1,8.8],[a-3,12.8,11],[a-3.4,18.2,19],[a,28,42],[a+9,46,72],[a+24,58,92],[a+46,62,100],[a+66,55,88],[a+80,40,62],[b+1,20,26],[b+2,12.8,11],[b,11.1,8.8]],Q=[];for(let i=0;i<P.length-1;i++)for(let k=0;k<4;k++)Q.push(P[i].map((v,q)=>mix(v,P[i+1][q],k/4)));Q.push(P[P.length-1]);const g1=C('#b5683a'),g2=C('#8a4a28'),g3=C('#cf8a55'),dk=C('#4a2614');
 warp(Q.length-1,64,(i,j)=>{const t=j/64*PI,[s,x,y]=Q[i],big=clamp((x-10)/20,0,1),n=i&&i<Q.length-1?(noise(s/16+t,t*4+3)-.5)*big*x*.17+(noise(s/7,t*9)-.5)*big*2.4:0,st=smooth(noise(t*7,s/26+4)*1.5-.25);return[s+(noise(t*5,i*.3)-.5)*big*6,-cos(t)*(x+n),sin(t)*(y+n)-1.2,i<3||i>Q.length-4?g2:lerpC(lerpC(g2,g1,st),g3,smooth(y*sin(t)/80)*.8)]},FM.rock);
 warp(46,30,(i,j)=>{const s=a-.3+(b-a+.6)*i/46,t=j/30*PI,n=i&&i<46?(noise(s/5,t*4)-.5)*1.3:0;return[s,cos(t)*(11.1-n),sin(t)*(8.8-n)-1.2,lerpC(C('#b06a3c'),dk,smooth(noise(s/5,t*4)*1.9-.45))]},FM.rock);
 const r=rng(8);for(let i=0;i<34;i++){const s=r()<.5?a-4-r()*18:b+4+r()*14,q=r()<.5?-1:1;add(A.rock(i%4),s,q*(W(s)+2+r()*34),{k:.8+r()*2.6,yaw:r()*6,sink:.2})}sign('ANT NEST|THEY ARE HOME',a-7,-(W(a)+.9),{w:3,h:.9,bg:'#f3b41b',fg:'#1b1a16',yaw:.1})}
function buildPipe(){const[a,b]=TUN.pipe,n=65,r1=C('#38b0d0'),r2=C('#2a8fc0'),r3=C('#8fe3f2');const f=(R,flip)=>(i,j)=>{const s=a+(b-a)*i/n,t=1.12+(2*PI-2.24)*j/36,k=noise(s/3.5,t*3);const open=i%9>5&&j>14&&j<22||(i%16>11&&j>25&&j<32);return[s,(flip?-1:1)*sin(t)*R,8.8-cos(t)*R,floor(i/3)%2?r1:lerpC(r1,r2,.8),open]};warp(n,36,f(8.82,1),FM.roof);warp(n,36,f(9.15,0),FM.roof);
 for(let s=a;s<=b;s+=8.1)warp(2,40,(i,j)=>{const t=1.0+(2*PI-2)*j/40;return[s-.25+i*.25,sin(t)*(i===1?9.55:9.15),8.8-cos(t)*(i===1?9.55:9.15),C('#ffc62e')]},FM.roof);
 for(let s=a+8;s<b;s+=16)for(const q of[-1,1])add(M('psup',()=>model([[box(1.2,5,1.6),'#e8eef2',0,0],[box(1.6,.4,2),'#ff7a2e',0,2.5]])),s,q*9.3,{y:-1})}
function finishWorld(){for(const c of Object.values(chunks)){const a=S0+c.k*CH,b=a+CH;if(c.solid.p.length)far(mesh(geo(c.solid.p,c.solid.n,c.solid.c),FM.wall),a,b,360);if(c.grass.length){const mid=pos(S0+(c.k+.5)*CH,0,0),g=tuftGeo(a+40>850&&a+40<1385).clone();g.boundingSphere=new T.Sphere(new T.Vector3(),75);const m=new T.InstancedMesh(g,MAT.grass,c.grass.length),t=new T.Matrix4().makeTranslation(-mid.x,-mid.y,-mid.z);c.grass.forEach((q,i)=>m.setMatrixAt(i,q.premultiply(t)));m.position.copy(mid);m.receiveShadow=true;scene.add(far(m,a,b,130))}c.solid=c.grass=null}
 const g=[];for(const[s,u,y]of glow){const p=pos(s,u,y);g.push([box(.28,.42,.28),'#ffc46a',p.x,p.y,p.z])}mesh(model(g),MAT.glow,false,false);const f=[];for(const[s,u]of flames){const p=pos(s,u,24);f.push([ball(2,10,8),'#ff8a2a',p.x,p.y,p.z,0,0,0,1,1.7,1])}mesh(model(f),MAT.glow,false,false)}
const _tg=[];function tuftGeo(gold){const z=gold?1:0;if(_tg[z])return _tg[z];const p=[],n=[],c=[],r=rng(4),a=C(gold?'#9a6a1c':'#4a9a20'),b=gold?[C('#e6b040'),C('#d39a2c'),C('#b3bb45')]:[C('#9be03f'),C('#b8ea55'),C('#74c92c')];for(let i=0;i<9;i++){const t=r()*6.28,x=cos(t)*r()*.3,z=sin(t)*r()*.3,h=.45+r()*.55,l=.15+r()*.3,q=r()*6.28,dx=cos(q)*l,dz=sin(q)*l,wx=-sin(q)*.035,wz=cos(q)*.035,k=b[i%3],mx=x+dx*.35,mz=z+dz*.35,my=h*.6;p.push(x-wx,0,z-wz,x+wx,0,z+wz,mx+wx*.7,my,mz+wz*.7,x-wx,0,z-wz,mx+wx*.7,my,mz+wz*.7,mx-wx*.7,my,mz-wz*.7,mx-wx*.7,my,mz-wz*.7,mx+wx*.7,my,mz+wz*.7,x+dx,h,z+dz);for(let j=0;j<9;j++){n.push(dx*.5,1,dz*.5);const m=[0,0,1,0,1,1,1,1,2][j],e=m?lerpC(a,k,m*.5+.1):a;c.push(e.r,e.g,e.b)}}return _tg[z]=geo(p,n,c)}
