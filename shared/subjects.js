/* The six semester-2 subjects, used by the hub, the top bar and every course page. */
window.SEM2 = [
  {id:'soop', code:'BACSE104', name:'Structured and Object-Oriented Programming', short:'SOOP', href:'soop/index.html', icon:'{ }', color:'var(--t5)'},
  {id:'dsa',  code:'BAITE102', name:'Data Structures and Algorithms', short:'DSA', href:'dsa/index.html', icon:'⌬', color:'var(--t6)'},
  {id:'pns',  code:'BAMAT207', name:'Probability and Statistics', short:'P&S', href:'pns/index.html', icon:'σ', color:'var(--t1)'},
  {id:'dld',  code:'BAITE101', name:'Digital Logic Design and Computer Organization', short:'DLD', href:'dld/index.html', icon:'⊕', color:'var(--t4)'},
  {id:'pse',  code:'BAITE103', name:'Principles of Software Engineering', short:'PSE', href:'pse/index.html', icon:'◇', color:'var(--t2)'},
  {id:'chem', code:'BACHY105', name:'Applied Chemistry', short:'Chem', href:'chem/index.html', icon:'⚗', color:'var(--t3)'}
];
/* Subject colours are Vault's tag colours (--t1 to --t6, set per theme in
   engine.css), so every subject dot, bar and chip follows the chosen theme. */

/* Theme, shared by every page. The four themes are Vault's: maroon, amoled,
   white and cream. The choice is saved in localStorage as "sem2-theme".
   Older saves said "dark" or "light"; those become amoled and white. With no
   saved choice the system setting picks maroon (dark) or white (light).
   This runs in <head>, before the page draws, so the theme never flashes. */
window.SEM2_THEMES = [['maroon','Maroon'],['amoled','AMOLED'],['white','White'],['cream','Cream']];
window.sem2Theme = function(set){
  var el=document.documentElement;
  if(set){el.setAttribute('data-theme',set);try{localStorage.setItem('sem2-theme',set)}catch(e){}return set;}
  var t=null;try{t=localStorage.getItem('sem2-theme');}catch(e){}
  if(t==='dark')t='amoled'; else if(t==='light')t='white';
  if(!SEM2_THEMES.some(function(x){return x[0]===t;}))t=(window.matchMedia&&window.matchMedia('(prefers-color-scheme: light)').matches)?'white':'maroon';
  el.setAttribute('data-theme',t);return t;
};
sem2Theme();

