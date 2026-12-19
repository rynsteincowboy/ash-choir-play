/* ---------- Act 2: The Founder's Mark (the Cinder Fells) ---------- */
const ENDS={},QWIN={},HAZ={},TART={};
const clues=()=>Object.keys(S.clue||{}).filter(k=>S.clue[k]).length;
const fac=k=>(S.fac||{})[k]||0;
function facAdd(k,n){S.fac=S.fac||{};S.fac[k]=Math.max(-3,Math.min(5,(S.fac[k]||0)+n))}
const FACN={chapter:'the Chapter of Varnholt',guild:'the Emberforge Guild',iron:'the Ironhall brotherhood'};
const CLUEN={agent:'the founder\u2019s agent',ledger:'the guild ledgers',mark:'the meaning of the mark',convoy:'the bell convoy',tunnel:'the old tunnel'};
function gotClue(k,txt){if(S.clue[k])return '';S.clue[k]=1;const n=clues();log(`Clue found: ${CLUEN[k]} (${n} of 5).`);SND.fx('ok');keepProgress();
 return ` Clue ${n} of 5: ${CLUEN[k]}.${txt?' '+txt:''}${n==3?' Three threads now lead to the same place: the old foundry above Emberforge. It is marked on your map.':''}`}
/* faction quests: 0 not offered, 1 taken, 2 done, -1 refused or failed */
const FQ={
 iron:{n:'The drowned shaft',f:'iron',s:{1:'Clear the ash-wraiths from the flooded shaft at Coldwater for Captain Maud Ferrow.'}},
 guild:{n:'The Ironhall strike',f:'guild',s:{1:'Guildmaster Vane wants the strike at Ironhall broken. Go to Ironhall.'}},
 chap:{n:'The founder\u2019s psalter',f:'chapter',s:{1:'Canon Ivo wants the founder\u2019s psalter from the guild chapel in Emberforge.'}}};
const fq=k=>(S.flags['a2_q_'+k]||0),setFq=(k,v)=>{S.flags['a2_q_'+k]=v};
function actStatus(){if(S.act>=3&&typeof act3Status=='function')return act3Status();return `clues <b>${clues()}</b> of 5`}
function actQuest(){if(S.act>=3&&typeof act3Quest=='function')return act3Quest();
 const n=clues(),st=S.flags.a2_fstage||0;
 let main=S.region!='fells'&&!S.flags.a2_crossed?'cross the Greymoot Pass, east of Greywater, into the Cinder Fells.':n<3?`find who cast the Choir\u2019s bells. Any three of five clues will show the way (${n} found${n?': '+Object.keys(S.clue).filter(k=>S.clue[k]).map(k=>CLUEN[k]).join(', '):''}).`:st>=3?'done.':`storm the foundry above Emberforge (${['the gate','the casting floor','the Founder\u2019s gallery'][st]} next).`;
 const fl=Object.entries(FQ).filter(([k])=>fq(k)==1).map(([k,q])=>`<p><b>${q.n}</b>: ${q.s[1]}</p>`).join('');
 const sd=Object.keys(FACN).filter(k=>S.flags['a2_met_'+k]||fac(k)).map(k=>`${FACN[k].replace('the ','')} <b>${facName(fac(k))}</b>`).join(', ');
 return `<p><b>The Founder\u2019s Mark</b>: ${main}</p>${fl}${sd?`<p class="mute">Standing: ${sd}.</p>`:''}`}
const facName=n=>n<=-2?'hostile':n<0?'cold':n<2?'neutral':n<4?'friendly':'allied';

/* ---------- the new region ---------- */
const MTN=k=>()=>`<path d="M-26 12L-8 -22L0 -12L10 -30L28 12z" fill="#8a8676"/><path d="M10 -30L28 12H12L4 -8z" fill="#5a574e"/><path d="M-8 -22L-2 -14L-12 -12zM10 -30L15 -20L4 -18z" fill="#efe6d3"/>`;
Object.assign(PL,{
 pass:{n:'Greymoot Pass',x:948,y:318,t:'site',show:()=>S.act>=2,ic:MTN(),d:'A drovers\u2019 road climbing into the snow east of Greywater. Over it lie the Cinder Fells, where the bells were cast.'},
 gfoot:{rg:'fells',n:'Greymoot Foot',x:92,y:330,t:'site',ic:MTN(),d:'Where the pass road comes down out of the snow: a stone waystation, a fire, and a toll-keeper who asks no questions.'},
 hospice:{rg:'fells',n:'St Wenna\u2019s Hospice',x:262,y:150,t:'site',ic:()=>`<path d="M-22 12v-22h44v22z" fill="#cbbf9f"/><path d="M-26 -10L0 -26L26 -10z" fill="#6b4a2b"/><path d="M-4 -26v-14h8v14z" fill="#cbbf9f"/><path d="M0 -46v10M-4 -42h8" stroke="#d6b36f" stroke-width="2.5"/><rect x="-4" y="0" width="8" height="12" fill="#2a2119"/><circle cx="-12" cy="-2" r="2.5" fill="#f0b45a"/><circle cx="12" cy="-2" r="2.5" fill="#f0b45a"/>`,d:'A monastery high on the pass, where the sisters of St Wenna keep travellers alive through the winter. A canon of Varnholt lodges there.'},
 cold:{rg:'fells',n:'Coldwater',x:300,y:478,t:'town',d:'A mining village on the black harvest\u2019s front line. Half its shafts are flooded and the other half are owed to someone in a good coat.',m:{w:['dagger','spear','axe','bow'],a:['leather','gambeson'],i:{silver:5,ash:3,ore:7}},b:{n:'Wraiths in the spoil heaps',f:['wraith','wraith','wraith'],g:35},spots:()=>[['a2_inn','The Lamp & Pick']]},
 iron:{rg:'fells',n:'Ironhall',x:548,y:368,t:'town',d:'The miners\u2019 hall-town, built into the hillside under great iron doors. The brotherhood here answers to no guild and no bishop.',m:{w:['mace','axe','spear','xbow'],a:['leather','gambeson','brig','mail'],i:{salt:4,ore:5,cap:4}},b:{n:'Choir knights on the ore road',f:['knight','cult','cultbow'],g:45},spots:()=>[['a2_ironhall','The brotherhood hall']]},
 works:{rg:'fells',n:'The Old Workings',x:440,y:598,t:'site',ic:()=>`<path d="M-24 12L-12 -14H12L24 12z" fill="#5a574e"/><path d="M-9 12v-14q9-10 18 0v14z" fill="#0a0c0d"/><path d="M-12 -14l-6-12M12 -14l6-12M-18 -26h36" stroke="#4e3520" stroke-width="3"/><circle cx="0" cy="-26" r="5" fill="none" stroke="#4e3520" stroke-width="2"/>`,d:'Abandoned mines older than Ironhall, galleries running for miles under the fells. Lately smoke has been seen at the air-shafts.'},
 slag:{rg:'fells',n:'The Slag Road',x:700,y:520,t:'site',ic:()=>`<path d="M-24 10q24-10 48 0" stroke="#6a5a4a" stroke-width="6" fill="none"/><path d="M-12 2h20v-12h-20z" fill="#cbbf9f"/><path d="M-12 -10q10-10 20 0" fill="#d8cfb8"/><circle cx="-8" cy="4" r="4" fill="#2a2119"/><circle cx="6" cy="4" r="4" fill="#2a2119"/>`,d:'A cart road paved with furnace slag, winding from the mines to Emberforge. Covered wagons pass by night, heavy enough to rut the stone.'},
 ember:{rg:'fells',n:'Emberforge',x:775,y:250,t:'town',d:'A foundry town of chimneys and guildhalls, where the snow falls grey and the river runs warm. The Guild casts bells, guns and cauldrons for half the world.',m:{w:['dagger','sword','spear','mace','axe','longsword','bow','xbow','warbow'],a:['leather','gambeson','brig','mail','plate'],i:{silver:4,salt:4,resin:3,cap:5,ash:4,ore:6}},b:{n:'Ash-wraiths in the cinder yards',f:['wraith','wraith','hand'],g:45},spots:()=>[['a2_hall','The guildhall']]},
 foundry:{rg:'fells',n:'The Old Foundry',x:915,y:118,t:'site',show:()=>clues()>=3,ic:()=>`<path d="M-24 12v-24h48v24z" fill="#5a4a3a"/><path d="M-16 -12v-22h10v22zM6 -12v-30h10v30z" fill="#4a3a2a"/><circle cx="-11" cy="-40" r="7" fill="#e2452f" opacity="${(S.flags.a2_fstage||0)>=3?.2:.7}"/><circle cx="11" cy="-48" r="8" fill="#ffb347" opacity="${(S.flags.a2_fstage||0)>=3?.2:.6}"/><rect x="-6" y="0" width="12" height="12" fill="#ffb347"/>`,d:'A black foundry on a crag above Emberforge, older than the Guild. Its furnaces burn day and night, though no Guild master will admit to working there.'}});
ING.ore='Fell ore';
RD.push(['abbey','pass',2],['keep','pass',2],['gfoot','hospice',1],['gfoot','cold',2],['hospice','iron',2],['hospice','ember',3],['cold','iron',2],['cold','works',1],['works','iron',2],['works','slag',2],['iron','slag',1],['iron','ember',2],['slag','ember',2],['ember','foundry',1]);
REC.push({id:'cinder',n:'Cinder salve',a:'ore',b:'silver',e:'Restores 6 health to every companion. Brewed from Fell ore.'});

Object.assign(FOE,{
 knight:{n:'Choir knight',hp:34,d:[4,8],r:1,cd:1.5,sk:7,a:3,spd:1.5,k:'man',col:'#4a4a52',wk:'longsword',hg:'helm',ar:'plate'},
 wraith:{n:'Ash-wraith',hp:12,d:[3,6],r:1,cd:.9,sk:6,a:0,spd:3,k:'bones',und:1,cloak:1,fire2:1},
 hand:{n:'Foundry hand',hp:20,d:[3,7],r:1,cd:1.6,sk:5,a:1,spd:1.8,k:'man',col:'#5a3a22',wk:'mace',ar:'leather'},
 warden:{n:'Guild warden',hp:18,d:[3,6],r:1.5,cd:1.3,sk:5,a:2,spd:1.8,k:'man',col:'#7a5a2a',wk:'spear',hg:'helm',ar:'gambeson'},
 miner:{n:'Striking miner',hp:14,d:[2,6],r:1,cd:1.4,sk:4,a:1,spd:1.9,k:'man',col:'#4a4a3a',wk:'axe',ar:'leather'},
 clapper:{n:'The Clapper',hp:180,d:[5,10],r:1.3,cd:2,sk:7,a:3,spd:1.1,k:'golem',sc:1.55,boss:1,toll:6,reach:3.2,tollT:7},
 founder:{n:'The Founder',hp:85,d:[4,9],r:1,cd:1.4,sk:7,a:3,spd:1.7,k:'man',col:'#3a2a1c',wk:'mace',hg:'hat',ar:'brig',sc:1.25,boss:1,flee:.4,
  wave:(u,U)=>{ft(u,'to me, hands!','#ff8a7a');log('The Founder bellows, and foundry hands come running up the gallery stair.');['hand','hand'].forEach((f,j)=>{const F=FOE[f],hp=Math.round(F.hp*(S.combat.fs||1));U.push({id:'w'+j,side:'e',f,n:F.n,x:13.4,y:2.5+j*4,hp,max:hp,d:F.d,r:F.r,cd:F.cd,t:1.5,sk:F.sk+2,db:0,a:F.a,spd:F.spd,k:F.k,col:F.col,wk:F.wk,ar:F.ar,hg:'bhood',beard:1,hc:'#2a1c12',sc:1,fx:{},face:-1})})}}});

