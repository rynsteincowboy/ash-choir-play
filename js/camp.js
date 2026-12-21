/* ---------- v1.67: campfire stories (one per companion) and Guile practice ---------- */
const TALE={
 soldier:'"My first battle, I was so scared I charged the wrong way. Straight at our own baggage carts. The sergeant gave me a medal for \u2018defending the supplies\u2019. I never told him." {n} stares into the fire. "I\u2019m telling you so you know: being scared is normal. Running the right way is the trick."',
 hunter:'"My mother taught me to track. She said the forest always tells you who walked through it, if you\u2019re quiet enough to listen." {n} pokes the fire. "She went into the woods the winter the Choir came, and the forest never told me where."',
 scholar:'"I was the youngest copyist at the abbey. I copied the same hymn four hundred times. Then one night I read what it really said, backwards." {n} lowers their voice. "That\u2019s the hymn the bells sing now. I left before morning."',
 herbalist:'"My grandmother could cure anything except bad manners." {n} grins. "She once made a lord drink a draught so bitter he apologised to his own horse. I\u2019m still working out the recipe."',
 cleric:'"People think faith means never being afraid. It doesn\u2019t." {n} turns a small wooden charm over in their hands. "It means being afraid and walking up to the bell anyway, because someone has to. Tonight, that\u2019s us."',
 cutpurse:'"Want to know the best thing I ever stole?" {n} leans in. "A bishop\u2019s hat. Just the hat. He was still wearing it." A pause. "I gave it back. It didn\u2019t suit me."',
 smith:'"My father said steel remembers every hammer blow. Get one wrong and the blade will snap when it matters most." {n} rubs their scarred hands. "I think people are a bit like that too."',
 pedlar:'"I once sold the same goat three times in one day. To the same farmer." {n} laughs until they cough. "He knew. He just liked the goat\u2019s company on the walk home."',
 none:'"I don\u2019t have a big story," says {n}. "I just looked at the bells, and the ash, and all of you, and thought: well, somebody has to." The fire crackles.'};
const tellers=()=>S.party.filter(c=>!(S.tales||{})[c.name]);
ROAD.campfire=()=>{const c=tellers()[0];if(!c)return {t:'A quiet night',x:'You make camp. Nobody has a story tonight, which is a story of its own.',c:[['Sleep',()=>arrive()]]};
 return {t:'Stories by the fire',x:`You make camp off the road. Sparks drift up into the dark, and ${esc(c.name)} starts to talk.<br>`+TALE[mainPath(c)||'none'].replace(/\{n\}/g,esc(c.name)),c:[
 [`Listen to the end`,()=>{S.tales=S.tales||{};S.tales[c.name]=1;S.party.forEach(p=>p.hp=Math.min(p.max,p.hp+2));deed('tale_'+c.name,1,`Heard ${c.name}\u2019s story`);outcome(`Everyone goes to sleep a little closer than before. The company wakes rested (+2 health each).`)}],
 ['Tell a silly story of your own (Speech)',()=>{S.tales=S.tales||{};S.tales[c.name]=1;const r=check('speech',10);if(r.ok){S.party.forEach(p=>{p.hp=Math.min(p.max,p.hp+3);p.grace=Math.min(p.gmax||0,(p.grace||0)+1)});deed('tale_'+c.name,2,'Made the whole camp laugh');outcome(r.s+' Your story about the duck that became a magistrate goes down very well. Someone laughs so hard they fall off their log. Everyone wakes in a good mood (+3 health each, and a little grace back).')}
  else{S.party.forEach(p=>p.hp=Math.min(p.max,p.hp+2));deed('tale_'+c.name,1,`Heard ${c.name}\u2019s story`);outcome(r.s+' Your story about the duck goes on a bit long. Halfway through, you notice everyone is asleep. Still, it was a restful night (+2 health each).')}}]]}};
/* the fire is lit now and then on longer journeys, once a companion has a story to tell */
{const _t=travel;travel=function(to){const d=(nb(S.loc).find(n=>n.to==to)||{}).d||1;const r=_t.apply(this,arguments);
 if(S.view=='event'&&S.event&&ROAD[S.event.id]&&!['pell','bridge','campfire'].includes(S.event.id)&&S.region!='fells'&&S.day>=3&&S.flags.tut&&tellers().length&&Math.random()<.3){S.event={id:'campfire'};render()}return r}}
/* these three only arrive through their own wrappers, never from the ordinary random pick */
['pell','bridge','campfire'].forEach(k=>{if(ROAD[k])ROAD[k].ok=()=>false});
