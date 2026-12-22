/* drawing */
let raf=0,last=0;
function loop(ts){
 if(!S.combat||S.view!='combat'||!$('cv')){raf=0;return}
 raf=requestAnimationFrame(loop);
 const dt=Math.min(.05,(ts-last)/1000||0);last=ts;const C=S.combat;
 if(!C.paused&&!C.over)step(dt);
 C.ft.forEach(f=>f.t-=dt);C.ft=C.ft.filter(f=>f.t>0);C.fx.forEach(f=>f.t-=dt);C.fx=C.fx.filter(f=>f.t>0);if(C.mark){C.mark.t-=dt;if(C.mark.t<=0)C.mark=null}
 if(C.pt){for(const q of C.pt){q.t-=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.vz-=6*dt;q.z+=q.vz*dt;if(q.z<0){q.z=0;q.vx*=.5;q.vy*=.5;q.vz=0}}C.pt=C.pt.filter(q=>q.t>0)}C.hf=Math.max(0,(C.hf||0)-dt*1.2);C.sh=Math.max(0,(C.sh||0)-dt*1.5);
 for(const u of C.u){if(u.at>0)u.at-=dt;if(u.hu>0)u.hu-=dt;if(u.dead&&(u.df||0)<1)u.df=Math.min(1,(u.df||0)+dt*2.2);if(C.paused||C.over)u.mvg=false}
 {const b=document.getElementById('abbtn'),me=C.u.find(u=>u.id=='p'+C.sel);if(b&&me&&!C.over){const ab=abilOf(S.party[C.sel]),t=ab.n+(me.acd>0?' '+Math.ceil(me.acd)+'s':'');if(b.textContent!=t){b.textContent=t;b.disabled=me.dead||me.acd>0}}}
 if(C.dirty&&ts-(C.lastSide||0)>300){C.dirty=0;C.lastSide=ts;side()}
 if(!C.over&&ts-(C.lastSave||0)>3000){C.lastSave=ts;save()}
 draw(ts)}
function shade(h,a){const n=parseInt(h.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;const t=a<0?0:255,p=Math.abs(a);r=Math.round(r+(t-r)*p);g=Math.round(g+(t-g)*p);b=Math.round(b+(t-b)*p);return '#'+((1<<24)|(r<<16)|(g<<8)|b).toString(16).slice(1)}
let bgKey='',bgC=null;
const PROPS={
 field(g,w,h,s,r){
  for(let i=0;i<160;i++){const x=r()*w,y=r()*h,l=s*(.08+r()*.12);g.strokeStyle=r()<.5?'#62874a':'#2c4626';g.lineWidth=1.2;g.beginPath();g.moveTo(x,y);g.lineTo(x-2,y-l);g.moveTo(x+2,y);g.lineTo(x+3,y-l*.8);g.stroke()}
  for(let i=0;i<24;i++){const x=r()*w,y=r()*h;g.fillStyle=['#e9dfc6','#d9a441','#c9a0d6'][i%3];g.beginPath();g.arc(x,y,1.8,0,7);g.fill()}
  for(let i=0;i<7;i++)rock(g,r()*w,s+r()*(h-2*s),s*(.12+r()*.1));
  bushes(g,w,0,s,r,'#1f361f','#2f4f2a');bushes(g,w,h,s,r,'#1a2f1b','#2a4626')},
 barrow(g,w,h,s,r){
  g.fillStyle='#24241d';g.beginPath();g.ellipse(w/2,-s*.4,w*.42,s*1.4,0,0,7);g.fill();g.fillStyle='#2f3a2a';g.beginPath();g.ellipse(w/2,-s*.6,w*.4,s*1.3,0,0,7);g.fill();
  for(let i=0;i<70;i++){const x=r()*w,y=r()*h;g.strokeStyle='#4a4a38';g.lineWidth=1;g.beginPath();g.moveTo(x,y);g.lineTo(x-1,y-s*.1);g.stroke()}
  for(let i=0;i<14;i++){const x=r()*w,y=r()*h,a=r()*3;g.strokeStyle='#cfc8b4';g.lineWidth=2;g.lineCap='round';g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*s*.15,y+Math.sin(a)*s*.06);g.stroke()}
  [.6,2.6,11.4,13.4].forEach(t=>stone(g,t*s,s*.9,s));[1.2,12.8].forEach(t=>stone(g,t*s,h-s*.1,s));
  for(let i=0;i<5;i++)rock(g,r()*w,s*2+r()*(h-3*s),s*.12)},
 mill(g,w,h,s,r){
  let gr=g.createLinearGradient(0,0,0,s*1.6);gr.addColorStop(0,'#0c1d22');gr.addColorStop(1,'#16323a');g.fillStyle=gr;g.beginPath();g.moveTo(0,0);g.lineTo(w,0);g.lineTo(w,s*1.1);for(let x=w;x>=0;x-=s*.5)g.lineTo(x,s*(1.15+Math.sin(x*.05)*.18));g.closePath();g.fill();
  g.strokeStyle='rgba(160,200,200,.25)';g.lineWidth=1.5;for(let i=0;i<14;i++){const x=r()*w,y=r()*s*.9+s*.1;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+s*.2,y-3,x+s*.4,y);g.stroke()}
  for(let i=0;i<50;i++){const x=r()*w,y=s*(1+r()*.5),l=s*(.2+r()*.3);g.strokeStyle=r()<.5?'#5a7a44':'#3a5530';g.lineWidth=2;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+3,y-l/2,x+1+r()*6,y-l);g.stroke();if(r()<.25){g.fillStyle='#5a3a22';g.fillRect(x,y-l,3,s*.1)}}
  for(let i=0;i<8;i++){const x=r()*w,y=s*2+r()*(h-3*s);g.fillStyle='rgba(8,24,28,.55)';g.beginPath();g.ellipse(x,y,s*(.3+r()*.4),s*.12,0,0,7);g.fill()}
  bushes(g,w,h,s,r,'#16271f','#22392c')},
 moor(g,w,h,s,r){
  for(let i=0;i<70;i++){const x=r()*w,y=r()*h,n=4+r()*6|0;for(let k=0;k<n;k++){g.fillStyle=k%2?'#7a5172':'#5c3d57';g.beginPath();g.arc(x+(r()-.5)*s*.4,y+(r()-.5)*s*.15,1.5+r()*2.5,0,7);g.fill()}}
  for(let i=0;i<90;i++){const x=r()*w,y=r()*h;g.strokeStyle='#8a8455';g.lineWidth=1;g.beginPath();g.moveTo(x,y);g.lineTo(x+2,y-s*.12);g.stroke()}
  for(let i=0;i<10;i++)rock(g,r()*w,r()*h,s*(.1+r()*.18));
  g.fillStyle='rgba(20,18,14,.55)';g.beginPath();g.ellipse(w*.5,0,s*1.15,s*.6,0,0,7);g.fill();for(let k=0;k<=12;k++){const a=k/12*Math.PI;rock(g,w*.5+Math.cos(a)*s*1.25,Math.sin(a)*s*.62,s*(.14+r()*.06))}rock(g,w*.5+s*1.9,s*.9,s*.2);rock(g,w*.5-s*2.1,s*1.1,s*.16)},
 castle(g,w,h,s,r){
  for(let y=s*.9;y<h;y+=s*.55){const off=(Math.round(y/(s*.55))%2)*s*.4;for(let x=-off;x<w;x+=s*.8){const sh=(r()-.5)*.1;g.fillStyle=`rgba(${sh>0?'255,245,225':'0,0,0'},${Math.abs(sh)})`;g.fillRect(x+1,y+1,s*.8-2,s*.55-2)}g.strokeStyle='rgba(20,18,14,.35)';g.lineWidth=1.5;g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke();for(let x=-off;x<w;x+=s*.8){g.beginPath();g.moveTo(x,y);g.lineTo(x,y+s*.55);g.stroke()}}
  const wg=g.createLinearGradient(0,0,0,s*.9);wg.addColorStop(0,'#6a665c');wg.addColorStop(1,'#4a463e');g.fillStyle=wg;g.fillRect(0,0,w,s*.9);for(let x=0;x<w;x+=s*.5){g.fillStyle='#2a2722';g.fillRect(x,0,s*.25,s*.18)}g.strokeStyle='rgba(0,0,0,.3)';g.lineWidth=1;for(let y=s*.3;y<s*.9;y+=s*.2){g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke()}g.fillStyle='rgba(0,0,0,.35)';g.fillRect(0,s*.9,w,s*.12);
  const gx=w*.5;g.fillStyle='#1a1714';g.beginPath();g.moveTo(gx-s*.7,s*.9);g.lineTo(gx-s*.7,s*.35);g.quadraticCurveTo(gx,-s*.15,gx+s*.7,s*.35);g.lineTo(gx+s*.7,s*.9);g.fill();g.strokeStyle='#3a3530';g.lineWidth=2;for(let i=-3;i<=3;i++){g.beginPath();g.moveTo(gx+i*s*.18,s*.2);g.lineTo(gx+i*s*.18,s*.88);g.stroke()}for(let j=0;j<3;j++){g.beginPath();g.moveTo(gx-s*.65,s*(.45+j*.17));g.lineTo(gx+s*.65,s*(.45+j*.17));g.stroke()}
  [[w*.22],[w*.78]].forEach(([x])=>{g.fillStyle='#3e3a36';g.beginPath();g.moveTo(x-s*.25,s*.15);g.lineTo(x+s*.25,s*.15);g.lineTo(x+s*.25,s*.95);g.lineTo(x,s*.8);g.lineTo(x-s*.25,s*.95);g.fill();g.fillStyle='#d6b36f';g.beginPath();g.arc(x,s*.45,s*.08,Math.PI,0);g.lineTo(x+s*.1,s*.55);g.lineTo(x-s*.1,s*.55);g.fill()});
  [[w*.06,h*.82],[w*.1,h*.9],[w*.93,h*.85]].forEach(([x,y])=>{g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(x+s*.05,y+s*.22,s*.24,s*.08,0,0,7);g.fill();g.fillStyle='#5a3e24';g.fillRect(x-s*.2,y-s*.25,s*.4,s*.48);g.strokeStyle='#2a1c12';g.lineWidth=2;g.strokeRect(x-s*.2,y-s*.25,s*.4,s*.48);g.beginPath();g.moveTo(x-s*.2,y-s*.08);g.lineTo(x+s*.2,y-s*.08);g.moveTo(x-s*.2,y+s*.08);g.lineTo(x+s*.2,y+s*.08);g.stroke()});
  g.fillStyle='rgba(212,190,120,.5)';for(let i=0;i<40;i++){g.fillRect(w*.8+r()*s*1.6,h*.6+r()*s*1.2,s*.12,1.5)}
  for(let i=0;i<8;i++)rock(g,r()*w,s*1.2+r()*(h-s*1.4),s*(.05+r()*.06))},
 alley(g,w,h,s,r){
  for(let i=0;i<w*h/(s*s*.05);i++){const x=r()*w,y=r()*h,rr=s*(.06+r()*.05);g.fillStyle=r()<.5?'rgba(255,240,210,.06)':'rgba(0,0,0,.18)';g.beginPath();g.ellipse(x,y,rr*1.2,rr*.8,0,0,7);g.fill()}
  g.fillStyle='rgba(10,12,12,.5)';g.fillRect(0,h*.52,w,s*.12);g.fillStyle='rgba(90,120,130,.25)';for(let i=0;i<6;i++){const x=r()*w,y=r()*h*.8+h*.15,rx=s*(.4+r()*.6);g.beginPath();g.ellipse(x,y,rx,rx*.3,0,0,7);g.fill();g.strokeStyle='rgba(200,220,220,.15)';g.lineWidth=1;g.stroke()}
  const fac=(y0,hh,top)=>{let x=0;while(x<w){const fw=s*(1.6+r()*1.4),c=['#4a3a2c','#3e3328','#56463a','#3a302a'][Math.floor(r()*4)];g.fillStyle=c;g.fillRect(x,y0,fw,hh);g.strokeStyle='#1e1610';g.lineWidth=3;g.strokeRect(x,y0,fw,hh);g.lineWidth=2.5;g.beginPath();g.moveTo(x,y0+hh*.5);g.lineTo(x+fw,y0+hh*.5);g.moveTo(x,y0);g.lineTo(x+fw*.5,y0+hh*.5);g.moveTo(x+fw,y0);g.lineTo(x+fw*.5,y0+hh*.5);g.stroke();
    if(top){const dx=x+fw*(.3+r()*.4);g.fillStyle='#24180f';g.fillRect(dx-s*.18,y0+hh-s*.55,s*.36,s*.55);if(r()<.6){g.strokeStyle='rgba(200,195,180,.75)';g.lineWidth=2;g.beginPath();g.moveTo(dx-s*.08,y0+hh-s*.42);g.lineTo(dx+s*.08,y0+hh-s*.22);g.moveTo(dx+s*.08,y0+hh-s*.42);g.lineTo(dx-s*.08,y0+hh-s*.22);g.stroke()}const wx=x+fw*.15;g.fillStyle=r()<.4?'#f6c46e':'#14100c';g.fillRect(wx,y0+hh*.15,s*.22,s*.2)}
    x+=fw}g.fillStyle='rgba(0,0,0,.4)';g.fillRect(0,top?y0+hh:y0-s*.15,w,s*.15)};
  fac(0,s*1.05,1);fac(h-s*.55,s*.55,0);
  [[w*.15,s*1.25],[w*.62,s*1.25],[w*.4,h-s*.75],[w*.85,h-s*.75]].forEach(([x,y])=>{g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(x+s*.05,y+s*.2,s*.22,s*.07,0,0,7);g.fill();g.fillStyle='#5a3e24';g.beginPath();g.ellipse(x,y,s*.2,s*.24,0,0,7);g.fill();g.strokeStyle='#2a1c12';g.lineWidth=2;g.beginPath();g.moveTo(x-s*.2,y-s*.08);g.lineTo(x+s*.2,y-s*.08);g.moveTo(x-s*.2,y+s*.08);g.lineTo(x+s*.2,y+s*.08);g.stroke()});
  g.strokeStyle='rgba(200,190,170,.5)';g.lineWidth=1;g.beginPath();g.moveTo(w*.28,s*.6);g.quadraticCurveTo(w*.38,s*1.0,w*.48,s*.6);g.stroke();[[.32,'#8a6a5a'],[.36,'#cfc8b4'],[.41,'#6a7a8a'],[.45,'#cfc8b4']].forEach(([f,c])=>{const x=w*f,y=s*(.6+Math.sin((f-.28)/.2*Math.PI)*.36);g.fillStyle=c;g.fillRect(x-s*.06,y,s*.12,s*.2)})},
 cave(g,w,h,s,r){
  let gr=g.createLinearGradient(0,h-s*1.4,0,h);gr.addColorStop(0,'#10292e');gr.addColorStop(1,'#0a1a1f');g.fillStyle=gr;g.beginPath();g.moveTo(0,h);for(let x=0;x<=w;x+=s*.5)g.lineTo(x,h-s*(1.1+Math.sin(x*.04)*.2));g.lineTo(w,h);g.fill();
  g.strokeStyle='rgba(150,200,210,.25)';g.lineWidth=1.5;for(let i=0;i<12;i++){const x=r()*w,y=h-r()*s*.8;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+s*.2,y-3,x+s*.4,y);g.stroke()}
  for(let i=0;i<18;i++)rock(g,r()*w,r()*(h-s*1.5),s*(.08+r()*.16));
  for(let i=0;i<9;i++){const x=s*(.5+i*1.6),y=s*.35;g.fillStyle='#2a1c12';g.fillRect(x-s*.25,y-s*.3,s*.5,s*.5);g.fillStyle='#4e3520';g.fillRect(x-s*.25,y-s*.3,s*.5,s*.1);g.fillStyle='#5a3a22';g.fillRect(x-s*.25,y-s*.08,s*.5,s*.05)}
  [[2.5,2],[7,1.2],[11.5,2.2]].forEach(([a,b])=>{const x=a*s,y=b*s,rg=g.createRadialGradient(x,y,0,x,y,s*1.4);rg.addColorStop(0,'rgba(255,190,110,.4)');rg.addColorStop(1,'rgba(255,190,110,0)');g.fillStyle=rg;g.fillRect(x-1.4*s,y-1.4*s,2.8*s,2.8*s);g.fillStyle='#2a2119';g.fillRect(x-4,y-s*.2,8,s*.22);g.fillStyle='#f0b45a';g.fillRect(x-3,y-s*.17,6,s*.12)})},
 abbey(g,w,h,s,r){
  for(let i=0;i<W;i++)for(let j=0;j<H;j++){const v=r();g.fillStyle=v<.3?'#5a5650':v<.6?'#514d47':'#4a4741';g.fillRect(i*s+1,j*s+1,s-2,s-2);g.fillStyle='rgba(255,255,255,.05)';g.fillRect(i*s+1,j*s+1,s-2,3);if(r()<.25){g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=1;g.beginPath();g.moveTo(i*s+r()*s,j*s+r()*s);g.lineTo(i*s+r()*s,j*s+r()*s);g.lineTo(i*s+r()*s,j*s+r()*s);g.stroke()}}
  for(let i=0;i<30;i++)rock(g,r()*w,r()*h,s*(.05+r()*.07));
  [1,4.5,9.5,13].forEach(t=>pillar(g,t*s,s*.55,s));
  [[3,7.5],[11,1.8]].forEach(([a,b])=>{const x=a*s,y=b*s,rg=g.createRadialGradient(x,y,0,x,y,s*.9);rg.addColorStop(0,'rgba(255,190,110,.35)');rg.addColorStop(1,'rgba(255,190,110,0)');g.fillStyle=rg;g.fillRect(x-s,y-s,2*s,2*s);g.fillStyle='#e9dfc6';g.fillRect(x-2,y-s*.18,4,s*.18);g.fillStyle='#ffd27a';g.beginPath();g.ellipse(x,y-s*.22,2,4,0,0,7);g.fill()})}};
