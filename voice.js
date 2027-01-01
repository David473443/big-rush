// VOICE: friends talk and hear each other while they are in the same race room.
// Every microphone starts off and only its owner can turn it on. Nothing is recorded or stored.
// Normal road: sound goes straight from phone to phone on the same line as the race (WebRTC, always scrambled).
// Side road: when a mobile network blocks that line, short pieces go through the relay, scrambled with keys only the phones in the room hold.
const VOX=(()=>{
let want=0,busy=0,mic=null,note='',lv=0,an=null,src=null,tap=null,iv=0,net=null,hidden=0,md='',pair=null,pub='',key=null,raw=null,askT=-9,hold=0,rel=0,duck=1,chips='';
const RATE=12000,B=b=>btoa(String.fromCharCode(...new Uint8Array(b))),U=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)),t0=()=>performance.now()/1000;
const sending=()=>!!(want&&mic&&!hidden);
// ---------- small speech packer (IMA ADPCM): 4 bits a sample, every piece can be read by itself
const ST=[7,8,9,10,11,12,13,14,16,17,19,21,23,25,28,31,34,37,41,45,50,55,60,66,73,80,88,97,107,118,130,143,157,173,190,209,230,253,279,307,337,371,408,449,494,544,598,658,724,796,876,963,1060,1166,1282,1411,1552,1707,1878,2066,2272,2499,2749,3024,3327,3660,4026,4428,4871,5358,5894,6484,7132,7845,8630,9493,10442,11487,12635,13899,15289,16818,18500,20350,22385,24623,27086,29794,32767],IX=[-1,-1,-1,-1,2,4,6,8];
const turn=(s,c)=>{const q=ST[s.i];let d=q>>3;if(c&4)d+=q;if(c&2)d+=q>>1;if(c&1)d+=q>>2;s.p=clamp(s.p+(c&8?-d:d),-32768,32767);s.i=clamp(s.i+IX[c&7],0,88);return s.p};
function packV(f){const n=f.length&~1,o=new Uint8Array(3+n/2),s={p:clamp(f[0]*32767|0,-32768,32767),i:hold|0};o[0]=s.p&255;o[1]=s.p>>8&255;o[2]=s.i;for(let k=0;k<n;k++){let d=clamp(f[k]*32767,-32768,32767)-s.p,c=0,q=ST[s.i];if(d<0){c=8;d=-d}if(d>=q){c|=4;d-=q}if(d>=q>>1){c|=2;d-=q>>1}if(d>=q>>2)c|=1;turn(s,c);o[3+(k>>1)]|=k&1?c<<4:c}hold=s.i;return o}
function openV(o){const s={p:(o[0]|o[1]<<8)<<16>>16,i:clamp(o[2],0,88)},n=(o.length-3)*2,f=new Float32Array(n);for(let k=0;k<n;k++)f[k]=turn(s,k&1?o[3+(k>>1)]>>4:o[3+(k>>1)]&15)/32768;return f}
// ---------- the microphone
const askMic=()=>navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true},video:false});
async function start(){if(busy)return;note='';if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){note='This browser cannot use the microphone. Open the link in Safari or Chrome.';card('');show();return}
 busy=1;show();route(1);const t1=performance.now();let s=null,er=null;try{s=await askMic()}catch(e){er=e;
  // refused at once means the phone never showed its question. Ask one more time in the plainest way before giving up
  if(e&&e.name==='NotAllowedError'&&performance.now()-t1<500){route(0);try{s=await navigator.mediaDevices.getUserMedia({audio:true});route(1)}catch(e2){er=e2}}}
 busy=0;if(s){if(!net){for(const t of s.getTracks())t.stop();route(0);return}
  mic=s;want=1;store.mic=1;save();card('');const t=s.getAudioTracks()[0];t.onended=()=>{if(mic===s){stop();note='The phone closed the microphone. Tap to turn it on again.';show()}};listen();plug();tell()}
 else{route(0);const no=er&&(er.name==='NotAllowedError'||er.name==='SecurityError');if(no){store.mic=0;save()}note=no?'Your mic is blocked. Tap "Turn on my mic" to fix it.':er&&er.name==='NotFoundError'?'No microphone found.':'The microphone did not open. Close other apps using it and tap again.';
  if(mode==='race'||mode==='count')msg(no?'Mic blocked':'Mic is off',no?'Fix it after the race':note.split('.')[0]);else card(no?performance.now()-t1<900?'block':'no':'')}
 if(AC&&AC.state!=='running')AC.resume().catch(()=>{});show()}
