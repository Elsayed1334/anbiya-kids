(function(){
function el(i){return document.getElementById(i)}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var cur=-1,page=0,answered=false;

/* ---------- قراءة صوتية: ملفات MP3 جاهزة داخل التطبيق ---------- */
var audio=null, audioSrc='', autoPlay=false;
function audioPath(s,page){ return 'audio/'+s.id+'-'+page+'.mp3' }
function stopSpeak(){
  autoPlay=false;
  if(audio){ try{ audio.pause(); }catch(e){} }
  var b=el('speakBtn'); if(b){ b.textContent='🔊 اسمع الصفحة'; b.classList.remove('playing'); }
}
function pauseOnly(){
  if(audio){ try{ audio.pause(); }catch(e){} }
}
function fallbackTTS(txt){
  try{
    if(!window.speechSynthesis||!window.SpeechSynthesisUtterance) return;
    var u=new SpeechSynthesisUtterance(txt);
    u.lang='ar-SA'; u.rate=.82;
    var vs=window.speechSynthesis.getVoices()||[];
    for(var i=0;i<vs.length;i++){ if((vs[i].lang||'').toLowerCase().indexOf('ar')===0){ u.voice=vs[i]; break; } }
    u.onend=function(){ stopSpeak(); };
    window.speechSynthesis.speak(u);
  }catch(e){}
}
function bindAudio(a){
  a.preload='auto';
  a.addEventListener('ended',function(){ if(autoPlay){ nextPage(true); } else { stopSpeak(); } });
  a.addEventListener('error',function(){
    /* الملف المحلي مش موجود (نسخة خفيفة)؟ نجرّب نفس الملف من الدومين بعنصر صوت جديد */
    if(audioSrc && audioSrc.indexOf('http')!==0 && !a.__remote){
      var remote='https://anbiya.itqan-ifrs.com/'+audioSrc;
      var na=new Audio(); na.__remote=1; bindAudio(na);
      audio=na; na.src=remote;
      var pr2=na.play();
      if(pr2&&pr2.catch) pr2.catch(function(){ autoPlay=false; fallbackTTS(STORIES[cur].pages[page].t); });
      return;
    }
    autoPlay=false; fallbackTTS(STORIES[cur].pages[page].t);
  });
}
function playPage(){
  var s=STORIES[cur]; if(!s) return;
  var src=audioPath(s,page);
  if(audio && audioSrc===src && !audio.paused){ stopSpeak(); return; }
  stopSpeak();
  autoPlay=true;
  if(!audio){ audio=new Audio(); bindAudio(audio); }
  audioSrc=src; audio.__remote=0; audio.src=src;
  var b=el('speakBtn'); b.textContent='⏹ إيقاف التشغيل'; b.classList.add('playing');
  var pr=audio.play();
  if(pr&&pr.catch) pr.catch(function(){});
}
el('speakBtn').onclick=playPage;
/* ---------- كروت القصص ---------- */
function card(s,idx){
  var d=document.createElement('div'); d.className='kcard';
  d.innerHTML='<div class="kthumb"><img src="img/'+(s.pages[0].img||s.pages[0].svg)+'.jpg" alt=""></div><div class="kname">'+esc(s.name)+'</div><div class="kmeta">'+s.pages.length+' صفحات · سؤال</div>';
  d.onclick=function(){ openStory(idx) };
  return d;
}
function renderCards(){
  var g=el('cards'), m=el('cardsMore');
  g.innerHTML=''; m.innerHTML='';
  STORIES.forEach(function(s,i){ (i<8?g:m).appendChild(card(s,i)) });
}

/* ---------- عرض القصة ---------- */
function show(view){
  document.querySelectorAll('.view').forEach(function(v){v.classList.remove('active')});
  el('view-'+view).classList.add('active');
  var main=(view==='home'||view==='more'||view==='story'||view==='quiz'||view==='sunna')?'home':view;
  document.querySelectorAll('.tab').forEach(function(t){ t.classList.toggle('active', t.dataset.v===main) });
  window.scrollTo({top:0,behavior:'smooth'});
}
function openStory(i){
  stopSpeak();
  cur=i; page=0; answered=false;
  el('stName').textContent=STORIES[i].name;
  renderPage();
  show('story');
}
function renderPage(keep){
  var s=STORIES[cur], p=s.pages[page];
  var box=el('scene');
  box.innerHTML='';
  var im=document.createElement('img'); im.className='sceneimg'; im.alt='';
  im.onerror=function(){
    if(!im.dataset.triedPng){ im.dataset.triedPng='1'; im.src='img/'+(p.img||p.svg)+'.png'; return; }
    try{ box.innerHTML=SCENE(p.svg); }catch(e){ box.innerHTML=''; }
    if(!box.querySelector('svg')){ box.innerHTML='<div class="scenealt">🕌</div>'; }
  };
  im.src='img/'+(p.img||p.svg)+'.jpg';
  box.appendChild(im);
  el('ptext').textContent=p.t;
  var d=''; for(var i=0;i<s.pages.length;i++) d+='<i class="'+(i===page?'on':'')+'"></i>';
  el('dots').innerHTML=d;
  el('prevBtn').style.visibility = page===0 ? 'hidden':'visible';
  el('nextBtn').textContent = page===s.pages.length-1 ? 'السؤال 🎈' : 'التالي ⬅';
  if(!keep) stopSpeak();
}
function nextPage(auto){
  var s=STORIES[cur];
  if(page<s.pages.length-1){
    page++;
    if(auto){ renderPage(true); playPage(); }
    else { renderPage(); }
  } else {
    autoPlay=false;
    openQuiz();
  }
}
el('nextBtn').onclick=function(){ nextPage(false); };
el('prevBtn').onclick=function(){ if(page>0){ page--; renderPage(); } };
el('backList').onclick=function(){ stopSpeak(); show('home') };

/* ---------- الأسئلة ---------- */
var qList=[], qi=0;
function openQuiz(){
  stopSpeak();
  var s=STORIES[cur];
  qList = s.quizzes && s.quizzes.length ? s.quizzes : (s.quiz?[s.quiz]:[]);
  qi=0;
  renderQuiz();
  show('quiz');
}
function renderQuiz(){
  answered=false;
  var q=qList[qi];
  el('qtext').textContent=(qList.length>1?('سؤال '+(qi+1)+' من '+qList.length+': '):'')+q.q;
  el('qres').textContent='';
  el('againBtn').hidden=true;
  var box=el('opts'); box.innerHTML='';
  q.opts.forEach(function(o,i){
    var b=document.createElement('button'); b.className='opt'; b.textContent=o;
    b.onclick=function(){
      if(answered) return;
      if(i===q.a){
        answered=true; b.classList.add('ok');
        el('qres').textContent='إجابة صحيحة! 🎉 أحسنت.';
        el('againBtn').hidden=false;
        el('againBtn').textContent = qi<qList.length-1 ? 'السؤال اللي بعده ⬅' : 'رجوع للقصص';
        speakShort('إجابة صحيحة، أحسنت');
      }else{
        b.classList.add('bad');
        el('qres').textContent='مش الإجابة الصح، جرّب تاني 🙂';
      }
    };
    box.appendChild(b);
  });
}
function speakShort(t){
  try{
    if(window.Android&&window.Android.speak){ window.Android.speak(t); return; }
    if(!window.speechSynthesis||!window.SpeechSynthesisUtterance) return;
    var u=new SpeechSynthesisUtterance(t); u.lang='ar-SA'; window.speechSynthesis.speak(u);
  }catch(e){}
}
el('againBtn').onclick=function(){
  stopSpeak();
  if(qi<qList.length-1){ qi++; renderQuiz(); }
  else { show('home'); }
};

/* ---------- تبويبات وأزرار ---------- */
document.querySelectorAll('.tab').forEach(function(t){
  t.onclick=function(){
    if(t.dataset.v==='support'){ stopSpeak(); show('support'); }
    else if(t.dataset.v==='about'){ stopSpeak(); renderAbout(); show('about'); }
    else { stopSpeak(); show('home'); }
  };
});
function renderAbout(){
  var h='<p class="note">الصور في التطبيق صور حقيقية من ويكيميديا كومنز بتراخيص حرة (الملكية العامة أو CC). تحت كل صورة اسم الملف وترخيصه وصاحبه.</p><div class="credits">';
  (window.CREDITS||[]).forEach(function(c){
    h+='<div class="cr"><div class="crn">'+esc(c.t)+'</div><div class="crm">'+esc(c.l)+' — '+esc(c.a)+'</div>'+(c.u?'<a class="crl" href="'+esc(c.u)+'" target="_blank" rel="noopener">المصدر</a>':'')+'</div>';
  });
  h+='</div><p class="note">الرسومات القديمة (SVG) لسه موجودة كخطة بديلة لو أي صورة مش راضية تتحمل. مفيش أي صورة فيها رسم أو تمثيل لأي نبي.</p>';
  el('aboutBody').innerHTML=h;
}
el('moreBtn').onclick=function(){ show('more') };
el('backHome').onclick=function(){ show('home') };
if(el('backFromAbout'))el('backFromAbout').onclick=function(){ show('home') };
el('sunnaBtn').onclick=function(){ stopSpeak(); show('sunna') };
el('backFromSunna').onclick=function(){ show('home') };
el('shareBtn').onclick=function(){
  var u=location.href,b=this;
  if(navigator.share){ navigator.share({title:'حكاية نبي',url:u}).catch(function(){}); }
  else { navigator.clipboard.writeText(u); b.textContent='اتنسخ اللينك ✓'; setTimeout(function(){ b.textContent='مشاركة التطبيق'; },1800); }
};
document.querySelectorAll('.cp').forEach(function(b){ b.onclick=function(){ navigator.clipboard.writeText(b.dataset.v); b.textContent='تم ✓'; setTimeout(function(){ b.textContent='نسخ'; },1500); } });

renderCards();
window.__show=show;window.__openStory=openStory;window.__renderCards=renderCards;
if('serviceWorker' in navigator){ navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).catch(function(){}); }
})();
