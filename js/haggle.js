/* ---------- v1.65: haggling at the market stalls ---------- */
/* One try per town per day. S.hag={loc,day,v}; haggle() in state.js adds v to the discount. */
const HAG={
 flatter:{ic:'\u{1F60A}',n:'Flatter them',sk:'speech',d:11,v:.1,
  win:'"Well, nobody\u2019s ever called my stall <i>elegant</i> before." Prices drop a tenth for today.',
  lose:'"I\u2019ve been flattered by better liars than you, friend." Prices stay as they are.'},
 flaw:{ic:'\u{1F50D}',n:'Point out a flaw',sk:'lore',d:11,v:.1,
  win:'"That\u2019s not Varnholt steel, that\u2019s pot iron with ambition." The merchant coughs. Prices drop a tenth for today.',
  lose:'You point out the flaw. It turns out to be a maker\u2019s mark. Prices stay as they are.'},
 bluff:{ic:'\u{1F6B6}',n:'Walk away (bluff)',sk:'guile',d:13,v:.15,
  win:'You turn to go. "Wait! Wait. Fine. You\u2019re robbing me." Prices drop by more than a tenth for today.',
  lose:'You walk away. Nobody calls you back. Now you have to walk back. The merchant\u2019s prices go up a little, out of spite.'}};
const hagToday=()=>S.hag&&S.hag.loc==S.loc&&S.hag.day==S.day;
A.hag=k=>{const h=HAG[k];if(!h||hagToday())return;const r=check(h.sk,h.d);S.pendRoll=null;
 S.hag={loc:S.loc,day:S.day,v:r.ok?h.v:(k=='bluff'?-.05:0),how:k,ok:r.ok};
 if(r.ok)deed('haggle_'+S.loc,1,'Talked a merchant down in '+(PL[S.loc]?PL[S.loc].n:'town'));
 toast(`${h.ic} ${h.n}: ${r.ok?'<b>success</b>':'<b>no luck</b>'}. ${r.ok?h.win:h.lose}<br><span class="small mute">${r.s}</span>`,r.ok?'up':'down');render()};
const hagBox=()=>{if(hagToday()){const h=S.hag,p=Math.round(h.v*100);
  return `<div class="hagbox small">${h.ok?`\u{1F91D} You haggled well here today: <b>${p}% off</b>.`:h.v<0?`\u{1F612} The merchants remember your bluff: prices are <b>${-p}% higher</b> until tomorrow.`:'\u{1F937} The merchants won\u2019t haggle with you again today.'}</div>`}
 return `<div class="hagbox"><b>\u{1F5E3} Haggle</b> <span class="small mute">(one try a day in each town)</span><div class="row">${Object.entries(HAG).map(([k,h])=>`<button class="quiet" data-a="hag" data-v="${k}">${h.ic} ${h.n} <span class="small mute">${SK[h.sk]}</span></button>`).join('')}</div></div>`};
{const _vt=vTown;vTown=function(){let h=_vt();if((S.town||'home')!='market'||!['smith','armour','herbs'].includes(S.stall))return h;
 let i=h.indexOf('<h3 style="margin-top:0">');i=i<0?-1:h.indexOf('</h3>',i);if(i>=0)return h.slice(0,i+5)+hagBox()+h.slice(i+5);
 i=h.indexOf('<div class="row stallnav">');return i<0?h:h.slice(0,i)+hagBox()+h.slice(i)}}
HUNT.push(()=>!Object.keys(S.deeds||{}).some(k=>k.startsWith('haggle'))&&['Market stallholders can be talked down, if you\u2019re charming, clever or bold enough.']);
