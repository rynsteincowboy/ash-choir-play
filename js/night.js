/* ---------- v1.56: night in town ---------- */
/* Wait for dark in the square. At night the market shuts, the inn gets loud, and a fence works the back alley. */
TW.alley={x:522,y:236,n:'Back alley',ic:'\ud83c\udf19'};
const PASSWORD='The grey crow sings at midnight';
TOPIC.fence={n:'night work',any:'I don\u2019t know anything about that.',inn:`*leans close* After dark, there\u2019s a man in the back alley who buys and sells what the market won\u2019t. Tell him: \u201c${PASSWORD}.\u201d You didn\u2019t hear it from me.`,smith:'Ask the innkeeper. Innkeepers hear everything.'};
TOPIC.work.teach=(TOPIC.work.teach||[]).concat(['fence']);
/* the square: wait for dark, or for morning */
A.night=()=>{S.night=1;S.talk=null;log('You wait in the square until the lamps are lit. The town feels different after dark.');render()};
A.dawn=()=>{if(typeof passDays=='function')passDays(1);else{S.day++;payday();S.food=Math.max(0,S.food-S.party.length)}S.night=0;S.alley=null;log('You doze on a bench by the well until dawn (one provision each). Everyone wakes stiff and cold.');render()};
{const _r=A.rest;A.rest=()=>{S.night=0;S.alley=null;_r()}}
{const _t=travel;travel=function(){S.night=0;S.alley=null;return _t.apply(this,arguments)}}
{const _ts=twScene;twScene=function(){let h=_ts();if(!S.night)return h;const i=h.lastIndexOf('</svg>');return h.slice(0,i)+twLabel('alley',TW.alley.n,!S.flags.alleyV)+h.slice(i)}}
{const _ta=twArt;twArt=function(){const o=_ta.apply(this,arguments);if(!S.night)return o;
 const glow=[[92,140],[146,140],[92,170],[146,170],[290,116],[565,252]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="16" fill="#ffb347" opacity=".35"/><circle cx="${x}" cy="${y}" r="5" fill="#ffd27a"/>`).join('');
 const stars=[[40,20],[120,12],[210,30],[330,10],[470,22],[560,14],[260,50]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.6" fill="#fff" opacity=".8"/>`).join('');
 return o+`<rect width="600" height="400" fill="#0a1226" opacity=".62"/>${stars}<circle cx="70" cy="34" r="16" fill="#f4ecd0"/><circle cx="76" cy="30" r="14" fill="#0a1226" opacity=".62"/>${glow}<path d="M500 226h70v34h-70z" fill="#120c08"/><circle cx="522" cy="222" r="12" fill="#ffb347" opacity=".45"><animate attributeName="opacity" values=".45;.2;.45" dur="2.2s" repeatCount="indefinite"/></circle>`}}
{const _g=twGo;twGo=function(k){if(k!='alley')return _g(k);twWalk({x:TW.alley.x,y:TW.alley.y+46},()=>{S.flags.alleyV=1;S.view='event';S.event={id:'alley'};render()})}}
{const _vt=vTown;vTown=function(){let h=_vt();const tab=S.town||'home';
 if(tab=='home'&&S.flags.tut){const btn=S.night?`<button data-a="dawn">\u2600 Wait for morning (bench, 1 provision each)</button><span class="mute small">or rest at the <b>Inn</b></span>`:`<button data-a="night">\ud83c\udf19 Wait for night</button><span class="mute small">Some people only come out after dark.</span>`;
  const i=h.indexOf('<div class="tabs twtabs">');if(i>=0)h=h.slice(0,i)+`<div class="row nightrow">${btn}</div>`+h.slice(i)}
 if(S.night&&tab=='market'){const i=h.indexOf('<div class="tabs twtabs">');const j=i>=0?h.indexOf('</div>',i)+6:-1;if(j>0)h=h.slice(0,j)+`<div class="card"><p>\ud83c\udf19 The stalls are shuttered and chained for the night. A cat sleeps on the smith\u2019s anvil. Come back in the morning.</p></div>`}
 if(S.night&&tab=='inn'&&!h.includes('data-a="eaves"')){const i=h.indexOf('<div class="tabs twtabs">');const j=i>=0?h.indexOf('</div>',i)+6:-1;if(j>0&&!S.talk)h=h.slice(0,j)+`<div class="card nightc"><p>\ud83c\udf19 The common room is loud tonight. In the corner, two men in grey cloaks drink nothing and talk in whispers.</p><div class="row"><button data-a="eaves" ${S.flags['eav_'+S.loc]?'disabled':''}>${S.flags['eav_'+S.loc]?'They have gone':'Listen in (Guile)'}</button></div></div>`+h.slice(j)}
 return h}}
/* the smith is asleep at night */
{const _tk=A.talk;A.talk=w=>{if(S.night&&w=='market'){toast('The smith\u2019s shutters are closed. Snoring comes from inside.','look');return}_tk(w)}}
/* listening in at the inn */
A.eaves=()=>{if(S.flags['eav_'+S.loc])return;S.flags['eav_'+S.loc]=1;S.view='event';S.event={id:'eaves'};render()};
const SECRETS=[()=>!S.bells.tower&&['Sentinel Tower','\u201c\u2026the ringers at the Tower change watch at dusk. Come at night and half of them are asleep.\u201d'],
 ()=>!S.bells.dmill&&['the Drowned Mill','\u201c\u2026the millers hate fire. One flask and they forget what they were doing.\u201d'],
 ()=>!S.bells.barrow&&['Old Barrow','\u201c\u2026the wight at the Barrow? The Ferryman\u2019s name makes it flinch. Bring a priest.\u201d'],
 ()=>['Greywater Abbey','\u201c\u2026the Cantor\u2019s bell mends his choir. Kill the singers first and his bell has nobody to mend.\u201d'],
 ()=>['Smugglers\u2019 Cave','\u201c\u2026Red Hask is late with the blades again. The Cantor won\u2019t wait much longer.\u201d']];
