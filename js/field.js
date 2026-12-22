/* ---------- fights that need the player: a taller field on phones, healers behind the line,
   flankers that go for whoever is left unguarded, and archers that punish standing in the open ---------- */
const TALLF=()=>TOUCH&&innerHeight>innerWidth*1.3;
const FLANK={wolf:1,hound:1,cutpurse:1};
const isHealer=c=>c&&c.gmax>0&&WEAP[c.weapon]&&WEAP[c.weapon].r<=2;
/* the field: 14 wide, and 12 deep on an upright phone so it fills the screen */
{const _f=fight;fight=function(foes,terr,then,o={}){H=TALLF()?Math.max(9,Math.min(12,Math.floor((innerHeight-350)/((innerWidth+20)/14)*2)/2)):9;
 /* healers stay behind the line unless you tell them otherwise */
 S.party.forEach(c=>{if(isHealer(c)&&c.hold===undefined)c.hold=true});
 if(S.flags.tut&&!o.bell&&!o.q&&!o.boss&&!o.final&&foes.length<=3)foes=[...foes,foes.find(f=>FLANK[f]||FOE[f].r>2)||foes[foes.length-1]];
 const r=_f(foes,terr,then,o);const C=S.combat;if(C){C.H=H;
  C.u.filter(u=>u.side=='p'&&isHealer(S.party[u.ci])&&u.hold).forEach(u=>{u.x=.9});
  /* nobody starts with their head outside the frame */
  C.u.forEach(u=>{u.y=Math.max(1.5,Math.min(H-.5,u.y))});render()}return r}}
{const _d=draw;draw=function(ts){const C=S.combat;if(C){const h=C.H||9;if(H!=h)H=h;const cv=$('cv');if(cv){if(cv.dataset.h!=H){cv.dataset.h=H;cv.style.aspectRatio=`14/${H}`}const w=cv.getBoundingClientRect().width||cv.clientWidth,dpr=devicePixelRatio||1,want=Math.round(w*H/W*dpr);if(cv.height!=want){cv.height=want;bgKey='';if(typeof fgKey!='undefined')fgKey=''}}}return _d(ts)}}
/* All attack leaves the healer behind the line */
{const _aa=A.allatk;A.allatk=v=>{const C=S.combat;const keep=[];/* v2.00: All attack means everyone, the healer too */_aa(v);
 if(keep.length){keep.forEach(u=>{u.hold=true});log(`${keep.map(u=>u.n).join(' and ')} stays behind the line to heal and pray. Tap ${keep.length>1?'them':'him'} and press Hold position to send ${keep.length>1?'them':'him'} in.`);bar()}}}
/* a fight tip that is not about someone's health */
function ctip(t,pause){const C=S.combat;if(!C||C.over)return;C.tip=t;C.tipU=null;C.tipN=t;C.tipT=0;if(pause&&C.begun){C.paused=true}bar()}
const lonely=(v,U)=>!U.some(w=>w!==v&&w.side=='p'&&!w.dead&&dist(w,v)<1.6);
const backRow=(v,c)=>v.r>2||isHealer(c);
const inOpen=v=>!OBS().some(o=>Math.hypot(o.x-v.x,o.y-v.y)<o.r+1);
{const _st=step;step=function(dt){const C=S.combat;if(!C||C.over)return _st(dt);const U=C.u;
 if(C.tipN){C.tipT+=dt;if(C.tipT>9&&C.tip==C.tipN){C.tip=null;C.tipN=null;bar()}}
 if(!(C.tut&&C.tut<5))for(const u of U){if(u.dead||u.side!='e'||u.flk||!FLANK[u.f]||u.tgt)continue;
  /* flankers pick an unguarded companion at the back */
  const prey=U.filter(v=>v.side=='p'&&!v.dead&&backRow(v,S.party[v.ci])&&lonely(v,U)).sort((a,b)=>a.hp-b.hp)[0];u.flk=1;
  if(prey&&Math.random()<.7){u.tgt=prey.id;u.flkT=prey.id;u.fsx=u.x;u.fsy=u.y}}
 for(const u of U){if(u.dead||u.side!='e'||!u.flkT||u.flkS)continue;const prey=U.find(v=>v.id==u.flkT&&!v.dead);if(!prey||u.tgt!=prey.id){u.flkS=1;continue}if(Math.hypot(u.x-u.fsx,u.y-u.fsy)<1.2)continue;u.flkS=1;
   if(!C.flkSaid&&C.begun){C.flkSaid=1;const n=S.party[prey.ci].name,fn=u.n.toLowerCase();ft(u,'circles round','#ff8a7a');
    ctip(`The ${fn} is going round your line for ${esc(n)}! Tap a fighter, then tap the ${fn}, to guard ${esc(n)}. Then press Resume.`,!S.flags.flkT2);S.flags.flkT=(S.flags.flkT||0)+1;if(S.flags.flkT>=2)S.flags.flkT2=1;C.flkTip=C.tip}}
 if(C.flkTip&&!C.paused){C.flkRun=(C.flkRun||0)+dt;if(C.flkRun>5){if(C.tip==C.flkTip){C.tip=null;C.tipN=null;bar()}C.flkTip=null}}
 _st(dt)}}
