/* ---------- v1.59: renown titles, and the glint in Varnholt's well ---------- */
/* ===== Renown: what people call your company grows with your deeds ===== */
const TITLES=[[0,'nobodies'],[10,'Wanderers'],[25,'Sellswords'],[45,'Bell-breakers'],[70,'Heroes of the Marches'],[100,'Legends of the Marches']];
const titleOf=n=>{let t=TITLES[0][1];TITLES.forEach(([k,v])=>{if(n>=k)t=v});return t};
{const _d=deed;deed=function(id,pts,why){const before=deedTotal();const had=S.deeds&&S.deeds[id];_d.apply(this,arguments);if(had)return;const a=titleOf(before),b=titleOf(deedTotal());
 if(a!=b){setTimeout(()=>{toast(`\ud83c\udfc6 Word gets around. Folk now call your company <b>the ${b}</b>!`,'title');try{SND.fx('chime')}catch(e){}},600);log(`Your company is now known as the ${b}.`)}}}
{const _u=updStatus;updStatus=function(){_u();const el=document.querySelector('#status .deedc');if(el){const t=titleOf(deedTotal());if(t!='nobodies')el.insertAdjacentHTML('beforeend',` <span class="mute">(the ${t})</span>`)}}}
/* townsfolk know who you are */
{const _tp=talkPanel;talkPanel=function(){let h=_tp();const t=titleOf(deedTotal());if(S.talk&&!S.talk.said&&t!='nobodies'&&!S.talk.first)h=h.replace('\u201cBack again? Ask away.\u201d',`\u201cWell, if it isn\u2019t the ${t}! Ask away.\u201d`);
 else if(S.talk&&!S.talk.said&&S.talk.first&&deedTotal()>=45)h=h.replace(/\u201cWelcome, strangers\./,`\u201cThe ${t}, here? Welcome!`);return h}}

/* ===== Puzzle: the glint in Varnholt's well ===== */
TOPIC.glint={n:'the glint in the well',any:'Something shiny down the well? Could be anything. Coins, a bucket handle\u2026',smith:'Down the well? Hm. Take my old chain, it\u2019ll reach the bottom. Bring it back, mind. *she hands you a coil of iron chain*'};
TOPIC.ring={n:'the swan ring',any:'A silver ring with a swan on it? Pretty. Not mine.',smith:''};
QD.ring={n:'The glint in the well',o:'',s:{1:'Something glints at the bottom of the well in Varnholt\u2019s square. Ask around about it.',2:'You have Mistress Ulla\u2019s chain. Tap the well in Varnholt again.',3:'You fished a silver swan ring out of Varnholt\u2019s well. Ask people in Varnholt about it.'}};
document.addEventListener('click',e=>{if(S.loc!='varn'||S.view!='town'||(S.q.ring||0)>=4)return;const sv=e.target.closest('#twsvg');if(!sv||e.target.closest('[data-tw]'))return;const pt=sv.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;const q=pt.matrixTransform(sv.getScreenCTM().inverse());
 const z=LOOKZ.find(z=>z.k=='well'&&q.x>=z.x&&q.x<=z.x+z.w&&q.y>=z.y&&q.y<=z.y+z.h);if(!z)return;e.stopPropagation();twWalk({x:290,y:300});const st=S.q.ring||0;
 if(st==0){S.q.ring=1;teach(['glint']);toast('\ud83d\udc41 Far down in the dark water, something <b>glints</b>. Too deep to reach by hand. Maybe someone in town has a rope or a chain? (New thing to ask about: the glint in the well.)','look');deed('glint',1,'Spotted something in the well')}
 else if(st==1)toast('\ud83d\udc41 It\u2019s still down there, glinting. You need something long enough to reach it.','look');
 else if(st==2){S.q.ring=3;teach(['ring']);toast(`\ud83d\udc8d You lower the chain, hook it on the second try, and haul up a <b>silver ring with a swan engraved on it</b>. Whose could it be? Ask around.`,'up');deed('ringup',2,'Fished something out of the well');log('You fished a silver swan ring out of Varnholt\u2019s well.')}
 else toast('\ud83d\udc41 Just water now. And your reflection, looking pleased with itself.','look');save();render()},true);
{const _ask=A.ask;A.ask=k=>{const t=S.talk;
 if(k=='glint'&&t&&t.w=='market'&&S.loc=='varn'&&S.q.ring==1){_ask(k);S.q.ring=2;save();return}
 if(k=='ring'&&t&&S.loc=='varn'&&S.q.ring==3){if(t.w=='market'){S.q.ring=4;S.gold+=20;deed('ring',4,'Returned Mistress Ulla\u2019s ring');const fc=S.party.find(c=>!c.wq&&WEAP[c.weapon]&&WEAP[c.weapon].r<=2)||S.party.find(c=>!c.wq);if(fc){fc.wq=1;log(`Mistress Ulla rebalances ${fc.name}\u2019s ${WEAP[fc.weapon].n.toLowerCase()} for free: it is now master work.`)}t.said={k,txt:'*she goes very quiet* That\u2019s my mother\u2019s ring. I dropped it down that well when I was nine and cried for a week. *she wipes her eyes on her apron* Here, 20 gold. And give me that blade: I\u2019ll rebalance it, no charge. Master work. And keep the chain.',learned:[]};render();talkScroll();return}
  t.said={k,txt:t.w=='inn'?'A swan? The smith\u2019s family had a swan on their old sign, before the fire. Ask Mistress Ulla.':'A swan is the sign of a family that keeps its word. Ulla the smith\u2019s mother was such a one.',learned:[]};S.asked=S.asked||{};S.asked[k+':'+(t.w=='inn'?'inn':'shrine')]=1;deed('ask_ring',1,'Asked about the swan ring');render();talkScroll();return}
 _ask(k)}}