/* Activity log shared by every page: {"2026-12-18": 3, ...}. Used for the streak and heatmap. */
window.sem2Log = {
  key:'sem2-log',
  today:function(){var d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');},
  get:function(){try{return JSON.parse(localStorage.getItem(this.key))||{};}catch(e){return {};}},
  add:function(n){var g=this.get(),t=this.today();g[t]=(g[t]||0)+(n||1);try{localStorage.setItem(this.key,JSON.stringify(g));}catch(e){}},
  streak:function(){var g=this.get(),d=new Date(),s=0;
    function k(x){return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0');}
    if(!g[k(d)])d.setDate(d.getDate()-1);
    while(g[k(d)]){s++;d.setDate(d.getDate()-1);}return s;}
};

/* Search across every lesson of every subject. Loads lesson-index.js on first use. */
window.sem2Search = function(root){
  root = root==null ? '../' : root;
  var ov=document.querySelector('.s2search');
  if(!ov){
    ov=document.createElement('div');ov.className='s2search';ov.setAttribute('role','dialog');ov.setAttribute('aria-label','Search lessons');
    ov.innerHTML='<div class="s2s-box"><div class="s2s-in"><span aria-hidden="true">⌕</span><input type="search" placeholder="Search all lessons… (e.g. AVL, Bayes, flip-flop)" aria-label="Search all lessons"><button type="button" class="s2s-x" aria-label="Close">Esc</button></div><ul class="s2s-res" role="listbox"></ul><p class="s2s-hint">Up and down arrows to move, Enter to open</p></div>';
    document.body.appendChild(ov);
    var inp=ov.querySelector('input'),res=ov.querySelector('.s2s-res'),sel=0,items=[];
    function close(){ov.classList.remove('on');}
    ov.addEventListener('click',function(e){if(e.target===ov||e.target.closest('.s2s-x'))close();});
    function draw(){
      var q=inp.value.trim().toLowerCase(),words=q.split(/\s+/).filter(Boolean);items=[];
      if(!window.SEM2_INDEX){res.innerHTML='<li class="s2s-empty">Loading…</li>';return;}
      SEM2.forEach(function(s){var idx=SEM2_INDEX[s.id]||{};Object.keys(idx).forEach(function(m){idx[m].forEach(function(l,j){
        var hay=(l[1]+' '+s.short+' '+s.name+' module '+m).toLowerCase();
        if(!words.length||words.every(function(w){return hay.indexOf(w)>=0;}))items.push({s:s,m:m,n:j+1,id:l[0],t:l[1]});});});});
      items=items.slice(0,words.length?40:12);sel=0;
      res.innerHTML=items.length?items.map(function(it,i){return '<li role="option"'+(i===0?' aria-selected="true"':'')+'><a href="'+root+it.s.href+'#'+it.id+'" style="--c:'+it.s.color+'"><span class="s2s-tag">'+it.s.short.replace('&','&amp;')+' '+it.m+'.'+it.n+'</span>'+it.t.replace(/</g,'&lt;')+'</a></li>';}).join(''):'<li class="s2s-empty">No lesson matches. Try a shorter word.</li>';
    }
    inp.addEventListener('input',draw);
    inp.addEventListener('keydown',function(e){
      var lis=res.querySelectorAll('li[role=option]');
      if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(!lis.length)return;lis[sel].removeAttribute('aria-selected');sel=(sel+(e.key==='ArrowDown'?1:-1)+lis.length)%lis.length;lis[sel].setAttribute('aria-selected','true');lis[sel].scrollIntoView({block:'nearest'});}
      else if(e.key==='Enter'&&lis[sel]){lis[sel].querySelector('a').click();close();}
      else if(e.key==='Escape')close();
    });
    res.addEventListener('click',function(e){if(e.target.closest('a'))setTimeout(close,0);});
    ov._draw=draw;
  }
  ov.classList.add('on');var i=ov.querySelector('input');i.value='';setTimeout(function(){i.focus();},30);
  if(!window.SEM2_INDEX){var sc=document.createElement('script');sc.src=root+'shared/lesson-index.js';sc.onload=ov._draw;document.head.appendChild(sc);}
  ov._draw();
};
document.addEventListener('keydown',function(e){
  if((e.key==='k'&&(e.metaKey||e.ctrlKey))||(e.key==='/'&&!/input|textarea|select/i.test((document.activeElement||{}).tagName))){
    e.preventDefault();var b=document.querySelector('[data-search-btn]');sem2Search(b?b.getAttribute('data-root'):'../');}
});

/* Top bar used on every page: home, subject pills, search and the theme button. */
window.sem2Bar = function(current, root){
  root = root==null ? '../' : root;
  var h = '<a class="home" href="'+root+'index.html"><span class="logo" aria-hidden="true">S2</span><span class="ht">Study hub</span></a><nav class="subs" aria-label="Subjects">';
  SEM2.forEach(function(s){h += '<a href="'+root+s.href+'"'+(s.id===current?' aria-current="page"':'')+' title="'+s.code+' '+s.name+'" style="--c:'+s.color+'"><i aria-hidden="true"></i>'+s.short.replace('&','&amp;')+'</a>';});
  h += '</nav><a class="ib" href="'+root+'practice.html"'+(current==='practice'?' aria-current="page"':'')+' title="Practice centre: mock tests, papers, flashcards"><span aria-hidden="true">✎</span><span class="kb">Practice</span></a><button type="button" class="ib" data-search-btn data-root="'+root+'" aria-label="Search all lessons" title="Search (Ctrl+K)"><span aria-hidden="true">⌕</span><span class="kb">Search</span></button>'+
       '<button type="button" class="ib" data-theme-btn title="Change theme"><span aria-hidden="true">◐</span><span class="kb" data-theme-name></span></button>';
  var bar = document.createElement('header'); bar.className='hubbar'; bar.innerHTML='<div class="hb-in">'+h+'</div>';
  bar.querySelector('[data-search-btn]').addEventListener('click',function(){sem2Search(root);});
  /* The theme button steps through Vault's four themes and shows the current one. */
  var tb=bar.querySelector('[data-theme-btn]');
  function label(){var cur=document.documentElement.getAttribute('data-theme'),n=(SEM2_THEMES.filter(function(x){return x[0]===cur;})[0]||SEM2_THEMES[0])[1];
    tb.querySelector('[data-theme-name]').textContent=n;tb.setAttribute('aria-label','Theme: '+n+'. Change theme');}
  tb.addEventListener('click',function(){
    var cur=document.documentElement.getAttribute('data-theme'),i=SEM2_THEMES.map(function(x){return x[0];}).indexOf(cur);
    sem2Theme(SEM2_THEMES[(i+1)%SEM2_THEMES.length][0]);label();
  });
  label();
  var a=bar.querySelector('.subs [aria-current]');if(a)setTimeout(function(){try{a.scrollIntoView({inline:'center',block:'nearest'});}catch(e){}},50);
  return bar;
};
