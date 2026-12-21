COURSE.lessons.push({
  id: 'm5-1',
  mod: 5,
  title: 'Algorithm design techniques: an overview (divide and conquer, DP, greedy, backtracking, randomized)',
  min: 35,
  hy: true,
  html: String.raw`
<p class="lead">Module 5 is about <b>how</b> to invent an algorithm, not about a new data structure. A design technique is a general strategy (a "recipe") that works for a whole family of problems. Your syllabus names four: <b>dynamic programming</b> (matrix-chain ordering), <b>randomized algorithms</b> (skip list), <b>greedy algorithms</b> (Huffman coding) and <b>backtracking</b> (N-queens). Your class slides start with <b>divide and conquer</b>, which you already used in Module 3. This lesson puts all five side by side so you can recognise which one a question wants.</p>

<div class="box def"><p class="t">Definition: algorithm design technique (paradigm)</p>
<p>A general approach to building algorithms that can be applied to many different problems. Knowing the technique tells you <b>how to split the problem</b>, <b>what to store</b> and <b>how to make choices</b>. The same problem can often be attacked by more than one technique, with very different running times.</p></div>

<h2>1. The five techniques at a glance</h2>
<svg class="fig" viewBox="0 0 700 250" role="img" aria-label="Five design techniques shown as coloured boxes around a central problem box">
<rect x="280" y="100" width="140" height="50" rx="10" class="s-acc f-acc" stroke-width="2"/>
<text x="350" y="122" text-anchor="middle" font-size="14" class="t-acc">A problem</text>
<text x="350" y="140" text-anchor="middle" font-size="11" class="t-mute">which recipe?</text>
<rect x="20" y="15" width="200" height="62" rx="8" class="s-blue f-blue" stroke-width="2"/>
<text x="120" y="38" text-anchor="middle" font-size="13" class="t-blue">Divide and conquer</text>
<text x="120" y="56" text-anchor="middle" font-size="11" fill="currentColor">independent subproblems</text>
<text x="120" y="70" text-anchor="middle" font-size="11" fill="currentColor">merge sort, quick sort</text>
<rect x="480" y="15" width="200" height="62" rx="8" class="s-purple f-purple" stroke-width="2"/>
<text x="580" y="38" text-anchor="middle" font-size="13" class="t-purple">Dynamic programming</text>
<text x="580" y="56" text-anchor="middle" font-size="11" fill="currentColor">overlapping subproblems + table</text>
<text x="580" y="70" text-anchor="middle" font-size="11" fill="currentColor">matrix-chain ordering</text>
<rect x="20" y="172" width="200" height="62" rx="8" class="s-green f-green" stroke-width="2"/>
<text x="120" y="195" text-anchor="middle" font-size="13" class="t-green">Greedy</text>
<text x="120" y="213" text-anchor="middle" font-size="11" fill="currentColor">best-looking choice now, never undo</text>
<text x="120" y="227" text-anchor="middle" font-size="11" fill="currentColor">Huffman coding</text>
<rect x="480" y="172" width="200" height="62" rx="8" class="s-red f-red" stroke-width="2"/>
<text x="580" y="195" text-anchor="middle" font-size="13" class="t-red">Backtracking</text>
<text x="580" y="213" text-anchor="middle" font-size="11" fill="currentColor">try, test, undo on dead end</text>
<text x="580" y="227" text-anchor="middle" font-size="11" fill="currentColor">N-queens</text>
<rect x="250" y="190" width="200" height="50" rx="8" class="s-teal f-teal" stroke-width="2"/>
<text x="350" y="210" text-anchor="middle" font-size="13" class="t-teal">Randomized</text>
<text x="350" y="228" text-anchor="middle" font-size="11" fill="currentColor">uses coin flips: skip list</text>
<line x1="280" y1="110" x2="220" y2="70" stroke="currentColor" stroke-width="1.5"/>
<line x1="420" y1="110" x2="480" y2="70" stroke="currentColor" stroke-width="1.5"/>
<line x1="280" y1="140" x2="220" y2="185" stroke="currentColor" stroke-width="1.5"/>
<line x1="420" y1="140" x2="480" y2="185" stroke="currentColor" stroke-width="1.5"/>
<line x1="350" y1="150" x2="350" y2="190" stroke="currentColor" stroke-width="1.5"/>
</svg>

<h2>2. Divide and conquer (from your class slides)</h2>
<p>Break the problem into subproblems that are <b>similar to the original but smaller</b>, solve them recursively, and combine their answers. At each level of recursion there are three steps:</p>
<div class="box formula"><p class="t">The three steps</p>
<ol>
<li><b>Divide</b> the problem into several subproblems.</li>
<li><b>Conquer</b> the subproblems by solving them recursively; if a subproblem is small enough (the <b>stopping condition</b> or base case) solve it directly.</li>
<li><b>Combine</b> the subproblem solutions into the solution of the original problem.</li>
</ol>
<p>The slides call the two fundamentals the <b>relational formula</b> (the recurrence that expresses the problem in terms of smaller ones) and the <b>stopping condition</b>. The running time follows a recurrence such as
$$T(n) = a\,T\!\left(\frac{n}{b}\right) + f(n)$$
where $a$ = number of subproblems, $n/b$ = their size, $f(n)$ = cost of dividing and combining.</p></div>

<div class="tw"><table>
<tr><th class="l">Algorithm</th><th class="l">Divide</th><th class="l">Combine</th><th>Recurrence</th><th>Time</th></tr>
<tr><td class="l">Binary search</td><td class="l">compare with middle, keep one half</td><td class="l">nothing</td><td>$T(n)=T(n/2)+1$</td><td class="g">$O(\log n)$</td></tr>
<tr><td class="l">Merge sort</td><td class="l">split at the middle</td><td class="l">merge two sorted halves</td><td>$T(n)=2T(n/2)+n$</td><td class="g">$O(n\log n)$</td></tr>
<tr><td class="l">Quick sort</td><td class="l">partition around a pivot</td><td class="l">nothing (already in place)</td><td>best $2T(n/2)+n$, worst $T(n-1)+n$</td><td class="y">$O(n\log n)$ avg, $O(n^2)$ worst</td></tr>
<tr><td class="l">Towers of Hanoi</td><td class="l">move $n-1$ discs, then 1, then $n-1$</td><td class="l">sequence the moves</td><td>$T(n)=2T(n-1)+1$</td><td class="r">$2^n-1$ moves</td></tr>
</table></div>

<p>The slides list the trade-offs: divide and conquer is natural for hard problems (Towers of Hanoi), uses the cache well because small subproblems fit in cache, and parallelises easily; but because it is recursive it needs stack space, and very deep recursion can overflow the stack.</p>

<h2>3. Dynamic programming (DP)</h2>
<p>Use DP when the subproblems are <b>not independent</b>: the same subproblem is needed again and again (<b>overlapping subproblems</b>). Solve each subproblem <b>once</b>, store its answer in a <b>table</b>, and look it up afterwards. Your slides list the ingredients: divide into subproblems, store in a table, combine bottom-up, the <b>principle of optimality</b> (an optimal solution is built from optimal solutions of its subproblems) and <b>polynomial breakup</b> (only a polynomial number of distinct subproblems). Lessons m5-2 and m5-3 go deep.</p>

<svg class="fig" viewBox="0 0 700 230" role="img" aria-label="Recursion tree of fib(5) with repeated subproblems coloured">
<text x="350" y="16" text-anchor="middle" font-size="12" fill="currentColor">Naive recursion tree of fib(5): 15 calls. Same colour = same subproblem solved again.</text>
<g stroke="currentColor" stroke-width="1.2">
<line x1="350" y1="40" x2="200" y2="85"/><line x1="350" y1="40" x2="520" y2="85"/>
<line x1="200" y1="85" x2="120" y2="130"/><line x1="200" y1="85" x2="280" y2="130"/>
<line x1="520" y1="85" x2="460" y2="130"/><line x1="520" y1="85" x2="590" y2="130"/>
<line x1="120" y1="130" x2="70" y2="175"/><line x1="120" y1="130" x2="165" y2="175"/>
<line x1="280" y1="130" x2="250" y2="175"/><line x1="280" y1="130" x2="310" y2="175"/>
<line x1="460" y1="130" x2="430" y2="175"/><line x1="460" y1="130" x2="490" y2="175"/>
<line x1="70" y1="175" x2="45" y2="212"/><line x1="70" y1="175" x2="95" y2="212"/>
</g>
<rect x="320" y="28" width="60" height="24" rx="6" class="s-acc f-acc" stroke-width="1.5"/><text x="350" y="45" text-anchor="middle" font-size="12" fill="currentColor">f(5)</text>
<rect x="170" y="73" width="60" height="24" rx="6" class="s-blue f-blue" stroke-width="1.5"/><text x="200" y="90" text-anchor="middle" font-size="12" class="t-blue">f(4)</text>
<rect x="490" y="73" width="60" height="24" rx="6" class="s-amber f-amber" stroke-width="2"/><text x="520" y="90" text-anchor="middle" font-size="12" class="t-amber">f(3)</text>
<rect x="90" y="118" width="60" height="24" rx="6" class="s-amber f-amber" stroke-width="2"/><text x="120" y="135" text-anchor="middle" font-size="12" class="t-amber">f(3)</text>
<rect x="250" y="118" width="60" height="24" rx="6" class="s-red f-red" stroke-width="2"/><text x="280" y="135" text-anchor="middle" font-size="12" class="t-red">f(2)</text>
<rect x="430" y="118" width="60" height="24" rx="6" class="s-red f-red" stroke-width="2"/><text x="460" y="135" text-anchor="middle" font-size="12" class="t-red">f(2)</text>
<rect x="565" y="118" width="50" height="24" rx="6" class="s-gray f-gray" stroke-width="1.5"/><text x="590" y="135" text-anchor="middle" font-size="12" fill="currentColor">f(1)</text>
<rect x="40" y="163" width="60" height="24" rx="6" class="s-red f-red" stroke-width="2"/><text x="70" y="180" text-anchor="middle" font-size="12" class="t-red">f(2)</text>
<rect x="140" y="163" width="50" height="24" rx="6" class="s-gray f-gray" stroke-width="1.5"/><text x="165" y="180" text-anchor="middle" font-size="12" fill="currentColor">f(1)</text>
<rect x="225" y="163" width="50" height="24" rx="6" class="s-gray f-gray" stroke-width="1.5"/><text x="250" y="180" text-anchor="middle" font-size="12" fill="currentColor">f(1)</text>
<rect x="285" y="163" width="50" height="24" rx="6" class="s-gray f-gray" stroke-width="1.5"/><text x="310" y="180" text-anchor="middle" font-size="12" fill="currentColor">f(0)</text>
<rect x="405" y="163" width="50" height="24" rx="6" class="s-gray f-gray" stroke-width="1.5"/><text x="430" y="180" text-anchor="middle" font-size="12" fill="currentColor">f(1)</text>
<rect x="465" y="163" width="50" height="24" rx="6" class="s-gray f-gray" stroke-width="1.5"/><text x="490" y="180" text-anchor="middle" font-size="12" fill="currentColor">f(0)</text>
<rect x="20" y="202" width="50" height="22" rx="6" class="s-gray f-gray" stroke-width="1.5"/><text x="45" y="218" text-anchor="middle" font-size="12" fill="currentColor">f(1)</text>
<rect x="70" y="202" width="50" height="22" rx="6" class="s-gray f-gray" stroke-width="1.5"/><text x="95" y="218" text-anchor="middle" font-size="12" fill="currentColor">f(0)</text>
<text x="620" y="200" text-anchor="middle" font-size="11" class="t-amber">f(3) twice</text>
<text x="620" y="216" text-anchor="middle" font-size="11" class="t-red">f(2) three times</text>
</svg>
<p>Divide and conquer would happily recompute these repeated subtrees; DP computes f(0), f(1), ..., f(5) once each (6 values) and the exponential tree collapses into a straight line.</p>

<h2>4. Greedy method</h2>
<p>Build the solution one piece at a time and, at every step, take the choice that <b>looks best right now</b> (the locally optimal choice), hoping it leads to a globally optimal answer. A greedy algorithm <b>never reconsiders</b> a choice. It is fast and simple, but, as your slides stress, <b>greedy algorithms do not always give an optimal solution</b>. They are correct only when the problem has the <b>greedy-choice property</b> (some optimal solution starts with the greedy choice) and <b>optimal substructure</b>. Huffman coding (lesson m5-5), Prim, Kruskal and Dijkstra (Module 4) are greedy algorithms that are provably optimal.</p>

<h2>5. Backtracking</h2>
<p>Build a solution vector $(x_1, x_2, \dots, x_n)$ one component at a time, doing a <b>depth-first search of the state-space tree</b>. After each choice, test the constraints with a <b>bounding function</b>; if the partial solution can no longer lead to an answer, <b>undo the last choice (backtrack)</b> and try the next option. It is "brute force with pruning". N-queens (lesson m5-6) is the syllabus example.</p>

<h2>6. Randomized algorithms</h2>
<p>An algorithm that makes some decisions by <b>random numbers</b> (coin flips). The running time (or occasionally the answer) becomes a random variable, and we analyse its <b>expected</b> value, which holds for <b>every input</b> because the randomness is inside the algorithm, not in the input. Randomized quick sort (random pivot) and the <b>skip list</b> (lesson m5-4) are examples.</p>

<h2>7. Side-by-side comparison</h2>
<div class="tw"><table>
<tr><th class="l">Feature</th><th>Divide and conquer</th><th>Dynamic programming</th><th>Greedy</th><th>Backtracking</th><th>Randomized</th></tr>
<tr><td class="l">Subproblems</td><td class="b">independent</td><td class="p">overlapping</td><td class="g">one subproblem left after each choice</td><td class="r">explores a tree of choices</td><td>any; uses coin flips</td></tr>
<tr><td class="l">Choices</td><td>none</td><td>tries all, keeps best (via table)</td><td>one, never undone</td><td>tries, undoes on failure</td><td>random</td></tr>
<tr><td class="l">Direction</td><td>top-down</td><td>usually bottom-up</td><td>top-down</td><td>depth-first</td><td>-</td></tr>
<tr><td class="l">Memory</td><td>recursion stack</td><td>table $O(n)$ to $O(n^2)$</td><td>small</td><td>recursion stack</td><td>small</td></tr>
<tr><td class="l">Optimal?</td><td>exact answer</td><td class="g">always optimal</td><td class="y">only if greedy-choice property holds</td><td class="g">finds all/any solutions</td><td>expected bounds</td></tr>
<tr><td class="l">Typical time</td><td>$n\log n$</td><td>polynomial ($n^2$, $n^3$)</td><td>$n\log n$</td><td>exponential worst case</td><td>expected $O(\log n)$ per op (skip list)</td></tr>
<tr><td class="l">Syllabus example</td><td>merge/quick sort</td><td>matrix-chain ordering</td><td>Huffman coding</td><td>N-queens</td><td>skip list</td></tr>
</table></div>

<div class="cards">
<div class="card2 blue"><b>D&amp;C vs DP</b>Both split a problem into subproblems. D&amp;C subproblems are disjoint (merge sort halves share nothing). DP subproblems share sub-subproblems, so DP stores answers to avoid recomputing.</div>
<div class="card2 green"><b>Greedy vs DP</b>Greedy makes one choice and moves on (one subproblem). DP considers every choice and picks the best using stored answers. DP is safer, greedy is faster.</div>
<div class="card2 red"><b>Backtracking vs brute force</b>Brute force generates every complete candidate and then tests it. Backtracking tests partial candidates and abandons a whole subtree as soon as a constraint fails.</div>
<div class="card2 teal"><b>Las Vegas vs Monte Carlo</b>Las Vegas: always correct, running time random (randomized quick sort, skip list). Monte Carlo: fixed time, small chance of a wrong answer (randomized primality testing).</div>
</div>

<h2>8. Worked examples</h2>
<div class="wex"><p class="lab">Worked example 1 (identify the technique)</p>
<p class="q">For each task, name the most suitable design technique and give one reason: (a) sorting 10 lakh records, (b) finding the cheapest order to multiply 6 matrices, (c) building an optimal prefix code from character frequencies, (d) placing 8 queens safely on a chessboard, (e) a dictionary with expected $O(\log n)$ search that is simpler than a balanced tree.</p>
<p class="sol">Solution</p>
<ol>
<li>(a) Divide and conquer (merge sort): halves are independent, $O(n\log n)$ guaranteed.</li>
<li>(b) Dynamic programming: the cost of a chain depends on the best costs of shorter sub-chains, which overlap (lesson m5-3).</li>
<li>(c) Greedy: repeatedly merging the two least frequent trees is provably optimal (Huffman, lesson m5-5).</li>
<li>(d) Backtracking: place one queen per row and undo as soon as two queens attack (lesson m5-6).</li>
<li>(e) Randomized: a skip list decides each node's height by coin flips (lesson m5-4).</li>
</ol>
<p class="ans">Answer: (a) D&amp;C, (b) DP, (c) greedy, (d) backtracking, (e) randomized.</p></div>

<div class="wex"><p class="lab">Worked example 2 (greedy can fail)</p>
<p class="q">Coins of value 1, 3 and 4 are available in unlimited supply. Make 6 with the fewest coins. Compare the greedy rule "always take the largest coin that fits" with the optimum. Repeat for Indian coins 1, 2, 5, 10 and amount 18.</p>
<p class="sol">Solution</p>
<ol>
<li>Greedy for 6: take 4 (remaining 2), then 1 (remaining 1), then 1. That is $4+1+1$: <b>3 coins</b>.</li>
<li>Optimum for 6: $3+3$: <b>2 coins</b>. So greedy is not optimal for the set {1, 3, 4}.</li>
<li>Indian coins, 18: greedy takes 10 (8 left), 5 (3 left), 2 (1 left), 1: $10+5+2+1$ = 4 coins, which is optimal; such "canonical" coin systems satisfy the greedy-choice property.</li>
<li>A DP fixes the first case: let $d[a]$ = fewest coins for amount $a$, $d[a] = 1 + \min(d[a-1], d[a-3], d[a-4])$. Table for $a = 0..6$: 0, 1, 2, 1, 1, 2, 2, so $d[6] = 2$.</li>
</ol>
<p class="ans">Answer: greedy uses 3 coins, optimum 2 coins for {1, 3, 4}; greedy is optimal (4 coins) for {1, 2, 5, 10}.</p></div>

<div class="wex"><p class="lab">Worked example 3 (why DP beats plain recursion)</p>
<p class="q">How many calls does the naive recursive fib(n) make for n = 5 and n = 30? How many does a memoized (DP) version make?</p>
<p class="sol">Solution</p>
<ol>
<li>Let $C(n)$ = calls made by fib(n). $C(0)=C(1)=1$ and $C(n) = 1 + C(n-1) + C(n-2)$. This solves to $C(n) = 2F_{n+1} - 1$.</li>
<li>$n=5$: $F_6 = 8$, so $C(5) = 15$ (count the boxes in the tree above).</li>
<li>$n=30$: $F_{31} = 1{,}346{,}269$, so $C(30) = 2{,}692{,}537$ calls.</li>
<li>Memoized: each of fib(0..n) is computed once; every other call is a table hit. Total calls $= 2n - 1$: 9 for $n=5$, 59 for $n=30$.</li>
</ol>
<p class="ans">Answer: 15 and 2,692,537 naive calls; 9 and 59 calls with memoization. Exponential $O(\phi^n)$ becomes linear $O(n)$.</p></div>

<div class="wex"><p class="lab">Worked example 4 (greedy vs DP on knapsack)</p>
<p class="q">Knapsack capacity 50. Items (value, weight): (60, 10), (100, 20), (120, 30). Find the best value (i) if items can be cut (fractional knapsack), (ii) if each item is taken whole or not at all (0/1 knapsack), using the greedy rule "highest value per kg first".</p>
<p class="sol">Solution</p>
<ol>
<li>Ratios: 60/10 = 6, 100/20 = 5, 120/30 = 4. Greedy order: item 1, item 2, item 3.</li>
<li>(i) Take item 1 (weight 10, value 60), item 2 (weight 30 so far, value 160), then 20 kg of item 3: $\frac{20}{30}\times120 = 80$. Total <b>240</b>, which is optimal for the fractional problem.</li>
<li>(ii) Greedy takes items 1 and 2 (weight 30, value 160); item 3 (30 kg) no longer fits. Value 160.</li>
<li>Checking all subsets: items 2 and 3 weigh 50 and are worth <b>220</b>. So greedy fails for 0/1 knapsack, which needs DP.</li>
</ol>
<p class="ans">Answer: fractional 240 (greedy optimal); 0/1 greedy gives 160 but the optimum is 220.</p></div>

<div class="box tip"><p class="t">Exam tip: how to recognise the technique from the wording</p>
<ul>
<li>"Minimum/maximum cost ... the best order/way ... subproblems repeat" : <span class="tag purple">DP</span></li>
<li>"Select/merge the smallest (or largest) each time" : <span class="tag green">greedy</span></li>
<li>"Place/arrange so that no two ... ; find all arrangements" : <span class="tag red">backtracking</span></li>
<li>"Split into halves and combine" : <span class="tag blue">divide and conquer</span></li>
<li>"Random level / coin toss / expected time" : <span class="tag teal">randomized</span></li>
</ul></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Saying "greedy always gives the optimal answer". Your slides say the opposite: only for problems with the greedy-choice property.</li>
<li>Calling merge sort "dynamic programming" because it is recursive. Its subproblems never overlap, so there is nothing to store.</li>
<li>Thinking backtracking is always fast. Its worst case is exponential (N-queens bound $O(n!)$); pruning only helps in practice.</li>
<li>Saying a randomized algorithm "may give a wrong answer". That is only true for Monte Carlo algorithms; the skip list and randomized quick sort are always correct.</li>
<li>Mixing up memoization (top-down, recursion + cache) with tabulation (bottom-up loops). Both are DP.</li>
</ul></div>

<details class="ans"><summary>Try yourself: which technique solves the activity-selection problem (choose the maximum number of non-overlapping talks)?</summary>
<p>Greedy: sort talks by finishing time and repeatedly pick the talk that finishes earliest among those that start after the last chosen one. This greedy choice is provably optimal.</p></details>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Three steps of divide and conquer</div><div class="bk">Divide, conquer (recursively, with a stopping condition), combine.</div></div>
<div class="flip"><div class="fr">When is DP preferred over D&amp;C?</div><div class="bk">When subproblems overlap (are not independent): store each answer in a table and reuse it.</div></div>
<div class="flip"><div class="fr">Principle of optimality</div><div class="bk">An optimal solution to a problem contains optimal solutions to its subproblems.</div></div>
<div class="flip"><div class="fr">Greedy method in one line</div><div class="bk">Make the locally best choice at each step and never undo it; optimal only with the greedy-choice property.</div></div>
<div class="flip"><div class="fr">Backtracking in one line</div><div class="bk">Depth-first search of the state-space tree with a bounding function; undo the last choice at a dead end.</div></div>
<div class="flip"><div class="fr">Las Vegas vs Monte Carlo</div><div class="bk">Las Vegas: always correct, random running time. Monte Carlo: bounded time, may be wrong with small probability.</div></div>
<div class="flip"><div class="fr">Syllabus examples of M5</div><div class="bk">DP: matrix-chain ordering. Randomized: skip list. Greedy: Huffman coding. Backtracking: N-queens.</div></div>
<div class="flip"><div class="fr">Naive fib(n) calls</div><div class="bk">$2F_{n+1}-1$ (15 for n = 5); memoized: $2n-1$.</div></div>
</div>
`,
  quiz: [
    {q: "Which technique is most suitable when subproblems overlap, i.e. the same subproblem is needed many times?", o: ["Divide and conquer", "Dynamic programming", "Greedy method", "Backtracking"], a: 1, w: "DP stores each subproblem's answer in a table so it is computed once. Divide and conquer assumes independent subproblems and would recompute them."},
    {q: "The three steps of divide and conquer, in order, are:", o: ["Divide, combine, conquer", "Conquer, divide, combine", "Divide, conquer, combine", "Select, check, undo"], a: 2, w: "Divide into subproblems, conquer them recursively (base case = stopping condition), then combine."},
    {q: "Which statement about greedy algorithms is correct (as on your class slides)?", o: ["They always give an optimal solution", "They never give an optimal solution", "They make locally optimal choices and do not always give an optimal solution", "They try all choices and keep the best"], a: 2, w: "Greedy picks what looks best now and never reconsiders; it is optimal only for problems with the greedy-choice property."},
    {q: "Coins {1, 3, 4}, amount 6. How many coins does the greedy rule (largest coin first) use, and what is the optimum?", o: ["2 and 2", "3 and 2", "3 and 3", "4 and 2"], a: 1, w: "Greedy: 4 + 1 + 1 = 3 coins. Optimum: 3 + 3 = 2 coins."},
    {q: "Backtracking is best described as:", o: ["Breadth-first search with a queue", "Depth-first search of a state-space tree with a bounding function", "Bottom-up filling of a table", "Random sampling of solutions"], a: 1, w: "Backtracking explores choices depth-first and abandons a branch as soon as the partial solution violates a constraint."},
    {q: "Randomized quick sort and the skip list are examples of:", o: ["Monte Carlo algorithms", "Las Vegas algorithms", "Greedy algorithms", "Approximation algorithms"], a: 1, w: "Both always produce a correct result; only their running time depends on the random choices, which is the definition of Las Vegas."},
    {q: "How many calls does the naive recursive fib(5) make?", o: ["5", "9", "15", "32"], a: 2, w: "C(n) = 2F(n+1) - 1 = 2 x 8 - 1 = 15. The memoized version makes 9."},
    {q: "Which recurrence matches merge sort?", o: ["T(n) = T(n/2) + 1", "T(n) = 2T(n/2) + n", "T(n) = 2T(n-1) + 1", "T(n) = T(n-1) + n"], a: 1, w: "Two halves of size n/2 plus a linear merge: O(n log n). T(n/2)+1 is binary search, 2T(n-1)+1 is Towers of Hanoi, T(n-1)+n is worst-case quick sort."},
    {q: "Which of these is NOT an example of the greedy method?", o: ["Huffman coding", "Kruskal's algorithm", "Matrix-chain ordering", "Dijkstra's algorithm"], a: 2, w: "No simple greedy rule finds the best matrix-chain order; it needs dynamic programming."},
    {q: "Fractional knapsack, capacity 50, items (value, weight) = (60,10), (100,20), (120,30). The greedy-by-ratio answer is:", o: ["160", "220", "240", "280"], a: 2, w: "Take items 1 and 2 fully (160) and 20/30 of item 3 (80): 240, which is optimal for the fractional version."},
    {q: "For the same items taken whole (0/1 knapsack), what is the true optimum?", o: ["160", "180", "220", "240"], a: 2, w: "Items 2 and 3 weigh exactly 50 and are worth 220; greedy by ratio stops at 160, showing greedy fails for 0/1 knapsack."},
    {q: "The slide term 'polynomial breakup' in DP means:", o: ["The table must have polynomial entries", "The number of distinct subproblems should be at most polynomial", "The recurrence must be a polynomial", "Subproblems are solved in polynomial order"], a: 1, w: "DP is efficient only if the total number of distinct subproblems to solve is polynomial in the input size."},
    {q: "Spot the error: 'Merge sort is a DP algorithm because it is recursive and stores the two sorted halves.'", o: ["Merge sort is greedy", "Merge sort's subproblems do not overlap, so it is divide and conquer, not DP", "Merge sort is not recursive", "Nothing is wrong"], a: 1, w: "Recursion alone does not make DP; DP needs overlapping subproblems whose answers are stored and reused."},
    {q: "A disadvantage of divide and conquer mentioned on your slides is:", o: ["It cannot be parallelised", "It needs extra stack memory for recursion, which may overflow", "It always takes exponential time", "It cannot sort"], a: 1, w: "Recursive D&C algorithms use the call stack; very deep recursion can exhaust it."}
  ],
  exam: [
    {q: "Define an algorithm design technique. Explain the divide and conquer strategy with its three steps and two fundamentals, and give two applications with their recurrences. (10 marks)", m: 10, ans: String.raw`<p><b>Design technique (2 marks):</b> a general strategy for constructing algorithms that applies to a whole family of problems (divide and conquer, dynamic programming, greedy, backtracking, randomized, ...).</p>
<p><b>Divide and conquer (4 marks):</b></p>
<ol><li><b>Divide</b> the problem into subproblems that are smaller instances of the same problem.</li>
<li><b>Conquer</b> each subproblem recursively; when it is small enough, solve it directly.</li>
<li><b>Combine</b> the subproblem solutions into a solution of the original.</li></ol>
<p>Fundamentals: the <b>relational formula</b> (recurrence expressing the problem in terms of smaller ones) and the <b>stopping condition</b> (base case where recursion ends).</p>
<p><b>Applications (4 marks):</b></p>
<ul><li>Binary search: compare with the middle, recurse on one half. $T(n) = T(n/2) + 1 = O(\log n)$.</li>
<li>Merge sort: split into halves, sort each, merge. $T(n) = 2T(n/2) + n = O(n\log n)$.</li>
<li>(Also quick sort: $O(n\log n)$ average, $O(n^2)$ worst; Towers of Hanoi: $T(n) = 2T(n-1)+1 = 2^n - 1$.)</li></ul>
<p>Advantages: natural for hard problems, cache friendly, parallel. Disadvantage: recursion uses stack memory.</p>`},
    {q: "Compare divide and conquer, dynamic programming and the greedy method under at least six headings. Give one example of each from the syllabus. (10 marks)", m: 10, ans: String.raw`<div class="tw"><table>
<tr><th class="l">Heading</th><th>Divide and conquer</th><th>Dynamic programming</th><th>Greedy</th></tr>
<tr><td class="l">Subproblems</td><td>independent</td><td>overlapping</td><td>one remains after each choice</td></tr>
<tr><td class="l">Choice</td><td>no choice</td><td>examines all choices, keeps best</td><td>one locally best choice, never undone</td></tr>
<tr><td class="l">Storage</td><td>recursion stack only</td><td>table of subproblem answers</td><td>very little</td></tr>
<tr><td class="l">Approach</td><td>top-down</td><td>bottom-up (or memoized top-down)</td><td>top-down, step by step</td></tr>
<tr><td class="l">Optimality</td><td>exact</td><td>always optimal (principle of optimality)</td><td>optimal only with greedy-choice property</td></tr>
<tr><td class="l">Efficiency</td><td>often $n\log n$</td><td>polynomial, may need more space</td><td>usually fastest</td></tr>
<tr><td class="l">Example</td><td>merge sort, quick sort</td><td>matrix-chain ordering</td><td>Huffman coding</td></tr>
</table></div>
<p>Marking: 1 mark per correct heading (6), examples 2, a short explanation of overlapping subproblems vs greedy choice 2.</p>`},
    {q: "Show with an example that a greedy algorithm need not produce an optimal solution. Then explain the two properties a problem must have for a greedy algorithm to be optimal. (5 marks)", m: 5, ans: String.raw`<p><b>Example (3 marks):</b> coins {1, 3, 4}, amount 6. Greedy (largest coin first): 4 + 1 + 1 = 3 coins. Optimal: 3 + 3 = 2 coins. (Another: 0/1 knapsack, capacity 50, items (60,10), (100,20), (120,30): greedy by ratio gives 160, optimum 220.)</p>
<p><b>Properties (2 marks):</b></p>
<ul><li><b>Greedy-choice property:</b> some globally optimal solution can be reached by making the locally optimal (greedy) first choice.</li>
<li><b>Optimal substructure:</b> after the greedy choice, an optimal solution of the remaining subproblem combined with the choice is optimal for the whole problem.</li></ul>`},
    {q: "What is backtracking? Explain the terms state-space tree, bounding function, explicit and implicit constraints. How does backtracking differ from brute force? (5 marks)", m: 5, ans: String.raw`<p>Backtracking builds a solution vector $(x_1, \dots, x_n)$ one component at a time and abandons ("backtracks from") a partial vector as soon as it cannot lead to a valid solution. It is a depth-first search with a bounding function.</p>
<ul><li><b>State-space tree:</b> tree whose nodes are partial solutions; the root is the empty solution, each level fixes one more component.</li>
<li><b>Bounding function:</b> a test applied to a partial solution; if it fails, the whole subtree below is pruned.</li>
<li><b>Explicit constraints:</b> rules that restrict each $x_i$ to a given set (e.g. $1 \le x_i \le n$ in N-queens).</li>
<li><b>Implicit constraints:</b> rules relating components to each other (no two queens in the same column or diagonal).</li></ul>
<p><b>Difference:</b> brute force generates every complete candidate and then checks it; backtracking checks partial candidates and skips entire subtrees, so it examines far fewer nodes (4-queens: 17 nodes generated to find both solutions, against 341 nodes in the full 4-ary tree of all placements).</p>`},
    {q: "Explain randomized algorithms. Distinguish Las Vegas and Monte Carlo algorithms with one example each. Why is the expected running time of a randomized algorithm independent of the input distribution? (5 marks)", m: 5, ans: String.raw`<p>A randomized algorithm uses random numbers (coin flips) to make some of its decisions, so its running time, and possibly its output, is a random variable. We analyse the <b>expected</b> running time.</p>
<ul><li><b>Las Vegas:</b> always gives the correct answer; the running time varies. Example: randomized quick sort (random pivot), skip list search/insert.</li>
<li><b>Monte Carlo:</b> runs in bounded time but may give a wrong answer with a small, controllable probability. Example: randomized primality testing.</li></ul>
<p>The expectation is taken over the algorithm's own coin flips, not over inputs. No particular input (for example an already sorted array for quick sort) can force bad behaviour every time; a bad case only happens if the random choices are unlucky, which is unlikely.</p>`},
    {q: "Compute the number of calls made by the naive recursive Fibonacci function for n = 5 and n = 10. Draw the recursion tree for fib(5), mark repeated subproblems, and explain how dynamic programming removes the repetition. (10 marks)", m: 10, ans: String.raw`<p><b>Recurrence for calls:</b> $C(0) = C(1) = 1$, $C(n) = 1 + C(n-1) + C(n-2)$, giving $C(n) = 2F_{n+1} - 1$.</p>
<ul><li>$n = 5$: $F_6 = 8$, $C = 15$.</li><li>$n = 10$: $F_{11} = 89$, $C = 177$.</li></ul>
<p><b>Tree (4 marks):</b> f(5) calls f(4) and f(3); f(4) calls f(3) and f(2); ... f(3) appears twice, f(2) three times, f(1) five times, f(0) three times (total 15 nodes), as in the lesson diagram.</p>
<p><b>DP (4 marks):</b> keep an array F[0..n]. Bottom-up: F[0] = 0, F[1] = 1, F[i] = F[i-1] + F[i-2] for i = 2..n. Each value is computed once: $O(n)$ time, and only the last two values are needed, so $O(1)$ extra space is possible. Top-down memoization: before computing f(k) check memo[k]; total calls $2n - 1$ (9 for n = 5).</p>
<p>Marking: formula and counts 2, tree 4, DP explanation 4.</p>`}
  ]
});