/* the bronze bell-golem */
function golem(g,u,sw,p,P,ts){
 const br=P('#a8743a'),dk=P('#6e4a22'),hi=P('#e0b070'),atk=u.at>0?Math.sin(p*Math.PI):0;
 g.fillStyle=dk;[-.09,.09].forEach((x,i)=>{g.fillRect(x-.05+(i?-1:1)*sw*.03,.12,.1,.2)});
 g.fillStyle=P('#3a2a1c');[-.09,.09].forEach(x=>g.fillRect(x-.06,.29,.12,.04));
 g.fillStyle=br;g.beginPath();g.moveTo(-.24,.16);g.quadraticCurveTo(-.22,-.05,-.17,-.28);g.quadraticCurveTo(0,-.52,.17,-.28);g.quadraticCurveTo(.22,-.05,.24,.16);g.closePath();g.fill();
 g.fillStyle=dk;g.beginPath();g.moveTo(.05,-.43);g.quadraticCurveTo(.17,-.36,.19,-.2);g.quadraticCurveTo(.22,0,.24,.16);g.lineTo(.12,.16);g.quadraticCurveTo(.12,-.15,.05,-.43);g.fill();
 g.fillStyle=hi;g.beginPath();g.ellipse(-.1,-.25,.03,.09,.3,0,7);g.fill();
 g.fillStyle=dk;g.fillRect(-.26,.13,.52,.05);g.fillRect(-.05,-.55,.1,.07);
 g.strokeStyle=P('#3a2410');g.lineWidth=.012;g.beginPath();g.moveTo(-.2,-.06);g.lineTo(.2,-.06);g.moveTo(-.22,.06);g.lineTo(.22,.06);g.stroke();
 const glow=.6+.4*Math.sin(ts/300);g.fillStyle=`rgba(255,170,70,${glow})`;g.beginPath();g.arc(-.06,-.2,.025,0,7);g.arc(.05,-.2,.025,0,7);g.fill();
 g.save();g.translate(.2,-.12);g.rotate(-.9+atk*1.6);g.fillStyle=dk;g.fillRect(-.03,0,.06,.28);g.fillStyle=P('#4a4a4a');g.fillRect(-.07,.24,.14,.1);g.restore();
 g.save();g.translate(-.2,-.12);g.rotate(.5-sw*.2);g.fillStyle=dk;g.fillRect(-.03,0,.06,.24);g.restore()}

/* ---------- battlefields: mine tunnel, foundry floor, snowy pass ---------- */
Object.assign(TERR,{
 mine:{top:'#2e2a26',bot:'#1e1b18',hi:'rgba(170,140,100,.14)',lo:'rgba(0,0,0,.35)'},
 foundry:{top:'#3a2e26',bot:'#261e19',hi:'rgba(255,150,80,.12)',lo:'rgba(0,0,0,.35)'},
 snow:{top:'#c9d2d6',bot:'#a9b4ba',hi:'rgba(255,255,255,.35)',lo:'rgba(80,100,120,.18)'}});
const CHAN=[[4.6,5.4],[8.6,9.4]],BRIDGE=[[1.6,2.6],[6.1,7.1]];
const inChan=u=>CHAN.some(([a,b])=>u.x>a&&u.x<b)&&!BRIDGE.some(([a,b])=>u.y>a&&u.y<b);
Object.assign(PROPS,{
 mine(g,w,h,s,r){
  for(let i=0;i<7;i++){const x=s*(1+i*2);g.fillStyle='#3a2a1c';g.fillRect(x-s*.12,0,s*.24,s*.9);g.fillStyle='#4e3520';g.fillRect(x-s*.12,0,s*.06,s*.9)}
  g.fillStyle='#4e3520';g.fillRect(0,s*.08,w,s*.16);g.fillStyle='rgba(0,0,0,.4)';g.fillRect(0,s*.24,w,s*.1);
  g.strokeStyle='#5a4a3a';g.lineWidth=3;[h*.55,h*.55+s*.5].forEach(y=>{g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke()});g.strokeStyle='#3a2a1c';g.lineWidth=4;for(let x=0;x<w;x+=s*.45){g.beginPath();g.moveTo(x,h*.55-4);g.lineTo(x,h*.55+s*.5+4);g.stroke()}
  [[w*.12,h*.52],[w*.83,h*.52]].forEach(([x,y])=>{g.fillStyle='#4a3a2a';g.fillRect(x-s*.4,y-s*.45,s*.8,s*.4);g.fillStyle='#2a2119';g.fillRect(x-s*.36,y-s*.5,s*.72,s*.1);g.fillStyle='#6a6a6a';for(let i=0;i<5;i++){g.beginPath();g.arc(x-s*.25+i*s*.12,y-s*.5,s*.07,0,7);g.fill()}g.fillStyle='#1a1512';[-1,1].forEach(d=>{g.beginPath();g.arc(x+d*s*.25,y,s*.1,0,7);g.fill()})});
  for(let i=0;i<20;i++)rock(g,r()*w,s+r()*(h-s*1.4),s*(.06+r()*.14));
  [[2,.55],[7,.55],[12,.55]].forEach(([a,b])=>{const x=a*s,y=b*s,rg=g.createRadialGradient(x,y,0,x,y,s*1.6);rg.addColorStop(0,'rgba(255,190,110,.35)');rg.addColorStop(1,'rgba(255,190,110,0)');g.fillStyle=rg;g.fillRect(x-1.6*s,y-1.6*s,3.2*s,3.2*s);g.fillStyle='#f0b45a';g.fillRect(x-3,y-s*.1,6,s*.14)})},
 foundry(g,w,h,s,r){
  const cool=S.combat&&S.combat.cool;
  for(const [a,b] of CHAN){const x0=a*s,x1=b*s;const gr=g.createLinearGradient(x0,0,x1,0);gr.addColorStop(0,cool?'#3a3632':'#7a2a10');gr.addColorStop(.5,cool?'#55504a':'#ffb347');gr.addColorStop(1,cool?'#3a3632':'#7a2a10');g.fillStyle=gr;g.fillRect(x0,0,x1-x0,h);
   g.fillStyle='#4a4741';for(const [c,d] of BRIDGE){g.fillRect(x0-s*.15,c*s,x1-x0+s*.3,(d-c)*s);g.strokeStyle='#2a2722';g.lineWidth=2;g.strokeRect(x0-s*.15,c*s,x1-x0+s*.3,(d-c)*s);for(let y=c*s+s*.2;y<d*s;y+=s*.25){g.beginPath();g.moveTo(x0-s*.15,y);g.lineTo(x1+s*.15,y);g.stroke()}}
   if(!cool){g.fillStyle='rgba(255,230,150,.5)';for(let i=0;i<14;i++){g.beginPath();g.arc(x0+r()*(x1-x0),r()*h,1.5+r()*2,0,7);g.fill()}}}
  g.fillStyle='#2a2420';g.fillRect(0,0,w,s*.7);for(let i=0;i<4;i++){const x=w*(.15+i*.23);g.fillStyle='#4a3a2a';g.beginPath();g.moveTo(x-s*.5,s*.7);g.lineTo(x-s*.35,s*.1);g.lineTo(x+s*.35,s*.1);g.lineTo(x+s*.5,s*.7);g.fill();g.fillStyle=cool?'#5a4a3a':'#ff9a40';g.beginPath();g.arc(x,s*.45,s*.16,Math.PI,0);g.fill()}
  [[w*.06,h*.8],[w*.94,h*.75],[w*.94,h*.2]].forEach(([x,y])=>{g.fillStyle='#3a3632';g.beginPath();g.ellipse(x,y,s*.35,s*.2,0,0,7);g.fill();g.fillStyle='#6a5a4a';g.beginPath();g.ellipse(x,y-s*.06,s*.3,s*.14,0,0,7);g.fill()});
  for(let i=0;i<14;i++)rock(g,r()*w,s+r()*(h-s*1.3),s*(.05+r()*.1))},
 snow(g,w,h,s,r){
  for(let i=0;i<9;i++){const x=r()*w,y=r()*h;g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.ellipse(x,y,s*(.6+r()),s*(.2+r()*.2),0,0,7);g.fill()}
  for(let i=0;i<16;i++){const x=r()*w,y=s+r()*(h-s*1.5);rock(g,x,y,s*(.08+r()*.16));g.fillStyle='rgba(255,255,255,.85)';g.beginPath();g.ellipse(x,y-s*.08,s*.1,s*.04,0,0,7);g.fill()}
  const tree=(x,y,k)=>{g.fillStyle='#1f3420';g.beginPath();g.moveTo(x,y-s*1.2*k);g.lineTo(x+s*.45*k,y);g.lineTo(x-s*.45*k,y);g.fill();g.fillStyle='rgba(255,255,255,.8)';g.beginPath();g.moveTo(x,y-s*1.2*k);g.lineTo(x+s*.18*k,y-s*.7*k);g.lineTo(x-s*.18*k,y-s*.7*k);g.fill()};
  for(let i=0;i<8;i++)tree(s*(.4+r()*1.2),s*(1+i*1),.8+r()*.4);for(let i=0;i<8;i++)tree(w-s*(.4+r()*1.2),s*(1+i*1),.8+r()*.4);
  g.strokeStyle='rgba(120,100,80,.35)';g.lineWidth=s*.5;g.beginPath();g.moveTo(0,h*.5);g.bezierCurveTo(w*.3,h*.4,w*.6,h*.62,w,h*.48);g.stroke()}});
Object.assign(FOG,{mine:'rgba(160,140,120,.06)',foundry:'rgba(255,170,100,.06)',snow:'rgba(235,240,245,.12)'});
Object.assign(LIT,{mine:[[.14,.06,'#ffb347',3,1],[.5,.06,'#ffb347',3,1],[.86,.06,'#ffb347',3,1]],foundry:[[.36,.5,'#ff8a3a',4],[.66,.5,'#ff8a3a',4],[.5,.04,'#ff9a40',4,1]],snow:[]});
Object.assign(MOTE,{mine:['#cfc8b4',.25,1],foundry:['#ffc46a',.55,-1],snow:['#ffffff',.75,1]});
HAZ.foundry=(C,dt)=>{if(C.cool||C.over||C.paused)return;C.hzt=(C.hzt||0)+dt;if(C.hzt<1)return;C.hzt=0;C.u.forEach(u=>{if(!u.dead&&!u.fled&&inChan(u)){dmg(u,3,'#ffb347');ft(u,'burns','#ffb347')}})};

