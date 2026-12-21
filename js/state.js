/* the weapon skill a companion fights with now (their best close-combat skill if they carry a bow) */
function meleeSk(c){const w=WEAP[c.weapon];if(w&&MELEE_SK.includes(w.sk))return w.sk;return MELEE_SK.reduce((a,b)=>(c.sk[b]||0)>(c.sk[a]||0)?b:a,'sword')}
/* sk.blade: read = best of Sword, Axe, Mace, Spear; raise = raises the weapon in hand. Old saves: their Blade becomes the skill of
   the weapon they carry, and half of it goes to the other three (training carries over a little). */
function skFix(c){if(!c||!c.sk)return c;const d=Object.getOwnPropertyDescriptor(c.sk,'blade');if(d&&d.get)return c;
 const old=d&&typeof d.value=='number'?d.value:null;if(d)delete c.sk.blade;for(const k of MELEE_SK)c.sk[k]=c.sk[k]||0;
 if(old!=null){const w=WEAP[c.weapon],main=w&&MELEE_SK.includes(w.sk)?w.sk:'sword';for(const k of MELEE_SK)c.sk[k]=Math.max(c.sk[k],k==main?old:Math.floor(old/2))}
 Object.defineProperty(c.sk,'blade',{enumerable:false,configurable:true,get(){return Math.max(...MELEE_SK.map(k=>this[k]||0))},set(v){const k=meleeSk(c),dv=v-Math.max(...MELEE_SK.map(k=>this[k]||0));this[k]=Math.max(0,Math.min(10,(this[k]||0)+dv))}});return c}
function skFixAll(){if(S&&S.party)S.party.forEach(skFix)}
function mkChar(name,origin,paths,weapon,armor){
 const c={name:name||'Nameless',origin,paths:[...paths],str:4,agi:4,wit:4,vig:4,sk:{sword:0,axe:0,mace:0,spear:0,bow:0,lore:0,herb:0,faith:0,guile:0,speech:0},g:10};skFix(c);
 const ap=s=>{for(const k in s.st||{})c[k]+=s.st[k];for(const k in s.sk||{})c.sk[k]+=s.sk[k];c.g+=s.g||0};
 ap(ORIG[origin]);
 paths.forEach((p,i)=>{ap(PATHS[p]);if(15+6*(i+1)>35){c.str--;c.vig--}});
 for(const k in c.sk)c.sk[k]=Math.min(10,c.sk[k]);
 c.age=15+6*paths.length;c.max=10+c.vig*2+c.str;c.hp=c.max;c.gmax=c.sk.faith;c.grace=c.gmax;
 const has=k=>paths.includes(k);
 c.weapon=weapon||(has('soldier')?'sword':has('hunter')&&has('cutpurse')?'xbow':has('hunter')?'bow':has('cleric')||has('smith')?'mace':has('cutpurse')?'dagger':c.sk.bow>c.sk.blade?'bow':'dagger');
 c.armor=armor||(has('soldier')||has('cleric')?'gambeson':has('hunter')||has('cutpurse')||has('smith')?'leather':'none');
 return c}

