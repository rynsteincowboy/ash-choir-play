/* ---------- walk the company through town, and across the map ---------- */
/* the town square: tap a building to walk there and go in, or tap anywhere to stroll */
const TW={inn:{x:118,y:168,n:'Inn',ic:'\u{1F37A}'},market:{x:478,y:168,n:'Market',ic:'\u{1F6D2}'},shrine:{x:66,y:292,n:'Shrine',ic:'\u{1F56F}\ufe0f'},board:{x:420,y:282,n:'Notice board',ic:'\u{1F4DC}'},school:{x:300,y:150,n:'Masters',ic:'\u{1F393}'},gate:{x:300,y:382,n:'Leave town',ic:'\u{1F5FA}\ufe0f'},spot:{x:540,y:330,n:'',ic:'\u2757'}};
const twHash=s=>[...s].reduce((a,c)=>a*31+c.charCodeAt(0),7);
function twPal(){const r=rng(Math.abs(twHash(S.loc))%9999+1),roofs=['#7a3a2a','#4a5a6a','#6a4a2a','#5a3a4a','#3e5a3a'];return {roof:roofs[Math.floor(r()*roofs.length)],roof2:roofs[Math.floor(r()*roofs.length)],wall:['#cbbf9f','#b8a888','#d8cfb8'][Math.floor(r()*3)]}}
function twHouse(x,y,w,h,roof,wall,door){return `<g><rect x="${x-w/2+6}" y="${y-h+6}" width="${w}" height="${h}" fill="#000" opacity=".25"/><rect x="${x-w/2}" y="${y-h}" width="${w}" height="${h}" fill="${wall}"/><rect x="${x-w/2}" y="${y-h}" width="${w*.28}" height="${h}" fill="#fff" opacity=".08"/><path d="M${x-w/2-10} ${y-h+2}L${x} ${y-h-w*.42}L${x+w/2+10} ${y-h+2}z" fill="${roof}"/><path d="M${x} ${y-h-w*.42}L${x+w/2+10} ${y-h+2}H${x}z" fill="#000" opacity=".2"/>${door?`<path d="M${x-11} ${y}v-26a11 11 0 0 1 22 0v26z" fill="#3a2614"/>`:''}</g>`}
function twWin(x,y,lit){return `<rect x="${x-7}" y="${y-8}" width="14" height="14" fill="${lit?'#f0b45a':'#2a2620'}"/><path d="M${x} ${y-8}v14M${x-7} ${y-1}h14" stroke="#4a3a2a" stroke-width="1.5"/>`}
function twArt(sp){const P=twPal(),big=!!BIG[S.loc];let o=`<defs><radialGradient id="twpl" cx=".5" cy=".55" r=".6"><stop offset="0" stop-color="#b3a580"/><stop offset="1" stop-color="#8a7d5e"/></radialGradient><radialGradient id="twgl"><stop offset="0" stop-color="#ffd27a" stop-opacity=".75"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient></defs>`;
 o+=`<rect width="600" height="400" fill="#4f6b3e"/><path d="M0 0h600v120H0z" fill="#3e5a32"/><ellipse cx="300" cy="270" rx="290" ry="150" fill="url(#twpl)"/>`;
 const r=rng(Math.abs(twHash(S.loc))%999+3);for(let i=0;i<160;i++){const a=r()*6.28,d=Math.sqrt(r()),x=300+Math.cos(a)*d*270,y=270+Math.sin(a)*d*135;o+=`<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${(5+r()*5).toFixed(1)}" ry="${(3+r()*2).toFixed(1)}" fill="#000" opacity="${(.04+r()*.06).toFixed(2)}"/>`}
 o+=`<path d="M300 400V320" stroke="#a89a74" stroke-width="70"/>`;
 for(const [x,y] of [[30,40],[90,20],[560,30],[520,60],[20,120],[585,120]])o+=`<circle cx="${x}" cy="${y}" r="26" fill="#2e4a28"/><circle cx="${x-8}" cy="${y-8}" r="14" fill="#3e5e34"/>`;
 /* inn */o+=twHouse(118,168,150,96,P.roof,P.wall,1)+twWin(76,120,1)+twWin(160,120,1)+twWin(76,150,1)+twWin(160,150,1)+`<path d="M178 96h26" stroke="#3a2614" stroke-width="4"/><rect x="190" y="98" width="22" height="18" rx="3" fill="#6b4a2b"/><text x="201" y="112" font-size="12" text-anchor="middle">\u{1F37A}</text>`;
 /* market */o+=[[420,'#e2452f'],[478,'#2e5a8a'],[536,'#d9a441']].map(([x,c])=>`<rect x="${x-26}" y="120" width="52" height="48" fill="#6b4a2b"/><path d="M${x-32} 124l6-24h52l6 24z" fill="${c}"/>${[0,1,2].map(i=>`<path d="M${x-26+i*18} 100l-3 24h10z" fill="#efe6d3" opacity=".8"/>`).join('')}<rect x="${x-24}" y="146" width="48" height="10" fill="#8a5e36"/><circle cx="${x-12}" cy="143" r="5" fill="#c9a441"/><circle cx="${x+2}" cy="143" r="5" fill="#8b1e14"/><circle cx="${x+14}" cy="143" r="5" fill="#5fb36b"/>`).join('');
 /* shrine */o+=`<rect x="34" y="236" width="64" height="58" fill="#d8cfb8"/><path d="M28 238L66 206L104 238z" fill="${P.roof2}"/><path d="M58 206v-30h16v30" fill="#d8cfb8"/><path d="M52 178L66 160L80 178z" fill="${P.roof2}"/><path d="M66 150v12M61 155h10" stroke="#d6b36f" stroke-width="3"/><path d="M57 294v-22a9 9 0 0 1 18 0v22z" fill="#3a2614"/><circle cx="66" cy="252" r="7" fill="#7f9ccf"/>`;
 /* notice board */o+=`<path d="M396 284v-46M444 284v-46" stroke="#4a3020" stroke-width="6"/><rect x="390" y="224" width="60" height="40" fill="#8a5e36" stroke="#4a3020" stroke-width="3"/><path d="M386 226l34-14l34 14z" fill="#5a3a20"/><rect x="398" y="230" width="16" height="20" fill="#efe6d3"/><rect x="418" y="232" width="14" height="16" fill="#efe6d3"/><rect x="434" y="229" width="11" height="22" fill="#e8dcc0"/>`;
 /* masters' hall in big towns */if(big)o+=`<rect x="236" y="70" width="128" height="80" fill="#cbbf9f"/><path d="M226 72L300 38L374 72z" fill="${P.roof}"/>${[250,280,320,350].map(x=>`<rect x="${x-5}" y="80" width="10" height="70" fill="#e8dcc0"/>`).join('')}<path d="M289 150v-28a11 11 0 0 1 22 0v28z" fill="#3a2614"/>`;
 else o+=twHouse(300,130,90,60,P.roof2,P.wall,0)+twWin(280,100,0)+twWin(320,100,1);
 /* well */o+=`<ellipse cx="290" cy="262" rx="26" ry="12" fill="#6d6a62"/><ellipse cx="290" cy="258" rx="20" ry="8" fill="#1a2a2a"/><path d="M268 258v-34M312 258v-34" stroke="#4a3020" stroke-width="4"/><path d="M262 226L290 210L318 226z" fill="${P.roof2}"/>`;
 /* gate */o+=`<path d="M232 400v-62h20v62zM348 400v-62h20v62z" fill="#8a8676"/><path d="M228 340l14-14l14 14zM344 340l14-14l14 14z" fill="${P.roof}"/>`;
 if(sp&&sp.length)o+=`<path d="M540 336v-40" stroke="#4a3020" stroke-width="5"/><path d="M516 296h52l10 10l-10 10h-52z" fill="#8a5e36"/><text x="542" y="311" font-size="13" text-anchor="middle" fill="#efe6d3">\u2757</text>`;
 return o}
