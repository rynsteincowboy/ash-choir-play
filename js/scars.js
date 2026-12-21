/* ---------- v1.81: faces show the fight ---------- */
/* Hurt fighters get a cut on the cheek that bleeds a little, then a bruised eye; the dying go pale.
   Sweat shines on brows late in a long fight. */
{const _fa=face;face=function(g,u,P,lx,mood){const r=_fa(g,u,P,lx,mood);if(!u.max||u.und)return r;const C=S.combat;if(!C)return r;
 const wr=1-Math.max(0,u.hp)/u.max,sd=hashS(u.id||u.n||'x')%3;
 if(wr>.35&&!u.dead){const cx=.04+sd*.008,cy=-.262;LN(g,.007,'rgba(130,20,14,.9)',[cx-.012,cy-.012,cx+.014,cy+.006]);
  const dl=Math.min(.035,(wr-.35)*.08);if(dl>.004){LN(g,.005,'rgba(140,22,16,.75)',[cx+.004,cy,cx+.006,cy+dl]);CIR(g,cx+.006,cy+dl,.004,'rgba(140,22,16,.8)')}}
 if(wr>.6){g.fillStyle=`rgba(80,40,90,${Math.min(.45,(wr-.6)*1.2).toFixed(3)})`;g.beginPath();g.ellipse(.064,-.283,.022,.012,0,0,7);g.fill()}
 if(wr>.8&&!u.dead){g.fillStyle='rgba(220,230,225,.18)';g.beginPath();g.ellipse(.018,-.282,.08,.09,0,0,7);g.fill()}
 if((C.tm||0)>25&&!u.dead){const a=Math.min(.7,((C.tm||0)-25)/30);for(let i=0;i<2;i++){const ph=((performance.now()/1000+i*.8+sd)%1.6)/1.6;CIR(g,.045+i*.03,-.325+ph*.05,.006,`rgba(235,245,255,${(a*(1-ph)).toFixed(3)})`)}}
 return r}}
{const _s=step;step=function(dt){const C=S.combat;if(C&&!C.over&&!C.paused)C.tm=(C.tm||0)+dt;return _s(dt)}}
/* standing fighters are never quite still: weight shifts from foot to foot and the weapon hand drifts */
{const _ar=armRot;armRot=function(u,p){const r=_ar(u,p);if(p>0||u.dead||u.mvg||u.wk=='bow'||u.wk=='warbow'||u.wk=='xbow')return r;const t=performance.now()/1000,h=(hashS(u.id||'a')%100)/16;return r+Math.sin(t*.9+h)*.07+Math.sin(t*2.3+h*2)*.025}}
{const _hm=human;human=function(g,u,sw,p,P){if(u.dead||u.mvg||p>0||!S.combat)return _hm(g,u,sw,p,P);const t=performance.now()/1000,h=(hashS(u.id||'a')%100)/16,a=Math.sin(t*.55+h)*.022;
 g.save();g.translate(0,.3);g.rotate(a);g.translate(0,-.3);const r=_hm(g,u,sw,p,P);g.restore();return r}}
