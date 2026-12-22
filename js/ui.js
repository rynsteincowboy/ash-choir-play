/* ---------- what a new player sees: title screen, "next" hints, on-screen news ---------- */
const TOUCH=matchMedia('(pointer:coarse)').matches||navigator.maxTouchPoints>0||innerWidth<760;
function pickNew(L){S.heard=S.heard||[];const u=L.filter(x=>!S.heard.includes(x)),t=pick(u.length?u:L);S.heard.push(t);if(S.heard.length>40)S.heard.shift();return t}
/* log lines written since the screen was last drawn */
function newsLines(){const n=Math.max(0,Math.min(5,(S._ln||0)-(S._lm||0)));return S.log.slice(0,n).filter(l=>!/^Battle:/.test(l)).reverse()}
const newsBox=()=>{const L=newsLines();return L.length?`<div class="news">${L.map(l=>`<p>${esc(l)}</p>`).join('')}</div>`:''};

function vTitle(){
 return `<div class="title">${scene('intro')}<div class="ttext"><h2>The Ash Choir</h2>
 <p class="hook">Someone is ringing bells that turn the harvest to ash. Lead four companions across a painted land, break the bells, and find out who made them.</p>
 <div class="tbtns"><button class="pri big" data-a="play">Play</button><button data-a="build">Make my own company</button></div>
 <p class="small mute">Play starts the story at once with four ready-made companions: a soldier, a hunter, a priest and a thief. You can also build your own. Three acts, several hours. Your game saves itself.</p><p class="tver">Version ${VERSION}</p></div></div>`}

/* one line telling the player what to do next */
function nextHint(){
 const hurt=S.party.filter(c=>c.hp<c.max*.45).length,town=S.view=='town',n=S.party.length;
 if(hurt>=2)return town?'Your company is badly hurt. Rest at the <b>Inn</b> before the next fight.':'Your company is badly hurt. Find a town and rest at the inn before the next fight.';
 if(S.food<n*2)return town?(S.night?'Provisions are low, and the market is shut until morning. Rest at the <b>Inn</b>, then buy provisions at the <b>Market</b>.':'Provisions are low. Buy some at the <b>Market</b> before you travel.'):'Provisions are low. Buy more in the next town, or the company will go hungry.';
 if(S.act>=3){if(S.flags.a3_done)return 'The story is over. Keep exploring, or take bounties from the notice boards.';return `Go to the <b>Drowned Cathedral</b>, north of the Drowned Mill. ${daysLeft()} days to midwinter.`}
 if(S.act==2){if(S.region!='fells')return 'Cross the <b>Greymoot Pass</b>, two days east of Greywater Abbey, into the Cinder Fells.';
  if(clues()>=3)return (S.flags.a2_fstage||0)>=3?'':'Storm the <b>Old Foundry</b>, one day from Emberforge.';
  const tip=!S.clue.agent?'ask about the agent at the inn in <b>Coldwater</b>':!S.clue.mark?'search the archive at <b>St Wenna\u2019s Hospice</b>':!S.clue.ledger?'look at the ledgers in the <b>Emberforge</b> guildhall':!S.clue.convoy?'watch the <b>Slag Road</b> for wagons':'explore the <b>Old Workings</b>';
  return `Find clues to the Founder (${clues()} of 5, you need 3). Try: ${tip}.`}
 if(bellsDone()>=3)return 'All three bells are broken. Storm <b>Greywater Abbey</b>, in the north-east, and face the Ash Cantor.';
 if(!S.flags.tut&&S.view=='map'&&PL[S.loc].t=='town')return 'New here? Tap <b>Enter town</b> and try the <b>Notice board</b> first: its paid work is an easy first fight that teaches you how battles work.';
 if(!S.flags.tut&&town&&S.town=='board'&&S.cb==S.loc)return 'Tap <b>Fight</b> to set out. The fight starts at once.';
 if(!S.flags.tut&&town&&S.town=='board'&&PL[S.loc].b&&!(S.flags['b_'+S.loc]>S.day-5))return `Tap <b>Take the work</b> on \u201c${PL[S.loc].b.n}\u201d. It is an easy first fight that teaches you how battles work. The other notice can wait.`;
 if(!S.flags.tut&&town&&S.flags.tipBoard&&S.town!='board')return 'Your first job: open the <b>Notice board</b> and take the paid work. It teaches you how battles work.';
if(S.day<=2&&S.loc=='harrow'&&town&&!S.flags.b_harrow&&!S.flags.tipBoard)return 'New here? The <b>Notice board</b> has paid work. Then open the map and visit a bell.';
 const left=['barrow','dmill','tower'].filter(b=>!S.bells[b]).map(b=>PL[b].n);
 return `Still ringing: <b>${left.join('</b>, <b>')}</b>. ${town?'Press <b>Leave town</b> to open the map.':'Tap a place on the map to walk there.'}`}
