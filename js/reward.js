/* ---------- v1.53: battle controls and rewards ---------- */
/* everyone on one foe: the weakest one still standing */
A.focus=()=>{const C=S.combat;if(!C||C.over)return;const foes=C.u.filter(u=>u.side=='e'&&!u.dead);if(!foes.length)return;
 const T=foes.reduce((a,b)=>b.hp<a.hp?b:a);C.mark=T.id;
 C.u.filter(u=>u.side=='p'&&!u.dead&&!(u.hold&&isHealer(S.party[u.ci]))).forEach(u=>{u.tgt=T.id;u.dest=null;u.wait=0;u.hold=false});
 C.eng=1;C.begun=1;C.paused=false;if(C.tut&&C.tut<4)C.tut=4;ft(T,'everyone on this one!','#ffd27a');SND.fx('swing');bar()};
/* the best target for whatever you are aiming */
function bestAim(){const C=S.combat,p=C&&C.pend;if(!p)return null;const foes=C.u.filter(u=>u.side=='e'&&!u.dead),pals=C.u.filter(u=>u.side=='p'&&!u.dead);
 if(p=='heal')return pals.length?pals.reduce((a,b)=>b.hp/b.max<a.hp/a.max?b:a):null;
 if(p=='ab'){const me=C.u.find(u=>u.id=='p'+C.sel),ab=abilOf(S.party[C.sel]);if(!me)return null;
  if(ab.k=='ally')return pals.length?pals.reduce((a,b)=>b.hp/b.max<a.hp/a.max?b:a):null;
  const ok=mainPath(S.party[C.sel])=='cutpurse'?foes.filter(f=>dist(me,f)<=5):foes;return ok.length?ok.reduce((a,b)=>dist(me,b)<dist(me,a)?b:a):null}
 /* a flask: the foe with the most others packed round it (undead first for grave-dust) */
 let best=null,bs=-1;foes.forEach(f=>{let s=foes.filter(g=>Math.hypot(g.x-f.x,g.y-f.y)<1.6&&(p!='grave'||g.und)).length+(f.boss?.5:0);if(s>bs){bs=s;best=f}});return bs>0?best:null}
A.autoaim=()=>{const C=S.combat,T=bestAim();if(!T){ft(C.u.find(u=>u.id=='p'+C.sel)||C.u[0],'nothing worth aiming at','#cfc6b0');return}usePend(T.x,T.y,T);if(C.wasP===false)C.paused=false;delete C.wasP;bar()};
{const _b=bar;bar=function(){_b();const C=S.combat,el=$('cbar');if(!C||!el)return;
 if(C.over){rewardCard(C,el);return}
 /* Best target button while aiming */
 if(C.pend){const pc=el.querySelector('[data-a=pcancel]');if(pc&&!el.querySelector('[data-a=autoaim]'))pc.insertAdjacentHTML('beforebegin',`<button class="pri" data-a="autoaim">\ud83c\udfaf Best target</button>`);return}
 /* All on the weakest, once the fight is going */
 const aa=el.querySelector('[data-a=allatk]');if(aa&&C.begun&&!C.tut&&C.u.filter(u=>u.side=='e'&&!u.dead).length>1&&!el.querySelector('[data-a=focus]'))aa.insertAdjacentHTML('afterend',`<button data-a="focus" title="Every fighter goes for the most wounded foe">\u2694 Gang up</button>`)}}
/* a gold ring under the foe everyone is after */
{const _d=draw;draw=function(){_d.apply(this,arguments);const C=S.combat;if(!C||!C.mark||C.over)return;const T=C.u.find(u=>u.id==C.mark&&!u.dead);if(!T){C.mark=null;return}
 const cv=$('cv');if(!cv)return;const g=cv.getContext('2d'),dpr=devicePixelRatio||1,cs=cv.width/dpr/W,t=performance.now()/300;g.save();g.setTransform(dpr,0,0,dpr,0,0);g.strokeStyle='#ffd27a';g.lineWidth=Math.max(2,cs*.07);g.setLineDash([cs*.2,cs*.12]);g.lineDashOffset=-t*cs*.15;
 g.beginPath();g.ellipse(T.x*cs,T.y*cs+cs*.22,cs*.55,cs*.22,0,0,Math.PI*2);g.stroke();g.restore()}}
