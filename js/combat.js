/* ---------- combat ---------- */
function fight(foes,terr,then,o={}){skFixAll();
 S.combat={foes,terr,then,bounty:!!o.bounty,flee:!!o.flee,reward:o.reward||0,bell:o.bell||null,final:!!o.final,ambush:!!o.ambush,q:o.q||null,boss:!!o.boss,act:S.act||1,intro:(L=>L.length?L:[foeLine(foes)])(newsLines()),tut:!(S.flags||{}).tut&&!o.bell&&!o.boss&&(S.act||1)==1&&bellsDone()==0?1:0};
 setup();S.view='combat';SND.fx('battle');render()}
function setup(){
 const C=S.combat;C.u=[];C.paused=true;C.fx=[];C.ft=[];C.sel=0;C.pend=null;C.over=null;C.msg='';
 S.party.forEach((c,i)=>{const w=WEAP[c.weapon],a=ARM[c.armor];
  C.u.push({id:'p'+i,side:'p',ci:i,n:c.name,x:w.r>2?1:2.2,y:(i+.5)*H/S.party.length,hp:c.hp,max:c.max,d:w.d,r:w.r,cd:w.cd,t:Math.random(),sk:c.sk[w.sk]+Math.floor(c.agi/3),db:Math.floor((c.str-4)/2),a:a.a,spd:2.2*(1-a.s)+(c.agi-4)*.1,k:'man',col:PCOL[i],wk:c.weapon,ar:c.armor,hg:hgOf(c),hc:hairOf(c,i),beard:c.paths.includes('smith')||c.age>32,fx:{},face:1,dead:c.hp<=0})});
 C.fs=C.final||C.q=='keep'||C.q=='doors'||(C.act>=2&&C.q)?finalScale():1;
 C.u.forEach(u=>{const c=S.party[u.ci];u.acd=0;u.hold=!!(c&&c.hold);if(c&&c.wq){u.d=[u.d[0]+c.wq,u.d[1]+c.wq];u.sk+=c.wq}if(c&&c.aq)u.a+=c.aq;if(hasT(c,'steady'))u.a+=1;if(hasT(c,'keen')&&u.r>2)u.r+=1;if(hasT(c,'strong')&&u.r<=2)u.db+=1;if(hasT(c,'hothead')){u.hot=1;u.db+=1}});
 const tier=Math.min(bellsDone(),C.act>=2?2:3);if(!C.bell&&!C.final&&!C.q&&tier>=1){C.foes=[...C.foes,C.foes[0]];if(tier>=2)C.foes.push(C.foes[1]||C.foes[0])}
 C.foes.forEach((f,i)=>{const F=FOE[f],hp=Math.round(F.hp*(1+.2*tier)*(C.bell?1.15:1)*C.fs);
  C.u.push({id:'e'+i,side:'e',f,n:F.n,x:F.r>2?13:11.6+Math.random()*.6,y:Math.max(.95,(i+.5)*H/C.foes.length),hp,max:hp,d:F.d,r:F.r,cd:F.cd,t:1+Math.random(),sk:F.sk+tier+(C.bell?2:0),db:C.bell?1:0,a:F.a,spd:F.spd,k:F.k,col:F.col,wk:F.wk,und:F.und,sc:F.sc||1,cloak:F.cloak,boss:F.boss,hg:F.k=='man'?(F.hg||'bhood'):null,beard:F.k=='man'&&!F.hg,ar:F.ar||(f=='brig'||f=='chief'||f=='cutpurse'?'leather':f=='guard'?'mail':f=='xbowman'?'gambeson':f=='castellan'?'plate':null),hc:'#2a1c12',fx:C.ambush?{stun:3}:{},face:-1})});
 C.seed=R(1,999999);C.barkT=.6;
 {const cnt={};C.u.filter(u=>u.side=='e').forEach(u=>cnt[u.n]=(cnt[u.n]||0)+1);log(`Battle: ${Object.entries(cnt).map(([k,v])=>v>1?k+' \u00d7'+v:k).join(', ')}.`)}}
