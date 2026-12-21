/* ---------- v1.91: rounded limbs, and faces that feel ---------- */
/* Arms and legs get a soft highlight down the side facing the light and a shade down the other,
   so they read as round. Fleeing fighters look afraid; winners grin. */
let LIMBLX=-1;
{const _hm=human;human=function(g,u,sw,p,P){const o=LIMBLX;LIMBLX=u.lxo||-(u.face||1);try{return _hm(g,u,sw,p,P)}finally{LIMBLX=o}}}
{const _l=limb;limb=function(g,x,y,a1,a2,l1,l2,w1,w2,c,cj){const r=_l(g,x,y,a1,a2,l1,l2,w1,w2,c,cj);const [kx,ky,ex,ey]=r;
 const seg=(x0,y0,x1,y1,w)=>{const dx=x1-x0,dy=y1-y0,d=Math.hypot(dx,dy)||1,nx=-dy/d,ny=dx/d,sd=(nx*LIMBLX<0?-1:1),o=w*.26;
  LN(g,w*.28,'rgba(255,244,225,.2)',[x0+nx*o*sd,y0+ny*o*sd,x1+nx*o*sd,y1+ny*o*sd]);LN(g,w*.22,'rgba(10,6,4,.22)',[x0-nx*o*sd*1.2,y0-ny*o*sd*1.2,x1-nx*o*sd*1.2,y1-ny*o*sd*1.2])};
 seg(x,y,kx,ky,w1);seg(kx,ky,ex,ey,w2);return r}}
{const _fa=face;face=function(g,u,P,lx,mood){const C=S.combat;if(!u.dead&&u.rout&&mood!='hurt')mood='worried';
 const win=C&&C.over&&!u.dead&&((C.over=='win'&&u.side!='e')||(C.over=='lose'&&u.side=='e'));if(win&&mood=='angry')mood='calm';
 const r=_fa(g,u,P,lx,mood);
 if(win){g.strokeStyle='#3a1510';g.lineWidth=.008;g.beginPath();g.moveTo(.064,-.248);g.quadraticCurveTo(.079,-.232,.092,-.25);g.stroke();g.fillStyle='#f3eee4';g.beginPath();g.moveTo(.066,-.246);g.quadraticCurveTo(.079,-.236,.09,-.248);g.closePath();g.fill()}
 if(u.rout&&!u.dead){g.fillStyle='#3a1510';g.beginPath();g.ellipse(.078,-.243,.009,.011,0,0,7);g.fill();CIR(g,.04,-.31,.006,'rgba(230,240,255,.7)')}
 return r}}