// ---------- the card that asks for the microphone, and says how to unblock it. A web page can never unblock a phone by itself
const UA=navigator.userAgent,IOS=/iPhone|iPad|iPod/.test(UA)||/Mac/.test(UA)&&navigator.maxTouchPoints>1,APP=/CriOS/.test(UA)?'Chrome':/FxiOS/.test(UA)?'Firefox':/EdgiOS/.test(UA)?'Edge':/GSA\//.test(UA)?'Google':IOS&&!/Safari\//.test(UA)?'this app':'';
const fix=()=>IOS&&APP?[`Open your iPhone's Settings and search for ${APP==='this app'?'the app you are using now':APP}.`,'Turn on Microphone.','Come back here and tap Reload the page, then Join.','No Microphone switch there? Open the same link in Safari instead.']:IOS?['Tap the page menu button beside the web address.','Tap Website Settings, then set Microphone to Allow.','Tap Reload the page, then Join.']:['Tap the small icon beside the web address.','Open Permissions, then set Microphone to Allow.','Tap Reload the page, then Join.'];
let asked=0;function card(k){const e=$('mk');e.hidden=!k;if(!k)return;const B=k==='block';$('mkh').textContent=k==='ask'?'Talk to your friends':B?'Your phone is blocking the mic':'The mic was not allowed';$('mkp').textContent=k==='ask'?'Your phone will ask to use the microphone. Tap Allow. You can mute any time.':B?'The game asked, but your phone said no. Only you can change that:':'Tap Try again, then tap Allow when your phone asks.';$('mkl').innerHTML='';if(B)for(const t of fix()){const l=document.createElement('li');l.textContent=t;$('mkl').append(l)}$('mky').textContent=k==='ask'?'Allow my mic':'Try again';$('mkr').hidden=!B}
// the first time in a room the game asks by itself. After a yes it never nags again
function offer(){if(asked||mic||store.mic||!net||mode!=='menu')return;asked=1;card('ask')}
const boot=()=>{$('mky').onclick=()=>{wakeEars();start()};$('mkn').onclick=()=>card('');$('mkr').onclick=()=>location.reload()};
// an iPhone needs to know if the page only plays sound or also listens
const route=on=>{try{if(navigator.audioSession)navigator.audioSession.type=on?'play-and-record':'playback'}catch(e){}};
function stop(){want=0;const s=mic;mic=null;lv=0;if(s)for(const t of s.getTracks()){t.onended=null;t.stop()}for(const x of[src,tap,an])if(x)try{x.disconnect()}catch(e){}if(tap&&tap.port)tap.port.onmessage=null;src=tap=an=null;plug();if(s)route(0)}
// a tap in the middle of a race only mutes, so the phone does not ask for permission again. Back in the room the microphone is fully closed
function toggle(){if(!net)return;wakeEars();if(want){want=0;gate();if(!racingNow())stop()}else if(mic){want=1;gate()}else{if(store.mic||racingNow())start();else card('ask');return}note='';tell();show()}
const racingNow=()=>NET.race&&(mode==='race'||mode==='count');
function gate(){if(mic)for(const t of mic.getAudioTracks())t.enabled=sending()}
function plug(){gate();if(net)for(const p of net.px.values())wire(p)}
const wire=p=>{const t=mic?mic.getAudioTracks()[0]:null;if(p.vs&&p.vt!==t){p.vt=t;p.vs.replaceTrack(t).catch(()=>{p.vt=null})}};
function tell(){if(net)net.send('m',{on:sending()?1:0},1)}
function listen(){if(!AC||!mic)return;try{src=AC.createMediaStreamSource(mic);an=AC.createAnalyser();an.fftSize=512;src.connect(an)}catch(e){src=an=null}}
// ---------- straight line. The seat for a voice is made with the line, so turning a microphone on later needs no new call
function seat(p,pc,caller){if(!pc.addTransceiver)return;pc.ontrack=e=>{if(e.track.kind!=='audio')return;p.rx=e.receiver;if(!p.au){const a=p.au=new Audio();a.autoplay=true;a.setAttribute('playsinline','')}p.au.srcObject=new MediaStream([e.track]);p.au.muted=!!p.mute;play(p)};if(caller){const t=pc.addTransceiver('audio',{direction:'sendrecv'});p.vs=t.sender;p.vt=null;wire(p)}}
// the phone that answers sits in the seat the caller made
function sit(p,pc){if(!pc.getTransceivers)return;const t=pc.getTransceivers().find(t=>t.receiver.track&&t.receiver.track.kind==='audio');if(t){t.direction='sendrecv';p.vs=t.sender;p.vt=null;wire(p)}}
const play=p=>{if(p.au&&p.au.srcObject&&p.au.paused){const q=p.au.play();if(q)q.catch(()=>{})}};
const wakeEars=()=>{if(net)for(const p of net.px.values())play(p)};
function drop(p){if(p.au){p.au.pause();p.au.srcObject=null;p.au=null}p.rx=p.vs=p.vt=null}
const near=p=>!!(p.vs&&p.pc&&p.pc.connectionState==='connected');
// ---------- side road through the relay
const W=()=>{const g=AC.createScriptProcessor(4096,1,1),q=[];let n=0;g.onaudioprocess=e=>{q.push(new Float32Array(e.inputBuffer.getChannelData(0)));n+=4096;if(n>=AC.sampleRate*.34){const o=new Float32Array(n);let k=0;for(const a of q){o.set(a,k);k+=a.length}q.length=n=0;piece(o)}};return g};
let wl=0;async function side(){if(tap||!src||wl)return;wl=1;let g=null;try{if(AC.audioWorklet&&window.AudioWorkletNode){if(!AC.vox){const u=URL.createObjectURL(new Blob(['registerProcessor("vox",class extends AudioWorkletProcessor{constructor(){super();this.b=new Float32Array(Math.round(sampleRate*.34));this.n=0}process(i){const a=i[0][0];if(a)for(let k=0;k<a.length;k++){this.b[this.n++]=a[k];if(this.n===this.b.length){this.port.postMessage(this.b.slice());this.n=0}}return true}})'],{type:'text/javascript'}));await AC.audioWorklet.addModule(u);AC.vox=1}g=new AudioWorkletNode(AC,'vox');g.port.onmessage=e=>piece(e.data)}}catch(e){g=null}
 wl=0;if(!src||tap)return;if(!g)g=W();tap=g;src.connect(g);const z=AC.createGain();z.gain.value=0;g.connect(z);z.connect(AC.destination)}