const HAIR=['#2a1c12','#5a3820','#8a5a2b','#b9a58a','#1a1512'];
function hairOf(c,i){return HAIR[Math.floor(rng([...c.name].reduce((a,ch)=>a+ch.charCodeAt(0),i*7))()*5)]}
function hgOf(c){const p=c.paths;return p.includes('cleric')?'cowl':p.includes('soldier')?'helm':p.includes('hunter')?'hood':p.includes('cutpurse')?'dhood':p.includes('scholar')?'cap':p.includes('pedlar')?'hat':'hair'}
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
function near(u,side){let best=null,bd=1e9;for(const v of S.combat.u)if(v.side==side&&!v.dead){const d=dist(u,v);if(d<bd){bd=d;best=v}}return best}
function mv(u,x,y,sp){const dx=x-u.x,dy=y-u.y,d=Math.hypot(dx,dy);if(Math.abs(dx)>.05)u.face=dx<0?-1:1;u.mvg=true;u.ph=(u.ph||0)+Math.min(d,sp)*9;if(d<=sp){u.x=x;u.y=y;return true}u.x+=dx/d*sp;u.y+=dy/d*sp;return false}
function ft(u,s,c){const L=S.combat.ft,o=L.filter(f=>f.u==u.id&&f.t>.45).length;L.push({x:u.x,y:u.y,s,c,t:1,u:u.id,o})}
function burst(T,n,c,up){const C=S.combat;C.pt=C.pt||[];for(let i=0;i<n;i++){const a=Math.random()*6.28,v=.6+Math.random()*1.6;C.pt.push({x:T.x+(Math.random()-.5)*.15,y:T.y-.2,z:0,vx:Math.cos(a)*v*.6,vy:Math.sin(a)*v*.3,vz:(up||1.4)+Math.random()*1.2,t:.6+Math.random()*.5,m:1.1,c,r:.02+Math.random()*.03})}}
function dmg(T,n,col){T.hp-=n;if(S.combat.tut==4&&T.side=='e'&&T.hp<=0&&S.combat.u.filter(u=>u.side=='e'&&!u.dead).length==1)T.hp=1;S.combat.dirty=1;{const C=S.combat;burst(T,Math.min(14,4+n),T.und?'#d8d2c0':QUAD(T)?'#7a1e14':T.k=='cult'||T.k=='cantor'?'#5a1a12':'#8a1e14');if(T.side=='p'){C.hf=Math.min(.5,(C.hf||0)+.12+n*.02);C.sh=Math.min(.35,(C.sh||0)+n*.03)}else C.sh=Math.min(.2,(C.sh||0)+n*.012)}SND.fx(T.und?'bone':T.side=='p'?'hurt':'thud');T.hu=.18;S.combat.fx.push({k:'spark',x:T.x,y:T.y-.15,t:.3,m:.3,c:T.und?'#cfe8f0':T.side=='p'?'#ff9a7a':'#ffe6a8'});ft(T,'\u2212'+n,col||(T.side=='p'?'#ff8a7a':'#fff2c9'));if(T.hp<=0){T.hp=0;T.dead=true;if(typeof DIES!='undefined'&&DIES[T.f]){log(DIES[T.f]);setTimeout(()=>{ft(T,T.f=='ringer'?'silenced!':'down!','#ffd27a');if(S.combat)bar()},0)}burst(T,18,'rgba(190,175,150,.8)',.8);S.combat.sh=Math.min(.4,(S.combat.sh||0)+.15);ft(T,T.side=='p'?'falls':'slain','#ff6a52');SND.fx(T.side=='p'?'fall':'slain');if(T.side=='p'){const C=S.combat;if(C.sel==T.ci){const o=C.u.find(v=>v.side=='p'&&!v.dead);if(o)C.sel=o.ci}bar()}}}
function hit(u,T){
 const C=S.combat;let bb=0,bd=0;if(u.side=='p'){const me=S.party[u.ci];for(const v of C.u)if(v!==u&&v.side=='p'&&!v.dead&&dist(u,v)<2.5){const n=bondOf(me,S.party[v.ci]);if(n>=3)bb++;if(n>=6)bd=1}bb=Math.min(2,bb)}
 const ea=Math.max(0,T.a+(T.fx.wall?3:0)-(T.fx.expose?2:0)-(T.sund||0));
 if(u.nx=='sunder'){u.nx=null;T.sund=(T.sund||0)+3;ft(T,'sundered','#ffd27a');SND.fx('thud')}
 const ch=Math.max(10,Math.min(95,45+(u.sk+bb)*6-ea*3));
 u.at=.28;SND.fx(QUAD(u)?'growl':u.wk=='xbow'?'xbow':u.r>2?'bow':'swing');C.fx.push(u.r>2?{k:'arrow',x:u.x,y:u.y-.3,x2:T.x,y2:T.y-.3,t:.25,m:.25}:{k:'slash',x:T.x,y:T.y-.2,t:.22,m:.22,f:u.face});
 if(R(1,100)>ch){ft(T,'miss','#cfc6b0');SND.fx('miss');return}
 const ab=WEAP[u.wk]&&WEAP[u.wk].ab;{let n=Math.max(1,R(u.d[0],u.d[1])+u.db+bd+(u.fx.talo?3:0)-(ab?Math.floor(ea/2):ea)-(T.fx.stone?3:0)-(T.side=='e'&&S.combat.aura?2:0));if(T.side=='e'&&S.combat.aura&&!S.combat.auraSaid){S.combat.auraSaid=1;ft(T,'the hymn shields them','#ffd27a');log('While the ringer rings, every foe is harder to hurt. Send someone to silence him!')}if(T.f=='shield'&&n<=2&&!S.combat.shieldSaid){S.combat.shieldSaid=1;ft(T,'barely a dent','#cfc6b0');log('Ordinary blows barely dent the shield-bearer. Use a special move on him: Aimed shot, Sunder or Backstab.')}if(u.r>2&&FOE[T.f]&&FOE[T.f].shrug){n=Math.max(1,Math.floor(n/2));if(!S.combat.shrugSaid){S.combat.shrugSaid=1;ft(T,'arrows glance off','#cfc6b0');log('Arrows barely scratch the bronze chains. Someone has to climb up and cut them.')}}dmg(T,n)}}
