const ROAD={
 wolves:()=>({t:'Eyes in the dark',x:'At dusk a wolf pack begins to pace the company, closer with every mile.',c:[
  ['Stand and fight',()=>fight(['wolf','wolf','wolf'].concat(R(0,1)?['wolf']:[]),'field','arrive',{flee:1})],
  ['Drive them off with torches (Lore)',()=>{const r=check('lore',10);r.ok?outcome(r.s+' Fire and noise send the pack slinking into the bracken.'):fight(['wolf','wolf','wolf'],'field','arrive',{flee:1})}],
  ['Climb the rocks and wait them out (lose a day)',()=>{S.day++;payday();outcome('You scramble up a crag and sit out the night with your backs to the stone. By noon the pack has given up. You have lost a day, but nobody is bitten.')}]]}),
 toll:()=>({t:'A rope across the road',x:'Four ragged men stand behind a rope strung between two ash trees. "Ten coins for the road," says the one with the axe.',c:[
  ['Pay ten gold',()=>{S.gold-=10;outcome('You pay. They let you pass, grinning.')},S.gold<10],
  ['Talk your way through (Speech)',()=>{const r=check('speech',11);r.ok?outcome(r.s+' You convince them you are tax-collectors for Varnholt. They melt away.'):fight(['brig','brig','archer'],'field','arrive',{flee:1})}],
  ['Cut the rope',()=>fight(['brig','brig','brig','archer'],'field','arrive',{flee:1})]]}),
 shrine:()=>({t:'A wayside shrine',x:'A little roofed shrine to Ilsa of the Hearth stands at the crossroads, coins and dried flowers on its sill.',c:[
  [S.party.every(c=>c.grace>=c.gmax)?'Pray (not needed: everyone\u2019s grace is already full)':'Pray (Faith)',()=>{const r=check('faith',8);if(r.ok)S.party.forEach(c=>c.grace=c.gmax);outcome(r.s+(r.ok?' A warmth settles on the company. Every companion\u2019s grace is restored.':' The candle gutters. Nothing answers.'))},S.party.every(c=>c.grace>=c.gmax)],
  ['Take the coins (Guile)',()=>{const r=check('guile',7);S.gold+=8;S.flags.shrineThief=1;repAdd(-1);if(!r.ok){const c=pick(S.party);c.hp=Math.max(1,c.hp-4)}outcome(r.s+' You pocket 8 gold.'+(r.ok?'':' Someone slips on the steps on the way out and is hurt.'))}],
  ['Walk on',()=>arrive()]]}),
 pilgrim:()=>({t:'A wounded pilgrim',x:'A pilgrim in a grey cloak sits against a milestone, one leg bloodied. He says he fled from Greywater.',c:[
  ['Tend his wound (Herbcraft)',()=>{const r=check('herb',9);outcome(r.s+(r.ok?' He thanks you and whispers what he saw in the abbey.'+learn(`Then he tells ${r.c.name} the salve his mother made for burns, and makes ${r.c.name} repeat it back.`,'heal'):' Your stitching does little. He limps away muttering.'))}],
  ['Share provisions',()=>{S.food=Math.max(0,S.food-2);S.flags.pilgrim=1;S.party.forEach(c=>c.grace=Math.min(c.gmax,c.grace+1));outcome('He eats and tells you the Choir fears the Ferryman, Corvan: "pray to him where the dead walk." Your company feels lighter for the kindness.')}],
  ['Walk on',()=>arrive()]]}),
 herbs:()=>({t:'A clearing of herbs',x:'Sunlight falls into a clearing thick with leaves you half-recognise.',c:[
  ['Gather carefully (Herbcraft)',()=>{const r=check('herb',8);if(r.ok){const a=pick(Object.keys(ING)),b=pick(Object.keys(ING));addIng(a,1);addIng(b,1);outcome(r.s+` You gather ${ING[a]} and ${ING[b]}.`)}else{addIng('cap',1);const c=pick(S.party);c.hp=Math.max(1,c.hp-2);outcome(r.s+` Only a Nightcap is worth keeping, and ${c.name} is stung by nettles.`)}}],
  ['Move on',()=>arrive()]]}),
 cart:()=>({t:'An overturned cart',x:'A merchant\u2019s cart lies on its side in the ditch. No horse, no merchant, a ledger in the mud.',c:[
  ['Search the cart',()=>{const g=R(5,15);S.gold+=g;outcome(`You find ${g} gold under the boards.`)}],
  ['Read the ledger (Lore)',()=>{const r=check('lore',10);outcome(r.s+(r.ok?' Between the sums are notes in an apothecary\u2019s hand.'+learn(`${r.c.name} can read the old shorthand: one note is a remedy.`):' The ink has run past reading.'))}]]}),
 dead:()=>({t:'The gibbet at the crossroads',x:'As you pass a crossroads gibbet, the bones in its cage begin to rattle. Others claw up from the verge.',c:[
  ['Fight',()=>fight(['bones','bones','bones'],'barrow','arrive',{flee:1})],
  ['Slip past quietly (Guile)',()=>{const r=check('guile',9);r.ok?outcome(r.s+' You are gone before they are fully risen.'):fight(['bones','bones','bones'],'barrow','arrive',{flee:1})}]]}),
 river:()=>({t:'The swollen ford',x:'Spring melt has turned the ford brown and fast. On the far bank a ferryman leans on his pole, in no hurry.',c:[
  ['Pay the ferryman (2 gold each)',()=>{S.gold-=2*S.party.length;outcome('He poles you across without a word and spits in the river for luck.')},S.gold<2*S.party.length],
  ['Find the shallows (Lore)',()=>{const r=check('lore',9);if(r.ok)outcome(r.s+' Old marker stones show the line of the ford. You cross wet to the knee.');else{const c=pick(S.party);c.hp=Math.max(1,c.hp-5);S.food=Math.max(0,S.food-3);outcome(r.s+` ${c.name} is swept off their feet and three provisions go downstream.`)}}]]}),
 friar:()=>({t:'A begging friar',x:'A barefoot friar with a wooden bowl blesses the road ahead of you, whether you like it or not.',c:[
  ['Give five gold',()=>{S.gold-=5;S.party.forEach(c=>{c.grace=c.gmax;c.hp=Math.min(c.max,c.hp+5)});outcome('He prays over each of you in turn. Grace is restored, and your aches ease.')},S.gold<5],
  ['Debate scripture with him (Lore)',()=>{const r=check('lore',10);let t=r.s;if(r.ok){S.flags.friar=1;let b=S.party[0];for(const c of S.party)if(c.sk.lore>b.sk.lore)b=c;b.sk.faith++;b.gmax++;b.grace++;t+=` He laughs and concedes. ${b.name} walks on with a firmer faith (Faith ${b.sk.faith}).`}else t+=' He wins easily and blesses you anyway.';outcome(t)},S.flags.friar],
  ['Walk on',()=>arrive()]]}),
 caravan:()=>({t:'A merchant caravan',x:'Two covered wagons have stopped to water their oxen. The merchant eyes your purse before your faces.',c:[
  ['Buy provisions (8 for 6 gold)',()=>{S.gold-=6;S.food+=8;SND.fx('coin');outcome('You load up with hard bread, cheese and smoked eel.')},S.gold<6],
  ['Haggle for herbs (Speech)',()=>{const r=check('speech',9);S.gold-=5;const n=r.ok?3:1,got=[];for(let i=0;i<n;i++){const k=pick(Object.keys(ING));addIng(k,1);got.push(ING[k])}outcome(r.s+` For five gold you come away with ${got.join(', ')}.`)},S.gold<5],
  ['Walk on',()=>arrive()]]}),
 bear:()=>({t:'Something in the brambles',x:'A brown bear rises from a bramble thicket ten paces off, a cub somewhere behind her.',c:[
  ['Back away slowly (Herbcraft)',()=>{const r=check('herb',9);r.ok?outcome(r.s+' You keep your eyes low and your steps slow. She lets you go.'):fight(['bear'],'field','arrive',{flee:1,reward:5})}],
  ['Stand your ground',()=>fight(['bear'],'field','arrive',{flee:1,reward:5})]]}),
 chapel:()=>({t:'A roofless chapel',x:'Night falls near a chapel with no roof and a crypt door hanging off one hinge.',c:[
  ['Shelter inside for the night',()=>{if(Math.random()<.4){log('Something stirs in the crypt.');fight(['bones','bones','bones'],'barrow','arrive',{flee:1})}else{S.party.forEach(c=>c.hp=Math.min(c.max,c.hp+Math.ceil(c.max/2)));outcome('The night passes quietly under the stars. You wake rested.')}}],
  ['Search the crypt (Guile)',()=>{const r=check('guile',9);if(r.ok){S.gold+=20;S.pot.heal=(S.pot.heal||0)+1;outcome(r.s+' Behind a loose slab: 20 gold and a stoppered healing draught.')}else fight(['bones','bones','bones'],'barrow','arrive',{flee:1})}],
  ['Walk on',()=>arrive()]]}),
 fair:()=>({t:'A village fair',x:'Bunting, a maypole, and the smell of roasting pork. Half the valley has come to wrestle, shoot and drink.',c:[
  ['Wrestle the miller\u2019s son (Strength)',()=>{const r=statCheck('str',14);if(r.ok){S.gold+=15;outcome(r.s+' The crowd roars. You win a purse of 15 gold.')}else{r.c.hp=Math.max(1,r.c.hp-3);outcome(r.s+` ${r.c.name} is thrown into the mud, to great applause.`)}}],
  ['Shoot at the butts (Bow)',()=>{const r=check('bow',11);if(r.ok){S.gold+=20;improve(r.c,'bow',.5);outcome(r.s+' Three in the gold. The prize is 20 gold.')}else outcome(r.s+' A respectable showing, and no prize.')}],
  ['Buy everyone a hot meal (4 gold)',()=>{S.gold-=4;S.party.forEach(c=>c.hp=Math.min(c.max,c.hp+6));outcome('Pork, apples and dark ale. Everyone feels better.')},S.gold<4]]}),
 deserter:()=>({t:'A man in the ditch',x:'A young man in a torn Hollin Keep tabard lies in the ditch with a crossbow bolt in his shoulder. "I ran," he says. "Sir Oswin hangs men who ask where the grain goes. Please."',c:[
  ['Bind his shoulder and let him go',()=>{S.flags.spared=1;outcome('You draw the bolt and bind the wound. He says his name is Col, and that he will not forget you.')}],
  ['Hand him to the Varnholt watch (10 gold)',()=>{S.gold+=10;S.flags.turnedIn=1;repAdd(1,'east');outcome('The watch pays 10 gold for a deserter, and Hedda\u2019s people start calling you reliable. Col does not look back as they lead him off.')}],
  ['Take his purse',()=>{const g=R(4,9);S.gold+=g;S.flags.robbed=1;outcome(`He has ${g} gold and no strength to stop you. Behind you he begins to curse your names, one by one.`)}]]}),
 pedlar:()=>({t:'Oda the pedlar',x:'A pedlar with a tray of charms and stoppered bottles falls into step beside you. "A healing draught, friends? Twelve gold, and cheap at that."',c:[
  ['Pay her price (12 gold)',()=>{S.gold-=12;S.pot.heal=(S.pot.heal||0)+1;S.flags.pedlar='fair';outcome('Oda wraps the bottle in straw. "I walk every road in the Marches. I\u2019ll find you again."')},S.gold<12],
  ['Palm a bottle while she talks (Guile)',()=>{const r=check('guile',8);S.flags.pedlar='cheat';if(!r.ok)repAdd(-1);if(r.ok){S.pot.heal=(S.pot.heal||0)+1;outcome(r.s+' The bottle is up your sleeve before she finishes her patter. She counts her tray twice as she walks away.')}else outcome(r.s+' She catches your wrist. "Thief," she says, loud enough for the whole road to hear.')}],
  ['No, thank you',()=>arrive()]]}),
 ashfall:()=>({t:'The burnt hamlet',x:'Grey ash lies over a hamlet of six houses. The Choir passed through last week. A few survivors sift the ruins for anything left.',c:[
  ['Share your provisions (4)',()=>{S.food-=4;repAdd(1);outcome('They eat in silence, then press your hands. Word of it will travel the valley ahead of you.')},S.food<4],
  ['Search the chapel ruins (Lore)',()=>{const r=check('lore',10);if(r.ok){addIng('ash',2);outcome(r.s+` Under the altar stone you find 2 Ashroot and a hymn-sheet. In its margin a monk has written how the chapel used that root, and ${r.c.name} knows the old herb-names well enough to read it.`+learn(`${r.c.name} copies it out.`,'stone'))}else outcome(r.s+' Only cinders and a melted bell-clapper.')}],
  ['Walk on',()=>arrive()]]}),
 duel:()=>({t:'A knight on the bridge',x:'A hedge-knight in dented harness blocks a narrow bridge. "None cross without a bout. First blood, my purse against yours."',c:[
  ['Accept (Fighting)',()=>{const r=check('blade',12);if(r.ok){S.gold+=25;repAdd(1);improve(r.c,'blade',.5);outcome(r.s+' First blood is yours. He pays 25 gold, laughing, and will tell every inn from here to Varnholt.')}else{S.gold=Math.max(0,S.gold-15);r.c.hp=Math.max(1,r.c.hp-6);outcome(r.s+` ${r.c.name} takes a cut across the arm. You pay him 15 gold.`)}}],
  ['Decline politely (Speech)',()=>{const r=check('speech',8);outcome(r.s+(r.ok?' He bows and lets you pass.':' He calls you cowards, but steps aside.'))}]]}),
 storm:()=>({t:'Storm on the road',x:'Rain comes sideways off the hills. You shelter in a byre for a day, eating into provisions.',c:[
  ['Wait it out',()=>{S.day++;payday();S.food=Math.max(0,S.food-S.party.length);arrive();render()}]]})};

