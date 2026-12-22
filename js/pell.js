/* ---------- v1.60: Pell the pedlar, and the sparring pit ---------- */
/* ===== Pell: a pedlar who keeps turning up, with something silly and something useful ===== */
const PELL=[
 {x:'A man with a cart piled impossibly high waves you down. "Pell\u2019s the name, wonders are the game! Today only: one left boot, barely worn. And healing draughts, for the less fashionable."',
  joke:['Buy the left boot (1 gold)','"An excellent choice," says Pell. "Keep an eye out for the right one. I\u2019m told it\u2019s in Thornwick." (Pell made that up. There is no right boot in Thornwick.)'],
  buy:['Buy two healing draughts (14 gold)',14,()=>{S.pot.heal=(S.pot.heal||0)+2}]},
 {x:'"FRIENDS!" It\u2019s Pell again, somehow ahead of you on the road. "Genuine dragon\u2019s tooth, very rare, slightly used." It is very obviously a cow\u2019s tooth. "Also fire flasks, for the dragon-curious."',
  joke:['Buy the dragon\u2019s tooth (1 gold)','You now own a cow\u2019s tooth. Pell looks genuinely moved. "It\u2019s gone to a good home."'],
  buy:['Buy two fire flasks (16 gold)',16,()=>{S.pot.fire=(S.pot.fire||0)+2}]},
 {x:'Pell\u2019s cart is stuck in a ditch, and Pell is sitting on top of it eating an apple. "Ah! My best customers! Help a fellow out?"',
  joke:['Push the cart out (everyone)','You heave the cart out of the ditch. Pell, delighted, presses something heavy into your hands: a rusty horseshoe. "For luck. Real luck, this time. Not like the tooth." It feels oddly warm.'],
  buy:null}];
ROAD.pell=()=>{const n=Math.min(S.pellN||0,2),P=PELL[n];return {t:n?'Pell again!':'Pell the pedlar',x:P.x,c:[
 [P.joke[0],()=>{if(n<2)S.gold=Math.max(0,S.gold-1);S.pellN=n+1;S.flags['pellC'+n]=1;if(n==2){S.flags.shoe=1;deed('pell',3,'Helped Pell (and got a lucky horseshoe)')}else deed('pell'+n,1,'Bought something silly from Pell');outcome(P.joke[1]+(n==2?' (The horseshoe will turn your next failed skill check into a success.)':''))},n<2&&S.gold<1],
 ...(P.buy?[[P.buy[0],()=>{S.gold-=P.buy[1];P.buy[2]();SND.fx('coin');outcome('"Pleasure doing business! Mind the road!" Pell rattles off, singing.')},S.gold<P.buy[1]]]:[]),
 ['Wave and walk on',()=>{S.pellN=n+(n<2?1:0);arrive()}]]}};
/* Pell shows up on purpose: the first road event after day 2, then now and then */
{const _t=travel;travel=function(to){const r=_t.apply(this,arguments);if(S.view=='event'&&S.event&&ROAD[S.event.id]&&S.event.id!='pell'&&S.region!='fells'&&(S.pellN||0)<3&&S.day>=2&&Math.random()<(S.pellN?.3:.6)&&S.flags.tut){S.event={id:'pell'};render()}return r}}
/* the lucky horseshoe */
{const _c=check;check=function(sk,diff){const r=_c.apply(this,arguments);if(r&&!r.ok&&S.flags.shoe&&!S.combat){S.flags.shoe=0;r.ok=true;r.s=(r.s||'')+' The horseshoe in your pack grows hot. Somehow, it works after all!';toast('\ud83c\udf40 The lucky horseshoe turns a failure into a success!','up')}return r}}

