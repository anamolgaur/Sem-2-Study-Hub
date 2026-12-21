(function () {
var Q = [
 {q: 'Q1 (Module 1). (a) Evaluate the postfix expression 6 5 2 3 + 8 * + 3 + * and show the stack after every symbol. (5) (b) A circular queue has 5 slots (0 to 4), front = rear = −1. Perform: enqueue 10, 20, 30, 40; dequeue; dequeue; enqueue 50, 60, 70, 80. Give front, rear and the contents after each step and say what happens to 80. (5)', m: 10, ans: String.raw`
<h3>(a) Postfix evaluation</h3>
<div class="tw"><table><tr><th>Symbol</th><th class="l">Action</th><th class="l">Stack (bottom → top)</th></tr>
<tr><td>6, 5, 2, 3</td><td class="l">push</td><td class="l">6 5 2 3</td></tr>
<tr><td>+</td><td class="l">2 + 3</td><td class="l">6 5 5</td></tr>
<tr><td>8</td><td class="l">push</td><td class="l">6 5 5 8</td></tr>
<tr><td>*</td><td class="l">5 × 8</td><td class="l">6 5 40</td></tr>
<tr><td>+</td><td class="l">5 + 40</td><td class="l">6 45</td></tr>
<tr><td>3</td><td class="l">push</td><td class="l">6 45 3</td></tr>
<tr><td>+</td><td class="l">45 + 3</td><td class="l">6 48</td></tr>
<tr class="hl"><td>*</td><td class="l">6 × 48</td><td class="l"><b>288</b></td></tr></table></div>
<h3>(b) Circular queue, size 5</h3>
<div class="tw"><table><tr><th class="l">Operation</th><th>front</th><th>rear</th><th class="l">Slots 0..4</th></tr>
<tr><td class="l">enq 10, 20, 30, 40</td><td>0</td><td>3</td><td class="l">10 20 30 40 –</td></tr>
<tr><td class="l">deq (10)</td><td>1</td><td>3</td><td class="l">– 20 30 40 –</td></tr>
<tr><td class="l">deq (20)</td><td>2</td><td>3</td><td class="l">– – 30 40 –</td></tr>
<tr><td class="l">enq 50</td><td>2</td><td>4</td><td class="l">– – 30 40 50</td></tr>
<tr><td class="l">enq 60 (wraps)</td><td>2</td><td>0</td><td class="l">60 – 30 40 50</td></tr>
<tr><td class="l">enq 70</td><td>2</td><td>1</td><td class="l">60 70 30 40 50</td></tr>
<tr class="hl"><td class="l">enq 80</td><td>2</td><td>1</td><td class="l"><b>Overflow</b>: (rear + 1) % 5 = 2 = front</td></tr></table></div>
<p>Queue order from front: 30, 40, 50, 60, 70.</p>`},
 {q: 'Q2 (Module 2). Write C functions to (i) insert a node after a given key and (ii) delete the node with a given key in a singly linked list. Show START and the links before and after deleting 30 from 10 → 20 → 30 → 40. (10)', m: 10, ans: String.raw`
<pre><code>struct node { int info; struct node *link; };

void insertAfter(struct node *start, int key, int item) {
    struct node *p = start;
    while (p != NULL &amp;&amp; p-&gt;info != key) p = p-&gt;link;
    if (p == NULL) { printf("Key not found\n"); return; }
    struct node *t = malloc(sizeof *t);
    t-&gt;info = item;  t-&gt;link = p-&gt;link;  p-&gt;link = t;
}

struct node *deleteKey(struct node *start, int key) {
    struct node *p = start, *prev = NULL;
    while (p != NULL &amp;&amp; p-&gt;info != key) { prev = p; p = p-&gt;link; }
    if (p == NULL) return start;               /* not found */
    if (prev == NULL) start = p-&gt;link;         /* deleting first node */
    else prev-&gt;link = p-&gt;link;
    free(p);
    return start;
}</code></pre>
<p>Before: START → [10|•] → [20|•] → [30|•] → [40|NULL]. The search stops with prev = node 20, p = node 30. After <code>prev-&gt;link = p-&gt;link</code>: START → 10 → 20 → 40 → NULL, and node 30 is freed (returned to AVAIL).</p>
<p>Marking: insert function 3, delete with the first-node case 4, diagram 3.</p>`},
 {q: 'Q3 (Module 3). Solve by the master theorem: (i) T(n) = 4T(n/2) + n (ii) T(n) = 2T(n/2) + n² (iii) T(n) = T(n/2) + 1. Then find the exact number of times the inner statement runs in: for (i = 1; i <= n; i *= 2) for (j = 1; j <= n; j++) x++; when n = 32. (10)', m: 10, ans: String.raw`
<div class="tw"><table><tr><th></th><th>a, b, f(n)</th><th>$n^{\log_b a}$</th><th>Case</th><th>Answer</th></tr>
<tr><td>(i)</td><td>4, 2, n</td><td>$n^2$</td><td>1 (f smaller)</td><td>$\Theta(n^2)$</td></tr>
<tr><td>(ii)</td><td>2, 2, n²</td><td>$n$</td><td>3 (f larger, regularity holds: $2(n/2)^2 = n^2/2 \le c\,n^2$)</td><td>$\Theta(n^2)$</td></tr>
<tr><td>(iii)</td><td>1, 2, 1</td><td>$n^0 = 1$</td><td>2 (equal)</td><td>$\Theta(\log n)$</td></tr></table></div>
<p>Loop: i takes 1, 2, 4, 8, 16, 32: that is $\log_2 32 + 1 = 6$ values; the inner loop runs 32 times each, so x++ runs $6 \times 32 = \mathbf{192}$ times. In general $n(\lfloor\log_2 n\rfloor + 1) = \Theta(n \log n)$.</p>`},
 {q: 'Q4 (Module 3). Sort 38, 27, 43, 3, 9, 82, 10, 15 by merge sort. Draw the split tree and the merge tree and count the comparisons in each merge. State the time complexity in all cases and the extra space. (10)', m: 10, ans: String.raw`
<p><b>Split:</b> [38 27 43 3 | 9 82 10 15] → [38 27 | 43 3] [9 82 | 10 15] → single elements.</p>
<div class="tw"><table><tr><th class="l">Merge</th><th class="l">Result</th><th>Comparisons</th></tr>
<tr><td class="l">[38] + [27]</td><td class="l">27 38</td><td>1</td></tr>
<tr><td class="l">[43] + [3]</td><td class="l">3 43</td><td>1</td></tr>
<tr><td class="l">[9] + [82]</td><td class="l">9 82</td><td>1</td></tr>
<tr><td class="l">[10] + [15]</td><td class="l">10 15</td><td>1</td></tr>
<tr><td class="l">[27 38] + [3 43]</td><td class="l">3 27 38 43</td><td>3</td></tr>
<tr><td class="l">[9 82] + [10 15]</td><td class="l">9 10 15 82</td><td>3</td></tr>
<tr class="hl"><td class="l">[3 27 38 43] + [9 10 15 82]</td><td class="l">3 9 10 15 27 38 43 82</td><td>7</td></tr></table></div>
<p>Total 17 comparisons (counted by program). $T(n) = 2T(n/2) + n = \Theta(n \log n)$ in best, average and worst case; extra space $\Theta(n)$ for the temporary array; stable.</p>`},
 {q: 'Q5 (Module 3). Insert 25, 42, 96, 101, 102, 162, 197, 201 into a hash table of size 11 with h(k) = k mod 11 using (i) linear probing (ii) quadratic probing h(k) + i². Show both tables and the number of probes (collisions) per key. (10)', m: 10, ans: String.raw`
<p>Home slots: 25→3, 42→9, 96→8, 101→2, 102→3, 162→8, 197→10, 201→3.</p>
<div class="tw"><table><tr><th>Slot</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th></tr>
<tr><td>Linear</td><td>197</td><td>–</td><td>101</td><td>25</td><td>102</td><td>201</td><td>–</td><td>–</td><td>96</td><td>42</td><td>162</td></tr>
<tr><td>Quadratic</td><td>–</td><td>162</td><td>101</td><td>25</td><td>102</td><td>–</td><td>–</td><td>201</td><td>96</td><td>42</td><td>197</td></tr></table></div>
<p><b>Linear:</b> 102 (3 full → 4): 1 collision; 162 (8, 9 full → 10): 2; 197 (10 full → 0): 1; 201 (3, 4 full → 5): 2. Total 6.</p>
<p><b>Quadratic:</b> 102: 3 → 3+1 = 4 (1); 162: 8 → 9 → 8+4 = 12 mod 11 = 1 (2); 197: slot 10 free (0); 201: 3 → 4 → 3+4 = 7 (2). Total 5. Linear probing builds the cluster 2–5 (primary clustering); quadratic jumps out of it.</p>`},
 {q: 'Q6 (Module 4). Insert 50, 20, 60, 10, 8, 15, 32, 46, 11, 48 into an empty AVL tree. Name each rotation and draw the final tree with balance factors. (10)', m: 10, ans: String.raw`
<ol>
<li>50, 20, 60, 10: no imbalance.</li>
<li><b>8</b>: node 20 gets balance +2 with 8 in the left-left: <b>LL (right rotation) at 20</b>. Subtree becomes 10 with children 8 and 20.</li>
<li><b>15</b>: root 50 gets +2; 15 went left then right (50 → 10 → 20 → 15): <b>LR at 50</b>. New root 20: left 10 (8, 15), right 50 (60).</li>
<li>32, 46, 11: no imbalance (32 under 50's left, 46 under 32's right, 11 under 15's left).</li>
<li><b>48</b>: node 32 gets −2 with 48 in the right-right: <b>RR (left rotation) at 32</b>. Subtree becomes 46 with children 32 and 48.</li>
</ol>
<p><b>Final tree</b> (preorder, checked by program): 20, 10, 8, 15, 11, 50, 46, 32, 48, 60. Root 20; left 10 (8, 15 with left child 11); right 50 (46 with 32 and 48, and 60). Height 4 (counting nodes). Balance factors (left height − right height): 20: 3 − 3 = 0; 10: 1 − 2 = −1; 15: +1; 50: 2 − 1 = +1; 46: 0; every leaf 0.</p>`},
 {q: 'Q7 (Module 4). Apply Dijkstra from A on the directed graph A→B 4, A→C 2, B→C 5, B→D 10, C→E 3, E→D 4, D→F 11. Give the distance table after each vertex is finalised and the shortest-path tree. (10)', m: 10, ans: String.raw`
<div class="tw"><table><tr><th>Finalised</th><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th><th>F</th></tr>
<tr><td>start</td><td>0</td><td>∞</td><td>∞</td><td>∞</td><td>∞</td><td>∞</td></tr>
<tr><td>A</td><td><b>0</b></td><td>4</td><td>2</td><td>∞</td><td>∞</td><td>∞</td></tr>
<tr><td>C</td><td></td><td>4</td><td><b>2</b></td><td>∞</td><td>5</td><td>∞</td></tr>
<tr><td>B</td><td></td><td><b>4</b></td><td></td><td>14</td><td>5</td><td>∞</td></tr>
<tr><td>E</td><td></td><td></td><td></td><td>9</td><td><b>5</b></td><td>∞</td></tr>
<tr><td>D</td><td></td><td></td><td></td><td><b>9</b></td><td></td><td>20</td></tr>
<tr class="hl"><td>F</td><td></td><td></td><td></td><td></td><td></td><td><b>20</b></td></tr></table></div>
<p>Order finalised: A, C, B, E, D, F (computed by program). Tree edges: A→B, A→C, C→E, E→D, D→F. Paths: D = A→C→E→D (9), F = A→C→E→D→F (20). B→C (4 + 5 = 9) never improves C.</p>`},
 {q: 'Q8 (Module 4). (a) Construct the binary tree whose inorder is D B E A F C G and preorder is A B D E C F G, and give its postorder. (5) (b) Build a max heap from 10, 20, 15, 30, 40 by repeated insertion and show the array after each insertion. (5)', m: 10, ans: String.raw`
<h3>(a)</h3><p>Preorder's first item A is the root; inorder splits into left {D B E} and right {F C G}. Next preorder item B roots the left (D left, E right); C roots the right (F, G). <b>Postorder: D E B F G C A.</b></p>
<h3>(b) Insert and sift up</h3>
<div class="tw"><table><tr><th class="l">Insert</th><th class="l">Array after sift-up</th></tr>
<tr><td class="l">10</td><td class="l">10</td></tr><tr><td class="l">20</td><td class="l">20 10</td></tr><tr><td class="l">15</td><td class="l">20 10 15</td></tr>
<tr><td class="l">30</td><td class="l">30 20 15 10 (30 swaps with 10, then 20)</td></tr>
<tr class="hl"><td class="l">40</td><td class="l">40 30 15 10 20 (40 swaps with 20, then 30)</td></tr></table></div>`},
 {q: 'Q9 (Module 5). Find the longest common subsequence of X = ABCBDAB and Y = BDCABA. Fill the DP table and trace back. (10)', m: 10, ans: String.raw`
<p>$L[i][j] = L[i-1][j-1] + 1$ if $x_i = y_j$, else $\max(L[i-1][j], L[i][j-1])$.</p>
<div class="tw"><table><tr><th></th><th>–</th><th>B</th><th>D</th><th>C</th><th>A</th><th>B</th><th>A</th></tr>
<tr><th>–</th><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr>
<tr><th>A</th><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td>1</td><td>1</td></tr>
<tr><th>B</th><td>0</td><td>1</td><td>1</td><td>1</td><td>1</td><td>2</td><td>2</td></tr>
<tr><th>C</th><td>0</td><td>1</td><td>1</td><td>2</td><td>2</td><td>2</td><td>2</td></tr>
<tr><th>B</th><td>0</td><td>1</td><td>1</td><td>2</td><td>2</td><td>3</td><td>3</td></tr>
<tr><th>D</th><td>0</td><td>1</td><td>2</td><td>2</td><td>2</td><td>3</td><td>3</td></tr>
<tr><th>A</th><td>0</td><td>1</td><td>2</td><td>2</td><td>3</td><td>3</td><td>4</td></tr>
<tr><th>B</th><td>0</td><td>1</td><td>2</td><td>2</td><td>3</td><td>4</td><td class="hl"><b>4</b></td></tr></table></div>
<p>Length <b>4</b>. Traceback (prefer moving up on ties) gives <b>BCBA</b>; other valid LCSs of length 4 are BDAB and BCAB. Time and space $\Theta(mn)$.</p>`},
 {q: 'Q10 (Module 5). (a) Build a Huffman code for a:45, b:13, c:12, d:16, e:9, f:5 and find the total bits. (6) (b) Give both solutions of 4-queens and state the clash test used by backtracking. (4)', m: 10, ans: String.raw`
<h3>(a) Huffman (always merge the two smallest)</h3>
<ol><li>f 5 + e 9 = 14</li><li>c 12 + b 13 = 25</li><li>14 + d 16 = 30</li><li>25 + 30 = 55</li><li>a 45 + 55 = 100 (root)</li></ol>
<div class="tw"><table><tr><th>Char</th><th>a</th><th>b</th><th>c</th><th>d</th><th>e</th><th>f</th></tr>
<tr><td>Code</td><td>0</td><td>101</td><td>100</td><td>111</td><td>1101</td><td>1100</td></tr>
<tr><td>Bits</td><td>45</td><td>39</td><td>36</td><td>48</td><td>36</td><td>20</td></tr></table></div>
<p>Total <b>224 bits</b> (computed by program) against 300 for a 3-bit fixed code. (Your 0/1 labels may be swapped; the lengths and the total are what matter.)</p>
<h3>(b)</h3><p>(2, 4, 1, 3) and (3, 1, 4, 2). Queens in rows $i$, $k$ clash if $x_i = x_k$ or $|x_i - x_k| = |i - k|$.</p>`}
];
COURSE.lessons.push({
  id: 'm6-5',
  mod: 6,
  title: 'Mock FAT (100 marks): all five modules with model answers',
  min: 180,
  hy: true,
  html: String.raw`
<p class="lead">A full 100-mark, 3-hour paper: ten 10-mark questions, two per module, in the same trace-and-draw style as your real CAT papers. Every number in the model answers was computed by a program before it was written here.</p>
<div class="tool" data-mock><p class="tt">Exam timer and self-marking sheet <span>180 minutes, 100 marks</span></p>
<div class="row"><output class="out" data-x="clock">180:00</output><button class="btn p" data-x="start">Start</button><button class="btn" data-x="pause">Pause</button><button class="btn" data-x="reset">Reset</button></div>
<div class="row" data-x="marks"></div><div class="out" data-x="tot">Mark each answer against the model answer, then the total updates.</div></div>
<h2>Question paper</h2>
<div class="box"><p class="t">Mock FAT: BAITE102 Data Structures and Algorithms</p><p><b>Duration:</b> 3 hours &nbsp; <b>Maximum marks:</b> 100 &nbsp; Answer ALL questions.</p></div>
<ol class="paper">` + Q.map(function (x) { return '<li>' + x.q.replace(/^Q\d+ /, '') + '</li>'; }).join('') + `</ol>
<h2>How to use it</h2>
<p>Sit the paper on paper with the timer running. Then open the exam bank below and mark yourself, question by question, against the model answers.</p>
`,
  quiz: [
    {q: 'In the mock, after the circular queue holds 30 40 50 60 70 with front = 2, rear = 1, enqueue 80 gives', o: ['80 at slot 2', 'Overflow', '80 at slot 0', 'Underflow'], a: 1, w: '(rear + 1) % 5 = 2 = front: full.'},
    {q: 'T(n) = 2T(n/2) + n² solves to', o: ['Θ(n log n)', 'Θ(n²)', 'Θ(n² log n)', 'Θ(n)'], a: 1, w: 'Case 3: f(n) dominates n^(log2 2) = n.'},
    {q: 'Total Huffman bits for a:45 b:13 c:12 d:16 e:9 f:5', o: ['224', '300', '250', '212'], a: 0, w: 'Sum of frequency × code length.'},
    {q: 'LCS length of ABCBDAB and BDCABA', o: ['3', '4', '5', '6'], a: 1, w: 'BCBA, BDAB and BCAB all have length 4.'},
    {q: 'In the mock Dijkstra, the distance of D from A is', o: ['14', '9', '10', '11'], a: 1, w: 'A→C→E→D = 2 + 3 + 4.'}
  ],
  exam: Q,
  init: function (sec) {
    var t = sec.querySelector('[data-mock]'); if (!t) return;
    function q(x) { return t.querySelector('[data-x="' + x + '"]'); }
    var left = 180 * 60, timer = null, h = '';
    for (var i = 1; i <= 10; i++) h += '<span>Q' + i + '</span><input type="number" min="0" max="10" step="0.5" style="width:4em" placeholder="/10">';
    q('marks').innerHTML = h;
    function show() { q('clock').textContent = Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0'); }
    q('start').onclick = function () { if (timer) return; timer = setInterval(function () { if (left > 0) { left--; show(); } else { clearInterval(timer); timer = null; q('clock').textContent = 'Time up'; } }, 1000); };
    q('pause').onclick = function () { clearInterval(timer); timer = null; };
    q('reset').onclick = function () { clearInterval(timer); timer = null; left = 180 * 60; show(); };
    q('marks').addEventListener('input', function () { var s = 0; q('marks').querySelectorAll('input').forEach(function (x) { s += Math.min(10, +x.value || 0); }); q('tot').innerHTML = 'Total: <b>' + s + ' / 100</b>' + (s >= 50 ? ' (pass)' : ''); });
    show();
  }
});
})();
