/* בודק חובת סימולציית רוחות, microclimate.co.il */
(function(){
  'use strict';
  var f=document.getElementById('wind-check'); if(!f){return;}
  var out=document.getElementById('wc-out');
  function num(id){var v=document.getElementById(id).value; if(v===''){return null;} var n=parseFloat(v); return isNaN(n)?null:n;}
  function li(t){var e=document.createElement('li'); e.textContent=t; return e;}
  f.addEventListener('submit',function(ev){
    ev.preventDefault();
    var stage=document.getElementById('wc-stage').value, city=document.getElementById('wc-city').value;
    var fl=num('wc-floors'), h=num('wc-height'), L=num('wc-length'), el=num('wc-elev'), sea=num('wc-sea');
    var vol=document.getElementById('wc-volume').checked;
    var req=[], chk=[], missing=[];
    if(stage==='plan'){
      if(fl===null){missing.push('מספר קומות');}
      else if(fl>=20){req.push('הנחיות מינהל התכנון: נספח הצללה ורוחות הוא חובה בתוכנית שמאפשרת 20 קומות ומעלה.');}
      else if(fl>=10){chk.push('הנחיות מינהל התכנון מאפשרות לדרוש נספח גם מתחת ל־20 קומות, למשל 15 קומות מעל הבינוי הקיים או 10 קומות בטופוגרפיה חריגה.');}
      if(vol){chk.push('בינוי בנפח חריג יכול להביא לדרישת נספח לפי שיקול דעת מוסד התכנון.');}
      if(city==='jer'&&fl!==null&&fl>=12){req.push('לשכת התכנון מחוז ירושלים: בתוכנית, בניין של 12 קומות ומעלה.');}
      if(city==='tlv'&&((h!==null&&h>45)||(fl!==null&&fl>=15))){req.push('תל אביב-יפו, מדיניות תא/9144: דוח רוחות והצללות לבניינים מעל 45 מ׳ או 15 קומות.');}
      if(city==='rg'&&((h!==null&&h>45)||(fl!==null&&fl>=15))){req.push('רמת גן: סכמת רוחות בתוכנית בינוי לבניין מעל 45 מ׳ או 15 קומות.');}
    } else {
      if(h===null){missing.push('גובה');}
      if(h!==null&&h>=60){req.push('אוגדן הדרישות הסביבתיות, סעיף 14: בניין בגובה 60 מ׳ ומעלה.');}
      if(L!==null&&h!==null&&L>=90&&h>=15){req.push('אוגדן הדרישות הסביבתיות: בניין שאורכו 90 מ׳ ומעלה וגובהו 15 מ׳ ומעלה.');}
      if(vol&&h!==null&&h>=15){chk.push('אוגדן הדרישות הסביבתיות: בניין בגובה 15 מ׳ ומעלה בנפח חריג נכלל בספים. כדאי לברר בתיק המידע.');}
      if(h!==null&&h>=45&&h<60){
        if((el!==null&&el>=200)||(sea!==null&&sea<=500)){req.push('אוגדן הדרישות הסביבתיות: בניין בגובה 45 מ׳ ומעלה שהכניסה אליו ב־200 מ׳ ומעלה מעל פני הים, או שנמצא עד 500 מ׳ מהים.');}
        else if(el===null||sea===null){chk.push('הבניין בגובה 45 עד 60 מ׳. חסר מפלס הכניסה או המרחק מהים, ושני הנתונים האלה יכולים להוריד את הסף ל־45 מ׳.');}
      }
      if(L===null){missing.push('אורך');}
      if(city==='jer'&&((h!==null&&h>40)||(L!==null&&h!==null&&L>90&&h>15))){req.push('עיריית ירושלים, מתודולוגיית רוח: אורך מעל 90 מ׳ וגובה מעל 15 מ׳, או גובה מעל 40 מ׳.');}
      if(city==='ashdod'){
        if(L!==null&&L>90){req.push('אשדוד, אוגדן תיק מידע: חזית מעל 90 מ׳.');}
        if(h!==null&&h>45&&((el!==null&&el>=150)||(sea!==null&&sea<2000))){req.push('אשדוד: בניין מעל 45 מ׳ בגובה 150 מ׳ ומעלה מעל פני הים או פחות מ־2 ק״מ מהים.');}
      }
    }
    out.innerHTML=''; out.hidden=false;
    var t=document.createElement('p'), s=document.createElement('strong');
    if(req.length){s.textContent='נדרשת בדיקת רוחות לפי הסף שפורסם.';}
    else if(chk.length||missing.length){s.textContent='כדאי לבדוק מול תיק המידע.';}
    else {s.textContent='לא נמצא סף מחייב בנתונים שהוזנו.';}
    t.appendChild(s); out.appendChild(t);
    var ul=document.createElement('ul');
    req.forEach(function(x){ul.appendChild(li(x));});
    chk.forEach(function(x){ul.appendChild(li(x));});
    if(missing.length){ul.appendChild(li('חסרים נתונים: '+missing.join(', ')+'. התשובה חלקית.'));}
    if(!req.length&&!chk.length){ul.appendChild(li('תוכנית החלה על המגרש או רשות מקומית יכולות לקבוע סף אחר. בדקו את תיק המידע.'));}
    out.appendChild(ul);
    out.focus();
  });
})();
