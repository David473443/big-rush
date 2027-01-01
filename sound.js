// SOUND: the layers that run all the time (wind, tyres, boost, rivals, crowd, sea, echo in tunnels) and the small moments.
// It only listens to the game and never changes it. Every sound is made here from tones and hiss, nothing is downloaded
const SND=(()=>{let L=null,md='',hp=9,side=0,pass=0,beat=0,tk=0,chirp=0,still=null;
 const GEAR=[0,8,14.5,21,28,37,60],NOTE=[1,.9,1.1,.95,1.16,.84];
 // engine note: climbs through each gear, drops, climbs again
 const engF=(v,boost,air)=>{let g=0;while(g<5&&v>=GEAR[g+1])g++;const k=clamp((v-GEAR[g])/(GEAR[g+1]-GEAR[g]),0,1);return(50+g*7+k*44+(boost?16:0)+(air?20:0))*(NOTE[P.id]||1)};
 // iPhones mute web pages when the side switch is on silent. This asks to be treated like a music player instead
 function loud(){try{if(navigator.audioSession){navigator.audioSession.type=VOX.on?'play-and-record':'playback';return}}catch(e){}if(!PHONE||still)return;const n=8000,b=new Uint8Array(44+n).fill(128),w=new DataView(b.buffer);[...'RIFF'].forEach((c,i)=>b[i]=c.charCodeAt(0));w.setUint32(4,36+n,true);[...'WAVEfmt '].forEach((c,i)=>b[8+i]=c.charCodeAt(0));w.setUint32(16,16,true);w.setUint16(20,1,true);w.setUint16(22,1,true);w.setUint32(24,8000,true);w.setUint32(28,8000,true);w.setUint16(32,1,true);w.setUint16(34,8,true);[...'data'].forEach((c,i)=>b[36+i]=c.charCodeAt(0));w.setUint32(40,n,true);still=new Audio(URL.createObjectURL(new Blob([b],{type:'audio/wav'})));still.loop=true;still.setAttribute('playsinline','');const p=still.play();if(p)p.catch(()=>{still=null})}
 function init(){if(L||!AC)return;L={};const n=AC.sampleRate*3,buf=AC.createBuffer(1,n,AC.sampleRate),d=buf.getChannelData(0);for(let i=0;i<n;i++)d[i]=random()*2-1;
  const pan=()=>AC.createStereoPanner?AC.createStereoPanner():AC.createGain();
  const layer=(ty,f,q,rate=1)=>{const s=AC.createBufferSource(),b=AC.createBiquadFilter(),g=AC.createGain(),p=pan();s.buffer=buf;s.loop=true;s.playbackRate.value=rate;b.type=ty;b.frequency.value=f;b.Q.value=q;g.gain.value=0;s.connect(b);b.connect(g);g.connect(p);p.connect(xg);s.start(0,random()*2);return{b,g,p}};
  const hum=(ty,f,cut)=>{const o=AC.createOscillator(),b=AC.createBiquadFilter(),g=AC.createGain(),p=pan();o.type=ty;o.frequency.value=f;b.type='lowpass';b.frequency.value=cut;g.gain.value=0;o.connect(b);b.connect(g);g.connect(p);p.connect(xg);o.start();return{o,b,g,p}};
  L.wind=layer('bandpass',700,.5);L.tyre=layer('bandpass',2300,7,.9);L.squeal=hum('triangle',840,2600);L.jet=layer('lowpass',620,.8,.8);L.crowd=layer('bandpass',950,.7,.7);L.sea=layer('lowpass',430,.4,.6);L.rival=hum('sawtooth',90,700);
  const dl=AC.createDelay(.5),fb=AC.createGain();L.echo=AC.createGain();dl.delayTime.value=.13;fb.gain.value=.42;L.echo.gain.value=0;xg.connect(L.echo);L.echo.connect(dl);dl.connect(fb);fb.connect(dl);dl.connect(mst)}
 const to=(p,v,k=.09)=>p.setTargetAtTime(v,AC.currentTime,k),pn=(l,v)=>{if(l.p.pan)to(l.p.pan,clamp(v,-1,1))};
 const cheer=(a,d)=>{if(!L)return;const g=L.crowd.g.gain,t=AC.currentTime;L.hold=t+d;g.cancelScheduledValues(t);g.setTargetAtTime(a,t,.18);g.setTargetAtTime(.03,t+d*.55,d*.2)};
 const quiet=()=>{if(L&&AC)for(const k in L)if(L[k]&&L[k].g)to(L[k].g.gain,0,.06)};
 // all the running layers. v speed, sl how hard the tyres slide 0-1, wh where the car is
 function bed(v,bo,air,sl,t){to(L.wind.g.gain,Math.pow(clamp(v/42,0,1.1),2)*.06*(air?1.5:1));to(L.wind.b.frequency,420+v*26);const q=air||v<7?0:sl;to(L.tyre.g.gain,q*.085,.05);to(L.squeal.g.gain,q>.25?(q-.25)*.018:0,.05);to(L.squeal.o.frequency,760+q*190+sin(t*31)*22,.03);to(L.jet.g.gain,bo?.15:0,bo?.06:.3);to(L.jet.b.frequency,bo?560+v*9:300)}
 function step(raw,t){if(!AC||AC.state!=='running'){return}if(!L)init();const T0=AC.currentTime;musicOn=mode==='menu'?2:1;
  if(mode!==md){if(mode==='count'){cheer(.08,2.6);hp=P.hp}if(mode==='done'&&md==='race'){cheer(.15,4);const w=P.fin===1,N=w?[523,659,784,1047,784,1047,1319]:[392,494,587,784];N.forEach((f,i)=>{tone(f,T0+.15+i*.13,.12,i===N.length-1?.9:.2,'triangle');tone(f/2,T0+.15+i*.13,.16,i===N.length-1?.9:.2,'triangle')})}if(mode==='menu')quiet();md=mode}
  if(mode==='menu'){to(L.echo.gain,0);return}
  const on=mode==='race'||mode==='done'&&P.v>1,s=P.s;bed(on?P.v:0,P.boost>0&&mode==='race',P.air,P.dr?.75+min(.25,abs(P.st)*.3):max(0,abs(P.st)-.72)*1.1+(inp.b&&P.v>12?.3:0),t);
  if(T0>(L.hold||0))to(L.crowd.g.gain,(s<300?.025:s>LEN-200?.045:0)*(.75+.25*sin(t*1.7)*sin(t*.63)),.5);
  let w=0;for(const z of WATER)w=max(w,1-clamp(max(z[0]-s,s-z[1])/60,0,1));to(L.sea.g.gain,w*.07*(.6+.4*sin(t*.9)),.3);
  to(L.echo.gain,clamp(min(s-TUN.rock[0]+8,TUN.rock[1]+8-s)/14,0,1)*.26+clamp(min(s-TUN.pipe[0]+6,TUN.pipe[1]+6-s)/14,0,1)*.2+clamp(min(s-2415,2500-s)/14,0,1)*.24,.15);
  // the nearest rival: heard on its own side, louder when close, with a swish as you pass each other
  let b=null,bd=24;for(const r of ALL)if(r!==P&&!r.fin){const d=Math.hypot(r.s-s,(r.u-P.u)*1.4);if(d<bd){bd=d;b=r}}
  if(b&&on){const ds=b.s-s;to(L.rival.g.gain,Math.pow(1-bd/24,1.6)*.075);to(L.rival.o.frequency,engF(b.v,b.boost>0,b.air)*1.5*(1+clamp((P.v-b.v)*Math.sign(ds),-12,12)*.008));pn(L.rival,(b.u-P.u)/7);if(pass===b&&ds*side<0&&abs(ds)<4&&T0>(L.sw||0)){L.sw=T0+.5;nz(T0,.1,.28,1200,'bandpass')}side=Math.sign(ds)||1;pass=b}else{to(L.rival.g.gain,0);pass=0}
  if(P.hp<hp-.05){tone(150,T0,.2,.22,'triangle',52);nz(T0,.12,.18,420,'lowpass')}else if(P.hp>hp+.4)[880,1175,1568].forEach((f,i)=>tone(f,T0+i*.07,.1,.16,'sine'));hp=P.hp;
  if(mode==='race'&&P.hp>0&&P.hp<=1&&T0>beat){beat=T0+.85;tone(62,T0,.28,.13,'sine',44);tone(56,T0+.17,.2,.13,'sine',40)}
  if(s>880&&s<1165&&T0>chirp){chirp=T0+1.2+random()*2.6;const f=2300+random()*1300;for(let i=0;i<3;i++)tone(f,T0+i*.11,.028,.07,'sine',f*1.25)}}
 // the same layers for Snap inside and Dream drive
 function inside(v,bo,w,t){if(!AC||AC.state!=='running')return;if(!L)init();md='inside';musicOn=1;bed(v,bo,0,max(0,abs(w)-.75)*.8,t);to(L.echo.gain,.15);for(const k of['crowd','sea','rival'])to(L[k].g.gain,0)}
 const tap=()=>{if(AC&&AC.state==='running'&&AC.currentTime>tk){tk=AC.currentTime+.05;tone(620,AC.currentTime,.09,.06,'triangle',880)}};
 return{engF,loud,init,step,inside,quiet,tap}})();
