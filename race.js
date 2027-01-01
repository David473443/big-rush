// THE RACE: rival drivers, shortcuts, weapons, power-ups and places. Everything here is original to Big Rush.
// ---------- shortcuts: side trails that leave the road, miss the obstacles and run faster
const inCutS=(s)=>CUT.find(c=>s>=c.a&&s<=c.b);
// which strips can be driven at s: the road, and the side trail when there is one
function lim(s,u){const L=W(s)-1.05,c=inCutS(s);if(!c)return clamp(u,-L,L);const m=cutU(c,s),a=m-CUTW+1,b=m+CUTW-1;if(a<=L&&b>=-L)return clamp(u,min(-L,a),max(L,b));if(abs(u)<=L||u>=a&&u<=b)return u;const r=clamp(u,-L,L),p=clamp(u,a,b);return abs(r-u)<abs(p-u)?r:p}
const onCut=(s,u)=>abs(u)>W(s)-.6&&!!inCutS(s);
function buildCuts(){const c1=C('#f0ac6a'),c2=C('#d98648'),r=rng(64);for(const c of CUT){const n=Math.ceil((c.b-c.a)/2);
 warp(n,8,(i,j)=>{const s=mix(c.a,c.b,i/n),k=j/4-1,e=abs(k);return[s,cutU(c,s)+k*(.2+.8*smooth(min(s-c.a,c.b-s)/9))*(CUTW+(noise(s*.4,j)-.5)*.5),.045-e*e*.02,lerpC(lerpC(c1,c2,noise(s*.6,j*1.3)*1.4-.3),C('#ffd98a'),smooth((e-.7)/.3)*.6)]},MAT.ramp,false);
 for(let s=c.a+20;s<c.b-18;s+=4.2){const w=W(s),e=abs(cutU(c,s))-CUTW;if(e-w<1.6)continue;const u=c.q*(w+(e-w)*.5);add(r()<.5?A.rock(floor(r()*4)):pk3(r),s,u,{k:.55+r()*.35,yaw:r()*6,force:1})}
 sign(c.q>0?'SHORTCUT >>':'<< SHORTCUT',c.a-3,c.q*(W(c.a-3)+2.4),{w:3.6,h:1.05,bg:'#ffc62e',fg:'#1b1a16',y:2.7,force:1});
 pads.push({s:mix(c.a,c.b,.36),u:cutU(c,mix(c.a,c.b,.36)),w:1.7},{s:mix(c.a,c.b,.72),u:cutU(c,mix(c.a,c.b,.72)),w:1.7});for(let s=c.a+18;s<c.b-14;s+=5)coins.push({s,u:cutU(c,s),y:.95})}}
const pk3=r=>r()<.5?A.tyres():A.mound();
// ---------- pick-up crates (black and gold, with a firework star)
const bags=[],BAGS=[128,284,440,585,690,812,985,1125,1205,1395,1530,1630,1760,1865,2030,2190,2360,2445,2560];
const bagG=()=>M('bag',()=>{const p=[[box(1.05,1.05,1.05),'#1a1c24']];for(const a of[-.5,.5])for(const b of[-.5,.5])p.push([box(.14,1.16,.14),'#ffc62e',a,0,b],[box(1.16,.14,.14),'#ffc62e',0,a,b],[box(.14,.14,1.16),'#ffc62e',a,b,0]);for(let i=0;i<3;i++)p.push([box(.1,.66,1.1),'#ff8a1c',0,0,0,0,0,i*PI/3],[box(1.1,.66,.1),'#ff8a1c',0,0,0,i*PI/3]);return model(p)});
function buildBags(){for(const s0 of BAGS){let s=s0;while(inGap(s)||inGap(s+6)||ramps.some(p=>s>p.a-9&&s<p.b+3))s+=3;for(const u of[-7.2,-3.6,0,3.6,7.2])addBag(s,u*(pipeW(s)>.3||baoW(s)>.3?.8:1))}for(const c of CUT){const s=mix(c.a,c.b,.54);addBag(s,cutU(c,s))}}
function addBag(s,u){const m=new T.Mesh(bagG(),MAT.toy);m.castShadow=true;m.visible=false;scene.add(m);bags.push({s,u,m,off:0})}
function stepBags(dt,t){for(const b of bags){b.off-=dt;const on=b.off<=0&&b.s>viewS-8&&b.s<viewS+170;b.m.visible=on;if(on){pos(b.s,b.u,ground(b.s,b.u)+1.25+sin(t*2.6+b.u)*.14,b.m.position);b.m.rotation.set(.12,t*1.7+b.s,0)}}}
// ---------- power-ups
const ITEM={
 pepper:{n:'Sky Rocket',d:'Chases the car in front',c:'#d3222a',i:'<path d="M31 5c5 5 1 15-9 23l-7-7C23 11 28 3 31 5z" fill="#ff3b3b"/><path d="M15 21l-7 3 4 2M22 28l-3 7-2-4" fill="#ffd23f"/><path d="M12 31l-7 8M16 33l-4 7" stroke="#ffb01f" stroke-width="3" stroke-linecap="round"/>'},
 puff:{n:'Triple Burst x3',d:'Three quick fireworks',c:'#7a3fe0',i:'<g stroke-width="3" stroke-linecap="round"><path d="M13 20V9M13 20l9-6M13 20l9 6M13 20v11M13 20l-9 6M13 20l-9-6" stroke="#ffd23f"/><path d="M32 16V8M32 16l6 4M32 16l-6 4" stroke="#4fd8ff"/><path d="M31 34v-7M31 34l6 4M31 34l-6 4" stroke="#ff5fa8"/></g>'},
 oil:{n:'Oil Slick',d:'Drop it behind you',c:'#3a4454',i:'<path d="M22 5c8 11 12 16 12 22a12 12 0 0 1-24 0c0-6 4-11 12-22z" fill="#11161f"/><path d="M16 27a6 6 0 0 0 6 6" stroke="#9fb4d0" stroke-width="3" fill="none" stroke-linecap="round"/>'},
 shield:{n:'Shield',d:'Blocks one hit',c:'#1c9a6a',i:'<path d="M22 5l15 5c0 14-4 23-15 29C11 33 7 24 7 10z" fill="#35c78c"/><path d="M22 11v21" stroke="#e6fff4" stroke-width="3" stroke-linecap="round"/>'},
 zobo:{n:'Turbo',d:'Long, strong boost',c:'#e0661a',i:'<path d="M26 3L10 25h10l-4 16 18-24H23z" fill="#ffd23f" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>'}};