function rock(g,x,y,r){g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(x+r*.3,y+r*.5,r*1.1,r*.4,0,0,7);g.fill();g.fillStyle='#6f6d62';g.beginPath();g.ellipse(x,y,r,r*.7,0,0,7);g.fill();g.fillStyle='#8f8d80';g.beginPath();g.ellipse(x-r*.25,y-r*.25,r*.5,r*.3,0,0,7);g.fill()}
function stone(g,x,y,s){g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(x+s*.2,y,s*.35,s*.1,0,0,7);g.fill();g.fillStyle='#5e5c52';g.beginPath();g.moveTo(x-s*.18,y);g.lineTo(x-s*.14,y-s*.9);g.quadraticCurveTo(x,y-s*1.05,x+s*.14,y-s*.88);g.lineTo(x+s*.18,y);g.fill();g.fillStyle='#77756a';g.beginPath();g.moveTo(x-s*.18,y);g.lineTo(x-s*.14,y-s*.9);g.quadraticCurveTo(x-s*.06,y-s*.98,x-s*.02,y-s*.96);g.lineTo(x-s*.03,y);g.fill();g.strokeStyle='rgba(120,160,110,.5)';g.lineWidth=2;g.beginPath();g.moveTo(x-s*.1,y-s*.5);g.lineTo(x+s*.05,y-s*.55);g.stroke()}
function pillar(g,x,y,s){g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(x+s*.15,y+s*.05,s*.45,s*.12,0,0,7);g.fill();g.fillStyle='#6d6a62';g.fillRect(x-s*.3,y-s*.7,s*.6,s*.75);g.fillStyle='#8a867c';g.fillRect(x-s*.3,y-s*.7,s*.22,s*.75);g.fillStyle='#7a776e';g.beginPath();g.moveTo(x-s*.34,y-s*.7);g.lineTo(x-s*.1,y-s*.95);g.lineTo(x+s*.1,y-s*.8);g.lineTo(x+s*.34,y-s*.9);g.lineTo(x+s*.34,y-s*.7);g.fill();g.fillStyle='#5a5750';g.fillRect(x-s*.38,y-s*.02,s*.76,s*.1)}
function bushes(g,w,y,s,r,c1,c2){for(let x=-s*.3;x<w+s;x+=s*(.5+r()*.5)){const rad=s*(.35+r()*.35),yy=y+(y?1:-1)*s*(.05+r()*.2);g.fillStyle=c1;g.beginPath();g.arc(x,yy,rad,0,7);g.fill();g.fillStyle=c2;g.beginPath();g.arc(x-rad*.25,yy-rad*.25,rad*.6,0,7);g.fill()}}
function bgDraw(C,w,h,dpr){
 const key=C.terr+'|'+w+'|'+dpr+'|'+(C.seed||1)+'|'+(window.G3BG?1:0);if(key==bgKey&&bgC)return bgC;
 const c=document.createElement('canvas');c.width=Math.round(w*dpr);c.height=Math.round(h*dpr);const g=c.getContext('2d');g.setTransform(dpr,0,0,dpr,0,0);
 const s=w/W,T=TERR[C.terr],r=rng(C.seed||1);
 const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,T.top);gr.addColorStop(1,T.bot);g.fillStyle=gr;g.fillRect(0,0,w,h);
 for(let i=0;i<70;i++){const x=r()*w,y=r()*h,rad=s*(.6+r()*1.8),rg=g.createRadialGradient(x,y,0,x,y,rad);rg.addColorStop(0,r()<.5?T.hi:T.lo);rg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=rg;g.fillRect(x-rad,y-rad,rad*2,rad*2)}
 if(C.terr!='abbey'&&C.terr!='castle'&&C.terr!='alley'){g.strokeStyle='rgba(0,0,0,.07)';g.lineWidth=1;g.beginPath();for(let i=1;i<W;i++){g.moveTo(i*s,0);g.lineTo(i*s,h)}for(let j=1;j<H;j++){g.moveTo(0,j*s);g.lineTo(w,j*s)}g.stroke()}
 {const T2=TERR[C.terr];for(let i=0;i<0;i++){const x=r()*w,y=r()*h,L=s*(.12+r()*.3),an=(r()-.5)*.6;g.strokeStyle=r()<.5?T2.hi:T2.lo;g.lineWidth=1+r()*1.5;g.lineCap='round';g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(an)*L,y+Math.sin(an)*L);g.stroke()}}
 PROPS[C.terr](g,w,h,s,r);
 {if(!window.__ppat){const pc=document.createElement('canvas');pc.width=pc.height=160;const pg=pc.getContext('2d'),id=pg.createImageData(160,160);for(let i=0;i<id.data.length;i+=4){const v=128+(Math.random()-.5)*90;id.data[i]=id.data[i+1]=id.data[i+2]=v;id.data[i+3]=255}pg.putImageData(id,0,0);window.__ppat=pc}
  g.save();g.globalCompositeOperation='soft-light';g.globalAlpha=.5;for(let i=0;i<40;i++){const x=r()*w,y=r()*h,rad=s*(1.5+r()*3),rg=g.createRadialGradient(x,y,0,x,y,rad),c=r()<.5?'255,240,210':'0,0,0';rg.addColorStop(0,`rgba(${c},.35)`);rg.addColorStop(1,`rgba(${c},0)`);g.fillStyle=rg;g.fillRect(x-rad,y-rad,rad*2,rad*2)}g.restore()}
 const v=g.createRadialGradient(w/2,h/2,h*.3,w/2,h/2,w*.72);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.5)');g.fillStyle=v;if(!window.G3BG)g.fillRect(0,0,w,h);
 if(window.G3BG)return c;bgKey=key;bgC=c;return c}
