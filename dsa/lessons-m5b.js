COURSE.lessons.push({
  id: 'm5-6',
  mod: 5,
  title: 'Backtracking: N-queens, sum of subsets and graph colouring (with branch and bound)',
  min: 40,
  hy: true,
  html: String.raw`
<p class="lead">Backtracking is brute force with a brain: build the answer one choice at a time, and the moment a partial answer breaks a rule, undo the last choice and try the next one. The past papers you uploaded asked for a graph-colouring search tree, a sum-of-subsets tree and a branch-and-bound tree, so this lesson covers all three, plus the syllabus example, N-queens.</p>

<h2>1. The idea</h2>
<div class="box def"><p class="t">Definition</p>
<p><b>Backtracking</b> builds a solution vector $(x_1, x_2, \dots, x_n)$ one component at a time by a <b>depth-first search of the state-space tree</b>. After each choice a <b>bounding (feasibility) function</b> checks the partial vector. If it can no longer lead to a solution, that node is <b>dead</b>: the algorithm returns to its parent (<b>backtracks</b>) and tries the parent's next child.</p></div>
<div class="tw"><table><tr><th class="l">Term</th><th class="l">Meaning</th></tr>
<tr><td class="l">State-space tree</td><td class="l">Tree of all partial choices; root = nothing chosen, level $k$ = $x_1..x_k$ chosen</td></tr>
<tr><td class="l">Live node</td><td class="l">Generated, and its children are not all generated yet</td></tr>
<tr><td class="l">E-node</td><td class="l">The live node currently being expanded</td></tr>
<tr><td class="l">Dead node</td><td class="l">Failed the bounding function, or all its children are explored</td></tr>
<tr><td class="l">Explicit constraints</td><td class="l">The values each $x_i$ may take (e.g. a column 1..n)</td></tr>
<tr><td class="l">Implicit constraints</td><td class="l">Rules linking the $x_i$ (e.g. no two queens attack)</td></tr>
</table></div>
<pre><code>Backtrack(k):
    for each value v allowed for x[k]:
        x[k] = v
        if Bounded(x, k):            // partial vector still feasible
            if k == n: print x       // a complete solution
            else Backtrack(k + 1)
        // otherwise try the next v: this is the "backtrack"</code></pre>

<h2>2. N-queens</h2>
<p>Place $n$ queens on an $n \times n$ board so that no two share a row, column or diagonal. Put queen $k$ in row $k$, so $x_k$ is its <b>column</b>. Queen $k$ at $(k, x_k)$ and queen $i$ at $(i, x_i)$ clash when</p>
$$x_i = x_k \quad\text{(same column)}\qquad\text{or}\qquad |x_i - x_k| = |i - k| \quad\text{(same diagonal)}$$
<pre><code>int Place(int k, int col) {          /* can queen k go in column col? */
    for (int i = 1; i &lt; k; i++)
        if (x[i] == col || abs(x[i] - col) == abs(i - k)) return 0;
    return 1;
}
void NQueens(int k, int n) {
    for (int col = 1; col &lt;= n; col++)
        if (Place(k, col)) {
            x[k] = col;
            if (k == n) print(x, n);
            else NQueens(k + 1, n);
        }
}</code></pre>

<div class="tool" data-nq><p class="tt">N-queens visualiser <span>step through the backtracking</span></p>
<div class="row"><label>n <select data-x="n"><option>4</option><option>5</option><option>6</option><option>8</option></select></label><button class="btn p" data-x="step">Next step</button><button class="btn" data-x="run">Run to next solution</button><button class="btn" data-x="reset">Reset</button></div>
<div data-x="board" style="display:grid;gap:2px;max-width:320px;margin:10px 0"></div>
<div class="out" data-x="log">Press Next step.</div></div>

<div class="wex"><p class="lab">Worked example 1 (4-queens state-space tree)</p>
<p class="q">Trace backtracking for 4-queens and give both solutions.</p>
<div class="sol"><div class="steps">
<div class="st">$x_1 = 1$. Row 2: columns 1, 2 clash, so $x_2 = 3$. Row 3: every column clashes. <b>Dead</b>: backtrack to row 2.</div>
<div class="st">$x_2 = 4$. Row 3: $x_3 = 2$. Row 4: every column clashes. Back to row 3: columns 3, 4 clash. Back to row 2: no columns left. Back to row 1.</div>
<div class="st">$x_1 = 2$. Row 2: only $x_2 = 4$. Row 3: $x_3 = 1$. Row 4: $x_4 = 3$. <b>Solution (2, 4, 1, 3).</b></div>
<div class="st">Continuing the search gives the mirror image <b>(3, 1, 4, 2)</b>. 4-queens has exactly 2 solutions; 8-queens has 92 (checked by program).</div>
</div></div></div>

<h2>3. Sum of subsets</h2>
<p>Given positive weights $w_1 \le w_2 \le \dots \le w_n$ (sorted) and a target $M$, find all subsets with sum exactly $M$. $x_i \in \{0, 1\}$ says whether $w_i$ is taken. With $s$ = sum chosen so far and $r$ = sum of the weights not yet decided, a node at level $k$ is worth expanding only if</p>
$$s + r \ge M \qquad\text{(enough weight left to reach } M\text{)}\qquad\text{and}\qquad s + w_{k+1} \le M \qquad\text{(the next weight does not overshoot)}$$
<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">$w = \{5, 10, 12, 13, 15, 18\}$, $M = 30$. Find all solutions.</p>
<div class="sol"><ol>
<li>Start $s = 0$, $r = 73$. Take 5 ($s = 5$), take 10 ($s = 15$). Taking 12 gives 27, then 13 would give 40 > 30, so skip 13 and 15 and 18 all overshoot: back up.</li>
<li>From $s = 15$, skip 12; take 13 → 28, nothing fits: back. Take 15 → <b>30 ✓ {5, 10, 15}</b>.</li>
<li>From $s = 5$, skip 10: take 12 → 17, take 13 → <b>30 ✓ {5, 12, 13}</b>.</li>
<li>Skip 5 entirely: 10 + 12 = 22 and nothing completes it; 12 + 18 = <b>30 ✓ {12, 18}</b>.</li>
<li>Answers (checked by program): {5, 10, 15}, {5, 12, 13}, {12, 18}. As $x$ vectors: (1,1,0,0,1,0), (1,0,1,1,0,0), (0,0,1,0,0,1).</li>
</ol>
<p class="ans">Exam tip: the exact node count depends on whether you test the bound before or after generating a child. State your rule, then draw consistently.</p></div></div>

<h2>4. Graph colouring (m-colouring)</h2>
<p>Colour the vertices with at most $m$ colours so that adjacent vertices differ. $x_k$ = colour of vertex $k$. Bounding: $x_k \ne x_j$ for every neighbour $j < k$. The smallest $m$ that works is the <b>chromatic number</b> $\chi(G)$.</p>
<pre><code>void mColoring(int k) {
    for (int c = 1; c &lt;= m; c++) {
        int ok = 1;
        for (int j = 1; j &lt; k; j++) if (G[k][j] &amp;&amp; x[j] == c) ok = 0;
        if (ok) { x[k] = c; if (k == n) print(x); else mColoring(k + 1); }
    }
}</code></pre>
<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">A 4-cycle A–B–C–D–A with $m = 3$. How many proper colourings? What is $\chi$?</p>
<div class="sol"><p>A: 3 choices. B: 2 (not A's). C: must differ from B; D must differ from C and A. Counting by the chromatic polynomial of a cycle $C_4$: $(m-1)^4 + (m-1) = 16 + 2 = 18$ colourings with 3 colours. With 2 colours: $1 + 1 = 2$, so $\chi = 2$ (an even cycle is bipartite).</p></div></div>

<h2>5. Branch and bound in one page</h2>
<p>Same state-space tree, two differences: nodes are explored <b>breadth-first or best-first</b> (a queue or a priority queue of live nodes), and each node gets a numeric <b>bound</b> on the best answer below it. A node whose bound cannot beat the best answer found so far is <b>pruned</b>.</p>
<div class="tw"><table><tr><th class="l"></th><th class="l">Backtracking</th><th class="l">Branch and bound</th></tr>
<tr><td class="l">Problem type</td><td class="l">Find all / any feasible solutions</td><td class="l">Optimisation (min cost / max profit)</td></tr>
<tr><td class="l">Search order</td><td class="l">Depth-first (recursion, stack)</td><td class="l">FIFO, LIFO or least-cost (priority queue)</td></tr>
<tr><td class="l">Prunes when</td><td class="l">Partial solution is infeasible</td><td class="l">Bound is no better than best so far</td></tr>
<tr><td class="l">Examples</td><td class="l">N-queens, sum of subsets, colouring, Hamiltonian cycle</td><td class="l">0/1 knapsack, TSP, job assignment</td></tr>
</table></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Queen clash test</div><div class="bk">$x_i = x_k$ or $|x_i - x_k| = |i - k|$</div></div>
<div class="flip"><div class="fr">Solutions of 4-queens and 8-queens</div><div class="bk">2 and 92</div></div>
<div class="flip"><div class="fr">Sum-of-subsets bound</div><div class="bk">$s + r \ge M$ and $s + w_{k+1} \le M$</div></div>
<div class="flip"><div class="fr">Backtracking vs branch and bound</div><div class="bk">DFS for feasibility vs BFS / best-first with cost bounds for optimisation</div></div>
</div>
`,
  quiz: [
    {q: 'Backtracking explores the state-space tree in which order?', o: ['Breadth-first', 'Depth-first', 'Best-first', 'Random'], a: 1, w: 'It extends the current partial solution as deep as possible, then backs up: depth-first.'},
    {q: 'Queens at (2, 3) and (4, 1) (row, column):', o: ['Do not attack', 'Same column', 'Same diagonal', 'Same row'], a: 2, w: '|3 − 1| = 2 = |2 − 4|, so they share a diagonal.'},
    {q: 'The two solutions of 4-queens are', o: ['(1,3,2,4) and (4,2,3,1)', '(2,4,1,3) and (3,1,4,2)', '(1,2,3,4) and (4,3,2,1)', '(2,3,1,4) and (3,2,4,1)'], a: 1, w: 'These are the only placements with no shared column or diagonal; they mirror each other.'},
    {q: 'A node whose bounding function fails is called', o: ['Live', 'E-node', 'Dead', 'Answer node'], a: 2, w: 'It is never expanded: a dead node.'},
    {q: 'w = {5, 10, 12, 13, 15, 18}, M = 30. Which is NOT a solution?', o: ['{5, 10, 15}', '{12, 18}', '{5, 12, 13}', '{10, 5, 13}'], a: 3, w: '10 + 5 + 13 = 28, not 30.'},
    {q: 'The chromatic number of an even cycle is', o: ['1', '2', '3', 'Depends on length'], a: 1, w: 'Alternate two colours round the cycle.'},
    {q: 'Branch and bound is mainly used for', o: ['Sorting', 'Optimisation problems', 'Searching a sorted array', 'Hashing'], a: 1, w: 'It prunes using a cost bound against the best answer so far.'},
    {q: 'In sum of subsets, the test s + r ≥ M checks that', o: ['We have not overshot', 'Enough weight remains to reach M', 'The subset is sorted', 'M is even'], a: 1, w: 'r is the total of undecided weights; if even all of them cannot reach M, prune.'},
    {q: 'Worst-case running time of backtracking for N-queens is', o: ['Polynomial', 'Exponential (about n!)', 'O(n log n)', 'O(n²)'], a: 1, w: 'Pruning helps in practice, but the tree has up to n! leaves.'},
    {q: 'Which data structure drives least-cost branch and bound?', o: ['Stack', 'FIFO queue', 'Priority queue (min-heap)', 'Hash table'], a: 2, w: 'The live node with the smallest bound is expanded next.'}
  ],
  exam: [
    {q: 'Explain backtracking with its general algorithm. Draw the state-space tree for 4-queens up to the first solution and give both solutions.', m: 10, ans: String.raw`<p><b>Definition (2):</b> DFS of the state-space tree; a bounding function kills infeasible partial vectors and the algorithm returns to the parent.</p><p><b>Algorithm (2):</b> the Backtrack(k) loop above with Place / Bounded.</p><p><b>Tree (4):</b> root → $x_1=1$ → $x_2=3$ (dead at row 3), $x_2=4$ → $x_3=2$ (dead at row 4) → back to root → $x_1=2$ → $x_2=4$ → $x_3=1$ → $x_4=3$ ✓. Mark dead nodes with ×.</p><p><b>Solutions (2):</b> (2, 4, 1, 3) and (3, 1, 4, 2).</p>`},
    {q: 'Solve sum of subsets for w = {5, 10, 12, 13, 15, 18}, M = 30. State the bounding conditions and draw the pruned tree.', m: 10, ans: String.raw`<p>Bounds: $s + r \ge M$ and $s + w_{k+1} \le M$ (weights sorted). Solutions: {5, 10, 15}, {5, 12, 13}, {12, 18}. In the tree, each level decides one weight (left = take, right = skip); label each node with (s, k, r). Show the three answer nodes and cross the nodes where 13 / 15 / 18 overshoot or where s + r < 30.</p>`},
    {q: 'Compare backtracking and branch and bound (any five points), with one example problem each.', m: 5, ans: String.raw`<p>Use the comparison table in section 5: problem type, search order, pruning rule, data structure (stack vs queue / priority queue), examples (N-queens vs 0/1 knapsack or TSP).</p>`},
    {q: 'Write the m-colouring algorithm. Find χ for the cycle A–B–C–D–A and the number of 3-colourings.', m: 5, ans: String.raw`<p>Algorithm as in section 4. $\chi = 2$ (A, C one colour; B, D the other). Number of proper 3-colourings $= (3-1)^4 + (3-1) = 18$.</p>`}
  ],
  init: function (sec) {
    var t = sec.querySelector('[data-nq]'); if (!t) return;
    function q(x) { return t.querySelector('[data-x="' + x + '"]'); }
    var n, gen, x, done;
    function* solver(n) {
      var x = [];
      function* bt(k) {
        for (var c = 0; c < n; c++) {
          var ok = true;
          for (var i = 0; i < k; i++) if (x[i] === c || Math.abs(x[i] - c) === k - i) { ok = false; break; }
          x[k] = c;
          yield {x: x.slice(0, k + 1), ok: ok, msg: 'Row ' + (k + 1) + ', column ' + (c + 1) + (ok ? ': safe' : ': attacked')};
          if (ok) { if (k === n - 1) yield {x: x.slice(), ok: true, sol: true, msg: 'Solution: (' + x.map(function (v) { return v + 1; }).join(', ') + ')'}; else yield* bt(k + 1); }
        }
        if (k > 0) yield {x: x.slice(0, k), ok: true, msg: 'Row ' + (k + 1) + ' has no safe column: backtrack to row ' + k};
      }
      yield* bt(0);
    }
    function draw(s) {
      var b = q('board'); b.style.gridTemplateColumns = 'repeat(' + n + ',1fr)'; var h = '';
      for (var r = 0; r < n; r++) for (var c = 0; c < n; c++) {
        var has = s && s.x[r] === c, last = s && r === s.x.length - 1 && has;
        var bg = (r + c) % 2 ? 'var(--soft2)' : 'var(--soft)';
        if (has) bg = last && !s.ok ? 'var(--bad-bg)' : (s.sol ? 'var(--good-bg)' : 'var(--acc-bg)');
        h += '<div style="aspect-ratio:1;display:grid;place-items:center;border-radius:4px;font-size:1.3rem;background:' + bg + '">' + (has ? '♛' : '') + '</div>';
      }
      b.innerHTML = h;
    }
    function reset() { n = +q('n').value; gen = solver(n); done = false; draw(null); q('log').textContent = 'Press Next step.'; }
    function step() { if (done) return null; var r = gen.next(); if (r.done) { done = true; q('log').textContent = 'Search finished: every solution has been found.'; return null; } draw(r.value); q('log').textContent = r.value.msg; return r.value; }
    q('step').onclick = step;
    q('run').onclick = function () { var s, k = 0; while ((s = step()) && !s.sol && k++ < 100000) {} };
    q('reset').onclick = reset; q('n').onchange = reset; reset();
  }
});