const EV={
 pedlar_back:()=>S.flags.pedlar=='fair'?{t:'Oda again',x:'The pedlar Oda waves from a milestone. "My honest friends! I have something for you, and no charge."',c:[['Take her gift',()=>{S.flags.pedlarBack=1;S.pot.heal=(S.pot.heal||0)+1;outcome('Another healing draught, and a tip besides.'+learn('Oda leans in and tells you a brewer\u2019s secret she was paid for in Varn.'))}]]}:{t:'Oda again',x:'The pedlar Oda is waiting where the road narrows, with three hard men who are not selling anything. "That\u2019s them," she says.',c:[
  ['Fight',()=>{S.flags.pedlarBack=1;fight(['cutpurse','cutpurse','brig'],'field','arrive',{flee:1})}],
  ['Pay her back, with interest (20 gold)',()=>{S.flags.pedlarBack=1;S.gold-=20;repAdd(1);outcome('You count out 20 gold. Oda sniffs, and the hard men drift away.')},S.gold<20]]},
 intro:()=>({t:'The black harvest',x:'Every night a bell rings over Harrowgate, but the town has no bell. Every morning more of the crops have turned to ash.\n\nThe ringers are the Ash Choir, hooded singers from the ruined Greywater Abbey. They have hung three cursed bells in far-off places. Break all three, and you can get into the abbey and stop them.\n\nThe reeve, who runs the town, will pay you to try.',c:[
  ['Take the reeve\u2019s purse (30 gold)',()=>{S.gold+=30;log('The reeve pays 30 gold. Find the three bells.');arrive();render()}]]}),
 site_barrow:()=>S.bells.barrow?{t:'Old Barrow',x:'The barrow is silent now. Grass already creeps over the stone mouth.',c:[['Back to the road',()=>cont('map')]]}:{t:'Old Barrow',x:PL.barrow.d+' '+vr('barrow').x,c:[
  ['Descend into the barrow',()=>fight([...vr('barrow').f],'barrow','map',{bell:'barrow',reward:20})],
  ['Study the carvings first (Lore)',()=>{S.flags.st_barrow=1;const r=check('lore',9);outcome(r.s+(r.ok?' The carvings show the barrow-king burned in his own pyre. Beside the flames the carvers cut the mixture they threw on him so he would not rise.'+learn(`${r.c.name} works out the old signs.`,'grave'):' The carvings are worn smooth.'),'site')},S.flags.st_barrow],
  ['Leave for now',()=>cont('map')]]},
 site_dmill:()=>S.bells.dmill?{t:'Drowned Mill',x:'The wheel has stopped at last. Frogs sing on the black pond.',c:[['Back to the road',()=>cont('map')]]}:{t:'Drowned Mill',x:PL.dmill.d+' '+vr('dmill').x,c:[
  ['Wade in',()=>fight([...vr('dmill').f],'mill','map',{bell:'dmill',reward:20})],
  ['Leave for now',()=>cont('map')]]},
 site_tower:()=>S.bells.tower?{t:'Sentinel Tower',x:'Only wind moves through the broken belfry now.',c:[['Back to the road',()=>cont('map')]]}:{t:'Sentinel Tower',x:PL.tower.d+' '+vr('tower').x,c:[
  ['Creep up the stair (Guile)',()=>{const r=check('guile',10);log(r.ok?'You catch the watch unawares.':'A chorister sees you coming.');fight([...vr('tower').f],'moor','map',{bell:'tower',reward:25,ambush:r.ok})}],
  ['Storm the tower (noisy: one more chorister joins the fight)',()=>fight([...vr('tower').f,'cult'],'moor','map',{bell:'tower',reward:25})],
  ['Leave for now',()=>cont('map')]]},
 site_oak:()=>{const q=S.q.daughter;
  if(q==1)return {t:'Hollow Oak',x:'A girl of about twelve sits by the fire in the oak\u2019s roots: Elsbet. Beside her the hedge-witch Morwen stirs a pot. "She came to me sick with the ash-cough," Morwen says. "Out there the Choir\u2019s hounds are still hunting her scent. I won\u2019t send her into their mouths."',c:[
   ['Persuade Morwen you can keep her safe (Speech)',()=>{const r=check('speech',9);if(r.ok){S.q.daughter=2;outcome(r.s+' Morwen studies you for a long moment, then wraps Elsbet in a shawl and gives her to you.','map')}else{log('Morwen is not convinced. The hounds howl in the dark.');fight(['hound','hound','hound'],'field','map',{q:'daughter'})}}],
   ['Go out and kill the hounds',()=>fight(['hound','hound','hound'],'field','map',{q:'daughter'})],
   ['Leave for now',()=>cont('map')]]};
  return {t:'Hollow Oak',x:PL.oak.d+' She trades in what she knows.'+(q>=2?' "Give the reeve my regards," she says.':''),c:[
   ['Pay for a lesson in herb-lore (15 gold)',()=>{S.gold-=15;const t=learn('Morwen shows you the herbs, one by one.');outcome(t?'Morwen talks for an hour and you scribble by firelight.'+t:'She has nothing left to teach you.','site')},S.gold<15||REC.every(r=>S.known.includes(r.id))],
   ['Buy a bundle of herbs (10 gold for 3)',()=>{S.gold-=10;SND.fx('coin');const got=[];for(let i=0;i<3;i++){const k=pick(Object.keys(ING));addIng(k,1);got.push(ING[k])}outcome('She fills your satchel: '+got.join(', ')+'.','site')},S.gold<10],
   ['Rest by her fire (10 gold)',()=>{S.gold-=10;S.day++;payday();S.party.forEach(c=>c.hp=c.max);outcome('You sleep in the roots of the oak and wake whole.','site')},S.gold<10],
   ['Leave',()=>cont('map')]]}},
 site_cave:()=>S.q.hask==3?{t:'Smugglers\u2019 Cave',x:'Only gulls and broken barrels now. The tide comes in over the place where Red Hask fell.',c:[['Back to the road',()=>cont('map')]]}:{t:'Smugglers\u2019 Cave',x:PL.cave.d+' Tonight a dozen lanterns burn inside, and a voice is counting coins.',c:[
  ['Creep in along the ledge (Guile)',()=>{const r=check('guile',10);log(r.ok?'You reach the lantern-light unseen.':'A loose stone clatters. "Who\u2019s there?"');fight(['chief','brig','archer','brig'],'cave','map',{q:'hask',ambush:r.ok})}],
  ['Walk in with blades drawn',()=>fight(['chief','brig','archer','brig'],'cave','map',{q:'hask'})],
  ['Leave',()=>cont('map')]]},
 q_daughter:()=>({t:'Home to Harrowgate',x:'The reeve runs the length of the market square when he sees Elsbet. Half the town comes out to watch.',c:[
  ['Accept his thanks',()=>{S.q.daughter=3;S.gold+=40;repAdd(2,'west');S.party.forEach(c=>{c.hp=c.max;c.grace=c.gmax});SND.fx('coin');log('Quest done: The reeve\u2019s daughter. 40 gold.');outcome('He presses 40 gold on you and the town feeds you like heroes. Everyone is restored.','town')}]]}),
 q_doors:()=>({t:'The ash-marked doors',x:'Inside the gate a watch-sergeant with a lantern stops you. Her name is Hedda, and she looks as if she has not slept in a week. "Someone draws ash crosses on doors in the Wick, the alleys behind the tanneries," she says. "Every house they mark loses a son to the Choir within the month. I have six men and a city of ten thousand. I can pay you, if you\u2019ll go in tonight."',c:[
  ['Go into the Wick with Hedda',()=>{S.flags.doorsSeen=1;fight(['cult','cutpurse','cutpurse','cultbow'],'alley','town',{q:'doors',reward:20})}],
  ['Ask the beggars where the Choir meets (Speech)',()=>{S.flags.doorsSeen=1;const r=check('speech',9);if(r.ok){log(r.s+' A one-eyed beggar sells you the hour and the door. You catch the cell at prayer.');fight(['cult','cutpurse','cultbow'],'alley','town',{q:'doors',reward:20,ambush:1})}else{log(r.s+' The beggars take your coin and warn the Choir.');fight(['cult','cutpurse','cutpurse','cultbow','cult'],'alley','town',{q:'doors',reward:20})}}],
  ['Not tonight',()=>{S.flags.doorsSeen=1;S.q.doors=1;log('Quest taken: The ash-marked doors. '+QD.doors.s[1]);cont('town')}]]}),
 site_keep:()=>S.q.doors>=3?{t:'Hollin Keep',x:'The granary doors stand open. Carts creak down the crag road towards the hungry villages, and Sir Oswin\u2019s chair stands empty in the hall.',c:[['Back to the road',()=>cont('map')]]}:{t:'Hollin Keep',x:'The keep squats on its crag above the Varn road, flying the bishop\u2019s colours beside a grey banner stitched with a gold bell. Its granary towers are full. Sir Oswin Marle, the castellan, keeps a company of crossbowmen on the wall. Hedda\u2019s advice: \u201cDon\u2019t stand in the yard trading bolts with them. Send your blades straight at the crossbows.\u201d'+(S.flags.spared?' Among the faces on the wall you spot Col, the deserter you spared. He nods towards the postern.':S.flags.robbed?' A voice on the wall shouts your names. Col, the deserter you robbed, made it home and warned them.':''),c:[
  ...(S.flags.spared?[['Meet Col at the postern',()=>{log('At dusk Col unbars the postern and points you at the crossbowmen\u2019s stair.');fight(['guard','xbowman','castellan'],'castle','site',{q:'keep',reward:30,ambush:1})}]]:[]),
  ['Parley with the garrison (Speech)',()=>{S.flags.parleyTried=1;const r=check('speech',11);if(r.ok){log(r.s+' You tell the crossbowmen where the grain goes and who starves for it. Half of them unstring their bows and walk down the crag road.');fight(['guard','castellan'],'castle','site',{q:'keep',reward:30})}else outcome(r.s+' Sir Oswin has the parley flag shot down. They know you now.','site')},S.flags.parleyTried||S.q.doors>=3],
  ['Storm the gate',()=>fight(['guard','xbowman','xbowman','guard','castellan'].concat(S.flags.robbed?['xbowman']:[]),'castle','site',{q:'keep',reward:30})],
  ['Slip in by the postern at dusk (Guile)',()=>{const r=check('guile',S.flags.robbed?13:11);if(r.ok){log(r.s+' You are inside the bailey before the bell is rung.');fight(['guard','xbowman','castellan'],'castle','site',{q:'keep',reward:30,ambush:1})}else{log(r.s+' A dog barks. The wall fills with crossbows.');fight(['guard','xbowman','xbowman','xbowman','guard','castellan'],'castle','site',{q:'keep',reward:30})}}],
  ['Back to the road',()=>cont('map')]]},
 q_letter:()=>({t:'Father Aubin',x:'Father Aubin is a thin man with ink on his fingers. He turns the letter over twice before opening it.',c:[
  ['Hand it over unopened',()=>{S.q.letter=4;S.gold+=30;log('Quest done: The bishop\u2019s letter. 30 gold.');outcome('He reads, goes pale, and pays you 30 gold to forget his face.','town')}],
  ['Break the seal first (Guile)',()=>{const r=check('guile',9);if(r.ok){S.q.letter=3;S.gold+=30;outcome(r.s+' You lift the wax with a warm knife. The bishop of Varnholt writes that the Choir\u2019s silver has been paid, and that Greywater\u2019s lands will pass to the cathedral when the harvest fails. You reseal it, and Aubin pays you 30 gold.','town')}else{S.q.letter=4;outcome(r.s+' The wax cracks in your hands. Aubin sees it, takes the letter, and pays you nothing.','town')}}]]}),
 q_bishop:()=>({t:'The bishop of Varnholt',x:'The bishop receives you in a cold gallery and dismisses his chaplain. "You read my letter," he says. It is not a question.',c:[
  ['Take his silver for your silence (80 gold)',()=>{S.q.letter=4;S.gold+=80;SND.fx('coin');log('Quest done: The bishop\u2019s letter. 80 gold.');outcome('He counts out eighty gold coins, each one a little heavier than it should be.','town')}],
  ['Make him open the reliquary to you (Speech)',()=>{const r=check('speech',11);if(r.ok){S.q.letter=4;S.party.forEach(c=>{c.sk.faith++;c.gmax++;c.grace=c.gmax});log('Quest done: The bishop\u2019s letter. Everyone\u2019s Faith rises by 1.');outcome(r.s+' Trembling, he unlocks the reliquary of the four wardens and lets each of you kneel before it. Every companion\u2019s Faith rises by 1.','town')}else{log('He calls for his guards.');fight(['guard','guard','guard'],'castle','town',{q:'bishop'})}}]]}),
 site_abbey:()=>bellsDone()<3?{t:'Greywater Abbey',x:`${PL.abbey.d} Bells silenced: ${bellsDone()} of 3. The gate will not yield.`,c:[['Back to the road',()=>cont('map')]]}:{t:'Greywater Abbey',x:'With the three bells broken the gate stands open. In the roofless nave the Ash Cantor lifts the last bell, and the Choir turns to face you. Each toll of his bell mends his choristers: they must fall before he does.'+vr('abbey').x+(S.gold>=150&&S.party.some(c=>ARM[c.armor].a<3)?` You carry ${S.gold} gold, and not all of you wear real armour. Varnholt\u2019s armourers are two days back.`:'')+(S.flags.pilgrim?' At a side door you meet the grey-cloaked pilgrim you fed on the road. He has barred the vestry, and one of the Cantor\u2019s choristers will not join this fight.':''),c:[
  ['End this',()=>{const f=[...vr('abbey').f];if(S.flags.pilgrim){const i=f.findIndex(k=>k!='cantor');f.splice(i,1)}if(S.flags.swayed){const i=f.findIndex(k=>k!='cantor');if(i>=0)f.splice(i,1)}fight(f,'abbey','map',{final:1,reward:60})}],
  ['Call to the choristers by name (Speech)',()=>{S.flags.swayTried=1;const r=check('speech',12);if(r.ok){S.flags.swayed=1;outcome(r.s+' You name the villages they came from, and the mothers waiting there. One chorister lowers his knife and walks out through the broken door. He will not fight for the Cantor.','site')}else outcome(r.s+' They drown you out with the hymn. The Cantor smiles.','site')},S.flags.swayTried],
  ['Not yet',()=>cont('map')]]}};
function curEvent(){const id=S.event.id;return (ROAD[id]||EV[id])()}

