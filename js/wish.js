/* ---------- v1.64: companion wishes, unexplored places, curiosities ---------- */
/* ===== Each companion wants one thing. Grant it and they grow. ===== */
const WISH={
 soldier:{t:'Win all three rounds at the Varnholt sparring pit.',ok:()=>(S.pitR||0)>=3,say:'"Three rounds, three wins. The sergeant can put that on my grave. Not soon, mind."'},
 hunter:{t:'See the sea at Saltmere, just once.',ok:()=>!!(S.deeds||{}).visit_salt,say:'"So that\u2019s the sea. It\u2019s bigger than they said. And it smells of fish. I love it."'},
 herbalist:{t:'Know at least three draught recipes.',ok:()=>(S.known||[]).length>=3,say:'"Three recipes. My grandmother knew forty. It\u2019s a start."'},
 scholar:{t:'Solve one of the old puzzles: Thornwick\u2019s stones or Varnholt\u2019s well.',ok:()=>!!S.flags.stonesDone||(S.q.ring||0)>=4,say:'"Do you know how long people have walked past that without looking? Centuries!"'},
 cleric:{t:'Pray at three different shrines.',ok:()=>Object.keys(S.shrines||{}).length>=3,say:'"Three shrines, three wardens listening. I feel lighter. Don\u2019t laugh."'},
 cutpurse:{t:'Rob the Choir of something they\u2019ll miss.',ok:()=>!!(S.deeds||{}).heist||!!S.flags.robbed,say:'"Church silver! I\u2019ll be telling this one until I\u2019m old and nobody believes me."'},
 smith:{t:'Get master work done on your own weapon.',ok:c=>!!c.wq,say:'"Feel the balance on that. That\u2019s what good work feels like."'},
 pedlar:{t:'Meet Pell the pedlar three times. Professional curiosity.',ok:()=>(S.pellN||0)>=3,say:'"He sold me a cow\u2019s tooth, and I\u2019m almost proud of him."'},
 none:{t:'See one of the cursed bells broken.',ok:()=>bellsDone()>=1,say:'"One down. I didn\u2019t think we\u2019d live to see it."'}};
const wishOf=c=>WISH[mainPath(c)]||WISH.none;
function wishCheck(){if(!S.party||!S.flags.tut)return;S.party.forEach(c=>{if(c.wishDone)return;const w=wishOf(c);if(!w.ok(c))return;c.wishDone=1;c.max+=2;c.hp=Math.min(c.max,c.hp+2);
 const best=Object.entries(c.sk).sort((a,b)=>b[1]-a[1])[0][0];if(c.sk[best]<10)c.sk[best]++;deed('wish_'+c.name,4,`${c.name}\u2019s wish came true`);
 toast(`\u2b50 <b>${esc(c.name)}\u2019s wish came true!</b> ${w.say} (+2 maximum health, ${SK[best]} +1)`,'up');log(`${c.name}\u2019s wish came true: ${w.t.replace(/\.$/,'').toLowerCase()}. ${c.name} gains 2 maximum health and 1 ${SK[best]}.`)})}
{const _s=side;side=function(){wishCheck();_s.apply(this,arguments);if(!S.party||!S.flags.tut)return;document.querySelectorAll('#side .pc').forEach(el=>{const i=+el.dataset.v,c=S.party[i];if(!c||el.querySelector('.wish'))return;const w=wishOf(c);
 el.insertAdjacentHTML('beforeend',`<div class="wish small ${c.wishDone?'done':''}">${c.wishDone?'\u2b50 Wish granted: ':'\u2606 Wish: '}${w.t}</div>`)})}}
/* praying at a shrine counts for the cleric (and refreshes nothing else) */
{const _t=A.tab;A.tab=v=>{if(v=='shrine'&&PL[S.loc]){S.shrines=S.shrines||{};S.shrines[S.loc]=1}_t(v)}}
{const _g=twGo;twGo=function(k){if(k=='shrine'&&PL[S.loc]){S.shrines=S.shrines||{};S.shrines[S.loc]=1}return _g(k)}}
/* a botched burglary that is won still counts as robbing the Choir */
{const _e=endCombat;endCombat=function(win){const h=S.flags.heistF&&S.combat&&S.combat.terr=='alley'&&S.night;const r=_e.apply(this,arguments);if(win&&h)S.flags.robbed=1;return r}}

