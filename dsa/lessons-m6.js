/* BAITE102 Data Structures and Algorithms (exam paper code BACSE105) - Module 6: past papers and mock papers */

COURSE.lessons.push({
  id: "m6-1",
  mod: 6,
  title: "How the CAT-1, CAT-2 and FAT papers are set (with a topic-frequency table)",
  min: 25,
  hy: true,
  html: String.raw`<p class="lead">Before you practise, learn how your DSA papers are built: what each test covers, which topics keep coming back, how marks are split inside a 10-mark question, and how to budget your 90 minutes. Everything on this page comes from the two real CAT-1 papers you uploaded.</p>

<h2>1. The papers used in this module</h2>
<div class="tw"><table>
<tr><th>Label</th><th class="l">Paper</th><th>Date</th><th>Marks / time</th><th class="l">Layout</th></tr>
<tr><td class="b"><b>Paper A</b></td><td class="l">BACSE105 Data Structures and Algorithms, CAT-1, slot <b>E1+TE1</b>, Winter 2025-26</td><td>31.01.2026</td><td>50 / 90 min</td><td class="l">5 questions x 10 marks, all compulsory. Each question tagged with CO (course outcome) and BL (Bloom level 3 or 4).</td></tr>
<tr><td class="p"><b>Paper B</b></td><td class="l">BACSE105 Data Structures and Algorithms, CAT-1, slot <b>E2+TE2</b>, Winter 2025-26</td><td>31/01/2026</td><td>50 / 90 min</td><td class="l">5 questions x 10 marks, all compulsory. Each question tagged with its module number.</td></tr>
</table></div>
<div class="box note"><p class="t">What is not in your uploads</p><p>No CAT-2 or FAT paper for this course was supplied, so the CAT-2 and FAT descriptions below follow the standard VIT pattern (CAT = 50 marks in 90 minutes, FAT = 100 marks in 3 hours) and the style of the two CAT-1 papers. They are a well-founded expectation, not a copy of a real paper. If you get a CAT-2 or FAT paper, compare it with the mocks in lessons 4 and 5.</p></div>

<h2>2. The module numbers on the paper are not your module numbers</h2>
<p>Both papers are printed with the code <b>BACSE105</b>. In that numbering, <b>Module 1</b> is algorithm analysis and <b>Module 2</b> is linear and non-linear data structures. In your <b>BAITE102</b> syllabus, analysis sits in Module 3 and trees in Module 4. So the real CAT-1 on 31 January 2026 asked about topics that your syllabus spreads over four modules.</p>
<svg viewBox="0 0 600 280" class="fig" role="img" aria-label="Mapping between the module numbers printed on the BACSE105 paper and your BAITE102 modules" style="max-width:600px"><text x="10" y="16" class="t-mute" font-size="12" text-anchor="start">Paper code BACSE105 (module numbers printed on the paper)</text><text x="470" y="16" class="t-mute" font-size="12" text-anchor="middle">Your syllabus BAITE102</text><rect x="10" y="34" width="210" height="52" rx="8" class="s-purple f-purple" stroke-width="2"/><text x="115" y="56" class="t-purple" font-size="12" text-anchor="middle" font-weight="bold">Module 1 (on paper)</text><text x="115" y="74" class="t-purple" font-size="11" text-anchor="middle">complexity, recurrences</text><rect x="10" y="120" width="210" height="96" rx="8" class="s-teal f-teal" stroke-width="2"/><text x="115" y="142" class="t-teal" font-size="12" text-anchor="middle" font-weight="bold">Module 2 (on paper)</text><text x="115" y="160" class="t-teal" font-size="11" text-anchor="middle">stack, queue, circular queue</text><text x="115" y="176" class="t-teal" font-size="11" text-anchor="middle">linked list, polynomial</text><text x="115" y="192" class="t-teal" font-size="11" text-anchor="middle">BST, expression tree</text><rect x="350" y="30" width="240" height="34" rx="8" class="s-blue f-blue" stroke-width="2"/><text x="470" y="51" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">M1 Stacks and queues</text><rect x="350" y="76" width="240" height="34" rx="8" class="s-green f-green" stroke-width="2"/><text x="470" y="97" class="t-green" font-size="12" text-anchor="middle" font-weight="bold">M2 Linked lists</text><rect x="350" y="122" width="240" height="34" rx="8" class="s-purple f-purple" stroke-width="2"/><text x="470" y="143" class="t-purple" font-size="12" text-anchor="middle" font-weight="bold">M3 Sorting, searching, analysis</text><rect x="350" y="168" width="240" height="34" rx="8" class="s-amber f-amber" stroke-width="2"/><text x="470" y="189" class="t-amber" font-size="12" text-anchor="middle" font-weight="bold">M4 Trees and graphs</text><rect x="350" y="214" width="240" height="34" rx="8" class="s-gray f-gray" stroke-width="2"/><text x="470" y="235" class="t-gray" font-size="12" text-anchor="middle" font-weight="bold">M5 DP, greedy, backtracking</text><line x1="220" y1="60" x2="341" y2="135" class="s-purple" stroke-width="2"/><polygon class="d-purple" points="348,139 343,131 339,138"/><line x1="220" y1="150" x2="342" y2="52" class="s-teal" stroke-width="2"/><polygon class="d-teal" points="348,47 339,49 344,55"/><line x1="220" y1="168" x2="341" y2="97" class="s-teal" stroke-width="2"/><polygon class="d-teal" points="348,93 339,94 343,100"/><line x1="220" y1="192" x2="340" y2="185" class="s-teal" stroke-width="2"/><polygon class="d-teal" points="348,185 340,181 340,189"/><text x="300" y="268" class="t-red" font-size="11" text-anchor="middle">CAT-1 on 31 Jan 2026 drew from your M1, M2, M3 (analysis) and M4 (BST, expression tree)</text></svg>
<div class="box tip"><p class="t">What this means for your CAT-1</p><p>Do not skip <b>complexity analysis and recurrences</b> or <b>BST / expression trees</b> just because your syllabus calls them Module 3 and 4. In both real CAT-1 papers they were worth 60 of the 100 marks. The mock CAT-1 in lesson 3 follows your BAITE102 Modules 1 and 2; lesson 2 (solved past papers) and mock CAT-2 Q1 cover the analysis questions.</p></div>

<h2>3. How each test is set</h2>
<div class="tw"><table>
<tr><th>Test</th><th class="l">Syllabus (BAITE102 numbering)</th><th>Marks / time</th><th class="l">Pattern</th></tr>
<tr><td class="b"><b>CAT-1</b></td><td class="l">Modules 1 and 2 (stacks, queues, linked lists). The real papers also asked algorithm analysis (your M3) and BST / expression trees (your M4).</td><td>50 / 90 min</td><td class="l">Seen: 5 x 10 marks, all compulsory. 10-mark questions are often split 5 + 5 or 2 + 6 + 2. Every question asks you to trace, draw or write an algorithm.</td></tr>
<tr><td class="p"><b>CAT-2</b></td><td class="l">Modules 3 and 4 (sorting, searching, hashing, analysis; trees, AVL, heaps, graphs)</td><td>50 / 90 min</td><td class="l">Expected: 5 x 10 marks, at least two long traces (sorting pass-by-pass, AVL rotations, Dijkstra table), one analysis question.</td></tr>
<tr><td class="g"><b>FAT</b></td><td class="l">All modules 1 to 5 (DP, greedy, backtracking included)</td><td>100 / 3 hours</td><td class="l">Expected: 10 x 10 marks, all compulsory, roughly two per module.</td></tr>
</table></div>

<h2>4. Topic-frequency table (built from Papers A and B)</h2>
<p>Each cell names the question (and its marks). The colour shows the area: <span class="tag purple">analysis</span> <span class="tag blue">stacks and queues</span> <span class="tag green">linked lists</span> <span class="tag amber">trees</span>.</p>
<div class="tw"><table>
<tr><th class="l">Topic</th><th>Your module</th><th>Paper A (E1)</th><th>Paper B (E2)</th><th>Marks</th></tr>
<tr><td class="l p">Step-count analysis of iterative code: time and space complexity, loop complexity</td><td>M3</td><td>Q1(a) 5</td><td>Q2 10</td><td class="p"><b>15</b></td></tr>
<tr><td class="l p">Correctness by loop invariant</td><td>M3</td><td>Q1(b) 5</td><td>-</td><td class="p"><b>5</b></td></tr>
<tr><td class="l p">Recurrences: set up, recursion tree, master theorem, proof by induction</td><td>M3</td><td>Q2(a) 5, Q2(b) 5</td><td>Q1 10</td><td class="p"><b>20</b></td></tr>
<tr><td class="l b">Stack plus queues algorithm with a full trace</td><td>M1</td><td>Q3 10</td><td>-</td><td class="b"><b>10</b></td></tr>
<tr><td class="l b">Circular queue: trace with underflow / overflow, enqueue and dequeue algorithms</td><td>M1</td><td>-</td><td>Q3 10</td><td class="b"><b>10</b></td></tr>
<tr><td class="l g">Singly linked list: structure, insert at beginning / after a position, delete first, list vs array</td><td>M2</td><td>Q4 10</td><td>-</td><td class="g"><b>10</b></td></tr>
<tr><td class="l g">Polynomial addition with linked lists (algorithm, trace, diagrams)</td><td>M2</td><td>-</td><td>Q4 10</td><td class="g"><b>10</b></td></tr>
<tr><td class="l y">BST: build from a word, postorder, delete, insert, duplicate key</td><td>M4</td><td>Q5 10</td><td>-</td><td class="y"><b>10</b></td></tr>
<tr><td class="l y">Expression tree traversals, tree from inorder + preorder</td><td>M4</td><td>-</td><td>Q5 10</td><td class="y"><b>10</b></td></tr>
<tr class="hl"><td class="l"><b>Total</b></td><td></td><td>50</td><td>50</td><td><b>100</b></td></tr>
</table></div>
<svg viewBox="0 0 520 174" class="fig" role="img" aria-label="Marks by area across the two CAT-1 papers: analysis 40, stacks and queues 20, linked lists 20, trees 20 (out of 100)" style="max-width:520px"><text x="260" y="18" class="t-mute" font-size="12" text-anchor="middle">Marks asked per area (both CAT-1 papers, 100 marks in total)</text><text x="162" y="47" fill="currentColor" font-size="12" text-anchor="end">Algorithm analysis</text><rect x="170" y="30" width="260" height="26" rx="4" class="d-purple"/><text x="436" y="47" class="t-purple" font-size="12" text-anchor="start" font-weight="bold">40 marks</text><text x="162" y="83" fill="currentColor" font-size="12" text-anchor="end">Stacks and queues</text><rect x="170" y="66" width="130" height="26" rx="4" class="d-blue"/><text x="306" y="83" class="t-blue" font-size="12" text-anchor="start" font-weight="bold">20 marks</text><text x="162" y="119" fill="currentColor" font-size="12" text-anchor="end">Linked lists</text><rect x="170" y="102" width="130" height="26" rx="4" class="d-green"/><text x="306" y="119" class="t-green" font-size="12" text-anchor="start" font-weight="bold">20 marks</text><text x="162" y="155" fill="currentColor" font-size="12" text-anchor="end">Trees (BST, expression)</text><rect x="170" y="138" width="130" height="26" rx="4" class="d-amber"/><text x="306" y="155" class="t-amber" font-size="12" text-anchor="start" font-weight="bold">20 marks</text></svg>
<div class="cards">
<div class="card2 purple"><b>Analysis: 40%</b>Both papers opened with two analysis questions. Recurrences alone were 20 marks. Practise: step counts, $T(n)$ set-up, recursion tree, master theorem, loop invariants.</div>
<div class="card2 blue"><b>Every question had a trace</b>All ten questions asked you to trace, draw or show the structure after each step. A correct algorithm without a trace loses 3 to 5 marks.</div>
<div class="card2 green"><b>"Neat, clearly labelled diagram"</b>Paper A Q4, Q5 and Paper B Q4, Q5 say this in words. Boxes with arrows for lists, circles for tree nodes, labels for head / front / rear.</div>
<div class="card2 amber"><b>Bloom level 3 and 4</b>Paper A tags its questions BL3 (apply) and BL4 (analyse). Expect "trace", "derive", "develop", "explain why", not "define".</div>
</div>

<h2>5. What the question words ask you to write</h2>
<div class="tw"><table>
<tr><th>Word in the question</th><th class="l">What the examiner wants</th><th class="l">Example from your papers</th></tr>
<tr><td class="b">Derive / formulate</td><td class="l">Write the recurrence from the code line by line ($T(n) = \ldots$), then solve it.</td><td class="l">Paper B Q1, Paper A Q2(a)</td></tr>
<tr><td class="p">Trace / show step by step</td><td class="l">A table or a diagram after <b>every</b> operation: state of stack, queue, list, tree, indices.</td><td class="l">Paper A Q3, Paper B Q3, Q4</td></tr>
<tr><td class="g">Develop / write an algorithm</td><td class="l">Numbered pseudocode or C code with overflow / underflow checks and pointer updates.</td><td class="l">Paper A Q3, Q4(ii)</td></tr>
<tr><td class="y">Show correctness</td><td class="l">State a loop invariant (initialisation, maintenance, termination) or a proof by induction (base case, step).</td><td class="l">Paper A Q1(b), Q2(a)</td></tr>
<tr><td class="r">Explain why / observation</td><td class="l">One clear reason tied to the structure (e.g. a BST stores distinct keys, so a duplicate is not inserted).</td><td class="l">Paper A Q5(i), Q5(iv)</td></tr>
</table></div>

<h2>6. How marks are split inside a 10-mark question</h2>
<svg viewBox="0 0 540 82" class="fig" role="img" aria-label="A 10-mark answer is usually: definition 1-2 marks, algorithm 3, trace with diagram 3-4, result and complexity 1-2" style="max-width:540px"><text x="270" y="16" class="t-mute" font-size="12" text-anchor="middle">Anatomy of a 10-mark answer (typical split)</text><rect x="3" y="28" width="94" height="44" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="50" y="48" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">Define</text><text x="50" y="64" class="t-blue" font-size="11" text-anchor="middle">1-2 marks</text><rect x="103" y="28" width="134" height="44" rx="6" class="s-purple f-purple" stroke-width="2"/><text x="170" y="48" class="t-purple" font-size="12" text-anchor="middle" font-weight="bold">Algorithm / code</text><text x="170" y="64" class="t-purple" font-size="11" text-anchor="middle">3 marks</text><rect x="243" y="28" width="164" height="44" rx="6" class="s-amber f-amber" stroke-width="2"/><text x="325" y="48" class="t-amber" font-size="12" text-anchor="middle" font-weight="bold">Trace + diagram</text><text x="325" y="64" class="t-amber" font-size="11" text-anchor="middle">3-4 marks</text><rect x="413" y="28" width="124" height="44" rx="6" class="s-green f-green" stroke-width="2"/><text x="475" y="48" class="t-green" font-size="12" text-anchor="middle" font-weight="bold">Result + O( )</text><text x="475" y="64" class="t-green" font-size="11" text-anchor="middle">1-2 marks</text></svg>
<p>Paper A prints some splits: Q1 is 5 + 5, Q2 is 5 + 5, Q4 is 2 + 6 + 2. Where no split is printed, examiners usually follow the pattern above. Never leave a part blank: the definition and the diagram earn marks even if your trace goes wrong.</p>

<h2>7. Budget your time</h2>
<svg viewBox="0 0 540 82" class="fig" role="img" aria-label="Time plan: 5 minutes reading, about 17 minutes per question, 5 minutes checking" style="max-width:540px"><text x="270" y="16" class="t-mute" font-size="12" text-anchor="middle">90-minute CAT plan (50 marks, 5 questions)</text><rect x="10" y="28" width="29" height="30" class="s-gray f-gray" stroke-width="2"/><text x="24" y="47" class="t-gray" font-size="9" text-anchor="middle">Read</text><rect x="39" y="28" width="99" height="30" class="s-blue f-blue" stroke-width="2"/><text x="88" y="47" class="t-blue" font-size="11" text-anchor="middle" font-weight="bold">Q1</text><rect x="138" y="28" width="99" height="30" class="s-purple f-purple" stroke-width="2"/><text x="187" y="47" class="t-purple" font-size="11" text-anchor="middle" font-weight="bold">Q2</text><rect x="236" y="28" width="99" height="30" class="s-teal f-teal" stroke-width="2"/><text x="286" y="47" class="t-teal" font-size="11" text-anchor="middle" font-weight="bold">Q3</text><rect x="335" y="28" width="99" height="30" class="s-green f-green" stroke-width="2"/><text x="384" y="47" class="t-green" font-size="11" text-anchor="middle" font-weight="bold">Q4</text><rect x="433" y="28" width="70" height="30" class="s-amber f-amber" stroke-width="2"/><text x="468" y="47" class="t-amber" font-size="11" text-anchor="middle" font-weight="bold">Q5</text><rect x="503" y="28" width="29" height="30" class="s-red f-red" stroke-width="2"/><text x="518" y="47" class="t-red" font-size="9" text-anchor="middle">Check</text><text x="10" y="74" class="t-mute" font-size="10" text-anchor="middle">0</text><text x="39" y="74" class="t-mute" font-size="10" text-anchor="middle">5</text><text x="138" y="74" class="t-mute" font-size="10" text-anchor="middle">22</text><text x="236" y="74" class="t-mute" font-size="10" text-anchor="middle">39</text><text x="335" y="74" class="t-mute" font-size="10" text-anchor="middle">56</text><text x="433" y="74" class="t-mute" font-size="10" text-anchor="middle">73</text><text x="503" y="74" class="t-mute" font-size="10" text-anchor="middle">85</text><text x="532" y="74" class="t-mute" font-size="10" text-anchor="middle">90</text></svg>
<div class="box formula"><p class="t">Time per mark</p><p>CAT: $90 \text{ min} / 50 \text{ marks} = 1.8$ min per mark, so a 10-mark question gets about 17 minutes after 5 minutes of reading and 5 of checking. FAT: $180 / 100 = 1.8$ min per mark as well, so the same 17-18 minutes per 10-mark question.</p></div>

<h2>8. How to attack a trace question</h2>
<div class="steps">
<div class="st"><b>Step 1. Fix the convention first.</b> Write one line: "front = rear = -1 initially, size 5" or "BST with distinct keys, smaller to the left". Examiners accept any standard convention if it is stated and used consistently.</div>
<div class="st"><b>Step 2. Draw the empty structure</b> with indices / labels. For a circular queue, cells [0] to [4]; for a list, a head pointer to NULL.</div>
<div class="st"><b>Step 3. One row or one picture per operation.</b> Show the result of every operation, especially the error cases: underflow on an empty queue, overflow on a full one, a duplicate key in a BST.</div>
<div class="st"><b>Step 4. Box the final answer</b>: the remaining elements, the traversal string, the resulting polynomial.</div>
<div class="st"><b>Step 5. Add the complexity</b> of the operation in one line, e.g. "each enqueue and dequeue is $O(1)$". It is often worth the last mark.</div>
</div>

<h2>9. Paper blueprint tool</h2>
<div class="tool"><p class="tt">Paper blueprint <span>pick a test and your remaining days</span></p>
<div class="row"><select data-x="test"><option value="c1">CAT-1</option><option value="c2">CAT-2</option><option value="fat">FAT</option></select>
<input data-x="days" type="number" min="1" max="60" value="7" style="width:6em"> <span>days left</span>
<button class="btn p" data-x="go">Show plan</button></div>
<div class="out" data-x="out">Choose a test and press Show plan.</div></div>

<div class="box warn"><p class="t">Common mistakes in the real CAT-1 questions</p>
<ul>
<li>Paper B Q3 starts with a DEQUEUE on an <b>empty</b> queue: the answer is "underflow", not "nothing". Then six ENQUEUEs into a size-5 array: the sixth (23) is an <b>overflow</b>.</li>
<li>Paper B Q1 has only <b>constant</b> work per call: $T(n) = T(n/3) + T(2n/3) + c$ is $\Theta(n)$, not $\Theta(n \log n)$ (that answer is for $+\,n$ work).</li>
<li>Paper A Q5 says "ignore repeated occurrences": DATASTRUCTURE gives only 8 distinct keys D, A, T, S, R, U, C, E.</li>
<li>Paper A Q3 pushes values in input order, so they <b>pop in reverse</b>: the first value examined is 85, not 45.</li>
<li>Polynomial addition: terms whose coefficients cancel to 0 must not appear in the result list.</li>
</ul></div>

<div class="reveal"><button type="button" class="btn">Show the five-line revision priority list</button><div hidden>
<ol><li>Recurrences: recursion tree + master theorem (both papers, 20 marks).</li><li>Loop and step-count complexity, plus one loop invariant proof.</li><li>Circular queue trace and stack-to-queue algorithms with C code.</li><li>Singly linked list insert / delete with pointer diagrams, polynomial addition.</li><li>BST build / delete / traversals, expression tree traversals, tree from inorder + preorder.</li></ol></div></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">CAT marks and time</div><div class="bk">50 marks, 90 minutes, 5 compulsory questions of 10 marks.</div></div>
<div class="flip"><div class="fr">FAT marks and time</div><div class="bk">100 marks, 3 hours, all modules.</div></div>
<div class="flip"><div class="fr">Share of analysis in the real CAT-1 papers</div><div class="bk">40 of 100 marks (recurrences 20, step counts 15, loop invariant 5).</div></div>
<div class="flip"><div class="fr">Minutes per mark</div><div class="bk">1.8 in both CAT and FAT, about 17 minutes per 10-mark question.</div></div>
<div class="flip"><div class="fr">What "BL3" and "BL4" mean</div><div class="bk">Bloom level 3 = apply (trace, use); level 4 = analyse (derive, explain why, compare).</div></div>
<div class="flip"><div class="fr">Paper code vs course code</div><div class="bk">Papers say BACSE105; your syllabus is BAITE102. Module numbers on the paper follow BACSE105.</div></div>
<div class="flip"><div class="fr">The one thing every question asked</div><div class="bk">A trace or diagram after each step.</div></div>
<div class="flip"><div class="fr">Typical 10-mark split</div><div class="bk">Definition 1-2, algorithm 3, trace with diagram 3-4, result and complexity 1-2.</div></div>
</div>
`,
  quiz: [
    {q: "A stack follows which order?", o: ["FIFO", "LIFO", "Priority order", "Random order"], a: 1, w: "Last In, First Out: the most recently pushed element is popped first."},
    {q: "In the array stack with top = -1 initially and size MAX, when is the stack full?", o: ["top == 0", "top == MAX", "top == MAX - 1", "top == -1"], a: 2, w: "Indices run 0 to MAX-1, so the stack is full when top reaches MAX-1."},
    {q: "Postfix form of A + B * C is:", o: ["A B + C *", "A B C * +", "+ A * B C", "A B C + *"], a: 1, w: "* has higher precedence, so B C * is formed first and then added to A."},
    {q: "Value of the postfix expression 5 3 2 * + 4 - ?", o: ["7", "12", "6", "3"], a: 0, w: "3*2 = 6, 5+6 = 11, 11-4 = 7."},
    {q: "Minimum number of moves for Towers of Hanoi with 5 discs?", o: ["25", "31", "32", "63"], a: 1, w: "$2^n - 1 = 2^5 - 1 = 31$."},
    {q: "With front = rear = -1 initially (class slides), a circular queue of size MAX is full when:", o: ["rear == MAX - 1 only", "front == 0 and rear == MAX - 1, or front == rear + 1", "front == rear", "rear == -1"], a: 1, w: "Either the queue occupies 0..MAX-1 or rear has wrapped round to sit just behind front."},
    {q: "A linear (non-circular) array queue reports overflow even though cells at the front are free. Why?", o: ["front never moves", "The test rear == MAX - 1 ignores the freed cells before front", "Dequeue deletes from the rear", "The array is reallocated"], a: 1, w: "rear only moves forward; once it reaches MAX-1 the queue looks full. The circular queue fixes this by wrapping rear to 0."},
    {q: "Which structure does the system use to implement recursion?", o: ["Queue", "Stack", "Heap", "Hash table"], a: 1, w: "Each call pushes an activation record (parameters, locals, return address) on the call stack; it is popped on return."},
    {q: "In a priority queue used for single-processor job scheduling, which job runs next?", o: ["The one that arrived first", "The one with the highest priority", "The longest job", "The last one inserted"], a: 1, w: "Deletion from a priority queue always removes the highest-priority element; ties are broken by arrival order (FCFS)."},
    {q: "An input-restricted deque allows:", o: ["Insertion at both ends, deletion at one end", "Insertion at one end, deletion at both ends", "No deletions", "Insertion and deletion only in the middle"], a: 1, w: "Input-restricted: insert only at one end (rear) but delete from both ends."},
    {q: "The real CAT-1 papers (31 Jan 2026) gave how many of 100 marks to algorithm analysis?", o: ["10", "20", "40", "60"], a: 2, w: "Paper A Q1, Q2 and Paper B Q1, Q2 are all analysis: 4 x 10 = 40 marks."},
    {q: "Prefix form of (A + B) * C is:", o: ["* + A B C", "+ A * B C", "A B + C *", "* A + B C"], a: 0, w: "The operator comes before its operands: (A+B) becomes + A B, then * (+ A B) C."},
    {q: "Balancing symbols with a stack: what happens at a closing bracket?", o: ["Push it", "Pop and check the popped opening bracket matches; mismatch or empty stack means unbalanced", "Ignore it", "Clear the stack"], a: 1, w: "Opening symbols are pushed; each closing symbol must match the top of the stack."}
  ],
  exam: [
    {q: "State the three cases of the master theorem for $T(n) = aT(n/b) + f(n)$ and give one example of each. (5 marks)", m: 5, ans: String.raw`<p>Compare $f(n)$ with $n^{\log_b a}$ (the work done at the leaves of the recursion tree).</p>
<div class="tw"><table><tr><th>Case</th><th class="l">Condition</th><th>Result</th><th class="l">Example</th></tr>
<tr><td class="b">1</td><td class="l">$f(n) = O(n^{\log_b a - \epsilon})$ for some $\epsilon &gt; 0$ (leaves dominate)</td><td>$\Theta(n^{\log_b a})$</td><td class="l">$T(n) = 4T(n/2) + n$: $n^{\log_2 4} = n^2$, $f = n$ is smaller, so $\Theta(n^2)$</td></tr>
<tr><td class="p">2</td><td class="l">$f(n) = \Theta(n^{\log_b a})$ (all levels equal)</td><td>$\Theta(n^{\log_b a} \log n)$</td><td class="l">$T(n) = 2T(n/2) + n$ (merge sort): $\Theta(n \log n)$</td></tr>
<tr><td class="g">3</td><td class="l">$f(n) = \Omega(n^{\log_b a + \epsilon})$ and regularity $a f(n/b) \le c f(n)$ for some $c &lt; 1$ (root dominates)</td><td>$\Theta(f(n))$</td><td class="l">$T(n) = 2T(n/4) + n$ (Paper A Q2b): $n^{0.5}$ vs $n$, so $\Theta(n)$</td></tr></table></div>
<p>Marking: 1 mark for the comparison idea, 1 mark per case with result, 1 mark for examples.</p>`},
    {q: "What is a loop invariant? State the three properties you must prove and give the invariant for \"sum of an array\" (for i = 0 to n-1: s = s + a[i]). (5 marks)", m: 5, ans: String.raw`<p>A <b>loop invariant</b> is a statement about the variables that is true before the loop starts and after every iteration; together with the exit condition it proves the loop correct.</p>
<ol><li><b>Initialisation:</b> true before the first iteration.</li><li><b>Maintenance:</b> if true before an iteration, it is true after it.</li><li><b>Termination:</b> when the loop stops, the invariant plus the exit condition give the required result.</li></ol>
<p>For the array sum: <b>invariant</b> "at the start of the iteration with index $i$, $s = a[0] + \ldots + a[i-1]$".</p>
<ul><li>Initialisation: $i = 0$, $s = 0$ = empty sum. True.</li><li>Maintenance: the body adds $a[i]$, so $s = a[0] + \ldots + a[i]$, which is the invariant for $i+1$.</li><li>Termination: the loop stops at $i = n$, so $s = a[0] + \ldots + a[n-1]$, the full sum.</li></ul>
<p>Marking: 1 definition, 2 for the three properties, 2 for the example.</p>`},
    {q: "Differentiate a linear queue and a circular queue. Why does a linear array queue waste space? (5 marks)", m: 5, ans: String.raw`<div class="tw"><table><tr><th class="l">Linear queue</th><th class="l">Circular queue</th></tr>
<tr><td class="l">rear moves 0, 1, ..., MAX-1 and stops</td><td class="l">rear moves (rear + 1) mod MAX, wrapping to 0</td></tr>
<tr><td class="l">Full test: rear == MAX - 1</td><td class="l">Full test: front == (rear + 1) mod MAX (with front = rear = -1 for empty)</td></tr>
<tr><td class="l">Cells freed by dequeue are never reused</td><td class="l">Freed cells are reused after the wrap</td></tr>
<tr><td class="l">Can report overflow with free cells</td><td class="l">Overflow only when all MAX cells are occupied</td></tr></table></div>
<p>Space waste: after some dequeues, front has moved right, but the overflow test looks only at rear. Example (size 5): enqueue 5 items, dequeue 3; cells [0] to [2] are free, yet rear = 4 = MAX-1 so the next enqueue reports overflow.</p><p>Marking: 3 for four differences, 2 for the explanation with example.</p>`},
    {q: "Give two advantages and two disadvantages of a linked list compared with an array. (4 marks)", m: 4, ans: String.raw`<div class="cards"><div class="card2 green"><b>Advantages</b>1. Dynamic size: nodes are allocated with malloc as needed, no fixed MAX and no wasted reserved space. 2. Insertion and deletion at a known position only change pointers, $O(1)$, with no shifting of elements.</div><div class="card2 red"><b>Disadvantages</b>1. No random access: reaching the $k$-th element takes $O(k)$ traversal. 2. Extra memory for the link field in every node, and poorer cache locality.</div></div><p>Marking: 1 mark each.</p>`},
    {q: "State the BST property. Why does an inorder traversal of a BST list the keys in sorted order? (4 marks)", m: 4, ans: String.raw`<p><b>BST property:</b> for every node, every key in its left subtree is smaller than the node key and every key in its right subtree is larger (keys distinct).</p><p><b>Why inorder is sorted:</b> inorder visits left subtree, then the node, then the right subtree. By the property, everything printed before the node is smaller and everything after is larger; applying the same argument recursively to each subtree gives a fully ascending sequence. Example: the BST from DATASTRUCTURE (Paper A Q5) gives inorder A C D E R S T U.</p><p>Marking: 2 for the property, 2 for the reason.</p>`}
  ],
  init: function (root) {
    var sel = root.querySelector('[data-x=test]'), days = root.querySelector('[data-x=days]');
    var out = root.querySelector('[data-x=out]'), go = root.querySelector('[data-x=go]');
    if (!sel || !out || !go) return;
    var P = {
      c1: { name: 'CAT-1', marks: 50, mins: 90, q: 5, topics: ['Recurrences and step-count analysis (40% of the real papers)', 'Stack algorithms: infix/postfix, Towers of Hanoi, stack plus queue programs', 'Circular queue trace with underflow and overflow', 'Singly linked list insert/delete, polynomial addition', 'BST build/delete/traversals and expression trees'] },
      c2: { name: 'CAT-2', marks: 50, mins: 90, q: 5, topics: ['Asymptotic notation and recurrences', 'Sorting traces: bubble, insertion, selection, quick, merge, radix', 'Binary search and hashing (linear and quadratic probing, chaining)', 'Trees: BST, AVL rotations, heap sort, expression trees', 'Graphs: BFS, DFS, Dijkstra, Prim, Kruskal'] },
      fat: { name: 'FAT', marks: 100, mins: 180, q: 10, topics: ['Stacks and queues (M1)', 'Linked lists and polynomial addition (M2)', 'Analysis, sorting, searching, hashing (M3)', 'Trees and graphs (M4)', 'Matrix chain DP, Huffman coding, skip list, N-Queens (M5)'] }
    };
    go.addEventListener('click', function () {
      var p = P[sel.value] || P.c1;
      var d = parseInt(days.value, 10);
      if (!(d >= 1)) d = 1;
      if (d > 60) d = 60;
      var per = Math.round((p.mins - 10) / p.q);
      var html = '<p><b>' + p.name + '</b>: ' + p.marks + ' marks in ' + p.mins + ' minutes, ' + p.q + ' questions. Spend 5 minutes reading, about ' + per + ' minutes per 10-mark question, 5 minutes checking.</p><ol>';
      var n = p.topics.length, i, from, to;
      for (i = 0; i < n; i++) {
        from = Math.floor(i * d / n) + 1;
        to = Math.max(from, Math.floor((i + 1) * d / n));
        html += '<li>Day ' + from + (to > from ? ' to ' + to : '') + ': ' + p.topics[i] + '</li>';
      }
      html += '</ol><p>Keep the last evening for one full mock paper under time (lessons 3 to 5).</p>';
      out.innerHTML = html;
    });
  }
});

COURSE.lessons.push({
  id: "m6-2",
  mod: 6,
  title: "Real CAT-1 questions solved, grouped by module",
  min: 120,
  hy: true,
  html: String.raw`<p class="lead">All ten questions from your two real CAT-1 papers (31 January 2026), solved in full and grouped by <b>your BAITE102 module</b>. Try each one on paper first (about 17 minutes), then open the model answer and mark yourself with the split given at the end of each answer.</p>
<div class="tw"><table><tr><th>Your module</th><th class="l">Questions in this lesson</th><th>Marks</th></tr>
<tr><td class="b">M1 Stacks and queues</td><td class="l">Paper A Q3 (stack into two queues), Paper B Q3 (circular queue trace)</td><td>20</td></tr>
<tr><td class="g">M2 Linked lists</td><td class="l">Paper A Q4 (singly linked list operations), Paper B Q4 (polynomial addition)</td><td>20</td></tr>
<tr><td class="p">M3 Analysis</td><td class="l">Paper B Q1 (recursion tree), Paper B Q2 (loop complexity), Paper A Q1 (step count, loop invariants), Paper A Q2 (recurrence, induction, master theorem)</td><td>40</td></tr>
<tr><td class="y">M4 Trees</td><td class="l">Paper A Q5 (BST from a word), Paper B Q5 (expression tree, tree from two traversals)</td><td>20</td></tr></table></div>
<div class="box note"><p class="t">Your own words</p><p>The questions below are restated from the scanned papers, keeping every number and every requirement. Paper A is slot E1+TE1, Paper B is slot E2+TE2; both are BACSE105 CAT-1, Winter 2025-26.</p></div>

<h2>Module 1: stacks and queues</h2>
<h3>1. Stack into two queues</h3>
<div class="box exam"><p class="t">Asked in Paper A (CAT-1 E1+TE1, 31.01.2026) Q3, 10 marks</p><p>Develop an algorithm that reads n integers and pushes them onto a stack in the order entered, then reads a key. Pop the elements one at a time: if a popped element is greater than the key, enqueue it into queue q1; otherwise (less than or equal) enqueue it into queue q2. When the stack is empty, display q1 and q2. Trace the algorithm step by step for the input {45, 10, 75, 25, 90, 35, 65, 15, 85} with key = 35.</p></div><details class="ans"><summary>Show model answer</summary><p><b>Idea.</b> A stack reverses the input order (LIFO); each popped value is routed to one of two FIFO queues, so each queue keeps the <i>popped</i> order.</p>
<h3>Algorithm STACK_SPLIT (4 marks)</h3>
<ol>
<li>Set top = -1; f1 = r1 = -1; f2 = r2 = -1. Read n.</li>
<li>Repeat for i = 1 to n: read x; if top = MAX-1 print "overflow" and stop, else top = top + 1, STACK[top] = x.</li>
<li>Read key.</li>
<li>Repeat while top != -1:
 (a) x = STACK[top]; top = top - 1. &nbsp;[POP]
 (b) If x &gt; key then ENQUEUE(q1, x) else ENQUEUE(q2, x).</li>
<li>Display q1 from f1 to r1 and q2 from f2 to r2. Stop.</li>
</ol>
<p>ENQUEUE(q, x): if r = MAX-1 then overflow; else if f = -1 then f = 0; r = r + 1; q[r] = x.</p>
<h3>Trace for {45, 10, 75, 25, 90, 35, 65, 15, 85}, key = 35 (5 marks)</h3>
<p><b>Push phase:</b> the values are pushed in the order entered, so 45 is at the bottom (index 0) and 85 on top (index 8, top = 8).</p>
<svg viewBox="0 0 220 232" class="fig" role="img" aria-label="Stack after pushing 45 10 75 25 90 35 65 15 85: 85 is on top" style="max-width:220px"><text x="80" y="16" class="t-mute" font-size="12" text-anchor="middle">Stack after 9 pushes</text><rect x="40" y="200" width="80" height="22" class="s-blue f-blue" stroke-width="2"/><text x="80" y="215" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">45</text><text x="28" y="215" class="t-mute" font-size="10" text-anchor="end">[0]</text><rect x="40" y="178" width="80" height="22" class="s-blue f-blue" stroke-width="2"/><text x="80" y="193" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">10</text><text x="28" y="193" class="t-mute" font-size="10" text-anchor="end">[1]</text><rect x="40" y="156" width="80" height="22" class="s-blue f-blue" stroke-width="2"/><text x="80" y="171" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">75</text><text x="28" y="171" class="t-mute" font-size="10" text-anchor="end">[2]</text><rect x="40" y="134" width="80" height="22" class="s-blue f-blue" stroke-width="2"/><text x="80" y="149" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">25</text><text x="28" y="149" class="t-mute" font-size="10" text-anchor="end">[3]</text><rect x="40" y="112" width="80" height="22" class="s-blue f-blue" stroke-width="2"/><text x="80" y="127" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">90</text><text x="28" y="127" class="t-mute" font-size="10" text-anchor="end">[4]</text><rect x="40" y="90" width="80" height="22" class="s-blue f-blue" stroke-width="2"/><text x="80" y="105" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">35</text><text x="28" y="105" class="t-mute" font-size="10" text-anchor="end">[5]</text><rect x="40" y="68" width="80" height="22" class="s-blue f-blue" stroke-width="2"/><text x="80" y="83" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">65</text><text x="28" y="83" class="t-mute" font-size="10" text-anchor="end">[6]</text><rect x="40" y="46" width="80" height="22" class="s-blue f-blue" stroke-width="2"/><text x="80" y="61" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">15</text><text x="28" y="61" class="t-mute" font-size="10" text-anchor="end">[7]</text><rect x="40" y="24" width="80" height="22" class="s-amber f-amber" stroke-width="2"/><text x="80" y="39" class="t-amber" font-size="12" text-anchor="middle" font-weight="bold">85</text><text x="28" y="39" class="t-mute" font-size="10" text-anchor="end">[8]</text><text x="150" y="40" class="t-amber" font-size="12" text-anchor="start" font-weight="bold">top = 8</text><line x1="146" y1="36" x2="130" y2="36" class="s-amber" stroke-width="1"/><polygon class="d-amber" points="124,36 130,39 130,33"/><line x1="36" y1="222" x2="124" y2="222" stroke="currentColor" stroke-width="2"/></svg>
<p><b>Pop phase:</b> values come out in reverse order 85, 15, 65, 35, 90, 25, 75, 10, 45.</p>
<div class="tw"><table><tr><th>Pop #</th><th>Popped</th><th>top after</th><th>Test</th><th>Goes to</th><th class="l">q1 (front ... rear)</th><th class="l">q2 (front ... rear)</th></tr><tr><td>1</td><td>85</td><td>7</td><td>85 &gt; 35</td><td class="g">q1</td><td class="l">85</td><td class="l">-</td></tr><tr><td>2</td><td>15</td><td>6</td><td>15 &lt;= 35</td><td class="p">q2</td><td class="l">85</td><td class="l">15</td></tr><tr><td>3</td><td>65</td><td>5</td><td>65 &gt; 35</td><td class="g">q1</td><td class="l">85 65</td><td class="l">15</td></tr><tr><td>4</td><td>35</td><td>4</td><td>35 &lt;= 35</td><td class="p">q2</td><td class="l">85 65</td><td class="l">15 35</td></tr><tr><td>5</td><td>90</td><td>3</td><td>90 &gt; 35</td><td class="g">q1</td><td class="l">85 65 90</td><td class="l">15 35</td></tr><tr><td>6</td><td>25</td><td>2</td><td>25 &lt;= 35</td><td class="p">q2</td><td class="l">85 65 90</td><td class="l">15 35 25</td></tr><tr><td>7</td><td>75</td><td>1</td><td>75 &gt; 35</td><td class="g">q1</td><td class="l">85 65 90 75</td><td class="l">15 35 25</td></tr><tr><td>8</td><td>10</td><td>0</td><td>10 &lt;= 35</td><td class="p">q2</td><td class="l">85 65 90 75</td><td class="l">15 35 25 10</td></tr><tr><td>9</td><td>45</td><td>-1</td><td>45 &gt; 35</td><td class="g">q1</td><td class="l">85 65 90 75 45</td><td class="l">15 35 25 10</td></tr></table></div><svg viewBox="0 0 250 62" class="fig" role="img" aria-label="q1 holds 85 65 90 75 45" style="max-width:250px"><text x="4" y="16" class="t-mute" font-size="12" text-anchor="start">q1 (popped value &gt; 35)</text><rect x="10" y="26" width="46" height="30" class="s-green f-green" stroke-width="2"/><text x="33" y="46" class="t-green" font-size="12" text-anchor="middle" font-weight="bold">85</text><rect x="56" y="26" width="46" height="30" class="s-green f-green" stroke-width="2"/><text x="79" y="46" class="t-green" font-size="12" text-anchor="middle" font-weight="bold">65</text><rect x="102" y="26" width="46" height="30" class="s-green f-green" stroke-width="2"/><text x="125" y="46" class="t-green" font-size="12" text-anchor="middle" font-weight="bold">90</text><rect x="148" y="26" width="46" height="30" class="s-green f-green" stroke-width="2"/><text x="171" y="46" class="t-green" font-size="12" text-anchor="middle" font-weight="bold">75</text><rect x="194" y="26" width="46" height="30" class="s-green f-green" stroke-width="2"/><text x="217" y="46" class="t-green" font-size="12" text-anchor="middle" font-weight="bold">45</text></svg><svg viewBox="0 0 204 62" class="fig" role="img" aria-label="q2 holds 15 35 25 10" style="max-width:204px"><text x="4" y="16" class="t-mute" font-size="12" text-anchor="start">q2 (popped value &lt;= 35)</text><rect x="10" y="26" width="46" height="30" class="s-purple f-purple" stroke-width="2"/><text x="33" y="46" class="t-purple" font-size="12" text-anchor="middle" font-weight="bold">15</text><rect x="56" y="26" width="46" height="30" class="s-purple f-purple" stroke-width="2"/><text x="79" y="46" class="t-purple" font-size="12" text-anchor="middle" font-weight="bold">35</text><rect x="102" y="26" width="46" height="30" class="s-purple f-purple" stroke-width="2"/><text x="125" y="46" class="t-purple" font-size="12" text-anchor="middle" font-weight="bold">25</text><rect x="148" y="26" width="46" height="30" class="s-purple f-purple" stroke-width="2"/><text x="171" y="46" class="t-purple" font-size="12" text-anchor="middle" font-weight="bold">10</text></svg>
<p class="ans"><b>Output:</b> q1 = 85 65 90 75 45 &nbsp; and &nbsp; q2 = 15 35 25 10. Note 35 goes to q2 because the test for q1 is strictly "greater than".</p>
<h3>C program (optional but scores well)</h3>
<pre><code>#include &lt;stdio.h&gt;
#define MAX 50

int stack[MAX], top = -1;
int q1[MAX], f1 = -1, r1 = -1;
int q2[MAX], f2 = -1, r2 = -1;

void push(int x) {
    if (top == MAX - 1) { printf("Stack overflow\n"); return; }
    stack[++top] = x;
}
int pop(void) {
    if (top == -1) { printf("Stack underflow\n"); return -1; }
    return stack[top--];
}
void enqueue(int q[], int *f, int *r, int x) {
    if (*r == MAX - 1) { printf("Queue overflow\n"); return; }
    if (*f == -1) *f = 0;
    q[++(*r)] = x;
}
void display(const char *name, int q[], int f, int r) {
    int i;
    printf("%s: ", name);
    if (f == -1) { printf("empty\n"); return; }
    for (i = f; i &lt;= r; i++) printf("%d ", q[i]);
    printf("\n");
}
int main(void) {
    int n, i, x, key;
    printf("n: ");
    if (scanf("%d", &amp;n) != 1 || n &gt; MAX) return 1;
    for (i = 0; i &lt; n; i++) { scanf("%d", &amp;x); push(x); }
    printf("key: ");
    scanf("%d", &amp;key);
    while (top != -1) {
        x = pop();
        if (x &gt; key) enqueue(q1, &amp;f1, &amp;r1, x);
        else         enqueue(q2, &amp;f2, &amp;r2, x);
    }
    display("q1 (&gt; key)", q1, f1, r1);
    display("q2 (&lt;= key)", q2, f2, r2);
    return 0;
}</code></pre>
<p>Sample run: input 9, the nine values, key 35 printed <code>q1 (&gt; key): 85 65 90 75 45</code> and <code>q2 (&lt;= key): 15 35 25 10</code>.</p>
<p><b>Complexity (1 mark):</b> n pushes, n pops, n enqueues, each $O(1)$, so $O(n)$ time and $O(n)$ extra space for the stack and queues.</p>
<div class="box tip"><p class="t">Marking split (likely)</p><p>Algorithm 4, push trace with stack picture 1, pop trace table 3, final queues 1, complexity 1.</p></div></details>
<h3>2. Circular queue trace</h3>
<div class="box exam"><p class="t">Asked in Paper B (CAT-1 E2+TE2, 31/01/2026) Q3, 10 marks</p><p>A circular queue is implemented with an array of size 5 and is initially empty. First perform a DEQUEUE. Then ENQUEUE 45, 56, 67, 87, 12 and 23 in that order, and then perform DEQUEUE twice. Trace every operation, show the result of every DEQUEUE call and the elements in the queue after each operation. Also write the algorithm or pseudocode for ENQUEUE and DEQUEUE on a circular queue.</p></div><details class="ans"><summary>Show model answer</summary><p><b>Convention (state it first):</b> array QUEUE[0..4], MAX = 5, front = rear = -1 means empty (as in your class slides). The queue is full when front = 0 and rear = MAX-1, or when front = rear + 1.</p>
<h3>Trace (6 marks): tap through each operation</h3>
<div class="steps"><div class="st"><b>Operation 1: DEQUEUE</b> <span class="tag red">underflow</span> Queue empty (front = -1): report UNDERFLOW, nothing changes.<div class="tw"><table><tr><th>[0]</th><th>[1]</th><th>[2]</th><th>[3]</th><th>[4]</th></tr><tr><td class="">-</td><td class="">-</td><td class="">-</td><td class="">-</td><td class="">-</td></tr></table></div>front = -1, rear = -1</div><div class="st"><b>Operation 2: ENQUEUE 45</b> <span class="tag green">ok</span> rear = 0, queue[0] = 45. First element, so front = rear = 0.<div class="tw"><table><tr><th>[0] F R</th><th>[1]</th><th>[2]</th><th>[3]</th><th>[4]</th></tr><tr><td class="g">45</td><td class="">-</td><td class="">-</td><td class="">-</td><td class="">-</td></tr></table></div>front = 0, rear = 0</div><div class="st"><b>Operation 3: ENQUEUE 56</b> <span class="tag green">ok</span> rear = 1, queue[1] = 56.<div class="tw"><table><tr><th>[0] F</th><th>[1] R</th><th>[2]</th><th>[3]</th><th>[4]</th></tr><tr><td class="g">45</td><td class="y">56</td><td class="">-</td><td class="">-</td><td class="">-</td></tr></table></div>front = 0, rear = 1</div><div class="st"><b>Operation 4: ENQUEUE 67</b> <span class="tag green">ok</span> rear = 2, queue[2] = 67.<div class="tw"><table><tr><th>[0] F</th><th>[1]</th><th>[2] R</th><th>[3]</th><th>[4]</th></tr><tr><td class="g">45</td><td class="b">56</td><td class="y">67</td><td class="">-</td><td class="">-</td></tr></table></div>front = 0, rear = 2</div><div class="st"><b>Operation 5: ENQUEUE 87</b> <span class="tag green">ok</span> rear = 3, queue[3] = 87.<div class="tw"><table><tr><th>[0] F</th><th>[1]</th><th>[2]</th><th>[3] R</th><th>[4]</th></tr><tr><td class="g">45</td><td class="b">56</td><td class="b">67</td><td class="y">87</td><td class="">-</td></tr></table></div>front = 0, rear = 3</div><div class="st"><b>Operation 6: ENQUEUE 12</b> <span class="tag green">ok</span> rear = 4, queue[4] = 12.<div class="tw"><table><tr><th>[0] F</th><th>[1]</th><th>[2]</th><th>[3]</th><th>[4] R</th></tr><tr><td class="g">45</td><td class="b">56</td><td class="b">67</td><td class="b">87</td><td class="y">12</td></tr></table></div>front = 0, rear = 4</div><div class="st"><b>Operation 7: ENQUEUE 23</b> <span class="tag red">overflow</span> front = 0 and rear = MAX-1 = 4: queue FULL, report OVERFLOW. 23 is not stored.<div class="tw"><table><tr><th>[0] F</th><th>[1]</th><th>[2]</th><th>[3]</th><th>[4] R</th></tr><tr><td class="g">45</td><td class="b">56</td><td class="b">67</td><td class="b">87</td><td class="y">12</td></tr></table></div>front = 0, rear = 4</div><div class="st"><b>Operation 8: DEQUEUE</b> <span class="tag green">45</span> Returns 45; front moves to 1.<div class="tw"><table><tr><th>[0]</th><th>[1] F</th><th>[2]</th><th>[3]</th><th>[4] R</th></tr><tr><td class="">-</td><td class="g">56</td><td class="b">67</td><td class="b">87</td><td class="y">12</td></tr></table></div>front = 1, rear = 4</div><div class="st"><b>Operation 9: DEQUEUE</b> <span class="tag green">56</span> Returns 56; front moves to 2.<div class="tw"><table><tr><th>[0]</th><th>[1]</th><th>[2] F</th><th>[3]</th><th>[4] R</th></tr><tr><td class="">-</td><td class="">-</td><td class="g">67</td><td class="b">87</td><td class="y">12</td></tr></table></div>front = 2, rear = 4</div></div>
<div class="tw"><table><tr><th>#</th><th>Operation</th><th>Result</th><th>front</th><th>rear</th><th class="l">Queue contents (front to rear)</th></tr>
<tr><td>1</td><td>DEQUEUE</td><td class="r">UNDERFLOW</td><td>-1</td><td>-1</td><td class="l">empty</td></tr>
<tr><td>2</td><td>ENQUEUE 45</td><td class="g">stored at [0]</td><td>0</td><td>0</td><td class="l">45</td></tr>
<tr><td>3</td><td>ENQUEUE 56</td><td class="g">stored at [1]</td><td>0</td><td>1</td><td class="l">45 56</td></tr>
<tr><td>4</td><td>ENQUEUE 67</td><td class="g">stored at [2]</td><td>0</td><td>2</td><td class="l">45 56 67</td></tr>
<tr><td>5</td><td>ENQUEUE 87</td><td class="g">stored at [3]</td><td>0</td><td>3</td><td class="l">45 56 67 87</td></tr>
<tr><td>6</td><td>ENQUEUE 12</td><td class="g">stored at [4]</td><td>0</td><td>4</td><td class="l">45 56 67 87 12 (full)</td></tr>
<tr><td>7</td><td>ENQUEUE 23</td><td class="r">OVERFLOW</td><td>0</td><td>4</td><td class="l">45 56 67 87 12</td></tr>
<tr><td>8</td><td>DEQUEUE</td><td class="b">returns 45</td><td>1</td><td>4</td><td class="l">56 67 87 12</td></tr>
<tr><td>9</td><td>DEQUEUE</td><td class="b">returns 56</td><td>2</td><td>4</td><td class="l">67 87 12</td></tr></table></div><svg viewBox="0 0 260 250" class="fig" role="img" aria-label="Final circular queue: [2]=67 (front), [3]=87, [4]=12 (rear), cells 0 and 1 free" style="max-width:260px"><text x="130" y="16" class="t-mute" font-size="12" text-anchor="middle">Final state</text><path d="M130 35 A90 90 0 0 1 216 97 L180 109 A52 52 0 0 0 130 73 Z" class="s-gray f-gray" stroke-width="2"/><text x="172" y="72" class="t-gray" font-size="13" text-anchor="middle" font-weight="bold"></text><text x="191" y="45" class="t-mute" font-size="11" text-anchor="middle">[0]</text><path d="M216 97 A90 90 0 0 1 183 198 L161 167 A52 52 0 0 0 180 109 Z" class="s-gray f-gray" stroke-width="2"/><text x="198" y="151" class="t-gray" font-size="13" text-anchor="middle" font-weight="bold"></text><text x="229" y="161" class="t-mute" font-size="11" text-anchor="middle">[1]</text><path d="M183 198 A90 90 0 0 1 77 198 L99 167 A52 52 0 0 0 161 167 Z" class="s-green f-green" stroke-width="2"/><text x="130" y="200" class="t-green" font-size="13" text-anchor="middle" font-weight="bold">67</text><text x="130" y="233" class="t-mute" font-size="11" text-anchor="middle">[2]</text><path d="M77 198 A90 90 0 0 1 44 97 L80 109 A52 52 0 0 0 99 167 Z" class="s-blue f-blue" stroke-width="2"/><text x="62" y="151" class="t-blue" font-size="13" text-anchor="middle" font-weight="bold">87</text><text x="31" y="161" class="t-mute" font-size="11" text-anchor="middle">[3]</text><path d="M44 97 A90 90 0 0 1 130 35 L130 73 A52 52 0 0 0 80 109 Z" class="s-amber f-amber" stroke-width="2"/><text x="88" y="72" class="t-amber" font-size="13" text-anchor="middle" font-weight="bold">12</text><text x="69" y="45" class="t-mute" font-size="11" text-anchor="middle">[4]</text><text x="130" y="121" class="t-green" font-size="12" text-anchor="middle" font-weight="bold">F = 2</text><text x="130" y="139" class="t-amber" font-size="12" text-anchor="middle" font-weight="bold">R = 4</text></svg>
<p class="ans">Results of the DEQUEUE calls: 1st = underflow, 2nd = 45, 3rd = 56. Final queue: 67 87 12 (front = 2, rear = 4). ENQUEUE 23 overflowed.</p>
<div class="box note"><p class="t">Why this is still worth being circular</p><p>After the two dequeues, cells [0] and [1] are free. A further ENQUEUE 23 would now succeed: rear = 4 = MAX-1 and front != 0, so rear wraps to 0 and 23 goes into QUEUE[0]. A linear queue would still report overflow here.</p></div>
<h3>Algorithms (4 marks)</h3>
<div class="cards"><div class="card2 green"><b>ENQUEUE(x)</b>1. If (front = 0 and rear = MAX-1) or front = rear + 1: print "Overflow", return.<br>2. If front = -1: front = rear = 0.<br>3. Else if rear = MAX-1: rear = 0.<br>4. Else rear = rear + 1.<br>5. QUEUE[rear] = x.</div>
<div class="card2 blue"><b>DEQUEUE()</b>1. If front = -1: print "Underflow", return.<br>2. x = QUEUE[front].<br>3. If front = rear: front = rear = -1.<br>4. Else if front = MAX-1: front = 0.<br>5. Else front = front + 1.<br>6. Return x.</div></div>
<p>Compact form: rear = (rear + 1) % MAX and front = (front + 1) % MAX do the same wrap-round in one line.</p>
<pre><code>#include &lt;stdio.h&gt;
#define MAX 5

int queue[MAX];
int front = -1, rear = -1;

void enqueue(int x) {
    if ((front == 0 &amp;&amp; rear == MAX - 1) || (front == rear + 1)) {
        printf("ENQUEUE %d: OVERFLOW (queue full)\n", x);
        return;
    }
    if (front == -1)                 /* first element */
        front = rear = 0;
    else if (rear == MAX - 1)        /* wrap round */
        rear = 0;
    else
        rear = rear + 1;
    queue[rear] = x;
    printf("ENQUEUE %d: front=%d rear=%d\n", x, front, rear);
}

int dequeue(void) {
    int x;
    if (front == -1) {
        printf("DEQUEUE: UNDERFLOW (queue empty)\n");
        return -1;
    }
    x = queue[front];
    if (front == rear)               /* last element removed */
        front = rear = -1;
    else if (front == MAX - 1)       /* wrap round */
        front = 0;
    else
        front = front + 1;
    printf("DEQUEUE returns %d: front=%d rear=%d\n", x, front, rear);
    return x;
}

void display(void) {
    int i;
    if (front == -1) { printf("Queue: empty\n"); return; }
    printf("Queue:");
    for (i = front; ; i = (i + 1) % MAX) {
        printf(" %d", queue[i]);
        if (i == rear) break;
    }
    printf("\n");
}

int main(void) {
    int data[] = {45, 56, 67, 87, 12, 23};
    int i;
    dequeue();
    for (i = 0; i &lt; 6; i++) { enqueue(data[i]); display(); }
    dequeue(); display();
    dequeue(); display();
    return 0;
}</code></pre>
<p>Running this program printed exactly the trace above (underflow, five stores, overflow for 23, then 45 and 56 returned, final queue 67 87 12).</p>
<div class="box tip"><p class="t">Marking split (likely)</p><p>Underflow and overflow identified 2, state after each operation 4, enqueue algorithm 2, dequeue algorithm 2.</p></div></details>
<div class="tool"><p class="tt">Circular queue simulator <span>class-slide convention: front = rear = -1 when empty</span></p>
<div class="row"><span>size</span><input data-x="cqn" type="number" min="2" max="10" value="5" style="width:4em"><button class="btn" data-x="cqreset">Reset</button>
<input data-x="cqv" type="number" value="45" style="width:6em"><button class="btn p" data-x="cqenq">Enqueue</button><button class="btn" data-x="cqdeq">Dequeue</button></div>
<div class="out" data-x="cqout">Empty queue of size 5. Try the Paper B Q3 sequence: Dequeue, then 45 56 67 87 12 23, then Dequeue twice.</div></div>

<h2>Module 2: linked lists</h2>
<h3>3. Singly linked list operations</h3>
<div class="box exam"><p class="t">Asked in Paper A (CAT-1 E1+TE1) Q4, 10 marks (2 + 6 + 2)</p><p>(i) Describe a singly linked list and its internal structure with a neat labelled diagram. (2) (ii) Develop step-by-step algorithms, each illustrated with a diagram of the link changes, for: insertion of a node at the beginning; insertion in the middle (after a specified position); deletion of a node from the beginning. (6) (iii) Compare a singly linked list with an array: give two advantages that justify linked lists for dynamic memory management. (2)</p></div><details class="ans"><summary>Show model answer</summary><h3>(i) Concept and structure (2 marks)</h3>
<p>A <b>singly linked list</b> is a linear collection of <b>nodes</b> stored anywhere in memory. Each node has two fields: <b>data</b> and <b>next</b> (the address of the following node). A pointer <b>head</b> (START) holds the address of the first node; the last node's next is <b>NULL</b>. Traversal is one-way, from head to NULL.</p>
<svg viewBox="0 0 590 86" class="fig" role="img" aria-label="Singly linked list 10, 20, 30; each node has data and next; last next is NULL" style="max-width:590px"><text x="4" y="16" class="t-mute" font-size="12" text-anchor="start">Structure: head -&gt; [data | next] -&gt; ... -&gt; NULL</text><text x="22" y="49" class="t-acc" font-size="12" text-anchor="middle" font-weight="bold">head</text><line x1="36" y1="45" x2="41" y2="45" class="s-acc" stroke-width="2"/><polygon class="d-acc" points="48,45 41,42 41,48"/><rect x="50" y="30" width="56" height="30" rx="4" class="s-blue f-blue" stroke-width="2"/><text x="67" y="50" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">10</text><line x1="84" y1="30" x2="84" y2="60" class="s-blue" stroke-width="1"/><circle cx="95" cy="45" r="2" fill="currentColor"/><line x1="95" y1="45" x2="131" y2="45" stroke="currentColor" stroke-width="2"/><polygon fill="currentColor" points="138,45 131,42 131,48"/><rect x="140" y="30" width="56" height="30" rx="4" class="s-blue f-blue" stroke-width="2"/><text x="157" y="50" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">20</text><line x1="174" y1="30" x2="174" y2="60" class="s-blue" stroke-width="1"/><circle cx="185" cy="45" r="2" fill="currentColor"/><line x1="185" y1="45" x2="221" y2="45" stroke="currentColor" stroke-width="2"/><polygon fill="currentColor" points="228,45 221,42 221,48"/><rect x="230" y="30" width="56" height="30" rx="4" class="s-blue f-blue" stroke-width="2"/><text x="247" y="50" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">30</text><line x1="264" y1="30" x2="264" y2="60" class="s-blue" stroke-width="1"/><text x="305" y="49" class="t-red" font-size="11" text-anchor="middle" font-weight="bold">NULL</text><line x1="275" y1="45" x2="280" y2="45" class="s-red" stroke-width="2"/><polygon class="d-red" points="287,45 280,42 280,48"/><text x="4" y="80" class="t-mute" font-size="11" text-anchor="start">Each node = data field + next field (address of the next node). The last node has next = NULL.</text></svg><pre><code>struct node {
    int data;
    struct node *next;
};
struct node *head = NULL;   /* empty list */</code></pre>
<h3>(ii) Algorithms with diagrams (6 marks)</h3>
<div class="wex"><p class="lab">Insertion at the beginning</p><ol><li>Create node t (malloc); if t = NULL report "memory full".</li><li>t->data = x.</li><li>t->next = head &nbsp;(new node points to the old first node).</li><li>head = t &nbsp;(head points to the new node). Order matters: doing step 4 first loses the list.</li></ol><p class="ans">$O(1)$</p></div>
<svg viewBox="0 0 440 68" class="fig" role="img" aria-label="After inserting 5 at the beginning" style="max-width:440px"><text x="4" y="16" class="t-mute" font-size="12" text-anchor="start">Insert 5 at beginning: t-&gt;next = head; head = t</text><text x="22" y="49" class="t-acc" font-size="12" text-anchor="middle" font-weight="bold">head</text><line x1="36" y1="45" x2="41" y2="45" class="s-acc" stroke-width="2"/><polygon class="d-acc" points="48,45 41,42 41,48"/><rect x="50" y="30" width="56" height="30" rx="4" class="s-green f-green" stroke-width="2"/><text x="67" y="50" class="t-green" font-size="12" text-anchor="middle" font-weight="bold">5</text><line x1="84" y1="30" x2="84" y2="60" class="s-green" stroke-width="1"/><circle cx="95" cy="45" r="2" fill="currentColor"/><line x1="95" y1="45" x2="131" y2="45" stroke="currentColor" stroke-width="2"/><polygon fill="currentColor" points="138,45 131,42 131,48"/><rect x="140" y="30" width="56" height="30" rx="4" class="s-blue f-blue" stroke-width="2"/><text x="157" y="50" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">10</text><line x1="174" y1="30" x2="174" y2="60" class="s-blue" stroke-width="1"/><circle cx="185" cy="45" r="2" fill="currentColor"/><line x1="185" y1="45" x2="221" y2="45" stroke="currentColor" stroke-width="2"/><polygon fill="currentColor" points="228,45 221,42 221,48"/><rect x="230" y="30" width="56" height="30" rx="4" class="s-blue f-blue" stroke-width="2"/><text x="247" y="50" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">20</text><line x1="264" y1="30" x2="264" y2="60" class="s-blue" stroke-width="1"/><circle cx="275" cy="45" r="2" fill="currentColor"/><line x1="275" y1="45" x2="311" y2="45" stroke="currentColor" stroke-width="2"/><polygon fill="currentColor" points="318,45 311,42 311,48"/><rect x="320" y="30" width="56" height="30" rx="4" class="s-blue f-blue" stroke-width="2"/><text x="337" y="50" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">30</text><line x1="354" y1="30" x2="354" y2="60" class="s-blue" stroke-width="1"/><text x="395" y="49" class="t-red" font-size="11" text-anchor="middle" font-weight="bold">NULL</text><line x1="365" y1="45" x2="370" y2="45" class="s-red" stroke-width="2"/><polygon class="d-red" points="377,45 370,42 370,48"/></svg>
<div class="wex"><p class="lab">Insertion in the middle (after a specified position pos)</p><ol><li>p = head; repeat pos-1 times: p = p->next. If p becomes NULL: "position does not exist", stop.</li><li>Create t, t->data = x.</li><li>t->next = p->next &nbsp;(new node points to p's old successor).</li><li>p->next = t.</li></ol><p class="ans">$O(pos)$ for the walk, $O(1)$ for the link change</p></div>
<svg viewBox="0 0 530 68" class="fig" role="img" aria-label="After inserting 15 after position 2" style="max-width:530px"><text x="4" y="16" class="t-mute" font-size="12" text-anchor="start">Insert 15 after position 2 (p = node 10): t-&gt;next = p-&gt;next; p-&gt;next = t</text><text x="22" y="49" class="t-acc" font-size="12" text-anchor="middle" font-weight="bold">head</text><line x1="36" y1="45" x2="41" y2="45" class="s-acc" stroke-width="2"/><polygon class="d-acc" points="48,45 41,42 41,48"/><rect x="50" y="30" width="56" height="30" rx="4" class="s-blue f-blue" stroke-width="2"/><text x="67" y="50" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">5</text><line x1="84" y1="30" x2="84" y2="60" class="s-blue" stroke-width="1"/><circle cx="95" cy="45" r="2" fill="currentColor"/><line x1="95" y1="45" x2="131" y2="45" stroke="currentColor" stroke-width="2"/><polygon fill="currentColor" points="138,45 131,42 131,48"/><rect x="140" y="30" width="56" height="30" rx="4" class="s-blue f-blue" stroke-width="2"/><text x="157" y="50" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">10</text><line x1="174" y1="30" x2="174" y2="60" class="s-blue" stroke-width="1"/><circle cx="185" cy="45" r="2" fill="currentColor"/><line x1="185" y1="45" x2="221" y2="45" stroke="currentColor" stroke-width="2"/><polygon fill="currentColor" points="228,45 221,42 221,48"/><rect x="230" y="30" width="56" height="30" rx="4" class="s-green f-green" stroke-width="2"/><text x="247" y="50" class="t-green" font-size="12" text-anchor="middle" font-weight="bold">15</text><line x1="264" y1="30" x2="264" y2="60" class="s-green" stroke-width="1"/><circle cx="275" cy="45" r="2" fill="currentColor"/><line x1="275" y1="45" x2="311" y2="45" stroke="currentColor" stroke-width="2"/><polygon fill="currentColor" points="318,45 311,42 311,48"/><rect x="320" y="30" width="56" height="30" rx="4" class="s-blue f-blue" stroke-width="2"/><text x="337" y="50" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">20</text><line x1="354" y1="30" x2="354" y2="60" class="s-blue" stroke-width="1"/><circle cx="365" cy="45" r="2" fill="currentColor"/><line x1="365" y1="45" x2="401" y2="45" stroke="currentColor" stroke-width="2"/><polygon fill="currentColor" points="408,45 401,42 401,48"/><rect x="410" y="30" width="56" height="30" rx="4" class="s-blue f-blue" stroke-width="2"/><text x="427" y="50" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">30</text><line x1="444" y1="30" x2="444" y2="60" class="s-blue" stroke-width="1"/><text x="485" y="49" class="t-red" font-size="11" text-anchor="middle" font-weight="bold">NULL</text><line x1="455" y1="45" x2="460" y2="45" class="s-red" stroke-width="2"/><polygon class="d-red" points="467,45 460,42 460,48"/></svg>
<div class="wex"><p class="lab">Deletion from the beginning</p><ol><li>If head = NULL: "underflow", stop.</li><li>t = head.</li><li>head = head->next.</li><li>free(t).</li></ol><p class="ans">$O(1)$</p></div>
<svg viewBox="0 0 536 68" class="fig" role="img" aria-label="After deleting the first node: head now points to 10; node 5 was freed" style="max-width:536px"><text x="4" y="16" class="t-mute" font-size="12" text-anchor="start">After delete first: head = head-&gt;next moved head to 10 (amber); old node 5 freed</text><text x="22" y="49" class="t-acc" font-size="12" text-anchor="middle" font-weight="bold">head</text><line x1="36" y1="45" x2="41" y2="45" class="s-acc" stroke-width="2"/><polygon class="d-acc" points="48,45 41,42 41,48"/><rect x="50" y="30" width="56" height="30" rx="4" class="s-amber f-amber" stroke-width="2"/><text x="67" y="50" class="t-amber" font-size="12" text-anchor="middle" font-weight="bold">10</text><line x1="84" y1="30" x2="84" y2="60" class="s-amber" stroke-width="1"/><circle cx="95" cy="45" r="2" fill="currentColor"/><line x1="95" y1="45" x2="131" y2="45" stroke="currentColor" stroke-width="2"/><polygon fill="currentColor" points="138,45 131,42 131,48"/><rect x="140" y="30" width="56" height="30" rx="4" class="s-blue f-blue" stroke-width="2"/><text x="157" y="50" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">15</text><line x1="174" y1="30" x2="174" y2="60" class="s-blue" stroke-width="1"/><circle cx="185" cy="45" r="2" fill="currentColor"/><line x1="185" y1="45" x2="221" y2="45" stroke="currentColor" stroke-width="2"/><polygon fill="currentColor" points="228,45 221,42 221,48"/><rect x="230" y="30" width="56" height="30" rx="4" class="s-blue f-blue" stroke-width="2"/><text x="247" y="50" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">20</text><line x1="264" y1="30" x2="264" y2="60" class="s-blue" stroke-width="1"/><circle cx="275" cy="45" r="2" fill="currentColor"/><line x1="275" y1="45" x2="311" y2="45" stroke="currentColor" stroke-width="2"/><polygon fill="currentColor" points="318,45 311,42 311,48"/><rect x="320" y="30" width="56" height="30" rx="4" class="s-blue f-blue" stroke-width="2"/><text x="337" y="50" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">30</text><line x1="354" y1="30" x2="354" y2="60" class="s-blue" stroke-width="1"/><text x="395" y="49" class="t-red" font-size="11" text-anchor="middle" font-weight="bold">NULL</text><line x1="365" y1="45" x2="370" y2="45" class="s-red" stroke-width="2"/><polygon class="d-red" points="377,45 370,42 370,48"/></svg><pre><code>#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;

struct node {
    int data;
    struct node *next;
};
struct node *head = NULL;

struct node *newnode(int x) {
    struct node *t = (struct node *)malloc(sizeof(struct node));
    if (t == NULL) { printf("Memory full\n"); exit(1); }
    t-&gt;data = x; t-&gt;next = NULL;
    return t;
}

void insert_begin(int x) {
    struct node *t = newnode(x);
    t-&gt;next = head;          /* 1. new node points to old first node */
    head = t;                /* 2. head points to new node           */
}

/* insert x after the node at position pos (positions start at 1) */
void insert_after(int pos, int x) {
    struct node *p = head, *t;
    int i;
    for (i = 1; i &lt; pos &amp;&amp; p != NULL; i++)
        p = p-&gt;next;
    if (p == NULL) { printf("Position %d does not exist\n", pos); return; }
    t = newnode(x);
    t-&gt;next = p-&gt;next;       /* 1. new node points to p's successor */
    p-&gt;next = t;             /* 2. p points to new node             */
}

void delete_begin(void) {
    struct node *t;
    if (head == NULL) { printf("Underflow: list empty\n"); return; }
    t = head;
    head = head-&gt;next;       /* 1. head moves to second node */
    printf("Deleted %d\n", t-&gt;data);
    free(t);                 /* 2. old first node returned   */
}

void display(void) {
    struct node *p;
    for (p = head; p != NULL; p = p-&gt;next) printf("%d -&gt; ", p-&gt;data);
    printf("NULL\n");
}

int main(void) {
    insert_begin(30); insert_begin(20); insert_begin(10); display();
    insert_begin(5);  display();
    insert_after(2, 15); display();
    delete_begin(); display();
    insert_after(9, 99);
    return 0;
}</code></pre>
<p>Output of the program: <code>10 -&gt; 20 -&gt; 30</code>, then <code>5 -&gt; 10 -&gt; 20 -&gt; 30</code>, then <code>5 -&gt; 10 -&gt; 15 -&gt; 20 -&gt; 30</code>, then "Deleted 5" and <code>10 -&gt; 15 -&gt; 20 -&gt; 30</code>; inserting after position 9 prints "Position 9 does not exist".</p>
<h3>(iii) Linked list vs array: two advantages for dynamic memory (2 marks)</h3>
<div class="cards"><div class="card2 green"><b>1. Size grows and shrinks at run time</b>Nodes are created with malloc and returned with free, so there is no fixed MAX, no overflow while memory lasts, and no space reserved in advance.</div><div class="card2 blue"><b>2. Cheap insertion and deletion</b>Only two pointers change; an array must shift up to n elements ($O(n)$) to open or close a gap.</div></div>
<div class="box tip"><p class="t">Marking split (printed on the paper)</p><p>(i) 2 marks, (ii) 6 marks (2 per operation: algorithm + diagram), (iii) 2 marks.</p></div></details>
<h3>4. Polynomial addition</h3>
<div class="box exam"><p class="t">Asked in Paper B (CAT-1 E2+TE2) Q4, 10 marks</p><p>Two polynomials are stored as singly linked lists, each node holding a coefficient and an exponent: $P_1(x) = 5x^3 + 4x^2 + 2x + 1$ and $P_2(x) = 3x^3 + 2x^2 - 6$. Write an algorithm for polynomial addition using this representation and trace it step by step, showing how terms with the same exponent are compared and combined. Draw neat linked-list diagrams for $P_1$, $P_2$ and the result.</p></div><details class="ans"><summary>Show model answer</summary><p><b>Representation:</b> each term is a node with three fields: COEF, EXP and NEXT, kept in <b>decreasing order of exponent</b>. Only non-zero terms are stored.</p>
<svg viewBox="0 0 576 68" class="fig" role="img" aria-label="P1 = 5x^3 + 4x^2 + 2x + 1 as nodes (coef, exp)" style="max-width:576px"><text x="4" y="16" class="t-mute" font-size="12" text-anchor="start">P1(x) = 5x³ + 4x² + 2x + 1   (node = coef | exp | next)</text><text x="22" y="49" class="t-acc" font-size="12" text-anchor="middle" font-weight="bold">P1</text><line x1="36" y1="45" x2="41" y2="45" class="s-acc" stroke-width="2"/><polygon class="d-acc" points="48,45 41,42 41,48"/><rect x="50" y="30" width="90" height="30" rx="4" class="s-blue f-blue" stroke-width="2"/><text x="67" y="50" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">5</text><line x1="84" y1="30" x2="84" y2="60" class="s-blue" stroke-width="1"/><text x="101" y="50" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">3</text><line x1="118" y1="30" x2="118" y2="60" class="s-blue" stroke-width="1"/><circle cx="129" cy="45" r="2" fill="currentColor"/><line x1="129" y1="45" x2="165" y2="45" stroke="currentColor" stroke-width="2"/><polygon fill="currentColor" points="172,45 165,42 165,48"/><rect x="174" y="30" width="90" height="30" rx="4" class="s-blue f-blue" stroke-width="2"/><text x="191" y="50" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">4</text><line x1="208" y1="30" x2="208" y2="60" class="s-blue" stroke-width="1"/><text x="225" y="50" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">2</text><line x1="242" y1="30" x2="242" y2="60" class="s-blue" stroke-width="1"/><circle cx="253" cy="45" r="2" fill="currentColor"/><line x1="253" y1="45" x2="289" y2="45" stroke="currentColor" stroke-width="2"/><polygon fill="currentColor" points="296,45 289,42 289,48"/><rect x="298" y="30" width="90" height="30" rx="4" class="s-blue f-blue" stroke-width="2"/><text x="315" y="50" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">2</text><line x1="332" y1="30" x2="332" y2="60" class="s-blue" stroke-width="1"/><text x="349" y="50" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">1</text><line x1="366" y1="30" x2="366" y2="60" class="s-blue" stroke-width="1"/><circle cx="377" cy="45" r="2" fill="currentColor"/><line x1="377" y1="45" x2="413" y2="45" stroke="currentColor" stroke-width="2"/><polygon fill="currentColor" points="420,45 413,42 413,48"/><rect x="422" y="30" width="90" height="30" rx="4" class="s-blue f-blue" stroke-width="2"/><text x="439" y="50" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">1</text><line x1="456" y1="30" x2="456" y2="60" class="s-blue" stroke-width="1"/><text x="473" y="50" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">0</text><line x1="490" y1="30" x2="490" y2="60" class="s-blue" stroke-width="1"/><text x="531" y="49" class="t-red" font-size="11" text-anchor="middle" font-weight="bold">NULL</text><line x1="501" y1="45" x2="506" y2="45" class="s-red" stroke-width="2"/><polygon class="d-red" points="513,45 506,42 506,48"/></svg><svg viewBox="0 0 452 68" class="fig" role="img" aria-label="P2 = 3x^3 + 2x^2 - 6 as nodes" style="max-width:452px"><text x="4" y="16" class="t-mute" font-size="12" text-anchor="start">P2(x) = 3x³ + 2x² - 6</text><text x="22" y="49" class="t-acc" font-size="12" text-anchor="middle" font-weight="bold">P2</text><line x1="36" y1="45" x2="41" y2="45" class="s-acc" stroke-width="2"/><polygon class="d-acc" points="48,45 41,42 41,48"/><rect x="50" y="30" width="90" height="30" rx="4" class="s-purple f-purple" stroke-width="2"/><text x="67" y="50" class="t-purple" font-size="12" text-anchor="middle" font-weight="bold">3</text><line x1="84" y1="30" x2="84" y2="60" class="s-purple" stroke-width="1"/><text x="101" y="50" class="t-purple" font-size="12" text-anchor="middle" font-weight="bold">3</text><line x1="118" y1="30" x2="118" y2="60" class="s-purple" stroke-width="1"/><circle cx="129" cy="45" r="2" fill="currentColor"/><line x1="129" y1="45" x2="165" y2="45" stroke="currentColor" stroke-width="2"/><polygon fill="currentColor" points="172,45 165,42 165,48"/><rect x="174" y="30" width="90" height="30" rx="4" class="s-purple f-purple" stroke-width="2"/><text x="191" y="50" class="t-purple" font-size="12" text-anchor="middle" font-weight="bold">2</text><line x1="208" y1="30" x2="208" y2="60" class="s-purple" stroke-width="1"/><text x="225" y="50" class="t-purple" font-size="12" text-anchor="middle" font-weight="bold">2</text><line x1="242" y1="30" x2="242" y2="60" class="s-purple" stroke-width="1"/><circle cx="253" cy="45" r="2" fill="currentColor"/><line x1="253" y1="45" x2="289" y2="45" stroke="currentColor" stroke-width="2"/><polygon fill="currentColor" points="296,45 289,42 289,48"/><rect x="298" y="30" width="90" height="30" rx="4" class="s-purple f-purple" stroke-width="2"/><text x="315" y="50" class="t-purple" font-size="12" text-anchor="middle" font-weight="bold">-6</text><line x1="332" y1="30" x2="332" y2="60" class="s-purple" stroke-width="1"/><text x="349" y="50" class="t-purple" font-size="12" text-anchor="middle" font-weight="bold">0</text><line x1="366" y1="30" x2="366" y2="60" class="s-purple" stroke-width="1"/><text x="407" y="49" class="t-red" font-size="11" text-anchor="middle" font-weight="bold">NULL</text><line x1="377" y1="45" x2="382" y2="45" class="s-red" stroke-width="2"/><polygon class="d-red" points="389,45 382,42 382,48"/></svg>
<h3>Algorithm POLY_ADD(P1, P2) (4 marks)</h3>
<ol>
<li>p = P1, q = P2, R = NULL (result), tail = NULL.</li>
<li>Repeat while p != NULL and q != NULL:
 <br>(a) if p-&gt;exp &gt; q-&gt;exp: append (p-&gt;coef, p-&gt;exp) to R; p = p-&gt;next.
 <br>(b) else if p-&gt;exp &lt; q-&gt;exp: append (q-&gt;coef, q-&gt;exp) to R; q = q-&gt;next.
 <br>(c) else (equal exponents): sum = p-&gt;coef + q-&gt;coef; if sum != 0 append (sum, p-&gt;exp); p = p-&gt;next; q = q-&gt;next.</li>
<li>Copy every remaining node of p (if any) to R.</li>
<li>Copy every remaining node of q (if any) to R.</li>
<li>Return R.</li></ol>
<p>Append = create a node, set its fields, NEXT = NULL, link it after tail (or make it the head if R is empty), then tail = new node.</p>
<h3>Trace (4 marks)</h3>
<div class="tw"><table><tr><th>Step</th><th>p points to</th><th>q points to</th><th>Compare exponents</th><th class="l">Action</th><th class="l">Result so far</th></tr>
<tr><td>1</td><td>(5, 3)</td><td>(3, 3)</td><td class="g">3 = 3</td><td class="l">coef 5 + 3 = 8, append (8, 3); advance p and q</td><td class="l">8x³</td></tr>
<tr><td>2</td><td>(4, 2)</td><td>(2, 2)</td><td class="g">2 = 2</td><td class="l">coef 4 + 2 = 6, append (6, 2); advance both</td><td class="l">8x³ + 6x²</td></tr>
<tr><td>3</td><td>(2, 1)</td><td>(-6, 0)</td><td class="y">1 &gt; 0</td><td class="l">copy p's term (2, 1); advance p only</td><td class="l">8x³ + 6x² + 2x</td></tr>
<tr><td>4</td><td>(1, 0)</td><td>(-6, 0)</td><td class="g">0 = 0</td><td class="l">coef 1 + (-6) = -5, append (-5, 0); advance both</td><td class="l">8x³ + 6x² + 2x - 5</td></tr>
<tr><td>5</td><td>NULL</td><td>NULL</td><td>-</td><td class="l">both lists finished; nothing left to copy</td><td class="l"><b>done</b></td></tr></table></div><svg viewBox="0 0 576 68" class="fig" role="img" aria-label="Result P3 = 8x^3 + 6x^2 + 2x - 5" style="max-width:576px"><text x="4" y="16" class="t-mute" font-size="12" text-anchor="start">P3(x) = 8x³ + 6x² + 2x - 5   (green = two terms combined, amber = copied from P1)</text><text x="22" y="49" class="t-acc" font-size="12" text-anchor="middle" font-weight="bold">P3</text><line x1="36" y1="45" x2="41" y2="45" class="s-acc" stroke-width="2"/><polygon class="d-acc" points="48,45 41,42 41,48"/><rect x="50" y="30" width="90" height="30" rx="4" class="s-green f-green" stroke-width="2"/><text x="67" y="50" class="t-green" font-size="12" text-anchor="middle" font-weight="bold">8</text><line x1="84" y1="30" x2="84" y2="60" class="s-green" stroke-width="1"/><text x="101" y="50" class="t-green" font-size="12" text-anchor="middle" font-weight="bold">3</text><line x1="118" y1="30" x2="118" y2="60" class="s-green" stroke-width="1"/><circle cx="129" cy="45" r="2" fill="currentColor"/><line x1="129" y1="45" x2="165" y2="45" stroke="currentColor" stroke-width="2"/><polygon fill="currentColor" points="172,45 165,42 165,48"/><rect x="174" y="30" width="90" height="30" rx="4" class="s-green f-green" stroke-width="2"/><text x="191" y="50" class="t-green" font-size="12" text-anchor="middle" font-weight="bold">6</text><line x1="208" y1="30" x2="208" y2="60" class="s-green" stroke-width="1"/><text x="225" y="50" class="t-green" font-size="12" text-anchor="middle" font-weight="bold">2</text><line x1="242" y1="30" x2="242" y2="60" class="s-green" stroke-width="1"/><circle cx="253" cy="45" r="2" fill="currentColor"/><line x1="253" y1="45" x2="289" y2="45" stroke="currentColor" stroke-width="2"/><polygon fill="currentColor" points="296,45 289,42 289,48"/><rect x="298" y="30" width="90" height="30" rx="4" class="s-amber f-amber" stroke-width="2"/><text x="315" y="50" class="t-amber" font-size="12" text-anchor="middle" font-weight="bold">2</text><line x1="332" y1="30" x2="332" y2="60" class="s-amber" stroke-width="1"/><text x="349" y="50" class="t-amber" font-size="12" text-anchor="middle" font-weight="bold">1</text><line x1="366" y1="30" x2="366" y2="60" class="s-amber" stroke-width="1"/><circle cx="377" cy="45" r="2" fill="currentColor"/><line x1="377" y1="45" x2="413" y2="45" stroke="currentColor" stroke-width="2"/><polygon fill="currentColor" points="420,45 413,42 413,48"/><rect x="422" y="30" width="90" height="30" rx="4" class="s-green f-green" stroke-width="2"/><text x="439" y="50" class="t-green" font-size="12" text-anchor="middle" font-weight="bold">-5</text><line x1="456" y1="30" x2="456" y2="60" class="s-green" stroke-width="1"/><text x="473" y="50" class="t-green" font-size="12" text-anchor="middle" font-weight="bold">0</text><line x1="490" y1="30" x2="490" y2="60" class="s-green" stroke-width="1"/><text x="531" y="49" class="t-red" font-size="11" text-anchor="middle" font-weight="bold">NULL</text><line x1="501" y1="45" x2="506" y2="45" class="s-red" stroke-width="2"/><polygon class="d-red" points="513,45 506,42 506,48"/></svg>
<p class="ans">$P_1(x) + P_2(x) = 8x^3 + 6x^2 + 2x - 5$</p>
<pre><code>#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;

struct node {
    int coef, exp;
    struct node *next;
};

/* append a term at the end of the list whose last node is *tail */
void append(struct node **head, struct node **tail, int c, int e) {
    struct node *t = (struct node *)malloc(sizeof(struct node));
    t-&gt;coef = c; t-&gt;exp = e; t-&gt;next = NULL;
    if (*head == NULL) *head = t; else (*tail)-&gt;next = t;
    *tail = t;
}

struct node *add(struct node *p, struct node *q) {
    struct node *r = NULL, *tail = NULL;
    while (p != NULL &amp;&amp; q != NULL) {
        if (p-&gt;exp &gt; q-&gt;exp) {              /* term only in P1 */
            append(&amp;r, &amp;tail, p-&gt;coef, p-&gt;exp);  p = p-&gt;next;
        } else if (p-&gt;exp &lt; q-&gt;exp) {       /* term only in P2 */
            append(&amp;r, &amp;tail, q-&gt;coef, q-&gt;exp);  q = q-&gt;next;
        } else {                            /* same exponent: add */
            int s = p-&gt;coef + q-&gt;coef;
            if (s != 0) append(&amp;r, &amp;tail, s, p-&gt;exp);
            p = p-&gt;next;  q = q-&gt;next;
        }
    }
    while (p != NULL) { append(&amp;r, &amp;tail, p-&gt;coef, p-&gt;exp); p = p-&gt;next; }
    while (q != NULL) { append(&amp;r, &amp;tail, q-&gt;coef, q-&gt;exp); q = q-&gt;next; }
    return r;
}

void print(struct node *p) {
    while (p != NULL) {
        printf("%+dx^%d ", p-&gt;coef, p-&gt;exp);
        p = p-&gt;next;
    }
    printf("\n");
}

int main(void) {
    struct node *p1 = NULL, *t1 = NULL, *p2 = NULL, *t2 = NULL;
    append(&amp;p1, &amp;t1, 5, 3); append(&amp;p1, &amp;t1, 4, 2);
    append(&amp;p1, &amp;t1, 2, 1); append(&amp;p1, &amp;t1, 1, 0);
    append(&amp;p2, &amp;t2, 3, 3); append(&amp;p2, &amp;t2, 2, 2);
    append(&amp;p2, &amp;t2, -6, 0);
    print(add(p1, p2));
    return 0;
}</code></pre>
<p>The program printed <code>+8x^3 +6x^2 +2x^1 -5x^0</code>, matching the trace.</p>
<p><b>Complexity (1 mark):</b> each step advances p or q or both, so at most $m + n$ steps for lists of $m$ and $n$ terms: $O(m + n)$ time.</p>
<div class="box tip"><p class="t">Marking split (likely)</p><p>Node structure and diagrams of P1, P2 2, algorithm 4, trace 2, result diagram and complexity 2.</p></div></details>

<h2>Module 3: algorithm analysis</h2>
<h3>5. Recursion tree</h3>
<div class="box exam"><p class="t">Asked in Paper B (CAT-1 E2+TE2) Q1, 10 marks</p><p>Derive the recurrence relation for the algorithm below and find its time complexity with the recursion tree method. <br>Algorithm F(n): 1. if n &lt;= 1 return; 2. F(n/3); 3. F(2n/3); 4. perform constant work.</p></div><details class="ans"><summary>Show model answer</summary><h3>1. Recurrence (3 marks)</h3>
<p>Line 1 is a comparison and return, line 4 is constant work, and lines 2 and 3 are recursive calls on inputs of size $n/3$ and $2n/3$:</p>
<div class="box formula"><p class="t">Recurrence</p><p>$$T(n) = \begin{cases} c_1 &amp; n \le 1 \\ T(n/3) + T(2n/3) + c &amp; n &gt; 1 \end{cases}$$</p></div>
<h3>2. Recursion tree (5 marks)</h3>
<svg viewBox="0 0 720 268" class="fig" role="img" aria-label="Recursion tree: root n, children n/3 and 2n/3, grandchildren n/9, 2n/9, 2n/9, 4n/9; each call costs c" style="max-width:720px"><text x="10" y="16" class="t-mute" font-size="12" text-anchor="start">Recursion tree for T(n) = T(n/3) + T(2n/3) + c</text><line x1="230" y1="61" x2="130" y2="87" stroke="currentColor" stroke-width="1"/><line x1="230" y1="61" x2="330" y2="87" stroke="currentColor" stroke-width="1"/><line x1="130" y1="121" x2="70" y2="147" stroke="currentColor" stroke-width="1"/><line x1="130" y1="121" x2="180" y2="147" stroke="currentColor" stroke-width="1"/><line x1="330" y1="121" x2="280" y2="147" stroke="currentColor" stroke-width="1"/><line x1="330" y1="121" x2="390" y2="147" stroke="currentColor" stroke-width="1"/><rect x="202" y="29" width="56" height="30" rx="14" class="s-purple f-purple" stroke-width="2"/><text x="230" y="49" class="t-purple" font-size="12" text-anchor="middle" font-weight="bold">n</text><rect x="102" y="89" width="56" height="30" rx="14" class="s-blue f-blue" stroke-width="2"/><text x="130" y="109" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">n/3</text><rect x="302" y="89" width="56" height="30" rx="14" class="s-blue f-blue" stroke-width="2"/><text x="330" y="109" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">2n/3</text><rect x="42" y="149" width="56" height="30" rx="14" class="s-teal f-teal" stroke-width="2"/><text x="70" y="169" class="t-teal" font-size="12" text-anchor="middle" font-weight="bold">n/9</text><rect x="152" y="149" width="56" height="30" rx="14" class="s-teal f-teal" stroke-width="2"/><text x="180" y="169" class="t-teal" font-size="12" text-anchor="middle" font-weight="bold">2n/9</text><rect x="252" y="149" width="56" height="30" rx="14" class="s-teal f-teal" stroke-width="2"/><text x="280" y="169" class="t-teal" font-size="12" text-anchor="middle" font-weight="bold">2n/9</text><rect x="362" y="149" width="56" height="30" rx="14" class="s-teal f-teal" stroke-width="2"/><text x="390" y="169" class="t-teal" font-size="12" text-anchor="middle" font-weight="bold">4n/9</text><text x="50" y="206" class="t-mute" font-size="14" text-anchor="middle" font-weight="bold">:</text><text x="90" y="206" class="t-mute" font-size="14" text-anchor="middle" font-weight="bold">:</text><text x="160" y="206" class="t-mute" font-size="14" text-anchor="middle" font-weight="bold">:</text><text x="200" y="206" class="t-mute" font-size="14" text-anchor="middle" font-weight="bold">:</text><text x="260" y="206" class="t-mute" font-size="14" text-anchor="middle" font-weight="bold">:</text><text x="300" y="206" class="t-mute" font-size="14" text-anchor="middle" font-weight="bold">:</text><text x="370" y="206" class="t-mute" font-size="14" text-anchor="middle" font-weight="bold">:</text><text x="410" y="206" class="t-mute" font-size="14" text-anchor="middle" font-weight="bold">:</text><text x="450" y="48" class="t-purple" font-size="12" text-anchor="start" font-weight="bold">level 0: 1 call, cost c</text><text x="450" y="108" class="t-blue" font-size="12" text-anchor="start" font-weight="bold">level 1: 2 calls, cost 2c</text><text x="450" y="168" class="t-teal" font-size="12" text-anchor="start" font-weight="bold">level 2: 4 calls, cost 4c</text><text x="450" y="208" class="t-mute" font-size="12" text-anchor="start">... sizes on each full level add up to n</text><text x="10" y="240" class="t-red" font-size="11" text-anchor="start">Shortest path (always n/3): log3 n levels.  Longest path (always 2n/3): log2 n levels.</text><text x="10" y="258" class="t-green" font-size="11" text-anchor="start">Leaves: every leaf has size between 1/3 and 1 and the leaf sizes add up to n, so n &lt;= leaves &lt; 3n.</text></svg>
<ul>
<li>Each node of the tree is one call and costs a constant $c$ (only line 4 does work), so $T(n) = c \times (\text{number of calls})$.</li>
<li>Level $i$ has at most $2^i$ nodes, so level costs are $c, 2c, 4c, \ldots$ They <b>grow</b> (unlike the case $+n$, where every level costs $n$).</li>
<li>The tree is lopsided: the leftmost path ends after $\log_3 n$ levels, the rightmost after $\log_{3/2} n$ levels.</li>
<li><b>Counting leaves:</b> splitting a size $s$ into $s/3$ and $2s/3$ keeps the total size, so the sizes of all leaves add up to $n$. A leaf has size $\le 1$, and its parent had size $&gt; 1$, so the leaf has size $&gt; 1/3$. Hence $n \le L &lt; 3n$ leaves.</li>
<li>Every internal node has exactly 2 children, so the number of calls is $2L - 1$, between $2n - 1$ and $6n$.</li>
</ul>
<p>So $T(n) = c(2L - 1) = \Theta(n)$.</p>
<h3>3. Check by substitution (2 marks)</h3>
<p>Guess $T(n) \le dn - c$. Then $T(n) \le \left(d\frac{n}{3} - c\right) + \left(d\frac{2n}{3} - c\right) + c = dn - c$. The guess holds, so $T(n) = O(n)$; with the leaf count, $T(n) = \Omega(n)$.</p>
<p class="ans">Time complexity: $T(n) = \Theta(n)$.</p>
<div class="box warn"><p class="t">Do not write $\Theta(n \log n)$</p><p>$T(n) = T(n/3) + T(2n/3) + n$ (linear work per call) is the textbook example with answer $\Theta(n \log n)$: every level costs at most $n$ and there are $O(\log n)$ levels. Here the work per call is constant, so the answer is $\Theta(n)$. A quick program that counted the calls gave 1467 calls for $n = 1000$ and 148973 for $n = 100000$: about $1.5n$, clearly linear.</p></div>
<div class="box tip"><p class="t">Marking split (likely)</p><p>Recurrence 3, tree with level costs 4, final answer with justification 3.</p></div></details>
<h3>6. Loop complexity</h3>
<div class="box exam"><p class="t">Asked in Paper B (CAT-1 E2+TE2) Q2, 10 marks</p><p>(a) Give the worst-case complexity of: for (i = 0; i &lt; N; i++) { statements; for (j = 0; j &lt; N; j = j + 2) { statements } } followed by for (j = 0; j &lt; M; j++) { statements }. <br>(b) Method f takes constant time and method g takes time linear in the value of its parameter. Find the complexity of (i) for (j = 0; j &lt; N; j++) f(j); (ii) for (j = 0; j &lt; N; j++) g(j); (iii) for (j = 0; j &lt; N; j++) g(k);</p></div><details class="ans"><summary>Show model answer</summary><h3>(a) Two loops in a row (4 marks)</h3>
<div class="tw"><table><tr><th class="l">Fragment</th><th>Runs</th><th>Total</th></tr>
<tr><td class="l">outer: for (i = 0; i &lt; N; i++)</td><td>$N$ times</td><td rowspan="2" class="p">$N \cdot \lceil N/2 \rceil \approx N^2/2$</td></tr>
<tr><td class="l">inner: for (j = 0; j &lt; N; j = j + 2)</td><td>$\lceil N/2 \rceil$ times per outer pass (j = 0, 2, 4, ...)</td></tr>
<tr><td class="l">then: for (j = 0; j &lt; M; j++)</td><td>$M$ times</td><td class="b">$M$</td></tr></table></div>
<p>Loops in sequence add; nested loops multiply. Total $\approx N^2/2 + M$.</p>
<p class="ans">Worst case $O(N^2 + M)$. (If $M \le N^2$ this is $O(N^2)$; the step 2 in the inner loop halves the count but does not change the order.)</p>
<h3>(b) Loops with method calls (6 marks)</h3>
<p>f(x) takes constant time; g(x) takes time proportional to its argument x.</p>
<div class="tw"><table><tr><th class="l">Loop</th><th class="l">Work</th><th>Order</th></tr>
<tr><td class="l">(i) for (j = 0; j &lt; N; j++) f(j);</td><td class="l">$N$ calls x $O(1)$</td><td class="g">$O(N)$</td></tr>
<tr><td class="l">(ii) for (j = 0; j &lt; N; j++) g(j);</td><td class="l">$0 + 1 + 2 + \ldots + (N-1) = \frac{N(N-1)}{2}$</td><td class="r">$O(N^2)$</td></tr>
<tr><td class="l">(iii) for (j = 0; j &lt; N; j++) g(k);</td><td class="l">$N$ calls, each costing $k$ (k does not change inside the loop)</td><td class="y">$O(Nk)$</td></tr></table></div>
<p>For (iii): if k is a fixed constant the answer simplifies to $O(N)$; if k can be as large as N, it is $O(N^2)$. Writing $O(N \cdot k)$ and saying this is the safest full-mark answer.</p>
<div class="box tip"><p class="t">Marking split (likely)</p><p>(a) 4 marks: 2 for the nested part, 1 for the sequential loop, 1 for the final order. (b) 2 marks each.</p></div></details>
<h3>7. Step count and loop invariants</h3>
<div class="box exam"><p class="t">Asked in Paper A (CAT-1 E1+TE1) Q1, 10 marks (5 + 5)</p><p>Two algorithms: ReverseNumber(n): rev = 0; while n &gt; 0 do rev = rev x 10 + (n mod 10); n = n div 10; end while; return rev. Factorial(n): fact = 1; for i from 1 to n do fact = fact x i; end for; return fact. <br>(a) Give a step-by-step analysis of the time and space complexity of both. (5) (b) Trace both for suitable inputs and show their correctness using loop invariants. (5)</p></div><details class="ans"><summary>Show model answer</summary><h3>(a) Step-count analysis (5 marks)</h3>
<p>Let $d$ = number of digits of n, so $d = \lfloor \log_{10} n \rfloor + 1$.</p>
<div class="tw"><table><tr><th class="l">ReverseNumber(n)</th><th>Cost</th><th>Times</th></tr>
<tr><td class="l">rev = 0</td><td>1</td><td>1</td></tr>
<tr><td class="l">while n &gt; 0</td><td>1</td><td>$d + 1$</td></tr>
<tr><td class="l">rev = rev x 10 + (n mod 10)</td><td>1</td><td>$d$</td></tr>
<tr><td class="l">n = n div 10</td><td>1</td><td>$d$</td></tr>
<tr><td class="l">return rev</td><td>1</td><td>1</td></tr>
<tr class="hl"><td class="l">Total</td><td></td><td>$3d + 3$</td></tr></table></div>
<p>Time $= 3(\lfloor\log_{10} n\rfloor + 1) + 3 = \Theta(\log n)$ (linear in the number of digits). Space: only n and rev, so $O(1)$.</p>
<div class="tw"><table><tr><th class="l">Factorial(n)</th><th>Cost</th><th>Times</th></tr>
<tr><td class="l">fact = 1</td><td>1</td><td>1</td></tr>
<tr><td class="l">for i from 1 to n (test and increment)</td><td>1</td><td>$n + 1$</td></tr>
<tr><td class="l">fact = fact x i</td><td>1</td><td>$n$</td></tr>
<tr><td class="l">return fact</td><td>1</td><td>1</td></tr>
<tr class="hl"><td class="l">Total</td><td></td><td>$2n + 3$</td></tr></table></div>
<p>Time $= 2n + 3 = \Theta(n)$. Space: fact and i only, $O(1)$ (assuming fact fits in a machine word; n! itself needs about $n \log n$ bits for large n).</p>
<h3>(b) Traces and loop invariants (5 marks)</h3>
<div class="cards"><div class="card2 blue"><b>ReverseNumber(1234)</b><div class="tw"><table><tr><th>Iteration k</th><th>n mod 10</th><th>rev</th><th>n</th></tr><tr><td>0 (start)</td><td>-</td><td>0</td><td>1234</td></tr><tr><td>1</td><td>4</td><td>4</td><td>123</td></tr><tr><td>2</td><td>3</td><td>43</td><td>12</td></tr><tr><td>3</td><td>2</td><td>432</td><td>1</td></tr><tr><td>4</td><td>1</td><td>4321</td><td>0</td></tr></table></div>Returns 4321.</div>
<div class="card2 green"><b>Factorial(5)</b><div class="tw"><table><tr><th>i</th><th>fact before</th><th>fact after</th></tr><tr><td>1</td><td>1</td><td>1</td></tr><tr><td>2</td><td>1</td><td>2</td></tr><tr><td>3</td><td>2</td><td>6</td></tr><tr><td>4</td><td>6</td><td>24</td></tr><tr><td>5</td><td>24</td><td>120</td></tr></table></div>Returns 120 = 5!.</div></div>
<div class="box def"><p class="t">Invariant for ReverseNumber (original input N)</p><p>After $k$ iterations: $n = \lfloor N / 10^k \rfloor$ and rev is the number formed by the last $k$ digits of N written in reverse order.</p>
<ul><li><b>Initialisation</b> ($k = 0$): n = N and rev = 0 (no digits yet). True.</li>
<li><b>Maintenance:</b> n mod 10 is the $(k+1)$-th last digit of N; rev x 10 + digit appends it on the right of rev, and n div 10 removes it from n. So the invariant holds for $k + 1$. (In the trace: after 2 iterations n = 12 = 1234 div 100 and rev = 43.)</li>
<li><b>Termination:</b> the loop stops when n = 0, that is after all $d$ digits; then rev is all digits of N reversed. Correct.</li></ul></div>
<div class="box def"><p class="t">Invariant for Factorial</p><p>At the start of the iteration with value i: fact $= (i-1)!$.</p>
<ul><li><b>Initialisation</b> ($i = 1$): fact = 1 = 0!. True.</li>
<li><b>Maintenance:</b> the body sets fact = $(i-1)! \times i = i!$, which is the invariant for the next value $i + 1$.</li>
<li><b>Termination:</b> the loop ends when $i = n + 1$, so fact $= n!$. Correct.</li></ul></div>
<div class="box tip"><p class="t">Marking split (printed: 5 + 5)</p><p>(a) step tables or loop counts 3, space 1, final orders 1. (b) traces 2, the two invariants with three properties 3.</p></div></details>
<h3>8. Recurrence, induction and the master theorem</h3>
<div class="box exam"><p class="t">Asked in Paper A (CAT-1 E1+TE1) Q2, 10 marks (5 + 5)</p><p>(a) Algorithm Multiply(x, n), n &gt;= 1: if n = 1 then return x else return x + Multiply(x, n - 1). Formulate the recurrence for its running time and prove the algorithm correct by mathematical induction. (5) <br>(b) Solve $T(n) = 2T(n/4) + n$ with the master theorem. (5)</p></div><details class="ans"><summary>Show model answer</summary><h3>(a) Recurrence and correctness of Multiply(x, n) (5 marks)</h3>
<p>If $n = 1$ the algorithm does one comparison and one return: constant $c_1$. Otherwise it does one comparison, one recursive call on $n - 1$ and one addition: $T(n-1) + c_2$.</p>
<div class="box formula"><p class="t">Recurrence</p><p>$$T(n) = \begin{cases} c_1 &amp; n = 1 \\ T(n-1) + c_2 &amp; n &gt; 1 \end{cases}$$</p></div>
<p><b>Solve by back substitution:</b> $T(n) = T(n-1) + c_2 = T(n-2) + 2c_2 = \ldots = T(n-k) + kc_2$. Put $k = n - 1$: $T(n) = c_1 + (n-1)c_2 = \Theta(n)$. The recursion depth is n, so the stack space is $O(n)$.</p>
<div class="steps"><div class="st"><b>Claim:</b> Multiply(x, n) returns $n \cdot x$ for every integer $n \ge 1$.</div>
<div class="st"><b>Base case</b> $n = 1$: the algorithm returns $x = 1 \cdot x$. True.</div>
<div class="st"><b>Inductive hypothesis:</b> assume Multiply(x, k) returns $kx$ for some $k \ge 1$.</div>
<div class="st"><b>Inductive step:</b> for $n = k + 1 &gt; 1$ the algorithm returns $x + \text{Multiply}(x, k) = x + kx = (k+1)x$. True.</div>
<div class="st"><b>Conclusion:</b> by mathematical induction, Multiply(x, n) = $nx$ for all $n \ge 1$. Example: Multiply(4, 3) = 4 + Multiply(4, 2) = 4 + 4 + Multiply(4, 1) = 4 + 4 + 4 = 12.</div></div>
<h3>(b) Master theorem for $T(n) = 2T(n/4) + n$ (5 marks)</h3>
<ol><li>Identify: $a = 2$, $b = 4$, $f(n) = n$.</li>
<li>$n^{\log_b a} = n^{\log_4 2} = n^{1/2} = \sqrt{n}$.</li>
<li>Compare: $f(n) = n = \Omega(n^{1/2 + \epsilon})$ with $\epsilon = 1/2$. $f$ grows polynomially faster, so <b>Case 3</b> may apply.</li>
<li>Regularity: $a f(n/b) = 2 \cdot \frac{n}{4} = \frac{n}{2} \le c \cdot n$ with $c = \frac12 &lt; 1$. Holds.</li>
<li>Therefore $T(n) = \Theta(f(n)) = \Theta(n)$.</li></ol>
<p class="ans">$T(n) = \Theta(n)$ (Case 3: the root's work dominates; level costs $n, n/2, n/4, \ldots$ form a decreasing geometric series summing to less than $2n$).</p>
<div class="box tip"><p class="t">Marking split (printed: 5 + 5)</p><p>(a) recurrence 2, induction 3. (b) a, b, f and $n^{\log_b a}$ 2, case and regularity 2, answer 1.</p></div></details>

<h2>Module 4: trees</h2>
<h3>9. BST from a word</h3>
<div class="box exam"><p class="t">Asked in Paper A (CAT-1 E1+TE1) Q5, 10 marks</p><p>Insert the characters of the word DATASTRUCTURE one by one into an empty BST, ignoring repeated letters. Then: (i) give the postorder traversal and state your observation; (ii) delete T; (iii) insert B; (iv) try to insert S and explain why no insertion happens. Show the tree before and after each insertion and deletion, and give algorithms for insertion and deletion.</p></div><details class="ans"><summary>Show model answer</summary><p>The word D A T A S T R U C T U R E has 13 letters but only 8 distinct ones; in order of first appearance: <b>D, A, T, S, R, U, C, E</b>. Alphabetical order decides left (smaller) and right (larger).</p>
<div class="tw"><table><tr><th>Insert</th><th class="l">Path of comparisons</th><th class="l">Placed as</th></tr>
<tr><td>D</td><td class="l">tree empty</td><td class="l">root</td></tr>
<tr><td>A</td><td class="l">A &lt; D</td><td class="l">left child of D</td></tr>
<tr><td>T</td><td class="l">T &gt; D</td><td class="l">right child of D</td></tr>
<tr><td>A</td><td class="l">repeat, ignored</td><td class="l">-</td></tr>
<tr><td>S</td><td class="l">S &gt; D, S &lt; T</td><td class="l">left child of T</td></tr>
<tr><td>T</td><td class="l">repeat, ignored</td><td class="l">-</td></tr>
<tr><td>R</td><td class="l">R &gt; D, R &lt; T, R &lt; S</td><td class="l">left child of S</td></tr>
<tr><td>U</td><td class="l">U &gt; D, U &gt; T</td><td class="l">right child of T</td></tr>
<tr><td>C</td><td class="l">C &lt; D, C &gt; A</td><td class="l">right child of A</td></tr>
<tr><td>T, U, R</td><td class="l">repeats, ignored</td><td class="l">-</td></tr>
<tr><td>E</td><td class="l">E &gt; D, E &lt; T, E &lt; S, E &lt; R</td><td class="l">left child of R</td></tr></table></div><svg viewBox="0 0 372 300" class="fig" role="img" aria-label="BST built from D A T S R U C E" style="max-width:372px"><text x="186" y="16" class="t-mute" font-size="12" text-anchor="middle">BST after inserting D, A, T, S, R, U, C, E</text><line x1="32" y1="122" x2="76" y2="146" stroke="currentColor" stroke-width="1"/><line x1="208" y1="234" x2="164" y2="258" stroke="currentColor" stroke-width="1"/><line x1="252" y1="178" x2="208" y2="202" stroke="currentColor" stroke-width="1"/><line x1="296" y1="122" x2="252" y2="146" stroke="currentColor" stroke-width="1"/><line x1="296" y1="122" x2="340" y2="146" stroke="currentColor" stroke-width="1"/><line x1="120" y1="66" x2="32" y2="90" stroke="currentColor" stroke-width="1"/><line x1="120" y1="66" x2="296" y2="90" stroke="currentColor" stroke-width="1"/><circle cx="76" cy="162" r="16" class="s-blue f-blue" stroke-width="2"/><text x="76" y="166" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">C</text><circle cx="32" cy="106" r="16" class="s-blue f-blue" stroke-width="2"/><text x="32" y="110" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">A</text><circle cx="164" cy="274" r="16" class="s-blue f-blue" stroke-width="2"/><text x="164" y="278" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">E</text><circle cx="208" cy="218" r="16" class="s-blue f-blue" stroke-width="2"/><text x="208" y="222" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">R</text><circle cx="252" cy="162" r="16" class="s-blue f-blue" stroke-width="2"/><text x="252" y="166" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">S</text><circle cx="340" cy="162" r="16" class="s-blue f-blue" stroke-width="2"/><text x="340" y="166" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">U</text><circle cx="296" cy="106" r="16" class="s-blue f-blue" stroke-width="2"/><text x="296" y="110" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">T</text><circle cx="120" cy="50" r="16" class="s-blue f-blue" stroke-width="2"/><text x="120" y="54" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">D</text></svg>
<h3>(i) Postorder and observation (2 marks)</h3>
<p>Postorder = left, right, root: <b>C A E R S U T D</b>.</p>
<p><b>Observations:</b> the root D is printed last (true for every postorder). The tree is unbalanced: the right subtree has height 3 while the left has height 1, because the insertion order (D first, then mostly letters after D) is far from random. For comparison, the inorder is A C D E R S T U, which is sorted, as it must be for a BST.</p>
<h3>(ii) Delete T (3 marks)</h3>
<p>T has two children (S and U), so it is the hard case. Replace T's key by its <b>inorder successor</b> (the smallest key in its right subtree) = U, then delete U from the right subtree (U is a leaf, so it is simply removed).</p>
<svg viewBox="0 0 412 300" class="fig" role="img" aria-label="After deleting T: U (inorder successor) takes its place" style="max-width:412px"><text x="206" y="16" class="t-mute" font-size="12" text-anchor="middle">Delete T (two children): replace by inorder successor U (amber)</text><line x1="74" y1="122" x2="118" y2="146" stroke="currentColor" stroke-width="1"/><line x1="250" y1="234" x2="206" y2="258" stroke="currentColor" stroke-width="1"/><line x1="294" y1="178" x2="250" y2="202" stroke="currentColor" stroke-width="1"/><line x1="338" y1="122" x2="294" y2="146" stroke="currentColor" stroke-width="1"/><line x1="162" y1="66" x2="74" y2="90" stroke="currentColor" stroke-width="1"/><line x1="162" y1="66" x2="338" y2="90" stroke="currentColor" stroke-width="1"/><circle cx="118" cy="162" r="16" class="s-blue f-blue" stroke-width="2"/><text x="118" y="166" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">C</text><circle cx="74" cy="106" r="16" class="s-blue f-blue" stroke-width="2"/><text x="74" y="110" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">A</text><circle cx="206" cy="274" r="16" class="s-blue f-blue" stroke-width="2"/><text x="206" y="278" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">E</text><circle cx="250" cy="218" r="16" class="s-blue f-blue" stroke-width="2"/><text x="250" y="222" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">R</text><circle cx="294" cy="162" r="16" class="s-blue f-blue" stroke-width="2"/><text x="294" y="166" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">S</text><circle cx="338" cy="106" r="16" class="s-amber f-amber" stroke-width="2"/><text x="338" y="110" class="t-amber" font-size="12" text-anchor="middle" font-weight="bold">U</text><circle cx="162" cy="50" r="16" class="s-blue f-blue" stroke-width="2"/><text x="162" y="54" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">D</text></svg>
<p>Inorder after deletion: A C D E R S U (still sorted, as a check).</p>
<svg viewBox="0 0 381 244" class="fig" role="img" aria-label="Alternative: delete T using inorder predecessor S" style="max-width:381px"><text x="190" y="16" class="t-mute" font-size="12" text-anchor="middle">Also accepted: replace T by inorder predecessor S (purple)</text><line x1="58" y1="122" x2="102" y2="146" stroke="currentColor" stroke-width="1"/><line x1="234" y1="178" x2="190" y2="202" stroke="currentColor" stroke-width="1"/><line x1="278" y1="122" x2="234" y2="146" stroke="currentColor" stroke-width="1"/><line x1="278" y1="122" x2="322" y2="146" stroke="currentColor" stroke-width="1"/><line x1="146" y1="66" x2="58" y2="90" stroke="currentColor" stroke-width="1"/><line x1="146" y1="66" x2="278" y2="90" stroke="currentColor" stroke-width="1"/><circle cx="102" cy="162" r="16" class="s-blue f-blue" stroke-width="2"/><text x="102" y="166" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">C</text><circle cx="58" cy="106" r="16" class="s-blue f-blue" stroke-width="2"/><text x="58" y="110" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">A</text><circle cx="190" cy="218" r="16" class="s-blue f-blue" stroke-width="2"/><text x="190" y="222" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">E</text><circle cx="234" cy="162" r="16" class="s-blue f-blue" stroke-width="2"/><text x="234" y="166" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">R</text><circle cx="322" cy="162" r="16" class="s-blue f-blue" stroke-width="2"/><text x="322" y="166" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">U</text><circle cx="278" cy="106" r="16" class="s-purple f-purple" stroke-width="2"/><text x="278" y="110" class="t-purple" font-size="12" text-anchor="middle" font-weight="bold">S</text><circle cx="146" cy="50" r="16" class="s-blue f-blue" stroke-width="2"/><text x="146" y="54" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">D</text></svg>
<h3>(iii) Insert B (2 marks)</h3>
<p>B &lt; D go left; B &gt; A go right; B &lt; C go left; empty, so B becomes the left child of C. Postorder now: B C A E R S U D.</p>
<svg viewBox="0 0 438 300" class="fig" role="img" aria-label="After inserting B as left child of C" style="max-width:438px"><text x="219" y="16" class="t-mute" font-size="12" text-anchor="middle">Insert B: B &lt; D, B &gt; A, B &lt; C, so B becomes left child of C (green)</text><line x1="153" y1="178" x2="109" y2="202" stroke="currentColor" stroke-width="1"/><line x1="65" y1="122" x2="153" y2="146" stroke="currentColor" stroke-width="1"/><line x1="285" y1="234" x2="241" y2="258" stroke="currentColor" stroke-width="1"/><line x1="329" y1="178" x2="285" y2="202" stroke="currentColor" stroke-width="1"/><line x1="373" y1="122" x2="329" y2="146" stroke="currentColor" stroke-width="1"/><line x1="197" y1="66" x2="65" y2="90" stroke="currentColor" stroke-width="1"/><line x1="197" y1="66" x2="373" y2="90" stroke="currentColor" stroke-width="1"/><circle cx="109" cy="218" r="16" class="s-green f-green" stroke-width="2"/><text x="109" y="222" class="t-green" font-size="12" text-anchor="middle" font-weight="bold">B</text><circle cx="153" cy="162" r="16" class="s-blue f-blue" stroke-width="2"/><text x="153" y="166" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">C</text><circle cx="65" cy="106" r="16" class="s-blue f-blue" stroke-width="2"/><text x="65" y="110" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">A</text><circle cx="241" cy="274" r="16" class="s-blue f-blue" stroke-width="2"/><text x="241" y="278" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">E</text><circle cx="285" cy="218" r="16" class="s-blue f-blue" stroke-width="2"/><text x="285" y="222" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">R</text><circle cx="329" cy="162" r="16" class="s-blue f-blue" stroke-width="2"/><text x="329" y="166" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">S</text><circle cx="373" cy="106" r="16" class="s-blue f-blue" stroke-width="2"/><text x="373" y="110" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">U</text><circle cx="197" cy="50" r="16" class="s-blue f-blue" stroke-width="2"/><text x="197" y="54" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">D</text></svg>
<h3>(iv) Insert S (1 mark)</h3>
<p>Search path: S &lt; U (go left), S = S. The key already exists. A BST stores <b>distinct</b> keys (the question also says to ignore repeats), so the insertion is <b>not performed</b>; the insert routine stops when it finds an equal key.</p>
<h3>Algorithms (2 marks)</h3>
<div class="cards"><div class="card2 green"><b>INSERT(root, k)</b>1. If root = NULL: create a node with k, return it.<br>2. If k &lt; root.key: root.left = INSERT(root.left, k).<br>3. Else if k &gt; root.key: root.right = INSERT(root.right, k).<br>4. Else: duplicate, do nothing.<br>5. Return root.</div>
<div class="card2 red"><b>DELETE(root, k)</b>1. If root = NULL: not found.<br>2. If k &lt; root.key go left; if k &gt; root.key go right.<br>3. Found: 0 children, remove; 1 child, link the child to the parent; 2 children, copy the inorder successor's key into the node and delete the successor from the right subtree.</div></div>
<pre><code>#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;

struct node {
    char key;
    struct node *left, *right;
};

struct node *insert(struct node *root, char k) {
    if (root == NULL) {                       /* empty spot: new leaf */
        struct node *t = (struct node *)malloc(sizeof(struct node));
        t-&gt;key = k; t-&gt;left = t-&gt;right = NULL;
        return t;
    }
    if (k &lt; root-&gt;key)      root-&gt;left  = insert(root-&gt;left, k);
    else if (k &gt; root-&gt;key) root-&gt;right = insert(root-&gt;right, k);
    else printf("%c already present: not inserted\n", k);
    return root;
}

struct node *minnode(struct node *p) {
    while (p-&gt;left != NULL) p = p-&gt;left;
    return p;
}

struct node *delete(struct node *root, char k) {
    struct node *t;
    if (root == NULL) { printf("%c not found\n", k); return NULL; }
    if (k &lt; root-&gt;key)      root-&gt;left  = delete(root-&gt;left, k);
    else if (k &gt; root-&gt;key) root-&gt;right = delete(root-&gt;right, k);
    else {
        if (root-&gt;left == NULL) {             /* case 1 and 2: 0 or 1 child */
            t = root-&gt;right; free(root); return t;
        }
        if (root-&gt;right == NULL) {
            t = root-&gt;left; free(root); return t;
        }
        t = minnode(root-&gt;right);             /* case 3: inorder successor */
        root-&gt;key = t-&gt;key;
        root-&gt;right = delete(root-&gt;right, t-&gt;key);
    }
    return root;
}

void postorder(struct node *p) {
    if (p == NULL) return;
    postorder(p-&gt;left); postorder(p-&gt;right); printf("%c ", p-&gt;key);
}
void inorder(struct node *p) {
    if (p == NULL) return;
    inorder(p-&gt;left); printf("%c ", p-&gt;key); inorder(p-&gt;right);
}

int main(void) {
    char word[] = "DATASTRUCTURE";
    struct node *root = NULL;
    int i, seen[26] = {0};
    for (i = 0; word[i] != '\0'; i++)          /* ignore repeated letters */
        if (!seen[word[i] - 'A']) { seen[word[i] - 'A'] = 1; root = insert(root, word[i]); }
    printf("Postorder: "); postorder(root); printf("\n");
    root = delete(root, 'T');
    printf("After deleting T, inorder: "); inorder(root); printf("\n");
    root = insert(root, 'B');
    printf("After inserting B, postorder: "); postorder(root); printf("\n");
    root = insert(root, 'S');
    return 0;
}</code></pre>
<p>The program printed: postorder <code>C A E R S U T D</code>; after deleting T, inorder <code>A C D E R S U</code>; after inserting B, postorder <code>B C A E R S U D</code>; and "S already present: not inserted".</p>
<div class="box tip"><p class="t">Marking split (likely)</p><p>Construction with picture 2, postorder and observation 2, delete 2, insert B 1, duplicate S 1, algorithms 2.</p></div></details>
<div class="tool"><p class="tt">BST lab <span>type a word (letters) or numbers separated by spaces; repeats are ignored</span></p>
<div class="row"><input data-x="bstin" value="DATASTRUCTURE" style="width:16em"><button class="btn p" data-x="bstgo">Build</button>
<input data-x="bstk" value="T" style="width:5em"><button class="btn" data-x="bstdel">Delete key</button><button class="btn" data-x="bstins">Insert key</button></div>
<div class="out" data-x="bstout">Press Build.</div></div>
<h3>10. Expression tree and tree from two traversals</h3>
<div class="box exam"><p class="t">Asked in Paper B (CAT-1 E2+TE2) Q5, 10 marks</p><p>(a) For the expression tree of X = A + B - C * D / E + F (root =, left child X, right child +; the + has left child - and right child F; the - has left child (A + B) and right child /; the / has left child (C * D) and right child E), perform inorder, preorder and postorder traversals step by step with a neat sketch. <br>(b) Write an algorithm to construct the binary tree whose inorder is D B H E A F C I G and preorder is A B D E H C F G I.</p></div><details class="ans"><summary>Show model answer</summary><h3>(a) Traversals of the expression tree (5 marks)</h3>
<svg viewBox="0 0 592 356" class="fig" role="img" aria-label="Expression tree for X = A + B - C * D / E + F" style="max-width:592px"><text x="296" y="16" class="t-mute" font-size="12" text-anchor="middle">Expression tree (operators purple, operands green, assignment red)</text><line x1="164" y1="234" x2="120" y2="258" stroke="currentColor" stroke-width="1"/><line x1="164" y1="234" x2="208" y2="258" stroke="currentColor" stroke-width="1"/><line x1="340" y1="290" x2="296" y2="314" stroke="currentColor" stroke-width="1"/><line x1="340" y1="290" x2="384" y2="314" stroke="currentColor" stroke-width="1"/><line x1="428" y1="234" x2="340" y2="258" stroke="currentColor" stroke-width="1"/><line x1="428" y1="234" x2="472" y2="258" stroke="currentColor" stroke-width="1"/><line x1="252" y1="178" x2="164" y2="202" stroke="currentColor" stroke-width="1"/><line x1="252" y1="178" x2="428" y2="202" stroke="currentColor" stroke-width="1"/><line x1="516" y1="122" x2="252" y2="146" stroke="currentColor" stroke-width="1"/><line x1="516" y1="122" x2="560" y2="146" stroke="currentColor" stroke-width="1"/><line x1="76" y1="66" x2="32" y2="90" stroke="currentColor" stroke-width="1"/><line x1="76" y1="66" x2="516" y2="90" stroke="currentColor" stroke-width="1"/><circle cx="32" cy="106" r="16" class="s-green f-green" stroke-width="2"/><text x="32" y="110" class="t-green" font-size="12" text-anchor="middle" font-weight="bold">X</text><circle cx="120" cy="274" r="16" class="s-green f-green" stroke-width="2"/><text x="120" y="278" class="t-green" font-size="12" text-anchor="middle" font-weight="bold">A</text><circle cx="208" cy="274" r="16" class="s-green f-green" stroke-width="2"/><text x="208" y="278" class="t-green" font-size="12" text-anchor="middle" font-weight="bold">B</text><circle cx="164" cy="218" r="16" class="s-purple f-purple" stroke-width="2"/><text x="164" y="222" class="t-purple" font-size="12" text-anchor="middle" font-weight="bold">+</text><circle cx="296" cy="330" r="16" class="s-green f-green" stroke-width="2"/><text x="296" y="334" class="t-green" font-size="12" text-anchor="middle" font-weight="bold">C</text><circle cx="384" cy="330" r="16" class="s-green f-green" stroke-width="2"/><text x="384" y="334" class="t-green" font-size="12" text-anchor="middle" font-weight="bold">D</text><circle cx="340" cy="274" r="16" class="s-purple f-purple" stroke-width="2"/><text x="340" y="278" class="t-purple" font-size="12" text-anchor="middle" font-weight="bold">*</text><circle cx="472" cy="274" r="16" class="s-green f-green" stroke-width="2"/><text x="472" y="278" class="t-green" font-size="12" text-anchor="middle" font-weight="bold">E</text><circle cx="428" cy="218" r="16" class="s-purple f-purple" stroke-width="2"/><text x="428" y="222" class="t-purple" font-size="12" text-anchor="middle" font-weight="bold">/</text><circle cx="252" cy="162" r="16" class="s-purple f-purple" stroke-width="2"/><text x="252" y="166" class="t-purple" font-size="12" text-anchor="middle" font-weight="bold">-</text><circle cx="560" cy="162" r="16" class="s-green f-green" stroke-width="2"/><text x="560" y="166" class="t-green" font-size="12" text-anchor="middle" font-weight="bold">F</text><circle cx="516" cy="106" r="16" class="s-purple f-purple" stroke-width="2"/><text x="516" y="110" class="t-purple" font-size="12" text-anchor="middle" font-weight="bold">+</text><circle cx="76" cy="50" r="16" class="s-red f-red" stroke-width="2"/><text x="76" y="54" class="t-red" font-size="12" text-anchor="middle" font-weight="bold">=</text></svg>
<div class="tw"><table><tr><th>Traversal</th><th class="l">Rule</th><th class="l">Visit order</th><th class="l">Meaning</th></tr>
<tr><td class="b">Inorder</td><td class="l">left, root, right</td><td class="l"><b>X = A + B - C * D / E + F</b></td><td class="l">infix; fully bracketed: X = (((A + B) - ((C * D) / E)) + F)</td></tr>
<tr><td class="p">Preorder</td><td class="l">root, left, right</td><td class="l"><b>= X + - + A B / * C D E F</b></td><td class="l">prefix (Polish) form</td></tr>
<tr><td class="g">Postorder</td><td class="l">left, right, root</td><td class="l"><b>X A B + C D * E / - F + =</b></td><td class="l">postfix (reverse Polish) form</td></tr></table></div>
<div class="steps">
<div class="st"><b>Preorder step by step:</b> visit = ; go left: X (leaf); go right: + ; its left: - ; its left: + then A, B; back to - , right: / ; its left: * then C, D; then E; back to the top + , right: F.</div>
<div class="st"><b>Inorder step by step:</b> X, then = , then the right subtree: in the + node, the left subtree (A + B - C * D / E) comes before + and F.</div>
<div class="st"><b>Postorder step by step:</b> X; then A B + ; then C D * E / ; then - ; then F + ; finally = .</div></div>
<h3>(b) Build the tree from inorder D B H E A F C I G and preorder A B D E H C F G I (5 marks)</h3>
<p>(The question says "infix ... postfix", but the data given are inorder and preorder traversals; the standard method is below.)</p>
<div class="box def"><p class="t">Algorithm BUILD(in[lo..hi])</p><ol><li>If lo &gt; hi return NULL.</li><li>Take the next symbol of the preorder sequence: it is the root of this subtree.</li><li>Find its position k in in[lo..hi].</li><li>root.left = BUILD(in[lo..k-1]); root.right = BUILD(in[k+1..hi]).</li><li>Return root.</li></ol></div>
<div class="tw"><table><tr><th>Step</th><th>Root (next in preorder)</th><th class="l">Inorder segment</th><th class="l">Left part</th><th class="l">Right part</th></tr>
<tr><td>1</td><td class="y">A</td><td class="l">D B H E <b>A</b> F C I G</td><td class="l">D B H E</td><td class="l">F C I G</td></tr>
<tr><td>2</td><td class="b">B</td><td class="l">D <b>B</b> H E</td><td class="l">D</td><td class="l">H E</td></tr>
<tr><td>3</td><td class="b">D</td><td class="l"><b>D</b></td><td class="l">-</td><td class="l">-</td></tr>
<tr><td>4</td><td class="b">E</td><td class="l">H <b>E</b></td><td class="l">H</td><td class="l">-</td></tr>
<tr><td>5</td><td class="b">H</td><td class="l"><b>H</b></td><td class="l">-</td><td class="l">-</td></tr>
<tr><td>6</td><td class="g">C</td><td class="l">F <b>C</b> I G</td><td class="l">F</td><td class="l">I G</td></tr>
<tr><td>7</td><td class="g">F</td><td class="l"><b>F</b></td><td class="l">-</td><td class="l">-</td></tr>
<tr><td>8</td><td class="g">G</td><td class="l">I <b>G</b></td><td class="l">I</td><td class="l">-</td></tr>
<tr><td>9</td><td class="g">I</td><td class="l"><b>I</b></td><td class="l">-</td><td class="l">-</td></tr></table></div><svg viewBox="0 0 416 244" class="fig" role="img" aria-label="Tree rebuilt from inorder D B H E A F C I G and preorder A B D E H C F G I" style="max-width:416px"><text x="208" y="16" class="t-mute" font-size="12" text-anchor="middle">Tree rebuilt from the two traversals</text><line x1="164" y1="178" x2="120" y2="202" stroke="currentColor" stroke-width="1"/><line x1="76" y1="122" x2="32" y2="146" stroke="currentColor" stroke-width="1"/><line x1="76" y1="122" x2="164" y2="146" stroke="currentColor" stroke-width="1"/><line x1="384" y1="178" x2="340" y2="202" stroke="currentColor" stroke-width="1"/><line x1="296" y1="122" x2="252" y2="146" stroke="currentColor" stroke-width="1"/><line x1="296" y1="122" x2="384" y2="146" stroke="currentColor" stroke-width="1"/><line x1="208" y1="66" x2="76" y2="90" stroke="currentColor" stroke-width="1"/><line x1="208" y1="66" x2="296" y2="90" stroke="currentColor" stroke-width="1"/><circle cx="32" cy="162" r="16" class="s-blue f-blue" stroke-width="2"/><text x="32" y="166" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">D</text><circle cx="120" cy="218" r="16" class="s-blue f-blue" stroke-width="2"/><text x="120" y="222" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">H</text><circle cx="164" cy="162" r="16" class="s-blue f-blue" stroke-width="2"/><text x="164" y="166" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">E</text><circle cx="76" cy="106" r="16" class="s-blue f-blue" stroke-width="2"/><text x="76" y="110" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">B</text><circle cx="252" cy="162" r="16" class="s-blue f-blue" stroke-width="2"/><text x="252" y="166" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">F</text><circle cx="340" cy="218" r="16" class="s-blue f-blue" stroke-width="2"/><text x="340" y="222" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">I</text><circle cx="384" cy="162" r="16" class="s-blue f-blue" stroke-width="2"/><text x="384" y="166" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">G</text><circle cx="296" cy="106" r="16" class="s-blue f-blue" stroke-width="2"/><text x="296" y="110" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">C</text><circle cx="208" cy="50" r="16" class="s-amber f-amber" stroke-width="2"/><text x="208" y="54" class="t-amber" font-size="12" text-anchor="middle" font-weight="bold">A</text></svg>
<p class="ans">Postorder of the rebuilt tree (check): D H E B F I G C A.</p>
<pre><code>#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;
#include &lt;string.h&gt;

struct node { char data; struct node *left, *right; };

char pre[] = "ABDEHCFGI", in[] = "DBHEAFCIG";
int preIndex = 0;

int search(char a[], int lo, int hi, char x) {
    int i;
    for (i = lo; i &lt;= hi; i++) if (a[i] == x) return i;
    return -1;
}

/* build the subtree whose inorder sequence is in[lo..hi] */
struct node *build(int lo, int hi) {
    struct node *t;
    int k;
    if (lo &gt; hi) return NULL;
    t = (struct node *)malloc(sizeof(struct node));
    t-&gt;data = pre[preIndex++];                /* next preorder symbol is the root */
    k = search(in, lo, hi, t-&gt;data);          /* split inorder at the root        */
    t-&gt;left = build(lo, k - 1);
    t-&gt;right = build(k + 1, hi);
    return t;
}

void postorder(struct node *t) {
    if (t == NULL) return;
    postorder(t-&gt;left); postorder(t-&gt;right); printf("%c ", t-&gt;data);
}

int main(void) {
    struct node *root = build(0, (int)strlen(in) - 1);
    printf("Postorder: "); postorder(root); printf("\n");
    return 0;
}</code></pre>
<p>The program printed <code>Postorder: D H E B F I G C A</code>. Time $O(n^2)$ with the linear search for k ($O(n)$ with a hash map of positions).</p>
<div class="box tip"><p class="t">Marking split (likely)</p><p>(a) tree sketch 1, three traversals with steps 4. (b) algorithm 2, step table 2, final tree 1.</p></div></details>
<div class="tool"><p class="tt">Rebuild a tree from inorder + preorder <span>single-character node names, no repeats</span></p>
<div class="row"><span>inorder</span><input data-x="rin" value="DBHEAFCIG" style="width:12em"><span>preorder</span><input data-x="rpre" value="ABDEHCFGI" style="width:12em"><button class="btn p" data-x="rgo">Rebuild</button></div>
<div class="out" data-x="rout">Press Rebuild to get the tree and its postorder.</div></div>

<div class="box warn"><p class="t">Where marks were lost on these papers</p>
<ul><li>Writing $\Theta(n \log n)$ for Paper B Q1 (the work per call is constant, so it is $\Theta(n)$).</li>
<li>Forgetting the initial DEQUEUE underflow and the overflow of 23 in Paper B Q3.</li>
<li>Changing head before linking the new node (insert at beginning): the whole list is lost.</li>
<li>Including a node with coefficient 0 in a polynomial sum, or not copying the leftover terms after one list ends.</li>
<li>Inserting repeated letters into the BST in Paper A Q5, or deleting T by just removing it (its subtrees must be re-attached).</li>
<li>Stating a loop invariant without the three parts (initialisation, maintenance, termination).</li></ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">T(n) = T(n/3) + T(2n/3) + c</div><div class="bk">$\Theta(n)$: between n and 3n leaves, 2L - 1 calls.</div></div>
<div class="flip"><div class="fr">T(n) = 2T(n/4) + n</div><div class="bk">$a = 2, b = 4$, $n^{1/2}$ vs $n$: case 3, $\Theta(n)$.</div></div>
<div class="flip"><div class="fr">ReverseNumber time</div><div class="bk">$\Theta(\log n)$: one iteration per digit. Space $O(1)$.</div></div>
<div class="flip"><div class="fr">Factorial invariant</div><div class="bk">At the start of iteration i, fact = (i-1)!.</div></div>
<div class="flip"><div class="fr">for j &lt; N: g(j), g linear</div><div class="bk">$0 + 1 + \ldots + (N-1) = N(N-1)/2$, so $O(N^2)$.</div></div>
<div class="flip"><div class="fr">Paper B Q3 final queue</div><div class="bk">67 87 12, front = 2, rear = 4; 23 overflowed; dequeues gave underflow, 45, 56.</div></div>
<div class="flip"><div class="fr">Paper A Q3 output</div><div class="bk">q1 = 85 65 90 75 45, q2 = 15 35 25 10.</div></div>
<div class="flip"><div class="fr">P1 + P2 (Paper B Q4)</div><div class="bk">$8x^3 + 6x^2 + 2x - 5$.</div></div>
<div class="flip"><div class="fr">Postorder of the DATASTRUCTURE BST</div><div class="bk">C A E R S U T D</div></div>
<div class="flip"><div class="fr">Postorder from in DBHEAFCIG, pre ABDEHCFGI</div><div class="bk">D H E B F I G C A</div></div>
</div>
`,
  quiz: [
    {q: "In a singly linked list, inserting a node at the beginning takes:", o: ["$O(1)$", "$O(\\log n)$", "$O(n)$", "$O(n^2)$"], a: 0, w: "Only two pointer assignments: t->next = head; head = t."},
    {q: "Which order of statements correctly inserts node t at the front?", o: ["head = t; t->next = head;", "t->next = head; head = t;", "t = head; head = t->next;", "head->next = t;"], a: 1, w: "Link the new node to the old first node before moving head, otherwise the list is lost (t would point to itself)."},
    {q: "Deleting the last node of a singly linked list (only head given) costs:", o: ["$O(1)$", "$O(n)$ because we must find the second-last node", "$O(\\log n)$", "$O(n^2)$"], a: 1, w: "The predecessor of the last node is reachable only by walking from head."},
    {q: "In a doubly linked list, deleting a node p (not first or last) needs:", o: ["p->prev->next = p->next; p->next->prev = p->prev;", "p->next = NULL;", "head = p->next;", "p->prev = p->next;"], a: 0, w: "Both neighbours must bypass p, then p can be freed."},
    {q: "In a circular singly linked list, the last node's next points to:", o: ["NULL", "Itself", "The first node", "The second node"], a: 2, w: "That is what makes it circular; traversal stops when we come back to the start."},
    {q: "Linked stack: push is done at which end for $O(1)$ push and pop?", o: ["At the tail", "At the head (top = head)", "In the middle", "Either end costs O(n)"], a: 1, w: "Inserting and deleting at the head are both O(1), so the head is the top of the stack."},
    {q: "Linked queue with front and rear pointers: enqueue happens at", o: ["front", "rear", "the middle", "head and tail both"], a: 1, w: "Enqueue appends after rear; dequeue removes at front. Both are O(1)."},
    {q: "Adding polynomials with m and n terms using linked lists takes:", o: ["$O(mn)$", "$O(m + n)$", "$O(m \\log n)$", "$O(\\max(m, n)^2)$"], a: 1, w: "Each step advances at least one pointer, like merging two sorted lists."},
    {q: "Number of calls made by F(n) with $T(n) = T(n/3) + T(2n/3) + c$ grows like:", o: ["$\\log n$", "$n$", "$n \\log n$", "$n^2$"], a: 1, w: "Leaves number between n and 3n and calls = 2L - 1, so the cost is linear."},
    {q: "Master theorem: $T(n) = 2T(n/2) + n$ gives", o: ["$\\Theta(n)$", "$\\Theta(n \\log n)$", "$\\Theta(n^2)$", "$\\Theta(\\log n)$"], a: 1, w: "$n^{\\log_2 2} = n = f(n)$: case 2, multiply by $\\log n$."},
    {q: "for (i = 1; i < n; i = i * 2) count++; runs about", o: ["n times", "$\\log_2 n$ times", "$n/2$ times", "$\\sqrt{n}$ times"], a: 1, w: "i doubles: 1, 2, 4, ..., so about $\\log_2 n$ iterations."},
    {q: "The loop invariant must be shown to hold at which three points?", o: ["Start, middle, end of the program", "Initialisation, maintenance, termination", "Base case, hypothesis, conclusion", "Best, average, worst case"], a: 1, w: "These three properties together prove the loop correct."},
    {q: "Postorder of the BST built from D A T S R U C E is:", o: ["A C D E R S T U", "D A C T S R E U", "C A E R S U T D", "E R S U T C A D"], a: 2, w: "Left subtree (C A), then right subtree (E R S U T), then root D."},
    {q: "Inorder of an expression tree gives the", o: ["prefix form", "infix form", "postfix form", "level order"], a: 1, w: "left, root, right puts each operator between its operands."}
  ],
  exam: [
    {q: "[Paper A (CAT-1 E1+TE1, 31.01.2026) Q3, 10 marks] Develop an algorithm that reads n integers and pushes them onto a stack in the order entered, then reads a key. Pop the elements one at a time: if a popped element is greater than the key, enqueue it into queue q1; otherwise (less than or equal) enqueue it into queue q2. When the stack is empty, display q1 and q2. Trace the algorithm step by step for the input {45, 10, 75, 25, 90, 35, 65, 15, 85} with key = 35.", m: 10, ans: String.raw`<p><b>Idea.</b> A stack reverses the input order (LIFO); each popped value is routed to one of two FIFO queues, so each queue keeps the <i>popped</i> order.</p>
<h3>Algorithm STACK_SPLIT (4 marks)</h3>
<ol>
<li>Set top = -1; f1 = r1 = -1; f2 = r2 = -1. Read n.</li>
<li>Repeat for i = 1 to n: read x; if top = MAX-1 print "overflow" and stop, else top = top + 1, STACK[top] = x.</li>
<li>Read key.</li>
<li>Repeat while top != -1:
 (a) x = STACK[top]; top = top - 1. &nbsp;[POP]
 (b) If x &gt; key then ENQUEUE(q1, x) else ENQUEUE(q2, x).</li>
<li>Display q1 from f1 to r1 and q2 from f2 to r2. Stop.</li>
</ol>
<p>ENQUEUE(q, x): if r = MAX-1 then overflow; else if f = -1 then f = 0; r = r + 1; q[r] = x.</p>
<h3>Trace for {45, 10, 75, 25, 90, 35, 65, 15, 85}, key = 35 (5 marks)</h3>
<p><b>Push phase:</b> the values are pushed in the order entered, so 45 is at the bottom (index 0) and 85 on top (index 8, top = 8).</p>

<p><b>Pop phase:</b> values come out in reverse order 85, 15, 65, 35, 90, 25, 75, 10, 45.</p>
<div class="tw"><table><tr><th>Pop #</th><th>Popped</th><th>top after</th><th>Test</th><th>Goes to</th><th class="l">q1 (front ... rear)</th><th class="l">q2 (front ... rear)</th></tr><tr><td>1</td><td>85</td><td>7</td><td>85 &gt; 35</td><td class="g">q1</td><td class="l">85</td><td class="l">-</td></tr><tr><td>2</td><td>15</td><td>6</td><td>15 &lt;= 35</td><td class="p">q2</td><td class="l">85</td><td class="l">15</td></tr><tr><td>3</td><td>65</td><td>5</td><td>65 &gt; 35</td><td class="g">q1</td><td class="l">85 65</td><td class="l">15</td></tr><tr><td>4</td><td>35</td><td>4</td><td>35 &lt;= 35</td><td class="p">q2</td><td class="l">85 65</td><td class="l">15 35</td></tr><tr><td>5</td><td>90</td><td>3</td><td>90 &gt; 35</td><td class="g">q1</td><td class="l">85 65 90</td><td class="l">15 35</td></tr><tr><td>6</td><td>25</td><td>2</td><td>25 &lt;= 35</td><td class="p">q2</td><td class="l">85 65 90</td><td class="l">15 35 25</td></tr><tr><td>7</td><td>75</td><td>1</td><td>75 &gt; 35</td><td class="g">q1</td><td class="l">85 65 90 75</td><td class="l">15 35 25</td></tr><tr><td>8</td><td>10</td><td>0</td><td>10 &lt;= 35</td><td class="p">q2</td><td class="l">85 65 90 75</td><td class="l">15 35 25 10</td></tr><tr><td>9</td><td>45</td><td>-1</td><td>45 &gt; 35</td><td class="g">q1</td><td class="l">85 65 90 75 45</td><td class="l">15 35 25 10</td></tr></table></div>
<p class="ans"><b>Output:</b> q1 = 85 65 90 75 45 &nbsp; and &nbsp; q2 = 15 35 25 10. Note 35 goes to q2 because the test for q1 is strictly "greater than".</p>
<h3>C program (optional but scores well)</h3>
<pre><code>#include &lt;stdio.h&gt;
#define MAX 50

int stack[MAX], top = -1;
int q1[MAX], f1 = -1, r1 = -1;
int q2[MAX], f2 = -1, r2 = -1;

void push(int x) {
    if (top == MAX - 1) { printf("Stack overflow\n"); return; }
    stack[++top] = x;
}
int pop(void) {
    if (top == -1) { printf("Stack underflow\n"); return -1; }
    return stack[top--];
}
void enqueue(int q[], int *f, int *r, int x) {
    if (*r == MAX - 1) { printf("Queue overflow\n"); return; }
    if (*f == -1) *f = 0;
    q[++(*r)] = x;
}
void display(const char *name, int q[], int f, int r) {
    int i;
    printf("%s: ", name);
    if (f == -1) { printf("empty\n"); return; }
    for (i = f; i &lt;= r; i++) printf("%d ", q[i]);
    printf("\n");
}
int main(void) {
    int n, i, x, key;
    printf("n: ");
    if (scanf("%d", &amp;n) != 1 || n &gt; MAX) return 1;
    for (i = 0; i &lt; n; i++) { scanf("%d", &amp;x); push(x); }
    printf("key: ");
    scanf("%d", &amp;key);
    while (top != -1) {
        x = pop();
        if (x &gt; key) enqueue(q1, &amp;f1, &amp;r1, x);
        else         enqueue(q2, &amp;f2, &amp;r2, x);
    }
    display("q1 (&gt; key)", q1, f1, r1);
    display("q2 (&lt;= key)", q2, f2, r2);
    return 0;
}</code></pre>
<p>Sample run: input 9, the nine values, key 35 printed <code>q1 (&gt; key): 85 65 90 75 45</code> and <code>q2 (&lt;= key): 15 35 25 10</code>.</p>
<p><b>Complexity (1 mark):</b> n pushes, n pops, n enqueues, each $O(1)$, so $O(n)$ time and $O(n)$ extra space for the stack and queues.</p>
<div class="box tip"><p class="t">Marking split (likely)</p><p>Algorithm 4, push trace with stack picture 1, pop trace table 3, final queues 1, complexity 1.</p></div>`},
    {q: "[Paper B (CAT-1 E2+TE2, 31/01/2026) Q3, 10 marks] A circular queue is implemented with an array of size 5 and is initially empty. First perform a DEQUEUE. Then ENQUEUE 45, 56, 67, 87, 12 and 23 in that order, and then perform DEQUEUE twice. Trace every operation, show the result of every DEQUEUE call and the elements in the queue after each operation. Also write the algorithm or pseudocode for ENQUEUE and DEQUEUE on a circular queue.", m: 10, ans: String.raw`<p><b>Convention (state it first):</b> array QUEUE[0..4], MAX = 5, front = rear = -1 means empty (as in your class slides). The queue is full when front = 0 and rear = MAX-1, or when front = rear + 1.</p>
<h3>Trace (6 marks): tap through each operation</h3>
<div class="steps"><div class="st"><b>Operation 1: DEQUEUE</b> <span class="tag red">underflow</span> Queue empty (front = -1): report UNDERFLOW, nothing changes.<div class="tw"><table><tr><th>[0]</th><th>[1]</th><th>[2]</th><th>[3]</th><th>[4]</th></tr><tr><td class="">-</td><td class="">-</td><td class="">-</td><td class="">-</td><td class="">-</td></tr></table></div>front = -1, rear = -1</div><div class="st"><b>Operation 2: ENQUEUE 45</b> <span class="tag green">ok</span> rear = 0, queue[0] = 45. First element, so front = rear = 0.<div class="tw"><table><tr><th>[0] F R</th><th>[1]</th><th>[2]</th><th>[3]</th><th>[4]</th></tr><tr><td class="g">45</td><td class="">-</td><td class="">-</td><td class="">-</td><td class="">-</td></tr></table></div>front = 0, rear = 0</div><div class="st"><b>Operation 3: ENQUEUE 56</b> <span class="tag green">ok</span> rear = 1, queue[1] = 56.<div class="tw"><table><tr><th>[0] F</th><th>[1] R</th><th>[2]</th><th>[3]</th><th>[4]</th></tr><tr><td class="g">45</td><td class="y">56</td><td class="">-</td><td class="">-</td><td class="">-</td></tr></table></div>front = 0, rear = 1</div><div class="st"><b>Operation 4: ENQUEUE 67</b> <span class="tag green">ok</span> rear = 2, queue[2] = 67.<div class="tw"><table><tr><th>[0] F</th><th>[1]</th><th>[2] R</th><th>[3]</th><th>[4]</th></tr><tr><td class="g">45</td><td class="b">56</td><td class="y">67</td><td class="">-</td><td class="">-</td></tr></table></div>front = 0, rear = 2</div><div class="st"><b>Operation 5: ENQUEUE 87</b> <span class="tag green">ok</span> rear = 3, queue[3] = 87.<div class="tw"><table><tr><th>[0] F</th><th>[1]</th><th>[2]</th><th>[3] R</th><th>[4]</th></tr><tr><td class="g">45</td><td class="b">56</td><td class="b">67</td><td class="y">87</td><td class="">-</td></tr></table></div>front = 0, rear = 3</div><div class="st"><b>Operation 6: ENQUEUE 12</b> <span class="tag green">ok</span> rear = 4, queue[4] = 12.<div class="tw"><table><tr><th>[0] F</th><th>[1]</th><th>[2]</th><th>[3]</th><th>[4] R</th></tr><tr><td class="g">45</td><td class="b">56</td><td class="b">67</td><td class="b">87</td><td class="y">12</td></tr></table></div>front = 0, rear = 4</div><div class="st"><b>Operation 7: ENQUEUE 23</b> <span class="tag red">overflow</span> front = 0 and rear = MAX-1 = 4: queue FULL, report OVERFLOW. 23 is not stored.<div class="tw"><table><tr><th>[0] F</th><th>[1]</th><th>[2]</th><th>[3]</th><th>[4] R</th></tr><tr><td class="g">45</td><td class="b">56</td><td class="b">67</td><td class="b">87</td><td class="y">12</td></tr></table></div>front = 0, rear = 4</div><div class="st"><b>Operation 8: DEQUEUE</b> <span class="tag green">45</span> Returns 45; front moves to 1.<div class="tw"><table><tr><th>[0]</th><th>[1] F</th><th>[2]</th><th>[3]</th><th>[4] R</th></tr><tr><td class="">-</td><td class="g">56</td><td class="b">67</td><td class="b">87</td><td class="y">12</td></tr></table></div>front = 1, rear = 4</div><div class="st"><b>Operation 9: DEQUEUE</b> <span class="tag green">56</span> Returns 56; front moves to 2.<div class="tw"><table><tr><th>[0]</th><th>[1]</th><th>[2] F</th><th>[3]</th><th>[4] R</th></tr><tr><td class="">-</td><td class="">-</td><td class="g">67</td><td class="b">87</td><td class="y">12</td></tr></table></div>front = 2, rear = 4</div></div>
<div class="tw"><table><tr><th>#</th><th>Operation</th><th>Result</th><th>front</th><th>rear</th><th class="l">Queue contents (front to rear)</th></tr>
<tr><td>1</td><td>DEQUEUE</td><td class="r">UNDERFLOW</td><td>-1</td><td>-1</td><td class="l">empty</td></tr>
<tr><td>2</td><td>ENQUEUE 45</td><td class="g">stored at [0]</td><td>0</td><td>0</td><td class="l">45</td></tr>
<tr><td>3</td><td>ENQUEUE 56</td><td class="g">stored at [1]</td><td>0</td><td>1</td><td class="l">45 56</td></tr>
<tr><td>4</td><td>ENQUEUE 67</td><td class="g">stored at [2]</td><td>0</td><td>2</td><td class="l">45 56 67</td></tr>
<tr><td>5</td><td>ENQUEUE 87</td><td class="g">stored at [3]</td><td>0</td><td>3</td><td class="l">45 56 67 87</td></tr>
<tr><td>6</td><td>ENQUEUE 12</td><td class="g">stored at [4]</td><td>0</td><td>4</td><td class="l">45 56 67 87 12 (full)</td></tr>
<tr><td>7</td><td>ENQUEUE 23</td><td class="r">OVERFLOW</td><td>0</td><td>4</td><td class="l">45 56 67 87 12</td></tr>
<tr><td>8</td><td>DEQUEUE</td><td class="b">returns 45</td><td>1</td><td>4</td><td class="l">56 67 87 12</td></tr>
<tr><td>9</td><td>DEQUEUE</td><td class="b">returns 56</td><td>2</td><td>4</td><td class="l">67 87 12</td></tr></table></div>
<p class="ans">Results of the DEQUEUE calls: 1st = underflow, 2nd = 45, 3rd = 56. Final queue: 67 87 12 (front = 2, rear = 4). ENQUEUE 23 overflowed.</p>
<div class="box note"><p class="t">Why this is still worth being circular</p><p>After the two dequeues, cells [0] and [1] are free. A further ENQUEUE 23 would now succeed: rear = 4 = MAX-1 and front != 0, so rear wraps to 0 and 23 goes into QUEUE[0]. A linear queue would still report overflow here.</p></div>
<h3>Algorithms (4 marks)</h3>
<div class="cards"><div class="card2 green"><b>ENQUEUE(x)</b>1. If (front = 0 and rear = MAX-1) or front = rear + 1: print "Overflow", return.<br>2. If front = -1: front = rear = 0.<br>3. Else if rear = MAX-1: rear = 0.<br>4. Else rear = rear + 1.<br>5. QUEUE[rear] = x.</div>
<div class="card2 blue"><b>DEQUEUE()</b>1. If front = -1: print "Underflow", return.<br>2. x = QUEUE[front].<br>3. If front = rear: front = rear = -1.<br>4. Else if front = MAX-1: front = 0.<br>5. Else front = front + 1.<br>6. Return x.</div></div>
<p>Compact form: rear = (rear + 1) % MAX and front = (front + 1) % MAX do the same wrap-round in one line.</p>
<pre><code>#include &lt;stdio.h&gt;
#define MAX 5

int queue[MAX];
int front = -1, rear = -1;

void enqueue(int x) {
    if ((front == 0 &amp;&amp; rear == MAX - 1) || (front == rear + 1)) {
        printf("ENQUEUE %d: OVERFLOW (queue full)\n", x);
        return;
    }
    if (front == -1)                 /* first element */
        front = rear = 0;
    else if (rear == MAX - 1)        /* wrap round */
        rear = 0;
    else
        rear = rear + 1;
    queue[rear] = x;
    printf("ENQUEUE %d: front=%d rear=%d\n", x, front, rear);
}

int dequeue(void) {
    int x;
    if (front == -1) {
        printf("DEQUEUE: UNDERFLOW (queue empty)\n");
        return -1;
    }
    x = queue[front];
    if (front == rear)               /* last element removed */
        front = rear = -1;
    else if (front == MAX - 1)       /* wrap round */
        front = 0;
    else
        front = front + 1;
    printf("DEQUEUE returns %d: front=%d rear=%d\n", x, front, rear);
    return x;
}

void display(void) {
    int i;
    if (front == -1) { printf("Queue: empty\n"); return; }
    printf("Queue:");
    for (i = front; ; i = (i + 1) % MAX) {
        printf(" %d", queue[i]);
        if (i == rear) break;
    }
    printf("\n");
}

int main(void) {
    int data[] = {45, 56, 67, 87, 12, 23};
    int i;
    dequeue();
    for (i = 0; i &lt; 6; i++) { enqueue(data[i]); display(); }
    dequeue(); display();
    dequeue(); display();
    return 0;
}</code></pre>
<p>Running this program printed exactly the trace above (underflow, five stores, overflow for 23, then 45 and 56 returned, final queue 67 87 12).</p>
<div class="box tip"><p class="t">Marking split (likely)</p><p>Underflow and overflow identified 2, state after each operation 4, enqueue algorithm 2, dequeue algorithm 2.</p></div>`},
    {q: "[Paper A (CAT-1 E1+TE1) Q4, 10 marks (2 + 6 + 2)] (i) Describe a singly linked list and its internal structure with a neat labelled diagram. (2) (ii) Develop step-by-step algorithms, each illustrated with a diagram of the link changes, for: insertion of a node at the beginning; insertion in the middle (after a specified position); deletion of a node from the beginning. (6) (iii) Compare a singly linked list with an array: give two advantages that justify linked lists for dynamic memory management. (2)", m: 10, ans: String.raw`<h3>(i) Concept and structure (2 marks)</h3>
<p>A <b>singly linked list</b> is a linear collection of <b>nodes</b> stored anywhere in memory. Each node has two fields: <b>data</b> and <b>next</b> (the address of the following node). A pointer <b>head</b> (START) holds the address of the first node; the last node's next is <b>NULL</b>. Traversal is one-way, from head to NULL.</p>
<pre><code>struct node {
    int data;
    struct node *next;
};
struct node *head = NULL;   /* empty list */</code></pre>
<h3>(ii) Algorithms with diagrams (6 marks)</h3>
<div class="wex"><p class="lab">Insertion at the beginning</p><ol><li>Create node t (malloc); if t = NULL report "memory full".</li><li>t->data = x.</li><li>t->next = head &nbsp;(new node points to the old first node).</li><li>head = t &nbsp;(head points to the new node). Order matters: doing step 4 first loses the list.</li></ol><p class="ans">$O(1)$</p></div>

<div class="wex"><p class="lab">Insertion in the middle (after a specified position pos)</p><ol><li>p = head; repeat pos-1 times: p = p->next. If p becomes NULL: "position does not exist", stop.</li><li>Create t, t->data = x.</li><li>t->next = p->next &nbsp;(new node points to p's old successor).</li><li>p->next = t.</li></ol><p class="ans">$O(pos)$ for the walk, $O(1)$ for the link change</p></div>

<div class="wex"><p class="lab">Deletion from the beginning</p><ol><li>If head = NULL: "underflow", stop.</li><li>t = head.</li><li>head = head->next.</li><li>free(t).</li></ol><p class="ans">$O(1)$</p></div>
<pre><code>#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;

struct node {
    int data;
    struct node *next;
};
struct node *head = NULL;

struct node *newnode(int x) {
    struct node *t = (struct node *)malloc(sizeof(struct node));
    if (t == NULL) { printf("Memory full\n"); exit(1); }
    t-&gt;data = x; t-&gt;next = NULL;
    return t;
}

void insert_begin(int x) {
    struct node *t = newnode(x);
    t-&gt;next = head;          /* 1. new node points to old first node */
    head = t;                /* 2. head points to new node           */
}

/* insert x after the node at position pos (positions start at 1) */
void insert_after(int pos, int x) {
    struct node *p = head, *t;
    int i;
    for (i = 1; i &lt; pos &amp;&amp; p != NULL; i++)
        p = p-&gt;next;
    if (p == NULL) { printf("Position %d does not exist\n", pos); return; }
    t = newnode(x);
    t-&gt;next = p-&gt;next;       /* 1. new node points to p's successor */
    p-&gt;next = t;             /* 2. p points to new node             */
}

void delete_begin(void) {
    struct node *t;
    if (head == NULL) { printf("Underflow: list empty\n"); return; }
    t = head;
    head = head-&gt;next;       /* 1. head moves to second node */
    printf("Deleted %d\n", t-&gt;data);
    free(t);                 /* 2. old first node returned   */
}

void display(void) {
    struct node *p;
    for (p = head; p != NULL; p = p-&gt;next) printf("%d -&gt; ", p-&gt;data);
    printf("NULL\n");
}

int main(void) {
    insert_begin(30); insert_begin(20); insert_begin(10); display();
    insert_begin(5);  display();
    insert_after(2, 15); display();
    delete_begin(); display();
    insert_after(9, 99);
    return 0;
}</code></pre>
<p>Output of the program: <code>10 -&gt; 20 -&gt; 30</code>, then <code>5 -&gt; 10 -&gt; 20 -&gt; 30</code>, then <code>5 -&gt; 10 -&gt; 15 -&gt; 20 -&gt; 30</code>, then "Deleted 5" and <code>10 -&gt; 15 -&gt; 20 -&gt; 30</code>; inserting after position 9 prints "Position 9 does not exist".</p>
<h3>(iii) Linked list vs array: two advantages for dynamic memory (2 marks)</h3>
<div class="cards"><div class="card2 green"><b>1. Size grows and shrinks at run time</b>Nodes are created with malloc and returned with free, so there is no fixed MAX, no overflow while memory lasts, and no space reserved in advance.</div><div class="card2 blue"><b>2. Cheap insertion and deletion</b>Only two pointers change; an array must shift up to n elements ($O(n)$) to open or close a gap.</div></div>
<div class="box tip"><p class="t">Marking split (printed on the paper)</p><p>(i) 2 marks, (ii) 6 marks (2 per operation: algorithm + diagram), (iii) 2 marks.</p></div>`},
    {q: "[Paper B (CAT-1 E2+TE2) Q4, 10 marks] Two polynomials are stored as singly linked lists, each node holding a coefficient and an exponent: $P_1(x) = 5x^3 + 4x^2 + 2x + 1$ and $P_2(x) = 3x^3 + 2x^2 - 6$. Write an algorithm for polynomial addition using this representation and trace it step by step, showing how terms with the same exponent are compared and combined. Draw neat linked-list diagrams for $P_1$, $P_2$ and the result.", m: 10, ans: String.raw`<p><b>Representation:</b> each term is a node with three fields: COEF, EXP and NEXT, kept in <b>decreasing order of exponent</b>. Only non-zero terms are stored.</p>

<h3>Algorithm POLY_ADD(P1, P2) (4 marks)</h3>
<ol>
<li>p = P1, q = P2, R = NULL (result), tail = NULL.</li>
<li>Repeat while p != NULL and q != NULL:
 <br>(a) if p-&gt;exp &gt; q-&gt;exp: append (p-&gt;coef, p-&gt;exp) to R; p = p-&gt;next.
 <br>(b) else if p-&gt;exp &lt; q-&gt;exp: append (q-&gt;coef, q-&gt;exp) to R; q = q-&gt;next.
 <br>(c) else (equal exponents): sum = p-&gt;coef + q-&gt;coef; if sum != 0 append (sum, p-&gt;exp); p = p-&gt;next; q = q-&gt;next.</li>
<li>Copy every remaining node of p (if any) to R.</li>
<li>Copy every remaining node of q (if any) to R.</li>
<li>Return R.</li></ol>
<p>Append = create a node, set its fields, NEXT = NULL, link it after tail (or make it the head if R is empty), then tail = new node.</p>
<h3>Trace (4 marks)</h3>
<div class="tw"><table><tr><th>Step</th><th>p points to</th><th>q points to</th><th>Compare exponents</th><th class="l">Action</th><th class="l">Result so far</th></tr>
<tr><td>1</td><td>(5, 3)</td><td>(3, 3)</td><td class="g">3 = 3</td><td class="l">coef 5 + 3 = 8, append (8, 3); advance p and q</td><td class="l">8x³</td></tr>
<tr><td>2</td><td>(4, 2)</td><td>(2, 2)</td><td class="g">2 = 2</td><td class="l">coef 4 + 2 = 6, append (6, 2); advance both</td><td class="l">8x³ + 6x²</td></tr>
<tr><td>3</td><td>(2, 1)</td><td>(-6, 0)</td><td class="y">1 &gt; 0</td><td class="l">copy p's term (2, 1); advance p only</td><td class="l">8x³ + 6x² + 2x</td></tr>
<tr><td>4</td><td>(1, 0)</td><td>(-6, 0)</td><td class="g">0 = 0</td><td class="l">coef 1 + (-6) = -5, append (-5, 0); advance both</td><td class="l">8x³ + 6x² + 2x - 5</td></tr>
<tr><td>5</td><td>NULL</td><td>NULL</td><td>-</td><td class="l">both lists finished; nothing left to copy</td><td class="l"><b>done</b></td></tr></table></div>
<p class="ans">$P_1(x) + P_2(x) = 8x^3 + 6x^2 + 2x - 5$</p>
<pre><code>#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;

struct node {
    int coef, exp;
    struct node *next;
};

/* append a term at the end of the list whose last node is *tail */
void append(struct node **head, struct node **tail, int c, int e) {
    struct node *t = (struct node *)malloc(sizeof(struct node));
    t-&gt;coef = c; t-&gt;exp = e; t-&gt;next = NULL;
    if (*head == NULL) *head = t; else (*tail)-&gt;next = t;
    *tail = t;
}

struct node *add(struct node *p, struct node *q) {
    struct node *r = NULL, *tail = NULL;
    while (p != NULL &amp;&amp; q != NULL) {
        if (p-&gt;exp &gt; q-&gt;exp) {              /* term only in P1 */
            append(&amp;r, &amp;tail, p-&gt;coef, p-&gt;exp);  p = p-&gt;next;
        } else if (p-&gt;exp &lt; q-&gt;exp) {       /* term only in P2 */
            append(&amp;r, &amp;tail, q-&gt;coef, q-&gt;exp);  q = q-&gt;next;
        } else {                            /* same exponent: add */
            int s = p-&gt;coef + q-&gt;coef;
            if (s != 0) append(&amp;r, &amp;tail, s, p-&gt;exp);
            p = p-&gt;next;  q = q-&gt;next;
        }
    }
    while (p != NULL) { append(&amp;r, &amp;tail, p-&gt;coef, p-&gt;exp); p = p-&gt;next; }
    while (q != NULL) { append(&amp;r, &amp;tail, q-&gt;coef, q-&gt;exp); q = q-&gt;next; }
    return r;
}

void print(struct node *p) {
    while (p != NULL) {
        printf("%+dx^%d ", p-&gt;coef, p-&gt;exp);
        p = p-&gt;next;
    }
    printf("\n");
}

int main(void) {
    struct node *p1 = NULL, *t1 = NULL, *p2 = NULL, *t2 = NULL;
    append(&amp;p1, &amp;t1, 5, 3); append(&amp;p1, &amp;t1, 4, 2);
    append(&amp;p1, &amp;t1, 2, 1); append(&amp;p1, &amp;t1, 1, 0);
    append(&amp;p2, &amp;t2, 3, 3); append(&amp;p2, &amp;t2, 2, 2);
    append(&amp;p2, &amp;t2, -6, 0);
    print(add(p1, p2));
    return 0;
}</code></pre>
<p>The program printed <code>+8x^3 +6x^2 +2x^1 -5x^0</code>, matching the trace.</p>
<p><b>Complexity (1 mark):</b> each step advances p or q or both, so at most $m + n$ steps for lists of $m$ and $n$ terms: $O(m + n)$ time.</p>
<div class="box tip"><p class="t">Marking split (likely)</p><p>Node structure and diagrams of P1, P2 2, algorithm 4, trace 2, result diagram and complexity 2.</p></div>`},
    {q: "[Paper B (CAT-1 E2+TE2) Q1, 10 marks] Derive the recurrence relation for the algorithm below and find its time complexity with the recursion tree method.  Algorithm F(n): 1. if n &lt;= 1 return; 2. F(n/3); 3. F(2n/3); 4. perform constant work.", m: 10, ans: String.raw`<h3>1. Recurrence (3 marks)</h3>
<p>Line 1 is a comparison and return, line 4 is constant work, and lines 2 and 3 are recursive calls on inputs of size $n/3$ and $2n/3$:</p>
<div class="box formula"><p class="t">Recurrence</p><p>$$T(n) = \begin{cases} c_1 &amp; n \le 1 \\ T(n/3) + T(2n/3) + c &amp; n &gt; 1 \end{cases}$$</p></div>
<h3>2. Recursion tree (5 marks)</h3>

<ul>
<li>Each node of the tree is one call and costs a constant $c$ (only line 4 does work), so $T(n) = c \times (\text{number of calls})$.</li>
<li>Level $i$ has at most $2^i$ nodes, so level costs are $c, 2c, 4c, \ldots$ They <b>grow</b> (unlike the case $+n$, where every level costs $n$).</li>
<li>The tree is lopsided: the leftmost path ends after $\log_3 n$ levels, the rightmost after $\log_{3/2} n$ levels.</li>
<li><b>Counting leaves:</b> splitting a size $s$ into $s/3$ and $2s/3$ keeps the total size, so the sizes of all leaves add up to $n$. A leaf has size $\le 1$, and its parent had size $&gt; 1$, so the leaf has size $&gt; 1/3$. Hence $n \le L &lt; 3n$ leaves.</li>
<li>Every internal node has exactly 2 children, so the number of calls is $2L - 1$, between $2n - 1$ and $6n$.</li>
</ul>
<p>So $T(n) = c(2L - 1) = \Theta(n)$.</p>
<h3>3. Check by substitution (2 marks)</h3>
<p>Guess $T(n) \le dn - c$. Then $T(n) \le \left(d\frac{n}{3} - c\right) + \left(d\frac{2n}{3} - c\right) + c = dn - c$. The guess holds, so $T(n) = O(n)$; with the leaf count, $T(n) = \Omega(n)$.</p>
<p class="ans">Time complexity: $T(n) = \Theta(n)$.</p>
<div class="box warn"><p class="t">Do not write $\Theta(n \log n)$</p><p>$T(n) = T(n/3) + T(2n/3) + n$ (linear work per call) is the textbook example with answer $\Theta(n \log n)$: every level costs at most $n$ and there are $O(\log n)$ levels. Here the work per call is constant, so the answer is $\Theta(n)$. A quick program that counted the calls gave 1467 calls for $n = 1000$ and 148973 for $n = 100000$: about $1.5n$, clearly linear.</p></div>
<div class="box tip"><p class="t">Marking split (likely)</p><p>Recurrence 3, tree with level costs 4, final answer with justification 3.</p></div>`},
    {q: "[Paper B (CAT-1 E2+TE2) Q2, 10 marks] (a) Give the worst-case complexity of: for (i = 0; i &lt; N; i++) { statements; for (j = 0; j &lt; N; j = j + 2) { statements } } followed by for (j = 0; j &lt; M; j++) { statements }.  (b) Method f takes constant time and method g takes time linear in the value of its parameter. Find the complexity of (i) for (j = 0; j &lt; N; j++) f(j); (ii) for (j = 0; j &lt; N; j++) g(j); (iii) for (j = 0; j &lt; N; j++) g(k);", m: 10, ans: String.raw`<h3>(a) Two loops in a row (4 marks)</h3>
<div class="tw"><table><tr><th class="l">Fragment</th><th>Runs</th><th>Total</th></tr>
<tr><td class="l">outer: for (i = 0; i &lt; N; i++)</td><td>$N$ times</td><td rowspan="2" class="p">$N \cdot \lceil N/2 \rceil \approx N^2/2$</td></tr>
<tr><td class="l">inner: for (j = 0; j &lt; N; j = j + 2)</td><td>$\lceil N/2 \rceil$ times per outer pass (j = 0, 2, 4, ...)</td></tr>
<tr><td class="l">then: for (j = 0; j &lt; M; j++)</td><td>$M$ times</td><td class="b">$M$</td></tr></table></div>
<p>Loops in sequence add; nested loops multiply. Total $\approx N^2/2 + M$.</p>
<p class="ans">Worst case $O(N^2 + M)$. (If $M \le N^2$ this is $O(N^2)$; the step 2 in the inner loop halves the count but does not change the order.)</p>
<h3>(b) Loops with method calls (6 marks)</h3>
<p>f(x) takes constant time; g(x) takes time proportional to its argument x.</p>
<div class="tw"><table><tr><th class="l">Loop</th><th class="l">Work</th><th>Order</th></tr>
<tr><td class="l">(i) for (j = 0; j &lt; N; j++) f(j);</td><td class="l">$N$ calls x $O(1)$</td><td class="g">$O(N)$</td></tr>
<tr><td class="l">(ii) for (j = 0; j &lt; N; j++) g(j);</td><td class="l">$0 + 1 + 2 + \ldots + (N-1) = \frac{N(N-1)}{2}$</td><td class="r">$O(N^2)$</td></tr>
<tr><td class="l">(iii) for (j = 0; j &lt; N; j++) g(k);</td><td class="l">$N$ calls, each costing $k$ (k does not change inside the loop)</td><td class="y">$O(Nk)$</td></tr></table></div>
<p>For (iii): if k is a fixed constant the answer simplifies to $O(N)$; if k can be as large as N, it is $O(N^2)$. Writing $O(N \cdot k)$ and saying this is the safest full-mark answer.</p>
<div class="box tip"><p class="t">Marking split (likely)</p><p>(a) 4 marks: 2 for the nested part, 1 for the sequential loop, 1 for the final order. (b) 2 marks each.</p></div>`},
    {q: "[Paper A (CAT-1 E1+TE1) Q1, 10 marks (5 + 5)] Two algorithms: ReverseNumber(n): rev = 0; while n &gt; 0 do rev = rev x 10 + (n mod 10); n = n div 10; end while; return rev. Factorial(n): fact = 1; for i from 1 to n do fact = fact x i; end for; return fact.  (a) Give a step-by-step analysis of the time and space complexity of both. (5) (b) Trace both for suitable inputs and show their correctness using loop invariants. (5)", m: 10, ans: String.raw`<h3>(a) Step-count analysis (5 marks)</h3>
<p>Let $d$ = number of digits of n, so $d = \lfloor \log_{10} n \rfloor + 1$.</p>
<div class="tw"><table><tr><th class="l">ReverseNumber(n)</th><th>Cost</th><th>Times</th></tr>
<tr><td class="l">rev = 0</td><td>1</td><td>1</td></tr>
<tr><td class="l">while n &gt; 0</td><td>1</td><td>$d + 1$</td></tr>
<tr><td class="l">rev = rev x 10 + (n mod 10)</td><td>1</td><td>$d$</td></tr>
<tr><td class="l">n = n div 10</td><td>1</td><td>$d$</td></tr>
<tr><td class="l">return rev</td><td>1</td><td>1</td></tr>
<tr class="hl"><td class="l">Total</td><td></td><td>$3d + 3$</td></tr></table></div>
<p>Time $= 3(\lfloor\log_{10} n\rfloor + 1) + 3 = \Theta(\log n)$ (linear in the number of digits). Space: only n and rev, so $O(1)$.</p>
<div class="tw"><table><tr><th class="l">Factorial(n)</th><th>Cost</th><th>Times</th></tr>
<tr><td class="l">fact = 1</td><td>1</td><td>1</td></tr>
<tr><td class="l">for i from 1 to n (test and increment)</td><td>1</td><td>$n + 1$</td></tr>
<tr><td class="l">fact = fact x i</td><td>1</td><td>$n$</td></tr>
<tr><td class="l">return fact</td><td>1</td><td>1</td></tr>
<tr class="hl"><td class="l">Total</td><td></td><td>$2n + 3$</td></tr></table></div>
<p>Time $= 2n + 3 = \Theta(n)$. Space: fact and i only, $O(1)$ (assuming fact fits in a machine word; n! itself needs about $n \log n$ bits for large n).</p>
<h3>(b) Traces and loop invariants (5 marks)</h3>
<div class="cards"><div class="card2 blue"><b>ReverseNumber(1234)</b><div class="tw"><table><tr><th>Iteration k</th><th>n mod 10</th><th>rev</th><th>n</th></tr><tr><td>0 (start)</td><td>-</td><td>0</td><td>1234</td></tr><tr><td>1</td><td>4</td><td>4</td><td>123</td></tr><tr><td>2</td><td>3</td><td>43</td><td>12</td></tr><tr><td>3</td><td>2</td><td>432</td><td>1</td></tr><tr><td>4</td><td>1</td><td>4321</td><td>0</td></tr></table></div>Returns 4321.</div>
<div class="card2 green"><b>Factorial(5)</b><div class="tw"><table><tr><th>i</th><th>fact before</th><th>fact after</th></tr><tr><td>1</td><td>1</td><td>1</td></tr><tr><td>2</td><td>1</td><td>2</td></tr><tr><td>3</td><td>2</td><td>6</td></tr><tr><td>4</td><td>6</td><td>24</td></tr><tr><td>5</td><td>24</td><td>120</td></tr></table></div>Returns 120 = 5!.</div></div>
<div class="box def"><p class="t">Invariant for ReverseNumber (original input N)</p><p>After $k$ iterations: $n = \lfloor N / 10^k \rfloor$ and rev is the number formed by the last $k$ digits of N written in reverse order.</p>
<ul><li><b>Initialisation</b> ($k = 0$): n = N and rev = 0 (no digits yet). True.</li>
<li><b>Maintenance:</b> n mod 10 is the $(k+1)$-th last digit of N; rev x 10 + digit appends it on the right of rev, and n div 10 removes it from n. So the invariant holds for $k + 1$. (In the trace: after 2 iterations n = 12 = 1234 div 100 and rev = 43.)</li>
<li><b>Termination:</b> the loop stops when n = 0, that is after all $d$ digits; then rev is all digits of N reversed. Correct.</li></ul></div>
<div class="box def"><p class="t">Invariant for Factorial</p><p>At the start of the iteration with value i: fact $= (i-1)!$.</p>
<ul><li><b>Initialisation</b> ($i = 1$): fact = 1 = 0!. True.</li>
<li><b>Maintenance:</b> the body sets fact = $(i-1)! \times i = i!$, which is the invariant for the next value $i + 1$.</li>
<li><b>Termination:</b> the loop ends when $i = n + 1$, so fact $= n!$. Correct.</li></ul></div>
<div class="box tip"><p class="t">Marking split (printed: 5 + 5)</p><p>(a) step tables or loop counts 3, space 1, final orders 1. (b) traces 2, the two invariants with three properties 3.</p></div>`},
    {q: "[Paper A (CAT-1 E1+TE1) Q2, 10 marks (5 + 5)] (a) Algorithm Multiply(x, n), n &gt;= 1: if n = 1 then return x else return x + Multiply(x, n - 1). Formulate the recurrence for its running time and prove the algorithm correct by mathematical induction. (5)  (b) Solve $T(n) = 2T(n/4) + n$ with the master theorem. (5)", m: 10, ans: String.raw`<h3>(a) Recurrence and correctness of Multiply(x, n) (5 marks)</h3>
<p>If $n = 1$ the algorithm does one comparison and one return: constant $c_1$. Otherwise it does one comparison, one recursive call on $n - 1$ and one addition: $T(n-1) + c_2$.</p>
<div class="box formula"><p class="t">Recurrence</p><p>$$T(n) = \begin{cases} c_1 &amp; n = 1 \\ T(n-1) + c_2 &amp; n &gt; 1 \end{cases}$$</p></div>
<p><b>Solve by back substitution:</b> $T(n) = T(n-1) + c_2 = T(n-2) + 2c_2 = \ldots = T(n-k) + kc_2$. Put $k = n - 1$: $T(n) = c_1 + (n-1)c_2 = \Theta(n)$. The recursion depth is n, so the stack space is $O(n)$.</p>
<div class="steps"><div class="st"><b>Claim:</b> Multiply(x, n) returns $n \cdot x$ for every integer $n \ge 1$.</div>
<div class="st"><b>Base case</b> $n = 1$: the algorithm returns $x = 1 \cdot x$. True.</div>
<div class="st"><b>Inductive hypothesis:</b> assume Multiply(x, k) returns $kx$ for some $k \ge 1$.</div>
<div class="st"><b>Inductive step:</b> for $n = k + 1 &gt; 1$ the algorithm returns $x + \text{Multiply}(x, k) = x + kx = (k+1)x$. True.</div>
<div class="st"><b>Conclusion:</b> by mathematical induction, Multiply(x, n) = $nx$ for all $n \ge 1$. Example: Multiply(4, 3) = 4 + Multiply(4, 2) = 4 + 4 + Multiply(4, 1) = 4 + 4 + 4 = 12.</div></div>
<h3>(b) Master theorem for $T(n) = 2T(n/4) + n$ (5 marks)</h3>
<ol><li>Identify: $a = 2$, $b = 4$, $f(n) = n$.</li>
<li>$n^{\log_b a} = n^{\log_4 2} = n^{1/2} = \sqrt{n}$.</li>
<li>Compare: $f(n) = n = \Omega(n^{1/2 + \epsilon})$ with $\epsilon = 1/2$. $f$ grows polynomially faster, so <b>Case 3</b> may apply.</li>
<li>Regularity: $a f(n/b) = 2 \cdot \frac{n}{4} = \frac{n}{2} \le c \cdot n$ with $c = \frac12 &lt; 1$. Holds.</li>
<li>Therefore $T(n) = \Theta(f(n)) = \Theta(n)$.</li></ol>
<p class="ans">$T(n) = \Theta(n)$ (Case 3: the root's work dominates; level costs $n, n/2, n/4, \ldots$ form a decreasing geometric series summing to less than $2n$).</p>
<div class="box tip"><p class="t">Marking split (printed: 5 + 5)</p><p>(a) recurrence 2, induction 3. (b) a, b, f and $n^{\log_b a}$ 2, case and regularity 2, answer 1.</p></div>`},
    {q: "[Paper A (CAT-1 E1+TE1) Q5, 10 marks] Insert the characters of the word DATASTRUCTURE one by one into an empty BST, ignoring repeated letters. Then: (i) give the postorder traversal and state your observation; (ii) delete T; (iii) insert B; (iv) try to insert S and explain why no insertion happens. Show the tree before and after each insertion and deletion, and give algorithms for insertion and deletion.", m: 10, ans: String.raw`<p>The word D A T A S T R U C T U R E has 13 letters but only 8 distinct ones; in order of first appearance: <b>D, A, T, S, R, U, C, E</b>. Alphabetical order decides left (smaller) and right (larger).</p>
<div class="tw"><table><tr><th>Insert</th><th class="l">Path of comparisons</th><th class="l">Placed as</th></tr>
<tr><td>D</td><td class="l">tree empty</td><td class="l">root</td></tr>
<tr><td>A</td><td class="l">A &lt; D</td><td class="l">left child of D</td></tr>
<tr><td>T</td><td class="l">T &gt; D</td><td class="l">right child of D</td></tr>
<tr><td>A</td><td class="l">repeat, ignored</td><td class="l">-</td></tr>
<tr><td>S</td><td class="l">S &gt; D, S &lt; T</td><td class="l">left child of T</td></tr>
<tr><td>T</td><td class="l">repeat, ignored</td><td class="l">-</td></tr>
<tr><td>R</td><td class="l">R &gt; D, R &lt; T, R &lt; S</td><td class="l">left child of S</td></tr>
<tr><td>U</td><td class="l">U &gt; D, U &gt; T</td><td class="l">right child of T</td></tr>
<tr><td>C</td><td class="l">C &lt; D, C &gt; A</td><td class="l">right child of A</td></tr>
<tr><td>T, U, R</td><td class="l">repeats, ignored</td><td class="l">-</td></tr>
<tr><td>E</td><td class="l">E &gt; D, E &lt; T, E &lt; S, E &lt; R</td><td class="l">left child of R</td></tr></table></div>
<h3>(i) Postorder and observation (2 marks)</h3>
<p>Postorder = left, right, root: <b>C A E R S U T D</b>.</p>
<p><b>Observations:</b> the root D is printed last (true for every postorder). The tree is unbalanced: the right subtree has height 3 while the left has height 1, because the insertion order (D first, then mostly letters after D) is far from random. For comparison, the inorder is A C D E R S T U, which is sorted, as it must be for a BST.</p>
<h3>(ii) Delete T (3 marks)</h3>
<p>T has two children (S and U), so it is the hard case. Replace T's key by its <b>inorder successor</b> (the smallest key in its right subtree) = U, then delete U from the right subtree (U is a leaf, so it is simply removed).</p>

<p>Inorder after deletion: A C D E R S U (still sorted, as a check).</p>

<h3>(iii) Insert B (2 marks)</h3>
<p>B &lt; D go left; B &gt; A go right; B &lt; C go left; empty, so B becomes the left child of C. Postorder now: B C A E R S U D.</p>

<h3>(iv) Insert S (1 mark)</h3>
<p>Search path: S &lt; U (go left), S = S. The key already exists. A BST stores <b>distinct</b> keys (the question also says to ignore repeats), so the insertion is <b>not performed</b>; the insert routine stops when it finds an equal key.</p>
<h3>Algorithms (2 marks)</h3>
<div class="cards"><div class="card2 green"><b>INSERT(root, k)</b>1. If root = NULL: create a node with k, return it.<br>2. If k &lt; root.key: root.left = INSERT(root.left, k).<br>3. Else if k &gt; root.key: root.right = INSERT(root.right, k).<br>4. Else: duplicate, do nothing.<br>5. Return root.</div>
<div class="card2 red"><b>DELETE(root, k)</b>1. If root = NULL: not found.<br>2. If k &lt; root.key go left; if k &gt; root.key go right.<br>3. Found: 0 children, remove; 1 child, link the child to the parent; 2 children, copy the inorder successor's key into the node and delete the successor from the right subtree.</div></div>
<pre><code>#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;

struct node {
    char key;
    struct node *left, *right;
};

struct node *insert(struct node *root, char k) {
    if (root == NULL) {                       /* empty spot: new leaf */
        struct node *t = (struct node *)malloc(sizeof(struct node));
        t-&gt;key = k; t-&gt;left = t-&gt;right = NULL;
        return t;
    }
    if (k &lt; root-&gt;key)      root-&gt;left  = insert(root-&gt;left, k);
    else if (k &gt; root-&gt;key) root-&gt;right = insert(root-&gt;right, k);
    else printf("%c already present: not inserted\n", k);
    return root;
}

struct node *minnode(struct node *p) {
    while (p-&gt;left != NULL) p = p-&gt;left;
    return p;
}

struct node *delete(struct node *root, char k) {
    struct node *t;
    if (root == NULL) { printf("%c not found\n", k); return NULL; }
    if (k &lt; root-&gt;key)      root-&gt;left  = delete(root-&gt;left, k);
    else if (k &gt; root-&gt;key) root-&gt;right = delete(root-&gt;right, k);
    else {
        if (root-&gt;left == NULL) {             /* case 1 and 2: 0 or 1 child */
            t = root-&gt;right; free(root); return t;
        }
        if (root-&gt;right == NULL) {
            t = root-&gt;left; free(root); return t;
        }
        t = minnode(root-&gt;right);             /* case 3: inorder successor */
        root-&gt;key = t-&gt;key;
        root-&gt;right = delete(root-&gt;right, t-&gt;key);
    }
    return root;
}

void postorder(struct node *p) {
    if (p == NULL) return;
    postorder(p-&gt;left); postorder(p-&gt;right); printf("%c ", p-&gt;key);
}
void inorder(struct node *p) {
    if (p == NULL) return;
    inorder(p-&gt;left); printf("%c ", p-&gt;key); inorder(p-&gt;right);
}

int main(void) {
    char word[] = "DATASTRUCTURE";
    struct node *root = NULL;
    int i, seen[26] = {0};
    for (i = 0; word[i] != '\0'; i++)          /* ignore repeated letters */
        if (!seen[word[i] - 'A']) { seen[word[i] - 'A'] = 1; root = insert(root, word[i]); }
    printf("Postorder: "); postorder(root); printf("\n");
    root = delete(root, 'T');
    printf("After deleting T, inorder: "); inorder(root); printf("\n");
    root = insert(root, 'B');
    printf("After inserting B, postorder: "); postorder(root); printf("\n");
    root = insert(root, 'S');
    return 0;
}</code></pre>
<p>The program printed: postorder <code>C A E R S U T D</code>; after deleting T, inorder <code>A C D E R S U</code>; after inserting B, postorder <code>B C A E R S U D</code>; and "S already present: not inserted".</p>
<div class="box tip"><p class="t">Marking split (likely)</p><p>Construction with picture 2, postorder and observation 2, delete 2, insert B 1, duplicate S 1, algorithms 2.</p></div>`},
    {q: "[Paper B (CAT-1 E2+TE2) Q5, 10 marks] (a) For the expression tree of X = A + B - C * D / E + F (root =, left child X, right child +; the + has left child - and right child F; the - has left child (A + B) and right child /; the / has left child (C * D) and right child E), perform inorder, preorder and postorder traversals step by step with a neat sketch.  (b) Write an algorithm to construct the binary tree whose inorder is D B H E A F C I G and preorder is A B D E H C F G I.", m: 10, ans: String.raw`<h3>(a) Traversals of the expression tree (5 marks)</h3>

<div class="tw"><table><tr><th>Traversal</th><th class="l">Rule</th><th class="l">Visit order</th><th class="l">Meaning</th></tr>
<tr><td class="b">Inorder</td><td class="l">left, root, right</td><td class="l"><b>X = A + B - C * D / E + F</b></td><td class="l">infix; fully bracketed: X = (((A + B) - ((C * D) / E)) + F)</td></tr>
<tr><td class="p">Preorder</td><td class="l">root, left, right</td><td class="l"><b>= X + - + A B / * C D E F</b></td><td class="l">prefix (Polish) form</td></tr>
<tr><td class="g">Postorder</td><td class="l">left, right, root</td><td class="l"><b>X A B + C D * E / - F + =</b></td><td class="l">postfix (reverse Polish) form</td></tr></table></div>
<div class="steps">
<div class="st"><b>Preorder step by step:</b> visit = ; go left: X (leaf); go right: + ; its left: - ; its left: + then A, B; back to - , right: / ; its left: * then C, D; then E; back to the top + , right: F.</div>
<div class="st"><b>Inorder step by step:</b> X, then = , then the right subtree: in the + node, the left subtree (A + B - C * D / E) comes before + and F.</div>
<div class="st"><b>Postorder step by step:</b> X; then A B + ; then C D * E / ; then - ; then F + ; finally = .</div></div>
<h3>(b) Build the tree from inorder D B H E A F C I G and preorder A B D E H C F G I (5 marks)</h3>
<p>(The question says "infix ... postfix", but the data given are inorder and preorder traversals; the standard method is below.)</p>
<div class="box def"><p class="t">Algorithm BUILD(in[lo..hi])</p><ol><li>If lo &gt; hi return NULL.</li><li>Take the next symbol of the preorder sequence: it is the root of this subtree.</li><li>Find its position k in in[lo..hi].</li><li>root.left = BUILD(in[lo..k-1]); root.right = BUILD(in[k+1..hi]).</li><li>Return root.</li></ol></div>
<div class="tw"><table><tr><th>Step</th><th>Root (next in preorder)</th><th class="l">Inorder segment</th><th class="l">Left part</th><th class="l">Right part</th></tr>
<tr><td>1</td><td class="y">A</td><td class="l">D B H E <b>A</b> F C I G</td><td class="l">D B H E</td><td class="l">F C I G</td></tr>
<tr><td>2</td><td class="b">B</td><td class="l">D <b>B</b> H E</td><td class="l">D</td><td class="l">H E</td></tr>
<tr><td>3</td><td class="b">D</td><td class="l"><b>D</b></td><td class="l">-</td><td class="l">-</td></tr>
<tr><td>4</td><td class="b">E</td><td class="l">H <b>E</b></td><td class="l">H</td><td class="l">-</td></tr>
<tr><td>5</td><td class="b">H</td><td class="l"><b>H</b></td><td class="l">-</td><td class="l">-</td></tr>
<tr><td>6</td><td class="g">C</td><td class="l">F <b>C</b> I G</td><td class="l">F</td><td class="l">I G</td></tr>
<tr><td>7</td><td class="g">F</td><td class="l"><b>F</b></td><td class="l">-</td><td class="l">-</td></tr>
<tr><td>8</td><td class="g">G</td><td class="l">I <b>G</b></td><td class="l">I</td><td class="l">-</td></tr>
<tr><td>9</td><td class="g">I</td><td class="l"><b>I</b></td><td class="l">-</td><td class="l">-</td></tr></table></div>
<p class="ans">Postorder of the rebuilt tree (check): D H E B F I G C A.</p>
<pre><code>#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;
#include &lt;string.h&gt;

struct node { char data; struct node *left, *right; };

char pre[] = "ABDEHCFGI", in[] = "DBHEAFCIG";
int preIndex = 0;

int search(char a[], int lo, int hi, char x) {
    int i;
    for (i = lo; i &lt;= hi; i++) if (a[i] == x) return i;
    return -1;
}

/* build the subtree whose inorder sequence is in[lo..hi] */
struct node *build(int lo, int hi) {
    struct node *t;
    int k;
    if (lo &gt; hi) return NULL;
    t = (struct node *)malloc(sizeof(struct node));
    t-&gt;data = pre[preIndex++];                /* next preorder symbol is the root */
    k = search(in, lo, hi, t-&gt;data);          /* split inorder at the root        */
    t-&gt;left = build(lo, k - 1);
    t-&gt;right = build(k + 1, hi);
    return t;
}

void postorder(struct node *t) {
    if (t == NULL) return;
    postorder(t-&gt;left); postorder(t-&gt;right); printf("%c ", t-&gt;data);
}

int main(void) {
    struct node *root = build(0, (int)strlen(in) - 1);
    printf("Postorder: "); postorder(root); printf("\n");
    return 0;
}</code></pre>
<p>The program printed <code>Postorder: D H E B F I G C A</code>. Time $O(n^2)$ with the linear search for k ($O(n)$ with a hash map of positions).</p>
<div class="box tip"><p class="t">Marking split (likely)</p><p>(a) tree sketch 1, three traversals with steps 4. (b) algorithm 2, step table 2, final tree 1.</p></div>`}
  ],
  init: function (root) {
    function q(x) { return root.querySelector('[data-x=' + x + ']'); }
    function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
    /* ---- circular queue ---- */
    var cq = { n: 5, a: [], f: -1, r: -1, log: [] };
    function cqReset() {
      var n = parseInt(q('cqn').value, 10);
      if (!(n >= 2 && n <= 10)) n = 5;
      cq.n = n; cq.a = []; cq.f = -1; cq.r = -1; cq.log = [];
      for (var i = 0; i < n; i++) cq.a.push(null);
      cqShow('Empty queue of size ' + n + '.');
    }
    function cqShow(msg) {
      var h = '<p>' + esc(msg) + '</p><div class="tw"><table><tr>';
      var i;
      for (i = 0; i < cq.n; i++) h += '<th>[' + i + ']' + (i === cq.f ? ' F' : '') + (i === cq.r ? ' R' : '') + '</th>';
      h += '</tr><tr>';
      for (i = 0; i < cq.n; i++) h += '<td class="' + (cq.a[i] === null ? '' : (i === cq.f ? 'g' : (i === cq.r ? 'y' : 'b'))) + '">' + (cq.a[i] === null ? '-' : esc(cq.a[i])) + '</td>';
      h += '</tr></table></div><p>front = ' + cq.f + ', rear = ' + cq.r + '</p>';
      if (cq.log.length) h += '<p class="l">Log: ' + esc(cq.log.join('; ')) + '</p>';
      q('cqout').innerHTML = h;
    }
    function cqEnq() {
      var v = q('cqv').value;
      if (v === '') { cqShow('Type a value first.'); return; }
      if ((cq.f === 0 && cq.r === cq.n - 1) || (cq.f !== -1 && cq.f === cq.r + 1)) { cq.log.push('enqueue ' + v + ': OVERFLOW'); cqShow('Overflow: queue is full, ' + v + ' not stored.'); return; }
      if (cq.f === -1) { cq.f = 0; cq.r = 0; } else if (cq.r === cq.n - 1) cq.r = 0; else cq.r++;
      cq.a[cq.r] = v; cq.log.push('enqueue ' + v);
      cqShow('Stored ' + v + ' at index ' + cq.r + '.');
    }
    function cqDeq() {
      if (cq.f === -1) { cq.log.push('dequeue: UNDERFLOW'); cqShow('Underflow: queue is empty.'); return; }
      var x = cq.a[cq.f]; cq.a[cq.f] = null;
      if (cq.f === cq.r) { cq.f = -1; cq.r = -1; } else if (cq.f === cq.n - 1) cq.f = 0; else cq.f++;
      cq.log.push('dequeue = ' + x);
      cqShow('Dequeue returned ' + x + '.');
    }
    if (q('cqout')) {
      cqReset();
      q('cqreset').addEventListener('click', cqReset);
      q('cqenq').addEventListener('click', cqEnq);
      q('cqdeq').addEventListener('click', cqDeq);
    }
    /* ---- BST lab ---- */
    var bst = null, numeric = false;
    function cmp(a, b) { return numeric ? (a - b) : (a < b ? -1 : (a > b ? 1 : 0)); }
    function ins(t, k, msgs) {
      if (!t) return { k: k, l: null, r: null };
      var c = cmp(k, t.k);
      if (c < 0) t.l = ins(t.l, k, msgs); else if (c > 0) t.r = ins(t.r, k, msgs); else msgs.push(k + ' already present: not inserted');
      return t;
    }
    function del(t, k, msgs) {
      if (!t) { msgs.push(k + ' not found'); return null; }
      var c = cmp(k, t.k);
      if (c < 0) t.l = del(t.l, k, msgs);
      else if (c > 0) t.r = del(t.r, k, msgs);
      else {
        if (!t.l) return t.r;
        if (!t.r) return t.l;
        var s = t.r; while (s.l) s = s.l;
        msgs.push(k + ' has two children: replaced by inorder successor ' + s.k);
        t.k = s.k; t.r = del(t.r, s.k, []);
      }
      return t;
    }
    function trav(t, o, out) {
      if (!t) return out;
      if (o === 'pre') out.push(t.k);
      trav(t.l, o, out);
      if (o === 'in') out.push(t.k);
      trav(t.r, o, out);
      if (o === 'post') out.push(t.k);
      return out;
    }
    function draw(t, pad, out) {
      if (!t) return out;
      draw(t.r, pad + '      ', out);
      out.push(pad + t.k);
      draw(t.l, pad + '      ', out);
      return out;
    }
    function height(t) { return t ? 1 + Math.max(height(t.l), height(t.r)) : 0; }
    function bstShow(msgs) {
      var h = '';
      if (msgs.length) h += '<p>' + esc(msgs.join('. ')) + '.</p>';
      if (!bst) { q('bstout').innerHTML = h + '<p>Tree is empty.</p>'; return; }
      h += '<p><b>Inorder:</b> ' + esc(trav(bst, 'in', []).join(' ')) + '<br><b>Preorder:</b> ' + esc(trav(bst, 'pre', []).join(' ')) + '<br><b>Postorder:</b> ' + esc(trav(bst, 'post', []).join(' ')) + '<br><b>Height</b> (levels): ' + height(bst) + '</p>';
      h += '<p>Tree drawn sideways (root on the left, right subtree above):</p><pre>' + esc(draw(bst, '', []).join('\n')) + '</pre>';
      q('bstout').innerHTML = h;
    }
    function keysOf(s) {
      s = s.trim();
      if (/^[-0-9\s,]+$/.test(s)) { numeric = true; return s.split(/[\s,]+/).filter(function (x) { return x !== ''; }).map(Number); }
      numeric = false; return s.replace(/[^A-Za-z]/g, '').toUpperCase().split('');
    }
    function oneKey(s) { s = s.trim(); if (numeric) { var v = Number(s); return isNaN(v) ? null : v; } return s ? s.charAt(0).toUpperCase() : null; }
    if (q('bstout')) {
      q('bstgo').addEventListener('click', function () {
        var ks = keysOf(q('bstin').value), msgs = [], order = [], i;
        bst = null;
        for (i = 0; i < ks.length; i++) {
          var before = msgs.length;
          bst = ins(bst, ks[i], msgs);
          if (msgs.length === before) order.push(ks[i]); else msgs.pop();
        }
        bstShow(['Inserted in order: ' + order.join(' ')]);
      });
      q('bstdel').addEventListener('click', function () { var k = oneKey(q('bstk').value), m = []; if (k === null) return; bst = del(bst, k, m); m.push('Deleted ' + k + ' (if present)'); bstShow(m); });
      q('bstins').addEventListener('click', function () { var k = oneKey(q('bstk').value), m = []; if (k === null) return; bst = ins(bst, k, m); if (!m.length) m.push('Inserted ' + k); bstShow(m); });
    }
    /* ---- rebuild from inorder + preorder ---- */
    if (q('rout')) q('rgo').addEventListener('click', function () {
      var ino = q('rin').value.replace(/\s/g, ''), pre = q('rpre').value.replace(/\s/g, ''), pi = 0, ok = true, post = [];
      if (ino.length !== pre.length || !ino.length) { q('rout').innerHTML = 'The two sequences must have the same length.'; return; }
      if (ino.split('').sort().join('') !== pre.split('').sort().join('')) { q('rout').innerHTML = 'The two sequences must contain the same symbols.'; return; }
      function build(lo, hi) {
        if (lo > hi || !ok) return null;
        var c = pre.charAt(pi++), k = ino.indexOf(c);
        if (k < lo || k > hi) { ok = false; return null; }
        var t = { k: c, l: null, r: null };
        t.l = build(lo, k - 1); t.r = build(k + 1, hi);
        return t;
      }
      var t = build(0, ino.length - 1);
      if (!ok) { q('rout').innerHTML = 'These traversals do not describe one binary tree.'; return; }
      trav(t, 'post', post);
      q('rout').innerHTML = '<p><b>Postorder:</b> ' + esc(post.join(' ')) + '</p><pre>' + esc(draw(t, '', []).join('\n')) + '</pre>';
    });
  }
});

COURSE.lessons.push({
  id: "m6-3",
  mod: 6,
  title: "Mock CAT-1 (50 marks): stacks, queues and linked lists",
  min: 110,
  hy: true,
  html: String.raw`<p class="lead">A full 50-mark, 90-minute paper on your Modules 1 and 2, set in the style of the real CAT-1 papers: five compulsory 10-mark questions, each asking for an algorithm, a trace and a diagram. Sit it under time, then mark yourself with the model answers.</p>
<div class="box warn"><p class="t">Before you start</p><p>The real CAT-1 papers (lesson 1) also asked algorithm analysis and BST questions. After this mock, also time yourself on Paper B Q1 and Paper A Q5 from lesson 2, or on Q1 of the mock CAT-2.</p></div>
<div class="tool"><p class="tt">Exam timer and self-marking sheet <span>90 minutes, 50 marks</span></p><div class="row"><output class="out" data-x="clock">90:00</output><button class="btn p" data-x="tstart">Start</button><button class="btn" data-x="tpause">Pause</button><button class="btn" data-x="treset">Reset</button></div><div class="row"><span>Q1</span><input data-x="mk" type="number" min="0" max="10" step="0.5" style="width:4.2em" placeholder="/10"><span>Q2</span><input data-x="mk" type="number" min="0" max="10" step="0.5" style="width:4.2em" placeholder="/10"><span>Q3</span><input data-x="mk" type="number" min="0" max="10" step="0.5" style="width:4.2em" placeholder="/10"><span>Q4</span><input data-x="mk" type="number" min="0" max="10" step="0.5" style="width:4.2em" placeholder="/10"><span>Q5</span><input data-x="mk" type="number" min="0" max="10" step="0.5" style="width:4.2em" placeholder="/10"><button class="btn p" data-x="tot">Total</button></div><div class="out" data-x="totout">Mark each answer against the model answer, then press Total.</div></div>
<h2>Question paper</h2>
<div class="box"><p class="t">Mock CAT-1: BAITE102 Data Structures and Algorithms</p><p><b>Duration:</b> 90 minutes &nbsp; <b>Maximum marks:</b> 50 &nbsp; <b>Syllabus:</b> Module 1 (stacks, queues) and Module 2 (linked lists). Answer ALL questions.</p></div>
<div class="tw"><table><tr><th>Q.No</th><th class="l">Question</th><th>Module</th><th>Marks</th></tr><tr><td>1</td><td class="l">(a) Convert the infix expression $A + (B * C - (D / E \,\hat{}\, F) * G) * H$ to postfix using a stack. Show the stack and the output after every symbol. (6 marks)<br>(b) Evaluate the postfix expression 6 2 3 + - 3 8 2 / + * 2 ^ 3 + using a stack, showing the stack after each token. (4 marks)</td><td>1</td><td>10</td></tr><tr><td>2</td><td class="l">(a) Write a recursive algorithm for the Towers of Hanoi and list the moves it makes for 3 discs on pegs A (source), B (auxiliary) and C (destination). (5 marks)<br>(b) Explain the role of the stack in executing this recursion with a diagram of the recursion tree or the call stack. Derive the number of moves for n discs and give it for n = 10. (5 marks)</td><td>1</td><td>10</td></tr><tr><td>3</td><td class="l">(a) Write algorithms to insert into and delete from a priority queue stored in an array (keep the array ordered by priority). (4 marks)<br>(b) A single processor receives five jobs at time 0: J1 (burst 6, priority 3), J2 (2, 1), J3 (8, 4), J4 (3, 2), J5 (4, 5), where a smaller number means higher priority. Schedule them using the priority queue, draw the Gantt chart and find the average waiting and turnaround times. Compare with first-come-first-served order using an ordinary queue. (6 marks)</td><td>1</td><td>10</td></tr><tr><td>4</td><td class="l">(a) Define the node structure of a doubly linked list and write C functions to insert a new node after the node holding a given value and to delete the node holding a given value. (6 marks)<br>(b) Starting from 10 &lt;-&gt; 20 &lt;-&gt; 30 &lt;-&gt; 40, insert 25 after 20, then delete 10, then delete 40. Draw the list after every operation. (4 marks)</td><td>2</td><td>10</td></tr><tr><td>5</td><td class="l">(a) Write C functions enqueue() and dequeue() for a queue implemented with a singly linked list using front and rear pointers. (5 marks)<br>(b) Show the queue after each of: enqueue 5, enqueue 12, enqueue 7, dequeue, enqueue 9, dequeue, dequeue, dequeue, dequeue. (3 marks)<br>(c) Give two advantages of the linked queue over the circular array queue. (2 marks)</td><td>2</td><td>10</td></tr></table></div>
<h2>Model answers and marking scheme</h2>
<h3>Q1 (10 marks)</h3><details class="ans"><summary>Show model answer</summary><h3>(a) Infix to postfix (6 marks)</h3>
<div class="box formula"><p class="t">Rules used</p><p>Operand: send to output. "(": push. ")": pop to output until "(", discard both brackets. Operator: pop while the top has <b>higher</b> precedence, or <b>equal</b> precedence and the incoming operator is left-associative; then push. Precedence: ^ (3, right-associative) &gt; * / (2) &gt; + - (1).</p></div>
<div class="tw"><table><tr><th>#</th><th>Symbol</th><th class="l">Stack (bottom to top)</th><th class="l">Postfix output</th><th class="l">Action</th></tr><tr><td>1</td><td class="b"><b>A</b></td><td class="l">empty</td><td class="l">A</td><td class="l">operand: to output</td></tr><tr><td>2</td><td class="g"><b>+</b></td><td class="l">+</td><td class="l">A</td><td class="l">push +</td></tr><tr><td>3</td><td class="p"><b>(</b></td><td class="l">+(</td><td class="l">A</td><td class="l">push (</td></tr><tr><td>4</td><td class="b"><b>B</b></td><td class="l">+(</td><td class="l">AB</td><td class="l">operand: to output</td></tr><tr><td>5</td><td class="g"><b>*</b></td><td class="l">+(*</td><td class="l">AB</td><td class="l">push *</td></tr><tr><td>6</td><td class="b"><b>C</b></td><td class="l">+(*</td><td class="l">ABC</td><td class="l">operand: to output</td></tr><tr><td>7</td><td class="g"><b>-</b></td><td class="l">+(-</td><td class="l">ABC*</td><td class="l">pop * (higher or equal precedence), push -</td></tr><tr><td>8</td><td class="p"><b>(</b></td><td class="l">+(-(</td><td class="l">ABC*</td><td class="l">push (</td></tr><tr><td>9</td><td class="b"><b>D</b></td><td class="l">+(-(</td><td class="l">ABC*D</td><td class="l">operand: to output</td></tr><tr><td>10</td><td class="g"><b>/</b></td><td class="l">+(-(/</td><td class="l">ABC*D</td><td class="l">push /</td></tr><tr><td>11</td><td class="b"><b>E</b></td><td class="l">+(-(/</td><td class="l">ABC*DE</td><td class="l">operand: to output</td></tr><tr><td>12</td><td class="g"><b>^</b></td><td class="l">+(-(/^</td><td class="l">ABC*DE</td><td class="l">push ^</td></tr><tr><td>13</td><td class="b"><b>F</b></td><td class="l">+(-(/^</td><td class="l">ABC*DEF</td><td class="l">operand: to output</td></tr><tr><td>14</td><td class="y"><b>)</b></td><td class="l">+(-</td><td class="l">ABC*DEF^/</td><td class="l">pop until ( : output ^ /</td></tr><tr><td>15</td><td class="g"><b>*</b></td><td class="l">+(-*</td><td class="l">ABC*DEF^/</td><td class="l">push *</td></tr><tr><td>16</td><td class="b"><b>G</b></td><td class="l">+(-*</td><td class="l">ABC*DEF^/G</td><td class="l">operand: to output</td></tr><tr><td>17</td><td class="y"><b>)</b></td><td class="l">+</td><td class="l">ABC*DEF^/G*-</td><td class="l">pop until ( : output * -</td></tr><tr><td>18</td><td class="g"><b>*</b></td><td class="l">+*</td><td class="l">ABC*DEF^/G*-</td><td class="l">push *</td></tr><tr><td>19</td><td class="b"><b>H</b></td><td class="l">+*</td><td class="l">ABC*DEF^/G*-H</td><td class="l">operand: to output</td></tr><tr><td>20</td><td class="r"><b>end</b></td><td class="l">empty</td><td class="l">ABC*DEF^/G*-H*+</td><td class="l">pop everything left: * +</td></tr></table></div>
<p class="ans">Postfix: A B C * D E F ^ / G * - H * +</p>
<h3>(b) Postfix evaluation (4 marks)</h3>
<div class="tw"><table><tr><th>#</th><th>Token</th><th class="l">Action</th><th class="l">Stack (bottom to top)</th></tr><tr><td>1</td><td class="b"><b>6</b></td><td class="l">push</td><td class="l">6</td></tr><tr><td>2</td><td class="b"><b>2</b></td><td class="l">push</td><td class="l">6 2</td></tr><tr><td>3</td><td class="b"><b>3</b></td><td class="l">push</td><td class="l">6 2 3</td></tr><tr><td>4</td><td class="g"><b>+</b></td><td class="l">pop 3 and 2, compute 2 + 3 = 5, push</td><td class="l">6 5</td></tr><tr><td>5</td><td class="g"><b>-</b></td><td class="l">pop 5 and 6, compute 6 - 5 = 1, push</td><td class="l">1</td></tr><tr><td>6</td><td class="b"><b>3</b></td><td class="l">push</td><td class="l">1 3</td></tr><tr><td>7</td><td class="b"><b>8</b></td><td class="l">push</td><td class="l">1 3 8</td></tr><tr><td>8</td><td class="b"><b>2</b></td><td class="l">push</td><td class="l">1 3 8 2</td></tr><tr><td>9</td><td class="g"><b>/</b></td><td class="l">pop 2 and 8, compute 8 / 2 = 4, push</td><td class="l">1 3 4</td></tr><tr><td>10</td><td class="g"><b>+</b></td><td class="l">pop 4 and 3, compute 3 + 4 = 7, push</td><td class="l">1 7</td></tr><tr><td>11</td><td class="g"><b>*</b></td><td class="l">pop 7 and 1, compute 1 * 7 = 7, push</td><td class="l">7</td></tr><tr><td>12</td><td class="b"><b>2</b></td><td class="l">push</td><td class="l">7 2</td></tr><tr><td>13</td><td class="g"><b>^</b></td><td class="l">pop 2 and 7, compute 7 ^ 2 = 49, push</td><td class="l">49</td></tr><tr><td>14</td><td class="b"><b>3</b></td><td class="l">push</td><td class="l">49 3</td></tr><tr><td>15</td><td class="g"><b>+</b></td><td class="l">pop 3 and 49, compute 49 + 3 = 52, push</td><td class="l">52</td></tr></table></div><svg viewBox="0 0 602 138" class="fig" role="img" aria-label="Operand stack snapshots while evaluating the postfix expression; final value 52" style="max-width:602px"><rect x="8" y="88" width="54" height="22" class="s-blue f-blue" stroke-width="1"/><text x="35" y="104" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">6</text><rect x="8" y="64" width="54" height="22" class="s-blue f-blue" stroke-width="1"/><text x="35" y="80" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">2</text><rect x="8" y="40" width="54" height="22" class="s-amber f-amber" stroke-width="1"/><text x="35" y="56" class="t-amber" font-size="12" text-anchor="middle" font-weight="bold">3</text><line x1="6" y1="114" x2="64" y2="114" stroke="currentColor" stroke-width="2"/><text x="35" y="130" class="t-mute" font-size="10" text-anchor="middle">after 6 2 3</text><rect x="74" y="88" width="54" height="22" class="s-blue f-blue" stroke-width="1"/><text x="101" y="104" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">6</text><rect x="74" y="64" width="54" height="22" class="s-amber f-amber" stroke-width="1"/><text x="101" y="80" class="t-amber" font-size="12" text-anchor="middle" font-weight="bold">5</text><line x1="72" y1="114" x2="130" y2="114" stroke="currentColor" stroke-width="2"/><text x="101" y="130" class="t-mute" font-size="10" text-anchor="middle">after +</text><rect x="140" y="88" width="54" height="22" class="s-amber f-amber" stroke-width="1"/><text x="167" y="104" class="t-amber" font-size="12" text-anchor="middle" font-weight="bold">1</text><line x1="138" y1="114" x2="196" y2="114" stroke="currentColor" stroke-width="2"/><text x="167" y="130" class="t-mute" font-size="10" text-anchor="middle">after -</text><rect x="206" y="88" width="54" height="22" class="s-blue f-blue" stroke-width="1"/><text x="233" y="104" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">1</text><rect x="206" y="64" width="54" height="22" class="s-blue f-blue" stroke-width="1"/><text x="233" y="80" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">3</text><rect x="206" y="40" width="54" height="22" class="s-blue f-blue" stroke-width="1"/><text x="233" y="56" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">8</text><rect x="206" y="16" width="54" height="22" class="s-amber f-amber" stroke-width="1"/><text x="233" y="32" class="t-amber" font-size="12" text-anchor="middle" font-weight="bold">2</text><line x1="204" y1="114" x2="262" y2="114" stroke="currentColor" stroke-width="2"/><text x="233" y="130" class="t-mute" font-size="10" text-anchor="middle">after 3 8 2</text><rect x="272" y="88" width="54" height="22" class="s-blue f-blue" stroke-width="1"/><text x="299" y="104" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">1</text><rect x="272" y="64" width="54" height="22" class="s-blue f-blue" stroke-width="1"/><text x="299" y="80" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">3</text><rect x="272" y="40" width="54" height="22" class="s-amber f-amber" stroke-width="1"/><text x="299" y="56" class="t-amber" font-size="12" text-anchor="middle" font-weight="bold">4</text><line x1="270" y1="114" x2="328" y2="114" stroke="currentColor" stroke-width="2"/><text x="299" y="130" class="t-mute" font-size="10" text-anchor="middle">after /</text><rect x="338" y="88" width="54" height="22" class="s-blue f-blue" stroke-width="1"/><text x="365" y="104" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">1</text><rect x="338" y="64" width="54" height="22" class="s-amber f-amber" stroke-width="1"/><text x="365" y="80" class="t-amber" font-size="12" text-anchor="middle" font-weight="bold">7</text><line x1="336" y1="114" x2="394" y2="114" stroke="currentColor" stroke-width="2"/><text x="365" y="130" class="t-mute" font-size="10" text-anchor="middle">after +</text><rect x="404" y="88" width="54" height="22" class="s-amber f-amber" stroke-width="1"/><text x="431" y="104" class="t-amber" font-size="12" text-anchor="middle" font-weight="bold">7</text><line x1="402" y1="114" x2="460" y2="114" stroke="currentColor" stroke-width="2"/><text x="431" y="130" class="t-mute" font-size="10" text-anchor="middle">after *</text><rect x="470" y="88" width="54" height="22" class="s-amber f-amber" stroke-width="1"/><text x="497" y="104" class="t-amber" font-size="12" text-anchor="middle" font-weight="bold">49</text><line x1="468" y1="114" x2="526" y2="114" stroke="currentColor" stroke-width="2"/><text x="497" y="130" class="t-mute" font-size="10" text-anchor="middle">after 2 ^</text><rect x="536" y="88" width="54" height="22" class="s-amber f-amber" stroke-width="1"/><text x="563" y="104" class="t-amber" font-size="12" text-anchor="middle" font-weight="bold">52</text><line x1="534" y1="114" x2="592" y2="114" stroke="currentColor" stroke-width="2"/><text x="563" y="130" class="t-mute" font-size="10" text-anchor="middle">after 3 +</text></svg>
<p class="ans">Value = 52. (Check: $6 - (2 + 3) = 1$; $3 + 8/2 = 7$; $1 \times 7 = 7$; $7^2 = 49$; $49 + 3 = 52$.)</p>
<div class="box tip"><p class="t">Marking scheme</p><p>(a) correct table 4, final postfix 2. (b) stack after each operator 3, answer 1. Each wrong step costs 1 mark, not the whole part, so always finish the table.</p></div></details><h3>Q2 (10 marks)</h3><details class="ans"><summary>Show model answer</summary><h3>(a) Algorithm and moves (5 marks)</h3>
<div class="box def"><p class="t">TOH(n, src, dst, aux)</p><ol><li>If n = 1: move disc 1 from src to dst; return.</li><li>TOH(n-1, src, aux, dst) &nbsp;(clear the top n-1 discs onto the spare peg).</li><li>Move disc n from src to dst.</li><li>TOH(n-1, aux, dst, src) &nbsp;(put the n-1 discs back on top of disc n).</li></ol></div>
<pre><code>#include &lt;stdio.h&gt;

int moves = 0;

void toh(int n, char src, char dst, char aux) {
    if (n == 1) {                                /* base case */
        printf("Move disc 1 from %c to %c\n", src, dst);
        moves++;
        return;
    }
    toh(n - 1, src, aux, dst);                   /* n-1 discs out of the way */
    printf("Move disc %d from %c to %c\n", n, src, dst);
    moves++;
    toh(n - 1, aux, dst, src);                   /* n-1 discs back on top    */
}

int main(void) {
    toh(3, 'A', 'C', 'B');
    printf("Total moves = %d\n", moves);
    return 0;
}</code></pre>
<div class="tw"><table><tr><th>Move</th><th>Disc</th><th>From</th><th>To</th><th class="l">Made by the call</th></tr>
<tr><td>1</td><td class="g">1</td><td>A</td><td>C</td><td class="l">TOH(1, A, C, B)</td></tr>
<tr><td>2</td><td class="b">2</td><td>A</td><td>B</td><td class="l">TOH(2, A, B, C)</td></tr>
<tr><td>3</td><td class="g">1</td><td>C</td><td>B</td><td class="l">TOH(1, C, B, A)</td></tr>
<tr><td>4</td><td class="p">3</td><td>A</td><td>C</td><td class="l">TOH(3, A, C, B)</td></tr>
<tr><td>5</td><td class="g">1</td><td>B</td><td>A</td><td class="l">TOH(1, B, A, C)</td></tr>
<tr><td>6</td><td class="b">2</td><td>B</td><td>C</td><td class="l">TOH(2, B, C, A)</td></tr>
<tr><td>7</td><td class="g">1</td><td>A</td><td>C</td><td class="l">TOH(1, A, C, B)</td></tr></table></div>
<p>The program printed exactly these 7 moves and "Total moves = 7".</p>
<h3>(b) Role of the stack and number of moves (5 marks)</h3>
<svg viewBox="0 0 551 180" class="fig" role="img" aria-label="Recursion tree of TOH(3, A, C, B); reading it in inorder gives the 7 moves" style="max-width:551px"><text x="276" y="16" class="t-mute" font-size="12" text-anchor="middle">Recursion tree of TOH(3, A, C, B): node = "disc: from &gt; to"; inorder = order of moves</text><line x1="148" y1="116" x2="84" y2="142" stroke="currentColor" stroke-width="1"/><line x1="148" y1="116" x2="212" y2="142" stroke="currentColor" stroke-width="1"/><line x1="404" y1="116" x2="340" y2="142" stroke="currentColor" stroke-width="1"/><line x1="404" y1="116" x2="468" y2="142" stroke="currentColor" stroke-width="1"/><line x1="276" y1="62" x2="148" y2="88" stroke="currentColor" stroke-width="1"/><line x1="276" y1="62" x2="404" y2="88" stroke="currentColor" stroke-width="1"/><rect x="54" y="142" width="58" height="28" rx="8" class="s-green f-green" stroke-width="2"/><text x="84" y="160" class="t-green" font-size="11" text-anchor="middle" font-weight="bold">1: A&gt;C</text><rect x="182" y="142" width="58" height="28" rx="8" class="s-green f-green" stroke-width="2"/><text x="212" y="160" class="t-green" font-size="11" text-anchor="middle" font-weight="bold">1: C&gt;B</text><rect x="118" y="88" width="58" height="28" rx="8" class="s-blue f-blue" stroke-width="2"/><text x="148" y="106" class="t-blue" font-size="11" text-anchor="middle" font-weight="bold">2: A&gt;B</text><rect x="310" y="142" width="58" height="28" rx="8" class="s-green f-green" stroke-width="2"/><text x="340" y="160" class="t-green" font-size="11" text-anchor="middle" font-weight="bold">1: B&gt;A</text><rect x="438" y="142" width="58" height="28" rx="8" class="s-green f-green" stroke-width="2"/><text x="468" y="160" class="t-green" font-size="11" text-anchor="middle" font-weight="bold">1: A&gt;C</text><rect x="374" y="88" width="58" height="28" rx="8" class="s-blue f-blue" stroke-width="2"/><text x="404" y="106" class="t-blue" font-size="11" text-anchor="middle" font-weight="bold">2: B&gt;C</text><rect x="246" y="34" width="58" height="28" rx="8" class="s-purple f-purple" stroke-width="2"/><text x="276" y="52" class="t-purple" font-size="11" text-anchor="middle" font-weight="bold">3: A&gt;C</text></svg><svg viewBox="0 0 240 146" class="fig" role="img" aria-label="Call stack when the first move is made: TOH(3), TOH(2), TOH(1) frames" style="max-width:240px"><text x="100" y="14" class="t-mute" font-size="12" text-anchor="middle">Call stack at the first move</text><rect x="30" y="90" width="140" height="28" class="s-purple f-purple" stroke-width="2"/><text x="100" y="108" class="t-purple" font-size="12" text-anchor="middle" font-weight="bold">TOH(3,A,C,B)</text><rect x="30" y="60" width="140" height="28" class="s-blue f-blue" stroke-width="2"/><text x="100" y="78" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">TOH(2,A,B,C)</text><rect x="30" y="30" width="140" height="28" class="s-green f-green" stroke-width="2"/><text x="100" y="48" class="t-green" font-size="12" text-anchor="middle" font-weight="bold">TOH(1,A,C,B)</text><line x1="26" y1="122" x2="174" y2="122" stroke="currentColor" stroke-width="2"/><text x="178" y="44" class="t-green" font-size="11" text-anchor="start" font-weight="bold">top</text><text x="100" y="138" class="t-mute" font-size="10" text-anchor="middle">frame = n, src, dst, aux, return address</text></svg>
<p>Each call pushes an <b>activation record</b> (n, src, dst, aux and the return address) on the system stack. The deepest call, TOH(1, A, C, B), is on top when the first move is made; when it returns, its frame is popped and TOH(2, A, B, C) resumes at the line after its first recursive call. The maximum stack depth is n frames, so the extra space is $O(n)$.</p>
<div class="box formula"><p class="t">Number of moves</p><p>$M(1) = 1$, $M(n) = 2M(n-1) + 1$. Back substitution: $M(n) = 2^k M(n-k) + (2^{k-1} + \ldots + 2 + 1)$; with $k = n-1$, $M(n) = 2^{n-1} + 2^{n-1} - 1 = 2^n - 1$.</p></div>
<p class="ans">$M(3) = 7$, $M(10) = 2^{10} - 1 = 1023$ moves. Time $O(2^n)$.</p>
<div class="box tip"><p class="t">Marking scheme</p><p>(a) algorithm 3, moves 2. (b) stack explanation with diagram 3, recurrence and $2^n - 1$ 2.</p></div></details><h3>Q3 (10 marks)</h3><details class="ans"><summary>Show model answer</summary><h3>(a) Array priority queue (4 marks)</h3>
<div class="cards"><div class="card2 green"><b>INSERT(job) - $O(n)$</b>1. If n = MAX: overflow.<br>2. i = n - 1.<br>3. While i &gt;= 0 and PQ[i].prio &gt; job.prio: PQ[i+1] = PQ[i]; i = i - 1.<br>4. PQ[i+1] = job; n = n + 1.<br>Equal priorities stay in arrival order (FCFS among equals).</div>
<div class="card2 blue"><b>DELETE() - $O(n)$ with shifting</b>1. If n = 0: underflow.<br>2. job = PQ[0] (most urgent).<br>3. Shift PQ[1..n-1] one place left; n = n - 1.<br>4. Return job.<br>(Keeping the order reversed, most urgent at PQ[n-1], makes delete $O(1)$.)</div></div>
<pre><code>#include &lt;stdio.h&gt;
#define MAX 10

struct job { char name[4]; int burst, prio; };   /* smaller prio = more urgent */
struct job pq[MAX];
int n = 0;

/* keep the array sorted by priority; equal priority keeps arrival order */
void insert(struct job j) {
    int i;
    if (n == MAX) { printf("Overflow\n"); return; }
    i = n - 1;
    while (i &gt;= 0 &amp;&amp; pq[i].prio &gt; j.prio) {      /* shift less urgent jobs right */
        pq[i + 1] = pq[i];
        i--;
    }
    pq[i + 1] = j;
    n++;
}

struct job delete_max(void) {                    /* most urgent job is at index 0 */
    struct job j = pq[0];
    int i;
    for (i = 1; i &lt; n; i++) pq[i - 1] = pq[i];
    n--;
    return j;
}

int main(void) {
    struct job in[5] = {{"J1", 6, 3}, {"J2", 2, 1}, {"J3", 8, 4}, {"J4", 3, 2}, {"J5", 4, 5}};
    int i, t = 0, wait = 0, tat = 0;
    for (i = 0; i &lt; 5; i++) insert(in[i]);
    while (n &gt; 0) {
        struct job j = delete_max();
        printf("%s runs %d to %d\n", j.name, t, t + j.burst);
        wait += t; t += j.burst; tat += t;
    }
    printf("Average waiting = %.1f, average turnaround = %.1f\n", wait / 5.0, tat / 5.0);
    return 0;
}</code></pre>
<h3>(b) Scheduling (6 marks)</h3>
<p>After the five inserts the queue order is J2 (1), J4 (2), J1 (3), J3 (4), J5 (5). Each DELETE gives the next job to run.</p>
<svg viewBox="0 0 546 86" class="fig" role="img" aria-label="Gantt chart for priority scheduling: J2 0-2, J4 2-5, J1 5-11, J3 11-19, J5 19-23" style="max-width:546px"><text x="4" y="16" class="t-mute" font-size="12" text-anchor="start">Priority order (smaller number = more urgent)</text><rect x="20" y="30" width="44" height="34" class="s-green f-green" stroke-width="2"/><text x="42" y="52" class="t-green" font-size="12" text-anchor="middle" font-weight="bold">J2</text><rect x="64" y="30" width="66" height="34" class="s-teal f-teal" stroke-width="2"/><text x="97" y="52" class="t-teal" font-size="12" text-anchor="middle" font-weight="bold">J4</text><rect x="130" y="30" width="132" height="34" class="s-blue f-blue" stroke-width="2"/><text x="196" y="52" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">J1</text><rect x="262" y="30" width="176" height="34" class="s-purple f-purple" stroke-width="2"/><text x="350" y="52" class="t-purple" font-size="12" text-anchor="middle" font-weight="bold">J3</text><rect x="438" y="30" width="88" height="34" class="s-amber f-amber" stroke-width="2"/><text x="482" y="52" class="t-amber" font-size="12" text-anchor="middle" font-weight="bold">J5</text><text x="20" y="80" class="t-mute" font-size="11" text-anchor="middle">0</text><text x="64" y="80" class="t-mute" font-size="11" text-anchor="middle">2</text><text x="130" y="80" class="t-mute" font-size="11" text-anchor="middle">5</text><text x="262" y="80" class="t-mute" font-size="11" text-anchor="middle">11</text><text x="438" y="80" class="t-mute" font-size="11" text-anchor="middle">19</text><text x="526" y="80" class="t-mute" font-size="11" text-anchor="middle">23</text></svg>
<div class="tw"><table><tr><th>Job</th><th>Burst</th><th>Priority</th><th>Start</th><th>Finish</th><th>Waiting = start</th><th>Turnaround = finish</th></tr>
<tr><td class="g">J2</td><td>2</td><td>1</td><td>0</td><td>2</td><td>0</td><td>2</td></tr>
<tr><td class="g">J4</td><td>3</td><td>2</td><td>2</td><td>5</td><td>2</td><td>5</td></tr>
<tr><td class="g">J1</td><td>6</td><td>3</td><td>5</td><td>11</td><td>5</td><td>11</td></tr>
<tr><td class="g">J3</td><td>8</td><td>4</td><td>11</td><td>19</td><td>11</td><td>19</td></tr>
<tr><td class="g">J5</td><td>4</td><td>5</td><td>19</td><td>23</td><td>19</td><td>23</td></tr>
<tr class="hl"><td colspan="5">Average</td><td>37 / 5 = <b>7.4</b></td><td>60 / 5 = <b>12.0</b></td></tr></table></div>
<svg viewBox="0 0 546 86" class="fig" role="img" aria-label="Gantt chart for FCFS: J1 0-6, J2 6-8, J3 8-16, J4 16-19, J5 19-23" style="max-width:546px"><text x="4" y="16" class="t-mute" font-size="12" text-anchor="start">FCFS order (a plain queue) for comparison</text><rect x="20" y="30" width="132" height="34" class="s-blue f-blue" stroke-width="2"/><text x="86" y="52" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">J1</text><rect x="152" y="30" width="44" height="34" class="s-green f-green" stroke-width="2"/><text x="174" y="52" class="t-green" font-size="12" text-anchor="middle" font-weight="bold">J2</text><rect x="196" y="30" width="176" height="34" class="s-purple f-purple" stroke-width="2"/><text x="284" y="52" class="t-purple" font-size="12" text-anchor="middle" font-weight="bold">J3</text><rect x="372" y="30" width="66" height="34" class="s-teal f-teal" stroke-width="2"/><text x="405" y="52" class="t-teal" font-size="12" text-anchor="middle" font-weight="bold">J4</text><rect x="438" y="30" width="88" height="34" class="s-amber f-amber" stroke-width="2"/><text x="482" y="52" class="t-amber" font-size="12" text-anchor="middle" font-weight="bold">J5</text><text x="20" y="80" class="t-mute" font-size="11" text-anchor="middle">0</text><text x="152" y="80" class="t-mute" font-size="11" text-anchor="middle">6</text><text x="196" y="80" class="t-mute" font-size="11" text-anchor="middle">8</text><text x="372" y="80" class="t-mute" font-size="11" text-anchor="middle">16</text><text x="438" y="80" class="t-mute" font-size="11" text-anchor="middle">19</text><text x="526" y="80" class="t-mute" font-size="11" text-anchor="middle">23</text></svg>
<p>FCFS (ordinary queue J1, J2, J3, J4, J5): waiting 0, 6, 8, 16, 19, average $49/5 = 9.8$; turnaround 6, 8, 16, 19, 23, average $72/5 = 14.4$.</p>
<p class="ans">Priority scheduling: average waiting 7.4, average turnaround 12.0 (time units). FCFS: 9.8 and 14.4. The priority queue serves urgent jobs first; here they are also short, so the averages improve, but a low-priority job (J5) can wait a long time (starvation risk).</p>
<div class="box tip"><p class="t">Marking scheme</p><p>(a) insert 2, delete 2. (b) order 1, Gantt chart 2, waiting and turnaround table 2, comparison 1.</p></div></details><h3>Q4 (10 marks)</h3><details class="ans"><summary>Show model answer</summary><h3>(a) Structure and functions (6 marks)</h3>
<p>Each node has three fields: <b>prev</b> (address of the previous node), <b>data</b>, <b>next</b>. The first node's prev and the last node's next are NULL. The list can be walked in both directions, and a node can be deleted given only its own address.</p>
<pre><code>#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;

struct node {
    struct node *prev;
    int data;
    struct node *next;
};
struct node *head = NULL;

void insert_end(int x) {                 /* used only to build the list */
    struct node *t = malloc(sizeof(struct node)), *p = head;
    t-&gt;data = x; t-&gt;next = NULL; t-&gt;prev = NULL;
    if (head == NULL) { head = t; return; }
    while (p-&gt;next != NULL) p = p-&gt;next;
    p-&gt;next = t; t-&gt;prev = p;
}

void insert_after(int key, int x) {
    struct node *p = head, *t;
    while (p != NULL &amp;&amp; p-&gt;data != key) p = p-&gt;next;
    if (p == NULL) { printf("%d not found\n", key); return; }
    t = malloc(sizeof(struct node));
    t-&gt;data = x;
    t-&gt;prev = p;                         /* 1 */
    t-&gt;next = p-&gt;next;                   /* 2 */
    if (p-&gt;next != NULL)
        p-&gt;next-&gt;prev = t;               /* 3 */
    p-&gt;next = t;                         /* 4 */
}

void delete_value(int key) {
    struct node *p = head;
    while (p != NULL &amp;&amp; p-&gt;data != key) p = p-&gt;next;
    if (p == NULL) { printf("%d not found\n", key); return; }
    if (p-&gt;prev != NULL) p-&gt;prev-&gt;next = p-&gt;next;
    else head = p-&gt;next;                 /* deleting the first node */
    if (p-&gt;next != NULL) p-&gt;next-&gt;prev = p-&gt;prev;
    free(p);
}

void show(void) {
    struct node *p;
    for (p = head; p != NULL; p = p-&gt;next) printf("%d%s", p-&gt;data, p-&gt;next ? " &lt;-&gt; " : "\n");
    if (head == NULL) printf("empty\n");
}

int main(void) {
    insert_end(10); insert_end(20); insert_end(30); insert_end(40); show();
    insert_after(20, 25); show();
    delete_value(10); show();
    delete_value(40); show();
    return 0;
}</code></pre>
<div class="box warn"><p class="t">Order of the four link changes in insert-after</p><p>Set the new node's own links (1, 2) first, then fix the old successor's prev (3), and only then p-&gt;next (4). Doing step 4 before step 3 loses the old successor's address. Check p-&gt;next != NULL before step 3 when inserting after the last node.</p></div>
<h3>(b) Trace (4 marks)</h3>
<svg viewBox="0 0 564 70" class="fig" role="img" aria-label="Doubly linked list 10 20 30 40" style="max-width:564px"><text x="4" y="16" class="t-mute" font-size="12" text-anchor="start">Start: 10 &lt;-&gt; 20 &lt;-&gt; 30 &lt;-&gt; 40</text><text x="22" y="49" class="t-acc" font-size="12" text-anchor="middle" font-weight="bold">head</text><line x1="38" y1="40" x2="41" y2="40" class="s-acc" stroke-width="2"/><polygon class="d-acc" points="48,40 41,36 41,44"/><rect x="50" y="30" width="90" height="30" rx="4" class="s-blue f-blue" stroke-width="2"/><line x1="80" y1="30" x2="80" y2="60" class="s-blue"/><line x1="110" y1="30" x2="110" y2="60" class="s-blue"/><text x="95" y="50" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">10</text><text x="65" y="49" class="t-red" font-size="13" text-anchor="middle" font-weight="bold">/</text><rect x="176" y="30" width="90" height="30" rx="4" class="s-blue f-blue" stroke-width="2"/><line x1="206" y1="30" x2="206" y2="60" class="s-blue"/><line x1="236" y1="30" x2="236" y2="60" class="s-blue"/><text x="221" y="50" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">20</text><rect x="302" y="30" width="90" height="30" rx="4" class="s-blue f-blue" stroke-width="2"/><line x1="332" y1="30" x2="332" y2="60" class="s-blue"/><line x1="362" y1="30" x2="362" y2="60" class="s-blue"/><text x="347" y="50" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">30</text><rect x="428" y="30" width="90" height="30" rx="4" class="s-blue f-blue" stroke-width="2"/><line x1="458" y1="30" x2="458" y2="60" class="s-blue"/><line x1="488" y1="30" x2="488" y2="60" class="s-blue"/><text x="473" y="50" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">40</text><text x="503" y="49" class="t-red" font-size="13" text-anchor="middle" font-weight="bold">/</text><line x1="125" y1="39" x2="168" y2="39" stroke="currentColor" stroke-width="2"/><polygon fill="currentColor" points="175,39 168,36 168,42"/><line x1="191" y1="51" x2="148" y2="51" stroke="currentColor" stroke-width="2"/><polygon fill="currentColor" points="141,51 148,54 148,48"/><line x1="251" y1="39" x2="294" y2="39" stroke="currentColor" stroke-width="2"/><polygon fill="currentColor" points="301,39 294,36 294,42"/><line x1="317" y1="51" x2="274" y2="51" stroke="currentColor" stroke-width="2"/><polygon fill="currentColor" points="267,51 274,54 274,48"/><line x1="377" y1="39" x2="420" y2="39" stroke="currentColor" stroke-width="2"/><polygon fill="currentColor" points="427,39 420,36 420,42"/><line x1="443" y1="51" x2="400" y2="51" stroke="currentColor" stroke-width="2"/><polygon fill="currentColor" points="393,51 400,54 400,48"/></svg><svg viewBox="0 0 690 70" class="fig" role="img" aria-label="After inserting 25 after 20" style="max-width:690px"><text x="4" y="16" class="t-mute" font-size="12" text-anchor="start">Insert 25 after 20 (green): 4 links change</text><text x="22" y="49" class="t-acc" font-size="12" text-anchor="middle" font-weight="bold">head</text><line x1="38" y1="40" x2="41" y2="40" class="s-acc" stroke-width="2"/><polygon class="d-acc" points="48,40 41,36 41,44"/><rect x="50" y="30" width="90" height="30" rx="4" class="s-blue f-blue" stroke-width="2"/><line x1="80" y1="30" x2="80" y2="60" class="s-blue"/><line x1="110" y1="30" x2="110" y2="60" class="s-blue"/><text x="95" y="50" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">10</text><text x="65" y="49" class="t-red" font-size="13" text-anchor="middle" font-weight="bold">/</text><rect x="176" y="30" width="90" height="30" rx="4" class="s-blue f-blue" stroke-width="2"/><line x1="206" y1="30" x2="206" y2="60" class="s-blue"/><line x1="236" y1="30" x2="236" y2="60" class="s-blue"/><text x="221" y="50" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">20</text><rect x="302" y="30" width="90" height="30" rx="4" class="s-green f-green" stroke-width="2"/><line x1="332" y1="30" x2="332" y2="60" class="s-green"/><line x1="362" y1="30" x2="362" y2="60" class="s-green"/><text x="347" y="50" class="t-green" font-size="12" text-anchor="middle" font-weight="bold">25</text><rect x="428" y="30" width="90" height="30" rx="4" class="s-blue f-blue" stroke-width="2"/><line x1="458" y1="30" x2="458" y2="60" class="s-blue"/><line x1="488" y1="30" x2="488" y2="60" class="s-blue"/><text x="473" y="50" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">30</text><rect x="554" y="30" width="90" height="30" rx="4" class="s-blue f-blue" stroke-width="2"/><line x1="584" y1="30" x2="584" y2="60" class="s-blue"/><line x1="614" y1="30" x2="614" y2="60" class="s-blue"/><text x="599" y="50" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">40</text><text x="629" y="49" class="t-red" font-size="13" text-anchor="middle" font-weight="bold">/</text><line x1="125" y1="39" x2="168" y2="39" stroke="currentColor" stroke-width="2"/><polygon fill="currentColor" points="175,39 168,36 168,42"/><line x1="191" y1="51" x2="148" y2="51" stroke="currentColor" stroke-width="2"/><polygon fill="currentColor" points="141,51 148,54 148,48"/><line x1="251" y1="39" x2="294" y2="39" stroke="currentColor" stroke-width="2"/><polygon fill="currentColor" points="301,39 294,36 294,42"/><line x1="317" y1="51" x2="274" y2="51" stroke="currentColor" stroke-width="2"/><polygon fill="currentColor" points="267,51 274,54 274,48"/><line x1="377" y1="39" x2="420" y2="39" stroke="currentColor" stroke-width="2"/><polygon fill="currentColor" points="427,39 420,36 420,42"/><line x1="443" y1="51" x2="400" y2="51" stroke="currentColor" stroke-width="2"/><polygon fill="currentColor" points="393,51 400,54 400,48"/><line x1="503" y1="39" x2="546" y2="39" stroke="currentColor" stroke-width="2"/><polygon fill="currentColor" points="553,39 546,36 546,42"/><line x1="569" y1="51" x2="526" y2="51" stroke="currentColor" stroke-width="2"/><polygon fill="currentColor" points="519,51 526,54 526,48"/></svg><svg viewBox="0 0 564 70" class="fig" role="img" aria-label="After deleting 10: head is now 20" style="max-width:564px"><text x="4" y="16" class="t-mute" font-size="12" text-anchor="start">Delete 10: head = 20 (amber), 20-&gt;prev = NULL</text><text x="22" y="49" class="t-acc" font-size="12" text-anchor="middle" font-weight="bold">head</text><line x1="38" y1="40" x2="41" y2="40" class="s-acc" stroke-width="2"/><polygon class="d-acc" points="48,40 41,36 41,44"/><rect x="50" y="30" width="90" height="30" rx="4" class="s-amber f-amber" stroke-width="2"/><line x1="80" y1="30" x2="80" y2="60" class="s-amber"/><line x1="110" y1="30" x2="110" y2="60" class="s-amber"/><text x="95" y="50" class="t-amber" font-size="12" text-anchor="middle" font-weight="bold">20</text><text x="65" y="49" class="t-red" font-size="13" text-anchor="middle" font-weight="bold">/</text><rect x="176" y="30" width="90" height="30" rx="4" class="s-blue f-blue" stroke-width="2"/><line x1="206" y1="30" x2="206" y2="60" class="s-blue"/><line x1="236" y1="30" x2="236" y2="60" class="s-blue"/><text x="221" y="50" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">25</text><rect x="302" y="30" width="90" height="30" rx="4" class="s-blue f-blue" stroke-width="2"/><line x1="332" y1="30" x2="332" y2="60" class="s-blue"/><line x1="362" y1="30" x2="362" y2="60" class="s-blue"/><text x="347" y="50" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">30</text><rect x="428" y="30" width="90" height="30" rx="4" class="s-blue f-blue" stroke-width="2"/><line x1="458" y1="30" x2="458" y2="60" class="s-blue"/><line x1="488" y1="30" x2="488" y2="60" class="s-blue"/><text x="473" y="50" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">40</text><text x="503" y="49" class="t-red" font-size="13" text-anchor="middle" font-weight="bold">/</text><line x1="125" y1="39" x2="168" y2="39" stroke="currentColor" stroke-width="2"/><polygon fill="currentColor" points="175,39 168,36 168,42"/><line x1="191" y1="51" x2="148" y2="51" stroke="currentColor" stroke-width="2"/><polygon fill="currentColor" points="141,51 148,54 148,48"/><line x1="251" y1="39" x2="294" y2="39" stroke="currentColor" stroke-width="2"/><polygon fill="currentColor" points="301,39 294,36 294,42"/><line x1="317" y1="51" x2="274" y2="51" stroke="currentColor" stroke-width="2"/><polygon fill="currentColor" points="267,51 274,54 274,48"/><line x1="377" y1="39" x2="420" y2="39" stroke="currentColor" stroke-width="2"/><polygon fill="currentColor" points="427,39 420,36 420,42"/><line x1="443" y1="51" x2="400" y2="51" stroke="currentColor" stroke-width="2"/><polygon fill="currentColor" points="393,51 400,54 400,48"/></svg><svg viewBox="0 0 438 70" class="fig" role="img" aria-label="After deleting 40: 30 is the last node" style="max-width:438px"><text x="4" y="16" class="t-mute" font-size="12" text-anchor="start">Delete 40: 30-&gt;next = NULL (amber)</text><text x="22" y="49" class="t-acc" font-size="12" text-anchor="middle" font-weight="bold">head</text><line x1="38" y1="40" x2="41" y2="40" class="s-acc" stroke-width="2"/><polygon class="d-acc" points="48,40 41,36 41,44"/><rect x="50" y="30" width="90" height="30" rx="4" class="s-blue f-blue" stroke-width="2"/><line x1="80" y1="30" x2="80" y2="60" class="s-blue"/><line x1="110" y1="30" x2="110" y2="60" class="s-blue"/><text x="95" y="50" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">20</text><text x="65" y="49" class="t-red" font-size="13" text-anchor="middle" font-weight="bold">/</text><rect x="176" y="30" width="90" height="30" rx="4" class="s-blue f-blue" stroke-width="2"/><line x1="206" y1="30" x2="206" y2="60" class="s-blue"/><line x1="236" y1="30" x2="236" y2="60" class="s-blue"/><text x="221" y="50" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">25</text><rect x="302" y="30" width="90" height="30" rx="4" class="s-amber f-amber" stroke-width="2"/><line x1="332" y1="30" x2="332" y2="60" class="s-amber"/><line x1="362" y1="30" x2="362" y2="60" class="s-amber"/><text x="347" y="50" class="t-amber" font-size="12" text-anchor="middle" font-weight="bold">30</text><text x="377" y="49" class="t-red" font-size="13" text-anchor="middle" font-weight="bold">/</text><line x1="125" y1="39" x2="168" y2="39" stroke="currentColor" stroke-width="2"/><polygon fill="currentColor" points="175,39 168,36 168,42"/><line x1="191" y1="51" x2="148" y2="51" stroke="currentColor" stroke-width="2"/><polygon fill="currentColor" points="141,51 148,54 148,48"/><line x1="251" y1="39" x2="294" y2="39" stroke="currentColor" stroke-width="2"/><polygon fill="currentColor" points="301,39 294,36 294,42"/><line x1="317" y1="51" x2="274" y2="51" stroke="currentColor" stroke-width="2"/><polygon fill="currentColor" points="267,51 274,54 274,48"/></svg>
<div class="tw"><table><tr><th>Operation</th><th class="l">Pointer changes</th><th class="l">List</th></tr>
<tr><td>insert 25 after 20</td><td class="l">t-&gt;prev = 20; t-&gt;next = 30; 30-&gt;prev = t; 20-&gt;next = t</td><td class="l">10 &lt;-&gt; 20 &lt;-&gt; 25 &lt;-&gt; 30 &lt;-&gt; 40</td></tr>
<tr><td>delete 10</td><td class="l">first node: head = 20; 20-&gt;prev = NULL; free(10)</td><td class="l">20 &lt;-&gt; 25 &lt;-&gt; 30 &lt;-&gt; 40</td></tr>
<tr><td>delete 40</td><td class="l">last node: 30-&gt;next = NULL; free(40)</td><td class="l">20 &lt;-&gt; 25 &lt;-&gt; 30</td></tr></table></div>
<p>The program printed the same four lists.</p>
<div class="box tip"><p class="t">Marking scheme</p><p>(a) structure 1, insert 2.5, delete 2.5 (with the first / last node cases). (b) 1 per diagram plus 1 for the final list.</p></div></details><h3>Q5 (10 marks)</h3><details class="ans"><summary>Show model answer</summary><h3>(a) Functions (5 marks)</h3>
<pre><code>#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;

struct node { int data; struct node *next; };
struct node *front = NULL, *rear = NULL;

void enqueue(int x) {
    struct node *t = malloc(sizeof(struct node));
    if (t == NULL) { printf("Overflow: no memory\n"); return; }
    t-&gt;data = x; t-&gt;next = NULL;
    if (rear == NULL) front = rear = t;  /* queue was empty */
    else { rear-&gt;next = t; rear = t; }
}

int dequeue(void) {
    struct node *t; int x;
    if (front == NULL) { printf("Underflow\n"); return -1; }
    t = front; x = t-&gt;data;
    front = front-&gt;next;
    if (front == NULL) rear = NULL;      /* queue became empty */
    free(t);
    return x;
}

void show(void) {
    struct node *p;
    printf("front -&gt; ");
    for (p = front; p != NULL; p = p-&gt;next) printf("%d -&gt; ", p-&gt;data);
    printf("NULL\n");
}

int main(void) {
    enqueue(5); show(); enqueue(12); show(); enqueue(7); show();
    printf("dequeued %d\n", dequeue()); show();
    enqueue(9); show();
    printf("dequeued %d\n", dequeue()); show();
    printf("dequeued %d\n", dequeue()); show();
    printf("dequeued %d\n", dequeue()); show();
    dequeue();
    return 0;
}</code></pre>
<p>Both operations are $O(1)$: enqueue links after rear, dequeue unlinks at front. The special cases are the empty queue (rear == NULL) in enqueue and the last element leaving (front becomes NULL, so rear must be reset) in dequeue.</p>
<h3>(b) Trace (3 marks)</h3>
<svg viewBox="0 0 232 68" class="fig" role="img" aria-label="queue 5" style="max-width:232px"><text x="4" y="16" class="t-mute" font-size="12" text-anchor="start">enqueue 5: front = rear = new node</text><text x="22" y="49" class="t-acc" font-size="12" text-anchor="middle" font-weight="bold">front</text><line x1="36" y1="45" x2="41" y2="45" class="s-acc" stroke-width="2"/><polygon class="d-acc" points="48,45 41,42 41,48"/><rect x="50" y="30" width="56" height="30" rx="4" class="s-green f-green" stroke-width="2"/><text x="67" y="50" class="t-green" font-size="12" text-anchor="middle" font-weight="bold">5</text><line x1="84" y1="30" x2="84" y2="60" class="s-green" stroke-width="1"/><text x="125" y="49" class="t-red" font-size="11" text-anchor="middle" font-weight="bold">NULL</text><line x1="95" y1="45" x2="100" y2="45" class="s-red" stroke-width="2"/><polygon class="d-red" points="107,45 100,42 100,48"/></svg><svg viewBox="0 0 390 68" class="fig" role="img" aria-label="queue 5 12 7" style="max-width:390px"><text x="4" y="16" class="t-mute" font-size="12" text-anchor="start">enqueue 12, enqueue 7: rear-&gt;next = t; rear = t (rear = 7)</text><text x="22" y="49" class="t-acc" font-size="12" text-anchor="middle" font-weight="bold">front</text><line x1="36" y1="45" x2="41" y2="45" class="s-acc" stroke-width="2"/><polygon class="d-acc" points="48,45 41,42 41,48"/><rect x="50" y="30" width="56" height="30" rx="4" class="s-blue f-blue" stroke-width="2"/><text x="67" y="50" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">5</text><line x1="84" y1="30" x2="84" y2="60" class="s-blue" stroke-width="1"/><circle cx="95" cy="45" r="2" fill="currentColor"/><line x1="95" y1="45" x2="131" y2="45" stroke="currentColor" stroke-width="2"/><polygon fill="currentColor" points="138,45 131,42 131,48"/><rect x="140" y="30" width="56" height="30" rx="4" class="s-blue f-blue" stroke-width="2"/><text x="157" y="50" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">12</text><line x1="174" y1="30" x2="174" y2="60" class="s-blue" stroke-width="1"/><circle cx="185" cy="45" r="2" fill="currentColor"/><line x1="185" y1="45" x2="221" y2="45" stroke="currentColor" stroke-width="2"/><polygon fill="currentColor" points="228,45 221,42 221,48"/><rect x="230" y="30" width="56" height="30" rx="4" class="s-green f-green" stroke-width="2"/><text x="247" y="50" class="t-green" font-size="12" text-anchor="middle" font-weight="bold">7</text><line x1="264" y1="30" x2="264" y2="60" class="s-green" stroke-width="1"/><text x="305" y="49" class="t-red" font-size="11" text-anchor="middle" font-weight="bold">NULL</text><line x1="275" y1="45" x2="280" y2="45" class="s-red" stroke-width="2"/><polygon class="d-red" points="287,45 280,42 280,48"/></svg><svg viewBox="0 0 351 68" class="fig" role="img" aria-label="queue 12 7 9" style="max-width:351px"><text x="4" y="16" class="t-mute" font-size="12" text-anchor="start">dequeue (returns 5), enqueue 9: front = 12, rear = 9</text><text x="22" y="49" class="t-acc" font-size="12" text-anchor="middle" font-weight="bold">front</text><line x1="36" y1="45" x2="41" y2="45" class="s-acc" stroke-width="2"/><polygon class="d-acc" points="48,45 41,42 41,48"/><rect x="50" y="30" width="56" height="30" rx="4" class="s-amber f-amber" stroke-width="2"/><text x="67" y="50" class="t-amber" font-size="12" text-anchor="middle" font-weight="bold">12</text><line x1="84" y1="30" x2="84" y2="60" class="s-amber" stroke-width="1"/><circle cx="95" cy="45" r="2" fill="currentColor"/><line x1="95" y1="45" x2="131" y2="45" stroke="currentColor" stroke-width="2"/><polygon fill="currentColor" points="138,45 131,42 131,48"/><rect x="140" y="30" width="56" height="30" rx="4" class="s-blue f-blue" stroke-width="2"/><text x="157" y="50" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">7</text><line x1="174" y1="30" x2="174" y2="60" class="s-blue" stroke-width="1"/><circle cx="185" cy="45" r="2" fill="currentColor"/><line x1="185" y1="45" x2="221" y2="45" stroke="currentColor" stroke-width="2"/><polygon fill="currentColor" points="228,45 221,42 221,48"/><rect x="230" y="30" width="56" height="30" rx="4" class="s-green f-green" stroke-width="2"/><text x="247" y="50" class="t-green" font-size="12" text-anchor="middle" font-weight="bold">9</text><line x1="264" y1="30" x2="264" y2="60" class="s-green" stroke-width="1"/><text x="305" y="49" class="t-red" font-size="11" text-anchor="middle" font-weight="bold">NULL</text><line x1="275" y1="45" x2="280" y2="45" class="s-red" stroke-width="2"/><polygon class="d-red" points="287,45 280,42 280,48"/></svg>
<div class="tw"><table><tr><th>Operation</th><th>Returns</th><th class="l">Queue (front ... rear)</th></tr>
<tr><td>enqueue 5</td><td>-</td><td class="l">5</td></tr><tr><td>enqueue 12</td><td>-</td><td class="l">5 12</td></tr><tr><td>enqueue 7</td><td>-</td><td class="l">5 12 7</td></tr>
<tr><td>dequeue</td><td class="b">5</td><td class="l">12 7</td></tr><tr><td>enqueue 9</td><td>-</td><td class="l">12 7 9</td></tr><tr><td>dequeue</td><td class="b">12</td><td class="l">7 9</td></tr>
<tr><td>dequeue</td><td class="b">7</td><td class="l">9</td></tr><tr><td>dequeue</td><td class="b">9</td><td class="l">empty (front = rear = NULL)</td></tr><tr><td>dequeue</td><td class="r">underflow</td><td class="l">empty</td></tr></table></div>
<p>The program output matched this table, ending with "Underflow".</p>
<h3>(c) Advantages (2 marks)</h3>
<ul><li>No fixed capacity: the queue never reports overflow while memory is available, and no space is reserved unused.</li><li>No wrap-round index arithmetic and no "full vs empty" ambiguity: empty is simply front == NULL.</li></ul>
<div class="box tip"><p class="t">Marking scheme</p><p>(a) enqueue 2.5, dequeue 2.5 (empty cases included). (b) 3. (c) 1 each.</p></div></details>
<h2>Practise more: infix to postfix tracer</h2>
<div class="tool"><p class="tt">Infix to postfix with stack trace <span>single-letter or single-digit operands; + - * / ^ and brackets</span></p>
<div class="row"><input data-x="inf" value="A+(B*C-(D/E^F)*G)*H" style="width:18em"><button class="btn p" data-x="infgo">Convert</button></div>
<div class="out" data-x="infout">Press Convert to see the stack after every symbol.</div></div>

<div class="box warn"><p class="t">Common mistakes in this paper</p><ul>
<li>Treating ^ as left-associative: $E \,\hat{}\, F \,\hat{}\, G$ is $E \,\hat{}\, (F \,\hat{}\, G)$, so an incoming ^ does not pop a ^ on the stack.</li>
<li>Postfix evaluation: the <b>first</b> popped value is the <b>right</b> operand. 6 2 3 + - is $6 - 5$, not $5 - 6$.</li>
<li>Hanoi: $2^n - 1$, not $2^n$ or $2n - 1$.</li>
<li>Waiting time with all arrivals at 0 is the start time, not the finish time.</li>
<li>Linked queue: forgetting rear = NULL when the last node is dequeued leaves rear dangling.</li></ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Precedence and associativity</div><div class="bk">^ highest, right to left; * / next, left to right; + - lowest, left to right.</div></div>
<div class="flip"><div class="fr">Postfix of A + (B * C - (D / E ^ F) * G) * H</div><div class="bk">A B C * D E F ^ / G * - H * +</div></div>
<div class="flip"><div class="fr">6 2 3 + - 3 8 2 / + * 2 ^ 3 +</div><div class="bk">52</div></div>
<div class="flip"><div class="fr">TOH moves for n discs</div><div class="bk">$2^n - 1$; 7 for n = 3, 1023 for n = 10.</div></div>
<div class="flip"><div class="fr">Priority queue delete returns</div><div class="bk">the element with the highest priority (ties: earliest arrival).</div></div>
<div class="flip"><div class="fr">DLL insert after p: four links</div><div class="bk">t->prev = p; t->next = p->next; p->next->prev = t; p->next = t.</div></div>
<div class="flip"><div class="fr">Linked queue empty test</div><div class="bk">front == NULL (and then rear must also be NULL).</div></div>
<div class="flip"><div class="fr">Average waiting time, priority example</div><div class="bk">7.4 (FCFS: 9.8)</div></div>
</div>
`,
  quiz: [
    {q: "Which data structure is used to convert infix to postfix?", o: ["Queue", "Operator stack", "Binary heap", "Linked queue"], a: 1, w: "Operators wait on a stack until an operator of lower precedence or a closing bracket arrives."},
    {q: "While converting infix to postfix, an incoming + finds * on top of the stack. What happens?", o: ["Push + on top of *", "Pop * to the output, then continue checking, then push +", "Output + immediately", "Discard *"], a: 1, w: "* has higher precedence, so it is popped before + is pushed."},
    {q: "Evaluate the postfix 8 2 / 3 *:", o: ["12", "1.33", "24", "4"], a: 0, w: "8/2 = 4, then 4*3 = 12."},
    {q: "Postfix 4 5 - evaluates to:", o: ["1", "-1", "9", "20"], a: 1, w: "Pop 5 (right operand) then 4 (left operand): 4 - 5 = -1."},
    {q: "Prefix form of A * B + C / D is:", o: ["+ * A B / C D", "* + A B / C D", "A B * C D / +", "+ A * B / C D"], a: 0, w: "(A*B) + (C/D): the main operator + comes first."},
    {q: "For Towers of Hanoi with n discs, the recurrence for the number of moves is:", o: ["$M(n) = M(n-1) + 1$", "$M(n) = 2M(n-1) + 1$", "$M(n) = 2M(n/2) + 1$", "$M(n) = M(n-1) + n$"], a: 1, w: "Move n-1 discs away, move the largest, move n-1 discs back."},
    {q: "Maximum depth of the call stack for TOH(n) is:", o: ["n", "$2^n$", "$\\log n$", "$n^2$"], a: 0, w: "Each call reduces n by 1 before the next nested call, so at most n frames are active."},
    {q: "A deque allows:", o: ["Insertion and deletion at both ends", "Only insertion at both ends", "Only deletion at both ends", "Access by index only"], a: 0, w: "Double-ended queue: insert/delete at front and rear."},
    {q: "In array-based priority queues kept sorted, the cost of insertion is:", o: ["$O(1)$", "$O(\\log n)$", "$O(n)$", "$O(n \\log n)$"], a: 2, w: "Elements must be shifted to open a slot at the right place. (A binary heap gives O(log n).)"},
    {q: "Which is NOT an application of a queue?", o: ["CPU job scheduling", "Printer spooling", "Breadth-first search", "Checking balanced brackets"], a: 3, w: "Bracket matching needs LIFO behaviour, so it uses a stack."},
    {q: "Circular queue of size 5 with front = 3 and rear = 1 (front = rear = -1 means empty). How many elements does it hold?", o: ["2", "3", "4", "5"], a: 2, w: "Occupied cells are 3, 4, 0, 1. Formula: (rear - front + MAX) % MAX + 1 = (1 - 3 + 5) % 5 + 1 = 4."},
    {q: "What is printed by pushing 1, 2, 3, popping once, pushing 4, then popping everything?", o: ["3 4 2 1", "3 2 1 4", "1 2 3 4", "3 4 1 2"], a: 0, w: "Pop gives 3; stack 1 2 4; popping everything gives 4 2 1."},
    {q: "In a doubly linked list each node needs how many pointer fields?", o: ["1", "2", "3", "0"], a: 1, w: "prev and next."}
  ],
  exam: [
    {q: "Mock CAT-1 Q1. (a) Convert the infix expression $A + (B * C - (D / E \\,\\hat{}\\, F) * G) * H$ to postfix using a stack. Show the stack and the output after every symbol. (6 marks) (b) Evaluate the postfix expression 6 2 3 + - 3 8 2 / + * 2 ^ 3 + using a stack, showing the stack after each token. (4 marks)", m: 10, ans: String.raw`<h3>(a) Infix to postfix (6 marks)</h3>
<div class="box formula"><p class="t">Rules used</p><p>Operand: send to output. "(": push. ")": pop to output until "(", discard both brackets. Operator: pop while the top has <b>higher</b> precedence, or <b>equal</b> precedence and the incoming operator is left-associative; then push. Precedence: ^ (3, right-associative) &gt; * / (2) &gt; + - (1).</p></div>
<div class="tw"><table><tr><th>#</th><th>Symbol</th><th class="l">Stack (bottom to top)</th><th class="l">Postfix output</th><th class="l">Action</th></tr><tr><td>1</td><td class="b"><b>A</b></td><td class="l">empty</td><td class="l">A</td><td class="l">operand: to output</td></tr><tr><td>2</td><td class="g"><b>+</b></td><td class="l">+</td><td class="l">A</td><td class="l">push +</td></tr><tr><td>3</td><td class="p"><b>(</b></td><td class="l">+(</td><td class="l">A</td><td class="l">push (</td></tr><tr><td>4</td><td class="b"><b>B</b></td><td class="l">+(</td><td class="l">AB</td><td class="l">operand: to output</td></tr><tr><td>5</td><td class="g"><b>*</b></td><td class="l">+(*</td><td class="l">AB</td><td class="l">push *</td></tr><tr><td>6</td><td class="b"><b>C</b></td><td class="l">+(*</td><td class="l">ABC</td><td class="l">operand: to output</td></tr><tr><td>7</td><td class="g"><b>-</b></td><td class="l">+(-</td><td class="l">ABC*</td><td class="l">pop * (higher or equal precedence), push -</td></tr><tr><td>8</td><td class="p"><b>(</b></td><td class="l">+(-(</td><td class="l">ABC*</td><td class="l">push (</td></tr><tr><td>9</td><td class="b"><b>D</b></td><td class="l">+(-(</td><td class="l">ABC*D</td><td class="l">operand: to output</td></tr><tr><td>10</td><td class="g"><b>/</b></td><td class="l">+(-(/</td><td class="l">ABC*D</td><td class="l">push /</td></tr><tr><td>11</td><td class="b"><b>E</b></td><td class="l">+(-(/</td><td class="l">ABC*DE</td><td class="l">operand: to output</td></tr><tr><td>12</td><td class="g"><b>^</b></td><td class="l">+(-(/^</td><td class="l">ABC*DE</td><td class="l">push ^</td></tr><tr><td>13</td><td class="b"><b>F</b></td><td class="l">+(-(/^</td><td class="l">ABC*DEF</td><td class="l">operand: to output</td></tr><tr><td>14</td><td class="y"><b>)</b></td><td class="l">+(-</td><td class="l">ABC*DEF^/</td><td class="l">pop until ( : output ^ /</td></tr><tr><td>15</td><td class="g"><b>*</b></td><td class="l">+(-*</td><td class="l">ABC*DEF^/</td><td class="l">push *</td></tr><tr><td>16</td><td class="b"><b>G</b></td><td class="l">+(-*</td><td class="l">ABC*DEF^/G</td><td class="l">operand: to output</td></tr><tr><td>17</td><td class="y"><b>)</b></td><td class="l">+</td><td class="l">ABC*DEF^/G*-</td><td class="l">pop until ( : output * -</td></tr><tr><td>18</td><td class="g"><b>*</b></td><td class="l">+*</td><td class="l">ABC*DEF^/G*-</td><td class="l">push *</td></tr><tr><td>19</td><td class="b"><b>H</b></td><td class="l">+*</td><td class="l">ABC*DEF^/G*-H</td><td class="l">operand: to output</td></tr><tr><td>20</td><td class="r"><b>end</b></td><td class="l">empty</td><td class="l">ABC*DEF^/G*-H*+</td><td class="l">pop everything left: * +</td></tr></table></div>
<p class="ans">Postfix: A B C * D E F ^ / G * - H * +</p>
<h3>(b) Postfix evaluation (4 marks)</h3>
<div class="tw"><table><tr><th>#</th><th>Token</th><th class="l">Action</th><th class="l">Stack (bottom to top)</th></tr><tr><td>1</td><td class="b"><b>6</b></td><td class="l">push</td><td class="l">6</td></tr><tr><td>2</td><td class="b"><b>2</b></td><td class="l">push</td><td class="l">6 2</td></tr><tr><td>3</td><td class="b"><b>3</b></td><td class="l">push</td><td class="l">6 2 3</td></tr><tr><td>4</td><td class="g"><b>+</b></td><td class="l">pop 3 and 2, compute 2 + 3 = 5, push</td><td class="l">6 5</td></tr><tr><td>5</td><td class="g"><b>-</b></td><td class="l">pop 5 and 6, compute 6 - 5 = 1, push</td><td class="l">1</td></tr><tr><td>6</td><td class="b"><b>3</b></td><td class="l">push</td><td class="l">1 3</td></tr><tr><td>7</td><td class="b"><b>8</b></td><td class="l">push</td><td class="l">1 3 8</td></tr><tr><td>8</td><td class="b"><b>2</b></td><td class="l">push</td><td class="l">1 3 8 2</td></tr><tr><td>9</td><td class="g"><b>/</b></td><td class="l">pop 2 and 8, compute 8 / 2 = 4, push</td><td class="l">1 3 4</td></tr><tr><td>10</td><td class="g"><b>+</b></td><td class="l">pop 4 and 3, compute 3 + 4 = 7, push</td><td class="l">1 7</td></tr><tr><td>11</td><td class="g"><b>*</b></td><td class="l">pop 7 and 1, compute 1 * 7 = 7, push</td><td class="l">7</td></tr><tr><td>12</td><td class="b"><b>2</b></td><td class="l">push</td><td class="l">7 2</td></tr><tr><td>13</td><td class="g"><b>^</b></td><td class="l">pop 2 and 7, compute 7 ^ 2 = 49, push</td><td class="l">49</td></tr><tr><td>14</td><td class="b"><b>3</b></td><td class="l">push</td><td class="l">49 3</td></tr><tr><td>15</td><td class="g"><b>+</b></td><td class="l">pop 3 and 49, compute 49 + 3 = 52, push</td><td class="l">52</td></tr></table></div>
<p class="ans">Value = 52. (Check: $6 - (2 + 3) = 1$; $3 + 8/2 = 7$; $1 \times 7 = 7$; $7^2 = 49$; $49 + 3 = 52$.)</p>
<div class="box tip"><p class="t">Marking scheme</p><p>(a) correct table 4, final postfix 2. (b) stack after each operator 3, answer 1. Each wrong step costs 1 mark, not the whole part, so always finish the table.</p></div>`},
    {q: "Mock CAT-1 Q2. (a) Write a recursive algorithm for the Towers of Hanoi and list the moves it makes for 3 discs on pegs A (source), B (auxiliary) and C (destination). (5 marks) (b) Explain the role of the stack in executing this recursion with a diagram of the recursion tree or the call stack. Derive the number of moves for n discs and give it for n = 10. (5 marks)", m: 10, ans: String.raw`<h3>(a) Algorithm and moves (5 marks)</h3>
<div class="box def"><p class="t">TOH(n, src, dst, aux)</p><ol><li>If n = 1: move disc 1 from src to dst; return.</li><li>TOH(n-1, src, aux, dst) &nbsp;(clear the top n-1 discs onto the spare peg).</li><li>Move disc n from src to dst.</li><li>TOH(n-1, aux, dst, src) &nbsp;(put the n-1 discs back on top of disc n).</li></ol></div>
<pre><code>#include &lt;stdio.h&gt;

int moves = 0;

void toh(int n, char src, char dst, char aux) {
    if (n == 1) {                                /* base case */
        printf("Move disc 1 from %c to %c\n", src, dst);
        moves++;
        return;
    }
    toh(n - 1, src, aux, dst);                   /* n-1 discs out of the way */
    printf("Move disc %d from %c to %c\n", n, src, dst);
    moves++;
    toh(n - 1, aux, dst, src);                   /* n-1 discs back on top    */
}

int main(void) {
    toh(3, 'A', 'C', 'B');
    printf("Total moves = %d\n", moves);
    return 0;
}</code></pre>
<div class="tw"><table><tr><th>Move</th><th>Disc</th><th>From</th><th>To</th><th class="l">Made by the call</th></tr>
<tr><td>1</td><td class="g">1</td><td>A</td><td>C</td><td class="l">TOH(1, A, C, B)</td></tr>
<tr><td>2</td><td class="b">2</td><td>A</td><td>B</td><td class="l">TOH(2, A, B, C)</td></tr>
<tr><td>3</td><td class="g">1</td><td>C</td><td>B</td><td class="l">TOH(1, C, B, A)</td></tr>
<tr><td>4</td><td class="p">3</td><td>A</td><td>C</td><td class="l">TOH(3, A, C, B)</td></tr>
<tr><td>5</td><td class="g">1</td><td>B</td><td>A</td><td class="l">TOH(1, B, A, C)</td></tr>
<tr><td>6</td><td class="b">2</td><td>B</td><td>C</td><td class="l">TOH(2, B, C, A)</td></tr>
<tr><td>7</td><td class="g">1</td><td>A</td><td>C</td><td class="l">TOH(1, A, C, B)</td></tr></table></div>
<p>The program printed exactly these 7 moves and "Total moves = 7".</p>
<h3>(b) Role of the stack and number of moves (5 marks)</h3>

<p>Each call pushes an <b>activation record</b> (n, src, dst, aux and the return address) on the system stack. The deepest call, TOH(1, A, C, B), is on top when the first move is made; when it returns, its frame is popped and TOH(2, A, B, C) resumes at the line after its first recursive call. The maximum stack depth is n frames, so the extra space is $O(n)$.</p>
<div class="box formula"><p class="t">Number of moves</p><p>$M(1) = 1$, $M(n) = 2M(n-1) + 1$. Back substitution: $M(n) = 2^k M(n-k) + (2^{k-1} + \ldots + 2 + 1)$; with $k = n-1$, $M(n) = 2^{n-1} + 2^{n-1} - 1 = 2^n - 1$.</p></div>
<p class="ans">$M(3) = 7$, $M(10) = 2^{10} - 1 = 1023$ moves. Time $O(2^n)$.</p>
<div class="box tip"><p class="t">Marking scheme</p><p>(a) algorithm 3, moves 2. (b) stack explanation with diagram 3, recurrence and $2^n - 1$ 2.</p></div>`},
    {q: "Mock CAT-1 Q3. (a) Write algorithms to insert into and delete from a priority queue stored in an array (keep the array ordered by priority). (4 marks) (b) A single processor receives five jobs at time 0: J1 (burst 6, priority 3), J2 (2, 1), J3 (8, 4), J4 (3, 2), J5 (4, 5), where a smaller number means higher priority. Schedule them using the priority queue, draw the Gantt chart and find the average waiting and turnaround times. Compare with first-come-first-served order using an ordinary queue. (6 marks)", m: 10, ans: String.raw`<h3>(a) Array priority queue (4 marks)</h3>
<div class="cards"><div class="card2 green"><b>INSERT(job) - $O(n)$</b>1. If n = MAX: overflow.<br>2. i = n - 1.<br>3. While i &gt;= 0 and PQ[i].prio &gt; job.prio: PQ[i+1] = PQ[i]; i = i - 1.<br>4. PQ[i+1] = job; n = n + 1.<br>Equal priorities stay in arrival order (FCFS among equals).</div>
<div class="card2 blue"><b>DELETE() - $O(n)$ with shifting</b>1. If n = 0: underflow.<br>2. job = PQ[0] (most urgent).<br>3. Shift PQ[1..n-1] one place left; n = n - 1.<br>4. Return job.<br>(Keeping the order reversed, most urgent at PQ[n-1], makes delete $O(1)$.)</div></div>
<pre><code>#include &lt;stdio.h&gt;
#define MAX 10

struct job { char name[4]; int burst, prio; };   /* smaller prio = more urgent */
struct job pq[MAX];
int n = 0;

/* keep the array sorted by priority; equal priority keeps arrival order */
void insert(struct job j) {
    int i;
    if (n == MAX) { printf("Overflow\n"); return; }
    i = n - 1;
    while (i &gt;= 0 &amp;&amp; pq[i].prio &gt; j.prio) {      /* shift less urgent jobs right */
        pq[i + 1] = pq[i];
        i--;
    }
    pq[i + 1] = j;
    n++;
}

struct job delete_max(void) {                    /* most urgent job is at index 0 */
    struct job j = pq[0];
    int i;
    for (i = 1; i &lt; n; i++) pq[i - 1] = pq[i];
    n--;
    return j;
}

int main(void) {
    struct job in[5] = {{"J1", 6, 3}, {"J2", 2, 1}, {"J3", 8, 4}, {"J4", 3, 2}, {"J5", 4, 5}};
    int i, t = 0, wait = 0, tat = 0;
    for (i = 0; i &lt; 5; i++) insert(in[i]);
    while (n &gt; 0) {
        struct job j = delete_max();
        printf("%s runs %d to %d\n", j.name, t, t + j.burst);
        wait += t; t += j.burst; tat += t;
    }
    printf("Average waiting = %.1f, average turnaround = %.1f\n", wait / 5.0, tat / 5.0);
    return 0;
}</code></pre>
<h3>(b) Scheduling (6 marks)</h3>
<p>After the five inserts the queue order is J2 (1), J4 (2), J1 (3), J3 (4), J5 (5). Each DELETE gives the next job to run.</p>

<div class="tw"><table><tr><th>Job</th><th>Burst</th><th>Priority</th><th>Start</th><th>Finish</th><th>Waiting = start</th><th>Turnaround = finish</th></tr>
<tr><td class="g">J2</td><td>2</td><td>1</td><td>0</td><td>2</td><td>0</td><td>2</td></tr>
<tr><td class="g">J4</td><td>3</td><td>2</td><td>2</td><td>5</td><td>2</td><td>5</td></tr>
<tr><td class="g">J1</td><td>6</td><td>3</td><td>5</td><td>11</td><td>5</td><td>11</td></tr>
<tr><td class="g">J3</td><td>8</td><td>4</td><td>11</td><td>19</td><td>11</td><td>19</td></tr>
<tr><td class="g">J5</td><td>4</td><td>5</td><td>19</td><td>23</td><td>19</td><td>23</td></tr>
<tr class="hl"><td colspan="5">Average</td><td>37 / 5 = <b>7.4</b></td><td>60 / 5 = <b>12.0</b></td></tr></table></div>

<p>FCFS (ordinary queue J1, J2, J3, J4, J5): waiting 0, 6, 8, 16, 19, average $49/5 = 9.8$; turnaround 6, 8, 16, 19, 23, average $72/5 = 14.4$.</p>
<p class="ans">Priority scheduling: average waiting 7.4, average turnaround 12.0 (time units). FCFS: 9.8 and 14.4. The priority queue serves urgent jobs first; here they are also short, so the averages improve, but a low-priority job (J5) can wait a long time (starvation risk).</p>
<div class="box tip"><p class="t">Marking scheme</p><p>(a) insert 2, delete 2. (b) order 1, Gantt chart 2, waiting and turnaround table 2, comparison 1.</p></div>`},
    {q: "Mock CAT-1 Q4. (a) Define the node structure of a doubly linked list and write C functions to insert a new node after the node holding a given value and to delete the node holding a given value. (6 marks) (b) Starting from 10 &lt;-&gt; 20 &lt;-&gt; 30 &lt;-&gt; 40, insert 25 after 20, then delete 10, then delete 40. Draw the list after every operation. (4 marks)", m: 10, ans: String.raw`<h3>(a) Structure and functions (6 marks)</h3>
<p>Each node has three fields: <b>prev</b> (address of the previous node), <b>data</b>, <b>next</b>. The first node's prev and the last node's next are NULL. The list can be walked in both directions, and a node can be deleted given only its own address.</p>
<pre><code>#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;

struct node {
    struct node *prev;
    int data;
    struct node *next;
};
struct node *head = NULL;

void insert_end(int x) {                 /* used only to build the list */
    struct node *t = malloc(sizeof(struct node)), *p = head;
    t-&gt;data = x; t-&gt;next = NULL; t-&gt;prev = NULL;
    if (head == NULL) { head = t; return; }
    while (p-&gt;next != NULL) p = p-&gt;next;
    p-&gt;next = t; t-&gt;prev = p;
}

void insert_after(int key, int x) {
    struct node *p = head, *t;
    while (p != NULL &amp;&amp; p-&gt;data != key) p = p-&gt;next;
    if (p == NULL) { printf("%d not found\n", key); return; }
    t = malloc(sizeof(struct node));
    t-&gt;data = x;
    t-&gt;prev = p;                         /* 1 */
    t-&gt;next = p-&gt;next;                   /* 2 */
    if (p-&gt;next != NULL)
        p-&gt;next-&gt;prev = t;               /* 3 */
    p-&gt;next = t;                         /* 4 */
}

void delete_value(int key) {
    struct node *p = head;
    while (p != NULL &amp;&amp; p-&gt;data != key) p = p-&gt;next;
    if (p == NULL) { printf("%d not found\n", key); return; }
    if (p-&gt;prev != NULL) p-&gt;prev-&gt;next = p-&gt;next;
    else head = p-&gt;next;                 /* deleting the first node */
    if (p-&gt;next != NULL) p-&gt;next-&gt;prev = p-&gt;prev;
    free(p);
}

void show(void) {
    struct node *p;
    for (p = head; p != NULL; p = p-&gt;next) printf("%d%s", p-&gt;data, p-&gt;next ? " &lt;-&gt; " : "\n");
    if (head == NULL) printf("empty\n");
}

int main(void) {
    insert_end(10); insert_end(20); insert_end(30); insert_end(40); show();
    insert_after(20, 25); show();
    delete_value(10); show();
    delete_value(40); show();
    return 0;
}</code></pre>
<div class="box warn"><p class="t">Order of the four link changes in insert-after</p><p>Set the new node's own links (1, 2) first, then fix the old successor's prev (3), and only then p-&gt;next (4). Doing step 4 before step 3 loses the old successor's address. Check p-&gt;next != NULL before step 3 when inserting after the last node.</p></div>
<h3>(b) Trace (4 marks)</h3>

<div class="tw"><table><tr><th>Operation</th><th class="l">Pointer changes</th><th class="l">List</th></tr>
<tr><td>insert 25 after 20</td><td class="l">t-&gt;prev = 20; t-&gt;next = 30; 30-&gt;prev = t; 20-&gt;next = t</td><td class="l">10 &lt;-&gt; 20 &lt;-&gt; 25 &lt;-&gt; 30 &lt;-&gt; 40</td></tr>
<tr><td>delete 10</td><td class="l">first node: head = 20; 20-&gt;prev = NULL; free(10)</td><td class="l">20 &lt;-&gt; 25 &lt;-&gt; 30 &lt;-&gt; 40</td></tr>
<tr><td>delete 40</td><td class="l">last node: 30-&gt;next = NULL; free(40)</td><td class="l">20 &lt;-&gt; 25 &lt;-&gt; 30</td></tr></table></div>
<p>The program printed the same four lists.</p>
<div class="box tip"><p class="t">Marking scheme</p><p>(a) structure 1, insert 2.5, delete 2.5 (with the first / last node cases). (b) 1 per diagram plus 1 for the final list.</p></div>`},
    {q: "Mock CAT-1 Q5. (a) Write C functions enqueue() and dequeue() for a queue implemented with a singly linked list using front and rear pointers. (5 marks) (b) Show the queue after each of: enqueue 5, enqueue 12, enqueue 7, dequeue, enqueue 9, dequeue, dequeue, dequeue, dequeue. (3 marks) (c) Give two advantages of the linked queue over the circular array queue. (2 marks)", m: 10, ans: String.raw`<h3>(a) Functions (5 marks)</h3>
<pre><code>#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;

struct node { int data; struct node *next; };
struct node *front = NULL, *rear = NULL;

void enqueue(int x) {
    struct node *t = malloc(sizeof(struct node));
    if (t == NULL) { printf("Overflow: no memory\n"); return; }
    t-&gt;data = x; t-&gt;next = NULL;
    if (rear == NULL) front = rear = t;  /* queue was empty */
    else { rear-&gt;next = t; rear = t; }
}

int dequeue(void) {
    struct node *t; int x;
    if (front == NULL) { printf("Underflow\n"); return -1; }
    t = front; x = t-&gt;data;
    front = front-&gt;next;
    if (front == NULL) rear = NULL;      /* queue became empty */
    free(t);
    return x;
}

void show(void) {
    struct node *p;
    printf("front -&gt; ");
    for (p = front; p != NULL; p = p-&gt;next) printf("%d -&gt; ", p-&gt;data);
    printf("NULL\n");
}

int main(void) {
    enqueue(5); show(); enqueue(12); show(); enqueue(7); show();
    printf("dequeued %d\n", dequeue()); show();
    enqueue(9); show();
    printf("dequeued %d\n", dequeue()); show();
    printf("dequeued %d\n", dequeue()); show();
    printf("dequeued %d\n", dequeue()); show();
    dequeue();
    return 0;
}</code></pre>
<p>Both operations are $O(1)$: enqueue links after rear, dequeue unlinks at front. The special cases are the empty queue (rear == NULL) in enqueue and the last element leaving (front becomes NULL, so rear must be reset) in dequeue.</p>
<h3>(b) Trace (3 marks)</h3>

<div class="tw"><table><tr><th>Operation</th><th>Returns</th><th class="l">Queue (front ... rear)</th></tr>
<tr><td>enqueue 5</td><td>-</td><td class="l">5</td></tr><tr><td>enqueue 12</td><td>-</td><td class="l">5 12</td></tr><tr><td>enqueue 7</td><td>-</td><td class="l">5 12 7</td></tr>
<tr><td>dequeue</td><td class="b">5</td><td class="l">12 7</td></tr><tr><td>enqueue 9</td><td>-</td><td class="l">12 7 9</td></tr><tr><td>dequeue</td><td class="b">12</td><td class="l">7 9</td></tr>
<tr><td>dequeue</td><td class="b">7</td><td class="l">9</td></tr><tr><td>dequeue</td><td class="b">9</td><td class="l">empty (front = rear = NULL)</td></tr><tr><td>dequeue</td><td class="r">underflow</td><td class="l">empty</td></tr></table></div>
<p>The program output matched this table, ending with "Underflow".</p>
<h3>(c) Advantages (2 marks)</h3>
<ul><li>No fixed capacity: the queue never reports overflow while memory is available, and no space is reserved unused.</li><li>No wrap-round index arithmetic and no "full vs empty" ambiguity: empty is simply front == NULL.</li></ul>
<div class="box tip"><p class="t">Marking scheme</p><p>(a) enqueue 2.5, dequeue 2.5 (empty cases included). (b) 3. (c) 1 each.</p></div>`}
  ],
  init: function (root) {
    function q(x) { return root.querySelector('[data-x=' + x + ']'); }
    function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

    var clock = q('clock'), left = 90 * 60, tid = null;
    function fmt() { var m = Math.floor(left / 60), s = left % 60; clock.textContent = m + ':' + (s < 10 ? '0' : '') + s + (left === 0 ? '  time up' : ''); }
    function tick() { if (left > 0) { left--; fmt(); } if (left === 0 && tid !== null) { clearInterval(tid); tid = null; } }
    if (clock) {
      q('tstart').addEventListener('click', function () { if (tid === null && left > 0) tid = setInterval(tick, 1000); });
      q('tpause').addEventListener('click', function () { if (tid !== null) { clearInterval(tid); tid = null; } });
      q('treset').addEventListener('click', function () { if (tid !== null) { clearInterval(tid); tid = null; } left = 90 * 60; fmt(); });
      fmt();
    }
    var totb = q('tot');
    if (totb) totb.addEventListener('click', function () {
      var ins = root.querySelectorAll('[data-x=mk]'), sum = 0, done = 0, i, v;
      for (i = 0; i < ins.length; i++) { v = parseFloat(ins[i].value); if (!isNaN(v)) { sum += Math.max(0, Math.min(v, parseFloat(ins[i].getAttribute ? (ins[i].getAttribute('max') || 100) : 100))); done++; } }
      var pct = Math.round(sum / 50 * 1000) / 10;
      var band = pct >= 80 ? 'excellent, aim for full marks on traces' : pct >= 60 ? 'good, redo the questions where you lost 3 or more marks' : pct >= 40 ? 'pass level, revise the lessons behind your weakest two answers' : 'below 40%, rework the solved past papers in lesson 2 first';
      q('totout').innerHTML = '<b>' + sum + ' / 50</b> (' + pct + '%) from ' + done + ' marked answers: ' + band + '.';
    });

    var P = { '^': 3, '*': 2, '/': 2, '+': 1, '-': 1 };
    var ib = q('infgo');
    if (ib) ib.addEventListener('click', function () {
      var s = q('inf').value.replace(/\s/g, ''), st = [], out = [], rows = [], i, c, bad = '';
      for (i = 0; i < s.length && !bad; i++) {
        c = s.charAt(i);
        if (/[A-Za-z0-9]/.test(c)) out.push(c);
        else if (c === '(') st.push(c);
        else if (c === ')') {
          while (st.length && st[st.length - 1] !== '(') out.push(st.pop());
          if (!st.length) bad = 'unmatched )'; else st.pop();
        } else if (P[c]) {
          while (st.length && st[st.length - 1] !== '(' && (P[st[st.length - 1]] > P[c] || (P[st[st.length - 1]] === P[c] && c !== '^'))) out.push(st.pop());
          st.push(c);
        } else bad = 'unknown symbol ' + c;
        rows.push('<tr><td>' + esc(c) + '</td><td class="l">' + (esc(st.join(' ')) || 'empty') + '</td><td class="l">' + esc(out.join(' ')) + '</td></tr>');
      }
      while (!bad && st.length) { c = st.pop(); if (c === '(') bad = 'unmatched ('; else out.push(c); }
      if (bad) { q('infout').innerHTML = 'Error: ' + esc(bad); return; }
      rows.push('<tr><td>end</td><td class="l">empty</td><td class="l">' + esc(out.join(' ')) + '</td></tr>');
      q('infout').innerHTML = '<div class="tw"><table><tr><th>Symbol</th><th class="l">Stack</th><th class="l">Output</th></tr>' + rows.join('') + '</table></div><p><b>Postfix:</b> ' + esc(out.join(' ')) + '</p>';
    });
  }
});

COURSE.lessons.push({
  id: "m6-4",
  mod: 6,
  title: "Mock CAT-2 (50 marks): analysis, sorting, hashing, trees and graphs",
  min: 110,
  hy: true,
  html: String.raw`<p class="lead">A full 50-mark, 90-minute paper on Modules 3 and 4: one analysis question, two sorting / hashing traces, an AVL construction and a Dijkstra table. No real CAT-2 paper was supplied, so this follows the style of the real CAT-1 papers (trace everything, draw everything) applied to the CAT-2 syllabus.</p>
<div class="tool"><p class="tt">Exam timer and self-marking sheet <span>90 minutes, 50 marks</span></p><div class="row"><output class="out" data-x="clock">90:00</output><button class="btn p" data-x="tstart">Start</button><button class="btn" data-x="tpause">Pause</button><button class="btn" data-x="treset">Reset</button></div><div class="row"><span>Q1</span><input data-x="mk" type="number" min="0" max="10" step="0.5" style="width:4.2em" placeholder="/10"><span>Q2</span><input data-x="mk" type="number" min="0" max="10" step="0.5" style="width:4.2em" placeholder="/10"><span>Q3</span><input data-x="mk" type="number" min="0" max="10" step="0.5" style="width:4.2em" placeholder="/10"><span>Q4</span><input data-x="mk" type="number" min="0" max="10" step="0.5" style="width:4.2em" placeholder="/10"><span>Q5</span><input data-x="mk" type="number" min="0" max="10" step="0.5" style="width:4.2em" placeholder="/10"><button class="btn p" data-x="tot">Total</button></div><div class="out" data-x="totout">Mark each answer against the model answer, then press Total.</div></div>
<h2>Question paper</h2>
<div class="box"><p class="t">Mock CAT-2: BAITE102 Data Structures and Algorithms</p><p><b>Duration:</b> 90 minutes &nbsp; <b>Maximum marks:</b> 50 &nbsp; <b>Syllabus:</b> Module 3 (analysis, sorting, searching, hashing) and Module 4 (trees, graphs). Answer ALL questions.</p></div>
<div class="tw"><table><tr><th>Q.No</th><th class="l">Question</th><th>Module</th><th>Marks</th></tr><tr><td>1</td><td class="l">(a) Find the time complexity of each fragment, and the exact number of times count++ runs when n = 16: <br>(i) for (i = 1; i &lt;= n; i = i * 2) for (j = 1; j &lt;= i; j++) count++; <br>(ii) for (i = 1; i &lt;= n; i++) for (j = 1; j &lt;= n; j = j + i) count++; <br>(iii) i = n; while (i &gt; 1) { i = i / 2; count++; } &nbsp;(5 marks)<br>(b) Solve (i) $T(n) = 3T(n/4) + n^2$ by the master theorem and (ii) $T(n) = T(n-1) + n$, $T(1) = 1$, by substitution. (5 marks)</td><td>3</td><td>10</td></tr><tr><td>2</td><td class="l">(a) Sort 24, 9, 29, 14, 19, 27, 5, 31 with quick sort, taking the first element of each sub-array as the pivot. Show the i and j movements and swaps for the first partition, and the array after every partition. (7 marks)<br>(b) Write the best-case and worst-case recurrences of quick sort, solve them, and say when the worst case occurs. (3 marks)</td><td>3</td><td>10</td></tr><tr><td>3</td><td class="l">(a) Sort 170, 45, 75, 90, 802, 24, 2, 66 with LSD radix sort, showing the buckets in every pass. (5 marks)<br>(b) Insert the keys 72, 27, 36, 24, 63, 81, 92, 101 into a hash table of size 10 with $h(k) = k \bmod 10$ using (i) linear probing and (ii) quadratic probing. Show the final tables and the probes for each collision. (5 marks)</td><td>3</td><td>10</td></tr><tr><td>4</td><td class="l">Construct an AVL tree by inserting 50, 40, 30, 60, 70, 55, 45, 42, 43 in that order. After each insertion that unbalances the tree, name the rotation (LL, RR, LR or RL) and draw the tree after rebalancing. Give the balance factor of every node in the final tree. (10 marks)</td><td>4</td><td>10</td></tr><tr><td>5</td><td class="l">An undirected weighted graph has edges A-B 4, A-C 2, B-C 1, B-D 5, C-D 8, C-E 10, D-E 2, D-F 6, E-F 3. (a) Find the shortest distances and paths from A to every vertex with Dijkstra's algorithm, showing the distance table after each vertex is selected. (7 marks) (b) Write the adjacency matrix and adjacency list of the graph. (3 marks)</td><td>4</td><td>10</td></tr></table></div>
<h2>Model answers and marking scheme</h2>
<h3>Q1 (10 marks)</h3><details class="ans"><summary>Show model answer</summary><h3>(a) Loop fragments (5 marks)</h3>
<div class="tw"><table><tr><th>Fragment</th><th class="l">Counting</th><th>n = 16</th><th>Order</th></tr>
<tr><td>(i)</td><td class="l">outer i = 1, 2, 4, ..., $2^k \le n$; inner runs i times. Total $1 + 2 + 4 + \ldots + 2^k = 2^{k+1} - 1 &lt; 2n$</td><td>1+2+4+8+16 = <b>31</b></td><td class="g">$\Theta(n)$</td></tr>
<tr><td>(ii)</td><td class="l">for each i the inner loop runs $\lceil n/i \rceil$ times: $\sum_{i=1}^{n} \lceil n/i \rceil \approx n(1 + \frac12 + \ldots + \frac1n) \approx n \ln n$</td><td>16+8+6+4+4+3+3+2+2+2+2+2+2+2+2+1 = <b>61</b></td><td class="y">$\Theta(n \log n)$</td></tr>
<tr><td>(iii)</td><td class="l">i halves each time: 16, 8, 4, 2, 1</td><td><b>4</b></td><td class="b">$\Theta(\log n)$</td></tr></table></div>
<div class="box warn"><p class="t">Trap in (i)</p><p>Two nested loops do not automatically mean $n^2$ or $n \log n$: the inner bound depends on i, and the doubling series adds to less than $2n$.</p></div>
<h3>(b) Recurrences (5 marks)</h3>
<p><b>(i)</b> $a = 3$, $b = 4$, $f(n) = n^2$. $n^{\log_4 3} = n^{0.79}$. $f(n) = \Omega(n^{0.79 + \epsilon})$ (take $\epsilon = 1$). Regularity: $3 f(n/4) = \frac{3}{16} n^2 \le c n^2$ with $c = \frac{3}{16} &lt; 1$. Case 3: $T(n) = \Theta(n^2)$.</p>
<p><b>(ii)</b> $T(n) = T(n-1) + n = T(n-2) + (n-1) + n = \ldots = T(1) + 2 + 3 + \ldots + n = 1 + 2 + \ldots + n = \frac{n(n+1)}{2}$. So $T(n) = \Theta(n^2)$ (check: $T(3) = T(2) + 3 = (1 + 2) + 3 = 6 = \frac{3 \cdot 4}{2}$).</p>
<div class="box tip"><p class="t">Marking scheme</p><p>(a) 1.5 + 2 + 1.5 (order and count each). (b) 2.5 each: identification, case/expansion, answer.</p></div></details><h3>Q2 (10 marks)</h3><details class="ans"><summary>Show model answer</summary><h3>(a) Trace (7 marks)</h3>
<p>Partition rule (class version): pivot = a[low], i = low + 1, j = high. Move i right while a[i] &lt;= pivot; move j left while a[j] &gt; pivot; if i &lt; j swap a[i], a[j] and continue; when they cross, swap a[low] with a[j]. j is the pivot's final position.</p>
<div class="steps">
<div class="st"><b>Partition 1</b>, a[0..7], pivot 24. i moves past 9 and stops at 29 (index 2); j stops at once at 5 (index 6, since 31 &gt; 24 moves it from 7 to 6). i &lt; j: swap 29 and 5.<div class="tw"><table><tr><th>[0]</th><th>[1]</th><th>[2]</th><th>[3]</th><th>[4]</th><th>[5]</th><th>[6]</th><th>[7]</th></tr><tr><td class="">24</td><td class="">9</td><td class="g">5</td><td class="">14</td><td class="">19</td><td class="">27</td><td class="g">29</td><td class="">31</td></tr></table></div></div>
<div class="st">i continues: 14, 19 are &lt;= 24, stops at 27 (index 5). j moves left: 29 &gt; 24, 27 &gt; 24, stops at 19 (index 4). Now i = 5 &gt; j = 4: crossed. Swap pivot a[0] with a[4].<div class="tw"><table><tr><th>[0]</th><th>[1]</th><th>[2]</th><th>[3]</th><th>[4]</th><th>[5]</th><th>[6]</th><th>[7]</th></tr><tr><td class="">19</td><td class="">9</td><td class="">5</td><td class="">14</td><td class="y">24</td><td class="">27</td><td class="">29</td><td class="">31</td></tr></table></div><b>24 is final at index 4.</b></div>
<div class="st"><b>Partition 2</b>, a[0..3] = 19 9 5 14, pivot 19: i runs past 9, 5, 14 and stops at index 4 (i &gt; high); j stops at 14 (index 3). Swap a[0], a[3]: 14 9 5 <b>19</b>.</div>
<div class="st"><b>Partition 3</b>, a[0..2] = 14 9 5, pivot 14: i stops at index 3; j at 5 (index 2). Swap: 5 9 <b>14</b>.</div>
<div class="st"><b>Partition 4</b>, a[0..1] = 5 9, pivot 5: i stops at 9 (index 1); j moves to index 0. Swap a[0] with itself: <b>5</b> 9. Sub-array [1..1] has one element.</div>
<div class="st"><b>Partition 5</b>, a[5..7] = 27 29 31, pivot 27: i stops at 29; j moves to index 5. <b>27</b> stays. <b>Partition 6</b>, a[6..7] = 29 31, pivot 29 stays.</div></div>
<div class="tw"><table><tr><th>Partition</th><th>Range</th><th>Pivot</th><th class="l">Array after it</th><th>Pivot index</th></tr>
<tr><td>1</td><td>0..7</td><td>24</td><td class="l">19 9 5 14 <b>24</b> 27 29 31</td><td>4</td></tr>
<tr><td>2</td><td>0..3</td><td>19</td><td class="l">14 9 5 <b>19</b> 24 27 29 31</td><td>3</td></tr>
<tr><td>3</td><td>0..2</td><td>14</td><td class="l">5 9 <b>14</b> 19 24 27 29 31</td><td>2</td></tr>
<tr><td>4</td><td>0..1</td><td>5</td><td class="l"><b>5</b> 9 14 19 24 27 29 31</td><td>0</td></tr>
<tr><td>5</td><td>5..7</td><td>27</td><td class="l">5 9 14 19 24 <b>27</b> 29 31</td><td>5</td></tr>
<tr><td>6</td><td>6..7</td><td>29</td><td class="l">5 9 14 19 24 27 <b>29</b> 31</td><td>6</td></tr></table></div>
<p class="ans">Sorted: 5 9 14 19 24 27 29 31</p>
<h3>(b) Analysis (3 marks)</h3>
<div class="cards"><div class="card2 green"><b>Best case</b>Pivot lands in the middle every time: $T(n) = 2T(n/2) + cn$, master case 2: $\Theta(n \log n)$.</div>
<div class="card2 red"><b>Worst case</b>Pivot is the smallest or largest each time: $T(n) = T(n-1) + cn = c(n + (n-1) + \ldots) = \Theta(n^2)$. With a first-element pivot this happens for an already sorted or reverse-sorted array.</div></div>
<p>Average case $\Theta(n \log n)$; in-place, not stable.</p>
<div class="box tip"><p class="t">Marking scheme</p><p>(a) first partition with i, j and swaps 3, remaining partitions 3, final array 1. (b) best 1, worst 1, when 1.</p></div></details><h3>Q3 (10 marks)</h3><details class="ans"><summary>Show model answer</summary><h3>(a) Radix sort (5 marks)</h3>
<p>Largest key 802 has 3 digits, so 3 passes: units, tens, hundreds. Each pass distributes the keys into buckets 0 to 9 by that digit, <b>keeping their current order</b> (stable), then collects bucket 0 first.</p>
<div class="tw"><table><tr><th>Bucket</th><th>Pass 1 (units)</th><th>Pass 2 (tens)</th><th>Pass 3 (hundreds)</th></tr>
<tr><td>0</td><td class="b">170, 90</td><td class="b">802, 2</td><td class="b">2, 24, 45, 66, 75, 90</td></tr>
<tr><td>1</td><td></td><td></td><td class="b">170</td></tr>
<tr><td>2</td><td class="b">802, 2</td><td class="b">24</td><td></td></tr>
<tr><td>3</td><td></td><td></td><td></td></tr>
<tr><td>4</td><td class="b">24</td><td class="b">45</td><td></td></tr>
<tr><td>5</td><td class="b">45, 75</td><td></td><td></td></tr>
<tr><td>6</td><td class="b">66</td><td class="b">66</td><td></td></tr>
<tr><td>7</td><td></td><td class="b">170, 75</td><td></td></tr>
<tr><td>8</td><td></td><td></td><td class="b">802</td></tr>
<tr><td>9</td><td></td><td class="b">90</td><td></td></tr>
<tr class="hl"><td>Collected</td><td>170 90 802 2 24 45 75 66</td><td>802 2 24 45 66 170 75 90</td><td>2 24 45 66 75 90 170 802</td></tr></table></div>
<p>Complexity $O(d(n + r))$ with $d = 3$ digits and radix $r = 10$.</p>
<h3>(b) Hashing (5 marks)</h3>
<p>Home slots: 72 to 2, 27 to 7, 36 to 6, 24 to 4, 63 to 3, 81 to 1, 92 to 2 (collision), 101 to 1 (collision).</p>
<div class="tw"><table><tr><th>Key</th><th class="l">Linear probing $(h + i) \bmod 10$</th><th class="l">Quadratic probing $(h + i^2) \bmod 10$</th></tr>
<tr><td>92</td><td class="l">2, 3, 4 occupied, <b>5</b> free (3 collisions)</td><td class="l">2, 3, 6, 1 occupied ($i$ = 0..3), $i = 4$: $(2 + 16) \bmod 10 = $ <b>8</b></td></tr>
<tr><td>101</td><td class="l">1, 2, 3, 4, 5, 6, 7 occupied, <b>8</b> free (7 collisions)</td><td class="l">1, 2 occupied, $i = 2$: $(1 + 4) \bmod 10 = $ <b>5</b></td></tr></table></div>
<div class="tw"><table><tr><th>Index</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th></tr>
<tr><td>Linear</td><td>-</td><td>81</td><td>72</td><td>63</td><td>24</td><td class="y">92</td><td>36</td><td>27</td><td class="y">101</td><td>-</td></tr>
<tr><td>Quadratic</td><td>-</td><td>81</td><td>72</td><td>63</td><td>24</td><td class="g">101</td><td>36</td><td>27</td><td class="g">92</td><td>-</td></tr></table></div>
<p>Linear probing built one long cluster (slots 1 to 8), so 101 needed 8 probes: <b>primary clustering</b>. Quadratic probing jumps 1, 4, 9, 16 away and breaks the cluster (101 needed 3 probes). Note that with a table size that is not prime, quadratic probing is not guaranteed to find a free slot even when one exists.</p>
<div class="box tip"><p class="t">Marking scheme</p><p>(a) 1.5 per pass + 0.5 final. (b) linear table 2, quadratic table 2, comment on clustering 1.</p></div></details><h3>Q4 (10 marks)</h3><details class="ans"><summary>Show model answer</summary><p>Balance factor BF = height(left) - height(right); an AVL tree needs BF in {-1, 0, +1} at every node. After an insertion, walk up from the new node; the first node with |BF| = 2 is rebalanced, and the case is named by the first two steps from it towards the new node.</p>
<div class="tw"><table><tr><th>Insert</th><th class="l">Unbalanced node</th><th>Case</th><th class="l">Fix</th></tr>
<tr><td>50, 40</td><td class="l">none</td><td>-</td><td class="l">-</td></tr>
<tr><td>30</td><td class="l">50 (BF +2), path left-left</td><td class="g">LL</td><td class="l">single right rotation at 50</td></tr>
<tr><td>60</td><td class="l">none</td><td>-</td><td class="l">-</td></tr>
<tr><td>70</td><td class="l">50 (BF -2), path right-right</td><td class="b">RR</td><td class="l">single left rotation at 50</td></tr>
<tr><td>55</td><td class="l">40 (BF -2), path right (60) then left (50)</td><td class="p">RL</td><td class="l">right rotation at 60, then left rotation at 40</td></tr>
<tr><td>45, 42</td><td class="l">none (BF(45) = +1, BF(40) = -1, BF(50) = +1)</td><td>-</td><td class="l">-</td></tr>
<tr><td>43</td><td class="l">45 (BF +2), path left (42) then right (43)</td><td class="y">LR</td><td class="l">left rotation at 42, then right rotation at 45</td></tr></table></div>
<svg viewBox="0 0 349 132" class="fig" role="img" aria-label="After 50, 40, 30 and an LL right rotation at 50: 40 with children 30 and 50" style="max-width:349px"><text x="174" y="16" class="t-mute" font-size="12" text-anchor="middle">Insert 30: BF(50) = +2, LL case, right rotation at 50</text><line x1="174" y1="66" x2="130" y2="90" stroke="currentColor" stroke-width="1"/><line x1="174" y1="66" x2="218" y2="90" stroke="currentColor" stroke-width="1"/><circle cx="130" cy="106" r="16" class="s-blue f-blue" stroke-width="2"/><text x="130" y="110" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">30</text><circle cx="218" cy="106" r="16" class="s-blue f-blue" stroke-width="2"/><text x="218" y="110" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">50</text><circle cx="174" cy="50" r="16" class="s-green f-green" stroke-width="2"/><text x="174" y="54" class="t-green" font-size="12" text-anchor="middle" font-weight="bold">40</text></svg><svg viewBox="0 0 343 188" class="fig" role="img" aria-label="After inserting 60 and 70 and an RR left rotation at 50" style="max-width:343px"><text x="172" y="16" class="t-mute" font-size="12" text-anchor="middle">Insert 70: BF(50) = -2, RR case, left rotation at 50</text><line x1="216" y1="122" x2="172" y2="146" stroke="currentColor" stroke-width="1"/><line x1="216" y1="122" x2="260" y2="146" stroke="currentColor" stroke-width="1"/><line x1="128" y1="66" x2="84" y2="90" stroke="currentColor" stroke-width="1"/><line x1="128" y1="66" x2="216" y2="90" stroke="currentColor" stroke-width="1"/><circle cx="84" cy="106" r="16" class="s-blue f-blue" stroke-width="2"/><text x="84" y="110" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">30</text><circle cx="172" cy="162" r="16" class="s-blue f-blue" stroke-width="2"/><text x="172" y="166" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">50</text><circle cx="260" cy="162" r="16" class="s-blue f-blue" stroke-width="2"/><text x="260" y="166" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">70</text><circle cx="216" cy="106" r="16" class="s-green f-green" stroke-width="2"/><text x="216" y="110" class="t-green" font-size="12" text-anchor="middle" font-weight="bold">60</text><circle cx="128" cy="50" r="16" class="s-blue f-blue" stroke-width="2"/><text x="128" y="54" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">40</text></svg><svg viewBox="0 0 394 188" class="fig" role="img" aria-label="After inserting 55 and an RL double rotation at 40" style="max-width:394px"><text x="197" y="16" class="t-mute" font-size="12" text-anchor="middle">Insert 55: BF(40) = -2, RL case, right at 60 then left at 40</text><line x1="131" y1="122" x2="87" y2="146" stroke="currentColor" stroke-width="1"/><line x1="263" y1="122" x2="219" y2="146" stroke="currentColor" stroke-width="1"/><line x1="263" y1="122" x2="307" y2="146" stroke="currentColor" stroke-width="1"/><line x1="175" y1="66" x2="131" y2="90" stroke="currentColor" stroke-width="1"/><line x1="175" y1="66" x2="263" y2="90" stroke="currentColor" stroke-width="1"/><circle cx="87" cy="162" r="16" class="s-blue f-blue" stroke-width="2"/><text x="87" y="166" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">30</text><circle cx="131" cy="106" r="16" class="s-blue f-blue" stroke-width="2"/><text x="131" y="110" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">40</text><circle cx="219" cy="162" r="16" class="s-blue f-blue" stroke-width="2"/><text x="219" y="166" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">55</text><circle cx="307" cy="162" r="16" class="s-blue f-blue" stroke-width="2"/><text x="307" y="166" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">70</text><circle cx="263" cy="106" r="16" class="s-blue f-blue" stroke-width="2"/><text x="263" y="110" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">60</text><circle cx="175" cy="50" r="16" class="s-green f-green" stroke-width="2"/><text x="175" y="54" class="t-green" font-size="12" text-anchor="middle" font-weight="bold">50</text></svg><svg viewBox="0 0 372 244" class="fig" role="img" aria-label="After inserting 45 and 42: no rotation needed" style="max-width:372px"><text x="186" y="16" class="t-mute" font-size="12" text-anchor="middle">Insert 45, 42: all balance factors within -1..+1</text><line x1="164" y1="178" x2="120" y2="202" stroke="currentColor" stroke-width="1"/><line x1="76" y1="122" x2="32" y2="146" stroke="currentColor" stroke-width="1"/><line x1="76" y1="122" x2="164" y2="146" stroke="currentColor" stroke-width="1"/><line x1="296" y1="122" x2="252" y2="146" stroke="currentColor" stroke-width="1"/><line x1="296" y1="122" x2="340" y2="146" stroke="currentColor" stroke-width="1"/><line x1="208" y1="66" x2="76" y2="90" stroke="currentColor" stroke-width="1"/><line x1="208" y1="66" x2="296" y2="90" stroke="currentColor" stroke-width="1"/><circle cx="32" cy="162" r="16" class="s-blue f-blue" stroke-width="2"/><text x="32" y="166" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">30</text><circle cx="120" cy="218" r="16" class="s-amber f-amber" stroke-width="2"/><text x="120" y="222" class="t-amber" font-size="12" text-anchor="middle" font-weight="bold">42</text><circle cx="164" cy="162" r="16" class="s-blue f-blue" stroke-width="2"/><text x="164" y="166" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">45</text><circle cx="76" cy="106" r="16" class="s-blue f-blue" stroke-width="2"/><text x="76" y="110" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">40</text><circle cx="252" cy="162" r="16" class="s-blue f-blue" stroke-width="2"/><text x="252" y="166" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">55</text><circle cx="340" cy="162" r="16" class="s-blue f-blue" stroke-width="2"/><text x="340" y="166" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">70</text><circle cx="296" cy="106" r="16" class="s-blue f-blue" stroke-width="2"/><text x="296" y="110" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">60</text><circle cx="208" cy="50" r="16" class="s-blue f-blue" stroke-width="2"/><text x="208" y="54" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">50</text></svg><svg viewBox="0 0 416 244" class="fig" role="img" aria-label="Final AVL tree after LR double rotation at 45" style="max-width:416px"><text x="208" y="16" class="t-mute" font-size="12" text-anchor="middle">Insert 43: BF(45) = +2, LR case, left at 42 then right at 45</text><line x1="164" y1="178" x2="120" y2="202" stroke="currentColor" stroke-width="1"/><line x1="164" y1="178" x2="208" y2="202" stroke="currentColor" stroke-width="1"/><line x1="76" y1="122" x2="32" y2="146" stroke="currentColor" stroke-width="1"/><line x1="76" y1="122" x2="164" y2="146" stroke="currentColor" stroke-width="1"/><line x1="340" y1="122" x2="296" y2="146" stroke="currentColor" stroke-width="1"/><line x1="340" y1="122" x2="384" y2="146" stroke="currentColor" stroke-width="1"/><line x1="252" y1="66" x2="76" y2="90" stroke="currentColor" stroke-width="1"/><line x1="252" y1="66" x2="340" y2="90" stroke="currentColor" stroke-width="1"/><circle cx="32" cy="162" r="16" class="s-blue f-blue" stroke-width="2"/><text x="32" y="166" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">30</text><circle cx="120" cy="218" r="16" class="s-blue f-blue" stroke-width="2"/><text x="120" y="222" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">42</text><circle cx="208" cy="218" r="16" class="s-blue f-blue" stroke-width="2"/><text x="208" y="222" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">45</text><circle cx="164" cy="162" r="16" class="s-green f-green" stroke-width="2"/><text x="164" y="166" class="t-green" font-size="12" text-anchor="middle" font-weight="bold">43</text><circle cx="76" cy="106" r="16" class="s-blue f-blue" stroke-width="2"/><text x="76" y="110" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">40</text><circle cx="296" cy="162" r="16" class="s-blue f-blue" stroke-width="2"/><text x="296" y="166" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">55</text><circle cx="384" cy="162" r="16" class="s-blue f-blue" stroke-width="2"/><text x="384" y="166" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">70</text><circle cx="340" cy="106" r="16" class="s-blue f-blue" stroke-width="2"/><text x="340" y="110" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">60</text><circle cx="252" cy="50" r="16" class="s-blue f-blue" stroke-width="2"/><text x="252" y="54" class="t-blue" font-size="12" text-anchor="middle" font-weight="bold">50</text></svg>
<p>Final tree in bracket form: 50(40(30, 43(42, 45)), 60(55, 70)); height 3 (edges on the longest path).</p>
<div class="tw"><table><tr><th>Node</th><th>30</th><th>40</th><th>42</th><th>43</th><th>45</th><th>50</th><th>55</th><th>60</th><th>70</th></tr>
<tr><td>BF</td><td>0</td><td class="y">-1</td><td>0</td><td>0</td><td>0</td><td class="y">+1</td><td>0</td><td>0</td><td>0</td></tr></table></div>
<div class="box tip"><p class="t">Marking scheme</p><p>4 rotations x 2 (case named 1, tree drawn 1), final balance factors 2.</p></div></details><h3>Q5 (10 marks)</h3><details class="ans"><summary>Show model answer</summary><h3>(a) Dijkstra from A (7 marks)</h3>
<p>Start: dist(A) = 0, all others $\infty$. Repeatedly select the unvisited vertex with the smallest distance and relax its edges: if dist(u) + w(u, v) &lt; dist(v), update dist(v) and set prev(v) = u.</p>
<div class="tw"><table><tr><th>Selected</th><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th><th>F</th></tr>
<tr><td>start</td><td>0</td><td>$\infty$</td><td>$\infty$</td><td>$\infty$</td><td>$\infty$</td><td>$\infty$</td></tr>
<tr><td class="y">A (0)</td><td class="g">0</td><td>4 (A)</td><td>2 (A)</td><td>$\infty$</td><td>$\infty$</td><td>$\infty$</td></tr>
<tr><td class="y">C (2)</td><td class="g">0</td><td class="b">3 (C)</td><td class="g">2</td><td>10 (C)</td><td>12 (C)</td><td>$\infty$</td></tr>
<tr><td class="y">B (3)</td><td class="g">0</td><td class="g">3</td><td class="g">2</td><td class="b">8 (B)</td><td>12 (C)</td><td>$\infty$</td></tr>
<tr><td class="y">D (8)</td><td class="g">0</td><td class="g">3</td><td class="g">2</td><td class="g">8</td><td class="b">10 (D)</td><td>14 (D)</td></tr>
<tr><td class="y">E (10)</td><td class="g">0</td><td class="g">3</td><td class="g">2</td><td class="g">8</td><td class="g">10</td><td class="b">13 (E)</td></tr>
<tr><td class="y">F (13)</td><td class="g">0</td><td class="g">3</td><td class="g">2</td><td class="g">8</td><td class="g">10</td><td class="g">13</td></tr></table></div>
<p>(Blue = value just improved; the letter in brackets is prev.)</p>
<svg viewBox="0 0 490 215" class="fig" role="img" aria-label="Weighted graph; shortest-path tree from A in green: A-C 2, C-B 1, B-D 5, D-E 2, E-F 3" style="max-width:490px"><text x="245" y="16" class="t-mute" font-size="12" text-anchor="middle">Edges in green form the shortest-path tree from A</text><line x1="40" y1="110" x2="170" y2="40" stroke="currentColor" stroke-width="1" stroke-dasharray="5 4"/><rect x="95" y="66" width="20" height="16" rx="3" class="f-bg"/><text x="105" y="79" fill="currentColor" font-size="12" text-anchor="middle" font-weight="bold">4</text><line x1="40" y1="110" x2="170" y2="180" class="s-green" stroke-width="3"/><rect x="95" y="136" width="20" height="16" rx="3" class="f-bg"/><text x="105" y="149" class="t-green" font-size="12" text-anchor="middle" font-weight="bold">2</text><line x1="170" y1="40" x2="170" y2="180" class="s-green" stroke-width="3"/><rect x="160" y="101" width="20" height="16" rx="3" class="f-bg"/><text x="170" y="114" class="t-green" font-size="12" text-anchor="middle" font-weight="bold">1</text><line x1="170" y1="40" x2="320" y2="40" class="s-green" stroke-width="3"/><rect x="235" y="31" width="20" height="16" rx="3" class="f-bg"/><text x="245" y="44" class="t-green" font-size="12" text-anchor="middle" font-weight="bold">5</text><line x1="170" y1="180" x2="320" y2="40" stroke="currentColor" stroke-width="1" stroke-dasharray="5 4"/><rect x="235" y="101" width="20" height="16" rx="3" class="f-bg"/><text x="245" y="114" fill="currentColor" font-size="12" text-anchor="middle" font-weight="bold">8</text><line x1="170" y1="180" x2="320" y2="180" stroke="currentColor" stroke-width="1" stroke-dasharray="5 4"/><rect x="235" y="171" width="20" height="16" rx="3" class="f-bg"/><text x="245" y="184" fill="currentColor" font-size="12" text-anchor="middle" font-weight="bold">10</text><line x1="320" y1="40" x2="320" y2="180" class="s-green" stroke-width="3"/><rect x="310" y="101" width="20" height="16" rx="3" class="f-bg"/><text x="320" y="114" class="t-green" font-size="12" text-anchor="middle" font-weight="bold">2</text><line x1="320" y1="40" x2="450" y2="110" stroke="currentColor" stroke-width="1" stroke-dasharray="5 4"/><rect x="375" y="66" width="20" height="16" rx="3" class="f-bg"/><text x="385" y="79" fill="currentColor" font-size="12" text-anchor="middle" font-weight="bold">6</text><line x1="320" y1="180" x2="450" y2="110" class="s-green" stroke-width="3"/><rect x="375" y="136" width="20" height="16" rx="3" class="f-bg"/><text x="385" y="149" class="t-green" font-size="12" text-anchor="middle" font-weight="bold">3</text><circle cx="40" cy="110" r="16" class="s-amber f-amber" stroke-width="2"/><text x="40" y="114" class="t-amber" font-size="13" text-anchor="middle" font-weight="bold">A</text><circle cx="170" cy="40" r="16" class="s-blue f-blue" stroke-width="2"/><text x="170" y="44" class="t-blue" font-size="13" text-anchor="middle" font-weight="bold">B</text><circle cx="170" cy="180" r="16" class="s-blue f-blue" stroke-width="2"/><text x="170" y="184" class="t-blue" font-size="13" text-anchor="middle" font-weight="bold">C</text><circle cx="320" cy="40" r="16" class="s-blue f-blue" stroke-width="2"/><text x="320" y="44" class="t-blue" font-size="13" text-anchor="middle" font-weight="bold">D</text><circle cx="320" cy="180" r="16" class="s-blue f-blue" stroke-width="2"/><text x="320" y="184" class="t-blue" font-size="13" text-anchor="middle" font-weight="bold">E</text><circle cx="450" cy="110" r="16" class="s-blue f-blue" stroke-width="2"/><text x="450" y="114" class="t-blue" font-size="13" text-anchor="middle" font-weight="bold">F</text></svg>
<div class="tw"><table><tr><th>Vertex</th><th>Distance</th><th class="l">Path</th></tr>
<tr><td>B</td><td>3</td><td class="l">A - C - B</td></tr><tr><td>C</td><td>2</td><td class="l">A - C</td></tr><tr><td>D</td><td>8</td><td class="l">A - C - B - D</td></tr><tr><td>E</td><td>10</td><td class="l">A - C - B - D - E</td></tr><tr><td>F</td><td>13</td><td class="l">A - C - B - D - E - F</td></tr></table></div>
<h3>(b) Representations (3 marks)</h3>
<div class="tw"><table><tr><th></th><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th><th>F</th></tr>
<tr><th>A</th><td>0</td><td>4</td><td>2</td><td>0</td><td>0</td><td>0</td></tr>
<tr><th>B</th><td>4</td><td>0</td><td>1</td><td>5</td><td>0</td><td>0</td></tr>
<tr><th>C</th><td>2</td><td>1</td><td>0</td><td>8</td><td>10</td><td>0</td></tr>
<tr><th>D</th><td>0</td><td>5</td><td>8</td><td>0</td><td>2</td><td>6</td></tr>
<tr><th>E</th><td>0</td><td>0</td><td>10</td><td>2</td><td>0</td><td>3</td></tr>
<tr><th>F</th><td>0</td><td>0</td><td>0</td><td>6</td><td>3</td><td>0</td></tr></table></div>
<p>(0 = no edge; the matrix is symmetric because the graph is undirected.) Adjacency list (vertex: neighbour/weight): A: B/4, C/2. B: A/4, C/1, D/5. C: A/2, B/1, D/8, E/10. D: B/5, C/8, E/2, F/6. E: C/10, D/2, F/3. F: D/6, E/3.</p>
<div class="box tip"><p class="t">Marking scheme</p><p>(a) table 5, paths 2. (b) matrix 1.5, list 1.5.</p></div></details>
<h2>Practise more: hash table builder</h2>
<div class="tool"><p class="tt">Open addressing and chaining <span>keys separated by spaces or commas; h(k) = k mod m</span></p>
<div class="row"><input data-x="hk" value="72 27 36 24 63 81 92 101" style="width:16em"><span>m</span><input data-x="hm" type="number" min="2" max="31" value="10" style="width:4em">
<select data-x="hmeth"><option value="lin">linear probing</option><option value="quad">quadratic probing</option><option value="chain">separate chaining</option></select><button class="btn p" data-x="hgo">Build table</button></div>
<div class="out" data-x="hout">Press Build table.</div></div>

<div class="box warn"><p class="t">Common mistakes in this paper</p><ul>
<li>Radix sort: re-ordering keys inside a bucket. Each pass must be stable, or the earlier passes are undone.</li>
<li>Quick sort: forgetting the final swap of the pivot with a[j], or swapping with a[i].</li>
<li>AVL: rotating at the root instead of at the <b>lowest</b> unbalanced node; naming RL as LR.</li>
<li>Dijkstra: updating a vertex that is already selected, or forgetting that B improves from 4 to 3 through C.</li>
<li>Quadratic probing: using $h + 2i$ instead of $h + i^2$.</li></ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">for (i = 1; i &lt;= n; i *= 2) for (j = 1; j &lt;= i; j++)</div><div class="bk">$\Theta(n)$ (31 for n = 16)</div></div>
<div class="flip"><div class="fr">for i, for (j = 1; j &lt;= n; j += i)</div><div class="bk">$\Theta(n \log n)$ (harmonic series)</div></div>
<div class="flip"><div class="fr">$T(n) = T(n-1) + n$</div><div class="bk">$n(n+1)/2 = \Theta(n^2)$</div></div>
<div class="flip"><div class="fr">Quick sort worst case input (first pivot)</div><div class="bk">Already sorted or reverse sorted: $\Theta(n^2)$</div></div>
<div class="flip"><div class="fr">Radix sort cost</div><div class="bk">$O(d(n + r))$, stable passes from the least significant digit</div></div>
<div class="flip"><div class="fr">Primary clustering</div><div class="bk">Linear probing builds long runs of filled slots; quadratic probing reduces it.</div></div>
<div class="flip"><div class="fr">AVL cases</div><div class="bk">LL: right rotation. RR: left rotation. LR: left then right. RL: right then left.</div></div>
<div class="flip"><div class="fr">Dijkstra result from A</div><div class="bk">B 3, C 2, D 8, E 10, F 13</div></div>
</div>
`,
  quiz: [
    {q: "Which sort has $\\Theta(n^2)$ comparisons in every case, even on sorted input?", o: ["Insertion sort", "Selection sort", "Merge sort", "Bubble sort with a swap flag"], a: 1, w: "Selection sort always scans the whole unsorted part: n(n-1)/2 comparisons."},
    {q: "Best-case time of insertion sort is:", o: ["$O(1)$", "$O(n)$", "$O(n \\log n)$", "$O(n^2)$"], a: 1, w: "On sorted input each element is compared once with its left neighbour."},
    {q: "Merge sort recurrence and solution:", o: ["$T(n) = T(n-1) + n$, $\\Theta(n^2)$", "$T(n) = 2T(n/2) + n$, $\\Theta(n \\log n)$", "$T(n) = T(n/2) + 1$, $\\Theta(\\log n)$", "$T(n) = 2T(n/2) + 1$, $\\Theta(n)$"], a: 1, w: "Two halves plus a linear merge: master case 2."},
    {q: "Which of these sorts is stable?", o: ["Quick sort", "Selection sort", "Merge sort", "Heap sort"], a: 2, w: "Merge takes from the left half on ties, so equal keys keep their order."},
    {q: "Binary search on a sorted array of 1000 elements needs at most about:", o: ["10 comparisons", "100 comparisons", "500 comparisons", "1000 comparisons"], a: 0, w: "$\\lceil \\log_2 1001 \\rceil = 10$."},
    {q: "Binary search requires the array to be:", o: ["Sorted", "Stored as a linked list", "Of size a power of 2", "Without duplicates"], a: 0, w: "Halving works only if the order tells which half can contain the key."},
    {q: "h(k) = k mod 7. Where does 50 go first?", o: ["0", "1", "5", "7"], a: 1, w: "50 = 7 x 7 + 1."},
    {q: "Load factor of a hash table with 30 keys and 40 slots:", o: ["0.25", "0.75", "1.33", "10"], a: 1, w: "$\\alpha = n/m = 30/40$."},
    {q: "$f(n) = 3n^2 + 5n + 7$ is:", o: ["$O(n)$", "$\\Theta(n^2)$", "$\\Theta(n^3)$", "$\\Omega(n^3)$"], a: 1, w: "The highest power dominates; constants are dropped."},
    {q: "Inorder traversal of a BST gives keys in:", o: ["Random order", "Ascending order", "Descending order", "Level order"], a: 1, w: "Left subtree < node < right subtree at every node."},
    {q: "Maximum number of nodes in a binary tree of height h (root at height 0):", o: ["$2^h$", "$2^{h+1} - 1$", "$h^2$", "$2h + 1$"], a: 1, w: "Levels 0..h hold 1, 2, 4, ..., $2^h$ nodes."},
    {q: "Inserting 10, 20, 30 into an empty AVL tree triggers:", o: ["LL rotation", "RR rotation (single left rotation)", "LR rotation", "No rotation"], a: 1, w: "Node 10 gets BF -2 with the path right-right."},
    {q: "Dijkstra's algorithm can fail when the graph has:", o: ["Cycles", "Negative edge weights", "More than 10 vertices", "Undirected edges"], a: 1, w: "It assumes a selected vertex's distance can never improve, which negative edges break."},
    {q: "BFS of a graph uses which structure?", o: ["Stack", "Queue", "Priority queue", "Hash table"], a: 1, w: "Vertices are visited level by level in FIFO order; DFS uses a stack."}
  ],
  exam: [
    {q: "Mock CAT-2 Q1. (a) Find the time complexity of each fragment, and the exact number of times count++ runs when n = 16:  (i) for (i = 1; i &lt;= n; i = i * 2) for (j = 1; j &lt;= i; j++) count++;  (ii) for (i = 1; i &lt;= n; i++) for (j = 1; j &lt;= n; j = j + i) count++;  (iii) i = n; while (i &gt; 1) { i = i / 2; count++; } &nbsp;(5 marks) (b) Solve (i) $T(n) = 3T(n/4) + n^2$ by the master theorem and (ii) $T(n) = T(n-1) + n$, $T(1) = 1$, by substitution. (5 marks)", m: 10, ans: String.raw`<h3>(a) Loop fragments (5 marks)</h3>
<div class="tw"><table><tr><th>Fragment</th><th class="l">Counting</th><th>n = 16</th><th>Order</th></tr>
<tr><td>(i)</td><td class="l">outer i = 1, 2, 4, ..., $2^k \le n$; inner runs i times. Total $1 + 2 + 4 + \ldots + 2^k = 2^{k+1} - 1 &lt; 2n$</td><td>1+2+4+8+16 = <b>31</b></td><td class="g">$\Theta(n)$</td></tr>
<tr><td>(ii)</td><td class="l">for each i the inner loop runs $\lceil n/i \rceil$ times: $\sum_{i=1}^{n} \lceil n/i \rceil \approx n(1 + \frac12 + \ldots + \frac1n) \approx n \ln n$</td><td>16+8+6+4+4+3+3+2+2+2+2+2+2+2+2+1 = <b>61</b></td><td class="y">$\Theta(n \log n)$</td></tr>
<tr><td>(iii)</td><td class="l">i halves each time: 16, 8, 4, 2, 1</td><td><b>4</b></td><td class="b">$\Theta(\log n)$</td></tr></table></div>
<div class="box warn"><p class="t">Trap in (i)</p><p>Two nested loops do not automatically mean $n^2$ or $n \log n$: the inner bound depends on i, and the doubling series adds to less than $2n$.</p></div>
<h3>(b) Recurrences (5 marks)</h3>
<p><b>(i)</b> $a = 3$, $b = 4$, $f(n) = n^2$. $n^{\log_4 3} = n^{0.79}$. $f(n) = \Omega(n^{0.79 + \epsilon})$ (take $\epsilon = 1$). Regularity: $3 f(n/4) = \frac{3}{16} n^2 \le c n^2$ with $c = \frac{3}{16} &lt; 1$. Case 3: $T(n) = \Theta(n^2)$.</p>
<p><b>(ii)</b> $T(n) = T(n-1) + n = T(n-2) + (n-1) + n = \ldots = T(1) + 2 + 3 + \ldots + n = 1 + 2 + \ldots + n = \frac{n(n+1)}{2}$. So $T(n) = \Theta(n^2)$ (check: $T(3) = T(2) + 3 = (1 + 2) + 3 = 6 = \frac{3 \cdot 4}{2}$).</p>
<div class="box tip"><p class="t">Marking scheme</p><p>(a) 1.5 + 2 + 1.5 (order and count each). (b) 2.5 each: identification, case/expansion, answer.</p></div>`},
    {q: "Mock CAT-2 Q2. (a) Sort 24, 9, 29, 14, 19, 27, 5, 31 with quick sort, taking the first element of each sub-array as the pivot. Show the i and j movements and swaps for the first partition, and the array after every partition. (7 marks) (b) Write the best-case and worst-case recurrences of quick sort, solve them, and say when the worst case occurs. (3 marks)", m: 10, ans: String.raw`<h3>(a) Trace (7 marks)</h3>
<p>Partition rule (class version): pivot = a[low], i = low + 1, j = high. Move i right while a[i] &lt;= pivot; move j left while a[j] &gt; pivot; if i &lt; j swap a[i], a[j] and continue; when they cross, swap a[low] with a[j]. j is the pivot's final position.</p>
<div class="steps">
<div class="st"><b>Partition 1</b>, a[0..7], pivot 24. i moves past 9 and stops at 29 (index 2); j stops at once at 5 (index 6, since 31 &gt; 24 moves it from 7 to 6). i &lt; j: swap 29 and 5.<div class="tw"><table><tr><th>[0]</th><th>[1]</th><th>[2]</th><th>[3]</th><th>[4]</th><th>[5]</th><th>[6]</th><th>[7]</th></tr><tr><td class="">24</td><td class="">9</td><td class="g">5</td><td class="">14</td><td class="">19</td><td class="">27</td><td class="g">29</td><td class="">31</td></tr></table></div></div>
<div class="st">i continues: 14, 19 are &lt;= 24, stops at 27 (index 5). j moves left: 29 &gt; 24, 27 &gt; 24, stops at 19 (index 4). Now i = 5 &gt; j = 4: crossed. Swap pivot a[0] with a[4].<div class="tw"><table><tr><th>[0]</th><th>[1]</th><th>[2]</th><th>[3]</th><th>[4]</th><th>[5]</th><th>[6]</th><th>[7]</th></tr><tr><td class="">19</td><td class="">9</td><td class="">5</td><td class="">14</td><td class="y">24</td><td class="">27</td><td class="">29</td><td class="">31</td></tr></table></div><b>24 is final at index 4.</b></div>
<div class="st"><b>Partition 2</b>, a[0..3] = 19 9 5 14, pivot 19: i runs past 9, 5, 14 and stops at index 4 (i &gt; high); j stops at 14 (index 3). Swap a[0], a[3]: 14 9 5 <b>19</b>.</div>
<div class="st"><b>Partition 3</b>, a[0..2] = 14 9 5, pivot 14: i stops at index 3; j at 5 (index 2). Swap: 5 9 <b>14</b>.</div>
<div class="st"><b>Partition 4</b>, a[0..1] = 5 9, pivot 5: i stops at 9 (index 1); j moves to index 0. Swap a[0] with itself: <b>5</b> 9. Sub-array [1..1] has one element.</div>
<div class="st"><b>Partition 5</b>, a[5..7] = 27 29 31, pivot 27: i stops at 29; j moves to index 5. <b>27</b> stays. <b>Partition 6</b>, a[6..7] = 29 31, pivot 29 stays.</div></div>
<div class="tw"><table><tr><th>Partition</th><th>Range</th><th>Pivot</th><th class="l">Array after it</th><th>Pivot index</th></tr>
<tr><td>1</td><td>0..7</td><td>24</td><td class="l">19 9 5 14 <b>24</b> 27 29 31</td><td>4</td></tr>
<tr><td>2</td><td>0..3</td><td>19</td><td class="l">14 9 5 <b>19</b> 24 27 29 31</td><td>3</td></tr>
<tr><td>3</td><td>0..2</td><td>14</td><td class="l">5 9 <b>14</b> 19 24 27 29 31</td><td>2</td></tr>
<tr><td>4</td><td>0..1</td><td>5</td><td class="l"><b>5</b> 9 14 19 24 27 29 31</td><td>0</td></tr>
<tr><td>5</td><td>5..7</td><td>27</td><td class="l">5 9 14 19 24 <b>27</b> 29 31</td><td>5</td></tr>
<tr><td>6</td><td>6..7</td><td>29</td><td class="l">5 9 14 19 24 27 <b>29</b> 31</td><td>6</td></tr></table></div>
<p class="ans">Sorted: 5 9 14 19 24 27 29 31</p>
<h3>(b) Analysis (3 marks)</h3>
<div class="cards"><div class="card2 green"><b>Best case</b>Pivot lands in the middle every time: $T(n) = 2T(n/2) + cn$, master case 2: $\Theta(n \log n)$.</div>
<div class="card2 red"><b>Worst case</b>Pivot is the smallest or largest each time: $T(n) = T(n-1) + cn = c(n + (n-1) + \ldots) = \Theta(n^2)$. With a first-element pivot this happens for an already sorted or reverse-sorted array.</div></div>
<p>Average case $\Theta(n \log n)$; in-place, not stable.</p>
<div class="box tip"><p class="t">Marking scheme</p><p>(a) first partition with i, j and swaps 3, remaining partitions 3, final array 1. (b) best 1, worst 1, when 1.</p></div>`},
    {q: "Mock CAT-2 Q3. (a) Sort 170, 45, 75, 90, 802, 24, 2, 66 with LSD radix sort, showing the buckets in every pass. (5 marks) (b) Insert the keys 72, 27, 36, 24, 63, 81, 92, 101 into a hash table of size 10 with $h(k) = k \\bmod 10$ using (i) linear probing and (ii) quadratic probing. Show the final tables and the probes for each collision. (5 marks)", m: 10, ans: String.raw`<h3>(a) Radix sort (5 marks)</h3>
<p>Largest key 802 has 3 digits, so 3 passes: units, tens, hundreds. Each pass distributes the keys into buckets 0 to 9 by that digit, <b>keeping their current order</b> (stable), then collects bucket 0 first.</p>
<div class="tw"><table><tr><th>Bucket</th><th>Pass 1 (units)</th><th>Pass 2 (tens)</th><th>Pass 3 (hundreds)</th></tr>
<tr><td>0</td><td class="b">170, 90</td><td class="b">802, 2</td><td class="b">2, 24, 45, 66, 75, 90</td></tr>
<tr><td>1</td><td></td><td></td><td class="b">170</td></tr>
<tr><td>2</td><td class="b">802, 2</td><td class="b">24</td><td></td></tr>
<tr><td>3</td><td></td><td></td><td></td></tr>
<tr><td>4</td><td class="b">24</td><td class="b">45</td><td></td></tr>
<tr><td>5</td><td class="b">45, 75</td><td></td><td></td></tr>
<tr><td>6</td><td class="b">66</td><td class="b">66</td><td></td></tr>
<tr><td>7</td><td></td><td class="b">170, 75</td><td></td></tr>
<tr><td>8</td><td></td><td></td><td class="b">802</td></tr>
<tr><td>9</td><td></td><td class="b">90</td><td></td></tr>
<tr class="hl"><td>Collected</td><td>170 90 802 2 24 45 75 66</td><td>802 2 24 45 66 170 75 90</td><td>2 24 45 66 75 90 170 802</td></tr></table></div>
<p>Complexity $O(d(n + r))$ with $d = 3$ digits and radix $r = 10$.</p>
<h3>(b) Hashing (5 marks)</h3>
<p>Home slots: 72 to 2, 27 to 7, 36 to 6, 24 to 4, 63 to 3, 81 to 1, 92 to 2 (collision), 101 to 1 (collision).</p>
<div class="tw"><table><tr><th>Key</th><th class="l">Linear probing $(h + i) \bmod 10$</th><th class="l">Quadratic probing $(h + i^2) \bmod 10$</th></tr>
<tr><td>92</td><td class="l">2, 3, 4 occupied, <b>5</b> free (3 collisions)</td><td class="l">2, 3, 6, 1 occupied ($i$ = 0..3), $i = 4$: $(2 + 16) \bmod 10 = $ <b>8</b></td></tr>
<tr><td>101</td><td class="l">1, 2, 3, 4, 5, 6, 7 occupied, <b>8</b> free (7 collisions)</td><td class="l">1, 2 occupied, $i = 2$: $(1 + 4) \bmod 10 = $ <b>5</b></td></tr></table></div>
<div class="tw"><table><tr><th>Index</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th></tr>
<tr><td>Linear</td><td>-</td><td>81</td><td>72</td><td>63</td><td>24</td><td class="y">92</td><td>36</td><td>27</td><td class="y">101</td><td>-</td></tr>
<tr><td>Quadratic</td><td>-</td><td>81</td><td>72</td><td>63</td><td>24</td><td class="g">101</td><td>36</td><td>27</td><td class="g">92</td><td>-</td></tr></table></div>
<p>Linear probing built one long cluster (slots 1 to 8), so 101 needed 8 probes: <b>primary clustering</b>. Quadratic probing jumps 1, 4, 9, 16 away and breaks the cluster (101 needed 3 probes). Note that with a table size that is not prime, quadratic probing is not guaranteed to find a free slot even when one exists.</p>
<div class="box tip"><p class="t">Marking scheme</p><p>(a) 1.5 per pass + 0.5 final. (b) linear table 2, quadratic table 2, comment on clustering 1.</p></div>`},
    {q: "Mock CAT-2 Q4. Construct an AVL tree by inserting 50, 40, 30, 60, 70, 55, 45, 42, 43 in that order. After each insertion that unbalances the tree, name the rotation (LL, RR, LR or RL) and draw the tree after rebalancing. Give the balance factor of every node in the final tree. (10 marks)", m: 10, ans: String.raw`<p>Balance factor BF = height(left) - height(right); an AVL tree needs BF in {-1, 0, +1} at every node. After an insertion, walk up from the new node; the first node with |BF| = 2 is rebalanced, and the case is named by the first two steps from it towards the new node.</p>
<div class="tw"><table><tr><th>Insert</th><th class="l">Unbalanced node</th><th>Case</th><th class="l">Fix</th></tr>
<tr><td>50, 40</td><td class="l">none</td><td>-</td><td class="l">-</td></tr>
<tr><td>30</td><td class="l">50 (BF +2), path left-left</td><td class="g">LL</td><td class="l">single right rotation at 50</td></tr>
<tr><td>60</td><td class="l">none</td><td>-</td><td class="l">-</td></tr>
<tr><td>70</td><td class="l">50 (BF -2), path right-right</td><td class="b">RR</td><td class="l">single left rotation at 50</td></tr>
<tr><td>55</td><td class="l">40 (BF -2), path right (60) then left (50)</td><td class="p">RL</td><td class="l">right rotation at 60, then left rotation at 40</td></tr>
<tr><td>45, 42</td><td class="l">none (BF(45) = +1, BF(40) = -1, BF(50) = +1)</td><td>-</td><td class="l">-</td></tr>
<tr><td>43</td><td class="l">45 (BF +2), path left (42) then right (43)</td><td class="y">LR</td><td class="l">left rotation at 42, then right rotation at 45</td></tr></table></div>

<p>Final tree in bracket form: 50(40(30, 43(42, 45)), 60(55, 70)); height 3 (edges on the longest path).</p>
<div class="tw"><table><tr><th>Node</th><th>30</th><th>40</th><th>42</th><th>43</th><th>45</th><th>50</th><th>55</th><th>60</th><th>70</th></tr>
<tr><td>BF</td><td>0</td><td class="y">-1</td><td>0</td><td>0</td><td>0</td><td class="y">+1</td><td>0</td><td>0</td><td>0</td></tr></table></div>
<div class="box tip"><p class="t">Marking scheme</p><p>4 rotations x 2 (case named 1, tree drawn 1), final balance factors 2.</p></div>`},
    {q: "Mock CAT-2 Q5. An undirected weighted graph has edges A-B 4, A-C 2, B-C 1, B-D 5, C-D 8, C-E 10, D-E 2, D-F 6, E-F 3. (a) Find the shortest distances and paths from A to every vertex with Dijkstra's algorithm, showing the distance table after each vertex is selected. (7 marks) (b) Write the adjacency matrix and adjacency list of the graph. (3 marks)", m: 10, ans: String.raw`<h3>(a) Dijkstra from A (7 marks)</h3>
<p>Start: dist(A) = 0, all others $\infty$. Repeatedly select the unvisited vertex with the smallest distance and relax its edges: if dist(u) + w(u, v) &lt; dist(v), update dist(v) and set prev(v) = u.</p>
<div class="tw"><table><tr><th>Selected</th><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th><th>F</th></tr>
<tr><td>start</td><td>0</td><td>$\infty$</td><td>$\infty$</td><td>$\infty$</td><td>$\infty$</td><td>$\infty$</td></tr>
<tr><td class="y">A (0)</td><td class="g">0</td><td>4 (A)</td><td>2 (A)</td><td>$\infty$</td><td>$\infty$</td><td>$\infty$</td></tr>
<tr><td class="y">C (2)</td><td class="g">0</td><td class="b">3 (C)</td><td class="g">2</td><td>10 (C)</td><td>12 (C)</td><td>$\infty$</td></tr>
<tr><td class="y">B (3)</td><td class="g">0</td><td class="g">3</td><td class="g">2</td><td class="b">8 (B)</td><td>12 (C)</td><td>$\infty$</td></tr>
<tr><td class="y">D (8)</td><td class="g">0</td><td class="g">3</td><td class="g">2</td><td class="g">8</td><td class="b">10 (D)</td><td>14 (D)</td></tr>
<tr><td class="y">E (10)</td><td class="g">0</td><td class="g">3</td><td class="g">2</td><td class="g">8</td><td class="g">10</td><td class="b">13 (E)</td></tr>
<tr><td class="y">F (13)</td><td class="g">0</td><td class="g">3</td><td class="g">2</td><td class="g">8</td><td class="g">10</td><td class="g">13</td></tr></table></div>
<p>(Blue = value just improved; the letter in brackets is prev.)</p>

<div class="tw"><table><tr><th>Vertex</th><th>Distance</th><th class="l">Path</th></tr>
<tr><td>B</td><td>3</td><td class="l">A - C - B</td></tr><tr><td>C</td><td>2</td><td class="l">A - C</td></tr><tr><td>D</td><td>8</td><td class="l">A - C - B - D</td></tr><tr><td>E</td><td>10</td><td class="l">A - C - B - D - E</td></tr><tr><td>F</td><td>13</td><td class="l">A - C - B - D - E - F</td></tr></table></div>
<h3>(b) Representations (3 marks)</h3>
<div class="tw"><table><tr><th></th><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th><th>F</th></tr>
<tr><th>A</th><td>0</td><td>4</td><td>2</td><td>0</td><td>0</td><td>0</td></tr>
<tr><th>B</th><td>4</td><td>0</td><td>1</td><td>5</td><td>0</td><td>0</td></tr>
<tr><th>C</th><td>2</td><td>1</td><td>0</td><td>8</td><td>10</td><td>0</td></tr>
<tr><th>D</th><td>0</td><td>5</td><td>8</td><td>0</td><td>2</td><td>6</td></tr>
<tr><th>E</th><td>0</td><td>0</td><td>10</td><td>2</td><td>0</td><td>3</td></tr>
<tr><th>F</th><td>0</td><td>0</td><td>0</td><td>6</td><td>3</td><td>0</td></tr></table></div>
<p>(0 = no edge; the matrix is symmetric because the graph is undirected.) Adjacency list (vertex: neighbour/weight): A: B/4, C/2. B: A/4, C/1, D/5. C: A/2, B/1, D/8, E/10. D: B/5, C/8, E/2, F/6. E: C/10, D/2, F/3. F: D/6, E/3.</p>
<div class="box tip"><p class="t">Marking scheme</p><p>(a) table 5, paths 2. (b) matrix 1.5, list 1.5.</p></div>`}
  ],
  init: function (root) {
    function q(x) { return root.querySelector('[data-x=' + x + ']'); }
    function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

    var clock = q('clock'), left = 90 * 60, tid = null;
    function fmt() { var m = Math.floor(left / 60), s = left % 60; clock.textContent = m + ':' + (s < 10 ? '0' : '') + s + (left === 0 ? '  time up' : ''); }
    function tick() { if (left > 0) { left--; fmt(); } if (left === 0 && tid !== null) { clearInterval(tid); tid = null; } }
    if (clock) {
      q('tstart').addEventListener('click', function () { if (tid === null && left > 0) tid = setInterval(tick, 1000); });
      q('tpause').addEventListener('click', function () { if (tid !== null) { clearInterval(tid); tid = null; } });
      q('treset').addEventListener('click', function () { if (tid !== null) { clearInterval(tid); tid = null; } left = 90 * 60; fmt(); });
      fmt();
    }
    var totb = q('tot');
    if (totb) totb.addEventListener('click', function () {
      var ins = root.querySelectorAll('[data-x=mk]'), sum = 0, done = 0, i, v;
      for (i = 0; i < ins.length; i++) { v = parseFloat(ins[i].value); if (!isNaN(v)) { sum += Math.max(0, Math.min(v, parseFloat(ins[i].getAttribute ? (ins[i].getAttribute('max') || 100) : 100))); done++; } }
      var pct = Math.round(sum / 50 * 1000) / 10;
      var band = pct >= 80 ? 'excellent, aim for full marks on traces' : pct >= 60 ? 'good, redo the questions where you lost 3 or more marks' : pct >= 40 ? 'pass level, revise the lessons behind your weakest two answers' : 'below 40%, rework the solved past papers in lesson 2 first';
      q('totout').innerHTML = '<b>' + sum + ' / 50</b> (' + pct + '%) from ' + done + ' marked answers: ' + band + '.';
    });

    var hb = q('hgo');
    if (hb) hb.addEventListener('click', function () {
      var ks = q('hk').value.split(/[\s,]+/).filter(function (x) { return x !== ''; }).map(Number);
      var m = parseInt(q('hm').value, 10), meth = q('hmeth').value, i, j, k, h, t = [], notes = [], placed;
      if (!(m >= 2 && m <= 31)) { q('hout').innerHTML = 'Choose m between 2 and 31.'; return; }
      for (i = 0; i < ks.length; i++) if (isNaN(ks[i]) || ks[i] < 0 || Math.floor(ks[i]) !== ks[i]) { q('hout').innerHTML = 'Keys must be whole numbers 0 or more.'; return; }
      for (i = 0; i < m; i++) t.push(meth === 'chain' ? [] : null);
      for (i = 0; i < ks.length; i++) {
        k = ks[i]; h = k % m;
        if (meth === 'chain') { t[h].push(k); continue; }
        placed = false;
        for (j = 0; j < m; j++) {
          var s = meth === 'lin' ? (h + j) % m : (h + j * j) % m;
          if (t[s] === null) { t[s] = k; placed = true; if (j > 0) notes.push(k + ': home ' + h + ', placed at ' + s + ' after ' + j + ' collision' + (j > 1 ? 's' : '')); break; }
        }
        if (!placed) notes.push(k + ': NO free slot found by the probe sequence (table full or quadratic probing cycle)');
      }
      var html = '<div class="tw"><table><tr><th>Index</th><th class="l">Contents</th></tr>';
      for (i = 0; i < m; i++) html += '<tr><td>' + i + '</td><td class="l">' + (meth === 'chain' ? (t[i].length ? esc(t[i].join(' -> ')) : '-') : (t[i] === null ? '-' : t[i])) + '</td></tr>';
      html += '</table></div>';
      if (notes.length) html += '<p>' + esc(notes.join('; ')) + '</p>';
      html += '<p>Load factor = ' + ks.length + ' / ' + m + ' = ' + (Math.round(ks.length / m * 100) / 100) + '</p>';
      q('hout').innerHTML = html;
    });
  }
});
