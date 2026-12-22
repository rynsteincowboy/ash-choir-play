/* ---------- v2.12: fixes from the blind testers, part 2 ---------- */
/* Gorrum himself defends his bridge (it used to be two strangers), and gives up before he is badly hurt */
FOE.gorrum={n:'Gorrum',hp:46,d:[3,8],r:1.1,cd:1.9,sk:6,a:1,spd:1.4,k:'man',col:'#6b5a3c',wk:'mace',ar:'leather',hg:'hair',hc:'#3a2a18',beard:1,sc:1.45};
{const _st=step;step=function(dt){_st(dt);const C=S.combat;if(!C||C.over)return;const g=C.u.find(u=>u.f=='gorrum'&&!u.dead);if(g&&g.hp<g.max*.4){g.dead=true;g.fled=1;g.x=-50;ft(g,'yields!','#ffd27a');
 log('Gorrum throws down his club and sits on the bridge with a thump. "All right! All right!" he booms. "Cross, cross. No toll. Tell the Margrave nothing."');S.flags.gtoll=0;S.flags.gorrumBeat=1}}}
/* cutpurses were dark brown on dark ground: a lighter hooded coat */
Object.assign(FOE.cutpurse,{col:'#7a5a3a',hg:'hood',hc:'#4a5a3a'});
{const _fl=foeLine;foeLine=function(){return _fl.apply(this,arguments).replace(/\ban? gorrum\b/gi,'Gorrum').replace(/^Gorrum comes? at you!?/,'Gorrum hefts his club and plants himself in the middle of the bridge!')}}
/* inside the inn, shrine and notice board by day, the moonlit skyline banner is replaced by the town's name */
{const _vt=vTown;vTown=function(){let h=_vt();const tab=S.town||'home';if(S.night||tab=='home'||tab=='market')return h;
 const i=h.indexOf('<div class="tban">');if(i<0)return h;const j=h.indexOf('</h2></div>',i);if(j<0)return h;return h.slice(0,i)+`<h2 class="tsmall">${esc((PL[S.loc]||{}).n||'')}</h2>`+h.slice(j+11)}}
/* the sparring pit's result screen showed the ordinary "you search the fallen" loot text, drawn before the pit
   settled up: redraw it with the pit's own message and the real prize */
{const _e=endCombat;endCombat=function(win){const C=S.combat,g=S.gold;const r=_e.apply(this,arguments);if(C&&C.spar){C.g0=g;C.loot=null;try{bar()}catch(e){}}return r}}