COURSE.lessons.push({
  id: 'm5-2',
  mod: 5,
  title: 'Dynamic programming: principles, memoization vs tabulation, Fibonacci and LCS',
  min: 40,
  hy: true,
  html: String.raw`
<p class="lead">Dynamic programming (DP) solves a problem by solving each smaller subproblem <b>exactly once</b>, storing the answer in a table, and building bigger answers from smaller ones. It turns many exponential recursive algorithms into polynomial ones. This lesson gives the principles; lesson m5-3 applies them to the syllabus problem, matrix-chain ordering.</p>

<div class="box def"><p class="t">Definition: dynamic programming</p>
<p>An algorithm design technique for problems whose subproblems <b>are not independent</b> (subproblems share sub-subproblems). Each subproblem is solved once and its answer is saved in a table, to be looked up whenever it is needed again. ("Programming" here means filling a table, not writing code.)</p></div>

<h2>1. When does DP apply? Two properties</h2>
<div class="cards">
<div class="card2 purple"><b>1. Optimal substructure</b>An optimal solution of the problem contains optimal solutions of its subproblems. This is the slides' <b>principle of optimality</b>: "for solving the master problem optimally, its subproblems should be solved optimally".</div>
<div class="card2 amber"><b>2. Overlapping subproblems</b>A plain recursive algorithm solves the same subproblems over and over (fib(3) is computed twice inside fib(5)). The number of <b>distinct</b> subproblems is small (polynomial: the slides' <b>polynomial breakup</b>).</div>
</div>
<p>If only property 1 holds (subproblems are independent), divide and conquer is enough. If property 2 holds too, store answers: that is DP.</p>

<h2>2. Four steps to develop a DP algorithm</h2>
<div class="box formula"><p class="t">The DP recipe (matches your slides: divide, table, combine bottom-up)</p>
<ol>
<li><b>Characterise</b> the structure of an optimal solution: what are the subproblems? (Divide.)</li>
<li><b>Recursively define</b> the value of an optimal solution in terms of smaller subproblems (the recurrence).</li>
<li><b>Compute</b> the values bottom-up, storing them in a table. (Table, combine.)</li>
<li><b>Construct</b> an optimal solution from the stored information (often a second table of choices).</li>
</ol></div>

<h2>3. Memoization (top-down) vs tabulation (bottom-up)</h2>
<svg class="fig" viewBox="0 0 700 220" role="img" aria-label="Top-down memoization calls recursively and caches; bottom-up tabulation fills an array left to right">
<text x="170" y="20" text-anchor="middle" font-size="13" class="t-blue">Memoization (top-down)</text>
<rect x="120" y="32" width="100" height="26" rx="6" class="s-blue f-blue" stroke-width="1.5"/><text x="170" y="50" text-anchor="middle" font-size="12" fill="currentColor">fib(5)</text>
<rect x="60" y="80" width="100" height="26" rx="6" class="s-blue f-blue" stroke-width="1.5"/><text x="110" y="98" text-anchor="middle" font-size="12" fill="currentColor">fib(4)</text>
<rect x="190" y="80" width="110" height="26" rx="6" class="s-green f-green" stroke-width="1.5"/><text x="245" y="98" text-anchor="middle" font-size="12" class="t-green">fib(3) memo hit</text>
<rect x="20" y="128" width="100" height="26" rx="6" class="s-blue f-blue" stroke-width="1.5"/><text x="70" y="146" text-anchor="middle" font-size="12" fill="currentColor">fib(3)</text>
<rect x="140" y="128" width="110" height="26" rx="6" class="s-green f-green" stroke-width="1.5"/><text x="195" y="146" text-anchor="middle" font-size="12" class="t-green">fib(2) memo hit</text>
<text x="120" y="180" text-anchor="middle" font-size="12" fill="currentColor">... down to fib(1), fib(0)</text>
<line x1="160" y1="58" x2="115" y2="80" stroke="currentColor"/><line x1="185" y1="58" x2="240" y2="80" stroke="currentColor"/>
<line x1="95" y1="106" x2="72" y2="128" stroke="currentColor"/><line x1="125" y1="106" x2="190" y2="128" stroke="currentColor"/>
<text x="170" y="205" text-anchor="middle" font-size="11" class="t-mute">recursion + cache; only needed subproblems; 9 calls</text>
<line x1="350" y1="20" x2="350" y2="210" stroke="currentColor" stroke-dasharray="4 4"/>
<text x="525" y="20" text-anchor="middle" font-size="13" class="t-purple">Tabulation (bottom-up)</text>
<g font-size="12">
<rect x="380" y="60" width="48" height="34" class="s-purple f-purple" stroke-width="1.5"/><text x="404" y="82" text-anchor="middle" fill="currentColor">0</text>
<rect x="428" y="60" width="48" height="34" class="s-purple f-purple" stroke-width="1.5"/><text x="452" y="82" text-anchor="middle" fill="currentColor">1</text>
<rect x="476" y="60" width="48" height="34" class="s-purple f-purple" stroke-width="1.5"/><text x="500" y="82" text-anchor="middle" fill="currentColor">1</text>
<rect x="524" y="60" width="48" height="34" class="s-purple f-purple" stroke-width="1.5"/><text x="548" y="82" text-anchor="middle" fill="currentColor">2</text>
<rect x="572" y="60" width="48" height="34" class="s-purple f-purple" stroke-width="1.5"/><text x="596" y="82" text-anchor="middle" fill="currentColor">3</text>
<rect x="620" y="60" width="48" height="34" class="s-amber f-amber" stroke-width="2"/><text x="644" y="82" text-anchor="middle" class="t-amber">5</text>
</g>
<g font-size="11" class="t-mute"><text x="404" y="52" text-anchor="middle">F[0]</text><text x="452" y="52" text-anchor="middle">F[1]</text><text x="500" y="52" text-anchor="middle">F[2]</text><text x="548" y="52" text-anchor="middle">F[3]</text><text x="596" y="52" text-anchor="middle">F[4]</text><text x="644" y="52" text-anchor="middle">F[5]</text></g>
<path d="M548 98 Q 596 135 644 98" fill="none" stroke="currentColor" stroke-width="1.3"/>
<path d="M596 98 Q 620 120 644 98" fill="none" stroke="currentColor" stroke-width="1.3"/>
<text x="596" y="150" text-anchor="middle" font-size="12" fill="currentColor">F[5] = F[4] + F[3]</text>
<text x="525" y="185" text-anchor="middle" font-size="11" class="t-mute">loops fill the table from the smallest subproblem up;</text>
<text x="525" y="201" text-anchor="middle" font-size="11" class="t-mute">no recursion, every entry computed once</text>
</svg>

<pre><code>/* Top-down: memoization */             /* Bottom-up: tabulation */
long memo[100];   /* fill with -1 */       long fib_tab(int n) {
long fib_memo(int n) {                         long F[100]; int i;
    if (n &lt;= 1) return n;                       F[0] = 0; F[1] = 1;
    if (memo[n] != -1) return memo[n];         for (i = 2; i &lt;= n; i++)
    memo[n] = fib_memo(n-1) + fib_memo(n-2);       F[i] = F[i-1] + F[i-2];
    return memo[n];                            return F[n];
}                                          }</code></pre>

<div class="tw"><table>
<tr><th class="l">Point</th><th>Memoization (top-down)</th><th>Tabulation (bottom-up)</th></tr>
<tr><td class="l">Style</td><td>recursive function + cache</td><td>iterative loops over a table</td></tr>
<tr><td class="l">Order of solving</td><td>as demanded by recursion</td><td>smallest subproblems first, in a fixed order</td></tr>
<tr><td class="l">Subproblems solved</td><td class="g">only those actually needed</td><td class="y">all subproblems in the table</td></tr>
<tr><td class="l">Overheads</td><td class="y">function calls, stack depth $O(n)$</td><td class="g">no recursion, no stack overflow</td></tr>
<tr><td class="l">Ease</td><td>easy: add a cache to the recursion</td><td>need to work out the filling order</td></tr>
<tr><td class="l">fib(n)</td><td>$O(n)$ time, $O(n)$ space, $2n-1$ calls</td><td>$O(n)$ time, $O(n)$ space (or $O(1)$ keeping two values)</td></tr>
</table></div>

<h2>4. Worked examples (easy to hard)</h2>
<div class="wex"><p class="lab">Worked example 1 (Fibonacci table)</p>
<p class="q">Fill the bottom-up table for F(0..10) and state the time and space used.</p>
<p class="sol">Solution</p>
<ol><li>F[0] = 0, F[1] = 1.</li>
<li>F[i] = F[i-1] + F[i-2]: 1, 2, 3, 5, 8, 13, 21, 34, 55 for i = 2..10.</li>
<li>One addition per entry: 9 additions, $O(n)$ time; table of 11 entries, $O(n)$ space, reducible to $O(1)$ by keeping only the last two values.</li></ol>
<p class="ans">Answer: F = 0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55; F(10) = 55 after 9 additions (the naive recursion makes 177 calls).</p></div>

<div class="wex"><p class="lab">Worked example 2 (counting ways)</p>
<p class="q">A student climbs a staircase of 5 steps taking 1 or 2 steps at a time. In how many ways can the top be reached? Write the recurrence.</p>
<p class="sol">Solution</p>
<ol><li>Subproblem: $W(n)$ = number of ways to reach step $n$. The last move is either a 1-step (from step $n-1$) or a 2-step (from $n-2$).</li>
<li>Recurrence: $W(n) = W(n-1) + W(n-2)$, with $W(0) = 1$ (stay at the bottom), $W(1) = 1$.</li>
<li>Table: W(0..5) = 1, 1, 2, 3, 5, 8.</li></ol>
<p class="ans">Answer: 8 ways (e.g. 1+1+1+1+1, 2+2+1, 1+2+2, 2+1+2, ...).</p></div>

<div class="wex"><p class="lab">Worked example 3 (minimum coins, where greedy failed)</p>
<p class="q">Coins {1, 3, 4}. Use DP to find the fewest coins for amount 6, and which coins.</p>
<p class="sol">Solution</p>
<ol><li>$d[0] = 0$; $d[a] = 1 + \min\{d[a-c] : c \in \{1,3,4\}, c \le a\}$.</li>
<li>$d[1] = 1+d[0] = 1$; $d[2] = 1+d[1] = 2$; $d[3] = 1+\min(d[2], d[0]) = 1$; $d[4] = 1+\min(d[3], d[1], d[0]) = 1$.</li>
<li>$d[5] = 1+\min(d[4], d[2], d[1]) = 1+1 = 2$; $d[6] = 1+\min(d[5], d[3], d[2]) = 1+1 = 2$ (via $d[3]$, i.e. coin 3).</li>
<li>Trace back: 6 used coin 3 leaving 3, and $d[3] = 1$ used coin 3.</li></ol>
<p class="ans">Answer: 2 coins (3 + 3). Table d[0..6] = 0, 1, 2, 1, 1, 2, 2.</p></div>

<h2>5. Longest common subsequence (LCS)</h2>
<p>A <b>subsequence</b> keeps the order of characters but may skip some (BCB is a subsequence of ABCB). The LCS of two strings $X$ (length $m$) and $Y$ (length $n$) is a longest string that is a subsequence of both. Brute force checks all $2^m$ subsequences of $X$; DP takes $O(mn)$.</p>
<div class="box formula"><p class="t">LCS recurrence</p>
$$c[i][j] = \begin{cases} 0 & i = 0 \text{ or } j = 0\\ c[i-1][j-1] + 1 & x_i = y_j\\ \max(c[i-1][j],\ c[i][j-1]) & x_i \ne y_j \end{cases}$$
<p>$c[i][j]$ = LCS length of the first $i$ characters of $X$ and the first $j$ of $Y$. Answer $c[m][n]$. Time and space $O(mn)$. Trace back from $c[m][n]$: on a match go diagonally (and output the character), otherwise move to the larger of up/left.</p></div>

<div class="wex"><p class="lab">Worked example 4 (LCS full table)</p>
<p class="q">Find the LCS of X = ABCB and Y = BDCAB.</p>
<p class="sol">Solution</p>
<ol><li>Build a 5 x 6 table (row 0 and column 0 are zeros). Fill row by row with the recurrence.</li>
<li>Row A: matches only Y[4] = A, so 0 0 0 1 1. Row B: B matches Y[1] and Y[5]: 1 1 1 1 2. Row C: C matches Y[3]: 1 1 2 2 2. Row B: 1 1 2 2 3.</li>
<li>Trace back from c[4][5] = 3: B = B (diagonal, take B) to c[3][4]; C vs A no match, left is larger, to c[3][3]; C = C (take C) to c[2][2]; B vs D, left is larger, to c[2][1]; B = B (take B).</li></ol>
<p class="ans">Answer: LCS length 3, LCS = BCB.</p></div>

<svg class="fig" viewBox="0 0 430 220" role="img" aria-label="LCS table for ABCB and BDCAB with trace-back path highlighted">
<g font-size="13" text-anchor="middle">
<text x="105" y="20" class="t-mute">-</text><text x="155" y="20" fill="currentColor">B</text><text x="205" y="20" fill="currentColor">D</text><text x="255" y="20" fill="currentColor">C</text><text x="305" y="20" fill="currentColor">A</text><text x="355" y="20" fill="currentColor">B</text>
<text x="55" y="55" class="t-mute">-</text><text x="55" y="90" fill="currentColor">A</text><text x="55" y="125" fill="currentColor">B</text><text x="55" y="160" fill="currentColor">C</text><text x="55" y="195" fill="currentColor">B</text>
</g>
<g stroke-width="1" class="s-gray">
<rect x="80" y="35" width="300" height="175" fill="none"/>
</g>
<g font-size="12" text-anchor="middle" fill="currentColor">
<text x="105" y="55">0</text><text x="155" y="55">0</text><text x="205" y="55">0</text><text x="255" y="55">0</text><text x="305" y="55">0</text><text x="355" y="55">0</text>
<text x="105" y="90">0</text><text x="155" y="90">0</text><text x="205" y="90">0</text><text x="255" y="90">0</text><text x="305" y="90">1</text><text x="355" y="90">1</text>
<text x="105" y="125">0</text><text x="255" y="125">1</text><text x="305" y="125">1</text><text x="355" y="125">2</text>
<text x="105" y="160">0</text><text x="155" y="160">1</text><text x="205" y="160">1</text><text x="355" y="160">2</text>
<text x="105" y="195">0</text><text x="155" y="195">1</text><text x="205" y="195">2</text><text x="255" y="195">2</text><text x="305" y="195">2</text>
</g>
<rect x="135" y="108" width="40" height="26" rx="5" class="s-green f-green" stroke-width="2"/><text x="155" y="125" text-anchor="middle" font-size="12" class="t-green">1</text>
<rect x="185" y="108" width="40" height="26" rx="5" class="s-amber f-amber" stroke-width="1.5"/><text x="205" y="125" text-anchor="middle" font-size="12" class="t-amber">1</text>
<rect x="235" y="143" width="40" height="26" rx="5" class="s-green f-green" stroke-width="2"/><text x="255" y="160" text-anchor="middle" font-size="12" class="t-green">2</text>
<rect x="285" y="143" width="40" height="26" rx="5" class="s-amber f-amber" stroke-width="1.5"/><text x="305" y="160" text-anchor="middle" font-size="12" class="t-amber">2</text>
<rect x="335" y="178" width="40" height="26" rx="5" class="s-green f-green" stroke-width="2"/><text x="355" y="195" text-anchor="middle" font-size="12" class="t-green">3</text>
<text x="380" y="125" font-size="11" class="t-green">match</text>
<text x="215" y="215" text-anchor="middle" font-size="11" class="t-mute">green = match (take character, go diagonal); amber = moved left</text>
</svg>

<details class="ans"><summary>Try yourself: LCS of AGGTAB and GXTXAYB</summary>
<p>Filling the 7 x 8 table gives $c[6][7] = 4$. One LCS is <b>GTAB</b> (G, T, A, B appear in this order in both strings).</p></details>

<div class="tool"><p class="tt">LCS table calculator <span>type two strings (up to 12 characters each) and press Build; green cells are on the trace-back path</span></p>
<div class="row"><label>X <input data-x="x" value="ABCB" style="width:140px"></label> <label>Y <input data-x="y" value="BDCAB" style="width:140px"></label> <button class="btn p" data-x="go">Build</button></div>
<div class="out" data-x="out"></div>
</div>

<h2>6. DP vs divide and conquer vs greedy (recap)</h2>
<div class="tw"><table>
<tr><th class="l">Question</th><th>D&amp;C</th><th>DP</th><th>Greedy</th></tr>
<tr><td class="l">Do subproblems overlap?</td><td>no</td><td class="p">yes</td><td>only one subproblem</td></tr>
<tr><td class="l">Is every choice examined?</td><td>-</td><td class="g">yes, best kept</td><td class="r">no, one choice</td></tr>
<tr><td class="l">Extra memory</td><td>stack</td><td>table</td><td>little</td></tr>
</table></div>

<div class="box tip"><p class="t">Exam tip: writing a DP answer</p>
<p>For a 10-mark DP question, write (1) the meaning of the table entry in words, (2) the recurrence with base cases, (3) the filled table, (4) the trace-back to construct the solution, (5) time and space complexity. Each part usually carries marks.</p></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Writing the recurrence but filling the table in an order where a needed entry is not ready yet. Check that every entry used on the right-hand side is computed earlier.</li>
<li>Confusing subsequence (characters need not be adjacent) with substring (must be adjacent).</li>
<li>Saying memoization is not DP. It is DP done top-down.</li>
<li>For LCS, forgetting row 0 and column 0 (all zeros), so the table is $(m+1)\times(n+1)$.</li>
<li>Claiming the LCS is unique. Several different LCS strings of the same length may exist; the length is unique.</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Two properties needed for DP</div><div class="bk">Optimal substructure and overlapping subproblems.</div></div>
<div class="flip"><div class="fr">Principle of optimality</div><div class="bk">An optimal solution is made of optimal solutions to its subproblems.</div></div>
<div class="flip"><div class="fr">Memoization</div><div class="bk">Top-down: recursion plus a cache; solve a subproblem the first time it is needed, look it up afterwards.</div></div>
<div class="flip"><div class="fr">Tabulation</div><div class="bk">Bottom-up: loops fill a table from the smallest subproblems to the full problem.</div></div>
<div class="flip"><div class="fr">Four DP steps</div><div class="bk">Characterise structure, recursive definition, compute bottom-up, construct solution.</div></div>
<div class="flip"><div class="fr">LCS recurrence (match case)</div><div class="bk">If $x_i = y_j$: $c[i][j] = c[i-1][j-1] + 1$; else the max of up and left.</div></div>
<div class="flip"><div class="fr">LCS complexity</div><div class="bk">$O(mn)$ time and space (brute force $O(n 2^m)$).</div></div>
<div class="flip"><div class="fr">LCS(ABCB, BDCAB)</div><div class="bk">Length 3: BCB.</div></div>
</div>
`,
  quiz: [
    {q: "The two properties that make a problem suitable for dynamic programming are:", o: ["Greedy choice and optimal substructure", "Optimal substructure and overlapping subproblems", "Independent subproblems and a base case", "Randomness and recursion"], a: 1, w: "DP needs optimal substructure (principle of optimality) and overlapping subproblems (so that storing answers pays off)."},
    {q: "Memoization is:", o: ["Bottom-up DP using loops", "Top-down DP: recursion with a cache of computed answers", "A greedy technique", "A way to compress memory"], a: 1, w: "Memoization keeps the recursive structure and stores each answer the first time it is computed."},
    {q: "Which is an advantage of tabulation over memoization?", o: ["It solves only the subproblems actually needed", "It has no recursion, so no stack overflow and less call overhead", "It needs no table", "It is always asymptotically faster"], a: 1, w: "Tabulation uses loops; memoization may solve fewer subproblems but carries recursion overhead."},
    {q: "How many calls does a memoized fib(5) make (counting table hits as calls)?", o: ["5", "6", "9", "15"], a: 2, w: "Memoized fib(n) makes 2n - 1 = 9 calls; the naive version makes 15."},
    {q: "W(n) = W(n-1) + W(n-2), W(0) = W(1) = 1 counts ways to climb n steps by 1 or 2. W(6) =", o: ["8", "11", "13", "21"], a: 2, w: "W(0..6) = 1, 1, 2, 3, 5, 8, 13."},
    {q: "With coins {1, 3, 4}, the DP table d[0..6] of fewest coins is:", o: ["0 1 2 1 1 2 2", "0 1 2 3 1 2 3", "0 1 1 1 1 2 2", "0 1 2 1 2 2 3"], a: 0, w: "d[3] = 1 (coin 3), d[4] = 1 (coin 4), d[5] = 2 (4+1), d[6] = 2 (3+3)."},
    {q: "In the LCS recurrence, if $x_i = y_j$ then c[i][j] =", o: ["max(c[i-1][j], c[i][j-1])", "c[i-1][j-1] + 1", "c[i-1][j] + c[i][j-1]", "0"], a: 1, w: "A matching last character extends the LCS of both shorter prefixes by one."},
    {q: "What is the LCS length of X = ABCB and Y = BDCAB?", o: ["2", "3", "4", "5"], a: 1, w: "c[4][5] = 3; one LCS is BCB."},
    {q: "LCS of AGGTAB and GXTXAYB is:", o: ["GTB (3)", "GTAB (4)", "GXTAB (5)", "AB (2)"], a: 1, w: "G, T, A, B occur in this order in both strings; the DP table gives length 4."},
    {q: "Time complexity of the DP algorithm for LCS of strings of lengths m and n:", o: ["O(m + n)", "O(mn)", "O(2^m)", "O(m^2 n^2)"], a: 1, w: "There are (m+1)(n+1) entries, each filled in O(1)."},
    {q: "Spot the error: 'ACE is a substring of ABCDE.'", o: ["It is correct", "ACE is a subsequence of ABCDE, not a substring", "ACE is neither", "ACE is a substring but not a subsequence"], a: 1, w: "A substring must be contiguous. ACE keeps the order but skips characters, so it is a subsequence."},
    {q: "Which step is NOT one of the four steps of developing a DP algorithm?", o: ["Characterise the structure of an optimal solution", "Recursively define the value of an optimal solution", "Choose the locally best option and never revise it", "Construct an optimal solution from computed information"], a: 2, w: "Making one locally best choice without revising it is the greedy method."},
    {q: "Fibonacci by tabulation needs only O(1) extra space if:", o: ["We use recursion", "We keep only the last two values", "We sort the table", "It is impossible"], a: 1, w: "F[i] depends only on F[i-1] and F[i-2], so two variables suffice."},
    {q: "The slides say DP is applicable 'when sub problems are not independent'. This refers to:", o: ["Overlapping subproblems", "Greedy choice", "Randomization", "Backtracking"], a: 0, w: "Non-independent subproblems share sub-subproblems: that is overlapping subproblems."}
  ],
  exam: [
    {q: "What is dynamic programming? Explain optimal substructure and overlapping subproblems with the Fibonacci example. Write the four steps of developing a DP algorithm. (10 marks)", m: 10, ans: String.raw`<p><b>Definition (2):</b> DP solves a problem by combining solutions of subproblems that are not independent; each subproblem is solved once and its answer stored in a table for reuse.</p>
<p><b>Optimal substructure (2):</b> an optimal solution contains optimal solutions of subproblems (principle of optimality). For Fibonacci, F(n) is built exactly from F(n-1) and F(n-2).</p>
<p><b>Overlapping subproblems (3):</b> naive recursion for fib(5) computes fib(3) twice and fib(2) three times (15 calls in all, $2F_{n+1}-1$ in general, exponential). Storing F[0..n] computes each value once: $O(n)$ time.</p>
<p><b>Four steps (3):</b> (1) characterise the structure of an optimal solution; (2) define its value recursively; (3) compute values bottom-up in a table; (4) construct an optimal solution from the stored information.</p>`},
    {q: "Differentiate memoization and tabulation. Write C functions for the nth Fibonacci number using each. (5 marks)", m: 5, ans: String.raw`<div class="tw"><table><tr><th class="l">Memoization</th><th class="l">Tabulation</th></tr>
<tr><td class="l">top-down, recursive</td><td class="l">bottom-up, iterative</td></tr>
<tr><td class="l">solves only needed subproblems</td><td class="l">solves all table entries</td></tr>
<tr><td class="l">recursion overhead, stack depth O(n)</td><td class="l">no recursion</td></tr></table></div>
<pre><code>long memo[100];                       /* initialise all to -1 */
long fibm(int n) {
    if (n &lt;= 1) return n;
    if (memo[n] != -1) return memo[n];
    return memo[n] = fibm(n - 1) + fibm(n - 2);
}
long fibt(int n) {
    long F[100]; int i;
    F[0] = 0; F[1] = 1;
    for (i = 2; i &lt;= n; i++) F[i] = F[i - 1] + F[i - 2];
    return F[n];
}</code></pre>
<p>Both run in $O(n)$ time.</p>`},
    {q: "Find the longest common subsequence of X = AGGTAB and Y = GXTXAYB using dynamic programming. Show the table and the trace-back. State the complexity. (10 marks)", m: 10, ans: String.raw`<p>Recurrence: $c[i][j] = c[i-1][j-1]+1$ if $x_i = y_j$, else $\max(c[i-1][j], c[i][j-1])$; row/column 0 are 0.</p>
<div class="tw"><table><tr><th></th><th>-</th><th>G</th><th>X</th><th>T</th><th>X</th><th>A</th><th>Y</th><th>B</th></tr>
<tr><th>-</th><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr>
<tr><th>A</th><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td>1</td><td>1</td></tr>
<tr><th>G</th><td>0</td><td class="g">1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td></tr>
<tr><th>G</th><td>0</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td></tr>
<tr><th>T</th><td>0</td><td>1</td><td>1</td><td class="g">2</td><td>2</td><td>2</td><td>2</td><td>2</td></tr>
<tr><th>A</th><td>0</td><td>1</td><td>1</td><td>2</td><td>2</td><td class="g">3</td><td>3</td><td>3</td></tr>
<tr><th>B</th><td>0</td><td>1</td><td>1</td><td>2</td><td>2</td><td>3</td><td>3</td><td class="g">4</td></tr></table></div>
<p>Trace back from c[6][7] = 4: B = B (take B) to c[5][6]; A vs Y, up is 2 and left is 3, go left to c[5][5]; A = A (take A) to c[4][4]; T vs X, go left to c[4][3]; T = T (take T) to c[3][2]; G vs X, up and left are both 1, go up to c[2][2]; G vs X, left is larger, go to c[2][1]; G = G (take G).</p>
<p><b>LCS = GTAB, length 4.</b> Time $O(mn) = O(42)$ cell fills here; space $O(mn)$.</p>`},
    {q: "Coins of denominations 1, 3 and 4 are available. (a) Show that the greedy method fails to give the minimum number of coins for amount 6. (b) Write a DP recurrence and fill the table for amounts 0 to 6. (5 marks)", m: 5, ans: String.raw`<p>(a) Greedy: 4, then 1, then 1: 3 coins. The optimum is 3 + 3 = 2 coins. (2 marks)</p>
<p>(b) $d[0] = 0$, $d[a] = 1 + \min_{c \in \{1,3,4\}, c \le a} d[a-c]$. (1 mark)</p>
<div class="tw"><table><tr><th>a</th><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td></tr><tr><th>d[a]</th><td>0</td><td>1</td><td>2</td><td>1</td><td>1</td><td>2</td><td class="g">2</td></tr></table></div>
<p>d[6] = 1 + d[3] = 2, using coins 3 and 3. Time $O(A \cdot k)$ for amount $A$ and $k$ coin types. (2 marks)</p>`},
    {q: "Explain the principle of optimality. Give an example of a problem that has optimal substructure and one that does not. (5 marks)", m: 5, ans: String.raw`<p><b>Principle of optimality (2):</b> whatever the first decision, the remaining decisions must form an optimal solution of the subproblem that results. Equivalently, an optimal solution contains optimal solutions of its subproblems.</p>
<p><b>Has it (1.5):</b> shortest paths: if the shortest path from A to C passes through B, its A-to-B part is a shortest A-to-B path (otherwise replace it by a shorter one). Matrix-chain ordering: the two sub-chains of an optimal split are themselves optimally parenthesised.</p>
<p><b>Lacks it (1.5):</b> longest <i>simple</i> path: the longest simple path from A to C through B need not contain the longest simple path from A to B, because the sub-paths may share vertices.</p>`},
    {q: "A student can climb 1 or 2 steps at a time. Using dynamic programming, find the number of ways to climb 8 steps. Write the recurrence, base cases and table. (5 marks)", m: 5, ans: String.raw`<p>$W(n) = W(n-1) + W(n-2)$ because the last move is a 1-step from $n-1$ or a 2-step from $n-2$. Base: $W(0) = 1$, $W(1) = 1$.</p>
<div class="tw"><table><tr><th>n</th><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td></tr><tr><th>W(n)</th><td>1</td><td>1</td><td>2</td><td>3</td><td>5</td><td>8</td><td>13</td><td>21</td><td class="g">34</td></tr></table></div>
<p><b>34 ways.</b> $O(n)$ time; $O(1)$ space if only the last two values are kept.</p>`}
  ],
  init: function (root) {
    var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
    function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
    function build() {
      var X = q('x').value.replace(/\s+/g, '').slice(0, 12), Y = q('y').value.replace(/\s+/g, '').slice(0, 12);
      var m = X.length, n = Y.length, i, j, c = [];
      if (!m || !n) { q('out').innerHTML = 'Type two non-empty strings.'; return; }
      for (i = 0; i <= m; i++) { c.push([]); for (j = 0; j <= n; j++) c[i].push(0); }
      for (i = 1; i <= m; i++) for (j = 1; j <= n; j++) c[i][j] = X[i - 1] === Y[j - 1] ? c[i - 1][j - 1] + 1 : Math.max(c[i - 1][j], c[i][j - 1]);
      var path = {}, s = '';
      i = m; j = n;
      while (i > 0 && j > 0) {
        path[i + ',' + j] = true;
        if (X[i - 1] === Y[j - 1]) { s = X[i - 1] + s; i--; j--; }
        else if (c[i - 1][j] >= c[i][j - 1]) i--; else j--;
      }
      var h = '<div class="tw"><table><tr><th></th><th>-</th>';
      for (j = 0; j < n; j++) h += '<th>' + esc(Y[j]) + '</th>';
      h += '</tr>';
      for (i = 0; i <= m; i++) {
        h += '<tr><th>' + (i ? esc(X[i - 1]) : '-') + '</th>';
        for (j = 0; j <= n; j++) {
          var cls = '';
          if (path[i + ',' + j]) cls = (i && j && X[i - 1] === Y[j - 1]) ? ' class="g"' : ' class="y"';
          h += '<td' + cls + '>' + c[i][j] + '</td>';
        }
        h += '</tr>';
      }
      h += '</table></div><p>LCS length = <b>' + c[m][n] + '</b>, one LCS = <b>' + (esc(s) || '(empty)') + '</b>. Green = match taken on the trace-back, amber = moved up or left. Cells filled: ' + (m * n) + '.</p>';
      q('out').innerHTML = h;
    }
    q('go').addEventListener('click', build);
    build();
  }
});

