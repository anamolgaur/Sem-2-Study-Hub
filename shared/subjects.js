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
  function ok(t){return SEM2_THEMES.some(function(x){return x[0]===t;});}
  if(set){el.setAttribute('data-theme',set);
    try{localStorage.setItem('sem2-theme',set);}catch(e){}
    try{document.cookie='sem2-theme='+set+';path=/;max-age=31536000;SameSite=Lax';}catch(e){}
    try{document.querySelectorAll('[data-theme-name]').forEach(function(n){n.textContent=(SEM2_THEMES.filter(function(x){return x[0]===set;})[0]||[])[1]||'';});}catch(e){}
    return set;}
  var t=null;try{t=localStorage.getItem('sem2-theme');}catch(e){}
  if(!t){var m=(document.cookie||'').match(/(?:^|; )sem2-theme=(\w+)/);if(m)t=m[1];}
  if(t==='dark')t='amoled'; else if(t==='light')t='white';
  if(!ok(t))t=(window.matchMedia&&window.matchMedia('(prefers-color-scheme: light)').matches)?'white':'maroon';
  el.setAttribute('data-theme',t);return t;
};
sem2Theme();
/* Keep every open tab on the same theme. */
window.addEventListener('storage',function(e){if(e.key==='sem2-theme'&&e.newValue)sem2Theme(e.newValue);});
window.addEventListener('pageshow',function(){sem2Theme();});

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
  var h = '<a class="home" href="'+root+'index.html"><img class="logo" src="'+root+'shared/icon.svg" alt="" width="28" height="28"><span class="ht">Study hub</span></a><nav class="subs" aria-label="Subjects">';
  SEM2.forEach(function(s){h += '<a href="'+root+s.href+'"'+(s.id===current?' aria-current="page"':'')+' title="'+s.code+' '+s.name+'" style="--c:'+s.color+'"><i aria-hidden="true"></i>'+s.short.replace('&','&amp;')+'</a>';});
  h += '</nav><a class="ib" href="'+root+'practice.html"'+(current==='practice'?' aria-current="page"':'')+' title="Practice centre: mock tests, papers, flashcards"><span aria-hidden="true">✎</span><span class="kb">Practice</span></a><a class="ib" href="'+root+'code.html"'+(current==='code'?' aria-current="page"':'')+' title="Code lab: write and run C, C++ and Python"><span aria-hidden="true">&lt;/&gt;</span><span class="kb">Code</span></a>'+(function(){try{return localStorage.getItem('sem2-cal')?'<a class="ib" href="'+root+'plan.html"'+(current==='plan'?' aria-current="page"':'')+' title="Your plan: timetable, study sessions and workouts (only on this device)"><span aria-hidden="true">▦</span><span class="kb">Plan</span></a>':'';}catch(e){return '';}})()+'<button type="button" class="ib" data-search-btn data-root="'+root+'" aria-label="Search all lessons" title="Search (Ctrl+K)"><span aria-hidden="true">⌕</span><span class="kb">Search</span></button>'+
       '<button type="button" class="ib" data-theme-btn title="Change theme"><span aria-hidden="true">◐</span><span class="kb" data-theme-name></span></button>';
  var bar = document.createElement('header'); bar.className='hubbar'; bar.innerHTML='<div class="hb-in">'+h+'</div>';
  bar.querySelector('[data-search-btn]').addEventListener('click',function(){sem2Search(root);});
  /* The theme button steps through Vault's four themes and shows the current one. */
  var tb=bar.querySelector('[data-theme-btn]');
  function label(){var cur=document.documentElement.getAttribute('data-theme'),n=(SEM2_THEMES.filter(function(x){return x[0]===cur;})[0]||SEM2_THEMES[0])[1];
    tb.querySelector('[data-theme-name]').textContent=n;tb.setAttribute('aria-label','Theme: '+n+'. Change theme');}
  tb.setAttribute('aria-haspopup','true');
  tb.addEventListener('click',function(ev){
    ev.stopPropagation();var open=document.querySelector('.thm-menu');if(open){open.remove();return;}
    var cur=document.documentElement.getAttribute('data-theme'),m=document.createElement('div');m.className='thm-menu';m.setAttribute('role','menu');
    m.innerHTML=SEM2_THEMES.map(function(x){return '<button role="menuitemradio" aria-checked="'+(x[0]===cur)+'" data-t="'+x[0]+'"><i class="sw sw-'+x[0]+'"></i>'+x[1]+'</button>';}).join('');
    var r=tb.getBoundingClientRect();m.style.top=(r.bottom+6)+'px';m.style.right=Math.max(8,innerWidth-r.right)+'px';
    document.body.appendChild(m);
    m.addEventListener('click',function(e){var b=e.target.closest('[data-t]');if(!b)return;sem2Theme(b.getAttribute('data-t'));label();m.remove();});
    setTimeout(function(){document.addEventListener('click',function c(){m.remove();document.removeEventListener('click',c);});},0);
  });
  label();
  var a=bar.querySelector('.subs [aria-current]');if(a)setTimeout(function(){try{a.scrollIntoView({inline:'center',block:'nearest'});}catch(e){}},50);
  return bar;
};

