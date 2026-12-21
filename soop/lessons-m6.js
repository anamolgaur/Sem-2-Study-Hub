/* BACSE104 Module 6: Past papers and mock papers (CAT-1, CAT-2, FAT) */
COURSE.lessons.push({
  id: 'm6-1',
  mod: 6,
  title: 'How CAT-1, CAT-2 and FAT are set (with topic frequency)',
  min: 35,
  hy: true,
  html: String.raw`
<p class="lead">Before solving papers, learn the pattern. This lesson is built from the eight BACSE104 papers you uploaded (three CAT-1, three CAT-2, two FAT, Winter 2025-26). It shows what each exam looks like, which topics keep coming back, how marks are split inside a 10-mark question, and model answers to the theory questions that repeat.</p>

<h2>1. The three exams at a glance</h2>
<div class="cards">
<div class="card2 blue"><b>CAT-1 (late January)</b>90 minutes, 50 marks, 5 questions of 10 marks, answer all. Syllabus Module 1 (C fundamentals, arrays, strings, functions, storage classes) and Module 2 up to pointers and dynamic memory.</div>
<div class="card2 purple"><b>CAT-2 (mid March)</b>90 minutes, 50 marks, 5 questions of 10 marks, answer all. Rest of Module 2 (structures, unions, files) plus Module 3 (classes, constructors, static, friend) and the start of Module 4 (inheritance).</div>
<div class="card2 green"><b>FAT (April)</b>3 hours, 100 marks, 10 questions of 10 marks, answer all. Every module. Both FAT papers give "either/or" choices (3a OR 3b, 7a OR 7b, 9a OR 9b, 10a OR 10b).</div>
</div>

<svg class="fig" viewBox="0 0 640 200" role="img" aria-label="Semester timeline: CAT-1 covers modules 1 and 2a, CAT-2 covers modules 2b, 3 and 4a, FAT covers all five modules">
<text x="10" y="22" font-size="13" class="t-acc">Which module goes into which exam (Winter 2025-26 papers)</text>
<rect x="110" y="40" width="96" height="26" rx="5" class="s-blue f-blue" stroke-width="2"/><text x="158" y="58" text-anchor="middle" font-size="12" class="t-blue">M1 C basics</text>
<rect x="210" y="40" width="96" height="26" rx="5" class="s-teal f-teal" stroke-width="2"/><text x="258" y="58" text-anchor="middle" font-size="12" class="t-teal">M2 pointers</text>
<rect x="310" y="40" width="96" height="26" rx="5" class="s-amber f-amber" stroke-width="2"/><text x="358" y="58" text-anchor="middle" font-size="12" class="t-amber">M3 classes</text>
<rect x="410" y="40" width="96" height="26" rx="5" class="s-pink f-pink" stroke-width="2"/><text x="458" y="58" text-anchor="middle" font-size="12" class="t-pink">M4 inherit</text>
<rect x="510" y="40" width="110" height="26" rx="5" class="s-purple f-purple" stroke-width="2"/><text x="565" y="58" text-anchor="middle" font-size="12" class="t-purple">M5 exc/tmpl/STL</text>
<text x="10" y="98" font-size="12" class="t-blue">CAT-1</text>
<rect x="110" y="84" width="230" height="20" rx="4" class="d-blue"/><text x="350" y="98" font-size="11" class="t-mute">M1 + pointers, DMA</text>
<text x="10" y="134" font-size="12" class="t-pink">CAT-2</text>
<rect x="250" y="120" width="230" height="20" rx="4" class="d-pink"/><text x="490" y="134" font-size="11" class="t-mute">structs, union, files, M3, M4 start</text>
<text x="10" y="170" font-size="12" class="t-green">FAT</text>
<rect x="110" y="156" width="510" height="20" rx="4" class="d-green"/><text x="365" y="190" text-anchor="middle" font-size="11" class="t-mute">all modules: 10 questions, about 3 from C, 5 from M3-M4, 2 from M5</text>
</svg>

<h2>2. The papers this module uses</h2>
<div class="tw"><table>
<tr><th>Short name</th><th>Exam</th><th>Slot / campus</th><th>Date</th><th class="l">Flavour</th></tr>
<tr><td class="b">C1-A1</td><td>CAT-1</td><td>A1, Chennai</td><td>Jan 2026</td><td class="l">four scenario programs + pointer predict-the-output</td></tr>
<tr><td class="b">C1-D1</td><td>CAT-1</td><td>D1, Vellore</td><td>30 Jan 2026</td><td class="l">programs, storage classes, malloc vs calloc, pointer output</td></tr>
<tr><td class="b">C1-D2</td><td>CAT-1</td><td>D2, Vellore</td><td>30 Jan 2026</td><td class="l">billing, storage classes, vowels, debug pointers, IoT DMA</td></tr>
<tr><td class="p">C2-A1</td><td>CAT-2</td><td>A1, Chennai</td><td>Mar 2026</td><td class="l">nested structs, friend, ctor/dtor order, static, array of objects</td></tr>
<tr><td class="p">C2-D2</td><td>CAT-2</td><td>D2, Vellore</td><td>18 Mar 2026</td><td class="l">union, binary file + fseek, friend, object kinds, fix errors, UML access</td></tr>
<tr><td class="p">C2-E1</td><td>CAT-2</td><td>E1, Vellore</td><td>20 Mar 2026</td><td class="l">union analysis, Device class, static + ctors, friendship drawbacks, inheritance types</td></tr>
<tr><td class="g">FAT-D1</td><td>FAT</td><td>D1, Vellore</td><td>Apr 2026</td><td class="l">precedence, arrays, pointers, DMA, nested structs, this/static, friend, overloading, STL, inheritance, exceptions or templates</td></tr>
<tr><td class="g">FAT-D2</td><td>FAT</td><td>D2, Vellore</td><td>Apr 2026</td><td class="l">loops, functions, structs, files, constructors, friend, inheritance, virtual, exceptions, STL</td></tr>
</table></div>

<h2>3. Topic frequency table</h2>
<p>Each dot means the topic is the main subject of at least one question (or a sub-part) in that paper. Hot topics are red, medium amber, occasional blue.</p>
<div class="tw"><table>
<tr><th class="l">Topic</th><th>C1-A1</th><th>C1-D1</th><th>C1-D2</th><th>C2-A1</th><th>C2-D2</th><th>C2-E1</th><th>FAT-D1</th><th>FAT-D2</th><th>Total</th></tr>
<tr><td class="l">1-D / 2-D array programs</td><td>&#9679;</td><td>&#9679;&#9679;</td><td></td><td></td><td></td><td></td><td>&#9679;&#9679;</td><td>&#9679;</td><td class="r">6</td></tr>
<tr><td class="l">Pointers (arithmetic, 2-D, predict output, debug)</td><td>&#9679;</td><td>&#9679;&#9679;</td><td>&#9679;</td><td></td><td></td><td></td><td>&#9679;</td><td></td><td class="r">5</td></tr>
<tr><td class="l">Constructors / destructors (incl. copy, order)</td><td></td><td></td><td></td><td>&#9679;</td><td>&#9679;</td><td>&#9679;</td><td>&#9679;</td><td>&#9679;</td><td class="r">5</td></tr>
<tr><td class="l">Friend function / friend class</td><td></td><td></td><td></td><td>&#9679;</td><td>&#9679;</td><td>&#9679;</td><td>&#9679;</td><td>&#9679;</td><td class="r">5</td></tr>
<tr><td class="l">Inheritance (types, access, order, diamond)</td><td></td><td></td><td></td><td>&#9679;</td><td>&#9679;</td><td>&#9679;</td><td>&#9679;</td><td>&#9679;</td><td class="r">5</td></tr>
<tr><td class="l">Strings (word ops, vowels, palindrome, PIN)</td><td>&#9679;&#9679;</td><td>&#9679;</td><td>&#9679;</td><td></td><td></td><td></td><td></td><td></td><td class="y">4</td></tr>
<tr><td class="l">Functions: by value / by reference / recursion</td><td>&#9679;</td><td>&#9679;</td><td></td><td></td><td></td><td></td><td>&#9679;</td><td>&#9679;</td><td class="y">4</td></tr>
<tr><td class="l">Static data members / functions</td><td></td><td></td><td></td><td>&#9679;</td><td>&#9679;</td><td>&#9679;</td><td>&#9679;</td><td></td><td class="y">4</td></tr>
<tr><td class="l">Storage classes</td><td></td><td>&#9679;</td><td>&#9679;</td><td></td><td></td><td></td><td>&#9679;</td><td></td><td class="y">3</td></tr>
<tr><td class="l">Dynamic memory (malloc, calloc, realloc, free)</td><td></td><td>&#9679;</td><td>&#9679;</td><td></td><td></td><td></td><td>&#9679;</td><td></td><td class="y">3</td></tr>
<tr><td class="l">Structures (array of, nested)</td><td></td><td></td><td></td><td>&#9679;</td><td></td><td></td><td>&#9679;</td><td>&#9679;</td><td class="y">3</td></tr>
<tr><td class="l">Decision/loop billing programs, break/continue</td><td>&#9679;</td><td></td><td>&#9679;</td><td></td><td></td><td></td><td></td><td>&#9679;</td><td class="y">3</td></tr>
<tr><td class="l">Classes, objects, encapsulation, this, inline, const</td><td></td><td></td><td></td><td>&#9679;</td><td></td><td>&#9679;</td><td>&#9679;</td><td></td><td class="y">3</td></tr>
<tr><td class="l">Unions</td><td></td><td></td><td></td><td></td><td>&#9679;</td><td>&#9679;</td><td></td><td></td><td class="b">2</td></tr>
<tr><td class="l">Files (text vs binary, fseek)</td><td></td><td></td><td></td><td></td><td>&#9679;</td><td></td><td></td><td>&#9679;</td><td class="b">2</td></tr>
<tr><td class="l">Function / operator overloading</td><td></td><td></td><td></td><td></td><td></td><td></td><td>&#9679;</td><td></td><td class="b">1</td></tr>
<tr><td class="l">Overriding, virtual functions</td><td></td><td></td><td></td><td></td><td></td><td></td><td>&#9679;</td><td>&#9679;</td><td class="b">2</td></tr>
<tr><td class="l">Exception handling</td><td></td><td></td><td></td><td></td><td></td><td></td><td>&#9679;</td><td>&#9679;</td><td class="b">2</td></tr>
<tr><td class="l">STL (list, set, map, iterators, components)</td><td></td><td></td><td></td><td></td><td></td><td></td><td>&#9679;</td><td>&#9679;</td><td class="b">2</td></tr>
<tr><td class="l">Templates (class template stack)</td><td></td><td></td><td></td><td></td><td></td><td></td><td>&#9679;</td><td></td><td class="b">1</td></tr>
<tr><td class="l">Operator precedence and associativity</td><td></td><td></td><td></td><td></td><td></td><td></td><td>&#9679;</td><td></td><td class="b">1</td></tr>
</table></div>

<svg class="fig" viewBox="0 0 640 300" role="img" aria-label="Bar chart of how many of the eight papers ask each topic">
<text x="10" y="18" font-size="13" class="t-acc">Papers (out of 8) that ask each topic</text>
<g font-size="11">
<text x="200" y="42" text-anchor="end" class="t-mute">arrays</text><rect x="206" y="32" width="360" height="14" rx="3" class="d-red"/><text x="572" y="43">6</text>
<text x="200" y="62" text-anchor="end" class="t-mute">pointers</text><rect x="206" y="52" width="300" height="14" rx="3" class="d-red"/><text x="512" y="63">5</text>
<text x="200" y="82" text-anchor="end" class="t-mute">constructors/destructors</text><rect x="206" y="72" width="300" height="14" rx="3" class="d-red"/><text x="512" y="83">5</text>
<text x="200" y="102" text-anchor="end" class="t-mute">friend</text><rect x="206" y="92" width="300" height="14" rx="3" class="d-red"/><text x="512" y="103">5</text>
<text x="200" y="122" text-anchor="end" class="t-mute">inheritance</text><rect x="206" y="112" width="300" height="14" rx="3" class="d-red"/><text x="512" y="123">5</text>
<text x="200" y="142" text-anchor="end" class="t-mute">strings</text><rect x="206" y="132" width="240" height="14" rx="3" class="d-amber"/><text x="452" y="143">4</text>
<text x="200" y="162" text-anchor="end" class="t-mute">functions/recursion</text><rect x="206" y="152" width="240" height="14" rx="3" class="d-amber"/><text x="452" y="163">4</text>
<text x="200" y="182" text-anchor="end" class="t-mute">static members</text><rect x="206" y="172" width="240" height="14" rx="3" class="d-amber"/><text x="452" y="183">4</text>
<text x="200" y="202" text-anchor="end" class="t-mute">storage classes</text><rect x="206" y="192" width="180" height="14" rx="3" class="d-amber"/><text x="392" y="203">3</text>
<text x="200" y="222" text-anchor="end" class="t-mute">DMA</text><rect x="206" y="212" width="180" height="14" rx="3" class="d-amber"/><text x="392" y="223">3</text>
<text x="200" y="242" text-anchor="end" class="t-mute">structures</text><rect x="206" y="232" width="180" height="14" rx="3" class="d-amber"/><text x="392" y="243">3</text>
<text x="200" y="262" text-anchor="end" class="t-mute">union / files / virtual / exc / STL</text><rect x="206" y="252" width="120" height="14" rx="3" class="d-blue"/><text x="332" y="263">2 each</text>
<text x="200" y="282" text-anchor="end" class="t-mute">templates / overloading / precedence</text><rect x="206" y="272" width="60" height="14" rx="3" class="d-blue"/><text x="272" y="283">1 each</text>
</g></svg>

<div class="box tip"><p class="t">What the table tells you</p>
<ul>
<li><b>CAT-1 is a C programming test.</b> Every CAT-1 had at least three "write a C program for this scenario" questions. Arrays, strings and pointers dominate. Storage classes appeared in two of three CAT-1s as a 10-mark theory question.</li>
<li><b>CAT-2 is half C structs/unions/files, half C++ classes.</b> Friend functions/classes appeared in all three CAT-2s. Constructor/destructor order and static members appeared in all three as well.</li>
<li><b>FAT repeats the CAT topics</b> and adds operator overloading, virtual functions, exceptions, templates and STL. In both FATs the last two questions were from Module 5.</li>
</ul></div>

<h2>4. What kinds of questions are asked</h2>
<p>Counting every main question and lettered part across the eight papers (58 items):</p>
<svg class="fig" viewBox="0 0 640 140" role="img" aria-label="Stacked bar: 39 write-a-program, 13 explain or compare, 4 predict the output or evaluate, 2 debug">
<rect x="20" y="30" width="403" height="40" class="d-green"/><rect x="423" y="30" width="134" height="40" class="d-blue"/><rect x="557" y="30" width="41" height="40" class="d-amber"/><rect x="598" y="30" width="21" height="40" class="d-red"/>
<text x="220" y="55" text-anchor="middle" font-size="13" fill="currentColor">write a program: 39</text>
<text x="490" y="55" text-anchor="middle" font-size="12" fill="currentColor">explain/compare: 13</text>
<text x="20" y="95" font-size="12" class="t-amber">predict output / evaluate expression: 4</text>
<text x="20" y="115" font-size="12" class="t-red">debug / correct the errors: 2</text>
<text x="360" y="95" font-size="12" class="t-green">about two thirds are programs</text>
</svg>
<div class="cards">
<div class="card2 green"><b>Scenario program</b>A story (resort bill, IoT plugs, hospital) hides a standard task: slab billing, array statistics, struct array, class with constructors. Marks are split across the bullets.</div>
<div class="card2 blue"><b>Explain / compare</b>Storage classes, malloc vs calloc, text vs binary files, break vs continue, friend function characteristics, STL components. Always add a small code example: the question usually says "with code".</div>
<div class="card2 amber"><b>Predict the output</b>Pointer arithmetic on arrays, pointer to pointer, strings via pointers. Show a trace table and the reason for each line.</div>
<div class="card2 red"><b>Debug / fix</b>Given code with errors (wrong pointer declarations, missing static definition, private access). List each error, why it is an error, and the corrected line.</div>
<div class="card2 purple"><b>Analyse / evaluate (BL4-5)</b>CAT-2 and FAT often end with "analyse the drawbacks", "evaluate why this order occurs", "justify". These carry 2-3 marks: write 4-6 crisp points.</div>
</div>

<h2>5. How marks are split inside a 10-mark question</h2>
<p>Several papers print the split. This tells you exactly how an examiner marks.</p>
<div class="tw"><table>
<tr><th class="l">Question</th><th class="l">Printed split</th><th class="l">Lesson for you</th></tr>
<tr><td class="l">C1-A1 Q1 temperature array</td><td class="l">4 averages + 3 highest/lowest + 3 threshold</td><td class="l">Each bullet is marked alone: a missing bullet loses exactly its marks.</td></tr>
<tr><td class="l">C1-A1 Q3 word rotation</td><td class="l">3 left rotate + 3 right rotate + 4 display</td><td class="l">Write each operation as its own function and label it.</td></tr>
<tr><td class="l">C2-A1 Q1 e-commerce structs</td><td class="l">2 + 2 + 3 + 3 (last 3 = explain why nested)</td><td class="l">Even program questions end with a theory part: never skip it.</td></tr>
<tr><td class="l">C2-A1 Q3 device ctor/dtor</td><td class="l">2 base class + 2 derived + 6 main, order and explanation</td><td class="l">Most marks go to showing the output order and explaining it.</td></tr>
<tr><td class="l">C2-D2 Q4</td><td class="l">6 (four kinds of objects) + 4 (fix errors)</td><td class="l">Compare in a table: order, lifetime, scope.</td></tr>
<tr><td class="l">FAT-D1 Q1, Q3, Q7</td><td class="l">5 + 5</td><td class="l">Two small programs or one program + one theory.</td></tr>
</table></div>

<div class="box formula"><p class="t">Time budget</p>
<p>CAT: 90 min for 50 marks gives $\frac{90}{50} = 1.8$ minutes per mark, so about 18 minutes per 10-mark question (15 writing + 3 checking). FAT: 180 min for 100 marks is the same 1.8 min per mark. Keep 5-10 minutes at the start to read the whole paper and pick OR-options.</p></div>

<div class="tool"><p class="tt">Exam time planner <span>enter your exam and reading time</span></p>
<div class="row"><label>Exam <select data-x="ex"><option value="90,50,5">CAT (90 min, 50 marks)</option><option value="180,100,10">FAT (180 min, 100 marks)</option></select></label>
<label>Reading time (min) <input data-x="rd" type="number" value="5" min="0" max="30" style="width:5em"></label>
<label>Final check (min) <input data-x="ck" type="number" value="5" min="0" max="30" style="width:5em"></label>
<button type="button" class="btn p" data-x="go">Plan</button></div>
<div class="out" data-x="out"></div></div>

<div class="steps">
<div class="st"><b>Step 1 (first 5 min).</b> Read every question. For FAT, choose 3a/3b, 7a/7b, 9a/9b, 10a/10b now: pick the option whose program you can write without thinking.</div>
<div class="st"><b>Step 2.</b> Start with your strongest 10-marker to build confidence. Number answers exactly as the paper does (Q3 a, Q3 b).</div>
<div class="st"><b>Step 3 (each program).</b> Write a 2-line plan as a comment: data needed, functions, formula. Then headers, struct/class, functions, main.</div>
<div class="st"><b>Step 4.</b> Label each part with the bullet it answers, e.g. <code>/* (2) highest and lowest average */</code>. The examiner hunts for these.</div>
<div class="st"><b>Step 5.</b> Write one sample input and the matching output by hand. Many papers say "show the necessary input and output".</div>
<div class="st"><b>Step 6.</b> For "analyse/explain/evaluate" sub-parts, write 4-6 numbered points, each one line, with keywords (scope, lifetime, encapsulation, runtime binding...).</div>
<div class="st"><b>Step 7 (last 5 min).</b> Check: every program has <code>main()</code> (a C1-D2 instruction says programs without it are invalid), semicolons after class/struct definitions, <code>#include</code>s, static members defined outside the class.</div>
</div>

<h2>6. The theory questions that keep repeating (model answers)</h2>

<h3>6.1 Storage classes (C1-D1 Q2, C1-D2 Q2, FAT-D1 Q1b)</h3>
<div class="tw"><table>
<tr><th>Class</th><th>Keyword</th><th>Storage</th><th>Default value</th><th>Scope</th><th>Lifetime</th></tr>
<tr><td class="b">Automatic</td><td><code>auto</code></td><td>stack</td><td class="r">garbage</td><td>block</td><td>until block ends</td></tr>
<tr><td class="g">Register</td><td><code>register</code></td><td>CPU register (request)</td><td class="r">garbage</td><td>block</td><td>until block ends</td></tr>
<tr><td class="p">Static (local)</td><td><code>static</code></td><td>data segment</td><td class="g">0</td><td>block</td><td>whole program run</td></tr>
<tr><td class="p">Static (global)</td><td><code>static</code></td><td>data segment</td><td class="g">0</td><td>this file only</td><td>whole program run</td></tr>
<tr><td class="y">External</td><td><code>extern</code></td><td>data segment</td><td class="g">0</td><td>all files</td><td>whole program run</td></tr>
</table></div>
<p>Program used in the model answer (compiled and run here):</p>
<pre><code>#include &lt;stdio.h&gt;
int g = 100;                 /* global (extern linkage): whole program, whole run */
void counter(void)
{
    auto int a = 0;          /* auto: created on each call, starts from 0 again */
    static int s = 0;        /* static: initialised once, keeps value between calls */
    register int r = 5;      /* register: request CPU register; &amp;r is not allowed */
    a++; s++;
    printf("auto=%d static=%d register=%d global=%d\n", a, s, r, g++);
}
int main()
{
    extern int g;            /* extern: refers to the global defined above */
    for (int i = 0; i &lt; 3; i++) counter();
    printf("g after calls = %d\n", g);
    return 0;
}</code></pre>
<p>Output:</p>
<pre><code>auto=1 static=1 register=5 global=100
auto=1 static=2 register=5 global=101
auto=1 static=3 register=5 global=102
g after calls = 103</code></pre>
<div class="box warn"><p class="t">How a wrong storage class causes bugs (the "critically analyse" part of C1-D1 Q2)</p>
<ul>
<li><b>auto instead of static</b> for a counter: it restarts from 0 on every call, so a "number of calls" counter always prints 1 (logical error).</li>
<li><b>Forgetting to initialise an auto</b>: it holds garbage, so sums/averages are wrong. Static and global variables start at 0.</li>
<li><b>Returning the address of an auto local</b>: the variable dies when the function returns; the pointer dangles (undefined behaviour).</li>
<li><b>Globals/static everywhere</b>: memory is held for the whole run, functions become non-reentrant and hard to test; any function can change a global.</li>
<li><b>register</b> is only a request; you cannot take <code>&amp;r</code>; overusing it gains nothing on modern compilers.</li>
<li><b>extern</b> without a matching definition gives a linker error ("undefined reference").</li>
</ul></div>

<h3>6.2 malloc() vs calloc() (C1-D1 Q4a)</h3>
<div class="tw"><table>
<tr><th class="l">Point</th><th class="l">malloc()</th><th class="l">calloc()</th></tr>
<tr><td class="l">Prototype</td><td class="l"><code>void *malloc(size_t size);</code></td><td class="l"><code>void *calloc(size_t n, size_t size);</code></td></tr>
<tr><td class="l">Arguments</td><td class="l">one: total bytes</td><td class="l">two: number of blocks, bytes per block</td></tr>
<tr><td class="l">Initial contents</td><td class="l r">indeterminate (garbage)</td><td class="l g">all bits zero</td></tr>
<tr><td class="l">Speed</td><td class="l">slightly faster (no clearing)</td><td class="l">clears memory first</td></tr>
<tr><td class="l">Typical use</td><td class="l">buffer you fill immediately (reading input)</td><td class="l">counters, flags, arrays that must start at 0</td></tr>
<tr><td class="l">Example</td><td class="l"><code>int *a = malloc(n * sizeof(int));</code></td><td class="l"><code>int *c = calloc(n, sizeof(int));</code></td></tr>
<tr><td class="l">Failure</td><td class="l" colspan="2">both return NULL; both are released with <code>free()</code> and resized with <code>realloc()</code></td></tr>
</table></div>

<h3>6.3 Array of pointers vs pointer to an array (C1-D2 Q4a)</h3>
<svg class="fig" viewBox="0 0 640 190" role="img" aria-label="Left: names is an array of three pointers each pointing to a separate string. Right: p is one pointer to a row of 10 chars inside a 3 by 10 array">
<text x="20" y="20" font-size="13" class="t-blue">char *names[3] (array of pointers)</text>
<rect x="20" y="35" width="60" height="28" class="s-blue f-blue" stroke-width="2"/><text x="50" y="54" text-anchor="middle" font-size="11" class="t-blue">names[0]</text>
<rect x="20" y="63" width="60" height="28" class="s-blue f-blue" stroke-width="2"/><text x="50" y="82" text-anchor="middle" font-size="11" class="t-blue">names[1]</text>
<rect x="20" y="91" width="60" height="28" class="s-blue f-blue" stroke-width="2"/><text x="50" y="110" text-anchor="middle" font-size="11" class="t-blue">names[2]</text>
<rect x="150" y="35" width="80" height="22" class="s-gray f-gray"/><text x="190" y="51" text-anchor="middle" font-size="11">"Red"</text>
<rect x="150" y="70" width="100" height="22" class="s-gray f-gray"/><text x="200" y="86" text-anchor="middle" font-size="11">"Green"</text>
<rect x="150" y="105" width="90" height="22" class="s-gray f-gray"/><text x="195" y="121" text-anchor="middle" font-size="11">"Blue"</text>
<line x1="80" y1="49" x2="148" y2="46" class="s-blue" stroke-width="2"/><line x1="80" y1="77" x2="148" y2="81" class="s-blue" stroke-width="2"/><line x1="80" y1="105" x2="148" y2="116" class="s-blue" stroke-width="2"/>
<text x="20" y="150" font-size="11" class="t-mute">3 separate pointers; strings anywhere in memory</text>
<text x="360" y="20" font-size="13" class="t-pink">char (*p)[10] (pointer to an array)</text>
<rect x="360" y="35" width="40" height="28" class="s-pink f-pink" stroke-width="2"/><text x="380" y="54" text-anchor="middle" font-size="12" class="t-pink">p</text>
<rect x="440" y="35" width="180" height="24" class="s-teal f-teal" stroke-width="2"/><text x="530" y="52" text-anchor="middle" font-size="11">arr[0]: C a t \0 ...</text>
<rect x="440" y="59" width="180" height="24" class="s-teal f-teal" stroke-width="2"/><text x="530" y="76" text-anchor="middle" font-size="11">arr[1]: D o g \0 ...</text>
<rect x="440" y="83" width="180" height="24" class="s-teal f-teal" stroke-width="2"/><text x="530" y="100" text-anchor="middle" font-size="11">arr[2]: C o w \0 ...</text>
<line x1="400" y1="49" x2="438" y2="47" class="s-pink" stroke-width="2"/>
<text x="360" y="130" font-size="11" class="t-mute">ONE pointer; p+1 jumps 10 bytes (a whole row)</text>
<text x="360" y="150" font-size="11" class="t-mute">rows contiguous: 3 x 10 = 30 bytes</text>
</svg>
<div class="tw"><table>
<tr><th class="l">Feature</th><th class="l">Array of pointers</th><th class="l">Pointer to an array</th></tr>
<tr><td class="l">Declaration</td><td class="l"><code>int *p[5];</code> ([] binds first)</td><td class="l"><code>int (*p)[5];</code> (brackets force * first)</td></tr>
<tr><td class="l">What it is</td><td class="l">an array of 5 pointers</td><td class="l">one pointer to a whole array of 5 ints</td></tr>
<tr><td class="l">sizeof (64-bit)</td><td class="l">5 x 8 = 40 bytes</td><td class="l">8 bytes</td></tr>
<tr><td class="l">p + 1 moves by</td><td class="l">one pointer (8 bytes)</td><td class="l">one whole array (5 x 4 = 20 bytes)</td></tr>
<tr><td class="l">Memory pointed to</td><td class="l">may be scattered (jagged rows)</td><td class="l">contiguous rows of a 2-D array</td></tr>
<tr><td class="l">Typical use</td><td class="l">list of strings, jagged arrays</td><td class="l">passing / walking a 2-D array</td></tr>
<tr><td class="l">Element access</td><td class="l"><code>*p[i]</code> or <code>p[i][j]</code></td><td class="l"><code>(*p)[j]</code>, <code>p[i][j]</code>, <code>*(*(p+i)+j)</code></td></tr>
</table></div>

<h3>6.4 Text files vs binary files (FAT-D2 Q4)</h3>
<div class="cards">
<div class="card2 blue"><b>Text file</b>Stores characters; numbers are converted to digits (12345 takes 5 bytes). Newline may be translated (\n to \r\n on Windows). Human readable. Modes "r", "w", "a". Functions fprintf, fscanf, fgets, fputs, fgetc.</div>
<div class="card2 purple"><b>Binary file</b>Stores the raw memory bytes (an int is always sizeof(int) bytes). No translation, so faster and exact. Not human readable. Modes "rb", "wb", "ab", "rb+", "wb+". Functions fread, fwrite, fseek, ftell, rewind; supports random access by record.</div>
</div>
<p>Program used in the model answer (writes 3 structures to a binary file, reads them back):</p>
<pre><code>#include &lt;stdio.h&gt;
struct Student { int roll; char name[20]; float cgpa; };
int main()
{
    struct Student out[3] = {{1, "Anu", 8.7f}, {2, "Bala", 9.1f}, {3, "Chitra", 7.9f}}, in;
    FILE *fp = fopen("students.bin", "wb");             /* open for binary write */
    if (fp == NULL) { printf("Cannot open\n"); return 1; }
    fwrite(out, sizeof(struct Student), 3, fp);         /* raw bytes, no conversion */
    fclose(fp);
    fp = fopen("students.bin", "rb");                   /* open for binary read */
    if (fp == NULL) return 1;
    while (fread(&amp;in, sizeof(struct Student), 1, fp) == 1)
        printf("%d %s %.1f\n", in.roll, in.name, in.cgpa);
    fseek(fp, 0, SEEK_END);
    printf("File size = %ld bytes (3 x %zu)\n", ftell(fp), sizeof(struct Student));
    fclose(fp);                                         /* close */
    return 0;
}</code></pre>
<pre><code>1 Anu 8.7
2 Bala 9.1
3 Chitra 7.9
File size = 84 bytes (3 x 28)</code></pre>

<h3>6.5 break vs continue, while vs do-while (FAT-D2 Q1)</h3>
<pre><code>#include &lt;stdio.h&gt;
int main()
{
    printf("break   :");
    for (int i = 1; i &lt;= 6; i++) { if (i == 4) break;    printf(" %d", i); }
    printf("\ncontinue:");
    for (int i = 1; i &lt;= 6; i++) { if (i == 4) continue; printf(" %d", i); }
    int k = 10;
    printf("\nwhile   :");
    while (k &lt; 5) { printf(" %d", k); k++; }        /* condition false: 0 runs */
    k = 10;
    printf("\ndo-while:");
    do { printf(" %d", k); k++; } while (k &lt; 5);    /* body runs once first */
    printf("\n");
    return 0;
}</code></pre>
<pre><code>break   : 1 2 3
continue: 1 2 3 5 6
while   :
do-while: 10</code></pre>
<div class="tw"><table>
<tr><th class="l">break</th><th class="l">continue</th></tr>
<tr><td class="l">leaves the loop (or switch) at once</td><td class="l">skips the rest of this iteration, goes to the next test/update</td></tr>
<tr><td class="l">usable in loops and switch</td><td class="l">usable only in loops</td></tr>
<tr><th class="l">while (entry controlled)</th><th class="l">do-while (exit controlled)</th></tr>
<tr><td class="l">condition tested first; body may run 0 times</td><td class="l">body runs first; always at least once</td></tr>
<tr><td class="l"><code>while (c) { ... }</code> no semicolon</td><td class="l"><code>do { ... } while (c);</code> semicolon needed</td></tr>
</table></div>

<div class="box warn"><p class="t">Common mistakes in exam answers</p>
<ul>
<li>Writing only theory for a "write a program" question, or only code for an "explain" question. Most questions want both.</li>
<li>Not showing input/output when the question says "provide suitable input and output".</li>
<li>Forgetting the last sub-part (explain / analyse / identify the type of inheritance). It is worth 2-3 marks and takes 3 minutes.</li>
<li>Answering both options of an OR question: only one is marked. Write the one you chose clearly: "Q7 (a)".</li>
<li>Using <code>gets()</code> (removed from C11), <code>strrev()</code> (not standard), <code>void main()</code> or <code>conio.h</code>. Use <code>fgets</code>, a manual reverse, <code>int main()</code>.</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">CAT pattern?</div><div class="bk">90 min, 50 marks, 5 x 10, answer all.</div></div>
<div class="flip"><div class="fr">FAT pattern?</div><div class="bk">3 h, 100 marks, 10 x 10, answer all, with either/or choices in some questions.</div></div>
<div class="flip"><div class="fr">Minutes per mark?</div><div class="bk">1.8 (about 18 min per 10-marker).</div></div>
<div class="flip"><div class="fr">Topics in all 3 CAT-2s?</div><div class="bk">Friend functions/classes, constructors/destructors, static members.</div></div>
<div class="flip"><div class="fr">Most common question type?</div><div class="bk">Scenario "write a program" (about two thirds of all items).</div></div>
<div class="flip"><div class="fr">Default value of a static local?</div><div class="bk">0, initialised once, keeps value between calls.</div></div>
<div class="flip"><div class="fr">int (*p)[5] vs int *p[5]?</div><div class="bk">First: one pointer to an array of 5. Second: array of 5 pointers.</div></div>
<div class="flip"><div class="fr">calloc vs malloc initial value?</div><div class="bk">calloc zero-fills; malloc leaves garbage.</div></div>
<div class="flip"><div class="fr">FAT Module 5 share?</div><div class="bk">In both FATs, questions 8-10 covered STL, exceptions and templates (plus virtual in D2).</div></div>
</div>
`,
  quiz: [
    {q: 'How many marks and minutes does a BACSE104 CAT carry?', o: ['50 marks, 90 minutes', '50 marks, 60 minutes', '100 marks, 90 minutes', '60 marks, 120 minutes'], a: 0, w: 'All three CAT-1 and three CAT-2 papers say 90 minutes, maximum 50 marks, 5 questions of 10 marks.'},
    {q: 'The FAT has 10 questions of 10 marks in 3 hours. Roughly how long should one question take?', o: ['10 minutes', '18 minutes', '25 minutes', '30 minutes'], a: 1, w: '180 minutes / 100 marks = 1.8 minutes per mark, so 18 minutes per 10-mark question (keep a few minutes for reading).'},
    {q: 'Which topic appeared in all three CAT-2 papers?', o: ['Templates', 'Friend functions / friend classes', 'Exception handling', 'Function pointers'], a: 1, w: 'C2-A1 Q2, C2-D2 Q3 and C2-E1 Q4 all ask about friend functions and friend classes. Templates and exceptions are FAT (Module 5) topics.'},
    {q: 'Which of these is NOT in CAT-1 scope?', o: ['Storage classes', 'malloc and calloc', 'Inheritance', 'String operations'], a: 2, w: 'CAT-1 covers Module 1 and Module 2 up to pointers/DMA. Inheritance is Module 4: CAT-2 and FAT.'},
    {q: 'In an "either/or" FAT question (7a OR 7b), what happens if you answer both?', o: ['Both are marked and averaged', 'Only one is evaluated, so the extra time is wasted', 'You get bonus marks', 'The higher one is doubled'], a: 1, w: 'Only one option is evaluated. Choose early and write that one well.'},
    {q: 'C2-A1 Q3 (constructors/destructors in inheritance) split 10 marks as 2 + 2 + 6. Where are the 6 marks?', o: ['Writing the base class', 'Writing the two derived classes', 'main(): creating objects, showing and explaining the call order', 'Drawing a UML diagram'], a: 2, w: 'The printed split gives 6 marks to main(), the observed order and the explanation of why constructors run base-first and destructors run in reverse.'},
    {q: 'Which declaration is a pointer to an array of 10 chars?', o: ['char *p[10];', 'char (*p)[10];', 'char p*[10];', 'char *(p[10]);'], a: 1, w: 'Brackets make * bind to p first: p is a pointer, to an array of 10 char. char *p[10] (and char *(p[10])) is an array of 10 pointers.'},
    {q: 'A static local variable that is not initialised starts with which value?', o: ['Garbage', '0', '1', 'It must be initialised or the program will not compile'], a: 1, w: 'Static (and global/extern) variables live in the data segment and are zero-initialised once. Only auto/register locals start with garbage.'},
    {q: 'Which statement about calloc() is correct?', o: ['It takes one argument: total bytes', 'It sets all allocated bytes to zero', 'Memory from calloc must be released with delete', 'It never returns NULL'], a: 1, w: 'calloc(n, size) allocates n * size bytes and zero-fills them. It returns NULL on failure and memory is released with free().'},
    {q: String.raw`What does this print?<pre><code>#include &lt;stdio.h&gt;
int main()
{
    printf("break   :");
    for (int i = 1; i &lt;= 6; i++) { if (i == 4) break;    printf(" %d", i); }
    printf("\ncontinue:");
    for (int i = 1; i &lt;= 6; i++) { if (i == 4) continue; printf(" %d", i); }
    int k = 10;
    printf("\nwhile   :");
    while (k &lt; 5) { printf(" %d", k); k++; }        /* condition false: 0 runs */
    k = 10;
    printf("\ndo-while:");
    do { printf(" %d", k); k++; } while (k &lt; 5);    /* body runs once first */
    printf("\n");
    return 0;
}</code></pre>`, o: ['break : 1 2 3 / continue: 1 2 3 5 6 / while : / do-while: 10', 'break : 1 2 3 4 / continue: 1 2 3 5 6 / while : 10 / do-while: 10', 'break : 1 2 3 / continue: 1 2 3 / while : / do-while:', 'break : 1 2 3 / continue: 4 / while : 10 / do-while: 10'], a: 0, w: 'break stops at i = 4 (prints 1 2 3); continue skips only 4; the while test 10 < 5 is false so the body never runs; the do-while body runs once and prints 10 before testing.'},
    {q: 'Which function is the right choice for reading a line with spaces in modern C (C11)?', o: ['gets(s)', 'scanf("%s", s)', 'fgets(s, sizeof s, stdin)', 'getch()'], a: 2, w: 'gets() was removed in C11 because it cannot limit input size. scanf("%s") stops at a space. fgets reads a whole line safely (it keeps the newline).'},
    {q: 'Roughly what fraction of all items in the eight papers were "write a program" questions?', o: ['About one tenth', 'About one third', 'About two thirds', 'All of them'], a: 2, w: '39 of 58 items (main questions and lettered parts) asked for a program: about two thirds. Theory/compare was 13, predict output 4, debugging 2.'}
  ],
  exam: [
    {q: 'List the different storage classes in C. Critically analyse how the choice of storage class affects lifetime, scope, initialisation, memory allocation and performance. Show with code how a wrong choice causes logical errors or waste. (C1-D1 Q2; similar C1-D2 Q2, FAT-D1 Q1b)', m: 10, ans: String.raw`<p><b>1. The four classes (2 marks):</b> auto, register, static, extern. Give the table: storage (stack / register / data segment), default value (garbage / garbage / 0 / 0), scope (block / block / block or file / program), lifetime (block / block / whole run / whole run).</p>
<p><b>2. Code (3 marks):</b></p><pre><code>#include &lt;stdio.h&gt;
int g = 100;                 /* global (extern linkage): whole program, whole run */
void counter(void)
{
    auto int a = 0;          /* auto: created on each call, starts from 0 again */
    static int s = 0;        /* static: initialised once, keeps value between calls */
    register int r = 5;      /* register: request CPU register; &amp;r is not allowed */
    a++; s++;
    printf("auto=%d static=%d register=%d global=%d\n", a, s, r, g++);
}
int main()
{
    extern int g;            /* extern: refers to the global defined above */
    for (int i = 0; i &lt; 3; i++) counter();
    printf("g after calls = %d\n", g);
    return 0;
}</code></pre><p>Output:</p><pre><code>auto=1 static=1 register=5 global=100
auto=1 static=2 register=5 global=101
auto=1 static=3 register=5 global=102
g after calls = 103</code></pre>
<p><b>3. Analysis (5 marks):</b> auto counter resets (always 1) so a call counter written with auto is a logical error; static keeps 3 values across calls; global g is visible and modifiable everywhere (hidden coupling). Uninitialised auto gives garbage sums. Returning the address of an auto local creates a dangling pointer. Static/global memory stays allocated for the whole run (waste if only needed briefly) and makes functions non-reentrant. register cannot have its address taken and is only a hint. extern without definition: linker error.</p>
<p class="t-mute">Marking: 2 list + table, 3 code with output, 5 analysis points (1 each).</p>`},
    {q: 'Compare malloc() and calloc() with respect to syntax, memory initialisation and usage. (C1-D1 Q4a)', m: 5, ans: String.raw`<p>Syntax: <code>void *malloc(size_t bytes)</code> vs <code>void *calloc(size_t n, size_t size)</code>. Initialisation: malloc leaves contents indeterminate; calloc zero-fills. Speed: malloc slightly faster. Use: malloc when you immediately overwrite (reading input), calloc for counters/flags/arrays that must start at 0. Both return NULL on failure, both are freed with free().</p><pre><code>int *a = (int *)malloc(n * sizeof(int));   /* garbage */
int *c = (int *)calloc(n, sizeof(int));    /* all 0   */</code></pre><p class="t-mute">Marking: 1 syntax, 2 initialisation, 1 usage, 1 example.</p>`},
    {q: 'Distinguish array of pointers and pointer to an array with conceptual points and syntax. (C1-D2 Q4a)', m: 4, ans: String.raw`<p><code>int *p[5]</code>: array of 5 pointers ([] has higher precedence than *), 5 separate addresses, memory pointed to may be scattered, used for lists of strings/jagged arrays, p[i] is a pointer. <code>int (*p)[5]</code>: one pointer to a whole array of 5 ints, p+1 skips 20 bytes (one row), used to walk 2-D arrays, (*p)[i] is an element. sizeof: 40 vs 8 bytes on a 64-bit machine.</p><p class="t-mute">Marking: 1 per correct contrast (4).</p>`},
    {q: 'Compare text files and binary files in C. Demonstrate how to open, read and close a binary file with syntax and an example. (FAT-D2 Q4)', m: 10, ans: String.raw`<p><b>Comparison (4 marks):</b> text stores characters (numbers converted to digits), may translate newlines, readable, uses fprintf/fscanf/fgets; binary stores raw bytes of memory, no translation, exact and compact for numbers, not readable, uses fread/fwrite and allows random access with fseek/ftell. Modes: "r","w","a" vs "rb","wb","ab","rb+".</p><p><b>Syntax (2 marks):</b> <code>FILE *fp = fopen("name.bin", "rb");</code>, <code>size_t fread(void *ptr, size_t size, size_t n, FILE *fp);</code>, <code>fclose(fp);</code></p><p><b>Program (4 marks):</b></p><pre><code>#include &lt;stdio.h&gt;
struct Student { int roll; char name[20]; float cgpa; };
int main()
{
    struct Student out[3] = {{1, "Anu", 8.7f}, {2, "Bala", 9.1f}, {3, "Chitra", 7.9f}}, in;
    FILE *fp = fopen("students.bin", "wb");             /* open for binary write */
    if (fp == NULL) { printf("Cannot open\n"); return 1; }
    fwrite(out, sizeof(struct Student), 3, fp);         /* raw bytes, no conversion */
    fclose(fp);
    fp = fopen("students.bin", "rb");                   /* open for binary read */
    if (fp == NULL) return 1;
    while (fread(&amp;in, sizeof(struct Student), 1, fp) == 1)
        printf("%d %s %.1f\n", in.roll, in.name, in.cgpa);
    fseek(fp, 0, SEEK_END);
    printf("File size = %ld bytes (3 x %zu)\n", ftell(fp), sizeof(struct Student));
    fclose(fp);                                         /* close */
    return 0;
}</code></pre><pre><code>1 Anu 8.7
2 Bala 9.1
3 Chitra 7.9
File size = 84 bytes (3 x 28)</code></pre><p>The file is exactly 3 x sizeof(struct Student) bytes: binary I/O writes the in-memory bytes (including padding).</p>`},
    {q: 'Compare (a) break and continue (b) while and do-while, with sample code. (FAT-D2 Q1)', m: 10, ans: String.raw`<pre><code>#include &lt;stdio.h&gt;
int main()
{
    printf("break   :");
    for (int i = 1; i &lt;= 6; i++) { if (i == 4) break;    printf(" %d", i); }
    printf("\ncontinue:");
    for (int i = 1; i &lt;= 6; i++) { if (i == 4) continue; printf(" %d", i); }
    int k = 10;
    printf("\nwhile   :");
    while (k &lt; 5) { printf(" %d", k); k++; }        /* condition false: 0 runs */
    k = 10;
    printf("\ndo-while:");
    do { printf(" %d", k); k++; } while (k &lt; 5);    /* body runs once first */
    printf("\n");
    return 0;
}</code></pre><pre><code>break   : 1 2 3
continue: 1 2 3 5 6
while   :
do-while: 10</code></pre><p>(a) break exits the loop/switch immediately; continue skips to the next iteration; continue is loop-only. (b) while is entry-controlled (0 or more runs), do-while is exit-controlled (at least one run) and ends with a semicolon. The output shows the difference: with k = 10 the while body never runs, the do-while prints 10 once.</p><p class="t-mute">Marking: 5 + 5 (2 definitions, 2 code, 1 output each).</p>`},
    {q: 'Explain operator precedence and associativity and evaluate int result = 10 + 5 * 2 - 8 / 4 + 6 % 4; (FAT-D1 Q1a)', m: 5, ans: String.raw`<p>Precedence decides which operator is applied first; associativity decides the order among operators of the same precedence (left to right for * / % and + -, right to left for = and unary operators).</p><ol><li>* / % first, left to right: 5 * 2 = 10, 8 / 4 = 2 (integer division), 6 % 4 = 2.</li><li>Expression becomes 10 + 10 - 2 + 2.</li><li>+ and - left to right: 20 - 2 + 2 = 20.</li></ol><pre><code>#include &lt;stdio.h&gt;
int main()
{
    int result = 10 + 5 * 2 - 8 / 4 + 6 % 4;
    printf("result = %d\n", result);
    printf("8 / 4 * 2 = %d, 8 / (4 * 2) = %d\n", 8 / 4 * 2, 8 / (4 * 2));
    int a, b, c;
    a = b = c = 7;                 /* = is right-to-left */
    printf("a=%d b=%d c=%d\n", a, b, c);
    return 0;
}</code></pre><pre><code>result = 20
8 / 4 * 2 = 4, 8 / (4 * 2) = 1
a=7 b=7 c=7</code></pre><p class="t-mute">Marking: 2 definitions, 3 evaluation steps.</p>`}
  ],
  init: function (root) {
    var ex = root.querySelector('[data-x=ex]'), rd = root.querySelector('[data-x=rd]'), ck = root.querySelector('[data-x=ck]'), out = root.querySelector('[data-x=out]');
    function plan() {
      var v = ex.value.split(','), T = +v[0], M = +v[1], Q = +v[2];
      var r = Math.max(0, +rd.value || 0), c = Math.max(0, +ck.value || 0);
      var work = T - r - c;
      if (work <= 0) { out.textContent = 'Reading + checking time leaves no time to write.'; return; }
      var per = work / Q, h = '<p>Writing time ' + work + ' min, so <b>' + per.toFixed(1) + ' min per 10-mark question</b> (' + (work / M).toFixed(2) + ' min per mark).</p><p>';
      var t = r;
      for (var i = 1; i <= Q; i++) { var a = Math.round(t), b = Math.round(t + per); h += '<span class="tag ' + (i % 2 ? 'blue' : 'green') + '">Q' + i + ': ' + a + '-' + b + ' min</span> '; t += per; }
      h += '<span class="tag amber">check: ' + (T - c) + '-' + T + ' min</span></p>';
      out.innerHTML = h;
    }
    root.querySelector('[data-x=go]').addEventListener('click', plan);
    plan();
  }
});

