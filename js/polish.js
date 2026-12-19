/* ---------- v1.41: glossary, brewing screen, drinking outside battle, menu, first-bell balance ---------- */

/* new words: explained the first time they show up on screen */
const GLOSS=[
 [/\bAsh Cantor\b/i,'Ash Cantor','the leader of the Ash Choir. He waits in Greywater Abbey.'],
 [/\bAsh Choir\b/i,'Ash Choir','a cult of hooded singers who ring cursed bells that turn crops to ash.'],
 [/\bchoristers?\b/i,'Chorister','a member of the Ash Choir.'],
 [/\bwights?\b/i,'Wight','a dead warrior that walks again. It can call fallen dead back up.'],
 [/\breeve\b/i,'Reeve','the man who runs a town for its lord.'],
 [/\bblight\b/i,'Blight','a sickness that kills the crops.'],
 [/\bbarrows?\b/i,'Barrow','an ancient burial mound.'],
 [/\bgrace\b/i,'Grace','a priest\u2019s holy power. Spend it to call on a saint in battle. Resting refills it.'],
 [/\b(wardens?|saints?)\b/i,'Saints (wardens)','holy helpers painted in every shrine. A companion with Faith can call on one in battle by spending grace.'],
 [/\bgambeson\b/i,'Gambeson','a padded cloth coat worn as armour.'],
 [/\bdraughts?\b/i,'Draught','a potion you brew from two herbs and use in a fight.'],
 [/\bhedge-witch\b/i,'Hedge-witch','a healer who lives in the wild and knows every herb.'],
 [/\bprovisions?\b/i,'Provisions','food. Each companion eats one a day on the road. Buy more at a Market.']];
let GLS={k:null,t:[]};
function glossBox(key,text){S.flags.gl=S.flags.gl||{};
 if(GLS.k!==key){GLS={k:key,t:GLOSS.filter(([re,n])=>!S.flags.gl[n]&&re.test(text)).slice(0,4)};GLS.t.forEach(([,n])=>S.flags.gl[n]=1)}
 return GLS.t.length?`<div class="gloss"><b>\u{1F4D6} New words</b>${GLS.t.map(([,n,e])=>`<p><b>${n}:</b> ${e}</p>`).join('')}</div>`:''}
const plainTxt=h=>h.replace(/<[^>]+>/g,' ');
{const _ve=vEvent;vEvent=function(){const h=_ve(),ev=S.event;const key='ev:'+ev.id+':'+(ev.res?1:0)+':'+(ev.roll&&ev.roll.done?1:0);const g=glossBox(key,plainTxt(h));
 return g?h.replace(/<div class="choices">/,g+'<div class="choices">'):h}}
{const _vt=vTown;vTown=function(){const h=_vt();const g=glossBox('town:'+S.loc+':'+S.town,plainTxt(h));return g?h+g:h}}

/* stale bell text in Harrowgate */
PL.harrow.pd=()=>{const n=bellsDone(),base='A market town of leather-workers and grain barns. Its fields stand black with blight (a sickness that kills the crops).';
 return n==0?PL.harrow.d:n<3?`${base} The nights are quieter now: ${n} of the 3 bells ${n>1?'are':'is'} broken.`:`${base} No bell rings at night any more. The first green shoots are coming up.`};

/* drink a draught outside battle, from a companion's card */
A.drinkc=v=>{const c=S.party[+v];if(!c||!(S.pot.heal>0)||c.hp>=c.max||S.view=='combat')return;S.pot.heal--;c.hp=Math.min(c.max,c.hp+10);SND.fx('drink');log(`${c.name} drinks a healing draught (+10 health).`);render()};
{const _s=side;side=function(){_s();const el=$('side');if(!el||S.view=='combat')return;
 S.party.forEach((c,i)=>{if(!(S.pot.heal>0)||c.hp>=c.max)return;const card=el.querySelector(`.pc[data-v="${i}"]`);if(!card)return;
  card.insertAdjacentHTML('beforeend',`<button class="drink" data-a="drinkc" data-v="${i}">Drink a healing draught (+10 health) \u00b7 ${S.pot.heal} left</button>`)});
 const br=el.querySelector('details.brew');if(br)br.outerHTML=`<div class="brewlink"><button data-a="brewview">\u2697\ufe0f Brewing: make potions from herbs</button></div>`}}

