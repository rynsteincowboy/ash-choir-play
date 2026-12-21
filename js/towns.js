/* ---------- v2.01: every town looks like itself ----------
   Each town square gets its own backdrop, ground, paving, building style, trees, props and weather.
   Buildings stay in the same places, so the clickable spots and labels do not move. */
const TL={
 harrow:{gr:'#6b6a3c',plz:['#b39a6c','#7f6846'],pave:'dirt',wall:'#dccdaa',beam:1,roof:'#a8843e',roof2:'#8a6a30',rk:'thatch',tree:'dead',awn:['#9a5a2a','#6a7a3a','#c99a3a'],
  far:()=>{let o=`<rect width="600" height="120" fill="#9a8f6a"/><path d="M0 0h600v34H0z" fill="#b9aa88"/>`;
   /* rolling fields, some striped gold, some black with blight */
   o+=`<path d="M0 40q150-18 300 0t300 0v80H0z" fill="#8a7a3e"/>`;
   for(let i=0;i<9;i++){const x=i*70-10,c=[1,4,6].includes(i)?'#2e2a22':'#c9a548';o+=`<path d="M${x} ${52+(i%3)*4}l70-4v70l-70 4z" fill="${c}" opacity="${c=='#2e2a22'?.75:.8}"/>`;for(let j=0;j<5;j++)o+=`<path d="M${x+4} ${60+j*12+(i%3)*4}l62-3" stroke="${c=='#2e2a22'?'#1a1712':'#a8862e'}" stroke-width="1.5"/>`}
   o+=`<path d="M70 60h60V36l-30-16-30 16z" fill="#7a4a28"/><path d="M64 38l36-22 36 22" stroke="#4a2a14" stroke-width="5" fill="none"/><rect x="92" y="44" width="16" height="16" fill="#2a1a0e"/>`;
   o+=`<path d="M200 58h48V40l-24-12-24 12z" fill="#8a5a30"/><path d="M196 42l28-17 28 17" stroke="#4a2a14" stroke-width="4" fill="none"/>`;
   return o},
  side:()=>`${[[150,366],[196,380],[440,372]].map(([x,y])=>`<g><ellipse cx="${x}" cy="${y+10}" rx="22" ry="5" fill="#000" opacity=".2"/><rect x="${x-20}" y="${y-14}" width="40" height="24" rx="6" fill="#c9a548"/>${[0,1,2].map(i=>`<path d="M${x-18} ${y-8+i*7}h36" stroke="#9a7a2a" stroke-width="1.5"/>`).join('')}</g>`).join('')}
   <g><path d="M560 300v-56M596 300v-56M556 250h44" stroke="#4a3020" stroke-width="4"/>${[[566,'#8a5a3a'],[584,'#6a4028']].map(([x,c])=>`<path d="M${x-8} 252h16l-2 34h-12z" fill="${c}"/>`).join('')}</g>`,
  amb:()=>{let o='';for(let i=0;i<14;i++){const x=(i*47)%600,d=6+(i%5)*1.7;o+=`<circle cx="${x}" cy="-6" r="${1.4+(i%3)*.5}" fill="#3a3632" opacity=".55"><animate attributeName="cy" values="-6;406" dur="${d}s" begin="-${(i*1.3)%d}s" repeatCount="indefinite"/><animate attributeName="cx" values="${x};${x+30};${x-10}" dur="${d}s" begin="-${(i*1.3)%d}s" repeatCount="indefinite"/></circle>`}return o},
  tint:['#c08040',.07]},
 mill:{gr:'#4c7a3c',plz:['#cdbf98','#9c8e6a'],pave:'flour',wall:'#e2d8be',beam:1,roof:'#5a4636',roof2:'#6a5440',rk:'shingle',tree:'willow',awn:['#d8cfb8','#7a9a5a','#c9a441'],
  far:()=>{let o=`<rect width="600" height="120" fill="#5a8a4a"/><path d="M0 0h600v40H0z" fill="#8fb0a6"/><path d="M0 40q100-20 200-4t220-8 180 6v30H0z" fill="#6a8f5a"/>`;
   o+=`<path d="M0 74q150-10 300 0t300 0v30q-150 10-300 0T0 104z" fill="#4a7a9a"/>`;
   for(let i=0;i<8;i++)o+=`<path d="M${i*80+10} ${86+(i%2)*8}q10-3 20 0" stroke="#bfdcea" stroke-width="2" fill="none" opacity=".7"><animate attributeName="opacity" values=".2;.8;.2" dur="${2+i%3}s" repeatCount="indefinite"/></path>`;
   for(const x of [90,250,300,560])o+=`<path d="M${x} 104q-2-16 0-24M${x+5} 104q2-14 6-20M${x-5} 104q-3-12-7-17" stroke="#3e6a2e" stroke-width="2.5" fill="none"/>`;
   o+=`<g><ellipse cx="200" cy="90" rx="8" ry="4" fill="#efe6d3"/><circle cx="206" cy="86" r="3.5" fill="#2e5a3a"/><path d="M209 86l4 1-4 1z" fill="#d9a441"/><animateTransform attributeName="transform" type="translate" values="0 0;40 0;0 0" dur="16s" repeatCount="indefinite"/></g>`;
   return o},
  side:()=>`${[[140,370],[160,362],[176,372],[150,354]].map(([x,y])=>`<path d="M${x-10} ${y+12}q-2-16 4-22h12q6 6 4 22z" fill="#efe6d3" stroke="#b8ac90" stroke-width="1.5"/>`).join('')}
   <g><circle cx="460" cy="362" r="22" fill="#9a9488" stroke="#6a665c" stroke-width="3"/><circle cx="460" cy="362" r="5" fill="#4a4640"/>${[0,60,120].map(a=>`<path d="M440 362h40" stroke="#7a766a" stroke-width="1.5" transform="rotate(${a} 460 362)"/>`).join('')}</g>`,
  amb:()=>{let o='';for(let i=0;i<16;i++){const x=40+(i*37)%520,y=130+(i*53)%240,d=5+(i%4);o+=`<circle cx="${x}" cy="${y}" r="1.6" fill="#fff" opacity=".0"><animate attributeName="cy" values="${y};${y-30}" dur="${d}s" begin="-${i%d}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;.6;0" dur="${d}s" begin="-${i%d}s" repeatCount="indefinite"/></circle>`}return o},
  tint:null},
 salt:{gr:'#c2b088',plz:['#ddd0a8','#b2a47c'],pave:'sand',wall:'#eeeadf',beam:0,roof:'#4a5e72',roof2:'#3e5266',rk:'slate',tree:'wind',awn:['#2e5a8a','#efe6d3','#b8402a'],stripe:1,
  far:()=>{let o=`<rect width="600" height="120" fill="#3e6a88"/><path d="M0 0h600v26H0z" fill="#a8b4b8"/><path d="M0 26h600v6H0z" fill="#7a96a6"/>`;
   for(let i=0;i<10;i++)o+=`<path d="M${(i*67)%600} ${40+(i*13)%60}q12-4 24 0t24 0" stroke="#a8d0e6" stroke-width="2" fill="none" opacity=".5"><animateTransform attributeName="transform" type="translate" values="0 0;8 0;0 0" dur="${3+i%3}s" repeatCount="indefinite"/></path>`;
   o+=`<path d="M190 30l14 0-6 5h-6z" fill="#3a2a1a"/><path d="M197 30V18" stroke="#3a2a1a"/><path d="M198 19l7 9h-7z" fill="#d8d2c0"/>`;
   /* pier and sand bank */o+=`<path d="M0 104q150-12 300-4t300 4v16H0z" fill="#c9b78e"/><path d="M80 104h140" stroke="#6a4a2a" stroke-width="6"/>${[90,120,150,180,210].map(x=>`<path d="M${x} 104v14" stroke="#4a3018" stroke-width="4"/>`).join('')}`;
   return o},
  side:()=>`<g>${[[140,368],[166,372]].map(([x,y])=>`<ellipse cx="${x}" cy="${y+12}" rx="12" ry="4" fill="#000" opacity=".2"/><rect x="${x-11}" y="${y-14}" width="22" height="26" rx="4" fill="#8a5a32"/><path d="M${x-11} ${y-6}h22M${x-11} ${y+4}h22" stroke="#4a3018" stroke-width="2"/>`).join('')}<rect x="180" y="356" width="30" height="24" fill="#a8804a" stroke="#6a4a2a" stroke-width="2"/></g>
   <g><path d="M560 250v52M596 250v52" stroke="#5a4028" stroke-width="3"/><path d="M560 254q18 30 36 0M560 270q18 30 36 0M560 286q18 26 36 0" stroke="#8a7a5a" stroke-width="1.2" fill="none"/><path d="M560 254L596 286M596 254L560 286M578 254v46" stroke="#8a7a5a" stroke-width="1"/></g>
   <g>${[0,1,2].map(i=>[0,1].map(j=>`<rect x="${400+i*34}" y="${352+j*20}" width="30" height="16" fill="#f4f2ea" stroke="#b8b0a0" stroke-width="1.5"/>`).join('')).join('')}</g>`,
  amb:()=>[0,1,2,3].map(i=>`<g opacity=".85"><path d="M-8 0q4-5 8 0q4-5 8 0" stroke="#f4f2ea" stroke-width="2.2" fill="none"><animateTransform attributeName="transform" type="translate" values="${-40-i*90} ${50+i*22};${640} ${30+i*30}" dur="${13+i*4}s" begin="-${i*3}s" repeatCount="indefinite"/></path></g>`).join(''),
  tint:['#6a8ab0',.08]},
 kessel:{gr:'#567a42',plz:['#9a8664','#6c5a40'],pave:'mud',wall:'#ccbc9a',beam:1,roof:'#8a4a32',roof2:'#7a3e2a',rk:'tile',tree:'oak',awn:['#d9a441','#2a2a2a','#8b1e14'],
  far:()=>{let o=`<rect width="600" height="120" fill="#5e8a4a"/><path d="M0 0h600v34H0z" fill="#9ab4b0"/><path d="M0 34q120-20 260-6t340-4v40H0z" fill="#6a9258"/>`;
   o+=`<path d="M0 78q300 14 600 0v26q-300 12-600 0z" fill="#4a7a9a"/>`;
   /* the garrison tower and its yellow-and-black flag */o+=`<rect x="160" y="18" width="34" height="70" fill="#9a9282" stroke="#5a5448" stroke-width="2"/>${[160,172,184].map(x=>`<rect x="${x}" y="10" width="8" height="9" fill="#9a9282"/>`).join('')}<rect x="172" y="44" width="8" height="12" fill="#2a2420"/><path d="M190 10V-6" stroke="#3a2a14" stroke-width="2"/><path d="M191-6h14v4h-14zM191-2h14v4h-14z" fill="#d9a441"/><path d="M191-2h14v4h-14z" fill="#2a2a2a"/>`;
   /* tents of the garrison */o+=`${[[250,74],[290,70],[330,76]].map(([x,y])=>`<path d="M${x-18} ${y}l18-22 18 22z" fill="#d8cfb8" stroke="#8a7a5a" stroke-width="1.5"/><path d="M${x} ${y}v-10" stroke="#5a4a2a" stroke-width="1.5"/>`).join('')}`;
   /* the gibbet on the rise */o+=`<path d="M92 50V22h16M104 22v8" stroke="#2a2018" stroke-width="3" fill="none"/><rect x="100" y="30" width="8" height="12" fill="none" stroke="#2a2018" stroke-width="1.5"/>`;
   return o},
  side:()=>`<g><path d="M130 386V346M200 386V346M126 352h78" stroke="#4a3020" stroke-width="4"/>${[140,152,164,176,188].map(x=>`<path d="M${x} 386V340" stroke="#6a5a4a" stroke-width="2"/><path d="M${x-3} 342l3-10 3 10z" fill="#aab0b4"/>`).join('')}</g>
   <g>${[[430,372],[454,366]].map(([x,y])=>`<ellipse cx="${x}" cy="${y+12}" rx="12" ry="4" fill="#000" opacity=".2"/><rect x="${x-11}" y="${y-14}" width="22" height="26" rx="4" fill="#7a4e2c"/><path d="M${x-11} ${y-6}h22M${x-11} ${y+4}h22" stroke="#3a2414" stroke-width="2"/>`).join('')}</g>
   <g><path d="M566 300v-70" stroke="#3a2a14" stroke-width="3"/><path d="M568 232h26l-6 8 6 8h-26z" fill="#d9a441"><animate attributeName="d" values="M568 232h26l-6 8 6 8h-26z;M568 233h24l-4 8 5 7h-25z;M568 232h26l-6 8 6 8h-26z" dur="1.6s" repeatCount="indefinite"/></path><path d="M568 240h24" stroke="#2a2a2a" stroke-width="4"/></g>
   ${[[180,300],[420,318],[250,330]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="18" ry="5" fill="#5a6a72" opacity=".55"/>`).join('')}`,
  amb:()=>'',tint:null},
 varn:{gr:'#6e6a60',plz:['#aca697','#857f72'],pave:'flag',wall:'#b8b2a2',beam:0,roof:'#4a3a52',roof2:'#3e3046',rk:'slate',tree:'planter',awn:['#8b1e14','#d6b36f','#4a3a52'],
  far:()=>{let o=`<rect width="600" height="120" fill="#7a7468"/><path d="M0 0h600v30H0z" fill="#a8aab0"/>`;
   /* three spires behind the wall */for(const [x,h] of [[150,92],[200,112],[250,90]])o+=`<path d="M${x-12} 80V${100-h+30}h24V80z" fill="#8a8478"/><path d="M${x-14} ${100-h+30}L${x} ${100-h-14}L${x+14} ${100-h+30}z" fill="#4a3a52"/><path d="M${x} ${100-h-14}v-8" stroke="#d6b36f" stroke-width="2"/>`;
   /* rooftops of the city */for(let i=0;i<12;i++){const x=i*52,h=16+(i*7)%18;o+=`<path d="M${x} 92v-${h}l26-12 26 12v${h}z" fill="${i%2?'#6a6458':'#5e584e'}"/>`}
   /* the city wall right across */o+=`<path d="M0 120V86h600v34z" fill="#8a8476" stroke="#4a463e" stroke-width="2"/>${Array.from({length:30},(_,i)=>`<rect x="${i*20+2}" y="78" width="12" height="9" fill="#8a8476" stroke="#4a463e" stroke-width="1"/>`).join('')}${[0,1,2,3,4,5].map(i=>`<path d="M${i*100+4} 108h40" stroke="#6a6458" stroke-width="1"/>`).join('')}`;
   return o},
  side:()=>`${[[200,372],[400,372]].map(([x,y])=>`<g><path d="M${x} ${y}v-46" stroke="#2a2a2a" stroke-width="3"/><path d="M${x-7} ${y-46}h14l-3-12h-8z" fill="#2a2a2a"/><rect x="${x-4}" y="${y-56}" width="8" height="8" fill="#f0b45a" opacity=".85"/></g>`).join('')}
   <g><rect x="560" y="276" width="30" height="20" fill="#9a9486"/><path d="M566 276v-30q9-8 18 0v30z" fill="#b8b2a2"/><circle cx="575" cy="238" r="8" fill="#b8b2a2"/><path d="M584 250l10-14" stroke="#b8b2a2" stroke-width="4"/></g>
   <g>${[150,180].map(x=>`<path d="M${x-8} 96v24l8-6 8 6V96z" fill="#8b1e14" transform="translate(-60 30)"/>`).join('')}</g>`,
  amb:()=>[0,1].map(i=>`<g><path d="M-4 0l4-3 4 3" stroke="#3a3a3a" stroke-width="2" fill="none"><animateTransform attributeName="transform" type="translate" values="${-20} ${60+i*20};620 ${40+i*14}" dur="${18+i*6}s" begin="-${i*7}s" repeatCount="indefinite"/></path></g>`).join(''),
  tint:['#8090a8',.05]},
 thorn:{gr:'#5c5a40',plz:['#958f76','#6e6a54'],pave:'dirt',wall:'#9e988a',beam:0,stone:1,roof:'#6e5a34',roof2:'#5a4a2c',rk:'thatch',tree:'thorn',awn:['#5a4a3a','#6a5a7a','#7a6a3a'],bar:1,
  far:()=>{let o=`<rect width="600" height="120" fill="#5a4e56"/><path d="M0 0h600v36H0z" fill="#8a8a92"/><path d="M0 36q90-18 200-2t200-10 200 6v90H0z" fill="#6a5466"/><path d="M0 70q150-16 300-2t300-4v56H0z" fill="#5a5a3e"/>`;
   for(let i=0;i<30;i++)o+=`<ellipse cx="${(i*41)%600}" cy="${58+(i*17)%50}" rx="${8+i%6}" ry="3" fill="${i%3?'#7a5a7a':'#8a6a4a'}" opacity=".6"/>`;
   /* goats on the hill */for(const [x,y] of [[110,64],[140,70],[260,60]])o+=`<g><ellipse cx="${x}" cy="${y}" rx="7" ry="4" fill="#e8e2d0"/><circle cx="${x+7}" cy="${y-3}" r="2.5" fill="#e8e2d0"/><path d="M${x-4} ${y+3}v4M${x+4} ${y+3}v4" stroke="#4a4038" stroke-width="1.2"/></g>`;
   return o},
  side:()=>{/* the thorn hedge around the hamlet, with spikes */let o='';const arc=(a0,a1)=>{let p='';for(let a=a0;a<=a1;a+=.05){const x=300+Math.cos(a)*296,y=270+Math.sin(a)*150;p+=`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="11" fill="#2e3a22"/><path d="M${x.toFixed(0)} ${(y-10).toFixed(0)}l-4-6M${(x+8).toFixed(0)} ${(y-6).toFixed(0)}l6-4" stroke="#1e2816" stroke-width="1.5"/>`}return p};
   o+=arc(.55,1.05)+arc(2.1,2.6);
   o+=`<g><path d="M440 390v-34M500 390v-34M436 366h68M436 380h68" stroke="#5a4028" stroke-width="3"/>${[[456,372],[484,374]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="8" ry="5" fill="#e8e2d0"/><circle cx="${x+8}" cy="${y-4}" r="3" fill="#e8e2d0"/>`).join('')}</g>`;
   o+=`<g>${[0,1,2].map(i=>`<rect x="${150+i*4}" y="${358-i*10}" width="40" height="10" fill="#3a2a1a" stroke="#1a120a"/>`).join('')}</g>`;
   return o},
  amb:()=>[0,1,2].map(i=>`<ellipse cx="300" cy="${180+i*70}" rx="260" ry="18" fill="#dfe4ea" opacity=".14"><animate attributeName="cx" values="${220+i*40};${380-i*30};${220+i*40}" dur="${22+i*6}s" repeatCount="indefinite"/></ellipse>`).join(''),
  tint:['#5a6a80',.12]},
 ember:{gr:'#4a4440',plz:['#857a72','#5e5650'],pave:'cobble',wall:'#8a5a44',beam:0,brick:1,roof:'#3a3434',roof2:'#2e2a2a',rk:'slate',tree:'pine',awn:['#c9302a','#2a2a2a','#d9a441'],
  far:()=>{let o=`<rect width="600" height="120" fill="#4a4440"/><path d="M0 0h600v50H0z" fill="#6a6466"/>`;
   /* guildhalls and chimneys, furnaces glowing */for(let i=0;i<9;i++){const x=10+i*64,h=26+(i*11)%22;o+=`<path d="M${x} 104v-${h}l28-14 28 14v${h}z" fill="${i%2?'#5a3e34':'#4e362e'}"/><rect x="${x+20}" y="${100-h/2}" width="14" height="10" fill="#ff9a3a" opacity=".8"><animate attributeName="opacity" values=".5;.95;.5" dur="${1.4+i%3*.5}s" repeatCount="indefinite"/></rect>`}
   for(const x of [70,150,240,330,540]){o+=`<rect x="${x}" y="20" width="12" height="70" fill="#3a2e2a"/>`;for(let j=0;j<3;j++)o+=`<circle cx="${x+6}" cy="16" r="${8+j*3}" fill="#5a5656" opacity=".5"><animate attributeName="cy" values="16;-30" dur="${4+j}s" begin="-${j*1.4}s" repeatCount="indefinite"/><animate attributeName="opacity" values=".55;0" dur="${4+j}s" begin="-${j*1.4}s" repeatCount="indefinite"/><animate attributeName="cx" values="${x+6};${x+26}" dur="${4+j}s" begin="-${j*1.4}s" repeatCount="indefinite"/></circle>`}
   o+=`<path d="M0 104q300 10 600 0v16H0z" fill="#6a4a3a"/><path d="M0 108q300 8 600 0" stroke="#ff8a3a" stroke-width="2" opacity=".5"/>`;
   return o},
  side:()=>`<g><path d="M130 386V320M190 386V320M124 322h72" stroke="#2a2420" stroke-width="5"/><path d="M160 326q-24 0-24 28v10h48v-10q0-28-24-28z" fill="#b8862e" stroke="#6a4a1a" stroke-width="2"/><circle cx="160" cy="368" r="4" fill="#6a4a1a"/></g>
   <g><path d="M420 380h40l-6-16h-28z" fill="#2a2a2a"/><path d="M430 364h20v-6h-20z" fill="#3a3a3a"/></g>
   <g>${[[562,290],[580,296],[570,280]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="9" fill="#2a2420"/>`).join('')}</g>`,
  amb:()=>{let o='';for(let i=0;i<20;i++){const x=(i*31)%600,d=7+(i%5);o+=`<circle cx="${x}" cy="-6" r="1.8" fill="#bdb6ae" opacity=".7"><animate attributeName="cy" values="-6;406" dur="${d}s" begin="-${(i*.9)%d}s" repeatCount="indefinite"/><animate attributeName="cx" values="${x};${x+20};${x-6}" dur="${d}s" begin="-${(i*.9)%d}s" repeatCount="indefinite"/></circle>`}
   for(let i=0;i<5;i++)o+=`<circle cx="${430+i*8}" cy="360" r="1.6" fill="#ffb347"><animate attributeName="cy" values="360;320" dur="${1+i*.3}s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur="${1+i*.3}s" repeatCount="indefinite"/></circle>`;return o},
  tint:['#ff7a30',.05]}};
