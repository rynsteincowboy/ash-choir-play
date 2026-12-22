/* ---------- v2.11: fixes from the blind testers ---------- */
/* fighters standing in one knot ease apart, so each can be seen and tapped */
{const _st=step;step=function(dt){_st(dt);const C=S.combat;if(!C||C.over||C.paused)return;const L=C.u.filter(u=>!u.dead&&!u.fled&&u.x>-5&&u.x<W+1),R0=.62;
 for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=L[i],b=L[j];let dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);if(d>=R0)continue;if(d<.01){dx=Math.random()-.5;dy=Math.random()-.5;d=Math.hypot(dx,dy)}
  const k=Math.min(.04,(R0-d)*dt*2.2)/d,wa=a.boss?0:b.boss?1:.5;a.x-=dx*k*wa*2;a.y-=dy*k*wa*2;b.x+=dx*k*(1-wa)*2;b.y+=dy*k*(1-wa)*2}
 for(const u of L){u.x=Math.max(.3,Math.min(W-.3,u.x));u.y=Math.max(.35,Math.min(H-.75,u.y));if(typeof pushOut=='function')pushOut(u)}}}
/* a second tap that lands on a button which only appeared because of the first tap is ignored
   (double-tapping "Wait for night" used to also tap the "Wait for morning" button that replaced it) */
{let rn=0;const _r=render;render=function(){rn++;return _r.apply(this,arguments)};let lt=0,lr=-1,lx=-99,ly=-99;
 document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-a]');if(!b||S.combat)return;const n=performance.now();
  if(n-lt<350&&rn!==lr&&Math.hypot(e.clientX-lx,e.clientY-ly)<30&&!b.closest('#menu')){e.stopImmediatePropagation();e.preventDefault();return}lt=n;lr=rn;lx=e.clientX;ly=e.clientY},true)}
/* tapping a place on the map shows the journey; if the "Set out" button is below the screen (phones), a bar
   pinned to the bottom of the screen repeats it, so the tap never seems to do nothing */
function goBar(){let gb=$('gobar');const pn=S.view=='map'&&S.mapSel&&!S.combat?document.querySelector('#view .panel'):null;
 const btn=pn&&[...pn.querySelectorAll('button[data-a]')].find(b=>/^Set out|^Travel|^Walk/.test(b.textContent.trim()));
 if(!btn){if(gb)gb.remove();return}const r=btn.getBoundingClientRect();if(r.top<innerHeight-10&&r.bottom>0){if(gb)gb.remove();return}
 if(!gb){gb=document.createElement('div');gb.id='gobar';document.body.appendChild(gb)}
 const info=[...pn.querySelectorAll('p')].map(p=>p.textContent).find(t=>/day/.test(t))||'';
 gb.innerHTML=`<div class="gbt"><b>${esc((PL[S.mapSel]||{}).n||'')}</b> <span>${esc(info.split('.')[0])}</span></div>`;const c=btn.cloneNode(true);c.className='pri';gb.appendChild(c);
 const x=[...pn.querySelectorAll('button[data-a="go"]')].find(b=>b.dataset.v===''&&/Cancel/.test(b.textContent));if(x){const y=x.cloneNode(true);gb.appendChild(y)}}
{const _r=render;render=function(){const o=_r.apply(this,arguments);setTimeout(goBar,30);return o}}
addEventListener('scroll',()=>{if($('gobar'))goBar()},{passive:true});addEventListener('resize',()=>goBar());
/* the battle's Menu button opens the game menu (camera, 3D detail, sound, title screen) instead of leaving for the title screen */
A.omenu=()=>{const C=S.combat;if(C&&!C.over&&!C.paused){C.paused=true;bar()}setTimeout(()=>{const b=$('hb-menu');if(b)b.click()},0)};
