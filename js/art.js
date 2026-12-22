/* ---------- v1.43 art pass: outlines, death puffs, foreground and light, drifting ash ---------- */

/* a soft dark halo behind every fighter so it stands out from the ground (cheaper than a blurred outline) */
{const _sp=sprite;sprite=function(g,u,s,isSel,ts){if(!u.dead&&!window.G3NOBODY){const z=s*(u.sc||1)*(s<32?1.85:s<45?1.6:1.38),x=u.x*s,y=u.y*s-z*.02,rg=g.createRadialGradient(x,y,z*.05,x,y,z*.42);rg.addColorStop(0,'rgba(0,0,0,.32)');rg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=rg;g.beginPath();g.ellipse(x,y,z*.34,z*.46,0,0,7);g.fill()}_sp(g,u,s,isSel,ts)}}

/* a puff of ash or dust when a fighter falls */
{const _d=dmg;dmg=function(T,n,col){const was=T.hp>0;_d(T,n,col);if(was&&T.hp<=0&&S.combat){const und=T.und||T.k=='bones'||T.k=='drowned'||T.k=='hanger';burst(T,und?22:12,und?'#cfc8b6':'#3a2e28',und?2.6:1.6);if(und)burst(T,10,'#8f897c',3.2)}}}

/* foreground silhouettes, light shafts and a colour grade, painted once per battlefield */
const GRADE={field:['rgba(255,230,170,.10)','rgba(20,40,20,.18)'],barrow:['rgba(150,230,210,.10)','rgba(0,10,20,.28)'],mill:['rgba(170,210,230,.10)','rgba(0,10,25,.28)'],moor:['rgba(255,170,110,.12)','rgba(25,10,20,.25)'],abbey:['rgba(255,210,140,.12)','rgba(15,8,5,.3)'],castle:['rgba(255,200,130,.10)','rgba(10,8,5,.25)'],alley:['rgba(255,200,120,.08)','rgba(5,10,15,.3)'],cave:['rgba(255,180,100,.08)','rgba(0,5,10,.32)'],snow:['rgba(220,235,255,.12)','rgba(20,25,35,.2)']};
const SHAFT={barrow:[[.18,'rgba(170,240,220,.07)'],[.72,'rgba(170,240,220,.05)']],mill:[[.45,'rgba(255,230,170,.08)']],abbey:[[.3,'rgba(255,220,160,.08)'],[.62,'rgba(255,220,160,.06)']],castle:[[.5,'rgba(255,210,150,.06)']],cave:[[.6,'rgba(255,200,140,.05)']],field:[[.8,'rgba(255,240,190,.05)']]};
const FGC={field:'#0e1a0d',barrow:'#0b1210',mill:'#081416',moor:'#140d10',abbey:'#120c08',castle:'#0e0b08',alley:'#0a0d10',cave:'#080a0c',snow:'#1a2026'};
let fgKey='',fgC=null;
function fgDraw(C,w,h,dpr){const key=C.terr+'|'+w+'|'+dpr;if(key==fgKey&&fgC)return fgC;
 const c=document.createElement('canvas');c.width=Math.round(w*dpr);c.height=Math.round(h*dpr);const g=c.getContext('2d');g.setTransform(dpr,0,0,dpr,0,0);
 const s=w/W,r=rng(7),gr=GRADE[C.terr]||GRADE.field,fc=FGC[C.terr]||'#0b1210';
 /* colour grade: light from above, shade below */
 let lg=g.createLinearGradient(0,0,0,h);lg.addColorStop(0,gr[0]);lg.addColorStop(.45,'rgba(0,0,0,0)');lg.addColorStop(1,gr[1]);g.fillStyle=lg;g.fillRect(0,0,w,h);
 /* light shafts */
 for(const [x,col] of SHAFT[C.terr]||[]){const x0=x*w,sg=g.createLinearGradient(x0,0,x0-w*.12,h);sg.addColorStop(0,col);sg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=sg;g.beginPath();g.moveTo(x0-s*.5,0);g.lineTo(x0+s*.9,0);g.lineTo(x0-w*.12+s*2.2,h);g.lineTo(x0-w*.12-s*1.2,h);g.closePath();g.fill()}
 /* foreground: dark tufts and stones along the bottom edge, soft dark corners */
 g.fillStyle=fc;for(let i=0;i<Math.round(w/9);i++){const x=r()*w,ht=s*(.18+r()*.35);if(C.terr=='alley'||C.terr=='castle'||C.terr=='abbey'||C.terr=='walls'||C.terr=='tomb'){g.globalAlpha=.8;g.beginPath();g.ellipse(x,h+s*.05,s*(.2+r()*.3),ht*.6,0,0,7);g.fill()}else{g.globalAlpha=.85;g.beginPath();g.moveTo(x-s*.12,h);g.quadraticCurveTo(x-s*.05,h-ht*.6,x+(r()-.5)*s*.2,h-ht);g.quadraticCurveTo(x+s*.02,h-ht*.5,x+s*.12,h);g.fill()}}
 g.globalAlpha=1;for(const [cx,cy] of [[0,h],[w,h],[0,0],[w,0]]){const rg=g.createRadialGradient(cx,cy,0,cx,cy,s*2.6);rg.addColorStop(0,'rgba(0,0,0,.55)');rg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=rg;g.fillRect(cx-s*2.6,cy-s*2.6,s*5.2,s*5.2)}
 fgKey=key;fgC=c;return c}

