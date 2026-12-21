COURSE.lessons.push({
  id: "m1-1",
  mod: 1,
  title: "Structure of a C program; compiler vs interpreter",
  min: 25,
  hy: true,
  html: String.raw`
<p class="lead">Every C program follows the same skeleton, and every C program goes through the same four-stage journey (preprocess, compile, assemble, link) before it can run. Learn both once and you can answer the 10-mark "explain the structure" question and the compiler-vs-interpreter question from memory.</p>

<h2>1. The six sections of a C program</h2>
<p>A C program is a collection of <b>functions</b>. Execution always starts at <code>main()</code>. Around <code>main()</code> there are optional sections, always written in this order:</p>
<svg viewBox="0 0 360 268" class="fig" role="img" aria-label="Six stacked coloured boxes: documentation, link, definition, global declaration, main function with declaration and executable parts, subprogram section">
  <rect x="20" y="6" width="320" height="30" rx="5" class="s-gray f-gray" stroke-width="1.5"/>
  <rect x="20" y="40" width="320" height="30" rx="5" class="s-blue f-blue" stroke-width="1.5"/>
  <rect x="20" y="74" width="320" height="30" rx="5" class="s-purple f-purple" stroke-width="1.5"/>
  <rect x="20" y="108" width="320" height="30" rx="5" class="s-teal f-teal" stroke-width="1.5"/>
  <rect x="20" y="142" width="320" height="82" rx="5" class="s-amber f-amber" stroke-width="2"/>
  <rect x="40" y="166" width="280" height="22" rx="4" class="s-green f-bg" stroke-width="1.2"/>
  <rect x="40" y="194" width="280" height="22" rx="4" class="s-green f-bg" stroke-width="1.2"/>
  <rect x="20" y="228" width="320" height="34" rx="5" class="s-pink f-pink" stroke-width="1.5"/>
  <g font-size="12">
    <text x="30" y="26" class="t-mute">1. Documentation section  /* comments */</text>
    <text x="30" y="60" class="t-blue">2. Link section  #include &lt;stdio.h&gt;</text>
    <text x="30" y="94" class="t-purple">3. Definition section  #define PI 3.14</text>
    <text x="30" y="128" class="t-teal">4. Global declaration section</text>
    <text x="30" y="159" class="t-amber">5. main() function section  { ... }  (compulsory)</text>
    <text x="50" y="181" class="t-green">declaration part (variables)</text>
    <text x="50" y="209" class="t-green">executable part (statements)</text>
    <text x="30" y="249" class="t-pink">6. Subprogram section (user functions)</text>
  </g>
</svg>
<div class="tw"><table>
<tr><th>Section</th><th class="l">What goes here</th><th>Compulsory?</th></tr>
<tr><td>Documentation</td><td class="l">Comments: program name, author, purpose. <code>/* ... */</code> or <code>// ...</code></td><td>No</td></tr>
<tr><td>Link</td><td class="l">Header files with <code>#include</code> (<code>stdio.h</code> gives <code>printf</code>, <code>scanf</code>)</td><td>Practically yes</td></tr>
<tr><td>Definition</td><td class="l">Symbolic constants and macros with <code>#define</code></td><td>No</td></tr>
<tr><td>Global declaration</td><td class="l">Global variables and function prototypes, visible to every function below</td><td>No</td></tr>
<tr><td>main()</td><td class="l">Declaration part, then executable part, inside braces</td><td><b>Yes</b> (exactly one)</td></tr>
<tr><td>Subprogram</td><td class="l">User-defined functions called from <code>main()</code></td><td>No</td></tr>
</table></div>
<div class="box def"><p class="t">Definitions</p>
<ul>
<li><b>Source code</b>: the program you type (<code>prog.c</code>), readable by humans.</li>
<li><b>Object code</b>: machine code for one source file (<code>prog.o</code>); calls to library functions such as <code>printf</code> are still unresolved.</li>
<li><b>Executable</b>: object code linked with library code; the loader can run it.</li>
<li><b>Preprocessor directive</b>: a line beginning with <code>#</code>, processed before compilation (<code>#include</code>, <code>#define</code>).</li>
<li><b>Compiler</b>: translates the whole high-level program to machine code once. <b>Interpreter</b>: translates and executes one statement at a time, every run.</li>
</ul></div><div class="box formula"><p class="t">Rule to memorise</p>
<p>Order of sections: <b>D</b>ocumentation, <b>L</b>ink, <b>D</b>efinition, <b>G</b>lobal, <b>M</b>ain, <b>S</b>ubprogram ("Do Lions Dance Gracefully, Making Shapes?").</p>
<p>Build order: <code>.c</code> &#8594; preprocessor &#8594; <code>.i</code> &#8594; compiler &#8594; <code>.s</code> &#8594; assembler &#8594; <code>.o</code> &#8594; linker &#8594; executable &#8594; loader &#8594; running program.</p></div><div class="box"><p class="t">Key idea</p>
<ul>
<li>Every statement ends with a semicolon <code>;</code>. A block is enclosed in <code>{ }</code>.</li>
<li>Lines starting with <code>#</code> are <b>preprocessor directives</b>; they are handled before compilation and do not end with <code>;</code>.</li>
<li><code>int main(void)</code> returns an <code>int</code> to the operating system: <code>return 0;</code> means success.</li>
<li>C is <b>case sensitive</b>: <code>Main</code>, <code>MAIN</code> and <code>main</code> are three different names.</li>
</ul></div>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Label every section of the program below and give its output.</p>
<pre><code>/* Program: area of a circle
   Purpose: show all six sections */
#include &lt;stdio.h&gt;
#define PI 3.14159

float area(float r);
int calls = 0;

int main(void)
{
    float radius = 2.0f, a;
    a = area(radius);
    printf("Area = %.2f\n", a);
    printf("area() called %d time(s)\n", calls);
    return 0;
}

float area(float r)
{
    calls++;
    return PI * r * r;
}</code></pre>
<p class="sol">Solution</p>
<ol>
<li>Lines 1-2, the comment: documentation section.</li>
<li><code>#include &lt;stdio.h&gt;</code>: link section. <code>#define PI 3.14159</code>: definition section.</li>
<li>The prototype <code>float area(float r);</code> and the global <code>int calls = 0;</code>: global declaration section.</li>
<li>Inside <code>main</code>: <code>float radius = 2.0f, a;</code> is the declaration part; the remaining lines are the executable part.</li>
<li>The definition of <code>area()</code> after <code>main</code>: subprogram section.</li>
<li>Output: $\pi r^2 = 3.14159 \times 4 = 12.56636$, printed with <code>%.2f</code> as 12.57. <code>calls</code> became 1.</li>
</ol>
<p class="ans">Output:</p>
<pre><code>Area = 12.57
area() called 1 time(s)</code></pre>
</div>

<div class="box exam"><p class="t">From your past papers</p>
<p>The CAT-1 D2 2025-26 paper states in its instructions: "All the programs must contain main() without which the program is invalid". In every 10-mark program question, write a complete program: <code>#include</code> lines, <code>int main(void)</code>, declarations, statements and <code>return 0;</code>. A missing <code>main</code> can cost the whole question.</p></div><div class="box tip"><p class="t">Exam tip: the 10-mark "structure of a C program" answer</p>
<ul>
<li>2 marks: the labelled diagram of the six sections (colours not needed; boxes and labels are).</li>
<li>4 marks: one line on each section, saying which are optional (only <code>main</code> is compulsory).</li>
<li>4 marks: a short program with every section labelled in the margin, and its output.</li>
</ul></div><h2>2. From source code to running program</h2>
<p>The CPU understands only machine code. <code>gcc hello.c -o hello</code> hides four separate stages:</p>
<svg viewBox="0 0 560 92" class="fig" role="img" aria-label="Pipeline: hello.c to preprocessor to hello.i to compiler to hello.s to assembler to hello.o to linker to executable">
  <rect x="4" y="30" width="70" height="30" rx="5" class="s-blue f-blue" stroke-width="1.5"/>
  <rect x="120" y="30" width="70" height="30" rx="5" class="s-purple f-purple" stroke-width="1.5"/>
  <rect x="236" y="30" width="70" height="30" rx="5" class="s-teal f-teal" stroke-width="1.5"/>
  <rect x="352" y="30" width="70" height="30" rx="5" class="s-amber f-amber" stroke-width="1.5"/>
  <rect x="468" y="30" width="86" height="30" rx="5" class="s-green f-green" stroke-width="2"/>
  <path d="M74 45 H114 M190 45 H230 M306 45 H346 M422 45 H462" class="s-acc" stroke-width="1.5" fill="none"/>
  <path d="M112 40 L118 45 L112 50 Z M228 40 L234 45 L228 50 Z M344 40 L350 45 L344 50 Z M460 40 L466 45 L460 50 Z" class="d-acc s-acc"/>
  <g font-size="11">
    <text x="16" y="50" class="t-blue">hello.c</text><text x="132" y="50" class="t-purple">hello.i</text><text x="248" y="50" class="t-teal">hello.s</text><text x="364" y="50" class="t-amber">hello.o</text><text x="476" y="50" class="t-green">hello (exe)</text>
    <text x="74" y="22" class="t-acc">preprocessor</text><text x="194" y="22" class="t-acc">compiler</text><text x="306" y="22" class="t-acc">assembler</text><text x="432" y="22" class="t-acc">linker</text>
    <text x="70" y="82" class="t-mute">expands #include, #define</text><text x="232" y="82" class="t-mute">C to assembly</text><text x="340" y="82" class="t-mute">object code</text><text x="430" y="82" class="t-mute">adds library code</text>
  </g>
</svg>
<div class="tw"><table>
<tr><th>Stage</th><th class="l">What it does</th><th>gcc option to stop here</th></tr>
<tr><td>Preprocessor</td><td class="l">Removes comments, pastes header files, replaces macros</td><td><code>gcc -E hello.c -o hello.i</code></td></tr>
<tr><td>Compiler</td><td class="l">Checks syntax and types, translates to assembly</td><td><code>gcc -S hello.c</code> (gives hello.s)</td></tr>
<tr><td>Assembler</td><td class="l">Assembly to machine code (object file)</td><td><code>gcc -c hello.c</code> (gives hello.o)</td></tr>
<tr><td>Linker</td><td class="l">Joins object files with library code (e.g. the real <code>printf</code>)</td><td><code>gcc hello.o -o hello</code></td></tr>
<tr><td>Loader</td><td class="l">The OS copies the executable into memory and starts <code>main</code></td><td><code>./hello</code></td></tr>
</table></div>

<h2>3. Compiler vs interpreter</h2><svg viewBox="0 0 560 210" class="fig" role="img" aria-label="Compiler lane: whole source translated once into an executable that runs many times. Interpreter lane: each line translated and executed in turn, every run.">
  <text x="10" y="18" font-size="13" class="t-blue" font-weight="bold">Compiler (C)</text>
  <rect x="10" y="28" width="90" height="44" rx="6" class="s-blue f-blue" stroke-width="1.5"/>
  <text x="55" y="48" text-anchor="middle" font-size="11" class="t-blue">whole</text><text x="55" y="62" text-anchor="middle" font-size="11" class="t-blue">prog.c</text>
  <rect x="140" y="28" width="110" height="44" rx="6" class="s-purple f-purple" stroke-width="1.5"/>
  <text x="195" y="48" text-anchor="middle" font-size="11" class="t-purple">translate ONCE</text><text x="195" y="62" text-anchor="middle" font-size="11" class="t-purple">(all errors listed)</text>
  <rect x="290" y="28" width="90" height="44" rx="6" class="s-green f-green" stroke-width="2"/>
  <text x="335" y="48" text-anchor="middle" font-size="11" class="t-green">a.out</text><text x="335" y="62" text-anchor="middle" font-size="11" class="t-green">(saved file)</text>
  <rect x="420" y="28" width="130" height="44" rx="6" class="s-teal f-teal" stroke-width="1.5"/>
  <text x="485" y="48" text-anchor="middle" font-size="11" class="t-teal">run 1, run 2, run 3...</text><text x="485" y="62" text-anchor="middle" font-size="11" class="t-teal">fast, no translation</text>
  <path d="M100 50 H136 M250 50 H286 M380 50 H416" class="s-blue" stroke-width="1.5" fill="none"/>
  <path d="M132 45 L138 50 L132 55 Z M282 45 L288 50 L282 55 Z M412 45 L418 50 L412 55 Z" class="d-blue"/>
  <line x1="10" y1="100" x2="550" y2="100" class="s-gray" stroke-dasharray="4 4"/>
  <text x="10" y="124" font-size="13" class="t-amber" font-weight="bold">Interpreter (Python)</text>
  <rect x="10" y="134" width="90" height="62" rx="6" class="s-amber f-amber" stroke-width="1.5"/>
  <text x="55" y="152" text-anchor="middle" font-size="11" class="t-amber">line 1</text><text x="55" y="168" text-anchor="middle" font-size="11" class="t-amber">line 2</text><text x="55" y="184" text-anchor="middle" font-size="11" class="t-amber">line 3 ...</text>
  <rect x="140" y="134" width="240" height="62" rx="6" class="s-amber f-bg" stroke-width="1.5"/>
  <text x="260" y="152" text-anchor="middle" font-size="11" class="t-amber">translate line 1, run it</text><text x="260" y="168" text-anchor="middle" font-size="11" class="t-amber">translate line 2, run it</text><text x="260" y="184" text-anchor="middle" font-size="11" class="t-red">error? stop right here</text>
  <rect x="420" y="134" width="130" height="62" rx="6" class="s-red f-red" stroke-width="1.5"/>
  <text x="485" y="158" text-anchor="middle" font-size="11" class="t-red">no saved exe:</text><text x="485" y="174" text-anchor="middle" font-size="11" class="t-red">repeat every run</text>
  <path d="M100 165 H136 M380 165 H416" class="s-amber" stroke-width="1.5" fill="none"/>
  <path d="M132 160 L138 165 L132 170 Z M412 160 L418 165 L412 170 Z" class="d-amber"/>
</svg>
<div class="tw"><table>
<tr><th class="l">Compiler (C, C++)</th><th class="l">Interpreter (Python, classic BASIC)</th></tr>
<tr><td class="l">Translates the whole program at once into a separate executable file</td><td class="l">Translates and runs one statement at a time; no separate executable</td></tr>
<tr><td class="l">Reports all errors after scanning the whole program</td><td class="l">Stops at the first error it reaches while running</td></tr>
<tr><td class="l">Translation is slow, execution is fast</td><td class="l">Starts quickly, but each run is slower (translation repeats every run)</td></tr>
<tr><td class="l">Source is not needed to run the executable</td><td class="l">Source and interpreter are needed every run</td></tr>
<tr><td class="l">Uses more memory to build object code</td><td class="l">Usually less memory for translation</td></tr>
</table></div>

<div class="reveal"><button type="button" class="btn">Try it first: which stage complains?</button><div hidden>
<p>You write <code>#include &lt;stdoi.h&gt;</code> (letters swapped). Which stage stops the build?</p>
<p><b>Answer:</b> the <b>preprocessor</b>. It must paste the header file in before anything else, and gcc says "fatal error: stdoi.h: No such file or directory". Compilation never starts.</p></div></div><h2>4. Kinds of errors</h2>
<div class="tw"><table>
<tr><th>Error</th><th class="l">Caught by</th><th class="l">Example</th></tr>
<tr><td>Syntax</td><td class="l">Compiler</td><td class="l">missing <code>;</code>, unbalanced braces</td></tr>
<tr><td>Linker</td><td class="l">Linker</td><td class="l">misspelt <code>mian()</code>: "undefined reference to main"</td></tr>
<tr><td>Run-time</td><td class="l">Crashes while running</td><td class="l">integer division by zero</td></tr>
<tr><td>Logical</td><td class="l">Nobody but you</td><td class="l"><code>avg = a + b / 2;</code> instead of <code>(a + b) / 2</code></td></tr>
</table></div>

<div class="reveal"><button type="button" class="btn">Try it first: predict SQUARE(2+3)</button><div hidden><p>Paste the text: <code>2+3*2+3</code>. Multiplication first gives $2+6+3 = 11$. Now read worked example 2.</p></div></div><div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Macros are pasted as text by the preprocessor. Predict the output.</p>
<pre><code>#include &lt;stdio.h&gt;
#define SQUARE(x) x*x
#define SQ(x) ((x)*(x))
int main(void)
{
    printf("%d\n", SQUARE(2+3));
    printf("%d\n", SQ(2+3));
    printf("%d\n", 100/SQUARE(5));
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol>
<li><code>SQUARE(2+3)</code> becomes the text <code>2+3*2+3</code>. Multiplication first: $2 + 6 + 3 = 11$ (not 25).</li>
<li><code>SQ(2+3)</code> becomes <code>((2+3)*(2+3))</code> $= 25$. Brackets around the parameter and the whole body fix the problem.</li>
<li><code>100/SQUARE(5)</code> becomes <code>100/5*5</code>. <code>/</code> and <code>*</code> have equal precedence and go left to right: $(100/5)\times 5 = 100$.</li>
</ol>
<p class="ans">Output:</p>
<pre><code>11
25
100</code></pre>
</div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">For each fragment, say which kind of error it produces and which stage reports it: (a) <code>int x = 10</code> (b) <code>int mian(void) { return 0; }</code> as the only function (c) <code>int a = 5, b = 0; printf("%d", a / b);</code> (d) <code>per = marks / 500 * 100;</code> with <code>int marks = 450;</code></p>
<p class="sol">Solution</p>
<ol>
<li>(a) Missing semicolon: syntax error, reported by the compiler.</li>
<li>(b) It compiles, but there is no <code>main</code>: the linker reports "undefined reference to main".</li>
<li>(c) Compiles and links; the program crashes at run time (integer division by zero, "Floating point exception" on Linux).</li>
<li>(d) Runs without complaint but prints 0: $450/500$ is integer division $= 0$, then $0 \times 100 = 0$. Logical error. Fix: <code>marks * 100 / 500</code> or <code>marks / 500.0 * 100</code>.</li>
</ol>
<p class="ans">Answer: syntax (compiler), linker, run-time, logical.</p>
</div>


<h2>6. Watch one program go through every stage</h2>
<div class="wex"><p class="lab">Worked example 4 (click through the stages)</p>
<p class="q">Follow this file through <code>gcc area.c -o area</code> and give its output.</p>
<pre><code>/* area.c */
#include &lt;stdio.h&gt;
#define N 5
#define AREA(l, b) (l * b)
int main(void)
{
    printf("%d\n", AREA(N + 1, 2));
    return 0;
}</code></pre>
<div class="steps">
<div class="st"><b>Preprocessor</b> (<code>gcc -E</code>): the comment is deleted, <code>#include &lt;stdio.h&gt;</code> is replaced by the text of the header (several hundred lines of declarations, including the prototype of <code>printf</code>), <code>N</code> becomes <code>5</code>, and <code>AREA(N + 1, 2)</code> becomes the text <code>(5 + 1 * 2)</code>. The result is area.i.</div>
<div class="st"><b>Compiler</b> (<code>gcc -S</code>): checks syntax and types (the call matches the <code>printf</code> prototype) and translates area.i to assembly, area.s. The constant expression <code>(5 + 1 * 2)</code> is worked out now: multiplication first, so $5 + 2 = 7$.</div>
<div class="st"><b>Assembler</b> (<code>gcc -c</code>): area.s becomes machine code in area.o. The call to <code>printf</code> is still a blank: its code lives in the C library, not in this file.</div>
<div class="st"><b>Linker</b>: joins area.o with the C library, filling in the address of <code>printf</code> and adding start-up code that calls <code>main</code>. The result is the executable <code>area</code>.</div>
<div class="st"><b>Loader</b> (<code>./area</code>): the operating system copies the executable into memory and jumps to <code>main</code>. Output: <code>7</code>, not 12, because the macro has no brackets around <code>l</code> and <code>b</code>. With <code>#define AREA(l, b) ((l) * (b))</code> the output would be 12.</div>
</div>
<p class="ans">Output: 7</p></div><h2>5. Programming paradigms (as in your class slides)</h2>
<p>Your slides open the course with how programming styles evolved. Software is first split into <b>system software</b> (talks directly to the machine: operating system, compiler, interpreter) and <b>application software</b> (programs written by users for a task).</p>
<div class="tw"><table>
<tr><th>Paradigm</th><th class="l">Idea</th><th class="l">Example languages</th></tr>
<tr><td>Monolithic</td><td class="l">One block of sequential code with only global data; jumps with goto</td><td class="l">Assembly, BASIC</td></tr>
<tr><td>Procedural</td><td class="l">Emphasis on algorithms; program split into procedures that share global data; top-down design</td><td class="l">FORTRAN, COBOL</td></tr>
<tr><td>Structured</td><td class="l">Program split into modules (functions) with structured control (if, loops) and user-defined data types</td><td class="l">Pascal, C</td></tr>
<tr><td>Object-oriented</td><td class="l">Emphasis on data; data and functions bound into objects; data hidden; bottom-up design</td><td class="l">C++, Smalltalk, Java, C#</td></tr>
</table></div>
<div class="box"><p class="t">Key idea (slide formulas)</p>
<p>Object-based language = Encapsulation + Object identity (example: Ada).<br>
Object-oriented language = Object-based language + Inheritance + Polymorphism (example: C++).</p></div>
<h3>History and features of C (slides)</h3>
<ul>
<li>Ken Thompson wrote the interpreter-based language <b>B</b> (1970); Dennis Ritchie developed the compiler-based <b>C</b> at Bell Labs to write the UNIX operating system. The book <i>The C Programming Language</i> appeared in 1978 (2nd edition 1988).</li>
<li>Features: used for system programming; pointers give direct memory access and speed (hence embedded systems); the programmer controls memory allocation; supports recursion; closely tied to UNIX.</li>
</ul>
<div class="box warn"><p class="t">Slide correction</p>
<p>The slide says ANSI introduced "ANSI C" in 1988. The ANSI standard (C89) was approved in December 1989; 1988 is the year of the book's 2nd edition, which followed the draft standard. Either way, write "ANSI C (C89)" in an exam.</p></div>
<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Putting a semicolon after <code>#include &lt;stdio.h&gt;</code> or <code>#define PI 3.14;</code>. The second one pastes <code>3.14;</code> into every use and breaks expressions.</li>
<li>Writing <code>void main()</code>. Standard C requires <code>int main(void)</code> (or <code>int main(int argc, char *argv[])</code>).</li>
<li>Forgetting brackets in macros: <code>#define SQUARE(x) x*x</code> gives wrong answers for <code>SQUARE(a+1)</code>.</li>
<li>Saying "the compiler finds logical errors". It cannot; only testing finds them.</li>
</ul></div>

<details class="ans"><summary>Try yourself: what does <code>#define DOUBLE(x) x+x</code> give for <code>3*DOUBLE(4)</code>?</summary>
<p>Text becomes <code>3*4+4</code> $= 12 + 4 = 16$, not 24.</p></details>
<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Where does execution of a C program begin?</div><div class="bk">At <code>main()</code>, whatever order the functions are written in.</div></div>
<div class="flip"><div class="fr">Which section is compulsory?</div><div class="bk">Only the <code>main()</code> function section (exactly one <code>main</code>).</div></div>
<div class="flip"><div class="fr">What does <code>gcc -E</code> give?</div><div class="bk">Preprocessed source (.i): headers pasted, macros replaced, comments removed.</div></div>
<div class="flip"><div class="fr">Which stage resolves <code>printf</code>?</div><div class="bk">The linker, which joins your object file with the C library.</div></div>
<div class="flip"><div class="fr">Compiler vs interpreter: which reports all errors together?</div><div class="bk">The compiler (after scanning the whole program). An interpreter stops at the first error it reaches.</div></div>
<div class="flip"><div class="fr">Object-oriented language = ?</div><div class="bk">Object-based (encapsulation + object identity) + inheritance + polymorphism.</div></div>
<div class="flip"><div class="fr">Who created C, and why?</div><div class="bk">Dennis Ritchie at Bell Labs (early 1970s), to write the UNIX operating system.</div></div>
<div class="flip"><div class="fr">Which error can no tool find?</div><div class="bk">A logical error: the program runs but gives the wrong answer.</div></div>
</div>`,
  quiz: [
    {"q":"In which section of a C program does <code>#include &lt;stdio.h&gt;</code> belong?","o":["Documentation section","Link section","Definition section","Global declaration section"],"a":1,"w":"Header files are linked in the link section; #define constants go in the definition section."},
    {"q":"Predict the output.<pre><code>#include &lt;stdio.h&gt;\n#define SQUARE(x) x*x\nint main(void)\n{\n    printf(\"%d\", SQUARE(1+1));\n    return 0;\n}</code></pre>","o":["4","3","2","Compile error"],"a":1,"w":"The text becomes 1+1*1+1 = 1+1+1 = 3."},
    {"q":"Which tool translates the entire program into an executable before it runs?","o":["Interpreter","Compiler","Loader","Debugger"],"a":1,"w":"A compiler translates the whole source at once; an interpreter executes statement by statement."},
    {"q":"A program with <code>int mian()</code> instead of <code>int main()</code> fails with \"undefined reference to main\". Which stage reports it?","o":["Preprocessor","Compiler","Linker","Loader"],"a":2,"w":"Each file compiles fine; the linker cannot find a function called main to start from."},
    {"q":"What file does <code>gcc -c prog.c</code> produce?","o":["prog.i","prog.s","prog.o (object file)","a.out"],"a":2,"w":"-c stops after assembling, giving an object file that is not yet linked."},
    {"q":"Execution of every C program begins at:","o":["The first function written in the file","The main() function","The first #include line","Whichever function is declared global"],"a":1,"w":"The loader always transfers control to main(), wherever it appears in the file."},
    {"q":"Which statement about an interpreter is TRUE?","o":["It produces an object file","It stops at the first error it executes","Programs run faster than compiled ones","It needs a linker"],"a":1,"w":"Interpreters translate and run line by line, so execution halts at the first faulty line reached."},
    {"q":"According to your class slides, an object-based language supports encapsulation and object identity but NOT:","o":["Data types","Inheritance and polymorphism","Functions","Variables"],"a":1,"w":"Object-oriented = object-based + inheritance + polymorphism. Ada is the slides' example of an object-based language."},
    {"q":"Which programming style uses only global data and sequential code (for example assembly language and BASIC)?","o":["Monolithic","Procedural","Structured","Object-oriented"],"a":0,"w":"Monolithic programs are one sequential block with global data."},
    {"q":"C belongs to which paradigm in the slides' classification?","o":["Monolithic","Procedural (FORTRAN, COBOL)","Structured (Pascal, C)","Object-based"],"a":2,"w":"The slides group Pascal and C as structured languages: modules, structured control flow and user-defined types."},
    {"q":"Which gcc option stops after the preprocessor and shows the expanded source?","o":["<code>-c</code>","<code>-S</code>","<code>-E</code>","<code>-o</code>"],"a":2,"w":"<code>-E</code> stops after preprocessing. <code>-S</code> stops after compiling (assembly .s), <code>-c</code> after assembling (object .o), and <code>-o</code> only names the output file."},
    {"q":"Predict the output.<pre><code>#include &lt;stdio.h&gt;\n#define AREA(l, b) (l * b)\nint main(void)\n{\n    printf(\"%d\", AREA(2 + 1, 3));\n    return 0;\n}</code></pre>","o":["9","5","6","Compilation error"],"a":1,"w":"The macro pastes text: <code>(2 + 1 * 3)</code> = 2 + 3 = 5. 9 would need brackets around each parameter; 6 adds instead of multiplying the wrong pair; the code compiles fine."},
    {"q":"Which of these lines must end with a semicolon?","o":["<code>#include &lt;stdio.h&gt;</code>","<code>#define PI 3.14</code>","<code>int count = 0</code> (a declaration statement)","<code>int main(void)</code> (the function header before its body)"],"a":2,"w":"Declarations and statements end with ;. Preprocessor directives (#include, #define) do not, and a function header followed by its { body } must not (a ; there would make it a prototype)."},
    {"q":"A program compiles, links and runs, but prints the average of 4 and 7 as 5. Which kind of error is this?","o":["Syntax error","Linker error","Run-time error","Logical error"],"a":3,"w":"It runs without crashing yet gives a wrong answer (integer division (4+7)/2 = 5): a logical error. Syntax errors stop compilation, linker errors stop linking, run-time errors crash the program."},
    {"q":"Your slides say procedural programming is top-down. Which design approach do they give for object-oriented programming?","o":["Top-down","Bottom-up","Monolithic","Sequential"],"a":1,"w":"OOP builds small objects (classes) first and combines them into a system: bottom-up. Top-down is the procedural/structured approach; monolithic and sequential describe the earliest style."}
  ],
  exam: [
    {"q":"Explain the structure of a C program with a neat diagram. Write a sample program and identify each section in it.","m":10,"ans":"<p><b>Structure (6 sections, in order):</b></p>\n<ol>\n<li><b>Documentation section:</b> comments giving the program name, author, date and purpose. Ignored by the compiler.</li>\n<li><b>Link section:</b> <code>#include</code> directives that bring in header files such as <code>stdio.h</code> and <code>math.h</code>.</li>\n<li><b>Definition section:</b> symbolic constants and macros, e.g. <code>#define MAX 100</code>.</li>\n<li><b>Global declaration section:</b> global variables and function prototypes, usable by all functions.</li>\n<li><b>main() function section:</b> compulsory; contains a <i>declaration part</i> (variables) and an <i>executable part</i> (statements), inside braces. Execution starts and normally ends here.</li>\n<li><b>Subprogram section:</b> definitions of user-defined functions called from main.</li>\n</ol>\n<p>Diagram: draw six stacked boxes in the above order, with the main box divided into \"declaration part\" and \"executable part\".</p>\n<p><b>Sample program:</b></p>\n<pre><code>/* Simple interest calculator */          /* documentation */\n#include &lt;stdio.h&gt;                          /* link */\n#define RATE 8.5                            /* definition */\nfloat interest(float p, int t);             /* global declaration */\nint main(void)                              /* main section */\n{\n    float p = 10000;  int t = 2;            /* declaration part */\n    printf(\"SI = %.2f\\n\", interest(p, t));  /* executable part */\n    return 0;\n}\nfloat interest(float p, int t)              /* subprogram */\n{\n    return p * t * RATE / 100;\n}</code></pre>\n<p>Output:</p>\n<pre><code>SI = 1700.00</code></pre>\n<p>Check: $10000 \\times 2 \\times 8.5 / 100 = 1700$.</p>"},
    {"q":"Differentiate between a compiler and an interpreter (any five points). Explain the stages a C source file passes through before it executes, with the gcc command for each stage.","m":10,"ans":"<div class=\"tw\"><table>\n<tr><th class=\"l\">Compiler</th><th class=\"l\">Interpreter</th></tr>\n<tr><td class=\"l\">Translates whole program at once</td><td class=\"l\">Translates and executes one statement at a time</td></tr>\n<tr><td class=\"l\">Creates an executable / object file</td><td class=\"l\">No separate executable</td></tr>\n<tr><td class=\"l\">Lists all errors after translation</td><td class=\"l\">Stops at the first error reached</td></tr>\n<tr><td class=\"l\">Faster execution</td><td class=\"l\">Slower execution</td></tr>\n<tr><td class=\"l\">Source not needed after compiling</td><td class=\"l\">Source needed every run</td></tr>\n<tr><td class=\"l\">e.g. C, C++</td><td class=\"l\">e.g. Python, BASIC</td></tr>\n</table></div>\n<p><b>Stages:</b></p>\n<ol>\n<li><b>Preprocessing</b> (<code>gcc -E prog.c -o prog.i</code>): comments removed, header files inserted, macros expanded.</li>\n<li><b>Compilation</b> (<code>gcc -S prog.c</code>): syntax and type checking; C converted to assembly (prog.s).</li>\n<li><b>Assembly</b> (<code>gcc -c prog.c</code>): assembly converted to machine-code object file (prog.o).</li>\n<li><b>Linking</b> (<code>gcc prog.o -o prog</code>): object file joined with library code (printf etc.) to make the executable.</li>\n<li><b>Loading and execution</b> (<code>./prog</code>): the OS loader places it in memory and calls main.</li>\n</ol>"},
    {"q":"Predict the output and explain. Then rewrite the macro so that it behaves like a function.<pre><code>#include &lt;stdio.h&gt;\n#define CUBE(x) x*x*x\nint main(void)\n{\n    int a = 2;\n    printf(\"%d %d\\n\", CUBE(a+1), 54/CUBE(3));\n    return 0;\n}</code></pre>","m":5,"ans":"<p><code>CUBE(a+1)</code> expands to <code>a+1*a+1*a+1</code> $= 2 + 2 + 2 + 1 = 7$.</p>\n<p><code>54/CUBE(3)</code> expands to <code>54/3*3*3</code> $= ((54/3)\\times 3)\\times 3 = 18 \\times 9 = 162$.</p>\n<pre><code>#include &lt;stdio.h&gt;\n#define CUBE(x) x*x*x\nint main(void)\n{\n    int a = 2;\n    printf(\"%d %d\\n\", CUBE(a+1), 54/CUBE(3));\n    return 0;\n}</code></pre>\n<p>Output:</p>\n<pre><code>7 162</code></pre>\n<p>Safe version: <code>#define CUBE(x) ((x)*(x)*(x))</code>, which gives 27 and 2.</p>"},
    {"q":"Trace the evolution of programming paradigms from monolithic to object-oriented programming. For each paradigm give its main characteristics, one example language and one drawback that led to the next paradigm. Distinguish object-based from object-oriented languages.","m":10,"ans":"<ol>\n<li><b>Monolithic</b> (assembly, BASIC): the whole program is one sequential block; all data is global; control jumps with goto. Drawback: no reuse, hard to read and debug as programs grow.</li>\n<li><b>Procedural</b> (FORTRAN, COBOL): emphasis on algorithms; the program is divided into procedures; most procedures share global data that moves freely between them; top-down design. Drawback: any procedure can corrupt shared global data.</li>\n<li><b>Structured</b> (Pascal, C): programs divided into independent modules (functions) using only sequence, selection and iteration; user-defined data types (struct). Drawback: data and the functions that use it are still separate, so data is not protected and real-world entities map poorly.</li>\n<li><b>Object-oriented</b> (C++, Java, Smalltalk): emphasis on data; data and functions are bound together as objects; data is hidden from outside functions; objects communicate by calling each other's functions (message passing); bottom-up design; new data and functions are easy to add.</li>\n</ol>\n<p><b>Object-based vs object-oriented:</b> object-based = encapsulation + object identity (e.g. Ada, no inheritance or polymorphism). Object-oriented = object-based + inheritance + polymorphism (e.g. C++).</p>\n<p><b>System vs application software:</b> system software (OS, compiler, interpreter) interacts directly with the computer; application software is written by users for a particular task.</p>"},
    {"q":"Explain the role of the preprocessor, compiler, assembler, linker and loader by following one program, <code>area.c</code>, that uses <code>#include &lt;stdio.h&gt;</code>, a macro and <code>printf</code>. Name the file produced at each stage.","m":5,"ans":"<p><b>1 mark each stage.</b></p><ol>\n<li><b>Preprocessor</b> (<code>gcc -E</code>, output area.i): removes comments, pastes the header file, replaces macros such as <code>N</code> by <code>5</code>.</li>\n<li><b>Compiler</b> (<code>gcc -S</code>, output area.s): checks syntax and types, converts C to assembly language.</li>\n<li><b>Assembler</b> (<code>gcc -c</code>, output area.o): converts assembly to machine code (object file); library calls are unresolved.</li>\n<li><b>Linker</b> (output: executable, e.g. <code>area</code>): combines area.o with library code (the real <code>printf</code>) and start-up code.</li>\n<li><b>Loader</b> (<code>./area</code>): the OS loads the executable into memory and starts <code>main()</code>.</li></ol>"},
    {"q":"A student writes the program below. Explain why it does not compile, and correct it.<pre><code>#include &lt;stdio.h&gt;\n#define PI 3.14;\nint main(void)\n{\n    float r = 2.0f, area;\n    area = PI * r * r;\n    printf(\"%.2f\\n\", area);\n    return 0;\n}</code></pre>","m":2,"ans":"<p>The preprocessor pastes the whole replacement text, including the semicolon, so line 6 becomes <code>area = 3.14; * r * r;</code>. The second part, <code>* r * r;</code>, tries to dereference the float <code>r</code>, so gcc reports \"invalid type argument of unary '*'\". Fix: <code>#define PI 3.14</code> (no semicolon). Output after the fix: <code>12.56</code>.</p>"},
    {"q":"Write a C program that contains all six sections of a C program to compute compound interest for principal 10000, rate 8% per year and time 2 years, using a user-defined function. Label each section with a comment and show the output.","m":10,"ans":"<pre><code>/* Documentation: compound interest\n   Author: student, Date: 2026 */\n#include &lt;stdio.h&gt;                 /* Link section */\n#define RATE 8.0                   /* Definition section */\n\ndouble amount(double p, int t);    /* Global declarations */\nint years = 2;\n\nint main(void)                     /* main() section */\n{\n    double p = 10000.0, a;         /* declaration part */\n    a = amount(p, years);          /* executable part */\n    printf(\"Amount = %.2f\\n\", a);\n    printf(\"Compound interest = %.2f\\n\", a - p);\n    return 0;\n}\n\ndouble amount(double p, int t)     /* Subprogram section */\n{\n    int i;\n    for (i = 1; i &lt;= t; i++)\n        p = p * (1 + RATE / 100);\n    return p;\n}</code></pre>\n<p>Output (compiled and run):</p>\n<pre><code>Amount = 11664.00\nCompound interest = 1664.00</code></pre>\n<p>Check: $10000 \\times 1.08^2 = 11664$. <b>Marking:</b> 3 marks correct sections and labels, 5 marks working program, 2 marks output.</p>"}
  ]
});

COURSE.lessons.push({
  id: "m1-2",
  mod: 1,
  title: "Tokens, variables, data types and I/O statements",
  min: 35,
  hy: true,
  html: String.raw`
<p class="lead">This lesson covers the building blocks of every statement: tokens and keywords, the rules for naming variables, how big each data type is, and how <code>printf</code>/<code>scanf</code> move data in and out. "Predict the output" questions on format specifiers come straight from here.</p>

<h2>1. Tokens</h2><svg viewBox="0 0 560 150" class="fig" role="img" aria-label="The statement int sum = a + 10; split into seven coloured tokens: keyword, identifier, operator, identifier, operator, constant, special symbol">
  <text x="280" y="20" text-anchor="middle" font-size="13" class="t-acc">int sum = a + 10;   has 7 tokens</text>
  <rect x="10" y="36" width="70" height="40" rx="6" class="s-blue f-blue" stroke-width="1.5"/><text x="45" y="61" text-anchor="middle" font-size="14" class="t-blue">int</text>
  <rect x="90" y="36" width="80" height="40" rx="6" class="s-green f-green" stroke-width="1.5"/><text x="130" y="61" text-anchor="middle" font-size="14" class="t-green">sum</text>
  <rect x="180" y="36" width="50" height="40" rx="6" class="s-amber f-amber" stroke-width="1.5"/><text x="205" y="61" text-anchor="middle" font-size="14" class="t-amber">=</text>
  <rect x="240" y="36" width="50" height="40" rx="6" class="s-green f-green" stroke-width="1.5"/><text x="265" y="61" text-anchor="middle" font-size="14" class="t-green">a</text>
  <rect x="300" y="36" width="50" height="40" rx="6" class="s-amber f-amber" stroke-width="1.5"/><text x="325" y="61" text-anchor="middle" font-size="14" class="t-amber">+</text>
  <rect x="360" y="36" width="70" height="40" rx="6" class="s-purple f-purple" stroke-width="1.5"/><text x="395" y="61" text-anchor="middle" font-size="14" class="t-purple">10</text>
  <rect x="440" y="36" width="50" height="40" rx="6" class="s-pink f-pink" stroke-width="1.5"/><text x="465" y="61" text-anchor="middle" font-size="14" class="t-pink">;</text>
  <g font-size="11">
  <text x="45" y="96" text-anchor="middle" class="t-blue">keyword</text>
  <text x="130" y="96" text-anchor="middle" class="t-green">identifier</text>
  <text x="205" y="96" text-anchor="middle" class="t-amber">operator</text>
  <text x="265" y="96" text-anchor="middle" class="t-green">identifier</text>
  <text x="325" y="96" text-anchor="middle" class="t-amber">operator</text>
  <text x="395" y="96" text-anchor="middle" class="t-purple">constant</text>
  <text x="465" y="96" text-anchor="middle" class="t-pink">special symbol</text>
  <text x="10" y="130" class="t-mute">The sixth token type, the string literal, appears in printf("Sum = %d", sum); : "Sum = %d" is ONE token.</text>
  </g>
</svg><div class="reveal"><button type="button" class="btn">Try it first: count the tokens</button><div hidden>
<p>How many tokens are in <code>printf("x=%d", x+1);</code>?</p>
<p><b>Answer: 9.</b> <code>printf</code>, <code>(</code>, <code>"x=%d"</code>, <code>,</code>, <code>x</code>, <code>+</code>, <code>1</code>, <code>)</code>, <code>;</code>. The whole string literal is a single token.</p></div></div>
<p>The compiler breaks source code into <b>tokens</b>, the smallest meaningful units. There are six kinds:</p>
<div class="tw"><table>
<tr><th>Token</th><th class="l">Examples</th></tr>
<tr><td>Keywords</td><td class="l"><code>int</code>, <code>while</code>, <code>return</code></td></tr>
<tr><td>Identifiers</td><td class="l"><code>total</code>, <code>marks_1</code>, <code>_count</code></td></tr>
<tr><td>Constants</td><td class="l"><code>25</code>, <code>3.14</code>, <code>'A'</code>, <code>0x1F</code></td></tr>
<tr><td>String literals</td><td class="l"><code>"VIT Vellore"</code></td></tr>
<tr><td>Operators</td><td class="l"><code>+ - * / % ++ &amp;&amp;</code></td></tr>
<tr><td>Special symbols</td><td class="l"><code>; , { } ( ) [ ] #</code></td></tr>
</table></div>

<h3>Reserved words (keywords)</h3>
<p>Keywords have a fixed meaning and cannot be used as names. C89 has exactly <b>32</b>, all lowercase:</p>
<div class="tw"><table>
<tr><td>auto</td><td>break</td><td>case</td><td>char</td><td>const</td><td>continue</td><td>default</td><td>do</td></tr>
<tr><td>double</td><td>else</td><td>enum</td><td>extern</td><td>float</td><td>for</td><td>goto</td><td>if</td></tr>
<tr><td>int</td><td>long</td><td>register</td><td>return</td><td>short</td><td>signed</td><td>sizeof</td><td>static</td></tr>
<tr><td>struct</td><td>switch</td><td>typedef</td><td>union</td><td>unsigned</td><td>void</td><td>volatile</td><td>while</td></tr>
</table></div>
<p>C99 added <code>inline</code>, <code>restrict</code>, <code>_Bool</code>, <code>_Complex</code>, <code>_Imaginary</code>; C11 added a few more starting with an underscore (<code>_Alignas</code>, <code>_Static_assert</code>...). <code>printf</code>, <code>main</code> and <code>include</code> are <b>not</b> keywords.</p>

<h3>Identifier rules</h3>
<div class="box"><p class="t">Rules for naming variables and functions</p>
<ol>
<li>Only letters, digits and underscore <code>_</code>.</li>
<li>Must not start with a digit.</li>
<li>No spaces or special characters (<code>-</code>, <code>@</code>, <code>.</code>, <code>#</code>).</li>
<li>Must not be a keyword.</li>
<li>Case sensitive: <code>Sum</code> and <code>sum</code> differ.</li>
</ol>
<p>Valid: <code>roll_no</code>, <code>_temp</code>, <code>mark2</code>, <code>INT</code>. Invalid: <code>2mark</code>, <code>roll-no</code>, <code>float</code>, <code>my name</code>.</p></div>

<div class="box def"><p class="t">Definitions</p>
<ul>
<li><b>Token</b>: the smallest unit the compiler recognises. Six kinds: keywords, identifiers, constants, string literals, operators, special symbols.</li>
<li><b>Keyword</b>: a reserved word with a fixed meaning (<code>int</code>, <code>while</code>, <code>sizeof</code>); it cannot be used as a name.</li>
<li><b>Identifier</b>: a name you choose for a variable, function or array.</li>
<li><b>Variable</b>: a named memory location whose value can change; it has a name, a type, a value and an address (<code>&amp;x</code>).</li>
<li><b>Constant</b>: a fixed value written in the program (<code>25</code>, <code>3.14</code>, <code>'A'</code>) or a <code>const</code> variable.</li>
</ul></div><h2>2. Variables</h2>
<p>A <b>variable</b> is a named memory location whose value can change. Declare before use: <code>int age;</code> reserves 4 bytes. <code>int age = 18;</code> declares and initialises. An uninitialised local variable holds a <b>garbage value</b> (whatever was in that memory).</p>
<p>A <b>constant</b> cannot change: <code>const float G = 9.81f;</code> or <code>#define G 9.81</code>.</p>

<h2>3. Data types</h2>
<p>Basic types: <code>char</code>, <code>int</code>, <code>float</code>, <code>double</code>, and <code>void</code> (no value). Modifiers <code>short</code>, <code>long</code>, <code>signed</code>, <code>unsigned</code> change size or range. Sizes below are for gcc on 64-bit Linux, the usual VIT lab setup (old Turbo C used 2-byte <code>int</code>).</p>
<div class="tw"><table>
<tr><th>Type</th><th>Bytes</th><th>Range (approx.)</th><th>printf</th><th>scanf</th></tr>
<tr><td>char</td><td>1</td><td>-128 to 127</td><td>%c (or %d)</td><td>%c</td></tr>
<tr><td>unsigned char</td><td>1</td><td>0 to 255</td><td>%c / %u</td><td>%c</td></tr>
<tr><td>short</td><td>2</td><td>-32768 to 32767</td><td>%hd</td><td>%hd</td></tr>
<tr><td>int</td><td>4</td><td>-2147483648 to 2147483647</td><td>%d or %i</td><td>%d</td></tr>
<tr><td>unsigned int</td><td>4</td><td>0 to 4294967295</td><td>%u</td><td>%u</td></tr>
<tr><td>long</td><td>8</td><td>about $\pm 9.2\times 10^{18}$</td><td>%ld</td><td>%ld</td></tr>
<tr><td>long long</td><td>8</td><td>about $\pm 9.2\times 10^{18}$</td><td>%lld</td><td>%lld</td></tr>
<tr><td>float</td><td>4</td><td>$\pm 3.4\times10^{38}$, 6-7 digits</td><td>%f, %e</td><td>%f</td></tr>
<tr><td>double</td><td>8</td><td>$\pm 1.7\times10^{308}$, 15-16 digits</td><td>%f, %lf</td><td><b>%lf</b></td></tr>
<tr><td>long double</td><td>16</td><td>more precision</td><td>%Lf</td><td>%Lf</td></tr>
</table></div>
<svg viewBox="0 0 560 220" class="fig" role="img" aria-label="Bar chart of sizes in bytes with gcc on 64-bit Linux: char 1, short 2, int 4, float 4, long 8, double 8, long double 16">
  <text x="10" y="16" font-size="12" class="t-acc">Size in bytes (gcc, 64-bit Linux); one square = 1 byte = 8 bits</text>
  <g font-size="12">
  <text x="100" y="42" text-anchor="end" class="t-blue">char</text><rect x="110" y="30" width="26" height="16" class="s-blue d-blue"/><text x="144" y="42" class="t-mute">1</text>
  <text x="100" y="66" text-anchor="end" class="t-blue">short</text><rect x="110" y="54" width="52" height="16" class="s-blue d-blue"/><text x="170" y="66" class="t-mute">2</text>
  <text x="100" y="90" text-anchor="end" class="t-blue">int</text><rect x="110" y="78" width="104" height="16" class="s-blue d-blue"/><text x="222" y="90" class="t-mute">4</text>
  <text x="100" y="114" text-anchor="end" class="t-green">float</text><rect x="110" y="102" width="104" height="16" class="s-green d-green"/><text x="222" y="114" class="t-mute">4 (6-7 digits)</text>
  <text x="100" y="138" text-anchor="end" class="t-blue">long</text><rect x="110" y="126" width="208" height="16" class="s-blue d-blue"/><text x="326" y="138" class="t-mute">8</text>
  <text x="100" y="162" text-anchor="end" class="t-green">double</text><rect x="110" y="150" width="208" height="16" class="s-green d-green"/><text x="326" y="162" class="t-mute">8 (15-16 digits)</text>
  <text x="100" y="186" text-anchor="end" class="t-purple">long double</text><rect x="110" y="174" width="416" height="16" class="s-purple d-purple"/><text x="430" y="206" class="t-mute">16 (x86-64)</text>
  </g>
  <text x="300" y="66" font-size="11" class="t-amber">blue = integer types, green = real types</text>
</svg><div class="box formula"><p class="t">Range formula</p>
<p>For an $n$-bit integer type: signed range $-2^{n-1}$ to $2^{n-1}-1$; unsigned range $0$ to $2^{n}-1$.</p>
<p>Example: <code>short</code> is 16 bits, so $-2^{15} = -32768$ to $2^{15}-1 = 32767$.</p></div>

<h3>Constants</h3>
<ul>
<li>Integer: decimal <code>25</code>, octal (leading 0) <code>031</code> $= 3\times8+1 = 25$, hexadecimal <code>0x19</code> $= 25$. Suffixes: <code>25L</code>, <code>25U</code>.</li>
<li>Real: <code>3.14</code> (a <code>double</code>), <code>3.14f</code> (a <code>float</code>), <code>2.5e3</code> $= 2500.0$.</li>
<li>Character: <code>'A'</code> is stored as its ASCII code 65. <code>'a'</code> is 97, <code>'0'</code> is 48. Difference between cases is 32.</li>
<li>Escape sequences: <code>\n</code> newline, <code>\t</code> tab, <code>\\</code> backslash, <code>\'</code> quote, <code>\0</code> null character.</li>
</ul>

<h2>4. Input and output statements</h2><div class="box tip"><p class="t">Exam tip: format specifiers</p>
<p>printf takes <b>values</b>; scanf takes <b>addresses</b> (put <code>&amp;</code> before every variable except a char array). Write the width and precision rule once in your answer: <code>%w.pf</code> prints at least <code>w</code> characters with <code>p</code> digits after the point, right-aligned; a minus sign (<code>%-wd</code>) left-aligns; a leading zero (<code>%05d</code>) pads with zeros.</p></div>
<h3>Formatted I/O</h3>
<p><code>printf("control string", values...)</code> prints and <b>returns the number of characters printed</b>. <code>scanf("control string", addresses...)</code> reads and <b>returns the number of items successfully read</b>. scanf needs addresses, hence <code>&amp;</code>: <code>scanf("%d", &amp;n);</code>. A string (char array) needs no <code>&amp;</code> because the array name is already an address.</p>
<div class="box"><p class="t">Width and precision: %[flags][width][.precision]type</p>
<ul>
<li><code>%5d</code>: at least 5 columns, right-aligned. <code>%-5d</code>: left-aligned. <code>%05d</code>: pad with zeros.</li>
<li><code>%.2f</code>: 2 digits after the point (rounded). <code>%8.3f</code>: total width 8, 3 decimals.</li>
<li><code>%.2s</code>: print only the first 2 characters of a string.</li>
<li><code>%%</code> prints a percent sign. <code>%x</code>/<code>%X</code> hex, <code>%o</code> octal, <code>%e</code> scientific, <code>%p</code> address, <code>%zu</code> for <code>sizeof</code> results.</li>
</ul></div>
<h3>Unformatted I/O</h3>
<ul>
<li><code>getchar()</code> reads one character; <code>putchar(c)</code> prints one.</li>
<li><code>puts(s)</code> prints a string and adds a newline.</li>
<li><code>fgets(s, size, stdin)</code> reads a whole line including spaces (keeps the <code>'\n'</code>). <code>gets()</code> was removed in C11 because it cannot limit the length; do not use it.</li>
</ul>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Predict the output (constants in different bases and characters as numbers).</p>
<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    printf("%d %d %d\n", 012, 0x1A, 'A');
    printf("%c %c\n", 66, 'a' - 32);
    printf("%o %x %X\n", 255, 255, 255);
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol>
<li><code>012</code> is octal: $1\times 8 + 2 = 10$. <code>0x1A</code> is hex: $1\times16+10 = 26$. <code>'A'</code> printed with <code>%d</code> is its ASCII code 65.</li>
<li><code>%c</code> with 66 prints <code>B</code>. <code>'a' - 32</code> $= 97 - 32 = 65$, printed as <code>A</code>.</li>
<li>$255 = 3\times 64 + 7\times 8 + 7$, so octal 377. $255 = 15\times16 + 15$, so hex ff (lowercase with <code>%x</code>, uppercase with <code>%X</code>).</li>
</ol>
<p class="ans">Output:</p>
<pre><code>10 26 65
B A
377 ff FF</code></pre>
</div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Show exactly what each format prints. The square brackets make the spaces visible.</p>
<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    int n = 42;
    float f = 3.14159f;
    printf("[%5d]\n", n);
    printf("[%-5d]\n", n);
    printf("[%05d]\n", n);
    printf("[%.2f]\n", f);
    printf("[%8.3f]\n", f);
    printf("[%e]\n", 1234.5);
    printf("[%10s]\n", "VIT");
    printf("[%.2s]\n", "VIT");
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol>
<li><code>%5d</code>: "42" is 2 characters, so 3 spaces in front. <code>%-5d</code>: 3 spaces after. <code>%05d</code>: 3 zeros in front.</li>
<li><code>%.2f</code> rounds 3.14159 to 3.14. <code>%8.3f</code>: "3.142" is 5 characters, padded to 8 with 3 spaces.</li>
<li><code>%e</code> uses 6 decimals by default: $1234.5 = 1.234500 \times 10^{3}$.</li>
<li><code>%10s</code>: 7 spaces then VIT. <code>%.2s</code>: only the first two characters.</li>
</ol>
<p class="ans">Output:</p>
<pre><code>[   42]
[42   ]
[00042]
[3.14]
[   3.142]
[1.234500e+03]
[       VIT]
[VI]</code></pre>
</div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">printf returns the count of characters it printed. Predict the output.</p>
<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    int c = printf("Hello\n");
    printf("%d\n", c);
    printf("%d\n", printf("VIT"));
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol>
<li>"Hello\n" is 6 characters (the newline counts), so <code>c = 6</code>.</li>
<li>In the last line the inner <code>printf("VIT")</code> runs first (arguments are evaluated before the call), prints VIT and returns 3. The outer printf then prints 3 and a newline, right after VIT.</li>
</ol>
<p class="ans">Output:</p>
<pre><code>Hello
6
VIT3</code></pre>
</div>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">Write a program that reads a character and prints its ASCII value, the next character, and its uppercase form (assume a lowercase letter is entered). Also read two integers and print their sum and average.</p>
<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    char ch;
    int a, b;
    printf("Enter a lowercase letter and two integers:\n");
    scanf(" %c %d %d", &amp;ch, &amp;a, &amp;b);
    printf("ASCII of %c = %d\n", ch, ch);
    printf("Next character = %c\n", ch + 1);
    printf("Uppercase = %c\n", ch - 32);
    printf("Sum = %d, Average = %.1f\n", a + b, (a + b) / 2.0);
    return 0;
}</code></pre>
<p>Input:</p>
<pre><code>g 7 4</code></pre>
<p class="sol">Solution</p>
<ol>
<li><code>'g'</code> has ASCII $103$ (a=97, so g = 97 + 6). Next is h. $103 - 32 = 71$ is <code>'G'</code>.</li>
<li>Average uses <code>2.0</code> so that the division is done in floating point: $11/2.0 = 5.5$. With <code>/ 2</code> it would be the integer 5.</li>
<li>The space before <code>%c</code> in scanf skips any leftover whitespace or newline; without it <code>%c</code> could read a stray <code>'\n'</code>.</li>
</ol>
<p class="ans">Output:</p>
<pre><code>Enter a lowercase letter and two integers:
ASCII of g = 103
Next character = h
Uppercase = G
Sum = 11, Average = 5.5</code></pre>
</div>


<div class="wex"><p class="lab">Worked example 5 (from your class slides)</p>
<p class="q">Predict the output of the slide program that prints a float with different formats.</p>
<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    float x = 2.54679074;
    printf("%f\n", x);       /* default: 6 digits after the point */
    printf("%.1f\n", x);     /* only 1 digit */
    printf("%zu\n", sizeof(x));
    return 0;
}</code></pre><p class="sol">Solution</p>
<ol><li><code>%f</code> prints 6 digits after the decimal point by default, rounding: 2.546791.</li>
<li><code>%.1f</code> prints 1 digit: 2.5.</li>
<li><code>sizeof(x)</code> is the size of a float, 4 bytes. Its type is <code>size_t</code>, so the correct specifier is <code>%zu</code> (the slide uses <code>%d</code>, which gcc warns about).</li>
</ol>
<p class="ans">Output:</p>
<pre><code>2.546791
2.5
4</code></pre></div>
<div class="wex"><p class="lab">Worked example 6 (from your class slides: octal and hex)</p>
<p class="q">The slide adds two octal constants and prints the sum with <code>%d</code>, <code>%o</code> and <code>%x</code>. Find the real output.</p>
<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    int a, b;
    a = 045;    /* leading 0: octal 45 = 4*8 + 5 = 37 */
    b = 035;    /* octal 35 = 3*8 + 5 = 29 */
    printf("sum in decimal     = %d\n", a + b);
    printf("sum in octal       = %o\n", a + b);
    printf("sum in hexadecimal = %x\n", a + b);
    return 0;
}</code></pre><p class="sol">Solution</p>
<ol><li>A leading zero makes a constant octal: $045_8 = 4 \times 8 + 5 = 37$ and $035_8 = 3 \times 8 + 5 = 29$.</li>
<li>Sum $= 37 + 29 = 66$ (decimal).</li>
<li>$66 = 1 \times 64 + 0 \times 8 + 2$, so octal 102. $66 = 4 \times 16 + 2$, so hex 42.</li>
</ol>
<p class="ans">Output:</p>
<pre><code>sum in decimal     = 66
sum in octal       = 102
sum in hexadecimal = 42</code></pre></div>
<div class="reveal"><button type="button" class="btn">Try it first: field widths</button><div hidden>
<p>What does <code>printf("[%5.2f][%-6d][%e]", 3.14159, 42, 1234.5);</code> print?</p>
<p><b>Answer:</b> <code>[ 3.14][42    ][1.234500e+03]</code>. <code>%5.2f</code> gives 2 decimals in 5 characters (one leading space); <code>%-6d</code> left-aligns 42 in 6 characters; <code>%e</code> uses 6 digits after the point.</p></div></div><div class="wex"><p class="lab">Worked example 7 (click through how scanf reads the keyboard)</p>
<p class="q">The user types <code>25 3.5</code>, presses Enter, then types <code>A</code> and Enter. Predict the output.</p>
<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    int n, r;
    float f;
    char c, d;
    r = scanf("%d%f", &amp;n, &amp;f);
    scanf("%c", &amp;c);
    scanf(" %c", &amp;d);
    printf("r=%d n=%d f=%.1f c=%d d=%c\n", r, n, f, c, d);
    return 0;
}</code></pre>
<div class="steps">
<div class="st">The input buffer holds <code>25&#9251;3.5&#8629;A&#8629;</code> (&#9251; = space, &#8629; = newline). <code>%d</code> skips leading white space, reads <code>25</code> and stops at the space. <code>n = 25</code>.</div>
<div class="st"><code>%f</code> also skips white space, so it jumps the space and reads <code>3.5</code>, stopping at the newline. Two items were stored, so <code>scanf</code> returns <code>r = 2</code>.</div>
<div class="st"><code>scanf("%c", &amp;c)</code>: <code>%c</code> does NOT skip white space. The next character in the buffer is the leftover newline, so <code>c = '\n'</code>, whose ASCII code is 10.</div>
<div class="st"><code>scanf(" %c", &amp;d)</code>: the space in the format skips any white space first, then reads <code>A</code>. <code>d = 'A'</code>.</div>
<div class="st">printf prints <code>c</code> with <code>%d</code>, so we see 10, not a blank line. This is exactly why lab programs that read a char after a number seem to "skip" the input.</div>
</div>
<p class="ans">Output:</p>
<pre><code>r=2 n=25 f=3.5 c=10 d=A</code></pre></div>
<div class="wex"><p class="lab">Worked example 8</p>
<p class="q">Predict the output (values that do not fit the type wrap around; gcc, 64-bit).</p>
<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    char c = 200;
    unsigned char u = 300;
    short s = 32767;
    s++;
    printf("%d %d %d\n", c, u, s);
    printf("%zu %zu %zu\n", sizeof(c), sizeof(s), sizeof(3.0f));
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol>
<li><code>char</code> is signed on gcc x86 (range -128 to 127). 200 does not fit: $200 - 256 = -56$.</li>
<li><code>unsigned char</code> keeps the value modulo 256: $300 - 256 = 44$.</li>
<li><code>short</code> maximum is 32767; adding 1 wraps to the minimum, $-32768$.</li>
<li>Sizes: char 1, short 2, a <code>float</code> constant <code>3.0f</code> 4.</li>
</ol>
<p class="ans">Output:</p>
<pre><code>-56 44 -32768
1 2 4</code></pre></div><div class="box warn"><p class="t">Slide corrections (data types and I/O)</p>
<ul>
<li>The octal/hex slide shows the output as 80, 120, 50. Those values are what you get for decimal 45 + 35 = 80 (octal 120, hex 50). With <code>a=045; b=035;</code> the constants are octal, so gcc prints <b>66, 102, 42</b>.</li>
<li>The slide gives the int range as $-32768$ to $+32767$. That is a 2-byte int (old Turbo C). With gcc on a 64-bit machine int is 4 bytes: $-2147483648$ to $+2147483647$.</li>
<li><code>long double</code> uses <code>%Lf</code> (capital L), not <code>%lf</code>; <code>%lf</code> is for <code>double</code> in scanf.</li>
<li><code>getch()</code>, <code>getche()</code> and <code>putch()</code> come from Turbo C's <code>conio.h</code>, not standard C, and <code>gets()</code> was removed in C11 (use <code>fgets</code>). Know them for theory, avoid them in lab code.</li>
</ul></div>
<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Forgetting <code>&amp;</code> in <code>scanf("%d", n)</code>: the program crashes or stores data in a random place.</li>
<li>Using <code>%f</code> in scanf for a <code>double</code>. Use <code>%lf</code>. (In printf, <code>%f</code> works for both.)</li>
<li>Reading a character after a number: <code>scanf("%c", &amp;c)</code> picks up the leftover newline. Write <code>" %c"</code>.</li>
<li>Thinking <code>'A'</code> and <code>"A"</code> are the same. <code>'A'</code> is one character (value 65); <code>"A"</code> is a string of two bytes: <code>'A'</code> and <code>'\0'</code>.</li>
<li>Assuming <code>int</code> is 2 bytes. It is 4 bytes with gcc; say "on a 64-bit gcc compiler" in answers.</li>
</ul></div>
<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Six kinds of token?</div><div class="bk">Keywords, identifiers, constants, string literals, operators, special symbols.</div></div>
<div class="flip"><div class="fr">Can an identifier start with a digit or contain a space?</div><div class="bk">No. Letters, digits and underscore only, starting with a letter or underscore; not a keyword.</div></div>
<div class="flip"><div class="fr">Size of int, float, double with gcc (64-bit)?</div><div class="bk">4, 4 and 8 bytes.</div></div>
<div class="flip"><div class="fr">Signed range of an n-bit integer?</div><div class="bk">$-2^{n-1}$ to $2^{n-1}-1$ (unsigned: 0 to $2^n-1$).</div></div>
<div class="flip"><div class="fr">scanf specifier for double?</div><div class="bk"><code>%lf</code> (printf can use <code>%f</code>).</div></div>
<div class="flip"><div class="fr">What do printf and scanf return?</div><div class="bk">printf: number of characters printed. scanf: number of items successfully read.</div></div>
<div class="flip"><div class="fr"><code>031</code>, <code>0x19</code> and <code>25</code>?</div><div class="bk">All equal 25 (octal, hexadecimal, decimal).</div></div>
<div class="flip"><div class="fr">Why <code>" %c"</code> in scanf?</div><div class="bk">The space skips the leftover newline before reading the character.</div></div>
</div>`,
  quiz: [
    {"q":"Which of these is a valid identifier?","o":["2ndYear","roll-no","_total1","float"],"a":2,"w":"It starts with an underscore and contains only letters, digits and underscores. The others start with a digit, contain a hyphen, or are a keyword."},
    {"q":"Predict the output.<pre><code>#include &lt;stdio.h&gt;\nint main(void)\n{\n    printf(\"%d %c\", 'A' + 1, 'A' + 2);\n    return 0;\n}</code></pre>","o":["66 C","B C","66 67","A1 A2"],"a":0,"w":"'A' is 65, so 65+1 = 66 printed as a number, and 67 printed with %c is C."},
    {"q":"Predict the output.<pre><code>#include &lt;stdio.h&gt;\nint main(void)\n{\n    printf(\"%d\", 010 + 0x10);\n    return 0;\n}</code></pre>","o":["20","18","24","1010"],"a":2,"w":"Octal 010 is 8 and hex 0x10 is 16, total 24."},
    {"q":"Predict the output.<pre><code>#include &lt;stdio.h&gt;\nint main(void)\n{\n    printf(\"%d\", printf(\"CAT\"));\n    return 0;\n}</code></pre>","o":["3CAT","CAT3","CAT","3"],"a":1,"w":"The inner printf runs first, prints CAT and returns 3; then the outer prints 3."},
    {"q":"Which format specifier must scanf use to read a <code>double</code>?","o":["%f","%d","%lf","%ld"],"a":2,"w":"scanf needs %lf for double because it stores through a pointer of the right size."},
    {"q":"How many keywords does standard C89 define?","o":["28","32","48","64"],"a":1,"w":"There are 32 keywords in C89; C99 and C11 added a few more."},
    {"q":"What is the range of an <code>unsigned short</code> (2 bytes)?","o":["-32768 to 32767","0 to 65535","0 to 32767","-65535 to 65535"],"a":1,"w":"Unsigned n-bit range is 0 to 2^n - 1 = 65535 for n = 16."},
    {"q":"What does <code>printf(\"[%-4d]\", 7);</code> print?","o":["[   7]","[7   ]","[0007]","[7]"],"a":1,"w":"The minus flag left-aligns the number in a field of width 4."},
    {"q":"What does <code>printf(\"%d %o %x\", 045 + 035, 045 + 035, 045 + 035);</code> print?","o":["80 120 50","66 102 42","80 100 50","66 66 66"],"a":1,"w":"045 and 035 are octal (37 and 29). 66 in octal is 102 and in hex is 42. Your slide shows 80 120 50 by mistake."},
    {"q":"Which escape sequence gives the null character?","o":["\\n","\\0","\\a","\\v"],"a":1,"w":"\\0 has ASCII value 0 and ends every C string. \\a is the bell."},
    {"q":"The ASCII value of 'A' is 65. What is the ASCII value of 'a'?","o":["66","91","97","32"],"a":2,"w":"Lower-case letters are 32 more than upper-case: 65 + 32 = 97 (slide table)."},
    {"q":"What does <code>sizeof(double)</code> give with gcc on 64-bit Linux?","o":["4","8","10","16"],"a":1,"w":"double is 8 bytes. 4 is float/int, 16 is long double on x86-64, and 10 is the number of bytes long double actually uses for its value (it is padded to 16)."},
    {"q":"What does <code>printf(\"%5.1f|\", 3.14159);</code> print?","o":["<code>3.1|</code>","<code>  3.1|</code>","<code>3.14159|</code>","<code>    3|</code>"],"a":1,"w":"One decimal gives 3.1 (3 characters); width 5 pads two spaces on the left. Without the width you would get 3.1|; precision 1 does not keep all digits; %f is not %d."},
    {"q":"Which of these is a C keyword?","o":["<code>main</code>","<code>printf</code>","<code>sizeof</code>","<code>include</code>"],"a":2,"w":"sizeof is one of the 32 C89 keywords. main is an ordinary function name, printf a library function, and include a preprocessor word, not a keyword."},
    {"q":"The user types <code>12 abc</code>. What does <code>scanf(\"%d %d\", &amp;a, &amp;b)</code> return?","o":["0","1","2","-1 (EOF)"],"a":1,"w":"12 is read into a; then \"abc\" cannot be read as an integer, so scanf stops. It returns the count of items stored: 1. EOF (-1) only appears when input ends before anything is read."}
  ],
  exam: [
    {"q":"Explain the basic data types of C with their size, range and format specifiers. What are type modifiers? Give the formula for the range of an n-bit integer and use it for <code>short</code> and <code>unsigned char</code>.","m":10,"ans":"<p><b>Basic types</b> (gcc, 64-bit): <code>char</code> 1 byte, <code>int</code> 4 bytes, <code>float</code> 4 bytes (about 7 significant digits), <code>double</code> 8 bytes (about 15 digits), <code>void</code> (no value; used for functions returning nothing and generic pointers).</p>\n<p><b>Modifiers</b> alter size/sign: <code>short</code> (2 bytes), <code>long</code> (8 bytes on 64-bit Linux), <code>long long</code> (8), <code>unsigned</code> (only non-negative values, doubling the positive range), <code>signed</code> (default for int).</p>\n<div class=\"tw\"><table><tr><th>Type</th><th>Size</th><th>Range</th><th>Specifier</th></tr>\n<tr><td>char</td><td>1</td><td>-128 to 127</td><td>%c</td></tr>\n<tr><td>unsigned char</td><td>1</td><td>0 to 255</td><td>%c / %u</td></tr>\n<tr><td>short</td><td>2</td><td>-32768 to 32767</td><td>%hd</td></tr>\n<tr><td>int</td><td>4</td><td>-2147483648 to 2147483647</td><td>%d</td></tr>\n<tr><td>unsigned int</td><td>4</td><td>0 to 4294967295</td><td>%u</td></tr>\n<tr><td>long</td><td>8</td><td>$-2^{63}$ to $2^{63}-1$</td><td>%ld</td></tr>\n<tr><td>float</td><td>4</td><td>$\\pm3.4\\times10^{38}$</td><td>%f</td></tr>\n<tr><td>double</td><td>8</td><td>$\\pm1.7\\times10^{308}$</td><td>%lf</td></tr></table></div>\n<p><b>Range formula:</b> signed $n$ bits: $-2^{n-1}$ to $2^{n-1}-1$; unsigned: $0$ to $2^n - 1$.</p>\n<p><code>short</code>, $n = 16$: $-32768$ to $32767$. <code>unsigned char</code>, $n = 8$: $0$ to $255$.</p>\n<p>Program to confirm the sizes:</p>\n<pre><code>#include &lt;stdio.h&gt;\nint main(void)\n{\n    printf(\"char=%zu short=%zu int=%zu long=%zu\\n\",\n           sizeof(char), sizeof(short), sizeof(int), sizeof(long));\n    printf(\"float=%zu double=%zu long double=%zu\\n\",\n           sizeof(float), sizeof(double), sizeof(long double));\n    return 0;\n}</code></pre>\n<p>Output:</p>\n<pre><code>char=1 short=2 int=4 long=8\nfloat=4 double=8 long double=16</code></pre>"},
    {"q":"Explain formatted input and output functions in C. Describe field width, precision and flags with examples. Why is <code>&amp;</code> used in scanf but not for strings?","m":10,"ans":"<p><b>printf</b>: <code>int printf(const char *format, ...);</code> prints text and values; conversion specifiers in the format are replaced by the arguments in order. Returns the number of characters printed.</p>\n<p><b>scanf</b>: <code>int scanf(const char *format, ...);</code> reads values from the keyboard and stores them at the given <b>addresses</b>. Returns the number of items read.</p>\n<p><b>Specifier syntax</b>: <code>%[flags][width][.precision]type</code>.</p>\n<ul>\n<li>Width: minimum columns. <code>printf(\"%5d\", 42)</code> gives \"&nbsp;&nbsp;&nbsp;42\".</li>\n<li>Flag <code>-</code>: left-justify; flag <code>0</code>: zero padding (<code>%05d</code> gives 00042); flag <code>+</code>: always show sign.</li>\n<li>Precision: digits after the point for floats (<code>%.2f</code> gives 3.14 for 3.14159); maximum characters for strings (<code>%.2s</code> of \"VIT\" gives VI).</li>\n</ul>\n<p><b>Why &amp;</b>: C passes arguments by value. scanf must write into the caller's variable, so it needs the variable's address, which <code>&amp;n</code> supplies. An array name such as <code>name</code> already evaluates to the address of its first element, so <code>scanf(\"%s\", name)</code> needs no <code>&amp;</code>.</p>\n<pre><code>#include &lt;stdio.h&gt;\nint main(void)\n{\n    char name[20];\n    int age;\n    float cgpa;\n    printf(\"Enter name, age and CGPA:\\n\");\n    scanf(\"%19s %d %f\", name, &amp;age, &amp;cgpa);\n    printf(\"%-8s|%4d|%6.2f\\n\", name, age, cgpa);\n    return 0;\n}</code></pre>\n<p>Input:</p>\n<pre><code>Asha 19 8.756</code></pre>\n<p>Output:</p>\n<pre><code>Enter name, age and CGPA:\nAsha    |  19|  8.76</code></pre>"},
    {"q":"Write a program to read the radius of a circle and print its area and circumference to 3 decimal places. Use a symbolic constant for pi.","m":5,"ans":"<pre><code>#include &lt;stdio.h&gt;\n#define PI 3.14159265\nint main(void)\n{\n    double r;\n    printf(\"Enter radius:\\n\");\n    scanf(\"%lf\", &amp;r);\n    printf(\"Area = %.3f\\n\", PI * r * r);\n    printf(\"Circumference = %.3f\\n\", 2 * PI * r);\n    return 0;\n}</code></pre>\n<p>Input:</p>\n<pre><code>5</code></pre>\n<p>Output:</p>\n<pre><code>Enter radius:\nArea = 78.540\nCircumference = 31.416</code></pre>\n<p>Check: $\\pi \\times 25 = 78.5398...$, $2\\pi\\times 5 = 31.4159...$</p>"},
    {"q":"Explain the different types of constants in C (integer: decimal, octal, hexadecimal; floating point; single character; string) with examples. Predict the output of a program that sets a = 045 and b = 035 and prints a + b using %d, %o and %x.","m":10,"ans":"<ol>\n<li><b>Integer constants.</b> Decimal: digits 0-9, optional sign (<code>-45</code>). Octal: leading 0, digits 0-7 (<code>045</code> = 37). Hexadecimal: leading 0x, digits 0-9 and A-F for 10-15 (<code>0x2A</code> = 42).</li>\n<li><b>Floating-point (real) constants:</b> numbers with a fractional part or exponent: <code>549.4545</code>, <code>2.5e-3</code>.</li>\n<li><b>Single character constants:</b> one character in single quotes; stored as its ASCII code: <code>'A'</code> = 65, <code>'a'</code> = 97, <code>'&amp;'</code> = 38, <code>';'</code> = 59.</li>\n<li><b>String constants:</b> characters in double quotes, stored with a terminating <code>'\\0'</code>: <code>\"549, The Mall, Shimla.\"</code>.</li>\n<li><b>Escape sequences</b> are character constants for non-printing characters: <code>\\n</code>, <code>\\t</code>, <code>\\a</code>, <code>\\b</code>, <code>\\r</code>, <code>\\\\</code>, <code>\\'</code>, <code>\\\"</code>, <code>\\0</code>.</li>\n</ol>\n<p><b>Program trace:</b> $045_8 = 37$, $035_8 = 29$, sum $= 66$. Output: <code>66</code>, then octal <code>102</code> ($64 + 2$), then hex <code>42</code> ($4 \\times 16 + 2$).</p>"},
    {"q":"Differentiate formatted and unformatted I/O functions in C. Give the syntax of <code>getchar</code>, <code>putchar</code>, <code>fgets</code> and <code>puts</code> with a short example.","m":5,"ans":"<div class=\"tw\"><table><tr><th class=\"l\">Formatted (printf, scanf)</th><th class=\"l\">Unformatted (getchar, putchar, fgets, puts)</th></tr>\n<tr><td class=\"l\">Use a control string with format specifiers (%d, %f)</td><td class=\"l\">No format string; work with characters or whole strings</td></tr>\n<tr><td class=\"l\">Handle any type, with width and precision</td><td class=\"l\">Only char or strings</td></tr>\n<tr><td class=\"l\"><code>scanf(\"%s\")</code> stops at a space</td><td class=\"l\"><code>fgets</code> reads a whole line including spaces</td></tr></table></div>\n<pre><code>char ch, line[50];\nch = getchar();               /* reads one character */\nputchar(ch);                  /* prints one character */\nfgets(line, sizeof line, stdin); /* reads a line, keeps '\\n' */\nputs(line);                   /* prints the string and a newline */</code></pre>\n<p><b>Marking:</b> 2 marks differences, 3 marks syntax and examples.</p>"},
    {"q":"Predict the output and explain each value.<pre><code>#include &lt;stdio.h&gt;\nint main(void)\n{\n    printf(\"%x %o %c %d\\n\", 255, 8, 66, 'z' - 'a');\n    printf(\"%6.3f|%-5d|%05d\\n\", 2.71828, 12, 42);\n    return 0;\n}</code></pre>","m":5,"ans":"<pre><code>ff 10 B 25\n 2.718|12   |00042</code></pre>\n<ul><li>255 in hexadecimal is ff; 8 in octal is 10; 66 printed as a character is 'B'; 'z' - 'a' = 122 - 97 = 25.</li>\n<li><code>%6.3f</code>: 2.718 is 5 characters, padded to 6 with one leading space. <code>%-5d</code>: 12 left-aligned then 3 spaces. <code>%05d</code>: 42 padded with zeros to 5 digits.</li></ul>"},
    {"q":"Write a C program to read a student's first name, roll number (int), CGPA (float) and grade (char), and print them as one row of a table with column widths 10, 6, 6 and 3 (CGPA with 2 decimals). Explain why the format for the grade needs a space before <code>%c</code>.","m":10,"ans":"<pre><code>#include &lt;stdio.h&gt;\nint main(void)\n{\n    char name[20], grade;\n    int roll;\n    float cgpa;\n    printf(\"Enter name, roll, CGPA, grade: \");\n    scanf(\"%19s %d %f %c\", name, &amp;roll, &amp;cgpa, &amp;grade);\n    printf(\"\\n%-10s%6s%6s%3s\\n\", \"Name\", \"Roll\", \"CGPA\", \"Gr\");\n    printf(\"%-10s%6d%6.2f%3c\\n\", name, roll, cgpa, grade);\n    return 0;\n}</code></pre>\n<p>Input <code>Ravi 101 8.75 A</code> gives (compiled and run):</p>\n<pre><code>Enter name, roll, CGPA, grade: \nName        Roll  CGPA Gr\nRavi         101  8.75  A</code></pre>\n<p><code>name</code> has no <code>&amp;</code> because an array name is already an address. The space before <code>%c</code> skips the white space left after the CGPA; without it <code>grade</code> would receive the space character. <code>%19s</code> stops a long name from overflowing the 20-byte array. <b>Marking:</b> 3 declarations and input, 4 formatted output, 3 explanation.</p>"}
  ]
});

COURSE.lessons.push({
  id: "m1-3",
  mod: 1,
  title: "Operators, precedence and associativity",
  min: 40,
  hy: true,
  html: String.raw`
<p class="lead">Most "predict the output" questions are really questions about operators: integer division, the sign of <code>%</code>, pre versus post increment, short-circuit evaluation and the order in which mixed operators bind. Master the precedence table and use the tracer below to check yourself.</p>

<h2>1. Operator families</h2><div class="box def"><p class="t">Definitions</p>
<ul>
<li><b>Operator</b>: a symbol that performs an operation; <b>operand</b>: the value it works on. In <code>a + 5</code>, <code>+</code> is the operator and <code>a</code>, <code>5</code> are operands.</li>
<li><b>Unary</b> (one operand: <code>-a</code>, <code>!x</code>, <code>i++</code>), <b>binary</b> (two: <code>a * b</code>), <b>ternary</b> (three: <code>c ? x : y</code>, the only one).</li>
<li><b>Precedence</b>: which of two <i>different</i> operators binds first. <b>Associativity</b>: the order for operators of the <i>same</i> level.</li>
<li><b>Short-circuit evaluation</b>: <code>&amp;&amp;</code> skips its right operand if the left is 0; <code>||</code> skips it if the left is non-zero.</li>
</ul></div>
<div class="tw"><table>
<tr><th>Family</th><th class="l">Operators</th><th class="l">Notes</th></tr>
<tr><td>Arithmetic</td><td class="l"><code>+ - * / %</code></td><td class="l">int / int truncates toward zero; <code>%</code> only for integers</td></tr>
<tr><td>Relational</td><td class="l"><code>&lt; &lt;= &gt; &gt;= == !=</code></td><td class="l">result is 1 (true) or 0 (false)</td></tr>
<tr><td>Logical</td><td class="l"><code>&amp;&amp; || !</code></td><td class="l">any non-zero value is true; short-circuit</td></tr>
<tr><td>Bitwise</td><td class="l"><code>&amp; | ^ ~ &lt;&lt; &gt;&gt;</code></td><td class="l">work on individual bits of integers</td></tr>
<tr><td>Assignment</td><td class="l"><code>= += -= *= /= %=</code> etc.</td><td class="l"><code>a += b</code> means <code>a = a + b</code></td></tr>
<tr><td>Increment/decrement</td><td class="l"><code>++ --</code></td><td class="l">prefix: change then use; postfix: use then change</td></tr>
<tr><td>Conditional</td><td class="l"><code>? :</code></td><td class="l">the only ternary operator</td></tr>
<tr><td>Special</td><td class="l"><code>, sizeof &amp; * . -&gt;</code></td><td class="l">comma, size in bytes, address, pointer ops</td></tr>
</table></div>

<div class="box"><p class="t">Integer division and remainder</p>
<p>$a / b$ with integers drops the fraction (truncates toward 0): $7/2 = 3$, $-7/2 = -3$.</p>
<p>The remainder satisfies $a = (a/b)\times b + a\%b$, so <b>the sign of % follows the dividend (left operand)</b>: $-7 \% 2 = -1$, $7 \% -2 = 1$.</p></div>

<div class="box"><p class="t">Increment and decrement</p>
<p><code>y = x++;</code> means <code>y = x; x = x + 1;</code> (post). <code>y = ++x;</code> means <code>x = x + 1; y = x;</code> (pre).</p></div>

<div class="box"><p class="t">Short-circuit evaluation</p>
<p><code>A &amp;&amp; B</code>: if A is 0 (false), B is <b>never evaluated</b>. <code>A || B</code>: if A is non-zero (true), B is never evaluated. So side effects in B (like <code>j++</code>) may not happen.</p></div>

<h3>Bitwise quick reference (12 = 1100, 10 = 1010)</h3>
<div class="tw"><table>
<tr><th>Expression</th><th>Bits</th><th>Value</th></tr>
<tr><td><code>12 &amp; 10</code></td><td>1000</td><td>8</td></tr>
<tr><td><code>12 | 10</code></td><td>1110</td><td>14</td></tr>
<tr><td><code>12 ^ 10</code></td><td>0110</td><td>6</td></tr>
<tr><td><code>~12</code></td><td>all bits flipped</td><td>$-13$ (since $\sim x = -x-1$)</td></tr>
<tr><td><code>5 &lt;&lt; 2</code></td><td>10100</td><td>20 ($5\times2^2$)</td></tr>
<tr><td><code>20 &gt;&gt; 2</code></td><td>101</td><td>5 ($20/2^2$)</td></tr>
</table></div>

<h2>2. Precedence and associativity table</h2>
<p><b>Precedence</b> decides which operator binds first when different operators meet. <b>Associativity</b> decides the order when operators of the <i>same</i> level meet: most go left to right; unary, conditional and assignment go right to left.</p>
<div class="tw"><table>
<tr><th>Level</th><th class="l">Operators</th><th>Associativity</th></tr>
<tr><td>1 (highest)</td><td class="l"><code>() [] -&gt; .</code> postfix <code>++ --</code></td><td>Left to right</td></tr>
<tr><td>2</td><td class="l">unary <code>+ - ! ~</code> prefix <code>++ --</code> <code>*</code> (deref) <code>&amp;</code> (address) <code>(type)</code> <code>sizeof</code></td><td>Right to left</td></tr>
<tr><td>3</td><td class="l"><code>* / %</code></td><td>Left to right</td></tr>
<tr><td>4</td><td class="l"><code>+ -</code></td><td>Left to right</td></tr>
<tr><td>5</td><td class="l"><code>&lt;&lt; &gt;&gt;</code></td><td>Left to right</td></tr>
<tr><td>6</td><td class="l"><code>&lt; &lt;= &gt; &gt;=</code></td><td>Left to right</td></tr>
<tr><td>7</td><td class="l"><code>== !=</code></td><td>Left to right</td></tr>
<tr><td>8</td><td class="l"><code>&amp;</code></td><td>Left to right</td></tr>
<tr><td>9</td><td class="l"><code>^</code></td><td>Left to right</td></tr>
<tr><td>10</td><td class="l"><code>|</code></td><td>Left to right</td></tr>
<tr><td>11</td><td class="l"><code>&amp;&amp;</code></td><td>Left to right</td></tr>
<tr><td>12</td><td class="l"><code>||</code></td><td>Left to right</td></tr>
<tr><td>13</td><td class="l"><code>?:</code></td><td>Right to left</td></tr>
<tr><td>14</td><td class="l"><code>= += -= *= /= %= &amp;= ^= |= &lt;&lt;= &gt;&gt;=</code></td><td>Right to left</td></tr>
<tr><td>15 (lowest)</td><td class="l"><code>,</code></td><td>Left to right</td></tr>
</table></div>
<svg viewBox="0 0 560 250" class="fig" role="img" aria-label="Precedence staircase from highest (postfix) to lowest (comma); unary, conditional and assignment levels are marked right to left">
  <text x="10" y="16" font-size="12" class="t-acc">Higher on the stairs = binds first.  Red = right-to-left associativity</text>
  <g font-size="11">
  <rect x="10" y="26" width="200" height="16" rx="3" class="s-blue f-blue"/><text x="16" y="38" class="t-blue">1 Postfix  () [] -&gt; . a++</text>
  <rect x="30" y="44" width="200" height="16" rx="3" class="s-red f-red"/><text x="36" y="56" class="t-red">2 Unary  ! ~ ++a -a * &amp; sizeof  (R to L)</text>
  <rect x="50" y="62" width="200" height="16" rx="3" class="s-purple f-purple"/><text x="56" y="74" class="t-purple">3 Multiplicative  * / %</text>
  <rect x="70" y="80" width="200" height="16" rx="3" class="s-purple f-purple"/><text x="76" y="92" class="t-purple">4 Additive  + -</text>
  <rect x="90" y="98" width="200" height="16" rx="3" class="s-teal f-teal"/><text x="96" y="110" class="t-teal">5 Shift  &lt;&lt; &gt;&gt;</text>
  <rect x="110" y="116" width="200" height="16" rx="3" class="s-green f-green"/><text x="116" y="128" class="t-green">6 Relational  &lt; &lt;= &gt; &gt;=</text>
  <rect x="130" y="134" width="200" height="16" rx="3" class="s-green f-green"/><text x="136" y="146" class="t-green">7 Equality  == !=</text>
  <rect x="150" y="152" width="200" height="16" rx="3" class="s-teal f-teal"/><text x="156" y="164" class="t-teal">8-10 Bitwise  &amp;  then ^  then |</text>
  <rect x="170" y="170" width="200" height="16" rx="3" class="s-amber f-amber"/><text x="176" y="182" class="t-amber">11-12 Logical  &amp;&amp;  then ||</text>
  <rect x="190" y="188" width="200" height="16" rx="3" class="s-red f-red"/><text x="196" y="200" class="t-red">13 Conditional  ?:  (R to L)</text>
  <rect x="210" y="206" width="200" height="16" rx="3" class="s-red f-red"/><text x="216" y="218" class="t-red">14 Assignment  = += -= ...  (R to L)</text>
  <rect x="230" y="224" width="200" height="16" rx="3" class="s-gray f-gray"/><text x="236" y="236" class="t-mute">15 Comma  ,  (lowest)</text>
  </g>
  <path d="M470 40 V230" class="s-acc" stroke-width="2" fill="none"/><path d="M464 222 L470 234 L476 222 Z" class="d-acc"/>
  <text x="480" y="60" font-size="11" class="t-acc">binds</text><text x="480" y="74" font-size="11" class="t-acc">later</text><text x="480" y="88" font-size="11" class="t-acc">and</text><text x="480" y="102" font-size="11" class="t-acc">later</text>
</svg><div class="box formula"><p class="t">Memory aid</p>
<p><b>P U M A S R E B L C A C</b>: Postfix, Unary, Multiplicative, Additive, Shift, Relational, Equality, Bitwise (&amp; then ^ then |), Logical (&amp;&amp; then ||), Conditional, Assignment, Comma.</p></div>

<div class="tool"><p class="tt">Precedence tracer <span>integer expression with + - * / % &lt;&lt; &gt;&gt; relational == != &amp; ^ | &amp;&amp; || ! ~ ?: and brackets</span></p>
<div class="row"><label>Variables <input data-x="vars" value="a=5, b=10, c=15" size="22"></label></div>
<div class="row"><label>Expression <input data-x="expr" value="a + b * c % 4 &gt; 20 &amp;&amp; !(a == 5) || c / 4" size="34"></label> <button class="btn" data-x="go">Trace</button></div>
<div class="out" data-x="out"></div>
</div>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Evaluate <code>x = 10 + 20 * 3 / 4 % 5 - 2</code>.</p>
<p class="sol">Solution</p>
<ol>
<li><code>*</code>, <code>/</code>, <code>%</code> share level 3 and go left to right: $20 \times 3 = 60$.</li>
<li>$60 / 4 = 15$.</li>
<li>$15 \% 5 = 0$.</li>
<li>Now level 4, left to right: $10 + 0 = 10$, then $10 - 2 = 8$.</li>
<li>Assignment last: <code>x = 8</code>.</li>
</ol>
<p class="ans">Answer: x = 8</p>
</div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Predict the output (short-circuit).</p>
<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    int i = 0, j = 0, r;
    r = (i++ &amp;&amp; j++);
    printf("%d %d %d\n", r, i, j);
    r = (i++ || j++);
    printf("%d %d %d\n", r, i, j);
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol>
<li>First line: <code>i++</code> gives the old value 0 and then i becomes 1. Left side of <code>&amp;&amp;</code> is false, so <code>j++</code> is skipped. r = 0, i = 1, j = 0.</li>
<li>Second line: <code>i++</code> gives 1 (true) and i becomes 2. Left side of <code>||</code> is true, so <code>j++</code> is skipped again. r = 1, i = 2, j = 0.</li>
</ol>
<p class="ans">Output:</p>
<pre><code>0 1 0
1 2 0</code></pre>
</div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Predict the output (increment, division, remainder, bitwise).</p>
<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    int a = 5, b, c;
    int x = 7, y = -7;
    b = a++ * 2;
    c = ++a * 2;
    printf("a=%d b=%d c=%d\n", a, b, c);
    printf("%d %d %d %d\n", x / 2, y / 2, x % -2, y % 2);
    printf("%d %d %d %d\n", 12 &amp; 10, 12 | 10, 12 ^ 10, ~12);
    printf("%d %d\n", 5 &lt;&lt; 2, 20 &gt;&gt; 2);
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol>
<li><code>b = a++ * 2</code>: uses a = 5, so b = 10; then a = 6.</li>
<li><code>c = ++a * 2</code>: a becomes 7 first, so c = 14.</li>
<li>$7/2 = 3$, $-7/2 = -3$ (truncation toward zero). $7 \% -2 = 1$ and $-7 \% 2 = -1$ (sign of the left operand).</li>
<li>Bitwise values from the table above: 8 14 6 -13. Shifts: $5 \times 4 = 20$, $20 / 4 = 5$.</li>
</ol>
<p class="ans">Output:</p>
<pre><code>a=7 b=10 c=14
3 -3 1 -1
8 14 6 -13
20 5</code></pre>
</div>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">Predict the output (relational chains, conditional, assignment and comma).</p>
<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    int a = 2, b = 3, c, x, y, z, k;
    c = a &gt; b ? a : b &gt; 1 ? 100 : 200;
    x = y = z = 5;
    k = (x++, y + 10, z * 2);
    printf("%d %d\n", 3 &gt; 2 &gt; 1, 1 &lt; 2 &lt; 3);
    printf("c=%d x=%d k=%d\n", c, x, k);
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol>
<li><code>?:</code> is right associative: <code>a &gt; b ? a : (b &gt; 1 ? 100 : 200)</code>. $2 > 3$ is false, so the inner part is used: $3 > 1$ is true, c = 100.</li>
<li><code>x = y = z = 5</code> is evaluated right to left: z = 5, then y = 5, then x = 5.</li>
<li>Comma operator evaluates left to right and gives the <b>last</b> value: x++ makes x = 6, <code>y + 10</code> is computed and thrown away, k = $z \times 2 = 10$.</li>
<li><code>3 &gt; 2 &gt; 1</code> is <code>(3 &gt; 2) &gt; 1</code> = <code>1 &gt; 1</code> = 0. <code>1 &lt; 2 &lt; 3</code> is <code>(1 &lt; 2) &lt; 3</code> = <code>1 &lt; 3</code> = 1.</li>
</ol>
<p class="ans">Output:</p>
<pre><code>0 1
c=100 x=6 k=10</code></pre>
</div>

<div class="box exam"><p class="t">Asked in FAT D1 April 2026, Q1(a), 5 marks</p>
<p>"Explain operator precedence and associativity and evaluate <code>int result = 10 + 5 * 2 - 8 / 4 + 6 % 4;</code>" Worked example 5 below is the full answer; the tree diagram shows the order.</p></div><svg viewBox="0 0 560 230" class="fig" role="img" aria-label="Expression tree for 10 + 5 * 2 - 8 / 4 + 6 % 4 with evaluation order numbered; result 20">
  <text x="10" y="16" font-size="12" class="t-acc">10 + 5 * 2 - 8 / 4 + 6 % 4   (circled numbers = order of evaluation)</text>
  <g class="s-gray" stroke-width="1.5" fill="none">
   <path d="M420 48 L300 88 M420 48 L500 88 M300 88 L190 128 M300 88 L360 128 M190 128 L90 168 M190 128 L250 168 M90 168 L60 208 M90 168 L120 208 M360 128 L330 168 M360 128 L400 168 M250 168 L230 208 M250 168 L270 208 M500 88 L470 128 M500 88 L530 128"/>
  </g>
  <circle cx="420" cy="48" r="16" class="s-green f-green" stroke-width="2"/><text x="420" y="53" text-anchor="middle" font-size="13" class="t-green">+</text><text x="446" y="44" font-size="11" class="t-green">(6) = 20</text>
  <circle cx="300" cy="88" r="16" class="s-teal f-teal" stroke-width="2"/><text x="300" y="93" text-anchor="middle" font-size="13" class="t-teal">-</text><text x="236" y="80" font-size="11" class="t-teal">(5) = 18</text>
  <circle cx="190" cy="128" r="16" class="s-teal f-teal" stroke-width="2"/><text x="190" y="133" text-anchor="middle" font-size="13" class="t-teal">+</text><text x="124" y="122" font-size="11" class="t-teal">(4) = 20</text>
  <circle cx="90" cy="168" r="14" class="s-amber f-amber" stroke-width="2"/><text x="90" y="173" text-anchor="middle" font-size="13" class="t-amber">10</text>
  <circle cx="250" cy="168" r="16" class="s-purple f-purple" stroke-width="2"/><text x="250" y="173" text-anchor="middle" font-size="13" class="t-purple">*</text><text x="272" y="164" font-size="11" class="t-purple">(1) = 10</text>
  <circle cx="360" cy="128" r="16" class="s-purple f-purple" stroke-width="2"/><text x="360" y="133" text-anchor="middle" font-size="13" class="t-purple">/</text><text x="382" y="124" font-size="11" class="t-purple">(2) = 2</text>
  <circle cx="500" cy="88" r="16" class="s-purple f-purple" stroke-width="2"/><text x="500" y="93" text-anchor="middle" font-size="13" class="t-purple">%</text><text x="520" y="78" font-size="11" class="t-purple">(3) = 2</text>
  <g font-size="12" class="t-blue">
  <text x="230" y="222" text-anchor="middle">5</text><text x="270" y="222" text-anchor="middle">2</text>
  <text x="330" y="182" text-anchor="middle">8</text><text x="400" y="182" text-anchor="middle">4</text>
  <text x="470" y="142" text-anchor="middle">6</text><text x="530" y="142" text-anchor="middle">4</text>
  </g>
  <text x="10" y="200" font-size="11" class="t-mute">purple = level 3 (* / %) done first,</text>
  <text x="10" y="214" font-size="11" class="t-mute">teal/green = level 4 (+ -) left to right</text>
</svg><div class="wex"><p class="lab">Worked example 5 (FAT D1 April 2026, Q1a: click through)</p>
<p class="q">Evaluate <code>int result = 10 + 5 * 2 - 8 / 4 + 6 % 4;</code> stating the rule used at each step.</p>
<div class="steps">
<div class="st">Highest level present: <code>*</code>, <code>/</code>, <code>%</code> (level 3), associativity left to right. The leftmost one is <code>5 * 2 = 10</code>. Expression: <code>10 + 10 - 8 / 4 + 6 % 4</code>.</div>
<div class="st">Next level-3 operator from the left: <code>8 / 4 = 2</code> (integer division). Expression: <code>10 + 10 - 2 + 6 % 4</code>.</div>
<div class="st">Last level-3 operator: <code>6 % 4 = 2</code> (remainder). Expression: <code>10 + 10 - 2 + 2</code>.</div>
<div class="st">Only <code>+</code> and <code>-</code> remain (level 4), left to right: $10 + 10 = 20$, then $20 - 2 = 18$, then $18 + 2 = 20$.</div>
<div class="st">Finally <code>=</code> (level 14, right to left) stores 20 in <code>result</code>.</div>
</div>
<p class="ans">Answer: result = 20 (checked with gcc).</p></div><div class="box tip"><p class="t">Exam tip: how to show evaluation for full marks</p>
<p>Rewrite the expression after every single operation (as in the steps above), and write the rule next to it: "level 3, left to right". Examiners give marks for the steps, not just the final number. Put brackets around what binds first if you are short of time: <code>10 + (5*2) - (8/4) + (6%4)</code>.</p></div><div class="reveal"><button type="button" class="btn">Try it first: short-circuit</button><div hidden>
<p><code>int i = 0, j = 5; if (i &amp;&amp; j++) j = 100; printf("%d", j);</code> What is printed?</p>
<p><b>Answer: 5.</b> <code>i</code> is 0, so <code>&amp;&amp;</code> already knows the result is false and never evaluates <code>j++</code>; the if body is skipped too.</p></div></div><div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li><b>Undefined behaviour:</b> modifying a variable twice without a sequence point, e.g. <code>i = i++ + ++i;</code> or <code>printf("%d %d", i, i++);</code>. The C standard gives no answer; different compilers print different values. In an exam, write "undefined behaviour" and explain why.</li>
<li>Writing <code>if (a = 5)</code> instead of <code>if (a == 5)</code>. The first assigns 5 and is always true.</li>
<li>Reading <code>3 &gt; 2 &gt; 1</code> as a maths chain. C compares two at a time, giving 0.</li>
<li>Using <code>%</code> with float operands: <code>5.5 % 2</code> is a compile error (use <code>fmod</code> from math.h).</li>
<li>Confusing <code>&amp;</code> (bitwise) with <code>&amp;&amp;</code> (logical): <code>2 &amp; 1</code> is 0 but <code>2 &amp;&amp; 1</code> is 1.</li>
</ul></div>
<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Which levels are right to left?</div><div class="bk">Unary, conditional <code>?:</code> and assignment. Everything else is left to right.</div></div>
<div class="flip"><div class="fr"><code>7 / 2</code> and <code>-7 / 2</code>?</div><div class="bk">3 and -3 (int division truncates toward zero).</div></div>
<div class="flip"><div class="fr">Sign of <code>a % b</code>?</div><div class="bk">Same as the sign of <code>a</code> (the dividend): <code>-17 % 5 = -2</code>, <code>17 % -5 = 2</code>.</div></div>
<div class="flip"><div class="fr"><code>12 &amp; 10</code>, <code>12 | 10</code>, <code>12 ^ 10</code>?</div><div class="bk">8, 14, 6 (1100 with 1010).</div></div>
<div class="flip"><div class="fr"><code>~x</code> equals?</div><div class="bk">$-(x+1)$, e.g. <code>~5 = -6</code>.</div></div>
<div class="flip"><div class="fr"><code>x &lt;&lt; n</code> and <code>x &gt;&gt; n</code>?</div><div class="bk">$x \times 2^n$ and $x / 2^n$ (for non-negative x).</div></div>
<div class="flip"><div class="fr">Value of <code>(2, 4, 6)</code>?</div><div class="bk">6: the comma operator gives its last operand.</div></div>
<div class="flip"><div class="fr"><code>i = i++ + ++i;</code>?</div><div class="bk">Undefined behaviour: <code>i</code> modified twice with no sequence point.</div></div>
</div>`,
  quiz: [
    {"q":"What is the value of <code>7 / 2 * 2</code> in C?","o":["7","6","7.0","8"],"a":1,"w":"Left to right: 7/2 = 3 (integer division), then 3*2 = 6."},
    {"q":"What is <code>-17 % 5</code>?","o":["3","-2","2","-3"],"a":1,"w":"The sign follows the dividend: -17 = (-3)*5 + (-2)."},
    {"q":"Predict the output.<pre><code>#include &lt;stdio.h&gt;\nint main(void)\n{\n    printf(\"%d\", 3 &gt; 2 &gt; 1);\n    return 0;\n}</code></pre>","o":["1","0","Compile error","Garbage"],"a":1,"w":"(3 > 2) is 1, and 1 > 1 is 0."},
    {"q":"Predict the output.<pre><code>#include &lt;stdio.h&gt;\nint main(void)\n{\n    int a = 0, b = 5;\n    if (a &amp;&amp; b++)\n        printf(\"yes \");\n    printf(\"%d\", b);\n    return 0;\n}</code></pre>","o":["yes 6","6","5","yes 5"],"a":2,"w":"a is 0, so &amp;&amp; short-circuits; b++ never runs and the if body is skipped."},
    {"q":"Predict the output.<pre><code>#include &lt;stdio.h&gt;\nint main(void)\n{\n    int x = 10, y;\n    y = x++ + 5;\n    printf(\"%d %d\", x, y);\n    return 0;\n}</code></pre>","o":["11 16","11 15","10 15","10 16"],"a":1,"w":"Post-increment uses 10 in the sum (y = 15), then x becomes 11."},
    {"q":"Which operator group has RIGHT-to-left associativity?","o":["* / %","+ -","= += -=","&amp;&amp;"],"a":2,"w":"Assignment operators (and unary and ?:) associate right to left, so a = b = c works."},
    {"q":"What is the value of <code>12 ^ 10</code>?","o":["22","2","6","14"],"a":2,"w":"1100 XOR 1010 = 0110 = 6."},
    {"q":"What is the value of <code>k</code> after <code>k = (2, 4, 6);</code>?","o":["2","4","6","12"],"a":2,"w":"The comma operator evaluates left to right and yields the last operand."},
    {"q":"What is the value of <code>8 - 2 * 3 + 7 % 3</code>?","o":["3","19","-5","4"],"a":0,"w":"* and % first: 2*3 = 6, 7%3 = 1. Then left to right: 8 - 6 + 1 = 3. 19 ignores precedence ((8-2)*3+1), -5 groups 6+1 before subtracting, and 4 forgets the remainder."},
    {"q":"What is <code>5 &lt;&lt; 2</code>?","o":["10","7","20","1"],"a":2,"w":"Left shift by 2 multiplies by $2^2 = 4$: 101 becomes 10100 = 20. 10 is a shift by 1, 7 is 5+2, and 1 is 5 &gt;&gt; 2."},
    {"q":"What is <code>~5</code> for an <code>int</code>?","o":["-5","-6","4","10"],"a":1,"w":"~ flips every bit; in two's complement ~x = -(x+1) = -6. -5 is unary minus, not bitwise NOT; 4 and 10 are unrelated to bit inversion."},
    {"q":"Predict the output.<pre><code>#include &lt;stdio.h&gt;\nint main(void)\n{\n    int a = 5, b;\n    b = a++ + 10;\n    printf(\"%d %d\", a, b);\n    return 0;\n}</code></pre>","o":["5 15","6 16","6 15","5 16"],"a":2,"w":"Post-increment uses the old value 5 in the sum (b = 15) and then makes a = 6. 6 16 would be pre-increment; a cannot stay 5 after a++."},
    {"q":"Which is the only ternary operator in C?","o":["<code>?:</code>","<code>,</code>","<code>sizeof</code>","<code>-&gt;</code>"],"a":0,"w":"The conditional operator takes three operands (condition, value if true, value if false). The comma operator is binary, sizeof is unary, and -&gt; is a binary member-access operator."},
    {"q":"Predict the output.<pre><code>#include &lt;stdio.h&gt;\nint main(void)\n{\n    int x = 0, y = 0;\n    if (x++ || y++)\n        printf(\"T \");\n    printf(\"%d %d\", x, y);\n    return 0;\n}</code></pre>","o":["T 1 0","1 1","T 1 1","1 0"],"a":1,"w":"x++ gives the old value 0 (false), so || must evaluate y++, which also gives 0: the condition is false, no T. Both were incremented: 1 1. \"1 0\" would be right only if the left side were true and short-circuited."},
    {"q":"What is <code>-7 / 2</code> in C?","o":["-4","-3","-3.5","3"],"a":1,"w":"Integer division truncates toward zero, so -3.5 becomes -3 (not -4, which would be rounding down/floor). The result is an int, so -3.5 cannot be stored."}
  ],
  exam: [
    {"q":"Explain operator precedence and associativity in C with a table. Evaluate, showing every step: (i) <code>x = 2 + 3 * 4 - 8 / 2 % 3</code> (ii) <code>y = 10 &gt; 5 &amp;&amp; 4 != 4 || !0</code> (iii) <code>a += b *= 2</code> with a = 3, b = 4 (iv) <code>z = 17 % -5 * 2 + -17 / 5</code>.","m":10,"ans":"<p><b>Precedence</b> fixes which operator is applied first when different operators appear; <b>associativity</b> fixes the order among operators of equal precedence. (Write the 15-level table from the lesson: postfix; unary (R to L); * / %; + -; shifts; relational; equality; &amp;; ^; |; &amp;&amp;; ||; ?: (R to L); assignment (R to L); comma.)</p>\n<p><b>(i)</b> $3\\times4 = 12$; $8/2 = 4$; $4\\%3 = 1$; $2 + 12 = 14$; $14 - 1 = 13$. x = 13.</p>\n<p><b>(ii)</b> Relational/equality first: $10 > 5 = 1$, $4 \\ne 4 = 0$, $!0 = 1$. Then <code>1 &amp;&amp; 0</code> = 0, then <code>0 || 1</code> = 1. y = 1.</p>\n<p><b>(iii)</b> Right to left: <code>b *= 2</code> makes b = 8 and yields 8; then <code>a += 8</code> makes a = 11.</p>\n<p><b>(iv)</b> Unary minus binds tightest. $17 \\% -5 = 2$ (sign of dividend); $2 \\times 2 = 4$; $-17/5 = -3$ (truncate toward 0); $4 + (-3) = 1$. z = 1.</p>\n<pre><code>#include &lt;stdio.h&gt;\nint main(void)\n{\n    int x, y, z, a = 3, b = 4;\n    x = 2 + 3 * 4 - 8 / 2 % 3;\n    y = 10 &gt; 5 &amp;&amp; 4 != 4 || !0;\n    a += b *= 2;\n    z = 17 % -5 * 2 + -17 / 5;\n    printf(\"x=%d y=%d a=%d b=%d z=%d\\n\", x, y, a, b, z);\n    return 0;\n}</code></pre>\n<p>Output:</p>\n<pre><code>x=13 y=1 a=11 b=8 z=1</code></pre>"},
    {"q":"Predict the output of the following program. Justify each value.<pre><code>#include &lt;stdio.h&gt;\nint main(void)\n{\n    int m = 3, n = 4, p;\n    p = m++ * --n;\n    p = p + n % m;\n    printf(\"%d %d %d\\n\", m, n, p);\n    p = (m &gt; n) ? m-- : ++n;\n    printf(\"%d %d %d\\n\", m, n, p);\n    p = m &amp; n | m ^ n;\n    printf(\"%d\\n\", p);\n    return 0;\n}</code></pre>","m":6,"ans":"<ol>\n<li><code>p = m++ * --n</code>: m++ yields 3 and m becomes 4; --n makes n = 3 and yields 3. p = 9.</li>\n<li><code>p = p + n % m</code> = $9 + (3 \\% 4) = 9 + 3 = 12$. First line printed: 4 3 12.</li>\n<li><code>(m &gt; n) ? m-- : ++n</code>: $4 > 3$ is true, so p = m-- = 4 and then m = 3. Only the chosen branch runs, so n stays 3. Printed: 3 3 4.</li>\n<li><code>&amp;</code> binds tighter than <code>^</code>, which binds tighter than <code>|</code>: <code>(m &amp; n) | (m ^ n)</code> = $(3 \\,\\&amp;\\, 3) \\,|\\, (3 \\oplus 3) = 3 \\,|\\, 0 = 3$.</li>\n</ol>\n<pre><code>#include &lt;stdio.h&gt;\nint main(void)\n{\n    int m = 3, n = 4, p;\n    p = m++ * --n;\n    p = p + n % m;\n    printf(\"%d %d %d\\n\", m, n, p);\n    p = (m &gt; n) ? m-- : ++n;\n    printf(\"%d %d %d\\n\", m, n, p);\n    p = m &amp; n | m ^ n;\n    printf(\"%d\\n\", p);\n    return 0;\n}</code></pre>\n<p>Output:</p>\n<pre><code>4 3 12\n3 3 4\n3</code></pre>\n<p>Examiner's point: had the first two statements been written as one expression <code>m++ * --n + n % m</code>, m and n would be modified and read without a sequence point in between, which is undefined behaviour. Say so whenever you see it.</p>"},
    {"q":"Write programs to (a) swap two integers without a third variable using arithmetic and using XOR, and (b) check whether a number is even or odd using a bitwise operator.","m":10,"ans":"<pre><code>#include &lt;stdio.h&gt;\nint main(void)\n{\n    int a = 15, b = 27, n = 37;\n    a = a + b;      /* a = 42 */\n    b = a - b;      /* b = 15 */\n    a = a - b;      /* a = 27 */\n    printf(\"After arithmetic swap: a=%d b=%d\\n\", a, b);\n    a = a ^ b;\n    b = a ^ b;\n    a = a ^ b;\n    printf(\"After XOR swap: a=%d b=%d\\n\", a, b);\n    if (n &amp; 1)\n        printf(\"%d is odd\\n\", n);\n    else\n        printf(\"%d is even\\n\", n);\n    return 0;\n}</code></pre>\n<p>Output:</p>\n<pre><code>After arithmetic swap: a=27 b=15\nAfter XOR swap: a=15 b=27\n37 is odd</code></pre>\n<p><b>Why XOR works:</b> $x \\oplus x = 0$ and $x \\oplus 0 = x$. After step 1, a holds $a\\oplus b$; step 2 gives $b = (a\\oplus b)\\oplus b = a$; step 3 gives $a = (a\\oplus b)\\oplus a = b$.</p>\n<p><b>Why <code>n &amp; 1</code>:</b> the last binary digit of an odd number is 1, of an even number 0. <code>n &amp; 1</code> keeps only that bit.</p>"},
    {"q":"FAT D1 April 2026, Q1(a): Explain operator precedence and associativity and evaluate the following expression considering operator precedence and associativity: <code>int result = 10 + 5 * 2 - 8 / 4 + 6 % 4;</code>","m":5,"ans":"<p><b>Precedence</b> decides which operator is applied first when different operators appear together (* / % before + -). <b>Associativity</b> decides the order among operators of the same precedence: * / % and + - are left to right; unary, ?: and assignment are right to left. (2 marks)</p>\n<p>Evaluation (3 marks):</p><ol>\n<li><code>5 * 2 = 10</code>: <code>10 + 10 - 8 / 4 + 6 % 4</code></li>\n<li><code>8 / 4 = 2</code>: <code>10 + 10 - 2 + 6 % 4</code></li>\n<li><code>6 % 4 = 2</code>: <code>10 + 10 - 2 + 2</code></li>\n<li>Left to right: 20, 18, 20.</li></ol><p><b>result = 20.</b></p>"},
    {"q":"With <code>int a = 12, b = 10;</code> find, showing the bit patterns: <code>a &amp; b</code>, <code>a | b</code>, <code>a ^ b</code>, <code>~a</code>, <code>a &lt;&lt; 2</code>, <code>b &gt;&gt; 1</code>.","m":5,"ans":"<p>a = 1100, b = 1010 (lower 4 bits; higher bits are 0).</p>\n<div class=\"tw\"><table><tr><th>Expression</th><th>Bits</th><th>Value</th></tr>\n<tr><td><code>a &amp; b</code></td><td>1000</td><td class=\"g\">8</td></tr>\n<tr><td><code>a | b</code></td><td>1110</td><td class=\"g\">14</td></tr>\n<tr><td><code>a ^ b</code></td><td>0110</td><td class=\"g\">6</td></tr>\n<tr><td><code>~a</code></td><td>all bits flipped: 1...10011</td><td class=\"g\">-13</td></tr>\n<tr><td><code>a &lt;&lt; 2</code></td><td>110000</td><td class=\"g\">48</td></tr>\n<tr><td><code>b &gt;&gt; 1</code></td><td>0101</td><td class=\"g\">5</td></tr></table></div>\n<p>~a = -(12 + 1) = -13 in two's complement. All values checked with gcc.</p>"},
    {"q":"Predict the output and justify every value.<pre><code>#include &lt;stdio.h&gt;\nint main(void)\n{\n    int i = 3, j = 4, k;\n    k = i++ * 2 + --j;\n    printf(\"%d %d %d\\n\", i, j, k);\n    k = (i &gt; j) &amp;&amp; (j++ &gt; 2);\n    printf(\"%d %d\\n\", j, k);\n    k = i-- - --i;\n    printf(\"%d\\n\", 10 % 4 * 3 - 8 / 3);\n    return 0;\n}</code></pre>","m":6,"ans":"<pre><code>4 3 9\n4 1\n4</code></pre>\n<ol><li><code>i++ * 2</code> uses 3: 6. <code>--j</code> makes j = 3 first. k = 6 + 3 = 9; afterwards i = 4.</li>\n<li><code>i &gt; j</code> is 4 &gt; 3, true, so the right side runs: <code>j++ &gt; 2</code> compares 3 &gt; 2 (true) then j becomes 4. k = 1.</li>\n<li><code>k = i-- - --i;</code> modifies <code>i</code> twice without a sequence point: <b>undefined behaviour</b>, so its value is never printed. Write this in the exam instead of guessing.</li>\n<li>Last line: <code>10 % 4 = 2</code>, <code>2 * 3 = 6</code>, <code>8 / 3 = 2</code>, $6 - 2 = 4$.</li></ol>"},
    {"q":"Write a C program that reads a year and three integers. Using a single logical expression, check whether the year is a leap year; using only the conditional operator, find the largest of the three integers. Explain how precedence lets you avoid brackets in the leap-year test.","m":10,"ans":"<pre><code>#include &lt;stdio.h&gt;\nint main(void)\n{\n    int year, a, b, c, big;\n    printf(\"Enter year and three numbers: \");\n    scanf(\"%d %d %d %d\", &amp;year, &amp;a, &amp;b, &amp;c);\n    if (year % 4 == 0 &amp;&amp; year % 100 != 0 || year % 400 == 0)\n        printf(\"%d is a leap year\\n\", year);\n    else\n        printf(\"%d is not a leap year\\n\", year);\n    big = (a &gt; b) ? (a &gt; c ? a : c) : (b &gt; c ? b : c);\n    printf(\"Largest = %d\\n\", big);\n    return 0;\n}</code></pre>\n<p>Input <code>2024 7 19 12</code> (compiled and run):</p>\n<pre><code>Enter year and three numbers: 2024 is a leap year\nLargest = 19</code></pre>\n<p>Precedence: <code>%</code> (level 3) binds before <code>==</code>/<code>!=</code> (level 7), which bind before <code>&amp;&amp;</code> (level 11), which binds before <code>||</code> (level 12). So the condition is read as <code>((y%4==0) &amp;&amp; (y%100!=0)) || (y%400==0)</code> without extra brackets (gcc may still suggest brackets with -Wall for readability). <b>Marking:</b> 4 leap logic, 3 conditional operator, 3 explanation.</p>"}
  ],
  init: function (root) {
    var vIn = root.querySelector('[data-x="vars"]'), eIn = root.querySelector('[data-x="expr"]');
    var out = root.querySelector('[data-x="out"]'), go = root.querySelector('[data-x="go"]');
    if (!vIn || !eIn || !out || !go) return;
    var OPS = ['<<', '>>', '<=', '>=', '==', '!=', '&&', '||', '+', '-', '*', '/', '%', '<', '>', '&', '^', '|', '!', '~', '?', ':', '(', ')'];
    var BIN = {'*': 10, '/': 10, '%': 10, '+': 9, '-': 9, '<<': 8, '>>': 8, '<': 7, '<=': 7, '>': 7, '>=': 7, '==': 6, '!=': 6, '&': 5, '^': 4, '|': 3, '&&': 2, '||': 1};
    function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
    function lex(s) {
      var t = [], i = 0, m, k;
      if (/\+\+|--/.test(s) || /(^|[^=!<>])=(?!=)/.test(s)) throw '++, -- and assignment are not traced (they change variables); use plain operators';
      while (i < s.length) {
        var c = s.charAt(i);
        if (/\s/.test(c)) { i++; continue; }
        m = /^(0[xX][0-9a-fA-F]+|[0-9]+)/.exec(s.slice(i));
        if (m) { var txt = m[0], v; if (/^0[xX]/.test(txt)) v = parseInt(txt.slice(2), 16); else if (txt.length > 1 && txt.charAt(0) === '0') { if (/[89]/.test(txt)) throw 'bad octal constant ' + txt; v = parseInt(txt, 8); } else v = parseInt(txt, 10); t.push({k: 'n', v: v | 0, s: txt}); i += txt.length; continue; }
        m = /^[A-Za-z_][A-Za-z0-9_]*/.exec(s.slice(i));
        if (m) { t.push({k: 'id', s: m[0]}); i += m[0].length; continue; }
        var found = null;
        for (k = 0; k < OPS.length; k++) if (s.substr(i, OPS[k].length) === OPS[k]) { found = OPS[k]; break; }
        if (!found) throw 'unexpected character ' + c;
        t.push({k: 'op', s: found}); i += found.length;
      }
      return t;
    }
    function parse(toks, env) {
      var p = 0;
      function peek() { return toks[p]; }
      function isOp(s) { return toks[p] && toks[p].k === 'op' && toks[p].s === s; }
      function unary() {
        var t = toks[p];
        if (!t) throw 'expression ends too early';
        if (t.k === 'op' && (t.s === '-' || t.s === '+' || t.s === '!' || t.s === '~')) { p++; return {u: t.s, x: unary()}; }
        if (t.k === 'op' && t.s === '(') { p++; var e = expr(0); if (!isOp(')')) throw 'missing )'; p++; return e; }
        if (t.k === 'n') { p++; return {n: t.v, s: t.s}; }
        if (t.k === 'id') { p++; if (!(t.s in env)) throw 'unknown variable ' + t.s; return {n: env[t.s], s: t.s}; }
        throw 'unexpected ' + t.s;
      }
      function expr(min) {
        var left = unary();
        for (;;) {
          var t = peek();
          if (!t || t.k !== 'op') break;
          if (t.s === '?' && min <= 0) { p++; var mid = expr(0); if (!isOp(':')) throw 'missing : in ?:'; p++; var rgt = expr(0); left = {c: left, a: mid, b: rgt}; continue; }
          var pr = BIN[t.s];
          if (pr === undefined || pr < min) break;
          p++; left = {op: t.s, l: left, r: expr(pr + 1)};
        }
        return left;
      }
      var tree = expr(0);
      if (p < toks.length) throw 'unexpected ' + toks[p].s;
      return tree;
    }
    function show(n) {
      if (n.s !== undefined) return n.s;
      if (n.u) return '(' + n.u + show(n.x) + ')';
      if (n.c) return '(' + show(n.c) + ' ? ' + show(n.a) + ' : ' + show(n.b) + ')';
      return '(' + show(n.l) + ' ' + n.op + ' ' + show(n.r) + ')';
    }
    function ev(n, st) {
      if (n.s !== undefined) return n.n;
      var v;
      if (n.u) { var x = ev(n.x, st); v = n.u === '-' ? (-x | 0) : n.u === '+' ? x : n.u === '!' ? (x ? 0 : 1) : ~x; st.push(n.u + '(' + x + ') = ' + v); return v; }
      if (n.c) { var cv = ev(n.c, st); st.push('condition ' + show(n.c) + ' is ' + cv + (cv ? ': take the first branch' : ': take the second branch')); return cv ? ev(n.a, st) : ev(n.b, st); }
      var l = ev(n.l, st);
      if (n.op === '&&' && !l) { st.push(l + ' && ... = 0 (right side skipped: short-circuit)'); return 0; }
      if (n.op === '||' && l) { st.push(l + ' || ... = 1 (right side skipped: short-circuit)'); return 1; }
      var r = ev(n.r, st);
      switch (n.op) {
        case '*': v = Math.imul(l, r); break;
        case '/': if (r === 0) throw 'division by zero (undefined in C)'; v = (l / r) < 0 ? Math.ceil(l / r) | 0 : Math.floor(l / r) | 0; break;
        case '%': if (r === 0) throw 'remainder by zero (undefined in C)'; v = l % r | 0; break;
        case '+': v = (l + r) | 0; break;
        case '-': v = (l - r) | 0; break;
        case '<<': v = l << r; break;
        case '>>': v = l >> r; break;
        case '<': v = l < r ? 1 : 0; break;
        case '<=': v = l <= r ? 1 : 0; break;
        case '>': v = l > r ? 1 : 0; break;
        case '>=': v = l >= r ? 1 : 0; break;
        case '==': v = l === r ? 1 : 0; break;
        case '!=': v = l !== r ? 1 : 0; break;
        case '&': v = l & r; break;
        case '^': v = l ^ r; break;
        case '|': v = l | r; break;
        case '&&': v = r ? 1 : 0; break;
        case '||': v = r ? 1 : 0; break;
      }
      st.push(l + ' ' + n.op + ' ' + r + ' = ' + v);
      return v;
    }
    function run() {
      try {
        var env = {};
        String(vIn.value).split(',').forEach(function (pair) {
          pair = pair.trim(); if (!pair) return;
          var m = /^([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(-?\d+)$/.exec(pair);
          if (!m) throw 'variables must look like a=5, b=-3';
          env[m[1]] = parseInt(m[2], 10) | 0;
        });
        var tree = parse(lex(String(eIn.value)), env), st = [];
        var val = ev(tree, st);
        var h = '<p><b>Fully bracketed (shows precedence):</b><br><code>' + esc(show(tree)) + '</code></p><p><b>Steps in evaluation order:</b></p><ol>';
        st.forEach(function (s) { h += '<li><code>' + esc(s) + '</code></li>'; });
        h += '</ol><p><b>Result = ' + val + '</b> (32-bit int arithmetic, division truncates toward zero)</p>';
        out.innerHTML = h;
      } catch (e) { out.textContent = 'Cannot trace: ' + e; }
    }
    go.addEventListener('click', run);
    run();
  }
});

COURSE.lessons.push({
  id: "m1-4",
  mod: 1,
  title: "Type conversions: implicit, explicit and the traps",
  min: 25,
  hy: true,
  html: String.raw`
<p class="lead">When an expression mixes types, C quietly converts some values before computing. Knowing exactly when and how this happens explains "why does my average print 2.000000?" and a whole family of CAT predict-the-output questions.</p>

<h2>1. Implicit (automatic) conversion</h2><div class="box def"><p class="t">Definitions</p>
<ul>
<li><b>Type conversion</b>: changing a value from one data type to another.</li>
<li><b>Implicit conversion (coercion)</b>: done automatically by the compiler, e.g. <code>int + double</code>.</li>
<li><b>Explicit conversion (type casting)</b>: requested with the cast operator <code>(type)</code>.</li>
<li><b>Promotion</b>: a lower type becomes a higher one (no data lost). <b>Demotion</b>: a higher type is stored in a lower one (fraction or high bits may be lost).</li>
</ul></div>
<h3>Integer promotion</h3>
<p>In any expression, <code>char</code> and <code>short</code> values are first promoted to <code>int</code>. So <code>'A' + 1</code> is an <code>int</code> (66), and adding two <code>char</code> values cannot overflow during the addition itself.</p>
<h3>Usual arithmetic conversions</h3>
<p>When the two operands of a binary operator have different types, the "lower" one is converted to the "higher" one, and the result has the higher type:</p>
<svg viewBox="0 0 560 200" class="fig" role="img" aria-label="Type hierarchy from char and short up to long double; going up is promotion and safe, going down on assignment is demotion and may lose data">
  <g font-size="12">
  <rect x="10" y="150" width="90" height="30" rx="5" class="s-gray f-gray"/><text x="55" y="170" text-anchor="middle" class="t-mute">char, short</text>
  <rect x="80" y="118" width="70" height="30" rx="5" class="s-blue f-blue"/><text x="115" y="138" text-anchor="middle" class="t-blue">int</text>
  <rect x="150" y="100" width="80" height="30" rx="5" class="s-blue f-blue"/><text x="190" y="120" text-anchor="middle" class="t-blue">unsigned</text>
  <rect x="210" y="82" width="70" height="30" rx="5" class="s-blue f-blue"/><text x="245" y="102" text-anchor="middle" class="t-blue">long</text>
  <rect x="280" y="64" width="80" height="30" rx="5" class="s-blue f-blue"/><text x="320" y="84" text-anchor="middle" class="t-blue">long long</text>
  <rect x="350" y="46" width="60" height="30" rx="5" class="s-green f-green"/><text x="380" y="66" text-anchor="middle" class="t-green">float</text>
  <rect x="410" y="28" width="66" height="30" rx="5" class="s-green f-green"/><text x="443" y="48" text-anchor="middle" class="t-green">double</text>
  <rect x="462" y="6" width="92" height="30" rx="5" class="s-purple f-purple"/><text x="508" y="26" text-anchor="middle" class="t-purple">long double</text>
  </g>
  <path d="M40 140 Q200 30 440 10" class="s-green" stroke-width="2" fill="none" stroke-dasharray="5 3"/>
  <text x="120" y="70" font-size="12" class="t-green">promotion: automatic, safe (widening)</text>
  <path d="M520 60 Q440 170 130 190" class="s-red" stroke-width="2" fill="none" stroke-dasharray="5 3"/>
  <path d="M138 185 L126 191 L137 196 Z" class="d-red"/>
  <text x="300" y="176" font-size="12" class="t-red">demotion on assignment: fraction or high bits lost</text>
</svg><div class="box formula"><p class="t">Conversion hierarchy (lowest to highest)</p>
<p>int $\rightarrow$ unsigned int $\rightarrow$ long $\rightarrow$ unsigned long $\rightarrow$ long long $\rightarrow$ float $\rightarrow$ double $\rightarrow$ long double</p>
<p>Examples: <code>int + double</code> gives <code>double</code>; <code>int / int</code> stays <code>int</code> (fraction lost); <code>int</code> compared with <code>unsigned int</code> converts the <code>int</code> to unsigned.</p></div>
<h3>Conversion on assignment</h3>
<p>The right side is converted to the type of the left side:</p>
<ul>
<li>real to integer: fraction is <b>truncated</b> (not rounded): <code>int i = 3.99;</code> gives 3; <code>-3.99</code> gives $-3$.</li>
<li>bigger integer to smaller: high bits are dropped. For unsigned types the value becomes $v \bmod 2^n$: <code>unsigned char c = 300;</code> gives $300 - 256 = 44$.</li>
<li><code>double</code> to <code>float</code>: precision is lost (about 7 significant digits remain).</li>
<li>integer to real: exact for small values: <code>float f = 5;</code> gives 5.0.</li>
</ul>

<h2>2. Explicit conversion (type casting)</h2><svg viewBox="0 0 560 170" class="fig" role="img" aria-label="Two paths with a = 5, b = 2: casting a first gives 2.5, casting after integer division gives 2.0">
  <text x="10" y="18" font-size="12" class="t-acc">int a = 5, b = 2;  where you put the cast decides the answer</text>
  <g font-size="12">
  <text x="10" y="52" class="t-green">(float)a / b</text>
  <rect x="120" y="34" width="90" height="28" rx="5" class="s-green f-green"/><text x="165" y="53" text-anchor="middle" class="t-green">a becomes 5.0</text>
  <rect x="250" y="34" width="130" height="28" rx="5" class="s-green f-green"/><text x="315" y="53" text-anchor="middle" class="t-green">5.0 / 2 (b promoted)</text>
  <rect x="420" y="34" width="70" height="28" rx="5" class="s-green d-green"/><text x="455" y="53" text-anchor="middle" class="t-green">2.5</text>
  <text x="10" y="122" class="t-red">(float)(a / b)</text>
  <rect x="120" y="104" width="90" height="28" rx="5" class="s-red f-red"/><text x="165" y="123" text-anchor="middle" class="t-red">5 / 2 = 2 (int)</text>
  <rect x="250" y="104" width="130" height="28" rx="5" class="s-red f-red"/><text x="315" y="123" text-anchor="middle" class="t-red">cast 2 to 2.0</text>
  <rect x="420" y="104" width="70" height="28" rx="5" class="s-red f-red"/><text x="455" y="123" text-anchor="middle" class="t-red">2.0</text>
  </g>
  <path d="M210 48 H246 M380 48 H416 M210 118 H246 M380 118 H416" class="s-gray" stroke-width="1.5" fill="none"/>
  <text x="120" y="158" font-size="11" class="t-mute">The fraction is lost the moment two ints are divided; a later cast cannot bring it back.</text>
</svg>
<div class="box def"><p class="t">Cast operator</p>
<p><code>(type) expression</code> converts the value of the expression. The cast is a unary operator, so it binds tighter than <code>*</code> and <code>/</code>:</p>
<ul>
<li><code>(float)a / b</code> casts <code>a</code> first, then divides in floating point.</li>
<li><code>(float)(a / b)</code> divides as integers first (fraction already lost), then converts.</li>
</ul></div>
<div class="tw"><table>
<tr><th class="l">Implicit conversion</th><th class="l">Explicit conversion (cast)</th></tr>
<tr><td class="l">Done automatically by the compiler</td><td class="l">Requested by the programmer with <code>(type)</code></td></tr>
<tr><td class="l">Usually widens (lower to higher type)</td><td class="l">Can widen or narrow</td></tr>
<tr><td class="l">Also called coercion / promotion</td><td class="l">Also called type casting</td></tr>
<tr><td class="l"><code>double d = 5 + 2.5;</code></td><td class="l"><code>avg = (float)sum / n;</code></td></tr>
</table></div>

<div class="box tip"><p class="t">Exam tip: track the TYPE, not just the value</p>
<p>In a predict-the-output question, write the type under every sub-expression as you evaluate it: <code>7/2</code> is <b>int</b> 3, <code>7/2.0</code> is <b>double</b> 3.5, <code>'a'+1</code> is <b>int</b> 98. Most mistakes come from forgetting that int / int stays int.</p></div><div class="reveal"><button type="button" class="btn">Try it first: what is stored?</button><div hidden>
<p><code>int x = 3.0 / 2 + 0.5;</code> What value does x hold?</p>
<p><b>Answer: 2.</b> <code>3.0 / 2</code> is double 1.5; plus 0.5 gives 2.0; storing in an int truncates (nothing to drop here) to 2. Adding 0.5 before truncating is the usual way to round a positive number.</p></div></div><div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Predict the output. Where does each fraction get lost?</p>
<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    int a = 5, b = 2;
    float r1 = a / b;
    float r2 = (float)a / b;
    float r3 = (float)(a / b);
    float r4 = a / 2.0;
    printf("%.2f %.2f %.2f %.2f\n", r1, r2, r3, r4);
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol>
<li><code>a / b</code>: both int, so $5/2 = 2$; stored in a float as 2.00.</li>
<li><code>(float)a / b</code>: 5.0 / 2 makes b a float too: 2.50.</li>
<li><code>(float)(a / b)</code>: the bracket is done first as integers (2), then cast: 2.00.</li>
<li><code>a / 2.0</code>: 2.0 is a double, so a is converted: 2.50.</li>
</ol>
<p class="ans">Output:</p>
<pre><code>2.00 2.50 2.00 2.50</code></pre>
</div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Predict the output (truncation, wrap-around and character arithmetic).</p>
<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    int i = 3.99;
    int j = -3.99;
    unsigned char c = 300;
    char ch = 'A' + 2;
    char p = 100, q = 100;
    int s = p + q;
    printf("%d %d %d %c %d\n", i, j, c, ch, ch);
    printf("%d\n", s);
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol>
<li>Truncation toward zero: i = 3, j = $-3$.</li>
<li>300 does not fit in 8 bits. Unsigned wrap: $300 \bmod 256 = 44$. (gcc also warns that the value changes.)</li>
<li><code>'A' + 2</code> $= 65 + 2 = 67$, which is <code>'C'</code>. Printed as <code>%c</code> gives C, as <code>%d</code> gives 67.</li>
<li><code>p + q</code>: both are promoted to int before adding, so $s = 200$ even though a char holds at most 127.</li>
</ol>
<p class="ans">Output:</p>
<pre><code>3 -3 44 C 67
200</code></pre>
</div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Predict the output (signed versus unsigned, and the size of a character constant).</p>
<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    int a = -1;
    unsigned int b = 1;
    if (a &lt; b)
        printf("a &lt; b\n");
    else
        printf("a &gt; b ?!\n");
    printf("%u\n", (unsigned int)a);
    printf("%zu %zu\n", sizeof('A'), sizeof(char));
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol>
<li>In <code>a &lt; b</code>, int meets unsigned int, so a is converted to unsigned: $-1$ becomes $2^{32} - 1 = 4294967295$. That is not less than 1, so the else branch runs.</li>
<li>The cast shows that value directly.</li>
<li>In C a character constant like <code>'A'</code> has type <code>int</code>, so <code>sizeof('A')</code> is 4. <code>sizeof(char)</code> is always 1. (In C++ <code>sizeof('A')</code> is 1.)</li>
</ol>
<p class="ans">Output:</p>
<pre><code>a &gt; b ?!
4294967295
4 1</code></pre>
</div>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">Predict the output (float precision).</p>
<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    float f = 0.1;
    float g = 0.5;
    if (f == 0.1)
        printf("f equal\n");
    else
        printf("f not equal\n");
    if (g == 0.5)
        printf("g equal\n");
    else
        printf("g not equal\n");
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol>
<li>0.1 has no exact binary form. Stored as a float it keeps about 7 digits; the constant <code>0.1</code> in the comparison is a double with about 16 digits. f is converted to double for the comparison and the two values differ.</li>
<li>0.5 $= 2^{-1}$ is exact in binary, so the float and double values are identical.</li>
<li>Rule: never compare reals with <code>==</code>; use <code>fabs(x - y) &lt; 1e-6</code>.</li>
</ol>
<p class="ans">Output:</p>
<pre><code>f not equal
g equal</code></pre>
</div>


<div class="wex"><p class="lab">Worked example 5 (from your class slides)</p>
<p class="q">The slides show implicit conversion with <code>float a = 6;</code> and explicit conversion with <code>(float) 9 / 5</code> and <code>(int) ch</code>. Write one corrected program and give its output.</p>
<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    float x = (float) 9 / 5;   /* cast applies to 9 only: 9.0f / 5 */
    float y = (float) (9 / 5); /* 9/5 is int 1 first, then cast */
    char ch = 'A';
    int code = (int) ch;
    printf("%f\n%f\n%d\n", x, y, code);
    return 0;
}</code></pre><p class="sol">Solution</p>
<ol><li><code>float a = 6;</code>: the int 6 is converted automatically (implicit) to 6.0. Print the variable <code>a</code>, giving 6.000000.</li>
<li><code>(float) 9 / 5</code>: the cast binds tighter than <code>/</code>, so 9 becomes 9.0f; then 9.0f / 5 is float division = 1.8.</li>
<li><code>(float)(9 / 5)</code>: the brackets force integer division first, 9/5 = 1, and only then the cast: 1.000000.</li>
<li><code>(int) ch</code> with <code>ch = 'A'</code> gives the ASCII code 65 (the C++ slide prints this with cout).</li>
</ol>
<p class="ans">Output:</p>
<pre><code>1.800000
1.000000
65</code></pre></div>
<div class="wex"><p class="lab">Worked example 6 (click through the types)</p>
<p class="q">Predict the output, giving the type of every intermediate result.</p>
<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    int i = 7;
    float f = 2.5f;
    char c = 'B';
    double d;
    d = i / 2 + f * c - (int)f;
    printf("%.2f %zu\n", d, sizeof(i / 2 + f));
    return 0;
}</code></pre>
<div class="steps">
<div class="st"><code>i / 2</code>: int / int, so <b>int</b> 3 (fraction dropped).</div>
<div class="st"><code>f * c</code>: <code>c</code> is first promoted to int 66 ('B'), then converted to float because the other operand is float: 2.5 &#215; 66 = <b>float</b> 165.0.</div>
<div class="st"><code>3 + 165.0</code>: int meets float, the 3 becomes 3.0: <b>float</b> 168.0.</div>
<div class="st"><code>(int)f</code>: the cast truncates 2.5 to <b>int</b> 2. Then 168.0 - 2 gives <b>float</b> 166.0.</div>
<div class="st">Assignment converts the float to <b>double</b> 166.0, printed as 166.00. <code>sizeof(i / 2 + f)</code> is the size of a float, 4 (the expression is not evaluated, only its type is used).</div>
</div>
<p class="ans">Output:</p>
<pre><code>166.00 4</code></pre></div>
<div class="wex"><p class="lab">Worked example 7</p>
<p class="q">A student scored 437 out of 500. Which of these four lines print the right percentage?</p>
<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    int marks = 437;
    float p1 = marks / 500 * 100;
    float p2 = marks * 100 / 500;
    float p3 = (float)marks / 500 * 100;
    float p4 = marks / 5.0;
    printf("%.2f %.2f %.2f %.2f\n", p1, p2, p3, p4);
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol>
<li>p1: <code>437 / 500</code> is int 0, then 0 &#215; 100 = 0: <b>0.00</b> (wrong).</li>
<li>p2: <code>437 * 100 = 43700</code>, <code>43700 / 500 = 87</code> (int division drops .4): <b>87.00</b> (close, but wrong).</li>
<li>p3: the cast makes the division real: 0.874 &#215; 100 = <b>87.40</b>.</li>
<li>p4: <code>5.0</code> is a double, so 437 / 5.0 = <b>87.40</b>.</li>
</ol>
<p class="ans">Output:</p>
<pre><code>0.00 87.00 87.40 87.40</code></pre></div><div class="box warn"><p class="t">Slide correction</p>
<p>The implicit-conversion slide writes <code>float a = 6; printf("%f", 6);</code> and claims the output 6.000000. It passes the <b>int constant 6</b>, not <code>a</code>, to <code>%f</code>. printf does not convert its arguments, so this is undefined behaviour: gcc warns "format '%f' expects argument of type 'double', but argument 2 has type 'int'" and printed 0.000000 on our test machine. The correct line is <code>printf("%f", a);</code>, which prints 6.000000.</p></div>
<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li><code>float avg = sum / n;</code> with int sum and n: the division is already integer. Write <code>(float)sum / n</code>.</li>
<li><code>c = 5 / 9 * (f - 32);</code> is always 0 because $5/9 = 0$. Write <code>5.0 / 9</code>.</li>
<li>Expecting <code>int i = 2.7;</code> to round to 3. Conversion truncates.</li>
<li>Comparing a negative <code>int</code> with an <code>unsigned</code> value (including <code>sizeof</code> results and <code>strlen</code>).</li>
<li>Printing a <code>double</code> with <code>%d</code> or an <code>int</code> with <code>%f</code>: no conversion happens; you get garbage.</li>
</ul></div>
<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Implicit vs explicit conversion?</div><div class="bk">Implicit: automatic by the compiler. Explicit: programmer writes a cast <code>(type)</code>.</div></div>
<div class="flip"><div class="fr">Type of <code>'a' + 1</code>?</div><div class="bk">int (98): char is promoted to int.</div></div>
<div class="flip"><div class="fr"><code>int i = -3.99;</code> stores?</div><div class="bk">-3 (truncation toward zero, not rounding).</div></div>
<div class="flip"><div class="fr"><code>(float)a / b</code> vs <code>(float)(a / b)</code> with 5, 2?</div><div class="bk">2.5 vs 2.0. The cast binds before /.</div></div>
<div class="flip"><div class="fr"><code>unsigned char c = 300;</code>?</div><div class="bk">44 ($300 \bmod 256$).</div></div>
<div class="flip"><div class="fr">-1 compared with an unsigned 1?</div><div class="bk">-1 becomes 4294967295, so -1 &lt; 1u is false.</div></div>
<div class="flip"><div class="fr">Hierarchy top three?</div><div class="bk">float &lt; double &lt; long double (all integer types are below float).</div></div>
</div>`,
  quiz: [
    {"q":"What is the value of <code>(float)7 / 2</code>?","o":["3","3.0","3.5","4"],"a":2,"w":"The cast makes 7 a float, so 2 is converted too and the division is 3.5."},
    {"q":"What value does <code>int x = 7.9;</code> store?","o":["8","7","7.9","Compile error"],"a":1,"w":"Conversion from a real to an integer truncates the fraction."},
    {"q":"What is the value of <code>'a' - 'A'</code>?","o":["0","1","32","-32"],"a":2,"w":"ASCII a = 97 and A = 65; the difference is 32."},
    {"q":"What does <code>printf(\"%zu\", sizeof('A'));</code> print in C with gcc?","o":["1","2","4","8"],"a":2,"w":"A character constant has type int in C, so its size is 4."},
    {"q":"What is <code>1 / 2 + 1.0 / 2</code>?","o":["1.0","0.5","0","1"],"a":1,"w":"1/2 is integer division = 0; 1.0/2 = 0.5; total 0.5."},
    {"q":"In <code>int + double</code>, what happens?","o":["double is truncated to int","int is converted to double","Compile error","Result type depends on order"],"a":1,"w":"The usual arithmetic conversions convert the lower type (int) to the higher type (double)."},
    {"q":"What does <code>unsigned int u = -1; printf(\"%u\", u);</code> print with 32-bit unsigned int?","o":["-1","0","4294967295","65535"],"a":2,"w":"-1 converted to unsigned becomes 2^32 - 1."},
    {"q":"What is printed by <code>float x = (float)(9 / 5); printf(\"%f\", x);</code>?","o":["1.800000","1.000000","2.000000","0.000000"],"a":1,"w":"The brackets make 9/5 integer division (1) before the cast, so x is 1.0."},
    {"q":"Which C++ statement is the \"function style\" cast shown in the slides?","o":["(int) ch","int(ch)","cast&lt;int&gt;ch","ch.int()"],"a":1,"w":"C++ accepts both (cast_type) expression and cast_type(expression)."},
    {"q":"What is the type of <code>'a' + 1.5f</code>?","o":["char","int","float","double"],"a":2,"w":"'a' is promoted to int, then converted to float to meet the float constant 1.5f; the result is float. It would be double only if the constant were 1.5 (no f)."},
    {"q":"What does <code>int x = 3.0 / 2 + 0.5;</code> store in x?","o":["1","2","1.5","2.0"],"a":1,"w":"3.0/2 = 1.5 (double), + 0.5 = 2.0, truncated to the int 2. 1 would come from integer division 3/2; an int cannot hold 1.5 or print as 2.0."},
    {"q":"What is <code>(int)-2.7</code>?","o":["-3","-2","2","-2.7"],"a":1,"w":"A cast to int truncates toward zero, so -2.7 becomes -2. -3 would be floor (rounding down); the sign is kept; an int has no fraction."},
    {"q":"Which statement can silently lose data?","o":["<code>double d = 7;</code>","<code>long l = 100;</code>","<code>int i = 9.99;</code>","<code>float f = 'A';</code>"],"a":2,"w":"Assigning a double to an int demotes it and drops .99, storing 9. The other three widen: 7 becomes 7.0, 100 fits in long, and 65 is exactly representable as a float."},
    {"q":"What does <code>printf(\"%.1f\", (double)(1 / 3));</code> print?","o":["0.3","0.0","0.333","1.0"],"a":1,"w":"1/3 is integer division = 0; casting 0 gives 0.0. To get 0.3 the cast must apply to an operand: (double)1 / 3."},
    {"q":"What does <code>char c = 'a' + 2; printf(\"%c %d\", c, c);</code> print?","o":["c 99","a 97","b 98","c 67"],"a":0,"w":"'a' is 97; 97 + 2 = 99, which is 'c'. The %d shows the code 99. 67 is uppercase 'C'."}
  ],
  exam: [
    {"q":"What is type conversion? Explain implicit conversion (integer promotion, usual arithmetic conversions, conversion on assignment) and explicit type casting, with the conversion hierarchy and an example program.","m":10,"ans":"<p><b>Type conversion</b> is changing a value from one data type to another.</p>\n<p><b>Implicit conversion</b> is done by the compiler automatically:</p>\n<ol>\n<li><b>Integer promotion:</b> char and short operands become int in expressions.</li>\n<li><b>Usual arithmetic conversions:</b> for mixed operands the lower type is converted to the higher type: int, unsigned int, long, unsigned long, long long, float, double, long double. Example: in <code>3 + 2.5</code>, 3 becomes 3.0 and the result is a double 5.5.</li>\n<li><b>Assignment conversion:</b> the right side becomes the type of the left side; real to int truncates (<code>int i = 9.8</code> gives 9), large to small integer drops high bits.</li>\n</ol>\n<p><b>Explicit conversion</b> (casting) uses <code>(type) expr</code>, written by the programmer, e.g. <code>(float)sum / n</code> to avoid integer division. It can also narrow: <code>(int)7.9</code> is 7.</p>\n<pre><code>#include &lt;stdio.h&gt;\nint main(void)\n{\n    int sum = 47, n = 5;\n    double d = 9.8;\n    int i = d;                    /* implicit, truncates */\n    float avg1 = sum / n;         /* integer division first */\n    float avg2 = (float)sum / n;  /* explicit cast */\n    char c = 'a';\n    int code = c + 1;             /* promotion: char to int */\n    printf(\"i=%d avg1=%.2f avg2=%.2f code=%d\\n\", i, avg1, avg2, code);\n    return 0;\n}</code></pre>\n<p>Output:</p>\n<pre><code>i=9 avg1=9.00 avg2=9.40 code=98</code></pre>"},
    {"q":"Predict the output and explain each value.<pre><code>#include &lt;stdio.h&gt;\nint main(void)\n{\n    int a = 10, b = 4;\n    double x = a / b;\n    double y = (double)a / b;\n    int z = 2.5 * b;\n    char c = 'x' - 'a' + 'A';\n    printf(\"%.2f %.2f %d %c\\n\", x, y, z, c);\n    printf(\"%d\\n\", (int)(3.7 + 0.5) + (int)-3.7);\n    return 0;\n}</code></pre>","m":6,"ans":"<ol>\n<li><code>a / b</code> $= 10/4 = 2$ (int), then stored as 2.00.</li>\n<li><code>(double)a / b</code> $= 2.5$.</li>\n<li><code>2.5 * b</code> $= 10.0$ (double), assigned to int: 10.</li>\n<li><code>'x' - 'a' + 'A'</code> $= 120 - 97 + 65 = 88$, which is <code>'X'</code> (lowercase to uppercase trick).</li>\n<li><code>(int)(4.2)</code> $= 4$; <code>(int)-3.7</code> $= -3$ (truncation toward zero); sum 1.</li>\n</ol>\n<pre><code>#include &lt;stdio.h&gt;\nint main(void)\n{\n    int a = 10, b = 4;\n    double x = a / b;\n    double y = (double)a / b;\n    int z = 2.5 * b;\n    char c = 'x' - 'a' + 'A';\n    printf(\"%.2f %.2f %d %c\\n\", x, y, z, c);\n    printf(\"%d\\n\", (int)(3.7 + 0.5) + (int)-3.7);\n    return 0;\n}</code></pre>\n<p>Output:</p>\n<pre><code>2.00 2.50 10 X\n1</code></pre>"},
    {"q":"A student writes <code>c = 5 / 9 * (f - 32);</code> to convert Fahrenheit to Celsius and always gets 0. Explain the bug and write a correct program.","m":5,"ans":"<p><code>5 / 9</code> is evaluated first (left to right, same precedence as *) using integer division, giving 0. Anything multiplied by 0 is 0. Fix: make one operand real, e.g. <code>5.0 / 9</code>, or cast.</p>\n<pre><code>#include &lt;stdio.h&gt;\nint main(void)\n{\n    float f, c;\n    printf(\"Enter temperature in Fahrenheit:\\n\");\n    scanf(\"%f\", &amp;f);\n    c = 5.0 / 9 * (f - 32);\n    printf(\"Celsius = %.2f\\n\", c);\n    return 0;\n}</code></pre>\n<p>Input:</p>\n<pre><code>98.6</code></pre>\n<p>Output:</p>\n<pre><code>Enter temperature in Fahrenheit:\nCelsius = 37.00</code></pre>\n<p>Check: $(98.6 - 32)\\times 5/9 = 66.6 \\times 5 / 9 = 37.0$.</p>"},
    {"q":"Define promotion and demotion in type conversion with one example statement of each, and state what is lost in demotion.","m":2,"ans":"<p><b>Promotion</b>: a value of a lower type is converted to a higher type with no loss, e.g. <code>double d = 7;</code> stores 7.0, or <code>'A' + 1</code> (char promoted to int).</p>\n<p><b>Demotion</b>: a higher-type value is stored in a lower type, e.g. <code>int i = 9.99;</code> stores 9 (fraction lost) or <code>unsigned char c = 300;</code> stores 44 (high bits lost).</p>"},
    {"q":"Predict the output and give the type of each expression.<pre><code>#include &lt;stdio.h&gt;\nint main(void)\n{\n    int i = 9;\n    float f = 4.0f;\n    char c = '0';\n    printf(\"%.2f %.2f\\n\", i / 2 * f, i / f);\n    printf(\"%d %c %d\\n\", c + 1, (char)(c + 1), (int)(i / f));\n    return 0;\n}</code></pre>","m":5,"ans":"<pre><code>16.00 2.25\n49 1 2</code></pre>\n<ul><li><code>i / 2</code> is int 4, times float 4.0 gives float 16.0.</li>\n<li><code>i / f</code>: 9 is converted to 9.0, float 2.25.</li>\n<li><code>c + 1</code>: '0' is 48, promoted to int: 49.</li>\n<li><code>(char)(c + 1)</code> is the character with code 49, '1'.</li>\n<li><code>(int)(i / f)</code> truncates 2.25 to 2.</li></ul>"},
    {"q":"Write a C program to read the marks of 5 subjects (integers, each out of 100) and print the total, the average (2 decimals) and the percentage. Show the wrong output you get if the average is computed without a cast, and explain.","m":10,"ans":"<pre><code>#include &lt;stdio.h&gt;\nint main(void)\n{\n    int m, i, total = 0;\n    float avg, wrong;\n    printf(\"Enter marks of 5 subjects: \");\n    for (i = 0; i &lt; 5; i++) {\n        scanf(\"%d\", &amp;m);\n        total += m;\n    }\n    wrong = total / 5;            /* int / int */\n    avg = (float)total / 5;       /* cast first */\n    printf(\"Total = %d\\n\", total);\n    printf(\"Average without cast = %.2f\\n\", wrong);\n    printf(\"Average with cast = %.2f\\n\", avg);\n    printf(\"Percentage = %.2f%%\\n\", (float)total * 100 / 500);\n    return 0;\n}</code></pre>\n<p>Input <code>78 85 90 66 72</code> (compiled and run):</p>\n<pre><code>Enter marks of 5 subjects: Total = 391\nAverage without cast = 78.00\nAverage with cast = 78.20\nPercentage = 78.20%</code></pre>\n<p><code>total / 5</code> divides two ints, so 391/5 = 78 and the .2 is lost before the value reaches the float. Casting <code>total</code> first makes the division real. <code>%%</code> prints a percent sign. <b>Marking:</b> 5 program, 2 output, 3 explanation.</p>"},
    {"q":"Explain the output of the program below and correct it so that it prints \"i is smaller\".<pre><code>#include &lt;stdio.h&gt;\nint main(void)\n{\n    unsigned int u = 5;\n    int i = -10;\n    if (i &lt; u)\n        printf(\"i is smaller\\n\");\n    else\n        printf(\"i is NOT smaller\\n\");\n    return 0;\n}</code></pre>","m":5,"ans":"<p>Output: <code>i is NOT smaller</code>. By the usual arithmetic conversions, when an <code>int</code> meets an <code>unsigned int</code>, the int is converted to unsigned. -10 becomes $2^{32} - 10 = 4294967286$, which is larger than 5, so the condition is false.</p>\n<p>Fix: compare as signed values, <code>if (i &lt; (int)u)</code>, or declare <code>u</code> as <code>int</code>. Then the output is <code>i is smaller</code>. (gcc with <code>-Wall -Wextra</code> warns \"comparison of integer expressions of different signedness\".)</p>"}
  ]
});

COURSE.lessons.push({
  id: "m1-5",
  mod: 1,
  title: "Control structures: decisions and loops",
  min: 40,
  hy: true,
  html: String.raw`
<p class="lead">Control structures decide which statements run and how many times. You need to write them fluently (grade calculators, menu programs, number programs) and trace them exactly (fall-through in switch, the stray semicolon after <code>for</code>, do-while running once).</p>

<h2>1. Decision making</h2><div class="box def"><p class="t">Definitions</p>
<ul>
<li><b>Control structure</b>: a statement that changes the order of execution: <b>selection</b> (if, if-else, else-if ladder, nested if, switch), <b>iteration</b> (while, do-while, for), <b>jump</b> (break, continue, goto, return).</li>
<li><b>Entry-controlled loop</b>: tests the condition before the body (while, for). <b>Exit-controlled loop</b>: tests after the body (do-while).</li>
<li><b>Infinite loop</b>: a loop whose condition never becomes false, e.g. <code>for (;;)</code> or <code>while (1)</code>; it needs a <code>break</code> to stop.</li>
</ul></div>
<div class="box"><p class="t">Forms of if</p>
<pre><code>if (condition) statement;

if (condition) { ... } else { ... }

if (c1) { ... }
else if (c2) { ... }
else if (c3) { ... }
else { ... }          /* else-if ladder: first true branch wins */</code></pre>
<p>Condition: any expression; 0 is false, any non-zero value is true.</p></div>
<p><b>Nested if:</b> an if inside another if. An <code>else</code> always pairs with the <b>nearest unmatched if</b> above it (the "dangling else" rule). Use braces to make your intention clear.</p>

<h3>switch</h3>
<pre><code>switch (integer_expression)
{
    case constant1: statements; break;
    case constant2: statements; break;
    default:        statements;
}</code></pre>
<svg viewBox="0 0 560 190" class="fig" role="img" aria-label="switch with grade B: control jumps to case B; case B has no break so it falls through into case C, which ends with break">
  <text x="10" y="18" font-size="12" class="t-acc">switch (grade) with grade = 'B'</text>
  <rect x="10" y="40" width="100" height="40" rx="6" class="s-gray f-gray"/><text x="60" y="64" text-anchor="middle" font-size="12" class="t-mute">case 'A': ...</text>
  <rect x="140" y="40" width="120" height="40" rx="6" class="s-amber f-amber" stroke-width="2"/><text x="200" y="58" text-anchor="middle" font-size="12" class="t-amber">case 'B': puts("3")</text><text x="200" y="73" text-anchor="middle" font-size="11" class="t-red">no break!</text>
  <rect x="290" y="40" width="120" height="40" rx="6" class="s-amber f-amber" stroke-width="2"/><text x="350" y="58" text-anchor="middle" font-size="12" class="t-amber">case 'C': puts("2")</text><text x="350" y="73" text-anchor="middle" font-size="11" class="t-green">break;</text>
  <rect x="440" y="40" width="110" height="40" rx="6" class="s-gray f-gray"/><text x="495" y="64" text-anchor="middle" font-size="12" class="t-mute">default: ...</text>
  <path d="M200 28 V36" class="s-blue" stroke-width="2"/><path d="M195 30 L200 38 L205 30 Z" class="d-blue"/>
  <text x="210" y="32" font-size="11" class="t-blue">jump straight to the matching label</text>
  <path d="M260 60 H286" class="s-red" stroke-width="2"/><path d="M282 55 L290 60 L282 65 Z" class="d-red"/>
  <text x="256" y="100" font-size="11" class="t-red">fall-through</text>
  <path d="M350 80 V140 H140" class="s-green" stroke-width="2" fill="none"/><path d="M146 135 L138 140 L146 145 Z" class="d-green"/>
  <rect x="20" y="126" width="118" height="30" rx="6" class="s-green f-green"/><text x="79" y="146" text-anchor="middle" font-size="12" class="t-green">after switch</text>
  <text x="170" y="174" font-size="12" class="t-acc">Output: 3 then 2.  'A' and default never run.</text>
</svg><div class="box"><p class="t">switch rules</p>
<ul>
<li>The expression and every case label must be integer type (<code>int</code>, <code>char</code>, <code>enum</code>); <code>float</code> and strings are not allowed.</li>
<li>Case labels must be constants and unique: <code>case 2+3:</code> is fine, <code>case x:</code> is not.</li>
<li>Without <code>break</code>, execution <b>falls through</b> into the next case.</li>
<li><code>default</code> is optional and can appear anywhere.</li>
</ul></div>

<h2>2. Loops</h2><svg viewBox="0 0 560 250" class="fig" role="img" aria-label="Flowcharts: while checks the condition before the body (entry controlled); do-while runs the body first then checks (exit controlled)">
  <text x="130" y="16" text-anchor="middle" font-size="13" class="t-blue">while (entry controlled)</text>
  <text x="420" y="16" text-anchor="middle" font-size="13" class="t-purple">do-while (exit controlled)</text>
  <polygon points="130,36 200,66 130,96 60,66" class="s-amber f-amber" stroke-width="1.5"/><text x="130" y="70" text-anchor="middle" font-size="12" class="t-amber">condition?</text>
  <rect x="80" y="124" width="100" height="34" rx="5" class="s-blue f-blue" stroke-width="1.5"/><text x="130" y="145" text-anchor="middle" font-size="12" class="t-blue">body</text>
  <rect x="80" y="200" width="100" height="30" rx="5" class="s-green f-green" stroke-width="1.5"/><text x="130" y="219" text-anchor="middle" font-size="12" class="t-green">after loop</text>
  <path d="M130 96 V120 M130 158 V176 H30 V66 H56 M200 66 H240 V215 H184" class="s-gray" stroke-width="1.5" fill="none"/>
  <path d="M125 116 L130 122 L135 116 Z M52 61 L58 66 L52 71 Z M188 210 L182 215 L188 220 Z" class="d-gray"/>
  <text x="138" y="112" font-size="11" class="t-green">true</text><text x="206" y="60" font-size="11" class="t-red">false</text>
  <text x="34" y="190" font-size="10" class="t-mute">may run 0 times</text>
  <rect x="370" y="36" width="100" height="34" rx="5" class="s-purple f-purple" stroke-width="1.5"/><text x="420" y="57" text-anchor="middle" font-size="12" class="t-purple">body</text>
  <polygon points="420,100 490,130 420,160 350,130" class="s-amber f-amber" stroke-width="1.5"/><text x="420" y="134" text-anchor="middle" font-size="12" class="t-amber">condition?</text>
  <rect x="370" y="200" width="100" height="30" rx="5" class="s-green f-green" stroke-width="1.5"/><text x="420" y="219" text-anchor="middle" font-size="12" class="t-green">after loop</text>
  <path d="M420 24 V32 M420 70 V96 M490 130 H530 V53 H474 M420 160 V196" class="s-gray" stroke-width="1.5" fill="none"/>
  <path d="M415 92 L420 98 L425 92 Z M478 48 L472 53 L478 58 Z M415 192 L420 198 L425 192 Z" class="d-gray"/>
  <text x="496" y="124" font-size="11" class="t-green">true</text><text x="428" y="182" font-size="11" class="t-red">false</text>
  <text x="300" y="100" font-size="10" class="t-mute">runs at</text><text x="300" y="112" font-size="10" class="t-mute">least once</text>
</svg>
<div class="tw"><table>
<tr><th>Feature</th><th class="l">while</th><th class="l">do-while</th><th class="l">for</th></tr>
<tr><td>Syntax</td><td class="l"><code>while (c) { body }</code></td><td class="l"><code>do { body } while (c);</code></td><td class="l"><code>for (init; c; update) { body }</code></td></tr>
<tr><td>Type</td><td class="l">entry controlled</td><td class="l">exit controlled</td><td class="l">entry controlled</td></tr>
<tr><td>Minimum runs</td><td class="l">0</td><td class="l"><b>1</b></td><td class="l">0</td></tr>
<tr><td>Best for</td><td class="l">unknown count (digits of a number)</td><td class="l">menus, input validation</td><td class="l">known count (1 to n)</td></tr>
<tr><td>Semicolon</td><td class="l">none after <code>)</code></td><td class="l"><b>required</b> after <code>while (c)</code></td><td class="l">none after <code>)</code></td></tr>
</table></div>
<div class="box"><p class="t">Jump statements</p>
<ul>
<li><code>break</code>: leave the innermost loop or switch immediately.</li>
<li><code>continue</code>: skip the rest of this iteration; in a <code>for</code> loop the update still runs.</li>
<li><code>goto label;</code>: jumps to <code>label:</code> in the same function. Legal but avoided; acceptable only to escape deeply nested loops.</li>
<li><code>return</code>: leaves the function.</li>
</ul></div>
<div class="box formula"><p class="t">Counting iterations of a for loop</p>
<p>For <code>for (i = a; i &lt;= b; i += s)</code> with $s > 0$: the body runs $\left\lfloor \frac{b-a}{s} \right\rfloor + 1$ times (if $a \le b$).</p></div>

<div class="reveal"><button type="button" class="btn">Try it first: count the iterations</button><div hidden>
<p>How many times does the body of <code>for (i = 3; i &lt;= 40; i += 4)</code> run?</p>
<p><b>Answer: 10.</b> Using the box formula: $\lfloor (40-3)/4 \rfloor + 1 = 9 + 1 = 10$ (i = 3, 7, ..., 39).</p></div></div><div class="box exam"><p class="t">In your past papers</p>
<ul>
<li>FAT D2 April 2026, Q1 (10 marks): compare break and continue, and while and do-while, with sample code.</li>
<li>CAT-1 D2 2025-26, Q1 (10 marks): slab-wise mobile bill for n customers (else-if ladder inside a for loop).</li>
<li>CAT-1 A1 January 2026 (Chennai), Q4 (10 marks): resort billing with age-based and weekend discounts (worked example 9 below).</li>
</ul>
<p>Every CAT-1 so far has had at least one 10-mark "write a C program" built on an else-if ladder inside a loop.</p></div><div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Write a program using an else-if ladder that reads marks (0-100) and prints a grade on the scale S (90+), A (80+), B (70+), C (60+), D (50+), E (40+), F (below 40).</p>
<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    int marks;
    char grade;
    printf("Enter marks (0-100):\n");
    scanf("%d", &amp;marks);
    if (marks &lt; 0 || marks &gt; 100)
    {
        printf("Invalid marks\n");
        return 1;
    }
    if (marks &gt;= 90)      grade = 'S';
    else if (marks &gt;= 80) grade = 'A';
    else if (marks &gt;= 70) grade = 'B';
    else if (marks &gt;= 60) grade = 'C';
    else if (marks &gt;= 50) grade = 'D';
    else if (marks &gt;= 40) grade = 'E';
    else                  grade = 'F';
    printf("Grade = %c\n", grade);
    return 0;
}</code></pre>
<p>Input:</p>
<pre><code>78</code></pre>
<p class="sol">Solution</p>
<ol>
<li>78 passes the validity check.</li>
<li>The ladder is tested top to bottom: $78 \ge 90$ false, $78 \ge 80$ false, $78 \ge 70$ true, so grade = B and the rest are skipped.</li>
<li>Because earlier conditions already failed, there is no need to write <code>marks &gt;= 70 &amp;&amp; marks &lt; 80</code>.</li>
</ol>
<p class="ans">Output:</p>
<pre><code>Enter marks (0-100):
Grade = B</code></pre>
</div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Predict the output (switch fall-through and loop traps).</p>
<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    int x = 2, i, n = 10;
    switch (x)
    {
        case 1: printf("one ");
        case 2: printf("two ");
        case 3: printf("three ");
                break;
        default: printf("other ");
    }
    printf("\n");
    for (i = 0; i &lt; 10; i += 3);
    printf("%d\n", i);
    do
    {
        printf("%d ", n);
        n++;
    } while (n &lt; 5);
    printf("\n");
    for (i = 1; i &lt;= 10; i++)
    {
        if (i % 3 == 0) continue;
        if (i &gt; 8) break;
        printf("%d ", i);
    }
    printf("\n");
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol>
<li>x = 2 jumps to <code>case 2</code>, prints "two ", has no break so falls into case 3, prints "three ", then breaks.</li>
<li>The <code>;</code> right after the <code>for(...)</code> is an empty body. The loop just counts: i = 0, 3, 6, 9, 12; it stops at 12, which is printed once.</li>
<li>do-while runs the body before testing: prints 10, then $11 &lt; 5$ is false. Runs exactly once.</li>
<li>i = 1, 2 printed; 3 skipped; 4, 5 printed; 6 skipped; 7, 8 printed; 9 skipped by continue; 10: $10 > 8$, break.</li>
</ol>
<p class="ans">Output:</p>
<pre><code>two three
12
10
1 2 4 5 7 8 </code></pre>
</div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Write a program to find the reverse and the sum of digits of a number and check whether it is a palindrome. Trace it for 12321.</p>
<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    int n, temp, rev = 0, sum = 0, digit;
    printf("Enter a positive integer:\n");
    scanf("%d", &amp;n);
    temp = n;
    while (temp &gt; 0)
    {
        digit = temp % 10;
        rev = rev * 10 + digit;
        sum = sum + digit;
        temp = temp / 10;
    }
    printf("Reverse = %d\nSum of digits = %d\n", rev, sum);
    if (rev == n)
        printf("%d is a palindrome\n", n);
    else
        printf("%d is not a palindrome\n", n);
    return 0;
}</code></pre>
<p>Input:</p>
<pre><code>12321</code></pre>
<p class="sol">Solution</p>
<div class="tw"><table>
<tr><th>Pass</th><th>digit = temp%10</th><th>rev</th><th>sum</th><th>temp after /10</th></tr>
<tr><td>1</td><td>1</td><td>1</td><td>1</td><td>1232</td></tr>
<tr><td>2</td><td>2</td><td>12</td><td>3</td><td>123</td></tr>
<tr><td>3</td><td>3</td><td>123</td><td>6</td><td>12</td></tr>
<tr><td>4</td><td>2</td><td>1232</td><td>8</td><td>1</td></tr>
<tr><td>5</td><td>1</td><td>12321</td><td>9</td><td>0 (loop ends)</td></tr>
</table></div>
<ol>
<li>We copy n into temp because the loop destroys temp; n is needed for the palindrome comparison.</li>
<li>rev equals n, so it is a palindrome.</li>
</ol>
<p class="ans">Output:</p>
<pre><code>Enter a positive integer:
Reverse = 12321
Sum of digits = 9
12321 is a palindrome</code></pre>
</div>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">Print a number triangle and a star pyramid of 4 rows using nested loops.</p>
<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    int n = 4, i, j;
    for (i = 1; i &lt;= n; i++)
    {
        for (j = 1; j &lt;= i; j++)
            printf("%d ", j);
        printf("\n");
    }
    for (i = 1; i &lt;= n; i++)
    {
        for (j = 1; j &lt;= n - i; j++)
            printf(" ");
        for (j = 1; j &lt;= 2 * i - 1; j++)
            printf("*");
        printf("\n");
    }
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol>
<li>Outer loop = rows. In the triangle, row i prints the numbers 1 to i.</li>
<li>In the pyramid, row i prints $n - i$ spaces, then $2i - 1$ stars: 1, 3, 5, 7 stars.</li>
</ol>
<p class="ans">Output:</p>
<pre><code>1
1 2
1 2 3
1 2 3 4
   *
  ***
 *****
*******</code></pre>
</div>


<h2>From your class slides: the loop programs</h2>
<p>The slides teach each control statement with a small program. They are reproduced below in corrected, standard C (int main, return 0, matching format specifiers) and run with gcc.</p>
<div class="wex"><p class="lab">Worked example 5 (from your class slides: sum and average with for)</p>
<p class="q">Read n numbers and print their sum and average. Run it for n = 4 with 2.5, 3.5, 4 and 6.</p>
<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    int n, i;
    float a, sum = 0, av;
    printf("How many numbers?\n");
    scanf("%d", &amp;n);
    for (i = 0; i &lt;= n - 1; i++)
    {
        printf("Enter a number\n");
        scanf("%f", &amp;a);
        sum = sum + a;
    }
    av = sum / n;
    printf("sum=%.2f\n", sum);        /* %f for float, not %d */
    printf("Average=%.2f\n", av);
    return 0;
}</code></pre><p class="sol">Solution</p>
<ol><li>The loop runs for i = 0 to n-1, i.e. exactly n times.</li>
<li>sum = 2.5 + 3.5 + 4 + 6 = 16; average = 16 / 4 = 4.</li>
<li>sum and average are float, so they must be printed with <code>%f</code>. The slide prints them with <code>%d</code>, which is undefined behaviour and prints garbage.</li>
</ol>
<p>Input:</p><pre><code>4
2.5 3.5 4 6</code></pre>
<p class="ans">Output:</p>
<pre><code>How many numbers?
Enter a number
Enter a number
Enter a number
Enter a number
sum=16.00
Average=4.00</code></pre></div>
<div class="wex"><p class="lab">Worked example 6 (from your class slides: nested for trace)</p>
<p class="q">Trace the nested loop program (the slide calls it "display a name 15 times", but it actually prints digits). How many digits are printed in total?</p>
<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    printf("Nested for loop\n");
    for (int i = 0; i &lt;= 2; i++)
    {
        printf("%d", i);
        for (int j = 0; j &lt;= 2; j++)
        {
            printf("%d", j);
            for (int k = 0; k &lt;= 2; k++)
                printf("%d", k);
        }
        printf("\n");     /* added so each i starts a new line */
    }
    return 0;
}</code></pre><p class="sol">Solution</p>
<ol><li>For each i (0, 1, 2) the outer loop prints i once.</li>
<li>Inside, for each j (0, 1, 2) it prints j, then the innermost loop prints 0 1 2.</li>
<li>So one i-line is: i, then "0012" for j=0, "1012" for j=1, "2012" for j=2.</li>
<li>Digits printed $= 3 + 3 \times 3 + 3 \times 3 \times 3 = 3 + 9 + 27 = 39$. A newline after each i (added here) makes it readable.</li>
</ol>
<p class="ans">Output:</p>
<pre><code>Nested for loop
0001210122012
1001210122012
2001210122012</code></pre></div>
<div class="wex"><p class="lab">Worked example 7 (from your class slides: while and do-while)</p>
<p class="q">Find the sum of the first 100 natural numbers with while, and the sum of even numbers up to max with do-while. Run with max = 10.</p>
<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    int sum = 0, digit = 1, max;
    while (digit &lt;= 100)          /* entry-controlled */
    {
        sum += digit;
        digit++;
    }
    printf("1+2+3+...+100=%d\n", sum);

    printf("enter a number\n");
    scanf("%d", &amp;max);
    sum = 0;
    digit = 2;
    do                            /* exit-controlled */
    {
        sum = sum + digit;
        digit = digit + 2;
    } while (digit &lt;= max);
    printf("2+4+...+%d: sum=%d\n", max, sum);
    return 0;
}</code></pre><p class="sol">Solution</p>
<ol><li>while: digit runs 1..100, sum $= \frac{100 \times 101}{2} = 5050$.</li>
<li>do-while: digit = 2, 4, 6, 8, 10 is added; sum = 30. After adding 10, digit becomes 12 and the test 12 &lt;= 10 fails.</li>
<li>Even if max were 1, the do-while body would still run once and add 2: the test is at the bottom.</li>
</ol>
<p>Input:</p><pre><code>10</code></pre>
<p class="ans">Output:</p>
<pre><code>1+2+3+...+100=5050
enter a number
2+4+...+10: sum=30</code></pre></div>
<div class="wex"><p class="lab">Worked example 8 (from your class slides: break, goto and digit programs)</p>
<p class="q">The slides use break to stop reading at a non-positive number, goto to print the larger of two numbers, a do-while to reverse digits, and goto to repeat the digit sum until one digit remains. Give the outputs for inputs 5 8 -2; 12 47; 1234; 98765.</p>
<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    int a, i = 0;
    while (i &lt;= 10)
    {
        printf("Enter a number\n");
        scanf("%d", &amp;a);
        if (a &lt;= 0)
        {
            printf("Zero or negative value found\n");
            break;            /* leave the loop at once */
        }
        i++;
    }
    printf("Positive numbers read: %d\n", i);
    return 0;
}</code></pre><pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    int a, b;
    printf("Enter two numbers\n");
    scanf("%d%d", &amp;a, &amp;b);
    if (a &gt; b)
        goto output1;
    else
        goto output2;
output1:
    printf("largest value=%d\n", a);
    goto stop;
output2:
    printf("largest value=%d\n", b);
stop:
    return 0;
}</code></pre><pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    int r, n;
    printf("enter the number\n");
    scanf("%d", &amp;n);
    printf("reversed number is ");
    do
    {
        r = n % 10;
        n = n / 10;
        printf("%d", r);
    } while (n != 0);
    printf("\n");
    return 0;
}</code></pre><pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    int s, n, n1;
    printf("enter the number\n");
    scanf("%d", &amp;n);
    printf("the given number is %d\n", n);
    s = 0;
a:  do
    {
        n1 = n % 10;
        s = s + n1;
        n = n / 10;
    } while (n != 0);
    if (s &gt; 9)
    {
        printf("partial sum = %d\n", s);
        n = s;
        s = 0;
        goto a;
    }
    else
        printf("sum of digit is %d\n", s);
    return 0;
}</code></pre><p class="sol">Solution</p>
<ol><li>break: 5 and 8 are positive (i becomes 2); -2 triggers the message and break leaves the loop.</li>
<li>goto: 12 &gt; 47 is false, so control jumps to output2 and prints 47; output1 is skipped because of the jump, and output2 falls through to stop.</li>
<li>Reverse: 1234 % 10 = 4, then 123 % 10 = 3, 2, 1: prints 4321.</li>
<li>Digit sum: 9+8+7+6+5 = 35 &gt; 9, so n = 35 and goto a; 3 + 5 = 8, a single digit (this is the digital root).</li>
</ol>
<p class="ans">Outputs (four separate runs):</p>
<pre><code>Enter a number
Enter a number
Enter a number
Zero or negative value found
Positive numbers read: 2</code></pre><pre><code>Enter two numbers
largest value=47</code></pre><pre><code>enter the number
reversed number is 4321</code></pre><pre><code>enter the number
the given number is 98765
partial sum = 35
sum of digit is 8</code></pre></div>
<div class="wex"><p class="lab">Worked example 9 (click through: break and continue in nested loops)</p>
<p class="q">Predict the output.</p>
<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    int i, j;
    for (i = 1; i &lt;= 3; i++) {
        for (j = 1; j &lt;= 3; j++) {
            if (j == 2) continue;
            if (i == 3) break;
            printf("%d%d ", i, j);
        }
    }
    printf("| i=%d\n", i);
    return 0;
}</code></pre>
<div class="steps">
<div class="st">i = 1, j = 1: neither condition is true, print <code>11</code>.</div>
<div class="st">i = 1, j = 2: <code>continue</code> skips the rest of the inner body; <code>j++</code> still runs. j = 3: print <code>13</code>. Inner loop ends.</div>
<div class="st">i = 2: same pattern, prints <code>21</code> and <code>23</code>.</div>
<div class="st">i = 3, j = 1: <code>j == 2</code> is false, <code>i == 3</code> is true, so <code>break</code> leaves the <b>inner</b> loop only. The outer loop goes on: i becomes 4.</div>
<div class="st">i = 4 fails <code>i &lt;= 3</code>; the outer loop ends and the last printf shows i = 4.</div>
</div>
<p class="ans">Output:</p>
<pre><code>11 13 21 23 | i=4</code></pre></div><div class="wex"><p class="lab">Worked example 10 (CAT-1 A1 January 2026, Chennai, Q4)</p>
<p class="q">A resort charges a fixed 750 rupees per person per visit. Age-based discounts: 35% for age 65 and above, 25% for 45 to 64, 15% for 10 or below, none for 11 to 44. Guests above 105 are excluded from billing. A weekend visit gets an additional 5% on the bill after the age-based discount. The total discount per guest is capped at 300 rupees. Read N (5 to 60), then for each guest the age (1 to 120) and visit type (1 weekday, 2 weekend); print each valid guest's bill and the total collected.</p>
<p class="sol">Solution</p>
<ol>
<li>Validate N, age and visit type with do-while loops (the input must be read at least once).</li>
<li>Age discount with an else-if ladder, checking from the highest age band down.</li>
<li>Weekend discount = 5% of (750 - age discount). Total discount = sum, limited to 300 with an if.</li>
<li>Skip guests above 105 with <code>continue</code>, so they add nothing to the total.</li>
</ol>
<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    int n, i, age, visit;
    double bill, disc, total = 0;
    do {
        printf("Number of guests (5-60): ");
        scanf("%d", &amp;n);
    } while (n &lt; 5 || n &gt; 60);
    for (i = 1; i &lt;= n; i++) {
        do {
            printf("Guest %d age (1-120) and visit (1/2): ", i);
            scanf("%d %d", &amp;age, &amp;visit);
        } while (age &lt; 1 || age &gt; 120 || (visit != 1 &amp;&amp; visit != 2));
        if (age &gt; 105) {
            printf("\nGuest %d excluded\n", i);
            continue;
        }
        if (age &gt;= 65)      disc = 0.35 * 750;
        else if (age &gt;= 45) disc = 0.25 * 750;
        else if (age &lt;= 10) disc = 0.15 * 750;
        else                disc = 0;
        if (visit == 2)
            disc += 0.05 * (750 - disc);
        if (disc &gt; 300)
            disc = 300;
        bill = 750 - disc;
        total += bill;
        printf("\nGuest %d bill = %.3f\n", i, bill);
    }
    printf("Total collected = %.3f\n", total);
    return 0;
}</code></pre>
<p>Run with N = 5 and guests (70, weekend), (50, weekday), (8, weekend), (30, weekday), (110, weekend):</p>
<pre><code>Guest 1 bill = 463.125
Guest 2 bill = 562.500
Guest 3 bill = 605.625
Guest 4 bill = 750.000
Guest 5 excluded
Total collected = 2381.250</code></pre>
<p class="ans">Check guest 1: 35% of 750 = 262.5, bill 487.5; weekend 5% of 487.5 = 24.375; total discount 286.875 (under the 300 cap); bill 463.125. (Prompts are not shown in the output above.)</p></div>
<div class="box note"><p class="t">Analyse the cap</p><p>With these rates the largest possible discount is $262.5 + 0.05 \times 487.5 = 286.875$, so the 300 cap can never actually apply. Still code it: the examiner gives marks for every stated condition, and the rates might change.</p></div><div class="box tip"><p class="t">Exam tip: billing and slab programs</p>
<ul><li>Write the slab or band conditions in order (highest first, or lowest first) so each <code>else if</code> needs only one comparison.</li>
<li>Apply conditions in the order the question states them (here: age discount, then weekend on the reduced bill, then the cap).</li>
<li>Validate input ranges with <code>do { read } while (invalid);</code>. It earns the marks for "where 5 &le; N &le; 60".</li>
<li>Show one hand-checked sample output line.</li></ul></div><div class="box warn"><p class="t">Slide corrections (control statements)</p>
<ul>
<li>The for-loop slide prints the float <code>sum</code> and <code>av</code> with <code>%d</code>; use <code>%f</code>. It also declares <code>float a</code> twice, which does not compile.</li>
<li>The nested-for slide is titled "display a name 15 times" but prints 39 digits and no name.</li>
<li>In the continue slide, <code>i++</code> is skipped for a non-positive input, so negative numbers are not counted and the loop keeps asking until 11 positive numbers arrive.</li>
<li><code>void main()</code>, <code>getch()</code> and <code>conio.h</code> are Turbo C habits. Standard C needs <code>int main(void)</code> with <code>return 0;</code>; gcc has no <code>conio.h</code>.</li>
</ul></div>
<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li><code>if (x = 0)</code> assigns 0 and is always false; <code>if (x = 5)</code> is always true. Use <code>==</code>.</li>
<li>A semicolon after <code>if (...)</code>, <code>while (...)</code> or <code>for (...)</code> makes an empty body.</li>
<li>Missing <code>;</code> after <code>do { } while (c)</code>.</li>
<li>Forgetting <code>break</code> in switch cases (unless fall-through is intended).</li>
<li>Using <code>case 2.5:</code> or <code>case "yes":</code>: case labels must be integer constants.</li>
<li>Infinite loops: <code>while (i &lt; 10)</code> with no change to i inside, or <code>for (i = 10; i &gt; 0; i++)</code>.</li>
</ul></div>
<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Which loop runs at least once?</div><div class="bk">do-while (exit controlled). It needs a semicolon after <code>while (c)</code>.</div></div>
<div class="flip"><div class="fr">break vs continue?</div><div class="bk">break leaves the innermost loop/switch; continue skips to the next iteration (update still runs in for).</div></div>
<div class="flip"><div class="fr">What may a case label be?</div><div class="bk">An integer constant expression (int or char constant); no variables, ranges, floats or strings; no duplicates.</div></div>
<div class="flip"><div class="fr">Missing break in a case?</div><div class="bk">Fall-through: the following cases also run until a break or the end of switch.</div></div>
<div class="flip"><div class="fr">Dangling else pairs with?</div><div class="bk">The nearest unmatched if above it.</div></div>
<div class="flip"><div class="fr">Iterations of <code>for (i=a; i&lt;=b; i+=s)</code>?</div><div class="bk">$\lfloor (b-a)/s \rfloor + 1$ when $a \le b$.</div></div>
<div class="flip"><div class="fr"><code>for (i = 0; i &lt; 5; i++);</code> then print i?</div><div class="bk">5: the semicolon is an empty loop body.</div></div>
<div class="flip"><div class="fr">Value tested as false in C?</div><div class="bk">Only 0. Any non-zero value (even -1) is true.</div></div>
</div>`,
  quiz: [
    {"q":"Which loop always executes its body at least once?","o":["for","while","do-while","None of them"],"a":2,"w":"do-while tests the condition after the body (exit-controlled)."},
    {"q":"Predict the output.<pre><code>#include &lt;stdio.h&gt;\nint main(void)\n{\n    int x = 7;\n    if (x = 0)\n        printf(\"A\");\n    else\n        printf(\"B\");\n    printf(\"%d\", x);\n    return 0;\n}</code></pre>","o":["A7","B7","B0","A0"],"a":2,"w":"x = 0 assigns 0, the condition is false, B is printed, and x is now 0."},
    {"q":"Predict the output.<pre><code>#include &lt;stdio.h&gt;\nint main(void)\n{\n    int i;\n    for (i = 1; i &lt;= 5; i++)\n    {\n        if (i == 3) continue;\n        if (i == 5) break;\n        printf(\"%d\", i);\n    }\n    return 0;\n}</code></pre>","o":["1245","124","12","12345"],"a":1,"w":"3 is skipped by continue, and the loop stops at 5 before printing it."},
    {"q":"Which case label is INVALID in a switch?","o":["case 'A':","case 3+4:","case 2.5:","case 100:"],"a":2,"w":"Case labels must be integer constant expressions; 2.5 is a floating constant."},
    {"q":"How many times does the body of <code>for (i = 10; i &gt; 0; i -= 3)</code> run?","o":["3","4","10","Infinite"],"a":1,"w":"i takes the values 10, 7, 4, 1; then i = -2 fails the test."},
    {"q":"Predict the output.<pre><code>#include &lt;stdio.h&gt;\nint main(void)\n{\n    int i = 0;\n    while (i &lt; 5)\n        i++;\n    printf(\"%d\", i);\n    return 0;\n}</code></pre>","o":["4","5","6","01234"],"a":1,"w":"The loop stops when i reaches 5; only the final value is printed."},
    {"q":"Predict the output.<pre><code>#include &lt;stdio.h&gt;\nint main(void)\n{\n    int a = 5, b = 10;\n    if (a &gt; 10)\n        if (b &gt; 5)\n            printf(\"X\");\n    else\n        printf(\"Y\");\n    printf(\"Z\");\n    return 0;\n}</code></pre>","o":["XZ","YZ","Z","XYZ"],"a":2,"w":"The else belongs to the nearest if (b > 5). The outer if is false, so nothing inside runs; only Z is printed."},
    {"q":"How many digits does the slide's three-level nested for loop (i, j, k each 0 to 2, printing i, j and k at their levels) print?","o":["15","27","39","9"],"a":2,"w":"3 values of i + 9 of j + 27 of k = 39."},
    {"q":"With max = 1, what sum does the slide's do-while program (digit starts at 2, adds 2 each time while digit &lt;= max) print?","o":["0","2","1","Nothing; the loop does not run"],"a":1,"w":"A do-while body runs once before the test, so 2 is added before 4 &lt;= 1 fails."},
    {"q":"In <code>for (i = 1; i &lt;= 6; i++) { if (i == 4) continue; printf(\"%d \", i); }</code> the output is:","o":["1 2 3","1 2 3 5 6","1 2 3 4 5 6","4"],"a":1,"w":"continue skips only the rest of the body for i = 4; the loop goes on."},
    {"q":"How many times does the body of <code>for (i = 1; i &lt; 20; i *= 3)</code> run?","o":["3","6","7","Infinite"],"a":0,"w":"i takes 1, 3, 9; the next value 27 fails i &lt; 20. The +s formula does not apply because i is multiplied, not increased by a fixed step."},
    {"q":"Predict the output.<pre><code>#include &lt;stdio.h&gt;\nint main(void)\n{\n    int a = 5;\n    if (a &gt; 10)\n        if (a &gt; 20) printf(\"A\");\n    else printf(\"B\");\n    printf(\"!\");\n    return 0;\n}</code></pre>","o":["<code>B!</code>","<code>!</code>","<code>AB!</code>","<code>A!</code>"],"a":1,"w":"The else belongs to the nearest if, (a &gt; 20), whatever the indentation says. The outer if (a &gt; 10) is false, so neither inner branch runs; only ! is printed."},
    {"q":"Predict the output.<pre><code>#include &lt;stdio.h&gt;\nint main(void)\n{\n    char g = 'B';\n    switch (g) {\n        case 'A': printf(\"4\");\n        case 'B': printf(\"3\");\n        case 'C': printf(\"2\"); break;\n        default:  printf(\"0\");\n    }\n    return 0;\n}</code></pre>","o":["3","32","320","4320"],"a":1,"w":"Control jumps to case 'B', prints 3, falls through (no break) into case 'C', prints 2 and breaks. case 'A' is never entered, and break stops default from running."},
    {"q":"Predict the output.<pre><code>#include &lt;stdio.h&gt;\nint main(void)\n{\n    int x = 3, c = 0;\n    while (x--)\n        c++;\n    printf(\"%d %d\", c, x);\n    return 0;\n}</code></pre>","o":["3 0","3 -1","2 0","4 -1"],"a":1,"w":"x-- tests the old value: 3, 2, 1 are true (c becomes 3), then 0 is false, but the decrement still happens, leaving x = -1."},
    {"q":"A <code>goto</code> label can be the target of a jump from:","o":["Any function in the file","Only the same function","Only an inner loop","Only main()"],"a":1,"w":"A label has function scope: goto can only jump within the function where the label is written. It is not limited to loops or to main."}
  ],
  exam: [
    {"q":"Compare while, do-while and for loops with syntax, flow of control and one example each. Which would you choose to print the digits of a number in reverse, and why?","m":10,"ans":"<div class=\"tw\"><table>\n<tr><th class=\"l\">while</th><th class=\"l\">do-while</th><th class=\"l\">for</th></tr>\n<tr><td class=\"l\"><code>while (cond) { body }</code></td><td class=\"l\"><code>do { body } while (cond);</code></td><td class=\"l\"><code>for (init; cond; update) { body }</code></td></tr>\n<tr><td class=\"l\">Entry controlled: test, then body</td><td class=\"l\">Exit controlled: body, then test</td><td class=\"l\">Entry controlled; init once, test, body, update, test...</td></tr>\n<tr><td class=\"l\">May run 0 times</td><td class=\"l\">Runs at least once</td><td class=\"l\">May run 0 times</td></tr>\n<tr><td class=\"l\">Unknown number of iterations</td><td class=\"l\">Menus, input validation</td><td class=\"l\">Known number of iterations</td></tr>\n</table></div>\n<p>Flow: while: start, check condition; if true run body and go back to the check, else exit. do-while: start, run body, check condition; if true go back to the body. for: init, check, body, update, back to check.</p>\n<pre><code>#include &lt;stdio.h&gt;\nint main(void)\n{\n    int i = 1, n = 4721, choice;\n    while (i &lt;= 3) { printf(\"%d \", i); i++; }\n    printf(\"\\n\");\n    do { choice = 0; printf(\"menu shown once\\n\"); } while (choice != 0);\n    for (i = 5; i &gt;= 1; i--) printf(\"%d \", i);\n    printf(\"\\n\");\n    while (n &gt; 0) { printf(\"%d\", n % 10); n /= 10; }\n    printf(\"\\n\");\n    return 0;\n}</code></pre>\n<p>Output:</p>\n<pre><code>1 2 3\nmenu shown once\n5 4 3 2 1\n1274</code></pre>\n<p><b>Choice:</b> a while loop for digits, because the number of digits is not known in advance and a value of 0 digits to process (n = 0) should not enter the loop.</p>"},
    {"q":"Write a menu-driven calculator using switch that reads a choice (1 add, 2 subtract, 3 multiply, 4 divide) and two numbers, and handles division by zero and invalid choices.","m":10,"ans":"<pre><code>#include &lt;stdio.h&gt;\nint main(void)\n{\n    int choice;\n    double a, b;\n    printf(\"1.Add 2.Subtract 3.Multiply 4.Divide\\n\");\n    printf(\"Enter choice and two numbers:\\n\");\n    scanf(\"%d %lf %lf\", &amp;choice, &amp;a, &amp;b);\n    switch (choice)\n    {\n        case 1: printf(\"Result = %.2f\\n\", a + b); break;\n        case 2: printf(\"Result = %.2f\\n\", a - b); break;\n        case 3: printf(\"Result = %.2f\\n\", a * b); break;\n        case 4:\n            if (b == 0)\n                printf(\"Division by zero not allowed\\n\");\n            else\n                printf(\"Result = %.2f\\n\", a / b);\n            break;\n        default: printf(\"Invalid choice\\n\");\n    }\n    return 0;\n}</code></pre>\n<p>Input:</p>\n<pre><code>4 15 4</code></pre>\n<p>Output:</p>\n<pre><code>1.Add 2.Subtract 3.Multiply 4.Divide\nEnter choice and two numbers:\nResult = 3.75</code></pre>\n<p>Points the examiner looks for: break in every case, default case, division-by-zero check, %lf in scanf for double.</p>"},
    {"q":"Write programs to print (a) all prime numbers between 1 and 50 and (b) all Armstrong numbers between 1 and 1000 (a number equal to the sum of its digits each raised to the number of digits).","m":10,"ans":"<p><b>(a) Primes.</b> n is prime if no i with $2 \\le i \\le \\sqrt{n}$ divides it; testing <code>i * i &lt;= n</code> avoids sqrt.</p>\n<pre><code>#include &lt;stdio.h&gt;\nint main(void)\n{\n    int n, i, isPrime;\n    for (n = 2; n &lt;= 50; n++)\n    {\n        isPrime = 1;\n        for (i = 2; i * i &lt;= n; i++)\n            if (n % i == 0) { isPrime = 0; break; }\n        if (isPrime)\n            printf(\"%d \", n);\n    }\n    printf(\"\\n\");\n    return 0;\n}</code></pre>\n<p>Output:</p>\n<pre><code>2 3 5 7 11 13 17 19 23 29 31 37 41 43 47 </code></pre>\n<p><b>(b) Armstrong numbers.</b> Count digits d, then add each digit to the power d. Example: $153 = 1^3 + 5^3 + 3^3 = 1 + 125 + 27$.</p>\n<pre><code>#include &lt;stdio.h&gt;\nint main(void)\n{\n    int n, t, digits, sum, d, p, k;\n    for (n = 1; n &lt;= 1000; n++)\n    {\n        t = n; digits = 0;\n        while (t &gt; 0) { digits++; t /= 10; }\n        t = n; sum = 0;\n        while (t &gt; 0)\n        {\n            d = t % 10;\n            p = 1;\n            for (k = 0; k &lt; digits; k++) p *= d;\n            sum += p;\n            t /= 10;\n        }\n        if (sum == n)\n            printf(\"%d \", n);\n    }\n    printf(\"\\n\");\n    return 0;\n}</code></pre>\n<p>Output:</p>\n<pre><code>1 2 3 4 5 6 7 8 9 153 370 371 407 </code></pre>\n<p>Check 370: $27 + 343 + 0 = 370$. 371: $27 + 343 + 1$. 407: $64 + 0 + 343$.</p>"},
    {"q":"FAT-style (asked in FAT D2 April 2026, Q1): Compare the following with sample code: (a) break and continue [5] (b) while and do-while [5].","m":10,"ans":"<div class=\"tw\"><table>\n<tr><th class=\"l\">break</th><th class=\"l\">continue</th></tr>\n<tr><td class=\"l\">Terminates the innermost loop (or switch) at once</td><td class=\"l\">Skips the rest of the current iteration only</td></tr>\n<tr><td class=\"l\">Control goes to the statement after the loop</td><td class=\"l\">Control goes to the next test (while) or update (for)</td></tr>\n<tr><td class=\"l\">Used in loops and switch</td><td class=\"l\">Used only in loops</td></tr>\n</table></div>\n<div class=\"tw\"><table>\n<tr><th class=\"l\">while</th><th class=\"l\">do-while</th></tr>\n<tr><td class=\"l\">Entry-controlled: condition tested first</td><td class=\"l\">Exit-controlled: condition tested after the body</td></tr>\n<tr><td class=\"l\">Body may run zero times</td><td class=\"l\">Body runs at least once</td></tr>\n<tr><td class=\"l\"><code>while (c) { ... }</code> no semicolon after</td><td class=\"l\"><code>do { ... } while (c);</code> semicolon required</td></tr>\n</table></div>\n<p>Sample program:</p><pre><code>#include &lt;stdio.h&gt;\nint main(void)\n{\n    int i;\n    printf(\"break   : \");\n    for (i = 1; i &lt;= 6; i++)\n    {\n        if (i == 4) break;      /* loop ends at 4 */\n        printf(\"%d \", i);\n    }\n    printf(\"\\ncontinue: \");\n    for (i = 1; i &lt;= 6; i++)\n    {\n        if (i == 4) continue;   /* only 4 is skipped */\n        printf(\"%d \", i);\n    }\n    i = 10;\n    printf(\"\\nwhile   : \");\n    while (i &lt; 5)               /* condition false at once: 0 runs */\n    {\n        printf(\"%d \", i);\n        i++;\n    }\n    i = 10;\n    printf(\"\\ndo-while: \");\n    do                          /* body runs once before the test */\n    {\n        printf(\"%d \", i);\n        i++;\n    } while (i &lt; 5);\n    printf(\"\\n\");\n    return 0;\n}</code></pre><p>Output:</p><pre><code>break   : 1 2 3 \ncontinue: 1 2 3 5 6 \nwhile   : \ndo-while: 10 </code></pre><p>The while loop prints nothing because 10 &lt; 5 is false at entry; the do-while prints 10 once before testing.</p>"},
    {"q":"CAT-style (asked in CAT-1 D2 2025-26, Q1): Write a C program to generate the monthly mobile bill for n customers: first 200 calls at Rs 0.80 per call, next 300 calls at Rs 0.50, calls above 500 at Rs 0.30; if the bill exceeds Rs 1000 add a 10% surcharge; the minimum bill is Rs 150. Print serial number, name, calls and bill.","m":10,"ans":"<p><b>Slab logic:</b> calls &lt;= 200: $0.80c$; 201-500: $160 + 0.50(c - 200)$; above 500: $160 + 150 + 0.30(c - 500)$ (because $200 \\times 0.80 = 160$ and $300 \\times 0.50 = 150$).</p><pre><code>#include &lt;stdio.h&gt;\nint main(void)\n{\n    int n, calls, i;\n    char name[30];\n    float bill;\n    printf(\"Enter number of customers: \");\n    scanf(\"%d\", &amp;n);\n    for (i = 1; i &lt;= n; i++)\n    {\n        printf(\"\\nEnter customer name and number of calls: \");\n        scanf(\"%29s %d\", name, &amp;calls);\n        if (calls &lt;= 200)\n            bill = calls * 0.80f;\n        else if (calls &lt;= 500)\n            bill = 200 * 0.80f + (calls - 200) * 0.50f;\n        else\n            bill = 200 * 0.80f + 300 * 0.50f + (calls - 500) * 0.30f;\n        if (bill &gt; 1000)\n            bill = bill + 0.10f * bill;    /* 10% surcharge */\n        if (bill &lt; 150)\n            bill = 150;                    /* minimum bill */\n        printf(\"%d\\t%-10s\\t%d\\t%.2f\", i, name, calls, bill);\n    }\n    printf(\"\\n\");\n    return 0;\n}</code></pre><p>Input: 3 customers: Asha 150, Ravi 450, Meena 3500.</p><pre><code>Enter number of customers: \nEnter customer name and number of calls: 1\tAsha      \t150\t150.00\nEnter customer name and number of calls: 2\tRavi      \t450\t285.00\nEnter customer name and number of calls: 3\tMeena     \t3500\t1331.00</code></pre><p>Check: Asha $150 \\times 0.8 = 120 &lt; 150$, so the minimum 150 applies. Ravi $160 + 250 \\times 0.5 = 285$. Meena $160 + 150 + 3000 \\times 0.3 = 1210 &gt; 1000$, so $1210 \\times 1.1 = 1331$.</p>"},
    {"q":"Lab-style (indicative experiment 1): Write a C program for slab-wise domestic electricity billing: 0-100 units Rs 1.50 per unit, 101-300 units Rs 2.00 per unit, above 300 units Rs 3.00 per unit. Display units and bill, ask whether to compute another bill, and exit with a thank-you message.","m":10,"ans":"<pre><code>#include &lt;stdio.h&gt;\nint main(void)\n{\n    int units;\n    float bill;\n    char again;\n    do\n    {\n        printf(\"Enter units consumed: \");\n        scanf(\"%d\", &amp;units);\n        if (units &lt;= 100)\n            bill = units * 1.50f;\n        else if (units &lt;= 300)\n            bill = 100 * 1.50f + (units - 100) * 2.00f;\n        else\n            bill = 100 * 1.50f + 200 * 2.00f + (units - 300) * 3.00f;\n        printf(\"\\nUnits = %d, Bill = Rs. %.2f\\n\", units, bill);\n        printf(\"Compute another bill? (y/n): \");\n        scanf(\" %c\", &amp;again);          /* space skips the leftover newline */\n        printf(\"\\n\");\n    } while (again == 'y' || again == 'Y');\n    printf(\"Thank you!\\n\");\n    return 0;\n}</code></pre><p>Sample run with 80, 250 and 420 units:</p><pre><code>Enter units consumed: \nUnits = 80, Bill = Rs. 120.00\nCompute another bill? (y/n): \nEnter units consumed: \nUnits = 250, Bill = Rs. 450.00\nCompute another bill? (y/n): \nEnter units consumed: \nUnits = 420, Bill = Rs. 910.00\nCompute another bill? (y/n): \nThank you!</code></pre><p>Check: $80 \\times 1.5 = 120$; $150 + 150 \\times 2 = 450$; $150 + 400 + 120 \\times 3 = 910$. The do-while loop is the natural choice because at least one bill is always computed. The space in <code>\" %c\"</code> skips the newline left in the input by the previous scanf.</p>"},
    {"q":"CAT-1 A1 January 2026 (Chennai), Q4: A resort plans to automate its restaurant billing system for guests. The bill amount is fixed at Rs. 750 per person per visit. Age-based discounts: 35% for senior citizens (age &ge; 65), 25% for guests aged 45 to 64, 15% for children aged 10 or below, no discount for guests aged 11 to 44. Guests aged above 105 are excluded from billing. If a guest visits during the weekend, an additional 5% discount is applied on the bill after the age-based discount. A maximum total discount of Rs. 300 is allowed per guest. Develop a C program that accepts N (5 &le; N &le; 60), reads for each guest the age (1 to 120) and visit type (1 weekday, 2 weekend), calculates the final bill of each valid guest and displays the total amount collected.","m":10,"ans":"<pre><code>#include &lt;stdio.h&gt;\nint main(void)\n{\n    int n, i, age, visit;\n    double bill, disc, total = 0;\n    do {\n        printf(\"Number of guests (5-60): \");\n        scanf(\"%d\", &amp;n);\n    } while (n &lt; 5 || n &gt; 60);\n    for (i = 1; i &lt;= n; i++) {\n        do {\n            printf(\"Guest %d age (1-120) and visit (1/2): \", i);\n            scanf(\"%d %d\", &amp;age, &amp;visit);\n        } while (age &lt; 1 || age &gt; 120 || (visit != 1 &amp;&amp; visit != 2));\n        if (age &gt; 105) {\n            printf(\"\\nGuest %d excluded\\n\", i);\n            continue;\n        }\n        if (age &gt;= 65)      disc = 0.35 * 750;\n        else if (age &gt;= 45) disc = 0.25 * 750;\n        else if (age &lt;= 10) disc = 0.15 * 750;\n        else                disc = 0;\n        if (visit == 2)\n            disc += 0.05 * (750 - disc);\n        if (disc &gt; 300)\n            disc = 300;\n        bill = 750 - disc;\n        total += bill;\n        printf(\"\\nGuest %d bill = %.3f\\n\", i, bill);\n    }\n    printf(\"Total collected = %.3f\\n\", total);\n    return 0;\n}</code></pre>\n<p>Run with N = 5 and guests (70, weekend), (50, weekday), (8, weekend), (30, weekday), (110, weekend):</p>\n<pre><code>Guest 1 bill = 463.125\nGuest 2 bill = 562.500\nGuest 3 bill = 605.625\nGuest 4 bill = 750.000\nGuest 5 excluded\nTotal collected = 2381.250</code></pre>\n<p>Key points the examiner looks for:</p>\n<ul><li>Input validation of N, age and visit type (2 marks): do-while loops.</li>\n<li>Age discount with an else-if ladder in the right order (3 marks).</li>\n<li>Weekend 5% applied to <code>750 - age discount</code>, not to 750 (2 marks).</li>\n<li>Cap: <code>if (disc &gt; 300) disc = 300;</code> and exclusion of age &gt; 105 with <code>continue</code> (2 marks).</li>\n<li>Running total and output (1 mark).</li></ul>\n<p>Sample: a 70-year-old on a weekend pays $750 - (262.5 + 24.375) = 463.125$.</p>"},
    {"q":"Predict the output and explain the role of break and continue.<pre><code>#include &lt;stdio.h&gt;\nint main(void)\n{\n    int i, s = 0;\n    for (i = 1; i &lt;= 10; i++) {\n        if (i % 3 == 0) continue;\n        if (s &gt; 15) break;\n        s += i;\n    }\n    printf(\"i=%d s=%d\\n\", i, s);\n    return 0;\n}</code></pre>","m":5,"ans":"<pre><code>i=8 s=19</code></pre>\n<ul><li>Multiples of 3 (3, 6) are skipped by <code>continue</code>.</li>\n<li>s grows: 1, 3 (i=2), 7 (i=4), 12 (i=5), 19 (i=7).</li>\n<li>At i = 8 the test <code>s &gt; 15</code> (19 &gt; 15) is true, so <code>break</code> leaves the loop before adding 8. i stays 8.</li></ul>"}
  ]
});

COURSE.lessons.push({
  id: "m1-6",
  mod: 1,
  title: "Arrays: one- and two-dimensional",
  min: 40,
  hy: true,
  html: String.raw`
<p class="lead">An array stores many values of the same type in consecutive memory, reached by an index. Expect address-calculation numericals, sorting/searching programs and matrix programs in CAT and FAT.</p>

<h2>1. One-dimensional arrays</h2>
<div class="box def"><p class="t">Declaration and initialisation</p>
<pre><code>int marks[5];                    /* 5 ints, indices 0..4, garbage values */
int a[5] = {10, 20, 30, 40, 50};
int b[5] = {1, 2};               /* b[2], b[3], b[4] become 0 */
int c[]  = {4, 8, 15};           /* size deduced: 3 */
int z[100] = {0};                /* all zero */</code></pre>
<ul>
<li>Indices run from 0 to $n-1$. C does <b>no bounds checking</b>: <code>a[5]</code> on a 5-element array compiles but is undefined behaviour.</li>
<li>Number of elements: <code>sizeof(a) / sizeof(a[0])</code>.</li>
<li>Arrays cannot be assigned as a whole: <code>a = b;</code> is an error; copy element by element.</li>
</ul></div>
<svg viewBox="0 0 560 130" class="fig" role="img" aria-label="int a[5] = {10,20,30,40,50} at base 1000: five cells with indices 0 to 4 and addresses 1000 to 1016; a[5] beyond the end is out of bounds">
  <text x="10" y="16" font-size="12" class="t-acc">int a[5] = {10, 20, 30, 40, 50};   base address 1000, 4-byte int</text>
  <g font-size="13">
  <rect x="20" y="40" width="80" height="36" class="s-blue f-blue" stroke-width="1.5"/><text x="60" y="63" text-anchor="middle" class="t-blue">10</text>
  <rect x="100" y="40" width="80" height="36" class="s-blue f-blue" stroke-width="1.5"/><text x="140" y="63" text-anchor="middle" class="t-blue">20</text>
  <rect x="180" y="40" width="80" height="36" class="s-blue f-blue" stroke-width="1.5"/><text x="220" y="63" text-anchor="middle" class="t-blue">30</text>
  <rect x="260" y="40" width="80" height="36" class="s-blue f-blue" stroke-width="1.5"/><text x="300" y="63" text-anchor="middle" class="t-blue">40</text>
  <rect x="340" y="40" width="80" height="36" class="s-blue f-blue" stroke-width="1.5"/><text x="380" y="63" text-anchor="middle" class="t-blue">50</text>
  <rect x="420" y="40" width="80" height="36" class="s-red f-red" stroke-width="1.5" stroke-dasharray="5 3"/><text x="460" y="63" text-anchor="middle" class="t-red">??</text>
  </g>
  <g font-size="11">
  <text x="60" y="34" text-anchor="middle" class="t-purple">a[0]</text><text x="140" y="34" text-anchor="middle" class="t-purple">a[1]</text><text x="220" y="34" text-anchor="middle" class="t-purple">a[2]</text><text x="300" y="34" text-anchor="middle" class="t-purple">a[3]</text><text x="380" y="34" text-anchor="middle" class="t-purple">a[4]</text><text x="460" y="34" text-anchor="middle" class="t-red">a[5]</text>
  <text x="60" y="94" text-anchor="middle" class="t-mute">1000</text><text x="140" y="94" text-anchor="middle" class="t-mute">1004</text><text x="220" y="94" text-anchor="middle" class="t-mute">1008</text><text x="300" y="94" text-anchor="middle" class="t-mute">1012</text><text x="380" y="94" text-anchor="middle" class="t-mute">1016</text><text x="460" y="94" text-anchor="middle" class="t-red">1020</text>
  <text x="20" y="120" class="t-mute">&amp;a[i] = 1000 + 4i.  a[5] is outside the array: C compiles it, but reading or writing it is undefined behaviour.</text>
  </g>
</svg><div class="box formula"><p class="t">Address formula (1-D)</p>
<p>$$\text{addr}(a[i]) = B + (i - L)\times w$$</p>
<p>$B$ = base address (address of the first element), $L$ = lower bound (0 in C), $w$ = size of one element in bytes.</p></div>

<h2>2. Two-dimensional arrays</h2>
<pre><code>int m[3][4];                          /* 3 rows, 4 columns, 12 ints */
int t[2][3] = {{1, 2, 3}, {4, 5, 6}};
int u[][3] = {1, 2, 3, 4, 5, 6};      /* rows deduced: 2. Column size is compulsory */</code></pre>
<p>Memory is linear, so C stores a 2-D array <b>row by row</b> (row-major order): <code>t[0][0], t[0][1], t[0][2], t[1][0], ...</code></p>
<svg viewBox="0 0 400 110" class="fig" role="img" aria-label="Row-major layout of a 2 by 3 array: row 0 cells (blue) followed by row 1 cells (green) in consecutive memory">
  <rect x="10" y="30" width="60" height="30" class="s-blue f-blue"/><rect x="70" y="30" width="60" height="30" class="s-blue f-blue"/><rect x="130" y="30" width="60" height="30" class="s-blue f-blue"/>
  <rect x="190" y="30" width="60" height="30" class="s-green f-green"/><rect x="250" y="30" width="60" height="30" class="s-green f-green"/><rect x="310" y="30" width="60" height="30" class="s-green f-green"/>
  <g font-size="11">
    <text x="22" y="50" class="t-blue">t[0][0]</text><text x="82" y="50" class="t-blue">t[0][1]</text><text x="142" y="50" class="t-blue">t[0][2]</text>
    <text x="202" y="50" class="t-green">t[1][0]</text><text x="262" y="50" class="t-green">t[1][1]</text><text x="322" y="50" class="t-green">t[1][2]</text>
    <text x="30" y="78" class="t-mute">1000</text><text x="90" y="78" class="t-mute">1004</text><text x="150" y="78" class="t-mute">1008</text><text x="210" y="78" class="t-mute">1012</text><text x="270" y="78" class="t-mute">1016</text><text x="330" y="78" class="t-mute">1020</text>
    <text x="70" y="20" class="t-blue">row 0</text><text x="250" y="20" class="t-green">row 1</text>
    <text x="10" y="100" class="t-acc">int t[2][3], base 1000, 4 bytes each</text>
  </g>
</svg>
<div class="box formula"><p class="t">Address formulas (2-D, array of M rows and N columns)</p>
<p>Row-major (C): $$\text{addr}(a[i][j]) = B + (i \times N + j)\times w$$</p>
<p>Column-major (FORTRAN, asked in theory): $$\text{addr}(a[i][j]) = B + (j \times M + i)\times w$$</p>
<p>With lower bounds $L_r, L_c$: replace $i$ by $i - L_r$ and $j$ by $j - L_c$.</p></div>

<div class="reveal"><button type="button" class="btn">Try it first: address calculation</button><div hidden>
<p><code>double d[4][5]</code> starts at 5000 (8-byte double). Where is <code>d[3][2]</code>?</p>
<p><b>Answer:</b> $5000 + (3 \times 5 + 2) \times 8 = 5000 + 136 = 5136$ (row-major).</p></div></div><div class="box exam"><p class="t">Arrays in your past papers</p>
<ul>
<li>CAT-1 D1 2025-26, Q1 (10): input_array to output_array with factorials and the sum (exam question below).</li>
<li>CAT-1 A1 January 2026 (Chennai), Q1 (10): 2-D array of N cities x 7 days of temperatures; averages, highest and lowest, threshold.</li>
<li>FAT D1 April 2026, Q2 (10): split N integers into odd and even arrays, maximum with a function, recursive product.</li>
<li>CAT-1 D1 2025-26, Q5 and FAT D1 Q3(a): 2-D matrix programs with pointers (Module 2), built on the row-major layout above.</li>
</ul></div><div class="wex"><p class="lab">Worked example 1</p>
<p class="q">(a) <code>int a[3][4]</code> has base address 2000 and <code>int</code> is 4 bytes. Find the address of <code>a[2][1]</code> in row-major and column-major order. (b) <code>float b[10]</code> starts at 1000; find <code>&amp;b[7]</code>. (c) An array A[5..20] of 2-byte elements starts at 3000; find the address of A[12].</p>
<p class="sol">Solution</p>
<ol>
<li>(a) M = 3, N = 4, i = 2, j = 1. Row-major: $2000 + (2 \times 4 + 1) \times 4 = 2000 + 36 = 2036$.</li>
<li>Column-major: $2000 + (1 \times 3 + 2)\times 4 = 2000 + 20 = 2020$.</li>
<li>(b) $1000 + 7 \times 4 = 1028$.</li>
<li>(c) Lower bound 5: $3000 + (12 - 5)\times 2 = 3014$.</li>
</ol>
<p class="ans">Answer: 2036 (row-major), 2020 (column-major), 1028, 3014.</p>
</div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Read n integers and print the largest, the smallest, the sum and the average.</p>
<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    int a[100], n, i, max, min, sum = 0;
    printf("Enter n and the elements:\n");
    scanf("%d", &amp;n);
    for (i = 0; i &lt; n; i++)
        scanf("%d", &amp;a[i]);
    max = min = a[0];
    for (i = 0; i &lt; n; i++)
    {
        if (a[i] &gt; max) max = a[i];
        if (a[i] &lt; min) min = a[i];
        sum += a[i];
    }
    printf("Max = %d, Min = %d\n", max, min);
    printf("Sum = %d, Average = %.2f\n", sum, (float)sum / n);
    return 0;
}</code></pre>
<p>Input:</p>
<pre><code>5
12 45 7 30 9</code></pre>
<p class="sol">Solution</p>
<ol>
<li>Start max and min at the first element (never at 0, which fails for all-negative data).</li>
<li>Sum $= 12 + 45 + 7 + 30 + 9 = 103$; average $= 103/5 = 20.6$ using a cast to avoid integer division.</li>
</ol>
<p class="ans">Output:</p>
<pre><code>Enter n and the elements:
Max = 45, Min = 7
Sum = 103, Average = 20.60</code></pre>
</div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Sort 5, 1, 4, 2, 8 in ascending order using bubble sort, printing the array after every pass. Stop early if a pass makes no swap.</p>
<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    int a[] = {5, 1, 4, 2, 8};
    int n = 5, i, j, t, k, swapped;
    for (i = 0; i &lt; n - 1; i++)
    {
        swapped = 0;
        for (j = 0; j &lt; n - 1 - i; j++)
        {
            if (a[j] &gt; a[j + 1])
            {
                t = a[j]; a[j] = a[j + 1]; a[j + 1] = t;
                swapped = 1;
            }
        }
        printf("Pass %d: ", i + 1);
        for (k = 0; k &lt; n; k++) printf("%d ", a[k]);
        printf("\n");
        if (!swapped) break;
    }
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol>
<li>Pass 1 compares neighbours and bubbles the largest (8) to the end: (5,1) swap, (5,4) swap, (5,2) swap, (5,8) no swap: 1 4 2 5 8.</li>
<li>Pass 2 only needs to go up to index 3: (1,4) no, (4,2) swap, (4,5) no: 1 2 4 5 8.</li>
<li>Pass 3 makes no swap, so the array is sorted and the loop stops.</li>
<li>Worst case comparisons: $\frac{n(n-1)}{2} = 10$ for $n = 5$; time complexity $O(n^2)$.</li>
</ol>
<p class="ans">Output:</p>
<pre><code>Pass 1: 1 4 2 5 8
Pass 2: 1 2 4 5 8
Pass 3: 1 2 4 5 8 </code></pre>
</div>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">Multiply A (2 x 3) by B (3 x 2) and print the transpose of A.</p>
<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    int A[2][3] = {{1, 2, 3}, {4, 5, 6}};
    int B[3][2] = {{7, 8}, {9, 10}, {11, 12}};
    int C[2][2], i, j, k;
    for (i = 0; i &lt; 2; i++)
        for (j = 0; j &lt; 2; j++)
        {
            C[i][j] = 0;
            for (k = 0; k &lt; 3; k++)
                C[i][j] += A[i][k] * B[k][j];
        }
    printf("Product:\n");
    for (i = 0; i &lt; 2; i++)
    {
        for (j = 0; j &lt; 2; j++) printf("%5d", C[i][j]);
        printf("\n");
    }
    printf("Transpose of A:\n");
    for (j = 0; j &lt; 3; j++)
    {
        for (i = 0; i &lt; 2; i++) printf("%3d", A[i][j]);
        printf("\n");
    }
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol>
<li>Columns of A (3) equal rows of B (3), so the product exists and is 2 x 2.</li>
<li>$C_{00} = 1\cdot7 + 2\cdot9 + 3\cdot11 = 58$, $C_{01} = 1\cdot8 + 2\cdot10 + 3\cdot12 = 64$.</li>
<li>$C_{10} = 4\cdot7 + 5\cdot9 + 6\cdot11 = 139$, $C_{11} = 4\cdot8 + 5\cdot10 + 6\cdot12 = 154$.</li>
<li>Transpose: swap the roles of i and j when printing, giving a 3 x 2 result.</li>
</ol>
<p class="ans">Output:</p>
<pre><code>Product:
   58   64
  139  154
Transpose of A:
  1  4
  2  5
  3  6</code></pre>
</div>


<div class="wex"><p class="lab">Worked example 5 (from your class slides: largest element)</p>
<p class="q">Read n numbers and print the largest (slide program, corrected). Run with 7 3 19 4 11.</p>
<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    int a[100];
    int i, n, larg;
    printf("How many numbers are in the array?");
    scanf("%d", &amp;n);
    printf("Enter the elements");
    for (i = 0; i &lt;= n - 1; i++)
        scanf("%d", &amp;a[i]);          /* &amp; is needed: &amp;a[i] */
    printf("\nContents of the array");
    for (i = 0; i &lt;= n - 1; i++)
        printf("\t%d", a[i]);
    printf("\n");
    larg = a[0];                      /* only after the array is read */
    for (i = 0; i &lt;= n - 1; i++)
        if (larg &lt; a[i])
            larg = a[i];
    printf("Largest value in the array=%d\n", larg);
    return 0;
}</code></pre><p class="sol">Solution</p>
<ol><li>Read every element with <code>scanf("%d", &amp;a[i])</code>; the slide forgets the <code>&amp;</code>, which crashes the program.</li>
<li>Set <code>larg = a[0]</code> only after reading; the slide sets it before the array has values.</li>
<li>Compare: 7, then 19 replaces it; nothing beats 19.</li>
</ol>
<p>Input:</p><pre><code>5
7 3 19 4 11</code></pre>
<p class="ans">Output:</p>
<pre><code>How many numbers are in the array?Enter the elements
Contents of the array	7	3	19	4	11
Largest value in the array=19</code></pre></div>
<div class="wex"><p class="lab">Worked example 6 (from your class slides: the slide's sorting loop)</p>
<p class="q">The slide sorts with two full loops: <code>for i = 0..n-1, for j = 0..n-1, if (a[i] &lt; a[j]) swap</code>. Does it sort in ascending order? Trace it for 5 2 9 1.</p>
<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    int a[100];
    int i, j, n, temp, k;
    scanf("%d", &amp;n);
    for (i = 0; i &lt;= n - 1; i++)
        scanf("%d", &amp;a[i]);
    for (i = 0; i &lt;= n - 1; i++)
    {
        for (j = 0; j &lt;= n - 1; j++)
            if (a[i] &lt; a[j])
            {
                temp = a[i];
                a[i] = a[j];
                a[j] = temp;
            }
        printf("after i=%d:", i);
        for (k = 0; k &lt; n; k++)
            printf(" %d", a[k]);
        printf("\n");
    }
    printf("Contents(sorted form)\n");
    for (i = 0; i &lt;= n - 1; i++)
        printf("\t%d", a[i]);
    printf("\n");
    return 0;
}</code></pre><p class="sol">Solution</p>
<ol><li>Both i and j run over the whole array, so after pass i the largest value seen so far has moved to position i, and positions 0..i are in ascending order.</li>
<li>Pass i = 0 moves the maximum 9 to a[0]: 9 2 5 1. Pass i = 1 puts 2 before 9: 2 9 5 1.</li>
<li>Pass i = 2 inserts 5: 2 5 9 1. Pass i = 3 inserts 1: 1 2 5 9.</li>
<li>Yes, it sorts ascending, but it always does $n^2$ comparisons. In an exam, prefer bubble sort with j &lt; n-1-i, which you can explain pass by pass.</li>
</ol>
<p>Input:</p><pre><code>4
5 2 9 1</code></pre>
<p class="ans">Output:</p>
<pre><code>after i=0: 9 2 5 1
after i=1: 2 9 5 1
after i=2: 2 5 9 1
after i=3: 1 2 5 9
Contents(sorted form)
	1	2	5	9</code></pre></div>
<div class="wex"><p class="lab">Worked example 7 (from your class slides: 2-D array and character array)</p>
<p class="q">Display a 3 x 4 array initialised with 1 to 12, and print a character array {'r','a','v','i'} of size 5 with <code>%d</code>.</p>
<pre><code>#include &lt;stdio.h&gt;
#define N 3
#define M 4
int main(void)
{
    int i, j;
    float a[N][M] = { {1, 2, 3, 4},
                      {5, 6, 7, 8},
                      {9, 10, 11, 12} };
    printf("Contents of the array\n");
    for (i = 0; i &lt;= N - 1; i++)
    {
        for (j = 0; j &lt;= M - 1; j++)
            printf("\t%.0f", a[i][j]);   /* float needs %f, not %d */
        printf("\n");
    }
    return 0;
}</code></pre><pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    int i;
    char name[5] = {'r', 'a', 'v', 'i'};   /* name[4] becomes '\0' */
    printf("Contents of the array\n");
    for (i = 0; i &lt;= 4; i++)
        printf("name[%d]=%d\n", i, name[i]);   /* %d prints the ASCII code */
    printf("as a string: %s\n", name);
    return 0;
}</code></pre><p class="sol">Solution</p>
<ol><li>Nested loops: outer over N = 3 rows, inner over M = 4 columns; a newline after each row. The array is float, so print with <code>%f</code> (here <code>%.0f</code>), not <code>%d</code>.</li>
<li>A char array of size 5 with 4 initialisers gets name[4] = 0 (the null character), so it is also a valid string "ravi".</li>
<li><code>%d</code> prints ASCII codes: r = 114, a = 97, v = 118, i = 105.</li>
</ol>
<p class="ans">Output:</p>
<pre><code>Contents of the array
	1	2	3	4
	5	6	7	8
	9	10	11	12</code></pre><pre><code>Contents of the array
name[0]=114
name[1]=97
name[2]=118
name[3]=105
name[4]=0
as a string: ravi</code></pre></div>
<svg viewBox="0 0 560 170" class="fig" role="img" aria-label="Transpose of a 3 by 3 matrix: diagonal elements stay, element a[i][j] swaps with a[j][i]; matching colours show swapped pairs">
  <text x="10" y="16" font-size="12" class="t-acc">Transpose: T[j][i] = A[i][j]  (rows become columns)</text>
  <g font-size="14">
  <rect x="20" y="30" width="40" height="36" class="s-gray f-gray"/><text x="40" y="53" text-anchor="middle" class="t-mute">1</text>
  <rect x="60" y="30" width="40" height="36" class="s-blue f-blue"/><text x="80" y="53" text-anchor="middle" class="t-blue">2</text>
  <rect x="100" y="30" width="40" height="36" class="s-green f-green"/><text x="120" y="53" text-anchor="middle" class="t-green">3</text>
  <rect x="20" y="66" width="40" height="36" class="s-amber f-amber"/><text x="40" y="89" text-anchor="middle" class="t-amber">4</text>
  <rect x="60" y="66" width="40" height="36" class="s-gray f-gray"/><text x="80" y="89" text-anchor="middle" class="t-mute">5</text>
  <rect x="100" y="66" width="40" height="36" class="s-pink f-pink"/><text x="120" y="89" text-anchor="middle" class="t-pink">6</text>
  <rect x="20" y="102" width="40" height="36" class="s-purple f-purple"/><text x="40" y="125" text-anchor="middle" class="t-purple">7</text>
  <rect x="60" y="102" width="40" height="36" class="s-teal f-teal"/><text x="80" y="125" text-anchor="middle" class="t-teal">8</text>
  <rect x="100" y="102" width="40" height="36" class="s-gray f-gray"/><text x="120" y="125" text-anchor="middle" class="t-mute">9</text>
  <rect x="300" y="30" width="40" height="36" class="s-gray f-gray"/><text x="320" y="53" text-anchor="middle" class="t-mute">1</text>
  <rect x="340" y="30" width="40" height="36" class="s-amber f-amber"/><text x="360" y="53" text-anchor="middle" class="t-amber">4</text>
  <rect x="380" y="30" width="40" height="36" class="s-purple f-purple"/><text x="400" y="53" text-anchor="middle" class="t-purple">7</text>
  <rect x="300" y="66" width="40" height="36" class="s-blue f-blue"/><text x="320" y="89" text-anchor="middle" class="t-blue">2</text>
  <rect x="340" y="66" width="40" height="36" class="s-gray f-gray"/><text x="360" y="89" text-anchor="middle" class="t-mute">5</text>
  <rect x="380" y="66" width="40" height="36" class="s-teal f-teal"/><text x="400" y="89" text-anchor="middle" class="t-teal">8</text>
  <rect x="300" y="102" width="40" height="36" class="s-green f-green"/><text x="320" y="125" text-anchor="middle" class="t-green">3</text>
  <rect x="340" y="102" width="40" height="36" class="s-pink f-pink"/><text x="360" y="125" text-anchor="middle" class="t-pink">6</text>
  <rect x="380" y="102" width="40" height="36" class="s-gray f-gray"/><text x="400" y="125" text-anchor="middle" class="t-mute">9</text>
  </g>
  <text x="80" y="158" text-anchor="middle" font-size="12" class="t-acc">A</text><text x="360" y="158" text-anchor="middle" font-size="12" class="t-acc">T = transpose of A</text>
  <path d="M160 84 H280" class="s-acc" stroke-width="2"/><path d="M274 78 L284 84 L274 90 Z" class="d-acc"/>
  <text x="440" y="60" font-size="11" class="t-mute">grey diagonal</text><text x="440" y="74" font-size="11" class="t-mute">stays put;</text><text x="440" y="88" font-size="11" class="t-mute">same colour =</text><text x="440" y="102" font-size="11" class="t-mute">swapped pair</text>
</svg><div class="wex"><p class="lab">Worked example 8 (click through: CAT-1 A1 January 2026, Chennai, Q1 with sample data)</p>
<p class="q">Three cities (IDs 0, 1, 2) record the maximum temperature for Sunday to Saturday. Find each city's average, the cities with the highest and lowest averages, and the cities at or above a threshold of 30.</p>
<div class="tw"><table><tr><th>City</th><th>Sun</th><th>Mon</th><th>Tue</th><th>Wed</th><th>Thu</th><th>Fri</th><th>Sat</th></tr>
<tr><td>0</td><td>30</td><td>32</td><td>31</td><td>29</td><td>33</td><td>34</td><td>35</td></tr>
<tr><td>1</td><td>25</td><td>26</td><td>27</td><td>28</td><td>26</td><td>25</td><td>24</td></tr>
<tr><td>2</td><td>35</td><td>36</td><td>34</td><td>33</td><td>35</td><td>37</td><td>36</td></tr></table></div>
<div class="steps">
<div class="st">Row sums with the inner loop over j = 0..6: city 0: 224, city 1: 181, city 2: 246.</div>
<div class="st">Averages (sum / 7.0, real division): 32.00, 25.86, 35.14. Store them in <code>float avg[N]</code>.</div>
<div class="st">One pass to find <code>max = 35.14</code> and <code>min = 25.86</code>; a second pass prints every index whose average equals max (city 2) or min (city 1).</div>
<div class="st">Threshold 30: compare each average with <code>&gt;=</code>. Cities 0 (32.00) and 2 (35.14) qualify; city 1 does not.</div>
</div>
<p class="ans">Highest: city 2; lowest: city 1; at or above 30: cities 0 and 2. The full program is in the exam questions below.</p></div><div class="wex"><p class="lab">Worked example 9 (click through: binary search)</p>
<p class="q">Search for 42 in the sorted array {3, 8, 15, 21, 30, 42, 57} using binary search.</p>
<div class="steps">
<div class="st">low = 0, high = 6, mid = (0 + 6) / 2 = 3. a[3] = 21 &lt; 42, so the key must be on the right: low = mid + 1 = 4.</div>
<div class="st">low = 4, high = 6, mid = 5. a[5] = 42 equals the key: found at index 5.</div>
<div class="st">Only 2 comparisons. Linear search would need 6. Binary search halves the range each time, so at most $\lfloor \log_2 n \rfloor + 1$ comparisons, but it <b>needs a sorted array</b>.</div>
</div>
<pre><code>int lo = 0, hi = n - 1, mid, pos = -1;
while (lo &lt;= hi) {
    mid = (lo + hi) / 2;
    if (a[mid] == key) { pos = mid; break; }
    else if (a[mid] &lt; key) lo = mid + 1;
    else hi = mid - 1;
}</code></pre>
<p class="ans">Answer: found at index 5 (position 6).</p></div><div class="box tip"><p class="t">Exam tip: 2-D array programs</p>
<ul><li>Use <code>i</code> for rows and <code>j</code> for columns everywhere, and declare the array with a fixed upper size (<code>int t[50][7]</code>) when N is read at run time.</li>
<li>For "city ID(s) having the highest" print <b>every</b> index equal to the maximum, not just the first: two cities can tie.</li>
<li>Print the matrix with a newline after each row; examiners check the layout.</li></ul></div><div class="box warn"><p class="t">Slide corrections (arrays)</p>
<ul>
<li>The first array slide loops <code>for(i=0;i&lt;6;i++)</code> over a 7-element array, so 17 is never printed. Use <code>i &lt; 7</code>.</li>
<li><code>scanf("%d", a[i])</code> must be <code>scanf("%d", &amp;a[i])</code> (or <code>a + i</code>).</li>
<li>The character-array slide writes <code>printf("name[" &lt;&lt; %d &lt;&lt; "]=%d", ...)</code>, mixing C++ <code>&lt;&lt;</code> into printf; the correct form is <code>printf("name[%d]=%d\n", i, name[i])</code>.</li>
<li><code>sizeof(myNumbers)</code> for 5 ints is 20 because an int is 4 bytes; the number of elements is <code>sizeof(arr) / sizeof(arr[0])</code>. Print sizeof with <code>%zu</code>.</li>
</ul></div>
<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Looping <code>for (i = 0; i &lt;= n; i++)</code> on an n-element array: index n is out of bounds.</li>
<li><code>int a[n];</code> before reading n (n is garbage). Read n first, or use a fixed maximum such as <code>a[100]</code>.</li>
<li>Omitting the column size: <code>int m[][] = {...}</code> and <code>int m[2][] = {...}</code> are errors; only the first dimension may be left out.</li>
<li>Initialising max to 0 when the data may be negative.</li>
<li>Forgetting to reset <code>C[i][j] = 0</code> before accumulating in matrix multiplication.</li>
</ul></div>
<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Index range of <code>int a[n]</code>?</div><div class="bk">0 to n-1. No bounds checking in C.</div></div>
<div class="flip"><div class="fr">Number of elements of array a?</div><div class="bk"><code>sizeof(a) / sizeof(a[0])</code> (only where a is a real array, not a pointer parameter).</div></div>
<div class="flip"><div class="fr">Row-major address of a[i][j] (M x N)?</div><div class="bk">$B + (iN + j)w$.</div></div>
<div class="flip"><div class="fr">Column-major address of a[i][j] (M x N)?</div><div class="bk">$B + (jM + i)w$.</div></div>
<div class="flip"><div class="fr">Which size may be omitted in a 2-D declaration?</div><div class="bk">Only the first (rows): <code>int u[][3] = {...};</code></div></div>
<div class="flip"><div class="fr"><code>int b[5] = {1, 2};</code> b[4]?</div><div class="bk">0. Partially initialised arrays fill the rest with 0.</div></div>
<div class="flip"><div class="fr">Condition for multiplying A (m x n) by B (p x q)?</div><div class="bk">n == p; the product is m x q.</div></div>
<div class="flip"><div class="fr">Binary search needs?</div><div class="bk">A sorted array; about $\log_2 n$ comparisons.</div></div>
</div>`,
  quiz: [
    {"q":"After <code>int a[5] = {1, 2};</code>, what is <code>a[3]</code>?","o":["Garbage","0","2","Compile error"],"a":1,"w":"In a partially initialised array the remaining elements are set to 0."},
    {"q":"Predict the output.<pre><code>#include &lt;stdio.h&gt;\nint main(void)\n{\n    int a[] = {10, 20, 30, 40};\n    printf(\"%d %zu\", a[1] + a[3] / a[0], sizeof(a) / sizeof(a[0]));\n    return 0;\n}</code></pre>","o":["6 4","24 4","24 16","3 4"],"a":1,"w":"/ before +: 40/10 = 4, so 20 + 4 = 24. The array has 16 bytes / 4 bytes = 4 elements."},
    {"q":"Which declaration is valid?","o":["int m[][] = {1,2,3,4};","int m[2][] = {1,2,3,4};","int m[][2] = {1,2,3,4};","int m[][];"],"a":2,"w":"Only the first (row) dimension may be omitted; the column size is needed to compute addresses."},
    {"q":"<code>int x[4][5]</code> has base address 1000, 4-byte ints, row-major. What is the address of <code>x[2][3]</code>?","o":["1052","1013","1056","1048"],"a":0,"w":"1000 + (2*5 + 3)*4 = 1000 + 52 = 1052."},
    {"q":"How many elements does <code>double d[3][4][2]</code> hold?","o":["9","24","12","192"],"a":1,"w":"3*4*2 = 24 elements (192 bytes)."},
    {"q":"What happens when a C program reads <code>a[10]</code> from <code>int a[10]</code>?","o":["Compile error","Run-time error is guaranteed","Undefined behaviour: no bounds check","It returns 0"],"a":2,"w":"C performs no bounds checking; the result may be garbage or a crash."},
    {"q":"For <code>int myNumbers[] = {10, 25, 50, 75, 100};</code> what is <code>sizeof(myNumbers) / sizeof(myNumbers[0])</code> with gcc?","o":["20","5","4","10"],"a":1,"w":"sizeof gives 20 bytes in total, divided by 4 bytes per int = 5 elements."},
    {"q":"In <code>char name[5] = {'r','a','v','i'};</code> the value of name[4] is:","o":["Garbage","'i'","0 (null character)","A compile error"],"a":2,"w":"Elements without an initialiser in a partly initialised array are set to zero."},
    {"q":"<code>int a[10]</code> starts at address 2000 (4-byte int). What is <code>&amp;a[6]</code>?","o":["2006","2024","2028","2020"],"a":1,"w":"2000 + 6 x 4 = 2024. 2006 forgets the element size, 2028 uses index 7, 2020 uses index 5."},
    {"q":"Which 2-D declaration is INVALID?","o":["<code>int a[2][3] = {1, 2, 3, 4, 5, 6};</code>","<code>int a[][3] = {1, 2, 3, 4};</code>","<code>int a[][] = {1, 2, 3, 4};</code>","<code>int a[2][3] = {{1}, {4, 5}};</code>"],"a":2,"w":"The column size can never be omitted, because the compiler needs it to compute addresses. Only the row count may be deduced (option 2 gives 2 rows). Options 1 and 4 are full and partial initialisations."},
    {"q":"What is <code>sizeof(m)</code> for <code>int m[3][4];</code> with 4-byte ints?","o":["12","16","48","7"],"a":2,"w":"3 x 4 = 12 ints, each 4 bytes: 48. 12 is the element count, 16 is one row of 4 ints, 7 adds the dimensions."},
    {"q":"Predict the output.<pre><code>#include &lt;stdio.h&gt;\nint main(void)\n{\n    int a[5] = {1, 2, 3};\n    printf(\"%d\", a[1] + a[3] + (int)(sizeof(a) / sizeof(a[0])));\n    return 0;\n}</code></pre>","o":["5","7","8","Garbage"],"a":1,"w":"a[1] = 2, a[3] = 0 (missing initialisers become 0), and the array has 5 elements: 2 + 0 + 5 = 7. It is not garbage because the array is partly initialised."},
    {"q":"In <code>int m[3][4]</code>, how many elements come before <code>m[1][2]</code> in memory?","o":["5","6","7","9"],"a":1,"w":"Row-major offset = i x N + j = 1 x 4 + 2 = 6. 5 would be column-major-like counting (or an off-by-one), 9 uses 3 columns."},
    {"q":"Binary search can be applied only when:","o":["The array is sorted","The array has an odd number of elements","The elements are distinct","The array is 2-D"],"a":0,"w":"Binary search discards half the range by comparing with the middle element, which only works when the data is in order. Size parity and duplicates do not matter."}
  ],
  exam: [
    {"q":"Write a program to read two matrices of orders m x n and p x q, check whether multiplication is possible, and print the product.","m":10,"ans":"<p>Condition: number of columns of the first (n) must equal number of rows of the second (p). The product is m x q with $C_{ij} = \\sum_{k=0}^{n-1} A_{ik}B_{kj}$.</p>\n<pre><code>#include &lt;stdio.h&gt;\nint main(void)\n{\n    int a[10][10], b[10][10], c[10][10];\n    int m, n, p, q, i, j, k;\n    printf(\"Enter order of A and its elements:\\n\");\n    scanf(\"%d %d\", &amp;m, &amp;n);\n    for (i = 0; i &lt; m; i++)\n        for (j = 0; j &lt; n; j++)\n            scanf(\"%d\", &amp;a[i][j]);\n    printf(\"Enter order of B and its elements:\\n\");\n    scanf(\"%d %d\", &amp;p, &amp;q);\n    for (i = 0; i &lt; p; i++)\n        for (j = 0; j &lt; q; j++)\n            scanf(\"%d\", &amp;b[i][j]);\n    if (n != p)\n    {\n        printf(\"Multiplication not possible\\n\");\n        return 0;\n    }\n    for (i = 0; i &lt; m; i++)\n        for (j = 0; j &lt; q; j++)\n        {\n            c[i][j] = 0;\n            for (k = 0; k &lt; n; k++)\n                c[i][j] += a[i][k] * b[k][j];\n        }\n    printf(\"Product matrix:\\n\");\n    for (i = 0; i &lt; m; i++)\n    {\n        for (j = 0; j &lt; q; j++)\n            printf(\"%d\\t\", c[i][j]);\n        printf(\"\\n\");\n    }\n    return 0;\n}</code></pre>\n<p>Input:</p>\n<pre><code>2 2\n1 2 3 4\n2 2\n5 6 7 8</code></pre>\n<p>Output:</p>\n<pre><code>Enter order of A and its elements:\nEnter order of B and its elements:\nProduct matrix:\n19\t22\n43\t50\t</code></pre>\n<p>Check: $1\\cdot5+2\\cdot7 = 19$, $1\\cdot6 + 2\\cdot8 = 22$, $3\\cdot5+4\\cdot7 = 43$, $3\\cdot6+4\\cdot8 = 50$.</p>"},
    {"q":"Write a program to find the second largest distinct element of an array in a single pass. Also search for a key and print every position where it occurs.","m":10,"ans":"<p>Keep two variables: <code>first</code> (largest so far) and <code>second</code>. When an element beats first, the old first becomes second. An element that lies strictly between them updates second.</p>\n<pre><code>#include &lt;stdio.h&gt;\n#include &lt;limits.h&gt;\nint main(void)\n{\n    int a[50], n, i, key, found = 0;\n    int first = INT_MIN, second = INT_MIN;\n    printf(\"Enter n, the elements and the key:\\n\");\n    scanf(\"%d\", &amp;n);\n    for (i = 0; i &lt; n; i++)\n        scanf(\"%d\", &amp;a[i]);\n    scanf(\"%d\", &amp;key);\n    for (i = 0; i &lt; n; i++)\n    {\n        if (a[i] &gt; first)\n        {\n            second = first;\n            first = a[i];\n        }\n        else if (a[i] &lt; first &amp;&amp; a[i] &gt; second)\n            second = a[i];\n    }\n    printf(\"Largest = %d, Second largest = %d\\n\", first, second);\n    for (i = 0; i &lt; n; i++)\n        if (a[i] == key)\n        {\n            printf(\"%d found at position %d\\n\", key, i + 1);\n            found = 1;\n        }\n    if (!found)\n        printf(\"%d not found\\n\", key);\n    return 0;\n}</code></pre>\n<p>Input:</p>\n<pre><code>6\n12 45 7 45 30 9\n45</code></pre>\n<p>Output:</p>\n<pre><code>Enter n, the elements and the key:\nLargest = 45, Second largest = 30\n45 found at position 2\n45 found at position 4</code></pre>\n<p>The repeated 45 is not counted as second largest because of the strict <code>a[i] &lt; first</code>.</p>"},
    {"q":"Explain how a 2-D array is stored in memory. An array <code>float T[10][15]</code> is stored with base address 4000; each float takes 4 bytes. Find the address of <code>T[6][8]</code> in row-major and in column-major order.","m":5,"ans":"<p>Memory is one-dimensional, so the compiler linearises the array. In <b>row-major</b> order (used by C) all elements of row 0 come first, then row 1, and so on. In <b>column-major</b> order, column 0 comes first.</p>\n<p>M = 10 rows, N = 15 columns, w = 4, i = 6, j = 8.</p>\n<p>Row-major: $4000 + (6 \\times 15 + 8)\\times 4 = 4000 + 98 \\times 4 = 4000 + 392 = 4392$.</p>\n<p>Column-major: $4000 + (8 \\times 10 + 6)\\times 4 = 4000 + 86 \\times 4 = 4000 + 344 = 4344$.</p>"},
    {"q":"CAT-style (asked in CAT-1 D1 2025-26, Q1): Read N integers into input_array. Build output_array: for a positive element store its factorial; for zero store the sum of all elements of input_array; for a negative element store the factorial of its square. Display both arrays.","m":10,"ans":"<p><b>Approach:</b> one function <code>fact()</code>; first loop reads and also accumulates the total (needed for zeros); second loop fills output_array with an if-else-if ladder. Factorials grow fast, so use <code>unsigned long long</code>, which is exact up to $20!$; an element whose factorial (or factorial of square) exceeds $20!$ overflows, so mention this limit in the exam.</p><pre><code>#include &lt;stdio.h&gt;\n/* factorial using unsigned long long: exact up to 20! */\nunsigned long long fact(int n)\n{\n    unsigned long long f = 1;\n    for (int i = 2; i &lt;= n; i++)\n        f *= i;\n    return f;\n}\nint main(void)\n{\n    int n, i;\n    int in[50];\n    unsigned long long out[50];\n    long long total = 0;\n    printf(\"Enter N: \");\n    scanf(\"%d\", &amp;n);\n    printf(\"Enter %d integers: \", n);\n    for (i = 0; i &lt; n; i++)\n    {\n        scanf(\"%d\", &amp;in[i]);\n        total += in[i];               /* sum needed for zero elements */\n    }\n    for (i = 0; i &lt; n; i++)\n    {\n        if (in[i] &gt; 0)\n            out[i] = fact(in[i]);\n        else if (in[i] == 0)\n            out[i] = total;           /* assumes the total is not negative */\n        else\n            out[i] = fact(in[i] * in[i]);   /* factorial of the square */\n    }\n    printf(\"\\ninput_array : \");\n    for (i = 0; i &lt; n; i++)\n        printf(\"%d \", in[i]);\n    printf(\"\\noutput_array: \");\n    for (i = 0; i &lt; n; i++)\n        printf(\"%llu \", out[i]);\n    printf(\"\\n\");\n    return 0;\n}</code></pre><p>Sample run:</p><pre><code>Enter N: Enter 4 integers: \ninput_array : 3 0 -2 5 \noutput_array: 6 6 24 120 </code></pre><p>Check: $3! = 6$; zero gets $3 + 0 - 2 + 5 = 6$; $(-2)^2 = 4$, $4! = 24$; $5! = 120$.</p>"},
    {"q":"CAT-1 A1 January 2026 (Chennai), Q1: Meera is analysing the daily maximum temperature readings of multiple cities, stored in a two-dimensional array where each row is a city (the row index is the city ID) and the columns store the maximum temperatures from Sunday to Saturday. Write a C program that (a) reads the data for N cities and calculates the average weekly temperature of each city [4], (b) compares the averages and displays the city ID(s) having the highest and lowest average temperatures [3], (c) accepts a threshold temperature and displays the city ID(s) whose average is greater than or equal to the threshold [3].","m":10,"ans":"<pre><code>#include &lt;stdio.h&gt;\nint main(void)\n{\n    int t[50][7], n, i, j, sum;\n    float avg[50], max, min, th;\n    printf(\"Number of cities: \");\n    scanf(\"%d\", &amp;n);\n    for (i = 0; i &lt; n; i++) {\n        printf(\"City %d, Sun to Sat: \", i);\n        sum = 0;\n        for (j = 0; j &lt; 7; j++) {\n            scanf(\"%d\", &amp;t[i][j]);\n            sum += t[i][j];\n        }\n        avg[i] = sum / 7.0f;\n    }\n    printf(\"\\n\");\n    for (i = 0; i &lt; n; i++)\n        printf(\"City %d average = %.2f\\n\", i, avg[i]);\n    max = min = avg[0];\n    for (i = 1; i &lt; n; i++) {\n        if (avg[i] &gt; max) max = avg[i];\n        if (avg[i] &lt; min) min = avg[i];\n    }\n    printf(\"Highest average city ID(s):\");\n    for (i = 0; i &lt; n; i++) if (avg[i] == max) printf(\" %d\", i);\n    printf(\"\\nLowest average city ID(s):\");\n    for (i = 0; i &lt; n; i++) if (avg[i] == min) printf(\" %d\", i);\n    printf(\"\\nThreshold: \");\n    scanf(\"%f\", &amp;th);\n    printf(\"\\nCities with average &gt;= %.2f:\", th);\n    for (i = 0; i &lt; n; i++) if (avg[i] &gt;= th) printf(\" %d\", i);\n    printf(\"\\n\");\n    return 0;\n}</code></pre>\n<p>Run with the data of worked example 8 and threshold 30 (prompts trimmed):</p>\n<pre><code>City 0 average = 32.00\nCity 1 average = 25.86\nCity 2 average = 35.14\nHighest average city ID(s): 2\nLowest average city ID(s): 1\nCities with average &gt;= 30.00: 0 2</code></pre><p><b>Marking:</b> 4 marks reading and row averages (note <code>sum / 7.0f</code>, not <code>sum / 7</code>); 3 marks maximum and minimum with all tied IDs printed; 3 marks threshold comparison and output.</p>"},
    {"q":"FAT D1 April 2026, Q2: Write a C program to read N integers into a 1-D array and (i) separate the elements into odd and even arrays, (ii) use a user-defined function to find the maximum in each array, (iii) use a recursive function to compute the product of all elements in the original array, (iv) display all arrays before and after swapping.","m":10,"ans":"<pre><code>#include &lt;stdio.h&gt;\nint findMax(int x[], int n)\n{\n    int i, m = x[0];\n    for (i = 1; i &lt; n; i++)\n        if (x[i] &gt; m) m = x[i];\n    return m;\n}\nlong long product(int x[], int n)          /* recursive */\n{\n    if (n == 0) return 1;                  /* base case */\n    return x[n - 1] * product(x, n - 1);\n}\nvoid show(const char *name, int x[], int n)\n{\n    int i;\n    printf(\"%s:\", name);\n    for (i = 0; i &lt; n; i++) printf(\" %d\", x[i]);\n    printf(\"\\n\");\n}\nint main(void)\n{\n    int a[100], odd[100], even[100], n, i, no = 0, ne = 0;\n    int mo, me, po = -1, pe = -1, tmp;\n    printf(\"Enter N and N integers: \");\n    scanf(\"%d\", &amp;n);\n    for (i = 0; i &lt; n; i++) {\n        scanf(\"%d\", &amp;a[i]);\n        if (a[i] % 2 == 0) even[ne++] = a[i];\n        else odd[no++] = a[i];\n    }\n    printf(\"\\n\");\n    show(\"Original\", a, n); show(\"Odd\", odd, no); show(\"Even\", even, ne);\n    if (no &gt; 0) printf(\"Max odd = %d\\n\", mo = findMax(odd, no));\n    if (ne &gt; 0) printf(\"Max even = %d\\n\", me = findMax(even, ne));\n    printf(\"Product = %lld\\n\", product(a, n));\n    if (no &gt; 0 &amp;&amp; ne &gt; 0) {\n        for (i = 0; i &lt; n; i++) {\n            if (a[i] == mo &amp;&amp; po &lt; 0) po = i;\n            if (a[i] == me &amp;&amp; pe &lt; 0) pe = i;\n        }\n        tmp = a[po]; a[po] = a[pe]; a[pe] = tmp;\n        show(\"After swapping max odd and max even\", a, n);\n    }\n    return 0;\n}</code></pre>\n<p>Input <code>6</code> then <code>4 7 2 9 6 3</code> (compiled and run, prompt trimmed):</p>\n<pre><code>Original: 4 7 2 9 6 3\nOdd: 7 9 3\nEven: 4 2 6\nMax odd = 9\nMax even = 6\nProduct = 9072\nAfter swapping max odd and max even: 4 7 2 6 9 3</code></pre><p>The paper does not say which elements to swap; this answer swaps the largest odd and largest even element in the original array and says so. State any such assumption in the exam. <b>Marking:</b> 2 separation, 3 max function, 3 recursive product with base case, 2 display.</p>"},
    {"q":"Write a C program to search a key in a sorted array using binary search, printing the position or \"not found\". Trace it for the array {3, 8, 15, 21, 30, 42, 57} with key 10, and state the maximum number of comparisons for n = 100.","m":5,"ans":"<pre><code>#include &lt;stdio.h&gt;\nint main(void)\n{\n    int a[] = {3, 8, 15, 21, 30, 42, 57}, n = 7, key = 10;\n    int lo = 0, hi = n - 1, mid, pos = -1;\n    while (lo &lt;= hi) {\n        mid = (lo + hi) / 2;\n        if (a[mid] == key) { pos = mid; break; }\n        else if (a[mid] &lt; key) lo = mid + 1;\n        else hi = mid - 1;\n    }\n    if (pos &gt;= 0) printf(\"Found at position %d\\n\", pos + 1);\n    else printf(\"%d not found\\n\", key);\n    return 0;\n}</code></pre>\n<p>Output: <code>10 not found</code>. Trace: (lo, hi, mid) = (0, 6, 3): 21 &gt; 10, hi = 2; (0, 2, 1): 8 &lt; 10, lo = 2; (2, 2, 2): 15 &gt; 10, hi = 1; now lo &gt; hi, stop. For n = 100 at most $\\lfloor \\log_2 100 \\rfloor + 1 = 7$ comparisons.</p>"}
  ]
});

COURSE.lessons.push({
  id: "m1-7",
  mod: 1,
  title: "Strings and string operations",
  min: 35,
  hy: true,
  html: String.raw`
<p class="lead">C has no separate string type: a string is a <code>char</code> array ending in the null character <code>'\0'</code>. Every string function relies on that terminator, so most string bugs and most string questions are about where the <code>'\0'</code> is.</p>

<h2>1. Declaring and storing strings</h2>
<pre><code>char a[10] = "VIT";              /* 'V' 'I' 'T' '\0' then 6 more '\0' */
char b[]   = "VIT";              /* size 4: three letters + '\0' */
char c[]   = {'V', 'I', 'T', '\0'};  /* same as b */
char d[3]  = "VIT";              /* legal in C but no room for '\0': NOT a string */</code></pre>
<svg viewBox="0 0 320 70" class="fig" role="img" aria-label="char b[] = VIT stored as four bytes V I T and the null character">
  <rect x="60" y="14" width="50" height="30" class="s-blue f-blue"/><rect x="110" y="14" width="50" height="30" class="s-blue f-blue"/><rect x="160" y="14" width="50" height="30" class="s-blue f-blue"/><rect x="210" y="14" width="50" height="30" class="s-red f-red"/>
  <g font-size="12">
    <text x="6" y="34" class="t-acc">b</text><text x="80" y="34" class="t-blue">V</text><text x="131" y="34" class="t-blue">I</text><text x="180" y="34" class="t-blue">T</text><text x="224" y="34" class="t-red">\0</text>
    <text x="78" y="62" class="t-mute">[0]</text><text x="128" y="62" class="t-mute">[1]</text><text x="178" y="62" class="t-mute">[2]</text><text x="228" y="62" class="t-mute">[3]</text>
  </g>
</svg>
<div class="box def"><p class="t">Length versus size</p>
<p><code>strlen(s)</code> counts characters <b>before</b> the first <code>'\0'</code>. <code>sizeof(s)</code> is the number of bytes in the array. For <code>char s[20] = "Hello";</code>: strlen = 5, sizeof = 20. For <code>char t[] = "Hello";</code>: sizeof = 6.</p></div>

<div class="reveal"><button type="button" class="btn">Try it first: sizeof and strlen</button><div hidden>
<p><code>char t[] = "Hi\n";</code> What are <code>sizeof(t)</code> and <code>strlen(t)</code>?</p>
<p><b>Answer:</b> 4 and 3. The escape <code>\n</code> is one character; sizeof also counts the <code>'\0'</code>.</p></div></div><h2>2. Reading and printing</h2>
<div class="tw"><table>
<tr><th>Function</th><th class="l">Behaviour</th></tr>
<tr><td><code>scanf("%s", s)</code></td><td class="l">Reads one word: stops at space, tab or newline. No <code>&amp;</code> needed. Use <code>%19s</code> to limit to 19 characters for a 20-byte array.</td></tr>
<tr><td><code>fgets(s, n, stdin)</code></td><td class="l">Reads a whole line including spaces, at most $n-1$ characters, and <b>keeps</b> the <code>'\n'</code>.</td></tr>
<tr><td><code>gets(s)</code></td><td class="l">Removed from C11 (no length limit, buffer overflow). Mention only to say it is unsafe.</td></tr>
<tr><td><code>printf("%s", s)</code> / <code>puts(s)</code></td><td class="l">Print up to <code>'\0'</code>; puts adds a newline.</td></tr>
</table></div>

<div class="box tip"><p class="t">Exam tip: string programs</p>
<ul><li>Read a sentence with <code>fgets</code>, then remove the newline: <code>s[strcspn(s, "\n")] = '\0';</code> (or loop to the <code>'\n'</code> and overwrite it).</li>
<li>Loop with <code>for (i = 0; s[i] != '\0'; i++)</code>; you do not need strlen inside the condition.</li>
<li>Always leave one byte for <code>'\0'</code> when you size an array.</li></ul></div><h2>3. Library functions (string.h)</h2><svg viewBox="0 0 560 150" class="fig" role="img" aria-label="strcat: char a[10] holds Hi and null; after strcat(a, VIT) the old null is overwritten by V and a new null ends the string">
  <text x="10" y="16" font-size="12" class="t-acc">char a[10] = "Hi";   then   strcat(a, "VIT");</text>
  <g font-size="13">
  <text x="10" y="50" font-size="11" class="t-mute">before</text>
  <rect x="60" y="30" width="44" height="30" class="s-blue f-blue"/><text x="82" y="50" text-anchor="middle" class="t-blue">H</text>
  <rect x="104" y="30" width="44" height="30" class="s-blue f-blue"/><text x="126" y="50" text-anchor="middle" class="t-blue">i</text>
  <rect x="148" y="30" width="44" height="30" class="s-red f-red"/><text x="170" y="50" text-anchor="middle" class="t-red">\0</text>
  <rect x="192" y="30" width="44" height="30" class="s-gray f-gray"/><rect x="236" y="30" width="44" height="30" class="s-gray f-gray"/><rect x="280" y="30" width="44" height="30" class="s-gray f-gray"/><rect x="324" y="30" width="44" height="30" class="s-gray f-gray"/><rect x="368" y="30" width="44" height="30" class="s-gray f-gray"/><rect x="412" y="30" width="44" height="30" class="s-gray f-gray"/><rect x="456" y="30" width="44" height="30" class="s-gray f-gray"/>
  <text x="10" y="110" font-size="11" class="t-mute">after</text>
  <rect x="60" y="90" width="44" height="30" class="s-blue f-blue"/><text x="82" y="110" text-anchor="middle" class="t-blue">H</text>
  <rect x="104" y="90" width="44" height="30" class="s-blue f-blue"/><text x="126" y="110" text-anchor="middle" class="t-blue">i</text>
  <rect x="148" y="90" width="44" height="30" class="s-amber f-amber" stroke-width="2"/><text x="170" y="110" text-anchor="middle" class="t-amber">V</text>
  <rect x="192" y="90" width="44" height="30" class="s-green f-green"/><text x="214" y="110" text-anchor="middle" class="t-green">I</text>
  <rect x="236" y="90" width="44" height="30" class="s-green f-green"/><text x="258" y="110" text-anchor="middle" class="t-green">T</text>
  <rect x="280" y="90" width="44" height="30" class="s-red f-red"/><text x="302" y="110" text-anchor="middle" class="t-red">\0</text>
  <rect x="324" y="90" width="44" height="30" class="s-gray f-gray"/><rect x="368" y="90" width="44" height="30" class="s-gray f-gray"/><rect x="412" y="90" width="44" height="30" class="s-gray f-gray"/><rect x="456" y="90" width="44" height="30" class="s-gray f-gray"/>
  </g>
  <text x="60" y="140" font-size="11" class="t-mute">amber: the old '\0' is overwritten; green: copied letters; strlen 2 becomes 5. The array must have room (here 10 &gt;= 6).</text>
</svg>
<div class="tw"><table>
<tr><th>Function</th><th class="l">Meaning</th><th class="l">Example result</th></tr>
<tr><td><code>strlen(s)</code></td><td class="l">length without <code>'\0'</code></td><td class="l"><code>strlen("VIT")</code> = 3</td></tr>
<tr><td><code>strcpy(d, s)</code></td><td class="l">copy s into d (d must be big enough)</td><td class="l">d becomes "VIT"</td></tr>
<tr><td><code>strncpy(d, s, n)</code></td><td class="l">copy at most n characters</td><td class="l">may not add <code>'\0'</code></td></tr>
<tr><td><code>strcat(d, s)</code></td><td class="l">append s to the end of d</td><td class="l">"Hello" + " VIT" = "Hello VIT"</td></tr>
<tr><td><code>strcmp(a, b)</code></td><td class="l">compare by ASCII: 0 if equal, negative if a comes first, positive if a comes later</td><td class="l"><code>strcmp("apple","apricot")</code> &lt; 0</td></tr>
<tr><td><code>strchr(s, c)</code></td><td class="l">pointer to first c in s (or NULL)</td><td class="l"></td></tr>
<tr><td><code>strstr(s, t)</code></td><td class="l">pointer to first occurrence of t in s</td><td class="l"></td></tr>
<tr><td><code>strrev</code>, <code>strupr</code>, <code>strlwr</code></td><td class="l"><b>not standard C</b> (Turbo C only); write your own loop</td><td class="l"></td></tr>
</table></div>
<p>From <code>ctype.h</code>: <code>isalpha</code>, <code>isdigit</code>, <code>isspace</code>, <code>isupper</code>, <code>islower</code>, <code>toupper</code>, <code>tolower</code>.</p>
<div class="box formula"><p class="t">Rules to memorise</p>
<ul>
<li>You cannot assign or compare arrays: <code>s = "abc";</code> is an error, use <code>strcpy</code>; <code>if (s == t)</code> compares addresses, use <code>strcmp(s, t) == 0</code>.</li>
<li>Upper to lower case: add 32 (<code>'A'</code> = 65, <code>'a'</code> = 97); digit character to number: <code>ch - '0'</code>.</li>
</ul></div>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Predict the output.</p>
<pre><code>#include &lt;stdio.h&gt;
#include &lt;string.h&gt;
int main(void)
{
    char s[20] = "Hello";
    char t[] = "Hello";
    char u[30];
    printf("%zu %zu %zu\n", sizeof(s), strlen(s), sizeof(t));
    strcpy(u, s);
    strcat(u, " VIT");
    printf("%s (%zu)\n", u, strlen(u));
    printf("%d %d\n", strcmp("abc", "abc") == 0, strcmp("apple", "apricot") &lt; 0);
    printf("%s\n", strchr(u, 'V'));
    printf("%s\n", strstr(u, "lo"));
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol>
<li>s is a 20-byte array holding 5 characters; t is sized automatically to 6 (5 + <code>'\0'</code>).</li>
<li>u becomes "Hello" then "Hello VIT", length 9 (the space counts).</li>
<li>Equal strings give 0, so the first test is 1. "apple" vs "apricot": first difference at index 2, 'p' (112) &lt; 'r' (114), so negative: 1.</li>
<li><code>strchr</code> returns the address of 'V'; printing from there gives "VIT". <code>strstr</code> finds "lo" at index 3 and prints "lo VIT".</li>
</ol>
<p class="ans">Output:</p>
<pre><code>20 5 6
Hello VIT (9)
1 1
VIT
lo VIT</code></pre>
</div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Without using string.h, find the length of a string, join a second string to it, reverse it, and compare two strings.</p>
<pre><code>#include &lt;stdio.h&gt;
int main(void)
{
    char a[40] = "Struct", b[] = "ured";
    int i, j, len = 0;
    char t;
    while (a[len] != '\0')          /* length */
        len++;
    for (j = 0; b[j] != '\0'; j++)  /* concatenate */
        a[len + j] = b[j];
    a[len + j] = '\0';
    len = len + j;
    printf("%s %d\n", a, len);
    for (i = 0, j = len - 1; i &lt; j; i++, j--)   /* reverse in place */
    {
        t = a[i]; a[i] = a[j]; a[j] = t;
    }
    printf("%s\n", a);
    {
        char x[] = "CAT", y[] = "CAB";
        i = 0;
        while (x[i] != '\0' &amp;&amp; x[i] == y[i])    /* compare */
            i++;
        printf("%d\n", x[i] - y[i]);
    }
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol>
<li>Length loop stops at the <code>'\0'</code> of "Struct": len = 6.</li>
<li>Copy "ured" starting at index 6, then place a new <code>'\0'</code> at index 10: "Structured", length 10.</li>
<li>Reverse by swapping the two ends and moving inwards until they meet: "derutcurtS".</li>
<li>"CAT" and "CAB" agree up to index 2; difference 'T' - 'B' $= 84 - 66 = 18$ (positive, so "CAT" comes after "CAB").</li>
</ol>
<p class="ans">Output:</p>
<pre><code>Structured 10
derutcurtS
18</code></pre>
</div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Read a line of text and count vowels, consonants, digits and spaces; also print it in uppercase.</p>
<pre><code>#include &lt;stdio.h&gt;
#include &lt;ctype.h&gt;
int main(void)
{
    char s[100];
    int i, v = 0, c = 0, d = 0, sp = 0;
    printf("Enter a line:\n");
    fgets(s, sizeof(s), stdin);
    for (i = 0; s[i] != '\0' &amp;&amp; s[i] != '\n'; i++)
    {
        char ch = tolower(s[i]);
        if (ch == 'a' || ch == 'e' || ch == 'i' || ch == 'o' || ch == 'u')
            v++;
        else if (isalpha(ch))
            c++;
        else if (isdigit(ch))
            d++;
        else if (ch == ' ')
            sp++;
        s[i] = toupper(s[i]);
    }
    s[i] = '\0';
    printf("Vowels=%d Consonants=%d Digits=%d Spaces=%d\n", v, c, d, sp);
    printf("%s\n", s);
    return 0;
}</code></pre>
<p>Input:</p>
<pre><code>VIT Vellore 2026</code></pre>
<p class="sol">Solution</p>
<ol>
<li>fgets reads the whole line including spaces; the loop stops at the stored <code>'\n'</code>, and we overwrite it with <code>'\0'</code>.</li>
<li>Vowels: I, e, o, e = 4. Consonants: V, T, V, l, l, r = 6. Digits: 2, 0, 2, 6 = 4. Spaces: 2.</li>
</ol>
<p class="ans">Output:</p>
<pre><code>Enter a line:
Vowels=4 Consonants=6 Digits=4 Spaces=2
VIT VELLORE 2026</code></pre>
</div>


<div class="wex"><p class="lab">Worked example 4 (from your class slides: string functions)</p>
<p class="q">The slide declares <code>char a[] = "Hello"; char b[] = "welcome";</code> then calls <code>strlen(a)</code>, <code>strcat(a, b)</code>, <code>strcpy(b, a)</code> and <code>strcmp(a, b)</code>. Find the bug and give the output of the corrected program.</p>
<pre><code>#include &lt;stdio.h&gt;
#include &lt;string.h&gt;
int main(void)
{
    char a[20] = "Hello";       /* room for the joined string */
    char b[20] = "welcome";
    char c[] = "Hi";
    printf("%zu\n", strlen(a));
    strcat(a, b);               /* a = "Hellowelcome" */
    printf("%s\n", a);
    strcpy(b, a);               /* b = copy of a */
    printf("%s\n", b);
    printf("%d\n", strcmp(a, b));   /* equal strings give 0 */
    printf("%d\n", strcmp(c, a) &gt; 0);  /* 'i' &gt; 'e' so "Hi" &gt; "Hello..." */
    return 0;
}</code></pre><p class="sol">Solution</p>
<ol><li><code>char a[] = "Hello"</code> has exactly 6 bytes (5 letters + \0). <code>strcat(a, b)</code> needs 13 bytes, so the slide version writes past the end of a: undefined behaviour. Give the arrays room, e.g. <code>char a[20]</code>.</li>
<li>strlen("Hello") = 5 (the \0 is not counted).</li>
<li>After strcat, a = "Hellowelcome"; strcpy copies it into b, so both are equal and strcmp returns 0.</li>
<li>strcmp("Hi", "Hellowelcome"): first difference 'i' (105) vs 'e' (101), so the result is positive.</li>
</ol>
<p class="ans">Output:</p>
<pre><code>5
Hellowelcome
Hellowelcome
0
1</code></pre></div>
<div class="box exam"><p class="t">Strings in your past papers</p>
<ul>
<li>CAT-1 D2 2025-26, Q3 (10): count each vowel in a string.</li>
<li>CAT-1 D1 2025-26, Q3(b) (5): length and palindrome check with string.h functions.</li>
<li>CAT-1 A1 January 2026 (Chennai), Q3 (10): rotate each word left or right depending on its length (worked example 5).</li>
<li>CAT-1 A1 January 2026 (Chennai), Q5(a) (5): predict the output of <code>scanf("%s", q + j)</code> through an uninitialised <code>char *q</code> (exam question below).</li>
</ul></div><div class="wex"><p class="lab">Worked example 5 (CAT-1 A1 January 2026, Chennai, Q3: click through)</p>
<p class="q">Rotate each word of a sentence: a word with an even number of characters is rotated left by one position, a word with an odd number is rotated right by one; keep the word order. Apply it to <code>code with fun logic</code>.</p>
<div class="steps">
<div class="st">Split the sentence at spaces: <code>code</code> (4), <code>with</code> (4), <code>fun</code> (3), <code>logic</code> (5).</div>
<div class="st"><code>code</code>, even: <b>left</b> rotation moves the first character to the end: <code>odec</code>. <code>with</code> becomes <code>ithw</code>.</div>
<div class="st"><code>fun</code>, odd: <b>right</b> rotation moves the last character to the front: <code>nfu</code>.</div>
<div class="st"><code>logic</code>, odd: <code>clogi</code>.</div>
<div class="st">Join with single spaces in the original order: <code>odec ithw nfu clogi</code>. The full program is in the exam questions below.</div>
</div>
<p class="ans">Answer: odec ithw nfu clogi</p></div><h3>Arrays of strings</h3><p>A list of names is a 2-D <code>char</code> array: the first index picks the string, the second the character. <code>names[i]</code> is the i-th string and can be passed to <code>strcmp</code>, <code>strcpy</code> and <code>printf("%s")</code>.</p><svg viewBox="0 0 560 140" class="fig" role="img" aria-label="char names[3][8] as a grid: each row is one string ending in null, unused bytes in grey">
  <text x="10" y="16" font-size="12" class="t-acc">char names[3][8] = {"Ravi", "Anu", "Meghana"};   each ROW is one string</text>
  <g font-size="12">
  <text x="10" y="45" class="t-purple">names[0]</text><text x="10" y="79" class="t-purple">names[1]</text><text x="10" y="113" class="t-purple">names[2]</text>
  <rect x="80" y="28" width="40" height="28" class="s-blue f-blue"/><text x="100" y="47" text-anchor="middle" class="t-blue">R</text>
  <rect x="120" y="28" width="40" height="28" class="s-blue f-blue"/><text x="140" y="47" text-anchor="middle" class="t-blue">a</text>
  <rect x="160" y="28" width="40" height="28" class="s-blue f-blue"/><text x="180" y="47" text-anchor="middle" class="t-blue">v</text>
  <rect x="200" y="28" width="40" height="28" class="s-blue f-blue"/><text x="220" y="47" text-anchor="middle" class="t-blue">i</text>
  <rect x="240" y="28" width="40" height="28" class="s-red f-red"/><text x="260" y="47" text-anchor="middle" class="t-red">\0</text>
  <rect x="280" y="28" width="40" height="28" class="s-gray f-gray"/><rect x="320" y="28" width="40" height="28" class="s-gray f-gray"/><rect x="360" y="28" width="40" height="28" class="s-gray f-gray"/>
  <rect x="80" y="62" width="40" height="28" class="s-green f-green"/><text x="100" y="81" text-anchor="middle" class="t-green">A</text>
  <rect x="120" y="62" width="40" height="28" class="s-green f-green"/><text x="140" y="81" text-anchor="middle" class="t-green">n</text>
  <rect x="160" y="62" width="40" height="28" class="s-green f-green"/><text x="180" y="81" text-anchor="middle" class="t-green">u</text>
  <rect x="200" y="62" width="40" height="28" class="s-red f-red"/><text x="220" y="81" text-anchor="middle" class="t-red">\0</text>
  <rect x="240" y="62" width="40" height="28" class="s-gray f-gray"/><rect x="280" y="62" width="40" height="28" class="s-gray f-gray"/><rect x="320" y="62" width="40" height="28" class="s-gray f-gray"/><rect x="360" y="62" width="40" height="28" class="s-gray f-gray"/>
  <rect x="80" y="96" width="40" height="28" class="s-amber f-amber"/><text x="100" y="115" text-anchor="middle" class="t-amber">M</text>
  <rect x="120" y="96" width="40" height="28" class="s-amber f-amber"/><text x="140" y="115" text-anchor="middle" class="t-amber">e</text>
  <rect x="160" y="96" width="40" height="28" class="s-amber f-amber"/><text x="180" y="115" text-anchor="middle" class="t-amber">g</text>
  <rect x="200" y="96" width="40" height="28" class="s-amber f-amber"/><text x="220" y="115" text-anchor="middle" class="t-amber">h</text>
  <rect x="240" y="96" width="40" height="28" class="s-amber f-amber"/><text x="260" y="115" text-anchor="middle" class="t-amber">a</text>
  <rect x="280" y="96" width="40" height="28" class="s-amber f-amber"/><text x="300" y="115" text-anchor="middle" class="t-amber">n</text>
  <rect x="320" y="96" width="40" height="28" class="s-amber f-amber"/><text x="340" y="115" text-anchor="middle" class="t-amber">a</text>
  <rect x="360" y="96" width="40" height="28" class="s-red f-red"/><text x="380" y="115" text-anchor="middle" class="t-red">\0</text>
  </g>
  <text x="414" y="50" font-size="11" class="t-mute">"Meghana" needs</text><text x="414" y="64" font-size="11" class="t-mute">7 + 1 = 8 bytes:</text><text x="414" y="78" font-size="11" class="t-mute">exactly fits.</text><text x="414" y="100" font-size="11" class="t-mute">Swap rows with</text><text x="414" y="114" font-size="11" class="t-mute">strcpy when sorting.</text>
</svg><div class="box warn"><p class="t">Slide corrections (strings)</p>
<ul>
<li><code>strcat(a, b)</code> with <code>char a[] = "Hello"</code> overflows <code>a</code>; the destination must be large enough for both strings plus \0.</li>
<li><code>strrev()</code> is listed on the slide but is <b>not</b> a standard C function (it existed in Turbo C). gcc reports "implicit declaration of function strrev". Reverse with a loop in exams and labs.</li>
<li>Print <code>strlen</code> with <code>%zu</code> (it returns size_t); the slide uses <code>%d</code>.</li>
</ul></div>
<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Making the array exactly as long as the text: <code>char s[5] = "Hello";</code> leaves no room for <code>'\0'</code>, so printing runs past the end.</li>
<li>Using <code>==</code> to compare strings or <code>=</code> to copy them.</li>
<li>Expecting <code>scanf("%s")</code> to read "Hello World" fully; it stores only "Hello".</li>
<li>Forgetting that fgets keeps the newline, so <code>strlen</code> is one more than expected and comparisons fail.</li>
<li>Forgetting to terminate after building a string by hand (<code>a[len] = '\0';</code>).</li>
</ul></div>
<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">What ends every C string?</div><div class="bk">The null character <code>'\0'</code> (value 0).</div></div>
<div class="flip"><div class="fr"><code>strlen</code> vs <code>sizeof</code>?</div><div class="bk">strlen: characters before '\0'. sizeof: bytes of the whole array (including '\0' and unused bytes).</div></div>
<div class="flip"><div class="fr"><code>scanf("%s")</code> vs <code>fgets</code>?</div><div class="bk">%s reads one word (stops at white space); fgets reads a line with spaces and keeps the '\n'.</div></div>
<div class="flip"><div class="fr"><code>strcmp(a, b)</code> returns?</div><div class="bk">0 if equal, negative if a comes first, positive if b comes first (by character codes).</div></div>
<div class="flip"><div class="fr">How to copy string t into s?</div><div class="bk"><code>strcpy(s, t);</code> never <code>s = t;</code> for arrays.</div></div>
<div class="flip"><div class="fr">Header for toupper, isalpha, isdigit?</div><div class="bk"><code>ctype.h</code>.</div></div>
<div class="flip"><div class="fr">Why is <code>gets</code> banned?</div><div class="bk">No length limit: it can overflow the array. Removed in C11; use fgets.</div></div>
<div class="flip"><div class="fr">Lowercase from uppercase without a library?</div><div class="bk"><code>ch + 32</code> (or <code>ch - 'A' + 'a'</code>) for 'A' to 'Z'.</div></div>
</div>`,
  quiz: [
    {"q":"What is <code>sizeof(\"VIT\")</code>?","o":["3","4","8","2"],"a":1,"w":"A string literal includes the terminating null: 3 + 1 = 4 bytes."},
    {"q":"What is <code>strlen(\"Hello\\0World\")</code>?","o":["11","12","5","6"],"a":2,"w":"strlen stops at the first null character, after \"Hello\"."},
    {"q":"With input <code>Hello World</code>, what does <code>scanf(\"%s\", s)</code> store?","o":["Hello World","Hello","World","Hello\\0World"],"a":1,"w":"%s stops reading at the first whitespace."},
    {"q":"What does <code>strcmp(\"abc\", \"abd\")</code> return?","o":["0","A positive value","A negative value","1 always"],"a":2,"w":"At index 2, 'c' (99) is less than 'd' (100), so the result is negative."},
    {"q":"Predict the output.<pre><code>#include &lt;stdio.h&gt;\nint main(void)\n{\n    char s[] = \"CAT\";\n    printf(\"%d %c\", s[3], s[1] + 1);\n    return 0;\n}</code></pre>","o":["0 B","84 B","garbage B","0 A"],"a":0,"w":"s[3] is the null terminator, value 0. s[1] is 'A' (65), plus 1 is 'B'."},
    {"q":"Predict the output.<pre><code>#include &lt;stdio.h&gt;\nint main(void)\n{\n    char s[] = \"programming\";\n    printf(\"%.4s|%s\", s, s + 7);\n    return 0;\n}</code></pre>","o":["prog|ming","prog|mming","gram|ming","program|ming"],"a":0,"w":"%.4s prints 4 characters; s + 7 is the address of index 7, so printing starts at \"ming\"."},
    {"q":"Which is the correct way to copy string t into array s?","o":["s = t;","strcpy(s, t);","strcpy(t, s);","s == t;"],"a":1,"w":"Arrays cannot be assigned; strcpy(destination, source) copies the characters."},
    {"q":"Why is <code>char a[] = \"Hello\"; strcat(a, \"welcome\");</code> wrong?","o":["strcat needs three arguments","a has room for only 6 characters, so the result overflows it","strcat cannot join string literals","It is correct"],"a":1,"w":"The array size is fixed by its initialiser (6 bytes); strcat does not grow it."},
    {"q":"Which of these is NOT a standard string.h function in gcc?","o":["strlen","strcmp","strrev","strcpy"],"a":2,"w":"strrev was a Turbo C extension; standard C has no string-reverse function."},
    {"q":"For <code>char t[] = \"Hi\\n\";</code> what is <code>sizeof(t)</code>?","o":["3","4","5","2"],"a":1,"w":"H, i, the newline (one character) and the terminating '\\0': 4 bytes. 3 is strlen; 5 would count \\n as two characters."},
    {"q":"What is the sign of <code>strcmp(\"Apple\", \"apple\")</code>?","o":["Zero","Positive","Negative","It depends on the length"],"a":2,"w":"strcmp compares character codes: 'A' (65) is less than 'a' (97), so the result is negative. It is case-sensitive, so not zero; length matters only if one string is a prefix of the other."},
    {"q":"Predict the output.<pre><code>#include &lt;stdio.h&gt;\n#include &lt;string.h&gt;\nint main(void)\n{\n    char s[] = \"abc\";\n    s[1] = '\\0';\n    printf(\"%s %zu %zu\", s, strlen(s), sizeof(s));\n    return 0;\n}</code></pre>","o":["<code>abc 3 4</code>","<code>a 1 4</code>","<code>ac 2 4</code>","<code>a 1 2</code>"],"a":1,"w":"Writing '\\0' at index 1 ends the string after 'a': printf and strlen stop there (a, 1). sizeof is the array size fixed at declaration, still 4."},
    {"q":"Which function safely reads a full line containing spaces into <code>char s[100]</code>?","o":["<code>scanf(\"%s\", s)</code>","<code>gets(s)</code>","<code>fgets(s, 100, stdin)</code>","<code>getchar(s)</code>"],"a":2,"w":"fgets reads up to 99 characters including spaces. scanf %s stops at the first space, gets has no limit (removed in C11), and getchar takes no argument and reads one character."},
    {"q":"Which header declares <code>toupper</code> and <code>isdigit</code>?","o":["<code>string.h</code>","<code>ctype.h</code>","<code>stdlib.h</code>","<code>stdio.h</code>"],"a":1,"w":"Character classification and conversion functions live in ctype.h. string.h has strlen, strcpy, strcmp; stdlib.h has atoi, malloc; stdio.h has I/O."}
  ],
  exam: [
    {"q":"Explain any five string handling functions of string.h with syntax and examples. Write a program that uses them.","m":10,"ans":"<ol>\n<li><b>strlen</b>: <code>size_t strlen(const char *s);</code> returns the number of characters before <code>'\\0'</code>. <code>strlen(\"VIT\")</code> = 3.</li>\n<li><b>strcpy</b>: <code>char *strcpy(char *d, const char *s);</code> copies s, including <code>'\\0'</code>, into d.</li>\n<li><b>strcat</b>: <code>char *strcat(char *d, const char *s);</code> appends s at the end of d; d must have space.</li>\n<li><b>strcmp</b>: <code>int strcmp(const char *a, const char *b);</code> compares character by character by ASCII value: 0 if equal, &lt; 0 if a is smaller, &gt; 0 if a is larger.</li>\n<li><b>strncpy / strncat / strncmp</b>: same but limited to n characters.</li>\n<li><b>strchr / strstr</b>: search for a character / substring, return its address or NULL.</li>\n</ol>\n<pre><code>#include &lt;stdio.h&gt;\n#include &lt;string.h&gt;\nint main(void)\n{\n    char first[30] = \"Vellore\", second[] = \"Institute\", full[60];\n    printf(\"Length of %s = %zu\\n\", first, strlen(first));\n    strcpy(full, first);\n    strcat(full, \" \");\n    strcat(full, second);\n    printf(\"Joined: %s\\n\", full);\n    if (strcmp(first, second) &gt; 0)\n        printf(\"%s comes after %s\\n\", first, second);\n    else\n        printf(\"%s comes before %s\\n\", first, second);\n    if (strstr(full, \"tit\") != NULL)\n        printf(\"Found \\\"tit\\\" at index %td\\n\", strstr(full, \"tit\") - full);\n    return 0;\n}</code></pre>\n<p>Output:</p>\n<pre><code>Length of Vellore = 7\nJoined: Vellore Institute\nVellore comes after Institute\nFound \"tit\" at index 11</code></pre>\n<p>'V' (86) &gt; 'I' (73), so \"Vellore\" sorts after \"Institute\". In \"Vellore Institute\", \"tit\" starts at index 11 (V=0, ..., space=7, I=8, n=9, s=10, t=11).</p>"},
    {"q":"Write a program to read n names and sort them in alphabetical order.","m":10,"ans":"<p>Store names in a 2-D char array (each row is one string). Use bubble sort with <code>strcmp</code> to compare and <code>strcpy</code> to swap.</p>\n<pre><code>#include &lt;stdio.h&gt;\n#include &lt;string.h&gt;\nint main(void)\n{\n    char names[20][30], temp[30];\n    int n, i, j;\n    printf(\"Enter n and the names:\\n\");\n    scanf(\"%d\", &amp;n);\n    for (i = 0; i &lt; n; i++)\n        scanf(\"%29s\", names[i]);\n    for (i = 0; i &lt; n - 1; i++)\n        for (j = 0; j &lt; n - 1 - i; j++)\n            if (strcmp(names[j], names[j + 1]) &gt; 0)\n            {\n                strcpy(temp, names[j]);\n                strcpy(names[j], names[j + 1]);\n                strcpy(names[j + 1], temp);\n            }\n    printf(\"Sorted names:\\n\");\n    for (i = 0; i &lt; n; i++)\n        printf(\"%s\\n\", names[i]);\n    return 0;\n}</code></pre>\n<p>Input:</p>\n<pre><code>5\nRavi Anu Kiran Bala Meena</code></pre>\n<p>Output:</p>\n<pre><code>Enter n and the names:\nSorted names:\nAnu\nBala\nKiran\nMeena\nRavi</code></pre>"},
    {"q":"Write a program to check whether a string is a palindrome (ignore case) without using string library functions. Also count the number of words in a sentence.","m":10,"ans":"<p><b>Palindrome idea:</b> compare characters from both ends moving inwards; stop at the first mismatch. <b>Word count:</b> a word starts when a non-space character follows a space (or begins the line).</p>\n<pre><code>#include &lt;stdio.h&gt;\n#include &lt;ctype.h&gt;\nint main(void)\n{\n    char w[50], line[200];\n    int i, j, len = 0, pal = 1, words = 0, inword = 0;\n    printf(\"Enter a word and then a sentence:\\n\");\n    scanf(\"%49s\", w);\n    getchar();                        /* remove the newline left by scanf */\n    fgets(line, sizeof(line), stdin);\n    while (w[len] != '\\0') len++;\n    for (i = 0, j = len - 1; i &lt; j; i++, j--)\n        if (tolower(w[i]) != tolower(w[j])) { pal = 0; break; }\n    printf(\"%s is %sa palindrome\\n\", w, pal ? \"\" : \"not \");\n    for (i = 0; line[i] != '\\0'; i++)\n    {\n        if (line[i] == ' ' || line[i] == '\\n' || line[i] == '\\t')\n            inword = 0;\n        else if (!inword)\n        {\n            inword = 1;\n            words++;\n        }\n    }\n    printf(\"Words = %d\\n\", words);\n    return 0;\n}</code></pre>\n<p>Input:</p>\n<pre><code>Madam\nC is a  structured language</code></pre>\n<p>Output:</p>\n<pre><code>Enter a word and then a sentence:\nMadam is a palindrome\nWords = 5</code></pre>\n<p>Note the double space between \"a\" and \"structured\": the inword flag makes sure it is not counted as an extra word.</p>"},
    {"q":"CAT-style (asked in CAT-1 D2 2025-26, Q3): Write a C program to count the distinct vowels (a, e, i, o, u) in a string and display each vowel that occurs with its frequency. Sample input: \"Education is important\".","m":10,"ans":"<pre><code>#include &lt;stdio.h&gt;\n#include &lt;ctype.h&gt;\nint main(void)\n{\n    char str[200];\n    char v[] = \"aeiou\";\n    int cnt[5] = {0}, i, k, first = 1;\n    printf(\"Enter a string: \");\n    fgets(str, sizeof(str), stdin);\n    for (i = 0; str[i] != '\\0'; i++)\n    {\n        char ch = tolower((unsigned char) str[i]);\n        for (k = 0; k &lt; 5; k++)\n            if (ch == v[k])\n                cnt[k]++;\n    }\n    printf(\"\\n\");\n    for (k = 0; k &lt; 5; k++)\n        if (cnt[k] &gt; 0)           /* show only the vowels that occur */\n        {\n            printf(\"%s%c:%d\", first ? \"\" : \", \", v[k], cnt[k]);\n            first = 0;\n        }\n    printf(\"\\n\");\n    return 0;\n}</code></pre><pre><code>Enter a string: \na:2, e:1, i:3, o:2, u:1</code></pre><p>Logic: <code>fgets</code> reads the whole line with spaces; <code>tolower</code> makes the count case-insensitive; an array <code>cnt[5]</code> keeps one counter per vowel; only vowels with a non-zero count are printed.</p>\n<div class=\"box warn\"><p class=\"t\">Note</p><p>The paper's sample output reads a:2, e:1, i:2, o:1, u:1. Counting the letters of \"Education is important\" gives i three times (educ<b>a</b>t<b>i</b>on, <b>i</b>s, <b>i</b>mportant) and o twice (educati<b>o</b>n, imp<b>o</b>rtant), so the correct output is a:2, e:1, i:3, o:2, u:1.</p></div>"},
    {"q":"CAT-style (asked in CAT-1 D1 2025-26, Q3b): Write a C program to read a string and, using standard string-handling functions, display its length and check whether it is a palindrome.","m":5,"ans":"<pre><code>#include &lt;stdio.h&gt;\n#include &lt;string.h&gt;\nint main(void)\n{\n    char s[100], r[100];\n    printf(\"Enter a string: \");\n    scanf(\"%99s\", s);\n    int len = strlen(s);\n    printf(\"\\nLength = %d\\n\", len);\n    /* strrev() is not standard C, so reverse into r by hand */\n    for (int i = 0; i &lt; len; i++)\n        r[i] = s[len - 1 - i];\n    r[len] = '\\0';\n    if (strcmp(s, r) == 0)\n        printf(\"%s is a palindrome\\n\", s);\n    else\n        printf(\"%s is not a palindrome\\n\", s);\n    return 0;\n}</code></pre><pre><code>Enter a string: \nLength = 5\nmadam is a palindrome</code></pre><p><code>strlen</code> gives the length; the reversed copy is compared with <code>strcmp</code> (0 means equal). Since <code>strrev</code> is not standard, the reverse is built with a loop; if your lab compiler is Turbo C you may write <code>strcpy(r, s); strrev(r);</code> instead.</p>"},
    {"q":"CAT-1 A1 January 2026 (Chennai), Q3: A secure messaging application modifies each word in a sentence based on the length of the word. Write a C program that traverses a sentence word by word and (i) applies a left cyclic rotation by one position to words with an even number of characters [3], (ii) applies a right cyclic rotation by one position to words with an odd number of characters [3], (iii) displays the transformed sentence preserving the original word order [4].","m":10,"ans":"<pre><code>#include &lt;stdio.h&gt;\n#include &lt;string.h&gt;\nvoid rotate(char w[])\n{\n    int n = strlen(w), i;\n    char t;\n    if (n &lt; 2) return;\n    if (n % 2 == 0) {                 /* even: left rotation */\n        t = w[0];\n        for (i = 0; i &lt; n - 1; i++) w[i] = w[i + 1];\n        w[n - 1] = t;\n    } else {                          /* odd: right rotation */\n        t = w[n - 1];\n        for (i = n - 1; i &gt; 0; i--) w[i] = w[i - 1];\n        w[0] = t;\n    }\n}\nint main(void)\n{\n    char s[200], word[50], out[200] = \"\";\n    int i = 0, k;\n    printf(\"Enter a sentence: \");\n    fgets(s, sizeof s, stdin);\n    s[strcspn(s, \"\\n\")] = '\\0';\n    while (s[i] != '\\0') {\n        while (s[i] == ' ') i++;          /* skip spaces */\n        if (s[i] == '\\0') break;\n        k = 0;\n        while (s[i] != ' ' &amp;&amp; s[i] != '\\0') word[k++] = s[i++];\n        word[k] = '\\0';\n        rotate(word);\n        if (out[0] != '\\0') strcat(out, \" \");\n        strcat(out, word);\n    }\n    printf(\"\\nOriginal : %s\\nRotated  : %s\\n\", s, out);\n    return 0;\n}</code></pre>\n<p>Input <code>code with fun logic</code> (compiled and run, prompt trimmed):</p>\n<pre><code>Original : code with fun logic\nRotated  : odec ithw nfu clogi</code></pre><p><b>Marking:</b> 3 left rotation, 3 right rotation, 4 word splitting and output in order. Words of length 1 are unchanged by either rotation.</p>"},
    {"q":"CAT-1 A1 January 2026 (Chennai), Q5(a): Predict the output of the program and justify it. Assume the input strings are: <code>mouse track virtual</code>.<pre><code>#include&lt;stdio.h&gt;\nint main()\n{\n    char *q;\n    int j;\n    for (j = 0; j &lt; 3; j++)\n        scanf(\"%s\", (q + j));\n    for (j = 0; j &lt; 3; j++)\n        printf(\"%c\", *(q + j));\n    for (j = 0; j &lt; 3; j++)\n        printf(\"%s\", (q + j));\n    return(0);\n}</code></pre>","m":5,"ans":"<p><b>1. The pointer is never initialised.</b> <code>q</code> holds a garbage address, so <code>scanf</code> writes into unknown memory: <b>undefined behaviour</b>. With gcc -O2 our test run crashed with a segmentation fault; with -O0 it happened to run. Say this first.</p>\n<p><b>2. If q pointed to a large enough buffer</b> (for example <code>char buf[50]; q = buf;</code>), the three strings overlap, because q, q+1 and q+2 are only one byte apart:</p>\n<ul><li>\"mouse\" at q: <code>mouse\\0</code></li>\n<li>\"track\" at q+1 overwrites from the second byte: <code>mtrack\\0</code></li>\n<li>\"virtual\" at q+2: <code>mtvirtual\\0</code></li></ul>\n<p>First loop prints the characters at q, q+1, q+2: <code>m</code>, <code>t</code>, <code>v</code>. Second loop prints the strings starting there: <code>mtvirtual</code>, <code>tvirtual</code>, <code>virtual</code>. With no spaces or newlines the output is (checked with gcc):</p>\n<pre><code>mtvmtvirtualtvirtualvirtual</code></pre>\n<p><b>Marking:</b> 2 marks for identifying the uninitialised pointer, 3 marks for the overlap trace.</p>"},
    {"q":"Write a C program to read a sentence and print the number of words and the longest word (first one if there is a tie). Show the output for <code>C programming is really powerful</code>.","m":6,"ans":"<pre><code>#include &lt;stdio.h&gt;\n#include &lt;string.h&gt;\nint main(void)\n{\n    char s[200], w[50], longest[50] = \"\";\n    int i = 0, k, count = 0;\n    fgets(s, sizeof s, stdin);\n    s[strcspn(s, \"\\n\")] = '\\0';\n    while (s[i] != '\\0') {\n        while (s[i] == ' ') i++;\n        if (s[i] == '\\0') break;\n        k = 0;\n        while (s[i] != ' ' &amp;&amp; s[i] != '\\0') w[k++] = s[i++];\n        w[k] = '\\0';\n        count++;\n        if (strlen(w) &gt; strlen(longest)) strcpy(longest, w);\n    }\n    printf(\"Words = %d, longest = %s\\n\", count, longest);\n    return 0;\n}</code></pre>\n<p>Output: <code>Words = 5, longest = programming</code>. Using <code>&gt;</code> (not <code>&gt;=</code>) keeps the first longest word on a tie.</p>"}
  ]
});

COURSE.lessons.push({
  id: "m1-8",
  mod: 1,
  title: "Functions: call by value, call by reference, recursion",
  min: 45,
  hy: true,
  html: String.raw`
<p class="lead">Functions let you write a task once and call it many times. Exams test three things here: the four categories of functions, the difference between call by value and call by reference (the swap program), and recursion (factorial, Fibonacci, GCD, Towers of Hanoi) with tracing.</p>

<h2>1. Parts of a function</h2><div class="box def"><p class="t">Definitions</p>
<ul>
<li><b>Function prototype (declaration)</b>: return type, name and parameter types, ending in <code>;</code>. Needed when the call comes before the definition.</li>
<li><b>Function definition</b>: the header plus the body in braces.</li>
<li><b>Actual arguments</b>: the values in the call. <b>Formal parameters</b>: the variables in the definition that receive them.</li>
<li><b>Call by value</b>: the function gets copies. <b>Call by reference</b>: the function gets addresses (pointers) and can change the caller's variables.</li>
<li><b>Recursion</b>: a function calling itself; each call has its own stack frame (parameters, locals, return address).</li>
</ul></div>
<pre><code>#include &lt;stdio.h&gt;
int add(int a, int b);          /* 1. declaration (prototype): before use */

int main(void)
{
    int s = add(3, 4);          /* 2. call: 3 and 4 are ACTUAL arguments */
    printf("%d\n", s);
    return 0;
}

int add(int a, int b)           /* 3. definition: a, b are FORMAL parameters */
{
    return a + b;               /* return sends one value back */
}</code></pre>
<ul>
<li><b>Library functions</b> (printf, sqrt, strlen) are already written; <b>user-defined</b> functions are written by you.</li>
<li>A function returns at most one value with <code>return</code>. A <code>void</code> function returns nothing.</li>
<li>The prototype tells the compiler the return type and parameter types so calls can be checked.</li>
</ul>
<div class="tw"><table>
<tr><th>Category</th><th class="l">Prototype</th><th class="l">Typical use</th></tr>
<tr><td>No arguments, no return value</td><td class="l"><code>void line(void);</code></td><td class="l">print a separator</td></tr>
<tr><td>Arguments, no return value</td><td class="l"><code>void table(int n);</code></td><td class="l">print a multiplication table</td></tr>
<tr><td>No arguments, return value</td><td class="l"><code>int readPositive(void);</code></td><td class="l">read and validate input</td></tr>
<tr><td>Arguments and return value</td><td class="l"><code>int max(int a, int b);</code></td><td class="l">compute and give back a result (most reusable)</td></tr>
</table></div>

<h2>2. Call by value vs call by reference</h2><svg viewBox="0 0 560 210" class="fig" role="img" aria-label="Call by value copies a and b into x and y, so swapping x and y does not change a and b. Call by reference passes addresses, so the function swaps a and b themselves">
  <text x="140" y="16" text-anchor="middle" font-size="13" class="t-red">call by value: swapv(a, b)</text>
  <text x="420" y="16" text-anchor="middle" font-size="13" class="t-green">call by reference: swapr(&amp;a, &amp;b)</text>
  <g font-size="12">
  <text x="20" y="44" class="t-mute">main</text>
  <rect x="60" y="28" width="60" height="28" class="s-blue f-blue"/><text x="90" y="47" text-anchor="middle" class="t-blue">a=10</text>
  <rect x="140" y="28" width="60" height="28" class="s-blue f-blue"/><text x="170" y="47" text-anchor="middle" class="t-blue">b=20</text>
  <text x="20" y="124" class="t-mute">swapv</text>
  <rect x="60" y="108" width="60" height="28" class="s-red f-red"/><text x="90" y="127" text-anchor="middle" class="t-red">x=20</text>
  <rect x="140" y="108" width="60" height="28" class="s-red f-red"/><text x="170" y="127" text-anchor="middle" class="t-red">y=10</text>
  <path d="M90 56 V104 M170 56 V104" class="s-gray" stroke-width="1.5" stroke-dasharray="4 3" fill="none"/>
  <text x="96" y="84" font-size="11" class="t-mute">copies</text>
  <text x="40" y="160" font-size="11" class="t-red">copies swapped, then destroyed;</text><text x="40" y="174" font-size="11" class="t-red">a, b still 10, 20</text>
  <text x="300" y="44" class="t-mute">main</text>
  <rect x="340" y="28" width="60" height="28" class="s-green f-green" stroke-width="2"/><text x="370" y="47" text-anchor="middle" class="t-green">a=20</text>
  <rect x="420" y="28" width="60" height="28" class="s-green f-green" stroke-width="2"/><text x="450" y="47" text-anchor="middle" class="t-green">b=10</text>
  <text x="370" y="72" text-anchor="middle" font-size="10" class="t-mute">at 1000</text><text x="450" y="72" text-anchor="middle" font-size="10" class="t-mute">at 1004</text>
  <text x="300" y="124" class="t-mute">swapr</text>
  <rect x="340" y="108" width="60" height="28" class="s-purple f-purple"/><text x="370" y="127" text-anchor="middle" class="t-purple">px=1000</text>
  <rect x="420" y="108" width="60" height="28" class="s-purple f-purple"/><text x="450" y="127" text-anchor="middle" class="t-purple">py=1004</text>
  <path d="M370 106 V60 M450 106 V60" class="s-purple" stroke-width="1.5" fill="none"/>
  <path d="M365 66 L370 58 L375 66 Z M445 66 L450 58 L455 66 Z" class="d-purple"/>
  <text x="320" y="160" font-size="11" class="t-green">*px and *py ARE a and b:</text><text x="320" y="174" font-size="11" class="t-green">the originals are swapped</text>
  </g>
  <text x="10" y="202" font-size="11" class="t-acc">C passes everything by value; "call by reference" in C means passing an address by value.</text>
</svg>
<div class="box"><p class="t">Key idea</p>
<p><b>Call by value:</b> the function receives a <b>copy</b> of each argument; changing the copy never changes the caller's variable.</p>
<p><b>Call by reference</b> (in C, done with pointers): the caller passes <b>addresses</b> (<code>&amp;a</code>); the function uses <code>*p</code> to read and change the caller's variables.</p>
<p>Arrays are always passed as the address of the first element, so a function can change array elements.</p></div>
<div class="tw"><table>
<tr><th class="l">Call by value</th><th class="l">Call by reference</th></tr>
<tr><td class="l">Copies values: <code>swap(a, b)</code></td><td class="l">Passes addresses: <code>swap(&amp;a, &amp;b)</code></td></tr>
<tr><td class="l">Parameters are ordinary variables</td><td class="l">Parameters are pointers: <code>int *x</code></td></tr>
<tr><td class="l">Original variables unchanged</td><td class="l">Original variables can be changed</td></tr>
<tr><td class="l">Safer; uses extra memory for copies</td><td class="l">Can "return" several values; no copying</td></tr>
</table></div>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Predict the output of the classic swap program.</p>
<pre><code>#include &lt;stdio.h&gt;
void swapv(int x, int y)
{
    int t = x; x = y; y = t;
    printf("inside swapv: x=%d y=%d\n", x, y);
}
void swapr(int *x, int *y)
{
    int t = *x; *x = *y; *y = t;
}
int main(void)
{
    int a = 10, b = 20;
    swapv(a, b);
    printf("after swapv: a=%d b=%d\n", a, b);
    swapr(&amp;a, &amp;b);
    printf("after swapr: a=%d b=%d\n", a, b);
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol>
<li>swapv gets copies x = 10, y = 20 and swaps only the copies, so inside it prints x=20 y=10.</li>
<li>Back in main, a and b are untouched: 10 and 20.</li>
<li>swapr gets the addresses of a and b; <code>*x</code> is a itself, so the swap changes main's variables.</li>
</ol>
<p class="ans">Output:</p>
<pre><code>inside swapv: x=20 y=10
after swapv: a=10 b=20
after swapr: a=20 b=10</code></pre>
</div>

<div class="reveal"><button type="button" class="btn">Try it first: trace a recursion</button><div hidden>
<p><code>int g(int n) { return n &lt;= 1 ? 1 : n + g(n / 2); }</code> What is <code>g(10)</code>?</p>
<p><b>Answer: 18.</b> g(10) = 10 + g(5) = 10 + 5 + g(2) = 15 + 2 + g(1) = 17 + 1 = 18.</p></div></div><h2>3. Recursion</h2>
<div class="box formula"><p class="t">A recursive function calls itself. It needs:</p>
<ol>
<li>a <b>base case</b> that returns without recursing, and</li>
<li>a <b>recursive case</b> that moves towards the base case.</li>
</ol>
<p>$n! = n \times (n-1)!$, $0! = 1$ &nbsp; | &nbsp; $\text{fib}(n) = \text{fib}(n-1) + \text{fib}(n-2)$, $\text{fib}(0)=0, \text{fib}(1)=1$</p>
<p>$\gcd(a, b) = \gcd(b, a \bmod b)$, $\gcd(a, 0) = a$ &nbsp; | &nbsp; Towers of Hanoi with $n$ discs needs $2^n - 1$ moves.</p></div>
<p>Each call gets its own <b>stack frame</b> holding its parameters and locals. Calls pile up until the base case; then the results return in reverse order (last in, first out). Without a base case the stack overflows and the program crashes.</p>
<svg viewBox="0 0 420 150" class="fig" role="img" aria-label="Call stack for fact(4): frames fact 4, 3, 2, 1 stacked; returns 1, 2, 6, 24 going back up">
  <rect x="20" y="110" width="120" height="26" rx="4" class="s-blue f-blue"/><rect x="20" y="80" width="120" height="26" rx="4" class="s-blue f-blue"/><rect x="20" y="50" width="120" height="26" rx="4" class="s-blue f-blue"/><rect x="20" y="20" width="120" height="26" rx="4" class="s-green f-green" stroke-width="2"/>
  <path d="M155 123 V36" class="s-amber" stroke-width="2" fill="none"/><path d="M150 42 L155 33 L160 42 Z" class="d-amber"/>
  <path d="M290 33 V120" class="s-green" stroke-width="2" fill="none"/><path d="M285 114 L290 123 L295 114 Z" class="d-green"/>
  <g font-size="12">
    <text x="28" y="128" class="t-blue">fact(4): 4 * fact(3)</text><text x="28" y="98" class="t-blue">fact(3): 3 * fact(2)</text><text x="28" y="68" class="t-blue">fact(2): 2 * fact(1)</text><text x="28" y="38" class="t-green">fact(1): base, 1</text>
    <text x="164" y="80" class="t-amber">calls push</text><text x="300" y="38" class="t-green">returns 1</text><text x="300" y="68" class="t-green">returns 2</text><text x="300" y="98" class="t-green">returns 6</text><text x="300" y="128" class="t-green">returns 24</text>
  </g>
</svg>

<div class="tool"><p class="tt">Recursion tracer <span>see every call and return, with the call count</span></p>
<div class="row"><label>Function <select data-x="fn">
<option value="fact">factorial(n)</option>
<option value="fib">fibonacci(n)</option>
<option value="sum">sumDigits(n)</option>
<option value="gcd">gcd(a, b)</option>
<option value="hanoi">hanoi(n discs)</option>
</select></label>
<label>n or a <input data-x="a" type="number" value="4" size="5"></label>
<label>b (gcd only) <input data-x="b" type="number" value="18" size="5"></label>
<button class="btn" data-x="go">Trace</button></div>
<div class="out" data-x="out"></div>
</div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Write recursive functions for factorial, GCD, power and Fibonacci, and print fact(5), gcd(48, 18), power(2, 10) and the first 10 Fibonacci numbers.</p>
<pre><code>#include &lt;stdio.h&gt;
long fact(int n)
{
    if (n &lt;= 1) return 1;          /* base case */
    return n * fact(n - 1);        /* recursive case */
}
int gcd(int a, int b)
{
    if (b == 0) return a;
    return gcd(b, a % b);
}
long power(int b, int e)
{
    if (e == 0) return 1;
    return b * power(b, e - 1);
}
int fib(int n)
{
    if (n &lt;= 1) return n;
    return fib(n - 1) + fib(n - 2);
}
int main(void)
{
    int i;
    printf("fact(5) = %ld\n", fact(5));
    printf("gcd(48, 18) = %d\n", gcd(48, 18));
    printf("power(2, 10) = %ld\n", power(2, 10));
    for (i = 0; i &lt; 10; i++)
        printf("%d ", fib(i));
    printf("\n");
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol>
<li>$5! = 5 \times 4 \times 3 \times 2 \times 1 = 120$.</li>
<li>gcd(48, 18) $\to$ gcd(18, 12) $\to$ gcd(12, 6) $\to$ gcd(6, 0) = 6.</li>
<li>$2^{10} = 1024$, reached after 10 recursive calls plus the base call.</li>
<li>Fibonacci: 0 1 1 2 3 5 8 13 21 34. Recursive fib is slow: fib(5) alone makes 15 calls because it recomputes the same values.</li>
</ol>
<p class="ans">Output:</p>
<pre><code>fact(5) = 120
gcd(48, 18) = 6
power(2, 10) = 1024
0 1 1 2 3 5 8 13 21 34 </code></pre>
</div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Predict the output: work before the recursive call happens on the way down, work after it happens on the way back up.</p>
<pre><code>#include &lt;stdio.h&gt;
void f(int n)
{
    if (n == 0) return;
    printf("%d ", n);
    f(n - 1);
    printf("%d ", n);
}
int main(void)
{
    f(3);
    printf("\n");
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol>
<li>f(3) prints 3, calls f(2), which prints 2, calls f(1), which prints 1, calls f(0) which returns at once.</li>
<li>Now each frame finishes its second printf in reverse order: f(1) prints 1, f(2) prints 2, f(3) prints 3.</li>
</ol>
<p class="ans">Output:</p>
<pre><code>3 2 1 1 2 3 </code></pre>
</div>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">Towers of Hanoi: move 3 discs from peg A to peg C using B, never placing a larger disc on a smaller one.</p>
<pre><code>#include &lt;stdio.h&gt;
int moves = 0;
void hanoi(int n, char from, char to, char via)
{
    if (n == 0) return;
    hanoi(n - 1, from, via, to);     /* park n-1 discs on the spare peg */
    printf("Move disc %d from %c to %c\n", n, from, to);
    moves++;
    hanoi(n - 1, via, to, from);     /* bring them onto the target */
}
int main(void)
{
    hanoi(3, 'A', 'C', 'B');
    printf("Total moves = %d\n", moves);
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol>
<li>To move n discs: move the top $n-1$ to the spare peg, move the biggest disc, then move the $n-1$ discs on top of it.</li>
<li>Moves satisfy $M(n) = 2M(n-1) + 1$, $M(0) = 0$, so $M(n) = 2^n - 1 = 7$ for 3 discs.</li>
</ol>
<p class="ans">Output:</p>
<pre><code>Move disc 1 from A to C
Move disc 2 from A to B
Move disc 1 from C to B
Move disc 3 from A to C
Move disc 1 from B to A
Move disc 2 from B to C
Move disc 1 from A to C
Total moves = 7</code></pre>
</div>

<div class="tw"><table>
<tr><th class="l">Recursion</th><th class="l">Iteration</th></tr>
<tr><td class="l">Function calls itself</td><td class="l">Loop repeats a block</td></tr>
<tr><td class="l">Stops at a base case</td><td class="l">Stops when the condition fails</td></tr>
<tr><td class="l">Uses stack memory per call; may overflow</td><td class="l">Constant extra memory</td></tr>
<tr><td class="l">Short code for tree-like problems (Hanoi)</td><td class="l">Usually faster</td></tr>
</table></div>


<div class="wex"><p class="lab">Worked example 5 (from your class slides: multiple return statements)</p>
<p class="q">Find the maximum of three floats with a function that has several return statements. Run with 3.5, 9.25, 7.</p>
<pre><code>#include &lt;stdio.h&gt;
float maximum(float, float, float);
int main(void)
{
    float x, y, z, max;
    printf("Enter three numbers\n");
    scanf("%f%f%f", &amp;x, &amp;y, &amp;z);     /* %f for float */
    max = maximum(x, y, z);
    printf("maximum = %.2f\n", max);
    return 0;
}
float maximum(float a, float b, float c)
{
    if (a &gt; b)
    {
        if (a &gt; c) return (a);
        else       return (c);
    }
    else
    {
        if (b &gt; c) return (b);
        else       return (c);
    }
}</code></pre><p class="sol">Solution</p>
<ol><li>3.5 &gt; 9.25 is false, so the else branch runs.</li>
<li>9.25 &gt; 7 is true, so <code>return (b)</code> sends 9.25 back and the function ends at once.</li>
<li>The slide reads floats with <code>%d</code> and prints with <code>"maximum&amp;d"</code>; both must be <code>%f</code>.</li>
</ol>
<p>Input:</p><pre><code>3.5 9.25 7</code></pre>
<p class="ans">Output:</p>
<pre><code>Enter three numbers
maximum = 9.25</code></pre></div>
<div class="wex"><p class="lab">Worked example 6 (from your class slides: recursive sum)</p>
<p class="q">Trace <code>sum(5)</code> for the slide's recursive function <code>sum(n) = n + sum(n-1)</code>, <code>sum(0) = 0</code>.</p>
<pre><code>#include &lt;stdio.h&gt;
int sum(int n)
{
    int value = 0;
    if (n == 0)
        return (value);
    else
        value = n + sum(n - 1);
    return (value);
}
int main(void)
{
    int n, temp;
    printf("Enter any integer number\n");
    scanf("%d", &amp;n);
    temp = sum(n);
    printf("value = %d and its sum = %d\n", n, temp);
    return 0;
}</code></pre><p class="sol">Solution</p>
<ol><li>sum(5) = 5 + sum(4); sum(4) = 4 + sum(3); ... ; sum(1) = 1 + sum(0).</li>
<li>Base case sum(0) returns 0; the calls then return 1, 3, 6, 10, 15 while unwinding.</li>
<li>Note the slide writes <code>if(n= = 0)</code> with a space; <code>= =</code> is a syntax error, it must be <code>==</code>.</li>
</ol>
<p>Input:</p><pre><code>5</code></pre>
<p class="ans">Output:</p>
<pre><code>Enter any integer number
value = 5 and its sum = 15</code></pre></div>
<div class="wex"><p class="lab">Worked example 7 (from your class slides: math.h functions)</p>
<p class="q">Give the output of the slide's math function calls (link with <code>-lm</code> in gcc).</p>
<pre><code>#include &lt;stdio.h&gt;
#include &lt;math.h&gt;
int main(void)
{
    printf("%f\n", sqrt(16));
    printf("%f\n", ceil(1.4));
    printf("%f\n", floor(1.4));
    printf("%f\n", pow(4, 3));
    printf("%f %f\n", trunc(-2.7), round(2.5));
    printf("%f\n", floor(-1.4));
    return 0;
}</code></pre><p class="sol">Solution</p>
<ol><li>sqrt(16) = 4; ceil(1.4) = 2 (next integer up); floor(1.4) = 1 (next integer down); pow(4, 3) = 64.</li>
<li>All of them return double, so <code>%f</code> prints 6 decimals.</li>
<li>trunc(-2.7) drops the fraction: -2. round(2.5) rounds halves away from zero: 3. floor(-1.4) goes down: -2.</li>
</ol>
<p class="ans">Output:</p>
<pre><code>4.000000
2.000000
1.000000
64.000000
-2.000000 3.000000
-2.000000</code></pre></div>
<div class="box exam"><p class="t">Functions in your past papers</p>
<ul>
<li>FAT D2 April 2026, Q2 (10): calculateTotal() by value and findHighestSale() by reference.</li>
<li>CAT-1 D1 2025-26, Q3(a) (5): reverse a number in place through a pointer, no return statement.</li>
<li>CAT-1 A1 January 2026 (Chennai), Q2 (10): validate an access PIN with a recursive function (worked example 8).</li>
<li>FAT D1 April 2026, Q2 (10): recursive product of array elements (in the arrays lesson).</li>
</ul></div><svg viewBox="0 0 560 200" class="fig" role="img" aria-label="Recursion tree of fib(4): 9 calls; fib(2) is computed twice and fib(1) three times; base cases in green">
  <g class="s-gray" stroke-width="1.5" fill="none"><path d="M280 34 L160 84 M280 34 L410 84 M160 84 L90 134 M160 84 L230 134 M90 134 L50 180 M90 134 L130 180 M410 84 L370 134 M410 84 L460 134"/></g>
  <g font-size="12">
  <rect x="245" y="18" width="70" height="26" rx="13" class="s-blue f-blue"/><text x="280" y="36" text-anchor="middle" class="t-blue">fib(4)=3</text>
  <rect x="125" y="70" width="70" height="26" rx="13" class="s-blue f-blue"/><text x="160" y="88" text-anchor="middle" class="t-blue">fib(3)=2</text>
  <rect x="375" y="70" width="70" height="26" rx="13" class="s-amber f-amber"/><text x="410" y="88" text-anchor="middle" class="t-amber">fib(2)=1</text>
  <rect x="55" y="120" width="70" height="26" rx="13" class="s-amber f-amber"/><text x="90" y="138" text-anchor="middle" class="t-amber">fib(2)=1</text>
  <rect x="195" y="120" width="70" height="26" rx="13" class="s-green f-green"/><text x="230" y="138" text-anchor="middle" class="t-green">fib(1)=1</text>
  <rect x="335" y="120" width="70" height="26" rx="13" class="s-green f-green"/><text x="370" y="138" text-anchor="middle" class="t-green">fib(1)=1</text>
  <rect x="425" y="120" width="70" height="26" rx="13" class="s-green f-green"/><text x="460" y="138" text-anchor="middle" class="t-green">fib(0)=0</text>
  <rect x="15" y="166" width="70" height="26" rx="13" class="s-green f-green"/><text x="50" y="184" text-anchor="middle" class="t-green">fib(1)=1</text>
  <rect x="95" y="166" width="70" height="26" rx="13" class="s-green f-green"/><text x="130" y="184" text-anchor="middle" class="t-green">fib(0)=0</text>
  </g>
  <text x="200" y="182" font-size="11" class="t-mute">9 calls in all; green = base case;</text>
  <text x="200" y="196" font-size="11" class="t-amber">amber fib(2) is computed twice (wasted work)</text>
</svg><div class="wex"><p class="lab">Worked example 8 (CAT-1 A1 January 2026, Chennai, Q2: click through the recursion)</p>
<p class="q">A PIN is valid if it has only digits, at least four digits, at least one even and at least one odd digit, and is not a palindrome. Validate it with recursive functions. Trace <code>4821</code>.</p>
<pre><code>#include &lt;stdio.h&gt;
#include &lt;string.h&gt;
/* returns 0 at a non-digit; counts even and odd digits */
int scan(const char *s, int i, int *even, int *odd)
{
    if (s[i] == '\0') return 1;                   /* base case */
    if (s[i] &lt; '0' || s[i] &gt; '9') return 0;
    if ((s[i] - '0') % 2 == 0) (*even)++;
    else (*odd)++;
    return scan(s, i + 1, even, odd);
}
int isPal(const char *s, int lo, int hi)
{
    if (lo &gt;= hi) return 1;                       /* base case */
    if (s[lo] != s[hi]) return 0;
    return isPal(s, lo + 1, hi - 1);
}
int main(void)
{
    char pin[50];
    int even = 0, odd = 0, n;
    printf("Enter PIN: ");
    scanf("%49s", pin);
    n = strlen(pin);
    if (!scan(pin, 0, &amp;even, &amp;odd))
        printf("Invalid: only digits 0-9 allowed\n");
    else if (n &lt; 4)
        printf("Invalid: at least four digits needed\n");
    else if (even == 0 || odd == 0)
        printf("Invalid: needs an even and an odd digit\n");
    else if (isPal(pin, 0, n - 1))
        printf("Invalid: PIN is a palindrome\n");
    else
        printf("Valid PIN\n");
    return 0;
}</code></pre>
<div class="steps">
<div class="st"><code>scan("4821", 0)</code>: '4' is a digit, even, so even = 1; call <code>scan(.., 1)</code>.</div>
<div class="st">'8' even (even = 2); '2' even (even = 3); '1' odd (odd = 1). At i = 4 the character is <code>'\0'</code>: base case returns 1, and each waiting call passes the 1 back up.</div>
<div class="st">Length 4 &ge; 4, even = 3, odd = 1: both present.</div>
<div class="st"><code>isPal(s, 0, 3)</code>: s[0] = '4' and s[3] = '1' differ, return 0 at once. Not a palindrome.</div>
<div class="st">All four rules pass: <b>Valid PIN</b>.</div>
</div>
<p class="ans">Results (compiled and run): 4821 &#8594; Valid PIN; 1221 &#8594; palindrome; 2468 &#8594; needs an even and an odd digit; 12a4 &#8594; only digits allowed; 123 &#8594; at least four digits.</p></div><div class="box tip"><p class="t">Exam tip: writing recursive functions</p>
<ol><li>Write the base case first, as the first line of the function.</li>
<li>Make each recursive call work on a smaller problem (n-1, n/10, i+1, a shorter range).</li>
<li>Trust the call: assume <code>f(n-1)</code> is correct and only combine its result.</li>
<li>For a trace question, draw the stack of calls going down and the returned values coming back up.</li></ol></div><div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Writing the swap with plain <code>int</code> parameters and expecting the caller's values to change.</li>
<li>Missing or unreachable base case: <code>fact(n)</code> with <code>if (n == 0)</code> called with a negative n never stops.</li>
<li>Calling a function before its prototype or definition (modern gcc refuses implicit declarations).</li>
<li>Declaring a function as returning <code>int</code> but forgetting <code>return</code> on some path: the caller gets garbage.</li>
<li>Thinking <code>return a, b;</code> returns two values. It returns only b (comma operator).</li>
</ul></div>
<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Actual vs formal parameters?</div><div class="bk">Actual: values in the call. Formal: variables in the function header that receive copies.</div></div>
<div class="flip"><div class="fr">How does C do call by reference?</div><div class="bk">Pass addresses (<code>&amp;a</code>) to pointer parameters (<code>int *p</code>) and change <code>*p</code>.</div></div>
<div class="flip"><div class="fr">Two parts every recursive function needs?</div><div class="bk">A base case and a recursive case that moves toward it.</div></div>
<div class="flip"><div class="fr">No base case?</div><div class="bk">Infinite recursion: the stack overflows and the program crashes.</div></div>
<div class="flip"><div class="fr">Moves for Towers of Hanoi, n discs?</div><div class="bk">$2^n - 1$ (7 for 3 discs).</div></div>
<div class="flip"><div class="fr">Calls made by naive fib(4)?</div><div class="bk">9 (fib(2) twice, fib(1) three times).</div></div>
<div class="flip"><div class="fr">How is an array passed to a function?</div><div class="bk">As the address of its first element, so the function can change the caller's array.</div></div>
<div class="flip"><div class="fr">Four categories of user-defined functions?</div><div class="bk">No args/no return, args/no return, no args/return, args/return.</div></div>
</div>`,
  quiz: [
    {"q":"When a function is called by value, changes to the parameter inside the function:","o":["change the original variable","change only the local copy","cause a compile error","change the variable only if it is global"],"a":1,"w":"Call by value copies the argument; the copy lives only inside the function."},
    {"q":"Predict the output.<pre><code>#include &lt;stdio.h&gt;\nint f(int n)\n{\n    if (n &lt;= 0) return 0;\n    return n % 10 + f(n / 10);\n}\nint main(void)\n{\n    printf(\"%d\", f(1234));\n    return 0;\n}</code></pre>","o":["1234","4321","10","24"],"a":2,"w":"It adds the digits: 4 + 3 + 2 + 1 = 10."},
    {"q":"Predict the output.<pre><code>#include &lt;stdio.h&gt;\nint f(int n)\n{\n    return n &lt;= 1 ? 1 : n * f(n - 2);\n}\nint main(void)\n{\n    printf(\"%d\", f(7));\n    return 0;\n}</code></pre>","o":["5040","105","48","7"],"a":1,"w":"f(7) = 7 * 5 * 3 * f(1) = 105."},
    {"q":"How many moves does Towers of Hanoi need for 5 discs?","o":["25","31","32","10"],"a":1,"w":"2^5 - 1 = 31."},
    {"q":"Predict the output.<pre><code>#include &lt;stdio.h&gt;\nvoid f(int n)\n{\n    if (n &gt; 0)\n    {\n        f(n - 1);\n        printf(\"%d \", n);\n    }\n}\nint main(void)\n{\n    f(3);\n    return 0;\n}</code></pre>","o":["3 2 1","1 2 3","3 2 1 0","0 1 2 3"],"a":1,"w":"The printf comes after the recursive call, so values print while returning: 1, 2, 3."},
    {"q":"What happens to a recursive function with no base case?","o":["It returns 0","It runs once","It recurses until the stack overflows","The compiler adds a base case"],"a":2,"w":"Each call adds a stack frame; without a stopping point memory runs out and the program crashes."},
    {"q":"An array passed to a function is received as:","o":["A copy of all elements","The address of its first element","Its size only","A copy of the first element"],"a":1,"w":"The array name decays to a pointer to element 0, so the function can modify the caller's array."},
    {"q":"What is <code>printf(\"%f\", floor(-1.4));</code>?","o":["-1.000000","-2.000000","1.000000","-1.400000"],"a":1,"w":"floor rounds towards minus infinity, so -1.4 becomes -2."},
    {"q":"For the slide's recursive <code>sum(n)</code> (n + sum(n-1), sum(0) = 0), what is sum(4)?","o":["4","10","24","15"],"a":1,"w":"4 + 3 + 2 + 1 + 0 = 10."},
    {"q":"How many calls (including the first) does the naive recursive <code>fib(4)</code> make?","o":["4","5","9","15"],"a":2,"w":"The recursion tree has 9 nodes: fib(4), fib(3), two fib(2), three fib(1), two fib(0). 4 or 5 counts only distinct values; 15 is the count for fib(5)."},
    {"q":"Predict the output.<pre><code>#include &lt;stdio.h&gt;\nint sq(int x)\n{\n    x = x * x;\n    return x;\n}\nint main(void)\n{\n    int a = 5, b;\n    b = sq(a);\n    printf(\"%d %d\", a, b);\n    return 0;\n}</code></pre>","o":["25 25","5 25","5 5","25 5"],"a":1,"w":"a is passed by value: sq changes only its copy x. a stays 5 and b receives the returned 25."},
    {"q":"What does <code>f(4096)</code> return?<pre><code>int f(int n)\n{\n    if (n == 0) return 0;\n    return n % 10 + f(n / 10);\n}</code></pre>","o":["19","4096","6904","4"],"a":0,"w":"f adds the digits: 6 + 9 + 0 + 4 = 19. Reversing would give 6904; the last call level returns 4, not the total."},
    {"q":"When is a function prototype REQUIRED in C?","o":["Always, even for main","When the function is called before its definition appears","Only for void functions","Only for recursive functions"],"a":1,"w":"The compiler must know the types before it sees the call. If the definition comes first, it serves as the declaration. main never needs one; void and recursive functions follow the same rule as others."},
    {"q":"Which of these is NOT stored in a function's stack frame?","o":["Its parameters","Its local auto variables","The return address","Its static local variables"],"a":3,"w":"static locals live in the data segment for the whole program run, so they keep their value between calls. Parameters, auto locals and the return address are pushed for every call."}
  ],
  exam: [
    {"q":"Differentiate call by value and call by reference. Write a program to swap two numbers using both methods and show the output.","m":10,"ans":"<div class=\"tw\"><table>\n<tr><th class=\"l\">Call by value</th><th class=\"l\">Call by reference</th></tr>\n<tr><td class=\"l\">Values of actual arguments are copied into formal parameters</td><td class=\"l\">Addresses of actual arguments are passed</td></tr>\n<tr><td class=\"l\">Formal parameters are ordinary variables</td><td class=\"l\">Formal parameters are pointers</td></tr>\n<tr><td class=\"l\">Changes inside are not reflected in the caller</td><td class=\"l\">Changes through pointers are reflected in the caller</td></tr>\n<tr><td class=\"l\">Call: <code>swap(a, b)</code></td><td class=\"l\">Call: <code>swap(&amp;a, &amp;b)</code></td></tr>\n<tr><td class=\"l\">Extra memory for the copies</td><td class=\"l\">Only addresses are copied</td></tr>\n</table></div>\n<pre><code>#include &lt;stdio.h&gt;\nvoid swapByValue(int x, int y)\n{\n    int t = x;\n    x = y;\n    y = t;\n}\nvoid swapByReference(int *x, int *y)\n{\n    int t = *x;\n    *x = *y;\n    *y = t;\n}\nint main(void)\n{\n    int a = 5, b = 9;\n    printf(\"Before: a=%d b=%d\\n\", a, b);\n    swapByValue(a, b);\n    printf(\"After call by value: a=%d b=%d\\n\", a, b);\n    swapByReference(&amp;a, &amp;b);\n    printf(\"After call by reference: a=%d b=%d\\n\", a, b);\n    return 0;\n}</code></pre>\n<p>Output:</p>\n<pre><code>Before: a=5 b=9\nAfter call by value: a=5 b=9\nAfter call by reference: a=9 b=5</code></pre>\n<p>Memory picture: in call by value, x and y are separate boxes holding 5 and 9; swapping them leaves a and b alone. In call by reference, x holds the address of a and y the address of b, so <code>*x = *y</code> writes directly into a.</p>"},
    {"q":"What is recursion? Write recursive functions to find the GCD of two numbers and the factorial of a number. Trace the calls for gcd(105, 30) and fact(4). Compare recursion with iteration.","m":10,"ans":"<p><b>Recursion</b> is a technique in which a function calls itself, directly or indirectly, to solve a smaller instance of the same problem. It must have a base case (stopping condition) and each call must move towards it.</p>\n<pre><code>#include &lt;stdio.h&gt;\nint gcd(int a, int b)\n{\n    if (b == 0)\n        return a;\n    return gcd(b, a % b);\n}\nlong fact(int n)\n{\n    if (n == 0)\n        return 1;\n    return n * fact(n - 1);\n}\nint main(void)\n{\n    printf(\"gcd(105, 30) = %d\\n\", gcd(105, 30));\n    printf(\"fact(4) = %ld\\n\", fact(4));\n    return 0;\n}</code></pre>\n<p>Output:</p>\n<pre><code>gcd(105, 30) = 15\nfact(4) = 24</code></pre>\n<p><b>Trace gcd:</b> gcd(105, 30) $\\to$ gcd(30, 15) [105 mod 30 = 15] $\\to$ gcd(15, 0) [30 mod 15 = 0] $\\to$ returns 15.</p>\n<p><b>Trace fact:</b> fact(4) = 4 * fact(3); fact(3) = 3 * fact(2); fact(2) = 2 * fact(1); fact(1) = 1 * fact(0); fact(0) = 1. Returning: fact(1) = 1, fact(2) = 2, fact(3) = 6, fact(4) = 24.</p>\n<p><b>Recursion vs iteration:</b> recursion uses the call stack (memory per call, risk of overflow, slower due to call overhead) but gives short, natural code for problems defined recursively; iteration uses loops, constant memory and is usually faster. Every recursive algorithm can be rewritten iteratively.</p>"},
    {"q":"Explain the four categories of user-defined functions based on arguments and return values, with one program that uses all four.","m":10,"ans":"<ol>\n<li><b>No arguments, no return value</b>: the function does a fixed task: <code>void line(void)</code>.</li>\n<li><b>Arguments, no return value</b>: data comes in but nothing goes back: <code>void table(int n)</code>.</li>\n<li><b>No arguments, return value</b>: the function produces a value on its own: <code>int getYear(void)</code>.</li>\n<li><b>Arguments and return value</b>: takes data, gives a result: <code>int maxOf(int a, int b)</code>. Most flexible and reusable.</li>\n</ol>\n<pre><code>#include &lt;stdio.h&gt;\nvoid line(void)\n{\n    printf(\"----------\\n\");\n}\nvoid table(int n)\n{\n    int i;\n    for (i = 1; i &lt;= 3; i++)\n        printf(\"%d x %d = %d\\n\", n, i, n * i);\n}\nint getYear(void)\n{\n    return 2026;\n}\nint maxOf(int a, int b)\n{\n    return a &gt; b ? a : b;\n}\nint main(void)\n{\n    line();\n    table(7);\n    line();\n    printf(\"Year = %d\\n\", getYear());\n    printf(\"Max = %d\\n\", maxOf(42, 17));\n    return 0;\n}</code></pre>\n<p>Output:</p>\n<pre><code>----------\n7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n----------\nYear = 2026\nMax = 42</code></pre>"},
    {"q":"Write a recursive program to convert a decimal number to binary and to print the Fibonacci series up to n terms.","m":5,"ans":"<p>For binary: print the binary of n/2 first, then the last bit n % 2 (work after the recursive call prints in the right order).</p>\n<pre><code>#include &lt;stdio.h&gt;\nvoid binary(int n)\n{\n    if (n &gt; 1)\n        binary(n / 2);\n    printf(\"%d\", n % 2);\n}\nint fib(int n)\n{\n    return n &lt;= 1 ? n : fib(n - 1) + fib(n - 2);\n}\nint main(void)\n{\n    int i, n = 8;\n    binary(13);\n    printf(\"\\n\");\n    for (i = 0; i &lt; n; i++)\n        printf(\"%d \", fib(i));\n    printf(\"\\n\");\n    return 0;\n}</code></pre>\n<p>Output:</p>\n<pre><code>1101\n0 1 1 2 3 5 8 13 </code></pre>\n<p>Check: $13 = 8 + 4 + 1 = 1101_2$.</p>"},
    {"q":"FAT-style (asked in FAT D2 April 2026, Q2): Write calculateTotal() using call by value that receives the sales of 5 months stored in an array and returns the total; write findHighestSale() using call by reference that finds the highest monthly sale and stores it in a variable through a pointer. In main(), read 5 sales, call both functions and display total and highest sale.","m":10,"ans":"<pre><code>#include &lt;stdio.h&gt;\nfloat calculateTotal(float s[], int n)         /* the values are only read */\n{\n    float t = 0;\n    for (int i = 0; i &lt; n; i++)\n        t += s[i];\n    return t;\n}\nvoid findHighestSale(float s[], int n, float *high)   /* result via pointer */\n{\n    *high = s[0];\n    for (int i = 1; i &lt; n; i++)\n        if (s[i] &gt; *high)\n            *high = s[i];\n}\nint main(void)\n{\n    float sales[5], total, highest;\n    printf(\"Enter sales for 5 months: \");\n    for (int i = 0; i &lt; 5; i++)\n        scanf(\"%f\", &amp;sales[i]);\n    total = calculateTotal(sales, 5);\n    findHighestSale(sales, 5, &amp;highest);\n    printf(\"\\nTotal sales   = %.2f\\n\", total);\n    printf(\"Highest sale  = %.2f\\n\", highest);\n    return 0;\n}</code></pre><p>Sample run:</p><pre><code>Enter sales for 5 months: \nTotal sales   = 15400.50\nHighest sale  = 4100.00</code></pre><p><b>Explanation:</b> calculateTotal only reads the values and returns the result with <code>return</code>. findHighestSale returns nothing; it receives the address <code>&amp;highest</code> and writes the answer through <code>*high</code>, so main's variable changes (call by reference by pointer). Note that an array argument is always passed as the address of its first element; \"call by value\" here refers to how the result comes back.</p>"},
    {"q":"CAT-style (asked in CAT-1 D1 2025-26, Q3a): Write a C program in which main() passes an integer to a user-defined function that reverses its digits. The function must modify main's variable directly without any return statement. Display the number before and after the call.","m":5,"ans":"<pre><code>#include &lt;stdio.h&gt;\nvoid reverse(int *p)          /* call by reference: receives an address */\n{\n    int rev = 0, n = *p;\n    while (n != 0)\n    {\n        rev = rev * 10 + n % 10;\n        n = n / 10;\n    }\n    *p = rev;                 /* writes straight into main's variable */\n}\nint main(void)\n{\n    int num;\n    printf(\"Enter an integer: \");\n    scanf(\"%d\", &amp;num);\n    printf(\"\\nBefore calling reverse(): %d\\n\", num);\n    reverse(&amp;num);            /* no return value is used */\n    printf(\"After calling reverse():  %d\\n\", num);\n    return 0;\n}</code></pre><pre><code>Enter an integer: \nBefore calling reverse(): 1234\nAfter calling reverse():  4321</code></pre><p>Call by reference is required: main passes <code>&amp;num</code>, the function stores the reversed value with <code>*p = rev;</code>. Call by value would change only the function's copy.</p>"},
    {"q":"CAT-1 A1 January 2026 (Chennai), Q2: A digital locker system requires employees to set a secure access PIN. Develop a C program using a recursive function that validates the PIN: the PIN consists only of numeric digits (0-9); it must contain at least four digits; it must include at least one even digit and at least one odd digit; it must not be a palindrome.","m":10,"ans":"<p>Program (two recursive functions; compiled and run):</p><pre><code>#include &lt;stdio.h&gt;\n#include &lt;string.h&gt;\n/* returns 0 at a non-digit; counts even and odd digits */\nint scan(const char *s, int i, int *even, int *odd)\n{\n    if (s[i] == '\\0') return 1;                   /* base case */\n    if (s[i] &lt; '0' || s[i] &gt; '9') return 0;\n    if ((s[i] - '0') % 2 == 0) (*even)++;\n    else (*odd)++;\n    return scan(s, i + 1, even, odd);\n}\nint isPal(const char *s, int lo, int hi)\n{\n    if (lo &gt;= hi) return 1;                       /* base case */\n    if (s[lo] != s[hi]) return 0;\n    return isPal(s, lo + 1, hi - 1);\n}\nint main(void)\n{\n    char pin[50];\n    int even = 0, odd = 0, n;\n    printf(\"Enter PIN: \");\n    scanf(\"%49s\", pin);\n    n = strlen(pin);\n    if (!scan(pin, 0, &amp;even, &amp;odd))\n        printf(\"Invalid: only digits 0-9 allowed\\n\");\n    else if (n &lt; 4)\n        printf(\"Invalid: at least four digits needed\\n\");\n    else if (even == 0 || odd == 0)\n        printf(\"Invalid: needs an even and an odd digit\\n\");\n    else if (isPal(pin, 0, n - 1))\n        printf(\"Invalid: PIN is a palindrome\\n\");\n    else\n        printf(\"Valid PIN\\n\");\n    return 0;\n}</code></pre><p>Sample runs: <code>4821</code> Valid PIN; <code>1221</code> Invalid: PIN is a palindrome; <code>2468</code> Invalid: needs an even and an odd digit; <code>12a4</code> Invalid: only digits 0-9 allowed; <code>123</code> Invalid: at least four digits needed.</p>\n<p><b>Marking:</b> 3 digit check with recursion and base case, 2 length, 2 even/odd counts through pointers, 3 recursive palindrome check and output.</p>"},
    {"q":"Draw the recursion tree for <code>fib(4)</code> using <code>fib(n) = fib(n-1) + fib(n-2)</code>, <code>fib(0) = 0</code>, <code>fib(1) = 1</code>. How many calls are made and how many times is each value computed? Why is this inefficient, and how would an iterative loop fix it?","m":5,"ans":"<p>Tree (as in the diagram in the lesson): fib(4) calls fib(3) and fib(2); fib(3) calls fib(2) and fib(1); each fib(2) calls fib(1) and fib(0). Value: fib(4) = 3.</p>\n<p>Calls: 9 in total. fib(4) once, fib(3) once, fib(2) twice, fib(1) three times, fib(0) twice.</p>\n<p>The same sub-problems are solved again and again, so the number of calls grows roughly like $1.6^n$. A loop keeps the last two values: <code>a = 0, b = 1; for (i = 2; i &lt;= n; i++) { c = a + b; a = b; b = c; }</code> does n - 1 additions with no repeated work and no stack frames.</p>"}
  ],
  init: function (root) {
    var fn = root.querySelector('[data-x="fn"]'), ia = root.querySelector('[data-x="a"]'), ib = root.querySelector('[data-x="b"]');
    var out = root.querySelector('[data-x="out"]'), go = root.querySelector('[data-x="go"]');
    if (!fn || !ia || !ib || !out || !go) return;
    function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
    function run() {
      var kind = fn.value, a = parseInt(ia.value, 10), b = parseInt(ib.value, 10);
      var lines = [], calls = 0, maxd = 0, LIMIT = 300, extra = '';
      function pad(d) { var s = ''; for (var i = 0; i < d; i++) s += '|  '; return s; }
      function enter(d, s) { calls++; if (d + 1 > maxd) maxd = d + 1; if (lines.length < LIMIT) lines.push(pad(d) + 'call ' + s); }
      function leave(d, s, v) { if (lines.length < LIMIT) lines.push(pad(d) + s + ' returns ' + v); }
      function fact(n, d) { var s = 'fact(' + n + ')'; enter(d, s); var v = n <= 1 ? 1 : n * fact(n - 1, d + 1); leave(d, s, v); return v; }
      function fib(n, d) { var s = 'fib(' + n + ')'; enter(d, s); var v = n <= 1 ? n : fib(n - 1, d + 1) + fib(n - 2, d + 1); leave(d, s, v); return v; }
      function sum(n, d) { var s = 'sumDigits(' + n + ')'; enter(d, s); var v = n === 0 ? 0 : n % 10 + sum(Math.floor(n / 10), d + 1); leave(d, s, v); return v; }
      function gcd(x, y, d) { var s = 'gcd(' + x + ', ' + y + ')'; enter(d, s); var v = y === 0 ? x : gcd(y, x % y, d + 1); leave(d, s, v); return v; }
      function hanoi(n, f, t, v, d) {
        var s = 'hanoi(' + n + ', ' + f + ', ' + t + ', ' + v + ')'; enter(d, s);
        if (n > 0) { hanoi(n - 1, f, v, t, d + 1); if (lines.length < LIMIT) lines.push(pad(d + 1) + 'MOVE disc ' + n + ' from ' + f + ' to ' + t); hanoi(n - 1, v, t, f, d + 1); }
        leave(d, s, 'void'); return 0;
      }
      var res;
      if (isNaN(a)) { out.textContent = 'Enter a whole number.'; return; }
      if (kind === 'fact') { if (a < 0 || a > 15) { out.textContent = 'Use n from 0 to 15.'; return; } res = fact(a, 0); }
      else if (kind === 'fib') { if (a < 0 || a > 8) { out.textContent = 'Use n from 0 to 8 (the call tree grows very fast).'; return; } res = fib(a, 0); }
      else if (kind === 'sum') { if (a < 0 || a > 999999999) { out.textContent = 'Use a non-negative number below 10^9.'; return; } res = sum(a, 0); }
      else if (kind === 'gcd') { if (isNaN(b) || a < 0 || b < 0 || a > 1000000 || b > 1000000) { out.textContent = 'Use non-negative a and b up to 1000000.'; return; } res = gcd(a, b, 0); }
      else { if (a < 1 || a > 4) { out.textContent = 'Use 1 to 4 discs.'; return; } hanoi(a, 'A', 'C', 'B', 0); res = (Math.pow(2, a) - 1) + ' moves'; extra = ' (calls include the empty n = 0 calls)'; }
      if (calls * 2 > LIMIT) lines.push('... trace cut at ' + LIMIT + ' lines');
      out.innerHTML = '<pre><code>' + esc(lines.join('\n')) + '</code></pre><p><b>Result: ' + esc(res) + '</b> | total calls: ' + calls + extra + ' | maximum stack depth: ' + maxd + '</p>';
    }
    go.addEventListener('click', run);
    run();
  }
});

COURSE.lessons.push({
  id: "m1-9",
  mod: 1,
  title: "Storage classes, scope, visibility and lifetime",
  min: 30,
  hy: true,
  html: String.raw`
<p class="lead">A variable has a type, and it also has a <b>storage class</b> that decides where it lives, what it starts with, who can see it and how long it survives. The four storage classes and the static counter program are standard 10-mark material.</p>

<h2>1. Three properties of every variable</h2>
<div class="box def"><p class="t">Definitions</p>
<ul>
<li><b>Scope</b>: the region of the program text where the name can be used (block, function, file, function prototype).</li>
<li><b>Visibility</b>: whether the variable can actually be accessed at a point. A variable in scope can be hidden ("shadowed") by an inner variable with the same name.</li>
<li><b>Lifetime</b>: how long the storage exists while the program runs (until the block ends, or for the whole run).</li>
</ul></div>

<svg viewBox="0 0 560 210" class="fig" role="img" aria-label="Nested scopes: file scope holds global x = 10; main's block declares x = 20 which hides the global; an inner block declares x = 30 which hides main's x">
  <rect x="10" y="10" width="540" height="190" rx="8" class="s-amber f-amber" stroke-width="1.5"/>
  <text x="22" y="30" font-size="12" class="t-amber">file scope:  int x = 10;   (global, visible in every function below)</text>
  <rect x="34" y="42" width="500" height="148" rx="8" class="s-blue f-blue" stroke-width="1.5"/>
  <text x="46" y="62" font-size="12" class="t-blue">main() block:  int x = 20;   hides the global x here</text>
  <rect x="60" y="74" width="300" height="70" rx="8" class="s-green f-green" stroke-width="1.5"/>
  <text x="72" y="94" font-size="12" class="t-green">inner { } block:  int x = 30;</text>
  <text x="72" y="112" font-size="12" class="t-green">printf("%d", x);  prints 30</text>
  <text x="72" y="130" font-size="11" class="t-mute">x = 30 dies at the closing brace</text>
  <text x="46" y="166" font-size="12" class="t-blue">after the block: printf("%d", x);  prints 20</text>
  <text x="380" y="96" font-size="11" class="t-mute">innermost</text><text x="380" y="110" font-size="11" class="t-mute">declaration</text><text x="380" y="124" font-size="11" class="t-mute">wins (shadowing)</text>
  <text x="46" y="184" font-size="11" class="t-amber">the global 10 still exists (lifetime) but is not visible inside main</text>
</svg><h2>2. The four storage classes</h2><svg viewBox="0 0 560 250" class="fig" role="img" aria-label="Memory layout of a running C program: code, initialised data, zero-filled data, heap growing up, stack growing down, and CPU registers beside it; each storage class is placed in its region">
  <text x="10" y="16" font-size="12" class="t-acc">Where each storage class lives (typical layout, low addresses at the bottom)</text>
  <g font-size="12">
  <rect x="20" y="28" width="220" height="44" rx="4" class="s-blue f-blue" stroke-width="1.5"/><text x="130" y="47" text-anchor="middle" class="t-blue">Stack (grows down)</text><text x="130" y="63" text-anchor="middle" font-size="11" class="t-blue">auto locals, parameters</text>
  <rect x="20" y="72" width="220" height="40" rx="4" class="s-gray f-bg" stroke-dasharray="4 3"/><text x="130" y="96" text-anchor="middle" font-size="11" class="t-mute">free space</text>
  <rect x="20" y="112" width="220" height="30" rx="4" class="s-teal f-teal" stroke-width="1.5"/><text x="130" y="132" text-anchor="middle" font-size="11" class="t-teal">Heap (malloc, Module 2)</text>
  <rect x="20" y="142" width="220" height="34" rx="4" class="s-green f-green" stroke-width="1.5"/><text x="130" y="158" text-anchor="middle" font-size="11" class="t-green">BSS: zero-filled</text><text x="130" y="171" text-anchor="middle" font-size="10" class="t-green">uninitialised globals and statics</text>
  <rect x="20" y="176" width="220" height="34" rx="4" class="s-green f-green" stroke-width="1.5"/><text x="130" y="192" text-anchor="middle" font-size="11" class="t-green">Data: initialised</text><text x="130" y="205" text-anchor="middle" font-size="10" class="t-green">globals and statics with = value</text>
  <rect x="20" y="210" width="220" height="30" rx="4" class="s-gray f-gray" stroke-width="1.5"/><text x="130" y="230" text-anchor="middle" font-size="11" class="t-mute">Code (text): the instructions</text>
  <rect x="330" y="40" width="200" height="56" rx="6" class="s-purple f-purple" stroke-width="2"/><text x="430" y="62" text-anchor="middle" class="t-purple">CPU registers</text><text x="430" y="80" text-anchor="middle" font-size="11" class="t-purple">register variables (if granted)</text>
  </g>
  <g font-size="11">
  <text x="330" y="130" class="t-blue">auto: stack, garbage start value</text>
  <text x="330" y="150" class="t-purple">register: CPU register, no &amp;</text>
  <text x="330" y="170" class="t-green">static, extern/global: data or BSS,</text>
  <text x="344" y="184" class="t-green">zero start value, whole-run lifetime</text>
  </g>
  <path d="M246 50 H324" class="s-gray" stroke-dasharray="3 3"/>
</svg>
<div class="tw"><table>
<tr><th>Storage class</th><th class="l">Keyword and where declared</th><th>Stored in</th><th>Default initial value</th><th>Scope</th><th>Lifetime</th></tr>
<tr><td>Automatic</td><td class="l"><code>auto</code> (default for locals)</td><td>Stack (memory)</td><td>Garbage</td><td>Block where declared</td><td>Until the block ends</td></tr>
<tr><td>Register</td><td class="l"><code>register</code>, locals only</td><td>CPU register (a request only)</td><td>Garbage</td><td>Block</td><td>Until the block ends</td></tr>
<tr><td>Static (local)</td><td class="l"><code>static</code> inside a function</td><td>Data segment</td><td><b>Zero</b></td><td>Block</td><td><b>Whole program</b>; keeps its value between calls</td></tr>
<tr><td>Static (global)</td><td class="l"><code>static</code> outside functions</td><td>Data segment</td><td>Zero</td><td>Only this source file</td><td>Whole program</td></tr>
<tr><td>External</td><td class="l">global variable; <code>extern</code> declares it elsewhere</td><td>Data segment</td><td>Zero</td><td>Global: all functions, all files that declare it</td><td>Whole program</td></tr>
</table></div>
<div class="box formula"><p class="t">Rule to memorise (S-D-S-L for each class)</p>
<div class="tw"><table><tr><th>Class</th><th>Storage</th><th>Default</th><th>Scope</th><th>Lifetime</th></tr>
<tr><td>auto</td><td class="b">stack</td><td class="r">garbage</td><td>block</td><td class="y">block</td></tr>
<tr><td>register</td><td class="p">CPU register</td><td class="r">garbage</td><td>block</td><td class="y">block</td></tr>
<tr><td>static</td><td class="g">data segment</td><td class="g">0</td><td>block (local) / file (global)</td><td class="g">whole program</td></tr>
<tr><td>extern</td><td class="g">data segment</td><td class="g">0</td><td>all files that declare it</td><td class="g">whole program</td></tr></table></div></div><svg viewBox="0 0 560 150" class="fig" role="img" aria-label="Lifetime timeline: global and static variables exist for the whole run; an auto local exists only during each of three calls">
  <text x="10" y="16" font-size="12" class="t-acc">Lifetime across a run in which f() is called three times</text>
  <path d="M120 130 H540" class="s-gray" stroke-width="1.5"/><text x="120" y="146" font-size="11" class="t-mute">program starts</text><text x="540" y="146" text-anchor="end" font-size="11" class="t-mute">program ends</text>
  <g font-size="12">
  <text x="10" y="44" class="t-green">global / extern</text><rect x="120" y="32" width="420" height="16" rx="3" class="s-green d-green"/>
  <text x="10" y="74" class="t-green">static local s</text><rect x="120" y="62" width="420" height="16" rx="3" class="s-green d-green"/>
  <text x="10" y="104" class="t-blue">auto local a</text>
  <rect x="170" y="92" width="60" height="16" rx="3" class="s-blue d-blue"/><rect x="300" y="92" width="60" height="16" rx="3" class="s-blue d-blue"/><rect x="430" y="92" width="60" height="16" rx="3" class="s-blue d-blue"/>
  </g>
  <g font-size="10" class="t-mute"><text x="200" y="124" text-anchor="middle">call 1</text><text x="330" y="124" text-anchor="middle">call 2</text><text x="460" y="124" text-anchor="middle">call 3</text></g>
</svg><div class="box tip"><p class="t">Points examiners ask for</p>
<ul>
<li>A <code>static</code> local is initialised <b>once</b>, before the program starts, not on every call.</li>
<li>You cannot take the address of a <code>register</code> variable: <code>&amp;r</code> is a compile error. The compiler may ignore the request.</li>
<li><code>extern int x;</code> is a <b>declaration</b> (no memory). <code>int x = 5;</code> outside functions is the <b>definition</b>. Exactly one definition must exist.</li>
<li>Globals and statics are zero-initialised; automatic and register variables are not.</li>
</ul></div>

<div class="box exam"><p class="t">Asked in every paper set</p>
<ul>
<li>CAT-1 D1 2025-26, Q2 (10): list the storage classes; analyse lifetime, scope, initialisation, memory and performance; show how a wrong choice causes errors.</li>
<li>CAT-1 D2 2025-26, Q2 (10): explain the storage classes and how each affects scope, visibility and lifetime.</li>
<li>FAT D1 April 2026, Q1(b) (5): illustrate how storage classes affect scope, lifetime and visibility, with examples.</li>
</ul>
<p>Three of the supplied papers ask it: learn the table, the static counter program and one extern example by heart.</p></div><div class="reveal"><button type="button" class="btn">Try it first: static inside a loop</button><div hidden>
<p><code>for (i = 0; i &lt; 3; i++) { static int k = 5; k++; printf("%d", k); }</code> What is printed?</p>
<p><b>Answer: 678.</b> The static <code>k</code> is initialised once, to 5, not on every pass. An auto <code>int k = 5;</code> would print 666.</p></div></div><div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Predict the output: automatic versus static local variable.</p>
<pre><code>#include &lt;stdio.h&gt;
void counter(void)
{
    int a = 0;
    static int s = 0;
    a++;
    s++;
    printf("auto=%d static=%d\n", a, s);
}
int main(void)
{
    counter();
    counter();
    counter();
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol>
<li><code>a</code> is created fresh on each call, set to 0 and incremented to 1, then destroyed: always 1.</li>
<li><code>s</code> is created once, initialised to 0 once, and survives between calls: 1, 2, 3.</li>
</ol>
<p class="ans">Output:</p>
<pre><code>auto=1 static=1
auto=1 static=2
auto=1 static=3</code></pre>
</div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Predict the output (scope and shadowing).</p>
<pre><code>#include &lt;stdio.h&gt;
int x = 10;
int main(void)
{
    printf("%d ", x);
    int x = 20;
    printf("%d ", x);
    {
        int x = 30;
        printf("%d ", x);
    }
    printf("%d\n", x);
    return 0;
}</code></pre>
<p class="sol">Solution</p>
<ol>
<li>Before the local declaration, only the global x is in scope: 10.</li>
<li>After <code>int x = 20;</code>, the local hides the global: 20.</li>
<li>Inside the inner block, the innermost x (30) hides both others.</li>
<li>After the block ends, its x is destroyed; main's x (20) is visible again. The global still exists (lifetime) but is not visible (shadowed).</li>
</ol>
<p class="ans">Output:</p>
<pre><code>10 20 30 20</code></pre>
</div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Use <code>extern</code> so that a function can use a global defined later in the file, and use a static local to count calls.</p>
<pre><code>#include &lt;stdio.h&gt;
extern int total;              /* declaration: defined below */
int f(int n)
{
    static int calls;          /* default 0 */
    calls++;
    if (n &lt;= 1)
        return calls;
    return f(n - 1);
}
void add(int v)
{
    total += v;
}
int main(void)
{
    int a, b;
    add(5);
    add(7);
    printf("total = %d\n", total);
    a = f(3);
    b = f(2);
    printf("%d %d\n", a, b);
    return 0;
}
int total = 100;               /* definition */</code></pre>
<p class="sol">Solution</p>
<ol>
<li>The extern declaration lets <code>add</code> use <code>total</code> before its definition. $100 + 5 + 7 = 112$.</li>
<li><code>f(3)</code> calls f(3), f(2), f(1): calls becomes 3, returned all the way up: a = 3.</li>
<li><code>f(2)</code> continues from the remembered value: calls 4, 5: b = 5.</li>
<li>We call f in two separate statements because the order of evaluating function arguments is unspecified in C.</li>
</ol>
<p class="ans">Output:</p>
<pre><code>total = 112
3 5</code></pre>
</div>


<h2>From your class slides: storage class programs</h2>
<div class="tw"><table>
<tr><th>Class</th><th>Storage</th><th>Default value</th><th>Scope</th><th class="l">Lifetime</th></tr>
<tr><td>auto</td><td>RAM (stack)</td><td>Garbage</td><td>Local (block)</td><td class="l">Till the end of the block/function</td></tr>
<tr><td>extern</td><td>RAM (data)</td><td>Zero</td><td>Global</td><td class="l">Whole program</td></tr>
<tr><td>static</td><td>RAM (data)</td><td>Zero</td><td>Local (or file for a global)</td><td class="l">Whole program; keeps its value between calls</td></tr>
<tr><td>register</td><td>CPU register (if free)</td><td>Garbage</td><td>Local</td><td class="l">Till the end of the block</td></tr>
</table></div>
<div class="wex"><p class="lab">Worked example 4 (from your class slides: static defaults and auto vs static)</p>
<p class="q">Print uninitialised static variables, and call a function three times that increments an auto and a static counter.</p>
<pre><code>#include &lt;stdio.h&gt;
static char c;
static int i;
static float f;
static char s[10];
int main(void)
{
    printf("%d %d %f \"%s\"\n", c, i, f, s);  /* all zero-initialised */
    return 0;
}</code></pre><pre><code>#include &lt;stdio.h&gt;
void count(void)
{
    int a = 0;          /* auto: created afresh on every call */
    static int s = 0;   /* static: initialised once, keeps its value */
    a++;
    s++;
    printf("auto a = %d, static s = %d\n", a, s);
}
int main(void)
{
    count();
    count();
    count();
    return 0;
}</code></pre><p class="sol">Solution</p>
<ol><li>Static (and global) variables live in the data segment and are zero-initialised: char 0, int 0, float 0.000000, string "".</li>
<li>The auto <code>a</code> is created and set to 0 on every call, so it always prints 1.</li>
<li>The static <code>s</code> is initialised only once and keeps its value: 1, 2, 3.</li>
</ol>
<p class="ans">Output:</p>
<pre><code>0 0 0.000000 ""</code></pre><pre><code>auto a = 1, static s = 1
auto a = 1, static s = 2
auto a = 1, static s = 3</code></pre></div>
<div class="wex"><p class="lab">Worked example 5 (from your class slides: the four extern programs)</p>
<p class="q">Your slides show four extern programs. State what gcc does with each.</p>
<pre><code>#include &lt;stdio.h&gt;
int a;
int main(void)
{
    extern int a;   /* refers to the global a; no new memory */
    printf("%d\n", a);
    return 0;
}</code></pre><p class="sol">Solution</p>
<ol><li><code>extern int a;</code> inside main with no definition anywhere: it compiles (a declaration is enough), but the <b>linker</b> fails: undefined reference to 'a'.</li>
<li>With a global <code>int a;</code> above main, <code>extern int a;</code> refers to it; a global is zero-initialised, so the output is 0.</li>
<li><code>extern int a = 0;</code> inside a block is a compile error: an extern declaration in a block cannot have an initialiser.</li>
<li><code>extern int a; int a = 10;</code> then another <code>int a = 20;</code> after main: compile error, redefinition of a (a variable may be declared many times but defined only once).</li>
</ol>
<p class="ans">gcc results, in order:</p>
<pre><code>ext1.c:(.text+0xa): undefined reference to 'a'
collect2: error: ld returned 1 exit status</code></pre><pre><code>0</code></pre><pre><code>ext3.c:5:16: error: ‘a’ has both ‘extern’ and initializer</code></pre><pre><code>ext4.c:9:5: error: redefinition of ‘a’</code></pre></div>
<div class="wex"><p class="lab">Worked example 6 (click through: global, static and auto in one function)</p>
<p class="q">Predict the output.</p>
<pre><code>#include &lt;stdio.h&gt;
int g = 1;
int f(int n)
{
    static int s = 0;
    int a = 0;
    s += n;
    a += n;
    g *= 2;
    return s + a + g;
}
int main(void)
{
    printf("%d ", f(1));
    printf("%d ", f(2));
    printf("%d\n", f(3));
    return 0;
}</code></pre>
<div class="steps">
<div class="st">Before main runs: <code>g = 1</code> (global) and <code>s = 0</code> (static, initialised once).</div>
<div class="st">f(1): s = 0 + 1 = 1; a is created fresh, a = 1; g = 2. Return 1 + 1 + 2 = <b>4</b>. a is destroyed; s and g keep their values.</div>
<div class="st">f(2): s = 1 + 2 = 3; a = 2 (fresh again); g = 4. Return 3 + 2 + 4 = <b>9</b>.</div>
<div class="st">f(3): s = 3 + 3 = 6; a = 3; g = 8. Return 6 + 3 + 8 = <b>17</b>.</div>
<div class="st">Separate printf statements fix the order of calls. (Inside one printf the order of evaluating the arguments would be unspecified.)</div>
</div>
<p class="ans">Output:</p>
<pre><code>4 9 17</code></pre></div><div class="wex"><p class="lab">Worked example 7 (extern and static globals across two files)</p>
<p class="q">Compile <code>gcc file1.c file2.c</code>. What is printed? What happens if file2 also writes <code>extern int secret;</code> and uses it?</p>
<pre><code>/* file1.c */
#include &lt;stdio.h&gt;
int count = 5;          /* definition, external linkage */
static int secret = 9;  /* static global: this file only */
void show(void);
int main(void)
{
    count++;
    show();
    printf("main sees secret = %d\n", secret);
    return 0;
}

/* file2.c */
#include &lt;stdio.h&gt;
extern int count;       /* declaration only, no memory */
void show(void)
{
    printf("show sees count = %d\n", count);
}</code></pre>
<p class="sol">Solution</p>
<ol><li><code>count</code> is defined once in file1 and declared with <code>extern</code> in file2, so both files use the same variable: show prints 6.</li>
<li><code>secret</code> is static, so only file1 can use it.</li>
<li>Adding <code>extern int secret;</code> in file2 and using it compiles, but the <b>linker</b> fails: "undefined reference to secret", because a static global is not exported.</li></ol>
<p class="ans">Output (compiled and run):</p>
<pre><code>show sees count = 6
main sees secret = 9</code></pre></div><div class="box warn"><p class="t">Slide corrections (storage classes)</p>
<ul>
<li>The register slide says "the initial default value of register local variables is 0". That is wrong: a register (like auto) variable is <b>not</b> initialised and holds garbage. The slide's own table lists "Garbage Value", which is correct.</li>
<li>Taking the address of a register variable is a compile error in C: gcc reports "address of register variable 'a' requested".</li>
<li>The static slide prints <code>"%d %d %f %s"</code> with only three arguments; the missing argument for <code>%s</code> is undefined behaviour.</li>
</ul></div>
<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Saying a static local has global scope. Its <b>lifetime</b> is the whole program, but its <b>scope</b> is still only its block.</li>
<li>Expecting <code>static int s = 0;</code> to reset to 0 on every call.</li>
<li>Using <code>&amp;</code> on a register variable, or declaring a global as <code>register</code> (not allowed).</li>
<li>Writing <code>extern int x = 5;</code> inside a function (an extern with an initialiser is a definition and is not allowed at block scope).</li>
<li>Assuming an uninitialised local is 0. Only globals and statics are zeroed.</li>
</ul></div>
<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Four storage classes?</div><div class="bk">auto, register, static, extern.</div></div>
<div class="flip"><div class="fr">Default value of auto vs static?</div><div class="bk">auto: garbage. static (and global): zero.</div></div>
<div class="flip"><div class="fr">How often is a static local initialised?</div><div class="bk">Once, before the program starts; it keeps its value between calls.</div></div>
<div class="flip"><div class="fr">Why can't you write <code>&amp;r</code> for a register variable?</div><div class="bk">A CPU register has no memory address; it is a compile error.</div></div>
<div class="flip"><div class="fr"><code>extern int x;</code> allocates memory?</div><div class="bk">No: it is a declaration. The definition <code>int x;</code> or <code>int x = 5;</code> elsewhere allocates it.</div></div>
<div class="flip"><div class="fr">static on a global variable means?</div><div class="bk">Internal linkage: visible only in its own source file.</div></div>
<div class="flip"><div class="fr">Scope vs lifetime?</div><div class="bk">Scope: where in the text the name can be used. Lifetime: how long the storage exists at run time.</div></div>
<div class="flip"><div class="fr">Shadowing?</div><div class="bk">An inner variable with the same name hides the outer one inside its block.</div></div>
</div>`,
  quiz: [
    {"q":"What is the default initial value of a <code>static int</code> variable?","o":["Garbage","0","1","-1"],"a":1,"w":"Static and global variables are zero-initialised."},
    {"q":"Which operation is NOT allowed on a <code>register</code> variable?","o":["Assigning a value","Using it in a loop","Taking its address with &amp;","Printing it"],"a":2,"w":"A register variable may not have a memory address, so &amp; is a compile error."},
    {"q":"Predict the output.<pre><code>#include &lt;stdio.h&gt;\nvoid f(void)\n{\n    static int x = 5;\n    x += 5;\n    printf(\"%d \", x);\n}\nint main(void)\n{\n    f(); f(); f();\n    return 0;\n}</code></pre>","o":["10 10 10","5 10 15","10 15 20","5 5 5"],"a":2,"w":"x is initialised once to 5 and keeps its value: 10, 15, 20."},
    {"q":"The lifetime of an automatic (local) variable is:","o":["The entire program","Until the block in which it is declared ends","Until the file ends","Until the next function call"],"a":1,"w":"auto variables are created on block entry and destroyed on block exit."},
    {"q":"What does <code>extern int count;</code> do?","o":["Defines count and allocates memory","Declares count, defined elsewhere, without allocating memory","Makes count a constant","Makes count local to the file"],"a":1,"w":"extern only announces the name and type; the definition elsewhere allocates storage."},
    {"q":"A global variable declared <code>static</code> is visible in:","o":["All files of the program","Only the file in which it is declared","Only main()","Only the function below it"],"a":1,"w":"static at file level gives internal linkage: the name is private to that source file."},
    {"q":"What is the default initial value of a local <code>register int a;</code>?","o":["0","Garbage (indeterminate)","1","It cannot be declared without a value"],"a":1,"w":"register behaves like auto: no automatic initialisation. Only static and extern/global variables default to zero."},
    {"q":"<code>int main(void) { extern int a; printf(\"%d\", a); }</code> with no definition of a anywhere gives:","o":["Output 0","A compile error","A linker error: undefined reference to a","Garbage output"],"a":2,"w":"The declaration satisfies the compiler; the linker cannot find any storage for a."},
    {"q":"Which storage class retains a local variable's value between function calls?","o":["auto","register","static","extern"],"a":2,"w":"A static local is initialised once and lives for the whole program."},
    {"q":"Where is a <code>static</code> local variable stored?","o":["On the stack","In a CPU register","In the data segment (data/BSS)","On the heap"],"a":2,"w":"Statics live in the data area for the whole run, which is why they keep their value. The stack holds auto variables, registers hold register variables if granted, and the heap holds malloc memory."},
    {"q":"Predict the output.<pre><code>#include &lt;stdio.h&gt;\nint x = 10;\nint main(void)\n{\n    int x = 20;\n    {\n        int x = 30;\n    }\n    printf(\"%d\", x);\n    return 0;\n}</code></pre>","o":["10","20","30","Compilation error"],"a":1,"w":"The block with x = 30 has ended, so the visible x is main's local 20, which hides the global 10. Re-declaring a name in an inner block is legal (shadowing)."},
    {"q":"Predict the output.<pre><code>#include &lt;stdio.h&gt;\nvoid f(void)\n{\n    static int c;\n    printf(\"%d\", c++);\n}\nint main(void)\n{\n    f(); f(); f();\n    return 0;\n}</code></pre>","o":["000","012","123","Garbage"],"a":1,"w":"c is static, so it starts at 0 (not garbage) and keeps its value. Post-increment prints 0, 1, 2. An auto c would be garbage; 123 would need pre-increment."},
    {"q":"Which keyword makes a global variable visible only inside its own source file?","o":["<code>extern</code>","<code>static</code>","<code>auto</code>","<code>register</code>"],"a":1,"w":"static at file level gives internal linkage. extern does the opposite (refers to a variable defined elsewhere); auto and register are allowed only for locals."},
    {"q":"A loop counter is used millions of times inside one function. Which storage class may you REQUEST for speed?","o":["<code>register</code>","<code>static</code>","<code>extern</code>","<code>auto</code> is the only choice"],"a":0,"w":"register asks the compiler to keep the variable in a CPU register for faster access (the compiler may ignore it). static and extern change lifetime and linkage, not speed."}
  ],
  exam: [
    {"q":"Explain the four storage classes in C with respect to storage, default value, scope and lifetime. Write programs to illustrate auto and static.","m":10,"ans":"<div class=\"tw\"><table>\n<tr><th>Class</th><th>Storage</th><th>Default</th><th>Scope</th><th>Lifetime</th></tr>\n<tr><td>auto</td><td>Memory (stack)</td><td>Garbage</td><td>Local to block</td><td>Till control stays in the block</td></tr>\n<tr><td>register</td><td>CPU register</td><td>Garbage</td><td>Local to block</td><td>Till control stays in the block</td></tr>\n<tr><td>static</td><td>Memory (data segment)</td><td>Zero</td><td>Local to block (or file, if global)</td><td>Value persists between calls; whole program</td></tr>\n<tr><td>extern</td><td>Memory (data segment)</td><td>Zero</td><td>Global</td><td>Whole program</td></tr>\n</table></div>\n<p><b>auto</b>: default for local variables; created each time the block is entered. <b>register</b>: requests a CPU register for fast access (loop counters); its address cannot be taken. <b>static</b>: initialised once; keeps its value between function calls. <b>extern</b>: refers to a global variable defined elsewhere (same file, later, or another file).</p>\n<pre><code>#include &lt;stdio.h&gt;\nvoid demo(void)\n{\n    auto int a = 1;\n    static int s = 1;\n    register int r;\n    for (r = 0; r &lt; 2; r++)\n        ;\n    printf(\"a=%d s=%d r=%d\\n\", a, s, r);\n    a++;\n    s++;\n}\nint main(void)\n{\n    demo();\n    demo();\n    demo();\n    return 0;\n}</code></pre>\n<p>Output:</p>\n<pre><code>a=1 s=1 r=2\na=1 s=2 r=2\na=1 s=3 r=2</code></pre>\n<p>a is re-created as 1 on every call, while s remembers its previous value.</p>"},
    {"q":"Predict the output and explain.<pre><code>#include &lt;stdio.h&gt;\nint g;\nint next(void)\n{\n    static int k = 10;\n    k = k + g;\n    return k;\n}\nint main(void)\n{\n    int i;\n    for (i = 1; i &lt;= 3; i++)\n    {\n        g = g + i;\n        printf(\"%d \", next());\n    }\n    printf(\"\\n%d\\n\", g);\n    return 0;\n}</code></pre>","m":6,"ans":"<p>g is global, so it starts at 0. k is static, initialised to 10 once.</p>\n<div class=\"tw\"><table>\n<tr><th>i</th><th>g after g + i</th><th>k after k + g</th><th>printed</th></tr>\n<tr><td>1</td><td>1</td><td>11</td><td>11</td></tr>\n<tr><td>2</td><td>3</td><td>14</td><td>14</td></tr>\n<tr><td>3</td><td>6</td><td>20</td><td>20</td></tr>\n</table></div>\n<pre><code>#include &lt;stdio.h&gt;\nint g;\nint next(void)\n{\n    static int k = 10;\n    k = k + g;\n    return k;\n}\nint main(void)\n{\n    int i;\n    for (i = 1; i &lt;= 3; i++)\n    {\n        g = g + i;\n        printf(\"%d \", next());\n    }\n    printf(\"\\n%d\\n\", g);\n    return 0;\n}</code></pre>\n<p>Output:</p>\n<pre><code>11 14 20\n6</code></pre>"},
    {"q":"Differentiate scope, visibility and lifetime of a variable with a suitable example. What is variable shadowing?","m":5,"ans":"<ul>\n<li><b>Scope</b> is a compile-time idea: the part of the source code in which a name is recognised. Block scope (inside <code>{ }</code>), file scope (declared outside all functions), function prototype scope (parameter names in a prototype), function scope (goto labels).</li>\n<li><b>Visibility</b>: a variable in scope may still be hidden. When an inner block declares a variable with the same name, the outer one is <b>shadowed</b> (invisible) inside that block.</li>\n<li><b>Lifetime</b> is a run-time idea: the period during which memory is allocated. Locals: block entry to block exit. Globals and statics: entire run.</li>\n</ul>\n<pre><code>#include &lt;stdio.h&gt;\nint n = 1;                 /* file scope, lives for whole run */\nint main(void)\n{\n    int n = 2;             /* shadows the global n */\n    {\n        int n = 3;         /* shadows main's n */\n        printf(\"%d \", n);\n    }                      /* inner n's lifetime ends here */\n    printf(\"%d\\n\", n);\n    return 0;\n}</code></pre>\n<p>Output:</p>\n<pre><code>3 2</code></pre>\n<p>The global n exists throughout (lifetime) and is in file scope, but it is not visible inside main because of shadowing.</p>"},
    {"q":"CAT-style (asked in CAT-1 D1 2025-26, Q2; a similar question is CAT-1 D2 Q2): List the storage classes in C. Critically analyse how the choice of storage class affects lifetime, scope, initialisation, memory allocation and performance. With code-level illustrations, explain how an incorrect choice of storage class may cause logical errors, unnecessary memory consumption or degraded execution efficiency.","m":10,"ans":"<p><b>The four classes</b> (auto, register, static, extern) with storage, default value, scope and lifetime as in the table in this lesson.</p>\n<ol>\n<li><b>Lifetime:</b> auto/register die at the end of the block; static and extern live for the whole run.</li>\n<li><b>Scope:</b> auto, register and static locals are visible only in their block; a global is visible in the whole file, and in other files through <code>extern</code>; a <code>static</code> global is limited to its own file.</li>\n<li><b>Initialisation:</b> auto and register hold garbage unless initialised; static and extern are zero. A static local's initialiser runs only once.</li>\n<li><b>Memory:</b> auto on the stack (allocated and freed per call), static/extern in the data segment for the whole run, register in a CPU register if one is free (the compiler may ignore the request).</li>\n<li><b>Performance:</b> register is a hint for heavily used loop counters; modern compilers optimise anyway.</li>\n</ol>\n<p><b>Wrong choices and their effects:</b></p>\n<ul>\n<li><i>Logical error:</i> a counter declared auto when it should persist always restarts, e.g. a function meant to count calls always prints 1 (see the auto vs static example). Conversely, a static local used as a running total that must restart for each new input keeps the old total and gives wrong answers.</li>\n<li><i>Logical error:</i> using an uninitialised auto variable (<code>int sum; sum += x;</code>) gives garbage, whereas a static would have started at 0.</li>\n<li><i>Unnecessary memory:</i> declaring a large array static or global (<code>static int buf[100000];</code>) keeps 400 KB alive for the whole program even if used once; a local or dynamically allocated array frees it.</li>\n<li><i>Maintainability/side effects:</i> making variables extern/global lets any function change them, causing hard-to-trace bugs; a static global keeps them private to the file.</li>\n<li><i>Efficiency:</i> declaring a rarely used variable register wastes a scarce register; trying <code>&amp;</code> on a register variable is a compile error.</li>\n</ul><pre><code>#include &lt;stdio.h&gt;\nvoid count(void)\n{\n    int a = 0;          /* auto: created afresh on every call */\n    static int s = 0;   /* static: initialised once, keeps its value */\n    a++;\n    s++;\n    printf(\"auto a = %d, static s = %d\\n\", a, s);\n}\nint main(void)\n{\n    count();\n    count();\n    count();\n    return 0;\n}</code></pre><pre><code>auto a = 1, static s = 1\nauto a = 1, static s = 2\nauto a = 1, static s = 3</code></pre>"},
    {"q":"FAT D1 April 2026, Q1(b): Illustrate how storage classes affect the scope, lifetime and visibility of variables in C. Provide examples to demonstrate each case.","m":5,"ans":"<ul><li><b>auto</b> (scope: block; lifetime: block; visible only in its block): <code>void f(void) { int a = 0; a++; }</code> starts again at 0 on every call.</li>\n<li><b>register</b> (same scope and lifetime as auto; no address): <code>register int i; for (i = 0; i &lt; n; i++) ...</code></li>\n<li><b>static local</b> (scope: block; lifetime: whole program): <code>void f(void) { static int s = 0; s++; printf(\"%d\", s); }</code> prints 1, 2, 3 over three calls.</li>\n<li><b>static global</b> (scope: this file only): <code>static int secret = 9;</code> cannot be reached from another file.</li>\n<li><b>extern / global</b> (scope: whole program; lifetime: whole program): <code>int count = 5;</code> in one file and <code>extern int count;</code> in another share one variable.</li>\n<li><b>Visibility</b>: a local <code>int x = 20;</code> inside main hides a global <code>int x = 10;</code> (shadowing), although the global still exists.</li></ul>\n<p><b>Marking:</b> 1 mark per class with example, 1 for visibility/shadowing.</p>"},
    {"q":"Predict the output and explain.<pre><code>#include &lt;stdio.h&gt;\nint t = 5;\nvoid step(void)\n{\n    static int s = 1;\n    int a = 1;\n    s = s * 2;\n    a = a * 2;\n    t = t - 1;\n    printf(\"%d %d %d\\n\", s, a, t);\n}\nint main(void)\n{\n    int t = 100;\n    step();\n    step();\n    printf(\"%d\\n\", t);\n    return 0;\n}</code></pre>","m":5,"ans":"<pre><code>2 2 4\n4 2 3\n100</code></pre>\n<ul><li>s is static: 1 becomes 2, then 4 (kept between calls).</li>\n<li>a is auto: re-created as 1 on each call, so it prints 2 both times.</li>\n<li>Inside step, t is the global (main's local t is not visible there): 5, 4, 3.</li>\n<li>main prints its own local t = 100, which hides the global.</li></ul>"},
    {"q":"Explain, with a two-file program, the difference between a global variable used through <code>extern</code> and a <code>static</code> global variable. State which tool reports the error when a static global is used from another file.","m":5,"ans":"<p>See worked example 7 for the full program. file1.c defines <code>int count = 5;</code> and <code>static int secret = 9;</code>; file2.c declares <code>extern int count;</code> and prints it.</p>\n<ul><li><code>extern int count;</code> is only a declaration: it allocates no memory and refers to the one definition in file1, so both files share it (show prints 6 after main increments it).</li>\n<li><code>static int secret</code> has internal linkage: invisible outside file1.</li>\n<li>If file2 declares <code>extern int secret;</code> and uses it, each file compiles, but the <b>linker</b> reports \"undefined reference to secret\" (checked with gcc).</li></ul>"}
  ]
});