/* Name, kept only in this browser (no accounts). */
window.sem2Name=function(){try{return localStorage.getItem('sem2-name')||'';}catch(e){return '';}};
window.sem2AskName=function(done){
  var d=document.createElement('div');d.className='namebox';
  d.innerHTML='<form role="dialog" aria-modal="true" aria-labelledby="nm-t"><div class="nm-ic" aria-hidden="true"></div><h2 id="nm-t">Welcome to your study hub</h2><p>What should we call you? Your name stays on this device only.</p><input name="n" maxlength="30" autocomplete="given-name" placeholder="Your first name" required value="'+(sem2Name().replace(/"/g,'&quot;'))+'"><button type="submit">Let\'s go</button></form>';
  document.body.appendChild(d);var i=d.querySelector('input');setTimeout(function(){i.focus();},50);
  d.querySelector('form').onsubmit=function(e){e.preventDefault();var v=i.value.trim().slice(0,30);if(!v)return;try{localStorage.setItem('sem2-name',v);}catch(x){}d.remove();if(done)done(v);};
};

/* Break long chains of equations onto separate lines before KaTeX runs:
   "$w = -nRT\ln 2 = -1729$" becomes an aligned block with one "= ..." per line.
   Two equations joined by a comma ("$V_1 = a, V_2 = b$") become two lines too. */
window.sem2MathPrep=function(root){
  if(!root||!document.createTreeWalker)return;
  var SKIP='td,th,button,.opt,h1,h2,h3,h4,code,pre,.toc,.chip,.ac,.katex,label,select,option,summary,.qt,.fr';
  function relPos(s){var d=0,out=[];for(var i=0;i<s.length;i++){var c=s[i];
      if(c==='\\'){var m=s.slice(i).match(/^\\(left|right)?[a-zA-Z]+/);if(m){if(d===0&&/^\\(approx|Rightarrow|implies)$/.test(m[0]))out.push([i,m[0]]);i+=m[0].length-1;}else i++;continue;}
      if(c==='{'||c==='('||c==='[')d++;else if(c==='}'||c===')'||c===']')d=Math.max(0,d-1);
      else if(c==='='&&d===0&&!/[<>!:=]/.test(s[i-1]||'')&&s[i+1]!=='=')out.push([i,'=']);}
    return out;}
  function topCommas(s){var d=0,out=[];for(var i=0;i<s.length;i++){var c=s[i];if(c==='\\'){i++;continue;}
      if('{(['.indexOf(c)>=0)d++;else if('})]'.indexOf(c)>=0)d=Math.max(0,d-1);else if((c===','||c===';')&&d===0)out.push(i);}return out;}
  function convert(c){
    if(c.length<22||/\\begin|\\\\/.test(c))return null;
    var cuts=topCommas(c),parts=[],last=0;cuts.forEach(function(p){parts.push(c.slice(last,p));last=p+1;});parts.push(c.slice(last));
    var merged=[];parts.forEach(function(p){if(merged.length&&!relPos(p).length)merged[merged.length-1]+=','+p;else merged.push(p);});
    var withRel=merged.filter(function(p){return relPos(p).length;});
    var many=merged.some(function(p){return relPos(p).length>=2;});
    if(!(many||withRel.length>=2))return null;
    var rows=[];merged.forEach(function(p){var r=relPos(p);if(!r.length){if(rows.length)rows[rows.length-1]+=','+p;else rows.push(p.trim());return;}
      var prev=0,lhs=p.slice(0,r[0][0]).trim();
      r.forEach(function(x,k){var end=k+1<r.length?r[k+1][0]:p.length,rhs=p.slice(x[0]+x[1].length,end).trim();
        rows.push((k===0?lhs+' ':'')+'&'+x[1]+' '+rhs);});});
    return '$$\\begin{aligned}'+rows.join(' \\\\ ')+'\\end{aligned}$$';
  }
  var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:function(n){
      if(n.nodeValue.indexOf('$')<0)return NodeFilter.FILTER_REJECT;
      var p=n.parentElement;if(!p||p.closest(SKIP))return NodeFilter.FILTER_REJECT;return NodeFilter.FILTER_ACCEPT;}}),nodes=[];
  while(w.nextNode())nodes.push(w.currentNode);
  var UNIT='(?:(?:k|m|μ|n|M|c)?(?:J|mol|K|bar|atm|Pa|V|A|s|min|h|L|g|m|W|eV|Hz|Å|°C|%|C)(?:⁻?[¹²³])?(?:[ ·/]|(?=[.,;\\s]|$))){1,5}';
  var RE=new RegExp('\\$\\$[\\s\\S]+?\\$\\$|\\$([^$\\n]+?)\\$([ \\u00a0]*'+'(?:'+UNIT+')?[.,;]?)','g');
  nodes.forEach(function(n){var v=n.nodeValue,nv=v.replace(RE,function(all,inner,trail){if(inner===undefined)return all;var r=convert(inner);if(!r)return all;
      var t=(trail||'').trim();if(t)r=r.replace('\\end{aligned}','\\ \\text{'+t.replace(/[{}\\]/g,'')+'}\\end{aligned}');else r+=trail||'';return r;});
    if(nv!==v)n.nodeValue=nv;});
};
