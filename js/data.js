const $=i=>document.getElementById(i);
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const VERSION='2.01';window.ASH_CHOIR_VERSION=VERSION;document.documentElement.dataset.version=VERSION;
const KEY='ash-choir-save-1';
let W=14,H=9;
const PCOL=['#e2452f','#5fb36b','#7f9ccf','#d9a441'];

const SK={sword:'Sword',axe:'Axe',mace:'Mace',spear:'Spear',bow:'Bow',lore:'Lore',herb:'Herbcraft',faith:'Faith',guile:'Guile',speech:'Speech'};
/* v2.02: Blade is split into Sword, Axe, Mace and Spear. 'blade' lives on, hidden, as Fighting: a companion's best of the four */
Object.defineProperty(SK,'blade',{value:'Fighting',enumerable:false});
const MELEE_SK=['sword','axe','mace','spear'];
const ST={str:'Strength',agi:'Agility',wit:'Wits',vig:'Vigour'};
const ORIG={
 village:{n:'Village born',st:{str:1,vig:2},sk:{herb:1,axe:1},g:5},
 town:{n:'Town born',st:{wit:2},sk:{speech:2},g:20},
 manor:{n:'Manor born',st:{str:1,wit:1},sk:{sword:2,speech:1},g:35},
 forest:{n:'Forest born',st:{agi:2,vig:1},sk:{bow:2,herb:1},g:0}};
const PATHS={
 soldier:{n:'Soldier',sk:{sword:3,spear:1,bow:1},st:{str:1}},
 hunter:{n:'Hunter',sk:{bow:3,herb:1,spear:1},st:{agi:1}},
 scholar:{n:'Scholar',sk:{lore:3,speech:1},st:{wit:1}},
 herbalist:{n:'Herbalist',sk:{herb:3,lore:1}},
 cleric:{n:'Cleric',sk:{faith:3,lore:1,mace:1}},
 cutpurse:{n:'Cutpurse',sk:{guile:3,sword:1},st:{agi:1}},
 smith:{n:'Smith',sk:{mace:1,axe:1,lore:1},st:{str:2}},
 pedlar:{n:'Pedlar',sk:{speech:3,guile:1},g:15}};
const WEAP={
 dagger:{n:'Dagger',d:[2,4],sk:'sword',r:1,cd:0.9,p:4},
 sword:{n:'Arming sword',d:[3,6],sk:'sword',r:1,cd:1.2,p:25},
 mace:{n:'Flanged mace',d:[4,7],sk:'mace',r:1,cd:1.5,p:30,ab:1},
 bow:{n:'Hunting bow',d:[2,5],sk:'bow',r:6,cd:1.4,p:20},
 xbow:{n:'Crossbow',d:[4,8],sk:'bow',r:5,cd:2.4,p:45},
 longsword:{n:'Longsword',d:[4,8],sk:'sword',r:1.2,cd:1.25,p:75},
 warbow:{n:'War bow',d:[3,7],sk:'bow',r:7,cd:1.4,p:70},
 spear:{n:'Boar spear',d:[3,6],sk:'spear',r:1.5,cd:1.3,p:22},
 axe:{n:'Bearded axe',d:[4,8],sk:'axe',r:1,cd:1.7,p:35,ab:1}};
const ARM={none:{n:'Plain clothes',a:0,p:0,s:0},leather:{n:'Leather jack',a:1,p:15,s:0},gambeson:{n:'Gambeson',a:2,p:30,s:.1},mail:{n:'Mail shirt',a:4,p:80,s:.18},plate:{n:'Plate harness',a:5,p:150,s:.28},brig:{n:'Brigandine',a:3,p:55,s:.12}};
const ING={ash:'Ashroot',silver:'Silverleaf',salt:'Bogsalt',resin:'Ember resin',cap:'Nightcap'};
const REC=[
 {id:'heal',n:'Healing draught',a:'silver',b:'salt',e:'Restores 10 health to one companion.'},
 {id:'fire',n:'Fire flask',a:'resin',b:'salt',e:'Thrown: burns every foe near where it lands.'},
 {id:'stone',n:'Stoneskin tonic',a:'ash',b:'silver',e:'+3 armour for 20 seconds.'},
 {id:'smoke',n:'Choke smoke',a:'cap',b:'ash',e:'Thrown: foes nearby choke, helpless, for 4 seconds.'},
 {id:'quick',n:'Quickleaf brew',a:'cap',b:'silver',e:'The drinker moves and strikes faster for 15 seconds.'},
 {id:'grave',n:'Grave-salt',a:'resin',b:'ash',e:'Thrown: sears the restless dead nearby for 8\u201312.'}];
