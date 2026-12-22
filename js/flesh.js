/* ---------- v1.70: flesh and bone: jointed limbs, real light, faces that react ---------- */
/* Replaces the flat stick figures with jointed people: knees and elbows, a back arm, a shaped torso
   with the armour shaded inside it, one light direction (upper left) with a rim light, faces with
   eyes and brows that change with the fight, and a skin tone of their own. Weapons, armour and
   headgear are the same drawings as before, so everyone still looks like themselves. */
const SKIN=['#e8c29e','#d9a982','#c08a5e','#9a6a46','#7a4f33','#f0cdb0'];
const hashS=s=>[...String(s)].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7);
function skinOf(u){if(u.skin)return u.skin;return u.skin=SKIN[hashS(u.side=='p'?u.n:u.id+u.f)%SKIN.length]}
/* body build: companions from their stats, foes from their kind */
function buildOf(u){if(u.bw)return u.bw;let b=1;if(u.side=='p'){const c=S.party[u.ci];if(c)b=1+((c.str||4)-4)*.035-((c.agi||4)-4)*.015}else b=u.f=='chief'||u.f=='shield'||u.f=='castellan'?1.12:u.f=='cutpurse'||u.f=='archer'?.92:1;return u.bw=Math.max(.88,Math.min(1.18,b))}
const segL=(x,y,a,l)=>[x+Math.sin(a)*l,y+Math.cos(a)*l];
/* one limb: two tapered segments and a joint */
function limb(g,x,y,a1,a2,l1,l2,w1,w2,c,cj){const [kx,ky]=segL(x,y,a1,l1),[ex,ey]=segL(kx,ky,a2,l2);
 LN(g,w1,c,[x,y,kx,ky]);LN(g,w2,c,[kx,ky,ex,ey]);if(cj)CIR(g,kx,ky,w2*.55,cj);return [kx,ky,ex,ey]}
