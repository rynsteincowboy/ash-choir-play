/* ---------- v1.61: a deeds list with things still to find, and talk fixes ---------- */
/* names for the Fells towns, so nobody introduces themself as "the innkeeper, the innkeeper" */
Object.assign(TNAME,{cold:['Hesk Marrow','Sister Wynn','Oda Coldhand'],iron:['Big Tam','Brother Ivo','Garra Steelwife'],ember:['Lisbet Cinder','Father Aumo','Kettle Joss']});
/* answers catch up with the story */
{const _ask=A.ask;A.ask=k=>{_ask(k);const t=S.talk;if(!t||!t.said||t.said.k!=k)return;let x=null;
 if(k=='bells'&&bellsDone()==3)x='All three bells are broken, and folk say it was you. Only the Great Bell at Greywater still rings. Finish it.';
 else if(k=='bells'&&bellsDone()>0)x=`${bellsDone()==1?"One of the three bells is":"Two of the three bells are"} silent now, thanks to you. ${['barrow','dmill','tower'].filter(b=>!S.bells[b]).map(b=>PL[b].n).join(' and ')} still ring${bellsDone()==2?'s':''}.`;
 else if((k=='barrow'||k=='dmill'||k=='tower')&&S.bells[k])x=`The bell at ${PL[k].n} is broken. You did that! People sleep easier.`;
 else if(k=='hask'&&S.q.hask==3)x='Red Hask is gone. The Saltmere boats sail again, and the Choir has to buy its blades somewhere else.';
 else if(k=='cantor'&&S.won)x='The Cantor is dead and his bell is split in two. They\u2019ll sing songs about you. Bad ones, probably, but songs.';
 if(x){t.said.txt=x;render();talkScroll()}}}
/* tap the deeds counter for the list */
const HUNT=[()=>!S.q.soot&&['Harrowgate\u2019s innkeeper has a problem. Ask him about the town.'],()=>S.q.soot&&S.q.soot<3&&['Soot the cat still needs to get home.'],
 ()=>!S.q.caps&&['The hedge-witch at the Hollow Oak might need something.'],()=>S.q.caps==1&&['Morwen still wants three Nightcap.'],
 ()=>(S.q.ring||0)<4&&['Something odd about Varnholt\u2019s well. Look closely.'],()=>(S.pitR||0)<3&&['Varnholt\u2019s sparring pit has prizes to win.'],
 ()=>!S.flags.fenceOk&&['Someone in a back alley only talks after dark.'],()=>!S.flags.heist&&S.flags.fenceOk&&['The fence has a job for you.'],
 ()=>(S.pellN||0)<3&&['A pedlar called Pell travels the roads. Find him three times.'],()=>!Object.keys(S.deeds||{}).some(d=>/^fair(bow|bell)/.test(d))&&['There\u2019s a fair at Kessel Ford on days 4\u20138 of every ten.'],
 ()=>typeof STH!='undefined'&&!S.flags.stonesDone&&['The old stones above Thornwick keep a secret. Somebody knows a rhyme.'],()=>typeof A.fish=='function'&&!(S.deeds||{}).fish&&['The fishermen of Saltmere say anyone can catch a supper off the pier.'],()=>Object.keys(S.seen||{}).length<8&&[`Your monster journal has ${Object.keys(S.seen||{}).length} pages. Beat new kinds of foe to fill it.`],
 ()=>(S.topics||[]).some(k=>!Object.keys(S.asked||{}).some(a=>a.startsWith(k+':')))&&['You have new things to ask about (marked \u2728 when you talk to people).']];
