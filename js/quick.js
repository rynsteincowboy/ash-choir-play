const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
/* ---------- quick wins from the 45-point list ---------- */
/* a little pop-up for good news: skill-ups and reputation */
function toast(html,cls){let box=document.getElementById('toasts');if(!box){box=document.createElement('div');box.id='toasts';document.body.appendChild(box)}
 const t=document.createElement('div');t.className='toast '+(cls||'');t.innerHTML=html;box.appendChild(t);while(box.children.length>4)box.firstChild.remove();setTimeout(()=>{t.classList.add('out');setTimeout(()=>t.remove(),500)},Math.min(9000,2200+t.textContent.length*45))}
{const _i=improve;improve=function(c,sk,ch){const before=c&&c.sk[sk];const r=_i(c,sk,ch);if(r)toast(`\u2b06 <b>${esc(c.name)}</b>: ${SK[sk]} ${before} \u2192 ${c.sk[sk]}`,'up');return r}}
{const _r=repAdd;repAdd=function(n,r){const reg=r||regionOf(S.loc),b=repName((S.rep||{})[reg]||0);_r(n,r);const a=repName((S.rep||{})[reg]||0);if(a!=b)toast(`${n>0?'\u2b06':'\u2b07'} ${cap(REGN[reg]||reg)}: ${b} \u2192 <b>${a}</b>`,n>0?'up':'down');}}
/* the inn refills grace too, as it says */
{const _r=A.rest;A.rest=()=>{_r();S.party.forEach(c=>{c.grace=c.gmax});side()}}
/* "Back to the square" is the quiet button; the job is the bright one */
{const _vt=vTown;vTown=function(){return _vt().replace('<button class="pri" data-a="twhome">','<button class="quiet" data-a="twhome">')}}
/* an event with one way forward (like Onward after a bell) gets the bright button */
{const _ve=vEvent;vEvent=function(){let h=_ve();const ev=S.event;if(!ev||ev.res)return h;const n=(h.match(/<button data-a="ch"/g)||[]).length;if(n==1)h=h.replace('<button data-a="ch"','<button class="pri" data-focus="1" data-a="ch"');return h}}
/* provisions: say how many days they last, so buying some visibly helps */
{const _nh=nextHint;nextHint=function(){const t=_nh();if(t&&/^Provisions are low/.test(t)){const d=Math.floor(S.food/S.party.length);return t.replace('Provisions are low.',`Provisions are low: ${S.food} left, ${d?`enough for ${d} day${d==1?'':'s'}`:'not even a day\u2019s worth'}.`)}
 /* name the nearest bell and how far it is */
 if(t&&/^Still ringing:/.test(t)&&typeof mpath=='function'){const L=['barrow','dmill','tower'].filter(b=>!S.bells[b]).map(b=>{const p=mpath(S.loc,b);return p?{b,d:mdays(S.loc,p)}:null}).filter(Boolean).sort((a,b)=>a.d-b.d);
  if(L.length){const n=L[0];return t.replace(/^Still ringing: [\s\S]*?\. /,(n.d?`Nearest bell: <b>${PL[n.b].n}</b>, ${n.d} day${n.d==1?'':'s'} away`:`A bell rings right here at <b>${PL[n.b].n}</b>: go in to break it`)+`${L.length>1?` (${L.length-1} more after it)`:''}. `)}}
 return t}}
/* help cards over the battlefield come one at a time */
{const _ok=A.covok;A.covok=()=>{const o=document.querySelector('.cov');const hs=o?o.querySelectorAll('.rhelp'):[];if(hs.length>1){hs[0].remove();const b=o.querySelector('[data-a=covok]');if(b&&hs.length==2)b.textContent=S.combat&&S.combat.over?'Got it, show the result':'Got it';return}_ok()}}
{const _b=bar;bar=function(){_b();const o=document.querySelector('.cov');if(o&&o.querySelectorAll('.rhelp').length>1){const b=o.querySelector('[data-a=covok]');if(b)b.textContent='Next tip \u25b6'}}}
/* a way out of any battle: the title screen, or retreat */
{const _b=bar;bar=function(){_b();const C=S.combat,el=$('cbar');if(!C||C.over||!el||C.tut)return;
 el.insertAdjacentHTML('beforeend',`<div class="row cmenu"><button class="quiet" data-a="omenu">\u2630 Menu</button><button class="quiet" data-a="retreat">${C.rconf?'Sure? Tap again (\u22123 health, lose food)':'\u2691 Retreat'}</button></div>`)}}
A.retreat=()=>{const C=S.combat;if(!C||C.over)return;if(!C.rconf){C.rconf=1;C.paused=true;bar();return}
 const lostF=Math.min(S.food,Math.ceil(S.food/4));S.food-=lostF;C.u.filter(u=>u.side=='p').forEach(u=>{const c=S.party[u.ci];c.hp=Math.max(1,(u.dead?1:u.hp)-3)});
 log(`You fall back and get clear. Everyone is bruised (\u22123 health)${lostF?`, and ${lostF} provisions are dropped in the rush`:''}.`);
 const then=C.then;S.combat=null;S.flags.tut=1;if(then=='town'){S.view='town';S.town='home';render()}else{S.view='map';render()}};
A.title=(_t=>()=>{const C=S.combat;if(S.view=='combat'&&C&&!C.over){C.paused=true;S.prevT='combat';$('menu').hidden=true;S.qconf=0;S.view='title';render();scrollTo(0,0);return}_t()})(A.title);
