// THE MAP: route shape, zones, ground heights. s = metres along the route, u = metres left(-)/right(+) of centre.
const T=THREE,{sin,cos,abs,min,max,floor,hypot,PI,sqrt}=Math;
const clamp=(v,a,b)=>v<a?a:v>b?b:v,mix=(a,b,t)=>a+(b-a)*t,smooth=t=>{t=clamp(t,0,1);return t*t*(3-2*t)};
const $=id=>document.getElementById(id);
const FS=232,FL=425; // the opening stretch is built in film.js; it fills Lagos up to FL
const LEN=2640,S0=-100,S1=LEN+420,STEP=2;
const ZONES=[
 {n:'City Start',p:'Zone 1',a:0,b:430,c:'#e8a13a',t:'Wide streets, big jumps and your first sharp corner'},
 {n:'Harbour Bridge',p:'Zone 2',a:430,b:860,c:'#4f9aa0',t:'Sweep over the water, then jump the broken span'},
 {n:'Safari Plains',p:'Zone 3',a:860,b:1370,c:'#c99a33',t:'Drive through a hollow tree, then into an ants’ nest'},
 {n:'Red Canyon',p:'Zone 4',a:1370,b:1750,c:'#b4502a',t:'Ride high on the red walls through the tightest bend'},
 {n:'River Delta',p:'Zone 5',a:1750,b:2170,c:'#5f8a45',t:'Wooden bridges and a long loop through the blue pipe'},
 {n:'Final Sprint',p:'Zone 6',a:2170,b:2640,c:'#2f9b62',t:'Through a giant’s head, then flat out to the finish'}];
