/* ---------- v1.88: hair that moves ---------- */
/* Bare-headed fighters with long hair wear it tied back; the tail swings as they walk, streams out when
   they run, flicks on a hard blow and settles when they stand. */
const longHair=u=>{if(u.hg&&u.hg!='none'&&u.hg!='hair')return false;if(u.lh!=null)return u.lh;u.lh=hashS(String(u.id||u.n||'x')+'hair')%5<2;return u.lh};
{const _fa=face;face=function(g,u,P,lx,mood){if(!longHair(u)||u.dead)return _fa(g,u,P,lx,mood);
 const t=performance.now()/1000,mv=u.mvg?1:0,want=mv*.9+(u.hu>0?.7:0)+Math.sin(t*1.7+(u.y||0))*.08;u.hs=(u.hs||0)+(want-(u.hs||0))*.12;
 const sw=mv?Math.sin((u.ph||0)*1)*.25:0,hc=P(u.hc||'#3b2b1e');let x=-.06,y=-.31,a=Math.PI*.62-u.hs*.9+sw*.4;
 g.save();g.strokeStyle=hc;g.lineCap='round';
 for(let i=0;i<4;i++){const L=.05,nx=x+Math.cos(a)*L*-1,ny=y+Math.sin(a)*L;g.lineWidth=.045-i*.009;g.beginPath();g.moveTo(x,y);g.lineTo(nx,ny);g.stroke();x=nx;y=ny;a+=.18+sw*.15}
 g.restore();CIR(g,-.062,-.31,.017,P(shade(u.hc||'#3b2b1e',-.25)));
 return _fa(g,u,P,lx,mood)}}
