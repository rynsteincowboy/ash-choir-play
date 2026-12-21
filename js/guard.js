/* ---------- v1.94: on guard ---------- */
/* A fighter with a foe close by holds their weapon up in a guard instead of letting it hang, and eases
   back down when the danger passes. */
{const _ar=armRot;armRot=function(u,p){const r=_ar(u,p);const C=S.combat;if(!C||p>0||u.dead||u.rout||u.k!='man'||u.wk=='bow'||u.wk=='xbow'||u.wk=='warbow'||!u.wk)return r;
 const now=performance.now();if(!u._gt||now-u._gt>120){u._gt=now;const T=near(u,u.side=='e'?'p':'e');u._gw=T&&dist(u,T)<2.4&&!C.over?1:0}
 u._gg=(u._gg||0)+((u._gw||0)-(u._gg||0))*.08;return r-.55*u._gg}}
