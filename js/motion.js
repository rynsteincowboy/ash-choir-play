/* ---------- v1.71: motion: knockback, buckling falls, dropped weapons, marks on the ground, blinking ---------- */
let MO_last=0;
/* knockback: a hit shoves the target a little away from whoever struck it (drawing only; positions are unchanged) */
{const _h=hit;hit=function(u,T){const hp0=T.hp;const r=_h.apply(this,arguments);if(T.hp<hp0&&T.k!='golem'){const d=Math.hypot(T.x-u.x,T.y-u.y)||1,f=Math.min(.16,.05+(hp0-T.hp)*.012)*(T.sc>1.2?.4:1);T.kb={x:(T.x-u.x)/d*f,y:(T.y-u.y)/d*f*.6,t:.24}}return r}}
/* the falls: a person's knees give first, then they topple; the weapon ends up on the ground */
function dropWeapon(g,u,s){if(!u.wk||u.k!='man')return;const sc=(u.sc||1)*(s<32?1.85:s<45?1.6:1.38),z=s*sc,f=u.face||1,k=Math.min(1,Math.max(0,((u.dfr||1)-.45)/.4));if(k<=0)return;
 g.save();g.globalAlpha=.85*k;g.translate(u.x*s+f*z*(.28+.1*k),u.y*s+z*.3);g.scale(z*f,z);g.rotate(1.35+(hashS(u.id)%5)*.06);g.scale(.85,.85);g.translate(-.015,-.155);weaponAt(g,{...u,dead:true,tgt:null,fx:{}},c=>c);g.restore()}
function stain(g,u,s){const sc=(u.sc||1)*(s<32?1.85:s<45?1.6:1.38),z=Math.abs(s*sc),k=Math.max(0,Math.min(1,(u.dfr||1)*1.4)),f=u.face||1;if(!(z*k>.5))return;
 g.save();g.translate(u.x*s-f*z*.15,u.y*s+z*.32);const rg=g.createRadialGradient(0,0,0,0,0,z*.32*k);const c=u.und?'200,190,170':u.k=='golem'?'90,80,70':'70,12,8';rg.addColorStop(0,`rgba(${c},.45)`);rg.addColorStop(.7,`rgba(${c},.25)`);rg.addColorStop(1,`rgba(${c},0)`);g.fillStyle=rg;g.scale(1,.35);g.beginPath();g.arc(0,0,z*.32*k,0,7);g.fill();g.restore()}
{const _sp=sprite;sprite=function(g,u,s,isSel,ts){
 if(u.dead){u.dfr=u.df||1;stain(g,u,s);if(u.k=='man'){const df=u.df;u.df=Math.max(.0001,((u.dfr)-.28)/.72);const r=_sp(g,u,s,isSel,ts);u.df=df;dropWeapon(g,u,s);return r}return _sp(g,u,s,isSel,ts)}
 if(u.kb&&u.kb.t>0){const e=u.kb.t/.24,k=Math.sin(e*Math.PI*.5),ox=u.x,oy=u.y;u.x+=u.kb.x*k;u.y+=u.kb.y*k;const r=_sp(g,u,s,isSel,ts);u.x=ox;u.y=oy;return r}
 return _sp(g,u,s,isSel,ts)}}
{const _d=draw;draw=function(ts){const dt=Math.min(.05,(ts-MO_last)/1000||0);MO_last=ts;const C=S.combat;if(C)for(const u of C.u)if(u.kb&&u.kb.t>0)u.kb.t-=dt;return _d(ts)}}
/* the buckle itself, inside the person drawing */
{const _hm=human;human=function(g,u,sw,p,P){if(!u.dead)return _hm(g,u,sw,p,P);const kn=Math.min(1,(u.dfr||1)/.28);
 g.save();g.translate(0,.05*kn);const ph=u.ph,mv=u.mvg,wk=u.wk;u.mvg=false;if((u.dfr||1)>.45)u.wk=null;u.kneel=kn;const r=_hm(g,u,0,0,P);u.ph=ph;u.mvg=mv;u.wk=wk;u.kneel=0;g.restore();return r}}
/* blinking: everyone blinks now and then, at their own rhythm */
{const _f=face;face=function(g,u,P,lx,mood){if(mood=='calm'||mood=='angry'||mood=='worried'){const per=2600+hashS(u.id)%1700,t=(performance.now()+hashS(u.n||u.id)*13)%per;if(t<110)mood=mood=='angry'?'blinkA':'blink'}
 return _f(g,u,P,lx,mood)}}
/* weapon smear: during the downswing, a pale arc follows the real path of the blade, the way animators draw fast motion */
const WLEN={dagger:.3,sword:.5,longsword:.56,mace:.44,axe:.5,spear:.72};
/* the blade's real path: same shoulder, elbow and hand as the drawing, sampled back in time */
function bladeAt(u,p,L){const ar=armRot(u,p),atk=p>0?Math.sin(p*Math.PI):0,eb=p>0?-.25*atk:-.35,Rt=(t,x,y)=>[x*Math.cos(t)-y*Math.sin(t),x*Math.sin(t)+y*Math.cos(t)];
 const E=Rt(ar,0,.075),h=Rt(ar+eb,.015,.075),H0=[E[0]+h[0],E[1]+h[1]],tp=Rt(ar+eb-.2,L,0),md=Rt(ar+eb-.2,L*.45,0);return [[H0[0]+tp[0],H0[1]+tp[1]],[H0[0]+md[0],H0[1]+md[1]]]}
{const _hm=human;human=function(g,u,sw,p,P){const r=_hm(g,u,sw,p,P);const L=WLEN[u.wk];if(!L||u.dead||!(p>.4&&p<.97))return r;
 const n=7,p0=Math.max(.4,p-.32),pts=[];for(let i=0;i<=n;i++)pts.push(bladeAt(u,p0+(p-p0)*i/n,L));const q=(p-.4)/.57;
 g.save();g.translate(.055*buildOf(u),-.135);for(let i=0;i<n;i++){const [t1,m1]=pts[i],[t2,m2]=pts[i+1];g.globalAlpha=.6*(1-q)*(i+1)/n;g.fillStyle='rgb(255,250,236)';g.beginPath();g.moveTo(...t1);g.lineTo(...t2);g.lineTo(...m2);g.lineTo(...m1);g.closePath();g.fill()}
 g.restore();return r}}
