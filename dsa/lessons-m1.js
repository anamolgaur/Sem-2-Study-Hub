COURSE.lessons.push({
  id: 'm1-1',
  mod: 1,
  title: 'Data, data structures and algorithms',
  min: 35,
  html: String.raw`
<p class="lead">Before stacks and queues, the first lecture fixes the vocabulary every later answer uses: data, data structure, the classification tree, abstract data types, the standard operations, and what makes a good algorithm written in pseudocode.</p>

<h2>1. Data and information</h2>
<div class="box def"><p class="t">Definition (your class slides)</p>
<p><b>Data</b> is a collection of facts from which a conclusion may be drawn. Example: the data "temperature 35°C" leads to the conclusion "it is hot".</p></div>
<p>Data comes in several forms: <b>textual</b> (your name), <b>numeric</b> (your ID number), <b>audio</b> (your voice) and <b>video</b> (your voice and picture). Every program follows the same cycle: it <span class="hl-b">reads</span> data, <span class="hl-g">stores</span> it temporarily, <span class="hl-y">processes</span> it, and <span class="hl-p">outputs</span> results.</p>

<svg viewBox="0 0 560 110" class="fig" role="img" aria-label="Program cycle: data in, store, process, results out">
<rect x="10" y="35" width="90" height="40" rx="8" class="s-blue f-blue" stroke-width="2"/><text x="55" y="60" text-anchor="middle" font-size="13" class="t-blue">Read data</text>
<rect x="150" y="35" width="110" height="40" rx="8" class="s-green f-green" stroke-width="2"/><text x="205" y="60" text-anchor="middle" font-size="13" class="t-green">Store (memory)</text>
<rect x="310" y="35" width="100" height="40" rx="8" class="s-amber f-amber" stroke-width="2"/><text x="360" y="60" text-anchor="middle" font-size="13" class="t-amber">Process</text>
<rect x="460" y="35" width="90" height="40" rx="8" class="s-purple f-purple" stroke-width="2"/><text x="505" y="60" text-anchor="middle" font-size="13" class="t-purple">Output</text>
<line x1="100" y1="55" x2="146" y2="55" stroke="currentColor" stroke-width="2"/><polygon points="146,50 150,55 146,60" fill="currentColor"/>
<line x1="260" y1="55" x2="306" y2="55" stroke="currentColor" stroke-width="2"/><polygon points="306,50 310,55 306,60" fill="currentColor"/>
<line x1="410" y1="55" x2="456" y2="55" stroke="currentColor" stroke-width="2"/><polygon points="456,50 460,55 456,60" fill="currentColor"/>
<text x="205" y="98" text-anchor="middle" font-size="11" class="t-mute">the data structure decides how this is laid out</text>
</svg>

<h2>2. What is a data structure?</h2>
<div class="box def"><p class="t">Definition (your class slides)</p>
<p>A <b>data structure</b> is a particular way of storing and organising data in a computer so that it can be used <b>efficiently</b> and effectively. It is the <b>logical or mathematical model</b> of a particular organisation of data: a group of data elements grouped together under one name, for example an array of integers.</p></div>

<h3>Why the arrangement matters: one example</h3>
<p>Find one roll number among 10,00,000 (10 lakh) student records.</p>
<div class="cards">
<div class="card2 red"><b>Records in random order</b>The record could be anywhere, so check record 1, record 2, record 3, ... In the worst case (last or missing) that is <b>10,00,000 comparisons</b>. This is linear search.</div>
<div class="card2 green"><b>Records sorted by roll number</b>Look at the middle record and throw away the half that cannot contain it. Each look halves what is left: 10,00,000 → 5,00,000 → ... → 1. Since $2^{20} = 10{,}48{,}576 \ge 10^6$, at most <b>20 comparisons</b>. This is binary search.</div>
</div>
<p>Same data, same question: only the <b>organisation</b> changed, and the work fell from ten lakh steps to twenty. That is the whole subject in one line.</p>

<svg viewBox="0 0 560 150" class="fig" role="img" aria-label="Halving search space in binary search: bars getting shorter">
<text x="10" y="18" font-size="12" class="t-mute">records still in play after each comparison (binary search)</text>
<rect x="10" y="28" width="520" height="14" rx="3" class="d-blue"/><text x="535" y="40" font-size="11" class="t-blue">10 lakh</text>
<rect x="10" y="48" width="260" height="14" rx="3" class="d-blue"/><text x="275" y="60" font-size="11" class="t-blue">5 lakh</text>
<rect x="10" y="68" width="130" height="14" rx="3" class="d-teal"/><text x="145" y="80" font-size="11" class="t-teal">2.5 lakh</text>
<rect x="10" y="88" width="65" height="14" rx="3" class="d-teal"/><text x="80" y="100" font-size="11" class="t-teal">1.25 lakh</text>
<rect x="10" y="108" width="33" height="14" rx="3" class="d-green"/><text x="48" y="120" font-size="11" class="t-green">... 20 halvings later</text>
<rect x="10" y="128" width="4" height="14" rx="1" class="d-green"/><text x="20" y="140" font-size="11" class="t-green">1 record</text>
</svg>

<h3>Need for data structures (slides)</h3>
<ul>
<li>They give different levels of organisation to data.</li>
<li>They tell how data is stored and accessed at its elementary level.</li>
<li>They provide operations on a group of data, such as adding an item or looking up the highest-priority item.</li>
<li>They let us manage huge amounts of data efficiently.</li>
<li>They give fast searching and sorting.</li>
</ul>
<p><b>Applied areas</b> (slides): compiler design, operating systems, statistical analysis packages, DBMS, numerical analysis, simulation, artificial intelligence, graphics.</p>
<p><b>Advantages</b> (faculty notes): essential for designing efficient algorithms; reusability and abstraction; save programmer time in storage, retrieval and processing; make large volumes of data manageable; support scheduling, route planning and optimisation.</p>

<div class="box tip"><p class="t">Exam tip: the three costs of a data structure</p>
<p>Every structure costs <b>space</b> (memory for each item, plus pointers in a linked list), <b>time</b> for each operation (insert, delete, search) and <b>programming effort</b>. "Choosing a data structure" means picking the one whose most frequent operations are cheap within your memory limit. A bank line has many "add at the back" and "remove from the front" operations, so it is a queue.</p></div>

<h2>3. Classification of data structures</h2>
<svg viewBox="0 0 600 250" class="fig" role="img" aria-label="Classification tree of data structures">
<rect x="225" y="8" width="150" height="32" rx="8" class="s-acc f-acc" stroke-width="2"/><text x="300" y="29" text-anchor="middle" font-size="13" class="t-acc">Data structures</text>
<line x1="270" y1="40" x2="120" y2="70" stroke="currentColor"/><line x1="330" y1="40" x2="420" y2="70" stroke="currentColor"/>
<rect x="45" y="70" width="150" height="32" rx="8" class="s-gray f-gray" stroke-width="2"/><text x="120" y="91" text-anchor="middle" font-size="13" fill="currentColor">Primitive</text>
<rect x="340" y="70" width="160" height="32" rx="8" class="s-blue f-blue" stroke-width="2"/><text x="420" y="91" text-anchor="middle" font-size="13" class="t-blue">Non-primitive</text>
<text x="120" y="122" text-anchor="middle" font-size="11" class="t-mute">int, float, char,</text>
<text x="120" y="137" text-anchor="middle" font-size="11" class="t-mute">string, pointer</text>
<line x1="390" y1="102" x2="300" y2="135" stroke="currentColor"/><line x1="450" y1="102" x2="520" y2="135" stroke="currentColor"/>
<rect x="240" y="135" width="120" height="30" rx="8" class="s-green f-green" stroke-width="2"/><text x="300" y="155" text-anchor="middle" font-size="13" class="t-green">Linear</text>
<rect x="460" y="135" width="120" height="30" rx="8" class="s-purple f-purple" stroke-width="2"/><text x="520" y="155" text-anchor="middle" font-size="13" class="t-purple">Non-linear</text>
<text x="520" y="185" text-anchor="middle" font-size="12" class="t-purple">Trees, Graphs</text>
<line x1="275" y1="165" x2="215" y2="195" stroke="currentColor"/><line x1="325" y1="165" x2="385" y2="195" stroke="currentColor"/>
<rect x="160" y="195" width="110" height="28" rx="8" class="s-amber f-amber" stroke-width="2"/><text x="215" y="214" text-anchor="middle" font-size="12" class="t-amber">Static</text>
<rect x="330" y="195" width="110" height="28" rx="8" class="s-teal f-teal" stroke-width="2"/><text x="385" y="214" text-anchor="middle" font-size="12" class="t-teal">Dynamic</text>
<text x="215" y="242" text-anchor="middle" font-size="11" class="t-amber">Array</text>
<text x="385" y="242" text-anchor="middle" font-size="11" class="t-teal">Linked list, Stack, Queue</text>
</svg>

<div class="tw"><table>
<tr><th class="l">Point</th><th class="l">Primitive</th><th class="l">Non-primitive</th></tr>
<tr><td class="l">Nature</td><td class="l">basic structures</td><td class="l">sophisticated structures, derived from primitive ones</td></tr>
<tr><td class="l">Machine level</td><td class="l b">directly operated on by machine instructions</td><td class="l p">not directly operated on by machine instructions</td></tr>
<tr><td class="l">Examples</td><td class="l">integer, floating point, character, string, pointer</td><td class="l">groups of homogeneous (same type) or heterogeneous (different type) elements: arrays, lists, stacks, trees</td></tr>
</table></div>

<div class="tw"><table>
<tr><th class="l">Point</th><th class="l">Linear</th><th class="l">Non-linear</th></tr>
<tr><td class="l">Arrangement</td><td class="l g">elements in a sequence forming a linear series; each has one predecessor and one successor</td><td class="l p">hierarchical (parent-child) or network relationship</td></tr>
<tr><td class="l">Traversal</td><td class="l">all elements in a single run</td><td class="l">needs a strategy (level by level, depth first)</td></tr>
<tr><td class="l">Memory</td><td class="l">organised linearly; easy to implement</td><td class="l">more complex to implement</td></tr>
<tr><td class="l">Examples</td><td class="l">array, stack, queue, linked list</td><td class="l">tree, graph</td></tr>
</table></div>

<div class="tw"><table>
<tr><th class="l">Point</th><th class="l">Static</th><th class="l">Dynamic</th></tr>
<tr><td class="l">Size</td><td class="l y">fixed when created (<code>int a[10];</code> can never hold 11)</td><td class="l b">grows and shrinks while the program runs</td></tr>
<tr><td class="l">Memory</td><td class="l">contiguous block, allocated once</td><td class="l">allocated node by node when needed</td></tr>
<tr><td class="l">Access</td><td class="l">direct by index, fast</td><td class="l">by following links</td></tr>
<tr><td class="l">Example</td><td class="l">array; a stack or queue built on an array</td><td class="l">linked list; a stack or queue built on links</td></tr>
</table></div>

<div class="box warn"><p class="t">Common mistake: "a stack is always dynamic"</p>
<p>Your faculty notes list stacks and queues under dynamic structures. That is true for a <b>linked</b> implementation. In this module we build them on an <b>array</b> of fixed size MAX, which is static (it can overflow). In an exam, say "it depends on the implementation" and give both cases.</p></div>

<h2>4. Abstract data type (ADT)</h2>
<div class="box def"><p class="t">Definition</p>
<p>An <b>abstract data type</b> is a set of objects that share the same data (properties) and the same operations (behaviour). The user sees <b>what</b> the operations do; <b>how</b> they are implemented is hidden. This hiding is called <b>abstraction</b>.</p></div>
<p>Every data type defines two things: a <b>domain of values</b> and the <b>operations</b> allowed on them. <code>int</code> holds whole numbers and allows + − × / % and bitwise operations; you use + without knowing how the processor adds binary numbers.</p>
<div class="cards">
<div class="card2 blue"><b>Stack ADT: the "what"</b>push(x), pop(), peek(), isEmpty(), isFull(). Rule: last in, first out.</div>
<div class="card2 teal"><b>The hidden "how" (1)</b>An array <code>st[MAX]</code> and an integer <code>top</code> (this module).</div>
<div class="card2 purple"><b>The hidden "how" (2)</b>A linked list with a pointer <code>top</code> to the first node (Module 2).</div>
</div>
<p>A program that only calls push and pop works unchanged with either implementation, just as a TV remote's "volume up" works whatever circuit is inside.</p>

<h2>5. Operations on data structures</h2>
<div class="tw"><table>
<tr><th class="l">Operation</th><th class="l">Meaning</th><th class="l">Example on an array of 60 marks</th></tr>
<tr><td class="l">Creating</td><td class="l">reserve memory, at compile time or run time</td><td class="l"><code>int a[60];</code> or <code>malloc</code></td></tr>
<tr><td class="l">Traversing</td><td class="l">visit every element systematically, once</td><td class="l">print all 60 marks</td></tr>
<tr><td class="l">Inserting</td><td class="l">add an element at a location</td><td class="l">add a late student's mark</td></tr>
<tr><td class="l">Deleting</td><td class="l">remove an element</td><td class="l">remove a student who left</td></tr>
<tr><td class="l">Searching</td><td class="l">find an item, or all items meeting a condition</td><td class="l">find roll 23; all marks above 90</td></tr>
<tr><td class="l">Sorting</td><td class="l">arrange in order</td><td class="l">rank students by marks</td></tr>
<tr><td class="l">Merging</td><td class="l">combine two sets into one</td><td class="l">join sections A and B</td></tr>
<tr><td class="l">Splitting</td><td class="l">divide data into parts</td><td class="l">separate passed and failed</td></tr>
</table></div>
<p>Slides also name <b>destroy</b> (free the memory), <b>select</b> (access one element) and <b>update</b> (change a value) as operations common to primitive and non-primitive structures.</p>

<h2>6. Algorithms</h2>
<div class="box def"><p class="t">Definition (your class slides)</p>
<p>An <b>algorithm</b> is a finite set of instructions which accomplish a particular task: a method or process that transforms the input of a problem into its output.</p>
<p style="text-align:center"><b>Algorithm = Input + Process + Output</b></p>
<p>A <b>program</b> is an instance of an algorithm, written in some specific programming language.</p></div>

<svg viewBox="0 0 560 120" class="fig" role="img" aria-label="Problem, algorithm, program">
<rect x="10" y="20" width="160" height="70" rx="10" class="s-blue f-blue" stroke-width="2"/><text x="90" y="45" text-anchor="middle" font-size="13" class="t-blue">Problem</text><text x="90" y="65" text-anchor="middle" font-size="11" class="t-mute">what: inputs → outputs</text><text x="90" y="80" text-anchor="middle" font-size="11" class="t-mute">"largest of n numbers"</text>
<rect x="200" y="20" width="160" height="70" rx="10" class="s-green f-green" stroke-width="2"/><text x="280" y="45" text-anchor="middle" font-size="13" class="t-green">Algorithm</text><text x="280" y="65" text-anchor="middle" font-size="11" class="t-mute">how: finite steps</text><text x="280" y="80" text-anchor="middle" font-size="11" class="t-mute">pseudocode</text>
<rect x="390" y="20" width="160" height="70" rx="10" class="s-purple f-purple" stroke-width="2"/><text x="470" y="45" text-anchor="middle" font-size="13" class="t-purple">Program</text><text x="470" y="65" text-anchor="middle" font-size="11" class="t-mute">the algorithm in C</text><text x="470" y="80" text-anchor="middle" font-size="11" class="t-mute">int findMax(...)</text>
<line x1="170" y1="55" x2="196" y2="55" stroke="currentColor" stroke-width="2"/><polygon points="196,50 200,55 196,60" fill="currentColor"/>
<line x1="360" y1="55" x2="386" y2="55" stroke="currentColor" stroke-width="2"/><polygon points="386,50 390,55 386,60" fill="currentColor"/>
<text x="280" y="112" text-anchor="middle" font-size="11" class="t-mute">one problem, many possible algorithms; one algorithm, many possible programs</text>
</svg>

<div class="cards">
<div class="card2 green"><b>A good algorithm (slides)</b>It must be <b>correct</b>; <b>finite</b> in time and size; it must <b>terminate</b>; it must be <b>unambiguous</b> (which step is next is always clear); it must be <b>space and time efficient</b>.</div>
<div class="card2 blue"><b>Five characteristics (textbooks)</b><b>Input</b> (zero or more), <b>output</b> (at least one), <b>definiteness</b> (each step clear), <b>finiteness</b> (stops after finitely many steps), <b>effectiveness</b> (each step basic enough to do by hand).</div>
</div>
<p><b>Developing an algorithm</b>: clearly identify the output required, the input given, and the steps that transform input into output (the crucial part, which needs problem-solving skill). A problem can be solved in many ways; we choose the optimal one.</p>

<h2>7. Pseudocode</h2>
<p>Natural language is ambiguous, and a programming language ties the algorithm to one language. <b>Pseudocode</b> is the balance: a shorthand mixture of natural language and programming constructs, written systematically, simple and precise, with comments.</p>
<div class="tw"><table>
<tr><th class="l">Component</th><th class="l">Form</th><th class="l">Example</th></tr>
<tr><td class="l">Assignment</td><td class="l">←</td><td class="l">sum ← sum + 5</td></tr>
<tr><td class="l">Equality test</td><td class="l">= (like == in C)</td><td class="l">if num % 2 = 0 then</td></tr>
<tr><td class="l">Decision</td><td class="l">if ... then ... [else ...] end if</td><td class="l">pass/fail on marks &gt; 50</td></tr>
<tr><td class="l">Pre-condition loop</td><td class="l">while cond do ... end while</td><td class="l">may run zero times</td></tr>
<tr><td class="l">For loop</td><td class="l">for i ← 0; i &lt; 5; i ← i + 2 do</td><td class="l">runs for i = 0, 2, 4</td></tr>
<tr><td class="l">Post-condition loop</td><td class="l">do ... while cond</td><td class="l y">body runs at least once</td></tr>
<tr><td class="l">Method</td><td class="l">integer sum(integer a, integer b)</td><td class="l">return result</td></tr>
<tr><td class="l">Comments</td><td class="l">// ... or /* ... */</td><td class="l"></td></tr>
<tr><td class="l">Arrays</td><td class="l">A[i], indexed A[0] to A[n − 1]</td><td class="l"></td></tr>
</table></div>

<div class="wex"><p class="lab">Worked example 1 (from your class slides): the loop questions</p>
<p class="q">(a) sum ← 0; sum ← sum + 5: final sum? (b) if marks &gt; 50 print "passed" else "failed", with marks = 75? (c) while counter &lt; 5 do print; counter ← counter + 1, with counter = 0 and with counter = 7? (d) for counter ← 0; counter &lt; 5; counter ← counter + 2? (e) do print; counter ← counter + 1 while counter &lt; 5, with counter = 10?</p>
<p class="sol">Solution</p>
<ol><li>(a) sum = 0 + 5 = 5.</li>
<li>(b) 75 &gt; 50 is true, so "Congratulation, you are passed!" is printed.</li>
<li>(c) From 0: prints for counter = 0, 1, 2, 3, 4, so 5 times. From 7: the test 7 &lt; 5 is false at once, so 0 times (a pre-condition loop can run zero times).</li>
<li>(d) counter takes 0, 2, 4; at 6 the test fails. 3 times.</li>
<li>(e) The body runs first: prints once, counter becomes 11, then 11 &lt; 5 is false. 1 time.</li></ol>
<p class="ans">Answer: 5; "passed"; 5 and 0 times; 3 times; 1 time.</p></div>

<div class="wex"><p class="lab">Worked example 2 (from your class slides): maximum of a, b, c</p>
<p class="q">Write an algorithm for the maximum of a, b, c and trace it for a = 12, b = 45, c = 7.</p>
<p class="sol">Solution</p>
<ol><li>Input a, b, c. Output max.</li>
<li>max ← a. If b &gt; max then max ← b. If c &gt; max then max ← c. Display max.</li>
<li>Trace: max ← 12; 45 &gt; 12 so max ← 45; 7 &gt; 45 is false, max stays 45.</li>
<li>Order matters: max must be set before it is compared (the slide stresses this).</li></ol>
<p class="ans">Answer: 45.</p></div>

<div class="wex"><p class="lab">Worked example 3 (from your class slides): weekly wages</p>
<p class="q">Gross pay = rate × hours, but hours above 40 are paid time-and-a-half. Write pseudocode and find the pay for rate 100, 45 hours.</p>
<p class="sol">Solution</p>
<ol><li>Input hours_worked, pay_rate.</li>
<li>if hours_worked ≤ 40 then gross_pay ← pay_rate × hours_worked</li>
<li>else basic_pay ← pay_rate × 40; over_time ← hours_worked − 40; over_time_pay ← 1.5 × pay_rate × over_time; gross_pay ← basic_pay + over_time_pay; end if. Print gross_pay.</li>
<li>Numbers: basic 100 × 40 = 4000; overtime 5 h; 1.5 × 100 × 5 = 750; total 4000 + 750 = 4750.</li></ol>
<p class="ans">Answer: 4750.</p></div>

<div class="box danger"><p class="t">Slide check</p>
<p>Slide 30 closes the if-else of the wages algorithm with <b>endfor</b>. There is no for loop there: it should be <b>end if</b>. Write end if in your answer.</p></div>

<div class="wex"><p class="lab">Worked example 4 (slide homework): largest when the count is unknown, and the average</p>
<p class="q">(a) Find the largest of a set of numbers when you do not know how many there are. (b) Find the average of [4, 5, 14, 20, 3, 6].</p>
<p class="sol">Solution</p>
<ol><li>(a) read x; max ← x; while more numbers remain do read x; if x &gt; max then max ← x; end while; print max. The loop is controlled by "more input", not by a count.</li>
<li>(b) sum ← 0; for i ← 0; i &lt; n; i ← i + 1 do sum ← sum + A[i]; end for; avg ← sum / n.</li>
<li>Numbers: 4 + 5 + 14 + 20 + 3 + 6 = 52, n = 6, average = 52 / 6 ≈ 8.67.</li></ol>
<p class="ans">Answer: (b) 8.67 (exactly 26/3).</p></div>

<h3>Trace it yourself: findMax on {12, 45, 7, 60, 33}</h3>
<div class="steps">
<div class="st"><b>Start.</b> max ← a[0] = 12. The loop index i will run from 1 to 4.</div>
<div class="st"><b>i = 1:</b> a[1] = 45. Is 45 &gt; 12? <span class="hl-g">Yes</span>, so max ← 45.</div>
<div class="st"><b>i = 2:</b> a[2] = 7. Is 7 &gt; 45? <span class="hl-r">No</span>, max stays 45.</div>
<div class="st"><b>i = 3:</b> a[3] = 60. Is 60 &gt; 45? <span class="hl-g">Yes</span>, so max ← 60.</div>
<div class="st"><b>i = 4:</b> a[4] = 33. Is 33 &gt; 60? <span class="hl-r">No</span>, max stays 60.</div>
<div class="st"><b>End.</b> The loop made n − 1 = 4 comparisons and returns <b>60</b>. Every element was looked at once: this is a traversal.</div>
</div>

<pre><code>int findMax(int a[], int n) {
    int max = a[0];              /* assume the first is the largest */
    for (int i = 1; i &lt; n; i++)
        if (a[i] &gt; max)          /* found something bigger? */
            max = a[i];          /* remember it */
    return max;
}</code></pre>

<h3>Guess the data structure</h3>
<div class="tw"><table>
<tr><th class="l">Situation</th><th class="l">Structure</th><th class="l">Why</th></tr>
<tr><td class="l">Railway ticket counter</td><td class="l g">Queue</td><td class="l">first to arrive is served first (FIFO)</td></tr>
<tr><td class="l">Ctrl+Z in your editor</td><td class="l b">Stack</td><td class="l">latest change is undone first (LIFO)</td></tr>
<tr><td class="l">Folders inside folders</td><td class="l p">Tree</td><td class="l">one root, parent and child levels</td></tr>
<tr><td class="l">Road map</td><td class="l p">Graph</td><td class="l">places joined by roads in any pattern</td></tr>
<tr><td class="l">Marks of 60 students by roll number</td><td class="l y">Array</td><td class="l">fixed size, jump to any index</td></tr>
<tr><td class="l">Playlist where each song points to the next</td><td class="l">Linked list</td><td class="l">each item links to the next</td></tr>
</table></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Calling a string or pointer "non-primitive": your slides list both as primitive.</li>
<li>Saying a do-while may run zero times: a post-condition loop always runs at least once.</li>
<li>Confusing an algorithm with a program: the algorithm is language-independent.</li>
<li>Writing = for assignment in pseudocode: use ←; = is the equality test.</li>
<li>Listing "tree" as linear because a tree can be stored in an array: the relationship (parent-child) decides, not the storage.</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Data structure</div><div class="bk">A particular way of storing and organising data so it can be used efficiently; the logical model of an organisation of data.</div></div>
<div class="flip"><div class="fr">Primitive vs non-primitive</div><div class="bk">Primitive: directly operated on by machine instructions (int, char, float, pointer). Non-primitive: derived, groups of elements.</div></div>
<div class="flip"><div class="fr">Linear vs non-linear</div><div class="bk">Linear: sequence (array, stack, queue, list). Non-linear: hierarchy or network (tree, graph).</div></div>
<div class="flip"><div class="fr">ADT</div><div class="bk">Data + operations, with the implementation hidden (abstraction). Stack ADT: push, pop, peek, isEmpty.</div></div>
<div class="flip"><div class="fr">Algorithm =</div><div class="bk">Input + Process + Output: a finite, unambiguous set of steps that terminates.</div></div>
<div class="flip"><div class="fr">5 characteristics of an algorithm</div><div class="bk">Input, output, definiteness, finiteness, effectiveness.</div></div>
<div class="flip"><div class="fr">Why pseudocode?</div><div class="bk">Natural language is ambiguous; a programming language is too specific. Pseudocode balances clarity and language independence.</div></div>
<div class="flip"><div class="fr">do ... while with a false condition</div><div class="bk">Runs exactly once: the test comes after the body.</div></div>
</div>
`,
  quiz: [
    {q: 'A data structure is best defined as', o: ['a single variable of a primitive type', 'a way of storing and organising data so it can be used efficiently', 'a programming language feature', 'the output of an algorithm'], a: 1, w: 'Your slides: a particular way of storing and organising data in a computer so that it can be used efficiently and effectively.'},
    {q: 'Which of these is a primitive data structure according to your slides?', o: ['stack', 'pointer', 'queue', 'tree'], a: 1, w: 'Primitive structures (integer, float, character, string, pointer) are directly operated on by machine instructions.'},
    {q: 'Non-linear data structures show', o: ['a sequence of elements', 'a hierarchical (parent-child) relationship', 'only homogeneous elements', 'LIFO order'], a: 1, w: 'Trees and graphs are not arranged sequentially; they show hierarchical or network relationships.'},
    {q: 'Algorithm = ?', o: ['Input + Output', 'Input + Process + Output', 'Process only', 'Data + Program'], a: 1, w: 'From your slides: an algorithm transforms input into output through a process.'},
    {q: 'do { print; counter ← counter + 1 } while (counter &lt; 5), with counter = 10 initially. How many prints?', o: ['0', '1', '5', 'infinitely many'], a: 1, w: 'A post-condition loop runs its body once before testing; 11 &lt; 5 is false, so it stops after one print.'},
    {q: 'for counter ← 0; counter &lt; 5; counter ← counter + 2 prints how many times?', o: ['2', '3', '5', '6'], a: 1, w: 'counter takes 0, 2, 4; at 6 the condition fails.'},
    {q: 'while counter &lt; 5 do ... with counter = 7 initially runs', o: ['0 times', '1 time', '2 times', 'forever'], a: 0, w: 'A pre-condition (while) loop tests first; 7 &lt; 5 is false, so the body never runs.'},
    {q: 'An array-based stack of size MAX is', o: ['dynamic, because push changes its size', 'static, because the array size is fixed', 'non-linear', 'primitive'], a: 1, w: 'The number of elements changes, but the storage is a fixed array, so it can overflow: static. A linked stack is dynamic.'},
    {q: 'Which property says every step of an algorithm must be clear and have one meaning?', o: ['finiteness', 'definiteness', 'effectiveness', 'output'], a: 1, w: 'Definiteness (unambiguous). Finiteness = terminates; effectiveness = each step is basic enough to carry out.'},
    {q: 'Records are sorted. At most how many comparisons does binary search need for 10,00,000 records?', o: ['10', '20', '1000', '5,00,000'], a: 1, w: '$2^{20} = 10{,}48{,}576 \\ge 10^6$, so 20 halvings reduce the range to one record.'},
    {q: 'In pseudocode, which symbol is the assignment operator?', o: ['=', '==', '←', ':'], a: 2, w: 'The slides use the left arrow for assignment and = for the equality test.'},
    {q: 'What does an ADT hide from its user?', o: ['the operations', 'the implementation', 'the data values', 'the name of the type'], a: 1, w: 'An ADT exposes what the operations do and hides how they are implemented (abstraction).'},
    {q: 'Rate 100 per hour, 45 hours, time-and-a-half above 40 hours. Gross pay?', o: ['4500', '4750', '6750', '4250'], a: 1, w: '100 × 40 = 4000 plus 1.5 × 100 × 5 = 750, total 4750.'},
    {q: 'Which operation combines two sorted lists of marks into one list?', o: ['splitting', 'traversing', 'merging', 'searching'], a: 2, w: 'Merging combines two sets of data into one.'},
    {q: 'Spot the error: "A program is language-independent, an algorithm is written in C."', o: ['It is correct', 'It is reversed: the algorithm is language-independent, the program is in a specific language', 'Both are language-independent', 'Both are written in C'], a: 1, w: 'A program is an instance of an algorithm written in a specific programming language.'}
  ],
  exam: [
    {q: 'Define data structure. Classify data structures with a neat diagram and give two examples of each class. (5 marks)', m: 5, ans: String.raw`<p><b>Definition (1 mark).</b> A data structure is a particular way of storing and organising data in a computer so that it can be used efficiently; it is the logical or mathematical model of a particular organisation of data.</p>
<p><b>Classification (diagram, 2 marks).</b> Data structures → Primitive (int, float, char, pointer) and Non-primitive. Non-primitive → Linear and Non-linear. Linear → Static (array) and Dynamic (linked list; stack and queue when built on links). Non-linear → Trees, Graphs.</p>
<p><b>Explanation (2 marks).</b> Primitive structures are directly operated on by machine instructions; non-primitive ones are derived from them. Linear structures keep elements in a sequence (each has one predecessor and one successor); non-linear structures have hierarchical or network relationships. Static structures have fixed size (array); dynamic ones grow and shrink at run time (linked list).</p>`},
    {q: 'What is an abstract data type? Explain the stack ADT and show how the same ADT can have two implementations. (5 marks)', m: 5, ans: String.raw`<p><b>ADT (2 marks).</b> A set of objects that share the same data and the same operations; the user sees what the operations do while the implementation is hidden (abstraction). Every data type defines a domain of values and a set of operations, e.g. int with + − × / %.</p>
<p><b>Stack ADT (1 mark).</b> Data: an ordered collection with one accessible end, the top. Operations: push(x), pop(), peek(), isEmpty(), isFull(). Rule: LIFO.</p>
<p><b>Two implementations (2 marks).</b> (1) Array: <code>int st[MAX]; int top = -1;</code> push does <code>st[++top] = x</code>, pop returns <code>st[top--]</code>; fixed size, can overflow. (2) Linked list: a pointer top to the first node; push inserts a node at the front, pop deletes the front node; grows as needed. A program that only calls push and pop runs unchanged on either.</p>`},
    {q: 'State the characteristics of a good algorithm. Write pseudocode to compute weekly gross pay where hours above 40 are paid at 1.5 times the rate, and compute the pay for rate 120 and 46 hours. (10 marks)', m: 10, ans: String.raw`<p><b>Characteristics (4 marks).</b> Correct; finite in time and size; terminates; unambiguous (definite); space and time efficient. Textbook form: input (zero or more), output (at least one), definiteness, finiteness, effectiveness.</p>
<p><b>Pseudocode (4 marks).</b></p>
<pre><code>Input hours_worked, pay_rate
if hours_worked &lt;= 40 then
    gross_pay ← pay_rate × hours_worked
else
    basic_pay ← pay_rate × 40
    over_time ← hours_worked − 40
    over_time_pay ← 1.5 × pay_rate × over_time
    gross_pay ← basic_pay + over_time_pay
end if
print gross_pay</code></pre>
<p><b>Computation (2 marks).</b> basic = 120 × 40 = 4800; overtime = 6 h; overtime pay = 1.5 × 120 × 6 = 1080; gross = 4800 + 1080 = <b>5880</b>.</p>`},
    {q: 'Differentiate (a) linear and non-linear, (b) static and dynamic data structures, with an example each. (6 marks)', m: 6, ans: String.raw`<div class="tw"><table><tr><th class="l">Basis</th><th class="l">Linear</th><th class="l">Non-linear</th></tr>
<tr><td class="l">Arrangement</td><td class="l">sequential, one predecessor and one successor</td><td class="l">hierarchical or network</td></tr>
<tr><td class="l">Traversal</td><td class="l">single run</td><td class="l">needs a strategy (BFS/DFS, level order)</td></tr>
<tr><td class="l">Example</td><td class="l">array, stack, queue</td><td class="l">tree, graph</td></tr></table></div>
<div class="tw"><table><tr><th class="l">Basis</th><th class="l">Static</th><th class="l">Dynamic</th></tr>
<tr><td class="l">Size</td><td class="l">fixed at creation</td><td class="l">changes at run time</td></tr>
<tr><td class="l">Memory</td><td class="l">contiguous, allocated once</td><td class="l">allocated node by node (malloc)</td></tr>
<tr><td class="l">Access</td><td class="l">direct by index</td><td class="l">by following links</td></tr>
<tr><td class="l">Example</td><td class="l">array; array stack</td><td class="l">linked list; linked stack</td></tr></table></div>
<p>3 marks per comparison: at least three points and an example.</p>`},
    {q: 'Write pseudocode to find the largest of a set of numbers when the count is not known in advance, and an algorithm to find the average of n numbers. Trace the second on [4, 5, 14, 20, 3, 6]. (6 marks)', m: 6, ans: String.raw`<pre><code>// (a) largest, count unknown
read x
max ← x
while more numbers remain do
    read x
    if x &gt; max then max ← x end if
end while
print max

// (b) average of n numbers
Input n, A[0..n-1]
sum ← 0
for i ← 0; i &lt; n; i ← i + 1 do
    sum ← sum + A[i]
end for
avg ← sum / n
print avg</code></pre>
<p>Trace of (b): sum = 4, 9, 23, 43, 46, 52 after each step; n = 6; avg = 52 / 6 = <b>8.67</b>.</p>
<p>Marks: 2 + 2 for the algorithms, 2 for the trace.</p>`},
    {q: 'List the operations performed on data structures and explain each with an example. Why do we need data structures? (5 marks)', m: 5, ans: String.raw`<p><b>Operations (3 marks).</b> Creating (reserve memory: <code>int a[60]</code>), traversing (visit each element: print all marks), inserting (add an element), deleting (remove one), searching (find roll 23), sorting (rank by marks), merging (join two sections), splitting (separate pass and fail). Also destroy, select and update.</p>
<p><b>Need (2 marks).</b> Organise data at different levels; define how data is stored and accessed; provide operations on groups of data (add an item, find the highest priority); manage huge data efficiently; give fast searching and sorting (binary search on sorted data needs about 20 comparisons for 10 lakh records instead of 10 lakh).</p>`}
  ]
});
COURSE.lessons.push({
  id: 'm1-2',
  mod: 1,
  title: 'Stack ADT and its array implementation',
  min: 40,
  hy: true,
  html: String.raw`
<p class="lead">A stack lets you add and remove items at one end only, the top. That single restriction (last in, first out) is what makes it the engine behind undo, bracket checking, expression evaluation and every function call your program makes.</p>

<h2>1. What is a stack?</h2>
<div class="box def"><p class="t">Definition (your class slides)</p>
<p>A <b>stack</b> is an ordered group of homogeneous items in which elements are added to and removed from the same end, the <b>top</b>. The most recently added item is at the top. The last element added is the first to be removed: <b>LIFO</b> (Last In, First Out).</p></div>
<p>Everyday pictures: a pile of plates, a stack of coins, folded towels. You put on the top and take from the top, never from the middle. Only the top is visible; shifting or searching inside a stack is not allowed.</p>

<svg viewBox="0 0 600 190" class="fig" role="img" aria-label="Stack growing: A, then AB, then ABC, then ABCD, then ABCDE, top moving up">
<g font-size="12">
<text x="50" y="182" text-anchor="middle" class="t-mute">push A</text>
<rect x="25" y="140" width="50" height="26" rx="3" class="s-blue f-blue" stroke-width="2"/><text x="50" y="158" text-anchor="middle" class="t-blue">A</text>
<text x="50" y="132" text-anchor="middle" class="t-amber">top</text>
<text x="160" y="182" text-anchor="middle" class="t-mute">push B</text>
<rect x="135" y="140" width="50" height="26" rx="3" class="s-blue f-blue" stroke-width="2"/><text x="160" y="158" text-anchor="middle" class="t-blue">A</text>
<rect x="135" y="114" width="50" height="26" rx="3" class="s-amber f-amber" stroke-width="2"/><text x="160" y="132" text-anchor="middle" class="t-amber">B</text>
<text x="160" y="106" text-anchor="middle" class="t-amber">top</text>
<text x="270" y="182" text-anchor="middle" class="t-mute">push C</text>
<rect x="245" y="140" width="50" height="26" rx="3" class="s-blue f-blue" stroke-width="2"/><text x="270" y="158" text-anchor="middle" class="t-blue">A</text>
<rect x="245" y="114" width="50" height="26" rx="3" class="s-blue f-blue" stroke-width="2"/><text x="270" y="132" text-anchor="middle" class="t-blue">B</text>
<rect x="245" y="88" width="50" height="26" rx="3" class="s-amber f-amber" stroke-width="2"/><text x="270" y="106" text-anchor="middle" class="t-amber">C</text>
<text x="270" y="80" text-anchor="middle" class="t-amber">top</text>
<text x="380" y="182" text-anchor="middle" class="t-mute">push D</text>
<rect x="355" y="140" width="50" height="26" rx="3" class="s-blue f-blue" stroke-width="2"/><text x="380" y="158" text-anchor="middle" class="t-blue">A</text>
<rect x="355" y="114" width="50" height="26" rx="3" class="s-blue f-blue" stroke-width="2"/><text x="380" y="132" text-anchor="middle" class="t-blue">B</text>
<rect x="355" y="88" width="50" height="26" rx="3" class="s-blue f-blue" stroke-width="2"/><text x="380" y="106" text-anchor="middle" class="t-blue">C</text>
<rect x="355" y="62" width="50" height="26" rx="3" class="s-amber f-amber" stroke-width="2"/><text x="380" y="80" text-anchor="middle" class="t-amber">D</text>
<text x="380" y="54" text-anchor="middle" class="t-amber">top</text>
<text x="500" y="182" text-anchor="middle" class="t-mute">pop → D comes out</text>
<rect x="475" y="140" width="50" height="26" rx="3" class="s-blue f-blue" stroke-width="2"/><text x="500" y="158" text-anchor="middle" class="t-blue">A</text>
<rect x="475" y="114" width="50" height="26" rx="3" class="s-blue f-blue" stroke-width="2"/><text x="500" y="132" text-anchor="middle" class="t-blue">B</text>
<rect x="475" y="88" width="50" height="26" rx="3" class="s-amber f-amber" stroke-width="2"/><text x="500" y="106" text-anchor="middle" class="t-amber">C</text>
<rect x="475" y="40" width="50" height="26" rx="3" class="s-red f-red" stroke-width="2" stroke-dasharray="4 3"/><text x="500" y="58" text-anchor="middle" class="t-red">D</text>
<line x1="500" y1="84" x2="500" y2="70" stroke="currentColor"/><polygon points="495,72 500,64 505,72" fill="currentColor"/>
<text x="545" y="106" class="t-amber">top</text>
</g></svg>

<h2>2. Operations on a stack</h2>
<div class="tw"><table>
<tr><th class="l">Operation</th><th class="l">What it does</th><th class="l">Error case</th><th>Time</th></tr>
<tr><td class="l"><b>PUSH(x)</b></td><td class="l">insert x at the top</td><td class="l r">overflow if full (top = MAX − 1)</td><td>O(1)</td></tr>
<tr><td class="l"><b>POP()</b></td><td class="l">remove and return the top item</td><td class="l r">underflow if empty (top = −1)</td><td>O(1)</td></tr>
<tr><td class="l"><b>PEEK()</b></td><td class="l">return the top item without removing it</td><td class="l y">empty stack: no value</td><td>O(1)</td></tr>
<tr><td class="l"><b>STATUS</b></td><td class="l">report the present state: empty, full, number of items</td><td class="l">none</td><td>O(1)</td></tr>
<tr><td class="l"><b>DISPLAY</b></td><td class="l">show all elements, top to bottom</td><td class="l">empty stack</td><td>O(n)</td></tr>
<tr><td class="l">isEmpty / isFull</td><td class="l">test top == −1 / top == MAX − 1</td><td class="l">none</td><td>O(1)</td></tr>
</table></div>
<p>Every operation touches only the top, so its cost does not depend on how many items the stack holds: <span class="tag green">O(1)</span>. (DISPLAY is the exception, because it visits all n items.)</p>

<h2>3. Array representation</h2>
<p>From your slides: allocate an array of some pre-defined size (maximum N elements), store the <b>bottom</b> element at index 0, keep a variable <code>top</code> holding the index of the top element, increment top on push and decrement it on pop.</p>

<svg viewBox="0 0 600 150" class="fig" role="img" aria-label="Array st of size 6 holding 10 20 30, top equals 2">
<g font-size="12">
<text x="20" y="30" class="t-mute">index</text>
<text x="20" y="72" class="t-mute">st[ ]</text>
<rect x="80" y="50" width="70" height="34" class="s-blue f-blue" stroke-width="2"/><text x="115" y="72" text-anchor="middle" class="t-blue">10</text><text x="115" y="30" text-anchor="middle" class="t-mute">0</text>
<rect x="150" y="50" width="70" height="34" class="s-blue f-blue" stroke-width="2"/><text x="185" y="72" text-anchor="middle" class="t-blue">20</text><text x="185" y="30" text-anchor="middle" class="t-mute">1</text>
<rect x="220" y="50" width="70" height="34" class="s-amber f-amber" stroke-width="2"/><text x="255" y="72" text-anchor="middle" class="t-amber">30</text><text x="255" y="30" text-anchor="middle" class="t-mute">2</text>
<rect x="290" y="50" width="70" height="34" class="s-gray f-bg" stroke-width="2"/><text x="325" y="30" text-anchor="middle" class="t-mute">3</text>
<rect x="360" y="50" width="70" height="34" class="s-gray f-bg" stroke-width="2"/><text x="395" y="30" text-anchor="middle" class="t-mute">4</text>
<rect x="430" y="50" width="70" height="34" class="s-gray f-bg" stroke-width="2"/><text x="465" y="30" text-anchor="middle" class="t-mute">5 = MAX − 1</text>
<line x1="255" y1="120" x2="255" y2="90" stroke="currentColor" stroke-width="2"/><polygon points="250,92 255,84 260,92" fill="currentColor"/>
<text x="255" y="138" text-anchor="middle" class="t-amber">top = 2</text>
<text x="115" y="108" text-anchor="middle" class="t-blue">bottom</text>
<text x="395" y="108" text-anchor="middle" class="t-mute">free slots</text>
</g></svg>

<div class="box formula"><p class="t">Conditions to memorise</p>
<ul>
<li>Create (empty stack): <b>top = −1</b> (an index that cannot exist, so "no top element").</li>
<li>Empty: <b>top == −1</b>. Full: <b>top == MAX − 1</b> (indexes run 0 to MAX − 1).</li>
<li>Number of elements = <b>top + 1</b>. The stack is always st[0] ... st[top].</li>
<li>Push: <b>first increment, then store</b>: <code>st[++top] = x</code>.</li>
<li>Pop: <b>first read, then decrement</b>: <code>x = st[top--]</code>.</li>
</ul></div>

<h2>4. Algorithms</h2>
<div class="cards">
<div class="card2 blue"><b>PUSH(STACK, TOP, MAX, VAL)</b>Step 1: IF TOP = MAX − 1, print "OVERFLOW", go to Step 4.<br>Step 2: SET TOP = TOP + 1.<br>Step 3: SET STACK[TOP] = VAL.<br>Step 4: END.</div>
<div class="card2 red"><b>POP(STACK, TOP)</b>Step 1: IF TOP = −1 (NULL), print "UNDERFLOW", go to Step 4.<br>Step 2: SET VAL = STACK[TOP].<br>Step 3: SET TOP = TOP − 1.<br>Step 4: END.</div>
<div class="card2 green"><b>PEEK(STACK, TOP)</b>Step 1: IF TOP = −1, print "STACK IS EMPTY", go to Step 3.<br>Step 2: RETURN STACK[TOP].<br>Step 3: END.</div>
</div>
<p>Why this order? <code>top</code> already points at the current top item. If push stored first and incremented after, it would overwrite the current top. If pop decremented first, it would return the item <i>below</i> the top. Pop is the mirror image of push.</p>

<h2>5. C implementation (your slides' style)</h2>
<pre><code>#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;
#define MAXSIZE 5
int st[MAXSIZE];
int top;

void create()  { top = -1; }                 /* empty stack */
int isempty()  { return top == -1; }
int isfull()   { return top == MAXSIZE - 1; }

void push(int element) {
    if (isfull()) { printf("\nStack overflow"); return; }
    top++;                                   /* move up first   */
    st[top] = element;                       /* then store      */
}
int pop() {
    if (isempty()) { printf("\nStack underflow"); return -1; }
    return st[top--];                        /* read, then move down */
}
int peek() {
    if (isempty()) { printf("\nStack is empty"); return -1; }
    return st[top];
}
void display() {
    if (isempty()) { printf("\nStack is empty"); return; }
    for (int i = top; i &gt;= 0; i--) printf("%d ", st[i]);   /* top to bottom */
    printf("\n");
}
void status() {
    printf("Elements: %d, empty: %s, full: %s\n", top + 1,
           isempty() ? "yes" : "no", isfull() ? "yes" : "no");
}
int main() {
    int ch, x;
    create();
    do {
        printf("\n1.Push 2.Pop 3.Peek 4.Display 5.Status 6.Exit: ");
        scanf("%d", &amp;ch);
        switch (ch) {
            case 1: printf("Value: "); scanf("%d", &amp;x); push(x); break;
            case 2: x = pop(); if (x != -1) printf("Popped %d\n", x); break;
            case 3: x = peek(); if (x != -1) printf("Top is %d\n", x); break;
            case 4: display(); break;
            case 5: status(); break;
        }
    } while (ch != 6);
    return 0;
}</code></pre>
<p>The slides call <code>exit(-1)</code> on overflow and underflow, which ends the whole program; returning is kinder in a menu program. Either is accepted in the exam. Returning −1 as an error code only works if −1 is never a real data value; mention this if asked for a "robust" version.</p>

<div class="tool"><p class="tt">Stack simulator <span>array stack, watch top move</span></p>
<div class="row"><label>MAX <select data-x="max"><option>3</option><option>4</option><option selected>5</option><option>6</option><option>8</option></select></label>
<input data-x="val" placeholder="value (blank = random)" size="14">
<button type="button" class="btn p" data-x="push">Push</button><button type="button" class="btn" data-x="pop">Pop</button><button type="button" class="btn" data-x="peek">Peek</button><button type="button" class="btn" data-x="reset">Reset</button></div>
<div data-x="fig"></div>
<div class="out" data-x="out"></div>
<div class="out" data-x="log"></div>
</div>
<p>Notice in the simulator that pop does <b>not</b> erase the value: it stays in the array (shown faded) but is no longer part of the stack, and the next push overwrites it.</p>

<h2>6. Worked examples</h2>
<div class="wex"><p class="lab">Worked example 1 (from your class slides): watching top move</p>
<p class="q">Array S[0..3], MAX = 4, initially empty. Perform push(10), push(20), push(30), pop(). Show top and the array after each step.</p>
<p class="sol">Solution</p>
<ol><li>Initial: top = −1, array empty.</li>
<li>push(10): 0 ≠ 3, top = 0, S[0] = 10.</li>
<li>push(20): top = 1, S[1] = 20. push(30): top = 2, S[2] = 30.</li>
<li>pop(): top ≠ −1; returns S[2] = 30; top = 1. The value 30 is still physically in S[2] but is outside S[0..top].</li></ol>
<p class="ans">Answer: final stack 10, 20 (bottom to top), top = 1; popped 30.</p></div>

<div class="wex"><p class="lab">Worked example 2: a mixed sequence</p>
<p class="q">MAX = 5. push 4, push 7, pop, push 9, push 2, pop, push 6. Which values are popped, and what is the final stack?</p>
<p class="sol">Solution</p>
<ol><li>push 4 → [4], top 0. push 7 → [4 7], top 1.</li>
<li>pop → 7, stack [4], top 0.</li>
<li>push 9 → [4 9]; push 2 → [4 9 2], top 2.</li>
<li>pop → 2, stack [4 9], top 1. push 6 → [4 9 6], top 2.</li></ol>
<p class="ans">Answer: popped 7 and 2; final stack (bottom to top) 4 9 6, top = 2.</p></div>

<div class="wex"><p class="lab">Worked example 3: overflow and underflow</p>
<p class="q">MAX = 3. push 5, push 8, push 1, push 9, then pop four times. Trace top and report every error.</p>
<p class="sol">Solution</p>
<ol><li>push 5, 8, 1: top goes 0, 1, 2. Now top = 2 = MAX − 1, the stack is full.</li>
<li>push 9: top == MAX − 1, so <b>overflow</b>; 9 is not stored, top stays 2.</li>
<li>pop → 1 (top 1), pop → 8 (top 0), pop → 5 (top −1).</li>
<li>Fourth pop: top == −1, so <b>underflow</b>.</li></ol>
<p class="ans">Answer: overflow on push 9; pops give 1, 8, 5; underflow on the fourth pop.</p></div>

<div class="wex"><p class="lab">Worked example 4 (from your class slides): which pop order is impossible?</p>
<p class="q">The numbers 1, 2, 3, 4 are pushed in this order, and pops may happen at any time. Which output sequences are possible: (A) 1 2 3 4, (B) 4 3 2 1, (C) 2 4 3 1, (D) 4 1 2 3?</p>
<p class="sol">Solution</p>
<ol><li>(A) push 1 pop, push 2 pop, push 3 pop, push 4 pop: possible.</li>
<li>(B) push all four, then pop four times: possible.</li>
<li>(C) push 1, push 2, pop (2); push 3, push 4, pop (4), pop (3), pop (1): possible.</li>
<li>(D) To output 4 first, 1, 2, 3 must already be inside with 3 on top. The next pop must give 3, but D wants 1, which is buried: impossible.</li>
<li>Quick test: after any number x is output, all smaller numbers not yet output must come out later in <b>decreasing</b> order. In D, after 4 the rest 1 2 3 is increasing, so it fails.</li></ol>
<p class="ans">Answer: A, B, C possible; D impossible. (Of all 24 orders, exactly 14 are possible.)</p></div>

<div class="steps">
<div class="st"><b>Check 3 1 4 2 step by step.</b> Target output: 3, then 1, then 4, then 2.</div>
<div class="st">Want <b>3</b>: push 1, push 2, push 3; pop gives 3. Stack now [1 2] with 2 on top.</div>
<div class="st">Want <b>1</b>: the top is 2, not 1. We cannot reach 1 without popping 2 first, and pushing 4 only buries it deeper.</div>
<div class="st"><span class="hl-r">Impossible.</span> The rule agrees: after 3 is output, the smaller remaining numbers 1, 2 must come out in decreasing order (2 before 1), but here 1 comes before 2.</div>
</div>

<div class="wex"><p class="lab">Worked example 5 (from your class slides): spot the two bugs</p>
<p class="q">The stack below should hold n = 10 items. Find two bugs.</p>
<pre><code>int n = 10;
int stack[50], top = -1;
void push(int input) {
    if (top &gt; n - 1) printf("stack overflow");
    else stack[++top] = input;
}
void pop() {
    if (top == -1) printf("stack underflow");
    else
        printf("%d", stack[top]);
        top--;
}</code></pre>
<p class="sol">Solution</p>
<ol><li>Bug 1 (off by one): with n = 10 the stack is full at top == 9, but 9 &gt; 9 is false, so an 11th item is accepted (hidden because the array really has 50 slots). Fix: <code>if (top &gt;= n - 1)</code> or <code>top == n - 1</code>.</li>
<li>Bug 2 (missing braces): C ignores indentation. Only the printf belongs to else, so <code>top--</code> runs even on an empty stack, making top −2, −3, ... Fix: <code>else { printf("%d", stack[top]); top--; }</code>.</li>
<li>Test plan that finds both: empty stack, one item, exactly full, one past full.</li></ol>
<p class="ans">Answer: the overflow test is off by one; top-- is outside the else.</p></div>

<h2>7. Going deeper: two stacks in one array</h2>
<p>A classic exam extension. Two stacks share one array A[0..n−1]: stack 1 grows from the left (top1 starts at −1), stack 2 grows from the right (top2 starts at n). Neither overflows until the whole array is used.</p>
<svg viewBox="0 0 600 120" class="fig" role="img" aria-label="Two stacks sharing one array, growing toward each other">
<g font-size="12">
<rect x="40" y="40" width="60" height="32" class="s-blue f-blue" stroke-width="2"/><text x="70" y="61" text-anchor="middle" class="t-blue">a1</text>
<rect x="100" y="40" width="60" height="32" class="s-blue f-blue" stroke-width="2"/><text x="130" y="61" text-anchor="middle" class="t-blue">a2</text>
<rect x="160" y="40" width="60" height="32" class="s-blue f-blue" stroke-width="2"/><text x="190" y="61" text-anchor="middle" class="t-blue">a3</text>
<rect x="220" y="40" width="60" height="32" class="s-gray f-bg" stroke-width="2"/>
<rect x="280" y="40" width="60" height="32" class="s-gray f-bg" stroke-width="2"/>
<rect x="340" y="40" width="60" height="32" class="s-gray f-bg" stroke-width="2"/>
<rect x="400" y="40" width="60" height="32" class="s-green f-green" stroke-width="2"/><text x="430" y="61" text-anchor="middle" class="t-green">b2</text>
<rect x="460" y="40" width="60" height="32" class="s-green f-green" stroke-width="2"/><text x="490" y="61" text-anchor="middle" class="t-green">b1</text>
<text x="190" y="100" text-anchor="middle" class="t-blue">top1 = 2 → grows right</text>
<text x="430" y="100" text-anchor="middle" class="t-green">← grows left, top2 = 6</text>
<text x="70" y="30" text-anchor="middle" class="t-mute">0</text><text x="490" y="30" text-anchor="middle" class="t-mute">n − 1 = 7</text>
</g></svg>
<pre><code>void push1(int x) { if (top1 + 1 == top2) printf("Overflow"); else A[++top1] = x; }
void push2(int x) { if (top1 + 1 == top2) printf("Overflow"); else A[--top2] = x; }
int  pop1()  { if (top1 == -1) { printf("Underflow"); return -1; } return A[top1--]; }
int  pop2()  { if (top2 == n)  { printf("Underflow"); return -1; } return A[top2++]; }</code></pre>
<p>Overflow happens only when <b>top1 + 1 == top2</b>, i.e. the array is completely full. Splitting the array into two fixed halves would waste space when one stack is small and the other large.</p>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Testing overflow with <code>top == MAX</code>: the last valid index is MAX − 1.</li>
<li>Writing <code>st[top++] = x</code> with top starting at −1: that writes to st[−1]. With top = −1 you need pre-increment <code>st[++top]</code>.</li>
<li>Thinking pop erases the value from memory: it only moves top.</li>
<li>Saying "peek removes the top": peek only reads.</li>
<li>Calling overflow an ADT error: in the ADT, only pop/peek on an empty stack is an error; overflow is a limit of the array implementation (a linked stack never fills, says Weiss).</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">LIFO</div><div class="bk">Last In, First Out: the most recently pushed element is popped first.</div></div>
<div class="flip"><div class="fr">Empty / full tests</div><div class="bk">Empty: top == −1. Full: top == MAX − 1.</div></div>
<div class="flip"><div class="fr">Push in one line</div><div class="bk">st[++top] = x (check overflow first).</div></div>
<div class="flip"><div class="fr">Pop in one line</div><div class="bk">return st[top--] (check underflow first).</div></div>
<div class="flip"><div class="fr">Number of items</div><div class="bk">top + 1.</div></div>
<div class="flip"><div class="fr">Time of push, pop, peek</div><div class="bk">O(1) each: only the top is touched.</div></div>
<div class="flip"><div class="fr">Overflow vs underflow</div><div class="bk">Overflow: push on a full stack. Underflow: pop or peek on an empty stack.</div></div>
<div class="flip"><div class="fr">Two stacks in one array</div><div class="bk">Grow from opposite ends; overflow only when top1 + 1 == top2.</div></div>
<div class="flip"><div class="fr">Possible pop orders of 1..4</div><div class="bk">14 of the 24 permutations (Catalan number $C_4$).</div></div>
</div>
`,
  quiz: [
    {q: 'A stack follows', o: ['FIFO', 'LIFO', 'random order', 'priority order'], a: 1, w: 'Last in, first out: insertion and deletion both happen at the top.'},
    {q: 'In an array stack of size MAXSIZE, the overflow test in push is', o: ['top == MAXSIZE', 'top == MAXSIZE − 1', 'top == −1', 'top == 0'], a: 1, w: 'Indexes run 0 to MAXSIZE − 1, so the stack is full when top is the last index.'},
    {q: 'After create(), top equals', o: ['0', '−1', 'MAXSIZE', 'MAXSIZE − 1'], a: 1, w: '−1 is an index that cannot exist, meaning there is no top element.'},
    {q: 'Which operation returns the top element without removing it?', o: ['pop', 'push', 'peek', 'status'], a: 2, w: 'Peek only reads st[top].'},
    {q: 'MAX = 5. Push 1, 2, 3, 4, 5, 6 in order. What happens?', o: ['all six are stored', 'overflow once, on 6', 'underflow once', 'overflow on 5 and 6'], a: 1, w: 'After five pushes top = 4 = MAX − 1; the sixth push overflows.'},
    {q: 'Push 1, 2, 3, pop, push 4. The top element is', o: ['3', '4', '2', '1'], a: 1, w: 'Stack goes [1] → [1 2] → [1 2 3] → [1 2] → [1 2 4].'},
    {q: 'With top = −1 initially, which push statement is correct?', o: ['st[top++] = x', 'st[++top] = x', 'st[top] = x; top--', 'st[top--] = x'], a: 1, w: 'Pre-increment moves top to 0 first and then stores; post-increment would write to st[−1].'},
    {q: 'Push 1, 2, 3, 4 in order with pops allowed at any time. Which output is impossible?', o: ['2 4 3 1', '4 3 2 1', '4 1 2 3', '1 2 3 4'], a: 2, w: 'After 4 is popped, 3 is on top, so 1 cannot come out next.'},
    {q: 'Which output of 1, 2, 3, 4 (pushed in order) is possible?', o: ['3 1 4 2', '4 2 3 1', '1 4 2 3', '3 2 4 1'], a: 3, w: 'push 1 2 3, pop 3, pop 2, push 4, pop 4, pop 1. The other three break the decreasing-order rule.'},
    {q: 'The number of elements in an array stack equals', o: ['top', 'top + 1', 'top − 1', 'MAX − top'], a: 1, w: 'Elements occupy st[0] ... st[top], which is top + 1 positions.'},
    {q: 'After a pop, the popped value in the array', o: ['is set to 0', 'is still there but outside st[0..top]', 'is moved to index 0', 'causes overflow'], a: 1, w: 'Pop only decrements top; the next push overwrites the stale value.'},
    {q: 'Two stacks share A[0..n−1], stack 1 growing from 0 and stack 2 from n−1. Overflow occurs when', o: ['top1 == n/2', 'top1 + 1 == top2', 'top2 == 0', 'top1 == top2 + 1'], a: 1, w: 'Only when the two tops meet is the whole array full.'},
    {q: 'Spot the error: "if (top &gt; n − 1) overflow" for a stack of n items', o: ['correct', 'accepts one extra element: should be top &gt;= n − 1', 'rejects the last valid push', 'causes underflow'], a: 1, w: 'At top = n − 1 the stack is full but n − 1 &gt; n − 1 is false, so one more push is allowed.'},
    {q: 'The time for push and pop on an array stack holding n items is', o: ['O(n)', 'O(log n)', 'O(1)', 'O(n²)'], a: 2, w: 'Only the top is accessed; no shifting or searching.'},
    {q: 'A pop on an empty stack is called', o: ['overflow', 'underflow', 'segmentation', 'collision'], a: 1, w: 'Underflow: there is nothing to remove (top == −1).'}
  ],
  exam: [
    {q: 'Define a stack. Write algorithms for PUSH and POP on an array-based stack, clearly showing the overflow and underflow conditions. (5 marks)', m: 5, ans: String.raw`<p><b>Definition (1 mark).</b> A stack is an ordered list of homogeneous elements in which insertion (push) and deletion (pop) happen at one end, the top; it follows LIFO.</p>
<p><b>PUSH (2 marks).</b> Step 1: IF TOP = MAX − 1 THEN print "OVERFLOW" and stop. Step 2: TOP ← TOP + 1. Step 3: STACK[TOP] ← VAL. Step 4: END.</p>
<p><b>POP (2 marks).</b> Step 1: IF TOP = −1 THEN print "UNDERFLOW" and stop. Step 2: VAL ← STACK[TOP]. Step 3: TOP ← TOP − 1. Step 4: return VAL.</p>
<p>Initially TOP = −1. Both operations are O(1).</p>`},
    {q: 'Write a menu-driven C program to implement a stack using an array with push, pop, peek and display operations. (10 marks)', m: 10, ans: String.raw`<pre><code>#include &lt;stdio.h&gt;
#define MAX 5
int st[MAX], top = -1;
void push(int x) {
    if (top == MAX - 1) { printf("Stack overflow\n"); return; }
    st[++top] = x;
}
int pop() {
    if (top == -1) { printf("Stack underflow\n"); return -1; }
    return st[top--];
}
int peek() {
    if (top == -1) { printf("Stack is empty\n"); return -1; }
    return st[top];
}
void display() {
    if (top == -1) { printf("Stack is empty\n"); return; }
    for (int i = top; i &gt;= 0; i--) printf("%d ", st[i]);
    printf("\n");
}
int main() {
    int ch, x;
    do {
        printf("1.Push 2.Pop 3.Peek 4.Display 5.Exit: ");
        scanf("%d", &amp;ch);
        switch (ch) {
            case 1: scanf("%d", &amp;x); push(x); break;
            case 2: x = pop(); if (x != -1) printf("Popped %d\n", x); break;
            case 3: x = peek(); if (x != -1) printf("Top %d\n", x); break;
            case 4: display(); break;
        }
    } while (ch != 5);
    return 0;
}</code></pre>
<p>Marking: declarations and top = −1 (1), push with overflow (2), pop with underflow (2), peek (1), display (1), menu loop (2), sample run (1). Sample: 1 10, 1 20, 4 prints "20 10", 2 prints "Popped 20".</p>`},
    {q: 'MAX = 4. Show the contents of the stack and the value of top after each operation: push(15), push(25), pop(), push(35), push(45), push(55), push(65), pop(), pop(), pop(), pop(), pop(). Point out every overflow and underflow. (6 marks)', m: 6, ans: String.raw`<div class="tw"><table><tr><th>Operation</th><th>Stack (bottom → top)</th><th>top</th><th>Note</th></tr>
<tr><td>push(15)</td><td>15</td><td>0</td><td></td></tr>
<tr><td>push(25)</td><td>15 25</td><td>1</td><td></td></tr>
<tr><td>pop()</td><td>15</td><td>0</td><td>returns 25</td></tr>
<tr><td>push(35)</td><td>15 35</td><td>1</td><td></td></tr>
<tr><td>push(45)</td><td>15 35 45</td><td>2</td><td></td></tr>
<tr><td>push(55)</td><td>15 35 45 55</td><td>3</td><td>now full (top = MAX − 1)</td></tr>
<tr><td>push(65)</td><td>15 35 45 55</td><td>3</td><td class="r">OVERFLOW, 65 not stored</td></tr>
<tr><td>pop()</td><td>15 35 45</td><td>2</td><td>returns 55</td></tr>
<tr><td>pop()</td><td>15 35</td><td>1</td><td>returns 45</td></tr>
<tr><td>pop()</td><td>15</td><td>0</td><td>returns 35</td></tr>
<tr><td>pop()</td><td>empty</td><td>−1</td><td>returns 15</td></tr>
<tr><td>pop()</td><td>empty</td><td>−1</td><td class="r">UNDERFLOW</td></tr></table></div>`},
    {q: 'The elements 1, 2, 3, 4, 5 are pushed onto a stack in this order, and pops can be done at any time. Which of these output sequences are possible? Justify each: (i) 3 2 5 4 1 (ii) 5 3 4 2 1 (iii) 1 2 3 4 5 (iv) 4 5 2 3 1. (6 marks)', m: 6, ans: String.raw`<p>(i) <b>Possible.</b> push 1 2 3, pop 3, pop 2, push 4 5, pop 5, pop 4, pop 1.</p>
<p>(ii) <b>Impossible.</b> To output 5 first, 1 2 3 4 are all inside with 4 on top; the next pop must give 4, not 3.</p>
<p>(iii) <b>Possible.</b> push and pop each number immediately.</p>
<p>(iv) <b>Impossible.</b> push 1 2 3 4, pop 4; push 5, pop 5; now 3 is on top, so 2 cannot come out before 3.</p>
<p>Rule used: after a number x is output, all smaller numbers not yet output must come out in decreasing order. 1.5 marks each.</p>`},
    {q: 'Explain how two stacks can be implemented in a single array so that neither overflows unless the whole array is full. Write push and pop for both stacks. (5 marks)', m: 5, ans: String.raw`<p><b>Idea (2 marks).</b> Stack 1 starts at the left end (top1 = −1) and grows right; stack 2 starts at the right end (top2 = n) and grows left. Free space is the gap between them, shared by both. Overflow happens only when top1 + 1 == top2.</p>
<pre><code>void push1(int x) { if (top1 + 1 == top2) printf("Overflow"); else A[++top1] = x; }
void push2(int x) { if (top1 + 1 == top2) printf("Overflow"); else A[--top2] = x; }
int pop1() { if (top1 == -1) { printf("Underflow"); return -1; } return A[top1--]; }
int pop2() { if (top2 == n)  { printf("Underflow"); return -1; } return A[top2++]; }</code></pre>
<p>(3 marks for the four functions.) Dividing the array into two fixed halves would waste space whenever one stack is much larger than the other.</p>`},
    {q: 'Find and correct two bugs in a stack routine where push tests "if (top &gt; n − 1)" and pop is written as "else printf(...); top--;" without braces. Explain what goes wrong in each case. (4 marks)', m: 4, ans: String.raw`<p><b>Bug 1 (2 marks).</b> For n items the stack is full at top = n − 1, but n − 1 &gt; n − 1 is false, so one extra element is pushed beyond the intended size. Correct: <code>if (top == n - 1)</code> (or <code>&gt;=</code>).</p>
<p><b>Bug 2 (2 marks).</b> Without braces only the printf is in the else, so <code>top--</code> runs even when the stack is empty, making top −2, −3, ... and corrupting later pushes. Correct: <code>else { printf("%d", stack[top]); top--; }</code>.</p>`},
    {q: 'List the applications of the stack data structure given in your slides and explain any two briefly. (5 marks)', m: 5, ans: String.raw`<p><b>Applications (2 marks):</b> evaluating expressions; infix to postfix/prefix conversion; parenthesis matching and backtracking; conversion between notations; function calls (storing activation records) and recursion; reversing data or strings; Towers of Hanoi; undo/redo.</p>
<p><b>Two explained (3 marks):</b> (1) <i>Function calls:</i> each call pushes an activation record (parameters, locals, return address); return pops it, so the most recent call finishes first. (2) <i>Reversing a string:</i> push "STACK" letter by letter, then pop all to get "KCATS"; O(n) time.</p>`}
  ],
  init: function (root) {
    var selMax = root.querySelector('[data-x=max]'), inp = root.querySelector('[data-x=val]');
    var fig = root.querySelector('[data-x=fig]'), out = root.querySelector('[data-x=out]'), logEl = root.querySelector('[data-x=log]');
    var MAX = 5, top = -1, mem = [], log = [];
    function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
    function draw() {
      var cw = 34, h = MAX * cw + 20, s = '<svg viewBox="0 0 320 ' + h + '" class="fig" role="img" aria-label="Array stack">';
      for (var i = 0; i < MAX; i++) {
        var y = h - 10 - (i + 1) * cw, cls = i < top ? 's-blue f-blue' : (i === top ? 's-amber f-amber' : 's-gray f-bg');
        s += '<rect x="110" y="' + y + '" width="100" height="' + (cw - 4) + '" rx="4" class="' + cls + '" stroke-width="2"/>';
        s += '<text x="100" y="' + (y + 20) + '" text-anchor="end" font-size="12" class="t-mute">st[' + i + ']</text>';
        if (mem[i] !== undefined) s += '<text x="160" y="' + (y + 20) + '" text-anchor="middle" font-size="13" class="' + (i <= top ? (i === top ? 't-amber' : 't-blue') : 't-mute') + '">' + esc(mem[i]) + (i > top ? ' (stale)' : '') + '</text>';
        if (i === top) s += '<text x="218" y="' + (y + 20) + '" font-size="12" class="t-amber">&#8592; top = ' + top + '</text>';
        if (i === MAX - 1) s += '<text x="218" y="' + (y + (i === top ? 34 : 20)) + '" font-size="11" class="t-mute">MAX − 1</text>';
      }
      if (top === -1) s += '<text x="218" y="' + (h - 4) + '" font-size="12" class="t-amber">top = −1 (empty)</text>';
      fig.innerHTML = s + '</svg>';
      out.innerHTML = 'top = ' + top + ' · items = ' + (top + 1) + ' · isEmpty = ' + (top === -1) + ' · isFull = ' + (top === MAX - 1);
      logEl.innerHTML = log.length ? log.slice(-8).join('<br>') : 'create(): top = −1';
    }
    function add(t, c) { log.push('<span class="tag ' + c + '">' + t + '</span>'); }
    function reset() { MAX = parseInt(selMax.value, 10) || 5; top = -1; mem = []; log = []; draw(); }
    root.querySelector('[data-x=push]').addEventListener('click', function () {
      var v = String(inp.value || '').trim(); if (!v) v = String(Math.floor(Math.random() * 90) + 10);
      v = v.slice(0, 6);
      if (top === MAX - 1) add('push(' + esc(v) + '): OVERFLOW, top = MAX − 1 = ' + top, 'red');
      else { top++; mem[top] = v; add('push(' + esc(v) + '): top → ' + top + ', st[' + top + '] = ' + esc(v), 'green'); }
      inp.value = ''; draw();
    });
    root.querySelector('[data-x=pop]').addEventListener('click', function () {
      if (top === -1) add('pop(): UNDERFLOW, top = −1', 'red');
      else { add('pop(): returns ' + esc(mem[top]) + ', top → ' + (top - 1), 'blue'); top--; }
      draw();
    });
    root.querySelector('[data-x=peek]').addEventListener('click', function () {
      if (top === -1) add('peek(): stack is empty', 'amber'); else add('peek(): ' + esc(mem[top]) + ' (top unchanged)', 'purple');
      draw();
    });
    root.querySelector('[data-x=reset]').addEventListener('click', reset);
    selMax.addEventListener('change', reset);
    reset();
  }
});
COURSE.lessons.push({
  id: 'm1-3',
  mod: 1,
  title: 'Applications of stack: balanced symbols, reversal and more',
  min: 35,
  hy: true,
  html: String.raw`
<p class="lead">Whenever the thing you opened last must be closed (or undone, or returned to) first, a stack is the right tool. This lesson covers the bracket checker from your lab list, string reversal, base conversion, undo/redo and backtracking. Expressions and recursion get lessons of their own.</p>

<h2>1. Where stacks are used (your slides)</h2>
<div class="cards">
<div class="card2 blue"><b>Expressions</b>Evaluating expressions with operands and operators; converting infix to postfix or prefix.</div>
<div class="card2 green"><b>Parentheses</b>Checking that brackets are nested and matched; used by every compiler.</div>
<div class="card2 amber"><b>Function calls</b>Storing activation records and deleting them after return; recursion.</div>
<div class="card2 purple"><b>Reversing</b>Reversing any set of data or a string.</div>
<div class="card2 teal"><b>Backtracking</b>Maze solving, N-queens, undo/redo, browser back button.</div>
<div class="card2 pink"><b>Towers of Hanoi</b>The recursive solution runs on the call stack.</div>
</div>
<p>Faculty notes add: balancing of symbols, infix to postfix/prefix, undo/redo, and the Java Virtual Machine (a stack machine: every instruction pops its operands and pushes its result).</p>

<h2>2. Nested parentheses check</h2>
<div class="box def"><p class="t">Two conditions (your class slides)</p>
<p>The parentheses in an expression are correct when</p>
<ol><li>there are an <b>equal number</b> of left and right parentheses, and</li>
<li>every right parenthesis is <b>preceded by a matching</b> left parenthesis.</li></ol>
<p><code>((A+B)</code> violates condition 1 (two opens, one close). <code>)A+B(-C</code> violates condition 2 (a close comes before any open).</p></div>

<h3>Method 1: parenthesis count (nesting depth), for one kind of bracket</h3>
<p>Scan left to right with a counter: +1 for "(", −1 for ")". The expression is valid if the count <b>never goes below 0</b> (condition 2) and <b>ends at 0</b> (condition 1). The largest count reached is the <b>nesting depth</b>.</p>
<div class="tw"><table>
<tr><th class="l">Expression</th><th>Counts after each bracket</th><th>Verdict</th></tr>
<tr><td class="l"><code>((A+B)*C-(D-E))</code></td><td>1 2 1 2 1 0</td><td class="g">valid, depth 2</td></tr>
<tr><td class="l"><code>((A+B)</code></td><td>1 2 1</td><td class="r">ends at 1: condition 1 fails</td></tr>
<tr><td class="l"><code>)A+B(-C</code></td><td>−1 ...</td><td class="r">goes negative: condition 2 fails</td></tr>
</table></div>
<p>A counter cannot tell <code>[(])</code> is wrong, because it does not remember <i>which</i> kind of bracket is open. For several kinds of bracket we need a stack.</p>

<h3>Method 2: the stack algorithm (lab experiment 2)</h3>
<div class="box formula"><p class="t">Algorithm BALANCE(expr)</p>
<ol><li>Create an empty stack.</li>
<li>Scan each character c from left to right:
<ul><li>if c is an opener ( [ {: <b>push</b> c;</li>
<li>if c is a closer ) ] }: if the stack is empty, report <b>unbalanced</b> (an extra closer); otherwise <b>pop</b>, and if the popped opener does not match c, report <b>unbalanced</b> (mismatch);</li>
<li>any other character: ignore.</li></ul></li>
<li>At the end: stack empty → <b>balanced</b>; otherwise <b>unbalanced</b> (unclosed openers).</li></ol>
<p>One pass, O(n) time, O(n) extra space in the worst case (all openers).</p></div>

<svg viewBox="0 0 600 170" class="fig" role="img" aria-label="Stack snapshots while checking {a[b(c)d]e}">
<g font-size="12">
<text x="300" y="16" text-anchor="middle" class="t-mute">checking  { a [ b ( c ) d ] e }   (stack shown bottom to top)</text>
<text x="45" y="160" text-anchor="middle" class="t-mute">after {</text>
<rect x="25" y="110" width="40" height="26" rx="3" class="s-blue f-blue" stroke-width="2"/><text x="45" y="128" text-anchor="middle" class="t-blue">{</text>
<text x="135" y="160" text-anchor="middle" class="t-mute">after [</text>
<rect x="115" y="110" width="40" height="26" rx="3" class="s-blue f-blue" stroke-width="2"/><text x="135" y="128" text-anchor="middle" class="t-blue">{</text>
<rect x="115" y="84" width="40" height="26" rx="3" class="s-blue f-blue" stroke-width="2"/><text x="135" y="102" text-anchor="middle" class="t-blue">[</text>
<text x="225" y="160" text-anchor="middle" class="t-mute">after (</text>
<rect x="205" y="110" width="40" height="26" rx="3" class="s-blue f-blue" stroke-width="2"/><text x="225" y="128" text-anchor="middle" class="t-blue">{</text>
<rect x="205" y="84" width="40" height="26" rx="3" class="s-blue f-blue" stroke-width="2"/><text x="225" y="102" text-anchor="middle" class="t-blue">[</text>
<rect x="205" y="58" width="40" height="26" rx="3" class="s-amber f-amber" stroke-width="2"/><text x="225" y="76" text-anchor="middle" class="t-amber">(</text>
<text x="330" y="160" text-anchor="middle" class="t-mute">) pops ( ✓</text>
<rect x="310" y="110" width="40" height="26" rx="3" class="s-blue f-blue" stroke-width="2"/><text x="330" y="128" text-anchor="middle" class="t-blue">{</text>
<rect x="310" y="84" width="40" height="26" rx="3" class="s-blue f-blue" stroke-width="2"/><text x="330" y="102" text-anchor="middle" class="t-blue">[</text>
<rect x="310" y="40" width="40" height="26" rx="3" class="s-green f-green" stroke-width="2" stroke-dasharray="4 3"/><text x="330" y="58" text-anchor="middle" class="t-green">(</text>
<text x="435" y="160" text-anchor="middle" class="t-mute">] pops [ ✓</text>
<rect x="415" y="110" width="40" height="26" rx="3" class="s-blue f-blue" stroke-width="2"/><text x="435" y="128" text-anchor="middle" class="t-blue">{</text>
<rect x="415" y="66" width="40" height="26" rx="3" class="s-green f-green" stroke-width="2" stroke-dasharray="4 3"/><text x="435" y="84" text-anchor="middle" class="t-green">[</text>
<text x="545" y="160" text-anchor="middle" class="t-mute">} pops { → empty</text>
<rect x="525" y="92" width="40" height="26" rx="3" class="s-green f-green" stroke-width="2" stroke-dasharray="4 3"/><text x="545" y="110" text-anchor="middle" class="t-green">{</text>
<text x="545" y="136" text-anchor="middle" class="t-green">balanced</text>
</g></svg>

<pre><code>#include &lt;stdio.h&gt;
#define MAX 100
char st[MAX]; int top = -1;
void push(char c) { st[++top] = c; }
char pop()        { return st[top--]; }
int match(char open, char close) {
    return (open == '(' &amp;&amp; close == ')') ||
           (open == '[' &amp;&amp; close == ']') ||
           (open == '{' &amp;&amp; close == '}');
}
int balanced(char *s) {
    for (int i = 0; s[i] != '\0'; i++) {
        char c = s[i];
        if (c == '(' || c == '[' || c == '{') push(c);
        else if (c == ')' || c == ']' || c == '}') {
            if (top == -1) return 0;            /* closer with nothing open */
            if (!match(pop(), c)) return 0;     /* wrong kind of bracket    */
        }
    }
    return top == -1;                           /* anything left unclosed?  */
}
int main() {
    char s[MAX];
    scanf("%99s", s);
    printf(balanced(s) ? "Balanced\n" : "Not balanced\n");
    return 0;
}</code></pre>

<div class="tool"><p class="tt">Bracket checker <span>shows the stack after every character</span></p>
<div class="row"><input data-x="in" size="30" value="{a[b(c)d]e}">
<select data-x="ex"><option value="">examples...</option><option>abc{defg{ijk}{l{mn}}op}qr</option><option>abc{def}}{ghij{kl}m</option><option>[(])</option><option>((A+B)</option><option>)A+B(-C</option><option>{[()()]}</option></select>
<button type="button" class="btn p" data-x="go">Check</button></div>
<div class="out" data-x="verdict"></div>
<div class="tw" data-x="tab"></div>
</div>

<h2>3. Worked examples on brackets</h2>
<div class="wex"><p class="lab">Worked example 1 (from your class slides): balanced braces</p>
<p class="q">Is <code>abc{defg{ijk}{l{mn}}op}qr</code> balanced?</p>
<p class="sol">Solution</p>
<ol><li>{ push → [ { ]. Letters ignored. { push → [ { { ].</li>
<li>} pops { → [ { ]. { push → [ { { ]. { push → [ { { { ].</li>
<li>} pops { → [ { { ]. } pops { → [ { ]. } pops { → [ ].</li>
<li>End of string with an empty stack, and no closer ever met an empty stack.</li></ol>
<p class="ans">Answer: balanced.</p></div>

<div class="wex"><p class="lab">Worked example 2 (from your class slides): unbalanced braces</p>
<p class="q">Is <code>abc{def}}{ghij{kl}m</code> balanced?</p>
<p class="sol">Solution</p>
<ol><li>{ push → [ { ]. } pops → [ ].</li>
<li>The next } arrives with an <b>empty</b> stack: this closer has no matching opener.</li>
<li>Even if we continued, the final { ... { would leave one { unclosed.</li></ol>
<p class="ans">Answer: not balanced (an extra } at position 9 violates condition 2).</p></div>

<div class="wex"><p class="lab">Worked example 3: wrong kind of bracket</p>
<p class="q">Check <code>[(])</code> with the counter method and with the stack method.</p>
<p class="sol">Solution</p>
<ol><li>Counter (all brackets as one kind): 1, 2, 1, 0. Never negative, ends at 0, so the counter wrongly says "valid".</li>
<li>Stack: [ push, ( push. Then ] arrives: pop gives (, which does not match ]. Report mismatch.</li></ol>
<p class="ans">Answer: unbalanced; only the stack method detects it.</p></div>

<div class="wex"><p class="lab">Worked example 4: which condition fails?</p>
<p class="q">For each, say balanced or not and which condition fails: (a) <code>(a+b))*(c</code> (b) <code>((a*b)+(c</code> (c) <code>{x+[y*(z-1)]}</code></p>
<p class="sol">Solution</p>
<ol><li>(a) counts 1, 0, −1: goes negative at the second ), so condition 2 fails (a close with no open).</li>
<li>(b) counts 1, 2, 1, 2: ends at 2, so condition 1 fails; the stack holds ( ( at the end.</li>
<li>(c) stack { [ ( then ) pops (, ] pops [, } pops {: empty at the end.</li></ol>
<p class="ans">Answer: (a) not balanced, condition 2; (b) not balanced, condition 1; (c) balanced.</p></div>

<h2>4. Reversing data with a stack</h2>
<p>Push every element, then pop every element: they come out in reverse order. This is LIFO used directly.</p>
<svg viewBox="0 0 600 120" class="fig" role="img" aria-label="Reversing STACK: push S T A C K, pop K C A T S">
<g font-size="13">
<text x="20" y="30" class="t-blue">push:</text>
<rect x="70" y="14" width="30" height="24" rx="3" class="s-blue f-blue"/><text x="85" y="31" text-anchor="middle" class="t-blue">S</text>
<rect x="105" y="14" width="30" height="24" rx="3" class="s-blue f-blue"/><text x="120" y="31" text-anchor="middle" class="t-blue">T</text>
<rect x="140" y="14" width="30" height="24" rx="3" class="s-blue f-blue"/><text x="155" y="31" text-anchor="middle" class="t-blue">A</text>
<rect x="175" y="14" width="30" height="24" rx="3" class="s-blue f-blue"/><text x="190" y="31" text-anchor="middle" class="t-blue">C</text>
<rect x="210" y="14" width="30" height="24" rx="3" class="s-blue f-blue"/><text x="225" y="31" text-anchor="middle" class="t-blue">K</text>
<line x1="260" y1="26" x2="320" y2="60" stroke="currentColor" stroke-width="2"/><polygon points="316,54 324,63 313,62" fill="currentColor"/>
<rect x="330" y="50" width="60" height="60" rx="4" class="s-amber f-amber" stroke-width="2"/><text x="360" y="77" text-anchor="middle" class="t-amber">stack</text><text x="360" y="95" text-anchor="middle" font-size="11" class="t-amber">K on top</text>
<line x1="395" y1="80" x2="440" y2="80" stroke="currentColor" stroke-width="2"/><polygon points="436,75 444,80 436,85" fill="currentColor"/>
<text x="450" y="70" class="t-green">pop:</text>
<text x="450" y="95" class="t-green" font-size="16">K C A T S</text>
</g></svg>
<pre><code>void reverse(char *s) {
    int n = strlen(s);
    for (int i = 0; i &lt; n; i++) push(s[i]);    /* S T A C K       */
    for (int i = 0; i &lt; n; i++) s[i] = pop();  /* K C A T S       */
}</code></pre>
<p>Time O(n), extra space O(n). The same idea checks a <b>palindrome</b>: reverse and compare ("MADAM" reversed is "MADAM").</p>

<div class="wex"><p class="lab">Worked example 5: decimal to binary with a stack</p>
<p class="q">Convert 25 and 156 to binary using a stack.</p>
<p class="sol">Solution</p>
<ol><li>Divide by 2 repeatedly and <b>push</b> each remainder; the remainders come out lowest bit first, so the stack reverses them.</li>
<li>25: 25 % 2 = 1 (push 1), 12 % 2 = 0, 6 % 2 = 0, 3 % 2 = 1, 1 % 2 = 1. Pushed 1 0 0 1 1; popped 1 1 0 0 1.</li>
<li>156: remainders 0, 0, 1, 1, 1, 0, 0, 1 (from 156, 78, 39, 19, 9, 4, 2, 1). Popped: 1 0 0 1 1 1 0 0.</li>
<li>Check: 128 + 16 + 8 + 4 = 156.</li></ol>
<p class="ans">Answer: 25 = 11001, 156 = 10011100.</p></div>

<h2>5. Undo/redo, browser history and backtracking</h2>
<div class="cards">
<div class="card2 blue"><b>Undo / redo (two stacks)</b>Every action is pushed on the <b>undo</b> stack. Undo pops it and pushes it on the <b>redo</b> stack. Redo pops from redo and pushes back on undo. A new action clears the redo stack.</div>
<div class="card2 green"><b>Browser back / forward</b>Visiting a page pushes the current page on the <b>back</b> stack. Back pops it (pushing the current page on <b>forward</b>); Forward does the reverse.</div>
<div class="card2 amber"><b>Backtracking (maze)</b>At each junction push the choice made. At a dead end pop to the last junction and try the next choice. The stack always holds the current path.</div>
</div>

<div class="wex"><p class="lab">Worked example 6: undo/redo trace</p>
<p class="q">A text editor does: type A, type B, type C, undo, undo, redo, type D. Show both stacks after each step and the final text.</p>
<p class="sol">Solution</p>
<ol><li>type A, B, C: undo = [A B C], redo = [ ], text "ABC".</li>
<li>undo: pop C → redo = [C], undo = [A B], text "AB". undo: pop B → redo = [C B], undo = [A], text "A".</li>
<li>redo: pop B from redo → undo = [A B], redo = [C], text "AB".</li>
<li>type D: push D → undo = [A B D]; a new action clears redo → redo = [ ].</li></ol>
<p class="ans">Answer: text "ABD"; C can no longer be redone.</p></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Forgetting the final "stack empty?" test: <code>((a)</code> passes every closer check but leaves ( on the stack.</li>
<li>Popping without testing for an empty stack: <code>a)</code> then pops from an empty stack (underflow).</li>
<li>Using a single counter for several bracket types: it misses <code>[(])</code>.</li>
<li>Pushing the closers instead of the openers.</li>
<li>In decimal to binary, printing remainders in the order produced: that gives the bits reversed. The stack fixes the order.</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Two conditions for correct parentheses</div><div class="bk">(1) Equal numbers of ( and ). (2) Every ) is preceded by a matching (.</div></div>
<div class="flip"><div class="fr">Three ways a bracket check fails</div><div class="bk">Closer with an empty stack; popped opener of the wrong kind; stack not empty at the end.</div></div>
<div class="flip"><div class="fr">Why a counter is not enough</div><div class="bk">It cannot distinguish bracket kinds: [(]) gives counts 1 2 1 0 but is wrong.</div></div>
<div class="flip"><div class="fr">Nesting depth</div><div class="bk">The maximum value the parenthesis counter reaches (or the maximum stack size).</div></div>
<div class="flip"><div class="fr">Reverse "DATA" with a stack</div><div class="bk">Push D A T A, pop A T A D.</div></div>
<div class="flip"><div class="fr">Decimal to binary</div><div class="bk">Push n % 2 while n &gt; 0, n = n / 2; then pop everything.</div></div>
<div class="flip"><div class="fr">Undo/redo</div><div class="bk">Two stacks; a new action empties the redo stack.</div></div>
<div class="flip"><div class="fr">Time of the bracket checker</div><div class="bk">O(n), one left-to-right pass.</div></div>
</div>
`,
  quiz: [
    {q: '((A+B) violates which condition of correct parentheses?', o: ['equal number of ( and )', 'every ) is preceded by a matching (', 'both conditions', 'neither'], a: 0, w: 'Two ( but only one ): the counts are unequal. Every ) does have an earlier (.'},
    {q: ')A+B(-C violates which condition?', o: ['equal number of ( and )', 'every ) is preceded by a matching (', 'neither', 'it is balanced'], a: 1, w: 'The counts are equal (one each), but the ) comes before any (.'},
    {q: 'Which string does the single-counter method wrongly accept?', o: ['(()', '[(])', '())', ')('], a: 1, w: 'The counter sees 1, 2, 1, 0 and accepts it; only a stack notices that ] meets (.'},
    {q: 'In the stack bracket checker, what is pushed?', o: ['closing brackets', 'opening brackets', 'operands', 'all characters'], a: 1, w: 'Openers are pushed; each closer pops and checks the most recent opener.'},
    {q: 'The checker reads ] and the stack is empty. The verdict is', o: ['balanced so far', 'unbalanced: closer without an opener', 'push ] and continue', 'overflow'], a: 1, w: 'A closer that finds an empty stack has no matching opener (condition 2).'},
    {q: 'After scanning the whole string, the stack holds { (. The expression is', o: ['balanced', 'unbalanced: two openers were never closed', 'balanced with depth 2', 'unbalanced: extra closer'], a: 1, w: 'A non-empty stack at the end means unclosed openers (condition 1).'},
    {q: 'The nesting depth of ((A+B)*C-(D-E)) is', o: ['1', '2', '3', '4'], a: 1, w: 'Counts after each bracket: 1 2 1 2 1 0; the maximum is 2.'},
    {q: 'Time complexity of checking balanced symbols in a string of length n with a stack', o: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], a: 2, w: 'One left-to-right pass with O(1) work per character.'},
    {q: 'Push the letters of "LEVEL" and pop them all. The output is', o: ['LEVEL', 'LEVLE', 'ELVEL', 'LEEVL'], a: 0, w: 'Popping reverses the string; LEVEL is a palindrome, so it reads the same.'},
    {q: 'Converting 13 to binary with a stack: remainders pushed in order are', o: ['1 1 0 1', '1 0 1 1', '0 1 1 1', '1 1 1 0'], a: 1, w: '13%2=1, 6%2=0, 3%2=1, 1%2=1: pushed 1 0 1 1, popped 1 1 0 1 = 13.'},
    {q: 'Editor actions: type X, type Y, undo, type Z. What is on the redo stack now?', o: ['Y', 'Z', 'nothing', 'X Y'], a: 2, w: 'Undo moved Y to redo, but the new action Z clears the redo stack.'},
    {q: 'Which data structure keeps the current path while solving a maze by backtracking?', o: ['queue', 'stack', 'priority queue', 'array of fixed size 2'], a: 1, w: 'Each choice is pushed; at a dead end you pop back to the last junction (LIFO).'},
    {q: 'Which of these is balanced?', o: ['{[}]', '([)]', '{[()()]}', '(()'], a: 2, w: 'In {[()()]} every closer meets its own kind on top, and the stack ends empty.'}
  ],
  exam: [
    {q: 'State the two conditions for correctly nested parentheses. Using a stack, write an algorithm to check whether an expression containing ( ), [ ] and { } is balanced. Trace it for {a+[b*(c-d)]/e} and for [(a+b])}. (10 marks)', m: 10, ans: String.raw`<p><b>Conditions (2 marks).</b> (1) Equal numbers of left and right brackets. (2) Every right bracket is preceded by a matching left bracket of the same kind.</p>
<p><b>Algorithm (4 marks).</b> Create an empty stack. For each character c: if c is an opener, push it; if c is a closer, then if the stack is empty report unbalanced, else pop and report unbalanced if the popped opener does not match c; ignore other characters. At the end, report balanced if the stack is empty, else unbalanced.</p>
<p><b>Trace 1 (2 marks).</b> { push [{]; [ push [{ []; ( push [{ [ (]; ) pops ( ✓; ] pops [ ✓; } pops { ✓; end, stack empty → <b>balanced</b>.</p>
<p><b>Trace 2 (2 marks).</b> [ push; ( push; ] arrives, pop gives ( which does not match ] → <b>unbalanced</b> (mismatch). (Even the final ) and } would fail.)</p>`},
    {q: 'Explain the parenthesis-count (nesting depth) method of checking parentheses. Why does it fail for expressions with more than one kind of bracket? Illustrate with an example. (5 marks)', m: 5, ans: String.raw`<p><b>Method (2 marks).</b> Scan left to right keeping a counter: add 1 for (, subtract 1 for ). The expression is valid if the counter never becomes negative (condition 2) and is 0 at the end (condition 1). The maximum value reached is the nesting depth. Example: ((A+B)*C-(D-E)) gives 1 2 1 2 1 0, valid, depth 2.</p>
<p><b>Failure (3 marks).</b> A counter only knows how many brackets are open, not which kinds. For [(]) treated as one kind the counts are 1 2 1 0, so it is accepted, but ] closes ( which is wrong. A stack remembers the actual opener and so detects the mismatch.</p>`},
    {q: 'Write a C function that checks whether a string has balanced brackets using an array stack. State its time and space complexity. (6 marks)', m: 6, ans: String.raw`<pre><code>char st[100]; int top = -1;
int match(char o, char c) {
    return (o == '(' &amp;&amp; c == ')') || (o == '[' &amp;&amp; c == ']') || (o == '{' &amp;&amp; c == '}');
}
int balanced(char *s) {
    top = -1;
    for (int i = 0; s[i]; i++) {
        char c = s[i];
        if (c == '(' || c == '[' || c == '{') st[++top] = c;
        else if (c == ')' || c == ']' || c == '}') {
            if (top == -1) return 0;
            if (!match(st[top--], c)) return 0;
        }
    }
    return top == -1;
}</code></pre>
<p>Time O(n): each character is handled once with O(1) work. Space O(n) in the worst case (a string of only openers). Marks: 4 code, 2 complexity.</p>`},
    {q: 'Show how a stack converts a decimal number to binary. Write the algorithm and convert 45 and 100. (5 marks)', m: 5, ans: String.raw`<p><b>Algorithm (2 marks).</b> while n &gt; 0: push(n % 2); n ← n / 2 (integer division). Then while the stack is not empty: print pop(). The stack reverses the remainders, which are produced lowest bit first.</p>
<p><b>45 (1.5 marks).</b> Remainders: 45→1, 22→0, 11→1, 5→1, 2→0, 1→1. Pushed 1 0 1 1 0 1; popped <b>101101</b> (32 + 8 + 4 + 1 = 45).</p>
<p><b>100 (1.5 marks).</b> Remainders: 100→0, 50→0, 25→1, 12→0, 6→0, 3→1, 1→1. Popped <b>1100100</b> (64 + 32 + 4 = 100).</p>`},
    {q: 'Explain with a diagram how two stacks implement undo and redo in a text editor. Trace: type P, type Q, type R, undo, undo, redo, type S, undo. (6 marks)', m: 6, ans: String.raw`<p><b>Idea (2 marks).</b> Every new action is pushed on the undo stack and the redo stack is cleared. Undo pops the undo stack and pushes that action on the redo stack. Redo pops the redo stack and pushes it back on the undo stack.</p>
<div class="tw"><table><tr><th>Step</th><th>Undo stack</th><th>Redo stack</th><th>Text</th></tr>
<tr><td>type P, Q, R</td><td>P Q R</td><td>empty</td><td>PQR</td></tr>
<tr><td>undo</td><td>P Q</td><td>R</td><td>PQ</td></tr>
<tr><td>undo</td><td>P</td><td>R Q</td><td>P</td></tr>
<tr><td>redo</td><td>P Q</td><td>R</td><td>PQ</td></tr>
<tr><td>type S</td><td>P Q S</td><td>empty (cleared)</td><td>PQS</td></tr>
<tr><td>undo</td><td>P Q</td><td>S</td><td>PQ</td></tr></table></div>
<p>(4 marks for the trace.) Final text "PQ".</p>`},
    {q: 'Write an algorithm to reverse a string using a stack and use it to test whether a word is a palindrome. Trace for "RADAR" and "STACK". (5 marks)', m: 5, ans: String.raw`<p><b>Algorithm (2 marks).</b> For i = 0 to n − 1: push(s[i]). For i = 0 to n − 1: r[i] ← pop(). The word is a palindrome if r equals s (compare character by character).</p>
<p><b>RADAR (1.5 marks).</b> Push R A D A R; pop R A D A R. r = s, so <b>palindrome</b>.</p>
<p><b>STACK (1.5 marks).</b> Push S T A C K; pop K C A T S. r ≠ s, so <b>not a palindrome</b>.</p>
<p>Time O(n), space O(n).</p>`}
  ],
  init: function (root) {
    var inp = root.querySelector('[data-x=in]'), ex = root.querySelector('[data-x=ex]');
    var verdict = root.querySelector('[data-x=verdict]'), tab = root.querySelector('[data-x=tab]');
    function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
    var pairs = {')': '(', ']': '[', '}': '{'};
    function run() {
      var s = String(inp.value || '').slice(0, 60), st = [], rows = [], bad = '';
      for (var i = 0; i < s.length && !bad; i++) {
        var c = s.charAt(i), act;
        if (c === '(' || c === '[' || c === '{') { st.push(c); act = '<span class="tag blue">push ' + c + '</span>'; }
        else if (pairs[c]) {
          if (!st.length) { act = '<span class="tag red">stack empty: no opener</span>'; bad = 'Not balanced: "' + esc(c) + '" at position ' + (i + 1) + ' has no matching opener (condition 2).'; }
          else { var p = st.pop(); if (p === pairs[c]) act = '<span class="tag green">pop ' + p + ', matches ' + c + '</span>'; else { act = '<span class="tag red">pop ' + p + ', does not match ' + c + '</span>'; bad = 'Not balanced: "' + esc(c) + '" at position ' + (i + 1) + ' meets "' + p + '" (wrong kind).'; } }
        } else continue;
        rows.push('<tr><td>' + (i + 1) + '</td><td>' + esc(c) + '</td><td class="l">' + act + '</td><td class="l mono">' + (st.length ? esc(st.join(' ')) : 'empty') + '</td></tr>');
      }
      if (!bad) bad = st.length ? 'Not balanced: ' + st.length + ' opener(s) "' + esc(st.join(' ')) + '" never closed (condition 1).' : 'Balanced: every closer matched and the stack is empty at the end.';
      verdict.innerHTML = '<span class="tag ' + (bad.indexOf('Balanced') === 0 ? 'green' : 'red') + '">' + bad + '</span>';
      tab.innerHTML = rows.length ? '<table><tr><th>Pos</th><th>Char</th><th class="l">Action</th><th class="l">Stack (bottom → top)</th></tr>' + rows.join('') + '</table>' : '<p>No brackets in the input.</p>';
    }
    root.querySelector('[data-x=go]').addEventListener('click', run);
    ex.addEventListener('change', function () { if (ex.value) { inp.value = ex.value; run(); } });
    run();
  }
});
COURSE.lessons.push({
  id: 'm1-4',
  mod: 1,
  title: 'Infix, prefix and postfix: infix to postfix conversion',
  min: 45,
  hy: true,
  html: String.raw`
<p class="lead">The single most tested stack topic. Humans write <b>infix</b> (a + b), but a compiler prefers <b>postfix</b> (a b +), which needs no brackets and no precedence rules. A stack of pending operators does the conversion in one left-to-right pass.</p>

<h2>1. Arithmetic expressions and why order matters</h2>
<p>An arithmetic expression consists of <b>operands</b> (variables or constants) and <b>operators</b>: unary (−, +), binary (+, −, ×, /, %), relational (&lt;, &gt;, ≤, ≥) and Boolean (AND, OR, NOT, XOR), plus parentheses.</p>

<div class="wex"><p class="lab">Worked example 1 (from your class slides): two readings of one expression</p>
<p class="q">X = a / b − c + d * e − a * c with a = 4, b = c = 2, d = e = 3. Compare the correct reading with a wrong grouping.</p>
<p class="sol">Solution</p>
<ol><li>Correct (precedence, then left-to-right): ((4/2) − 2) + (3×3) − (4×2) = 0 + 9 − 8 = 1.</li>
<li>Wrong grouping (4/(2 − 2 + 3)) × (3 − 4) × 2 = (4/3) × (−1) × 2 = −2.67.</li>
<li>The machine needs fixed rules: <b>precedence</b> (which operator first) and <b>associativity</b> (order among equals). In postfix the expression becomes <code>ab/c-de*+ac*-</code> and needs neither.</li></ol>
<p class="ans">Answer: X = 1.</p></div>

<div class="box formula"><p class="t">Precedence and associativity (memorise)</p>
<div class="tw"><table>
<tr><th>Operator</th><th>Priority</th><th>Associativity</th></tr>
<tr><td>( )</td><td>evaluated first</td><td>innermost first</td></tr>
<tr class="hl"><td>^ (exponent)</td><td>3 (highest)</td><td><b>right to left</b></td></tr>
<tr><td>* / %</td><td>2</td><td>left to right</td></tr>
<tr><td>+ −</td><td>1 (lowest)</td><td>left to right</td></tr>
</table></div>
<p>8 − 3 − 2 = (8 − 3) − 2 = 3 (left). 2 ^ 3 ^ 2 = 2 ^ (3 ^ 2) = 2 ^ 9 = 512, not (2^3)^2 = 64 (right).</p></div>

<div class="wex"><p class="lab">Worked example 2: evaluate with precedence</p>
<p class="q">Evaluate (a) 3 + 5 * 7 − 4 ^ 2 and (b) 500 + 5 ^ 3 − (10 + 56) * 9.</p>
<p class="sol">Solution</p>
<ol><li>(a) ^ first: 4^2 = 16. Then *: 5 × 7 = 35. Then left to right: 3 + 35 = 38, 38 − 16 = 22.</li>
<li>(b) Brackets: 10 + 56 = 66. ^: 5^3 = 125. *: 66 × 9 = 594. Left to right: 500 + 125 = 625, 625 − 594 = 31.</li></ol>
<p class="ans">Answer: (a) 22, (b) 31.</p></div>

<h2>2. Three notations</h2>
<div class="tw"><table>
<tr><th class="l">Notation</th><th class="l">Operator position</th><th class="l">Example</th><th class="l">Brackets / precedence needed?</th></tr>
<tr><td class="l b">Infix</td><td class="l">between its operands</td><td class="l"><code>a + b</code></td><td class="l">yes</td></tr>
<tr><td class="l p">Prefix (Polish)</td><td class="l">before its operands</td><td class="l"><code>+ a b</code></td><td class="l">no</td></tr>
<tr><td class="l g">Postfix (reverse Polish, RPN)</td><td class="l">after its operands</td><td class="l"><code>a b +</code></td><td class="l">no: one left-to-right pass with a stack</td></tr>
</table></div>

<svg viewBox="0 0 600 130" class="fig" role="img" aria-label="Operator position in infix, prefix and postfix for (A+B)*C">
<g font-size="15">
<text x="20" y="30" font-size="12" class="t-blue">infix</text>
<text x="110" y="30" class="t-mute">( A</text><text x="150" y="30" class="t-red">+</text><text x="168" y="30" class="t-mute">B )</text><text x="205" y="30" class="t-amber">*</text><text x="222" y="30" class="t-mute">C</text>
<text x="20" y="70" font-size="12" class="t-purple">prefix</text>
<text x="110" y="70" class="t-amber">*</text><text x="128" y="70" class="t-red">+</text><text x="146" y="70" class="t-mute">A B C</text>
<text x="20" y="110" font-size="12" class="t-green">postfix</text>
<text x="110" y="110" class="t-mute">A B</text><text x="148" y="110" class="t-red">+</text><text x="166" y="110" class="t-mute">C</text><text x="184" y="110" class="t-amber">*</text>
<text x="300" y="45" font-size="12" class="t-mute">operands A, B, C keep their order in all three;</text>
<text x="300" y="65" font-size="12" class="t-mute">only the operators move.</text>
<text x="300" y="95" font-size="12" class="t-mute">postfix: an operator comes right after</text>
<text x="300" y="113" font-size="12" class="t-mute">the two values it works on.</text>
</g></svg>

<div class="tw"><table>
<tr><th class="l">Infix</th><th class="l">Prefix</th><th class="l">Postfix</th></tr>
<tr><td class="l">A + B * C</td><td class="l">+ A * B C</td><td class="l">A B C * +</td></tr>
<tr><td class="l">(A + B) * C</td><td class="l">* + A B C</td><td class="l">A B + C *</td></tr>
<tr><td class="l">A − B + C</td><td class="l">+ − A B C</td><td class="l">A B − C +</td></tr>
<tr><td class="l">A − (B + C)</td><td class="l">− A + B C</td><td class="l">A B C + −</td></tr>
<tr><td class="l">(A + B) * (C − D)</td><td class="l">* + A B − C D</td><td class="l">A B + C D − *</td></tr>
<tr><td class="l">A ^ B ^ C</td><td class="l">^ A ^ B C</td><td class="l">A B C ^ ^</td></tr>
</table></div>
<div class="box tip"><p class="t">Exam tip: self-check in five seconds</p>
<p>(1) The operands appear in the <b>same order</b> as in the infix. (2) Postfix and prefix contain <b>no brackets</b>. (3) The number of operators is unchanged. (4) In postfix, reading left to right, the count of operands so far is always more than the count of operators. Any answer that breaks one of these is wrong.</p></div>

<h2>3. The manual method: bracket and move</h2>
<p>Apply the operators in precedence order; each time, replace the sub-expression by its postfix form in square brackets. This is how your slides (slide 7) convert <code>a + b * c + (d * e + f) * g</code>.</p>
<div class="steps">
<div class="st">Start: <code>a + b * c + ( d * e + f ) * g</code></div>
<div class="st">Inside the brackets, * first: <code>a + b * c + ( [de*] + f ) * g</code></div>
<div class="st">Finish the brackets: <code>a + b * c + [de*f+] * g</code></div>
<div class="st">Remaining *, left to right: <code>a + [bc*] + [de*f+] * g</code> → <code>a + [bc*] + [de*f+g*]</code></div>
<div class="st">Then + left to right: <code>[abc*+] + [de*f+g*]</code></div>
<div class="st">Result: <b>postfix</b> <code>abc*+de*f+g*+</code>. Same steps with the operator written in front give the <b>prefix</b> <code>++a*bc*+*defg</code>.</div>
</div>

<h2>4. The stack algorithm (your slides, slide 8)</h2>
<div class="box formula"><p class="t">Algorithm INFIX-TO-POSTFIX</p>
<ol><li>Scan each element of the infix expression from left to right.</li>
<li>If it is an <b>operand</b>, add it to the postfix output.</li>
<li>If it is an opening parenthesis <b>(</b>, push it on the stack.</li>
<li>If it is an <b>operator</b>:
<ol type="i"><li>if the stack is empty, push it;</li>
<li>if the top of the stack is (, push it;</li>
<li>if it has <b>higher priority</b> than the top of the stack, push it;</li>
<li>else pop the top operator to the output and repeat step 4.</li></ol></li>
<li>If it is a closing parenthesis <b>)</b>, pop operators to the output until ( is found; pop and discard the (.</li>
<li>If there is more input, go to step 1.</li>
<li>When the input ends, pop all remaining operators to the output.</li></ol></div>
<p>Why does an operator wait on the stack? Its right operand has not been read yet. It is released when an operator of lower or equal priority arrives (equal pops because of left-to-right associativity) or when a ) or the end of input closes its scope.</p>

<div class="cards">
<div class="card2 blue"><b>"(" has two priorities</b>Coming in, ( has the highest priority (it is always pushed). On the stack it has the lowest (nothing pops it except ")"). Your slides say exactly this at stage 4.</div>
<div class="card2 amber"><b>Equal priority pops</b>For + − * / %, an incoming operator pops an equal one: A − B + C → AB−C+, not ABC+−.</div>
<div class="card2 red"><b>^ is the exception</b>An incoming ^ does <b>not</b> pop an older ^ (right associativity): A^B^C → ABC^^.</div>
</div>

<div class="tw"><table>
<tr><th>Symbol</th><th>In-stack priority</th><th>Incoming priority</th></tr>
<tr><td>^</td><td>3</td><td>4</td></tr>
<tr><td>* / %</td><td>2</td><td>2</td></tr>
<tr><td>+ −</td><td>1</td><td>1</td></tr>
<tr><td>(</td><td>0</td><td>5 (always push)</td></tr>
</table></div>
<p class="t-mute">Rule with this table: pop while in-stack priority of the top ≥ incoming priority of the new symbol, then push. It reproduces every rule above in one line.</p>

<h2>5. Traces from your class slides</h2>
<div class="wex"><p class="lab">Worked example 3 (from your class slides, Example 01): A * (B + C) − D / E</p>
<p class="q">Convert to postfix, showing the stack and output after each symbol.</p>
<p class="sol">Solution</p>
<div class="tw"><table>
<tr><th>Symbol</th><th class="l">Action</th><th class="l">Stack (bottom → top)</th><th class="l">Output</th></tr>
<tr><td>A</td><td class="l">operand → output</td><td class="l">empty</td><td class="l">A</td></tr>
<tr><td>*</td><td class="l">stack empty, push</td><td class="l">*</td><td class="l">A</td></tr>
<tr><td>(</td><td class="l">push</td><td class="l">* (</td><td class="l">A</td></tr>
<tr><td>B</td><td class="l">output</td><td class="l">* (</td><td class="l">A B</td></tr>
<tr><td>+</td><td class="l">top is (, push</td><td class="l">* ( +</td><td class="l">A B</td></tr>
<tr><td>C</td><td class="l">output</td><td class="l">* ( +</td><td class="l">A B C</td></tr>
<tr><td>)</td><td class="l">pop + until (, discard (</td><td class="l">*</td><td class="l">A B C +</td></tr>
<tr><td>−</td><td class="l">* has higher priority: pop *; stack empty, push −</td><td class="l">−</td><td class="l">A B C + *</td></tr>
<tr><td>D</td><td class="l">output</td><td class="l">−</td><td class="l">A B C + * D</td></tr>
<tr><td>/</td><td class="l">/ higher than −, push</td><td class="l">− /</td><td class="l">A B C + * D</td></tr>
<tr><td>E</td><td class="l">output</td><td class="l">− /</td><td class="l">A B C + * D E</td></tr>
<tr class="hl"><td>end</td><td class="l">pop / then −</td><td class="l">empty</td><td class="l">A B C + * D E / −</td></tr>
</table></div>
<p class="ans">Answer: ABC+*DE/−, which reads back as (A × (B + C)) − (D / E).</p></div>

<div class="wex"><p class="lab">Worked example 4 (from your class slides, Example 02): (a + b − c) * d − (e + f)</p>
<p class="q">Convert to postfix.</p>
<p class="sol">Solution</p>
<ol><li>( push. a out. + push (top is (). b out → ab.</li>
<li>− arrives: + has equal priority, so pop + → ab+; push −. c out → ab+c.</li>
<li>) pops − and discards ( → ab+c−. Stack empty.</li>
<li>* push. d out → ab+c−d. − arrives: * is higher, pop it → ab+c−d*; push −.</li>
<li>( push; e out; + push (top is (); f out → ab+c−d*ef.</li>
<li>) pops + → ab+c−d*ef+. End: pop − → ab+c−d*ef+−.</li></ol>
<p class="ans">Answer: ab+c−d*ef+−.</p></div>

<div class="wex"><p class="lab">Worked example 5 (from your class slides, Example 03): a − (b + c * d) / e</p>
<p class="q">Convert to postfix.</p>
<p class="sol">Solution</p>
<ol><li>a out. − push. ( push. b out. + push (top is ().</li>
<li>c out. * is higher than +, push → stack − ( + *. d out → abcd.</li>
<li>) pops * then + and discards ( → abcd*+. Stack: −.</li>
<li>/ is higher than −, push → − /. e out → abcd*+e.</li>
<li>End: pop / then − → abcd*+e/−.</li></ol>
<p class="ans">Answer: abcd*+e/−.</p></div>

<div class="wex"><p class="lab">Worked example 6 (from your class slides, Example 04): fully parenthesised ((A + B) * (C − E)) / (F + G)</p>
<p class="q">Convert to postfix.</p>
<p class="sol">Solution</p>
<ol><li>( ( ( pushed; A out; + push; B out; ) pops + → AB+. Stack ( (.</li>
<li>* push → ( ( *. ( push; C out; − push; E out; ) pops − → AB+CE−.</li>
<li>) pops * and discards ( → AB+CE−*. Stack (.</li>
<li>/ push (top is (). ( push; F out; + push; G out; ) pops + → AB+CE−*FG+.</li>
<li>Final ) pops / and discards the first ( → AB+CE−*FG+/.</li></ol>
<p class="ans">Answer: AB+CE−*FG+/. In a fully parenthesised expression every operator leaves at its own ")".</p></div>

<div class="wex"><p class="lab">Worked example 7: equal priority and the exponent</p>
<p class="q">Convert (a) A + B * C − D and (b) A ^ B ^ C.</p>
<p class="sol">Solution</p>
<ol><li>(a) A out, + push, B out, * push (higher), C out → ABC. − arrives: pop * (higher), pop + (equal), push −. D out, end pops − → ABC*+D−.</li>
<li>(b) A out, ^ push, B out. The second ^ arrives: an incoming ^ does not pop an equal ^ (right associative), so push → ^ ^. C out, end pops both → ABC^^.</li></ol>
<p class="ans">Answer: (a) ABC*+D−, (b) ABC^^.</p></div>

<div class="wex"><p class="lab">Worked example 8 (hard): K + L − M * N + (O ^ P) * W / U / V * T + Q</p>
<p class="q">Convert to postfix.</p>
<p class="sol">Solution</p>
<ol><li>K L out, + push; − pops + (equal) → KL+, push −.</li>
<li>M out, * push; N out → KL+MN. + pops * and − → KL+MN*−, push +.</li>
<li>( push, O out, ^ push, P out, ) pops ^ → KL+MN*−OP^.</li>
<li>* push (higher than +). W out. / pops * (equal) → ...OP^W*, push /. U out. / pops / → ...W*U/, push /. V out. * pops / → ...U/V/, push *. T out.</li>
<li>+ pops * and + → ...V/T*+, push +. Q out. End pops + .</li></ol>
<p class="ans">Answer: KL+MN*−OP^W*U/V/T*+Q+.</p></div>

<div class="tool"><p class="tt">Infix → postfix converter <span>step through the stack</span></p>
<div class="row"><input data-x="in" size="30" value="A*(B+C)-D/E">
<select data-x="ex"><option value="">examples...</option><option>(a+b-c)*d-(e+f)</option><option>a-(b+c*d)/e</option><option>((A+B)*(C-E))/(F+G)</option><option>a+b*c+(d*e+f)*g</option><option>A^B^C</option><option>K+L-M*N+(O^P)*W/U/V*T+Q</option><option>a/b-c+d*e-a*c</option></select></div>
<div class="row"><button type="button" class="btn p" data-x="step">Next step</button><button type="button" class="btn" data-x="all">Run all</button><button type="button" class="btn" data-x="clr">Restart</button></div>
<div data-x="fig"></div>
<div class="out" data-x="res"></div>
<div class="tw" data-x="tab"></div>
</div>

<h2>6. C program (lab experiment 3)</h2>
<pre><code>#include &lt;stdio.h&gt;
#include &lt;ctype.h&gt;
#define MAX 100
char st[MAX]; int top = -1;
void push(char c) { st[++top] = c; }
char pop()        { return st[top--]; }
int prec(char c) {
    if (c == '^') return 3;
    if (c == '*' || c == '/' || c == '%') return 2;
    if (c == '+' || c == '-') return 1;
    return 0;                                  /* '(' */
}
void toPostfix(char *in, char *out) {
    int k = 0;
    for (int i = 0; in[i]; i++) {
        char c = in[i];
        if (isalnum(c)) out[k++] = c;              /* operand          */
        else if (c == '(') push(c);
        else if (c == ')') {
            while (st[top] != '(') out[k++] = pop();
            pop();                                  /* discard '('      */
        } else {                                    /* operator         */
            while (top != -1 &amp;&amp; st[top] != '(' &amp;&amp;
                   (prec(st[top]) &gt; prec(c) ||
                   (prec(st[top]) == prec(c) &amp;&amp; c != '^')))
                out[k++] = pop();
            push(c);
        }
    }
    while (top != -1) out[k++] = pop();             /* empty the stack  */
    out[k] = '\0';
}
int main() {
    char in[MAX], out[MAX];
    scanf("%99s", in);
    toPostfix(in, out);
    printf("Postfix: %s\n", out);
    return 0;
}</code></pre>
<p>Each symbol is pushed and popped at most once, so the conversion is <span class="tag green">O(n)</span> time and O(n) stack space.</p>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Writing ( or ) in the postfix output: brackets never appear in postfix or prefix.</li>
<li>Pushing an operator over an equal-priority one (A − B + C → ABC+− is wrong).</li>
<li>Treating ^ as left-associative: A^B^C is ABC^^, not AB^C^.</li>
<li>Forgetting to pop the remaining operators at the end.</li>
<li>Letting an operator pop past a "(": the ( is a wall that only ")" removes.</li>
<li>Changing the order of the operands: A B C always stay in the infix order.</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Postfix of A + B * C</div><div class="bk">A B C * +</div></div>
<div class="flip"><div class="fr">Postfix of (A + B) * C</div><div class="bk">A B + C *</div></div>
<div class="flip"><div class="fr">Postfix of A − B + C</div><div class="bk">A B − C + (equal priority pops: left to right)</div></div>
<div class="flip"><div class="fr">Postfix of A ^ B ^ C</div><div class="bk">A B C ^ ^ (right associative)</div></div>
<div class="flip"><div class="fr">What goes on the stack during conversion?</div><div class="bk">Operators and "(" only. Operands go straight to the output.</div></div>
<div class="flip"><div class="fr">On ")"</div><div class="bk">Pop to output until "(", then pop and discard "(".</div></div>
<div class="flip"><div class="fr">Priority of "("</div><div class="bk">Highest when coming in, lowest on the stack.</div></div>
<div class="flip"><div class="fr">Why postfix?</div><div class="bk">No brackets, no precedence rules; evaluated in one left-to-right pass with a stack.</div></div>
<div class="flip"><div class="fr">Postfix of A * (B + C) − D / E</div><div class="bk">A B C + * D E / −</div></div>
</div>
`,
  quiz: [
    {q: 'Postfix of A * (B + C) − D / E', o: ['ABC+*DE/−', 'AB*C+DE/−', 'ABC*+DE−/', 'A*BC+DE/−'], a: 0, w: 'Your slides, Example 01: + leaves at ")", * leaves when − arrives, / and − leave at the end.'},
    {q: 'Postfix of (a + b − c) * d − (e + f)', o: ['ab+c−d*ef+−', 'abc−+d*ef+−', 'ab+c−*def+−', 'ab+c−d*−ef+'], a: 0, w: 'Inside the first bracket, − pops + (equal priority), giving ab+c−.'},
    {q: 'Postfix of a − (b + c * d) / e', o: ['abcd*+e/−', 'abc+d*e/−', 'abcd+*e/−', 'ab−cd*+e/'], a: 0, w: 'Slides Example 03: * binds c and d first, then +, then /, then −.'},
    {q: 'Postfix of A − B + C', o: ['ABC+−', 'AB−C+', 'A−BC+', 'ABC−+'], a: 1, w: '+ arrives with − (equal priority) on top, so − is popped first: left to right.'},
    {q: 'Postfix of A ^ B ^ C', o: ['AB^C^', 'ABC^^', 'A^BC^', 'ABC^^ only if bracketed'], a: 1, w: '^ is right associative, so an incoming ^ does not pop the older ^.'},
    {q: 'During infix to postfix conversion, what is held on the stack?', o: ['operands', 'operators and "("', 'the output', 'numbers and results'], a: 1, w: 'Operands go straight to the output; only pending operators and opening brackets wait.'},
    {q: 'Reading ")" during conversion, you should', o: ['push it', 'pop everything', 'pop to output until "(", then discard "("', 'output it'], a: 2, w: 'The bracketed sub-expression is complete, so its operators are released; brackets never reach the output.'},
    {q: 'The priority of "(" is', o: ['lowest when coming in, highest on the stack', 'highest when coming in, lowest on the stack', 'always highest', 'always lowest'], a: 1, w: 'It is always pushed, and nothing but ")" can pop it (slides, stage 4).'},
    {q: 'Evaluate 3 + 5 * 7 − 4 ^ 2', o: ['22', '40', '296', '−2'], a: 0, w: '4^2 = 16; 5 × 7 = 35; 3 + 35 − 16 = 22.'},
    {q: 'Evaluate 2 ^ 3 ^ 2', o: ['64', '512', '36', '12'], a: 1, w: 'Right associative: 2^(3^2) = 2^9 = 512.'},
    {q: 'Prefix of (A + B) * C', o: ['+AB*C', '*+ABC', 'AB+C*', '*A+BC'], a: 1, w: 'The * applies to (A + B) and C: * [+AB] C.'},
    {q: 'Which is NOT a valid postfix expression?', o: ['AB+C*', 'ABC*+', 'A+BC', 'AB−CD+*'], a: 2, w: 'In postfix the first symbol must be an operand followed by enough operands before each operator; A+ has only one operand before +.'},
    {q: 'Postfix of a + b * c + (d * e + f) * g', o: ['abc*+de*f+g*+', 'abc+*de*f+g*+', 'ab+c*de*f+g*+', 'abc*+def*+g*+'], a: 0, w: 'Slide 7: [abc*+] + [de*f+g*].'},
    {q: 'Postfix of x = a/b − c + d*e − a*c (right-hand side)', o: ['ab/c−de*+ac*−', 'ab/c−de*ac*−+', 'abc/−de*+ac*−', 'ab/cde*−+ac*−'], a: 0, w: 'Left to right among + and −: ((a/b − c) + d*e) − a*c.'},
    {q: 'Spot the error: a student writes the postfix of (A+B)*C as "(AB+)C*".', o: ['correct', 'brackets must not appear in postfix', 'should be AB+*C', 'should be ABC+*'], a: 1, w: 'Postfix never contains brackets; the correct answer is AB+C*.'}
  ],
  exam: [
    {q: 'Convert the infix expression A * (B + C) − D / E to postfix using a stack. Show the stack and output after every symbol. (5 marks)', m: 5, ans: String.raw`<div class="tw"><table><tr><th>Symbol</th><th>Stack</th><th>Output</th></tr>
<tr><td>A</td><td>empty</td><td>A</td></tr><tr><td>*</td><td>*</td><td>A</td></tr><tr><td>(</td><td>* (</td><td>A</td></tr>
<tr><td>B</td><td>* (</td><td>AB</td></tr><tr><td>+</td><td>* ( +</td><td>AB</td></tr><tr><td>C</td><td>* ( +</td><td>ABC</td></tr>
<tr><td>)</td><td>*</td><td>ABC+</td></tr><tr><td>−</td><td>−</td><td>ABC+*</td></tr><tr><td>D</td><td>−</td><td>ABC+*D</td></tr>
<tr><td>/</td><td>− /</td><td>ABC+*D</td></tr><tr><td>E</td><td>− /</td><td>ABC+*DE</td></tr><tr><td>end</td><td>empty</td><td>ABC+*DE/−</td></tr></table></div>
<p>Answer: <b>ABC+*DE/−</b>. Marks: 4 for the table, 1 for the result.</p>`},
    {q: 'Write the algorithm to convert an infix expression to postfix using a stack. Explain how precedence, associativity and parentheses are handled. (6 marks)', m: 6, ans: String.raw`<p><b>Algorithm (4 marks).</b> Scan left to right. Operand → append to output. "(" → push. ")" → pop to output until "(", then discard "(". Operator → while the stack is not empty, the top is not "(", and the top has higher priority (or equal priority and the incoming operator is left-associative), pop the top to the output; then push the operator. At the end, pop all remaining operators to the output.</p>
<p><b>Handling (2 marks).</b> Precedence: a lower-priority operator forces higher ones out first, so they are applied first. Associativity: equal priority pops for left-associative + − * / %; for right-associative ^, the incoming ^ does not pop. Parentheses: "(" acts as a wall on the stack (lowest in-stack priority, highest incoming priority), and ")" releases only the operators of its own bracket.</p>`},
    {q: 'Convert to postfix using a stack, with a full trace: (i) (a + b − c) * d − (e + f) (ii) ((A + B) * (C − E)) / (F + G). (10 marks)', m: 10, ans: String.raw`<p><b>(i)</b></p>
<div class="tw"><table><tr><th>Sym</th><th>Stack</th><th>Output</th></tr>
<tr><td>(</td><td>(</td><td></td></tr><tr><td>a</td><td>(</td><td>a</td></tr><tr><td>+</td><td>( +</td><td>a</td></tr><tr><td>b</td><td>( +</td><td>ab</td></tr>
<tr><td>−</td><td>( −</td><td>ab+</td></tr><tr><td>c</td><td>( −</td><td>ab+c</td></tr><tr><td>)</td><td>empty</td><td>ab+c−</td></tr>
<tr><td>*</td><td>*</td><td>ab+c−</td></tr><tr><td>d</td><td>*</td><td>ab+c−d</td></tr><tr><td>−</td><td>−</td><td>ab+c−d*</td></tr>
<tr><td>(</td><td>− (</td><td>ab+c−d*</td></tr><tr><td>e</td><td>− (</td><td>ab+c−d*e</td></tr><tr><td>+</td><td>− ( +</td><td>ab+c−d*e</td></tr>
<tr><td>f</td><td>− ( +</td><td>ab+c−d*ef</td></tr><tr><td>)</td><td>−</td><td>ab+c−d*ef+</td></tr><tr><td>end</td><td>empty</td><td>ab+c−d*ef+−</td></tr></table></div>
<p><b>(ii)</b></p>
<div class="tw"><table><tr><th>Sym</th><th>Stack</th><th>Output</th></tr>
<tr><td>( ( (</td><td>( ( (</td><td></td></tr><tr><td>A</td><td>( ( (</td><td>A</td></tr><tr><td>+</td><td>( ( ( +</td><td>A</td></tr><tr><td>B</td><td>( ( ( +</td><td>AB</td></tr>
<tr><td>)</td><td>( (</td><td>AB+</td></tr><tr><td>*</td><td>( ( *</td><td>AB+</td></tr><tr><td>(</td><td>( ( * (</td><td>AB+</td></tr><tr><td>C</td><td>( ( * (</td><td>AB+C</td></tr>
<tr><td>−</td><td>( ( * ( −</td><td>AB+C</td></tr><tr><td>E</td><td>( ( * ( −</td><td>AB+CE</td></tr><tr><td>)</td><td>( ( *</td><td>AB+CE−</td></tr><tr><td>)</td><td>(</td><td>AB+CE−*</td></tr>
<tr><td>/</td><td>( /</td><td>AB+CE−*</td></tr><tr><td>(</td><td>( / (</td><td>AB+CE−*</td></tr><tr><td>F</td><td>( / (</td><td>AB+CE−*F</td></tr><tr><td>+</td><td>( / ( +</td><td>AB+CE−*F</td></tr>
<tr><td>G</td><td>( / ( +</td><td>AB+CE−*FG</td></tr><tr><td>)</td><td>( /</td><td>AB+CE−*FG+</td></tr><tr><td>)</td><td>empty</td><td>AB+CE−*FG+/</td></tr></table></div>
<p>Answers: (i) <b>ab+c−d*ef+−</b>, (ii) <b>AB+CE−*FG+/</b>. 5 marks each.</p>`},
    {q: 'Convert K + L − M * N + (O ^ P) * W / U / V * T + Q into postfix using a stack. (8 marks)', m: 8, ans: String.raw`<div class="tw"><table><tr><th>Sym</th><th>Stack</th><th>Output</th></tr>
<tr><td>K</td><td></td><td>K</td></tr><tr><td>+</td><td>+</td><td>K</td></tr><tr><td>L</td><td>+</td><td>KL</td></tr>
<tr><td>−</td><td>−</td><td>KL+</td></tr><tr><td>M</td><td>−</td><td>KL+M</td></tr><tr><td>*</td><td>− *</td><td>KL+M</td></tr><tr><td>N</td><td>− *</td><td>KL+MN</td></tr>
<tr><td>+</td><td>+</td><td>KL+MN*−</td></tr><tr><td>(</td><td>+ (</td><td>KL+MN*−</td></tr><tr><td>O</td><td>+ (</td><td>KL+MN*−O</td></tr><tr><td>^</td><td>+ ( ^</td><td>KL+MN*−O</td></tr>
<tr><td>P</td><td>+ ( ^</td><td>KL+MN*−OP</td></tr><tr><td>)</td><td>+</td><td>KL+MN*−OP^</td></tr><tr><td>*</td><td>+ *</td><td>KL+MN*−OP^</td></tr><tr><td>W</td><td>+ *</td><td>KL+MN*−OP^W</td></tr>
<tr><td>/</td><td>+ /</td><td>KL+MN*−OP^W*</td></tr><tr><td>U</td><td>+ /</td><td>...W*U</td></tr><tr><td>/</td><td>+ /</td><td>...W*U/</td></tr><tr><td>V</td><td>+ /</td><td>...U/V</td></tr>
<tr><td>*</td><td>+ *</td><td>...U/V/</td></tr><tr><td>T</td><td>+ *</td><td>...V/T</td></tr><tr><td>+</td><td>+</td><td>...V/T*+</td></tr><tr><td>Q</td><td>+</td><td>...T*+Q</td></tr><tr><td>end</td><td></td><td>...Q+</td></tr></table></div>
<p>Answer: <b>KL+MN*−OP^W*U/V/T*+Q+</b>.</p>`},
    {q: 'Why are postfix and prefix notations preferred by compilers over infix? Convert a + b * c + (d * e + f) * g to both postfix and prefix by the bracketing method. (6 marks)', m: 6, ans: String.raw`<p><b>Reason (2 marks).</b> Infix needs parentheses and precedence/associativity rules, and a left-to-right scan cannot apply an operator until it knows what follows. Postfix and prefix need no brackets and no precedence rules; postfix is evaluated in one left-to-right pass with a single stack in O(n), which maps directly onto machine instructions (push operands, apply operator).</p>
<p><b>Postfix (2 marks).</b> a + b*c + ([de*] + f)*g → a + [bc*] + [de*f+]*g → a + [bc*] + [de*f+g*] → [abc*+] + [de*f+g*] → <b>abc*+de*f+g*+</b>.</p>
<p><b>Prefix (2 marks).</b> a + b*c + ([*de] + f)*g → a + [*bc] + [+*def]*g → a + [*bc] + [*+*defg] → [+a*bc] + [*+*defg] → <b>++a*bc*+*defg</b>.</p>`},
    {q: 'Using the stack algorithm, convert A + (B * C − (D / E ^ F) * G) * H to postfix. (6 marks)', m: 6, ans: String.raw`<div class="tw"><table><tr><th>Sym</th><th>Stack</th><th>Output</th></tr>
<tr><td>A</td><td></td><td>A</td></tr><tr><td>+</td><td>+</td><td>A</td></tr><tr><td>(</td><td>+ (</td><td>A</td></tr><tr><td>B</td><td>+ (</td><td>AB</td></tr>
<tr><td>*</td><td>+ ( *</td><td>AB</td></tr><tr><td>C</td><td>+ ( *</td><td>ABC</td></tr><tr><td>−</td><td>+ ( −</td><td>ABC*</td></tr><tr><td>(</td><td>+ ( − (</td><td>ABC*</td></tr>
<tr><td>D</td><td>+ ( − (</td><td>ABC*D</td></tr><tr><td>/</td><td>+ ( − ( /</td><td>ABC*D</td></tr><tr><td>E</td><td>+ ( − ( /</td><td>ABC*DE</td></tr><tr><td>^</td><td>+ ( − ( / ^</td><td>ABC*DE</td></tr>
<tr><td>F</td><td>+ ( − ( / ^</td><td>ABC*DEF</td></tr><tr><td>)</td><td>+ ( −</td><td>ABC*DEF^/</td></tr><tr><td>*</td><td>+ ( − *</td><td>ABC*DEF^/</td></tr><tr><td>G</td><td>+ ( − *</td><td>ABC*DEF^/G</td></tr>
<tr><td>)</td><td>+</td><td>ABC*DEF^/G*−</td></tr><tr><td>*</td><td>+ *</td><td>ABC*DEF^/G*−</td></tr><tr><td>H</td><td>+ *</td><td>ABC*DEF^/G*−H</td></tr><tr><td>end</td><td></td><td>ABC*DEF^/G*−H*+</td></tr></table></div>
<p>Answer: <b>ABC*DEF^/G*−H*+</b>.</p>`},
    {q: 'Write a C function to convert an infix expression of single-letter operands into postfix. State its time complexity. (8 marks)', m: 8, ans: String.raw`<pre><code>int prec(char c) {
    if (c == '^') return 3;
    if (c == '*' || c == '/' || c == '%') return 2;
    if (c == '+' || c == '-') return 1;
    return 0;
}
void toPostfix(char *in, char *out) {
    char st[100]; int top = -1, k = 0;
    for (int i = 0; in[i]; i++) {
        char c = in[i];
        if (isalnum(c)) out[k++] = c;
        else if (c == '(') st[++top] = c;
        else if (c == ')') {
            while (top != -1 &amp;&amp; st[top] != '(') out[k++] = st[top--];
            top--;                                   /* discard '(' */
        } else {
            while (top != -1 &amp;&amp; st[top] != '(' &amp;&amp;
                   (prec(st[top]) &gt; prec(c) || (prec(st[top]) == prec(c) &amp;&amp; c != '^')))
                out[k++] = st[top--];
            st[++top] = c;
        }
    }
    while (top != -1) out[k++] = st[top--];
    out[k] = '\0';
}</code></pre>
<p>Each symbol is pushed at most once and popped at most once, so the time is <b>O(n)</b>; the stack needs O(n) space. Marks: prec 1, operand/brackets 3, operator loop 3, complexity 1.</p>`}
  ],
  init: function (root) {
    var inp = root.querySelector('[data-x=in]'), ex = root.querySelector('[data-x=ex]'), fig = root.querySelector('[data-x=fig]');
    var res = root.querySelector('[data-x=res]'), tab = root.querySelector('[data-x=tab]');
    var P = {'^': 3, '*': 2, '/': 2, '%': 2, '+': 1, '-': 1};
    var rows = [], shown = 0, final = '', err = '';
    function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
    function tokens(s) {
      var t = [], i = 0;
      while (i < s.length) {
        var c = s.charAt(i);
        if (c === ' ') { i++; continue; }
        if (/[0-9]/.test(c)) { var j = i; while (j < s.length && /[0-9]/.test(s.charAt(j))) j++; t.push(s.slice(i, j)); i = j; continue; }
        if (/[A-Za-z]/.test(c) || P[c] || c === '(' || c === ')') { t.push(c); i++; continue; }
        return null;
      }
      return t;
    }
    function build() {
      rows = []; shown = 0; final = ''; err = '';
      var t = tokens(String(inp.value || '').slice(0, 80));
      if (!t || !t.length) { err = 'Use letters, numbers, + - * / % ^ and brackets.'; return; }
      var st = [], out = [];
      for (var k = 0; k < t.length; k++) {
        var c = t[k], act;
        if (/^[A-Za-z0-9]+$/.test(c)) { out.push(c); act = 'operand → output'; }
        else if (c === '(') { st.push(c); act = 'push ('; }
        else if (c === ')') {
          var popped = [];
          while (st.length && st[st.length - 1] !== '(') { var o = st.pop(); out.push(o); popped.push(o); }
          if (!st.length) { err = 'Unmatched ")" at token ' + (k + 1) + '.'; rows.push([c, '<span class="tag red">no matching (</span>', st.join(' '), out.join(' ')]); return; }
          st.pop(); act = (popped.length ? 'pop ' + popped.join(', ') + ' to output; ' : '') + 'discard (';
        } else {
          var pp = [];
          while (st.length && st[st.length - 1] !== '(') {
            var tp = st[st.length - 1];
            if (P[tp] > P[c] || (P[tp] === P[c] && c !== '^')) { pp.push(st.pop()); out.push(tp); } else break;
          }
          var tq = st.length ? st[st.length - 1] : '';
          var why = !st.length ? 'stack empty' : (tq === '(' ? 'top is (' : (c === '^' && tq === '^' ? '^ on ^: right assoc., no pop' : 'higher than top ' + tq));
          act = (pp.length ? 'pop ' + pp.join(', ') + ' (priority ≥ ' + c + '); ' : '') + 'push ' + c + ' (' + why + ')';
          st.push(c);
        }
        rows.push([c, act, st.join(' '), out.join(' ')]);
      }
      var rest = [];
      while (st.length) { var z = st.pop(); if (z === '(') { err = 'Unmatched "(".'; break; } out.push(z); rest.push(z); }
      rows.push(['end', rest.length ? 'pop remaining: ' + rest.join(', ') : 'stack already empty', '', out.join(' ')]);
      final = out.join(' ');
    }
    function drawStack(s) {
      var items = s ? s.split(' ') : [], n = Math.max(items.length, 1), h = n * 30 + 30;
      var g = '<svg viewBox="0 0 200 ' + h + '" class="fig" role="img" aria-label="Operator stack" style="max-width:200px">';
      for (var i = 0; i < items.length; i++) {
        var y = h - 20 - (i + 1) * 30, top = i === items.length - 1;
        g += '<rect x="60" y="' + y + '" width="80" height="26" rx="4" class="' + (items[i] === '(' ? 's-gray f-gray' : (top ? 's-amber f-amber' : 's-purple f-purple')) + '" stroke-width="2"/>';
        g += '<text x="100" y="' + (y + 18) + '" text-anchor="middle" font-size="14" class="' + (top ? 't-amber' : 't-purple') + '">' + esc(items[i]) + '</text>';
      }
      if (!items.length) g += '<text x="100" y="' + (h - 24) + '" text-anchor="middle" font-size="12" class="t-mute">stack empty</text>';
      g += '<line x1="55" y1="' + (h - 18) + '" x2="145" y2="' + (h - 18) + '" stroke="currentColor" stroke-width="2"/>';
      return g + '</svg>';
    }
    function render() {
      if (err && !rows.length) { res.innerHTML = '<span class="tag red">' + esc(err) + '</span>'; tab.innerHTML = ''; fig.innerHTML = ''; return; }
      var h = '<table><tr><th>#</th><th>Symbol</th><th class="l">Action</th><th class="l">Stack (bottom → top)</th><th class="l">Output</th></tr>';
      for (var i = 0; i < shown; i++) { var r = rows[i]; h += '<tr' + (i === shown - 1 ? ' class="hl"' : '') + '><td>' + (i + 1) + '</td><td>' + esc(r[0]) + '</td><td class="l">' + (r[1].indexOf('<span') === 0 ? r[1] : esc(r[1])) + '</td><td class="l mono">' + esc(r[2]) + '</td><td class="l mono">' + esc(r[3]) + '</td></tr>'; }
      tab.innerHTML = shown ? h + '</table>' : '';
      fig.innerHTML = shown ? drawStack(rows[shown - 1][2]) : drawStack('');
      if (shown >= rows.length) res.innerHTML = err ? '<span class="tag red">' + esc(err) + '</span>' : 'Postfix: <b>' + esc(/[A-Za-z0-9]{2}/.test(final) ? final : final.replace(/ /g, '')) + '</b>';
      else res.innerHTML = 'Step ' + shown + ' of ' + rows.length + ' · press Next step';
    }
    root.querySelector('[data-x=step]').addEventListener('click', function () { if (!rows.length) build(); if (shown < rows.length) shown++; render(); });
    root.querySelector('[data-x=all]').addEventListener('click', function () { build(); shown = rows.length; render(); });
    root.querySelector('[data-x=clr]').addEventListener('click', function () { build(); render(); });
    inp.addEventListener('change', function () { build(); render(); });
    ex.addEventListener('change', function () { if (ex.value) { inp.value = ex.value; build(); render(); } });
    build(); render();
  }
});
COURSE.lessons.push({
  id: 'm1-5',
  mod: 1,
  title: 'Infix to prefix, and evaluating postfix and prefix',
  min: 45,
  hy: true,
  html: String.raw`
<p class="lead">Two more stack skills complete the expression topic: converting infix to <b>prefix</b> (your slide 44 method: reverse, convert, reverse) and <b>evaluating</b> postfix and prefix expressions with a stack of values. Both appear as 5 to 10 mark trace questions and as lab experiments 3 and 4.</p>

<h2>1. Infix to prefix: the reversal method (your slides)</h2>
<div class="box formula"><p class="t">Algorithm INFIX-TO-PREFIX (slide 44)</p>
<ol><li><b>Reverse</b> the infix expression.</li>
<li>Change every "(" to ")" and every ")" to "(".</li>
<li>Convert the result to <b>postfix</b> with the stack algorithm, with one change: an incoming operator pops only operators of <b>strictly higher</b> priority (equal priority is <b>not</b> popped), except that an incoming ^ does pop an equal ^.</li>
<li><b>Reverse</b> that postfix string. The result is the prefix expression.</li></ol></div>

<svg viewBox="0 0 600 120" class="fig" role="img" aria-label="Pipeline: reverse, swap brackets, postfix, reverse">
<g font-size="12">
<rect x="5" y="35" width="105" height="50" rx="8" class="s-blue f-blue" stroke-width="2"/><text x="57" y="56" text-anchor="middle" class="t-blue">infix</text><text x="57" y="74" text-anchor="middle" font-size="11" class="t-blue">(A+B^C)*D+E^5</text>
<rect x="130" y="35" width="105" height="50" rx="8" class="s-amber f-amber" stroke-width="2"/><text x="182" y="56" text-anchor="middle" class="t-amber">reverse + swap</text><text x="182" y="74" text-anchor="middle" font-size="11" class="t-amber">5^E+D*(C^B+A)</text>
<rect x="255" y="35" width="105" height="50" rx="8" class="s-purple f-purple" stroke-width="2"/><text x="307" y="56" text-anchor="middle" class="t-purple">postfix (no pop</text><text x="307" y="72" text-anchor="middle" class="t-purple">on equal)</text>
<rect x="380" y="35" width="105" height="50" rx="8" class="s-teal f-teal" stroke-width="2"/><text x="432" y="56" text-anchor="middle" class="t-teal">5E^DCB^A+*+</text><text x="432" y="74" text-anchor="middle" font-size="11" class="t-teal">then reverse</text>
<rect x="505" y="35" width="90" height="50" rx="8" class="s-green f-green" stroke-width="2"/><text x="550" y="56" text-anchor="middle" class="t-green">prefix</text><text x="550" y="74" text-anchor="middle" font-size="11" class="t-green">+*+A^BCD^E5</text>
<line x1="110" y1="60" x2="126" y2="60" stroke="currentColor" stroke-width="2"/><line x1="235" y1="60" x2="251" y2="60" stroke="currentColor" stroke-width="2"/><line x1="360" y1="60" x2="376" y2="60" stroke="currentColor" stroke-width="2"/><line x1="485" y1="60" x2="501" y2="60" stroke="currentColor" stroke-width="2"/>
<text x="300" y="110" text-anchor="middle" class="t-mute">reversal turns "operator before operands" into "operator after operands"</text>
</g></svg>

<div class="wex"><p class="lab">Worked example 1 (from your class slides): (A + B ^ C) * D + E ^ 5</p>
<p class="q">Convert to prefix by the reversal method.</p>
<p class="sol">Solution</p>
<ol><li>Reverse: <code>5^E+D*)C^B+A(</code>. Swap brackets: <code>5^E+D*(C^B+A)</code>.</li>
<li>Convert to postfix (trace below): <code>5E^DCB^A+*+</code>.</li>
<li>Reverse: <code>+*+A^BCD^E5</code>.</li></ol>
<div class="tw"><table>
<tr><th class="l">Remaining input</th><th>Stack</th><th class="l">Output</th><th class="l">Action</th></tr>
<tr><td class="l">5^E+D*(C^B+A)</td><td>empty</td><td class="l"></td><td class="l">initial</td></tr>
<tr><td class="l">^E+D*(C^B+A)</td><td>empty</td><td class="l">5</td><td class="l">print 5</td></tr>
<tr><td class="l">E+D*(C^B+A)</td><td>^</td><td class="l">5</td><td class="l">push ^</td></tr>
<tr><td class="l">+D*(C^B+A)</td><td>^</td><td class="l">5E</td><td class="l">print E</td></tr>
<tr><td class="l">D*(C^B+A)</td><td>+</td><td class="l">5E^</td><td class="l">pop ^ (higher), push +</td></tr>
<tr><td class="l">*(C^B+A)</td><td>+</td><td class="l">5E^D</td><td class="l">print D</td></tr>
<tr><td class="l">(C^B+A)</td><td>+ *</td><td class="l">5E^D</td><td class="l">push * (higher than +)</td></tr>
<tr><td class="l">C^B+A)</td><td>+ * (</td><td class="l">5E^D</td><td class="l">push (</td></tr>
<tr><td class="l">^B+A)</td><td>+ * (</td><td class="l">5E^DC</td><td class="l">print C</td></tr>
<tr><td class="l">B+A)</td><td>+ * ( ^</td><td class="l">5E^DC</td><td class="l">push ^</td></tr>
<tr><td class="l">+A)</td><td>+ * ( ^</td><td class="l">5E^DCB</td><td class="l">print B</td></tr>
<tr><td class="l">A)</td><td>+ * ( +</td><td class="l">5E^DCB^</td><td class="l">pop ^, push +</td></tr>
<tr><td class="l">)</td><td>+ * ( +</td><td class="l">5E^DCB^A</td><td class="l">print A</td></tr>
<tr><td class="l">end</td><td>+ *</td><td class="l">5E^DCB^A+</td><td class="l">pop until (</td></tr>
<tr class="hl"><td class="l">end</td><td>empty</td><td class="l">5E^DCB^A+*+</td><td class="l">pop every element</td></tr>
</table></div>
<p class="ans">Answer: prefix <b>+*+A^BCD^E5</b>. Check: + [* [+ A [^ B C]] D] [^ E 5] = ((A + B^C) × D) + E^5.</p></div>

<div class="box danger"><p class="t">Why "do not pop on equal priority" matters</p>
<p>Take A − B + C, whose prefix is <b>+ − A B C</b>. Reversed: C + B − A. With the normal postfix rule (equal pops) you get CB+A− and, reversed, −A+BC, which means A − (B + C): wrong. With the rule "pop only strictly higher" you get CBA−+ and, reversed, <b>+−ABC</b>: right. Reversing the string also reverses the meaning of left-to-right associativity, so the tie rule must flip too.</p></div>

<h3>Bracket-and-move method for prefix</h3>
<p>Exactly like postfix, but write each operator <b>in front</b> of its operands.</p>
<div class="wex"><p class="lab">Worked example 2: two classic prefix conversions</p>
<p class="q">Convert (a) (A − B / C) * (A / K − L) and (b) A * B − (C + D) + E to prefix.</p>
<p class="sol">Solution</p>
<ol><li>(a) Left bracket: B/C → [/BC]; A − [/BC] → [−A/BC]. Right bracket: A/K → [/AK]; [/AK] − L → [−/AKL]. Then *: <b>*−A/BC−/AKL</b>.</li>
<li>(b) A*B → [*AB]; (C + D) → [+CD]; [*AB] − [+CD] → [−*AB+CD]; then + E → <b>+−*AB+CDE</b>.</li>
<li>Check (b) by reading back: + ( − (*AB) (+CD) ) E = (A×B − (C + D)) + E.</li></ol>
<p class="ans">Answer: (a) *−A/BC−/AKL, (b) +−*AB+CDE.</p></div>

<div class="tool"><p class="tt">Infix → prefix converter <span>reverse, convert, reverse</span></p>
<div class="row"><input data-x="pin" size="28" value="(A+B^C)*D+E^5">
<select data-x="pex"><option value="">examples...</option><option>A-B+C</option><option>(A-B/C)*(A/K-L)</option><option>a+b*c+(d*e+f)*g</option><option>A*B-(C+D)+E</option><option>A^B^C</option></select>
<button type="button" class="btn p" data-x="pgo">Convert</button></div>
<div class="out" data-x="pout"></div>
<div class="tw" data-x="ptab"></div>
</div>

<h2>2. Evaluating a postfix expression</h2>
<div class="box formula"><p class="t">Algorithm EVAL-POSTFIX</p>
<ol><li>Create an empty stack and scan the postfix expression from left to right.</li>
<li>If the element is an <b>operand</b>, push it.</li>
<li>If the element is an operator OP: pop once to get <b>B</b> (the <b>right</b> operand), pop again to get <b>A</b> (the <b>left</b> operand), compute <b>A OP B</b> and push the result.</li>
<li>When the expression ends, the single value on the stack is the answer.</li></ol>
<p>At the end the stack must hold exactly one value; more than one means too few operators, and an underflow during the scan means too many.</p></div>

<div class="box danger"><p class="t">Slide check</p>
<p>The slide says "pop twice and get A and B respectively; calculate A OP B". Read literally, the first pop would be A, which gives 9 / 45 instead of 45 / 9 in the slide's own example. The slide's worked answer (1) uses the correct order: the <b>first</b> value popped is the <b>right</b> operand. Always write "second-popped OP first-popped".</p></div>

<div class="wex"><p class="lab">Worked example 3 (from your class slides): abc+d*f/− with a = 6, b = 3, c = 6, d = 5, f = 9</p>
<p class="q">Substitute and evaluate 6 3 6 + 5 * 9 / − with a stack.</p>
<p class="sol">Solution</p>
<div class="tw"><table>
<tr><th>Symbol</th><th class="l">Action</th><th class="l">Stack (bottom → top)</th></tr>
<tr><td>6</td><td class="l">push</td><td class="l">6</td></tr>
<tr><td>3</td><td class="l">push</td><td class="l">6 3</td></tr>
<tr><td>6</td><td class="l">push</td><td class="l">6 3 6</td></tr>
<tr><td>+</td><td class="l">B = 6, A = 3, 3 + 6 = 9</td><td class="l">6 9</td></tr>
<tr><td>5</td><td class="l">push</td><td class="l">6 9 5</td></tr>
<tr><td>*</td><td class="l">B = 5, A = 9, 9 × 5 = 45</td><td class="l">6 45</td></tr>
<tr><td>9</td><td class="l">push</td><td class="l">6 45 9</td></tr>
<tr><td>/</td><td class="l">B = 9, A = 45, 45 / 9 = 5</td><td class="l">6 5</td></tr>
<tr class="hl"><td>−</td><td class="l">B = 5, A = 6, 6 − 5 = 1</td><td class="l">1</td></tr>
</table></div>
<p class="ans">Answer: 1.</p></div>

<svg viewBox="0 0 600 150" class="fig" role="img" aria-label="Stack snapshots evaluating 6 3 6 + 5 * 9 / -">
<g font-size="12">
<text x="40" y="142" text-anchor="middle" class="t-mute">6 3 6</text>
<rect x="20" y="96" width="40" height="22" rx="3" class="s-blue f-blue"/><text x="40" y="112" text-anchor="middle" class="t-blue">6</text>
<rect x="20" y="74" width="40" height="22" rx="3" class="s-blue f-blue"/><text x="40" y="90" text-anchor="middle" class="t-blue">3</text>
<rect x="20" y="52" width="40" height="22" rx="3" class="s-blue f-blue"/><text x="40" y="68" text-anchor="middle" class="t-blue">6</text>
<text x="130" y="142" text-anchor="middle" class="t-mute">+ → 9</text>
<rect x="110" y="96" width="40" height="22" rx="3" class="s-blue f-blue"/><text x="130" y="112" text-anchor="middle" class="t-blue">6</text>
<rect x="110" y="74" width="40" height="22" rx="3" class="s-green f-green"/><text x="130" y="90" text-anchor="middle" class="t-green">9</text>
<text x="220" y="142" text-anchor="middle" class="t-mute">5</text>
<rect x="200" y="96" width="40" height="22" rx="3" class="s-blue f-blue"/><text x="220" y="112" text-anchor="middle" class="t-blue">6</text>
<rect x="200" y="74" width="40" height="22" rx="3" class="s-green f-green"/><text x="220" y="90" text-anchor="middle" class="t-green">9</text>
<rect x="200" y="52" width="40" height="22" rx="3" class="s-blue f-blue"/><text x="220" y="68" text-anchor="middle" class="t-blue">5</text>
<text x="310" y="142" text-anchor="middle" class="t-mute">* → 45</text>
<rect x="290" y="96" width="40" height="22" rx="3" class="s-blue f-blue"/><text x="310" y="112" text-anchor="middle" class="t-blue">6</text>
<rect x="290" y="74" width="40" height="22" rx="3" class="s-green f-green"/><text x="310" y="90" text-anchor="middle" class="t-green">45</text>
<text x="400" y="142" text-anchor="middle" class="t-mute">9</text>
<rect x="380" y="96" width="40" height="22" rx="3" class="s-blue f-blue"/><text x="400" y="112" text-anchor="middle" class="t-blue">6</text>
<rect x="380" y="74" width="40" height="22" rx="3" class="s-green f-green"/><text x="400" y="90" text-anchor="middle" class="t-green">45</text>
<rect x="380" y="52" width="40" height="22" rx="3" class="s-blue f-blue"/><text x="400" y="68" text-anchor="middle" class="t-blue">9</text>
<text x="490" y="142" text-anchor="middle" class="t-mute">/ → 5</text>
<rect x="470" y="96" width="40" height="22" rx="3" class="s-blue f-blue"/><text x="490" y="112" text-anchor="middle" class="t-blue">6</text>
<rect x="470" y="74" width="40" height="22" rx="3" class="s-green f-green"/><text x="490" y="90" text-anchor="middle" class="t-green">5</text>
<text x="565" y="142" text-anchor="middle" class="t-mute">− → 1</text>
<rect x="545" y="96" width="40" height="22" rx="3" class="s-amber f-amber"/><text x="565" y="112" text-anchor="middle" class="t-amber">1</text>
<text x="300" y="20" text-anchor="middle" class="t-mute">green = a result pushed back; amber = final answer</text>
</g></svg>

<div class="wex"><p class="lab">Worked example 4 (from your class slides): 7 4 −3 * 1 5 + / *</p>
<p class="q">Evaluate. Note that −3 is one operand (a negative number), so the tokens are separated by spaces.</p>
<p class="sol">Solution</p>
<ol><li>push 7, 4, −3 → [7 4 −3]. * : B = −3, A = 4, 4 × −3 = −12 → [7 −12].</li>
<li>push 1, 5 → [7 −12 1 5]. + : 1 + 5 = 6 → [7 −12 6].</li>
<li>/ : B = 6, A = −12, −12 / 6 = −2 → [7 −2].</li>
<li>* : B = −2, A = 7, 7 × −2 = −14 → [−14].</li></ol>
<p class="ans">Answer: −14.</p></div>

<div class="wex"><p class="lab">Worked example 5 (Weiss, the course textbook): 6 5 2 3 + 8 * + 3 + *</p>
<p class="q">Evaluate.</p>
<p class="sol">Solution</p>
<ol><li>push 6 5 2 3. + : 2 + 3 = 5 → [6 5 5].</li>
<li>push 8. * : 5 × 8 = 40 → [6 5 40]. + : 5 + 40 = 45 → [6 45].</li>
<li>push 3. + : 45 + 3 = 48 → [6 48]. * : 6 × 48 = 288.</li></ol>
<p class="ans">Answer: 288.</p></div>

<div class="wex"><p class="lab">Worked example 6: convert, then evaluate</p>
<p class="q">X = a / b − c + d * e − a * c, a = 4, b = c = 2, d = e = 3. Convert to postfix and evaluate with a stack.</p>
<p class="sol">Solution</p>
<ol><li>Postfix: ab/c−de*+ac*− → 4 2 / 2 − 3 3 * + 4 2 * −.</li>
<li>4 2 / → 2. 2 2 − → 0. 3 3 * → 9; 0 + 9 → 9.</li>
<li>4 2 * → 8; 9 − 8 → 1.</li></ol>
<p class="ans">Answer: 1, the same as the correct infix reading in the previous lesson.</p></div>

<h2>3. Evaluating a prefix expression</h2>
<div class="box formula"><p class="t">Algorithm EVAL-PREFIX</p>
<p>Scan from <b>right to left</b>. Operand: push. Operator: pop <b>A</b> first (now the <b>left</b> operand), then <b>B</b> (right operand); push A OP B. The final value on the stack is the answer.</p></div>
<div class="cards">
<div class="card2 green"><b>Postfix</b>Scan left → right. First pop = right operand. Compute second OP first.</div>
<div class="card2 purple"><b>Prefix</b>Scan right → left. First pop = left operand. Compute first OP second.</div>
</div>

<div class="wex"><p class="lab">Worked example 7: prefix evaluation</p>
<p class="q">Evaluate (a) − * 2 3 4, (b) − + 7 * 4 5 + 2 0, (c) / − * 8 5 4 + 2 1.</p>
<p class="sol">Solution</p>
<ol><li>(a) Right to left: push 4, 3, 2 → [4 3 2]. * : A = 2, B = 3 → 6 → [4 6]. − : A = 6, B = 4 → 6 − 4 = 2.</li>
<li>(b) push 0, 2. + → 2. push 5, 4. * : 4 × 5 = 20. push 7. + : 7 + 20 = 27 → [2 27]. − : A = 27, B = 2 → 25.</li>
<li>(c) push 1, 2; + → 3. push 4, 5, 8; * : 8 × 5 = 40 → [3 4 40]. − : 40 − 4 = 36 → [3 36]. / : A = 36, B = 3 → 12.</li></ol>
<p class="ans">Answer: (a) 2, (b) 25, (c) 12.</p></div>

<div class="tool"><p class="tt">Expression evaluator <span>separate tokens with spaces</span></p>
<div class="row"><select data-x="mode"><option value="post">postfix</option><option value="pre">prefix</option></select>
<input data-x="ein" size="30" value="6 3 6 + 5 * 9 / -">
<select data-x="eex"><option value="">examples...</option><option value="post|7 4 -3 * 1 5 + / *">7 4 −3 * 1 5 + / * (postfix)</option><option value="post|6 5 2 3 + 8 * + 3 + *">6 5 2 3 + 8 * + 3 + * (postfix)</option><option value="post|2 3 2 ^ ^">2 3 2 ^ ^ (postfix)</option><option value="pre|- + 7 * 4 5 + 2 0">− + 7 * 4 5 + 2 0 (prefix)</option><option value="pre|/ - * 8 5 4 + 2 1">/ − * 8 5 4 + 2 1 (prefix)</option></select>
<button type="button" class="btn p" data-x="ego">Evaluate</button></div>
<div class="out" data-x="eout"></div>
<div class="tw" data-x="etab"></div>
</div>

<h2>4. C program: postfix evaluation (lab experiment 3)</h2>
<pre><code>#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;
#include &lt;string.h&gt;
#include &lt;ctype.h&gt;
#define MAX 100
int st[MAX], top = -1;
void push(int x) { st[++top] = x; }
int  pop()       { return st[top--]; }

int evalPostfix(char *expr) {             /* tokens separated by spaces */
    char *tok = strtok(expr, " ");
    while (tok != NULL) {
        if (isdigit(tok[0]) || (tok[0] == '-' &amp;&amp; isdigit(tok[1]))) {
            push(atoi(tok));                 /* operand (may be negative) */
        } else {
            int b = pop();                   /* right operand first */
            int a = pop();                   /* then left operand   */
            switch (tok[0]) {
                case '+': push(a + b); break;
                case '-': push(a - b); break;
                case '*': push(a * b); break;
                case '/': push(a / b); break;
            }
        }
        tok = strtok(NULL, " ");
    }
    return pop();
}
int main() {
    char e[] = "6 3 6 + 5 * 9 / -";
    printf("%d\n", evalPostfix(e));      /* prints 1 */
    return 0;
}</code></pre>
<p>Each token is pushed once and popped at most once: <span class="tag green">O(n)</span>. For prefix, walk the tokens from the last to the first and swap the roles: <code>a = pop(); b = pop();</code>.</p>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Computing first-popped OP second-popped in postfix: 8 2 − must give 6, not −6.</li>
<li>Scanning prefix from left to right: prefix is scanned right to left.</li>
<li>Reading "12" as the two operands 1 and 2: in exams with multi-digit numbers, separate tokens.</li>
<li>Using the normal "equal pops" rule on the reversed expression when converting to prefix.</li>
<li>Forgetting to swap ( and ) after reversing the infix.</li>
<li>Stopping with two values left on the stack and picking one: that means the expression was invalid.</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Infix to prefix in 4 steps</div><div class="bk">Reverse; swap ( and ); postfix (pop only strictly higher); reverse.</div></div>
<div class="flip"><div class="fr">Prefix of (A + B^C) * D + E^5</div><div class="bk">+*+A^BCD^E5</div></div>
<div class="flip"><div class="fr">Prefix of A − B + C</div><div class="bk">+ − A B C</div></div>
<div class="flip"><div class="fr">Postfix evaluation: which pop is the right operand?</div><div class="bk">The first pop.</div></div>
<div class="flip"><div class="fr">Prefix evaluation: direction and pops</div><div class="bk">Right to left; first pop is the left operand.</div></div>
<div class="flip"><div class="fr">6 3 6 + 5 * 9 / −</div><div class="bk">1</div></div>
<div class="flip"><div class="fr">7 4 −3 * 1 5 + / *</div><div class="bk">−14</div></div>
<div class="flip"><div class="fr">What is on the stack during evaluation?</div><div class="bk">Operand values and intermediate results (never operators).</div></div>
<div class="flip"><div class="fr">Time to evaluate a postfix expression of n tokens</div><div class="bk">O(n).</div></div>
</div>
`,
  quiz: [
    {q: 'Prefix of (A + B ^ C) * D + E ^ 5', o: ['+*+A^BCD^E5', '*+A^BCD+^E5', '+*A+^BCD^E5', '++A*^BCD^E5'], a: 0, w: 'Slide 44: reverse, swap brackets, postfix 5E^DCB^A+*+, reverse.'},
    {q: 'Prefix of A − B + C', o: ['−A+BC', '+−ABC', '−+ABC', 'AB−C+'], a: 1, w: 'Left to right: (A − B) + C, so + is the outermost operator: + [−AB] C.'},
    {q: 'In the reversal method, the reversed expression is converted to postfix with which tie rule?', o: ['equal priority always pops', 'equal priority does not pop (except ^ over ^)', 'nothing ever pops', 'only ( pops'], a: 1, w: 'Reversal flips associativity, so the tie rule flips too.'},
    {q: 'Value of 6 3 6 + 5 * 9 / −', o: ['1', '5', '−1', '9'], a: 0, w: '3 + 6 = 9; 9 × 5 = 45; 45 / 9 = 5; 6 − 5 = 1.'},
    {q: 'Value of 7 4 −3 * 1 5 + / *', o: ['14', '−14', '−2', '7'], a: 1, w: '4 × −3 = −12; 1 + 5 = 6; −12 / 6 = −2; 7 × −2 = −14.'},
    {q: 'In postfix evaluation, the FIRST value popped for an operator is', o: ['the left operand', 'the right operand', 'the operator', 'the result'], a: 1, w: 'For 8 2 −, the stack holds 8 2; popping gives 2 first, and we compute 8 − 2.'},
    {q: 'Value of 6 5 2 3 + 8 * + 3 + *', o: ['288', '48', '240', '6'], a: 0, w: '2 + 3 = 5; 5 × 8 = 40; 5 + 40 = 45; 45 + 3 = 48; 6 × 48 = 288.'},
    {q: 'A prefix expression is evaluated by scanning', o: ['left to right', 'right to left', 'from the middle', 'twice'], a: 1, w: 'Scanning right to left meets operands before the operator that uses them.'},
    {q: 'Value of the prefix expression − * 2 3 4', o: ['2', '−2', '10', '14'], a: 0, w: '(2 × 3) − 4 = 2.'},
    {q: 'Value of the prefix expression / − * 8 5 4 + 2 1', o: ['12', '13', '36', '4'], a: 0, w: '(8 × 5 − 4) / (2 + 1) = 36 / 3 = 12.'},
    {q: 'After scanning a postfix expression the stack holds 3 values. This means', o: ['the answer is the top value', 'the expression had too few operators (invalid)', 'the answer is their sum', 'overflow'], a: 1, w: 'A valid postfix expression leaves exactly one value.'},
    {q: 'Value of 2 3 2 ^ ^ (postfix)', o: ['64', '512', '12', '81'], a: 1, w: '3 ^ 2 = 9, then 2 ^ 9 = 512: this postfix encodes the right-associative 2^3^2.'},
    {q: 'Prefix of (A − B / C) * (A / K − L)', o: ['*−A/BC−/AKL', '*−/ABC−/AKL', '−*A/BC/−AKL', '*A−/BC−/AKL'], a: 0, w: '[−A/BC] and [−/AKL] joined by * in front.'},
    {q: 'Spot the error: a student evaluates 9 3 − as 3 − 9 = −6.', o: ['correct', 'wrong: it is second-popped − first-popped = 9 − 3 = 6', 'wrong: it is 12', 'cannot be evaluated'], a: 1, w: 'The first pop (3) is the right operand.'}
  ],
  exam: [
    {q: 'Write the algorithm to evaluate a postfix expression using a stack. Evaluate abc+d*f/− for a = 6, b = 3, c = 6, d = 5, f = 9, showing the stack after each symbol. (6 marks)', m: 6, ans: String.raw`<p><b>Algorithm (2 marks).</b> Scan left to right. Operand: push. Operator OP: B ← pop (right operand), A ← pop (left operand), push A OP B. At the end, pop the answer (the stack must then be empty).</p>
<div class="tw"><table><tr><th>Symbol</th><th>Stack</th></tr><tr><td>6</td><td>6</td></tr><tr><td>3</td><td>6 3</td></tr><tr><td>6</td><td>6 3 6</td></tr>
<tr><td>+</td><td>6 9</td></tr><tr><td>5</td><td>6 9 5</td></tr><tr><td>*</td><td>6 45</td></tr><tr><td>9</td><td>6 45 9</td></tr><tr><td>/</td><td>6 5</td></tr><tr><td>−</td><td>1</td></tr></table></div>
<p>Answer: <b>1</b> (4 marks for the trace).</p>`},
    {q: 'Convert (A + B ^ C) * D + E ^ 5 into prefix using a stack. Show every step of the method. (8 marks)', m: 8, ans: String.raw`<p><b>Method (2 marks).</b> Reverse the infix, swap ( and ), convert to postfix popping only strictly higher priority (an incoming ^ pops ^), reverse the result.</p>
<p><b>Step 1 (1 mark).</b> Reverse and swap: 5^E+D*(C^B+A).</p>
<p><b>Step 2 (4 marks).</b> 5 out; ^ push; E out; + pops ^ (higher) and is pushed → 5E^; D out; * push (higher than +); ( push; C out; ^ push; B out; + pops ^ and is pushed → 5E^DCB^; A out; end of input: pop + until (, then pop * and + → <b>5E^DCB^A+*+</b>.</p>
<p><b>Step 3 (1 mark).</b> Reverse: <b>+*+A^BCD^E5</b>.</p>`},
    {q: 'Evaluate the postfix expression 7 4 −3 * 1 5 + / * using a stack and explain why the order of the two pops matters. (5 marks)', m: 5, ans: String.raw`<div class="tw"><table><tr><th>Token</th><th>Action</th><th>Stack</th></tr>
<tr><td>7</td><td>push</td><td>7</td></tr><tr><td>4</td><td>push</td><td>7 4</td></tr><tr><td>−3</td><td>push</td><td>7 4 −3</td></tr>
<tr><td>*</td><td>4 × −3</td><td>7 −12</td></tr><tr><td>1</td><td>push</td><td>7 −12 1</td></tr><tr><td>5</td><td>push</td><td>7 −12 1 5</td></tr>
<tr><td>+</td><td>1 + 5</td><td>7 −12 6</td></tr><tr><td>/</td><td>−12 / 6</td><td>7 −2</td></tr><tr><td>*</td><td>7 × −2</td><td>−14</td></tr></table></div>
<p>Answer <b>−14</b> (3 marks). Order (2 marks): for − and / the operands are not interchangeable; the first pop is the right operand, so at "/" we compute −12 / 6 = −2, not 6 / −12 = −0.5.</p>`},
    {q: 'Write algorithms to evaluate (i) a postfix and (ii) a prefix expression. Evaluate the prefix expression − + 7 * 4 5 + 2 0 and the postfix expression 5 6 2 + * 12 4 / −. (10 marks)', m: 10, ans: String.raw`<p><b>(i) Postfix (2 marks).</b> Left to right; operand → push; operator → B = pop, A = pop, push A OP B.</p>
<p><b>(ii) Prefix (2 marks).</b> Right to left; operand → push; operator → A = pop, B = pop, push A OP B.</p>
<p><b>Prefix trace (3 marks).</b> 0, 2 pushed; + → 2. 5, 4 pushed; * → 4 × 5 = 20. 7 pushed; + → 7 + 20 = 27. Stack [2 27]. − : A = 27, B = 2 → <b>25</b>.</p>
<p><b>Postfix trace (3 marks).</b> 5 6 2 pushed; + → 8 → [5 8]; * → 40. 12 4 pushed; / → 3 → [40 3]; − → 40 − 3 = <b>37</b>.</p>`},
    {q: 'Convert A * B − (C + D) + E to (i) postfix and (ii) prefix, then evaluate the postfix for A = 2, B = 3, C = 1, D = 4, E = 5. (8 marks)', m: 8, ans: String.raw`<p><b>(i) Postfix (3 marks).</b> A out; * push; B out; − pops * → AB*, push −; ( push; C out; + push; D out; ) pops + → AB*CD+; + pops − (equal) → AB*CD+−, push +; E out; end pops + → <b>AB*CD+−E+</b>.</p>
<p><b>(ii) Prefix (3 marks).</b> [*AB] − [+CD] → [−*AB+CD]; then + E → <b>+−*AB+CDE</b>.</p>
<p><b>Evaluation (2 marks).</b> 2 3 * → 6; 1 4 + → 5; 6 − 5 → 1; 1 5 + → <b>6</b>. Check: 2×3 − (1 + 4) + 5 = 6.</p>`},
    {q: 'Write a C function that evaluates a postfix expression whose tokens are separated by spaces (multi-digit and negative integers allowed). (6 marks)', m: 6, ans: String.raw`<pre><code>int st[100], top = -1;
int evalPostfix(char *e) {
    char *t = strtok(e, " ");
    while (t) {
        if (isdigit(t[0]) || (t[0] == '-' &amp;&amp; isdigit(t[1]))) st[++top] = atoi(t);
        else {
            int b = st[top--], a = st[top--];
            if (t[0] == '+') st[++top] = a + b;
            else if (t[0] == '-') st[++top] = a - b;
            else if (t[0] == '*') st[++top] = a * b;
            else if (t[0] == '/') st[++top] = a / b;
        }
        t = strtok(NULL, " ");
    }
    return st[top--];
}</code></pre>
<p>Marks: tokenising 1, operand push 1, two pops in the right order 2, operator switch 1, return 1. Time O(n).</p>`},
    {q: 'Explain why reversing an infix expression and converting it to postfix gives a prefix expression only if the tie rule for equal priority is changed. Use A − B + C to illustrate. (4 marks)', m: 4, ans: String.raw`<p>Reversing the string reverses the left-to-right order in which equal-priority operators should apply. In the reversed string the operator that must apply <i>first</i> (the leftmost in the original) now comes <i>last</i>, so it must not be popped by an equal operator arriving after it.</p>
<p>A − B + C (correct prefix +−ABC). Reversed: C + B − A. Normal rule (equal pops): CB+A− → reversed −A+BC = A − (B + C), <b>wrong</b>. Modified rule (pop only strictly higher): CBA−+ → reversed <b>+−ABC</b>, correct. (2 marks explanation, 2 marks example.)</p>`}
  ],
  init: function (root) {
    function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
    var P = {'^': 3, '*': 2, '/': 2, '%': 2, '+': 1, '-': 1};
    /* ---- infix to prefix ---- */
    var pin = root.querySelector('[data-x=pin]'), pex = root.querySelector('[data-x=pex]'), pout = root.querySelector('[data-x=pout]'), ptab = root.querySelector('[data-x=ptab]');
    function pre() {
      var s = String(pin.value || '').replace(/\s+/g, '').slice(0, 60);
      if (!s || /[^A-Za-z0-9+\-*\/%^()]/.test(s)) { pout.innerHTML = '<span class="tag red">Use single letters/digits, + - * / % ^ and brackets.</span>'; ptab.innerHTML = ''; return; }
      var r = s.split('').reverse().map(function (c) { return c === '(' ? ')' : (c === ')' ? '(' : c); }).join('');
      var st = [], out = [], rows = [], ok = true;
      for (var i = 0; i < r.length; i++) {
        var c = r.charAt(i), act;
        if (/[A-Za-z0-9]/.test(c)) { out.push(c); act = 'print ' + c; }
        else if (c === '(') { st.push(c); act = 'push ('; }
        else if (c === ')') { var pp = []; while (st.length && st[st.length - 1] !== '(') { var o = st.pop(); out.push(o); pp.push(o); } if (!st.length) { ok = false; break; } st.pop(); act = (pp.length ? 'pop ' + pp.join(', ') + '; ' : '') + 'discard ('; }
        else {
          var q = [];
          while (st.length && st[st.length - 1] !== '(') { var t = st[st.length - 1]; if (P[t] > P[c] || (P[t] === P[c] && c === '^')) { q.push(st.pop()); out.push(t); } else break; }
          st.push(c); act = (q.length ? 'pop ' + q.join(', ') + ', ' : '') + 'push ' + c;
        }
        rows.push('<tr><td class="l mono">' + esc(r.slice(i)) + '</td><td class="l mono">' + esc(st.join(' ')) + '</td><td class="l mono">' + esc(out.join('')) + '</td><td class="l">' + esc(act) + '</td></tr>');
      }
      while (ok && st.length) { var z = st.pop(); if (z === '(') { ok = false; break; } out.push(z); }
      if (!ok) { pout.innerHTML = '<span class="tag red">Brackets do not match.</span>'; ptab.innerHTML = ''; return; }
      var post = out.join(''), prefix = post.split('').reverse().join('');
      pout.innerHTML = '1. reverse + swap: <b>' + esc(r) + '</b><br>2. postfix of that: <b>' + esc(post) + '</b><br>3. reverse → prefix: <b>' + esc(prefix) + '</b>';
      ptab.innerHTML = '<table><tr><th class="l">Remaining</th><th class="l">Stack</th><th class="l">Output</th><th class="l">Action</th></tr>' + rows.join('') + '<tr class="hl"><td class="l">end</td><td class="l">empty</td><td class="l mono">' + esc(post) + '</td><td class="l">pop every element</td></tr></table>';
    }
    root.querySelector('[data-x=pgo]').addEventListener('click', pre);
    pex.addEventListener('change', function () { if (pex.value) { pin.value = pex.value; pre(); } });
    pre();
    /* ---- evaluator ---- */
    var mode = root.querySelector('[data-x=mode]'), ein = root.querySelector('[data-x=ein]'), eex = root.querySelector('[data-x=eex]');
    var eout = root.querySelector('[data-x=eout]'), etab = root.querySelector('[data-x=etab]');
    function fmt(x) { return Math.abs(x - Math.round(x)) < 1e-9 ? String(Math.round(x)) : String(Math.round(x * 1000) / 1000); }
    function evalx() {
      var toks = String(ein.value || '').trim().split(/\s+/).filter(function (t) { return t; }).slice(0, 40), isPre = mode.value === 'pre';
      if (!toks.length) { eout.innerHTML = 'Type tokens separated by spaces.'; etab.innerHTML = ''; return; }
      var seq = isPre ? toks.slice().reverse() : toks, st = [], rows = [], err = '';
      for (var i = 0; i < seq.length; i++) {
        var t = seq[i];
        if (/^-?\d+(\.\d+)?$/.test(t)) { st.push(parseFloat(t)); rows.push([t, 'push ' + t]); }
        else if (P[t]) {
          if (st.length < 2) { err = 'Too few operands for "' + t + '": invalid expression.'; rows.push([t, 'underflow']); break; }
          var a, b, x = st.pop(), y = st.pop();
          if (isPre) { a = x; b = y; } else { a = y; b = x; }
          var r = t === '+' ? a + b : t === '-' ? a - b : t === '*' ? a * b : t === '/' ? (b === 0 ? NaN : a / b) : t === '%' ? a % b : Math.pow(a, b);
          if (isNaN(r)) { err = 'Division by zero.'; break; }
          st.push(r); rows.push([t, (isPre ? 'A = pop = ' + fmt(a) + ', B = pop = ' + fmt(b) : 'B = pop = ' + fmt(b) + ', A = pop = ' + fmt(a)) + '; A ' + t + ' B = ' + fmt(r)]);
        } else { err = 'Unknown token "' + t + '".'; break; }
        rows[rows.length - 1].push(st.map(fmt).join(' '));
      }
      if (!err && st.length !== 1) err = st.length + ' values left on the stack: too few operators (invalid).';
      eout.innerHTML = err ? '<span class="tag red">' + esc(err) + '</span>' : 'Value = <b>' + fmt(st[0]) + '</b>' + (isPre ? ' (scanned right to left)' : '');
      etab.innerHTML = '<table><tr><th>Token</th><th class="l">Action</th><th class="l">Stack (bottom → top)</th></tr>' + rows.map(function (r) { return '<tr><td>' + esc(r[0]) + '</td><td class="l">' + esc(r[1]) + '</td><td class="l mono">' + esc(r[2] || '') + '</td></tr>'; }).join('') + '</table>';
    }
    root.querySelector('[data-x=ego]').addEventListener('click', evalx);
    eex.addEventListener('change', function () { if (eex.value) { var p = eex.value.split('|'); mode.value = p[0]; ein.value = p[1]; evalx(); } });
    mode.addEventListener('change', evalx);
    evalx();
  }
});
COURSE.lessons.push({
  id: 'm1-6',
  mod: 1,
  title: 'Role of stack in recursion',
  min: 40,
  hy: true,
  html: String.raw`
<p class="lead">Every function call pushes a record on the system stack and every return pops it. Recursion is nothing more than many such pushes of the <i>same</i> function, so the stack is what lets each call keep its own n, its own local variables and its own place to return to.</p>

<h2>1. Recursion and activation records</h2>
<div class="box def"><p class="t">Definition (your class slides)</p>
<p>When a function definition includes a call to itself, it is a <b>recursive function</b> and the process is called <b>recursion</b> (or circular definition). In each recursive call, the current values of the <b>parameters</b>, <b>local variables</b> and the <b>return address</b> (where control must return after the call) have to be stored. For storing all these values, a <b>stack</b> is maintained.</p></div>
<p>When the function is called for the first time, a block of memory is set aside for that call and the body runs. When it calls itself, another block is set aside, and so on. These blocks are <b>activation records</b> (stack frames). Each new call's record goes on the <b>top</b> of the stack and is removed when that call finishes. Because the newest call must finish first, the order is exactly LIFO.</p>

<svg viewBox="0 0 600 220" class="fig" role="img" aria-label="Activation record contents and the call stack for fact(3)">
<g font-size="12">
<rect x="15" y="30" width="200" height="150" rx="10" class="s-gray f-gray" stroke-width="2"/>
<text x="115" y="22" text-anchor="middle" class="t-mute">one activation record (frame)</text>
<rect x="30" y="45" width="170" height="30" rx="5" class="s-blue f-blue"/><text x="115" y="65" text-anchor="middle" class="t-blue">parameters (n = 2)</text>
<rect x="30" y="85" width="170" height="30" rx="5" class="s-green f-green"/><text x="115" y="105" text-anchor="middle" class="t-green">local variables</text>
<rect x="30" y="125" width="170" height="30" rx="5" class="s-amber f-amber"/><text x="115" y="145" text-anchor="middle" class="t-amber">return address</text>
<text x="115" y="172" text-anchor="middle" font-size="11" class="t-mute">(+ space for the return value)</text>
<text x="430" y="22" text-anchor="middle" class="t-mute">system stack during fact(3), deepest moment</text>
<rect x="350" y="160" width="160" height="30" rx="5" class="s-purple f-purple" stroke-width="2"/><text x="430" y="180" text-anchor="middle" class="t-purple">main()</text>
<rect x="350" y="128" width="160" height="30" rx="5" class="s-blue f-blue" stroke-width="2"/><text x="430" y="148" text-anchor="middle" class="t-blue">fact(3): waits for fact(2)</text>
<rect x="350" y="96" width="160" height="30" rx="5" class="s-blue f-blue" stroke-width="2"/><text x="430" y="116" text-anchor="middle" class="t-blue">fact(2): waits for fact(1)</text>
<rect x="350" y="64" width="160" height="30" rx="5" class="s-blue f-blue" stroke-width="2"/><text x="430" y="84" text-anchor="middle" class="t-blue">fact(1): waits for fact(0)</text>
<rect x="350" y="32" width="160" height="30" rx="5" class="s-amber f-amber" stroke-width="2"/><text x="430" y="52" text-anchor="middle" class="t-amber">fact(0): base, returns 1</text>
<text x="525" y="52" class="t-amber">&#8592; top</text>
<line x1="540" y1="70" x2="540" y2="180" stroke="currentColor" stroke-width="1.5"/><polygon points="535,175 540,185 545,175" fill="currentColor"/>
<text x="548" y="130" font-size="11" class="t-mute">pops</text>
<text x="548" y="144" font-size="11" class="t-mute">on</text>
<text x="548" y="158" font-size="11" class="t-mute">return</text>
</g></svg>

<div class="box formula"><p class="t">Two rules every recursive function must obey (Weiss)</p>
<ol><li><b>Base case:</b> some input must be solved directly, without recursion (fact(0) = 1).</li>
<li><b>Making progress:</b> every recursive call must move towards a base case (n → n − 1).</li></ol>
<p>Break either rule and the calls never stop: the stack fills up and the program crashes with a <b>stack overflow</b>.</p></div>

<h2>2. Applications of recursion (your slides)</h2>
<div class="cards">
<div class="card2 blue"><b>Factorial</b>n! = n × (n − 1)!, 0! = 1</div>
<div class="card2 green"><b>Fibonacci series</b>fib(n) = fib(n − 1) + fib(n − 2), fib(0) = 0, fib(1) = 1</div>
<div class="card2 amber"><b>GCD</b>gcd(a, b) = gcd(b, a mod b), gcd(a, 0) = a</div>
<div class="card2 purple"><b>Binary of a decimal</b>print binary(n / 2), then n mod 2</div>
<div class="card2 teal"><b>Towers of Hanoi</b>next lesson</div>
</div>
<pre><code>int fact(int n) {
    if (n == 0) return 1;              /* base case          */
    return n * fact(n - 1);            /* progress: n - 1     */
}
int fib(int n) {
    if (n &lt;= 1) return n;              /* fib(0)=0, fib(1)=1  */
    return fib(n - 1) + fib(n - 2);
}
int gcd(int a, int b) {
    if (b == 0) return a;
    return gcd(b, a % b);
}
void binary(int n) {
    if (n &gt; 1) binary(n / 2);          /* print higher bits first */
    printf("%d", n % 2);
}</code></pre>

<h2>3. Tracing the stack</h2>
<div class="wex"><p class="lab">Worked example 1: the stack during fact(4)</p>
<p class="q">Show the system stack as fact(4) runs and returns.</p>
<p class="sol">Solution</p>
<div class="tw"><table>
<tr><th>Step</th><th class="l">Stack (bottom → top)</th><th class="l">Event</th></tr>
<tr><td>1</td><td class="l">fact(4)</td><td class="l">push; needs fact(3)</td></tr>
<tr><td>2</td><td class="l">fact(4) fact(3)</td><td class="l">push; needs fact(2)</td></tr>
<tr><td>3</td><td class="l">fact(4) fact(3) fact(2)</td><td class="l">push; needs fact(1)</td></tr>
<tr><td>4</td><td class="l">fact(4) fact(3) fact(2) fact(1)</td><td class="l">push; needs fact(0)</td></tr>
<tr class="hl"><td>5</td><td class="l">fact(4) fact(3) fact(2) fact(1) fact(0)</td><td class="l">base case: return 1, pop</td></tr>
<tr><td>6</td><td class="l">fact(4) fact(3) fact(2) fact(1)</td><td class="l">return 1 × 1 = 1, pop</td></tr>
<tr><td>7</td><td class="l">fact(4) fact(3) fact(2)</td><td class="l">return 2 × 1 = 2, pop</td></tr>
<tr><td>8</td><td class="l">fact(4) fact(3)</td><td class="l">return 3 × 2 = 6, pop</td></tr>
<tr><td>9</td><td class="l">fact(4)</td><td class="l">return 4 × 6 = 24, pop; stack empty</td></tr>
</table></div>
<p class="ans">Answer: 24. Maximum depth 5 frames (n + 1), so space O(n); n multiplications, so time O(n).</p></div>

<div class="steps">
<div class="st"><b>Winding (pushes).</b> Each call cannot finish until the call it makes finishes, so frames pile up: fact(3) → fact(2) → fact(1) → fact(0).</div>
<div class="st"><b>Base case.</b> fact(0) returns 1 without calling anything. Its frame is popped.</div>
<div class="st"><b>Unwinding (pops).</b> Control returns to the saved return address inside fact(1), which computes 1 × 1 = 1 and returns; then fact(2) computes 2 × 1 = 2.</div>
<div class="st"><b>Finish.</b> fact(3) computes 3 × 2 = 6 and returns to main. The stack is back to where it started.</div>
</div>

<div class="wex"><p class="lab">Worked example 2: Fibonacci and repeated work</p>
<p class="q">Draw the recursion tree of fib(4). How many calls are made for fib(4) and fib(5)?</p>
<p class="sol">Solution</p>
<ol><li>fib(4) calls fib(3) and fib(2); fib(3) calls fib(2) and fib(1); each fib(2) calls fib(1) and fib(0).</li>
<li>Count: calls C(n) = C(n − 1) + C(n − 2) + 1 with C(0) = C(1) = 1, so C(2) = 3, C(3) = 5, C(4) = 9, C(5) = 15.</li>
<li>Values: fib(4) = 3, fib(5) = 5. fib(2) is computed twice inside fib(4): wasted work that grows exponentially.</li>
<li>The stack is never deeper than n frames, because only one path of the tree is active at a time.</li></ol>
<p class="ans">Answer: 9 calls for fib(4) (value 3), 15 calls for fib(5) (value 5).</p></div>

<svg viewBox="0 0 600 210" class="fig" role="img" aria-label="Recursion tree of fib(4) with repeated fib(2) highlighted">
<g font-size="12">
<line x1="300" y1="30" x2="170" y2="80" stroke="currentColor"/><line x1="300" y1="30" x2="450" y2="80" stroke="currentColor"/>
<line x1="170" y1="80" x2="95" y2="130" stroke="currentColor"/><line x1="170" y1="80" x2="245" y2="130" stroke="currentColor"/>
<line x1="450" y1="80" x2="405" y2="130" stroke="currentColor"/><line x1="450" y1="80" x2="495" y2="130" stroke="currentColor"/>
<line x1="95" y1="130" x2="55" y2="180" stroke="currentColor"/><line x1="95" y1="130" x2="135" y2="180" stroke="currentColor"/>
<rect x="260" y="15" width="80" height="28" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="300" y="34" text-anchor="middle" class="t-blue">fib(4)=3</text>
<rect x="130" y="66" width="80" height="28" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="170" y="85" text-anchor="middle" class="t-blue">fib(3)=2</text>
<rect x="410" y="66" width="80" height="28" rx="6" class="s-amber f-amber" stroke-width="2"/><text x="450" y="85" text-anchor="middle" class="t-amber">fib(2)=1</text>
<rect x="55" y="116" width="80" height="28" rx="6" class="s-amber f-amber" stroke-width="2"/><text x="95" y="135" text-anchor="middle" class="t-amber">fib(2)=1</text>
<rect x="205" y="116" width="80" height="28" rx="6" class="s-green f-green" stroke-width="2"/><text x="245" y="135" text-anchor="middle" class="t-green">fib(1)=1</text>
<rect x="365" y="116" width="80" height="28" rx="6" class="s-green f-green" stroke-width="2"/><text x="405" y="135" text-anchor="middle" class="t-green">fib(1)=1</text>
<rect x="455" y="116" width="80" height="28" rx="6" class="s-green f-green" stroke-width="2"/><text x="495" y="135" text-anchor="middle" class="t-green">fib(0)=0</text>
<rect x="15" y="166" width="80" height="28" rx="6" class="s-green f-green" stroke-width="2"/><text x="55" y="185" text-anchor="middle" class="t-green">fib(1)=1</text>
<rect x="95" y="166" width="80" height="28" rx="6" class="s-green f-green" stroke-width="2"/><text x="135" y="185" text-anchor="middle" class="t-green">fib(0)=0</text>
<text x="420" y="190" text-anchor="middle" class="t-amber">amber: fib(2) computed twice</text>
<text x="420" y="205" text-anchor="middle" class="t-green">green: base cases</text>
</g></svg>

<div class="wex"><p class="lab">Worked example 3: GCD and binary</p>
<p class="q">(a) Trace gcd(48, 18). (b) Trace binary(13) and give the output.</p>
<p class="sol">Solution</p>
<ol><li>(a) gcd(48, 18) → gcd(18, 48 % 18 = 12) → gcd(12, 18 % 12 = 6) → gcd(6, 12 % 6 = 0) → b = 0, return 6. Four frames, and the 6 is passed straight back up.</li>
<li>(b) binary(13) calls binary(6) before printing; binary(6) calls binary(3); binary(3) calls binary(1); binary(1) does not recurse (1 &gt; 1 is false) and prints 1 % 2 = 1.</li>
<li>Unwinding: binary(3) prints 3 % 2 = 1, binary(6) prints 0, binary(13) prints 1.</li>
<li>Printing happens <b>after</b> the recursive call returns, so the bits come out highest first: the call stack does the reversing that an explicit stack did in the previous lesson.</li></ol>
<p class="ans">Answer: (a) 6, (b) 1101.</p></div>

<div class="wex"><p class="lab">Worked example 4 (based on CAT-1 E1+TE1 2025-26, Q2(a)): Multiply(x, n)</p>
<p class="q">Algorithm Multiply(x, n), n ≥ 1: if n = 1 return x, else return x + Multiply(x, n − 1). Trace Multiply(4, 3), write the recurrence for its time, and prove it correct by induction.</p>
<p class="sol">Solution</p>
<ol><li>Trace: Multiply(4, 3) = 4 + Multiply(4, 2) = 4 + (4 + Multiply(4, 1)) = 4 + (4 + 4) = 12. Three frames on the stack at the deepest point.</li>
<li>Recurrence: T(1) = c (one comparison and return), T(n) = T(n − 1) + c (one comparison, one addition, one call). Unrolling: T(n) = T(1) + (n − 1)c = nc, so T(n) = O(n). Stack space is also O(n).</li>
<li>Induction claim: Multiply(x, n) = x·n for all n ≥ 1. Base: n = 1 returns x = x·1. Step: assume Multiply(x, k) = x·k. Then Multiply(x, k + 1) = x + Multiply(x, k) = x + x·k = x(k + 1). Hence true for all n ≥ 1.</li></ol>
<p class="ans">Answer: 12; T(n) = T(n − 1) + c, T(n) = O(n); correct by induction.</p></div>

<div class="wex"><p class="lab">Worked example 5 (Weiss, the course textbook): a recursive function of x</p>
<p class="q">f(0) = 0 and f(x) = 2f(x − 1) + x². Find f(1) to f(4). What happens with bad(n) = bad(n/3 + 1) + n − 1?</p>
<p class="sol">Solution</p>
<ol><li>f(1) = 2·0 + 1 = 1; f(2) = 2·1 + 4 = 6; f(3) = 2·6 + 9 = 21; f(4) = 2·21 + 16 = 58.</li>
<li>This is not circular: f(4) is defined through f(3), a different, smaller instance.</li>
<li>bad(1) = bad(1/3 + 1) + 0 = bad(0 + 1) = bad(1): it calls itself with the same argument forever. Rule 2 (progress) is broken, so the stack overflows.</li></ol>
<p class="ans">Answer: 1, 6, 21, 58; bad(1) never terminates.</p></div>

<div class="tool"><p class="tt">Call-stack tracer <span>step through pushes and pops</span></p>
<div class="row"><select data-x="fn"><option value="fact">fact(n)</option><option value="fib">fib(n)</option><option value="gcd">gcd(a, b)</option><option value="bin">binary(n)</option><option value="mul">Multiply(x, n)</option><option value="sum">sumDigits(n)</option></select>
<input data-x="a" size="5" value="4"><input data-x="b" size="5" value="18" placeholder="second arg">
<button type="button" class="btn" data-x="load">Load</button><button type="button" class="btn p" data-x="next">Next event</button><button type="button" class="btn" data-x="end">To the end</button></div>
<div data-x="fig"></div>
<div class="out" data-x="out"></div>
</div>

<h2>4. Recursion versus iteration</h2>
<div class="tw"><table>
<tr><th class="l">Point</th><th class="l">Recursion</th><th class="l">Iteration (loop)</th></tr>
<tr><td class="l">Control</td><td class="l">function calls itself; base case stops it</td><td class="l">loop condition stops it</td></tr>
<tr><td class="l">Memory</td><td class="l r">one stack frame per active call: O(depth)</td><td class="l g">a few variables: O(1)</td></tr>
<tr><td class="l">Speed</td><td class="l">call/return overhead</td><td class="l">usually faster</td></tr>
<tr><td class="l">Failure mode</td><td class="l">stack overflow if the base case is missing or the depth is huge</td><td class="l">infinite loop</td></tr>
<tr><td class="l">Best for</td><td class="l">naturally recursive problems: Hanoi, tree traversal, divide and conquer</td><td class="l">simple counting loops</td></tr>
</table></div>
<p><b>Tail recursion:</b> when the recursive call is the very last action (as in gcd), nothing is left to do after it returns, so it can be rewritten as a loop. Weiss warns that even correct recursion can overflow: printing a 2,00,000-item list with one recursive call per item needs 2,00,000 frames.</p>
<pre><code>int factIter(int n) {          /* same result, O(1) extra space */
    int f = 1;
    for (int i = 2; i &lt;= n; i++) f = f * i;
    return f;
}</code></pre>

<div class="box tip"><p class="t">Exam tip: "role of stack in recursion" answer skeleton (5 marks)</p>
<p>(1) Definition of recursion. (2) What each call must save: parameters, locals, return address. (3) These go into an activation record pushed on the stack; return pops it. (4) LIFO matches the fact that the latest call finishes first. (5) A traced example (fact(3) table) and the danger of stack overflow without a base case.</p></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Saying all calls share one copy of n: every frame has its own.</li>
<li>Forgetting the base case, or writing one that is never reached (fact(n) with n negative).</li>
<li>Counting depth as n for fact(n): with base case fact(0) it is n + 1 frames.</li>
<li>Claiming recursion is always faster: it uses more memory and has call overhead.</li>
<li>In binary(n), printing before the recursive call: that prints the bits reversed.</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Activation record holds</div><div class="bk">Parameters, local variables, return address (and the return value).</div></div>
<div class="flip"><div class="fr">Why a stack for calls?</div><div class="bk">The last call made is the first to finish: LIFO.</div></div>
<div class="flip"><div class="fr">Two rules of recursion</div><div class="bk">A base case, and progress towards it on every call.</div></div>
<div class="flip"><div class="fr">Stack overflow</div><div class="bk">Too many active frames, usually a missing or unreachable base case.</div></div>
<div class="flip"><div class="fr">fact(4) frames at deepest point</div><div class="bk">5: fact(4) to fact(0).</div></div>
<div class="flip"><div class="fr">Calls made by fib(5)</div><div class="bk">15 (value 5).</div></div>
<div class="flip"><div class="fr">gcd(48, 18)</div><div class="bk">gcd(18, 12) → gcd(12, 6) → gcd(6, 0) → 6.</div></div>
<div class="flip"><div class="fr">Tail recursion</div><div class="bk">The recursive call is the last statement; it can be turned into a loop.</div></div>
</div>
`,
  quiz: [
    {q: 'Each recursive call stores its parameters, local variables and return address in', o: ['a queue', 'an activation record on the stack', 'a file', 'a global array'], a: 1, w: 'The record is pushed on call and popped on return.'},
    {q: 'Why is a stack (and not a queue) used for function calls?', o: ['stacks are faster', 'the most recent call must finish first (LIFO)', 'queues cannot store addresses', 'the first call finishes first'], a: 1, w: 'A caller resumes only after its callee returns, so the newest call finishes first.'},
    {q: 'The maximum number of frames for fact(5) with base case fact(0) is', o: ['4', '5', '6', '120'], a: 2, w: 'fact(5), fact(4), ..., fact(0): six frames.'},
    {q: 'How many calls does the naive recursive fib(5) make?', o: ['5', '9', '15', '25'], a: 2, w: 'C(n) = C(n−1) + C(n−2) + 1 with C(0) = C(1) = 1 gives 1, 1, 3, 5, 9, 15.'},
    {q: 'What does binary(6) print with: if (n &gt; 1) binary(n/2); printf n%2?', o: ['011', '110', '101', '0110'], a: 1, w: 'binary(3) → binary(1) prints 1; then 3%2 = 1; then 6%2 = 0: 110.'},
    {q: 'gcd(48, 18) by the recursive Euclid method returns', o: ['3', '6', '12', '18'], a: 1, w: 'gcd(18,12) → gcd(12,6) → gcd(6,0) = 6.'},
    {q: 'A recursive function with no base case will', o: ['return 0', 'loop silently forever without using memory', 'cause stack overflow', 'run once'], a: 2, w: 'Every call pushes a frame; with no base case the frames never pop and the stack runs out.'},
    {q: 'Multiply(x, n) = x + Multiply(x, n − 1), Multiply(x, 1) = x. Its running time satisfies', o: ['T(n) = 2T(n/2) + c', 'T(n) = T(n − 1) + c', 'T(n) = T(n/2) + c', 'T(n) = 2T(n − 1) + c'], a: 1, w: 'One recursive call on n − 1 plus constant work: O(n).'},
    {q: 'f(0) = 0, f(x) = 2f(x − 1) + x². f(3) = ?', o: ['9', '14', '21', '58'], a: 2, w: 'f(1) = 1, f(2) = 6, f(3) = 12 + 9 = 21.'},
    {q: 'Which rule does bad(n) = bad(n/3 + 1) + n − 1 break for n = 1?', o: ['base case rule', 'making-progress rule', 'it breaks no rule', 'it has no recursive call'], a: 1, w: 'bad(1) calls bad(1) again: no progress toward a base case.'},
    {q: 'Tail recursion means', o: ['the recursive call is the first statement', 'the recursive call is the last action of the function', 'two recursive calls are made', 'the function has no base case'], a: 1, w: 'Nothing remains after the call returns, so it can be replaced by a loop.'},
    {q: 'Extra space used by recursive fact(n) is', o: ['O(1)', 'O(log n)', 'O(n)', 'O(n!)'], a: 2, w: 'n + 1 frames are on the stack at the deepest point.'},
    {q: 'Which is NOT listed in your slides as an application of recursion?', o: ['factorial', 'GCD', 'binary equivalent of a decimal number', 'circular queue insertion'], a: 3, w: 'The slides list factorial, Fibonacci, GCD, binary conversion and Towers of Hanoi.'}
  ],
  exam: [
    {q: 'Explain the role of the stack in recursion with a suitable example. Show the contents of the stack at every step of the call fact(3). (10 marks)', m: 10, ans: String.raw`<p><b>Recursion (2 marks).</b> A function that calls itself; it needs a base case and must progress toward it.</p>
<p><b>Role of stack (4 marks).</b> Each call needs its own parameters, local variables and return address. The system stores them in an activation record and pushes it on the run-time stack. When the call finishes, its record is popped and control goes to the saved return address with the return value. Because the latest call always finishes first, LIFO is exactly right. Too many frames (missing base case) cause stack overflow.</p>
<p><b>Trace (4 marks).</b></p>
<div class="tw"><table><tr><th>Step</th><th>Stack</th><th>Event</th></tr>
<tr><td>1</td><td>fact(3)</td><td>push, needs fact(2)</td></tr><tr><td>2</td><td>fact(3) fact(2)</td><td>push, needs fact(1)</td></tr>
<tr><td>3</td><td>fact(3) fact(2) fact(1)</td><td>push, needs fact(0)</td></tr><tr><td>4</td><td>... fact(0)</td><td>returns 1, pop</td></tr>
<tr><td>5</td><td>fact(3) fact(2) fact(1)</td><td>1 × 1 = 1, pop</td></tr><tr><td>6</td><td>fact(3) fact(2)</td><td>2 × 1 = 2, pop</td></tr><tr><td>7</td><td>fact(3)</td><td>3 × 2 = 6, pop</td></tr></table></div>`},
    {q: 'Consider Algorithm Multiply(x, n): if n = 1 then return x else return x + Multiply(x, n − 1). (a) Formulate the recurrence for its computational time. (b) Prove its correctness by mathematical induction. (c) Trace Multiply(5, 4) showing the stack. (8 marks) [CAT-1 E1+TE1 2025-26, Q2(a) asks parts (a) and (b)]', m: 8, ans: String.raw`<p><b>(a) Recurrence (3 marks).</b> T(1) = c₁; T(n) = T(n − 1) + c₂ for n &gt; 1. Unrolling: T(n) = T(n − 2) + 2c₂ = ... = c₁ + (n − 1)c₂, so <b>T(n) = O(n)</b>. Space O(n) for the stack.</p>
<p><b>(b) Induction (3 marks).</b> Claim P(n): Multiply(x, n) = x·n for n ≥ 1. Base P(1): returns x = x·1. Hypothesis: P(k) holds. Step: Multiply(x, k + 1) = x + Multiply(x, k) = x + x·k = x(k + 1), so P(k + 1) holds. By induction P(n) holds for all n ≥ 1.</p>
<p><b>(c) Trace (2 marks).</b> Push M(5,4) → M(5,3) → M(5,2) → M(5,1) returns 5; then M(5,2) = 5 + 5 = 10, M(5,3) = 15, M(5,4) = <b>20</b>, popping one frame each time.</p>`},
    {q: 'Draw the recursion tree for fib(5). How many function calls are made, and what is the maximum depth of the stack? Why is naive recursion inefficient here? (6 marks)', m: 6, ans: String.raw`<p><b>Tree (3 marks).</b> fib(5) → fib(4), fib(3). fib(4) → fib(3), fib(2). Each fib(3) → fib(2), fib(1). Each fib(2) → fib(1), fib(0). Leaves are fib(1) and fib(0).</p>
<p><b>Counts (2 marks).</b> Calls C(n) = C(n − 1) + C(n − 2) + 1, C(0) = C(1) = 1: C(5) = <b>15</b>. fib(5) = 5. The deepest path fib(5) → fib(4) → fib(3) → fib(2) → fib(1) has <b>5 frames</b> (n frames).</p>
<p><b>Inefficiency (1 mark).</b> The same sub-problems (fib(3) twice, fib(2) three times) are recomputed; the number of calls grows exponentially (about 1.6ⁿ), although the stack depth is only O(n).</p>`},
    {q: 'Write recursive C functions for (i) GCD of two numbers and (ii) printing the binary equivalent of a decimal number. Trace each for gcd(84, 36) and binary(10). (6 marks)', m: 6, ans: String.raw`<pre><code>int gcd(int a, int b) { if (b == 0) return a; return gcd(b, a % b); }
void binary(int n)  { if (n &gt; 1) binary(n / 2); printf("%d", n % 2); }</code></pre>
<p><b>gcd(84, 36)</b>: → gcd(36, 12) → gcd(12, 0) → returns <b>12</b>.</p>
<p><b>binary(10)</b>: binary(10) → binary(5) → binary(2) → binary(1) prints 1; unwinding prints 2 % 2 = 0, 5 % 2 = 1, 10 % 2 = 0. Output <b>1010</b>.</p>
<p>Marks: 2 code + 1 trace each.</p>`},
    {q: 'Compare recursion and iteration. Write an iterative and a recursive function for the factorial and state the time and space complexity of each. (6 marks)', m: 6, ans: String.raw`<div class="tw"><table><tr><th class="l">Point</th><th class="l">Recursion</th><th class="l">Iteration</th></tr>
<tr><td class="l">Termination</td><td class="l">base case</td><td class="l">loop condition</td></tr><tr><td class="l">Memory</td><td class="l">O(depth) stack frames</td><td class="l">O(1)</td></tr>
<tr><td class="l">Overhead</td><td class="l">call/return per step</td><td class="l">none</td></tr><tr><td class="l">Risk</td><td class="l">stack overflow</td><td class="l">infinite loop</td></tr></table></div>
<pre><code>int factR(int n) { return n == 0 ? 1 : n * factR(n - 1); }   /* time O(n), space O(n) */
int factI(int n) { int f = 1; for (int i = 2; i &lt;= n; i++) f *= i; return f; } /* time O(n), space O(1) */</code></pre>
<p>3 marks comparison, 3 marks code with complexities.</p>`},
    {q: 'State the two fundamental rules of recursion. For each of the following say whether it terminates for n = 5 and why: (i) int f(int n){ if (n == 0) return 0; return n + f(n − 2); } (ii) int g(int n){ if (n &lt;= 0) return 0; return n + g(n − 2); } (5 marks)', m: 5, ans: String.raw`<p><b>Rules (2 marks).</b> (1) Base case solved without recursion. (2) Every recursive call makes progress toward a base case.</p>
<p><b>(i) (1.5 marks).</b> f(5) → f(3) → f(1) → f(−1) → f(−3) ... n never equals 0 for odd n, so the base case is never reached: infinite recursion and stack overflow.</p>
<p><b>(ii) (1.5 marks).</b> g(5) → g(3) → g(1) → g(−1) returns 0 because −1 ≤ 0. Terminates: 5 + 3 + 1 + 0 = <b>9</b>. The test n ≤ 0 catches both even and odd paths.</p>`}
  ],
  init: function (root) {
    var fn = root.querySelector('[data-x=fn]'), ia = root.querySelector('[data-x=a]'), ib = root.querySelector('[data-x=b]');
    var fig = root.querySelector('[data-x=fig]'), out = root.querySelector('[data-x=out]');
    var ev = [], k = 0, count = 0;
    function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
    function call(label, body) {
      count++; if (count > 60) throw new Error('too many calls');
      ev.push({t: 'c', l: label}); var r = body(); ev.push({t: 'r', l: label, v: r}); return r;
    }
    var F = {
      fact: function f(n) { return call('fact(' + n + ')', function () { return n === 0 ? 1 : n * f(n - 1); }); },
      fib: function f(n) { return call('fib(' + n + ')', function () { return n <= 1 ? n : f(n - 1) + f(n - 2); }); },
      gcd: function f(a, b) { return call('gcd(' + a + ', ' + b + ')', function () { return b === 0 ? a : f(b, a % b); }); },
      bin: function f(n) { return call('binary(' + n + ')', function () { var s = n > 1 ? f(Math.floor(n / 2)) : ''; ev.push({t: 'p', l: 'binary(' + n + ')', v: n % 2}); return s + (n % 2); }); },
      mul: function f(x, n) { return call('Multiply(' + x + ', ' + n + ')', function () { return n === 1 ? x : x + f(x, n - 1); }); },
      sum: function f(n) { return call('sumDigits(' + n + ')', function () { return n < 10 ? n : (n % 10) + f(Math.floor(n / 10)); }); }
    };
    function load() {
      ev = []; k = 0; count = 0;
      var a = parseInt(ia.value, 10), b = parseInt(ib.value, 10), f = fn.value;
      if (isNaN(a) || a < 0) a = 4;
      if (f === 'fact') a = Math.min(a, 8);
      if (f === 'fib') a = Math.min(a, 5);
      if (f === 'mul' && a < 1) a = 1;
      try {
        if (f === 'gcd') F.gcd(Math.min(a, 9999), isNaN(b) || b < 0 ? 18 : Math.min(b, 9999));
        else if (f === 'mul') F.mul(a, Math.max(1, Math.min(isNaN(b) ? 3 : b, 8)));
        else if (f === 'bin') F.bin(Math.min(a, 255));
        else if (f === 'sum') F.sum(Math.min(a, 999999));
        else F[f](a);
      } catch (e) { ev.push({t: 'x'}); }
      show();
    }
    function show() {
      var st = [], msg = 'Press Next event.', printed = '', maxd = 0;
      for (var i = 0; i < k; i++) {
        var e = ev[i];
        if (e.t === 'c') { st.push(e.l); msg = 'call ' + e.l + ': push a frame'; }
        else if (e.t === 'r') { st.pop(); msg = e.l + ' returns ' + e.v + ': pop its frame'; }
        else if (e.t === 'p') { printed += e.v; msg = e.l + ' prints ' + e.v; }
        else msg = 'Stopped: more than 60 calls.';
        if (st.length > maxd) maxd = st.length;
      }
      var n = Math.max(st.length, 1), h = n * 28 + 40, s = '<svg viewBox="0 0 300 ' + h + '" class="fig" role="img" aria-label="Call stack" style="max-width:300px">';
      s += '<rect x="60" y="' + (h - 34) + '" width="180" height="24" rx="4" class="s-purple f-purple" stroke-width="2"/><text x="150" y="' + (h - 17) + '" text-anchor="middle" font-size="12" class="t-purple">main()</text>';
      for (var j = 0; j < st.length; j++) {
        var y = h - 34 - (j + 1) * 28, top = j === st.length - 1;
        s += '<rect x="60" y="' + y + '" width="180" height="24" rx="4" class="' + (top ? 's-amber f-amber' : 's-blue f-blue') + '" stroke-width="2"/><text x="150" y="' + (y + 17) + '" text-anchor="middle" font-size="12" class="' + (top ? 't-amber' : 't-blue') + '">' + esc(st[j]) + '</text>';
      }
      fig.innerHTML = s + '</svg>';
      var last = ev.length && ev[ev.length - 2] ? ev[ev.length - 1] : null;
      out.innerHTML = 'Event ' + k + ' of ' + ev.length + ': ' + esc(msg) + ' · depth now ' + st.length + (printed ? ' · printed so far: <b>' + printed + '</b>' : '') + (k === ev.length && last && last.t === 'r' ? ' · <span class="tag green">result ' + esc(last.v) + '</span>' : '');
    }
    root.querySelector('[data-x=load]').addEventListener('click', load);
    fn.addEventListener('change', function () { var d = {fact: ['4', ''], fib: ['4', ''], gcd: ['48', '18'], bin: ['13', ''], mul: ['4', '3'], sum: ['4096', '']}[fn.value]; ia.value = d[0]; ib.value = d[1]; load(); });
    root.querySelector('[data-x=next]').addEventListener('click', function () { if (k < ev.length) k++; show(); });
    root.querySelector('[data-x=end]').addEventListener('click', function () { k = ev.length; show(); });
    load();
  }
});
COURSE.lessons.push({
  id: 'm1-7',
  mod: 1,
  title: 'Towers of Hanoi',
  min: 40,
  hy: true,
  html: String.raw`
<p class="lead">The Towers of Hanoi is the classic "stack-based application" from your slides: a puzzle that looks hard by hand but has a three-line recursive solution, whose cost $2^n - 1$ you must be able to derive.</p>

<h2>1. The problem (your class slides)</h2>
<div class="box def"><p class="t">Given, goal, conditions</p>
<p><b>Given:</b> three poles, and a set of discs of different sizes on the first pole, the smallest at the top.</p>
<p><b>Goal:</b> move all the discs from the left pole to the right one.</p>
<p><b>Conditions:</b> only one disc may be moved at a time; a disc can be placed either on an empty pole or on top of a <b>larger</b> disc.</p></div>

<svg viewBox="0 0 600 170" class="fig" role="img" aria-label="Three pegs A, B, C with three discs on A">
<g font-size="13">
<rect x="20" y="140" width="560" height="8" rx="3" class="d-gray"/>
<rect x="97" y="40" width="6" height="100" class="d-gray"/><rect x="297" y="40" width="6" height="100" class="d-gray"/><rect x="497" y="40" width="6" height="100" class="d-gray"/>
<rect x="40" y="116" width="120" height="22" rx="6" class="s-purple f-purple" stroke-width="2"/><text x="100" y="132" text-anchor="middle" class="t-purple">3</text>
<rect x="60" y="92" width="80" height="22" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="100" y="108" text-anchor="middle" class="t-blue">2</text>
<rect x="78" y="68" width="44" height="22" rx="6" class="s-amber f-amber" stroke-width="2"/><text x="100" y="84" text-anchor="middle" class="t-amber">1</text>
<text x="100" y="165" text-anchor="middle" fill="currentColor">A (source)</text>
<text x="300" y="165" text-anchor="middle" fill="currentColor">B (auxiliary)</text>
<text x="500" y="165" text-anchor="middle" fill="currentColor">C (destination)</text>
<text x="300" y="25" text-anchor="middle" class="t-mute">disc 1 is the smallest; a larger disc may never sit on a smaller one</text>
</g></svg>

<h2>2. The recursive idea</h2>
<p>Look at the <b>largest</b> disc n. It must move from A to C at some point, and at that moment all n − 1 smaller discs must be out of the way, stacked on B. So:</p>
<div class="box formula"><p class="t">Three steps</p>
<ol><li>Move the top <b>n − 1</b> discs from <b>source</b> to <b>auxiliary</b> (using destination as the spare).</li>
<li>Move disc <b>n</b> from <b>source</b> to <b>destination</b>.</li>
<li>Move the <b>n − 1</b> discs from <b>auxiliary</b> to <b>destination</b> (using source as the spare).</li></ol>
<p>Base case: n = 1, move the single disc directly.</p></div>

<svg viewBox="0 0 600 150" class="fig" role="img" aria-label="Three phases: n-1 discs to B, largest to C, n-1 discs onto C">
<g font-size="12">
<rect x="10" y="20" width="180" height="110" rx="10" class="s-blue f-blue" stroke-width="2"/>
<text x="100" y="42" text-anchor="middle" class="t-blue">Step 1</text>
<text x="100" y="66" text-anchor="middle" class="t-blue">TOH(n−1, A → B)</text>
<text x="100" y="88" text-anchor="middle" class="t-mute">smaller tower moves</text>
<text x="100" y="104" text-anchor="middle" class="t-mute">out of the way</text>
<rect x="210" y="20" width="180" height="110" rx="10" class="s-amber f-amber" stroke-width="2"/>
<text x="300" y="42" text-anchor="middle" class="t-amber">Step 2</text>
<text x="300" y="66" text-anchor="middle" class="t-amber">disc n: A → C</text>
<text x="300" y="88" text-anchor="middle" class="t-mute">exactly one move</text>
<text x="300" y="104" text-anchor="middle" class="t-mute">(the middle move)</text>
<rect x="410" y="20" width="180" height="110" rx="10" class="s-green f-green" stroke-width="2"/>
<text x="500" y="42" text-anchor="middle" class="t-green">Step 3</text>
<text x="500" y="66" text-anchor="middle" class="t-green">TOH(n−1, B → C)</text>
<text x="500" y="88" text-anchor="middle" class="t-mute">smaller tower lands</text>
<text x="500" y="104" text-anchor="middle" class="t-mute">on top of disc n</text>
<text x="300" y="146" text-anchor="middle" class="t-mute">moves: M(n−1) + 1 + M(n−1)</text>
</g></svg>

<pre><code>Algorithm TOH(n, source, dest, aux)
    if n = 1 then
        move disc 1 from source to dest
    else
        TOH(n - 1, source, aux, dest)
        move disc n from source to dest
        TOH(n - 1, aux, dest, source)
    end if</code></pre>

<pre><code>#include &lt;stdio.h&gt;
int moves = 0;
void toh(int n, char src, char dst, char aux) {
    if (n == 1) {
        printf("Move disc 1 from %c to %c\n", src, dst);
        moves++;
        return;
    }
    toh(n - 1, src, aux, dst);                       /* step 1 */
    printf("Move disc %d from %c to %c\n", n, src, dst);   /* step 2 */
    moves++;
    toh(n - 1, aux, dst, src);                       /* step 3 */
}
int main() {
    int n;
    printf("Number of discs: ");
    scanf("%d", &amp;n);
    toh(n, 'A', 'C', 'B');
    printf("Total moves: %d\n", moves);              /* 2^n - 1 */
    return 0;
}</code></pre>

<h2>3. Number of moves: derivation</h2>
<div class="box formula"><p class="t">Recurrence and closed form</p>
<p>$$M(1) = 1,\qquad M(n) = 2\,M(n-1) + 1 \quad (n \ge 2)$$</p>
<p>Back-substitution:</p>
<p>$$M(n) = 2M(n-1) + 1 = 4M(n-2) + 2 + 1 = 8M(n-3) + 4 + 2 + 1 = \dots$$</p>
<p>$$= 2^{n-1}M(1) + (2^{n-2} + \dots + 2 + 1) = 2^{n-1} + 2^{n-1} - 1 = 2^n - 1$$</p>
<p>Time complexity $O(2^n)$. Maximum stack depth $n$ (one frame per disc size), so space $O(n)$.</p></div>
<p><b>Proof by induction.</b> Base: M(1) = 1 = $2^1 - 1$. Step: if M(k) = $2^k - 1$, then M(k + 1) = 2($2^k - 1$) + 1 = $2^{k+1} - 1$. Also, $2^n - 1$ is the <b>minimum</b>: the largest disc must move at least once, and before and after that move the other n − 1 discs must be moved as a complete tower.</p>

<div class="tw"><table>
<tr><th>Discs n</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>10</th><th>20</th><th>64</th></tr>
<tr><td>Moves $2^n - 1$</td><td>1</td><td>3</td><td>7</td><td>15</td><td>31</td><td>63</td><td>1023</td><td>10,48,575</td><td class="r">≈ 1.8 × 10<sup>19</sup></td></tr>
</table></div>
<p>At one move per second, 64 discs would take about 585 billion years: exponential growth in action.</p>

<h2>4. Worked examples</h2>
<div class="wex"><p class="lab">Worked example 1 (from your class slides): n = 3, from A to C using B</p>
<p class="q">List all moves.</p>
<p class="sol">Solution</p>
<ol><li>Step 1, TOH(2, A, B, C): 1 A→C, 2 A→B, 1 C→B.</li>
<li>Step 2: disc 3 A→C.</li>
<li>Step 3, TOH(2, B, C, A): 1 B→A, 2 B→C, 1 A→C.</li></ol>
<p class="ans">Answer: 1 A→C, 2 A→B, 1 C→B, 3 A→C, 1 B→A, 2 B→C, 1 A→C (7 moves).</p></div>

<div class="steps">
<div class="st"><b>Start.</b> A: 3 2 1 &nbsp;|&nbsp; B: empty &nbsp;|&nbsp; C: empty</div>
<div class="st"><b>Move 1:</b> disc 1 A→C. &nbsp; A: 3 2 | B: — | C: 1</div>
<div class="st"><b>Move 2:</b> disc 2 A→B. &nbsp; A: 3 | B: 2 | C: 1</div>
<div class="st"><b>Move 3:</b> disc 1 C→B. &nbsp; A: 3 | B: 2 1 | C: — &nbsp; <span class="hl-b">(step 1 done: two discs parked on B)</span></div>
<div class="st"><b>Move 4:</b> disc 3 A→C. &nbsp; A: — | B: 2 1 | C: 3 &nbsp; <span class="hl-y">(the middle move)</span></div>
<div class="st"><b>Move 5:</b> disc 1 B→A. &nbsp; A: 1 | B: 2 | C: 3</div>
<div class="st"><b>Move 6:</b> disc 2 B→C. &nbsp; A: 1 | B: — | C: 3 2</div>
<div class="st"><b>Move 7:</b> disc 1 A→C. &nbsp; A: — | B: — | C: 3 2 1 &nbsp; <span class="hl-g">done in 7 = 2³ − 1 moves</span></div>
</div>

<div class="wex"><p class="lab">Worked example 2: n = 4</p>
<p class="q">List the moves for 4 discs from A to C using B.</p>
<p class="sol">Solution</p>
<ol><li>Step 1, TOH(3, A, B, C), moves 1 to 7: 1 A→B, 2 A→C, 1 B→C, 3 A→B, 1 C→A, 2 C→B, 1 A→B.</li>
<li>Step 2, move 8: disc 4 A→C.</li>
<li>Step 3, TOH(3, B, C, A), moves 9 to 15: 1 B→C, 2 B→A, 1 C→A, 3 B→C, 1 A→B, 2 A→C, 1 B→C.</li></ol>
<p class="ans">Answer: 15 moves; disc 4 moves once (move 8), disc 1 moves 8 times (every odd move).</p></div>

<div class="box tip"><p class="t">Patterns that save time in the exam</p>
<ul>
<li>The largest disc moves exactly once, at move $2^{n-1}$ (the middle).</li>
<li>Disc k moves $2^{n-k}$ times; disc 1 moves on every odd-numbered move.</li>
<li>First move: if n is <b>odd</b>, disc 1 goes straight to the destination; if n is <b>even</b>, it goes to the auxiliary.</li>
<li>The number of calls to TOH (with base case n = 1) is also $2^n - 1$, and the recursion depth is n.</li>
</ul></div>

<div class="wex"><p class="lab">Worked example 3: the call stack during TOH(3, A, C, B)</p>
<p class="q">Show how the stack of calls grows until the first move is printed, and how deep it gets.</p>
<p class="sol">Solution</p>
<ol><li>TOH(3, A, C, B) is pushed; it calls TOH(2, A, B, C) (step 1), which is pushed.</li>
<li>TOH(2, A, B, C) calls TOH(1, A, C, B), pushed. Stack: TOH(3) / TOH(2) / TOH(1).</li>
<li>TOH(1) prints "disc 1 A→C" and is popped. TOH(2) prints "disc 2 A→B", then pushes TOH(1, C, B, A), which prints "disc 1 C→B" and is popped.</li>
<li>TOH(2) is popped; TOH(3) prints "disc 3 A→C", and so on. The stack never holds more than 3 frames = n.</li></ol>
<p class="ans">Answer: maximum depth 3; each frame remembers its own n, source, dest, aux and where to resume (after step 1 or after step 3).</p></div>

<div class="wex"><p class="lab">Worked example 4: numerical questions</p>
<p class="q">(a) How many moves for 7 discs? (b) A puzzle took 255 moves; how many discs? (c) At move 32 of a 6-disc game, which disc moves?</p>
<p class="sol">Solution</p>
<ol><li>(a) $2^7 - 1 = 127$.</li>
<li>(b) $2^n - 1 = 255$ gives $2^n = 256$, n = 8.</li>
<li>(c) For n = 6 the middle move is $2^5 = 32$, which is the largest disc, disc 6.</li></ol>
<p class="ans">Answer: 127; 8 discs; disc 6.</p></div>

<div class="tool"><p class="tt">Towers of Hanoi player <span>recursive move generator</span></p>
<div class="row"><label>Discs <select data-x="n"><option>2</option><option selected>3</option><option>4</option><option>5</option><option>6</option></select></label>
<button type="button" class="btn p" data-x="next">Next move</button><button type="button" class="btn" data-x="back">Undo</button><button type="button" class="btn" data-x="fin">Finish</button><button type="button" class="btn" data-x="reset">Reset</button></div>
<div data-x="fig"></div>
<div class="out" data-x="out"></div>
<div class="out" data-x="list"></div>
</div>

<div class="box note"><p class="t">Beyond the syllabus: an iterative solution</p>
<p>Without recursion: on odd-numbered moves, move disc 1 one peg along a fixed cycle (A → C → B → A when n is odd, A → B → C → A when n is even); on even-numbered moves, make the only legal move that does not involve disc 1. It produces the same $2^n - 1$ moves.</p></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Swapping the pole roles in the recursive calls: step 1 is (source → aux, spare dest), step 3 is (aux → dest, spare source).</li>
<li>Writing the move count as $2^n$ or $2n - 1$: it is $2^n - 1$.</li>
<li>Saying the time is O(n): the number of moves is exponential, O($2^n$). Only the stack depth is n.</li>
<li>Forgetting the base case, so TOH(0) keeps calling TOH(−1).</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Three steps of TOH(n, S, D, A)</div><div class="bk">TOH(n−1, S, A, D); move disc n S→D; TOH(n−1, A, D, S).</div></div>
<div class="flip"><div class="fr">Recurrence for moves</div><div class="bk">M(n) = 2M(n − 1) + 1, M(1) = 1.</div></div>
<div class="flip"><div class="fr">Closed form</div><div class="bk">$2^n - 1$ moves; time O($2^n$).</div></div>
<div class="flip"><div class="fr">Stack depth</div><div class="bk">n frames: space O(n).</div></div>
<div class="flip"><div class="fr">Moves for n = 3, 4, 5</div><div class="bk">7, 15, 31.</div></div>
<div class="flip"><div class="fr">When does the largest disc move?</div><div class="bk">Once, at move $2^{n-1}$.</div></div>
<div class="flip"><div class="fr">First move for n = 3 (A to C)</div><div class="bk">Disc 1 A→C (n odd: smallest disc goes straight to the destination).</div></div>
<div class="flip"><div class="fr">Two conditions of the puzzle</div><div class="bk">One disc at a time; never a larger disc on a smaller one.</div></div>
</div>
`,
  quiz: [
    {q: 'Number of moves for Towers of Hanoi with 5 discs', o: ['25', '31', '32', '15'], a: 1, w: '$2^5 - 1 = 31$.'},
    {q: 'First move for n = 3 from A to C using B', o: ['disc 1 A→B', 'disc 1 A→C', 'disc 2 A→B', 'disc 1 B→C'], a: 1, w: 'n is odd, so disc 1 goes straight to the destination.'},
    {q: 'First move for n = 4 from A to C using B', o: ['disc 1 A→C', 'disc 1 A→B', 'disc 2 A→C', 'disc 4 A→C'], a: 1, w: 'n is even, so disc 1 goes to the auxiliary first.'},
    {q: 'The recurrence for the number of moves is', o: ['M(n) = M(n − 1) + 1', 'M(n) = 2M(n − 1) + 1', 'M(n) = 2M(n/2) + 1', 'M(n) = M(n − 1) + n'], a: 1, w: 'Two sub-towers of n − 1 discs plus one move of the largest disc.'},
    {q: 'In TOH(n, S, D, A), the first recursive call is', o: ['TOH(n − 1, S, D, A)', 'TOH(n − 1, S, A, D)', 'TOH(n − 1, A, D, S)', 'TOH(n, S, A, D)'], a: 1, w: 'Move n − 1 discs from source to the auxiliary, using the destination as the spare.'},
    {q: 'In TOH(n, S, D, A), the second recursive call is', o: ['TOH(n − 1, A, D, S)', 'TOH(n − 1, S, A, D)', 'TOH(n − 1, D, A, S)', 'TOH(n − 1, A, S, D)'], a: 0, w: 'Move the parked n − 1 discs from the auxiliary to the destination, using the source as the spare.'},
    {q: 'Maximum depth of the call stack for TOH with n discs', o: ['1', 'n', '$2^n$', '$2^n - 1$'], a: 1, w: 'Each nested call reduces n by 1 until n = 1.'},
    {q: 'Time complexity of the recursive Towers of Hanoi', o: ['O(n)', 'O(n²)', 'O(2ⁿ)', 'O(log n)'], a: 2, w: 'It makes $2^n - 1$ moves.'},
    {q: 'A Hanoi game finished in 63 moves. How many discs?', o: ['5', '6', '7', '63'], a: 1, w: '$2^6 - 1 = 63$.'},
    {q: 'In a 5-disc game, at which move does disc 5 move?', o: ['move 1', 'move 16', 'move 31', 'move 5'], a: 1, w: 'The largest disc moves once, at the middle move $2^{n-1} = 16$.'},
    {q: 'How many times does disc 1 move in a 4-disc game?', o: ['4', '7', '8', '15'], a: 2, w: 'Disc k moves $2^{n-k}$ times: $2^3 = 8$ (every odd move).'},
    {q: 'Move 4 of the 3-disc solution (A to C) is', o: ['disc 1 C→B', 'disc 3 A→C', 'disc 2 B→C', 'disc 1 B→A'], a: 1, w: 'The middle move $2^{3-1} = 4$ moves the largest disc.'},
    {q: 'Spot the error: "TOH needs O(2ⁿ) stack space because it makes 2ⁿ − 1 moves."', o: ['correct', 'wrong: moves are O(2ⁿ) but the stack is only n deep', 'wrong: it needs O(1) space', 'wrong: it makes 2ⁿ moves'], a: 1, w: 'Only one root-to-leaf chain of calls is active at a time.'}
  ],
  exam: [
    {q: 'State the Towers of Hanoi problem. Write a recursive algorithm to solve it and trace it for n = 3 discs (A to C using B). (10 marks)', m: 10, ans: String.raw`<p><b>Problem (2 marks).</b> Three poles; n discs of different sizes on the first pole, smallest on top. Move all discs to the last pole, one disc at a time, never placing a larger disc on a smaller one.</p>
<p><b>Algorithm (4 marks).</b></p>
<pre><code>TOH(n, S, D, A)
  if n = 1 then move disc 1 from S to D
  else
     TOH(n-1, S, A, D)
     move disc n from S to D
     TOH(n-1, A, D, S)</code></pre>
<p><b>Trace (4 marks).</b> TOH(3,A,C,B) → TOH(2,A,B,C): [1 A→C, 2 A→B, 1 C→B]; 3 A→C; TOH(2,B,C,A): [1 B→A, 2 B→C, 1 A→C]. Total <b>7 moves</b>.</p>`},
    {q: 'Derive the number of moves required by the Towers of Hanoi for n discs and prove the result by induction. What is the time and space complexity? (6 marks)', m: 6, ans: String.raw`<p><b>Recurrence (1 mark).</b> M(1) = 1, M(n) = 2M(n − 1) + 1.</p>
<p><b>Solution (2 marks).</b> M(n) = 2M(n−1) + 1 = 2²M(n−2) + 2 + 1 = ... = 2ⁿ⁻¹M(1) + 2ⁿ⁻² + ... + 1 = 2ⁿ⁻¹ + (2ⁿ⁻¹ − 1) = <b>2ⁿ − 1</b>.</p>
<p><b>Induction (2 marks).</b> Base n = 1: 1 = 2¹ − 1. If M(k) = 2ᵏ − 1 then M(k+1) = 2(2ᵏ − 1) + 1 = 2ᵏ⁺¹ − 1.</p>
<p><b>Complexity (1 mark).</b> Time O(2ⁿ); space O(n) for the recursion stack.</p>`},
    {q: 'List all the moves for 4 discs from peg A to peg C using peg B, and verify the count with the formula. (6 marks)', m: 6, ans: String.raw`<p>1: 1 A→B, 2: 2 A→C, 3: 1 B→C, 4: 3 A→B, 5: 1 C→A, 6: 2 C→B, 7: 1 A→B, <b>8: 4 A→C</b>, 9: 1 B→C, 10: 2 B→A, 11: 1 C→A, 12: 3 B→C, 13: 1 A→B, 14: 2 A→C, 15: 1 B→C.</p>
<p>Moves 1 to 7 = TOH(3, A, B, C); move 8 = largest disc; moves 9 to 15 = TOH(3, B, C, A). Count 15 = 2⁴ − 1. (5 marks list, 1 mark check.)</p>`},
    {q: 'Explain why the Towers of Hanoi is called a stack-based application. Show the stack of calls for TOH(3, A, C, B) up to the first move of disc 3. (5 marks)', m: 5, ans: String.raw`<p><b>Why (2 marks).</b> Each recursive call must remember n, the three pole names and where to resume (after the first recursive call or after the second). These are kept in activation records on the run-time stack; the most recent call always finishes first (LIFO). The discs on each pole also behave as stacks: only the top disc can be moved.</p>
<p><b>Stack trace (3 marks).</b> push TOH(3,A,C,B) → push TOH(2,A,B,C) → push TOH(1,A,C,B): print 1 A→C, pop → TOH(2) prints 2 A→B → push TOH(1,C,B,A): print 1 C→B, pop → pop TOH(2) → TOH(3) prints 3 A→C. Maximum depth 3.</p>`},
    {q: 'Write a C program for the Towers of Hanoi that prints every move and the total number of moves. What output does it give for n = 2? (5 marks)', m: 5, ans: String.raw`<pre><code>#include &lt;stdio.h&gt;
int moves = 0;
void toh(int n, char s, char d, char a) {
    if (n == 1) { printf("Move disc 1 from %c to %c\n", s, d); moves++; return; }
    toh(n - 1, s, a, d);
    printf("Move disc %d from %c to %c\n", n, s, d); moves++;
    toh(n - 1, a, d, s);
}
int main() { int n; scanf("%d", &amp;n); toh(n, 'A', 'C', 'B'); printf("Total moves: %d\n", moves); return 0; }</code></pre>
<p>Output for n = 2: Move disc 1 from A to B; Move disc 2 from A to C; Move disc 1 from B to C; Total moves: 3.</p>`},
    {q: 'Answer briefly: (a) moves for 10 discs; (b) discs if 511 moves were made; (c) which move is the only move of the largest disc for n = 7; (d) how many times disc 2 moves for n = 5. (4 marks)', m: 4, ans: String.raw`<p>(a) 2¹⁰ − 1 = <b>1023</b>. (b) 2ⁿ = 512 → <b>n = 9</b>. (c) Move 2⁶ = <b>64</b>. (d) Disc k moves 2ⁿ⁻ᵏ times: 2³ = <b>8</b>. One mark each.</p>`}
  ],
  init: function (root) {
    var sel = root.querySelector('[data-x=n]'), fig = root.querySelector('[data-x=fig]'), out = root.querySelector('[data-x=out]'), list = root.querySelector('[data-x=list]');
    var n = 3, moves = [], k = 0;
    var cols = ['amber', 'blue', 'green', 'purple', 'teal', 'pink'];
    function gen(m, s, d, a) { if (m === 1) { moves.push([1, s, d]); return; } gen(m - 1, s, a, d); moves.push([m, s, d]); gen(m - 1, a, d, s); }
    function state() {
      var p = {A: [], B: [], C: []};
      for (var i = n; i >= 1; i--) p.A.push(i);
      for (var j = 0; j < k; j++) { var mv = moves[j]; p[mv[2]].push(p[mv[1]].pop()); }
      return p;
    }
    function draw() {
      var p = state(), names = ['A', 'B', 'C'], s = '<svg viewBox="0 0 600 190" class="fig" role="img" aria-label="Hanoi pegs">';
      s += '<rect x="20" y="160" width="560" height="8" rx="3" class="d-gray"/>';
      for (var q = 0; q < 3; q++) {
        var cx = 100 + q * 200;
        s += '<rect x="' + (cx - 3) + '" y="40" width="6" height="120" class="d-gray"/>';
        s += '<text x="' + cx + '" y="184" text-anchor="middle" font-size="13" fill="currentColor">' + names[q] + (q === 0 ? ' (source)' : (q === 2 ? ' (dest)' : ' (aux)')) + '</text>';
        var pile = p[names[q]];
        for (var i = 0; i < pile.length; i++) {
          var d = pile[i], w = 30 + d * 22, y = 160 - (i + 1) * 18, c = cols[(d - 1) % cols.length];
          var last = k > 0 && moves[k - 1][0] === d && i === pile.length - 1 && moves[k - 1][2] === names[q];
          s += '<rect x="' + (cx - w / 2) + '" y="' + y + '" width="' + w + '" height="16" rx="5" class="s-' + c + ' f-' + c + '" stroke-width="' + (last ? 3 : 1.5) + '"/>';
          s += '<text x="' + cx + '" y="' + (y + 12) + '" text-anchor="middle" font-size="11" class="t-' + c + '">' + d + '</text>';
        }
      }
      fig.innerHTML = s + '</svg>';
      var total = moves.length;
      out.innerHTML = 'Move ' + k + ' of ' + total + ' (2^' + n + ' − 1 = ' + total + ')' + (k > 0 ? ' · last: disc ' + moves[k - 1][0] + ' ' + moves[k - 1][1] + ' → ' + moves[k - 1][2] : '') + (k === total ? ' · <span class="tag green">solved</span>' : '');
      var items = [];
      for (var t = 0; t < total; t++) items.push((t < k ? '<b>' : '<span class="t-mute">') + (t + 1) + ': ' + moves[t][0] + ' ' + moves[t][1] + '→' + moves[t][2] + (t < k ? '</b>' : '</span>'));
      list.innerHTML = items.join(' · ');
    }
    function reset() { n = parseInt(sel.value, 10) || 3; moves = []; gen(n, 'A', 'C', 'B'); k = 0; draw(); }
    root.querySelector('[data-x=next]').addEventListener('click', function () { if (k < moves.length) k++; draw(); });
    root.querySelector('[data-x=back]').addEventListener('click', function () { if (k > 0) k--; draw(); });
    root.querySelector('[data-x=fin]').addEventListener('click', function () { k = moves.length; draw(); });
    root.querySelector('[data-x=reset]').addEventListener('click', reset);
    sel.addEventListener('change', reset);
    reset();
  }
});
