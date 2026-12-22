/* ---------- bell sites are short delves: a way in, a side room, a passage, then the guardian ---------- */
const DV=k=>{S.dv=S.dv||{};S.dv[k]=S.dv[k]||{s:0};return S.dv[k]};
const alive=()=>S.party.filter(c=>c.hp>0);
function hurtOne(n,who){const c=who||pick(alive());c.hp=Math.max(1,c.hp-n);return c.name}
function hurtAll(n){S.party.forEach(c=>c.hp=Math.max(1,c.hp-n))}
function healAll(n){S.party.forEach(c=>c.hp=Math.min(c.max,c.hp+n))}
const dvStep=(k,txt)=>{DV(k).s++;S.pendAdv=1;outcome(txt,'site');S.event.dvAdv=1;S.pendAdv=0};
/* a smaller fight on the way down; only a win moves you on */
function dvFight(k,foes,terr,reward){fight(foes,terr,'ev:site_'+k,{reward:reward||0});S.combat.dv=k}
{const _ec=endCombat;endCombat=function(win){const C=S.combat;_ec(win);if(win&&C&&C.dv)DV(C.dv).s++}}
const SPECIAL=['wight','ringer','shield','cantor'];
function bossFoes(k){const d=DV(k);let f=[...vr(k).f];let cut=(d.weak?1:0)+(d.bless?1:0);
 for(let i=f.length-1;i>=0&&cut>0;i--)if(!SPECIAL.includes(f[i])&&f.filter(x=>!SPECIAL.includes(x)).length>1){f.splice(i,1);cut--}
 if(d.noisy)f.push(k=='tower'?'cult':'bones');return f}
function edges(k){const d=DV(k),L=[];
 if(d.bless)L.push('Your blessing on the door holds one of the dead in its grave.');
 if(d.weak)L.push(k=='barrow'?'You know the wight answers only to the bell, so one of its dead stays down.':k=='dmill'?'You know the drowned stop when the ringing stops, so one of them never wakes.':'You used their own orders to send one guard away on a false errand.');
 if(d.noisy)L.push('The noise you made earlier has brought one more foe.');
 return L.length?'\n\n'+L.join(' '):''}
function breath(k){const d=DV(k),n=S.party.length;return [d.rest?'You have already caught your breath down here':'Catch your breath first (eat 1 provision each, heal 5)',()=>{d.rest=1;S.food-=n;healAll(5);outcome('You sit in the dark, eat cold bread and bind your cuts. Everyone heals 5.','site')},d.rest||S.food<n||S.party.every(c=>c.hp>=c.max)]}
const graced=()=>S.party.filter(c=>c.gmax&&c.grace>=2).sort((a,b)=>b.grace-a.grace)[0];

