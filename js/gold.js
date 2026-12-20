/* ---------- things worth spending gold on, odds on choices, and giving loot straight away ---------- */
/* Harrowgate's market stocks better gear */
PL.harrow.m.w=[...new Set([...PL.harrow.m.w,'axe','xbow'])];PL.harrow.m.a=[...new Set([...PL.harrow.m.a,'brig','mail'])];
/* the shrine: a blessing for the next fight */
A.bless=()=>{if(S.gold<20||S.flags.blessed)return;S.gold-=20;S.flags.blessed=1;SND.fx('chime');log('The sisters bless the company. In your next fight, everyone has +2 armour.');render()};
/* the inn: a guide for the next journey */
A.guide=()=>{if(S.gold<12||S.flags.guide)return;S.gold-=12;S.flags.guide=1;SND.fx('coin');log('You hire a local guide for your next journey. Trouble on the road is half as likely.');render()};
{const _vt=vTown;vTown=function(){let h=_vt();const tab=S.town||'home';
 if(tab=='shrine')h=h.replace(/(<button data-a="candle"[^>]*>[^<]*<\/button>)/,`$1<button data-a="bless" ${S.gold<20||S.flags.blessed?'disabled':''}>${S.flags.blessed?'Blessed for the next fight':'Ask a blessing (20 gold): +2 armour for everyone in the next fight'}</button>`);
 if(tab=='inn')h=h.replace(/(<button data-a="rest"[^>]*>[^<]*<\/button>)/,`$1<button data-a="guide" ${S.gold<12||S.flags.guide?'disabled':''}>${S.flags.guide?'A guide is hired for your next trip':'Hire a guide (12 gold): half the trouble on your next trip'}</button>`);
 return h}}
{const _su=setup;setup=function(){_su();const C=S.combat;if(S.flags.blessed&&!C.tut){S.flags.blessed=0;C.u.filter(u=>u.side=='p').forEach(u=>{u.a+=2});C.blessed=1}}}
{const _f=fight;fight=function(...a){const r=_f(...a);const C=S.combat;if(C&&C.blessed){C.intro=[...(C.intro||[]),'The sisters\u2019 blessing is on you: +2 armour this fight.'];render()}return r}}
{const _t=travel;travel=function(to){const g=S.flags.guide&&S.flags.tut;_t(to);if(!g)return;S.flags.guide=0;if(S.view=='event'&&S.event&&ROAD[S.event.id]&&Math.random()<.5){log('Your guide leads you round the trouble ahead.');arrive();render()}else log('Your guide goes home.')}}

/* odds on choices: "about 7 in 10" instead of "skill 3 of 10" */
const PROBE={};
function probeDiff(fn){const snap=JSON.stringify(S),sv={render,save,checkpoint,fx:SND.fx,check};let out=null;
 render=()=>{};save=()=>{};checkpoint=()=>{};SND.fx=()=>{};check=(sk,diff)=>{out={sk,diff};throw PROBE};
 try{fn()}catch(e){if(e!==PROBE)out=null}finally{render=sv.render;save=sv.save;checkpoint=sv.checkpoint;SND.fx=sv.fx;check=sv.check;S=JSON.parse(snap)}return out}
function oddsOf(sk,diff){const tk=sk=='speech'?'silver':sk=='herb'?'woodwise':sk=='lore'?'bookish':null,b=bestAt(sk),bon=tk&&hasT(b,tk)?2:0,wb=Math.max(0,Math.floor(((b.wit||4)-4)/2)),need=diff-(b.sk[sk]+bon+wb);return Math.max(0,Math.min(10,11-need))}
{const _ve=vEvent;vEvent=function(){let h=_ve();const ev=S.event;if(!ev||ev.res||(ev.roll&&!ev.roll.done)||!h.includes('<span class="sub">'))return h;const e=curEvent();if(!e||!e.c)return h;
 return h.replace(/<button data-a="ch" data-v="(\d+)"([^>]*)>([\s\S]*?)<\/button>/g,(m,i,at,inner)=>{if(!inner.includes('<span class="sub">'))return m;const c=e.c[+i];if(!c||c[2])return m;const p=probeDiff(c[1]);if(!p)return m;const n=oddsOf(p.sk,p.diff),w=n>=10?'sure to work':n<=0?'almost no chance':n>=8?`good odds: about ${n} in 10`:n>=5?`about ${n} in 10`:`risky: about ${n} in 10`;
  return `<button data-a="ch" data-v="${i}"${at}>${inner.replace(/\. \w+ skill: \d+ of 10<\/span>/,`. Chance: <b>${w}</b></span>`)}</button>`})}}

/* give loot to whoever it suits, straight from the victory card */
function lootBest(it){let best=null,gain=0;S.party.forEach((c,i)=>{let g=0;if(it.t=='w'){const w=WEAP[it.k],m=WEAP[c.weapon];if(!w||!m||(w.r>2)!=(m.r>2)||c.weapon==it.k)return;g=(w.d[0]+w.d[1])-(m.d[0]+m.d[1])}else{const a=ARM[it.k],m=ARM[c.armor];if(!a||!m||c.armor==it.k)return;g=a.a-m.a;if(WEAP[c.weapon].r>2&&a.s>.15)g-=2}if(g>gain){gain=g;best=i}});return best}
A.lootgive=v=>{const [pi,ci]=v.split(':').map(Number);const P=S.pack||[];if(!P[pi])return;const mk=S.mk;S.mk=ci;A.packgive(pi);S.mk=mk;const C=S.combat;if(C)C.given=(C.given||0)+1;if(S.view=='combat')bar()};
{const _b=bar;bar=function(){_b();const C=S.combat,el=$('cbar');if(!C||C.over!='win'||!C.loot||!el)return;const P=S.pack||[];const rows=[];
 P.forEach((it,i)=>{if(!C.loot.some(l=>l.t==it.t&&l.k==it.k))return;const ci=lootBest(it);if(ci==null)return;rows.push(`<button data-a="lootgive" data-v="${i}:${ci}">Give the ${lootName(it).toLowerCase()} to ${esc(S.party[ci].name)}</button>`)});
 if(!rows.length)return;const b=el.querySelector('[data-a=cdone]');if(b)b.insertAdjacentHTML('beforebegin',`<div class="row lootg">${rows.join('')}</div>`)}}