const FOG={castle:'rgba(220,210,190,.04)',alley:'rgba(190,200,200,.07)',field:'rgba(220,235,200,.05)',barrow:'rgba(170,220,200,.08)',mill:'rgba(200,225,225,.09)',moor:'rgba(225,210,220,.07)',abbey:'rgba(210,200,180,.05)',cave:'rgba(150,180,190,.05)'};
const LIT={castle:[[.06,.06,'#ffb347',2.6,1],[.94,.06,'#ffb347',2.6,1],[.42,.06,'#ffb347',2,1],[.58,.06,'#ffb347',2,1]],alley:[[.3,.13,'#ffc46a',2.8,1],[.75,.13,'#ffc46a',2.8,1],[.52,.88,'#ffc46a',2.4,1]],field:[],barrow:[[.06,.1,'#9fe0d0',3.5],[.94,.88,'#9fe0d0',3.5]],mill:[[.5,.04,'#ffd27a',3,1]],moor:[[.9,.1,'#ff9a5a',3]],abbey:[[.12,.08,'#ffd27a',2.4,1],[.88,.08,'#ffd27a',2.4,1],[.5,.06,'#ffb070',3,1]],cave:[[.08,.5,'#ffb347',3,1],[.92,.3,'#ffb347',3,1]]};
function lights(C,w,h){return (LIT[C.terr]||[]).map(([x,y,c,r,f])=>({x:x*w,y:y*h,c,r,f}))}
const MOTE={castle:['#e8dcc0',.25,-1],alley:['#cfc8b4',.3,1],field:['#f4ecb0',.3,-1],barrow:['#9fe0d0',.25,-1],mill:['#c8dcd8',.12,0],moor:['#d8cfc4',.4,1],abbey:['#cfc8b4',.5,1],cave:['#9ab8c0',.2,-1]};
function draw(ts){
 const C=S.combat,cv=$('cv');if(!cv)return;
 const w=cv.getBoundingClientRect().width||cv.clientWidth,h=w*H/W,dpr=devicePixelRatio||1;
 if(cv.width!=Math.round(w*dpr)){cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr)}
 const g=cv.getContext('2d');g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.setTransform(1,0,0,1,0,0);const sh=C.sh||0,shx=sh?(Math.random()-.5)*sh*24:0,shy=sh?(Math.random()-.5)*sh*24:0;const G3on=typeof G3!='undefined'&&G3.on;if(G3on)g.clearRect(0,0,cv.width,cv.height);else{g.fillStyle='#0b1716';g.fillRect(0,0,cv.width,cv.height);g.drawImage(bgDraw(C,w,h,dpr),0,0)}g.setTransform(dpr,0,0,dpr,shx*dpr,shy*dpr);const s=w/W;
 {const t=ts/1000,fc=FOG[C.terr];g.save();g.globalCompositeOperation='lighter';for(const L of lights(C,w,h)){const fl=.85+.15*Math.sin(t*9+L.x)+.06*Math.sin(t*23+L.y),rad=L.r*s*fl,rg=g.createRadialGradient(L.x,L.y,0,L.x,L.y,rad);rg.addColorStop(0,L.c+'55');rg.addColorStop(.4,L.c+'22');rg.addColorStop(1,L.c+'00');g.fillStyle=rg;if(!G3on)g.fillRect(L.x-rad,L.y-rad,rad*2,rad*2);if(L.f){g.globalCompositeOperation='source-over';g.fillStyle='#3a2a1c';g.fillRect(L.x-2,L.y,4,s*.35);g.fillStyle='#ffd27a';g.beginPath();g.ellipse(L.x,L.y-s*.05*fl,s*.06,s*.12*fl,0,0,7);g.fill();g.fillStyle='#fff6d8';g.beginPath();g.ellipse(L.x,L.y-s*.02,s*.025,s*.05*fl,0,0,7);g.fill();g.globalCompositeOperation='lighter'}}g.restore();
  if(fc){for(let i=0;i<5;i++){const x=((i*w*.31+t*(8+i*3))%(w*1.6))-w*.3,y=h*(.15+i*.18)+Math.sin(t*.3+i)*s*.4,rad=s*(3+i%2*1.5),rg=g.createRadialGradient(x,y,0,x,y,rad);rg.addColorStop(0,fc);rg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=rg;g.fillRect(x-rad,y-rad,rad*2,rad*2)}}}
 if(C.mark){g.strokeStyle=C.mark.c;g.globalAlpha=C.mark.t*2;g.lineWidth=2;g.beginPath();g.ellipse(C.mark.x*s,C.mark.y*s+s*.33,s*.3*(1.4-C.mark.t),s*.1*(1.4-C.mark.t),0,0,7);g.stroke();g.globalAlpha=1}
 const sel=C.u.find(u=>u.id=='p'+C.sel);
 if(sel&&!sel.dead){const t=sel.tgt&&C.u.find(v=>v.id==sel.tgt&&!v.dead),d=t||sel.dest;if(d){const sh=t&&sel.r>1.6,x0=sel.x*s,y0=sel.y*s+s*.33,x1=d.x*s,y1=d.y*s+s*.33,an=Math.atan2(y1-y0,x1-x0);g.save();
 if(sh){g.strokeStyle='rgba(255,179,71,.9)';g.lineWidth=2;g.setLineDash([s*.18,s*.1])}else if(t){g.strokeStyle='rgba(255,106,85,.85)';g.lineWidth=2.5}else{g.strokeStyle='rgba(216,230,239,.7)';g.lineWidth=2;g.setLineDash([2,s*.12]);g.lineCap='round'}
 g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke();g.setLineDash([]);
 if(t){const k=s*.2;g.fillStyle=g.strokeStyle;g.beginPath();g.moveTo(x1-Math.cos(an)*s*.3,y1-Math.sin(an)*s*.3);g.lineTo(x1-Math.cos(an)*(s*.3+k)+Math.sin(an)*k*.5,y1-Math.sin(an)*(s*.3+k)-Math.cos(an)*k*.5);g.lineTo(x1-Math.cos(an)*(s*.3+k)-Math.sin(an)*k*.5,y1-Math.sin(an)*(s*.3+k)+Math.cos(an)*k*.5);g.fill()}
 if(sh){g.lineWidth=2;g.beginPath();g.ellipse(x1,y1,s*.36,s*.13,0,0,7);g.moveTo(x1-s*.48,y1);g.lineTo(x1-s*.2,y1);g.moveTo(x1+s*.2,y1);g.lineTo(x1+s*.48,y1);g.stroke()}
 if(!t){g.fillStyle='rgba(216,230,239,.85)';g.beginPath();g.moveTo(x1,y1);g.lineTo(x1,y1-s*.42);g.stroke();g.beginPath();g.moveTo(x1,y1-s*.42);g.lineTo(x1+s*.2,y1-s*.34);g.lineTo(x1,y1-s*.26);g.fill()}
 g.restore()}}
 const us=[...C.u].sort((a,b)=>(a.dead?-1:0)-(b.dead?-1:0)||a.y-b.y);
 if(G3on)g3DrawUnits(us,s,sel,ts);else for(const u of us)sprite(g,u,s,u===sel,ts);
 if(C.pt)for(const q of C.pt){g.globalAlpha=Math.min(1,q.t*2.5);g.fillStyle=q.c;g.beginPath();g.ellipse(q.x*s,(q.y+.33-q.z*.3)*s,q.r*s*(q.z?1:1.4),q.r*s*(q.z?1:.6),0,0,7);g.fill()}g.globalAlpha=1;
 for(const u of C.u)if(!u.dead)hbar(g,u,s);
 for(const f of C.fx){const a=f.t/f.m;g.globalAlpha=Math.min(1,a*1.5);
  if(f.k=='arrow'){const p=1-a,x=(f.x+(f.x2-f.x)*p)*s,y=(f.y+(f.y2-f.y)*p)*s-Math.sin(p*Math.PI)*s*.4,an=Math.atan2(f.y2-f.y,f.x2-f.x);{const p0=Math.max(0,p-.3),x0=(f.x+(f.x2-f.x)*p0)*s,y0=(f.y+(f.y2-f.y)*p0)*s-Math.sin(p0*Math.PI)*s*.4,tg=g.createLinearGradient(x0,y0,x,y);tg.addColorStop(0,'rgba(255,240,200,0)');tg.addColorStop(1,'rgba(255,240,200,.7)');g.strokeStyle=tg;g.lineWidth=2.5;g.lineCap='round';g.beginPath();g.moveTo(x0,y0);g.lineTo(x,y);g.stroke()}g.save();g.translate(x,y);g.rotate(an);g.strokeStyle='#d8c8a0';g.lineWidth=1.6;g.beginPath();g.moveTo(-s*.35,0);g.lineTo(0,0);g.stroke();g.fillStyle='#cfd3d6';g.beginPath();g.moveTo(3,0);g.lineTo(-3,-2.5);g.lineTo(-3,2.5);g.fill();g.fillStyle='#e2452f';g.beginPath();g.moveTo(-s*.35,0);g.lineTo(-s*.28,-3);g.lineTo(-s*.25,0);g.lineTo(-s*.28,3);g.fill();g.restore()}
  if(f.k=='slash'){g.fillStyle='rgba(255,250,235,.85)';const x=f.x*s,y=f.y*s,R0=s*.38,st=f.f>0?-2.2:-1.2+Math.PI*0,en=st+1.6;g.beginPath();g.arc(x,y,R0,st,en);g.arc(x+f.f*s*.06,y+s*.04,R0*.8,en,st,true);g.fill()}
  if(f.k=='spark'){g.strokeStyle=f.c||'#ffe6a8';g.lineWidth=2;for(let i=0;i<6;i++){const an=i*1.05+f.x,r1=s*.08*(1-a)+s*.05,r2=r1+s*.15*(1-a*.5);g.beginPath();g.moveTo(f.x*s+Math.cos(an)*r1,f.y*s+Math.sin(an)*r1);g.lineTo(f.x*s+Math.cos(an)*r2,f.y*s+Math.sin(an)*r2);g.stroke()}}
  if(f.k=='fire'){for(let i=0;i<14;i++){const rr=1.1*(1-a*.5),an=i*.45;g.fillStyle=['#ffd27a','#ffb347','#e2452f'][i%3];g.beginPath();g.arc((f.x+Math.cos(an)*rr*(i%2?.6:1))*s,(f.y+Math.sin(an)*rr*.6*(i%2?.6:1))*s-(1-a)*s*.4,s*.22*a+3,0,7);g.fill()}}
  if(f.k=='smoke'){for(let i=0;i<10;i++){g.fillStyle=i%2?'rgba(190,195,180,.5)':'rgba(140,150,135,.5)';g.beginPath();g.arc((f.x+Math.cos(i*.63)*1.2*(1.4-a))*s,(f.y+Math.sin(i*.63)*.7*(1.4-a))*s-(1-a)*s*.3,s*(.35+.2*(1-a)),0,7);g.fill()}}
  if(f.k=='glow'||f.k=='ring'){g.strokeStyle=f.k=='ring'?'#ffd27a':'#fff2c9';g.lineWidth=3*a+1;g.beginPath();g.ellipse(f.x*s,f.y*s,s*(1.6-a)*(f.k=='ring'?3:1.2),s*(1.6-a)*(f.k=='ring'?1.6:.7),0,0,7);g.stroke()}
  g.globalAlpha=1}
 const M=MOTE[C.terr],t=ts/1000;g.fillStyle=M[0];
 for(let i=0;i<22;i++){const sp=.2+(i*37%10)/20,x=((i*97.3+t*sp*30*(M[2]?.3:1)+Math.sin(t+i)*10)%w+w)%w,y=((i*53.1+t*sp*25*M[2])%h+h)%h;g.globalAlpha=M[1]*(.5+.5*Math.sin(t*2+i));g.beginPath();g.arc(x,y,1.5+(i%3)*.6,0,7);g.fill()}
 g.globalAlpha=1;
 g.textAlign='center';g.font=`700 ${Math.max(12,s*.32)}px "Alegreya Sans",sans-serif`;
 {const fh=parseInt(g.font)||14,lab=[],put=[];for(const f of C.ft){let y=(f.y-.3-(f.o||0)*.3-(1-f.t)*.22)*s;if(y<fh+4)y=(f.y+.5+(f.o||0)*.34+(1-f.t)*.4)*s;const hw=g.measureText(f.s).width/2+4,fx=Math.max(hw,Math.min(w-hw,f.x*s+(f.x>W/2?-1:1)*s*.62));lab.push({f,fx,y,hw})}
 lab.sort((a,b)=>b.f.t-a.f.t);for(const L of lab){let dir=-1,tries=0;const hit=()=>put.some(P=>Math.abs(P.fx-L.fx)<P.hw+L.hw&&Math.abs(P.y-L.y)<fh+1);while(hit()&&tries++<12){L.y+=dir*(fh+2);if(L.y<fh+4){dir=1;L.y=fh+4}}L.y=Math.max(fh+4,Math.min(h-6,L.y));put.push(L)}
 for(const L of lab){const f=L.f;g.globalAlpha=Math.min(1,f.t*2);g.lineWidth=3;g.strokeStyle='#0b1716';g.strokeText(f.s,L.fx,L.y);g.fillStyle=f.c;g.fillText(f.s,L.fx,L.y)}}
 g.globalAlpha=1;g.setTransform(dpr,0,0,dpr,0,0);
 if(C.hf>0){const v=g.createRadialGradient(w/2,h/2,h*.35,w/2,h/2,w*.7);v.addColorStop(0,'rgba(230,30,20,0)');v.addColorStop(.6,`rgba(230,30,20,${C.hf*.15})`);v.addColorStop(1,`rgba(255,40,25,${Math.min(.32,C.hf*.7)})`);g.fillStyle=v;g.fillRect(0,0,w,h)}
 if(C.paused&&!C.over){g.fillStyle='rgba(8,16,15,.25)';g.fillRect(0,0,w,h);g.strokeStyle='rgba(214,179,111,.55)';g.lineWidth=2;g.strokeRect(3,3,w-6,h-6);g.textBaseline='alphabetic'}}