function twLabel(k,t,hl){const d=TW[k];const w=Math.max(70,t.length*9+34),y=k=='gate'?352:d.y+20;return `<g class="twl${hl?" hl":""}" data-tw="${k}">${hl?`<circle cx="${d.x}" cy="${d.y-10}" r="58" fill="url(#twgl)"><animate attributeName="r" values="44;62;44" dur="1.6s" repeatCount="indefinite"/></circle>`:''}<rect x="${d.x-w/2}" y="${y-14}" width="${w}" height="28" rx="14" fill="${hl?'#ffd27a':'rgba(11,23,22,.85)'}" stroke="${hl?'#fff2c9':'#d6b36f'}" stroke-width="1.5"/><text x="${d.x}" y="${y+6}" font-size="16" font-weight="700" text-anchor="middle" fill="${hl?'#1a1410':'#efe6d3'}">${d.ic} ${t}${hl?' \u{1F448}':''}</text></g>`}
function twCompany(){const p=S.tpos||{x:300,y:350};return `<g id="tco" transform="translate(${p.x.toFixed(0)} ${p.y.toFixed(0)})" pointer-events="none">${S.party.map((c,i)=>`<g transform="translate(${(i%2?12:-12)+(i>1?-5:5)} ${i>1?10:-5})"><g class="twf">${fig(0,0,.9,PCOL[i]||'#888',{head:'#d9b08a'})}</g></g>`).join('')}</g>`}
const TWMAP={rest:'inn',inn:'inn',food:'market',market:'market',bounty:'board',cbask:'board',acceptq:'board',board:'board',map:'gate'};
function twTarget(){const T=townTargets(S.flags.tipBoard);for(const t of T){const m=t.match(/data-a="(\w+)"(?: data-v="(\w+)")?/);if(!m)continue;const k=TWMAP[m[2]||m[1]]||TWMAP[m[1]];if(k)return k}return null}
function twScene(){const p=PL[S.loc],sp=p.spots?p.spots():[],hl=twTarget(),ks=['inn','market','shrine','board',...(BIG[S.loc]?['school']:[]),'gate',...(sp.length?['spot']:[])];
 return `<div class="tw"><svg id="twsvg" viewBox="0 0 600 400" role="img" aria-label="The town square. Tap a building to walk there.">${twArt(sp)}${ks.filter(k=>k!='spot'||sp.length).map(k=>twLabel(k,k=='spot'?sp[0][1]:TW[k].n,k==hl)).join('')}${twCompany()}</svg></div>`}
