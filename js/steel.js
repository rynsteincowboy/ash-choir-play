/* ---------- v1.80: steel that shines, blood on the blade, blows that land hard ---------- */
/* Blades and axe heads catch the light as they turn; a blade that has drawn blood shows it.
   A landed blow freezes the fight for a heartbeat (a "hit stop"), longer for bigger hits. */
{const _w=weaponAt;weaponAt=function(g,u,P){const r=_w(g,u,P);const k=u.wk;if(!k||k=='bow'||k=='warbow'||k=='xbow'||u.dead)return r;
 const len=k=='dagger'?.18:k=='mace'?.3:k=='axe'?.36:k=='spear'?.6:.4;
 g.save();g.translate(.015,.155);g.rotate(-.2);
 /* blood: a dark smear toward the tip */
 if(u.bld>.05&&k!='mace'){g.globalAlpha=Math.min(1,u.bld);g.fillStyle='#7a1410';g.beginPath();g.moveTo(len*.55,-.012);g.lineTo(len+.02,-.005);g.lineTo(len*.7,.012);g.fill();CIR(g,len*.62,.014,.008,'#6a120e');g.globalAlpha=1}
 /* glint: bright when the blade turns to face the light; it slides along the edge as it turns */
 const m=g.getTransform(),an=Math.atan2(m.b,m.a),t=performance.now()/1000,s=Math.pow(Math.max(0,Math.cos(an*2+t*.7+(u.id||0))),14);
 if(s>.05){const x=len*(.35+.5*(.5+.5*Math.sin(an*3))),R=.05*s;g.globalCompositeOperation='lighter';
  const gr=g.createRadialGradient(x,0,0,x,0,R*1.6);gr.addColorStop(0,`rgba(255,250,235,${(.9*s).toFixed(3)})`);gr.addColorStop(1,'rgba(255,250,235,0)');g.fillStyle=gr;g.beginPath();g.arc(x,0,R*1.6,0,7);g.fill();
  LN(g,.006,`rgba(255,255,245,${(.8*s).toFixed(3)})`,[x-R*1.8,0,x+R*1.8,0]);LN(g,.006,`rgba(255,255,245,${(.8*s).toFixed(3)})`,[x,-R*1.8,x,R*1.8]);g.globalCompositeOperation='source-over'}
 g.restore();return r}}
{const _h=hit;hit=function(u,T){const C=S.combat,h0=T&&T.hp;const r=_h(u,T);if(C&&T&&T.hp<h0){const n=h0-T.hp;C.hs=Math.max(C.hs||0,Math.min(.11,.035+n*.008));if(!T.und&&!(T.k=='golem'))u.bld=Math.min(1,(u.bld||0)+.35)}return r}}
{const _s=step;step=function(dt){const C=S.combat;if(C&&C.hs>0&&!C.over){C.hs-=dt;return}if(C)for(const u of C.u)if(u.bld>0)u.bld-=dt*.012;return _s(dt)}}