/* brewing on its own screen */
const bestHerb=()=>S.party.reduce((b,c)=>c.sk.herb>b.sk.herb?c:b,S.party[0]);
function vBrew(){const h=bestHerb(),have=k=>S.ing[k]||0,known=REC.filter(r=>S.known.includes(r.id));
 const herbs=Object.keys(ING).filter(k=>have(k)||known.some(r=>r.a==k||r.b==k)).map(k=>{const uses=known.filter(r=>r.a==k||r.b==k);return `<div class="it"><span><b>${ING[k]}</b> \u00d7${have(k)}<br><span class="mute small">${uses.length?'Makes '+uses.map(r=>`${r.n} (with ${ING[r.a==k?r.b:r.a]})`).join(', '):'You don\u2019t know a recipe that uses it yet.'}</span></span></div>`}).join('');
 const recs=known.length?known.map(r=>{const ok=have(r.a)&&have(r.b);return `<div class="it"><span><b>${r.n}</b> \u00d7${S.pot[r.id]||0} made<br><span class="small">${ING[r.a]} + ${ING[r.b]}. <span class="mute">${r.e}</span></span>${ok?'':`<br><span class="small" style="color:#ff8a7a">Need ${[r.a,r.b].filter(k=>!have(k)).map(k=>ING[k]).join(' and ')}.</span>`}</span><button class="${ok?'pri':''}" data-a="brewr" data-v="${r.id}" ${ok?'':'disabled'}>Brew</button></div>`}).join(''):'<p class="mute">You don\u2019t know any recipes yet. People you help, old writings and the hedge-witch at Hollow Oak can teach you.</p>';
 const opts=sel=>`<option value="">Choose\u2026</option>`+Object.keys(ING).filter(k=>have(k)).map(k=>`<option value="${k}" ${sel==k?'selected':''}>${ING[k]} (${have(k)})</option>`).join('');
 return `<div class="card"><div class="row" style="justify-content:space-between;align-items:center"><h2 style="margin:0">Brewing</h2><button data-a="brewback">\u2190 Back</button></div>
 ${S.brewMsg?`<p class="res">${esc(S.brewMsg)}</p>`:''}
 <p>Mix two herbs to make a <b>draught</b>. <b>${esc(h.name)}</b> does the brewing (best Herbcraft in the company: ${h.sk.herb} of 10). The higher the skill, the better the chance it works. Each try uses up both herbs.</p>
 <h3>Your recipes</h3><div class="shop">${recs}</div>
 <h3 style="margin-top:12px">Your herbs</h3><div class="shop">${herbs}</div><p class="mute small">Buy herbs at town Markets, or find them on the road and in fights.</p>
 <h3 style="margin-top:12px">Try a new mix</h3><div class="row"><select id="ba" aria-label="First herb" style="flex:1 1 120px">${opts(S.ba)}</select><select id="bb" aria-label="Second herb" style="flex:1 1 120px">${opts(S.bb)}</select><button data-a="brew">Brew</button></div><p class="mute small">Mixing herbs you have no recipe for might discover one.</p></div>`}
A.brewview=()=>{if(S.view=='combat')return;S.brewFrom=S.view=='brew'?S.brewFrom:S.view;S.brewMsg='';S.view='brew';render()};
A.brewback=()=>{S.view=S.brewFrom&&S.brewFrom!='brew'?S.brewFrom:'map';S.brewMsg='';render()};
A.brewr=v=>{const r=REC.find(x=>x.id==v);if(!r)return;S.ba=r.a;S.bb=r.b;A.brew()};
{const _b=A.brew;A.brew=v=>{const n=S.log.length,first=S.log[0];_b(v);if(S.view=='brew'){S.brewMsg=S.log[0]!==first?S.log[0]:'';render()}}}
{const _r=render;render=function(){if(S&&S.view=='brew'){const v=$('view');S.view='map';_r();S.view='brew';v.innerHTML=vBrew();document.body.classList.remove('combatmode');drawGoal();save()}else _r()}}
{const _dg=drawGoal;drawGoal=function(){if(S&&S.view=='brew'){const el=$('goal');if(!el)return;el.hidden=false;el.innerHTML=`<div class="gb"><div><span class="gl">Goal</span>${goalText()}</div><div class="nx">\u279c Tap <b>Brew</b> on a recipe you have the herbs for. Tap <b>Back</b> when you are done.</div></div>`;return}_dg()}}

/* a fuller menu */
{const m=document.getElementById('menu');if(m){m.querySelector('[data-a=goside]').insertAdjacentHTML('beforebegin','<button data-a="menumap">Map</button><button data-a="menubrew">Brewing</button>')}}
A.menumap=()=>{$('menu').hidden=true;if(S.view=='combat')return;if(S.view=='event'){return}S.view='map';render()};
A.menubrew=()=>{$('menu').hidden=true;A.brewview()};
{const _mh=A.menuhelp;A.menuhelp=()=>{_mh();const h=$('menuhelp');if(!h.hidden)h.innerHTML+=`<p><b>Skill checks:</b> when a choice names a skill, your best companion at it tries. Tap the dice to roll 1 to 10; skill plus roll must reach the number needed.</p><p><b>Wounds:</b> a companion who falls in a fight you win gets a wound (\u22124 maximum health). Rest at an Inn or pay at a Shrine to mend it.</p><p><b>Bell sites</b> are four-step delves. Each choice costs or earns something, and some make the final fight easier. You can leave and come back.</p><p><b>Draughts:</b> tap a hurt companion\u2019s card to drink a healing draught outside battle.</p>`}}

/* the first bell fight is gentler, and the Harrowgate wolves last a little longer */
{const _f=fight;fight=function(foes,terr,then,o){o=o||{};const first=o.bell&&bellsDone()==0;const r=_f(foes,terr,then,o);const C=S.combat;
 if(C&&first){C.u.filter(u=>u.side=='e').forEach(u=>{u.cd*=1.4;u.spd*=.85});C.firstBell=1}
 if(C&&o.bounty&&C.u.filter(u=>u.side=='e').every(u=>u.f=='wolf'))C.u.filter(u=>u.side=='e').forEach(u=>{u.hp=u.max=Math.round(u.max*1.8)});return r}}

/* longer fights: the whole battle runs at 60% speed, so there is time to give orders */
const PACE=.6;
{const _st=step;step=function(dt){_st(dt*PACE)}}