COURSE.lessons.push({
  id: 'm6-2',
  mod: 6,
  title: 'Real CAT-1 questions solved (plus the C parts of CAT-2)',
  min: 75,
  hy: true,
  html: String.raw`
<p class="lead">Every C question from the three CAT-1 papers (Chennai A1, Vellore D1, Vellore D2) and the C questions of the three CAT-2 papers (structures, unions, files), solved. Every program here was compiled with gcc and run; the outputs shown are the real outputs.</p>

<div class="box note"><p class="t">How to use this lesson</p><p>Read the question, close your eyes for two minutes and plan it, then open the solution. The pink boxes tell you which paper each question is from. Section A is predict-the-output (fast marks if you can trace pointers), Section B is CAT-1 programs, Section C is the C part of CAT-2.</p></div>

<h2>Section A. Predict the output and debugging</h2>

<div class="box exam"><p class="t">Asked in CAT-1 D1 2025-26, Q4(b) (5 marks)</p>
<p>Determine the exact output, then explain and differentiate <code>*(p + 2)</code>, <code>*(p) + 2</code>, <code>*p++</code> and <code>*p - 2</code> with respect to pointer arithmetic, operator precedence and value evaluation. The array is <code>int a[5] = {10, 20, 30, 40, 50}; int *p = a;</code></p></div>
<svg class="fig" viewBox="0 0 640 170" role="img" aria-label="Memory: array a of five ints at consecutive addresses; p first points to a[0], after p++ it points to a[1]">
<text x="20" y="20" font-size="13" class="t-acc">int a[5] in memory (4 bytes each)</text>
<g font-size="12">
<rect x="120" y="50" width="90" height="36" class="s-blue f-blue" stroke-width="2"/><text x="165" y="73" text-anchor="middle" class="t-blue">10</text>
<rect x="210" y="50" width="90" height="36" class="s-blue f-blue" stroke-width="2"/><text x="255" y="73" text-anchor="middle" class="t-blue">20</text>
<rect x="300" y="50" width="90" height="36" class="s-green f-green" stroke-width="2"/><text x="345" y="73" text-anchor="middle" class="t-green">30</text>
<rect x="390" y="50" width="90" height="36" class="s-blue f-blue" stroke-width="2"/><text x="435" y="73" text-anchor="middle" class="t-blue">40</text>
<rect x="480" y="50" width="90" height="36" class="s-blue f-blue" stroke-width="2"/><text x="525" y="73" text-anchor="middle" class="t-blue">50</text>
<text x="165" y="104" text-anchor="middle" class="t-mute">a[0] 1000</text><text x="255" y="104" text-anchor="middle" class="t-mute">a[1] 1004</text><text x="345" y="104" text-anchor="middle" class="t-mute">a[2] 1008</text><text x="435" y="104" text-anchor="middle" class="t-mute">a[3] 1012</text><text x="525" y="104" text-anchor="middle" class="t-mute">a[4] 1016</text>
<rect x="20" y="50" width="60" height="36" rx="6" class="s-amber f-amber" stroke-width="2"/><text x="50" y="73" text-anchor="middle" class="t-amber">p</text>
<path d="M80 62 Q100 40 140 50" fill="none" class="s-amber" stroke-width="2"/>
<path d="M60 86 Q140 150 250 88" fill="none" class="s-red" stroke-width="2" stroke-dasharray="5 4"/>
<text x="150" y="150" class="t-red">after p++ : p = 1004</text>
<text x="345" y="40" text-anchor="middle" class="t-green">*(p+2)</text>
</g></svg>
<div class="wex"><p class="lab">Worked solution (from your CAT-1 D1 paper)</p>
<p class="q">The paper's last line is <code>printf("*p-2 =%d\n", p-2);</code>, which passes a pointer to %d (a typo: the key intends <code>*p - 2</code>). The corrected program and its real output:</p>
<pre><code>#include &lt;stdio.h&gt;
int main() {
    int a[5] = {10, 20, 30, 40, 50};
    int *p = a;
    printf("*(p + 2) = %d\n", *(p + 2));
    printf("*(p) + 2 = %d\n", *(p) + 2);
    printf("*p++ = %d\n", *p++);
    printf("*p - 2 = %d\n", *p - 2);   /* paper prints p-2 with %d: fixed to *p - 2 */
    return 0;
}</code></pre>
<pre><code>*(p + 2) = 30
*(p) + 2 = 12
*p++ = 10
*p - 2 = 18</code></pre>
<p class="sol">Solution</p>
<ol>
<li><code>*(p + 2)</code>: brackets first, so p + 2 is the address 2 ints ahead (1000 + 2 x 4 = 1008), then * reads a[2] = 30. Pointer arithmetic scales by sizeof(int).</li>
<li><code>*(p) + 2</code>: * has higher precedence than binary +, so read a[0] = 10 and add 2 = 12. No pointer moves; this is value arithmetic.</li>
<li><code>*p++</code>: postfix ++ binds tighter than *, so it is *(p++): the old p is used (value 10) and afterwards p moves to a[1]. Side effect: p changes.</li>
<li><code>*p - 2</code>: p now points to a[1] = 20, so 20 - 2 = 18. (If you literally print <code>p - 2</code> with %d you pass an address to %d: undefined behaviour, and gcc warns.)</li>
</ol>
<p class="ans">Answer: 30, 12, 10, 18. Key idea: brackets change what * applies to; postfix ++ changes the pointer after its value is used.</p></div>

<div class="tool"><p class="tt">Pointer expression explorer <span>a = {10,20,30,40,50}, p = a (fresh each time)</span></p>
<div class="row"><select data-x="pe">
<option value="0">*p</option><option value="1">*(p+2)</option><option value="2">*p+2</option><option value="3">*p++</option><option value="4">*++p</option><option value="5">++*p</option><option value="6">(*p)++</option><option value="7">p[3]</option><option value="8">*(a+4)</option><option value="9">*p-2</option><option value="10">*(p+1)+1</option><option value="11">3[p]</option></select>
<button type="button" class="btn p" data-x="pgo">Evaluate</button></div>
<div class="out" data-x="pout"></div></div>

<div class="box exam"><p class="t">Asked in CAT-1 A1 Chennai 2026, Q5(b) (5 marks)</p><p>Predict the output and justify.</p></div>
<pre><code>#include &lt;stdio.h&gt;
int main()
{
    static int a[] = {0, 1, 2, 3, 4};
    int *p[] = {a, a + 1, a + 2, a + 3, a + 4};
    int **ptr = p;
    ptr++;
    printf("\n %d %d %d", (int)(ptr - p), (int)(*ptr - a), **ptr);
    *ptr++;
    printf("\n %d %d %d", (int)(ptr - p), (int)(*ptr - a), **ptr);
    *++ptr;
    printf("\n %d %d %d", (int)(ptr - p), (int)(*ptr - a), **ptr);
    ++*ptr;
    printf("\n %d %d %d\n", (int)(ptr - p), (int)(*ptr - a), **ptr);
    return 0;
}</code></pre>
<p>(The paper prints <code>ptr - p</code> directly with %d; we cast to int so the type matches. The values are the same.)</p>
<svg class="fig" viewBox="0 0 640 200" role="img" aria-label="Three levels: array a of 0 to 4, array p of five pointers each to one element of a, ptr pointing into p">
<g font-size="12">
<text x="10" y="40" class="t-blue">a[]</text>
<rect x="60" y="22" width="60" height="28" class="s-blue f-blue"/><text x="90" y="41" text-anchor="middle">0</text>
<rect x="120" y="22" width="60" height="28" class="s-blue f-blue"/><text x="150" y="41" text-anchor="middle">1</text>
<rect x="180" y="22" width="60" height="28" class="s-blue f-blue"/><text x="210" y="41" text-anchor="middle">2</text>
<rect x="240" y="22" width="60" height="28" class="s-blue f-blue"/><text x="270" y="41" text-anchor="middle">3</text>
<rect x="300" y="22" width="60" height="28" class="s-blue f-blue"/><text x="330" y="41" text-anchor="middle">4</text>
<text x="10" y="120" class="t-teal">p[]</text>
<rect x="60" y="100" width="60" height="28" class="s-teal f-teal"/><text x="90" y="119" text-anchor="middle">a</text>
<rect x="120" y="100" width="60" height="28" class="s-teal f-teal"/><text x="150" y="119" text-anchor="middle">a+1</text>
<rect x="180" y="100" width="60" height="28" class="s-teal f-teal"/><text x="210" y="119" text-anchor="middle">a+2</text>
<rect x="240" y="100" width="60" height="28" class="s-red f-red" stroke-width="2"/><text x="270" y="119" text-anchor="middle" class="t-red">a+4</text>
<rect x="300" y="100" width="60" height="28" class="s-teal f-teal"/><text x="330" y="119" text-anchor="middle">a+4</text>
<line x1="90" y1="100" x2="90" y2="52" class="s-teal"/><line x1="150" y1="100" x2="150" y2="52" class="s-teal"/><line x1="210" y1="100" x2="210" y2="52" class="s-teal"/><line x1="270" y1="100" x2="330" y2="52" class="s-red" stroke-width="2"/><line x1="330" y1="100" x2="330" y2="52" class="s-teal"/>
<text x="10" y="180" class="t-amber">ptr</text>
<rect x="60" y="162" width="60" height="28" rx="6" class="s-amber f-amber" stroke-width="2"/><text x="90" y="181" text-anchor="middle" class="t-amber">p+3</text>
<line x1="120" y1="168" x2="268" y2="130" class="s-amber" stroke-width="2"/>
<text x="390" y="40" class="t-mute">a: the data</text>
<text x="390" y="119" class="t-mute">p: pointers into a</text>
<text x="390" y="140" class="t-red">p[3] changed by ++*ptr</text>
<text x="390" y="181" class="t-mute">ptr: final state (p+3)</text>
</g></svg>
<div class="steps">
<div class="st"><b>Start:</b> ptr = p (points at p[0]). <code>ptr++</code> makes ptr = p+1. Print: ptr-p = 1, *ptr - a = (a+1) - a = 1, **ptr = a[1] = 1. Line: <b>1 1 1</b></div>
<div class="st"><b><code>*ptr++</code>:</b> postfix ++ binds first, so ptr moves to p+2 (the * value is thrown away). Print: 2, (a+2)-a = 2, a[2] = 2. Line: <b>2 2 2</b></div>
<div class="st"><b><code>*++ptr</code>:</b> pre-increment ptr to p+3, then * (value unused). Print: 3, 3, a[3] = 3. Line: <b>3 3 3</b></div>
<div class="st"><b><code>++*ptr</code>:</b> * first gives p[3]; ++ changes p[3] itself from a+3 to a+4. ptr stays p+3. Print: ptr-p = 3, *ptr - a = 4, **ptr = a[4] = 4. Line: <b>3 4 4</b></div>
</div>
<p>Real output (the first printf starts with \n, so there is a blank first line):</p>
<pre><code>
 1 1 1
 2 2 2
 3 3 3
 3 4 4</code></pre>
<div class="box tip"><p class="t">The rule that solves all such questions</p><p>Unary operators (* ++ --) associate right to left. So <code>*ptr++</code> = <code>*(ptr++)</code>, <code>*++ptr</code> = <code>*(++ptr)</code>, <code>++*ptr</code> = <code>++(*ptr)</code>. Ask each time: does this change the pointer, or the thing it points at?</p></div>

<div class="box exam"><p class="t">Asked in CAT-1 A1 Chennai 2026, Q5(a) (5 marks)</p><p>Predict the output for the input <code>mouse track virtual</code>, given <code>char *q; int j;</code> then three loops: <code>scanf("%s", (q + j))</code>, <code>printf("%c", *(q + j))</code>, <code>printf("%s", (q + j))</code> for j = 0, 1, 2.</p></div>
<div class="box danger"><p class="t">Paper check</p><p>As printed, <code>q</code> is an uninitialised pointer, so scanf writes to a random address: undefined behaviour (usually a segmentation fault). Say this first in the exam; it earns marks. The intended answer assumes q points to a large enough buffer. With <code>char buf[50]; char *q = buf;</code> the program runs as below.</p></div>
<pre><code>#include &lt;stdio.h&gt;
int main()
{
    char buf[50];      /* the paper uses an uninitialised char *q: see note */
    char *q = buf;
    int j;
    for (j = 0; j &lt; 3; j++)
        scanf("%s", (q + j));
    for (j = 0; j &lt; 3; j++)
        printf("%c", *(q + j));
    for (j = 0; j &lt; 3; j++)
        printf("%s", (q + j));
    printf("\n");
    return 0;
}</code></pre>
<svg class="fig" viewBox="0 0 640 170" role="img" aria-label="Buffer after three overlapping scanf calls: m t v i r t u a l backslash 0">
<g font-size="13">
<text x="10" y="30" class="t-mute">after scanf(q+0): </text>
<text x="10" y="70" class="t-mute">after scanf(q+1): </text>
<text x="10" y="110" class="t-mute">after scanf(q+2): </text>
<text x="160" y="30" class="t-blue">m o u s e \0</text>
<text x="160" y="70"><tspan class="t-blue">m</tspan> <tspan class="t-teal">t r a c k \0</tspan></text>
<text x="160" y="110"><tspan class="t-blue">m</tspan> <tspan class="t-teal">t</tspan> <tspan class="t-pink">v i r t u a l \0</tspan></text>
<text x="10" y="150" class="t-acc">q[0]='m', q[1]='t', q[2]='v'; strings at q, q+1, q+2: "mtvirtual", "tvirtual", "virtual"</text>
</g></svg>
<p>Real output:</p>
<pre><code>mtvmtvirtualtvirtualvirtual</code></pre>
<p>So the answer is <code>mtv</code> followed by <code>mtvirtual</code>, <code>tvirtual</code>, <code>virtual</code> printed without spaces. Each scanf starts one character later and overwrites the tail of the previous word.</p>

<div class="box exam"><p class="t">Asked in CAT-1 D2 2025-26, Q4(b) (6 marks)</p><p>Debug the code (array of pointers and pointer to an array) so the output lists Red, Green, Blue and then Cat, Dog, Cow.</p></div>
<pre><code>char *names= {"Red", "Green", "Blue"};   //Line 1
char arr[3][10] = {"Cat", "Dog", "Cow"};  //Line 2
char *p[10] = arr;                        //Line 3
...  printf("%s\n", *names);              //Line 4
...  printf("%s\n", *p[i]);               //Line 5</code></pre>
<div class="tw"><table>
<tr><th>Line</th><th class="l">Error</th><th class="l">Fix</th></tr>
<tr><td>1</td><td class="l r">names is one char pointer but is given 3 strings</td><td class="l g"><code>char *names[] = {"Red", "Green", "Blue"};</code></td></tr>
<tr><td>3</td><td class="l r">p is an array of 10 pointers; an array cannot be initialised from arr</td><td class="l g"><code>char (*p)[10] = arr;</code> pointer to a row of 10 chars</td></tr>
<tr><td>4</td><td class="l r">*names is always names[0]: prints Red 3 times</td><td class="l g"><code>names[i]</code></td></tr>
<tr><td>5</td><td class="l r">*p[i] is a single char, but %s needs an address</td><td class="l g"><code>p[i]</code> (row i)</td></tr>
</table></div>
<pre><code>#include &lt;stdio.h&gt;
int main() {
    char *names[] = {"Red", "Green", "Blue"};   /* Line 1: array of pointers   */
    char arr[3][10] = {"Cat", "Dog", "Cow"};    /* Line 2                      */
    char (*p)[10] = arr;                        /* Line 3: pointer to char[10] */
    printf("Array of Pointers Output:\n");
    for (int i = 0; i &lt; 3; i++)
        printf("%s\n", names[i]);               /* Line 4 */
    printf("\nPointer to Array Output:\n");
    for (int i = 0; i &lt; 3; i++)
        printf("%s\n", p[i]);                   /* Line 5 */
    return 0;
}</code></pre>
<pre><code>Array of Pointers Output:
Red
Green
Blue

Pointer to Array Output:
Cat
Dog
Cow</code></pre>

<h2>Section B. CAT-1 program questions</h2>

<div class="box exam"><p class="t">Asked in CAT-1 A1 Chennai 2026, Q1 (10 marks: 4 + 3 + 3)</p><p>Daily maximum temperatures of N cities are in a 2-D array: row = city ID, columns = Sunday to Saturday. (1) Average weekly temperature for each city. (2) City ID(s) with the highest and lowest average. (3) Read a threshold and show city IDs with average greater than or equal to it.</p></div>
<div class="wex"><p class="lab">Worked solution</p>
<ol><li>Store t[N][7]; one pass computes each row sum / 7 into avg[].</li><li>Find hi and lo in avg[], then print every index equal to hi (ties!) and to lo. "City ID(s)" in the question hints at ties.</li><li>Print indices with avg[i] &gt;= threshold.</li></ol>
<pre><code>#include &lt;stdio.h&gt;
int main()
{
    int n;
    float t[20][7], avg[20], th, hi, lo;
    printf("Enter number of cities: ");
    scanf("%d", &amp;n);
    for (int i = 0; i &lt; n; i++) {
        float sum = 0;
        printf("City %d (Sun..Sat): ", i);
        for (int j = 0; j &lt; 7; j++) { scanf("%f", &amp;t[i][j]); sum += t[i][j]; }
        avg[i] = sum / 7;                              /* part 1 */
    }
    printf("\n");
    for (int i = 0; i &lt; n; i++) printf("City %d average = %.2f\n", i, avg[i]);
    hi = lo = avg[0];                                  /* part 2 */
    for (int i = 1; i &lt; n; i++) {
        if (avg[i] &gt; hi) hi = avg[i];
        if (avg[i] &lt; lo) lo = avg[i];
    }
    printf("Highest average city ID(s):");
    for (int i = 0; i &lt; n; i++) if (avg[i] == hi) printf(" %d", i);
    printf("\nLowest average city ID(s):");
    for (int i = 0; i &lt; n; i++) if (avg[i] == lo) printf(" %d", i);
    printf("\nEnter threshold: ");                     /* part 3 */
    scanf("%f", &amp;th);
    printf("\nCities with average &gt;= %.2f:", th);
    for (int i = 0; i &lt; n; i++) if (avg[i] &gt;= th) printf(" %d", i);
    printf("\n");
    return 0;
}</code></pre>
<p>Input used:</p><pre><code>3
30 31 32 33 34 35 36
28 28 29 29 30 30 31
36 35 34 33 32 31 30
32</code></pre><p>Output:</p><pre><code>Enter number of cities: City 0 (Sun..Sat): City 1 (Sun..Sat): City 2 (Sun..Sat): 
City 0 average = 33.00
City 1 average = 29.29
City 2 average = 33.00
Highest average city ID(s): 0 2
Lowest average city ID(s): 1
Enter threshold: 
Cities with average &gt;= 32.00: 0 2</code></pre>
<p class="ans">Cities 0 and 2 tie on 33.00, which is why the program prints all matching IDs.</p></div>

<div class="box exam"><p class="t">Asked in CAT-1 A1 Chennai 2026, Q2 (10 marks)</p><p>Use a recursive function to validate a PIN: only digits 0-9, at least four digits, at least one even and one odd digit, not a palindrome.</p></div>
<div class="wex"><p class="lab">Worked solution</p>
<ol><li>Read the PIN as a string (a number would lose leading zeros, e.g. 0427).</li><li>Recursive scan(s, i): base case at '\0'; otherwise reject a non-digit, count even/odd through pointers, recurse on i + 1.</li><li>Recursive isPalin(s, l, r): base case l &gt;= r; compare ends and recurse inward.</li><li>Check the rules in order and print the first failure.</li></ol>
<pre><code>#include &lt;stdio.h&gt;
#include &lt;string.h&gt;
/* recursively scan s[i..]: returns 0 if a non-digit is found, counts even/odd digits */
int scan(const char *s, int i, int *even, int *odd)
{
    if (s[i] == '\0') return 1;                         /* base case */
    if (s[i] &lt; '0' || s[i] &gt; '9') return 0;
    if ((s[i] - '0') % 2 == 0) (*even)++; else (*odd)++;
    return scan(s, i + 1, even, odd);                    /* recursive call */
}
int isPalin(const char *s, int l, int r)                 /* recursive palindrome test */
{
    if (l &gt;= r) return 1;
    if (s[l] != s[r]) return 0;
    return isPalin(s, l + 1, r - 1);
}
int main()
{
    char pin[50];
    int even = 0, odd = 0;
    printf("Enter PIN: ");
    scanf("%49s", pin);
    int len = strlen(pin);
    if (!scan(pin, 0, &amp;even, &amp;odd))       printf("\nInvalid: only digits 0-9 allowed\n");
    else if (len &lt; 4)                     printf("\nInvalid: at least 4 digits needed\n");
    else if (even == 0 || odd == 0)       printf("\nInvalid: need an even and an odd digit\n");
    else if (isPalin(pin, 0, len - 1))    printf("\nInvalid: PIN must not be a palindrome\n");
    else                                  printf("\nValid PIN\n");
    return 0;
}</code></pre>
<p>Input <code>4821</code> gives:</p><pre><code>Enter PIN: 
Valid PIN</code></pre>
<p class="ans">Other tests: 12a4 (non-digit), 135 (too short), 2468 (no odd digit), 1221 (palindrome) are each rejected with their own message.</p></div>

<div class="box exam"><p class="t">Asked in CAT-1 A1 Chennai 2026, Q3 (10 marks: 3 + 3 + 4)</p><p>Traverse a sentence word by word: left cyclic rotation by one for even-length words, right cyclic rotation by one for odd-length words, and print the transformed sentence in the original word order.</p></div>
<svg class="fig" viewBox="0 0 640 130" role="img" aria-label="Left rotation moves the first letter to the end: code becomes odec. Right rotation moves the last letter to the front: hello becomes ohell">
<g font-size="13">
<text x="20" y="25" class="t-blue">even length: left rotate</text>
<text x="20" y="55">c o d e</text><text x="110" y="55">-&gt;</text><text x="140" y="55" class="t-blue">o d e c</text>
<path d="M24 62 Q80 95 196 62" fill="none" class="s-blue" stroke-width="2"/>
<text x="340" y="25" class="t-pink">odd length: right rotate</text>
<text x="340" y="55">h e l l o</text><text x="440" y="55">-&gt;</text><text x="470" y="55" class="t-pink">o h e l l</text>
<path d="M418 62 Q420 100 474 62" fill="none" class="s-pink" stroke-width="2"/>
<text x="20" y="118" class="t-mute">strtok splits on spaces; each word is rotated in place; words are joined back with single spaces</text>
</g></svg>
<pre><code>#include &lt;stdio.h&gt;
#include &lt;string.h&gt;
void leftRotate(char *w)            /* "code" -&gt; "odec" */
{
    int n = strlen(w);
    char first = w[0];
    for (int i = 0; i &lt; n - 1; i++) w[i] = w[i + 1];
    w[n - 1] = first;
}
void rightRotate(char *w)           /* "hello" -&gt; "ohell" */
{
    int n = strlen(w);
    char last = w[n - 1];
    for (int i = n - 1; i &gt; 0; i--) w[i] = w[i - 1];
    w[0] = last;
}
int main()
{
    char s[200], out[200] = "";
    printf("Enter sentence: ");
    fgets(s, sizeof s, stdin);
    s[strcspn(s, "\n")] = '\0';                 /* remove newline */
    char *w = strtok(s, " ");
    while (w != NULL) {
        if (strlen(w) % 2 == 0) leftRotate(w);
        else                    rightRotate(w);
        strcat(out, w);
        w = strtok(NULL, " ");
        if (w != NULL) strcat(out, " ");        /* keep word order and spacing */
    }
    printf("\nTransformed: %s\n", out);
    return 0;
}</code></pre>
<p>Input <code>code hello secure text</code> gives:</p><pre><code>Enter sentence: 
Transformed: odec ohell ecures extt</code></pre>

<div class="box exam"><p class="t">Asked in CAT-1 A1 Chennai 2026, Q4 (10 marks)</p><p>Resort bill Rs 750 per person per visit. Age discounts: 35% for age 65 and above, 25% for 45-64, 15% for 10 and below, none for 11-44. Guests above 105 are excluded. Weekend visits get an extra 5% on the bill after the age discount. Total discount per guest is capped at Rs 300. Read N (5 to 60) and for each guest the age (1 to 120) and visit type (1 weekday, 2 weekend); print each final bill and the total.</p></div>
<div class="wex"><p class="lab">Worked solution</p>
<ol><li>Validate N with a do-while; validate age; skip age &gt; 105 with continue.</li><li>Age rate by an if-else ladder in the right order (65+, then 45+, then 10 and below).</li><li>Weekend: extra = 5% of (750 - age discount). Discount = age discount + extra, then cap at 300.</li><li>Accumulate the total.</li></ol>
<pre><code>#include &lt;stdio.h&gt;
int main()
{
    int n, age, type;
    float total = 0;
    do {
        printf("Number of guests (5-60): ");
        scanf("%d", &amp;n);
    } while (n &lt; 5 || n &gt; 60);
    for (int i = 1; i &lt;= n; i++) {
        printf("\nGuest %d age and visit type: ", i);
        scanf("%d %d", &amp;age, &amp;type);
        if (age &lt; 1 || age &gt; 120) { printf("\nInvalid age, skipped"); continue; }
        if (age &gt; 105)            { printf("\nExcluded (age &gt; 105)"); continue; }
        float bill = 750, rate = 0;
        if (age &gt;= 65)      rate = 0.35;
        else if (age &gt;= 45) rate = 0.25;
        else if (age &lt;= 10) rate = 0.15;          /* 11..44: no discount */
        float disc = bill * rate;
        float afterAge = bill - disc;
        if (type == 2) disc += afterAge * 0.05;   /* 5% on bill after age discount */
        if (disc &gt; 300) disc = 300;               /* cap Rs 300 */
        printf("\nFinal bill = %.2f", bill - disc);
        total += bill - disc;
    }
    printf("\nTotal collected = %.2f\n", total);
    return 0;
}</code></pre>
<p>Input:</p><pre><code>6
70 2
50 1
8 2
30 1
110 1
45 2</code></pre><p>Output:</p><pre><code>Number of guests (5-60): 
Guest 1 age and visit type: 
Final bill = 463.12
Guest 2 age and visit type: 
Final bill = 562.50
Guest 3 age and visit type: 
Final bill = 605.62
Guest 4 age and visit type: 
Final bill = 750.00
Guest 5 age and visit type: 
Excluded (age &gt; 105)
Guest 6 age and visit type: 
Final bill = 534.38
Total collected = 2915.62</code></pre>
<p class="ans">Check guest 1 by hand: 750 x 0.35 = 262.50; 5% of 487.50 = 24.375; total discount 286.875 (under 300), bill 463.125, printed 463.12. The cap never actually binds at Rs 750 (the largest possible discount is 286.875), but you must still code it: it is in the specification.</p></div>

<div class="box exam"><p class="t">Asked in CAT-1 D1 2025-26, Q1 (10 marks)</p><p>Read N integers into input_array. Build output_array: positive element: its factorial; zero: the sum of all input elements; negative: the factorial of its square. Display both arrays.</p></div>
<pre><code>#include &lt;stdio.h&gt;
long long fact(int n)
{
    long long f = 1;
    for (int i = 2; i &lt;= n; i++) f *= i;
    return f;
}
int main()
{
    int n, in[50], sum = 0;
    long long out[50];
    printf("Enter N: ");
    scanf("%d", &amp;n);
    printf("Enter %d elements: ", n);
    for (int i = 0; i &lt; n; i++) { scanf("%d", &amp;in[i]); sum += in[i]; }
    for (int i = 0; i &lt; n; i++) {
        if (in[i] &gt; 0)       out[i] = fact(in[i]);
        else if (in[i] == 0) out[i] = sum;
        else                 out[i] = fact(in[i] * in[i]);
    }
    printf("\ninput_array : ");
    for (int i = 0; i &lt; n; i++) printf("%d ", in[i]);
    printf("\noutput_array: ");
    for (int i = 0; i &lt; n; i++) printf("%lld ", out[i]);
    printf("\n");
    return 0;
}</code></pre>
<p>Input <code>5</code> then <code>3 0 -2 5 4</code>:</p><pre><code>Enter N: Enter 5 elements: 
input_array : 3 0 -2 5 4 
output_array: 6 10 24 120 24 </code></pre>
<div class="box warn"><p class="t">Watch the overflow</p><p>Factorials grow fast: 13! already exceeds a 32-bit int and (-5)^2 = 25 gives 25!, which overflows even long long. Use long long and mention the limit (or use double) in your answer.</p></div>

<div class="box exam"><p class="t">Asked in CAT-1 D1 2025-26, Q3(a) (5 marks)</p><p>A user-defined function receives an integer from main and reverses its digits, changing main's variable directly without a return statement. Choose the right calling method; display the number before and after.</p></div>
<pre><code>#include &lt;stdio.h&gt;
void reverse(int *n)            /* call by reference: receives the address */
{
    int rev = 0, x = *n;
    while (x != 0) {
        rev = rev * 10 + x % 10;
        x = x / 10;
    }
    *n = rev;                   /* changes main's variable, no return */
}
int main()
{
    int num;
    printf("Enter a number: ");
    scanf("%d", &amp;num);
    printf("\nBefore: %d\n", num);
    reverse(&amp;num);
    printf("After : %d\n", num);
    return 0;
}</code></pre>
<pre><code>Enter a number: 
Before: 12345
After : 54321</code></pre>
<p>Call by reference (passing <code>&amp;num</code> and writing through <code>*n</code>) is required: with call by value the function would only change its own copy.</p>

<div class="box exam"><p class="t">Asked in CAT-1 D1 2025-26, Q3(b) (5 marks)</p><p>Read a string; using standard string functions display its length and check whether it is a palindrome.</p></div>
<pre><code>#include &lt;stdio.h&gt;
#include &lt;string.h&gt;
int main()
{
    char s[100], r[100];
    printf("Enter a string: ");
    scanf("%99s", s);
    printf("\nLength = %zu\n", strlen(s));
    strcpy(r, s);
    /* strrev() is not standard C, so reverse r by hand */
    for (int i = 0, j = (int)strlen(r) - 1; i &lt; j; i++, j--) {
        char t = r[i]; r[i] = r[j]; r[j] = t;
    }
    if (strcmp(s, r) == 0) printf("%s is a palindrome\n", s);
    else                   printf("%s is not a palindrome\n", s);
    return 0;
}</code></pre>
<pre><code>Enter a string: 
Length = 5
madam is a palindrome</code></pre>

<div class="box exam"><p class="t">Asked in CAT-1 D1 2025-26, Q5 (10 marks)</p><p>Read a 2-D matrix and produce its transpose using pointers to arrays (no direct indexing). Display both, then multiply the matrix by its transpose and display the result.</p></div>
<pre><code>#include &lt;stdio.h&gt;
#define MAX 5
int main()
{
    int a[MAX][MAX], t[MAX][MAX], m[MAX][MAX], r, c;
    int (*pa)[MAX] = a, (*pt)[MAX] = t, (*pm)[MAX] = m;   /* pointers to rows */
    printf("Rows and columns: ");
    scanf("%d %d", &amp;r, &amp;c);
    printf("Enter elements: ");
    for (int i = 0; i &lt; r; i++)
        for (int j = 0; j &lt; c; j++) scanf("%d", *(pa + i) + j);
    for (int i = 0; i &lt; r; i++)                            /* transpose */
        for (int j = 0; j &lt; c; j++) *(*(pt + j) + i) = *(*(pa + i) + j);
    for (int i = 0; i &lt; r; i++)                            /* A (r x c) * AT (c x r) */
        for (int j = 0; j &lt; r; j++) {
            *(*(pm + i) + j) = 0;
            for (int k = 0; k &lt; c; k++)
                *(*(pm + i) + j) += *(*(pa + i) + k) * *(*(pt + k) + j);
        }
    printf("\nOriginal:\n");
    for (int i = 0; i &lt; r; i++) { for (int j = 0; j &lt; c; j++) printf("%4d", *(*(pa + i) + j)); printf("\n"); }
    printf("Transpose:\n");
    for (int i = 0; i &lt; c; i++) { for (int j = 0; j &lt; r; j++) printf("%4d", *(*(pt + i) + j)); printf("\n"); }
    printf("A x AT:\n");
    for (int i = 0; i &lt; r; i++) { for (int j = 0; j &lt; r; j++) printf("%4d", *(*(pm + i) + j)); printf("\n"); }
    return 0;
}</code></pre>
<p>Input 2 x 3 matrix 1 2 3 / 4 5 6:</p><pre><code>Rows and columns: Enter elements: 
Original:
   1   2   3
   4   5   6
Transpose:
   1   4
   2   5
   3   6
A x AT:
  14  32
  32  77</code></pre>
<p>Check: row1 . row1 = 1+4+9 = 14, row1 . row2 = 4+10+18 = 32, row2 . row2 = 16+25+36 = 77. A (2 x 3) times its transpose (3 x 2) is always a square, symmetric 2 x 2 matrix.</p>

<div class="box exam"><p class="t">Asked in CAT-1 D2 2025-26, Q1 (10 marks)</p><p>Monthly mobile bill: first 200 calls at Rs 0.80, next 300 at Rs 0.50, above 500 at Rs 0.30; if the bill exceeds Rs 1000 add 10% surcharge; minimum bill Rs 150. Print bills for n customers.</p></div>
<pre><code>#include &lt;stdio.h&gt;
int main()
{
    int n, calls;
    char name[30];
    float bill;
    printf("Enter number of customers: ");
    scanf("%d", &amp;n);
    printf("\nS.No\tName\tCalls\tBill\n");
    for (int i = 1; i &lt;= n; i++) {
        scanf("%29s %d", name, &amp;calls);
        if (calls &lt;= 200)      bill = calls * 0.80;
        else if (calls &lt;= 500) bill = 200 * 0.80 + (calls - 200) * 0.50;
        else                   bill = 200 * 0.80 + 300 * 0.50 + (calls - 500) * 0.30;
        if (bill &gt; 1000) bill = bill + 0.10 * bill;   /* surcharge */
        if (bill &lt; 150)  bill = 150;                  /* minimum bill */
        printf("%d\t%s\t%d\t%.2f\n", i, name, calls, bill);
    }
    return 0;
}</code></pre>
<p>Input: 4 customers with 150, 400, 2600, 3000 calls.</p><pre><code>Enter number of customers: 
S.No	Name	Calls	Bill
1	Asha	150	150.00
2	Ravi	400	260.00
3	Meena	2600	940.00
4	John	3000	1166.00</code></pre>
<p>Hand check for 3000 calls: 200 x 0.80 + 300 x 0.50 + 2500 x 0.30 = 160 + 150 + 750 = 1060, plus 10% = 1166.</p>

<div class="box exam"><p class="t">Asked in CAT-1 D2 2025-26, Q3 (10 marks)</p><p>Count the distinct vowels in a string and display each vowel with its frequency. Sample input "Education is important".</p></div>
<pre><code>#include &lt;stdio.h&gt;
#include &lt;ctype.h&gt;
int main()
{
    char str[200], v[] = "aeiou";
    int cnt[5] = {0}, distinct = 0;
    printf("Enter a string: ");
    fgets(str, sizeof str, stdin);
    for (int i = 0; str[i] != '\0'; i++) {
        char ch = tolower((unsigned char)str[i]);
        for (int k = 0; k &lt; 5; k++)
            if (ch == v[k]) cnt[k]++;
    }
    printf("\n");
    for (int k = 0; k &lt; 5; k++)
        if (cnt[k] &gt; 0) { printf("%c:%d ", v[k], cnt[k]); distinct++; }
    printf("\nDistinct vowels = %d\n", distinct);
    return 0;
}</code></pre>
<pre><code>Enter a string: 
a:2 e:1 i:3 o:2 u:1 
Distinct vowels = 5</code></pre>
<div class="box danger"><p class="t">Paper check</p><p>The paper's sample output says a:2, e:1, i:2, o:1, u:1. Count again: E-d-u-c-a-t-i-o-n has e, u, a, i, o; "is" adds i; i-m-p-o-r-t-a-n-t adds i, o, a. Correct totals: a:2, e:1, <b>i:3, o:2</b>, u:1 (the program agrees). If an exam sample looks wrong, trust your trace and write one line saying so.</p></div>

<div class="box exam"><p class="t">Asked in CAT-1 D2 2025-26, Q5 (10 marks)</p><p>IoT smart plugs: read n, store n readings with malloc, create a corrected array with calloc, copy readings into it, later add k devices with realloc, display original, corrected and final readings, free everything.</p></div>
<pre><code>#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;
int main()
{
    int n, k, i;
    printf("Enter number of appliances: ");
    scanf("%d", &amp;n);
    int *readings = (int *)malloc(n * sizeof(int));          /* (b) */
    if (readings == NULL) { printf("Allocation failed\n"); return 1; }
    printf("Enter %d readings: ", n);
    for (i = 0; i &lt; n; i++) scanf("%d", &amp;readings[i]);
    int *corrected = (int *)calloc(n, sizeof(int));          /* (c) zero-filled */
    if (corrected == NULL) { free(readings); return 1; }
    for (i = 0; i &lt; n; i++) corrected[i] = readings[i];
    printf("\nNew devices k: ");
    scanf("%d", &amp;k);
    int *tmp = (int *)realloc(readings, (n + k) * sizeof(int)); /* (d) */
    if (tmp == NULL) { free(readings); free(corrected); return 1; }
    readings = tmp;
    printf("Enter %d new readings: ", k);
    for (i = n; i &lt; n + k; i++) scanf("%d", &amp;readings[i]);
    printf("\nOriginal : ");
    for (i = 0; i &lt; n; i++) printf("%d ", readings[i]);
    printf("\nCorrected: ");
    for (i = 0; i &lt; n; i++) printf("%d ", corrected[i]);
    printf("\nFinal    : ");
    for (i = 0; i &lt; n + k; i++) printf("%d ", readings[i]);
    printf("\n");
    free(readings);                                          /* (f) */
    free(corrected);
    return 0;
}</code></pre>
<p>Input n = 3 (120 60 900), k = 2 (45 300):</p><pre><code>Enter number of appliances: Enter 3 readings: 
New devices k: Enter 2 new readings: 
Original : 120 60 900 
Corrected: 120 60 900 
Final    : 120 60 900 45 300 </code></pre>
<div class="box tip"><p class="t">One improvement over the answer key</p><p>The official key writes <code>readings = realloc(readings, ...)</code>. If realloc fails it returns NULL and the original block is lost (memory leak). Assign to a temporary pointer first, as above. Mentioning this earns credit in "analyse" questions.</p></div>

<h2>Section C. The C questions in CAT-2 (structures, unions, files)</h2>

<div class="box exam"><p class="t">Asked in CAT-2 A1 Chennai 2026, Q1 (10 marks: 2 + 2 + 3 + 3)</p><p>Structures Customer (ID, Name, Phone), Product (ID, Name, Price, Quantity) and Order (OrderID, nested Customer, array of Products, TotalBill). (1) total bill per customer, (2) customer IDs of orders above Rs 10,000, (3) product ID of the most expensive product per customer with order ID, (4) explain why nested structures suit this design.</p></div>
<svg class="fig" viewBox="0 0 640 180" role="img" aria-label="struct Order contains orderID, a nested struct Customer, an array of struct Product and totalBill">
<g font-size="12">
<rect x="20" y="20" width="600" height="150" rx="8" class="s-purple f-purple" stroke-width="2"/>
<text x="34" y="40" class="t-purple">struct Order</text>
<rect x="34" y="52" width="90" height="30" class="s-gray f-bg"/><text x="79" y="72" text-anchor="middle">orderID</text>
<rect x="134" y="52" width="160" height="100" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="214" y="70" text-anchor="middle" class="t-blue">struct Customer cust</text><text x="214" y="95" text-anchor="middle">id</text><text x="214" y="115" text-anchor="middle">name[20]</text><text x="214" y="135" text-anchor="middle">phone[12]</text>
<rect x="304" y="52" width="200" height="100" rx="6" class="s-teal f-teal" stroke-width="2"/><text x="404" y="70" text-anchor="middle" class="t-teal">struct Product items[5]</text>
<rect x="314" y="80" width="36" height="60" class="s-teal f-bg"/><rect x="352" y="80" width="36" height="60" class="s-teal f-bg"/><rect x="390" y="80" width="36" height="60" class="s-teal f-bg"/><rect x="428" y="80" width="36" height="60" class="s-teal f-bg"/><rect x="466" y="80" width="36" height="60" class="s-teal f-bg"/>
<text x="332" y="114" text-anchor="middle" font-size="10">[0]</text><text x="370" y="114" text-anchor="middle" font-size="10">[1]</text><text x="408" y="114" text-anchor="middle" font-size="10">[2]</text><text x="446" y="114" text-anchor="middle" font-size="10">[3]</text><text x="484" y="114" text-anchor="middle" font-size="10">[4]</text>
<rect x="514" y="52" width="96" height="30" class="s-gray f-bg"/><text x="562" y="72" text-anchor="middle">totalBill</text>
<text x="514" y="110" class="t-mute">o[i].cust.id</text><text x="514" y="130" class="t-mute">o[i].items[j].price</text>
</g></svg>
<pre><code>#include &lt;stdio.h&gt;
struct Customer { int id; char name[20]; char phone[12]; };
struct Product  { int id; char name[20]; float price; int qty; };
struct Order {
    int orderID;
    struct Customer cust;          /* nested structure */
    struct Product items[5];       /* array of structures inside a structure */
    int nItems;
    float totalBill;
};
int main()
{
    int n;
    struct Order o[10];
    scanf("%d", &amp;n);
    for (int i = 0; i &lt; n; i++) {
        scanf("%d %d %19s %11s %d", &amp;o[i].orderID, &amp;o[i].cust.id,
              o[i].cust.name, o[i].cust.phone, &amp;o[i].nItems);
        o[i].totalBill = 0;
        for (int j = 0; j &lt; o[i].nItems; j++) {
            struct Product *p = &amp;o[i].items[j];
            scanf("%d %19s %f %d", &amp;p-&gt;id, p-&gt;name, &amp;p-&gt;price, &amp;p-&gt;qty);
            o[i].totalBill += p-&gt;price * p-&gt;qty;               /* (1) */
        }
    }
    for (int i = 0; i &lt; n; i++)
        printf("Order %d Customer %d bill = %.2f\n", o[i].orderID, o[i].cust.id, o[i].totalBill);
    printf("Orders with bill &gt; 10000:");                       /* (2) */
    for (int i = 0; i &lt; n; i++)
        if (o[i].totalBill &gt; 10000) printf(" Customer %d (Order %d)", o[i].cust.id, o[i].orderID);
    printf("\n");
    for (int i = 0; i &lt; n; i++) {                              /* (3) */
        int best = 0;
        for (int j = 1; j &lt; o[i].nItems; j++)
            if (o[i].items[j].price &gt; o[i].items[best].price) best = j;
        printf("Customer %d Order %d: costliest product ID %d\n",
               o[i].cust.id, o[i].orderID, o[i].items[best].id);
    }
    return 0;
}</code></pre>
<p>Input:</p><pre><code>2
501 11 Anu 9876543210 2
1 Phone 12000 1
2 Cover 300 2
502 12 Bala 9123456780 3
3 Pen 20 10
4 Book 450 2
5 Bag 899 1</code></pre><p>Output:</p><pre><code>Order 501 Customer 11 bill = 12600.00
Order 502 Customer 12 bill = 1999.00
Orders with bill &gt; 10000: Customer 11 (Order 501)
Customer 11 Order 501: costliest product ID 1
Customer 12 Order 502: costliest product ID 5</code></pre>
<div class="box"><p class="t">Part (4): why nested structures (3 marks)</p><ul><li>They mirror the real world: an order <i>has a</i> customer and <i>has</i> products, so the data model reads like the problem.</li><li>One variable (an Order) carries everything about an order; passing it to a function passes all related data together.</li><li>Customer and Product are reusable types (they can appear in other structures such as Invoice).</li><li>Access is clear with the dot chain <code>o.cust.id</code>, <code>o.items[j].price</code>; no parallel arrays to keep in sync.</li></ul></div>

<div class="box exam"><p class="t">Asked in CAT-2 D2 2025-26, Q1 (10 marks)</p><p>Structure machine with machineID, machineName, serviceType (1 repair, 2 inspection) and serviceData holding either repairCost (float) or inspectionHours (int), only one at a time. Read 5 machines, display them, and total the repair cost.</p></div>
<svg class="fig" viewBox="0 0 640 150" role="img" aria-label="Union ServiceData: repairCost and inspectionHours share the same 4 bytes; the struct holds id, name, type and the union, total 32 bytes">
<g font-size="12">
<text x="20" y="22" class="t-acc">struct Machine = 4 + 20 + 4 + 4 = 32 bytes</text>
<rect x="20" y="35" width="60" height="34" class="s-blue f-blue"/><text x="50" y="57" text-anchor="middle">ID 4</text>
<rect x="80" y="35" width="300" height="34" class="s-blue f-blue"/><text x="230" y="57" text-anchor="middle">machineName[20]</text>
<rect x="380" y="35" width="60" height="34" class="s-blue f-blue"/><text x="410" y="57" text-anchor="middle">type 4</text>
<rect x="440" y="35" width="70" height="34" class="s-amber f-amber" stroke-width="2"/><text x="475" y="57" text-anchor="middle" class="t-amber">union 4</text>
<rect x="420" y="95" width="110" height="22" class="s-green f-green"/><text x="475" y="111" text-anchor="middle" class="t-green">float repairCost</text>
<rect x="420" y="119" width="110" height="22" class="s-pink f-pink"/><text x="475" y="135" text-anchor="middle" class="t-pink">int inspectionHours</text>
<line x1="475" y1="69" x2="475" y2="95" class="s-amber" stroke-width="2"/>
<text x="20" y="110" class="t-mute">Both union members start at the same address;</text>
<text x="20" y="128" class="t-mute">serviceType is the "tag" that says which one is valid.</text>
</g></svg>
<pre><code>#include &lt;stdio.h&gt;
union ServiceData {               /* only ONE member is valid at a time */
    float repairCost;             /* serviceType 1 */
    int inspectionHours;          /* serviceType 2 */
};
struct Machine {
    int machineID;
    char machineName[20];
    int serviceType;
    union ServiceData data;
};
int main()
{
    struct Machine m[5];
    float total = 0;
    for (int i = 0; i &lt; 5; i++) {
        scanf("%d %19s %d", &amp;m[i].machineID, m[i].machineName, &amp;m[i].serviceType);
        if (m[i].serviceType == 1) scanf("%f", &amp;m[i].data.repairCost);
        else                       scanf("%d", &amp;m[i].data.inspectionHours);
    }
    printf("ID  Name      Service     Data\n");
    for (int i = 0; i &lt; 5; i++) {
        printf("%-3d %-9s ", m[i].machineID, m[i].machineName);
        if (m[i].serviceType == 1) {
            printf("Repair      Cost = %.2f\n", m[i].data.repairCost);
            total += m[i].data.repairCost;
        } else
            printf("Inspection  Hours = %d\n", m[i].data.inspectionHours);
    }
    printf("Total repair cost = %.2f\n", total);
    printf("sizeof(union) = %zu, sizeof(struct) = %zu\n",
           sizeof(union ServiceData), sizeof(struct Machine));
    return 0;
}</code></pre>
<p>Input:</p><pre><code>1 Lathe 1 2500.50
2 Drill 2 6
3 Press 1 1200
4 Boiler 2 3
5 Welder 1 800.25</code></pre><p>Output:</p><pre><code>ID  Name      Service     Data
1   Lathe     Repair      Cost = 2500.50
2   Drill     Inspection  Hours = 6
3   Press     Repair      Cost = 1200.00
4   Boiler    Inspection  Hours = 3
5   Welder    Repair      Cost = 800.25
Total repair cost = 4500.75
sizeof(union) = 4, sizeof(struct) = 32</code></pre>

<div class="box exam"><p class="t">Asked in CAT-2 D2 2025-26, Q2 (10 marks)</p><p>Binary file inventory.dat holds 100 integer quantities (Product ID 1 to 100). (a) create and open it for reading and writing, (b) initialise 100 zeros, (c) enter quantities for 10 products using fseek to position (ProductID - 1), (d) analyse why random access beats sequential updates.</p></div>
<pre><code>#include &lt;stdio.h&gt;
int main()
{
    FILE *fp = fopen("inventory.dat", "wb+");      /* (a) create, read + write */
    if (fp == NULL) { printf("Cannot open file\n"); return 1; }
    int zero = 0, id, qty;
    for (int i = 0; i &lt; 100; i++)                  /* (b) 100 zeros */
        fwrite(&amp;zero, sizeof(int), 1, fp);
    printf("Enter 10 (ProductID quantity) pairs:\n");
    for (int i = 0; i &lt; 10; i++) {                 /* (c) direct update */
        scanf("%d %d", &amp;id, &amp;qty);
        if (id &lt; 1 || id &gt; 100) { printf("Bad ID %d\n", id); continue; }
        fseek(fp, (long)(id - 1) * sizeof(int), SEEK_SET);
        fwrite(&amp;qty, sizeof(int), 1, fp);
    }
    printf("File size = %ld bytes\n", (fseek(fp, 0, SEEK_END), ftell(fp)));
    int check[] = {1, 7, 50, 100, 2};
    for (int i = 0; i &lt; 5; i++) {                  /* read back with random access */
        fseek(fp, (long)(check[i] - 1) * sizeof(int), SEEK_SET);
        fread(&amp;qty, sizeof(int), 1, fp);
        printf("Product %3d -&gt; %d\n", check[i], qty);
    }
    fclose(fp);
    return 0;
}</code></pre>
<p>Input: 10 pairs (1 40, 7 15, 12 9, 25 60, 50 33, 51 2, 64 18, 77 5, 99 70, 100 12). Output:</p><pre><code>Enter 10 (ProductID quantity) pairs:
File size = 400 bytes
Product   1 -&gt; 40
Product   7 -&gt; 15
Product  50 -&gt; 33
Product 100 -&gt; 12
Product   2 -&gt; 0</code></pre>
<div class="box"><p class="t">Part (d): why fseek random access is efficient</p><ul><li>Every record has a fixed size, so record k starts at byte (k - 1) x sizeof(int): one fseek jumps there in O(1) time.</li><li>Sequential updating must read (and often rewrite) every earlier record: O(n) per update and a temporary copy of the file.</li><li>Only 4 bytes are read or written per update, so disk I/O is minimal even if the inventory has millions of products.</li><li>Products not touched keep their values; no risk of corrupting the rest of the file.</li><li>Requirement: binary mode and fixed-size records (text files have variable-length lines, so offsets cannot be computed).</li></ul></div>

<div class="box exam"><p class="t">Asked in CAT-2 E1 2025-26, Q1 (10 marks)</p><p>Sensor details (ID, location, timestamp) are in a structure; the reading (temperature, soil moisture, rainfall or wind speed) is in a union. Write the program and analyse the drawbacks: overwriting, inability to hold multiple values, misinterpretation.</p></div>
<pre><code>#include &lt;stdio.h&gt;
#include &lt;string.h&gt;
union Reading {
    float temperature;     /* deg C   */
    float moisture;        /* percent */
    float rainfall;        /* mm      */
    int   windSpeed;       /* km/h    */
};
struct Sensor {
    int id;
    char location[20];
    char timestamp[20];
    int type;              /* 1 temp, 2 moisture, 3 rain, 4 wind: the "tag" */
    union Reading r;
};
void show(struct Sensor s)
{
    printf("Sensor %d at %s (%s): ", s.id, s.location, s.timestamp);
    switch (s.type) {
        case 1: printf("%.1f C\n", s.r.temperature); break;
        case 2: printf("%.1f %%\n", s.r.moisture); break;
        case 3: printf("%.1f mm\n", s.r.rainfall); break;
        case 4: printf("%d km/h\n", s.r.windSpeed); break;
    }
}
int main()
{
    struct Sensor s = {101, "FieldA", "10:00", 1};
    s.r.temperature = 31.5f;
    show(s);
    s.r.windSpeed = 12;               /* overwrites the temperature! */
    printf("Temperature now reads %g (int 12 bits read as float)\n", s.r.temperature);
    s.type = 4; strcpy(s.timestamp, "10:05");
    show(s);
    printf("sizeof(union Reading) = %zu\n", sizeof(union Reading));
    return 0;
}</code></pre>
<pre><code>Sensor 101 at FieldA (10:00): 31.5 C
Temperature now reads 1.68156e-44 (int 12 bits read as float)
Sensor 101 at FieldA (10:05): 12 km/h
sizeof(union Reading) = 4</code></pre>
<div class="cards">
<div class="card2 green"><b>Advantage</b>The union is only as big as its largest member (4 bytes here instead of 16 for four separate fields). Saves memory when thousands of readings are stored or transmitted.</div>
<div class="card2 red"><b>Overwriting</b>Storing windSpeed destroyed temperature 31.5: all members share the same bytes, so a new reading erases the old one.</div>
<div class="card2 amber"><b>Only one value at a time</b>A sensor that measures temperature and humidity together cannot keep both. Use a structure (or an array of tagged readings) for history.</div>
<div class="card2 purple"><b>Misinterpretation</b>Reading the float member after writing the int gives 1.68156e-44, not an error. The compiler does not track which member is active: keep a type tag and check it (the switch in show()).</div>
</div>

<div class="box warn"><p class="t">Common mistakes in these C questions</p>
<ul>
<li>Using <code>%d</code> for <code>long long</code>, <code>%f</code> in scanf for a double (use <code>%lf</code>), or printing a pointer difference with %d without a cast.</li>
<li>Reading strings with <code>&amp;name</code> in scanf: an array name is already an address.</li>
<li>Forgetting the semicolon after a structure or union definition.</li>
<li>Calling free twice, or using a pointer after free. Set it to NULL.</li>
<li>Opening a binary file in text mode ("w" instead of "wb") on Windows: byte 10 gets translated and records shift.</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr"><code>*p++</code> means?</div><div class="bk"><code>*(p++)</code>: value at p, then p moves.</div></div>
<div class="flip"><div class="fr"><code>++*p</code> means?</div><div class="bk">Increment the value p points to; p does not move.</div></div>
<div class="flip"><div class="fr">ptr - p for two pointers?</div><div class="bk">Number of elements between them (not bytes).</div></div>
<div class="flip"><div class="fr">Uninitialised char *q used in scanf?</div><div class="bk">Undefined behaviour: q points nowhere valid.</div></div>
<div class="flip"><div class="fr">Safe realloc pattern?</div><div class="bk"><code>t = realloc(p, n); if (t) p = t; else free(p);</code></div></div>
<div class="flip"><div class="fr">sizeof a union?</div><div class="bk">Size of its largest member (plus padding).</div></div>
<div class="flip"><div class="fr">fseek to record k?</div><div class="bk"><code>fseek(fp, (k-1)*sizeof(rec), SEEK_SET)</code></div></div>
<div class="flip"><div class="fr">Left vs right cyclic rotation?</div><div class="bk">Left: first char goes to the end. Right: last char comes to the front.</div></div>
<div class="flip"><div class="fr">Why read a PIN as a string?</div><div class="bk">Keeps leading zeros and lets you check each character is a digit.</div></div>
<div class="flip"><div class="fr">A x A-transpose shape?</div><div class="bk">(r x c)(c x r) = r x r, symmetric.</div></div>
</div>
`,
  quiz: [
    {q: String.raw`What does gcc report for this code?<pre><code>#include &lt;stdio.h&gt;
int main() {
    int a[] = {5, 10, 15, 20};
    int *p = a + 1;
    printf("%d %d %d\n", *p++, *p, ++*p);
    return 0;
}</code></pre>`, o: ['Prints 4 5 6', 'Prints 10 10 11', 'Undefined behaviour: p and *p are modified and read in the same call without sequencing (gcc warns; it happened to print 11 11 11)', 'Compile error'], a: 2, w: 'Function arguments are unsequenced: *p++ changes p and ++*p changes *p while *p is also read. The result is undefined; gcc -Wall warns "operation may be undefined". Never write this in an answer.'},
    {q: String.raw`Predict the output.<pre><code>#include &lt;stdio.h&gt;
int main() {
    int a[] = {5, 10, 15, 20};
    int *p = a;
    printf("%d ", *p + 3);
    printf("%d ", *(p + 3));
    p += 2;
    printf("%d\n", p[-1]);
    return 0;
}</code></pre>`, o: ['8 20 10', '8 20 15', '15 20 10', '8 15 10'], a: 0, w: '*p + 3 = 5 + 3 = 8; *(p+3) = a[3] = 20; after p += 2, p points to a[2], so p[-1] = a[1] = 10.'},
    {q: String.raw`Predict the output.<pre><code>#include &lt;stdio.h&gt;
void f(void) {
    static int s = 5;
    int a = 5;
    s += 2; a += 2;
    printf("%d %d | ", s, a);
}
int main() {
    f(); f(); f();
    printf("\n");
    return 0;
}</code></pre>`, o: ['7 7 | 7 7 | 7 7 |', '7 7 | 9 7 | 11 7 |', '7 7 | 9 9 | 11 11 |', '5 5 | 7 7 | 9 9 |'], a: 1, w: 'The static s is initialised once and keeps its value: 7, 9, 11. The auto a is re-created as 5 each call, so it is always 7.'},
    {q: String.raw`Predict the output (64-bit Linux).<pre><code>#include &lt;stdio.h&gt;
#include &lt;string.h&gt;
int main() {
    char s[20] = "SOOP";
    printf("%zu %zu\n", strlen(s), sizeof(s));
    return 0;
}</code></pre>`, o: ['4 4', '5 20', '4 20', '4 5'], a: 2, w: 'strlen counts characters before the null: 4. sizeof gives the size of the whole array declared as char[20]: 20.'},
    {q: String.raw`Predict the output.<pre><code>#include &lt;stdio.h&gt;
union U { int i; char c[4]; };
struct S { int i; char c[4]; };
int main() {
    printf("%zu %zu\n", sizeof(union U), sizeof(struct S));
    return 0;
}</code></pre>`, o: ['4 8', '8 8', '4 4', '8 4'], a: 0, w: 'A union overlaps its members: max(4, 4) = 4. A struct places them one after another: 4 + 4 = 8.'},
    {q: String.raw`Predict the output.<pre><code>#include &lt;stdio.h&gt;
int main() {
    int x[2][3] = {{1, 2, 3}, {4, 5, 6}};
    int (*p)[3] = x;
    printf("%d %d %d\n", **p, *(*(p + 1) + 2), (*p)[1]);
    return 0;
}</code></pre>`, o: ['1 6 2', '1 5 2', '1 6 4', '2 6 1'], a: 0, w: 'p is a pointer to a row of 3. **p = x[0][0] = 1; *(*(p+1)+2) = x[1][2] = 6; (*p)[1] = x[0][1] = 2.'},
    {q: String.raw`Predict the output.<pre><code>#include &lt;stdio.h&gt;
void swap(int a, int b) { int t = a; a = b; b = t; }
int main() {
    int x = 3, y = 8;
    swap(x, y);
    printf("%d %d\n", x, y);
    return 0;
}</code></pre>`, o: ['8 3', '3 8', '3 3', '8 8'], a: 1, w: 'swap receives copies (call by value). It swaps its own a and b; x and y in main are unchanged. Pass &amp;x, &amp;y and use int * parameters to really swap.'},
    {q: String.raw`Predict the output.<pre><code>#include &lt;stdio.h&gt;
int main() {
    char *s = "CAT-ONE";
    printf("%c %s %c\n", *(s + 4), s + 4, s[1] + 1);
    return 0;
}</code></pre>`, o: ['O ONE B', 'O ONE A', '- -ONE B', 'O ONE 66'], a: 0, w: '*(s + 4) is the 5th character, O; s + 4 as a string is "ONE"; s[1] is A and A + 1 is B, printed with %c.'},
    {q: String.raw`Predict the output.<pre><code>#include &lt;stdio.h&gt;
int main() {
    int i, sum = 0;
    for (i = 1; i &lt;= 10; i++) {
        if (i % 3 == 0) continue;
        if (i == 8) break;
        sum += i;
    }
    printf("%d %d\n", sum, i);
    return 0;
}</code></pre>`, o: ['19 8', '27 11', '19 9', '22 8'], a: 0, w: 'Adds 1, 2, 4, 5, 7 (3 and 6 are skipped by continue) = 19, then i = 8 triggers break, so i stays 8.'},
    {q: String.raw`Predict the output.<pre><code>#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;
int main() {
    int *p = calloc(4, sizeof(int));
    p[1] = 7;
    int *q = realloc(p, 6 * sizeof(int));
    printf("%d %d %d\n", q[0], q[1], q[3]);
    free(q);
    return 0;
}</code></pre>`, o: ['0 7 0', 'garbage 7 garbage', '0 7 then q[3] is garbage', '0 0 0'], a: 0, w: 'calloc zero-fills all 4 ints; realloc keeps the old contents, so q[0] = 0, q[1] = 7, q[3] = 0. (The 2 new ints q[4], q[5] would be indeterminate.)'},
    {q: String.raw`Predict the output.<pre><code>#include &lt;stdio.h&gt;
struct P { int x; int y; };
int main() {
    struct P a = {2, 9}, *pt = &amp;a;
    pt-&gt;x += 5;
    (*pt).y--;
    printf("%d %d\n", a.x, pt-&gt;y);
    return 0;
}</code></pre>`, o: ['7 8', '2 9', '7 9', '2 8'], a: 0, w: 'pt points to a. pt-&gt;x += 5 makes x = 7; (*pt).y-- makes y = 8. Both forms access the same structure.'},
    {q: String.raw`Predict the output.<pre><code>#include &lt;stdio.h&gt;
int f(int n) { return n &lt;= 1 ? 1 : n * f(n - 2); }
int main() {
    printf("%d %d\n", f(5), f(6));
    return 0;
}</code></pre>`, o: ['15 48', '120 720', '15 720', '5 6'], a: 0, w: 'f is a double factorial: f(5) = 5 x 3 x 1 = 15; f(6) = 6 x 4 x 2 x f(0) = 48 x 1 = 48 (the base case n &lt;= 1 returns 1).'},
    {q: 'In C1-D1 Q3(a), which calling method lets a function change main\'s variable without return?', o: ['Call by value', 'Call by reference (pass the address, write through a pointer)', 'Recursion', 'Using a static local'], a: 1, w: 'Passing &amp;num and writing *n = rev updates the caller\'s variable. Call by value only changes a copy.'},
    {q: 'In the CAT-2 D2 machine question, why is serviceData a union?', o: ['A union is faster than a structure', 'Only one of repairCost or inspectionHours is meaningful for a machine, so they can share memory', 'Unions can hold strings only', 'Structures cannot contain floats'], a: 1, w: 'The question says serviceData must hold only one value at a time: that is exactly a union, with serviceType as the tag saying which member is valid.'},
    {q: 'What is the danger in readings = realloc(readings, newSize);?', o: ['None', 'If realloc fails it returns NULL, the old block address is lost and leaks', 'realloc always frees the data', 'It cannot grow an array'], a: 1, w: 'On failure realloc returns NULL but does not free the old block. Overwriting readings with NULL loses the only pointer to it. Use a temporary.'},
    {q: 'For a file of fixed 4-byte records, which call positions at Product ID 25?', o: ['fseek(fp, 25, SEEK_SET)', 'fseek(fp, 24 * sizeof(int), SEEK_SET)', 'fseek(fp, 25 * sizeof(int), SEEK_CUR)', 'rewind(fp) 25 times'], a: 1, w: 'IDs start at 1 and offsets at 0, so ID 25 starts at byte (25 - 1) x 4 = 96 from the beginning (SEEK_SET).'}
  ],
  exam: [
    {q: 'CAT-1 style (like D1 Q4b). Predict the output and explain each line: int a[] = {2, 4, 6, 8, 10}; int *p = a + 1; printf *p++, then *++p, then ++*p, then *(p - 1) + p[1], then (int)(p - a), each on its own line.', m: 5, ans: String.raw`<pre><code>#include &lt;stdio.h&gt;
int main() {
    int a[] = {2, 4, 6, 8, 10};
    int *p = a + 1;
    printf("%d\n", *p++);
    printf("%d\n", *++p);
    printf("%d\n", ++*p);
    printf("%d\n", *(p - 1) + p[1]);
    printf("%d\n", (int)(p - a));
    return 0;
}</code></pre><pre><code>4
8
9
16
3</code></pre><ol><li>p starts at a[1]. *p++ prints 4, then p moves to a[2].</li><li>*++p moves p to a[3] first, prints 8.</li><li>++*p increments a[3] to 9 and prints 9; p stays at a[3].</li><li>*(p - 1) = a[2] = 6, p[1] = a[4] = 10, sum 16.</li><li>p - a = 3 elements.</li></ol><p class="t-mute">Marking: 1 per line with reason.</p>`},
    {q: 'CAT-1 style (like A1 Q5b, harder). Predict the output with reasons: char *s[] = {"ice","green","cone","please"}; char **ptr[] = {s+3, s+2, s+1, s}; char ***p = ptr; then print **++p, *--*++p + 3, *p[-2] + 3, p[-1][-1] + 1, each followed by a newline.', m: 10, ans: String.raw`<pre><code>#include &lt;stdio.h&gt;
int main() {
    char *s[] = {"ice", "green", "cone", "please"};
    char **ptr[] = {s + 3, s + 2, s + 1, s};
    char ***p = ptr;
    printf("%s\n", **++p);
    printf("%s\n", *--*++p + 3);
    printf("%s\n", *p[-2] + 3);
    printf("%s\n", p[-1][-1] + 1);
    return 0;
}</code></pre><p>Real output:</p><pre><code>cone

ase
reen</code></pre><ol><li><code>**++p</code>: p moves to ptr+1; *p = s+2; ** = "cone".</li><li><code>*--*++p + 3</code>: p moves to ptr+2; *p is ptr[2] = s+1; pre-decrement changes ptr[2] to s; * gives "ice"; + 3 skips 3 chars, leaving the empty string, so a blank line is printed.</li><li><code>*p[-2] + 3</code>: p[-2] = ptr[0] = s+3; * gives "please"; + 3 = "ase".</li><li><code>p[-1][-1] + 1</code>: p[-1] = ptr[1] = s+2; [-1] gives s[1] = "green"; + 1 = "reen".</li></ol><p class="t-mute">Marking: 2 for a diagram of s, ptr, p; 2 per line.</p>`},
    {q: 'CAT-1 style (like D2 Q1). Electricity bill: first 100 units at Rs 1.50, next 200 at Rs 2.50, above 300 at Rs 4.00; if the bill exceeds Rs 1500 add 15% surcharge; minimum charge Rs 100. Print the bill for n customers.', m: 10, ans: String.raw`<pre><code>#include &lt;stdio.h&gt;
int main() {
    int n, units;
    float bill;
    scanf("%d", &amp;n);
    for (int i = 1; i &lt;= n; i++) {
        scanf("%d", &amp;units);
        if (units &lt;= 100)      bill = units * 1.5;
        else if (units &lt;= 300) bill = 100 * 1.5 + (units - 100) * 2.5;
        else                   bill = 100 * 1.5 + 200 * 2.5 + (units - 300) * 4.0;
        if (bill &gt; 1500) bill += 0.15 * bill;      /* 15% surcharge */
        if (bill &lt; 100)  bill = 100;               /* minimum charge */
        printf("Customer %d: %d units -&gt; Rs %.2f\n", i, units, bill);
    }
    return 0;
}</code></pre><p>Input: 4 customers with 50, 250, 420, 700 units.</p><pre><code>Customer 1: 50 units -&gt; Rs 100.00
Customer 2: 250 units -&gt; Rs 525.00
Customer 3: 420 units -&gt; Rs 1130.00
Customer 4: 700 units -&gt; Rs 2587.50</code></pre><p>Check 700 units: 150 + 500 + 400 x 4 = 2250, plus 15% = 2587.50. 50 units = 75, raised to the minimum 100.</p><p class="t-mute">Marking: 2 input loop, 4 slabs, 2 surcharge and minimum, 2 output.</p>`},
    {q: 'CAT-2 style (like D2 Q1). Employee payroll: an employee is paid either hourly (hours, rate) or monthly (salary). Use a structure with a union and a type field; compute and display each employee\'s pay, the total payroll and the size of the union.', m: 10, ans: String.raw`<pre><code>#include &lt;stdio.h&gt;
struct Employee {
    int id;
    char name[20];
    int type;                        /* 1 = hourly, 2 = monthly */
    union { struct { int hours; float rate; } h; float salary; } pay;
};
int main() {
    struct Employee e[3] = {
        {1, "Asha", 1, {.h = {160, 250.0f}}},
        {2, "Ravi", 2, {.salary = 52000.0f}},
        {3, "Kiran", 1, {.h = {90, 300.0f}}}
    };
    float total = 0;
    for (int i = 0; i &lt; 3; i++) {
        float amt = e[i].type == 1 ? e[i].pay.h.hours * e[i].pay.h.rate : e[i].pay.salary;
        printf("%d %-6s %s %.2f\n", e[i].id, e[i].name, e[i].type == 1 ? "hourly " : "monthly", amt);
        total += amt;
    }
    printf("Payroll = %.2f, sizeof(pay) = %zu\n", total, sizeof(e[0].pay));
    return 0;
}</code></pre><pre><code>1 Asha   hourly  40000.00
2 Ravi   monthly 52000.00
3 Kiran  hourly  27000.00
Payroll = 119000.00, sizeof(pay) = 8</code></pre><p>The union holds either an inner struct of hours and rate (8 bytes) or a float salary (4 bytes), so it takes 8 bytes. The type field (1 or 2) tells which member is valid; reading the wrong one gives meaningless numbers.</p><p class="t-mute">Marking: 3 declarations, 4 logic using the tag, 3 output and explanation.</p>`},
    {q: 'CAT-2 style (like D2 Q2). Write 5 student records (roll, marks) to a binary file, then increase only roll 4\'s marks by 10 using fseek without rewriting the file, and print all records.', m: 10, ans: String.raw`<pre><code>#include &lt;stdio.h&gt;
struct Rec { int roll; float marks; };
int main() {
    FILE *fp = fopen("marks.dat", "wb+");
    struct Rec r;
    for (int i = 1; i &lt;= 5; i++) {              /* write rolls 1..5 */
        r.roll = i; r.marks = 50 + 5 * i;
        fwrite(&amp;r, sizeof r, 1, fp);
    }
    int roll = 4;                               /* update record of roll 4 only */
    fseek(fp, (roll - 1) * (long)sizeof r, SEEK_SET);
    fread(&amp;r, sizeof r, 1, fp);
    r.marks += 10;
    fseek(fp, -(long)sizeof r, SEEK_CUR);       /* step back one record */
    fwrite(&amp;r, sizeof r, 1, fp);
    rewind(fp);
    while (fread(&amp;r, sizeof r, 1, fp) == 1) printf("%d:%.1f ", r.roll, r.marks);
    printf("\n");
    fclose(fp);
    return 0;
}</code></pre><pre><code>1:55.0 2:60.0 3:65.0 4:80.0 5:75.0 </code></pre><p>Record 4 begins at 3 x sizeof(struct Rec). After reading it the file position has moved past it, so <code>fseek(fp, -sizeof r, SEEK_CUR)</code> steps back before writing. Mode "wb+" allows both reading and writing.</p>`},
    {q: 'CAT-1 style (strings). Read a sentence, count its words and capitalise the first letter of each word (multiple spaces may appear).', m: 10, ans: String.raw`<pre><code>#include &lt;stdio.h&gt;
#include &lt;ctype.h&gt;
int main() {
    char s[200];
    int words = 0, inWord = 0;
    fgets(s, sizeof s, stdin);
    for (int i = 0; s[i] != '\0'; i++) {
        if (isalpha((unsigned char)s[i])) {
            if (!inWord) { words++; s[i] = toupper((unsigned char)s[i]); inWord = 1; }
        } else inWord = 0;
    }
    printf("%d words: %s", words, s);
    return 0;
}</code></pre><p>Input <code>structured  and object oriented programming</code> (two spaces after the first word):</p><pre><code>5 words: Structured  And Object Oriented Programming</code></pre><p>The inWord flag counts a word only on the transition from a non-letter to a letter, so repeated spaces do not create extra words.</p>`},
    {q: 'CAT-1 style (DMA). Read marks of n students into memory from malloc, then k more using realloc, and print the class average; free the memory.', m: 5, ans: String.raw`<pre><code>#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;
int main() {
    int n, k;
    scanf("%d", &amp;n);
    float *m = malloc(n * sizeof(float)), sum = 0;
    if (!m) return 1;
    for (int i = 0; i &lt; n; i++) scanf("%f", &amp;m[i]);
    scanf("%d", &amp;k);
    float *t = realloc(m, (n + k) * sizeof(float));
    if (!t) { free(m); return 1; }
    m = t;
    for (int i = n; i &lt; n + k; i++) scanf("%f", &amp;m[i]);
    for (int i = 0; i &lt; n + k; i++) sum += m[i];
    printf("%d students, average = %.2f\n", n + k, sum / (n + k));
    free(m);
    return 0;
}</code></pre><p>Input 3 marks (78 85 66) then 2 more (91 70):</p><pre><code>5 students, average = 78.00</code></pre><p>(78+85+66+91+70)/5 = 390/5 = 78.</p>`}
  ],
  init: function (root) {
    var R = [
      ['*p', 10, 0, 'a unchanged', 'p points to a[0]; * reads it.'],
      ['*(p+2)', 30, 0, 'a unchanged', 'p+2 is the address of a[2] (scaled by 4 bytes); * reads 30.'],
      ['*p+2', 12, 0, 'a unchanged', '* binds tighter than +: 10 + 2.'],
      ['*p++', 10, 1, 'a unchanged', 'Same as *(p++): uses old p (10), then p moves to a[1].'],
      ['*++p', 20, 1, 'a unchanged', 'Same as *(++p): p moves to a[1] first, then reads 20.'],
      ['++*p', 11, 0, 'a[0] becomes 11', 'Same as ++(*p): the value a[0] is incremented; p does not move.'],
      ['(*p)++', 10, 0, 'a[0] becomes 11', 'Post-increment of the value: expression is 10, then a[0] = 11.'],
      ['p[3]', 40, 0, 'a unchanged', 'p[3] is defined as *(p+3).'],
      ['*(a+4)', 50, 0, 'a unchanged', 'An array name decays to &amp;a[0]; *(a+4) = a[4].'],
      ['*p-2', 8, 0, 'a unchanged', '10 - 2. Compare with *(p-2), which would be outside the array here.'],
      ['*(p+1)+1', 21, 0, 'a unchanged', 'a[1] + 1 = 21.'],
      ['3[p]', 40, 0, 'a unchanged', '3[p] = *(3+p) = p[3]: addition is commutative (legal but never write it).']
    ];
    var s = root.querySelector('[data-x=pe]'), o = root.querySelector('[data-x=pout]');
    function go() {
      var r = R[+s.value];
      o.innerHTML = '<p><code>' + r[0] + '</code> = <b>' + r[1] + '</b> &nbsp; <span class="tag ' + (r[2] ? 'amber' : 'green') + '">p now at a[' + r[2] + ']</span> <span class="tag ' + (r[3] === 'a unchanged' ? 'blue' : 'red') + '">' + r[3] + '</span></p><p>' + r[4] + '</p>';
    }
    root.querySelector('[data-x=pgo]').addEventListener('click', go);
    s.addEventListener('change', go);
    go();
  }
});

