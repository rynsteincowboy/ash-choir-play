/* ---------- Act 3: The Great Bell (the blighted Marches, midwinter) ---------- */
const daysLeft=()=>Math.max(0,(S.flags.a3_dead||0)-S.day);
const ALLY={
 hedda:{n:'Hedda\u2019s watch',e:'Holds the causeway\u2019s flank: two fewer foes there.'},
 col:{n:'Col',e:'Scouts the cathedral: one fewer guard at the bell.'},
 vill:{n:'The pilgrim\u2019s villagers',e:'Brought 12 provisions and 2 healing draughts.'},
 hask:{n:'Red Hask\u2019s boats',e:'Row you round the crypt road\u2019s flooded stair: no checks needed there.'},
 chapter:{n:'The Chapter of Varnholt',e:'Canon Ivo blesses the company before the last fight: full health and grace.'},
 guild:{n:'The Emberforge Guild',e:'Sent three fire flasks, and a founder who knows how bells hang: the hangers have 1 less armour.'},
 iron:{n:'The Ironhall brotherhood',e:'Forty picks on the causeway: one fewer foe there, and they undermine the lake wall.'}};
const allies=()=>Object.keys(ALLY).filter(k=>S.flags['a3_ally_'+k]);
function act3Status(){return S.flags.a3_done?'the Marches are free':`midwinter in <b>${daysLeft()}</b> day${daysLeft()==1?'':'s'}`}
function act3Quest(){if(S.flags.a3_done)return `<p><b>The Great Bell</b>: done. The map stays open: bounties still need doing.</p>`;
 const ap=['cause','crypt','loft'].filter(k=>S.flags['a3_'+k]).map(k=>({cause:'the causeway',crypt:'the crypt road',loft:'the choir loft'})[k]);
 return `<p><b>The Great Bell</b>: stop the Founder at the Drowned Cathedral, north of the Drowned Mill, before midwinter (${daysLeft()} days). ${ap.length?'Approaches taken: '+ap.join(', ')+'. ':''}Each approach weakens the last fight but costs days.</p>${allies().length?`<p class="mute">Allies: ${allies().map(k=>ALLY[k].n).join(', ')}.</p>`:''}${act3Leads()}`}
function act3Leads(){const L=[];if(S.q.doors>=2&&!S.flags.a3_ally_hedda&&!S.flags.a3_no_hedda)L.push('Sergeant Hedda in Varnholt');if(S.flags.spared&&!S.flags.a3_ally_col)L.push('Col at Kessel Ford');if(S.flags.pilgrim&&!S.flags.a3_ally_vill)L.push('the pilgrim\u2019s people at Harrowgate');if(S.flags.haskDeal&&!S.flags.a3_ally_hask)L.push('Red Hask at the Smugglers\u2019 Cave');return L.length?`<p class="mute">Who might answer your call: ${L.join(', ')}.</p>`:''}

PL.cath={n:'The Drowned Cathedral',x:575,y:58,t:'site',show:()=>S.act>=3,ic:()=>`<path d="M-26 12h52" stroke="#2f5d63" stroke-width="6"/><path d="M-18 8v-22l6-10v-6l6 6v32zM4 8v-30l7-12l7 12v30z" fill="${S.flags.a3_done?'#8a8676':'#4a4741'}"/>${S.flags.a3_done?'':BELL(0,-2,.5,0,'#d6b36f')}`,d:'Where the Drowned Mill\u2019s pond runs out into the black lake, the spires of a cathedral older than Varnholt stand up out of the water. The Founder is raising the Great Bell in its flooded nave.'};
RD.push(['dmill','cath',1],['varn','cath',2]);