A.deeds=()=>{const o=document.createElement('div');o.className='pracov';const D=S.deeds||{},groups={};Object.keys(D).forEach(id=>{const k=id.split('_')[0].replace(/\d+$/,'');groups[k]=(groups[k]||0)+D[id]});
 const GN={visit:'Places found',ask:'Questions asked',talk:'People met',clever:'Clever solutions',bell:'Bells broken',quest:'Jobs finished',beast:'Monster journal pages',look:'Looking around',prac:'Practice yard',pit:'Sparring pit',fair:'Fair contests',fairbow:'Fair contests',fairbell:'Fair contests',pell:'Pell the pedlar',eav:'Eavesdropping',haggle:'Haggling',tale:'Campfire stories',wish:'Wishes granted',fish:'Fishing',win:'The Ash Cantor'};
 const rows={};Object.entries(groups).forEach(([k,v])=>{const n=GN[k]||'Side quests and secrets';rows[n]=(rows[n]||0)+v});
 const hunt=HUNT.map(f=>f()).filter(Boolean).slice(0,5);
 o.innerHTML=`<div class="pracbox card jbox"><h3>\u2726 ${deedTotal()} deeds${titleOf(deedTotal())!='nobodies'?`: the ${titleOf(deedTotal())}`:''}</h3>${Object.keys(rows).length?`<div class="dlist">${Object.entries(rows).sort((a,b)=>b[1]-a[1]).map(([n,v])=>`<div><span>${n}</span><b>${v}</b></div>`).join('')}</div>`:'<p class="small">None yet. Explore, ask questions and be clever.</p>'}
 ${(()=>{const nx=TITLES.find(([k])=>k>deedTotal());return nx?`<p class="small mute">${nx[0]-deedTotal()} more to be known as <b>the ${nx[1]}</b>.</p>`:''})()}${hunt.length?`<h3 style="margin-top:10px">Still out there\u2026</h3><ul class="small hunt">${hunt.map(h=>`<li>${h[0]}</li>`).join('')}</ul>`:''}<div class="row"><button class="pri" data-dx="1">Close</button></div></div>`;
 document.body.appendChild(o);o.querySelector('[data-dx]').onclick=()=>o.remove()};
{const _u=updStatus;updStatus=function(){_u();const el=document.querySelector('#status .deedc');if(el&&!el.dataset.a){el.setAttribute('data-a','deeds');el.setAttribute('role','button');el.style.cursor='pointer';el.style.textDecoration='underline dotted'}}}
/* ===== Companion banter on the road ===== */
const BANTER=[(a,b)=>`${a}: "Is it far?" ${b}: "Yes." ${a}: "Is it far <i>now</i>?"`,
 (a,b)=>`${a}: "I had a dream about bells last night." ${b}: "Good dream?" ${a}: "No."`,
 (a,b)=>`${b} counts the coins in the purse twice, then looks at ${a}. ${a} whistles and looks at the sky.`,
 (a,b)=>`${a}: "When this is over I\u2019m going to sleep for a week." ${b}: "You said that last week." ${a}: "And I meant it then, too."`,
 (a,b)=>`${a} tries to teach ${b} a marching song. It goes badly. A crow joins in, which makes it worse.`,
 (a,b)=>`${b}: "What\u2019s the first thing you\u2019ll do when the Choir is beaten?" ${a}: "Eat a whole pie. Then another pie."`,
 (a,b)=>`${a}: "Do you think the dead get bored?" ${b}: "\u2026Please stop talking about the dead."`,
 (a,b)=>`${a} finds a perfectly round stone and gives it to ${b}. ${b} keeps it, and pretends not to.`,
 (a,b)=>`${b}: "Which way?" ${a} points left. ${b} goes right. ${a} was right.`,
 (a,b)=>`${a}: "Smell that? Rain." ${b}: "That\u2019s you."`];
{const _t=travel;travel=function(){const r=_t.apply(this,arguments);if(S.flags.tut&&S.party.length>1&&S.view!='combat'&&Math.random()<.22){S.heardB=S.heardB||[];const u=BANTER.map((f,i)=>i).filter(i=>!S.heardB.includes(i));if(u.length){const i=pick(u);S.heardB.push(i);const ps=[...S.party].sort(()=>Math.random()-.5);setTimeout(()=>toast('\ud83d\udcac '+BANTER[i](ps[0].name,ps[1].name),'banter'),700)}}return r}}
/* the moon at night */
document.addEventListener('click',e=>{if(!S.night||S.view!='town')return;const sv=e.target.closest('#twsvg');if(!sv)return;const pt=sv.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;const q=pt.matrixTransform(sv.getScreenCTM().inverse());
 if(Math.hypot(q.x-70,q.y-34)<26){toast(`\ud83c\udf19 ${pick(S.party).name} waves at the moon. The moon does not wave back. Rude.`,'look');deed('moon',1,'Waved at the moon')}});
/* bug fix: a route left over from an interrupted trip no longer crashes the map */
{const _vm=vMap;vMap=function(){if(S.route&&(!S.route.length||!nb(S.loc).some(n=>n.to==S.route[0])))S.route=null;if(S.mapPath&&S.mapPath.length&&!nb(S.loc).some(n=>n.to==S.mapPath[0])){S.mapPath=null;S.mapSel=null}return _vm.apply(this,arguments)}}
/* bug fix: company-builder buttons do nothing once the game has started */
['addp','rmp','begin','rnd','bname','bpath','btrait','bwep'].forEach(k=>{const f=A[k];if(f)A[k]=v=>{if(!S.build)return;return f(v)}});