function log(t){S._ln=(S._ln||0)+1;S.log.unshift(t);S.log.length=Math.min(S.log.length,40)}
function save(){S.ver=VERSION;try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function checkpoint(){try{localStorage.setItem(KEY+'-town',JSON.stringify(S))}catch(e){}}
/* a defeat sends you back to the last town, but bells and quests won since then are kept */
function keepProgress(){try{const t=JSON.parse(localStorage.getItem(KEY+'-town'));if(!t||!t.party)return;t.bells={...S.bells};t.q={...S.q};t.flags={...t.flags,grain:S.flags.grain,doorsSeen:S.flags.doorsSeen,...Object.fromEntries(Object.entries(S.flags).filter(([k])=>/^a2_|^a3_|^met_/.test(k)))};t.clue={...S.clue};t.fac={...S.fac};t.act=S.act;t.won=S.won;localStorage.setItem(KEY+'-town',JSON.stringify(t))}catch(e){}}
const art=x=>(/^[aeiou]/i.test(x)?'an ':'a ')+x;
function bellsDone(){return ['barrow','dmill','tower'].filter(b=>S.bells[b]).length}

function newGame(spec){
 const party=spec.map(s=>mkChar(s.name,s.origin,s.paths,s.w,s.a));
 S={v:1,day:1,gold:party.reduce((t,c)=>t+c.g,0),food:16,ing:{silver:1,salt:2,resin:1},pot:{heal:2},known:['heal'],bells:{},q:{},loc:'harrow',view:'event',town:'home',event:{id:'intro'},combat:null,log:[],flags:{},party,mk:0,open:null,build:null,bond:{},rep:{},var:rollVar(),might0:might(party)};
 S.act=1;S.region='marches';S.clue={};S.fac={};
 log('Your company gathers in Harrowgate.');
}

function check(sk,diff){skFixAll();
 const tk=sk=='speech'?'silver':sk=='herb'?'woodwise':sk=='lore'?'bookish':null,tb=c=>tk&&hasT(c,tk)?2:0;
 let b=S.party[0];for(const c of S.party)if(c.sk[sk]+tb(c)>b.sk[sk]+tb(b))b=c;
 const bon=tb(b),wb=Math.max(0,Math.floor(((b.wit||4)-4)/2)),roll=R(1,10),tot=b.sk[sk]+bon+wb+roll,ok=tot>=diff;
 const s=`${b.name} needed ${diff} and got ${tot} (${SK[sk]} ${b.sk[sk]}${bon?` + ${TR[tk].n} ${bon}`:''}${wb?` + Wits bonus ${wb}`:''} + dice ${roll}): ${ok?'success':'failure'}.`;
 S.pendRoll={s,who:b.name,sk,base:b.sk[sk]+bon+wb,parts:`${SK[sk]} ${b.sk[sk]}${bon?` + ${TR[tk].n} ${bon}`:''}${wb?` + Wits bonus ${wb}`:''}`,roll,tot,diff,ok};
 log(s);if(S.view!='event')SND.fx(ok?'ok':'fail');if(ok)improve(b,sk,.3);return {ok,s,c:b}}

/* ---------- traits, bonds, standing and variety ---------- */
const TR={
 stout:{n:'Stout',e:'Half the time, falling in battle leaves no wound.'},
 silver:{n:'Silver-tongued',e:'+2 to Speech checks.'},
 hothead:{n:'Hothead',e:'Charges the nearest foe without orders, and hits 1 harder.'},
 woodwise:{n:'Woodwise',e:'+2 to Herbcraft checks.'},
 steady:{n:'Steady',e:'+1 armour in battle.'},
 keen:{n:'Keen-eyed',e:'+1 range with bows. Hunts for food on the road.'},
 bookish:{n:'Bookish',e:'+2 to Lore checks.'},
 green:{n:'Green-handed',e:'Gathers herbs along the road.'},
 devout:{n:'Devout',e:'Wardens answer 10% more often and Ilsa heals 3 more. Prayers on the road can ease a wound.'},
 light:{n:'Light-fingered',e:'Often lifts a few coins at inns. Sometimes gets caught.'},
 strong:{n:'Strong-armed',e:'+1 damage in melee.'},
 haggler:{n:'Haggler',e:'Talks every market down: prices 10% lower while in the company.'}};
const OTR={village:'stout',town:'silver',manor:'hothead',forest:'woodwise'},PTR={soldier:'steady',hunter:'keen',scholar:'bookish',herbalist:'green',cleric:'devout',cutpurse:'light',smith:'strong',pedlar:'haggler'};
function mainPath(c){if(!c.paths||!c.paths.length)return null;const n={};c.paths.forEach(p=>n[p]=(n[p]||0)+1);return Object.keys(n).sort((a,b)=>n[b]-n[a]||c.paths.indexOf(a)-c.paths.indexOf(b))[0]}
function traits(c){return [OTR[c.origin],PTR[mainPath(c)]].filter(Boolean)}
/* one active ability per companion, from their main life path; companions with no trade get Second wind */
const ABIL={
 soldier:{n:'Shield wall',k:'self',cd:20,e:'For 8 seconds this companion and every ally within two paces gain +3 armour.'},
 hunter:{n:'Aimed shot',k:'foe',cd:16,e:'Pick a foe: a shot that cannot miss and deals double damage, at any range.'},
 scholar:{n:'Read the field',k:'self',cd:24,e:'Point out every gap in the enemy line: for 10 seconds all foes lose 2 armour.'},
 herbalist:{n:'Poultice',k:'ally',cd:14,e:'Pick an ally: heal 8 and shake off any daze.'},
 cleric:{n:'Rally',k:'self',cd:22,e:'Allies within three paces heal 4 and fight half again as fast for 6 seconds.'},
 cutpurse:{n:'Backstab',k:'foe',cd:24,e:'Pick a foe within five paces: dart behind it, strike for double damage ignoring armour, and slip back to where you stood.'},
 smith:{n:'Sunder',k:'foe',cd:14,e:'Pick a foe: your next blow knocks 3 armour off it for the rest of the fight.'},
 pedlar:{n:'Fistful of coins',k:'foe',cd:18,e:'Pick a foe: a handful of coins in the face dazes it for 3 seconds.'},
 none:{n:'Second wind',k:'self',cd:30,e:'Catch your breath: heal 6.'}};
const abilOf=c=>ABIL[mainPath(c)]||ABIL.none;
const BARK={stout:['Is that all?','I\u2019ve had worse from a mule.'],silver:['Gentlemen, surely we can talk\u2014 no? Fine.','After you. I insist.'],hothead:['For Harrowgate!','Come on, then!','Who\u2019s first?'],woodwise:['Downwind of them. Good.','Quiet now.'],steady:['Hold the line.','Shields up.','Steady\u2026'],keen:['I see you.','Breathe, aim, loose.'],bookish:['Fascinating. Also terrifying.','Their left flank is weak.'],green:['I\u2019ve bandages for after.','Mind the nettles.'],devout:['Ilsa keep us.','Courage, friends.'],light:['Mind your purses, lads.','Quick and quiet.'],strong:['Let me at the big one.','Stand back.']};
function bark(u){const c=S.party[u.ci];if(!c)return;const L=traits(c).flatMap(t=>BARK[t]||[]);if(L.length)ft(u,'\u201c'+pick(L)+'\u201d','#efe6d3')}
const hasT=(c,t)=>!!c&&traits(c).includes(t);
const bkey=(a,b)=>[a.name,b.name].sort().join('|');
const bondOf=(a,b)=>(S.bond||{})[bkey(a,b)]||0;
const BL=n=>n>=6?'sworn':n>=3?'friends':'';
function bondUp(C){S.bond=S.bond||{};const P=C.u.filter(u=>u.side=='p'&&!u.dead),out=[];
 for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){if(dist(P[i],P[j])>3.5)continue;const a=S.party[P[i].ci],b=S.party[P[j].ci],k=bkey(a,b),o=S.bond[k]||0;if(o>=6)continue;S.bond[k]=o+1;if(BL(o+1)!=BL(o))out.push(`${a.name} and ${b.name} are now ${BL(o+1)=='sworn'?'sworn companions':'friends'}, and fight better side by side`)}
 return out}