Object.assign(FOE,{
 hanger:{n:'Bell hanger',shrug:1,hp:26,d:[0,0],r:0,cd:999,sk:0,a:2,spd:0,k:'hanger',sc:1.2},
 founder3:{n:'The Founder',hp:95,d:[4,9],r:1,cd:1.4,sk:7,a:3,spd:1.6,k:'man',col:'#3a2a1c',wk:'mace',hg:'hat',ar:'brig',sc:1.25,boss:1,toll:2,grow:.5,growMax:4,tollT:7,
  wave:(u,U)=>{if(S.flags.a3_loft){ft(u,'the loft is silent','#ffd27a');log('The Founder calls to the choir loft. Nobody answers: the choristers have laid down their knives.');return}ft(u,'to me, my choir!','#ff8a7a');log('Choristers pour down from the loft.');['cult','cultbow'].forEach((f,j)=>{const F=FOE[f],hp=Math.round((F.hp+6)*(S.combat.fs||1));U.push({id:'w'+j,side:'e',f,n:F.n,x:13.4,y:2.5+j*4,hp,max:hp,d:F.d,r:F.r,cd:F.cd,t:1.5,sk:F.sk+2,db:0,a:F.a,spd:F.spd,k:F.k,wk:F.wk,sc:1,fx:{},face:-1})})}}});
const DRIP={t:5,d:4};
function hanger(g,u,P,ts){
 const cut=u.hp<=0;g.fillStyle='rgba(0,0,0,.3)';g.fillRect(-.16,.22,.32,.1);
 g.fillStyle=P('#5a574e');g.fillRect(-.14,.12,.28,.2);g.fillStyle=P('#3a3832');g.fillRect(-.14,.12,.28,.04);
 g.strokeStyle=P('#b08d57');g.lineWidth=.035;const top=cut?-.05:-1.4;for(let y=.12;y>top;y-=.09){g.beginPath();g.ellipse(Math.sin(y*20+ts/400)*.006,y,.03,.045,0,0,7);g.stroke()}
 if(!cut){g.fillStyle='rgba(255,210,122,.25)';g.beginPath();g.arc(0,-.2,.12+.02*Math.sin(ts/300),0,7);g.fill()}}

/* the flooded nave */
TERR.nave={top:'#2e3a3c',bot:'#1c2628',hi:'rgba(150,190,200,.14)',lo:'rgba(0,0,0,.35)'};
PROPS.nave=(g,w,h,s,r)=>{
 g.fillStyle='rgba(40,80,90,.45)';g.beginPath();g.moveTo(0,h);for(let x=0;x<=w;x+=s*.5)g.lineTo(x,h-s*(1.3+Math.sin(x*.05)*.2));g.lineTo(w,h);g.fill();
 g.fillStyle='rgba(40,80,90,.35)';g.beginPath();g.moveTo(0,0);for(let x=0;x<=w;x+=s*.5)g.lineTo(x,s*(1.1+Math.sin(x*.04)*.15));g.lineTo(w,0);g.fill();
 g.strokeStyle='rgba(160,210,220,.25)';g.lineWidth=1.5;for(let i=0;i<20;i++){const x=r()*w,y=r()<.5?r()*s:h-r()*s;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+s*.2,y-3,x+s*.4,y);g.stroke()}
 for(let i=0;i<6;i++){[s*1.1,h-s*1.1].forEach(y=>{const x=s*(1.2+i*2.3);g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(x+s*.08,y+s*.1,s*.38,s*.16,0,0,7);g.fill();g.fillStyle='#5a5850';g.beginPath();g.arc(x,y,s*.32,0,7);g.fill();g.fillStyle='#6e6b62';g.beginPath();g.arc(x-s*.08,y-s*.08,s*.2,0,7);g.fill()})}
 g.fillStyle='rgba(214,179,111,.12)';g.beginPath();g.ellipse(w*.88,h*.5,s*1.6,s*2.6,0,0,7);g.fill()};
