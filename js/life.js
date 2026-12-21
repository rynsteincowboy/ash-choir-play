/* ---------- v1.76: signs of life: victory cheers, breath in the cold, limping when badly hurt ---------- */
/* when the battle is won, the company raises their weapons and hops; when it is lost, the foes do */
const cheering=u=>{const C=S.combat;return C&&!u.dead&&((C.over=='win'&&u.side!='e')||(C.over=='lose'&&u.side=='e'))};
{const _ar=armRot;armRot=function(u,p){if(cheering(u)&&u.k=='man'&&!(u.wk=='bow'||u.wk=='xbow'||u.wk=='warbow'))return -2.45+Math.sin(performance.now()/180+u.y*2)*.25;return _ar(u,p)}}
{const _sp=sprite;sprite=function(g,u,s,isSel,ts){if(cheering(u)){const ph=(ts/1000*3.2+u.y*1.7)%(Math.PI*2),hop=Math.max(0,Math.sin(ph))*.16,oy=u.y;u.y-=hop;const r=_sp(g,u,s,isSel,ts);u.y=oy;return r}return _sp(g,u,s,isSel,ts)}}
/* badly hurt fighters hunch over and limp: one leg takes a shorter step */
{const _hm=human;human=function(g,u,sw,p,P){if(u.dead||u.hp>=u.max*.3||cheering(u))return _hm(g,u,sw,p,P);
 g.save();g.translate(0,.3);g.rotate(.09);g.translate(0,-.3);const ph=u.ph;if(u.mvg&&ph!=null){const s=Math.sin(ph);u.ph=s<0?(Math.cos(ph)<0?Math.PI-Math.asin(s*.45):Math.asin(s*.45)):ph}
 const r=_hm(g,u,sw,p,P);u.ph=ph;g.restore();return r}}
/* breath shows in the cold and damp: small puffs from the mouth that drift and fade */
const COLD={barrow:1,moor:1,alley:1,mill:1,cave:1};
{const _d=draw;draw=function(ts){const r=_d(ts);const C=S.combat,cv=$('cv');if(!C||!cv||!COLD[C.terr])return r;
 const g=cv.getContext('2d'),dpr=devicePixelRatio||1,w=cv.getBoundingClientRect().width||cv.clientWidth,s=w/W,t=ts/1000;C.br=C.br||[];
 for(const u of C.u){if(u.dead||u.k!='man'||(u.fled&&u.x<0))continue;const per=2.4+hashS(u.id)%10/10,ph=(t+hashS(u.n||u.id)%7)%per;
  if(ph<.03&&!u.brT){u.brT=1;const z=s*(u.sc||1)*(s<32?1.85:s<45?1.6:1.38)*(typeof depthOf=='function'?depthOf(u):1),f=u.face||1;C.br.push({x:u.x*s+f*z*.11,y:u.y*s-z*.25,vx:f*z*.25,t:1.1,r:z*.035})}else if(ph>.1)u.brT=0}
 g.save();g.setTransform(dpr,0,0,dpr,0,0);for(const b of C.br){b.t-=1/60;b.x+=b.vx/60;b.y-=b.r*.15;b.r*=1.012;if(b.t<=0)continue;g.globalAlpha=Math.min(.32,b.t*.35);g.fillStyle='#e8eef0';g.beginPath();g.arc(b.x,b.y,b.r,0,7);g.fill()}g.restore();C.br=C.br.filter(b=>b.t>0);return r}}
/* let the cheer be seen: after a win, the help card over the field fades in after a moment (it can be tapped at once) */
{const _e=endCombat;endCombat=function(win){const r=_e.apply(this,arguments);if(win){document.body.classList.add('cwin');setTimeout(()=>document.body.classList.remove('cwin'),2500)}return r}}