function mixc(a,b,t){const A=parseInt(a.slice(1),16),Bv=parseInt(b.slice(1),16),f=(sh)=>Math.round((A>>sh&255)*(1-t)+(Bv>>sh&255)*t);return '#'+((1<<24)|(f(16)<<16)|(f(8)<<8)|f(0)).toString(16).slice(1)}
function sprite(g,u,s,isSel,ts){
 const sc=(u.sc||1)*(s<32?1.85:s<45?1.6:1.38),z=s*sc,f=u.face||1,hurt=u.hu>0,P=c=>hurt&&!u.dead?(c&&c[0]=='#'&&c.length==7?mixc(c,u.hu>.1?'#fff6e8':'#ff5a4a',u.hu>.1?.55:.33):c):c;
 g.save();g.translate(u.x*s,u.y*s);
 if(!u.dead){
  if(isSel){const rg=g.createRadialGradient(0,z*.33,0,0,z*.33,z*.45);rg.addColorStop(0,'#ffd27a88');rg.addColorStop(1,'#ffd27a00');g.fillStyle=rg;g.save();g.scale(1,.33);g.beginPath();g.arc(0,z,z*.45,0,7);g.fill();g.restore()}
  if(u.side=='e'){g.strokeStyle='#e2452f';g.globalAlpha=.55;g.lineWidth=1.5;g.beginPath();g.ellipse(0,z*.33,z*(QUAD(u)?.38:.28),z*.09,0,0,7);g.stroke();g.setLineDash([]);g.globalAlpha=1}
  if(u.side=='p'||u.side=='a'){g.strokeStyle=isSel?'#ffd27a':'#5fd3c0';g.globalAlpha=isSel?.95:.5;g.lineWidth=isSel?3:1.5;g.beginPath();g.ellipse(0,z*.33,z*.3,z*.1,0,0,7);g.stroke();if(isSel){g.globalAlpha=.35+.25*Math.sin(ts/200);g.beginPath();g.ellipse(0,z*.33,z*.38,z*.13,0,0,7);g.stroke()}g.globalAlpha=1}
  if(u.fx.talo||u.fx.haste||u.fx.stone){g.fillStyle=u.fx.stone?'rgba(180,170,150,.25)':'rgba(255,210,122,.18)';g.beginPath();g.ellipse(0,0,s*.38,s*.5,0,0,7);g.fill()}}
 g.scale(z,z);
 g.fillStyle=typeof G3!='undefined'&&G3.on?'rgba(0,0,0,.2)':'rgba(0,0,0,.38)';g.beginPath();g.ellipse(.03,.33,QUAD(u)?.36:.24,.07,0,0,7);g.fill();
 g.scale(f,1);
 if(u.dead){const d0=u.df||1,d=d0*d0*(3-2*d0);g.globalAlpha=1-.45*d;if(QUAD(u)){const yc=u.k=='bear'?.0:.055;g.translate(0,.3);g.scale(1,1-.35*d);g.translate(0,-.3);g.translate(0,yc);g.scale(1,1-2*d);g.translate(0,-yc)}else{g.translate(0,.32);g.rotate(-Math.PI/2*d);g.translate(0,-.32)}}
 const sw=u.mvg&&!u.dead?Math.sin(u.ph||0):0,bob=u.mvg&&!u.dead?-Math.abs(Math.cos(u.ph||0))*.025:Math.sin(ts/650+u.y*3)*.007;
 const p=u.at>0?1-u.at/.28:0,atk=u.at>0?Math.sin(p*Math.PI):0;
 g.translate(atk*.15-(hurt?.11*Math.min(1,u.hu/.18):0),bob);if(!u.dead){const br=hurt?.06*Math.min(1,u.hu/.18):0,bre=Math.sin(ts/520+u.y*3+u.x)*.014;g.translate(0,.3);g.scale(1+br+atk*.04,1-br+bre-atk*.03);g.translate(0,-.3)}if(atk>0&&!u.dead)g.rotate(atk*.12);
 if(u.k=='golem')golem(g,u,sw,p,P,ts);else if(u.k=='hanger')hanger(g,u,P,ts);else if(QUAD(u))wolf(g,u,sw,atk,P);else if(u.k=='bones'||u.k=='drowned')bones(g,u,sw,p,P,ts);else if(u.k=='cult')cultist(g,u,sw,p,P,ts);else human(g,u,sw,p,P);
 if(!u.dead&&typeof SPEC!='undefined'&&SPEC[u.f])SPEC[u.f](g,u,ts);
 if(u.fx.stun&&!u.dead){g.fillStyle='#e9dfc6';for(let i=0;i<3;i++){const an=ts/250+i*2.1;g.beginPath();g.arc(Math.cos(an)*.14,-.48+Math.sin(an)*.04,.025,0,7);g.fill()}}
 g.restore();}

