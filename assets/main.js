(function(){
  // תפריט נייד
  var btn=document.querySelector('.menu-btn'),nav=document.getElementById('mainnav');
  if(btn&&nav){btn.addEventListener('click',function(){var o=nav.classList.toggle('open');btn.setAttribute('aria-expanded',o?'true':'false');});}
  // תתי־תפריטים: נפתחים בלחיצה, נסגרים ב-Escape או בלחיצה בחוץ
  var subs=document.querySelectorAll('.has-sub');
  function closeAll(except){subs.forEach(function(li){if(li!==except){li.classList.remove('open');var b=li.querySelector('button');if(b){b.setAttribute('aria-expanded','false');}}});}
  subs.forEach(function(li){var b=li.querySelector('button');if(!b){return;}
    b.addEventListener('click',function(e){e.stopPropagation();var o=!li.classList.contains('open');closeAll(li);li.classList.toggle('open',o);b.setAttribute('aria-expanded',o?'true':'false');});});
  document.addEventListener('click',function(e){if(!e.target.closest('.has-sub')){closeAll(null);}});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){var open=document.querySelector('.has-sub.open');closeAll(null);if(open){var b=open.querySelector('button');if(b){b.focus();}}
    if(nav&&nav.classList.contains('open')){nav.classList.remove('open');btn.setAttribute('aria-expanded','false');btn.focus();}}});
  // שליחת טפסים דרך FormSubmit. הודעת הצלחה מוצגת רק אחרי אישור מהשרת.
  var FS_URL='https://formsubmit.co/ajax/475b3f586f0f0b23b7e3ad938a823eb4';
  document.querySelectorAll('form[data-lead]').forEach(function(f){
    var err=f.querySelector('.form-err'),ok=f.parentNode.querySelector('.form-ok');
    f.addEventListener('submit',function(e){e.preventDefault();
      if(!f.checkValidity()){f.reportValidity();return;}
      var hp=f.querySelector('[name="_honey"]');if(hp&&hp.value){return;}
      var data={};new FormData(f).forEach(function(v,k){if(k!=='_honey'&&v!==''&&typeof v==='string'){data[k]=v;}});
      data._subject=f.getAttribute('data-subject')||'פנייה חדשה – microclimate.co.il';
      data._cc='info@razore.co.il';data._template='table';data._captcha='false';data['עמוד']=location.href;
      var b=f.querySelector('button[type="submit"]');if(b){b.disabled=true;b.setAttribute('aria-busy','true');}
      if(err){err.hidden=true;}
      fetch(FS_URL,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(data)})
        .then(function(r){if(!r.ok){throw new Error('HTTP '+r.status);}return r.json().catch(function(){return {};});})
        .then(function(j){if(j&&(j.success===false||j.success==='false')){throw new Error('rejected');}
          if(b){b.removeAttribute('aria-busy');}
          f.querySelectorAll('input,select,textarea,button').forEach(function(x){x.disabled=true;});
          if(ok){ok.classList.add('show');ok.focus();}})
        .catch(function(){if(b){b.disabled=false;b.removeAttribute('aria-busy');}if(err){err.hidden=false;err.focus();}});
    });
  });
})();
