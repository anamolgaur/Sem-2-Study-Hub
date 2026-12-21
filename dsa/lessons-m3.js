/* BAITE102 DSA Module 3: m3-1, m3-2, m3-3, m3-4, m3-5, m3-6, m3-7 */
COURSE.lessons.push({
  id: "m3-1",
  mod: 3,
  title: "Algorithms and their analysis: time and space complexity, step counts",
  min: 50,
  hy: true,
  html: String.raw`
<p class="lead">Before comparing searching and sorting methods we need a fair yardstick. Algorithm analysis measures how the work (time) and memory (space) of an algorithm grow as the input size $n$ grows, independent of the computer, the compiler or the programmer.</p>

<h2>1. What is an algorithm?</h2>
<p>An <b>algorithm</b> is a finite sequence of well-defined instructions that takes some input and produces the required output. Every algorithm must satisfy five properties (Knuth, also in Horowitz and Sahni):</p>
<div class="box"><p class="t">Key idea: properties of an algorithm</p>
<ul>
<li><b>Input:</b> zero or more quantities supplied from outside.</li>
<li><b>Output:</b> at least one quantity is produced.</li>
<li><b>Definiteness:</b> each instruction is clear and unambiguous ("add 6 or 7 to x" is not allowed).</li>
<li><b>Finiteness:</b> it stops after a finite number of steps for every input.</li>
<li><b>Effectiveness:</b> every step is basic enough to be carried out exactly, in finite time, with pencil and paper.</li>
</ul>
<p>A <b>program</b> is an algorithm written in a programming language; a program need not terminate (an operating system loops forever), an algorithm must.</p></div>

<h2>1b. The problem-solving aspect</h2>
<p>Your slides open Module 3 with "the problem-solving aspect": before any analysis there is a <b>process</b> that turns a problem into a correct, efficient program. Exam answers (8 to 10 marks) expect the steps below in order, with a diagram.</p>
<svg class="fig" viewBox="0 0 640 230" role="img" aria-label="Flowchart of algorithmic problem solving: understand, decide, design, prove correctness, analyse, code, with a redesign loop">
<rect x="10" y="20" width="190" height="56" rx="8" class="s-blue f-blue" stroke-width="2"/>
<text x="105" y="43" text-anchor="middle" font-size="13" class="t-blue">1. Understand the problem</text>
<text x="105" y="62" text-anchor="middle" font-size="11" class="t-mute">inputs, outputs, special cases</text>
<rect x="225" y="20" width="190" height="56" rx="8" class="s-purple f-purple" stroke-width="2"/>
<text x="320" y="43" text-anchor="middle" font-size="13" class="t-purple">2. Decide the means</text>
<text x="320" y="62" text-anchor="middle" font-size="11" class="t-mute">exact/approx, data structure, technique</text>
<rect x="440" y="20" width="190" height="56" rx="8" class="s-teal f-teal" stroke-width="2"/>
<text x="535" y="43" text-anchor="middle" font-size="13" class="t-teal">3. Design the algorithm</text>
<text x="535" y="62" text-anchor="middle" font-size="11" class="t-mute">pseudocode or flowchart</text>
<rect x="440" y="150" width="190" height="56" rx="8" class="s-green f-green" stroke-width="2"/>
<text x="535" y="173" text-anchor="middle" font-size="13" class="t-green">4. Prove correctness</text>
<text x="535" y="192" text-anchor="middle" font-size="11" class="t-mute">loop invariant, induction</text>
<rect x="225" y="150" width="190" height="56" rx="8" class="s-amber f-amber" stroke-width="2"/>
<text x="320" y="173" text-anchor="middle" font-size="13" class="t-amber">5. Analyse the algorithm</text>
<text x="320" y="192" text-anchor="middle" font-size="11" class="t-mute">time and space as functions of n</text>
<rect x="10" y="150" width="190" height="56" rx="8" class="s-pink f-pink" stroke-width="2"/>
<text x="105" y="173" text-anchor="middle" font-size="13" class="t-pink">6. Code and test</text>
<text x="105" y="192" text-anchor="middle" font-size="11" class="t-mute">C program, test cases</text>
<line x1="200" y1="48" x2="217" y2="48" stroke="currentColor" stroke-width="2"/><polygon points="225,48 217,44 217,52" class="d-gray"/>
<line x1="415" y1="48" x2="432" y2="48" stroke="currentColor" stroke-width="2"/><polygon points="440,48 432,44 432,52" class="d-gray"/>
<line x1="590" y1="76" x2="590" y2="142" stroke="currentColor" stroke-width="2"/><polygon points="590,150 586,142 594,142" class="d-gray"/>
<line x1="440" y1="178" x2="423" y2="178" stroke="currentColor" stroke-width="2"/><polygon points="415,178 423,174 423,182" class="d-gray"/>
<line x1="225" y1="178" x2="208" y2="178" stroke="currentColor" stroke-width="2"/><polygon points="200,178 208,174 208,182" class="d-gray"/>
<path d="M300,150 L300,112 L500,112 L500,84" fill="none" class="s-red" stroke-width="2" stroke-dasharray="5 4"/><polygon points="500,76 496,84 504,84" class="d-red"/>
<text x="400" y="106" text-anchor="middle" font-size="11" class="t-red">wrong or too slow: redesign</text>
</svg>
<div class="cards">
<div class="card2 blue"><b>Clear and unambiguous</b>Each step has one meaning (slide 5). Textbooks call this <i>definiteness</i>.</div>
<div class="card2 green"><b>Well-defined inputs and outputs</b>What goes in and what must come out are stated precisely.</div>
<div class="card2 amber"><b>Finiteness</b>It must stop after a finite number of steps; no infinite loop.</div>
<div class="card2 purple"><b>Feasible</b>Practical with the available resources (no "future technology").</div>
<div class="card2 teal"><b>Language independent</b>Plain instructions that can be coded in C, Python or Java with the same output.</div>
</div>
<div class="box tip"><p class="t">Problem-solving strategies worth naming in an answer</p>
<ul>
<li><b>Define the problem first:</b> write the input, the output and the constraints before thinking of a method.</li>
<li><b>Use specific examples:</b> work a small instance by hand (sort 5 numbers on paper) to see the pattern.</li>
<li><b>Look for similar problems:</b> "find the largest" is the same skeleton as "find the smallest" or "count the negatives".</li>
<li><b>Work backwards:</b> start from the required output and ask what the last step must have been.</li>
<li><b>Divide the problem:</b> split it into smaller sub-problems (the idea behind merge sort and quick sort).</li>
</ul></div>
<div class="wex"><p class="lab">Worked example A (from your class slides)</p>
<p class="q">Design an algorithm to add two numbers and display the result. Then give a shorter second version.</p>
<p class="sol">Solution</p>
<ol><li>Version 1: Step 1 START. Step 2 declare three integers a, b and c. Step 3 define values of a and b. Step 4 add a and b. Step 5 store the result of step 4 in c. Step 6 print c. Step 7 STOP.</li>
<li>Version 2: Step 1 START ADD. Step 2 get values of a and b. Step 3 $c \leftarrow a + b$. Step 4 display c. Step 5 STOP.</li>
<li>Both satisfy all five characteristics; both do one addition, so both take constant time $O(1)$ and constant space (three variables).</li></ol>
<p class="ans">Answer: many correct algorithms exist for one problem; analysis is how we choose between them.</p></div>
<div class="reveal"><button type="button" class="btn">Try it first: largest of three numbers</button><div hidden>
<p>Step 1 START. Step 2 read a, b, c. Step 3 big $\leftarrow$ a. Step 4 if b &gt; big then big $\leftarrow$ b. Step 5 if c &gt; big then big $\leftarrow$ c. Step 6 print big. Step 7 STOP. Exactly 2 comparisons whatever the input, so $O(1)$ time and $O(1)$ space. Check the special case a = b = c: it prints a, which is correct.</p></div></div>

<h2>2. Why analyse, and how?</h2>
<p>Two algorithms may solve the same problem with very different efficiency. Sorting a million roll numbers with bubble sort takes about $5 \times 10^{11}$ comparisons; merge sort needs about $2 \times 10^{7}$. We want to predict such differences <i>before</i> writing code.</p>
<div class="tw"><table>
<tr><th class="l b">A priori analysis (what we do)</th><th class="l y">A posteriori testing (profiling)</th></tr>
<tr><td class="l">done on the algorithm, before running it</td><td class="l">done on a program, after running it</td></tr>
<tr><td class="l">counts steps as a function of $n$</td><td class="l">measures seconds and bytes on a real machine</td></tr>
<tr><td class="l">independent of hardware, language, compiler</td><td class="l">depends on all of them</td></tr>
<tr><td class="l">gives order of growth, e.g. $O(n^2)$</td><td class="l">gives exact numbers for the inputs tried</td></tr>
</table></div>
<p>The two resources we analyse are:</p>
<ul>
<li><b>Time complexity</b> $T(n)$: the amount of computer time the algorithm needs to run to completion, measured as the number of elementary steps as a function of the input size $n$.</li>
<li><b>Space complexity</b> $S(n)$: the amount of memory it needs to run to completion.</li>
</ul>
<p>The <b>input size</b> $n$ is whatever measures the instance: number of elements in an array, number of rows and columns of a matrix, number of digits of a number, number of nodes and edges of a graph.</p>

<h2>3. Time complexity by step count (frequency count)</h2>
<p>We assume a simple machine (the RAM model) on which each <b>elementary operation</b> (assignment, arithmetic, comparison, array access, return) costs one unit of time. For each statement we write</p>
<ul>
<li><b>s/e</b> = steps per execution (usually 1 for a simple statement, 0 for declarations and braces), and</li>
<li><b>frequency</b> = how many times the statement runs.</li>
</ul>
<p>The total step count is $\sum (\text{s/e} \times \text{frequency})$. A loop header <code>for (i = 0; i &lt; n; i++)</code> is executed $n + 1$ times: $n$ successful tests plus one final failing test.</p>
<div class="box"><p class="t">Key idea: frequency of loop headers</p>
<ul>
<li><code>for (i = 0; i &lt; n; i++)</code>: header runs $n + 1$ times, body runs $n$ times.</li>
<li>Nested <code>for i</code> ($m$ times), <code>for j</code> ($n$ times): inner header runs $m(n + 1)$ times, inner body runs $mn$ times.</li>
<li>Total step count $\rightarrow$ keep only the fastest-growing term and drop its constant to get the order: $2n + 3 \rightarrow O(n)$.</li>
</ul></div>

<div class="box def"><p class="t">Definition: frequency count</p><p>The <b>frequency count</b> of a statement is the number of times it is executed. The <b>step count</b> of an algorithm is $\sum (\text{s/e}) \times (\text{frequency})$ over all statements. It is the a priori estimate of time.</p></div>
<h3>Example A: sum of an array</h3>
<pre><code>int sum(int a[], int n)          /* s/e   frequency   total */
{
    int s = 0, i;                /*  1       1          1   */
    for (i = 0; i &lt; n; i++)      /*  1      n+1        n+1  */
        s = s + a[i];            /*  1       n          n   */
    return s;                    /*  1       1          1   */
}                                /*         T(n) =   2n + 3 */</code></pre>

<h3>Example B: adding two m x n matrices</h3>
<pre><code>for (i = 0; i &lt; m; i++)                  /* m+1        */
    for (j = 0; j &lt; n; j++)              /* m(n+1)     */
        c[i][j] = a[i][j] + b[i][j];     /* mn         */
                                         /* total 2mn + 2m + 1 */</code></pre>

<h3>Example C: multiplying two n x n matrices</h3>
<pre><code>for (i = 0; i &lt; n; i++)                          /* n+1        */
    for (j = 0; j &lt; n; j++) {                    /* n(n+1)     */
        c[i][j] = 0;                             /* n^2        */
        for (k = 0; k &lt; n; k++)                  /* n^2 (n+1)  */
            c[i][j] += a[i][k] * b[k][j];        /* n^3        */
    }</code></pre>
<p>Total $= (n+1) + n(n+1) + n^2 + n^2(n+1) + n^3 = 2n^3 + 3n^2 + 2n + 1$, so matrix multiplication is $O(n^3)$.</p>

<h3>The basic-operation shortcut</h3>
<p>Counting every step is tedious. In practice we pick the <b>basic operation</b>: the operation in the innermost loop that is executed most often (a key comparison in searching and sorting, a multiplication in matrix multiplication) and count only that. It gives the same order of growth.</p>

<h2>3b. The analysis framework (from your slides)</h2>
<p>The "analysis framework" in your syllabus is the general recipe used for every algorithm in this module. It has four parts.</p>
<div class="tw"><table>
<tr><th class="l">Part</th><th class="l">What you decide</th><th class="l">Examples</th></tr>
<tr><td class="l b"><b>1. Input size</b> $n$</td><td class="l">a parameter that measures the instance</td><td class="l">array length; matrix order; number of bits $b = \lfloor \log_2 n \rfloor + 1$ for a number $n$</td></tr>
<tr><td class="l p"><b>2. Unit of time</b></td><td class="l">the <b>basic operation</b> and its count $C(n)$</td><td class="l">key comparison (search, sort); multiplication (matrix product); addition (sum)</td></tr>
<tr><td class="l g"><b>3. Order of growth</b></td><td class="l">how $C(n)$ behaves for large $n$</td><td class="l">$\log n$, $n$, $n \log n$, $n^2$, $2^n$</td></tr>
<tr><td class="l y"><b>4. Case</b></td><td class="l">worst, best or average input of size $n$</td><td class="l">linear search: best 1, worst $n$, average $(n+1)/2$ comparisons</td></tr>
</table></div>
<div class="box formula"><p class="t">Formula: running time from the basic operation</p>
$$T(n) \approx c_{op} \cdot C(n)$$
<p>$c_{op}$ = time of one basic operation on a given machine, $C(n)$ = number of times it runs. Ratios cancel $c_{op}$: $\dfrac{T(2n)}{T(n)} \approx \dfrac{C(2n)}{C(n)}$. For $C(n) = \frac{1}{2}n(n-1) \approx \frac{1}{2}n^2$, doubling $n$ makes the program about 4 times slower; for $C(n) = n^3$, 8 times.</p></div>
<p>Step through the slide algorithm MaxElement on A = 3, 9, 2, 9, 7 and count its basic operation (the comparison A[i] &gt; maxval):</p>
<div class="steps">
<div class="st"><b>Start.</b> maxval $\leftarrow$ A[0] = 3. Comparisons so far: 0. The loop will run for i = 1 to n - 1 = 4.</div>
<div class="st"><b>i = 1:</b> is 9 &gt; 3? Yes, maxval = 9. Comparisons: 1.</div>
<div class="st"><b>i = 2:</b> is 2 &gt; 9? No. Comparisons: 2.</div>
<div class="st"><b>i = 3:</b> is 9 &gt; 9? No (equal is not greater). Comparisons: 3.</div>
<div class="st"><b>i = 4:</b> is 7 &gt; 9? No. Comparisons: 4. Loop ends, return 9.</div>
<div class="st"><b>Count.</b> $C(n) = \sum_{i=1}^{n-1} 1 = n - 1 = 4$. No early exit is possible, so best = worst = average = $n - 1 \in \Theta(n)$. The assignment inside the if is <i>not</i> the basic operation: it runs between 0 and $n - 1$ times.</div>
</div>
<div class="reveal"><button type="button" class="btn">Try it first: doubling for a cubic algorithm</button><div hidden><p>An $n \times n$ matrix product takes 0.5 s for $n = 400$. With $C(n) = n^3$, $T(800)/T(400) = 8$, so about 4 s. For $n = 1200$ the ratio is $3^3 = 27$: about 13.5 s.</p></div></div>

<h2>4. Space complexity</h2>
<div class="box"><p class="t">Key idea: $S(P) = c + S_P(\text{instance characteristics})$</p>
<ul>
<li><b>Fixed part $c$:</b> space that does not depend on the input size: the code itself, simple variables, constants.</li>
<li><b>Variable part $S_P$:</b> space that depends on the instance: arrays whose size depends on $n$, dynamically allocated memory, and the <b>recursion stack</b> (one activation record per pending call).</li>
<li><b>Auxiliary space</b> = extra space used beyond the input. An algorithm with $O(1)$ auxiliary space is called <b>in-place</b>.</li>
</ul></div>
<div class="box formula"><p class="t">Slide notation: $S(P) = C + S(I)$</p><p>Your slides write the fixed part as $C$ and the variable part as $S(I)$, depending on the instance characteristic $I$. Slide example: Algorithm SUM(A, B): $C \leftarrow A + B + 10$. Three variables A, B, C and one constant give $S(P) = 1 + 3 = 4$ units, all fixed, so the space complexity is $O(1)$.</p></div>
<svg class="fig" viewBox="0 0 600 170" role="img" aria-label="Memory of a running program: code and constants and simple variables are fixed; arrays and the recursion stack grow with n">
<rect x="20" y="20" width="160" height="40" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="100" y="45" text-anchor="middle" font-size="12" class="t-blue">program code</text>
<rect x="20" y="66" width="160" height="40" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="100" y="91" text-anchor="middle" font-size="12" class="t-blue">constants, simple vars</text>
<text x="100" y="130" text-anchor="middle" font-size="13" class="t-blue">fixed part C</text>
<text x="100" y="148" text-anchor="middle" font-size="11" class="t-mute">same for every n</text>
<rect x="240" y="20" width="160" height="86" rx="6" class="s-amber f-amber" stroke-width="2"/><text x="320" y="55" text-anchor="middle" font-size="12" class="t-amber">array a[0..n-1]</text><text x="320" y="75" text-anchor="middle" font-size="12" class="t-amber">malloc'd memory</text>
<rect x="430" y="80" width="150" height="26" rx="4" class="s-red f-red" stroke-width="2"/><text x="505" y="98" text-anchor="middle" font-size="11" class="t-red">rsum(a, 0)</text>
<rect x="430" y="50" width="150" height="26" rx="4" class="s-red f-red" stroke-width="2"/><text x="505" y="68" text-anchor="middle" font-size="11" class="t-red">...</text>
<rect x="430" y="20" width="150" height="26" rx="4" class="s-red f-red" stroke-width="2"/><text x="505" y="38" text-anchor="middle" font-size="11" class="t-red">rsum(a, n)</text>
<text x="410" y="130" text-anchor="middle" font-size="13" class="t-amber">variable part S(I)</text>
<text x="410" y="148" text-anchor="middle" font-size="11" class="t-mute">grows with n: arrays + recursion stack</text>
</svg>
<div class="tw"><table>
<tr><th class="l">Algorithm</th><th class="l">What is stored</th><th>Space (words)</th><th>Auxiliary</th></tr>
<tr><td class="l">iterative sum(a, n)</td><td class="l">array a (n words), n, s, i</td><td>$n + 3$</td><td>$O(1)$</td></tr>
<tr><td class="l">recursive rsum(a, n)</td><td class="l">array; each of the $n + 1$ pending calls keeps n, return address and the array pointer (3 words)</td><td>$n + 3(n+1)$</td><td>$O(n)$</td></tr>
<tr><td class="l">matrix multiplication</td><td class="l">three $n \times n$ matrices, i, j, k, n</td><td>$3n^2 + 4$</td><td>$O(1)$ beyond the matrices</td></tr>
<tr><td class="l">merge sort (later)</td><td class="l">a temporary array of n elements + stack of depth $\log n$</td><td>$2n + O(\log n)$</td><td>$O(n)$</td></tr>
</table></div>
<pre><code>int rsum(int a[], int n) {       /* recursive sum: T(n) = T(n-1) + c */
    if (n == 0) return 0;
    return rsum(a, n - 1) + a[n - 1];
}</code></pre>
<p>Compiled and run on the array 34, 7, 19, 52, 7, 88, 41 it printed <code>rsum = 248</code>. It does the same $n$ additions as the loop, but the stack holds up to $n + 1$ calls at once, so its space is $O(n)$ against $O(1)$ for the loop. This is why recursion can be slower and hungrier than iteration even when the step count is the same.</p>

<h2>5. Order of growth</h2>
<p>For large $n$ only the fastest-growing term matters. The table shows how common functions grow (logs are base 2):</p>
<div class="tw"><table>
<tr><th>$n$</th><th>$\log_2 n$</th><th>$n \log_2 n$</th><th>$n^2$</th><th>$n^3$</th><th>$2^n$</th></tr>
<tr><td>10</td><td>3.32</td><td>33</td><td>100</td><td>1000</td><td>1024</td></tr>
<tr><td>100</td><td>6.64</td><td>664</td><td>$10^4$</td><td>$10^6$</td><td>$1.27 \times 10^{30}$</td></tr>
<tr><td>1000</td><td>9.97</td><td>9966</td><td>$10^6$</td><td>$10^9$</td><td>$1.07 \times 10^{301}$</td></tr>
<tr><td>$10^6$</td><td>19.93</td><td>$1.99 \times 10^7$</td><td>$10^{12}$</td><td>$10^{18}$</td><td>astronomical</td></tr>
</table></div>
<p>At $10^8$ simple steps per second, $2^{30}$ steps take about 10.7 seconds, $2^{40}$ take about 3 hours and $2^{60}$ take about 366 years. Exponential algorithms are useless beyond tiny inputs; that is why we chase polynomial, and preferably $n \log n$, algorithms.</p>

<svg class="fig" viewBox="0 0 520 270" role="img" aria-label="Growth curves of log n, n, n log n, n squared and 2 to the n for n from 1 to 10">
<line x1="50" y1="230" x2="460" y2="230" stroke="currentColor" stroke-width="1.5"/>
<line x1="50" y1="230" x2="50" y2="25" stroke="currentColor" stroke-width="1.5"/>
<text x="255" y="252" text-anchor="middle" font-size="12" class="t-mute">n (1 to 10)</text>
<text x="44" y="34" text-anchor="end" font-size="11" class="t-mute">100</text>
<text x="44" y="134" text-anchor="end" font-size="11" class="t-mute">50</text>
<text x="44" y="234" text-anchor="end" font-size="11" class="t-mute">0</text>
<path d="M50,226 L72,224 L94,222 L117,219 L139,214 L161,207 L183,198 L206,185 L228,166 L250,139 L272,102 L294,49 L301,30" fill="none" class="s-red" stroke-width="2.5"/>
<path d="M50,228 L72,226 L94,222 L117,218 L139,212 L161,206 L183,198 L206,190 L228,180 L250,170 L272,158 L294,146 L317,132 L339,118 L361,102 L383,86 L406,68 L428,50 L450,30" fill="none" class="s-amber" stroke-width="2.5"/>
<path d="M50,230 L72,228 L94,226 L117,223 L139,220 L161,217 L183,214 L206,210 L228,207 L250,203 L272,199 L294,195 L317,191 L339,186 L361,182 L383,178 L406,173 L428,168 L450,164" fill="none" class="s-purple" stroke-width="2.5"/>
<path d="M50,228 L72,227 L94,226 L117,225 L139,224 L161,223 L183,222 L206,221 L228,220 L250,219 L272,218 L294,217 L317,216 L339,215 L361,214 L383,213 L406,212 L428,211 L450,210" fill="none" class="s-blue" stroke-width="2.5"/>
<path d="M50,230 L72,229 L94,228 L117,227 L139,227 L161,226 L183,226 L206,226 L228,225 L250,225 L272,225 L294,225 L317,224 L339,224 L361,224 L383,224 L406,224 L428,224 L450,223" fill="none" class="s-green" stroke-width="2.5"/>
<text x="286" y="40" text-anchor="end" font-size="12" class="t-red">2^n (passes 100 at n = 6.6)</text>
<text x="456" y="34" font-size="12" class="t-amber">n^2</text>
<text x="456" y="166" font-size="12" class="t-purple">n log n</text>
<text x="456" y="208" font-size="12" class="t-blue">n</text>
<text x="456" y="226" font-size="12" class="t-green">log n</text>
</svg>
<p>Even at $n = 10$ the curves have separated: $\log_2 10 = 3.3$, $n \log_2 n = 33$, $n^2 = 100$, $2^{10} = 1024$ (far off the chart).</p>
<div class="tool"><p class="tt">Growth-rate calculator <span>type n, see how many steps each order needs and how long that takes at 10^8 steps per second</span></p>
<div class="row"><label>n <input data-x="n" type="number" value="1000" min="1" max="1000000000" style="width:140px"></label> <button class="btn" data-x="go">Compute</button></div>
<div class="out" data-x="out"></div>
</div>

<h2>6. Time-space trade-off</h2>
<p>Often we can save time by spending memory, or the reverse. Counting sort (lesson m3-7) sorts in linear time by using an extra count array; a lookup table of precomputed answers replaces computation by memory; storing a sparse matrix as triplets saves space but makes access slower. Exam answers on "time-space trade-off" should give one example of each direction.</p>

<h2>7. Proving correctness: loop invariants</h2>
<p>Step 4 of problem solving is to prove the algorithm correct. For an iterative algorithm the standard tool is a <b>loop invariant</b>.</p>
<div class="box def"><p class="t">Definition: loop invariant</p><p>A <b>loop invariant</b> is a statement about the loop variables that is true before every iteration of the loop. To use it as a proof we show three things:</p>
<ol><li><b>Initialization:</b> it is true before the first iteration.</li>
<li><b>Maintenance:</b> if it is true before an iteration, it is still true before the next one.</li>
<li><b>Termination:</b> when the loop stops, the invariant together with the exit condition gives the required result.</li></ol>
<p>This is mathematical induction on the number of iterations, plus a check that the loop actually stops.</p></div>
<svg class="fig" viewBox="0 0 620 180" role="img" aria-label="Loop invariant proof: initialization, maintenance loop, termination, illustrated with factorial">
<rect x="10" y="30" width="170" height="80" rx="8" class="s-blue f-blue" stroke-width="2"/>
<text x="95" y="55" text-anchor="middle" font-size="13" class="t-blue">Initialization</text>
<text x="95" y="76" text-anchor="middle" font-size="11" class="t-mute">before i = 1:</text>
<text x="95" y="94" text-anchor="middle" font-size="11" class="t-mute">fact = 1 = 0!</text>
<rect x="225" y="30" width="170" height="80" rx="8" class="s-amber f-amber" stroke-width="2"/>
<text x="310" y="55" text-anchor="middle" font-size="13" class="t-amber">Maintenance</text>
<text x="310" y="76" text-anchor="middle" font-size="11" class="t-mute">fact = (i-1)! before,</text>
<text x="310" y="94" text-anchor="middle" font-size="11" class="t-mute">fact x i = i! after</text>
<rect x="440" y="30" width="170" height="80" rx="8" class="s-green f-green" stroke-width="2"/>
<text x="525" y="55" text-anchor="middle" font-size="13" class="t-green">Termination</text>
<text x="525" y="76" text-anchor="middle" font-size="11" class="t-mute">loop exits with i = n+1:</text>
<text x="525" y="94" text-anchor="middle" font-size="11" class="t-mute">fact = n!  (correct)</text>
<line x1="180" y1="70" x2="217" y2="70" stroke="currentColor" stroke-width="2"/><polygon points="225,70 217,66 217,74" class="d-gray"/>
<line x1="395" y1="70" x2="432" y2="70" stroke="currentColor" stroke-width="2"/><polygon points="440,70 432,66 432,74" class="d-gray"/>
<path d="M280,110 C280,160 340,160 340,118" fill="none" class="s-amber" stroke-width="2"/><polygon points="340,110 336,118 344,118" class="d-amber"/>
<text x="310" y="170" text-anchor="middle" font-size="11" class="t-amber">repeat for every iteration</text>
</svg>
<div class="box exam"><p class="t">Asked in CAT-1 E1+TE1 2025-26 (Paper A, Q1, 5 + 5 marks)</p><p>Two algorithms, ReverseNumber(n) and Factorial(n), were given. Part (a) asked for a step-by-step time and space analysis of both; part (b) asked you to trace both and show their correctness using loop invariants. Worked examples 7 and 8 below solve it; the full model answer is in the exam bank of this lesson.</p></div>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Find the step count of the following function and its order.</p>
<pre><code>int count_pos(int a[], int n) {
    int c = 0, i;
    for (i = 0; i &lt; n; i++)
        if (a[i] &gt; 0)
            c++;
    return c;
}</code></pre>
<p class="sol">Solution</p>
<ol><li>int c = 0: 1 step, once. Loop header: $n + 1$. The if-test: $n$.</li>
<li>c++ runs only when a[i] &gt; 0: between 0 times (no positive element) and $n$ times (all positive).</li>
<li>Best case $1 + (n+1) + n + 0 + 1 = 2n + 3$; worst case $2n + 3 + n = 3n + 3$.</li></ol>
<p class="ans">Answer: between $2n + 3$ and $3n + 3$ steps; in every case $T(n) = \Theta(n)$.</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Using the frequency count method, derive the step count of $n \times n$ matrix multiplication (Example C) and state its order. How many multiplications does it perform when $n = 100$?</p>
<p class="sol">Solution</p>
<ol><li>Outer header $n + 1$; middle header $n(n+1)$; c[i][j] = 0 runs $n^2$ times.</li>
<li>Inner header runs $n + 1$ times for each of the $n^2$ (i, j) pairs: $n^2(n+1)$. The multiply-add runs $n^3$ times.</li>
<li>Sum: $n + 1 + n^2 + n + n^2 + n^3 + n^2 + n^3 = 2n^3 + 3n^2 + 2n + 1$.</li>
<li>Multiplications = frequency of the innermost statement = $n^3 = 10^6$ for $n = 100$.</li></ol>
<p class="ans">Answer: $T(n) = 2n^3 + 3n^2 + 2n + 1 = O(n^3)$; 1,000,000 multiplications for $n = 100$.</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Algorithm A needs $100\, n \log_2 n$ steps and algorithm B needs $n^2$ steps. For which $n$ is A faster?</p>
<p class="sol">Solution</p>
<ol><li>A is faster when $100 n \log_2 n &lt; n^2$, i.e. when $100 \log_2 n &lt; n$.</li>
<li>Try values: $n = 996$: $100 \log_2 996 = 996.0002 &gt; 996$, B still wins (just). $n = 997$: $100 \log_2 997 = 996.14 &lt; 997$, A wins (checked with python3).</li>
<li>For every larger $n$ the gap only widens, because $n$ grows faster than $\log n$.</li></ol>
<p class="ans">Answer: A is faster for all $n \ge 997$. For small inputs the "worse" algorithm can win because of its smaller constant; asymptotic analysis is about large $n$.</p></div>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">Give the space complexity of (a) the iterative sum, (b) the recursive rsum, for an array of $n$ integers.</p>
<p class="sol">Solution</p>
<ol><li>(a) Fixed part: s, i, n = 3 words. Variable part: the array, $n$ words. $S(n) = n + 3$; auxiliary space $O(1)$.</li>
<li>(b) rsum(a, n) calls rsum(a, n-1), ..., down to rsum(a, 0): $n + 1$ activation records are on the stack together.</li>
<li>Each record holds the parameter n, the pointer a and the return address: 3 words. Stack space $3(n+1)$; with the array $S(n) = n + 3(n + 1) = 4n + 3$.</li></ol>
<p class="ans">Answer: (a) $n + 3$, auxiliary $O(1)$; (b) $4n + 3$, auxiliary $O(n)$ because of the recursion stack.</p></div>

<div class="wex"><p class="lab">Worked example 5 (from your class slides)</p>
<p class="q">Analyse MaxElement(A[0..n-1]): maxval $\leftarrow$ A[0]; for i $\leftarrow$ 1 to n - 1 do if A[i] &gt; maxval then maxval $\leftarrow$ A[i]; return maxval. Follow the five-step procedure of the slides.</p>
<p class="sol">Solution</p>
<ol><li>Problem size: $n$, the number of elements.</li>
<li>Basic operation: the comparison A[i] &gt; maxval (it runs on every iteration; the assignment does not).</li>
<li>Cases: the loop always runs to the end, so worst, best and average are the same.</li>
<li>Sum: $C(n) = \sum_{i=1}^{n-1} 1 = (n - 1) - 1 + 1 = n - 1$ (rule: $\sum_{i=l}^{u} 1 = u - l + 1$).</li>
<li>Order: $n - 1 \in \Theta(n)$.</li></ol>
<p class="ans">Answer: $C(n) = n - 1$ comparisons in every case, $\Theta(n)$ time; space $O(1)$ beyond the array.</p></div>

<div class="wex"><p class="lab">Worked example 6</p>
<p class="q">A program whose basic operation count is $C(n) = \frac{1}{2}n(n-1)$ takes 2 seconds for $n = 1000$. Estimate its time for $n = 4000$.</p>
<p class="sol">Solution</p>
<ol><li>$T(n) \approx c_{op} C(n)$, so $\dfrac{T(4000)}{T(1000)} = \dfrac{4000 \times 3999}{1000 \times 999} = \dfrac{15{,}996{,}000}{999{,}000} = 16.01$.</li>
<li>$T(4000) \approx 16.01 \times 2 = 32.0$ seconds. The quick estimate "4 times the size, $4^2 = 16$ times the time" gives the same.</li></ol>
<p class="ans">Answer: about 32 seconds; for a quadratic algorithm, $k$ times more input means about $k^2$ times more time.</p></div>

<div class="wex"><p class="lab">Worked example 7 (CAT-1 Paper A Q1)</p>
<p class="q">Factorial(n): fact = 1; for i = 1 to n do fact = fact x i; return fact. Analyse it, trace it for n = 5 and prove it correct with a loop invariant.</p>
<p class="sol">Solution</p>
<ol><li>Time: the loop body (one multiplication) runs $n$ times; header $n + 1$ tests; $T(n) = 1 + (n + 1) + n + 1 = 2n + 3 \in \Theta(n)$. Space: fact, i, n are 3 words, $O(1)$.</li>
<li>Trace (compiled and run in C): i = 1, fact = 1; i = 2, fact = 2; i = 3, fact = 6; i = 4, fact = 24; i = 5, fact = 120. Result 120 = 5!.</li>
<li>Invariant: at the start of the iteration with counter i, fact = (i - 1)!.</li>
<li>Initialization: before i = 1, fact = 1 = 0!. Maintenance: if fact = (i - 1)! then after fact = fact x i we have fact = i!, which is the invariant for i + 1. Termination: the loop exits with i = n + 1, so fact = n!.</li></ol>
<p class="ans">Answer: $\Theta(n)$ time, $O(1)$ space; the invariant "fact = (i - 1)!" proves Factorial returns n!.</p></div>

<div class="wex"><p class="lab">Worked example 8 (CAT-1 Paper A Q1)</p>
<p class="q">ReverseNumber(n): rev = 0; while n &gt; 0 do rev = rev x 10 + (n mod 10); n = n div 10; return rev. Trace it for n = 1234, give its complexity and a loop invariant.</p>
<p class="sol">Solution</p>
<ol><li>Trace (compiled and run): (n, rev) = (1234, 0) $\to$ (123, 4) $\to$ (12, 43) $\to$ (1, 432) $\to$ (0, 4321). Result 4321.</li>
<li>Each iteration removes one decimal digit, so the loop runs $d = \lfloor \log_{10} n \rfloor + 1$ times. Time $\Theta(d) = \Theta(\log n)$; space $O(1)$ (rev and n only).</li>
<li>Invariant: rev is the number formed by the digits already removed from n, written in reverse order, and n holds exactly the digits not yet removed.</li>
<li>Initialization: no digit removed, rev = 0, n = original. Maintenance: the next removed digit is n mod 10; rev x 10 + (n mod 10) appends it on the right of rev, and n div 10 drops it from n. Termination: n = 0 means every digit has been removed, so rev is the full reverse.</li></ol>
<p class="ans">Answer: $\Theta(\log_{10} n)$ time, $O(1)$ space; the invariant shows rev = reverse(n) at the end (leading zeros vanish: 1200 gives 21).</p></div>

<div class="reveal"><button type="button" class="btn">Try it first: how many iterations for n = 90210?</button><div hidden><p>90210 has 5 digits, so 5 iterations. The digits are removed in the order 0, 1, 2, 0, 9, so rev = 0, 1, 12, 120, 1209. The result is 1209: the reverse 01209 loses its leading zero, but the loop still ran 5 times.</p></div></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Giving the loop header a frequency of $n$; it is $n + 1$ (the last test that fails also runs).</li>
<li>Measuring complexity in seconds. Complexity is a count of steps as a function of $n$; seconds depend on the machine.</li>
<li>Forgetting the recursion stack when finding space complexity of a recursive function.</li>
<li>Writing $O(2n + 3)$ as the final answer. Drop constants and lower-order terms: $O(n)$.</li>
<li>Confusing "finite" with "fast": an algorithm only has to stop; how fast it stops is what analysis measures.</li>
</ul></div>
<div class="box danger"><p class="t">Slide check</p><ul>
<li>Slide 11 calls it "A Posterior Analysis"; the standard term is <b>a posteriori</b> analysis (Latin: from what comes after). It means measuring a program after running it.</li>
<li>Slide 9 counts the constant 10 in $C \leftarrow A + B + 10$ as one unit of space. Some books do not count literal constants (they live in the code). Either way the answer is a constant, $O(1)$; write the count with your reason.</li></ul></div>

<div class="box tip"><p class="t">How to score full marks on a "step count" question</p>
<ul><li>Draw the three-column table: statement, s/e, frequency, then total.</li>
<li>Give every loop header one more than its body.</li>
<li>Add up, simplify to a polynomial, then state the order with $O$ or $\Theta$.</li>
<li>If the count depends on the data (an if inside the loop), give best and worst separately.</li></ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Five characteristics of an algorithm (your slides)</div><div class="bk">Clear and unambiguous, well-defined inputs and outputs, finiteness, feasible, language independent.</div></div>
<div class="flip"><div class="fr">Steps of algorithmic problem solving</div><div class="bk">Understand, decide means (exact/approx, data structure, technique), design, prove correctness, analyse, code and test.</div></div>
<div class="flip"><div class="fr">Frequency of the header for (i = 0; i &lt; n; i++)</div><div class="bk">n + 1 (n true tests and one false test). The body runs n times.</div></div>
<div class="flip"><div class="fr">$T(n) \approx\ ?$</div><div class="bk">$c_{op} \cdot C(n)$: cost of the basic operation times how often it runs.</div></div>
<div class="flip"><div class="fr">$S(P) = C + S(I)$</div><div class="bk">C = fixed part (code, simple variables, constants); S(I) = variable part (arrays of size n, dynamic memory, recursion stack).</div></div>
<div class="flip"><div class="fr">A priori vs a posteriori</div><div class="bk">A priori: theoretical, before coding, machine independent. A posteriori: run the program and measure time and memory.</div></div>
<div class="flip"><div class="fr">Three parts of a loop-invariant proof</div><div class="bk">Initialization, maintenance, termination.</div></div>
<div class="flip"><div class="fr">Doubling n for a quadratic algorithm</div><div class="bk">About 4 times the time (8 times for cubic, 2 times for linear).</div></div>
</div>`,
  quiz: [
    {q: "Which property says that every instruction of an algorithm must be clear and unambiguous?", o: ["Definiteness", "Finiteness", "Effectiveness", "Output"], a: 0, w: "Definiteness: each step must have exactly one meaning. Finiteness is about stopping; effectiveness is about each step being basic and doable."},
    {q: "How many times is the header of for (i = 0; i < n; i++) executed?", o: ["n - 1", "n", "2n", "n + 1"], a: 3, w: "n tests succeed and one final test fails, so the condition is evaluated n + 1 times."},
    {q: "The step count of a function is $3n^2 + 5n + 20$. Its order of growth is:", o: ["$O(n)$", "$O(3n^2)$", "$O(n^2)$", "$O(20)$"], a: 2, w: "Keep the fastest-growing term and drop its constant coefficient."},
    {q: "Space complexity S(P) = c + Sp. What does the variable part Sp include?", o: ["Space for the program code", "Simple variables and constants", "Only the output", "Space that depends on the instance, such as arrays of size n and the recursion stack"], a: 3, w: "The fixed part c covers code, constants and simple variables; Sp depends on the input size."},
    {q: "A recursive function makes n + 1 nested calls before returning. Its auxiliary space is:", o: ["$O(1)$", "$O(n)$", String.raw`$O(\log n)$`, "$O(n^2)$"], a: 1, w: "All n + 1 activation records sit on the stack together, each of constant size."},
    {q: "A priori analysis of an algorithm:", o: ["measures run time on a particular computer", "is done before implementation and is machine independent", "requires test data", "gives exact seconds"], a: 1, w: "A priori = theoretical analysis of the algorithm; a posteriori = measuring a program."},
    {q: "Which grows fastest for large $n$?", o: ["$2^n$", "$100 n^2$", "$n^3$", String.raw`$n \log n$`], a: 0, w: "Any exponential eventually beats any polynomial."},
    {q: "Which of these is NOT one of the characteristics of an algorithm listed in your slides?", o: ["Finiteness", "Feasible", "Language dependent", "Well-defined inputs and outputs"], a: 2, w: "The slides require an algorithm to be language INDEPENDENT. Finiteness, feasibility and well-defined inputs/outputs are all on the list, so those options are characteristics, not exceptions."},
    {q: "In the slide algorithm MaxElement(A[0..n-1]) the basic operation is:", o: ["maxval = A[i]", "the comparison A[i] > maxval", "return maxval", "maxval = A[0]"], a: 1, w: "The comparison runs on every iteration (n - 1 times). The assignment inside the if runs only when a larger value appears, and the first assignment and return run once, so they do not dominate."},
    {q: "MaxElement on n elements performs how many comparisons?", o: ["n", "n - 1", "n(n-1)/2", "log2 n"], a: 1, w: String.raw`The loop is i = 1 to n - 1: $\sum_{i=1}^{n-1} 1 = n - 1$. n counts the header tests, n(n-1)/2 is a nested loop, and log n would need halving.`},
    {q: "An algorithm has basic-operation count $C(n) = n^3$. If $n$ is doubled, the running time becomes about:", o: ["2 times", "4 times", "6 times", "8 times"], a: 3, w: "$T(2n)/T(n) = (2n)^3/n^3 = 8$. 2 times would be linear, 4 times quadratic; 6 has no meaning here."},
    {q: "The three things to show in a loop-invariant proof are:", o: ["Base case, recursion, return", "Initialization, maintenance, termination", "Input, output, finiteness", "Best, worst, average case"], a: 1, w: "Initialization (true at the start), maintenance (stays true across one iteration) and termination (gives the result at exit). The other triples are properties of algorithms or cases of analysis, not proof steps."},
    {q: "For Factorial(n): fact = 1; for i = 1 to n: fact = fact * i, the loop invariant at the start of iteration i is:", o: ["fact = i!", "fact = (i - 1)!", "fact = n!", "fact = i"], a: 1, w: "Before i = 1, fact = 1 = 0! = (1 - 1)!. fact = i! holds only AFTER the multiplication; fact = n! only at the end; fact = i fails for i = 4 (fact = 6)."},
    {q: "ReverseNumber(n) with the loop while n > 0 { rev = rev*10 + n%10; n = n/10; } runs how many iterations for n = 90210?", o: ["4", "5", "6", "90210"], a: 1, w: "One iteration per decimal digit: 90210 has 5 digits. The result is 1209 because the trailing zero becomes a leading zero, but the loop still ran 5 times."},
    {q: "The slide example SUM(A, B): C = A + B + 10 has space complexity:", o: ["O(1)", "O(n)", "O(log n)", "it depends on A and B"], a: 0, w: "Three variables and one constant: S(P) = 1 + 3, a fixed amount that does not grow with any input size, so O(1). The values of A and B do not change how much memory is used."},
    {q: "In algorithmic problem solving, which step comes immediately before analysing the algorithm?", o: ["Coding", "Proving correctness", "Understanding the problem", "Testing"], a: 1, w: "Order: understand, decide the means, design, prove correctness, analyse, code and test. There is no point analysing an algorithm that is wrong; coding and testing come last."}
  ],
  exam: [
    {q: "Define time complexity and space complexity. Using the frequency count method, find the step count of the C function that adds two m x n matrices, and state its order. (8 marks)", m: 8, ans: String.raw`<p><b>Time complexity</b> of an algorithm is the amount of computer time it needs to run to completion, expressed as the number of elementary steps as a function of the input size $n$. <b>Space complexity</b> is the amount of memory it needs to run to completion: $S(P) = c + S_P$, where $c$ is the fixed part (code, simple variables, constants) and $S_P$ the variable part (arrays depending on the input, dynamic memory, recursion stack).</p>
<pre><code>void add(int a[][N], int b[][N], int c[][N], int m, int n) {
    int i, j;                                /* s/e  freq    total  */
    for (i = 0; i &lt; m; i++)                  /*  1   m+1     m+1    */
        for (j = 0; j &lt; n; j++)              /*  1   m(n+1)  mn+m   */
            c[i][j] = a[i][j] + b[i][j];     /*  1   mn      mn     */
}</code></pre>
<p>Total $T(m, n) = (m + 1) + (mn + m) + mn = 2mn + 2m + 1$.</p>
<p>Order: $O(mn)$; for square matrices ($m = n$) it is $O(n^2)$. Space: three $m \times n$ matrices plus i, j, m, n, so $3mn + 4$ words, auxiliary $O(1)$.</p>`},
    {q: "Explain the fixed and variable parts of space complexity. Compare the space used by an iterative and a recursive function that find the sum of n array elements. Write both functions in C. (7 marks)", m: 7, ans: String.raw`<p><b>Fixed part $c$:</b> independent of the input: instruction space, space for simple variables, constants. <b>Variable part $S_P$:</b> depends on the problem instance: arrays whose size depends on $n$, dynamically allocated memory and the recursion stack.</p>
<pre><code>int sum(int a[], int n) {            /* iterative */
    int s = 0, i;
    for (i = 0; i &lt; n; i++)
        s = s + a[i];
    return s;
}

int rsum(int a[], int n) {           /* recursive */
    if (n == 0) return 0;
    return rsum(a, n - 1) + a[n - 1];
}</code></pre>
<p><b>Iterative:</b> array ($n$ words) + s, i, n (3 words): $S(n) = n + 3$; auxiliary $O(1)$.</p>
<p><b>Recursive:</b> calls rsum(a, n), rsum(a, n-1), ..., rsum(a, 0) are all pending at the deepest point: $n + 1$ activation records of (n, a, return address) = 3 words each. $S(n) = n + 3(n + 1) = 4n + 3$; auxiliary $O(n)$.</p>
<p>Both take $\Theta(n)$ time (the same $n$ additions), but the recursive version uses linear stack space and pays a function-call overhead; for very large $n$ it can even overflow the stack. Test run on 34, 7, 19, 52, 7, 88, 41: both return 248.</p>`},
    {q: "Find the step count of n x n matrix multiplication using a table of s/e and frequency. Also state how many additions and multiplications are performed. (6 marks)", m: 6, ans: "<div class=\"tw\"><table><tr><th class=\"l\">Statement</th><th>s/e</th><th>Frequency</th><th>Total</th></tr>\n<tr><td class=\"l\">for (i = 0; i &lt; n; i++)</td><td>1</td><td>$n+1$</td><td>$n+1$</td></tr>\n<tr><td class=\"l\">for (j = 0; j &lt; n; j++)</td><td>1</td><td>$n(n+1)$</td><td>$n^2+n$</td></tr>\n<tr><td class=\"l\">c[i][j] = 0</td><td>1</td><td>$n^2$</td><td>$n^2$</td></tr>\n<tr><td class=\"l\">for (k = 0; k &lt; n; k++)</td><td>1</td><td>$n^2(n+1)$</td><td>$n^3+n^2$</td></tr>\n<tr><td class=\"l\">c[i][j] += a[i][k] * b[k][j]</td><td>1</td><td>$n^3$</td><td>$n^3$</td></tr></table></div>\n<p>Total $T(n) = 2n^3 + 3n^2 + 2n + 1 = O(n^3)$.</p>\n<p>The innermost statement runs $n^3$ times, each doing one multiplication and one addition: $n^3$ multiplications and $n^3$ additions (for $n = 10$: 1000 of each).</p>"},
    {q: "Asked in CAT-1 E1+TE1 2025-26 (Paper A Q1). Algorithm ReverseNumber(n): rev = 0; while n > 0 do rev = rev x 10 + (n mod 10); n = n div 10; end while; return rev. Algorithm Factorial(n): fact = 1; for i from 1 to n do fact = fact x i; end for; return fact. (a) Give a step-by-step analysis of the time and space complexity of both. (5) (b) Trace both for suitable inputs and show their correctness using loop invariants. (5)", m: 10, ans: String.raw`<p><b>(a) Analysis (5 marks).</b></p>
<div class="tw"><table><tr><th class="l">Statement (Factorial)</th><th>s/e</th><th>freq</th><th>total</th></tr>
<tr><td class="l">fact = 1</td><td>1</td><td>1</td><td>1</td></tr>
<tr><td class="l">for i = 1 to n</td><td>1</td><td>n + 1</td><td>n + 1</td></tr>
<tr><td class="l">fact = fact x i</td><td>1</td><td>n</td><td>n</td></tr>
<tr><td class="l">return fact</td><td>1</td><td>1</td><td>1</td></tr>
<tr class="hl"><td class="l">T(n)</td><td></td><td></td><td>2n + 3</td></tr></table></div>
<p>Factorial: $T(n) = 2n + 3 = \Theta(n)$; space: n, i, fact, so $O(1)$.</p>
<p>ReverseNumber: let $d = \lfloor \log_{10} n \rfloor + 1$ be the number of digits. The while test runs $d + 1$ times, each of the two body statements $d$ times: $T = 1 + (d + 1) + 2d + 1 = 3d + 3 = \Theta(d) = \Theta(\log n)$. Space: n and rev, $O(1)$.</p>
<p><b>(b) Traces and invariants (5 marks).</b></p>
<p>Factorial(5): i = 1, fact = 1; i = 2, fact = 2; i = 3, fact = 6; i = 4, fact = 24; i = 5, fact = 120. Output 120. Invariant $P(i)$: "at the start of iteration i, fact = (i - 1)!". Initialization: fact = 1 = 0!. Maintenance: fact = (i - 1)! becomes fact x i = i!, which is $P(i + 1)$. Termination: the loop exits with i = n + 1, so fact = n!.</p>
<p>ReverseNumber(1234): (n, rev) = (1234, 0), (123, 4), (12, 43), (1, 432), (0, 4321). Output 4321. Invariant: "rev holds the digits removed so far in reverse order and n holds the digits not yet removed". Initialization: nothing removed, rev = 0. Maintenance: the last digit n mod 10 is appended to rev (rev x 10 + digit) and removed from n (n div 10). Termination: n = 0, all digits removed, so rev is the reverse of the original number. The loop terminates because n strictly decreases (n div 10 &lt; n for n &gt; 0).</p>
<p><i>Marking: 2.5 + 2.5 for the two analyses; 1 + 1 for the traces; 1.5 + 1.5 for the invariant proofs.</i></p>`},
    {q: "Explain the fundamental steps of algorithmic problem solving with a neat diagram. List the characteristics every algorithm must have. (8 marks)", m: 8, ans: "<p><b>Steps (5 marks):</b></p><ol><li><b>Understand the problem:</b> read it carefully, list inputs, outputs, constraints and special cases; work small examples by hand.</li>\n<li><b>Decide the computational means:</b> exact or approximate solution; choose the data structures (array, linked list, stack, tree); choose a design technique (brute force, divide and conquer, greedy, dynamic programming).</li>\n<li><b>Design the algorithm</b> and specify it in pseudocode or as a flowchart.</li>\n<li><b>Prove correctness:</b> show it gives the right output for every legal input (loop invariants, mathematical induction).</li>\n<li><b>Analyse:</b> find time and space complexity as functions of input size; if it is too slow, go back to step 2 or 3.</li>\n<li><b>Code and test</b> the algorithm in a programming language.</li></ol>\n<p>Diagram: six boxes in sequence (understand, decide, design, prove, analyse, code) with a feedback arrow from \"prove\" and \"analyse\" back to \"design\" labelled \"wrong or too slow: redesign\".</p>\n<p><b>Characteristics (3 marks):</b> clear and unambiguous (definiteness); well-defined inputs and outputs; finiteness (terminates); feasible (practical with available resources); language independent. Textbooks also list effectiveness (each step basic enough to do by hand).</p>"},
    {q: "Explain the analysis framework for algorithms: input size, unit for measuring running time, order of growth and worst/best/average case. An algorithm with C(n) = n(n - 1)/2 takes 3 ms for n = 500. Estimate its time for n = 2000. (6 marks)", m: 6, ans: String.raw`<p><b>Framework (4 marks).</b> (1) <b>Input size</b> $n$: the parameter that measures an instance (array length, matrix order, number of bits). (2) <b>Unit of time:</b> not seconds but the count $C(n)$ of the <b>basic operation</b>, the most time-consuming operation of the innermost loop; $T(n) \approx c_{op} C(n)$. (3) <b>Order of growth:</b> only the behaviour for large $n$ matters, expressed with $O$, $\Omega$, $\Theta$. (4) <b>Cases:</b> worst case (maximum $C(n)$ over inputs of size $n$), best case (minimum), average case (expected value under a stated probability model).</p>
<p><b>Numerical (2 marks).</b> $\dfrac{T(2000)}{T(500)} = \dfrac{2000 \times 1999}{500 \times 499} = \dfrac{3{,}998{,}000}{249{,}500} = 16.02$. $T(2000) \approx 16.02 \times 3 = 48.1$ ms.</p>`},
    {q: "Write the algorithm MaxElement for an array A[0..n-1]. Identify its basic operation, set up the summation for the number of times it is executed and evaluate it. Does the count depend on the input order? (5 marks)", m: 5, ans: String.raw`<pre><code>Algorithm MaxElement(A[0..n-1])
    maxval &lt;- A[0]
    for i &lt;- 1 to n - 1 do
        if A[i] &gt; maxval then maxval &lt;- A[i]
    return maxval</code></pre>
<p>Basic operation: the comparison A[i] &gt; maxval (executed on every iteration). $C(n) = \sum_{i=1}^{n-1} 1 = (n - 1) - 1 + 1 = n - 1 \in \Theta(n)$.</p>
<p>The count does not depend on the order of the elements: the loop has no early exit, so best = worst = average = $n - 1$. Only the number of assignments maxval $\leftarrow$ A[i] depends on the order (0 for a decreasing array, $n - 1$ for an increasing one).</p>`}
  ],
  init: function (root) { (function (root) {
  var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
  var L10_2 = Math.log(2) / Math.LN10;
  function fmt(lg) {
    if (lg === -Infinity) return '0';
    if (lg < 6) { var v = Math.pow(10, lg); return String(Math.round(v * 100) / 100); }
    var e = Math.floor(lg), m = Math.pow(10, lg - e);
    if (m >= 9.995) { m = 1; e++; }
    return m.toFixed(2) + ' x 10^' + e;
  }
  function tm(lg) {
    if (lg === -Infinity) return 'none';
    var ls = lg - 8, s;
    if (ls < -6) return 'under 1 microsecond';
    if (ls > 15) return 'about 10^' + Math.floor(ls - Math.log(31557600) / Math.LN10) + ' years';
    s = Math.pow(10, ls);
    if (s < 1e-3) return (s * 1e6).toFixed(1) + ' microseconds';
    if (s < 1) return (s * 1e3).toFixed(1) + ' milliseconds';
    if (s < 60) return s.toFixed(1) + ' seconds';
    if (s < 3600) return (s / 60).toFixed(1) + ' minutes';
    if (s < 86400) return (s / 3600).toFixed(1) + ' hours';
    if (s < 31557600) return (s / 86400).toFixed(1) + ' days';
    return (s / 31557600).toFixed(1) + ' years';
  }
  function lgfact(n) {
    var s = 0, i;
    if (n <= 100000) { for (i = 2; i <= n; i++) s += Math.log(i); return s / Math.LN10; }
    return (n * Math.log(n) - n + 0.5 * Math.log(2 * Math.PI * n)) / Math.LN10;
  }
  function go() {
    var n = Math.floor(Number(q('n').value)), rows, h;
    if (!(n >= 1 && n <= 1e9)) { q('out').textContent = 'Type a whole number n from 1 to 1000000000.'; return; }
    var l2 = Math.log(n) / Math.LN2, ln = Math.log(n) / Math.LN10;
    rows = [
      ['1 (constant)', 0],
      ['log2 n', l2 > 0 ? Math.log(l2) / Math.LN10 : -Infinity],
      ['sqrt n', ln / 2],
      ['n', ln],
      ['n log2 n', l2 > 0 ? ln + Math.log(l2) / Math.LN10 : -Infinity],
      ['n^2', 2 * ln],
      ['n^3', 3 * ln],
      ['2^n', n * L10_2],
      ['n!', lgfact(n)]
    ];
    h = '<div class="tw"><table><tr><th class="l">Order</th><th>Steps for n = ' + n + '</th><th class="l">Time at 10^8 steps/s</th></tr>';
    rows.forEach(function (r) { h += '<tr><td class="l">' + r[0] + '</td><td>' + fmt(r[1]) + '</td><td class="l">' + tm(r[1]) + '</td></tr>'; });
    q('out').innerHTML = h + '</table></div>';
  }
  q('go').addEventListener('click', go);
  q('n').addEventListener('change', go);
  go();
})(root); }
});

COURSE.lessons.push({
  id: "m3-2",
  mod: 3,
  title: "Asymptotic notation (O, Omega, Theta) and best, average, worst case",
  min: 50,
  hy: true,
  html: String.raw`
<p class="lead">Asymptotic notation is the shorthand for "how fast does it grow": it hides constants and small inputs and keeps only the rate of growth, so $3n + 2$ and $100n$ are both simply "linear". Every complexity in this module is written with it.</p>

<h2>1. The idea</h2>
<p>We compare a step count $f(n)$ with a simple reference function $g(n)$ such as $n$, $n^2$ or $\log n$. We only care about large $n$ (beyond some $n_0$) and we allow a constant multiplier $c$, because constants depend on the machine and the compiler.</p>
<svg viewBox="0 0 700 185" class="fig" role="img" aria-label="Three graphs: for Big-O, f stays below c g(n) after n0; for Omega, f stays above c g(n) after n0; for Theta, f stays between c1 g(n) and c2 g(n) after n0" style="max-width:700px"><line x1="25" y1="140" x2="195" y2="140" stroke="currentColor"/><line x1="25" y1="140" x2="25" y2="25" stroke="currentColor"/><text x="191" y="154" fill="currentColor" font-size="11">n</text><polyline points="25.0,114.7 28.4,113.4 31.8,112.2 35.2,110.9 38.6,109.7 42.0,108.7 45.4,107.7 48.8,106.9 52.2,106.2 55.6,105.8 59.0,105.5 62.4,105.3 65.8,105.3 69.2,105.5 72.6,105.7 76.0,106.1 79.4,106.4 82.8,106.8 86.2,107.2 89.6,107.5 93.0,107.6 96.4,107.7 99.8,107.5 103.2,107.1 106.6,106.5 110.0,105.6 113.4,104.5 116.8,103.1 120.2,101.4 123.6,99.5 127.0,97.3 130.4,94.8 133.8,92.2 137.2,89.5 140.6,86.6 144.0,83.6 147.4,80.6 150.8,77.5 154.2,74.5 157.6,71.6 161.0,68.7 164.4,66.0 167.8,63.5 171.2,61.1 174.6,58.8 178.0,56.8 181.4,54.9 184.8,53.1 188.2,51.5 191.6,50.0 195.0,48.6" fill="none" class="s-blue" stroke-width="2"/><text x="198" y="52.6" class="t-blue" font-size="11">f(n)</text><polyline points="25.0,135.4 28.4,135.2 31.8,134.8 35.2,134.3 38.6,133.6 42.0,132.8 45.4,131.9 48.8,130.9 52.2,129.9 55.6,128.7 59.0,127.5 62.4,126.2 65.8,124.8 69.2,123.4 72.6,121.9 76.0,120.3 79.4,118.7 82.8,117.0 86.2,115.2 89.6,113.4 93.0,111.5 96.4,109.6 99.8,107.6 103.2,105.5 106.6,103.4 110.0,101.3 113.4,99.0 116.8,96.8 120.2,94.5 123.6,92.1 127.0,89.7 130.4,87.2 133.8,84.7 137.2,82.2 140.6,79.6 144.0,76.9 147.4,74.2 150.8,71.5 154.2,68.7 157.6,65.9 161.0,63.0 164.4,60.1 167.8,57.1 171.2,54.1 174.6,51.0 178.0,48.0 181.4,44.8 184.8,41.7 188.2,38.4 191.6,35.2 195.0,31.9" fill="none" class="s-red" stroke-width="2" stroke-dasharray="5 3"/><text x="198" y="31.9" class="t-red" font-size="11">c g(n)</text><line x1="100.0" y1="140" x2="100.0" y2="25" stroke="currentColor" stroke-dasharray="2 3"/><text x="100.0" y="154" fill="currentColor" font-size="11" text-anchor="middle">n0</text><text x="110" y="170" class="t-acc" font-size="12" text-anchor="middle">f(n) = O(g(n))</text><line x1="255" y1="140" x2="425" y2="140" stroke="currentColor"/><line x1="255" y1="140" x2="255" y2="25" stroke="currentColor"/><text x="421" y="154" fill="currentColor" font-size="11">n</text><polyline points="255.0,114.7 258.4,113.4 261.8,112.2 265.2,110.9 268.6,109.7 272.0,108.7 275.4,107.7 278.8,106.9 282.2,106.2 285.6,105.8 289.0,105.5 292.4,105.3 295.8,105.3 299.2,105.5 302.6,105.7 306.0,106.1 309.4,106.4 312.8,106.8 316.2,107.2 319.6,107.5 323.0,107.6 326.4,107.7 329.8,107.5 333.2,107.1 336.6,106.5 340.0,105.6 343.4,104.5 346.8,103.1 350.2,101.4 353.6,99.5 357.0,97.3 360.4,94.8 363.8,92.2 367.2,89.5 370.6,86.6 374.0,83.6 377.4,80.6 380.8,77.5 384.2,74.5 387.6,71.6 391.0,68.7 394.4,66.0 397.8,63.5 401.2,61.1 404.6,58.8 408.0,56.8 411.4,54.9 414.8,53.1 418.2,51.5 421.6,50.0 425.0,48.6" fill="none" class="s-blue" stroke-width="2"/><text x="428" y="46.6" class="t-blue" font-size="11">f(n)</text><polyline points="255.0,137.7 258.4,137.7 261.8,137.7 265.2,137.6 268.6,137.5 272.0,137.4 275.4,137.2 278.8,137.1 282.2,136.8 285.6,136.6 289.0,136.3 292.4,136.0 295.8,135.6 299.2,135.2 302.6,134.8 306.0,134.3 309.4,133.8 312.8,133.2 316.2,132.6 319.6,132.0 323.0,131.3 326.4,130.5 329.8,129.8 333.2,128.9 336.6,128.1 340.0,127.2 343.4,126.2 346.8,125.2 350.2,124.2 353.6,123.1 357.0,122.0 360.4,120.8 363.8,119.6 367.2,118.3 370.6,117.0 374.0,115.7 377.4,114.3 380.8,112.8 384.2,111.3 387.6,109.7 391.0,108.1 394.4,106.5 397.8,104.8 401.2,103.0 404.6,101.2 408.0,99.4 411.4,97.5 414.8,95.5 418.2,93.5 421.6,91.5 425.0,89.4" fill="none" class="s-green" stroke-width="2" stroke-dasharray="5 3"/><text x="428" y="97.4" class="t-green" font-size="11">c g(n)</text><line x1="280.5" y1="140" x2="280.5" y2="25" stroke="currentColor" stroke-dasharray="2 3"/><text x="280.5" y="154" fill="currentColor" font-size="11" text-anchor="middle">n0</text><text x="340" y="170" class="t-acc" font-size="12" text-anchor="middle">f(n) = Ω(g(n))</text><line x1="485" y1="140" x2="655" y2="140" stroke="currentColor"/><line x1="485" y1="140" x2="485" y2="25" stroke="currentColor"/><text x="651" y="154" fill="currentColor" font-size="11">n</text><polyline points="485.0,114.7 488.4,113.4 491.8,112.2 495.2,110.9 498.6,109.7 502.0,108.7 505.4,107.7 508.8,106.9 512.2,106.2 515.6,105.8 519.0,105.5 522.4,105.3 525.8,105.3 529.2,105.5 532.6,105.7 536.0,106.1 539.4,106.4 542.8,106.8 546.2,107.2 549.6,107.5 553.0,107.6 556.4,107.7 559.8,107.5 563.2,107.1 566.6,106.5 570.0,105.6 573.4,104.5 576.8,103.1 580.2,101.4 583.6,99.5 587.0,97.3 590.4,94.8 593.8,92.2 597.2,89.5 600.6,86.6 604.0,83.6 607.4,80.6 610.8,77.5 614.2,74.5 617.6,71.6 621.0,68.7 624.4,66.0 627.8,63.5 631.2,61.1 634.6,58.8 638.0,56.8 641.4,54.9 644.8,53.1 648.2,51.5 651.6,50.0 655.0,48.6" fill="none" class="s-blue" stroke-width="2"/><text x="658" y="52.6" class="t-blue" font-size="11">f(n)</text><polyline points="485.0,135.4 488.4,135.2 491.8,134.8 495.2,134.3 498.6,133.6 502.0,132.8 505.4,131.9 508.8,130.9 512.2,129.9 515.6,128.7 519.0,127.5 522.4,126.2 525.8,124.8 529.2,123.4 532.6,121.9 536.0,120.3 539.4,118.7 542.8,117.0 546.2,115.2 549.6,113.4 553.0,111.5 556.4,109.6 559.8,107.6 563.2,105.5 566.6,103.4 570.0,101.3 573.4,99.0 576.8,96.8 580.2,94.5 583.6,92.1 587.0,89.7 590.4,87.2 593.8,84.7 597.2,82.2 600.6,79.6 604.0,76.9 607.4,74.2 610.8,71.5 614.2,68.7 617.6,65.9 621.0,63.0 624.4,60.1 627.8,57.1 631.2,54.1 634.6,51.0 638.0,48.0 641.4,44.8 644.8,41.7 648.2,38.4 651.6,35.2 655.0,31.9" fill="none" class="s-red" stroke-width="2" stroke-dasharray="5 3"/><text x="658" y="31.9" class="t-red" font-size="11">c2 g(n)</text><polyline points="485.0,137.7 488.4,137.7 491.8,137.7 495.2,137.6 498.6,137.5 502.0,137.4 505.4,137.2 508.8,137.1 512.2,136.8 515.6,136.6 519.0,136.3 522.4,136.0 525.8,135.6 529.2,135.2 532.6,134.8 536.0,134.3 539.4,133.8 542.8,133.2 546.2,132.6 549.6,132.0 553.0,131.3 556.4,130.5 559.8,129.8 563.2,128.9 566.6,128.1 570.0,127.2 573.4,126.2 576.8,125.2 580.2,124.2 583.6,123.1 587.0,122.0 590.4,120.8 593.8,119.6 597.2,118.3 600.6,117.0 604.0,115.7 607.4,114.3 610.8,112.8 614.2,111.3 617.6,109.7 621.0,108.1 624.4,106.5 627.8,104.8 631.2,103.0 634.6,101.2 638.0,99.4 641.4,97.5 644.8,95.5 648.2,93.5 651.6,91.5 655.0,89.4" fill="none" class="s-green" stroke-width="2" stroke-dasharray="5 3"/><text x="658" y="97.4" class="t-green" font-size="11">c1 g(n)</text><line x1="560.0" y1="140" x2="560.0" y2="25" stroke="currentColor" stroke-dasharray="2 3"/><text x="560.0" y="154" fill="currentColor" font-size="11" text-anchor="middle">n0</text><text x="570" y="170" class="t-acc" font-size="12" text-anchor="middle">f(n) = Θ(g(n))</text></svg>
<p>The dashed vertical line marks $n_0$: to the left of it anything may happen; to the right the inequality must hold for <b>every</b> $n$.</p>

<h2>2. The three main notations</h2>
<div class="box def"><p class="t">Key idea: formal definitions</p>
<ul>
<li><b>Big-O (upper bound):</b> $f(n) = O(g(n))$ if there exist positive constants $c$ and $n_0$ such that $$0 \le f(n) \le c\, g(n) \quad \text{for all } n \ge n_0.$$ "$f$ grows no faster than $g$."</li>
<li><b>Big-Omega (lower bound):</b> $f(n) = \Omega(g(n))$ if there exist positive constants $c$ and $n_0$ such that $$0 \le c\, g(n) \le f(n) \quad \text{for all } n \ge n_0.$$ "$f$ grows at least as fast as $g$."</li>
<li><b>Big-Theta (tight bound):</b> $f(n) = \Theta(g(n))$ if there exist positive constants $c_1, c_2, n_0$ such that $$0 \le c_1 g(n) \le f(n) \le c_2\, g(n) \quad \text{for all } n \ge n_0.$$ "$f$ grows exactly like $g$." Equivalently, $f = \Theta(g) \iff f = O(g)$ and $f = \Omega(g)$.</li>
</ul></div>
<div class="cards">
<div class="card2 red"><b>Big-O: upper bound</b>$f \le c\,g$ eventually. "At most this fast-growing." Slide example: linear search is $O(n)$.</div>
<div class="card2 green"><b>Big-Omega: lower bound</b>$f \ge c\,g$ eventually. "At least this fast-growing." Slide example: linear search is $\Omega(1)$.</div>
<div class="card2 purple"><b>Big-Theta: tight bound</b>$c_1 g \le f \le c_2 g$ eventually. "Exactly this rate." Slide example: merge sort is $\Theta(n \log n)$.</div>
</div>
<div class="box danger"><p class="t">Slide check</p><p>Slides 2 to 4 say Big-O "describes the worst case", Omega "the best case" and Theta "the average case". That is a popular simplification, not the definition. O, $\Omega$, $\Theta$ are bounds on <b>a function</b>; best, worst and average say <b>which function</b> (which inputs) you are bounding. Example: the worst case of insertion sort is $\Theta(n^2)$ (a tight bound on the worst case), and its best case is $\Theta(n)$. In an exam, write the formal definition with $c$ and $n_0$; you may add the slide's informal reading as a remark.</p></div>
<p>Two weaker relatives are sometimes asked for 2 marks:</p>
<ul>
<li><b>Little-o:</b> $f(n) = o(g(n))$ if for <b>every</b> $c &gt; 0$ there is an $n_0$ with $f(n) &lt; c\,g(n)$ for $n \ge n_0$; equivalently $\lim_{n\to\infty} f(n)/g(n) = 0$. Example: $2n = o(n^2)$ but $2n^2 \ne o(n^2)$.</li>
<li><b>Little-omega:</b> $f(n) = \omega(g(n))$ if $\lim_{n\to\infty} f(n)/g(n) = \infty$. Example: $n^2/2 = \omega(n)$.</li>
</ul>
<p>Analogy with numbers: $O \approx \le$, $\Omega \approx \ge$, $\Theta \approx =$, $o \approx &lt;$, $\omega \approx &gt;$.</p>

<h2>3. How to prove a bound</h2>
<p>To show $f(n) = O(g(n))$, find one pair $(c, n_0)$ that works. The trick: replace every lower-order term by the highest power, which can only increase it.</p>
<ul>
<li>$3n + 2 \le 3n + 2n = 5n$ for $n \ge 1$, so $3n + 2 = O(n)$ with $c = 5, n_0 = 1$. (Also $3n + 2 \le 4n$ for $n \ge 2$: many pairs work.)</li>
<li>To show $f(n) \ne O(g(n))$, assume constants exist and derive a contradiction: if $n^2 \le c\,n$ for all $n \ge n_0$ then $n \le c$ for all large $n$, impossible. So $n^2 \ne O(n)$.</li>
</ul>
<div class="box formula"><p class="t">Key idea: the limit test</p>
<p>If $L = \lim_{n \to \infty} \dfrac{f(n)}{g(n)}$ exists, then</p>
<ul>
<li>$0 &lt; L &lt; \infty$: $f = \Theta(g)$;</li>
<li>$L = 0$: $f = O(g)$ (in fact $o(g)$), but not $\Omega$;</li>
<li>$L = \infty$: $f = \Omega(g)$ (in fact $\omega(g)$), but not $O$.</li>
</ul>
<p>Use L'Hopital's rule for logs and exponentials: $\lim \frac{\log n}{n} = \lim \frac{1/(n \ln 2)}{1} = 0$, so $\log n = o(n)$.</p></div>

<h3>Your slide examples, checked</h3>
<p>The slides prove an $\Omega$ bound and a $\Theta$ bound by trying values of $n$. Click through the corrected version of the $\Omega$ example.</p>
<div class="steps">
<div class="st"><b>Claim.</b> $f(n) = 2n^2 + 5$ is $\Omega(g(n))$ with $g(n) = 7n$. We need constants $c &gt; 0$, $n_0$ with $2n^2 + 5 \ge c \cdot 7n$ for <b>all</b> $n \ge n_0$.</div>
<div class="st"><b>Try $c = 1$.</b> Table: $n = 0$: 5 vs 0 (holds); $n = 1$: 7 vs 7 (holds); $n = 2$: 13 vs 14 (<span class="hl-r">fails</span>); $n = 3$: 23 vs 21 (holds); $n = 4$: 37 vs 28; $n = 5$: 55 vs 35.</div>
<div class="st"><b>Why the slide's reasoning is incomplete.</b> The slide stops at $n = 1$ ("f(n) = g(n), so f is Omega of g"). One value proves nothing, and $n = 2$ actually fails. We must find an $n_0$ after which it <i>never</i> fails.</div>
<div class="st"><b>Algebra.</b> $2n^2 + 5 - 7n = (2n - 5)(n - 1) \ge 0$ whenever $n \ge 2.5$ (both factors non-negative). So for every integer $n \ge 3$ the inequality holds.</div>
<div class="st"><b>Conclusion.</b> $c = 1$, $n_0 = 3$: $2n^2 + 5 \ge 7n$ for all $n \ge 3$, hence $2n^2 + 5 = \Omega(n)$. (It is also $\Omega(n^2)$ with $c = 2$, $n_0 = 1$, which is the tight lower bound.)</div>
</div>
<svg class="fig" viewBox="0 0 560 260" role="img" aria-label="Plot of f(n) = 2n squared + 5 and g(n) = 7n for n from 0 to 5; f dips below g between n = 1 and n = 2.5 and stays above after that">
<rect x="150" y="160" width="135" height="60" class="f-red"/>
<line x1="60" y1="220" x2="530" y2="220" stroke="currentColor" stroke-width="1.5"/>
<line x1="60" y1="220" x2="60" y2="30" stroke="currentColor" stroke-width="1.5"/>
<path d="M60,205 L82,205 L105,204 L128,202 L150,199 L172,196 L195,192 L218,187 L240,181 L262,175 L285,168 L308,160 L330,151 L352,142 L375,132 L398,121 L420,109 L442,97 L465,84 L488,70 L510,55" fill="none" class="s-blue" stroke-width="2.5"/>
<path d="M60,220 L82,215 L105,210 L128,204 L150,199 L172,194 L195,188 L218,183 L240,178 L262,173 L285,168 L308,162 L330,157 L352,152 L375,146 L398,141 L420,136 L442,131 L465,126 L488,120 L510,115" fill="none" class="s-amber" stroke-width="2.5" stroke-dasharray="6 4"/>
<line x1="330" y1="220" x2="330" y2="40" stroke="currentColor" stroke-dasharray="3 3"/>
<text x="330" y="36" text-anchor="middle" font-size="12" class="t-green">n0 = 3: holds from here on</text>
<text x="60" y="238" text-anchor="middle" font-size="11" class="t-mute">0</text><text x="150" y="238" text-anchor="middle" font-size="11" class="t-mute">1</text><text x="240" y="238" text-anchor="middle" font-size="11" class="t-mute">2</text><text x="330" y="238" text-anchor="middle" font-size="11" class="t-mute">3</text><text x="420" y="238" text-anchor="middle" font-size="11" class="t-mute">4</text><text x="510" y="238" text-anchor="middle" font-size="11" class="t-mute">5</text>
<text x="295" y="254" text-anchor="middle" font-size="12" class="t-mute">n</text>
<text x="516" y="58" font-size="12" class="t-blue">f(n)</text>
<text x="516" y="118" font-size="12" class="t-amber">7n</text>
<text x="218" y="150" text-anchor="middle" font-size="11" class="t-red">f &lt; 7n here</text>
</svg>
<p>The slide's $\Theta$ example is correct: $4n \le 4n + 3 \le 5n$ holds exactly when $n \ge 3$ (the right inequality is $3 \le n$), so $4n + 3 = \Theta(n)$ with $c_1 = 4$, $c_2 = 5$, $n_0 = 3$.</p>
<div class="tw"><table>
<tr><th class="l">Notation</th><th>Like</th><th class="l">Definition (for all $n \ge n_0$)</th><th class="l">Example true</th><th class="l">Example false</th></tr>
<tr><td class="l r">$O(g)$</td><td>$\le$</td><td class="l">$f \le c\,g$, some $c$</td><td class="l g">$5n + 3 = O(n^2)$</td><td class="l r">$n^2 = O(n)$</td></tr>
<tr><td class="l g">$\Omega(g)$</td><td>$\ge$</td><td class="l">$f \ge c\,g$, some $c$</td><td class="l g">$n^2 = \Omega(n)$</td><td class="l r">$n = \Omega(n^2)$</td></tr>
<tr><td class="l p">$\Theta(g)$</td><td>$=$</td><td class="l">$c_1 g \le f \le c_2 g$</td><td class="l g">$\frac{n(n-1)}{2} = \Theta(n^2)$</td><td class="l r">$n = \Theta(n^2)$</td></tr>
<tr><td class="l b">$o(g)$</td><td>$&lt;$</td><td class="l">$f &lt; c\,g$ for <b>every</b> $c$</td><td class="l g">$n = o(n \log n)$</td><td class="l r">$2n = o(n)$</td></tr>
<tr><td class="l y">$\omega(g)$</td><td>$&gt;$</td><td class="l">$f &gt; c\,g$ for <b>every</b> $c$</td><td class="l g">$2^n = \omega(n^3)$</td><td class="l r">$n^2 = \omega(n^2)$</td></tr>
</table></div>

<h2>4. Properties you can use without proof</h2>
<div class="tw"><table>
<tr><th class="l">Property</th><th class="l">Statement</th></tr>
<tr><td class="l">Constant factors</td><td class="l">$k \cdot f(n) = \Theta(f(n))$ for any constant $k &gt; 0$</td></tr>
<tr><td class="l">Polynomials</td><td class="l">$a_m n^m + \dots + a_1 n + a_0 = \Theta(n^m)$ if $a_m &gt; 0$</td></tr>
<tr><td class="l">Sum (max) rule</td><td class="l">$O(f) + O(g) = O(\max(f, g))$: two phases one after the other cost the larger of the two</td></tr>
<tr><td class="l">Product rule</td><td class="l">$O(f) \cdot O(g) = O(f \cdot g)$: a loop of $O(f)$ iterations whose body is $O(g)$</td></tr>
<tr><td class="l">Transitivity</td><td class="l">$f = O(g)$ and $g = O(h) \Rightarrow f = O(h)$ (same for $\Omega$, $\Theta$)</td></tr>
<tr><td class="l">Reflexivity</td><td class="l">$f = O(f)$, $f = \Omega(f)$, $f = \Theta(f)$</td></tr>
<tr><td class="l">Symmetry</td><td class="l">$f = \Theta(g) \iff g = \Theta(f)$</td></tr>
<tr><td class="l">Transpose symmetry</td><td class="l">$f = O(g) \iff g = \Omega(f)$</td></tr>
<tr><td class="l">Log base</td><td class="l">$\log_a n = \Theta(\log_b n)$, since $\log_a n = \log_b n / \log_b a$; so we just write $\log n$</td></tr>
</table></div>

<h3>The standard order of growth</h3>
<div class="box formula"><p class="t">Key idea: memorise this chain</p>
<p>$$1 &lt; \log\log n &lt; \log n &lt; \sqrt{n} &lt; n &lt; n \log n &lt; n^2 &lt; n^3 &lt; 2^n &lt; 3^n &lt; n! &lt; n^n$$</p>
<p>Names: constant, log-log, logarithmic, square-root, linear, linearithmic ($n \log n$), quadratic, cubic, exponential, factorial. Any power of $\log n$ is below any positive power of $n$ (e.g. $\log^{10} n = o(n^{0.1})$); any polynomial is below any exponential $a^n$ with $a &gt; 1$.</p></div>

<svg class="fig" viewBox="0 0 640 120" role="img" aria-label="Ladder of growth rates from constant (best) to factorial (worst)">
<rect x="5" y="30" width="62" height="40" rx="6" class="s-green f-green" stroke-width="2"/><text x="36" y="55" text-anchor="middle" font-size="12" class="t-green">1</text>
<rect x="75" y="30" width="62" height="40" rx="6" class="s-green f-green" stroke-width="2"/><text x="106" y="55" text-anchor="middle" font-size="12" class="t-green">log n</text>
<rect x="145" y="30" width="62" height="40" rx="6" class="s-teal f-teal" stroke-width="2"/><text x="176" y="55" text-anchor="middle" font-size="12" class="t-teal">sqrt n</text>
<rect x="215" y="30" width="62" height="40" rx="6" class="s-teal f-teal" stroke-width="2"/><text x="246" y="55" text-anchor="middle" font-size="12" class="t-teal">n</text>
<rect x="285" y="30" width="62" height="40" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="316" y="55" text-anchor="middle" font-size="12" class="t-blue">n log n</text>
<rect x="355" y="30" width="62" height="40" rx="6" class="s-amber f-amber" stroke-width="2"/><text x="386" y="55" text-anchor="middle" font-size="12" class="t-amber">n^2</text>
<rect x="425" y="30" width="62" height="40" rx="6" class="s-amber f-amber" stroke-width="2"/><text x="456" y="55" text-anchor="middle" font-size="12" class="t-amber">n^3</text>
<rect x="495" y="30" width="62" height="40" rx="6" class="s-red f-red" stroke-width="2"/><text x="526" y="55" text-anchor="middle" font-size="12" class="t-red">2^n</text>
<rect x="565" y="30" width="62" height="40" rx="6" class="s-red f-red" stroke-width="2"/><text x="596" y="55" text-anchor="middle" font-size="12" class="t-red">n!</text>
<text x="36" y="20" text-anchor="middle" font-size="11" class="t-green">fastest</text>
<text x="596" y="20" text-anchor="middle" font-size="11" class="t-red">slowest</text>
<text x="106" y="92" text-anchor="middle" font-size="10" class="t-mute">binary search</text>
<text x="246" y="92" text-anchor="middle" font-size="10" class="t-mute">linear search</text>
<text x="316" y="106" text-anchor="middle" font-size="10" class="t-mute">merge sort</text>
<text x="386" y="92" text-anchor="middle" font-size="10" class="t-mute">bubble sort</text>
<text x="456" y="106" text-anchor="middle" font-size="10" class="t-mute">matrix product</text>
<text x="526" y="92" text-anchor="middle" font-size="10" class="t-mute">naive fib</text>
<text x="596" y="106" text-anchor="middle" font-size="10" class="t-mute">brute-force TSP</text>
</svg>
<p>The ladder with the slide's example for each class (slide 5 "common complexity classes"). Every rung eventually dominates all rungs to its left, whatever the constants.</p>

<h2>5. Best, worst and average case</h2>
<p>For many algorithms the number of steps depends not only on $n$ but on <i>which</i> input of size $n$ arrives. Linear search for a key in $n$ elements:</p>
<ul>
<li><b>Best case</b> (minimum steps over all inputs of size $n$): the key is the first element: 1 comparison, $\Theta(1)$.</li>
<li><b>Worst case</b> (maximum steps): the key is last or absent: $n$ comparisons, $\Theta(n)$.</li>
<li><b>Average case</b> (expected steps over a probability distribution of inputs): if the key is present and equally likely to be at any of the $n$ positions, the expected number of comparisons is $$\frac{1 + 2 + \dots + n}{n} = \frac{n(n+1)/2}{n} = \frac{n + 1}{2} = \Theta(n).$$</li>
</ul>
<p>If the key is present with probability $q$ (and absent with probability $1 - q$, costing $n$ comparisons), the average is $C_{avg}(n) = q\,\frac{n+1}{2} + (1 - q)\,n$.</p>
<div class="box"><p class="t">Key idea: case versus notation</p>
<p>Best/worst/average say <b>which inputs</b> we look at; O/Omega/Theta say <b>how we bound</b> the resulting function. They are independent: "the worst-case time of insertion sort is $\Theta(n^2)$" and "the best-case time of insertion sort is $\Theta(n)$" are both precise. Saying "insertion sort is $O(n^2)$" is true for every input; "insertion sort is $\Omega(n)$" is also true for every input. The worst case is the one usually quoted because it is a guarantee.</p></div>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Prove that $3n + 2 = \Theta(n)$ by finding $c_1, c_2, n_0$.</p>
<p class="sol">Solution</p>
<ol><li>Upper bound: $3n + 2 \le 3n + n = 4n$ whenever $n \ge 2$. So $c_2 = 4$.</li>
<li>Lower bound: $3n + 2 \ge 3n$ for all $n \ge 1$. So $c_1 = 3$.</li>
<li>Both hold when $n \ge 2$: $3n \le 3n + 2 \le 4n$. Check $n = 2$: $6 \le 8 \le 8$. True.</li></ol>
<p class="ans">Answer: $c_1 = 3$, $c_2 = 4$, $n_0 = 2$, hence $3n + 2 = \Theta(n)$.</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Show that $10n^2 + 4n + 2 = O(n^2)$ and find the smallest $n_0$ that works with $c = 11$. Is it $O(n)$?</p>
<p class="sol">Solution</p>
<ol><li>With $c = 11$ we need $10n^2 + 4n + 2 \le 11n^2$, i.e. $4n + 2 \le n^2$.</li>
<li>$n = 4$: $18 \le 16$ false. $n = 5$: $22 \le 25$ true, and $n^2$ grows faster than $4n + 2$ afterwards. So $n_0 = 5$.</li>
<li>Not $O(n)$: if $10n^2 + 4n + 2 \le c\,n$ for all $n \ge n_0$, dividing by $n$ gives $10n + 4 + 2/n \le c$, which fails as $n$ grows. Contradiction.</li></ol>
<p class="ans">Answer: $10n^2 + 4n + 2 = O(n^2)$ with $c = 11, n_0 = 5$; it is not $O(n)$ (it is $\Omega(n)$, though).</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Show $\frac{1}{2}n^2 - 3n = \Theta(n^2)$.</p>
<p class="sol">Solution</p>
<ol><li>We need $c_1 n^2 \le \frac{1}{2}n^2 - 3n \le c_2 n^2$. Divide by $n^2$: $c_1 \le \frac{1}{2} - \frac{3}{n} \le c_2$.</li>
<li>Right side: $\frac{1}{2} - \frac{3}{n} \le \frac{1}{2}$ for all $n \ge 1$, so $c_2 = \frac{1}{2}$.</li>
<li>Left side: for $n \ge 7$, $\frac{1}{2} - \frac{3}{n} \ge \frac{1}{2} - \frac{3}{7} = \frac{1}{14}$, so $c_1 = \frac{1}{14}$.</li></ol>
<p class="ans">Answer: $c_1 = 1/14$, $c_2 = 1/2$, $n_0 = 7$ (the CLRS example).</p></div>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">Arrange in increasing order of growth: $n^2$, $2^n$, $n \log n$, $\log n$, $n!$, $\sqrt{n}$, $100$, $n^3$, $\log\log n$, $n$.</p>
<p class="sol">Solution</p>
<ol><li>Constants first: $100$. Then the logs: $\log\log n &lt; \log n$.</li>
<li>Powers of $n$ in increasing exponent: $\sqrt n = n^{0.5} &lt; n &lt; n\log n &lt; n^2 &lt; n^3$ ($n \log n$ sits between $n^1$ and $n^{1+\epsilon}$).</li>
<li>Then exponential and factorial: $2^n &lt; n!$ (for $n \ge 4$, $n! = 1 \cdot 2 \cdots n$ has more factors bigger than 2).</li></ol>
<p class="ans">Answer: $100,\ \log\log n,\ \log n,\ \sqrt n,\ n,\ n\log n,\ n^2,\ n^3,\ 2^n,\ n!$.</p></div>

<div class="wex"><p class="lab">Worked example 5</p>
<p class="q">Linear search on $n = 100$ elements. The key is present with probability $0.5$ and, if present, equally likely to be anywhere. Find the average number of comparisons.</p>
<p class="sol">Solution</p>
<ol><li>Present (probability 0.5): average $\frac{n+1}{2} = 50.5$ comparisons.</li>
<li>Absent (probability 0.5): all $n = 100$ elements are compared.</li>
<li>$C_{avg} = 0.5 \times 50.5 + 0.5 \times 100 = 25.25 + 50 = 75.25$.</li></ol>
<p class="ans">Answer: 75.25 comparisons on average; still $\Theta(n)$.</p></div>

<div class="wex"><p class="lab">Worked example 6 (from your class slides, corrected)</p>
<p class="q">For $f(n) = 2n^2 + 5$ and $g(n) = 7n$, find $c$ and $n_0$ showing $f(n) = \Omega(g(n))$.</p>
<p class="sol">Solution</p>
<ol><li>Take $c = 1$: we need $2n^2 - 7n + 5 \ge 0$, i.e. $(2n - 5)(n - 1) \ge 0$.</li>
<li>The roots are $n = 1$ and $n = 2.5$; the product is negative only for $1 &lt; n &lt; 2.5$, i.e. at $n = 2$ among integers.</li>
<li>So the inequality holds for every $n \ge 3$.</li></ol>
<p class="ans">Answer: $c = 1$, $n_0 = 3$. (The slide's "n = 1 works" is not enough, because $n = 2$ fails.)</p></div>

<div class="wex"><p class="lab">Worked example 7</p>
<p class="q">Prove $\log_2(n!) = \Theta(n \log n)$.</p>
<p class="sol">Solution</p>
<ol><li>Upper: $n! = 1 \cdot 2 \cdots n \le n \cdot n \cdots n = n^n$, so $\log n! \le n \log n$ for $n \ge 1$ ($c_2 = 1$).</li>
<li>Lower: the largest $n/2$ factors of $n!$ are each at least $n/2$, so $n! \ge (n/2)^{n/2}$ and $\log n! \ge \frac{n}{2}\log\frac{n}{2} = \frac{n}{2}(\log n - 1)$.</li>
<li>For $n \ge 4$, $\log_2 n - 1 \ge \frac{1}{2}\log_2 n$, so $\log n! \ge \frac{1}{4} n \log n$ ($c_1 = 1/4$, $n_0 = 4$).</li>
<li>Check $n = 10$: $\log_2 10! = 21.79$ and $10 \log_2 10 = 33.22$; indeed $8.3 \le 21.79 \le 33.22$.</li></ol>
<p class="ans">Answer: $\frac14 n \log n \le \log n! \le n \log n$ for $n \ge 4$, so $\log(n!) = \Theta(n \log n)$. This is why comparison sorting needs $\Omega(n \log n)$ comparisons (lesson m3-10).</p></div>

<div class="wex"><p class="lab">Worked example 8</p>
<p class="q">Use the limit test to compare (a) $n \log n$ and $n^{1.5}$; (b) $n^{10}$ and $2^n$; (c) $5n^2 + n$ and $n^2$.</p>
<p class="sol">Solution</p>
<ol><li>(a) $\dfrac{n \log n}{n^{1.5}} = \dfrac{\log n}{\sqrt n} \to 0$ (L'Hopital: $\dfrac{1/(n \ln 2)}{1/(2\sqrt n)} = \dfrac{2}{\sqrt n \ln 2} \to 0$). So $n \log n = o(n^{1.5})$, hence $O(n^{1.5})$.</li>
<li>(b) Apply L'Hopital 10 times: $\dfrac{n^{10}}{2^n} \to \dfrac{10!}{(\ln 2)^{10} 2^n} \to 0$. So $n^{10} = o(2^n)$: every polynomial loses to an exponential.</li>
<li>(c) $\dfrac{5n^2 + n}{n^2} = 5 + \dfrac1n \to 5$, a finite non-zero limit, so $5n^2 + n = \Theta(n^2)$.</li></ol>
<p class="ans">Answer: (a) $O$, not $\Omega$; (b) $O$, not $\Omega$; (c) $\Theta$.</p></div>

<div class="wex"><p class="lab">Worked example 9</p>
<p class="q">True or false, with reason: (a) $n^2 + 100n = \Omega(n^2)$; (b) $\sqrt{n} = O(\log^2 n)$; (c) $3^n = O(2^n)$; (d) $\max(n^2, n^3) = \Theta(n^2 + n^3)$.</p>
<p class="sol">Solution</p>
<ol><li>(a) True: $n^2 + 100n \ge n^2$ for all $n \ge 1$ ($c = 1$, $n_0 = 1$).</li>
<li>(b) False: any positive power of $n$ beats any power of $\log n$; $\sqrt n / \log^2 n \to \infty$. (At $n = 2^{16}$: $256$ vs $256$; at $n = 2^{20}$: $1024$ vs $400$.)</li>
<li>(c) False: $3^n / 2^n = 1.5^n \to \infty$. Different bases give different exponential orders.</li>
<li>(d) True: $\max(f, g) \le f + g \le 2\max(f, g)$, the sum rule.</li></ol>
<p class="ans">Answer: T, F, F, T.</p></div>

<div class="reveal"><button type="button" class="btn">Try it first: find c and n0 for 5n^2 + 3n + 2 = O(n^2)</button><div hidden><p>Replace lower terms by $n^2$: $5n^2 + 3n + 2 \le 5n^2 + 3n^2 + 2n^2 = 10n^2$ for $n \ge 1$. So $c = 10$, $n_0 = 1$. A tighter pair: $c = 6$ needs $3n + 2 \le n^2$, true from $n = 4$ ($14 \le 16$) but not at $n = 3$ ($11 \le 9$ false); so $c = 6$, $n_0 = 4$.</p></div></div>
<div class="reveal"><button type="button" class="btn">Try it first: is 2^(n+1) = O(2^n)? Is 2^(2n)?</button><div hidden><p>$2^{n+1} = 2 \cdot 2^n \le 2 \cdot 2^n$: yes, with $c = 2$. $2^{2n} = 4^n$ and $4^n / 2^n = 2^n \to \infty$: no constant $c$ works, so $2^{2n} \ne O(2^n)$.</p></div></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Thinking $O$ means "worst case" and $\Omega$ means "best case". They are bounds on a function; any case (best, worst, average) can be bounded with any of them.</li>
<li>Forgetting "for all $n \ge n_0$": showing the inequality for one value of $n$ proves nothing.</li>
<li>Letting $c$ depend on $n$ ("take $c = n$"). $c$ must be a fixed constant.</li>
<li>Writing $2^{2n} = O(2^n)$. It is false: $2^{2n} / 2^n = 2^n \to \infty$. Constants in the exponent matter; constant factors in front do not.</li>
<li>Saying $O(n^2)$ when $\Theta(n^2)$ is meant. $n = O(n^2)$ is true but loose; when asked for the tight bound, give $\Theta$.</li>
</ul></div>
<div class="box tip"><p class="t">How to write a 10-mark "prove the bound" answer</p>
<ol><li>State the definition you are using (with $c$ and $n_0$).</li>
<li>Do the upper bound by replacing lower-order terms with the top power.</li>
<li>Do the lower bound by dropping positive lower-order terms (or handling a negative one, as in $\frac12 n^2 - 3n$).</li>
<li>State the common $n_0$ (the larger of the two) and check one value numerically.</li>
<li>Sketch the graph: $f$ squeezed between $c_1 g$ and $c_2 g$ to the right of $n_0$.</li></ol></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Definition of $f = O(g)$</div><div class="bk">There exist $c &gt; 0$ and $n_0$ with $0 \le f(n) \le c\,g(n)$ for all $n \ge n_0$.</div></div>
<div class="flip"><div class="fr">Definition of $f = \Omega(g)$</div><div class="bk">There exist $c &gt; 0$ and $n_0$ with $f(n) \ge c\,g(n) \ge 0$ for all $n \ge n_0$.</div></div>
<div class="flip"><div class="fr">Definition of $f = \Theta(g)$</div><div class="bk">$c_1 g(n) \le f(n) \le c_2 g(n)$ for all $n \ge n_0$; equivalently $O$ and $\Omega$ together.</div></div>
<div class="flip"><div class="fr">Limit test: $f/g \to 5$</div><div class="bk">$f = \Theta(g)$. ($\to 0$: $f = o(g)$; $\to \infty$: $f = \omega(g)$.)</div></div>
<div class="flip"><div class="fr">Order the classes</div><div class="bk">$1 &lt; \log\log n &lt; \log n &lt; \sqrt n &lt; n &lt; n\log n &lt; n^2 &lt; n^3 &lt; 2^n &lt; n! &lt; n^n$</div></div>
<div class="flip"><div class="fr">Average comparisons, successful linear search</div><div class="bk">$(n + 1)/2$; with success probability $q$: $q\frac{n+1}{2} + (1 - q)n$.</div></div>
<div class="flip"><div class="fr">$\log(n!)$ is</div><div class="bk">$\Theta(n \log n)$.</div></div>
<div class="flip"><div class="fr">Is "Big-O = worst case" correct?</div><div class="bk">Only informally. O is an upper bound on a function; any case can be bounded by O, Omega or Theta.</div></div>
</div>`,
  quiz: [
    {q: "$f(n) = O(g(n))$ means that, for some constants $c, n_0$:", o: [String.raw`$f(n) \ge c\,g(n)$ for all $n \ge n_0$`, String.raw`$f(n) \le c\,g(n)$ for all $n \ge n_0$`, String.raw`$f(n) = c\,g(n)$ for one $n$`, String.raw`$f(n) \le g(n)$ for all $n$`], a: 1, w: "Big-O is an asymptotic upper bound: beyond n0, f never exceeds a constant multiple of g."},
    {q: "Which is true?", o: ["$n^2 = O(n)$", "$2^{n+1} = O(2^n)$", "$2^{2n} = O(2^n)$", "$n! = O(2^n)$"], a: 1, w: String.raw`$2^{n+1} = 2 \cdot 2^n$, a constant factor 2. The others grow strictly faster than the bound.`},
    {q: String.raw`$f(n) = \Theta(g(n))$ holds if and only if:`, o: ["$f = O(g)$ only", String.raw`$f = O(g)$ and $f = \Omega(g)$`, String.raw`$f = \Omega(g)$ only`, "$f = o(g)$"], a: 1, w: "Theta is a two-sided (tight) bound: both an upper and a lower bound with the same g."},
    {q: String.raw`If $\lim_{n\to\infty} f(n)/g(n) = 0$ then:`, o: [String.raw`$f = \Theta(g)$`, String.raw`$f = \Omega(g)$`, String.raw`$f = O(g)$ but not $\Omega(g)$`, "nothing can be said"], a: 2, w: "A zero limit means f grows strictly slower: f = o(g), hence O(g) and not Omega(g)."},
    {q: "The average number of comparisons of a successful linear search (key equally likely anywhere among n elements) is:", o: ["n", "n/2", "log n", "(n + 1)/2"], a: 3, w: "(1 + 2 + ... + n)/n = (n + 1)/2."},
    {q: "Which order is correct?", o: [String.raw`$\log n < \sqrt{n} < n \log n < n^2$`, String.raw`$\sqrt{n} < \log n < n < n^2$`, String.raw`$n \log n < n < n^2 < 2^n$`, "$2^n < n^3 < n!$"], a: 0, w: "log n is below any positive power of n; n log n lies between n and n squared."},
    {q: String.raw`$\log_2 n$ and $\log_{10} n$ differ by:`, o: ["a different order of growth", String.raw`a constant factor only, so both are $\Theta(\log n)$`, "a factor of n", "nothing at all"], a: 1, w: String.raw`$\log_2 n = \log_{10} n / \log_{10} 2 \approx 3.32 \log_{10} n$.`},
    {q: "The best case of an algorithm is:", o: ["the minimum number of steps over all inputs of a given size n", "the input of smallest size", "the case with Big-Omega", "always O(1)"], a: 0, w: "Best case fixes n and looks for the cheapest input of that size; it is not about small n."},
    {q: String.raw`For the slide example $f(n) = 2n^2 + 5$, $g(n) = 7n$ with $c = 1$, the smallest $n_0$ such that $f(n) \ge g(n)$ for every $n \ge n_0$ is:`, o: ["0", "1", "2", "3"], a: 3, w: "$f - g = (2n-5)(n-1)$ is negative at $n = 2$ (13 vs 14), so $n_0$ cannot be 0, 1 or 2 even though $n = 0$ and $n = 1$ happen to work; from 3 on it always holds."},
    {q: String.raw`The slide proves $4n + 3 = \Theta(n)$ with $c_1 = 4$, $c_2 = 5$. The smallest valid $n_0$ is:`, o: ["1", "2", "3", "4"], a: 2, w: String.raw`$4n + 3 \le 5n \iff n \ge 3$. At $n = 1, 2$ the upper inequality fails (7 > 5, 11 > 10); 4 works but is not the smallest.`},
    {q: String.raw`$\log_2(n!)$ is:`, o: [String.raw`$\Theta(n)$`, String.raw`$\Theta(n \log n)$`, String.raw`$\Theta(n^2)$`, String.raw`$\Theta(\log n)$`], a: 1, w: String.raw`$(n/2)^{n/2} \le n! \le n^n$; taking logs gives $\frac{n}{2}\log\frac n2 \le \log n! \le n\log n$. $\Theta(n)$ and $\Theta(\log n)$ are too small, $n^2$ too big.`},
    {q: "Which statement is FALSE?", o: ["$n^{10} = O(2^n)$", "$3^n = O(2^n)$", String.raw`$\log^5 n = O(n^{0.1})$`, String.raw`$n \log n = O(n^2)$`], a: 1, w: String.raw`$3^n/2^n = 1.5^n \to \infty$, so no constant works. The others are true: polynomial below exponential, polylog below any power of n, and n log n below n squared.`},
    {q: "$f(n) = o(g(n))$ means:", o: [String.raw`$f \le c\,g$ for some $c$`, String.raw`$f &lt; c\,g$ for every $c &gt; 0$ beyond some $n_0$`, "$f = g$", String.raw`$f \ge c\,g$ for every $c$`], a: 1, w: String.raw`Little-o is the strict version: whatever constant you choose, f is eventually below it, i.e. $f/g \to 0$. "Some c" is Big-O; "every c, f at least" is little-omega.`},
    {q: String.raw`Using the limit test, $\lim_{n\to\infty} \frac{5n^2 + n}{n^2} = 5$. Hence:`, o: ["$5n^2 + n = o(n^2)$", String.raw`$5n^2 + n = \Theta(n^2)$`, String.raw`$5n^2 + n = \omega(n^2)$`, "no conclusion"], a: 1, w: "A finite non-zero limit means the same order of growth (Theta). A zero limit would give little-o and an infinite one little-omega."},
    {q: "Your slides say Theta describes the average case. The precise statement is:", o: ["Theta is used only for average-case analysis", "Theta is a tight (two-sided) bound on a function, which may be the best, worst or average running time", "Theta means the algorithm has no worst case", "Theta is the same as Big-O"], a: 1, w: "Theta squeezes a function from both sides. Merge sort is Theta(n log n) in every case; insertion sort is Theta(n squared) in the worst case and Theta(n) in the best. It is neither restricted to average case nor equal to Big-O."},
    {q: String.raw`Two phases run one after the other: the first is $O(n \log n)$, the second $O(n^2)$. The whole algorithm is:`, o: [String.raw`$O(n^3 \log n)$`, String.raw`$O(n \log n)$`, "$O(n^2)$", "$O(n^2 + n)$ but not $O(n^2)$"], a: 2, w: "Sum rule: O(f) + O(g) = O(max(f, g)) = O(n squared). Multiplying applies only to nested code; O(n squared + n) is the same set as O(n squared)."}
  ],
  exam: [
    {q: String.raw`Define Big-O, Big-Omega and Big-Theta notations with neat graphs. Prove that $3n^2 + 4n + 5 = \Theta(n^2)$. (10 marks)`, m: 10, ans: String.raw`<p><b>Big-O:</b> $f(n) = O(g(n))$ iff there exist positive constants $c, n_0$ with $0 \le f(n) \le c\,g(n)$ for all $n \ge n_0$ (asymptotic upper bound).</p>
<p><b>Big-Omega:</b> $f(n) = \Omega(g(n))$ iff there exist positive constants $c, n_0$ with $0 \le c\,g(n) \le f(n)$ for all $n \ge n_0$ (asymptotic lower bound).</p>
<p><b>Big-Theta:</b> $f(n) = \Theta(g(n))$ iff there exist positive constants $c_1, c_2, n_0$ with $c_1 g(n) \le f(n) \le c_2 g(n)$ for all $n \ge n_0$ (tight bound).</p>
<p>Graphs: draw $f(n)$ and $c\,g(n)$ against $n$, with a vertical line at $n_0$; right of $n_0$, $f$ stays below $c\,g$ (O), above $c\,g$ ($\Omega$), or between $c_1 g$ and $c_2 g$ ($\Theta$), as in the figure of this lesson.</p>
<p><b>Proof.</b> Upper: for $n \ge 1$, $4n \le 4n^2$ and $5 \le 5n^2$, so $3n^2 + 4n + 5 \le 12n^2$. Take $c_2 = 12$.</p>
<p>Lower: $3n^2 + 4n + 5 \ge 3n^2$ for all $n \ge 1$. Take $c_1 = 3$.</p>
<p>Hence $3n^2 \le 3n^2 + 4n + 5 \le 12n^2$ for all $n \ge n_0 = 1$, so $3n^2 + 4n + 5 = \Theta(n^2)$. (Check $n = 1$: $3 \le 12 \le 12$.)</p>`},
    {q: "Explain best case, worst case and average case complexity using linear search. Derive the average number of comparisons when the key is present with probability q. (8 marks)", m: 8, ans: String.raw`<p>For a fixed input size $n$, different inputs need different numbers of steps.</p>
<ul><li><b>Best case:</b> the minimum over all inputs of size $n$. Linear search: key at position 1, one comparison, $\Theta(1)$.</li>
<li><b>Worst case:</b> the maximum. Key at position $n$ or absent: $n$ comparisons, $\Theta(n)$. It is a guarantee, so it is quoted most often.</li>
<li><b>Average case:</b> the expected number of steps over a probability distribution of inputs.</li></ul>
<p><b>Derivation.</b> Let the key be present with probability $q$, and when present be at position $i$ with probability $q/n$ for each $i = 1, \dots, n$; finding it at position $i$ costs $i$ comparisons. With probability $1 - q$ it is absent, costing $n$ comparisons.</p>
$$C_{avg}(n) = \sum_{i=1}^{n} i \cdot \frac{q}{n} + n(1 - q) = \frac{q}{n} \cdot \frac{n(n+1)}{2} + n(1-q) = \frac{q(n+1)}{2} + n(1-q).$$
<p>Special cases: $q = 1$ (always present): $(n+1)/2$. $q = 0$: $n$. For $n = 100, q = 0.5$: $25.25 + 50 = 75.25$. In all cases $C_{avg} = \Theta(n)$.</p>`},
    {q: String.raw`State whether each is true or false with justification: (a) $5n^3 + 2n = O(n^3)$ (b) $n^2 = \Omega(n^3)$ (c) $2^{n+3} = \Theta(2^n)$ (d) $\log(n!) = O(n \log n)$ (e) $n \log n = O(n^{1.5})$. (5 marks)`, m: 5, ans: String.raw`<ol><li>(a) True: $5n^3 + 2n \le 7n^3$ for $n \ge 1$.</li>
<li>(b) False: $c\,n^3 \le n^2$ means $n \le 1/c$, impossible for large $n$.</li>
<li>(c) True: $2^{n+3} = 8 \cdot 2^n$, a constant factor; $c_1 = c_2 = 8$.</li>
<li>(d) True: $\log(n!) = \log 1 + \dots + \log n \le n \log n$. (It is in fact $\Theta(n \log n)$.)</li>
<li>(e) True: $\frac{n \log n}{n^{1.5}} = \frac{\log n}{\sqrt n} \to 0$, so $n \log n = o(n^{1.5})$, hence $O(n^{1.5})$.</li></ol>`},
    {q: String.raw`Using the definitions with constants, (a) show that $2n^2 + 5 = \Omega(n)$ and find $c$, $n_0$; (b) show that $4n + 3 = \Theta(n)$; (c) show that $n^3 \ne O(n^2)$. (10 marks)`, m: 10, ans: String.raw`<p><b>(a) 4 marks.</b> Definition: $f = \Omega(g)$ if $\exists\, c &gt; 0, n_0$ with $f(n) \ge c\,g(n)$ for all $n \ge n_0$. With $g(n) = n$ and $c = 7$: $2n^2 + 5 - 7n = (2n - 5)(n - 1) \ge 0$ for $n \ge 2.5$, so $c = 7$, $n_0 = 3$. (Simpler: $2n^2 + 5 \ge n$ for all $n \ge 1$ with $c = 1$.) Table check: $n = 3$: $23 \ge 21$; $n = 4$: $37 \ge 28$.</p>
<p><b>(b) 3 marks.</b> Lower: $4n + 3 \ge 4n$ for all $n \ge 1$. Upper: $4n + 3 \le 5n \iff n \ge 3$. So $c_1 = 4$, $c_2 = 5$, $n_0 = 3$, and $4n \le 4n + 3 \le 5n$ for all $n \ge 3$.</p>
<p><b>(c) 3 marks.</b> Suppose $n^3 \le c\,n^2$ for all $n \ge n_0$. Dividing by $n^2$: $n \le c$ for all $n \ge n_0$, which fails for $n = \max(n_0, \lceil c \rceil + 1)$. Contradiction, so $n^3 \ne O(n^2)$.</p>`},
    {q: String.raw`Arrange the following in increasing order of growth and justify any three adjacent pairs: $n!$, $n \log n$, $2^n$, $\sqrt n$, $\log n$, $n^3$, $n^2$, $10^6$, $n$, $\log\log n$, $n^n$. (6 marks)`, m: 6, ans: String.raw`<p>$10^6 &lt; \log\log n &lt; \log n &lt; \sqrt n &lt; n &lt; n\log n &lt; n^2 &lt; n^3 &lt; 2^n &lt; n! &lt; n^n$.</p>
<p>Justifications (any three): $\log n / \sqrt n \to 0$ by L'Hopital; $n / (n \log n) = 1/\log n \to 0$; $n^3/2^n \to 0$ (polynomial vs exponential, L'Hopital three times); $2^n / n! = \frac{2}{1}\cdot\frac{2}{2}\cdot\frac{2}{3}\cdots\frac{2}{n} \le 2 \cdot (2/3)^{n-2} \to 0$; $n!/n^n = \frac{1}{n}\cdot\frac{2}{n}\cdots\frac{n}{n} \le \frac1n \to 0$.</p>
<p><i>Marking: 3 marks for the correct order (deduct 1 per misplaced item), 1 mark per justification.</i></p>`},
    {q: "Define little-o and little-omega notation. List any five properties of asymptotic notation (transitivity, reflexivity, symmetry, transpose symmetry, sum and product rules) with one example each. (8 marks)", m: 8, ans: String.raw`<p><b>Little-o (1.5):</b> $f = o(g)$ if for every $c &gt; 0$ there is $n_0$ with $0 \le f(n) &lt; c\,g(n)$ for all $n \ge n_0$; equivalently $f/g \to 0$. Example: $2n = o(n^2)$.</p>
<p><b>Little-omega (1.5):</b> $f = \omega(g)$ if for every $c &gt; 0$ there is $n_0$ with $f(n) &gt; c\,g(n)$; equivalently $f/g \to \infty$. Example: $n^2/2 = \omega(n)$.</p>
<p><b>Properties (5 x 1):</b></p><ul>
<li>Transitivity: $f = O(g)$, $g = O(h) \Rightarrow f = O(h)$. $n = O(n \log n)$, $n \log n = O(n^2)$, so $n = O(n^2)$.</li>
<li>Reflexivity: $f = \Theta(f)$, e.g. $n^2 = \Theta(n^2)$.</li>
<li>Symmetry: $f = \Theta(g) \iff g = \Theta(f)$; $3n + 2 = \Theta(n)$ and $n = \Theta(3n + 2)$.</li>
<li>Transpose symmetry: $f = O(g) \iff g = \Omega(f)$; $n = O(n^2)$ and $n^2 = \Omega(n)$.</li>
<li>Sum rule: $O(f) + O(g) = O(\max(f, g))$: sorting in $O(n \log n)$ then a scan in $O(n)$ is $O(n \log n)$. Product rule: $O(f) \cdot O(g) = O(fg)$: $n$ iterations of an $O(\log n)$ body is $O(n \log n)$.</li></ul>`},
    {q: String.raw`For each pair decide whether $f = O(g)$, $f = \Omega(g)$ or $f = \Theta(g)$, using the limit test: (a) $f = 100n + \log n$, $g = n + (\log n)^2$; (b) $f = \log n^2$, $g = \log n + 5$; (c) $f = n^{1/2}$, $g = (\log n)^5$; (d) $f = 2^n$, $g = 2^{n+1}$. (8 marks)`, m: 8, ans: String.raw`<ol><li>(a) $f/g = \dfrac{100 + \log n / n}{1 + \log^2 n / n} \to 100$: $f = \Theta(g)$.</li>
<li>(b) $\log n^2 = 2\log n$, so $f/g = \dfrac{2\log n}{\log n + 5} \to 2$: $f = \Theta(g)$.</li>
<li>(c) $\sqrt n / \log^5 n \to \infty$ (a power of $n$ beats a power of $\log n$): $f = \Omega(g)$ (in fact $\omega(g)$), not $O(g)$.</li>
<li>(d) $f/g = 2^n / 2^{n+1} = 1/2$: $f = \Theta(g)$.</li></ol>
<p><i>2 marks each: 1 for the limit, 1 for the conclusion.</i></p>`}
  ]
});

COURSE.lessons.push({
  id: "m3-3",
  mod: 3,
  title: "Analysing loops and recursive algorithms",
  min: 45,
  hy: true,
  html: String.raw`
<p class="lead">Most CAT questions on complexity give you a code fragment and ask for its order. This lesson gives the rules for sequences, branches and every common loop shape, and shows how to turn a recursive function into a recurrence relation.</p>

<h2>1. Rules for iterative code</h2>
<div class="box def"><p class="t">Key idea: the four composition rules</p>
<ul>
<li><b>Simple statement</b> (assignment, arithmetic, comparison, I/O of one value): $O(1)$.</li>
<li><b>Sequence</b> S1; S2: $T = T_1 + T_2$, i.e. $O(\max(T_1, T_2))$.</li>
<li><b>if (c) S1 else S2</b>: $T \le T_c + \max(T_1, T_2)$ (worst case takes the costlier branch).</li>
<li><b>Loop:</b> $T = \sum_{\text{iterations}} (\text{cost of one iteration})$; when every iteration costs the same, iterations $\times$ body.</li>
</ul></div>
<div class="box formula"><p class="t">Key idea: summations you need</p>
<p>$$\sum_{i=1}^{n} 1 = n, \qquad \sum_{i=1}^{n} i = \frac{n(n+1)}{2}, \qquad \sum_{i=1}^{n} i^2 = \frac{n(n+1)(2n+1)}{6}$$</p>
<p>$$\sum_{i=0}^{k} 2^i = 2^{k+1} - 1, \qquad \sum_{i=1}^{n} \frac{1}{i} \approx \ln n \ \ (\text{harmonic}), \qquad \sum_{i=0}^{\infty} r^i = \frac{1}{1-r}\ (0 &lt; r &lt; 1)$$</p></div>

<h2>2. The common loop shapes</h2>
<p>The table below was produced by a C program that runs each loop and counts how often the innermost statement executes (compiled with gcc and run for the values shown):</p>
<pre><code>/* A */ for (i = 0; i &lt; n; i++) c++;
/* B */ for (i = 0; i &lt; n; i++) for (j = 0; j &lt; n; j++) c++;
/* C */ for (i = 0; i &lt; n; i++) for (j = 0; j &lt; i; j++) c++;
/* D */ for (i = 1; i &lt;= n; i = i * 2) c++;
/* E */ for (i = 1; i &lt;= n; i++) for (j = 1; j &lt;= n; j = j * 2) c++;
/* F */ for (i = 1; i &lt;= n; i++) for (j = 1; j &lt;= n; j = j + i) c++;</code></pre>
<div class="tw"><table>
<tr><th>n</th><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th><th>F</th></tr>
<tr><td>8</td><td>8</td><td>64</td><td>28</td><td>4</td><td>32</td><td>24</td></tr>
<tr><td>16</td><td>16</td><td>256</td><td>120</td><td>5</td><td>80</td><td>61</td></tr>
<tr><td>100</td><td>100</td><td>10000</td><td>4950</td><td>7</td><td>700</td><td>573</td></tr>
<tr><td>1000</td><td>1000</td><td>1000000</td><td>499500</td><td>10</td><td>10000</td><td>8053</td></tr>
<tr><th>Formula</th><th>$n$</th><th>$n^2$</th><th>$\frac{n(n-1)}{2}$</th><th>$\lfloor\log_2 n\rfloor + 1$</th><th>$n(\lfloor\log_2 n\rfloor+1)$</th><th>$\sum_{i=1}^{n}\lceil n/i\rceil$</th></tr>
<tr><th>Order</th><th>$\Theta(n)$</th><th>$\Theta(n^2)$</th><th>$\Theta(n^2)$</th><th>$\Theta(\log n)$</th><th>$\Theta(n\log n)$</th><th>$\Theta(n\log n)$</th></tr>
</table></div>
<ul>
<li><b>C (dependent loops):</b> the inner loop runs $0, 1, 2, \dots, n-1$ times, total $\frac{n(n-1)}{2}$: still quadratic, just half of B.</li>
<li><b>D (multiplying loop):</b> after $k$ iterations $i = 2^k$; the loop stops when $2^k &gt; n$, i.e. after $\lfloor \log_2 n \rfloor + 1$ iterations. The same holds for <code>i = n; i &gt;= 1; i = i / 2</code>. With <code>i = i * 3</code> it is $\log_3 n$, still $\Theta(\log n)$.</li>
<li><b>F (harmonic):</b> the inner loop runs about $n/i$ times, so the total is $n(1 + \frac12 + \frac13 + \dots + \frac1n) \approx n \ln n = \Theta(n \log n)$.</li>
</ul>
<p>Two more shapes that appear in papers:</p>
<ul>
<li><code>for (i = 1; i * i &lt;= n; i++)</code> stops when $i &gt; \sqrt n$: $\Theta(\sqrt n)$ iterations.</li>
<li><code>for (i = 2; i &lt;= n; i = i * i)</code>: $i$ takes the values $2, 2^2, 2^4, 2^8, \dots, 2^{2^k}$; it stops when $2^{2^k} &gt; n$, i.e. $k &gt; \log_2 \log_2 n$: $\Theta(\log \log n)$ iterations.</li>
</ul>

<h3>Picture it: how fast does the loop variable move?</h3>
<p>The order of a single loop is just the number of values its variable takes before the condition fails. For $n = 16$:</p>
<svg class="fig" viewBox="0 0 680 215" role="img" aria-label="Values taken by the loop variable for n = 16: i++ visits 16 values, i = i*2 visits 5, i = i*i visits 3">
<text x="8" y="54" font-size="12" class="t-blue">i++</text>
<line x1="60" y1="50" x2="510" y2="50" stroke="currentColor" stroke-width="1" opacity="0.35"/>
<circle cx="60" cy="50" r="5" class="d-blue"/>
<circle cx="90" cy="50" r="5" class="d-blue"/>
<circle cx="120" cy="50" r="5" class="d-blue"/>
<circle cx="150" cy="50" r="5" class="d-blue"/>
<circle cx="180" cy="50" r="5" class="d-blue"/>
<circle cx="210" cy="50" r="5" class="d-blue"/>
<circle cx="240" cy="50" r="5" class="d-blue"/>
<circle cx="270" cy="50" r="5" class="d-blue"/>
<circle cx="300" cy="50" r="5" class="d-blue"/>
<circle cx="330" cy="50" r="5" class="d-blue"/>
<circle cx="360" cy="50" r="5" class="d-blue"/>
<circle cx="390" cy="50" r="5" class="d-blue"/>
<circle cx="420" cy="50" r="5" class="d-blue"/>
<circle cx="450" cy="50" r="5" class="d-blue"/>
<circle cx="480" cy="50" r="5" class="d-blue"/>
<circle cx="510" cy="50" r="5" class="d-blue"/>
<text x="524" y="54" font-size="12" class="t-blue">16 values: Θ(n)</text>
<text x="8" y="109" font-size="12" class="t-green">i = i*2</text>
<line x1="60" y1="105" x2="510" y2="105" stroke="currentColor" stroke-width="1" opacity="0.35"/>
<path d="M90,105 Q120.0,77 150,105" fill="none" class="s-green" stroke-width="1.5"/>
<path d="M150,105 Q210.0,77 270,105" fill="none" class="s-green" stroke-width="1.5"/>
<path d="M270,105 Q390.0,77 510,105" fill="none" class="s-green" stroke-width="1.5"/>
<circle cx="60" cy="105" r="5" class="d-green"/>
<circle cx="90" cy="105" r="5" class="d-green"/>
<circle cx="150" cy="105" r="5" class="d-green"/>
<circle cx="270" cy="105" r="5" class="d-green"/>
<circle cx="510" cy="105" r="5" class="d-green"/>
<text x="524" y="109" font-size="12" class="t-green">5 values: Θ(log n)</text>
<text x="8" y="164" font-size="12" class="t-amber">i = i*i</text>
<line x1="60" y1="160" x2="510" y2="160" stroke="currentColor" stroke-width="1" opacity="0.35"/>
<path d="M90,160 Q120.0,132 150,160" fill="none" class="s-amber" stroke-width="1.5"/>
<path d="M150,160 Q330.0,132 510,160" fill="none" class="s-amber" stroke-width="1.5"/>
<circle cx="90" cy="160" r="5" class="d-amber"/>
<circle cx="150" cy="160" r="5" class="d-amber"/>
<circle cx="510" cy="160" r="5" class="d-amber"/>
<text x="524" y="164" font-size="12" class="t-amber">3 values: Θ(log log n)</text>
<text x="60" y="200" text-anchor="middle" font-size="11" class="t-mute">1</text>
<text x="90" y="200" text-anchor="middle" font-size="11" class="t-mute">2</text>
<text x="120" y="200" text-anchor="middle" font-size="11" class="t-mute">3</text>
<text x="150" y="200" text-anchor="middle" font-size="11" class="t-mute">4</text>
<text x="180" y="200" text-anchor="middle" font-size="11" class="t-mute">5</text>
<text x="210" y="200" text-anchor="middle" font-size="11" class="t-mute">6</text>
<text x="240" y="200" text-anchor="middle" font-size="11" class="t-mute">7</text>
<text x="270" y="200" text-anchor="middle" font-size="11" class="t-mute">8</text>
<text x="300" y="200" text-anchor="middle" font-size="11" class="t-mute">9</text>
<text x="330" y="200" text-anchor="middle" font-size="11" class="t-mute">10</text>
<text x="360" y="200" text-anchor="middle" font-size="11" class="t-mute">11</text>
<text x="390" y="200" text-anchor="middle" font-size="11" class="t-mute">12</text>
<text x="420" y="200" text-anchor="middle" font-size="11" class="t-mute">13</text>
<text x="450" y="200" text-anchor="middle" font-size="11" class="t-mute">14</text>
<text x="480" y="200" text-anchor="middle" font-size="11" class="t-mute">15</text>
<text x="510" y="200" text-anchor="middle" font-size="11" class="t-mute">16</text>
</svg>
<div class="tw"><table>
<tr><th class="l">Update of the loop variable</th><th>Iterations up to n</th><th>Order</th></tr>
<tr><td class="l">i = i + 1 (or i + c)</td><td>$n$ (or $n/c$)</td><td class="r">$\Theta(n)$</td></tr>
<tr><td class="l">i = i * 2 (or i / 2, or * c)</td><td>$\lfloor\log_2 n\rfloor + 1$</td><td class="g">$\Theta(\log n)$</td></tr>
<tr><td class="l">i = i * i (start at 2)</td><td>$\lfloor\log_2\log_2 n\rfloor + 1$</td><td class="g">$\Theta(\log\log n)$</td></tr>
<tr><td class="l">condition i * i &lt;= n, i++</td><td>$\lfloor\sqrt n\rfloor$</td><td class="y">$\Theta(\sqrt n)$</td></tr>
<tr><td class="l">s = s + i, i++ (stop when s &gt; n)</td><td>about $\sqrt{2n}$</td><td class="y">$\Theta(\sqrt n)$</td></tr>
</table></div>
<div class="reveal"><button type="button" class="btn">Try it first: how many times does c++ run for n = 16?</button><div hidden>
<pre><code>for (i = n / 2; i &lt;= n; i++)
    for (j = 1; j &lt;= n; j = 2 * j)
        c++;</code></pre>
<p>The outer loop runs for $i = 8, 9, \dots, 16$: 9 times. The inner loop takes $j = 1, 2, 4, 8, 16$: 5 times, independent of $i$. Total $9 \times 5 = 45$ (the compiled program printed 45; for $n = 1000$ it printed $501 \times 10 = 5010$). In general $(\frac n2 + 1)(\lfloor\log_2 n\rfloor + 1) = \Theta(n \log n)$.</p></div></div>
<div class="tool"><p class="tt">Loop counter <span>pick a loop, type n; the tool runs the loop and compares the count with the formula</span></p>
<div class="row"><label>Loop <select data-x="pat"></select></label> <label>n <input data-x="n" type="number" value="100" min="1" style="width:110px"></label> <button class="btn" data-x="go">Count</button></div>
<div class="out" data-x="code"></div>
<div class="out" data-x="out"></div>
</div>

<h2>3. While loops and early exits</h2>
<p>For a while loop find (i) how the loop variable changes per iteration and (ii) when it stops. In <code>while (n &gt; 0) { s += n % 10; n /= 10; }</code> the number of iterations equals the number of decimal digits, $\lfloor \log_{10} n \rfloor + 1 = \Theta(\log n)$. A loop with <code>break</code> (like linear search) has different best and worst cases; analyse the worst case unless told otherwise.</p>

<h2>4. Recursive algorithms: writing the recurrence</h2>
<p>For a recursive function let $T(n)$ be its time on input size $n$. Then</p>
<div class="box formula"><p class="t">Key idea: recurrence from code</p>
<p>$$T(n) = (\text{number of recursive calls}) \times T(\text{size of each call}) + (\text{work done outside the calls})$$</p>
<p>plus a base case such as $T(0) = c$ or $T(1) = 1$. The space used by recursion is the maximum depth of the call stack times the size of one activation record.</p></div>
<div class="tw"><table>
<tr><th class="l">Algorithm</th><th class="l">Recurrence</th><th>Solution</th><th>Stack depth</th></tr>
<tr><td class="l">factorial, recursive sum, recursive linear search</td><td class="l">$T(n) = T(n-1) + c$</td><td>$\Theta(n)$</td><td>$n$</td></tr>
<tr><td class="l">recursive binary search, fast power $x^n$</td><td class="l">$T(n) = T(n/2) + c$</td><td>$\Theta(\log n)$</td><td>$\log n$</td></tr>
<tr><td class="l">Towers of Hanoi</td><td class="l">$T(n) = 2T(n-1) + 1$</td><td>$2^n - 1$</td><td>$n$</td></tr>
<tr><td class="l">naive Fibonacci</td><td class="l">$T(n) = T(n-1) + T(n-2) + c$</td><td>$\Theta(\phi^n) \subseteq O(2^n)$</td><td>$n$</td></tr>
<tr><td class="l">merge sort</td><td class="l">$T(n) = 2T(n/2) + cn$</td><td>$\Theta(n \log n)$</td><td>$\log n$</td></tr>
<tr><td class="l">selection sort written recursively</td><td class="l">$T(n) = T(n-1) + cn$</td><td>$\Theta(n^2)$</td><td>$n$</td></tr>
</table></div>
<p>($\phi = \frac{1+\sqrt5}{2} \approx 1.618$.) How to solve these is lesson m3-4; here we only set them up and check them by counting.</p>

<pre><code>long power_slow(long x, int n) {     /* T(n) = T(n-1) + c */
    if (n == 0) return 1;
    return x * power_slow(x, n - 1);
}

long power_fast(long x, int n) {     /* T(n) = T(n/2) + c */
    long h;
    if (n == 0) return 1;
    h = power_fast(x, n / 2);        /* ONE recursive call, reused */
    if (n % 2 == 0) return h * h;
    return x * h * h;
}</code></pre>
<p>With a call counter added, the compiled program printed:</p>
<pre><code>power_slow(2,30) = 1073741824, calls = 31
power_fast(2,30) = 1073741824, calls = 6
power_fast(3,13) = 1594323, calls = 5</code></pre>
<p>power_fast halves $n$ each time: $30 \to 15 \to 7 \to 3 \to 1 \to 0$ is 6 calls, i.e. about $\log_2 n + 2$. If you write <code>return power_fast(x, n/2) * power_fast(x, n/2);</code> instead (two calls), the recurrence becomes $T(n) = 2T(n/2) + c = \Theta(n)$ and all the gain is lost.</p>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Find the time complexity:</p>
<pre><code>for (i = 1; i &lt;= n; i++)
    for (j = 1; j &lt;= i; j++)
        for (k = 1; k &lt;= 100; k++)
            x++;</code></pre>
<p class="sol">Solution</p>
<ol><li>The k-loop always runs 100 times: a constant.</li>
<li>For a given i the j-loop runs i times, so x++ runs $100i$ times.</li>
<li>Total $= \sum_{i=1}^{n} 100 i = 100 \cdot \frac{n(n+1)}{2} = 50n^2 + 50n$.</li></ol>
<p class="ans">Answer: $50n(n+1)$ executions of x++, so $\Theta(n^2)$. A loop with a fixed bound (100) does not change the order.</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Find the complexity:</p>
<pre><code>for (i = n; i &gt;= 1; i = i / 2)
    for (j = 1; j &lt;= i; j++)
        x++;</code></pre>
<p class="sol">Solution</p>
<ol><li>The outer loop takes $i = n, n/2, n/4, \dots, 1$; the inner loop runs $i$ times for each.</li>
<li>Total $= n + \frac n2 + \frac n4 + \dots + 1 \le n\left(1 + \frac12 + \frac14 + \dots\right) = 2n$.</li>
<li>It is also at least $n$ (the first term alone).</li></ol>
<p class="ans">Answer: $\Theta(n)$, not $\Theta(n \log n)$: the inner work shrinks geometrically. (For $n = 16$: $16 + 8 + 4 + 2 + 1 = 31$.)</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Find the complexity:</p>
<pre><code>i = 1; s = 1;
while (s &lt;= n) {
    i++;
    s = s + i;
}</code></pre>
<p class="sol">Solution</p>
<ol><li>After $k$ iterations $s = 1 + 2 + 3 + \dots + (k+1) = \frac{(k+1)(k+2)}{2}$.</li>
<li>The loop stops when $s &gt; n$, i.e. when roughly $k^2/2 &gt; n$, i.e. $k &gt; \sqrt{2n}$.</li></ol>
<p class="ans">Answer: about $\sqrt{2n}$ iterations: $\Theta(\sqrt n)$.</p></div>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">Write the recurrence for the number of calls made by naive recursive fib(n) and check it against the program output fib(10): calls = 177, fib(20): calls = 21891.</p>
<p class="sol">Solution</p>
<ol><li>fib(n) makes one call itself plus the calls of fib(n-1) and fib(n-2): $C(n) = C(n-1) + C(n-2) + 1$, $C(0) = C(1) = 1$.</li>
<li>Adding 1 to both sides: $C(n) + 1 = (C(n-1) + 1) + (C(n-2) + 1)$, the Fibonacci rule, with $C(0)+1 = C(1)+1 = 2$. So $C(n) + 1 = 2F(n+1)$, i.e. $C(n) = 2F(n+1) - 1$.</li>
<li>$n = 10$: $F(11) = 89$, $2 \times 89 - 1 = 177$. $n = 20$: $F(21) = 10946$, $2 \times 10946 - 1 = 21891$. Both match the compiled output.</li></ol>
<p class="ans">Answer: $C(n) = 2F(n+1) - 1 = \Theta(\phi^n)$, exponential, because the same subproblems are recomputed again and again. A simple loop computes fib(n) in $\Theta(n)$.</p></div>

<div class="wex"><p class="lab">Worked example 5</p>
<p class="q">Count exactly how many times x++ runs, and give the order:</p>
<pre><code>for (i = 1; i &lt;= n; i++)
    for (j = 1; j &lt;= i; j++)
        for (k = 1; k &lt;= j; k++)
            x++;</code></pre>
<p class="sol">Solution</p>
<ol><li>For fixed $i$ and $j$ the k-loop runs $j$ times.</li>
<li>For fixed $i$: $\sum_{j=1}^{i} j = \frac{i(i+1)}{2}$.</li>
<li>Total $= \sum_{i=1}^{n} \frac{i(i+1)}{2} = \frac12\left(\frac{n(n+1)(2n+1)}{6} + \frac{n(n+1)}{2}\right) = \frac{n(n+1)(n+2)}{6}$.</li>
<li>Check: $n = 16$ gives $\frac{16 \cdot 17 \cdot 18}{6} = 816$ and $n = 100$ gives $171700$, exactly what the compiled C program printed.</li></ol>
<p class="ans">Answer: $\frac{n(n+1)(n+2)}{6} = \binom{n+2}{3}$ executions, $\Theta(n^3)$ (about $n^3/6$).</p></div>

<div class="wex"><p class="lab">Worked example 6</p>
<p class="q">Find the order of <code>for (i = 2; i &lt;= n; i = i * i) x++;</code> and the exact count for $n = 16$ and $n = 256$.</p>
<p class="sol">Solution</p>
<ol><li>The values of $i$ are $2, 4, 16, 256, 65536, \dots$, i.e. $i = 2^{2^k}$ after $k$ iterations.</li>
<li>The loop runs while $2^{2^k} \le n$, i.e. $2^k \le \log_2 n$, i.e. $k \le \log_2 \log_2 n$.</li>
<li>Count $= \lfloor \log_2 \log_2 n \rfloor + 1$. $n = 16$: $\log_2\log_2 16 = 2$, count 3 ($i = 2, 4, 16$). $n = 256$: $\log_2 \log_2 256 = 3$, count 4.</li></ol>
<p class="ans">Answer: $\Theta(\log \log n)$; 3 and 4 iterations (matches the program).</p></div>

<div class="wex"><p class="lab">Worked example 7</p>
<p class="q">Write and solve the recurrence for the work done (number of x++) by:</p>
<pre><code>void g(int n) {
    int i;
    if (n &lt;= 1) return;
    for (i = 0; i &lt; n; i++) x++;
    g(n / 2);
    g(n / 2);
}</code></pre>
<p class="sol">Solution</p>
<ol><li>Two recursive calls on $n/2$ plus a loop of $n$: $T(n) = 2T(n/2) + n$, $T(1) = 0$.</li>
<li>Unroll for $n = 2^k$: $T(n) = n + 2 \cdot \frac n2 + 4 \cdot \frac n4 + \dots$ ($k$ levels) $= n \log_2 n$.</li>
<li>Check: $g(16)$ did $16 \times 4 = 64$ increments and $g(1024)$ did $1024 \times 10 = 10240$ (compiled program). Number of calls $= 2n - 1$: 31 and 2047.</li></ol>
<p class="ans">Answer: $\Theta(n \log n)$ time, the merge-sort recurrence. Stack depth $\log_2 n + 1$, so $\Theta(\log n)$ extra space.</p></div>

<h3>Picture it: why naive recursion explodes</h3>
<svg class="fig" viewBox="0 0 680 280" role="img" aria-label="Call tree of naive fib(5): 15 calls; fib(3) is computed twice and fib(2) three times">
<line x1="410" y1="43" x2="244" y2="69" stroke="currentColor" stroke-width="1.2" opacity="0.6"/>
<line x1="244" y1="95" x2="147" y2="121" stroke="currentColor" stroke-width="1.2" opacity="0.6"/>
<line x1="147" y1="147" x2="83" y2="173" stroke="currentColor" stroke-width="1.2" opacity="0.6"/>
<line x1="83" y1="199" x2="40" y2="225" stroke="currentColor" stroke-width="1.2" opacity="0.6"/>
<line x1="83" y1="199" x2="126" y2="225" stroke="currentColor" stroke-width="1.2" opacity="0.6"/>
<line x1="147" y1="147" x2="211" y2="173" stroke="currentColor" stroke-width="1.2" opacity="0.6"/>
<line x1="244" y1="95" x2="340" y2="121" stroke="currentColor" stroke-width="1.2" opacity="0.6"/>
<line x1="340" y1="147" x2="297" y2="173" stroke="currentColor" stroke-width="1.2" opacity="0.6"/>
<line x1="340" y1="147" x2="383" y2="173" stroke="currentColor" stroke-width="1.2" opacity="0.6"/>
<line x1="410" y1="43" x2="576" y2="69" stroke="currentColor" stroke-width="1.2" opacity="0.6"/>
<line x1="576" y1="95" x2="511" y2="121" stroke="currentColor" stroke-width="1.2" opacity="0.6"/>
<line x1="511" y1="147" x2="469" y2="173" stroke="currentColor" stroke-width="1.2" opacity="0.6"/>
<line x1="511" y1="147" x2="554" y2="173" stroke="currentColor" stroke-width="1.2" opacity="0.6"/>
<line x1="576" y1="95" x2="640" y2="121" stroke="currentColor" stroke-width="1.2" opacity="0.6"/>
<rect x="19" y="225" width="42" height="26" rx="13" class="s-green f-green" stroke-width="1.8"/>
<text x="40" y="242" text-anchor="middle" font-size="12" class="t-green">f(1)</text>
<rect x="105" y="225" width="42" height="26" rx="13" class="s-gray f-gray" stroke-width="1.8"/>
<text x="126" y="242" text-anchor="middle" font-size="12" class="t-gray">f(0)</text>
<rect x="62" y="173" width="42" height="26" rx="13" class="s-red f-red" stroke-width="1.8"/>
<text x="83" y="190" text-anchor="middle" font-size="12" class="t-red">f(2)</text>
<rect x="190" y="173" width="42" height="26" rx="13" class="s-green f-green" stroke-width="1.8"/>
<text x="211" y="190" text-anchor="middle" font-size="12" class="t-green">f(1)</text>
<rect x="126" y="121" width="42" height="26" rx="13" class="s-amber f-amber" stroke-width="1.8"/>
<text x="147" y="138" text-anchor="middle" font-size="12" class="t-amber">f(3)</text>
<rect x="276" y="173" width="42" height="26" rx="13" class="s-green f-green" stroke-width="1.8"/>
<text x="297" y="190" text-anchor="middle" font-size="12" class="t-green">f(1)</text>
<rect x="362" y="173" width="42" height="26" rx="13" class="s-gray f-gray" stroke-width="1.8"/>
<text x="383" y="190" text-anchor="middle" font-size="12" class="t-gray">f(0)</text>
<rect x="319" y="121" width="42" height="26" rx="13" class="s-red f-red" stroke-width="1.8"/>
<text x="340" y="138" text-anchor="middle" font-size="12" class="t-red">f(2)</text>
<rect x="223" y="69" width="42" height="26" rx="13" class="s-blue f-blue" stroke-width="1.8"/>
<text x="244" y="86" text-anchor="middle" font-size="12" class="t-blue">f(4)</text>
<rect x="448" y="173" width="42" height="26" rx="13" class="s-green f-green" stroke-width="1.8"/>
<text x="469" y="190" text-anchor="middle" font-size="12" class="t-green">f(1)</text>
<rect x="533" y="173" width="42" height="26" rx="13" class="s-gray f-gray" stroke-width="1.8"/>
<text x="554" y="190" text-anchor="middle" font-size="12" class="t-gray">f(0)</text>
<rect x="490" y="121" width="42" height="26" rx="13" class="s-red f-red" stroke-width="1.8"/>
<text x="511" y="138" text-anchor="middle" font-size="12" class="t-red">f(2)</text>
<rect x="619" y="121" width="42" height="26" rx="13" class="s-green f-green" stroke-width="1.8"/>
<text x="640" y="138" text-anchor="middle" font-size="12" class="t-green">f(1)</text>
<rect x="555" y="69" width="42" height="26" rx="13" class="s-amber f-amber" stroke-width="1.8"/>
<text x="576" y="86" text-anchor="middle" font-size="12" class="t-amber">f(3)</text>
<rect x="389" y="17" width="42" height="26" rx="13" class="s-blue f-blue" stroke-width="1.8"/>
<text x="410" y="34" text-anchor="middle" font-size="12" class="t-blue">f(5)</text>
<text x="676" y="272" text-anchor="end" font-size="12" class="t-mute">15 calls = 2F(6) - 1; f(3) twice, f(2) three times</text>
</svg>
<p>Each node is one call. The same subproblem is solved many times (colours mark repeats), so the number of calls grows like $\phi^n \approx 1.618^n$. Storing each answer once (memoization, Module 5) brings it down to $\Theta(n)$.</p>

<h3>Step through: power_fast(3, 13)</h3>
<div class="steps">
<div class="st"><b>Call 1:</b> power_fast(3, 13). $n = 13 \ne 0$, so it calls power_fast(3, 6) and waits.</div>
<div class="st"><b>Call 2:</b> power_fast(3, 6) calls power_fast(3, 3). <b>Call 3:</b> power_fast(3, 3) calls power_fast(3, 1). <b>Call 4:</b> power_fast(3, 1) calls power_fast(3, 0).</div>
<div class="st"><b>Call 5:</b> power_fast(3, 0) hits the base case and returns 1. The stack is 5 frames deep at this moment: the space cost $\Theta(\log n)$.</div>
<div class="st">Back in $n = 1$: $h = 1$, $n$ is odd, return $3 \times 1 \times 1 = 3$.</div>
<div class="st">Back in $n = 3$: $h = 3$, odd, return $3 \times 3 \times 3 = 27$. Back in $n = 6$: $h = 27$, even, return $27 \times 27 = 729$.</div>
<div class="st">Back in $n = 13$: $h = 729$, odd, return $3 \times 729 \times 729 = 1594323 = 3^{13}$. Total 5 calls ($\lfloor\log_2 13\rfloor + 2$). The two-call version printed 31 calls for the same input: $T(n) = 2T(n/2) + c$ is linear.</div>
</div>

<div class="box tip"><p class="t">Exam tip: a 3-line method for any fragment</p>
<ol><li>Write how the loop variable changes and when the loop stops (that gives the iteration count of each loop).</li>
<li>If an inner bound depends on the outer variable, write a summation; otherwise multiply.</li>
<li>Simplify with the formula box, keep the dominant term, and state the answer with $\Theta$. Checking one small $n$ by hand earns credibility.</li></ol></div>
<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Multiplying loop bounds blindly: two nested loops are not always $n^2$ (example 2 is $\Theta(n)$; loop E is $n \log n$). Look at how each loop variable changes.</li>
<li>Treating a loop with a constant bound (for k = 1 to 100) as $O(n)$. It is $O(1)$.</li>
<li>Writing $T(n) = T(n/2) + c$ for code that calls itself twice on halves. Count the calls: two calls give $2T(n/2)$.</li>
<li>Forgetting the base case of a recurrence; without it the recurrence does not define $T$.</li>
<li>Calling <code>i = i * 2</code> loops $O(n/2)$. Halving the range each time gives $\log n$, not $n/2$.</li>
</ul></div>
<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">for (i = 1; i &lt;= n; i *= 2)</div><div class="bk">$\lfloor\log_2 n\rfloor + 1$ iterations: $\Theta(\log n)$</div></div>
<div class="flip"><div class="fr">for i = 0..n-1, for j = 0..i-1</div><div class="bk">$n(n-1)/2$: $\Theta(n^2)$</div></div>
<div class="flip"><div class="fr">for i = 1..n, for (j = 1; j &lt;= n; j += i)</div><div class="bk">harmonic: $n(1 + \frac12 + \dots + \frac1n) \approx n\ln n$: $\Theta(n \log n)$</div></div>
<div class="flip"><div class="fr">for (i = n; i &gt;= 1; i /= 2) for j = 1..i</div><div class="bk">$n + n/2 + n/4 + \dots \le 2n$: $\Theta(n)$</div></div>
<div class="flip"><div class="fr">for (i = 2; i &lt;= n; i = i * i)</div><div class="bk">$\Theta(\log\log n)$</div></div>
<div class="flip"><div class="fr">Recurrence of a function with one call on n - 1 and O(1) other work</div><div class="bk">$T(n) = T(n-1) + c = \Theta(n)$; stack depth $n$</div></div>
<div class="flip"><div class="fr">Recurrence of power_fast (one call on n/2)</div><div class="bk">$T(n) = T(n/2) + c = \Theta(\log n)$</div></div>
<div class="flip"><div class="fr">Calls made by naive fib(n)</div><div class="bk">$C(n) = 2F(n+1) - 1$; fib(10) makes 177 calls: exponential</div></div>
</div>`,
  quiz: [
    {q: "for (i = 1; i <= n; i = i * 3) x++;  How many times does x++ run (order)?", o: [String.raw`$\Theta(n)$`, String.raw`$\Theta(n/3)$`, String.raw`$\Theta(\log n)$`, String.raw`$\Theta(\sqrt n)$`], a: 2, w: String.raw`i takes 1, 3, 9, ...; it exceeds n after $\lfloor \log_3 n \rfloor + 1$ steps, which is $\Theta(\log n)$.`},
    {q: "for (i = 0; i < n; i++) for (j = 0; j < i; j++) x++;  The exact number of increments is:", o: ["$n^2$", "$n(n+1)/2$", "$n(n-1)/2$", String.raw`$n \log n$`], a: 2, w: "0 + 1 + ... + (n - 1) = n(n - 1)/2 (for n = 8 the program printed 28)."},
    {q: "for (i = 1; i * i <= n; i++) x++;  is:", o: [String.raw`$\Theta(\sqrt n)$`, String.raw`$\Theta(\log n)$`, String.raw`$\Theta(n)$`, String.raw`$\Theta(n^2)$`], a: 0, w: String.raw`The loop runs while $i \le \sqrt n$.`},
    {q: "A recursive function calls itself once on n - 1 and does constant other work. Its recurrence is:", o: ["T(n) = T(n/2) + c", "T(n) = 2T(n - 1) + c", "T(n) = T(n - 1) + c", "T(n) = T(n - 1) + n"], a: 2, w: "One call of size n - 1 plus constant work: T(n) = T(n - 1) + c, which solves to Theta(n)."},
    {q: "The Towers of Hanoi recurrence T(n) = 2T(n - 1) + 1 with T(1) = 1 gives T(10) =", o: ["20", "1023", "100", "1024"], a: 1, w: "$T(n) = 2^n - 1$; the program counted 1023 moves for n = 10."},
    {q: "for (i = n; i >= 1; i = i / 2) for (j = 1; j <= i; j++) x++;  is:", o: [String.raw`$\Theta(\log n)$`, String.raw`$\Theta(n)$`, String.raw`$\Theta(n \log n)$`, String.raw`$\Theta(n^2)$`], a: 1, w: "n + n/2 + n/4 + ... is at most 2n: a geometric series."},
    {q: "What is the auxiliary space of recursive binary search on n elements?", o: [String.raw`$O(\log n)$`, "$O(1)$", "$O(n)$", String.raw`$O(n \log n)$`], a: 0, w: "Each call halves the range, so at most about log n calls are pending on the stack."},
    {q: "for (i = 1; i &lt;= n; i++) for (j = 1; j &lt;= i; j++) for (k = 1; k &lt;= j; k++) x++;  For n = 16 the count is:", o: ["816", "4096", "680", "136"], a: 0, w: "The count is n(n+1)(n+2)/6 = 16·17·18/6 = 816. 4096 = 16^3 ignores the dependence; 680 = C(16,3) uses the wrong limits; 136 = 16·17/2 is only the two outer loops."},
    {q: "for (i = 2; i &lt;= n; i = i * i) x++;  is", o: ["Θ(log log n)", "Θ(log n)", "Θ(√n)", "Θ(n / 2)"], a: 0, w: "i takes 2, 4, 16, 256, ...: the exponent doubles each time, so the count is about log2(log2 n). Θ(log n) is the doubling loop i = i*2; √n is the i*i &lt;= n condition."},
    {q: "while (n &gt; 1) n = n / 3;  runs how many times for n = 100?", o: ["4", "33", "5", "6"], a: 0, w: "100 → 33 → 11 → 3 → 1: four divisions, floor(log3 100) = 4. 33 is n/3; 5 and 6 count an extra iteration."},
    {q: "int f(int n){ if (n &lt;= 1) return 1; return f(n/2) + f(n/2); }  The recurrence and order are:", o: ["T(n) = 2T(n/2) + c, Θ(n)", "T(n) = T(n/2) + c, Θ(log n)", "T(n) = 2T(n/2) + n, Θ(n log n)", "T(n) = 2T(n - 1) + c, Θ(2^n)"], a: 0, w: "Two calls on n/2 with constant extra work: 1 + 2 + 4 + ... + n ≈ 2n calls, Θ(n). One call would give log n; the n log n form needs a linear loop; 2T(n-1) needs calls on n - 1."},
    {q: "The auxiliary (stack) space of recursive factorial(n) is:", o: ["Θ(n)", "Θ(1)", "Θ(log n)", "Θ(n^2)"], a: 0, w: "The calls factorial(n), factorial(n-1), ..., factorial(0) are all on the stack at once: n + 1 frames. Θ(1) is the iterative version; log n is binary search."},
    {q: "for (i = 0; i &lt; n; i++) { for (j = 0; j &lt; n; j++) { if (j == i) break; x++; } }  is:", o: ["Θ(n^2), exactly n(n-1)/2 increments", "Θ(n), because of the break", "Θ(n log n)", "Θ(1)"], a: 0, w: "For a given i the inner loop increments for j = 0..i-1 then breaks: i increments, total 0 + 1 + ... + (n-1) = n(n-1)/2 (program: 4950 for n = 100). A break only shortens the inner loop; it does not remove it."},
    {q: "Which change turns power_fast (T(n) = T(n/2) + c) into a linear-time function?", o: ["Replacing h = power_fast(x, n/2) and h*h by two calls power_fast(x, n/2) * power_fast(x, n/2)", "Using long instead of int", "Testing n % 2 before the call", "Making the base case n == 1"], a: 0, w: "Two calls give T(n) = 2T(n/2) + c = Θ(n): 31 calls instead of 5 for n = 13. Data type, the order of tests or the base case change only constants."},
    {q: "for (i = 1; i &lt;= n; i++) for (j = 1; j &lt;= 100; j++) x++;  is", o: ["Θ(n)", "Θ(n^2)", "Θ(100n^2)", "Θ(n log n)"], a: 0, w: "The inner bound is a constant 100, so the total is 100n = Θ(n). Treating a constant loop as n gives the wrong n^2."}
  ],
  exam: [
    {q: "Find the time complexity of each fragment, showing the summation: (a) for(i=1;i<=n;i++) for(j=1;j<=n;j*=2) x++; (b) for(i=1;i<=n;i++) for(j=1;j<=n;j+=i) x++; (c) for(i=2;i<=n;i=i*i) x++; (9 marks)", m: 9, ans: String.raw`<p><b>(a)</b> The inner loop doubles j: it runs $\lfloor \log_2 n \rfloor + 1$ times for every i. Total $n(\lfloor \log_2 n \rfloor + 1) = \Theta(n \log n)$. (For $n = 8$: $8 \times 4 = 32$, as counted by the program.)</p>
<p><b>(b)</b> For a given i, j takes $1, 1+i, 1+2i, \dots$: $\lceil n/i \rceil$ values. Total $\sum_{i=1}^{n} \lceil n/i \rceil \approx n \sum_{i=1}^{n} \frac1i \approx n \ln n = \Theta(n \log n)$. (For $n = 1000$ the program counted 8053, and $1000 \ln 1000 \approx 6908$ plus the rounding-up terms.)</p>
<p><b>(c)</b> i takes $2, 4, 16, 256, \dots$, i.e. $2^{2^k}$ after $k$ steps. The loop runs while $2^{2^k} \le n \iff 2^k \le \log_2 n \iff k \le \log_2 \log_2 n$. So it runs $\lfloor \log_2 \log_2 n \rfloor + 1$ times: $\Theta(\log \log n)$.</p>`},
    {q: "Write a recursive C function that computes x^n in O(log n) time. Give its recurrence relation, solve it, and explain why calling the function twice on n/2 destroys the gain. (7 marks)", m: 7, ans: String.raw`<pre><code>long power_fast(long x, int n) {
    long h;
    if (n == 0) return 1;            /* base case: x^0 = 1 */
    h = power_fast(x, n / 2);        /* one call on half the exponent */
    if (n % 2 == 0) return h * h;    /* x^n = (x^(n/2))^2       */
    return x * h * h;                /* odd n: one extra factor */
}</code></pre>
<p><b>Recurrence:</b> one call of size $n/2$ plus constant work: $T(n) = T(n/2) + c$, $T(0) = c$. Unrolling: $T(n) = T(n/2^k) + kc$; after $k = \lfloor\log_2 n\rfloor + 1$ halvings $n$ reaches 0, so $T(n) = \Theta(\log n)$. Compiled test: power_fast(2, 30) = 1073741824 with 6 calls; the linear version made 31 calls.</p>
<p><b>Two calls:</b> <code>return power_fast(x, n/2) * power_fast(x, n/2);</code> gives $T(n) = 2T(n/2) + c$, whose recursion tree has $1 + 2 + 4 + \dots + n \approx 2n$ nodes, i.e. $\Theta(n)$: the same as the simple loop. Storing the half result in h is what makes it logarithmic. Stack space: $\Theta(\log n)$.</p>`},
    {q: "Analyse the following function: give its recurrence for time and its space complexity. int f(int n) { if (n <= 1) return 1; return f(n-1) + f(n-1); } (5 marks)", m: 5, ans: String.raw`<p><b>Time:</b> two calls of size $n - 1$ plus constant work: $T(n) = 2T(n-1) + c$, $T(1) = c$.</p>
<p>Unroll: $T(n) = 2T(n-1) + c = 4T(n-2) + 2c + c = \dots = 2^{n-1}T(1) + c(2^{n-2} + \dots + 2 + 1) = c(2^{n} - 1)$. So $T(n) = \Theta(2^n)$.</p>
<p><b>Space:</b> the calls are made one after the other, not at the same time. The deepest chain is f(n), f(n-1), ..., f(1): $n$ activation records, so the space is $\Theta(n)$ even though the time is exponential. (The function returns $2^{n-1}$; computing it as <code>2 * f(n-1)</code> would make the time $\Theta(n)$.)</p>`},
    {q: "Find the exact number of times x++ executes and the order of growth for: for (i=1;i<=n;i++) for (j=1;j<=i;j++) for (k=1;k<=j;k++) x++; Verify your formula for n = 3 by listing the (i, j, k) triples. (6 marks)", m: 6, ans: String.raw`<p><b>Summation (3 marks).</b> $\sum_{i=1}^{n}\sum_{j=1}^{i}\sum_{k=1}^{j} 1 = \sum_{i=1}^{n}\sum_{j=1}^{i} j = \sum_{i=1}^{n}\frac{i(i+1)}{2} = \frac12\left[\frac{n(n+1)(2n+1)}{6} + \frac{n(n+1)}{2}\right] = \frac{n(n+1)(n+2)}{6}$.</p>
<p><b>Order (1 mark).</b> $\frac{n^3}{6} + \frac{n^2}{2} + \frac{n}{3} = \Theta(n^3)$.</p>
<p><b>Check for n = 3 (2 marks).</b> Triples with $1 \le k \le j \le i \le 3$: (1,1,1); (2,1,1), (2,2,1), (2,2,2); (3,1,1), (3,2,1), (3,2,2), (3,3,1), (3,3,2), (3,3,3). That is $1 + 3 + 6 = 10 = \frac{3 \cdot 4 \cdot 5}{6}$. (The compiled program printed 816 for $n = 16$ and 171700 for $n = 100$, both equal to the formula.)</p>`},
    {q: "Give the time complexity of each fragment with a one-line justification: (a) for(i=n/2;i<=n;i++) for(j=1;j<=n;j=2*j) x++; (b) for(i=2;i<=n;i=i*i) x++; (c) i=1; s=1; while(s<=n){ i++; s=s+i; } (d) for(i=n;i>=1;i=i/2) for(j=1;j<=i;j++) x++; (e) while(n>1) n=n/3; (10 marks)", m: 10, ans: String.raw`<ol><li>(a) outer $\frac n2 + 1$ iterations, inner $\lfloor\log_2 n\rfloor + 1$ independent of $i$: product $\Theta(n \log n)$ (45 for $n = 16$).</li>
<li>(b) $i = 2^{2^k}$; stops when $2^k &gt; \log_2 n$: $\Theta(\log\log n)$.</li>
<li>(c) after $k$ iterations $s = \frac{(k+1)(k+2)}{2}$; stops when $s &gt; n$, $k \approx \sqrt{2n}$: $\Theta(\sqrt n)$.</li>
<li>(d) inner work $n + \frac n2 + \frac n4 + \dots + 1 &lt; 2n$: $\Theta(n)$, not $n\log n$.</li>
<li>(e) $n$ is divided by 3 each time: $\lfloor\log_3 n\rfloor$ iterations, $\Theta(\log n)$ (4 for $n = 100$).</li></ol>
<p><i>2 marks each: 1 for the count, 1 for the order.</i></p>`},
    {q: "Write a recursive C function to find the sum of the elements of an array of n integers. Write the recurrence for its time, solve it by back substitution, and state its space complexity. Compare with an iterative version. (7 marks)", m: 7, ans: String.raw`<pre><code>int rsum(int a[], int n) {
    if (n == 0) return 0;            /* base case */
    return rsum(a, n - 1) + a[n - 1];
}</code></pre>
<p><b>Recurrence (2 marks).</b> $T(0) = c_0$, $T(n) = T(n-1) + c$ for $n \ge 1$.</p>
<p><b>Back substitution (2 marks).</b> $T(n) = T(n-1) + c = T(n-2) + 2c = \dots = T(n-k) + kc$. With $k = n$: $T(n) = c_0 + nc = \Theta(n)$.</p>
<p><b>Space (1 mark).</b> $n + 1$ activation records are on the stack at the deepest point: $\Theta(n)$ auxiliary space.</p>
<p><b>Comparison (2 marks).</b> The iterative loop <code>for (i = 0; i &lt; n; i++) s += a[i];</code> is also $\Theta(n)$ time but uses $\Theta(1)$ extra space and has no call overhead; for very large $n$ the recursive one can overflow the stack.</p>`},
    {q: "Draw the recursion tree of naive fib(5). Count the calls, show which subproblems are repeated, and derive a formula for the number of calls C(n). Hence explain why the time is exponential and how it can be reduced. (8 marks)", m: 8, ans: String.raw`<p><b>Tree (3 marks).</b> f(5) calls f(4) and f(3); f(4) calls f(3) and f(2); each f(3) calls f(2) and f(1); each f(2) calls f(1) and f(0). Total nodes: 1 f(5), 1 f(4), 2 f(3), 3 f(2), 5 f(1), 3 f(0) = <b>15 calls</b> (the program printed 15).</p>
<p><b>Repeats (1 mark).</b> f(3) is computed twice and f(2) three times although each has a single value.</p>
<p><b>Formula (3 marks).</b> $C(0) = C(1) = 1$, $C(n) = C(n-1) + C(n-2) + 1$. Adding 1: $C(n) + 1$ satisfies the Fibonacci recurrence with initial values 2, so $C(n) = 2F(n+1) - 1$. $C(5) = 2 \times 8 - 1 = 15$, $C(10) = 177$. Since $F(n) \approx \phi^n/\sqrt5$ with $\phi \approx 1.618$, the time is $\Theta(\phi^n)$.</p>
<p><b>Fix (1 mark).</b> Store each $F(k)$ once (an array, i.e. memoization or a bottom-up loop): $n - 1$ additions, $\Theta(n)$ time.</p>`}
  ],
  init: function (root) { (function (root) {
  var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
  function lg2(n) { var k = 0; while (Math.pow(2, k + 1) <= n) k++; return k; }
  var P = [
    {name: 'single loop', code: 'for (i = 0; i < n; i++) c++;', cap: 1e7, run: function (n) { var c = 0, i; for (i = 0; i < n; i++) c++; return c; }, f: function (n) { return n; }, fs: 'n', th: 'Theta(n)'},
    {name: 'two nested loops', code: 'for (i = 0; i < n; i++)\n    for (j = 0; j < n; j++) c++;', cap: 3000, run: function (n) { var c = 0, i, j; for (i = 0; i < n; i++) for (j = 0; j < n; j++) c++; return c; }, f: function (n) { return n * n; }, fs: 'n^2', th: 'Theta(n^2)'},
    {name: 'dependent nested loops', code: 'for (i = 0; i < n; i++)\n    for (j = 0; j < i; j++) c++;', cap: 4000, run: function (n) { var c = 0, i, j; for (i = 0; i < n; i++) for (j = 0; j < i; j++) c++; return c; }, f: function (n) { return n * (n - 1) / 2; }, fs: 'n(n-1)/2', th: 'Theta(n^2)'},
    {name: 'three nested loops', code: 'for (i = 0; i < n; i++)\n    for (j = 0; j < n; j++)\n        for (k = 0; k < n; k++) c++;', cap: 200, run: function (n) { var c = 0, i, j, k; for (i = 0; i < n; i++) for (j = 0; j < n; j++) for (k = 0; k < n; k++) c++; return c; }, f: function (n) { return n * n * n; }, fs: 'n^3', th: 'Theta(n^3)'},
    {name: 'doubling loop', code: 'for (i = 1; i <= n; i = i * 2) c++;', cap: 1e15, run: function (n) { var c = 0, i; for (i = 1; i <= n; i = i * 2) c++; return c; }, f: function (n) { return lg2(n) + 1; }, fs: 'floor(log2 n) + 1', th: 'Theta(log n)'},
    {name: 'halving loop', code: 'for (i = n; i >= 1; i = i / 2) c++;   /* integer division */', cap: 1e15, run: function (n) { var c = 0, i; for (i = n; i >= 1; i = Math.floor(i / 2)) c++; return c; }, f: function (n) { return lg2(n) + 1; }, fs: 'floor(log2 n) + 1', th: 'Theta(log n)'},
    {name: 'n times a doubling loop', code: 'for (i = 1; i <= n; i++)\n    for (j = 1; j <= n; j = j * 2) c++;', cap: 1e6, run: function (n) { var c = 0, i, j; for (i = 1; i <= n; i++) for (j = 1; j <= n; j = j * 2) c++; return c; }, f: function (n) { return n * (lg2(n) + 1); }, fs: 'n (floor(log2 n) + 1)', th: 'Theta(n log n)'},
    {name: 'harmonic loops', code: 'for (i = 1; i <= n; i++)\n    for (j = 1; j <= n; j = j + i) c++;', cap: 1e6, run: function (n) { var c = 0, i, j; for (i = 1; i <= n; i++) for (j = 1; j <= n; j = j + i) c++; return c; }, f: function (n) { return n * Math.log(n); }, fs: 'about n ln n', th: 'Theta(n log n)'},
    {name: 'square-root loop', code: 'for (i = 1; i * i <= n; i++) c++;', cap: 1e14, run: function (n) { var c = 0, i; for (i = 1; i * i <= n; i++) c++; return c; }, f: function (n) { return Math.floor(Math.sqrt(n)); }, fs: 'floor(sqrt n)', th: 'Theta(sqrt n)'},
    {name: 'squaring loop', code: 'for (i = 2; i <= n; i = i * i) c++;', cap: 1e15, run: function (n) { var c = 0, i; for (i = 2; i <= n; i = i * i) c++; return c; }, f: function (n) { return n < 2 ? 0 : Math.floor(Math.log(Math.log(n) / Math.LN2 + 1e-12) / Math.LN2) + 1; }, fs: 'floor(log2 log2 n) + 1', th: 'Theta(log log n)'},
    {name: 'geometric inner loop', code: 'for (i = n; i >= 1; i = i / 2)\n    for (j = 1; j <= i; j++) c++;', cap: 1e7, run: function (n) { var c = 0, i, j; for (i = n; i >= 1; i = Math.floor(i / 2)) for (j = 1; j <= i; j++) c++; return c; }, f: function (n) { return 2 * n; }, fs: 'at most 2n', th: 'Theta(n)'}
  ];
  var sel = q('pat');
  P.forEach(function (p, i) { var o = document.createElement('option'); o.value = String(i); o.textContent = p.name; sel.appendChild(o); });
  function go() {
    var p = P[Number(sel.value)], n = Math.floor(Number(q('n').value)), c, fv;
    q('code').innerHTML = '<pre><code></code></pre>';
    q('code').querySelector('code').textContent = p.code;
    if (!(n >= 1 && n <= 1e15)) { q('out').textContent = 'Type a whole number n of at least 1.'; return; }
    fv = p.f(n);
    if (n > p.cap) { q('out').textContent = 'n is too large to run this loop in the browser (limit ' + p.cap + ' for this loop). Formula ' + p.fs + ' gives about ' + Math.round(fv) + '. Order: ' + p.th + '.'; return; }
    c = p.run(n);
    q('out').textContent = 'Counted by running the loop: c = ' + c + '.   Formula ' + p.fs + ' = ' + (Math.round(fv * 100) / 100) + '.   Order: ' + p.th + '.';
  }
  sel.addEventListener('change', go);
  q('go').addEventListener('click', go);
  q('n').addEventListener('change', go);
  go();
})(root); }
});

COURSE.lessons.push({
  id: "m3-4",
  mod: 3,
  title: "Solving recurrences: substitution, recursion tree and master theorem",
  min: 50,
  hy: true,
  html: String.raw`
<p class="lead">A recurrence such as $T(n) = 2T(n/2) + n$ describes a recursive algorithm's cost in terms of smaller inputs. To get a usable answer like $\Theta(n \log n)$ we solve it by one of three methods: substitution (unrolling or guess-and-prove), the recursion tree, or the master theorem.</p>

<h2>1. Method 1a: back substitution (iteration)</h2>
<p>Expand the recurrence a few times, spot the pattern after $k$ expansions, then choose $k$ so that the base case is reached.</p>
<div class="box formula"><p class="t">Key idea: the four standard results</p>
<div class="tw"><table>
<tr><th class="l">Recurrence</th><th class="l">Closed form</th><th>Order</th><th class="l">Where it appears</th></tr>
<tr><td class="l">$T(n) = T(n-1) + 1,\ T(1) = 1$</td><td class="l">$n$</td><td>$\Theta(n)$</td><td class="l">factorial, linear search</td></tr>
<tr><td class="l">$T(n) = T(n-1) + n,\ T(1) = 1$</td><td class="l">$\frac{n(n+1)}{2}$</td><td>$\Theta(n^2)$</td><td class="l">selection/bubble sort, quick sort worst case</td></tr>
<tr><td class="l">$T(n) = T(n/2) + 1,\ T(1) = 1$</td><td class="l">$\log_2 n + 1$</td><td>$\Theta(\log n)$</td><td class="l">binary search</td></tr>
<tr><td class="l">$T(n) = 2T(n/2) + n,\ T(1) = 1$</td><td class="l">$n \log_2 n + n$</td><td>$\Theta(n \log n)$</td><td class="l">merge sort, quick sort best case</td></tr>
<tr><td class="l">$T(n) = 2T(n-1) + 1,\ T(1) = 1$</td><td class="l">$2^n - 1$</td><td>$\Theta(2^n)$</td><td class="l">Towers of Hanoi</td></tr>
<tr><td class="l">$T(n) = 2T(n/2) + 1,\ T(1) = 1$</td><td class="l">$2n - 1$</td><td>$\Theta(n)$</td><td class="l">recursive max of an array by halves</td></tr>
</table></div></div>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Solve $T(n) = T(n-1) + n$, $T(1) = 1$ by back substitution.</p>
<p class="sol">Solution</p>
<ol><li>$T(n) = T(n-1) + n = T(n-2) + (n-1) + n = T(n-3) + (n-2) + (n-1) + n$.</li>
<li>After $k$ steps: $T(n) = T(n-k) + (n-k+1) + \dots + (n-1) + n$.</li>
<li>Put $k = n - 1$: $T(n) = T(1) + 2 + 3 + \dots + n = 1 + 2 + \dots + n = \frac{n(n+1)}{2}$.</li></ol>
<p class="ans">Answer: $T(n) = \frac{n(n+1)}{2} = \Theta(n^2)$.</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Solve $T(n) = 2T(n/2) + n$, $T(1) = 1$, for $n = 2^m$. Check $T(8)$ directly.</p>
<p class="sol">Solution</p>
<ol><li>$T(n) = 2T(n/2) + n = 2[2T(n/4) + n/2] + n = 4T(n/4) + 2n$.</li>
<li>$= 4[2T(n/8) + n/4] + 2n = 8T(n/8) + 3n$. After $k$ steps: $T(n) = 2^k T(n/2^k) + kn$.</li>
<li>Choose $k = \log_2 n$ so $n/2^k = 1$: $T(n) = n\,T(1) + n \log_2 n = n \log_2 n + n$.</li>
<li>Check: $T(2) = 2 \cdot 1 + 2 = 4$, $T(4) = 2 \cdot 4 + 4 = 12$, $T(8) = 2 \cdot 12 + 8 = 32$; formula: $8 \cdot 3 + 8 = 32$.</li></ol>
<p class="ans">Answer: $T(n) = n\log_2 n + n = \Theta(n \log n)$.</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Solve $T(n) = 2T(n-1) + 1$, $T(1) = 1$ (Towers of Hanoi).</p>
<p class="sol">Solution</p>
<ol><li>$T(n) = 2T(n-1) + 1 = 2[2T(n-2) + 1] + 1 = 4T(n-2) + 2 + 1$.</li>
<li>$= 8T(n-3) + 4 + 2 + 1$. After $k$ steps: $T(n) = 2^k T(n-k) + (2^{k-1} + \dots + 2 + 1) = 2^k T(n-k) + 2^k - 1$.</li>
<li>$k = n - 1$: $T(n) = 2^{n-1} \cdot 1 + 2^{n-1} - 1 = 2^n - 1$.</li></ol>
<p class="ans">Answer: $T(n) = 2^n - 1$; the compiled Hanoi program counted 1, 3, 7, 15, ..., 1023 moves for n = 1 to 10.</p></div>

<h2>2. Method 1b: substitution by guess and induction</h2>
<p>Guess the form of the answer (from a tree or experience), then prove it by mathematical induction, finding the constants as you go.</p>
<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">Prove that $T(n) = 2T(\lfloor n/2 \rfloor) + n$ is $O(n \log n)$.</p>
<p class="sol">Solution</p>
<ol><li>Guess $T(n) \le c\, n \log_2 n$ for all $n \ge 2$, for some constant $c$.</li>
<li>Inductive hypothesis: it holds for $\lfloor n/2 \rfloor$, i.e. $T(\lfloor n/2 \rfloor) \le c \lfloor n/2 \rfloor \log_2 \lfloor n/2 \rfloor$.</li>
<li>Then $T(n) \le 2c \frac n2 \log_2 \frac n2 + n = c\,n(\log_2 n - 1) + n = c\,n\log_2 n - cn + n \le c\,n\log_2 n$ whenever $c \ge 1$.</li>
<li>Base cases: with $T(1) = 1$, $T(2) = 4$ and $T(3) = 2T(1) + 3 = 5$. We need $4 \le 2c$ and $5 \le 3c \log_2 3$; $c = 2$ works. (We start at $n = 2$ because $c \cdot 1 \cdot \log 1 = 0 &lt; T(1)$.)</li></ol>
<p class="ans">Answer: $T(n) \le 2n\log_2 n$ for all $n \ge 2$, so $T(n) = O(n \log n)$.</p></div>
<p>A guess that is too small fails visibly: trying $T(n) \le cn$ gives $T(n) \le cn + n$, which is not $\le cn$ for any constant. That tells you the guess must grow faster.</p>

<h2>3. Method 2: the recursion tree</h2>
<p>Draw the calls as a tree; write the non-recursive cost in each node; add each level; add the levels. It shows <i>where</i> the work is done.</p>
<svg viewBox="0 0 620 245" class="fig" role="img" aria-label="Recursion tree of T(n) = 2T(n/2) + cn: every level costs cn and there are log2 n + 1 levels" style="max-width:620px"><rect x="198.0" y="6" width="44" height="22" rx="4" class="s-blue f-blue" stroke-width="1.5"/><text x="220.0" y="22" fill="currentColor" font-size="11" text-anchor="middle">cn</text><rect x="88.0" y="56" width="44" height="22" rx="4" class="s-purple f-purple" stroke-width="1.5"/><text x="110.0" y="72" fill="currentColor" font-size="11" text-anchor="middle">cn/2</text><rect x="308.0" y="56" width="44" height="22" rx="4" class="s-purple f-purple" stroke-width="1.5"/><text x="330.0" y="72" fill="currentColor" font-size="11" text-anchor="middle">cn/2</text><rect x="33.0" y="106" width="44" height="22" rx="4" class="s-teal f-teal" stroke-width="1.5"/><text x="55.0" y="122" fill="currentColor" font-size="11" text-anchor="middle">cn/4</text><rect x="143.0" y="106" width="44" height="22" rx="4" class="s-teal f-teal" stroke-width="1.5"/><text x="165.0" y="122" fill="currentColor" font-size="11" text-anchor="middle">cn/4</text><rect x="253.0" y="106" width="44" height="22" rx="4" class="s-teal f-teal" stroke-width="1.5"/><text x="275.0" y="122" fill="currentColor" font-size="11" text-anchor="middle">cn/4</text><rect x="363.0" y="106" width="44" height="22" rx="4" class="s-teal f-teal" stroke-width="1.5"/><text x="385.0" y="122" fill="currentColor" font-size="11" text-anchor="middle">cn/4</text><rect x="14.5" y="176" width="26" height="22" rx="4" class="s-green f-green" stroke-width="1.5"/><text x="27.5" y="192" fill="currentColor" font-size="11" text-anchor="middle">c</text><rect x="69.5" y="176" width="26" height="22" rx="4" class="s-green f-green" stroke-width="1.5"/><text x="82.5" y="192" fill="currentColor" font-size="11" text-anchor="middle">c</text><rect x="124.5" y="176" width="26" height="22" rx="4" class="s-green f-green" stroke-width="1.5"/><text x="137.5" y="192" fill="currentColor" font-size="11" text-anchor="middle">c</text><rect x="179.5" y="176" width="26" height="22" rx="4" class="s-green f-green" stroke-width="1.5"/><text x="192.5" y="192" fill="currentColor" font-size="11" text-anchor="middle">c</text><rect x="234.5" y="176" width="26" height="22" rx="4" class="s-green f-green" stroke-width="1.5"/><text x="247.5" y="192" fill="currentColor" font-size="11" text-anchor="middle">c</text><rect x="289.5" y="176" width="26" height="22" rx="4" class="s-green f-green" stroke-width="1.5"/><text x="302.5" y="192" fill="currentColor" font-size="11" text-anchor="middle">c</text><rect x="344.5" y="176" width="26" height="22" rx="4" class="s-green f-green" stroke-width="1.5"/><text x="357.5" y="192" fill="currentColor" font-size="11" text-anchor="middle">c</text><rect x="399.5" y="176" width="26" height="22" rx="4" class="s-green f-green" stroke-width="1.5"/><text x="412.5" y="192" fill="currentColor" font-size="11" text-anchor="middle">c</text><line x1="220.0" y1="28" x2="110.0" y2="56" stroke="currentColor"/><line x1="220.0" y1="28" x2="330.0" y2="56" stroke="currentColor"/><line x1="110.0" y1="78" x2="55.0" y2="106" stroke="currentColor"/><line x1="110.0" y1="78" x2="165.0" y2="106" stroke="currentColor"/><line x1="330.0" y1="78" x2="275.0" y2="106" stroke="currentColor"/><line x1="330.0" y1="78" x2="385.0" y2="106" stroke="currentColor"/><line x1="55.0" y1="128" x2="27.5" y2="176" stroke="currentColor" stroke-dasharray="3 3"/><line x1="55.0" y1="128" x2="82.5" y2="176" stroke="currentColor" stroke-dasharray="3 3"/><line x1="165.0" y1="128" x2="137.5" y2="176" stroke="currentColor" stroke-dasharray="3 3"/><line x1="165.0" y1="128" x2="192.5" y2="176" stroke="currentColor" stroke-dasharray="3 3"/><line x1="275.0" y1="128" x2="247.5" y2="176" stroke="currentColor" stroke-dasharray="3 3"/><line x1="275.0" y1="128" x2="302.5" y2="176" stroke="currentColor" stroke-dasharray="3 3"/><line x1="385.0" y1="128" x2="357.5" y2="176" stroke="currentColor" stroke-dasharray="3 3"/><line x1="385.0" y1="128" x2="412.5" y2="176" stroke="currentColor" stroke-dasharray="3 3"/><text x="450" y="22" class="t-blue" font-size="11">level 0: cn</text><text x="450" y="72" class="t-purple" font-size="11">level 1: cn</text><text x="450" y="122" class="t-teal" font-size="11">level 2: cn</text><text x="450" y="192" class="t-green" font-size="11">level log n: cn  (n leaves)</text><text x="220.0" y="160" fill="currentColor" font-size="11" text-anchor="middle">. . .</text><text x="450" y="232" class="t-acc" font-size="11">total: cn (log2 n + 1)</text></svg>
<p>For $T(n) = 2T(n/2) + cn$: level $i$ has $2^i$ nodes of size $n/2^i$, each costing $cn/2^i$, so <b>every level costs $cn$</b>. Sizes reach 1 at level $\log_2 n$, so there are $\log_2 n + 1$ levels and $T(n) = cn(\log_2 n + 1) = \Theta(n\log n)$.</p>
<div class="box def"><p class="t">Key idea: three shapes of tree</p>
<ul>
<li><b>Level costs decrease geometrically</b> (e.g. $T(n) = 3T(n/4) + cn^2$: level $i$ costs $(3/16)^i cn^2$): the root dominates, $T(n) = \Theta(\text{root cost})$.</li>
<li><b>Level costs are equal</b> ($2T(n/2) + cn$): $T(n) = \text{level cost} \times \text{number of levels}$.</li>
<li><b>Level costs increase geometrically</b> (e.g. $T(n) = 4T(n/2) + cn$: level $i$ costs $2^i cn$): the leaves dominate, $T(n) = \Theta(\text{number of leaves}) = \Theta(n^{\log_b a})$.</li>
</ul></div>

<div class="wex"><p class="lab">Worked example 5</p>
<p class="q">Use a recursion tree to solve $T(n) = 3T(n/4) + cn^2$.</p>
<p class="sol">Solution</p>
<ol><li>Level 0: one node, cost $cn^2$. Level 1: 3 nodes of size $n/4$, cost $3c(n/4)^2 = \frac{3}{16}cn^2$. Level $i$: $3^i$ nodes, cost $\left(\frac{3}{16}\right)^i cn^2$.</li>
<li>Depth: $n/4^i = 1$ at $i = \log_4 n$; number of leaves $3^{\log_4 n} = n^{\log_4 3} \approx n^{0.79}$.</li>
<li>Sum: $T(n) \le cn^2 \sum_{i=0}^{\infty} \left(\frac{3}{16}\right)^i + \Theta(n^{0.79}) = \frac{1}{1 - 3/16}cn^2 + \Theta(n^{0.79}) = \frac{16}{13}cn^2 + o(n^2)$.</li>
<li>And $T(n) \ge cn^2$ (the root alone).</li></ol>
<p class="ans">Answer: $T(n) = \Theta(n^2)$; the root does most of the work.</p></div>

<div class="wex"><p class="lab">Worked example 6</p>
<p class="q">Solve $T(n) = T(n/3) + T(2n/3) + cn$ with a recursion tree.</p>
<p class="sol">Solution</p>
<ol><li>Level 0 costs $cn$. Level 1: $c\frac n3 + c\frac{2n}{3} = cn$. Every full level costs $cn$ (the sizes on a level add up to $n$).</li>
<li>Shortest path (always $n/3$): depth $\log_3 n$. Longest path (always $2n/3$): depth $\log_{3/2} n$.</li>
<li>So $cn \log_3 n \le T(n) \le cn \log_{3/2} n$ (levels below $\log_3 n$ are not full, so they cost at most $cn$).</li></ol>
<p class="ans">Answer: $T(n) = \Theta(n \log n)$. This is quick sort when every pivot splits 1 : 2.</p></div>

<h2>4. Method 3: the master theorem</h2>
<p>For divide-and-conquer recurrences of the form $T(n) = aT(n/b) + f(n)$, where $a \ge 1$ subproblems each of size $n/b$ ($b &gt; 1$) are solved recursively and $f(n)$ is the cost of dividing and combining, the answer depends only on comparing $f(n)$ with the <b>watershed function</b> $n^{\log_b a}$ (the number of leaves).</p>
<div class="box formula"><p class="t">Key idea: master theorem (CLRS form)</p>
<ol>
<li>If $f(n) = O(n^{\log_b a - \epsilon})$ for some $\epsilon &gt; 0$ (f is polynomially smaller): $T(n) = \Theta(n^{\log_b a})$.</li>
<li>If $f(n) = \Theta(n^{\log_b a})$ (same size): $T(n) = \Theta(n^{\log_b a} \log n)$.</li>
<li>If $f(n) = \Omega(n^{\log_b a + \epsilon})$ for some $\epsilon &gt; 0$ <b>and</b> $a f(n/b) \le c f(n)$ for some $c &lt; 1$ and large $n$ (regularity): $T(n) = \Theta(f(n))$.</li>
</ol></div>
<div class="box formula"><p class="t">Key idea: simplified form for $f(n) = \Theta(n^k \log^p n)$, $a \ge 1, b &gt; 1, k \ge 0$</p>
<ul>
<li>$a &gt; b^k$: $T(n) = \Theta(n^{\log_b a})$.</li>
<li>$a = b^k$: if $p &gt; -1$, $T(n) = \Theta(n^k \log^{p+1} n)$; if $p = -1$, $\Theta(n^k \log\log n)$; if $p &lt; -1$, $\Theta(n^k)$.</li>
<li>$a &lt; b^k$: if $p \ge 0$, $T(n) = \Theta(n^k \log^p n)$; if $p &lt; 0$, $O(n^k)$.</li>
</ul>
<p>The comparison $a$ versus $b^k$ is the same as $\log_b a$ versus $k$: it is the ratio $a/b^k$ of one level's cost to the previous level's cost in the recursion tree.</p></div>
<div class="tw"><table>
<tr><th class="l">Recurrence</th><th>a, b, k</th><th>$\log_b a$</th><th>Case</th><th>Answer</th></tr>
<tr><td class="l">$T(n) = T(n/2) + 1$ (binary search)</td><td>1, 2, 0</td><td>0</td><td>equal</td><td>$\Theta(\log n)$</td></tr>
<tr><td class="l">$T(n) = 2T(n/2) + n$ (merge sort)</td><td>2, 2, 1</td><td>1</td><td>equal</td><td>$\Theta(n\log n)$</td></tr>
<tr><td class="l">$T(n) = 9T(n/3) + n$</td><td>9, 3, 1</td><td>2</td><td>1 (leaves)</td><td>$\Theta(n^2)$</td></tr>
<tr><td class="l">$T(n) = 8T(n/2) + n^2$ (naive matrix D and C)</td><td>8, 2, 2</td><td>3</td><td>1 (leaves)</td><td>$\Theta(n^3)$</td></tr>
<tr><td class="l">$T(n) = 7T(n/2) + n^2$ (Strassen)</td><td>7, 2, 2</td><td>2.807</td><td>1 (leaves)</td><td>$\Theta(n^{2.81})$</td></tr>
<tr><td class="l">$T(n) = 4T(n/2) + n^2$</td><td>4, 2, 2</td><td>2</td><td>equal</td><td>$\Theta(n^2 \log n)$</td></tr>
<tr><td class="l">$T(n) = 2T(n/2) + n^2$</td><td>2, 2, 2</td><td>1</td><td>3 (root)</td><td>$\Theta(n^2)$</td></tr>
<tr><td class="l">$T(n) = 3T(n/4) + n\log n$</td><td>3, 4, 1 (p = 1)</td><td>0.792</td><td>3 (root)</td><td>$\Theta(n \log n)$</td></tr>
<tr><td class="l">$T(n) = 2T(n/2) + n \log n$</td><td>2, 2, 1 (p = 1)</td><td>1</td><td>equal, extended</td><td>$\Theta(n \log^2 n)$</td></tr>
</table></div>
<h3>Picture it: the master theorem is a contest between root and leaves</h3>
<svg class="fig" viewBox="0 0 680 300" role="img" aria-label="Master theorem decision: compare a with b to the power k; the level costs of the recursion tree grow, stay equal or shrink">
<rect x="200" y="8" width="280" height="34" rx="8" class="s-purple f-purple" stroke-width="2"/>
<text x="340" y="30" text-anchor="middle" font-size="13" class="t-purple">T(n) = a T(n/b) + Θ(n^k)</text>
<line x1="340" y1="42" x2="340" y2="58" stroke="currentColor" stroke-width="2"/><polygon points="340,66 336,58 344,58" class="d-gray"/>
<rect x="230" y="66" width="220" height="30" rx="15" class="s-acc f-acc" stroke-width="2"/>
<text x="340" y="86" text-anchor="middle" font-size="13" class="t-acc">compare a with b^k</text>
<path d="M340,96 L120,128" fill="none" class="s-red" stroke-width="2"/><polygon points="120,136 115,127 124,129" class="d-red"/>
<rect x="20" y="136" width="200" height="156" rx="10" class="s-red f-red" stroke-width="2"/>
<text x="120" y="158" text-anchor="middle" font-size="13" class="t-red">a &gt; b^k</text>
<rect x="106" y="170" width="28" height="14" rx="3" class="d-red" opacity="0.75"/>
<rect x="92" y="190" width="56" height="14" rx="3" class="d-red" opacity="0.75"/>
<rect x="72" y="210" width="95" height="14" rx="3" class="d-red" opacity="0.75"/>
<rect x="42" y="230" width="157" height="14" rx="3" class="d-red" opacity="0.75"/>
<text x="120" y="262" text-anchor="middle" font-size="11" class="t-mute">level costs: leaves dominate</text>
<text x="120" y="282" text-anchor="middle" font-size="13" class="t-red">Θ(n^(log_b a))</text>
<path d="M340,96 L340,128" fill="none" class="s-amber" stroke-width="2"/><polygon points="340,136 335,127 344,129" class="d-amber"/>
<rect x="240" y="136" width="200" height="156" rx="10" class="s-amber f-amber" stroke-width="2"/>
<text x="340" y="158" text-anchor="middle" font-size="13" class="t-amber">a = b^k</text>
<rect x="298" y="170" width="84" height="14" rx="3" class="d-amber" opacity="0.75"/>
<rect x="298" y="190" width="84" height="14" rx="3" class="d-amber" opacity="0.75"/>
<rect x="298" y="210" width="84" height="14" rx="3" class="d-amber" opacity="0.75"/>
<rect x="298" y="230" width="84" height="14" rx="3" class="d-amber" opacity="0.75"/>
<text x="340" y="262" text-anchor="middle" font-size="11" class="t-mute">level costs: every level equal</text>
<text x="340" y="282" text-anchor="middle" font-size="13" class="t-amber">Θ(n^k log n)</text>
<path d="M340,96 L560,128" fill="none" class="s-green" stroke-width="2"/><polygon points="560,136 555,127 564,129" class="d-green"/>
<rect x="460" y="136" width="200" height="156" rx="10" class="s-green f-green" stroke-width="2"/>
<text x="560" y="158" text-anchor="middle" font-size="13" class="t-green">a &lt; b^k</text>
<rect x="482" y="170" width="157" height="14" rx="3" class="d-green" opacity="0.75"/>
<rect x="512" y="190" width="95" height="14" rx="3" class="d-green" opacity="0.75"/>
<rect x="532" y="210" width="56" height="14" rx="3" class="d-green" opacity="0.75"/>
<rect x="546" y="230" width="28" height="14" rx="3" class="d-green" opacity="0.75"/>
<text x="560" y="262" text-anchor="middle" font-size="11" class="t-mute">level costs: root dominates</text>
<text x="560" y="282" text-anchor="middle" font-size="13" class="t-green">Θ(n^k)</text>
</svg>
<p>Level $i$ of the tree has $a^i$ nodes, each costing $(n/b^i)^k$, so the level costs $n^k (a/b^k)^i$: a geometric series with ratio $r = a/b^k$. If $r &gt; 1$ the bottom level (the $n^{\log_b a}$ leaves) wins, if $r = 1$ all $\log_b n$ levels tie, and if $r &lt; 1$ the root wins.</p>
<div class="box warn"><p class="t">When the master theorem does NOT apply</p>
<ul>
<li>Subtract-type recurrences: $T(n) = T(n-1) + n$, $T(n) = 2T(n-1) + 1$ (no division by $b$). Use substitution.</li>
<li>$a &lt; 1$ or $a$ not a constant: $T(n) = 0.5T(n/2) + n$, $T(n) = 2^n T(n/2) + n^n$.</li>
<li>Unequal subproblem sizes: $T(n) = T(n/3) + T(2n/3) + n$. Use a recursion tree.</li>
<li>$f(n)$ in the gap between cases in the CLRS form, e.g. $2T(n/2) + n/\log n$ (here $f$ is smaller than $n$ but not polynomially smaller); the extended form gives $\Theta(n \log\log n)$.</li>
<li>Case 3 without the regularity condition (it always holds for polynomial $f$, but must be stated).</li>
</ul></div>

<div class="tool"><p class="tt">Master theorem calculator <span>T(n) = a T(n/b) + n^k (log n)^p; type a, b, k, p and press Solve</span></p>
<div class="row"><label>a <input data-x="a" type="number" value="2" min="1" step="any" style="width:70px"></label> <label>b <input data-x="b" type="number" value="2" step="any" style="width:70px"></label> <label>k <input data-x="k" type="number" value="1" min="0" step="any" style="width:70px"></label> <label>p <input data-x="p" type="number" value="0" min="0" step="1" style="width:70px"></label> <button class="btn" data-x="go">Solve</button></div>
<div class="out" data-x="out"></div>
<div class="out" data-x="tree"></div>
</div>

<div class="wex"><p class="lab">Worked example 7</p>
<p class="q">Use the master theorem: (a) $T(n) = 9T(n/3) + n$ (b) $T(n) = T(2n/3) + 1$ (c) $T(n) = 3T(n/4) + n \log n$.</p>
<p class="sol">Solution</p>
<ol><li>(a) $a = 9, b = 3$: $n^{\log_3 9} = n^2$. $f(n) = n = O(n^{2 - \epsilon})$ with $\epsilon = 1$: case 1, $T(n) = \Theta(n^2)$.</li>
<li>(b) $a = 1, b = 3/2$: $n^{\log_{3/2} 1} = n^0 = 1$. $f(n) = 1 = \Theta(1)$: case 2, $T(n) = \Theta(\log n)$.</li>
<li>(c) $a = 3, b = 4$: $n^{\log_4 3} \approx n^{0.793}$. $f(n) = n\log n = \Omega(n^{0.793 + \epsilon})$ with $\epsilon \approx 0.2$. Regularity: $3 \cdot \frac n4 \log \frac n4 \le \frac34 n \log n$, so $c = 3/4 &lt; 1$. Case 3: $T(n) = \Theta(n \log n)$.</li></ol>
<p class="ans">Answer: (a) $\Theta(n^2)$ (b) $\Theta(\log n)$ (c) $\Theta(n \log n)$.</p></div>

<h3>Step through: master theorem on Strassen's recurrence</h3>
<div class="steps">
<div class="st"><b>Recurrence:</b> $T(n) = 7T(n/2) + \Theta(n^2)$ (Strassen multiplies two $n \times n$ matrices with 7 half-size products and $\Theta(n^2)$ additions).</div>
<div class="st"><b>Read off the parameters:</b> $a = 7$, $b = 2$, $f(n) = n^2$ so $k = 2$, $p = 0$. Check $a \ge 1$, $b &gt; 1$: yes, the theorem applies.</div>
<div class="st"><b>Compare:</b> $b^k = 2^2 = 4$ and $a = 7 &gt; 4$. Equivalently $n^{\log_b a} = n^{\log_2 7} = n^{2.807}$ grows faster than $f(n) = n^2$.</div>
<div class="st"><b>Case 1 (leaves dominate):</b> $T(n) = \Theta(n^{\log_2 7}) \approx \Theta(n^{2.81})$.</div>
<div class="st"><b>Interpret:</b> better than the $\Theta(n^3)$ of the school method, which is $T(n) = 8T(n/2) + n^2$, $\log_2 8 = 3$. Saving one of eight products changes the exponent.</div>
</div>

<div class="wex"><p class="lab">Worked example 8</p>
<p class="q">Solve $T(n) = 3T(n/2) + n$, $T(1) = 1$ exactly for $n = 2^m$, and confirm with the master theorem.</p>
<p class="sol">Solution</p>
<ol><li>Unroll: $T(n) = n + 3\frac n2 + 9\frac n4 + \dots + 3^{m-1}\frac{n}{2^{m-1}} + 3^m T(1) = n\sum_{i=0}^{m-1}\left(\tfrac32\right)^i + 3^m$.</li>
<li>Geometric sum: $n \cdot \frac{(3/2)^m - 1}{1/2} = 2n\left(\frac{3^m}{n} - 1\right) = 2 \cdot 3^m - 2n$.</li>
<li>So $T(n) = 3 \cdot 3^m - 2n = 3n^{\log_2 3} - 2n$ (because $3^m = 3^{\log_2 n} = n^{\log_2 3}$).</li>
<li>Check with the recurrence: $T(2) = 3 + 2 = 5$, $T(4) = 15 + 4 = 19$, $T(8) = 57 + 8 = 65$; the formula gives $9 - 4 = 5$, $27 - 8 = 19$, $81 - 16 = 65$.</li>
<li>Master: $a = 3 &gt; b^k = 2$, case 1: $\Theta(n^{\log_2 3}) = \Theta(n^{1.585})$. Agrees.</li></ol>
<p class="ans">Answer: $T(n) = 3n^{\log_2 3} - 2n = \Theta(n^{1.585})$ (this is Karatsuba's multiplication recurrence).</p></div>

<div class="wex"><p class="lab">Worked example 9</p>
<p class="q">Solve $T(n) = 2T(n/2) + n\log_2 n$, $T(1) = 1$.</p>
<p class="sol">Solution</p>
<ol><li>Simplified master form: $a = 2$, $b = 2$, $k = 1$, $p = 1$; $a = b^k$ and $p &gt; -1$, so $T(n) = \Theta(n^k \log^{p+1} n) = \Theta(n \log^2 n)$.</li>
<li>Exact check by unrolling ($n = 2^m$): level $i$ costs $2^i \cdot \frac{n}{2^i}(m - i) = n(m - i)$; summing over $i = 0..m-1$ gives $n\frac{m(m+1)}{2}$, plus $n$ leaves: $T(n) = n\left(1 + \frac{m(m+1)}{2}\right)$.</li>
<li>$n = 16$ ($m = 4$): $16(1 + 10) = 176$, which matches computing the recurrence directly.</li></ol>
<p class="ans">Answer: $\Theta(n \log^2 n)$. The basic three-case CLRS statement does not cover this (it is not polynomially larger than $n$); the extended form does.</p></div>

<div class="wex"><p class="lab">Worked example 10</p>
<p class="q">Solve $T(n) = T(\sqrt n) + 1$, $T(2) = 1$, by changing the variable.</p>
<p class="sol">Solution</p>
<ol><li>Put $n = 2^m$ and $S(m) = T(2^m)$. Then $\sqrt n = 2^{m/2}$ and $S(m) = S(m/2) + 1$.</li>
<li>That is the binary-search recurrence: $S(m) = \Theta(\log m)$.</li>
<li>Back to $n$: $m = \log_2 n$, so $T(n) = \Theta(\log \log n)$. Exactly, for $n = 2^{2^j}$: $T(n) = \log_2\log_2 n + 1$ ($T(16) = 3$, $T(256) = 4$).</li></ol>
<p class="ans">Answer: $\Theta(\log\log n)$, the same as the loop <code>for (i = 2; i &lt;= n; i = i * i)</code>.</p></div>

<div class="reveal"><button type="button" class="btn">Try it first: solve T(n) = 4T(n/2) + n² log n</button><div hidden>
<p>$a = 4$, $b = 2$, $k = 2$, $p = 1$. $b^k = 4 = a$, so case 2 of the extended form: $T(n) = \Theta(n^2 \log^2 n)$. (The CLRS three-case form alone cannot decide it, because $n^2 \log n$ is larger than $n^2$ only by a log factor.)</p></div></div>

<h3>Which method when?</h3>
<div class="tw"><table>
<tr><th class="l">Method</th><th class="l">Works for</th><th class="l">Gives</th><th class="l">Watch out</th></tr>
<tr><td class="l b">Back substitution</td><td class="l">$T(n-1)$, $T(n/2)$ with one term</td><td class="l g">exact formula</td><td class="l">needs a clean pattern and the base case</td></tr>
<tr><td class="l p">Guess and induction</td><td class="l">any, once you have a guess</td><td class="l g">a proven bound</td><td class="l y">the constant must not change in the step</td></tr>
<tr><td class="l b">Recursion tree</td><td class="l">uneven splits like $T(n/3) + T(2n/3)$</td><td class="l">a good guess or bound</td><td class="l y">count levels and leaves carefully</td></tr>
<tr><td class="l p">Master theorem</td><td class="l">$aT(n/b) + f(n)$ only</td><td class="l g">order in one line</td><td class="l r">not for $T(n-1)$, uneven splits, $a &lt; 1$, or a log-gap $f$</td></tr>
</table></div>
<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Comparing $f(n)$ with $n$ instead of with $n^{\log_b a}$.</li>
<li>Using $\log_a b$ instead of $\log_b a$: for $T(n) = 8T(n/2) + n^2$ the watershed is $n^{\log_2 8} = n^3$, not $n^{\log_8 2}$.</li>
<li>Applying the master theorem to $T(n) = T(n-1) + n$. It needs $n/b$, not $n - 1$.</li>
<li>In case 2 forgetting the extra $\log n$ factor: $2T(n/2) + n$ is $n \log n$, not $n$.</li>
<li>In back substitution stopping at the pattern without choosing $k$ to reach the base case, or forgetting the $T(1)$ term ($n\,T(1)$ in example 2).</li>
</ul></div>
<div class="box tip"><p class="t">Exam tip: solving a recurrence for full marks</p>
<ol><li>Write the recurrence with its base case.</li><li>Name the method you use (substitution, tree or master) and, for the master theorem, write $a$, $b$, $f(n)$ and $n^{\log_b a}$ explicitly before choosing the case.</li><li>Finish with the order in $\Theta$ and, if time allows, check one small value ($T(4)$ or $T(8)$) from the recurrence.</li></ol></div>
<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">$T(n) = T(n-1) + n$</div><div class="bk">$\frac{n(n+1)}{2}$: $\Theta(n^2)$ (insertion/selection sort worst case)</div></div>
<div class="flip"><div class="fr">$T(n) = 2T(n-1) + 1$, $T(1) = 1$</div><div class="bk">$2^n - 1$ (Towers of Hanoi)</div></div>
<div class="flip"><div class="fr">$T(n) = T(n/2) + 1$</div><div class="bk">$\Theta(\log n)$ (binary search); master case 2 with $k = 0$</div></div>
<div class="flip"><div class="fr">$T(n) = 2T(n/2) + n$</div><div class="bk">$\Theta(n \log n)$ (merge sort); $a = b^k$</div></div>
<div class="flip"><div class="fr">$T(n) = 7T(n/2) + n^2$</div><div class="bk">$a = 7 &gt; 4$: $\Theta(n^{\log_2 7}) \approx n^{2.81}$</div></div>
<div class="flip"><div class="fr">$T(n) = 3T(n/4) + n^2$</div><div class="bk">$a = 3 &lt; 16$: root dominates, $\Theta(n^2)$</div></div>
<div class="flip"><div class="fr">$T(n) = T(\sqrt n) + 1$</div><div class="bk">substitute $n = 2^m$: $\Theta(\log\log n)$</div></div>
<div class="flip"><div class="fr">Level cost ratio in the tree of $aT(n/b) + n^k$</div><div class="bk">$r = a/b^k$: $r &gt; 1$ leaves win, $r = 1$ tie ($\times \log n$), $r &lt; 1$ root wins</div></div>
</div>`,
  quiz: [
    {q: "For $T(n) = aT(n/b) + f(n)$ the master theorem compares $f(n)$ with:", o: [String.raw`$n^{\log_b a}$`, "$n$", String.raw`$n^{\log_a b}$`, "$a^n$"], a: 0, w: String.raw`$n^{\log_b a}$ is the number of leaves of the recursion tree, the watershed function.`},
    {q: "$T(n) = 2T(n/2) + n$ solves to:", o: [String.raw`$\Theta(n \log n)$`, String.raw`$\Theta(n)$`, String.raw`$\Theta(n^2)$`, String.raw`$\Theta(\log n)$`], a: 0, w: String.raw`$a = b^k$ (2 = 2^1): case 2, $\Theta(n \log n)$. Every level of the tree costs n and there are log n levels.`},
    {q: "$T(n) = 8T(n/2) + n^2$ solves to:", o: [String.raw`$\Theta(n^2)$`, String.raw`$\Theta(n^3)$`, String.raw`$\Theta(n^2 \log n)$`, String.raw`$\Theta(n^8)$`], a: 1, w: String.raw`$\log_2 8 = 3 > 2$: case 1, the leaves dominate.`},
    {q: "The master theorem can be applied directly to:", o: ["T(n) = 4T(n/2) + n", "T(n) = T(n - 1) + n", "T(n) = T(n/3) + T(2n/3) + n", "T(n) = 0.5T(n/2) + n"], a: 0, w: "Only 4T(n/2) + n has the form aT(n/b) + f(n) with a at least 1 and b greater than 1 (answer: Theta(n^2))."},
    {q: "Back substitution of $T(n) = 2T(n-1) + 1$, $T(1) = 1$ gives:", o: ["$2n - 1$", "$2^n - 1$", "$n^2$", String.raw`$n \log n$`], a: 1, w: "T(n) = 2^k T(n - k) + 2^k - 1; with k = n - 1 this is 2^n - 1."},
    {q: "In the recursion tree of $T(n) = 3T(n/4) + cn^2$ the level costs:", o: ["increase, so leaves dominate", "decrease geometrically with ratio 3/16, so the root dominates", "stay equal", "are all zero"], a: 1, w: String.raw`Level i costs $(3/16)^i cn^2$; the geometric series sums to a constant times $cn^2$, so $T(n) = \Theta(n^2)$.`},
    {q: "$T(n) = T(n/2) + n$ solves to:", o: [String.raw`$\Theta(n)$`, String.raw`$\Theta(\log n)$`, String.raw`$\Theta(n \log n)$`, String.raw`$\Theta(n^2)$`], a: 0, w: "$a = 1 < 2^1$: case 3 (root dominates): n + n/2 + n/4 + ... at most 2n."},
    {q: "$T(n) = 7T(n/2) + n^2$ solves to:", o: [String.raw`$\Theta(n^{\log_2 7})$`, String.raw`$\Theta(n^2 \log n)$`, String.raw`$\Theta(n^2)$`, String.raw`$\Theta(n^3)$`], a: 0, w: String.raw`$a = 7 &gt; b^k = 4$, so the leaves dominate: $n^{\log_2 7} \approx n^{2.81}$. $n^2\log n$ needs $a = 4$; $n^2$ needs $a &lt; 4$; $n^3$ is $8T(n/2)$.`},
    {q: "$T(n) = 3T(n/2) + n$, $T(1) = 1$. The exact value $T(8)$ is:", o: ["65", "81", "57", "24"], a: 0, w: String.raw`$T(2) = 5$, $T(4) = 3 \cdot 5 + 4 = 19$, $T(8) = 3 \cdot 19 + 8 = 65$; also $3 \cdot 8^{\log_2 3} - 16 = 81 - 16 = 65$. 81 forgets $-2n$; 57 forgets $+n$ at the top; 24 = $3 \times 8$.`},
    {q: String.raw`$T(n) = 2T(n/2) + n \log n$ is:`, o: [String.raw`$\Theta(n \log^2 n)$`, String.raw`$\Theta(n \log n)$`, String.raw`$\Theta(n^2)$`, String.raw`$\Theta(n)$`], a: 0, w: String.raw`Each of the $\log n$ levels costs about $n \log n$ (decreasing slowly), total $\Theta(n\log^2 n)$; extended master case 2 with $p = 1$. $n\log n$ is the answer only for $f(n) = n$.`},
    {q: String.raw`$T(n) = T(\sqrt n) + 1$ is:`, o: [String.raw`$\Theta(\log\log n)$`, String.raw`$\Theta(\log n)$`, String.raw`$\Theta(\sqrt n)$`, "Not solvable"], a: 0, w: String.raw`With $n = 2^m$, $S(m) = S(m/2) + 1 = \Theta(\log m) = \Theta(\log\log n)$. $\log n$ would need $T(n/2)$; $\sqrt n$ confuses the argument with the cost.`},
    {q: "In the recursion tree of $T(n) = aT(n/b) + n^k$, the cost of level $i$ is:", o: ["$n^k (a/b^k)^i$", "$a^i n^k$", "$(n/b^i)^k$", "$n^k / a^i$"], a: 0, w: "There are $a^i$ nodes, each of size $n/b^i$ costing $(n/b^i)^k$: product $n^k(a/b^k)^i$. $(n/b^i)^k$ is one node only; $a^i n^k$ forgets that sizes shrink."},
    {q: "Which recurrence can the master theorem NOT solve directly?", o: ["T(n) = T(n - 1) + n", "T(n) = 4T(n/2) + n", "T(n) = T(n/2) + 1", "T(n) = 2T(n/4) + √n"], a: 0, w: "The master theorem needs subproblems of size n/b. T(n - 1) shrinks by subtraction, so use back substitution (answer Θ(n^2)). The other three are of the form aT(n/b) + f(n)."},
    {q: String.raw`$T(n) = 2T(n/4) + \sqrt n$ solves to:`, o: [String.raw`$\Theta(\sqrt n \log n)$`, String.raw`$\Theta(\sqrt n)$`, String.raw`$\Theta(n)$`, String.raw`$\Theta(\log n)$`], a: 0, w: String.raw`$a = 2$, $b = 4$, $k = 1/2$: $b^k = 2 = a$, case 2: $\Theta(n^{1/2}\log n)$. $\sqrt n$ alone is case 3; $n$ would need $a = 4$.`},
    {q: "Merge sort, binary search and Towers of Hanoi have recurrences whose solutions are, in that order:", o: ["n log n, log n, 2^n - 1", "n log n, n, n^2", "n^2, log n, 2^n", "n, log n, n!"], a: 0, w: "2T(n/2) + n → n log n; T(n/2) + 1 → log n; 2T(n - 1) + 1 → 2^n - 1 moves. The other lists mix up linear search (n) and bubble sort (n^2)."}
  ],
  exam: [
    {q: "State the master theorem. Using it, solve (i) T(n) = 4T(n/2) + n (ii) T(n) = 4T(n/2) + n^2 (iii) T(n) = 4T(n/2) + n^3. Justify the case in each. (10 marks)", m: 10, ans: String.raw`<p><b>Statement.</b> Let $a \ge 1$, $b &gt; 1$ be constants, $f(n)$ asymptotically positive, and $T(n) = aT(n/b) + f(n)$. Then</p>
<ol><li>if $f(n) = O(n^{\log_b a - \epsilon})$ for some $\epsilon &gt; 0$, $T(n) = \Theta(n^{\log_b a})$;</li>
<li>if $f(n) = \Theta(n^{\log_b a})$, $T(n) = \Theta(n^{\log_b a}\log n)$;</li>
<li>if $f(n) = \Omega(n^{\log_b a + \epsilon})$ for some $\epsilon &gt; 0$ and $a f(n/b) \le c f(n)$ for some constant $c &lt; 1$ and all large $n$, $T(n) = \Theta(f(n))$.</li></ol>
<p>Here $a = 4, b = 2$, so $n^{\log_b a} = n^{\log_2 4} = n^2$ in all three.</p>
<p><b>(i)</b> $f(n) = n = O(n^{2 - 1})$, $\epsilon = 1$: case 1, $T(n) = \Theta(n^2)$.</p>
<p><b>(ii)</b> $f(n) = n^2 = \Theta(n^2)$: case 2, $T(n) = \Theta(n^2 \log n)$.</p>
<p><b>(iii)</b> $f(n) = n^3 = \Omega(n^{2+1})$, $\epsilon = 1$. Regularity: $a f(n/b) = 4(n/2)^3 = \frac{n^3}{2} \le \frac12 n^3$, so $c = 1/2 &lt; 1$. Case 3: $T(n) = \Theta(n^3)$.</p>`},
    {q: "Solve the recurrence T(n) = 2T(n/2) + n, T(1) = 1 by (a) the substitution (iteration) method and (b) the recursion tree method. Which sorting algorithm does it describe? (10 marks)", m: 10, ans: String.raw`<p><b>(a) Iteration</b> (take $n = 2^m$):</p>
<p>$T(n) = 2T(n/2) + n = 4T(n/4) + 2n = 8T(n/8) + 3n = \dots = 2^k T(n/2^k) + kn$.</p>
<p>When $2^k = n$, i.e. $k = \log_2 n$: $T(n) = nT(1) + n\log_2 n = n\log_2 n + n$. Check: $T(8) = 32 = 8 \cdot 3 + 8$.</p>
<p><b>(b) Recursion tree:</b> the root costs $n$ and has two children of size $n/2$ costing $n/2$ each (level total $n$); level $i$ has $2^i$ nodes of cost $n/2^i$, total $n$. Subproblem size reaches 1 at depth $\log_2 n$, so there are $\log_2 n + 1$ levels, the last consisting of $n$ leaves costing $T(1) = 1$ each. Total $= n \log_2 n + n$. (Draw the tree with level sums on the right as in this lesson.)</p>
<p>So $T(n) = \Theta(n \log n)$. It describes <b>merge sort</b> (two halves sorted recursively plus a linear merge), and also the best case of quick sort (pivot always in the middle).</p>`},
    {q: "Solve using a recursion tree and verify with the master theorem where it applies: (a) T(n) = 3T(n/2) + n (b) T(n) = T(n/2) + T(n/4) + n. (8 marks)", m: 8, ans: String.raw`<p><b>(a)</b> Level $i$: $3^i$ nodes of size $n/2^i$, cost $3^i \cdot \frac{n}{2^i} = \left(\frac32\right)^i n$: increasing geometric series, so the leaves dominate. Depth $\log_2 n$; leaves $3^{\log_2 n} = n^{\log_2 3} \approx n^{1.585}$. Sum $= n \sum_{i=0}^{\log_2 n} (3/2)^i = n \cdot \frac{(3/2)^{\log_2 n + 1} - 1}{1/2} = \Theta(n \cdot n^{\log_2 3 - 1}) = \Theta(n^{\log_2 3})$.</p>
<p>Master theorem: $a = 3, b = 2, f(n) = n$, $n^{\log_2 3} \approx n^{1.585}$; $f = O(n^{1.585 - \epsilon})$: case 1, $\Theta(n^{\log_2 3}) \approx \Theta(n^{1.585})$. Agrees.</p>
<p><b>(b)</b> Level 0 costs $n$; level 1 costs $n/2 + n/4 = \frac34 n$; level 2: $n/4 + n/8 + n/8 + n/16 = \frac{9}{16} n$; level $i$ costs $(3/4)^i n$. Decreasing geometric series: $T(n) \le n \sum (3/4)^i = 4n$, and $T(n) \ge n$. So $T(n) = \Theta(n)$. The master theorem does not apply (two subproblems of different sizes).</p>`},
    {q: "Solve T(n) = 3T(n/2) + n, T(1) = 1 exactly for n a power of 2 by the iteration method. Verify T(4) and T(8) from the recurrence and confirm the order with the master theorem. (8 marks)", m: 8, ans: String.raw`<p><b>Iteration (4 marks).</b> With $n = 2^m$: $T(n) = n + 3T(n/2) = n + \frac{3n}{2} + 9T(n/4) = \dots = n\sum_{i=0}^{m-1}(3/2)^i + 3^m T(1)$.</p>
<p>$\sum_{i=0}^{m-1}(3/2)^i = 2[(3/2)^m - 1]$, and $n (3/2)^m = 3^m$. Hence $T(n) = 2\cdot 3^m - 2n + 3^m = 3^{m+1} - 2n = 3n^{\log_2 3} - 2n$.</p>
<p><b>Verification (2 marks).</b> Recurrence: $T(2) = 3 + 2 = 5$, $T(4) = 15 + 4 = 19$, $T(8) = 57 + 8 = 65$. Formula: $T(4) = 27 - 8 = 19$, $T(8) = 81 - 16 = 65$.</p>
<p><b>Master theorem (2 marks).</b> $a = 3$, $b = 2$, $f(n) = n$, $n^{\log_2 3} = n^{1.585}$ grows polynomially faster than $n$: case 1, $T(n) = \Theta(n^{\log_2 3})$. Agrees.</p>`},
    {q: "Using the master theorem (state the case and justify), solve: (a) T(n) = 7T(n/2) + n^2 (b) T(n) = 2T(n/4) + √n (c) T(n) = 3T(n/4) + n^2 (d) T(n) = 16T(n/4) + n (e) T(n) = 2T(n/2) + n log n. (10 marks)", m: 10, ans: String.raw`<div class="tw"><table>
<tr><th>Part</th><th>a, b, k</th><th>$b^k$ vs a</th><th>Case</th><th>T(n)</th></tr>
<tr><td>(a)</td><td>7, 2, 2</td><td>4 &lt; 7</td><td>1 (leaves)</td><td>$\Theta(n^{\log_2 7}) \approx n^{2.81}$</td></tr>
<tr><td>(b)</td><td>2, 4, 1/2</td><td>2 = 2</td><td>2 (equal)</td><td>$\Theta(\sqrt n \log n)$</td></tr>
<tr><td>(c)</td><td>3, 4, 2</td><td>16 &gt; 3</td><td>3 (root)</td><td>$\Theta(n^2)$; regularity $3(n/4)^2 = \frac{3}{16}n^2$</td></tr>
<tr><td>(d)</td><td>16, 4, 1</td><td>4 &lt; 16</td><td>1 (leaves)</td><td>$\Theta(n^{\log_4 16}) = \Theta(n^2)$</td></tr>
<tr><td>(e)</td><td>2, 2, 1, p = 1</td><td>2 = 2</td><td>extended 2</td><td>$\Theta(n\log^2 n)$</td></tr>
</table></div>
<p><i>2 marks each: 1 for identifying a, b, f(n) and the case, 1 for the answer.</i></p>`},
    {q: "Solve T(n) = T(√n) + 1 and T(n) = 2T(√n) + log n using a change of variables. (6 marks)", m: 6, ans: String.raw`<p><b>Substitution (2 marks).</b> Let $n = 2^m$ ($m = \log_2 n$) and $S(m) = T(2^m)$; then $\sqrt n = 2^{m/2}$.</p>
<p><b>(a) (2 marks).</b> $S(m) = S(m/2) + 1 \Rightarrow S(m) = \Theta(\log m)$, so $T(n) = \Theta(\log\log n)$. For $n = 2^{2^j}$ with $T(2) = 1$: $T(16) = 3$, $T(256) = 4$.</p>
<p><b>(b) (2 marks).</b> $\log n = m$, so $S(m) = 2S(m/2) + m \Rightarrow S(m) = \Theta(m \log m)$ (merge-sort form), hence $T(n) = \Theta(\log n \cdot \log\log n)$.</p>`},
    {q: "Explain the recursion tree method using T(n) = aT(n/b) + n^k. Show that the cost of level i is n^k (a/b^k)^i and use this to derive the three cases of the master theorem. Draw the tree for T(n) = 3T(n/4) + n^2 up to two levels. (10 marks)", m: 10, ans: String.raw`<p><b>Method (2 marks).</b> Draw each call as a node labelled with the non-recursive work it does; sum each level; sum the levels (and the leaves).</p>
<p><b>Level cost (2 marks).</b> Level $i$ has $a^i$ nodes, each on input $n/b^i$ costing $(n/b^i)^k$. Level cost $= a^i n^k / b^{ik} = n^k r^i$ with $r = a/b^k$. Depth $\log_b n$; number of leaves $a^{\log_b n} = n^{\log_b a}$.</p>
<p><b>Three cases (3 marks).</b> Total $= n^k \sum_{i=0}^{\log_b n} r^i$. If $r &lt; 1$ the series is bounded by a constant: $\Theta(n^k)$ (root dominates). If $r = 1$ every one of the $\log_b n + 1$ levels costs $n^k$: $\Theta(n^k\log n)$. If $r &gt; 1$ the last term dominates: $n^k r^{\log_b n} = n^{\log_b a}$, so $\Theta(n^{\log_b a})$ (leaves dominate).</p>
<p><b>Tree for 3T(n/4) + n² (3 marks).</b> Root $n^2$; level 1: three nodes $(n/4)^2$, total $\frac{3}{16}n^2$; level 2: nine nodes $(n/16)^2$, total $\frac{9}{256}n^2$. Ratio $r = 3/16 &lt; 1$: total $&lt; n^2 \cdot \frac{1}{1 - 3/16} = \frac{16}{13}n^2$, so $T(n) = \Theta(n^2)$.</p>`}
  ],
  init: function (root) { (function (root) {
  var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
  function master(a, b, k, p) {
    var e = Math.log(a) / Math.log(b), r = a / Math.pow(b, k), d = e - k, eps = 1e-9, res = {};
    res.e = e; res.r = r;
    function pw(x) { return (Math.abs(x - Math.round(x)) < eps) ? String(Math.round(x)) : String(parseFloat(x.toFixed(3))); }
    function nk(x) { if (Math.abs(x) < eps) return '1'; if (Math.abs(x - 1) < eps) return 'n'; return 'n^{' + pw(x) + '}'; }
    function lg(x) { if (Math.abs(x) < eps) return ''; if (Math.abs(x - 1) < eps) return '\\log n'; return '\\log^{' + pw(x) + '} n'; }
    function join(x, y) { if (x === '1' && y) return y; return x + (y ? ' ' + y : ''); }
    if (d > eps) { res.cas = 1; res.ans = nk(e); res.why = 'a > b^k: the leaves dominate.'; }
    else if (Math.abs(d) <= eps) { res.cas = 2; res.ans = join(nk(k), lg(p + 1)); res.why = 'a = b^k: every level costs the same, and there are about log n levels.'; }
    else { res.cas = 3; res.ans = join(nk(k), lg(p)); res.why = 'a < b^k: the root dominates.'; }
    res.epow = pw(e);
    return res;
  }

  function go() {
    var a = Number(q('a').value), b = Number(q('b').value), k = Number(q('k').value), p = Number(q('p').value), r, h, i, lv;
    if (!(a >= 1) || !(b > 1) || !(k >= 0) || !(p >= 0) || Math.floor(p) !== p) {
      q('out').textContent = 'Need a >= 1, b > 1, k >= 0 and a whole number p >= 0. (For a < 1, b <= 1 or recurrences like T(n - 1) the master theorem does not apply.)';
      q('tree').textContent = ''; return;
    }
    r = master(a, b, k, p);
    var fn = (k === 0 ? (p === 0 ? '1' : '') : (k === 1 ? 'n' : 'n^{' + k + '}')) + (p === 0 ? '' : (p === 1 ? ' \\log n' : ' \\log^{' + p + '} n'));
    h = '<p>$T(n) = ' + a + 'T(n/' + b + ') + ' + fn + '$</p>';
    h += '<p>Watershed: $n^{\\log_{' + b + '} ' + a + '} = n^{' + r.epow + '}$. Compare $a = ' + a + '$ with $b^k = ' + (Math.round(Math.pow(b, k) * 1000) / 1000) + '$.</p>';
    h += '<p>' + (r.cas === 1 ? 'Case 1' : r.cas === 2 ? 'Case 2' : 'Case 3') + ': ' + r.why.replace('a > b^k', '$a > b^k$').replace('a = b^k', '$a = b^k$').replace('a < b^k', '$a < b^k$') + (r.cas === 3 ? ' (regularity $a f(n/b) \\le c f(n)$ holds with $c = a/b^k = ' + (Math.round(r.r * 1000) / 1000) + ' < 1$.)' : '') + '</p>';
    h += '<p><b>$T(n) = \\Theta(' + r.ans + ')$</b></p>';
    q('out').innerHTML = h;
    if (window.renderMath) window.renderMath(q('out'));
    if (p === 0) {
      lv = '<div class="tw"><table><tr><th>Level i</th><th>Nodes a^i</th><th>Size of each</th><th>Level cost / n^k</th></tr>';
      for (i = 0; i <= 4; i++) lv += '<tr><td>' + i + '</td><td>' + (Math.round(Math.pow(a, i) * 1000) / 1000) + '</td><td>n/' + (Math.round(Math.pow(b, i) * 1000) / 1000) + '</td><td>' + (Math.round(Math.pow(r.r, i) * 10000) / 10000) + '</td></tr>';
      lv += '</table></div><p>Each level costs ' + (Math.round(r.r * 10000) / 10000) + ' times the level above: ' + (r.r > 1 + 1e-9 ? 'growing, so the leaves dominate.' : r.r < 1 - 1e-9 ? 'shrinking, so the root dominates.' : 'equal, so multiply one level by the number of levels (log n).') + '</p>';
      q('tree').innerHTML = lv;
    } else q('tree').textContent = 'With a log factor the level costs are not an exact geometric series; the simplified master theorem still applies as shown.';
  }
  q('go').addEventListener('click', go);
  go();
})(root); }
});

COURSE.lessons.push({
  id: "m3-5",
  mod: 3,
  title: "Searching: linear search and binary search (iterative and recursive) with applications",
  min: 50,
  hy: true,
  html: String.raw`
<p class="lead">Searching means finding the location LOC of a given ITEM in a collection, or reporting that it is absent. Linear search works on anything; binary search needs sorted data with direct access, and in return cuts the work from $n$ to about $\log_2 n$ comparisons.</p>

<h2>1. Linear (sequential) search</h2>
<p>Compare ITEM with each element in turn, from the first, until it is found or the list ends.</p>
<div class="box def"><p class="t">Key idea: algorithm LINEAR(DATA, N, ITEM, LOC) (textbook form)</p>
<pre><code>1. Set LOC := 0 and K := 1.
2. Repeat while K &lt;= N and LOC = 0:
       If ITEM = DATA[K], then: Set LOC := K.
       Set K := K + 1.
3. If LOC = 0, then: Write: ITEM is not in the array.
   Else: Write: LOC is the location of ITEM.
4. Exit.</code></pre></div>
<pre><code>/* Linear search: returns index of key, or -1 */
int linear_search(int a[], int n, int key) {
    int i;
    for (i = 0; i &lt; n; i++)
        if (a[i] == key)
            return i;
    return -1;
}</code></pre>
<p>Run on <code>34 7 19 52 7 88 41</code>: <code>linear_search(52) = 3</code>, <code>linear_search(7) = 1</code> (the first 7), <code>linear_search(60) = -1</code>.</p>

<h3>Sentinel search</h3>
<p>The loop above makes two tests per element (<code>i &lt; n</code> and <code>a[i] == key</code>). Placing the key itself at the end as a <b>sentinel</b> guarantees the scan stops, so only one test per element is needed:</p>
<pre><code>int sentinel_search(int a[], int n, int key) {
    int last = a[n - 1], i = 0;
    a[n - 1] = key;                 /* plant the key at the end */
    while (a[i] != key)
        i++;
    a[n - 1] = last;                /* restore */
    if (i &lt; n - 1 || last == key)
        return i;
    return -1;
}</code></pre>
<p>Output on the same array: <code>sentinel_search(52) = 3</code>, <code>(41) = 6</code>, <code>(60) = -1</code>. It roughly halves the number of tests but is still $\Theta(n)$.</p>
<div class="box formula"><p class="t">Key idea: linear search complexity</p>
<ul>
<li>Best case: 1 comparison, $\Theta(1)$. Worst case (last or absent): $n$, $\Theta(n)$. Average successful: $\frac{n+1}{2}$, $\Theta(n)$.</li>
<li>Space: $O(1)$. Works on <b>unsorted</b> data and on <b>linked lists</b>. Recursive version: $T(n) = T(n-1) + c$, $O(n)$ stack.</li>
</ul></div>

<h2>2. Binary search</h2>
<p>If the array is <b>sorted</b>, compare ITEM with the middle element. If equal, done; if smaller, it can only be in the left half; if larger, only in the right half. Each comparison throws away half of what is left, as when you look up a word in a dictionary.</p>
<div class="box def"><p class="t">Key idea: algorithm BINARY(DATA, LB, UB, ITEM, LOC)</p>
<pre><code>1. Set BEG := LB, END := UB and MID := INT((BEG + END) / 2).
2. Repeat steps 3 and 4 while BEG &lt;= END and DATA[MID] != ITEM.
3.     If ITEM &lt; DATA[MID], then: Set END := MID - 1.
       Else: Set BEG := MID + 1.
4.     Set MID := INT((BEG + END) / 2).
5. If DATA[MID] = ITEM, then: Set LOC := MID.
   Else: Set LOC := NULL.
6. Exit.</code></pre>
<p><b>Conditions:</b> (1) the list must be sorted; (2) we need direct access to the middle element, so it suits arrays, not linked lists.</p></div>

<h3>Iterative C function</h3>
<pre><code>int binary_search(int a[], int n, int key) {
    int low = 0, high = n - 1, mid;
    while (low &lt;= high) {
        mid = low + (high - low) / 2;    /* same as (low+high)/2, no overflow */
        if (a[mid] == key)
            return mid;
        else if (key &lt; a[mid])
            high = mid - 1;              /* search left half  */
        else
            low = mid + 1;               /* search right half */
    }
    return -1;                           /* low &gt; high: not found */
}</code></pre>

<h3>Recursive C function</h3>
<pre><code>int rbinary_search(int a[], int low, int high, int key) {
    int mid;
    if (low &gt; high)
        return -1;                       /* base case: empty range */
    mid = low + (high - low) / 2;
    if (a[mid] == key)
        return mid;
    if (key &lt; a[mid])
        return rbinary_search(a, low, mid - 1, key);
    return rbinary_search(a, mid + 1, high, key);
}</code></pre>
<p>Called as <code>rbinary_search(a, 0, n - 1, key)</code>. On the array below it returned 9 for key 63 and -1 for key 64.</p>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Search for 42 in a[0..10] = 5, 9, 13, 18, 24, 31, 37, 42, 50, 63, 71 using binary search. Show low, high, mid at each step.</p>
<p class="sol">Solution</p>
<div class="tw"><table><tr><th>Step</th><th>low</th><th>high</th><th>mid</th><th>a[mid]</th><th class="l">Decision</th></tr>
<tr><td>1</td><td>0</td><td>10</td><td>5</td><td>31</td><td class="l">42 &gt; 31: low = 6</td></tr>
<tr><td>2</td><td>6</td><td>10</td><td>8</td><td>50</td><td class="l">42 &lt; 50: high = 7</td></tr>
<tr><td>3</td><td>6</td><td>7</td><td>6</td><td>37</td><td class="l">42 &gt; 37: low = 7</td></tr>
<tr><td>4</td><td>7</td><td>7</td><td>7</td><td>42</td><td class="l">found</td></tr></table></div>
<ol><li>The table is exactly what the instrumented C program printed: <code>low=0 high=10 mid=5 a[mid]=31</code>, ..., <code>result = 7</code>.</li></ol>
<p class="ans">Answer: 42 is at index 7 (position 8), found after 4 comparisons with array elements. Linear search would need 8.</p></div>

<h3>Picture it: the range halves every step</h3>
<svg class="fig" viewBox="0 0 680 262" role="img" aria-label="Binary search for 42: the range low..high halves each step until a[mid] equals 42 at index 7">
<text x="84.0" y="16" text-anchor="middle" font-size="11" class="t-mute">0</text>
<text x="132.0" y="16" text-anchor="middle" font-size="11" class="t-mute">1</text>
<text x="180.0" y="16" text-anchor="middle" font-size="11" class="t-mute">2</text>
<text x="228.0" y="16" text-anchor="middle" font-size="11" class="t-mute">3</text>
<text x="276.0" y="16" text-anchor="middle" font-size="11" class="t-mute">4</text>
<text x="324.0" y="16" text-anchor="middle" font-size="11" class="t-mute">5</text>
<text x="372.0" y="16" text-anchor="middle" font-size="11" class="t-mute">6</text>
<text x="420.0" y="16" text-anchor="middle" font-size="11" class="t-mute">7</text>
<text x="468.0" y="16" text-anchor="middle" font-size="11" class="t-mute">8</text>
<text x="516.0" y="16" text-anchor="middle" font-size="11" class="t-mute">9</text>
<text x="564.0" y="16" text-anchor="middle" font-size="11" class="t-mute">10</text>
<text x="4" y="48" font-size="12" class="t-acc">step 1</text>
<rect x="62" y="26" width="44" height="30" rx="4" class="s-blue f-blue" stroke-width="1.5"/>
<text x="84.0" y="46" text-anchor="middle" font-size="13" class="t-blue">5</text>
<rect x="110" y="26" width="44" height="30" rx="4" class="s-blue f-blue" stroke-width="1.5"/>
<text x="132.0" y="46" text-anchor="middle" font-size="13" class="t-blue">9</text>
<rect x="158" y="26" width="44" height="30" rx="4" class="s-blue f-blue" stroke-width="1.5"/>
<text x="180.0" y="46" text-anchor="middle" font-size="13" class="t-blue">13</text>
<rect x="206" y="26" width="44" height="30" rx="4" class="s-blue f-blue" stroke-width="1.5"/>
<text x="228.0" y="46" text-anchor="middle" font-size="13" class="t-blue">18</text>
<rect x="254" y="26" width="44" height="30" rx="4" class="s-blue f-blue" stroke-width="1.5"/>
<text x="276.0" y="46" text-anchor="middle" font-size="13" class="t-blue">24</text>
<rect x="302" y="26" width="44" height="30" rx="4" class="s-amber f-amber" stroke-width="1.5"/>
<text x="324.0" y="46" text-anchor="middle" font-size="13" class="t-amber">31</text>
<rect x="350" y="26" width="44" height="30" rx="4" class="s-blue f-blue" stroke-width="1.5"/>
<text x="372.0" y="46" text-anchor="middle" font-size="13" class="t-blue">37</text>
<rect x="398" y="26" width="44" height="30" rx="4" class="s-blue f-blue" stroke-width="1.5"/>
<text x="420.0" y="46" text-anchor="middle" font-size="13" class="t-blue">42</text>
<rect x="446" y="26" width="44" height="30" rx="4" class="s-blue f-blue" stroke-width="1.5"/>
<text x="468.0" y="46" text-anchor="middle" font-size="13" class="t-blue">50</text>
<rect x="494" y="26" width="44" height="30" rx="4" class="s-blue f-blue" stroke-width="1.5"/>
<text x="516.0" y="46" text-anchor="middle" font-size="13" class="t-blue">63</text>
<rect x="542" y="26" width="44" height="30" rx="4" class="s-blue f-blue" stroke-width="1.5"/>
<text x="564.0" y="46" text-anchor="middle" font-size="13" class="t-blue">71</text>
<text x="324.0" y="71" text-anchor="middle" font-size="11" class="t-mute">low=0, high=10, mid=5: 42 &gt; 31: go right</text>
<text x="4" y="104" font-size="12" class="t-acc">step 2</text>
<rect x="62" y="82" width="44" height="30" rx="4" class="s-gray f-gray" stroke-width="1.5" opacity="0.45"/>
<text x="84.0" y="102" text-anchor="middle" font-size="13" class="t-gray">5</text>
<rect x="110" y="82" width="44" height="30" rx="4" class="s-gray f-gray" stroke-width="1.5" opacity="0.45"/>
<text x="132.0" y="102" text-anchor="middle" font-size="13" class="t-gray">9</text>
<rect x="158" y="82" width="44" height="30" rx="4" class="s-gray f-gray" stroke-width="1.5" opacity="0.45"/>
<text x="180.0" y="102" text-anchor="middle" font-size="13" class="t-gray">13</text>
<rect x="206" y="82" width="44" height="30" rx="4" class="s-gray f-gray" stroke-width="1.5" opacity="0.45"/>
<text x="228.0" y="102" text-anchor="middle" font-size="13" class="t-gray">18</text>
<rect x="254" y="82" width="44" height="30" rx="4" class="s-gray f-gray" stroke-width="1.5" opacity="0.45"/>
<text x="276.0" y="102" text-anchor="middle" font-size="13" class="t-gray">24</text>
<rect x="302" y="82" width="44" height="30" rx="4" class="s-gray f-gray" stroke-width="1.5" opacity="0.45"/>
<text x="324.0" y="102" text-anchor="middle" font-size="13" class="t-gray">31</text>
<rect x="350" y="82" width="44" height="30" rx="4" class="s-blue f-blue" stroke-width="1.5"/>
<text x="372.0" y="102" text-anchor="middle" font-size="13" class="t-blue">37</text>
<rect x="398" y="82" width="44" height="30" rx="4" class="s-blue f-blue" stroke-width="1.5"/>
<text x="420.0" y="102" text-anchor="middle" font-size="13" class="t-blue">42</text>
<rect x="446" y="82" width="44" height="30" rx="4" class="s-amber f-amber" stroke-width="1.5"/>
<text x="468.0" y="102" text-anchor="middle" font-size="13" class="t-amber">50</text>
<rect x="494" y="82" width="44" height="30" rx="4" class="s-blue f-blue" stroke-width="1.5"/>
<text x="516.0" y="102" text-anchor="middle" font-size="13" class="t-blue">63</text>
<rect x="542" y="82" width="44" height="30" rx="4" class="s-blue f-blue" stroke-width="1.5"/>
<text x="564.0" y="102" text-anchor="middle" font-size="13" class="t-blue">71</text>
<text x="468.0" y="127" text-anchor="middle" font-size="11" class="t-mute">low=6, high=10, mid=8: 42 &lt; 50: go left</text>
<text x="4" y="160" font-size="12" class="t-acc">step 3</text>
<rect x="62" y="138" width="44" height="30" rx="4" class="s-gray f-gray" stroke-width="1.5" opacity="0.45"/>
<text x="84.0" y="158" text-anchor="middle" font-size="13" class="t-gray">5</text>
<rect x="110" y="138" width="44" height="30" rx="4" class="s-gray f-gray" stroke-width="1.5" opacity="0.45"/>
<text x="132.0" y="158" text-anchor="middle" font-size="13" class="t-gray">9</text>
<rect x="158" y="138" width="44" height="30" rx="4" class="s-gray f-gray" stroke-width="1.5" opacity="0.45"/>
<text x="180.0" y="158" text-anchor="middle" font-size="13" class="t-gray">13</text>
<rect x="206" y="138" width="44" height="30" rx="4" class="s-gray f-gray" stroke-width="1.5" opacity="0.45"/>
<text x="228.0" y="158" text-anchor="middle" font-size="13" class="t-gray">18</text>
<rect x="254" y="138" width="44" height="30" rx="4" class="s-gray f-gray" stroke-width="1.5" opacity="0.45"/>
<text x="276.0" y="158" text-anchor="middle" font-size="13" class="t-gray">24</text>
<rect x="302" y="138" width="44" height="30" rx="4" class="s-gray f-gray" stroke-width="1.5" opacity="0.45"/>
<text x="324.0" y="158" text-anchor="middle" font-size="13" class="t-gray">31</text>
<rect x="350" y="138" width="44" height="30" rx="4" class="s-amber f-amber" stroke-width="1.5"/>
<text x="372.0" y="158" text-anchor="middle" font-size="13" class="t-amber">37</text>
<rect x="398" y="138" width="44" height="30" rx="4" class="s-blue f-blue" stroke-width="1.5"/>
<text x="420.0" y="158" text-anchor="middle" font-size="13" class="t-blue">42</text>
<rect x="446" y="138" width="44" height="30" rx="4" class="s-gray f-gray" stroke-width="1.5" opacity="0.45"/>
<text x="468.0" y="158" text-anchor="middle" font-size="13" class="t-gray">50</text>
<rect x="494" y="138" width="44" height="30" rx="4" class="s-gray f-gray" stroke-width="1.5" opacity="0.45"/>
<text x="516.0" y="158" text-anchor="middle" font-size="13" class="t-gray">63</text>
<rect x="542" y="138" width="44" height="30" rx="4" class="s-gray f-gray" stroke-width="1.5" opacity="0.45"/>
<text x="564.0" y="158" text-anchor="middle" font-size="13" class="t-gray">71</text>
<text x="396.0" y="183" text-anchor="middle" font-size="11" class="t-mute">low=6, high=7, mid=6: 42 &gt; 37: go right</text>
<text x="4" y="216" font-size="12" class="t-acc">step 4</text>
<rect x="62" y="194" width="44" height="30" rx="4" class="s-gray f-gray" stroke-width="1.5" opacity="0.45"/>
<text x="84.0" y="214" text-anchor="middle" font-size="13" class="t-gray">5</text>
<rect x="110" y="194" width="44" height="30" rx="4" class="s-gray f-gray" stroke-width="1.5" opacity="0.45"/>
<text x="132.0" y="214" text-anchor="middle" font-size="13" class="t-gray">9</text>
<rect x="158" y="194" width="44" height="30" rx="4" class="s-gray f-gray" stroke-width="1.5" opacity="0.45"/>
<text x="180.0" y="214" text-anchor="middle" font-size="13" class="t-gray">13</text>
<rect x="206" y="194" width="44" height="30" rx="4" class="s-gray f-gray" stroke-width="1.5" opacity="0.45"/>
<text x="228.0" y="214" text-anchor="middle" font-size="13" class="t-gray">18</text>
<rect x="254" y="194" width="44" height="30" rx="4" class="s-gray f-gray" stroke-width="1.5" opacity="0.45"/>
<text x="276.0" y="214" text-anchor="middle" font-size="13" class="t-gray">24</text>
<rect x="302" y="194" width="44" height="30" rx="4" class="s-gray f-gray" stroke-width="1.5" opacity="0.45"/>
<text x="324.0" y="214" text-anchor="middle" font-size="13" class="t-gray">31</text>
<rect x="350" y="194" width="44" height="30" rx="4" class="s-gray f-gray" stroke-width="1.5" opacity="0.45"/>
<text x="372.0" y="214" text-anchor="middle" font-size="13" class="t-gray">37</text>
<rect x="398" y="194" width="44" height="30" rx="4" class="s-green f-green" stroke-width="1.5"/>
<text x="420.0" y="214" text-anchor="middle" font-size="13" class="t-green">42</text>
<rect x="446" y="194" width="44" height="30" rx="4" class="s-gray f-gray" stroke-width="1.5" opacity="0.45"/>
<text x="468.0" y="214" text-anchor="middle" font-size="13" class="t-gray">50</text>
<rect x="494" y="194" width="44" height="30" rx="4" class="s-gray f-gray" stroke-width="1.5" opacity="0.45"/>
<text x="516.0" y="214" text-anchor="middle" font-size="13" class="t-gray">63</text>
<rect x="542" y="194" width="44" height="30" rx="4" class="s-gray f-gray" stroke-width="1.5" opacity="0.45"/>
<text x="564.0" y="214" text-anchor="middle" font-size="13" class="t-gray">71</text>
<text x="420.0" y="239" text-anchor="middle" font-size="11" class="t-mute">low=7, high=7, mid=7: found at index 7</text>
</svg>
<p>Blue cells are still candidates, the amber cell is a[mid] being compared, grey cells have been thrown away. Each comparison removes about half of the blue cells, which is where $\log_2 n$ comes from.</p>
<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">In the same array search for 20 (not present).</p>
<p class="sol">Solution</p>
<div class="tw"><table><tr><th>Step</th><th>low</th><th>high</th><th>mid</th><th>a[mid]</th><th class="l">Decision</th></tr>
<tr><td>1</td><td>0</td><td>10</td><td>5</td><td>31</td><td class="l">20 &lt; 31: high = 4</td></tr>
<tr><td>2</td><td>0</td><td>4</td><td>2</td><td>13</td><td class="l">20 &gt; 13: low = 3</td></tr>
<tr><td>3</td><td>3</td><td>4</td><td>3</td><td>18</td><td class="l">20 &gt; 18: low = 4</td></tr>
<tr><td>4</td><td>4</td><td>4</td><td>4</td><td>24</td><td class="l">20 &lt; 24: high = 3</td></tr>
<tr><td>5</td><td>4</td><td>3</td><td>-</td><td>-</td><td class="l">low &gt; high: stop</td></tr></table></div>
<p class="ans">Answer: not found (return -1) after 4 comparisons. Note that low = 4 is where 20 would have to be inserted to keep the array sorted.</p></div>

<div class="tool"><p class="tt">Binary search tracer <span>type a sorted list and a key; shaded cells are the current range low..high, the bracketed value is a[mid]</span></p>
<div class="row"><label>Sorted array <input data-x="arr" value="5 9 13 18 24 31 37 42 50 63 71" style="width:260px"></label> <label>Key <input data-x="key" type="number" value="42" style="width:80px"></label></div>
<div class="row"><label>Variant <select data-x="var"><option value="std">standard (any match)</option><option value="first">first occurrence</option><option value="last">last occurrence</option></select></label> <button class="btn" data-x="go">Trace</button></div>
<div class="out" data-x="out"></div>
<div class="out" data-x="sum"></div>
</div>

<h2>3. Analysis of binary search</h2>
<p>Each iteration does one three-way comparison and halves the range. After $k$ iterations at most $n/2^k$ elements remain; the search must end once fewer than one remains.</p>
<div class="box formula"><p class="t">Key idea: binary search complexity</p>
<ul>
<li>Recurrence: $T(n) = T(n/2) + 1$, $T(1) = 1$ $\Rightarrow$ $T(n) = \log_2 n + 1$.</li>
<li>Worst case (successful or not): $\lfloor \log_2 n \rfloor + 1$ comparisons, $\Theta(\log n)$. Best case: 1 (the key is the first middle).</li>
<li>Average successful: also $\Theta(\log n)$, about $\log_2 n - 1$ for large $n$.</li>
<li>Space: iterative $O(1)$; recursive $O(\log n)$ stack.</li>
</ul></div>
<div class="tw"><table>
<tr><th>n</th><th>10</th><th>100</th><th>1000</th><th>$10^6$</th><th>$10^9$</th></tr>
<tr><td>Worst case, linear search</td><td>10</td><td>100</td><td>1000</td><td>$10^6$</td><td>$10^9$</td></tr>
<tr><td>Worst case, binary search $\lfloor\log_2 n\rfloor + 1$</td><td>4</td><td>7</td><td>10</td><td>20</td><td>30</td></tr>
</table></div>
<p>The comparison (decision) tree shows every possible run. For 7 sorted elements:</p>
<svg viewBox="0 -6 620 181" class="fig" role="img" aria-label="Binary search comparison tree for 7 sorted elements 10 to 70: root 40, then 20 and 60, then 10, 30, 50, 70" style="max-width:620px"><line x1="280" y1="39" x2="150" y2="71" stroke="currentColor"/><text x="205.0" y="57.0" fill="currentColor" font-size="11" class="t-blue">&lt;</text><line x1="280" y1="39" x2="410" y2="71" stroke="currentColor"/><text x="351.0" y="57.0" fill="currentColor" font-size="11" class="t-red">&gt;</text><line x1="150" y1="99" x2="85" y2="131" stroke="currentColor"/><text x="107.5" y="117.0" fill="currentColor" font-size="11" class="t-blue">&lt;</text><line x1="150" y1="99" x2="215" y2="131" stroke="currentColor"/><text x="188.5" y="117.0" fill="currentColor" font-size="11" class="t-red">&gt;</text><line x1="410" y1="99" x2="345" y2="131" stroke="currentColor"/><text x="367.5" y="117.0" fill="currentColor" font-size="11" class="t-blue">&lt;</text><line x1="410" y1="99" x2="475" y2="131" stroke="currentColor"/><text x="448.5" y="117.0" fill="currentColor" font-size="11" class="t-red">&gt;</text><circle cx="280" cy="25" r="16" class="s-amber f-amber" stroke-width="2"/><text x="280" y="29" fill="currentColor" font-size="11" text-anchor="middle">40</text><text x="280" y="5" fill="currentColor" font-size="10" text-anchor="middle">[3]</text><circle cx="150" cy="85" r="16" class="s-blue f-blue" stroke-width="2"/><text x="150" y="89" fill="currentColor" font-size="11" text-anchor="middle">20</text><text x="150" y="65" fill="currentColor" font-size="10" text-anchor="middle">[1]</text><circle cx="410" cy="85" r="16" class="s-blue f-blue" stroke-width="2"/><text x="410" y="89" fill="currentColor" font-size="11" text-anchor="middle">60</text><text x="410" y="65" fill="currentColor" font-size="10" text-anchor="middle">[5]</text><circle cx="85" cy="145" r="16" class="s-green f-green" stroke-width="2"/><text x="85" y="149" fill="currentColor" font-size="11" text-anchor="middle">10</text><text x="85" y="125" fill="currentColor" font-size="10" text-anchor="middle">[0]</text><circle cx="215" cy="145" r="16" class="s-green f-green" stroke-width="2"/><text x="215" y="149" fill="currentColor" font-size="11" text-anchor="middle">30</text><text x="215" y="125" fill="currentColor" font-size="10" text-anchor="middle">[2]</text><circle cx="345" cy="145" r="16" class="s-green f-green" stroke-width="2"/><text x="345" y="149" fill="currentColor" font-size="11" text-anchor="middle">50</text><text x="345" y="125" fill="currentColor" font-size="10" text-anchor="middle">[4]</text><circle cx="475" cy="145" r="16" class="s-green f-green" stroke-width="2"/><text x="475" y="149" fill="currentColor" font-size="11" text-anchor="middle">70</text><text x="475" y="125" fill="currentColor" font-size="10" text-anchor="middle">[6]</text><text x="520" y="29" class="t-amber" font-size="11">1 comparison</text><text x="520" y="89" class="t-blue" font-size="11">2 comparisons</text><text x="520" y="149" class="t-green" font-size="11">3 comparisons</text></svg>
<p>Any element is found in at most 3 comparisons (the height of the tree); the average over the 7 elements is $(1 \cdot 1 + 2 \cdot 2 + 4 \cdot 3)/7 = 17/7 \approx 2.43$. For the 11-element array above, running the search for every element gives comparison counts 3, 4, 2, 3, 4, 1, 3, 4, 2, 3, 4: total 33, average exactly 3.</p>

<h3>Step through: the recursive version, searching for 64 (absent)</h3>
<div class="steps">
<div class="st"><b>Call 1:</b> rbinary_search(a, 0, 10, 64). mid = 5, a[5] = 31. 64 &gt; 31, so return rbinary_search(a, 6, 10, 64).</div>
<div class="st"><b>Call 2:</b> low = 6, high = 10, mid = 8, a[8] = 50. 64 &gt; 50: recurse on (9, 10).</div>
<div class="st"><b>Call 3:</b> low = 9, high = 10, mid = 9, a[9] = 63. 64 &gt; 63: recurse on (10, 10).</div>
<div class="st"><b>Call 4:</b> low = high = 10, mid = 10, a[10] = 71. 64 &lt; 71: recurse on (10, 9).</div>
<div class="st"><b>Call 5:</b> low = 10 &gt; high = 9: the range is empty, return -1. Each earlier call returns that -1 unchanged (tail recursion). 4 element comparisons, 5 stack frames at the deepest point: $O(\log n)$ space. (The compiled program printed exactly these five calls.)</div>
</div>
<h2>4. Applications and variations of binary search</h2>
<ul>
<li><b>Searching a dictionary, phone directory, sorted roll list, or a database index.</b></li>
<li><b>First / last occurrence</b> in an array with duplicates: when a match is found, record it and keep searching to the left (for first) or right (for last). Count of a key = last - first + 1.</li>
<li><b>Insertion position (lower bound):</b> when the search fails, <code>low</code> is the index where the key should be inserted.</li>
<li><b>Searching on the answer:</b> any yes/no question that is false up to some point and true afterwards can be binary searched, e.g. the integer square root.</li>
<li><b>Debugging:</b> finding the first bad version among $n$ versions in $\log_2 n$ tests (git bisect).</li>
</ul>
<pre><code>int first_occurrence(int a[], int n, int key) {
    int low = 0, high = n - 1, mid, ans = -1;
    while (low &lt;= high) {
        mid = low + (high - low) / 2;
        if (a[mid] == key) { ans = mid; high = mid - 1; }   /* keep looking left */
        else if (key &lt; a[mid]) high = mid - 1;
        else low = mid + 1;
    }
    return ans;
}
/* last_occurrence: same, but on a match set ans = mid; low = mid + 1; */

int isqrt(int x) {               /* largest r with r*r &lt;= x */
    int low = 0, high = x, mid, ans = 0;
    while (low &lt;= high) {
        mid = low + (high - low) / 2;
        if ((long)mid * mid &lt;= x) { ans = mid; low = mid + 1; }
        else high = mid - 1;
    }
    return ans;
}</code></pre>
<p>Output for d = 2, 4, 4, 4, 7, 9, 9, 12: <code>first(4) = 1, last(4) = 3, count(4) = 3</code>; <code>first(9) = 5, last(9) = 6</code>; <code>first(5) = -1</code>. And <code>isqrt(50) = 7, isqrt(81) = 9, isqrt(1000000) = 1000</code>.</p>

<h2>5. Linear versus binary search</h2>
<div class="tw"><table>
<tr><th class="l">Point</th><th class="l">Linear search</th><th class="l">Binary search</th></tr>
<tr><td class="l">Data must be sorted?</td><td class="l">no</td><td class="l">yes</td></tr>
<tr><td class="l">Data structure</td><td class="l">array or linked list</td><td class="l">array (needs direct access to the middle)</td></tr>
<tr><td class="l">Worst case</td><td class="l">$n$ comparisons, $O(n)$</td><td class="l">$\lfloor\log_2 n\rfloor + 1$, $O(\log n)$</td></tr>
<tr><td class="l">Best case</td><td class="l">1</td><td class="l">1</td></tr>
<tr><td class="l">Average</td><td class="l">$(n+1)/2$</td><td class="l">about $\log_2 n$</td></tr>
<tr><td class="l">Approach</td><td class="l">sequential, brute force</td><td class="l">divide and conquer (decrease by half)</td></tr>
<tr><td class="l">Good for</td><td class="l">small or unsorted lists, one-off searches</td><td class="l">large sorted lists searched many times</td></tr>
</table></div>
<p>If a list is searched only once, sorting it first ($O(n \log n)$) and then binary searching costs more than one linear search ($O(n)$). Sorting pays off when there are many searches.</p>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">A sorted array has 2000 elements. What is the maximum number of comparisons for binary search? How many for linear search?</p>
<p class="sol">Solution</p>
<ol><li>$2^{10} = 1024 \le 2000 &lt; 2048 = 2^{11}$, so $\lfloor \log_2 2000 \rfloor = 10$.</li>
<li>Binary search worst case $= 10 + 1 = 11$. Linear search worst case $= 2000$.</li></ol>
<p class="ans">Answer: 11 comparisons for binary search against 2000 for linear search.</p></div>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">For d = 2, 4, 4, 4, 7, 9, 9, 12 trace first_occurrence(d, 8, 4).</p>
<p class="sol">Solution</p>
<ol><li>low = 0, high = 7: mid = 3, d[3] = 4 = key: ans = 3, high = 2.</li>
<li>low = 0, high = 2: mid = 1, d[1] = 4 = key: ans = 1, high = 0.</li>
<li>low = 0, high = 0: mid = 0, d[0] = 2 &lt; 4: low = 1. Now low &gt; high: stop.</li></ol>
<p class="ans">Answer: first occurrence at index 1 (matches the program output). The ordinary binary search would have stopped at index 3.</p></div>

<div class="wex"><p class="lab">Worked example 5</p>
<p class="q">Write a function that returns the first index whose value is $\ge$ key (lower bound), and trace it for key 40 in 5, 9, 13, 18, 24, 31, 37, 42, 50, 63, 71.</p>
<p class="sol">Solution</p>
<pre><code>int lower_bound(int a[], int n, int key) { /* first index with a[i] &gt;= key */
    int low = 0, high = n - 1, mid, ans = n;
    while (low &lt;= high) {
        mid = low + (high - low) / 2;
        if (a[mid] &gt;= key) { ans = mid; high = mid - 1; }
        else low = mid + 1;
    }
    return ans;
}</code></pre>
<ol><li>low 0, high 10, mid 5: 31 &lt; 40, low = 6.</li>
<li>low 6, high 10, mid 8: 50 $\ge$ 40, ans = 8, high = 7.</li>
<li>low 6, high 7, mid 6: 37 &lt; 40, low = 7.</li>
<li>low 7, high 7, mid 7: 42 $\ge$ 40, ans = 7, high = 6. Loop ends.</li></ol>
<p class="ans">Answer: 7 (insert 40 before 42). The compiled function also gave lower_bound(42) = 7, lower_bound(4) = 0 and lower_bound(80) = 11 = n (after the last element).</p></div>

<div class="wex"><p class="lab">Worked example 6</p>
<p class="q">Binary search on the answer: find the integer square root of 50 (largest $r$ with $r^2 \le 50$) without calling sqrt.</p>
<p class="sol">Solution</p>
<pre><code>int isqrt(int x) {            /* largest r with r*r &lt;= x */
    int low = 0, high = x, mid, ans = 0;
    while (low &lt;= high) {
        mid = low + (high - low) / 2;
        if ((long long)mid * mid &lt;= x) { ans = mid; low = mid + 1; }
        else high = mid - 1;
    }
    return ans;
}</code></pre>
<ol><li>(0, 50) mid 25: 625 &gt; 50, high = 24. (0, 24) mid 12: 144 &gt; 50, high = 11.</li>
<li>(0, 11) mid 5: 25 $\le$ 50, ans = 5, low = 6. (6, 11) mid 8: 64 &gt; 50, high = 7.</li>
<li>(6, 7) mid 6: 36 $\le$ 50, ans = 6, low = 7. (7, 7) mid 7: 49 $\le$ 50, ans = 7, low = 8. Stop.</li></ol>
<p class="ans">Answer: 7, in 6 iterations instead of up to 50 with a linear scan. The question "is $r^2 \le x$?" is true then false as $r$ grows, which is all binary search needs. (Cast to long long so mid*mid cannot overflow: isqrt(2147395600) = 46340.)</p></div>

<div class="wex"><p class="lab">Worked example 7</p>
<p class="q">A sorted array has 2000 elements. Using the decision tree, what is the maximum number of comparisons of a successful and of an unsuccessful binary search? Check with a program.</p>
<p class="sol">Solution</p>
<ol><li>The decision tree has height $\lfloor \log_2 2000 \rfloor + 1 = 10 + 1 = 11$ ($2^{10} = 1024 \le 2000 &lt; 2048$).</li>
<li>Every search, successful or not, follows one root-to-node path, so at most 11 three-way comparisons.</li>
<li>A C program searched for every value from -1 to 4000 in the array 0, 2, 4, ..., 3998 and the largest count it saw was 11.</li></ol>
<p class="ans">Answer: 11 in both cases (linear search: up to 2000).</p></div>

<div class="reveal"><button type="button" class="btn">Try it first: why does binary search fail on a linked list?</button><div hidden>
<p>The algorithm is still correct, but reaching the middle node needs following $n/2$ links, then $n/4$, and so on: $n/2 + n/4 + \dots \approx n$ link steps. So the time becomes $\Theta(n)$, no better than linear search. Binary search needs <b>random access</b> (an array) as well as sorted data.</p></div></div>

<h3>Linear or binary? A decision table</h3>
<div class="tw"><table>
<tr><th class="l">Situation</th><th class="l">Use</th><th class="l">Why</th></tr>
<tr><td class="l">Unsorted data, searched once</td><td class="l g">linear</td><td class="l">sorting first costs $n\log n$ &gt; $n$</td></tr>
<tr><td class="l">Sorted array, many searches</td><td class="l g">binary</td><td class="l">$\log n$ each</td></tr>
<tr><td class="l">Unsorted data, $k$ searches with $k$ large</td><td class="l y">sort once, then binary</td><td class="l">$n\log n + k\log n$ beats $kn$ when $k &gt; \log n$</td></tr>
<tr><td class="l">Sorted linked list</td><td class="l r">linear</td><td class="l">no random access</td></tr>
<tr><td class="l">Small $n$ (say under 10)</td><td class="l y">either</td><td class="l">constants dominate</td></tr>
</table></div>
<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Applying binary search to an unsorted array. It may report "not found" for an element that is present.</li>
<li>Writing <code>while (low &lt; high)</code>: it skips the last one-element range and misses keys. Use <code>&lt;=</code> with <code>high = mid - 1</code> / <code>low = mid + 1</code>.</li>
<li>Writing <code>low = mid</code> or <code>high = mid</code>: the range may stop shrinking, giving an infinite loop.</li>
<li>Forgetting <code>return</code> before the recursive calls in rbinary_search; the result is then lost.</li>
<li>Saying binary search works on linked lists in $O(\log n)$. Finding the middle of a linked list costs $O(n)$.</li>
</ul></div>
<div class="box tip"><p class="t">Exam tip: tracing binary search</p>
<p>Draw a table with columns low, high, mid, a[mid] and decision, one row per comparison, and finish with the returned index (or -1 and the final low and high). State the number of comparisons and compare it with $\lfloor\log_2 n\rfloor + 1$.</p></div>
<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Two preconditions of binary search</div><div class="bk">Sorted data and random access (an array)</div></div>
<div class="flip"><div class="fr">Worst-case comparisons, binary search, n elements</div><div class="bk">$\lfloor\log_2 n\rfloor + 1$ (7 for 100, 10 for 1000, 11 for 2000)</div></div>
<div class="flip"><div class="fr">Average successful linear search</div><div class="bk">$(n+1)/2$ comparisons</div></div>
<div class="flip"><div class="fr">Recurrence of recursive binary search</div><div class="bk">$T(n) = T(n/2) + 1$: $\Theta(\log n)$ time, $\Theta(\log n)$ stack</div></div>
<div class="flip"><div class="fr">Safe midpoint</div><div class="bk">mid = low + (high - low) / 2 (no int overflow)</div></div>
<div class="flip"><div class="fr">After an unsuccessful binary search, low is</div><div class="bk">the insertion position of the key</div></div>
<div class="flip"><div class="fr">Sentinel linear search saves</div><div class="bk">the index check i &lt; n in every iteration (one comparison per step instead of two)</div></div>
<div class="flip"><div class="fr">Count of key in a sorted array in $O(\log n)$</div><div class="bk">last occurrence - first occurrence + 1</div></div>
</div>`,
  quiz: [
    {q: "Which condition is necessary for binary search?", o: ["The array must have distinct elements", "The data must be in a linked list", "The array size must be a power of 2", "The array must be sorted"], a: 3, w: "Binary search discards half of the range by comparing with the middle; that only works on sorted data."},
    {q: "The maximum number of comparisons binary search needs for $n = 1000$ is:", o: ["9", "1000", "500", "10"], a: 3, w: String.raw`$\lfloor \log_2 1000 \rfloor + 1 = 9 + 1 = 10$.`},
    {q: "Searching for 42 in 5 9 13 18 24 31 37 42 50 63 71 (indices 0 to 10), the first mid is:", o: ["index 5 (31)", "index 4 (24)", "index 6 (37)", "index 7 (42)"], a: 0, w: "(0 + 10)/2 = 5 and a[5] = 31."},
    {q: "The recurrence of recursive binary search is:", o: ["T(n) = T(n/2) + 1", "T(n) = 2T(n/2) + 1", "T(n) = T(n - 1) + 1", "T(n) = T(n/2) + n"], a: 0, w: String.raw`One recursive call on half the range plus a constant amount of work: $\Theta(\log n)$.`},
    {q: "The average number of comparisons for a successful linear search in n elements is:", o: ["1", "(n + 1)/2", "log n", "n"], a: 1, w: "If each position is equally likely, the expected position is (1 + 2 + ... + n)/n = (n + 1)/2."},
    {q: "Why is mid computed as low + (high - low)/2 instead of (low + high)/2?", o: ["It is faster", "It gives a different mid", "It avoids integer overflow when low + high exceeds INT_MAX", "It is required for recursion"], a: 2, w: "Both give the same value mathematically, but low + high can overflow for very large arrays."},
    {q: "Which data structure is unsuitable for O(log n) binary search?", o: ["sorted singly linked list", "sorted array", "sorted array of structures", "sorted array of strings"], a: 0, w: "Reaching the middle node of a linked list takes O(n) steps."},
    {q: "When an unsuccessful binary search ends (low > high), low equals:", o: ["-1", "mid", "n", "the index where the key should be inserted to keep the array sorted"], a: 3, w: "All elements before low are smaller than the key and all from low onward are larger: the insertion position."},
    {q: "Binary search for 64 in 5 9 13 18 24 31 37 42 50 63 71 (not present). How many element comparisons are made?", o: ["4", "3", "11", "5"], a: 0, w: "mid = 5 (31), 8 (50), 9 (63), 10 (71), then low = 10 &gt; high = 9 stops: 4 comparisons. 5 counts the final empty call as a comparison; 11 is linear search."},
    {q: "lower_bound(a, n, key) returns the first index with a[i] ≥ key. For 5 9 13 18 24 31 37 42 50 63 71 and key 80 it returns:", o: ["11 (= n)", "10", "-1", "0"], a: 0, w: "Every element is smaller than 80, so ans keeps its initial value n = 11, meaning \"insert at the end\". -1 is the convention of a plain search; 10 is the last valid index."},
    {q: "Integer square root of 50 by binary search on 0..50: the first mid is 25. The second mid is:", o: ["12", "37", "13", "24"], a: 0, w: "25² = 625 &gt; 50, so high = 24 and mid = 0 + (24 - 0)/2 = 12. 37 would follow if we went right; 24 is the new high, not mid."},
    {q: "Binary search on a sorted singly linked list of n nodes takes:", o: ["Θ(n) time, because reaching the middle needs link traversal", "Θ(log n) time", "Θ(n log n) time", "Θ(1) time"], a: 0, w: "Finding each middle costs n/2 + n/4 + ... ≈ n link steps. Θ(log n) assumes O(1) access to a[mid], which only arrays give."},
    {q: "For n = 2000 sorted elements, the maximum number of comparisons of binary search is:", o: ["11", "10", "1000", "12"], a: 0, w: "2^10 = 1024 ≤ 2000 &lt; 2048, so the height is floor(log2 2000) + 1 = 11. 10 forgets the +1; 1000 is half of linear search."},
    {q: "Why is mid = (low + high) / 2 dangerous for very large arrays?", o: ["low + high can overflow int", "It rounds the wrong way", "It is slower", "It only works for even n"], a: 0, w: "If low and high are both near INT_MAX their sum overflows and mid becomes negative. low + (high - low)/2 gives the same value without overflow. Rounding down is fine for either form."},
    {q: "The average number of comparisons for a successful binary search over all 7 elements of a 7-element sorted array is:", o: ["17/7 ≈ 2.43", "3", "4", "7/2"], a: 0, w: "In the decision tree 1 element needs 1 comparison, 2 need 2, 4 need 3: (1 + 4 + 12)/7 = 17/7. 3 is the worst case; 7/2 = 3.5 is roughly the linear-search average (n + 1)/2 = 4."},
    {q: "You must search an unsorted array of n elements k times. Sorting once and then using binary search is better than k linear searches roughly when:", o: ["k is larger than about log n", "k = 1", "n &lt; 10", "never"], a: 0, w: "Sort-then-search costs n log n + k log n; linear searches cost kn. The first wins once kn exceeds n log n, i.e. k &gt; log n. For a single search, linear is cheaper."}
  ],
  exam: [
    {q: "Write an iterative C function for binary search. Trace it to search for 63 and for 10 in the array 5, 9, 13, 18, 24, 31, 37, 42, 50, 63, 71, showing low, high and mid at every step. (10 marks)", m: 10, ans: String.raw`<pre><code>int binary_search(int a[], int n, int key) {
    int low = 0, high = n - 1, mid;
    while (low &lt;= high) {
        mid = low + (high - low) / 2;
        if (a[mid] == key) return mid;
        else if (key &lt; a[mid]) high = mid - 1;
        else low = mid + 1;
    }
    return -1;
}</code></pre>
<p><b>Search 63:</b></p>
<div class="tw"><table><tr><th>low</th><th>high</th><th>mid</th><th>a[mid]</th><th class="l">action</th></tr>
<tr><td>0</td><td>10</td><td>5</td><td>31</td><td class="l">63 &gt; 31: low = 6</td></tr>
<tr><td>6</td><td>10</td><td>8</td><td>50</td><td class="l">63 &gt; 50: low = 9</td></tr>
<tr><td>9</td><td>10</td><td>9</td><td>63</td><td class="l">found, return 9</td></tr></table></div>
<p><b>Search 10:</b></p>
<div class="tw"><table><tr><th>low</th><th>high</th><th>mid</th><th>a[mid]</th><th class="l">action</th></tr>
<tr><td>0</td><td>10</td><td>5</td><td>31</td><td class="l">10 &lt; 31: high = 4</td></tr>
<tr><td>0</td><td>4</td><td>2</td><td>13</td><td class="l">10 &lt; 13: high = 1</td></tr>
<tr><td>0</td><td>1</td><td>0</td><td>5</td><td class="l">10 &gt; 5: low = 1</td></tr>
<tr><td>1</td><td>1</td><td>1</td><td>9</td><td class="l">10 &gt; 9: low = 2</td></tr>
<tr><td>2</td><td>1</td><td>-</td><td>-</td><td class="l">low &gt; high: return -1</td></tr></table></div>
<p>63 is found at index 9 in 3 comparisons; 10 is absent, detected after 4 comparisons ($= \lfloor\log_2 11\rfloor + 1$). Both traces agree with the compiled program (rbinary_search(63) = 9).</p>`},
    {q: "Write a recursive C function for binary search. Derive its time complexity using a recurrence relation, and state its space complexity. Compare it with linear search. (10 marks)", m: 10, ans: String.raw`<pre><code>int rbinary_search(int a[], int low, int high, int key) {
    int mid;
    if (low &gt; high) return -1;                /* empty range */
    mid = low + (high - low) / 2;
    if (a[mid] == key) return mid;
    if (key &lt; a[mid]) return rbinary_search(a, low, mid - 1, key);
    return rbinary_search(a, mid + 1, high, key);
}</code></pre>
<p><b>Recurrence:</b> one comparison then one call on at most half the elements: $T(n) = T(n/2) + 1$, $T(1) = 1$.</p>
<p>Unroll: $T(n) = T(n/2) + 1 = T(n/4) + 2 = \dots = T(n/2^k) + k$. With $n/2^k = 1$, $k = \log_2 n$: $T(n) = \log_2 n + 1 = \Theta(\log n)$ (master theorem: $a = 1, b = 2, k = 0$, case 2). Best case $\Theta(1)$.</p>
<p><b>Space:</b> at most $\log_2 n + 1$ calls are pending, so $O(\log n)$ stack space (the iterative version needs $O(1)$).</p>
<p><b>Comparison:</b> linear search needs no sorting and works on linked lists, but takes $n$ comparisons in the worst case and $(n+1)/2$ on average; binary search needs sorted, directly accessible data and takes at most $\lfloor\log_2 n\rfloor + 1$ (10 for $n = 1000$, 20 for $n = 10^6$).</p>`},
    {q: "Using binary search, write a C function that returns the number of times a key occurs in a sorted array in O(log n) time. Trace it for key 9 in 2, 4, 4, 4, 7, 9, 9, 12. (8 marks)", m: 8, ans: String.raw`<p>Find the first and the last occurrence with two modified binary searches; count = last - first + 1.</p>
<pre><code>int first_occurrence(int a[], int n, int key) {
    int low = 0, high = n - 1, mid, ans = -1;
    while (low &lt;= high) {
        mid = low + (high - low) / 2;
        if (a[mid] == key) { ans = mid; high = mid - 1; }
        else if (key &lt; a[mid]) high = mid - 1;
        else low = mid + 1;
    }
    return ans;
}

int last_occurrence(int a[], int n, int key) {
    int low = 0, high = n - 1, mid, ans = -1;
    while (low &lt;= high) {
        mid = low + (high - low) / 2;
        if (a[mid] == key) { ans = mid; low = mid + 1; }
        else if (key &lt; a[mid]) high = mid - 1;
        else low = mid + 1;
    }
    return ans;
}

int count(int a[], int n, int key) {
    int f = first_occurrence(a, n, key);
    if (f == -1) return 0;
    return last_occurrence(a, n, key) - f + 1;
}</code></pre>
<p><b>first(9):</b> (0,7) mid 3: 4 &lt; 9, low = 4; (4,7) mid 5: 9 = 9, ans = 5, high = 4; (4,4) mid 4: 7 &lt; 9, low = 5; stop. first = 5.</p>
<p><b>last(9):</b> (0,7) mid 3: low = 4; (4,7) mid 5: ans = 5, low = 6; (6,7) mid 6: 9, ans = 6, low = 7; (7,7) mid 7: 12 &gt; 9, high = 6; stop. last = 6.</p>
<p>Count = 6 - 5 + 1 = 2 (program output: first(9) = 5, last(9) = 6). Each search is $O(\log n)$, so the total is $O(\log n)$, better than scanning all copies.</p>`},
    {q: "Write a C function lower_bound that returns the index of the first element ≥ key in a sorted array, using binary search. Trace it for key 40 in 5, 9, 13, 18, 24, 31, 37, 42, 50, 63, 71 and explain how it can be used to insert a key while keeping the array sorted. (8 marks)", m: 8, ans: String.raw`<pre><code>int lower_bound(int a[], int n, int key) {
    int low = 0, high = n - 1, mid, ans = n;
    while (low &lt;= high) {
        mid = low + (high - low) / 2;
        if (a[mid] &gt;= key) { ans = mid; high = mid - 1; }
        else low = mid + 1;
    }
    return ans;
}</code></pre>
<p><b>Code (3 marks).</b> <b>Trace (3 marks):</b></p>
<div class="tw"><table><tr><th>low</th><th>high</th><th>mid</th><th>a[mid]</th><th class="l">action</th></tr>
<tr><td>0</td><td>10</td><td>5</td><td>31</td><td class="l">31 &lt; 40: low = 6</td></tr>
<tr><td>6</td><td>10</td><td>8</td><td>50</td><td class="l">ans = 8, high = 7</td></tr>
<tr><td>6</td><td>7</td><td>6</td><td>37</td><td class="l">37 &lt; 40: low = 7</td></tr>
<tr><td>7</td><td>7</td><td>7</td><td>42</td><td class="l">ans = 7, high = 6, stop</td></tr></table></div>
<p>Result 7. <b>Insertion (2 marks):</b> shift a[7..n-1] one place right (from the end), store 40 in a[7], increase n. Finding the place is $O(\log n)$; the shift is $O(n)$, so insertion into a sorted array is $O(n)$ overall.</p>`},
    {q: "Explain why binary search requires (i) sorted data and (ii) random access. What is its complexity on a sorted linked list? Draw the comparison (decision) tree for binary search on 7 elements and find the average number of comparisons for a successful search. (8 marks)", m: 8, ans: String.raw`<p><b>Sorted (2 marks).</b> Discarding half the range after comparing with a[mid] is valid only if every element left of mid is $\le$ a[mid] and every element to the right is $\ge$ a[mid].</p>
<p><b>Random access (2 marks).</b> The algorithm jumps to index mid in $O(1)$. On a linked list reaching the middle takes $n/2$ link steps, then $n/4$, ...: about $n$ steps in total, so binary search on a list is $\Theta(n)$, no better than a linear scan.</p>
<p><b>Tree (2 marks).</b> Root a[3]; level 2: a[1], a[5]; level 3: a[0], a[2], a[4], a[6] (left branch = key smaller, right = larger).</p>
<p><b>Average (2 marks).</b> $\dfrac{1 \cdot 1 + 2 \cdot 2 + 4 \cdot 3}{7} = \dfrac{17}{7} \approx 2.43$ comparisons; worst case 3 = height of the tree.</p>`},
    {q: "Write a C function that computes the integer square root of a non-negative integer x using binary search (no library functions). Trace it for x = 50 and state its time complexity. (6 marks)", m: 6, ans: String.raw`<pre><code>int isqrt(int x) {
    int low = 0, high = x, mid, ans = 0;
    while (low &lt;= high) {
        mid = low + (high - low) / 2;
        if ((long long)mid * mid &lt;= x) { ans = mid; low = mid + 1; }
        else high = mid - 1;
    }
    return ans;
}</code></pre>
<p><b>Trace (2 marks).</b> mid = 25 (625 &gt; 50), 12 (144 &gt; 50), 5 (25 ≤ 50, ans 5), 8 (64 &gt; 50), 6 (36, ans 6), 7 (49, ans 7); low = 8 &gt; high = 7. Result 7.</p>
<p><b>Complexity (1 mark).</b> The range 0..x halves each time: $O(\log x)$ iterations, $O(1)$ space. The cast prevents overflow of mid*mid.</p>`},
    {q: "Compare linear search and binary search under the headings: precondition, best/average/worst comparisons, data structures supported, and suitability for one search versus many searches. Give the worst-case comparison counts for n = 100 and n = 10^6. (6 marks)", m: 6, ans: String.raw`<div class="tw"><table>
<tr><th class="l">Heading</th><th class="l">Linear search</th><th class="l">Binary search</th></tr>
<tr><td class="l">Precondition</td><td class="l">none</td><td class="l">sorted, random access</td></tr>
<tr><td class="l">Best</td><td class="l">1</td><td class="l">1</td></tr>
<tr><td class="l">Average (successful)</td><td class="l">$(n+1)/2$</td><td class="l">about $\log_2 n - 1$</td></tr>
<tr><td class="l">Worst</td><td class="l">$n$: 100 and $10^6$</td><td class="l">$\lfloor\log_2 n\rfloor + 1$: 7 and 20</td></tr>
<tr><td class="l">Structures</td><td class="l">arrays and linked lists</td><td class="l">arrays only</td></tr>
<tr><td class="l">Use</td><td class="l">unsorted data, few searches, small n</td><td class="l">sorted data, many searches</td></tr>
</table></div>
<p><i>1 mark per row.</i></p>`}
  ],
  init: function (root) { (function (root) {
  var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
  function go() {
    var raw = q('arr').value.split(/[\s,;]+/).filter(function (x) { return x !== ''; }), a = [], i, key = q('key').value, vr = q('var').value, note = '';
    for (i = 0; i < raw.length; i++) { if (!/^-?\d+$/.test(raw[i])) { a = null; break; } a.push(parseInt(raw[i], 10)); }
    if (!a || a.length < 1 || a.length > 20 || !/^-?\d+$/.test(String(key).trim())) { q('out').textContent = 'Type 1 to 20 whole numbers and a whole-number key.'; q('sum').textContent = ''; return; }
    key = parseInt(key, 10);
    for (i = 1; i < a.length; i++) if (a[i] < a[i - 1]) { a.sort(function (x, y) { return x - y; }); note = 'The list was not sorted, so it was sorted first (binary search needs sorted data). '; break; }
    var low = 0, high = a.length - 1, mid, it = 0, ans = -1, rows = [], act, cells, lo0, hi0, done = false;
    while (low <= high) {
      it++; mid = low + Math.floor((high - low) / 2); lo0 = low; hi0 = high;
      cells = '';
      for (i = 0; i < a.length; i++) cells += '<td' + (i >= low && i <= high ? ' class="hl"' : '') + '>' + (i === mid ? '[' + a[i] + ']' : a[i]) + '</td>';
      if (a[mid] === key) {
        ans = mid;
        if (vr === 'std') { act = key + ' = a[mid]: found'; done = true; }
        else if (vr === 'first') { act = 'match, ans = ' + mid + '; keep looking left: high = ' + (mid - 1); high = mid - 1; }
        else { act = 'match, ans = ' + mid + '; keep looking right: low = ' + (mid + 1); low = mid + 1; }
      } else if (key < a[mid]) { act = key + ' < ' + a[mid] + ': high = ' + (mid - 1); high = mid - 1; }
      else { act = key + ' > ' + a[mid] + ': low = ' + (mid + 1); low = mid + 1; }
      rows.push([it, lo0, hi0, mid, a[mid], act, cells]);
      if (done) break;
    }
    var h = '<div class="tw"><table><tr><th>Step</th><th>low</th><th>high</th><th>mid</th><th>a[mid]</th><th class="l">Decision</th>';
    for (i = 0; i < a.length; i++) h += '<th>' + i + '</th>';
    h += '</tr>';
    rows.forEach(function (r) {
      h += '<tr><td>' + r[0] + '</td><td>' + r[1] + '</td><td>' + r[2] + '</td><td>' + r[3] + '</td><td>' + r[4] + '</td><td class="l">' + r[5].replace(/</g, '&lt;').replace(/>/g, '&gt;') + '</td>' + r[6] + '</tr>';
    });
    if (!done) h += '<tr><td>-</td><td>' + low + '</td><td>' + high + '</td><td>-</td><td>-</td><td class="l">low &gt; high: stop</td>' + a.map(function () { return '<td></td>'; }).join('') + '</tr>';
    h += '</table></div>';
    q('out').innerHTML = h;
    var lin = 0; for (i = 0; i < a.length; i++) { lin++; if (a[i] === key) break; }
    var bound = Math.floor(Math.log(a.length) / Math.LN2 + 1e-9) + 1;
    q('sum').textContent = note + (ans >= 0 ? 'Result: ' + key + ' at index ' + ans + (vr !== 'std' ? ' (' + (vr === 'first' ? 'first' : 'last') + ' occurrence)' : '') : 'Result: ' + key + ' not found (low = ' + low + ' > high = ' + high + '; it would be inserted at index ' + low + ')') + '. Binary search: ' + it + ' comparisons with array elements (worst case for n = ' + a.length + ' is ' + bound + '). Linear search would make ' + lin + '.';
  }
  q('go').addEventListener('click', go);
  q('var').addEventListener('change', go);
  go();
})(root); }
});

COURSE.lessons.push({
  id: "m3-6",
  mod: 3,
  title: "Sorting basics, bubble sort and selection sort",
  min: 50,
  hy: true,
  html: String.raw`
<p class="lead">Sorting arranges records in ascending or descending order of a key. Bubble sort and selection sort are the two simplest comparison sorts: both take about $n^2/2$ comparisons, but they differ in how many swaps they make, whether they can stop early, and whether they keep equal keys in order.</p>

<h2>1. Sorting vocabulary (asked for 2 to 4 marks)</h2>
<div class="box def"><p class="t">Key idea: terms used for every sorting algorithm</p>
<ul>
<li><b>Internal sorting:</b> all data fits in main memory (all sorts in this module). <b>External sorting:</b> data on disk, sorted in chunks and merged (merge sort is the basis).</li>
<li><b>Comparison sort:</b> decides order only by comparing pairs of keys (bubble, selection, insertion, quick, merge). <b>Non-comparison sort:</b> uses the key values themselves as indices (counting sort, radix sort).</li>
<li><b>In-place:</b> needs only $O(1)$ extra memory besides the array (a few variables).</li>
<li><b>Stable:</b> records with equal keys stay in the same relative order as in the input. Matters when sorting by one field after another (sort by name, then stably by marks).</li>
<li><b>Adaptive:</b> runs faster when the input is already (nearly) sorted.</li>
<li><b>Pass:</b> one complete sweep over the (unsorted part of the) array.</li>
<li><b>Inversion:</b> a pair of positions $i &lt; j$ with $a[i] &gt; a[j]$. A sorted array has 0 inversions; a reversed array has $\frac{n(n-1)}{2}$, the maximum.</li>
</ul></div>

<h2>2. Bubble sort</h2>
<p><b>Idea:</b> compare each pair of neighbours a[j], a[j+1] and swap them if they are in the wrong order. In one pass the largest remaining element "bubbles" to the end, like an air bubble rising to the top. After pass $k$ the last $k$ elements are in their final places, so pass $k$ need only go up to index $n - 1 - k$.</p>
<div class="box def"><p class="t">Key idea: algorithm BUBBLE(DATA, N)</p>
<pre><code>1. Repeat steps 2 and 3 for K = 1 to N - 1.
2.     Set PTR := 1.                               [pass pointer]
3.     Repeat while PTR &lt;= N - K:                  [executes pass]
           (a) If DATA[PTR] &gt; DATA[PTR + 1], then:
                   Interchange DATA[PTR] and DATA[PTR + 1].
           (b) Set PTR := PTR + 1.
4. Exit.</code></pre>
<p>Improved (adaptive) version: keep a flag; if a whole pass makes no swap, the array is sorted, so stop.</p></div>
<pre><code>void bubble_sort(int a[], int n) {
    int i, j, temp, swapped;
    for (i = 0; i &lt; n - 1; i++) {              /* pass i+1 */
        swapped = 0;
        for (j = 0; j &lt; n - 1 - i; j++) {
            if (a[j] &gt; a[j + 1]) {             /* neighbours out of order */
                temp = a[j]; a[j] = a[j + 1]; a[j + 1] = temp;
                swapped = 1;
            }
        }
        if (!swapped)                          /* no swap: already sorted */
            break;
    }
}</code></pre>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Sort 45, 23, 78, 12, 56, 34 with bubble sort. Show every comparison of pass 1 and the array after each pass. Count comparisons and swaps.</p>
<p class="sol">Solution</p>
<ol><li>Pass 1 in detail: (45, 23) swap: 23 45 78 12 56 34. (45, 78) no swap. (78, 12) swap: 23 45 12 78 56 34. (78, 56) swap: 23 45 12 56 78 34. (78, 34) swap: 23 45 12 56 34 <b>78</b>. 5 comparisons, 4 swaps.</li>
<li>Pass 2 (4 comparisons): swaps (45, 12) and (56, 34): 23 12 45 34 <b>56 78</b>.</li>
<li>Pass 3 (3 comparisons): swaps (23, 12) and (45, 34): 12 23 34 <b>45 56 78</b>.</li>
<li>Pass 4 (2 comparisons): no swap, so the flag stops the sort.</li></ol>
<div class="tw"><table><tr><th class="l">After</th><th>a[0]</th><th>a[1]</th><th>a[2]</th><th>a[3]</th><th>a[4]</th><th>a[5]</th></tr>
<tr><td class="l">Start</td><td>45</td><td>23</td><td>78</td><td>12</td><td>56</td><td>34</td></tr>
<tr><td class="l">Pass 1</td><td>23</td><td>45</td><td>12</td><td>56</td><td>34</td><td><b>78</b></td></tr>
<tr><td class="l">Pass 2</td><td>23</td><td>12</td><td>45</td><td>34</td><td><b>56</b></td><td><b>78</b></td></tr>
<tr><td class="l">Pass 3</td><td>12</td><td>23</td><td>34</td><td><b>45</b></td><td><b>56</b></td><td><b>78</b></td></tr>
<tr><td class="l">Pass 4</td><td>12</td><td>23</td><td>34</td><td>45</td><td>56</td><td>78</td></tr></table></div>
<p class="ans">Answer: sorted in 4 passes; 5 + 4 + 3 + 2 = 14 comparisons and 8 swaps. The compiled program printed exactly these passes and "comparisons = 14, swaps = 8". (8 is also the number of inversions in the input.)</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">How does the flagged bubble sort behave on (a) 10 20 30 50 40 and (b) 10 20 30 40 50?</p>
<p class="sol">Solution</p>
<ol><li>(a) Pass 1: only (50, 40) is swapped: 10 20 30 40 50 (4 comparisons). Pass 2: 3 comparisons, no swap, stop. Total 7 comparisons, 1 swap.</li>
<li>(b) Pass 1: 4 comparisons, no swap, stop at once.</li></ol>
<p class="ans">Answer: (a) 2 passes, 7 comparisons; (b) 1 pass, $n - 1 = 4$ comparisons: the best case $\Theta(n)$. Program output: "comparisons = 7, swaps = 1" and "comparisons = 4, swaps = 0".</p></div>

<div class="wex"><p class="lab">Worked example 2b (from your class slides)</p>
<p class="q">Sort A[] = 30, 52, 29, 87, 63, 27, 19, 54 with bubble sort. Show pass 1 comparison by comparison and the array after every pass.</p>
<p class="sol">Solution</p>
<p>Click through pass 1 (each step is one comparison of a[j] and a[j+1]):</p>
<div class="steps">
<div class="st">Compare 30 and 52: 30 &lt; 52, no swap. 30 52 29 87 63 27 19 54</div>
<div class="st">Compare 52 and 29: swap. 30 <b>29 52</b> 87 63 27 19 54</div>
<div class="st">Compare 52 and 87: no swap. 87 is now the element being carried.</div>
<div class="st">Compare 87 and 63: swap. 30 29 52 <b>63 87</b> 27 19 54</div>
<div class="st">Compare 87 and 27: swap. 30 29 52 63 <b>27 87</b> 19 54</div>
<div class="st">Compare 87 and 19: swap. 30 29 52 63 27 <b>19 87</b> 54</div>
<div class="st">Compare 87 and 54: swap. 30 29 52 63 27 19 <b>54 87</b>. Pass 1 done: 7 comparisons, 5 swaps, 87 in its final place.</div>
</div>
<svg class="fig" viewBox="0 0 680 175" role="img" aria-label="Pass 1 of bubble sort: 87 is carried to the right end by five swaps">
<rect x="40" y="20" width="60" height="34" rx="5" class="s-blue f-blue" stroke-width="2"/><text x="70" y="42" text-anchor="middle" font-size="14" class="t-blue">30</text>
<rect x="115" y="20" width="60" height="34" rx="5" class="s-blue f-blue" stroke-width="2"/><text x="145" y="42" text-anchor="middle" font-size="14" class="t-blue">52</text>
<rect x="190" y="20" width="60" height="34" rx="5" class="s-blue f-blue" stroke-width="2"/><text x="220" y="42" text-anchor="middle" font-size="14" class="t-blue">29</text>
<rect x="265" y="20" width="60" height="34" rx="5" class="s-amber f-amber" stroke-width="2"/><text x="295" y="42" text-anchor="middle" font-size="14" class="t-amber">87</text>
<rect x="340" y="20" width="60" height="34" rx="5" class="s-blue f-blue" stroke-width="2"/><text x="370" y="42" text-anchor="middle" font-size="14" class="t-blue">63</text>
<rect x="415" y="20" width="60" height="34" rx="5" class="s-blue f-blue" stroke-width="2"/><text x="445" y="42" text-anchor="middle" font-size="14" class="t-blue">27</text>
<rect x="490" y="20" width="60" height="34" rx="5" class="s-blue f-blue" stroke-width="2"/><text x="520" y="42" text-anchor="middle" font-size="14" class="t-blue">19</text>
<rect x="565" y="20" width="60" height="34" rx="5" class="s-blue f-blue" stroke-width="2"/><text x="595" y="42" text-anchor="middle" font-size="14" class="t-blue">54</text>
<path d="M70,58 Q107.5,92 145,58" fill="none" class="s-green" stroke-width="2"/>
<text x="107.5" y="104" text-anchor="middle" font-size="11" class="t-green">keep</text>
<path d="M145,58 Q182.5,92 220,58" fill="none" class="s-red" stroke-width="2"/>
<text x="182.5" y="104" text-anchor="middle" font-size="11" class="t-red">swap</text>
<path d="M220,58 Q257.5,92 295,58" fill="none" class="s-green" stroke-width="2"/>
<text x="257.5" y="104" text-anchor="middle" font-size="11" class="t-green">keep</text>
<path d="M295,58 Q332.5,92 370,58" fill="none" class="s-red" stroke-width="2"/>
<text x="332.5" y="104" text-anchor="middle" font-size="11" class="t-red">swap</text>
<path d="M370,58 Q407.5,92 445,58" fill="none" class="s-red" stroke-width="2"/>
<text x="407.5" y="104" text-anchor="middle" font-size="11" class="t-red">swap</text>
<path d="M445,58 Q482.5,92 520,58" fill="none" class="s-red" stroke-width="2"/>
<text x="482.5" y="104" text-anchor="middle" font-size="11" class="t-red">swap</text>
<path d="M520,58 Q557.5,92 595,58" fill="none" class="s-red" stroke-width="2"/>
<text x="557.5" y="104" text-anchor="middle" font-size="11" class="t-red">swap</text>
<rect x="40" y="128" width="60" height="34" rx="5" class="s-blue f-blue" stroke-width="2"/><text x="70" y="150" text-anchor="middle" font-size="14" class="t-blue">30</text>
<rect x="115" y="128" width="60" height="34" rx="5" class="s-blue f-blue" stroke-width="2"/><text x="145" y="150" text-anchor="middle" font-size="14" class="t-blue">29</text>
<rect x="190" y="128" width="60" height="34" rx="5" class="s-blue f-blue" stroke-width="2"/><text x="220" y="150" text-anchor="middle" font-size="14" class="t-blue">52</text>
<rect x="265" y="128" width="60" height="34" rx="5" class="s-blue f-blue" stroke-width="2"/><text x="295" y="150" text-anchor="middle" font-size="14" class="t-blue">63</text>
<rect x="340" y="128" width="60" height="34" rx="5" class="s-blue f-blue" stroke-width="2"/><text x="370" y="150" text-anchor="middle" font-size="14" class="t-blue">27</text>
<rect x="415" y="128" width="60" height="34" rx="5" class="s-blue f-blue" stroke-width="2"/><text x="445" y="150" text-anchor="middle" font-size="14" class="t-blue">19</text>
<rect x="490" y="128" width="60" height="34" rx="5" class="s-blue f-blue" stroke-width="2"/><text x="520" y="150" text-anchor="middle" font-size="14" class="t-blue">54</text>
<rect x="565" y="128" width="60" height="34" rx="5" class="s-green f-green" stroke-width="2"/><text x="595" y="150" text-anchor="middle" font-size="14" class="t-green">87</text>
<text x="4" y="14" font-size="11" class="t-mute">before pass 1 (arcs = the 7 comparisons, left to right)</text>
<text x="4" y="124" font-size="11" class="t-mute">after pass 1: 87 is in its final place</text>
</svg>
<ol><li>Pass 2 (6 comparisons, 4 swaps): 29 30 52 27 19 54 63 87.</li>
<li>Pass 3 (5, 2 swaps): 29 30 27 19 52 54 63 87. Pass 4 (4, 2): 29 27 19 30 52 54 63 87.</li>
<li>Pass 5 (3, 2): 27 19 29 30 52 54 63 87. Pass 6 (2, 1): 19 27 29 30 52 54 63 87.</li>
<li>Pass 7 (1 comparison, no swap). Total $7+6+5+4+3+2+1 = 28 = \frac{8 \cdot 7}{2}$ comparisons and 16 swaps; the array has exactly 16 inversions. (Same output from the compiled C function; the slides show identical passes.)</li></ol>
<p class="ans">Answer: 19 27 29 30 52 54 63 87 after 7 passes, 28 comparisons, 16 swaps.</p></div>
<h3>Analysis of bubble sort</h3>
<div class="box formula"><p class="t">Key idea: bubble sort counts</p>
<ul>
<li>Comparisons without the flag (or in the worst case): $(n-1) + (n-2) + \dots + 1 = \frac{n(n-1)}{2}$.</li>
<li>Swaps = number of inversions: 0 (sorted) up to $\frac{n(n-1)}{2}$ (reversed); average $\frac{n(n-1)}{4}$.</li>
<li>Best case (sorted input, with flag): $n - 1$ comparisons, 0 swaps, $\Theta(n)$. Worst and average: $\Theta(n^2)$.</li>
<li>Space $O(1)$: in-place. <b>Stable</b> (only strictly greater neighbours are swapped). Adaptive with the flag.</li>
</ul></div>

<h2>3. Selection sort</h2>
<p><b>Idea:</b> find the smallest element and put it at position 0; find the smallest of the rest and put it at position 1; and so on. In pass $k$ the array is split into a sorted part a[0..k-1] and an unsorted part, and one swap moves the minimum of the unsorted part to the boundary.</p>
<div class="box def"><p class="t">Key idea: algorithm SELECTION(A, N)</p>
<pre><code>1. Repeat steps 2 and 3 for K = 1 to N - 1:
2.     Call MIN(A, K, N, LOC).       [LOC := index of smallest of A[K..N]]
3.     Interchange A[K] and A[LOC].
4. Exit.</code></pre></div>
<pre><code>void selection_sort(int a[], int n) {
    int i, j, min, temp;
    for (i = 0; i &lt; n - 1; i++) {
        min = i;                            /* assume a[i] is smallest */
        for (j = i + 1; j &lt; n; j++)
            if (a[j] &lt; a[min])
                min = j;                    /* remember smaller one    */
        if (min != i) {                     /* one swap per pass       */
            temp = a[i]; a[i] = a[min]; a[min] = temp;
        }
    }
}</code></pre>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Sort 64, 25, 12, 22, 11 using selection sort, showing each pass.</p>
<p class="sol">Solution</p>
<div class="tw"><table><tr><th class="l">Pass</th><th class="l">Minimum of unsorted part</th><th>Array after the pass</th></tr>
<tr><td class="l">1 (i = 0)</td><td class="l">11 at index 4; swap a[0], a[4]</td><td><b>11</b> 25 12 22 64</td></tr>
<tr><td class="l">2 (i = 1)</td><td class="l">12 at index 2; swap a[1], a[2]</td><td><b>11 12</b> 25 22 64</td></tr>
<tr><td class="l">3 (i = 2)</td><td class="l">22 at index 3; swap a[2], a[3]</td><td><b>11 12 22</b> 25 64</td></tr>
<tr><td class="l">4 (i = 3)</td><td class="l">25 at index 3; no swap</td><td><b>11 12 22 25 64</b></td></tr></table></div>
<ol><li>Comparisons: 4 + 3 + 2 + 1 = 10 = $\frac{5 \cdot 4}{2}$, whatever the input order.</li></ol>
<p class="ans">Answer: 11 12 22 25 64 after 4 passes, 10 comparisons and 3 swaps (program output: "comparisons = 10, swaps = 3").</p></div>

<h3>Analysis of selection sort</h3>
<div class="box formula"><p class="t">Key idea: selection sort counts</p>
<ul>
<li>Comparisons: always $\frac{n(n-1)}{2}$, even for sorted input: best = average = worst = $\Theta(n^2)$. Not adaptive.</li>
<li>Swaps: at most $n - 1$, i.e. $O(n)$, the fewest of all the simple sorts. Useful when writing to memory is expensive (e.g. flash memory).</li>
<li>Space $O(1)$: in-place. <b>Not stable</b> (the long-distance swap can jump an element over an equal one).</li>
</ul></div>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">Show that selection sort is not stable using the records (Asha, 72), (Ravi, 65), (Neha, 72), (Kiran, 65) sorted by marks. Compare with insertion sort.</p>
<p class="sol">Solution</p>
<ol><li>Pass 1: the minimum mark 65 first occurs at index 1 (Ravi). Swap a[0] and a[1]: (Ravi,65) (Asha,72) (Neha,72) (Kiran,65).</li>
<li>Pass 2: minimum of indices 1..3 is (Kiran, 65) at index 3. Swap with index 1: (Ravi,65) (Kiran,65) (Neha,72) (Asha,72). Asha jumped over Neha.</li>
<li>Pass 3: minimum of indices 2..3 is Neha (first 72). No swap.</li></ol>
<p class="ans">Answer: selection gives (Ravi,65) (Kiran,65) (Neha,72) (Asha,72): Neha now precedes Asha, although Asha came first in the input, so it is unstable. Insertion sort on the same records gives (Ravi,65) (Kiran,65) (Asha,72) (Neha,72), preserving the input order of equal keys (both are actual outputs of the compiled program).</p></div>

<p>Try any array in the tracer below (it is the same tracer used in the next lessons; switch the algorithm to compare):</p>
<div class="tool"><p class="tt">Sorting step-through tracer <span>type up to 12 integers, choose an algorithm, then press Next step; bold = in its final place, shaded = cells moved or worked on in that step</span></p>
<div class="row"><label>Array <input data-x="arr" value="45 23 78 12 56 34" style="width:230px"></label> <label>Algorithm <select data-x="alg"><option value="bubble">Bubble sort</option><option value="selection">Selection sort</option><option value="insertion">Insertion sort</option><option value="counting">Counting sort</option><option value="quick">Quick sort (first-element pivot)</option><option value="merge">Merge sort</option></select></label> <button class="btn" data-x="go">Load</button></div>
<div class="row"><button class="btn" data-x="nx">Next step</button><button class="btn" data-x="all">Show all steps</button><button class="btn" data-x="rnd">Random array</button> <span data-x="cnt"></span></div>
<div class="out" data-x="log"></div>
<div class="out" data-x="sum"></div>
</div>

<h3>Picture it: the two sorts side by side on the slide array</h3>
<svg class="fig" viewBox="0 0 680 280" role="img" aria-label="Bubble sort and selection sort on 30 52 29 87 63 27 19 54, row by row: bubble sort grows a sorted block on the right, selection sort on the left">
<text x="190" y="14" text-anchor="middle" font-size="13" class="t-blue">Bubble sort: largest sinks right</text>
<text x="530" y="14" text-anchor="middle" font-size="13" class="t-purple">Selection sort: smallest moves left</text>
<text x="44" y="40" text-anchor="end" font-size="11" class="t-mute">start</text>
<rect x="50" y="24" width="33" height="24" rx="3" class="s-blue f-blue" stroke-width="1.2"/><text x="66.5" y="40" text-anchor="middle" font-size="12" class="t-blue">30</text>
<rect x="86" y="24" width="33" height="24" rx="3" class="s-blue f-blue" stroke-width="1.2"/><text x="102.5" y="40" text-anchor="middle" font-size="12" class="t-blue">52</text>
<rect x="122" y="24" width="33" height="24" rx="3" class="s-blue f-blue" stroke-width="1.2"/><text x="138.5" y="40" text-anchor="middle" font-size="12" class="t-blue">29</text>
<rect x="158" y="24" width="33" height="24" rx="3" class="s-blue f-blue" stroke-width="1.2"/><text x="174.5" y="40" text-anchor="middle" font-size="12" class="t-blue">87</text>
<rect x="194" y="24" width="33" height="24" rx="3" class="s-blue f-blue" stroke-width="1.2"/><text x="210.5" y="40" text-anchor="middle" font-size="12" class="t-blue">63</text>
<rect x="230" y="24" width="33" height="24" rx="3" class="s-blue f-blue" stroke-width="1.2"/><text x="246.5" y="40" text-anchor="middle" font-size="12" class="t-blue">27</text>
<rect x="266" y="24" width="33" height="24" rx="3" class="s-blue f-blue" stroke-width="1.2"/><text x="282.5" y="40" text-anchor="middle" font-size="12" class="t-blue">19</text>
<rect x="302" y="24" width="33" height="24" rx="3" class="s-blue f-blue" stroke-width="1.2"/><text x="318.5" y="40" text-anchor="middle" font-size="12" class="t-blue">54</text>
<text x="44" y="69" text-anchor="end" font-size="11" class="t-mute">pass 1</text>
<rect x="50" y="53" width="33" height="24" rx="3" class="s-blue f-blue" stroke-width="1.2"/><text x="66.5" y="69" text-anchor="middle" font-size="12" class="t-blue">30</text>
<rect x="86" y="53" width="33" height="24" rx="3" class="s-blue f-blue" stroke-width="1.2"/><text x="102.5" y="69" text-anchor="middle" font-size="12" class="t-blue">29</text>
<rect x="122" y="53" width="33" height="24" rx="3" class="s-blue f-blue" stroke-width="1.2"/><text x="138.5" y="69" text-anchor="middle" font-size="12" class="t-blue">52</text>
<rect x="158" y="53" width="33" height="24" rx="3" class="s-blue f-blue" stroke-width="1.2"/><text x="174.5" y="69" text-anchor="middle" font-size="12" class="t-blue">63</text>
<rect x="194" y="53" width="33" height="24" rx="3" class="s-blue f-blue" stroke-width="1.2"/><text x="210.5" y="69" text-anchor="middle" font-size="12" class="t-blue">27</text>
<rect x="230" y="53" width="33" height="24" rx="3" class="s-blue f-blue" stroke-width="1.2"/><text x="246.5" y="69" text-anchor="middle" font-size="12" class="t-blue">19</text>
<rect x="266" y="53" width="33" height="24" rx="3" class="s-blue f-blue" stroke-width="1.2"/><text x="282.5" y="69" text-anchor="middle" font-size="12" class="t-blue">54</text>
<rect x="302" y="53" width="33" height="24" rx="3" class="s-green f-green" stroke-width="1.2"/><text x="318.5" y="69" text-anchor="middle" font-size="12" class="t-green">87</text>
<text x="44" y="98" text-anchor="end" font-size="11" class="t-mute">pass 2</text>
<rect x="50" y="82" width="33" height="24" rx="3" class="s-blue f-blue" stroke-width="1.2"/><text x="66.5" y="98" text-anchor="middle" font-size="12" class="t-blue">29</text>
<rect x="86" y="82" width="33" height="24" rx="3" class="s-blue f-blue" stroke-width="1.2"/><text x="102.5" y="98" text-anchor="middle" font-size="12" class="t-blue">30</text>
<rect x="122" y="82" width="33" height="24" rx="3" class="s-blue f-blue" stroke-width="1.2"/><text x="138.5" y="98" text-anchor="middle" font-size="12" class="t-blue">52</text>
<rect x="158" y="82" width="33" height="24" rx="3" class="s-blue f-blue" stroke-width="1.2"/><text x="174.5" y="98" text-anchor="middle" font-size="12" class="t-blue">27</text>
<rect x="194" y="82" width="33" height="24" rx="3" class="s-blue f-blue" stroke-width="1.2"/><text x="210.5" y="98" text-anchor="middle" font-size="12" class="t-blue">19</text>
<rect x="230" y="82" width="33" height="24" rx="3" class="s-blue f-blue" stroke-width="1.2"/><text x="246.5" y="98" text-anchor="middle" font-size="12" class="t-blue">54</text>
<rect x="266" y="82" width="33" height="24" rx="3" class="s-green f-green" stroke-width="1.2"/><text x="282.5" y="98" text-anchor="middle" font-size="12" class="t-green">63</text>
<rect x="302" y="82" width="33" height="24" rx="3" class="s-green f-green" stroke-width="1.2"/><text x="318.5" y="98" text-anchor="middle" font-size="12" class="t-green">87</text>
<text x="44" y="127" text-anchor="end" font-size="11" class="t-mute">pass 3</text>
<rect x="50" y="111" width="33" height="24" rx="3" class="s-blue f-blue" stroke-width="1.2"/><text x="66.5" y="127" text-anchor="middle" font-size="12" class="t-blue">29</text>
<rect x="86" y="111" width="33" height="24" rx="3" class="s-blue f-blue" stroke-width="1.2"/><text x="102.5" y="127" text-anchor="middle" font-size="12" class="t-blue">30</text>
<rect x="122" y="111" width="33" height="24" rx="3" class="s-blue f-blue" stroke-width="1.2"/><text x="138.5" y="127" text-anchor="middle" font-size="12" class="t-blue">27</text>
<rect x="158" y="111" width="33" height="24" rx="3" class="s-blue f-blue" stroke-width="1.2"/><text x="174.5" y="127" text-anchor="middle" font-size="12" class="t-blue">19</text>
<rect x="194" y="111" width="33" height="24" rx="3" class="s-blue f-blue" stroke-width="1.2"/><text x="210.5" y="127" text-anchor="middle" font-size="12" class="t-blue">52</text>
<rect x="230" y="111" width="33" height="24" rx="3" class="s-green f-green" stroke-width="1.2"/><text x="246.5" y="127" text-anchor="middle" font-size="12" class="t-green">54</text>
<rect x="266" y="111" width="33" height="24" rx="3" class="s-green f-green" stroke-width="1.2"/><text x="282.5" y="127" text-anchor="middle" font-size="12" class="t-green">63</text>
<rect x="302" y="111" width="33" height="24" rx="3" class="s-green f-green" stroke-width="1.2"/><text x="318.5" y="127" text-anchor="middle" font-size="12" class="t-green">87</text>
<text x="44" y="156" text-anchor="end" font-size="11" class="t-mute">pass 4</text>
<rect x="50" y="140" width="33" height="24" rx="3" class="s-blue f-blue" stroke-width="1.2"/><text x="66.5" y="156" text-anchor="middle" font-size="12" class="t-blue">29</text>
<rect x="86" y="140" width="33" height="24" rx="3" class="s-blue f-blue" stroke-width="1.2"/><text x="102.5" y="156" text-anchor="middle" font-size="12" class="t-blue">27</text>
<rect x="122" y="140" width="33" height="24" rx="3" class="s-blue f-blue" stroke-width="1.2"/><text x="138.5" y="156" text-anchor="middle" font-size="12" class="t-blue">19</text>
<rect x="158" y="140" width="33" height="24" rx="3" class="s-blue f-blue" stroke-width="1.2"/><text x="174.5" y="156" text-anchor="middle" font-size="12" class="t-blue">30</text>
<rect x="194" y="140" width="33" height="24" rx="3" class="s-green f-green" stroke-width="1.2"/><text x="210.5" y="156" text-anchor="middle" font-size="12" class="t-green">52</text>
<rect x="230" y="140" width="33" height="24" rx="3" class="s-green f-green" stroke-width="1.2"/><text x="246.5" y="156" text-anchor="middle" font-size="12" class="t-green">54</text>
<rect x="266" y="140" width="33" height="24" rx="3" class="s-green f-green" stroke-width="1.2"/><text x="282.5" y="156" text-anchor="middle" font-size="12" class="t-green">63</text>
<rect x="302" y="140" width="33" height="24" rx="3" class="s-green f-green" stroke-width="1.2"/><text x="318.5" y="156" text-anchor="middle" font-size="12" class="t-green">87</text>
<text x="44" y="185" text-anchor="end" font-size="11" class="t-mute">pass 5</text>
<rect x="50" y="169" width="33" height="24" rx="3" class="s-blue f-blue" stroke-width="1.2"/><text x="66.5" y="185" text-anchor="middle" font-size="12" class="t-blue">27</text>
<rect x="86" y="169" width="33" height="24" rx="3" class="s-blue f-blue" stroke-width="1.2"/><text x="102.5" y="185" text-anchor="middle" font-size="12" class="t-blue">19</text>
<rect x="122" y="169" width="33" height="24" rx="3" class="s-blue f-blue" stroke-width="1.2"/><text x="138.5" y="185" text-anchor="middle" font-size="12" class="t-blue">29</text>
<rect x="158" y="169" width="33" height="24" rx="3" class="s-green f-green" stroke-width="1.2"/><text x="174.5" y="185" text-anchor="middle" font-size="12" class="t-green">30</text>
<rect x="194" y="169" width="33" height="24" rx="3" class="s-green f-green" stroke-width="1.2"/><text x="210.5" y="185" text-anchor="middle" font-size="12" class="t-green">52</text>
<rect x="230" y="169" width="33" height="24" rx="3" class="s-green f-green" stroke-width="1.2"/><text x="246.5" y="185" text-anchor="middle" font-size="12" class="t-green">54</text>
<rect x="266" y="169" width="33" height="24" rx="3" class="s-green f-green" stroke-width="1.2"/><text x="282.5" y="185" text-anchor="middle" font-size="12" class="t-green">63</text>
<rect x="302" y="169" width="33" height="24" rx="3" class="s-green f-green" stroke-width="1.2"/><text x="318.5" y="185" text-anchor="middle" font-size="12" class="t-green">87</text>
<text x="44" y="214" text-anchor="end" font-size="11" class="t-mute">pass 6</text>
<rect x="50" y="198" width="33" height="24" rx="3" class="s-blue f-blue" stroke-width="1.2"/><text x="66.5" y="214" text-anchor="middle" font-size="12" class="t-blue">19</text>
<rect x="86" y="198" width="33" height="24" rx="3" class="s-blue f-blue" stroke-width="1.2"/><text x="102.5" y="214" text-anchor="middle" font-size="12" class="t-blue">27</text>
<rect x="122" y="198" width="33" height="24" rx="3" class="s-green f-green" stroke-width="1.2"/><text x="138.5" y="214" text-anchor="middle" font-size="12" class="t-green">29</text>
<rect x="158" y="198" width="33" height="24" rx="3" class="s-green f-green" stroke-width="1.2"/><text x="174.5" y="214" text-anchor="middle" font-size="12" class="t-green">30</text>
<rect x="194" y="198" width="33" height="24" rx="3" class="s-green f-green" stroke-width="1.2"/><text x="210.5" y="214" text-anchor="middle" font-size="12" class="t-green">52</text>
<rect x="230" y="198" width="33" height="24" rx="3" class="s-green f-green" stroke-width="1.2"/><text x="246.5" y="214" text-anchor="middle" font-size="12" class="t-green">54</text>
<rect x="266" y="198" width="33" height="24" rx="3" class="s-green f-green" stroke-width="1.2"/><text x="282.5" y="214" text-anchor="middle" font-size="12" class="t-green">63</text>
<rect x="302" y="198" width="33" height="24" rx="3" class="s-green f-green" stroke-width="1.2"/><text x="318.5" y="214" text-anchor="middle" font-size="12" class="t-green">87</text>
<text x="44" y="243" text-anchor="end" font-size="11" class="t-mute">pass 7</text>
<rect x="50" y="227" width="33" height="24" rx="3" class="s-blue f-blue" stroke-width="1.2"/><text x="66.5" y="243" text-anchor="middle" font-size="12" class="t-blue">19</text>
<rect x="86" y="227" width="33" height="24" rx="3" class="s-green f-green" stroke-width="1.2"/><text x="102.5" y="243" text-anchor="middle" font-size="12" class="t-green">27</text>
<rect x="122" y="227" width="33" height="24" rx="3" class="s-green f-green" stroke-width="1.2"/><text x="138.5" y="243" text-anchor="middle" font-size="12" class="t-green">29</text>
<rect x="158" y="227" width="33" height="24" rx="3" class="s-green f-green" stroke-width="1.2"/><text x="174.5" y="243" text-anchor="middle" font-size="12" class="t-green">30</text>
<rect x="194" y="227" width="33" height="24" rx="3" class="s-green f-green" stroke-width="1.2"/><text x="210.5" y="243" text-anchor="middle" font-size="12" class="t-green">52</text>
<rect x="230" y="227" width="33" height="24" rx="3" class="s-green f-green" stroke-width="1.2"/><text x="246.5" y="243" text-anchor="middle" font-size="12" class="t-green">54</text>
<rect x="266" y="227" width="33" height="24" rx="3" class="s-green f-green" stroke-width="1.2"/><text x="282.5" y="243" text-anchor="middle" font-size="12" class="t-green">63</text>
<rect x="302" y="227" width="33" height="24" rx="3" class="s-green f-green" stroke-width="1.2"/><text x="318.5" y="243" text-anchor="middle" font-size="12" class="t-green">87</text>
<rect x="386" y="24" width="33" height="24" rx="3" class="s-purple f-purple" stroke-width="1.2"/><text x="402.5" y="40" text-anchor="middle" font-size="12" class="t-purple">30</text>
<rect x="422" y="24" width="33" height="24" rx="3" class="s-purple f-purple" stroke-width="1.2"/><text x="438.5" y="40" text-anchor="middle" font-size="12" class="t-purple">52</text>
<rect x="458" y="24" width="33" height="24" rx="3" class="s-purple f-purple" stroke-width="1.2"/><text x="474.5" y="40" text-anchor="middle" font-size="12" class="t-purple">29</text>
<rect x="494" y="24" width="33" height="24" rx="3" class="s-purple f-purple" stroke-width="1.2"/><text x="510.5" y="40" text-anchor="middle" font-size="12" class="t-purple">87</text>
<rect x="530" y="24" width="33" height="24" rx="3" class="s-purple f-purple" stroke-width="1.2"/><text x="546.5" y="40" text-anchor="middle" font-size="12" class="t-purple">63</text>
<rect x="566" y="24" width="33" height="24" rx="3" class="s-purple f-purple" stroke-width="1.2"/><text x="582.5" y="40" text-anchor="middle" font-size="12" class="t-purple">27</text>
<rect x="602" y="24" width="33" height="24" rx="3" class="s-purple f-purple" stroke-width="1.2"/><text x="618.5" y="40" text-anchor="middle" font-size="12" class="t-purple">19</text>
<rect x="638" y="24" width="33" height="24" rx="3" class="s-purple f-purple" stroke-width="1.2"/><text x="654.5" y="40" text-anchor="middle" font-size="12" class="t-purple">54</text>
<rect x="386" y="53" width="33" height="24" rx="3" class="s-green f-green" stroke-width="1.2"/><text x="402.5" y="69" text-anchor="middle" font-size="12" class="t-green">19</text>
<rect x="422" y="53" width="33" height="24" rx="3" class="s-purple f-purple" stroke-width="1.2"/><text x="438.5" y="69" text-anchor="middle" font-size="12" class="t-purple">52</text>
<rect x="458" y="53" width="33" height="24" rx="3" class="s-purple f-purple" stroke-width="1.2"/><text x="474.5" y="69" text-anchor="middle" font-size="12" class="t-purple">29</text>
<rect x="494" y="53" width="33" height="24" rx="3" class="s-purple f-purple" stroke-width="1.2"/><text x="510.5" y="69" text-anchor="middle" font-size="12" class="t-purple">87</text>
<rect x="530" y="53" width="33" height="24" rx="3" class="s-purple f-purple" stroke-width="1.2"/><text x="546.5" y="69" text-anchor="middle" font-size="12" class="t-purple">63</text>
<rect x="566" y="53" width="33" height="24" rx="3" class="s-purple f-purple" stroke-width="1.2"/><text x="582.5" y="69" text-anchor="middle" font-size="12" class="t-purple">27</text>
<rect x="602" y="53" width="33" height="24" rx="3" class="s-amber f-amber" stroke-width="1.2"/><text x="618.5" y="69" text-anchor="middle" font-size="12" class="t-amber">30</text>
<rect x="638" y="53" width="33" height="24" rx="3" class="s-purple f-purple" stroke-width="1.2"/><text x="654.5" y="69" text-anchor="middle" font-size="12" class="t-purple">54</text>
<rect x="386" y="82" width="33" height="24" rx="3" class="s-green f-green" stroke-width="1.2"/><text x="402.5" y="98" text-anchor="middle" font-size="12" class="t-green">19</text>
<rect x="422" y="82" width="33" height="24" rx="3" class="s-green f-green" stroke-width="1.2"/><text x="438.5" y="98" text-anchor="middle" font-size="12" class="t-green">27</text>
<rect x="458" y="82" width="33" height="24" rx="3" class="s-purple f-purple" stroke-width="1.2"/><text x="474.5" y="98" text-anchor="middle" font-size="12" class="t-purple">29</text>
<rect x="494" y="82" width="33" height="24" rx="3" class="s-purple f-purple" stroke-width="1.2"/><text x="510.5" y="98" text-anchor="middle" font-size="12" class="t-purple">87</text>
<rect x="530" y="82" width="33" height="24" rx="3" class="s-purple f-purple" stroke-width="1.2"/><text x="546.5" y="98" text-anchor="middle" font-size="12" class="t-purple">63</text>
<rect x="566" y="82" width="33" height="24" rx="3" class="s-amber f-amber" stroke-width="1.2"/><text x="582.5" y="98" text-anchor="middle" font-size="12" class="t-amber">52</text>
<rect x="602" y="82" width="33" height="24" rx="3" class="s-purple f-purple" stroke-width="1.2"/><text x="618.5" y="98" text-anchor="middle" font-size="12" class="t-purple">30</text>
<rect x="638" y="82" width="33" height="24" rx="3" class="s-purple f-purple" stroke-width="1.2"/><text x="654.5" y="98" text-anchor="middle" font-size="12" class="t-purple">54</text>
<rect x="386" y="111" width="33" height="24" rx="3" class="s-green f-green" stroke-width="1.2"/><text x="402.5" y="127" text-anchor="middle" font-size="12" class="t-green">19</text>
<rect x="422" y="111" width="33" height="24" rx="3" class="s-green f-green" stroke-width="1.2"/><text x="438.5" y="127" text-anchor="middle" font-size="12" class="t-green">27</text>
<rect x="458" y="111" width="33" height="24" rx="3" class="s-green f-green" stroke-width="1.2"/><text x="474.5" y="127" text-anchor="middle" font-size="12" class="t-green">29</text>
<rect x="494" y="111" width="33" height="24" rx="3" class="s-purple f-purple" stroke-width="1.2"/><text x="510.5" y="127" text-anchor="middle" font-size="12" class="t-purple">87</text>
<rect x="530" y="111" width="33" height="24" rx="3" class="s-purple f-purple" stroke-width="1.2"/><text x="546.5" y="127" text-anchor="middle" font-size="12" class="t-purple">63</text>
<rect x="566" y="111" width="33" height="24" rx="3" class="s-purple f-purple" stroke-width="1.2"/><text x="582.5" y="127" text-anchor="middle" font-size="12" class="t-purple">52</text>
<rect x="602" y="111" width="33" height="24" rx="3" class="s-purple f-purple" stroke-width="1.2"/><text x="618.5" y="127" text-anchor="middle" font-size="12" class="t-purple">30</text>
<rect x="638" y="111" width="33" height="24" rx="3" class="s-purple f-purple" stroke-width="1.2"/><text x="654.5" y="127" text-anchor="middle" font-size="12" class="t-purple">54</text>
<rect x="386" y="140" width="33" height="24" rx="3" class="s-green f-green" stroke-width="1.2"/><text x="402.5" y="156" text-anchor="middle" font-size="12" class="t-green">19</text>
<rect x="422" y="140" width="33" height="24" rx="3" class="s-green f-green" stroke-width="1.2"/><text x="438.5" y="156" text-anchor="middle" font-size="12" class="t-green">27</text>
<rect x="458" y="140" width="33" height="24" rx="3" class="s-green f-green" stroke-width="1.2"/><text x="474.5" y="156" text-anchor="middle" font-size="12" class="t-green">29</text>
<rect x="494" y="140" width="33" height="24" rx="3" class="s-green f-green" stroke-width="1.2"/><text x="510.5" y="156" text-anchor="middle" font-size="12" class="t-green">30</text>
<rect x="530" y="140" width="33" height="24" rx="3" class="s-purple f-purple" stroke-width="1.2"/><text x="546.5" y="156" text-anchor="middle" font-size="12" class="t-purple">63</text>
<rect x="566" y="140" width="33" height="24" rx="3" class="s-purple f-purple" stroke-width="1.2"/><text x="582.5" y="156" text-anchor="middle" font-size="12" class="t-purple">52</text>
<rect x="602" y="140" width="33" height="24" rx="3" class="s-amber f-amber" stroke-width="1.2"/><text x="618.5" y="156" text-anchor="middle" font-size="12" class="t-amber">87</text>
<rect x="638" y="140" width="33" height="24" rx="3" class="s-purple f-purple" stroke-width="1.2"/><text x="654.5" y="156" text-anchor="middle" font-size="12" class="t-purple">54</text>
<rect x="386" y="169" width="33" height="24" rx="3" class="s-green f-green" stroke-width="1.2"/><text x="402.5" y="185" text-anchor="middle" font-size="12" class="t-green">19</text>
<rect x="422" y="169" width="33" height="24" rx="3" class="s-green f-green" stroke-width="1.2"/><text x="438.5" y="185" text-anchor="middle" font-size="12" class="t-green">27</text>
<rect x="458" y="169" width="33" height="24" rx="3" class="s-green f-green" stroke-width="1.2"/><text x="474.5" y="185" text-anchor="middle" font-size="12" class="t-green">29</text>
<rect x="494" y="169" width="33" height="24" rx="3" class="s-green f-green" stroke-width="1.2"/><text x="510.5" y="185" text-anchor="middle" font-size="12" class="t-green">30</text>
<rect x="530" y="169" width="33" height="24" rx="3" class="s-green f-green" stroke-width="1.2"/><text x="546.5" y="185" text-anchor="middle" font-size="12" class="t-green">52</text>
<rect x="566" y="169" width="33" height="24" rx="3" class="s-amber f-amber" stroke-width="1.2"/><text x="582.5" y="185" text-anchor="middle" font-size="12" class="t-amber">63</text>
<rect x="602" y="169" width="33" height="24" rx="3" class="s-purple f-purple" stroke-width="1.2"/><text x="618.5" y="185" text-anchor="middle" font-size="12" class="t-purple">87</text>
<rect x="638" y="169" width="33" height="24" rx="3" class="s-purple f-purple" stroke-width="1.2"/><text x="654.5" y="185" text-anchor="middle" font-size="12" class="t-purple">54</text>
<rect x="386" y="198" width="33" height="24" rx="3" class="s-green f-green" stroke-width="1.2"/><text x="402.5" y="214" text-anchor="middle" font-size="12" class="t-green">19</text>
<rect x="422" y="198" width="33" height="24" rx="3" class="s-green f-green" stroke-width="1.2"/><text x="438.5" y="214" text-anchor="middle" font-size="12" class="t-green">27</text>
<rect x="458" y="198" width="33" height="24" rx="3" class="s-green f-green" stroke-width="1.2"/><text x="474.5" y="214" text-anchor="middle" font-size="12" class="t-green">29</text>
<rect x="494" y="198" width="33" height="24" rx="3" class="s-green f-green" stroke-width="1.2"/><text x="510.5" y="214" text-anchor="middle" font-size="12" class="t-green">30</text>
<rect x="530" y="198" width="33" height="24" rx="3" class="s-green f-green" stroke-width="1.2"/><text x="546.5" y="214" text-anchor="middle" font-size="12" class="t-green">52</text>
<rect x="566" y="198" width="33" height="24" rx="3" class="s-green f-green" stroke-width="1.2"/><text x="582.5" y="214" text-anchor="middle" font-size="12" class="t-green">54</text>
<rect x="602" y="198" width="33" height="24" rx="3" class="s-purple f-purple" stroke-width="1.2"/><text x="618.5" y="214" text-anchor="middle" font-size="12" class="t-purple">87</text>
<rect x="638" y="198" width="33" height="24" rx="3" class="s-amber f-amber" stroke-width="1.2"/><text x="654.5" y="214" text-anchor="middle" font-size="12" class="t-amber">63</text>
<rect x="386" y="227" width="33" height="24" rx="3" class="s-green f-green" stroke-width="1.2"/><text x="402.5" y="243" text-anchor="middle" font-size="12" class="t-green">19</text>
<rect x="422" y="227" width="33" height="24" rx="3" class="s-green f-green" stroke-width="1.2"/><text x="438.5" y="243" text-anchor="middle" font-size="12" class="t-green">27</text>
<rect x="458" y="227" width="33" height="24" rx="3" class="s-green f-green" stroke-width="1.2"/><text x="474.5" y="243" text-anchor="middle" font-size="12" class="t-green">29</text>
<rect x="494" y="227" width="33" height="24" rx="3" class="s-green f-green" stroke-width="1.2"/><text x="510.5" y="243" text-anchor="middle" font-size="12" class="t-green">30</text>
<rect x="530" y="227" width="33" height="24" rx="3" class="s-green f-green" stroke-width="1.2"/><text x="546.5" y="243" text-anchor="middle" font-size="12" class="t-green">52</text>
<rect x="566" y="227" width="33" height="24" rx="3" class="s-green f-green" stroke-width="1.2"/><text x="582.5" y="243" text-anchor="middle" font-size="12" class="t-green">54</text>
<rect x="602" y="227" width="33" height="24" rx="3" class="s-green f-green" stroke-width="1.2"/><text x="618.5" y="243" text-anchor="middle" font-size="12" class="t-green">63</text>
<rect x="638" y="227" width="33" height="24" rx="3" class="s-amber f-amber" stroke-width="1.2"/><text x="654.5" y="243" text-anchor="middle" font-size="12" class="t-amber">87</text>
<text x="340" y="272" text-anchor="middle" font-size="11" class="t-mute">green = final place; amber = swapped out (selection). Both: 28 comparisons; swaps 16 vs 6</text>
</svg>
<p>Bubble sort builds the sorted block on the <b>right</b> by many small adjacent swaps; selection sort builds it on the <b>left</b> with at most one long-distance swap per pass. Note selection pass 3: the minimum 29 is already in place, so no swap.</p>
<h2>4. Bubble versus selection</h2>
<div class="tw"><table>
<tr><th class="l">Point</th><th class="l">Bubble sort (with flag)</th><th class="l">Selection sort</th></tr>
<tr><td class="l">Comparisons</td><td class="l">$n - 1$ (best) to $\frac{n(n-1)}{2}$</td><td class="l">always $\frac{n(n-1)}{2}$</td></tr>
<tr><td class="l">Swaps</td><td class="l r">= inversions, up to $\frac{n(n-1)}{2}$</td><td class="l g">at most $n - 1$</td></tr>
<tr><td class="l">Best / worst time</td><td class="l g">$\Theta(n)$ / $\Theta(n^2)$</td><td class="l r">$\Theta(n^2)$ / $\Theta(n^2)$</td></tr>
<tr><td class="l">After pass k</td><td class="l">largest k elements fixed at the end</td><td class="l">smallest k elements fixed at the front</td></tr>
<tr><td class="l">Stable</td><td class="l g">yes</td><td class="l r">no</td></tr>
<tr><td class="l">Adaptive</td><td class="l g">yes</td><td class="l r">no</td></tr>
<tr><td class="l">In-place</td><td class="l">yes</td><td class="l">yes</td></tr>
</table></div>

<div class="wex"><p class="lab">Worked example 5</p>
<p class="q">With the flagged bubble sort, compare the number of passes and comparisons for (a) 5 1 2 3 4 and (b) 2 3 4 5 1.</p>
<p class="sol">Solution</p>
<ol><li>(a) Pass 1 carries 5 to the end with 4 swaps: 1 2 3 4 5. Pass 2 makes 3 comparisons and no swap, so the flag stops it. 2 passes, $4 + 3 = 7$ comparisons, 4 swaps.</li>
<li>(b) The small element 1 is at the end and moves left only one place per pass: 2 3 4 1 5, 2 3 1 4 5, 2 1 3 4 5, 1 2 3 4 5. 4 passes, $4 + 3 + 2 + 1 = 10$ comparisons, 4 swaps.</li>
<li>Both have 4 inversions (so 4 swaps), yet (b) needs twice the passes.</li></ol>
<p class="ans">Answer: large elements move right fast ("rabbits"), small elements at the right end move left slowly ("turtles"). (a) 2 passes / 7 comparisons, (b) 4 passes / 10 comparisons; checked with the C program.</p></div>

<div class="wex"><p class="lab">Worked example 6</p>
<p class="q">Without running bubble sort, find how many swaps it makes on 5 1 4 2 8.</p>
<p class="sol">Solution</p>
<ol><li>Each adjacent swap removes exactly one inversion (a pair $i &lt; j$ with $a[i] &gt; a[j]$), and the sorted array has none.</li>
<li>Inversions: (5,1), (5,4), (5,2), (4,2). That is 4.</li></ol>
<p class="ans">Answer: exactly 4 swaps (pass 1: 1 4 2 5 8 after 3 swaps; pass 2: 1 2 4 5 8 after 1 more).</p></div>

<div class="reveal"><button type="button" class="btn">Try it first: selection sort of 30 52 29 87 63 27 19 54, how many swaps?</button><div hidden>
<p>Pass minima: 19, 27, 29, 30, 52, 54, 63. In pass 3 the minimum 29 is already at index 2, so no swap; every other pass swaps once. <b>6 swaps</b>, 28 comparisons (always $\frac{n(n-1)}{2}$). Bubble sort needed 16 swaps for the same array.</p></div></div>
<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Running the inner loop of bubble sort to <code>j &lt; n</code>: then a[j+1] reads past the array. It must be <code>j &lt; n - 1 - i</code>.</li>
<li>In selection sort, swapping inside the inner loop every time a smaller element is seen. That is a different (worse) algorithm; remember the index and swap once per pass.</li>
<li>Claiming selection sort has a best case of $O(n)$. It always scans the whole unsorted part.</li>
<li>In dry runs, showing the array only at the end. CAT questions award marks for the state after <b>every</b> pass.</li>
<li>Writing <code>a[j] &gt;= a[j+1]</code> in bubble sort: it still sorts, but swaps equal keys and so loses stability.</li>
</ul></div>
<div class="box tip"><p class="t">Exam tip: identify the algorithm from an intermediate array</p>
<p>Bubble sort: the largest elements are already at the <b>right end</b>. Selection sort: the smallest elements are at the <b>left end</b> in final position. Insertion sort: the <b>left part is sorted among itself</b> but may still receive smaller elements. Write the reason in one line; that line earns the mark.</p></div>
<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Bubble sort: what is fixed after pass k?</div><div class="bk">The k largest elements, at the right end</div></div>
<div class="flip"><div class="fr">Selection sort: what is fixed after pass k?</div><div class="bk">The k smallest elements, at the left end</div></div>
<div class="flip"><div class="fr">Comparisons of plain bubble or selection sort</div><div class="bk">$\frac{n(n-1)}{2}$ (28 for n = 8)</div></div>
<div class="flip"><div class="fr">Swaps made by bubble sort</div><div class="bk">= number of inversions (0 to $\frac{n(n-1)}{2}$)</div></div>
<div class="flip"><div class="fr">Swaps made by selection sort</div><div class="bk">at most $n - 1$: good when writes are expensive</div></div>
<div class="flip"><div class="fr">Best case of flagged bubble sort</div><div class="bk">sorted input: one pass, $n - 1$ comparisons, $\Theta(n)$</div></div>
<div class="flip"><div class="fr">Which is stable?</div><div class="bk">Bubble (swaps only when strictly greater); selection is not</div></div>
<div class="flip"><div class="fr">Turtle</div><div class="bk">A small element near the right end: bubble sort moves it left only one place per pass</div></div>
</div>`,
  quiz: [
    {q: "After the first pass of bubble sort (ascending), which element is guaranteed to be in its final position?", o: ["the smallest, at index 0", "the largest, at index n - 1", "the middle element", "none"], a: 1, w: "Each pass carries the largest remaining element to the end of the unsorted part."},
    {q: "Number of comparisons made by selection sort on n elements:", o: ["$n(n-1)/2$ always", "n - 1", "depends on the input order", String.raw`$n \log n$`], a: 0, w: "Each pass scans the whole unsorted part regardless of the data."},
    {q: "The maximum number of swaps made by selection sort on n elements is:", o: ["n(n - 1)/2", "n - 1", "n log n", "n^2"], a: 1, w: "At most one swap per pass and there are n - 1 passes."},
    {q: "Which of these sorts is stable?", o: ["Selection sort", "Bubble sort", "Both", "Neither"], a: 1, w: "Bubble sort swaps only strictly greater neighbours, so equal keys never pass each other. Selection sort can jump an element over an equal one."},
    {q: "Bubble sort with a swap flag on an already sorted array of n elements makes:", o: ["0 comparisons", "n(n - 1)/2 comparisons", "n - 1 comparisons", "n log n comparisons"], a: 2, w: "One pass with no swap, then it stops: the best case is Theta(n)."},
    {q: "The number of swaps made by bubble sort equals:", o: ["the number of inversions in the input", "n - 1", "the number of passes", "always n(n - 1)/2"], a: 0, w: "Each adjacent swap removes exactly one inversion."},
    {q: "Selection sort of 29 10 14 37 13: the array after pass 2 is:", o: ["10 13 14 37 29", "10 29 14 37 13", "10 13 14 29 37", "10 14 29 37 13"], a: 0, w: "Pass 1 puts 10 first (swap with 29); pass 2 finds 13 at index 4 and swaps it with 29: 10 13 14 37 29."},
    {q: "Bubble sort of the slide array 30 52 29 87 63 27 19 54: the array after pass 1 is", o: ["30 29 52 63 27 19 54 87", "29 30 52 27 19 54 63 87", "19 52 29 87 63 27 30 54", "30 52 29 63 27 19 54 87"], a: 0, w: "87 is carried to the end by 4 swaps after 52 and 29 were swapped. The second option is pass 2; the third is selection pass 1; the last forgets the 52/29 swap."},
    {q: "How many swaps does bubble sort make on 30 52 29 87 63 27 19 54?", o: ["16", "28", "6", "7"], a: 0, w: "Swaps = inversions = 16 (5 + 4 + 2 + 2 + 2 + 1 per pass). 28 is the number of comparisons; 6 is selection sort; 7 is the number of passes."},
    {q: "Selection sort on the same array: which pass makes no swap?", o: ["Pass 3 (minimum 29 is already in place)", "Pass 1", "Pass 7", "None, every pass swaps"], a: 0, w: "After passes 1 and 2 the array is 19 27 29 87 63 52 30 54; the minimum of a[2..7] is 29 at index 2 itself. Pass 1 swaps 30 and 19; pass 7 swaps 87 and 63."},
    {q: "Flagged bubble sort on 2 3 4 5 1 needs how many passes?", o: ["4", "1", "2", "5"], a: 0, w: "The 1 at the end moves left one place per pass (a turtle): 4 passes, the last of which still swaps, so the flag never stops it early. 5 1 2 3 4 needs only 2."},
    {q: "How many swaps does bubble sort make on 5 1 4 2 8?", o: ["4", "3", "10", "2"], a: 0, w: "Inversions: (5,1), (5,4), (5,2), (4,2) = 4, and each adjacent swap removes exactly one inversion. 10 is the comparison count of 5 elements."},
    {q: "In bubble sort, changing the comparison a[j] &gt; a[j+1] to a[j] &gt;= a[j+1] makes the sort:", o: ["unstable (equal keys get swapped) and slower", "faster", "unchanged", "descending"], a: 0, w: "Swapping equal neighbours reverses their order, so stability is lost, and the extra swaps waste time. The order is still ascending."},
    {q: "Which input makes selection sort do the fewest comparisons?", o: ["None: it always makes n(n-1)/2", "Sorted input", "Reverse-sorted input", "All equal keys"], a: 0, w: "Selection sort scans the whole unsorted part every pass regardless of order, so it is not adaptive. Only the number of swaps can change."},
    {q: "Flash memory wears out with every write. Between bubble and selection sort, which is preferred and why?", o: ["Selection: at most n - 1 swaps", "Bubble: fewer comparisons", "Bubble: it is stable", "Either; both do n^2 writes"], a: 0, w: "Selection sort writes at most 2(n - 1) elements; bubble sort may swap n(n-1)/2 times. Comparisons do not wear the memory."}
  ],
  exam: [
    {q: "Write the bubble sort algorithm in C with an early-termination flag. Sort the list 52, 18, 37, 6, 44, 29 showing the array after each pass and give the total number of comparisons and swaps. (10 marks)", m: 10, ans: String.raw`<pre><code>void bubble_sort(int a[], int n) {
    int i, j, temp, swapped;
    for (i = 0; i &lt; n - 1; i++) {
        swapped = 0;
        for (j = 0; j &lt; n - 1 - i; j++)
            if (a[j] &gt; a[j + 1]) {
                temp = a[j]; a[j] = a[j + 1]; a[j + 1] = temp;
                swapped = 1;
            }
        if (!swapped) break;
    }
}</code></pre>
<div class="tw"><table><tr><th class="l">After</th><th class="l">Array</th><th class="l">Swaps in the pass</th></tr>
<tr><td class="l">Start</td><td class="l">52 18 37 6 44 29</td><td class="l"></td></tr>
<tr><td class="l">Pass 1</td><td class="l">18 37 6 44 29 <b>52</b></td><td class="l">(52,18) (52,37) (52,6) (52,44) (52,29): 5</td></tr>
<tr><td class="l">Pass 2</td><td class="l">18 6 37 29 <b>44 52</b></td><td class="l">(37,6) (44,29): 2</td></tr>
<tr><td class="l">Pass 3</td><td class="l">6 18 29 <b>37 44 52</b></td><td class="l">(18,6) (37,29): 2</td></tr>
<tr><td class="l">Pass 4</td><td class="l">6 18 29 37 44 52</td><td class="l">none: flag stops the sort</td></tr></table></div>
<p>Comparisons: 5 + 4 + 3 + 2 = 14. Swaps: 5 + 2 + 2 = 9 (= the number of inversions of the input). The tracer and the compiled program give the same passes.</p>
<p>Complexity: worst and average $\Theta(n^2)$; best (sorted input) $\Theta(n)$ because of the flag; $O(1)$ extra space; stable.</p>`},
    {q: "Explain selection sort with an algorithm. Sort 29, 72, 98, 13, 87, 66, 52, 51, 36 showing every pass. Derive the number of comparisons and state why selection sort is not stable. (10 marks)", m: 10, ans: String.raw`<p><b>Algorithm:</b> for i = 0 to n - 2: find the index min of the smallest element of a[i..n-1]; swap a[i] and a[min]. After pass i + 1 the first i + 1 elements are the smallest ones, in order.</p>
<pre><code>for (i = 0; i &lt; n - 1; i++) {
    min = i;
    for (j = i + 1; j &lt; n; j++)
        if (a[j] &lt; a[min]) min = j;
    if (min != i) { t = a[i]; a[i] = a[min]; a[min] = t; }
}</code></pre>
<div class="tw"><table><tr><th class="l">Pass</th><th class="l">Minimum (index)</th><th class="l">Array after the pass</th></tr>
<tr><td class="l">1</td><td class="l">13 (3)</td><td class="l"><b>13</b> 72 98 29 87 66 52 51 36</td></tr>
<tr><td class="l">2</td><td class="l">29 (3)</td><td class="l"><b>13 29</b> 98 72 87 66 52 51 36</td></tr>
<tr><td class="l">3</td><td class="l">36 (8)</td><td class="l"><b>13 29 36</b> 72 87 66 52 51 98</td></tr>
<tr><td class="l">4</td><td class="l">51 (7)</td><td class="l"><b>13 29 36 51</b> 87 66 52 72 98</td></tr>
<tr><td class="l">5</td><td class="l">52 (6)</td><td class="l"><b>13 29 36 51 52</b> 66 87 72 98</td></tr>
<tr><td class="l">6</td><td class="l">66 (5), no swap</td><td class="l"><b>13 29 36 51 52 66</b> 87 72 98</td></tr>
<tr><td class="l">7</td><td class="l">72 (7)</td><td class="l"><b>13 29 36 51 52 66 72</b> 87 98</td></tr>
<tr><td class="l">8</td><td class="l">87 (7), no swap</td><td class="l"><b>13 29 36 51 52 66 72 87 98</b></td></tr></table></div>
<p><b>Comparisons:</b> pass $i$ compares $n - i$ pairs: $(n-1) + (n-2) + \dots + 1 = \frac{n(n-1)}{2} = 36$ for $n = 9$, for any input. Time $\Theta(n^2)$ in all cases; swaps here 6 (at most $n - 1 = 8$).</p>
<p><b>Not stable:</b> the swap moves a[i] far to the right, possibly over an element with an equal key. Example: (Asha,72), (Ravi,65), (Neha,72), (Kiran,65) becomes (Ravi,65), (Kiran,65), (Neha,72), (Asha,72): the two 72s changed order.</p>`},
    {q: "Compare bubble sort and selection sort on: number of comparisons, number of swaps, best case, stability and adaptivity. Which would you choose when swaps are very expensive, and why? (6 marks)", m: 6, ans: String.raw`<div class="tw"><table><tr><th class="l">Point</th><th class="l">Bubble (with flag)</th><th class="l">Selection</th></tr>
<tr><td class="l">Comparisons</td><td class="l">$n-1$ to $n(n-1)/2$</td><td class="l">exactly $n(n-1)/2$</td></tr>
<tr><td class="l">Swaps</td><td class="l">= inversions, up to $n(n-1)/2$</td><td class="l">at most $n - 1$</td></tr>
<tr><td class="l">Best case</td><td class="l">$\Theta(n)$ (sorted input)</td><td class="l">$\Theta(n^2)$</td></tr>
<tr><td class="l">Worst/average</td><td class="l">$\Theta(n^2)$</td><td class="l">$\Theta(n^2)$</td></tr>
<tr><td class="l">Stable</td><td class="l">yes</td><td class="l">no</td></tr>
<tr><td class="l">Adaptive</td><td class="l">yes</td><td class="l">no</td></tr>
<tr><td class="l">Space</td><td class="l">$O(1)$</td><td class="l">$O(1)$</td></tr></table></div>
<p>When swaps (writes) are expensive, e.g. large records or flash memory with limited write cycles, choose <b>selection sort</b>: it makes at most $n - 1$ swaps, against up to $n(n-1)/2$ for bubble sort. (Or sort an array of pointers/indices instead of moving the records.)</p>`},
    {q: "Sort the array 30, 52, 29, 87, 63, 27, 19, 54 using bubble sort. Show every comparison of pass 1 and the array after each pass. Count the comparisons and swaps and relate the swaps to the inversions of the array. (10 marks)", m: 10, ans: String.raw`<p><b>Pass 1 (3 marks).</b> (30,52) no; (52,29) swap; (52,87) no; (87,63) swap; (87,27) swap; (87,19) swap; (87,54) swap. Result 30 29 52 63 27 19 54 87.</p>
<div class="tw"><table><tr><th class="l">After</th><th class="l">Array</th><th>Comparisons</th><th>Swaps</th></tr>
<tr><td class="l">Pass 1</td><td class="l">30 29 52 63 27 19 54 87</td><td>7</td><td>5</td></tr>
<tr><td class="l">Pass 2</td><td class="l">29 30 52 27 19 54 63 87</td><td>6</td><td>4</td></tr>
<tr><td class="l">Pass 3</td><td class="l">29 30 27 19 52 54 63 87</td><td>5</td><td>2</td></tr>
<tr><td class="l">Pass 4</td><td class="l">29 27 19 30 52 54 63 87</td><td>4</td><td>2</td></tr>
<tr><td class="l">Pass 5</td><td class="l">27 19 29 30 52 54 63 87</td><td>3</td><td>2</td></tr>
<tr><td class="l">Pass 6</td><td class="l">19 27 29 30 52 54 63 87</td><td>2</td><td>1</td></tr>
<tr><td class="l">Pass 7</td><td class="l">19 27 29 30 52 54 63 87</td><td>1</td><td>0</td></tr></table></div>
<p><b>Table (4 marks).</b> <b>Counts (3 marks):</b> 28 comparisons $= \frac{8 \times 7}{2}$; 16 swaps. An inversion is a pair $i &lt; j$ with $a[i] &gt; a[j]$; each adjacent swap removes exactly one, so swaps = inversions = 16 (e.g. 30 forms inversions with 29, 27, 19; 52 with 29, 27, 19; and so on).</p>`},
    {q: "Using 30, 52, 29, 87, 63, 27, 19, 54, show the passes of selection sort. Give the number of comparisons and swaps and compare them with bubble sort on the same data. (8 marks)", m: 8, ans: String.raw`<div class="tw"><table><tr><th>Pass</th><th>Minimum</th><th class="l">Array after the pass</th></tr>
<tr><td>1</td><td>19</td><td class="l">19 52 29 87 63 27 30 54</td></tr>
<tr><td>2</td><td>27</td><td class="l">19 27 29 87 63 52 30 54</td></tr>
<tr><td>3</td><td>29</td><td class="l">19 27 29 87 63 52 30 54 (no swap)</td></tr>
<tr><td>4</td><td>30</td><td class="l">19 27 29 30 63 52 87 54</td></tr>
<tr><td>5</td><td>52</td><td class="l">19 27 29 30 52 63 87 54</td></tr>
<tr><td>6</td><td>54</td><td class="l">19 27 29 30 52 54 87 63</td></tr>
<tr><td>7</td><td>63</td><td class="l">19 27 29 30 52 54 63 87</td></tr></table></div>
<p><b>Passes (5 marks).</b> <b>Counts (2 marks):</b> comparisons $7 + 6 + \dots + 1 = 28$; swaps 6. <b>Comparison (1 mark):</b> same 28 comparisons as bubble sort, but 6 swaps instead of 16.</p>`},
    {q: "Explain why bubble sort is adaptive and stable while selection sort is neither. Illustrate adaptivity with 5 1 2 3 4 and 2 3 4 5 1, giving passes and comparisons for the flagged bubble sort. (8 marks)", m: 8, ans: String.raw`<p><b>Adaptive (2 marks).</b> With a swap flag, bubble sort stops after a pass with no swaps, so nearly sorted inputs finish early (sorted input: 1 pass, $n - 1$ comparisons). Selection sort always scans the whole unsorted part: $\frac{n(n-1)}{2}$ comparisons for any input.</p>
<p><b>Stable (2 marks).</b> Bubble sort swaps only neighbours that are strictly out of order, so equal keys never pass each other. Selection sort swaps a[k] with a far-away minimum, which can jump a[k] over an equal key: (72, Asha), (65, Ravi), (72, Neha), (65, Kiran) gives Ravi, Kiran, Neha, Asha: the two 72s are reversed.</p>
<p><b>Examples (4 marks).</b> 5 1 2 3 4: pass 1 moves 5 to the end (4 comparisons, 4 swaps); pass 2 makes 3 comparisons, no swap, stop: 2 passes, 7 comparisons. 2 3 4 5 1: the 1 moves one place per pass: 4 passes, $4 + 3 + 2 + 1 = 10$ comparisons. Same number of inversions (4) but different work: bubble sort is fast for "rabbits" and slow for "turtles".</p>`},
    {q: "Write the C function for selection sort and derive the number of comparisons. Modify it to sort in descending order and state the number of swaps in the worst case. (5 marks)", m: 5, ans: String.raw`<pre><code>void selection_sort_desc(int a[], int n) {
    int k, j, m, t;
    for (k = 0; k &lt; n - 1; k++) {
        m = k;                          /* index of the largest so far */
        for (j = k + 1; j &lt; n; j++)
            if (a[j] &gt; a[m]) m = j;    /* '&gt;' gives descending order */
        if (m != k) { t = a[k]; a[k] = a[m]; a[m] = t; }
    }
}</code></pre>
<p><b>Code (2 marks).</b> <b>Comparisons (2 marks):</b> pass $k$ compares $n - 1 - k$ times: $\sum_{k=0}^{n-2}(n-1-k) = \frac{n(n-1)}{2} = \Theta(n^2)$. <b>Swaps (1 mark):</b> at most one per pass, $n - 1$ in the worst case.</p>`}
  ],
  init: function (root) { (function (root, defAlg) {
  var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
  var frames = [], fi = 0, res = null, alg = defAlg;
  function trace(alg, src) {
    var a = src.slice(), n = a.length, fr = [], st = {c: 0, s: 0, m: 0}, fixed = [], i, j, t;
    for (i = 0; i < n; i++) fixed.push(false);
    function snap(lab, mark, note, arr, fx) {
      fr.push({lab: lab, cells: (arr || a).slice(), fixed: (fx || fixed).slice(), mark: mark || [], note: note});
    }
    function allFixed() { for (var k = 0; k < n; k++) fixed[k] = true; }
    snap('Start', [], 'Input array, n = ' + n + '.');
    if (alg === 'bubble') {
      for (i = 0; i < n - 1; i++) {
        var sw = [], cc = 0, mk = [];
        for (j = 0; j < n - 1 - i; j++) {
          st.c++; cc++;
          if (a[j] > a[j + 1]) { sw.push('(' + a[j] + ',' + a[j + 1] + ')'); t = a[j]; a[j] = a[j + 1]; a[j + 1] = t; st.s++; mk.push(j, j + 1); }
        }
        fixed[n - 1 - i] = true;
        if (!sw.length) { allFixed(); snap('Pass ' + (i + 1), [], cc + ' comparisons, no swap: the array is sorted, stop early.'); break; }
        if (i === n - 2) allFixed();
        snap('Pass ' + (i + 1), mk, cc + ' comparisons; swapped ' + sw.join(' ') + '. Largest remaining value ' + a[n - 1 - i] + ' has bubbled to index ' + (n - 1 - i) + '.');
      }
    } else if (alg === 'selection') {
      for (i = 0; i < n - 1; i++) {
        var mn = i;
        for (j = i + 1; j < n; j++) { st.c++; if (a[j] < a[mn]) mn = j; }
        var note = 'Smallest of a[' + i + '..' + (n - 1) + '] is ' + a[mn] + ' at index ' + mn;
        if (mn !== i) { t = a[i]; a[i] = a[mn]; a[mn] = t; st.s++; note += '; swap a[' + i + '] and a[' + mn + '].'; }
        else note += '; already in place, no swap.';
        fixed[i] = true; if (i === n - 2) fixed[n - 1] = true;
        snap('Pass ' + (i + 1), mn !== i ? [i, mn] : [i], (n - 1 - i) + ' comparisons. ' + note);
      }
    } else if (alg === 'insertion') {
      for (i = 1; i < n; i++) {
        var key = a[i], sh = [];
        j = i - 1;
        while (j >= 0) { st.c++; if (a[j] > key) { sh.push(a[j]); a[j + 1] = a[j]; st.m++; j--; } else break; }
        a[j + 1] = key;
        var mk2 = []; for (var q = j + 1; q <= i; q++) mk2.push(q);
        var fx = []; for (var r = 0; r < n; r++) fx.push(r <= i);
        snap('Pass ' + i, mk2, 'key = ' + key + (sh.length ? '; shift ' + sh.join(', ') + ' one place right' : '; no shift (already larger than its left neighbour)') + '; insert at index ' + (j + 1) + '. a[0..' + i + '] is now sorted.', a, fx);
      }
      allFixed();
    } else if (alg === 'quick') {
      var part = function (lo, hi) {
        var p = a[lo], ii = lo + 1, jj = hi, sws = [];
        while (ii <= jj) {
          while (ii <= hi && (st.c++, a[ii] <= p)) ii++;
          while ((st.c++, a[jj] > p)) jj--;
          if (ii < jj) { sws.push('(' + a[ii] + ',' + a[jj] + ')'); t = a[ii]; a[ii] = a[jj]; a[jj] = t; st.s++; }
        }
        t = a[lo]; a[lo] = a[jj]; a[jj] = t; if (lo !== jj) st.s++;
        fixed[jj] = true;
        var mk3 = []; for (var z = lo; z <= hi; z++) mk3.push(z);
        snap('partition(' + lo + '..' + hi + ')', mk3, 'pivot = ' + p + (sws.length ? '; i/j swaps ' + sws.join(' ') : '; no i/j swap') + '; pivot ' + p + ' goes to index ' + jj + ' (left part <= ' + p + ', right part > ' + p + ').');
        return jj;
      };
      var qs = function (lo, hi) {
        if (lo < hi) { var pp = part(lo, hi); qs(lo, pp - 1); qs(pp + 1, hi); }
        else if (lo === hi) fixed[lo] = true;
      };
      qs(0, n - 1); allFixed();
    } else if (alg === 'merge') {
      var ms = function (lo, hi) {
        if (lo < hi) {
          var mid = Math.floor((lo + hi) / 2), L, R, b = [], x, y;
          ms(lo, mid); ms(mid + 1, hi);
          L = a.slice(lo, mid + 1); R = a.slice(mid + 1, hi + 1); x = 0; y = 0;
          while (x < L.length && y < R.length) { st.c++; if (L[x] <= R[y]) b.push(L[x++]); else b.push(R[y++]); }
          while (x < L.length) b.push(L[x++]);
          while (y < R.length) b.push(R[y++]);
          for (var z = 0; z < b.length; z++) { a[lo + z] = b[z]; st.m++; }
          var mk4 = []; for (z = lo; z <= hi; z++) mk4.push(z);
          snap('merge(' + lo + '..' + mid + ', ' + (mid + 1) + '..' + hi + ')', mk4, '[' + L.join(' ') + '] + [' + R.join(' ') + '] -> [' + b.join(' ') + ']');
        }
      };
      ms(0, n - 1);
    } else if (alg === 'counting') {
      var k = 0, cnt = [], out = [], nf = [];
      for (i = 0; i < n; i++) if (a[i] > k) k = a[i];
      for (i = 0; i <= k; i++) cnt.push(0);
      for (i = 0; i < n; i++) cnt[a[i]]++;
      for (i = 0; i <= k; i++) nf.push(false);
      snap('count[0..' + k + ']', [], 'Step 1: count[v] = how many times v occurs (k = ' + k + ').', cnt, nf);
      for (i = 1; i <= k; i++) cnt[i] += cnt[i - 1];
      snap('cumulative', [], 'Step 2: count[v] += count[v-1]; now count[v] = number of keys <= v = last position (1-based) for v.', cnt, nf);
      for (i = 0; i < n; i++) out.push('-');
      var of = []; for (i = 0; i < n; i++) of.push(false);
      for (i = n - 1; i >= 0; i--) {
        var pos = cnt[a[i]] - 1;
        out[pos] = a[i]; cnt[a[i]]--; st.m++; of[pos] = true;
        snap('a[' + i + '] = ' + a[i], [pos], 'Step 3 (right to left): out[count[' + a[i] + '] - 1] = out[' + pos + '] = ' + a[i] + '; count[' + a[i] + '] becomes ' + cnt[a[i]] + '.', out, of);
      }
      a = out.slice();
    }
    if (alg !== 'counting') { for (i = 0; i < n; i++) fr[fr.length - 1].fixed[i] = true; }
    return {frames: fr, stats: st, result: a};
  }

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function show() {
    var w = 0, i, j, f, h = [];
    for (i = 0; i < frames.length; i++) if (frames[i].cells.length > w) w = frames[i].cells.length;
    h.push('<div class="tw"><table><tr><th class="l">Step</th>');
    for (j = 0; j < w; j++) h.push('<th>' + j + '</th>');
    h.push('<th class="l">What happened</th></tr>');
    for (i = 0; i <= fi; i++) {
      f = frames[i];
      h.push('<tr><td class="l">' + esc(f.lab) + '</td>');
      for (j = 0; j < w; j++) {
        if (j >= f.cells.length) { h.push('<td></td>'); continue; }
        var v = esc(f.cells[j]), m = f.mark.indexOf(j) >= 0 && i > 0;
        if (f.fixed[j]) v = '<b>' + v + '</b>';
        h.push('<td' + (m ? ' class="hl"' : '') + '>' + v + '</td>');
      }
      h.push('<td class="l">' + esc(f.note) + '</td></tr>');
    }
    h.push('</table></div>');
    q('log').innerHTML = h.join('');
    q('cnt').textContent = 'Step ' + (fi + 1) + ' of ' + frames.length;
    if (fi === frames.length - 1) {
      var s = res.stats, t = 'Sorted: ' + res.result.join(' ') + '. ';
      if (alg === 'counting') t += 'No key comparisons; ' + s.m + ' writes into the output array.';
      else t += s.c + ' key comparisons' + (alg === 'insertion' ? ', ' + s.m + ' shifts.' : alg === 'merge' ? ', ' + s.m + ' copies back from the temporary array.' : ', ' + s.s + ' swaps.');
      q('sum').textContent = t;
    } else q('sum').textContent = '';
  }
  function load() {
    var raw = q('arr').value.split(/[\s,;]+/).filter(function (x) { return x !== ''; }), a = [], i, v;
    alg = q('alg').value;
    for (i = 0; i < raw.length; i++) {
      if (!/^-?\d+$/.test(raw[i])) { a = null; break; }
      v = parseInt(raw[i], 10); if (Math.abs(v) > 9999) { a = null; break; } a.push(v);
    }
    if (!a || a.length < 1 || a.length > 12) { q('log').textContent = 'Type 1 to 12 whole numbers (between -9999 and 9999), separated by spaces or commas.'; q('sum').textContent = ''; q('cnt').textContent = ''; frames = []; return; }
    if (alg === 'counting') for (i = 0; i < a.length; i++) if (a[i] < 0 || a[i] > 20) { q('log').textContent = 'Counting sort here needs keys from 0 to 20 (the count array has one slot per key value).'; q('sum').textContent = ''; q('cnt').textContent = ''; frames = []; return; }
    res = trace(alg, a); frames = res.frames; fi = 0; show();
  }
  q('go').addEventListener('click', load);
  q('alg').addEventListener('change', load);
  q('nx').addEventListener('click', function () { if (frames.length && fi < frames.length - 1) { fi++; show(); } });
  q('all').addEventListener('click', function () { if (frames.length) { fi = frames.length - 1; show(); } });
  q('rnd').addEventListener('click', function () {
    var n = 6 + Math.floor(Math.random() * 3), a = [], i, mx = q('alg').value === 'counting' ? 10 : 99;
    for (i = 0; i < n; i++) a.push(Math.floor(Math.random() * (mx + 1)));
    q('arr').value = a.join(' '); load();
  });
  q('alg').value = defAlg;
  load();
})(root, 'bubble'); }
});

COURSE.lessons.push({
  id: "m3-7",
  mod: 3,
  title: "Insertion sort and counting sort",
  min: 50,
  hy: true,
  html: String.raw`
<p class="lead">Insertion sort builds the sorted list one element at a time, the way you sort playing cards in your hand; it is the best simple sort for small or nearly sorted data. Counting sort does not compare keys at all: it counts them, and sorts small-range integers in linear time.</p>

<h2>1. Insertion sort</h2>
<p><b>Idea:</b> a[0] alone is a sorted list. In pass $i$ ($i = 1, 2, \dots, n-1$) take <code>key = a[i]</code>, shift every element of the sorted part a[0..i-1] that is greater than key one place to the right, and drop key into the gap. After pass $i$, a[0..i] is sorted (but its elements are not necessarily in their final places, unlike selection sort).</p>
<div class="box def"><p class="t">Key idea: algorithm INSERTION(A, N)</p>
<pre><code>1. Repeat steps 2 to 4 for K = 2 to N:
2.     Set TEMP := A[K] and PTR := K - 1.
3.     Repeat while PTR &gt;= 1 and TEMP &lt; A[PTR]:
           (a) Set A[PTR + 1] := A[PTR].      [move element forward]
           (b) Set PTR := PTR - 1.
4.     Set A[PTR + 1] := TEMP.                [insert in its place]
5. Exit.</code></pre>
<p>(Lipschutz avoids the PTR &gt;= 1 test by putting a sentinel $A[0] = -\infty$.)</p></div>
<pre><code>void insertion_sort(int a[], int n) {
    int i, j, key;
    for (i = 1; i &lt; n; i++) {
        key = a[i];                      /* element to insert         */
        j = i - 1;
        while (j &gt;= 0 &amp;&amp; a[j] &gt; key) {   /* shift larger ones right   */
            a[j + 1] = a[j];
            j--;
        }
        a[j + 1] = key;                  /* drop key into the gap     */
    }
}</code></pre>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Sort 35, 12, 47, 5, 28, 19 by insertion sort. Show the array after each pass, and count comparisons and shifts.</p>
<p class="sol">Solution</p>
<div class="tw"><table><tr><th class="l">Pass</th><th>key</th><th class="l">Shifted right</th><th class="l">Array (sorted part in bold)</th><th>Comparisons</th></tr>
<tr><td class="l">start</td><td></td><td class="l"></td><td class="l"><b>35</b> 12 47 5 28 19</td><td></td></tr>
<tr><td class="l">1</td><td>12</td><td class="l">35</td><td class="l"><b>12 35</b> 47 5 28 19</td><td>1</td></tr>
<tr><td class="l">2</td><td>47</td><td class="l">none</td><td class="l"><b>12 35 47</b> 5 28 19</td><td>1</td></tr>
<tr><td class="l">3</td><td>5</td><td class="l">47, 35, 12</td><td class="l"><b>5 12 35 47</b> 28 19</td><td>3</td></tr>
<tr><td class="l">4</td><td>28</td><td class="l">47, 35</td><td class="l"><b>5 12 28 35 47</b> 19</td><td>3</td></tr>
<tr><td class="l">5</td><td>19</td><td class="l">47, 35, 28</td><td class="l"><b>5 12 19 28 35 47</b></td><td>4</td></tr></table></div>
<ol><li>Pass 4: 47 &gt; 28 and 35 &gt; 28 shift; 12 &gt; 28 is false, so the scan stops after 3 comparisons and 28 goes to index 2.</li>
<li>Shifts: 1 + 0 + 3 + 2 + 3 = 9, which equals the number of inversions in the input.</li></ol>
<p class="ans">Answer: 5 12 19 28 35 47; 12 comparisons and 9 shifts (the compiled program printed the same passes and "comparisons = 12, shifts = 9").</p></div>

<h3>Picture it: one pass = lift, shift, drop</h3>
<svg class="fig" viewBox="0 0 680 210" role="img" aria-label="Insertion sort pass 3: key 5 is lifted out, 47, 35 and 12 shift one place right, and 5 drops into index 0">
<text x="440" y="16" font-size="12" class="t-mute">before pass 3: key = a[3] = 5</text>
<rect x="60" y="26" width="56" height="34" rx="5" class="s-blue f-blue" stroke-width="2"/><text x="88.0" y="48" text-anchor="middle" font-size="14" class="t-blue">12</text>
<rect x="124" y="26" width="56" height="34" rx="5" class="s-blue f-blue" stroke-width="2"/><text x="152.0" y="48" text-anchor="middle" font-size="14" class="t-blue">35</text>
<rect x="188" y="26" width="56" height="34" rx="5" class="s-blue f-blue" stroke-width="2"/><text x="216.0" y="48" text-anchor="middle" font-size="14" class="t-blue">47</text>
<rect x="252" y="26" width="56" height="34" rx="5" class="s-amber f-amber" stroke-width="2"/><text x="280.0" y="48" text-anchor="middle" font-size="14" class="t-amber">5</text>
<rect x="316" y="26" width="56" height="34" rx="5" class="s-gray f-gray" stroke-width="2"/><text x="344.0" y="48" text-anchor="middle" font-size="14" class="t-gray">28</text>
<rect x="380" y="26" width="56" height="34" rx="5" class="s-gray f-gray" stroke-width="2"/><text x="408.0" y="48" text-anchor="middle" font-size="14" class="t-gray">19</text>
<path d="M216.0,62 Q248.0,90 274.0,66" fill="none" class="s-red" stroke-width="2"/><polygon points="274.0,62 278.0,71 268.0,69" class="d-red"/>
<text x="248.0" y="98" text-anchor="middle" font-size="11" class="t-red">shift 1</text>
<path d="M152.0,62 Q184.0,90 210.0,66" fill="none" class="s-red" stroke-width="2"/><polygon points="210.0,62 214.0,71 204.0,69" class="d-red"/>
<text x="184.0" y="98" text-anchor="middle" font-size="11" class="t-red">shift 2</text>
<path d="M88.0,62 Q120.0,90 146.0,66" fill="none" class="s-red" stroke-width="2"/><polygon points="146.0,62 150.0,71 140.0,69" class="d-red"/>
<text x="120.0" y="98" text-anchor="middle" font-size="11" class="t-red">shift 3</text>
<path d="M280,26 C280,6 88,6 88,22" fill="none" class="s-amber" stroke-width="2" stroke-dasharray="5 4"/>
<text x="290" y="14" font-size="11" class="t-amber">key 5 goes to index 0</text>
<text x="4" y="132" font-size="12" class="t-mute">after pass 3: a[0..3] sorted (3 shifts, 3 comparisons)</text>
<rect x="60" y="142" width="56" height="34" rx="5" class="s-green f-green" stroke-width="2"/><text x="88.0" y="164" text-anchor="middle" font-size="14" class="t-green">5</text>
<rect x="124" y="142" width="56" height="34" rx="5" class="s-green f-green" stroke-width="2"/><text x="152.0" y="164" text-anchor="middle" font-size="14" class="t-green">12</text>
<rect x="188" y="142" width="56" height="34" rx="5" class="s-green f-green" stroke-width="2"/><text x="216.0" y="164" text-anchor="middle" font-size="14" class="t-green">35</text>
<rect x="252" y="142" width="56" height="34" rx="5" class="s-green f-green" stroke-width="2"/><text x="280.0" y="164" text-anchor="middle" font-size="14" class="t-green">47</text>
<rect x="316" y="142" width="56" height="34" rx="5" class="s-gray f-gray" stroke-width="2"/><text x="344.0" y="164" text-anchor="middle" font-size="14" class="t-gray">28</text>
<rect x="380" y="142" width="56" height="34" rx="5" class="s-gray f-gray" stroke-width="2"/><text x="408.0" y="164" text-anchor="middle" font-size="14" class="t-gray">19</text>
<text x="4" y="200" font-size="11" class="t-mute">blue = sorted part, amber = key, red = shifts, green = sorted part after the pass, grey = not yet seen</text>
</svg>
<div class="box formula"><p class="t">Key idea: insertion sort analysis</p>
<ul>
<li><b>Best case</b> (already sorted): each key is compared once with its left neighbour and not moved: $n - 1$ comparisons, 0 shifts, $\Theta(n)$.</li>
<li><b>Worst case</b> (reverse sorted): key $i$ is compared with all $i$ elements before it: $1 + 2 + \dots + (n-1) = \frac{n(n-1)}{2}$ comparisons and as many shifts, $\Theta(n^2)$.</li>
<li><b>Average case</b> (random order): each key moves about halfway back: about $\frac{n^2}{4}$ comparisons, $\Theta(n^2)$.</li>
<li>Shifts = number of inversions, so time $= \Theta(n + I)$ where $I$ = inversions: fast when $I$ is small (nearly sorted data).</li>
<li>In-place ($O(1)$ extra space), <b>stable</b> (we stop at an equal key, never pass it), <b>adaptive</b>, and <b>online</b> (it can sort data as it arrives).</li>
</ul>
<p>Recursive view: sort the first $n - 1$ elements, then insert the last: $T(n) = T(n-1) + O(n)$ in the worst case, giving $\Theta(n^2)$.</p></div>

<div class="box note"><p class="t">Slide check: "twice as fast as bubble sort"</p>
<p>Your insertion-sort slide says insertion sort is "over twice as fast as the bubble sort and almost 40 per cent faster than selection sort". That is an empirical statement about constants, not about order: all three are $\Theta(n^2)$ on random data. Counting comparisons on 50 random arrays of 1000 numbers (compiled C program) gave about 250,120 for insertion sort against 499,500 for plain bubble and selection sort, so "about twice as few comparisons" is right; exact speed-ups depend on the machine.</p></div>
<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">How many comparisons does insertion sort make on (a) 10 20 30 40 50 60 and (b) 6 5 4 3 2 1?</p>
<p class="sol">Solution</p>
<ol><li>(a) Sorted: each of the 5 passes makes 1 comparison and stops: 5 comparisons, 0 shifts.</li>
<li>(b) Reversed: pass $i$ compares and shifts all $i$ elements: 1 + 2 + 3 + 4 + 5 = 15 comparisons and 15 shifts. Passes: 5 6 4 3 2 1 / 4 5 6 3 2 1 / 3 4 5 6 2 1 / 2 3 4 5 6 1 / 1 2 3 4 5 6.</li></ol>
<p class="ans">Answer: (a) $n - 1 = 5$ (best case) (b) $\frac{n(n-1)}{2} = 15$ (worst case).</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Given 25, 17, 31, 13, 2, show the array after each pass of insertion sort, and after each pass of selection sort. What does an intermediate array of each algorithm tell you?</p>
<p class="sol">Solution</p>
<ol><li>Insertion: pass 1: 17 25 31 13 2; pass 2: 17 25 31 13 2; pass 3: 13 17 25 31 2; pass 4: 2 13 17 25 31.</li>
<li>Selection: pass 1: 2 17 31 13 25 (2 swapped with 25); pass 2: 2 13 31 17 25; pass 3: 2 13 17 31 25; pass 4: 2 13 17 25 31.</li>
<li>After pass $k$ of insertion sort, a[0..k] is sorted <i>among itself</i>; after pass $k$ of selection sort, a[0..k-1] holds the $k$ smallest elements in their <i>final</i> places.</li></ol>
<p class="ans">Answer: as above. This difference is how exam questions ask you to identify which algorithm produced a given intermediate array.</p></div>

<div class="wex"><p class="lab">Worked example 3b: step through a longer run</p>
<p class="q">Insertion sort 39, 9, 45, 63, 18, 81, 108, 54, 72, 36. Click through the passes.</p>
<div class="steps">
<div class="st">Pass 1: key 9 &lt; 39, shift 39: <b>9 39</b> 45 63 18 81 108 54 72 36 (1 shift)</div>
<div class="st">Passes 2 and 3: keys 45 and 63 are already larger than their left neighbour: 1 comparison each, no shift. <b>9 39 45 63</b> 18 81 108 54 72 36</div>
<div class="st">Pass 4: key 18 shifts 63, 45, 39: <b>9 18 39 45 63</b> 81 108 54 72 36 (3 shifts)</div>
<div class="st">Passes 5 and 6: 81 and 108 stay: <b>9 18 39 45 63 81 108</b> 54 72 36</div>
<div class="st">Pass 7: key 54 shifts 108, 81, 63: <b>9 18 39 45 54 63 81 108</b> 72 36 (3 shifts)</div>
<div class="st">Pass 8: key 72 shifts 108, 81: <b>9 18 39 45 54 63 72 81 108</b> 36 (2 shifts)</div>
<div class="st">Pass 9: key 36 shifts 108, 81, 72, 63, 54, 45, 39: <b>9 18 36 39 45 54 63 72 81 108</b> (7 shifts). Totals: 16 shifts (= 16 inversions) and 24 comparisons; the compiled program printed C = 24, S = 16.</div>
</div></div>
<h2>2. Counting sort</h2>
<p>All the sorts so far compare keys and can be shown to need $\Omega(n \log n)$ comparisons in the worst case (lesson m3-10). If the keys are <b>integers in a small range 0..k</b>, we can do better by using the key as an array index.</p>
<div class="box def"><p class="t">Key idea: counting sort in three steps (keys 0..k)</p>
<ol>
<li><b>Count:</b> <code>count[v]</code> = number of elements equal to $v$, for $v = 0..k$.</li>
<li><b>Prefix sums:</b> <code>count[v] += count[v-1]</code> for $v = 1..k$. Now count[v] = number of elements $\le v$ = the (1-based) last position where a $v$ belongs.</li>
<li><b>Place, scanning the input from right to left:</b> <code>out[count[a[i]] - 1] = a[i]; count[a[i]]--;</code> then copy out back to a.</li>
</ol>
<p>Time $\Theta(n + k)$, extra space $\Theta(n + k)$. Stable (because step 3 scans right to left). Not in-place. No key comparisons at all.</p></div>
<pre><code>void counting_sort(int a[], int n, int k) {        /* keys 0..k */
    int i, *count = (int *) calloc(k + 1, sizeof(int));
    int *out = (int *) malloc(n * sizeof(int));
    for (i = 0; i &lt; n; i++)          /* 1. count each key        */
        count[a[i]]++;
    for (i = 1; i &lt;= k; i++)         /* 2. prefix sums: positions */
        count[i] += count[i - 1];
    for (i = n - 1; i &gt;= 0; i--) {   /* 3. place, right to left   */
        out[count[a[i]] - 1] = a[i];
        count[a[i]]--;
    }
    for (i = 0; i &lt; n; i++)
        a[i] = out[i];
    free(count); free(out);
}</code></pre>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">Sort A = 2, 5, 3, 0, 2, 3, 0, 3 (k = 5) with counting sort. Show the count array after steps 1 and 2 and the output array as it fills.</p>
<p class="sol">Solution</p>
<div class="tw"><table><tr><th class="l">Index v</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th></tr>
<tr><td class="l">count after step 1</td><td>2</td><td>0</td><td>2</td><td>3</td><td>0</td><td>1</td></tr>
<tr><td class="l">count after step 2</td><td>2</td><td>2</td><td>4</td><td>7</td><td>7</td><td>8</td></tr></table></div>
<ol><li>i = 7, A[7] = 3: out[7 - 1] = out[6] = 3; count[3] = 6.</li>
<li>i = 6, A[6] = 0: out[1] = 0; count[0] = 1. i = 5, A[5] = 3: out[5] = 3; count[3] = 5.</li>
<li>i = 4, A[4] = 2: out[3] = 2; count[2] = 3. i = 3, A[3] = 0: out[0] = 0; count[0] = 0.</li>
<li>i = 2, A[2] = 3: out[4] = 3; count[3] = 4. i = 1, A[1] = 5: out[7] = 5; count[5] = 7.</li>
<li>i = 0, A[0] = 2: out[2] = 2; count[2] = 2.</li></ol>
<p class="ans">Answer: 0 0 2 2 3 3 3 5. The program printed count = 2 0 2 3 0 1, cumulative = 2 2 4 7 7 8 and the same sorted output.</p></div>

<div class="box tip"><p class="t">Key idea: why right to left keeps it stable</p>
<p>count[v] points to the <b>last</b> free slot for key $v$. The rightmost copy of $v$ in the input is placed first, into the last slot; the next copy to its left goes just before it; so equal keys keep their input order. Scanning left to right with the same code would reverse equal keys (unstable). Stability is what lets counting sort be used digit by digit inside <b>radix sort</b>.</p></div>

<h3>Picture it: three arrays</h3>
<svg class="fig" viewBox="0 0 680 250" role="img" aria-label="Counting sort: input A, cumulative count array C, output B; the last 3 in A goes to B[6] because C[3] = 7">
<text x="110" y="41" text-anchor="end" font-size="13" class="t-blue">A</text>
<rect x="120" y="20" width="44" height="32" rx="4" class="s-blue f-blue" stroke-width="1.6"/><text x="142" y="41" text-anchor="middle" font-size="13" class="t-blue">2</text>
<text x="142" y="15" text-anchor="middle" font-size="10" class="t-mute">0</text>
<rect x="170" y="20" width="44" height="32" rx="4" class="s-blue f-blue" stroke-width="1.6"/><text x="192" y="41" text-anchor="middle" font-size="13" class="t-blue">5</text>
<text x="192" y="15" text-anchor="middle" font-size="10" class="t-mute">1</text>
<rect x="220" y="20" width="44" height="32" rx="4" class="s-blue f-blue" stroke-width="1.6"/><text x="242" y="41" text-anchor="middle" font-size="13" class="t-blue">3</text>
<text x="242" y="15" text-anchor="middle" font-size="10" class="t-mute">2</text>
<rect x="270" y="20" width="44" height="32" rx="4" class="s-blue f-blue" stroke-width="1.6"/><text x="292" y="41" text-anchor="middle" font-size="13" class="t-blue">0</text>
<text x="292" y="15" text-anchor="middle" font-size="10" class="t-mute">3</text>
<rect x="320" y="20" width="44" height="32" rx="4" class="s-blue f-blue" stroke-width="1.6"/><text x="342" y="41" text-anchor="middle" font-size="13" class="t-blue">2</text>
<text x="342" y="15" text-anchor="middle" font-size="10" class="t-mute">4</text>
<rect x="370" y="20" width="44" height="32" rx="4" class="s-blue f-blue" stroke-width="1.6"/><text x="392" y="41" text-anchor="middle" font-size="13" class="t-blue">3</text>
<text x="392" y="15" text-anchor="middle" font-size="10" class="t-mute">5</text>
<rect x="420" y="20" width="44" height="32" rx="4" class="s-blue f-blue" stroke-width="1.6"/><text x="442" y="41" text-anchor="middle" font-size="13" class="t-blue">0</text>
<text x="442" y="15" text-anchor="middle" font-size="10" class="t-mute">6</text>
<rect x="470" y="20" width="44" height="32" rx="4" class="s-amber f-amber" stroke-width="1.6"/><text x="492" y="41" text-anchor="middle" font-size="13" class="t-amber">3</text>
<text x="492" y="15" text-anchor="middle" font-size="10" class="t-mute">7</text>
<text x="210" y="126" text-anchor="end" font-size="13" class="t-purple">C (cumulative)</text>
<rect x="220" y="105" width="44" height="32" rx="4" class="s-purple f-purple" stroke-width="1.6"/><text x="242" y="126" text-anchor="middle" font-size="13" class="t-purple">2</text>
<text x="242" y="100" text-anchor="middle" font-size="10" class="t-mute">0</text>
<rect x="270" y="105" width="44" height="32" rx="4" class="s-purple f-purple" stroke-width="1.6"/><text x="292" y="126" text-anchor="middle" font-size="13" class="t-purple">2</text>
<text x="292" y="100" text-anchor="middle" font-size="10" class="t-mute">1</text>
<rect x="320" y="105" width="44" height="32" rx="4" class="s-purple f-purple" stroke-width="1.6"/><text x="342" y="126" text-anchor="middle" font-size="13" class="t-purple">4</text>
<text x="342" y="100" text-anchor="middle" font-size="10" class="t-mute">2</text>
<rect x="370" y="105" width="44" height="32" rx="4" class="s-amber f-amber" stroke-width="1.6"/><text x="392" y="126" text-anchor="middle" font-size="13" class="t-amber">7</text>
<text x="392" y="100" text-anchor="middle" font-size="10" class="t-mute">3</text>
<rect x="420" y="105" width="44" height="32" rx="4" class="s-purple f-purple" stroke-width="1.6"/><text x="442" y="126" text-anchor="middle" font-size="13" class="t-purple">7</text>
<text x="442" y="100" text-anchor="middle" font-size="10" class="t-mute">4</text>
<rect x="470" y="105" width="44" height="32" rx="4" class="s-purple f-purple" stroke-width="1.6"/><text x="492" y="126" text-anchor="middle" font-size="13" class="t-purple">8</text>
<text x="492" y="100" text-anchor="middle" font-size="10" class="t-mute">5</text>
<text x="110" y="211" text-anchor="end" font-size="13" class="t-green">B</text>
<rect x="120" y="190" width="44" height="32" rx="4" class="s-green f-green" stroke-width="1.6"/><text x="142" y="211" text-anchor="middle" font-size="13" class="t-green">0</text>
<text x="142" y="185" text-anchor="middle" font-size="10" class="t-mute">0</text>
<rect x="170" y="190" width="44" height="32" rx="4" class="s-green f-green" stroke-width="1.6"/><text x="192" y="211" text-anchor="middle" font-size="13" class="t-green">0</text>
<text x="192" y="185" text-anchor="middle" font-size="10" class="t-mute">1</text>
<rect x="220" y="190" width="44" height="32" rx="4" class="s-green f-green" stroke-width="1.6"/><text x="242" y="211" text-anchor="middle" font-size="13" class="t-green">2</text>
<text x="242" y="185" text-anchor="middle" font-size="10" class="t-mute">2</text>
<rect x="270" y="190" width="44" height="32" rx="4" class="s-green f-green" stroke-width="1.6"/><text x="292" y="211" text-anchor="middle" font-size="13" class="t-green">2</text>
<text x="292" y="185" text-anchor="middle" font-size="10" class="t-mute">3</text>
<rect x="320" y="190" width="44" height="32" rx="4" class="s-green f-green" stroke-width="1.6"/><text x="342" y="211" text-anchor="middle" font-size="13" class="t-green">3</text>
<text x="342" y="185" text-anchor="middle" font-size="10" class="t-mute">4</text>
<rect x="370" y="190" width="44" height="32" rx="4" class="s-green f-green" stroke-width="1.6"/><text x="392" y="211" text-anchor="middle" font-size="13" class="t-green">3</text>
<text x="392" y="185" text-anchor="middle" font-size="10" class="t-mute">5</text>
<rect x="420" y="190" width="44" height="32" rx="4" class="s-amber f-amber" stroke-width="1.6"/><text x="442" y="211" text-anchor="middle" font-size="13" class="t-amber">3</text>
<text x="442" y="185" text-anchor="middle" font-size="10" class="t-mute">6</text>
<rect x="470" y="190" width="44" height="32" rx="4" class="s-green f-green" stroke-width="1.6"/><text x="492" y="211" text-anchor="middle" font-size="13" class="t-green">5</text>
<text x="492" y="185" text-anchor="middle" font-size="10" class="t-mute">7</text>
<path d="M492,54 Q470,80 412,100" fill="none" class="s-amber" stroke-width="2"/><polygon points="410,101 418,93 421,102" class="d-amber"/>
<text x="500" y="82" font-size="11" class="t-amber">A[7] = 3: look up C[3]</text>
<path d="M392,139 Q396,160 428,176" fill="none" class="s-amber" stroke-width="2"/><polygon points="430,178 419,177 425,169" class="d-amber"/>
<text x="440" y="160" font-size="11" class="t-amber">C[3] = 7: write to B[6], then C[3] = 6</text>
</svg>
<div class="wex"><p class="lab">Worked example 5</p>
<p class="q">Counting sort the records (3, a), (1, b), (3, c), (1, d), (2, e) by their numeric key and show that equal keys keep their order.</p>
<p class="sol">Solution</p>
<ol><li>count (keys 0..3) = 0, 2, 1, 2; cumulative = 0, 2, 3, 5.</li>
<li>Right to left: (2, e): C[2] = 3, out[2], C[2] = 2. (1, d): out[1], C[1] = 1. (3, c): out[4], C[3] = 4. (1, b): out[0]. (3, a): out[3].</li>
<li>Output: (1, b), (1, d), (2, e), (3, a), (3, c).</li></ol>
<p class="ans">Answer: b stays before d and a before c, exactly as in the input: stable. Scanning left to right with the same decrements would give (1, d), (1, b), ..., (3, c), (3, a): reversed.</p></div>

<div class="wex"><p class="lab">Worked example 6</p>
<p class="q">How many comparisons and shifts does insertion sort make on the nearly sorted array 1 2 4 3 5 6 8 7?</p>
<p class="sol">Solution</p>
<ol><li>Inversions: (4, 3) and (8, 7): $I = 2$, so 2 shifts.</li>
<li>Every one of the 7 passes ends with one comparison that fails (no key reaches index 0), plus one comparison per shift: $7 + 2 = 9$.</li></ol>
<p class="ans">Answer: 9 comparisons, 2 shifts (program output C = 9, S = 2). Time $\Theta(n + I)$: almost linear, which is why insertion sort is used to finish off nearly sorted data.</p></div>

<div class="reveal"><button type="button" class="btn">Try it first: which algorithm produced this?</button><div hidden>
<p>Start 35 12 47 5 28 19. After two passes an algorithm shows <b>12 35 47 5 28 19</b>. The first three elements are sorted among themselves but 5 (smaller than all of them) is not at the front, so it cannot be selection sort (which would show 5 12 ...). Bubble sort would already have 47 at the right end. It is <b>insertion sort</b>.</p></div></div>

<div class="tw"><table>
<tr><th class="l">Property</th><th>Insertion sort</th><th>Counting sort</th></tr>
<tr><td class="l">Comparisons</td><td class="y">$n-1$ to $\frac{n(n-1)}{2}$</td><td class="g">none</td></tr>
<tr><td class="l">Time</td><td class="y">$\Theta(n + I)$, worst $\Theta(n^2)$</td><td class="g">$\Theta(n + k)$</td></tr>
<tr><td class="l">Extra space</td><td class="g">$O(1)$</td><td class="r">$O(n + k)$</td></tr>
<tr><td class="l">Stable</td><td class="g">yes</td><td class="g">yes (right-to-left)</td></tr>
<tr><td class="l">Keys</td><td class="g">anything comparable</td><td class="r">small integers only</td></tr>
</table></div>
<h3>When to use counting sort</h3>
<ul>
<li>Good: many keys from a small range, e.g. marks out of 100 for 60,000 students ($k = 100 \ll n$), ages, grades, digits.</li>
<li>Bad: large range, e.g. 10 phone numbers ($k \approx 10^{10}$): the count array alone is huge. When $k = O(n)$, time is $\Theta(n)$; when $k \gg n$ it is worse than $n \log n$ sorts.</li>
<li>Negative keys: shift by the minimum: use <code>count[a[i] - min]</code> with $k = \max - \min + 1$ slots. Compiled and run on 3, -2, 0, 3, -1, 1, -2 it printed <code>-2 -2 -1 0 1 3 3</code>.</li>
</ul>

<div class="tool"><p class="tt">Sorting step-through tracer <span>type up to 12 integers, choose an algorithm, then press Next step; bold = in its final place, shaded = cells moved or worked on in that step</span></p>
<div class="row"><label>Array <input data-x="arr" value="35 12 47 5 28 19" style="width:230px"></label> <label>Algorithm <select data-x="alg"><option value="bubble">Bubble sort</option><option value="selection">Selection sort</option><option value="insertion">Insertion sort</option><option value="counting">Counting sort</option><option value="quick">Quick sort (first-element pivot)</option><option value="merge">Merge sort</option></select></label> <button class="btn" data-x="go">Load</button></div>
<div class="row"><button class="btn" data-x="nx">Next step</button><button class="btn" data-x="all">Show all steps</button><button class="btn" data-x="rnd">Random array</button> <span data-x="cnt"></span></div>
<div class="out" data-x="log"></div>
<div class="out" data-x="sum"></div>
</div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Writing <code>while (a[j] &gt; key &amp;&amp; j &gt;= 0)</code>: it reads a[-1] before checking j. Test <code>j &gt;= 0</code> first (short-circuit &amp;&amp;).</li>
<li>Using <code>&gt;=</code> in the shift condition: it still sorts but moves equal keys past each other, losing stability.</li>
<li>Saying insertion sort's best case is $O(n^2)$. With sorted input the inner loop stops at once: $\Theta(n)$.</li>
<li>In counting sort forgetting the prefix-sum step, or placing elements left to right (unstable), or using <code>out[count[a[i]]]</code> without the <code>- 1</code> (off by one).</li>
<li>Calling counting sort $O(n)$ unconditionally. It is $O(n + k)$; the range $k$ matters.</li>
</ul></div>
<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">After pass k of insertion sort</div><div class="bk">a[0..k] is sorted among itself (not necessarily final)</div></div>
<div class="flip"><div class="fr">Insertion sort best / worst comparisons</div><div class="bk">$n - 1$ (sorted) / $\frac{n(n-1)}{2}$ (reverse)</div></div>
<div class="flip"><div class="fr">Insertion sort shifts</div><div class="bk">= number of inversions $I$; time $\Theta(n + I)$</div></div>
<div class="flip"><div class="fr">"Online" sort</div><div class="bk">Insertion sort: it can insert each new element as it arrives</div></div>
<div class="flip"><div class="fr">Counting sort time and space</div><div class="bk">$\Theta(n + k)$ time, $O(n + k)$ extra space</div></div>
<div class="flip"><div class="fr">Cumulative count C[v] means</div><div class="bk">number of keys $\le v$ = one past the last slot for $v$</div></div>
<div class="flip"><div class="fr">Why place right to left in counting sort?</div><div class="bk">Keeps equal keys in input order (stable), needed by radix sort</div></div>
<div class="flip"><div class="fr">Counting sort with negative keys</div><div class="bk">index count[a[i] - min], range $\max - \min + 1$</div></div>
</div>`,
  quiz: [
    {q: "Insertion sort makes how many comparisons on an already sorted array of n elements?", o: ["n - 1", "0", "n(n - 1)/2", "n log n"], a: 0, w: "Each new key is compared once with its left neighbour and stays put: the best case."},
    {q: "Which statement about insertion sort is false?", o: ["It is stable", "It is in-place", "Its worst case is Theta(n log n)", "It is adaptive"], a: 2, w: "The worst case (reversed input) needs n(n - 1)/2 comparisons: Theta(n^2)."},
    {q: "After pass 3 of insertion sort on 35 12 47 5 28 19 the array is:", o: ["5 12 28 35 47 19", "5 12 35 47 28 19", "12 35 47 5 28 19", "5 12 19 47 28 35"], a: 1, w: "Pass 3 inserts key 5 into 12 35 47, shifting all three right."},
    {q: "The time complexity of counting sort for n keys in the range 0..k is:", o: ["$O(n + k)$", String.raw`$O(n \log n)$`, "$O(nk)$", String.raw`$O(k \log n)$`], a: 0, w: "One pass to count (n), one over the count array (k), one to place (n)."},
    {q: "In counting sort, why is the input scanned from right to left when placing elements?", o: ["It is faster", "To keep the sort stable", "To save memory", "To handle negative numbers"], a: 1, w: "count[v] gives the last slot for v; filling it with the rightmost copy first keeps equal keys in input order."},
    {q: "For A = 2 5 3 0 2 3 0 3, the cumulative count array (indices 0..5) is:", o: ["2 0 2 3 0 1", "2 2 4 7 7 8", "0 2 2 4 7 7", "2 2 4 6 7 8"], a: 1, w: "Counts 2 0 2 3 0 1, then running totals 2, 2, 4, 7, 7, 8."},
    {q: "Counting sort is a poor choice when:", o: ["keys are exam marks 0..100 for 10,000 students", "stability is required", "keys are digits 0..9", "keys are 10 numbers in the range 0..10^9"], a: 3, w: "k is huge compared with n, so the count array dominates time and memory."},
    {q: "The number of shifts insertion sort makes equals:", o: ["n - 1", "the number of inversions", "the number of passes", "n log n"], a: 1, w: "Each shift moves a key past one larger key on its left, removing exactly one inversion."},
    {q: "Insertion sort of 39 9 45 63 18 81 108 54 72 36: how many shifts in total?", o: ["16", "24", "45", "9"], a: 0, w: "Shifts per pass: 1, 0, 0, 3, 0, 0, 3, 2, 7 = 16 = the number of inversions. 24 is the number of comparisons; 45 = n(n-1)/2 is the worst case; 9 is the number of passes."},
    {q: "Insertion sort on 1 2 4 3 5 6 8 7 makes how many comparisons?", o: ["9", "7", "28", "2"], a: 0, w: "7 passes each end with one failing comparison, plus 2 comparisons that cause the 2 shifts: 9. 7 forgets the shifting comparisons; 2 is only the shifts; 28 is the worst case."},
    {q: "Counting sort of 2 5 3 0 2 3 0 3 (cumulative C = 2 2 4 7 7 8). Scanning right to left, the first element placed is A[7] = 3. It goes to:", o: ["B[6]", "B[7]", "B[3]", "B[4]"], a: 0, w: "C[3] = 7 keys are ≤ 3, so the last 3 goes to index 7 - 1 = 6 and C[3] becomes 6. B[7] is the off-by-one error; B[4] is where the third-from-right 3 ends up."},
    {q: "Which algorithm produced 12 35 47 5 28 19 from 35 12 47 5 28 19 after two passes?", o: ["Insertion sort", "Selection sort", "Bubble sort", "Counting sort"], a: 0, w: "Only the first three are sorted among themselves and the minimum 5 is not yet at the front: insertion sort. Selection would give 5 12 ...; bubble would put 47 at the end in pass 1."},
    {q: "Counting sort is a comparison sort.", o: ["False: it never compares two keys", "True: it compares with the count array", "True: it has an Ω(n log n) lower bound", "False: it uses hashing"], a: 0, w: "It indexes an array by the key value; no key is compared with another, which is how it beats the n log n lower bound that holds only for comparison sorts. It is not hashing."},
    {q: "For counting sort on keys between -5 and 4 the count array needs how many cells?", o: ["10", "5", "4", "9"], a: 0, w: "Range = max - min + 1 = 4 - (-5) + 1 = 10; index with a[i] - min = a[i] + 5. 9 forgets the +1."},
    {q: "Your slides say insertion sort is \"almost 40 per cent faster than selection sort\". On random data its order is:", o: ["Θ(n^2), the same as selection sort; only the constant is smaller", "Θ(n log n)", "Θ(n)", "Θ(n^2) for selection but Θ(n) for insertion"], a: 0, w: "On random data insertion sort makes about n^2/4 comparisons (about 250,000 for n = 1000) against n^2/2 for selection sort: same order, half the constant. Θ(n) is only its best case."},
    {q: "In C, the inner loop while (j &gt;= 0 &amp;&amp; a[j] &gt; key) must test j &gt;= 0 first because:", o: ["short-circuit &amp;&amp; then never reads a[-1]", "it is faster", "it makes the sort stable", "C evaluates right to left"], a: 0, w: "When j becomes -1, a[j] would read outside the array; with j &gt;= 0 first, &amp;&amp; stops before evaluating a[j]. C evaluates &amp;&amp; left to right; stability depends on &gt; versus &gt;=."}
  ],
  exam: [
    {q: "Write a C function for insertion sort. Trace it on 40, 20, 60, 10, 50, 30 showing the array after every pass. Derive its best-case and worst-case number of comparisons. (10 marks)", m: 10, ans: String.raw`<pre><code>void insertion_sort(int a[], int n) {
    int i, j, key;
    for (i = 1; i &lt; n; i++) {
        key = a[i];
        j = i - 1;
        while (j &gt;= 0 &amp;&amp; a[j] &gt; key) {
            a[j + 1] = a[j];
            j--;
        }
        a[j + 1] = key;
    }
}</code></pre>
<div class="tw"><table><tr><th class="l">Pass</th><th>key</th><th class="l">Array after the pass</th></tr>
<tr><td class="l">start</td><td></td><td class="l">40 20 60 10 50 30</td></tr>
<tr><td class="l">1</td><td>20</td><td class="l"><b>20 40</b> 60 10 50 30</td></tr>
<tr><td class="l">2</td><td>60</td><td class="l"><b>20 40 60</b> 10 50 30</td></tr>
<tr><td class="l">3</td><td>10</td><td class="l"><b>10 20 40 60</b> 50 30</td></tr>
<tr><td class="l">4</td><td>50</td><td class="l"><b>10 20 40 50 60</b> 30</td></tr>
<tr><td class="l">5</td><td>30</td><td class="l"><b>10 20 30 40 50 60</b></td></tr></table></div>
<p>(Checked with the tracer; shifts 1 + 0 + 3 + 1 + 3 = 8 = inversions.)</p>
<p><b>Best case:</b> sorted input. In pass $i$ the test a[i-1] &gt; key fails at once: 1 comparison per pass, $n - 1$ in total: $\Theta(n)$.</p>
<p><b>Worst case:</b> reverse-sorted input. In pass $i$ key is smaller than all $i$ elements before it: $i$ comparisons and $i$ shifts. Total $\sum_{i=1}^{n-1} i = \frac{n(n-1)}{2}$: $\Theta(n^2)$. Average about $n^2/4$, also $\Theta(n^2)$. Space $O(1)$; stable.</p>`},
    {q: "Explain counting sort with an algorithm. Sort 1, 4, 1, 2, 7, 5, 2 showing the count array, the cumulative count array and each placement. State its time and space complexity and its limitations. (10 marks)", m: 10, ans: String.raw`<p><b>Algorithm</b> (keys 0..k): (1) for each i, count[a[i]]++; (2) for v = 1..k, count[v] += count[v-1]; (3) for i = n-1 down to 0: out[count[a[i]] - 1] = a[i], count[a[i]]--; (4) copy out to a.</p>
<p>Here $n = 7$, $k = 7$.</p>
<div class="tw"><table><tr><th class="l">v</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th></tr>
<tr><td class="l">count</td><td>0</td><td>2</td><td>2</td><td>0</td><td>1</td><td>1</td><td>0</td><td>1</td></tr>
<tr><td class="l">cumulative</td><td>0</td><td>2</td><td>4</td><td>4</td><td>5</td><td>6</td><td>6</td><td>7</td></tr></table></div>
<div class="tw"><table><tr><th>i</th><th>a[i]</th><th class="l">placement</th><th class="l">out[0..6]</th></tr>
<tr><td>6</td><td>2</td><td class="l">out[3], count[2] = 3</td><td class="l">- - - 2 - - -</td></tr>
<tr><td>5</td><td>5</td><td class="l">out[5], count[5] = 5</td><td class="l">- - - 2 - 5 -</td></tr>
<tr><td>4</td><td>7</td><td class="l">out[6], count[7] = 6</td><td class="l">- - - 2 - 5 7</td></tr>
<tr><td>3</td><td>2</td><td class="l">out[2], count[2] = 2</td><td class="l">- - 2 2 - 5 7</td></tr>
<tr><td>2</td><td>1</td><td class="l">out[1], count[1] = 1</td><td class="l">- 1 2 2 - 5 7</td></tr>
<tr><td>1</td><td>4</td><td class="l">out[4], count[4] = 4</td><td class="l">- 1 2 2 4 5 7</td></tr>
<tr><td>0</td><td>1</td><td class="l">out[0], count[1] = 0</td><td class="l">1 1 2 2 4 5 7</td></tr></table></div>
<p>Sorted: 1 1 2 2 4 5 7 (same as the compiled range version's output).</p>
<p><b>Complexity:</b> $\Theta(n + k)$ time, $\Theta(n + k)$ extra space; stable; not in-place; no comparisons.</p>
<p><b>Limitations:</b> only for integer keys (or keys mapped to small integers); impractical when the range $k$ is much larger than $n$; needs extra memory; negative keys need an offset (index a[i] - min).</p>`},
    {q: "Define stability of a sorting algorithm. Show with an example that insertion sort is stable. Why is a stable sort required inside radix sort? (5 marks)", m: 5, ans: String.raw`<p>A sort is <b>stable</b> if records with equal keys appear in the output in the same relative order as in the input.</p>
<p>Insertion sort shifts an element only while <code>a[j] &gt; key</code>; it stops at an equal key, so a later equal key is placed after an earlier one. Example by marks: (Asha,72), (Ravi,65), (Neha,72), (Kiran,65) $\rightarrow$ (Ravi,65), (Kiran,65), (Asha,72), (Neha,72): Ravi still precedes Kiran and Asha still precedes Neha (actual program output).</p>
<p>Radix sort sorts by the least significant digit first, then the next digit, and so on. When sorting by a higher digit, numbers with the same digit must keep the order produced by the lower digits; only a stable sort (such as counting sort scanned right to left) guarantees that, so the final result is correctly ordered.</p>`},
    {q: "Sort 39, 9, 45, 63, 18, 81, 108, 54, 72, 36 using insertion sort, showing the array after every pass and the number of shifts in each. Hence give the total comparisons and relate the shifts to inversions. (10 marks)", m: 10, ans: "<div class=\"tw\"><table><tr><th>Pass</th><th>key</th><th class=\"l\">Array after the pass</th><th>Shifts</th></tr>\n<tr><td>1</td><td>9</td><td class=\"l\">9 39 45 63 18 81 108 54 72 36</td><td>1</td></tr>\n<tr><td>2</td><td>45</td><td class=\"l\">9 39 45 63 18 81 108 54 72 36</td><td>0</td></tr>\n<tr><td>3</td><td>63</td><td class=\"l\">9 39 45 63 18 81 108 54 72 36</td><td>0</td></tr>\n<tr><td>4</td><td>18</td><td class=\"l\">9 18 39 45 63 81 108 54 72 36</td><td>3</td></tr>\n<tr><td>5</td><td>81</td><td class=\"l\">unchanged</td><td>0</td></tr>\n<tr><td>6</td><td>108</td><td class=\"l\">unchanged</td><td>0</td></tr>\n<tr><td>7</td><td>54</td><td class=\"l\">9 18 39 45 54 63 81 108 72 36</td><td>3</td></tr>\n<tr><td>8</td><td>72</td><td class=\"l\">9 18 39 45 54 63 72 81 108 36</td><td>2</td></tr>\n<tr><td>9</td><td>36</td><td class=\"l\">9 18 36 39 45 54 63 72 81 108</td><td>7</td></tr></table></div>\n<p><b>Passes (6 marks).</b> <b>Counts (2 marks):</b> shifts 16; comparisons = shifts + one failing comparison per pass except pass 1, where 9 reaches index 0: $16 + 8 = 24$. <b>Inversions (2 marks):</b> each shift moves the key past exactly one larger element that was before it, i.e. removes one inversion; the array has 16 inversions, so 16 shifts.</p>"},
    {q: "Explain how counting sort keeps equal keys in order. Sort the records (3,a), (1,b), (3,c), (1,d), (2,e) by key, showing the count and cumulative arrays and each placement. What goes wrong if the input is scanned left to right? (8 marks)", m: 8, ans: "<p><b>Arrays (2 marks).</b> Keys 0..3: count = 0, 2, 1, 2; cumulative C = 0, 2, 3, 5.</p>\n<p><b>Placements, right to left (3 marks).</b> (2,e): C[2] = 3 → out[2], C[2] = 2. (1,d): C[1] = 2 → out[1], C[1] = 1. (3,c): C[3] = 5 → out[4], C[3] = 4. (1,b): out[0], C[1] = 0. (3,a): out[3], C[3] = 3. Output (1,b), (1,d), (2,e), (3,a), (3,c).</p>\n<p><b>Explanation (2 marks).</b> C[v] points one past the last slot for key v; the rightmost copy of v is placed first into the last slot and earlier copies fill slots to its left, so the input order of equal keys is kept.</p>\n<p><b>Left to right (1 mark).</b> (3,a) would take the last 3-slot and (3,c) the one before: (3,c), (3,a): reversed, not stable. (It is still sorted by key.)</p>"},
    {q: "Compare insertion sort and counting sort on: time (best, worst), extra space, stability, kind of keys, and give one situation in which each is the best choice. (6 marks)", m: 6, ans: String.raw`<div class="tw"><table>
<tr><th class="l">Point</th><th class="l">Insertion sort</th><th class="l">Counting sort</th></tr>
<tr><td class="l">Time</td><td class="l">best $\Theta(n)$, worst $\Theta(n^2)$; $\Theta(n + I)$</td><td class="l">$\Theta(n + k)$ always</td></tr>
<tr><td class="l">Space</td><td class="l">$O(1)$ in-place</td><td class="l">$O(n + k)$</td></tr>
<tr><td class="l">Stable</td><td class="l">yes</td><td class="l">yes (right-to-left placement)</td></tr>
<tr><td class="l">Keys</td><td class="l">any comparable keys</td><td class="l">integers in a small range 0..k</td></tr>
<tr><td class="l">Best use</td><td class="l">small or nearly sorted arrays, data arriving online</td><td class="l">many keys from a small range, e.g. marks 0..100 of 60,000 students</td></tr>
</table></div><p><i>1 mark per row, 1 for the situations.</i></p>`},
    {q: "Write a C function for counting sort that works for negative integers by shifting with the minimum. Trace the count array for 3, -2, 0, 3, -1, 1, -2. (6 marks)", m: 6, ans: "<pre><code>void counting_sort_neg(int a[], int n) {\n    int i, mn = a[0], mx = a[0], k, *cnt, *out;\n    for (i = 1; i &lt; n; i++) { if (a[i] &lt; mn) mn = a[i]; if (a[i] &gt; mx) mx = a[i]; }\n    k = mx - mn + 1;\n    cnt = calloc(k, sizeof(int)); out = malloc(n * sizeof(int));\n    for (i = 0; i &lt; n; i++) cnt[a[i] - mn]++;\n    for (i = 1; i &lt; k; i++) cnt[i] += cnt[i - 1];\n    for (i = n - 1; i &gt;= 0; i--) out[--cnt[a[i] - mn]] = a[i];\n    for (i = 0; i &lt; n; i++) a[i] = out[i];\n    free(cnt); free(out);\n}</code></pre>\n<p><b>Code (3 marks)</b> (needs &lt;stdlib.h&gt;). <b>Trace (3 marks):</b> min = -2, max = 3, k = 6 cells for values -2..3. count = 2, 1, 1, 1, 0, 2; cumulative = 2, 3, 4, 5, 5, 7. Output: -2 -2 -1 0 1 3 3 (compiled and run).</p>"}
  ],
  init: function (root) { (function (root, defAlg) {
  var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
  var frames = [], fi = 0, res = null, alg = defAlg;
  function trace(alg, src) {
    var a = src.slice(), n = a.length, fr = [], st = {c: 0, s: 0, m: 0}, fixed = [], i, j, t;
    for (i = 0; i < n; i++) fixed.push(false);
    function snap(lab, mark, note, arr, fx) {
      fr.push({lab: lab, cells: (arr || a).slice(), fixed: (fx || fixed).slice(), mark: mark || [], note: note});
    }
    function allFixed() { for (var k = 0; k < n; k++) fixed[k] = true; }
    snap('Start', [], 'Input array, n = ' + n + '.');
    if (alg === 'bubble') {
      for (i = 0; i < n - 1; i++) {
        var sw = [], cc = 0, mk = [];
        for (j = 0; j < n - 1 - i; j++) {
          st.c++; cc++;
          if (a[j] > a[j + 1]) { sw.push('(' + a[j] + ',' + a[j + 1] + ')'); t = a[j]; a[j] = a[j + 1]; a[j + 1] = t; st.s++; mk.push(j, j + 1); }
        }
        fixed[n - 1 - i] = true;
        if (!sw.length) { allFixed(); snap('Pass ' + (i + 1), [], cc + ' comparisons, no swap: the array is sorted, stop early.'); break; }
        if (i === n - 2) allFixed();
        snap('Pass ' + (i + 1), mk, cc + ' comparisons; swapped ' + sw.join(' ') + '. Largest remaining value ' + a[n - 1 - i] + ' has bubbled to index ' + (n - 1 - i) + '.');
      }
    } else if (alg === 'selection') {
      for (i = 0; i < n - 1; i++) {
        var mn = i;
        for (j = i + 1; j < n; j++) { st.c++; if (a[j] < a[mn]) mn = j; }
        var note = 'Smallest of a[' + i + '..' + (n - 1) + '] is ' + a[mn] + ' at index ' + mn;
        if (mn !== i) { t = a[i]; a[i] = a[mn]; a[mn] = t; st.s++; note += '; swap a[' + i + '] and a[' + mn + '].'; }
        else note += '; already in place, no swap.';
        fixed[i] = true; if (i === n - 2) fixed[n - 1] = true;
        snap('Pass ' + (i + 1), mn !== i ? [i, mn] : [i], (n - 1 - i) + ' comparisons. ' + note);
      }
    } else if (alg === 'insertion') {
      for (i = 1; i < n; i++) {
        var key = a[i], sh = [];
        j = i - 1;
        while (j >= 0) { st.c++; if (a[j] > key) { sh.push(a[j]); a[j + 1] = a[j]; st.m++; j--; } else break; }
        a[j + 1] = key;
        var mk2 = []; for (var q = j + 1; q <= i; q++) mk2.push(q);
        var fx = []; for (var r = 0; r < n; r++) fx.push(r <= i);
        snap('Pass ' + i, mk2, 'key = ' + key + (sh.length ? '; shift ' + sh.join(', ') + ' one place right' : '; no shift (already larger than its left neighbour)') + '; insert at index ' + (j + 1) + '. a[0..' + i + '] is now sorted.', a, fx);
      }
      allFixed();
    } else if (alg === 'quick') {
      var part = function (lo, hi) {
        var p = a[lo], ii = lo + 1, jj = hi, sws = [];
        while (ii <= jj) {
          while (ii <= hi && (st.c++, a[ii] <= p)) ii++;
          while ((st.c++, a[jj] > p)) jj--;
          if (ii < jj) { sws.push('(' + a[ii] + ',' + a[jj] + ')'); t = a[ii]; a[ii] = a[jj]; a[jj] = t; st.s++; }
        }
        t = a[lo]; a[lo] = a[jj]; a[jj] = t; if (lo !== jj) st.s++;
        fixed[jj] = true;
        var mk3 = []; for (var z = lo; z <= hi; z++) mk3.push(z);
        snap('partition(' + lo + '..' + hi + ')', mk3, 'pivot = ' + p + (sws.length ? '; i/j swaps ' + sws.join(' ') : '; no i/j swap') + '; pivot ' + p + ' goes to index ' + jj + ' (left part <= ' + p + ', right part > ' + p + ').');
        return jj;
      };
      var qs = function (lo, hi) {
        if (lo < hi) { var pp = part(lo, hi); qs(lo, pp - 1); qs(pp + 1, hi); }
        else if (lo === hi) fixed[lo] = true;
      };
      qs(0, n - 1); allFixed();
    } else if (alg === 'merge') {
      var ms = function (lo, hi) {
        if (lo < hi) {
          var mid = Math.floor((lo + hi) / 2), L, R, b = [], x, y;
          ms(lo, mid); ms(mid + 1, hi);
          L = a.slice(lo, mid + 1); R = a.slice(mid + 1, hi + 1); x = 0; y = 0;
          while (x < L.length && y < R.length) { st.c++; if (L[x] <= R[y]) b.push(L[x++]); else b.push(R[y++]); }
          while (x < L.length) b.push(L[x++]);
          while (y < R.length) b.push(R[y++]);
          for (var z = 0; z < b.length; z++) { a[lo + z] = b[z]; st.m++; }
          var mk4 = []; for (z = lo; z <= hi; z++) mk4.push(z);
          snap('merge(' + lo + '..' + mid + ', ' + (mid + 1) + '..' + hi + ')', mk4, '[' + L.join(' ') + '] + [' + R.join(' ') + '] -> [' + b.join(' ') + ']');
        }
      };
      ms(0, n - 1);
    } else if (alg === 'counting') {
      var k = 0, cnt = [], out = [], nf = [];
      for (i = 0; i < n; i++) if (a[i] > k) k = a[i];
      for (i = 0; i <= k; i++) cnt.push(0);
      for (i = 0; i < n; i++) cnt[a[i]]++;
      for (i = 0; i <= k; i++) nf.push(false);
      snap('count[0..' + k + ']', [], 'Step 1: count[v] = how many times v occurs (k = ' + k + ').', cnt, nf);
      for (i = 1; i <= k; i++) cnt[i] += cnt[i - 1];
      snap('cumulative', [], 'Step 2: count[v] += count[v-1]; now count[v] = number of keys <= v = last position (1-based) for v.', cnt, nf);
      for (i = 0; i < n; i++) out.push('-');
      var of = []; for (i = 0; i < n; i++) of.push(false);
      for (i = n - 1; i >= 0; i--) {
        var pos = cnt[a[i]] - 1;
        out[pos] = a[i]; cnt[a[i]]--; st.m++; of[pos] = true;
        snap('a[' + i + '] = ' + a[i], [pos], 'Step 3 (right to left): out[count[' + a[i] + '] - 1] = out[' + pos + '] = ' + a[i] + '; count[' + a[i] + '] becomes ' + cnt[a[i]] + '.', out, of);
      }
      a = out.slice();
    }
    if (alg !== 'counting') { for (i = 0; i < n; i++) fr[fr.length - 1].fixed[i] = true; }
    return {frames: fr, stats: st, result: a};
  }

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function show() {
    var w = 0, i, j, f, h = [];
    for (i = 0; i < frames.length; i++) if (frames[i].cells.length > w) w = frames[i].cells.length;
    h.push('<div class="tw"><table><tr><th class="l">Step</th>');
    for (j = 0; j < w; j++) h.push('<th>' + j + '</th>');
    h.push('<th class="l">What happened</th></tr>');
    for (i = 0; i <= fi; i++) {
      f = frames[i];
      h.push('<tr><td class="l">' + esc(f.lab) + '</td>');
      for (j = 0; j < w; j++) {
        if (j >= f.cells.length) { h.push('<td></td>'); continue; }
        var v = esc(f.cells[j]), m = f.mark.indexOf(j) >= 0 && i > 0;
        if (f.fixed[j]) v = '<b>' + v + '</b>';
        h.push('<td' + (m ? ' class="hl"' : '') + '>' + v + '</td>');
      }
      h.push('<td class="l">' + esc(f.note) + '</td></tr>');
    }
    h.push('</table></div>');
    q('log').innerHTML = h.join('');
    q('cnt').textContent = 'Step ' + (fi + 1) + ' of ' + frames.length;
    if (fi === frames.length - 1) {
      var s = res.stats, t = 'Sorted: ' + res.result.join(' ') + '. ';
      if (alg === 'counting') t += 'No key comparisons; ' + s.m + ' writes into the output array.';
      else t += s.c + ' key comparisons' + (alg === 'insertion' ? ', ' + s.m + ' shifts.' : alg === 'merge' ? ', ' + s.m + ' copies back from the temporary array.' : ', ' + s.s + ' swaps.');
      q('sum').textContent = t;
    } else q('sum').textContent = '';
  }
  function load() {
    var raw = q('arr').value.split(/[\s,;]+/).filter(function (x) { return x !== ''; }), a = [], i, v;
    alg = q('alg').value;
    for (i = 0; i < raw.length; i++) {
      if (!/^-?\d+$/.test(raw[i])) { a = null; break; }
      v = parseInt(raw[i], 10); if (Math.abs(v) > 9999) { a = null; break; } a.push(v);
    }
    if (!a || a.length < 1 || a.length > 12) { q('log').textContent = 'Type 1 to 12 whole numbers (between -9999 and 9999), separated by spaces or commas.'; q('sum').textContent = ''; q('cnt').textContent = ''; frames = []; return; }
    if (alg === 'counting') for (i = 0; i < a.length; i++) if (a[i] < 0 || a[i] > 20) { q('log').textContent = 'Counting sort here needs keys from 0 to 20 (the count array has one slot per key value).'; q('sum').textContent = ''; q('cnt').textContent = ''; frames = []; return; }
    res = trace(alg, a); frames = res.frames; fi = 0; show();
  }
  q('go').addEventListener('click', load);
  q('alg').addEventListener('change', load);
  q('nx').addEventListener('click', function () { if (frames.length && fi < frames.length - 1) { fi++; show(); } });
  q('all').addEventListener('click', function () { if (frames.length) { fi = frames.length - 1; show(); } });
  q('rnd').addEventListener('click', function () {
    var n = 6 + Math.floor(Math.random() * 3), a = [], i, mx = q('alg').value === 'counting' ? 10 : 99;
    for (i = 0; i < n; i++) a.push(Math.floor(Math.random() * (mx + 1)));
    q('arr').value = a.join(' '); load();
  });
  q('alg').value = defAlg;
  load();
})(root, 'insertion'); }
});