function bondsText(c){const L=S.party.filter(o=>o!==c&&bondOf(c,o)>0).map(o=>{const n=bondOf(c,o);return `${esc(o.name)} (${BL(n)||n+'/3'})`});return L.length?`<p class="small"><b>Bonds</b>: ${L.join(', ')}. Friends get +1 skill fighting within two paces of each other; sworn companions also hit 1 harder.</p>`:''}
const WEST=['harrow','mill','salt','oak','cave','barrow','dmill'],REGN={west:'the Westmarch',east:'the Varn valley',fells:'the Cinder Fells'};
const regionOf=k=>PL[k]&&PL[k].rg=='fells'?'fells':WEST.includes(k)?'west':'east';
const rep=(r=regionOf(S.loc))=>(S.rep||{})[r]||0;
function repAdd(n,r=regionOf(S.loc)){S.rep=S.rep||{};S.rep[r]=Math.max(-3,Math.min(5,(S.rep[r]||0)+n))}
const repName=n=>n<=-2?'distrusted':n<0?'watched':n<2?'unknown':n<4?'respected':'honoured';
const pmul=()=>1-.04*rep();
/* the two great towns have guild workshops and masters who teach */
const BIG={varn:['sword','spear','faith','lore','speech'],salt:['bow','guile','herb','speech'],ember:['axe','mace','bow','lore','guile']},MASTER=['varn','ember'];
const fineCost=(t,c)=>price(t=='w'?Math.max(60,WEAP[c.weapon].p*2):Math.max(60,ARM[c.armor].p*2));
const masterCost=(t,c)=>price(t=='w'?Math.max(160,WEAP[c.weapon].p*4):Math.max(160,ARM[c.armor].p*4));
const QN=q=>q==2?'Masterwork ':q==1?'Fine ':'';
const lessonCost=(c,k)=>price(25+10*c.sk[k]);
const haggle=()=>(S.party.some(c=>hasT(c,'haggler'))?.1:0)+(Math.max(...S.party.map(c=>c.sk.speech))>=6?.05:0)+(S.hag&&S.hag.loc==S.loc&&S.hag.day==S.day?S.hag.v:0);
const price=n=>Math.max(1,Math.round(n*(pmul()-haggle())));
function mendOne(c){const g=Math.round((c.wl||0)/c.inj);c.inj--;c.wl=(c.wl||0)-g;c.max+=g;c.hp=Math.min(c.max,c.hp+g)}
function campRoles(days){const out=[];let food=0;
 for(let i=0;i<days;i++)S.party.forEach(c=>{if(hasT(c,'keen')&&Math.random()<.45)food++});
 if(food){S.food+=food;out.push(`hunting brings in ${food} provision${food>1?'s':''}`)}
 const g=S.party.find(c=>hasT(c,'green'));if(g&&Math.random()<.2+.15*days){const k=pick(Object.keys(ING));addIng(k,1);out.push(`${g.name} gathers ${ING[k]} by the roadside`)}
 const d=S.party.find(c=>hasT(c,'devout')),w=S.party.find(c=>c.inj>0);if(d&&w&&Math.random()<.15*days){mendOne(w);out.push(`${d.name}\u2019s prayers ease ${w.name}\u2019s wound`)}
 if(out.length)log('On the road: '+out.join('; ')+'.')}
