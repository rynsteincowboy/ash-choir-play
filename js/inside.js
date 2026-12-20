/* ---------- stage 3: walk inside places. The market is a street of stalls, and each floor of Hollin Keep is a room you walk across ---------- */
function iwLabel(key,x,y,t,hl,dim){const w=Math.max(80,t.length*10.2+34);return `<g class="twl iwl${hl?' hl':''}${dim?' dim':''}" data-iw="${key}">${hl?`<circle cx="${x}" cy="${y-30}" r="56" fill="url(#twgl)"><animate attributeName="r" values="42;60;42" dur="1.6s" repeatCount="indefinite"/></circle>`:''}<rect x="${(x-w/2).toFixed(0)}" y="${y-16}" width="${w.toFixed(0)}" height="32" rx="16" fill="${hl?'#ffd27a':'rgba(11,23,22,.86)'}" stroke="${hl?'#fff2c9':dim?'#6b6250':'#d6b36f'}" stroke-width="1.5"/><text x="${x}" y="${y+6}" font-size="18" font-weight="700" text-anchor="middle" fill="${hl?'#1a1410':dim?'#a89f8a':'#efe6d3'}">${t}${hl?' \u{1F448}':''}</text></g>`}
const IWGL=`<defs><radialGradient id="twgl"><stop offset="0" stop-color="#ffd27a" stop-opacity=".75"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient><radialGradient id="iwtl"><stop offset="0" stop-color="#ffb04a" stop-opacity=".45"/><stop offset="1" stop-color="#ffb04a" stop-opacity="0"/></radialGradient></defs>`;
/* where the company stands: one remembered spot per place */
function iwPos(key,start){if(S.tposK!=key){S.tposK=key;S.tpos={...start}}return S.tpos}
const IWS={};/* spot key -> {x,y,go} for the scene on screen */
function iwScene(key,vb,art,spots,start,label){const p=iwPos(key,start);for(const k in IWS)delete IWS[k];spots.forEach(s=>IWS[s.k]=s);
 return `<div class="tw iw"><svg id="iwsvg" viewBox="0 0 ${vb[0]} ${vb[1]}" role="img" aria-label="${label}">${IWGL}${art}<g id="tco" transform="translate(${p.x.toFixed(0)} ${p.y.toFixed(0)})" pointer-events="none">${S.party.map((c,i)=>`<g transform="translate(${(i%2?12:-12)+(i>1?-5:5)} ${i>1?10:-5})"><g class="twf">${fig(0,0,.9,PCOL[i]||'#888',{head:'#d9b08a'})}</g></g>`).join('')}</g>${spots.map(s=>iwLabel(s.k,s.lx??s.x,s.ly??s.y-46,s.t,s.hl,s.dim)).join('')}</svg></div>`}
let IWB=false;
document.addEventListener('click',e=>{const sv=e.target.closest('#iwsvg');if(!sv||IWB)return;const l=e.target.closest('[data-iw]');
 const pt=sv.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;const q=pt.matrixTransform(sv.getScreenCTM().inverse());
 if(l&&IWS[l.dataset.iw]){const s=IWS[l.dataset.iw];IWB=true;twWalk({x:s.x,y:s.y},()=>{IWB=false;s.go()});return}
 const vb=sv.viewBox.baseVal;twWalk({x:Math.max(30,Math.min(vb.width-30,q.x)),y:Math.max(vb.height*.5,Math.min(vb.height-12,q.y))})});

