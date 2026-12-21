/* ---------- v1.62: Story mode (gentler battles) ---------- */
/* foes have a quarter less health and hit a quarter softer; everything else is the same */
{const _f=fight;fight=function(){const r=_f.apply(this,arguments);const C=S.combat;if(S.easy&&C&&C.u){C.easy=1;C.u.filter(u=>u.side=='e').forEach(u=>{u.max=Math.max(1,Math.round(u.max*.75));u.hp=Math.min(u.hp,u.max)})}return r}}
{const _d=dmg;dmg=function(T,n,col){if(S.easy&&T&&(T.side=='p'||T.side=='a')&&n>0)n=Math.max(1,Math.round(n*.75));return _d.call(this,T,n,col)}}
A.easy=()=>{S.easy=!S.easy;save();toast(S.easy?'\ud83d\udcd6 <b>Story mode on</b>: foes are weaker, so you can enjoy the adventure. Turn it off in the menu any time.':'\u2694 <b>Story mode off</b>: battles are back to full strength.','up');easyBtn();if(typeof updStatus=='function')updStatus()};
function easyBtn(){const m=document.getElementById('menu');if(!m)return;let b=m.querySelector('[data-a=easy]');if(!b){const t=m.querySelector('[data-a=title]')||m.querySelector('button');if(!t)return;t.insertAdjacentHTML('beforebegin','<button data-a="easy"></button>');b=m.querySelector('[data-a=easy]')}
 b.textContent=S.easy?'\ud83d\udcd6 Story mode: ON (easier battles)':'\ud83d\udcd6 Story mode: off (tap for easier battles)'}
{const _r=render;render=function(){const r=_r.apply(this,arguments);easyBtn();return r}}
/* after a defeat, offer it */
{const _e=endCombat;endCombat=function(win){const C=S.combat;const r=_e.apply(this,arguments);if(!win&&C&&!C.spar&&!S.easy)C.msg+=' (Tip: Story mode in the \u2630 menu makes battles easier.)';return r}}
/* the final tally: deeds and the name you earned */
{const _v=vEnd;vEnd=function(){let h=_v();if(!S.party||!S.party.length)return h;const n=deedTotal(),t=titleOf(n),row=`<dt>Deeds</dt><dd>\u2726 <b>${n}</b>${t!='nobodies'?`: remembered as <b>the ${t}</b>`:''}${S.easy?' (Story mode)':''}</dd><dt>Monster journal</dt><dd>${Object.keys(S.seen||{}).length} kinds of foe</dd>`;
 if(h.includes('<dt>Days</dt>'))return h.replace('<dt>Days</dt>',row+'<dt>Days</dt>');const i=h.lastIndexOf('</div></div>');return i>0?h.slice(0,i)+`<dl style="grid-template-columns:auto 1fr;font-size:16px;margin-top:14px">${row}</dl>`+h.slice(i):h}}
/* v1.68: a funny line after a defeat, in the spirit of the old adventure games */
const OOPS=[n=>'The crows would like to thank you for your generous contribution.',n=>'Somewhere, Pell is already selling your boots. Left one only.',n=>`${n} insists this was a tactical lie-down.`,n=>'A note for next time: the pointy end goes towards the enemy.',n=>'The bards will sing of this. Badly, and in the funny verses.',n=>`${n} would like it known that the sun was in their eyes. It was cloudy.`,n=>'Gorrum hears about this and laughs for a week.',n=>'On the bright side, the ground was very comfortable.'];
{const _e=endCombat;endCombat=function(win){const C=S.combat;const r=_e.apply(this,arguments);if(!win&&C&&!C.spar&&S.party&&S.party.length){S.oops=((S.oops||0)+1);const n=S.party[R(0,S.party.length-1)].name;setTimeout(()=>toast('\u{1F480} '+OOPS[(S.oops-1)%OOPS.length](esc(n)),'look'),900)}return r}}
