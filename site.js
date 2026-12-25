/* حكاية نبي — واجهة الموقع (تصميم ٢٥ ديسمبر) */
(function(){
  var $=function(s,r){return (r||document).querySelector(s)};
  var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
  var LS={
    get:function(k,d){try{var v=localStorage.getItem('hn_'+k);return v?JSON.parse(v):d}catch(e){return d}},
    set:function(k,v){try{localStorage.setItem('hn_'+k,JSON.stringify(v))}catch(e){}}
  };
  var view='home';

  /* ---------- التنقل ---------- */
  function go(v){
    view=v; document.body.setAttribute('data-view',v);
    $$('.view').forEach(function(x){x.classList.remove('active')});
    var el=document.getElementById('view-'+v); if(el) el.classList.add('active');
    $$('#bnav button').forEach(function(b){ b.classList.toggle('on', b.dataset.v===(v==='story'||v==='quiz'||v==='more'||v==='sunna'||v==='support'?'home':v)) });
    window.scrollTo({top:0,behavior:'smooth'});
  }
  window.__go=go;
  $$('#bnav button').forEach(function(b){ b.onclick=function(){ go(b.dataset.v) } });
  $$('.tcard').forEach(function(c){ c.onclick=function(){ go(c.dataset.go) } });
  $$('[id^="backFrom"]').forEach(function(b){ b.onclick=function(){ go('home') } });

  /* ---------- المفضلة ---------- */
  var favs=LS.get('favs',[]);
  function isFav(id){ return favs.indexOf(id)>-1 }
  function toggleFav(id){
    var i=favs.indexOf(id);
    if(i>-1) favs.splice(i,1); else favs.push(id);
    LS.set('favs',favs); paintFavs(); renderFavs();
  }
  function paintFavs(){
    $$('.kcard').forEach(function(c){
      var id=c.dataset.id; if(!id) return;
      var b=c.querySelector('.fav'); if(!b){ b=document.createElement('button'); b.className='fav'; b.type='button'; b.innerHTML='&#9829;'; c.appendChild(b);
        b.onclick=function(e){ e.stopPropagation(); toggleFav(id) } }
      b.classList.toggle('on', isFav(id));
      b.setAttribute('aria-label', isFav(id)?'إزالة من المفضلة':'إضافة للمفضلة');
    });
  }
  var ORDER=['adam','idris','nuh','hud','salih','ibrahim','lut','ismail','ishaq','yaqub','yusuf','ayyub','shuaib','musa','harun','dhulkifl','dawud','sulaiman','ilyas','alyasa','yunus','zakariya','yahya','isa','muhammad'];
  function sortGrids(){
    ['cards','cardsMore'].forEach(function(gid){
      var g=document.getElementById(gid); if(!g||g.dataset.sorted) return;
      var kids=Array.prototype.slice.call(g.children);
      kids.sort(function(a,b){ return ORDER.indexOf(a.dataset.id)-ORDER.indexOf(b.dataset.id) });
      kids.forEach(function(k){ g.appendChild(k) });
      g.dataset.sorted='1';
    });
  }
  var CARDIMG={nuh:'ship',ibrahim:'fire',muhammad:'kaaba',musa:'sea',yusuf:'well',lut:'city',adam:'garden',idris:'stars',hud:'wind',salih:'rock',ismail:'kaaba',ishaq:'valley',yaqub:'night',ayyub:'rain',shuaib:'oasis',harun:'mountain',dhulkifl:'garden',dawud:'valley',sulaiman:'hoopoe',ilyas:'rain',alyasa:'garden',yunus:'whale',zakariya:'temple',yahya:'river',isa:'cradle'};
  function decorate(){
    var list=window.STORIES||[];
    $$('.kcard').forEach(function(c){
      var n=(c.querySelector('.kname')||{}).textContent||'';
      for(var i=0;i<list.length;i++){ if(list[i].name===n.trim()){ c.dataset.id=list[i].id; break } }
      var id=c.dataset.id, im=c.querySelector('.kthumb img');
      if(id&&CARDIMG[id]&&im&&im.getAttribute('src')!=='img/'+CARDIMG[id]+'.jpg'){ im.setAttribute('src','img/'+CARDIMG[id]+'.jpg') }
    });
    paintFavs(); sortGrids();
  }
  function renderFavs(){
    var box=$('#favBody'); if(!box) return;
    var list=(window.STORIES||[]).filter(function(s){return isFav(s.id)});
    if(!list.length){ box.innerHTML='<div class="empty">لسه مفيش قصص في المفضلة.<br>دوس على القلب ♥ في أي قصة وهتلاقيها هنا.</div>'; return }
    box.innerHTML='<div class="grid" style="max-width:820px;margin:12px auto">'+list.map(function(s){
      var i=(window.STORIES||[]).indexOf(s);
      return '<div class="kcard" data-id="'+s.id+'" onclick="window.__openStory('+i+')"><div class="kthumb"><img src="img/'+((s.pages[0]&&(s.pages[0].img||s.pages[0].svg))||'garden')+'.jpg" alt=""></div><div class="kname">'+s.name+'</div></div>';
    }).join('')+'</div>';
    paintFavs();
  }

  /* ---------- العبر ---------- */
  function renderLessons(){
    var box=$('#lessonsList'); if(!box||box.dataset.done) return;
    box.dataset.done='1';
    box.innerHTML=(window.STORIES||[]).map(function(s,i){
      var last=s.pages[s.pages.length-1].t||'';
      return '<div class="litem" onclick="window.__openStory('+i+')"><h3>'+s.name+'</h3><p>'+last.slice(0,150)+'…</p></div>';
    }).join('');
  }

  /* ---------- مقالات ---------- */
  var ART=[
    {t:'ليه بنحكي للأطفال قصص الأنبياء؟',p:['القصة أقصر طريق للقلب الصغير. الطفل اللي بيسمع قصة نوح بيفهم معنى الصبر من غير محاضرة، واللي بيسمع قصة يوسف بيفهم إن الحسد بيوجع صاحبه قبل غيره.','والقصص كمان بتبني اللغة: الطفل بياخد من القصة كلمات جديدة ومعاني كبيرة في جملة بسيطة، وده اللي بنحاول نعمله في كل صفحة.']},
    {t:'الصبر في قصة نوح عليه السلام',p:['دعا نوح قومه ألف سنة إلا خمسين عامًا، وزرع سنين طويلة من غير نتيجة ظاهرة. الصبر هنا مش سكوت، لكن استمرار في العمل مع ثقة في الله.','الدرس العملي للطفل: إن الشغل الصح ممكن يتأخر نتيجة، لكنه مايتوقفش.']},
    {t:'حكاية الكعبة وإبراهيم عليه السلام',p:['أمر الله إبراهيم أن يرفع قواعد البيت مع ابنه إسماعيل، فبنى بيتًا في وادٍ ما كان فيه زرع ولا ماء. البداية كانت صعبة، والنهاية صارت قبلة الناس.','الطفل بيتعلم إن الأشياء العظيمة بتبدأ صغيرة، وبتكبر بالعمل والدعاء.']},
    {t:'يوسف عليه السلام: من الجُبّ إلى القصر',p:['رُمي يوسف في البئر، ثم بيع عبدًا، ثم سُجن، ثم صار على خزائن مصر. كل مرحلة كانت أطول مما يتوقع، وكلها كانت طريقًا.','الدرس: الظلم مايدومش، والأمانة هي اللي بتوصل، مش الحيلة.']},
    {t:'موسى عليه السلام وفرعون: الغلبة للضعيف',p:['واجه موسى أعتى ملك في زمانه بكلمة حق، وربّى الله له أمة في الصحراء. المعجزة كانت في البحر، والنجاة كانت في الصبر.','الطفل بيتعلم إن القوة الحقيقية مش في الجيوش، لكن في الحق والثبات عليه.']}
  ];
  function renderArticles(){
    var box=$('#articlesBody'); if(!box||box.dataset.done) return;
    box.dataset.done='1';
    box.innerHTML=ART.map(function(a){ return '<div class="art"><h3>'+a.t+'</h3>'+a.p.map(function(x){return '<p>'+x+'</p>'}).join('')+'</div>' }).join('');
  }

  /* ---------- التسبيح ---------- */
  var DH=[{n:'سبحان الله',t:33},{n:'الحمد لله',t:33},{n:'الله أكبر',t:34},{n:'لا إله إلا الله',t:100}];
  var dhi=LS.get('dhi',0), cnt=LS.get('cnt',0), total=LS.get('total',0);
  function paintTas(){
    $('#tasDhikr').textContent=DH[dhi].n;
    $('#tasCount').textContent=cnt;
    $('#tasTarget').textContent='الهدف: '+DH[dhi].t;
    $('#tasTotal').textContent='الإجمالي: '+total;
    $$('#tasPick button').forEach(function(b,i){ b.classList.toggle('on', i===dhi) });
    $('#tasDone').textContent = cnt>=DH[dhi].t ? 'تم الهدف ✓ بارك الله فيك' : '';
  }
  $$('#tasPick button').forEach(function(b){ b.onclick=function(){ dhi=+b.dataset.d; cnt=0; LS.set('dhi',dhi); LS.set('cnt',cnt); paintTas() } });
  $('#tasTap').onclick=function(){
    cnt++; total++; LS.set('cnt',cnt); LS.set('total',total); paintTas();
    if(navigator.vibrate) try{navigator.vibrate(cnt>=DH[dhi].t?[30,40,30]:15)}catch(e){}
  };
  $('#tasReset').onclick=function(){ cnt=0; LS.set('cnt',cnt); paintTas() };
  $('#tasTotal').onclick=function(){ total=0; LS.set('total',total); paintTas() };

  /* ---------- الإعدادات ---------- */
  var fontPct=LS.get('font',100);
  function applyFont(){ document.documentElement.style.fontSize=fontPct+'%'; }
  applyFont();
  $('#gearBtn').onclick=function(){ $('#fontRange').value=fontPct; $('#darkToggle').checked=LS.get('dark',false); $('#settingsMask').classList.add('on') };
  $('#closeSettings').onclick=function(){ $('#settingsMask').classList.remove('on') };
  $('#fontRange').oninput=function(){ fontPct=+this.value; LS.set('font',fontPct); applyFont() };
  $('#darkToggle').onchange=function(){
    var d=this.checked; LS.set('dark',d);
    document.body.style.background = d ? 'linear-gradient(180deg,#071a33,#0b2f66)' : '';
    document.body.style.color = d ? '#eaf3fd' : '';
  };
  if(LS.get('dark',false)){ document.body.style.background='linear-gradient(180deg,#071a33,#0b2f66)'; document.body.style.color='#eaf3fd'; $('#darkToggle').checked=true }
  $('#clearFav').onclick=function(){ favs=[]; LS.set('favs',favs); paintFavs(); renderFavs() };
  $('#clearTas').onclick=function(){ cnt=0; total=0; LS.set('cnt',0); LS.set('total',0); paintTas() };

  /* ---------- البحث ---------- */
  $('#srchBtn').onclick=function(){ $('#searchMask').classList.add('on'); setTimeout(function(){$('#srchInput').focus()},80); };
  $('#closeSearch').onclick=function(){ $('#searchMask').classList.remove('on') };
  $('#srchInput').oninput=function(){
    var q=this.value.trim(); var box=$('#srchRes');
    if(!q){ box.innerHTML=''; return }
    var res=(window.STORIES||[]).map(function(s,i){return {s:s,i:i}}).filter(function(o){return o.s.name.indexOf(q)>-1});
    box.innerHTML = res.length ? res.map(function(o){
      return '<div class="litem" onclick="document.getElementById(\'searchMask\').classList.remove(\'on\');window.__openStory('+o.i+')"><h3>'+o.s.name+'</h3><p>'+o.s.pages.length+' صفحات</p></div>';
    }).join('') : '<div class="empty">مفيش نبي بالاسم ده.</div>';
  };

  /* ---------- أزرار ---------- */
  $('#startBtn').onclick=function(){ window.__openStory(0) };
  $('#backFromSupport').onclick=function(){ go('about') };
  $('#supportBtn').onclick=function(){ go('support') };
  $('#moreBtn').onclick=function(){ go('more') };

  /* ---------- إقلاع ---------- */
  function moveAds(){
    var main=document.querySelector('main'); if(!main) return;
    Array.prototype.slice.call(document.body.children).forEach(function(n){
      if(n===main) return;
      var tag=(n.tagName||'').toLowerCase();
      if(tag==='script'||tag==='style'||tag==='header'||tag==='nav'||tag==='main') return;
      var sig=((n.className||'')+' '+(n.id||'')+' '+(n.getAttribute&&n.getAttribute('data-adsx-slot')||'')).toLowerCase();
      if(sig.indexOf('ad')>-1 && n.getBoundingClientRect().top < main.getBoundingClientRect().top){
        if(!n.querySelector('iframe,img,ins') && !(n.textContent||'').trim()){ n.style.display='none'; return }
        main.appendChild(n); n.style.margin='18px auto'; n.style.maxWidth='820px';
      }
    });
  }
  function boot(){
    moveAds();
    decorate();
    renderFavs(); renderLessons(); renderArticles(); paintTas();
    ['#view-lessons','#view-fav','#view-articles'].forEach(function(id){
      var b=document.querySelector(id+'-trigger');
    });
  }
  document.addEventListener('DOMContentLoaded',function(){ setTimeout(boot,60) });
  setTimeout(boot,300);
  new MutationObserver(function(){ decorate() }).observe(document.body,{childList:true,subtree:true});
})();
