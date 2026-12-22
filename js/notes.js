/* ---------- v2.14: messages you acknowledge ----------
   No more pop-ups that float in and fade away. Every message (a skill going up, a deed, a change in how a
   region sees you, the 3D detail changing...) waits in a notice card in the page until you tap OK.
   In a fight the card sits at the top of the battle buttons and the battle pauses until you tap it; after
   a fight, Continue waits until every message is read. Elsewhere the card sits above the page. */
const NOTES=[];
toast=function(html,cls){if(navigator.webdriver&&!window.ACKTEST)return;NOTES.push({html,cls:cls||''});const C=S.combat;if(C&&!C.over&&C.begun&&!C.paused){C.paused=true;C._ackP=1}notesShow()};
function notesHtml(){if(!NOTES.length)return '';const n=NOTES[0];
 return `<div class="ackn ${n.cls}" role="alert"><div class="ackt">${n.html}</div><button class="pri" data-a="ackn">OK${NOTES.length>1?` (${NOTES.length-1} more)`:''}</button></div>`}
function notesShow(){const C=S.combat,el=$('cbar');let box=$('notes');
 if(C&&el){if(box)box.remove();const old=el.querySelector('.ackn');if(old)old.remove();if(NOTES.length)el.insertAdjacentHTML('afterbegin',notesHtml());
  const cd=el.querySelector('[data-a="cdone"]');if(cd){cd.hidden=!!NOTES.length}return}
 const v=$('view');if(!v)return;if(!NOTES.length){if(box)box.remove();return}
 if(!box){box=document.createElement('div');box.id='notes'}if(v.firstChild!==box)v.prepend(box);box.innerHTML=notesHtml()}
A.ackn=()=>{NOTES.shift();const C=S.combat;if(!NOTES.length&&C&&C._ackP&&!C.over){C.paused=false;C._ackP=0}if(C)bar();notesShow()};
{const _b=bar;bar=function(){const o=_b.apply(this,arguments);notesShow();return o}}
{const _r=render;render=function(){const o=_r.apply(this,arguments);notesShow();return o}}
