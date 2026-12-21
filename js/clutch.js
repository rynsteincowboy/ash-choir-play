/* ---------- v1.98: clutching a wound ---------- */
/* A badly hurt fighter who is not swinging holds their free hand to their side. */
window.CLUTCH=(u,p)=>!u.dead&&u.max&&u.hp<u.max*.3&&!(p>0)&&!u.mvg&&!(S.combat&&S.combat.over);
{const _hm=human;human=function(g,u,sw,p,P){const r=_hm(g,u,sw,p,P);if(!CLUTCH(u,p)||u.wk=='bow'||u.wk=='warbow'||u.wk=='xbow'||(window.TWOH&&TWOH(u)))return r;
 const b=buildOf(u),x=.035*b,y=.0;g.fillStyle='rgba(120,20,14,.55)';g.beginPath();g.ellipse(x+.012,y+.03,.02,.03,0,0,7);g.fill();
 const sk=P(shade(skinOf(u),-.08));g.fillStyle=sk;g.beginPath();g.ellipse(x,y,.03,.024,-.3,0,7);g.fill();for(let i=0;i<3;i++)LN(g,.009,sk,[x+.012,y-.012+i*.011,x+.034,y-.008+i*.011]);
 LN(g,.004,'rgba(60,20,10,.35)',[x+.012,y-.002,x+.03,y+.001]);return r}}