/* ===== The sparring pit in Varnholt: safe fights for prizes ===== */
const PIT=[{n:'Round one: two brawlers',f:['brig','brig'],p:12},{n:'Round two: brawlers and a bow',f:['brig','brig','archer'],p:22},{n:'Round three: the shield-wall',f:['shield','brig','brig','archer'],p:40}];
TW.pit={x:205,y:262,n:'Sparring pit',ic:'\u2694'};
const pitOn=()=>S.loc=='varn'&&!S.night;
{const _ts=twScene;twScene=function(){let h=_ts();if(!pitOn())return h;const i=h.lastIndexOf('</svg>');return h.slice(0,i)+`<g pointer-events="none"><ellipse cx="205" cy="276" rx="38" ry="14" fill="#5a4a32" stroke="#3a2a14" stroke-width="3"/>${[170,190,220,240].map(x=>`<path d="M${x} 276v-16" stroke="#3a2a14" stroke-width="3"/>`).join('')}<path d="M168 262h74" stroke="#7a5a32" stroke-width="2"/></g>`+twLabel('pit',TW.pit.n,!(S.pitDay===S.day))+h.slice(i)}}
{const _g=twGo;twGo=function(k){if(k!='pit')return _g(k);twWalk({x:TW.pit.x,y:TW.pit.y+46},()=>{S.view='event';S.event={id:'pit'};render()})}}
EV.pit=()=>{const r=S.pitR||0,done=S.pitDay===S.day;return {t:'The sparring pit',x:`A ring of stakes and trampled sand behind the barracks. Soldiers bet on anyone who\u2019ll fight. Blunted blades, and the sergeant stops it before anyone is badly hurt. Nobody is wounded here.${r>=3?'\n\nYou have beaten every round. The soldiers cheer when you walk past.':''}`,c:[
 ...(r<3?[[`${PIT[r].n} (prize ${PIT[r].p} gold)`,()=>{S.pitDay=S.day;fight([...PIT[r].f],'castle','town',{spar:1})},done]]:[[`A friendly bout for fun (no prize)`,()=>{S.pitDay=S.day;fight(['brig','brig','archer'],'castle','town',{spar:1})},done]]),
 ...(done?[['(One bout a day. Come back tomorrow.)',()=>{},true]]:[]),
 ['Back to the square',()=>{S.view='town';S.town='home';render()}]]}};
{const _f=fight;fight=function(foes,terr,then,o){const r=_f.apply(this,arguments);if(o&&o.spar&&S.combat){S.combat.spar=1;S.combat.intro='Sparring! Blunted blades: nobody will be wounded, and you can\u2019t lose more than your pride.'}return r}}
{const _e=endCombat;endCombat=function(win){const C=S.combat;if(!C||!C.spar)return _e.apply(this,arguments);
 const snap=S.party.map(c=>({inj:c.inj,wl:c.wl,max:c.max})),g=S.gold,pk=(S.pack||[]).length;_e.apply(this,arguments);
 S.party.forEach((c,i)=>{Object.assign(c,snap[i]);c.hp=Math.max(1,Math.min(c.max,c.hp))});S.gold=g;if(S.pack)S.pack.length=pk;C.inj=null;C.loot=null;C.over='win';
 const r=S.pitR||0;if(win&&r<3){S.gold+=PIT[r].p;S.pitR=r+1;deed('pit'+r,2,`Won ${PIT[r].n.split(':')[0].toLowerCase()} at the pit`);C.msg=`The sergeant raises your arm. You win ${PIT[r].n.split(':')[0].toLowerCase()} and ${PIT[r].p} gold!${r==2?' The whole barracks cheers: you have beaten every round.':' Come back tomorrow for the next round.'}`}
 else if(win)C.msg='A good bout. The soldiers buy you a round.';
 else C.msg='"Enough!" The sergeant steps in. You lost this one, but nobody is hurt worse than a bruise. Come back tomorrow and try again.';save();return}}
{const _nh=nextHint;nextHint=function(){const t=_nh();if(pitOn()&&S.view=='town'&&(S.pitR||0)<3&&S.pitDay!==S.day&&!(t&&/Provisions|hurt|night/i.test(t))&&Object.keys(S.asked||{}).length)return 'Varnholt has a <b>Sparring pit</b>: safe practice fights for prize money. Nobody gets wounded.';return t}}
