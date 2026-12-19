/* ---------- phone fixes: fights fit one screen, new screens start at the top ---------- */
const NARROW=()=>innerWidth<760;
/* mark the page so the phone CSS can tighten the battle screen */
{const _r=render;render=function(){_r();if(!S)return;document.body.classList.toggle('cmb',S.view=='combat');document.body.classList.toggle('evv',S.view=='event');kTop()}}
/* jump to the top when a new screen or a new step starts (not when a result appears under the choices) */
let _pk=null,_pres=false;
function kTop(){const ev=S.view=='event'&&S.event,key=S.view+'|'+(ev?ev.id:'')+'|'+(S.view=='town'?S.town:''),res=!!(ev&&ev.res);
 if(_pk!==null&&(key!=_pk||_pres&&!res))scrollTo(0,0);_pk=key;_pres=res}
/* battle intro on a phone: just the line about the foes, not old news */
{const _f=fight;fight=function(foes,terr,then,o={}){const r=_f(foes,terr,then,o);const C=S.combat;if(C&&NARROW()){C.intro=[foeLine(C.foes||foes)];if(S.view=='combat')bar()}return r}}
/* a "badly hurt" warning goes away once the companion is safe again */
{const _st=step;step=function(dt){_st(dt);const C=S.combat;if(!C||!C.tip||!C.tipU)return;const u=C.u.find(v=>v.id==C.tipU);if(!u||u.dead||u.hp>u.max*.35){C.tip=null;C.tipU=null;bar()}}}
/* saints: say what each one does */
const WSH={ilsa:'heal all 6',corvan:'harm the dead',talo:'+3 damage',mereth:'faster'};
{const _b=bar;bar=function(){_b();const el=$('cbar'),C=S.combat;if(!el||!C)return;
 el.querySelectorAll('button[data-a=ward]').forEach(b=>{const id=b.dataset.v,sm=b.querySelector('.small'),pc=sm?sm.textContent:'';if(b.dataset.done)return;b.dataset.done=1;b.innerHTML=`${WARD.find(w=>w.id==id).n.split(' ')[0]}<span class="small"> ${WSH[id]}${/%/.test(pc)?' \u00b7 '+pc:pc?' \u00b7 '+pc:''}</span>`});
 const w=el.querySelector('button[data-a=ward]');if(w&&!S.flags.wardU&&!el.querySelector('.wardx'))w.parentElement.insertAdjacentHTML('beforeend','<span class="wardx mute small">Saints: tap one to pray. The % is the chance they answer; each prayer costs grace.</span>');
 if(!NARROW())return;
 /* one-time help boxes before a battle go over the battlefield, so the buttons stay on screen */
 const cw=document.querySelector('.cwrap');if(cw){const old=cw.querySelector('.cov');if(old)old.remove()}
 if(!C.begun||C.over){const hs=[...el.querySelectorAll('.rhelp')];if(hs.length&&cw){const ov=document.createElement('div');ov.className='cov';hs.forEach(h=>ov.appendChild(h));ov.insertAdjacentHTML('beforeend',`<button class="pri" data-a="covok">${C.over?'Got it, show the result':'Got it'}</button>`);cw.appendChild(ov)}}
 el.querySelectorAll('.row .mute.small').forEach(x=>{if(/to pray/.test(x.textContent))x.remove()});
 if([...el.querySelectorAll('p.small')].some(p=>/\u2019s is /.test(p.textContent)))el.querySelectorAll('p.mute.small').forEach(p=>{if(!p.closest('.row'))p.remove()});
 /* still too tall? drop the least important lines until the battle fits the screen */
 const tall=()=>document.documentElement.scrollHeight>innerHeight+1;
 if(tall()){const drop=[...el.querySelectorAll('p.mute.small')].filter(p=>!p.closest('.row')).concat([...el.querySelectorAll('.wardx')],[...el.querySelectorAll('p.small')].filter(p=>/\u2019s is /.test(p.textContent)),[...el.querySelectorAll('.news')].filter(()=>C.begun));
  for(const d of drop){if(!tall())break;d.remove()}}
 /* the long how-to line is only needed while paused */
 if(!C.paused){el.querySelectorAll('p.mute.small').forEach(p=>{if(!p.closest('.row'))p.remove()})}}}
A.covok=()=>{const C=S.combat;if(C&&(C.ob||[]).length)S.flags.obTut=1;const o=document.querySelector('.cov');if(o)o.remove()};
{const _w=A.ward;if(_w)A.ward=v=>{S.flags.wardU=1;_w(v)}}
/* on a phone, the low-health warning is short */
{const _st=step;step=function(dt){const C=S.combat,had=C&&C.tip;_st(dt);if(C&&C.tip&&C.tip!==had&&NARROW()&&C.tipU){const u=C.u.find(v=>v.id==C.tipU);if(u&&!u.dead){C.tip=`${esc(u.n)} is badly hurt (${u.hp} health)! Tap them, then tap behind your line to pull them back${REC.some(r=>S.pot[r.id]>0)?' or give a draught':''}.`;bar()}}}}