function step(dt){{const C0=S.combat;if(C0){C0.aura=C0.u.some(u=>!u.dead&&FOE[u.f]&&FOE[u.f].aura);
 /* first-fight lesson: pause once so the special move can be tried, and keep the last foe up until it is (or 25 s pass) */
 if(C0.tut==4){C0.tt=(C0.tt||0)+dt;if(C0.tt>12)C0.tut=5;else{if(C0.tt>1.5&&!C0.tutP){C0.tutP=1;C0.paused=true;C0.u.filter(u=>u.side=='p').forEach(u=>{u.acd=0});bar();return}const L=C0.u.filter(u=>u.side=='e'&&!u.dead);if(L.length==1&&L[0].hp<3)L[0].hp=3}}}}
 const C=S.combat,U=C.u;
 if(HAZ[C.terr])HAZ[C.terr](C,dt);
 if(C.barkT>0){C.barkT-=dt;if(C.barkT<=0){const v=U.filter(u=>u.side=='p'&&!u.dead);if(v.length)bark(pick(v))}}
 for(const u of U){u.mvg=false;if(u.dead)continue;
  for(const k in u.fx)u.fx[k]=Math.max(0,u.fx[k]-dt);if(u.acd>0)u.acd=Math.max(0,u.acd-dt);if(u.wait>0)u.wait-=dt;
  const fast=u.side=='p'&&u.fx.haste?1.5:1;u.t-=dt*fast;
  if(u.side=='e'){const F=FOE[u.f];if(F&&F.raise){u.rt=(u.rt??F.raise)-dt;if(u.rt<=0){u.rt=F.raise;const d=U.find(v=>v.side=='e'&&v.dead&&v.und&&!v.boss&&v!==u&&!v.fled);if(d&&(C.raised||0)<3){C.raised=(C.raised||0)+1;d.dead=false;d.df=0;d.hp=Math.ceil(d.max/2);d.tgt=null;ft(d,'rises again','#9fd4ff');C.fx.push({k:'glow',x:d.x,y:d.y,t:.7,m:.7});if(!C.raiseSaid){C.raiseSaid=1;ft(u,'Rise!','#9fd4ff');log('The barrow wight calls the fallen back up. Cut the wight down first!')}}}}}
  if(u.fx.stun)continue;
  if(u.boss){const F=FOE[u.f]||{};if(F.toll){u.bt=(u.bt??6)-dt;if(u.bt<=0){u.bt=F.tollT||6;C.tolls=(C.tolls||0)+1;const td=F.toll+(F.grow?Math.min(F.growMax||6,Math.floor((C.tolls-1)*F.grow)):0);ft(u,F.grow&&C.tolls>1?'the Great Bell tolls louder':'the bell tolls','#ffd27a');SND.fx('toll');C.fx.push({k:'ring',x:u.x,y:u.y,t:.8,m:.8});U.filter(v=>v.side=='p'&&!v.dead&&(!F.reach||dist(u,v)<=F.reach)).forEach(v=>dmg(v,td));if(F.heal){U.filter(v=>v.side=='e'&&!v.dead&&!v.boss).forEach(v=>{v.hp=Math.min(v.max,v.hp+F.heal);ft(v,'+'+F.heal,'#8fe39a');C.fx.push({k:'glow',x:v.x,y:v.y,t:.6,m:.6})});if(!C.healSaid){C.healSaid=1;ft(u,'the bell heals his choir','#8fe39a');log('The Cantor\u2019s bell heals his choristers every time it tolls.')}}}}
   if(F.wave&&!C.wave&&u.hp<u.max*.55){C.wave=1;if(typeof F.wave=='function'){F.wave(u,U)}else{ft(u,'the Choir answers','#ff8a7a');log(S.flags.grain?'Only one chorister answers the call. The villages have bread again, and their sons stayed home.':'More choristers pour in through the broken doors.');(S.flags.grain?['cultbow']:['cult','cultbow','cult']).forEach((f,j)=>{const F=FOE[f];U.push({id:'w'+j,side:'e',n:F.n,x:13.4,y:2+j*2.5,hp:Math.round((F.hp+6)*(C.fs||1)),max:Math.round((F.hp+6)*(C.fs||1)),d:F.d,r:F.r,cd:F.cd,t:1.5,sk:F.sk+2,db:0,a:F.a,spd:F.spd,k:F.k,wk:F.wk,sc:1,fx:{},face:-1})})}}
   if(F.flee&&u.hp<u.max*F.flee){u.dead=true;u.fled=1;u.x=-50;C.fled=u.n;ft(u,'escapes!','#ff8a7a');SND.fx('miss');log(`${u.n} escapes through a side door.`)}}
  let T=u.tgt&&U.find(v=>v.id==u.tgt&&!v.dead);
  if(!T){u.tgt=null;
   if(u.side=='e')T=near(u,'p');
   else if(!u.dest){const n=near(u,'e'),still=u.hold||u.wait>0;if(n&&(still?dist(u,n)<=u.r+.4:(u.hot||C.eng||dist(u,n)<=Math.max(u.r+.4,3))))T=n;if(T&&!C.eng){C.eng=1;if(C.begun&&!C.engSaid){C.engSaid=1;log('The company closes ranks and joins the fight.')}}if(T&&u.hot&&!still&&!C.hotb&&dist(u,T)>3){C.hotb=1;bark(u)}}
   if(T&&u.side=='e')u.tgt=T.id}
  const sp=u.spd*fast*dt*(C.tut&&u.side=='e'?.5:1);if(u.side=='p'&&u.tgt&&!C.eng)C.eng=1;
  if(T){if(dist(u,T)>u.r+.35)mv(u,T.x,T.y,sp);else{u.face=T.x<u.x?-1:1;if(u.t<=0){hit(u,T);u.t=u.cd}}}
  else if(u.dest&&mv(u,u.dest.x,u.dest.y,sp)){u.dest=null;u.wait=3}}
 for(let i=0;i<U.length;i++)for(let j=i+1;j<U.length;j++){const a=U[i],b=U[j];if(a.dead||b.dead)continue;const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||.01;if(d<.75){const p=(.75-d)/2;a.x-=dx/d*p;a.y-=dy/d*p;b.x+=dx/d*p;b.y+=dy/d*p}}
 for(const u of U){if(u.fled)continue;u.x=Math.max(.4,Math.min(W-.4,u.x));u.y=Math.max(u.boss?1.75:.95,Math.min(H-.4,u.y))}
 if(!U.some(u=>u.side=='e'&&!u.dead))endCombat(true);else if(!U.some(u=>u.side=='p'&&!u.dead))endCombat(false)}
