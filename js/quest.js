/* ---------- v1.57: practice yard and side quests ---------- */
/* ===== The practice yard: hit the gold zone, and practice makes perfect (up to a point) ===== */
const PRAC_CAP=7;
function pracSkill(c){const w=WEAP[c.weapon];return w&&w.r>2?'bow':meleeSk(c)}
A.prac=()=>{const o=document.createElement('div');o.className='pracov';o.id='pracov';document.body.appendChild(o);pracPick()};
function pracPick(){const o=$('pracov');if(!o)return;o.innerHTML=`<div class="pracbox card"><h3>\ud83c\udfaf The practice yard</h3><p class="small">Straw targets, a battered post, and an old padlock the innkeeper lets you pick (Guile). Tap <b>Strike!</b> when the marker is in the <b style="color:#ffd27a">gold</b>. Hit 4 of 5 and that skill may go up (up to ${PRAC_CAP}; the Masters teach beyond that). Each companion can practise once a day.</p>
 ${S.party.map((c,i)=>{const done=c.prac===S.day;return `<div class="prow"><b>${esc(c.name)}</b>${done?'<span class="mute small">tired: tomorrow</span>':[meleeSk(c),'bow','guile'].map(sk=>{const cap=c.sk[sk]>=PRAC_CAP;return `<button data-pr="${i}:${sk}" ${cap?'disabled':''} class="${sk==pracSkill(c)?'':'quiet'}">${SK[sk]} ${c.sk[sk]}${cap?' (master)':''}</button>`}).join('')}</div>`}).join('')}<div class="row"><button data-pr="x">Done</button></div></div>`;
 o.querySelectorAll('[data-pr]').forEach(b=>b.onclick=()=>{const v=b.dataset.pr;if(v=='x'){o.remove();render();return}const [i,sk]=v.split(':');pracGo(+i,sk)})}
function pracGo(i,sk){const o=$('pracov'),c=S.party[i];sk=sk||pracSkill(c);c.prac=S.day;let n=0,hits=0,pos=0,dir=1,raf=0,zone=0,live=true;
 const speed=.9+n*.1,lvl=c.sk[sk];
 const draw=()=>{o.innerHTML=`<div class="pracbox card"><h3>${esc(c.name)} practises ${SK[sk]}${sk=='guile'?' on the innkeeper\u2019s old lock':''}</h3><p class="small">${sk=='guile'?'Pin':'Swing'} ${n+1} of 5 \u00b7 hits: <b>${hits}</b></p><div class="ptrack"><i class="pz"></i><b class="pm"></b></div><div class="row"><button class="pri pstrike">${sk=='bow'?'Loose!':sk=='guile'?'Lift the pin!':'Strike!'}</button></div><p class="pmsg small mute"></p></div>`;
  const z=o.querySelector('.pz');zone=.18+Math.random()*.6;const zw=Math.max(.1,.2-n*.02+lvl*.006);z.style.left=(zone*100)+'%';z.style.width=(zw*100)+'%';o._zw=zw;
  o.querySelector('.pstrike').onclick=strike};
 const tick=t=>{if(!live)return;pos+=dir*(.011+n*.0025);if(pos>1){pos=1;dir=-1}if(pos<0){pos=0;dir=1}const m=o.querySelector('.pm');if(m)m.style.left=(pos*100)+'%';raf=requestAnimationFrame(tick)};
 const strike=()=>{if(!live)return;live=false;cancelAnimationFrame(raf);const ok=pos>=zone&&pos<=zone+o._zw;if(ok)hits++;try{SND.fx(ok?(sk=='bow'?'bow':'swing'):'miss')}catch(e){}
  const msg=o.querySelector('.pmsg');msg.textContent=ok?(sk=='bow'?'Thunk! Right in the straw.':'Crack! A clean hit on the post.'):(sk=='bow'?'The arrow sails into the hedge.':'You hit nothing but air.');msg.style.color=ok?'#a8e3a0':'#ff8a7a';
  n++;setTimeout(()=>{if(n<5){draw();live=true;raf=requestAnimationFrame(tick)}else finish()},700)};
 const finish=()=>{let up=false;if(hits>=4&&c.sk[sk]<PRAC_CAP)up=improve(c,sk,hits==5?1:.6);if(hits==5)deed('prac_'+i,2,`${c.name} hit 5 of 5 in practice`);
  log(`${c.name} practises ${SK[sk].toLowerCase()} in the yard: ${hits} of 5.${up?` ${SK[sk]} goes up to ${c.sk[sk]}!`:''}`);
  o.innerHTML=`<div class="pracbox card"><h3>${hits} of 5</h3><p>${up?`\u2b06 <b>${esc(c.name)}\u2019s ${SK[sk]} goes up to ${c.sk[sk]}!</b>`:hits>=4?'Good work, but nothing new clicks today. Try again tomorrow.':`Not today. Tired ${sk=='guile'?'fingers':'arms'}; try again tomorrow.`}</p><div class="row"><button class="pri" data-pr2="m">Someone else</button><button data-pr2="x">Done</button></div></div>`;
  o.querySelector('[data-pr2=m]').onclick=pracPick;o.querySelector('[data-pr2=x]').onclick=()=>{o.remove();render()}};
 draw();raf=requestAnimationFrame(tick)}