COURSE.lessons.push({
  id: 'm6-3',
  mod: 6,
  title: 'Real CAT-2 questions solved (classes, constructors, static, friend, inheritance)',
  min: 70,
  hy: true,
  html: String.raw`
<p class="lead">All C++ questions from the three CAT-2 papers (Chennai A1, Vellore D2, Vellore E1), solved with programs compiled by g++ and their real output. Every CAT-2 asked about friend functions, constructors/destructors and static members, so these three ideas get the most space.</p>

<h2>1. Friend functions and friend classes (asked in all three CAT-2s)</h2>
<div class="box exam"><p class="t">Asked in CAT-2 A1 Chennai 2026, Q2 (10 marks: 2 + 2 + 3 + 3)</p><p>Class Account keeps accountNumber and balance private. A friend function performTransaction() updates the balance with a deposit; a friend class Auditor has auditAccount() to display the account. (1) access specifiers, (2) declarations, (3) implementation, (4) evaluate how friendship gives controlled access while keeping security.</p></div>
<svg class="fig" viewBox="0 0 640 190" role="img" aria-label="Class Account with private data; a friend function and a friend class Auditor have arrows into the private area; main has a blocked arrow">
<g font-size="12">
<rect x="220" y="20" width="200" height="150" rx="8" class="s-blue f-blue" stroke-width="2"/>
<text x="320" y="40" text-anchor="middle" class="t-blue">class Account</text>
<rect x="240" y="52" width="160" height="56" rx="5" class="s-red f-red" stroke-width="2"/>
<text x="320" y="72" text-anchor="middle" class="t-red">private:</text><text x="320" y="90" text-anchor="middle">accountNumber, balance</text>
<text x="320" y="130" text-anchor="middle">friend void performTransaction(...);</text><text x="320" y="150" text-anchor="middle">friend class Auditor;</text>
<rect x="10" y="40" width="150" height="40" rx="6" class="s-green f-green" stroke-width="2"/><text x="85" y="64" text-anchor="middle" class="t-green">performTransaction()</text>
<rect x="480" y="40" width="150" height="40" rx="6" class="s-green f-green" stroke-width="2"/><text x="555" y="64" text-anchor="middle" class="t-green">Auditor::auditAccount()</text>
<line x1="160" y1="60" x2="238" y2="75" class="s-green" stroke-width="2"/><line x1="480" y1="60" x2="402" y2="75" class="s-green" stroke-width="2"/>
<rect x="10" y="120" width="150" height="40" rx="6" class="s-gray f-gray"/><text x="85" y="144" text-anchor="middle">main(), other code</text>
<line x1="160" y1="140" x2="230" y2="100" class="s-red" stroke-width="2" stroke-dasharray="5 4"/><text x="186" y="112" class="t-red" font-size="16">x</text>
</g></svg>
<pre><code>#include &lt;iostream&gt;
using namespace std;
class Auditor;                                   // forward declaration
class Account {
private:                                         // (1) hidden from other classes
    long accountNumber;
    double balance;
public:
    Account(long no, double bal) : accountNumber(no), balance(bal) {}
    friend void performTransaction(Account &amp;a, double deposit);   // (2) friend function
    friend class Auditor;                                         // (2) friend class
};
void performTransaction(Account &amp;a, double deposit)  // (3) not a member, but may touch private data
{
    if (deposit &gt; 0) a.balance += deposit;
}
class Auditor {
public:
    void auditAccount(const Account &amp;a) {           // (3) every member of Auditor is a friend
        cout &lt;&lt; "Account " &lt;&lt; a.accountNumber &lt;&lt; " balance = " &lt;&lt; a.balance &lt;&lt; endl;
    }
};
int main()
{
    Account acc(1001, 5000);
    Auditor au;
    au.auditAccount(acc);
    performTransaction(acc, 2500);
    au.auditAccount(acc);
    // acc.balance = 0;   // error: 'double Account::balance' is private
    return 0;
}</code></pre>
<pre><code>Account 1001 balance = 5000
Account 1001 balance = 7500</code></pre>
<div class="box"><p class="t">Part (4): evaluation (3 marks)</p>
<ul><li><b>Controlled:</b> only the function and the class named inside Account get access; the class itself decides who its friends are (friendship is granted, never taken).</li>
<li><b>Not inherited, not transitive, not mutual:</b> a class derived from Auditor, or a friend of Auditor, gets nothing; Account cannot see Auditor's privates.</li>
<li><b>Data still hidden from main:</b> <code>acc.balance = 0</code> is a compile error, so accidental changes are impossible.</li>
<li><b>Risk:</b> every friend can change anything private, so keep the list short and let friends validate (deposit &gt; 0).</li></ul></div>

<div class="box exam"><p class="t">Asked in CAT-2 D2 2025-26, Q3 (10 marks)</p><p>Merchandise system with classes Product (ID, name, base price), Inventory (private quantity) and SalesRecord (revenue = units sold x price). (a) Why is a friend function needed to compare the stock of two products? (b) class definitions, (c) a friend function that compares two Inventory objects.</p></div>
<p><b>(a)</b> quantity is private. The comparison involves <i>two</i> Inventory objects symmetrically, so it fits naturally as a non-member function; making it a friend lets it read both quantities without adding a public getter that would expose the quantity to every part of the program.</p>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;
class Product {
public:
    int id; string name; double basePrice;
    Product(int i, string n, double p) : id(i), name(n), basePrice(p) {}
};
class Inventory {
    int quantity;                                     // private
    const Product &amp;prod;
public:
    Inventory(const Product &amp;p, int q) : quantity(q), prod(p) {}
    friend void compareStock(const Inventory &amp;a, const Inventory &amp;b);
};
class SalesRecord {
    const Product &amp;prod; int unitsSold;
public:
    SalesRecord(const Product &amp;p, int u) : prod(p), unitsSold(u) {}
    double revenue() const { return unitsSold * prod.basePrice; }
};
void compareStock(const Inventory &amp;a, const Inventory &amp;b)   // friend of Inventory
{
    if (a.quantity &gt; b.quantity)      cout &lt;&lt; a.prod.name &lt;&lt; " has more stock\n";
    else if (b.quantity &gt; a.quantity) cout &lt;&lt; b.prod.name &lt;&lt; " has more stock\n";
    else                              cout &lt;&lt; "Equal stock\n";
}
int main()
{
    Product p1(1, "Shirt", 499), p2(2, "Jeans", 1299);
    Inventory i1(p1, 120), i2(p2, 75);
    SalesRecord s1(p1, 30);
    cout &lt;&lt; "Revenue from " &lt;&lt; p1.name &lt;&lt; " = " &lt;&lt; s1.revenue() &lt;&lt; endl;
    compareStock(i1, i2);
    return 0;
}</code></pre>
<pre><code>Revenue from Shirt = 14970
Shirt has more stock</code></pre>

<div class="box exam"><p class="t">Asked in CAT-2 E1 2025-26, Q4 (10 marks)</p><p>Account keeps balance and transaction history private. AuditSystem must read the transactions (friend class) and compareAccounts() must compare two balances (friend function). Implement and analyse the design and security drawbacks of friendship.</p></div>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;
class AuditSystem;
class Account {
    string owner; double balance; string history[5]; int nTx;
public:
    Account(string o, double b) : owner(o), balance(b), nTx(0) {}
    void deposit(double amt) {
        balance += amt;
        if (nTx &lt; 5) history[nTx++] = "deposit " + to_string((int)amt);
    }
    friend bool compareAccounts(const Account &amp;a, const Account &amp;b);   // friend function
    friend class AuditSystem;                                          // friend class
};
bool compareAccounts(const Account &amp;a, const Account &amp;b)
{
    return a.balance &gt; b.balance;          // reads private data directly
}
class AuditSystem {
public:
    void report(const Account &amp;a) {
        cout &lt;&lt; a.owner &lt;&lt; " balance " &lt;&lt; a.balance &lt;&lt; ", " &lt;&lt; a.nTx &lt;&lt; " transaction(s)";
        for (int i = 0; i &lt; a.nTx; i++) cout &lt;&lt; " [" &lt;&lt; a.history[i] &lt;&lt; "]";
        cout &lt;&lt; endl;
    }
};
int main()
{
    Account x("Sales", 20000), y("HR", 52000);
    x.deposit(5000); x.deposit(1500);
    AuditSystem audit;
    audit.report(x); audit.report(y);
    cout &lt;&lt; (compareAccounts(x, y) ? "Sales" : "HR") &lt;&lt; " holds more\n";
    return 0;
}</code></pre>
<pre><code>Sales balance 26500, 2 transaction(s) [deposit 5000] [deposit 1500]
HR balance 52000, 0 transaction(s)
HR holds more</code></pre>
<div class="cards">
<div class="card2 red"><b>Breaks encapsulation</b>Every friend sees and can modify all private members, not just the ones it needs (AuditSystem could alter the balance).</div>
<div class="card2 amber"><b>Tighter coupling</b>Changing Account's private layout (e.g. history to a vector) forces changes in every friend.</div>
<div class="card2 purple"><b>Whole-class friendship is coarse</b>All present and future member functions of AuditSystem become friends.</div>
<div class="card2 blue"><b>Harder to audit</b>Access rules are no longer visible from the class alone. Prefer const references (as above) so friends that only read cannot write.</div>
<div class="card2 green"><b>Still useful</b>Gives access to exactly named outsiders instead of making members public; operator overloads (&lt;&lt;) and symmetric functions need it.</div>
</div>

<h2>2. Constructors and destructors</h2>
<div class="box exam"><p class="t">Asked in CAT-2 A1 Chennai 2026, Q3 (10 marks: 2 + 2 + 6)</p><p>Base class Device (deviceName, deviceID) with a constructor and destructor that print messages; derived SmartLight and SmartThermostat with their own; in main create both objects, observe the order and explain why.</p></div>
<svg class="fig" viewBox="0 0 640 200" role="img" aria-label="Device base class with two derived classes. Construction goes base then derived; destruction goes derived then base, and later-created objects are destroyed first">
<g font-size="12">
<rect x="250" y="15" width="140" height="40" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="320" y="40" text-anchor="middle" class="t-blue">Device</text>
<rect x="110" y="120" width="140" height="40" rx="6" class="s-green f-green" stroke-width="2"/><text x="180" y="145" text-anchor="middle" class="t-green">SmartLight</text>
<rect x="390" y="120" width="160" height="40" rx="6" class="s-pink f-pink" stroke-width="2"/><text x="470" y="145" text-anchor="middle" class="t-pink">SmartThermostat</text>
<line x1="180" y1="120" x2="300" y2="57" class="s-gray" stroke-width="2"/><line x1="470" y1="120" x2="340" y2="57" class="s-gray" stroke-width="2"/>
<polygon points="300,57 288,62 296,68" class="d-gray"/><polygon points="340,57 344,68 352,62" class="d-gray"/>
<text x="20" y="190" class="t-green">build: base part first, then derived (top to bottom)</text>
<text x="380" y="190" class="t-red">destroy: exact reverse</text>
<path d="M60 150 L60 40" class="s-green" stroke-width="2" fill="none"/><polygon points="60,32 54,44 66,44" class="d-green"/>
<path d="M600 40 L600 150" class="s-red" stroke-width="2" fill="none"/><polygon points="600,158 594,146 606,146" class="d-red"/>
</g></svg>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;
class Device {
protected:
    string deviceName;
    int deviceID;
public:
    Device(string n, int id) : deviceName(n), deviceID(id) {
        cout &lt;&lt; "Device " &lt;&lt; deviceID &lt;&lt; " (" &lt;&lt; deviceName &lt;&lt; ") created\n";
    }
    ~Device() { cout &lt;&lt; "Device " &lt;&lt; deviceID &lt;&lt; " (" &lt;&lt; deviceName &lt;&lt; ") removed\n"; }
};
class SmartLight : public Device {
public:
    SmartLight(string n, int id) : Device(n, id) { cout &lt;&lt; "  SmartLight ready\n"; }
    ~SmartLight() { cout &lt;&lt; "  SmartLight switched off\n"; }
};
class SmartThermostat : public Device {
public:
    SmartThermostat(string n, int id) : Device(n, id) { cout &lt;&lt; "  SmartThermostat ready\n"; }
    ~SmartThermostat() { cout &lt;&lt; "  SmartThermostat shut down\n"; }
};
int main()
{
    SmartLight l("Hall light", 1);
    SmartThermostat t("Bedroom AC", 2);
    cout &lt;&lt; "--- end of main ---\n";
    return 0;
}</code></pre>
<pre><code>Device 1 (Hall light) created
  SmartLight ready
Device 2 (Bedroom AC) created
  SmartThermostat ready
--- end of main ---
  SmartThermostat shut down
Device 2 (Bedroom AC) removed
  SmartLight switched off
Device 1 (Hall light) removed</code></pre>
<div class="box"><p class="t">Why this order (6-mark explanation)</p>
<ol><li>A derived object <i>contains</i> a base sub-object. The derived constructor may use inherited members, so the base part must already exist: the base constructor runs first (called from the member initialiser list).</li>
<li>Destruction is the mirror image: the derived destructor may still use base members, so it runs first, then the base destructor.</li>
<li>Local objects are destroyed in reverse order of creation (stack/LIFO): t (created last) is destroyed before l.</li>
<li>Constructors and destructors are not inherited; each class writes its own and the compiler chains them automatically.</li></ol></div>

<div class="box exam"><p class="t">Asked in CAT-2 D2 2025-26, Q4(A) (6 marks)</p><p>Compare four ways of creating objects: (i) global, (ii) local static, (iii) local non-static, (iv) const object, by the order of constructor and destructor calls, lifetime and scope.</p></div>
<pre><code>#include &lt;iostream&gt;
using namespace std;
class T {
    const char *tag;
public:
    T(const char *t) : tag(t) { cout &lt;&lt; "ctor " &lt;&lt; tag &lt;&lt; endl; }
    ~T() { cout &lt;&lt; "dtor " &lt;&lt; tag &lt;&lt; endl; }
    void show() const { cout &lt;&lt; "  show " &lt;&lt; tag &lt;&lt; endl; }
};
T g("global");                         // (i) built before main starts
void f()
{
    static T s("local-static");        // (ii) built on first call only
    T l("local");                      // (iii) built on every call
    const T c("const-local");          // (iv) const: only const members can be called
    c.show();
}
int main()
{
    cout &lt;&lt; "main starts\n";
    f();
    cout &lt;&lt; "second call\n";
    f();
    cout &lt;&lt; "main ends\n";
    return 0;
}</code></pre>
<pre><code>ctor global
main starts
ctor local-static
ctor local
ctor const-local
  show const-local
dtor const-local
dtor local
second call
ctor local
ctor const-local
  show const-local
dtor const-local
dtor local
main ends
dtor local-static
dtor global</code></pre>
<div class="tw"><table>
<tr><th class="l">Kind</th><th class="l">Constructor runs</th><th class="l">Destructor runs</th><th class="l">Lifetime</th><th class="l">Scope</th></tr>
<tr><td class="l b">global</td><td class="l">before main()</td><td class="l">after main() returns (last)</td><td class="l">whole program</td><td class="l">whole file (program)</td></tr>
<tr><td class="l p">local static</td><td class="l">first time control reaches it, only once</td><td class="l">after main(), before globals (reverse order)</td><td class="l">from first call to program end</td><td class="l">the block only</td></tr>
<tr><td class="l g">local</td><td class="l">every time the block is entered</td><td class="l">every time the block ends</td><td class="l">one block execution</td><td class="l">the block</td></tr>
<tr><td class="l y">const</td><td class="l">like any local (its constructor may set data)</td><td class="l">like any local</td><td class="l">same as its storage</td><td class="l">same; only const member functions can be called on it</td></tr>
</table></div>

<div class="box exam"><p class="t">Asked in CAT-2 E1 2025-26, Q3 (10 marks)</p><p>Book class: static data member counts issued books; default, parameterised and copy constructors initialise bookID, title, author; a destructor prints a message. Demonstrate, then analyse the limitations of static members, constructors and destructors.</p></div>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;
class Book {
    int id; string title, author;
    static int issued;                                // shared by all objects
public:
    Book() : id(0), title("Unknown"), author("Unknown") { issued++; }           // default
    Book(int i, string t, string a) : id(i), title(t), author(a) { issued++; }  // parameterised
    Book(const Book &amp;b) : id(b.id), title(b.title), author(b.author) {             // copy
        issued++; cout &lt;&lt; "Copy of book " &lt;&lt; id &lt;&lt; " made\n";
    }
    ~Book() { cout &lt;&lt; "Book " &lt;&lt; id &lt;&lt; " removed\n"; }
    void show() const { cout &lt;&lt; id &lt;&lt; " " &lt;&lt; title &lt;&lt; " by " &lt;&lt; author &lt;&lt; endl; }
    static int getIssued() { return issued; }         // cannot use id/title here
};
int Book::issued = 0;
int main()
{
    Book b1;
    Book b2(1, "Wings of Fire", "Kalam");
    Book b3 = b2;                                     // copy constructor
    b1.show(); b2.show(); b3.show();
    cout &lt;&lt; "Issued today = " &lt;&lt; Book::getIssued() &lt;&lt; endl;
    {
        Book temp(9, "Temp", "X");
        cout &lt;&lt; "Issued today = " &lt;&lt; Book::getIssued() &lt;&lt; endl;
    }                                                 // temp destroyed here
    cout &lt;&lt; "end of main\n";
    return 0;
}</code></pre>
<pre><code>Copy of book 1 made
0 Unknown by Unknown
1 Wings of Fire by Kalam
1 Wings of Fire by Kalam
Issued today = 3
Issued today = 4
Book 9 removed
end of main
Book 1 removed
Book 1 removed
Book 0 removed</code></pre>
<div class="box warn"><p class="t">The limitations the question lists (explain each with this program)</p>
<ul><li>A static member function has no <code>this</code>, so <code>getIssued()</code> cannot read id or title.</li>
<li>Constructors have no return type and cannot report failure by returning a value (use exceptions); they are not inherited.</li>
<li>A destructor takes no parameters and cannot be overloaded: one per class.</li>
<li>The static counter is shared, so it cannot tell which book was issued; per-object tracking needs non-static members.</li>
<li>The counter only goes up: objects destroyed (temp) are still counted unless the destructor decrements it.</li>
<li>Destructor timing is automatic for locals (end of block, see "Book 9 removed") but for objects made with new it runs only when you call delete: forgetting it means no message and a leak.</li></ul></div>

<h2>3. Static members, inline and const functions</h2>
<div class="box exam"><p class="t">Asked in CAT-2 A1 Chennai 2026, Q4 (10 marks: 5 + 5)</p><p>Class Student with studentName, courseName and a static totalStudents incremented by the constructor; static getTotalStudents(); inline displayStudent(); create at least three students and display the total.</p></div>
<svg class="fig" viewBox="0 0 640 150" role="img" aria-label="Three Student objects each with their own name and course, all sharing a single static totalStudents equal to 3">
<g font-size="12">
<rect x="20" y="20" width="160" height="56" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="100" y="42" text-anchor="middle" class="t-blue">a: "Anu"</text><text x="100" y="62" text-anchor="middle">"SOOP"</text>
<rect x="240" y="20" width="160" height="56" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="320" y="42" text-anchor="middle" class="t-blue">b: "Bala"</text><text x="320" y="62" text-anchor="middle">"SOOP"</text>
<rect x="460" y="20" width="160" height="56" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="540" y="42" text-anchor="middle" class="t-blue">c: "Chitra"</text><text x="540" y="62" text-anchor="middle">"SOOP"</text>
<rect x="220" y="104" width="200" height="36" rx="6" class="s-purple f-purple" stroke-width="2"/><text x="320" y="127" text-anchor="middle" class="t-purple">static totalStudents = 3</text>
<line x1="100" y1="76" x2="250" y2="104" class="s-purple" stroke-dasharray="4 3"/><line x1="320" y1="76" x2="320" y2="104" class="s-purple" stroke-dasharray="4 3"/><line x1="540" y1="76" x2="390" y2="104" class="s-purple" stroke-dasharray="4 3"/>
<text x="20" y="130" class="t-mute">one copy for the class</text>
</g></svg>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;
class Student {
    string studentName, courseName;
    static int totalStudents;                    // one copy shared by all objects
public:
    Student(string s, string c) : studentName(s), courseName(c) { totalStudents++; }
    static int getTotalStudents() { return totalStudents; }   // no 'this' pointer
    void displayStudent();                       // declared here, defined inline below
};
int Student::totalStudents = 0;                  // definition outside the class
inline void Student::displayStudent()
{
    cout &lt;&lt; studentName &lt;&lt; " - " &lt;&lt; courseName &lt;&lt; endl;
}
int main()
{
    Student a("Anu", "SOOP"), b("Bala", "SOOP"), c("Chitra", "SOOP");
    a.displayStudent(); b.displayStudent(); c.displayStudent();
    cout &lt;&lt; "Total enrolled = " &lt;&lt; Student::getTotalStudents() &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>Anu - SOOP
Bala - SOOP
Chitra - SOOP
Total enrolled = 3</code></pre>
<div class="box tip"><p class="t">Points examiners look for</p><ul><li>The static member is <b>declared</b> inside the class and <b>defined</b> once outside: <code>int Student::totalStudents = 0;</code> (without it: linker error "undefined reference").</li><li>Call the static function with the class name: <code>Student::getTotalStudents()</code>.</li><li>inline is a request to replace the call with the body; functions defined inside the class are implicitly inline.</li></ul></div>

<div class="box exam"><p class="t">Asked in CAT-2 A1 Chennai 2026, Q5 (10 marks: 3 + 3 + 4)</p><p>Class Employee (private empId, name, department, salary) with a constructor and displayDetails() const. In main, create an array of Employee objects initialised by the constructor, compute the average salary, and display employees above the average.</p></div>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;
class Employee {
    int empId;
    string name, department;
    double salary;
public:
    Employee(int id = 0, string n = "", string d = "", double s = 0)
        : empId(id), name(n), department(d), salary(s) {}
    double getSalary() const { return salary; }
    void displayDetails() const {
        cout &lt;&lt; empId &lt;&lt; "  " &lt;&lt; name &lt;&lt; "  " &lt;&lt; department &lt;&lt; "  " &lt;&lt; salary &lt;&lt; endl;
    }
};
int main()
{
    const int N = 4;
    Employee e[N] = { Employee(1, "Asha", "HR", 42000), Employee(2, "Ravi", "IT", 65000),
                      Employee(3, "Meena", "IT", 58000), Employee(4, "John", "Sales", 39000) };
    double sum = 0;
    for (int i = 0; i &lt; N; i++) sum += e[i].getSalary();
    double avg = sum / N;                                    // (1)
    cout &lt;&lt; "Average salary = " &lt;&lt; avg &lt;&lt; endl;
    cout &lt;&lt; "Above average:\n";
    for (int i = 0; i &lt; N; i++)                              // (2) + (3)
        if (e[i].getSalary() &gt; avg) e[i].displayDetails();
    return 0;
}</code></pre>
<pre><code>Average salary = 51000
Above average:
2  Ravi  IT  65000
3  Meena  IT  58000</code></pre>
<p>Note the default arguments in the constructor: an array of objects needs a constructor that can be called with no arguments unless every element is initialised. <code>const</code> after displayDetails() promises it does not modify the object, so it can be called on const objects too.</p>

<div class="box exam"><p class="t">Asked in CAT-2 D2 2025-26, Q4(B) (4 marks)</p><p>Correct all errors without changing access specifiers or adding member functions:</p></div>
<pre><code>class Student
{  int rollNo;
public:
   static int count;
   Student(int rollNo) {  rollNo = rollNo;  count++; }
   void display() { cout &lt;&lt; rollNo &lt;&lt; endl; }
};
int main()
{  Student s1;
   s1.rollNo = 101;
   s1.display();
   cout&lt;&lt;count;
   return 0;
}</code></pre>
<p>What g++ actually reports for the original:</p>
<pre><code>error: no matching function for call to 'Student::Student()'
error: 'int Student::rollNo' is private within this context
error: 'count' was not declared in this scope</code></pre>
<div class="tw"><table>
<tr><th>#</th><th class="l">Error</th><th class="l">Correction</th></tr>
<tr><td>1</td><td class="l r"><code>rollNo = rollNo;</code> assigns the parameter to itself (logic error, member stays garbage)</td><td class="l g"><code>this-&gt;rollNo = rollNo;</code></td></tr>
<tr><td>2</td><td class="l r">static count declared but never defined (linker error)</td><td class="l g"><code>int Student::count = 0;</code></td></tr>
<tr><td>3</td><td class="l r"><code>Student s1;</code> needs a default constructor, none exists</td><td class="l g"><code>Student s1(101);</code></td></tr>
<tr><td>4</td><td class="l r"><code>s1.rollNo = 101;</code> rollNo is private (and we may not change specifiers)</td><td class="l g">remove; value passed through the constructor</td></tr>
<tr><td>5</td><td class="l r"><code>count</code> is not in scope inside main</td><td class="l g"><code>Student::count</code></td></tr>
</table></div>
<pre><code>#include &lt;iostream&gt;
using namespace std;
class Student
{  int rollNo;
public:
   static int count;
   Student(int rollNo) { this-&gt;rollNo = rollNo; count++; }   // fix 1: this-&gt;
   void display() { cout &lt;&lt; rollNo &lt;&lt; endl; }
};
int Student::count = 0;                                       // fix 2: define static
int main()
{  Student s1(101);                                           // fix 3 + 4
   s1.display();
   cout &lt;&lt; Student::count &lt;&lt; endl;                            // fix 5
   return 0;
}</code></pre>
<pre><code>101
1</code></pre>

<div class="box exam"><p class="t">Asked in CAT-2 E1 2025-26, Q2 (10 marks)</p><p>Class Device for a smart home (name, power status ON/OFF, energy consumption) with member functions to switch on/off and display; create several devices and explain how the program uses OOP for modularity and data protection.</p></div>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;
class Device {
    string name;           // encapsulated: private by default
    bool on;
    double watts;          // power rating
    double energy;         // kWh used so far
public:
    Device(string n, double w) : name(n), on(false), watts(w), energy(0) {}
    void switchOn()  { on = true; }
    void switchOff() { on = false; }
    void run(double hours) { if (on) energy += watts * hours / 1000; }
    void display() const {
        cout &lt;&lt; name &lt;&lt; ": " &lt;&lt; (on ? "ON " : "OFF") &lt;&lt; "  energy = " &lt;&lt; energy &lt;&lt; " kWh\n";
    }
};
int main()
{
    Device light("Light", 60), fan("Fan", 75), ac("AC", 1500);
    light.switchOn(); fan.switchOn(); ac.switchOn();
    light.run(5); fan.run(8); ac.run(2);
    fan.switchOff(); fan.run(3);          // off: no energy added
    light.display(); fan.display(); ac.display();
    return 0;
}</code></pre>
<pre><code>Light: ON   energy = 0.3 kWh
Fan: OFF  energy = 0.6 kWh
AC: ON   energy = 3 kWh</code></pre>
<p><b>OOP explanation:</b> the class bundles data with the functions that act on it (encapsulation); data members are private, so status can change only through switchOn/switchOff (data protection: no one can set negative energy); each object keeps its own state (light, fan, AC are independent); adding a new device is one more object, not new code (modularity and reuse).</p>

<h2>4. Inheritance and access</h2>
<div class="box exam"><p class="t">Asked in CAT-2 D2 2025-26, Q5 (10 marks)</p><p>From the UML: MedicalRecord (private patientID, protected treatmentPlan, public getMedicalSummary()) and Insurance (private policyNumber, claimAmount; public providerName; protected getClaimAmount(); public getInsuranceDetails(), setClaimAmount()). SpecialistDoctor inherits MedicalRecord publicly and Insurance protectedly. Which members are directly accessible inside SpecialistDoctor? Write the classes; approveTreatment() prints treatmentPlan and processClaim() prints the claim amount.</p></div>
<svg class="fig" viewBox="0 0 640 250" role="img" aria-label="UML of MedicalRecord and Insurance as bases of SpecialistDoctor, with private members marked red and accessible ones green">
<g font-size="11">
<rect x="20" y="10" width="250" height="90" rx="5" class="s-blue f-blue" stroke-width="2"/><text x="145" y="28" text-anchor="middle" class="t-blue">MedicalRecord</text>
<text x="30" y="48" class="t-red">- patientID (private: NOT accessible)</text><text x="30" y="66" class="t-green"># treatmentPlan (accessible)</text><text x="30" y="84" class="t-green">+ getMedicalSummary() (accessible)</text>
<rect x="330" y="10" width="300" height="126" rx="5" class="s-pink f-pink" stroke-width="2"/><text x="480" y="28" text-anchor="middle" class="t-pink">Insurance</text>
<text x="340" y="48" class="t-red">- policyNumber, claimAmount (NOT accessible)</text><text x="340" y="66" class="t-green">+ providerName (becomes protected)</text><text x="340" y="84" class="t-green"># getClaimAmount() (accessible)</text><text x="340" y="102" class="t-green">+ getInsuranceDetails() (becomes protected)</text><text x="340" y="120" class="t-green">+ setClaimAmount() (becomes protected)</text>
<rect x="190" y="180" width="260" height="60" rx="5" class="s-purple f-purple" stroke-width="2"/><text x="320" y="198" text-anchor="middle" class="t-purple">SpecialistDoctor</text><text x="200" y="216">- specialization</text><text x="200" y="232">+ approveTreatment(), processClaim()</text>
<line x1="145" y1="100" x2="260" y2="178" class="s-blue" stroke-width="2"/><text x="120" y="150" class="t-blue">public</text>
<line x1="480" y1="136" x2="390" y2="178" class="s-pink" stroke-width="2"/><text x="470" y="166" class="t-pink">protected</text>
</g></svg>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;
class MedicalRecord {
private:   int patientID;
protected: string treatmentPlan;
public:
    MedicalRecord(int id, string plan) : patientID(id), treatmentPlan(plan) {}
    void getMedicalSummary() { cout &lt;&lt; "Patient " &lt;&lt; patientID &lt;&lt; ": " &lt;&lt; treatmentPlan &lt;&lt; endl; }
};
class Insurance {
private:   int policyNumber; double claimAmount;
public:    string providerName;
protected: double getClaimAmount() { return claimAmount; }
public:
    Insurance(int p, double c, string prov) : policyNumber(p), claimAmount(c), providerName(prov) {}
    void getInsuranceDetails() { cout &lt;&lt; "Policy " &lt;&lt; policyNumber &lt;&lt; " by " &lt;&lt; providerName &lt;&lt; endl; }
    void setClaimAmount(double amt) { claimAmount = amt; }
};
class SpecialistDoctor : public MedicalRecord, protected Insurance {
private: string specialization;
public:
    SpecialistDoctor(int id, string plan, int pol, double amt, string prov, string spec)
        : MedicalRecord(id, plan), Insurance(pol, amt, prov), specialization(spec) {}
    void approveTreatment() {
        cout &lt;&lt; specialization &lt;&lt; " approves: " &lt;&lt; treatmentPlan &lt;&lt; endl;   // protected: OK
        // cout &lt;&lt; patientID;   // ERROR: private in MedicalRecord
    }
    void processClaim() {
        cout &lt;&lt; "Claim from " &lt;&lt; providerName                // public -&gt; protected here: OK
             &lt;&lt; " = " &lt;&lt; getClaimAmount() &lt;&lt; endl;           // protected: OK
        // cout &lt;&lt; claimAmount; // ERROR: private in Insurance
    }
};
int main()
{
    SpecialistDoctor d(7, "Angioplasty", 9001, 185000.0, "StarHealth", "Cardiologist");
    d.getMedicalSummary();        // public via public inheritance: OK
    d.approveTreatment();
    d.processClaim();
    // d.getInsuranceDetails();   // ERROR outside: became protected (protected inheritance)
    return 0;
}</code></pre>
<pre><code>Patient 7: Angioplasty
Cardiologist approves: Angioplasty
Claim from StarHealth = 185000</code></pre>
<p>What g++ says if you try the forbidden accesses (checked):</p>
<pre><code>error: 'int MedicalRecord::patientID' is private within this context
error: 'double Insurance::claimAmount' is private within this context
error: 'void Insurance::getInsuranceDetails()' is inaccessible within this context   (called from main)
error: 'std::string Insurance::providerName' is inaccessible within this context      (used from main)</code></pre>
<div class="box"><p class="t">Rule used</p><p>Private members are never accessible in a derived class. With <b>public</b> inheritance, public stays public and protected stays protected. With <b>protected</b> inheritance, public and protected members of the base both become protected in the derived class: usable inside SpecialistDoctor, invisible from main. Multiple inheritance improves modularity because MedicalRecord and Insurance are developed and tested separately and reused by other classes (e.g. a Nurse class could reuse MedicalRecord).</p></div>

<div class="box exam"><p class="t">Asked in CAT-2 E1 2025-26, Q5 (10 marks)</p><p>Employee (ID, name, basic salary). Single inheritance Employee to Manager (management allowance); hierarchical Employee to Engineer and Intern (technical allowance, stipend); multilevel Employee to Engineer to SeniorEngineer. Compute total salaries and explain how the inheritance types help reuse and organisation.</p></div>
<svg class="fig" viewBox="0 0 640 210" role="img" aria-label="Employee at the top with Manager, Engineer and Intern below; SeniorEngineer below Engineer. Labels show single, hierarchical and multilevel">
<g font-size="12">
<rect x="250" y="10" width="140" height="36" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="320" y="33" text-anchor="middle" class="t-blue">Employee</text>
<rect x="40" y="90" width="130" height="36" rx="6" class="s-green f-green" stroke-width="2"/><text x="105" y="113" text-anchor="middle" class="t-green">Manager</text>
<rect x="255" y="90" width="130" height="36" rx="6" class="s-amber f-amber" stroke-width="2"/><text x="320" y="113" text-anchor="middle" class="t-amber">Engineer</text>
<rect x="470" y="90" width="130" height="36" rx="6" class="s-amber f-amber" stroke-width="2"/><text x="535" y="113" text-anchor="middle" class="t-amber">Intern</text>
<rect x="245" y="165" width="150" height="36" rx="6" class="s-pink f-pink" stroke-width="2"/><text x="320" y="188" text-anchor="middle" class="t-pink">SeniorEngineer</text>
<line x1="105" y1="90" x2="290" y2="46" class="s-gray" stroke-width="2"/><line x1="320" y1="90" x2="320" y2="46" class="s-gray" stroke-width="2"/><line x1="535" y1="90" x2="350" y2="46" class="s-gray" stroke-width="2"/><line x1="320" y1="165" x2="320" y2="126" class="s-gray" stroke-width="2"/>
<text x="20" y="70" class="t-green">single</text><text x="450" y="70" class="t-amber">hierarchical (Engineer, Intern)</text><text x="410" y="188" class="t-pink">multilevel</text>
</g></svg>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;
class Employee {
protected:
    int id; string name; double basic;
public:
    Employee(int i, string n, double b) : id(i), name(n), basic(b) {}
    void show(double total) const {
        cout &lt;&lt; id &lt;&lt; " " &lt;&lt; name &lt;&lt; " basic " &lt;&lt; basic &lt;&lt; " total " &lt;&lt; total &lt;&lt; endl;
    }
};
class Manager : public Employee {               // single
    double mgmtAllowance;
public:
    Manager(int i, string n, double b, double a) : Employee(i, n, b), mgmtAllowance(a) {}
    double total() const { return basic + mgmtAllowance; }
};
class Engineer : public Employee {              // hierarchical (with Intern)
protected:
    double techAllowance;
public:
    Engineer(int i, string n, double b, double t) : Employee(i, n, b), techAllowance(t) {}
    double total() const { return basic + techAllowance; }
};
class Intern : public Employee {
    double stipend;
public:
    Intern(int i, string n, double s) : Employee(i, n, 0), stipend(s) {}
    double total() const { return basic + stipend; }
};
class SeniorEngineer : public Engineer {        // multilevel: Employee -&gt; Engineer -&gt; SeniorEngineer
    double leadBonus;
public:
    SeniorEngineer(int i, string n, double b, double t, double l) : Engineer(i, n, b, t), leadBonus(l) {}
    double total() const { return Engineer::total() + leadBonus; }
};
int main()
{
    Manager m(1, "Asha", 80000, 20000);
    Engineer e(2, "Ravi", 60000, 12000);
    Intern in(3, "Kiran", 15000);
    SeniorEngineer s(4, "Meena", 90000, 15000, 10000);
    m.show(m.total()); e.show(e.total()); in.show(in.total()); s.show(s.total());
    return 0;
}</code></pre>
<pre><code>1 Asha basic 80000 total 100000
2 Ravi basic 60000 total 72000
3 Kiran basic 0 total 15000
4 Meena basic 90000 total 115000</code></pre>
<p>Reuse: id, name, basic and show() are written once in Employee. Organisation: each class adds only what is new (an allowance). Multilevel lets SeniorEngineer reuse Engineer::total() and add a bonus. Because the members are protected, derived classes can use them while outsiders cannot.</p>

<div class="box warn"><p class="t">Common mistakes in CAT-2 C++ answers</p>
<ul><li>Missing <code>;</code> after the closing brace of a class.</li>
<li>Not defining the static data member outside the class.</li>
<li>Writing <code>friend</code> or <code>Account::</code> in the definition of a friend function (both are only in the declaration / not used).</li>
<li>Forgetting the forward declaration <code>class Auditor;</code> when one class names another before it is defined.</li>
<li>Thinking a derived class can read base private members. Use protected or public getters.</li>
<li>Saying "destructors run in the same order as constructors". They run in reverse.</li></ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Is friendship inherited?</div><div class="bk">No. Nor transitive, nor mutual.</div></div>
<div class="flip"><div class="fr">Base or derived constructor first?</div><div class="bk">Base first; destructors in reverse.</div></div>
<div class="flip"><div class="fr">Two locals a then b: destroyed in?</div><div class="bk">b then a (reverse of creation).</div></div>
<div class="flip"><div class="fr">Local static object built when?</div><div class="bk">First time control reaches it; destroyed after main.</div></div>
<div class="flip"><div class="fr">Static function and this?</div><div class="bk">No this pointer: only static members are usable.</div></div>
<div class="flip"><div class="fr">rollNo = rollNo in a constructor?</div><div class="bk">Self-assignment of the parameter; use this-&gt;rollNo.</div></div>
<div class="flip"><div class="fr">Protected inheritance: base public becomes?</div><div class="bk">Protected in the derived class.</div></div>
<div class="flip"><div class="fr">const object can call?</div><div class="bk">Only const member functions.</div></div>
<div class="flip"><div class="fr">Employee-&gt;Engineer-&gt;SeniorEngineer?</div><div class="bk">Multilevel inheritance.</div></div>
</div>
`,
  quiz: [
    {q: String.raw`Predict the output.<pre><code>#include &lt;iostream&gt;
using namespace std;
class A { public: A() { cout &lt;&lt; "A"; } ~A() { cout &lt;&lt; "a"; } };
class B : public A { public: B() { cout &lt;&lt; "B"; } ~B() { cout &lt;&lt; "b"; } };
int main() { B obj; cout &lt;&lt; "-"; return 0; }</code></pre>`, o: ['AB-ba', 'BA-ab', 'AB-ab', 'B-b'], a: 0, w: 'Base constructor first (A), then derived (B); at the end destructors run in reverse: derived (b), then base (a).'},
    {q: String.raw`Predict the output.<pre><code>#include &lt;iostream&gt;
using namespace std;
class C {
public:
    static int n;
    C() { n++; }
    ~C() { n--; }
};
int C::n = 0;
int main() {
    C a, b;
    { C c; cout &lt;&lt; C::n &lt;&lt; " "; }
    cout &lt;&lt; C::n &lt;&lt; endl;
    return 0;
}</code></pre>`, o: ['3 2', '3 3', '2 2', '1 1'], a: 0, w: 'a, b and c exist inside the inner block, so n = 3. When the block ends c is destroyed and its destructor decrements n to 2.'},
    {q: String.raw`Predict the output.<pre><code>#include &lt;iostream&gt;
using namespace std;
class X { public: X() { cout &lt;&lt; "X"; } };
class Y { public: Y() { cout &lt;&lt; "Y"; } };
class Z : public Y, public X { public: Z() : X(), Y() { cout &lt;&lt; "Z"; } };
int main() { Z z; cout &lt;&lt; endl; return 0; }</code></pre>`, o: ['XYZ', 'YXZ', 'ZXY', 'ZYX'], a: 1, w: 'Base classes are built in the order they are listed in the class head (Y, then X), not the order in the initialiser list. g++ even warns about the mismatch.'},
    {q: String.raw`Predict the output.<pre><code>#include &lt;iostream&gt;
using namespace std;
class P {
    int v;
public:
    P(int x) : v(x) {}
    P(const P &amp;o) : v(o.v * 2) { cout &lt;&lt; "copy "; }
    int get() const { return v; }
};
int main() {
    P a(5);
    P b = a;
    P c(b);
    cout &lt;&lt; a.get() &lt;&lt; " " &lt;&lt; b.get() &lt;&lt; " " &lt;&lt; c.get() &lt;&lt; endl;
    return 0;
}</code></pre>`, o: ['copy copy 5 10 20', 'copy 5 10 10', '5 5 5', 'copy copy 5 5 5'], a: 0, w: 'P b = a and P c(b) both call the copy constructor, which doubles the value: b = 10, c = 20, and "copy " is printed twice before the values.'},
    {q: String.raw`Predict the output.<pre><code>#include &lt;iostream&gt;
using namespace std;
class T {
    int id;
public:
    T(int i) : id(i) { cout &lt;&lt; "+" &lt;&lt; id; }
    ~T() { cout &lt;&lt; "-" &lt;&lt; id; }
};
T g(1);
int main() {
    T a(2);
    { T b(3); }
    static T s(4);
    cout &lt;&lt; " |";
    return 0;
}</code></pre>`, o: ['+1+2+3-3+4 |-2-4-1', '+1+2+3+4 |-4-3-2-1', '+2+3-3+4 |-2-4', '+1+2+3-3+4 |-4-2-1'], a: 0, w: 'Global 1 is built before main. Then 2, then 3 (destroyed at once at the end of its block), then static 4. At exit: local a(2) dies when main returns, then statics/globals in reverse order of construction: 4, then 1.'},
    {q: String.raw`Predict the output.<pre><code>#include &lt;iostream&gt;
using namespace std;
class Base { public: void show() { cout &lt;&lt; "Base "; } };
class Der : public Base { public: void show() { cout &lt;&lt; "Der "; } };
int main() {
    Der d;
    Base *p = &amp;d;
    p-&gt;show();
    d.show();
    d.Base::show();
    cout &lt;&lt; endl;
    return 0;
}</code></pre>`, o: ['Base Der Base', 'Der Der Base', 'Der Der Der', 'Base Base Base'], a: 0, w: 'show() is not virtual, so the call through a Base pointer uses the static type: Base. d.show() is Der; d.Base::show() explicitly calls Base.'},
    {q: String.raw`Predict the output.<pre><code>#include &lt;iostream&gt;
using namespace std;
class Base { public: virtual void show() { cout &lt;&lt; "Base "; } virtual ~Base() {} };
class Der : public Base { public: void show() override { cout &lt;&lt; "Der "; } };
int main() {
    Der d;
    Base *p = &amp;d;
    Base &amp;r = d;
    Base b = d;
    p-&gt;show(); r.show(); b.show();
    cout &lt;&lt; endl;
    return 0;
}</code></pre>`, o: ['Der Der Base', 'Der Der Der', 'Base Base Base', 'Base Der Base'], a: 0, w: 'virtual + pointer or reference gives dynamic binding (Der, Der). Base b = d copies only the Base part (object slicing), so b.show() is Base.'},
    {q: String.raw`Predict the output.<pre><code>#include &lt;iostream&gt;
using namespace std;
class Num {
    int v;
public:
    Num(int x) : v(x) {}
    Num &amp;add(int x) { v += x; return *this; }
    int get() const { return v; }
};
int main() {
    Num n(1);
    n.add(2).add(3).add(4);
    cout &lt;&lt; n.get() &lt;&lt; endl;
    return 0;
}</code></pre>`, o: ['10', '3', '4', '1'], a: 0, w: 'add returns *this by reference, so the calls chain on the same object: 1 + 2 + 3 + 4 = 10.'},
    {q: String.raw`Predict the output.<pre><code>#include &lt;iostream&gt;
using namespace std;
class A { public: A() { cout &lt;&lt; "A"; } ~A() { cout &lt;&lt; "~A"; } };
class B { A a; public: B() { cout &lt;&lt; "B"; } ~B() { cout &lt;&lt; "~B"; } };
int main() { B b; cout &lt;&lt; " "; return 0; }</code></pre>`, o: ['AB ~B~A', 'BA ~A~B', 'AB ~A~B', 'B ~B'], a: 0, w: 'Member objects are constructed before the body of the containing class constructor runs (A then B). Destruction is reversed: ~B body first, then the member ~A.'},
    {q: String.raw`Predict the output.<pre><code>#include &lt;iostream&gt;
using namespace std;
class Counter {
    int c;
public:
    Counter() : c(0) {}
    void inc() { c++; }
    friend void reset(Counter &amp;k);
    int get() const { return c; }
};
void reset(Counter &amp;k) { k.c = 100; }
int main() {
    Counter k;
    k.inc(); k.inc();
    reset(k);
    k.inc();
    cout &lt;&lt; k.get() &lt;&lt; endl;
    return 0;
}</code></pre>`, o: ['101', '3', '100', '2'], a: 0, w: 'inc twice gives 2; the friend function reset writes 100 directly into the private c; one more inc gives 101.'},
    {q: 'Which statement about friend functions is FALSE?', o: ['They are declared inside the class with the keyword friend', 'They are called with the object name and dot, like obj.f()', 'They can access private and protected members', 'They are not inherited'], a: 1, w: 'A friend function is not a member, so it is called like a normal function, f(obj). The other three statements are true.'},
    {q: 'The static data member count is declared in a class but never defined outside it. What happens when the program uses it?', o: ['It is 0 automatically', 'Compile error in the class', 'Linker error: undefined reference to the static member', 'Runtime crash'], a: 2, w: 'The declaration inside the class is not a definition. Without int Student::count = 0; the linker cannot find storage for it.'},
    {q: 'In class D : public B, protected C, a public member of C becomes what inside D?', o: ['public', 'protected', 'private', 'inaccessible'], a: 1, w: 'Protected inheritance turns the base\'s public and protected members into protected members of the derived class.'},
    {q: 'Which ambiguity arises in D : public B, public C when B and C both derive from A (without virtual)?', o: ['None', 'D contains two copies of A, so d.x is ambiguous', 'D cannot be compiled at all', 'A\'s constructor is never called'], a: 1, w: 'This is the diamond (multipath) problem: two A sub-objects. g++ reports "request for member x is ambiguous". Virtual inheritance (class B : virtual public A) keeps one shared copy.'}
  ],
  exam: [
    {q: 'CAT-2 style. Write a friend function that adds the private data of objects of two different classes Alpha and Beta. Explain why the forward declaration is needed.', m: 5, ans: String.raw`<pre><code>#include &lt;iostream&gt;
using namespace std;
class Beta;                                    // forward declaration needed
class Alpha {
    int a;
public:
    Alpha(int x) : a(x) {}
    friend int sum(const Alpha &amp;, const Beta &amp;);
};
class Beta {
    int b;
public:
    Beta(int y) : b(y) {}
    friend int sum(const Alpha &amp;, const Beta &amp;);
};
int sum(const Alpha &amp;p, const Beta &amp;q) { return p.a + q.b; }   // friend of both
int main() {
    Alpha x(15); Beta y(27);
    cout &lt;&lt; "Sum of private members = " &lt;&lt; sum(x, y) &lt;&lt; endl;
    return 0;
}</code></pre><pre><code>Sum of private members = 42</code></pre><p>Alpha's friend declaration mentions Beta before Beta is defined, so <code>class Beta;</code> tells the compiler that Beta is a class (an incomplete type is enough for a reference parameter). The function is a friend of both, so it can read a and b.</p><p class="t-mute">Marking: 2 classes, 2 friend function, 1 forward declaration reason.</p>`},
    {q: 'CAT-2 style (like E1 Q3 limitation). Using static members, keep track of both the number of objects ever created and the number currently alive (decrement in the destructor). Show the output for objects created in main, in an inner block and with new/delete.', m: 10, ans: String.raw`<pre><code>#include &lt;iostream&gt;
using namespace std;
class Session {
    int id;
    static int alive;                          // objects currently alive
    static int created;                        // objects ever created
public:
    Session(int i) : id(i) { alive++; created++; cout &lt;&lt; "open " &lt;&lt; id &lt;&lt; " (alive " &lt;&lt; alive &lt;&lt; ")\n"; }
    ~Session() { alive--; cout &lt;&lt; "close " &lt;&lt; id &lt;&lt; " (alive " &lt;&lt; alive &lt;&lt; ")\n"; }
    static void stats() { cout &lt;&lt; "created " &lt;&lt; created &lt;&lt; ", alive " &lt;&lt; alive &lt;&lt; endl; }
};
int Session::alive = 0;
int Session::created = 0;
int main() {
    Session a(1);
    {
        Session b(2), c(3);
        Session::stats();
    }
    Session::stats();
    Session *d = new Session(4);
    delete d;
    Session::stats();
    return 0;
}</code></pre><pre><code>open 1 (alive 1)
open 2 (alive 2)
open 3 (alive 3)
created 3, alive 3
close 3 (alive 2)
close 2 (alive 1)
created 3, alive 1
open 4 (alive 2)
close 4 (alive 1)
created 4, alive 1
close 1 (alive 0)</code></pre><p>b and c die at the end of the inner block (reverse order: 3 then 2). The object made with new lives until delete. a, the first object, dies last when main returns. A static counter is shared by all objects: one copy, defined outside the class.</p><p class="t-mute">Marking: 3 static members and definitions, 3 constructor/destructor logic, 4 correct output with explanation.</p>`},
    {q: 'CAT-2 style. Multilevel inheritance Person to Student to Graduate, each with a constructor and destructor printing a message. Show the order and explain how protected members are used.', m: 10, ans: String.raw`<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;
class Person {
protected: string name;
public:
    Person(string n) : name(n) { cout &lt;&lt; "Person(" &lt;&lt; name &lt;&lt; ")\n"; }
    ~Person() { cout &lt;&lt; "~Person\n"; }
};
class Student : public Person {
protected: int roll;
public:
    Student(string n, int r) : Person(n), roll(r) { cout &lt;&lt; "Student(" &lt;&lt; roll &lt;&lt; ")\n"; }
    ~Student() { cout &lt;&lt; "~Student\n"; }
};
class Graduate : public Student {
    string degree;
public:
    Graduate(string n, int r, string d) : Student(n, r), degree(d) { cout &lt;&lt; "Graduate(" &lt;&lt; degree &lt;&lt; ")\n"; }
    ~Graduate() { cout &lt;&lt; "~Graduate\n"; }
    void show() const { cout &lt;&lt; name &lt;&lt; " " &lt;&lt; roll &lt;&lt; " " &lt;&lt; degree &lt;&lt; endl; }  // protected members usable
};
int main() {
    Graduate g("Anu", 26, "B.Tech");
    g.show();
    return 0;
}</code></pre><pre><code>Person(Anu)
Student(26)
Graduate(B.Tech)
Anu 26 B.Tech
~Graduate
~Student
~Person</code></pre><p>Construction goes from the top of the chain (Person) down; each derived constructor passes arguments up with the initialiser list. Destruction is the reverse. name and roll are protected, so Graduate::show() can use them, but main cannot.</p>`},
    {q: 'CAT-2 style (multipath inheritance). Show the ambiguity in class D : public B, public C where B and C derive from A, and resolve it with a virtual base class.', m: 10, ans: String.raw`<p>Without virtual inheritance, D holds two A sub-objects. g++ reports for <code>d.x</code>:</p><pre><code>error: request for member 'x' is ambiguous</code></pre><p>Fix 1: qualify (<code>d.B::x</code>). Fix 2 (proper): virtual base classes:</p><pre><code>#include &lt;iostream&gt;
using namespace std;
class A { public: int x; A() : x(5) { cout &lt;&lt; "A built\n"; } };
class B : virtual public A {};
class C : virtual public A {};
class D : public B, public C {};
int main() {
    D d;
    d.x = 9;                              // only one x now: no ambiguity
    cout &lt;&lt; d.x &lt;&lt; " " &lt;&lt; d.B::x &lt;&lt; " " &lt;&lt; d.C::x &lt;&lt; endl;
    cout &lt;&lt; "sizeof(D) = " &lt;&lt; sizeof(D) &lt;&lt; endl;
    return 0;
}</code></pre><pre><code>A built
9 9 9
sizeof(D) = 24</code></pre><p>A is built once ("A built" appears once) and d.x, d.B::x and d.C::x are the same variable. D is larger (24 bytes here) because B and C carry hidden pointers to the shared A.</p><p class="t-mute">Marking: 3 diagram of the diamond, 3 error explanation, 4 corrected program and output.</p>`},
    {q: 'CAT-2 style (like D2 Q4B). Find and fix all errors: class Item { int qty; static int total; public: Item(int q):qty(q){total+=q;} void setQty(int q){qty=q;} int getQty() const { setQty(0); return qty; } static int getTotal(){ return total + qty; } }; int Item::total = 0; int main(){ const Item it(5); it.setQty(3); cout &lt;&lt; it.getQty() &lt;&lt; Item::getTotal(); }', m: 5, ans: String.raw`<p>g++ reports:</p><pre><code>error: passing 'const Item' as 'this' argument discards qualifiers   (setQty inside getQty)
error: invalid use of member 'Item::qty' in static member function
error: passing 'const Item' as 'this' argument discards qualifiers   (it.setQty(3))</code></pre><ol><li>A const member function cannot call a non-const one: remove setQty(0).</li><li>A static function has no this, so it cannot read qty: return total only.</li><li>A const object cannot call setQty: use a non-const object.</li></ol><pre><code>#include &lt;iostream&gt;
using namespace std;
class Item {
    int qty;
    static int total;
public:
    Item(int q) : qty(q) { total += q; }
    void setQty(int q) { qty = q; }
    int getQty() const { return qty; }          // const fn must not modify
    static int getTotal() { return total; }     // static fn: no access to qty
};
int Item::total = 0;
int main() {
    const Item it(5);
    Item other(7);
    other.setQty(3);                            // non-const object may change
    cout &lt;&lt; it.getQty() &lt;&lt; " " &lt;&lt; Item::getTotal() &lt;&lt; endl;
    return 0;
}</code></pre><pre><code>5 12</code></pre>`}
  ]
});