const WARD=[
 {id:'ilsa',n:'Ilsa of the Hearth',e:'Heals every companion 6.'},
 {id:'corvan',n:'Corvan the Ferryman',e:'Strikes every restless dead for 6. Once per battle.'},
 {id:'talo',n:'Talo the Smith',e:'Companions strike +3 for 20 seconds.'},
 {id:'mereth',n:'Mereth of Roads',e:'Companions move and strike faster for 15 seconds.'}];
const FOE={
 wolf:{n:'Grey wolf',hp:10,d:[2,4],r:1,cd:1,sk:4,a:0,spd:2.6,k:'wolf'},
 brig:{n:'Brigand',hp:14,d:[2,6],r:1,cd:1.3,sk:4,a:1,spd:1.9,k:'man',col:'#6b4a2b',wk:'sword'},
 archer:{n:'Brigand archer',hp:10,d:[2,5],r:5,cd:1.8,sk:4,a:0,spd:1.9,k:'man',col:'#55602f',wk:'bow'},
 bones:{n:'Restless dead',hp:14,d:[2,5],r:1,cd:1.4,sk:3,a:1,spd:1.4,k:'bones',und:1},
 wight:{n:'Barrow wight',raise:8,hp:40,d:[4,8],r:1,cd:1.6,sk:6,a:2,spd:1.5,k:'bones',und:1,sc:1.35,cloak:1},
 drowned:{n:'Drowned miller',hp:30,d:[3,7],r:1,cd:1.6,sk:5,a:1,spd:1.3,k:'drowned',und:1,sc:1.3},
 ringer:{n:'Choir ringer',aura:1,hp:9,d:[0,0],r:1,cd:999,sk:0,a:0,spd:0,k:'cult',wk:'none'},
 shield:{n:'Shield-bearer',hp:18,d:[3,5],r:1,cd:1.6,sk:5,a:4,spd:1.6,k:'man',col:'#4a4f55',wk:'mace',ar:'mail',hg:'helm'},
 cult:{n:'Ash chorister',hp:13,d:[2,6],r:1,cd:1.2,sk:5,a:1,spd:2,k:'cult',wk:'dagger'},
 cultbow:{n:'Ash chorister',hp:11,d:[2,5],r:5,cd:1.8,sk:5,a:0,spd:2,k:'cult',wk:'bow'},
 cantor:{n:'The Ash Cantor',hp:125,d:[4,9],r:1,cd:1.5,sk:7,a:2,spd:1.6,k:'cult',sc:1.5,boss:1,toll:4,heal:4,wave:1},
 bear:{n:'Brown bear',hp:30,d:[3,7],r:1,cd:1.6,sk:5,a:1,spd:2,k:'bear',sc:1.35},
 hound:{n:'Ash hound',hp:12,d:[2,5],r:1,cd:.9,sk:5,a:0,spd:3,k:'hound'},
 chief:{n:'Red Hask',hp:36,d:[4,8],r:1,cd:1.6,sk:6,a:2,spd:1.9,k:'man',col:'#8b1e14',wk:'axe',sc:1.15},
 guard:{n:'Cathedral guard',hp:17,d:[3,6],r:1.5,cd:1.3,sk:5,a:2,spd:1.8,k:'man',col:'#3f4a6a',wk:'spear',hg:'helm'},
 cutpurse:{n:'Cutpurse',hp:9,d:[2,5],r:1,cd:.9,sk:5,a:0,spd:2.8,k:'man',col:'#2e2a26',wk:'dagger'},
 xbowman:{n:'Keep crossbowman',hp:12,d:[3,7],r:5,cd:2.2,sk:5,a:1,spd:1.7,k:'man',col:'#55524a',wk:'xbow',hg:'helm'},
 castellan:{n:'Sir Oswin Marle',hp:50,d:[4,9],r:1,cd:1.5,sk:7,a:2,spd:1.8,k:'man',col:'#55524a',wk:'longsword',hg:'helm',sc:1.2}};