/* ---------- the market street ---------- */
const STALL={smith:{n:'Smith',ic:'\u2694\ufe0f',x:110,y:300},armour:{n:'Armourer',ic:'\u{1F6E1}\ufe0f',x:250,y:262},herbs:{n:'Food & herbs',ic:'\u{1F35E}',x:400,y:262},pack:{n:'Sell loot',ic:'\u{1F392}',x:515,y:300}};
function mkArt(){const P=twPal(),r=rng(Math.abs(twHash(S.loc+'mk'))%999+5);let o=`<rect width="600" height="400" fill="#3e5a32"/>`;
 /* houses behind */for(let i=0;i<7;i++){const x=i*95-10,h=70+r()*40;o+=`<rect x="${x}" y="${120-h}" width="92" height="${h+30}" fill="${[P.wall,'#b8a888','#c9b994'][i%3]}"/><path d="M${x-6} ${122-h}L${x+46} ${78-h}L${x+98} ${122-h}z" fill="${i%2?P.roof:P.roof2}"/>${twWin(x+28,150-h+20,r()>.5)}${twWin(x+64,150-h+20,r()>.6)}`}
 o+=`<rect y="140" width="600" height="260" fill="#9c8f6c"/>`;for(let i=0;i<220;i++){const x=r()*600,y=145+r()*255;o+=`<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${(6+r()*6).toFixed(1)}" ry="${(3+r()*2).toFixed(1)}" fill="#000" opacity="${(.04+r()*.07).toFixed(2)}"/>`}
 const awn=(x,y,c,w=110)=>`<rect x="${x-w/2+6}" y="${y-60}" width="6" height="64" fill="#4a3020"/><rect x="${x+w/2-12}" y="${y-60}" width="6" height="64" fill="#4a3020"/><path d="M${x-w/2-6} ${y-56}l10-34h${w-8}l10 34z" fill="${c}"/>${[0,1,2,3].map(i=>`<path d="M${x-w/2+6+i*w/4} ${y-90}l-4 34h${w/8}z" fill="#efe6d3" opacity=".75"/>`).join('')}<rect x="${x-w/2}" y="${y-22}" width="${w}" height="22" fill="#6b4a2b"/><rect x="${x-w/2}" y="${y-24}" width="${w}" height="6" fill="#8a5e36"/>`;
 /* smith: forge, anvil, blades */o+=awn(110,250,'#5a5a5a')+`<rect x="40" y="200" width="40" height="30" fill="#3a3632"/><ellipse cx="60" cy="202" rx="16" ry="6" fill="#ff8a3a"><animate attributeName="opacity" values=".7;1;.7" dur="1.3s" repeatCount="indefinite"/></ellipse><path d="M118 228h40l-6-10h-28zM128 236h20v-8h-20z" fill="#2a2a2e"/>${[0,1,2].map(i=>`<path d="M${92+i*10} 222v-40" stroke="#cfd6dc" stroke-width="3"/><path d="M${88+i*10} 206h8" stroke="#6b4a2b" stroke-width="3"/>`).join('')}`;
 /* armourer: mail on a stand, shields */o+=awn(250,212,'#2e5a8a')+`<path d="M222 190h20l4 26h-28z" fill="#8a9298"/><path d="M226 190l6-8l6 8" stroke="#8a9298" stroke-width="3" fill="none"/>${[[262,'#8b1e14'],[284,'#d9a441']].map(([x,c])=>`<path d="M${x-9} 176h18v12q0 12-9 16q-9-4-9-16z" fill="${c}" stroke="#2a2119" stroke-width="2"/>`).join('')}`;
 /* food and herbs: baskets, bread, sacks */o+=awn(400,212,'#5f8a3a')+[[372,'#5fb36b'],[392,'#c9a441'],[412,'#8b1e14'],[432,'#a07a4a']].map(([x,c])=>`<ellipse cx="${x}" cy="188" rx="10" ry="5" fill="#6b4a2b"/><circle cx="${x-3}" cy="184" r="4" fill="${c}"/><circle cx="${x+3}" cy="183" r="4" fill="${c}"/>`).join('')+`<path d="M436 212q-6-26 10-30q16 4 10 30z" fill="#c9b994"/><path d="M350 212q-4-20 8-22q12 2 8 22z" fill="#b8a888"/>`;
 /* rag-and-bone cart for selling loot */o+=`<rect x="470" y="236" width="104" height="34" fill="#6b4a2b"/><circle cx="488" cy="276" r="14" fill="none" stroke="#3a2614" stroke-width="5"/><circle cx="556" cy="276" r="14" fill="none" stroke="#3a2614" stroke-width="5"/><path d="M480 236l8-20h22l6 20zM516 236l10-28l14 6l-4 22zM544 236q8-22 22-12v12z" fill="#7a6a52"/><path d="M574 250h22" stroke="#4a3020" stroke-width="5"/>`;
 /* folk at the stalls */o+=fig(150,214,.85,'#5a3a2a',{head:'#c9a27a'})+fig(290,182,.8,'#3a4a6a',{head:'#d9b08a',hair:'#3a2614'})+fig(450,182,.8,'#6a5a2a',{head:'#d9b08a',hood:1})+fig(590,232,.8,'#4a4a3a',{head:'#c9a27a'});
 /* the way back to the square */o+=`<path d="M262 400v-40h76v40" fill="#7d7a70"/>`;
 return o}