/* ground texture inside the square */
function tlPave(L,r){let o='';const inE=(x,y)=>((x-300)/270)**2+((y-270)/135)**2<1;
 if(L.pave=='flag'){for(let y=136;y<400;y+=22)for(let x=40+((y/22)%2)*22;x<570;x+=44)if(inE(x,y))o+=`<rect x="${x-21}" y="${y-10}" width="42" height="20" fill="none" stroke="#6a6458" stroke-width="1.3" opacity=".55"/>`;return o}
 if(L.pave=='cobble'){for(let i=0;i<340;i++){const a=r()*6.28,d=Math.sqrt(r()),x=300+Math.cos(a)*d*270,y=270+Math.sin(a)*d*135;o+=`<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${(5+r()*3).toFixed(1)}" ry="${(3+r()*1.5).toFixed(1)}" fill="#2a2420" opacity="${(.15+r()*.15).toFixed(2)}"/>`}return o}
 if(L.pave=='sand'){for(let i=0;i<40;i++){const x=40+r()*520,y=140+r()*240;if(inE(x,y))o+=`<path d="M${x.toFixed(0)} ${y.toFixed(0)}q10-4 20 0t20 0" stroke="#9a8c64" stroke-width="1.5" fill="none" opacity=".5"/>`}
  for(let i=0;i<14;i++){const x=40+r()*520,y=140+r()*240;o+=`<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="2" ry="1.4" fill="#fff" opacity=".6"/>`}return o}
 if(L.pave=='mud'){for(let i=0;i<120;i++){const a=r()*6.28,d=Math.sqrt(r()),x=300+Math.cos(a)*d*270,y=270+Math.sin(a)*d*135;o+=`<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${(6+r()*8).toFixed(1)}" ry="${(2+r()*3).toFixed(1)}" fill="#3a2a1a" opacity="${(.08+r()*.1).toFixed(2)}"/>`}
  for(let i=0;i<30;i++){const x=60+r()*480,y=150+r()*220;if(inE(x,y))o+=`<path d="M${x.toFixed(0)} ${y.toFixed(0)}l4 6M${(x+6).toFixed(0)} ${y.toFixed(0)}l4 6" stroke="#2a1a0a" stroke-width="1.2" opacity=".3"/>`}return o}
 /* dirt, and flour dust at the mill */for(let i=0;i<160;i++){const a=r()*6.28,d=Math.sqrt(r()),x=300+Math.cos(a)*d*270,y=270+Math.sin(a)*d*135;o+=`<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${(5+r()*5).toFixed(1)}" ry="${(3+r()*2).toFixed(1)}" fill="${L.pave=='flour'&&i%3==0?'#fff':'#000'}" opacity="${(.04+r()*.06).toFixed(2)}"/>`}return o}