const far=()=>net?net.others().map(w=>net.peer(w.id)).filter(p=>!near(p)&&t0()-p.seen<9):[];
let kp=null;const keys=()=>kp||(kp=make());async function make(){if(!(window.crypto&&crypto.subtle))return;pair=await crypto.subtle.generateKey({name:'ECDH',namedCurve:'P-256'},false,['deriveKey']);pub=B(await crypto.subtle.exportKey('raw',pair.publicKey));raw=crypto.getRandomValues(new Uint8Array(16));key=await crypto.subtle.importKey('raw',raw,'AES-GCM',false,['encrypt'])}
async function shared(p){if(p.sk||!p.pub||!pub)return p.sk;p.sk=await crypto.subtle.deriveKey({name:'ECDH',public:await crypto.subtle.importKey('raw',U(p.pub),{name:'ECDH',namedCurve:'P-256'},false,[])},pair.privateKey,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);return p.sk}
const seal=async(k,d)=>{const v=crypto.getRandomValues(new Uint8Array(12)),c=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv:v},k,d)),o=new Uint8Array(12+c.length);o.set(v);o.set(c,12);return B(o)},unseal=async(k,s)=>{const o=U(s);return new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:o.subarray(0,12)},k,o.subarray(12)))};
let loudT=-9,sentT=-9;async function piece(f){if(!sending()||!net)return;let e=0;for(let i=0;i<f.length;i+=4)e+=f[i]*f[i];if(Math.sqrt(e/(f.length/4))>.012)loudT=t0();if(t0()-loudT>.6)return; // silence is not sent
 const L=far();if(!L.length)return;if(t0()-sentT<.22)return; // after a stutter, late pieces are dropped, never sent in a burst
 let on=0;for(const p of net.px.values())if(t0()-(p.vat||-9)<.9&&!(t0()-sentT<.9&&net.me<p.id))on++;if(on>=(L.length>3?1:2))return; // all the free relay can carry: two voices at a time, one in a room of five or six
 try{await keys();if(!key)return;const w={};let n=0;for(const p of L){if(!p.pub){ask();continue}if(!p.wr){const k=await shared(p);p.wr=await seal(k,raw)}w[p.id]=p.wr;n++}if(!n)return;
  const r=AC.sampleRate/RATE,m=floor(f.length/r),o=new Float32Array(m);for(let i=0;i<m;i++){const a=floor(i*r),b=max(a+1,floor((i+1)*r));let s=0;for(let k=a;k<b;k++)s+=f[k];o[i]=s/(b-a)}rel=sentT=t0();net.relay('v',{w,a:await seal(key,packV(o))})}catch(e){}}
