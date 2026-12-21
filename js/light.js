/* ---------- v1.73: light and depth: each place lights its fighters, far ones look far, feet raise dust ---------- */
/* [highlight rgb, shadow rgb, strength, ambient tint rgba] for each battlefield */
const AMB={field:['255,244,220','10,8,6',1,null],castle:['255,190,120','20,10,6',1.15,'rgba(255,150,60,.08)'],alley:['190,205,235','5,8,18',1.1,'rgba(40,60,120,.12)'],
 barrow:['160,240,220','4,14,14',1.2,'rgba(40,160,140,.12)'],mill:['205,225,230','8,14,18',1,'rgba(60,110,130,.08)'],moor:['235,228,215','14,12,10',.9,'rgba(160,150,140,.08)'],
 abbey:['255,170,110','18,6,4',1.25,'rgba(200,60,30,.1)'],cave:['170,200,220','4,8,12',1.2,'rgba(30,60,90,.14)']};
const ambOf=()=>AMB[(S.combat&&S.combat.terr)||'field']||AMB.field;
lightOver=function(g,lx,y0,y1,x0,x1,str){const A=ambOf(),k=str*A[2];const gr=g.createLinearGradient(lx<0?x0:x1,y0,lx<0?x1:x0,y1);gr.addColorStop(0,`rgba(${A[0]},${.24*k})`);gr.addColorStop(.45,`rgba(${A[0]},0)`);gr.addColorStop(.6,`rgba(${A[1]},0)`);gr.addColorStop(1,`rgba(${A[1]},${.44*k})`);return gr};
/* depth: fighters near the top of the field are a little farther away: a touch smaller, hazier and dimmer */
const depthOf=u=>.9+.16*Math.max(0,Math.min(1,u.y/H));
/* the place's light and the distance haze are mixed into each colour as it is drawn (cached), not painted over the figure */
const TCACHE=new Map();
function tintHex(c,t,k){if(typeof c!='string'||c[0]!='#'||c.length!=7||!k)return c;const key=c+t+k;let r=TCACHE.get(key);if(r)return r;r=mixc(c,t,k);if(TCACHE.size>4000)TCACHE.clear();TCACHE.set(key,r);return r}
const TINTRGB={castle:['#ff9a40',.12],alley:['#3a5aa0',.16],barrow:['#30b098',.16],mill:['#3c7890',.1],moor:['#a09a90',.1],abbey:['#d04020',.13],cave:['#204a70',.18]};
let TNOW=null;
['human','cultist','bones','wolf','golem','hanger'].forEach(n=>{const f=window[n];if(typeof f!='function')return;window[n]=function(...a){if(!TNOW)return f.apply(this,a);const i=a.findIndex((x,j)=>j>1&&typeof x=='function');if(i<0)return f.apply(this,a);const P=a[i],T=TNOW;a[i]=c=>{let v=P(c);if(T.c)v=tintHex(v,T.c,T.k);if(T.h)v=tintHex(v,'#9aaaa6',T.h);return v};return f.apply(this,a)}});
{const _sp=sprite;sprite=function(g,u,s,isSel,ts){if(u.fled&&u.x<0)return;const sc=u.sc,dk=depthOf(u);u.sc=(sc||1)*dk;
 const T=TINTRGB[(S.combat&&S.combat.terr)||'field'],far=1-Math.max(0,Math.min(1,u.y/H));TNOW=u.dead?null:{c:T&&T[0],k:T?T[1]:0,h:far>.45?Math.round((far-.45)*.36*50)/50:0};if(TNOW&&!TNOW.c&&!TNOW.h)TNOW=null;
 try{return _sp(g,u,s,isSel,ts)}finally{u.sc=sc;TNOW=null}}}
{const _hb=hbar;hbar=function(g,u,s){const sc=u.sc;u.sc=(sc||1)*depthOf(u);const r=_hb(g,u,s);u.sc=sc;return r}}
/* dust from running feet (not in water or on stone floors) */
const DUSTC={field:'rgba(150,140,100,.55)',moor:'rgba(150,140,120,.55)',alley:'rgba(120,115,105,.5)',castle:'rgba(170,160,140,.45)',abbey:'rgba(120,110,100,.45)'};
{const _st=step;step=function(dt){const r=_st(dt);const C=S.combat;if(!C||!DUSTC[C.terr])return r;C.pt=C.pt||[];
 for(const u of C.u)if(u.mvg&&!u.dead&&!u.boss){u.dust=(u.dust||0)-dt;if(u.dust<=0){u.dust=.16+Math.random()*.1;C.pt.push({x:u.x-(u.face||1)*.12,y:u.y+.02,z:.02,vx:-(u.face||1)*(.2+Math.random()*.3),vy:(Math.random()-.5)*.2,vz:.5+Math.random()*.4,r:.035+Math.random()*.03,c:DUSTC[C.terr],t:.45})}}
 return r}}
