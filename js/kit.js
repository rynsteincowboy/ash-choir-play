/* ---------- v1.93: no two bandits dressed alike ---------- */
/* Brigands wear whatever they have scrounged: some a kettle helm or a cap, some nothing on their heads,
   some a padded coat or an old mail shirt over their clothes. (Looks only: it does not change how tough they are.) */
{const _f=fight;fight=function(){const r=_f.apply(this,arguments);const C=S.combat;if(C)C.u.forEach((u,i)=>{if(u.side!='e'||u.f!='brig'||u.kit)return;u.kit=1;const rr=rng(hashS(u.id+'kit'+S.day)+i*37),h=rr(),a=rr();
 if(h<.22)u.hg='helm';else if(h<.4)u.hg='cap';else if(h<.55)u.hg='hair';
 if(a<.3)u.ar='gambeson';else if(a<.42)u.ar='mail'});return r}}