const rank=r=>1+ALL.filter(o=>o!==r&&(o.fin&&(!r.fin||o.fin<r.fin)||!r.fin&&!o.fin&&o.s>r.s)).length,ORD=['','1st','2nd','3rd','4th','5th','6th'];
function giveItem(r){const k=rank(r),b=k===1?['oil','shield','oil','puff','shield']:k<4?['pepper','puff','shield','oil','zobo','pepper']:['pepper','zobo','pepper','puff','zobo'];r.item=b[floor(random()*b.length)];r.ic=r.item==='puff'?3:1;r.it=1.2+random()*3.5;if(r===P){itemS();showItem()}}
const shots=[],slicks=[];
const shotG={seed:()=>M('s1',()=>model([[cyl(.15,.15,.62,12),'#1b1d24',0,0,0,PI/2],[cyl(.155,.155,.1,12),'#ffd23f',0,0,-.12,PI/2],[cyl(.155,.155,.1,12),'#ffd23f',0,0,.16,PI/2],[cone(.2,.34,12),'#ffd23f',0,0,-.47,-PI/2],[cyl(.025,.025,.9,6),'#e8cf9a',.13,0,.45,PI/2]])),
 puff:()=>M('s2',()=>model([[cyl(.15,.15,.62,12),'#7a3fe0',0,0,0,PI/2],[cyl(.155,.155,.1,12),'#4fd8ff',0,0,-.12,PI/2],[cyl(.155,.155,.1,12),'#4fd8ff',0,0,.16,PI/2],[cone(.2,.34,12),'#4fd8ff',0,0,-.47,-PI/2],[cyl(.025,.025,.9,6),'#e8cf9a',.13,0,.45,PI/2]])),
 pepper:()=>M('s3',()=>model([[cyl(.15,.15,.62,12),'#e0222c',0,0,0,PI/2],[cyl(.155,.155,.1,12),'#ffe27a',0,0,-.12,PI/2],[cyl(.155,.155,.1,12),'#ffe27a',0,0,.16,PI/2],[cone(.2,.34,12),'#ffe27a',0,0,-.47,-PI/2],[cyl(.025,.025,.9,6),'#e8cf9a',.13,0,.45,PI/2]])),
 oil:()=>M('s4',()=>model([[lump(cyl(1.35,1.4,.04,24),.3,1.6),'#a63208',0,.03],[lump(cyl(.95,1,.04,20),.35,2),'#f0701c',.1,.05],[cyl(.2,.24,.03,12),'#ffb45a',-.3,.08,-.25]]))};