COURSE.lessons.push({
  id: 'm5-7',
  mod: 5,
  title: 'Divide and conquer: max-min, Karatsuba multiplication and Strassen',
  min: 35,
  hy: true,
  html: String.raw`
<p class="lead">Merge sort, quick sort and binary search (Module 3) are divide and conquer. This lesson covers the technique itself and the two classic multiplication tricks that the past papers asked about: Karatsuba for big integers and Strassen for matrices.</p>

<h2>1. The pattern</h2>
<div class="box def"><p class="t">Divide and conquer</p>
<p><b>Divide</b> the problem into $a$ smaller subproblems of size $n/b$; <b>conquer</b> them recursively (solve small ones directly); <b>combine</b> their answers. Cost: $T(n) = a\,T(n/b) + f(n)$, solved with the master theorem.</p></div>
<svg viewBox="0 0 520 150" class="fig" role="img" aria-label="Divide, conquer, combine tree">
<rect x="210" y="8" width="100" height="30" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="260" y="28" text-anchor="middle" font-size="13" class="t-blue">size n</text>
<rect x="70" y="62" width="100" height="30" rx="6" class="s-green f-green" stroke-width="2"/><text x="120" y="82" text-anchor="middle" font-size="13" class="t-green">n/b</text>
<rect x="210" y="62" width="100" height="30" rx="6" class="s-green f-green" stroke-width="2"/><text x="260" y="82" text-anchor="middle" font-size="13" class="t-green">n/b</text>
<rect x="350" y="62" width="100" height="30" rx="6" class="s-green f-green" stroke-width="2"/><text x="400" y="82" text-anchor="middle" font-size="13" class="t-green">n/b</text>
<line x1="240" y1="38" x2="130" y2="62" stroke="currentColor"/><line x1="260" y1="38" x2="260" y2="62" stroke="currentColor"/><line x1="280" y1="38" x2="390" y2="62" stroke="currentColor"/>
<text x="260" y="122" text-anchor="middle" font-size="12" class="t-mute">a subproblems, each of size n/b, then combine in f(n)</text>
<text x="20" y="28" font-size="12" class="t-amber">divide</text><text x="20" y="82" font-size="12" class="t-amber">conquer</text><text x="20" y="142" font-size="12" class="t-amber">combine ↑</text>
</svg>
<div class="tw"><table><tr><th class="l">Algorithm</th><th>Recurrence</th><th>Result</th></tr>
<tr><td class="l">Binary search</td><td>$T(n/2) + 1$</td><td>$\Theta(\log n)$</td></tr>
<tr><td class="l">Merge sort</td><td>$2T(n/2) + n$</td><td>$\Theta(n \log n)$</td></tr>
<tr><td class="l">Max-min</td><td>$2T(n/2) + 2$</td><td>$3n/2 - 2$ comparisons</td></tr>
<tr><td class="l">Karatsuba</td><td>$3T(n/2) + n$</td><td>$\Theta(n^{\log_2 3}) \approx n^{1.585}$</td></tr>
<tr><td class="l">Strassen</td><td>$7T(n/2) + n^2$</td><td>$\Theta(n^{\log_2 7}) \approx n^{2.807}$</td></tr>
</table></div>

<h2>2. Finding max and min together</h2>
<p>Scanning separately costs $2(n-1)$ comparisons. Splitting in half, solving each half, then comparing the two maxima and the two minima gives $T(n) = 2T(n/2) + 2$, $T(2) = 1$, which solves to $T(n) = \tfrac{3n}{2} - 2$ for $n$ a power of 2.</p>
<div class="wex"><p class="lab">Worked example 1</p><p class="q">How many comparisons for $n = 8$?</p>
<div class="sol"><p>$T(2)=1$, $T(4)=2(1)+2=4$, $T(8)=2(4)+2=10 = \tfrac{3 \cdot 8}{2} - 2$. The simple method needs $2 \cdot 7 = 14$.</p></div></div>

<h2>3. Karatsuba multiplication</h2>
<p>Split two $n$-digit numbers into halves: $x = x_1 10^{m} + x_0$, $y = y_1 10^{m} + y_0$ with $m = n/2$. Then</p>
$$xy = z_2\,10^{2m} + z_1\,10^{m} + z_0,\quad z_2 = x_1y_1,\; z_0 = x_0y_0,\; z_1 = (x_1 + x_0)(y_1 + y_0) - z_2 - z_0$$
<p>Only <b>three</b> half-size multiplications instead of four, so $T(n) = 3T(n/2) + O(n) = \Theta(n^{1.585})$ against $\Theta(n^2)$ for school multiplication.</p>
<div class="wex"><p class="lab">Worked example 2</p><p class="q">Multiply 1234 × 5678 by Karatsuba.</p>
<div class="sol"><ol>
<li>$x_1 = 12, x_0 = 34, y_1 = 56, y_0 = 78$, $m = 2$.</li>
<li>$z_2 = 12 \times 56 = 672$; $z_0 = 34 \times 78 = 2652$.</li>
<li>$(12+34)(56+78) = 46 \times 134 = 6164$; $z_1 = 6164 - 672 - 2652 = 2840$.</li>
<li>$xy = 672 \times 10^4 + 2840 \times 10^2 + 2652 = 6720000 + 284000 + 2652 = \mathbf{7006652}$ (checked by program).</li>
</ol></div></div>
<div class="tool" data-kara><p class="tt">Karatsuba calculator <span>any two whole numbers</span></p>
<div class="row"><input data-x="a" value="1234" inputmode="numeric" style="width:8em"> × <input data-x="b" value="5678" inputmode="numeric" style="width:8em"><button class="btn p" data-x="go">Multiply</button></div>
<div class="out" data-x="out"></div></div>

<h2>4. Strassen's matrix multiplication</h2>
<p>Split each $n \times n$ matrix into four $n/2 \times n/2$ blocks. The ordinary method needs 8 block products: $T(n) = 8T(n/2) + n^2 = \Theta(n^3)$. Strassen uses 7:</p>
$$\begin{aligned}
P &= (A_{11}+A_{22})(B_{11}+B_{22}) & Q &= (A_{21}+A_{22})B_{11} & R &= A_{11}(B_{12}-B_{22})\\
S &= A_{22}(B_{21}-B_{11}) & T &= (A_{11}+A_{12})B_{22} & U &= (A_{21}-A_{11})(B_{11}+B_{12})\\
V &= (A_{12}-A_{22})(B_{21}+B_{22})
\end{aligned}$$
$$C_{11} = P+S-T+V,\quad C_{12} = R+T,\quad C_{21} = Q+S,\quad C_{22} = P+R-Q+U$$
<div class="wex"><p class="lab">Worked example 3</p><p class="q">Use Strassen on $A = \begin{pmatrix}1&3\\7&5\end{pmatrix}$, $B = \begin{pmatrix}6&8\\4&2\end{pmatrix}$.</p>
<div class="sol"><p>$P = 6 \cdot 8 = 48$, $Q = 12 \cdot 6 = 72$, $R = 1 \cdot 6 = 6$, $S = 5 \cdot (-2) = -10$, $T = 4 \cdot 2 = 8$, $U = 6 \cdot 14 = 84$, $V = -2 \cdot 6 = -12$.</p>
<p>$C_{11} = 48 - 10 - 8 - 12 = 18$, $C_{12} = 6 + 8 = 14$, $C_{21} = 72 - 10 = 62$, $C_{22} = 48 + 6 - 72 + 84 = 66$. Check directly: $\begin{pmatrix}1\cdot6+3\cdot4 & 1\cdot8+3\cdot2\\ 7\cdot6+5\cdot4 & 7\cdot8+5\cdot2\end{pmatrix} = \begin{pmatrix}18&14\\62&66\end{pmatrix}$ ✓</p></div></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Karatsuba $z_1$</div><div class="bk">$(x_1+x_0)(y_1+y_0) - z_2 - z_0$; 3 multiplications; $n^{1.585}$</div></div>
<div class="flip"><div class="fr">Strassen count</div><div class="bk">7 products, 18 additions; $n^{\log_2 7} \approx n^{2.81}$</div></div>
<div class="flip"><div class="fr">Max-min comparisons</div><div class="bk">$3n/2 - 2$</div></div>
</div>
`,
  quiz: [
    {q: 'How many half-size multiplications does Karatsuba use?', o: ['2', '3', '4', '7'], a: 1, w: 'z2, z0 and (x1+x0)(y1+y0).'},
    {q: 'Karatsuba runs in', o: ['Θ(n²)', 'Θ(n^1.585)', 'Θ(n log n)', 'Θ(n^2.81)'], a: 1, w: 'T(n) = 3T(n/2) + n gives n^(log2 3).'},
    {q: 'Strassen multiplies two 2×2 block matrices with', o: ['8 multiplications', '7 multiplications', '6 multiplications', '4 multiplications'], a: 1, w: 'P, Q, R, S, T, U, V.'},
    {q: 'The recurrence for Strassen is', o: ['8T(n/2) + n²', '7T(n/2) + n²', '7T(n/2) + n', '4T(n/2) + n'], a: 1, w: 'Seven half-size products plus Θ(n²) additions.'},
    {q: 'Comparisons for max-min by divide and conquer with n = 16', o: ['22', '30', '24', '15'], a: 0, w: '3(16)/2 − 2 = 22.'},
    {q: 'In 1234 × 5678 by Karatsuba, z1 equals', o: ['2840', '6164', '672', '2652'], a: 0, w: '6164 − 672 − 2652 = 2840.'},
    {q: 'Which is NOT divide and conquer?', o: ['Merge sort', 'Binary search', 'Huffman coding', 'Quick sort'], a: 2, w: 'Huffman is greedy.'},
    {q: 'C12 in Strassen equals', o: ['P + S − T + V', 'R + T', 'Q + S', 'P + R − Q + U'], a: 1, w: 'C12 = R + T.'}
  ],
  exam: [
    {q: 'Explain Karatsuba multiplication, derive its time complexity, and multiply 1234 × 5678.', m: 10, ans: String.raw`<p>Formula and three products (3 marks); recurrence $T(n) = 3T(n/2) + cn$, master theorem case 1 with $\log_2 3 \approx 1.585 > 1$, so $\Theta(n^{1.585})$ (3 marks); worked product 7006652 with $z_2 = 672$, $z_1 = 2840$, $z_0 = 2652$ (4 marks).</p>`},
    {q: 'Write Strassen\'s seven products and use them to multiply A = [[1,3],[7,5]] and B = [[6,8],[4,2]]. Why is Strassen faster than the ordinary method for large n?', m: 10, ans: String.raw`<p>Products and C formulas as in section 4 (4); numbers P = 48, Q = 72, R = 6, S = −10, T = 8, U = 84, V = −12, giving C = [[18,14],[62,66]] (4); 7 instead of 8 recursive products: $n^{2.81}$ vs $n^3$ (2).</p>`},
    {q: 'Write a divide-and-conquer algorithm to find the maximum and minimum of an array and show it uses 3n/2 − 2 comparisons.', m: 5, ans: String.raw`<p>MaxMin(i, j): if i = j return (a[i], a[i]); if j = i + 1 compare once; else split at mid, recurse, then 2 comparisons. $T(n) = 2T(n/2) + 2$, $T(2) = 1$ → $T(n) = 3n/2 - 2$.</p>`}
  ],
  init: function (sec) {
    var t = sec.querySelector('[data-kara]'); if (!t) return;
    function q(x) { return t.querySelector('[data-x="' + x + '"]'); }
    function go() {
      var a = q('a').value.replace(/\D/g, ''), b = q('b').value.replace(/\D/g, '');
      if (!a || !b) { q('out').textContent = 'Type two whole numbers.'; return; }
      var A = BigInt(a), B = BigInt(b), n = Math.max(a.length, b.length), m = Math.floor(n / 2) || 1, p = 10n ** BigInt(m);
      var x1 = A / p, x0 = A % p, y1 = B / p, y0 = B % p, z2 = x1 * y1, z0 = x0 * y0, mid = (x1 + x0) * (y1 + y0), z1 = mid - z2 - z0, r = z2 * p * p + z1 * p + z0;
      q('out').innerHTML = 'm = ' + m + '; x₁ = ' + x1 + ', x₀ = ' + x0 + ', y₁ = ' + y1 + ', y₀ = ' + y0 + '<br>z₂ = ' + z2 + ', z₀ = ' + z0 + ', (x₁+x₀)(y₁+y₀) = ' + mid + ', z₁ = ' + z1 + '<br><b>Product = ' + r + '</b>' + (r === A * B ? ' ✓ matches ordinary multiplication' : '');
    }
    q('go').onclick = go; go();
  }
});
