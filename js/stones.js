/* ---------- v1.63: the Thornwick stones, and fishing at Saltmere ---------- */
/* ===== The standing stones: a riddle and a hidden cache ===== */
TOPIC.stones={n:'the standing stones',any:'Old stones on the hill. Leave them be.',shrine:'The stones? My grandmother taught me a rhyme: \u201cWake the smallest, then the next, then the next; the tallest last, and the hill gives up its best.\u201d Nobody\u2019s ever made it work. Maybe you will.',inn:'Kids dare each other to touch them at night. Ask Old Sister at the shrine; she knows the old rhymes.'};
const STH=[64,52,58,70],STX=[70,180,290,400];
let STSEQ=[];
A.stones=()=>{if(S.flags.stonesDone){toast('\ud83d\udc41 The stones stand quiet. The hollow under the tallest one is empty now.','look');return}
 STSEQ=[];const o=document.createElement('div');o.className='pracov';o.id='stov';document.body.appendChild(o);stDraw('Four old stones lean on the hilltop. Moss, lichen, and something carved low down on each one.')};
function stDraw(msg){const o=$('stov');if(!o)return;o.innerHTML=`<div class="pracbox card"><h3>\ud83e\udea8 The Thornwick stones</h3><p class="small">${msg}</p>
 <svg viewBox="0 0 470 200" class="stsvg">${STX.map((x,i)=>{const h=STH[i]*2,on=STSEQ.includes(i);return `<g data-st="${i}" style="cursor:pointer"><path d="M${x} 190l6-${h}h${48}l6 ${h}z" fill="${on?'#9fd4ff':'#8a8a7e'}" stroke="#4a4a42" stroke-width="3"/><path d="M${x+20} 170l10-10 10 10" stroke="${on?'#e6f6ff':'#5a5a52'}" stroke-width="3" fill="none"/>${on?`<circle cx="${x+33}" cy="${190-h/2}" r="30" fill="#9fd4ff" opacity=".25"/>`:''}</g>`}).join('')}<path d="M0 190h470" stroke="#3a4a2a" stroke-width="6"/></svg>
 <div class="row">${S.flags.stonesDone?'':'<button data-sx="r">Start again</button>'}<button data-sx="x" class="${S.flags.stonesDone?'pri':''}">${S.flags.stonesDone?'Done':'Walk away'}</button></div></div>`;
 o.querySelectorAll('[data-st]').forEach(g=>g.onclick=()=>stTap(+g.dataset.st));const rb=o.querySelector('[data-sx=r]');if(rb)rb.onclick=()=>{STSEQ=[];stDraw('You step back and start again.')};o.querySelector('[data-sx=x]').onclick=()=>{o.remove();render()}}
function stTap(i){if(STSEQ.includes(i))return;STSEQ.push(i);const order=[...STH.keys()].sort((a,b)=>STH[a]-STH[b]);const k=STSEQ.length-1;
 if(order[k]!=i){try{SND.fx('miss')}catch(e){}STSEQ=[];stDraw(`<span style="color:#ff8a7a">The stone goes cold under your hand, and all the carvings fade. Wrong order.</span> ${(S.asked||{})['stones:shrine']?'Remember the rhyme.':'Someone in Thornwick might know the old rhyme.'}`);return}
 try{SND.fx('chime')}catch(e){}if(STSEQ.length<4){stDraw(`The carving on the stone glows faint blue. (${STSEQ.length} of 4)`);return}
 S.flags.stonesDone=1;S.gold+=30;S.pot.stone=(S.pot.stone||0)+2;deed('stones',5,'Solved the riddle of the stones');log('The Thornwick stones opened a hidden hollow: 30 gold and two Stoneskin tonics.');
 stDraw('<b style="color:#a8e3a0">All four carvings blaze blue.</b> With a grinding sound the tallest stone tilts, and beneath it is a hollow lined with slate: an old purse of <b>30 gold</b> and two clay flasks of <b>Stoneskin tonic</b>. Whoever hid them was very patient.')}
/* tapping Thornwick's landmark: look first, then visit the stones */
document.addEventListener('click',e=>{if(S.loc!='thorn'||S.view!='town'||S.night)return;const sv=e.target.closest('#twsvg');if(!sv||e.target.closest('[data-tw]'))return;const pt=sv.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;const q=pt.matrixTransform(sv.getScreenCTM().inverse());
 if(!(q.x>=362&&q.x<=512&&q.y<=92))return;if(!S.flags.stonesSeen){S.flags.stonesSeen=1;teach(['stones']);setTimeout(()=>toast('\u2728 New thing to ask about: <b>the standing stones</b>. Tap them again to climb up and look closer.','up'),300);return}e.stopPropagation();A.stones()},true);
{const _nh=nextHint;nextHint=function(){const t=_nh();if(S.loc=='thorn'&&S.view=='town'&&!S.flags.stonesDone&&!S.night&&Object.keys(S.asked||{}).length&&!(t&&/Provisions|hurt|Sparring|Fair/i.test(t)))return 'Thornwick\u2019s <b>standing stones</b> on the skyline are very old. Tap them.';return t}}

/* ===== Fishing off Saltmere pier: the timing game, for food ===== */
document.addEventListener('click',e=>{if(S.loc!='salt'||S.view!='town'||S.night)return;const sv=e.target.closest('#twsvg');if(!sv||e.target.closest('[data-tw]'))return;const pt=sv.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;const q=pt.matrixTransform(sv.getScreenCTM().inverse());
 if(!(q.x>=362&&q.x<=512&&q.y<=92))return;e.stopPropagation();A.fish()},true);
A.fish=()=>{if(S.fishDay===S.day){toast('\ud83c\udfa3 The fish have had enough of you for one day. Try tomorrow.','look');return}S.fishDay=S.day;const c=S.party.reduce((a,b)=>(b.sk.herb+b.sk.bow)>(a.sk.herb+a.sk.bow)?b:a);
 S.view='event';S.event={id:'fishing'};
 tgame('Fishing off the pier',c,'bow',h=>{const f=h*2;S.food+=f;if(h>=4)deed('fish',2,'Caught a fine supper');return h?`${h} fish! ${f} provisions for the pack.${h==5?' A fisherman nods at you, very slightly, which is the highest praise in Saltmere.':''}`:'Nothing bites. A gull steals your bait. Twice.'},'fishing')};
EV.fishing=()=>({t:'Saltmere pier',x:'Gulls, tar, and old men with lines in the water who pretend not to watch you.',c:[['Back to the square',()=>{S.view='town';S.town='home';render()}]]});
{const _nh=nextHint;nextHint=function(){const t=_nh();if(S.loc=='salt'&&S.view=='town'&&S.fishDay!==S.day&&!S.night&&S.food<S.party.length*4&&!(t&&/hurt/i.test(t)))return 'Low on food? Tap the <b>boats</b> in the harbour to go fishing off the pier.';return t}}