function hbar(g,u,s){
 if(u.boss){const el=$('bossb');if(el){el.hidden=false;const i=el.querySelector('i');if(i)i.style.width=(100*u.hp/u.max)+'%'}return}
 const sc=(u.sc||1)*(s<32?1.85:s<45?1.6:1.38),z=s*sc,B=0,bw=B?s*1.9:s*.62*Math.min(1.3,sc),bx=u.x*s-bw/2,by=Math.max(B?20:4,u.y*s-z*(B?.9:.56)),bh=B?6:5;
 if(typeof TAG!='undefined'&&TAG[u.f]&&!u.dead){g.save();g.font='bold 11px "Alegreya Sans",sans-serif';g.textAlign='center';g.lineWidth=3;g.strokeStyle='#0b1716';const tw=g.measureText(TAG[u.f]).width/2+3,tx=Math.max(tw,Math.min(g.canvas.width/(window.devicePixelRatio||1)-tw,u.x*s)),ty=by>16?by-4:u.y*s+z*.5;g.strokeText(TAG[u.f],tx,ty);g.fillStyle='#ffd27a';g.fillText(TAG[u.f],tx,ty);g.restore()}
 const rr=(x,y,ww,hh,rd)=>{g.beginPath();g.roundRect?g.roundRect(x,y,ww,hh,rd):g.rect(x,y,ww,hh)};
 g.fillStyle='rgba(8,16,15,.9)';rr(bx-2,by-2,bw+4,bh+4,4);g.fill();g.strokeStyle=B?'#d6b36f':'rgba(239,230,211,.25)';g.lineWidth=1;g.stroke();
 const fr=u.hp/u.max,gr=g.createLinearGradient(0,by,0,by+bh);if(u.side=='a'){gr.addColorStop(0,'#9cc8ff');gr.addColorStop(1,'#2f5a9a')}else if(u.side=='p'){gr.addColorStop(0,'#8fe0cf');gr.addColorStop(1,'#2f7a6e')}else{gr.addColorStop(0,'#ff7a5e');gr.addColorStop(1,'#a82a18')}g.fillStyle=gr;if(fr>0){rr(bx,by,bw*fr,bh,2);g.fill()}
 if(B){g.font=`${Math.max(13,s*.3)}px "IM Fell English SC",serif`;g.textAlign='center';g.lineWidth=3;g.strokeStyle='#0b1716';g.strokeText(u.n,u.x*s,by-5);g.fillStyle='#ffd27a';g.fillText(u.n,u.x*s,by-5)}}