async function got(p,k,d){
 if(k==='m'){p.mc=d.on?1:0;show();return}
 if(k==='vp'){if(typeof d.p!=='string'||d.p.length>120)return;await keys();if(!pub)return;if(p.pub!==d.p){p.pub=d.p;p.sk=p.wr=p.ok=null}if(d.q)give();return}
 if(k==='v'){rel=t0();if(near(p)||p.mute||!AC||AC.state!=='running'||!d.w||typeof d.a!=='string'||d.a.length>9000)return;const mine=d.w[net.me];if(typeof mine!=='string')return;
  try{const s=await shared(p);if(!s){ask();return}if(p.okw!==mine){p.ok=await crypto.subtle.importKey('raw',await unseal(s,mine),'AES-GCM',false,['decrypt']);p.okw=mine}hear(p,openV(await unseal(p.ok,d.a)))}catch(e){p.sk=p.okw=null;ask()}}}
const ask=()=>{if(net&&pub&&t0()-askT>3&&t0()-giveT>1){askT=giveT=t0();net.relay('vp',{p:pub,q:1})}};
// one answer reaches the whole room, at a slightly different moment on each phone
let giveT=-9,giveW=0;const give=()=>{if(giveW||t0()-giveT<1.5)return;giveW=setTimeout(()=>{giveW=0;if(net&&pub){giveT=t0();net.relay('vp',{p:pub})}},100+Math.random()*1400)};
function hear(p,f){const b=AC.createBuffer(1,f.length*2,RATE*2),o=b.getChannelData(0);let e=0;for(let i=0;i<f.length;i++){const q=i+1<f.length?f[i+1]:f[i];o[i*2]=f[i];o[i*2+1]=(f[i]+q)/2;e+=f[i]*f[i]}const t=AC.currentTime;if(p.vq>t+1)return;if(!(p.vq>t+.02))p.vq=t+.16;const s=AC.createBufferSource(),g=AC.createGain();s.buffer=b;g.gain.value=1.5;s.connect(g);g.connect(AC.destination);s.start(p.vq);p.vq+=b.duration;p.vat=t0();p.vl=Math.sqrt(e/f.length);N_.heard=(N_.heard||0)+1;N_.rms=max(N_.rms||0,p.vl)}
// ---------- who is talking, and the buttons
const ICO=o=>`<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="11.500" y="3.500" width="9" height="15" rx="4.500" ${o?'fill="currentColor"':''}/><path d="M6.500 15a9.500 9.500 0 0 0 19 0M16 24.500v4"/>${o?'':'<path d="M5 4l22 24" stroke="#ff8a7a"/>'}</svg>`;
const talks=p=>!p.mute&&t0()-(p.tk||-9)<.5;
function tick(){if(!net)return;const t=t0();
 if(an&&sending()){const d=tick.d||(tick.d=new Uint8Array(512));an.getByteTimeDomainData(d);let e=0;for(const v of d)e+=(v-128)**2;lv=max(lv*.6,Math.sqrt(e/512)/128)}else lv=0;
 if(sending()&&far().length)side();
 let any=0;for(const p of net.px.values()){if(near(p)&&p.rx&&p.rx.getSynchronizationSources){const s=p.rx.getSynchronizationSources()[0];if(s&&s.audioLevel>.015)p.tk=t}else if(t-(p.vat||-9)<.35&&p.vl>.01)p.tk=t;if(talks(p))any=1}
 // the game gets quieter while a friend is talking
 const q=any?.4:1;if(AC&&mst&&q!==duck){duck=q;mst.gain.setTargetAtTime(1.3*q,AC.currentTime,q<1?.08:.5)}
 if(mode!==md){md=mode;if(!racingNow()&&mic&&!want){stop();show()}show()}
 const b=$('mic');b.style.setProperty('--l',(sending()?min(1,lv*7):0).toFixed(2));
 const c=NET.race&&mode!=='menu'?net.others().filter(w=>{const p=net.px.get(w.id);return p&&talks(p)}).map(w=>w.nm).join(', '):'';if(c!==chips){chips=c;$('vox').textContent=c?c+(c.includes(',')?' are':' is')+' talking':'';$('vox').hidden=!c}
 for(const r of RC)if(r.tag){const p=r.own&&net.px.get(r.own);r.tag.classList.toggle('tk',!!(p&&talks(p)))}
 for(const e of document.querySelectorAll('.fw [data-v]')){const p=net.px.get(e.dataset.v);e.classList.toggle('tk',e.dataset.v===net.me?lv>.03:!!(p&&talks(p)))}}
