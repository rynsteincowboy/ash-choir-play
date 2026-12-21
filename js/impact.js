/* ---------- v1.84: impact ---------- */
/* Blood and bone chips fly away from the blow, not every which way; the drops that land leave small marks
   on the ground for the rest of the fight. A fighter who falls hits the ground with a puff of dust. */
const BLOODC=new Set(['#7a1e14','#5a1a12','#8a1e14']);
{const _h=hit;hit=function(u,T){const C=S.combat,n0=C&&C.pt?C.pt.length:0;const r=_h.apply(this,arguments);
 if(C&&C.pt&&T&&C.pt.length>n0){const dx=T.x-u.x,dy=T.y-u.y,d=Math.hypot(dx,dy)||1,ux=dx/d,uy=dy/d;
  for(let i=n0;i<C.pt.length;i++){const q=C.pt[i];if(q.m===1.1){const v=.9+Math.random()*1.6;q.vx=ux*v+(Math.random()-.5)*.6;q.vy=uy*v*.6+(Math.random()-.5)*.4}}}
 return r}}
{const _s=step;step=function(dt){const r=_s(dt);const C=S.combat;if(!C)return r;
 if(C.pt)for(const q of C.pt)if(!q.ld&&q.z===0&&BLOODC.has(q.c)){q.ld=1;C.gdec=C.gdec||[];if(C.gdec.length<110)C.gdec.push({x:q.x,y:q.y+.33,r:q.r*(.7+Math.random()*.6),a:Math.random()*3,c:q.c})}
 for(const u of C.u)if(u.dead&&!u.thud&&(u.df||0)>.82&&!QUAD(u)){u.thud=1;C.pt=C.pt||[];for(let i=0;i<9;i++){const a=Math.random()*6.28;C.pt.push({x:u.x+Math.cos(a)*.15,y:u.y+.02,z:.02,vx:Math.cos(a)*(.5+Math.random()*.5),vy:Math.sin(a)*.25,vz:.3+Math.random()*.4,r:.04+Math.random()*.035,c:(typeof DUSTC!='undefined'&&DUSTC[C.terr])||'rgba(160,150,130,.5)',t:.6})}C.sh=Math.min(.4,(C.sh||0)+.06)}
 return r}}
{let fr=null;const _sp=sprite;sprite=function(g,u,s,isSel,ts){const C=S.combat;if(fr!==ts&&C&&C.gdec&&C.gdec.length){fr=ts;g.save();g.globalAlpha=.7;for(const d of C.gdec){g.fillStyle=d.c;g.beginPath();g.ellipse(d.x*s,d.y*s,d.r*s*1.3,d.r*s*.55,d.a*.2,0,7);g.fill()}g.restore()}return _sp(g,u,s,isSel,ts)}}
