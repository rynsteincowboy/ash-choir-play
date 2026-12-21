/* ---------- v1.95: the charge ---------- */
/* A fighter who runs a good way before striking puts their weight behind the first blow:
   "charge!", extra damage and a harder knock-back. Stand and fight, or meet them with a charge of your own. */
{const _s=step;step=function(dt){const C=S.combat;const pos=C?new Map(C.u.map(u=>[u,[u.x,u.y]])):null;const r=_s(dt);
 if(C&&pos)C.u.forEach(u=>{const q=pos.get(u);if(!q)return;const d=Math.hypot(u.x-q[0],u.y-q[1]);if(u.mvg&&d>0&&d<.5)u.run=(u.run||0)+d;else if(!u.mvg&&!(u.at>0))u.run=Math.max(0,(u.run||0)-dt*3)});return r}}
{const _h=hit;hit=function(u,T){if(!(u.run>2.6)||!MELEE(u)||u.dead)return _h.apply(this,arguments);u.run=0;const db=u.db;u.db+=2;const h0=T.hp;let r;try{r=_h.apply(this,arguments)}finally{u.db=db}
 if(T.hp<h0){ft(u,'charge!','#ffd27a');const dx=T.x-u.x,dy=T.y-u.y,d=Math.hypot(dx,dy)||1;if(T.k!='golem'&&!T.boss&&!(T.sc>1.2))T.kb={x:dx/d*.26,y:dy/d*.16,t:.26};S.combat.sh=Math.min(.4,(S.combat.sh||0)+.1)}return r}}