function boot(g,x,y,a,c){g.save();g.translate(x,y);g.rotate(-a*.6);g.fillStyle=c;g.beginPath();g.moveTo(-.035,-.03);g.lineTo(.03,-.03);g.quadraticCurveTo(.075,-.01,.07,.018);g.lineTo(-.04,.018);g.closePath();g.fill();g.fillStyle='rgba(255,255,255,.12)';g.fillRect(-.03,-.028,.05,.008);g.restore()}
function weaponAt(g,u,P){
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
}
function torsoPath(g,b){g.beginPath();g.moveTo(-.115*b,-.17);g.quadraticCurveTo(0,-.205,.115*b,-.17);g.quadraticCurveTo(.135*b,-.06,.1*b,.03);g.quadraticCurveTo(.13*b,.1,.13*b,.13);g.quadraticCurveTo(0,.165,-.13*b,.13);g.quadraticCurveTo(-.13*b,.1,-.1*b,.03);g.quadraticCurveTo(-.135*b,-.06,-.115*b,-.17);g.closePath()}
/* light from the upper left of the screen; lx is that side in the figure's own (maybe mirrored) frame */
function lightOver(g,lx,y0,y1,x0,x1,str){const gr=g.createLinearGradient(lx<0?x0:x1,y0,lx<0?x1:x0,y1);gr.addColorStop(0,`rgba(255,244,220,${.22*str})`);gr.addColorStop(.45,'rgba(255,244,220,0)');gr.addColorStop(.6,'rgba(10,8,6,0)');gr.addColorStop(1,`rgba(10,8,6,${.42*str})`);return gr}
function face(g,u,P,lx,mood){const sk=P(skinOf(u)),hc=u.hc||'#3b2b1e';
 /* neck with a shadow under the jaw */
 LN(g,.055,P(shade(skinOf(u),-.15)),[.01,-.21,.01,-.165]);
 if(u.hg=='cowl'){g.fillStyle=P('#6c6964');g.beginPath();g.moveTo(-.12,-.15);g.quadraticCurveTo(-.13,-.42,.02,-.4);g.quadraticCurveTo(.13,-.38,.12,-.22);g.lineTo(.1,-.15);g.fill()}
 /* head: a little taller than wide, jaw toward the front */
 g.fillStyle=sk;g.beginPath();g.ellipse(.018,-.282,.08,.09,0,0,7);g.fill();g.beginPath();g.moveTo(.02,-.25);g.quadraticCurveTo(.09,-.25,.098,-.27);g.lineTo(.09,-.3);g.fill();
 {const rg=g.createRadialGradient(.018+lx*.05,-.31,.01,.018,-.28,.11);rg.addColorStop(0,'rgba(255,240,220,.28)');rg.addColorStop(.55,'rgba(255,240,220,0)');rg.addColorStop(1,'rgba(60,30,15,.38)');g.fillStyle=rg;g.beginPath();g.ellipse(.018,-.282,.081,.091,0,0,7);g.fill()}
 /* ear */
 g.fillStyle=P(shade(skinOf(u),-.12));g.beginPath();g.ellipse(-.012,-.28,.016,.024,0,0,7);g.fill();
 /* eye: white, iris, lid; closed when hurt or down */
 const ex=.062,ey=-.292;
 if(mood=='hurt'||mood=='dead'||mood=='blink'||mood=='blinkA'){LN(g,.009,'#2a1a12',[ex-.016,ey+.002,ex+.014,ey-.002])}
 else{g.fillStyle='#f3eee4';g.beginPath();g.ellipse(ex,ey,.017,.011,0,0,7);g.fill();CIR(g,ex+.006,ey+(u.gzy||0)*.004,.0085,u.side=='e'&&u.f=='cult'?'#a02010':'#2a1f18');CIR(g,ex+.008,ey-.003,.003,'rgba(255,255,255,.8)');LN(g,.006,'rgba(40,25,15,.6)',[ex-.017,ey-.009,ex+.016,ey-.01])}
 /* brow: angry in a fight, worried when badly hurt */
 const bt=mood=='angry'||mood=='blinkA'?[ex-.02,ey-.032,ex+.02,ey-.016]:mood=='worried'?[ex-.02,ey-.018,ex+.02,ey-.03]:[ex-.02,ey-.026,ex+.02,ey-.026];
 LN(g,.011,P(shade(hc,-.1)),bt);
 /* nose and mouth */
 g.fillStyle=P(shade(skinOf(u),-.2));g.beginPath();g.moveTo(.094,-.288);g.lineTo(.112,-.262);g.lineTo(.093,-.262);g.fill();
 if(mood=='angry'||mood=='hurt'){g.fillStyle='#3a1510';g.beginPath();g.ellipse(.078,-.243,.014,mood=='hurt'?.011:.008,0,0,7);g.fill()}
 else LN(g,.007,'rgba(90,40,30,.75)',[.066,-.244,.088,-.246]);
 if(u.beard)g.fillStyle=P(hc),g.beginPath(),g.moveTo(-.02,-.25),g.quadraticCurveTo(.04,-.15,.1,-.24),g.lineTo(.06,-.22),g.fill();
 const H=u.hg;
 if(H=='helm'){g.fillStyle=P('#9aa0a4');g.beginPath();g.arc(.015,-.3,.095,Math.PI,0);g.fill();g.fillStyle=P('#7d8388');g.beginPath();g.ellipse(.015,-.3,.16,.035,0,0,7);g.fill();CIR(g,-.02,-.36,.02,'rgba(255,255,255,.45)')}
 else if(H=='cowl'){g.fillStyle=P('#5a5752');g.beginPath();g.arc(.0,-.3,.1,Math.PI*.9,Math.PI*1.9);g.fill()}
 else if(H=='hood'||H=='dhood'||H=='bhood'){const c=H=='hood'?'#3e5a32':H=='dhood'?'#26221f':shade(u.col||'#5b3a22',-.25);g.fillStyle=P(c);g.beginPath();g.moveTo(-.13,-.16);g.quadraticCurveTo(-.12,-.44,.04,-.4);g.quadraticCurveTo(.13,-.36,.11,-.27);g.quadraticCurveTo(.06,-.36,-.02,-.33);g.quadraticCurveTo(-.06,-.25,-.04,-.16);g.fill();LN(g,.02,P(shade(c,-.3)),[-.13,-.16,-.2,-.05])}
 else if(H=='cap'){g.fillStyle=P('#26221f');g.beginPath();g.ellipse(.0,-.355,.1,.045,0,0,7);g.fill();g.fillRect(-.07,-.4,.14,.05)}
 else if(H=='hat'){g.fillStyle=P('#6b4a2b');g.beginPath();g.ellipse(.015,-.335,.17,.035,0,0,7);g.fill();g.beginPath();g.arc(.015,-.34,.075,Math.PI,0);g.fill();LN(g,.015,P('#e2452f'),[-.05,-.355,.08,-.355])}
 else{g.fillStyle=P(hc);g.beginPath();g.arc(.005,-.3,.092,Math.PI*.95,Math.PI*1.95);g.fill();g.beginPath();g.moveTo(-.08,-.3);g.quadraticCurveTo(-.1,-.22,-.06,-.2);g.lineTo(-.03,-.3);g.fill()}}