/* ---------- the map of the Cinder Fells ---------- */
function fellsMap(roads,places){
 const r=rng(91);let peaks='',trees='',ash='';
 for(let i=0;i<34;i++){const x=r()*1000,y=r()*680,h=40+r()*60;if(Math.hypot(x-430,y-380)<150&&r()<.7)continue;peaks+=`<path d="M${(x-h*.8).toFixed(0)} ${(y+h*.5).toFixed(0)}L${x.toFixed(0)} ${(y-h*.5).toFixed(0)}L${(x+h*.8).toFixed(0)} ${(y+h*.5).toFixed(0)}z" fill="#3e3f38"/><path d="M${x.toFixed(0)} ${(y-h*.5).toFixed(0)}L${(x-h*.8).toFixed(0)} ${(y+h*.5).toFixed(0)}H${(x-h*.1).toFixed(0)}z" fill="#55554a"/><path d="M${x.toFixed(0)} ${(y-h*.5).toFixed(0)}L${(x-h*.2).toFixed(0)} ${(y-h*.25).toFixed(0)}L${x.toFixed(0)} ${(y-h*.3).toFixed(0)}L${(x+h*.18).toFixed(0)} ${(y-h*.22).toFixed(0)}z" fill="#e9e3d2"/>`}
 [[180,560],[640,640],[860,420],[360,250]].forEach(([cx,cy])=>{for(let i=0;i<18;i++){const a=r()*6.28,d=r()*55,x=cx+Math.cos(a)*d*1.4,y=cy+Math.sin(a)*d*.8;trees+=`<path d="M${x.toFixed(0)} ${(y-11).toFixed(0)}l7 15h-14z" fill="#1c2e22"/><path d="M${x.toFixed(0)} ${(y-11).toFixed(0)}l-3 6h6z" fill="#e9e3d2"/>`}});
 const bl=Math.min(6,Math.max(0,S.flags.a2_blight||0));for(let i=0;i<16+bl*6;i++){const x=600+r()*400,y=r()*680;ash+=`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(8+r()*20).toFixed(0)}" fill="#2a2420" opacity="${(.15+r()*.2).toFixed(2)}"/>`}
 return `<svg id="map" viewBox="0 0 1000 680" role="img" aria-label="Map of the Cinder Fells">${FXD}<g filter="url(#wash)"><defs><linearGradient id="fland" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4a4c44"/><stop offset=".6" stop-color="#3a3a33"/><stop offset="1" stop-color="#2e2a26"/></linearGradient></defs>
 <rect width="1000" height="680" fill="url(#fland)"/>
 <path d="M0 0H1000V40Q700 70 500 30T0 60Z" fill="#d8d6cc" opacity=".55"/><path d="M0 680V560Q90 540 120 680Z" fill="#d8d6cc" opacity=".3"/>
 ${ash}${peaks}
 <path d="M1000 160C900 200 840 260 800 300S700 420 640 470S520 560 470 680" fill="none" stroke="#a8542a" stroke-width="6" opacity=".55"/><path d="M1000 160C900 200 840 260 800 300S700 420 640 470S520 560 470 680" fill="none" stroke="#ffb347" stroke-width="1.5" opacity=".35"/>
 <path d="M0 330Q60 320 92 330" stroke="#cbbf9f" stroke-width="3" stroke-dasharray="4 6" fill="none"/><text x="14" y="378" font-size="15" fill="#d6cdb6">\u2190 to the Marches</text>
 ${trees}${roads}${places}
 <g transform="translate(830 648) scale(.82)" pointer-events="none"><path d="M-150 -22H150L136 0L150 22H-150L-136 0Z" fill="#2a2722" stroke="#cbbf9f" stroke-width="2"/><path d="M-150 -22l-22 8l14 14l-14 14l22 8M150 -22l22 8l-14 14l14 14l-22 8" fill="#1e1c18" stroke="#cbbf9f" stroke-width="2"/><text y="8" text-anchor="middle" font-size="26" fill="#efe6d3">The Cinder Fells</text></g>
 </g><rect pointer-events="none" width="1000" height="680" filter="url(#grain)" opacity=".18" style="mix-blend-mode:overlay"/><rect pointer-events="none" width="1000" height="680" fill="url(#vig)" opacity=".8"/></svg>`}

/* ---------- town art for the three Fells towns ---------- */
const snowroof=(s)=>s.replace(/fill="#2a1f1a"/g,'fill="#d8d6cc"').replace(/fill="#3a2420"/g,'fill="#c8c6bc"');
TART.cold=({row,win,smoke,r,G})=>{let mid=`<path d="M0 190Q200 120 420 170T1000 150V${G}H0z" fill="#5a6064" opacity=".8"/><path d="M0 150l90-70l70 50l80-60l90 70V200H0z" fill="#8a8e90" opacity=".5"/>`+snowroof(row(-10,380,45,75))+`<g transform="translate(560 0)"><path d="M-40 ${G}L0 90L40 ${G}" stroke="#2a1f1a" stroke-width="8" fill="none"/><path d="M-26 170h52" stroke="#2a1f1a" stroke-width="6"/><circle cx="0" cy="96" r="22" fill="none" stroke="#3a2a1c" stroke-width="5"/>${[0,1,2,3].map(i=>`<path d="M0 96L${Math.cos(i*.785*2)*22} ${96+Math.sin(i*.785*2)*22}" stroke="#3a2a1c" stroke-width="3"/>`).join('')}</g>`+snowroof(row(640,1010,45,75));
 let fg=`<path d="M0 ${G}H1000V300H0z" fill="#cfd4d6"/>`+Array.from({length:30},()=>`<ellipse cx="${r()*1000}" cy="${G+10+r()*40}" rx="${20+r()*40}" ry="4" fill="#fff" opacity=".5"/>`).join('')+`<path d="M700 ${G+4}l30-40h60l20 40z" fill="#3a3632"/>`;return [mid,fg,'url(#tsk)']};
TART.iron=({row,win,r,G})=>{let mid=`<path d="M0 ${G}V120Q250 40 500 70T1000 90V${G}z" fill="#3a3c38"/><path d="M0 120Q250 40 500 70T1000 90" stroke="#5a5c56" stroke-width="4" fill="none"/>`+`<path d="M380 ${G}V140q120-70 240 0V${G}z" fill="#1a1c1a"/><path d="M400 ${G}V150q100-56 200 0V${G}z" fill="#2a2420"/>${[0,1,2,3,4,5].map(i=>`<path d="M${410+i*36} 160V${G}" stroke="#4a4741" stroke-width="5"/>`).join('')}<circle cx="500" cy="200" r="14" fill="#6a6a6a"/>`+win(470,120,12,14)+win(518,120,12,14)+row(-10,340,50,90)+row(660,1010,50,90)+`<path d="M200 ${G}l20-60M260 ${G}l-20-60M206 ${G-40}h48" stroke="#2a1f1a" stroke-width="5"/>`;
 let fg=`<path d="M0 ${G}H1000V300H0z" fill="#3a3632"/>`+Array.from({length:40},()=>`<circle cx="${r()*1000}" cy="${G+8+r()*40}" r="${2+r()*3}" fill="#5a574e"/>`).join('');return [mid,fg]};
TART.ember=({row,win,smoke,r,G})=>{let mid=row(-10,1010,60,110);
 [[150,170],[330,210],[620,190],[860,160]].forEach(([x,h])=>{mid+=`<path d="M${x-14} ${G}V${G-h}h28V${G}z" fill="#1a1412"/><circle cx="${x}" cy="${G-h-6}" r="22" fill="#ff9a40" opacity=".35"/><path d="M${x} ${G-h}q-18-30 6-60q22-30 0-60" stroke="#4a3a34" stroke-width="16" fill="none" opacity=".45" stroke-linecap="round"/>`});
 mid+=`<path d="M440 ${G}V150h140V${G}z" fill="#2a1f1a"/><path d="M430 152L510 100L590 152z" fill="#3a2420"/><path d="M490 ${G}v-50q20-24 40 0v50z" fill="#ff9a40" opacity=".8"/>`+win(456,170)+win(552,170);
 let fg=`<path d="M0 ${G+2}Q500 ${G-6} 1000 ${G+4}V300H0z" fill="#5a3a2a"/><path d="M0 ${G+20}Q500 ${G+10} 1000 ${G+24}" stroke="#ffb347" stroke-width="3" opacity=".5" fill="none"/>`+Array.from({length:30},()=>`<circle cx="${r()*1000}" cy="${r()*200}" r="${1+r()*2}" fill="#cfc8b4" opacity=".5"/>`).join('');
 return [mid,fg,'url(#ember)']};
/* the Emberforge sky glows */
{const _ta=townArt;townArt=function(){let o=_ta();if(S.loc=='ember')o=o.replace('<rect width="1000" height="300" fill="url(#ember)"/>','<defs><linearGradient id="ember" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a1416"/><stop offset=".6" stop-color="#4a2a22"/><stop offset="1" stop-color="#c8643a"/></linearGradient></defs><rect width="1000" height="300" fill="url(#ember)"/>');return o}}