function fire(r,kind,at){r.m.kick=1;const g=r.m.gun,m=new T.Mesh(shotG[kind](),MAT.toy);m.castShadow=kind!=='seed';m.scale.setScalar(kind==='seed'?.85:kind==='puff'?1.1:1.9);scene.add(m);const q={k:kind,o:r,s:r.s+2.6,u:r.u+(kind==='seed'?0:0),y:r.y+g[1],v:max(r.v,10)+(kind==='pepper'?24:42),vu:0,t:kind==='pepper'?7:1.7,m,tg:null,gd:0,c:FWK[(r.fc=(r.fc||r.id)+1)%7]};
 if(r.net){if(at&&at!==r){q.tg=at;if(kind!=='pepper')q.t=2.6;else if(at===P)msg('Rocket behind you!','Swerve hard to dodge it')}}
 else if(kind==='pepper'){let b=170;for(const o of ALL)if(o!==r&&!o.fin&&o.s>r.s+1&&o.s-r.s<b){b=o.s-r.s;q.tg=o}if(r===P)q.tg=LK&&!LK.t&&lkOk(LK)&&lkC>=1?LK:null;if(q.tg===P&&clock<(P.rk||0)&&clock>(P.rk||0)-20)q.tg=null;if(q.tg===P)P.rk=clock+12;if(q.tg===P)msg('Rocket behind you!','Swerve hard to dodge it')}
 else if(r===P&&lkOk(LK)&&lkC>=1){q.t=2.6;if(LK.t)q.to=LK;else q.tg=LK}
 else{let b=60;for(const o of ALL)if(o!==r&&o.s>r.s+2&&o.s-r.s<b&&abs(o.u-r.u)<2.6){b=o.s-r.s;q.vu=clamp((o.u-r.u)/(b/(q.v-o.v)),-5,5)}} // small aim help
 if(NET.race)NET.fired(r,kind,q.tg);shots.push(q);pos(q.s,q.u,q.y,V);puff(V.x,V.y,V.z,0,1,0,.2,1.6,.35,C('#ffe2a8'),.5);if(abs(r.s-P.s)<60)shotS(kind)}
const hitMk=()=>{const e=$('lock');e.classList.remove('hit');void e.offsetWidth;e.classList.add('hit');beep(1760,.05)};
// AIM LOCK: the target your cannon follows. The nearest rival ahead, or a thing in your path if nobody is in range
const canPop=o=>!o.fly&&(o.kind==='soft'||['thorn','boulder','rock','fall'].includes(o.t));let LK=null,lkT=0;
let lkC=0; // how full the lock is, 0 to 1
const lkOk=o=>o&&o.s-P.s>3&&(o.t?canPop(o)&&o.s-P.s<50&&abs(o.u-P.u)<3.5:!o.fin&&o.s-P.s<80);
function findLock(){let b=null,k=1e9;for(const o of RC)if(lkOk(o)){const q=o.s-P.s+abs(o.u-P.u)*2-(o===LK?10:0);if(q<k){k=q;b=o}}if(!b)for(const o of obs)if(lkOk(o)&&o.s-P.s<k){k=o.s-P.s;b=o}return b}
function drawLock(){const e=$('lock');if(mode!=='race'||P.fin){LK=null;e.hidden=true;return}if(!lkOk(LK)||clock>lkT||clock<lkT-1){const o=findLock();if(o!==LK){LK=o;lkC=0}lkT=clock+.8}
 const full0=lkC>=1,d=min(.1,max(0,clock-(drawLock.t||0)));drawLock.t=clock;if(LK)lkC=clamp(lkC+(LK.t||abs(LK.u-P.u)<7?abs(LK.uv||0)>7?-1.5:1.5:-.7)*d,0,1);if(lkC>=1&&!full0){beep(1320,.07);e.classList.remove('on');void e.offsetWidth;e.classList.add('on')}e.classList.toggle('full',!!LK&&lkC>=1);e.style.setProperty('--p',lkC*360+'deg');
 e.classList.toggle('free',!LK);if(!LK){pos(P.s+30,clamp(P.u+P.uv*.3,-W(P.s+30),W(P.s+30)),P.y+1.3,V).project(cam);e.hidden=V.z>1;e.style.transform=`translate(${(V.x+1)/2*VW|0}px,${(1-V.y)/2*VH|0}px) scale(.55)`;return}pos(LK.s,LK.u,(LK.t?surf(LK.s,LK.u)+LK.y:LK.y)+1,V).project(cam);e.hidden=V.z>1||abs(V.x)>1.1;e.style.transform=`translate(${(V.x+1)/2*VW|0}px,${(1-V.y)/2*VH|0}px) scale(${clamp(1.5-(LK.s-P.s)/60,.55,1.3)})`}