function secret(){S.heardS=S.heardS||[];const L=SECRETS.map(f=>f()).filter(Boolean),u=L.filter(s=>!S.heardS.includes(s[1]));const s=u.length?u[0]:L[0];S.heardS.push(s[1]);return s}
EV.eaves=()=>({t:'Grey cloaks in the corner',x:'You take the next table and pretend to be very interested in your soup.',c:[
 ['Listen carefully (Guile)',()=>{const r=check('guile',8);if(r.ok){const s=secret();log(`Rumour: overheard at the inn about ${s[0]}.`);deed('eav_'+S.loc,2,'Overheard the Choir\u2019s men');outcome(r.s+` You catch a few words. ${s[1]} Then they pay and leave. (${s[0]} is pinned on your map.)`,'town')}
  else outcome(r.s+' A chair scrapes. One of them looks straight at you, and they leave without a word. You hear nothing useful.','town')}],
 ['Buy them a drink and chat (Speech)',()=>{const r=check('speech',10);if(r.ok){const s=secret();log(`Rumour: overheard at the inn about ${s[0]}.`);S.gold=Math.max(0,S.gold-2);outcome(r.s+` Two ales loosen their tongues. ${s[1]} (${s[0]} is pinned on your map.)`,'town')}
  else fight(['cult','cult'],'alley','town',{flee:1})}],
 ['Leave them be',()=>{S.view='town';render()}]]});
/* the back alley */
EV.alley=()=>{const known=S.flags.fenceOk;return {t:'The back alley',x:known?'The hooded man nods at you. \u201cBack again. What\u2019ll it be?\u201d':'Between two warehouses, a hooded man leans in a doorway with a lantern turned low. \u201cLost, are we?\u201d',c:known?[
 [`Buy two Choke smoke flasks (12 gold)`,()=>{S.gold-=12;S.pot.smoke=(S.pot.smoke||0)+2;outcome('He hands over two clay flasks stoppered with wax. \u201cDon\u2019t breathe in.\u201d','ev:alley')},S.gold<12],
 ['Buy a secret (5 gold)',()=>{S.gold-=5;const s=secret();log(`Rumour: the fence\u2019s secret about ${s[0]}.`);outcome(`He counts the coins twice. ${s[1]} (${s[0]} is pinned on your map.)`,'ev:alley')},S.gold<5],
 [S.flags.heist?'The silver job (done)':'\u201cGot any work?\u201d',()=>{S.view='event';S.event={id:'heist'};render()},!!S.flags.heist],
 ['Back to the square',()=>{S.view='town';S.town='home';render()}]]:[
 ...((S.topics||[]).includes('fence')?[[`Say: \u201c${PASSWORD}.\u201d`,()=>{S.flags.fenceOk=1;deed('fence',2,'Learned the password');outcome('He lifts the lantern and looks you over. \u201cWell. Somebody talks too much at the inn. What do you need?\u201d','ev:alley')}]]:[]),
 ['Talk like a cutpurse (Guile)',()=>{const r=check('guile',11);if(r.ok){S.flags.fenceOk=1;outcome(r.s+' You drop the right words and he grins. \u201cOne of us, then. What do you need?\u201d','ev:alley')}else outcome(r.s+' \u201cNever seen you. Go away.\u201d The lantern goes dark. (Maybe someone at the inn knows the password. Try asking about work.)','town')}],
 ['Back to the square',()=>{S.view='town';S.town='home';render()}]]}};
EV.heist=()=>({t:'The Choir\u2019s silver',x:'\u201cThe Choir keeps a strongbox in the chandler\u2019s back room: church silver, for buying blades. Bring it to me, I take a third. Tonight, mind.\u201d\n\nThe chandler\u2019s shop is dark. A chorister dozes on a stool by the back door.',c:[
 ['Sneak past the guard (Guile)',()=>{S.flags.heist=1;const r=check('guile',10);if(r.ok){S.gold+=40;deed('heist',3,'Robbed the Choir, quietly');outcome(r.s+' You step over his feet, lift the strongbox and are gone. Your share is 40 gold, and the Choir is short of blades.','town')}else{S.flags.heistF=1;fight(['cult','cult','cultbow'],'alley','town',{flee:1})}}],
 ['Pick the front lock (Lore)',()=>{S.flags.heist=1;const r=check('lore',11);if(r.ok){S.gold+=40;deed('heist',3,'Robbed the Choir, cleverly');outcome(r.s+' Old lock, simple wards. It clicks open, and the strongbox is lighter than you hoped but still worth 40 gold to you.','town')}else{fight(['cult','cult','cultbow'],'alley','town',{flee:1})}}],
 ['Knock the guard out and take it',()=>{S.flags.heist=1;S.flags.heistF=1;fight(['cult','cult','cultbow'],'alley','town',{flee:1})}],
 ['Not tonight',()=>{S.view='event';S.event={id:'alley'};render()}]]});
/* a fight after a botched heist still pays */
{const _e=endCombat;endCombat=function(win){const C=S.combat,h=S.flags.heistF&&C&&C.terr=='alley'&&S.night;const r=_e.apply(this,arguments);if(win&&h){S.flags.heistF=0;S.gold+=30;C.msg+=' In the chandler\u2019s back room you find the strongbox: your share is 30 gold.'}return r}}
{const _nh=nextHint;nextHint=function(){const t=_nh();if(S.night&&S.view=='town')return 'It is night. The market is shut, the inn is busy, and someone waits in the <b>Back alley</b>. Wait for morning or rest at the inn when you are done.';return t}}
