COURSE.lessons.push({
  id: 'm1-8',
  mod: 1,
  title: 'Queue ADT and its array implementation (linear queue)',
  min: 40,
  hy: true,
  html: String.raw`
<p class="lead">A queue is the "waiting line" data structure: items join at one end (the rear) and leave from the other (the front), so the first item in is the first item out. With two index variables, FRONT and REAR, a plain array becomes a queue in which every operation takes constant time.</p>

<h2>1. What is a queue?</h2>
<div class="box def"><p class="t">Definition (your class slides)</p>
<p>A <b>queue</b> is an ordered group of homogeneous items. It has two ends: elements are <b>added at one end</b> (the <b>rear</b>) and <b>removed from the other end</b> (the <b>front</b>). The element added first is also removed first: <b>FIFO</b> (First In, First Out).</p></div>
<p>Everyday pictures: people in a ticket line, cars at a toll gate, documents sent to one printer. Nobody joins in the middle and nobody leaves from the middle. Inserting is called <b>enqueue</b> and deleting is called <b>dequeue</b> (slide 6).</p>

<svg viewBox="0 0 600 170" class="fig" role="img" aria-label="Queue: elements A B C D between front on the left and rear on the right; dequeue leaves from the front, enqueue joins at the rear">
<g font-size="12">
<rect x="150" y="60" width="70" height="40" rx="6" class="s-green f-green" stroke-width="2"/><text x="185" y="85" text-anchor="middle" class="t-green">A</text>
<rect x="220" y="60" width="70" height="40" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="255" y="85" text-anchor="middle" class="t-blue">B</text>
<rect x="290" y="60" width="70" height="40" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="325" y="85" text-anchor="middle" class="t-blue">C</text>
<rect x="360" y="60" width="70" height="40" rx="6" class="s-amber f-amber" stroke-width="2"/><text x="395" y="85" text-anchor="middle" class="t-amber">D</text>
<text x="185" y="125" text-anchor="middle" class="t-green">FRONT (oldest)</text>
<text x="395" y="125" text-anchor="middle" class="t-amber">REAR (newest)</text>
<line x1="145" y1="80" x2="70" y2="80" class="s-red" stroke-width="2"/><polygon points="72,74 60,80 72,86" class="d-red"/>
<text x="90" y="55" text-anchor="middle" class="t-red">dequeue</text><text x="90" y="105" text-anchor="middle" class="t-red">(delete)</text>
<rect x="510" y="60" width="60" height="40" rx="6" class="s-purple f-purple" stroke-width="2" stroke-dasharray="5 3"/><text x="540" y="85" text-anchor="middle" class="t-purple">E</text>
<line x1="505" y1="80" x2="445" y2="80" class="s-purple" stroke-width="2"/><polygon points="447,74 435,80 447,86" class="d-purple"/>
<text x="475" y="55" text-anchor="middle" class="t-purple">enqueue</text><text x="475" y="105" text-anchor="middle" class="t-purple">(insert)</text>
<text x="300" y="30" text-anchor="middle" class="t-mute">A was added first, so A leaves first (FIFO)</text>
<text x="300" y="155" text-anchor="middle" class="t-mute">insertions only at the rear, deletions only at the front</text>
</g></svg>

<div class="cards">
<div class="card2 blue"><b>Stack (lessons 2 to 7)</b>One open end, the top. Push and pop both at the top. LIFO: the newest item leaves first. One index: top.</div>
<div class="card2 green"><b>Queue (this lesson)</b>Two ends. Insert at the rear, delete at the front. FIFO: the oldest item leaves first. Two indexes: FRONT and REAR.</div>
</div>

<h2>2. The queue ADT</h2>
<p>An abstract data type says <i>what</i> the operations do, not how they are stored. The queue ADT has these operations:</p>
<div class="tw"><table>
<tr><th class="l">Operation</th><th class="l">What it does</th><th class="l">Error case</th><th>Time</th></tr>
<tr><td class="l"><b>ENQUEUE(x)</b></td><td class="l">insert x at the rear</td><td class="l r">overflow if the array is full</td><td>O(1)</td></tr>
<tr><td class="l"><b>DEQUEUE()</b></td><td class="l">remove and return the front item</td><td class="l r">underflow if the queue is empty</td><td>O(1)</td></tr>
<tr><td class="l">PEEK() / FRONT()</td><td class="l">return the front item without removing it</td><td class="l y">empty queue: no value</td><td>O(1)</td></tr>
<tr><td class="l">isEmpty() / isFull()</td><td class="l">test the two error conditions</td><td class="l">none</td><td>O(1)</td></tr>
<tr><td class="l">size()</td><td class="l">number of items</td><td class="l">none</td><td>O(1)</td></tr>
<tr><td class="l">DISPLAY</td><td class="l">print items from front to rear</td><td class="l">empty queue</td><td>O(n)</td></tr>
</table></div>
<p>As with the stack, underflow is an error of the ADT itself (you cannot remove from nothing), while overflow is only a limit of the fixed-size array; a linked queue (Module 2) never fills up.</p>

<h2>3. Array representation: FRONT and REAR</h2>
<p>From your slides: a queue is easily represented with a linear array. Every queue has two variables: <b>FRONT</b>, the position from which deletions are done, and <b>REAR</b>, the position at which insertions are done. An empty queue has <b>FRONT = REAR = −1</b>.</p>

<svg viewBox="0 0 640 300" class="fig" role="img" aria-label="Slide example: queue 12 9 7 18 14 36 with FRONT 0 REAR 5; after enqueue 45 REAR is 6; after a dequeue FRONT is 1">
<g font-size="12">
<text x="10" y="20" class="t-acc">(a) FRONT = 0, REAR = 5</text>
<g>
<rect x="60" y="30" width="56" height="32" class="s-green f-green" stroke-width="2"/><text x="88" y="51" text-anchor="middle" class="t-green">12</text>
<rect x="116" y="30" width="56" height="32" class="s-blue f-blue" stroke-width="2"/><text x="144" y="51" text-anchor="middle" class="t-blue">9</text>
<rect x="172" y="30" width="56" height="32" class="s-blue f-blue" stroke-width="2"/><text x="200" y="51" text-anchor="middle" class="t-blue">7</text>
<rect x="228" y="30" width="56" height="32" class="s-blue f-blue" stroke-width="2"/><text x="256" y="51" text-anchor="middle" class="t-blue">18</text>
<rect x="284" y="30" width="56" height="32" class="s-blue f-blue" stroke-width="2"/><text x="312" y="51" text-anchor="middle" class="t-blue">14</text>
<rect x="340" y="30" width="56" height="32" class="s-amber f-amber" stroke-width="2"/><text x="368" y="51" text-anchor="middle" class="t-amber">36</text>
<rect x="396" y="30" width="56" height="32" class="s-gray f-bg" stroke-width="2"/>
<rect x="452" y="30" width="56" height="32" class="s-gray f-bg" stroke-width="2"/>
<rect x="508" y="30" width="56" height="32" class="s-gray f-bg" stroke-width="2"/>
<rect x="564" y="30" width="56" height="32" class="s-gray f-bg" stroke-width="2"/>
<text x="88" y="78" text-anchor="middle" class="t-green">F</text><text x="368" y="78" text-anchor="middle" class="t-amber">R</text>
</g>
<text x="10" y="110" class="t-acc">(b) enqueue 45: REAR = REAR + 1 = 6, Q[6] = 45</text>
<g>
<rect x="60" y="120" width="56" height="32" class="s-green f-green" stroke-width="2"/><text x="88" y="141" text-anchor="middle" class="t-green">12</text>
<rect x="116" y="120" width="56" height="32" class="s-blue f-blue" stroke-width="2"/><text x="144" y="141" text-anchor="middle" class="t-blue">9</text>
<rect x="172" y="120" width="56" height="32" class="s-blue f-blue" stroke-width="2"/><text x="200" y="141" text-anchor="middle" class="t-blue">7</text>
<rect x="228" y="120" width="56" height="32" class="s-blue f-blue" stroke-width="2"/><text x="256" y="141" text-anchor="middle" class="t-blue">18</text>
<rect x="284" y="120" width="56" height="32" class="s-blue f-blue" stroke-width="2"/><text x="312" y="141" text-anchor="middle" class="t-blue">14</text>
<rect x="340" y="120" width="56" height="32" class="s-blue f-blue" stroke-width="2"/><text x="368" y="141" text-anchor="middle" class="t-blue">36</text>
<rect x="396" y="120" width="56" height="32" class="s-amber f-amber" stroke-width="2"/><text x="424" y="141" text-anchor="middle" class="t-amber">45</text>
<rect x="452" y="120" width="56" height="32" class="s-gray f-bg" stroke-width="2"/>
<rect x="508" y="120" width="56" height="32" class="s-gray f-bg" stroke-width="2"/>
<rect x="564" y="120" width="56" height="32" class="s-gray f-bg" stroke-width="2"/>
<text x="88" y="168" text-anchor="middle" class="t-green">F</text><text x="424" y="168" text-anchor="middle" class="t-amber">R</text>
</g>
<text x="10" y="200" class="t-acc">(c) dequeue: 12 is deleted, FRONT = FRONT + 1 = 1</text>
<g>
<rect x="60" y="210" width="56" height="32" class="s-red f-red" stroke-width="2" stroke-dasharray="4 3"/><text x="88" y="231" text-anchor="middle" class="t-red">12</text>
<rect x="116" y="210" width="56" height="32" class="s-green f-green" stroke-width="2"/><text x="144" y="231" text-anchor="middle" class="t-green">9</text>
<rect x="172" y="210" width="56" height="32" class="s-blue f-blue" stroke-width="2"/><text x="200" y="231" text-anchor="middle" class="t-blue">7</text>
<rect x="228" y="210" width="56" height="32" class="s-blue f-blue" stroke-width="2"/><text x="256" y="231" text-anchor="middle" class="t-blue">18</text>
<rect x="284" y="210" width="56" height="32" class="s-blue f-blue" stroke-width="2"/><text x="312" y="231" text-anchor="middle" class="t-blue">14</text>
<rect x="340" y="210" width="56" height="32" class="s-blue f-blue" stroke-width="2"/><text x="368" y="231" text-anchor="middle" class="t-blue">36</text>
<rect x="396" y="210" width="56" height="32" class="s-amber f-amber" stroke-width="2"/><text x="424" y="231" text-anchor="middle" class="t-amber">45</text>
<rect x="452" y="210" width="56" height="32" class="s-gray f-bg" stroke-width="2"/>
<rect x="508" y="210" width="56" height="32" class="s-gray f-bg" stroke-width="2"/>
<rect x="564" y="210" width="56" height="32" class="s-gray f-bg" stroke-width="2"/>
<text x="144" y="258" text-anchor="middle" class="t-green">F</text><text x="424" y="258" text-anchor="middle" class="t-amber">R</text>
<text x="88" y="258" text-anchor="middle" class="t-red">gone</text>
</g>
<g class="t-mute" font-size="11"><text x="88" y="285" text-anchor="middle">0</text><text x="144" y="285" text-anchor="middle">1</text><text x="200" y="285" text-anchor="middle">2</text><text x="256" y="285" text-anchor="middle">3</text><text x="312" y="285" text-anchor="middle">4</text><text x="368" y="285" text-anchor="middle">5</text><text x="424" y="285" text-anchor="middle">6</text><text x="480" y="285" text-anchor="middle">7</text><text x="536" y="285" text-anchor="middle">8</text><text x="592" y="285" text-anchor="middle">9</text><text x="30" y="285">index</text></g>
</g></svg>

<div class="box formula"><p class="t">Conditions to memorise (linear array queue, size MAX)</p>
<ul>
<li>Create: <b>FRONT = REAR = −1</b>.</li>
<li>Overflow (full): <b>REAR = MAX − 1</b> (indexes run 0 to MAX − 1, so "MAX − 1" not "MAX").</li>
<li>Underflow (empty): <b>FRONT = −1</b> or <b>FRONT &gt; REAR</b>.</li>
<li>First insertion: set FRONT = REAR = 0. Later insertions: REAR = REAR + 1, then store.</li>
<li>Deletion: read QUEUE[FRONT], then FRONT = FRONT + 1.</li>
<li>Number of items (when not empty) = <b>REAR − FRONT + 1</b>. The queue is QUEUE[FRONT..REAR].</li>
</ul></div>

<h2>4. Algorithms (your slides, slide 6)</h2>
<div class="cards">
<div class="card2 green"><b>ENQUEUE (insert an element)</b>Step 1: IF REAR = MAX − 1, write "OVERFLOW", go to Step 4.<br>Step 2: IF FRONT = −1 and REAR = −1, SET FRONT = REAR = 0; ELSE SET REAR = REAR + 1.<br>Step 3: SET QUEUE[REAR] = VAL.<br>Step 4: EXIT.</div>
<div class="card2 red"><b>DEQUEUE (delete an element)</b>Step 1: IF FRONT = −1 OR FRONT &gt; REAR, write "UNDERFLOW", go to Step 2;<br>ELSE SET VAL = QUEUE[FRONT], SET FRONT = FRONT + 1.<br>Step 2: EXIT.</div>
</div>
<p>Why two different tests for "empty"? At the start nothing has been inserted, so FRONT = −1. Later, if every inserted item has been deleted, FRONT has moved one past REAR (for example FRONT = 3, REAR = 2). Both mean "no items", so the slide's underflow test checks both.</p>

<h2>5. C implementation (tested with gcc)</h2>
<pre><code>#include &lt;stdio.h&gt;
#define MAX 10
int queue[MAX];
int front = -1, rear = -1;

void enqueue(int val) {
    if (rear == MAX - 1) { printf("OVERFLOW\n"); return; }
    if (front == -1 &amp;&amp; rear == -1) front = rear = 0;   /* first element */
    else rear = rear + 1;
    queue[rear] = val;
}
int dequeue() {
    if (front == -1 || front &gt; rear) { printf("UNDERFLOW\n"); return -1; }
    int val = queue[front];
    front = front + 1;
    return val;
}
int peek() {
    if (front == -1 || front &gt; rear) { printf("QUEUE IS EMPTY\n"); return -1; }
    return queue[front];
}
void display() {
    if (front == -1 || front &gt; rear) { printf("QUEUE IS EMPTY\n"); return; }
    for (int i = front; i &lt;= rear; i++) printf("%d ", queue[i]);
    printf("\n");
}
int main() {
    int a[] = {12, 9, 7, 18, 14, 36};
    for (int i = 0; i &lt; 6; i++) enqueue(a[i]);
    printf("FRONT = %d, REAR = %d\n", front, rear);
    enqueue(45);
    printf("FRONT = %d, REAR = %d\n", front, rear);
    printf("Deleted %d\n", dequeue());
    printf("FRONT = %d, REAR = %d\n", front, rear);
    display();
    printf("Peek %d\n", peek());
    return 0;
}</code></pre>
<p>Output (compiled and run):</p>
<pre><code>FRONT = 0, REAR = 5
FRONT = 0, REAR = 6
Deleted 12
FRONT = 1, REAR = 6
9 7 18 14 36 45
Peek 9</code></pre>
<p>This reproduces the slide example exactly. A menu-driven version (1. Enqueue 2. Dequeue 3. Peek 4. Display 5. Exit) is the lab experiment "Implementation of enqueue and dequeue operations"; its <code>main</code> is the same switch-case loop as the stack program in lesson 2.</p>

<div class="tool"><p class="tt">Linear queue simulator <span>watch FRONT and REAR, and the wasted cells</span></p>
<div class="row"><label>MAX <select data-x="max"><option>4</option><option selected>5</option><option>6</option><option>8</option></select></label>
<input data-x="val" placeholder="value (blank = random)" size="14">
<button type="button" class="btn p" data-x="enq">Enqueue</button><button type="button" class="btn" data-x="deq">Dequeue</button><button type="button" class="btn" data-x="peek">Peek</button><button type="button" class="btn" data-x="reset">Reset</button></div>
<div data-x="fig"></div>
<div class="out" data-x="out"></div>
<div class="out" data-x="log"></div>
</div>
<p>Try this: enqueue until overflow, then dequeue three times, then enqueue again. The simulator still says overflow, although three cells (shown red) are free. That is the drawback of the linear queue, fixed by the circular queue in the next lesson.</p>

<h2>6. Worked examples</h2>
<div class="wex"><p class="lab">Worked example 1 (from your class slides)</p>
<p class="q">The queue holds 12, 9, 7, 18, 14, 36 in Q[0..5]. Give FRONT and REAR. Then insert 45 and delete one element. Give FRONT and REAR after each step.</p>
<p class="sol">Solution</p>
<ol><li>The first element 12 is at index 0 and the last element 36 at index 5: FRONT = 0, REAR = 5.</li>
<li>Enqueue 45: REAR ≠ MAX − 1, so REAR = 5 + 1 = 6 and Q[6] = 45. FRONT is unchanged: FRONT = 0, REAR = 6.</li>
<li>Dequeue: the queue is not empty; VAL = Q[0] = 12; FRONT = 0 + 1 = 1. REAR is unchanged.</li></ol>
<p class="ans">Answer: (0, 5) → (0, 6) → (1, 6); 12 is deleted; the queue is 9 7 18 14 36 45.</p></div>

<div class="wex"><p class="lab">Worked example 2: underflow, overflow and "false overflow"</p>
<p class="q">MAX = 5, the queue starts empty. Perform: dequeue; enqueue 10, 20, 30, 40, 50, 60; dequeue three times; enqueue 70; dequeue twice; dequeue. Report FRONT, REAR and every error.</p>
<p class="sol">Solution</p>
<ol><li>dequeue: FRONT = −1, so <b>UNDERFLOW</b>.</li>
<li>enqueue 10: first element, FRONT = REAR = 0. Then 20, 30, 40, 50 make REAR = 1, 2, 3, 4. Now REAR = 4 = MAX − 1.</li>
<li>enqueue 60: REAR = MAX − 1, so <b>OVERFLOW</b>; 60 is not stored.</li>
<li>Three dequeues return 10, 20, 30; FRONT = 3, REAR = 4; items = 4 − 3 + 1 = 2.</li>
<li>enqueue 70: REAR is still 4 = MAX − 1, so <b>OVERFLOW</b>, although cells 0, 1 and 2 are empty. This is the "false overflow" of the linear queue.</li>
<li>Two dequeues return 40, 50; FRONT = 5, REAR = 4. FRONT &gt; REAR, so the queue is empty.</li>
<li>Last dequeue: FRONT &gt; REAR, so <b>UNDERFLOW</b>.</li></ol>
<p class="ans">Answer: deleted 10, 20, 30, 40, 50; errors: underflow (first), overflow on 60, overflow on 70 (false overflow), underflow (last). Final FRONT = 5, REAR = 4 (empty). The C program prints exactly this.</p></div>

<div class="wex"><p class="lab">Worked example 3: counting items</p>
<p class="q">A linear queue of size 20 has FRONT = 6 and REAR = 13. (a) How many items does it hold? (b) How many more enqueues succeed? (c) How many cells are wasted?</p>
<p class="sol">Solution</p>
<ol><li>(a) Items = REAR − FRONT + 1 = 13 − 6 + 1 = 8.</li>
<li>(b) Enqueues succeed until REAR = MAX − 1 = 19, i.e. 19 − 13 = 6 more.</li>
<li>(c) Cells 0 to 5 (before FRONT) can never be used again: 6 cells wasted.</li></ol>
<p class="ans">Answer: 8 items, 6 more enqueues, 6 wasted cells (a circular queue would allow 20 − 8 = 12 more).</p></div>

<div class="box exam"><p class="t">Asked in CAT-1 E1+TE1 Winter 2025-26, Q3 (10 marks)</p>
<p>Read n integers and push them onto a stack in the order entered; read a key; pop the elements one at a time: if the popped element is greater than the key, enqueue it into queue q1, otherwise into queue q2. When the stack is empty, display q1 and q2. Trace for {45, 10, 75, 25, 90, 35, 65, 15, 85} with key = 35.</p></div>

<div class="wex"><p class="lab">Worked example 4 (the CAT-1 question above): stack feeding two queues</p>
<p class="q">Write the algorithm and trace it for the given input and key = 35.</p>
<p class="sol">Solution</p>
<ol><li>Algorithm: (1) top = −1; for i = 1 to n read x, PUSH(x). (2) Read key. (3) While top ≠ −1: x = POP(); if x &gt; key then ENQUEUE(q1, x) else ENQUEUE(q2, x). (4) Display q1 from front to rear, then q2.</li>
<li>After the pushes the stack (bottom to top) is 45 10 75 25 90 35 65 15 85, so the pops come out in reverse: 85, 15, 65, 35, 90, 25, 75, 10, 45.</li>
<li>85 &gt; 35 → q1; 15 → q2; 65 → q1; 35 is not greater than 35 → q2; 90 → q1; 25 → q2; 75 → q1; 10 → q2; 45 → q1.</li>
<li>Each queue keeps the order in which values arrived (FIFO).</li></ol>
<p class="ans">Answer: q1 = 85 65 90 75 45, q2 = 15 35 25 10. Time O(n): n pushes, n pops, n enqueues, each O(1).</p></div>

<div class="steps">
<div class="st"><b>Trace the pops one by one</b> (key = 35). Stack top is 85.</div>
<div class="st">pop 85: 85 &gt; 35 → <span class="tag green">q1</span> q1 = 85 | q2 = empty</div>
<div class="st">pop 15: 15 ≤ 35 → <span class="tag blue">q2</span> q1 = 85 | q2 = 15</div>
<div class="st">pop 65 → q1 = 85 65 | q2 = 15</div>
<div class="st">pop 35: equal to the key, so "less than or equal" → q2 = 15 35. <span class="hl-y">The equal case goes to q2.</span></div>
<div class="st">pop 90 → q1 = 85 65 90 | pop 25 → q2 = 15 35 25</div>
<div class="st">pop 75 → q1 = 85 65 90 75 | pop 10 → q2 = 15 35 25 10</div>
<div class="st">pop 45 → q1 = 85 65 90 75 45. Stack empty: display both queues. <span class="hl-g">Done.</span></div>
</div>
<pre><code>int a[] = {45, 10, 75, 25, 90, 35, 65, 15, 85}, n = 9, key = 35;
for (int i = 0; i &lt; n; i++) push(a[i]);
while (top != -1) {
    int x = pop();
    if (x &gt; key) enqueue(q1, &amp;f1, &amp;r1, x);
    else         enqueue(q2, &amp;f2, &amp;r2, x);
}
/* prints  q1: 85 65 90 75 45   q2: 15 35 25 10  (checked with gcc) */</code></pre>

<div class="wex"><p class="lab">Worked example 5: spot the bug</p>
<p class="q">A student writes the dequeue test as <code>if (front == -1) printf("UNDERFLOW");</code>. Enqueue 5, enqueue 6, then dequeue three times. What goes wrong?</p>
<p class="sol">Solution</p>
<ol><li>After the two enqueues FRONT = 0, REAR = 1.</li>
<li>Dequeue returns 5 (FRONT = 1), dequeue returns 6 (FRONT = 2).</li>
<li>Third dequeue: FRONT = 2 is not −1, so no underflow is reported; it returns queue[2], a garbage value, and FRONT becomes 3.</li>
<li>Fix: test <code>front == -1 || front &gt; rear</code>, or reset FRONT = REAR = −1 when the last item is removed.</li></ol>
<p class="ans">Answer: the missing <code>front &gt; rear</code> check lets the program read past the rear.</p></div>

<h2>7. The drawback of the linear queue</h2>
<p>FRONT and REAR only ever move to the right. Cells before FRONT are freed by deletions but never reused, because the overflow test looks only at REAR. Two fixes are on your slides (Types of queues, slide 4):</p>
<div class="cards">
<div class="card2 amber"><b>Fix 1: shift left</b>After each deletion (or when REAR hits MAX − 1) move all items left to start at index 0. Correct, but each shift costs O(n), which is slow for a large queue.</div>
<div class="card2 green"><b>Fix 2: circular queue</b>Let REAR (and FRONT) wrap from MAX − 1 back to 0, so freed cells are reused. Every operation stays O(1). This is the next lesson.</div>
</div>
<div class="box tip"><p class="t">A cheap partial fix</p><p>In dequeue, when the last item is removed (FRONT == REAR before the increment), reset FRONT = REAR = −1. An emptied queue then starts again at index 0. It does not help a queue that is never completely empty, so it is not a real cure.</p></div>

<h2>8. Applications of queues (your class slides, slide 7)</h2>
<ul>
<li>Waiting lists for a single shared resource: printer, disk, CPU.</li>
<li>Transferring data asynchronously between two processes (data not received at the rate it is sent): IO buffers, pipes, file IO, sockets.</li>
<li>Buffers in MP3 players and portable CD players; a playlist (add songs at the end, play from the front).</li>
<li>Operating systems handling interrupts in order of arrival.</li>
</ul>
<p>Lesson 12 treats these, and single-processor job scheduling, in detail.</p>

<h2>9. Going deeper: a queue built from two stacks</h2>
<p>A classic exam extension that combines both structures. Keep an <i>in</i>-stack S1 and an <i>out</i>-stack S2. Enqueue always pushes on S1. Dequeue pops from S2; if S2 is empty, first pour all of S1 into S2 (which reverses the order, turning LIFO into FIFO).</p>
<pre><code>int s1[MAX], t1 = -1;     /* in-stack  */
int s2[MAX], t2 = -1;     /* out-stack */
void enqueue(int x) {
    if (t1 == MAX - 1) { printf("OVERFLOW\n"); return; }
    s1[++t1] = x;
}
int dequeue() {
    if (t2 == -1)                          /* out-stack empty: pour s1 into s2 */
        while (t1 != -1) s2[++t2] = s1[t1--];
    if (t2 == -1) { printf("UNDERFLOW\n"); return -1; }
    return s2[t2--];
}
/* enqueue 1 2 3, dequeue, enqueue 4, dequeue x3  prints  1 2 3 4  (tested) */</code></pre>
<p>Each element is pushed and popped at most twice, so n operations take O(n) in total (amortised O(1) each), even though a single dequeue can cost O(n).</p>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Testing overflow with <code>rear == MAX</code>: the last valid index is MAX − 1.</li>
<li>Forgetting that the first enqueue must also set FRONT = 0; otherwise FRONT stays −1 and every dequeue reports underflow.</li>
<li>Using only <code>front == -1</code> as the empty test: after all items are deleted FRONT &gt; REAR (worked example 5).</li>
<li>Inserting at the front or deleting at the rear: that is a deque, not a queue.</li>
<li>Saying the linear queue is full "because all cells are used": it can report overflow with free cells (false overflow).</li>
<li>Writing <code>printf("%d %d", dequeue(), dequeue())</code>: C does not fix the order in which arguments are evaluated (gcc evaluates right to left here), so the values can print reversed. Call dequeue in separate statements.</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">FIFO</div><div class="bk">First In, First Out: the element inserted first is deleted first.</div></div>
<div class="flip"><div class="fr">Where do insert and delete happen?</div><div class="bk">Enqueue at the REAR, dequeue at the FRONT.</div></div>
<div class="flip"><div class="fr">Empty queue values</div><div class="bk">FRONT = REAR = −1.</div></div>
<div class="flip"><div class="fr">Overflow test</div><div class="bk">REAR == MAX − 1.</div></div>
<div class="flip"><div class="fr">Underflow test (slides)</div><div class="bk">FRONT == −1 or FRONT &gt; REAR.</div></div>
<div class="flip"><div class="fr">Number of items</div><div class="bk">REAR − FRONT + 1 (when not empty).</div></div>
<div class="flip"><div class="fr">First enqueue</div><div class="bk">Set FRONT = REAR = 0, then QUEUE[0] = VAL.</div></div>
<div class="flip"><div class="fr">Time of enqueue / dequeue</div><div class="bk">O(1) each; display is O(n).</div></div>
<div class="flip"><div class="fr">Drawback of linear queue</div><div class="bk">Freed cells before FRONT are never reused: false overflow. Fix: circular queue.</div></div>
<div class="flip"><div class="fr">Queue from two stacks</div><div class="bk">Push on S1; pop from S2, pouring S1 into S2 when S2 is empty. Amortised O(1).</div></div>
</div>
`,
  quiz: [
    {q: 'A queue follows', o: ['LIFO', 'FIFO', 'priority order', 'random order'], a: 1, w: 'First in, first out: the element inserted first is deleted first.'},
    {q: 'In a queue, insertion happens at the', o: ['front', 'rear', 'middle', 'both ends'], a: 1, w: 'Enqueue adds at the REAR; dequeue removes from the FRONT.'},
    {q: 'In an array queue of size MAX, the overflow condition is', o: ['FRONT == MAX', 'REAR == MAX', 'REAR == MAX − 1', 'FRONT == REAR'], a: 2, w: 'Indexes run 0 to MAX − 1, so the queue cannot grow once REAR is the last index.'},
    {q: 'Which is the underflow condition on your slides?', o: ['REAR == −1 only', 'FRONT == −1 or FRONT &gt; REAR', 'FRONT == REAR', 'REAR == MAX − 1'], a: 1, w: 'FRONT = −1 before any insertion; FRONT &gt; REAR after every inserted item has been deleted.'},
    {q: 'FRONT = 0, REAR = 5. After enqueue(45), the values are', o: ['FRONT 1, REAR 5', 'FRONT 0, REAR 6', 'FRONT 0, REAR 5', 'FRONT 1, REAR 6'], a: 1, w: 'Enqueue changes only REAR: it is incremented and then 45 is stored (slide example).'},
    {q: 'FRONT = 0, REAR = 6. After one dequeue, the values are', o: ['FRONT 1, REAR 6', 'FRONT 0, REAR 5', 'FRONT 1, REAR 5', 'FRONT 0, REAR 6'], a: 0, w: 'Dequeue changes only FRONT.'},
    {q: 'A linear queue has FRONT = 4 and REAR = 9. How many elements does it hold?', o: ['5', '6', '9', '4'], a: 1, w: 'REAR − FRONT + 1 = 9 − 4 + 1 = 6.'},
    {q: 'On the very first enqueue into an empty queue (FRONT = REAR = −1), the algorithm', o: ['sets REAR = 0 only', 'sets FRONT = REAR = 0', 'reports overflow', 'sets FRONT = 1'], a: 1, w: 'Both indexes move to 0, so the new element is both the front and the rear.'},
    {q: 'MAX = 5. Enqueue 1, 2, 3, 4, 5, dequeue twice, then enqueue 6. Result in a linear queue?', o: ['6 is stored at index 0', 'overflow, although two cells are free', 'underflow', '6 replaces 3'], a: 1, w: 'REAR is still 4 = MAX − 1, so the linear queue reports overflow: the false overflow drawback.'},
    {q: 'Enqueue 10, 20, 30, dequeue, enqueue 40, dequeue. What is at the front now?', o: ['10', '20', '30', '40'], a: 2, w: 'Queue: 10 20 30 → 20 30 → 20 30 40 → 30 40. Front is 30.'},
    {q: 'The time to enqueue or dequeue in an array queue with n items is', o: ['O(n)', 'O(log n)', 'O(1)', 'O(n²)'], a: 2, w: 'Only one index changes and one cell is read or written; nothing is shifted.'},
    {q: 'Spot the error: underflow tested only with "front == −1"', o: ['correct', 'misses the case FRONT &gt; REAR after all items are deleted', 'reports underflow too early', 'causes overflow'], a: 1, w: 'After deleting every item FRONT has passed REAR but is not −1, so garbage would be returned.'},
    {q: 'Which application on your slides uses a FIFO queue?', o: ['undo in an editor', 'handling interrupts in order of arrival', 'evaluating postfix', 'function calls'], a: 1, w: 'Interrupts handled in arrival order need FIFO. The other three use stacks.'},
    {q: 'A queue is built from two stacks S1 (in) and S2 (out). When is S1 poured into S2?', o: ['on every enqueue', 'on every dequeue', 'only when a dequeue finds S2 empty', 'never'], a: 2, w: 'Pouring only when S2 is empty keeps FIFO order and makes each element move at most once.'},
    {q: 'Stack {45,10,75,25,90,35,65,15,85} (pushed in order) is popped into q1 if &gt; 35 else q2. q2 is', o: ['10 25 35 15', '15 35 25 10', '35 25 15 10', '15 25 10'], a: 1, w: 'Pops come in reverse order 85,15,65,35,90,25,75,10,45; those ≤ 35 in that order are 15, 35, 25, 10.'}
  ],
  exam: [
    {q: 'Define a queue. Explain its array representation with FRONT and REAR, and state the overflow and underflow conditions. (5 marks)', m: 5, ans: String.raw`<p><b>Definition (1 mark).</b> A queue is an ordered group of homogeneous elements with two ends: insertions at the rear, deletions at the front; the first element inserted is the first removed (FIFO).</p>
<p><b>Array representation (2 marks).</b> An array QUEUE[0..MAX−1] with two variables: FRONT, the index of the element to be deleted next, and REAR, the index of the last inserted element. Empty queue: FRONT = REAR = −1. Example: 12 9 7 18 14 36 in Q[0..5] gives FRONT = 0, REAR = 5; enqueue 45 gives REAR = 6; a dequeue gives FRONT = 1.</p>
<p><b>Conditions (2 marks).</b> Overflow: REAR = MAX − 1 (trying to insert into a full queue). Underflow: FRONT = −1 or FRONT &gt; REAR (trying to delete from an empty queue).</p>`},
    {q: 'Write algorithms for ENQUEUE and DEQUEUE on a linear array queue and a C program with enqueue, dequeue, peek and display. (10 marks)', m: 10, ans: String.raw`<p><b>ENQUEUE (2 marks).</b> Step 1: IF REAR = MAX − 1, print OVERFLOW, go to Step 4. Step 2: IF FRONT = −1 AND REAR = −1, SET FRONT = REAR = 0 ELSE SET REAR = REAR + 1. Step 3: QUEUE[REAR] = VAL. Step 4: EXIT.</p>
<p><b>DEQUEUE (2 marks).</b> Step 1: IF FRONT = −1 OR FRONT &gt; REAR, print UNDERFLOW; ELSE VAL = QUEUE[FRONT], FRONT = FRONT + 1. Step 2: EXIT.</p>
<pre><code>#include &lt;stdio.h&gt;
#define MAX 5
int queue[MAX], front = -1, rear = -1;
void enqueue(int val) {
    if (rear == MAX - 1) { printf("OVERFLOW\n"); return; }
    if (front == -1 &amp;&amp; rear == -1) front = rear = 0;
    else rear++;
    queue[rear] = val;
}
int dequeue() {
    if (front == -1 || front &gt; rear) { printf("UNDERFLOW\n"); return -1; }
    return queue[front++];
}
int peek() {
    if (front == -1 || front &gt; rear) { printf("EMPTY\n"); return -1; }
    return queue[front];
}
void display() {
    if (front == -1 || front &gt; rear) { printf("EMPTY\n"); return; }
    for (int i = front; i &lt;= rear; i++) printf("%d ", queue[i]);
    printf("\n");
}
int main() {
    int ch, x;
    do {
        printf("1.Enqueue 2.Dequeue 3.Peek 4.Display 5.Exit: ");
        scanf("%d", &amp;ch);
        switch (ch) {
            case 1: scanf("%d", &amp;x); enqueue(x); break;
            case 2: x = dequeue(); if (x != -1) printf("Deleted %d\n", x); break;
            case 3: x = peek(); if (x != -1) printf("Front %d\n", x); break;
            case 4: display(); break;
        }
    } while (ch != 5);
    return 0;
}</code></pre>
<p>Marking: algorithms 4, program functions 4, menu 1, complexity remark (all O(1), display O(n)) 1.</p>`},
    {q: 'MAX = 5, initially empty. Show FRONT, REAR and the queue after each operation: dequeue, enqueue 10, 20, 30, 40, 50, 60, dequeue, dequeue, dequeue, enqueue 70. Point out every error and explain any error that occurs even though space is free. (6 marks)', m: 6, ans: String.raw`<div class="tw"><table><tr><th>Operation</th><th>FRONT</th><th>REAR</th><th class="l">Queue (front → rear)</th><th class="l">Note</th></tr>
<tr><td>dequeue</td><td>−1</td><td>−1</td><td class="l">empty</td><td class="l r">UNDERFLOW</td></tr>
<tr><td>enqueue 10</td><td>0</td><td>0</td><td class="l">10</td><td class="l">first element</td></tr>
<tr><td>enqueue 20, 30, 40, 50</td><td>0</td><td>4</td><td class="l">10 20 30 40 50</td><td class="l">full</td></tr>
<tr><td>enqueue 60</td><td>0</td><td>4</td><td class="l">10 20 30 40 50</td><td class="l r">OVERFLOW</td></tr>
<tr><td>dequeue ×3</td><td>3</td><td>4</td><td class="l">40 50</td><td class="l">deleted 10, 20, 30</td></tr>
<tr><td>enqueue 70</td><td>3</td><td>4</td><td class="l">40 50</td><td class="l r">OVERFLOW (false)</td></tr></table></div>
<p>The last overflow happens although cells 0, 1, 2 are free, because the test REAR = MAX − 1 ignores the space before FRONT. Remedy: shift elements left (O(n)) or use a circular queue. (Table 4 marks, explanation 2 marks.)</p>`},
    {q: 'Develop an algorithm that reads n integers, pushes them onto a stack in the order entered, reads a key, then pops the elements one at a time, enqueuing those greater than the key into queue q1 and the rest into queue q2, and finally displays q1 and q2. Trace it for {45, 10, 75, 25, 90, 35, 65, 15, 85} with key = 35. (10 marks) [Asked in CAT-1 E1+TE1 Winter 2025-26, Q3]', m: 10, ans: String.raw`<p><b>Algorithm (4 marks).</b></p>
<pre><code>Algorithm SPLIT(n, key)
1. top = -1; f1 = r1 = f2 = r2 = -1
2. for i = 1 to n: read x; PUSH(S, x)
3. read key
4. while top != -1:
       x = POP(S)
       if x &gt; key then ENQUEUE(q1, x)
       else ENQUEUE(q2, x)
5. display q1[f1..r1]; display q2[f2..r2]
6. stop</code></pre>
<p><b>Push trace (1 mark).</b> Stack bottom → top: 45 10 75 25 90 35 65 15 85, top = 8.</p>
<div class="tw"><table><tr><th>Pop</th><th>Compare with 35</th><th class="l">q1</th><th class="l">q2</th></tr>
<tr><td>85</td><td>&gt;</td><td class="l">85</td><td class="l"></td></tr>
<tr><td>15</td><td>≤</td><td class="l">85</td><td class="l">15</td></tr>
<tr><td>65</td><td>&gt;</td><td class="l">85 65</td><td class="l">15</td></tr>
<tr><td>35</td><td>= (≤)</td><td class="l">85 65</td><td class="l">15 35</td></tr>
<tr><td>90</td><td>&gt;</td><td class="l">85 65 90</td><td class="l">15 35</td></tr>
<tr><td>25</td><td>≤</td><td class="l">85 65 90</td><td class="l">15 35 25</td></tr>
<tr><td>75</td><td>&gt;</td><td class="l">85 65 90 75</td><td class="l">15 35 25</td></tr>
<tr><td>10</td><td>≤</td><td class="l">85 65 90 75</td><td class="l">15 35 25 10</td></tr>
<tr><td>45</td><td>&gt;</td><td class="l">85 65 90 75 45</td><td class="l">15 35 25 10</td></tr></table></div>
<p><b>Output (2 marks).</b> q1: 85 65 90 75 45; q2: 15 35 25 10. <b>Pop trace table</b> 2 marks. <b>Complexity</b> (1 mark): O(n) time, O(n) space.</p>`},
    {q: 'Explain the drawback of a linear array queue with an example and two ways to overcome it. (5 marks)', m: 5, ans: String.raw`<p><b>Drawback (2 marks).</b> FRONT and REAR only increase. Once REAR = MAX − 1 the queue reports overflow even if deletions have freed cells before FRONT. Example, MAX = 5: enqueue 5 items (REAR = 4), dequeue 3 (FRONT = 3); cells 0 to 2 are free but enqueue reports overflow.</p>
<p><b>Remedy 1 (1.5 marks).</b> Shift all elements to the left so the queue starts at index 0 (set FRONT = 0, REAR = number of items − 1). Correct but O(n) per shift.</p>
<p><b>Remedy 2 (1.5 marks).</b> Circular queue: when REAR (or FRONT) reaches MAX − 1 and there is space, it wraps to 0, so freed cells are reused and all operations stay O(1).</p>`},
    {q: 'Show how a queue can be implemented using two stacks. Write enqueue and dequeue and trace: enqueue 1, 2, 3; dequeue; enqueue 4; dequeue; dequeue; dequeue. (6 marks)', m: 6, ans: String.raw`<p><b>Idea (2 marks).</b> S1 receives all enqueues. Dequeue pops from S2; if S2 is empty, pop every element of S1 and push it onto S2, which reverses the order so the oldest element is on top of S2.</p>
<pre><code>void enqueue(int x) { if (t1 == MAX - 1) printf("OVERFLOW\n"); else s1[++t1] = x; }
int dequeue() {
    if (t2 == -1) while (t1 != -1) s2[++t2] = s1[t1--];
    if (t2 == -1) { printf("UNDERFLOW\n"); return -1; }
    return s2[t2--];
}</code></pre>
<p><b>Trace (2 marks).</b> enq 1,2,3: S1 = [1 2 3]. dequeue: S2 empty, pour → S2 = [3 2 1] (1 on top), pop → 1. enq 4: S1 = [4]. dequeue → 2 (from S2). dequeue → 3. dequeue: S2 empty, pour S1 → S2 = [4], pop → 4. Output: 1 2 3 4, FIFO as required.</p>
<p><b>Cost (2 marks).</b> Each element is pushed and popped at most twice, so n operations take O(n) total: amortised O(1), worst single dequeue O(n).</p>`}
  ],
  init: function (root) {
    var selMax = root.querySelector('[data-x=max]'), inp = root.querySelector('[data-x=val]');
    var fig = root.querySelector('[data-x=fig]'), out = root.querySelector('[data-x=out]'), logEl = root.querySelector('[data-x=log]');
    var MAX = 5, front = -1, rear = -1, mem = [], log = [];
    function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
    function empty() { return front === -1 || front > rear; }
    function draw() {
      var cw = 56, w = MAX * cw + 80, s = '<svg viewBox="0 0 ' + w + ' 120" class="fig" role="img" aria-label="Linear array queue">';
      for (var i = 0; i < MAX; i++) {
        var x = 40 + i * cw, cls = 's-gray f-bg', tc = 't-mute';
        if (!empty() && i >= front && i <= rear) { cls = i === front ? 's-green f-green' : (i === rear ? 's-amber f-amber' : 's-blue f-blue'); tc = i === front ? 't-green' : (i === rear ? 't-amber' : 't-blue'); }
        else if (front !== -1 && i < front) { cls = 's-red f-red'; tc = 't-red'; }
        s += '<rect x="' + x + '" y="30" width="' + cw + '" height="34" class="' + cls + '" stroke-width="2"/>';
        s += '<text x="' + (x + cw / 2) + '" y="22" text-anchor="middle" font-size="11" class="t-mute">' + i + '</text>';
        if (mem[i] !== undefined) s += '<text x="' + (x + cw / 2) + '" y="52" text-anchor="middle" font-size="13" class="' + tc + '">' + esc(mem[i]) + '</text>';
      }
      if (front >= 0 && front < MAX) s += '<text x="' + (40 + front * cw + cw / 2) + '" y="84" text-anchor="middle" font-size="12" class="t-green">F</text>';
      if (rear >= 0) s += '<text x="' + (40 + rear * cw + cw / 2) + '" y="' + (rear === front ? 100 : 84) + '" text-anchor="middle" font-size="12" class="t-amber">R</text>';
      if (front >= MAX) s += '<text x="' + (w - 10) + '" y="84" text-anchor="end" font-size="12" class="t-green">F = ' + front + ' (past the end)</text>';
      fig.innerHTML = s + '</svg>';
      var n = empty() ? 0 : rear - front + 1, wasted = front > 0 ? Math.min(front, MAX) : 0;
      out.innerHTML = 'FRONT = ' + front + ' · REAR = ' + rear + ' · items = ' + n + ' · free cells after REAR = ' + (MAX - 1 - rear) + ' · wasted cells before FRONT = ' + wasted;
      logEl.innerHTML = log.length ? log.slice(-8).join('<br>') : 'create(): FRONT = REAR = −1';
    }
    function add(t, c) { log.push('<span class="tag ' + c + '">' + t + '</span>'); }
    function reset() { MAX = parseInt(selMax.value, 10) || 5; front = -1; rear = -1; mem = []; log = []; draw(); }
    root.querySelector('[data-x=enq]').addEventListener('click', function () {
      var v = String(inp.value || '').trim(); if (!v) v = String(Math.floor(Math.random() * 90) + 10);
      v = v.slice(0, 5);
      if (rear === MAX - 1) add('enqueue(' + esc(v) + '): OVERFLOW (REAR = MAX − 1)' + (front > 0 ? ', although ' + Math.min(front, MAX) + ' cell(s) are free' : ''), 'red');
      else {
        if (front === -1 && rear === -1) { front = 0; rear = 0; } else rear++;
        mem[rear] = v; add('enqueue(' + esc(v) + '): REAR → ' + rear + ', Q[' + rear + '] = ' + esc(v), 'green');
      }
      inp.value = ''; draw();
    });
    root.querySelector('[data-x=deq]').addEventListener('click', function () {
      if (empty()) add('dequeue(): UNDERFLOW (' + (front === -1 ? 'FRONT = −1' : 'FRONT &gt; REAR') + ')', 'red');
      else { add('dequeue(): returns ' + esc(mem[front]) + ', FRONT → ' + (front + 1), 'blue'); front++; }
      draw();
    });
    root.querySelector('[data-x=peek]').addEventListener('click', function () {
      if (empty()) add('peek(): queue is empty', 'amber'); else add('peek(): ' + esc(mem[front]) + ' (nothing changes)', 'purple');
      draw();
    });
    root.querySelector('[data-x=reset]').addEventListener('click', reset);
    selMax.addEventListener('change', reset);
    reset();
  }
});
COURSE.lessons.push({
  id: 'm1-9',
  mod: 1,
  title: 'Circular queue: wrap-around, full and empty tests, trace and C code',
  min: 45,
  hy: true,
  html: String.raw`
<p class="lead">A circular queue is a linear array queue whose last cell is followed by its first cell. When REAR (or FRONT) reaches MAX − 1 it wraps back to 0, so the cells freed by deletions are used again and the "false overflow" of the linear queue disappears. It was a full 10-mark question in your CAT-1.</p>

<h2>1. Why a circular queue?</h2>
<p>Your slides (Types of queues, slide 4): suppose some elements have been deleted from a linear queue so the first cells are empty. Even though space is available, the overflow condition still exists because <b>REAR = MAX − 1</b> still holds. This is the major drawback of a linear queue. Shifting every element left would fix it but is time-consuming for a large queue. The second solution is the <b>circular queue</b>.</p>
<div class="box def"><p class="t">Definition</p>
<p>A <b>circular queue</b> is a queue stored in an array QUEUE[0..MAX−1] in which position MAX − 1 is followed by position 0. It is implemented in the same manner as a linear queue; <b>only the code for insertion and deletion changes</b> (slide 5). The four types of queue on your slides are: linear queue, circular queue, deque and priority queue.</p></div>

<svg viewBox="0 0 620 260" class="fig" role="img" aria-label="Linear array of size 5 bent into a ring: after index 4 comes index 0. Queue 40 50 60 70 with front 3 and rear 1">
<g font-size="12">
<text x="160" y="22" text-anchor="middle" class="t-acc">Array view (MAX = 5)</text>
<rect x="30" y="110" width="52" height="34" class="s-blue f-blue" stroke-width="2"/>
<text x="56" y="132" text-anchor="middle" class="t-blue">60</text>
<text x="56" y="162" text-anchor="middle" font-size="11" class="t-mute">0</text>
<rect x="82" y="110" width="52" height="34" class="s-amber f-amber" stroke-width="2"/>
<text x="108" y="132" text-anchor="middle" class="t-amber">70</text>
<text x="108" y="162" text-anchor="middle" font-size="11" class="t-mute">1</text>
<rect x="134" y="110" width="52" height="34" class="s-gray f-bg" stroke-width="2"/>
<text x="160" y="162" text-anchor="middle" font-size="11" class="t-mute">2</text>
<rect x="186" y="110" width="52" height="34" class="s-green f-green" stroke-width="2"/>
<text x="212" y="132" text-anchor="middle" class="t-green">40</text>
<text x="212" y="162" text-anchor="middle" font-size="11" class="t-mute">3</text>
<rect x="238" y="110" width="52" height="34" class="s-blue f-blue" stroke-width="2"/>
<text x="264" y="132" text-anchor="middle" class="t-blue">50</text>
<text x="264" y="162" text-anchor="middle" font-size="11" class="t-mute">4</text>
<path d="M264 106 C264 50, 56 50, 56 102" fill="none" class="s-purple" stroke-width="2" stroke-dasharray="5 3"/>
<polygon points="50,98 56,110 62,98" class="d-purple"/>
<text x="160" y="56" text-anchor="middle" class="t-purple">after [4] comes [0]</text>
<text x="186" y="186" text-anchor="middle" class="t-green">F = 3</text><text x="82" y="186" text-anchor="middle" class="t-amber">R = 1</text>
<text x="160" y="214" text-anchor="middle" class="t-mute">service order: 40, 50, 60, 70</text>
<text x="160" y="232" text-anchor="middle" class="t-mute">cell [2] is free</text>
<text x="450" y="22" text-anchor="middle" class="t-acc">Ring view (same queue)</text>
<path d="M450.0 54.0 A86 86 0 0 1 531.8 113.4 L495.7 125.2 A48 48 0 0 0 450.0 92.0 Z" class="s-blue f-blue" stroke-width="2"/>
<text x="489" y="91" text-anchor="middle" font-size="13" class="t-blue">60</text>
<text x="509" y="63" text-anchor="middle" font-size="11" class="t-mute">[0]</text>
<path d="M531.8 113.4 A86 86 0 0 1 500.5 209.6 L478.2 178.8 A48 48 0 0 0 495.7 125.2 Z" class="s-amber f-amber" stroke-width="2"/>
<text x="514" y="166" text-anchor="middle" font-size="13" class="t-amber">70</text>
<text x="545" y="175" text-anchor="middle" font-size="11" class="t-mute">[1]</text>
<path d="M500.5 209.6 A86 86 0 0 1 399.5 209.6 L421.8 178.8 A48 48 0 0 0 478.2 178.8 Z" class="s-gray f-bg" stroke-width="2"/>
<text x="450" y="244" text-anchor="middle" font-size="11" class="t-mute">[2]</text>
<path d="M399.5 209.6 A86 86 0 0 1 368.2 113.4 L404.3 125.2 A48 48 0 0 0 421.8 178.8 Z" class="s-green f-green" stroke-width="2"/>
<text x="386" y="166" text-anchor="middle" font-size="13" class="t-green">40</text>
<text x="355" y="175" text-anchor="middle" font-size="11" class="t-mute">[3]</text>
<path d="M368.2 113.4 A86 86 0 0 1 450.0 54.0 L450.0 92.0 A48 48 0 0 0 404.3 125.2 Z" class="s-blue f-blue" stroke-width="2"/>
<text x="411" y="91" text-anchor="middle" font-size="13" class="t-blue">50</text>
<text x="391" y="63" text-anchor="middle" font-size="11" class="t-mute">[4]</text>
<text x="450" y="138" text-anchor="middle" font-size="12" class="t-green">F = 3</text>
<text x="450" y="155" text-anchor="middle" font-size="12" class="t-amber">R = 1</text>
</g></svg>

<p>Both pictures show the same five cells. On paper we draw the array as a ring so the "after [4] comes [0]" rule is easy to see. Inside the computer nothing is bent: it is still an ordinary array, and the wrap is done by the code.</p>

<h2>2. When is a circular queue full or empty?</h2>
<p>Use the same starting values as the linear queue: <b>FRONT = REAR = −1</b> means empty. Elements occupy FRONT, FRONT + 1, ..., REAR, going round the ring.</p>
<svg viewBox="0 0 620 270" class="fig" role="img" aria-label="Two full circular queues: front 0 and rear 4; and front 2 and rear 1 where front equals rear plus 1">
<g font-size="12">
<path d="M155.0 54.0 A86 86 0 0 1 236.8 113.4 L200.7 125.2 A48 48 0 0 0 155.0 92.0 Z" class="s-green f-green" stroke-width="2"/>
<text x="194" y="91" text-anchor="middle" font-size="13" class="t-green">10</text>
<text x="214" y="63" text-anchor="middle" font-size="11" class="t-mute">[0]</text>
<path d="M236.8 113.4 A86 86 0 0 1 205.5 209.6 L183.2 178.8 A48 48 0 0 0 200.7 125.2 Z" class="s-blue f-blue" stroke-width="2"/>
<text x="219" y="166" text-anchor="middle" font-size="13" class="t-blue">20</text>
<text x="250" y="175" text-anchor="middle" font-size="11" class="t-mute">[1]</text>
<path d="M205.5 209.6 A86 86 0 0 1 104.5 209.6 L126.8 178.8 A48 48 0 0 0 183.2 178.8 Z" class="s-blue f-blue" stroke-width="2"/>
<text x="155" y="212" text-anchor="middle" font-size="13" class="t-blue">30</text>
<text x="155" y="244" text-anchor="middle" font-size="11" class="t-mute">[2]</text>
<path d="M104.5 209.6 A86 86 0 0 1 73.2 113.4 L109.3 125.2 A48 48 0 0 0 126.8 178.8 Z" class="s-blue f-blue" stroke-width="2"/>
<text x="91" y="166" text-anchor="middle" font-size="13" class="t-blue">40</text>
<text x="60" y="175" text-anchor="middle" font-size="11" class="t-mute">[3]</text>
<path d="M73.2 113.4 A86 86 0 0 1 155.0 54.0 L155.0 92.0 A48 48 0 0 0 109.3 125.2 Z" class="s-amber f-amber" stroke-width="2"/>
<text x="116" y="91" text-anchor="middle" font-size="13" class="t-amber">50</text>
<text x="96" y="63" text-anchor="middle" font-size="11" class="t-mute">[4]</text>
<text x="155" y="138" text-anchor="middle" font-size="12" class="t-green">F = 0</text>
<text x="155" y="155" text-anchor="middle" font-size="12" class="t-amber">R = 4</text>
<text x="155" y="30" text-anchor="middle" font-size="12" class="t-acc">Full case 1: FRONT = 0 and REAR = MAX − 1</text>
<path d="M465.0 54.0 A86 86 0 0 1 546.8 113.4 L510.7 125.2 A48 48 0 0 0 465.0 92.0 Z" class="s-blue f-blue" stroke-width="2"/>
<text x="504" y="91" text-anchor="middle" font-size="13" class="t-blue">60</text>
<text x="524" y="63" text-anchor="middle" font-size="11" class="t-mute">[0]</text>
<path d="M546.8 113.4 A86 86 0 0 1 515.5 209.6 L493.2 178.8 A48 48 0 0 0 510.7 125.2 Z" class="s-amber f-amber" stroke-width="2"/>
<text x="529" y="166" text-anchor="middle" font-size="13" class="t-amber">70</text>
<text x="560" y="175" text-anchor="middle" font-size="11" class="t-mute">[1]</text>
<path d="M515.5 209.6 A86 86 0 0 1 414.5 209.6 L436.8 178.8 A48 48 0 0 0 493.2 178.8 Z" class="s-green f-green" stroke-width="2"/>
<text x="465" y="212" text-anchor="middle" font-size="13" class="t-green">30</text>
<text x="465" y="244" text-anchor="middle" font-size="11" class="t-mute">[2]</text>
<path d="M414.5 209.6 A86 86 0 0 1 383.2 113.4 L419.3 125.2 A48 48 0 0 0 436.8 178.8 Z" class="s-blue f-blue" stroke-width="2"/>
<text x="401" y="166" text-anchor="middle" font-size="13" class="t-blue">40</text>
<text x="370" y="175" text-anchor="middle" font-size="11" class="t-mute">[3]</text>
<path d="M383.2 113.4 A86 86 0 0 1 465.0 54.0 L465.0 92.0 A48 48 0 0 0 419.3 125.2 Z" class="s-blue f-blue" stroke-width="2"/>
<text x="426" y="91" text-anchor="middle" font-size="13" class="t-blue">50</text>
<text x="406" y="63" text-anchor="middle" font-size="11" class="t-mute">[4]</text>
<text x="465" y="138" text-anchor="middle" font-size="12" class="t-green">F = 2</text>
<text x="465" y="155" text-anchor="middle" font-size="12" class="t-amber">R = 1</text>
<text x="465" y="30" text-anchor="middle" font-size="12" class="t-acc">Full case 2: FRONT = REAR + 1</text>
</g></svg>
<div class="box formula"><p class="t">Conditions to memorise (FRONT = REAR = −1 when empty)</p>
<ul>
<li><b>Empty:</b> FRONT = −1.</li>
<li><b>Full:</b> (FRONT = 0 and REAR = MAX − 1) <b>or</b> FRONT = REAR + 1. Both cases together: <b>(REAR + 1) % MAX = FRONT</b>.</li>
<li><b>Next index</b> (wrap): next(i) = (i + 1) % MAX, i.e. MAX − 1 is followed by 0.</li>
<li><b>Number of elements:</b> 0 if empty, otherwise <b>(REAR − FRONT + MAX) % MAX + 1</b>.</li>
<li>One element left: FRONT = REAR. Deleting it makes the queue empty, so set FRONT = REAR = −1.</li>
</ul></div>

<div class="box danger"><p class="t">Slide check: the full condition on slides 5 and 6 is incomplete</p>
<p>Your slides say the circular queue is full "only when front = 0 and rear = MAX − 1". That misses the second full case, <b>FRONT = REAR + 1</b> (rear has wrapped round and is just behind front, as in the right-hand ring above). A test program that uses only the slide's test (compiled and run with gcc) enqueues 10, 20, 30, 40, 50, dequeues twice, enqueues 60 and 70 (now FRONT = 2, REAR = 1, full), and then accepts 80: REAR becomes 2 = FRONT and 80 <b>overwrites 30</b>. Since FRONT = REAR, the program now believes it holds one element; 40, 50, 60 and 70 are lost. Always test both cases.</p></div>

<h2>3. Insertion: the three cases (slide 6)</h2>
<div class="cards">
<div class="card2 red"><b>Case 1: full</b>If FRONT = 0 and REAR = MAX − 1 (or FRONT = REAR + 1), report OVERFLOW.</div>
<div class="card2 green"><b>Case 2: normal</b>If REAR ≠ MAX − 1, increment REAR and insert the value. (If the queue was empty, set FRONT = REAR = 0 first.)</div>
<div class="card2 purple"><b>Case 3: wrap</b>If FRONT ≠ 0 and REAR = MAX − 1, the queue is not full, so set REAR = 0 and insert the new element there.</div>
</div>
<div class="box"><p class="t">Algorithm to insert an element in a circular queue (slide 7, with the complete full test)</p>
<p>Step 1: IF (FRONT = 0 and REAR = MAX − 1) OR FRONT = REAR + 1, write "OVERFLOW" and go to Step 4.<br>
Step 2: IF FRONT = −1 and REAR = −1, SET FRONT = REAR = 0<br>
&nbsp;&nbsp;&nbsp;&nbsp;ELSE IF REAR = MAX − 1 and FRONT ≠ 0, SET REAR = 0<br>
&nbsp;&nbsp;&nbsp;&nbsp;ELSE SET REAR = REAR + 1.<br>
Step 3: SET QUEUE[REAR] = VAL.<br>
Step 4: EXIT.</p></div>

<h2>4. Deletion: the three cases (slide 8)</h2>
<div class="cards">
<div class="card2 red"><b>Case 1: empty</b>If FRONT = −1 there are no elements: report UNDERFLOW.</div>
<div class="card2 amber"><b>Case 2: last element</b>If the queue is not empty and FRONT = REAR, after deleting the element the queue becomes empty, so set FRONT = REAR = −1.</div>
<div class="card2 purple"><b>Case 3: wrap</b>If the queue is not empty and FRONT = MAX − 1, after deleting, set FRONT = 0. Otherwise FRONT = FRONT + 1.</div>
</div>
<div class="box"><p class="t">Algorithm to delete an element from a circular queue (slide 9)</p>
<p>Step 1: IF FRONT = −1, write "UNDERFLOW" and go to Step 4.<br>
Step 2: SET VAL = QUEUE[FRONT].<br>
Step 3: IF FRONT = REAR, SET FRONT = REAR = −1<br>
&nbsp;&nbsp;&nbsp;&nbsp;ELSE IF FRONT = MAX − 1, SET FRONT = 0<br>
&nbsp;&nbsp;&nbsp;&nbsp;ELSE SET FRONT = FRONT + 1.<br>
Step 4: EXIT.</p></div>

<h2>5. Step through it on the ring</h2>
<div class="tool"><p class="tt">Circular queue ring <span>enqueue / dequeue, or step through the CAT-1 question</span></p>
<div class="row"><label>MAX <select data-x="max"><option>4</option><option selected>5</option><option>6</option><option>8</option></select></label>
<input data-x="val" placeholder="value (blank = random)" size="14">
<button type="button" class="btn p" data-x="enq">Enqueue</button><button type="button" class="btn" data-x="deq">Dequeue</button><button type="button" class="btn" data-x="reset">Reset</button></div>
<div class="row"><button type="button" class="btn" data-x="script">Load CAT-1 trace</button><button type="button" class="btn p" data-x="next">Next step</button><span data-x="prog"></span></div>
<div data-x="fig"></div>
<div class="out" data-x="why"></div>
<div class="out" data-x="out"></div>
<div class="out" data-x="log"></div>
</div>
<p>"Load CAT-1 trace" sets MAX = 5 and queues the exact operations of the CAT-1 question (one DEQUEUE, ENQUEUE 45, 56, 67, 87, 12, 23, two DEQUEUEs), followed by three extra ENQUEUEs (23, 99, 5) that show REAR wrapping to 0 and the FRONT = REAR + 1 full case. Each "Next step" names the case of the algorithm that fired.</p>

<h2>6. C implementation (slide style, tested with gcc)</h2>
<pre><code>#include &lt;stdio.h&gt;
#define MAX 5
int cq[MAX];
int front = -1, rear = -1;

void enqueue(int val) {
    if ((front == 0 &amp;&amp; rear == MAX - 1) || front == rear + 1) {
        printf("OVERFLOW (%d not inserted)\n", val); return;
    }
    if (front == -1) front = rear = 0;                 /* first element */
    else if (rear == MAX - 1 &amp;&amp; front != 0) rear = 0;  /* wrap around   */
    else rear = rear + 1;
    cq[rear] = val;
}
int dequeue() {
    if (front == -1) { printf("UNDERFLOW\n"); return -1; }
    int val = cq[front];
    if (front == rear) front = rear = -1;      /* last element removed */
    else if (front == MAX - 1) front = 0;      /* wrap around          */
    else front = front + 1;
    return val;
}
void display() {
    if (front == -1) { printf("QUEUE IS EMPTY\n"); return; }
    int i = front;
    while (1) {                                 /* walk round from front to rear */
        printf("%d ", cq[i]);
        if (i == rear) break;
        i = (i + 1) % MAX;
    }
    printf("\n");
}</code></pre>
<p>Running the CAT-1 sequence, plus three extra enqueues, through this code (with a status line after each call) prints the lines below; the remarks in brackets are added here, not printed:</p>
<pre><code>UNDERFLOW
   front=-1 rear=-1 : QUEUE IS EMPTY
   front=0 rear=0 : 45
   front=0 rear=1 : 45 56
   front=0 rear=2 : 45 56 67
   front=0 rear=3 : 45 56 67 87
   front=0 rear=4 : 45 56 67 87 12
OVERFLOW (23 not inserted)
   front=0 rear=4 : 45 56 67 87 12
dequeued 45
   front=1 rear=4 : 56 67 87 12
dequeued 56
   front=2 rear=4 : 67 87 12
   front=2 rear=0 : 67 87 12 23       (extra: enqueue 23 wraps REAR to 0)
   front=2 rear=1 : 67 87 12 23 99    (extra: enqueue 99, now FRONT = REAR + 1)
OVERFLOW (5 not inserted)</code></pre>
<p>Why does display not use <code>for (i = front; i &lt;= rear; i++)</code>? Because after a wrap REAR can be smaller than FRONT (FRONT = 2, REAR = 1), and that loop would print nothing. Walking with <code>i = (i + 1) % MAX</code> until <code>i == rear</code> handles both cases.</p>

<h3>The modulo version (shorter, same behaviour)</h3>
<pre><code>int isEmpty() { return front == -1; }
int isFull()  { return (rear + 1) % MAX == front; }
void enqueue(int x) {
    if (isFull()) { printf("OVERFLOW\n"); return; }
    if (isEmpty()) front = 0;
    rear = (rear + 1) % MAX;          /* 4 + 1 = 5, 5 % 5 = 0: the wrap */
    cq[rear] = x;
}
int dequeue() {
    if (isEmpty()) { printf("UNDERFLOW\n"); return -1; }
    int x = cq[front];
    if (front == rear) front = rear = -1;
    else front = (front + 1) % MAX;
    return x;
}
int size() { return isEmpty() ? 0 : (rear - front + MAX) % MAX + 1; }</code></pre>
<p>Tested: enqueue 10 to 50 gives size 5 and isFull = 1; three dequeues return 10 20 30; enqueue 60, 70 gives front = 3, rear = 1, size = 4; emptying prints 40 50 60 70 and resets both indexes to −1. Note that <code>(rear + 1) % MAX == front</code> covers both slide cases at once: with front = 0, rear = MAX − 1 it gives MAX % MAX = 0.</p>

<h2>7. Worked examples</h2>
<div class="box exam"><p class="t">Asked in CAT-1 E2+TE2 Winter 2025-26, Q3 (10 marks)</p>
<p>A circular queue is implemented using an array of size 5 and is initially empty. First perform a DEQUEUE. Then ENQUEUE 45, 56, 67, 87, 12 and 23. Then perform DEQUEUE twice. Trace each operation, show the result of every DEQUEUE call and the elements in the queue after each operation. Also write the algorithm or pseudocode for ENQUEUE and DEQUEUE on a circular queue.</p></div>

<div class="wex"><p class="lab">Worked example 1 (the CAT-1 question)</p>
<p class="q">Trace the operations above with MAX = 5, FRONT = REAR = −1 initially.</p>
<p class="sol">Solution</p>
<ol><li>DEQUEUE: FRONT = −1, so <b>UNDERFLOW</b>. Nothing changes.</li>
<li>ENQUEUE 45: empty, so FRONT = REAR = 0, Q[0] = 45. Queue: 45.</li>
<li>ENQUEUE 56, 67, 87, 12: REAR ≠ MAX − 1 each time, so REAR = 1, 2, 3, 4. Queue: 45 56 67 87 12.</li>
<li>ENQUEUE 23: FRONT = 0 and REAR = 4 = MAX − 1, so <b>OVERFLOW</b>; 23 is not inserted.</li>
<li>DEQUEUE: returns Q[0] = 45; FRONT ≠ REAR and FRONT ≠ MAX − 1, so FRONT = 1. Queue: 56 67 87 12.</li>
<li>DEQUEUE: returns 56; FRONT = 2. Queue: 67 87 12 (FRONT = 2, REAR = 4).</li></ol>
<p class="ans">Answer: DEQUEUE results: underflow, 45, 56. 23 overflows. Final queue 67 87 12 with FRONT = 2, REAR = 4. (Then write the two algorithms of sections 3 and 4.)</p></div>
<svg viewBox="0 0 300 250" class="fig" role="img" aria-label="Final state after the CAT trace: 67 at index 2 is front, 87 at 3, 12 at 4 is rear">
<g font-size="12">
<path d="M150.0 49.0 A86 86 0 0 1 231.8 108.4 L195.7 120.2 A48 48 0 0 0 150.0 87.0 Z" class="s-gray f-bg" stroke-width="2"/>
<text x="209" y="58" text-anchor="middle" font-size="11" class="t-mute">[0]</text>
<path d="M231.8 108.4 A86 86 0 0 1 200.5 204.6 L178.2 173.8 A48 48 0 0 0 195.7 120.2 Z" class="s-gray f-bg" stroke-width="2"/>
<text x="245" y="170" text-anchor="middle" font-size="11" class="t-mute">[1]</text>
<path d="M200.5 204.6 A86 86 0 0 1 99.5 204.6 L121.8 173.8 A48 48 0 0 0 178.2 173.8 Z" class="s-green f-green" stroke-width="2"/>
<text x="150" y="207" text-anchor="middle" font-size="13" class="t-green">67</text>
<text x="150" y="239" text-anchor="middle" font-size="11" class="t-mute">[2]</text>
<path d="M99.5 204.6 A86 86 0 0 1 68.2 108.4 L104.3 120.2 A48 48 0 0 0 121.8 173.8 Z" class="s-blue f-blue" stroke-width="2"/>
<text x="86" y="161" text-anchor="middle" font-size="13" class="t-blue">87</text>
<text x="55" y="170" text-anchor="middle" font-size="11" class="t-mute">[3]</text>
<path d="M68.2 108.4 A86 86 0 0 1 150.0 49.0 L150.0 87.0 A48 48 0 0 0 104.3 120.2 Z" class="s-amber f-amber" stroke-width="2"/>
<text x="111" y="86" text-anchor="middle" font-size="13" class="t-amber">12</text>
<text x="91" y="58" text-anchor="middle" font-size="11" class="t-mute">[4]</text>
<text x="150" y="133" text-anchor="middle" font-size="12" class="t-green">F = 2</text>
<text x="150" y="150" text-anchor="middle" font-size="12" class="t-amber">R = 4</text>
<text x="150" y="25" text-anchor="middle" font-size="12" class="t-acc">After the trace: 67 87 12</text>
</g></svg>
<div class="tw"><table><tr><th>#</th><th>Operation</th><th>Result</th><th>FRONT</th><th>REAR</th><th>[0]</th><th>[1]</th><th>[2]</th><th>[3]</th><th>[4]</th></tr>
<tr><td>1</td><td>DEQUEUE</td><td class="r">underflow</td><td>−1</td><td>−1</td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td>2</td><td>ENQ 45</td><td class="g">ok</td><td>0</td><td>0</td><td>45</td><td></td><td></td><td></td><td></td></tr>
<tr><td>3</td><td>ENQ 56</td><td class="g">ok</td><td>0</td><td>1</td><td>45</td><td>56</td><td></td><td></td><td></td></tr>
<tr><td>4</td><td>ENQ 67</td><td class="g">ok</td><td>0</td><td>2</td><td>45</td><td>56</td><td>67</td><td></td><td></td></tr>
<tr><td>5</td><td>ENQ 87</td><td class="g">ok</td><td>0</td><td>3</td><td>45</td><td>56</td><td>67</td><td>87</td><td></td></tr>
<tr><td>6</td><td>ENQ 12</td><td class="g">ok (full now)</td><td>0</td><td>4</td><td>45</td><td>56</td><td>67</td><td>87</td><td>12</td></tr>
<tr><td>7</td><td>ENQ 23</td><td class="r">overflow</td><td>0</td><td>4</td><td>45</td><td>56</td><td>67</td><td>87</td><td>12</td></tr>
<tr><td>8</td><td>DEQUEUE</td><td class="b">45</td><td>1</td><td>4</td><td></td><td>56</td><td>67</td><td>87</td><td>12</td></tr>
<tr><td>9</td><td>DEQUEUE</td><td class="b">56</td><td>2</td><td>4</td><td></td><td></td><td>67</td><td>87</td><td>12</td></tr>
</table></div>
<div class="box tip"><p class="t">Where the marks go</p><p>State your convention first (FRONT = REAR = −1 means empty, MAX = 5), then one row per operation with FRONT, REAR, the array and the result. Name the error cases in words ("underflow: queue empty", "overflow: FRONT = 0 and REAR = MAX − 1"). Finish with the two algorithms. A likely split: trace 6, algorithms 4.</p></div>

<div class="wex"><p class="lab">Worked example 2: REAR wraps (the case a linear queue cannot do)</p>
<p class="q">MAX = 5. Enqueue 10, 20, 30, 40, 50; dequeue twice; enqueue 60, 70, 80. Give FRONT, REAR and the order of service.</p>
<p class="sol">Solution</p>
<ol><li>After five enqueues: FRONT = 0, REAR = 4 (full).</li>
<li>Two dequeues return 10, 20: FRONT = 2.</li>
<li>Enqueue 60: REAR = MAX − 1 and FRONT ≠ 0, so REAR wraps to 0; Q[0] = 60.</li>
<li>Enqueue 70: REAR = 1; Q[1] = 70. Now FRONT = 2 = REAR + 1: full again.</li>
<li>Enqueue 80: FRONT = REAR + 1, so <b>OVERFLOW</b> (this is exactly the case the slide's test misses).</li></ol>
<p class="ans">Answer: FRONT = 2, REAR = 1; service order 30 40 50 60 70; 80 overflows.</p></div>

<div class="wex"><p class="lab">Worked example 3: both indexes wrap (MAX = 6)</p>
<p class="q">Enqueue 5, 10, 15, 20, 25; dequeue 3 times; enqueue 30, 35, 40, 45; dequeue 3 times; enqueue 50. Show FRONT and REAR after each group and the final contents.</p>
<p class="sol">Solution</p>
<ol><li>Five enqueues: FRONT = 0, REAR = 4.</li>
<li>Three dequeues (5, 10, 15): FRONT = 3, REAR = 4.</li>
<li>Enqueue 30: REAR = 5. Enqueue 35: REAR = MAX − 1, FRONT ≠ 0, so REAR = 0. Enqueue 40, 45: REAR = 1, 2. FRONT = 3 = REAR + 1: full, holding 20 25 30 35 40 45 (count (2 − 3 + 6) % 6 + 1 = 6).</li>
<li>Three dequeues: 20 (FRONT 4), 25 (FRONT 5), 30 (FRONT = MAX − 1, so FRONT wraps to 0).</li>
<li>Enqueue 50: REAR = 3.</li></ol>
<p class="ans">Answer: FRONT = 0, REAR = 3, queue 35 40 45 50 (the gcc run prints exactly this).</p></div>

<div class="wex"><p class="lab">Worked example 4: counting elements</p>
<p class="q">MAX = 8. Find the number of elements for (a) FRONT = 2, REAR = 6; (b) FRONT = 6, REAR = 2; (c) FRONT = 5, REAR = 4.</p>
<p class="sol">Solution</p>
<ol><li>(a) (6 − 2 + 8) % 8 + 1 = 12 % 8 + 1 = 4 + 1 = 5 (cells 2 to 6).</li>
<li>(b) (2 − 6 + 8) % 8 + 1 = 4 + 1 = 5 (cells 6, 7, 0, 1, 2).</li>
<li>(c) (4 − 5 + 8) % 8 + 1 = 7 + 1 = 8: FRONT = REAR + 1, so the queue is full.</li></ol>
<p class="ans">Answer: 5, 5, 8 (full).</p></div>

<div class="steps">
<div class="st"><b>Quick self-test: which case fires?</b> MAX = 5. Tap through.</div>
<div class="st">FRONT = −1, REAR = −1, enqueue 7 → <span class="tag green">empty case</span> FRONT = REAR = 0.</div>
<div class="st">FRONT = 3, REAR = 4, enqueue 7 → <span class="tag purple">wrap case</span> REAR = MAX − 1 and FRONT ≠ 0, so REAR = 0.</div>
<div class="st">FRONT = 3, REAR = 2, enqueue 7 → <span class="tag red">overflow</span> FRONT = REAR + 1.</div>
<div class="st">FRONT = 4, REAR = 1, dequeue → <span class="tag purple">wrap case</span> FRONT = MAX − 1, so after deleting Q[4], FRONT = 0.</div>
<div class="st">FRONT = 2, REAR = 2, dequeue → <span class="tag amber">last element</span> FRONT = REAR = −1 (empty).</div>
</div>

<h2>8. Linear queue vs circular queue</h2>
<div class="tw"><table>
<tr><th class="l">Point</th><th class="l">Linear queue</th><th class="l">Circular queue</th></tr>
<tr><td class="l">Arrangement</td><td class="l">cells in a straight line; REAR stops at MAX − 1</td><td class="l">MAX − 1 is followed by 0 (ring)</td></tr>
<tr><td class="l">Full test</td><td class="l">REAR = MAX − 1</td><td class="l">(FRONT = 0 and REAR = MAX − 1) or FRONT = REAR + 1</td></tr>
<tr><td class="l">Empty test</td><td class="l">FRONT = −1 or FRONT &gt; REAR</td><td class="l">FRONT = −1</td></tr>
<tr><td class="l">Freed cells</td><td class="l r">never reused: false overflow</td><td class="l g">reused after the wrap</td></tr>
<tr><td class="l">Index update</td><td class="l">i = i + 1</td><td class="l">i = (i + 1) % MAX</td></tr>
<tr><td class="l">Can REAR &lt; FRONT?</td><td class="l">only when empty</td><td class="l">yes, after a wrap</td></tr>
<tr><td class="l">Time per operation</td><td class="l">O(1)</td><td class="l">O(1)</td></tr>
<tr><td class="l">Uses</td><td class="l">simple one-pass buffers</td><td class="l">round-robin CPU scheduling, keyboard and IO buffers, traffic-light cycles</td></tr>
</table></div>

<div class="box note"><p class="t">Beyond the slides: two other conventions you may meet</p>
<ul>
<li><b>Count variable (Weiss):</b> start with FRONT = 0, REAR = MAX − 1, COUNT = 0. Enqueue: REAR = (REAR + 1) % MAX, store, COUNT++. Dequeue: take Q[FRONT], FRONT = (FRONT + 1) % MAX, COUNT−−. Empty: COUNT = 0; full: COUNT = MAX. (Tested: with MAX = 5, enqueue 1..6 overflows on 6.)</li>
<li><b>One slot kept empty:</b> start with FRONT = REAR = 0; empty when FRONT = REAR, full when (REAR + 1) % MAX = FRONT. Such a queue holds only MAX − 1 items, because otherwise "full" and "empty" would both look like FRONT = REAR.</li>
</ul>
<p>In the exam, use the slide convention (−1) unless the question fixes another, and say which one you are using.</p></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Checking only "FRONT = 0 and REAR = MAX − 1" for full (the slide's version): it misses FRONT = REAR + 1 and overwrites data.</li>
<li>Forgetting to reset FRONT = REAR = −1 when the last element is deleted. Then FRONT moves past REAR and the full test FRONT = REAR + 1 wrongly says "full" for an empty queue.</li>
<li>Writing <code>rear = rear + 1 % MAX</code>: % binds tighter than +, so this is rear + (1 % MAX) = rear + 1. Write <code>(rear + 1) % MAX</code>.</li>
<li>Displaying with <code>for (i = front; i &lt;= rear; i++)</code>: prints nothing after a wrap.</li>
<li>Counting elements as REAR − FRONT + 1 after a wrap: it can be negative. Use (REAR − FRONT + MAX) % MAX + 1.</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Why circular?</div><div class="bk">To reuse cells freed by deletions; a linear queue reports overflow at REAR = MAX − 1 even with free cells.</div></div>
<div class="flip"><div class="fr">Full test (both cases)</div><div class="bk">(FRONT = 0 and REAR = MAX − 1) or FRONT = REAR + 1, i.e. (REAR + 1) % MAX = FRONT.</div></div>
<div class="flip"><div class="fr">Empty test</div><div class="bk">FRONT = −1.</div></div>
<div class="flip"><div class="fr">Insertion wrap case</div><div class="bk">REAR = MAX − 1 and FRONT ≠ 0: set REAR = 0 and insert there.</div></div>
<div class="flip"><div class="fr">Deletion wrap case</div><div class="bk">FRONT = MAX − 1: after deleting, set FRONT = 0.</div></div>
<div class="flip"><div class="fr">Deleting the only element</div><div class="bk">FRONT = REAR: set both to −1.</div></div>
<div class="flip"><div class="fr">Number of elements</div><div class="bk">(REAR − FRONT + MAX) % MAX + 1 (0 if empty).</div></div>
<div class="flip"><div class="fr">Next index</div><div class="bk">(i + 1) % MAX.</div></div>
<div class="flip"><div class="fr">Slide error</div><div class="bk">Slides give only FRONT = 0 and REAR = MAX − 1 as "full"; FRONT = REAR + 1 is also full.</div></div>
<div class="flip"><div class="fr">CAT-1 answer (45 56 67 87 12 23)</div><div class="bk">underflow, then 23 overflows, dequeues give 45 and 56; final 67 87 12, F = 2, R = 4.</div></div>
</div>
`,
  quiz: [
    {q: 'The main advantage of a circular queue over a linear queue is that it', o: ['is faster per operation', 'reuses cells freed by deletions', 'allows insertion at both ends', 'needs no FRONT variable'], a: 1, w: 'Both are O(1); the circular queue wraps so freed cells before FRONT are used again.'},
    {q: 'With FRONT = REAR = −1 for empty, a circular queue of size MAX is full when', o: ['REAR == MAX − 1', 'FRONT == REAR', '(FRONT == 0 and REAR == MAX − 1) or FRONT == REAR + 1', 'FRONT == −1'], a: 2, w: 'Either the queue fills 0..MAX−1, or REAR has wrapped and sits just behind FRONT.'},
    {q: 'MAX = 5, FRONT = 3, REAR = 4. Enqueue 9. New REAR?', o: ['5', '0', '3', 'overflow'], a: 1, w: 'REAR = MAX − 1 and FRONT ≠ 0, so REAR wraps to 0.'},
    {q: 'MAX = 5, FRONT = 4, REAR = 1. After one dequeue, FRONT is', o: ['5', '0', '3', '−1'], a: 1, w: 'FRONT = MAX − 1, so after deleting Q[4] FRONT wraps to 0.'},
    {q: 'MAX = 5, FRONT = 2, REAR = 2. After one dequeue,', o: ['FRONT = 3, REAR = 2', 'FRONT = REAR = −1', 'FRONT = 0', 'underflow'], a: 1, w: 'FRONT = REAR means one element; deleting it empties the queue, so both are reset to −1.'},
    {q: 'MAX = 8, FRONT = 6, REAR = 2. Number of elements?', o: ['4', '5', '−3', '3'], a: 1, w: '(2 − 6 + 8) % 8 + 1 = 4 + 1 = 5: cells 6, 7, 0, 1, 2.'},
    {q: 'MAX = 8, FRONT = 5, REAR = 4. The queue is', o: ['empty', 'holding 1 item', 'full', 'invalid'], a: 2, w: 'FRONT = REAR + 1, so it is full: (4 − 5 + 8) % 8 + 1 = 8.'},
    {q: 'Which expression gives the next index after i in a circular queue?', o: ['i + 1 % MAX', '(i + 1) % MAX', '(i % MAX) + 1', 'i − 1'], a: 1, w: 'Without brackets % binds first, giving i + 1; (i + 1) % MAX wraps MAX − 1 to 0.'},
    {q: 'Size-5 circular queue, empty. DEQUEUE, then ENQUEUE 45, 56, 67, 87, 12, 23. What happens to 23?', o: ['stored at index 0', 'overflow', 'replaces 45', 'stored at index 5'], a: 1, w: 'After 12, FRONT = 0 and REAR = 4 = MAX − 1: the queue is full (CAT-1 question).'},
    {q: 'Continuing: two DEQUEUEs return', o: ['12 and 87', '45 and 56', '45 and 23', 'underflow twice'], a: 1, w: 'FIFO: the oldest elements 45 and 56 leave; FRONT becomes 2.'},
    {q: 'Spot the error: a circular queue checks only "FRONT == 0 and REAR == MAX − 1" for full. With FRONT = 2, REAR = 1, enqueue 80 will', o: ['report overflow', 'overwrite the element at FRONT', 'wrap to index 0', 'report underflow'], a: 1, w: 'REAR becomes 2 = FRONT and 80 overwrites it; the FRONT = REAR + 1 test was missing.'},
    {q: 'Why is "for (i = front; i &lt;= rear; i++)" wrong for displaying a circular queue?', o: ['it is too slow', 'after a wrap REAR &lt; FRONT, so nothing prints', 'it prints in reverse', 'it modifies FRONT'], a: 1, w: 'Walk with i = (i + 1) % MAX from FRONT until i == REAR instead.'},
    {q: 'In the "one slot empty" convention (FRONT = REAR = 0 initially), a queue of size MAX holds at most', o: ['MAX items', 'MAX − 1 items', 'MAX + 1 items', 'MAX / 2 items'], a: 1, w: 'One cell is sacrificed so that full ((REAR+1)%MAX == FRONT) and empty (FRONT == REAR) differ.'},
    {q: 'Which application naturally uses a circular queue?', o: ['undo/redo', 'round-robin CPU scheduling', 'recursion', 'expression conversion'], a: 1, w: 'Round robin cycles through ready processes in a ring; the others use stacks.'},
    {q: 'Time complexity of enqueue in a circular queue of n elements is', o: ['O(n)', 'O(1)', 'O(log n)', 'O(n) only when wrapping'], a: 1, w: 'The wrap is one assignment or one % operation, never a shift.'},
    {q: 'MAX = 6: enqueue 5,10,15,20,25; dequeue ×3; enqueue 30,35,40,45. Then FRONT and REAR are', o: ['3 and 2', '0 and 5', '3 and 6', '2 and 3'], a: 0, w: 'REAR goes 4 → 5 → 0 → 1 → 2 while FRONT stays 3; FRONT = REAR + 1, so the queue is full.'}
  ],
  exam: [
    {q: 'Consider a circular queue implemented using an array of size 5, initially empty. First perform a DEQUEUE. Then ENQUEUE 45, 56, 67, 87, 12 and 23. Then perform DEQUEUE twice. Trace each operation, show the result of every DEQUEUE call and the elements present after each operation. Also write the algorithm or pseudocode for ENQUEUE and DEQUEUE on a circular queue. (10 marks) [Asked in CAT-1 E2+TE2 Winter 2025-26, Q3]', m: 10, ans: String.raw`<p><b>Convention.</b> QUEUE[0..4], MAX = 5, FRONT = REAR = −1 (empty). Full: (FRONT = 0 and REAR = MAX − 1) or FRONT = REAR + 1.</p>
<div class="tw"><table><tr><th>Operation</th><th>Result</th><th>FRONT</th><th>REAR</th><th class="l">Queue (front → rear)</th></tr>
<tr><td>DEQUEUE</td><td class="r">UNDERFLOW (FRONT = −1)</td><td>−1</td><td>−1</td><td class="l">empty</td></tr>
<tr><td>ENQ 45</td><td>first element</td><td>0</td><td>0</td><td class="l">45</td></tr>
<tr><td>ENQ 56</td><td>REAR + 1</td><td>0</td><td>1</td><td class="l">45 56</td></tr>
<tr><td>ENQ 67</td><td>REAR + 1</td><td>0</td><td>2</td><td class="l">45 56 67</td></tr>
<tr><td>ENQ 87</td><td>REAR + 1</td><td>0</td><td>3</td><td class="l">45 56 67 87</td></tr>
<tr><td>ENQ 12</td><td>REAR + 1, now full</td><td>0</td><td>4</td><td class="l">45 56 67 87 12</td></tr>
<tr><td>ENQ 23</td><td class="r">OVERFLOW (FRONT = 0, REAR = 4)</td><td>0</td><td>4</td><td class="l">45 56 67 87 12</td></tr>
<tr><td>DEQUEUE</td><td class="b">45</td><td>1</td><td>4</td><td class="l">56 67 87 12</td></tr>
<tr><td>DEQUEUE</td><td class="b">56</td><td>2</td><td>4</td><td class="l">67 87 12</td></tr></table></div>
<p><b>ENQUEUE(VAL)</b>: Step 1: IF (FRONT = 0 AND REAR = MAX − 1) OR FRONT = REAR + 1, print OVERFLOW, go to Step 4. Step 2: IF FRONT = −1, SET FRONT = REAR = 0; ELSE IF REAR = MAX − 1 (and FRONT ≠ 0), SET REAR = 0; ELSE SET REAR = REAR + 1. Step 3: QUEUE[REAR] = VAL. Step 4: EXIT.</p>
<p><b>DEQUEUE</b>: Step 1: IF FRONT = −1, print UNDERFLOW, go to Step 4. Step 2: VAL = QUEUE[FRONT]. Step 3: IF FRONT = REAR, SET FRONT = REAR = −1; ELSE IF FRONT = MAX − 1, SET FRONT = 0; ELSE FRONT = FRONT + 1. Step 4: return VAL.</p>
<p>Note: after the two dequeues, cells 0 and 1 are free, so a further ENQUEUE 23 would succeed with REAR wrapping to 0. Marking: trace 6 (with the underflow and overflow stated), algorithms 4.</p>`},
    {q: 'Write a C program to implement a circular queue using an array with enqueue, dequeue and display operations. (10 marks)', m: 10, ans: String.raw`<pre><code>#include &lt;stdio.h&gt;
#define MAX 5
int cq[MAX], front = -1, rear = -1;
void enqueue(int val) {
    if ((front == 0 &amp;&amp; rear == MAX - 1) || front == rear + 1) { printf("OVERFLOW\n"); return; }
    if (front == -1) front = rear = 0;
    else if (rear == MAX - 1) rear = 0;
    else rear++;
    cq[rear] = val;
}
int dequeue() {
    if (front == -1) { printf("UNDERFLOW\n"); return -1; }
    int val = cq[front];
    if (front == rear) front = rear = -1;
    else if (front == MAX - 1) front = 0;
    else front++;
    return val;
}
void display() {
    if (front == -1) { printf("EMPTY\n"); return; }
    int i = front;
    while (1) { printf("%d ", cq[i]); if (i == rear) break; i = (i + 1) % MAX; }
    printf("\n");
}
int main() {
    int ch, x;
    do {
        printf("1.Enqueue 2.Dequeue 3.Display 4.Exit: ");
        scanf("%d", &amp;ch);
        if (ch == 1) { scanf("%d", &amp;x); enqueue(x); }
        else if (ch == 2) { x = dequeue(); if (x != -1) printf("Deleted %d\n", x); }
        else if (ch == 3) display();
    } while (ch != 4);
    return 0;
}</code></pre>
<p>Marking: full and empty tests 2, enqueue with wrap 3, dequeue with reset and wrap 3, display walking round 1, menu 1.</p>`},
    {q: 'Differentiate a linear queue and a circular queue. Why does a linear array queue waste space? Illustrate with an example. (5 marks)', m: 5, ans: String.raw`<div class="tw"><table><tr><th class="l">Linear queue</th><th class="l">Circular queue</th></tr>
<tr><td class="l">Cells in a straight line; REAR stops at MAX − 1</td><td class="l">Position MAX − 1 is followed by position 0</td></tr>
<tr><td class="l">Full: REAR = MAX − 1</td><td class="l">Full: (FRONT = 0 and REAR = MAX − 1) or FRONT = REAR + 1</td></tr>
<tr><td class="l">Empty: FRONT = −1 or FRONT &gt; REAR</td><td class="l">Empty: FRONT = −1</td></tr>
<tr><td class="l">Freed cells never reused</td><td class="l">Freed cells reused after the wrap</td></tr></table></div>
<p><b>Waste (2 marks).</b> Size 5: enqueue 5 items (REAR = 4), dequeue 3 (FRONT = 3). Cells 0 to 2 are free but the next enqueue reports overflow because REAR = MAX − 1. In a circular queue REAR wraps to 0 and the item is stored. Marking: 3 for the differences, 2 for the example.</p>`},
    {q: 'A circular queue has size 6 and is initially empty. Perform: enqueue 5, 10, 15, 20, 25; dequeue 3 times; enqueue 30, 35, 40, 45; dequeue 3 times; enqueue 50. Show FRONT, REAR and the contents after each operation. Is the queue full at any point? (8 marks)', m: 8, ans: String.raw`<div class="tw"><table><tr><th>Operation</th><th>FRONT</th><th>REAR</th><th class="l">Queue (front → rear)</th><th class="l">Note</th></tr>
<tr><td>enq 5, 10, 15, 20, 25</td><td>0</td><td>4</td><td class="l">5 10 15 20 25</td><td class="l"></td></tr>
<tr><td>deq ×3</td><td>3</td><td>4</td><td class="l">20 25</td><td class="l">deleted 5, 10, 15</td></tr>
<tr><td>enq 30</td><td>3</td><td>5</td><td class="l">20 25 30</td><td class="l">REAR = MAX − 1 now</td></tr>
<tr><td>enq 35</td><td>3</td><td>0</td><td class="l">20 25 30 35</td><td class="l">REAR wraps</td></tr>
<tr><td>enq 40</td><td>3</td><td>1</td><td class="l">20 25 30 35 40</td><td class="l"></td></tr>
<tr><td>enq 45</td><td>3</td><td>2</td><td class="l">20 25 30 35 40 45</td><td class="l g">FULL: FRONT = REAR + 1</td></tr>
<tr><td>deq</td><td>4</td><td>2</td><td class="l">25 30 35 40 45</td><td class="l">deleted 20</td></tr>
<tr><td>deq</td><td>5</td><td>2</td><td class="l">30 35 40 45</td><td class="l">deleted 25</td></tr>
<tr><td>deq</td><td>0</td><td>2</td><td class="l">35 40 45</td><td class="l">deleted 30; FRONT wraps</td></tr>
<tr><td>enq 50</td><td>0</td><td>3</td><td class="l">35 40 45 50</td><td class="l"></td></tr></table></div>
<p>The queue is full after enqueue 45 (count = (2 − 3 + 6) % 6 + 1 = 6). Final: FRONT = 0, REAR = 3, four elements.</p>`},
    {q: 'Your class slides state that "the circular queue will be full only when front = 0 and rear = MAX − 1". Is this complete? Justify with an example and give the correct condition. (5 marks)', m: 5, ans: String.raw`<p><b>No (1 mark).</b> A circular queue is also full when REAR has wrapped round and is just behind FRONT: FRONT = REAR + 1.</p>
<p><b>Example (3 marks).</b> MAX = 5: enqueue 10, 20, 30, 40, 50; dequeue twice (FRONT = 2); enqueue 60 (REAR wraps to 0) and 70 (REAR = 1). All 5 cells are used, but FRONT = 2 ≠ 0, so the slide's test says "not full". Enqueue 80 then sets REAR = 2 = FRONT and overwrites 30; with FRONT = REAR the queue now appears to hold one element, and 40, 50, 60, 70 are lost.</p>
<p><b>Correct condition (1 mark).</b> Full ⇔ (FRONT = 0 and REAR = MAX − 1) or FRONT = REAR + 1, equivalently (REAR + 1) % MAX = FRONT.</p>`},
    {q: 'Derive a formula for the number of elements in a circular queue in terms of FRONT, REAR and MAX, and use it for MAX = 10 with (FRONT, REAR) = (3, 8), (8, 3) and (7, 6). (4 marks)', m: 4, ans: String.raw`<p><b>Derivation (2 marks).</b> Elements occupy FRONT, FRONT + 1, ..., REAR going round. If REAR ≥ FRONT the count is REAR − FRONT + 1. If REAR &lt; FRONT (wrapped), it is (MAX − FRONT) + (REAR + 1) = REAR − FRONT + MAX + 1. Both are covered by $n = (\text{REAR} - \text{FRONT} + \text{MAX}) \bmod \text{MAX} + 1$ for a non-empty queue (n = 0 when FRONT = −1).</p>
<p><b>Values (2 marks).</b> (3, 8): (5 + 10) mod 10 + 1 = 6. (8, 3): (−5 + 10) mod 10 + 1 = 6. (7, 6): (−1 + 10) mod 10 + 1 = 10, i.e. full (FRONT = REAR + 1).</p>`},
    {q: 'Explain the "count variable" implementation of a circular queue. Write enqueue and dequeue and state the full and empty conditions. (5 marks)', m: 5, ans: String.raw`<p><b>Idea (1 mark).</b> Keep FRONT, REAR and COUNT (number of elements). Start with FRONT = 0, REAR = MAX − 1, COUNT = 0. Full: COUNT = MAX. Empty: COUNT = 0. No special first-element or last-element cases are needed.</p>
<pre><code>void enq(int x) {
    if (count == MAX) { printf("OVERFLOW\n"); return; }
    rear = (rear + 1) % MAX; q[rear] = x; count++;
}
int deq() {
    if (count == 0) { printf("UNDERFLOW\n"); return -1; }
    int x = q[front]; front = (front + 1) % MAX; count--; return x;
}</code></pre>
<p>(3 marks.) <b>Check (1 mark):</b> MAX = 5, enqueue 1..6: the sixth overflows; two dequeues give 1, 2; enqueue 7, 8 gives FRONT = 2, REAR = 1, COUNT = 5; emptying prints 3 4 5 7 8.</p>`}
  ],
  init: function (root) {
    var selMax = root.querySelector('[data-x=max]'), inp = root.querySelector('[data-x=val]');
    var fig = root.querySelector('[data-x=fig]'), why = root.querySelector('[data-x=why]'), out = root.querySelector('[data-x=out]'), logEl = root.querySelector('[data-x=log]'), prog = root.querySelector('[data-x=prog]');
    var MAX = 5, front = -1, rear = -1, mem = [], log = [], script = [], si = 0;
    function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
    function occ(i) {
      if (front === -1) return false;
      if (front <= rear) return i >= front && i <= rear;
      return i >= front || i <= rear;
    }
    function count() { return front === -1 ? 0 : (rear - front + MAX) % MAX + 1; }
    function draw() {
      var cx = 160, cy = 150, R = 100, r = 56, s = '<svg viewBox="0 0 320 300" class="fig" role="img" aria-label="Circular queue ring">';
      for (var i = 0; i < MAX; i++) {
        var a0 = -Math.PI / 2 + i * 2 * Math.PI / MAX, a1 = a0 + 2 * Math.PI / MAX, am = (a0 + a1) / 2;
        var p = function (rad, ang) { return (cx + rad * Math.cos(ang)).toFixed(1) + ' ' + (cy + rad * Math.sin(ang)).toFixed(1); };
        var cls = 's-gray f-bg', tc = 't-mute';
        if (occ(i)) { if (i === front) { cls = 's-green f-green'; tc = 't-green'; } else if (i === rear) { cls = 's-amber f-amber'; tc = 't-amber'; } else { cls = 's-blue f-blue'; tc = 't-blue'; } }
        s += '<path d="M' + p(R, a0) + ' A' + R + ' ' + R + ' 0 0 1 ' + p(R, a1) + ' L' + p(r, a1) + ' A' + r + ' ' + r + ' 0 0 0 ' + p(r, a0) + ' Z" class="' + cls + '" stroke-width="2"/>';
        var tx = cx + (R + r) / 2 * Math.cos(am), ty = cy + (R + r) / 2 * Math.sin(am);
        if (mem[i] !== undefined) s += '<text x="' + tx.toFixed(0) + '" y="' + (ty + 5).toFixed(0) + '" text-anchor="middle" font-size="13" class="' + (occ(i) ? tc : 't-mute') + '"' + (occ(i) ? '' : ' opacity="0.45"') + '>' + esc(mem[i]) + '</text>';
        var lx = cx + (R + 16) * Math.cos(am), ly = cy + (R + 16) * Math.sin(am);
        var lab = '[' + i + ']' + (i === front ? ' F' : '') + (i === rear ? ' R' : '');
        s += '<text x="' + lx.toFixed(0) + '" y="' + (ly + 4).toFixed(0) + '" text-anchor="middle" font-size="11" class="' + (i === front ? 't-green' : (i === rear ? 't-amber' : 't-mute')) + '">' + lab + '</text>';
      }
      s += '<text x="' + cx + '" y="' + (cy - 4) + '" text-anchor="middle" font-size="13" class="t-green">FRONT = ' + front + '</text>';
      s += '<text x="' + cx + '" y="' + (cy + 14) + '" text-anchor="middle" font-size="13" class="t-amber">REAR = ' + rear + '</text>';
      fig.innerHTML = s + '</svg>';
      var items = [];
      if (front !== -1) { var j = front; for (var k = 0; k < MAX; k++) { items.push(esc(mem[j])); if (j === rear) break; j = (j + 1) % MAX; } }
      var full = (front === 0 && rear === MAX - 1) || front === rear + 1;
      out.innerHTML = 'count = ' + count() + ' · isEmpty = ' + (front === -1) + ' · isFull = ' + full + ' · queue (front → rear): ' + (items.length ? items.join(' ') : 'empty');
      logEl.innerHTML = log.length ? log.slice(-6).join('<br>') : 'create(): FRONT = REAR = −1';
      prog.innerHTML = script.length ? ' step ' + si + ' of ' + script.length : '';
    }
    function add(t, c) { log.push('<span class="tag ' + c + '">' + t + '</span>'); }
    function enq(v) {
      v = String(v).slice(0, 5);
      if (front === 0 && rear === MAX - 1) { why.innerHTML = 'Case 1 (full): FRONT = 0 and REAR = MAX − 1 = ' + (MAX - 1) + ', so OVERFLOW. ' + esc(v) + ' is not inserted.'; add('enqueue(' + esc(v) + '): OVERFLOW', 'red'); return; }
      if (front !== -1 && front === rear + 1) { why.innerHTML = 'Case 1 (full): FRONT = REAR + 1 (' + front + ' = ' + rear + ' + 1), so OVERFLOW. The slide-only test would have overwritten Q[' + front + '].'; add('enqueue(' + esc(v) + '): OVERFLOW', 'red'); return; }
      if (front === -1) { front = 0; rear = 0; why.innerHTML = 'Queue was empty: SET FRONT = REAR = 0, then QUEUE[0] = ' + esc(v) + '.'; }
      else if (rear === MAX - 1) { rear = 0; why.innerHTML = 'Case 3 (wrap): REAR = MAX − 1 and FRONT ≠ 0, so SET REAR = 0 and insert ' + esc(v) + ' there.'; }
      else { rear++; why.innerHTML = 'Case 2: REAR ≠ MAX − 1, so REAR = REAR + 1 = ' + rear + ' and QUEUE[' + rear + '] = ' + esc(v) + '.'; }
      mem[rear] = v; add('enqueue(' + esc(v) + '): REAR → ' + rear, 'green');
    }
    function deq() {
      if (front === -1) { why.innerHTML = 'Case 1: FRONT = −1, the queue is empty: UNDERFLOW.'; add('dequeue(): UNDERFLOW', 'red'); return; }
      var v = mem[front];
      if (front === rear) { why.innerHTML = 'Case 2: FRONT = REAR, so ' + esc(v) + ' was the only element; after deleting it SET FRONT = REAR = −1.'; front = -1; rear = -1; }
      else if (front === MAX - 1) { why.innerHTML = 'Case 3 (wrap): FRONT = MAX − 1, so after deleting ' + esc(v) + ' SET FRONT = 0.'; front = 0; }
      else { front++; why.innerHTML = 'Normal case: delete ' + esc(v) + ', FRONT = FRONT + 1 = ' + front + '.'; }
      add('dequeue(): returns ' + esc(v), 'blue');
    }
    function reset(keepScript) { MAX = parseInt(selMax.value, 10) || 5; front = -1; rear = -1; mem = []; log = []; if (!keepScript) { script = []; si = 0; } why.innerHTML = 'Empty queue: FRONT = REAR = −1.'; draw(); }
    root.querySelector('[data-x=enq]').addEventListener('click', function () {
      var v = String(inp.value || '').trim(); if (!v) v = String(Math.floor(Math.random() * 90) + 10);
      enq(v); inp.value = ''; draw();
    });
    root.querySelector('[data-x=deq]').addEventListener('click', function () { deq(); draw(); });
    root.querySelector('[data-x=reset]').addEventListener('click', function () { reset(false); });
    selMax.addEventListener('change', function () { reset(false); });
    root.querySelector('[data-x=script]').addEventListener('click', function () {
      selMax.value = '5';
      script = [['d'], ['e', 45], ['e', 56], ['e', 67], ['e', 87], ['e', 12], ['e', 23], ['d'], ['d'], ['e', 23], ['e', 99], ['e', 5]];
      si = 0; reset(true);
      why.innerHTML = 'CAT-1 trace loaded (MAX = 5). Press Next step.';
      draw();
    });
    root.querySelector('[data-x=next]').addEventListener('click', function () {
      if (!script.length) { why.innerHTML = 'Press "Load CAT-1 trace" first, or use Enqueue / Dequeue.'; return; }
      if (si >= script.length) { why.innerHTML = 'Trace finished. Final queue shown above. Press Load to run it again.'; return; }
      var op = script[si++];
      if (op[0] === 'e') enq(op[1]); else deq();
      if (si === 7) why.innerHTML += ' (This ends the ENQUEUEs of the CAT question.)';
      if (si === 9) why.innerHTML += ' End of the CAT-1 question: results underflow, 45, 56; queue 67 87 12. Extra steps follow.';
      draw();
    });
    reset(false);
  }
});
COURSE.lessons.push({
  id: 'm1-10',
  mod: 1,
  title: 'Deque (double-ended queue): input-restricted and output-restricted',
  min: 35,
  html: String.raw`
<p class="lead">A deque relaxes the queue rule: items may be inserted or deleted at <b>either</b> end, but never in the middle. Restrict one side and you get the two variants your slides name, the input-restricted and the output-restricted deque; restrict both sides and you get back a stack or a queue.</p>

<h2>1. What is a deque?</h2>
<div class="box def"><p class="t">Definition (your class slides, slide 10)</p>
<p>A <b>deque</b> (pronounced "deck", short for <b>d</b>ouble-<b>e</b>nded <b>que</b>ue; also called a <b>head-tail linked list</b>) is a list in which elements can be inserted or deleted at <b>either end</b> (front or back). No element can be added to or deleted from the middle. In memory a deque is implemented using either a <b>circular array</b> or a <b>circular doubly linked list</b>. Two pointers, <b>LEFT</b> and <b>RIGHT</b>, point to the two ends; the elements extend from the LEFT end to the RIGHT end, and since it is circular, Deque[N − 1] is followed by Deque[0].</p></div>

<svg viewBox="0 0 620 170" class="fig" role="img" aria-label="Deque: insert and delete arrows at both the LEFT and the RIGHT end, nothing in the middle">
<g font-size="12">
<rect x="190" y="65" width="60" height="40" rx="6" class="s-green f-green" stroke-width="2"/><text x="220" y="90" text-anchor="middle" class="t-green">A</text>
<rect x="250" y="65" width="60" height="40" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="280" y="90" text-anchor="middle" class="t-blue">B</text>
<rect x="310" y="65" width="60" height="40" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="340" y="90" text-anchor="middle" class="t-blue">C</text>
<rect x="370" y="65" width="60" height="40" rx="6" class="s-amber f-amber" stroke-width="2"/><text x="400" y="90" text-anchor="middle" class="t-amber">D</text>
<text x="220" y="125" text-anchor="middle" class="t-green">LEFT (front)</text>
<text x="400" y="125" text-anchor="middle" class="t-amber">RIGHT (back)</text>
<line x1="80" y1="72" x2="176" y2="72" class="s-purple" stroke-width="2"/><polygon points="174,66 186,72 174,78" class="d-purple"/>
<text x="100" y="62" text-anchor="middle" class="t-purple">push_front</text>
<line x1="186" y1="98" x2="90" y2="98" class="s-red" stroke-width="2"/><polygon points="92,92 80,98 92,104" class="d-red"/>
<text x="110" y="120" text-anchor="middle" class="t-red">pop_front</text>
<line x1="540" y1="72" x2="444" y2="72" class="s-purple" stroke-width="2"/><polygon points="446,66 434,72 446,78" class="d-purple"/>
<text x="520" y="62" text-anchor="middle" class="t-purple">push_back</text>
<line x1="434" y1="98" x2="530" y2="98" class="s-red" stroke-width="2"/><polygon points="528,92 540,98 528,104" class="d-red"/>
<text x="510" y="120" text-anchor="middle" class="t-red">pop_back</text>
<text x="310" y="35" text-anchor="middle" class="t-mute">both ends are open; the middle (B, C) cannot be touched</text>
<text x="310" y="155" text-anchor="middle" class="t-mute">stored in a circular array, so Deque[N − 1] is followed by Deque[0]</text>
</g></svg>

<h2>2. Operations on a deque (slide 11)</h2>
<div class="tw"><table>
<tr><th class="l">Operation</th><th class="l">Meaning</th><th class="l">Pointer change (circular array)</th><th>Time</th></tr>
<tr><td class="l"><b>push_front(x)</b></td><td class="l">insert x at the front</td><td class="l">LEFT moves back: LEFT = (LEFT − 1 + N) % N</td><td>O(1)</td></tr>
<tr><td class="l"><b>push_back(x)</b></td><td class="l">insert x at the back</td><td class="l">RIGHT moves on: RIGHT = (RIGHT + 1) % N</td><td>O(1)</td></tr>
<tr><td class="l"><b>pop_front()</b></td><td class="l">remove the front element</td><td class="l">LEFT = (LEFT + 1) % N</td><td>O(1)</td></tr>
<tr><td class="l"><b>pop_back()</b></td><td class="l">remove the back element</td><td class="l">RIGHT = (RIGHT − 1 + N) % N</td><td>O(1)</td></tr>
<tr><td class="l">peek_front() / peek_back()</td><td class="l">read an end without removing</td><td class="l">none</td><td>O(1)</td></tr>
<tr><td class="l">size() / isEmpty()</td><td class="l">count / empty test</td><td class="l">none</td><td>O(1)</td></tr>
</table></div>
<p>The two new moves compared with a circular queue are <b>push_front</b> (LEFT goes backwards, wrapping from 0 to N − 1) and <b>pop_back</b> (RIGHT goes backwards, wrapping from 0 to N − 1). The full and empty tests are exactly those of the circular queue.</p>

<h2>3. The two variants (slide 12)</h2>
<svg viewBox="0 0 640 220" class="fig" role="img" aria-label="Input-restricted deque: insert at one end only, delete at both. Output-restricted deque: delete at one end only, insert at both.">
<g font-size="12">
<text x="160" y="22" text-anchor="middle" class="t-acc">Input-restricted deque</text>
<rect x="80" y="70" width="160" height="40" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="160" y="95" text-anchor="middle" class="t-blue">10 20 30</text>
<line x1="76" y1="90" x2="22" y2="90" class="s-red" stroke-width="2"/><polygon points="24,84 12,90 24,96" class="d-red"/>
<text x="40" y="62" text-anchor="middle" class="t-red">delete</text>
<line x1="300" y1="78" x2="254" y2="78" class="s-purple" stroke-width="2"/><polygon points="256,72 244,78 256,84" class="d-purple"/>
<text x="285" y="64" text-anchor="middle" class="t-purple">insert</text>
<line x1="244" y1="102" x2="290" y2="102" class="s-red" stroke-width="2"/><polygon points="288,96 300,102 288,108" class="d-red"/>
<text x="285" y="126" text-anchor="middle" class="t-red">delete</text>
<text x="160" y="160" text-anchor="middle" class="t-mute">insertion at ONE end (rear) only</text>
<text x="160" y="178" text-anchor="middle" class="t-mute">deletion at BOTH ends</text>
<text x="480" y="22" text-anchor="middle" class="t-acc">Output-restricted deque</text>
<rect x="400" y="70" width="160" height="40" rx="6" class="s-teal f-teal" stroke-width="2"/><text x="480" y="95" text-anchor="middle" class="t-teal">10 20 30</text>
<line x1="396" y1="78" x2="342" y2="78" class="s-red" stroke-width="2"/><polygon points="344,72 332,78 344,84" class="d-red"/>
<text x="360" y="64" text-anchor="middle" class="t-red">delete</text>
<line x1="342" y1="102" x2="388" y2="102" class="s-purple" stroke-width="2"/><polygon points="386,96 398,102 386,108" class="d-purple"/>
<text x="360" y="126" text-anchor="middle" class="t-purple">insert</text>
<line x1="620" y1="90" x2="574" y2="90" class="s-purple" stroke-width="2"/><polygon points="576,84 564,90 576,96" class="d-purple"/>
<text x="600" y="62" text-anchor="middle" class="t-purple">insert</text>
<text x="480" y="160" text-anchor="middle" class="t-mute">deletion at ONE end (front) only</text>
<text x="480" y="178" text-anchor="middle" class="t-mute">insertion at BOTH ends</text>
<text x="320" y="208" text-anchor="middle" class="t-mute">Restrict both sides to one end: same end gives a stack, opposite ends give a queue</text>
</g></svg>
<div class="cards">
<div class="card2 blue"><b>Input-restricted deque (IRD)</b>Insertions can be done only at one of the ends, while deletions can be done from both ends. Operations: push_back, pop_front, pop_back.</div>
<div class="card2 teal"><b>Output-restricted deque (ORD)</b>Deletions can be done only at one of the ends, while insertions can be done at both ends. Operations: push_front, push_back, pop_front.</div>
<div class="card2 amber"><b>Deque as a stack</b>Use only push_back and pop_back (one end): LIFO.</div>
<div class="card2 green"><b>Deque as a queue</b>Use only push_back and pop_front (opposite ends): FIFO.</div>
</div>
<div class="box tip"><p class="t">Memory trick</p><p>The <b>restricted</b> word tells you what is limited to <b>one</b> end. Input-restricted: input (insertion) at one end. Output-restricted: output (deletion) at one end. The other operation is free at both ends.</p></div>

<h2>4. C implementation on a circular array (tested with gcc)</h2>
<pre><code>#include &lt;stdio.h&gt;
#define N 5
int dq[N];
int left = -1, right = -1;          /* LEFT = front end, RIGHT = rear end */

int isEmpty() { return left == -1; }
int isFull()  { return (left == 0 &amp;&amp; right == N - 1) || left == right + 1; }
int size()    { return isEmpty() ? 0 : (right - left + N) % N + 1; }

void push_front(int x) {                     /* insert at LEFT end */
    if (isFull()) { printf("OVERFLOW\n"); return; }
    if (isEmpty()) left = right = 0;
    else if (left == 0) left = N - 1;        /* wrap backwards */
    else left = left - 1;
    dq[left] = x;
}
void push_back(int x) {                      /* insert at RIGHT end */
    if (isFull()) { printf("OVERFLOW\n"); return; }
    if (isEmpty()) left = right = 0;
    else if (right == N - 1) right = 0;      /* wrap forwards */
    else right = right + 1;
    dq[right] = x;
}
int pop_front() {                            /* delete at LEFT end */
    if (isEmpty()) { printf("UNDERFLOW\n"); return -1; }
    int x = dq[left];
    if (left == right) left = right = -1;    /* deque became empty */
    else if (left == N - 1) left = 0;
    else left = left + 1;
    return x;
}
int pop_back() {                             /* delete at RIGHT end */
    if (isEmpty()) { printf("UNDERFLOW\n"); return -1; }
    int x = dq[right];
    if (left == right) left = right = -1;
    else if (right == 0) right = N - 1;
    else right = right - 1;
    return x;
}
int peek_front() { return isEmpty() ? -1 : dq[left]; }
int peek_back()  { return isEmpty() ? -1 : dq[right]; }</code></pre>
<p>For an <b>input-restricted</b> deque simply leave out push_front; for an <b>output-restricted</b> deque leave out pop_back. Display walks from LEFT to RIGHT with <code>i = (i + 1) % N</code>, exactly as in the circular queue.</p>

<div class="tool"><p class="tt">Deque simulator <span>circular array, N = 5; choose a variant</span></p>
<div class="row"><label>Type <select data-x="mode"><option value="g">general deque</option><option value="i">input-restricted</option><option value="o">output-restricted</option></select></label>
<input data-x="val" placeholder="value (blank = random)" size="12"></div>
<div class="row"><button type="button" class="btn p" data-x="pf">push_front</button><button type="button" class="btn p" data-x="pb">push_back</button><button type="button" class="btn" data-x="of">pop_front</button><button type="button" class="btn" data-x="ob">pop_back</button><button type="button" class="btn" data-x="reset">Reset</button></div>
<div data-x="fig"></div>
<div class="out" data-x="out"></div>
<div class="out" data-x="log"></div>
</div>

<h2>5. Worked examples</h2>
<div class="wex"><p class="lab">Worked example 1: tracing a deque in a circular array</p>
<p class="q">N = 5, LEFT = RIGHT = −1. Perform push_back(10), push_back(20), push_front(5), push_front(1), pop_back(), push_back(30), push_back(40), push_front(0), pop_front(), pop_front(). Give LEFT, RIGHT and the contents after each step.</p>
<p class="sol">Solution</p>
<ol><li>push_back(10): empty, LEFT = RIGHT = 0. Deque: 10.</li>
<li>push_back(20): RIGHT = 1. Deque: 10 20.</li>
<li>push_front(5): LEFT = 0, so it wraps backwards to N − 1 = 4; dq[4] = 5. Deque: 5 10 20 (LEFT = 4, RIGHT = 1).</li>
<li>push_front(1): LEFT = 3. Deque: 1 5 10 20 (LEFT = 3, RIGHT = 1).</li>
<li>pop_back(): returns 20; RIGHT = 0. Deque: 1 5 10.</li>
<li>push_back(30): RIGHT = 1; push_back(40): RIGHT = 2. Deque: 1 5 10 30 40. LEFT = 3 = RIGHT + 1: full.</li>
<li>push_front(0): full, so <b>OVERFLOW</b>.</li>
<li>pop_front(): returns 1, LEFT = 4. pop_front(): returns 5, LEFT = N − 1, so it wraps to 0.</li></ol>
<p class="ans">Answer: final deque 10 30 40, LEFT = 0, RIGHT = 2; popped 20, 1, 5; one overflow. (The gcc run prints the same, with peek_front 10 and peek_back 40.)</p></div>
<svg viewBox="0 0 320 260" class="fig" role="img" aria-label="Deque in a circular array of size 5: LEFT = 3 holds 1, then 5 at 4, 10 at 0, 20 at 1 where RIGHT = 1; cell 2 free">
<g font-size="12">
<path d="M160.0 54.0 A86 86 0 0 1 241.8 113.4 L205.7 125.2 A48 48 0 0 0 160.0 92.0 Z" class="s-blue f-blue" stroke-width="2"/>
<text x="199" y="91" text-anchor="middle" font-size="13" class="t-blue">10</text>
<text x="219" y="63" text-anchor="middle" font-size="11" class="t-mute">[0]</text>
<path d="M241.8 113.4 A86 86 0 0 1 210.5 209.6 L188.2 178.8 A48 48 0 0 0 205.7 125.2 Z" class="s-amber f-amber" stroke-width="2"/>
<text x="224" y="166" text-anchor="middle" font-size="13" class="t-amber">20</text>
<text x="255" y="175" text-anchor="middle" font-size="11" class="t-mute">[1]</text>
<path d="M210.5 209.6 A86 86 0 0 1 109.5 209.6 L131.8 178.8 A48 48 0 0 0 188.2 178.8 Z" class="s-gray f-bg" stroke-width="2"/>
<text x="160" y="244" text-anchor="middle" font-size="11" class="t-mute">[2]</text>
<path d="M109.5 209.6 A86 86 0 0 1 78.2 113.4 L114.3 125.2 A48 48 0 0 0 131.8 178.8 Z" class="s-green f-green" stroke-width="2"/>
<text x="96" y="166" text-anchor="middle" font-size="13" class="t-green">1</text>
<text x="65" y="175" text-anchor="middle" font-size="11" class="t-mute">[3]</text>
<path d="M78.2 113.4 A86 86 0 0 1 160.0 54.0 L160.0 92.0 A48 48 0 0 0 114.3 125.2 Z" class="s-blue f-blue" stroke-width="2"/>
<text x="121" y="91" text-anchor="middle" font-size="13" class="t-blue">5</text>
<text x="101" y="63" text-anchor="middle" font-size="11" class="t-mute">[4]</text>
<text x="160" y="30" text-anchor="middle" font-size="12" class="t-acc">After push_front(1): 1 5 10 20</text>
<text x="160" y="138" text-anchor="middle" font-size="12" class="t-green">LEFT = 3</text>
<text x="160" y="155" text-anchor="middle" font-size="12" class="t-amber">RIGHT = 1</text>
</g></svg>

<div class="wex"><p class="lab">Worked example 2: which outputs can an input-restricted deque give?</p>
<p class="q">1, 2, 3, 4 arrive in this order and are inserted only at the rear of an input-restricted deque; deletions may be from either end at any time. Can the output (a) 4 1 3 2 and (b) 4 2 1 3 be produced?</p>
<p class="sol">Solution</p>
<ol><li>To output 4 first, all four must be inside, inserted at the rear only: the deque is 1 2 3 4 (front to rear).</li>
<li>(a) Delete 4 (rear), 1 (front), 3 (rear), 2: <b>possible</b>.</li>
<li>(b) After deleting 4 the deque is 1 2 3. The next output must be 2, but the ends are 1 and 3: <b>impossible</b>.</li>
<li>A brute-force check of all 24 orders shows exactly two are impossible for an IRD: 4 2 1 3 and 4 2 3 1 (22 are possible).</li></ol>
<p class="ans">Answer: (a) possible, (b) impossible.</p></div>

<div class="wex"><p class="lab">Worked example 3: which outputs can an output-restricted deque give?</p>
<p class="q">1, 2, 3, 4 arrive in order and may be inserted at either end of an output-restricted deque; deletions only from the front. Can it produce (a) 4 2 1 3, (b) 4 1 3 2?</p>
<p class="sol">Solution</p>
<ol><li>Output is read from the front, so the order of output is the front-to-rear order of the deque at the time of deletion. To output 4 first, 4 must be inserted at the front after 1, 2, 3 are all inside.</li>
<li>(a) Insert 1; insert 2 at the front (2 1); insert 3 at the rear (2 1 3); insert 4 at the front (4 2 1 3). Delete four times: 4 2 1 3. <b>Possible</b>.</li>
<li>(b) 1, 2, 3 must be arranged as 1 3 2 from front to rear. 2 is placed next to 1 (front or rear), so it is at an end; 3 is then added at an end, so 3 can never sit between 1 and 2. <b>Impossible</b>.</li>
<li>Brute force: exactly two orders are impossible for an ORD: 4 1 3 2 and 4 2 3 1.</li></ol>
<p class="ans">Answer: (a) possible, (b) impossible. Note 4 2 1 3 is impossible for an IRD but possible for an ORD.</p></div>

<div class="steps">
<div class="st"><b>IRD producing 2 4 3 1</b> (insert at rear only, delete from either end). Input order 1 2 3 4.</div>
<div class="st">insert 1, insert 2 → deque 1 2. Delete from the rear: output <b>2</b>. Deque 1.</div>
<div class="st">insert 3, insert 4 → deque 1 3 4. Delete from the rear: output <b>4</b>. Deque 1 3.</div>
<div class="st">Delete from the rear: output <b>3</b>. Deque 1.</div>
<div class="st">Delete: output <b>1</b>. <span class="hl-g">Output 2 4 3 1 achieved.</span> (A plain stack could also do this one; try 1 4 2 3 next: a stack cannot, an IRD can: insert 1 delete front, insert 2 3 4, delete rear 4, then front 2, then 3.)</div>
</div>

<div class="wex"><p class="lab">Worked example 4: checking a palindrome with a deque</p>
<p class="q">Use a deque to test whether a word reads the same backwards. Trace "madam" and "queue".</p>
<p class="sol">Solution</p>
<ol><li>push_back every character. Then repeatedly pop_front and pop_back and compare, while 2 or more characters remain.</li>
<li>"madam": m = m, a = a, then only d is left: palindrome.</li>
<li>"queue": q vs e differ at the first comparison: not a palindrome.</li></ol>
<p class="ans">Answer: madam is a palindrome, queue is not (tested: madam, level, abba, a are palindromes; queue is not).</p></div>
<pre><code>int isPalindrome(const char *s) {
    L = 0; R = -1;
    for (int i = 0; s[i]; i++) d[++R] = s[i];     /* push_back every char */
    while (R - L + 1 &gt; 1) {                         /* 2 or more left */
        char a = d[L++];                            /* pop_front */
        char b = d[R--];                            /* pop_back  */
        if (a != b) return 0;
    }
    return 1;
}</code></pre>

<h2>6. Comparison of the queue family so far</h2>
<div class="tw"><table>
<tr><th class="l">Structure</th><th class="l">Insert at</th><th class="l">Delete at</th><th class="l">Note</th></tr>
<tr><td class="l">Stack</td><td class="l">top</td><td class="l">top</td><td class="l">LIFO</td></tr>
<tr><td class="l">Linear queue</td><td class="l">rear</td><td class="l">front</td><td class="l">FIFO; false overflow</td></tr>
<tr><td class="l">Circular queue</td><td class="l">rear (wraps)</td><td class="l">front (wraps)</td><td class="l">FIFO; reuses space</td></tr>
<tr class="hl"><td class="l">Deque</td><td class="l">both ends</td><td class="l">both ends</td><td class="l">can act as stack or queue</td></tr>
<tr><td class="l">Input-restricted deque</td><td class="l">one end</td><td class="l">both ends</td><td class="l">22 of 24 outputs of 1..4</td></tr>
<tr><td class="l">Output-restricted deque</td><td class="l">both ends</td><td class="l">one end</td><td class="l">22 of 24 outputs of 1..4</td></tr>
<tr><td class="l">Priority queue (next lesson)</td><td class="l">anywhere (by priority)</td><td class="l">highest priority</td><td class="l">not FIFO across priorities</td></tr>
</table></div>

<div class="box note"><p class="t">Beyond the syllabus: where deques are used</p><p>Undo lists with a size limit (add at one end, drop the oldest from the other), the "sliding window maximum" technique, work-stealing schedulers in multi-core systems, and the A-Steal job scheduling algorithm. C++ provides <code>std::deque</code>.</p></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Mixing up the variants: input-restricted limits <b>insertion</b> to one end; output-restricted limits <b>deletion</b> to one end.</li>
<li>Decrementing LEFT below 0 in push_front: when LEFT = 0 it must wrap to N − 1 (or use (LEFT − 1 + N) % N). Writing <code>(left - 1) % N</code> in C gives −1, because % of a negative number is negative in C.</li>
<li>Forgetting that pop_back must wrap RIGHT from 0 to N − 1.</li>
<li>Saying a deque allows insertion in the middle: it does not (that would be a general list).</li>
<li>Confusing "deque" (double-ended queue, noun) with "dequeue" (the delete operation, verb).</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Deque</div><div class="bk">Insertion and deletion at both ends, none in the middle. Pronounced "deck". Also called a head-tail linked list.</div></div>
<div class="flip"><div class="fr">How is a deque stored?</div><div class="bk">Circular array or circular doubly linked list, with LEFT and RIGHT pointers.</div></div>
<div class="flip"><div class="fr">Input-restricted deque</div><div class="bk">Insert at one end only; delete at both ends.</div></div>
<div class="flip"><div class="fr">Output-restricted deque</div><div class="bk">Delete at one end only; insert at both ends.</div></div>
<div class="flip"><div class="fr">push_front when LEFT = 0</div><div class="bk">LEFT wraps to N − 1.</div></div>
<div class="flip"><div class="fr">pop_back when RIGHT = 0</div><div class="bk">RIGHT wraps to N − 1.</div></div>
<div class="flip"><div class="fr">Deque as a stack / queue</div><div class="bk">Stack: insert and delete at the same end. Queue: insert at one end, delete at the other.</div></div>
<div class="flip"><div class="fr">Impossible outputs of 1 2 3 4</div><div class="bk">IRD: 4 2 1 3 and 4 2 3 1. ORD: 4 1 3 2 and 4 2 3 1.</div></div>
<div class="flip"><div class="fr">Time of every deque operation</div><div class="bk">O(1).</div></div>
</div>
`,
  quiz: [
    {q: 'A deque allows', o: ['insertion at the rear, deletion at the front only', 'insertion and deletion at both ends', 'insertion anywhere', 'deletion of the highest priority only'], a: 1, w: 'Double-ended queue: both ends are open, the middle is not.'},
    {q: 'In an input-restricted deque', o: ['insertion at one end, deletion at both ends', 'deletion at one end, insertion at both ends', 'insertion and deletion at one end', 'no deletions'], a: 0, w: 'The input (insertion) is the restricted operation.'},
    {q: 'In an output-restricted deque', o: ['insertion at one end only', 'deletion at one end only, insertion at both', 'both operations at one end', 'deletion at both ends only'], a: 1, w: 'The output (deletion) is restricted to one end.'},
    {q: 'Your slides say a deque is implemented using', o: ['a stack and a queue', 'a circular array or a circular doubly linked list', 'a binary tree', 'a hash table'], a: 1, w: 'Slide 10: circular array or circular doubly linked list, with LEFT and RIGHT pointers.'},
    {q: 'A deque used only with push_back and pop_back behaves as', o: ['a queue', 'a stack', 'a priority queue', 'a circular queue'], a: 1, w: 'Insertion and deletion at the same end gives LIFO.'},
    {q: 'A deque used only with push_back and pop_front behaves as', o: ['a queue', 'a stack', 'an output-restricted deque only', 'nothing useful'], a: 0, w: 'Insert at one end, delete at the other: FIFO.'},
    {q: 'N = 5, LEFT = 0, RIGHT = 2. After push_front(7), LEFT is', o: ['−1', '4', '1', '3'], a: 1, w: 'LEFT = 0 wraps backwards to N − 1 = 4.'},
    {q: 'N = 5, LEFT = 3, RIGHT = 0. After pop_back(), RIGHT is', o: ['−1', '1', '4', '3'], a: 2, w: 'RIGHT = 0 wraps backwards to N − 1 = 4.'},
    {q: 'In C, (left − 1) % N with left = 0 and N = 5 evaluates to', o: ['4', '−1', '0', '5'], a: 1, w: 'C keeps the sign of the dividend, so −1 % 5 = −1. Use (left − 1 + N) % N.'},
    {q: 'Inputs 1 2 3 4 into an input-restricted deque. Which output is impossible?', o: ['4 1 3 2', '4 2 1 3', '1 2 3 4', '2 4 3 1'], a: 1, w: 'With 1 2 3 4 inside, after removing 4 the ends are 1 and 3, so 2 cannot come next.'},
    {q: 'Inputs 1 2 3 4 into an output-restricted deque (delete at front). Which output is impossible?', o: ['4 2 1 3', '4 1 3 2', '1 2 3 4', '2 1 3 4'], a: 1, w: '1 and 2 are always adjacent once both are in, so 3 cannot end up between them.'},
    {q: 'Which output of 1 2 3 4 is impossible for BOTH restricted deques?', o: ['4 2 3 1', '4 1 3 2', '4 2 1 3', '3 1 2 4'], a: 0, w: 'Brute force: IRD fails on 4213 and 4231; ORD fails on 4132 and 4231. The common one is 4 2 3 1.'},
    {q: 'The deque is full when (LEFT, RIGHT start at −1)', o: ['LEFT = RIGHT', '(LEFT = 0 and RIGHT = N − 1) or LEFT = RIGHT + 1', 'RIGHT = N − 1', 'LEFT = −1'], a: 1, w: 'Same full test as the circular queue.'},
    {q: '"Dequeue" and "deque" mean', o: ['the same thing', 'dequeue is the delete operation; deque is the double-ended queue', 'deque is the delete operation', 'both are priority queues'], a: 1, w: 'Similar spelling, different meanings: one is an operation, the other a data structure.'},
    {q: 'Checking a palindrome with a deque compares', o: ['top with bottom of a stack', 'pop_front with pop_back repeatedly', 'every pair of characters', 'pop_front with the next pop_front'], a: 1, w: 'Remove one character from each end and compare until one or zero remain.'}
  ],
  exam: [
    {q: 'What is a deque? Explain input-restricted and output-restricted deques with neat diagrams. (5 marks)', m: 5, ans: String.raw`<p><b>Deque (2 marks).</b> A double-ended queue: a linear list in which elements can be inserted or deleted at either end (front/LEFT or back/RIGHT) but not in the middle. Implemented with a circular array or a circular doubly linked list, with pointers LEFT and RIGHT; Deque[N − 1] is followed by Deque[0]. Operations: push_front, push_back, pop_front, pop_back, peek_front, peek_back, size, isEmpty.</p>
<p><b>Input-restricted deque (1.5 marks).</b> Insertion only at one end (say the rear); deletion at both ends. Diagram: one insert arrow at the rear, delete arrows at both ends.</p>
<p><b>Output-restricted deque (1.5 marks).</b> Deletion only at one end (say the front); insertion at both ends. Diagram: one delete arrow at the front, insert arrows at both ends.</p>`},
    {q: 'Write C functions for push_front, push_back, pop_front and pop_back on a deque stored in a circular array of size N. (10 marks)', m: 10, ans: String.raw`<pre><code>int dq[N], left = -1, right = -1;
int isEmpty() { return left == -1; }
int isFull()  { return (left == 0 &amp;&amp; right == N - 1) || left == right + 1; }
void push_front(int x) {
    if (isFull()) { printf("OVERFLOW\n"); return; }
    if (isEmpty()) left = right = 0;
    else if (left == 0) left = N - 1;
    else left--;
    dq[left] = x;
}
void push_back(int x) {
    if (isFull()) { printf("OVERFLOW\n"); return; }
    if (isEmpty()) left = right = 0;
    else if (right == N - 1) right = 0;
    else right++;
    dq[right] = x;
}
int pop_front() {
    if (isEmpty()) { printf("UNDERFLOW\n"); return -1; }
    int x = dq[left];
    if (left == right) left = right = -1;
    else if (left == N - 1) left = 0;
    else left++;
    return x;
}
int pop_back() {
    if (isEmpty()) { printf("UNDERFLOW\n"); return -1; }
    int x = dq[right];
    if (left == right) left = right = -1;
    else if (right == 0) right = N - 1;
    else right--;
    return x;
}</code></pre>
<p>Marking: full/empty tests 2, each function 2 (wrap cases must be handled). All operations O(1).</p>`},
    {q: 'A deque of size 5 is initially empty. Show LEFT, RIGHT and the contents after: push_back(10), push_back(20), push_front(5), push_front(1), pop_back(), push_back(30), push_back(40), push_front(0), pop_front(), pop_front(). (6 marks)', m: 6, ans: String.raw`<div class="tw"><table><tr><th>Operation</th><th>LEFT</th><th>RIGHT</th><th class="l">Deque (LEFT → RIGHT)</th><th class="l">Note</th></tr>
<tr><td>push_back 10</td><td>0</td><td>0</td><td class="l">10</td><td class="l">first element</td></tr>
<tr><td>push_back 20</td><td>0</td><td>1</td><td class="l">10 20</td><td class="l"></td></tr>
<tr><td>push_front 5</td><td>4</td><td>1</td><td class="l">5 10 20</td><td class="l">LEFT wraps 0 → 4</td></tr>
<tr><td>push_front 1</td><td>3</td><td>1</td><td class="l">1 5 10 20</td><td class="l"></td></tr>
<tr><td>pop_back</td><td>3</td><td>0</td><td class="l">1 5 10</td><td class="l">returns 20</td></tr>
<tr><td>push_back 30</td><td>3</td><td>1</td><td class="l">1 5 10 30</td><td class="l"></td></tr>
<tr><td>push_back 40</td><td>3</td><td>2</td><td class="l">1 5 10 30 40</td><td class="l">full (LEFT = RIGHT + 1)</td></tr>
<tr><td>push_front 0</td><td>3</td><td>2</td><td class="l">1 5 10 30 40</td><td class="l r">OVERFLOW</td></tr>
<tr><td>pop_front</td><td>4</td><td>2</td><td class="l">5 10 30 40</td><td class="l">returns 1</td></tr>
<tr><td>pop_front</td><td>0</td><td>2</td><td class="l">10 30 40</td><td class="l">returns 5; LEFT wraps 4 → 0</td></tr></table></div>`},
    {q: 'The numbers 1, 2, 3, 4 arrive in that order. Using (i) an input-restricted deque (insert at rear only) and (ii) an output-restricted deque (delete at front only), state with reasons whether each of these outputs is possible: 4 1 3 2 and 4 2 1 3. (6 marks)', m: 6, ans: String.raw`<p><b>(i) IRD.</b> To output 4 first, 1 2 3 4 must all be inside, in that order from front to rear. <b>4 1 3 2</b>: delete 4 (rear), 1 (front), 3 (rear), 2: possible. <b>4 2 1 3</b>: after 4 the ends are 1 and 3, so 2 cannot be next: impossible.</p>
<p><b>(ii) ORD.</b> Output order is the front-to-rear order of the deque. <b>4 2 1 3</b>: insert 1; 2 at front (2 1); 3 at rear (2 1 3); 4 at front (4 2 1 3); delete all: possible. <b>4 1 3 2</b>: needs 1 3 2 inside, but 2 is placed beside 1 and 3 can only go to an end, so 3 can never be between 1 and 2: impossible.</p>
<p>(3 marks each part.) Of the 24 orders, each restricted deque can produce 22; IRD fails on 4213 and 4231, ORD on 4132 and 4231.</p>`},
    {q: 'Explain how a deque can be used as (a) a stack and (b) a queue, and give one application of a deque. (4 marks)', m: 4, ans: String.raw`<p>(a) <b>Stack</b> (1.5 marks): use only push_back and pop_back (or only push_front and pop_front); insertion and deletion at the same end gives LIFO.</p>
<p>(b) <b>Queue</b> (1.5 marks): use push_back for enqueue and pop_front for dequeue; opposite ends give FIFO.</p>
<p><b>Application</b> (1 mark): palindrome checking: push_back all characters, then compare pop_front with pop_back until at most one remains ("madam" passes, "queue" fails). Other answers: undo list with a size limit, sliding-window maximum, work-stealing job schedulers.</p>`},
    {q: 'List the types of queues on your slides and compare them in a table (where insertion and deletion happen, key property). (5 marks)', m: 5, ans: String.raw`<div class="tw"><table><tr><th class="l">Type</th><th class="l">Insert</th><th class="l">Delete</th><th class="l">Key property</th></tr>
<tr><td class="l">Linear queue</td><td class="l">rear</td><td class="l">front</td><td class="l">FIFO; freed cells not reused</td></tr>
<tr><td class="l">Circular queue</td><td class="l">rear, wraps with % MAX</td><td class="l">front, wraps</td><td class="l">FIFO; reuses space</td></tr>
<tr><td class="l">Deque (IRD, ORD)</td><td class="l">both ends (IRD: one)</td><td class="l">both ends (ORD: one)</td><td class="l">can act as stack or queue</td></tr>
<tr><td class="l">Priority queue</td><td class="l">by priority</td><td class="l">highest priority first</td><td class="l">FIFO among equal priorities</td></tr></table></div>
<p>1 mark per row plus 1 for naming the four types (slide 2 of Types of queues).</p>`}
  ],
  init: function (root) {
    var selMode = root.querySelector('[data-x=mode]'), inp = root.querySelector('[data-x=val]');
    var fig = root.querySelector('[data-x=fig]'), out = root.querySelector('[data-x=out]'), logEl = root.querySelector('[data-x=log]');
    var N = 5, L = -1, R = -1, mem = [], log = [];
    function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
    function empty() { return L === -1; }
    function full() { return (L === 0 && R === N - 1) || L === R + 1; }
    function occ(i) { if (L === -1) return false; if (L <= R) return i >= L && i <= R; return i >= L || i <= R; }
    function draw() {
      var cw = 60, s = '<svg viewBox="0 0 400 110" class="fig" role="img" aria-label="Deque in a circular array of 5 cells">';
      for (var i = 0; i < N; i++) {
        var x = 50 + i * cw, cls = 's-gray f-bg', tc = 't-mute';
        if (occ(i)) { if (i === L) { cls = 's-green f-green'; tc = 't-green'; } else if (i === R) { cls = 's-amber f-amber'; tc = 't-amber'; } else { cls = 's-blue f-blue'; tc = 't-blue'; } }
        s += '<rect x="' + x + '" y="28" width="' + cw + '" height="34" class="' + cls + '" stroke-width="2"/>';
        s += '<text x="' + (x + cw / 2) + '" y="20" text-anchor="middle" font-size="11" class="t-mute">' + i + '</text>';
        if (occ(i) && mem[i] !== undefined) s += '<text x="' + (x + cw / 2) + '" y="50" text-anchor="middle" font-size="13" class="' + tc + '">' + esc(mem[i]) + '</text>';
      }
      if (L !== -1) {
        s += '<text x="' + (50 + L * cw + cw / 2) + '" y="82" text-anchor="middle" font-size="12" class="t-green">LEFT</text>';
        s += '<text x="' + (50 + R * cw + cw / 2) + '" y="' + (L === R ? 98 : 82) + '" text-anchor="middle" font-size="12" class="t-amber">RIGHT</text>';
      }
      s += '<text x="200" y="106" text-anchor="middle" font-size="11" class="t-mute">cell 4 is followed by cell 0</text>';
      fig.innerHTML = s + '</svg>';
      var items = [];
      if (L !== -1) { var j = L; for (var k = 0; k < N; k++) { items.push(esc(mem[j])); if (j === R) break; j = (j + 1) % N; } }
      out.innerHTML = 'LEFT = ' + L + ' · RIGHT = ' + R + ' · size = ' + items.length + ' · full = ' + full() + ' · deque (LEFT → RIGHT): ' + (items.length ? items.join(' ') : 'empty');
      logEl.innerHTML = log.length ? log.slice(-6).join('<br>') : 'LEFT = RIGHT = −1 (empty)';
    }
    function add(t, c) { log.push('<span class="tag ' + c + '">' + t + '</span>'); }
    function allowed(op) {
      var m = selMode.value;
      if (m === 'i' && op === 'pf') { add('push_front not allowed: input-restricted deque inserts at the rear only', 'amber'); return false; }
      if (m === 'o' && op === 'ob') { add('pop_back not allowed: output-restricted deque deletes at the front only', 'amber'); return false; }
      return true;
    }
    function val() { var v = String(inp.value || '').trim(); if (!v) v = String(Math.floor(Math.random() * 90) + 10); inp.value = ''; return v.slice(0, 4); }
    function push(front) {
      var v = val();
      if (full()) { add((front ? 'push_front(' : 'push_back(') + esc(v) + '): OVERFLOW', 'red'); return; }
      if (empty()) { L = 0; R = 0; mem[0] = v; add((front ? 'push_front(' : 'push_back(') + esc(v) + '): first element, LEFT = RIGHT = 0', 'green'); return; }
      if (front) { var nl = L === 0 ? N - 1 : L - 1; add('push_front(' + esc(v) + '): LEFT ' + L + ' → ' + nl + (L === 0 ? ' (wraps backwards)' : ''), 'green'); L = nl; mem[L] = v; }
      else { var nr = R === N - 1 ? 0 : R + 1; add('push_back(' + esc(v) + '): RIGHT ' + R + ' → ' + nr + (R === N - 1 ? ' (wraps)' : ''), 'green'); R = nr; mem[R] = v; }
    }
    function pop(front) {
      if (empty()) { add((front ? 'pop_front' : 'pop_back') + '(): UNDERFLOW', 'red'); return; }
      var v = front ? mem[L] : mem[R];
      if (L === R) { L = -1; R = -1; add((front ? 'pop_front' : 'pop_back') + '(): returns ' + esc(v) + ', deque now empty', 'blue'); return; }
      if (front) { var nl = L === N - 1 ? 0 : L + 1; add('pop_front(): returns ' + esc(v) + ', LEFT ' + L + ' → ' + nl, 'blue'); L = nl; }
      else { var nr = R === 0 ? N - 1 : R - 1; add('pop_back(): returns ' + esc(v) + ', RIGHT ' + R + ' → ' + nr + (R === 0 ? ' (wraps backwards)' : ''), 'blue'); R = nr; }
    }
    root.querySelector('[data-x=pf]').addEventListener('click', function () { if (allowed('pf')) push(true); draw(); });
    root.querySelector('[data-x=pb]').addEventListener('click', function () { push(false); draw(); });
    root.querySelector('[data-x=of]').addEventListener('click', function () { pop(true); draw(); });
    root.querySelector('[data-x=ob]').addEventListener('click', function () { if (allowed('ob')) pop(false); draw(); });
    function reset() { L = -1; R = -1; mem = []; log = []; draw(); }
    root.querySelector('[data-x=reset]').addEventListener('click', reset);
    selMode.addEventListener('change', reset);
    reset();
  }
});
COURSE.lessons.push({
  id: 'm1-11',
  mod: 1,
  title: 'Priority queue: array (unordered) and ordered implementations',
  min: 40,
  hy: true,
  html: String.raw`
<p class="lead">In a priority queue every element carries a priority, and the element with the highest priority leaves first, no matter when it arrived. Arrival order only breaks ties. The same few lines of array code can be organised two ways: append fast and search on delete (unordered), or insert in sorted place and delete instantly (ordered).</p>

<h2>1. What is a priority queue?</h2>
<div class="box def"><p class="t">Definition (your class slides, slide 13)</p>
<p>A <b>priority queue</b> is an extension of a queue with these properties:</p>
<ul><li>Every item has a <b>priority</b> associated with it.</li>
<li>An element with <b>high priority is dequeued before</b> an element with low priority.</li>
<li>If two elements have the <b>same priority</b>, they are served according to their <b>order in the queue</b> (FIFO).</li></ul>
<p>Typical operations: <b>insert(item, priority)</b>, <b>getHighestPriority()</b> (return the highest-priority item), <b>deleteHighestPriority()</b> (remove it).</p></div>
<div class="box warn"><p class="t">Which number is "high priority"?</p><p>Textbooks differ. Weiss and most OS books use <b>smaller number = higher priority</b> (priority 1 runs before priority 3; the operation is called deleteMin). Some questions say "larger value = higher priority". <b>Always state the convention in your answer.</b> In this lesson: smaller number = higher priority, unless a question says otherwise.</p></div>

<svg viewBox="0 0 620 200" class="fig" role="img" aria-label="Priority queue: jobs with priorities 3, 1, 2, 1, 3 inside; the job with priority 1 that arrived first leaves first">
<g font-size="12">
<rect x="150" y="50" width="320" height="90" rx="12" class="s-purple f-purple" stroke-width="2"/>
<text x="310" y="40" text-anchor="middle" class="t-purple">priority queue (smaller number = higher priority)</text>
<g>
<rect x="165" y="75" width="50" height="40" rx="6" class="s-gray f-bg" stroke-width="2"/><text x="190" y="93" text-anchor="middle" class="t-mute">A</text><text x="190" y="108" text-anchor="middle" font-size="11" class="t-mute">p3</text>
<rect x="225" y="75" width="50" height="40" rx="6" class="s-green f-green" stroke-width="2"/><text x="250" y="93" text-anchor="middle" class="t-green">B</text><text x="250" y="108" text-anchor="middle" font-size="11" class="t-green">p1</text>
<rect x="285" y="75" width="50" height="40" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="310" y="93" text-anchor="middle" class="t-blue">C</text><text x="310" y="108" text-anchor="middle" font-size="11" class="t-blue">p2</text>
<rect x="345" y="75" width="50" height="40" rx="6" class="s-teal f-teal" stroke-width="2"/><text x="370" y="93" text-anchor="middle" class="t-teal">D</text><text x="370" y="108" text-anchor="middle" font-size="11" class="t-teal">p1</text>
<rect x="405" y="75" width="50" height="40" rx="6" class="s-gray f-bg" stroke-width="2"/><text x="430" y="93" text-anchor="middle" class="t-mute">E</text><text x="430" y="108" text-anchor="middle" font-size="11" class="t-mute">p3</text>
</g>
<line x1="20" y1="95" x2="140" y2="95" class="s-acc" stroke-width="2"/><polygon points="138,89 150,95 138,101" class="d-acc"/>
<text x="80" y="85" text-anchor="middle" class="t-acc">insert(item, p)</text>
<text x="80" y="115" text-anchor="middle" class="t-mute">arrival A B C D E</text>
<line x1="480" y1="95" x2="590" y2="95" class="s-green" stroke-width="2"/><polygon points="588,89 600,95 588,101" class="d-green"/>
<text x="540" y="85" text-anchor="middle" class="t-green">delete highest</text>
<text x="540" y="115" text-anchor="middle" class="t-green">B leaves first</text>
<text x="310" y="170" text-anchor="middle" class="t-mute">service order: B (p1), D (p1, came after B), C (p2), A (p3), E (p3)</text>
<text x="310" y="188" text-anchor="middle" class="t-mute">a plain queue would serve A B C D E</text>
</g></svg>

<div class="cards">
<div class="card2 blue"><b>Queue</b>Order of service = order of arrival (FIFO). No priorities.</div>
<div class="card2 purple"><b>Priority queue</b>Order of service = priority first, then arrival among equals. A queue is a priority queue where every item has the same priority (or priority = arrival time).</div>
<div class="card2 amber"><b>Stack</b>Also a priority queue in disguise: priority = arrival time, latest first.</div>
</div>

<h2>2. Applications (slide 13)</h2>
<ul>
<li><b>CPU scheduling</b>: the ready process with the highest priority runs next (lesson 12).</li>
<li><b>Graph algorithms</b>: Dijkstra's shortest path and Prim's minimum spanning tree repeatedly pick the vertex with the smallest distance or key (Module 4).</li>
<li>All queue applications where priority is involved: emergency room triage, printer queues with urgent jobs, bandwidth management of network packets, event-driven simulation, Huffman coding (Module 5).</li>
</ul>

<h2>3. Implementation 1: unordered array</h2>
<p>Keep the items in an array in arrival order. <b>Insert</b> appends at the end: O(1). <b>Delete</b> scans the whole array for the highest priority (the first one, if several tie), removes it and shifts the rest left to keep arrival order: O(n).</p>
<pre><code>#define MAX 10
struct item { char name[4]; int pri; };   /* smaller pri = higher priority */
struct item U[MAX]; int un = 0;

void u_insert(const char *s, int p) {
    if (un == MAX) { printf("OVERFLOW\n"); return; }
    sprintf(U[un].name, "%s", s); U[un].pri = p; un++;   /* append at the end */
}
struct item u_delete() {
    struct item none = {"--", -1};
    if (un == 0) { printf("UNDERFLOW\n"); return none; }
    int best = 0;
    for (int i = 1; i &lt; un; i++)
        if (U[i].pri &lt; U[best].pri) best = i;   /* strict &lt; keeps the earliest of equals */
    struct item x = U[best];
    for (int i = best; i &lt; un - 1; i++) U[i] = U[i + 1];   /* close the gap */
    un--;
    return x;
}</code></pre>
<p>The strict <code>&lt;</code> is what gives FIFO among equal priorities: a later item with the same priority never replaces the earlier one as "best". With <code>&lt;=</code> the <i>latest</i> of the equals would be chosen, which breaks the slide's rule.</p>

<h2>4. Implementation 2: ordered (sorted) array</h2>
<p>Keep the array <b>sorted by priority</b> at all times. Put the highest priority at the <b>end</b> (index n − 1), so <b>delete</b> is just <code>return S[--n]</code>: O(1). <b>Insert</b> must find the right place and shift elements up to make room: O(n).</p>
<pre><code>struct item S[MAX]; int sn = 0;   /* S[sn-1] is always the highest priority */

void s_insert(const char *s, int p) {
    if (sn == MAX) { printf("OVERFLOW\n"); return; }
    int i = sn - 1;
    while (i &gt;= 0 &amp;&amp; S[i].pri &lt;= p) {   /* items to be served before the new one move up */
        S[i + 1] = S[i]; i--;
    }
    sprintf(S[i + 1].name, "%s", s); S[i + 1].pri = p; sn++;
}
struct item s_delete() {
    struct item none = {"--", -1};
    if (sn == 0) { printf("UNDERFLOW\n"); return none; }
    return S[--sn];                        /* highest priority is the last element */
}</code></pre>
<p>Why <code>&lt;=</code> here? An item already in the array with the <i>same</i> priority arrived earlier, so it must be served first, i.e. stay nearer the end. Moving it up past the new item keeps it ahead. (If you prefer the highest priority at index 0, delete must shift everything left, which makes delete O(n) as well; keeping it at the end is the efficient choice.)</p>

<svg viewBox="0 0 640 210" class="fig" role="img" aria-label="Unordered array A3 B1 C2 D1 E3 versus ordered array E3 A3 C2 D1 B1 with B at the end to be deleted next">
<g font-size="12">
<text x="20" y="22" class="t-acc">Unordered (arrival order): delete must search</text>
<g>
<rect x="20" y="32" width="70" height="36" class="s-gray f-bg" stroke-width="2"/><text x="55" y="55" text-anchor="middle" fill="currentColor">A, 3</text>
<rect x="90" y="32" width="70" height="36" class="s-green f-green" stroke-width="2"/><text x="125" y="55" text-anchor="middle" class="t-green">B, 1</text>
<rect x="160" y="32" width="70" height="36" class="s-gray f-bg" stroke-width="2"/><text x="195" y="55" text-anchor="middle" fill="currentColor">C, 2</text>
<rect x="230" y="32" width="70" height="36" class="s-gray f-bg" stroke-width="2"/><text x="265" y="55" text-anchor="middle" fill="currentColor">D, 1</text>
<rect x="300" y="32" width="70" height="36" class="s-gray f-bg" stroke-width="2"/><text x="335" y="55" text-anchor="middle" fill="currentColor">E, 3</text>
</g>
<text x="380" y="46" class="t-mute">insert: append at the end, O(1)</text>
<text x="380" y="62" class="t-green">delete: scan all, B wins (first p1), O(n)</text>
<text x="20" y="112" class="t-acc">Ordered (sorted, highest priority at the end): delete is instant</text>
<g>
<rect x="20" y="122" width="70" height="36" class="s-gray f-bg" stroke-width="2"/><text x="55" y="145" text-anchor="middle" fill="currentColor">E, 3</text>
<rect x="90" y="122" width="70" height="36" class="s-gray f-bg" stroke-width="2"/><text x="125" y="145" text-anchor="middle" fill="currentColor">A, 3</text>
<rect x="160" y="122" width="70" height="36" class="s-gray f-bg" stroke-width="2"/><text x="195" y="145" text-anchor="middle" fill="currentColor">C, 2</text>
<rect x="230" y="122" width="70" height="36" class="s-gray f-bg" stroke-width="2"/><text x="265" y="145" text-anchor="middle" fill="currentColor">D, 1</text>
<rect x="300" y="122" width="70" height="36" class="s-green f-green" stroke-width="2"/><text x="335" y="145" text-anchor="middle" class="t-green">B, 1</text>
</g>
<text x="380" y="136" class="t-mute">insert: find place and shift, O(n)</text>
<text x="380" y="152" class="t-green">delete: take S[n − 1] = B, O(1)</text>
<g class="t-mute" font-size="11"><text x="55" y="178" text-anchor="middle">0</text><text x="125" y="178" text-anchor="middle">1</text><text x="195" y="178" text-anchor="middle">2</text><text x="265" y="178" text-anchor="middle">3</text><text x="335" y="178" text-anchor="middle">4</text></g>
<text x="320" y="202" text-anchor="middle" class="t-mute">both give the same service order: B D C A E</text>
</g></svg>

<h2>5. Implementation 3: one queue per priority level</h2>
<p>When priorities are small whole numbers 1..K, keep <b>K separate circular queues</b>, one per level (a 2-D array QUEUE[K][MAX] with FRONT[K] and REAR[K]). Insert an item of priority p into queue p: O(1). Delete from the <b>first non-empty queue</b>, starting at level 1: O(K). FIFO among equals comes free, because each level is an ordinary queue.</p>
<svg viewBox="0 0 560 170" class="fig" role="img" aria-label="Three queues for priority levels 1, 2, 3: level 1 holds J3 J5, level 2 holds J1 J4, level 3 holds J2 J6">
<g font-size="12">
<text x="60" y="46" text-anchor="end" class="t-green">level 1</text>
<rect x="70" y="28" width="60" height="28" class="s-green f-green" stroke-width="2"/><text x="100" y="47" text-anchor="middle" class="t-green">J3</text>
<rect x="130" y="28" width="60" height="28" class="s-green f-green" stroke-width="2"/><text x="160" y="47" text-anchor="middle" class="t-green">J5</text>
<rect x="190" y="28" width="60" height="28" class="s-gray f-bg" stroke-width="2"/><rect x="250" y="28" width="60" height="28" class="s-gray f-bg" stroke-width="2"/>
<text x="60" y="94" text-anchor="end" class="t-blue">level 2</text>
<rect x="70" y="76" width="60" height="28" class="s-blue f-blue" stroke-width="2"/><text x="100" y="95" text-anchor="middle" class="t-blue">J1</text>
<rect x="130" y="76" width="60" height="28" class="s-blue f-blue" stroke-width="2"/><text x="160" y="95" text-anchor="middle" class="t-blue">J4</text>
<rect x="190" y="76" width="60" height="28" class="s-gray f-bg" stroke-width="2"/><rect x="250" y="76" width="60" height="28" class="s-gray f-bg" stroke-width="2"/>
<text x="60" y="142" text-anchor="end" class="t-amber">level 3</text>
<rect x="70" y="124" width="60" height="28" class="s-amber f-amber" stroke-width="2"/><text x="100" y="143" text-anchor="middle" class="t-amber">J2</text>
<rect x="130" y="124" width="60" height="28" class="s-amber f-amber" stroke-width="2"/><text x="160" y="143" text-anchor="middle" class="t-amber">J6</text>
<rect x="190" y="124" width="60" height="28" class="s-gray f-bg" stroke-width="2"/><rect x="250" y="124" width="60" height="28" class="s-gray f-bg" stroke-width="2"/>
<text x="330" y="46" class="t-mute">FRONT[1] = 0, REAR[1] = 1</text>
<text x="330" y="94" class="t-mute">FRONT[2] = 0, REAR[2] = 1</text>
<text x="330" y="142" class="t-mute">FRONT[3] = 0, REAR[3] = 1</text>
<text x="330" y="20" class="t-acc">delete: first non-empty level from the top</text>
</g></svg>
<pre><code>#define K 3                 /* priority levels 1..K */
#define QS 4                /* size of each level's circular queue */
char Q[K + 1][QS][4]; int F[K + 1], R[K + 1];   /* F[k] = R[k] = -1 initially */
void m_insert(const char *s, int p) {
    if ((F[p] == 0 &amp;&amp; R[p] == QS - 1) || F[p] == R[p] + 1) { printf("OVERFLOW in level %d\n", p); return; }
    if (F[p] == -1) F[p] = R[p] = 0; else R[p] = (R[p] + 1) % QS;
    sprintf(Q[p][R[p]], "%s", s);
}
const char *m_delete() {
    for (int k = 1; k &lt;= K; k++)              /* highest level first */
        if (F[k] != -1) {
            const char *x = Q[k][F[k]];
            if (F[k] == R[k]) F[k] = R[k] = -1; else F[k] = (F[k] + 1) % QS;
            return x;
        }
    printf("UNDERFLOW\n"); return "--";
}</code></pre>

<h2>6. Comparing the implementations</h2>
<div class="tw"><table>
<tr><th class="l">Implementation</th><th>insert</th><th>getHighest</th><th>deleteHighest</th><th class="l">Notes</th></tr>
<tr><td class="l">Unordered array</td><td class="g">O(1)</td><td class="r">O(n)</td><td class="r">O(n)</td><td class="l">append; scan + shift on delete</td></tr>
<tr><td class="l">Ordered array (highest at end)</td><td class="r">O(n)</td><td class="g">O(1)</td><td class="g">O(1)</td><td class="l">shift on insert</td></tr>
<tr><td class="l">Ordered linked list (Module 2)</td><td class="r">O(n)</td><td class="g">O(1)</td><td class="g">O(1)</td><td class="l">no shifting, but a walk to find the place</td></tr>
<tr><td class="l">One queue per level (K levels)</td><td class="g">O(1)</td><td>O(K)</td><td>O(K)</td><td class="l">only for small integer priorities</td></tr>
<tr class="hl"><td class="l">Binary heap (Module 4)</td><td>O(log n)</td><td class="g">O(1)</td><td>O(log n)</td><td class="l">the standard efficient choice</td></tr>
</table></div>
<p>Weiss's observation: there are never more deletions than insertions, so the unordered version is "probably the better idea" of the two simple lists; but with n inserts and n deletes both simple arrays cost $O(n^2)$ in total, while a heap costs $O(n \log n)$.</p>

<div class="tool"><p class="tt">Priority queue: two arrays side by side <span>smaller number = higher priority</span></p>
<div class="row"><input data-x="name" placeholder="item (blank = auto)" size="10"><label>priority <select data-x="pri"><option>1</option><option selected>2</option><option>3</option><option>4</option><option>5</option></select></label>
<button type="button" class="btn p" data-x="ins">Insert</button><button type="button" class="btn" data-x="del">Delete highest</button><button type="button" class="btn" data-x="demo">Load A3 B1 C2 D1 E3</button><button type="button" class="btn" data-x="reset">Reset</button></div>
<div data-x="fig"></div>
<div class="out" data-x="out"></div>
<div class="out" data-x="log"></div>
</div>
<p>Watch the cost line: the unordered array does its work (comparisons and shifts) on delete, the ordered array on insert. Both always delete the same item.</p>

<h2>7. Worked examples</h2>
<div class="wex"><p class="lab">Worked example 1: service order with ties</p>
<p class="q">Insert (A, 3), (B, 1), (C, 2), (D, 1), (E, 3) in this order (smaller number = higher priority). Give the deletion order and the contents of both array representations.</p>
<p class="sol">Solution</p>
<ol><li>Priority 1 items: B, D (B arrived first). Priority 2: C. Priority 3: A, E (A first).</li>
<li>Unordered array: A3 B1 C2 D1 E3 (arrival order).</li>
<li>Ordered array, highest at the end: E3 A3 C2 D1 B1 (B, the first priority-1 item, is last, so it is deleted first).</li></ol>
<p class="ans">Answer: B, D, C, A, E (gcc output of both implementations: "B D C A E"). If instead larger number = higher priority: A, E, C, B, D.</p></div>

<div class="wex"><p class="lab">Worked example 2: insert and delete interleaved (ordered array)</p>
<p class="q">Insert (P1, 2), (P2, 4), (P3, 1); delete; insert (P4, 1), (P5, 2); delete four times. Show the array after each insertion.</p>
<p class="sol">Solution</p>
<ol><li>(P1, 2): [P1₂]. (P2, 4): 4 is lower priority, so it goes below: [P2₄ P1₂]. (P3, 1): highest, at the end: [P2₄ P1₂ P3₁].</li>
<li>Delete: S[2] = P3. Array [P2₄ P1₂].</li>
<li>(P4, 1): the loop moves up only items with pri ≤ 1; the last item P1 has pri 2, so the loop stops at once and P4 goes at the end: [P2₄ P1₂ P4₁].</li>
<li>(P5, 2): P4₁ (1 ≤ 2) moves up; P1₂ (2 ≤ 2) moves up, because P1 arrived earlier and must stay ahead; P2₄ stops the loop. Result [P2₄ P5₂ P1₂ P4₁].</li>
<li>Four deletes take from the end: P4, P1, P5, P2.</li></ol>
<p class="ans">Answer: deletion order P3, P4, P1, P5, P2 (matches the gcc run: "array now: P2(4) P5(2) P1(2) P4(1)", "then: P4 P1 P5 P2").</p></div>

<div class="wex"><p class="lab">Worked example 3: one queue per level</p>
<p class="q">Levels 1 to 3. Insert J1(2), J2(3), J3(1), J4(2), J5(1), J6(3); then delete seven times.</p>
<p class="sol">Solution</p>
<ol><li>Level 1 queue: J3 J5. Level 2: J1 J4. Level 3: J2 J6.</li>
<li>Deletes empty level 1 first (J3, J5), then level 2 (J1, J4), then level 3 (J2, J6).</li>
<li>The seventh delete finds every level empty: UNDERFLOW.</li></ol>
<p class="ans">Answer: J3 J5 J1 J4 J2 J6, then underflow (gcc output identical).</p></div>

<div class="wex"><p class="lab">Worked example 4: counting the work</p>
<p class="q">Five items are inserted into an unordered array and then all deleted. How many priority comparisons do the deletes make? What about n items?</p>
<p class="sol">Solution</p>
<ol><li>Deleting from n items scans them with n − 1 comparisons.</li>
<li>Five deletes: 4 + 3 + 2 + 1 + 0 = 10 comparisons.</li>
<li>For n items: $(n-1) + (n-2) + \dots + 0 = \frac{n(n-1)}{2}$, which is $O(n^2)$; for n = 1000 that is 499 500 comparisons.</li></ol>
<p class="ans">Answer: 10; in general n(n − 1)/2. This is why large systems use a heap.</p></div>

<div class="steps">
<div class="st"><b>Ordered insert of (X, 2) into [Q₅ P₂ R₁]</b> (index 0 to 2). i starts at 2.</div>
<div class="st">i = 2: R₁ has pri 1 ≤ 2 → shift up: S[3] = R₁. i = 1.</div>
<div class="st">i = 1: P₂ has pri 2 ≤ 2 → shift up (P arrived earlier, it must stay ahead of X): S[2] = P₂. i = 0.</div>
<div class="st">i = 0: Q₅ has pri 5, not ≤ 2 → stop. Place X at S[1].</div>
<div class="st"><span class="hl-g">Result [Q₅ X₂ P₂ R₁]</span>: deletions give R, P, X, Q. Two shifts, three comparisons.</div>
</div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Not stating whether a small or a large number means high priority.</li>
<li>Breaking ties in the wrong order: equal priorities must come out in arrival order (use strict &lt; when scanning; ≤ when shifting in the ordered array).</li>
<li>Calling a priority queue "FIFO": it is FIFO only among equal priorities.</li>
<li>Saying the ordered array makes everything O(1): the insert still shifts, O(n).</li>
<li>Deleting from index 0 of an ordered array without shifting, leaving a hole; either shift (O(n)) or keep the highest priority at the end.</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Priority queue rule</div><div class="bk">Highest priority leaves first; equal priorities leave in arrival order.</div></div>
<div class="flip"><div class="fr">Three operations (slides)</div><div class="bk">insert(item, priority), getHighestPriority(), deleteHighestPriority().</div></div>
<div class="flip"><div class="fr">Unordered array costs</div><div class="bk">insert O(1), delete O(n) (scan + shift).</div></div>
<div class="flip"><div class="fr">Ordered array costs</div><div class="bk">insert O(n) (shift), delete O(1) (highest at the end).</div></div>
<div class="flip"><div class="fr">One queue per level</div><div class="bk">K queues; insert O(1) into queue p; delete from the first non-empty level, O(K).</div></div>
<div class="flip"><div class="fr">Best general implementation</div><div class="bk">Binary heap: O(log n) insert and delete (Module 4).</div></div>
<div class="flip"><div class="fr">Applications</div><div class="bk">CPU scheduling, Dijkstra, Prim, triage, Huffman coding, event simulation.</div></div>
<div class="flip"><div class="fr">(A3, B1, C2, D1, E3), small = high</div><div class="bk">B D C A E.</div></div>
</div>
`,
  quiz: [
    {q: 'In a priority queue, which element is deleted first?', o: ['the one inserted first', 'the one with the highest priority', 'the one inserted last', 'a random one'], a: 1, w: 'Priority decides; arrival order only breaks ties.'},
    {q: 'Two elements have the same priority. Your slides say they are served', o: ['in reverse order of arrival', 'according to their order in the queue', 'randomly', 'by value'], a: 1, w: 'Equal priorities are served FIFO.'},
    {q: 'Insert (A,3), (B,1), (C,2), (D,1); smaller number = higher priority. Deletion order?', o: ['A B C D', 'B D C A', 'D B C A', 'B C D A'], a: 1, w: 'Priority 1: B then D; then C (2); then A (3).'},
    {q: 'Same items, but larger number = higher priority. Deletion order?', o: ['A C B D', 'A C D B', 'B D C A', 'D B C A'], a: 0, w: 'A (3), C (2), then B and D (1) in arrival order.'},
    {q: 'Unordered-array priority queue: insert and delete cost', o: ['O(1) and O(1)', 'O(1) and O(n)', 'O(n) and O(1)', 'O(n) and O(n)'], a: 1, w: 'Append is constant; delete must scan for the highest priority and close the gap.'},
    {q: 'Ordered-array priority queue (highest at the end): insert and delete cost', o: ['O(1) and O(n)', 'O(n) and O(1)', 'O(log n) and O(log n)', 'O(1) and O(1)'], a: 1, w: 'Insert shifts to find its place; delete takes the last element.'},
    {q: 'In the unordered delete loop, using "&lt;=" instead of "&lt;" when comparing priorities would', o: ['be faster', 'pick the latest of equal-priority items, breaking FIFO', 'cause overflow', 'make no difference'], a: 1, w: 'With ≤ each later equal item replaces the earlier one as best.'},
    {q: 'Which application on your slides uses a priority queue?', o: ['bracket matching', 'Dijkstra\'s shortest path', 'Towers of Hanoi', 'infix to postfix'], a: 1, w: 'Dijkstra and Prim repeatedly extract the minimum; CPU scheduling also appears on the slide.'},
    {q: 'With one queue per priority level (levels 1..K), delete takes', o: ['O(1)', 'O(K)', 'O(n log n)', 'O(n²)'], a: 1, w: 'It checks levels from the top until it finds a non-empty queue.'},
    {q: 'Levels 1..3; insert J1(2), J2(3), J3(1), J4(2). The second delete returns', o: ['J3', 'J1', 'J4', 'J2'], a: 1, w: 'First J3 (level 1), then level 2 in FIFO order: J1.'},
    {q: 'An ordinary FIFO queue is a priority queue in which', o: ['priority = arrival time, earliest first', 'priority = arrival time, latest first', 'all priorities are random', 'priority = value'], a: 0, w: 'Earliest arrival = highest priority gives FIFO; latest first gives a stack.'},
    {q: 'n inserts followed by n deletes on an unordered array make how many comparisons in the deletes?', o: ['n', 'n log n', 'n(n − 1)/2', 'n²'], a: 2, w: '(n−1) + (n−2) + ... + 0 = n(n − 1)/2.'},
    {q: 'The most efficient general implementation of a priority queue covered in this course is', o: ['an unordered array', 'a sorted array', 'a binary heap', 'a stack'], a: 2, w: 'A heap gives O(log n) insert and delete (Module 4, heap sort lesson).'},
    {q: 'Ordered array [Q5 P2 R1] (highest at the end). After inserting (X, 2) it becomes', o: ['[Q5 P2 X2 R1]', '[Q5 X2 P2 R1]', '[X2 Q5 P2 R1]', '[Q5 P2 R1 X2]'], a: 1, w: 'P arrived earlier with the same priority, so it stays nearer the end and is deleted before X.'}
  ],
  exam: [
    {q: 'What is a priority queue? List its operations and three applications. How does it differ from a simple queue? (5 marks)', m: 5, ans: String.raw`<p><b>Definition (2 marks).</b> An extension of a queue in which every element has a priority; an element with higher priority is dequeued before one with lower priority, and elements of equal priority are served in their order in the queue (FIFO).</p>
<p><b>Operations (1 mark).</b> insert(item, priority); getHighestPriority(); deleteHighestPriority(); also isEmpty, isFull.</p>
<p><b>Applications (1 mark).</b> CPU scheduling; Dijkstra's shortest path and Prim's MST; emergency triage, bandwidth management, Huffman coding.</p>
<p><b>Difference (1 mark).</b> A simple queue serves strictly in arrival order; a priority queue serves by priority, using arrival order only to break ties.</p>`},
    {q: 'Implement a priority queue using (a) an unordered array and (b) an ordered array. Write insert and delete in C and give the time complexity of each. (10 marks)', m: 10, ans: String.raw`<p>Convention: smaller number = higher priority; equal priorities FIFO.</p>
<pre><code>struct item { char name[4]; int pri; };
/* (a) unordered */
struct item U[MAX]; int un = 0;
void u_insert(const char *s, int p) {
    if (un == MAX) { printf("OVERFLOW\n"); return; }
    sprintf(U[un].name, "%s", s); U[un].pri = p; un++;
}
struct item u_delete() {
    struct item none = {"--", -1};
    if (un == 0) { printf("UNDERFLOW\n"); return none; }
    int best = 0;
    for (int i = 1; i &lt; un; i++) if (U[i].pri &lt; U[best].pri) best = i;
    struct item x = U[best];
    for (int i = best; i &lt; un - 1; i++) U[i] = U[i + 1];
    un--; return x;
}
/* (b) ordered: highest priority kept at the end */
struct item S[MAX]; int sn = 0;
void s_insert(const char *s, int p) {
    if (sn == MAX) { printf("OVERFLOW\n"); return; }
    int i = sn - 1;
    while (i &gt;= 0 &amp;&amp; S[i].pri &lt;= p) { S[i + 1] = S[i]; i--; }
    sprintf(S[i + 1].name, "%s", s); S[i + 1].pri = p; sn++;
}
struct item s_delete() {
    struct item none = {"--", -1};
    if (sn == 0) { printf("UNDERFLOW\n"); return none; }
    return S[--sn];
}</code></pre>
<p><b>Complexity (2 marks).</b> Unordered: insert O(1), delete O(n). Ordered: insert O(n), delete O(1). Marking: (a) 4, (b) 4, complexity 2. Test: inserting A3 B1 C2 D1 E3 and deleting all prints B D C A E for both.</p>`},
    {q: 'Using an ordered array priority queue (smaller number = higher priority), show the array after each operation: insert (P1,2), (P2,4), (P3,1); delete; insert (P4,1), (P5,2); delete four times. (6 marks)', m: 6, ans: String.raw`<div class="tw"><table><tr><th>Operation</th><th class="l">Array (index 0 → n−1, highest at end)</th><th class="l">Deleted</th></tr>
<tr><td>insert P1,2</td><td class="l">P1₂</td><td class="l"></td></tr>
<tr><td>insert P2,4</td><td class="l">P2₄ P1₂</td><td class="l"></td></tr>
<tr><td>insert P3,1</td><td class="l">P2₄ P1₂ P3₁</td><td class="l"></td></tr>
<tr><td>delete</td><td class="l">P2₄ P1₂</td><td class="l">P3</td></tr>
<tr><td>insert P4,1</td><td class="l">P2₄ P1₂ P4₁</td><td class="l"></td></tr>
<tr><td>insert P5,2</td><td class="l">P2₄ P5₂ P1₂ P4₁</td><td class="l">(P1 stays ahead of P5: same priority, earlier)</td></tr>
<tr><td>delete ×4</td><td class="l">empty</td><td class="l">P4, P1, P5, P2</td></tr></table></div>
<p>Service order: P3, P4, P1, P5, P2.</p>`},
    {q: 'Compare the time complexities of insert and delete for a priority queue implemented as an unordered array, an ordered array, one queue per priority level, and a binary heap. Which would you choose for a CPU scheduler with thousands of processes, and why? (5 marks)', m: 5, ans: String.raw`<div class="tw"><table><tr><th class="l">Implementation</th><th>insert</th><th>delete</th></tr>
<tr><td class="l">Unordered array</td><td>O(1)</td><td>O(n)</td></tr>
<tr><td class="l">Ordered array</td><td>O(n)</td><td>O(1)</td></tr>
<tr><td class="l">Queue per level (K levels)</td><td>O(1)</td><td>O(K)</td></tr>
<tr><td class="l">Binary heap</td><td>O(log n)</td><td>O(log n)</td></tr></table></div>
<p><b>Choice (2 marks).</b> With thousands of processes and many operations, the arrays cost O(n) per operation (O(n²) overall). If priorities are a small fixed set of levels (say 0 to 31), one queue per level is O(1)/O(K) and very fast; for arbitrary priorities a binary heap gives O(log n) for both operations. Marking: table 3, justification 2.</p>`},
    {q: 'Explain the representation of a priority queue as an array of queues (one queue per priority). Trace it for levels 1 to 3 with insertions J1(2), J2(3), J3(1), J4(2), J5(1), J6(3) followed by seven deletions. (6 marks)', m: 6, ans: String.raw`<p><b>Representation (2 marks).</b> A 2-D array QUEUE[1..K][0..MAX−1] with arrays FRONT[1..K] and REAR[1..K]; row k is a circular queue for priority k. Insert (item, p): enqueue into row p. Delete: scan k = 1, 2, ..., K and dequeue from the first non-empty row.</p>
<p><b>Trace (3 marks).</b> Row 1: J3 J5. Row 2: J1 J4. Row 3: J2 J6 (FRONT[k] = 0, REAR[k] = 1 for each). Deletions: J3, J5 (row 1 empty now), J1, J4, J2, J6; seventh: all rows empty, UNDERFLOW.</p>
<p><b>Comment (1 mark).</b> Insert O(1), delete O(K); FIFO within a level comes for free; suitable only when priorities are small integers.</p>`},
    {q: 'Show that a stack and a queue are special cases of a priority queue. (3 marks)', m: 3, ans: String.raw`<p>Give each element a priority equal to its arrival time t (a counter incremented on each insertion).</p>
<p><b>Queue (1.5 marks):</b> smallest t = highest priority, so the earliest arrival leaves first: FIFO.</p>
<p><b>Stack (1.5 marks):</b> largest t = highest priority, so the latest arrival leaves first: LIFO.</p>`}
  ],
  init: function (root) {
    var nameIn = root.querySelector('[data-x=name]'), priSel = root.querySelector('[data-x=pri]');
    var fig = root.querySelector('[data-x=fig]'), out = root.querySelector('[data-x=out]'), logEl = root.querySelector('[data-x=log]');
    var U = [], S = [], log = [], auto = 0, MAX = 8, cost = '';
    function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
    function row(arr, y, label, hiIdx) {
      var s = '<text x="10" y="' + (y - 8) + '" font-size="12" class="t-acc">' + label + '</text>';
      for (var i = 0; i < MAX; i++) {
        var x = 10 + i * 62, it = arr[i], cls = 's-gray f-bg', tc = 't-mute';
        if (it) { cls = i === hiIdx ? 's-green f-green' : 's-blue f-blue'; tc = i === hiIdx ? 't-green' : 't-blue'; }
        s += '<rect x="' + x + '" y="' + y + '" width="58" height="32" rx="4" class="' + cls + '" stroke-width="2"/>';
        if (it) s += '<text x="' + (x + 29) + '" y="' + (y + 21) + '" text-anchor="middle" font-size="12" class="' + tc + '">' + esc(it.n) + ', ' + it.p + '</text>';
        s += '<text x="' + (x + 29) + '" y="' + (y + 46) + '" text-anchor="middle" font-size="10" class="t-mute">' + i + '</text>';
      }
      return s;
    }
    function bestU() { var b = -1; for (var i = 0; i < U.length; i++) if (b === -1 || U[i].p < U[b].p) b = i; return b; }
    function draw() {
      var s = '<svg viewBox="0 0 510 170" class="fig" role="img" aria-label="Unordered and ordered priority queue arrays">';
      s += row(U, 24, 'Unordered (arrival order); green = next to delete', bestU());
      s += row(S, 104, 'Ordered (highest priority at the end)', S.length - 1);
      fig.innerHTML = s + '</svg>';
      out.innerHTML = 'n = ' + U.length + (cost ? ' · last operation: ' + cost : '');
      logEl.innerHTML = log.length ? log.slice(-6).join('<br>') : 'Both arrays empty. Smaller number = higher priority.';
    }
    function add(t, c) { log.push('<span class="tag ' + c + '">' + t + '</span>'); }
    function insert(n, p) {
      if (U.length >= MAX) { add('insert(' + esc(n) + ', ' + p + '): OVERFLOW (MAX = ' + MAX + ')', 'red'); cost = ''; return; }
      U.push({n: n, p: p});
      var i = S.length - 1, cmp = 0, sh = 0;
      while (i >= 0) { cmp++; if (S[i].p <= p) { S[i + 1] = S[i]; sh++; i--; } else break; }
      S[i + 1] = {n: n, p: p};
      cost = 'unordered insert: 0 comparisons, 0 shifts · ordered insert: ' + cmp + ' comparison(s), ' + sh + ' shift(s)';
      add('insert(' + esc(n) + ', ' + p + ')', 'green');
    }
    function del() {
      if (!U.length) { add('delete: UNDERFLOW', 'red'); cost = ''; return; }
      var b = bestU(), cmp = U.length - 1, sh = U.length - 1 - b, x = U[b];
      U.splice(b, 1);
      var y = S.pop();
      cost = 'unordered delete: ' + cmp + ' comparison(s), ' + sh + ' shift(s) · ordered delete: 0 comparisons (take the last)';
      add('delete → ' + esc(x.n) + ' (priority ' + x.p + ')' + (y.n === x.n ? '' : ' [mismatch!]'), 'blue');
    }
    root.querySelector('[data-x=ins]').addEventListener('click', function () {
      var n = String(nameIn.value || '').trim().slice(0, 3); if (!n) { auto++; n = 'J' + auto; }
      insert(n, parseInt(priSel.value, 10) || 1); nameIn.value = ''; draw();
    });
    root.querySelector('[data-x=del]').addEventListener('click', function () { del(); draw(); });
    root.querySelector('[data-x=demo]').addEventListener('click', function () {
      U = []; S = []; log = []; cost = '';
      [['A', 3], ['B', 1], ['C', 2], ['D', 1], ['E', 3]].forEach(function (t) { insert(t[0], t[1]); });
      draw();
    });
    root.querySelector('[data-x=reset]').addEventListener('click', function () { U = []; S = []; log = []; cost = ''; auto = 0; draw(); });
    draw();
  }
});
COURSE.lessons.push({
  id: 'm1-12',
  mod: 1,
  title: 'Applications of queues and single-processor job scheduling',
  min: 45,
  hy: true,
  html: String.raw`
<p class="lead">Wherever many requests compete for one resource, a queue decides who goes next. The classic case is a single processor (CPU) with many jobs: a plain queue gives first-come-first-served, a priority queue gives shortest-job-first or priority scheduling, and a circular queue gives round robin. This lesson covers the applications on your slides and the scheduling numericals built on them.</p>

<h2>1. Applications of queues (your class slides)</h2>
<div class="cards">
<div class="card2 blue"><b>Waiting lists for one shared resource</b>Printer, disk, CPU: requests are served in the order they arrive (a print queue, a disk request queue, the CPU ready queue).</div>
<div class="card2 green"><b>Asynchronous data transfer (buffers)</b>Data is not received at the rate it is sent: IO buffers, pipes, file IO, sockets. The sender enqueues, the receiver dequeues, usually in a circular buffer.</div>
<div class="card2 amber"><b>Media buffers and playlists</b>MP3 and CD players buffer data ahead; a jukebox playlist adds songs at the end and plays from the front.</div>
<div class="card2 purple"><b>Interrupt handling</b>When interrupts (a mouse click, a key press) must be handled in order of arrival, the operating system keeps them in a FIFO queue.</div>
<div class="card2 teal"><b>Beyond the slides</b>Breadth-first search of a graph (Module 4), call-centre and ticket-counter systems, packet queues in routers, simulation of waiting lines.</div>
</div>

<svg viewBox="0 0 620 150" class="fig" role="img" aria-label="Producer writes into a circular buffer at rear, consumer reads from front; keyboard buffer example">
<g font-size="12">
<rect x="20" y="50" width="110" height="44" rx="8" class="s-purple f-purple" stroke-width="2"/><text x="75" y="70" text-anchor="middle" class="t-purple">Producer</text><text x="75" y="86" text-anchor="middle" font-size="11" class="t-purple">(keyboard)</text>
<line x1="132" y1="72" x2="182" y2="72" class="s-purple" stroke-width="2"/><polygon points="180,66 192,72 180,78" class="d-purple"/>
<text x="160" y="60" text-anchor="middle" font-size="11" class="t-purple">enqueue</text>
<rect x="196" y="54" width="44" height="36" class="s-gray f-bg" stroke-width="2"/>
<rect x="240" y="54" width="44" height="36" class="s-green f-green" stroke-width="2"/><text x="262" y="77" text-anchor="middle" class="t-green">'h'</text>
<rect x="284" y="54" width="44" height="36" class="s-blue f-blue" stroke-width="2"/><text x="306" y="77" text-anchor="middle" class="t-blue">'e'</text>
<rect x="328" y="54" width="44" height="36" class="s-blue f-blue" stroke-width="2"/><text x="350" y="77" text-anchor="middle" class="t-blue">'l'</text>
<rect x="372" y="54" width="44" height="36" class="s-amber f-amber" stroke-width="2"/><text x="394" y="77" text-anchor="middle" class="t-amber">'l'</text>
<rect x="416" y="54" width="44" height="36" class="s-gray f-bg" stroke-width="2"/>
<text x="262" y="108" text-anchor="middle" font-size="11" class="t-green">front</text><text x="394" y="108" text-anchor="middle" font-size="11" class="t-amber">rear</text>
<line x1="462" y1="72" x2="482" y2="72" class="s-teal" stroke-width="2"/><polygon points="480,66 492,72 480,78" class="d-teal"/>
<text x="478" y="60" text-anchor="middle" font-size="11" class="t-teal">dequeue</text>
<rect x="496" y="50" width="110" height="44" rx="8" class="s-teal f-teal" stroke-width="2"/><text x="551" y="70" text-anchor="middle" class="t-teal">Consumer</text><text x="551" y="86" text-anchor="middle" font-size="11" class="t-teal">(program)</text>
<path d="M200 44 C 260 14, 400 14, 456 44" fill="none" class="s-gray" stroke-width="1.5" stroke-dasharray="4 3"/>
<text x="328" y="24" text-anchor="middle" font-size="11" class="t-mute">circular buffer: last cell is followed by the first</text>
<text x="310" y="140" text-anchor="middle" class="t-mute">keys typed faster than the program reads them wait in order: FIFO keeps the text correct</text>
</g></svg>

<h2>2. Single-processor job scheduling: the vocabulary</h2>
<p>We have one processor and jobs (processes) $J_1, J_2, \dots, J_n$. Each job has an <b>arrival time</b> AT (when it joins the ready queue) and a <b>burst time</b> BT (CPU time it needs). Jobs waiting for the CPU sit in the <b>ready queue</b>. The <b>scheduler</b> picks the next job from it. In <b>non-preemptive</b> scheduling, once a job starts it runs to completion; in <b>preemptive</b> scheduling it may be stopped and put back in the queue.</p>
<div class="box formula"><p class="t">Formulas</p>
<ul>
<li>Completion time CT: the time the job finishes (read it off the Gantt chart).</li>
<li><b>Turnaround time</b> $\text{TAT} = \text{CT} - \text{AT}$.</li>
<li><b>Waiting time</b> $\text{WT} = \text{TAT} - \text{BT}$ (time spent in the ready queue).</li>
<li>Averages: $\overline{\text{WT}} = \frac{1}{n}\sum \text{WT}_i$, $\overline{\text{TAT}} = \frac{1}{n}\sum \text{TAT}_i$.</li>
<li>If every job arrives at time 0, TAT = CT, so "average completion time" = average TAT.</li>
</ul></div>
<div class="tw"><table>
<tr><th class="l">Policy</th><th class="l">Data structure</th><th class="l">Rule</th><th class="l">Preemptive?</th></tr>
<tr><td class="l"><b>FCFS</b> (first come, first served)</td><td class="l">simple FIFO queue</td><td class="l">run jobs in order of arrival</td><td class="l">no</td></tr>
<tr><td class="l"><b>SJF</b> (shortest job first)</td><td class="l">priority queue, key = burst time</td><td class="l">among arrived jobs, run the shortest next</td><td class="l">no (preemptive form: SRTF)</td></tr>
<tr><td class="l"><b>Priority</b></td><td class="l">priority queue, key = priority</td><td class="l">among arrived jobs, run the highest priority next</td><td class="l">either; here non-preemptive</td></tr>
<tr><td class="l"><b>Round robin</b> (RR)</td><td class="l">circular queue</td><td class="l">run the front job for at most a time quantum q; if unfinished, put it at the rear</td><td class="l">yes</td></tr>
</table></div>

<h2>3. FCFS vs shortest job first (your textbook: Weiss §10.1.1)</h2>
<p>Weiss calls this "a simple scheduling problem": jobs $j_1 \dots j_N$ with known running times, a <b>single processor</b>, non-preemptive; find the order that minimises the <b>average completion time</b>.</p>
<div class="wex"><p class="lab">Worked example 1 (from your textbook, Weiss Figures 10.1 to 10.3)</p>
<p class="q">Jobs j1 = 15, j2 = 8, j3 = 3, j4 = 10 time units, all available at time 0. Compare the schedule j1 j2 j3 j4 with shortest-job-first.</p>
<p class="sol">Solution</p>
<ol><li>In order j1 j2 j3 j4 (FCFS): completion times 15, 23, 26, 36. Average = (15 + 23 + 26 + 36) / 4 = 100 / 4 = 25.</li>
<li>Shortest first: j3 (3), j2 (8), j4 (10), j1 (15). Completion times 3, 11, 21, 36. Average = 71 / 4 = 17.75.</li>
<li>Average waiting times: FCFS (0 + 15 + 23 + 26) / 4 = 16; SJF (0 + 3 + 11 + 21) / 4 = 8.75.</li></ol>
<p class="ans">Answer: SJF gives average completion time 17.75 instead of 25 (the gcc simulation prints avg TAT 25.00 and 17.75).</p></div>
<svg viewBox="0 0 600 150" class="fig" role="img" aria-label="FCFS: P1 0 to 15, P2 15 to 23, P3 23 to 26, P4 26 to 36; SJF: P3 0 to 3, P2 3 to 11, P4 11 to 21, P1 21 to 36">
<g font-size="12">
<text x="102" y="34" text-anchor="end" class="t-acc">FCFS</text>
<rect x="110.0" y="16" width="195.8" height="32" class="s-blue f-blue" stroke-width="2"/>
<text x="207.9" y="37" text-anchor="middle" class="t-blue">P1</text>
<rect x="305.8" y="16" width="104.4" height="32" class="s-green f-green" stroke-width="2"/>
<text x="358.1" y="37" text-anchor="middle" class="t-green">P2</text>
<rect x="410.3" y="16" width="39.2" height="32" class="s-amber f-amber" stroke-width="2"/>
<text x="429.9" y="37" text-anchor="middle" class="t-amber">P3</text>
<rect x="449.4" y="16" width="130.6" height="32" class="s-purple f-purple" stroke-width="2"/>
<text x="514.7" y="37" text-anchor="middle" class="t-purple">P4</text>
<text x="110.0" y="64" text-anchor="middle" font-size="11" class="t-mute">0</text>
<text x="305.8" y="64" text-anchor="middle" font-size="11" class="t-mute">15</text>
<text x="410.3" y="64" text-anchor="middle" font-size="11" class="t-mute">23</text>
<text x="449.4" y="64" text-anchor="middle" font-size="11" class="t-mute">26</text>
<text x="580.0" y="64" text-anchor="middle" font-size="11" class="t-mute">36</text>
<text x="102" y="104" text-anchor="end" class="t-acc">SJF</text>
<rect x="110.0" y="86" width="39.2" height="32" class="s-amber f-amber" stroke-width="2"/>
<text x="129.6" y="107" text-anchor="middle" class="t-amber">P3</text>
<rect x="149.2" y="86" width="104.4" height="32" class="s-green f-green" stroke-width="2"/>
<text x="201.4" y="107" text-anchor="middle" class="t-green">P2</text>
<rect x="253.6" y="86" width="130.6" height="32" class="s-purple f-purple" stroke-width="2"/>
<text x="318.9" y="107" text-anchor="middle" class="t-purple">P4</text>
<rect x="384.2" y="86" width="195.8" height="32" class="s-blue f-blue" stroke-width="2"/>
<text x="482.1" y="107" text-anchor="middle" class="t-blue">P1</text>
<text x="110.0" y="134" text-anchor="middle" font-size="11" class="t-mute">0</text>
<text x="149.2" y="134" text-anchor="middle" font-size="11" class="t-mute">3</text>
<text x="253.6" y="134" text-anchor="middle" font-size="11" class="t-mute">11</text>
<text x="384.2" y="134" text-anchor="middle" font-size="11" class="t-mute">21</text>
<text x="580.0" y="134" text-anchor="middle" font-size="11" class="t-mute">36</text>
</g></svg>
<div class="box"><p class="t">Why shortest-first is optimal (Weiss's argument)</p>
<p>If the jobs run in order $i_1, i_2, \dots, i_N$, the k-th job finishes at $t_{i_1} + \dots + t_{i_k}$, so the total completion time is</p>
$$C = \sum_{k=1}^{N} (N-k+1)\,t_{i_k} = (N+1)\sum_{k=1}^{N} t_{i_k} - \sum_{k=1}^{N} k\,t_{i_k}.$$
<p>The first sum does not depend on the order. To make C small, the second sum $\sum k\,t_{i_k}$ must be large, so the large times should get the large multipliers k, i.e. run last. If any longer job comes before a shorter one, swapping them increases $\sum k\,t_{i_k}$ and lowers C. So the only optimal schedules run the jobs in non-decreasing order of time: <b>shortest job first</b>. This is a <b>greedy</b> algorithm (Module 5), and it is why operating systems favour short jobs.</p></div>

<h2>4. More worked examples</h2>
<div class="wex"><p class="lab">Worked example 2: FCFS with arrival times</p>
<p class="q">P1 (AT 0, BT 5), P2 (1, 3), P3 (2, 8), P4 (3, 6). Draw the Gantt chart and find the average waiting and turnaround times under FCFS.</p>
<p class="sol">Solution</p>
<ol><li>The ready queue receives P1, P2, P3, P4 in that order; each runs to completion.</li>
<li>Gantt: P1 0 to 5, P2 5 to 8, P3 8 to 16, P4 16 to 22.</li>
<li>TAT = CT − AT: 5, 7, 14, 19 (sum 45). WT = TAT − BT: 0, 4, 6, 13 (sum 23).</li></ol>
<p class="ans">Answer: average WT = 23 / 4 = 5.75; average TAT = 45 / 4 = 11.25.</p></div>
<svg viewBox="0 0 600 80" class="fig" role="img" aria-label="FCFS: P1 0 to 5, P2 5 to 8, P3 8 to 16, P4 16 to 22">
<g font-size="12">
<text x="102" y="34" text-anchor="end" class="t-acc">FCFS</text>
<rect x="110.0" y="16" width="106.8" height="32" class="s-blue f-blue" stroke-width="2"/>
<text x="163.4" y="37" text-anchor="middle" class="t-blue">P1</text>
<rect x="216.8" y="16" width="64.1" height="32" class="s-green f-green" stroke-width="2"/>
<text x="248.9" y="37" text-anchor="middle" class="t-green">P2</text>
<rect x="280.9" y="16" width="170.9" height="32" class="s-amber f-amber" stroke-width="2"/>
<text x="366.4" y="37" text-anchor="middle" class="t-amber">P3</text>
<rect x="451.8" y="16" width="128.2" height="32" class="s-purple f-purple" stroke-width="2"/>
<text x="515.9" y="37" text-anchor="middle" class="t-purple">P4</text>
<text x="110.0" y="64" text-anchor="middle" font-size="11" class="t-mute">0</text>
<text x="216.8" y="64" text-anchor="middle" font-size="11" class="t-mute">5</text>
<text x="280.9" y="64" text-anchor="middle" font-size="11" class="t-mute">8</text>
<text x="451.8" y="64" text-anchor="middle" font-size="11" class="t-mute">16</text>
<text x="580.0" y="64" text-anchor="middle" font-size="11" class="t-mute">22</text>
</g></svg>

<div class="wex"><p class="lab">Worked example 3: non-preemptive priority (priority queue)</p>
<p class="q">All arrive at 0. P1 (BT 10, priority 3), P2 (1, 1), P3 (2, 4), P4 (1, 5), P5 (5, 2); smaller number = higher priority.</p>
<p class="sol">Solution</p>
<ol><li>The ready queue is a priority queue; deletions give P2 (1), P5 (2), P1 (3), P3 (4), P4 (5).</li>
<li>Gantt: P2 0 to 1, P5 1 to 6, P1 6 to 16, P3 16 to 18, P4 18 to 19.</li>
<li>WT (start time, since all arrive at 0): P1 6, P2 0, P3 16, P4 18, P5 1; sum 41. TAT = CT: 16, 1, 18, 19, 6; sum 60.</li></ol>
<p class="ans">Answer: average WT = 41 / 5 = 8.2; average TAT = 60 / 5 = 12.</p></div>
<svg viewBox="0 0 600 80" class="fig" role="img" aria-label="Priority: P2 0 to 1, P5 1 to 6, P1 6 to 16, P3 16 to 18, P4 18 to 19">
<g font-size="12">
<text x="102" y="34" text-anchor="end" class="t-acc">Priority</text>
<rect x="110.0" y="16" width="24.7" height="32" class="s-green f-green" stroke-width="2"/>
<text x="122.4" y="37" text-anchor="middle" class="t-green">P2</text>
<rect x="134.7" y="16" width="123.7" height="32" class="s-teal f-teal" stroke-width="2"/>
<text x="196.6" y="37" text-anchor="middle" class="t-teal">P5</text>
<rect x="258.4" y="16" width="247.4" height="32" class="s-blue f-blue" stroke-width="2"/>
<text x="382.1" y="37" text-anchor="middle" class="t-blue">P1</text>
<rect x="505.8" y="16" width="49.5" height="32" class="s-amber f-amber" stroke-width="2"/>
<text x="530.5" y="37" text-anchor="middle" class="t-amber">P3</text>
<rect x="555.3" y="16" width="24.7" height="32" class="s-purple f-purple" stroke-width="2"/>
<text x="567.6" y="37" text-anchor="middle" class="t-purple">P4</text>
<text x="110.0" y="64" text-anchor="middle" font-size="11" class="t-mute">0</text>
<text x="134.7" y="64" text-anchor="middle" font-size="11" class="t-mute">1</text>
<text x="258.4" y="64" text-anchor="middle" font-size="11" class="t-mute">6</text>
<text x="505.8" y="64" text-anchor="middle" font-size="11" class="t-mute">16</text>
<text x="555.3" y="64" text-anchor="middle" font-size="11" class="t-mute">18</text>
<text x="580.0" y="64" text-anchor="middle" font-size="11" class="t-mute">19</text>
</g></svg>

<div class="wex"><p class="lab">Worked example 4: round robin with a circular queue</p>
<p class="q">P1 (BT 24), P2 (3), P3 (3), all at time 0; time quantum q = 4. Trace the circular ready queue and find the average waiting time.</p>
<p class="sol">Solution</p>
<ol><li>Queue P1 P2 P3. P1 runs 0 to 4 (20 left) and goes to the rear: P2 P3 P1.</li>
<li>P2 runs 4 to 7 and finishes (3 &lt; q). P3 runs 7 to 10 and finishes.</li>
<li>Only P1 is left: it runs 10 to 14, 14 to 18, ..., 26 to 30, re-queued after every slice.</li>
<li>CT: P1 30, P2 7, P3 10. WT = CT − BT: 6, 4, 7; sum 17.</li></ol>
<p class="ans">Answer: average WT = 17 / 3 ≈ 5.67; average TAT = (30 + 7 + 10) / 3 ≈ 15.67.</p></div>
<svg viewBox="0 0 600 80" class="fig" role="img" aria-label="RR, q = 4: P1 0 to 4, P2 4 to 7, P3 7 to 10, P1 10 to 30">
<g font-size="12">
<text x="102" y="34" text-anchor="end" class="t-acc">RR, q = 4</text>
<rect x="110.0" y="16" width="62.7" height="32" class="s-blue f-blue" stroke-width="2"/>
<text x="141.3" y="37" text-anchor="middle" class="t-blue">P1</text>
<rect x="172.7" y="16" width="47.0" height="32" class="s-green f-green" stroke-width="2"/>
<text x="196.2" y="37" text-anchor="middle" class="t-green">P2</text>
<rect x="219.7" y="16" width="47.0" height="32" class="s-amber f-amber" stroke-width="2"/>
<text x="243.2" y="37" text-anchor="middle" class="t-amber">P3</text>
<rect x="266.7" y="16" width="313.3" height="32" class="s-blue f-blue" stroke-width="2"/>
<text x="423.3" y="37" text-anchor="middle" class="t-blue">P1</text>
<text x="110.0" y="64" text-anchor="middle" font-size="11" class="t-mute">0</text>
<text x="172.7" y="64" text-anchor="middle" font-size="11" class="t-mute">4</text>
<text x="219.7" y="64" text-anchor="middle" font-size="11" class="t-mute">7</text>
<text x="266.7" y="64" text-anchor="middle" font-size="11" class="t-mute">10</text>
<text x="580.0" y="64" text-anchor="middle" font-size="11" class="t-mute">30</text>
</g></svg>
<div class="steps">
<div class="st"><b>Round robin, q = 4: the circular ready queue</b> (front on the left).</div>
<div class="st">t = 0: queue [P1 P2 P3]. Dequeue P1, run 4. P1 has 20 left → enqueue at rear: [P2 P3 P1].</div>
<div class="st">t = 4: dequeue P2, run 3, done at 7. Queue [P3 P1].</div>
<div class="st">t = 7: dequeue P3, run 3, done at 10. Queue [P1].</div>
<div class="st">t = 10 to 30: P1 alone: dequeue, run 4, enqueue again, five times. Done at 30.</div>
<div class="st"><span class="hl-g">WT: P1 = 30 − 24 = 6, P2 = 7 − 3 = 4, P3 = 10 − 3 = 7. Average 17/3 ≈ 5.67.</span></div>
</div>

<div class="wex"><p class="lab">Worked example 5: SJF and RR when jobs arrive at different times</p>
<p class="q">P1 (AT 0, BT 7), P2 (2, 4), P3 (4, 1), P4 (5, 4). Find the average waiting time for non-preemptive SJF and for RR with q = 2.</p>
<p class="sol">Solution</p>
<ol><li>SJF: at t = 0 only P1 has arrived: P1 0 to 7. At 7, P2, P3, P4 are waiting; shortest is P3: 7 to 8. Then P2 (4) and P4 (4) tie; P2 arrived first: 8 to 12, P4 12 to 16.</li>
<li>SJF WT = CT − AT − BT: P1 0, P2 12 − 2 − 4 = 6, P3 8 − 4 − 1 = 3, P4 16 − 5 − 4 = 7. Average 16 / 4 = 4.</li>
<li>RR (q = 2; jobs arriving during a slice join the queue before the preempted job): P1 0–2, P2 2–4, P1 4–6, P3 6–7, P2 7–9, P4 9–11, P1 11–13, P4 13–15, P1 15–16.</li>
<li>RR CT: P1 16, P2 9, P3 7, P4 15. WT: 9, 3, 2, 6; average 20 / 4 = 5.</li></ol>
<p class="ans">Answer: SJF average WT = 4; RR (q = 2) average WT = 5. RR is fairer (no job waits long for its first turn), SJF gives the lower average.</p></div>
<svg viewBox="0 0 600 150" class="fig" role="img" aria-label="SJF: P1 0 to 7, P3 7 to 8, P2 8 to 12, P4 12 to 16; RR, q = 2: P1 0 to 2, P2 2 to 4, P1 4 to 6, P3 6 to 7, P2 7 to 9, P4 9 to 11, P1 11 to 13, P4 13 to 15, P1 15 to 16">
<g font-size="12">
<text x="102" y="34" text-anchor="end" class="t-acc">SJF</text>
<rect x="110.0" y="16" width="205.6" height="32" class="s-blue f-blue" stroke-width="2"/>
<text x="212.8" y="37" text-anchor="middle" class="t-blue">P1</text>
<rect x="315.6" y="16" width="29.4" height="32" class="s-amber f-amber" stroke-width="2"/>
<text x="330.3" y="37" text-anchor="middle" class="t-amber">P3</text>
<rect x="345.0" y="16" width="117.5" height="32" class="s-green f-green" stroke-width="2"/>
<text x="403.8" y="37" text-anchor="middle" class="t-green">P2</text>
<rect x="462.5" y="16" width="117.5" height="32" class="s-purple f-purple" stroke-width="2"/>
<text x="521.2" y="37" text-anchor="middle" class="t-purple">P4</text>
<text x="110.0" y="64" text-anchor="middle" font-size="11" class="t-mute">0</text>
<text x="315.6" y="64" text-anchor="middle" font-size="11" class="t-mute">7</text>
<text x="345.0" y="64" text-anchor="middle" font-size="11" class="t-mute">8</text>
<text x="462.5" y="64" text-anchor="middle" font-size="11" class="t-mute">12</text>
<text x="580.0" y="64" text-anchor="middle" font-size="11" class="t-mute">16</text>
<text x="102" y="104" text-anchor="end" class="t-acc">RR, q = 2</text>
<rect x="110.0" y="86" width="58.8" height="32" class="s-blue f-blue" stroke-width="2"/>
<text x="139.4" y="107" text-anchor="middle" class="t-blue">P1</text>
<rect x="168.8" y="86" width="58.8" height="32" class="s-green f-green" stroke-width="2"/>
<text x="198.1" y="107" text-anchor="middle" class="t-green">P2</text>
<rect x="227.5" y="86" width="58.8" height="32" class="s-blue f-blue" stroke-width="2"/>
<text x="256.9" y="107" text-anchor="middle" class="t-blue">P1</text>
<rect x="286.2" y="86" width="29.4" height="32" class="s-amber f-amber" stroke-width="2"/>
<text x="300.9" y="107" text-anchor="middle" class="t-amber">P3</text>
<rect x="315.6" y="86" width="58.8" height="32" class="s-green f-green" stroke-width="2"/>
<text x="345.0" y="107" text-anchor="middle" class="t-green">P2</text>
<rect x="374.4" y="86" width="58.8" height="32" class="s-purple f-purple" stroke-width="2"/>
<text x="403.8" y="107" text-anchor="middle" class="t-purple">P4</text>
<rect x="433.1" y="86" width="58.8" height="32" class="s-blue f-blue" stroke-width="2"/>
<text x="462.5" y="107" text-anchor="middle" class="t-blue">P1</text>
<rect x="491.9" y="86" width="58.8" height="32" class="s-purple f-purple" stroke-width="2"/>
<text x="521.2" y="107" text-anchor="middle" class="t-purple">P4</text>
<rect x="550.6" y="86" width="29.4" height="32" class="s-blue f-blue" stroke-width="2"/>
<text x="565.3" y="107" text-anchor="middle" class="t-blue">P1</text>
<text x="110.0" y="134" text-anchor="middle" font-size="11" class="t-mute">0</text>
<text x="168.8" y="134" text-anchor="middle" font-size="11" class="t-mute">2</text>
<text x="227.5" y="134" text-anchor="middle" font-size="11" class="t-mute">4</text>
<text x="286.2" y="134" text-anchor="middle" font-size="11" class="t-mute">6</text>
<text x="315.6" y="134" text-anchor="middle" font-size="11" class="t-mute">7</text>
<text x="374.4" y="134" text-anchor="middle" font-size="11" class="t-mute">9</text>
<text x="433.1" y="134" text-anchor="middle" font-size="11" class="t-mute">11</text>
<text x="491.9" y="134" text-anchor="middle" font-size="11" class="t-mute">13</text>
<text x="550.6" y="134" text-anchor="middle" font-size="11" class="t-mute">15</text>
<text x="580.0" y="134" text-anchor="middle" font-size="11" class="t-mute">16</text>
</g></svg>

<h2>5. C programs (tested with gcc)</h2>
<p>FCFS is literally "dequeue in arrival order". Round robin needs a circular queue of job numbers. Both are below; the full program also implements non-preemptive SJF and priority by picking, at each decision, the arrived job with the smallest key, and it reproduces every number in the worked examples.</p>
<pre><code>#include &lt;stdio.h&gt;
#define MAXJ 10
int n, at[MAXJ], bt[MAXJ], ct[MAXJ];

void fcfs() {                                  /* jobs listed in arrival order */
    int t = 0;
    for (int i = 0; i &lt; n; i++) {
        if (t &lt; at[i]) t = at[i];              /* CPU idle until the job arrives */
        t += bt[i]; ct[i] = t;
    }
}

int cq[MAXJ], f = -1, r = -1;                  /* circular ready queue */
void enq(int x) { if (f == -1) f = r = 0; else r = (r + 1) % MAXJ; cq[r] = x; }
int deq() { int x = cq[f]; if (f == r) f = r = -1; else f = (f + 1) % MAXJ; return x; }

void rr(int q) {
    int rem[MAXJ], t = 0, next = 0, left = n;
    for (int i = 0; i &lt; n; i++) rem[i] = bt[i];
    while (left) {
        while (next &lt; n &amp;&amp; at[next] &lt;= t) enq(next++);   /* admit arrivals */
        if (f == -1) { t = at[next]; continue; }          /* CPU idle */
        int j = deq(), run = rem[j] &lt; q ? rem[j] : q;
        t += run; rem[j] -= run;
        while (next &lt; n &amp;&amp; at[next] &lt;= t) enq(next++);   /* arrivals during the slice */
        if (rem[j] &gt; 0) enq(j);                           /* unfinished: back to the rear */
        else { ct[j] = t; left--; }
    }
}

void report() {
    double tw = 0, tt = 0;
    for (int i = 0; i &lt; n; i++) {
        int tat = ct[i] - at[i], wt = tat - bt[i];
        tw += wt; tt += tat;
        printf("P%d CT=%d TAT=%d WT=%d\n", i + 1, ct[i], tat, wt);
    }
    printf("avg WT = %.2f  avg TAT = %.2f\n", tw / n, tt / n);
}</code></pre>
<p>Sample run for worked example 4 (rr(4) on 24, 3, 3): "P1 CT=30 TAT=30 WT=6, P2 CT=7 TAT=7 WT=4, P3 CT=10 TAT=10 WT=7, avg WT = 5.67 avg TAT = 15.67".</p>

<div class="tool"><p class="tt">Scheduling calculator <span>one job per line: name arrival burst [priority]</span></p>
<textarea data-x="jobs" rows="5">P1 0 7 2
P2 2 4 1
P3 4 1 3
P4 5 4 2</textarea>
<div class="row"><label>Policy <select data-x="pol"><option value="f">FCFS (queue)</option><option value="s">SJF non-preemptive (priority queue on burst)</option><option value="p">Priority non-preemptive (smaller = higher)</option><option value="r">Round robin (circular queue)</option></select></label>
<label>q <input data-x="q" value="2" size="3"></label>
<button type="button" class="btn p" data-x="run">Schedule</button><button type="button" class="btn" data-x="ex">Load Weiss jobs</button></div>
<div data-x="gantt"></div>
<div class="out" data-x="tab"></div>
</div>
<p>Try the same four jobs under each policy and compare the averages. For round robin, a job that arrives during a time slice joins the queue before the job that was just preempted (the usual textbook convention, also used in the C program).</p>

<h2>6. Comparing the policies</h2>
<div class="tw"><table>
<tr><th class="l">Policy</th><th class="l">Advantage</th><th class="l">Disadvantage</th></tr>
<tr><td class="l">FCFS</td><td class="l">simplest; fair in arrival order; one plain queue</td><td class="l r">convoy effect: short jobs wait behind a long one</td></tr>
<tr><td class="l">SJF</td><td class="l g">minimum average waiting / completion time (proved above)</td><td class="l r">needs burst times in advance; long jobs may starve</td></tr>
<tr><td class="l">Priority</td><td class="l">important jobs first</td><td class="l r">starvation of low priorities (fix: ageing, raising priority with waiting time)</td></tr>
<tr><td class="l">Round robin</td><td class="l g">fair, good response time for interactive users</td><td class="l r">many context switches if q is small; becomes FCFS if q is very large</td></tr>
</table></div>
<div class="box tip"><p class="t">How to score full marks on a scheduling numerical</p>
<ol><li>Copy the job table and state the policy, the tie-breaking rule and (for priority) the convention.</li>
<li>Draw the Gantt chart with every boundary time written under it.</li>
<li>Make a table: AT, BT, CT, TAT = CT − AT, WT = TAT − BT.</li>
<li>Write the averages as fractions and decimals (23/4 = 5.75).</li>
<li>Name the queue used: FIFO queue, priority queue or circular queue.</li></ol></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Computing WT as start time − AT for round robin: a preempted job waits several times. Use WT = TAT − BT.</li>
<li>In SJF, choosing among <b>all</b> jobs instead of only those that have <b>arrived</b>.</li>
<li>Forgetting idle time when no job has arrived yet.</li>
<li>Re-queuing the preempted job before the jobs that arrived during its slice (unless the question says otherwise).</li>
<li>Saying SJF is always best: it minimises the average, but it can starve long jobs and needs the burst times in advance.</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Queue applications on your slides</div><div class="bk">Waiting lists for printer, disk, CPU; IO buffers, pipes, sockets; MP3 buffers and playlists; interrupt handling in arrival order.</div></div>
<div class="flip"><div class="fr">TAT and WT</div><div class="bk">TAT = CT − AT; WT = TAT − BT.</div></div>
<div class="flip"><div class="fr">FCFS uses</div><div class="bk">A simple FIFO queue.</div></div>
<div class="flip"><div class="fr">Round robin uses</div><div class="bk">A circular queue; each job gets at most q time units per turn.</div></div>
<div class="flip"><div class="fr">SJF and priority use</div><div class="bk">A priority queue (key = burst time or priority).</div></div>
<div class="flip"><div class="fr">Weiss jobs 15, 8, 3, 10</div><div class="bk">FCFS average completion 25; SJF 17.75.</div></div>
<div class="flip"><div class="fr">Why SJF is optimal</div><div class="bk">C = (N+1)Σt − Σk·t; putting longer jobs later maximises Σk·t, minimising C.</div></div>
<div class="flip"><div class="fr">Convoy effect</div><div class="bk">In FCFS, short jobs stuck behind a long job.</div></div>
<div class="flip"><div class="fr">Starvation fix</div><div class="bk">Ageing: raise a job's priority the longer it waits.</div></div>
</div>
`,
  quiz: [
    {q: 'Which application on your slides needs FIFO order?', o: ['undo in a text editor', 'handling interrupts in the order they arrive', 'checking balanced brackets', 'evaluating a postfix expression'], a: 1, w: 'Arrival-order processing is FIFO; the others are stack applications.'},
    {q: 'A keyboard buffer between the keyboard and a program is best implemented as', o: ['a stack', 'a circular queue', 'a priority queue', 'a binary tree'], a: 1, w: 'Keys must be read in the order typed, and a fixed circular buffer reuses space.'},
    {q: 'Turnaround time is', o: ['CT − BT', 'CT − AT', 'AT − CT', 'WT − BT'], a: 1, w: 'TAT = completion time − arrival time.'},
    {q: 'Waiting time is', o: ['TAT − BT', 'CT + AT', 'BT − AT', 'TAT + BT'], a: 0, w: 'Time in the system minus time actually running.'},
    {q: 'FCFS scheduling uses which data structure for the ready queue?', o: ['stack', 'simple FIFO queue', 'priority queue', 'deque'], a: 1, w: 'Jobs are dequeued in the order they were enqueued.'},
    {q: 'Round robin scheduling uses', o: ['a stack', 'a circular queue', 'a sorted array', 'a deque only'], a: 1, w: 'The front job runs for a quantum and, if unfinished, goes to the rear: a circular rotation.'},
    {q: 'Jobs 15, 8, 3, 10 (all at time 0). Average completion time under SJF?', o: ['25', '17.75', '16', '8.75'], a: 1, w: 'Order 3, 8, 10, 15 → completions 3, 11, 21, 36 → 71/4 = 17.75.'},
    {q: 'Same jobs in the order given (FCFS). Average completion time?', o: ['25', '17.75', '36', '23'], a: 0, w: 'Completions 15, 23, 26, 36 → 100/4 = 25.'},
    {q: 'FCFS: P1 (0, 5), P2 (1, 3), P3 (2, 8), P4 (3, 6). Waiting time of P4?', o: ['13', '16', '10', '19'], a: 0, w: 'P4 starts at 16 and arrived at 3: WT = 16 − 3 = 13.'},
    {q: 'Round robin, q = 4, P1 24, P2 3, P3 3 all at 0. Completion time of P3?', o: ['10', '7', '13', '30'], a: 0, w: 'P1 0–4, P2 4–7, P3 7–10.'},
    {q: 'Which policy minimises the average waiting time of jobs that are all available at time 0?', o: ['FCFS', 'round robin', 'shortest job first', 'longest job first'], a: 2, w: 'Weiss proves the shortest-first order is optimal.'},
    {q: 'The convoy effect is a drawback of', o: ['SJF', 'FCFS', 'round robin', 'priority with ageing'], a: 1, w: 'Short jobs queue up behind one long job.'},
    {q: 'A low-priority job that never runs because higher-priority jobs keep arriving suffers', o: ['overflow', 'starvation', 'underflow', 'thrashing'], a: 1, w: 'Starvation; the usual cure is ageing.'},
    {q: 'In round robin, what happens if the quantum q is larger than every burst time?', o: ['it becomes SJF', 'it becomes FCFS', 'it never finishes', 'it becomes a stack'], a: 1, w: 'Every job finishes in its first turn, in arrival order.'},
    {q: 'SJF non-preemptive: P1 (0, 7), P2 (2, 4), P3 (4, 1), P4 (5, 4). Which job runs second?', o: ['P2', 'P3', 'P4', 'P1'], a: 1, w: 'At t = 7 the arrived jobs are P2, P3, P4; P3 has the shortest burst.'},
    {q: 'Spot the error: "WT in round robin = time the job first starts − its arrival time"', o: ['correct', 'wrong: a preempted job waits again later; use WT = TAT − BT', 'wrong: WT = CT + BT', 'correct only for q = 1'], a: 1, w: 'Only the first wait is counted by that formula.'}
  ],
  exam: [
    {q: 'List the applications of queues given in your slides and explain any two in detail. (5 marks)', m: 5, ans: String.raw`<p><b>List (2 marks).</b> Waiting lists for a single shared resource (printer, disk, CPU); asynchronous data transfer between processes (IO buffers, pipes, file IO, sockets); buffers in MP3/CD players and playlists; interrupt handling in the operating system.</p>
<p><b>Shared resource (1.5 marks).</b> Several users send documents to one printer; the spooler enqueues each job at the rear and the printer dequeues from the front, so jobs print in the order submitted. The CPU ready queue works the same way under FCFS.</p>
<p><b>IO buffer (1.5 marks).</b> A fast producer (keyboard, network) and a slower consumer (program) are decoupled by a circular buffer: the producer enqueues at the rear, the consumer dequeues from the front, so data is processed in arrival order without loss until the buffer is full.</p>`},
    {q: 'Jobs j1, j2, j3, j4 with running times 15, 8, 3 and 10 are to be run on a single processor (non-preemptive). Find the average completion time for the order j1 j2 j3 j4 and for the optimal order. Prove that shortest-job-first is optimal. (10 marks)', m: 10, ans: String.raw`<p><b>Order j1 j2 j3 j4 (2 marks).</b> Gantt 0–15–23–26–36; completion times 15, 23, 26, 36; average 100/4 = 25.</p>
<p><b>Optimal order (3 marks).</b> Shortest first: j3 (3), j2 (8), j4 (10), j1 (15). Gantt 0–3–11–21–36; completion times 3, 11, 21, 36; average 71/4 = 17.75.</p>
<p><b>Proof (5 marks).</b> For order $i_1, \dots, i_N$ the k-th job finishes at $t_{i_1} + \dots + t_{i_k}$, so the total is $C = \sum_{k=1}^{N}(N-k+1)t_{i_k} = (N+1)\sum t_{i_k} - \sum k\,t_{i_k}$. The first term is fixed. Suppose positions x &gt; y have $t_{i_x} &lt; t_{i_y}$ (a longer job runs earlier). Swapping them changes $\sum k\,t$ by $(x - y)(t_{i_y} - t_{i_x}) &gt; 0$, so C decreases. Hence any order that is not non-decreasing in time can be improved, and the optimal schedule runs the shortest job first (a greedy choice).</p>`},
    {q: 'Consider P1 (AT 0, BT 5), P2 (1, 3), P3 (2, 8), P4 (3, 6). Draw the Gantt chart for FCFS and compute the average waiting time and average turnaround time. Which data structure holds the ready jobs? (6 marks)', m: 6, ans: String.raw`<p><b>Gantt (2 marks).</b> P1 0–5, P2 5–8, P3 8–16, P4 16–22.</p>
<div class="tw"><table><tr><th>Job</th><th>AT</th><th>BT</th><th>CT</th><th>TAT</th><th>WT</th></tr>
<tr><td>P1</td><td>0</td><td>5</td><td>5</td><td>5</td><td>0</td></tr>
<tr><td>P2</td><td>1</td><td>3</td><td>8</td><td>7</td><td>4</td></tr>
<tr><td>P3</td><td>2</td><td>8</td><td>16</td><td>14</td><td>6</td></tr>
<tr><td>P4</td><td>3</td><td>6</td><td>22</td><td>19</td><td>13</td></tr></table></div>
<p><b>Averages (3 marks).</b> WT = 23/4 = 5.75; TAT = 45/4 = 11.25. <b>Data structure (1 mark):</b> a simple FIFO queue (enqueue on arrival, dequeue when the CPU is free).</p>`},
    {q: 'Three processes P1, P2, P3 with burst times 24, 3, 3 arrive at time 0. Using round robin with time quantum 4, show the contents of the circular ready queue at each step, the Gantt chart, and the average waiting time. Write the C function that simulates it with a circular queue. (10 marks)', m: 10, ans: String.raw`<p><b>Queue trace (3 marks).</b> t=0 [P1 P2 P3] → P1 runs 0–4, 20 left, re-queued: [P2 P3 P1]. t=4 P2 runs 4–7, done: [P3 P1]. t=7 P3 runs 7–10, done: [P1]. t=10 onwards P1 runs 10–14, 14–18, 18–22, 22–26, 26–30, re-queued after each slice until done.</p>
<p><b>Gantt (2 marks).</b> P1 0–4 | P2 4–7 | P3 7–10 | P1 10–30.</p>
<p><b>Waiting time (2 marks).</b> WT = CT − BT: P1 30 − 24 = 6, P2 7 − 3 = 4, P3 10 − 3 = 7; average 17/3 ≈ 5.67.</p>
<pre><code>void rr(int q) {
    int rem[MAXJ], t = 0, next = 0, left = n;
    for (int i = 0; i &lt; n; i++) rem[i] = bt[i];
    while (left) {
        while (next &lt; n &amp;&amp; at[next] &lt;= t) enq(next++);
        if (f == -1) { t = at[next]; continue; }
        int j = deq(), run = rem[j] &lt; q ? rem[j] : q;
        t += run; rem[j] -= run;
        while (next &lt; n &amp;&amp; at[next] &lt;= t) enq(next++);
        if (rem[j] &gt; 0) enq(j); else { ct[j] = t; left--; }
    }
}</code></pre>
<p>(3 marks; enq/deq are the circular queue operations with (i + 1) % MAXJ.)</p>`},
    {q: 'Five processes arrive at time 0 with (burst, priority): P1 (10, 3), P2 (1, 1), P3 (2, 4), P4 (1, 5), P5 (5, 2); a smaller number means higher priority. Using non-preemptive priority scheduling, draw the Gantt chart and find the average waiting time. Explain how a priority queue is used and one drawback of the method. (6 marks)', m: 6, ans: String.raw`<p><b>Gantt (2 marks).</b> P2 0–1, P5 1–6, P1 6–16, P3 16–18, P4 18–19.</p>
<p><b>WT (2 marks).</b> P1 6, P2 0, P3 16, P4 18, P5 1; average 41/5 = 8.2 (average TAT 60/5 = 12).</p>
<p><b>Priority queue (1 mark).</b> Ready jobs are inserted with their priority; the scheduler calls deleteHighestPriority each time the CPU becomes free; equal priorities are served FIFO.</p>
<p><b>Drawback (1 mark).</b> Starvation of low-priority jobs (P4 waits 18 units); remedy: ageing.</p>`},
    {q: 'Processes P1 (AT 0, BT 7), P2 (2, 4), P3 (4, 1), P4 (5, 4). Compute the average waiting time for (a) non-preemptive SJF and (b) round robin with quantum 2. Comment on the result. (8 marks)', m: 8, ans: String.raw`<p><b>(a) SJF (3 marks).</b> P1 0–7 (only job at 0); at 7 choose P3 (1): 7–8; P2 and P4 tie at 4, P2 arrived first: 8–12, P4 12–16. WT: P1 0, P2 6, P3 3, P4 7; average 16/4 = 4.</p>
<p><b>(b) RR, q = 2 (4 marks).</b> P1 0–2, P2 2–4, P1 4–6, P3 6–7, P2 7–9, P4 9–11, P1 11–13, P4 13–15, P1 15–16. CT: P1 16, P2 9, P3 7, P4 15. WT = CT − AT − BT: 9, 3, 2, 6; average 20/4 = 5.</p>
<p><b>Comment (1 mark).</b> SJF has the lower average waiting time; RR gives every process the CPU early (better response), at the cost of more context switches.</p>`},
    {q: 'Compare FCFS, SJF, priority and round robin scheduling: the queue used, preemption, one advantage and one disadvantage of each. (5 marks)', m: 5, ans: String.raw`<div class="tw"><table><tr><th class="l">Policy</th><th class="l">Queue</th><th class="l">Preemptive</th><th class="l">Advantage</th><th class="l">Disadvantage</th></tr>
<tr><td class="l">FCFS</td><td class="l">FIFO queue</td><td class="l">no</td><td class="l">simple, fair by arrival</td><td class="l">convoy effect</td></tr>
<tr><td class="l">SJF</td><td class="l">priority queue (burst)</td><td class="l">no (SRTF yes)</td><td class="l">minimum average waiting time</td><td class="l">needs burst times; starvation</td></tr>
<tr><td class="l">Priority</td><td class="l">priority queue</td><td class="l">either</td><td class="l">urgent jobs first</td><td class="l">starvation (fix: ageing)</td></tr>
<tr><td class="l">Round robin</td><td class="l">circular queue</td><td class="l">yes</td><td class="l">fair, good response time</td><td class="l">context-switch overhead</td></tr></table></div>
<p>1.25 marks per row.</p>`}
  ],
  init: function (root) {
    var ta = root.querySelector('[data-x=jobs]'), pol = root.querySelector('[data-x=pol]'), qIn = root.querySelector('[data-x=q]');
    var gEl = root.querySelector('[data-x=gantt]'), tab = root.querySelector('[data-x=tab]');
    var COL = ['blue', 'green', 'amber', 'purple', 'teal', 'pink', 'red'];
    function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
    function parse() {
      var lines = String(ta.value || '').split('\n'), jobs = [];
      for (var i = 0; i < lines.length && jobs.length < 10; i++) {
        var p = lines[i].trim().split(/[\s,]+/);
        if (p.length < 3 || !p[0]) continue;
        var a = parseInt(p[1], 10), b = parseInt(p[2], 10), pr = p.length > 3 ? parseInt(p[3], 10) : 0;
        if (isNaN(a) || isNaN(b) || a < 0 || b <= 0 || b > 200 || a > 500) return {err: 'Line ' + (i + 1) + ': need name, arrival ≥ 0, burst 1 to 200.'};
        jobs.push({n: p[0].slice(0, 6), a: a, b: b, p: isNaN(pr) ? 0 : pr, k: jobs.length});
      }
      if (!jobs.length) return {err: 'Enter at least one job.'};
      jobs.sort(function (x, y) { return x.a - y.a || x.k - y.k; });
      return {jobs: jobs};
    }
    function schedule(jobs, mode, q) {
      var segs = [], t = 0, n = jobs.length, i;
      jobs.forEach(function (j) { j.rem = j.b; j.ct = -1; });
      if (mode === 'f') {
        jobs.forEach(function (j) { if (t < j.a) t = j.a; segs.push([t, t + j.b, j]); t += j.b; j.ct = t; });
      } else if (mode === 's' || mode === 'p') {
        var done = 0;
        while (done < n) {
          var best = null;
          for (i = 0; i < n; i++) { var j = jobs[i]; if (j.ct < 0 && j.a <= t) { var key = mode === 's' ? j.b : j.p, bk = best ? (mode === 's' ? best.b : best.p) : 0; if (!best || key < bk) best = j; } }
          if (!best) { var nx = null; for (i = 0; i < n; i++) if (jobs[i].ct < 0 && (!nx || jobs[i].a < nx.a)) nx = jobs[i]; t = nx.a; continue; }
          segs.push([t, t + best.b, best]); t += best.b; best.ct = t; done++;
        }
      } else {
        var queue = [], next = 0, left = n, guard = 0;
        while (left && guard++ < 5000) {
          while (next < n && jobs[next].a <= t) queue.push(jobs[next++]);
          if (!queue.length) { t = jobs[next].a; continue; }
          var c = queue.shift(), run = Math.min(c.rem, q);
          if (segs.length && segs[segs.length - 1][2] === c && segs[segs.length - 1][1] === t) segs[segs.length - 1][1] = t + run; else segs.push([t, t + run, c]);
          t += run; c.rem -= run;
          while (next < n && jobs[next].a <= t) queue.push(jobs[next++]);
          if (c.rem > 0) queue.push(c); else { c.ct = t; left--; }
        }
      }
      return segs;
    }
    function run() {
      var r = parse(); if (r.err) { gEl.innerHTML = ''; tab.innerHTML = '<span class="tag red">' + esc(r.err) + '</span>'; return; }
      var q = parseInt(qIn.value, 10); if (isNaN(q) || q < 1) q = 1; if (q > 100) q = 100;
      var jobs = r.jobs, segs = schedule(jobs, pol.value, q);
      var tmax = segs[segs.length - 1][1], W = 600, sc = (W - 20) / Math.max(tmax, 1);
      var s = '<svg viewBox="0 0 ' + W + ' 76" class="fig" role="img" aria-label="Gantt chart">', ticks = {};
      segs.forEach(function (g) {
        var x = 10 + g[0] * sc, w = (g[1] - g[0]) * sc, c = COL[g[2].k % COL.length];
        s += '<rect x="' + x.toFixed(1) + '" y="6" width="' + w.toFixed(1) + '" height="32" class="s-' + c + ' f-' + c + '" stroke-width="2"/>';
        if (w >= 20) s += '<text x="' + (x + w / 2).toFixed(1) + '" y="27" text-anchor="middle" font-size="12" class="t-' + c + '">' + esc(g[2].n) + '</text>';
        ticks[g[0]] = 1; ticks[g[1]] = 1;
      });
      var last = -100;
      Object.keys(ticks).map(Number).sort(function (a, b) { return a - b; }).forEach(function (tk) {
        var x = 10 + tk * sc; if (x - last < 16) return; last = x;
        s += '<text x="' + x.toFixed(1) + '" y="56" text-anchor="middle" font-size="11" class="t-mute">' + tk + '</text>';
      });
      gEl.innerHTML = s + '</svg>';
      var h = '<div class="tw"><table><tr><th>Job</th><th>AT</th><th>BT</th>' + (pol.value === 'p' ? '<th>Pri</th>' : '') + '<th>CT</th><th>TAT</th><th>WT</th></tr>', sw = 0, st = 0;
      jobs.slice().sort(function (x, y) { return x.k - y.k; }).forEach(function (j) {
        var tat = j.ct - j.a, wt = tat - j.b; sw += wt; st += tat;
        h += '<tr><td>' + esc(j.n) + '</td><td>' + j.a + '</td><td>' + j.b + '</td>' + (pol.value === 'p' ? '<td>' + j.p + '</td>' : '') + '<td>' + j.ct + '</td><td>' + tat + '</td><td>' + wt + '</td></tr>';
      });
      var n = jobs.length;
      h += '</table></div>Average WT = ' + sw + '/' + n + ' = ' + (sw / n).toFixed(2) + ' · average TAT = ' + st + '/' + n + ' = ' + (st / n).toFixed(2);
      tab.innerHTML = h;
    }
    root.querySelector('[data-x=run]').addEventListener('click', run);
    root.querySelector('[data-x=ex]').addEventListener('click', function () { ta.value = 'j1 0 15\nj2 0 8\nj3 0 3\nj4 0 10'; pol.value = 's'; run(); });
    pol.addEventListener('change', run);
    run();
  }
});