FOG.nave='rgba(180,210,220,.08)';LIT.nave=[[.88,.5,'#ffd27a',4],[.1,.15,'#9fe0d0',3],[.1,.85,'#9fe0d0',3]];MOTE.nave=['#cfe0e0',.3,1];
HAZ.nave=(C,dt)=>{for(const u of C.u)if(u.f=='hanger'&&u.px!=null){u.x=u.px;u.y=u.py}
 if(C.fell||C.over)return;
 /* while the Founder lives, each toll shakes molten bronze off the chains onto anyone cutting a hanger */
 const fo=C.u.find(u=>u.f=='founder3'&&!u.dead);C.drip=(C.drip||0)+dt;
 if(fo&&C.drip>=DRIP.t){C.drip=0;let hit=0;for(const h of C.u)if(h.f=='hanger'&&!h.dead)for(const p of C.u)if(p.side=='p'&&!p.dead&&Math.hypot(p.x-h.x,p.y-h.y)<1.6){dmg(p,DRIP.d,'#ffb347');hit=1}
  if(hit){C.fx.push({k:'fire',x:12.6,y:4.5,t:.5,m:.5});if(!C.dripSaid){C.dripSaid=1;log('Molten bronze rains off the chains onto anyone at the hangers. Kill the Founder, or be quick.');ft(fo,'Burn beneath my bell!','#ffd27a')}}}const hs=C.u.filter(u=>u.f=='hanger');if(hs.length&&hs.every(u=>u.dead)){C.fell=1;SND.fx('toll');log('The last hanger parts. The Great Bell falls.');C.u.filter(u=>u.side=='e'&&!u.dead).forEach(u=>{u.hp=0;u.dead=true;ft(u,'crushed','#ffd27a')});C.fx.push({k:'ring',x:11,y:4.5,t:1.2,m:1.2});C.sh=.5}};

/* ---------- starting Act 3 ---------- */
function act3Start(){S.act=3;S.ended=null;S.flags.a3_dead=S.day+(S.flags.a2_col?24:25)+2;S.view='event';S.event={id:'a3_start'};log('Act 3: The Great Bell.');
 const best=['chapter','guild','iron'].filter(k=>fac(k)>=2).sort((a,b)=>fac(b)-fac(a))[0];if(best)S.flags['a3_ally_'+best]=1;if(best=='guild')S.pot.fire=(S.pot.fire||0)+3}
Object.assign(A,{act3:()=>{act3Start();render()},keepon:()=>{S.ended=null;S.view=PL[S.loc].t=='town'?'town':'map';render()}});

