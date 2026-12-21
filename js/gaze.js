/* ---------- v1.79: fighters look at their foe ---------- */
/* Each fighter's head turns up or down toward the nearest enemy and their eyes follow; a blow snaps the head back. */
{const foeOf=u=>{const C=S.combat;if(!C||u.dead||u.rout)return null;return near(u,u.side=='e'?'p':'e')};
 const _fa=face;face=function(g,u,P,lx,mood){const C=S.combat;let a=0,gy=0;
  if(C&&!u.dead&&C.u.includes(u)){const T=foeOf(u);if(T){const dx=Math.abs(T.x-u.x),dy=T.y-u.y;a=Math.max(-.24,Math.min(.24,Math.atan2(dy*.8,dx+.6)*.55));gy=Math.max(-1,Math.min(1,dy/(dx+1)))}
   if(u.hu>0)a-=u.hu*1.6;if(C.over)a=C.over=='win'?(u.side=='e'?.2:-.15):(u.side=='e'?-.15:.22)}
  u.gz=(u.gz||0)+(a-(u.gz||0))*.18;u.gzy=(u.gzy||0)+(gy-(u.gzy||0))*.2;
  if(Math.abs(u.gz)<.004)return _fa(g,u,P,lx,mood);
  g.save();g.translate(.01,-.2);g.rotate(u.gz);g.translate(-.01,.2);const r=_fa(g,u,P,lx,mood);g.restore();return r}}
/* the whole body moves with a blow: lean back to wind up, lunge into the strike, rock back when hit */
{const _hm=human;human=function(g,u,sw,p,P){if(u.dead)return _hm(g,u,sw,p,P);
 const bow=u.wk=='bow'||u.wk=='xbow'||u.wk=='warbow';let a=0;
 if(p>0&&!bow)a=p<.4?-.13*Math.sin(p/.4*Math.PI/2):-.13+.32*Math.sin(Math.min(1,(p-.4)/.35)*Math.PI/2)*(1-Math.max(0,(p-.75)/.25)*.7);
 if(u.hu>0)a-=u.hu*1.1;
 u.ln=(u.ln||0)+(a-(u.ln||0))*.35;if(Math.abs(u.ln)<.003)return _hm(g,u,sw,p,P);
 g.save();g.translate(0,.3);g.rotate(u.ln);g.translate(0,-.3);const r=_hm(g,u,sw,p,P);g.restore();return r}}