/* ---------- scenes ---------- */
const mtns=(y,c,seed,snow=1,h=120)=>{const r=rng(seed);let s='';for(let i=0;i<7;i++){const x=r()*700-50,hh=h*(.6+r()*.6);s+=`<path d="M${x-hh} ${y}L${x} ${y-hh}L${x+hh*.9} ${y}z" fill="${c}"/><path d="M${x} ${y-hh}L${x+hh*.9} ${y}H${x+hh*.2}z" fill="#000" opacity=".18"/>`+(snow?`<path d="M${x} ${y-hh}L${x-hh*.3} ${y-hh*.68}L${x-hh*.08} ${y-hh*.74}L${x+hh*.1} ${y-hh*.64}L${x+hh*.28} ${y-hh*.7}z" fill="#eef0ea"/>`:'')}return s};
const flakes=seed=>{const r=rng(seed);let s='';for(let i=0;i<70;i++)s+=`<circle cx="${(r()*600).toFixed(0)}" cy="${(r()*380).toFixed(0)}" r="${(.8+r()*1.8).toFixed(1)}" fill="#fff" opacity="${(.4+r()*.5).toFixed(2)}"/>`;return s};
const hall=(id,c1,c2)=>`<defs><linearGradient id="h${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient><radialGradient id="hg${id}"><stop offset="0" stop-color="#ffc46a" stop-opacity=".7"/><stop offset="1" stop-color="#ffc46a" stop-opacity="0"/></radialGradient></defs><rect width="600" height="380" fill="url(#h${id})"/><g fill="#2a2622">${[40,170,400,530].map(x=>`<rect x="${x}" y="30" width="34" height="350"/>`).join('')}</g><path d="M0 380V318h600v62z" fill="#3a3530"/><path d="M0 318h600" stroke="#5a554e" stroke-width="3"/>`;
const tunnel=id=>`<defs><radialGradient id="t${id}" cx=".5" cy=".55" r=".6"><stop offset="0" stop-color="#3a3028"/><stop offset="1" stop-color="#0a0807"/></radialGradient><radialGradient id="tl${id}"><stop offset="0" stop-color="#ffb347" stop-opacity=".7"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient></defs><rect width="600" height="380" fill="url(#t${id})"/><path d="M120 380L230 150H370L480 380z" fill="#1a1512"/><path d="M200 380L270 170H330L400 380" stroke="#5a4a3a" stroke-width="4" fill="none"/>${[0,1,2,3].map(i=>{const k=1-i*.22,x0=300-170*k,x1=300+170*k,y0=380-210*(1-k)-260*k,y1=380-120*(1-k);return `<path d="M${x0} ${380-60*(1-k)*3}V${120+120*(1-k)}H${x1}V${380-60*(1-k)*3}" stroke="#4e3520" stroke-width="${14*k}" fill="none"/>`}).join('')}<circle cx="160" cy="140" r="60" fill="url(#tl${id})"/><rect x="154" y="130" width="12" height="16" fill="#ffcf7a"/><circle cx="450" cy="160" r="50" fill="url(#tl${id})"/><rect x="445" y="150" width="10" height="14" fill="#ffcf7a"/>`;
const forge=id=>`<defs><linearGradient id="f${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a1210"/><stop offset="1" stop-color="#3a2418"/></linearGradient><radialGradient id="fg${id}"><stop offset="0" stop-color="#ffb347" stop-opacity=".9"/><stop offset="1" stop-color="#ff6a2a" stop-opacity="0"/></radialGradient></defs><rect width="600" height="380" fill="url(#f${id})"/><circle cx="300" cy="250" r="220" fill="url(#fg${id})" opacity=".5"/><path d="M0 380V300h600v80z" fill="#2a1e18"/><path d="M180 300q120-30 240 0" stroke="#ffb347" stroke-width="10" fill="none" opacity=".9"/><path d="M180 300q120-30 240 0" stroke="#fff2c9" stroke-width="3" fill="none"/>`;
Object.assign(SCENE,{
 a2_mark:()=>sky('ash','m2')+hills(240,'#3a2e2a',20)+`<path d="M0 380V280h600v100z" fill="#2a2420"/><circle cx="300" cy="230" r="120" fill="url(#gm2)" opacity=".6"/><g transform="rotate(-12 260 300)">${BELL(260,310,2.6,1,'#8a6a3a')}</g><g transform="rotate(18 360 310)">${BELL(360,316,2.2,1,'#7a5a32')}</g><g transform="translate(300 250)"><circle r="28" fill="#1a1512" opacity=".6"/><path d="M-14 -4h28M0 -4v-14M-6 -18h12" stroke="#d6b36f" stroke-width="3"/><path d="M-12 8q12 -10 24 0q-12 6 -24 0z" stroke="#d6b36f" stroke-width="2.5" fill="none"/><path d="M-12 8q12 4 24 0" stroke="#d6b36f" stroke-width="2.5"/></g>`+fig(150,350,1.3,'#4a4a3a',{head:'#c9a27a'})+fig(460,352,1.3,'#3a3020',{head:'#c9a27a',hood:1}),
 site_pass:()=>sky('day','gp')+mtns(260,'#6a7078',11)+mtns(300,'#4a5058',12,1,90)+`<path d="M0 380V300q300-30 600 0v80z" fill="#dfe3e4"/><path d="M80 380Q240 300 300 250T520 140" stroke="#a8a090" stroke-width="16" fill="none" opacity=".7"/>`+flakes(5)+fig(250,350,1.2,'#4a4a3a',{head:'#c9a27a',staff:1})+fig(300,356,1.2,'#5a3a2a',{head:'#c9a27a',hood:1})+(S.flags.spared?fig(360,350,1.2,'#8b1e14',{head:'#d9b08a',hair:'#6a4a2a'}):''),
 site_gfoot:()=>sky('dusk','gf')+mtns(250,'#4a4e52',21)+`<path d="M0 380V280q300-20 600 0v100z" fill="#c8ccc8"/><path d="M330 300V220h120v80z" fill="#5a574e"/><path d="M320 222L390 180L460 222z" fill="#d8d6cc"/><rect x="352" y="246" width="16" height="18" fill="#f0b45a"/><path d="M420 182v-20" stroke="#5a574e" stroke-width="10"/><path d="M420 160q-10-20 6-36" stroke="#cfc8b4" stroke-width="8" fill="none" opacity=".35"/>`+flakes(6)+fig(220,350,1.2,'#4a4a3a',{head:'#c9a27a'})+fig(270,354,1.1,'#5a4a3a',{head:'#c9a27a',hood:1}),
 site_hospice:()=>sky('day','sh')+mtns(240,'#7a8088',31)+`<path d="M0 380V270q300-30 600 0v110z" fill="#e3e6e4"/><g fill="#8a8676"><path d="M180 290V180h240v110z"/><path d="M280 180V110h40v70z"/></g><path d="M170 182L300 130L430 182z" fill="#6b4a2b"/><path d="M272 112L300 86L328 112z" fill="#6b4a2b"/><path d="M300 86v-20M292 74h16" stroke="#d6b36f" stroke-width="3"/>${[210,250,350,390].map(x=>`<rect x="${x}" y="210" width="14" height="22" fill="#f0b45a" opacity=".8"/>`).join('')}<path d="M285 290v-40q15-16 30 0v40z" fill="#2a2119"/>`+flakes(7)+fig(160,350,1.2,'#efe6d3',{head:'#e3c09a',hood:1,robe:1})+fig(440,352,1.2,'#8b1e14',{head:'#d9b08a',robe:1}),
 a2_inn:()=>hall('in','#1e1a16','#3a2c22')+`<circle cx="300" cy="200" r="120" fill="url(#hgin)" opacity=".5"/><path d="M120 300h360v-14H120z" fill="#4e3520"/><path d="M140 300v40M460 300v40" stroke="#3a2a1c" stroke-width="6"/>`+fig(330,300,1.3,'#2e4a5a',{head:'#d9b08a',hair:'#2a1c12'})+`<path d="M360 250h16v12h-16z" fill="#d6b36f"/>`+fig(220,330,1.2,'#4a4a3a',{head:'#c9a27a'})+fig(450,336,1.1,'#3a3a30',{head:'#b8875f',axe:1}),
 a2_agent:()=>SCENE.a2_inn(),
 a2_ironhall:()=>hall('ih','#1a1c1a','#34302a')+`<circle cx="300" cy="180" r="140" fill="url(#hgih)" opacity=".4"/><path d="M240 120h120v-50h-120z" fill="#4a4741"/><path d="M270 80l30 20l30-20" stroke="#cbbf9f" stroke-width="4" fill="none"/><path d="M300 100v-30" stroke="#cbbf9f" stroke-width="4"/>`+fig(300,330,1.5,'#4a4a3a',{head:'#d9b08a',hair:'#5a3820',axe:1})+fig(190,345,1.2,'#3a3a30',{head:'#b8875f'})+fig(420,345,1.2,'#4a3a2a',{head:'#c9a27a',axe:1}),
 a2_iron:()=>SCENE.a2_ironhall(),
 a2_strike:()=>sky('ash','st')+mtns(220,'#3a3c38',41,0)+`<path d="M0 380V280h600v100z" fill="#3a3632"/><path d="M200 280V180q100-60 200 0v100z" fill="#1a1c1a"/>`+[130,190,250,330,390,450].map((x,i)=>fig(x,340+(i%2)*8,1.1,i%2?'#4a4a3a':'#3a3a30',{head:'#c9a27a',axe:i%3==0})).join(''),
 a2_hall:()=>hall('gh','#22181a','#3a2a22')+`<path d="M200 300V110q100-80 200 0v190z" fill="#4a2a22"/><path d="M212 290V120q88-70 176 0v170z" fill="#6a3a2a"/><path d="M300 150l-30 20h60z" fill="#d6b36f"/><path d="M285 170h30v40h-30z" fill="#d6b36f"/>`+fig(300,330,1.5,'#7a5a2a',{head:'#e3c09a',robe:1})+fig(190,340,1.2,'#7a5a2a',{head:'#c9a27a'})+fig(430,342,1.2,'#7a5a2a',{head:'#c9a27a'}),
 a2_guild:()=>SCENE.a2_hall(),
 a2_psalter:()=>`<defs><radialGradient id="gps"><stop offset="0" stop-color="#ffd27a" stop-opacity=".8"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient></defs><rect width="600" height="380" fill="#1a1416"/><path d="M220 260V90q80-80 160 0v170z" fill="#2e5a8a" opacity=".6"/><circle cx="300" cy="230" r="90" fill="url(#gps)"/><path d="M250 270h100v-20H250z" fill="#4e3520"/><path d="M264 250l36-14l36 14v-24l-36-12l-36 12z" fill="#8b1e14"/><path d="M300 236v-22" stroke="#d6b36f" stroke-width="2"/>`+fig(180,350,1.3,'#3a3532',{hood:1,head:'#1a1512'})+fig(430,350,1.3,'#efe6d3',{head:'#e3c09a',robe:1}),
 a2_shaft:()=>tunnel('sh')+`<path d="M180 380q120-40 240 0" fill="#1a2a2e"/><path d="M200 370q100-24 200 0" stroke="#5a8a90" stroke-width="2" fill="none"/>`+fig(260,330,.9,'#8d8a84',{hood:1,head:'#cfc8b4'})+fig(350,326,.85,'#8d8a84',{hood:1,head:'#cfc8b4'}),
 site_works:()=>sky('dusk','wk')+mtns(240,'#4a4a44',51,0)+`<path d="M0 380V270q300-20 600 0v110z" fill="#4a443a"/><path d="M220 290L270 200H340L390 290z" fill="#5a574e"/><path d="M275 290v-50q30-30 60 0v50z" fill="#0a0c0d"/><path d="M260 200l-20-50M350 200l20-50M236 150h138" stroke="#4e3520" stroke-width="6"/><circle cx="305" cy="150" r="16" fill="none" stroke="#4e3520" stroke-width="4"/><path d="M470 280q-10-60 10-90" stroke="#cfc8b4" stroke-width="10" fill="none" opacity=".3"/>`+fig(160,350,1.2,'#4a4a3a',{head:'#c9a27a'}),
 a2_w1:()=>tunnel('w1')+fig(250,320,.9,'#8d8a84',{hood:1,head:'#cfc8b4'})+fig(300,300,.7,'#8d8a84',{hood:1,head:'#cfc8b4'})+fig(360,322,.9,'#8d8a84',{hood:1,head:'#cfc8b4'}),
 a2_w2:()=>tunnel('w2')+`<path d="M120 380L180 260h240l60 120z" fill="#0f2228"/><path d="M180 300q60-10 120 0t120 0M160 340q70-10 140 0t140 0" stroke="#5a8a90" stroke-width="2" fill="none"/>`,
 a2_w3:()=>tunnel('w3')+`<circle cx="300" cy="250" r="40" fill="#ff9a40" opacity=".35"/><path d="M285 270l15-30l15 30z" fill="#ffb347"/>`+fig(220,330,1.2,'#4a4a52',{head:'#9aa0a4'})+fig(390,332,1.2,'#4a4a52',{head:'#9aa0a4'})+fig(300,310,.9,'#8d8a84',{hood:1,head:'#1a1512'}),
 site_slag:()=>sky('night','sl')+mtns(230,'#2a2c2a',61,1,100)+`<path d="M0 380V280q300-20 600 0v100z" fill="#2a2622"/><path d="M0 330Q300 290 600 320" stroke="#4a3a2e" stroke-width="40" fill="none"/>`+(S.clue.convoy?'':`<g transform="translate(330 300)"><path d="M-60 0V-40q60-40 120 0V0z" fill="#8a8676"/><rect x="-66" y="-4" width="132" height="10" fill="#3a2a1c"/><circle cx="-40" cy="14" r="14" fill="none" stroke="#1a1512" stroke-width="5"/><circle cx="40" cy="14" r="14" fill="none" stroke="#1a1512" stroke-width="5"/>${BELL(0,-14,.7,0,'#b08d57')}</g>`+fig(450,330,1,'#4a4a52',{head:'#9aa0a4'})+fig(220,326,1,'#5a3a22',{head:'#c9a27a'})),
 site_foundry:()=>{const st=S.flags.a2_fstage||0;return st==0?sky('night','fo')+mtns(220,'#2a2420',71,1,110)+`<path d="M120 380L200 230H420L500 380z" fill="#3a2a22"/><path d="M220 230V120h50v110zM360 230V100h50v130z" fill="#2a1e18"/><circle cx="245" cy="110" r="30" fill="#ff6a2a" opacity=".4"/><circle cx="385" cy="90" r="36" fill="#ffb347" opacity=".35"/><path d="M270 380V300q40-40 80 0v80z" fill="#1a1210"/><path d="M276 300h68M276 320h68M276 340h68" stroke="#4a3a2a" stroke-width="3"/>`+fig(200,350,1.2,'#4a4a52',{head:'#9aa0a4'})+fig(420,352,1.2,'#4a4a52',{head:'#9aa0a4'}):st==1?forge('fl')+`<g transform="translate(300 240)"><path d="M-60 60Q-56 0 -40 -50Q0 -100 40 -50Q56 0 60 60z" fill="#a8743a"/><path d="M0 -94Q40 -80 46 -30Q56 10 60 60H30Q30 -20 0 -94z" fill="#6e4a22"/><circle cx="-14" cy="-40" r="6" fill="#ffb347"/><circle cx="14" cy="-40" r="6" fill="#ffb347"/></g>`+fig(150,350,1.1,'#5a3a22',{head:'#c9a27a'})+fig(460,350,1.1,'#5a3a22',{head:'#c9a27a'}):st==2?hall('fg','#1e1410','#3a2418')+`<path d="M150 200h300v-20H150z" fill="#4e3520"/>`+fig(300,180,1.2,'#3a2a1c',{head:'#c9a27a',hair:'#8a8a8a'})+`<path d="M330 150l20-30" stroke="#6a6a6a" stroke-width="6"/>`+fig(200,340,1.2,'#4a4a52',{head:'#9aa0a4'})+fig(410,342,1.2,'#4a4a52',{head:'#9aa0a4'}):forge('fd')+`<path d="M200 300V200h200v100" fill="#1a1210"/>`},
 a2_end:()=>sky('night','ae')+mtns(240,'#1e1c1a',81)+`<path d="M0 380V280q300-20 600 0v100z" fill="#2a2622"/><circle cx="300" cy="170" r="80" fill="#ff6a2a" opacity=".25"/><g transform="translate(440 250)"><path d="M-70 40V-10q70-40 140 0v50z" fill="#8a8676"/><rect x="-76" y="36" width="152" height="10" fill="#3a2a1c"/>${BELL(0,26,1.6,0,'#7a5a32')}</g><path d="M520 300q60-10 90 0" stroke="#4a3a2e" stroke-width="30"/>`+fig(180,350,1.3,'#4a4a3a',{head:'#c9a27a'})+fig(240,354,1.3,'#5a3a2a',{head:'#c9a27a'}),
 f_snow:()=>sky('storm','fs')+mtns(250,'#5a6068',91)+`<path d="M0 380V290q300-20 600 0v90z" fill="#e3e6e4"/>`+flakes(9)+flakes(10)+fig(260,350,1.2,'#4a4a3a',{head:'#c9a27a',hood:1})+fig(320,354,1.2,'#5a3a2a',{head:'#c9a27a',hood:1}),
 f_wraiths:()=>sky('night','fw')+mtns(240,'#2a2c2e',92)+`<path d="M0 380V290q300-20 600 0v90z" fill="#3a3a38"/>`+[200,300,400].map((x,i)=>fig(x,320-i%2*10,.9,'#8d8a84',{hood:1,head:'#cfc8b4'})).join(''),
 f_miners:()=>sky('dusk','fm')+mtns(240,'#4a4e52',93)+`<path d="M0 380V290q300-20 600 0v90z" fill="#5a544a"/><circle cx="300" cy="320" r="30" fill="#ff9a40" opacity=".5"/>`+fig(220,350,1.2,'#4a4a3a',{head:'#c9a27a',axe:1})+fig(380,352,1.2,'#3a3a30',{head:'#b8875f'})+fig(300,356,1,'#4a3a2a',{head:'#c9a27a',sit:1}),
 f_knights:()=>sky('day','fk')+mtns(250,'#6a7078',94)+`<path d="M0 380V290q300-20 600 0v90z" fill="#d8dcdc"/>`+fig(250,340,1.3,'#4a4a52',{head:'#9aa0a4'})+fig(320,342,1.3,'#4a4a52',{head:'#9aa0a4'})+`<path d="M286 220V170" stroke="#2a1c12" stroke-width="3"/><path d="M286 172h30l-6 9l6 9h-30z" fill="#6c6964"/>`,
 f_oda:()=>SCENE.pedlar(),
 f_ore:()=>sky('day','fo2')+mtns(250,'#6a6058',95,0)+`<path d="M0 380V290q300-20 600 0v90z" fill="#7a6a5a"/>`+[[200,320],[260,330],[380,326]].map(([x,y])=>`<path d="M${x-20} ${y}l10-18h20l10 18z" fill="#a8542a"/><path d="M${x-6} ${y-14}l6-4l6 4" stroke="#ffb347" stroke-width="2" fill="none"/>`).join('')+fig(300,352,1.2,'#4a4a3a',{head:'#c9a27a'})});