Object.assign(EV,{
 a3_start:()=>({t:'The Great Bell',x:`You follow the wagon ruts back up into the Greymoot Pass. From the top you can see the Marches spread out below, and your heart sinks: the black harvest has come back. Harrowgate\u2019s fields are grey again, and over the lake beyond the Drowned Mill hangs a pall of smoke. Midwinter is ${daysLeft()} days away. On midwinter night the Great Bell will toll over all the Marches.${S.flags.a3_ally_chapter?' A letter from Canon Ivo finds you at the pass: the Chapter will meet you at the cathedral.':S.flags.a3_ally_guild?' A Guild rider catches you at the pass with three fire flasks and a note from Vane: "A founder who knows how bells hang will meet you at the lake."':S.flags.a3_ally_iron?' Maud Ferrow and forty miners are already on the road behind you. "We\u2019re not done with him," she says.':''}`,c:[
  ['Go down into the Marches',()=>{crossTo('marches','pass',S.flags.a2_col?2:3,'You cross back over the Greymoot into the blighted Marches.');outcome('You stand at the head of the Greymoot pass, two days above Greywater. The Drowned Cathedral is on your map, north of the Drowned Mill. Old friends may answer your call, if you can spare the days to find them.','map')}]]}),
 a3_hedda:()=>({t:'Sergeant Hedda',x:'Hedda meets you in the gatehouse, thinner and greyer. "The Wick\u2019s full of ash crosses again," she says. "If you\u2019re going for the lake, the watch is going with you. Six men, and me."',c:[
  ['Welcome her',()=>{S.flags.a3_ally_hedda=1;log('Ally: Hedda\u2019s watch.');outcome('"We hold the causeway\u2019s flank," she says. "You do the rest."','town')}]]}),
 a3_col:()=>({t:'Col',x:'Col is drinking alone in the garrison tavern at Kessel. He looks up and grins. "Over the mountains and back again. Going somewhere worse?"',c:[
  ['Ask him to scout the cathedral',()=>{S.flags.a3_ally_col=1;log('Ally: Col.');outcome('"I\u2019ll find you a way in," he says, "and tell you who\u2019s standing where."','town')}]]}),
 a3_vill:()=>({t:'The pilgrim\u2019s people',x:'The grey-cloaked pilgrim you fed on the road is in Harrowgate\u2019s square with half his village behind him, carts and all. "You fed me when you had little," he says. "We have little too. Take it."',c:[
  ['Accept their gift',()=>{S.flags.a3_ally_vill=1;S.food+=12;S.pot.heal=(S.pot.heal||0)+2;log('Ally: the pilgrim\u2019s villagers. 12 provisions and 2 healing draughts.');outcome('Twelve provisions and two healing draughts, pressed on you by people who can spare neither.','town')}]]}),
 site_cath:()=>{const done=k=>S.flags['a3_'+k];if(S.flags.a3_done)return {t:'The Drowned Cathedral',x:'The lake is still. The spires stand silent in the water, and somewhere far below the Great Bell lies in the mud, never to ring.',c:[back()]};
  const left=['cause','crypt','loft'].filter(k=>!done(k)).length;
  return {t:'The Drowned Cathedral',x:PL.cath.d+` Midwinter is ${daysLeft()} days away. There are three ways in: the causeway, the crypt road and the choir loft. Each one taken weakens the Founder\u2019s defence, but costs days. You can also go straight for the bell.`+(allies().length?` With you: ${allies().map(k=>ALLY[k].n).join(', ')}.`:''),c:[
   ...(!done('cause')?[['The causeway assault (a battle, 1 day)',()=>{passDays(1);const f=['knight','cult','knight','cultbow','cult','cultbow'];let n=(S.flags.a3_ally_hedda?2:0)+(S.flags.a3_ally_iron?1:0);while(n-->0)f.pop();if(S.flags.a3_ally_hedda)log('Hedda\u2019s watch holds the causeway\u2019s left flank.');fight(f,'mill','site',{q:'a3cause',reward:30})}]]:[]),
   ...(!done('crypt')?[[S.flags.a3_ally_hask?'The crypt road, by Red Hask\u2019s boats (2 days)':'The crypt road (Guile and Lore, 2 days)',()=>{passDays(2);if(S.flags.a3_ally_hask){S.flags.a3_crypt=1;outcome('Hask\u2019s men row you through the flooded crypts by lantern-light, under the nave, to the foot of the first hanger. You saw through half its chain from below. The Great Bell will hang by two hangers, not three.','site');return}const g=check('guile',11),l=check('lore',11);if(g.ok&&l.ok){S.flags.a3_crypt=1;outcome(g.s+' '+l.s+' You slip through the drowned crypts by the old burial maps, and come up under the first hanger. You saw through its chain from below. The Great Bell will hang by two hangers, not three.','site')}else{log(g.s+' '+l.s+' The drowned dead rise from their niches.');fight(['drowned','bones','drowned','bones'],'barrow','site',{q:'a3crypt',reward:20})}}]]:[]),
   ...(!done('loft')?[['The choir loft (Speech, 2 days)',()=>{passDays(2);S.flags.a3_loftTry=(S.flags.a3_loftTry||0)+1;const d=12-(S.flags.swayed?2:0)-(S.flags.a3_ally_vill?2:0);const r=check('speech',d);if(r.ok){S.flags.a3_loft=1;outcome(r.s+` You climb to the loft by the bell-ringers\u2019 stair and speak to the choristers, village sons, most of them, hungry and afraid. You tell them midwinter will kill their mothers too. One by one they lay down their knives. The Founder will call for his choir, and no one will come.`,'site')}else outcome(r.s+' They will not hear you. The hymn swells and drowns your words.','site')},S.flags.a3_loftTry>=2]]:[]),
   ['Go for the Great Bell',()=>{S.event={id:'a3_bell'};render()}],
   back()]}},
 a3_bell:()=>({t:'The Great Bell',x:`In the flooded nave the Great Bell hangs over the black water, bigger than a house, held by ${S.flags.a3_crypt?'two':'three'} bronze hangers chained to the vault. The Founder stands beneath it with a hammer. Each toll will be louder than the last. Cut every hanger and the bell falls; cut down the Founder\u2019s guard first, or he will.`+(S.flags.a3_ally_chapter&&!S.flags.a3_bless?' Canon Ivo has come in by the west door.':''),c:[
  ...(S.flags.a3_ally_chapter&&!S.flags.a3_bless?[['Kneel for Canon Ivo\u2019s blessing',()=>{S.flags.a3_bless=1;S.party.forEach(c=>{c.hp=c.max;c.grace=c.gmax});outcome('Ivo blesses you in the Chapter\u2019s name. Every companion is healed and their grace restored.','ev:a3_bell')}]]:[]),
  ['Fight',()=>{const f=['founder3','hanger','hanger','hanger','knight','cult','cult','cultbow'];if(S.flags.a3_crypt)f.splice(f.indexOf('hanger'),1);if(S.flags.a3_cause){f.splice(f.indexOf('knight'),1);f.splice(f.indexOf('cult'),1)}if(S.flags.a3_ally_col)f.splice(f.indexOf('cultbow'),1);
   fight(f,'nave','ev:a3_after',{q:'a3final',reward:80,boss:1});const C=S.combat;let hi=0;C.u.filter(u=>u.f=='hanger').forEach(u=>{const n=C.u.filter(v=>v.f=='hanger').length;u.x=u.px=12.6;u.y=u.py=n==2?(hi?6:3):1.6+hi*2.9;hi++;u.t=1e9;if(S.flags.a3_ally_guild)u.a=Math.max(0,u.a-1)});const fo=C.u.find(u=>u.f=='founder3');if(fo){fo.x=11.2;fo.y=4.5}}],
  back('Not yet')]}),
 a3_after:()=>({t:'The bell falls',x:'The Great Bell goes down into the black water with a sound that you feel in your teeth, and the lake closes over it. The Founder is dead beneath it. Out over the Marches the smoke is already thinning.'+(fac('chapter')>=2?' Canon Ivo wades out to where it sank. "The Chapter could raise it," he says quietly. "As a relic. As proof."':''),c:[
  ['Let it lie in the lake for ever',()=>{S.flags.a3_done=1;S.flags.a3_end='fall';S.view='end';S.ended='fall';render()}],
  ...(fac('chapter')>=2?[['Let the Chapter raise the bell',()=>{S.flags.a3_done=1;S.flags.a3_end='taken';S.view='end';S.ended='taken';render()}]]:[])]})});