COURSE.lessons.push({
  id: 'm6-4',
  mod: 6,
  title: 'Real FAT questions solved (FAT D1 and D2, April 2026)',
  min: 90,
  hy: true,
  html: String.raw`
<p class="lead">Both April 2026 FAT papers, question by question: C (arrays, pointers, DMA, structures), C++ classes (this, static, friend, constructors, overloading), inheritance and virtual functions, and Module 5 (exceptions, templates, STL). Every program was compiled and run; the outputs are real.</p>

<div class="tw"><table>
<tr><th>Q</th><th class="l">FAT D1 (April 2026)</th><th class="l">FAT D2 (April 2026)</th></tr>
<tr><td>1</td><td class="l">(a) precedence: <i>Lesson 6.1 exam</i>; (b) storage classes: <i>Lesson 6.1</i></td><td class="l">break/continue, while/do-while: <i>Lesson 6.1</i></td></tr>
<tr><td>2</td><td class="l b">odd/even arrays, max function, recursive product</td><td class="l b">calculateTotal (by value) + findHighestSale (by reference)</td></tr>
<tr><td>3</td><td class="l b">(a) 3x3 matrix via pointer (b) realloc N+M</td><td class="l b">(a) Stock structure array OR (b) Patient with nested Report</td></tr>
<tr><td>4</td><td class="l b">nested structures: patients, address, medical</td><td class="l">text vs binary files: <i>Lesson 6.1</i></td></tr>
<tr><td>5</td><td class="l p">BankAccount: this, static, destructor</td><td class="l p">Course: default, parameterised, copy constructors</td></tr>
<tr><td>6</td><td class="l p">friend function + friend class (Inventory, Sales, Report)</td><td class="l p">friend function: private and protected access</td></tr>
<tr><td>7</td><td class="l p">(a) + overloading for complex (b) product() overloading</td><td class="l p">(a) Vehicle, Bus, Taxi OR (b) Farm diamond</td></tr>
<tr><td>8</td><td class="l g">STL list and set with iterators</td><td class="l g">virtual functions and runtime polymorphism</td></tr>
<tr><td>9</td><td class="l p">(a) multiple inheritance Professor OR (b) overriding vs overloading</td><td class="l g">bank withdrawal exception</td></tr>
<tr><td>10</td><td class="l g">(a) InvalidTemperature exception OR (b) generic stack template</td><td class="l g">STL components</td></tr>
</table></div>
<p>Colour key: blue = C (Modules 1-2), purple = classes and inheritance (Modules 3-4), green = Module 5 or polymorphism.</p>

<h2>Part 1. C questions</h2>

<div class="box exam"><p class="t">Asked in FAT D1 April 2026, Q2 (10 marks)</p><p>Read N integers into a 1-D array; separate them into odd and even arrays; a user-defined function finds the maximum of each; a recursive function computes the product of all elements of the original array; display the arrays "before and after swapping".</p></div>
<pre><code>#include &lt;stdio.h&gt;
int maxOf(int a[], int n)                    /* user-defined function */
{
    int m = a[0];
    for (int i = 1; i &lt; n; i++) if (a[i] &gt; m) m = a[i];
    return m;
}
long long product(int a[], int n)            /* recursive function */
{
    if (n == 0) return 1;                    /* base case: empty product */
    return a[n - 1] * product(a, n - 1);
}
void show(const char *label, int a[], int n)
{
    printf("%s:", label);
    for (int i = 0; i &lt; n; i++) printf(" %d", a[i]);
    printf("\n");
}
int main()
{
    int n, a[50], odd[50], even[50], no = 0, ne = 0;
    printf("Enter N and the elements: ");
    scanf("%d", &amp;n);
    for (int i = 0; i &lt; n; i++) scanf("%d", &amp;a[i]);
    printf("\n");
    show("Original", a, n);
    for (int i = 0; i &lt; n; i++) {
        if (a[i] % 2 == 0) even[ne++] = a[i];
        else               odd[no++]  = a[i];
    }
    show("Odd     ", odd, no);
    show("Even    ", even, ne);
    if (no) printf("Max odd  = %d\n", maxOf(odd, no));
    if (ne) printf("Max even = %d\n", maxOf(even, ne));
    printf("Product of all = %lld\n", product(a, n));
    /* the paper says "before and after swapping": here we swap first and last */
    int t = a[0]; a[0] = a[n - 1]; a[n - 1] = t;
    show("After swapping first and last", a, n);
    return 0;
}</code></pre>
<p>Input <code>6</code> then <code>4 7 2 9 6 3</code>:</p><pre><code>Enter N and the elements: 
Original: 4 7 2 9 6 3
Odd     : 7 9 3
Even    : 4 2 6
Max odd  = 9
Max even = 6
Product of all = 9072
After swapping first and last: 3 7 2 9 6 4</code></pre>
<div class="box note"><p class="t">About the unclear last bullet</p><p>The paper does not say what to swap. State your assumption in one comment line (here: swap first and last of the original) and do it; examiners accept a clearly stated reasonable assumption. Recursive product: base case n == 0 returns 1 (the empty product), so product(a, n) = a[n-1] x product(a, n-1). 4 x 7 x 2 x 9 x 6 x 3 = 9072.</p></div>

<div class="box exam"><p class="t">Asked in FAT D2 April 2026, Q2 (10 marks)</p><p>calculateTotal() receives 5 monthly sales and returns the total; findHighestSale() uses call by reference to store the highest sale through a pointer; main reads, calls both and displays.</p></div>
<pre><code>#include &lt;stdio.h&gt;
float calculateTotal(float s[], int n)          /* values copied in: call by value result */
{
    float t = 0;
    for (int i = 0; i &lt; n; i++) t += s[i];
    return t;
}
void findHighestSale(float s[], int n, float *high)   /* result stored through pointer */
{
    *high = s[0];
    for (int i = 1; i &lt; n; i++) if (s[i] &gt; *high) *high = s[i];
}
int main()
{
    float sales[5], total, highest;
    printf("Enter sales for 5 months: ");
    for (int i = 0; i &lt; 5; i++) scanf("%f", &amp;sales[i]);
    total = calculateTotal(sales, 5);
    findHighestSale(sales, 5, &amp;highest);
    printf("\nTotal sales = %.2f\nHighest sale = %.2f\n", total, highest);
    return 0;
}</code></pre>
<p>Input <code>12000 15500 9800 21000 17300</code>:</p><pre><code>Enter sales for 5 months: 
Total sales = 75600.00
Highest sale = 21000.00</code></pre>
<div class="box warn"><p class="t">Be precise about "call by value" with arrays</p><p>An array argument always decays to a pointer, so calculateTotal technically receives the array's address. What is passed by value is that pointer (and n). Say this in one line: it shows understanding. findHighestSale is the true call by reference: the result variable's address is passed and written through <code>*high</code>.</p></div>

<div class="box exam"><p class="t">Asked in FAT D1 April 2026, Q3 (5 + 5 marks)</p><p>(a) Read a 3 x 3 matrix, access it with a pointer and pointer arithmetic, display it and the sum of its elements. (b) Dynamically allocate N integers, then grow the block to hold M more, display all elements and release the memory.</p></div>
<svg class="fig" viewBox="0 0 640 120" role="img" aria-label="A 3 by 3 matrix is stored row after row in 9 consecutive ints; p plus i walks through them">
<g font-size="12">
<rect x="20" y="40" width="60" height="30" class="s-blue f-blue"/><text x="50" y="60" text-anchor="middle">1</text>
<rect x="80" y="40" width="60" height="30" class="s-blue f-blue"/><text x="110" y="60" text-anchor="middle">2</text>
<rect x="140" y="40" width="60" height="30" class="s-blue f-blue"/><text x="170" y="60" text-anchor="middle">3</text>
<rect x="200" y="40" width="60" height="30" class="s-teal f-teal"/><text x="230" y="60" text-anchor="middle">4</text>
<rect x="260" y="40" width="60" height="30" class="s-teal f-teal"/><text x="290" y="60" text-anchor="middle">5</text>
<rect x="320" y="40" width="60" height="30" class="s-teal f-teal"/><text x="350" y="60" text-anchor="middle">6</text>
<rect x="380" y="40" width="60" height="30" class="s-pink f-pink"/><text x="410" y="60" text-anchor="middle">7</text>
<rect x="440" y="40" width="60" height="30" class="s-pink f-pink"/><text x="470" y="60" text-anchor="middle">8</text>
<rect x="500" y="40" width="60" height="30" class="s-pink f-pink"/><text x="530" y="60" text-anchor="middle">9</text>
<text x="110" y="30" text-anchor="middle" class="t-blue">row 0</text><text x="290" y="30" text-anchor="middle" class="t-teal">row 1</text><text x="470" y="30" text-anchor="middle" class="t-pink">row 2</text>
<text x="20" y="95" class="t-amber">p = &amp;m[0][0];  *(p + i) for i = 0..8;  element m[r][c] = *(p + 3*r + c)</text>
</g></svg>
<pre><code>#include &lt;stdio.h&gt;
int main()
{
    int m[3][3], sum = 0;
    int *p = &amp;m[0][0];                         /* rows are stored one after another */
    printf("Enter 9 elements: ");
    for (int i = 0; i &lt; 9; i++) scanf("%d", p + i);
    printf("\n");
    for (int i = 0; i &lt; 9; i++) {
        printf("%4d", *(p + i));
        sum += *(p + i);
        if (i % 3 == 2) printf("\n");          /* new line after each row */
    }
    printf("Sum = %d\n", sum);
    return 0;
}</code></pre>
<pre><code>Enter 9 elements: 
   1   2   3
   4   5   6
   7   8   9
Sum = 45</code></pre>
<pre><code>#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;
int main()
{
    int n, m;
    printf("N: ");
    scanf("%d", &amp;n);
    int *a = malloc(n * sizeof(int));
    if (!a) return 1;
    for (int i = 0; i &lt; n; i++) scanf("%d", &amp;a[i]);
    printf("M: ");
    scanf("%d", &amp;m);
    int *t = realloc(a, (n + m) * sizeof(int));   /* keep old pointer until success */
    if (!t) { free(a); return 1; }
    a = t;
    for (int i = n; i &lt; n + m; i++) scanf("%d", &amp;a[i]);
    printf("\nAll elements:");
    for (int i = 0; i &lt; n + m; i++) printf(" %d", a[i]);
    printf("\n");
    free(a);
    a = NULL;                                     /* avoid dangling pointer */
    return 0;
}</code></pre>
<p>Input N = 3 (5 10 15), M = 2 (20 25):</p><pre><code>N: M: 
All elements: 5 10 15 20 25</code></pre>

<div class="box exam"><p class="t">Asked in FAT D1 April 2026, Q4 (10 marks); FAT D2 Q3(b) is the same idea</p><p>Store N patients with nested structures: ID, name, Address (city, pincode), Medical details (doctor name, consultation fee). Read, display, find the patient with the highest fee and the total fees.</p></div>
<pre><code>#include &lt;stdio.h&gt;
struct Address { char city[20]; int pincode; };
struct Medical { char doctor[20]; float fee; };
struct Patient {
    int id;
    char name[20];
    struct Address addr;      /* nested */
    struct Medical med;       /* nested */
};
int main()
{
    int n, best = 0;
    float total = 0;
    struct Patient p[20];
    scanf("%d", &amp;n);
    for (int i = 0; i &lt; n; i++)
        scanf("%d %19s %19s %d %19s %f", &amp;p[i].id, p[i].name, p[i].addr.city,
              &amp;p[i].addr.pincode, p[i].med.doctor, &amp;p[i].med.fee);
    printf("ID  Name    City       Pincode Doctor     Fee\n");
    for (int i = 0; i &lt; n; i++) {
        printf("%-3d %-7s %-10s %-7d %-10s %.2f\n", p[i].id, p[i].name, p[i].addr.city,
               p[i].addr.pincode, p[i].med.doctor, p[i].med.fee);
        total += p[i].med.fee;
        if (p[i].med.fee &gt; p[best].med.fee) best = i;
    }
    printf("Highest fee: %s (%.2f)\n", p[best].name, p[best].med.fee);
    printf("Total fees = %.2f, average = %.2f\n", total, total / n);
    return 0;
}</code></pre>
<p>Input:</p><pre><code>3
1 Anu Vellore 632014 DrRao 500
2 Bala Chennai 600001 DrSen 1200
3 Chitra Katpadi 632007 DrRao 800</code></pre><p>Output:</p><pre><code>ID  Name    City       Pincode Doctor     Fee
1   Anu     Vellore    632014  DrRao      500.00
2   Bala    Chennai    600001  DrSen      1200.00
3   Chitra  Katpadi    632007  DrRao      800.00
Highest fee: Bala (1200.00)
Total fees = 2500.00, average = 833.33</code></pre>
<p>FAT D2 Q3(b) asks the same with a nested structure Report (doctor, diagnosis, fee) inside Patient, for 5 patients, and also the average fee: the program above already prints the average; rename the inner structure and add a diagnosis field.</p>

<div class="box exam"><p class="t">Asked in FAT D2 April 2026, Q3(a) (10 marks)</p><p>Structure Stock (ID, company name, number of shares, price per share); array of 5 stocks; total value = shares x price; display all with total value and the company with the highest value.</p></div>
<pre><code>#include &lt;stdio.h&gt;
struct Stock {
    int id;
    char company[30];
    int shares;
    float price;
};
int main()
{
    struct Stock s[5];
    float value[5];
    int best = 0;
    for (int i = 0; i &lt; 5; i++) {
        scanf("%d %29s %d %f", &amp;s[i].id, s[i].company, &amp;s[i].shares, &amp;s[i].price);
        value[i] = s[i].shares * s[i].price;
        if (value[i] &gt; value[best]) best = i;
    }
    printf("ID   Company   Shares  Price    Total value\n");
    for (int i = 0; i &lt; 5; i++)
        printf("%-4d %-9s %-7d %-8.2f %.2f\n", s[i].id, s[i].company, s[i].shares, s[i].price, value[i]);
    printf("Highest stock value: %s (%.2f)\n", s[best].company, value[best]);
    return 0;
}</code></pre>
<pre><code>ID   Company   Shares  Price    Total value
1    TCS       100     3500.00  350000.00
2    Infosys   250     1500.00  375000.00
3    Wipro     400     450.50   180200.00
4    HDFC      120     1650.00  198000.00
5    ITC       900     410.00   369000.00
Highest stock value: Infosys (375000.00)</code></pre>

<h2>Part 2. Classes, constructors, friend, overloading</h2>

<div class="box exam"><p class="t">Asked in FAT D1 April 2026, Q5 (10 marks)</p><p>Class BankAccount with private account number, holder name and balance; deposit, withdraw (check balance), display; constructor; destructor printing a message; use the this pointer; a static data member counting accounts and a static function to show it.</p></div>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;
class BankAccount {
private:
    long accNo;
    string name;
    double balance;
    static int count;                                   // shared counter
public:
    BankAccount(long accNo, string name, double balance) {
        this-&gt;accNo = accNo;                            // 'this' separates member from parameter
        this-&gt;name = name;
        this-&gt;balance = balance;
        count++;
    }
    ~BankAccount() { cout &lt;&lt; "Account " &lt;&lt; accNo &lt;&lt; " closed\n"; }
    BankAccount &amp;deposit(double amt) { balance += amt; return *this; }   // returns current object
    void withdraw(double amt) {
        if (amt &gt; balance) cout &lt;&lt; "Insufficient balance in " &lt;&lt; accNo &lt;&lt; endl;
        else balance -= amt;
    }
    void display() const { cout &lt;&lt; accNo &lt;&lt; " " &lt;&lt; name &lt;&lt; " balance " &lt;&lt; balance &lt;&lt; endl; }
    static void showCount() { cout &lt;&lt; "Accounts created: " &lt;&lt; count &lt;&lt; endl; }
};
int BankAccount::count = 0;
int main()
{
    BankAccount a(101, "Anu", 5000), b(102, "Bala", 1000);
    a.deposit(1000).deposit(500);       // chaining works because deposit returns *this
    b.withdraw(3000);
    a.withdraw(2000);
    a.display(); b.display();
    BankAccount::showCount();
    return 0;
}</code></pre>
<pre><code>Insufficient balance in 102
101 Anu balance 4500
102 Bala balance 1000
Accounts created: 2
Account 102 closed
Account 101 closed</code></pre>
<p>Two uses of <code>this</code> are shown: (1) <code>this-&gt;accNo = accNo</code> separates the member from the parameter with the same name; (2) <code>return *this</code> returns the current object so calls can be chained. Destructors run in reverse order of creation (102 before 101).</p>

<div class="box exam"><p class="t">Asked in FAT D2 April 2026, Q5 (10 marks)</p><p>Class Course (ID, name, credits, fee per credit) with default, parameterised and copy constructors; calculateFee() = credits x fee per credit; applyDiscount() gives 10% off when credits are 4 or more; display(); create one object with each constructor.</p></div>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;
class Course {
    string id, name;
    int credits;
    double feePerCredit;
public:
    Course() : id("NA"), name("Not assigned"), credits(0), feePerCredit(0) {}         // default
    Course(string i, string n, int c, double f)                                     // parameterised
        : id(i), name(n), credits(c), feePerCredit(f) {}
    Course(const Course &amp;o)                                                           // copy
        : id(o.id), name(o.name), credits(o.credits), feePerCredit(o.feePerCredit) {}
    double calculateFee() const { return credits * feePerCredit; }
    double applyDiscount() const {
        double fee = calculateFee();
        return credits &gt;= 4 ? fee * 0.9 : fee;          // 10% off for 4+ credits
    }
    void display() const {
        cout &lt;&lt; id &lt;&lt; " " &lt;&lt; name &lt;&lt; " credits " &lt;&lt; credits &lt;&lt; " total " &lt;&lt; calculateFee()
             &lt;&lt; " final " &lt;&lt; applyDiscount() &lt;&lt; endl;
    }
};
int main()
{
    Course c1;                                         // default constructor
    Course c2("BACSE104", "SOOP", 4, 2500);            // parameterised constructor
    Course c3(c2);                                     // copy constructor
    Course c4("BAMAT101", "Calculus", 3, 2500);
    c1.display(); c2.display(); c3.display(); c4.display();
    return 0;
}</code></pre>
<pre><code>NA Not assigned credits 0 total 0 final 0
BACSE104 SOOP credits 4 total 10000 final 9000
BACSE104 SOOP credits 4 total 10000 final 9000
BAMAT101 Calculus credits 3 total 7500 final 7500</code></pre>

<div class="box exam"><p class="t">Asked in FAT D1 April 2026, Q6 (10 marks)</p><p>Classes Inventory (product, available quantity, unit price) and Sales (quantity sold) with private data. A friend function computes the sales amount and the remaining stock; a friend class Report prints a complete summary using the private members of both.</p></div>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;
class Sales;                                         // forward declaration
class Inventory {
    string product; int qty; double price;
public:
    Inventory(string p, int q, double pr) : product(p), qty(q), price(pr) {}
    void display() const { cout &lt;&lt; product &lt;&lt; ": " &lt;&lt; qty &lt;&lt; " in stock @ " &lt;&lt; price &lt;&lt; endl; }
    friend void computeSale(Inventory &amp;, const Sales &amp;);
    friend class Report;
};
class Sales {
    int qtySold;
public:
    Sales(int q) : qtySold(q) {}
    void display() const { cout &lt;&lt; "Sold: " &lt;&lt; qtySold &lt;&lt; endl; }
    friend void computeSale(Inventory &amp;, const Sales &amp;);
    friend class Report;
};
void computeSale(Inventory &amp;inv, const Sales &amp;s)     // friend of BOTH classes
{
    double amount = s.qtySold * inv.price;
    inv.qty -= s.qtySold;                            // remaining stock
    cout &lt;&lt; "Sales amount = " &lt;&lt; amount &lt;&lt; ", remaining stock = " &lt;&lt; inv.qty &lt;&lt; endl;
}
class Report {                                       // friend class of both
public:
    void summary(const Inventory &amp;inv, const Sales &amp;s) {
        cout &lt;&lt; "REPORT  " &lt;&lt; inv.product &lt;&lt; " | sold " &lt;&lt; s.qtySold
             &lt;&lt; " | left " &lt;&lt; inv.qty &lt;&lt; " | revenue " &lt;&lt; s.qtySold * inv.price &lt;&lt; endl;
    }
};
int main()
{
    Inventory inv("Notebook", 200, 45.5);
    Sales s(60);
    inv.display(); s.display();
    computeSale(inv, s);
    Report r;
    r.summary(inv, s);
    return 0;
}</code></pre>
<pre><code>Notebook: 200 in stock @ 45.5
Sold: 60
Sales amount = 2730, remaining stock = 140
REPORT  Notebook | sold 60 | left 140 | revenue 2730</code></pre>

<div class="box exam"><p class="t">Asked in FAT D2 April 2026, Q6 (10 marks)</p><p>Show how a friend function accesses private and protected members, with a program; list the key characteristics of a friend function.</p></div>
<pre><code>#include &lt;iostream&gt;
using namespace std;
class Box {
private:
    double length;
protected:
    double width;
public:
    Box(double l, double w) : length(l), width(w) {}
    friend double area(const Box &amp;b);   // declared inside, but NOT a member
};
double area(const Box &amp;b)               // defined without Box:: and without 'friend'
{
    return b.length * b.width;          // private and protected both reachable
}
int main()
{
    Box b(4.5, 2);
    cout &lt;&lt; "Area = " &lt;&lt; area(b) &lt;&lt; endl;   // called like a normal function, no b.area()
    return 0;
}</code></pre>
<pre><code>Area = 9</code></pre>
<div class="box"><p class="t">Characteristics of a friend function</p><ol><li>Declared inside the class with <code>friend</code>; defined outside like a normal function (no <code>Box::</code>, no <code>friend</code>).</li><li>Not a member: not in the class scope, has no this pointer, called as <code>area(b)</code> not <code>b.area()</code>.</li><li>Can access private and protected members, but only through an object passed to it.</li><li>The declaration can go in any section (public/private); the access label does not matter.</li><li>Friendship is not inherited, not transitive and not mutual.</li><li>One function can be a friend of several classes (needs forward declarations).</li></ol></div>

<div class="box exam"><p class="t">Asked in FAT D1 April 2026, Q7 (5 + 5 marks)</p><p>(a) Overload + to add two complex numbers and display a + bi. (b) Class Calculator with product() for two ints, two floats and three ints (function overloading).</p></div>
<pre><code>#include &lt;iostream&gt;
using namespace std;
class Complex {
    double re, im;
public:
    Complex(double r = 0, double i = 0) : re(r), im(i) {}
    Complex operator+(const Complex &amp;c) const {      // member operator function
        return Complex(re + c.re, im + c.im);
    }
    void show() const { cout &lt;&lt; re &lt;&lt; (im &lt; 0 ? " - " : " + ") &lt;&lt; (im &lt; 0 ? -im : im) &lt;&lt; "i\n"; }
};
int main()
{
    Complex a(3, 4), b(2, -7);
    Complex c = a + b;          // compiler calls a.operator+(b)
    c.show();
    return 0;
}</code></pre>
<pre><code>5 - 3i</code></pre>
<pre><code>#include &lt;iostream&gt;
using namespace std;
class Calculator {
public:
    int product(int a, int b)          { return a * b; }
    float product(float a, float b)    { return a * b; }
    int product(int a, int b, int c)   { return a * b * c; }
};
int main()
{
    Calculator c;
    cout &lt;&lt; c.product(6, 7) &lt;&lt; endl;           // (int, int)
    cout &lt;&lt; c.product(2.5f, 4.2f) &lt;&lt; endl;     // (float, float)
    cout &lt;&lt; c.product(2, 3, 4) &lt;&lt; endl;        // (int, int, int)
    return 0;
}</code></pre>
<pre><code>42
10.5
24</code></pre>
<p>The compiler picks the overload from the number and types of arguments at compile time (static polymorphism). Note <code>2.5f</code>: without the f the arguments are double and the call (double, double) would be ambiguous between the int and float versions.</p>

<h2>Part 3. Inheritance and polymorphism</h2>

<div class="box exam"><p class="t">Asked in FAT D2 April 2026, Q7(a) (10 marks)</p><p>Base Vehicle (ID, name, distance); derived Bus (passengers, fare per passenger: revenue = passengers x fare) and Taxi (fare per km: revenue = distance x fare per km). Read, compute and display; identify the type of inheritance.</p></div>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;
class Vehicle {
protected:
    int id; string name; double distance;
public:
    void readBase(int i, string n, double d) { id = i; name = n; distance = d; }
    void showBase() const { cout &lt;&lt; id &lt;&lt; " " &lt;&lt; name &lt;&lt; " " &lt;&lt; distance &lt;&lt; " km"; }
};
class Bus : public Vehicle {                  // Vehicle -&gt; Bus
    int passengers; double fare;
public:
    void read(int i, string n, double d, int p, double f) { readBase(i, n, d); passengers = p; fare = f; }
    double revenue() const { return passengers * fare; }
    void display() const { showBase(); cout &lt;&lt; "  Bus revenue = " &lt;&lt; revenue() &lt;&lt; endl; }
};
class Taxi : public Vehicle {                 // Vehicle -&gt; Taxi  (hierarchical)
    double farePerKm;
public:
    void read(int i, string n, double d, double f) { readBase(i, n, d); farePerKm = f; }
    double revenue() const { return distance * farePerKm; }
    void display() const { showBase(); cout &lt;&lt; "  Taxi revenue = " &lt;&lt; revenue() &lt;&lt; endl; }
};
int main()
{
    Bus b; Taxi t;
    b.read(11, "Route21", 180, 320, 25);
    t.read(42, "CityCab", 140, 18);
    b.display(); t.display();
    return 0;
}</code></pre>
<pre><code>11 Route21 180 km  Bus revenue = 8000
42 CityCab 140 km  Taxi revenue = 2520</code></pre>
<p><b>Type:</b> hierarchical inheritance (one base, two derived classes). Revenues: 320 x 25 = 8000, 140 x 18 = 2520.</p>

<div class="box exam"><p class="t">Asked in FAT D2 April 2026, Q7(b) (10 marks)</p><p>Farm (ID, farmer, land area) is inherited publicly by CropProduction (yield in tons) and Irrigation (water in litres); FarmAnalysis inherits both. Compute yield per acre = yield / area and water efficiency = yield / water.</p></div>
<svg class="fig" viewBox="0 0 640 200" role="img" aria-label="Diamond: Farm at top, CropProduction and Irrigation in the middle with virtual inheritance, FarmAnalysis at the bottom with one shared Farm part">
<g font-size="12">
<rect x="250" y="10" width="140" height="36" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="320" y="33" text-anchor="middle" class="t-blue">Farm</text>
<rect x="80" y="80" width="170" height="36" rx="6" class="s-green f-green" stroke-width="2"/><text x="165" y="103" text-anchor="middle" class="t-green">CropProduction</text>
<rect x="390" y="80" width="170" height="36" rx="6" class="s-teal f-teal" stroke-width="2"/><text x="475" y="103" text-anchor="middle" class="t-teal">Irrigation</text>
<rect x="235" y="150" width="170" height="36" rx="6" class="s-purple f-purple" stroke-width="2"/><text x="320" y="173" text-anchor="middle" class="t-purple">FarmAnalysis</text>
<line x1="165" y1="80" x2="285" y2="46" class="s-amber" stroke-width="2" stroke-dasharray="6 3"/><line x1="475" y1="80" x2="355" y2="46" class="s-amber" stroke-width="2" stroke-dasharray="6 3"/>
<line x1="165" y1="116" x2="285" y2="150" class="s-gray" stroke-width="2"/><line x1="475" y1="116" x2="355" y2="150" class="s-gray" stroke-width="2"/>
<text x="20" y="60" class="t-amber">virtual public</text><text x="540" y="60" class="t-amber">virtual public</text>
<text x="20" y="190" class="t-mute">hybrid (multiple + hierarchical) = multipath / diamond</text>
</g></svg>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;
class Farm {
protected:
    int farmID; string farmer; double area;
public:
    Farm() { cout &lt;&lt; "Farm built once\n"; }
};
class CropProduction : virtual public Farm {      // virtual: share ONE Farm part
protected:
    double yield;                                 // tons
};
class Irrigation : virtual public Farm {
protected:
    double water;                                 // litres
};
class FarmAnalysis : public CropProduction, public Irrigation {
public:
    void read(int id, string f, double a, double y, double w) {
        farmID = id; farmer = f; area = a; yield = y; water = w;   // no ambiguity
    }
    void display() const {
        cout &lt;&lt; "Farm " &lt;&lt; farmID &lt;&lt; " (" &lt;&lt; farmer &lt;&lt; "), " &lt;&lt; area &lt;&lt; " acres\n";
        cout &lt;&lt; "Yield per acre   = " &lt;&lt; yield / area &lt;&lt; " t/acre\n";
        cout &lt;&lt; "Water efficiency = " &lt;&lt; yield / water &lt;&lt; " t/litre\n";
    }
};
int main()
{
    FarmAnalysis fa;
    fa.read(7, "Murugan", 12.5, 50, 200000);
    fa.display();
    return 0;
}</code></pre>
<pre><code>Farm built once
Farm 7 (Murugan), 12.5 acres
Yield per acre   = 4 t/acre
Water efficiency = 0.00025 t/litre</code></pre>
<div class="box warn"><p class="t">Why virtual base classes here</p><p>Without <code>virtual</code>, FarmAnalysis would contain two Farm parts, and <code>farmID = id</code> would be ambiguous (compile error). With virtual inheritance there is one shared Farm ("Farm built once"). 50 t / 12.5 acres = 4 t per acre; 50 / 200000 = 0.00025 t per litre.</p></div>

<div class="box exam"><p class="t">Asked in FAT D1 April 2026, Q9(a) (10 marks)</p><p>Teacher (name, subject) and Researcher (research area, publications) are both inherited by Professor. Analyse how multiple inheritance combines attributes and behaviour; advantages, design challenges, object creation and member access.</p></div>
<pre><code>#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;
class Teacher {
protected:
    string name, subject;
public:
    Teacher(string n, string s) : name(n), subject(s) { cout &lt;&lt; "Teacher part built\n"; }
    void teach() const { cout &lt;&lt; name &lt;&lt; " teaches " &lt;&lt; subject &lt;&lt; endl; }
};
class Researcher {
protected:
    string area; int publications;
public:
    Researcher(string a, int p) : area(a), publications(p) { cout &lt;&lt; "Researcher part built\n"; }
    void research() const { cout &lt;&lt; "Works on " &lt;&lt; area &lt;&lt; ", " &lt;&lt; publications &lt;&lt; " papers\n"; }
};
class Professor : public Teacher, public Researcher {    // multiple inheritance
public:
    Professor(string n, string s, string a, int p)
        : Researcher(a, p), Teacher(n, s) {                // order here is NOT the build order
        cout &lt;&lt; "Professor built\n";
    }
    void profile() const { teach(); research(); }
};
int main()
{
    Professor p("Dr. Rao", "OOP", "Machine Learning", 42);
    p.profile();
    p.teach();                                             // inherited members used directly
    return 0;
}</code></pre>
<pre><code>Teacher part built
Researcher part built
Professor built
Dr. Rao teaches OOP
Works on Machine Learning, 42 papers
Dr. Rao teaches OOP</code></pre>
<div class="cards">
<div class="card2 green"><b>Advantages</b>Professor reuses both classes without copying code; each base is tested separately; a Professor object can be used wherever a Teacher or a Researcher is expected.</div>
<div class="card2 amber"><b>Object creation</b>Bases are built in the order of the class head (Teacher, then Researcher), whatever the order in the initialiser list (g++ warns about the mismatch), then the Professor body. Destruction is reversed.</div>
<div class="card2 red"><b>Challenges</b>Name clashes (if both had name, p.name is ambiguous: use Teacher::name); the diamond problem if both derive from a common Person (fix: virtual inheritance); more complex constructors and tighter coupling.</div>
<div class="card2 blue"><b>Member access</b>Public members of both bases are public in Professor (public inheritance); protected ones are usable inside Professor (profile() calls teach() and research()); private ones are not.</div>
</div>

<div class="box exam"><p class="t">Asked in FAT D1 April 2026, Q9(b) (10 marks); FAT D2 Q8 asks the same idea</p><p>Base Account with calculateInterest(); SavingsAccount and CurrentAccount override it. Analyse how overriding gives different behaviour; compare overriding and overloading. (D2 Q8: justify virtual functions and show runtime polymorphism.)</p></div>
<pre><code>#include &lt;iostream&gt;
using namespace std;
class Account {
protected:
    double balance;
public:
    Account(double b) : balance(b) {}
    virtual double calculateInterest() const { return 0; }
    virtual ~Account() {}
};
class SavingsAccount : public Account {
public:
    SavingsAccount(double b) : Account(b) {}
    double calculateInterest() const override { return balance * 0.04; }   // 4% a year
};
class CurrentAccount : public Account {
public:
    CurrentAccount(double b) : Account(b) {}
    double calculateInterest() const override { return 0; }               // no interest
};
int main()
{
    Account *acc[2] = { new SavingsAccount(50000), new CurrentAccount(80000) };
    for (int i = 0; i &lt; 2; i++)
        cout &lt;&lt; "Interest = " &lt;&lt; acc[i]-&gt;calculateInterest() &lt;&lt; endl;   // runtime choice
    for (int i = 0; i &lt; 2; i++) delete acc[i];
    return 0;
}</code></pre>
<pre><code>Interest = 2000
Interest = 0</code></pre>
<pre><code>#include &lt;iostream&gt;
using namespace std;
class Shape {
public:
    virtual double area() const { return 0; }          // virtual: decided at run time
    void name() const { cout &lt;&lt; "Shape"; }             // non-virtual: decided at compile time
    virtual ~Shape() {}
};
class Circle : public Shape {
    double r;
public:
    Circle(double r) : r(r) {}
    double area() const override { return 3.14 * r * r; }
    void name() const { cout &lt;&lt; "Circle"; }
};
class Rect : public Shape {
    double l, w;
public:
    Rect(double l, double w) : l(l), w(w) {}
    double area() const override { return l * w; }
    void name() const { cout &lt;&lt; "Rect"; }
};
int main()
{
    Shape *s[2] = { new Circle(2), new Rect(3, 4) };
    for (int i = 0; i &lt; 2; i++) {
        s[i]-&gt;name();                                  // always Shape (static binding)
        cout &lt;&lt; " area = " &lt;&lt; s[i]-&gt;area() &lt;&lt; endl;    // Circle / Rect (dynamic binding)
    }
    for (int i = 0; i &lt; 2; i++) delete s[i];
    return 0;
}</code></pre>
<pre><code>Shape area = 12.56
Shape area = 12</code></pre>
<svg class="fig" viewBox="0 0 640 150" role="img" aria-label="A Shape pointer points to a Circle object; the object's hidden vptr points to Circle's vtable whose area entry is Circle::area">
<g font-size="12">
<rect x="20" y="50" width="100" height="36" rx="6" class="s-amber f-amber" stroke-width="2"/><text x="70" y="73" text-anchor="middle" class="t-amber">Shape *s[0]</text>
<rect x="190" y="30" width="150" height="76" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="265" y="50" text-anchor="middle" class="t-blue">Circle object</text><text x="265" y="72" text-anchor="middle">vptr</text><text x="265" y="92" text-anchor="middle">r = 2</text>
<rect x="420" y="30" width="200" height="56" rx="6" class="s-green f-green" stroke-width="2"/><text x="520" y="50" text-anchor="middle" class="t-green">Circle vtable</text><text x="520" y="72" text-anchor="middle">area -&gt; Circle::area</text>
<line x1="120" y1="68" x2="188" y2="68" class="s-amber" stroke-width="2"/><line x1="290" y1="68" x2="418" y2="62" class="s-green" stroke-width="2"/>
<text x="20" y="135" class="t-mute">virtual call: follow vptr at run time. Non-virtual name(): fixed at compile time from the pointer type (Shape).</text>
</g></svg>
<div class="tw"><table>
<tr><th class="l">Point</th><th class="l">Overloading</th><th class="l">Overriding</th></tr>
<tr><td class="l">Where</td><td class="l">same scope (one class)</td><td class="l">base and derived classes</td></tr>
<tr><td class="l">Signature</td><td class="l">must differ (number/types of parameters)</td><td class="l">must be the same</td></tr>
<tr><td class="l">Binding</td><td class="l">compile time (static)</td><td class="l">run time when virtual (dynamic)</td></tr>
<tr><td class="l">Keyword</td><td class="l">none</td><td class="l"><code>virtual</code> in base; <code>override</code> recommended</td></tr>
<tr><td class="l">Inheritance needed?</td><td class="l">no</td><td class="l">yes</td></tr>
<tr><td class="l">Similarity</td><td class="l" colspan="2">same function name, several behaviours: both are forms of polymorphism</td></tr>
</table></div>

<h2>Part 4. Module 5: exceptions, templates, STL</h2>
<div class="box exam"><p class="t">Asked in FAT D1 April 2026, Q10(a) (10 marks)</p><p>Class TemperatureConverter converts Celsius to Fahrenheit, F = (9/5)C + 32. A user-defined exception InvalidTemperature is thrown when the temperature is below absolute zero (-273.15 C). Handle it.</p></div>
<svg class="fig" viewBox="0 0 640 130" role="img" aria-label="try block calls toFahrenheit; if c is below minus 273.15 a throw jumps to the catch block; the loop continues">
<g font-size="12">
<rect x="20" y="40" width="150" height="44" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="95" y="66" text-anchor="middle" class="t-blue">try: toFahrenheit(c)</text>
<rect x="240" y="10" width="160" height="40" rx="6" class="s-green f-green" stroke-width="2"/><text x="320" y="35" text-anchor="middle" class="t-green">ok: print F</text>
<rect x="240" y="76" width="160" height="40" rx="6" class="s-red f-red" stroke-width="2"/><text x="320" y="101" text-anchor="middle" class="t-red">throw InvalidTemperature</text>
<rect x="460" y="76" width="160" height="40" rx="6" class="s-amber f-amber" stroke-width="2"/><text x="540" y="101" text-anchor="middle" class="t-amber">catch: print error</text>
<line x1="170" y1="55" x2="238" y2="32" class="s-green" stroke-width="2"/><line x1="170" y1="70" x2="238" y2="94" class="s-red" stroke-width="2"/><line x1="400" y1="96" x2="458" y2="96" class="s-red" stroke-width="2"/>
<text x="460" y="40" class="t-mute">loop continues either way</text>
</g></svg>
<pre><code>#include &lt;iostream&gt;
using namespace std;
class InvalidTemperature {                       // user-defined exception class
    double value;
public:
    InvalidTemperature(double v) : value(v) {}
    double getValue() const { return value; }
};
class TemperatureConverter {
public:
    double toFahrenheit(double c) {
        if (c &lt; -273.15) throw InvalidTemperature(c);   // throw an object
        return (9.0 / 5.0) * c + 32;
    }
};
int main()
{
    TemperatureConverter tc;
    double inputs[] = {100, -40, -300, 37};
    for (double c : inputs) {
        try {
            double f = tc.toFahrenheit(c);                 // may throw
            cout &lt;&lt; c &lt;&lt; " C = " &lt;&lt; f &lt;&lt; " F\n";           // skipped if it threw
        } catch (const InvalidTemperature &amp;e) {
            cout &lt;&lt; "Error: " &lt;&lt; e.getValue() &lt;&lt; " C is below absolute zero\n";
        }
    }
    cout &lt;&lt; "Program continues normally\n";
    return 0;
}</code></pre>
<pre><code>100 C = 212 F
-40 C = -40 F
Error: -300 C is below absolute zero
37 C = 98.6 F
Program continues normally</code></pre>
<p>Checks: 100 C = 180 + 32 = 212 F; -40 C = -72 + 32 = -40 F; 37 C = 66.6 + 32 = 98.6 F. Write <code>9.0 / 5.0</code>: <code>9 / 5</code> is integer division and gives 1.</p>

<div class="box exam"><p class="t">Asked in FAT D2 April 2026, Q9 (10 marks)</p><p>A withdrawal larger than the balance must raise an exception and print a message without terminating the program. Explain the constructs used.</p></div>
<pre><code>#include &lt;iostream&gt;
#include &lt;stdexcept&gt;
using namespace std;
class Account {
    double balance;
public:
    Account(double b) : balance(b) {}
    void withdraw(double amt) {
        if (amt &gt; balance)
            throw runtime_error("Insufficient balance");   // raise
        balance -= amt;
    }
    double getBalance() const { return balance; }
};
int main()
{
    Account a(10000);
    double requests[] = {2500, 9000, 4000};
    for (double r : requests) {
        try {                                              // monitor
            a.withdraw(r);
            cout &lt;&lt; "Withdrew " &lt;&lt; r &lt;&lt; ", balance " &lt;&lt; a.getBalance() &lt;&lt; endl;
        } catch (const runtime_error &amp;e) {                 // handle
            cout &lt;&lt; "Cannot withdraw " &lt;&lt; r &lt;&lt; ": " &lt;&lt; e.what() &lt;&lt; endl;
        }
    }
    cout &lt;&lt; "Final balance " &lt;&lt; a.getBalance() &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>Withdrew 2500, balance 7500
Cannot withdraw 9000: Insufficient balance
Withdrew 4000, balance 3500
Final balance 3500</code></pre>
<p><b>try</b> marks the code to watch; <b>throw</b> raises an exception object (here the standard runtime_error with a message); <b>catch</b> receives it by const reference and handles it; control then continues after the catch, so the next request is still processed. The 9000 request fails because only 7500 is left.</p>

<div class="box exam"><p class="t">Asked in FAT D1 April 2026, Q10(b) (10 marks)</p><p>A generic stack with a class template supporting push, pop and display, handling overflow and underflow; demonstrate with int and float.</p></div>
<pre><code>#include &lt;iostream&gt;
using namespace std;
template &lt;class T, int SIZE = 3&gt;
class Stack {
    T data[SIZE];
    int top;
public:
    Stack() : top(-1) {}
    void push(T x) {
        if (top == SIZE - 1) { cout &lt;&lt; "Stack overflow, cannot push " &lt;&lt; x &lt;&lt; endl; return; }
        data[++top] = x;
    }
    void pop() {
        if (top == -1) { cout &lt;&lt; "Stack underflow\n"; return; }
        cout &lt;&lt; "Popped " &lt;&lt; data[top--] &lt;&lt; endl;
    }
    void display() const {
        cout &lt;&lt; "Stack (top first):";
        for (int i = top; i &gt;= 0; i--) cout &lt;&lt; " " &lt;&lt; data[i];
        cout &lt;&lt; endl;
    }
};
int main()
{
    Stack&lt;int&gt; si;
    si.push(10); si.push(20); si.push(30); si.push(40);   // 4th push overflows
    si.display();
    si.pop();
    Stack&lt;float&gt; sf;
    sf.push(1.5f); sf.push(2.75f);
    sf.display();
    sf.pop(); sf.pop(); sf.pop();                         // 3rd pop underflows
    return 0;
}</code></pre>
<pre><code>Stack overflow, cannot push 40
Stack (top first): 30 20 10
Popped 30
Stack (top first): 2.75 1.5
Popped 2.75
Popped 1.5
Stack underflow</code></pre>
<p>The compiler generates two separate classes, Stack&lt;int, 3&gt; and Stack&lt;float, 3&gt;, from one template. SIZE is a non-type template parameter with default value 3.</p>

<div class="box exam"><p class="t">Asked in FAT D1 April 2026, Q8 (10 marks)</p><p>Explain STL containers list and set, their characteristics, and how iterators traverse them, with examples.</p></div>
<pre><code>#include &lt;iostream&gt;
#include &lt;list&gt;
#include &lt;set&gt;
using namespace std;
int main()
{
    list&lt;int&gt; L = {30, 10, 20};
    L.push_front(5);                  // fast insert at both ends
    L.push_back(40);
    L.remove(20);                     // removes every 20
    cout &lt;&lt; "list:";
    for (list&lt;int&gt;::iterator it = L.begin(); it != L.end(); ++it) cout &lt;&lt; " " &lt;&lt; *it;
    cout &lt;&lt; endl;

    set&lt;int&gt; S = {50, 10, 30, 10, 20};  // duplicates ignored, kept sorted
    S.insert(25);
    cout &lt;&lt; "set:";
    for (set&lt;int&gt;::iterator it = S.begin(); it != S.end(); ++it) cout &lt;&lt; " " &lt;&lt; *it;
    cout &lt;&lt; "\nsize = " &lt;&lt; S.size() &lt;&lt; ", count(10) = " &lt;&lt; S.count(10) &lt;&lt; endl;
    cout &lt;&lt; "reverse set:";
    for (auto it = S.rbegin(); it != S.rend(); ++it) cout &lt;&lt; " " &lt;&lt; *it;
    cout &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>list: 5 30 10 40
set: 10 20 25 30 50
size = 5, count(10) = 1
reverse set: 50 30 25 20 10</code></pre>
<div class="cards">
<div class="card2 blue"><b>list</b>Doubly linked list; sequence container; fast insert/erase anywhere (O(1) with an iterator); no random access ([] not available); bidirectional iterators; push_front, push_back, remove, sort (member), reverse.</div>
<div class="card2 green"><b>set</b>Associative container of unique keys kept sorted (balanced tree); insert/find/erase O(log n); duplicates ignored; elements are const (cannot be changed in place); bidirectional iterators; count(x) is 0 or 1.</div>
<div class="card2 amber"><b>Iterators</b>Pointer-like objects: begin() to the first element, end() one past the last; ++it moves, *it reads; rbegin()/rend() go backwards. Algorithms work on any container through iterators.</div>
</div>

<div class="box exam"><p class="t">Asked in FAT D2 April 2026, Q10 (10 marks)</p><p>Illustrate the major components of the STL and give an example of each.</p></div>
<svg class="fig" viewBox="0 0 640 150" role="img" aria-label="STL components: containers store data, algorithms process data, iterators connect them; function objects customise algorithms">
<g font-size="12">
<rect x="20" y="40" width="170" height="70" rx="8" class="s-blue f-blue" stroke-width="2"/><text x="105" y="65" text-anchor="middle" class="t-blue">Containers</text><text x="105" y="88" text-anchor="middle">vector, list, set, map</text>
<rect x="235" y="40" width="170" height="70" rx="8" class="s-amber f-amber" stroke-width="2"/><text x="320" y="65" text-anchor="middle" class="t-amber">Iterators</text><text x="320" y="88" text-anchor="middle">begin(), end(), ++, *</text>
<rect x="450" y="40" width="170" height="70" rx="8" class="s-green f-green" stroke-width="2"/><text x="535" y="65" text-anchor="middle" class="t-green">Algorithms</text><text x="535" y="88" text-anchor="middle">sort, find, max_element</text>
<line x1="190" y1="75" x2="233" y2="75" class="s-gray" stroke-width="2"/><line x1="405" y1="75" x2="448" y2="75" class="s-gray" stroke-width="2"/>
<text x="320" y="135" text-anchor="middle" class="t-mute">algorithms never touch containers directly: they work through iterators</text>
</g></svg>
<pre><code>#include &lt;iostream&gt;
#include &lt;vector&gt;
#include &lt;map&gt;
#include &lt;algorithm&gt;
using namespace std;
int main()
{
    vector&lt;int&gt; v = {40, 10, 30, 20};                 // CONTAINER
    v.push_back(5);
    sort(v.begin(), v.end());                         // ALGORITHM working through iterators
    cout &lt;&lt; "sorted:";
    for (vector&lt;int&gt;::iterator it = v.begin(); it != v.end(); ++it)   // ITERATOR
        cout &lt;&lt; " " &lt;&lt; *it;
    cout &lt;&lt; "\nmax = " &lt;&lt; *max_element(v.begin(), v.end());
    cout &lt;&lt; ", find 30 at index " &lt;&lt; find(v.begin(), v.end(), 30) - v.begin() &lt;&lt; endl;
    map&lt;string, int&gt; marks;                           // associative container
    marks["Ravi"] = 78; marks["Anu"] = 92; marks["Bala"] = 85;
    for (auto &amp;p : marks) cout &lt;&lt; p.first &lt;&lt; "=" &lt;&lt; p.second &lt;&lt; " ";   // sorted by key
    cout &lt;&lt; endl;
    return 0;
}</code></pre>
<pre><code>sorted: 5 10 20 30 40
max = 40, find 30 at index 3
Anu=92 Bala=85 Ravi=78 </code></pre>
<p>Containers: sequence (vector, list, deque), associative (set, multiset, map, multimap), adapters (stack, queue). Iterators: input, output, forward, bidirectional, random access. Algorithms: sort, find, count, reverse, max_element, binary_search. Function objects (functors) customise algorithms, e.g. <code>sort(v.begin(), v.end(), greater&lt;int&gt;())</code>.</p>

<div class="box warn"><p class="t">Common mistakes in FAT answers</p>
<ul><li>Catching by value and listing a base-class catch before a derived one (the derived handler is then unreachable).</li>
<li>Integer division in formulas: 9 / 5, yield / area with ints.</li>
<li>Forgetting <code>virtual</code> in the base: the program compiles but always calls the base version through a pointer.</li>
<li>Deleting a derived object through a base pointer without a virtual destructor.</li>
<li>Using [] on a list or trying to modify a set element through an iterator.</li>
<li>Writing template code in a .cpp and the call in another file: templates must be visible where they are used (keep them in one file in exams).</li></ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">this pointer: two uses?</div><div class="bk">Resolve name clash (this-&gt;x = x) and return *this for chaining.</div></div>
<div class="flip"><div class="fr">Copy constructor parameter?</div><div class="bk">const Class &amp; (by reference, else infinite recursion).</div></div>
<div class="flip"><div class="fr">Bus and Taxi from Vehicle?</div><div class="bk">Hierarchical inheritance.</div></div>
<div class="flip"><div class="fr">Farm-Crop/Irrigation-FarmAnalysis?</div><div class="bk">Hybrid (multipath/diamond); use virtual base.</div></div>
<div class="flip"><div class="fr">Overloading vs overriding binding?</div><div class="bk">Overloading compile time; virtual overriding run time.</div></div>
<div class="flip"><div class="fr">F from C?</div><div class="bk">F = (9.0/5.0) C + 32.</div></div>
<div class="flip"><div class="fr">Three STL components?</div><div class="bk">Containers, iterators, algorithms (+ function objects).</div></div>
<div class="flip"><div class="fr">set vs list?</div><div class="bk">set: unique, sorted, O(log n). list: any order, duplicates, O(1) insert.</div></div>
<div class="flip"><div class="fr">Stack overflow check?</div><div class="bk">top == SIZE - 1 before push; underflow: top == -1 before pop.</div></div>
</div>
`,
  quiz: [
    {q: String.raw`Predict the output.<pre><code>#include &lt;iostream&gt;
using namespace std;
int main() {
    try {
        cout &lt;&lt; "A";
        throw 2.5;
        cout &lt;&lt; "B";
    }
    catch (int x)    { cout &lt;&lt; "I"; }
    catch (double d) { cout &lt;&lt; "D"; }
    catch (...)      { cout &lt;&lt; "X"; }
    cout &lt;&lt; "E" &lt;&lt; endl;
    return 0;
}</code></pre>`, o: ['ADE', 'ABDE', 'AIE', 'ADXE'], a: 0, w: 'A is printed, throw 2.5 (a double) skips "B". Handlers are tried in order: int does not match a double (no conversions), double does. Only one handler runs, then E.'},
    {q: String.raw`Predict the output.<pre><code>#include &lt;iostream&gt;
using namespace std;
void f(int n) {
    if (n == 0) throw "zero";
    cout &lt;&lt; 10 / n &lt;&lt; " ";
}
int main() {
    int a[] = {5, 0, 2};
    for (int x : a) {
        try { f(x); }
        catch (const char *m) { cout &lt;&lt; m &lt;&lt; " "; }
    }
    cout &lt;&lt; endl;
    return 0;
}</code></pre>`, o: ['2 zero 5', '2 0 5', '2 zero', 'zero 2 5'], a: 0, w: '10/5 = 2; for 0 the function throws "zero" before dividing; the catch prints it and the loop continues; 10/2 = 5.'},
    {q: String.raw`Predict the output.<pre><code>#include &lt;iostream&gt;
using namespace std;
template &lt;class T&gt;
T big(T a, T b) { return a &gt; b ? a : b; }
int main() {
    cout &lt;&lt; big(3, 7) &lt;&lt; " " &lt;&lt; big(2.5, 1.5) &lt;&lt; " " &lt;&lt; big('a', 'Z') &lt;&lt; endl;
    return 0;
}</code></pre>`, o: ['7 2.5 a', '7 2.5 Z', '7 2 a', 'compile error'], a: 0, w: 'Three instantiations: int, double, char. ASCII a = 97 is greater than Z = 90, so a is returned.'},
    {q: String.raw`Predict the output.<pre><code>#include &lt;iostream&gt;
#include &lt;set&gt;
using namespace std;
int main() {
    set&lt;int&gt; s = {5, 1, 5, 3, 1};
    s.insert(2);
    for (int x : s) cout &lt;&lt; x;
    cout &lt;&lt; " " &lt;&lt; s.size() &lt;&lt; endl;
    return 0;
}</code></pre>`, o: ['1235 4', '51312 6', '12355 5', '1235 6'], a: 0, w: 'A set keeps unique values sorted: {1, 3, 5} plus 2 gives {1, 2, 3, 5}, size 4.'},
    {q: String.raw`Predict the output.<pre><code>#include &lt;iostream&gt;
#include &lt;map&gt;
using namespace std;
int main() {
    map&lt;char, int&gt; m;
    string w = "banana";
    for (char c : w) m[c]++;
    for (auto &amp;p : m) cout &lt;&lt; p.first &lt;&lt; p.second &lt;&lt; " ";
    cout &lt;&lt; endl;
    return 0;
}</code></pre>`, o: ['a3 b1 n2', 'b1 a3 n2', 'a1 b1 n1', 'b1 a1 n1 a1 n1 a1'], a: 0, w: 'm[c]++ counts each character; a map iterates in sorted key order: a (3), b (1), n (2).'},
    {q: String.raw`Predict the output.<pre><code>#include &lt;iostream&gt;
#include &lt;list&gt;
using namespace std;
int main() {
    list&lt;int&gt; L = {1, 2, 3};
    L.push_front(0);
    L.push_back(4);
    L.pop_front();
    L.reverse();
    for (int x : L) cout &lt;&lt; x;
    cout &lt;&lt; endl;
    return 0;
}</code></pre>`, o: ['4321', '43210', '1234', '01234'], a: 0, w: 'List becomes 0 1 2 3 4, pop_front removes 0, reverse gives 4 3 2 1.'},
    {q: String.raw`Predict the output.<pre><code>#include &lt;stdio.h&gt;
int main() {
    int r = 20 - 4 * 3 / 2 + 9 % 4 * 2;
    int s = 7 &gt; 3 &amp;&amp; 2 &gt; 5 || 1;
    printf("%d %d\n", r, s);
    return 0;
}</code></pre>`, o: ['16 1', '13 1', '16 0', '20 1'], a: 0, w: '4 * 3 / 2 = 6 (left to right), 9 % 4 * 2 = 2, so 20 - 6 + 2 = 16. && binds tighter than ||: (1 && 0) || 1 = 1.'},
    {q: String.raw`Predict the output.<pre><code>#include &lt;iostream&gt;
using namespace std;
class V {
    int x;
public:
    V(int a) : x(a) {}
    V operator+(const V &amp;o) const { return V(x + o.x); }
    V operator-() const { return V(-x); }
    int get() const { return x; }
};
int main() {
    V a(4), b(9);
    V c = -a + b;
    cout &lt;&lt; c.get() &lt;&lt; endl;
    return 0;
}</code></pre>`, o: ['5', '13', '-13', '-5'], a: 0, w: 'Unary minus is overloaded: -a = -4; then -4 + 9 = 5 with the overloaded binary +.'},
    {q: String.raw`Predict the output.<pre><code>#include &lt;iostream&gt;
using namespace std;
void area(int s)            { cout &lt;&lt; "int "; }
void area(double s)         { cout &lt;&lt; "double "; }
void area(int l, int b)     { cout &lt;&lt; "two "; }
int main() {
    area(4); area(4.0); area(4, 2); area('c');
    cout &lt;&lt; endl;
    return 0;
}</code></pre>`, o: ['int double two int', 'int double two double', 'int int two int', 'compile error: ambiguous'], a: 0, w: 'area(4) exact int; area(4.0) exact double; two arguments pick the 2-parameter version; char c is promoted to int (promotion beats conversion to double).'},
    {q: String.raw`Predict the output.<pre><code>#include &lt;iostream&gt;
#include &lt;vector&gt;
#include &lt;algorithm&gt;
using namespace std;
int main() {
    vector&lt;int&gt; v = {4, 1, 3};
    v.push_back(2);
    sort(v.begin(), v.end());
    v.erase(v.begin() + 1);
    for (auto it = v.begin(); it != v.end(); ++it) cout &lt;&lt; *it;
    cout &lt;&lt; " " &lt;&lt; v.size() &lt;&lt; endl;
    return 0;
}</code></pre>`, o: ['134 3', '1234 4', '234 3', '124 3'], a: 0, w: 'After push_back and sort: 1 2 3 4. erase(begin() + 1) removes the 2, leaving 1 3 4, size 3.'},
    {q: String.raw`Predict the output.<pre><code>#include &lt;iostream&gt;
using namespace std;
class E {};
class D : public E {};
int main() {
    try { throw D(); }
    catch (E &amp;) { cout &lt;&lt; "E caught" &lt;&lt; endl; }
    catch (D &amp;) { cout &lt;&lt; "D caught" &lt;&lt; endl; }
    return 0;
}</code></pre>`, o: ['E caught', 'D caught', 'E caught D caught', 'terminate called'], a: 0, w: 'Handlers are checked in order and a base-class reference matches a derived object, so catch (E &amp;) wins. g++ warns that the D handler is unreachable: put derived handlers first.'},
    {q: String.raw`Predict the output.<pre><code>#include &lt;iostream&gt;
using namespace std;
class A { public: virtual void f() { cout &lt;&lt; "A"; } void g() { f(); } virtual ~A() {} };
class B : public A { public: void f() override { cout &lt;&lt; "B"; } };
int main() { B b; A *p = &amp;b; p-&gt;g(); b.A::f(); cout &lt;&lt; endl; return 0; }</code></pre>`, o: ['BA', 'AA', 'AB', 'BB'], a: 0, w: 'g() is non-virtual but calls f() through this, and f is virtual: B::f runs (B). b.A::f() explicitly calls the base version (A).'},
    {q: 'Which binding does a call through a base pointer to a virtual function use?', o: ['Static (compile-time) binding', 'Dynamic (run-time) binding through the vtable', 'No binding: it is an error', 'Binding by the order of declaration'], a: 1, w: 'For virtual functions called through a pointer or reference, the function is chosen at run time from the object\'s actual type (via its vptr and vtable).'},
    {q: 'In FAT D2 Q7(b) (Farm, CropProduction, Irrigation, FarmAnalysis), what is needed to avoid two copies of Farm?', o: ['Make Farm abstract', 'Inherit Farm as virtual public in CropProduction and Irrigation', 'Use private inheritance', 'Use friend classes'], a: 1, w: 'Virtual base classes make the two paths share one Farm sub-object, removing the ambiguity of farmID, farmer and area.'},
    {q: 'Which is TRUE about catch(...)?', o: ['It must be the first handler', 'It catches any exception and must be the last handler', 'It catches only int exceptions', 'It rethrows automatically'], a: 1, w: 'The ellipsis handler matches every type. Placed earlier it would hide all later handlers, so it must come last.'}
  ],
  exam: [
    {q: 'FAT style (Module 5 syllabus: re-throwing). Write a program in which a low-level function throws out_of_range, an intermediate function logs it and re-throws, and main handles it through a base-class (exception) reference. Explain the flow.', m: 10, ans: String.raw`<pre><code>#include &lt;iostream&gt;
#include &lt;stdexcept&gt;
using namespace std;
void readSensor(int v) {
    if (v &lt; 0) throw out_of_range("negative reading");
    cout &lt;&lt; "reading " &lt;&lt; v &lt;&lt; " ok\n";
}
void process(int v) {
    try { readSensor(v); }
    catch (const out_of_range &amp;e) {
        cout &lt;&lt; "process: logging '" &lt;&lt; e.what() &lt;&lt; "'\n";
        throw;                                   // re-throw the same exception upward
    }
}
int main() {
    int data[] = {12, -3};
    for (int v : data) {
        try { process(v); }
        catch (const exception &amp;e) {             // base class catches derived
            cout &lt;&lt; "main: handled " &lt;&lt; e.what() &lt;&lt; endl;
        }
    }
    return 0;
}</code></pre><pre><code>reading 12 ok
process: logging 'negative reading'
main: handled negative reading</code></pre><p>For 12 nothing is thrown. For -3, readSensor throws; process's catch logs it and <code>throw;</code> (with no operand) re-throws the same object; the stack unwinds to main, where <code>catch (const exception &amp;)</code> matches because out_of_range derives from exception. Re-throwing lets each layer do its part (log locally, decide globally).</p><p class="t-mute">Marking: 4 program, 3 output, 3 flow explanation.</p>`},
    {q: 'FAT style. Write a function template maxOf with an explicit specialisation for C strings (compare by strcmp), and a template that sums an array of any type. Show calls with int, double and strings.', m: 10, ans: String.raw`<pre><code>#include &lt;iostream&gt;
#include &lt;cstring&gt;
using namespace std;
template &lt;typename T&gt;
T maxOf(T a, T b) { return a &gt; b ? a : b; }
template &lt;&gt;                                       // explicit specialisation for C strings
const char *maxOf&lt;const char *&gt;(const char *a, const char *b) {
    return strcmp(a, b) &gt; 0 ? a : b;
}
template &lt;typename T, int N&gt;
T sumArr(const T (&amp;arr)[N]) { T s = 0; for (int i = 0; i &lt; N; i++) s += arr[i]; return s; }
int main() {
    cout &lt;&lt; maxOf(4, 9) &lt;&lt; " " &lt;&lt; maxOf(2.5, -1.0) &lt;&lt; " " &lt;&lt; maxOf&lt;const char *&gt;("apple", "mango") &lt;&lt; endl;
    int a[] = {1, 2, 3, 4};
    double d[] = {0.5, 1.25};
    cout &lt;&lt; sumArr(a) &lt;&lt; " " &lt;&lt; sumArr(d) &lt;&lt; endl;
    return 0;
}</code></pre><pre><code>9 2.5 mango
10 1.75</code></pre><p>The generic version would compare two pointers (addresses) for const char *, which is meaningless; the specialisation <code>template &lt;&gt;</code> supplies a correct version for that one type. sumArr deduces both T and the array length N from the argument.</p>`},
    {q: 'FAT style. Class Time (hours, minutes) overloading +, == and prefix ++, and a friend operator&lt;&lt; for output. Show the output.', m: 10, ans: String.raw`<pre><code>#include &lt;iostream&gt;
using namespace std;
class Time {
    int h, m;
public:
    Time(int hh = 0, int mm = 0) : h(hh + mm / 60), m(mm % 60) {}
    Time operator+(const Time &amp;t) const { return Time(h + t.h, m + t.m); }
    bool operator==(const Time &amp;t) const { return h == t.h &amp;&amp; m == t.m; }
    Time &amp;operator++() { *this = *this + Time(0, 1); return *this; }   // prefix
    friend ostream &amp;operator&lt;&lt;(ostream &amp;os, const Time &amp;t) {
        return os &lt;&lt; t.h &lt;&lt; "h " &lt;&lt; t.m &lt;&lt; "m";
    }
};
int main() {
    Time a(1, 45), b(2, 30);
    Time c = a + b;
    cout &lt;&lt; c &lt;&lt; endl;
    cout &lt;&lt; (c == Time(4, 15) ? "equal" : "different") &lt;&lt; endl;
    ++c;
    cout &lt;&lt; c &lt;&lt; endl;
    return 0;
}</code></pre><pre><code>4h 15m
equal
4h 16m</code></pre><p>The constructor normalises minutes (1:45 + 2:30 = 3h 75m = 4h 15m). operator&lt;&lt; must be a friend (or non-member) because its left operand is the ostream, not a Time; it returns the stream so outputs can be chained.</p>`},
    {q: 'FAT style. Abstract class Shape with a pure virtual area() and a virtual destructor; derived Square and Tri. Use an array of base pointers to compute the total area and delete the objects. Explain why the destructor must be virtual.', m: 10, ans: String.raw`<pre><code>#include &lt;iostream&gt;
using namespace std;
class Shape {                                    // abstract: has a pure virtual function
public:
    virtual double area() const = 0;
    virtual ~Shape() { cout &lt;&lt; "~Shape\n"; }     // virtual destructor
};
class Square : public Shape {
    double s;
public:
    Square(double x) : s(x) {}
    double area() const override { return s * s; }
    ~Square() { cout &lt;&lt; "~Square\n"; }
};
class Tri : public Shape {
    double b, h;
public:
    Tri(double x, double y) : b(x), h(y) {}
    double area() const override { return 0.5 * b * h; }
    ~Tri() { cout &lt;&lt; "~Tri\n"; }
};
int main() {
    Shape *s[] = { new Square(3), new Tri(4, 5) };
    double total = 0;
    for (Shape *p : s) total += p-&gt;area();
    cout &lt;&lt; "total area = " &lt;&lt; total &lt;&lt; endl;
    for (Shape *p : s) delete p;                 // derived destructor runs first
    // Shape x;   // error: cannot declare variable 'x' to be of abstract type
    return 0;
}</code></pre><pre><code>total area = 19
~Square
~Shape
~Tri
~Shape</code></pre><p>A class with a pure virtual function (=0) is abstract: no objects of it can be made, but pointers to it can. Because ~Shape is virtual, delete p calls ~Square/~Tri first and then ~Shape. Compare without virtual:</p><pre><code>#include &lt;iostream&gt;
using namespace std;
class Base1 { public: ~Base1() { cout &lt;&lt; "~Base1 "; } };
class Der1 : public Base1 { public: ~Der1() { cout &lt;&lt; "~Der1 "; } };
class Base2 { public: virtual ~Base2() { cout &lt;&lt; "~Base2 "; } };
class Der2 : public Base2 { public: ~Der2() { cout &lt;&lt; "~Der2 "; } };
int main() {
    Base1 *p = new Der1;  delete p;   // non-virtual: only ~Base1 (Der1 part leaks; UB)
    cout &lt;&lt; endl;
    Base2 *q = new Der2;  delete q;   // virtual: ~Der2 then ~Base2
    cout &lt;&lt; endl;
    return 0;
}</code></pre><pre><code>~Base1 
~Der2 ~Base2 </code></pre><p>With a non-virtual destructor only ~Base1 runs (undefined behaviour; resources of the derived part leak).</p>`},
    {q: 'FAT style (STL map and set). Count word frequencies in a sentence with a map, store unique words in a set, print words occurring more than once, the number of unique words and the alphabetically first word.', m: 10, ans: String.raw`<pre><code>#include &lt;iostream&gt;
#include &lt;sstream&gt;
#include &lt;map&gt;
#include &lt;set&gt;
using namespace std;
int main() {
    string text = "to be or not to be that is the question";
    map&lt;string, int&gt; freq;
    set&lt;string&gt; unique;
    stringstream ss(text);
    string w;
    while (ss &gt;&gt; w) { freq[w]++; unique.insert(w); }
    for (map&lt;string, int&gt;::iterator it = freq.begin(); it != freq.end(); ++it)
        if (it-&gt;second &gt; 1) cout &lt;&lt; it-&gt;first &lt;&lt; ":" &lt;&lt; it-&gt;second &lt;&lt; " ";
    cout &lt;&lt; "\nunique words = " &lt;&lt; unique.size() &lt;&lt; ", first = " &lt;&lt; *unique.begin() &lt;&lt; endl;
    return 0;
}</code></pre><pre><code>be:2 to:2 
unique words = 8, first = be</code></pre><p>map keeps keys sorted and freq[w]++ creates a zero entry the first time a word appears; set ignores duplicates. Words: to, be, or, not, to, be, that, is, the, question: 10 words, 8 distinct.</p>`}
  ]
});