COURSE.lessons.push({
  id: 'm5-3',
  mod: 5,
  title: 'Matrix-chain multiplication (ordering matrix multiplications) by dynamic programming',
  min: 50,
  hy: true,
  html: String.raw`
<p class="lead">Your syllabus names this exact DP problem: "Dynamic Programming - Ordering matrix multiplication". Given a chain of matrices, the <b>product</b> is fixed but the <b>order</b> (parenthesization) in which we multiply them can change the work by a factor of ten or more. DP finds the cheapest order in $O(n^3)$ time.</p>

<h2>1. The cost of one multiplication</h2>
<div class="box def"><p class="t">Definition</p>
<p>Multiplying a $p \times q$ matrix by a $q \times r$ matrix needs the inner dimensions to agree ($q = q$) and gives a $p \times r$ matrix. Each of the $pr$ entries is a dot product of length $q$, so the cost is
$$\text{scalar multiplications} = p \cdot q \cdot r$$</p>
<p>Matrix multiplication is <b>associative</b>, $(AB)C = A(BC)$, so any parenthesization gives the same answer. It is <b>not commutative</b>: the order of the matrices themselves cannot change.</p></div>

<svg class="fig" viewBox="0 0 680 120" role="img" aria-label="Chain of four matrices A 50 by 10, B 10 by 40, C 40 by 30, D 30 by 5 with the dimension array p">
<rect x="20" y="20" width="120" height="50" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="80" y="42" text-anchor="middle" font-size="14" class="t-blue">A</text><text x="80" y="60" text-anchor="middle" font-size="12" fill="currentColor">50 x 10</text>
<rect x="190" y="20" width="120" height="50" rx="6" class="s-green f-green" stroke-width="2"/><text x="250" y="42" text-anchor="middle" font-size="14" class="t-green">B</text><text x="250" y="60" text-anchor="middle" font-size="12" fill="currentColor">10 x 40</text>
<rect x="360" y="20" width="120" height="50" rx="6" class="s-purple f-purple" stroke-width="2"/><text x="420" y="42" text-anchor="middle" font-size="14" class="t-purple">C</text><text x="420" y="60" text-anchor="middle" font-size="12" fill="currentColor">40 x 30</text>
<rect x="530" y="20" width="120" height="50" rx="6" class="s-amber f-amber" stroke-width="2"/><text x="590" y="42" text-anchor="middle" font-size="14" class="t-amber">D</text><text x="590" y="60" text-anchor="middle" font-size="12" fill="currentColor">30 x 5</text>
<text x="165" y="50" text-anchor="middle" font-size="16" fill="currentColor">x</text><text x="335" y="50" text-anchor="middle" font-size="16" fill="currentColor">x</text><text x="505" y="50" text-anchor="middle" font-size="16" fill="currentColor">x</text>
<text x="340" y="100" text-anchor="middle" font-size="13" fill="currentColor">p = [ p0, p1, p2, p3, p4 ] = [ 50, 10, 40, 30, 5 ];  matrix Ai is p(i-1) x p(i)</text>
</svg>

<h2>2. Why the order matters (example from your textbook, Weiss)</h2>
<div class="wex"><p class="lab">Worked example 1 (exhaustive check of all orders)</p>
<p class="q">A = 50 x 10, B = 10 x 40, C = 40 x 30, D = 30 x 5. Find the cost of all five ways of computing ABCD. (In the working, 10.40.30 means 10 x 40 x 30.)</p>
<p class="sol">Solution</p>
<ol>
<li>(A((BC)D)): BC = 10.40.30 = 12,000; (BC)D adds 10.30.5 = 1,500; A(...) adds 50.10.5 = 2,500. Total 16,000.</li>
<li>(A(B(CD))): CD = 40.30.5 = 6,000; B(CD) adds 10.40.5 = 2,000; A(...) adds 2,500. Total <b>10,500</b>.</li>
<li>((AB)(CD)): AB = 50.10.40 = 20,000; CD = 6,000; product adds 50.40.5 = 10,000. Total 36,000.</li>
<li>(((AB)C)D): AB = 20,000; (AB)C adds 50.40.30 = 60,000; then 50.30.5 = 7,500. Total 87,500.</li>
<li>((A(BC))D): BC = 12,000; A(BC) adds 50.10.30 = 15,000; then 7,500. Total 34,500.</li>
</ol>
<p class="ans">Answer: best (A(B(CD))) = 10,500; worst (((AB)C)D) = 87,500, more than 8 times as much.</p></div>

<h3>How many orders are there?</h3>
<p>Let $P(n)$ be the number of parenthesizations of $n$ matrices. The last multiplication splits the chain after some $k$: $(A_1\cdots A_k)(A_{k+1}\cdots A_n)$, so
$$P(1) = 1,\qquad P(n) = \sum_{k=1}^{n-1} P(k)\,P(n-k)$$
giving 1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862 for $n = 1..10$. These are the <b>Catalan numbers</b> ($P(n) = C_{n-1} = \frac{1}{n}\binom{2n-2}{n-1}$), which grow like $4^n/n^{3/2}$: exhaustive search is exponential.</p>

<h2>3. The DP solution</h2>
<div class="box formula"><p class="t">Matrix-chain recurrence</p>
<p>Input: $p_0, p_1, \dots, p_n$ where $A_i$ is $p_{i-1} \times p_i$. Let $m[i][j]$ = minimum scalar multiplications to compute $A_i A_{i+1} \cdots A_j$.</p>
$$m[i][j] = \begin{cases} 0 & i = j \\[4pt] \displaystyle\min_{i \le k < j}\big\{\, m[i][k] + m[k+1][j] + p_{i-1}\,p_k\,p_j \,\big\} & i < j \end{cases}$$
<p>$s[i][j]$ = the value of $k$ that gives the minimum (the <b>split point</b>; Weiss calls it lastChange). The answer is $m[1][n]$; the order is rebuilt from $s$.</p></div>

<div class="cards">
<div class="card2 blue"><b>$m[i][k]$</b>best cost of the left part $A_i \cdots A_k$ (a $p_{i-1}\times p_k$ result)</div>
<div class="card2 green"><b>$m[k+1][j]$</b>best cost of the right part $A_{k+1}\cdots A_j$ (a $p_k \times p_j$ result)</div>
<div class="card2 amber"><b>$p_{i-1}p_kp_j$</b>cost of multiplying the two results together</div>
</div>

<p><b>Why it is DP:</b> optimal substructure (if the best split of $A_i..A_j$ is at $k$, both halves must themselves be computed optimally, or we could improve the total) and overlapping subproblems (a naive recursion recomputes $m[2][3]$, $m[3][4]$, ... many times; only $n(n+1)/2$ distinct subproblems exist).</p>

<h3>Order of filling</h3>
<p>$m[i][j]$ needs entries for <b>shorter</b> chains only, so fill by chain length $L = j - i + 1 = 1, 2, \dots, n$: the main diagonal (zeros) first, then each diagonal above it. Only the upper triangle is used.</p>

<svg class="fig" viewBox="0 0 640 240" role="img" aria-label="Upper triangular m table for the four-matrix example coloured by chain length">
<text x="160" y="18" text-anchor="middle" font-size="13" fill="currentColor">m[i][j] (Weiss example)</text>
<g font-size="12" text-anchor="middle" class="t-mute"><text x="70" y="42">j=1</text><text x="140" y="42">j=2</text><text x="210" y="42">j=3</text><text x="280" y="42">j=4</text>
<text x="20" y="72">i=1</text><text x="20" y="112">i=2</text><text x="20" y="152">i=3</text><text x="20" y="192">i=4</text></g>
<rect x="40" y="52" width="60" height="34" class="s-gray f-gray"/><text x="70" y="74" text-anchor="middle" font-size="12" fill="currentColor">0</text>
<rect x="110" y="92" width="60" height="34" class="s-gray f-gray"/><text x="140" y="114" text-anchor="middle" font-size="12" fill="currentColor">0</text>
<rect x="180" y="132" width="60" height="34" class="s-gray f-gray"/><text x="210" y="154" text-anchor="middle" font-size="12" fill="currentColor">0</text>
<rect x="250" y="172" width="60" height="34" class="s-gray f-gray"/><text x="280" y="194" text-anchor="middle" font-size="12" fill="currentColor">0</text>
<rect x="110" y="52" width="60" height="34" class="s-blue f-blue"/><text x="140" y="74" text-anchor="middle" font-size="12" class="t-blue">20000</text>
<rect x="180" y="92" width="60" height="34" class="s-blue f-blue"/><text x="210" y="114" text-anchor="middle" font-size="12" class="t-blue">12000</text>
<rect x="250" y="132" width="60" height="34" class="s-blue f-blue"/><text x="280" y="154" text-anchor="middle" font-size="12" class="t-blue">6000</text>
<rect x="180" y="52" width="60" height="34" class="s-green f-green"/><text x="210" y="74" text-anchor="middle" font-size="12" class="t-green">27000</text>
<rect x="250" y="92" width="60" height="34" class="s-green f-green"/><text x="280" y="114" text-anchor="middle" font-size="12" class="t-green">8000</text>
<rect x="250" y="52" width="60" height="34" class="s-purple f-purple" stroke-width="2.5"/><text x="280" y="74" text-anchor="middle" font-size="12" class="t-purple">10500</text>
<g font-size="12">
<rect x="350" y="55" width="16" height="16" class="s-gray f-gray"/><text x="374" y="68" fill="currentColor">L = 1: single matrix, cost 0</text>
<rect x="350" y="85" width="16" height="16" class="s-blue f-blue"/><text x="374" y="98" fill="currentColor">L = 2: one way, p(i-1) p(i) p(i+1)</text>
<rect x="350" y="115" width="16" height="16" class="s-green f-green"/><text x="374" y="128" fill="currentColor">L = 3: two split points to try</text>
<rect x="350" y="145" width="16" height="16" class="s-purple f-purple"/><text x="374" y="158" fill="currentColor">L = 4: three split points; answer</text>
<text x="350" y="195" fill="currentColor">s table: s[1][2]=1, s[2][3]=2, s[3][4]=3,</text>
<text x="350" y="213" fill="currentColor">s[1][3]=1, s[2][4]=2, s[1][4]=1</text>
</g>
</svg>

<pre><code>/* p[0..n]: Ai is p[i-1] x p[i].  m, s indexed from 1 */
void matrix_chain(int p[], int n, long m[][N], int s[][N]) {
    int i, j, k, L;
    for (i = 1; i &lt;= n; i++) m[i][i] = 0;            /* chains of length 1 */
    for (L = 2; L &lt;= n; L++)                         /* chain length       */
        for (i = 1; i &lt;= n - L + 1; i++) {
            j = i + L - 1;
            m[i][j] = LONG_MAX;
            for (k = i; k &lt; j; k++) {                /* try every split    */
                long cost = m[i][k] + m[k+1][j] + (long) p[i-1] * p[k] * p[j];
                if (cost &lt; m[i][j]) { m[i][j] = cost; s[i][j] = k; }
            }
        }
}
void print_parens(int s[][N], int i, int j) {          /* rebuild the order */
    if (i == j) printf("A%d", i);
    else { printf("(");
           print_parens(s, i, s[i][j]);
           print_parens(s, s[i][j] + 1, j);
           printf(")"); }
}</code></pre>

<div class="box formula"><p class="t">Complexity</p>
<ul>
<li><b>Time:</b> three nested loops ($L$, $i$, $k$), each at most $n$: $O(n^3)$. Exactly, the number of $(i, j, k)$ triples is $\sum_{L=2}^{n}(n-L+1)(L-1) = \frac{n^3 - n}{6}$.</li>
<li><b>Space:</b> tables $m$ and $s$: $O(n^2)$.</li>
<li><b>Naive recursion</b> (same recurrence, no table): $\Omega(2^n)$, because the subproblems overlap.</li>
<li>Rebuilding the parenthesization from $s$: $O(n)$.</li>
</ul></div>

<h2>4. Worked examples</h2>
<div class="wex"><p class="lab">Worked example 2 (three matrices)</p>
<p class="q">A1 = 10 x 20, A2 = 20 x 30, A3 = 30 x 40. Find the optimal order and its cost.</p>
<p class="sol">Solution</p>
<ol><li>p = [10, 20, 30, 40]. m[1][2] = 10.20.30 = 6,000; m[2][3] = 20.30.40 = 24,000.</li>
<li>m[1][3]: k = 1: m[1][1] + m[2][3] + 10.20.40 = 0 + 24,000 + 8,000 = 32,000. k = 2: m[1][2] + m[3][3] + 10.30.40 = 6,000 + 0 + 12,000 = 18,000.</li>
<li>Minimum 18,000 at k = 2, so s[1][3] = 2.</li></ol>
<p class="ans">Answer: ((A1A2)A3) with 18,000 scalar multiplications (the other order needs 32,000).</p></div>

<div class="wex"><p class="lab">Worked example 3 (the Weiss chain by DP)</p>
<p class="q">Solve the chain p = [50, 10, 40, 30, 5] with the DP table and confirm the exhaustive answer.</p>
<p class="sol">Solution</p>
<ol><li>L = 2: m[1][2] = 50.10.40 = 20,000; m[2][3] = 10.40.30 = 12,000; m[3][4] = 40.30.5 = 6,000.</li>
<li>m[1][3]: k=1: 0 + 12,000 + 50.10.30 = 27,000; k=2: 20,000 + 0 + 50.40.30 = 80,000. So 27,000, s = 1.</li>
<li>m[2][4]: k=2: 0 + 6,000 + 10.40.5 = 8,000; k=3: 12,000 + 0 + 10.30.5 = 13,500. So 8,000, s = 2.</li>
<li>m[1][4]: k=1: 0 + 8,000 + 50.10.5 = 10,500; k=2: 20,000 + 6,000 + 50.40.5 = 36,000; k=3: 27,000 + 0 + 50.30.5 = 34,500. So 10,500, s = 1.</li>
<li>Rebuild: s[1][4] = 1 gives A1(A2A3A4); s[2][4] = 2 gives A2(A3A4).</li></ol>
<p class="ans">Answer: m[1][4] = 10,500, order (A1(A2(A3A4))) = (A(B(CD))), as found by exhaustive search.</p></div>

<div class="steps">
<div class="st"><b>Step 1.</b> Diagonal L = 1: m[i][i] = 0 for i = 1..4.</div>
<div class="st"><b>Step 2.</b> L = 2: m[1][2] = 20,000, m[2][3] = 12,000, m[3][4] = 6,000 (only one split each).</div>
<div class="st"><b>Step 3.</b> m[1][3] = min(27,000 at k=1, 80,000 at k=2) = 27,000, s[1][3] = 1.</div>
<div class="st"><b>Step 4.</b> m[2][4] = min(8,000 at k=2, 13,500 at k=3) = 8,000, s[2][4] = 2.</div>
<div class="st"><b>Step 5.</b> m[1][4] = min(10,500 at k=1, 36,000 at k=2, 34,500 at k=3) = 10,500, s[1][4] = 1.</div>
<div class="st"><b>Step 6.</b> Trace: s[1][4] = 1 splits A1 | A2A3A4; s[2][4] = 2 splits A2 | A3A4. Order: (A1(A2(A3A4))).</div>
</div>

<div class="wex"><p class="lab">Worked example 4 (small numbers)</p>
<p class="q">Find the optimal parenthesization for dimensions p = [5, 4, 6, 2, 7].</p>
<p class="sol">Solution</p>
<ol><li>L = 2: m[1][2] = 5.4.6 = 120; m[2][3] = 4.6.2 = 48; m[3][4] = 6.2.7 = 84.</li>
<li>m[1][3]: k=1: 0 + 48 + 5.4.2 = 88; k=2: 120 + 0 + 5.6.2 = 180. So 88, s = 1.</li>
<li>m[2][4]: k=2: 0 + 84 + 4.6.7 = 252; k=3: 48 + 0 + 4.2.7 = 104. So 104, s = 3.</li>
<li>m[1][4]: k=1: 0 + 104 + 5.4.7 = 244; k=2: 120 + 84 + 5.6.7 = 414; k=3: 88 + 0 + 5.2.7 = 158. So 158, s = 3.</li>
<li>Rebuild: s[1][4] = 3: (A1A2A3)A4; s[1][3] = 1: A1(A2A3).</li></ol>
<p class="ans">Answer: 158 multiplications, order ((A1(A2A3))A4).</p></div>

<div class="wex"><p class="lab">Worked example 5 (six matrices, the classic CLRS chain)</p>
<p class="q">p = [30, 35, 15, 5, 10, 20, 25]. Fill the m and s tables and give the optimal order.</p>
<p class="sol">Solution</p>
<ol><li>L = 2: m12 = 15,750; m23 = 2,625; m34 = 750; m45 = 1,000; m56 = 5,000.</li>
<li>L = 3: m13 = min(0+2,625+30.35.5 = 7,875; 15,750+0+30.15.5 = 18,000) = 7,875 (k=1). m24 = min(6,000; 4,375) = 4,375 (k=3). m35 = min(2,500; 3,750) = 2,500 (k=3). m46 = min(6,250; 3,500) = 3,500 (k=5).</li>
<li>L = 4: m14 = min(14,875; 21,000; 9,375) = 9,375 (k=3). m25 = min(13,000; 7,125; 11,375) = 7,125 (k=3). m36 = min(5,375; 9,500; 10,000) = 5,375 (k=3).</li>
<li>L = 5: m15 = min(28,125; 27,250; 11,875; 15,375) = 11,875 (k=3). m26 = min(18,500; 10,500; 18,125; 24,625) = 10,500 (k=3).</li>
<li>L = 6: m16: k=1: 0 + 10,500 + 30.35.25 = 36,750; k=2: 15,750 + 5,375 + 30.15.25 = 32,375; k=3: 7,875 + 3,500 + 30.5.25 = 15,125; k=4: 9,375 + 5,000 + 30.10.25 = 21,875; k=5: 11,875 + 0 + 30.20.25 = 26,875. Minimum 15,125 at k = 3.</li>
<li>Rebuild: s16 = 3: (A1A2A3)(A4A5A6); s13 = 1: A1(A2A3); s46 = 5: (A4A5)A6.</li></ol>
<p class="ans">Answer: 15,125 multiplications, order ((A1(A2A3))((A4A5)A6)).</p></div>

<div class="tw"><table>
<tr><th>m[i][j]</th><th>j=1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr>
<tr><th>i=1</th><td>0</td><td>15750</td><td>7875</td><td>9375</td><td>11875</td><td class="p">15125</td></tr>
<tr><th>2</th><td></td><td>0</td><td>2625</td><td>4375</td><td>7125</td><td>10500</td></tr>
<tr><th>3</th><td></td><td></td><td>0</td><td>750</td><td>2500</td><td>5375</td></tr>
<tr><th>4</th><td></td><td></td><td></td><td>0</td><td>1000</td><td>3500</td></tr>
<tr><th>5</th><td></td><td></td><td></td><td></td><td>0</td><td>5000</td></tr>
<tr><th>6</th><td></td><td></td><td></td><td></td><td></td><td>0</td></tr>
</table></div>
<div class="tw"><table>
<tr><th>s[i][j]</th><th>j=2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr>
<tr><th>i=1</th><td>1</td><td>1</td><td>3</td><td>3</td><td class="p">3</td></tr>
<tr><th>2</th><td></td><td>2</td><td>3</td><td>3</td><td>3</td></tr>
<tr><th>3</th><td></td><td></td><td>3</td><td>3</td><td>3</td></tr>
<tr><th>4</th><td></td><td></td><td></td><td>4</td><td>5</td></tr>
<tr><th>5</th><td></td><td></td><td></td><td></td><td>5</td></tr>
</table></div>

<svg class="fig" viewBox="0 0 560 210" role="img" aria-label="Parenthesization tree for the six-matrix chain">
<g stroke="currentColor" stroke-width="1.4">
<line x1="280" y1="35" x2="150" y2="85"/><line x1="280" y1="35" x2="410" y2="85"/>
<line x1="150" y1="85" x2="80" y2="140"/><line x1="150" y1="85" x2="220" y2="140"/>
<line x1="220" y1="140" x2="185" y2="185"/><line x1="220" y1="140" x2="255" y2="185"/>
<line x1="410" y1="85" x2="350" y2="140"/><line x1="410" y1="85" x2="480" y2="140"/>
<line x1="350" y1="140" x2="315" y2="185"/><line x1="350" y1="140" x2="385" y2="185"/>
</g>
<rect x="215" y="20" width="130" height="28" rx="6" class="s-purple f-purple" stroke-width="2"/><text x="280" y="39" text-anchor="middle" font-size="12" class="t-purple">A1..A6, k=3: 15125</text>
<rect x="95" y="72" width="110" height="28" rx="6" class="s-blue f-blue" stroke-width="1.5"/><text x="150" y="91" text-anchor="middle" font-size="12" class="t-blue">A1..A3, k=1</text>
<rect x="355" y="72" width="110" height="28" rx="6" class="s-green f-green" stroke-width="1.5"/><text x="410" y="91" text-anchor="middle" font-size="12" class="t-green">A4..A6, k=5</text>
<rect x="55" y="128" width="50" height="26" rx="6" class="s-gray f-gray"/><text x="80" y="146" text-anchor="middle" font-size="12" fill="currentColor">A1</text>
<rect x="180" y="128" width="80" height="26" rx="6" class="s-blue f-blue"/><text x="220" y="146" text-anchor="middle" font-size="12" class="t-blue">A2A3</text>
<rect x="305" y="128" width="90" height="26" rx="6" class="s-green f-green"/><text x="350" y="146" text-anchor="middle" font-size="12" class="t-green">A4A5</text>
<rect x="455" y="128" width="50" height="26" rx="6" class="s-gray f-gray"/><text x="480" y="146" text-anchor="middle" font-size="12" fill="currentColor">A6</text>
<g font-size="12" text-anchor="middle" fill="currentColor"><text x="185" y="200">A2</text><text x="255" y="200">A3</text><text x="315" y="200">A4</text><text x="385" y="200">A5</text></g>
</svg>

<div class="tool"><p class="tt">Matrix-chain table calculator <span>enter the dimension array p0 p1 ... pn (2 to 9 matrices); shows m, s, every candidate for each cell and the optimal order</span></p>
<div class="row"><label>p = <input data-x="p" value="30 35 15 5 10 20 25" style="width:260px"></label> <button class="btn p" data-x="go">Solve</button> <button class="btn" data-x="rnd">Random chain</button></div>
<div class="out" data-x="out"></div>
<div class="out" data-x="work"></div>
</div>

<div class="box tip"><p class="t">Exam tip: presenting a matrix-chain answer</p>
<ol><li>Write the dimension array p and the recurrence.</li>
<li>Fill m diagonal by diagonal, showing every candidate $k$ for each cell (examiners give marks for the working).</li>
<li>Fill the s table alongside.</li>
<li>Rebuild the parenthesization from s, top-down.</li>
<li>State the minimum cost and the complexity $O(n^3)$ time, $O(n^2)$ space.</li></ol></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Using $p_i p_k p_j$ instead of $p_{i-1} p_k p_j$. Matrix $A_i$ has $p_{i-1}$ rows, so the left factor is $p_{i-1}$.</li>
<li>Filling row by row from the top. $m[1][3]$ needs $m[2][3]$, which is below it; fill by chain length (diagonals).</li>
<li>Forgetting to add $m[i][k] + m[k+1][j]$ and writing only the last product.</li>
<li>Thinking the greedy rule "do the cheapest product first" works. In the Weiss chain the cheapest first product is CD (6,000), which happens to be right there, but such rules fail in general; Weiss notes no obvious greedy strategy works.</li>
<li>Reporting the number of matrices $n$ as the length of p. If p has 7 numbers, there are 6 matrices.</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Cost of multiplying a $p \times q$ by a $q \times r$ matrix</div><div class="bk">$pqr$ scalar multiplications, result $p \times r$.</div></div>
<div class="flip"><div class="fr">Recurrence for m[i][j]</div><div class="bk">$\min_{i\le k<j} \{m[i][k] + m[k+1][j] + p_{i-1}p_kp_j\}$, with $m[i][i] = 0$.</div></div>
<div class="flip"><div class="fr">What does s[i][j] store?</div><div class="bk">The split point $k$ giving the minimum; used to print the parenthesization.</div></div>
<div class="flip"><div class="fr">Number of parenthesizations of n matrices</div><div class="bk">Catalan number $C_{n-1}$: 1, 1, 2, 5, 14, 42, ... (exponential).</div></div>
<div class="flip"><div class="fr">Filling order</div><div class="bk">By chain length L = 2, 3, ..., n (diagonals of the upper triangle).</div></div>
<div class="flip"><div class="fr">Complexity</div><div class="bk">$O(n^3)$ time, $O(n^2)$ space; naive recursion exponential.</div></div>
<div class="flip"><div class="fr">Weiss chain 50x10, 10x40, 40x30, 30x5</div><div class="bk">Best 10,500 = (A(B(CD))); worst 87,500.</div></div>
<div class="flip"><div class="fr">CLRS chain 30,35,15,5,10,20,25</div><div class="bk">15,125 = ((A1(A2A3))((A4A5)A6)).</div></div>
</div>
`,
  quiz: [
    {q: "How many scalar multiplications are needed to multiply a 10 x 20 matrix by a 20 x 5 matrix?", o: ["200", "1000", "350", "4000"], a: 1, w: "p.q.r = 10 x 20 x 5 = 1000; the result is 10 x 5."},
    {q: "If the dimension array is p = [30, 35, 15, 5, 10, 20, 25], how many matrices are in the chain?", o: ["5", "6", "7", "8"], a: 1, w: "n + 1 numbers describe n matrices: A_i is p(i-1) x p(i)."},
    {q: "In m[i][j] = min{ m[i][k] + m[k+1][j] + X }, X equals:", o: ["p(i) p(k) p(j)", "p(i-1) p(k) p(j)", "p(i-1) p(k-1) p(j)", "p(k) p(k+1)"], a: 1, w: "The left product is p(i-1) x p(k) and the right product is p(k) x p(j); multiplying them costs p(i-1) p(k) p(j)."},
    {q: "Number of ways to parenthesize a chain of 5 matrices:", o: ["5", "10", "14", "42"], a: 2, w: "Catalan numbers 1, 1, 2, 5, 14: P(5) = 14."},
    {q: "For A 10x20, B 20x30, C 30x40, the optimal cost is:", o: ["18,000", "24,000", "32,000", "6,000"], a: 0, w: "(AB)C = 6,000 + 12,000 = 18,000; A(BC) = 24,000 + 8,000 = 32,000."},
    {q: "Time complexity of the DP matrix-chain algorithm for n matrices:", o: ["O(n^2)", "O(n^3)", "O(2^n)", "O(n log n)"], a: 1, w: "Three nested loops over chain length, start index and split point."},
    {q: "Why must the m table be filled by increasing chain length?", o: ["To save memory", "Because m[i][j] uses only entries of shorter chains, which must already be computed", "Because the s table needs it", "It does not matter"], a: 1, w: "m[i][k] and m[k+1][j] are shorter chains; a row-by-row top-down fill would use values not yet computed."},
    {q: "For the Weiss chain 50x10, 10x40, 40x30, 30x5, the minimum cost is:", o: ["10,500", "16,000", "34,500", "87,500"], a: 0, w: "(A(B(CD))) = 6,000 + 2,000 + 2,500 = 10,500."},
    {q: "If s[1][6] = 3, s[1][3] = 1 and s[4][6] = 5, the optimal order is:", o: ["((A1A2)A3)((A4A5)A6)", "((A1(A2A3))((A4A5)A6))", "(A1(A2(A3(A4(A5A6)))))", "((A1(A2A3))(A4(A5A6)))"], a: 1, w: "Split after A3; A1..A3 splits after A1 giving A1(A2A3); A4..A6 splits after A5 giving (A4A5)A6."},
    {q: "For p = [5, 4, 6, 2, 7], m[1][4] =", o: ["104", "158", "244", "414"], a: 1, w: "Candidates 244 (k=1), 414 (k=2), 158 (k=3); minimum 158."},
    {q: "Which property guarantees that both sub-chains of an optimal split are themselves optimal?", o: ["Overlapping subproblems", "Optimal substructure", "Greedy choice", "Associativity of addition"], a: 1, w: "If a sub-chain were not computed optimally we could replace it and lower the total cost: optimal substructure."},
    {q: "Space used by the m and s tables:", o: ["O(n)", "O(n^2)", "O(n^3)", "O(1)"], a: 1, w: "Two n x n tables (only the upper triangles are used)."},
    {q: "Spot the error: 'Matrix multiplication is commutative, so we may reorder A, B, C to reduce cost.'", o: ["Correct", "It is associative, not commutative; only the parenthesization may change", "It is neither associative nor commutative", "It is commutative only for square matrices, so it is correct"], a: 1, w: "AB generally differs from BA (and may not even be defined); we may only regroup, not reorder."},
    {q: "In the 6-matrix CLRS example, m[2][5] = 7,125 with s[2][5] = 3. Which split does this mean?", o: ["(A2)(A3A4A5)", "(A2A3)(A4A5)", "(A2A3A4)(A5)", "(A2A4)(A3A5)"], a: 1, w: "k = 3 means (A2..A3)(A4..A5)."},
    {q: "The number of (i, j, k) combinations examined for n = 4 matrices is:", o: ["4", "6", "10", "24"], a: 2, w: "(n^3 - n)/6 = (64 - 4)/6 = 10: three cells of L=2 (1 each), two of L=3 (2 each), one of L=4 (3)."}
  ],
  exam: [
    {q: "Find the optimal parenthesization of a matrix chain product whose sequence of dimensions is (40, 20, 30, 10, 30). Show the m and s tables. (10 marks)", m: 10, ans: String.raw`<p>Four matrices: A1 40x20, A2 20x30, A3 30x10, A4 10x30.</p>
<p><b>L = 2:</b> m12 = 40.20.30 = 24,000; m23 = 20.30.10 = 6,000; m34 = 30.10.30 = 9,000.</p>
<p><b>L = 3:</b> m13: k=1: 0 + 6,000 + 40.20.10 = 14,000; k=2: 24,000 + 0 + 40.30.10 = 36,000. So 14,000 (s=1).<br>m24: k=2: 0 + 9,000 + 20.30.30 = 27,000; k=3: 6,000 + 0 + 20.10.30 = 12,000. So 12,000 (s=3).</p>
<p><b>L = 4:</b> m14: k=1: 0 + 12,000 + 40.20.30 = 36,000; k=2: 24,000 + 9,000 + 40.30.30 = 69,000; k=3: 14,000 + 0 + 40.10.30 = 26,000. So <b>26,000</b> (s=3).</p>
<div class="tw"><table><tr><th>m</th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td>0</td><td>24000</td><td>14000</td><td class="p">26000</td></tr><tr><th>2</th><td></td><td>0</td><td>6000</td><td>12000</td></tr><tr><th>3</th><td></td><td></td><td>0</td><td>9000</td></tr><tr><th>4</th><td></td><td></td><td></td><td>0</td></tr></table></div>
<div class="tw"><table><tr><th>s</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td>1</td><td>1</td><td>3</td></tr><tr><th>2</th><td></td><td>2</td><td>3</td></tr><tr><th>3</th><td></td><td></td><td>3</td></tr></table></div>
<p>Rebuild: s14 = 3: (A1A2A3)A4; s13 = 1: A1(A2A3). <b>Order ((A1(A2A3))A4), 26,000 multiplications.</b></p>
<p>Marking: recurrence 2, L=2 row 1, L=3 row 2, L=4 cell 2, s table and order 2, complexity 1.</p>`},
    {q: "Explain the matrix-chain multiplication problem. Derive the dynamic programming recurrence and write the algorithm. Analyse its time and space complexity. (10 marks)", m: 10, ans: String.raw`<p><b>Problem (2):</b> given $A_1, \dots, A_n$ with $A_i$ of size $p_{i-1}\times p_i$, find the parenthesization of $A_1A_2\cdots A_n$ that minimises the number of scalar multiplications (multiplying $p\times q$ by $q\times r$ costs $pqr$). The number of parenthesizations is the Catalan number $C_{n-1}$, exponential, so brute force is impractical.</p>
<p><b>Recurrence (3):</b> the last multiplication splits the chain after some $k$: $(A_i..A_k)(A_{k+1}..A_j)$. By optimal substructure both parts are computed optimally, so
$m[i][j] = 0$ if $i = j$, else $\min_{i\le k<j}\{m[i][k] + m[k+1][j] + p_{i-1}p_kp_j\}$; record the best $k$ in $s[i][j]$.</p>
<p><b>Algorithm (3):</b> set m[i][i] = 0; for L = 2..n, for i = 1..n-L+1, j = i+L-1, m[i][j] = infinity, for k = i..j-1 compute the cost and keep the minimum and its k. Print the order recursively: PRINT(i, j) = "A_i" if i = j, else "(" PRINT(i, s[i][j]) PRINT(s[i][j]+1, j) ")".</p>
<p><b>Complexity (2):</b> $\sum_{L}(n-L+1)(L-1) = (n^3-n)/6$ iterations, $O(n^3)$ time; $O(n^2)$ space for m and s.</p>`},
    {q: "Matrices A, B, C, D have dimensions 50x10, 10x40, 40x30 and 30x5. (a) List all possible parenthesizations and their costs. (b) Verify the best one using the DP table. (10 marks)", m: 10, ans: String.raw`<p>(a) Five orders (5 marks):</p>
<ul><li>(A((BC)D)) = 12,000 + 1,500 + 2,500 = 16,000</li><li>(A(B(CD))) = 6,000 + 2,000 + 2,500 = <b>10,500</b></li><li>((AB)(CD)) = 20,000 + 6,000 + 10,000 = 36,000</li><li>(((AB)C)D) = 20,000 + 60,000 + 7,500 = 87,500</li><li>((A(BC))D) = 12,000 + 15,000 + 7,500 = 34,500</li></ul>
<p>(b) DP (5 marks): m12 = 20,000, m23 = 12,000, m34 = 6,000; m13 = min(27,000, 80,000) = 27,000 (s=1); m24 = min(8,000, 13,500) = 8,000 (s=2); m14 = min(10,500, 36,000, 34,500) = 10,500 (s=1). From s: A(B(CD)). Both methods agree: 10,500.</p>`},
    {q: "Show that the number of parenthesizations P(n) of n matrices satisfies P(n) = sum over k of P(k)P(n-k). Compute P(n) for n = 1 to 6 and explain why exhaustive search is impractical. (5 marks)", m: 5, ans: String.raw`<p>The outermost (last) multiplication splits the product into $(A_1\cdots A_k)(A_{k+1}\cdots A_n)$ for some $k = 1..n-1$. The left part can be parenthesized in $P(k)$ ways and the right in $P(n-k)$ ways, independently, so $P(n) = \sum_{k=1}^{n-1} P(k)P(n-k)$ with $P(1) = 1$.</p>
<p>P(1) = 1, P(2) = 1, P(3) = 1.1 + 1.1 = 2, P(4) = 1.2 + 1.1 + 2.1 = 5, P(5) = 5 + 2 + 2 + 5 = 14, P(6) = 14 + 5 + 4 + 5 + 14 = 42.</p>
<p>These are Catalan numbers, growing as $\Theta(4^n/n^{3/2})$; for 20 matrices there are over 1.7 billion orders, so we use DP ($O(n^3)$).</p>`},
    {q: "For the dimension sequence (10, 20, 30, 40, 30), find the minimum number of scalar multiplications and the optimal order. Show all candidate values. (10 marks)", m: 10, ans: String.raw`<p>A1 10x20, A2 20x30, A3 30x40, A4 40x30.</p>
<p>L=2: m12 = 6,000; m23 = 24,000; m34 = 36,000.</p>
<p>L=3: m13 = min(0 + 24,000 + 10.20.40 = 32,000; 6,000 + 0 + 10.30.40 = 18,000) = 18,000 (s=2). m24 = min(0 + 36,000 + 20.30.30 = 54,000; 24,000 + 0 + 20.40.30 = 48,000) = 48,000 (s=3).</p>
<p>L=4: m14 = min(k=1: 0 + 48,000 + 10.20.30 = 54,000; k=2: 6,000 + 36,000 + 10.30.30 = 51,000; k=3: 18,000 + 0 + 10.40.30 = 30,000) = <b>30,000</b> (s=3).</p>
<p>Order: s14 = 3, s13 = 2: <b>(((A1A2)A3)A4)</b>, 30,000 multiplications.</p>`},
    {q: "Given the s table s[1][5] = 2, s[1][2] = 1, s[3][5] = 4, s[3][4] = 3, write the optimal parenthesization of A1..A5 and the recursive procedure used to print it. (5 marks)", m: 5, ans: String.raw`<p>s[1][5] = 2: (A1A2)(A3A4A5). s[1][2] = 1: (A1A2). s[3][5] = 4: (A3A4)A5. s[3][4] = 3: (A3A4).</p>
<p><b>Order: ((A1A2)((A3A4)A5)).</b></p>
<pre><code>void print_parens(int i, int j) {
    if (i == j) printf("A%d", i);
    else {
        printf("(");
        print_parens(i, s[i][j]);
        print_parens(s[i][j] + 1, j);
        printf(")");
    }
}</code></pre>
<p>It visits each split once: $O(n)$.</p>`}
  ],
  init: function (root) {
    var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
    function fmt(v) { return String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
    function solve() {
      var p = q('p').value.split(/[\s,]+/).filter(function (t) { return t !== ''; }).map(Number);
      if (p.length < 3 || p.length > 10 || p.some(function (v) { return !(v > 0) || Math.floor(v) !== v || v > 9999; })) {
        q('out').innerHTML = 'Enter 3 to 10 positive whole numbers (2 to 9 matrices), each up to 9999.'; q('work').innerHTML = ''; return;
      }
      var n = p.length - 1, m = [], s = [], i, j, k, L, work = [];
      for (i = 0; i <= n; i++) { m.push([]); s.push([]); for (j = 0; j <= n; j++) { m[i].push(0); s[i].push(0); } }
      for (L = 2; L <= n; L++) for (i = 1; i <= n - L + 1; i++) {
        j = i + L - 1; m[i][j] = Infinity; var cand = [];
        for (k = i; k < j; k++) {
          var c = m[i][k] + m[k + 1][j] + p[i - 1] * p[k] * p[j];
          cand.push('k=' + k + ': ' + fmt(m[i][k]) + ' + ' + fmt(m[k + 1][j]) + ' + ' + p[i - 1] + '.' + p[k] + '.' + p[j] + ' = ' + fmt(c));
          if (c < m[i][j]) { m[i][j] = c; s[i][j] = k; }
        }
        work.push('<li>m[' + i + '][' + j + '] (L=' + L + '): ' + cand.join('; ') + ' &rarr; <b>' + fmt(m[i][j]) + '</b>, s=' + s[i][j] + '</li>');
      }
      function par(a, b) { return a === b ? 'A' + a : '(' + par(a, s[a][b]) + par(s[a][b] + 1, b) + ')'; }
      var h = '<p>' + n + ' matrices: ';
      for (i = 1; i <= n; i++) h += 'A' + i + ' ' + p[i - 1] + 'x' + p[i] + (i < n ? ', ' : '');
      h += '</p><div class="tw"><table><tr><th>m</th>';
      for (j = 1; j <= n; j++) h += '<th>' + j + '</th>';
      h += '</tr>';
      for (i = 1; i <= n; i++) {
        h += '<tr><th>' + i + '</th>';
        for (j = 1; j <= n; j++) h += j < i ? '<td></td>' : '<td' + (i === 1 && j === n ? ' class="p"' : (j === i ? ' class="g"' : '')) + '>' + fmt(m[i][j]) + '</td>';
        h += '</tr>';
      }
      h += '</table></div>';
      if (n > 1) {
        h += '<div class="tw"><table><tr><th>s</th>';
        for (j = 2; j <= n; j++) h += '<th>' + j + '</th>';
        h += '</tr>';
        for (i = 1; i < n; i++) {
          h += '<tr><th>' + i + '</th>';
          for (j = 2; j <= n; j++) h += j <= i ? '<td></td>' : '<td>' + s[i][j] + '</td>';
          h += '</tr>';
        }
        h += '</table></div>';
      }
      h += '<p>Minimum cost m[1][' + n + '] = <b>' + fmt(m[1][n]) + '</b>. Optimal order: <b>' + par(1, n) + '</b></p>';
      q('out').innerHTML = h;
      q('work').innerHTML = work.length ? '<p>Working, cell by cell:</p><ol>' + work.join('') + '</ol>' : '';
    }
    q('go').addEventListener('click', solve);
    q('rnd').addEventListener('click', function () {
      var n = 3 + Math.floor(Math.random() * 3), a = [];
      for (var t = 0; t <= n; t++) a.push(5 * (1 + Math.floor(Math.random() * 10)));
      q('p').value = a.join(' '); solve();
    });
    solve();
  }
});

COURSE.lessons.push({
  id: 'm5-4',
  mod: 5,
  title: 'Randomized algorithms and skip lists',
  min: 40,
  hy: true,
  html: String.raw`
<p class="lead">A randomized algorithm lets a <b>coin flip</b> make some of its decisions. The syllabus example is the <b>skip list</b>: a sorted linked list with extra "express lanes" whose heights are chosen at random. It supports search, insert and delete in <b>expected $O(\log n)$ time</b>, like a balanced BST, but with far simpler code.</p>

<h2>1. Randomized algorithms</h2>
<div class="box def"><p class="t">Definition</p>
<p>A <b>randomized algorithm</b> uses a random-number generator during execution, so for the <b>same input</b> its behaviour (running time, and sometimes the output) can differ from run to run. We analyse the <b>expected</b> running time, averaged over the algorithm's own random choices.</p></div>

<div class="cards">
<div class="card2 teal"><b>Las Vegas</b>Always correct; only the running time is random. Examples: randomized quick sort (random pivot), skip list operations, random hashing.</div>
<div class="card2 amber"><b>Monte Carlo</b>Running time bounded; the answer may be wrong with a small probability that can be pushed down by repeating. Example: randomized primality testing (Weiss section 10.4.3).</div>
</div>

<div class="box tip"><p class="t">Expected time is not average-case time</p>
<p><b>Average-case</b> time averages over a probability distribution of <b>inputs</b> (we must assume inputs are random, which may be false: sorted inputs are common). <b>Expected</b> time of a randomized algorithm averages over the algorithm's <b>coin flips</b> and holds for <b>every</b> input. Randomized quick sort takes expected $O(n \log n)$ even on sorted data; no input is always bad, only some sequences of coin flips are, and those are rare.</p></div>

<p>Computers generate <b>pseudo-random</b> numbers (deterministic sequences that look random, e.g. the C function <code>rand()</code> or the C++ <code>mt19937</code> generator used in Weiss). For algorithms this is good enough.</p>

<h2>2. From a linked list to a skip list</h2>
<p>Searching a sorted linked list of $n$ nodes is $O(n)$, because we can only step one node at a time. Weiss shows the idea of adding extra links:</p>
<div class="tw"><table>
<tr><th class="l">Extra links</th><th>Nodes examined in a search (worst case)</th></tr>
<tr><td class="l">none (plain sorted list)</td><td>$n$</td></tr>
<tr><td class="l">every 2nd node also links 2 ahead</td><td>$\lceil n/2 \rceil + 1$</td></tr>
<tr><td class="l">every 4th node also links 4 ahead</td><td>$\lceil n/4 \rceil + 2$</td></tr>
<tr><td class="l">every $2^i$-th node links $2^i$ ahead, for all $i$</td><td class="g">$\lceil \log_2 n \rceil$: like binary search</td></tr>
</table></div>
<p>The last structure has only twice as many links as a plain list and searches in $O(\log n)$, but it is <b>too rigid</b>: one insertion would force many nodes to change level. The fix is to keep only the proportions (about half the nodes have level $\ge 2$, a quarter have level $\ge 3$, ...) and choose each new node's level <b>at random</b>.</p>

<div class="box def"><p class="t">Definition: skip list (Pugh, 1990)</p>
<ul>
<li>A collection of sorted linked lists $L_1, L_2, \dots, L_h$. $L_1$ (bottom) holds <b>all</b> keys; each higher list holds a subset of the list below.</li>
<li>A node of <b>level $k$</b> has $k$ forward pointers; its $i$-th pointer goes to the next node of level $\ge i$.</li>
<li>A <b>header</b> node with the maximum number of levels starts every list; the lists end in NIL (or a sentinel with key $+\infty$).</li>
<li>The level of a new node is decided by <b>coin flips</b>: start at level 1 and keep flipping; each head adds one level, the first tail stops. So $P(\text{level} = k) = \frac{1}{2^k}$ and $P(\text{level} \ge k) = \frac{1}{2^{k-1}}$. (Weiss words it as "flip until a head; the number of flips is the level"; the distribution is the same.)</li>
</ul></div>

<svg class="fig" viewBox="0 0 700 214" role="img" aria-label="Skip list with 10 keys and 4 levels; search path for 23 highlighted">
<text x="8" y="142" font-size="11" class="t-mute">L1</text>
<text x="8" y="106" font-size="11" class="t-mute">L2</text>
<text x="8" y="70" font-size="11" class="t-mute">L3</text>
<text x="8" y="34" font-size="11" class="t-mute">L4</text>
<line x1="56" y1="138" x2="77" y2="138" stroke="currentColor" stroke-width="1.3"/><path d="M79 138 l-6 -4 v8 z" fill="currentColor"/>
<line x1="111" y1="138" x2="132" y2="138" stroke="currentColor" stroke-width="1.3"/><path d="M134 138 l-6 -4 v8 z" fill="currentColor"/>
<line x1="166" y1="138" x2="187" y2="138" stroke="currentColor" stroke-width="1.3"/><path d="M189 138 l-6 -4 v8 z" fill="currentColor"/>
<line x1="221" y1="138" x2="242" y2="138" stroke="currentColor" stroke-width="1.3"/><path d="M244 138 l-6 -4 v8 z" fill="currentColor"/>
<line x1="276" y1="138" x2="297" y2="138" stroke="currentColor" stroke-width="1.3"/><path d="M299 138 l-6 -4 v8 z" fill="currentColor"/>
<line x1="331" y1="138" x2="352" y2="138" stroke="currentColor" stroke-width="1.3"/><path d="M354 138 l-6 -4 v8 z" fill="currentColor"/>
<line x1="386" y1="138" x2="407" y2="138" stroke="currentColor" stroke-width="1.3"/><path d="M409 138 l-6 -4 v8 z" fill="currentColor"/>
<line x1="441" y1="138" x2="462" y2="138" stroke="currentColor" stroke-width="1.3"/><path d="M464 138 l-6 -4 v8 z" fill="currentColor"/>
<line x1="496" y1="138" x2="517" y2="138" stroke="currentColor" stroke-width="1.3"/><path d="M519 138 l-6 -4 v8 z" fill="currentColor"/>
<line x1="551" y1="138" x2="572" y2="138" stroke="currentColor" stroke-width="1.3"/><path d="M574 138 l-6 -4 v8 z" fill="currentColor"/>
<line x1="606" y1="138" x2="627" y2="138" stroke="currentColor" stroke-width="1.3"/><path d="M629 138 l-6 -4 v8 z" fill="currentColor"/>
<line x1="56" y1="102" x2="132" y2="102" stroke="currentColor" stroke-width="1.3"/><path d="M134 102 l-6 -4 v8 z" fill="currentColor"/>
<line x1="166" y1="102" x2="242" y2="102" stroke="currentColor" stroke-width="1.3"/><path d="M244 102 l-6 -4 v8 z" fill="currentColor"/>
<line x1="276" y1="102" x2="352" y2="102" stroke="currentColor" stroke-width="1.3"/><path d="M354 102 l-6 -4 v8 z" fill="currentColor"/>
<line x1="386" y1="102" x2="462" y2="102" stroke="currentColor" stroke-width="1.3"/><path d="M464 102 l-6 -4 v8 z" fill="currentColor"/>
<line x1="496" y1="102" x2="572" y2="102" stroke="currentColor" stroke-width="1.3"/><path d="M574 102 l-6 -4 v8 z" fill="currentColor"/>
<line x1="606" y1="102" x2="627" y2="102" stroke="currentColor" stroke-width="1.3"/><path d="M629 102 l-6 -4 v8 z" fill="currentColor"/>
<line x1="56" y1="66" x2="242" y2="66" stroke="currentColor" stroke-width="1.3"/><path d="M244 66 l-6 -4 v8 z" fill="currentColor"/>
<line x1="276" y1="66" x2="462" y2="66" stroke="currentColor" stroke-width="1.3"/><path d="M464 66 l-6 -4 v8 z" fill="currentColor"/>
<line x1="496" y1="66" x2="627" y2="66" stroke="currentColor" stroke-width="1.3"/><path d="M629 66 l-6 -4 v8 z" fill="currentColor"/>
<line x1="56" y1="30" x2="462" y2="30" stroke="currentColor" stroke-width="1.3"/><path d="M464 30 l-6 -4 v8 z" fill="currentColor"/>
<line x1="496" y1="30" x2="627" y2="30" stroke="currentColor" stroke-width="1.3"/><path d="M629 30 l-6 -4 v8 z" fill="currentColor"/>
<rect x="24" y="126" width="32" height="24" rx="4" class="s-acc f-acc" stroke-width="1.5"/>
<rect x="24" y="90" width="32" height="24" rx="4" class="s-acc f-acc" stroke-width="1.5"/>
<rect x="24" y="54" width="32" height="24" rx="4" class="s-acc f-acc" stroke-width="1.5"/>
<rect x="24" y="18" width="32" height="24" rx="4" class="s-acc f-acc" stroke-width="1.5"/>
<text x="40" y="172" text-anchor="middle" font-size="12" class="t-amber">H</text>
<rect x="79" y="126" width="32" height="24" rx="4" class="s-blue f-blue" stroke-width="1.5"/>
<text x="95" y="172" text-anchor="middle" font-size="12" fill="currentColor">2</text>
<rect x="134" y="126" width="32" height="24" rx="4" class="s-blue f-blue" stroke-width="1.5"/>
<rect x="134" y="90" width="32" height="24" rx="4" class="s-blue f-blue" stroke-width="1.5"/>
<text x="150" y="172" text-anchor="middle" font-size="12" fill="currentColor">8</text>
<rect x="189" y="126" width="32" height="24" rx="4" class="s-blue f-blue" stroke-width="1.5"/>
<text x="205" y="172" text-anchor="middle" font-size="12" fill="currentColor">10</text>
<rect x="244" y="126" width="32" height="24" rx="4" class="s-blue f-blue" stroke-width="1.5"/>
<rect x="244" y="90" width="32" height="24" rx="4" class="s-blue f-blue" stroke-width="1.5"/>
<rect x="244" y="54" width="32" height="24" rx="4" class="s-blue f-blue" stroke-width="1.5"/>
<text x="260" y="172" text-anchor="middle" font-size="12" fill="currentColor">11</text>
<rect x="299" y="126" width="32" height="24" rx="4" class="s-blue f-blue" stroke-width="1.5"/>
<text x="315" y="172" text-anchor="middle" font-size="12" fill="currentColor">13</text>
<rect x="354" y="126" width="32" height="24" rx="4" class="s-blue f-blue" stroke-width="1.5"/>
<rect x="354" y="90" width="32" height="24" rx="4" class="s-blue f-blue" stroke-width="1.5"/>
<text x="370" y="172" text-anchor="middle" font-size="12" fill="currentColor">19</text>
<rect x="409" y="126" width="32" height="24" rx="4" class="s-blue f-blue" stroke-width="1.5"/>
<text x="425" y="172" text-anchor="middle" font-size="12" fill="currentColor">20</text>
<rect x="464" y="126" width="32" height="24" rx="4" class="s-amber f-amber" stroke-width="1.5"/>
<rect x="464" y="90" width="32" height="24" rx="4" class="s-amber f-amber" stroke-width="1.5"/>
<rect x="464" y="54" width="32" height="24" rx="4" class="s-amber f-amber" stroke-width="1.5"/>
<rect x="464" y="18" width="32" height="24" rx="4" class="s-amber f-amber" stroke-width="1.5"/>
<text x="480" y="172" text-anchor="middle" font-size="12" class="t-amber">22</text>
<rect x="519" y="126" width="32" height="24" rx="4" class="s-green f-green" stroke-width="1.5"/>
<text x="535" y="172" text-anchor="middle" font-size="12" class="t-green">23</text>
<rect x="574" y="126" width="32" height="24" rx="4" class="s-blue f-blue" stroke-width="1.5"/>
<rect x="574" y="90" width="32" height="24" rx="4" class="s-blue f-blue" stroke-width="1.5"/>
<text x="590" y="172" text-anchor="middle" font-size="12" fill="currentColor">29</text>
<rect x="629" y="126" width="32" height="24" rx="4" class="s-gray f-gray" stroke-width="1.5"/>
<rect x="629" y="90" width="32" height="24" rx="4" class="s-gray f-gray" stroke-width="1.5"/>
<rect x="629" y="54" width="32" height="24" rx="4" class="s-gray f-gray" stroke-width="1.5"/>
<rect x="629" y="18" width="32" height="24" rx="4" class="s-gray f-gray" stroke-width="1.5"/>
<text x="645" y="172" text-anchor="middle" font-size="12" fill="currentColor">NIL</text>
<polyline points="40,13 480,13 480,121 535,121" fill="none" class="s-red" stroke-width="2.5" stroke-dasharray="6 3"/>
</svg>
<p>Our running example: keys 2, 8, 10, 11, 13, 19, 20, 22, 23, 29 with levels 1, 2, 1, 3, 1, 2, 1, 4, 1, 2. The dashed red line is the search path for 23: along L4 from the header to 22, then straight down to L1, then one step to 23 (green).</p>

<h2>3. Searching</h2>
<div class="box formula"><p class="t">Search algorithm</p>
<p>Start at the <b>top level of the header</b>. On each level, move right while the next key is <b>less than</b> the search key. When the next key is larger (or NIL), <b>drop down</b> one level. When you drop below level 1, the next node on level 1 either holds the key or the key is absent.</p></div>
<pre><code>#define MAXLEVEL 16
struct node { int key; int level; struct node *next[MAXLEVEL + 1]; };

struct node *search(struct node *header, int top, int key) {
    struct node *x = header;
    int i;
    for (i = top; i &gt;= 1; i--)                     /* from top level down   */
        while (x-&gt;next[i] != NULL &amp;&amp; x-&gt;next[i]-&gt;key &lt; key)
            x = x-&gt;next[i];                         /* move right            */
    x = x-&gt;next[1];                                 /* candidate on level 1  */
    return (x != NULL &amp;&amp; x-&gt;key == key) ? x : NULL;
}</code></pre>

<div class="wex"><p class="lab">Worked example 1 (successful searches)</p>
<p class="q">In the skip list above, trace the search for 23 and for 13. Count the key comparisons.</p>
<p class="sol">Solution</p>
<ol>
<li>Search 23. L4 at header: next is 22 &lt; 23, move to 22. Next on L4 is NIL: drop to L3. L3 at 22: next NIL, drop. L2 at 22: next 29 &gt; 23, drop. L1 at 22: next 23, not less than 23, stop. Candidate = 23 = key: found.</li>
<li>Comparisons with keys: 22, 29, 23 (plus NIL checks). Nodes visited: header, 22, 23.</li>
<li>Search 13. L4 at header: next 22 &gt; 13, drop. L3: next 11 &lt; 13, move to 11; next 22 &gt; 13, drop. L2 at 11: next 19 &gt; 13, drop. L1 at 11: next 13, stop. Candidate 13 = key: found.</li>
<li>Comparisons: 22, 11, 22, 19, 13 = 5. A plain list would compare 2, 8, 10, 11, 13 (also 5 here; the gain grows with $n$).</li>
</ol>
<p class="ans">Answer: 23 is found via header, 22, 23; 13 via header, 11, 13.</p></div>

<svg class="fig" viewBox="0 0 700 214" role="img" aria-label="Search path for 13">
<text x="8" y="142" font-size="11" class="t-mute">L1</text>
<text x="8" y="106" font-size="11" class="t-mute">L2</text>
<text x="8" y="70" font-size="11" class="t-mute">L3</text>
<text x="8" y="34" font-size="11" class="t-mute">L4</text>
<line x1="56" y1="138" x2="77" y2="138" stroke="currentColor" stroke-width="1.3"/><path d="M79 138 l-6 -4 v8 z" fill="currentColor"/>
<line x1="111" y1="138" x2="132" y2="138" stroke="currentColor" stroke-width="1.3"/><path d="M134 138 l-6 -4 v8 z" fill="currentColor"/>
<line x1="166" y1="138" x2="187" y2="138" stroke="currentColor" stroke-width="1.3"/><path d="M189 138 l-6 -4 v8 z" fill="currentColor"/>
<line x1="221" y1="138" x2="242" y2="138" stroke="currentColor" stroke-width="1.3"/><path d="M244 138 l-6 -4 v8 z" fill="currentColor"/>
<line x1="276" y1="138" x2="297" y2="138" stroke="currentColor" stroke-width="1.3"/><path d="M299 138 l-6 -4 v8 z" fill="currentColor"/>
<line x1="331" y1="138" x2="352" y2="138" stroke="currentColor" stroke-width="1.3"/><path d="M354 138 l-6 -4 v8 z" fill="currentColor"/>
<line x1="386" y1="138" x2="407" y2="138" stroke="currentColor" stroke-width="1.3"/><path d="M409 138 l-6 -4 v8 z" fill="currentColor"/>
<line x1="441" y1="138" x2="462" y2="138" stroke="currentColor" stroke-width="1.3"/><path d="M464 138 l-6 -4 v8 z" fill="currentColor"/>
<line x1="496" y1="138" x2="517" y2="138" stroke="currentColor" stroke-width="1.3"/><path d="M519 138 l-6 -4 v8 z" fill="currentColor"/>
<line x1="551" y1="138" x2="572" y2="138" stroke="currentColor" stroke-width="1.3"/><path d="M574 138 l-6 -4 v8 z" fill="currentColor"/>
<line x1="606" y1="138" x2="627" y2="138" stroke="currentColor" stroke-width="1.3"/><path d="M629 138 l-6 -4 v8 z" fill="currentColor"/>
<line x1="56" y1="102" x2="132" y2="102" stroke="currentColor" stroke-width="1.3"/><path d="M134 102 l-6 -4 v8 z" fill="currentColor"/>
<line x1="166" y1="102" x2="242" y2="102" stroke="currentColor" stroke-width="1.3"/><path d="M244 102 l-6 -4 v8 z" fill="currentColor"/>
<line x1="276" y1="102" x2="352" y2="102" stroke="currentColor" stroke-width="1.3"/><path d="M354 102 l-6 -4 v8 z" fill="currentColor"/>
<line x1="386" y1="102" x2="462" y2="102" stroke="currentColor" stroke-width="1.3"/><path d="M464 102 l-6 -4 v8 z" fill="currentColor"/>
<line x1="496" y1="102" x2="572" y2="102" stroke="currentColor" stroke-width="1.3"/><path d="M574 102 l-6 -4 v8 z" fill="currentColor"/>
<line x1="606" y1="102" x2="627" y2="102" stroke="currentColor" stroke-width="1.3"/><path d="M629 102 l-6 -4 v8 z" fill="currentColor"/>
<line x1="56" y1="66" x2="242" y2="66" stroke="currentColor" stroke-width="1.3"/><path d="M244 66 l-6 -4 v8 z" fill="currentColor"/>
<line x1="276" y1="66" x2="462" y2="66" stroke="currentColor" stroke-width="1.3"/><path d="M464 66 l-6 -4 v8 z" fill="currentColor"/>
<line x1="496" y1="66" x2="627" y2="66" stroke="currentColor" stroke-width="1.3"/><path d="M629 66 l-6 -4 v8 z" fill="currentColor"/>
<line x1="56" y1="30" x2="462" y2="30" stroke="currentColor" stroke-width="1.3"/><path d="M464 30 l-6 -4 v8 z" fill="currentColor"/>
<line x1="496" y1="30" x2="627" y2="30" stroke="currentColor" stroke-width="1.3"/><path d="M629 30 l-6 -4 v8 z" fill="currentColor"/>
<rect x="24" y="126" width="32" height="24" rx="4" class="s-acc f-acc" stroke-width="1.5"/>
<rect x="24" y="90" width="32" height="24" rx="4" class="s-acc f-acc" stroke-width="1.5"/>
<rect x="24" y="54" width="32" height="24" rx="4" class="s-acc f-acc" stroke-width="1.5"/>
<rect x="24" y="18" width="32" height="24" rx="4" class="s-acc f-acc" stroke-width="1.5"/>
<text x="40" y="172" text-anchor="middle" font-size="12" class="t-amber">H</text>
<rect x="79" y="126" width="32" height="24" rx="4" class="s-blue f-blue" stroke-width="1.5"/>
<text x="95" y="172" text-anchor="middle" font-size="12" fill="currentColor">2</text>
<rect x="134" y="126" width="32" height="24" rx="4" class="s-blue f-blue" stroke-width="1.5"/>
<rect x="134" y="90" width="32" height="24" rx="4" class="s-blue f-blue" stroke-width="1.5"/>
<text x="150" y="172" text-anchor="middle" font-size="12" fill="currentColor">8</text>
<rect x="189" y="126" width="32" height="24" rx="4" class="s-blue f-blue" stroke-width="1.5"/>
<text x="205" y="172" text-anchor="middle" font-size="12" fill="currentColor">10</text>
<rect x="244" y="126" width="32" height="24" rx="4" class="s-amber f-amber" stroke-width="1.5"/>
<rect x="244" y="90" width="32" height="24" rx="4" class="s-amber f-amber" stroke-width="1.5"/>
<rect x="244" y="54" width="32" height="24" rx="4" class="s-amber f-amber" stroke-width="1.5"/>
<text x="260" y="172" text-anchor="middle" font-size="12" class="t-amber">11</text>
<rect x="299" y="126" width="32" height="24" rx="4" class="s-green f-green" stroke-width="1.5"/>
<text x="315" y="172" text-anchor="middle" font-size="12" class="t-green">13</text>
<rect x="354" y="126" width="32" height="24" rx="4" class="s-blue f-blue" stroke-width="1.5"/>
<rect x="354" y="90" width="32" height="24" rx="4" class="s-blue f-blue" stroke-width="1.5"/>
<text x="370" y="172" text-anchor="middle" font-size="12" fill="currentColor">19</text>
<rect x="409" y="126" width="32" height="24" rx="4" class="s-blue f-blue" stroke-width="1.5"/>
<text x="425" y="172" text-anchor="middle" font-size="12" fill="currentColor">20</text>
<rect x="464" y="126" width="32" height="24" rx="4" class="s-blue f-blue" stroke-width="1.5"/>
<rect x="464" y="90" width="32" height="24" rx="4" class="s-blue f-blue" stroke-width="1.5"/>
<rect x="464" y="54" width="32" height="24" rx="4" class="s-blue f-blue" stroke-width="1.5"/>
<rect x="464" y="18" width="32" height="24" rx="4" class="s-blue f-blue" stroke-width="1.5"/>
<text x="480" y="172" text-anchor="middle" font-size="12" fill="currentColor">22</text>
<rect x="519" y="126" width="32" height="24" rx="4" class="s-blue f-blue" stroke-width="1.5"/>
<text x="535" y="172" text-anchor="middle" font-size="12" fill="currentColor">23</text>
<rect x="574" y="126" width="32" height="24" rx="4" class="s-blue f-blue" stroke-width="1.5"/>
<rect x="574" y="90" width="32" height="24" rx="4" class="s-blue f-blue" stroke-width="1.5"/>
<text x="590" y="172" text-anchor="middle" font-size="12" fill="currentColor">29</text>
<rect x="629" y="126" width="32" height="24" rx="4" class="s-gray f-gray" stroke-width="1.5"/>
<rect x="629" y="90" width="32" height="24" rx="4" class="s-gray f-gray" stroke-width="1.5"/>
<rect x="629" y="54" width="32" height="24" rx="4" class="s-gray f-gray" stroke-width="1.5"/>
<rect x="629" y="18" width="32" height="24" rx="4" class="s-gray f-gray" stroke-width="1.5"/>
<text x="645" y="172" text-anchor="middle" font-size="12" fill="currentColor">NIL</text>
<polyline points="40,13 40,49 260,49 260,121 315,121" fill="none" class="s-red" stroke-width="2.5" stroke-dasharray="6 3"/>
</svg>

<div class="steps">
<div class="st"><b>Unsuccessful search for 21, step 1.</b> L4 at header: next 22 &gt; 21, drop to L3.</div>
<div class="st"><b>Step 2.</b> L3 at header: next 11 &lt; 21, move to 11. Next 22 &gt; 21, drop to L2.</div>
<div class="st"><b>Step 3.</b> L2 at 11: next 19 &lt; 21, move to 19. Next 22 &gt; 21, drop to L1.</div>
<div class="st"><b>Step 4.</b> L1 at 19: next 20 &lt; 21, move to 20. Next 22 &gt; 21, cannot drop further.</div>
<div class="st"><b>Step 5.</b> Candidate = next on L1 = 22, which is not 21: <b>21 is not in the list</b>. (If we were inserting 21, it would go between 20 and 22.)</div>
</div>

<h2>4. Insertion</h2>
<div class="box formula"><p class="t">Insert algorithm</p>
<ol>
<li>Search for the key as above, but on every level remember the <b>last node visited</b> before dropping: <code>update[i]</code>.</li>
<li>Choose the new node's level $k$ by coin flips (cap at MAXLEVEL). If $k$ exceeds the current top level, the header becomes <code>update[i]</code> for the new levels.</li>
<li>For $i = 1..k$: splice in: <code>new-&gt;next[i] = update[i]-&gt;next[i]; update[i]-&gt;next[i] = new;</code></li>
</ol></div>
<pre><code>int random_level(void) {
    int lvl = 1;
    while (rand() % 2 == 0 &amp;&amp; lvl &lt; MAXLEVEL)   /* "heads": go one level higher */
        lvl++;
    return lvl;
}</code></pre>

<div class="wex"><p class="lab">Worked example 2 (insert with coin flips)</p>
<p class="q">Insert 25. The coin shows Head, Head, Tail. Give the update array and the new links.</p>
<p class="sol">Solution</p>
<ol>
<li>Level of 25: start at 1, Head gives 2, Head gives 3, Tail stops. Level = 3.</li>
<li>Search path: L4 header to 22 (next NIL), update[4] = 22; L3 at 22, next NIL, update[3] = 22; L2 at 22, next 29 &gt; 25, update[2] = 22; L1 at 22, next 23 &lt; 25, move to 23, next 29 &gt; 25, update[1] = 23.</li>
<li>Splice on levels 1 to 3: L1: 23 &rarr; 25 &rarr; 29. L2: 22 &rarr; 25 &rarr; 29. L3: 22 &rarr; 25 &rarr; NIL. Level 4 unchanged.</li>
</ol>
<p class="ans">Answer: 25 becomes a level-3 node; 6 pointers change (3 new pointers in 25, 3 updated predecessors).</p></div>

<svg class="fig" viewBox="0 0 755 214" role="img" aria-label="Skip list after inserting 25 with level 3">
<text x="8" y="142" font-size="11" class="t-mute">L1</text>
<text x="8" y="106" font-size="11" class="t-mute">L2</text>
<text x="8" y="70" font-size="11" class="t-mute">L3</text>
<text x="8" y="34" font-size="11" class="t-mute">L4</text>
<line x1="56" y1="138" x2="77" y2="138" stroke="currentColor" stroke-width="1.3"/><path d="M79 138 l-6 -4 v8 z" fill="currentColor"/>
<line x1="111" y1="138" x2="132" y2="138" stroke="currentColor" stroke-width="1.3"/><path d="M134 138 l-6 -4 v8 z" fill="currentColor"/>
<line x1="166" y1="138" x2="187" y2="138" stroke="currentColor" stroke-width="1.3"/><path d="M189 138 l-6 -4 v8 z" fill="currentColor"/>
<line x1="221" y1="138" x2="242" y2="138" stroke="currentColor" stroke-width="1.3"/><path d="M244 138 l-6 -4 v8 z" fill="currentColor"/>
<line x1="276" y1="138" x2="297" y2="138" stroke="currentColor" stroke-width="1.3"/><path d="M299 138 l-6 -4 v8 z" fill="currentColor"/>
<line x1="331" y1="138" x2="352" y2="138" stroke="currentColor" stroke-width="1.3"/><path d="M354 138 l-6 -4 v8 z" fill="currentColor"/>
<line x1="386" y1="138" x2="407" y2="138" stroke="currentColor" stroke-width="1.3"/><path d="M409 138 l-6 -4 v8 z" fill="currentColor"/>
<line x1="441" y1="138" x2="462" y2="138" stroke="currentColor" stroke-width="1.3"/><path d="M464 138 l-6 -4 v8 z" fill="currentColor"/>
<line x1="496" y1="138" x2="517" y2="138" stroke="currentColor" stroke-width="1.3"/><path d="M519 138 l-6 -4 v8 z" fill="currentColor"/>
<line x1="551" y1="138" x2="572" y2="138" stroke="currentColor" stroke-width="1.3"/><path d="M574 138 l-6 -4 v8 z" fill="currentColor"/>
<line x1="606" y1="138" x2="627" y2="138" stroke="currentColor" stroke-width="1.3"/><path d="M629 138 l-6 -4 v8 z" fill="currentColor"/>
<line x1="661" y1="138" x2="682" y2="138" stroke="currentColor" stroke-width="1.3"/><path d="M684 138 l-6 -4 v8 z" fill="currentColor"/>
<line x1="56" y1="102" x2="132" y2="102" stroke="currentColor" stroke-width="1.3"/><path d="M134 102 l-6 -4 v8 z" fill="currentColor"/>
<line x1="166" y1="102" x2="242" y2="102" stroke="currentColor" stroke-width="1.3"/><path d="M244 102 l-6 -4 v8 z" fill="currentColor"/>
<line x1="276" y1="102" x2="352" y2="102" stroke="currentColor" stroke-width="1.3"/><path d="M354 102 l-6 -4 v8 z" fill="currentColor"/>
<line x1="386" y1="102" x2="462" y2="102" stroke="currentColor" stroke-width="1.3"/><path d="M464 102 l-6 -4 v8 z" fill="currentColor"/>
<line x1="496" y1="102" x2="572" y2="102" stroke="currentColor" stroke-width="1.3"/><path d="M574 102 l-6 -4 v8 z" fill="currentColor"/>
<line x1="606" y1="102" x2="627" y2="102" stroke="currentColor" stroke-width="1.3"/><path d="M629 102 l-6 -4 v8 z" fill="currentColor"/>
<line x1="661" y1="102" x2="682" y2="102" stroke="currentColor" stroke-width="1.3"/><path d="M684 102 l-6 -4 v8 z" fill="currentColor"/>
<line x1="56" y1="66" x2="242" y2="66" stroke="currentColor" stroke-width="1.3"/><path d="M244 66 l-6 -4 v8 z" fill="currentColor"/>
<line x1="276" y1="66" x2="462" y2="66" stroke="currentColor" stroke-width="1.3"/><path d="M464 66 l-6 -4 v8 z" fill="currentColor"/>
<line x1="496" y1="66" x2="572" y2="66" stroke="currentColor" stroke-width="1.3"/><path d="M574 66 l-6 -4 v8 z" fill="currentColor"/>
<line x1="606" y1="66" x2="682" y2="66" stroke="currentColor" stroke-width="1.3"/><path d="M684 66 l-6 -4 v8 z" fill="currentColor"/>
<line x1="56" y1="30" x2="462" y2="30" stroke="currentColor" stroke-width="1.3"/><path d="M464 30 l-6 -4 v8 z" fill="currentColor"/>
<line x1="496" y1="30" x2="682" y2="30" stroke="currentColor" stroke-width="1.3"/><path d="M684 30 l-6 -4 v8 z" fill="currentColor"/>
<rect x="24" y="126" width="32" height="24" rx="4" class="s-acc f-acc" stroke-width="1.5"/>
<rect x="24" y="90" width="32" height="24" rx="4" class="s-acc f-acc" stroke-width="1.5"/>
<rect x="24" y="54" width="32" height="24" rx="4" class="s-acc f-acc" stroke-width="1.5"/>
<rect x="24" y="18" width="32" height="24" rx="4" class="s-acc f-acc" stroke-width="1.5"/>
<text x="40" y="172" text-anchor="middle" font-size="12" fill="currentColor">H</text>
<rect x="79" y="126" width="32" height="24" rx="4" class="s-blue f-blue" stroke-width="1.5"/>
<text x="95" y="172" text-anchor="middle" font-size="12" fill="currentColor">2</text>
<rect x="134" y="126" width="32" height="24" rx="4" class="s-blue f-blue" stroke-width="1.5"/>
<rect x="134" y="90" width="32" height="24" rx="4" class="s-blue f-blue" stroke-width="1.5"/>
<text x="150" y="172" text-anchor="middle" font-size="12" fill="currentColor">8</text>
<rect x="189" y="126" width="32" height="24" rx="4" class="s-blue f-blue" stroke-width="1.5"/>
<text x="205" y="172" text-anchor="middle" font-size="12" fill="currentColor">10</text>
<rect x="244" y="126" width="32" height="24" rx="4" class="s-blue f-blue" stroke-width="1.5"/>
<rect x="244" y="90" width="32" height="24" rx="4" class="s-blue f-blue" stroke-width="1.5"/>
<rect x="244" y="54" width="32" height="24" rx="4" class="s-blue f-blue" stroke-width="1.5"/>
<text x="260" y="172" text-anchor="middle" font-size="12" fill="currentColor">11</text>
<rect x="299" y="126" width="32" height="24" rx="4" class="s-blue f-blue" stroke-width="1.5"/>
<text x="315" y="172" text-anchor="middle" font-size="12" fill="currentColor">13</text>
<rect x="354" y="126" width="32" height="24" rx="4" class="s-blue f-blue" stroke-width="1.5"/>
<rect x="354" y="90" width="32" height="24" rx="4" class="s-blue f-blue" stroke-width="1.5"/>
<text x="370" y="172" text-anchor="middle" font-size="12" fill="currentColor">19</text>
<rect x="409" y="126" width="32" height="24" rx="4" class="s-blue f-blue" stroke-width="1.5"/>
<text x="425" y="172" text-anchor="middle" font-size="12" fill="currentColor">20</text>
<rect x="464" y="126" width="32" height="24" rx="4" class="s-amber f-amber" stroke-width="1.5"/>
<rect x="464" y="90" width="32" height="24" rx="4" class="s-amber f-amber" stroke-width="1.5"/>
<rect x="464" y="54" width="32" height="24" rx="4" class="s-amber f-amber" stroke-width="1.5"/>
<rect x="464" y="18" width="32" height="24" rx="4" class="s-amber f-amber" stroke-width="1.5"/>
<text x="480" y="172" text-anchor="middle" font-size="12" class="t-amber">22</text>
<rect x="519" y="126" width="32" height="24" rx="4" class="s-amber f-amber" stroke-width="1.5"/>
<text x="535" y="172" text-anchor="middle" font-size="12" class="t-amber">23</text>
<rect x="574" y="126" width="32" height="24" rx="4" class="s-teal f-teal" stroke-width="1.5"/>
<rect x="574" y="90" width="32" height="24" rx="4" class="s-teal f-teal" stroke-width="1.5"/>
<rect x="574" y="54" width="32" height="24" rx="4" class="s-teal f-teal" stroke-width="1.5"/>
<text x="590" y="172" text-anchor="middle" font-size="12" class="t-teal">25</text>
<rect x="629" y="126" width="32" height="24" rx="4" class="s-blue f-blue" stroke-width="1.5"/>
<rect x="629" y="90" width="32" height="24" rx="4" class="s-blue f-blue" stroke-width="1.5"/>
<text x="645" y="172" text-anchor="middle" font-size="12" fill="currentColor">29</text>
<rect x="684" y="126" width="32" height="24" rx="4" class="s-gray f-gray" stroke-width="1.5"/>
<rect x="684" y="90" width="32" height="24" rx="4" class="s-gray f-gray" stroke-width="1.5"/>
<rect x="684" y="54" width="32" height="24" rx="4" class="s-gray f-gray" stroke-width="1.5"/>
<rect x="684" y="18" width="32" height="24" rx="4" class="s-gray f-gray" stroke-width="1.5"/>
<text x="700" y="172" text-anchor="middle" font-size="12" fill="currentColor">NIL</text>
</svg>

<div class="wex"><p class="lab">Worked example 3 (more inserts and a delete)</p>
<p class="q">(a) Insert 9 with flips Tail. (b) Insert 30 with flips H, H, H, H, T and MAXLEVEL 6. (c) Delete 19 from the original list.</p>
<p class="sol">Solution</p>
<ol>
<li>(a) Level 1 (first flip is tail). update[1] = 8 (next 10 &gt; 9). New L1 link: 8 &rarr; 9 &rarr; 10. Only level 1 changes.</li>
<li>(b) Level 5, which is above the current top 4. Search: update[4] = 22, update[3] = 22, update[2] = 29, update[1] = 29. For the new level 5, update[5] = header. Links: header &rarr; 30 on L5; 22 &rarr; 30 on L4 and L3; 29 &rarr; 30 on L2 and L1. The list's top level becomes 5.</li>
<li>(c) Delete 19 (level 2). Search with update: update[2] = 11 (11's next on L2 is 19), update[1] = 13. Bypass 19 on each of its levels: 11.next[2] = 22 (19's next on L2), 13.next[1] = 20. Free the node. If the top list becomes empty, lower the top level.</li>
</ol>
<p class="ans">Answer: inserts and deletes only change the pointers of the predecessors stored in update[], one per level of the node.</p></div>

<h2>5. Analysis</h2>
<div class="box formula"><p class="t">Expected costs with p = 1/2</p>
<ul>
<li>$P(\text{a node has level} \ge i) = (1/2)^{i-1}$, so the expected number of nodes on level $i$ is $n/2^{i-1}$.</li>
<li>Expected pointers per node: $1 + \frac12 + \frac14 + \dots = 2$. <b>Expected space $O(n)$</b> (about $2n$ pointers).</li>
<li>Expected <b>height</b> (number of levels) is about $\log_2 n$; $P(\text{height} &gt; c\log_2 n) \le n \cdot n^{-c} = n^{1-c}$, tiny for $c \ge 2$.</li>
<li>On each level a search makes at most about 2 moves right on average (backwards analysis: each step back is "up" with probability 1/2). So <b>expected search, insert and delete time $O(\log n)$</b>.</li>
<li><b>Worst case $O(n)$</b>: e.g. every node gets level 1 (all tails), so the list is plain. Very unlikely; it does not depend on the input order.</li>
<li>General probability $p$: expected pointers per node $\frac{1}{1-p}$ (Pugh suggests $p = 1/4$: 1.33 pointers per node).</li>
</ul></div>

<div class="wex"><p class="lab">Worked example 4 (expected counts)</p>
<p class="q">A skip list has $n = 64$ keys and uses fair coins. (a) Expected number of nodes on each level. (b) Expected total pointers. (c) Probability that a given new node gets level exactly 3, and at least 5.</p>
<p class="sol">Solution</p>
<ol>
<li>(a) Level $i$: $64/2^{i-1}$: 64, 32, 16, 8, 4, 2, 1 for levels 1 to 7. Expected top level about $\log_2 64 + 1 = 7$.</li>
<li>(b) Total pointers = sum over levels = 64 + 32 + ... + 1 = 127, about $2n$.</li>
<li>(c) Level exactly 3 needs H, H, T: $\frac12\cdot\frac12\cdot\frac12 = \frac18$. Level at least 5 needs four heads first: $(1/2)^4 = \frac{1}{16}$.</li>
</ol>
<p class="ans">Answer: 64, 32, 16, 8, 4, 2, 1; 127 pointers; 1/8 and 1/16.</p></div>

<div class="wex"><p class="lab">Worked example 5 (why the worst case does not worry us)</p>
<p class="q">With fair coins, what is the probability that all 20 nodes of a 20-key skip list get level 1, making it a plain list?</p>
<p class="sol">Solution</p>
<ol><li>Each node gets level 1 if its first flip is a tail: probability 1/2.</li>
<li>Independent flips: $(1/2)^{20} = 1/1{,}048{,}576$, about one in a million.</li></ol>
<p class="ans">Answer: about $9.5 \times 10^{-7}$; for larger $n$ it is astronomically small, so the $O(n)$ worst case is practically never seen.</p></div>

<h2>6. Comparison with other dictionaries</h2>
<div class="tw"><table>
<tr><th class="l">Structure</th><th>Search</th><th>Insert / delete</th><th>Ordered traversal</th><th class="l">Remarks</th></tr>
<tr><td class="l">Sorted array</td><td class="g">$O(\log n)$</td><td class="r">$O(n)$ shifting</td><td>yes</td><td class="l">fixed size</td></tr>
<tr><td class="l">Sorted linked list</td><td class="r">$O(n)$</td><td>$O(n)$ (search) + $O(1)$ splice</td><td>yes</td><td class="l">simple</td></tr>
<tr><td class="l">BST (unbalanced)</td><td>$O(\log n)$ avg, $O(n)$ worst</td><td>same</td><td>yes (inorder)</td><td class="l">sorted input gives a chain</td></tr>
<tr><td class="l">AVL tree</td><td class="g">$O(\log n)$ worst</td><td class="g">$O(\log n)$ worst</td><td>yes</td><td class="l">rotations, complex code</td></tr>
<tr><td class="l">Skip list</td><td class="g">$O(\log n)$ expected</td><td class="g">$O(\log n)$ expected</td><td>yes (level 1)</td><td class="l">simple, randomized, no rotations</td></tr>
<tr><td class="l">Hash table</td><td class="g">$O(1)$ avg</td><td>$O(1)$ avg</td><td class="r">no</td><td class="l">no ordering</td></tr>
</table></div>
<p>Skip lists are used in real systems (for example in-memory indexes of databases such as Redis sorted sets and LevelDB) because they are simple and easy to make concurrent.</p>

<div class="tool"><p class="tt">Skip list simulator <span>build a skip list with real coin flips, then search for a key; the path and comparisons are listed</span></p>
<div class="row"><label>Keys <input data-x="keys" value="2 8 10 11 13 19 20 22 23 29" style="width:240px"></label> <button class="btn p" data-x="build">Build (flip coins)</button></div>
<div class="row"><label>Search for <input data-x="key" value="23" style="width:70px"></label> <button class="btn" data-x="find">Search</button> <button class="btn" data-x="ins">Insert this key</button></div>
<div class="out" data-x="out"></div>
<div class="out" data-x="log"></div>
</div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Moving right while the next key is <b>less than or equal</b> to the search key and then checking the current node; fine if done consistently, but mixing the two rules skips the key. Use "next key &lt; search key", then check the level-1 successor.</li>
<li>Starting the search at level 1 of the header: that is just a linear search. Always start at the top level.</li>
<li>Forgetting to save update[i] on every level during insertion, so higher-level links are not spliced.</li>
<li>Saying the skip list's worst case is $O(\log n)$. Only the <b>expected</b> time is $O(\log n)$; the worst case is $O(n)$.</li>
<li>Saying a skip list "may return a wrong answer". It is a Las Vegas structure: always correct, only the time is random.</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Randomized algorithm</div><div class="bk">Uses random numbers to make decisions; analysed by expected running time over its own coin flips.</div></div>
<div class="flip"><div class="fr">Las Vegas vs Monte Carlo</div><div class="bk">Las Vegas: always correct, random time. Monte Carlo: bounded time, small error probability.</div></div>
<div class="flip"><div class="fr">How is a skip-list node's level chosen?</div><div class="bk">Coin flips: level 1, plus one per head, stop at the first tail. $P(\text{level} \ge i) = 2^{-(i-1)}$.</div></div>
<div class="flip"><div class="fr">Search rule</div><div class="bk">From the top level of the header: go right while next key &lt; target, else drop one level; finally check the next node on level 1.</div></div>
<div class="flip"><div class="fr">What is update[] used for?</div><div class="bk">It stores, for each level, the last node before the insertion/deletion point, whose pointer must change.</div></div>
<div class="flip"><div class="fr">Expected space</div><div class="bk">About $2n$ pointers: $O(n)$.</div></div>
<div class="flip"><div class="fr">Expected and worst-case time</div><div class="bk">Search/insert/delete expected $O(\log n)$; worst case $O(n)$ (extremely unlikely).</div></div>
<div class="flip"><div class="fr">Expected nodes on level i</div><div class="bk">$n / 2^{i-1}$ (64, 32, 16, ... for n = 64).</div></div>
</div>
`,
  quiz: [
    {q: "A randomized algorithm that always gives the correct answer but whose running time varies is called:", o: ["Monte Carlo", "Las Vegas", "Greedy", "Deterministic"], a: 1, w: "Las Vegas algorithms (randomized quick sort, skip lists) are always correct; Monte Carlo algorithms may err."},
    {q: "The expected running time of a randomized algorithm is averaged over:", o: ["All possible inputs", "The algorithm's own random choices, for any fixed input", "The best and worst cases", "The number of processors"], a: 1, w: "That is why no particular input is always bad for randomized quick sort or a skip list."},
    {q: "In a skip list built with a fair coin, the probability that a node reaches level 4 or more is:", o: ["1/4", "1/8", "1/16", "1/2"], a: 1, w: "It needs three heads after starting at level 1: (1/2)^3 = 1/8."},
    {q: "Expected number of forward pointers per node in a skip list with p = 1/2:", o: ["1", "2", "log n", "n"], a: 1, w: "1 + 1/2 + 1/4 + ... = 2, so total expected space is about 2n pointers."},
    {q: "Where does a skip-list search begin?", o: ["Level 1 of the first node", "The top level of the header", "The middle node", "The NIL sentinel"], a: 1, w: "Starting high lets the search skip many nodes; it drops a level whenever the next key is too large."},
    {q: "Expected time for search in a skip list with n keys:", o: ["O(1)", "O(log n)", "O(n)", "O(n log n)"], a: 1, w: "Expected height is about log n and about 2 steps are taken per level on average."},
    {q: "Worst-case time for search in a skip list:", o: ["O(log n)", "O(n)", "O(n^2)", "O(1)"], a: 1, w: "If the coin flips are very unlucky (e.g. every node level 1) the structure is a plain list."},
    {q: "In the example list (levels 2:1, 8:2, 10:1, 11:3, 13:1, 19:2, 20:1, 22:4, 23:1, 29:2), which nodes are visited when searching for 23?", o: ["header, 11, 19, 22, 23", "header, 22, 23", "header, 2, 8, ..., 23", "header, 11, 22, 23"], a: 1, w: "L4 takes the header straight to 22; L3 and L2 cannot move right; on L1 the next node is 23."},
    {q: "Inserting a key with coin flips Head, Head, Tail gives the new node level:", o: ["1", "2", "3", "4"], a: 2, w: "Start at level 1; each head adds a level: 1 + 2 = 3."},
    {q: "During insertion, update[i] holds:", o: ["The new node", "The last node on level i whose key is less than the new key", "The node to be deleted", "The level of the header"], a: 1, w: "These predecessors get their next[i] pointer changed to the new node."},
    {q: "With n = 64 keys, the expected number of nodes on level 3 is:", o: ["8", "16", "21", "32"], a: 1, w: "n / 2^(3-1) = 64 / 4 = 16."},
    {q: "Which is an advantage of a skip list over an AVL tree?", o: ["Guaranteed O(log n) worst case", "Much simpler insertion and deletion with no rotations", "O(1) search", "Uses less memory in every case"], a: 1, w: "Skip lists achieve expected O(log n) with simple pointer splicing; AVL trees need rotations."},
    {q: "Spot the error: 'Randomized quick sort runs in O(n log n) on average only if the input is randomly ordered.'", o: ["Correct", "Wrong: its expected O(n log n) holds for every input because the pivot is random", "Wrong: it is always O(n^2)", "Wrong: it is O(n)"], a: 1, w: "The randomness is in the algorithm, so even a sorted input has expected O(n log n) time."},
    {q: "Weiss chooses a node's level by 'flipping a coin until a head occurs and using the total number of flips'. Compared with 'add a level per head, stop at the first tail', this gives:", o: ["A different, taller distribution", "The same distribution of levels", "Always level 1", "Levels that depend on the key"], a: 1, w: "Both give P(level = k) = 1/2^k; only the roles of head and tail are swapped."},
    {q: "Probability that all 10 nodes of a skip list get level 1 (fair coin):", o: ["1/10", "1/20", "1/1024", "1/2"], a: 2, w: "Each node independently needs a first tail: (1/2)^10 = 1/1024."}
  ],
  exam: [
    {q: "What is a skip list? Explain its structure and how the level of a node is chosen. Write the search algorithm and trace it for a key on a skip list of your choice. (10 marks)", m: 10, ans: String.raw`<p><b>Definition and structure (3):</b> a skip list is a set of sorted linked lists $L_1 \supseteq L_2 \supseteq \dots \supseteq L_h$. $L_1$ contains all keys; each higher list is a random subset of the one below and acts as an express lane. A node of level $k$ has $k$ forward pointers; pointer $i$ links to the next node of level $\ge i$. A header node of maximum level starts each list; NIL ends them.</p>
<p><b>Level (2):</b> chosen randomly by coin flips: level 1, plus 1 for each head until the first tail (capped at MAXLEVEL). $P(\text{level} \ge i) = 2^{-(i-1)}$, so about half the nodes are on $L_2$, a quarter on $L_3$, etc.</p>
<p><b>Search (2):</b> x = header; for i = top down to 1: while x.next[i] is not NIL and x.next[i].key &lt; key, x = x.next[i]. Finally x = x.next[1]; found if x.key = key.</p>
<p><b>Trace (3):</b> keys 2, 8, 10, 11, 13, 19, 20, 22, 23, 29 with levels 1, 2, 1, 3, 1, 2, 1, 4, 1, 2. Search 13: L4 header, next 22 &gt; 13, drop; L3: next 11 &lt; 13, move to 11, next 22 &gt; 13, drop; L2 at 11: next 19 &gt; 13, drop; L1 at 11: next 13, stop; 13 = key: found. Comparisons: 22, 11, 22, 19, 13.</p>`},
    {q: "Explain insertion and deletion in a skip list with an example. What is the role of the update array? (10 marks)", m: 10, ans: String.raw`<p><b>Insertion (4):</b> (1) search for the key, storing in update[i] the last node visited on each level i; (2) generate a random level k; if k exceeds the current top, set update[i] = header for the new levels and raise the top; (3) for i = 1..k: new.next[i] = update[i].next[i]; update[i].next[i] = new.</p>
<p><b>Example (3):</b> in the list 2(1), 8(2), 10(1), 11(3), 13(1), 19(2), 20(1), 22(4), 23(1), 29(2), insert 25 with flips H, H, T: level 3. update[3] = 22, update[2] = 22, update[1] = 23. New links: L3 22 &rarr; 25 &rarr; NIL, L2 22 &rarr; 25 &rarr; 29, L1 23 &rarr; 25 &rarr; 29.</p>
<p><b>Deletion (2):</b> search with update[]; if the next node on level 1 has the key, for each level i of that node set update[i].next[i] = node.next[i]; free it; lower the top level while the header's top pointer is NIL. Example: delete 19: update[2] = 11, update[1] = 13; 11.next[2] = 22 and 13.next[1] = 20.</p>
<p><b>update array (1):</b> remembers the predecessor on every level, which are exactly the pointers that must change.</p>`},
    {q: "Analyse the expected space and time complexity of a skip list. Why is the worst case O(n) not a practical concern? (5 marks)", m: 5, ans: String.raw`<ul><li>$P(\text{level} \ge i) = 2^{-(i-1)}$: expected nodes on level $i$ = $n/2^{i-1}$; expected total pointers $n(1 + 1/2 + 1/4 + \dots) = 2n$: <b>space $O(n)$</b>.</li>
<li>Expected number of levels about $\log_2 n$ (the probability of more than $c\log_2 n$ levels is at most $n^{1-c}$).</li>
<li>On each level the search moves right about 2 times on average, so <b>expected search, insert and delete: $O(\log n)$</b>.</li>
<li>Worst case $O(n)$ happens only if the coin flips are extremely unlucky (e.g. all nodes level 1: probability $2^{-n}$), independent of the input order, so it is practically never seen.</li></ul>`},
    {q: "What is a randomized algorithm? Distinguish expected running time from average-case running time. Explain why randomized quick sort avoids the worst case of ordinary quick sort on sorted input. (5 marks)", m: 5, ans: String.raw`<p>A randomized algorithm uses random numbers during execution; its running time (and for Monte Carlo algorithms its output) is a random variable. (1)</p>
<p><b>Average-case</b> time assumes a probability distribution over inputs and averages over inputs; it says nothing about a particular bad input. <b>Expected</b> time averages over the algorithm's own coin flips and holds for every input. (2)</p>
<p>Ordinary quick sort with the first element as pivot takes $O(n^2)$ on sorted input because every partition is maximally unbalanced. Randomized quick sort picks the pivot uniformly at random; each pivot is equally likely to be any element, so balanced splits are likely and the expected time is $O(n\log n)$ for every input, sorted or not. (2)</p>`},
    {q: "A skip list stores 128 keys and is built with a fair coin. (a) Find the expected number of nodes at each level and the expected number of levels. (b) What is the probability that a newly inserted node has level exactly 2? At least 3? (c) Compare with the number of comparisons for a linear search. (5 marks)", m: 5, ans: String.raw`<p>(a) Level $i$: $128/2^{i-1}$ = 128, 64, 32, 16, 8, 4, 2, 1 for levels 1 to 8. Expected number of levels about $\log_2 128 + 1 = 8$. Expected pointers $\approx 255 \approx 2n$.</p>
<p>(b) Exactly 2: H then T: $1/2 \times 1/2 = 1/4$. At least 3: H, H: $1/4$.</p>
<p>(c) A sorted linked list needs up to 128 comparisons (64 on average for a successful search); the skip list needs $O(\log n)$, roughly $2\log_2 128 = 14$ expected comparisons.</p>`},
    {q: "Compare skip lists with sorted arrays, sorted linked lists and AVL trees for search, insertion, deletion, memory and implementation effort. (5 marks)", m: 5, ans: String.raw`<div class="tw"><table><tr><th class="l">Structure</th><th>Search</th><th>Insert/delete</th><th>Memory</th><th>Code</th></tr>
<tr><td class="l">Sorted array</td><td>$O(\log n)$</td><td>$O(n)$ shifts</td><td>n cells, fixed size</td><td>easy</td></tr>
<tr><td class="l">Sorted linked list</td><td>$O(n)$</td><td>$O(n)$ to find + $O(1)$</td><td>n pointers</td><td>easy</td></tr>
<tr><td class="l">AVL tree</td><td>$O(\log n)$ worst</td><td>$O(\log n)$ worst</td><td>2n pointers + balance</td><td>hard (rotations)</td></tr>
<tr><td class="l">Skip list</td><td>$O(\log n)$ expected</td><td>$O(\log n)$ expected</td><td>about 2n pointers</td><td>easy (splicing)</td></tr></table></div>
<p>Skip lists give balanced-tree performance on average with linked-list simplicity, at the cost of only probabilistic guarantees.</p>`}
  ],
  init: function (root) {
    var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
    var keys = [], lev = {}, top = 1, MAXL = 6;
    function coin() { return Math.random() < 0.5; }
    function rl() { var l = 1, f = []; while (l < MAXL) { var h = coin(); f.push(h ? 'H' : 'T'); if (!h) break; l++; } if (l === MAXL) f.push('(cap)'); return [l, f.join(' ')]; }
    function draw(path, hit) {
      var h = '<div class="tw"><table>';
      for (var L = top; L >= 1; L--) {
        h += '<tr><th>L' + L + '</th><td class="' + (path && path['H,' + L] ? 'y' : 'b') + '">H</td>';
        for (var i = 0; i < keys.length; i++) {
          var k = keys[i], on = lev[k] >= L, cls = '';
          if (on && hit === k && L === 1) cls = ' class="g"'; else if (on && path && path[k + ',' + L]) cls = ' class="y"';
          h += '<td' + cls + '>' + (on ? k : '&rarr;') + '</td>';
        }
        h += '<td>NIL</td></tr>';
      }
      h += '</table></div><p>' + keys.length + ' keys, ' + top + ' levels, ' + keys.reduce(function (a, k) { return a + lev[k]; }, 0) + ' forward pointers in the nodes (about 2n expected).</p>';
      q('out').innerHTML = h;
    }
    function build() {
      var a = q('keys').value.split(/[\s,]+/).filter(function (t) { return t !== ''; }).map(Number).filter(function (v) { return isFinite(v); });
      a = a.filter(function (v, i) { return a.indexOf(v) === i; }).sort(function (x, y) { return x - y; }).slice(0, 16);
      keys = a; lev = {}; top = 1; var lines = [];
      a.forEach(function (k) { var r = rl(); lev[k] = r[0]; if (r[0] > top) top = r[0]; lines.push(k + ': ' + r[1] + ' &rarr; level ' + r[0]); });
      q('log').innerHTML = 'Coin flips (H = go up a level, T = stop): ' + lines.join('; ');
      draw(null, null);
    }
    function search(key) {
      var path = {}, steps = [], x = 'H', idx = -1, cmp = 0;
      for (var L = top; L >= 1; L--) {
        path[x + ',' + L] = true;
        while (true) {
          var j = idx + 1; while (j < keys.length && lev[keys[j]] < L) j++;
          if (j < keys.length) { cmp++; if (keys[j] < key) { steps.push('L' + L + ': next ' + keys[j] + ' &lt; ' + key + ', move right'); idx = j; x = keys[j]; path[x + ',' + L] = true; continue; } steps.push('L' + L + ': next ' + keys[j] + ' &ge; ' + key + ', drop down'); }
          else steps.push('L' + L + ': next is NIL, drop down');
          break;
        }
      }
      var c = idx + 1 < keys.length ? keys[idx + 1] : null, found = c === key;
      steps.push('Candidate on L1: ' + (c === null ? 'NIL' : c) + (found ? ' = ' + key + ': <b>found</b>' : ': <b>' + key + ' is not present</b>'));
      draw(path, found ? key : null);
      q('log').innerHTML = steps.join('<br>') + '<br>Key comparisons: ' + (cmp + (c === null ? 0 : 1)) + ' (a plain sorted list would need ' + Math.min(keys.length, (keys.filter(function (v) { return v < key; }).length + 1)) + ').';
    }
    q('build').addEventListener('click', build);
    q('find').addEventListener('click', function () { var k = Number(q('key').value); if (!keys.length) build(); if (isFinite(k)) search(k); });
    q('ins').addEventListener('click', function () {
      var k = Number(q('key').value); if (!isFinite(k)) return;
      if (keys.indexOf(k) >= 0) { q('log').innerHTML = k + ' is already present.'; return; }
      if (keys.length >= 16) { q('log').innerHTML = 'The simulator holds at most 16 keys.'; return; }
      var r = rl(); keys.push(k); keys.sort(function (x, y) { return x - y; }); lev[k] = r[0]; if (r[0] > top) top = r[0];
      draw(null, null); q('log').innerHTML = 'Inserted ' + k + ': flips ' + r[1] + ' &rarr; level ' + r[0] + '. Its predecessors on levels 1..' + r[0] + ' now point to it.';
    });
    build();
  }
});

COURSE.lessons.push({
  id: 'm5-5',
  mod: 5,
  title: 'Greedy algorithms and Huffman coding',
  min: 50,
  hy: true,
  html: String.raw`
<p class="lead">A greedy algorithm builds its answer step by step, always taking the choice that looks best <b>right now</b> and never going back. The syllabus example is <b>Huffman coding</b>: lossless data compression that gives frequent characters short bit-codes and rare characters long ones, built by repeatedly merging the two least frequent trees.</p>

<h2>1. The greedy method</h2>
<div class="box def"><p class="t">Definition (your class slides)</p>
<p>Greedy algorithms make <b>locally optimal choices</b> at each step with the hope of finding a <b>global optimum</b>. "When we have a choice to make, make the one that looks best right now." Greedy algorithms <b>do not always</b> yield an optimal solution.</p></div>
<pre><code>Greedy(C)                      /* C = set of candidates            */
    S = empty                  /* solution being built              */
    while C not empty and S is not a complete solution:
        x = Select(C)          /* the best-looking candidate        */
        C = C - {x}
        if Feasible(S + {x}):  /* does it keep the solution valid?  */
            S = S + {x}        /* commit: never undone              */
    return S</code></pre>

<div class="cards">
<div class="card2 green"><b>Greedy-choice property</b>A globally optimal solution can be reached by making the locally optimal choice first. This must be proved for each problem.</div>
<div class="card2 purple"><b>Optimal substructure</b>After the greedy choice, what remains is a smaller instance of the same problem whose optimal solution completes an optimal solution.</div>
</div>

<div class="tw"><table>
<tr><th class="l">Problem</th><th class="l">Greedy rule</th><th>Optimal?</th></tr>
<tr><td class="l">Huffman coding</td><td class="l">merge the two least frequent trees</td><td class="g">yes</td></tr>
<tr><td class="l">Fractional knapsack</td><td class="l">highest value per kg first</td><td class="g">yes</td></tr>
<tr><td class="l">Activity selection</td><td class="l">earliest finishing time first</td><td class="g">yes</td></tr>
<tr><td class="l">Prim / Kruskal (Module 4)</td><td class="l">cheapest safe edge</td><td class="g">yes</td></tr>
<tr><td class="l">Dijkstra (Module 4)</td><td class="l">closest unvisited vertex</td><td class="g">yes (non-negative weights)</td></tr>
<tr><td class="l">Coin change with {1, 3, 4}</td><td class="l">largest coin first</td><td class="r">no (6 = 4+1+1, optimum 3+3)</td></tr>
<tr><td class="l">0/1 knapsack</td><td class="l">highest value per kg first</td><td class="r">no (needs DP)</td></tr>
</table></div>

<div class="wex"><p class="lab">Worked example 1 (activity selection, a quick greedy warm-up)</p>
<p class="q">Talks (start, finish): A(1,4), B(3,5), C(0,6), D(5,7), E(3,9), F(5,9), G(6,10), H(8,11), I(8,12), J(2,14), K(12,16). Select the maximum number of non-overlapping talks.</p>
<p class="sol">Solution</p>
<ol><li>Sort by finish time: A4, B5, C6, D7, E9, F9, G10, H11, I12, J14, K16.</li>
<li>Pick A (ends 4). Next talk starting at or after 4: D(5,7). Pick D.</li>
<li>Next starting at or after 7: H(8,11). Pick H. Next starting at or after 11: K(12,16). Pick K.</li></ol>
<p class="ans">Answer: 4 talks: A, D, H, K. Choosing the earliest finish leaves the most room for the rest (greedy-choice property).</p></div>

<h2>2. Why compress with variable-length codes?</h2>
<p>From your class slides: a file contains only E, A, C, T, K, N with frequencies 10,000, 4,000, 300, 200, 100, 100 (14,700 characters).</p>
<div class="tw"><table>
<tr><th class="l">Option</th><th class="l">Coding</th><th>File size</th></tr>
<tr><td class="l">1. No compression</td><td class="l">8-bit ASCII per character</td><td class="r">14,700 x 8 = 117,600 bits</td></tr>
<tr><td class="l">2. Fixed-length</td><td class="l">6 characters need $\lceil\log_2 6\rceil = 3$ bits</td><td class="y">14,700 x 3 = 44,100 bits</td></tr>
<tr><td class="l">3. Huffman</td><td class="l">E 1 bit, A 2, C 3, T 4, K 5, N 5</td><td class="g">10,000 + 8,000 + 900 + 800 + 500 + 500 = 20,700 bits</td></tr>
</table></div>
<p>Huffman saves $1 - \frac{20{,}700}{117{,}600} \approx 82.4\%$ over ASCII and $1 - \frac{20{,}700}{44{,}100} \approx 53.1\%$ over the 3-bit code. Your slides quote 20 to 90 % compression in practice. Huffman coding is <b>lossless</b>: decompressing gives back exactly the original file.</p>

<h2>3. Prefix codes and why they decode uniquely</h2>
<div class="box def"><p class="t">Prefix code</p>
<p>A code in which <b>no codeword is a prefix of another codeword</b>. Then a bit stream can be decoded left to right with no separators: as soon as the bits read so far form a codeword, that character is certain.</p></div>
<p>Your slides show what goes wrong without this: with E = 0, A = 00, C = 001, the string 000001 could be EEEC, EAC or AEC. Huffman codes are prefix codes because every character sits at a <b>leaf</b> of a binary tree, and a path to one leaf never passes through another leaf.</p>

<svg class="fig" viewBox="0 0 640 140" role="img" aria-label="Ambiguous non-prefix code: 000001 decodes three ways">
<rect x="250" y="10" width="140" height="30" rx="6" class="s-amber f-amber" stroke-width="2"/><text x="320" y="30" text-anchor="middle" font-size="14" class="t-amber">000001</text>
<text x="320" y="58" text-anchor="middle" font-size="12" class="t-red">E = 0, A = 00, C = 001 (not a prefix code)</text>
<line x1="320" y1="62" x2="140" y2="95" stroke="currentColor"/><line x1="320" y1="62" x2="320" y2="95" stroke="currentColor"/><line x1="320" y1="62" x2="500" y2="95" stroke="currentColor"/>
<rect x="90" y="95" width="100" height="30" rx="6" class="s-red f-red" stroke-width="1.5"/><text x="140" y="115" text-anchor="middle" font-size="13" class="t-red">E E E C</text>
<rect x="270" y="95" width="100" height="30" rx="6" class="s-red f-red" stroke-width="1.5"/><text x="320" y="115" text-anchor="middle" font-size="13" class="t-red">E A C</text>
<rect x="450" y="95" width="100" height="30" rx="6" class="s-red f-red" stroke-width="1.5"/><text x="500" y="115" text-anchor="middle" font-size="13" class="t-red">A E C</text>
</svg>

<h2>4. Huffman's algorithm</h2>
<div class="box formula"><p class="t">Algorithm (greedy, using a min-priority queue)</p>
<ol>
<li><b>Get frequencies</b> of the $C$ distinct characters; make one single-node tree (leaf) per character, weight = frequency.</li>
<li>Put all trees in a <b>min-priority queue</b> (min-heap) keyed by weight.</li>
<li>Repeat $C - 1$ times: remove the two trees of <b>smallest</b> weight, $T_1$ and $T_2$; make a new node with $T_1$ and $T_2$ as children and weight $w(T_1) + w(T_2)$; insert it back.</li>
<li>The single remaining tree is the Huffman tree. Label every left edge 0 and right edge 1; a character's code is the path from the root to its leaf.</li>
<li><b>Encode</b> by replacing each character by its code; <b>decode</b> by walking the tree from the root, bit by bit, restarting at the root at each leaf.</li>
</ol></div>
<pre><code>HUFFMAN(C)                         /* C: characters with frequencies   */
    n = |C|
    Q = BUILD-MIN-HEAP(C)          /* O(n)                             */
    for i = 1 to n - 1:
        z = new node
        z.left  = x = EXTRACT-MIN(Q)          /* O(log n) */
        z.right = y = EXTRACT-MIN(Q)          /* O(log n) */
        z.freq  = x.freq + y.freq
        INSERT(Q, z)                          /* O(log n) */
    return EXTRACT-MIN(Q)          /* root of the Huffman tree         */</code></pre>

<div class="box formula"><p class="t">Formulas</p>
<ul>
<li>Total bits (cost of tree $T$): $$B(T) = \sum_{c \in C} f(c)\, d_T(c)$$ where $d_T(c)$ = depth of $c$'s leaf = length of its code (slide formula).</li>
<li>Average code length: $$\bar L = \frac{\sum f_i \, l_i}{\sum f_i}$$ bits per character. Total bits = (number of characters) x $\bar L$.</li>
<li>Fixed-length code needs $\lceil \log_2 C \rceil$ bits per character.</li>
<li>Saving = $1 - \frac{\text{Huffman bits}}{\text{original bits}}$; compression ratio = $\frac{\text{original bits}}{\text{Huffman bits}}$.</li>
<li>Time $O(n \log n)$ for $n$ distinct characters ($n-1$ merges, each $O(\log n)$ heap work); $O(n^2)$ with an unsorted list instead of a heap.</li>
</ul></div>

<div class="box warn"><p class="t">Tie-breaking and 0/1 labels are arbitrary</p>
<p>When two trees have equal weight, either may be taken first, and either child may be labelled 0. Different choices give different codes, but <b>every</b> Huffman tree for the same frequencies has the same minimum total bits. In an exam, state your convention (e.g. "smaller weight on the left = 0") and apply it consistently.</p></div>

<h2>5. Worked examples</h2>
<div class="wex"><p class="lab">Worked example 2 (from your class slides)</p>
<p class="q">Frequencies: a 10, e 15, i 12, o 3, u 4, s 13, t 1. Find (1) the Huffman code of each character, (2) the average code length, (3) the total length of the encoded message.</p>
<p class="sol">Solution</p>
<ol>
<li>Queue sorted: t1, o3, u4, a10, i12, s13, e15 (58 characters in total).</li>
<li>Merge t1 + o3 = 4. Queue: (to)4, u4, a10, i12, s13, e15.</li>
<li>Merge (to)4 + u4 = 8 (the slide takes the new node first on the tie). Queue: 8, a10, i12, s13, e15.</li>
<li>Merge 8 + a10 = 18. Queue: i12, s13, e15, 18.</li>
<li>Merge i12 + s13 = 25. Queue: e15, 18, 25.</li>
<li>Merge e15 + 18 = 33. Queue: 25, 33.</li>
<li>Merge 25 + 33 = 58: the root. Label left 0, right 1.</li>
<li>Codes: i = 00, s = 01, e = 10, a = 111, u = 1101, t = 11000, o = 11001.</li>
<li>Total bits $= 10(3) + 15(2) + 12(2) + 3(5) + 4(4) + 13(2) + 1(5) = 30+30+24+15+16+26+5 = 146$.</li>
<li>Average $= 146/58 = 2.517 \approx 2.52$ bits per character.</li>
</ol>
<p class="ans">Answer: codes as above; average 2.52 bits/character; total exactly 146 bits (a 3-bit fixed code needs 58 x 3 = 174 bits, ASCII 464 bits).</p></div>

<div class="box danger"><p class="t">Slide check</p>
<p>The slide computes the total as 58 x 2.52 = 146.16 and rounds it to "147 bits". The total must be a whole number of bits and equals $\sum f_i l_i = 146$ exactly; 2.52 is itself a rounded value of 146/58. Always compute the total from $\sum f_i l_i$, then divide for the average. (The slide also says the two nodes "with max priority" are removed: it means the two with the <b>lowest</b> frequency, i.e. highest priority in a min-queue.)</p></div>

<svg class="fig" viewBox="0 0 520 328" role="img" aria-label="Final Huffman tree for a 10, e 15, i 12, o 3, u 4, s 13, t 1 with 0 on left edges and 1 on right edges">
<line x1="68" y1="80" x2="30" y2="132" stroke="currentColor" stroke-width="1.4"/>
<text x="40" y="103" text-anchor="middle" font-size="12" class="t-red">0</text>
<line x1="68" y1="80" x2="106" y2="132" stroke="currentColor" stroke-width="1.4"/>
<text x="96" y="103" text-anchor="middle" font-size="12" class="t-blue">1</text>
<line x1="298" y1="236" x2="260" y2="288" stroke="currentColor" stroke-width="1.4"/>
<text x="270" y="259" text-anchor="middle" font-size="12" class="t-red">0</text>
<line x1="298" y1="236" x2="336" y2="288" stroke="currentColor" stroke-width="1.4"/>
<text x="326" y="259" text-anchor="middle" font-size="12" class="t-blue">1</text>
<line x1="355" y1="184" x2="298" y2="236" stroke="currentColor" stroke-width="1.4"/>
<text x="318" y="207" text-anchor="middle" font-size="12" class="t-red">0</text>
<line x1="355" y1="184" x2="413" y2="236" stroke="currentColor" stroke-width="1.4"/>
<text x="393" y="207" text-anchor="middle" font-size="12" class="t-blue">1</text>
<line x1="422" y1="132" x2="355" y2="184" stroke="currentColor" stroke-width="1.4"/>
<text x="380" y="155" text-anchor="middle" font-size="12" class="t-red">0</text>
<line x1="422" y1="132" x2="490" y2="184" stroke="currentColor" stroke-width="1.4"/>
<text x="465" y="155" text-anchor="middle" font-size="12" class="t-blue">1</text>
<line x1="303" y1="80" x2="183" y2="132" stroke="currentColor" stroke-width="1.4"/>
<text x="234" y="103" text-anchor="middle" font-size="12" class="t-red">0</text>
<line x1="303" y1="80" x2="422" y2="132" stroke="currentColor" stroke-width="1.4"/>
<text x="372" y="103" text-anchor="middle" font-size="12" class="t-blue">1</text>
<line x1="185" y1="28" x2="68" y2="80" stroke="currentColor" stroke-width="1.4"/>
<text x="118" y="51" text-anchor="middle" font-size="12" class="t-red">0</text>
<line x1="185" y1="28" x2="303" y2="80" stroke="currentColor" stroke-width="1.4"/>
<text x="253" y="51" text-anchor="middle" font-size="12" class="t-blue">1</text>
<rect x="13" y="120" width="34" height="24" rx="6" class="s-green f-green" stroke-width="1.5"/><text x="30" y="136" text-anchor="middle" font-size="11" class="t-green">12</text><text x="30" y="160" text-anchor="middle" font-size="12" fill="currentColor">i</text>
<rect x="89" y="120" width="34" height="24" rx="6" class="s-green f-green" stroke-width="1.5"/><text x="106" y="136" text-anchor="middle" font-size="11" class="t-green">13</text><text x="106" y="160" text-anchor="middle" font-size="12" fill="currentColor">s</text>
<circle cx="68" cy="80" r="15" class="s-purple f-purple" stroke-width="1.5"/><text x="68" y="84" text-anchor="middle" font-size="11" class="t-purple">25</text>
<rect x="166" y="120" width="34" height="24" rx="6" class="s-green f-green" stroke-width="1.5"/><text x="183" y="136" text-anchor="middle" font-size="11" class="t-green">15</text><text x="183" y="160" text-anchor="middle" font-size="12" fill="currentColor">e</text>
<rect x="243" y="276" width="34" height="24" rx="6" class="s-green f-green" stroke-width="1.5"/><text x="260" y="292" text-anchor="middle" font-size="11" class="t-green">1</text><text x="260" y="316" text-anchor="middle" font-size="12" fill="currentColor">t</text>
<rect x="319" y="276" width="34" height="24" rx="6" class="s-green f-green" stroke-width="1.5"/><text x="336" y="292" text-anchor="middle" font-size="11" class="t-green">3</text><text x="336" y="316" text-anchor="middle" font-size="12" fill="currentColor">o</text>
<circle cx="298" cy="236" r="15" class="s-purple f-purple" stroke-width="1.5"/><text x="298" y="240" text-anchor="middle" font-size="11" class="t-purple">4</text>
<rect x="396" y="224" width="34" height="24" rx="6" class="s-green f-green" stroke-width="1.5"/><text x="413" y="240" text-anchor="middle" font-size="11" class="t-green">4</text><text x="413" y="264" text-anchor="middle" font-size="12" fill="currentColor">u</text>
<circle cx="355" cy="184" r="15" class="s-purple f-purple" stroke-width="1.5"/><text x="355" y="188" text-anchor="middle" font-size="11" class="t-purple">8</text>
<rect x="473" y="172" width="34" height="24" rx="6" class="s-green f-green" stroke-width="1.5"/><text x="490" y="188" text-anchor="middle" font-size="11" class="t-green">10</text><text x="490" y="212" text-anchor="middle" font-size="12" fill="currentColor">a</text>
<circle cx="422" cy="132" r="15" class="s-purple f-purple" stroke-width="1.5"/><text x="422" y="136" text-anchor="middle" font-size="11" class="t-purple">18</text>
<circle cx="303" cy="80" r="15" class="s-purple f-purple" stroke-width="1.5"/><text x="303" y="84" text-anchor="middle" font-size="11" class="t-purple">33</text>
<circle cx="185" cy="28" r="15" class="s-purple f-purple" stroke-width="1.5"/><text x="185" y="32" text-anchor="middle" font-size="11" class="t-purple">58</text>
</svg>

<div class="steps">
<div class="st"><b>Decoding, step 1.</b> Decode 011101001100010 using the tree above. Start at the root: read 0 (left), 1 (right): leaf <b>s</b>. Back to root.</div>
<div class="st"><b>Step 2.</b> Read 1, 1, 0, 1: right, right, left, right: leaf <b>u</b>.</div>
<div class="st"><b>Step 3.</b> Read 0, 0: leaf <b>i</b>.</div>
<div class="st"><b>Step 4.</b> Read 1, 1, 0, 0, 0: leaf <b>t</b>.</div>
<div class="st"><b>Step 5.</b> Read 1, 0: leaf <b>e</b>. All 15 bits used: the message is <b>suite</b> (in ASCII it would take 40 bits).</div>
</div>

<div class="wex"><p class="lab">Worked example 3 (from your class slides: E, A, C, T, K, N)</p>
<p class="q">Build the Huffman tree for E 10,000, A 4,000, C 300, T 200, K 100, N 100 and check the slide's 20,700 bits.</p>
<p class="sol">Solution</p>
<ol><li>Merge K100 + N100 = 200.</li>
<li>Merge (KN)200 + T200 = 400.</li>
<li>Merge C300 + 400 = 700.</li>
<li>Merge 700 + A4000 = 4,700.</li>
<li>Merge 4,700 + E10000 = 14,700 (root).</li>
<li>Depths: E 1, A 2, C 3, T 4, K 5, N 5. Total $= 10{,}000 + 8{,}000 + 900 + 800 + 500 + 500 = 20{,}700$.</li></ol>
<p class="ans">Answer: 20,700 bits (average 20,700/14,700 = 1.41 bits/char). With smaller-on-left labelling the codes are E 1, A 01, C 000, T 0011, K 00100, N 00101; the slide's codes E 0, A 10, C 110, T 1110, K 11110, N 11111 come from a different (equally valid) labelling with the same lengths.</p></div>

<svg class="fig" viewBox="0 0 460 328" role="img" aria-label="Huffman tree for E 10000, A 4000, C 300, T 200, K 100, N 100">
<line x1="150" y1="236" x2="110" y2="288" stroke="currentColor" stroke-width="1.4"/>
<text x="121" y="259" text-anchor="middle" font-size="12" class="t-red">0</text>
<line x1="150" y1="236" x2="190" y2="288" stroke="currentColor" stroke-width="1.4"/>
<text x="179" y="259" text-anchor="middle" font-size="12" class="t-blue">1</text>
<line x1="210" y1="184" x2="150" y2="236" stroke="currentColor" stroke-width="1.4"/>
<text x="171" y="207" text-anchor="middle" font-size="12" class="t-red">0</text>
<line x1="210" y1="184" x2="270" y2="236" stroke="currentColor" stroke-width="1.4"/>
<text x="249" y="207" text-anchor="middle" font-size="12" class="t-blue">1</text>
<line x1="120" y1="132" x2="30" y2="184" stroke="currentColor" stroke-width="1.4"/>
<text x="66" y="155" text-anchor="middle" font-size="12" class="t-red">0</text>
<line x1="120" y1="132" x2="210" y2="184" stroke="currentColor" stroke-width="1.4"/>
<text x="174" y="155" text-anchor="middle" font-size="12" class="t-blue">1</text>
<line x1="235" y1="80" x2="120" y2="132" stroke="currentColor" stroke-width="1.4"/>
<text x="168" y="103" text-anchor="middle" font-size="12" class="t-red">0</text>
<line x1="235" y1="80" x2="350" y2="132" stroke="currentColor" stroke-width="1.4"/>
<text x="301" y="103" text-anchor="middle" font-size="12" class="t-blue">1</text>
<line x1="332" y1="28" x2="235" y2="80" stroke="currentColor" stroke-width="1.4"/>
<text x="274" y="51" text-anchor="middle" font-size="12" class="t-red">0</text>
<line x1="332" y1="28" x2="430" y2="80" stroke="currentColor" stroke-width="1.4"/>
<text x="390" y="51" text-anchor="middle" font-size="12" class="t-blue">1</text>
<rect x="13" y="172" width="34" height="24" rx="6" class="s-green f-green" stroke-width="1.5"/><text x="30" y="188" text-anchor="middle" font-size="11" class="t-green">300</text><text x="30" y="212" text-anchor="middle" font-size="12" fill="currentColor">C</text>
<rect x="93" y="276" width="34" height="24" rx="6" class="s-green f-green" stroke-width="1.5"/><text x="110" y="292" text-anchor="middle" font-size="11" class="t-green">100</text><text x="110" y="316" text-anchor="middle" font-size="12" fill="currentColor">K</text>
<rect x="173" y="276" width="34" height="24" rx="6" class="s-green f-green" stroke-width="1.5"/><text x="190" y="292" text-anchor="middle" font-size="11" class="t-green">100</text><text x="190" y="316" text-anchor="middle" font-size="12" fill="currentColor">N</text>
<circle cx="150" cy="236" r="15" class="s-purple f-purple" stroke-width="1.5"/><text x="150" y="240" text-anchor="middle" font-size="11" class="t-purple">200</text>
<rect x="253" y="224" width="34" height="24" rx="6" class="s-green f-green" stroke-width="1.5"/><text x="270" y="240" text-anchor="middle" font-size="11" class="t-green">200</text><text x="270" y="264" text-anchor="middle" font-size="12" fill="currentColor">T</text>
<circle cx="210" cy="184" r="15" class="s-purple f-purple" stroke-width="1.5"/><text x="210" y="188" text-anchor="middle" font-size="11" class="t-purple">400</text>
<circle cx="120" cy="132" r="15" class="s-purple f-purple" stroke-width="1.5"/><text x="120" y="136" text-anchor="middle" font-size="11" class="t-purple">700</text>
<rect x="333" y="120" width="34" height="24" rx="6" class="s-green f-green" stroke-width="1.5"/><text x="350" y="136" text-anchor="middle" font-size="11" class="t-green">4000</text><text x="350" y="160" text-anchor="middle" font-size="12" fill="currentColor">A</text>
<circle cx="235" cy="80" r="15" class="s-purple f-purple" stroke-width="1.5"/><text x="235" y="84" text-anchor="middle" font-size="11" class="t-purple">4700</text>
<rect x="413" y="68" width="34" height="24" rx="6" class="s-green f-green" stroke-width="1.5"/><text x="430" y="84" text-anchor="middle" font-size="11" class="t-green">10000</text><text x="430" y="108" text-anchor="middle" font-size="12" fill="currentColor">E</text>
<circle cx="332" cy="28" r="15" class="s-purple f-purple" stroke-width="1.5"/><text x="332" y="32" text-anchor="middle" font-size="11" class="t-purple">14700</text>
</svg>

<div class="wex"><p class="lab">Worked example 4 (encode a message)</p>
<p class="q">Encode the message BCAADDDCCACACAC using Huffman coding. Compare with 8-bit ASCII and a fixed-length code.</p>
<p class="sol">Solution</p>
<ol><li>Count: A 5, B 1, C 6, D 3 (15 characters).</li>
<li>Merge B1 + D3 = 4; merge 4 + A5 = 9; merge C6 + 9 = 15 (root).</li>
<li>Codes (smaller weight left = 0): C = 0, A = 11, B = 100, D = 101.</li>
<li>Bits: C 6 x 1 + A 5 x 2 + B 1 x 3 + D 3 x 3 = 6 + 10 + 3 + 9 = 28.</li>
<li>ASCII: 15 x 8 = 120 bits. Fixed-length: 4 symbols need 2 bits: 30 bits.</li>
<li>To send the file the receiver also needs the tree (or the code table); for tiny messages that overhead can exceed the saving.</li></ol>
<p class="ans">Answer: 28 bits; saving $1 - 28/120 \approx 76.7\%$ over ASCII, $1 - 28/30 \approx 6.7\%$ over the 2-bit code. Encoded message starts 100 0 11 11 101 ...</p></div>

<div class="wex"><p class="lab">Worked example 5 (probabilities instead of counts)</p>
<p class="q">Symbols A 0.30, B 0.25, C 0.20, D 0.12, E 0.08, F 0.05. Find Huffman codes and the average code length.</p>
<p class="sol">Solution</p>
<ol><li>F0.05 + E0.08 = 0.13. Queue: D0.12, 0.13, C0.20, B0.25, A0.30.</li>
<li>D0.12 + 0.13 = 0.25. Queue: C0.20, B0.25, (DFE)0.25, A0.30.</li>
<li>C0.20 + 0.25 (tie: take the newer tree DFE) = 0.45. Queue: B0.25, A0.30, 0.45.</li>
<li>B0.25 + A0.30 = 0.55. Then 0.45 + 0.55 = 1.00.</li>
<li>Lengths: A 2, B 2, C 2, D 3, E 4, F 4. Codes: C 00, D 010, F 0110, E 0111, B 10, A 11.</li>
<li>$\bar L = 0.30(2) + 0.25(2) + 0.20(2) + 0.12(3) + 0.08(4) + 0.05(4) = 0.6 + 0.5 + 0.4 + 0.36 + 0.32 + 0.2 = 2.38$.</li></ol>
<p class="ans">Answer: average 2.38 bits/symbol against 3 bits for a fixed-length code (20.7 % saving).</p></div>

<div class="tool"><p class="tt">Huffman tree builder <span>enter character:frequency pairs (2 to 12), or type a message and press From text; shows every merge, the tree, codes and savings</span></p>
<div class="row"><label>Frequencies <input data-x="f" value="a:10 e:15 i:12 o:3 u:4 s:13 t:1" style="width:280px"></label> <label>Ties <select data-x="tie"><option value="new">newer tree first (as in slides)</option><option value="old">older tree first</option></select></label></div>
<div class="row"><button class="btn p" data-x="go">Build tree</button> <label>Message <input data-x="msg" value="BCAADDDCCACACAC" style="width:180px"></label> <button class="btn" data-x="txt">From text</button></div>
<div class="out" data-x="steps"></div>
<div class="out" data-x="tree"></div>
<div class="out" data-x="tab"></div>
</div>

<h2>6. Why Huffman's greedy choice is optimal (sketch)</h2>
<ol>
<li>An optimal prefix-code tree is <b>full</b> (every internal node has two children); otherwise a node with one child could be removed, shortening codes.</li>
<li>The two least frequent characters can be placed as <b>sibling leaves at the deepest level</b> of some optimal tree (swapping them with deeper leaves never increases the cost).</li>
<li>Merging them into one "super-character" of weight $f_1 + f_2$ leaves a smaller problem; an optimal tree for it, with the super-character expanded, is optimal for the original (cost differs by exactly $f_1 + f_2$). Induction completes the proof.</li>
</ol>

<div class="box tip"><p class="t">Exam tip</p>
<p>Show the queue after <b>every</b> merge (or draw the forest), label edges 0/1, tabulate character, frequency, code, length, $f \times l$, then give total bits, average length and the comparison with fixed-length coding. State the complexity $O(n \log n)$ with a min-heap.</p></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Merging the two <b>largest</b> weights, or merging a new tree only with the next leaf ("chain" building). Always take the two smallest in the whole queue, which may both be internal nodes.</li>
<li>Forgetting to put the merged tree back into the queue in its correct sorted place.</li>
<li>Computing total bits as (characters) x (rounded average): use $\sum f_i l_i$.</li>
<li>Giving a character a code that is a prefix of another (e.g. 1 and 10): it cannot happen in a correct Huffman tree; if it does, your tree has a character on an internal node.</li>
<li>Saying Huffman coding is lossy. It is lossless.</li>
<li>Using $\log_2 C$ without the ceiling for the fixed-length code (7 characters need 3 bits, not 2.81).</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Greedy method</div><div class="bk">Make the locally best choice at each step, never undo it; optimal only with the greedy-choice property and optimal substructure.</div></div>
<div class="flip"><div class="fr">Prefix code</div><div class="bk">No codeword is a prefix of another, so a bit stream decodes uniquely without separators.</div></div>
<div class="flip"><div class="fr">Huffman greedy step</div><div class="bk">Remove the two smallest-weight trees from the min-queue, join them under a new node of summed weight, insert it back.</div></div>
<div class="flip"><div class="fr">How many merges for C characters?</div><div class="bk">$C - 1$.</div></div>
<div class="flip"><div class="fr">Total bits</div><div class="bk">$B(T) = \sum f(c)\,d_T(c)$: frequency times code length, summed.</div></div>
<div class="flip"><div class="fr">Average code length</div><div class="bk">$\sum f_i l_i / \sum f_i$.</div></div>
<div class="flip"><div class="fr">Huffman time complexity</div><div class="bk">$O(n \log n)$ with a min-heap ($n$ = number of distinct characters).</div></div>
<div class="flip"><div class="fr">Slide example a10 e15 i12 o3 u4 s13 t1</div><div class="bk">146 bits, average 2.52; codes i 00, s 01, e 10, a 111, u 1101, t 11000, o 11001.</div></div>
<div class="flip"><div class="fr">Is the Huffman tree unique?</div><div class="bk">No: ties and 0/1 labelling can differ, but the total bits are always the same minimum.</div></div>
</div>
`,
  quiz: [
    {q: "Huffman coding is an example of which design technique?", o: ["Dynamic programming", "Greedy", "Backtracking", "Divide and conquer"], a: 1, w: "At each step it greedily merges the two least frequent trees and never revises that choice."},
    {q: "In Huffman's algorithm, which two trees are merged at each step?", o: ["The two with the largest weights", "The two with the smallest weights", "The first two in alphabetical order", "The newest tree and the smallest leaf"], a: 1, w: "The two minimum-weight trees in the whole queue (they may both be internal nodes)."},
    {q: "How many merge steps does Huffman's algorithm perform for 7 distinct characters?", o: ["7", "6", "8", "3"], a: 1, w: "Each merge reduces the number of trees by one: from C trees to 1 needs C - 1 = 6 merges."},
    {q: "Which set of codewords is a prefix code?", o: ["0, 01, 11", "1, 10, 11", "00, 01, 1", "0, 00, 001"], a: 2, w: "In {00, 01, 1} no codeword begins another; in the others 0 is a prefix of 01, 1 of 10, 0 of 00."},
    {q: "With frequencies a10 e15 i12 o3 u4 s13 t1, the Huffman total is:", o: ["146 bits", "147 bits", "174 bits", "464 bits"], a: 0, w: "Sum of f x l = 30 + 30 + 24 + 15 + 16 + 26 + 5 = 146 (the slide's 147 comes from rounding the average)."},
    {q: "A file has 6 distinct characters and 14,700 characters in total. A fixed-length code needs:", o: ["14,700 x 2 bits", "14,700 x 3 bits", "14,700 x 6 bits", "14,700 x 8 bits"], a: 1, w: "ceil(log2 6) = 3 bits per character: 44,100 bits."},
    {q: "Time complexity of Huffman's algorithm with a binary min-heap, n distinct characters:", o: ["O(n)", "O(n log n)", "O(n^2)", "O(2^n)"], a: 1, w: "n - 1 iterations, each with two extract-min and one insert, O(log n) each."},
    {q: "Frequencies A5 B1 C6 D3. The Huffman code lengths of A, B, C, D are:", o: ["2, 3, 1, 3", "1, 3, 2, 3", "2, 2, 2, 2", "2, 3, 1, 2"], a: 0, w: "B+D = 4, then 4+A = 9, then C+9: C depth 1, A depth 2, B and D depth 3."},
    {q: "Average code length = 146 bits / 58 characters is approximately:", o: ["2.25", "2.52", "2.81", "3.00"], a: 1, w: "146/58 = 2.517 bits per character."},
    {q: "Using codes i 00, s 01, e 10, a 111, u 1101, t 11000, o 11001, decode 11000 10 111 01 10:", o: ["tease", "toast", "taste", "tasse"], a: 0, w: "11000 = t, 10 = e, 111 = a, 01 = s, 10 = e."},
    {q: "Which statement about Huffman trees is FALSE?", o: ["Characters are stored only at leaves", "Every internal node has two children", "The tree for given frequencies is always unique", "The most frequent character has a shortest code"], a: 2, w: "Ties and 0/1 labelling can give different trees; all have the same minimal total cost."},
    {q: "The greedy rule 'largest coin first' with coins {1, 3, 4} for amount 6 gives:", o: ["2 coins (optimal)", "3 coins (not optimal)", "6 coins", "No solution"], a: 1, w: "4 + 1 + 1 = 3 coins, while 3 + 3 = 2 coins is optimal."},
    {q: "Which problem is NOT solved optimally by its natural greedy rule?", o: ["Fractional knapsack", "Activity selection", "0/1 knapsack", "Minimum spanning tree"], a: 2, w: "0/1 knapsack needs dynamic programming; ratio-greedy can be far from optimal."},
    {q: "Huffman coding gives E 10,000 occurrences a 1-bit code and A 4,000 a 2-bit code, C 300 3 bits, T 200 4 bits, K and N (100 each) 5 bits. Total bits:", o: ["20,700", "44,100", "18,700", "117,600"], a: 0, w: "10,000 + 8,000 + 900 + 800 + 500 + 500 = 20,700."},
    {q: "Spot the error: 'Huffman coding is a lossy method because it shortens the codes of characters.'", o: ["Correct", "Wrong: it is lossless; decoding restores the exact original", "Wrong: it lengthens all codes", "Wrong: it works only on images"], a: 1, w: "Variable-length prefix codes are reversible, so no information is lost."},
    {q: "If a min-heap is replaced by an unsorted array to find the two minima, Huffman's algorithm takes:", o: ["O(n log n)", "O(n^2)", "O(n)", "O(log n)"], a: 1, w: "Each of the n - 1 steps scans the array in O(n)."}
  ],
  exam: [
    {q: "For the frequency table a:10, e:15, i:12, o:3, u:4, s:13, t:1, construct the Huffman tree and determine (1) the Huffman code of each character, (2) the average code length, (3) the total length of the Huffman-encoded message in bits. (10 marks)", m: 10, ans: String.raw`<p><b>Merges (4):</b> t1+o3 = 4; 4+u4 = 8; 8+a10 = 18; i12+s13 = 25; e15+18 = 33; 25+33 = 58.</p>
<p><b>Codes (3)</b> (left 0, right 1):</p>
<div class="tw"><table><tr><th>char</th><th>f</th><th>code</th><th>l</th><th>f x l</th></tr>
<tr><td>a</td><td>10</td><td>111</td><td>3</td><td>30</td></tr><tr><td>e</td><td>15</td><td>10</td><td>2</td><td>30</td></tr><tr><td>i</td><td>12</td><td>00</td><td>2</td><td>24</td></tr><tr><td>o</td><td>3</td><td>11001</td><td>5</td><td>15</td></tr><tr><td>u</td><td>4</td><td>1101</td><td>4</td><td>16</td></tr><tr><td>s</td><td>13</td><td>01</td><td>2</td><td>26</td></tr><tr><td>t</td><td>1</td><td>11000</td><td>5</td><td>5</td></tr>
<tr class="hl"><td>total</td><td>58</td><td></td><td></td><td>146</td></tr></table></div>
<p><b>(2) Average (1.5):</b> 146/58 = 2.52 bits per character. <b>(3) Total (1.5):</b> 146 bits (not 147: the total is $\sum f_i l_i$, a whole number). A fixed 3-bit code would use 174 bits.</p>`},
    {q: "Explain Huffman's algorithm. Why does it produce a prefix code? Write the algorithm and derive its time complexity. (10 marks)", m: 10, ans: String.raw`<p><b>Idea (2):</b> variable-length lossless coding; frequent characters get short codes. The code is read from a full binary tree with characters at leaves (left edge 0, right edge 1).</p>
<p><b>Algorithm (4):</b> create a leaf per character with weight = frequency and insert all into a min-priority queue. Repeat $n-1$ times: x = extract-min, y = extract-min; create z with children x, y and weight x + y; insert z. The last tree is the Huffman tree; codes are root-to-leaf paths.</p>
<p><b>Prefix property (2):</b> every character is a leaf. The code of a character is the path to its leaf; if one code were a prefix of another, the first character's node would lie on the path to the second, i.e. it would be an internal node, a contradiction. Hence decoding is unique.</p>
<p><b>Complexity (2):</b> building the heap $O(n)$; each of the $n-1$ iterations does two extract-min and one insert, $O(\log n)$ each: total $O(n\log n)$. Encoding a file of $N$ characters: $O(N)$ table lookups.</p>`},
    {q: "Find the Huffman codes for the message BCAADDDCCACACAC. Calculate the number of bits required with Huffman coding, with 8-bit ASCII and with a fixed-length code. (5 marks)", m: 5, ans: String.raw`<p>Frequencies: A 5, B 1, C 6, D 3 (15 characters).</p>
<p>Merges: B1+D3 = 4; 4+A5 = 9; C6+9 = 15. Codes: C 0, A 11, B 100, D 101.</p>
<p>Huffman bits = 6(1) + 5(2) + 1(3) + 3(3) = 28. ASCII = 15 x 8 = 120. Fixed-length (4 symbols, 2 bits) = 30.</p>
<p>Saving over ASCII = 1 - 28/120 = 76.7 %.</p>`},
    {q: "Define the greedy method. State the greedy-choice property and optimal substructure. Give one problem where greedy is optimal and one where it is not, with a numerical example. (5 marks)", m: 5, ans: String.raw`<p>Greedy method: build a solution step by step, each time choosing the locally best option and never revising it.</p>
<ul><li><b>Greedy-choice property:</b> a globally optimal solution can be obtained by making the locally optimal choice.</li><li><b>Optimal substructure:</b> the remaining subproblem's optimal solution together with the greedy choice is optimal.</li></ul>
<p><b>Optimal:</b> fractional knapsack, capacity 50, items (60, 10), (100, 20), (120, 30): ratio order gives 60 + 100 + 80 = 240 = optimum. (Huffman coding is also optimal.)</p>
<p><b>Not optimal:</b> coins {1, 3, 4}, amount 6: greedy 4 + 1 + 1 (3 coins) vs optimum 3 + 3 (2 coins).</p>`},
    {q: "Symbols A, B, C, D, E, F occur with probabilities 0.30, 0.25, 0.20, 0.12, 0.08, 0.05. Construct the Huffman tree, give the codes and compute the average code length and the efficiency compared with a fixed-length code. (10 marks)", m: 10, ans: String.raw`<p><b>Merges:</b> F0.05 + E0.08 = 0.13; D0.12 + 0.13 = 0.25; C0.20 + 0.25 = 0.45 (tie at 0.25 broken in favour of the newer tree); B0.25 + A0.30 = 0.55; 0.45 + 0.55 = 1.00.</p>
<div class="tw"><table><tr><th>Symbol</th><th>p</th><th>code</th><th>length</th><th>p x l</th></tr>
<tr><td>A</td><td>0.30</td><td>11</td><td>2</td><td>0.60</td></tr><tr><td>B</td><td>0.25</td><td>10</td><td>2</td><td>0.50</td></tr><tr><td>C</td><td>0.20</td><td>00</td><td>2</td><td>0.40</td></tr><tr><td>D</td><td>0.12</td><td>010</td><td>3</td><td>0.36</td></tr><tr><td>E</td><td>0.08</td><td>0111</td><td>4</td><td>0.32</td></tr><tr><td>F</td><td>0.05</td><td>0110</td><td>4</td><td>0.20</td></tr>
<tr class="hl"><td colspan="4">Average length</td><td>2.38</td></tr></table></div>
<p>Fixed-length: $\lceil\log_2 6\rceil = 3$ bits. Huffman uses 2.38 bits/symbol: a saving of $1 - 2.38/3 = 20.7\%$ (compression ratio $3/2.38 = 1.26$).</p>
<p>(Taking the older tree B on the tie gives C + B = 0.45 and (DEF) + A = 0.55; the code lengths, and so the average 2.38, are unchanged.)</p>`},
    {q: "Using the Huffman codes i = 00, s = 01, e = 10, a = 111, u = 1101, t = 11000, o = 11001, (a) encode the word 'outset' and (b) decode the bit string 011101001100010. Explain why no separator is needed. (5 marks)", m: 5, ans: String.raw`<p>(a) o 11001, u 1101, t 11000, s 01, e 10, t 11000: <b>11001 1101 11000 01 10 11000</b> = 11001110111000011011000 (23 bits; ASCII would need 48).</p>
<p>(b) 01 = s, 1101 = u, 00 = i, 11000 = t, 10 = e: <b>suite</b>.</p>
<p>No separator is needed because the code is a prefix code: while reading bits from the root, the first leaf reached identifies the character with certainty, since no codeword is the beginning of another.</p>`}
  ],
  init: function (root) {
    var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
    function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
    function nm(t) { return t.ch !== undefined ? esc(t.ch) : '(' + t.lab + ')'; }
    function run(pairs) {
      var tie = q('tie').value, Q = [], seq = 0, log = [], i;
      if (pairs.length < 2 || pairs.length > 12) { q('steps').innerHTML = 'Give 2 to 12 characters with positive frequencies.'; q('tree').innerHTML = ''; q('tab').innerHTML = ''; return; }
      pairs.forEach(function (p) { Q.push({ch: p[0], w: p[1], id: seq++, lab: p[0]}); });
      function pick() {
        var b = 0;
        for (var j = 1; j < Q.length; j++) {
          if (Q[j].w < Q[b].w - 1e-12) b = j;
          else if (Math.abs(Q[j].w - Q[b].w) < 1e-12 && (tie === 'new' ? Q[j].id > Q[b].id : Q[j].id < Q[b].id)) b = j;
        }
        return Q.splice(b, 1)[0];
      }
      function r(v) { return Math.round(v * 1e6) / 1e6; }
      while (Q.length > 1) {
        var a = pick(), b = pick();
        var z = {w: r(a.w + b.w), l: a, r: b, id: seq++};
        z.lab = (a.ch !== undefined ? a.ch : a.lab) + (b.ch !== undefined ? b.ch : b.lab);
        Q.push(z);
        log.push('<li>Merge ' + nm(a) + ' ' + a.w + ' + ' + nm(b) + ' ' + b.w + ' = <b>' + z.w + '</b>. Queue: ' + Q.slice().sort(function (x, y) { return x.w - y.w; }).map(function (t) { return nm(t) + ' ' + t.w; }).join(', ') + '</li>');
      }
      var T = Q[0], codes = [], leaves = 0;
      function walk(t, c, d) {
        t.d = d;
        if (t.ch !== undefined) { t.x = leaves++; codes.push({ch: t.ch, w: t.w, c: c || '0'}); return; }
        walk(t.l, c + '0', d + 1); walk(t.r, c + '1', d + 1); t.x = (t.l.x + t.r.x) / 2;
      }
      walk(T, '', 0);
      q('steps').innerHTML = '<p>Merges (smaller first = left child = 0):</p><ol>' + log.join('') + '</ol>';
      var maxd = 0; (function md(t) { if (t.d > maxd) maxd = t.d; if (t.l) { md(t.l); md(t.r); } })(T);
      var W = Math.max(300, leaves * 56 + 40), H = maxd * 56 + 80, dx = (W - 60) / Math.max(1, leaves - 1);
      var s = '<svg class="fig" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Huffman tree">';
      function X(t) { return 30 + t.x * dx; } function Y(t) { return 26 + t.d * 56; }
      (function ed(t) { if (!t.l) return; [t.l, t.r].forEach(function (c, k) { s += '<line x1="' + X(t) + '" y1="' + Y(t) + '" x2="' + X(c) + '" y2="' + Y(c) + '" stroke="currentColor" stroke-width="1.3"/><text x="' + ((X(t) + X(c)) / 2 + (k ? 8 : -8)) + '" y="' + ((Y(t) + Y(c)) / 2 - 3) + '" text-anchor="middle" font-size="12" class="' + (k ? 't-blue' : 't-red') + '">' + k + '</text>'; ed(c); }); })(T);
      (function nd(t) {
        if (t.l) { s += '<circle cx="' + X(t) + '" cy="' + Y(t) + '" r="15" class="s-purple f-purple" stroke-width="1.5"/><text x="' + X(t) + '" y="' + (Y(t) + 4) + '" text-anchor="middle" font-size="10" class="t-purple">' + t.w + '</text>'; nd(t.l); nd(t.r); }
        else s += '<rect x="' + (X(t) - 18) + '" y="' + (Y(t) - 12) + '" width="36" height="24" rx="6" class="s-green f-green" stroke-width="1.5"/><text x="' + X(t) + '" y="' + (Y(t) + 4) + '" text-anchor="middle" font-size="10" class="t-green">' + t.w + '</text><text x="' + X(t) + '" y="' + (Y(t) + 28) + '" text-anchor="middle" font-size="12" fill="currentColor">' + esc(t.ch) + '</text>';
      })(T);
      s += '</svg>';
      q('tree').innerHTML = s;
      var tot = 0, n = 0, h = '<div class="tw"><table><tr><th>char</th><th>freq</th><th>code</th><th>length</th><th>f x l</th></tr>';
      codes.sort(function (x, y) { return y.w - x.w; }).forEach(function (c) { var fl = r(c.w * c.c.length); tot = r(tot + fl); n = r(n + c.w); h += '<tr><td>' + esc(c.ch) + '</td><td>' + c.w + '</td><td>' + c.c + '</td><td>' + c.c.length + '</td><td>' + fl + '</td></tr>'; });
      var fixedBits = Math.ceil(Math.log(codes.length) / Math.LN2);
      h += '<tr class="hl"><td>total</td><td>' + n + '</td><td></td><td></td><td>' + tot + '</td></tr></table></div>';
      h += '<p>Average code length = ' + tot + ' / ' + n + ' = <b>' + (tot / n).toFixed(3) + '</b> bits per character. Fixed-length code: ' + fixedBits + ' bits per character = ' + r(fixedBits * n) + ' bits; 8-bit ASCII = ' + r(8 * n) + ' bits.';
      h += ' Saving over fixed-length: ' + (100 * (1 - tot / (fixedBits * n))).toFixed(1) + ' %; over ASCII: ' + (100 * (1 - tot / (8 * n))).toFixed(1) + ' %.</p>';
      q('tab').innerHTML = h;
    }
    function fromPairs() {
      var parts = q('f').value.split(/[\s,]+/).filter(function (t) { return t !== ''; }), pairs = [], seen = {};
      parts.forEach(function (t) { var m = t.split(':'); var v = Number(m[1]); if (m.length === 2 && m[0] !== '' && v > 0 && !seen[m[0]]) { seen[m[0]] = 1; pairs.push([m[0], v]); } });
      run(pairs);
    }
    function fromText() {
      var s = q('msg').value, cnt = {}, order = [];
      for (var i = 0; i < s.length; i++) { var c = s[i] === ' ' ? 'sp' : s[i]; if (!cnt[c]) { cnt[c] = 0; order.push(c); } cnt[c]++; }
      q('f').value = order.map(function (c) { return c + ':' + cnt[c]; }).join(' ');
      run(order.map(function (c) { return [c, cnt[c]]; }));
    }
    q('go').addEventListener('click', fromPairs);
    q('txt').addEventListener('click', fromText);
    q('tie').addEventListener('change', fromPairs);
    fromPairs();
  }
});

