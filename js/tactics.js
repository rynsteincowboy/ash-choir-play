/* ---------- v1.72: tactics: flanking, nerve and critical hits ---------- */
/* Flanking: a melee blow from behind, or with a friend already fighting the foe from the other side,
   is more likely to land and hits a little harder. It works for foes against you too. */
function flankOf(u,T){if(u.r>2||T.boss)return 0;const fx=T.face||1,behind=Math.sign(u.x-T.x)!=fx&&Math.abs(u.x-T.x)>.2;
 const pals=S.combat.u.filter(v=>v!==u&&v.side==u.side&&!v.dead&&v.tgt==T.id&&dist(v,T)<=v.r+.5&&v.r<=2);
 const pinned=pals.some(v=>{const a1=Math.atan2(u.y-T.y,u.x-T.x),a2=Math.atan2(v.y-T.y,v.x-T.x);let d=Math.abs(a1-a2);if(d>Math.PI)d=2*Math.PI-d;return d>1.9});
 return behind?2:pinned?1:0}
{const _h=hit;hit=function(u,T){const C=S.combat;if(!C||!T||T.dead)return _h.apply(this,arguments);
 const fl=flankOf(u,T),crit=!T.boss&&Math.random()<(fl?.16:.07),hp0=T.hp,sk=u.sk,db=u.db;
 if(fl){u.sk+=fl==2?3:2;u.db+=1}if(crit)u.db+=Math.max(2,Math.ceil((u.d[0]+u.d[1])/4));
 const r=_h.apply(this,arguments);u.sk=sk;u.db=db;
 if(T.hp<hp0||T.dead){
  if(crit){ft(T,'critical!','#ffd27a');C.slow=.45;C.fx.push({k:'glow',x:T.x,y:T.y-.2,t:.35,m:.35});C.sh=Math.min(.4,(C.sh||0)+.12);try{SND.fx('thud')}catch(e){}}
  else if(fl&&u.side=='p'&&Math.random()<.5)ft(T,fl==2?'from behind!':'flanked!','#ffe6a8');
  if(fl&&u.side=='p'&&!C.flankSaid){C.flankSaid=1;log('Attacks from behind, or with a friend on the foe\u2019s other side, hit more often and harder. Surround your foes!');if(typeof toast=='function')toast('\u2694 <b>Flanking!</b> Hit foes from behind, or from two sides at once, for stronger blows.','look')}}
 return r}}
/* a moment of slow motion after a critical hit */
{const _s=step;step=function(dt){const C=S.combat;if(C&&C.slow>0){C.slow-=dt;dt*=.3}return _s(dt)}}

/* Nerve: bandits, soldiers and wolves are not fanatics. When their side is losing badly,
   or their leader falls, the hurt ones turn and run. A rout counts as a win. */
const BRAVE=f=>{const F=FOE[f]||{};return F.boss||F.und||F.aura||/cult|cantor|ringer|bones|drowned|golem|hanger|wight|hound/.test(f)};
const LEADER=['chief','castellan','sergeant','captain'];
{const _n=near;near=function(u,side){if(u&&u.rout)return null;return _n(u,side)}}
function rout(u,why){if(u.rout||u.dead)return;u.rout=1;u.tgt=null;u.spd*=1.35;u.dest={x:W+2,y:u.y+(Math.random()-.5)};ft(u,why||'flees!','#ffe6a8');try{SND.fx('miss')}catch(e){}}
{const _s=step;step=function(dt){const r=_s(dt);const C=S.combat;if(!C||C.over||C.tut)return r;const E=C.u.filter(u=>u.side=='e');
 C.e0=C.e0||E.length;const alive=E.filter(u=>!u.dead),down=C.e0-alive.length;
 if(!C.leadDown&&E.some(u=>u.dead&&!u.fled&&LEADER.includes(u.f))){C.leadDown=1;alive.forEach(u=>{if(!BRAVE(u.f)&&u.hp<u.max*.75&&Math.random()<.6)rout(u,'loses heart!')});if(alive.some(u=>u.rout))log('With their leader down, the rest lose their nerve.')}
 if(down>=Math.ceil(C.e0/2)&&C.e0>=3)alive.forEach(u=>{if(!BRAVE(u.f)&&!u.rout&&u.hp<u.max*.35){rout(u);if(!C.routSaid){C.routSaid=1;log('Your foes are losing heart. Badly hurt ones turn and run, and a foe who runs is a foe beaten.')}}});
 for(const u of alive)if(u.rout&&(u.x>W-.6||u.x<.6)){u.dead=true;u.fled=1;u.df=1;u.x=-50;ft({x:W-1,y:u.y,id:u.id},'gone!','#cfc6b0')}
 if(!C.over&&C.u.some(u=>u.side=='e')&&!C.u.some(u=>u.side=='e'&&!u.dead))endCombat(true);return r}}
/* a running foe drops its guard */
{const _h=hit;hit=function(u,T){if(T&&T.rout&&!T.dead){const sk=u.sk;u.sk+=3;const r=_h.apply(this,arguments);u.sk=sk;return r}return _h.apply(this,arguments)}}
