/* ---------- v1.99: standing in the grass ---------- */
/* On the field and the moor, grass grows in fixed tufts across the ground; where a fighter stands among
   them, the nearest blades cover their feet, so they stand in the grass instead of on top of it. */
const GRASSC={field:['#4c6a35','#5d7c40','#3f5a2c'],moor:['#5a5a3a','#6b6a44','#4a4a30']};
{const _sp=sprite;sprite=function(g,u,s,isSel,ts){const r=_sp(g,u,s,isSel,ts);const C=S.combat;const GC=C&&GRASSC[C.terr];if(!GC||u.dead&&!(u.df<1))return r;
 const zt=(u.sc||1)*(s<32?1.85:s<45?1.6:1.38)*(typeof depthOf=='function'?depthOf(u):1),fy=u.y+zt*.31,hw=zt*.13,cs=.16,x0=Math.floor((u.x-hw)/cs),x1=Math.floor((u.x+hw)/cs),y0=Math.floor((fy-.05)/cs),y1=Math.floor((fy+.07)/cs),t=ts/1000;
 for(let cx=x0;cx<=x1;cx++)for(let cy=y0;cy<=y1;cy++){const h=hashS(cx+','+cy);if(h%2)continue;const gx=(cx+(h%97)/97)*cs,gy=(cy+((h>>7)%89)/89)*cs;
  if(Math.abs(gx-u.x)>hw||gy<fy-.04||gy>fy+.07)continue;const n=3+(h>>3)%3,sw=Math.sin(t*1.3+gx*2)*.02;
  for(let i=0;i<n;i++){const bx=gx+(i-n/2)*.025,hh=(.06+((h>>(i+2))%5)*.014)*zt,lean=(i-n/2)*.02+sw;g.strokeStyle=GC[(h>>i)%3];g.lineWidth=Math.max(1,s*.018);g.beginPath();g.moveTo(bx*s,gy*s);g.quadraticCurveTo((bx+lean*.5)*s,(gy-hh*.6)*s,(bx+lean)*s,(gy-hh)*s);g.stroke()}}
 return r}}
