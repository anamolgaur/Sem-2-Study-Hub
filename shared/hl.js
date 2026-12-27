/* Small syntax highlighter for C, C++, Python and pseudocode blocks.
   sem2HL(text, lang) returns HTML with <span class="tk-*"> tokens.
   Lesson pages call sem2HLAll(root) to colour every plain <pre> block. */
(function(){
var KW={
 c:'auto break case char const continue default do double else enum extern float for goto if inline int long register return short signed sizeof static struct switch typedef union unsigned void volatile while bool true false NULL',
 cpp:'auto break case char const continue default do double else enum extern float for goto if inline int long register return short signed sizeof static struct switch typedef union unsigned void volatile while bool true false NULL nullptr class public private protected virtual override friend new delete this template typename namespace using operator try catch throw explicit mutable const_cast static_cast dynamic_cast reinterpret_cast string vector map set pair cout cin endl std',
 py:'and as assert break class continue def del elif else except False finally for from global if import in is lambda None nonlocal not or pass raise return True try while with yield print range len int str float list dict set self'
};
var SETS={};Object.keys(KW).forEach(function(k){SETS[k]={};KW[k].split(' ').forEach(function(w){SETS[k][w]=1;});});
var TYPES={int:1,char:1,float:1,double:1,void:1,long:1,short:1,bool:1,unsigned:1,signed:1,string:1,vector:1,map:1,set:1,pair:1,struct:1,class:1,size_t:1,FILE:1};
function esc(t){return t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
function guess(t){if(/^\s*(def |import |from |print\()/m.test(t)&&!/[;{}]\s*$/m.test(t))return 'py';if(/cout|cin|class |template|namespace|::/.test(t))return 'cpp';return 'c';}
window.sem2HL=function(src,lang){
  lang=lang||guess(src);var kw=SETS[lang]||SETS.c,out='',i=0,n=src.length,py=lang==='py';
  var re=py?/(#[^\n]*)|("""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|(\b\d+(?:\.\d+)?\b)|([A-Za-z_]\w*)|(\s+)|([\s\S])/g
           :/(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|(^[ \t]*#[^\n]*)|(\b0x[\da-fA-F]+\b|\b\d+(?:\.\d+)?[fFlLuU]*\b)|([A-Za-z_]\w*)|(\s+)|([\s\S])/gm;
  var m;while((m=re.exec(src))){
    if(py){
      if(m[1])out+='<span class="tk-c">'+esc(m[1])+'</span>';
      else if(m[2])out+='<span class="tk-s">'+esc(m[2])+'</span>';
      else if(m[3])out+='<span class="tk-n">'+m[3]+'</span>';
      else if(m[4]){var w=m[4],nx=src.slice(re.lastIndex).match(/^\s*\(/);out+=kw[w]?'<span class="tk-k">'+w+'</span>':nx?'<span class="tk-f">'+w+'</span>':w;}
      else out+=esc(m[5]||m[6]);
    }else{
      if(m[1])out+='<span class="tk-c">'+esc(m[1])+'</span>';
      else if(m[2])out+='<span class="tk-s">'+esc(m[2])+'</span>';
      else if(m[3])out+='<span class="tk-p">'+esc(m[3])+'</span>';
      else if(m[4])out+='<span class="tk-n">'+m[4]+'</span>';
      else if(m[5]){var w2=m[5],nx2=src.slice(re.lastIndex).match(/^\s*\(/);
        out+=TYPES[w2]?'<span class="tk-t">'+w2+'</span>':kw[w2]?'<span class="tk-k">'+w2+'</span>':nx2?'<span class="tk-f">'+w2+'</span>':w2;}
      else out+=esc(m[6]||m[7]);
    }
  }
  return out;
};
/* Colour plain code blocks: only <pre> (or <pre><code>) holding text alone, so hand-styled blocks are left as they are. */
window.sem2HLAll=function(root){
  (root||document).querySelectorAll('pre:not([data-hl])').forEach(function(p){
    var t=p.firstElementChild&&p.firstElementChild.tagName==='CODE'&&p.children.length===1?p.firstElementChild:p;
    p.setAttribute('data-hl','1');
    if(t.children.length)return;
    var txt=t.textContent;if(!/[;{}()=]|def |print/.test(txt))return;
    if(/^\s*(Step \d|IF |SET |Input|Output)/m.test(txt)&&!/;/.test(txt))return;
    t.innerHTML=sem2HL(txt);p.classList.add('hl');
  });
};
if(typeof document!=='undefined'){
  var run=function(){sem2HLAll(document);};
  var mo=new MutationObserver(function(){clearTimeout(mo.t);mo.t=setTimeout(run,60);});
  document.addEventListener('DOMContentLoaded',function(){run();mo.observe(document.body,{childList:true,subtree:true});});
}
})();