const boom=(s,u,y,big,col)=>{pos(s,u,y,V);const x=V.x,yy=V.y,z=V.z;if(abs(s-viewS)<170){const c=col||FWK[floor(random()*7)],l=LITE?.5:1;burst(x,yy+.6,z,(big?110:46)*l,big?15:10,big?1.15:.8,c,FWK[floor(random()*7)]);if(big)burst(x,yy+.6,z,34*l,7,.9,FWK[1]);popS(big)}for(let i=0;i<(big?14:5);i++)puff(x,yy,z,(random()-.5)*(big?9:4),random()*(big?6:3),(random()-.5)*(big?9:4),big?.6:.25,big?3.4:1.8,.4+random()*.5,C(i%3?'#ff8a2a':'#5a4438'),.6);if(abs(s-P.s)<70)thud(big?1.3:.5)};
// something hits a racer: k = how hard, 0 to 1
function hurt(r,k,by){if(r.net||r.safe>0||r.fin)return; // a friend's phone decides what happens to that friend's car
 if(r.shield>0){r.shield=0;boom(r.s,r.u,r.y+1);if(r===P)msg('Shield saved you!','');return}
 if(k<.5){if(clock<r.sl&&clock>r.sl-3)return;r.sl=clock+1.2;if(NET.race)NET.hurt(r,k,by);r.v*=.8;r.spin+=(random()<.5?-1:1)*.45;if(r===P)P.shake=max(P.shake,.25);return}
 if(NET.race)NET.hurt(r,k,by);r.v*=k>.9?.22:.4;r.boost=0;r.safe=k>.9?2:1.5;r.spin=(random()<.5?-1:1)*PI*2*(k>.9?2:1);if(k>.9&&!r.air){r.air=1;r.at=0;r.vy=5.5;r.over=inGap(r.s);r.trick=null}
 if(r===P){P.shake=1;hits++;if(by)msg('You were hit!',nameOf(by)+' got you')}else if(by===P){cash+=3;msg('Direct hit!','You hit '+nameOf(r)+'  +3 coins')}}
const BLAST=['danfo','keke','car','cart','crate','drum','tyres','cone','barricade','rock','mound','thorn','boulder','gtyre','fall','croc','log'];
// is height y level with the obstacle? A rock still waiting in the sky is not
const hitY=(o,y)=>{const b=surf(o.s,o.u)+(o.cz&&o.t!=='wreck'&&o.t!=='slog'?max(0,o.y-1.8):o.y);return y<b+o.h+.4&&y>b-.6};
const near0=(q,t)=>(q.tg.s-q.s)/max(6,q.v-q.tg.v)<t;
// a locked shot always connects, unless the target swerves hard just before it lands
function dodged(q){const g=q.tg;if(g.net||abs(g.uv)<(q.k==='pepper'?6:3.8)||g.s<q.s||!near0(q,q.k==='pepper'?.6:.4))return false;q.tg=null;q.t=min(q.t,1.1);q.vu=-Math.sign(g.uv)*3;q.miss=g;say({get s(){return g.s},get u(){return g.u},h:2.6},'Dodged!');if(NET.race)NET.hurt(g,0,q.o);if(g===P){whoosh();P.nit=min(1,P.nit+.15)}return true}
function stepShots(dt){for(let i=shots.length-1;i>=0;i--){const q=shots[i],a=q.s;q.t-=dt;if(q.tg&&!q.tg.fin&&!dodged(q)){const d=q.tg.s-q.s;q.v=mix(q.v,q.tg.v+(q.k!=='pepper'?42:d>12?26:18),min(1,dt*3));q.vu=q.k==='pepper'?clamp((q.tg.u-q.u)*5,-16,16):clamp((q.tg.u-q.u)/max(.05,d/max(10,q.v-q.tg.v))+q.tg.uv,-48,48)}else if(q.to&&!q.to.fly)q.vu=clamp((q.to.u-q.u)*9,-16,16);q.s+=q.v*dt;q.u+=q.vu*dt;const g=G(q.s,q.u);q.y=q.tg?mix(q.y,q.tg.y+.9,min(1,q.k==='pepper'?dt*5:dt/max(.05,(q.tg.s-q.s)/max(10,q.v-q.tg.v)))):max(g+.75,q.y-(q.y>g+1.1?5:0)*dt);let dead=q.t<=0||q.s>LEN+60;
  if(!dead)for(const r of ALL)if(r!==q.o&&r!==q.miss&&r.s>a-1.9&&r.s<q.s+1.9&&(r===q.tg||abs(r.u-q.u)<1.6&&q.y>r.y-.9&&q.y<r.y+3.1)){if(q.o===P&&r!==P&&!r.net){hitMk();if(q.k==='seed'&&r.safe<=0)say({get s(){return r.s},get u(){return r.u},h:2.4},'Hit!')}hurt(r,q.k==='seed'?.2:q.k==='puff'?.7:1,q.o);dead=2;break}
  if(!dead)for(const o of obs)if(!o.fly&&o.kind!=='slow'&&o.s>a-o.hl-.4&&o.s<q.s+(o.t==='sweep'?.6:o.hl)&&abs(o.u-q.u)<o.hw+.35&&hitY(o,q.y)){if(o.kind==='cow'||o.kind==='goat'){o.go=1;o.vu=(o.u>=q.u?1:-1)*7;continue}if(o.t==='stamp')continue;dead=2;const soft=o.kind==='soft';if(BLAST.includes(o.t)&&(soft||q.k!=='seed'||['thorn','boulder','rock','fall'].includes(o.t)))o.fly={vs:14+random()*8,vu:(random()-.5)*16,vy:8+random()*5,r:random()*10-5};break}
  if(dead){if(dead===2)boom(q.s,q.u,q.y,q.k!=='seed',q.c);else if(abs(q.s-viewS)<170){pos(q.s,q.u,q.y+1.6,V);burst(V.x,V.y,V.z,q.k==='seed'?30:80,q.k==='seed'?8:13,.85,q.c);popS(0)}scene.remove(q.m);shots.splice(i,1);continue}
  pos(q.s,q.u,q.y,q.m.position);q.m.rotation.set(0,-head(q.s)-q.vu/q.v,q.t*14);if(abs(q.s-viewS)<150)for(let n=q.k==='seed'?1:3;n--;){const w=q.m.position;spark(w.x+(random()-.5)*.2,w.y+(random()-.5)*.2,w.z+(random()-.5)*.2,(random()-.5)*2.4,random()*1.5,(random()-.5)*2.4,.25+random()*.3,.13,random()<.5?q.c:FWK[1])}if(q.k==='pepper'&&random()<.6){const w=q.m.position;puff(w.x,w.y,w.z,0,.8,0,.25,1.4,.5,C('#8a6a58'),.4)}}
 for(let i=slicks.length-1;i>=0;i--){const q=slicks[i];q.t-=dt;let dead=q.t<=0;for(const r of ALL)if(!dead&&abs(r.s-q.s)<1.7&&abs(r.u-q.u)<1.7&&r.y<.6+ground(q.s,q.u)&&(r!==q.o||q.t<28)){if(r.safe<=0){hurt(r,.7,q.o);dead=1}}q.m.visible=q.s>viewS-10&&q.s<viewS+160;if(dead){scene.remove(q.m);slicks.splice(i,1)}}}