function endCombat(win){S.flags.tut=1;
 const C=S.combat;C.over=win?'win':'lose';
 C.u.filter(u=>u.side=='p').forEach(u=>{const c=S.party[u.ci];c.hp=u.dead?(win?1:0):u.hp;if(u.dead&&win&&(c.inj||0)<3&&!(hasT(c,'stout')&&Math.random()<.5)){const lo=Math.min(4,Math.max(0,c.max-8));c.inj=(c.inj||0)+1;c.wl=(c.wl||0)+lo;c.max-=lo;c.hp=Math.min(c.hp,c.max);C.inj=(C.inj||[]).concat(c.name)}});
 if(win){const NOC=['wolf','bear','hound','bones','wight','drowned'],loot=C.foes.filter(f=>!NOC.includes(f)).reduce(a=>a+R(2,5),0),g=C.reward+loot;S.gold+=g;
  let m='Victory.'+(C.reward?(C.bounty?` ${PL[S.loc].n} pays you the ${C.reward} gold it promised for the job.`:C.bell?` Under the bell lies the Choir\u2019s offering box, with ${C.reward} gold in it.`:C.q?` You find ${C.reward} gold in their purses.`:` You are paid the ${C.reward} gold you were promised.`):'')+(loot?` You search the fallen and find ${loot} gold.`:'');
  if(C.bell){S.bells[C.bell]=1;const k=pick(Object.keys(ING));addIng(k,2);m+=` The cracked bell of ${PL[C.bell].n} shatters and falls silent. You also find 2 ${ING[k]}.`;C.then='ev:bellbroke';S.flags.lastBell=C.bell;S.flags.lastBellIng=k}
  if(C.u.some(u=>u.f=='gorrum'))m+=C.u.some(u=>u.f=='gorrum'&&u.fled)?' Gorrum sits on the bridge rubbing his head. "Cross, then," he grumbles. "No toll today. And no riddle, either. You don’t deserve it."':' Gorrum lies still on his own bridge. Nobody will be charging a toll here now.';
  if(C.q=='hask'){const tk=S.q.hask>=1;S.q.hask=3;if(tk){S.gold+=80;m+=' Red Hask is dead. The harbour-reeve\u2019s 80 gold is yours, and the Choir has one fewer friend on the coast.'}else m+=' Red Hask is dead, and the Choir has one fewer friend on the coast. Nobody had posted a price on his head, so no reeve will pay you for it.'}
  if(C.q=='daughter'){S.q.daughter=2;m+=' The hounds are ash on the wind. Morwen lets Elsbet go with you.'}
  if(C.q=='doors'){S.q.doors=2;S.gold+=40;m+=' Hedda pays you 40 gold. On the altar of their hidden chapel lies a chorister\u2019s ledger: every week, Choir silver to "the castellan at Hollin Keep" for grain held back from market. The black harvest is not only ash. Hollin Keep is marked on your map.'}
  if(C.q=='keep'){S.q.doors=3;S.gold+=90;S.food+=12;S.flags.grain=1;m+=' Sir Oswin Marle is dead. You throw open the granaries and take 12 provisions and 90 gold from his strongbox. Without bread to bargain with, the Choir will find fewer hungry sons to call on.'}
  if(C.q=='bishop'){S.q.letter=4;S.gold+=40;m+=' The guards break. You take 40 gold from the bishop\u2019s strongbox and leave him to the chapter.'}
  C.u.filter(u=>u.side=='p'&&!u.dead).forEach(u=>{const c=S.party[u.ci];improve(c,WEAP[c.weapon].sk,.35)});
  if(QWIN[C.q])m=QWIN[C.q](C,m)||m;
  if(C.final)S.won=1;
  if(C.final)m='The Ash Cantor falls, and the last bell splits in two with a sound like breaking ice.';
  if(C.inj&&!C.final)m+=` ${C.inj.join(' and ')} ${C.inj.length>1?'are':'is'} badly wounded: \u22124 maximum health until the wound is mended.`;
  if(C.bounty)repAdd(1);if(C.q&&{hask:2,doors:1,keep:2,bishop:1}[C.q])repAdd({hask:2,doors:1,keep:2,bishop:1}[C.q]);
  {const bu=bondUp(C);if(bu.length&&!C.final)m+=' '+bu.join('. ')+'.'}
  if(C.bell||C.q)keepProgress();
  if(C.fled&&!/escape/.test(m))m+=` ${C.fled} got away.`;
  C.msg=m}else C.msg='Your company has fallen.';
 S.stats=S.stats||{};S.stats[win?'wins':'losses']=(S.stats[win?'wins':'losses']||0)+1;
 log(C.msg);SND.fx(win?'victory':'defeat');bar();side();updStatus();save()}