/* the trees in the two top corners (they can still be clicked, and Soot the cat hides in one) */
function tlTree(L,x,y){const k=L.tree;
 if(k=='dead')return `<g><path d="M${x} ${y+30}V${y-6}M${x} ${y+6}l-16-16M${x} ${y-2}l14-18M${x-8} ${y-4}l-6-12M${x+8} ${y-12}l10-4" stroke="#2e2a26" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M${x} ${y+30}V${y+12}" stroke="#2e2a26" stroke-width="7"/></g>`;
 if(k=='willow')return `<g><path d="M${x} ${y+30}V${y}" stroke="#4a3a28" stroke-width="7"/><ellipse cx="${x}" cy="${y-4}" rx="30" ry="20" fill="#4e7a3a"/>${[-24,-14,-4,6,16,26].map(d=>`<path d="M${x+d} ${y-6}q${d>0?3:-3} 18 ${d>0?1:-1} 34" stroke="#6a9a4a" stroke-width="3" fill="none" opacity=".9"/>`).join('')}</g>`;
 if(k=='wind')return `<g><path d="M${x} ${y+32}q-4-20 10-36" stroke="#4a3420" stroke-width="6" fill="none"/><path d="M${x-4} ${y-12}q20-14 40-2q-14 4-40 8z" fill="#3e5a3a"/><path d="M${x+2} ${y-2}q18-10 32 0q-12 4-32 4z" fill="#4e6a44"/></g>`;
 if(k=='oak')return `<g><path d="M${x} ${y+32}V${y}" stroke="#4a3420" stroke-width="9"/><circle cx="${x}" cy="${y-6}" r="30" fill="#2e4a28"/><circle cx="${x-14}" cy="${y-14}" r="16" fill="#3e5e34"/><circle cx="${x+14}" cy="${y-2}" r="14" fill="#36542e"/></g>`;
 if(k=='planter')return `<g><rect x="${x-18}" y="${y+12}" width="36" height="20" fill="#8a8476" stroke="#4a463e" stroke-width="2"/><path d="M${x} ${y+12}V${y-4}" stroke="#4a3420" stroke-width="4"/><circle cx="${x}" cy="${y-12}" r="16" fill="#3e5e34"/><circle cx="${x-6}" cy="${y-17}" r="7" fill="#4e6e40"/></g>`;
 if(k=='thorn')return `<g><path d="M${x} ${y+32}q-6-18 4-30q-14-6-22-2M${x+4} ${y+2}q10-12 22-10" stroke="#3a2e22" stroke-width="5" fill="none"/><ellipse cx="${x-10}" cy="${y-6}" rx="18" ry="10" fill="#3a4a2a"/><ellipse cx="${x+16}" cy="${y-10}" rx="14" ry="8" fill="#34442a"/>${[0,1,2,3,4].map(i=>`<circle cx="${x-20+i*10}" cy="${y-8+(i%2)*4}" r="2" fill="#b8402a"/>`).join('')}</g>`;
 if(k=='pine')return `<g><path d="M${x} ${y+32}V${y+16}" stroke="#2a201a" stroke-width="5"/>${[0,1,2].map(i=>`<path d="M${x-22+i*5} ${y+18-i*16}L${x} ${y-10-i*16}L${x+22-i*5} ${y+18-i*16}z" fill="#24302a"/><path d="M${x-12+i*3} ${y+4-i*16}L${x} ${y-8-i*16}L${x+12-i*3} ${y+4-i*16}z" fill="#b8b2aa" opacity=".6"/>`).join('')}</g>`;
 return `<circle cx="${x}" cy="${y}" r="26" fill="#2e4a28"/><circle cx="${x-8}" cy="${y-8}" r="14" fill="#3e5e34"/>`}
