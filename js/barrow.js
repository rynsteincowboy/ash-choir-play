/* ---------- the bell sites as places you walk down (or up) through, and the barrow's fights inside a stone tomb ---------- */
/* a cut-away picture of the site: four chambers, the company walks to the next one as you go */
const DVLAY={
 barrow:{pos:[[92,118],[236,196],[384,262],[520,330]],bg:'#1a1712',rock:'#2e2820',room:'#3e3426',lit:'#ffb35a'},
 dmill:{pos:[[96,140],[236,210],[386,268],[520,334]],bg:'#0e1a1c',rock:'#1e2e30',room:'#2c4042',lit:'#9fe0d0'},
 tower:{pos:[[300,346],[300,262],[300,178],[300,94]],bg:'#232a36',rock:'#4a4a48',room:'#5e5a52',lit:'#ffd27a'}};
function dvArt(k,si){const L=DVLAY[k],r=rng(k.length*31+7);let o=`<rect width="600" height="380" fill="${L.bg}"/>`;
 if(k=='tower'){o+=`<rect width="600" height="380" fill="#2a3444"/>${[...Array(40)].map(()=>`<circle cx="${(r()*600).toFixed(0)}" cy="${(r()*200).toFixed(0)}" r="1.2" fill="#fff" opacity=".5"/>`).join('')}<path d="M0 380V330q150-30 300-10t300 0V380z" fill="#3e3d2a"/><rect x="220" y="40" width="160" height="340" fill="${L.rock}"/><path d="M210 44h180v-14h-20v8h-20v-8h-20v8h-20v-8h-20v8h-20v-8h-20v8h-20v-8h-20z" fill="${L.rock}"/>`}
 else{o+=`<rect width="600" height="70" fill="${k=='barrow'?'#2a3a4a':'#203a40'}"/>`+(k=='barrow'?`<path d="M0 70Q140 20 300 24T600 70V380H0z" fill="#3e4a30"/><path d="M0 76Q140 26 300 30T600 76V380H0z" fill="${L.rock}"/>`:`<path d="M0 70h600V380H0z" fill="${L.rock}"/><path d="M0 70h600v14H0z" fill="#3e6a70" opacity=".6"/>`);
  for(let i=0;i<60;i++)o+=`<ellipse cx="${(r()*600).toFixed(0)}" cy="${(80+r()*300).toFixed(0)}" rx="${(4+r()*12).toFixed(0)}" ry="${(2+r()*5).toFixed(0)}" fill="#000" opacity="${(.12+r()*.15).toFixed(2)}"/>`}
 /* passages between chambers */for(let i=0;i<3;i++){const [a,b]=[L.pos[i],L.pos[i+1]];o+=`<path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}" stroke="${i<si?L.room:'#0b0908'}" stroke-width="34" stroke-linecap="round"/>`}
 /* chambers: done ones dim, the one you are in lit, the rest dark */
 L.pos.forEach(([x,y],i)=>{const here=i==si,seen=i<si;o+=`<rect x="${x-62}" y="${y-56}" width="124" height="66" rx="${k=='tower'?4:22}" fill="${here||seen?L.room:'#0b0908'}" stroke="#000" stroke-opacity=".5" stroke-width="3"/>`;
  if(here)o+=`<circle cx="${x}" cy="${y-30}" r="70" fill="url(#iwtl)"/><path d="M${x+44} ${y-40}v-12" stroke="#4a3020" stroke-width="4"/><path d="M${x+44} ${y-52}q-5-8 0-15q5 7 0 15z" fill="${L.lit}"/>`;
  if(i==3)o+=`<g transform="translate(${x-8} ${y-50})" opacity="${here?1:.5}">${BELL(0,26,.9,0,'#7a5a32')}</g>`;
  if(!here&&!seen)o+=`<text x="${x}" y="${y-16}" font-size="26" text-anchor="middle" fill="#6b6250">?</text>`});
 if(k=='barrow')o+=`<path d="M${L.pos[0][0]-30} 70h60v-10h-60z" fill="#8a8676"/>`;
 return o}
const DVNAME=(k,i)=>{try{return DELVE[k][i]().t.replace(/^[^:]*:\s*/,'').replace(/<[^>]+>.*$/,'').replace(/^./,c=>c.toUpperCase())}catch(e){return ''}};
function dvScene(k){const d=DV(k),si=Math.min(3,Math.max(0,d.s-(S.event&&S.event.res&&(S.event.dvAdv||S.pendAdv)?1:0))),L=DVLAY[k],to={x:L.pos[si][0]-14,y:L.pos[si][1]};
 S.dvAt=S.dvAt||{};const was=S.dvAt[k];let from=to;if(was!=null&&was!=si&&L.pos[was])from={x:L.pos[was][0]-14,y:L.pos[was][1]};
 S.tposK=null;const h=iwScene('dv:'+k,[600,380],dvArt(k,si)+L.pos.map(([x,y],i)=>`<text x="${x}" y="${y+30}" font-size="15" font-weight="700" text-anchor="middle" fill="${i==si?'#ffd27a':i<si?'#cbbf9f':'#6b6250'}" pointer-events="none">${i<=si?DVNAME(k,i):''}</text>`).join(''),[],from,'A cut-away picture of the site. The company is in the lit chamber.');
 if(from!==to){S.dvAt[k]=si;setTimeout(()=>{if(document.getElementById('iwsvg'))twWalk(to)},120)}else S.dvAt[k]=si;return h}
{const _sc=scene;scene=function(id){const k=id&&id.startsWith('site_')&&id.slice(5);if(k&&DVLAY[k]&&!S.bells[k]&&S.view=='event'&&S.event&&S.event.id==id&&!(S.event.roll&&!S.event.roll.done))return dvScene(k);return _sc(id)}}

