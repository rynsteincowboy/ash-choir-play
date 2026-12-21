/* ---------- v1.92: riposte ---------- */
/* A fighter who blocks or dodges a blow sometimes strikes straight back before the attacker recovers
   ("riposte!"). Quick fighters do it more often. Works for both sides. */
const MELEE=u=>u.wk&&u.wk!='bow'&&u.wk!='xbow'&&u.wk!='warbow'&&(u.r||1)<=1.5;
{const _h=hit;hit=function(u,T){const C=S.combat,n0=C?C.ft.length:0,h0=T&&T.hp;const r=_h.apply(this,arguments);
 if(C&&T&&!T.dead&&!T.rout&&T.hp===h0&&MELEE(u)&&MELEE(T)&&!u.dead&&dist(u,T)<=(T.r||1)+.6&&!(C.rip||[]).length){
  const m=C.ft.slice(n0).find(f=>f.u==T.id&&(f.s=='blocked'||f.s=='dodged'));
  if(m){const agi=T.side=='p'&&S.party[T.ci]?S.party[T.ci].agi||4:4,ch=.2+Math.max(0,agi-4)*.03;if(Math.random()<ch){C.rip=[{a:T.id,b:u.id,t:.16}];T.face=u.x<T.x?-1:1}}}
 return r}}
{const _s=step;step=function(dt){const C=S.combat;if(C&&C.rip&&C.rip.length&&!C.paused&&!C.over){const q=C.rip[0];q.t-=dt;if(q.t<=0){C.rip=[];const a=C.u.find(v=>v.id==q.a),b=C.u.find(v=>v.id==q.b);
  if(a&&b&&!a.dead&&!b.dead){a.at=.28;ft(a,'riposte!','#9fe0ff');try{SND.fx('swing')}catch(e){}C.fx.push({k:'spark',x:(a.x+b.x)/2,y:(a.y+b.y)/2-.2,t:.25,m:.25,c:'#e8f4ff'});hit(a,b)}}}
 return _s(dt)}}
