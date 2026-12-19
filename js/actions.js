/* ---------- actions ---------- */
const PK=Object.keys(PATHS),NAMES=['Odric','Mael','Sefa','Hild','Corrin','Ysolde','Benno','Rook','Anwen','Garet','Lise','Tobin'];
const A={
 map:()=>{S.view='map';render()},
 go:v=>{if(!v){S.mapSel=null}else if(v==S.loc)S.mapSel=null;else if(nb(S.loc).some(n=>n.to==v))S.mapSel=v;render()},
 set:v=>travel(v),
 enter:()=>{arrive();render()},
 tab:v=>{S.town=v;render()},
 ch:v=>{const c=curEvent().c[+v];if(!c||c[2])return;const n=RN;c[1]();if(RN==n)render()},
 cont:v=>cont(v),
 rest:()=>{S.gold-=4*S.party.length;S.day++;payday();const mend=S.party.filter(c=>c.inj>0);mend.forEach(mendOne);{const lf=S.party.find(c=>hasT(c,'light'));if(lf){if(Math.random()<.12){repAdd(-1);log(`${lf.name} is caught with a hand in a drover\u2019s purse. Word gets around.`)}else if(Math.random()<.6){const g=R(3,8);S.gold+=g;log(`${lf.name} comes down to breakfast ${g} gold richer, and will not say how.`)}}}S.party.forEach(c=>c.hp=c.max);log('The company rests at the inn. Everyone is restored.'+(mend.length?` ${mend.map(c=>c.name).join(' and ')}\u2019s wounds begin to knit.`:''));checkpoint();if(S.day>3&&S.gold>=40&&Math.random()<.15){log('Leaving the inn at dawn, you take a short cut through a back lane. Cutpurses who watched you spend coin are waiting.');fight(['cutpurse','cutpurse','cutpurse'].concat(S.day>12?['brig']:[]),'alley','town',{flee:1})}else render()},
 rumor:()=>{const rc=rep()>=2?0:2;if(S.gold<rc||S.flags.rumor)return;S.gold-=rc;S.flags.rumor=1;const L=[];
  if(S.region=='fells'){const t=pickNew(fellsRumours());log('Rumour: '+t);render();return}
  if(!S.bells.barrow)L.push('Shepherds say Old Barrow, a day south of Harrowgate, rings at midnight. The dead there fear the Ferryman.');
  if(!S.bells.dmill)L.push('A mill upstream of Millbrook sank into a black pond in one night. Folk hear bells under the water.');
  if(!S.bells.tower)L.push('Smoke hangs over Sentinel Tower on the moor, past Thornwick. Choristers keep the stair.');
  if(bellsDone()>=2){L.push('A deserter from Greywater says the Cantor never fights alone: cut down his choristers first, or his bell will keep mending them.');L.push('A Varnholt smith swears a mail shirt turns a chorister\u2019s knife better than any prayer. Whoever stands nearest the Cantor should wear one.')}
  if(bellsDone()==3)L.push('Since the outer bells broke, the gate of Greywater stands open. The road runs from Varnholt or Thornwick.');
  L.push('They say the hedge-witch at the Hollow Oak knows every herb that grows, and sells the knowing.');
  if(S.q.hask!=3)L.push('Red Hask runs his smuggling from a sea-cave north of Saltmere. The Choir buys his blades.');
  L.push('A strong arm with a spear keeps a wolf at bay. Varnholt and Harrowgate sell good ones.');
  L.push('An old apothecary swears ember resin and bogsalt make a flask that burns like a forge.');
  const t=pickNew(L);log('Rumour: '+t);if(t.includes('ember resin')&&!S.known.includes('fire'))S.known.push('fire');render()},
 finew:()=>{const c=S.party[S.mk],co=fineCost('w',c);if(c.wq||S.gold<co||!BIG[S.loc])return;S.gold-=co;c.wq=1;SND.fx('coin');log(`The guild cutler returns ${c.name}\u2019s ${WEAP[c.weapon].n.toLowerCase()}, rebalanced and keen.`);render()},
 finea:()=>{const c=S.party[S.mk],co=fineCost('a',c);if(c.aq||c.armor=='none'||S.gold<co||!BIG[S.loc])return;S.gold-=co;c.aq=1;SND.fx('coin');log(`${c.name}\u2019s ${ARM[c.armor].n.toLowerCase()} is refitted by a master armourer.`);render()},
 mastw:()=>{const c=S.party[S.mk],co=masterCost('w',c);if(c.wq!=1||S.gold<co||!MASTER.includes(S.loc))return;S.gold-=co;c.wq=2;SND.fx('coin');log(`A ${PL[S.loc].n} guild master reforges ${c.name}\u2019s ${WEAP[c.weapon].n.toLowerCase()}. It is the finest thing the company owns.`);render()},
 masta:()=>{const c=S.party[S.mk],co=masterCost('a',c);if(c.aq!=1||c.armor=='none'||S.gold<co||!MASTER.includes(S.loc))return;S.gold-=co;c.aq=2;SND.fx('coin');log(`${c.name}\u2019s ${ARM[c.armor].n.toLowerCase()} becomes masterwork, fitted plate by plate.`);render()},
 lesson:v=>{const [i,k]=v.split(':'),c=S.party[+i],co=lessonCost(c,k);if(!BIG[S.loc]||c.les===S.day||c.sk[k]>=10||S.gold<co)return;S.gold-=co;c.sk[k]++;if(k=='faith'){c.gmax++;c.grace++}S.day++;payday();S.food=Math.max(0,S.food-S.party.length);c.les=S.day;SND.fx('ok');log(`${c.name} spends a day with the masters of ${PL[S.loc].n}. ${SK[k]} rises to ${c.sk[k]}. The company eats ${S.party.length} provisions while waiting.`);render()},
 tend:()=>{const n=S.party.reduce((t,c)=>t+(c.inj||0),0);if(!n||S.gold<15*n)return;S.gold-=15*n;S.party.forEach(c=>{const g=c.inj?c.wl||0:0;c.max+=g;c.hp=Math.min(c.max,c.hp+g);c.inj=0;c.wl=0});SND.fx('chime');log('The sisters clean and bind every wound. The company stands straighter.');render()},
 candle:()=>{S.gold-=5;SND.fx('chime');S.party.forEach(c=>c.grace=c.gmax);log('Candles lit. Grace restored.'+(S.flags.shrineThief?' You leave a few coins more on the sill. Ilsa forgives the wayside theft.':''));S.flags.shrineThief=0;render()},
 cbask:()=>{S.cb=S.loc;render()},cbno:()=>{S.cb=null;render()},
 bounty:()=>{S.cb=null;const b=PL[S.loc].b;S.flags['b_'+S.loc]=S.day;fight([...b.f],S.region=='fells'?'snow':'field','town',{reward:b.g,bounty:1})},
 mk:v=>{S.mk=+v;render()},
 acceptq:v=>{S.q[v]=1;log(`Quest taken: ${QD[v].n}. ${QD[v].s[1]}`);SND.fx('ok');render()},
 buyw:v=>{const c=S.party[S.mk],cost=price(WEAP[v].p-Math.floor(WEAP[c.weapon].p/3));if(S.gold<cost)return;S.gold-=cost;SND.fx('coin');c.weapon=v;c.wq=0;log(`${c.name} takes up ${art(WEAP[v].n.toLowerCase())}.`);render()},
 buya:v=>{const c=S.party[S.mk],cost=price(ARM[v].p-Math.floor(ARM[c.armor].p/3));if(S.gold<cost)return;S.gold-=cost;SND.fx('coin');c.armor=v;c.aq=0;log(`${c.name} now wears ${art(ARM[v].n.toLowerCase())}.`);render()},
 buyi:v=>{const pr=price(PL[S.loc].m.i[v]);if(S.gold<pr)return;S.gold-=pr;SND.fx('coin');addIng(v,1);render()},
 food:()=>{S.gold-=4;SND.fx('coin');S.food+=5;render()},
 card:v=>{S.open=S.open==+v?null:+v;side()},
 brew:()=>{const a=S.ba,b=S.bb;if(!a||!b){log('Choose two ingredients to brew.');side();return}
  if((S.ing[a]||0)<1||(S.ing[b]||0)<1||(a==b&&S.ing[a]<2)){log('Not enough ingredients.');side();return}
  S.ing[a]--;S.ing[b]--;const rc=REC.find(r=>(r.a==a&&r.b==b)||(r.a==b&&r.b==a)),herb=Math.max(...S.party.map(c=>c.sk.herb));
  if(rc&&R(1,100)<=40+herb*9){SND.fx('drink');S.pot[rc.id]=(S.pot[rc.id]||0)+1;if(!S.known.includes(rc.id)){S.known.push(rc.id);log(`Discovered a recipe: ${rc.n}!`)}log(`Brewed a ${rc.n.toLowerCase()}.`)}
  else log(rc?'The mixture curdles. The brew is ruined.':'The ingredients hiss and sour. Nothing useful comes of them.');
  if(!(S.ing[a]>0))S.ba='';if(!(S.ing[b]>0))S.bb='';render()},
 pcancel:()=>{const C=S.combat;C.pend=null;unpend();bar()},
 cpause:()=>{const C=S.combat;if(C.pend){C.pend=null;delete C.wasP;C.paused=true}C.paused=!C.paused;if(!C.paused){C.begun=1;if(C.tut&&C.tut<4)C.tut=4}bar()},
 allatk:()=>{const C=S.combat;C.eng=1;C.u.filter(u=>u.side=='p'&&!u.dead).forEach(u=>{u.hold=false;u.dest=null;u.wait=0});C.paused=false;C.begun=1;if(C.tut&&C.tut<4)C.tut=4;log('All attack!');bar()},
 csel:v=>{const C=S.combat;if(C.pend=='heal'||(C.pend=='ab'&&abilOf(S.party[C.sel]).k=='ally')){const hu=C.u.find(u=>u.id=='p'+v);if(hu&&!hu.dead){usePend(hu.x,hu.y,hu);return}}C.sel=+v;if(C.tut==1&&C.sel==tutIdx())C.tut=2;bar()},
 pot:v=>{const C=S.combat;if(v=='cinder'){S.pot.cinder--;SND.fx('drink');C.u.filter(u=>u.side=='p'&&!u.dead).forEach(u=>{u.hp=Math.min(u.max,u.hp+6);ft(u,'+6','#8fe39a')});C.dirty=1;bar();return}if(v=='stone'||v=='quick'){const me=C.u.find(u=>u.id=='p'+C.sel);if(!me||me.dead)return;S.pot[v]--;SND.fx(v=='stone'?'stone':'drink');if(v=='stone'){me.fx.stone=20;ft(me,'stoneskin','#ffd27a')}else{me.fx.haste=15;ft(me,'quickened','#ffd27a')}bar();return}if(C.pend==v){C.pend=null;unpend()}else{if(!C.pend){C.wasP=C.paused;C.paused=true}C.pend=v}bar()},
 ward:v=>invoke(v),
 abil:()=>{const C=S.combat,me=C.u.find(u=>u.id=='p'+C.sel),ab=abilOf(S.party[C.sel]);if(!me||me.dead||me.acd>0)return;if(ab.k=='self'){useAbil(me);bar();return}if(C.pend=='ab'){C.pend=null;unpend()}else{if(!C.pend){C.wasP=C.paused;C.paused=true}C.pend='ab'}bar()},
 hold:()=>{const C=S.combat,me=C.u.find(u=>u.id=='p'+C.sel),c=S.party[C.sel];if(!me)return;me.hold=!me.hold;c.hold=me.hold;if(me.hold){me.dest=null;me.tgt=null}ft(me,me.hold?'holding':'free to engage','#cfc6b0');bar()},
 flee:()=>{const C=S.combat,r=check('guile',8);if(r.ok){C.u.filter(u=>u.side=='p').forEach(u=>{S.party[u.ci].hp=Math.max(1,u.hp)});C.over='fled';C.msg=r.s+' The company slips away.';bar();side()}else{C.flee=false;ft(C.u.find(u=>u.id=='p'+C.sel)||C.u[0],'cut off!','#ff8a7a');bar()}},
 cdone:()=>{const C=S.combat;S.combat=null;
  if(C.over=='lose'){S.view='end';S.ended='lose'}else if(C.final&&C.over=='win'&&C.act<2){S.view='end';S.ended='win'}else cont(C.over=='fled'&&/^ev:/.test(C.then)?'map':C.then);
  render()},
 build:()=>{S.build=S.build||(S.party?S.party.map(c=>({name:c.name,origin:c.origin,paths:[...c.paths]})):DEF.map(d=>({name:d.name,origin:d.origin,paths:[...d.paths]})));S.prev=S.view=='build'?S.prev:S.view;S.view='build';render()},
 addp:v=>{const[i,k]=v.split(':');const P=S.build[i].paths;if(P.length<4&&P.filter(p=>p==k).length<2)P.push(k);delete S.buildErr;render()},
 rmp:v=>{const[i,j]=v.split(':');S.build[i].paths.splice(+j,1);render()},
 rnd:()=>{const ns=[...NAMES].sort(()=>Math.random()-.5);S.build=S.build.map((b,i)=>({name:ns[i],origin:pick(Object.keys(ORIG)),paths:(()=>{const P=[];const n=R(2,4);while(P.length<n){const k=pick(PK);if(P.filter(x=>x==k).length<2)P.push(k)}return P})()}));delete S.buildErr;render()},
 cancelb:()=>{delete S.buildErr;if(S.fresh){S.view='title';S.build=null;render();return}S.view=S.prev&&S.prev!='end'&&S.prev!='build'&&S.prev!='title'?S.prev:'map';S.build=null;render()},
 play:()=>{delete S.fresh;S.view='event';S.event={id:'intro'};render()},
 begin:()=>{if(S.build.some(b=>!b.paths.length)){S.buildErr='Every companion needs at least one trade. Pick one with the + buttons.';render();return}delete S.buildErr;const used=S.build.map(b=>b.name.trim());const sp=S.build.map((b,i)=>({name:b.name.trim()||NAMES.find(n=>!used.includes(n))||'Ash',origin:b.origin,paths:b.paths}));sp.forEach(s=>used.push(s.name));newGame(sp);try{localStorage.removeItem(KEY+'-town')}catch(e){}render()},
 snd:()=>{SND.toggle();render()},
 menu:()=>{const m=$('menu'),o=m.hidden;m.hidden=!o;$('hb-menu').setAttribute('aria-expanded',o);$('menuver').textContent='Version '+VERSION},
 menuhelp:()=>{const h=$('menuhelp');h.hidden=!h.hidden;h.innerHTML='<p><b>The goal</b> is shown under the title. The arrow line says what to do next.</p><p><b>Map:</b> pick a lit road to travel. Each day on the road eats one provision per companion.</p><p><b>Towns:</b> rest at the Inn to heal, buy gear and food at the Market, take paid work from the Notice board.</p><p><b>Battles</b> start paused. Tap a companion, then a foe to attack or the ground to move. The gold button is their special move. All attack sends everyone in.</p><p><b>Brewing</b> turns herbs into potions once you have some.</p><p>The game saves itself.</p>'},
 goside:()=>{$('menu').hidden=true;$('side').scrollIntoView({behavior:'smooth'})},
 golog:()=>{$('menu').hidden=true;const l=document.querySelector('#side .log');(l||$('side')).scrollIntoView({behavior:'smooth'})},
 load:()=>{let t=null;try{t=JSON.parse(localStorage.getItem(KEY+'-town'))}catch(e){}if(!t||!t.party){newGame(DEF);render();return}const kv=S&&S.var;S=t;migrate();if(kv)S.var=kv;const again=S.lastLoss&&S.day-S.lastLoss<=8,lost=Math.max(0,Math.min(Math.floor(S.gold*(again?.25:.5)),S.gold-20)),f0=S.food;S.gold-=lost;S.food=Math.max(Math.min(f0,8),Math.floor(f0/2));S.day+=3;S.lastLoss=S.day;S.party.forEach(c=>c.hp=Math.max(1,Math.floor(c.max*.4)));S.view=PL[S.loc].t=='town'?'town':'map';S.town='home';S.combat=null;S.stats=S.stats||{};S.stats.losses=(S.stats.losses||0)+1;log(`Villagers drag the company back to ${PL[S.loc].n}. Three days lost to fever, ${lost} gold${f0>S.food?` and ${f0-S.food} provisions`:''} gone, and everyone is badly hurt.${again?' The villagers take less this time; they can see you have little left.':''}`);checkpoint();render()}};
