/* Course engine: renders COURSE (meta + lessons pushed by lessons-m*.js) as a one-lesson-at-a-time course with progress, quizzes and an exam bank per module. */
(function(){
var C = window.COURSE, L = C.lessons;
document.documentElement.setAttribute('data-subject', C.subject);
L.sort(function(a,b){return a.mod-b.mod || (parseInt(a.id.split('-')[1],10)||0)-(parseInt(b.id.split('-')[1],10)||0);});
var byId = {}; L.forEach(function(l,i){l.i=i;byId[l.id]=l;});
var KEY = C.key, st = {done:{},quiz:{}};
try{var s=JSON.parse(localStorage.getItem(KEY));if(s&&s.done)st=s;if(!st.quiz)st.quiz={};}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}}
function esc(t){return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;');}
window.renderMath = function(el){
  try{if(window.sem2MathPrep)sem2MathPrep(el);}catch(e){}
  if(window.renderMathInElement){try{renderMathInElement(el,{delimiters:[{left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false}],ignoredTags:['script','noscript','style','textarea','pre','code','option'],throwOnError:false});}catch(e){}}
  fitWide(el);
};
/* Phone fit: wide tables get a scroll wrapper, and inline maths wider than its line scrolls on
   its own, so nothing pushes the page sideways. */
function fitWide(el){
  el.querySelectorAll('table').forEach(function(t){var p=t.parentElement;if(p&&!p.classList.contains('tw')&&!p.classList.contains('fitw')){var w=document.createElement('div');w.className='fitw';p.insertBefore(w,t);w.appendChild(t);}});
  requestAnimationFrame(function(){el.querySelectorAll('.katex').forEach(function(k){if(k.closest('.katex-display'))return;var p=k.parentElement;if(p&&k.offsetWidth>p.clientWidth+2)k.classList.add('kwide');});});
}
var mods = C.modules.map(function(m){m.lessons=L.filter(function(l){return l.mod===m.n;});return m;}).filter(function(m){return m.lessons.length;});

/* page skeleton */
document.body.insertBefore(sem2Bar(C.subject,'../'), document.body.firstChild);
var app = document.createElement('div'); app.className='app';
app.innerHTML = '<aside class="side"><p class="brand">'+esc(C.code)+'</p><p class="brand-t">'+esc(C.name)+'</p>'+
 '<div class="bar" aria-hidden="true"><i data-pbar></i></div><p class="bar-l" data-plab></p>'+
 '<button type="button" class="menu-btn" aria-expanded="false" data-menu>Lessons <span data-cur></span></button>'+
 '<div class="navwrap" data-navwrap hidden><ul class="nav"><li><a href="#overview" data-l="overview"><span class="n">&#9776;</span>Course overview</a></li></ul><div data-mods></div></div></aside><main id="main" tabindex="-1"></main>';
document.body.appendChild(app);
var main = app.querySelector('main'), modsEl = app.querySelector('[data-mods]'), navwrap=app.querySelector('[data-navwrap]'), menu=app.querySelector('[data-menu]');
var h='';
mods.forEach(function(m){
  h+='<div class="mod"><button type="button" aria-expanded="true" data-mt="'+m.n+'"><span>Module '+m.n+': '+esc(m.title)+'</span><small data-mc="'+m.n+'"></small></button><ul class="nav">';
  m.lessons.forEach(function(l,j){h+='<li><a href="#'+l.id+'" data-l="'+l.id+'"><span class="n">'+m.n+'.'+(j+1)+'</span><span>'+esc(l.title)+'</span><span class="ck" data-ck="'+l.id+'"></span></a></li>';});
  h+='<li><a href="#m'+m.n+'-practice" data-l="m'+m.n+'-practice"><span class="n">&#10003;</span>Module '+m.n+' practice and exam bank</a></li></ul></div>';
});
modsEl.innerHTML=h;
modsEl.addEventListener('click',function(e){var b=e.target.closest('[data-mt]');if(!b)return;var ul=b.nextElementSibling,o=b.getAttribute('aria-expanded')==='true';b.setAttribute('aria-expanded',String(!o));ul.hidden=o;});
menu.addEventListener('click',function(){var o=navwrap.hidden;navwrap.hidden=!o;menu.setAttribute('aria-expanded',String(o));});
navwrap.addEventListener('click',function(e){if(e.target.closest('a')&&window.matchMedia('(max-width:860px)').matches){navwrap.hidden=true;menu.setAttribute('aria-expanded','false');}});

function progress(){
  var n=0;L.forEach(function(l){var d=!!st.done[l.id];if(d)n++;var c=app.querySelector('[data-ck="'+l.id+'"]');if(c)c.textContent=d?'✓':'';});
  app.querySelector('[data-pbar]').style.width=(L.length?100*n/L.length:0)+'%';
  app.querySelector('[data-plab]').textContent=n+' of '+L.length+' lessons done';
  mods.forEach(function(m){var k=m.lessons.filter(function(l){return st.done[l.id];}).length;var e=app.querySelector('[data-mc="'+m.n+'"]');if(e)e.textContent=k+'/'+m.lessons.length;});
}

/* quiz block: items = [{q,o,a,w,key}] */
function quizHTML(items){
  return '<div class="quiz">'+items.map(function(q,i){
    return '<div class="qq" data-qk="'+q.key+'" data-a="'+q.a+'"><p class="qt"><span class="qn">Q'+(i+1)+'</span>'+q.q+'</p><div class="opts">'+
      q.o.map(function(o,k){return '<button type="button" class="opt" data-k="'+k+'">'+String.fromCharCode(65+k)+'. '+o+'</button>';}).join('')+
      '</div><p class="why" hidden>'+q.w+'</p></div>';}).join('')+'</div>';
}
function wireQuiz(root,onAns){
  root.querySelectorAll('.qq').forEach(function(box){
    var key=box.getAttribute('data-qk'),a=+box.getAttribute('data-a');
    function show(k){box.querySelectorAll('.opt').forEach(function(b){var bk=+b.getAttribute('data-k');b.disabled=true;if(bk===a)b.classList.add('right');else if(bk===k)b.classList.add('wrong');});box.querySelector('.why').hidden=false;}
    if(st.quiz[key]!==undefined)show(st.quiz[key]);
    box.addEventListener('click',function(e){var b=e.target.closest('.opt');if(!b||b.disabled)return;var k=+b.getAttribute('data-k');st.quiz[key]=k;save();show(k);if(window.sem2Log)sem2Log.add(1);if(onAns)onAns();});
  });
}
function examHTML(items,lid){
  return items.map(function(q,i){return '<div class="ex" data-ek="'+(q.key||(lid?lid+':e:'+i:''))+'"><p class="eq">'+(i+1)+'. '+q.q+(q.m?'<span class="m">'+q.m+' marks</span>':'')+(q.from?' <span class="chip">'+esc(q.from)+'</span>':'')+'</p><details class="ans"><summary>Show model answer</summary>'+q.ans+'</details></div>';}).join('');
}
function quizItems(l){return (l.quiz||[]).map(function(q,i){return {q:q.q,o:q.o,a:q.a,w:q.w,key:l.id+':'+i};});}
function scoreOf(items){var r=0,t=0;items.forEach(function(q){if(st.quiz[q.key]!==undefined){t++;if(st.quiz[q.key]===q.a)r++;}});return [r,t,items.length];}


/* Topic tags: each question shows the lesson (topic) it really tests, and questions outside
   the CAT-1 syllabus can be hidden. Data: shared/topics.js, built by matching each question
   against every lesson's text. */
function tagTopics(sec,l,mod){
  var T=window.SEM2_TOPICS&&SEM2_TOPICS[C.subject];if(!T)return;
  var showAll=!l||l.mod===6,isCat1=!!(l&&/CAT-1/.test(l.title)),cat1=T.cat1?{}:null;if(cat1)T.cat1.forEach(function(x){cat1[x]=1;});
  var nOut=0;
  sec.querySelectorAll('.qq[data-qk],.ex[data-ek]').forEach(function(el){
    var k=el.getAttribute('data-qk'),lid,mk;if(k){var p=k.lastIndexOf(':');lid=k.slice(0,p);mk=lid+':q:'+k.slice(p+1);}else{k=el.getAttribute('data-ek');if(!k)return;lid=k.split(':')[0];mk=k;}
    var tp=T.map[mk]||lid,own=tp===lid;if(!T.titles[tp])return;
    var out=cat1&&!cat1[tp];el.setAttribute('data-topic',tp);if(out){el.setAttribute('data-out','1');nOut++;}
    if(!showAll)return;
    var tag=document.createElement('div');tag.className='tptag';
    tag.innerHTML='<span>Topic '+esc(T.titles[tp].replace(/^(\d+\.\d+) /,'$1 · ').slice(0,70))+'</span>'+(out&&showAll?'<span class="out">Not in CAT-1</span>':'');
    var host=el.querySelector('.qt,.eq')||el.firstChild;if(host&&host.parentNode)host.parentNode.insertBefore(tag,host);
  });
  if(cat1&&nOut&&(isCat1||showAll)){
    var bar=document.createElement('div');bar.className='scopebar';
    bar.innerHTML='<b>CAT-1 covers:</b> '+esc(T.cat1note||'')+'. <span>'+nOut+' question'+(nOut>1?'s':'')+' here test'+(nOut>1?'':'s')+' other topics.</span><label><input type="checkbox" data-scope'+(isCat1?' checked':'')+'> Show only CAT-1 topics</label>';
    var h1=sec.querySelector('h1');if(h1)h1.parentNode.insertBefore(bar,h1.nextSibling);
    var cb=bar.querySelector('[data-scope]');function ap(){sec.classList.toggle('cat1only',cb.checked);}cb.addEventListener('change',ap);ap();
  }
}
/* Built-in interactive blocks any lesson can use with plain HTML:
   <div class="steps"><div class="st">step 1</div><div class="st">step 2</div>...</div>  click-through steps
   <div class="flips"><div class="flip"><div class="fr">front</div><div class="bk">back</div></div>...</div>  tap-to-flip cards
   <div class="reveal"><button class="btn">label</button><div hidden>content</div></div>  tap to reveal */
function autoWire(sec){
  sec.querySelectorAll('.steps').forEach(function(box){
    if(box.getAttribute('data-wired'))return;box.setAttribute('data-wired','1');
    var s=[].slice.call(box.querySelectorAll(':scope>.st'));if(!s.length)return;var i=0;
    var nav=document.createElement('div');nav.className='nav2';
    nav.innerHTML='<button type="button" class="btn" data-p>Back</button><button type="button" class="btn p" data-n>Next step</button><button type="button" class="btn" data-a>Show all</button><span data-c></span>';
    box.appendChild(nav);
    function show(){s.forEach(function(x,k){x.classList.toggle('on',k<=i);});nav.querySelector('[data-c]').textContent='Step '+(i+1)+' of '+s.length;nav.querySelector('[data-p]').disabled=i===0;nav.querySelector('[data-n]').disabled=i===s.length-1;}
    nav.querySelector('[data-p]').addEventListener('click',function(){if(i>0){i--;show();}});
    nav.querySelector('[data-n]').addEventListener('click',function(){if(i<s.length-1){i++;show();}});
    nav.querySelector('[data-a]').addEventListener('click',function(){i=s.length-1;show();});
    show();
  });
  sec.querySelectorAll('.flip').forEach(function(c){
    if(c.getAttribute('data-wired'))return;c.setAttribute('data-wired','1');c.setAttribute('tabindex','0');c.setAttribute('role','button');
    function t(){c.classList.toggle('on');}
    c.addEventListener('click',t);c.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();t();}});
  });
  sec.querySelectorAll('.reveal').forEach(function(r){
    if(r.getAttribute('data-wired'))return;r.setAttribute('data-wired','1');
    var b=r.querySelector('button'),d=r.querySelector('[hidden]');if(!b||!d)return;
    b.addEventListener('click',function(){d.hidden=!d.hidden;});
  });
}
var cache={}, cur=null;
function pager(prev,next){
  return '<nav class="pager" aria-label="Lesson navigation">'+(prev?'<a href="#'+prev[0]+'"><small>Previous</small>'+esc(prev[1])+'</a>':'')+(next?'<a class="nx" href="#'+next[0]+'"><small>Next</small>'+esc(next[1])+'</a>':'')+'</nav>';
}
function buildLesson(l){
  var m=mods.filter(function(x){return x.n===l.mod;})[0],j=m.lessons.indexOf(l);
  var sec=document.createElement('section');sec.className='lesson';
  var qi=quizItems(l),ex=Array.isArray(l.exam)?l.exam:[];
  var prev=l.i>0?[L[l.i-1].id,L[l.i-1].title]:['overview','Course overview'];
  var next=(j===m.lessons.length-1)?['m'+m.n+'-practice','Module '+m.n+' practice and exam bank']:[L[l.i+1].id,L[l.i+1].title];
  sec.innerHTML='<p class="meta">Module '+l.mod+', lesson '+l.mod+'.'+(j+1)+(l.min?', about '+l.min+' min':'')+(l.hy?'<span class="chip s">High-yield</span>':'')+'</p><h1>'+esc(l.title)+'</h1><nav class="toc" data-toc aria-label="On this page"></nav>'+l.html+
   (qi.length?'<h2>Check yourself</h2><p class="score" data-sc></p>'+quizHTML(qi):'')+
   (ex.length?'<h2>Exam-style questions</h2><p>Try each one on paper first, then open the model answer.</p>'+examHTML(ex,l.id):'')+
   '<button type="button" class="donebtn" data-done aria-pressed="false"></button>'+pager(prev,next);
  var sc=sec.querySelector('[data-sc]');
  function upd(){if(!sc)return;var s=scoreOf(qi);sc.textContent=s[1]?('Score: '+s[0]+' of '+s[1]+' answered ('+s[2]+' questions)'):qi.length+' questions. Tap an answer to check it.';}
  wireQuiz(sec,upd);upd();
  /* Numbered subtopics: every h2 becomes x.y.n and every h3 under it x.y.n.m.
     The list sits under the title, and a floating "Contents" button keeps it one tap away. */
  var toc=sec.querySelector('[data-toc]'),num=l.mod+'.'+(j+1),hs=[].filter.call(sec.querySelectorAll('h2,h3'),function(h){return !h.closest('.quiz,.ex,.wex,.box,.tool,.steps,details,.pager');});
  var n2=0,n3=0,items=[];
  hs.forEach(function(h,i){
    var txt=h.textContent.replace(/^\s*\d+(\.\d+)*[.)]?\s+/,'').trim();h.id=h.id||(l.id+'-s'+i);
    if(h.tagName==='H2'){n2++;n3=0;var code=num+'.'+n2;}else{if(!n2)return;n3++;var code=num+'.'+n2+'.'+n3;}
    if(!h.querySelector('.hn')){h.innerHTML='<span class="hn">'+code+'</span> '+esc(txt);}
    items.push({id:h.id,code:code,txt:txt,sub:h.tagName==='H3'});
  });
  if(items.length>=2){
    toc.className='toc2';
    toc.innerHTML='<details open><summary><span>In this lesson</span><small>'+items.filter(function(x){return !x.sub;}).length+' subtopics</small></summary><ol>'+items.map(function(x){return '<li class="'+(x.sub?'sub':'')+'"><a href="#'+l.id+'" data-jump="'+x.id+'"><b>'+x.code+'</b>'+esc(x.txt)+'</a></li>';}).join('')+'</ol></details>';
    var fab=document.createElement('div');fab.className='tocfab';
    fab.innerHTML='<button type="button" aria-expanded="false"><span class="ic" aria-hidden="true">☰</span><span class="cur">'+esc(items[0].txt)+'</span></button><div class="tocpop" hidden><p>'+num+' '+esc(l.title)+'</p><ol>'+items.map(function(x){return '<li class="'+(x.sub?'sub':'')+'"><a href="#'+l.id+'" data-jump="'+x.id+'"><b>'+x.code+'</b>'+esc(x.txt)+'</a></li>';}).join('')+'</ol></div>';
    sec.appendChild(fab);
    var btn=fab.querySelector('button'),pop=fab.querySelector('.tocpop');
    btn.addEventListener('click',function(e){e.stopPropagation();pop.hidden=!pop.hidden;btn.setAttribute('aria-expanded',String(!pop.hidden));});
    document.addEventListener('click',function(e){if(!fab.contains(e.target)){pop.hidden=true;btn.setAttribute('aria-expanded','false');}});
    sec.addEventListener('click',function(e){var a=e.target.closest('[data-jump]');if(!a)return;e.preventDefault();var t=document.getElementById(a.getAttribute('data-jump'));if(t){var y=t.getBoundingClientRect().top+scrollY-70;scrollTo({top:y,behavior:'smooth'});}pop.hidden=true;});
    /* scrollspy */
    var heads=items.map(function(x){return document.getElementById(x.id)||sec.querySelector('#'+CSS.escape(x.id));});
    function spy(){if(!sec.isConnected){removeEventListener('scroll',spy);return;}
      var tocBottom=toc.getBoundingClientRect().bottom;fab.classList.toggle('show',tocBottom<0);
      var cur=0;heads.forEach(function(h,k){if(h&&h.getBoundingClientRect().top<120)cur=k;});
      fab.querySelector('.cur').textContent=items[cur].code+'  '+items[cur].txt;
      sec.querySelectorAll('[data-jump]').forEach(function(a){a.classList.toggle('here',a.getAttribute('data-jump')===items[cur].id);});}
    addEventListener('scroll',spy,{passive:true});setTimeout(spy,50);
  }
  else toc.remove();
  var db=sec.querySelector('[data-done]');
  function dset(){var d=!!st.done[l.id];db.setAttribute('aria-pressed',String(d));db.textContent=d?'✓ Lesson done (tap to undo)':'Mark lesson as done';}
  db.addEventListener('click',function(){if(st.done[l.id])delete st.done[l.id];else{st.done[l.id]=1;if(window.sem2Log)sem2Log.add(3);burst(db);}save();dset();progress();});dset();
  tagTopics(sec,l);
  return sec;
}
function buildPractice(m){
  var sec=document.createElement('section');sec.className='lesson';
  var qi=[],ex=[];m.lessons.forEach(function(l){qi=qi.concat(quizItems(l));(Array.isArray(l.exam)?l.exam:[]).forEach(function(q,qi2){ex.push({q:q.q,m:q.m,ans:q.ans,from:l.title,key:l.id+':e:'+qi2});});});
  var idx=mods.indexOf(m),nm=mods[idx+1];
  sec.innerHTML='<p class="meta">Module '+m.n+' practice</p><h1>Module '+m.n+' practice and exam bank</h1><p class="lead">Every quiz question and every exam-style question from Module '+m.n+' ('+esc(m.title)+') in one place. Your answers are shared with the lessons.</p>'+
   '<div class="filter" role="group" aria-label="Show"><button type="button" aria-pressed="true" data-f="q">Quick quiz ('+qi.length+')</button><button type="button" aria-pressed="false" data-f="f">Flashcards</button><button type="button" aria-pressed="false" data-f="w">Mistakes (<span data-wc>0</span>)</button><button type="button" aria-pressed="false" data-f="e">Exam bank ('+ex.length+')</button></div>'+
   '<div data-pane="q"><p class="score" data-sc></p><div class="row"><button type="button" class="btn" data-shuffle>Shuffle 10 unanswered</button><button type="button" class="btn" data-reset>Clear my answers for this module</button></div><div data-qwrap>'+quizHTML(qi)+'</div></div>'+
   '<div data-pane="f" hidden><div data-fc></div></div><div data-pane="w" hidden><div data-ww></div></div>'+
   '<div data-pane="e" hidden><p>Write each answer on paper, then compare with the model answer. These mirror the long questions in CAT and FAT papers.</p>'+examHTML(ex)+'</div>'+
   pager([m.lessons[m.lessons.length-1].id,m.lessons[m.lessons.length-1].title],nm?[nm.lessons[0].id,'Module '+nm.n+': '+nm.title]:['overview','Course overview']);
  var sc=sec.querySelector('[data-sc]');
  function upd(){var s=scoreOf(qi);sc.innerHTML=donut(s[0],s[1],s[2])+'<span>Answered <b>'+s[1]+'</b> of '+s[2]+' · right <b>'+s[0]+'</b>'+(s[1]?' ('+Math.round(100*s[0]/s[1])+'%)':'')+'</span>';
    var wc=qi.filter(function(q){return st.quiz[q.key]!==undefined&&st.quiz[q.key]!==q.a;}).length;sec.querySelector('[data-wc]').textContent=wc;}
  wireQuiz(sec,upd);upd();
  function mistakes(){var w=sec.querySelector('[data-ww]'),wr=qi.filter(function(q){return st.quiz[q.key]!==undefined&&st.quiz[q.key]!==q.a;});
    if(!wr.length){w.innerHTML='<div class="empty"><b>No mistakes to review.</b><br>Wrong answers from the quiz land here so you can retry them.</div>';return;}
    w.innerHTML='<p>'+wr.length+' question(s) you got wrong. Your old answer is cleared so you can try again.</p>'+quizHTML(wr);
    wr.forEach(function(q){delete st.quiz[q.key];});save();wireQuiz(w,upd);renderMath(w);upd();}
  function cards(){var w=sec.querySelector('[data-fc]'),deck=qi.slice(),i=0,known=0;
    for(var k=deck.length-1;k>0;k--){var r=Math.floor(Math.random()*(k+1)),t=deck[k];deck[k]=deck[r];deck[r]=t;}
    if(!deck.length){w.innerHTML='<div class="empty">No questions in this module yet.</div>';return;}
    function draw(){if(i>=deck.length){w.innerHTML='<div class="empty"><b>Deck done.</b> You knew '+known+' of '+deck.length+'.<br><button type="button" class="btn p" data-again>Shuffle again</button></div>';w.querySelector('[data-again]').onclick=cards;return;}
      var q=deck[i];w.innerHTML='<div class="fcbar"><i style="width:'+(100*i/deck.length)+'%"></i></div><p class="fcn">Card '+(i+1)+' of '+deck.length+'</p><div class="fc" tabindex="0" role="button" aria-label="Flip card"><div class="fc-f"><small>Question</small><div>'+q.q+'</div><em>Tap to flip</em></div><div class="fc-b"><small>Answer</small><div><b>'+q.o[q.a]+'</b></div><p>'+q.w+'</p></div></div><div class="row fcr"><button type="button" class="btn" data-n="0">Still learning</button><button type="button" class="btn p" data-n="1">I knew it</button></div>';
      renderMath(w);var c=w.querySelector('.fc');c.onclick=function(){c.classList.toggle('on');};c.onkeydown=function(e){if(e.key===' '||e.key==='Enter'){e.preventDefault();c.classList.toggle('on');}};
      w.querySelectorAll('[data-n]').forEach(function(b){b.onclick=function(){if(+b.getAttribute('data-n'))known++;if(window.sem2Log)sem2Log.add(1);i++;draw();};});}
    draw();}
  var built={};
  sec.querySelectorAll('[data-f]').forEach(function(b){b.addEventListener('click',function(){var f=b.getAttribute('data-f');sec.querySelectorAll('[data-f]').forEach(function(x){x.setAttribute('aria-pressed',String(x===b));});sec.querySelectorAll('[data-pane]').forEach(function(p){p.hidden=p.getAttribute('data-pane')!==f;});if(f==='w')mistakes();if(f==='f'&&!built.f){built.f=1;cards();}});});
  sec.querySelector('[data-shuffle]').addEventListener('click',function(){
    var un=qi.filter(function(q){return st.quiz[q.key]===undefined;});if(!un.length)un=qi.slice();
    for(var i=un.length-1;i>0;i--){var r=Math.floor(Math.random()*(i+1)),t=un[i];un[i]=un[r];un[r]=t;}
    var w=sec.querySelector('[data-qwrap]');w.innerHTML=quizHTML(un.slice(0,10));wireQuiz(w,upd);renderMath(w);
  });
  sec.querySelector('[data-reset]').addEventListener('click',function(){qi.forEach(function(q){delete st.quiz[q.key];});save();var w=sec.querySelector('[data-qwrap]');w.innerHTML=quizHTML(qi);wireQuiz(w,upd);renderMath(w);upd();});
  tagTopics(sec,null,m);
  return sec;
}
function buildOverview(){
  var sec=document.createElement('section');sec.className='lesson';
  var tq=0,te=0;L.forEach(function(l){tq+=(l.quiz||[]).length;te+=Array.isArray(l.exam)?l.exam.length:0;});
  var h='<p class="meta">'+esc(C.code)+' course overview</p><h1>'+esc(C.name)+'</h1><p class="lead">'+C.intro+'</p>'+
   '<p>'+L.length+' lessons, '+tq+' quiz questions and '+te+' exam-style questions with model answers. Tick each lesson when you finish it; your progress stays in this browser.</p>';
  if(C.note)h+='<div class="box"><p class="t">Note</p>'+C.note+'</div>';
  h+='<div class="mods">';
  C.modules.forEach(function(m){
    var ls=L.filter(function(l){return l.mod===m.n;});
    h+='<div class="mcard"><p class="meta">Module '+m.n+(m.hours?', '+m.hours+' hours':'')+(m.exam?', usually in '+esc(m.exam):'')+'</p><h3>'+esc(m.title)+'</h3>';
    if(m.href){h+='<p class="syl">'+m.syl+'</p><div class="ln"><a href="'+m.href+'">'+esc(m.hrefText||'Open')+'</a></div></div>';return;}
    if(!ls.length){h+='<p class="syl">'+(m.syl||'')+'</p></div>';return;}
    var k=ls.filter(function(l){return st.done[l.id];}).length;
    h+='<div class="bar" aria-hidden="true"><i style="width:'+(100*k/ls.length)+'%"></i></div><p class="bar-l">'+k+' of '+ls.length+' done</p>';
    if(m.syl)h+='<p class="syl"><b>Syllabus:</b> '+m.syl+'</p>';
    h+='<ol>'+ls.map(function(l){return '<li><a href="#'+l.id+'">'+esc(l.title)+'</a>'+(st.done[l.id]?' ✓':'')+'</li>';}).join('')+'</ol><div class="ln"><a href="#'+ls[0].id+'">Start module '+m.n+'</a><a href="#m'+m.n+'-practice">Practice and exam bank</a></div></div>';
  });
  h+='</div>';
  sec.innerHTML=h;return sec;
}
function show(id){
  if(id!=='overview'&&!byId[id]&&!/^m\d+-practice$/.test(id))id='overview';
  if(cur)cur.hidden=true;
  var sec=cache[id];
  if(!sec||id==='overview'){
    if(sec)sec.remove();
    if(id==='overview')sec=buildOverview();
    else if(byId[id])sec=buildLesson(byId[id]);
    else{var n=+id.slice(1,id.indexOf('-'));var m=mods.filter(function(x){return x.n===n;})[0];if(!m)return show('overview');sec=buildPractice(m);}
    cache[id]=sec;main.appendChild(sec);renderMath(sec);
    autoWire(sec);
    if(byId[id]&&typeof byId[id].init==='function'){try{byId[id].init(sec);}catch(e){console.error(e);}}
  }
  sec.hidden=false;cur=sec;
  if(byId[id]){st.last=id;save();try{localStorage.setItem('sem2-last',JSON.stringify({s:C.subject,id:id,t:byId[id].title,at:Date.now()}));}catch(e){}}
  dock(id);
  app.querySelectorAll('[data-l]').forEach(function(a){if(a.getAttribute('data-l')===id)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
  var t=byId[id]?byId[id].title:(id==='overview'?'Overview':'Module practice');
  app.querySelector('[data-cur]').textContent=t; /* shown beside "Lessons" on phones */
  document.title=(id==='overview'?'':t+' | ')+C.short+' | Sem 2 study hub';
}
function route(){var id=(location.hash||'#overview').slice(1);show(id);window.scrollTo(0,0);}
window.addEventListener('hashchange',route);
function donut(r,t,n){var R=22,c=2*Math.PI*R,a=n?t/n:0,g=n?r/n:0;
  return '<svg class="donut" viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="'+R+'" class="d0"/><circle cx="28" cy="28" r="'+R+'" class="d1" stroke-dasharray="'+(a*c)+' '+c+'"/><circle cx="28" cy="28" r="'+R+'" class="d2" stroke-dasharray="'+(g*c)+' '+c+'"/><text x="28" y="32" text-anchor="middle">'+(t?Math.round(100*r/t):0)+'%</text></svg>';}
function burst(el){if(window.matchMedia('(prefers-reduced-motion:reduce)').matches)return;var r=el.getBoundingClientRect();
  for(var i=0;i<18;i++){var d=document.createElement('i');d.className='spark';d.style.left=(r.left+r.width/2)+'px';d.style.top=(r.top+window.scrollY)+'px';
    d.style.setProperty('--dx',(Math.random()*240-120)+'px');d.style.setProperty('--dy',(-Math.random()*160-40)+'px');d.style.background=['var(--acc)','#f59e0b','#22c55e','#ec4899'][i%4];document.body.appendChild(d);setTimeout(function(x){x.remove();}.bind(null,d),900);}}
/* phone dock: previous, lessons, next; plus reading progress */
var dk=document.createElement('nav');dk.className='dock';dk.setAttribute('aria-label','Lesson controls');
dk.innerHTML='<a data-dp aria-label="Previous">‹</a><button type="button" data-dm>☰ <span>Lessons</span></button><button type="button" data-ds aria-label="Search">⌕</button><a data-dn aria-label="Next">›</a>';
document.body.appendChild(dk);
var rp=document.createElement('div');rp.className='readbar';rp.innerHTML='<i></i>';document.body.appendChild(rp);
dk.querySelector('[data-dm]').onclick=function(){menu.click();if(!navwrap.hidden)menu.scrollIntoView({behavior:'smooth'});};
dk.querySelector('[data-ds]').onclick=function(){sem2Search('../');};
function order(){var o=['overview'];mods.forEach(function(m){m.lessons.forEach(function(l){o.push(l.id);});o.push('m'+m.n+'-practice');});return o;}
function dock(id){var o=order(),i=o.indexOf(id),p=o[i-1],n=o[i+1];
  var a=dk.querySelector('[data-dp]'),b=dk.querySelector('[data-dn]');
  if(p){a.href='#'+p;a.classList.remove('off');}else{a.removeAttribute('href');a.classList.add('off');}
  if(n){b.href='#'+n;b.classList.remove('off');}else{b.removeAttribute('href');b.classList.add('off');}}
window.addEventListener('scroll',function(){var h=document.documentElement,m=h.scrollHeight-h.clientHeight;rp.firstChild.style.width=(m>0?100*h.scrollTop/m:0)+'%';},{passive:true});
document.addEventListener('keydown',function(e){if(/input|textarea|select/i.test((document.activeElement||{}).tagName)||e.metaKey||e.ctrlKey||e.altKey)return;
  if(e.key==='ArrowRight'){var n=dk.querySelector('[data-dn]');if(n.href)location.hash=n.getAttribute('href');}
  if(e.key==='ArrowLeft'){var p=dk.querySelector('[data-dp]');if(p.href)location.hash=p.getAttribute('href');}});
progress();
function start(){route();}
if(window.renderMathInElement)start();else{var tries=0;(function w(){if(window.renderMathInElement||tries++>40)start();else setTimeout(w,100);})();}
})();