COURSE.lessons.push({
  id: 'm6-5',
  mod: 6,
  title: 'Mock CAT-1 (50 marks, 90 minutes) with model answers',
  min: 90,
  hy: true,
  html: String.raw`
<p class="lead">A full CAT-1 in the style of the three real CAT-1 papers: five 10-mark questions on Module 1 and Module 2 up to dynamic memory. Sit it on paper with the timer, then mark yourself with the model answers and the marking splits.</p>

<div class="tool"><p class="tt">Exam timer and self-marking <span>start the clock, then enter your marks per question</span></p>
<div class="row"><button type="button" class="btn p" data-x="start">Start 90:00</button><button type="button" class="btn" data-x="stop">Pause</button><button type="button" class="btn" data-x="reset">Reset</button><output class="out" data-x="clock">90:00</output></div>
<div class="row">Q1 <input data-x="m" type="number" min="0" max="10" style="width:4em"> Q2 <input data-x="m" type="number" min="0" max="10" style="width:4em"> Q3 <input data-x="m" type="number" min="0" max="10" style="width:4em"> Q4 <input data-x="m" type="number" min="0" max="10" style="width:4em"> Q5 <input data-x="m" type="number" min="0" max="10" style="width:4em"></div>
<div class="out" data-x="score">Enter your marks (0-10 each).</div></div>

<h2>Question paper</h2>
<div class="box"><p class="t">CAT-1 (mock) &middot; BACSE104 Structured and Object-Oriented Programming &middot; 90 minutes &middot; 50 marks &middot; answer all questions &middot; every program must contain main()</p>
<ol>
<li><b>[10 marks, CO1]</b> A state weather office stores monthly rainfall (mm) of N districts in a 2-D array: row = district ID, 12 columns = January to December. Write a C program that (a) reads the data and prints each district's annual total [4]; (b) finds the wettest month across all districts [3]; (c) prints the IDs of districts whose annual total is above the state average [3].</li>
<li><b>[10 marks, CO1]</b> (a) Predict the output and justify each line [5]:
<pre><code>int a[] = {3, 6, 9, 12, 15};
int *p = a, *q = a + 4;
printf("%d %d\n", *p + *q, *(p + 2));
p++; q--;
printf("%d %d\n", *p, (int)(q - p));
*p++ = 100;
printf("%d %d %d\n", a[1], *p, *--q);</code></pre>
(b) Differentiate call by value and call by reference with a swap program and its output [5].</li>
<li><b>[10 marks, CO2]</b> A text-analysis tool reads one sentence. Write a C program to (a) count the words, vowels and consonants [4]; (b) display the longest word [3]; (c) convert every palindromic word (ignoring case) to upper case and print the new sentence in the original order [3].</li>
<li><b>[10 marks, CO1]</b> A mall parking system charges: first 2 hours Rs 20 per hour, next 3 hours Rs 15 per hour, every hour after that Rs 10. For stays longer than 12 hours the fee is capped at Rs 200. Electric vehicles get 10% off the final fee. Read n vehicles (hours, EV flag 1/0), print each fee and the total collected.</li>
<li><b>[5 + 5 marks, CO3]</b> (a) Read n sensor readings into memory obtained with calloc(), remove the negative readings, shrink the block with realloc() to exactly the valid count, print and free it. (b) Write a function that receives a 2-D array through a pointer to an array <code>int (*m)[3]</code> and computes each row's sum using pointer notation only.</li>
</ol></div>

<h2>Model answers and marking scheme</h2>

<h3>Q1. Rainfall analysis</h3>
<details class="ans"><summary>Show model answer</summary>
<pre><code>#include &lt;stdio.h&gt;
int main() {
    int n;
    float r[10][12], total[10], monthSum[12] = {0}, all = 0;
    scanf("%d", &amp;n);
    for (int i = 0; i &lt; n; i++) {
        total[i] = 0;
        for (int j = 0; j &lt; 12; j++) {
            scanf("%f", &amp;r[i][j]);
            total[i] += r[i][j];             /* (a) annual total */
            monthSum[j] += r[i][j];
        }
        all += total[i];
        printf("District %d total = %.1f mm\n", i, total[i]);
    }
    int wet = 0;                              /* (b) wettest month overall */
    for (int j = 1; j &lt; 12; j++) if (monthSum[j] &gt; monthSum[wet]) wet = j;
    printf("Wettest month = %d (%.1f mm)\n", wet + 1, monthSum[wet]);
    float avg = all / n;                      /* (c) above state average */
    printf("State average = %.1f; above:", avg);
    for (int i = 0; i &lt; n; i++) if (total[i] &gt; avg) printf(" %d", i);
    printf("\n");
    return 0;
}</code></pre>
<p>Input (3 districts):</p><pre><code>3
10 12 15 30 60 120 200 180 90 40 20 10
5 6 8 20 40 80 150 160 70 30 12 6
20 25 30 50 90 160 260 240 120 60 30 15</code></pre><p>Output:</p><pre><code>District 0 total = 787.0 mm
District 1 total = 587.0 mm
District 2 total = 1100.0 mm
Wettest month = 7 (610.0 mm)
State average = 824.7; above: 2</code></pre>
<p>Check: district 0: 10+12+15+30+60+120+200+180+90+40+20+10 = 787. July column: 200 + 150 + 260 = 610, the largest. Average (787 + 587 + 1100) / 3 = 824.67, so only district 2 is above.</p>
<p class="t-mute">Marking: (a) 1 input loops, 2 row totals, 1 print; (b) 2 column sums, 1 max with month number (index + 1); (c) 1 average, 2 comparison and print.</p>
</details>

<h3>Q2. Pointers and parameter passing</h3>
<details class="ans"><summary>Show model answer</summary>
<p>(a) Full program as compiled:</p><pre><code>#include &lt;stdio.h&gt;
int main() {
    int a[] = {3, 6, 9, 12, 15};
    int *p = a, *q = a + 4;
    printf("%d %d\n", *p + *q, *(p + 2));
    p++; q--;
    printf("%d %d\n", *p, (int)(q - p));
    *p++ = 100;
    printf("%d %d %d\n", a[1], *p, *--q);
    return 0;
}</code></pre><pre><code>18 9
6 2
100 9 9</code></pre>
<ol><li><code>*p + *q</code> = a[0] + a[4] = 3 + 15 = 18; <code>*(p + 2)</code> = a[2] = 9.</li>
<li>After p++ and q--: p at a[1] (6), q at a[3]; q - p = 2 elements.</li>
<li><code>*p++ = 100</code> stores 100 in a[1] then moves p to a[2]. a[1] = 100, *p = 9, <code>*--q</code> moves q to a[2] and reads 9.</li></ol>
<p>(b)</p><pre><code>#include &lt;stdio.h&gt;
void swapVal(int a, int b) { int t = a; a = b; b = t; }
void swapRef(int *a, int *b) { int t = *a; *a = *b; *b = t; }
int main() {
    int x = 5, y = 9;
    swapVal(x, y);
    printf("after swapVal: x=%d y=%d\n", x, y);
    swapRef(&amp;x, &amp;y);
    printf("after swapRef: x=%d y=%d\n", x, y);
    return 0;
}</code></pre><pre><code>after swapVal: x=5 y=9
after swapRef: x=9 y=5</code></pre>
<div class="tw"><table><tr><th class="l">Call by value</th><th class="l">Call by reference</th></tr>
<tr><td class="l">copies of the values are passed</td><td class="l">addresses are passed (pointers)</td></tr>
<tr><td class="l">changes stay inside the function</td><td class="l">changes reach the caller's variables</td></tr>
<tr><td class="l">safe; caller's data protected</td><td class="l">lets a function "return" several results</td></tr></table></div>
<p class="t-mute">Marking: (a) 1 + 2 + 2 for the three lines with reasons; (b) 2 program, 1 output, 2 differences.</p>
</details>

<h3>Q3. Sentence analysis</h3>
<details class="ans"><summary>Show model answer</summary>
<pre><code>#include &lt;stdio.h&gt;
#include &lt;string.h&gt;
#include &lt;ctype.h&gt;
int isPal(const char *w) {
    int i = 0, j = strlen(w) - 1;
    while (i &lt; j) if (tolower((unsigned char)w[i++]) != tolower((unsigned char)w[j--])) return 0;
    return 1;
}
int main() {
    char s[200], longest[50] = "";
    int words = 0, vow = 0, con = 0;
    fgets(s, sizeof s, stdin);
    s[strcspn(s, "\n")] = '\0';
    for (int i = 0; s[i]; i++)                                   /* (a) */
        if (isalpha((unsigned char)s[i])) {
            if (strchr("aeiouAEIOU", s[i])) vow++; else con++;
        }
    char out[200] = "";
    for (char *w = strtok(s, " "); w; w = strtok(NULL, " ")) {
        words++;
        if (strlen(w) &gt; strlen(longest)) strcpy(longest, w);    /* (b) */
        if (isPal(w))                                            /* (c) */
            for (int k = 0; w[k]; k++) w[k] = toupper((unsigned char)w[k]);
        strcat(out, w); strcat(out, " ");
    }
    printf("words=%d vowels=%d consonants=%d\n", words, vow, con);
    printf("longest word = %s\n", longest);
    printf("%s\n", out);
    return 0;
}</code></pre>
<p>Input <code>madam saw a racecar at noon near level ground</code>:</p><pre><code>words=9 vowels=16 consonants=21
longest word = racecar
MADAM saw A RACECAR at NOON near LEVEL ground </code></pre>
<p>Note: counting is done before strtok, because strtok writes '\0' into the string. A one-letter word ("a") is a palindrome too.</p>
<p class="t-mute">Marking: (a) 1 words, 2 vowels/consonants with isalpha, 1 output; (b) 3 longest word with strlen/strcpy; (c) 2 palindrome check, 1 rebuilt sentence.</p>
</details>

<h3>Q4. Parking fee</h3>
<details class="ans"><summary>Show model answer</summary>
<pre><code>#include &lt;stdio.h&gt;
int main() {
    int n, hours, ev;
    float total = 0;
    scanf("%d", &amp;n);
    for (int i = 1; i &lt;= n; i++) {
        scanf("%d %d", &amp;hours, &amp;ev);
        float fee;
        if (hours &lt;= 2)      fee = hours * 20;
        else if (hours &lt;= 5) fee = 40 + (hours - 2) * 15;
        else                 fee = 40 + 45 + (hours - 5) * 10;
        if (hours &gt; 12 &amp;&amp; fee &gt; 200) fee = 200;      /* overnight cap */
        if (ev == 1) fee *= 0.9;                     /* EV discount */
        printf("Vehicle %d: %d h -&gt; Rs %.2f\n", i, hours, fee);
        total += fee;
    }
    printf("Total = Rs %.2f\n", total);
    return 0;
}</code></pre>
<p>Input: 5 vehicles (1 h, 4 h EV, 8 h, 15 h, 20 h EV):</p><pre><code>Vehicle 1: 1 h -&gt; Rs 20.00
Vehicle 2: 4 h -&gt; Rs 63.00
Vehicle 3: 8 h -&gt; Rs 115.00
Vehicle 4: 15 h -&gt; Rs 185.00
Vehicle 5: 20 h -&gt; Rs 180.00
Total = Rs 563.00</code></pre>
<p>Hand checks: 8 h = 40 + 45 + 3 x 10 = 115. 15 h = 40 + 45 + 100 = 185 (below the cap). 20 h = 235, capped to 200, EV 10% off = 180.</p>
<p class="t-mute">Marking: 2 input loop, 4 slab ladder, 2 cap and discount in the right order, 2 output and total.</p>
</details>

<h3>Q5. Dynamic memory and pointer to array</h3>
<details class="ans"><summary>Show model answer</summary>
<p>(a)</p><pre><code>#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;
int main() {
    int n, k = 0;
    scanf("%d", &amp;n);
    int *r = calloc(n, sizeof(int));
    if (!r) return 1;
    for (int i = 0; i &lt; n; i++) scanf("%d", &amp;r[i]);
    for (int i = 0; i &lt; n; i++)             /* keep only non-negative readings */
        if (r[i] &gt;= 0) r[k++] = r[i];
    int *t = realloc(r, k * sizeof(int));   /* shrink to k elements */
    if (t || k == 0) r = t;
    printf("%d valid:", k);
    for (int i = 0; i &lt; k; i++) printf(" %d", r[i]);
    printf("\n");
    free(r);
    return 0;
}</code></pre><p>Input 7 readings: 12 -4 7 0 -9 25 3</p><pre><code>5 valid: 12 7 0 25 3</code></pre>
<p>(b)</p><pre><code>#include &lt;stdio.h&gt;
void rowSums(int (*m)[3], int rows, int *sum) {
    for (int i = 0; i &lt; rows; i++) {
        sum[i] = 0;
        for (int j = 0; j &lt; 3; j++) sum[i] += *(*(m + i) + j);
    }
}
int main() {
    int a[2][3] = {{1, 2, 3}, {4, 5, 6}}, s[2];
    rowSums(a, 2, s);
    printf("row sums: %d %d\n", s[0], s[1]);
    return 0;
}</code></pre><pre><code>row sums: 6 15</code></pre>
<p><code>m + i</code> jumps a whole row (3 ints); <code>*(m + i)</code> is that row; <code>*(*(m + i) + j)</code> is element [i][j].</p>
<p class="t-mute">Marking: (a) 1 calloc + NULL check, 2 compaction, 1 realloc to k, 1 free; (b) 2 correct parameter type, 2 pointer notation, 1 output.</p>
</details>

<div class="box tip"><p class="t">After marking yourself</p><ul><li>Below 25: redo Lessons 6.1 and 6.2, especially the pointer traces.</li><li>25-40: you lose marks on details: missing sub-parts, wrong format specifiers, no sample output.</li><li>Above 40: practise speed; sit the mock CAT-2 next.</li></ul></div>

<div class="box warn"><p class="t">Where students lose marks in this paper</p><ul><li>Q1: printing the month index (6) instead of the month number (7).</li><li>Q2: answering "100 100 9" for the last line by forgetting that p moved after the assignment.</li><li>Q3: using strtok before counting, so only the first word is analysed.</li><li>Q4: applying the EV discount before the cap (gives 211.5 capped to 200 instead of 180).</li><li>Q5: forgetting that realloc to 0 bytes may return NULL legitimately.</li></ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Column sum of a 2-D array?</div><div class="bk">Outer loop over columns j, inner over rows i: sum += a[i][j].</div></div>
<div class="flip"><div class="fr"><code>*p++ = v</code> does?</div><div class="bk">Stores v at p, then p moves to the next element.</div></div>
<div class="flip"><div class="fr">strtok side effect?</div><div class="bk">Replaces delimiters with '\0' in the original string.</div></div>
<div class="flip"><div class="fr">Shrink a block?</div><div class="bk">realloc(p, newSmallerSize): contents up to the new size are kept.</div></div>
<div class="flip"><div class="fr">Parameter for a 2-D int[][3]?</div><div class="bk"><code>int (*m)[3]</code> or <code>int m[][3]</code>.</div></div>
<div class="flip"><div class="fr">Slab billing order?</div><div class="bk">Slabs, then cap/minimum, then percentage discounts as the question orders them.</div></div>
</div>
`,
  quiz: [
    {q: String.raw`What is the correct verdict on this code?<pre><code>#include &lt;stdio.h&gt;
int main() {
    int x = 5;
    int y = x++ + ++x;
    printf("%d %d\n", x, y);
    return 0;
}</code></pre>`, o: ['Always prints 7 12', 'Always prints 7 11', 'Undefined behaviour: x is modified twice without a sequence point (gcc warns; it printed 7 12)', 'Compile error'], a: 2, w: 'x++ and ++x in one expression modify x twice unsequenced: undefined behaviour. Different compilers give different answers. Write such expressions only to explain why they are wrong.'},
    {q: String.raw`Predict the output.<pre><code>#include &lt;stdio.h&gt;
int main() {
    int i = 0;
    while (i &lt; 10) {
        i += 3;
        if (i == 6) continue;
        printf("%d ", i);
    }
    printf("\n");
    return 0;
}</code></pre>`, o: ['3 9 12', '3 6 9', '3 9', '3 6 9 12'], a: 0, w: 'i becomes 3 (printed), 6 (continue skips printing), 9 (printed), 12 (printed); then 12 &lt; 10 fails.'},
    {q: String.raw`Predict the output.<pre><code>#include &lt;stdio.h&gt;
int main() {
    char s[] = "VELLORE";
    char *p = s + 2;
    printf("%c %s %d\n", *p, p + 3, (int)(sizeof(s)));
    return 0;
}</code></pre>`, o: ['L RE 8', 'L ORE 7', 'E RE 8', 'L LORE 8'], a: 0, w: 's + 2 points to L (V E L...). p + 3 = s + 5, the string "RE". sizeof(s) counts 7 letters + the null = 8.'},
    {q: String.raw`Predict the output.<pre><code>#include &lt;stdio.h&gt;
int main() {
    float f = 7 / 2;
    int k = (int)3.99 + 7 % 3;
    printf("%.1f %d %.2f\n", f, k, 7 / 2.0);
    return 0;
}</code></pre>`, o: ['3.0 4 3.50', '3.5 4 3.50', '3.0 3 3.50', '3.5 5 3.00'], a: 0, w: '7 / 2 is integer division (3) before conversion to float. (int)3.99 truncates to 3, plus 7 % 3 = 1, gives 4. 7 / 2.0 is 3.5.'},
    {q: String.raw`Predict the output.<pre><code>#include &lt;stdio.h&gt;
int count(void) {
    static int c;
    return ++c;
}
int main() {
    count(); count();
    printf("%d\n", count() * 10);
    return 0;
}</code></pre>`, o: ['30', '10', '0', 'garbage'], a: 0, w: 'The static c starts at 0 and survives calls: 1, 2, then the third call returns 3, times 10 = 30.'},
    {q: String.raw`Predict the output.<pre><code>#include &lt;stdio.h&gt;
int main() {
    int m[3][3] = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}}, s = 0;
    for (int i = 0; i &lt; 3; i++) s += m[i][2 - i];
    printf("%d\n", s);
    return 0;
}</code></pre>`, o: ['15', '12', '24', '18'], a: 0, w: 'm[0][2] + m[1][1] + m[2][0] = 3 + 5 + 7 = 15 (the anti-diagonal).'},
    {q: 'In the parking question, why must the EV discount come after the 200 cap?', o: ['It does not matter', 'The question says EVs get 10% off the final fee, which is the fee after the cap', 'Discounts must always be applied first in C', 'To avoid integer division'], a: 1, w: 'Order of rules changes the answer: 235 capped to 200 then 10% off is 180; discounting first gives 211.5, then capped to 200.'},
    {q: 'Which header is needed for toupper() and isalpha()?', o: ['string.h', 'stdlib.h', 'ctype.h', 'math.h'], a: 2, w: 'Character classification and conversion functions are declared in ctype.h.'},
    {q: 'Which is the correct prototype for a function receiving a 2-D array of 3 columns?', o: ['void f(int **m)', 'void f(int (*m)[3])', 'void f(int *m[3])', 'void f(int m[][])'], a: 1, w: 'A 2-D array decays to a pointer to its first row, int (*)[3]. int ** is a pointer to a pointer (different layout); int m[][] is illegal because the column size is required.'},
    {q: 'calloc(5, sizeof(int)) followed by realloc to 3 ints. Which is true?', o: ['All 5 values are lost', 'The first 3 values are kept and the block may move', 'realloc cannot shrink', 'The block must be freed twice'], a: 1, w: 'realloc keeps the contents up to the smaller of old and new sizes; it may return a different address.'},
    {q: 'For q - p where p = &amp;a[1] and q = &amp;a[3] (int array), the result is:', o: ['8', '2', '3', 'an address'], a: 1, w: 'Subtracting pointers to the same array gives the number of elements between them, not bytes: 3 - 1 = 2.'}
  ],
  exam: [
    {q: 'Mock CAT-1 Q1. Rainfall of N districts x 12 months in a 2-D array: (a) annual totals [4], (b) wettest month across districts [3], (c) districts above the state average [3].', m: 10, ans: String.raw`<pre><code>#include &lt;stdio.h&gt;
int main() {
    int n;
    float r[10][12], total[10], monthSum[12] = {0}, all = 0;
    scanf("%d", &amp;n);
    for (int i = 0; i &lt; n; i++) {
        total[i] = 0;
        for (int j = 0; j &lt; 12; j++) {
            scanf("%f", &amp;r[i][j]);
            total[i] += r[i][j];             /* (a) annual total */
            monthSum[j] += r[i][j];
        }
        all += total[i];
        printf("District %d total = %.1f mm\n", i, total[i]);
    }
    int wet = 0;                              /* (b) wettest month overall */
    for (int j = 1; j &lt; 12; j++) if (monthSum[j] &gt; monthSum[wet]) wet = j;
    printf("Wettest month = %d (%.1f mm)\n", wet + 1, monthSum[wet]);
    float avg = all / n;                      /* (c) above state average */
    printf("State average = %.1f; above:", avg);
    for (int i = 0; i &lt; n; i++) if (total[i] &gt; avg) printf(" %d", i);
    printf("\n");
    return 0;
}</code></pre><pre><code>District 0 total = 787.0 mm
District 1 total = 587.0 mm
District 2 total = 1100.0 mm
Wettest month = 7 (610.0 mm)
State average = 824.7; above: 2</code></pre><p class="t-mute">Marking: 4 + 3 + 3 as in the paper.</p>`},
    {q: 'Mock CAT-1 Q2. (a) Predict the output: int a[] = {3, 6, 9, 12, 15}; int *p = a, *q = a + 4; print *p + *q and *(p + 2); p++; q--; print *p and q - p; *p++ = 100; print a[1], *p, *--q. (b) Call by value vs call by reference with a swap program.', m: 10, ans: String.raw`<pre><code>18 9
6 2
100 9 9</code></pre><p>18 = 3 + 15, 9 = a[2]; then 6 and 2; then a[1] = 100, p at a[2] = 9, q moves back to a[2] = 9.</p><pre><code>#include &lt;stdio.h&gt;
void swapVal(int a, int b) { int t = a; a = b; b = t; }
void swapRef(int *a, int *b) { int t = *a; *a = *b; *b = t; }
int main() {
    int x = 5, y = 9;
    swapVal(x, y);
    printf("after swapVal: x=%d y=%d\n", x, y);
    swapRef(&amp;x, &amp;y);
    printf("after swapRef: x=%d y=%d\n", x, y);
    return 0;
}</code></pre><pre><code>after swapVal: x=5 y=9
after swapRef: x=9 y=5</code></pre>`},
    {q: 'Mock CAT-1 Q3. Sentence: count words, vowels, consonants [4]; longest word [3]; convert palindromic words to upper case [3].', m: 10, ans: String.raw`<pre><code>#include &lt;stdio.h&gt;
#include &lt;string.h&gt;
#include &lt;ctype.h&gt;
int isPal(const char *w) {
    int i = 0, j = strlen(w) - 1;
    while (i &lt; j) if (tolower((unsigned char)w[i++]) != tolower((unsigned char)w[j--])) return 0;
    return 1;
}
int main() {
    char s[200], longest[50] = "";
    int words = 0, vow = 0, con = 0;
    fgets(s, sizeof s, stdin);
    s[strcspn(s, "\n")] = '\0';
    for (int i = 0; s[i]; i++)                                   /* (a) */
        if (isalpha((unsigned char)s[i])) {
            if (strchr("aeiouAEIOU", s[i])) vow++; else con++;
        }
    char out[200] = "";
    for (char *w = strtok(s, " "); w; w = strtok(NULL, " ")) {
        words++;
        if (strlen(w) &gt; strlen(longest)) strcpy(longest, w);    /* (b) */
        if (isPal(w))                                            /* (c) */
            for (int k = 0; w[k]; k++) w[k] = toupper((unsigned char)w[k]);
        strcat(out, w); strcat(out, " ");
    }
    printf("words=%d vowels=%d consonants=%d\n", words, vow, con);
    printf("longest word = %s\n", longest);
    printf("%s\n", out);
    return 0;
}</code></pre><pre><code>words=9 vowels=16 consonants=21
longest word = racecar
MADAM saw A RACECAR at NOON near LEVEL ground </code></pre>`},
    {q: 'Mock CAT-1 Q4. Parking: Rs 20/h for the first 2 h, Rs 15/h for the next 3 h, Rs 10/h after that; cap Rs 200 above 12 h; EV 10% off the final fee. Print each fee and the total for n vehicles.', m: 10, ans: String.raw`<pre><code>#include &lt;stdio.h&gt;
int main() {
    int n, hours, ev;
    float total = 0;
    scanf("%d", &amp;n);
    for (int i = 1; i &lt;= n; i++) {
        scanf("%d %d", &amp;hours, &amp;ev);
        float fee;
        if (hours &lt;= 2)      fee = hours * 20;
        else if (hours &lt;= 5) fee = 40 + (hours - 2) * 15;
        else                 fee = 40 + 45 + (hours - 5) * 10;
        if (hours &gt; 12 &amp;&amp; fee &gt; 200) fee = 200;      /* overnight cap */
        if (ev == 1) fee *= 0.9;                     /* EV discount */
        printf("Vehicle %d: %d h -&gt; Rs %.2f\n", i, hours, fee);
        total += fee;
    }
    printf("Total = Rs %.2f\n", total);
    return 0;
}</code></pre><pre><code>Vehicle 1: 1 h -&gt; Rs 20.00
Vehicle 2: 4 h -&gt; Rs 63.00
Vehicle 3: 8 h -&gt; Rs 115.00
Vehicle 4: 15 h -&gt; Rs 185.00
Vehicle 5: 20 h -&gt; Rs 180.00
Total = Rs 563.00</code></pre>`},
    {q: 'Mock CAT-1 Q5. (a) calloc n readings, drop negatives, shrink with realloc, print, free [5]. (b) Row sums through int (*m)[3] with pointer notation [5].', m: 10, ans: String.raw`<pre><code>#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;
int main() {
    int n, k = 0;
    scanf("%d", &amp;n);
    int *r = calloc(n, sizeof(int));
    if (!r) return 1;
    for (int i = 0; i &lt; n; i++) scanf("%d", &amp;r[i]);
    for (int i = 0; i &lt; n; i++)             /* keep only non-negative readings */
        if (r[i] &gt;= 0) r[k++] = r[i];
    int *t = realloc(r, k * sizeof(int));   /* shrink to k elements */
    if (t || k == 0) r = t;
    printf("%d valid:", k);
    for (int i = 0; i &lt; k; i++) printf(" %d", r[i]);
    printf("\n");
    free(r);
    return 0;
}</code></pre><pre><code>5 valid: 12 7 0 25 3</code></pre><pre><code>#include &lt;stdio.h&gt;
void rowSums(int (*m)[3], int rows, int *sum) {
    for (int i = 0; i &lt; rows; i++) {
        sum[i] = 0;
        for (int j = 0; j &lt; 3; j++) sum[i] += *(*(m + i) + j);
    }
}
int main() {
    int a[2][3] = {{1, 2, 3}, {4, 5, 6}}, s[2];
    rowSums(a, 2, s);
    printf("row sums: %d %d\n", s[0], s[1]);
    return 0;
}</code></pre><pre><code>row sums: 6 15</code></pre>`}
  ],
  init: function (root) {
    var LIMIT = 90 * 60, left = LIMIT, timer = null, clock = root.querySelector('[data-x=clock]');
    function show() { var m = Math.floor(left / 60), s = left % 60; clock.textContent = (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s + (left === 0 ? '  time up' : ''); }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }
    root.querySelector('[data-x=start]').addEventListener('click', function () { stop(); timer = setInterval(function () { if (!root.isConnected) { stop(); return; } if (left > 0) { left--; show(); } else stop(); }, 1000); });
    root.querySelector('[data-x=stop]').addEventListener('click', stop);
    root.querySelector('[data-x=reset]').addEventListener('click', function () { stop(); left = LIMIT; show(); });
    var ins = root.querySelectorAll('[data-x=m]'), out = root.querySelector('[data-x=score]');
    function sc() { var t = 0, n = 0; for (var i = 0; i < ins.length; i++) { var v = parseFloat(ins[i].value); if (!isNaN(v)) { t += Math.max(0, Math.min(10, v)); n++; } } var max = ins.length * 10; if (!n) { out.textContent = 'Enter your marks (0-10 each).'; return; } var pc = Math.round(t / max * 100); out.innerHTML = 'Total <b>' + t + ' / ' + max + '</b> (' + pc + '%) <span class="tag ' + (pc >= 80 ? 'green">exam ready' : pc >= 50 ? 'amber">revise the weak questions' : 'red">rework lessons 6.1-6.2') + '</span>'; }
    for (var i = 0; i < ins.length; i++) ins[i].addEventListener('input', sc);
    show();
  }
});
