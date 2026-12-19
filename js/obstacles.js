/* obstacles: things on the battlefield that block movement and arrows */
const OBK={pillar:{r:.36,tall:1,n:'pillar'},tree:{r:.42,tall:1,n:'tree'},stone:{r:.32,tall:1,n:'standing stone'},
 grave:{r:.34,n:'grave'},barrel:{r:.28,n:'barrel'},crate:{r:.34,n:'crate'},rock:{r:.4,n:'rock'},sacks:{r:.36,n:'sacks'},cairn:{r:.36,n:'cairn'},pew:{r:.36,n:'pew'}};
const OBSET={field:['rock','tree','rock'],barrow:['stone','grave','stone','grave'],mill:['sacks','barrel','rock','crate'],moor:['rock','cairn','stone'],
 abbey:['pillar','pillar','pillar','pillar'],cave:['rock','stone','rock'],castle:['pillar','barrel','pillar','crate'],alley:['barrel','crate','barrel','crate']};
function placeOb(C,set){const r=rng((C.seed||1)*7+3),out=[];
 for(const k of set){for(let a=0;a<40;a++){const x=4.3+r()*5.4,y=1.8+r()*(H-3.1);
  if(out.some(o=>Math.hypot(o.x-x,o.y-y)<2.1))continue;if(C.u.some(u=>Math.hypot(u.x-x,u.y-y)<1.1))continue;out.push({k,x,y,r:OBK[k].r,tall:!!OBK[k].tall});break}}
 return out}
let OBNEXT=null;
{const _su=setup;setup=function(){_su();const C=S.combat;const set=OBNEXT||C.obSet||(C.tut?null:OBSET[C.terr]);OBNEXT=null;C.ob=set&&set.length?placeOb(C,set):[]}}
{const _f=fight;fight=function(foes,terr,then,o={}){OBNEXT=o.ob||null;return _f(foes,terr,then,o)}}
const OBS=()=>(S.combat&&S.combat.ob)||[];
/* walk around things instead of through them */
function steerOb(u,x,y){const dx=x-u.x,dy=y-u.y,d=Math.hypot(dx,dy);if(d<.05)return null;const ux=dx/d,uy=dy/d;let best=null,bt=1e9;
 for(const o of OBS()){const ox=o.x-u.x,oy=o.y-u.y,t=ox*ux+oy*uy;if(t<=0||t>d+o.r)continue;const px=ox-t*ux,py=oy-t*uy,R=o.r+.34;if(Math.hypot(px,py)<R&&t<bt){bt=t;best={o,px,py,R}}}
 if(!best)return null;const o=best.o;let side=(best.px*-uy+best.py*ux)>=0?-1:1;
 const wp=sd=>({x:o.x+sd*-uy*(best.R+.25),y:o.y+sd*ux*(best.R+.25)}),ok=p=>p.y>1&&p.y<H-.45&&p.x>.45&&p.x<W-.45;
 let p=wp(side);if(!ok(p)){side=-side;p=wp(side)}return p}
{const _mv=mv;mv=function(u,x,y,sp){const C=S.combat;if(!C||!OBS().length)return _mv(u,x,y,sp);const p=steerOb(u,x,y);if(p){_mv(u,p.x,p.y,sp);return false}return _mv(u,x,y,sp)}}
function pushOut(u){for(const o of OBS()){const dx=u.x-o.x,dy=u.y-o.y,d=Math.hypot(dx,dy)||.01,R=o.r+.26;if(d<R){u.x=o.x+dx/d*R;u.y=o.y+dy/d*R}}}
/* line of fire: what stands between a shooter and their target */
function segD(o,a,b){const vx=b.x-a.x,vy=b.y-a.y,L=vx*vx+vy*vy||1,t=Math.max(0,Math.min(1,((o.x-a.x)*vx+(o.y-a.y)*vy)/L));return [Math.hypot(a.x+vx*t-o.x,a.y+vy*t-o.y),t]}
function lineOb(a,b){let tall=null,low=null;for(const o of OBS()){const [d,t]=segD(o,a,b);if(Math.hypot(o.x-a.x,o.y-a.y)<o.r+.55)continue;
  if(o.tall&&d<o.r*.9){if(!tall)tall=o}else if(!o.tall&&d<o.r+.12&&t>.15){if(!low)low=o}}return {tall,low}}
{const _st=step;step=function(dt){const C=S.combat;if(!C||!OBS().length||C.over)return _st(dt);
 const sw=[];for(const u of C.u){if(u.dead||u.r<=2)continue;const T=u.tgt?C.u.find(v=>v.id==u.tgt&&!v.dead):null;if(T&&lineOb(u,T).tall){sw.push([u,u.r]);u.r=.9;u.obM=1}}
 try{_st(dt)}finally{for(const [u,r] of sw)u.r=r}
 for(const u of C.u)if(!u.dead)pushOut(u)}}
{const _h=hit;hit=function(u,T){const C=S.combat;if(!C||u.r<=2||!OBS().length)return _h(u,T);const L=lineOb(u,T);
 if(L.tall||L.low&&Math.random()<.25){const o=L.tall||L.low;u.at=.28;SND.fx(u.wk=='xbow'?'xbow':'bow');C.fx.push({k:'arrow',x:u.x,y:u.y-.3,x2:o.x,y2:o.y-.35,t:.25,m:.25});
  C.fx.push({k:'spark',x:o.x,y:o.y-.35,t:.3,m:.3,c:'#d8cfb8'});ft(T,L.tall?'blocked by the '+OBK[o.k].n:'saved by the '+OBK[o.k].n,'#cfc6b0');
  if(!C.obSaid&&T.side=='p'){C.obSaid=1;log(`The ${OBK[o.k].n} caught an arrow meant for ${T.n}.`)}return}
 return _h(u,T)}}