function unpend(){const C=S.combat;if(C&&C.wasP!==undefined){C.paused=C.wasP;delete C.wasP}}
function useAbil(me,T){
 const C=S.combat,c=S.party[me.ci],ab=abilOf(c),key=mainPath(c)||'none';
 if(key=='soldier'){C.u.filter(u=>u.side=='p'&&!u.dead&&dist(u,me)<=2).forEach(u=>{u.fx.wall=8;ft(u,'+3 armour','#ffd27a')});SND.fx('stone')}
 else if(key=='scholar'){C.u.filter(u=>u.side=='e'&&!u.dead).forEach(u=>{u.fx.expose=10;ft(u,'exposed','#ffd27a')});SND.fx('ok')}
 else if(key=='cleric'){C.u.filter(u=>u.side=='p'&&!u.dead&&dist(u,me)<=3).forEach(u=>{u.hp=Math.min(u.max,u.hp+4);u.fx.haste=Math.max(u.fx.haste||0,6);ft(u,'+4 rallied','#8fe39a')});SND.fx('chime')}
 else if(key=='none'){me.hp=Math.min(me.max,me.hp+6);ft(me,'+6','#8fe39a');SND.fx('drink')}
 else if(key=='herbalist'){T.hp=Math.min(T.max,T.hp+8);T.fx.stun=0;ft(T,'+8','#8fe39a');SND.fx('drink')}
 else if(key=='hunter'){C.fx.push({k:'arrow',x:me.x,y:me.y-.3,x2:T.x,y2:T.y-.3,t:.25,m:.25});SND.fx(me.wk=='xbow'?'xbow':'bow');const ea=Math.max(0,T.a+(T.fx.wall?3:0)-(T.fx.expose?2:0)-(T.sund||0));dmg(T,Math.max(2,(R(me.d[0],me.d[1])+me.db)*2-Math.floor(ea/2)),'#ffd27a')}
 else if(key=='cutpurse'){const ox=me.x,oy=me.y,sd=T.x>me.x?1:-1;me.x=Math.max(.4,Math.min(W-.4,T.x+.55*sd));me.y=T.y;me.face=-sd;me.tgt=null;me.dest={x:ox,y:oy};me.at=.28;C.fx.push({k:'slash',x:T.x,y:T.y-.2,t:.22,m:.22,f:me.face});SND.fx('swing');dmg(T,Math.max(2,(R(me.d[0],me.d[1])+me.db)*2),'#ffd27a')}
 else if(key=='pedlar'){T.fx.stun=Math.max(T.fx.stun||0,3);ft(T,'dazed','#ffd27a');SND.fx('coin')}
 else if(key=='smith'){me.nx='sunder';me.tgt=T.id;me.dest=null;ft(me,'readies a heavy blow','#ffd27a')}
 me.acd=ab.cd;C.dirty=1;if(C.tut==4){C.tut=5;bar()}S.flags.abU=S.flags.abU||{};S.flags.abU[c.name]=1;if(Math.random()<.6)bark(me);log(`${c.name}: ${ab.n}.`)}