function rng(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const h2=(x,y)=>{let n=Math.imul(x,374761393)+Math.imul(y,668265263)|0;n=Math.imul(n^n>>>13,1274126177);return((n^n>>>16)>>>0)/4294967296};
function noise(x,y){const X=floor(x),Y=floor(y),a=smooth(x-X),b=smooth(y-Y);return mix(mix(h2(X,Y),h2(X+1,Y),a),mix(h2(X,Y+1),h2(X+1,Y+1),a),b)}
const band=(s,a,b,f)=>smooth((s-a)/f+.5)*(1-smooth((s-b)/f+.5));
const zw=s=>ZONES.map((z,i)=>band(s,i?z.a:-1e4,i<5?z.b:1e5,36));
const zoneAt=s=>{let i=ZONES.findIndex(z=>s<z.b);return i<0?5:i};
const YK=[[-1e4,12],[860,12],[1000,19],[1100,13],[1200,18],[1340,18],[1420,12],[1740,4],[2160,4],[2330,10],[2480,7],[2640,9],[1e5,9]];
function Y(s){let i=1;while(YK[i][0]<s)i++;const[a,p]=YK[i-1],[b,q]=YK[i];return mix(p,q,smooth((s-a)/(b-a)))}
const WATER=[[455,838,5],[1770,2150,2.1]];           // from, to, water height
const RAV=[[1012,1024],[1160,1172],[1348,1360],[2520,2532]],inRav=(s,m=0)=>RAV.some(g=>s>g[0]-m&&s<g[1]+m); // ravines you must jump
const BAO=[945,2425],baoW=s=>max(...BAO.map(b=>band(s,b-19,b+19,8)));       // trees you drive through
const GAPS=[[640,653],[2062,2073],...RAV];                   // broken bridge span, open creek
const inGap=s=>GAPS.some(g=>s>g[0]&&s<g[1]);
const TUN={rock:[1225,1318],pipe:[1880,2010]};
const pipeW=s=>band(s,TUN.pipe[0]-6,TUN.pipe[1]+6,16),gulW=s=>band(s,1400,1722,50);
// half the road width. Wide everywhere, and it closes in slowly (over 40 m) for the ant nest, the pipe and the two hollow places
const nar=(s,a,b)=>band(s,a-20,b+20,40);
const W=s=>{const w=zw(s);let v=13*(w[0]+w[2]+w[3])+13.2*w[1]+12.8*w[4]+13.6*w[5];v=mix(v,13.2,gulW(s));v=mix(v,9.8,nar(s,TUN.rock[0]-6,TUN.rock[1]+4));v=mix(v,8,nar(s,TUN.pipe[0]-14,TUN.pipe[1]+9));for(const b of BAO)v=mix(v,7.8,nar(s,b-21,b+21));return v};
// surface height across the road: flat, half-pipe in the gully, round in the pipe
function ground(s,u){const a=abs(u),g=gulW(s),p=pipeW(s);let y=0;if(g)y+=g*.1*max(0,a-5.2)**2;if(p)y=mix(y,8.8-sqrt(max(.1,77.44-min(a,8.4)**2)),p);return y}
// shortcuts: start, end, side. The trail peels off the road edge, runs beside it and joins again.
const CUT=[{a:235,b:335,q:1},{a:1036,b:1122,q:-1},{a:2205,b:2305,q:-1},{a:2545,b:2630,q:1}],CUTW=3;
const cutU=(c,s)=>c.q*(W(s)-3+10*smooth((s-c.a)/34)*smooth((c.b-s)/34));
const inCut=(s,u,m=0)=>CUT.some(c=>s>c.a-4&&s<c.b+4&&u*c.q>0&&abs(u-cutU(c,clamp(s,c.a,c.b)))<CUTW+m);
function terr(s,u){let y=land(s,u);for(const c of CUT)if(u*c.q>0&&s>c.a-14&&s<c.b+14){const d=abs(u)-abs(cutU(c,clamp(s,c.a,c.b))),k=(1-smooth((d-CUTW-3.5)/5))*smooth((s-c.a+14)/12)*smooth((c.b+14-s)/12);y=mix(y,-.1,k)}return y}
function land(s,u){u=pull(s,u);const w=W(s),d=abs(u)-w,e=ground(s,w),z=zw(s),n=noise(s/46+9,u/46+50),m=noise(s/11,u/11+90),far=max(0,d-70)*.12*n;
 const gap=GAPS[1],ck=band(s,gap[0]-1,gap[1]+1,6);
 return z[0]*(e-.12*smooth(d*3)+far*.4)+z[1]*(e-13*smooth(d*2))+z[2]*(e-.1+smooth(d/45)*(n-.25)*12+smooth(d/6)*(m-.4)*.9+far)
 +z[3]*(e+smooth(d/3.2)*(3.4+m*1.6)+smooth((d-6)/40)*n*7+far)+z[4]*(e-smooth(d/6)*(3.4-3.1*smooth((n-.5)*5)*smooth((d-8)/10)))+z[5]*(e-.05+smooth((d-20)/60)*(n-.3)*8+far)-ck*4*z[4]-(inRav(s,-1)?12+n*3:0)}
// centre line
const CN=(S1-S0)/STEP+1,CX=new Float32Array(CN),CZ=new Float32Array(CN);
// the bends: from, to, degrees (+ right, - left). Straight over jumps, ravines, the two hollow trees and the finish.
// Any change here must keep the road 150 m or more from itself and every bend wider than 55 m (see CLAUDE.md, "Turns").
const BENDS=[[238,392,95],[428,598,-115],[668,790,80],[792,915,-65],[1178,1314,90],[1368,1500,-95],[1560,1745,-120],[1755,1877,85],[1888,2022,85],[2082,2200,-75],[2206,2299,-55]];
const bendAt=s=>BENDS.find(b=>s>b[0]&&s<b[1]);
const curv=s=>{const b=bendAt(s);if(!b)return 0;const t=(s-b[0])/(b[1]-b[0]);return b[2]*PI/180/((b[1]-b[0])*.75)*min(1,t*4,(1-t)*4)}; // how tight the road turns, 1/metres
const HN=S1-S0+2,HD=new Float32Array(HN);for(let i=1;i<HN;i++)HD[i]=HD[i-1]+curv(S0+i-.5);
const head=s=>{const f=clamp(s-S0,0,HN-1.001),i=floor(f);return mix(HD[i],HD[i+1],f-i)};
(()=>{let x=0,z=0;for(let i=0;i<CN;i++){CX[i]=x;CZ[i]=z;const h=head(S0+(i+.5)*STEP);x+=sin(h)*STEP;z-=cos(h)*STEP}})();
// room beside the road before the land would meet another part of the road (or fold inside a bend). Scenery further out is pulled in.
const RMS=8,RMN=Math.ceil((S1-S0)/RMS)+1,ROOM=[-1,1].map(q=>{const p=[];for(let i=0;i<RMN;i++){const j=min(CN-1,i*RMS/STEP),h=head(S0+i*RMS);p.push([CX[j],CZ[j],cos(h)*q,sin(h)*q])}
 const L=p.map(a=>{let m=600;for(const b of p){const x=b[0]-a[0],z=b[1]-a[1],n=x*a[2]+z*a[3];if(n>.02)m=min(m,(x*x+z*z)/(2*n))}return m*.95});const M=L.map((_,i)=>min(...L.slice(max(0,i-2),i+3)));return M.map((_,i)=>{const k=M.slice(max(0,i-2),i+3);return k.reduce((a,b)=>a+b)/k.length})});
const room=(s,u)=>{const A=ROOM[u>0?1:0],f=clamp((s-S0)/RMS,0,RMN-1.001),i=floor(f);return mix(A[i],A[i+1],f-i)};
function pull(s,u){const d=abs(u);if(d<23)return u;const L=room(s,u),a=L*.42;return d<=a?u:(u>0?1:-1)*(a+(L-a)*(1-Math.exp(-(d-a)/(L-a))))}
function pos(s,u,y,o=new T.Vector3()){u=pull(s,u);const f=clamp((s-S0)/STEP,0,CN-1.001),i=floor(f),t=f-i,h=head(s);return o.set(mix(CX[i],CX[i+1],t)+cos(h)*u,Y(s)+y,mix(CZ[i],CZ[i+1],t)+sin(h)*u)}
const surf=(s,u)=>abs(u)<=W(s)?ground(s,u):terr(s,u);
