(function(){
function el(i){return document.getElementById(i)}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var cur=-1,page=0,answered=false;

/* ---------- قراءة صوتية ---------- */
var speaking=false;
function stopSpeak(){
  speaking=false;
  try{ if(window.Android&&window.Android.stopSpeak) window.Android.stopSpeak(); }catch(e){}
  try{ if(window.speechSynthesis) window.speechSynthesis.cancel(); }catch(e){}
  var b=el('speakBtn'); if(b) b.textContent='🔊 اقرأ لي';
}
function speak(text){
  stopSpeak();
  speaking=true;
  el('speakBtn').textContent='⏹ إيقاف';
  if(window.Android&&window.Android.speak){ try{ window.Android.speak(text); return; }catch(e){} }
  try{
    if(!window.speechSynthesis||!window.SpeechSynthesisUtterance) return;
    var u=new SpeechSynthesisUtterance(text);
    u.lang='ar-SA'; u.rate=.82; u.pitch=1.05;
    var vs=window.speechSynthesis.getVoices()||[];
    for(var i=0;i<vs.length;i++){ if((vs[i].lang||'').toLowerCase().indexOf('ar')===0){ u.voice=vs[i]; break; } }
    u.onend=function(){ speaking=false; el('speakBtn').textContent='🔊 اقرأ لي'; };
    window.speechSynthesis.speak(u);
  }catch(e){}
}
el('speakBtn').onclick=function(){
  if(speaking){ stopSpeak(); return; }
  var s=STORIES[cur]; if(!s) return;
  speak(s.pages[page].t);
};

/* ---------- كروت القصص ---------- */
function card(s,idx){
  var d=document.createElement('div'); d.className='kcard';
  d.innerHTML='<div class="kthumb">'+SCENE(s.pages[0].svg)+'</div><div class="kname">'+esc(s.name)+'</div><div class="kmeta">'+s.pages.length+' صفحات · سؤال</div>';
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
function renderPage(){
  var s=STORIES[cur], p=s.pages[page];
  el('scene').innerHTML=SCENE(p.svg);
  el('ptext').textContent=p.t;
  var d=''; for(var i=0;i<s.pages.length;i++) d+='<i class="'+(i===page?'on':'')+'"></i>';
  el('dots').innerHTML=d;
  el('prevBtn').style.visibility = page===0 ? 'hidden':'visible';
  el('nextBtn').textContent = page===s.pages.length-1 ? 'السؤال 🎈' : 'التالي ⬅';
  stopSpeak();
}
el('nextBtn').onclick=function(){
  var s=STORIES[cur];
  if(page<s.pages.length-1){ page++; renderPage(); }
  else { openQuiz(); }
};
el('prevBtn').onclick=function(){ if(page>0){ page--; renderPage(); } };
el('backList').onclick=function(){ stopSpeak(); show('home') };

/* ---------- السؤال ---------- */
function openQuiz(){
  stopSpeak();
  var s=STORIES[cur];
  el('qtext').textContent=s.quiz.q;
  el('qres').textContent='';
  el('againBtn').hidden=true;
  var box=el('opts'); box.innerHTML='';
  s.quiz.opts.forEach(function(o,i){
    var b=document.createElement('button'); b.className='opt'; b.textContent=o;
    b.onclick=function(){
      if(answered) return;
      if(i===s.quiz.a){
        answered=true; b.classList.add('ok');
        el('qres').textContent='إجابة صحيحة! 🎉 أحسنت.';
        el('againBtn').hidden=false;
        speak('إجابة صحيحة، أحسنت');
      }else{
        b.classList.add('bad');
        el('qres').textContent='مش الإجابة الصح، جرّب تاني 🙂';
      }
    };
    box.appendChild(b);
  });
  show('quiz');
}
el('againBtn').onclick=function(){ stopSpeak(); show('home') };

/* ---------- تبويبات وأزرار ---------- */
document.querySelectorAll('.tab').forEach(function(t){
  t.onclick=function(){
    if(t.dataset.v==='support'){ stopSpeak(); show('support'); }
    else { stopSpeak(); show('home'); }
  };
});
el('moreBtn').onclick=function(){ show('more') };
el('backHome').onclick=function(){ show('home') };
el('sunnaBtn').onclick=function(){ stopSpeak(); show('sunna') };
el('backFromSunna').onclick=function(){ show('home') };
el('shareBtn').onclick=function(){
  var u=location.href,b=this;
  if(navigator.share){ navigator.share({title:'قصص الأنبياء للأطفال',url:u}).catch(function(){}); }
  else { navigator.clipboard.writeText(u); b.textContent='اتنسخ اللينك ✓'; setTimeout(function(){ b.textContent='مشاركة التطبيق'; },1800); }
};
document.querySelectorAll('.cp').forEach(function(b){ b.onclick=function(){ navigator.clipboard.writeText(b.dataset.v); b.textContent='تم ✓'; setTimeout(function(){ b.textContent='نسخ'; },1500); } });

/* ---------- عدّاد الزوار ---------- */
var base=1000;
try{ var v=parseInt(localStorage.getItem('an_visits')||'0',10)+1; localStorage.setItem('an_visits',v); base+=v; }catch(e){}
el('statVisits').textContent=base.toLocaleString('en-US');

renderCards();
if('serviceWorker' in navigator){ navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).catch(function(){}); }
})();
