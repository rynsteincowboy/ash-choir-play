/* ---------- v1.85: two hands on the haft ---------- */
/* Spears and longswords are held in both hands: the back hand finds the shaft behind the front one
   and follows it through every swing. A guard with a shield keeps the shield. */
window.TWOH=u=>!u.dead&&u.k=='man'&&(u.wk=='spear'||u.wk=='longsword'||u.wk=='axe')&&u.f!='guard'&&!u.kneel;
{const _w=weaponAt;weaponAt=function(g,u,P){const r=_w(g,u,P);if(!TWOH(u)||!u._fm)return r;
 const M=g.getTransform(),F=u._fm.inverse(),sx=.0,sy=-.135;let l1=.08,l2=.078;const reach=l1+l2-.004,rot=-.2,c=Math.cos(rot),sn=Math.sin(rot);
 /* points along the shaft behind the front hand, in the hand frame, then in the figure's own frame */
 let best=null,bs=1e9;const T0=u.wk=='spear'?-.2:u.wk=='axe'?-.05:-.045,T1=u.wk=='spear'?-.05:-.03;
 for(let i=0;i<=8;i++){const t=T0+(T1-T0)*i/8,hx=.015+t*c,hy=.155+t*sn,cp=M.transformPoint(new DOMPoint(hx,hy)),fp=F.transformPoint(cp),d=Math.hypot(fp.x-sx,fp.y-sy),sc=d<=reach?Math.abs(d-reach*.92):1+d;if(sc<bs){bs=sc;best=[fp.x,fp.y,hx,hy,d]}}
 if(!best)return r;if(best[4]>reach){if(best[4]>reach*1.75)return r;const k=best[4]/reach*1.01;l1*=k;l2*=k}
 g.save();g.setTransform(u._fm);
 const [tx,ty]=best,dx=tx-sx,dy=ty-sy,d=Math.min(l1+l2-.004,Math.hypot(dx,dy)),th=Math.atan2(dx,dy),cA=Math.acos(Math.max(-1,Math.min(1,(l1*l1+d*d-l2*l2)/(2*l1*d)))),a1=th-cA,ex=sx+Math.sin(a1)*l1,ey=sy+Math.cos(a1)*l1,a2=Math.atan2(tx-ex,ty-ey);
 const col=u.col||'#888';limb(g,sx,sy,a1,a2,l1,l2,.05,.042,P(shade(col,-.3)),null);
 const [,,hx,hy]=[0,0,ex+Math.sin(a2)*l2,ey+Math.cos(a2)*l2];CIR(g,hx,hy,.027,P(shade(skinOf(u),-.12)));
 g.restore();return r}}