const LN=(g,w,c,p)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.stroke()};
const CIR=(g,x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
function armRot(u,p){if(u.wk=='bow'||u.wk=='xbow'||u.wk=='warbow')return -1.5;if(p<=0)return -.6;return p<.4?-.6-2*(p/.4):-2.6+2.4*((p-.4)/.6)}
function arm(g,u,p,c,P,hand){
 g.save();g.translate(.06,-.13);g.rotate(armRot(u,p));LN(g,.055,P(c),[0,0,.01,.14]);CIR(g,.015,.155,.03,P(hand));
 const k=u.wk=='warbow'?'bow':u.wk;
 if(k=='bow'){const dr=u.tgt&&!u.dead?Math.max(0,Math.min(1,1-u.t/.9)):0;LN(g,.025,P('#8a5a2b'),[]);g.strokeStyle=P('#8a5a2b');g.lineWidth=.03;g.beginPath();g.moveTo(-.22,.15);g.quadraticCurveTo(.02,.34,.26,.15);g.stroke();LN(g,.008,'#e9dfc6',[-.22,.15,.02,.15-.14*dr,.26,.15]);if(dr>.1)LN(g,.012,'#d8c8a0',[.02,.15-.14*dr,.02,.45])}
 else if(k=='xbow'){LN(g,.04,P('#6b4a2b'),[.015,.05,.015,.36]);g.strokeStyle=P('#7d8388');g.lineWidth=.025;g.beginPath();g.moveTo(-.13,.3);g.quadraticCurveTo(.015,.38,.16,.3);g.stroke();LN(g,.006,'#e9dfc6',[-.13,.3,.015,.22,.16,.3])}
 else if(k=='axe'){g.save();g.translate(.015,.155);g.rotate(-.2);LN(g,.032,P('#5a3a22'),[-.05,0,.36,0]);g.fillStyle=P('#9aa0a4');g.beginPath();g.moveTo(.27,-.02);g.lineTo(.36,-.12);g.quadraticCurveTo(.42,0,.36,.09);g.lineTo(.27,.02);g.fill();LN(g,.01,'rgba(255,255,255,.5)',[.36,-.11,.39,0]);g.restore()}
 else if(k=='spear'){g.save();g.translate(.015,.155);g.rotate(-.2);LN(g,.026,P('#6b4a2b'),[-.2,0,.55,0]);g.fillStyle=P('#cfd3d6');g.beginPath();g.moveTo(.53,-.03);g.lineTo(.68,0);g.lineTo(.53,.03);g.fill();LN(g,.03,P('#3a2a1c'),[.5,-.04,.5,.04]);g.restore()}
 else if(k){const len=k=='dagger'?.18:k=='mace'?.3:.4;g.save();g.translate(.015,.155);g.rotate(-.2);
  if(k=='mace'){LN(g,.03,P('#5a3a22'),[-.04,0,len,0]);g.fillStyle=P('#9aa0a4');g.beginPath();for(let i=0;i<6;i++){const an=i*1.047;g.lineTo(len+Math.cos(an)*.075,Math.sin(an)*.075);g.lineTo(len+Math.cos(an+.52)*.045,Math.sin(an+.52)*.045)}g.fill();CIR(g,len-.01,-.015,.02,'rgba(255,255,255,.4)')}
  else{const bl=u.side=='e'&&u.k=='bones'?'#8a6a4a':'#d4d8db';g.fillStyle=P(bl);g.beginPath();g.moveTo(.04,-.018);g.lineTo(len,-.008);g.lineTo(len+.05,0);g.lineTo(len,.008);g.lineTo(.04,.018);g.fill();LN(g,.008,'rgba(255,255,255,.55)',[.05,-.006,len,-.003]);LN(g,.03,P('#6b5a3a'),[.035,-.06,.035,.06]);LN(g,.03,P('#3a2a1c'),[-.04,0,.03,0]);CIR(g,-.05,0,.02,P('#d6b36f'))}
  g.restore()}
 if(u.fx&&u.fx.talo&&k&&k!='bow'&&k!='xbow')CIR(g,.2,.2,.06,'rgba(255,210,122,.35)');
 g.restore()}
function head(g,u,P){
 const hc=u.hc||'#3b2b1e',hd=P('#e0b892');
 LN(g,.05,P('#c9a27a'),[.01,-.2,.01,-.17]);
 if(u.hg=='cowl'){g.fillStyle=P('#6c6964');g.beginPath();g.moveTo(-.12,-.15);g.quadraticCurveTo(-.13,-.42,.02,-.4);g.quadraticCurveTo(.13,-.38,.12,-.22);g.lineTo(.1,-.15);g.fill()}
 CIR(g,.015,-.28,.088,hd);g.fillStyle='rgba(120,70,40,.25)';g.beginPath();g.arc(.015,-.28,.088,Math.PI*.5,Math.PI*1.5);g.fill();
 CIR(g,.065,-.29,.013,'#1a1512');LN(g,.012,P('#b8875f'),[.1,-.275,.11,-.255]);
 if(u.beard)g.fillStyle=P(hc),g.beginPath(),g.moveTo(-.02,-.25),g.quadraticCurveTo(.04,-.15,.1,-.24),g.lineTo(.06,-.22),g.fill();
 const H=u.hg;
 if(H=='helm'){g.fillStyle=P('#9aa0a4');g.beginPath();g.arc(.015,-.3,.095,Math.PI,0);g.fill();g.fillStyle=P('#7d8388');g.beginPath();g.ellipse(.015,-.3,.16,.035,0,0,7);g.fill();CIR(g,-.02,-.36,.02,'rgba(255,255,255,.45)')}
 else if(H=='cowl'){g.fillStyle=P('#5a5752');g.beginPath();g.arc(.0,-.3,.1,Math.PI*.9,Math.PI*1.9);g.fill()}
 else if(H=='hood'||H=='dhood'||H=='bhood'){const c=H=='hood'?'#3e5a32':H=='dhood'?'#26221f':shade(u.col||'#5b3a22',-.25);g.fillStyle=P(c);g.beginPath();g.moveTo(-.13,-.16);g.quadraticCurveTo(-.12,-.44,.04,-.4);g.quadraticCurveTo(.13,-.36,.11,-.27);g.quadraticCurveTo(.06,-.36,-.02,-.33);g.quadraticCurveTo(-.06,-.25,-.04,-.16);g.fill();LN(g,.02,P(shade(c,-.3)),[-.13,-.16,-.2,-.05])}
 else if(H=='cap'){g.fillStyle=P('#26221f');g.beginPath();g.ellipse(.0,-.355,.1,.045,0,0,7);g.fill();g.fillRect(-.07,-.4,.14,.05)}
 else if(H=='hat'){g.fillStyle=P('#6b4a2b');g.beginPath();g.ellipse(.015,-.335,.17,.035,0,0,7);g.fill();g.beginPath();g.arc(.015,-.34,.075,Math.PI,0);g.fill();LN(g,.015,P('#e2452f'),[-.05,-.355,.08,-.355])}
 else{g.fillStyle=P(hc);g.beginPath();g.arc(.005,-.3,.092,Math.PI*.95,Math.PI*1.95);g.fill();g.beginPath();g.moveTo(-.08,-.3);g.quadraticCurveTo(-.1,-.22,-.06,-.2);g.lineTo(-.03,-.3);g.fill()}}
function human(g,u,sw,p,P){
 const ef=u.side=='e'?u.f:null;if(ef=='chief')u.hc='#a8401e';
 if(ef=='brig'||ef=='chief'||ef=='cutpurse'){const cc=P(ef=='chief'?'#6e140c':ef=='cutpurse'?'#1e1b18':'#3a2e24');g.fillStyle=cc;g.beginPath();g.moveTo(-.1,-.2);g.quadraticCurveTo(-.28,-.02,-.27-sw*.03,.24);for(let i=0;i<5;i++)g.lineTo(-.22+i*.06,i%2?.17:.25);g.lineTo(.02,-.18);g.fill();g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.moveTo(-.1,-.2);g.quadraticCurveTo(-.2,0,-.2,.2);g.lineTo(-.27-sw*.03,.24);g.quadraticCurveTo(-.28,-.02,-.1,-.2);g.fill()}
 if(ef=='archer'){g.save();g.translate(-.1,-.08);g.rotate(-.35);g.fillStyle=P('#4a3220');g.fillRect(-.04,-.14,.08,.28);g.fillStyle=P('#6b4a2b');g.fillRect(-.04,-.14,.08,.03);[-.02,0,.02].forEach((x,i)=>{LN(g,.006,'#d8c8a0',[x,-.14,x,-.21]);g.fillStyle=i==1?'#e2452f':'#efe6d3';g.beginPath();g.moveTo(x,-.22);g.lineTo(x-.015,-.18);g.lineTo(x+.015,-.18);g.fill()});g.restore()}
 if(ef=='guard'){g.save();g.translate(-.12,-.02);g.fillStyle=P('#2a3350');g.beginPath();g.arc(0,0,.14,0,7);g.fill();g.strokeStyle=P('#9aa0a4');g.lineWidth=.02;g.stroke();g.fillStyle=P('#d6b36f');g.beginPath();g.moveTo(-.03,-.05);g.quadraticCurveTo(-.035,.03,-.06,.05);g.lineTo(.06,.05);g.quadraticCurveTo(.035,.03,.03,-.05);g.quadraticCurveTo(0,-.08,-.03,-.05);g.fill();g.restore()}
 const col=u.col||'#888',dk=shade(col,-.4),tr=P(u.side=='p'?'#3a2e24':'#2e2a22'),bt=P('#2a1c12');
 LN(g,.05,P(dk),[-.07,-.13,-.11,-.02,-.09,.06]);
 LN(g,.065,tr,[-.03,.1,-.04-sw*.07,.21,-.05-sw*.11,.29]);g.fillStyle=bt;g.beginPath();g.ellipse(-.04-sw*.11,.31,.05,.025,0,0,7);g.fill();
 if(u.side=='p'){g.fillStyle=P(dk);g.beginPath();g.moveTo(-.1,-.18);g.quadraticCurveTo(-.24,.02,-.22-sw*.03,.22);g.lineTo(-.05,.17);g.fill()}
 g.fillStyle=P(col);g.beginPath();g.moveTo(-.12,-.17);g.quadraticCurveTo(0,-.21,.12,-.17);g.lineTo(.15,.13);g.quadraticCurveTo(0,.17,-.15,.13);g.closePath();g.fill();
 const a=u.ar;
 if(a=='plate'){const pg=g.createLinearGradient(-.14,0,.14,0);pg.addColorStop(0,P('#d5dadd'));pg.addColorStop(.45,P('#9aa0a4'));pg.addColorStop(1,P('#5e6468'));g.fillStyle=pg;g.beginPath();g.moveTo(-.12,-.17);g.quadraticCurveTo(0,-.2,.12,-.17);g.lineTo(.13,.06);g.quadraticCurveTo(0,.12,-.13,.06);g.fill();LN(g,.008,'rgba(255,255,255,.6)',[-.07,-.15,-.08,.03]);LN(g,.006,'rgba(0,0,0,.35)',[0,-.18,0,.09]);g.fillStyle=P('#b8bec2');g.beginPath();g.ellipse(-.13,-.15,.07,.05,-.3,0,7);g.fill();g.beginPath();g.ellipse(.13,-.15,.07,.05,.3,0,7);g.fill()}
 else if(a=='mail'){g.fillStyle=P('#868d92');g.beginPath();g.moveTo(-.115,-.16);g.lineTo(.115,-.16);g.lineTo(.14,.08);g.lineTo(-.14,.08);g.fill();g.strokeStyle='rgba(30,30,30,.35)';g.lineWidth=.008;for(let y=-.13;y<.08;y+=.035){g.beginPath();for(let x=-.11;x<.12;x+=.03){g.moveTo(x+.012,y);g.arc(x,y,.012,0,Math.PI)}g.stroke()}}
 else if(a=='gambeson'){g.fillStyle=P('#b3a283');g.beginPath();g.moveTo(-.115,-.16);g.lineTo(.115,-.16);g.lineTo(.14,.1);g.lineTo(-.14,.1);g.fill();g.strokeStyle='rgba(60,40,20,.35)';g.lineWidth=.01;g.beginPath();for(let y=-.12;y<.1;y+=.04){g.moveTo(-.12,y);g.lineTo(.13,y)}g.stroke()}
 else if(a=='leather'){g.fillStyle=P('#6b4a2b');g.beginPath();g.moveTo(-.1,-.16);g.lineTo(-.02,-.16);g.lineTo(0,.06);g.lineTo(-.13,.06);g.fill();g.beginPath();g.moveTo(.1,-.16);g.lineTo(.04,-.16);g.lineTo(.03,.06);g.lineTo(.13,.06);g.fill()}
 g.fillStyle='rgba(0,0,0,.2)';g.beginPath();g.moveTo(-.12,-.17);g.quadraticCurveTo(-.05,-.2,-.03,-.19);g.lineTo(-.04,.15);g.quadraticCurveTo(-.1,.15,-.15,.13);g.fill();
 LN(g,.012,'rgba(255,255,255,.18)',[.11,-.16,.14,.1]);
 g.fillStyle=P('#2a1c12');g.fillRect(-.15,.05,.3,.035);g.fillStyle='#d6b36f';g.fillRect(.02,.05,.03,.035);
 LN(g,.065,tr,[.03,.1,.04+sw*.07,.21,.05+sw*.11,.29]);g.fillStyle=bt;g.beginPath();g.ellipse(.06+sw*.11,.31,.05,.025,0,0,7);g.fill();
 if(ef=='guard'){g.fillStyle=P('#3f4a6a');g.beginPath();g.moveTo(-.09,-.16);g.lineTo(.09,-.16);g.lineTo(.1,.16);g.lineTo(-.1,.16);g.fill();g.fillStyle='rgba(0,0,0,.25)';g.fillRect(-.09,-.16,.06,.32);LN(g,.012,P('#d6b36f'),[-.09,-.16,.09,-.16]);g.fillStyle=P('#d6b36f');g.beginPath();g.moveTo(0,-.08);g.quadraticCurveTo(-.03,-.06,-.035,.0);g.lineTo(-.05,.03);g.lineTo(.05,.03);g.lineTo(.035,0);g.quadraticCurveTo(.03,-.06,0,-.08);g.fill();CIR(g,0,.045,.012,P('#d6b36f'));g.fillStyle=P('#2a1c12');g.fillRect(-.1,.05,.2,.03)}
 if(ef=='castellan'){g.fillStyle=P('#3e3a36');g.beginPath();g.moveTo(-.08,-.1);g.lineTo(.08,-.1);g.lineTo(.09,.2);g.lineTo(-.09,.2);g.fill();g.fillStyle=P('#d6b36f');g.beginPath();g.moveTo(0,-.04);g.quadraticCurveTo(-.03,-.02,-.035,.04);g.lineTo(-.05,.07);g.lineTo(.05,.07);g.lineTo(.035,.04);g.quadraticCurveTo(.03,-.02,0,-.04);g.fill();g.fillStyle=P('#7a1a12');g.beginPath();g.moveTo(-.12,-.18);g.quadraticCurveTo(-.3,0,-.28-sw*.03,.27);g.lineTo(-.16,.25);g.lineTo(-.06,-.18);g.fill()}
 if(ef=='chief'){for(let i=0;i<9;i++)CIR(g,-.13+i*.033,-.17+Math.abs(i-4)*.006,.045,P(i%2?'#5a4a3a':'#6e5c48'));for(let i=0;i<5;i++)LN(g,.01,P('#8a7a62'),[-.11+i*.06,-.2,-.1+i*.06,-.15])}
 head(g,u,P);
 if(ef=='brig'||ef=='archer'||ef=='cutpurse'){g.fillStyle=P(ef=='archer'?'#3a4220':ef=='cutpurse'?'#1a1714':'#5a1e16');g.beginPath();g.moveTo(-.07,-.27);g.quadraticCurveTo(.03,-.25,.115,-.275);g.lineTo(.105,-.2);g.quadraticCurveTo(.02,-.17,-.07,-.21);g.fill();LN(g,.008,'rgba(0,0,0,.35)',[-.05,-.24,.1,-.245])}
 if(ef=='chief'){g.fillStyle=P('#a8401e');for(let i=0;i<2;i++){g.beginPath();g.moveTo(.0+i*.05,-.22);g.quadraticCurveTo(.02+i*.05,-.12,.0+i*.05,-.07);g.lineTo(.03+i*.05,-.08);g.quadraticCurveTo(.05+i*.05,-.14,.04+i*.05,-.22);g.fill();CIR(g,.015+i*.05,-.075,.012,P('#d6b36f'))}}
 arm(g,u,p,col,P,'#e0b892')}
function cultist(g,u,sw,p,P,ts){
 const B=u.boss,top=B?-.56:-.45,rb=P(B?'#b5afa3':'#8d8a84'),rd=P(B?'#5e5a52':'#4a4743'),t=ts/1000;
 if(!u.dead){g.fillStyle='rgba(200,190,170,.55)';for(let i=0;i<(B?10:4);i++){const ph=(t*.25+i*.37+u.y)%1,x=Math.sin(i*2.3+t*.7)*.22,y=.25-ph*.8;g.globalAlpha=Math.sin(ph*Math.PI)*.7;g.fillRect(x,y,.018,.012);g.globalAlpha=1}}
 if(B){const ag=g.createRadialGradient(0,-.1,0,0,-.1,.55);ag.addColorStop(0,'rgba(255,190,110,.22)');ag.addColorStop(1,'rgba(255,190,110,0)');g.fillStyle=ag;g.fillRect(-.6,-.7,1.2,1.2);for(let i=0;i<9;i++){const an=t*1.1+i*.7;CIR(g,Math.cos(an)*.34,-.3+Math.sin(an)*.1,.016,'rgba(220,210,190,.7)')}}
 if(B){const yt=-.95,sw2=Math.sin(t*2.2)*.18;LN(g,.035,P('#3a2a1c'),[-.13,-.15,-.15,yt]);LN(g,.035,P('#3a2a1c'),[.13,-.15,.15,yt]);LN(g,.045,P('#4e3520'),[-.22,yt,.22,yt]);CIR(g,-.22,yt,.025,P('#d6b36f'));CIR(g,.22,yt,.025,P('#d6b36f'));g.save();g.translate(0,yt+.02);g.rotate(sw2);const bg=g.createLinearGradient(-.12,0,.12,0);bg.addColorStop(0,P('#6a4a24'));bg.addColorStop(.35,P('#f0cf88'));bg.addColorStop(1,P('#5a3c1c'));g.fillStyle=bg;g.beginPath();g.moveTo(-.07,.03);g.quadraticCurveTo(-.08,.14,-.13,.2);g.lineTo(.13,.2);g.quadraticCurveTo(.08,.14,.07,.03);g.quadraticCurveTo(0,-.02,-.07,.03);g.fill();LN(g,.012,'#1a1512',[.0,.05,.03,.11,.0,.17]);LN(g,.012,P('#8a6a34'),[-.13,.2,.13,.2]);CIR(g,0,.23,.025,'#d8b878');if(!u.dead){g.globalCompositeOperation='lighter';CIR(g,0,.12,.16,'rgba(255,200,110,.12)');g.globalCompositeOperation='source-over'}g.restore()}
 const gr=g.createLinearGradient(0,top,0,.33);gr.addColorStop(0,rb);gr.addColorStop(.6,rb);gr.addColorStop(1,P('#2e2a26'));
 g.fillStyle=gr;g.beginPath();g.moveTo(-.02,top);g.quadraticCurveTo(-.17,top+.05,-.17,-.12);g.lineTo(-.21+sw*.03,.31);
 for(let i=0;i<7;i++)g.lineTo(-.21+sw*.03+(i+.5)*.06,.31+(i%2?.0:.03)+Math.sin(t*3+i)*.006);
 g.lineTo(.21-sw*.03,.31);g.lineTo(.16,-.12);g.quadraticCurveTo(.15,top+.08,-.02,top);g.fill();
 g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.moveTo(-.02,top);g.quadraticCurveTo(-.17,top+.05,-.17,-.12);g.lineTo(-.21+sw*.03,.31);g.lineTo(-.07,.32);g.lineTo(-.04,-.2);g.fill();
 g.strokeStyle=rd;g.lineWidth=.008;[[-.1,.0,-.13,.28],[.0,.02,.0,.3],[.09,.0,.12,.28]].forEach(([a,b,c,d])=>{g.beginPath();g.moveTo(a,b);g.quadraticCurveTo((a+c)/2+.02,(b+d)/2,c,d);g.stroke()});
 const st=P(B?'#a8261a':'#8a2216');g.fillStyle=st;g.beginPath();g.moveTo(-.05,-.2);g.lineTo(.0,-.2);g.lineTo(-.01,.24);g.lineTo(-.06,.24);g.fill();g.beginPath();g.moveTo(.05,-.2);g.lineTo(.1,-.2);g.lineTo(.11,.24);g.lineTo(.06,.24);g.fill();
 if(B){LN(g,.01,P('#d6b36f'),[-.06,.24,-.01,.24]);LN(g,.01,P('#d6b36f'),[.06,.24,.11,.24]);LN(g,.012,P('#d6b36f'),[-.2,.3,.2,.3]);[-.02,.08].forEach(x=>{g.fillStyle=P('#d6b36f');g.beginPath();g.arc(x+.005,.1,.018,Math.PI,0);g.lineTo(x+.025,.12);g.lineTo(x-.015,.12);g.fill()})}
 LN(g,.018,P('#c9b27a'),[-.16,.03,.16,.03]);LN(g,.012,P('#c9b27a'),[.1,.03,.12,.13]);CIR(g,.12,.14,.015,P('#c9b27a'));
 g.fillStyle=P(B?'#a39d90':'#7d7a74');g.beginPath();g.moveTo(-.12,-.18);g.quadraticCurveTo(-.13,top+.04,-.02,top);g.quadraticCurveTo(.13,top+.04,.13,-.2);g.quadraticCurveTo(.0,-.15,-.12,-.18);g.fill();
 if(B){LN(g,.012,P('#d6b36f'),[-.12,-.18,-.1,top+.1,-.02,top+.01]);CIR(g,-.02,top,.02,P('#d6b36f'))}
 g.fillStyle='#0d0a09';g.beginPath();g.ellipse(.04,-.28,.075,.09,0,0,7);g.fill();
 const mk=P(B?'#e6c98a':'#e9e2d2');g.fillStyle=mk;g.beginPath();g.ellipse(.05,-.275,.052,.07,0,0,7);g.fill();g.fillStyle='rgba(0,0,0,.18)';g.beginPath();g.ellipse(.035,-.275,.03,.068,0,0,7);g.fill();
 g.fillStyle='#120d0b';g.beginPath();g.ellipse(.03,-.295,.013,.008,-.2,0,7);g.ellipse(.07,-.295,.013,.008,.2,0,7);g.fill();g.beginPath();g.ellipse(.05,-.24,.014,.02,0,0,7);g.fill();
 if(!u.dead){const eg='#ff7a3a';CIR(g,.03,-.295,.005,eg);CIR(g,.07,-.295,.005,eg);g.save();g.globalCompositeOperation='lighter';CIR(g,.05,-.295,.045,'rgba(255,120,60,.14)');g.restore()}
 LN(g,.006,'rgba(138,34,22,.8)',[.03,-.285,.028,-.26]);LN(g,.006,'rgba(138,34,22,.8)',[.07,-.285,.072,-.26]);
 if(B){g.save();g.translate(-.17,-.04);g.rotate(Math.sin(t*3.3)*.25);LN(g,.02,'#3a2a1c',[0,-.1,0,-.02]);const bg=g.createLinearGradient(-.1,0,.1,0);bg.addColorStop(0,P('#7a5a30'));bg.addColorStop(.4,P('#e0bf78'));bg.addColorStop(1,P('#6a4a24'));g.fillStyle=bg;g.beginPath();g.moveTo(-.06,-.02);g.quadraticCurveTo(-.07,.1,-.1,.14);g.lineTo(.1,.14);g.quadraticCurveTo(.07,.1,.06,-.02);g.quadraticCurveTo(0,-.06,-.06,-.02);g.fill();LN(g,.008,'#1a1512',[-.01,.0,.02,.06,-.01,.1]);CIR(g,0,.16,.02,'#d8b878');g.restore()}
 arm(g,u,p,B?'#9a958a':'#7a7771',P,'#b8a890')}
function bones(g,u,sw,p,P,ts){
 const t=ts/1000;
 if(u.k=='drowned'){
  const sk=P('#9db3a2'),skd=P('#6e8a7a'),cl=P('#2f4a42');
  if(!u.dead){g.fillStyle='rgba(30,60,60,.45)';g.beginPath();g.ellipse(0,.32,.24,.06,0,0,7);g.fill();g.strokeStyle='rgba(150,200,200,.35)';g.lineWidth=.008;g.beginPath();g.ellipse(0,.32,.18+(t%1)*.08,.045+(t%1)*.02,0,0,7);g.stroke()}
  LN(g,.07,cl,[-.04,.08,-.05-sw*.07,.2,-.06-sw*.1,.3]);LN(g,.07,cl,[.04,.08,.05+sw*.07,.2,.06+sw*.1,.3]);
  const gr=g.createLinearGradient(-.2,0,.2,0);gr.addColorStop(0,P('#1e332e'));gr.addColorStop(.5,cl);gr.addColorStop(1,P('#22392f'));g.fillStyle=gr;g.beginPath();g.moveTo(-.14,-.2);g.quadraticCurveTo(0,-.24,.14,-.2);g.quadraticCurveTo(.22,-.02,.17,.14);for(let i=0;i<6;i++)g.lineTo(.17-(i+1)*.057,i%2?.14:.2);g.quadraticCurveTo(-.22,-.02,-.14,-.2);g.fill();
  g.fillStyle=P('#b8b09a');g.beginPath();g.moveTo(-.07,-.12);g.lineTo(.11,-.12);g.lineTo(.13,.14);g.lineTo(.08,.11);g.lineTo(.04,.15);g.lineTo(-.01,.11);g.lineTo(-.06,.14);g.closePath();g.fill();g.fillStyle='rgba(60,80,50,.45)';g.beginPath();g.ellipse(.03,.08,.06,.04,0,0,7);g.fill();
  LN(g,.012,P('#4f7a4a'),[-.12,-.18,-.15,-.05,-.12,.05]);LN(g,.012,P('#3f6a3a'),[.13,-.16,.17,-.02]);
  CIR(g,.015,-.29,.1,sk);g.fillStyle=skd;g.beginPath();g.arc(.015,-.29,.1,Math.PI*.55,Math.PI*1.45);g.fill();
  g.fillStyle='#0f1a18';g.beginPath();g.ellipse(.035,-.3,.02,.022,0,0,7);g.ellipse(.08,-.3,.017,.02,0,0,7);g.fill();g.beginPath();g.ellipse(.065,-.235,.02,.025,0,0,7);g.fill();
  if(!u.dead){CIR(g,.035,-.3,.007,'#9fe0d0');CIR(g,.08,-.3,.006,'#9fe0d0')}
  g.strokeStyle=P('#3e5f38');g.lineWidth=.014;for(let i=0;i<6;i++){const x=-.08+i*.032;g.beginPath();g.moveTo(x,-.37);g.quadraticCurveTo(x-.03+Math.sin(t*1.5+i)*.01,-.28,x-.02,-.16+(i%2)*.04);g.stroke()}
  for(let i=0;i<2;i++){const dy=(t*.9+u.x+i*.5)%1;g.globalAlpha=1-dy;CIR(g,.12-i*.22,-.05+dy*.35,.012,'rgba(140,200,210,.9)');g.globalAlpha=1}
  const wk=u.wk;u.wk='mace';arm(g,u,p,skd,P,sk);u.wk=wk;return}
 const b=P('#e3dccb'),bd=P('#a69d88'),bk='#16120f';
 if(u.cloak&&!u.dead){const ag=g.createRadialGradient(0,-.1,0,0,-.1,.5);ag.addColorStop(0,'rgba(150,210,255,.2)');ag.addColorStop(1,'rgba(150,210,255,0)');g.fillStyle=ag;g.fillRect(-.5,-.6,1,1)}
 if(u.cloak){const cg=g.createLinearGradient(0,-.2,0,.3);cg.addColorStop(0,P('#2a2824'));cg.addColorStop(1,'rgba(20,20,22,.35)');g.fillStyle=cg;g.beginPath();g.moveTo(-.13,-.21);g.quadraticCurveTo(-.27,0,-.26-sw*.03,.28);for(let i=0;i<6;i++)g.lineTo(-.2+i*.07,(i%2?.2:.3)+Math.sin(t*4+i)*.015);g.lineTo(.16,-.19);g.fill()}
 const leg=(x,ph,c)=>{const k=[x+ph*.07,.19],f=[x+ph*.1,.3];LN(g,.034,c,[x,.1,k[0],k[1]]);LN(g,.028,c,[k[0],k[1],f[0],f[1]]);CIR(g,k[0],k[1],.022,c);g.fillStyle=c;g.beginPath();g.ellipse(f[0]+.02,f[1]+.005,.04,.014,0,0,7);g.fill()};
 leg(-.035,-sw,bd);
 LN(g,.026,bd,[-.05,-.14,-.09,-.03,-.07,.06]);CIR(g,-.07,.07,.018,bd);
 g.fillStyle=b;g.beginPath();g.moveTo(-.08,.06);g.quadraticCurveTo(0,.03,.08,.06);g.lineTo(.07,.12);g.quadraticCurveTo(0,.09,-.07,.12);g.fill();g.fillStyle=bk;g.beginPath();g.ellipse(-.03,.09,.015,.012,0,0,7);g.ellipse(.03,.09,.015,.012,0,0,7);g.fill();
 leg(.035,sw,b);
 for(let i=0;i<6;i++){g.fillStyle=i%2?bd:b;g.fillRect(-.012,.04-i*.035,.024,.026)}
 for(let i=0;i<4;i++){const y=-.15+i*.04,w=.11-i*.012;g.strokeStyle=bd;g.lineWidth=.02;g.beginPath();g.ellipse(0,y,w,.03,0,0,Math.PI);g.stroke();g.strokeStyle=b;g.lineWidth=.014;g.beginPath();g.ellipse(0,y-.004,w,.03,0,.2,Math.PI*.55);g.stroke()}
 LN(g,.024,b,[-.12,-.175,.12,-.175]);CIR(g,-.12,-.17,.024,b);CIR(g,.12,-.17,.024,b);
 LN(g,.05,b,[.012,-.21,.012,-.18]);
 g.fillStyle=b;g.beginPath();g.arc(.015,-.3,.09,Math.PI*.85,Math.PI*2.15);g.quadraticCurveTo(.1,-.22,.07,-.215);g.lineTo(-.02,-.215);g.quadraticCurveTo(-.06,-.24,-.07,-.27);g.fill();
 g.fillStyle=bd;g.beginPath();g.arc(.015,-.3,.09,Math.PI*.75,Math.PI*1.3);g.lineTo(-.03,-.26);g.fill();
 g.fillStyle=b;g.beginPath();g.moveTo(-.01,-.215);g.lineTo(.085,-.22);g.lineTo(.075,-.18);g.lineTo(.0,-.185);g.fill();
 LN(g,.005,bk,[.0,-.205,.08,-.207]);for(let i=0;i<5;i++)LN(g,.004,bk,[.01+i*.016,-.215,.01+i*.016,-.195]);
 g.fillStyle=bk;g.beginPath();g.ellipse(.035,-.3,.024,.028,0,0,7);g.ellipse(.083,-.3,.019,.025,0,0,7);g.fill();g.beginPath();g.moveTo(.06,-.26);g.lineTo(.07,-.24);g.lineTo(.05,-.24);g.fill();
 LN(g,.01,'rgba(0,0,0,.35)',[.0,-.335,.1,-.335]);
 if(!u.dead){g.save();g.globalCompositeOperation='lighter';const pu=.6+.4*Math.sin(t*3+u.x);CIR(g,.035,-.3,.03*pu,'rgba(120,200,255,.35)');CIR(g,.083,-.3,.026*pu,'rgba(120,200,255,.35)');g.restore();CIR(g,.035,-.3,.009,'#cfefff');CIR(g,.083,-.3,.008,'#cfefff')}
 if(u.cloak){const cg=P('#9a7a3a');g.fillStyle=cg;g.beginPath();g.moveTo(-.07,-.36);g.lineTo(-.065,-.44);g.lineTo(-.03,-.38);g.lineTo(.0,-.47);g.lineTo(.03,-.38);g.lineTo(.07,-.44);g.lineTo(.095,-.36);g.closePath();g.fill();LN(g,.014,P('#6a5226'),[-.07,-.36,.095,-.36]);CIR(g,.0,-.4,.012,P('#4fae9f'))}
 const wk=u.wk;u.wk='sword';arm(g,u,p,b,P,b);u.wk=wk}
const QPAL={wolf:['#7b7770','#55524c','#a49f95','#ffd27a'],bear:['#5f432c','#3e2a1c','#80603f','#1a1512'],hound:['#4e4542','#2a2422','#77695f','#ff7a3a']};
function wolf(g,u,sw,atk,P){
 const Q=QPAL[u.k]||QPAL.wolf,fur=P(Q[0]),dk=P(Q[1]),lt=P(Q[2]),bear=u.k=='bear',hd=u.k=='hound',t=performance.now()/1000,w=bear?.065:hd?.032:.04;
 const leg=(x,y,ph,bk,c)=>{const k1=bk?[x+.05+ph*.03,.14]:[x+ph*.04,.15],k2=bk?[x-.01+ph*.07,.23]:[x+ph*.06,.235],pw=[x+ph*.09+(bk?0:.01),.3];
  g.fillStyle=c;g.beginPath();g.moveTo(x-w*1.3,y);g.quadraticCurveTo(x-w*1.5,(y+k1[1])/2,k1[0]-w*.7,k1[1]);g.lineTo(k2[0]-w*.45,k2[1]);g.lineTo(pw[0]-w*.45,pw[1]);g.lineTo(pw[0]+w*.6,pw[1]);g.lineTo(k2[0]+w*.45,k2[1]);g.lineTo(k1[0]+w*.7,k1[1]);g.quadraticCurveTo(x+w*1.5,(y+k1[1])/2,x+w*1.3,y);g.fill();
  g.beginPath();g.ellipse(pw[0]+w*.3,pw[1],w*.95,w*.42,0,0,7);g.fill();
  if(bear)for(let i=0;i<3;i++)LN(g,.007,'#d8cfb8',[pw[0]+w*.7,pw[1]-.012+i*.01,pw[0]+w*1.2,pw[1]-.006+i*.01])};
 leg(-.19,.0,-sw,1,dk);leg(.16,-.02,sw,0,dk);
 if(bear)CIR(g,-.34,-.07,.045,fur);
 else{const tg=hd?dk:fur;g.fillStyle=tg;g.beginPath();g.moveTo(-.24,-.11);g.quadraticCurveTo(-.4,-.13+sw*.02,-.5,.06+sw*.03);g.quadraticCurveTo(-.44,.02,-.38,-.02);g.quadraticCurveTo(-.32,-.04,-.25,-.02);g.fill();if(!hd){g.fillStyle=P(Q[1]);g.beginPath();g.moveTo(-.5,.06+sw*.03);g.quadraticCurveTo(-.49,.0,-.45,-.04);g.lineTo(-.47,.05);g.fill()}}
 const by=bear?-.31:-.19,gr=g.createLinearGradient(0,by,0,.12);gr.addColorStop(0,lt);gr.addColorStop(.45,fur);gr.addColorStop(1,dk);g.fillStyle=gr;g.beginPath();
 if(bear){g.moveTo(-.36,.04);g.quadraticCurveTo(-.42,-.2,-.18,-.25);g.quadraticCurveTo(.02,-.33,.15,-.22);g.quadraticCurveTo(.31,-.16,.31,.0);g.quadraticCurveTo(.27,.13,.1,.12);g.quadraticCurveTo(-.15,.17,-.33,.1)}
 else{g.moveTo(-.29,-.02);g.quadraticCurveTo(-.31,-.15,-.13,-.15);g.quadraticCurveTo(.05,-.18,.17,-.17);g.quadraticCurveTo(.3,-.13,.28,.0);g.quadraticCurveTo(.25,.1,.13,.09);g.quadraticCurveTo(.0,hd?.0:.06,-.14,.05);g.quadraticCurveTo(-.27,.06,-.29,-.02)}
 g.closePath();g.fill();if(hd){g.strokeStyle='rgba(255,150,90,.45)';g.lineWidth=.014;g.stroke()}
 g.strokeStyle=dk;g.lineWidth=.01;for(let i=0;i<9;i++){const x=-.26+i*.05,y=bear?-.24+Math.abs(i-4)*.012:-.155;g.beginPath();g.moveTo(x,y+.01);g.lineTo(x-.03,y+.05);g.stroke()}
 if(hd){g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=.01;for(let i=0;i<4;i++){g.beginPath();g.arc(.06-i*.045,-.05,.08,Math.PI*.3,Math.PI*.7);g.stroke()}
  if(!u.dead){g.save();g.globalCompositeOperation='lighter';const pu=.6+.4*Math.sin(t*4+u.x);g.strokeStyle=`rgba(255,120,40,${.55*pu})`;g.lineWidth=.012;[[-.22,-.1,-.15,-.06,-.1,-.11],[-.02,-.14,.03,-.08,.08,-.12],[-.12,.0,-.06,-.03,-.02,.03]].forEach(a=>{g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(a[2],a[3]);g.lineTo(a[4],a[5]);g.stroke()});g.restore();
   for(let i=0;i<3;i++){const ph=(t*.6+i*.33)%1;g.fillStyle=`rgba(80,70,65,${.4*(1-ph)})`;CIR(g,-.15+i*.12,-.18-ph*.25,.025+ph*.04,g.fillStyle)}}}
 if(!bear&&!hd){g.fillStyle=lt;g.beginPath();g.moveTo(.1,-.17);for(let i=0;i<6;i++)g.lineTo(.15+i*.022+(i%2?.03:0),-.15+i*.045);g.lineTo(.14,.07);g.quadraticCurveTo(.08,-.05,.1,-.17);g.fill()}
 leg(-.13,.0,sw,1,fur);leg(.22,-.01,-sw,0,fur);
 g.save();g.translate(bear?.29+atk*.05:.27+atk*.06,bear?-.14:-.16);g.rotate(atk*.15+(hd?-.05:-.02));
 const hg=g.createRadialGradient(-.02,-.04,.01,0,0,.12);hg.addColorStop(0,lt);hg.addColorStop(1,fur);
 if(bear){CIR(g,-.03,-.085,.04,dk);CIR(g,.06,-.09,.035,dk);CIR(g,-.03,-.085,.018,P('#2a1c12'))}
 else{g.fillStyle=dk;g.beginPath();g.moveTo(-.06,-.05);g.lineTo(-.04,hd?-.22:-.19);g.lineTo(.03,-.06);g.fill();g.fillStyle=P(hd?'#5a2a1a':'#c8a8a0');g.beginPath();g.moveTo(-.04,-.07);g.lineTo(-.035,hd?-.18:-.16);g.lineTo(.01,-.07);g.fill()}
 g.fillStyle=hg;g.beginPath();g.ellipse(0,0,bear?.11:.095,bear?.1:.08,0,0,7);g.fill();
 const sn=bear?.17:hd?.23:.21;g.fillStyle=fur;g.beginPath();g.moveTo(.04,-.055);g.quadraticCurveTo(sn*.7,-.04,sn,-.01);g.lineTo(sn,.02);g.lineTo(.05,.035);g.fill();
 g.fillStyle=lt;g.beginPath();g.moveTo(.05,.015);g.lineTo(sn-.01,.02);g.lineTo(.05,.04);g.fill();
 g.save();g.translate(.05,.035);g.rotate(atk*.45);g.fillStyle=dk;g.beginPath();g.moveTo(0,0);g.lineTo(sn-.07,.0);g.lineTo(sn-.08,.025);g.lineTo(0,.03);g.fill();if(atk>.15){g.fillStyle='#efe6d3';for(let i=0;i<3;i++){g.beginPath();g.moveTo(.03+i*.035,0);g.lineTo(.04+i*.035,-.018);g.lineTo(.05+i*.035,0);g.fill()}}g.restore();
 if(atk>.15){g.fillStyle='#5a1a14';g.beginPath();g.moveTo(.05,.03);g.lineTo(sn-.02,.025);g.lineTo(.05,.04+atk*.04);g.fill();g.fillStyle='#efe6d3';for(let i=0;i<3;i++){g.beginPath();g.moveTo(.08+i*.035,.02);g.lineTo(.09+i*.035,.04);g.lineTo(.1+i*.035,.02);g.fill()}}
 CIR(g,sn,.0,.02,'#120d0b');CIR(g,sn-.005,-.006,.006,'rgba(255,255,255,.4)');
 g.fillStyle='#120d0b';g.beginPath();g.ellipse(.055,-.035,.022,.014,-.2,0,7);g.fill();
 const ec=u.dead?'#3a2a20':P(Q[3]);CIR(g,.06,-.035,.01,ec);if(!u.dead&&(hd||u.k=='wolf')){g.save();g.globalCompositeOperation='lighter';CIR(g,.06,-.035,.035,hd?'rgba(255,120,60,.3)':'rgba(255,210,122,.15)');g.restore()}
 LN(g,.008,'rgba(0,0,0,.4)',[.02,-.06,.09,-.05]);
 g.restore()}

