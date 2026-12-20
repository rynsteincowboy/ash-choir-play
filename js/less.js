/* ---------- less tapping through text ---------- */
/* a result replaces the story above it, and a dice roll and its result share one box */
{const _ve=vEvent;vEvent=function(){let h=_ve();const ev=S.event;if(!ev||!ev.res)return h;
 h=h.replace(/<div class="rollbox"><p>[\s\S]*?<\/p><div class="rolled ([a-z]+)">([\s\S]*?)<\/div><\/div>(\s*)<p class="res">([\s\S]*?)<\/p>/,(m,k,inner,sp,res)=>`<div class="rollbox one"><div class="rolled ${k}">${inner}</div><p class="res">${res}</p></div>`);
 /* drop the story paragraphs that came before the result */
 const a=h.indexOf('</h2>');if(a<0)return h;let s=a+5;if(h.startsWith('<div class="kmap">',s)||h.startsWith('<p class="ktl">',s)){const km=h.indexOf('<!--km-->',s);if(km>0)s=km+9}
 const ends=['<div class="rollbox','<p class="res"'].map(t=>h.indexOf(t,s)).filter(x=>x>0);if(!ends.length)return h;const e=Math.min(...ends),mid=h.slice(s,e);
 if(/^(\s|<p>[\s\S]*?<\/p>|<div class="evmore"[^>]*>[\s\S]*?<\/div>|<button class="evmorebtn"[^>]*>[\s\S]*?<\/button>)*$/.test(mid))h=h.slice(0,s)+h.slice(e);
 return h}}
/* the keep: a one-line torch count instead of the whole floor list (the picture is the map now) */
kMap=function(){const k=KP();return `<p class="ktl">\u{1F525} <b>${k.torch}</b> torch${k.torch==1?'':'es'} <span class="mute small">(each new floor uses one)</span> \u00b7 ${KFL[k.fl].n}${k.note?`<br><span class="small" style="color:#ffd27a">${esc(k.note)}</span>`:''}</p><!--km-->`};
/* taking the stairs goes straight to the next floor; what the torch cost is noted there */
kGo=function(fl){const k=KP();S.flags.kpTut=1;k.note='';
 if(!k.seen[fl]){k.seen[fl]=1;if(k.torch>0){k.torch--;k.note=`You light a fresh torch for the ${fl>0?'stair up':'steps down'}.`}else{hurtAll(3);k.note='No torches left: you feel your way in the dark, and everyone loses 3 health.'}}
 k.fl=fl;S.tposK=null;cont('ev:'+KFL[fl].id)};
{const FLR=new Set(Object.values(KFL).map(f=>f.id));const _c=cont;cont=function(n){const k=S.kp;if(k&&k.note&&n&&n.startsWith('ev:')&&!FLR.has(n.slice(3)))k.note='';_c(n)}}
/* "Move on" in a delve goes straight to the next step */
{const _o=outcome;outcome=function(txt,next){if(S.pendAdv&&next=='site'&&/^You leave/.test(txt)){S.pendRoll=null;log(txt);S.view='event';S.event={id:'site_'+S.loc};render();return}return _o(txt,next)}}
/* the special-move tip: taught in the first fight, shown once more after it, then never */
{const _ec=endCombat;endCombat=function(win){const C=S.combat;_ec(win);if(C&&!C.tut)S.flags.abSeen=1}}
{const _b=bar;bar=function(){const C=S.combat;if(!C||!(C.tut||S.flags.abSeen))return _b();const ab=S.flags.abU;S.flags.abU={...(ab||{})};S.party.forEach(c=>S.flags.abU[c.name]=1);try{_b()}finally{S.flags.abU=ab}}}
/* shorter help boxes */
woundHelp=function(){return `<div class="rhelp"><h3>\u{1FA79} A wound</h3><p>Whoever fell gets back up with a <b>wound</b>: \u22124 maximum health. Mend it by resting at an <b>Inn</b> (one wound a night) or at a <b>Shrine</b> (all at once).</p></div>`};
lootHelp=function(got){return `<div class="rhelp"><h3>\u{1F392} Loot!</h3><p>You took <b>${got.map(lootName).join(', ')}</b>. It's in your pack. At a <b>Market</b>, give it to someone or sell it at the loot cart.</p></div>`};

