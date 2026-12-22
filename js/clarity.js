/* ---------- v2.10: things you can't miss ----------
   Pop-ups are bigger, stay longer (at least 5 seconds, longer for longer text), wait their turn instead of
   being pushed off, pause while the pointer rests on them, and close when tapped.
   In a fight every companion wears a badge saying what they are doing: shooting, attacking, walking or holding,
   and an order shows a word and a line that tells shooting from walking at a glance. */
const TQ={q:[],get max(){return innerWidth<700?2:3}};
function toastShow(){const box=document.getElementById('toasts');if(!box)return;while(box.querySelectorAll('.toast:not(.out)').length<TQ.max&&TQ.q.length){const [html,cls]=TQ.q.shift();
 const t=document.createElement('div');t.className='toast big '+(cls||'');t.innerHTML=html+'<span class="tx" aria-hidden="true">\u00d7</span>';t.setAttribute('role','status');box.appendChild(t);
 let left=Math.min(12000,5000+t.textContent.length*60),last=performance.now(),hold=false,done=false;
 const close=()=>{if(done)return;done=true;t.classList.add('out');setTimeout(()=>{t.remove();toastShow()},500)};
 t.addEventListener('mouseenter',()=>hold=true);t.addEventListener('mouseleave',()=>{hold=false;last=performance.now()});t.addEventListener('click',close);
 const tick=()=>{if(done)return;const n=performance.now();if(!hold&&!document.hidden)left-=n-last;last=n;if(left<=0)close();else setTimeout(tick,250)};setTimeout(tick,250)}}
toast=function(html,cls){let box=document.getElementById('toasts');if(!box){box=document.createElement('div');box.id='toasts';document.body.appendChild(box)}
 if(TQ.q.length>8)TQ.q.shift();TQ.q.push([html,cls]);toastShow()};
/* what a companion is doing right now */
function doing(u){const C=S.combat;if(!C||u.dead)return null;const T=u.tgt&&C.u.find(v=>v.id==u.tgt&&!v.dead);
 if(T){const d=Math.hypot(T.x-u.x,T.y-u.y),far=d>u.r+.45;if(u.r>1.6)return far?['walk','\ud83d\udc63','to shoot']:['shoot','\ud83c\udff9','shooting'];return far?['walk','\ud83d\udc63','to attack']:['hit','\u2694\ufe0f','attacking']}
 if(u.dest&&Math.hypot(u.dest.x-u.x,u.dest.y-u.y)>.15)return ['walk','\ud83d\udc63','walking'];
 return ['hold','\u270b','waiting']}
const DOC={shoot:'#ffb347',hit:'#ff6a55',walk:'#d8e6ef',hold:'#9fb3ad'};
{const _hb=hbar;hbar=function(g,u,s){const o=_hb.apply(this,arguments);try{if(u.side!='p'||u.dead||!S.combat)return o;const d=doing(u);if(!d)return o;
 const sc=(u.sc||1)*(s<32?1.85:s<45?1.6:1.38),z=s*sc,bw=s*.62*Math.min(1.3,sc);let by=Math.max(4,u.y*s-z*.56);
 if(typeof G3!='undefined'&&G3.on&&typeof G3MK!='undefined'&&G3MK[u.k]&&g3ModelsWant())by-=Math.min(z*(s<32?.26:.36),Math.max(0,by-4));
 const r=Math.max(9,s*.22),cx=Math.max(r+3,u.x*s-bw/2-r-2),cy=by+2,sel=S.combat.sel==u.ci;
 g.save();g.beginPath();g.arc(cx,cy,r,0,7);g.fillStyle='rgba(12,20,19,.88)';g.fill();g.lineWidth=sel?2.5:1.5;g.strokeStyle=DOC[d[0]];g.stroke();
 g.font=`${Math.round(r*1.15)}px system-ui,"Segoe UI Emoji","Apple Color Emoji",sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(d[1],cx,cy+1);
 if(sel&&s>=32){g.font=`600 ${Math.max(11,Math.round(s*.2))}px Alegreya Sans,system-ui,sans-serif`;g.textAlign='right';g.lineWidth=3;g.strokeStyle='rgba(0,0,0,.8)';g.strokeText(d[2],cx-r-4,cy+1);g.fillStyle=DOC[d[0]];g.fillText(d[2],cx-r-4,cy+1)}
 g.restore()}catch(e){}return o}}
/* the moment an order is given: a word over the companion */
{const _d=draw;draw=function(ts){const C=S.combat;if(C&&C.mark&&C.mark!==C._mk){C._mk=C.mark;const me=C.u.find(u=>u.id=='p'+C.sel);if(me&&!me.dead){const d=doing(me);
 if(d)ft(me,d[0]=='shoot'?'\ud83c\udff9 Shoot!':d[0]=='hit'?'\u2694 Attack!':me.tgt?(me.r>1.6?'\ud83d\udc63 Moving in to shoot':'\ud83d\udc63 Charge!'):'\ud83d\udc63 Move',DOC[d[0]])}}
 return _d.apply(this,arguments)}}