function dropOil(r,s,u){if(NET.race)NET.oil(r,s,u);const m=new T.Mesh(shotG.oil(),MAT.toy);m.receiveShadow=true;m.applyMatrix4(place(s,u,ground(s,u)+.03));scene.add(m);slicks.push({s,u,o:r,t:30,m})}
function useItem(r){if(!r.item)return;const k=r.item;if(k==='pepper')fire(r,'pepper');else if(k==='puff')fire(r,'puff');else if(k==='zobo'){r.boost=max(r.boost,0)+2.8;if(r===P)boostS()}else if(k==='shield'){r.shield=9;if(r===P)itemS()}
 else if(k==='oil'){let s=r.s-3.2;const gp=GAPS.find(g=>s>g[0]-1&&s<g[1]+1);if(gp)s=gp[0]-1;const rp=ramps.find(p=>s>p.a-1.4&&s<p.b+1.4&&abs(r.u-p.u)<p.w+1.4);if(rp)s=rp.a-1.5;dropOil(r,s,r.u)}
 
 if(--r.ic<=0)r.item=null;r.it=k==='puff'&&r.item?.4:3;if(r===P)showItem()}
const itemS=()=>{for(let i=0;i<4;i++)beep([660,880,990,1320][i],.09,i*.06)},shotS=k=>{if(!AC)return;const t=AC.currentTime,b=k==='pepper';nz(t,b?.3:.12,b?.5:.16,b?900:1600,'bandpass');tone(b?420:700,t,b?.13:.06,b?.55:.2,'sine',b?2100:1900)},
// the pop and crackle of a firework
popS=big=>{if(!AC||AC.currentTime<(popS.t||0))return;const t=AC.currentTime;popS.t=t+.07;tone(big?120:190,t,big?.5:.26,.2,'sine',45);nz(t,big?.3:.15,.14,900,'lowpass');for(let i=0;i<(big?9:4);i++)nz(t+.12+random()*.5,.035+random()*.05,.025,4200)};
// ---------- hits shared by you and the rivals
function touch(o,r){if(o.fly||abs(o.s-r.s)>o.hl+2)return false;if(o.t==='sweep'){const ds=r.s-o.s,dx=r.u-o.u,c=cos(o.ph),q=sin(o.ph),al=clamp(dx*c+ds*q,0,8.4);return r.y<1.7&&hypot(dx-al*c,ds-al*q)<1.25}
 if(o.cz){const oy=o.t==='wreck'||o.t==='slog'?o.y:max(0,o.y-1.8);return r.y<oy+o.h*.8&&r.y+1.9>oy&&abs(o.u-r.u)<o.hw+.8}return abs(o.u-r.u)<o.hw+.82&&r.y-surf(o.s,o.u)<o.h*.8}