/* inside the barrow, fights happen in a stone tomb, not the graveyard outside */
TERR.tomb={top:'#3a3630',bot:'#2a2620',hi:'rgba(200,190,150,.10)',lo:'rgba(0,0,0,.35)'};
OBK.coffin={r:.4,n:'stone coffin'};
OBDRAW.coffin=function(g,x,y,s){obShadow(g,x,y,s*.55,s*.16);const w=s*.5,hh=s*.34;g.fillStyle='#6d6a62';g.fillRect(x-w,y-hh,w*2,hh);g.fillStyle='#8a867c';g.beginPath();g.moveTo(x-w-3,y-hh);g.lineTo(x-w+4,y-hh-s*.14);g.lineTo(x+w-4,y-hh-s*.14);g.lineTo(x+w+3,y-hh);g.fill();g.strokeStyle='rgba(30,26,20,.5)';g.lineWidth=1.5;g.beginPath();g.moveTo(x,y-hh-s*.12);g.lineTo(x,y-s*.05);g.moveTo(x-s*.1,y-hh*.6);g.lineTo(x+s*.1,y-hh*.6);g.stroke()};
PROPS.tomb=function(g,w,h,s,r){
 /* big floor slabs */for(let y=s*1.2;y<h;y+=s*.9){const off=(Math.round(y/(s*.9))%2)*s*.6;for(let x=-off;x<w;x+=s*1.2){const sh=(r()-.5)*.14;g.fillStyle=`rgba(${sh>0?'255,240,210':'0,0,0'},${Math.abs(sh)})`;g.fillRect(x+1,y+1,s*1.2-2,s*.9-2)}g.strokeStyle='rgba(10,8,6,.4)';g.lineWidth=1.5;g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke();for(let x=-off;x<w;x+=s*1.2){g.beginPath();g.moveTo(x,y);g.lineTo(x,y+s*.9);g.stroke()}}
 /* the back wall, with burial niches and skulls */g.fillStyle='#2a2620';g.fillRect(0,0,w,s*1.2);for(let x=s*.4;x<w-s*.4;x+=s*1.3){g.fillStyle='#120f0c';g.beginPath();g.moveTo(x,s*1.05);g.lineTo(x,s*.4);g.quadraticCurveTo(x+s*.4,s*.1,x+s*.8,s*.4);g.lineTo(x+s*.8,s*1.05);g.fill();g.fillStyle='#d8d2c0';g.beginPath();g.arc(x+s*.4,s*.85,s*.13,0,7);g.fill();g.fillStyle='#120f0c';g.fillRect(x+s*.32,s*.82,s*.05,s*.05);g.fillRect(x+s*.43,s*.82,s*.05,s*.05)}
 g.fillStyle='rgba(0,0,0,.4)';g.fillRect(0,s*1.2,w,s*.12);
 /* roots through the roof */g.strokeStyle='rgba(60,45,30,.7)';g.lineWidth=2;for(let i=0;i<7;i++){const x=r()*w;g.beginPath();g.moveTo(x,0);g.quadraticCurveTo(x+(r()-.5)*s,s*.4,x+(r()-.5)*s*.6,s*.9);g.stroke()}
 /* bones in the corners */g.fillStyle='rgba(216,210,192,.55)';for(let i=0;i<26;i++){const x=(r()<.5?r()*s*2:w-r()*s*2),y=h-r()*s*2;g.fillRect(x,y,s*.18,2)}};
FOG.tomb='rgba(170,220,200,.07)';LIT.tomb=[[.04,.5,'#ffb35a',2.6,1],[.96,.5,'#ffb35a',2.6,1],[.5,.06,'#9fe0d0',3]];MOTE.tomb=['#9fe0d0',.2,-1];
GRADE.tomb=['rgba(150,230,210,.08)','rgba(0,8,10,.32)'];SHAFT.tomb=[];FGC.tomb='#0a0908';OBSET.tomb=['coffin','pillar','coffin','pillar'];
if(HAZ.barrow)HAZ.tomb=HAZ.barrow;
{const _f=fight;fight=function(foes,terr,then,o={}){if(terr=='barrow'&&S.loc=='barrow')terr='tomb';return _f(foes,terr,then,o)}}