const rollVar=()=>({barrow:R(0,2),dmill:R(0,2),tower:R(0,2),abbey:R(0,2)});
function migrate(){skFixAll();S.q=S.q||{};S.flags=S.flags||{};if(S.flags.tut==null&&((S.act||1)>1||S.day>2||(S.bells&&Object.values(S.bells).some(Boolean))))S.flags.tut=1;S.bond=S.bond||{};S.rep=S.rep||{};if(!S.var)S.var=rollVar();S.act=S.act||1;S.region=S.region||'marches';S.clue=S.clue||{};S.fac=S.fac||{}}
const HOOKS=[];
/* each game draws one guard roster per bell site and for the abbey */
const VAR={
 barrow:[{f:['bones','wight','bones','bones'],x:'The ground shivers with every toll.'},{f:['hound','wight','bones','hound'],x:'Black hounds pad between the grave-mounds, waiting.'},{f:['bones','wight','bones','cultbow'],x:'A chorister kneels beside the bell, singing the dead awake.'}],
 dmill:[{f:['drowned','bones','cult','drowned','cultbow'],x:'Under the water, something rings.'},{f:['drowned','drowned','cultbow','drowned','cult'],x:'Pale shapes stand knee-deep in the millpond, swaying with the bell.'},{f:['cult','drowned','cultbow','cult','bones'],x:'Choristers have built a raft of doors to reach the drowned belfry.'}],
 tower:[{f:['cult','cult','cultbow','cult','cultbow'],x:'Choristers keep watch on the stair.'},{f:['cult','hound','cultbow','cult','hound'],x:'Ash-grey hounds are chained at the tower door.'},{f:['cultbow','cult','cultbow','cult','cultbow'],x:'Every arrow-slit in the tower shows a bowman.'}],
 abbey:[{f:['cultbow','cult','cantor','cult'],x:''},{f:['drowned','cult','cantor','cultbow'],x:' Black water has risen through the crypt, and drowned things wade between the pillars.'},{f:['bones','cultbow','cantor','bones'],x:' Bones from the charnel house stand in the choir stalls, singing without tongues.'}]};
