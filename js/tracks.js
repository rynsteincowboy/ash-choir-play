/* ---------- v1.89: footprints ---------- */
/* On soft ground (the moor, the barrow, the cave, and any field in the rain) fighters leave footprints
   that slowly fade. Rain splashes rise where they run. */
const SOFT=C=>C.terr=='moor'||C.terr=='barrow'||C.terr=='cave'||C.terr=='tomb'||C.wx=='rain';
{const _s=step;step=function(dt){const r=_s(dt);const C=S.combat;if(!C||!SOFT(C))return r;C.fp=C.fp||[];
 for(const u of C.u){if(!u.mvg||u.dead||QUAD(u)&&u.k!='wolf')continue;const st=Math.floor((u.ph||0)/Math.PI);if(st!==u.fps){u.fps=st;const side=st%2?1:-1;
  C.fp.push({x:u.x+(u.face||1)*.05,y:u.y+.31+side*.05,f:u.face||1,t:1,w:QUAD(u)?.6:1});if(C.fp.length>90)C.fp.shift();
  if(C.wx=='rain'){C.pt=C.pt||[];for(let i=0;i<3;i++)C.pt.push({x:u.x,y:u.y+side*.04,z:.01,vx:(Math.random()-.5)*.6,vy:(Math.random()-.5)*.2,vz:.6+Math.random()*.5,r:.012+Math.random()*.01,c:'rgba(200,215,235,.7)',t:.35})}}}
 for(const f of C.fp)f.t-=dt*.035;C.fp=C.fp.filter(f=>f.t>0);return r}}
{let fr=null;const _sp=sprite;sprite=function(g,u,s,isSel,ts){const C=S.combat;if(fr!==ts&&C&&C.fp&&C.fp.length){fr=ts;g.save();
 for(const f of C.fp){g.globalAlpha=Math.min(1,f.t)*.42;g.fillStyle='#140f0a';g.beginPath();g.ellipse(f.x*s,f.y*s,s*.045*f.w,s*.018*f.w,0,0,7);g.fill();g.beginPath();g.ellipse((f.x+f.f*.055*f.w)*s,f.y*s,s*.02*f.w,s*.015*f.w,0,0,7);g.fill()}
 g.restore()}return _sp(g,u,s,isSel,ts)}}
