/* ---------- v1.74: cloth: capes and cloaks are simulated, so they trail, swing and settle ---------- */
/* Each cape is a short chain of points hanging from the shoulders (verlet cloth). When the wearer runs,
   the chain lags behind and streams out; when they stop, it swings back and settles; a little wind stirs it. */
const CAPEC={brig:'#3a2e24',chief:'#6e140c',cutpurse:'#1e1b18'};
const capeOf=u=>u.side=='p'?'p':u.side=='e'&&CAPEC[u.f]?u.f:null;
const CN=5,CL=.085;
function clothStep(u,s,dt){const f=u.face||1,sc=(u.sc||1)*(s<32?1.85:s<45?1.6:1.38),z=s*sc;
 const ax=-.1*f,ay=-.18;let c=u.cape;
 if(!c||c.f!==f&&Math.abs(c[CN-1].x-ax)>.5){c=u.cape=[];for(let i=0;i<CN;i++)c.push({x:ax-.02*i*f,y:ay+CL*i,px:ax-.02*i*f,py:ay+CL*i});c.f=f}
 c.f=f;const dx=u.lx==null?0:(u.x-u.lx)*s/z,dy=u.ly==null?0:(u.y-u.ly)*s/z;u.lx=u.x;u.ly=u.y;
 const k=Math.min(1,dt*60),t=performance.now()/1000,wind=(Math.sin(t*1.3+u.y)*.5+Math.sin(t*3.1+u.x)*.3)*.0009*k;
 for(let i=1;i<CN;i++){const p=c[i];const vx=(p.x-p.px)*.9,vy=(p.y-p.py)*.9;p.px=p.x-dx;p.py=p.y-dy*.5;p.x+=vx-dx+wind*i;p.y+=vy-dy*.5+.0016*k*k*3}
 c[0].x=ax;c[0].y=ay;c[0].px=ax;c[0].py=ay;
 for(let it=0;it<4;it++)for(let i=1;i<CN;i++){const a=c[i-1],b=c[i],ddx=b.x-a.x,ddy=b.y-a.y,d=Math.hypot(ddx,ddy)||1e-4,e=(d-CL)/d;if(i==1){b.x-=ddx*e;b.y-=ddy*e}else{a.x+=ddx*e*.5;a.y+=ddy*e*.5;b.x-=ddx*e*.5;b.y-=ddy*e*.5}
  /* the body is in the way: the cape stays behind the wearer and does not fold up over the shoulders */
  if(b.x*f>-.04){b.x=-.04*f}if(b.y<ay+.02*i)b.y=ay+.02*i}}
window.CLOTH=function(g,u,P,dk,sw){const k=capeOf(u);if(!k||!u.cape||u.dead){if(!k)return;
  /* not simulated yet (or fallen): the old still cape */
  if(k=='p'){g.fillStyle=P(dk);g.beginPath();g.moveTo(-.1,-.18);g.quadraticCurveTo(-.24,.02,-.22-sw*.03,.22);g.lineTo(-.05,.17);g.fill()}return}
 const f=u.face||1,col=k=='p'?dk:CAPEC[k],ragged=k!='p',fl=k=='p'?1:1.2;
 /* the chain is the cape's back edge; it flares out behind and narrows to the shoulders */
 const c=u.cape.map((p,i)=>({x:p.x*f-(.03+.11*i/(CN-1))*fl,y:p.y+.02*i/(CN-1)})),last=c[CN-1],inner=i=>({x:-.02+.04*i/(CN-1),y:u.cape[i].y-.01});
 g.fillStyle=P(col);g.beginPath();g.moveTo(.02,-.19);g.lineTo(c[0].x,c[0].y);
 for(let i=1;i<CN;i++){const a=c[i-1],b=c[i];g.quadraticCurveTo(a.x,a.y,(a.x+b.x)/2,(a.y+b.y)/2)}g.lineTo(last.x,last.y);
 const lin=inner(CN-1);if(ragged){for(let j=1;j<5;j++){const tt=j/5;g.lineTo(last.x+(lin.x-last.x)*tt,last.y+(lin.y-last.y)*tt+(j%2?-.035:.008))}}
 for(let i=CN-1;i>=1;i--){const p=inner(i);g.lineTo(p.x,p.y)}g.closePath();g.fill();
 /* folds: darker inside, a highlight along the outer edge where light catches it */
 g.save();g.clip();const gr=g.createLinearGradient(last.x,0,.02,0);gr.addColorStop(0,'rgba(255,240,215,.12)');gr.addColorStop(.5,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.35)');g.fillStyle=gr;g.fillRect(-.6,-.3,1,.8);
 g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=.012;g.beginPath();g.moveTo(c[1].x*.55,c[1].y);g.quadraticCurveTo(c[2].x*.6,c[2].y,last.x*.55,last.y);g.stroke();g.restore()}
{const _d=draw;let lt=0;draw=function(ts){const dt=Math.min(.05,(ts-lt)/1000||0);lt=ts;const C=S.combat,cv=$('cv');if(C&&cv){const w=cv.getBoundingClientRect().width||cv.clientWidth,s=w/W;for(const u of C.u)if(u.k=='man'&&!u.dead&&capeOf(u))clothStep(u,s,dt)}return _d(ts)}}