Object.assign(INDOOR,{a2_inn:1,a2_agent:1,a2_ironhall:1,a2_iron:1,a2_hall:1,a2_guild:1,a2_psalter:1,a2_shaft:1,a2_w1:1,a2_w2:1,a2_w3:1});

/* ---------- moving between acts and regions ---------- */
function passDays(d){const n=S.party.length;for(let i=0;i<d;i++){S.day++;payday();const fed=Math.min(n,S.food);S.food-=fed;S.party.forEach((c,j)=>{if(j<fed)c.hp=Math.min(c.max,c.hp+1);else c.hp=Math.max(1,c.hp-4)});if(fed<n)log(`Hunger gnaws at the company: ${n-fed} went without food.`)}}
function crossTo(rg,loc,d,txt){passDays(d);S.region=rg;S.loc=loc;S.mapSel=null;if(rg=='fells')S.flags.a2_crossed=1;log(txt);keepProgress()}
Object.assign(A,{
 act2:()=>{S.act=2;S.ended=null;S.view='event';S.event={id:'a2_mark'};S.flags.a2_day=S.day;log('Act 2: The Founder\u2019s Mark.');render()},
 spot:v=>{S.view='event';S.event={id:v};render()}});

/* ---------- events ---------- */
const back=(l='Back to the road')=>[l,()=>cont('map')];
const toTown=(l='Back to the town')=>[l,()=>{S.view='town';render()}];
Object.assign(EV,{
 a2_mark:()=>({t:'The founder\u2019s mark',x:`The Cantor\u2019s bell lies in two pieces on the flagstones. Inside the bronze, where only a bell-founder would ever see it, someone has cast a mark: a hammer over a closed eye. ${S.q.letter>=3?'Father Aubin, who rode up from Thornwick when he heard, kneels beside it and goes white. "I have seen this," he says. "On the bells of the old foundry above Emberforge, over the mountains in the Cinder Fells. These bells were cast to order. The Cantor was a customer, not the master."':'A dying chorister laughs when he sees you looking. "You broke his bells," he whispers. "The Founder will cast more. Over the mountains, in the Fells, where the fires never go out." He says nothing else.'} Somewhere beyond the Greymoot Pass, east of the abbey, is the one who cast the Choir\u2019s bells.`,c:[
  ['Follow the mark over the mountains',()=>{log('Quest: The Founder\u2019s Mark. Cross the Greymoot Pass, east of Greywater, into the Cinder Fells.');outcome('You wrap a shard of the bell in sacking. The Greymoot Pass is marked on your map, two days east of Greywater. The snows are coming.','map')}]]}),
 site_pass:()=>({t:'The Greymoot Pass',x:PL.pass.d+` The road climbs into cloud. Crossing takes three days on foot, longer if the snow comes, and the company needs ${3*S.party.length} provisions to cross.`+(S.flags.spared?' Col, the deserter you spared, is waiting at the last milestone. "I drove cattle over the Greymoot six winters," he says. "I know the bothies. Two days, if you trust me."':''),c:[
  ...(S.flags.spared?[['Let Col guide you over (2 days)',()=>{crossTo('fells','gfoot',2,'Col leads you over the Greymoot by the drovers\u2019 bothies. Two days, and not one night in the open.');S.flags.a2_col=1;outcome('Col knows every cairn. On the second evening you come down out of the snow into the Cinder Fells, where the sky glows red to the east. He shakes your hand at the waystation and turns back. "If you need a guide again," he says, "ask for me at Kessel."','ev:site_gfoot')}]]:[]),
  ['Cross into the Cinder Fells (3 days)',()=>{const r=statCheck('vig',10);crossTo('fells','gfoot',3,'You cross the Greymoot Pass.');if(!r.ok){S.party.forEach(c=>c.hp=Math.max(1,c.hp-5));S.food=Math.max(0,S.food-S.party.length);outcome(r.s+' A blizzard pins you in a drift for a night. Everyone loses 5 health and the snow spoils a day\u2019s provisions, but you come down into the Fells alive.','ev:site_gfoot')}else outcome(r.s+' You beat the snow over the top, and come down into the Cinder Fells, where the sky glows red to the east.','ev:site_gfoot')}],
  back()]}),
 site_gfoot:()=>({t:'Greymoot Foot',x:PL.gfoot.d+(S.flags.a2_seenFells?'':' Below you the Cinder Fells spread out: mining villages smoking in the valleys, a hospice high on the slope, and far to the east the chimneys of Emberforge, under a sky the colour of a forge. The toll-keeper says the bells you broke were cast "over there, by somebody the Guild don\u2019t talk about".'),c:[
  ['Rest by the waystation fire (4 gold)',()=>{S.flags.a2_seenFells=1;S.gold-=4;S.day++;payday();S.party.forEach(c=>c.hp=c.max);outcome('A night by the fire, and everyone is whole again.','ev:site_gfoot')},S.gold<4],
  ['Cross back over the pass to the Marches (3 days)',()=>{S.flags.a2_seenFells=1;crossTo('marches','pass',S.flags.a2_col?2:3,'You cross back over the Greymoot into the Marches.');outcome('The pass is cold but kind. You come down above Greywater.','map')}],
  ['Go down into the Fells',()=>{S.flags.a2_seenFells=1;cont('map')}]]}),

 /* St Wenna's Hospice: rest, wounds, the archive, and the Chapter's envoy */
 site_hospice:()=>{const free=fac('chapter')>=1,cost=free?0:2*S.party.length,inj=S.party.reduce((t,c)=>t+(c.inj||0),0),tc=fq('chap')==2?0:10*inj;
  return {t:'St Wenna\u2019s Hospice',x:PL.hospice.d+(S.flags.a2_met_chapter?'':' A sister leads you in out of the wind. In the refectory a canon in Varnholt red is writing letters by the fire: Canon Ivo, envoy of the Chapter.'),c:[
  [cost?`Sleep in the dormitory (${cost} gold)`:'Sleep in the dormitory (free: the Chapter\u2019s guests)',()=>{S.gold-=cost;S.day++;payday();S.party.forEach(c=>{c.hp=c.max;c.grace=c.gmax});S.party.filter(c=>c.inj>0).forEach(mendOne);outcome('The sisters feed you barley broth and bless your sleep. Health and grace are restored, and each wound mends a little.','site')},S.gold<cost],
  ...(inj?[[tc?`Have the sisters tend ${inj} wound${inj>1?'s':''} (${tc} gold)`:`Have the sisters tend ${inj} wound${inj>1?'s':''} (free, for the Chapter\u2019s friends)`,()=>{S.gold-=tc;S.party.forEach(c=>{const g=c.inj?c.wl||0:0;c.max+=g;c.hp=Math.min(c.max,c.hp+g);c.inj=0;c.wl=0});SND.fx('chime');outcome('Every wound is cleaned and bound.','site')},S.gold<tc]]:[]),
  ...(!S.clue.mark?[['Search the archive for the mark (Lore)',()=>{S.flags.a2_arch=S.day;const r=check('lore',10);if(r.ok)outcome(r.s+' In a founders\u2019 roll two hundred years old you find it: the hammer and the closed eye, the sign of the Vell family, bell-founders, struck from the Guild for casting a bell that "rang men to sleep and did not wake them". The last Vell was said to have died at the old foundry above Emberforge.'+gotClue('mark'),'site');else outcome(r.s+' The rolls are endless and the sisters\u2019 lamps burn low. You could try again another day.','site')},S.flags.a2_arch===S.day],
   ['Ask the abbess to pray over the shard (Faith)',()=>{S.flags.a2_pray=1;const r=check('faith',9);if(r.ok)outcome(r.s+' Mother Hild holds the shard and is silent a long while. "A founder\u2019s mark of the Vells," she says at last. "They were cast out for making a bell that sang sleep into men. I thought them all dead." She writes the name for you.'+gotClue('mark'),'site');else outcome(r.s+' The abbess prays with you, but the bronze tells her nothing.','site')},S.flags.a2_pray],
   ['Pay the archivist to search for you (40 gold, a day)',()=>{S.gold-=40;S.day++;payday();outcome('Brother Simeon spends a day in the stacks and comes back with a founders\u2019 roll: the hammer and the closed eye belong to the Vells, bell-founders struck from the Guild two hundred years ago for a bell that "rang men to sleep".'+gotClue('mark'),'site')},S.gold<40]]:[]),
  ...(fq('chap')==0?[['Speak with Canon Ivo',()=>{S.flags.a2_met_chapter=1;S.event={id:'a2_ivo'};render()}]]:fq('chap')==1&&S.flags.a2_psalter?[['Give Canon Ivo the psalter',()=>{setFq('chap',2);facAdd('chapter',2);S.gold+=40;const c=[...S.party].sort((a,b)=>b.sk.faith-a.sk.faith)[0];c.sk.faith++;c.gmax++;c.grace=c.gmax;log('Quest done: The founder\u2019s psalter. 40 gold.');outcome(`Ivo turns the pages with gloved fingers: hymns written backwards, a bell-founder\u2019s prayers to no saint the Church knows. "This will burn him," he says. "Before the Chapter, before God." He pays you 40 gold, and blesses ${c.name}, whose Faith rises by 1. The sisters will tend your wounds without charge from now on.`,'site')}]]:[]),
  ['Light candles (5 gold): restore all grace',()=>{S.gold-=5;S.party.forEach(c=>c.grace=c.gmax);SND.fx('chime');outcome('The candles gutter in the draught from the pass, but stay lit. Grace restored.','site')},S.gold<5],
  back()]}},
 a2_ivo:()=>({t:'Canon Ivo',x:'Canon Ivo is a soft-spoken man with hard eyes. "Varnholt sent me to learn who cast the Choir\u2019s bells, and to see him tried by the Church," he says. "The Guild would hush it up, and the miners would hang him from a headframe. Either way the truth dies with him. The bells themselves must be kept, as evidence, and as relics of a great wickedness." He slides a list across the table. "The Guild has a chapel. Its chaplain keeps a psalter that belonged to the old founders. Bring it to me and I will have proof of heresy."',c:[
  ['Agree to fetch the psalter',()=>{setFq('chap',1);facAdd('chapter',1);log('Quest taken: The founder\u2019s psalter. '+FQ.chap.s[1]);outcome('"Discreetly," Ivo says. "The Guild does not love the Church."','site')}],
  ['Decline',()=>{setFq('chap',-1);outcome('"As you like," Ivo says, and goes back to his letters. You have the feeling he will remember.','site')}]]}),

 /* Coldwater: the founder's agent */
 a2_inn:()=>({t:'The Lamp & Pick',x:'A low, warm taproom full of miners who have nothing to do. '+(S.clue.agent?'The table by the fire where the man in the good coat used to sit is empty now.':'At the best table by the fire sits a man in a good coat, buying up the miners\u2019 debts with Emberforge silver and writing every name in a ledger. The miners call him the agent, and spit when he passes.'),c:[
  ...(!S.clue.agent?[
   ['Question him, hard (Speech)',()=>{S.flags.a2_agentTry=1;const r=check('speech',11);if(r.ok)outcome(r.s+' You sit down across from him and talk about bells, and hammers, and closed eyes. He sweats. At last he tells you: he buys the debts of men who will work the night shift at "the old foundry" for whoever pays, no questions asked. His master signs letters with a hammer over an eye.'+gotClue('agent'),'ev:a2_inn');else outcome(r.s+' He smiles thinly, pays his bill and leaves with two large friends. He will be back tomorrow.','ev:a2_inn')},S.flags.a2_agentTry===S.day],
   ['Bribe his clerk (30 gold)',()=>{S.gold-=30;outcome('The clerk is a thin boy who hates his master. For thirty gold he copies a page of the ledger: every week, men sent from Coldwater to "the old foundry", paid by a master who signs with a hammer over an eye.'+gotClue('agent'),'ev:a2_inn')},S.gold<30],
   ['Follow him out into the dark',()=>{log('You follow the agent into the alley behind the inn. His two friends are waiting.');fight(['brig','brig','hand'],'alley','ev:a2_agentwin',{q:'a2agent',reward:15})}]]:[]),
  ['Buy a round for the miners (5 gold)',()=>{S.gold-=5;S.flags.a2_round=S.day;facAdd('iron',1);outcome('The miners drink your health. "Ironhall should hear of you," one says. Your standing with the brotherhood rises.','ev:a2_inn')},S.gold<5||S.flags.a2_round===S.day],
  toTown()]}),
 a2_agentwin:()=>({t:'The agent',x:'The agent is on his knees in the slush, his friends groaning around him.',c:[
  ['Make him talk',()=>{facAdd('iron',1);outcome('He talks: men from Coldwater, sent to work the night shifts at "the old foundry", paid by a master who signs with a hammer over an eye. The miners who saw the fight cheer you back into the inn.'+gotClue('agent'),'town')}]]}),

 /* Ironhall: the brotherhood */
 a2_iron:()=>({t:'Ironhall',x:'You are stopped at the great iron doors by a broad woman with a miner\u2019s pick through her belt: Captain Maud Ferrow of the brotherhood. "You\u2019re the ones who broke the bells over the mountains," she says. "Good. The blight came here with the Guild\u2019s new foundry work. We want that foundry shut, the fires out, and whoever runs it under the spoil heap. The Guild calls that a strike. We call it staying alive."',c:[
  ['Ask how you can help',()=>{S.flags.a2_met_iron=1;S.event={id:'a2_ironq'};render()}],
  ['Enter the town',()=>{S.flags.a2_met_iron=1;arrive();render()}]]}),
 a2_ironq:()=>({t:'Captain Ferrow',x:'"Coldwater\u2019s deep shaft flooded in the spring," Maud says, "and ash-wraiths came up out of the water. The Guild sealed it and blamed us. Clear the wraiths and we\u2019ll open it again, and the brotherhood will owe you. We know every gallery under these fells."',c:[
  ['Take the work',()=>{setFq('iron',1);facAdd('iron',1);log('Quest taken: The drowned shaft. '+FQ.iron.s[1]);outcome('She grips your arm. "The shaft is behind the chapel at Coldwater. Mind the water."','town')}],
  ['Not now',()=>{outcome('"The offer stands," she says.','town')}]]}),
 a2_ironhall:()=>({t:'The brotherhood hall',x:'Long tables, a forge at one end and a roll of the dead at the other. Maud Ferrow holds court over bread and small beer. Standing with the brotherhood: '+facName(fac('iron'))+'.',c:[
  ...(fq('iron')==0?[['Ask Maud for work',()=>{S.event={id:'a2_ironq'};render()}]]:[]),
  ...(fq('iron')==2&&!S.flags.a2_map?[['Ask for the brotherhood\u2019s map of the Old Workings',()=>{S.flags.a2_map=1;outcome('Maud unrolls a sheepskin covered in galleries. "The dry way round the flooded shaft, and the air-shafts the Choir doesn\u2019t know about," she says. You will find the Old Workings much easier now.','ev:a2_ironhall')}]]:[]),
  ...(fac('iron')>=3?[['Ask the brotherhood to stand with you at the foundry',()=>{S.flags.a2_ironArms=1;outcome('"When you go for the foundry gate," Maud says, "send word. Forty picks will come down that road with you."','ev:a2_ironhall')},S.flags.a2_ironArms]]:[]),
  toTown()]}),
 a2_strike:()=>({t:'The strike at Ironhall',x:'Pickets of miners block the ore road, and Guild wardens with spears face them across a line of braziers. Guildmaster Vane\u2019s letter is in your pocket. Captain Ferrow stands with her people, arms folded.',c:[
  ['Broker a settlement (Speech)',()=>{const r=check('speech',11);if(r.ok){setFq('guild',2);facAdd('guild',2);S.gold+=60;repAdd(1);log('Quest done: The Ironhall strike. 60 gold.');outcome(r.s+' It takes all night. The miners go back down the shafts, the Guild pays the back wages, and nobody hangs. Vane sends 60 gold, sourly. The brotherhood does not thank you, but it does not hate you either.','town')}else{facAdd('iron',-1);outcome(r.s+' Neither side will hear you. The miners jeer you off the road.','town')}}],
  ['Break the picket with the wardens',()=>{facAdd('iron',-3);fight(['miner','miner','miner','miner'],'field','town',{q:'a2strike',reward:20})}],
  ['Warn Maud and walk away from Vane\u2019s work',()=>{setFq('guild',-1);facAdd('iron',2);facAdd('guild',-2);outcome('You tear Vane\u2019s letter in half in front of the pickets. The miners roar. The Guild will not forget it.','town')}],
  toTown('Leave it for now')]}),

 /* Emberforge: the Guild */
 a2_guild:()=>({t:'Emberforge',x:'A Guild herald in ember-orange meets you at the gate. "Guildmaster Vane will see you," he says, and it is not a request. Vane is a big man gone soft, rings on every finger. "The bells," he says. "Not ours. The Guild casts for churches and kings, not for madmen in hoods. But I won\u2019t have the Church or the miners tearing my town apart looking for whoever did. Help me keep order and the Guild\u2019s doors are open to you."',c:[
  ['Ask what he needs',()=>{S.flags.a2_met_guild=1;S.event={id:'a2_guildq'};render()}],
  ['Enter the town',()=>{S.flags.a2_met_guild=1;arrive();render()}]]}),
 a2_guildq:()=>({t:'Guildmaster Vane',x:'"The miners at Ironhall have struck," Vane says. "No ore, no bronze, no bells for anyone, honest or otherwise. Get them back down the shafts. Talk them down or break them, I don\u2019t much care which. Eighty gold, and the run of the Guild archive."',c:[
  ['Take the work',()=>{setFq('guild',1);facAdd('guild',1);log('Quest taken: The Ironhall strike. '+FQ.guild.s[1]);outcome('Vane seals a letter and hands it over. "Show them that."','town')}],
  ['Refuse',()=>{setFq('guild',-1);facAdd('guild',-1);facAdd('iron',1);outcome('Vane\u2019s smile does not move. "Then don\u2019t get under the Guild\u2019s feet."','town')}]]}),
 a2_hall:()=>({t:'The guildhall',x:'Oak panelling, a painted ceiling of saints at their anvils, and a smell of money. Standing with the Guild: '+facName(fac('guild'))+'.',c:[
  ...(fq('guild')==0?[['Ask Vane for work',()=>{S.event={id:'a2_guildq'};render()}]]:[]),
  ...(!S.clue.ledger?[
   [fac('guild')>=2?'Read the casting ledgers in the archive (Lore, the Guild lets you in)':'Ask to see the casting ledgers (Lore)',()=>{S.flags.a2_ledTry=S.day;if(fac('guild')<1){outcome('The archivist looks at you over his spectacles. "Guild members and the Guild\u2019s friends only." Work for the Guild, or find another way in.','ev:a2_hall');return}const r=check('lore',fac('guild')>=2?8:11);if(r.ok)outcome(r.s+' Among the orders for church bells you find an odd column: bronze, in great weight, sold to "the old foundry" every month for a year, billed to a name nobody in the Guild will own. The weights match a dozen bells. And one more, larger than any bell in the Fells.'+gotClue('ledger'),'ev:a2_hall');else outcome(r.s+' The ledgers are in a guild cipher you cannot crack today.','ev:a2_hall')},S.flags.a2_ledTry===S.day],
   ['Break into the archive at night (Guile)',()=>{S.flags.a2_ledTry=S.day;const r=check('guile',12);if(r.ok){facAdd('guild',-1);outcome(r.s+' You pick the archive lock by candlelight and copy what you need: monthly shipments of bronze to "the old foundry", a dozen bells\u2019 weight, and one order larger than any bell in the Fells. Somebody notices the candle-grease in the morning.'+gotClue('ledger'),'town')}else{facAdd('guild',-2);log(r.s+' A warden with a lantern finds you in the archive.');fight(['warden','warden','warden'],'alley','town',{q:'a2hall',reward:10})}},S.flags.a2_ledTry===S.day],
   ['Bribe an archive clerk (Speech, 25 gold)',()=>{S.flags.a2_ledTry=S.day;S.gold-=25;const r=check('speech',10);if(r.ok)outcome(r.s+' The clerk pockets the coin and comes back an hour later with a copied page: bronze to "the old foundry", a dozen bells\u2019 weight, and an order bigger than any bell in the Fells.'+gotClue('ledger'),'ev:a2_hall');else outcome(r.s+' The clerk takes the coin and swears he could find nothing. He is probably lying.','ev:a2_hall')},S.gold<25||S.flags.a2_ledTry===S.day]]:[]),
  ...(fq('guild')==2&&fac('guild')>=3&&!S.flags.a2_key?[['Ask Vane for help with the old foundry',()=>{S.flags.a2_key=1;outcome('Vane is quiet a long time. "The old foundry was a Guild hall once," he says. "There is a key." He takes it from his own neck. "If you come back, I never gave you this."','ev:a2_hall')}]]:[]),
  toTown()]}),
 a2_psalter:()=>({t:'The Guild chapel',x:'A small gilded chapel off the guildhall. On the lectern, chained, lies a black psalter with a hammer and a closed eye tooled into the leather. The chaplain dozes in a stall.',c:[
  ['Slip the chain while he sleeps (Guile)',()=>{const r=check('guile',11);if(r.ok){S.flags.a2_psalter=1;facAdd('guild',-1);outcome(r.s+' The chain is old and the lock older. You are out of the chapel before the chaplain snores again. Take it to Canon Ivo at the Hospice.','town')}else{facAdd('guild',-2);outcome(r.s+' The chaplain wakes and shouts for the wardens. You get out, but the Guild knows your faces.','town')}}],
  ['Persuade the chaplain it should go to the Church (Speech)',()=>{S.flags.a2_psTry=S.day;const r=check('speech',12);if(r.ok){S.flags.a2_psalter=1;outcome(r.s+' The old chaplain has hated the book for forty years. He unlocks the chain himself. "Take it away from here," he says. Take it to Canon Ivo at the Hospice.','town')}else outcome(r.s+' "This belongs to the Guild," he says, and will not hear another word.','town')},S.flags.a2_psTry===S.day],
  toTown()]}),

 /* Coldwater's drowned shaft (Ironhall's quest) */
 a2_shaft:()=>({t:'The drowned shaft',x:'Behind the chapel the Guild\u2019s seal hangs broken on the shaft gate. Black water stands a fathom below the lip, and pale shapes rise and sink in it. Ash-wraiths are cold and quick, and they hate fire.',c:[
  ['Go down the ladder',()=>fight(['wraith','wraith','wraith','wraith'],'mine','town',{q:'a2shaft',reward:20})],
  ['Not today',()=>{S.flags.a2_shaftWait=S.visit;S.view='town';render()}]]}),

 /* the Old Workings, room by room */
 site_works:()=>{const rm=S.flags.a2_wroom||0;return {t:'The Old Workings',x:PL.works.d+(rm>=3?' The Choir\u2019s camp in the deep galleries is cold ash now.':rm?` You have cleared ${['','the wraith gallery','the wraith gallery and the flooded shaft'][rm]}.`:'')+(S.flags.a2_map&&rm<3?' The brotherhood\u2019s map shows the dry ways.':''),c:[
  ...(rm<3?[['Go down into the galleries',()=>{S.event={id:'a2_w'+(rm+1)};render()}]]:[]),
  back()]}},
 a2_w1:()=>({t:'The wraith gallery',x:'The first gallery runs a long way into the dark. Something cold moves between the props, and then three more.'+(S.flags.a2_map?' Maud\u2019s map shows an air-shaft above them: you can drop on them from behind.':''),c:[
  ['Fight',()=>fight(['wraith','wraith','wraith','wraith','wraith'],'mine','ev:a2_w2',{q:'a2w1',reward:15,ambush:!!S.flags.a2_map})],
  back('Climb back out')]}),
 a2_w2:()=>({t:'The flooded shaft',x:'The gallery ends at a drowned shaft. Somewhere across the black water a lantern burns: the Choir is down here.',c:[
  ...(S.flags.a2_map?[['Take the dry way on Maud\u2019s map',()=>{S.flags.a2_wroom=2;keepProgress();outcome('You follow the brotherhood\u2019s chalk marks round the flooded shaft and come out above the Choir\u2019s lantern.','ev:a2_w3')}]]:[]),
  ['Find another way round (Lore)',()=>{const r=check('lore',10);if(r.ok){S.flags.a2_wroom=2;keepProgress();outcome(r.s+' Old tally marks on the props show where the miners went round. You follow them dry-shod.','ev:a2_w3')}else{S.flags.a2_wlore=1;S.party.forEach(c=>c.hp=Math.max(1,c.hp-3));outcome(r.s+' The marks lead you into a dead end and a rockfall. Everyone loses 3 health. You will have to swim.','ev:a2_w2')}},S.flags.a2_wlore],
  ['Swim it (Vigour)',()=>{const r=statCheck('vig',9);S.flags.a2_wroom=2;keepProgress();if(!r.ok)S.party.forEach(c=>c.hp=Math.max(1,c.hp-6));outcome(r.s+(r.ok?' The water is cold enough to stop a heart, but you all come out the other side.':' The cold bites deep. Everyone loses 6 health, but you all come out the other side.'),'ev:a2_w3')}],
  back('Climb back out')]}),
 a2_w3:()=>({t:'The Choir\u2019s camp',x:'In a high gallery the Choir has made camp: bedrolls, a brazier, and two knights in black harness standing guard over a tunnel braced with new timber, running east.',c:[
  ['Attack',()=>fight(['knight','cult','knight','cultbow'],'mine','site',{q:'a2w3',reward:30})],
  back('Climb back out')]}),

 /* the Slag Road: the bell convoy */
 site_slag:()=>S.clue.convoy?{t:'The Slag Road',x:'The slag road is empty now. The ruts of heavy wagons still run east towards Emberforge, and up the crag road to the old foundry.',c:[back()]}:{t:'The Slag Road',x:PL.slag.d+' Tonight a convoy is coming: two covered wagons, a Choir knight riding ahead, foundry hands walking beside the wheels. Under the canvas something gleams like bronze.',c:[
  ['Ambush the convoy',()=>fight(['knight','hand','hand','cultbow','hand'],'snow','site',{q:'a2convoy',reward:35})],
  ['Trail the wagons to see where they go (Guile)',()=>{const r=check('guile',11);if(r.ok)outcome(r.s+' You shadow the wagons for a night. They do not go to Emberforge: they turn up the crag road to the old foundry, and unload bells, a dozen of them, by torchlight. A foreman checks a chalked schedule of pourings on the gate.'+gotClue('convoy','You know when they pour, and when the casting floor runs cold.'),'site');else{log(r.s+' A hand looks back and shouts.');fight(['knight','hand','hand','cultbow','hand'],'snow','site',{q:'a2convoy',reward:35})}}],
  back()]},

 /* the foundry: three stages */
 site_foundry:()=>{const st=S.flags.a2_fstage||0;
  if(st>=3)return {t:'The Old Foundry',x:'The furnaces are out. Snow drifts in through the casting hatch where the Founder escaped.',c:[back()]};
  if(st==0)return {t:'The Old Foundry',x:PL.foundry.d+' The gate is iron, and Choir knights walk the wall.'+(S.clue.tunnel?' The tunnel from the Old Workings comes up somewhere under the casting floor.':''),c:[
   ...(S.clue.tunnel?[['Come up through the tunnel from the Old Workings',()=>{S.flags.a2_fstage=1;keepProgress();outcome('You come up through a grating behind the casting pit. The gate and its knights are behind you.','site')}]]:[]),
   ...(S.flags.a2_key?[['Use the Guild key on the postern',()=>{S.flags.a2_fstage=1;keepProgress();outcome('Vane\u2019s key turns in the postern lock without a sound.','site')}]]:[]),
   ...(S.flags.haskDeal?[['Come in by river on Red Hask\u2019s barge',()=>{S.flags.a2_fstage=1;keepProgress();outcome('True to his bargain, Red Hask\u2019s men pole a barge up the warm river at midnight and set you down at the foundry\u2019s water-gate. "We\u2019re square," Hask\u2019s mate says.','site')}]]:[]),
   ...(S.flags.a2_ironArms?[['Storm the gate with the brotherhood',()=>fight(['knight','xbowman'],'castle','site',{q:'a2gate',reward:30})]]:[]),
   ['Storm the gate',()=>fight(['knight','xbowman','hand','knight','xbowman'],'castle','site',{q:'a2gate',reward:30})],
   back()]};
  if(st==1)return {t:'The casting floor',x:'Channels of molten bronze cut the floor into three, crossed by iron bridges. Standing in the channels burns. Between the furnaces stands the Clapper, a bell-golem of bronze taller than two men, and every time it tolls it shakes everyone near it.'+(S.clue.convoy?' You know the schedule: the furnaces are banked tonight, and the channels have gone cold.':' The bronze is running.'),c:[
   ['Fight the Clapper',()=>{fight(['clapper','hand','hand'],'foundry','site',{q:'a2floor',reward:40,boss:1});if(S.clue.convoy){S.combat.cool=1}}],
   back('Fall back for now')]};
  return {t:'The Founder\u2019s gallery',x:'Up an iron stair, a long gallery over the casting floor. At the far end an old man in a leather apron stands over a great mould of clay and wax, big as a house: the Founder, Master Corin Vell. "You broke my bells," he says mildly. "Bells can be cast again. This one cannot be broken."'+(fac('chapter')>=3&&!S.flags.a2_bless?' Canon Ivo has come up the stair behind you, uninvited.':''),c:[
   ...(fac('chapter')>=3&&!S.flags.a2_bless?[['Kneel for Canon Ivo\u2019s blessing',()=>{S.flags.a2_bless=1;S.party.forEach(c=>{c.hp=c.max;c.grace=c.gmax});outcome('Ivo blesses you in the Chapter\u2019s name. Every companion is healed and their grace restored.','site')}]]:[]),
   ['Take him',()=>fight(['founder','knight','cultbow'],'castle','ev:a2_end',{q:'a2gallery',reward:60,boss:1})],
   back('Fall back for now')]}},
 a2_end:()=>({t:'The Great Bell',x:`The Founder is gone, down the casting hatch, and by the time you reach the yard below a wagon train is already rolling out of the back gate into the snow. On the largest wagon, under oiled canvas, rides a bell mould bigger than a cottage. On the gallery desk you find his orders: <i>to be raised in the Drowned Cathedral beneath the lake, and rung at midwinter, over all the Marches</i>. The Great Bell is going home, to the land you thought you had saved.`,c:[
  ['Go after it',()=>{S.flags.a2_done=1;S.view='end';S.ended='act2';render()}]]})});