/* the button in the square, beside the night one */
{const _vt=vTown;vTown=function(){let h=_vt();if((S.town||'home')!='home'||!S.flags.tut||S.night)return h;return h.replace('<div class="row nightrow">','<div class="row nightrow"><button data-a="prac">\ud83c\udfaf Practice yard</button>')}}

/* ===== Side quest: Soot the cat ===== */
QD.soot={n:'Soot the cat',o:'',s:{1:'Bertil\u2019s cat Soot (black, one white paw) rode off on a grain cart to Millbrook. Look around Millbrook\u2019s square.',2:'You have Soot. Take him back to Bertil at the inn in Harrowgate.'}};
TOPIC.soot={n:'Soot the cat',any:'A black cat with one white paw? Haven\u2019t seen him.',inn:'Haven\u2019t seen a cat like that.'};
{const _ask=A.ask;A.ask=k=>{const t=S.talk;if(k=='town'&&t&&t.w=='inn'&&S.loc=='harrow'&&!S.q.soot){_ask(k);S.q.soot=1;teach(['soot']);t.said.txt='Quiet enough, until the bells. And now my cat\u2019s gone too: Soot, black with one white paw. He jumped on a grain cart to Millbrook. If you\u2019re going that way, look for him? I\u2019ll make it worth your while.';t.said.learned=t.said.learned.concat(['Soot the cat']);render();talkScroll();return}
 if(k=='soot'&&t&&t.w=='inn'&&S.loc=='harrow'&&S.q.soot==2){S.q.soot=3;S.gold+=15;S.food+=6;deed('soot',3,'Brought Soot home');t.said={k,txt:'SOOT! Oh, you daft animal. *the cat purrs like a cart-wheel* Here: 15 gold, and a sack of food for the road. And your ale is free in this house, always.',learned:[]};render();talkScroll();return}
 _ask(k)}}
/* Soot hides in Millbrook: up the ash tree, or by the well */
document.addEventListener('click',e=>{if(S.loc!='mill'||S.q.soot!=1)return;const sv=e.target.closest('#twsvg');if(!sv||e.target.closest('[data-tw]'))return;const pt=sv.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;const q=pt.matrixTransform(sv.getScreenCTM().inverse());
 const z=LOOKZ.find(z=>z.k=='tree'&&q.x>=z.x&&q.x<=z.x+z.w&&q.y>=z.y&&q.y<=z.y+z.h);if(!z)return;
 setTimeout(()=>{S.q.soot=2;const c=S.party.find(x=>x.sk.guile>=2)||S.party[0];toast(`\ud83d\udc08 Up in the ash tree: a black cat with one white paw! ${c.name} climbs up and brings Soot down. Take him back to Bertil in Harrowgate.`,'up');deed('sootf',2,'Found Soot');log('You found Soot the cat in Millbrook.');save();render()},400)},true);
{const _ts=twScene;twScene=function(){let h=_ts();if(S.loc!='mill'||S.q.soot!=1)return h;const i=h.lastIndexOf('</svg>');return h.slice(0,i)+`<g pointer-events="none"><circle cx="560" cy="44" r="7" fill="#111"/><path d="M554 39l2-7 3 5M566 39l-2-7-3 5" fill="#111"/><circle cx="557" cy="44" r="1.6" fill="#ffd27a"/><circle cx="563" cy="44" r="1.6" fill="#ffd27a"/><animate attributeName="opacity" values="1;.2;1" dur="3s" repeatCount="indefinite"/></g>`+h.slice(i)}}

/* ===== Side quest: the hedge-witch's Nightcap ===== */
QD.caps={n:'Morwen\u2019s Nightcap',o:'',s:{1:'Morwen the hedge-witch wants three Nightcap. Gather it on the road, find it after fights, or buy it at a market. Bring it to the Hollow Oak.'}};
{const _o=EV.site_oak;EV.site_oak=function(){const e=_o();if(S.q.daughter==1||!e||!e.c)return e;const have=(S.ing.cap||0);
 if(!S.q.caps)e.c.splice(e.c.length-1,0,['\u201cDo you need anything?\u201d',()=>{S.q.caps=1;outcome('Morwen looks up from her pot. "Nightcap. Three of them. The grey mushroom that grows where the dead lie. Bring me three and I\u2019ll teach you something worth more than gold."','site')}]);
 else if(S.q.caps==1)e.c.splice(e.c.length-1,0,[`Give Morwen three Nightcap (you have ${have})`,()=>{S.ing.cap-=3;S.q.caps=2;deed('caps',3,'Helped the hedge-witch');const t=learn('Morwen keeps her word.','grave');S.party.forEach(c=>c.grace=c.gmax);outcome('She sniffs each one and nods. "Good. Now listen."'+(t||' She has no recipe left you don\u2019t know, so she blesses the company instead: everyone\u2019s grace is full.'),'site')},have<3]);
 return e}}
