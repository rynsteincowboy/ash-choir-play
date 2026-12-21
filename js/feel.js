/* ---------- v1.75: the feel of a fight: arrows that stick, and misses you can see ---------- */
/* Arrows that hit stay in the target for a while; arrows that miss stick in the ground.
   A miss says what happened: a shield blocked it (sparks), armour turned it (sparks), or the target dodged (a quick sidestep). */
const SHIELDED=f=>f=='guard'||f=='shield';
{const _h=hit;hit=function(u,T){const C=S.combat;if(!C||!T||T.dead)return _h.apply(this,arguments);const hp0=T.hp,n0=C.ft.length;const r=_h.apply(this,arguments);
 const dx=T.x-u.x,dy=T.y-u.y,d=Math.hypot(dx,dy)||1;
 if(T.hp<hp0||T.dead){if(u.r>2&&!QUAD(T)&&T.k!='golem'){T.arrows=(T.arrows||[]).filter(a=>a.t>0).slice(-3);T.arrows.push({ox:(Math.random()-.4)*.12,oy:-.05-Math.random()*.18,dx:dx/d,dy:dy/d,t:7})}return r}
 /* a miss */
 const m=C.ft.slice(n0).find(f=>f.s=='miss'&&f.u==T.id);
 if(u.r>2){C.garrows=(C.garrows||[]).slice(-14);C.garrows.push({x:T.x+(dx/d)*(.3+Math.random()*.5)+(Math.random()-.5)*.3,y:T.y+.25+(Math.random()-.5)*.25,dx:dx/d,dy:dy/d})}
 if(m){if(SHIELDED(T.f)||(T.side=='p'&&T.fx&&T.fx.wall)){m.s='blocked';C.fx.push({k:'spark',x:T.x+(T.face||1)*.15,y:T.y-.2,t:.3,m:.3,c:'#ffe6a8'});try{SND.fx('thud')}catch(e){}}
  else if(T.ar=='plate'||T.ar=='mail'||T.ar=='brig'||(T.a||0)>=4){m.s='glances off';C.fx.push({k:'spark',x:T.x,y:T.y-.18,t:.25,m:.25,c:'#e9eef0'})}
  else if(u.r<=2){m.s='dodged';const px=-dy/d,py=dx/d,sg=Math.random()<.5?1:-1;T.kb={x:px*sg*.14,y:py*sg*.1,t:.24}}}
 return r}}
/* ticking the stuck arrows down */
{const _d=draw;let lt=0;draw=function(ts){const dt=Math.min(.05,(ts-lt)/1000||0);lt=ts;const C=S.combat;if(C)for(const u of C.u)if(u.arrows)for(const a of u.arrows)a.t-=dt;return _d(ts)}}
function arrowGfx(g,x,y,dx,dy,len,lw,alpha){g.save();g.globalAlpha=alpha;g.strokeStyle='#cbb894';g.lineWidth=lw;g.lineCap='round';g.beginPath();g.moveTo(x,y);g.lineTo(x-dx*len,y-dy*len);g.stroke();
 const fx=x-dx*len,fy=y-dy*len,nx=-dy,ny=dx;g.fillStyle='#e2452f';g.beginPath();g.moveTo(fx,fy);g.lineTo(fx+dx*len*.25+nx*lw*2.2,fy+dy*len*.25+ny*lw*2.2);g.lineTo(fx+dx*len*.3,fy+dy*len*.3);g.lineTo(fx+dx*len*.25-nx*lw*2.2,fy+dy*len*.25-ny*lw*2.2);g.closePath();g.fill();g.restore()}
{let fr=-1;const _sp=sprite;sprite=function(g,u,s,isSel,ts){const C=S.combat;
 /* arrows in the ground go down first, under everyone */
 if(fr!==ts&&C){fr=ts;for(const a of C.garrows||[]){const x=a.x*s,y=a.y*s,len=s*.32;g.save();g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(x+s*.04,y+s*.02,s*.03,s*.012,0,0,7);g.fill();g.restore();arrowGfx(g,x,y,a.dx*.7,-.75,len,Math.max(1.2,s*.035),.9)}}
 const r=_sp(g,u,s,isSel,ts);
 if(u.arrows&&!u.dead&&!(u.fled&&u.x<0)){const z=s*(u.sc||1)*(s<32?1.85:s<45?1.6:1.38)*(typeof depthOf=='function'?depthOf(u):1),f=u.face||1;
  for(const a of u.arrows)if(a.t>0){const x=u.x*s+a.ox*z*f,y=u.y*s+a.oy*z;arrowGfx(g,x,y,a.dx,a.dy*.5,z*.26,Math.max(1.1,z*.02),Math.min(1,a.t))}}
 return r}}
