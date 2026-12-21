/* Adds the Sem 2 study hub top bar to the older course pages (DLD Module 1, DSA Module 1, PSE), which keep their own look. */
(function(){
  var cur=document.currentScript&&document.currentScript.getAttribute('data-subject');
  var extra=document.currentScript&&document.currentScript.getAttribute('data-extra');
  var css='.s2bar{display:flex;flex-wrap:wrap;align-items:center;gap:4px 10px;max-width:1180px;margin:0 auto;padding:calc(8px + env(safe-area-inset-top,0px)) 12px 8px;border-bottom:1px solid rgba(127,127,127,.35);font:14px/1.3 system-ui,-apple-system,"Segoe UI",sans-serif;color:inherit;background:transparent;position:relative;z-index:5}'+
  '.s2bar a{color:inherit;text-decoration:none;padding:6px 8px;border-radius:6px;min-height:36px;display:inline-flex;align-items:center}'+
  '.s2bar a:hover{background:rgba(127,127,127,.15)}.s2bar .h{font-weight:600}.s2bar a[aria-current=page]{outline:1px solid currentColor}'+
  '.s2bar .x{margin-left:auto;font-weight:600;outline:1px solid currentColor}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  var h='<a class="h" href="../index.html">Sem 2 study hub</a>';
  (window.SEM2||[]).forEach(function(s){h+='<a href="../'+s.href+'"'+(s.id===cur?' aria-current="page"':'')+' title="'+s.code+' '+s.name+'">'+s.short.replace('&','&amp;')+'</a>';});
  if(extra){var p=extra.split('|');h+='<a class="x" href="'+p[0]+'">'+p[1]+'</a>';}
  var bar=document.createElement('nav');bar.className='s2bar';bar.setAttribute('aria-label','Semester 2 subjects');bar.innerHTML=h;
  function put(){document.body.insertBefore(bar,document.body.firstChild);}
  if(document.body)put();else document.addEventListener('DOMContentLoaded',put);
})();