/* the roof's surface: thatch, slate, clay tile or wooden shingle */
function tlRoof(L,x,y,w,h){const k=L.rk,top=y-h-w*.42,bl=y-h+2,id='rc'+Math.round(x)+'_'+Math.round(y);
 const clip=`<clipPath id="${id}"><path d="M${x-w/2-10} ${bl}L${x} ${top}L${x+w/2+10} ${bl}z"/></clipPath>`;let o='';const H=bl-top;
 if(k=='thatch'){for(let i=0;i<w+20;i+=5)o+=`<path d="M${x-w/2-10+i} ${bl}l${(x-(x-w/2-10+i))*.35} ${-H*.9}" stroke="#000" stroke-width="1" opacity=".18"/>`;o+=`<path d="M${x-w/2-12} ${bl}h${w+24}" stroke="${L.roof}" stroke-width="5" opacity=".9"/><path d="M${x-w/2-12} ${bl+2}h${w+24}" stroke="#000" stroke-width="1.5" opacity=".2"/>`}
 else if(k=='slate'){for(let j=4;j<H;j+=7){o+=`<path d="M${x-w/2-10} ${bl-j}h${w+20}" stroke="#000" stroke-width="1" opacity=".22"/>`;for(let i=(j/7)%2*6;i<w+20;i+=12)o+=`<path d="M${x-w/2-10+i} ${bl-j}v7" stroke="#000" stroke-width=".8" opacity=".15"/>`}}
 else if(k=='tile'){for(let j=4;j<H;j+=8)for(let i=0;i<w+20;i+=10)o+=`<path d="M${x-w/2-10+i} ${bl-j}q5 5 10 0" stroke="#3a1a10" stroke-width="1.2" fill="none" opacity=".35"/>`}
 else{for(let j=5;j<H;j+=8){o+=`<path d="M${x-w/2-10} ${bl-j}h${w+20}" stroke="#000" stroke-width="1.2" opacity=".2"/>`;for(let i=(j/8)%2*8;i<w+20;i+=16)o+=`<path d="M${x-w/2-10+i} ${bl-j}v8" stroke="#000" stroke-width="1" opacity=".18"/>`}}
 return `<defs>${clip}</defs><g clip-path="url(#${id})">${o}</g>`}