function mkScene(){const hl=S.stall?null:(townTargets(S.flags.tipBoard).includes('data-a="food"')?'herbs':null);
 const LX={armour:222,herbs:420},sp=Object.entries(STALL).map(([k,s])=>({k:'st_'+k,x:s.x,y:s.y+44,lx:LX[k]||s.x,ly:s.y-6,t:`${s.ic} ${s.n}`,hl:k==hl||k==S.stall,go:()=>{S.stall=k;render()}}));
 sp.push({k:'st_out',x:300,y:386,lx:300,ly:382,t:'\u2b05 The square',go:()=>A.twhome()});
 return iwScene('mk:'+S.loc,[600,400],mkArt(),sp,{x:300,y:340},'The market. Tap a stall to walk up to it.')}
const stallOf=h3=>{const t=h3.replace(/<[^>]+>/g,'');return /Arms|Master/.test(t)?'smith':/Armour/.test(t)?'armour':/Herbs|provisions/.test(t)?'herbs':/pack/i.test(t)?'pack':null};
{const _at=A.tab;A.tab=v=>{if(v=='market'&&S.town!='market')S.stall=null;_at(v)}}
{const _th=A.twhome;A.twhome=()=>{if(S.town=='market')S.stall=null;_th()}}
A.stall=v=>{S.stall=v||null;render()};
{const _vt=vTown;vTown=function(){let h=_vt();if((S.town||'home')!='market'||rep()<=-2)return h;
 const i=h.indexOf('<div class="tban">');if(i>=0){const j=h.indexOf('</h2></div>',i);if(j>0)h=h.slice(0,i)+mkScene()+h.slice(j+11)}
 const a=h.indexOf('<p>Outfitting:');if(a<0)return h;const end=h.lastIndexOf('</div>');const body=h.slice(a,end);const segs=body.split(/(?=<h3)/);const head=segs.shift();
 const st=S.stall,pick=segs.filter(s=>stallOf(s.slice(0,s.indexOf('</h3>')))==st);let out;
 const sbtn=k=>`<button class="${st==k?'on':''}" data-a="stall" data-v="${k}">${STALL[k].ic} ${STALL[k].n}</button>`;
 const nav=`<div class="row stallnav"><span class="mute small">Stalls:</span>${Object.keys(STALL).map(sbtn).join('')}</div>`;
 if(!st)out=`<p><b>Walk up to a stall</b> to see what it sells. The smith has weapons, the armourer has armour, and you buy provisions at the food stall.</p>`+nav;
 else{const s=STALL[st];out=`<h3 style="margin-top:0">${s.ic} ${s.n}</h3>`+(st=='smith'||st=='armour'||st=='pack'?head:'')+(pick.length?pick.map(x=>x.replace(/^<h3[^>]*>[\s\S]*?<\/h3>/,'')).join(''):`<p class="mute">You have nothing to sell. When you beat people in a fight, they sometimes drop gear. It goes in your pack \u{1F392}, and you can sell it here.</p>`)+nav}
 return h.slice(0,a)+out+h.slice(end)}}

