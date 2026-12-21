/* ---------- v1.83: lit from the torch's side ---------- */
/* In torch-lit places each fighter's highlights and the bright rim on their body come from whichever
   side the nearest lamp is on, and swap over as they walk past it. */
{const _sp=sprite;sprite=function(g,u,s,isSel,ts){const C=S.combat;u.lxo=0;
 if(C&&!u.dead&&u.k=='man'&&window.TORCHLIT&&TORCHLIT()){const cv=g.canvas,dpr=devicePixelRatio||1,w=cv.width/dpr,h=cv.height/dpr,fx=u.x*s,fy=u.y*s;let best=null,bd=1e9;
  for(const L of lights(C,w,h)){const d=Math.hypot(fx-L.x,fy-L.y);if(d<bd&&d<L.r*s*3){bd=d;best=L}}
  if(best&&Math.abs(best.x-fx)>s*.15)u.lxo=(best.x<fx?-1:1)*(u.face||1)}
 return _sp(g,u,s,isSel,ts)}}