/* ===== Unexplored places get a "?" on the map ===== */
{const _vm=vMap;vMap=function(){let h=_vm();if(!S.flags.tut)return h;const i=h.indexOf('<svg id="map"');if(i<0)return h;const j=h.indexOf('</svg>',i);if(j<0)return h;
 const D=S.deeds||{},fe=S.region=='fells';let m='';Object.entries(PL).forEach(([k,p])=>{if(k=='harrow'||k==S.loc||D['visit_'+k]||(p.show&&!p.show())||(fe!=(p.rg=='fells'))||(S.hooks||{})[k]||!h.slice(i,j).includes(p.n))return;
  m+=`<g pointer-events="none" transform="translate(${p.x-20} ${p.y-30})"><circle r="11" fill="#0b1716" stroke="#9fd4ff" stroke-width="2" opacity=".9"/><text y="5" text-anchor="middle" font-size="15" font-weight="700" fill="#9fd4ff">?</text></g>`});
 return h.slice(0,j)+m+h.slice(j)}}

/* ===== Curiosities: the odd things you pick up ===== */
const CURIO=[[()=>(S.pellN||0)>=1,'\ud83d\udc62','One left boot (Pell swears the right one is in Thornwick)'],[()=>(S.pellN||0)>=2,'\ud83e\uddb7','A "dragon\u2019s tooth" (a cow\u2019s)'],[()=>!!S.flags.shoe||(S.pellN||0)>=3,'\ud83e\uddf2','Pell\u2019s lucky horseshoe'],
 [()=>(S.q.ring||0)>=2,'\u26d3','Mistress Ulla\u2019s old chain'],[()=>(S.q.soot||0)>=3,'\ud83d\udc08','A black cat hair on everything (Soot says hello)'],[()=>(S.deeds||{}).moon,'\ud83c\udf19','A grudge against the moon'],[()=>Object.keys(S.deeds||{}).some(d=>/^fair/.test(d)),'\ud83c\udf80','A fair ribbon']];
{const _s=side;side=function(){_s.apply(this,arguments);const el=$('side');if(!el||!S.party||el.querySelector('.curio'))return;const L=CURIO.filter(c=>{try{return c[0]()}catch(e){return false}});if(!L.length)return;
 const h=[...el.querySelectorAll('h2')].find(x=>/Packs/.test(x.textContent));if(!h)return;const inv=h.nextElementSibling;if(inv)inv.insertAdjacentHTML('afterend',`<div class="curio small"><b>Curiosities</b>${L.map(c=>`<div>${c[1]} ${c[2]}</div>`).join('')}</div>`)}}
/* ===== The town crier shouts about your latest deed ===== */
const CRY={bell:id=>`The bell of ${PL[id.split('_')[1]]?PL[id.split('_')[1]].n:'a haunted place'} is BROKEN! Strangers did it!`,soot:()=>'Bertil\u2019s cat is HOME! Heroes thanked with free ale!',ring:()=>'Mistress Ulla\u2019s lost ring FOUND after thirty years!',stones:()=>'The Thornwick stones SPEAK! Treasure found under the hill!',
 heist:()=>'Choir silver STOLEN! Nobody saw a thing! (Nobody is very pleased.)',pit2:()=>'Unknown company beats the whole Varnholt pit! Sergeant \u201cnot even cross\u201d!',moon:()=>'Strange company seen WAVING AT THE MOON!',pell:()=>'Pell the pedlar\u2019s cart pulled from ditch! Pell: \u201cI meant to be in there.\u201d',
 fish:()=>'Saltmere fishermen admit: strangers \u201cnot terrible\u201d at fishing!',caps:()=>'Hedge-witch seen SMILING! Herbalists alarmed!',win:()=>'THE CANTOR IS DEAD! The bells are silent!'};
{const _ar=arrive;arrive=function(){const r=_ar.apply(this,arguments);if(!S.flags.tut||!PL[S.loc]||PL[S.loc].t!='town'||S.view=='event')return r;S.cried=S.cried||{};
 const ids=Object.keys(S.deeds||{}).filter(id=>!S.cried[id]&&(CRY[id]||CRY[id.split('_')[0]])).reverse().sort((a,b)=>(S.deeds[b]||0)-(S.deeds[a]||0));if(!ids.length)return r;const id=ids[0];ids.forEach(i=>S.cried[i]=1);
 const f=CRY[id]||CRY[id.split('_')[0]];setTimeout(()=>toast(`\ud83d\udce3 The town crier: \u201cHEAR YE! ${f(id)}\u201d`,'title'),500);return r}}