/* hit a flanker and it turns on you; enemy archers hit harder in the open */
{const _h=hit;hit=function(u,T){const C=S.combat;
 if(T&&T.side=='e'&&u.side=='p'&&FLANK[T.f]&&T.flkT&&T.tgt!=u.id&&dist(u,T)<2){T.tgt=u.id;T.flkT=null;ft(T,'turns on '+u.n,'#cfc6b0')}
 if(u.side=='e'&&u.r>2&&T&&T.side=='p'&&C&&OBS().some(o=>o.tall)&&inOpen(T)){const sk=u.sk,db=u.db;u.sk+=3;u.db+=2;
  if(!C.openSaid&&C.begun){C.openSaid=1;ft(T,'in the open!','#ff8a7a');
   if((S.flags.openT||0)<2){S.flags.openT=(S.flags.openT||0)+1;const tall=OBS().find(o=>o.tall);ctip(`Their archers hit hard when you stand in the open. Tap a companion, then tap the ground behind the ${OBK[tall.k].n} so it blocks the arrows. Then press Resume.`,true)}}
  try{return _h(u,T)}finally{u.sk=sk;u.db=db}}
 return _h(u,T)}}
/* enemy archers aim at whoever is easiest to hit */
{const _st=step;step=function(dt){const C=S.combat;if(C&&!C.over&&OBS().some(o=>o.tall)){for(const u of C.u){if(u.dead||u.side!='e'||u.r<=2)continue;const T=u.tgt&&C.u.find(v=>v.id==u.tgt&&!v.dead);
  if(!T||(u.rt2=(u.rt2||0)-dt)<=0){u.rt2=2.5;const c=C.u.filter(v=>v.side=='p'&&!v.dead&&!lineOb(u,v).tall).sort((a,b)=>(inOpen(b)-inOpen(a))||dist(u,a)-dist(u,b))[0];if(c)u.tgt=c.id}}}return _st(dt)}}
/* a draught clears the "badly hurt" warning about the person who drank it */
{const _up=usePend;usePend=function(x,y,hu){const C=S.combat,p=C&&C.pend;_up(x,y,hu);if(p=='heal'&&hu&&C.tipU==hu.id&&hu.hp>hu.max*.35){C.tip=null;C.tipU=null;hu.lowW=0;bar()}}}
/* the animals and knife-men that go for your back row bite a little harder */
Object.assign(FOE.wolf,{hp:12,d:[2,5],sk:5});Object.assign(FOE.hound,{hp:14,d:[3,5],sk:6});Object.assign(FOE.cutpurse,{hp:11,sk:6});

/* ---------- the battlements: a wall-walk with parapets, and wooden mantlets to hide behind ---------- */
TERR.walls={top:'#6a665c',bot:'#56524a',hi:'rgba(230,215,185,.12)',lo:'rgba(0,0,0,.22)'};
OBK.mantlet={r:.38,tall:1,n:'mantlet'};
OBDRAW.mantlet=function(g,x,y,s){obShadow(g,x,y,s*.5,s*.14);const w=s*.42,h=s*1.35;
 g.strokeStyle='#3a2614';g.lineWidth=s*.07;g.beginPath();g.moveTo(x+w*.6,y);g.lineTo(x+w*.15,y-h*.55);g.stroke();
 g.fillStyle=lgr(g,x-w,x+w,['#5a3e24','#8a6238','#6b4a2b','#4a3220']);g.fillRect(x-w,y-h,w*2,h);
 g.strokeStyle='rgba(30,18,8,.55)';g.lineWidth=1.2;for(let i=-2;i<=2;i++){g.beginPath();g.moveTo(x+i*w*.4,y-h);g.lineTo(x+i*w*.4,y);g.stroke()}
 g.fillStyle='#3a3632';g.fillRect(x-w,y-h*.78,w*2,s*.07);g.fillRect(x-w,y-h*.25,w*2,s*.07);
 g.fillStyle='#8b1e14';g.beginPath();g.moveTo(x-w*.4,y-h*.7);g.lineTo(x+w*.4,y-h*.7);g.lineTo(x,y-h*.42);g.fill()};
