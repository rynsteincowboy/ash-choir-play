/* ---------- v2.00: fit the game to the window on a computer ---------- */
/* No page scrolling: the header is measured, and each screen's main picture (the battlefield, the town,
   the map, an event's painting) is scaled down until the picture, its text and its buttons fit. Phones keep their layout. */
/* v2.01: the whole game grows and shrinks with the window on a computer, as if it were drawn for that screen.
   It is laid out for a 1440x800 window; a bigger window scales it up (to 1.8x), a smaller one down (to 0.8x). */
function fitScale(){const z=innerWidth>900?Math.max(.8,Math.min(1.8,Math.min(innerWidth/1440,innerHeight/800))):1;
 document.body.style.zoom=z==1?'':String(z);document.documentElement.style.setProperty('--vh',(innerHeight/z)+'px');return z}
function fitView(){const v=document.getElementById('view');if(!v)return;fitScale();const hd=document.querySelector('header.band');
 /* everything above the main area: the header and the gold Goal bar */
 const mb=document.querySelector('main.band');document.documentElement.style.setProperty('--hh',(mb?mb.offsetTop:hd&&getComputedStyle(hd).display!='none'?hd.offsetHeight:0)+'px');
 v.querySelectorAll('.fitv').forEach(e=>{e.style.maxWidth='';e.classList.remove('fitv')});
 [...v.children].forEach(e=>{e.style.zoom=''});const sd=document.getElementById('side');if(sd)[...sd.children].forEach(e=>{e.style.zoom=''});
 if(innerWidth<=900)return;fitPic(v);fitZoom(v);if(sd)fitZoom(sd)}
/* last resort: if a screen with no big picture (the company builder, the title on a short window) is still too tall, scale it down a little */
function fitZoom(v){if(document.body.classList.contains('combatmode'))return;let z=1;
 for(let i=0;i<4;i++){const over=v.scrollHeight-v.clientHeight;if(over<=0)break;z=Math.max(.68,z*v.clientHeight/v.scrollHeight-.005);[...v.children].forEach(e=>{e.style.zoom=z});if(z<=.68)break}}
function fitPic(v){
 /* the biggest picture on the screen, widened to the box that wraps just it */
 let big=null,ba=0;v.querySelectorAll('canvas:not(.g3air),svg,img').forEach(e=>{const r=e.getBoundingClientRect(),a=r.width*r.height;if(a>ba&&r.width>200&&r.height>120){ba=a;big=e}});if(!big)return;
 let el=big;while(el.parentElement&&el.parentElement!==v&&el.parentElement.offsetHeight<=el.offsetHeight+6&&el.parentElement.offsetWidth<=el.offsetWidth+6)el=el.parentElement;
 for(let i=0;i<3;i++){const over=v.scrollHeight-v.clientHeight;if(over<=0)break;const zz=parseFloat(document.body.style.zoom)||1,r0=el.getBoundingClientRect(),r={width:r0.width/zz,height:r0.height/zz};if(r.height<140)break;
  const nh=Math.max(140,r.height-over-2),nw=r.width*nh/r.height;el.style.maxWidth=Math.floor(nw)+'px';el.classList.add('fitv')}}
let fitLast=null;{const _r=render;render=function(){const x=_r.apply(this,arguments);try{document.body.classList.toggle('buildmode',S.view=='build');const v=document.getElementById('view');if(S.view!=fitLast){fitLast=S.view;if(v)v.scrollTop=0}fitView()}catch(e){}return x}}
{const _b=bar;bar=function(){const x=_b.apply(this,arguments);try{if(innerWidth>900){const v=document.getElementById('view');if(v&&v.scrollHeight-v.clientHeight>1)fitView()}}catch(e){}return x}}
addEventListener('resize',()=>{clearTimeout(window._fitT);window._fitT=setTimeout(()=>{try{fitView();if(S&&S.combat)draw(performance.now())}catch(e){}},120)});
/* the side panel becomes tabs on a computer (Company, Quests, Packs, Chronicle), so it never runs off the bottom */
{const _sd=side;side=function(){const r=_sd.apply(this,arguments);try{sideTabs();const sd=document.getElementById('side');if(sd&&innerWidth>900){[...sd.children].forEach(e=>{e.style.zoom=''});fitZoom(sd)}}catch(e){}return r}}
function sideTabs(){const el=document.getElementById('side');if(!el||innerWidth<=900||!el.children.length||el.querySelector('.stabs'))return;
 const groups=[];let cur=null;for(const ch of [...el.children]){if(ch.tagName=='H2'){cur={n:ch.textContent.trim(),els:[ch]};groups.push(cur)}else if(ch.tagName=='DETAILS'&&ch.classList.contains('brew')){const pk=groups.find(g=>g.n=='Packs');(pk||cur||{els:[]}).els.push(ch)}else if(cur)cur.els.push(ch)}
 if(groups.length<2)return;const tab=S.sideTab&&groups.some(g=>g.n==S.sideTab)?S.sideTab:groups[0].n;
 const bar=document.createElement('div');bar.className='stabs';bar.setAttribute('role','tablist');
 groups.forEach(g=>{const b=document.createElement('button');b.textContent=g.n;b.setAttribute('role','tab');b.setAttribute('aria-selected',g.n==tab);b.className=g.n==tab?'on':'';b.onclick=()=>{S.sideTab=g.n;side()};bar.appendChild(b);
  g.els.forEach(e=>{if(e.tagName=='H2')e.classList.add('stabh');e.hidden=g.n!=tab})});
 el.prepend(bar)}
addEventListener('resize',()=>{if(S&&S.party)try{side()}catch(e){}});
