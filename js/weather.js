/* ---------- v1.87: rain ---------- */
/* Some fights in the open happen in the rain: streaks of rain sweep across the field, drops splash in
   puddles and the light goes grey. Wet bowstrings and rain in the eyes make bows and crossbows less accurate. */
const WXCH={field:.3,moor:.5,alley:.25,walls:.3,mill:.2,castle:.15};
{const _f=fight;fight=function(foes,terr,then,o){const r=_f.apply(this,arguments);const C=S.combat;
 if(C&&!C.tut&&Math.random()<(WXCH[terr]||0)){C.wx='rain';C.rain=[];if(C.intro)C.intro=C.intro.concat(['It is raining. Wet bowstrings: bows and crossbows are less accurate.']);try{bar()}catch(e){}}
 return r}}
{const _h=hit;hit=function(u,T){const C=S.combat;if(C&&C.wx=='rain'&&(u.wk=='bow'||u.wk=='xbow'||u.wk=='warbow'||(u.r||0)>2)){u.sk-=2;try{return _h.apply(this,arguments)}finally{u.sk+=2}}return _h.apply(this,arguments)}}
{const _d=draw;draw=function(ts){const r=_d.apply(this,arguments);const C=S.combat,cv=document.getElementById('cv');if(!C||C.wx!='rain'||!cv)return r;
 const g=cv.getContext('2d'),dpr=devicePixelRatio||1,w=cv.width/dpr,h=cv.height/dpr,t=ts/1000,dt=Math.min(.05,Math.max(0,t-(C.rt||t)));C.rt=t;
 g.save();g.setTransform(dpr,0,0,dpr,0,0);g.fillStyle='rgba(30,40,55,.16)';g.fillRect(0,0,w,h);
 const R=C.rain;while(R.length<110)R.push({x:Math.random()*1.2-.1,y:Math.random(),v:.9+Math.random()*.6,l:.03+Math.random()*.03});
 g.strokeStyle='rgba(200,215,235,.35)';g.lineWidth=1;g.beginPath();
 for(const d of R){d.y+=d.v*dt*1.6;d.x-=d.v*dt*.25;if(d.y>1.05){d.y=-.05;d.x=Math.random()*1.2-.1;C.spl=(C.spl||[]);if(C.spl.length<40)C.spl.push({x:Math.random()*w,y:h*(.12+Math.random()*.85),t:0})}
  const x=d.x*w,y=d.y*h;g.moveTo(x,y);g.lineTo(x+d.l*h*.25,y-d.l*h)}
 g.stroke();
 g.strokeStyle='rgba(210,225,240,.32)';for(const p of C.spl||[]){p.t+=dt*3;const k=p.t;g.globalAlpha=Math.max(0,1-k);g.beginPath();g.ellipse(p.x,p.y,2+k*7,1+k*2.5,0,0,7);g.stroke()}g.globalAlpha=1;C.spl=(C.spl||[]).filter(p=>p.t<1);
 g.restore();return r}}
