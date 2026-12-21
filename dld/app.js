/* BAITE101 Module 1 course: routing, progress, quizzes and the interactive tools. */
(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)};
var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
function el(tag,attrs,html){var e=document.createElement(tag);if(attrs)for(var k in attrs)e.setAttribute(k,attrs[k]);if(html!=null)e.innerHTML=html;return e}
function typeset(root){
  if(window.renderMathInElement){
    try{window.renderMathInElement(root||document.body,{delimiters:[{left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false}],throwOnError:false})}catch(e){}
  }
}
/* ---------- storage ---------- */
var KEY='baite101-m1-course',state={done:{},quiz:{}};
try{var s=JSON.parse(localStorage.getItem(KEY));if(s&&s.done)state=s}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}}
/* ---------- lessons and routing ---------- */
var LESSONS=[['start','Start here'],['num','Number systems'],['bool','Gates and Boolean algebra'],['kmap','K-maps and NAND/NOR'],['add','Adders and subtractors'],['mux','Multiplexers'],['dec','Decoders and encoders'],['ten','Ten-mark practice'],['sheet','Formula sheet']];
var DONE_IDS=['num','bool','kmap','add','mux','dec','ten'];
var nav=$('#nav');
LESSONS.forEach(function(l,i){
  var li=el('li');var a=el('a',{href:'#'+l[0],'data-id':l[0]},'<span class="n">'+(i===0?'·':i<8?i:'·')+'</span><span>'+l[1]+'</span><span class="ck" aria-hidden="true"></span>');
  li.appendChild(a);nav.appendChild(li);
});
function refreshProgress(){
  var n=0;DONE_IDS.forEach(function(id){if(state.done[id])n++});
  $('#bar-i').style.width=(100*n/DONE_IDS.length)+'%';
  $('#bar-l').textContent=n+' of '+DONE_IDS.length+' lessons done';
  $$('#nav a').forEach(function(a){var id=a.getAttribute('data-id');$('.ck',a).textContent=state.done[id]?'done':''});
  $$('.donebtn').forEach(function(b){var id=b.getAttribute('data-id');var d=!!state.done[id];b.setAttribute('aria-pressed',d);b.classList.toggle('on',d);b.textContent=d?'Lesson marked done':'Mark this lesson done'});
  var sc=$('#scores');if(sc){var h='';DONE_IDS.forEach(function(id){if(QUIZ[id]){var q=state.quiz[id];h+='<tr><td class="l">'+title(id)+'</td><td>'+(q!=null?q+' / '+QUIZ[id].length:'not tried')+'</td></tr>'}});sc.innerHTML=h}
}
function title(id){for(var i=0;i<LESSONS.length;i++)if(LESSONS[i][0]===id)return LESSONS[i][1];return id}
function show(){
  var id=(location.hash||'#start').slice(1);
  if(!$('#L-'+id))id='start';
  $$('.lesson').forEach(function(s){s.hidden=s.id!=='L-'+id});
  $$('#nav a').forEach(function(a){if(a.getAttribute('data-id')===id)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  document.title=title(id)+' | BAITE101 Module 1';
  typeset($('#L-'+id));
  $('#nav').classList.remove('open');
  window.scrollTo(0,0);
  var i=0;LESSONS.forEach(function(l,k){if(l[0]===id)i=k});
  var p=$('#pager');p.innerHTML='';
  if(i>0)p.appendChild(el('a',{href:'#'+LESSONS[i-1][0],class:'btn'},'Previous: '+LESSONS[i-1][1]));else p.appendChild(el('span'));
  if(i<LESSONS.length-1)p.appendChild(el('a',{href:'#'+LESSONS[i+1][0],class:'btn'},'Next: '+LESSONS[i+1][1]));
  refreshProgress();
}
window.addEventListener('hashchange',show);
$('#menubtn').addEventListener('click',function(){$('#nav').classList.toggle('open')});
$$('.donebtn').forEach(function(b){b.addEventListener('click',function(){var id=b.getAttribute('data-id');state.done[id]=!state.done[id];save();refreshProgress()})});
(function(){var b=$('#themebtn');b.addEventListener('click',function(){var r=document.documentElement;var cur=r.getAttribute('data-theme');var dark=cur?cur==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;r.setAttribute('data-theme',dark?'light':'dark')})})();
$('#resetbtn').addEventListener('click',function(){state={done:{},quiz:{}};save();refreshProgress();$$('.quiz').forEach(function(q){q.__reset&&q.__reset()})});

/* ---------- quizzes ---------- */
var QUIZ={
num:[
 {q:'Convert $1101_2$ to decimal.',o:['11','12','13','15'],a:2,w:'$8+4+0+1=13$.'},
 {q:'$2\\mathrm{F}_{16}$ in decimal is',o:['37','47','57','32'],a:1,w:'$2\\times16+15=47$.'},
 {q:'To convert binary to octal you group the bits in',o:['twos','threes','fours','fives'],a:1,w:'One octal digit is three bits, counting from the binary point.'},
 {q:'The 8-bit two\'s complement of $00000101$ is',o:['11111010','11111011','10000101','00000101'],a:1,w:'Invert to $11111010$, then add $1$ to get $11111011$.'},
 {q:'$0.375_{10}$ in binary is',o:['0.011','0.101','0.110','0.0011'],a:0,w:'$0.375\\times2=0.75\\ (0)$, $0.75\\times2=1.5\\ (1)$, $0.5\\times2=1.0\\ (1)$, so $0.011_2$.'},
 {q:'Which code changes only one bit between consecutive numbers?',o:['BCD','Excess-3','Gray','Octal'],a:2,w:'That is the defining property of Gray code, and the reason K-map labels run $00,01,11,10$.'}],
bool:[
 {q:'By De Morgan, $\\overline{A+B}$ equals',o:['$\\overline{A}+\\overline{B}$','$\\overline{A}\\,\\overline{B}$','$AB$','$A+B$'],a:1,w:'Complementing a sum gives the product of the complements.'},
 {q:'Which gate outputs 1 only when its inputs are different?',o:['AND','NAND','XOR','XNOR'],a:2,w:'XOR is $A\\overline{B}+\\overline{A}B$.'},
 {q:'$A+AB$ simplifies to',o:['$A$','$B$','$AB$','$A+B$'],a:0,w:'Absorption: $A(1+B)=A$.'},
 {q:'A function of 3 variables with minterms $m_1,m_5,m_6,m_7$ has maxterms',o:['$M_0,M_2,M_3,M_4$','$M_1,M_5,M_6,M_7$','$M_2,M_3,M_4,M_5$','$M_0,M_1,M_2,M_3$'],a:0,w:'The maxterm numbers are the rows where $F=0$: $0,2,3,4$.'},
 {q:'How many different Boolean functions of 3 variables exist?',o:['8','16','64','256'],a:3,w:'$2^{2^3}=2^8=256$.'},
 {q:'Which pair are universal gates?',o:['AND, OR','NAND, NOR','XOR, XNOR','NOT, AND'],a:1,w:'Any function can be built from NAND alone, or from NOR alone.'},
 {q:'The operator precedence from highest to lowest is',o:['AND, OR, NOT','OR, AND, NOT','NOT, AND, OR','NOT, OR, AND'],a:2,w:'Parentheses, then NOT, then AND, then OR.'}],
kmap:[
 {q:'A group of 8 cells in a 4-variable K-map eliminates how many variables?',o:['1','2','3','4'],a:2,w:'A group of $2^k$ cells drops $k$ variables; $8=2^3$.'},
 {q:'K-map rows are labelled $00,01,11,10$ because',o:['it is alphabetical','neighbours must differ in one bit','it is binary counting','the grid is symmetrical'],a:1,w:'Gray order makes adjacent cells differ in exactly one variable.'},
 {q:'A don\'t-care cell should be used',o:['always as 1','always as 0','only if it enlarges a group','never'],a:2,w:'Take X as 1 only where it makes a bigger group; otherwise ignore it.'},
 {q:'$F=\\sum m(0,2,8,10)$ on a 4-variable map (variables $ABCD$) simplifies to',o:['$\\overline{B}\\,\\overline{D}$','$\\overline{A}\\,\\overline{C}$','$BD$','$AC$'],a:0,w:'The four corners wrap round, with $B=0$ and $D=0$ constant.'},
 {q:'A sum of products implemented with NAND gates only has how many levels of NAND?',o:['1','2','3','4'],a:1,w:'NAND for each product, then one NAND to combine them.'},
 {q:'To implement $AB+C$ with NAND gates only you need',o:['2 gates','3 gates','4 gates','5 gates'],a:1,w:'$\\overline{AB}$, a NAND inverter for $C$, then a NAND of the two: 3 gates.'},
 {q:'Grouping the zeros of a K-map gives',o:['sum of products of $F$','product of sums of $F$','sum of products of $\\overline{F}$ only','nothing useful'],a:1,w:'Group the zeros to get $\\overline{F}$ as a SOP, then complement to get $F$ as a POS.'}],
add:[
 {q:'The sum output of a half adder is',o:['$AB$','$A\\oplus B$','$A+B$','$\\overline{A}B$'],a:1,w:'$S=A\\oplus B$ and the carry is $AB$.'},
 {q:'A full adder has $A=1,B=1,C_{in}=1$. The outputs are',o:['$S=0,C=1$','$S=1,C=1$','$S=1,C=0$','$S=0,C=0$'],a:1,w:'$1+1+1=11_2$: sum bit $1$, carry $1$.'},
 {q:'A full adder can be built from',o:['two half adders and an OR gate','two half adders and an AND gate','one half adder and two OR gates','three XOR gates only'],a:0,w:'The OR combines the two carries.'},
 {q:'In a 4-bit adder/subtractor, the control $M=1$ does what?',o:['inverts $A$','inverts $B$ and sets $C_0=1$','clears the carry','doubles the sum'],a:1,w:'$A+\\overline{B}+1=A-B$.'},
 {q:'The borrow of a half subtractor ($A-B$) is',o:['$AB$','$\\overline{A}B$','$A\\overline{B}$','$A\\oplus B$'],a:1,w:'A borrow happens when $A=0$ and $B=1$.'},
 {q:'How many full adders make a 6-bit ripple-carry adder?',o:['3','5','6','12'],a:2,w:'One full adder per bit.'}],
mux:[
 {q:'An $8\\times1$ MUX has how many select lines?',o:['2','3','4','8'],a:1,w:'$2^3=8$ data inputs.'},
 {q:'$16\\times1$ MUX from $4\\times1$ MUXes needs',o:['4','5','8','16'],a:1,w:'Four at the first level and one at the second.'},
 {q:'To implement a 4-variable function on an $8\\times1$ MUX, the data inputs can be',o:['only 0 and 1','0, 1, the fourth variable or its complement','any minterm','two variables'],a:1,w:'Each data input covers two minterms that differ only in the last variable.'},
 {q:'A DEMUX with its data input held at 1 behaves like',o:['an encoder','a decoder','a multiplexer','a latch'],a:1,w:'The outputs become the minterms of the select lines.'},
 {q:'A $2\\times1$ MUX has output $Y=$',o:['$\\overline{S}I_0+SI_1$','$SI_0+\\overline{S}I_1$','$I_0+I_1$','$I_0I_1$'],a:0,w:'$S=0$ selects $I_0$ and $S=1$ selects $I_1$.'},
 {q:'On a $4\\times1$ MUX with selects $A,B$, an input equal to 1 for every value of $C,D$ means',o:['$I=0$','$I=C+D$','$I=1$','$I=CD$'],a:2,w:'All four minterms in that block are in $F$, so the input is constant 1.'}],
dec:[
 {q:'A $3\\times8$ decoder has how many outputs active at a time?',o:['1','2','3','8'],a:0,w:'Exactly one output (one minterm) is active.'},
 {q:'How many $3\\times8$ decoders make a $6\\times64$ decoder?',o:['8','9','16','64'],a:1,w:'Eight for the $64$ outputs plus one on the top three inputs.'},
 {q:'A priority encoder is needed because',o:['inputs are slow','more than one input may be 1','outputs are inverted','it uses less power'],a:1,w:'It reports the highest-priority active input.'},
 {q:'An octal-to-binary encoder has $A_0=$',o:['$D_1+D_2+D_3+D_4$','$D_1+D_3+D_5+D_7$','$D_2+D_3+D_6+D_7$','$D_4+D_5+D_6+D_7$'],a:1,w:'$A_0$ is $1$ for the odd-numbered inputs.'},
 {q:'A full subtractor difference output on a decoder is the OR of',o:['$y_1,y_2,y_4,y_7$','$y_1,y_2,y_3,y_7$','$y_3,y_5,y_6,y_7$','$y_0,y_3,y_5,y_6$'],a:0,w:'$D=\\sum m(1,2,4,7)$; the borrow is $\\sum m(1,2,3,7)$.'},
 {q:'With enable $E=0$, a decoder\'s outputs are',o:['all 0','all 1','unchanged','the minterms'],a:0,w:'The enable gates every output.'}],
ten:[
 {q:'In a 10-mark design question, which step comes straight after the specification?',o:['The circuit','The truth table','The final equation','The check'],a:1,w:'Specification, truth table, simplification, equation, circuit, check.'},
 {q:'For the BCD to excess-3 converter, which inputs are don\'t cares?',o:['0 to 9','10 to 15','none','0 and 15'],a:1,w:'BCD never produces $1010$ to $1111$.'},
 {q:'$F=\\overline{C}+BD$ with NAND gates only needs',o:['2 gates','3 gates','4 gates','5 gates'],a:0,w:'$F=\\overline{C\\cdot\\overline{BD}}$: NAND$(B,D)$ then NAND with $C$.'},
 {q:'The Gray-to-binary equation for bit 2 of a 4-bit code is',o:['$b_2=g_2$','$b_2=g_3\\oplus g_2$','$b_2=g_2\\oplus g_1$','$b_2=g_3g_2$'],a:1,w:'Each binary bit is the previous binary bit XOR the Gray bit.'},
 {q:'If the 4-bit adder/subtractor ends with carry-out $0$ when $M=1$, the result is',o:['positive','negative','zero','overflowed'],a:1,w:'No carry means $A<B$; the magnitude is the two\'s complement of the sum.'}]
};
$$('.quiz').forEach(function(box){
  var id=box.getAttribute('data-quiz'),Q=QUIZ[id];if(!Q)return;
  var i=0,score=0,answered=false;
  function render(){
    box.innerHTML='';
    if(i>=Q.length){
      state.quiz[id]=score;save();refreshProgress();
      box.appendChild(el('p',{class:'qn'},'Quiz finished'));
      box.appendChild(el('p',{class:'qq score'},'You scored '+score+' out of '+Q.length+'.'));
      var b=el('button',{class:'btn'},'Try again');b.addEventListener('click',function(){i=0;score=0;render()});box.appendChild(b);return;
    }
    var q=Q[i];answered=false;
    box.appendChild(el('p',{class:'qn'},'Question '+(i+1)+' of '+Q.length));
    box.appendChild(el('p',{class:'qq'},q.q));
    var wrap=el('div',{class:'opts'});
    q.o.forEach(function(t,k){
      var b=el('button',{type:'button'},'<span class="k">'+'ABCD'[k]+'</span><span>'+t+'</span>');
      b.addEventListener('click',function(){
        if(answered)return;answered=true;
        var bs=$$('button',wrap);bs.forEach(function(x,j){x.disabled=true;if(j===q.a)x.classList.add('right')});
        if(k===q.a){score++}else b.classList.add('wrong');
        var w=el('div',{class:'why'},(k===q.a?'Correct. ':'Not quite. ')+q.w);box.appendChild(w);
        var n=el('button',{class:'btn',type:'button',style:'margin-top:10px'},i<Q.length-1?'Next question':'See score');
        n.addEventListener('click',function(){i++;render()});box.appendChild(n);typeset(box);n.focus();
      });
      wrap.appendChild(b);
    });
    box.appendChild(wrap);typeset(box);
  }
  box.__reset=function(){i=0;score=0;render()};
  render();
});

/* ---------- number converter ---------- */
(function(){
  var root=$('#tool-conv');if(!root)return;
  var inp=$('#cv-in'),base=$('#cv-base'),out=$('#cv-out'),steps=$('#cv-steps'),tgt=$('#cv-tgt');
  var D='0123456789ABCDEF';
  function parse(s,b){
    s=s.trim().toUpperCase();if(!s)return null;
    var parts=s.split('.');if(parts.length>2)return null;
    var ip=parts[0]||'0',fp=parts[1]||'';
    var n=0n,B=BigInt(b);
    for(var i=0;i<ip.length;i++){var d=D.indexOf(ip[i]);if(d<0||d>=b)return null;n=n*B+BigInt(d)}
    var fn=0n,fd=1n;
    for(var j=0;j<fp.length;j++){var e=D.indexOf(fp[j]);if(e<0||e>=b)return null;fn=fn*B+BigInt(e);fd*=B}
    return {n:n,fn:fn,fd:fd};
  }
  function fracDigits(v,b,k){
    var B=BigInt(b),num=v.fn,s='',exact=true,rows=[];
    for(var i=0;i<k;i++){
      if(num===0n)break;
      var before=Number(num)/Number(v.fd);
      num*=B;var d=num/v.fd;rows.push({before:before,prod:Number(num)/Number(v.fd),d:d});num=num%v.fd;s+=D[Number(d)];
    }
    if(num!==0n)exact=false;
    return {s:s,exact:exact,rows:rows,fd:v.fd};
  }
  function toBase(v,b){var s=v.n.toString(b).toUpperCase();var f=fracDigits(v,b,10);return s+(f.s?'.'+f.s:'')+(f.exact?'':'…')}
  function run(){
    var b=+base.value,v=parse(inp.value,b);
    if(!v){out.innerHTML='Enter a valid base-'+b+' number, for example <b>'+(b===10?'215.625':b===2?'11010111.101':b===8?'327.5':'D7.A')+'</b>.';steps.innerHTML='';return}
    var h='<table class="mini"><tr><th>Base</th><th>Value</th></tr>';
    [[2,'Binary'],[8,'Octal'],[10,'Decimal'],[16,'Hex']].forEach(function(p){h+='<tr><td class="l">'+p[1]+' ('+p[0]+')</td><td class="l">'+toBase(v,p[0])+'</td></tr>'});
    out.innerHTML=h+'</table>';
    var t=+tgt.value;
    var st='<p class="note">Working to base '+t+' (from the decimal value):</p>';
    var n=v.n,rows=[],q=n;
    if(q===0n)rows.push([0n,0n,0n]);
    while(q>0n){var r=q%BigInt(t);rows.push([q,q/BigInt(t),r]);q=q/BigInt(t)}
    st+='<div class="tw"><table class="mini"><tr><th>Divide</th><th>Quotient</th><th>Remainder</th></tr>';
    rows.forEach(function(r){st+='<tr><td>'+r[0]+' ÷ '+t+'</td><td>'+r[1]+'</td><td>'+D[Number(r[2])]+'</td></tr>'});
    st+='</table></div><p class="note">Read the remainders from the last row up: <b class="mono">'+v.n.toString(t).toUpperCase()+'</b></p>';
    var f=fracDigits(v,t,8);
    if(f.rows.length){
      st+='<div class="tw"><table class="mini"><tr><th>Multiply the fraction</th><th>Integer part</th></tr>';
      var num=v.fn;
      f.rows.forEach(function(r){st+='<tr><td>'+fmtN(r.before)+' × '+t+' = '+fmtN(r.prod)+'</td><td>'+D[Number(r.d)]+'</td></tr>'});
      st+='</table></div><p class="note">Read the integer parts from the top down: <b class="mono">.'+f.s+'</b>'+(f.exact?'':' (does not terminate; shown to 8 places)')+'</p>';
    }
    steps.innerHTML=st;
  }
  function fmtN(x){return String(+x.toFixed(6))}
  [inp,base,tgt].forEach(function(e){e.addEventListener('input',run);e.addEventListener('change',run)});
  $$('[data-cv]',root).forEach(function(b){b.addEventListener('click',function(){var p=b.getAttribute('data-cv').split('|');inp.value=p[0];base.value=p[1];tgt.value=p[2];run()})});
  run();
})();

/* ---------- gate playground ---------- */
(function(){
  var root=$('#tool-gate');if(!root)return;
  var type='AND',A=1,B=1;
  var F={AND:function(a,b){return a&b},OR:function(a,b){return a|b},NAND:function(a,b){return 1-(a&b)},NOR:function(a,b){return 1-(a|b)},XOR:function(a,b){return a^b},XNOR:function(a,b){return 1-(a^b)},NOT:function(a){return 1-a}};
  function svg(){
    var o=type==='NOT'?F.NOT(A):F[type](A,B);
    var s='<svg viewBox="0 0 300 120" width="300" role="img" aria-label="'+type+' gate with inputs A='+A+(type==='NOT'?'':', B='+B)+' and output '+o+'">';
    var two=type!=='NOT';
    var neg=type==='NAND'||type==='NOR'||type==='XNOR'||type==='NOT';
    var body='';
    if(type==='AND'||type==='NAND')body='<path class="g" d="M90 25 H130 A35 35 0 0 1 130 95 H90 Z"/>';
    else if(type==='OR'||type==='NOR')body='<path class="g" d="M90 25 Q140 25 170 60 Q140 95 90 95 Q112 60 90 25 Z"/>';
    else if(type==='XOR'||type==='XNOR')body='<path class="g" d="M98 25 Q148 25 178 60 Q148 95 98 95 Q120 60 98 25 Z"/><path class="w" d="M88 25 Q110 60 88 95"/>';
    else body='<path class="g" d="M95 30 L95 90 L155 60 Z"/>';
    var endx=type==='NOT'?155:(type==='AND'||type==='NAND'?165:178);
    s+=body;
    if(neg){s+='<circle class="g" cx="'+(endx+6)+'" cy="60" r="6"/>';endx+=12}
    var ay=two?42:60;
    s+='<line class="w'+(A?' hi':' lo')+'" x1="30" y1="'+ay+'" x2="'+(type==='XOR'||type==='XNOR'?92:90)+'" y2="'+ay+'"/>';
    if(two)s+='<line class="w'+(B?' hi':' lo')+'" x1="30" y1="78" x2="'+(type==='XOR'||type==='XNOR'?92:90)+'" y2="78"/>';
    s+='<line class="w'+(o?' hi':' lo')+'" x1="'+endx+'" y1="60" x2="250" y2="60"/>';
    s+='<text x="12" y="'+(ay+4)+'">A='+A+'</text>';
    if(two)s+='<text x="12" y="82">B='+B+'</text>';
    s+='<text x="256" y="64" style="font-weight:600">'+o+'</text></svg>';
    return {s:s,o:o};
  }
  function tt(){
    var t='<table class="mini"><tr><th>A</th>'+(type==='NOT'?'':'<th>B</th>')+'<th>Y</th></tr>';
    if(type==='NOT'){[0,1].forEach(function(a){t+='<tr'+(a===A?' class="hl"':'')+'><td>'+a+'</td><td>'+F.NOT(a)+'</td></tr>'})}
    else for(var a=0;a<2;a++)for(var b=0;b<2;b++)t+='<tr'+(a===A&&b===B?' class="hl"':'')+'><td>'+a+'</td><td>'+b+'</td><td>'+F[type](a,b)+'</td></tr>';
    return t+'</table>';
  }
  var EXPR={AND:'Y = AB',OR:'Y = A + B',NAND:"Y = (AB)'",NOR:"Y = (A + B)'",XOR:"Y = A'B + AB' = A ⊕ B",XNOR:"Y = AB + A'B' = (A ⊕ B)'",NOT:"Y = A'"};
  var NOTE={AND:'1 only when every input is 1.',OR:'1 when at least one input is 1.',NAND:'The opposite of AND. Universal: any circuit can be built from NANDs alone.',NOR:'The opposite of OR. Universal as well.',XOR:'1 when the inputs differ (odd number of 1s).',XNOR:'1 when the inputs are equal.',NOT:'Inverts its single input.'};
  function draw(){
    var r=svg();$('#g-svg').innerHTML=r.s;$('#g-tt').innerHTML=tt();$('#g-ex').textContent=EXPR[type];$('#g-note').textContent=NOTE[type];
    $('#g-B').style.display=type==='NOT'?'none':'';
    $('#g-A').setAttribute('aria-pressed',A===1);$('#g-A').textContent='A = '+A;$('#g-B').setAttribute('aria-pressed',B===1);$('#g-B').textContent='B = '+B;
    $$('[data-gate]',root).forEach(function(b){b.classList.toggle('on',b.getAttribute('data-gate')===type)});
  }
  $$('[data-gate]',root).forEach(function(b){b.addEventListener('click',function(){type=b.getAttribute('data-gate');draw()})});
  $('#g-A').addEventListener('click',function(){A=1-A;draw()});
  $('#g-B').addEventListener('click',function(){B=1-B;draw()});
  draw();
})();

/* ---------- expression parser and truth table ---------- */
function parseExpr(src){
  var i=0,vars={};
  function ws(){while(src[i]===' ')i++}
  function peek(){ws();return src[i]}
  function orE(){var l=xorE();while(peek()==='+'||peek()==='|'){i++;var r=xorE();l=(function(a,b){return function(e){return a(e)|b(e)}})(l,r)}return l}
  function xorE(){var l=andE();while(peek()==='^'){i++;var r=andE();l=(function(a,b){return function(e){return a(e)^b(e)}})(l,r)}return l}
  function startsAtom(c){return c&&(/[A-Z01(!~]/.test(c))}
  function andE(){var l=notE();for(;;){var c=peek();if(c==='*'||c==='&'||c==='.'){i++}else if(!startsAtom(c))break;var r=notE();l=(function(a,b){return function(e){return a(e)&b(e)}})(l,r)}return l}
  function notE(){var c=peek();if(c==='!'||c==='~'){i++;var x=notE();return function(e){return 1-x(e)}}return post()}
  function post(){var a=atom();while(peek()==="'"){i++;a=(function(x){return function(e){return 1-x(e)}})(a)}return a}
  function atom(){var c=peek();
    if(c==='('){i++;var x=orE();if(peek()!==')')throw new Error('Missing )');i++;return x}
    if(c==='0'||c==='1'){i++;var v=+c;return function(){return v}}
    if(c&&/[A-Z]/.test(c)){i++;vars[c]=1;return function(e){return e[c]}}
    throw new Error('Unexpected '+(c||'end of input'));}
  var f=orE();ws();if(i<src.length)throw new Error('Unexpected '+src[i]);
  return {f:f,vars:Object.keys(vars).sort()};
}
/* ---------- Quine-McCluskey ---------- */
function minimize(n,ones,dcs){
  if(!ones.length)return {terms:[],primes:[]};
  var all=ones.concat(dcs);var cur={};
  all.forEach(function(m){cur[m.toString(2).padStart(n,'0')]=1});
  var primes={};
  while(Object.keys(cur).length){
    var arr=Object.keys(cur),next={},used={};
    for(var i=0;i<arr.length;i++)for(var j=i+1;j<arr.length;j++){
      var a=arr[i],b=arr[j],d=-1,ok=true;
      for(var k=0;k<n;k++){if(a[k]!==b[k]){if(a[k]==='-'||b[k]==='-'||d>=0){ok=false;break}d=k}}
      if(ok&&d>=0){var c=a.slice(0,d)+'-'+a.slice(d+1);next[c]=1;used[a]=1;used[b]=1}
    }
    arr.forEach(function(t){if(!used[t])primes[t]=1});
    cur=next;
  }
  var P=Object.keys(primes);
  function covers(p,m){var s=m.toString(2).padStart(n,'0');for(var k=0;k<n;k++)if(p[k]!=='-'&&p[k]!==s[k])return false;return true}
  var lits=function(p){return p.replace(/-/g,'').length};
  var need=ones.slice(),chosen=[];
  // essential primes
  var changed=true;
  while(changed){changed=false;
    for(var x=0;x<need.length;x++){var m=need[x];var c=P.filter(function(p){return covers(p,m)});
      if(c.length===1&&chosen.indexOf(c[0])<0){chosen.push(c[0]);need=need.filter(function(mm){return !covers(c[0],mm)});changed=true;break}}
  }
  if(need.length){
    var rest=P.filter(function(p){return chosen.indexOf(p)<0&&need.some(function(m){return covers(p,m)})});
    var best=null;
    for(var size=1;size<=rest.length&&!best;size++){
      var cands=[];
      (function rec(start,pick){
        if(pick.length===size){if(need.every(function(m){return pick.some(function(p){return covers(p,m)})}))cands.push(pick.slice());return}
        for(var q=start;q<rest.length;q++){pick.push(rest[q]);rec(q+1,pick);pick.pop()}
      })(0,[]);
      if(cands.length){cands.sort(function(a,b){return a.reduce(function(s,p){return s+lits(p)},0)-b.reduce(function(s,p){return s+lits(p)},0)});best=cands[0]}
    }
    if(best)chosen=chosen.concat(best);
  }
  return {terms:chosen,primes:P,covers:covers};
}
function termStr(t,vars,form){
  var s='';
  if(form==='pos'){var parts=[];for(var i=0;i<t.length;i++){if(t[i]==='1')parts.push(vars[i]+"'");else if(t[i]==='0')parts.push(vars[i])}return parts.length?(parts.length>1?'('+parts.join(' + ')+')':parts[0]):'0'}
  for(var j=0;j<t.length;j++){if(t[j]==='1')s+=vars[j];else if(t[j]==='0')s+=vars[j]+"'"}
  return s||'1';
}
function sopStr(terms,vars,n,ones,dcs){
  if(!ones.length)return '0';
  if(terms.length===1&&terms[0].replace(/-/g,'')==='')return '1';
  return terms.map(function(t){return termStr(t,vars)}).join(' + ');
}
window.__minimize=minimize;window.__parseExpr=parseExpr;

/* ---------- expression to truth table ---------- */
(function(){
  var root=$('#tool-tt');if(!root)return;
  var inp=$('#tt-in'),out=$('#tt-out');
  function run(){
    var src=inp.value.trim();
    if(!src){out.innerHTML='<p class="note">Type an expression such as A(B+C)\' or A^B^C. Use \' or ! for NOT, + for OR, ^ for XOR, and write AND as AB or A*B.</p>';return}
    var p;try{p=parseExpr(src.toUpperCase())}catch(e){out.innerHTML='<p class="note">Could not read that: '+e.message+'.</p>';return}
    var v=p.vars,n=v.length;
    if(n===0){out.innerHTML='<p class="note">Use at least one variable (A to Z).</p>';return}
    if(n>5){out.innerHTML='<p class="note">Please use at most 5 variables.</p>';return}
    var rows=[],ones=[],zeros=[];
    for(var m=0;m<(1<<n);m++){var e={};for(var k=0;k<n;k++)e[v[k]]=(m>>(n-1-k))&1;var f=p.f(e);rows.push([m,e,f]);(f?ones:zeros).push(m)}
    var h='<div class="tw"><table class="mini"><tr><th>m</th>'+v.map(function(x){return '<th>'+x+'</th>'}).join('')+'<th>F</th></tr>';
    rows.forEach(function(r){h+='<tr'+(r[2]?' class="hl"':'')+'><td>'+r[0]+'</td>'+v.map(function(x){return '<td>'+r[1][x]+'</td>'}).join('')+'<td>'+r[2]+'</td></tr>'});
    h+='</table></div>';
    var mt=function(m){var s='';for(var k=0;k<n;k++)s+=v[k]+(((m>>(n-1-k))&1)?'':"'");return s};
    var Mt=function(m){var a=[];for(var k=0;k<n;k++)a.push(v[k]+(((m>>(n-1-k))&1)?"'":''));return '('+a.join('+')+')'};
    var vs='('+v.join(',')+')';
    h+='<div class="out"><b>F'+vs+' = Σm('+(ones.join(', ')||'none')+')</b><br>= '+(ones.map(mt).join(' + ')||'0')+'</div>';
    h+='<div class="out"><b>F'+vs+' = ΠM('+(zeros.join(', ')||'none')+')</b><br>= '+(zeros.map(Mt).join('')||'1')+'</div>';
    var mn=minimize(n,ones,[]);
    h+='<div class="out"><b>Simplest SOP:</b> F = '+sopStr(mn.terms,v,n,ones,[])+'</div>';
    h+='<div class="out"><b>Complement:</b> F\' = Σm('+(zeros.join(', ')||'none')+')</div>';
    out.innerHTML=h;
  }
  inp.addEventListener('input',run);
  $$('[data-expr]',root).forEach(function(b){b.addEventListener('click',function(){inp.value=b.getAttribute('data-expr');run()})});
  run();
})();

/* ---------- K-map solver ---------- */
(function(){
  var root=$('#tool-km');if(!root)return;
  var nSel=$('#km-n'),grid=$('#km-grid'),res=$('#km-res'),gdiv=$('#km-groups');
  var n=4,vals=[];
  var VN='ABCD',GR=[0,1,3,2];
  function init(){vals=[];for(var i=0;i<(1<<n);i++)vals.push('0')}
  function layout(){
    if(n===4)return {rb:2,cb:2,rows:4,cols:4};
    if(n===3)return {rb:1,cb:2,rows:2,cols:4};
    return {rb:1,cb:1,rows:2,cols:2};
  }
  function gray(k,bits){return bits===1?[0,1][k]:[0,1,3,2][k]}
  function bin(x,b){var s=x.toString(2);while(s.length<b)s='0'+s;return s}
  var hiGroup=-1,groups=[];
  function solve(){
    var ones=[],dcs=[],zeros=[];
    vals.forEach(function(v,i){if(v==='1')ones.push(i);else if(v==='X')dcs.push(i);else zeros.push(i)});
    var vs=VN.slice(0,n).split('');
    var h='';
    h+='<div class="out"><b>F('+vs.join(',')+') = Σm('+(ones.join(', ')||'none')+')'+(dcs.length?' + d('+dcs.join(', ')+')':'')+'</b></div>';
    if(!ones.length){groups=[];res.innerHTML=h+'<div class="out"><b>F = 0</b></div>';gdiv.innerHTML='';draw();return}
    var mn=minimize(n,ones,dcs);groups=mn.terms;
    var sop=sopStr(mn.terms,vs,n,ones,dcs);
    h+='<div class="out"><b>Sum of products:</b> F = '+sop+'</div>';
    var z=minimize(n,zeros,dcs);
    if(zeros.length){
      var pos=z.terms.map(function(t){return termStr(t,vs,'pos')}).join('');
      h+='<div class="out"><b>Product of sums:</b> F = '+pos+'</div>';
    }
    // NAND-NAND count
    var k=mn.terms.length,inv={};
    mn.terms.forEach(function(t){for(var i=0;i<t.length;i++)if(t[i]==='0')inv[vs[i]]=1});
    var ni=Object.keys(inv).length;
    if(k===1&&mn.terms[0].replace(/-/g,'')==='')h+='<div class="out">F is constant 1.</div>';
    else if(k===1)h+='<div class="out"><b>NAND only:</b> one product term. Use a NAND followed by a NAND wired as an inverter'+(ni?', plus '+ni+' inverter'+(ni>1?'s':'')+' for '+Object.keys(inv).map(function(x){return x+"'"}).join(', '):'')+'.</div>';
    else h+='<div class="out"><b>NAND only (NAND–NAND):</b> '+k+' NAND gates for the product terms + 1 NAND at the output'+(ni?' + '+ni+' inverter'+(ni>1?'s':'')+' ('+Object.keys(inv).map(function(x){return x+"'"}).join(', ')+')':'')+' = <b>'+(k+1+ni)+' gates</b> when each inverter is a NAND. A single-literal term needs no first-level gate, so this is an upper bound.</div>';
    res.innerHTML=h;
    gdiv.innerHTML='';
    if(hiGroup>=groups.length)hiGroup=-1;
    groups.forEach(function(t,i){
      var b=el('button',{type:'button','aria-pressed':hiGroup===i},'<b>'+'abcdefgh'[i]+'</b> = '+termStr(t,vs)+' ('+coverCount(t)+' cells)');
      if(hiGroup===i)b.classList.add('on');
      b.addEventListener('click',function(){hiGroup=hiGroup===i?-1:i;solve()});
      gdiv.appendChild(b);
    });
    draw();
  }
  function cov(t,m){var s=bin(m,n);for(var k=0;k<n;k++)if(t[k]!=='-'&&t[k]!==s[k])return false;return true}
  function coverCount(t){var c=0;for(var m=0;m<(1<<n);m++)if(cov(t,m))c++;return c}
  function draw(){
    var L=layout(),vs=VN.slice(0,n);
    var rv=vs.slice(0,L.rb),cv=vs.slice(L.rb);
    var h='<table class="km"><tr><td class="h">'+rv+'\\'+cv+'</td>';
    for(var c=0;c<L.cols;c++)h+='<td class="h" style="text-align:center">'+bin(gray(c,L.cb),L.cb)+'</td>';
    h+='</tr>';
    for(var r=0;r<L.rows;r++){
      h+='<tr><td class="h">'+bin(gray(r,L.rb),L.rb)+'</td>';
      for(var c2=0;c2<L.cols;c2++){
        var m=(gray(r,L.rb)<<L.cb)|gray(c2,L.cb),v=vals[m];
        var tags='';groups.forEach(function(t,i){if(cov(t,m)&&vals[m]!=='0'||(cov(t,m)&&vals[m]==='0'&&false))tags+='abcdefgh'[i]});
        var gl=hiGroup>=0&&cov(groups[hiGroup],m)?' gl':'';
        h+='<td><button type="button" class="'+gl.trim()+'" data-m="'+m+'" data-v="'+v+'" aria-label="minterm '+m+' value '+v+'"><small>'+m+'</small>'+v+'<em>'+tags+'</em></button></td>';
      }
      h+='</tr>';
    }
    h+='</table>';
    grid.innerHTML=h;
    $$('button',grid).forEach(function(b){b.addEventListener('click',function(){var m=+b.getAttribute('data-m');vals[m]=vals[m]==='0'?'1':vals[m]==='1'?'X':'0';solve()})});
  }
  function setFn(nv,ones,dcs){n=nv;nSel.value=String(n);init();ones.forEach(function(m){vals[m]='1'});(dcs||[]).forEach(function(m){vals[m]='X'});hiGroup=-1;solve()}
  nSel.addEventListener('change',function(){n=+nSel.value;init();hiGroup=-1;solve()});
  $$('[data-km]',root).forEach(function(b){b.addEventListener('click',function(){
    var p=JSON.parse(b.getAttribute('data-km'));setFn(p.n,p.m,p.d)})});
  $('#km-clear').addEventListener('click',function(){init();hiGroup=-1;solve()});
  setFn(4,[0,1,4,5,6,7,9,11,14,15],[]);
})();

/* ---------- adder widget ---------- */
(function(){
  var root=$('#tool-add');if(!root)return;
  var A=[0,1,1,1],B=[0,0,1,1],M=0;
  var fa={a:1,b:1,c:0};
  function bits(a){return a.join('')}
  function num(a){return parseInt(bits(a),2)}
  function render(){
    var Bx=B.map(function(b){return b^M}),c=[M],S=[];
    for(var i=3;i>=0;i--){var t=A[i]+Bx[i]+c[0];S[i]=t&1;c.unshift(t>>1)}
    // c[0] is carry out (leftmost), c[4]=M carry in
    var cout=c[0];
    var h='<div class="row"><span>A</span>';
    A.forEach(function(v,i){h+='<button type="button" class="tog" data-w="A" data-i="'+i+'" aria-pressed="'+(v===1)+'">'+v+'</button>'});
    h+='<span style="margin-left:14px">B</span>';
    B.forEach(function(v,i){h+='<button type="button" class="tog" data-w="B" data-i="'+i+'" aria-pressed="'+(v===1)+'">'+v+'</button>'});
    h+='<span style="margin-left:14px">Mode</span><button type="button" class="btn'+(M===0?' on':'')+'" data-m="0">Add (M=0)</button><button type="button" class="btn'+(M===1?' on':'')+'" data-m="1">Subtract (M=1)</button></div>';
    h+='<div class="tw"><table class="mini"><tr><th class="l">Bit</th><th>3</th><th>2</th><th>1</th><th>0</th></tr>';
    h+='<tr><td class="l">Carry in (C0 = M at bit 0)</td>'+[0,1,2,3].map(function(i){return '<td>'+c[i+1]+'</td>'}).join('')+'</tr>';
    h+='<tr><td class="l">A</td>'+A.map(function(v){return '<td>'+v+'</td>'}).join('')+'</tr>';
    h+='<tr><td class="l">B ⊕ M</td>'+Bx.map(function(v){return '<td>'+v+'</td>'}).join('')+'</tr>';
    h+='<tr class="hl"><td class="l">Sum</td>'+S.map(function(v){return '<td>'+v+'</td>'}).join('')+'</tr></table></div>';
    var a=num(A),b=num(B),txt='Carry out C4 = <b>'+cout+'</b>. Sum bits = <b>'+bits(S)+'</b> ('+parseInt(bits(S),2)+').<br>';
    if(M===0)txt+='A + B = '+a+' + '+b+' = '+(a+b)+(a+b>15?' (needs 5 bits: carry out '+cout+' followed by '+bits(S)+')':'')+'.';
    else{
      if(cout===1)txt+='Carry out is 1, so the result is not negative: A − B = '+a+' − '+b+' = <b>'+(a-b)+'</b> = '+bits(S)+'.';
      else{var mag=(16-parseInt(bits(S),2))%16;txt+='Carry out is 0, so the result is negative. Magnitude = 2\'s complement of '+bits(S)+' = '+mag.toString(2).padStart(4,'0')+' ('+mag+'). A − B = <b>−'+mag+'</b> (check: '+a+' − '+b+' = '+(a-b)+').'}
    }
    h+='<div class="out">'+txt+'</div>';
    $('#add-chain').innerHTML=h;
    $$('#add-chain [data-w]').forEach(function(bt){bt.addEventListener('click',function(){var w=bt.getAttribute('data-w'),i=+bt.getAttribute('data-i');(w==='A'?A:B)[i]^=1;render()})});
    $$('#add-chain [data-m]').forEach(function(bt){bt.addEventListener('click',function(){M=+bt.getAttribute('data-m');render()})});
  }
  function renderFA(){
    var s1=fa.a^fa.b,c1=fa.a&fa.b,S=s1^fa.c,c2=s1&fa.c,co=c1|c2;
    var h='<div class="row">';
    [['a','A'],['b','B'],['c','Cin']].forEach(function(p){h+='<button type="button" class="tog" data-fa="'+p[0]+'" aria-pressed="'+(fa[p[0]]===1)+'">'+p[1]+' = '+fa[p[0]]+'</button>'});
    h+='</div><svg viewBox="0 0 420 150" width="420" role="img" aria-label="Full adder made of two half adders and an OR gate">'
      +'<rect class="g" x="40" y="15" width="90" height="55"/><text x="58" y="38">Half</text><text x="58" y="54">adder 1</text>'
      +'<rect class="g" x="190" y="60" width="90" height="55"/><text x="208" y="83">Half</text><text x="208" y="99">adder 2</text>'
      +'<rect class="g" x="330" y="20" width="60" height="40"/><text x="348" y="44">OR</text>'
      +'<line class="w" x1="10" y1="30" x2="40" y2="30"/><text x="8" y="22">A='+fa.a+'</text>'
      +'<line class="w" x1="10" y1="55" x2="40" y2="55"/><text x="8" y="72">B='+fa.b+'</text>'
      +'<line class="w" x1="130" y1="30" x2="330" y2="30"/><text x="215" y="24">C1='+c1+'</text>'
      +'<path class="w" d="M130 55 H160 V75 H190"/><text x="135" y="48">S1='+s1+'</text>'
      +'<line class="w" x1="150" y1="105" x2="190" y2="105"/><text x="120" y="122">Cin='+fa.c+'</text>'
      +'<path class="w" d="M280 75 H305 V45 H330"/><text x="286" y="70">C2='+c2+'</text>'
      +'<line class="w" x1="280" y1="105" x2="410" y2="105"/><text x="330" y="125" style="font-weight:600">S = '+S+'</text>'
      +'<line class="w" x1="390" y1="40" x2="410" y2="40"/><text x="334" y="14" style="font-weight:600">Cout = '+co+'</text></svg>'
      +'<div class="out">S = A ⊕ B ⊕ Cin = '+S+' &nbsp;|&nbsp; Cout = AB + Cin(A ⊕ B) = '+co+' &nbsp;|&nbsp; '+fa.a+' + '+fa.b+' + '+fa.c+' = '+(fa.a+fa.b+fa.c)+' = '+co+S+'₂</div>';
    $('#fa-box').innerHTML=h;
    $$('#fa-box [data-fa]').forEach(function(bt){bt.addEventListener('click',function(){var k=bt.getAttribute('data-fa');fa[k]^=1;renderFA()})});
  }
  render();renderFA();
})();

/* ---------- MUX implementer ---------- */
(function(){
  var root=$('#tool-mux');if(!root)return;
  var mins={};var sel=$('#mx-sel');var grid=$('#mx-grid'),out=$('#mx-out');
  function setM(arr){mins={};arr.forEach(function(m){mins[m]=1});draw()}
  function draw(){
    var h='<div class="row">';
    for(var m=0;m<16;m++){var b=(m>>3&1)+''+(m>>2&1)+(m>>1&1)+(m&1);h+='<button type="button" class="tog" style="min-width:54px;font-size:.85rem" data-m="'+m+'" aria-pressed="'+(!!mins[m])+'" title="ABCD='+b+'">m'+m+'</button>'}
    grid.innerHTML=h+'</div>';
    $$('[data-m]',grid).forEach(function(bt){bt.addEventListener('click',function(){var m=+bt.getAttribute('data-m');if(mins[m])delete mins[m];else mins[m]=1;draw()})});
    solve();
  }
  function solve(){
    var ns=+sel.value,L=4-ns,ones=Object.keys(mins).map(Number).sort(function(a,b){return a-b});
    var VN='ABCD',rem=VN.slice(ns);var cnt=1<<ns,blk=1<<L;
    var h='<p class="note">F(A,B,C,D) = Σm('+(ones.join(', ')||'none')+'). Select lines: '+VN.slice(0,ns).split('').join(', ')+' (MSB first). Data inputs are in terms of '+rem.split('').join(', ')+'.</p>';
    h+='<div class="tw"><table class="mini"><tr><th>Input</th><th>Select '+VN.slice(0,ns)+'</th><th>Minterms covered</th><th>Value</th></tr>';
    for(var k=0;k<cnt;k++){
      var ms=[],pat=[];
      for(var j=0;j<blk;j++){var m=k*blk+j;ms.push(m);pat.push(mins[m]?m:null)}
      var o=[];ms.forEach(function(m,j){if(mins[m])o.push(j)});
      var val;
      if(o.length===0)val='0';else if(o.length===blk)val='1';
      else{var q=minimize(L,o,[]);val=q.terms.map(function(t){return termStr(t,rem.split(''))}).join(' + ')}
      h+='<tr><td>I'+k+'</td><td>'+k.toString(2).padStart(ns,'0')+'</td><td class="l">'+ms.map(function(m){return mins[m]?'<b>m'+m+'</b>':'<span style="opacity:.45">m'+m+'</span>'}).join(' ')+'</td><td class="l"><b>'+val+'</b></td></tr>';
    }
    h+='</table></div><p class="note">Bold minterms are in F. A column of all bold gives 1, none gives 0, otherwise the input is the function of the remaining variables.</p>';
    out.innerHTML=h;
  }
  sel.addEventListener('change',solve);
  $$('[data-mp]',root).forEach(function(b){b.addEventListener('click',function(){setM(JSON.parse(b.getAttribute('data-mp')));if(b.getAttribute('data-ns'))sel.value=b.getAttribute('data-ns');solve()})});
  $('#mx-clear').addEventListener('click',function(){setM([])});
  mins={};[7,8,9,10,11,12,13,14,15].forEach(function(m){mins[m]=1});sel.value='2';draw();
})();

/* ---------- decoder and encoder ---------- */
(function(){
  var root=$('#tool-dec');if(!root)return;
  var inp=[1,0,1],E=1,pick={};
  function draw(){
    var v=inp[0]*4+inp[1]*2+inp[2];
    var h='<div class="row">';
    ['A','B','C'].forEach(function(n,i){h+='<button type="button" class="tog" data-i="'+i+'" aria-pressed="'+(inp[i]===1)+'">'+n+' = '+inp[i]+'</button>'});
    h+='<button type="button" class="tog" data-e="1" aria-pressed="'+(E===1)+'">E = '+E+'</button></div>';
    h+='<p class="note">Inputs ABC = '+inp.join('')+' (decimal '+v+'). Tap an output to wire it into the OR gate below.</p><div class="row">';
    for(var k=0;k<8;k++){var act=E&&k===v;h+='<button type="button" class="tog" style="'+(act?'':'opacity:.9')+'" data-y="'+k+'" aria-pressed="'+act+'" title="y'+k+'"><span style="font-size:.7rem;display:block;font-weight:400">'+(pick[k]?'in OR':'&nbsp;')+'</span>y'+k+'='+(act?1:0)+'</button>'}
    h+='</div>';
    var sel=Object.keys(pick).map(Number).sort(function(a,b){return a-b});
    if(sel.length){
      var q=minimize(3,sel,[]);
      var Fv=E&&pick[v]?1:0;
      h+='<div class="out">F = Σm('+sel.join(', ')+') = '+sel.map(function(k){return 'y'+k}).join(' + ')+'<br>Current output F = <b>'+Fv+'</b> &nbsp;|&nbsp; simplified: F = '+q.terms.map(function(t){return termStr(t,['A','B','C'])}).join(' + ')+'</div>';
    }else h+='<p class="note">No outputs wired into the OR gate yet.</p>';
    $('#dec-box').innerHTML=h;
    $$('#dec-box [data-i]').forEach(function(b){b.addEventListener('click',function(){var i=+b.getAttribute('data-i');inp[i]^=1;draw()})});
    $$('#dec-box [data-e]').forEach(function(b){b.addEventListener('click',function(){E^=1;draw()})});
    $$('#dec-box [data-y]').forEach(function(b){b.addEventListener('click',function(){var k=+b.getAttribute('data-y');if(pick[k])delete pick[k];else pick[k]=1;draw()})});
  }
  $$('[data-dp]',root).forEach(function(b){b.addEventListener('click',function(){pick={};JSON.parse(b.getAttribute('data-dp')).forEach(function(k){pick[k]=1});draw()})});
  draw();
  // encoder
  var D=[0,0,0,0,0,0,0,0];
  function enc(){
    var h='<div class="row">';
    for(var k=0;k<8;k++)h+='<button type="button" class="tog" data-d="'+k+'" aria-pressed="'+(D[k]===1)+'">D'+k+'</button>';
    h+='</div>';
    var plain=[0,0,0],pri=[0,0,0],hi=-1;
    for(var k2=0;k2<8;k2++)if(D[k2]){plain[0]|=(k2>>2)&1;plain[1]|=(k2>>1)&1;plain[2]|=k2&1;hi=k2}
    if(hi>=0){pri=[(hi>>2)&1,(hi>>1)&1,hi&1]}
    var active=D.reduce(function(a,b){return a+b},0);
    h+='<div class="out">Simple encoder (OR gates): A2A1A0 = <b>'+plain.join('')+'</b><br>Priority encoder (highest input wins): A2A1A0 = <b>'+pri.join('')+'</b>, V = <b>'+(active?1:0)+'</b></div>';
    if(active>1)h+='<p class="note">Two or more inputs are 1. The simple encoder ORs their codes together, which is wrong; the priority encoder picks D'+hi+'.</p>';
    else if(active===0)h+='<p class="note">No input active: the simple encoder shows 000, the same as D0. The valid bit V tells them apart.</p>';
    $('#enc-box').innerHTML=h;
    $$('#enc-box [data-d]').forEach(function(b){b.addEventListener('click',function(){var k=+b.getAttribute('data-d');D[k]^=1;enc()})});
  }
  enc();
})();

/* ---------- reveal all ---------- */
$$('[data-reveal]').forEach(function(b){b.addEventListener('click',function(){var t=$(b.getAttribute('data-reveal'));var open=b.getAttribute('aria-pressed')==='true';$$('details',t).forEach(function(d){d.open=!open});b.setAttribute('aria-pressed',!open);b.textContent=open?'Open all answers':'Close all answers'})});
$$('details').forEach(function(d){d.addEventListener('toggle',function(){if(d.open)typeset(d)})});

show();
if(window.renderMathInElement)typeset(document.body);
else window.addEventListener('load',function(){typeset(document.body)});
})();