/* ---------- the title screen is always one tap away, and a new game can start in one tap ---------- */
{const m=document.getElementById('menu');if(m){const b=m.querySelector('[data-a=build]');if(b)b.insertAdjacentHTML('beforebegin','<button data-a="title">Title screen</button>')}}
const liveGame=()=>S.party&&!S.fresh&&!S.ended;
A.title=()=>{$('menu').hidden=true;if(S.view=='combat'&&!S.combat.over)return;if(S.view!='title'&&S.view!='build')S.prevT=S.view;S.qconf=0;S.view='title';render();scrollTo(0,0)};
A.tcont=()=>{S.view=S.prevT&&S.prevT!='title'&&S.prevT!='build'?S.prevT:'map';render()};
A.quick=()=>{if(liveGame()&&!S.qconf){S.qconf=1;render();return}newGame(DEF.map(d=>({name:d.name,origin:d.origin,paths:[...d.paths]})));try{localStorage.removeItem(KEY+'-town')}catch(e){}save();A.play()};
{const _t=vTitle;vTitle=function(){let h=_t();if(liveGame())h=h.replace('<button class="pri big" data-a="play">Play</button>',`<button class="pri big" data-a="tcont">Continue my game</button><button data-a="quick">${S.qconf?'Tap again: this ends your current game':'New game'}</button>`);return h}}
{const _vb=vBuild;vBuild=function(){const h=_vb();return h.replace('<p>You lead four companions',`<div class="qs"><button class="pri big" data-a="quick">\u26a1 Quick start${liveGame()?(S.qconf?': tap again to end your current game':' a new game'):''}</button><p class="mute small">Play at once with a ready-made company (a soldier, a hunter, a priest and a thief), or make your own below.</p></div><p>You lead four companions`)}}
/* the one-road panel warns the same way */
{const _vm=vMap;vMap=function(){let h=_vm();const r=S.mapSel&&!(S.mapPath&&S.mapPath.length>1)&&nb(S.loc).find(n=>n.to==S.mapSel);if(r){h=h.replace(/ <b style="color:#ff8a7a">\(not enough: [^<]*\)<\/b>/,'');h=h.replace(/<div class="row"><button[^>]*data-a="set"/,m=>tWarn(r.d)+m)}return h}}

/* the battlements list what helps and what hurts under their own headings */
{const _ke=kEdges;kEdges=function(){const h=_ke();if(!h.startsWith('<ul'))return h;const L=[...h.matchAll(/<li>([\s\S]*?)<\/li>/g)].map(m=>m[1]),good=L.filter(l=>l.startsWith('\u2714')),bad=L.filter(l=>l.startsWith('\u2716'));
 const grp=(t,a)=>a.length?`<h3 style="margin:12px 0 4px">${t}</h3><ul class="kedge">${a.map(l=>`<li>${l}</li>`).join('')}</ul>`:'';return grp('What you have going for you',good)+grp('What is against you',bad)}}
/* Sergeant Hedda fights beside you in the Wick */
{const _f=fight;fight=function(foes,terr,then,o={}){const r=_f(foes,terr,then,o);const C=S.combat;if(C&&o.q=='doors'&&!C.u.some(u=>u.id=='hedda')){const m=Math.round(30*(C.fs||1));
 C.u.push({id:'hedda',side:'a',n:'Hedda',x:2.6,y:H/2,hp:m,max:m,d:[3,6],r:1.5,cd:1.3,t:.5,sk:6,db:1,a:3,spd:2.2,k:'man',col:'#5a7ab0',wk:'spear',ar:'gambeson',hg:'helm',hc:'#5a3820',fx:{},face:1});
 C.intro=[...(C.intro||[]),'Sergeant Hedda fights beside you with her spear.'];render()}return r}}