/* walking */
let TWW=null;
function twWalk(to,done){const g=document.getElementById('tco');S.tpos=S.tpos||{x:300,y:350};if(!g){S.tpos={...to};if(done)done();return}
 if(TWW)cancelAnimationFrame(TWW.raf);const from={...S.tpos},d=Math.hypot(to.x-from.x,to.y-from.y),dur=Math.max(250,d/260*1000),t0=performance.now();g.classList.add('walking');
 const tick=now=>{const k=Math.min(1,(now-t0)/dur),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;S.tpos={x:from.x+(to.x-from.x)*e,y:from.y+(to.y-from.y)*e};g.setAttribute('transform',`translate(${S.tpos.x.toFixed(1)} ${S.tpos.y.toFixed(1)})`);
  if(k<1)TWW.raf=requestAnimationFrame(tick);else{g.classList.remove('walking');TWW=null;if(done)done()}};TWW={raf:requestAnimationFrame(tick)}}
function twGo(k){const d=TW[k];const door={x:d.x,y:(k=='gate'?392:d.y+46)};twWalk(door,()=>{S.twFrom=k;if(k=='gate'){A.map()}else if(k=='spot'){const sp=PL[S.loc].spots();if(sp.length)A.spot(sp[0][0])}else A.tab(k)})}
document.addEventListener('click',e=>{const sv=e.target.closest('#twsvg');if(!sv)return;const l=e.target.closest('[data-tw]');if(l){twGo(l.dataset.tw);return}
 const pt=sv.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;const q=pt.matrixTransform(sv.getScreenCTM().inverse());twWalk({x:Math.max(30,Math.min(570,q.x)),y:Math.max(190,Math.min(385,q.y))})});