/* foundry and dungeon victories */
Object.assign(QWIN,{
 a2agent:()=>'',
 a2hall:(C,m)=>m+' You escape with nothing but bruises.',
 a2shaft:(C,m)=>{setFq('iron',2);facAdd('iron',2);facAdd('guild',-1);S.gold+=50;log('Quest done: The drowned shaft. 50 gold.');return m+' The shaft is clear. Maud Ferrow sends 50 gold and the thanks of the brotherhood. The Guild is not pleased the seal was broken. Ask at the brotherhood hall in Ironhall for their map of the Old Workings.'},
 a2strike:(C,m)=>{setFq('guild',2);facAdd('guild',2);S.gold+=80;log('Quest done: The Ironhall strike. 80 gold.');return m+' The picket breaks. The miners go back down at spear-point, cursing your names. Vane pays 80 gold and opens the Guild archive to you.'},
 a2w1:(C,m)=>{S.flags.a2_wroom=1;return m+' The gallery is clear.'},
 a2w3:(C,m)=>{S.flags.a2_wroom=3;return m+' Beyond the camp the new tunnel runs east, braced with Guild timber, and over its mouth someone has chalked a hammer over a closed eye.'+gotClue('tunnel','It runs under the fells all the way to the old foundry.')},
 a2convoy:(C,m)=>m+' Under the canvas: bells, a dozen of them, cast with the hammer and the closed eye, and a chalked schedule of pourings at "the old foundry".'+gotClue('convoy','You know when they pour, and when the casting floor runs cold.'),
 a2gate:(C,m)=>{S.flags.a2_fstage=1;return m+(S.flags.a2_ironArms?' The brotherhood\u2019s picks did the rest. The gate is yours.':' The gate is yours.')},
 a2floor:(C,m)=>{S.flags.a2_fstage=2;return 'The Clapper topples into its own channel with a sound like the end of the world, and the hands throw down their hammers. The iron stair to the Founder\u2019s gallery is open.'},
 a2gallery:(C,m)=>{S.flags.a2_fstage=3;S.gold+=0;return 'The knights are down, but the Founder has escaped through the casting hatch.'}});
