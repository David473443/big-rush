// RACING WITH FRIENDS. Up to 6 phones in one race; computer drivers fill the empty places.
// Phones talk straight to each other when their networks allow it (WebRTC). When they don't, messages go through a free Supabase relay.
// Each phone owns its own car and decides what happens to it. One phone (boss) also drives the computer cars for everybody.
// The key below is the public one that is meant to be in web pages. The relay stores nothing.
const NET=(()=>{
const HOST='jjmpbnjezczfjnscwgrc.supabase.co',KEY='sb_publishable_8lI-oIE8XDGthyF9k7WtGA_kQHfF76J',HOME='https://david473443.github.io/big-rush/',ICE_=[{urls:['stun:stun.l.google.com:19302','stun:stun.cloudflare.com:3478']}];
const now=()=>performance.now()/1000,num=(x,a,b)=>{x=+x;return x>=a&&x<=b?x:x>b?b:a},clean=x=>(String(x||'').replace(/[^\p{L}\p{N} ._-]/gu,'').trim().slice(0,11))||'Player';
const me=[...crypto.getRandomValues(new Uint8Array(6))].map(x=>x.toString(36).padStart(2,'0')).join('').slice(0,10);
// who = everybody in the room, host first: {id,nm,car,rc:still racing}. px = what we know about each other phone
let ws=null,ref=0,up=0,code='',who=[],epoch=0,host=false,seq=0,tries=0,asked=0,joined=0,rid=0,racing=0,t0=0,sentAt=0,noBoss=0,lastFrame=0,hiT=0,beatT=0,backT=0,note='';const px=new Map();
const N={on:0,race:0,RT:{thorn:1.15,wreck:1.4,slog:1.4,sweep:1.1,fall:.7,croc:1.5},time:()=>now()-t0};
const peer=id=>{let p=px.get(id);if(!p)px.set(id,p={id,seen:now(),st:-9,ls:-1,ev:new Set(),pc:null,a:null,b:null,da:-9});return p};
const direct=p=>p.a&&p.b&&p.a.readyState==='open'&&p.b.readyState==='open'&&now()-p.da<4;
const others=()=>who.filter(w=>w.id!==me);
// ---------- relay
function push(ev,pl){if(ws&&ws.readyState===1)ws.send(JSON.stringify({topic:'realtime:br-'+code,event:ev,payload:pl,ref:String(++ref),join_ref:'1'}))}
function relay(m){if(up)push('broadcast',{type:'broadcast',event:'m',payload:m})}
function connect(){const c=code;let s;try{s=ws=new WebSocket(`wss://${HOST}/realtime/v1/websocket?apikey=${KEY}&vsn=1.0.0`)}catch(e){fail();return}
 s.onopen=()=>{if(s===ws)push('phx_join',{config:{broadcast:{ack:false,self:false},presence:{enabled:false},private:false}})};
 s.onmessage=e=>{if(s!==ws)return;let m;try{m=JSON.parse(e.data)}catch(_){return}if(m.event==='phx_reply'&&m.ref==='1'||m.event==='phx_reply'&&!up&&m.topic.endsWith(c)){if(m.payload.status==='ok'){up=1;tries=0;hello();draw()}else s.close()}else if(m.event==='broadcast'&&m.payload)got(m.payload.payload,0);else if(m.event==='phx_error'||m.event==='phx_close')s.close()};
 s.onclose=()=>{if(s!==ws)return;ws=null;up=0;if(!N.on)return;tries++;if(tries>4&&!joined){fail();return}clearTimeout(backT);backT=setTimeout(()=>{if(N.on&&!ws){ref=0;connect()}},min(6000,500*2**tries));draw()}}
function fail(){leave();note='The friends server did not answer. Check your internet and try again.';draw()}
// ---------- sending. Straight to phones we can reach, through the relay for the rest. Copies are thrown away by number
function send(k,d,sure=1){const m={f:me,n:++seq,k,d};let need=0;const t=JSON.stringify(m);for(const w of others()){const p=peer(w.id);if(direct(p)){try{(sure?p.b:p.a).send(t)}catch(e){need=1}}else need=1}if(need&&(sure===2?who.length<4:sure||relayTurn()))relay(m)}
// the free relay carries 100 messages a second, and every copy counts. So more phones = fewer updates each
let rT=0;const relayTurn=()=>{const n=max(2,who.length),t=now();if(t-rT<1/min(8,VOX.rate()/(n*n)))return false;rT=t;return true};
function hello(){relay({f:me,n:++seq,k:'hi',d:{nm:store.nm,car:store.col,rc:racing&&!P.fin?1:0,m:VOX.live?1:0}})}
let roT=0;function roster(){if(!roT)roT=setTimeout(()=>{roT=0;if(N.on&&host)list()},120)} // several changes at once go out as one list
function list(){relay({f:me,n:++seq,k:'ro',d:{e:epoch,w:who,m:VOX.live?1:0}})}
// ---------- straight line between two phones
async function call(id){const p=peer(id);if(p.pc||!window.RTCPeerConnection||me>id)return;try{const pc=line(p);VOX.seat(p,pc,1);ears(p,pc.createDataChannel('a',{ordered:false,maxRetransmits:0}));ears(p,pc.createDataChannel('b'));await pc.setLocalDescription(await pc.createOffer());await gathered(pc);relay({f:me,n:++seq,k:'sg',to:id,d:{o:pc.localDescription.sdp}})}catch(e){}}
function line(p){const pc=p.pc=new RTCPeerConnection({iceServers:ICE_});pc.ondatachannel=e=>ears(p,e.channel);return pc}
const gathered=pc=>new Promise(r=>{const t=setTimeout(r,1800);pc.onicegatheringstatechange=()=>{if(pc.iceGatheringState==='complete'){clearTimeout(t);r()}}});
function ears(p,c){p[c.label==='a'?'a':'b']=c;c.onopen=()=>{p.da=now();draw()};c.onclose=()=>draw();c.onmessage=e=>{p.da=now();let m;try{m=JSON.parse(e.data)}catch(_){return}if(m.f===p.id)got(m,1)}}
async function signal(m){const p=peer(m.f);try{if(m.d.o){if(p.pc)p.pc.close();const pc=line(p);VOX.seat(p,pc,0);await pc.setRemoteDescription({type:'offer',sdp:m.d.o});VOX.sit(p,pc);await pc.setLocalDescription(await pc.createAnswer());await gathered(pc);relay({f:me,n:++seq,k:'sg',to:m.f,d:{a:pc.localDescription.sdp}})}else if(m.d.a&&p.pc&&p.pc.signalingState==='have-local-offer')await p.pc.setRemoteDescription({type:'answer',sdp:m.d.a})}catch(e){}}
// ---------- receiving
function got(m){if(!N.on||!m||typeof m.f!=='string'||m.f===me||m.to&&m.to!==me||!m.d)return;const p=peer(m.f),d=m.d,k=m.k;p.seen=now();
 if(k==='st'){if(m.n>p.ls){p.ls=m.n;state(p,d)}return}if(p.ev.has(m.n))return;p.ev.add(m.n);if(p.ev.size>400)p.ev.clear();
 if(k==='sg'){signal(m);return}
 if(k==='m'||k==='v'||k==='vp'){if(who.some(w=>w.id===p.id))VOX.got(p,k,d);return}
 if(k==='k'){const o=p.mc;p.mc=d.m?1:0;if(o!==p.mc)draw();return}
 if((k==='hi'||k==='ro')&&d.m!==undefined&&p.mc!==d.m){p.mc=d.m?1:0;draw()}
 if(k==='hi'){if(host)admit(p.id,d)}
 else if(k==='by'){gone(p.id)}
 else if(k==='no'){if(!joined){leave();note='That race is full. Six is the most.';draw()}}
 else if(k==='ro'){const w=(Array.isArray(d.w)?d.w:[]).slice(0,6).map(x=>({id:String(x.id).slice(0,12),nm:clean(x.nm),car:num(x.car,0,5)|0,rc:x.rc?1:0}));if(!w.length||w[0].id!==p.id)return;
  if(host&&joined&&(d.e<epoch||d.e===epoch&&me<p.id))return;host=false;epoch=num(d.e,0,1e9);if(!w.some(x=>x.id===me)){hello();return}if(racing)for(const x of w)if(!who.some(y=>y.id===x.id))msg(x.nm+' joined the room',VOX.live?'They can hear you':'');who=w;joined=1;asked=0;note='';const c=w.find(x=>x.id===me).car;if(c!==store.col&&!racing)setCar(c);for(const x of others()){peer(x.id).seen=max(peer(x.id).seen,now()-4);call(x.id)}draw()}
 else if(k==='go'){if(who[0]&&p.id===who[0].id&&d.r!==rid&&Array.isArray(d.w))begin(d)}
 else if(!racing||d.r!==rid)return;
 else if(k==='f'){const r=car(d.c),K=SHOT;if(r&&r.net&&K.includes(d.k)){fire(r,d.k,d.g>=0?car(d.g):null,num(d.w||0,-12,12)||0)}}
 else if(k==='l'){const r=car(d.c),g=car(d.g),t=num(d.t,-2,5);if(r&&g&&mode==='race'){if(g===P&&r.net){if(t>=0)lockMe(r,t,1);else unlockMe(r)}else if(t===-1&&!r.net&&g.net)lostLock(r,g)}}
 else if(k==='o'){const r=car(d.c);if(r&&r.net)dropOil(r,num(d.s,0,LEN),num(d.u,-40,40))}
 else if(k==='h'){const r=car(d.c),by=car(d.b);if(r&&!(d.h>=.5)){if(by===P){if(d.h>0)hitMk();say({get s(){return r.s},get u(){return r.u},h:2.5},d.h>0?'Hit!':'Dodged!')}return}if(by===P)hitMk();if(r&&r.net){squash(r,d.h>.9?-10:-7);r.spin=(d.c%2?-1:1)*PI*2*(d.h>.9?2:1);if(d.h>1.9){const i=shots.findIndex(q=>q.k==='mega'&&q.o===by);if(i>=0){scene.remove(shots[i].m);shots.splice(i,1)}finale(r.s,r.u,r.y+1)}else boom(r.s,r.u,r.y+1)}if(by===P&&r&&d.h>1.2)takedown(r,d.h>1.9);else if(by===P&&r){cash+=3;msg('Direct hit!','You hit '+nameOf(r)+'  +3 coins')}}
 else if(k==='e'){const r=car(d.c);if(r&&r!==P&&!r.rt){r.rt=num(d.t,1,9999);r.air=r.boost=r.shield=0;r.trick=null;order()}}}
const car=i=>ALL.find(r=>r.id===i);
// the host keeps the list and makes sure nobody shares a car
function admit(id,d){const was=JSON.stringify(who);let w=who.find(x=>x.id===id);if(!w){if(who.length>=6){relay({f:me,n:++seq,k:'no',to:id,d:{}});return}w={id,nm:'',car:-1,rc:0};who.push(w)}w.nm=clean(d.nm);w.rc=d.rc?1:0;const c=num(d.car,0,5)|0;if(c!==w.car&&!racing||w.car<0)w.car=free(c,id);if(w.hi===undefined){w.hi=1;VOX.tell();if(racing)msg(w.nm+' joined the room',VOX.live?'They can hear you':'')}if(JSON.stringify(who)!==was){roster();draw()}call(id)}
const free=(c,id)=>{const t=who.filter(x=>x.id!==id).map(x=>x.car);for(let i=0;i<6;i++)if(!t.includes((c+i)%6))return(c+i)%6;return c};
function gone(id){const p=px.get(id);if(p){VOX.drop(p);if(p.pc)try{p.pc.close()}catch(e){}}px.delete(id);const i=who.findIndex(x=>x.id===id);if(i<0)return;const w=who[i];who.splice(i,1);if(racing){const r=ALL.find(r=>r.own===id);if(r&&!r.fin)msg(w.nm+' left','A computer driver took over')}
 if(i===0&&who[0]&&who[0].id===me){host=true;epoch++}if(host)roster();draw()}
// ---------- the race
function begin(d){const w=d.w.slice(0,6).map(x=>({id:String(x.id).slice(0,12),nm:clean(x.nm),car:num(x.car,0,5)|0}));if(!w.some(x=>x.id===me))return;rid=d.r;who=w.map(x=>({...x,rc:1}));N.grid=w;N.seed=num(d.z,0,1e6)|0;racing=N.race=1;noBoss=0;lastFrame=now();const c=w.find(x=>x.id===me).car;if(c!==store.col)setCar(c);for(const p of px.values()){p.st=now()+4;p.ls=p.ls}
 $('fr').hidden=true;if(!$('set').hidden)closeSet();askOff();$('mk').hidden=true;start(20);const late=num(d.l,0,3);cdn=max(.5,2.75-late);t0=now()+cdn;$('again').textContent='Back to friends'}
function go(){if(!host||who.length<2||who.some(x=>x.rc&&x.id!==me))return;const w=who.map(x=>({id:x.id,nm:x.nm,car:x.car})),d={r:1+floor(random()*1e9),z:floor(random()*1e6),w,l:.15};const m={f:me,n:++seq,k:'go',d};const all=q=>{relay(q);for(const x of others()){const p=peer(x.id);if(direct(p))try{p.b.send(JSON.stringify(q))}catch(e){}}};all(m);setTimeout(()=>all({f:me,n:++seq,k:'go',d:{...d,l:.55}}),400);begin({...d,l:0})}
// same starting places on every phone: friends at the back, computer drivers in front
N.place=s=>{const q=[[0,-5],[0,5],[5.5,5],[5.5,-5],[11,-5],[11,5]],h=N.grid,k=N.seed%h.length,ids=h.map((_,i)=>h[(i+k)%h.length].car);for(let i=0;i<6;i++)if(!ids.includes(i))ids.push(i);ids.forEach((c,i)=>{const r=car(c);r.s=s+q[i][0];r.u=r.tu=r.lane=q[i][1];r.y=G(r.s,r.u);r.rt=0;const w=h.find(x=>x.car===c);r.nm=w?w.nm:'';r.own=w?w.id:null;r.net=r!==P;r.tg=null})};
const alive=id=>id===me?!noBoss:px.has(id)&&now()-px.get(id).st<2.5&&!px.get(id).nb;
const boss=()=>{const w=who.find(x=>alive(x.id));return w?w.id:me};
function state(p,d){if(!racing||d.r!==rid||!Array.isArray(d.c)||!isFinite(d.t))return;p.st=now();p.nb=d.q;const b=boss();for(const a of d.c){if(!Array.isArray(a))continue;const r=car(a[0]);if(!r||r===P||r.rt)continue;const w=N.grid.find(x=>x.car===r.id),mine=w&&w.id===p.id;if(mine){if(!r.own){r.own=p.id;r.nm=w.nm}}else if(r.own||b!==p.id)continue;r.net=1;
  r.tg={t:now()-clamp(N.time()-d.t,0,.45),s:num(a[1],0,LEN+80),u:num(a[2],-60,60),y:num(a[3],-20,60),v:num(a[4],0,80),uv:num(a[5],-60,60),vy:num(a[6],-40,40),st:num(a[7],-1,1)};const f=a[8]|0;r.air=f&1;r.boost=f&2?.3:0;r.shield=f&4?2:0;r.safe=f&8?.8:0;r.dr=f&16?1:f&32?-1:0;r.ice=f&64?.3:0;r.aw=f&128?.3:0;r.hp=num(a[9]===undefined?5:a[9],0,5)}}
const r1=x=>Math.round(x*100)/100,pack=r=>[r.id,r1(r.s),r1(r.u),r1(r.y),r1(r.v),r1(r.uv),r1(r.vy),r1(r.st),(r.air?1:0)|(r.boost>0?2:0)|(r.shield>0?4:0)|(r.safe>0?8:0)|(r.dr>0?16:0)|(r.dr<0?32:0)|(r.ice>0?64:0)|(!r.own&&r!==P&&(r.aw>0||clock<r.wq&&r.item)?128:0),r.hp];
// a friend's car: carry on at the last known speed, and slide gently to the true place when news arrives
N.step=(r,dt)=>{const g=r.tg;if(!g){return}const a=now()-g.t,k=a<1?a:1+min(.6,(a-1)*.4),ts=g.s+g.v*k,tu=lim(ts,g.u+g.uv*min(a,.25)),q=min(1,dt*7);r.v=a>1.6?r.v*(1-min(1,dt*2)):g.v;r.uv=g.uv;r.st=mix(r.st,g.st,q);if(abs(ts-r.s)>22){r.s=ts;r.u=tu}else{const o=r.s;r.s=max(o,o+r.v*dt+(ts-o-r.v*dt)*q);r.u=mix(r.u+r.uv*dt*.6,tu,q)}
 const y=G(r.s,r.u);if(r.air&&a<1.5){const b=min(a,.5);r.y=mix(r.y,max(y>-9?y:-20,g.y+g.vy*b-7*b*b),min(1,dt*12));r.vy=g.vy}else if(y>-9){r.slope=mix(r.slope,clamp((y-r.y)/max(.05,r.v*dt),-.6,.6),min(1,dt*8));r.y=y}if(r.s>LEN-1)r.s=LEN-1;
 if(abs(r.s-P.s)<150)for(const o of obs)if(o.kind==='soft'&&touch(o,r))o.fly={vs:r.v*.9+4,vu:(o.u-r.u)*5,vy:6,r:5}};
// called every drawn frame of a friends race
N.tick=()=>{if(!racing)return;const t=now();if(t-lastFrame>2.5)noBoss=1;lastFrame=t;for(const r of RC)if(r.own&&r.own!==me&&(!px.has(r.own)||mode==='race'&&t-max(px.get(r.own).seen,t0)>5)&&!r.fin){r.own=null}
 const b=boss()===me;for(const r of RC)if(!r.own){const net=!b;if(r.net&&!net){r.net=0;r.air=0;r.tu=r.lane=r.u;r.y=max(r.y,G(r.s,r.u))}else if(!r.net&&net){r.net=1;r.tg={t,s:r.s,u:r.u,y:r.y,v:r.v,uv:r.uv,vy:0,st:0}}}
 if(t-sentAt>(P.fin&&!b?.5:1/15)){sentAt=t;const c=[];if(!P.fin)c.push(pack(P));if(b)for(const r of RC)if(!r.own&&!r.fin)c.push(pack(r));send('st',{r:rid,t:r1(N.time()),c,q:noBoss},0)}};
function order(){ALL.filter(r=>r.rt).sort((a,b)=>a.rt-b.rt).forEach((r,i)=>{r.fin=i+1;r.ft=r.rt});if(mode==='done'){$('eh').textContent=P.fin===1?'You won the race!':'You finished '+ORD[P.fin];if(!$('end').hidden)results()}}
N.done=r=>{r.rt=max(1,N.time());order();send('e',{r:rid,c:r.id,t:r.rt})};
N.fired=(r,k,g,w)=>{if(!r.net)send('f',{r:rid,c:r.id,k,g:g?g.id:-1,w:r1(w||0)},ITEM[k].auto&&!g||k==='rapid'?2:1)}; // in a big room small shots skip the relay
N.lock=(r,g,t)=>{send('l',{r:rid,c:r.id,g:g.id,t:r1(t)})};
N.oil=(r,s,u)=>{if(!r.net)send('o',{r:rid,c:r.id,s:r1(s),u:r1(u)})};
N.hurt=(r,k,by)=>{send('h',{r:rid,c:r.id,b:by?by.id:-1,h:k})};
// ---------- room
// the race number stays in the address, so a reload (or the phone closing the browser) can bring you back to the same room
const mark=c=>{try{history.replaceState(null,'',location.pathname+(c?'?r='+c:''))}catch(e){}},mine=c=>store.rm&&store.rm.c===c&&Date.now()-store.rm.t<18e5;let again=0;
function enter(c,mk){audio();useTilt();leave();again=!mk&&mine(c);if(mk){store.rm={c,t:Date.now()};save()}mark(c);code=c;N.on=1;host=!!mk;joined=host?1:0;epoch=1;asked=now();note='';who=[{id:me,nm:store.nm,car:store.col,rc:0}];if(!host)who=[];VOX.open({px,me,peer,others,send,draw,relay:(k,d)=>relay({f:me,n:++seq,k,d})});connect();draw()}
function leave(){VOX.close();if(N.on)relay({f:me,n:++seq,k:'by',d:{}});for(const p of px.values()){VOX.drop(p);if(p.pc)try{p.pc.close()}catch(e){}}px.clear();const w=ws;ws=null;up=0;ref=0;tries=0;N.on=N.race=racing=joined=0;host=false;who=[];code='';clearTimeout(backT);if(w)setTimeout(()=>w.close(),60);$('again').textContent='Race again'}
N.leave=()=>{if(N.on){leave();home()}};const home=()=>{mark('');store.rm=null;save()};
N.lobby=()=>{N.race=racing=0;menu();$('fr').hidden=false;const w=who.find(x=>x.id===me);if(w)w.rc=0;if(host)roster();else hello();draw()};
setInterval(()=>{if(!N.on)return;const t=now();for(const p of px.values())if(p.a&&p.a.readyState==='open')try{p.a.send(JSON.stringify({f:me,n:++seq,k:'k',d:{m:VOX.live?1:0}}))}catch(e){} // keeps the straight line open
 if(t-beatT>20&&ws&&ws.readyState===1){beatT=t;ws.send(JSON.stringify({topic:'phoenix',event:'heartbeat',payload:{},ref:'h'+ ++ref}))}
 // back after a reload and nobody is left in the room: open it again with the same number
 if(!joined&&up&&again&&t-asked>6){again=0;host=true;joined=1;epoch=1;who=[{id:me,nm:store.nm,car:store.col,rc:0}];roster();draw();return}
 if(!joined&&up){if(t-asked>240){leave();note='Nobody answered on that number. Check it with your friend.';draw();return}if(t-hiT>2.5){hiT=t;hello();draw()}return}
 if(t-hiT>4){hiT=t;if(host){const w=who.find(x=>x.id===me);if(w)w.rc=racing&&!P.fin?1:0;roster()}else hello()}
 if(t-lastTick>4)for(const p of px.values())p.seen=t; // the phone was asleep or in another app: give everybody time to answer
 else if(!document.hidden)for(const w of others())if(t-peer(w.id).seen>14)gone(w.id);lastTick=t},1500);let lastTick=0;
// ---------- screen
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e};let typed='',pad=0;
const btn=(x,c,f)=>{const b=el('button',c,x);b.onclick=f;return b};
const link=()=>HOME+'?r='+code;
async function share(b){const d={title:'Big Rush',text:'Race me in Big Rush! Race number '+code,url:link()};try{if(navigator.share){await navigator.share(d);return}}catch(e){if(e.name==='AbortError')return}try{await navigator.clipboard.writeText(d.text+' '+d.url);b.textContent='Link copied'}catch(e){b.textContent='Tell them '+code}}
function swap(k){const w=who.find(x=>x.id===me);if(!w)return;const t=others().map(x=>x.car);let c=w.car;for(let i=0;i<6;i++){c=(c+k+6)%6;if(!t.includes(c))break}setCar(c);if(host){w.car=c;roster()}else hello();draw()}
function draw(){const q=$('fb');if($('fr').hidden)return;if(joined&&up){if(!mine(code)){store.rm={c:code,t:Date.now()};save()}VOX.offer()}q.textContent='';const X=btn('Close','fx',()=>{leave();home();note='';pad=0;$('fr').hidden=true});X.setAttribute('aria-label',N.on?'Leave this race':'Close');
 if(!N.on){q.append(el('h2','','Race with friends'),X);const n=el('p','fn',note||(pad?'Type the race number your friend sent':'Up to 6 phones. Computer drivers fill the empty places.'));n.setAttribute('role','status');q.append(n);
  if(pad){const o=el('div','fc',typed.padEnd(5,'·')),g=el('div','fp');for(const k of['1','2','3','4','5','6','7','8','9','Clear','0','Join'])g.append(btn(k,k==='Join'?'ok':'',()=>{if(k==='Clear')typed='';else if(k==='Join'){if(typed.length===5){enter(typed,0)}return}else if(typed.length<5)typed+=k;note='';draw()}));q.append(o,g)}
  else{const a=btn('Your name: '+store.nm,'blu',()=>{let v=null;try{v=prompt('Your name in the race (up to 11 letters)',store.nm)}catch(e){}if(v!==null){store.nm=clean(v);save()}draw()});q.append(a,btn('Make a race','race sm',()=>enter(String(10000+floor(random()*9e4)),1)),btn('I have a race number','blu',()=>{pad=1;typed='';note='';draw()}))}return}
 X.textContent='Leave';q.append(el('h2','',joined?'Race '+code:'Finding race '+code),X);
 if(!joined||!up){const n=el('p','fn',joined?'Lost the connection. Trying again':now()-asked<5?'One moment':'Waiting for your friend to open the game. Check that the number is right');n.setAttribute('role','status');q.append(n);if(!joined)return}
 const g=el('div','fw');for(let i=0;i<6;i++){const w=who[i],d=w&&w.id!==me?btn('','',()=>VOX.hush(w.id)):el('div',w?'me':'no');if(w){d.dataset.v=w.id;const m=el('img');m.alt='';m.src=FACE[w.car]||'';d.append(m,el('b','',w.nm),el('span','',w.rc&&w.id!==me?'Still racing':VOX.state(w.id,w.id===me)));if(w.id!==me)d.setAttribute('aria-label',w.nm+', '+VOX.state(w.id)+'. Tap to mute or unmute')}else d.append(el('b','','Computer'));g.append(d)}q.append(g);
 const r=el('div','fr2');r.append(btn('Change driver','blu',()=>swap(1)),btn('Send the link','blu',e=>share(e.currentTarget)));q.append(r);
 const mb=btn(VOX.label(),VOX.live?'vb on':'vb',VOX.toggle);mb.setAttribute('aria-pressed',VOX.live);r.append(mb);if(VOX.note){const n=el('p','fn',VOX.note);n.setAttribute('role','status');q.append(n)}
 const busy=who.find(x=>x.rc&&x.id!==me);if(host){const b=btn(who.length<2?'Waiting for a friend':busy?'Waiting for '+busy.nm:'Start the race','race sm',go);b.disabled=who.length<2||!!busy;q.append(b)}else q.append(el('p','fn',who[0].nm+' starts the race'))}
N.open=()=>{if(!store.nm)store.nm='Player '+(1+floor(random()*99));pad=0;note='';$('fr').hidden=false;draw()};
// opened from a friend's link: one tap joins (the tap also lets the phone turn on sound and tilt)
N.boot=()=>{$('friends').onclick=N.open;$('mic').onclick=VOX.toggle;VOX.boot();const c=(location.search.match(/[?&]r=(\d{5})\b/)||[])[1];if(c){N.open();pad=1;typed=c;note=mine(c)?'Tap Join to go back to your race':'Tap Join to race your friends';draw()}
 // one tiny visit a day keeps the free relay awake: it goes to sleep after a week without visitors
 const day=floor(Date.now()/864e5);if(store.pg!==day&&location.protocol==='https:')fetch(`https://${HOST}/rest/v1/rpc/ping`,{method:'POST',headers:{apikey:KEY,'content-type':'application/json'},body:'{}'}).then(r=>{if(r.ok){store.pg=day;save()}}).catch(()=>{})};
addEventListener('pagehide',()=>{if(N.on)leave()});
// back from WhatsApp: the phone has usually cut the line, so open a new one at once
let hid=0;document.addEventListener('visibilitychange',()=>{if(document.hidden)hid=now();else if(N.on&&now()-hid>4){const w=ws;ws=null;up=0;ref=0;if(w)w.close();clearTimeout(backT);tries=0;connect()}});
N.dbg=()=>({me,code,who,host,joined,up,rid,racing,boss:racing?boss():'',direct:[...px.values()].filter(direct).length,px});
return N})();
const nameOf=r=>r.nm||KARS[r.id].n;