const QUAD=u=>u.k=='wolf'||u.k=='bear'||u.k=='hound';
const TERR={
 field:{top:'#4d6d3d',bot:'#33502d',hi:'rgba(160,190,95,.22)',lo:'rgba(15,35,15,.28)'},
 barrow:{top:'#3e3e33',bot:'#2a2a22',hi:'rgba(140,150,110,.18)',lo:'rgba(0,0,0,.28)'},
 mill:{top:'#34493f',bot:'#22322d',hi:'rgba(110,150,130,.18)',lo:'rgba(5,20,25,.3)'},
 moor:{top:'#58573b',bot:'#3e3d2a',hi:'rgba(160,115,150,.2)',lo:'rgba(20,20,10,.25)'},
 abbey:{top:'#56534b',bot:'#3a3833',hi:'rgba(220,190,150,.12)',lo:'rgba(0,0,0,.28)'},
 cave:{top:'#2c2e2d',bot:'#1c1e1f',hi:'rgba(120,150,160,.16)',lo:'rgba(0,0,0,.35)'},
 castle:{top:'#5c5850',bot:'#45423b',hi:'rgba(225,210,180,.12)',lo:'rgba(0,0,0,.25)'},
 alley:{top:'#3a3631',bot:'#2b2824',hi:'rgba(210,175,120,.12)',lo:'rgba(0,0,0,.35)'}};
const PL={
 harrow:{n:'Harrowgate',x:190,y:420,t:'town',d:'A market town of leather-workers and grain barns. Its fields stand black with blight (a sickness that kills the crops), and the bells were heard again last night.',m:{w:['dagger','sword','spear','bow'],a:['leather','gambeson'],i:{silver:4,salt:3,ash:5}},qs:'daughter',b:{n:'Wolves in the sheepfolds',f:['wolf','wolf','wolf','wolf'],g:20}},
 mill:{n:'Millbrook',x:330,y:250,t:'town',d:'Water-wheels and flour dust. The millers whisper about the mill upstream that drowned.',m:{w:['dagger','mace','axe'],a:['leather'],i:{salt:2,cap:5,silver:5}},b:{n:'Highwaymen on the grain road',f:['brig','brig','archer'],g:25}},
 salt:{n:'Saltmere',x:120,y:165,t:'town',d:'A salt-pan harbour under grey gulls. Sailors trade odd resins from the south.',m:{w:['dagger','xbow','sword','warbow'],a:['leather','gambeson','mail'],i:{salt:2,resin:5}},qs:'hask',b:{n:'Smugglers in the dunes',f:['brig','brig','brig'],g:30}},
 kessel:{n:'Kessel Ford',x:500,y:420,t:'town',d:'A toll bridge and a garrison that drinks more than it guards.',m:{w:['sword','mace','axe','bow'],a:['gambeson','brig','mail'],i:{ash:4,silver:4}},b:{n:'The gibbet dead walk',f:['bones','bones','bones'],g:25}},
 keep:{n:'Hollin Keep',x:790,y:318,t:'site',hid:1,d:'A square keep on a crag above the Varn road. Its granary towers are full while the villages below go hungry.'},
 varn:{n:'Varnholt',x:640,y:240,t:'town',d:'A walled city of three spires, and a bishop who will not speak of Greywater.',m:{w:['dagger','sword','spear','mace','axe','longsword','bow','xbow','warbow'],a:['leather','gambeson','brig','mail','plate'],i:{silver:4,salt:3,resin:6,cap:6,ash:4}},qs:'letter',b:{n:'Choristers in the tanners\u2019 quarter',f:['cult','cult','brig'],g:35}},
 thorn:{n:'Thornwick',x:800,y:470,t:'town',d:'A hedge-walled hamlet on the moor edge. Folk here bar their doors at the sound of bells.',m:{w:['dagger','spear','bow'],a:['leather'],i:{cap:3,ash:3}},b:{n:'Something takes the goats',f:['wolf','wolf','bones','bones'],g:30}},
 barrow:{n:'Old Barrow',x:300,y:575,t:'site',bell:1,d:'A grassed mound with a stone mouth. A cracked bell tolls somewhere beneath.'},
 dmill:{n:'Drowned Mill',x:485,y:105,t:'site',bell:1,d:'A mill sunk to its eaves in a black pond. The wheel still turns, with no water to push it.'},
 tower:{n:'Sentinel Tower',x:725,y:605,t:'site',bell:1,d:'A broken watchtower on the moor, its belfry wreathed in pale smoke.'},
 oak:{n:'Hollow Oak',x:352,y:373,t:'site',d:'A vast oak split by lightning long ago. A hedge-witch named Morwen keeps a hut in its roots.'},
 cave:{n:'Smugglers\u2019 Cave',x:265,y:95,t:'site',d:'A sea-cave below the cliffs, where lanterns move at night and the excise men never go.'},
 abbey:{n:'Greywater Abbey',x:890,y:170,t:'site',d:'The ruin where the Ash Choir sings. Its gate is sealed while the three outer bells still ring.'}};