// ---------- rivals
const KM=[],RC=[],ALL=[];
const fresh=()=>({u:0,v:0,uv:0,y:0,vy:0,air:0,at:0,st:0,boost:0,safe:0,slope:0,spin:0,yaw:0,roll:0,pit:0,trick:null,jn:0,over:false,item:null,ic:0,it:0,shield:0,fin:0,ft:0,nit:.5,sl:0});
function grid(s){ALL.length=0;ALL.push(P);RC.length=0;KM.forEach((m,i)=>{if(i===store.col)return;const n=RC.length,r=Object.assign(fresh(),{id:i,m,c:KARS[i],s:s+[11,11,5.5,5.5,0][n],sk:0,hm:0,th:0,tu:0,lane:0,lt:0,cut:null,seen:null,pf:0});r.u=r.tu=r.lane=[-3.4,3.4,-3.4,3.4,3.4][n];r.y=G(r.s,r.u);if(r.y<-9){r.s+=16;r.y=G(r.s,r.u)}RC.push(r);ALL.push(r)});const od=[0,1,2,3,4].sort(()=>random()-.5);RC.forEach((r,n)=>{r.sk=[1.3,.9,.5,.1,-.3][od[n]];r.hm=[34,20,4,-14,-32][od[n]]});P.u=-3.4;P.id=store.col;P.c=KARS[P.id];P.net=0;P.own=P.nm=null;P.rt=0;if(NET.race)NET.place(s);clearRace()}
function clearRace(){for(const q of shots)scene.remove(q.m);for(const q of slicks)scene.remove(q.m);shots.length=slicks.length=0;for(const b of bags)b.off=0}
// after the line each car rolls to its own parking spot, so nobody stops inside another
function park(r,dt){const e=LEN+52-r.fin*5;r.v=min(max(6,r.v-6*dt),sqrt(22*max(0,e-r.s)));r.s=min(e,r.s+r.v*dt);r.u=mix(r.u,(r.fin%2?-1:1)*4.6,min(1,dt*1.6));r.y=ground(r.s,r.u);r.uv=r.st=r.slope=0}
const NR=[];function aimR(r){const s=r.s,c=CUT.find(c=>s>c.a-30&&s<c.b-4);if(c&&r.seen!==c){r.seen=c;r.cut=random()<.38?c:null}if(!c)r.cut=null;if(r.cut&&s>c.a-14){r.tu=cutU(c,clamp(s+9,c.a,c.b));return}
 const w=W(s+13)-1.3,rp=ramps.find(p=>p.gap&&p.b>s-1&&p.a-s<75),bg=r.item?null:bags.find(b=>b.off<=0&&b.s>s+4&&b.s-s<45&&abs(b.u)<w+1);NR.length=0;for(const o of obs)if(!o.fly&&o.s-s>-3&&o.s-s<40)NR.push(o);let best=0,bs=1e9;if((r.lt-=.14)<0){r.lt=2+random()*3;r.lane=(random()*2-1)*w*.8}
 for(let i=0;i<=20;i++){const u=-w+i/20*2*w;let k=abs(u-r.u)*.16+abs(u-r.lane)*.12;if(rp)k+=max(0,abs(u-rp.u)-rp.w+.9)*40;if(bg)k+=min(3,abs(u-bg.u))*.5;for(const p of pads)if(p.s>s&&p.s-s<35)k+=min(3,abs(u-p.u))*.3;for(const q of slicks)if(q.s>s&&q.s-s<30&&abs(q.u-u)<2)k+=8;
  for(const o of NR){const d=o.s-s,t=d/max(11,r.v);let ou=o.u;if(o.t==='stamp'&&o.go)ou+=(o.u0<0?10:-10)*t;else if(o.t==='thorn')ou=sin(o.ph+t*1.15)*(W(o.s)-1.6);else if(o.t==='fall')ou=rollU(o,t);else if(o.t==='wreck'||o.t==='slog')ou=sin(sin(o.ph+t*1.4)*.98)*7;else if(o.t==='croc')ou=(o.u0<0?-1:1)*(6.9+sin(o.ph+t*1.5)*3.4);else if(o.t==='sweep'){const a=cos(o.ph+t*1.1);ou=a>0?clamp(u,0,8.4):0}if(abs(ou-u)<o.hw+1.25)k+=26*(1-d/60)*(o.kind==='slow'?.3:1)}
  if(k<bs){bs=k;best=u}}r.tu=best}