const nextBox=()=>{const t=S.party&&nextHint();return t?`<p class="next">\u279c ${t}</p>`:''};

{const _vt=vTown;vTown=function(){const seenBoard=S.flags.tipBoard;if(S.town=='board')S.flags.tipBoard=1;let h=_vt().replace('<div class="card">','<div class="card">'+newsBox());
 h=`<div class="where"><span class="wl">Town</span>You are in <b>${PL[S.loc].n}</b>. The buttons below are places in town. <b>Leave town</b> opens the map.</div>`+h;
 return focusOne(h,townTargets(seenBoard))}}
/* point at exactly one thing to tap */
function townTargets(seenBoard){const hurt=S.party.filter(c=>c.hp<c.max*.45).length>=2,T=[];
 if(hurt)T.push('data-a="rest"','data-a="tab" data-v="inn"');
 if(S.food<S.party.length*2&&!hurt)T.push(...(S.night?['data-a="rest"','data-a="tab" data-v="inn"','data-a="dawn"']:['data-a="food"','data-a="tab" data-v="market"']));
 if(!S.flags.tut)T.push('data-a="bounty"','data-a="cbask"','data-a="acceptq"',...(seenBoard&&S.town=='board'?[]:['data-a="tab" data-v="board"']));
 T.push('data-a="map">Leave town');return T}
function focusOne(h,T){for(const t of T){const i=h.indexOf(t);if(i<0)continue;const j=h.lastIndexOf('<button',i);if(j<0)continue;const seg=h.slice(j,i);if(/disabled/.test(h.slice(j,h.indexOf('>',i))))continue;return h.slice(0,j)+'<button data-focus="1"'+h.slice(j+7)}return h}
{const _vm=vMap;vMap=function(){const here=PL[S.loc];let h=_vm().replace('<div class="card panel">','<div class="card panel">'+newsBox());
 h=`<div class="where"><span class="wl">Map</span>You are at <b>${here.n}</b>. To travel, tap a numbered circle on a red road (the number is days of travel)${here.t=='town'?', or tap <b>Enter town</b> below to go back in':''}.</div>`+h;
 return S.mapSel?focusOne(h,['data-a="set"']):h}}
let RN=0;{const _r=render;render=function(){RN++;_r();if(S){S._lm=S._ln;drawGoal()}}}
/* the goal and the next step, always at the top */
function goalText(){if(S.act>=3)return S.flags.a3_done?'The Marches are free. Explore, or take bounties from the notice boards.':`Stop the Founder at the Drowned Cathedral before midwinter (<b>${daysLeft()}</b> days left).`;
 if(S.act==2){const n=clues(),st=S.flags.a2_fstage||0;return S.region!='fells'&&!S.flags.a2_crossed?'Cross the Greymoot Pass into the Cinder Fells.':n<3?`Find out who made the bells. Gather clues: <b>${n}</b> of 5 found (any 3 show the way).`:st>=3?'Act 2 is done.':'Storm the foundry above Emberforge.'}
 if(S.won)return 'The bells are silent.';const d=bellsDone();return d<3?`Break the three cursed bells (<b>${d}</b> of 3), then defeat the Ash Cantor at Greywater Abbey.`:'All three bells are broken. Go to <b>Greywater Abbey</b> and defeat the Ash Cantor.'}