/* drawing */
function obShadow(g,x,y,rx,ry){g.fillStyle='rgba(0,0,0,.32)';g.beginPath();g.ellipse(x+rx*.25,y+ry*.2,rx,ry,0,0,7);g.fill()}
function lgr(g,x0,x1,cs){const gr=g.createLinearGradient(x0,0,x1,0);cs.forEach((c,i)=>gr.addColorStop(i/(cs.length-1),c));return gr}
const OBDRAW={
 pillar(g,x,y,s){obShadow(g,x,y,s*.5,s*.16);const w=s*.26,h=s*1.55;g.fillStyle=lgr(g,x-w,x+w,['#7d786c','#b5ae9e','#8f897b','#5a564d','#47443d']);g.fillRect(x-w,y-h,w*2,h);
  g.strokeStyle='rgba(40,36,30,.25)';g.lineWidth=1;for(let i=-2;i<=2;i++){g.beginPath();g.moveTo(x+i*w*.38,y-h+s*.1);g.lineTo(x+i*w*.38,y-s*.12);g.stroke()}
  g.fillStyle=lgr(g,x-w*1.35,x+w*1.35,['#86806f','#c2bba9','#7c766a','#4e4a42']);g.fillRect(x-w*1.35,y-h-s*.12,w*2.7,s*.16);g.fillRect(x-w*1.3,y-s*.16,w*2.6,s*.18);
  g.fillStyle='rgba(255,250,235,.18)';g.fillRect(x-w*1.35,y-h-s*.12,w*2.7,s*.03);g.strokeStyle='rgba(30,28,24,.45)';g.lineWidth=1.2;g.beginPath();g.moveTo(x+w*.2,y-h*.6);g.lineTo(x+w*.45,y-h*.5);g.lineTo(x+w*.3,y-h*.38);g.stroke()},
 tree(g,x,y,s){obShadow(g,x,y,s*.7,s*.2);g.fillStyle=lgr(g,x-s*.11,x+s*.11,['#6b4a2e','#4a3220','#2e1f14']);g.beginPath();g.moveTo(x-s*.13,y);g.lineTo(x-s*.08,y-s*.8);g.lineTo(x+s*.08,y-s*.8);g.lineTo(x+s*.14,y);g.fill();
  const L=[[-.32,-1.0,.42,'#24401f'],[.3,-1.02,.4,'#22391c'],[0,-1.3,.48,'#2d4f27'],[-.18,-1.55,.36,'#3a6030'],[.2,-1.5,.34,'#335a2c'],[0,-1.75,.28,'#4a7238']];
  for(const [dx,dy,r,c] of L){const gr=g.createRadialGradient(x+(dx-.12*r)*s,y+(dy-.15*r)*s,r*s*.1,x+dx*s,y+dy*s,r*s);gr.addColorStop(0,shade(c,.25));gr.addColorStop(1,shade(c,-.25));g.fillStyle=gr;g.beginPath();g.arc(x+dx*s,y+dy*s,r*s,0,7);g.fill()}},
 stone(g,x,y,s,o){obShadow(g,x,y,s*.4,s*.13);const c=o.c||['#8a8778','#5f5d52','#3f3e37'];g.fillStyle=lgr(g,x-s*.22,x+s*.24,c);g.beginPath();g.moveTo(x-s*.22,y);g.lineTo(x-s*.25,y-s*.7);g.quadraticCurveTo(x-s*.18,y-s*1.08,x+s*.04,y-s*1.1);g.quadraticCurveTo(x+s*.24,y-s*1.0,x+s*.22,y-s*.6);g.lineTo(x+s*.24,y);g.closePath();g.fill();
  g.fillStyle='rgba(110,140,70,.55)';g.beginPath();g.ellipse(x-s*.12,y-s*.18,s*.12,s*.07,.3,0,7);g.fill();g.beginPath();g.ellipse(x+s*.05,y-s*.85,s*.08,s*.04,-.2,0,7);g.fill();
  g.strokeStyle='rgba(20,20,16,.35)';g.lineWidth=1.2;g.beginPath();g.moveTo(x-s*.05,y-s*.5);g.lineTo(x+s*.1,y-s*.42);g.moveTo(x-s*.08,y-s*.35);g.lineTo(x+s*.08,y-s*.3);g.stroke()},
 grave(g,x,y,s){g.fillStyle='#2a261e';g.beginPath();g.ellipse(x,y+s*.02,s*.42,s*.17,0,0,7);g.fill();g.fillStyle='#3b3529';g.beginPath();g.ellipse(x,y-s*.02,s*.36,s*.12,0,0,7);g.fill();
  g.fillStyle=lgr(g,x-s*.17,x+s*.17,['#9a968a','#77746a','#4f4d46']);g.beginPath();g.moveTo(x-s*.17,y-s*.05);g.lineTo(x-s*.17,y-s*.42);g.arc(x,y-s*.42,s*.17,Math.PI,0);g.lineTo(x+s*.17,y-s*.05);g.closePath();g.fill();
  g.strokeStyle='rgba(30,28,24,.55)';g.lineWidth=1.5;g.beginPath();g.moveTo(x,y-s*.5);g.lineTo(x,y-s*.24);g.moveTo(x-s*.07,y-s*.42);g.lineTo(x+s*.07,y-s*.42);g.stroke()},
 barrel(g,x,y,s){obShadow(g,x,y,s*.34,s*.11);const w=s*.24,h=s*.6;g.fillStyle=lgr(g,x-w,x+w,['#5a3a20','#9a6a3c','#7a522e','#3e2816']);g.beginPath();g.moveTo(x-w*.9,y);g.quadraticCurveTo(x-w*1.12,y-h/2,x-w*.9,y-h);g.lineTo(x+w*.9,y-h);g.quadraticCurveTo(x+w*1.12,y-h/2,x+w*.9,y);g.closePath();g.fill();
  g.strokeStyle='#2a2a2a';g.lineWidth=Math.max(1.5,s*.035);for(const f of [.18,.82]){g.beginPath();g.moveTo(x-w*1.04,y-h*f);g.lineTo(x+w*1.04,y-h*f);g.stroke()}
  g.fillStyle='#8a5e36';g.beginPath();g.ellipse(x,y-h,w*.9,s*.07,0,0,7);g.fill();g.strokeStyle='#3e2816';g.lineWidth=1;g.stroke()},
 crate(g,x,y,s){obShadow(g,x,y,s*.42,s*.13);const w=s*.3,h=s*.5,d=s*.14;g.fillStyle='#8a6a40';g.beginPath();g.moveTo(x-w,y-h);g.lineTo(x-w+d,y-h-d);g.lineTo(x+w+d,y-h-d);g.lineTo(x+w,y-h);g.fill();
  g.fillStyle='#5a4226';g.beginPath();g.moveTo(x+w,y);g.lineTo(x+w+d,y-d);g.lineTo(x+w+d,y-h-d);g.lineTo(x+w,y-h);g.fill();
  g.fillStyle=lgr(g,x-w,x+w,['#a07a48','#7c5c34']);g.fillRect(x-w,y-h,w*2,h);g.strokeStyle='rgba(40,28,14,.7)';g.lineWidth=1.3;g.strokeRect(x-w,y-h,w*2,h);g.beginPath();g.moveTo(x-w,y-h);g.lineTo(x+w,y);g.moveTo(x-w,y-h/2);g.lineTo(x+w,y-h/2);g.stroke()},
 rock(g,x,y,s,o){obShadow(g,x,y,s*.5,s*.15);const c=o.c||['#8b897c','#6b695e','#45443c'];const gr=g.createRadialGradient(x-s*.15,y-s*.35,s*.05,x,y-s*.15,s*.5);gr.addColorStop(0,c[0]);gr.addColorStop(.6,c[1]);gr.addColorStop(1,c[2]);g.fillStyle=gr;
  g.beginPath();g.moveTo(x-s*.45,y);g.quadraticCurveTo(x-s*.5,y-s*.32,x-s*.2,y-s*.45);g.quadraticCurveTo(x+s*.15,y-s*.58,x+s*.38,y-s*.3);g.quadraticCurveTo(x+s*.5,y-s*.1,x+s*.4,y);g.closePath();g.fill();
  g.fillStyle='rgba(255,250,230,.12)';g.beginPath();g.ellipse(x-s*.12,y-s*.38,s*.14,s*.06,-.3,0,7);g.fill()},
 sacks(g,x,y,s){obShadow(g,x,y,s*.45,s*.14);for(const [dx,dy,r] of [[-.17,0,.22],[.17,0,.22],[0,-.26,.2]]){const cx=x+dx*s,cy=y+dy*s-r*s*.8,gr=g.createRadialGradient(cx-r*s*.3,cy-r*s*.3,1,cx,cy,r*s*1.1);gr.addColorStop(0,'#d8c79c');gr.addColorStop(1,'#8f7d55');g.fillStyle=gr;g.beginPath();g.ellipse(cx,cy,r*s,r*s*.85,0,0,7);g.fill();g.fillStyle='#6f5f3e';g.fillRect(cx-s*.03,cy-r*s*.95,s*.06,s*.06)}},
 cairn(g,x,y,s){obShadow(g,x,y,s*.45,s*.14);for(const [dx,dy,rx,ry,c] of [[-.18,-.08,.2,.12,'#6d6a5e'],[.18,-.08,.2,.12,'#5f5c52'],[0,-.1,.22,.13,'#7a776a'],[-.08,-.3,.18,.11,'#6a675b'],[.1,-.32,.16,.1,'#827f71'],[0,-.5,.14,.09,'#77746a'],[.02,-.66,.1,.07,'#8a877a']]){g.fillStyle=c;g.beginPath();g.ellipse(x+dx*s,y+dy*s,rx*s,ry*s,0,0,7);g.fill();g.fillStyle='rgba(255,250,230,.1)';g.beginPath();g.ellipse(x+dx*s-rx*s*.3,y+dy*s-ry*s*.4,rx*s*.4,ry*s*.3,0,0,7);g.fill()}},
 pew(g,x,y,s){obShadow(g,x,y,s*.55,s*.12);g.fillStyle='#4a321e';g.fillRect(x-s*.5,y-s*.55,s,s*.12);g.fillStyle='#6a4a2c';g.fillRect(x-s*.5,y-s*.3,s,s*.1);g.fillStyle='#3a2616';g.fillRect(x-s*.48,y-s*.55,s*.08,s*.55);g.fillRect(x+s*.4,y-s*.55,s*.08,s*.55)}};