function show(){const b=$('mic'),on=sending();if(b.dataset.on!==String(+on)){b.dataset.on=+on;b.innerHTML=ICO(on)}b.hidden=!(net&&NET.race);b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',on?'Turn my mic off':'Turn my mic on');if(net)net.draw()}
const label=()=>busy?'Opening the mic':want?'Mute my mic':'Turn on my mic';
const state=(id,you)=>{if(you)return want?'You, mic on':'You, mic off';const p=net&&net.px.get(id);return!p?'':p.mute?'You muted them':p.mc?'Mic on':'Mic off'};
function hush(id){const p=net.peer(id);p.mute=!p.mute;if(p.au)p.au.muted=p.mute;show()}
const N_={offer,boot,toggle,seat,sit,drop,got,play,label,state,hush,tell,rate:()=>t0()-rel<3?36:66,get on(){return!!mic},get live(){return sending()},get note(){return note},
 open(n){net=n;keys().catch(()=>{});clearInterval(iv);iv=setInterval(tick,120);show()},
 close(){stop();card('');clearInterval(iv);net=null;note='';key=raw=pair=kp=null;pub='';chips='';if(duck!==1&&AC){duck=1;mst.gain.setTargetAtTime(1.3,AC.currentTime,.2)}$('mic').hidden=$('vox').hidden=true}};
// leaving the game for another app always mutes you until you come back
document.addEventListener('visibilitychange',()=>{hidden=document.hidden?1:0;if(mic){gate();tell();show()}if(!hidden)wakeEars()});addEventListener('pointerup',wakeEars,true);
return N_})();