function tlWall(L,x,y,w,h){if(L.beam)return `<path d="M${x-w/2} ${y-h}h${w}M${x-w/2} ${y-h/2}h${w}M${x-w/2+3} ${y-h}v${h}M${x+w/2-3} ${y-h}v${h}M${x-w/2} ${y-h}l${w*.25} ${h/2}M${x+w/2} ${y-h}l${-w*.25} ${h/2}" stroke="#4a3220" stroke-width="4" opacity=".85" fill="none"/>`;
 if(L.stone||L.brick){let o='';for(let j=6;j<h;j+=(L.brick?7:12))for(let i=((j/(L.brick?7:12))%2)*(L.brick?7:10);i<w;i+=(L.brick?14:20))o+=`<rect x="${x-w/2+i}" y="${y-h+j-6}" width="${L.brick?14:20}" height="${L.brick?7:12}" fill="none" stroke="#000" stroke-width=".8" opacity=".18"/>`;return o}
 return ''}
{const _h=twHouse;twHouse=function(x,y,w,h,roof,wall,door){const L=TL[S.loc];if(!L)return _h.apply(this,arguments);
 let o=_h(x,y,w,h,roof,wall,door);const i=o.indexOf('<path d="M'+(x-w/2-10));
 o=o.slice(0,i)+tlWall(L,x,y,w,h)+o.slice(i);o=o.replace(/<\/g>$/,tlRoof(L,x,y,w,h)+(L.bar&&door?`<path d="M${x-13} ${y-14}h26M${x-13} ${y-6}h26" stroke="#6a5030" stroke-width="3"/>`:'')+'</g>');return o}}
{const _p=twPal;twPal=function(){const L=TL[S.loc];return L?{roof:L.roof,roof2:L.roof2,wall:L.wall}:_p()}}
{const _ta=twArt;twArt=function(sp){const L=TL[S.loc];let o=_ta.apply(this,arguments);if(!L)return o;
 const r=rng(Math.abs(twHash(S.loc))%999+3);
 /* ground and the far view */o=o.replace('<rect width="600" height="400" fill="#4f6b3e"/><path d="M0 0h600v120H0z" fill="#3e5a32"/>',`<rect width="600" height="400" fill="${L.gr}"/>${L.far()}`);
 o=o.replace('<stop offset="0" stop-color="#b3a580"/><stop offset="1" stop-color="#8a7d5e"/>',`<stop offset="0" stop-color="${L.plz[0]}"/><stop offset="1" stop-color="${L.plz[1]}"/>`);
 /* swap the generic speckle for this town's paving */const a=o.indexOf('fill="url(#twpl)"/>')+19,b=o.indexOf('<path d="M300 400V320"');if(a>18&&b>a)o=o.slice(0,a)+tlPave(L,r)+o.slice(b);
 /* the shrine and the masters' hall are built of the town's own stone, brick or plaster */
 o=o.replace('<rect x="34" y="236" width="64" height="58" fill="#d8cfb8"/>',`<rect x="34" y="236" width="64" height="58" fill="${L.wall}"/>${tlWall(L,66,294,64,58)}`).replace('<path d="M58 206v-30h16v30" fill="#d8cfb8"/>',`<path d="M58 206v-30h16v30" fill="${L.wall}"/>`);
 o=o.replace('<rect x="236" y="70" width="128" height="80" fill="#cbbf9f"/>',`<rect x="236" y="70" width="128" height="80" fill="${L.wall}"/>${L.beam?'':tlWall(L,300,150,128,80)}`);
 o=o.replace('stroke="#a89a74" stroke-width="70"',`stroke="${L.plz[1]}" stroke-width="70"`);
 /* corner trees in this town's kind */o=o.replace(/(<circle cx="(\d+)" cy="(\d+)" r="26" fill="#2e4a28"\/><circle cx="\d+" cy="\d+" r="14" fill="#3e5e34"\/>)/g,(m,_,x,y)=>tlTree(L,+x,+y));
 /* market awnings in local colours */let k=0;o=o.replace(/(<path d="M\d+ 124l6-24h52l6 24z" fill=")(#e2452f|#2e5a8a|#d9a441)"/g,(m,p)=>p+L.awn[k++%3]+'"');
 if(L.stripe)o=o.replace(/<path d="M(\d+) 100l-3 24h10z" fill="#efe6d3" opacity=".8"\/>/g,(m,x)=>`<path d="M${x} 100l-3 24h10z" fill="#f4f2ea" opacity=".95"/>`);
 /* props and weather go just under the labels: before the gate's posts */const g=o.indexOf('<path d="M232 400v-62h20v62z');const side=L.side();
 o=g>0?o.slice(0,g)+side+o.slice(g):o+side;
 o+=`<g pointer-events="none">${L.amb()}${L.tint?`<rect width="600" height="400" fill="${L.tint[0]}" opacity="${L.tint[1]}"/>`:''}</g>`;
 return o}}