function thinkItem(r,dt){if(!r.item)return;r.it-=dt;if(r.it>0)return;const near=(a,b)=>ALL.some(o=>o!==r&&!o.fin&&o.s-r.s>a&&o.s-r.s<b),k=r.item;if(k==='pepper'&&near(8,95)||k==='puff'&&ALL.some(o=>o!==r&&o.s-r.s>4&&o.s-r.s<38&&abs(o.u-r.u)<2.2)||k==='oil'&&near(-28,-4)||k==='shield'||k==='zobo'&&!ramps.some(p=>p.gap&&p.a>r.s-4&&p.a-r.s<60))useItem(r);else r.it=.5}
function stepR(r,dt){if(r.fin){park(r,dt);return}if(r.net){NET.step(r,dt);return}
 r.th-=dt;if(r.th<=0){r.th=.12+random()*.05;aimR(r)}thinkItem(r,dt);r.boost-=dt;r.safe-=dt;r.shield-=dt;const gap=P.fin?0:P.s-r.s,hg=P.fin?0:gap+r.hm; // a little faster when far behind you, a little slower when far ahead
 let tgt=19.7+r.c.v+r.sk+(hg>0?min(hg/40,1)*3.8:max(hg/70,-1)*2.2)+(r.boost>0?9:0)+(onCut(r.s,r.u)?4:0);r.v+=clamp(tgt-r.v,-13*dt,(r.boost>0?30:11)*dt);let x=clamp((r.tu-r.u)*.75-r.uv*.06,-1,1);for(const q of shots)if(q.tg===r&&!q.seen&&near0(q,q.k==='pepper'?.8:.5)){q.seen=1;if(random()<.34&&!r.air){r.dg=.55;r.dd=abs(r.u)>W(r.s)*.45?-Math.sign(r.u):random()<.5?-1:1}}if(r.dg>0){r.dg-=dt;x=r.dd}r.st+=(x-r.st)*min(1,dt*9);
 if(!r.air)r.uv+=(r.st*(7+r.v*.27)*r.c.t-r.uv)*min(1,dt*7);else r.uv+=(r.st*7-r.uv)*min(1,dt*2);r.u=lim(r.s,r.u+r.uv*dt);
 if(!r.air&&r.v<19&&ramps.some(p=>p.gap&&r.s>p.a-2&&r.s<=p.b&&abs(r.u-p.u)<p.w))r.v=min(19,r.v+34*dt);
 const os=r.s;r.s+=r.v*dt;const g=G(r.s,r.u);if(!r.air){if(g-r.y>.75){const p=ramps.find(p=>r.s>=p.a&&r.s<=p.b&&abs(r.u-p.u)<p.w+.6);if(p)r.u=p.u+(r.u>=p.u?1:-1)*(p.w+.7);else r.y=g}
  else if(g<r.y-.3){r.air=1;r.at=0;r.over=inGap(r.s);r.vy=r.y<.4&&r.over?-2.5:clamp(r.slope*r.v,.5,8.4);const ta=(r.vy+sqrt(r.vy*r.vy+28*max(0,r.y-ground(r.s,r.u))))/14;r.trick=ta>.85&&r.vy>2?{ta,k:r.jn++%3===2?'spin':'flip',d:1,n:1}:null}else{r.slope=mix(r.slope,(g-r.y)/max(.01,r.s-os),.5);r.y=g}}
 else{r.at+=dt;r.vy-=14*dt;r.y+=r.vy*dt;if(g>-9&&r.y<g-.8&&(r.over||r.y<-.8)||r.y<-6){const q=GAPS.find(q=>r.s>q[0]-6&&r.s<q[1]+8);Object.assign(r,{s:q?q[1]+5:r.s,u:0,uv:0,y:0,vy:0,v:8,air:0,safe:2.2,trick:null,slope:0});r.y=G(r.s,0)}else if(g>-9&&r.y<=g){r.y=g;r.air=0;r.slope=0;r.trick=null}}
 for(const p of pads)if(abs(r.s-p.s)<2.6&&abs(r.u-p.u)<p.w+.6&&!r.air&&r.boost<.4)r.boost=1.2;
 if(abs(gap)<190)for(const o of obs)if(touch(o,r)){if(o.kind==='slow'){r.v*=1-1.4*dt;continue}if(o.kind==='goat')continue;if(o.kind==='soft'){o.fly={vs:r.v*.9+4,vu:(o.u-r.u)*5+(random()-.5)*5,vy:5+random()*4,r:random()*8-4};r.v*=.9;continue}if(r.safe>0)continue;if(r.shield>0){r.shield=0;r.safe=1.2;continue}r.v*=.35+.12*(r.c.k-1);r.safe=1.7;r.uv=(r.u>=o.u?1:-1)*7.5;r.spin=(r.u>=o.u?1:-1)*.6;r.boost=0}
 r.pf-=dt;if(r.pf<0&&!r.air&&r.v>7&&gap<5&&gap>-55){r.pf=r.boost>0?.05:.13;pos(r.s-1.9,r.u+(random()<.5?-.8:.8),r.y+.2,V);puff(V.x,V.y,V.z,(random()-.5)*2,.8+random(),(random()-.5)*2,.3,1.6,.6,C(P.s<FS?'#e4e6ea':'#b98a62'),.2)}
 if(r.s>=LEN){r.fin=1+ALL.filter(o=>o.fin).length;r.ft=clock;r.air=r.boost=r.shield=0;r.trick=null;if(NET.race)NET.done(r);if(mode==='done'&&!$('end').hidden)results()}}