const vr=k=>VAR[k][(S.var||{})[k]||0];
/* the final battle is scaled to the company's natural fighting strength (skills, faith, stats; gear is not counted, so buying gear always helps) */
const might=P=>P.reduce((t,c)=>t+Math.max(c.sk.blade,c.sk.bow)+c.sk.faith*.5+(c.str+c.agi)/2,0)+4;
const mightRef=()=>might(DEF.map(d=>mkChar(d.name,d.origin,d.paths,d.w,d.a)));
function finalScale(){if(!S.might0)S.might0=might(S.party);return Math.max(.5,Math.min(1,Math.pow(S.might0/mightRef(),2)))}
/* wages: every 7th day each companion draws 3 gold */
function payday(){if(S.day%7)return;const due=3*S.party.length,paid=Math.min(S.gold,due);S.gold-=paid;log(paid<due?`Payday: you owe ${due} gold in wages and can find only ${paid}. The company grumbles but stays.`:`Payday: ${due} gold in wages, ${3} each.`)}
function travel(to){
 const r=nb(S.loc).find(n=>n.to==to);if(!r)return;
 const n=S.party.length;
 for(let i=0;i<r.d;i++){S.day++;payday();
  const fed=Math.min(n,S.food);S.food-=fed;
  S.party.forEach((c,j)=>{if(j<fed)c.hp=Math.min(c.max,c.hp+1);else c.hp=Math.max(1,c.hp-4)});
  if(fed<n)log(`Hunger gnaws at the company: ${n-fed} went without food and lost 4 health.`)}
 log(`Travelled ${r.d} day${r.d>1?'s':''} to ${PL[to].n}.`);campRoles(r.d);
 S.loc=to;S.mapSel=null;SND.fx('steps');
 if(S.flags.tut&&Math.random()<.5){const fe=S.region=='fells';let id=pick(Object.keys(ROAD).filter(k=>fe==k.startsWith('f_')&&!(ONCE.includes(k)&&S.flags['met_'+k])&&!(k=='deserter'&&S.q.doors>=3)&&!(ROAD[k].ok&&!ROAD[k].ok())&&!(S.roadRecent||[]).includes(k)));if(!id)id=pick(Object.keys(ROAD).filter(k=>fe==k.startsWith('f_')&&!ONCE.includes(k)));S.roadRecent=[id,...(S.roadRecent||[])].slice(0,4);if(!fe&&S.flags.pedlar&&!S.flags.pedlarBack&&!S.flags.met_pedlar_back&&Math.random()<.4)id='pedlar_back';S.flags['met_'+id]=1;S.event={id};S.view='event'}else arrive();
 render()}
function townHook(){const q=S.q||{};for(const h of HOOKS){const r=h();if(r)return r}if(S.loc=='harrow'&&q.daughter==2)return 'q_daughter';if(S.loc=='thorn'&&q.letter==1)return 'q_letter';if(S.loc=='varn'&&q.letter==3)return 'q_bishop';if(S.loc=='varn'&&!(q.doors>=2)&&(!S.flags.doorsSeen||q.doors==1))return 'q_doors';return null}
function arrive(){const p=PL[S.loc],hk=p.t=='town'&&townHook();if(hk){S.view='event';S.event={id:hk};checkpoint();return}if(p.t=='town'){S.view='town';S.town='home';S.flags.rumor=0;S.visit=(S.visit||0)+1;checkpoint()}else{S.view='event';S.event={id:'site_'+S.loc}}}
function outcome(txt,next='arrive'){const pr=S.pendRoll,rc=S.pendRec;S.pendRoll=null;S.pendRec=null;
 if(pr&&txt.includes(pr.s))txt=txt.replace(pr.s,'').trim();else if(pr)pr.skip=1;
 S.event={id:S.event.id,res:txt,next,roll:pr&&!pr.skip?pr:null,rec:rc||null};render()}
function cont(n){if(n=='arrive')arrive();else if(n=='map')S.view='map';else if(n=='town')S.view='town';else if(n&&n.startsWith('ev:')){S.view='event';S.event={id:n.slice(3)}}else if(n=='site'){S.view='event';S.event={id:'site_'+S.loc}}render()}
function learn(src,want){const u=REC.filter(r=>!S.known.includes(r.id));if(!u.length)return '';const r=u.find(x=>x.id==want)||pick(u);S.known.push(r.id);S.pendRec=r.id;log(`Learned a recipe: ${r.n}.`);
 return ` ${src||'You write it down:'} It is a recipe for ${r.n}: mix ${ING[r.a]} with ${ING[r.b]}.`}
function addIng(k,n){S.ing[k]=(S.ing[k]||0)+n}

const ONCE=['deserter','pedlar','duel','ashfall'];
