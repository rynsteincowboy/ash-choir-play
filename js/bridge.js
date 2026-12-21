/* ---------- v1.66: Gorrum's bridge, a road puzzle with five ways across ---------- */
/* Pay, answer the riddle, talk him round, sneak under, or fight. Clever ways earn deeds; fighting earns none. */
const GTOLL=()=>S.flags.gtoll||10;
ROAD.bridge=()=>{const t=GTOLL(),tried=S.flags.gtried||{};return {t:'Gorrum\u2019s bridge',
 x:`The road crosses a fast, cold river on an old stone bridge. In the middle stands the largest man you have ever seen, holding a sign that says TOLL. Under it, in smaller letters: <i>ALSO RIDDLES</i>.\n\n"I am Gorrum," he booms. "Keeper of this bridge since the Margrave\u2019s grandfather. Toll is ${t} gold. Or answer my riddle, and cross free. Or don\u2019t, and swim."${tried.speech?'\n\nGorrum is still sulking about what you said earlier.':''}`,c:[
 [`Pay the toll (${t} gold)`,()=>{S.gold-=t;SND.fx('coin');outcome(`You pay. Gorrum gives you a receipt carved into a turnip. "Keep that. Very official." He steps aside with a little bow.`)},S.gold<t],
 ['Hear the riddle',()=>{S.event={id:'bridger'};render()},!!tried.riddle],
 ['Tell him the Margrave abolished tolls last spring (Speech)',()=>{const r=check('speech',12);tried.speech=1;S.flags.gtried=tried;
  if(r.ok){deed('clever_bridge_s',3,'Talked your way across Gorrum\u2019s bridge');outcome(r.s+' Gorrum\u2019s face falls. "Abolished? Nobody tells me anything." He sits down heavily on the parapet and waves you across. You feel a bit bad about it.')}
  else{S.flags.gtoll=15;outcome(r.s+' "The Margrave," says Gorrum slowly, "is my cousin." The toll is now 15 gold. For you.','ev:bridge')}},!!tried.speech],
 ['Wait for dusk and climb across under the bridge (Guile)',()=>{const r=check('guile',12);
  if(r.ok){deed('clever_bridge_g',3,'Sneaked under Gorrum\u2019s bridge');outcome(r.s+' You inch along the old beams under the arch while Gorrum sings to himself above you. He has a lovely voice. You are on the far bank before he finishes the second verse.')}
  else{S.food=Math.max(0,S.food-2);outcome(r.s+' Halfway across, a beam gives way and you drop into the river with a tremendous splash. You crawl out on the far bank, soaked. Two days of provisions are ruined. From the bridge comes the sound of a very large man laughing.')}}],
 ['Fight him for the right of way',()=>{fight(['shield','brig'],'field','arrive',{flee:1})}],
 ['Wade the ford a mile upstream (soaks 1 provision)',()=>{S.food=Math.max(0,S.food-1);outcome('You trudge upstream and wade the ford, waist-deep and freezing. Gorrum waves at you the whole way. You do not wave back.')}]]}};
/* the riddle: the player has to think, not roll */
const GRID=['A crow','A bell','A gallows','A river'];
EV.bridger=()=>({t:'Gorrum\u2019s riddle',x:`Gorrum clears his throat, which takes a while, and recites:<br><i>"I have a tongue, but I have no mouth.<br>I sing, but I never breathe.<br>I hang, but nobody hanged me.<br>The Choir loves me best of all."</i><br>"Well?" He leans on the parapet. "One guess."`,
 c:[...GRID.map((g,i)=>[g,()=>{const tried=S.flags.gtried||{};tried.riddle=1;S.flags.gtried=tried;
  if(i==1){deed('clever_bridge_r',4,'Answered Gorrum\u2019s riddle');S.food+=1;outcome('"A BELL!" Gorrum throws up his hands. "Nobody gets that one. Thirty years!" He is so pleased he gives you half his lunch (1 provision) and waves you over the bridge.')}
  else outcome(`"${g}?" Gorrum shakes his head sadly. "No. Think about what the Choir likes." It\u2019s a pity you only got one guess.`,'ev:bridge')}]),
  ['(Go back)',()=>{S.event={id:'bridge'};render()}]]});
/* Gorrum stands on the road once, after day 3, outside the Fells */
{const _t=travel;travel=function(to){const r=_t.apply(this,arguments);if(S.view=='event'&&S.event&&ROAD[S.event.id]&&!['pell','bridge'].includes(S.event.id)&&S.region!='fells'&&!S.flags.bridge&&S.day>=3&&S.flags.tut&&Math.random()<.35){S.flags.bridge=1;S.event={id:'bridge'};render()}return r}}
