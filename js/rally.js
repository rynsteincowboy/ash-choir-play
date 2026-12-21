/* ---------- v1.82: the war horn (Rally) ---------- */
/* Landing blows, felling foes and taking hurts fill the company's courage. When it is full, blow the horn:
   everyone fights in a fury for a while, gets a little breath back, and foes close by stagger. */
const RALLYMAX=100;
{const _h=hit;hit=function(u,T){const C=S.combat,h0=T&&T.hp,d0=T&&T.dead;const r=_h.apply(this,arguments);
 if(C&&T&&!C.tut&&T.hp<h0){const before=C.rally||0;if(u.side!='e')C.rally=Math.min(RALLYMAX,before+7+(T.dead&&!d0?16:0));else if(T.side=='p')C.rally=Math.min(RALLYMAX,before+3);
  if(before<RALLYMAX&&C.rally>=RALLYMAX){ft(C.u.find(v=>v.side=='p'&&!v.dead)||T,'the horn is ready!','#ffd27a');bar()}else rallyShow()}
 return r}}
function rallyShow(){const C=S.combat,b=document.getElementById('rallyb');if(!C||!b)return;const v=Math.floor(C.rally||0);b.style.setProperty('--rl',v+'%');const s=b.querySelector('span');if(s)s.textContent=v>=RALLYMAX?'ready!':v+'%'}
A.rally=()=>{const C=S.combat;if(!C||C.over||(C.rally||0)<RALLYMAX)return;C.rally=0;C.rallies=(C.rallies||0)+1;
 const P=C.u.filter(u=>u.side!='e'&&!u.dead);P.forEach(u=>{u.fx=u.fx||{};u.fx.fury=Math.max(u.fx.fury||0,7);u.hp=Math.min(u.max,u.hp+2)});
 const lead=C.u.find(u=>u.id=='p'+C.sel&&!u.dead)||P[0];if(lead){[.5,.75,1].forEach(m=>C.fx.push({k:'ring',x:lead.x,y:lead.y,t:m,m}));C.fx.push({k:'glow',x:lead.x,y:lead.y-.2,t:.5,m:.5});ft(lead,'RALLY!','#ffd27a')}
 C.u.filter(u=>u.side=='e'&&!u.dead&&lead&&dist(u,lead)<3.2).forEach(u=>{const dx=u.x-lead.x,dy=u.y-lead.y,d=Math.hypot(dx,dy)||1;u.kb={x:dx/d*.5,y:dy/d*.5,t:.25};u.hu=.15;ft(u,'staggers','#cfc6b0')});
 C.sh=Math.min(.4,(C.sh||0)+.18);try{SND.fx('battle')}catch(e){}log('The horn sounds! The company surges forward in a fury.');if(C.paused&&C.begun)C.paused=false;bar()};
/* the button sits next to All attack; it fills up like a bar */
{const _b=bar;bar=function(){_b.apply(this,arguments);const C=S.combat,el=document.getElementById('cbar');if(!C||!el||C.over||(C.tut&&C.tut<5))return;
 const row=el.querySelector('[data-a=allatk]');if(!row||document.getElementById('rallyb'))return;const v=Math.floor(C.rally||0),ok=v>=RALLYMAX;
 row.insertAdjacentHTML('afterend',`<button id="rallyb" data-a="rally" class="rally${ok?' hl':''}" ${ok?'':'disabled'} title="Fill the horn by landing blows. Then blow it: everyone fights in a fury (R)">\u{1F4EF} Rally <span>${ok?'ready!':v+'%'}</span></button>`);rallyShow()}}
addEventListener('keydown',e=>{if((e.key=='r'||e.key=='R')&&S.combat&&!e.target.closest('input,textarea'))A.rally()});