/* ash flakes drifting down (embers rising on the moor and in the abbey) */
function drift(g,C,w,h,s,ts){const t=ts/1000,ember=C.terr=='moor'||C.terr=='abbey'||C.terr=='cave';
 for(let i=0;i<14;i++){const sp=.3+(i*29%10)/14,x=((i*131.7+Math.sin(t*.6+i)*s*.6+t*s*.25*(i%2?1:-.4))%w+w)%w,y=ember?((h-((i*71.3+t*s*sp*.9)%(h+20)))+h)%h:((i*61.9+t*s*sp*.6)%(h+20))-10;
  g.save();g.translate(x,y);g.rotate(t*(.5+i%3*.3)+i);g.globalAlpha=ember?.55+.35*Math.sin(t*5+i):.35;g.fillStyle=ember?(i%2?'#ffb347':'#ff7a3a'):(i%3?'#bdb6a6':'#8f897c');
  if(ember){g.beginPath();g.arc(0,0,1.1+(i%3)*.5,0,7);g.fill()}else{g.beginPath();g.ellipse(0,0,1.8+(i%3)*.8,.9+(i%2)*.4,0,0,7);g.fill()}g.restore()}g.globalAlpha=1}

/* paint the foreground and drift between the fighters and their health bars */
let artFrame=-1,artTS=0;
{const _dr=draw;draw=function(ts){artTS=ts;artFrame++;_dr(ts)}}
{let done=-1;const _hb=hbar;hbar=function(g,u,s){if(done!==artFrame){done=artFrame;const C=S.combat,cv=$('cv');if(C&&cv){const dpr=devicePixelRatio||1,w=cv.getBoundingClientRect().width||cv.clientWidth,h=w*H/W;g.save();g.setTransform(1,0,0,1,0,0);g.drawImage(fgDraw(C,w,h,dpr),0,0);g.restore();drift(g,C,w,h,s,artTS)}}_hb(g,u,s)}}

/* smooth motion: fighters are drawn at an eased position that glides toward where the game puts them */
let lastDrawTS=0;
{const _dr=draw;draw=function(ts){const C=S.combat;if(!C){_dr(ts);return}const dt=Math.min(.1,Math.max(0,(ts-lastDrawTS)/1000||0));lastDrawTS=ts;const k=1-Math.exp(-dt*16);
 const keep=[];for(const u of C.u){if(u.rx==null||Math.abs(u.rx-u.x)>3||Math.abs(u.ry-u.y)>3){u.rx=u.x;u.ry=u.y}else{u.rx+=(u.x-u.rx)*k;u.ry+=(u.y-u.ry)*k}keep.push([u,u.x,u.y]);u.x=u.rx;u.y=u.ry}
 try{_dr(ts)}finally{for(const [u,x,y] of keep){u.x=x;u.y=y}}}}
