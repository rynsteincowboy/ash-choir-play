/* ---------- v1.86: fleeing foes throw down their weapons ---------- */
{const _r=rout;rout=function(u,why){const was=u.rout;const r=_r.apply(this,arguments);const C=S.combat;
 if(C&&!was&&u.rout&&u.k=='man'&&u.wk&&u.wk!='bow'&&u.wk!='xbow'&&u.wk!='warbow'){C.drops=(C.drops||[]).slice(-10);C.drops.push({x:u.x+(u.face||1)*.2,y:u.y+.27,wk:u.wk,a:(Math.random()-.5)*.8,t:0});u.wk0=u.wk;u.wk=''}
 return r}}
{let fr=null;const ID=c=>c;const _sp=sprite;sprite=function(g,u,s,isSel,ts){const C=S.combat;if(fr!==ts&&C&&C.drops&&C.drops.length){fr=ts;
 const z=s*(s<32?1.85:s<45?1.6:1.38);for(const d of C.drops){d.t=Math.min(1,d.t+.06);g.save();g.translate(d.x*s,(d.y-.25*(1-d.t)*(1-d.t))*s);g.scale(z*.9,z*.9*(.55+.45*(1-d.t)));g.rotate(-1.3*(1-d.t)+d.a*.35);
  g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(.2,.02,.25,.03,0,0,7);g.fill();g.translate(-.015,-.155);weaponAt(g,{wk:d.wk,side:'e',k:'man',dead:false},ID);g.restore()}}
 return _sp(g,u,s,isSel,ts)}}