const DU={};
function stepRace(dt){for(const r of RC)stepR(r,dt);
 for(let i=0;i<ALL.length;i++){const a=ALL[i];if(a.fin)continue;if(!a.item)for(const b of bags)if(b.off<=0&&abs(b.s-a.s)<1.9&&abs(b.u-a.u)<1.6&&a.y-ground(b.s,b.u)<2.2){b.off=3.5;if(!a.net)giveItem(a);break}
  for(let j=i+1;j<ALL.length;j++){const b=ALL[j],ds=b.s-a.s,du=b.u-a.u;if(b.fin||abs(ds)>3.6||abs(du)>1.95||abs(a.y-b.y)>1.6)continue;const q=(1.95-abs(du))*(du>=0?1:-1),wa=b.c.k/(a.c.k+b.c.k),hitV=abs(a.uv-b.uv);if(abs(ds)>3&&abs(du)<1.2){const back=ds>0?a:b,front=ds>0?b:a;if(back.v>front.v){const m=(back.v+front.v)/2;if(!back.net)back.v=m-.6;if(!front.net)front.v=m+.6}continue}
   if(!a.net){a.u=lim(a.s,a.u-q*wa*.5);a.uv-=q*wa*3.2}if(!b.net){b.u=lim(b.s,b.u+q*(1-wa)*.5);b.uv+=q*(1-wa)*3.2}if((a===P||b===P)&&hitV>4&&P.shake<.1){P.shake=.22;thud(.45)}}}
 stepShots(dt)}
// ---------- on-screen race parts
function showItem(){const b=$('itm'),i=ITEM[P.item];b.classList.toggle('full',!!i);b.innerHTML=i?`<svg viewBox="0 0 44 44" aria-hidden="true">${i.i}</svg><span>${i.n.replace(' x3','')}</span>${P.ic>1?`<i>${P.ic}</i>`:''}`:'';b.style.setProperty('--ic',i?i.c:'')}
let tags;function raceHud(){const k=rank(P);if(DU.k!==k){DU.k=k;$('posn').innerHTML=`<span>Position</span>${k}<small>/6</small>`}const L=ALL.slice().sort((a,b)=>rank(a)-rank(b)),lk=L.map(r=>r.id).join('');if(DU.l!==lk){DU.l=lk;$('lb').innerHTML=L.map((r,i)=>`<li${r===P?' class="me"':''}><b>${i+1}</b><i style="background:${KARS[r.id].col}"></i>${r===P?'You':nameOf(r)}</li>`).join('')}const n=Math.round(P.nit*100);if(DU.n!==n){DU.n=n;$('nr').setAttribute('stroke-dasharray',n+' 200');$('nr').setAttribute('stroke',n<8?'#ff5a3c':'#3ff08a')}}
function makeTags(){tags=[0,1,2,3,4].map(()=>{const e=document.createElement('div');e.className='tag';e.hidden=true;$('steer').before(e);return e});const e=document.createElement('div');e.id='lock';e.hidden=true;e.innerHTML='<i></i>';$('steer').before(e)}
function gridHud(){RC.forEach((r,i)=>{r.tag=tags[i];r.tag.textContent=nameOf(r);r.tag.style.setProperty('--c',r.c.col);});DU.k=DU.n=DU.l=-1;showItem()}
function drawTags(){const pl=[];for(const r of RC.slice().sort((a,b)=>a.s-b.s)){let on=mode!=='menu'&&!P.fin&&r.s>P.s+4&&r.s<P.s+75;if(on){pos(r.s,r.u,r.y+3.1,V).project(cam);const x=(V.x+1)/2*VW,y=(1-V.y)/2*VH,m=r.tag.hidden?1.15:1;on=V.z<1&&abs(V.x)<.86&&y>155&&!pl.some(q=>abs(q[0]-x)<92*m&&abs(q[1]-y)<25*m);if(on)pl.push([x,y]);if(on)r.tag.style.transform=`translate(-50%,-100%) translate(${(V.x+1)/2*VW|0}px,${(1-V.y)/2*VH|0}px) scale(${clamp(1.15-(r.s-P.s)/110,.6,1)})`}if(r.tag.hidden===on)r.tag.hidden=!on}}
function results(){const L=ALL.slice().sort((a,b)=>rank(a)-rank(b));$('rk').innerHTML=L.map((r,i)=>`<li${r===P?' class="me"':''}><b>${i+1}</b><img alt="" src="${FACE[r.id]}"><span>${nameOf(r)}${r===P?' (you)':''}</span><em>${r.fin?fmt(r.ft):fmt(clock+max(0,LEN-r.s)/20)}</em></li>`).join('')}
let fireT=0;function shoot(){if(mode!=='race'||clock<fireT)return;fireT=clock+.45;fire(P,'seed');for(const o of obs)if((o.kind==='cow'||o.kind==='goat')&&o.s>P.s&&o.s-P.s<34&&!o.go&&abs(o.u-P.u)<4){o.go=1;o.vu=(o.u>=P.u?1:-1)*6;say(o,SH[o.kind][0])}}