/* Red Hask answers your call at the cave */
{const _cave=EV.site_cave;EV.site_cave=()=>S.act>=3&&S.flags.haskDeal&&!S.flags.a3_ally_hask?{t:'Smugglers\u2019 Cave',x:'Red Hask is mending a net by the fire. "The bell-founder\u2019s back in the Marches, they say," he says, before you can speak. "Bad for business. My boats know every stair of that drowned church."',c:[['Accept his boats',()=>{S.flags.a3_ally_hask=1;log('Ally: Red Hask\u2019s boats.');outcome('"Ask for the crypt road," Hask says. "We\u2019ll be waiting."','map')}],back()]}:_cave()}

HOOKS.push(()=>{if(S.act!=3||S.flags.a3_done)return null;const l=S.loc;
 if(l=='varn'&&S.q.doors>=2&&!S.flags.a3_ally_hedda)return 'a3_hedda';
 if(l=='kessel'&&S.flags.spared&&!S.flags.a3_ally_col)return 'a3_col';
 if(l=='harrow'&&S.flags.pilgrim&&!S.flags.a3_ally_vill)return 'a3_vill';
 return null});

Object.assign(QWIN,{
 a3cause:(C,m)=>{S.flags.a3_cause=1;return m+' The causeway is yours. Two of the Founder\u2019s guards will not be standing beside him.'},
 a3crypt:(C,m)=>{S.flags.a3_crypt=1;return m+' Beyond the crypt you come up under the first hanger and saw through its chain. The Great Bell will hang by two.'},
 a3final:(C,m)=>{S.flags.a3_won=1;return C.fell?'The last hanger parts. The Great Bell drops into the flooded nave and the lake swallows it, and the Founder with it.':'The Founder is dead, and you hack through the last hanger. The Great Bell drops into the lake.'}});