function drawGoal(){const el=$('goal');if(!el)return;const on=S.party&&!S.fresh&&['map','town','event'].includes(S.view);el.hidden=!on;if(!on)return;const n=nextHint();
 el.innerHTML=`<div class="gb"><div><span class="gl">Goal</span>${goalText()}</div>${n?`<div class="nx">\u279c ${n}</div>`:''}</div>`}
document.addEventListener('click',e=>{const m=$('menu');if(!m||m.hidden)return;const b=e.target.closest('[data-a]');if(e.target.closest('#hb-menu'))return;if(e.target.closest('#menu')&&b&&b.dataset.a=='menuhelp')return;if(e.target.closest('#menu')&&!b)return;setTimeout(()=>{m.hidden=true;$('hb-menu').setAttribute('aria-expanded','false')},0)},true);

/* Hedda waits in the Wick if you said "not tonight" */
PL.varn.spots=()=>S.q.doors==1?[['q_doors','The Wick (Hedda)']]:[];
/* the companion the first-fight lesson asks you to tap: the first archer, else the first companion */
function tutIdx(){const i=S.party.findIndex(c=>WEAP[c.weapon]&&WEAP[c.weapon].r>2);return i<0?0:i}
/* a plain opening line for fights that start with no story before them */
function foeLine(foes){const m={};foes.forEach(f=>{const n=FOE[f]?FOE[f].n:f;m[n]=(m[n]||0)+1});const W=['','one','two','three','four','five','six','seven','eight'];
 const pl=n=>/dead$|men$/.test(n)?n:/man$/.test(n)?n.replace(/man$/,'men'):n.replace(/olf$/,'olves').replace(/([^s])$/,'$1s');
 const parts=Object.entries(m).map(([n,k])=>FOE_BOSS(n)||/^([A-Z][a-z’']*\s)+[A-Z]/.test(n)?n:k>1?(W[k]||k)+' '+pl(n.toLowerCase()):art(n.toLowerCase()));
 const s=parts.length>1?parts.slice(0,-1).join(', ')+' and '+parts[parts.length-1]:parts[0];return s.charAt(0).toUpperCase()+s.slice(1)+(foes.length>1?' come at you!':' comes at you!')}
const FOE_BOSS=n=>/^The /.test(n);
Object.assign(PL.oak,{ly:8,lx:26,la:'start'});
/* each bell guard has one trick to answer */
VAR.barrow.forEach(v=>{v.x+=' A barrow wight leads them. It can call the fallen back up, so cut it down first.'});
VAR.dmill.forEach(v=>{const i=v.f.indexOf('cult');if(i>=0)v.f[i]='ringer';else v.f.push('ringer');v.x+=' At the back a ringer swings a handbell. While he rings, every foe is harder to hurt.'});
VAR.tower.forEach(v=>{const i=v.f.indexOf('cult');if(i>=0)v.f[i]='shield';v.x+=' A shield-bearer in heavy plate holds the stair. Ordinary blows barely dent him; special moves do.'});
/* breaking a bell is a big moment */
SCENE.bellbroke=()=>sky('ash','bb')+`<defs><radialGradient id="bbg"><stop offset="0" stop-color="#ffe6a8" stop-opacity=".9"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient></defs>
<circle cx="300" cy="235" r="170" fill="url(#bbg)"/>`+[...Array(14)].map((_,i)=>{const a=i/14*6.283;return `<path d="M300 235L${(300+Math.cos(a)*400).toFixed(0)} ${(235+Math.sin(a)*400).toFixed(0)}" stroke="#ffe6a8" stroke-opacity=".22" stroke-width="${i%2?6:12}"/>`}).join('')+
`<path d="M0 380V300q150-24 300-10t300 6v84z" fill="#2a2420"/>
<g transform="translate(250 286) rotate(-24)"><path d="M-46 0q4-62 46-74v74z" fill="#8a6a3a" stroke="#2a2119" stroke-width="3"/><path d="M-30 -10q4-40 24-52" stroke="#c9a46a" stroke-width="4" fill="none"/></g>
<g transform="translate(352 290) rotate(28)"><path d="M46 0q-4-62-46-74l8 20l-10 16l8 14l-6 24z" fill="#7a5a30" stroke="#2a2119" stroke-width="3"/></g>
<path d="M300 220l-10 22l14 6l-8 26" stroke="#1a1410" stroke-width="5" fill="none"/>`+
[[220,300],[380,306],[300,312],[270,296],[338,300]].map(([x,y],i)=>`<path d="M${x} ${y}l${6+i} -${4+i}l${3+i} ${7}z" fill="#9a7a44"/>`).join('');
EV.bellbroke=()=>{const b=S.flags.lastBell,n=PL[b]?PL[b].n:'the bell',d=bellsDone();
 if(S.flags.bbFor!==b){S.flags.bbFor=b;const said=S.flags.bbSaid||[],alive=S.party.filter(c=>c.hp>0),pool=alive.filter(c=>!said.includes(c.name));S.flags.bbWho=(pool.length?pick(pool):pick(alive.length?alive:S.party)).name;S.flags.bbSaid=[...said,S.flags.bbWho]}
 const who=S.flags.bbWho||S.party[0].name;
 const L={barrow:`"Listen," says ${who}. "Nothing. Just wind." Down in the barrow, the dead lie still at last.`,dmill:`${who} watches the halves of the bell sink into the black pond. "Let the fish have it." The mill wheel creaks to a stop.`,tower:`${who} kicks a shard of bronze down the tower stair and listens to it fall. "That one won't ring again."`};
 const lines=[L[b]||`${who} lets out a long breath. "One less hymn for the Choir."`];
 const left=['barrow','dmill','tower'].filter(k=>!S.bells[k]).map(k=>PL[k].n);
 return {t:`The bell of ${n} is broken!`,x:`With a crack like thunder the bell splits in two, and its hymn dies in the air.\n\n${pick(lines)}\n\n<b style="font-size:1.25em;color:#ffd27a">Bells silenced: ${d} of 3</b>${S.flags.lastBellIng?` \u00b7 you also find 2 ${ING[S.flags.lastBellIng]} (for brewing potions)`:''}\n\n`+(d>=3?'All three bells are broken. The gate of <b>Greywater Abbey</b> stands open. The Ash Cantor is waiting.':`${n} is crossed off on your map. Still ringing: <b>${left.join('</b> and <b>')}</b>.`),c:[['Onward',()=>{SND.fx('chime');cont('map')}]]}};
INDOOR.bellbroke=0;
/* special foes look different on the field and wear a name tag */
const TAG={ringer:'Ringer',shield:'Shield-bearer',wight:'Wight'};
const SPEC={
 shield:(g,u,ts)=>{g.save();g.scale(1.35,1.35);g.fillStyle='#9aa2a8';g.strokeStyle='#22262a';g.lineWidth=.02;
  g.beginPath();g.moveTo(.06,-.24);g.lineTo(.3,-.24);g.lineTo(.3,.04);g.quadraticCurveTo(.18,.24,.06,.04);g.closePath();g.fillStyle='#7d868d';g.fill();g.stroke();
  g.strokeStyle='#c9a46a';g.lineWidth=.035;g.beginPath();g.moveTo(.18,-.2);g.lineTo(.18,.12);g.moveTo(.09,-.1);g.lineTo(.27,-.1);g.stroke();g.restore()},
 ringer:(g,u,ts)=>{g.save();const a=Math.sin(ts/140)*.6;g.translate(.3,-.12);g.scale(1.7,1.7);g.rotate(a);g.strokeStyle='#4a3a22';g.lineWidth=.03;g.beginPath();g.moveTo(0,.12);g.lineTo(0,.02);g.stroke();
  g.fillStyle='#e8c060';g.strokeStyle='#5a4420';g.lineWidth=.015;g.beginPath();g.moveTo(-.07,-.02);g.quadraticCurveTo(-.07,-.13,0,-.14);g.quadraticCurveTo(.07,-.13,.07,-.02);g.closePath();g.fill();g.stroke();g.restore();
  g.save();g.strokeStyle='#ffd27a';g.lineWidth=.02;for(let i=0;i<2;i++){const ph=((ts/700)+i*.5)%1;g.globalAlpha=(1-ph)*.8;g.beginPath();g.arc(.3,-.3,.12+ph*.25,-2.4,-.7);g.stroke()}g.restore()},
 wight:(g,u,ts)=>{g.save();g.globalAlpha=.25+.12*Math.sin(ts/300);g.fillStyle='#9fd4ff';g.beginPath();g.ellipse(0,-.1,.32,.48,0,0,7);g.fill();g.globalAlpha=1;
  g.fillStyle='#d9c27a';g.strokeStyle='#5a4a20';g.lineWidth=.015;g.beginPath();g.moveTo(-.09,-.44);g.lineTo(-.09,-.53);g.lineTo(-.045,-.48);g.lineTo(0,-.56);g.lineTo(.045,-.48);g.lineTo(.09,-.53);g.lineTo(.09,-.44);g.closePath();g.fill();g.stroke();g.restore()}};
const DIES={ringer:'The ringer falls and the handbell goes quiet. His friends are no longer shielded!',shield:'The shield-bearer goes down!',wight:'The wight crumbles. The dead will not rise again.'};
const TIP={cantor:'<b>Watch the Cantor\u2019s bell.</b> Every few seconds it tolls: it hurts your company and heals his choristers. Cut the choristers down fast, then all go for the Cantor.',clapper:'<b>Watch the Clapper.</b> Its toll hits everyone near it. Fight it from the cool side of the channels and keep archers back.',founder3:'<b>Cut the hangers!</b> When every hanger is cut the Great Bell falls. Arrows barely scratch the chains: send fighters up, and kill the Founder or be quick.',ringer:'<b>Watch the Ringer</b> (gold bell, at the back). While he rings, his friends are hard to hurt. Tap an archer, then tap him.',
 shield:'<b>Watch the Shield-bearer</b> (big shield). Normal hits barely dent him. Use a gold special move on him, like Aimed shot.',
 wight:'<b>Watch the Wight</b> (crown, blue glow). It brings fallen dead back up. Tap your fighters, then tap the Wight to take it down first.'};
{const _f=fight;fight=function(...a){const r=_f(...a);const C=S.combat;if(C){const sp=C.u.filter(u=>TAG[u.f]);const rg=C.u.find(u=>u.f=='ringer');if(rg)rg.x=13.1;for(const sp1 of sp){const m=C.u.filter(u=>u.side=='e').sort((a,b)=>Math.abs(a.y-H/2)-Math.abs(b.y-H/2))[0];if(m&&m!==sp1){const t=m.y;m.y=sp1.y;sp1.y=t}}const bs=C.u.find(u=>u.boss&&TIP[u.f]);if(sp.length){C.tip=TIP[sp[0].f];C.tipU=sp[0].id}else if(bs){C.tip=TIP[bs.f];C.tipU=bs.id}if(C.tip&&document.getElementById('cbar'))bar()}return r}}
/* Hedda: rest before going into the Wick if the company is hurt */
{const _q=EV.q_doors;EV.q_doors=()=>{const e=_q(),hurt=S.party.some(c=>c.hp<c.max*.6),cost=4*S.party.length;
 if(hurt&&e.c){e.c.splice(1,0,[`Rest at the inn first, then go in tomorrow night (${cost} gold)`,()=>{S.gold-=cost;S.day++;payday();S.party.forEach(c=>c.hp=c.max);log('You rest a night and a day at the inn. Hedda waits, not patiently.');S.flags.doorsSeen=1;fight(['cult','cutpurse','cutpurse','cultbow'],'alley','town',{q:'doors',reward:20})},S.gold<cost]);e.x+=' Your company is hurt. Hedda can wait one more night if you need to rest.'}return e}}
document.addEventListener('toggle',e=>{if(e.target.classList&&e.target.classList.contains('brew'))S.brewOpen=e.target.open},true);

/* skill checks: name who tries, say what the skill is, and roll a dice the player taps */
const SKD={blade:'fighting up close, with their best weapon',sword:'fighting with swords and daggers',axe:'fighting with axes',mace:'fighting with maces',spear:'fighting with spears',bow:'shooting',lore:'knowing old books, churches and legends',herb:'plants, healing and brewing',faith:'prayer and the saints',guile:'sneaking, locks and tricks',speech:'talking people round'};
function bestAt(sk){const tk=sk=='speech'?'silver':sk=='herb'?'woodwise':sk=='lore'?'bookish':null,tb=c=>tk&&hasT(c,tk)?2:0;let b=S.party[0];for(const c of S.party)if(c.sk[sk]+tb(c)>b.sk[sk]+tb(b))b=c;return b}
function plainChoice(t){
 t=t.replace(/Share your provisions \((\d+)\)/,(m,n)=>`Share ${n} of your ${S.food} provisions (food)`);
 return t.replace(/\s*\((Lore|Speech|Herbcraft|Guile|Faith|Fighting|Sword|Axe|Mace|Spear|Bow)\)/,(m,nm)=>{const sk=[...Object.keys(SK),'blade'].find(k=>SK[k]==nm),b=bestAt(sk);
  return `<span class="sub">${esc(b.name)} tries, using ${nm} (${SKD[sk]}). ${nm} skill: ${b.sk[sk]} of 10</span>`})}
function recipeHelp(id){const r=REC.find(x=>x.id==id);if(!r)return '';const have=k=>S.ing[k]||0,miss=[r.a,r.b].filter(k=>!have(k)).map(k=>ING[k]);
 return `<div class="rhelp"><h3>\u{1F4DC} You learned a recipe!</h3><p>A <b>recipe</b> tells you which two herbs make a <b>draught</b> (a potion).</p>
 <p><b>${r.n}:</b> ${r.e}</p><p>You need <b>${ING[r.a]}</b> (you have ${have(r.a)}) and <b>${ING[r.b]}</b> (you have ${have(r.b)}). ${miss.length?`Look for ${miss.join(' and ')} at a town <b>Market</b>, or along the road.`:'You have both!'}</p>
 <p>To make it, open <b>Brewing</b> under your Company list. In a fight, tap the draught\u2019s button, then tap a companion (or the spot to throw it).</p></div>`}
{const _ve=vEvent;vEvent=function(){const ev=S.event,pr=ev.roll;
 if(!ev.res)return _ve().replace(/(<button data-a="ch"[^>]*>)([^<]*)(<\/button>)/g,(m,a,t,z)=>a+plainChoice(t)+z);
 if(!pr&&!ev.rec)return _ve().replace('<button class="pri" data-a="cont"','<button class="pri" data-focus="1" data-a="cont"');
 const e=curEvent(),need=pr?pr.diff-pr.base:0;
 const ask=pr?`<div class="rollbox"><p><b>${esc(pr.who)}</b> tries, using <b>${SK[pr.sk]}</b> (${SKD[pr.sk]}). ${esc(pr.who)} needs <b>${pr.diff}</b>.<br><span class="small mute">${pr.parts} = ${pr.base}, so ${need<=1?'any roll will do.':need>10?'only a miracle will do.':`the dice must show <b>${need}</b> or more (it rolls 1 to 10).`}</span></p>`:'';
 const top=`<div class="ev evg">${scene(ev.id)}<div class="evt"><h2 style="font-size:clamp(28px,4vw,40px);margin-top:0">${e.t}</h2><p>${e.x.replace(/\n\n/g,"</p><p>")}</p>`;
 if(pr&&!pr.done)return top+ask+`<button class="die" data-a="roll" data-focus="1"><span class="face">?</span><span>Tap to roll</span></button></div></div></div>`;
 return top+(pr?ask+`<div class="rolled ${pr.ok?'ok':'no'}"><span class="face">${pr.roll}</span><p><b>${esc(pr.who)} needed ${pr.diff} and got ${pr.tot}: ${pr.ok?'success!':'failure.'}</b><br><span class="small mute">${pr.parts} + dice ${pr.roll} = ${pr.tot}</span></p></div></div>`:'')
  +`<p class="res">${esc(ev.res)}</p>${ev.rec&&!S.flags.recTut?recipeHelp(ev.rec):''}<div class="choices"><button class="pri" data-focus="1" data-a="cont" data-v="${ev.next}">Continue</button></div></div></div>`}}
A.roll=()=>{const pr=S.event&&S.event.roll;if(!pr||pr.done||pr.spin)return;pr.spin=1;const f=document.querySelector('.die .face'),b=document.querySelector('.die');if(b)b.classList.add('spin');SND.fx('ui');let n=0;
 const t=setInterval(()=>{if(f)f.textContent=1+Math.floor(Math.random()*10);if(++n>=10){clearInterval(t);pr.done=1;pr.spin=0;SND.fx(pr.ok?'ok':'fail');save();render()}},70)};
{const _c=A.cont;A.cont=v=>{if(S.event&&S.event.rec)S.flags.recTut=1;_c(v)}}
{const _ch=A.ch;A.ch=v=>{S.pendRoll=null;_ch(v);if(S.pendRoll){SND.fx(S.pendRoll.ok?'ok':'fail');S.pendRoll=null}}}
{const _nh=nextHint;nextHint=function(){if(S.view=='event'&&S.event){const ev=S.event;if(!ev.res)return 'Read the story, then tap what you want to do.';if(ev.roll&&!ev.roll.done)return 'Tap the <b>dice</b> to roll.';return 'Read what happened, then tap <b>Continue</b>.'}return _nh()}}
/* hold back chronicle lines during an event until the dice has been rolled, so they don't spoil it */
let HOLD=null;{const _l=log;log=function(...a){if(HOLD)HOLD.push(a);else _l(...a)};window._rawLog=_l}
function flushHold(L){const l=L||HOLD;HOLD=null;if(l)l.forEach(a=>_rawLog(...a))}
{const _ch=A.ch;A.ch=v=>{HOLD=S.view=='event'?[]:null;_ch(v);if(HOLD){const r=S.event&&S.event.roll;if(r&&!r.done&&S.view=='event'){S.event.logs=HOLD;HOLD=null;render()}else flushHold()}}}
{const _r=A.roll;A.roll=()=>{const ev=S.event,pr=ev&&ev.roll;if(pr&&!pr.done&&!pr.spin&&ev.logs){const L=ev.logs;ev.logs=null;const t=setInterval(()=>{if(pr.done){clearInterval(t);flushHold(L);render()}},50)}_r()}}

/* first-time help: wounds and herbs */
function woundHelp(){return `<div class="rhelp"><h3>\u{1FA79} What is a wound?</h3><p>When a companion falls in a fight you win, they get back up with a <b>wound</b>. Each wound lowers their <b>maximum health by 4</b>, so their health bar is shorter. Wounded companions are marked on their card.</p>
 <p><b>To heal it:</b> rest at a town <b>Inn</b> (4 gold for each companion; each night mends one wound per companion), or pay the sisters at a <b>Shrine</b> (15 gold a wound, all mended at once). A devout companion\u2019s prayers sometimes ease a wound on the road.</p>
 <p><b>If you leave it,</b> it stays. A companion can carry up to 3 wounds, and each one makes them easier to knock down.</p></div>`}
function ingHelp(k){const R2=REC.filter(r=>S.known.includes(r.id)&&(r.a==k||r.b==k));return `<div class="rhelp"><h3>\u{1F33F} You found a herb: ${ING[k]}</h3><p><b>Herbs</b> are for brewing <b>draughts</b> (potions you use in a fight). Each recipe mixes two herbs.</p>
 <p>${R2.length?`You know a recipe that uses it: ${R2.map(r=>`<b>${r.n}</b> (${ING[r.a]} + ${ING[r.b]}): ${r.e}`).join(' ')}`:'You don\u2019t know a recipe that uses it yet. Recipes come from people you help, old writings and the hedge-witch at Hollow Oak.'}</p>
 <p>Open <b>Brewing</b> under your Company list to mix herbs. Town <b>Markets</b> sell herbs too.</p></div>`}
const ingIn=t=>Object.keys(ING).find(k=>new RegExp('\\b'+ING[k]+'\\b').test(t||''));
{const _b=bar;bar=function(){_b();const C=S.combat,el=$('cbar');if(!C||!C.over||!el)return;let h='';C.helps=C.helps||[];
 if(C.inj&&C.inj.length&&!S.flags.woundTut){h+=woundHelp();C.helps.push('woundTut')}
 const k=C.over=='win'&&ingIn(C.msg);if(k&&!S.flags.ingTut){h+=ingHelp(k);C.helps.push('ingTut')}
 if(h){const b=el.querySelector('[data-a=cdone]');if(b)b.insertAdjacentHTML('beforebegin',h)}}}
{const _cd=A.cdone;A.cdone=v=>{const C=S.combat;if(C&&C.helps)C.helps.forEach(f=>S.flags[f]=1);_cd(v)}}
{const _ve=vEvent;vEvent=function(){let h=_ve();const ev=S.event;if(ev&&ev.res&&!S.flags.ingTut&&!(ev.rec&&!S.flags.recTut)&&!(ev.roll&&!ev.roll.done)){const k=ingIn(ev.res);if(k){ev.ingK=k;h=h.replace('<div class="choices"><button class="pri" data-focus="1" data-a="cont"',ingHelp(k)+'<div class="choices"><button class="pri" data-focus="1" data-a="cont"')}}return h}}
{const _c=A.cont;A.cont=v=>{if(S.event&&S.event.ingK)S.flags.ingTut=1;if(S.event&&S.event.rec)S.flags.ingTut=1;_c(v)}}
/* while the dice hasn't been rolled, show the company and packs as they were before the choice, so nothing spoils the result */
{const _r=render;render=function(){const ev=S&&S.view=='event'&&S.event,pre=ev&&ev.roll&&!ev.roll.done&&ev.pre;if(!pre)return _r();
 const now={ing:S.ing,known:S.known,gold:S.gold,food:S.food,hp:S.party.map(c=>c.hp)};S.ing=pre.ing;S.known=pre.known;S.gold=pre.gold;S.food=pre.food;S.party.forEach((c,i)=>c.hp=pre.hp[i]);
 try{_r()}finally{S.ing=now.ing;S.known=now.known;S.gold=now.gold;S.food=now.food;S.party.forEach((c,i)=>c.hp=now.hp[i]);save()}}}
{const _ch=A.ch;A.ch=v=>{const pre={ing:{...S.ing},known:[...S.known],gold:S.gold,food:S.food,hp:S.party.map(c=>c.hp)};const id=S.event&&S.event.id;_ch(v);if(S.view=='event'&&S.event&&S.event.roll&&!S.event.roll.done){S.event.pre=pre;render()}}}
/* stop the fight when a companion is about to fall, so there is time to help */
{const _st=step;step=function(dt){_st(dt);const C=S.combat;if(!C||C.over||C.paused||C.tut&&C.tut<5)return;
 const u=C.u.find(u=>u.side=='p'&&!u.dead&&u.hp>0&&u.hp<=u.max*.25&&!u.lowW);if(!u)return;u.lowW=1;C.paused=true;
 C.tip=`${esc(S.party[u.ci].name)} is badly hurt (${u.hp} health)! Tap them, then tap a spot behind your line to pull them back${REC.some(r=>S.pot[r.id]>0)?', or give them a draught':''}. Then press Resume.`;C.tipU=u.id;bar()}}