function drawOb(g,o,s,ts){const f=OBDRAW[o.k];if(!f)return;const C=S.combat,hd=(o.tall?1.7:.75);const behind=C&&C.u.some(u=>!u.dead&&u.y<o.y&&u.y>o.y-hd&&Math.abs(u.x-o.x)<.55);if(behind)g.globalAlpha=.45;f(g,o.x*s,o.y*s+s*.3,s,o,ts);g.globalAlpha=1}
{const _sp=sprite;sprite=function(g,u,s,isSel,ts){const C=S.combat;if(C&&C._obq)while(C._obq.length&&C._obq[0].y<=u.y)drawOb(g,C._obq.shift(),s,ts);return _sp(g,u,s,isSel,ts)}}
{const _hb=hbar;hbar=function(g,u,s){const C=S.combat;if(C&&C._obq&&C._obq.length){for(const o of C._obq)drawOb(g,o,s);C._obq=[]}return _hb(g,u,s)}}
{const _d=draw;draw=function(ts){const C=S.combat;if(C)C._obq=[...(C.ob||[])].sort((a,b)=>a.y-b.y);_d(ts);if(C)C._obq=null}}
/* first-time explanation, shown before the battle starts */
function obHelp(C){const ks=[...new Set(C.ob.map(o=>o.k))],tall=ks.filter(k=>OBK[k].tall).map(k=>OBK[k].n+'s'),low=ks.filter(k=>!OBK[k].tall).map(k=>OBK[k].n+'s');
 return `<div class="rhelp"><h3>\u{1FAA8} Things in the way</h3><p>This battlefield has <b>obstacles</b>${ks.length?` (${ks.map(k=>OBK[k].n+'s').join(', ')})`:''}. Nobody can walk through them, so fighters go around.</p>
 <p>${tall.length?`<b>Arrows can\u2019t pass ${tall.join(' or ')}.</b> Tap the ground behind one to hide a companion from archers. `:''}${low.length?`Low things like ${low.join(' and ')} make arrows <b>miss more often</b>.`:''}</p></div>`}
{const _b=bar;bar=function(){_b();const C=S.combat,el=$('cbar');if(!C||C.over||C.begun||!el||!(C.ob||[]).length||S.flags.obTut||C.tut)return;const b=el.querySelector('[data-a=cpause]');const row=b&&b.closest('.row');if(row)row.insertAdjacentHTML('beforebegin',obHelp(C))}}
{const _cp=A.cpause;A.cpause=v=>{const C=S.combat;if(C&&(C.ob||[]).length&&!C.tut&&C.paused&&!C.begun)S.flags.obTut=1;_cp(v)}}
{const _mh=A.menuhelp;A.menuhelp=()=>{_mh();const h=$('menuhelp');if(!h.hidden)h.innerHTML+=`<p><b>Obstacles:</b> pillars, trees and standing stones block walking and arrows; hide behind them from archers. Graves, barrels, crates and rocks block walking and make arrows miss more often.</p>`}}
{const _aa=A.allatk;A.allatk=v=>{const C=S.combat;if(C&&(C.ob||[]).length&&!C.tut)S.flags.obTut=1;_aa(v)}}