/* gotClue returns HTML for event text; strip the tags for battle messages */

/* first visits to the faction towns, and quest hooks */
HOOKS.push(()=>{if(S.act!=2)return null;const l=S.loc;
 if(l=='iron'&&!S.flags.a2_met_iron)return 'a2_iron';
 if(l=='ember'&&!S.flags.a2_met_guild)return 'a2_guild';
 if(l=='iron'&&fq('guild')==1)return 'a2_strike';
 if(l=='cold'&&fq('iron')==1&&S.flags.a2_shaftWait!==S.visit)return 'a2_shaft';
 if(l=='ember'&&fq('chap')==1&&!S.flags.a2_psalter&&S.flags.a2_psWait!==S.visit){S.flags.a2_psWait=S.visit;return 'a2_psalter'}
 return null});

/* roads of the Fells */
Object.assign(ROAD,{
 f_snow:()=>({t:'Snow on the fells',x:'The snow comes down so thick you cannot see the cairns. To push on blind is dangerous; to wait costs a day.',c:[
  ['Push on (Vigour)',()=>{const r=statCheck('vig',10);if(!r.ok)S.party.forEach(c=>c.hp=Math.max(1,c.hp-4));outcome(r.s+(r.ok?' You keep the cairns in sight and lose no time.':' You blunder through drifts half the night. Everyone loses 4 health.'))}],
  ['Dig in and wait it out',()=>{passDays(1);outcome('You shelter in a shepherd\u2019s bothy for a day, eating into provisions.')}]]}),
 f_wraiths:()=>({t:'Wraiths at dusk',x:'As the light goes, grey shapes rise out of a blighted field beside the road and drift towards you, too fast for the dead.',c:[
  ['Fight',()=>fight(['wraith','wraith','wraith'],'snow','arrive',{flee:1})],
  ['Run for it (Guile)',()=>{const r=check('guile',10);if(r.ok)outcome(r.s+' You leave the road and lose them in the rocks.');else{log(r.s+' They are faster than you.');fight(['wraith','wraith','wraith'],'snow','arrive')}}]]}),
 f_miners:()=>({t:'Miners on the road',x:'A dozen miners walking to Ironhall, out of work and out of food, share your fire. One of them has a child on his shoulders.',c:[
  [`Share your provisions (${S.party.length})`,()=>{S.food-=S.party.length;facAdd('iron',1);repAdd(1);outcome('They eat, and sing you a mining song in thanks. Word of it will reach the brotherhood.')},S.food<S.party.length],
  ['Ask what they know',()=>{outcome(pick(['"The old foundry above Emberforge? Night shifts, good pay, and nobody comes home talking."','"There\u2019s a tunnel in the Old Workings the Choir uses. We hear their carts through the rock."','"Ashwraiths hate fire. Throw a flask and watch them burn."','"Guild wagons go up the slag road by night, heavy as sin."']))}],
  ['Move on',()=>arrive()]]}),
 f_knights:()=>({t:'A Choir patrol',x:'A knight in black harness, a chorister with a bell on a staff and a bowman block the road. "Pilgrims," says the chorister, "where are you bound?"',c:[
  ['Fight',()=>fight(['cult','knight','cultbow'],'snow','arrive',{flee:1})],
  ['Talk your way past (Speech)',()=>{const r=check('speech',11);if(r.ok)outcome(r.s+' You are pilgrims bound for St Wenna\u2019s, and very boring. They let you pass.');else{log(r.s+' The chorister rings his bell.');fight(['cult','knight','cultbow'],'snow','arrive')}}]]}),
 f_ore:()=>({t:'A seam of Fell ore',x:'Where a stream has cut the hillside, a seam of red Fell ore shows through the snow. Herbalists in the Fells brew it into salves.',c:[
  ['Dig some out (half a day)',()=>{addIng('ore',2);outcome('You fill a sack with two lumps of Fell ore.')}],
  ['Move on',()=>arrive()]]}),
 f_oda:Object.assign(()=>({t:'Oda over the mountains',x:'The pedlar Oda, of all people, is selling ribbons at a crossroads in the snow. "My honest friends!" she says. "I hear things, up here. The Guild keeps two sets of books. For forty gold I\u2019ll tell you which clerk keeps the second."',c:[
  ['Pay her (40 gold)',()=>{S.flags.met_f_oda=1;S.gold-=40;outcome('Oda leans close and names the clerk, and the page, and the cipher.'+gotClue('ledger'))},S.gold<40],
  ['Not now',()=>{S.flags.met_f_oda=1;arrive()}]]}),{ok:()=>S.flags.pedlar=='fair'&&!S.clue.ledger})});