human=function(g,u,sw,p,P){
 u._fm=g.getTransform();const ef=u.side=='e'?u.f:null;if(ef=='chief')u.hc='#a8401e';
 const b=buildOf(u),lx=u.lxo||-(u.face||1),col=u.col||'#888',dk=shade(col,-.4),tr=P(u.side=='p'?'#3a2e24':'#2e2a22'),trd=P(u.side=='p'?'#2a2018':'#201d17'),bt=P('#2a1c12');
 const mv=u.mvg&&!u.dead,atk=p>0?Math.sin(p*Math.PI):0,ph=u.ph||0;
 const mood=u.dead?'dead':u.hu>0?'hurt':(p>0||u.side=='e')?'angry':u.hp<u.max*.3?'worried':'calm';
 if(!window.CLOTH){if(ef=='brig'||ef=='chief'||ef=='cutpurse'){const cc=P(ef=='chief'?'#6e140c':ef=='cutpurse'?'#1e1b18':'#3a2e24');g.fillStyle=cc;g.beginPath();g.moveTo(-.1,-.2);g.quadraticCurveTo(-.28,-.02,-.27-sw*.03,.24);for(let i=0;i<5;i++)g.lineTo(-.22+i*.06,i%2?.17:.25);g.lineTo(.02,-.18);g.fill();g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.moveTo(-.1,-.2);g.quadraticCurveTo(-.2,0,-.2,.2);g.lineTo(-.27-sw*.03,.24);g.quadraticCurveTo(-.28,-.02,-.1,-.2);g.fill()}}
 if(ef=='archer'){g.save();g.translate(-.1,-.08);g.rotate(-.35);g.fillStyle=P('#4a3220');g.fillRect(-.04,-.14,.08,.28);g.fillStyle=P('#6b4a2b');g.fillRect(-.04,-.14,.08,.03);[-.02,0,.02].forEach((x,i)=>{LN(g,.006,'#d8c8a0',[x,-.14,x,-.21]);g.fillStyle=i==1?'#e2452f':'#efe6d3';g.beginPath();g.moveTo(x,-.22);g.lineTo(x-.015,-.18);g.lineTo(x+.015,-.18);g.fill()});g.restore()}
 if(ef=='guard'){g.save();g.translate(-.12,-.02);g.fillStyle=P('#2a3350');g.beginPath();g.arc(0,0,.14,0,7);g.fill();g.strokeStyle=P('#9aa0a4');g.lineWidth=.02;g.stroke();g.fillStyle=P('#d6b36f');g.beginPath();g.moveTo(-.03,-.05);g.quadraticCurveTo(-.035,.03,-.06,.05);g.lineTo(.06,.05);g.quadraticCurveTo(.035,.03,.03,-.05);g.quadraticCurveTo(0,-.08,-.03,-.05);g.fill();g.restore()}
 /* back leg and back arm sit in shadow */
 const kl=u.kneel||0,legA=i=>(mv?Math.sin(ph)*.5*i:(i>0?.14:-.12)+(i>0?atk*.35:-atk*.1))+kl*(i>0?.55:.25),knee=i=>(mv?.12+.6*Math.max(0,Math.cos(ph)*i):.1+(i>0?atk*.2:0))+kl*1.25;
 {const a=legA(-1),[,,ax,ay]=limb(g,-.03,.09,a,a-knee(-1),.115,.115,.068,.056,trd,trd);boot(g,ax,ay+.01,a,P('#1e140c'))}
 if(!(window.TWOH&&TWOH(u))){const sa=mv?-Math.sin(ph)*.45:.18-atk*.3,bow=u.wk=='bow'||u.wk=='xbow'||u.wk=='warbow';
  let a1=bow?-1.25:sa,a2=bow?-2.3:sa-.35;if(window.CLUTCH&&!bow&&CLUTCH(u,p)){a1=.62;a2=2.05}
  /* an archer's drawing hand reaches for the string: two-joint reach to where the string is pulled to */
  if(u.wk=='bow'||u.wk=='warbow'){const dr=u.tgt&&!u.dead?Math.max(0,Math.min(1,1-u.t/.9)):0,tx=.055*b+.146-.14*dr,ty=-.145,sx0=-.05,sy0=-.13,l1=.075,l2=.07,dx=tx-sx0,dy=ty-sy0,d=Math.min(l1+l2-.001,Math.hypot(dx,dy)),th=Math.atan2(dx,dy),cA=Math.acos(Math.max(-1,Math.min(1,(l1*l1+d*d-l2*l2)/(2*l1*d))));
   a1=th+cA;const ex=sx0+Math.sin(a1)*l1,ey=sy0+Math.cos(a1)*l1;a2=Math.atan2(tx-ex,ty-ey)}const [,,hx,hy]=limb(g,-.05,-.13,a1,a2,.075,.07,.05,.042,P(shade(col,-.5)),null);CIR(g,hx,hy,.026,P(shade(skinOf(u),-.25)))}
 if(window.CLOTH)CLOTH(g,u,P,dk,sw);else{if(u.side=='p'){g.fillStyle=P(dk);g.beginPath();g.moveTo(-.1,-.18);g.quadraticCurveTo(-.24,.02,-.22-sw*.03,.22);g.lineTo(-.05,.17);g.fill()}}
 /* torso: shaped, with armour drawn inside it and light laid over it */
 g.save();torsoPath(g,b);g.fillStyle=P(col);g.fill();g.clip();const a=u.ar;
 if(a=='plate'){const pg=g.createLinearGradient(-.14,0,.14,0);pg.addColorStop(0,P('#d5dadd'));pg.addColorStop(.45,P('#9aa0a4'));pg.addColorStop(1,P('#5e6468'));g.fillStyle=pg;g.beginPath();g.moveTo(-.12,-.17);g.quadraticCurveTo(0,-.2,.12,-.17);g.lineTo(.13,.06);g.quadraticCurveTo(0,.12,-.13,.06);g.fill();LN(g,.008,'rgba(255,255,255,.6)',[-.07,-.15,-.08,.03]);LN(g,.006,'rgba(0,0,0,.35)',[0,-.18,0,.09]);g.fillStyle=P('#b8bec2');g.beginPath();g.ellipse(-.13,-.15,.07,.05,-.3,0,7);g.fill();g.beginPath();g.ellipse(.13,-.15,.07,.05,.3,0,7);g.fill()}
 else if(a=='mail'){g.fillStyle=P('#868d92');g.beginPath();g.moveTo(-.115,-.16);g.lineTo(.115,-.16);g.lineTo(.14,.08);g.lineTo(-.14,.08);g.fill();g.strokeStyle='rgba(30,30,30,.35)';g.lineWidth=.008;for(let y=-.13;y<.08;y+=.035){g.beginPath();for(let x=-.11;x<.12;x+=.03){g.moveTo(x+.012,y);g.arc(x,y,.012,0,Math.PI)}g.stroke()}}
 else if(a=='gambeson'){g.fillStyle=P('#b3a283');g.beginPath();g.moveTo(-.115,-.16);g.lineTo(.115,-.16);g.lineTo(.14,.1);g.lineTo(-.14,.1);g.fill();g.strokeStyle='rgba(60,40,20,.35)';g.lineWidth=.01;g.beginPath();for(let y=-.12;y<.1;y+=.04){g.moveTo(-.12,y);g.lineTo(.13,y)}g.stroke()}
 else if(a=='leather'){g.fillStyle=P('#6b4a2b');g.beginPath();g.moveTo(-.1,-.16);g.lineTo(-.02,-.16);g.lineTo(0,.06);g.lineTo(-.13,.06);g.fill();g.beginPath();g.moveTo(.1,-.16);g.lineTo(.04,-.16);g.lineTo(.03,.06);g.lineTo(.13,.06);g.fill()}
 g.fillStyle=lightOver(g,lx,-.2,.15,-.14*b,.14*b,1);g.fillRect(-.2,-.25,.4,.45);
 g.restore();
 /* rim light on the lit edge, belt */
 g.save();g.beginPath();g.rect(lx<0?-.2:0,-.25,.2,.45);g.clip();g.strokeStyle='rgba(255,236,200,.35)';g.lineWidth=.012;torsoPath(g,b);g.stroke();g.restore();
 g.fillStyle=P('#2a1c12');g.fillRect(-.13*b,.055,.26*b,.032);g.fillStyle='#d6b36f';g.fillRect(.02,.055,.03,.032);
 /* front leg */
 {const a=legA(1),[,,ax,ay]=limb(g,.03,.09,a,a-knee(1),.115,.115,.072,.06,tr,tr);LN(g,.012,'rgba(255,240,210,.18)',[.03+(lx<0?-.03:.03),.1,ax+(lx<0?-.025:.025),ay-.02]);boot(g,ax,ay+.01,a,bt)}
 /* tunic or mail hem over the tops of the legs, swaying with the stride */
 {const hs=mv?Math.sin(ph)*.025:atk*.02,hc=u.ar=='mail'?'#7a8187':u.ar=='plate'?shade(col,-.15):u.ar=='gambeson'?'#a89676':col;g.fillStyle=P(hc);g.beginPath();g.moveTo(-.125*b,.085);g.lineTo(.125*b,.085);g.quadraticCurveTo(.14*b+hs,.14,.12*b+hs*1.5,.175);g.quadraticCurveTo(0,.16+Math.abs(hs),-.12*b-hs,.175);g.quadraticCurveTo(-.14*b,.14,-.125*b,.085);g.fill();
  g.fillStyle=lightOver(g,lx,.08,.18,-.14*b,.14*b,1);g.fill();if(u.ar=='mail'){g.strokeStyle='rgba(30,30,30,.3)';g.lineWidth=.007;g.beginPath();for(let x=-.11;x<.12;x+=.03){g.moveTo(x+.012,.15);g.arc(x,.15,.012,0,Math.PI)}g.stroke()}
  g.fillStyle=P('#2a1c12');g.fillRect(-.13*b,.055,.26*b,.032);g.fillStyle='#d6b36f';g.fillRect(.02,.055,.03,.032)}
 if(ef=='guard'){g.fillStyle=P('#3f4a6a');g.beginPath();g.moveTo(-.09,-.16);g.lineTo(.09,-.16);g.lineTo(.1,.16);g.lineTo(-.1,.16);g.fill();g.fillStyle='rgba(0,0,0,.25)';g.fillRect(-.09,-.16,.06,.32);LN(g,.012,P('#d6b36f'),[-.09,-.16,.09,-.16]);g.fillStyle=P('#d6b36f');g.beginPath();g.moveTo(0,-.08);g.quadraticCurveTo(-.03,-.06,-.035,.0);g.lineTo(-.05,.03);g.lineTo(.05,.03);g.lineTo(.035,0);g.quadraticCurveTo(.03,-.06,0,-.08);g.fill();CIR(g,0,.045,.012,P('#d6b36f'));g.fillStyle=P('#2a1c12');g.fillRect(-.1,.05,.2,.03)}
 if(ef=='castellan'){g.fillStyle=P('#3e3a36');g.beginPath();g.moveTo(-.08,-.1);g.lineTo(.08,-.1);g.lineTo(.09,.2);g.lineTo(-.09,.2);g.fill();g.fillStyle=P('#d6b36f');g.beginPath();g.moveTo(0,-.04);g.quadraticCurveTo(-.03,-.02,-.035,.04);g.lineTo(-.05,.07);g.lineTo(.05,.07);g.lineTo(.035,.04);g.quadraticCurveTo(.03,-.02,0,-.04);g.fill();g.fillStyle=P('#7a1a12');g.beginPath();g.moveTo(-.12,-.18);g.quadraticCurveTo(-.3,0,-.28-sw*.03,.27);g.lineTo(-.16,.25);g.lineTo(-.06,-.18);g.fill()}
 if(ef=='chief'){for(let i=0;i<9;i++)CIR(g,-.13+i*.033,-.17+Math.abs(i-4)*.006,.045,P(i%2?'#5a4a3a':'#6e5c48'));for(let i=0;i<5;i++)LN(g,.01,P('#8a7a62'),[-.11+i*.06,-.2,-.1+i*.06,-.15])}
 face(g,u,P,lx,mood);
 if(ef=='brig'||ef=='archer'||ef=='cutpurse'){g.fillStyle=P(ef=='archer'?'#3a4220':ef=='cutpurse'?'#1a1714':'#5a1e16');g.beginPath();g.moveTo(-.07,-.27);g.quadraticCurveTo(.03,-.25,.115,-.275);g.lineTo(.105,-.2);g.quadraticCurveTo(.02,-.17,-.07,-.21);g.fill();LN(g,.008,'rgba(0,0,0,.35)',[-.05,-.24,.1,-.245])}
 if(ef=='chief'){g.fillStyle=P('#a8401e');for(let i=0;i<2;i++){g.beginPath();g.moveTo(.0+i*.05,-.22);g.quadraticCurveTo(.02+i*.05,-.12,.0+i*.05,-.07);g.lineTo(.03+i*.05,-.08);g.quadraticCurveTo(.05+i*.05,-.14,.04+i*.05,-.22);g.fill();CIR(g,.015+i*.05,-.075,.012,P('#d6b36f'))}}
 /* front arm: shoulder, elbow, hand, then the weapon in the hand */
 {const ar=armRot(u,p),eb=u.wk=='bow'||u.wk=='warbow'?0:p>0?-.25*atk:-.35;const sx=.055*b,sy=-.135;
  g.save();g.translate(sx,sy);g.rotate(ar);
  LN(g,.056,P(col),[0,0,0,.075]);LN(g,.012,'rgba(255,240,210,.22)',[lx<0?-.022:.022,.005,lx<0?-.02:.02,.07]);
  g.translate(0,.075);g.rotate(eb);LN(g,.048,P(shade(col,-.08)),[0,0,.012,.075]);
  g.translate(.015-.015,.075-.155);/* hand now sits where the old drawing put it: (.015,.155) */
  weaponAt(g,u,P);CIR(g,.015,.155,.03,P(skinOf(u)));CIR(g,.022,.148,.012,'rgba(255,240,220,.35)');
  g.restore()}
};
/* a soft shadow cast away from the light, longer than before */
{const _sp=sprite;sprite=function(g,u,s,isSel,ts){if(!u.dead&&!window.G3NOBODY&&u.k=='man'&&!(window.TORCHLIT&&TORCHLIT())){const sc=(u.sc||1)*(s<32?1.85:s<45?1.6:1.38),z=s*sc;if(z>.5){g.save();g.translate(u.x*s+z*.09,u.y*s+z*.33);g.transform(1,0,-.9,1,0,0);const rg=g.createRadialGradient(0,0,0,0,0,z*.3);rg.addColorStop(0,'rgba(0,0,0,.28)');rg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=rg;g.beginPath();g.ellipse(z*.06,-z*.02,z*.3,z*.07,0,0,7);g.fill();g.restore()}}return _sp(g,u,s,isSel,ts)}}