/* the midwinter deadline */
{const _r=render;render=function(){if(S&&S.act==3&&!S.flags.a3_done&&S.party&&S.view!='combat'&&S.view!='end'&&S.view!='build'&&S.day>S.flags.a3_dead){S.flags.a3_done=1;S.flags.a3_end='late';S.view='end';S.ended='late'}_r()}}

/* ---------- endings ---------- */
function epilogue(){
 const comp=S.party.map(c=>{const old=c.age>=40,w=c.inj>0,b=S.party.filter(o=>o!==c&&bondOf(c,o)>=6).map(o=>esc(o.name));
  return `<p><b>${esc(c.name)}</b> ${w?'carried the scars of the long road for the rest of their days, and ':''}${b.length?`stayed close to ${b.join(' and ')}, as sworn companions do. `:''}${old?'Grey before the winter was out, they settled at last in Harrowgate, where children asked for the story every night.':['took the road again in spring, and was never long in one place.','bought a house in Varnholt with the Guild\u2019s gold and was bored inside a year.','went home, and found that home had changed less than they had.'][[...c.name].reduce((a,ch)=>a+ch.charCodeAt(0),0)%3]}</p>`}).join('');
 const facs=['chapter','guild','iron'].map(k=>{const n=fac(k);return k=='chapter'?(S.flags.a3_end=='taken'?'The Chapter of Varnholt raised the Great Bell and hung it, silent, in the cathedral at Varnholt. Canon Ivo became bishop.':n>=2?'The Chapter tried the Founder\u2019s agents in Varnholt, and Canon Ivo wrote the history of the Choir.':'The Chapter never quite forgave you for keeping it out of the story.'):k=='guild'?(n>=2?'Guildmaster Vane made a great show of honouring you, and quietly took the old foundry for the Guild.':'The Emberforge Guild struck your names from its books.'):(n>=2?'Ironhall drank to you for a month. Maud Ferrow named a shaft after your company.':'The brotherhood went back down the mines and kept its own counsel.')});
 const rc=[];if(S.flags.a3_ally_hedda)rc.push('Hedda was made captain of the Varnholt watch.');if(S.flags.a3_ally_col)rc.push('Col drove cattle over the Greymoot every summer, and told the story in every bothy.');if(S.flags.haskDeal)rc.push('Red Hask kept his word, mostly.');if(S.q.daughter>=3)rc.push('Elsbet, the reeve\u2019s daughter, grew up to be a hedge-witch like Morwen.');
 return `<h3>What became of them</h3>${comp}<p>${facs.join(' ')}</p>${rc.length?`<p>${rc.join(' ')}</p>`:''}`}