const RD=[['harrow','mill',2],['harrow','salt',3],['harrow','barrow',1],['harrow','kessel',2],['mill','salt',2],['mill','dmill',2],['mill','varn',3],['kessel','varn',2],['kessel','thorn',2],['kessel','barrow',2],['thorn','tower',1],['varn','thorn',3],['varn','abbey',2],['dmill','varn',2],['thorn','abbey',3],['harrow','oak',1],['mill','oak',1],['salt','cave',1],['mill','cave',2],['varn','keep',1],['keep','thorn',1]];
const vis=k=>(PL[k].rg||'marches')==(S.region||'marches')&&(PL[k].show?PL[k].show():!PL[k].hid||(S.q&&S.q.doors>=2));
const nb=p=>RD.filter(r=>(r[0]==p||r[1]==p)&&vis(r[0])&&vis(r[1])).map(r=>({to:r[0]==p?r[1]:r[0],d:r[2]}));
const DEF=[
 {name:'Brannoc',origin:'manor',paths:['soldier','soldier','smith'],w:'sword',a:'gambeson'},
 {name:'Wenna',origin:'forest',paths:['hunter','herbalist'],w:'bow',a:'leather'},
 {name:'Aldous',origin:'town',paths:['scholar','cleric','cleric'],w:'mace',a:'mail'},
 {name:'Tisk',origin:'village',paths:['cutpurse','hunter'],w:'xbow',a:'leather'}];

let S=null;
const QD={
 daughter:{n:'The reeve\u2019s daughter',o:'Elsbet, the reeve\u2019s daughter, went gathering near the Hollow Oak three days ago and has not come home. Her father offers what he can.',s:{1:'Find Elsbet near the Hollow Oak, a day from Harrowgate or Millbrook.',2:'Bring Elsbet home to Harrowgate.'}},
 hask:{n:'Red Hask',o:'The harbour-reeve of Saltmere will pay 80 gold for the smuggler-chief Red Hask, who sells powder and blades to the Choir from a cave north of town.',s:{1:'Hunt Red Hask in the Smugglers\u2019 Cave, a day north of Saltmere.'}},
 doors:{n:'The ash-marked doors',o:'Ash crosses are appearing on the doors of Varnholt\u2019s poorer streets, and the sons of those houses go missing.',s:{1:'Clear the Choir\u2019s cell in the Wick, the back alleys of Varnholt. Sergeant Hedda waits for you there.',2:'The chorister\u2019s ledger names the castellan of Hollin Keep, east of Varnholt. Storm the keep and free the grain.'}},
 letter:{n:'The bishop\u2019s letter',o:'A canon of Varnholt needs a sealed letter carried to Father Aubin in Thornwick, quietly. Thirty gold on delivery.',s:{1:'Carry the sealed letter to Father Aubin in Thornwick.',3:'You know what the letter says. Return to Varnholt and confront the bishop.'}}};
const wcost=c=>c.gmax>=2?2:1,wchance=c=>Math.min(95,30+c.sk.faith*10+(hasT(c,'devout')?10:0));
function improve(c,sk,ch){skFix(c);if(c&&c.sk[sk]<10&&Math.random()<ch*(S.act>=2&&c.sk[sk]>=7?.6:1)){c.sk[sk]++;if(sk=='faith'){c.gmax++;c.grace++}log(`${c.name}\u2019s ${SK[sk]} improves to ${c.sk[sk]}.`);return true}return false}
function statCheck(st,diff){let b=S.party[0];for(const c of S.party)if(c[st]>b[st])b=c;const roll=R(1,10),tot=b[st]+roll,ok=tot>=diff;const s=`${b.name}'s ${ST[st]} ${b[st]} + roll ${roll} = ${tot} against ${diff}: ${ok?'success':'failure'}.`;log(s);SND.fx(ok?'ok':'fail');return {ok,s,c:b}}