PROPS.walls=function(g,w,h,s,r){
 /* flagstones */for(let y=s*1.1;y<h-s*.7;y+=s*.7){const off=(Math.round(y/(s*.7))%2)*s*.5;for(let x=-off;x<w;x+=s){const sh=(r()-.5)*.12;g.fillStyle=`rgba(${sh>0?'255,245,225':'0,0,0'},${Math.abs(sh)})`;g.fillRect(x+1,y+1,s-2,s*.7-2)}
  g.strokeStyle='rgba(20,18,14,.3)';g.lineWidth=1.5;g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke();for(let x=-off;x<w;x+=s){g.beginPath();g.moveTo(x,y);g.lineTo(x,y+s*.7);g.stroke()}}
 /* far parapet with the sky showing through the gaps */
 const sk=g.createLinearGradient(0,0,0,s);sk.addColorStop(0,'#2a3a4a');sk.addColorStop(1,'#c98a62');g.fillStyle=sk;g.fillRect(0,0,w,s*.75);
 for(let x=0;x<w;x+=s*.9){g.fillStyle='#7a766c';g.fillRect(x,0,s*.55,s*.75);g.fillStyle='#8f8b80';g.fillRect(x,0,s*.15,s*.75)}
 g.fillStyle='#6a665c';g.fillRect(0,s*.75,w,s*.35);g.fillStyle='rgba(0,0,0,.3)';g.fillRect(0,s*1.1,w,s*.1);
 /* near parapet along the bottom */
 g.fillStyle='#5e5a52';g.fillRect(0,h-s*.55,w,s*.55);for(let x=s*.2;x<w;x+=s*.9){g.fillStyle='#4a463e';g.fillRect(x,h-s*.55,s*.35,s*.18)}g.fillStyle='rgba(0,0,0,.35)';g.fillRect(0,h-s*.6,w,s*.06);
 /* the tower door Sir Oswin came out of, and banners */
 g.fillStyle='#1a1714';g.beginPath();g.moveTo(w-s*1.6,s*1.1);g.lineTo(w-s*1.6,s*.45);g.quadraticCurveTo(w-s*1.1,-s*.05,w-s*.6,s*.45);g.lineTo(w-s*.6,s*1.1);g.fill();
 [[w*.3],[w*.62]].forEach(([x])=>{g.strokeStyle='#3a3632';g.lineWidth=3;g.beginPath();g.moveTo(x,s*.9);g.lineTo(x,-2);g.stroke();g.fillStyle='#8b1e14';g.beginPath();g.moveTo(x+2,s*.05);g.lineTo(x+s*.8,s*.18);g.lineTo(x+2,s*.4);g.fill()});
 /* braziers */[[w*.08,h*.5],[w*.5,h-s*.9]].forEach(([x,y])=>{const rg=g.createRadialGradient(x,y,0,x,y,s*1.2);rg.addColorStop(0,'rgba(255,170,90,.35)');rg.addColorStop(1,'rgba(255,170,90,0)');g.fillStyle=rg;g.fillRect(x-s*1.2,y-s*1.2,s*2.4,s*2.4);g.fillStyle='#2a2622';g.fillRect(x-s*.15,y-s*.1,s*.3,s*.25);g.fillStyle='#ffb347';g.beginPath();g.ellipse(x,y-s*.12,s*.12,s*.08,0,0,7);g.fill()})};
FOG.walls='rgba(220,210,190,.05)';LIT.walls=[[.08,.5,'#ffb347',2.4,1],[.5,.92,'#ffb347',2.2,1]];MOTE.walls=['#e8dcc0',.35,1];
GRADE.walls=['rgba(255,190,130,.12)','rgba(10,8,5,.22)'];SHAFT.walls=[[.7,'rgba(255,210,150,.06)']];FGC.walls='#0e0b08';OBSET.walls=['mantlet','mantlet','crate'];
kBoss=function(amb){S.flags.kpTut=1;fight(kFoes(),'walls','site',{q:'keep',ambush:amb,ob:['mantlet','mantlet','mantlet','crate','barrel'],kpBoss:1})};

/* the inn says plainly which wounds healed, and how many are left */
{const _r=A.rest;A.rest=()=>{const pre=S.party.map(c=>c.inj||0);_r();const L=S.party.map((c,i)=>pre[i]>(c.inj||0)?`${c.name}: one wound mended${c.inj?`, ${c.inj} still to heal`:', fully healed'}`:null).filter(Boolean);
 if(L.length){const i=S.log.findIndex(l=>/wounds begin to knit/.test(l));const t=L.join('. ')+'.'+(S.party.some(c=>c.inj)?' Each night at an inn mends one more, or the sisters at the Shrine mend them all at once.':'');if(i>=0)S.log[i]=S.log[i].replace(/ [^.]*wounds begin to knit\./,' '+t);render()}}}