function usePend(x,y,hu){
 const C=S.combat,p=C.pend;
 if(p=='ab'){const me=C.u.find(u=>u.id=='p'+C.sel),ab=abilOf(S.party[C.sel]);if(!me||me.dead||!hu||hu.side!=(ab.k=='ally'?'p':'e'))return;if(mainPath(S.party[C.sel])=='cutpurse'&&dist(me,hu)>5){ft(hu,'too far for a backstab','#cfc6b0');return}useAbil(me,hu);C.pend=null;unpend();bar();return}
 if(p=='heal'){if(!hu||hu.side!='p')return;S.pot.heal--;SND.fx('drink');hu.hp=Math.min(hu.max,hu.hp+10);ft(hu,'+10','#8fe39a')}
 else{S.pot[p]--;SND.fx(p);C.fx.push({k:p=='grave'?'glow':p,x,y,t:.7,m:.7});C.u.filter(u=>u.side=='e'&&!u.dead&&Math.hypot(u.x-x,u.y-y)<1.6).forEach(u=>{if(p=='fire')dmg(u,R(5,9)*(FOE[u.f]&&FOE[u.f].fire2?2:1),'#ffb347');else if(p=='grave'){if(u.und)dmg(u,R(8,12),'#9fd4ff');else ft(u,'unharmed','#cfc6b0')}else{u.fx.stun=4;ft(u,'choking','#d9d9d9')}})}
 C.pend=null;unpend();C.dirty=1;bar()}