/* the reward card: what you got, at a glance */
{const _f=fight;fight=function(){const r=_f.apply(this,arguments);const C=S.combat;if(C){C.g0=S.gold;C.f0=S.food;C.hp0=S.party.map(c=>c.hp)}return r}}
function rewardCard(C,el){const card=el.querySelector('.card');if(!card||card.querySelector('.chips')||C.over!='win')return;const ch=[];
 const g=S.gold-(C.g0??S.gold);if(g>0)ch.push(['\ud83d\udcb0',`+${g} gold`]);
 const L=(C.loot||[]).length;if(L)ch.push(['\ud83c\udf92',`${L} item${L>1?'s':''} found`]);
 if(C.bell)ch.push(['\ud83d\udd14','Bell broken!']);
 if(C.inj&&C.inj.length)ch.push(['\ud83e\ude78',`${C.inj.length} badly wounded`,'bad']);
 const fell=C.u.filter(u=>u.side=='p'&&u.dead).length;if(fell&&!(C.inj&&C.inj.length>=fell))ch.push(['\ud83e\udd15',`${fell} knocked down`,'bad']);
 if(!fell)ch.push(['\ud83d\udee1','Nobody went down']);
 card.insertAdjacentHTML('afterbegin',`${C.bell?bellCrack():''}<div class="chips">${ch.map(([i,t,c])=>`<span class="chip ${c||''}"><i>${i}</i>${t}</span>`).join('')}</div>`);
 if(C.bell&&!C.crackSaid){C.crackSaid=1;try{SND.fx('toll')}catch(e){}}}
function bellCrack(){return `<svg class="bellcrack" viewBox="0 0 120 110" aria-hidden="true"><g class="bshake"><path d="M60 8c-5 0-7 4-7 7v4C34 23 28 42 27 62c-1 14-6 22-14 28h94c-8-6-13-14-14-28-1-20-7-39-26-43v-4c0-3-2-7-7-7z" fill="#8a6a3a" stroke="#3a2a14" stroke-width="3"/><path d="M40 40c-3 10-4 22-5 34" stroke="#d9b36a" stroke-width="3" fill="none" opacity=".6"/><circle cx="60" cy="98" r="7" fill="#5a4220"/>
 <path class="crk" d="M62 20l-6 14 9 9-8 13 10 10-7 14 6 10" stroke="#120c06" stroke-width="4" fill="none" stroke-linejoin="round"/><path class="crk2" d="M57 56l-12 6M66 66l13 5" stroke="#120c06" stroke-width="3" fill="none"/></g><g class="shards"><path d="M30 70l-8 6 4 6z" fill="#8a6a3a"/><path d="M92 64l10 4-6 7z" fill="#8a6a3a"/><path d="M60 90l-4 12 8-2z" fill="#8a6a3a"/></g></svg>`}
/* the Smith shows at a glance whether a thing is better than what they have */
{const _vt=vTown;vTown=function(){let h=_vt();if(S.town!='market'&&!/data-a="buy[wa]"/.test(h))return h;const c=S.party[S.mk||0];if(!c)return h;
 const avg=k=>{const w=WEAP[k];return (w.d[0]+w.d[1])/2*(w.ab?1.25:1)};
 return h.replace(/<div class="it"><span><b>([^<]+)<\/b>([\s\S]*?)data-a="buy([wa])" data-v="([a-z0-9_]+)"/g,(m,n,mid,t,k)=>{let tag='';
  if(t=='w'){const w=WEAP[k],me=WEAP[c.weapon];if(k!=c.weapon&&w&&me){if((w.r>2)!=(me.r>2))tag=`<span class="cmp">${w.r>2?'bow':'melee'}</span>`;else{const d=avg(k)-avg(c.weapon);tag=d>.4?`<span class="cmp up">\u25b2 better</span>`:d<-.4?`<span class="cmp dn">\u25bc weaker</span>`:''}}}
  else{const a=ARM[k],me=ARM[c.armor];if(k!=c.armor&&a&&me){const d=a.a-me.a;tag=d>0?`<span class="cmp up">\u25b2 +${d} armour</span>`:d<0?`<span class="cmp dn">\u25bc ${d} armour</span>`:''}}
  return `<div class="it"><span><b>${n}</b>${tag}${mid}data-a="buy${t}" data-v="${k}"`})}}