/* hook it into the town screen */
{const _vt=vTown;vTown=function(){let h=_vt();const tab=S.town||'home';
 h=h.replace(/You are in <b>([^<]*)<\/b>\. The buttons below are places in town\. <b>Leave town<\/b> opens the map\./,(m,n)=>`You are in <b>${n}</b>. ${TOUCH?'Tap':'Click'} a building to walk there, or anywhere to stroll.`);
 if(tab=='home'){const i=h.indexOf('<div class="tban">');if(i>=0){const j=h.indexOf('</h2></div>',i);if(j>0)h=h.slice(0,i)+twScene()+h.slice(j+11)}else h=twScene()+h;
  h=h.replace('<div class="tabs">','<div class="tabs twtabs"><span class="mute small">Or jump to:</span>').replace(/<button data-focus="1"/g,'<button')}
 else{const nm=(TW[tab]||{}).n||'';h=h.replace('<div class="tabs">',`<div class="row twback"><button class="pri" data-a="twhome">\u2b05 Back to the square</button><span class="twhere">${(TW[tab]||{}).ic||''} ${nm}</span></div><div class="tabs twtabs">`)}
 return h}}
A.twhome=()=>{const k=S.town;S.town='home';const d=TW[k];if(d)S.tpos={x:d.x,y:d.y+46};render()};
/* arriving in town puts the company at the gate */
{const _a=arrive;arrive=function(...a){const r=_a(...a);S.tpos={x:300,y:378};S.town=S.town||'home';return r}}

/* ---------- the company token on the map, and walking it along the road ---------- */
function mapTok(x,y){return `<g id="mtok" transform="translate(${x} ${y})" pointer-events="none"><circle r="20" fill="#0b1716" stroke="#ffd27a" stroke-width="3"/>${PCOL.slice(0,S.party.length).map((c,i)=>`<circle cx="${[-7,7,-7,7][i]}" cy="${[-7,-7,7,7][i]}" r="6" fill="${c}" stroke="#0b1716" stroke-width="1.5"/>`).join('')}</g>`}
{const _vm=vMap;vMap=function(){let h=_vm();const p=PL[S.loc];if(!p)return h;const i=h.indexOf('<svg id="map"');if(i<0)return h;const j=h.indexOf('</svg>',i);
 const tx=p.x+(p.x>900?-34:34),ty=p.y+4;return h.slice(0,j)+mapTok(tx,ty)+h.slice(j)}}
let MAPW=false;
{const _s=A.set;A.set=v=>{if(MAPW)return;const g=document.getElementById('mtok'),a=PL[S.loc],b=PL[v];if(!g||!a||!b||!nb(S.loc).some(n=>n.to==v)){_s(v);return}
 MAPW=true;const r=nb(S.loc).find(n=>n.to==v),dur=Math.min(2200,700+r.d*450),t0=performance.now(),ax=a.x+(a.x>900?-34:34),ay=a.y+4,bx=b.x+(b.x>900?-34:34),by=b.y+4;
 document.querySelectorAll('[data-a=set]').forEach(x=>x.disabled=true);
 const tick=now=>{const k=Math.min(1,(now-t0)/dur),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2,hop=Math.abs(Math.sin(k*Math.PI*r.d*3))*6;g.setAttribute('transform',`translate(${(ax+(bx-ax)*e).toFixed(1)} ${(ay+(by-ay)*e-hop).toFixed(1)})`);
  if(k<1)requestAnimationFrame(tick);else{MAPW=false;_s(v)}};requestAnimationFrame(tick)}}