document.addEventListener('pointerdown',()=>{if(SND.on)SND.init()},true);
document.addEventListener('click',e=>{if(SND.on)SND.init();const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const f=A[b.dataset.a];if(f){e.preventDefault();if(!/^(cpause|ch|set|snd)$/.test(b.dataset.a))SND.fx('ui');f(b.dataset.v)}});
document.addEventListener('keydown',e=>{
 if(SND.on)SND.init();
 if(e.target.matches('input,select,textarea'))return;
 const el=e.target.closest&&e.target.closest('.pc');if(el&&(e.key=='Enter'||e.key==' ')){e.preventDefault();A.card(el.dataset.v);return}
 if(S&&S.view=='combat'&&S.combat&&!S.combat.over){
  if(e.key==' '){e.preventDefault();A.cpause()}
  if(/^[1-4]$/.test(e.key)&&S.party[+e.key-1])A.csel(+e.key-1);
  if(e.key=='q'||e.key=='Q')A.abil();
  if(e.key=='h'||e.key=='H')A.hold();
  if(e.key=='Escape'){S.combat.pend=null;unpend();bar()}}});
document.addEventListener('input',e=>{const t=e.target;if(t.id&&t.id.startsWith('bn'))S.build[+t.dataset.i].name=t.value});
document.addEventListener('change',e=>{const t=e.target;if(t.id&&t.id.startsWith('bo')){S.build[+t.dataset.i].origin=t.value;render()}if(t.id=='ba')S.ba=t.value;if(t.id=='bb')S.bb=t.value});
document.addEventListener('click',e=>{
 const cv=e.target.closest('#cv');if(!cv||!S.combat||S.combat.over)return;
 const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*W,y=(e.clientY-r.top)/r.height*H,C=S.combat;
 const near=C.u.filter(u=>!u.dead).map(u=>({u,d:Math.hypot(u.x-x,u.y-.05-y)})).filter(o=>o.d<.75).sort((a,b)=>a.d-b.d),foe=near.find(o=>o.u.side=='e'),ally=near.find(o=>o.u.side=='p');
 const hu=C.pend=='heal'?ally?.u:(ally&&ally.d<.3&&(!foe||ally.d<foe.d))?ally.u:foe?foe.u:ally?.u;
 if(C.pend){usePend(x,y,hu);return}
 if(hu&&hu.side=='p'){C.sel=hu.ci;if(C.tut==1&&C.sel==tutIdx())C.tut=2;bar();return}
 const me=C.u.find(u=>u.id=='p'+C.sel);if(!me||me.dead)return;
 if(hu){me.tgt=hu.id;me.dest=null;C.mark={x:hu.x,y:hu.y,t:.5,c:'#e2452f'};if(C.tut==2&&C.sel==tutIdx()){C.tut=3;bar()}}else{me.dest={x,y};me.tgt=null;C.mark={x,y,t:.5,c:'#efe6d3'}}});

function start(d){
 if(d&&d.party)S=d;
 else{try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&s.party)S=s}catch(e){}if(!S){newGame(DEF);S.fresh=1;S.view='title'}}
 const fresh=!S.var;migrate();if(fresh)save();render()}