function invoke(id){
 const C=S.combat,c=S.party[C.sel],me=C.u.find(u=>u.id=='p'+C.sel),cost=wcost(c);if(!me||me.dead||c.grace<cost||(id=='corvan'&&C.corv))return;
 const ok=R(1,100)<=wchance(c)-(id=='ilsa'&&S.flags.shrineThief?20:0),w=WARD.find(x=>x.id==id);if(id=='corvan')C.corv=1;
 if(!ok){c.grace-=1;C.dirty=1;SND.fx('nochime');ft(me,'unanswered','#cfc6b0');log(`${c.name} calls on ${w.n}. No answer.`);bar();return}
 c.grace-=cost;C.dirty=1;SND.fx('chime');log(`${c.name} calls on ${w.n}, and is answered.`);
 const P=C.u.filter(u=>u.side=='p'&&!u.dead);
 if(id=='ilsa'){const h=6+(hasT(c,'devout')?3:0);P.forEach(u=>{u.hp=Math.min(u.max,u.hp+h);ft(u,'+'+h,'#8fe39a')})}
 if(id=='corvan'){const d=C.u.filter(u=>u.side=='e'&&!u.dead&&u.und);d.forEach(u=>dmg(u,6,'#9fd4ff'));if(!d.length)ft(me,'no dead here','#cfc6b0')}
 if(id=='talo')P.forEach(u=>{u.fx.talo=20;ft(u,'keen','#ffd27a')});
 if(id=='mereth')P.forEach(u=>{u.fx.haste=15;ft(u,'swift','#ffd27a')});
 C.fx.push({k:'glow',x:me.x,y:me.y,t:.8,m:.8});bar()}