const endSum=()=>`<dl style="grid-template-columns:auto 1fr;font-size:16px;margin-top:14px"><dt>Days</dt><dd>${S.day}</dd><dt>Battles won</dt><dd>${(S.stats||{}).wins||0}</dd><dt>Clues</dt><dd>${clues()} of 5</dd><dt>Allies</dt><dd>${allies().map(k=>ALLY[k].n).join(', ')||'none'}</dd></dl>`;
const endPage=(sc,title,txt)=>`<div class="ev evg">${scene(sc)}<div class="evt"><h2 style="margin-top:0;font-size:44px">${title}</h2>${txt}${epilogue()}<p class="res">The end of The Ash Choir. The map stays open: bounties, unfinished quests and the roads are all still there.</p><div class="row" style="margin-top:14px"><button class="pri" data-a="keepon">Keep playing</button><button data-a="build">Raise a new company</button></div>${endSum()}</div></div>`;
ENDS.fall=()=>endPage('end_win','The bell falls',`<p>The Great Bell lies in the mud of the lake, and it will never ring. By the first thaw the black harvest has lifted from every field in the Marches. Your company did it on day <b>${S.day}</b>, ${daysLeft()} days before midwinter.</p>`);
ENDS.taken=()=>endPage('end_win','The bell is taken',`<p>The Chapter\u2019s barges raise the Great Bell from the lake and carry it to Varnholt, where it hangs silent in the cathedral, a relic of a great wickedness. The blight lifts. But on the night it was hung, a sexton swears he heard it hum, very softly, all on its own.</p>`);
ENDS.late=()=>endPage('end_lose','Midwinter',`<p>On midwinter night the Great Bell tolls over the Marches, once, and every bell in every village answers it. In the morning the fields are ash from the sea to the mountains, and the villages are silent. Your company lived; little else did. Somewhere in the drowned cathedral, the Founder is already casting again.</p>`);
SCENE.a3_start=()=>sky('ash','a3')+mtns(230,'#4a4844',101)+`<path d="M0 380V280q300-20 600 0v100z" fill="#5a524a"/>`+flakes(11)+fig(260,350,1.3,'#4a4a3a',{head:'#c9a27a',hood:1})+fig(330,354,1.3,'#5a3a2a',{head:'#c9a27a'});
SCENE.site_cath=()=>sky(S.flags.a3_done?'day':'night','ct')+hills(220,'#1a2a2c',20)+`<path d="M0 380V250q300-10 600 0v130z" fill="#0f2228"/><path d="M200 250V130l20-40l20 40v120zM360 250V100l25-50l25 50v150z" fill="#3a3a36"/><path d="M240 250V170h120v80" fill="#2a2a26"/><path d="M270 250v-50q30-30 60 0v50z" fill="#0a1214"/>`+(S.flags.a3_done?'':`<circle cx="300" cy="220" r="60" fill="#ffd27a" opacity=".15"/>`)+`<path d="M0 300h600M60 330q30 6 60 0M380 320q30 6 60 0" stroke="#3a6a70" stroke-width="2" fill="none"/><path d="M0 330L120 300h100L80 380H0z" fill="#3a3632"/>`+fig(80,350,1.1,'#4a4a3a',{head:'#c9a27a'});
SCENE.a3_bell=()=>`<defs><radialGradient id="gb3"><stop offset="0" stop-color="#ffd27a" stop-opacity=".6"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient></defs><rect width="600" height="380" fill="#121a1c"/>${[60,160,440,540].map(x=>`<rect x="${x-18}" y="0" width="36" height="380" fill="#2a2e2c"/>`).join('')}<path d="M0 300h600v80H0z" fill="#0f2228"/><circle cx="300" cy="170" r="160" fill="url(#gb3)"/>${(S.flags.a3_crypt?[250,350]:[230,300,370]).map(x=>`<path d="M${x} 0V90" stroke="#b08d57" stroke-width="5" stroke-dasharray="6 3"/>`).join('')}${BELL(300,250,5,0,'#a8743a')}`+fig(300,320,1.1,'#3a2a1c',{head:'#c9a27a'});
SCENE.a3_after=()=>sky('day','af3')+hills(220,'#5a7a6a',20)+`<path d="M0 380V250q300-10 600 0v130z" fill="#3a6a70"/><path d="M200 250V130l20-40l20 40v120zM360 250V100l25-50l25 50v150z" fill="#6a6a62"/><circle cx="300" cy="280" r="40" fill="none" stroke="#cfe0e0" stroke-width="2" opacity=".6"/><circle cx="300" cy="280" r="70" fill="none" stroke="#cfe0e0" stroke-width="1.5" opacity=".4"/>`+fig(140,350,1.2,'#4a4a3a',{head:'#c9a27a'})+fig(190,354,1.2,'#5a3a2a',{head:'#c9a27a'});
Object.assign(INDOOR,{a3_bell:1});
SCENE.a3_hedda=()=>SCENE.q_doors();SCENE.a3_col=()=>SCENE.deserter();SCENE.a3_vill=()=>SCENE.q_daughter();

/* the Marches lie under blight in Act 3 */
{const _pd=pdesc;pdesc=function(k){const d=_pd(k);return S.act==3&&!S.flags.a3_done&&PL[k].t=='town'?d+' The black harvest has come back: the fields around are grey, and the market is short of bread.':d}}
