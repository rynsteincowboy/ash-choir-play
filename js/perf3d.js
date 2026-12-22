/* ---------- v2.09: WebGL stage 7: the battle graphics adjust to the device ----------
   While a fight runs, the game watches how smoothly it draws. If frames come too slowly for a few seconds,
   it steps the 3D quality down (high: glow and sharp shadows; medium: no glow, softer resolution;
   low: no shadows, plain resolution) and remembers the level for the next fight on this device. */
const G3Q={t:2,d:[],last:0,cool:0};
try{const v=+localStorage.getItem('ash-g3q');if(v>=0&&v<=2&&localStorage.getItem('ash-g3q')!==null)G3Q.t=v}catch(e){}
function g3qStep(){if(G3Q.t<=0)return;G3Q.t--;if(typeof toast=='function')toast('\u2699 The battle was running slowly, so 3D detail is now <b>'+['low','medium','high'][G3Q.t]+'</b>. Change it in Menu \u203a 3D detail.');try{localStorage.setItem('ash-g3q',G3Q.t)}catch(e){}G3.key='';G3Q.d=[];G3Q.cool=150;if(typeof g3MenuLabel=='function')g3MenuLabel()}
{const _d=draw;draw=function(ts){const C=S.combat;
 if(G3.on&&C&&!C.paused&&!document.hidden&&C.begun){const dt=ts-G3Q.last;if(G3Q.last&&dt>0&&dt<500){if(G3Q.cool>0)G3Q.cool--;else{G3Q.d.push(dt);if(G3Q.d.length>=90){const a=G3Q.d.slice().sort((x,y)=>x-y),med=a[45];G3Q.d=[];if(med>36)g3qStep()}}}}
 else G3Q.d=[];
 G3Q.last=ts;return _d.apply(this,arguments)}}
A.g3q=()=>{G3Q.t=(G3Q.t+2)%3;try{localStorage.setItem('ash-g3q',G3Q.t)}catch(e){}G3.key='';g3MenuLabel();if(S.combat)draw(performance.now())};
{const _m=g3MenuLabel;g3MenuLabel=function(){_m.apply(this,arguments);const c=$('hb-mdl')||$('hb-cam');if(c&&!$('hb-q')){const b=document.createElement('button');b.id='hb-q';b.className=c.className;b.addEventListener('click',e=>{e.stopPropagation();e.preventDefault();A.g3q()});c.after(b)}const b=$('hb-q');if(b){b.textContent='3D detail: '+['low','medium','high'][G3Q.t];b.hidden=!g3Want()}}}
g3MenuLabel();
