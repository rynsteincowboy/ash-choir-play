/* ---------- v1.99: tell players what is new in battle, once ---------- */
{const _f=fight;fight=function(){const r=_f.apply(this,arguments);const C=S.combat;
 if(C&&!C.tut&&S.flags&&!S.flags.newBat&&C.intro){S.flags.newBat=1;C.intro=C.intro.concat(['\u2728 New in battle: land blows to fill the \u{1F4EF} Rally horn, then blow it to send everyone into a fury. A fighter who runs at a foe hits harder (a charge), and one who blocks or dodges may strike straight back (a riposte).']);try{bar()}catch(e){}}
 return r}}
