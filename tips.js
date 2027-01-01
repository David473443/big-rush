// TIPS: a small coach. During a race one short tip comes up when it matters, in the little timer's place at the top, never over the road.
// It goes away as soon as the player does the thing, and for good once they clearly know it. Also: the How to play page and the tip after a race.
// Words come in three kinds: fingers on a phone, tilt, and keys on a computer
const TIPS=(()=>{
 const way=()=>tilting()?1:PHONE?0:2,pick3=a=>Array.isArray(a)?a[way()]:a;
 const T3={
  steer:{t:['Slide your left thumb to steer','Lean your phone to steer','Steer with the arrow keys'],g:'slide',ms:6},
  boost:{t:['Hold the right side to boost','Touch the right side to boost','Hold Shift to boost'],g:'press',ms:5.5},
  shoot:{t:['Tap to shoot','Tap the top left to shoot','Press Space to shoot'],g:'tap',ms:5},
  drift:{t:['Pull down in a bend to drift','Lean and hold bottom left to drift','Steer and hold Down to drift'],g:'pull',ms:5},
  bag:{t:'Drive into the glowing shape for new shots',ms:4},
  heart:{t:'Get the heart to win a life back',ms:4},
  gun:{t:['Hold the gun sign to keep firing','Hold the top left to keep firing','Keep Space down to keep firing'],g:'gun',ms:4.5},
  ramp:{t:'Boost into the ramp to fly further',ms:3.5},
  back:{t:'The small mirrors show who is behind you',ms:4},
  map:{t:'The map shows how far the others are',ms:4.5}};
 let on='',t=0,rest=0,tick=0,ok=0,st={},m={},hp0=0,it0='';
 const say=$('tip'),gh=$('gst');
 const score=k=>(store.tp&&store.tp[k])||0,learn=(k,n)=>{if(score(k)>=2)return;(store.tp=store.tp||{})[k]=min(2,score(k)+n);save()};
 const show=k=>{on=k;t=0;ok=0;const e=T3[k];say.className='';say.textContent=pick3(e.t);say.hidden=false;$('tm').classList.add('tp');const g=way()===0&&e.g||'';gh.className=g;gh.hidden=!g;st[k]=1};
 const hide=()=>{on='';say.hidden=gh.hidden=true;$('tm').classList.remove('tp')};
 // when each tip is useful, most useful first
 const ahead=(l,a,b,f)=>l.some(q=>{const d=(q.s!==undefined?q.s:q.a)-P.s;return d>a&&d<b&&(!f||f(q))});
 const WHEN={steer:()=>mode==='count'||clock<7,
  heart:()=>P.hp<=3&&ahead(bags,18,70,b=>b.k==='heart'&&b.m&&b.m.visible),
  shoot:()=>clock>4&&P.ic>0&&RC.some(r=>r.s-P.s>6&&r.s-P.s<45&&abs(r.u-P.u)<5),
  boost:()=>clock>5&&P.nit>.3&&!P.air&&!P.bo&&abs(curv(P.s+25))<.006,
  gun:()=>clock>12&&P.item&&ITEM[P.item].auto&&P.ic>6,
  drift:()=>clock>9&&!P.air&&P.v>16&&abs(curv(P.s+22))>.008&&abs(curv(P.s+50))>.008,
  bag:()=>clock>6&&P.ic<8&&ahead(bags,20,70,b=>b.k!=='heart'&&b.m&&b.m.visible),
  ramp:()=>clock>8&&P.nit>.3&&ahead(ramps,45,90,r=>!r.gap),
  back:()=>clock>14&&RC.some(r=>P.s-r.s>3&&P.s-r.s<14),
  map:()=>clock>18&&RC.some(r=>!r.fin&&abs(r.s-P.s)>10)};
 return{
  begin(){hide();rest=0;st={};m={st:0,bo:0,sh:0,dr:0,gun:0,air:0};hp0=P.hp;it0=P.item;tick=0},
  end(){hide()},
  // what the player did this race is counted all the time, whether or not a tip is showing
  step(raw){if(mode!=='race'&&mode!=='count'||paused||INS.on){if(on)hide();return}
   const x=abs(inp.x)+abs(inp.r-inp.l)+(pid===null?abs(inp.t):0);if(x>.4)m.st+=raw;if(P.bo)m.bo+=raw;if(P.dr)m.dr+=raw;if(P.air)m.air+=raw;if(fireOn&&P.item&&ITEM[P.item].auto)m.gun+=raw;if(shots.some(q=>q.o===P&&!q.ct)){for(const q of shots)if(q.o===P)q.ct=1;m.sh++}
   const done={steer:m.st>1,boost:m.bo>.5,shoot:m.sh>0,drift:m.dr>.45,gun:m.gun>.5,bag:P.item!==it0,heart:P.hp>hp0,ramp:0,back:0,map:0};if(P.hp<hp0)hp0=P.hp;if(!P.ic)it0=P.item;
   if(on){t+=raw;if(ok){if(t>.8)hide()}else if(done[on]){learn(on,1);ok=1;t=0;say.className='ok';gh.hidden=true;rest=3.5}else if(mode==='race'&&t>T3[on].ms){learn(on,on==='ramp'||on==='back'||on==='map'?1:.5);hide();rest=5}return}
   for(const k in done)if(done[k]&&!st[k]){st[k]=1;learn(k,1)}
   if((rest-=raw)>0||store.tips===0||(tick-=raw)>0||P.fin||P.wk>0||HKS.length||P.sz)return;tick=.2;
   for(const k in WHEN)if(!st[k]&&score(k)<2&&T3[k]&&WHEN[k]()){show(k);return}},
  // one useful line after the race, picked from how it went
  after(){const n=store.rn=(store.rn|0)+1;save();if(store.tips===0)return'';const L=[];
   if(m.bo<2)L.push(['Tip: hold the right side to boost. Your boost fills up again by itself.','Tip: touch the right side to boost. It fills up again by itself.','Tip: hold Shift to boost. It fills up again by itself.']);
   if(hits>=3)L.push('Tip: when an arrow shows at the side, go that way at once. That is the free spot.');
   if(m.dr<1)L.push(['Tip: in a bend, slide and pull down to drift. A long drift gives a free boost.','Tip: in a bend, lean and hold the bottom left to drift. A long drift gives a free boost.','Tip: in a bend, steer and hold Down to drift. A long drift gives a free boost.']);
   if(m.sh<3)L.push('Tip: when the ring around a car is full, the aim is locked. Shoot then.');
   if(!L.length)L.push('Tip: clean driving keeps the speed from a boost longer. Hard turns wear it away.','Tip: coins fill your boost a little. Follow the coin lines.','Tip: hearts are for whoever gets there first.','Tip: stay close to the middle before a bend, then cut across the inside.','Tip: land straight after a jump and you keep your speed.');
   return pick3(L[n%L.length])},
  open(){paint();$('how').hidden=false;$('menu').inert=$('hud').inert=true;$('hx').focus({preventScroll:true});$('how').scrollTop=0},
  close(){$('how').hidden=true;if($('set').hidden){$('menu').inert=$('hud').inert=false}else $('x').focus({preventScroll:true})}};
 function paint(){const w=way(),ph=(c,d='')=>`<svg viewBox="0 0 120 62" aria-hidden="true"><rect x="5" y="4" width="110" height="54" rx="9" fill="#0a0c12" stroke="#fff" stroke-width="3"/><path d="M60 9v44" stroke="rgba(255,255,255,.18)" stroke-width="2" stroke-dasharray="4 4"/>${d}<g class="${c}"><circle r="11" fill="rgba(255,255,255,.28)"/><circle r="6.500" fill="#ffc62e"/></g></svg>`;
  const ar='<path d="M16 34l-6 0M10 34l4-4M10 34l4 4M50 34l6 0M56 34l-4-4M56 34l-4 4" stroke="#ffc62e" stroke-width="2.500" fill="none" stroke-linecap="round"/>';
  const ic=(k,c)=>`<i style="background:${c}">${ITEM[k]?ITEM[k].i||'':''}</i>`;
  const A=[[ph('hs',ar),'Steer',['Slide your left thumb left and right. Put it down anywhere on the left side.','Lean your phone left and right.','Left and right arrow keys.']],
   [ph('hp','<path d="M78 46l8-12 8 12M78 36l8-12 8 12" stroke="#46f08a" stroke-width="3" fill="none"/>'),'Boost',['Hold the right side. Let go to save it. It fills up again by itself.','Touch and hold the right side.','Hold Shift.']],
   [ph('ht','<circle cx="86" cy="31" r="17" fill="none" stroke="#ff8a6a" stroke-width="2.500"/>'),'Shoot',['Tap anywhere. Hold the gun sign on the right to keep firing.','Tap the top left. Hold to keep firing.','Space.']],
   [ph('hd','<path d="M18 22v20M18 42l-4-5M18 42l4-5" stroke="#3fb4ff" stroke-width="2.500" fill="none" stroke-linecap="round"/>'),'Brake and drift',['Pull your left thumb down to brake. Do it while you turn and you drift. A long drift gives a free boost.','Hold the bottom left to brake. Lean too and you drift.','Down to brake. Steer too and you drift.']],
   ['<b class="sy" style="color:#1fe070">›››</b>','Dodge','When an arrow shows at the side, go that way at once. That is the spot where the shot misses.'],
   ['<b class="sy" style="color:#ffc62e">◎</b>','Aim lock','Stay behind a car and the ring fills up. Full ring: your shot follows that car.'],
   ['<b class="sy" style="color:#ff6a84">♥</b>','Lives','A hit costs a heart. Hearts on the road give one back. First one there gets it.'],
   ['<b class="sy" style="color:#ffc62e">✺</b>','Big Firework','In the big gold hoop, one shot only. Whoever it touches loses every life, blinks and starts again. A shield does not help, so get right out of its way.'],
   ['<svg viewBox="0 0 120 62" aria-hidden="true"><circle cx="60" cy="31" r="27" fill="#0a0c12" stroke="#5a5f6b" stroke-width="3.500"/><path d="M62 54C57 40 55 30 60 20C62 15 66 12 72 11" fill="none" stroke="#7d8696" stroke-width="10"/><path d="M60 4a27 27 0 0 1 25 37" fill="none" stroke="#ffc62e" stroke-width="3.500"/><path d="M58 27l6 13-6-3.500-6 3.500z" fill="#fff" stroke="#0b0d12" stroke-width="1"/><circle cx="61" cy="19" r="4.200" fill="#1fa04f" stroke="#fff" stroke-width="1.600"/><circle cx="71" cy="11" r="3.600" fill="#8a35b8" stroke="#fff" stroke-width="1.600"/><circle cx="61" cy="48" r="4.200" fill="#e8447a" stroke="#fff" stroke-width="1.600"/></svg>','Map','You are the white arrow, the dots are the others. ▲ metres to the next car in front, ▼ to the one behind. Green: you are catching up. Orange: they are catching you. Gold star: a Big Firework.'],
   ['<b class="sy" style="color:#7cc8ff">✦</b>','Glowing shapes','Drive into them for new guns and shots. Your shots run out, so keep picking up.'],
   ['<b class="sy" style="color:#ffd85a">⤴</b>','Ramps and routes','Boost into ramps to fly further. Look for the Shortcut signs.'],
   ['<b class="sy" style="color:#7be8a6">☺</b>','Friends','Tap Friends, make a race and share the number. Up to 6 phones, and you can talk.']];
  $('hb').innerHTML=`<h2>How to play</h2><button class="fx" id="hx">Close</button><div class="hg">${A.map(([p,h,d])=>`<div>${p}<span><b>${h}</b>${pick3(d)}</span></div>`).join('')}</div><div class="two"><button class="blu" id="ht1">Tips while racing: ${store.tips===0?'off':'on'}</button><button class="blu" id="ht2">Teach me again</button></div>`;
  $('hx').onclick=TIPS.close;$('ht1').onclick=()=>{store.tips=store.tips===0?1:0;save();$('ht1').textContent='Tips while racing: '+(store.tips===0?'off':'on')};$('ht2').onclick=e=>{store.tp={};store.tips=1;save();$('ht1').textContent='Tips while racing: on';e.target.textContent='Done. Start a race'}}
})();
$('howb').onclick=()=>TIPS.open();
addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('how').hidden){e.stopImmediatePropagation();TIPS.close()}},true);
