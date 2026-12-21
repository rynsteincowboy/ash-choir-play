/* ---------- v1.97: speed lines ---------- */
/* A fighter in full charge leaves faint after-images behind them, so you can see the speed. */
{const _sp=sprite;sprite=function(g,u,s,isSel,ts){if(!S.combat||u.dead||!u.mvg||!(u.run>1.6)){u.trl=null;return _sp(g,u,s,isSel,ts)}
 u.trl=u.trl||[];const L=u.trl;if(!L.length||ts-L[L.length-1].t>45){L.push({x:u.x,y:u.y,ph:u.ph,t:ts});if(L.length>3)L.shift()}
 const ox=u.x,oy=u.y,oph=u.ph,ga=g.globalAlpha;
 for(let i=0;i<L.length-1;i++){u.x=L[i].x;u.y=L[i].y;u.ph=L[i].ph;g.globalAlpha=ga*(.07+.06*i);try{_sp(g,u,s,false,ts)}finally{u.x=ox;u.y=oy;u.ph=oph}}
 g.globalAlpha=ga;return _sp(g,u,s,isSel,ts)}}
