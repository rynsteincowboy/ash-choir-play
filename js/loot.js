/* loot: defeated people can drop their weapons and armour; sell them or hand them out at a Market */
const LOOT_AR={1:'leather',2:'gambeson',4:'mail'};
const itemOf=it=>it.t=='w'?WEAP[it.k]:ARM[it.k];
const sellPrice=it=>{const p=itemOf(it).p;return Math.max(1,Math.min(Math.floor(p*Math.min(1.25,pmul()+haggle())/2),price(p)-1))};
const lootName=it=>itemOf(it).n;
function rollLoot(foes){const out=[];let first=!S.flags.lootTut;
 for(const f of foes){const d=FOE[f];if(!d||d.k=='beast'||!d.wk&&!d.a)continue;
  const big=d.sc&&!d.boss;/* named champions always drop their weapon */
  if(d.wk&&WEAP[d.wk]&&(big||Math.random()<.3))out.push({t:'w',k:d.wk});
  const ak=d.ar||(d.k=='man'?LOOT_AR[d.a]:null);if(ak&&ARM[ak]&&(big||Math.random()<.2))out.push({t:'a',k:ak})}
 if(!out.length&&first){const d=foes.map(f=>FOE[f]).find(d=>d&&d.wk&&WEAP[d.wk]);if(d)out.push({t:'w',k:d.wk})}
 return out.slice(0,2)}
{const _ec=endCombat;endCombat=function(win){const C=S.combat;_ec(win);
 if(!win||!C||C.final)return;S.pack=S.pack||[];const got=rollLoot(C.foes||[]);if(!got.length)return;
 S.pack.push(...got);C.loot=got;
 C.msg+=` You also take ${(n=>n.length>1?n.slice(0,-1).join(', ')+' and '+n[n.length-1]:n[0])((()=>{const m={};got.forEach(it=>{const n=lootName(it).toLowerCase();m[n]=(m[n]||0)+1});return Object.entries(m).map(([n,k])=>k>1?'two '+n.replace(/([^s])$/,'$1s'):art(n))})())} from the fallen (in your pack \u{1F392}).`;save();if(S.view=='combat')bar()}}
function lootHelp(got){return `<div class="rhelp"><h3>\u{1F392} You took gear from the fallen</h3><p>When you beat people (not animals or the dead), they sometimes drop their <b>weapons</b> and <b>armour</b>. You picked up: <b>${got.map(lootName).join(', ')}</b>. It goes in your <b>pack</b>.</p>
 <p>At any town <b>Market</b> you can <b>give it to a companion</b> to use (if it is better than what they have) or <b>sell it</b> for half what it costs new.</p></div>`}
{const _b=bar;bar=function(){_b();const C=S.combat,el=$('cbar');if(!C||C.over!='win'||!C.loot||S.flags.lootTut||!el)return;C.helps=C.helps||[];if(C.helps.includes('lootTut'))return;
 const b=el.querySelector('[data-a=cdone]');if(b){b.insertAdjacentHTML('beforebegin',lootHelp(C.loot));C.helps.push('lootTut')}}}
/* compare a pack item with what the chosen companion has now */
function lootCmp(it,c){if(it.t=='w'){const w=WEAP[it.k],m=WEAP[c.weapon],av=w.d[0]+w.d[1],am=m.d[0]+m.d[1],ranged=w.r>2;
  const kind=ranged?'bow':'hand weapon',note=c.weapon==it.k?'same as now':av>am?'<span class="good">more damage</span>':av<am?'<span class="mute">less damage</span>':'same damage';
  return `${w.d[0]}\u2013${w.d[1]} damage, ${ranged?'range '+w.r:'melee'}, uses ${SK[w.sk]}. ${esc(c.name)} has ${m.d[0]}\u2013${m.d[1]}: ${note}`}
 const a=ARM[it.k],m=ARM[c.armor],note=a.a>m.a?'<span class="good">better</span>':a.a<m.a?'<span class="mute">worse</span>':'the same';
 return `armour ${a.a}${a.s?', slows':''}. ${esc(c.name)} has armour ${m.a}: ${note}`}
function packShop(c){const P=S.pack||[];if(!P.length)return '';
 return `<h3>\u{1F392} Your pack</h3><p class="mute small">Gear you took from the fallen, or swapped out. Give it to ${esc(c.name)} (pick another companion above), or sell it for half of what it costs new here.</p><div class="shop">${P.map((it,i)=>`<div class="it" style="grid-template-columns:1fr"><span><b>${lootName(it)}</b> <span class="small">${lootCmp(it,c)}</span></span><div class="row"><button data-a="packgive" data-v="${i}" ${(it.t=='w'?c.weapon:c.armor)==it.k?'disabled':''}>Give to ${esc(c.name)}</button><button data-a="packsell" data-v="${i}">Sell for ${sellPrice(it)} gold</button></div></div>`).join('')}</div><h3 style="margin-top:12px">Arms for sale</h3>`}
{const _vt=vTown;vTown=function(){let h=_vt();if((S.town||'home')=='market'&&rep()>-2&&(S.pack||[]).length){const c=S.party[S.mk]||S.party[0];h=h.replace('<h3>Arms</h3>',packShop(c)||'<h3>Arms</h3>')}return h}}
A.packgive=v=>{const P=S.pack||[],it=P[+v],c=S.party[S.mk]||S.party[0];if(!it)return;P.splice(+v,1);
 if(it.t=='w'){if(c.weapon&&c.weapon!='none')P.push({t:'w',k:c.weapon});c.weapon=it.k;c.wq=0;log(`${c.name} takes up ${art(WEAP[it.k].n.toLowerCase())} from the pack.`)}
 else{if(c.armor&&c.armor!='none')P.push({t:'a',k:c.armor});c.armor=it.k;c.aq=0;log(`${c.name} puts on ${art(ARM[it.k].n.toLowerCase())} from the pack.`)}
 SND.fx('coin');render()};
A.packsell=v=>{const P=S.pack||[],it=P[+v];if(!it)return;const g=sellPrice(it);P.splice(+v,1);S.gold+=g;SND.fx('coin');log(`You sell ${art(lootName(it).toLowerCase())} for ${g} gold.`);render()};
/* show the pack in the side panel, with a way to the Market when in town */
{const _s=side;side=function(){_s();const el=$('side'),P=S.pack||[];if(!el||S.view=='combat'||!P.length)return;
 const inTown=S.view=='town',html=`<div class="packline"><b>\u{1F392} Pack:</b> ${P.map(lootName).join(', ')}${inTown?` <button data-a="gopack">Sell or use at the Market</button>`:' <span class="mute small">(sell or use it at a town Market)</span>'}</div>`;
 const bl=el.querySelector('.brewlink');if(bl)bl.insertAdjacentHTML('beforebegin',html);else el.insertAdjacentHTML('beforeend',html)}}
{const _mh=A.menuhelp;A.menuhelp=()=>{_mh();const h=$('menuhelp');if(!h.hidden)h.innerHTML+=`<p><b>Loot:</b> people you defeat sometimes drop weapons and armour into your \u{1F392} pack. At a Market, give it to a companion or sell it for half price.</p>`}}