ONCE.push('f_oda');

function fellsRumours(){const L=[];
 if(!S.clue.agent)L.push('An agent in a good coat buys miners\u2019 debts at the Lamp & Pick in Coldwater. The men he buys go to work at night and come back quiet.');
 if(!S.clue.ledger)L.push('Every bell cast in the Fells is written in the Guild\u2019s ledgers at Emberforge. Every one.');
 if(!S.clue.mark)L.push('The sisters at St Wenna\u2019s keep founders\u2019 rolls going back three hundred years.');
 if(!S.clue.convoy)L.push('Wagons go up the Slag Road by night, east of Ironhall, heavier than ore.');
 if(!S.clue.tunnel)L.push('The Old Workings, south of Ironhall, are older than the brotherhood. Lately there is smoke at the air-shafts.');
 L.push('Ash-wraiths hate fire. A fire flask burns them twice over.');
 L.push('Fell ore and silverleaf make a cinder salve that heals the whole company.');
 if(fq('iron')==0)L.push('Captain Ferrow at Ironhall pays well for work that needs doing.');
 L.push('The Clapper? A foundry tale. A bell that walks. They say its toll shakes your bones if you stand close.');
 return L}

/* end of Act 2 */
ENDS.act2=()=>`<div class="ev evg">${scene('a2_end')}<div class="evt"><h2 style="margin-top:0;font-size:44px">Act 2 complete</h2><p>The Founder\u2019s foundry is cold and his bells are broken, but the Great Bell is on its way to the Drowned Cathedral, to be rung at midwinter over all the Marches. Your company did it by day <b>${S.day}</b>, with ${clues()} of 5 clues.</p><p class="res">Your company, gear, wounds, bonds and standing carry on into Act 3.</p><div class="row" style="margin-top:14px">${typeof act3Start=='function'?'<button class="pri" data-a="act3">Act 3: the Great Bell</button>':''}<button data-a="build">Raise a new company</button></div></div></div>`;

/* Red Hask: a bargain instead of a killing */
{const _cave=EV.site_cave;EV.site_cave=()=>{if(S.q.hask==3&&S.flags.haskDeal)return {t:'Smugglers\u2019 Cave',x:'The lanterns still burn at night. Red Hask\u2019s men nod to you on the shingle and look the other way. Your bargain holds.',c:[back()]};const e=_cave();
 if(S.q.hask!=3&&e.c.length>=3)e.c.splice(e.c.length-1,0,['Offer Red Hask a bargain (Speech)',()=>{S.flags.haskTry=1;const r=check('speech',11);if(r.ok){const tk=S.q.hask>=1;S.q.hask=3;S.flags.haskDeal=1;S.gold+=30;if(tk)repAdd(-1,'west');log('Quest done: Red Hask, by a bargain.');outcome(r.s+` Hask hears you out with his axe across his knees. He stops selling to the Choir; you forget the cave. "And if you ever need a boat," he says, "or a river, ask for me." He pays you 30 gold for your trouble.${tk?' The harbour-reeve will not be pleased that you let him live.':''}`,'map')}else{log(r.s+' Hask laughs. "I\u2019ll take your purses instead."');fight(['chief','brig','archer','brig'],'cave','map',{q:'hask'})}},S.flags.haskTry]);return e}}

/* Greywater after the Cantor */
{const _ab=EV.site_abbey;EV.site_abbey=()=>S.won?{t:'Greywater Abbey',x:'Greywater is quiet now, its choir scattered and its last bell in pieces on the nave floor.'+(S.act>=2&&!S.flags.a2_crossed?' The Greymoot Pass climbs into the snow two days east.':''),c:[back()]}:_ab()}