/* ---------- Hollin Keep: walk across each floor to a door or a stair ---------- */
const KFLR={0:'kp_bailey',1:'kp_up1',2:'kp_up2','-1':'kp_dn1','-2':'kp_dn2'};
function kfArt(f){const r=rng(40+f*7);let o='';const dark=f<0;
 if(f==0){o+=`<rect width="600" height="380" fill="#3a4a5a"/><path d="M0 0h600v150H0z" fill="#6d6a62"/>${[...Array(15)].map((_,i)=>`<rect x="${i*42}" y="0" width="26" height="22" fill="#3a4a5a"/>`).join('')}<path d="M0 148h600" stroke="#4a4740" stroke-width="6"/><rect y="150" width="600" height="230" fill="#5a4a32"/>`;
  for(let i=0;i<120;i++)o+=`<ellipse cx="${(r()*600).toFixed(0)}" cy="${(160+r()*220).toFixed(0)}" rx="${(4+r()*10).toFixed(0)}" ry="${(2+r()*3).toFixed(0)}" fill="${r()>.5?'#3e3222':'#c9b98a'}" opacity=".35"/>`;
  o+=`<rect x="140" y="78" width="120" height="74" fill="#8a7d64"/><path d="M130 82L200 44L270 82z" fill="#5a3a2a"/><path d="M188 98h24v14h-24z" fill="#ffb04a" opacity=".8"/><path d="M380 84h140v68h-140z" fill="#7a5a3a"/><path d="M372 88l78-34l78 34z" fill="#4a3a2a"/><path d="M400 152v-38h36v38M460 152v-38h36v38" fill="#2a1a10"/>`}
 else{const wall=dark?'#2a2622':'#6d6a62',floor=dark?'#1e1a16':f==1?'#6b4a2b':'#5e5a52';o+=`<rect width="600" height="380" fill="${wall}"/>`;
  for(let y=0;y<150;y+=22)for(let x=(y/22%2)*30-30;x<600;x+=60)o+=`<rect x="${x}" y="${y}" width="58" height="20" fill="#000" opacity="${(.05+r()*.08).toFixed(2)}"/>`;
  o+=`<rect y="150" width="600" height="230" fill="${floor}"/>`;
  if(f==1)for(let i=0;i<12;i++)o+=`<path d="M0 ${160+i*20}h600" stroke="#4a3020" stroke-width="2" opacity=".6"/>`;else for(let i=0;i<70;i++)o+=`<rect x="${(r()*600).toFixed(0)}" y="${(155+r()*220).toFixed(0)}" width="${(20+r()*30).toFixed(0)}" height="${(10+r()*10).toFixed(0)}" fill="#000" opacity="${(.06+r()*.08).toFixed(2)}"/>`;
  if(f==1)o+=`<path d="M150 30v70l30 -12l30 12v-70z" fill="#8b1e14"/><path d="M390 30v70l30 -12l30 12v-70z" fill="#8b1e14"/><rect x="40" y="170" width="520" height="8" fill="#3a2614" opacity=".5"/>`;
  if(f==2)o+=`<rect x="250" y="150" width="100" height="230" fill="#7a1e18" opacity=".7"/><path d="M250 150v230M350 150v230" stroke="#d6b36f" stroke-width="3" opacity=".6"/>`;
  if(f==-1)o+=[[130,300],[160,320],[470,310],[500,290],[440,330]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="22" ry="26" fill="#5a3a20"/><path d="M${x-22} ${y-8}h44M${x-22} ${y+8}h44" stroke="#2a1a10" stroke-width="3"/>`).join('')+`<rect x="250" y="200" width="100" height="40" fill="#8a7d5e" opacity=".7"/>`;
  if(f==-2)o+=`<rect x="40" y="168" width="200" height="10" fill="#111"/>${[0,1,2,3,4,5,6,7,8].map(i=>`<path d="M${50+i*22} 60v110" stroke="#3a3632" stroke-width="5"/>`).join('')}<rect x="400" y="250" width="120" height="44" fill="#4a4740"/><rect x="400" y="246" width="120" height="8" fill="#6d6a62"/><path d="M450 262h20M460 256v16" stroke="#8a8676" stroke-width="3"/>`;
  /* torches on the wall */o+=[90,510].map(x=>`<circle cx="${x}" cy="96" r="70" fill="url(#iwtl)"/><path d="M${x} 110v-18" stroke="#4a3020" stroke-width="5"/><path d="M${x} 92q-8-10 0-22q8 12 0 22z" fill="#ffb04a"><animate attributeName="opacity" values=".7;1;.8" dur=".9s" repeatCount="indefinite"/></path>`).join('')}
 return o}
const KSH={kp_hall:'Hall',kp_steward:'Steward',kp_solar:'Solar',kp_cellar:'Cellar',kp_under:'Granary',kp_cells:'Cells',kp_crypt:'Crypt',kp_chapel:'Chapel',kp_armoury:'Armoury',kp_kitchen:'Kitchen',kp_stables:'Stables'};
const kDoor=(x,y=150,w=56,h=88)=>kArch(x-w/2,y,w,h);
function kfScene(f){const ev=curEvent();if(!ev||!ev.c)return '';const rooms=Object.keys(KROOM).filter(r=>KROOM[r]==f),n=rooms.length,xs=n==1?[300]:n==2?[210,390]:[150,300,450];
 let art=kfArt(f),sp=[];
 ev.c.forEach((c,i)=>{const L=c[0],go=()=>A.ch(i);if(c[2])return;
  const r=rooms.find(r=>L.startsWith(KIC[r]));if(r){const x=xs[rooms.indexOf(r)];if(f!=0)art+=kDoor(x);sp.push({k:'c'+i,x:f==0?(r=='kp_kitchen'?200:450):x,y:f==0?178:178,lx:f==0?(r=='kp_kitchen'?200:450):x,ly:f==0?60:40,t:`${KIC[r]} ${KSH[r]||KRN[r]}${kDone(r)?' \u2713':''}`,dim:kDone(r),go});return}
  if(L.startsWith('\u2b06')){art+=`<g>${[0,1,2,3,4,5].map(j=>`<rect x="${520+j*6}" y="${250-j*22}" width="${80-j*6}" height="22" fill="${j%2?'#8a8676':'#7d7a70'}"/>`).join('')}</g>`;sp.push({k:'c'+i,x:540,y:280,lx:530,ly:220,t:`\u2b06 Up${KP().seen[f+1]?'':' \u{1F525}'}`,go});return}
  if(L.startsWith('\u2b07')){art+=`<path d="M20 330h110l-14-60h-82z" fill="#0b0908"/>${[0,1,2].map(j=>`<path d="M${34+j*8} ${290+j*14}h${70-j*16}" stroke="#4a4740" stroke-width="5"/>`).join('')}`;sp.push({k:'c'+i,x:76,y:316,lx:76,ly:250,t:`\u2b07 Down${KP().seen[f-1]?'':' \u{1F525}'}`,go});return}
  if(/^Leave the keep/.test(L)){art+=`<path d="M250 380v-26h100v26" fill="#2a2622"/>`;sp.push({k:'c'+i,x:300,y:372,lx:300,ly:340,t:'\u{1F5FA}\ufe0f Leave',go})}});
 return iwScene('kf:'+f,[600,380],art,sp,{x:300,y:300},'A floor of the keep. Tap a door or a stair to walk there.')}
{const _sc=scene;scene=function(id){if(S.view=='event'&&S.event&&S.event.id==id&&!S.event.res&&!(S.event.roll&&!S.event.roll.done)){for(const f in KFLR)if(KFLR[f]==id&&KP().fl==+f)return kfScene(+f)}return _sc(id)}}
/* the hint and the rest of the text follow suit */
{const _ve=vEvent;vEvent=function(){let h=_ve();if(h.includes('id="iwsvg"')&&S.event&&Object.values(KFLR).includes(S.event.id))h=h.replace('<div class="choices">','<p class="mute small iwor">Walk to a door or a stair on the picture, or tap here:</p><div class="choices">');return h}}
A.gopack=()=>{S.town='market';S.stall='pack';render()};