const DELVE={
 barrow:[
  ()=>({t:'Old Barrow: the way in',x:PL.barrow.d+'\n\nA stone slab blocks the barrow mouth, sealed with wax and ash. Someone sealed it from the outside, and not long ago.',c:[
   ['Lever the slab aside (quick, but loud)',()=>{DV('barrow').noisy=1;dvStep('barrow','The slab grinds open. The sound rolls down into the dark, and somewhere below, the bell stops for a heartbeat.')}],
   ['Pick the seal open (Guile)',()=>{const r=check('guile',9);dvStep('barrow',r.s+(r.ok?' The wax lifts away in one piece. The slab swings on a hidden pivot.':` A needle hidden in the wax stabs ${hurtOne(3,r.c)}'s hand (3 health). Cursing, you break the seal with a knife instead.`))}],
   [graced()?`Bless the threshold (${graced().name} spends 2 grace)`:'Bless the threshold (needs a companion with 2 grace)',()=>{const c=graced();c.grace-=2;DV('barrow').bless=1;dvStep('barrow',`${c.name} prays over the seal and marks the stone with water. The air that breathes out of the barrow smells a little less of the grave.`)},!graced()],
   ['Study the carvings first (Lore)',()=>{S.flags.st_barrow=1;const r=check('lore',9);outcome(r.s+(r.ok?' The carvings show the barrow-king burned in his own pyre. Beside the flames the carvers cut the mixture they threw on him so he would not rise.'+learn(`${r.c.name} works out the old signs.`,'grave'):' The carvings are worn smooth.'),'site')},S.flags.st_barrow],
   ['Leave for now',()=>cont('map')]]}),
  ()=>({t:'Old Barrow: the burial niches',x:'The passage is lined with niches. In one lies a chieftain with a bronze cup on his chest. On the opposite wall someone has scratched a hymn into the clay, with a list of names below it.',c:[
   ['Take the grave goods',()=>{S.gold+=18;SND.fx('coin');dvStep('barrow',`The cup and a handful of old coins are worth 18 gold. As you lift them, a grave-cold hand closes on ${hurtOne(4)}'s wrist (4 health) before it falls still.`)}],
   ['Read the hymn and the names (Lore)',()=>{const r=check('lore',9);if(r.ok){DV('barrow').weak=1;S.flags.knowElsbet=1}dvStep('barrow',r.s+(r.ok?' It is a Choir list: villages, and the child each one must give. Halfway down: "Harrowgate: Elsbet, the reeve\u2019s daughter." The Choir wanted her. Under the list a note in the same hand: "The wight answers only to the bell."':' The clay crumbles under your fingers.'))}],
   ['Move on',()=>dvStep('barrow','You leave the dead their things and go deeper.')],
   ['Leave for now',()=>cont('map')]]}),
  ()=>({t:'Old Barrow: the bone passage',x:'The passage narrows. Restless dead stand in the niches on both sides, nodding in time with the bell below.',c:[
   ['Cut your way through',()=>dvFight('barrow',['bones','bones'],'barrow',0)],
   ['Slip past in single file (Guile)',()=>{const r=check('guile',10);if(r.ok)dvStep('barrow',r.s+' Not one of them turns its head.');else{log(r.s+' A shield scrapes stone. Every skull turns.');dvFight('barrow',['bones','bones','bones'],'barrow',0)}}],
   ['Leave for now',()=>cont('map')]]}),
  ()=>({t:'Old Barrow: the bell chamber',x:'Around the cracked bell stand the dead. '+vr('barrow').x+edges('barrow'),c:[
   breath('barrow'),
   ['Attack',()=>fight(bossFoes('barrow'),'barrow','map',{bell:'barrow',reward:20})],
   ['Leave for now',()=>cont('map')]]})],
 dmill:[
  ()=>({t:'Drowned Mill: the millrace',x:PL.dmill.d+'\n\nThe road ends at a flooded millrace. The mill stands in its own black pond, and the bell rings from somewhere under the water.',c:[
   ['Wade the millrace (everyone loses 2 health)',()=>{hurtAll(2);dvStep('dmill','Cold water to the chest. You come out the other side shaking.')}],
   ['Cross the rotten footbridge (Guile)',()=>{const r=check('guile',9);dvStep('dmill',r.s+(r.ok?' You step only on the nails and cross dry.':` A plank snaps. ${hurtOne(4,r.c)} goes into the race and is dragged out half-drowned (4 health).`))}],
   ['Leave for now',()=>cont('map')]]}),
  ()=>({t:'Drowned Mill: the miller\u2019s house',x:'The miller\u2019s cottage stands on stilts above the water. Inside are a ledger, a locked chest and the miller\u2019s wife\u2019s herb shelf, all dripping.',c:[
   ['Break open the chest',()=>{DV('dmill').noisy=1;S.gold+=15;const k=pick(Object.keys(ING));addIng(k,1);SND.fx('coin');dvStep('dmill',`15 gold and some ${ING[k]}. The crack of the lock carries over the water, and something out there starts to move.`)}],
   ['Read the miller\u2019s ledger (Lore)',()=>{const r=check('lore',9);if(r.ok){DV('dmill').weak=1;S.flags.knowCantor=1}dvStep('dmill',r.s+(r.ok?' The last pages are in another hand: sacks of grain "for the Cantor\u2019s table", and one line underlined twice: "The ringer must not stop, or the drowned sleep again."':' The pages have turned to pulp.'))}],
   ['Search the herb shelf (Herbcraft)',()=>{const r=check('herb',8);if(r.ok){addIng('cap',2);addIng('silver',1)}dvStep('dmill',r.s+(r.ok?' Behind the jars you find 2 Nightcap and 1 Silverleaf, still good.':' Everything on the shelf has rotted.'))}],
   ['Move on',()=>dvStep('dmill','You leave the house to the water.')],
   ['Leave for now',()=>cont('map')]]}),
  ()=>({t:'Drowned Mill: the grinding floor',x:'Water fills the grinding floor. Two dead farmhands push the great wheel round by hand, slow, slow, in time with the bell.',c:[
   ['Fight them in the water',()=>dvFight('dmill',['bones','bones'],'mill',0)],
   ['Jam the wheel and slip by (Guile)',()=>{const r=check('guile',10);if(r.ok)dvStep('dmill',r.s+' A spar in the spokes, and the dead stand puzzled while you pass.');else{log(r.s+' The spar snaps. The dead turn.');dvFight('dmill',['bones','bones','bones'],'mill',0)}}],
   ['Leave for now',()=>cont('map')]]}),
  ()=>({t:'Drowned Mill: the sunken belfry',x:'Beyond the wheel, the belfry has sunk to its waist in the pond. '+vr('dmill').x+edges('dmill'),c:[
   breath('dmill'),
   ['Attack',()=>fight(bossFoes('dmill'),'mill','map',{bell:'dmill',reward:20})],
   ['Leave for now',()=>cont('map')]]})],
 tower:[
  ()=>({t:'Sentinel Tower: the tower foot',x:PL.tower.d+'\n\nA chorister walks the wall-top. Smoke rises from the guardroom.',c:[
   [`Wait for dark (lose a day, eat 1 provision each)`,()=>{S.day++;payday();S.food-=S.party.length;DV('tower').dark=1;dvStep('tower','You lie in the heather until the moon goes behind cloud, then cross the yard unseen.')},S.food<S.party.length],
   ['Bluff your way in as pilgrims (Speech)',()=>{const r=check('speech',10);if(r.ok)dvStep('tower',r.s+' "Pilgrims, at this hour?" The gate-chorister shrugs and lets you in.');else{log(r.s+' "Pilgrims don\u2019t carry crossbows." He shouts for help.');dvFight('tower',['cult','cultbow'],'moor',0)}}],
   ['Climb the broken wall (Guile)',()=>{const r=check('guile',9);dvStep('tower',r.s+(r.ok?' Over the wall and into the yard like cats.':` ${hurtOne(4,r.c)} slips and lands badly (4 health), but nobody hears.`))}],
   ['Leave for now',()=>cont('map')]]}),
  ()=>({t:'Sentinel Tower: the guardroom',x:'The guardroom holds bunks, a stew-pot and a strongbox. Orders are pinned to the wall.',c:[
   ['Eat their stew (everyone heals 4)',()=>{healAll(4);DV('tower').noisy=1;dvStep('tower','Hot mutton stew. It is the best meal in a week. But the cook will be back for it, and will raise the alarm.')}],
   ['Read the orders (Lore)',()=>{const r=check('lore',8);if(r.ok){DV('tower').weak=1;S.flags.knowElsbet=1}dvStep('tower',r.s+(r.ok?' Orders from the Cantor: "Hold the tower until midwinter. When the last bell rings, the abbey doors open for the harvest." Below, a list of children. One name is crossed out: "Elsbet of Harrowgate. Escaped. Find her." You use the orders to send one guard off on a false errand.':' The orders are in a cipher you can\u2019t read.'))}],
   ['Rob the strongbox',()=>{S.gold+=20;SND.fx('coin');dvStep('tower','20 gold in Choir silver.')}],
   ['Move on',()=>dvStep('tower','You leave the guardroom as you found it.')],
   ['Leave for now',()=>cont('map')]]}),
  ()=>({t:'Sentinel Tower: the stair',x:'The stair winds up past arrow-slits. Halfway up, two choristers sit dicing on the landing.',c:[
   ['Rush them',()=>dvFight('tower',['cult','cultbow'],'moor',0)],
   ['Sneak past (Guile)',()=>{const r=check('guile',10);if(r.ok)dvStep('tower',r.s+' They are arguing over a throw. You pass behind them.');else{log(r.s+' A dice skitters off the step and one of them looks up.');dvFight('tower',['cult','cultbow','cult'],'moor',0)}}],
   ['Leave for now',()=>cont('map')]]}),
  ()=>({t:'Sentinel Tower: the belfry',x:vr('tower').x+edges('tower')+(DV('tower').dark?'\n\nIt is still dark. They will not see you coming.':''),c:[
   breath('tower'),
   ['Creep up the last stair (Guile)',()=>{const r=check('guile',DV('tower').dark?6:10);log(r.ok?'You catch the watch unawares.':'A chorister sees you coming.');fight(bossFoes('tower'),'moor','map',{bell:'tower',reward:25,ambush:r.ok})}],
   ['Storm the belfry (noisy: one more chorister joins the fight)',()=>fight([...bossFoes('tower'),'cult'],'moor','map',{bell:'tower',reward:25})],
   ['Leave for now',()=>cont('map')]]})]};

for(const k of ['barrow','dmill','tower']){const _e=EV['site_'+k];EV['site_'+k]=()=>{if(S.bells[k])return _e();const d=DV(k),si=Math.max(0,d.s-(S.event&&S.event.res&&(S.event.dvAdv||S.pendAdv)?1:0)),e=DELVE[k][Math.min(si,3)]();e.t+=`<span class="dvstep">Step ${Math.min(si,3)+1} of 4</span>`;return e}}

/* the arrow line inside a delve */
{const _nh=nextHint;nextHint=function(){if(S.view=='event'&&S.event&&!S.event.res&&/^site_(barrow|dmill|tower)$/.test(S.event.id)){const k=S.event.id.slice(5);if(!S.bells[k]){const s=Math.min(DV(k).s,3);return s<3?'Work your way down to the bell. Every choice costs something, and some give you an edge in the last fight.':(breath(k)[2]?'The bell is in front of you. Attack when you are ready.':'The bell is in front of you. Catch your breath first if you are hurt, then attack.')}}return _nh()}}
