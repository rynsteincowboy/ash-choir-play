/* ---------- v2.12: fixes from the blind testers, part 2 ---------- */
/* Gorrum himself defends his bridge (it used to be two strangers), and gives up before he is badly hurt */
FOE.gorrum={n:'Gorrum',hp:46,d:[3,8],r:1.1,cd:1.9,sk:6,a:1,spd:1.4,k:'man',col:'#6b5a3c',wk:'mace',ar:'leather',hg:'hair',hc:'#3a2a18',beard:1,sc:1.45};
{const _st=step;step=function(dt){_st(dt);const C=S.combat;if(!C||C.over)return;const g=C.u.find(u=>u.f=='gorrum'&&!u.dead);if(g&&g.hp<g.max*.4){g.dead=true;g.fled=1;g.x=-50;ft(g,'yields!','#ffd27a');
 log('Gorrum throws down his club and sits on the bridge with a thump. "All right! All right!" he booms. "Cross, cross. No toll. Tell the Margrave nothing."');S.flags.gtoll=0;S.flags.gorrumBeat=1}}}
/* cutpurses were dark brown on dark ground: a lighter hooded coat */
Object.assign(FOE.cutpurse,{col:'#7a5a3a',hg:'hood',hc:'#4a5a3a'});
{const _fl=foeLine;foeLine=function(){return _fl.apply(this,arguments).replace(/\ban? gorrum\b/gi,'Gorrum').replace(/^Gorrum comes? at you!?/,'Gorrum hefts his club and plants himself in the middle of the bridge!')}}
