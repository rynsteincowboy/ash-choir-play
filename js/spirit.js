/* ---------- v1.77: no two foes alike, "Avenge!", and a last stand ---------- */
/* every bandit and soldier is a little different: height, the shade of their clothes, hair, beard */
const HAIRS=['#2a1c12','#5a3820','#8a5a2b','#b9a58a','#1a1512','#6e2a14','#9a9590'];
{const _f=fight;fight=function(){const r=_f.apply(this,arguments);const C=S.combat;if(C)C.u.forEach((u,i)=>{if(u.side!='e'||u.k!='man'||u.boss||u.var)return;u.var=1;const rr=rng(hashS(u.id+u.f+S.day)+i*101);
 u.sc=(u.sc||1)*(.93+rr()*.13);if(u.col&&u.col[0]=='#'&&u.col.length==7)u.col=shade(u.col,(rr()-.5)*.24);if(u.f!='chief')u.hc=HAIRS[Math.floor(rr()*HAIRS.length)];if(!u.hg||u.hg=='bhood')u.beard=rr()<.5});return r}}
/* when a companion falls, the others nearby are furious for a few seconds and hit harder */
{const _d=dmg;dmg=function(T,n,col){const C=S.combat;
 /* last stand: once a fight, a companion who would fall stays up with 1 health and fights on, furious */
 if(C&&T.side=='p'&&!T.dead&&n>=T.hp&&T.hp>1&&!C.lastStand&&!C.tut&&S.party.length>1){C.lastStand=1;n=T.hp-1;const r=_d.call(this,T,n,col);T.fx.fury=8;ft(T,'last stand!','#ffd27a');log(`${T.n} refuses to fall, and fights on with one breath left!`);if(typeof toast=='function')toast(`\u{1F6E1} <b>${esc(T.n)}</b> makes a last stand! Get them out of there, or heal them.`,'look');return r}
 const was=T.dead,r=_d.apply(this,arguments);
 if(C&&!was&&T.dead&&T.side=='p'){const pals=C.u.filter(v=>v.side=='p'&&!v.dead&&dist(v,T)<4);pals.forEach(v=>{v.fx.fury=6});if(pals.length){ft(pals[0],`for ${T.n}!`,'#ff8a5a');log(`${T.n} is down! The others fight on in a fury.`)}}
 return r}}
{const _h=hit;hit=function(u,T){if(u.fx&&u.fx.fury>0){const db=u.db;u.db+=2;const r=_h.apply(this,arguments);u.db=db;return r}return _h.apply(this,arguments)}}
/* a fury glow at their feet */
{const _sp=sprite;sprite=function(g,u,s,isSel,ts){if(u.fx&&u.fx.fury>0&&!u.dead){const z=s*(u.sc||1)*(s<32?1.85:s<45?1.6:1.38);g.save();g.globalAlpha=Math.min(1,u.fx.fury)*(.35+.15*Math.sin(ts/120));const rg=g.createRadialGradient(u.x*s,u.y*s+z*.3,0,u.x*s,u.y*s+z*.3,z*.45);rg.addColorStop(0,'rgba(255,120,60,.8)');rg.addColorStop(1,'rgba(255,120,60,0)');g.fillStyle=rg;g.beginPath();g.ellipse(u.x*s,u.y*s+z*.3,z*.45,z*.15,0,0,7);g.fill();g.restore()}return _sp(g,u,s,isSel,ts)}}
