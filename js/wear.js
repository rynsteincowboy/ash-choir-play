/* ---------- v1.78: shadows from the real lights, and wear and tear ---------- */
/* Where torches or lamps light the field, every fighter casts a shadow away from each light near them,
   longer and darker the closer the light. Out in daylight the sun's shadow stays as it was. */
window.TORCHLIT=()=>{const C=S.combat;return !!(C&&(LIT[C.terr]||[]).length)};
{const _sp=sprite;sprite=function(g,u,s,isSel,ts){const C=S.combat;if(C&&!u.dead&&!window.G3NOBODY&&!(u.fled&&u.x<0)&&TORCHLIT()){
  const z=s*(u.sc||1)*(s<32?1.85:s<45?1.6:1.38)*(typeof depthOf=='function'?depthOf(u):1),fx=u.x*s,fy=u.y*s+z*.32,cv=g.canvas,dpr=devicePixelRatio||1,w=cv.width/dpr,h=cv.height/dpr,big=QUAD(u)?1.5:1;
  for(const L of lights(C,w,h)){const R=L.r*s*2.6,dx=fx-L.x,dy=fy-L.y,d=Math.hypot(dx,dy);if(d>R||d<1)continue;const k=1-d/R,len=z*(.22+.85*k)*big,an=Math.atan2(dy*1.6,dx);
   g.save();g.translate(fx,fy);g.rotate(an);const gr=g.createLinearGradient(0,0,len,0);gr.addColorStop(0,`rgba(0,0,0,${(.34*k+.08).toFixed(3)})`);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.beginPath();g.ellipse(len*.45,0,len*.55,z*.09*big,0,0,7);g.fill();g.restore()}}
 return _sp(g,u,s,isSel,ts)}}
/* wear and tear: as a fighter is hurt, their clothes show cuts and grime */
{const _hm=human;human=function(g,u,sw,p,P){const r=_hm(g,u,sw,p,P);if(u.dead||!u.max)return r;const wr=1-u.hp/u.max;if(wr<.2)return r;
 const b=buildOf(u),rr=rng(hashS(u.id)+7),n=Math.min(4,Math.floor(wr*5));
 g.save();torsoPath(g,b);g.clip();g.fillStyle=`rgba(60,42,26,${(wr*.22).toFixed(3)})`;g.fillRect(-.2,-.25,.4,.45);
 for(let i=0;i<n;i++){const x=-.08+rr()*.16,y=-.13+rr()*.2,a=rr()*1.2-.6,l=.035+rr()*.03;g.save();g.translate(x,y);g.rotate(a);LN(g,.014,'rgba(90,18,12,.75)',[-l,0,l,0]);LN(g,.006,'rgba(255,235,210,.3)',[-l*.8,-.01,l*.8,-.01]);g.restore()}
 g.restore();return r}}
