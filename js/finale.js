/* ---------- v1.96: the final blow ---------- */
/* The blow that wins a fight plays out in slow motion, with a flash and a ring of light, like the end of a film fight. */
{const _h=hit;hit=function(u,T){const C=S.combat,d0=T&&T.dead;const r=_h.apply(this,arguments);
 if(C&&T&&!d0&&T.dead&&T.side=='e'&&u.side!='e'&&!C.u.some(v=>v.side=='e'&&!v.dead&&!v.rout)&&!C.fin){C.fin=1;C.slow=1.1;C.flash=.35;
  C.fx.push({k:'ring',x:T.x,y:T.y,t:.9,m:.9});C.fx.push({k:'glow',x:T.x,y:T.y-.2,t:.6,m:.6});ft(u,'final blow!','#ffd27a');try{SND.fx('slain')}catch(e){}}
 return r}}
{const _d=draw;draw=function(ts){const r=_d.apply(this,arguments);const C=S.combat,cv=document.getElementById('cv');if(!C||!cv||!(C.flash>0))return r;
 const g=cv.getContext('2d'),t=ts/1000;if(C.flt==null)C.flt=t;C.flash-=Math.max(0,Math.min(.05,t-C.flt));C.flt=t;
 g.save();g.setTransform(1,0,0,1,0,0);g.fillStyle=`rgba(255,246,225,${Math.max(0,C.flash*.9).toFixed(3)})`;g.fillRect(0,0,cv.width,cv.height);g.restore();return r}}
