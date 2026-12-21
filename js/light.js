/* ---------- v1.73: light and depth: each place lights its fighters, far ones look far, feet raise dust ---------- */
/* [highlight rgb, shadow rgb, strength, ambient tint rgba] for each battlefield */
const AMB={field:['255,244,220','10,8,6',1,null],castle:['255,190,120','20,10,6',1.15,'rgba(255,150,60,.08)'],alley:['190,205,235','5,8,18',1.1,'rgba(40,60,120,.12)'],
 barrow:['160,240,220','4,14,14',1.2,'rgba(40,160,140,.12)'],mill:['205,225,230','8,14,18',1,'rgba(60,110,130,.08)'],moor:['235,228,215','14,12,10',.9,'rgba(160,150,140,.08)'],
 abbey:['255,170,110','18,6,4',1.25,'rgba(200,60,30,.1)'],cave:['170,200,220','4,8,12',1.2,'rgba(30,60,90,.14)']};
const ambOf=()=>AMB[(S.combat&&S.combat.terr)||'field']||AMB.field;
lightOver=function(g,lx,y0,y1,x0,x1,str){const A=ambOf(),k=str*A[2];const gr=g.createLinearGradient(lx<0?x0:x1,y0,lx<0?x1:x0,y1);gr.addColorStop(0,`rgba(${A[0]},${.24*k})`);gr.addColorStop(.45,`rgba(${A[0]},0)`);gr.addColorStop(.6,`rgba(${A[1]},0)`);gr.addColorStop(1,`rgba(${A[1]},${.44*k})`);return gr};
/* depth: fighters near the top of the field are a little farther away: a touch smaller, hazier and dimmer */
const depthOf=u=>.9+.16*Math.max(0,Math.min(1,u.y/H));
const OFF={};
function tintDraw(g,u,s,isSel,ts,orig,tint){const z=s*(u.sc||1)*(s<32?1.85:s<45?1.6:1.38),dpr=devicePixelRatio||1,bw=z*1.9,bh=z*1.5,ox=u.x*s-bw/2,oy=u.y*s-z*1.02;
 let c=OFF[u.id];if(!c)c=OFF[u.id]=document.createElement('canvas');const W2=Math.ceil(bw*dpr),H2=Math.ceil(bh*dpr);if(c.width!=W2||c.height!=H2){c.width=W2;c.height=H2}
 const g2=c.getContext('2d');g2.setTransform(1,0,0,1,0,0);g2.clearRect(0,0,W2,H2);g2.setTransform(dpr,0,0,dpr,-ox*dpr,-oy*dpr);orig(g2,u,s,isSel,ts);
 g2.setTransform(1,0,0,1,0,0);g2.globalCompositeOperation='source-atop';for(const t of tint){g2.fillStyle=t;g2.fillRect(0,0,W2,H2)}g2.globalCompositeOperation='source-over';g.drawImage(c,ox,oy,bw,bh)}
{const _sp=sprite;sprite=function(g,u,s,isSel,ts){if(u.fled&&u.x<0)return;const sc=u.sc,dk=depthOf(u);u.sc=(sc||1)*dk;
 const A=ambOf(),far=1-Math.max(0,Math.min(1,u.y/H)),tint=[];if(!u.dead){if(A[3])tint.push(A[3]);if(far>.45)tint.push(`rgba(150,170,165,${((far-.45)*.2).toFixed(3)})`)}
 try{if(tint.length)tintDraw(g,u,s,isSel,ts,_sp,tint);else _sp(g,u,s,isSel,ts)}finally{u.sc=sc}}}
{const _hb=hbar;hbar=function(g,u,s){const sc=u.sc;u.sc=(sc||1)*depthOf(u);const r=_hb(g,u,s);u.sc=sc;return r}}
/* dust from running feet (not in water or on stone floors) */
const DUSTC={field:'rgba(150,140,100,.55)',moor:'rgba(150,140,120,.55)',alley:'rgba(120,115,105,.5)',castle:'rgba(170,160,140,.45)',abbey:'rgba(120,110,100,.45)'};
{const _st=step;step=function(dt){const r=_st(dt);const C=S.combat;if(!C||!DUSTC[C.terr])return r;C.pt=C.pt||[];
 for(const u of C.u)if(u.mvg&&!u.dead&&!u.boss){u.dust=(u.dust||0)-dt;if(u.dust<=0){u.dust=.16+Math.random()*.1;C.pt.push({x:u.x-(u.face||1)*.12,y:u.y+.02,z:.02,vx:-(u.face||1)*(.2+Math.random()*.3),vy:(Math.random()-.5)*.2,vz:.5+Math.random()*.4,r:.035+Math.random()*.03,c:DUSTC[C.terr],t:.45})}}
 return r}}
