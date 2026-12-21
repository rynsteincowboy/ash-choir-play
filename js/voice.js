/* ---------- v1.90: shouts and falls ---------- */
/* When a fighter shouts (a battle cry, a joke, a name) their mouth moves with the words.
   A fighter struck down falls away from the blow, toppling back from whoever felled them. */
{const _ft=ft;ft=function(u,s,c){const r=_ft.apply(this,arguments);if(u&&typeof s=='string'&&/^[\u201c"]|^for |RALLY|last stand/.test(s))u.talk=Math.min(2.2,.5+s.length*.045);return r}}
{const _s=step;step=function(dt){const C=S.combat;if(C)for(const u of C.u)if(u.talk>0)u.talk-=dt;return _s(dt)}}
{const _fa=face;face=function(g,u,P,lx,mood){const r=_fa(g,u,P,lx,mood);if(!(u.talk>0)||u.dead||mood=='hurt')return r;
 const o=Math.abs(Math.sin(performance.now()/85+(u.y||0)*5))*.012+.003;g.fillStyle='#3a1510';g.beginPath();g.ellipse(.078,-.243,.013,o,0,0,7);g.fill();return r}}
{const _h=hit;hit=function(u,T){const d0=T&&T.dead;const r=_h.apply(this,arguments);if(T&&!d0&&T.dead&&!QUAD(T)&&Math.abs(u.x-T.x)>.05)T.face=u.x<T.x?-1:1;return r}}
