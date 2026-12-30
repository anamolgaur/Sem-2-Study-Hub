/* DSA Module 6: IIT and BITS-style challenge set (original questions in their style, linked to the hub lessons) */
COURSE.lessons.push({
  id: 'm6-10',
  mod: 6,
  title: "IIT and BITS-style challenge set: analysis, hashing, trees and graphs",
  min: 75,
  hy: true,
  html: String.raw`
<p class="lead">Questions written in the style of BITS Pilani's CS F211 (Data Structures and Algorithms) and IIT data structures courses. They cover the same structures as your syllabus, but ask you to prove a bound, count exact probes or rotations, or decide whether something is possible at all. Every answer here was checked by running code.</p>
<div class="box tip"><p class="t">Where these questions come from</p><ul><li><b>BITS Pilani, CS F211 Data Structures and Algorithms</b>: Goodrich and Tamassia in C++: amortised analysis of growable arrays, stacks and queues, trees, heaps, hash tables, search trees, sorting lower bounds, KMP, dynamic programming and graph algorithms.</li><li><b>IIT Kharagpur, Programming and Data Structures</b>: Short tracing questions on stacks, queues and linked lists, and fill-in-the-blank programs.</li><li><b>IIT Kanpur, ESC101 labs</b>: Programming problems with hidden test cases, like the Code lab problems linked below.</li></ul><p>The questions are written fresh in the style of those courses, not copied from their papers. Each one is tied to the lesson in this hub that teaches it, and the answers use the same methods and notation as your own course.</p></div>
<h2>How this fits your course</h2><p>Each question below starts with a link to the lesson it builds on. If a question feels hard, open that lesson first, then come back.</p><div class="tw"><table><tr><th class="l">Your module</th><th class="l">Lessons these questions use</th></tr><tr><td class="l">1. Linear data structures: stacks and queues</td><td class="l"><a href="#m1-2">1.2 Stack ADT and its array implementation</a></td></tr><tr><td class="l">3. Sorting and searching</td><td class="l"><a href="#m3-1">3.1 Algorithms and their analysis: time and space complexity, step counts</a>, <a href="#m3-3">3.3 Analysing loops and recursive algorithms</a>, <a href="#m3-4">3.4 Solving recurrences: substitution, recursion tree and master theorem</a>, <a href="#m3-10">3.10 Comparing sorting algorithms: complexity table, stability, lower bound and lab program</a>, <a href="#m3-13">3.13 Collision resolution: chaining and open addressing</a></td></tr><tr><td class="l">4. Non-linear data structures</td><td class="l"><a href="#m4-7">4.7 BST deletion (three cases), k-th smallest and other BST functions</a>, <a href="#m4-8">4.8 Heaps: max heap, min heap, insertion, deletion, heapify</a>, <a href="#m4-10">4.10 AVL trees: balance factor, rotations and insertion</a>, <a href="#m4-18">4.18 Kruskal's algorithm and union-find</a>, <a href="#m4-19">4.19 Single-source shortest paths: Dijkstra's algorithm</a></td></tr><tr><td class="l">5. Algorithm design techniques</td><td class="l"><a href="#m5-2">5.2 Dynamic programming: principles, memoization vs tabulation, Fibonacci and LCS</a></td></tr></table></div>
<div class="box warn"><p class="t">What IIT and BITS ask that your course touches only lightly</p><ul><li><b>Amortised analysis.</b> Why pushing onto a doubling array is O(1) on average even though one push can cost O(n). BITS spends a lecture on it; it explains how <code>std::vector</code> works.</li><li><b>Lower bound for comparison sorting.</b> No comparison sort can beat about $\log_2(n!) \approx n\log_2 n$ comparisons in the worst case. You may be asked to prove it with a decision tree.</li><li><b>The master theorem's extra case.</b> The basic master theorem does not cover $T(n) = 2T(n/2) + n\log n$. The extended version gives $\Theta(n\log^2 n)$.</li><li><b>String matching (KMP) and LCS.</b> BITS covers the KMP failure function and longest common subsequence. Your Module 5 covers DP, so LCS is a good extra practice problem.</li></ul></div>
<h2>Module 1: Linear data structures: stacks and queues</h2>
<div class="box exam"><p class="t">Q1. Which stack permutations are possible? (5 marks) <span class="tag">BITS CS F211 style</span></p><p>The numbers 1, 2, 3, 4, 5 arrive in that order. Each one is pushed onto a stack, and you may pop at any time; popped numbers form the output. Which of these outputs are possible? (a) 3 2 5 4 1 (b) 4 3 5 1 2. (c) How many different outputs are possible for 1, 2, 3, 4?</p><p><small>Learn it first: <a href="#m1-2">1.2 Stack ADT and its array implementation</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li>(a) Push 1, 2, 3, pop 3, pop 2. Push 4, 5, pop 5, pop 4, pop 1. Possible.</li><li>(b) Push 1 to 4, pop 4, pop 3. The stack now holds 1, 2 with 2 on top. Push 5, pop 5. The next output must be 2, but 1 is asked for and it is under 2. Impossible.</li><li>Rule: after popping x, every number smaller than x that is still in the stack must come out in decreasing order.</li><li>(c) The count is the Catalan number $C_n = \frac{1}{n+1}\binom{2n}{n}$. For $n = 4$: $\frac{1}{5}\binom{8}{4} = \frac{70}{5} = 14$.</li></ol><p class="ans">Answer: (a) possible (b) impossible (c) 14. Check your rule in the Code lab problem "Valid stack permutation".</p></div></div></div>
<h2>Module 3: Sorting and searching</h2>
<div class="box exam"><p class="t">Q2. Amortised cost of a doubling array (5 marks) <span class="tag">BITS CS F211 style</span></p><p>A stack is stored in an array that starts with capacity 1. When a push finds the array full, a new array of twice the size is made and all elements are copied across. (a) How many element copies happen during the first 17 pushes? (b) Show that the average cost per push stays below 3.</p><p><small>Learn it first: <a href="#m3-1">3.1 Algorithms and their analysis: time and space complexity, step counts</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li>Resizes happen when pushing element 2, 3, 5, 9 and 17 (the array was full at sizes 1, 2, 4, 8, 16).</li><li>Copies at those resizes: $1 + 2 + 4 + 8 + 16 = 31$.</li><li>In general, for $n$ pushes the copies are at most $1 + 2 + 4 + \dots + n/2 + n &lt; 2n$.</li><li>Each push also writes one element, which is $n$ writes in all.</li><li>Total work $&lt; n + 2n = 3n$, so the average (amortised) cost per push is less than 3, which is O(1).</li></ol><p class="ans">Answer: (a) 31 copies. (b) Total work is below 3n for n pushes, so each push is O(1) amortised.</p></div></div></div>
<div class="box exam"><p class="t">Q3. Recurrences the basic master theorem misses (6 marks) <span class="tag">BITS CS F211 style</span></p><p>Find tight bounds: (a) $T(n) = 3T(n/4) + n$ (b) $T(n) = 2T(n/2) + n\log n$ (c) $T(n) = T(n-1) + n$.</p><p><small>Learn it first: <a href="#m3-4">3.4 Solving recurrences: substitution, recursion tree and master theorem</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li>(a) $a = 3, b = 4$, so $n^{\log_4 3} \approx n^{0.79}$. $f(n) = n$ grows faster (case 3), and $3(n/4) \le c\,n$ with $c = 3/4$. So $\Theta(n)$.</li><li>(b) $n^{\log_2 2} = n$, and $f(n) = n\log n$ is bigger, but only by a log factor, not by $n^\epsilon$. The basic theorem does not apply.</li><li>Recursion tree for (b): level $i$ has $2^i$ calls each costing $(n/2^i)\log(n/2^i)$, so the level costs $n(\log n - i)$.</li><li>Adding over $\log n$ levels: $n\sum_{i=0}^{\log n}(\log n - i) \approx \frac{n\log^2 n}{2}$. So $\Theta(n\log^2 n)$.</li><li>(c) Unroll: $T(n) = n + (n-1) + \dots + 1 = \frac{n(n+1)}{2}$, so $\Theta(n^2)$. This is the worst case of quicksort.</li></ol><p class="ans">Answer: (a) $\Theta(n)$ (b) $\Theta(n\log^2 n)$ (c) $\Theta(n^2)$</p></div></div></div>
<div class="box exam"><p class="t">Q4. A loop that looks like n log n (4 marks) <span class="tag">IIT quiz style</span></p><p>Give the exact number of times <code>x++</code> runs for $n = 64$, and the order of growth.</p><pre><code>for (i = n; i &gt; 0; i /= 2)
    for (j = 0; j &lt; i; j++)
        x++;</code></pre><p><small>Learn it first: <a href="#m3-3">3.3 Analysing loops and recursive algorithms</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li>i takes the values 64, 32, 16, 8, 4, 2, 1, and the inner loop runs i times.</li><li>Total: $64 + 32 + 16 + 8 + 4 + 2 + 1 = 127$.</li><li>In general $n + n/2 + n/4 + \dots &lt; 2n$.</li><li>The outer loop runs log n times, but the work halves each time, so it is $\Theta(n)$, not $\Theta(n\log n)$.</li></ol><p class="ans">Answer: 127 times; $\Theta(n)$.</p></div></div></div>
<div class="box exam"><p class="t">Q5. Linear probing: final table and probe counts (6 marks) <span class="tag">BITS CS F211 style</span></p><p>Insert 22, 1, 13, 11, 24, 33, 18, 42, 31 (in that order) into a table of size 11 with $h(k) = k \bmod 11$ and linear probing. Show the final table and the total number of probes (count the first look as 1).</p><p><small>Learn it first: <a href="#m3-13">3.13 Collision resolution: chaining and open addressing</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li>22 → 0. 1 → 1. 13 → 2. Each lands first time (1 probe each).</li><li>11 → 0 is taken, try 1, 2 (taken), 3 is free. 4 probes.</li><li>24 → 2 taken, 3 taken, 4 free. 3 probes.</li><li>33 → 0, 1, 2, 3, 4 taken, 5 free. 6 probes. This is primary clustering: one long run keeps growing.</li><li>18 → 7 (1 probe). 42 → 9 (1 probe). 31 → 9 taken, 10 free (2 probes).</li><li>Final table, slots 0 to 10: 22, 1, 13, 11, 24, 33, –, 18, –, 42, 31.</li><li>Total probes: 1 + 1 + 1 + 4 + 3 + 6 + 1 + 1 + 2 = 20, which is 20/9 ≈ 2.2 per key.</li></ol><p class="ans">Answer: Table: [22, 1, 13, 11, 24, 33, –, 18, –, 42, 31], 20 probes in total.</p></div></div></div>
<div class="box exam"><p class="t">Q6. Lower bound for sorting five items (4 marks) <span class="tag">BITS CS F211 style</span></p><p>Prove that any comparison-based sort needs at least 7 comparisons in the worst case to sort 5 distinct items.</p><p><small>Learn it first: <a href="#m3-10">3.10 Comparing sorting algorithms: complexity table, stability, lower bound and lab program</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li>Any comparison sort can be drawn as a binary decision tree: each node is one comparison, each leaf is one final order.</li><li>There are $5! = 120$ possible orders, and each must be a different leaf.</li><li>A binary tree of height $h$ has at most $2^h$ leaves, so we need $2^h \ge 120$.</li><li>$2^6 = 64 &lt; 120 \le 128 = 2^7$, so $h \ge 7$.</li><li>In general $h \ge \log_2(n!) = \Theta(n\log n)$, which is why merge sort and heap sort are optimal.</li></ol><p class="ans">Answer: At least $\lceil\log_2 120\rceil = 7$ comparisons.</p></div></div></div>
<h2>Module 4: Non-linear data structures</h2>
<div class="box exam"><p class="t">Q7. BST: delete the root twice (5 marks) <span class="tag">IIT quiz style</span></p><p>Insert 50, 30, 70, 20, 40, 60, 80, 35, 45, 65 into an empty BST. Delete 50, then delete 30, each time replacing a node with two children by its inorder successor. (Your course allows the successor or the predecessor; say which one you use, because the answers differ.) Give the preorder traversal after each deletion.</p><p><small>Learn it first: <a href="#m4-7">4.7 BST deletion (three cases), k-th smallest and other BST functions</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li>Preorder of the tree as built: 50 30 20 40 35 45 70 60 65 80.</li><li>Delete 50 (two children). Its inorder successor is the smallest key in the right subtree: 60. Copy 60 into the root, then delete 60 from the right subtree; 60 had one child (65), which moves up.</li><li>Preorder now: 60 30 20 40 35 45 70 65 80.</li><li>Delete 30 (two children). Successor: smallest in its right subtree, which is 35 (a leaf). Copy 35 up and remove the leaf.</li><li>Preorder now: 60 35 20 40 45 70 65 80.</li></ol><p class="ans">Answer: After deleting 50: 60 30 20 40 35 45 70 65 80. After deleting 30: 60 35 20 40 45 70 65 80.</p></div></div></div>
<div class="box exam"><p class="t">Q8. Build a max heap bottom-up, then delete the max (5 marks) <span class="tag">BITS CS F211 style</span></p><p>Build a max heap from a[1..9] = [4, 10, 3, 5, 1, 8, 9, 2, 7] using bottom-up heapify, as in your course: call <code>heapify(a, 9, i)</code> for i = 4, 3, 2, 1. Give the array and the number of swaps. Then delete the maximum and give the array.</p><p><small>Learn it first: <a href="#m4-8">4.8 Heaps: max heap, min heap, insertion, deletion, heapify</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li>Positions run from 1 (the course leaves a[0] unused). Children of i are 2i and 2i + 1; the internal nodes are 1 to ⌊9/2⌋ = 4.</li><li>i = 4 (value 5): children a[8] = 2 and a[9] = 7. Swap with 7. [4, 10, 3, 7, 1, 8, 9, 2, 5]</li><li>i = 3 (value 3): children 8 and 9. Swap with 9. [4, 10, 9, 7, 1, 8, 3, 2, 5]</li><li>i = 2 (value 10): children 7 and 1. Already bigger, no swap.</li><li>i = 1 (value 4): swap with 10 (now at position 2), then with 7 (position 4), then with 5 (position 8). [10, 7, 9, 5, 1, 8, 3, 2, 4]</li><li>Swaps: 1 + 1 + 0 + 3 = 5. Bottom-up building is O(n), cheaper than n separate inserts.</li><li>delete_max: save a[1] = 10, move a[9] = 4 to position 1, n = 8, then heapify from 1: swap with 9 (position 3), then with 8 (position 6). [9, 7, 8, 5, 1, 4, 3, 2]</li></ol><p class="ans">Answer: Heap [10, 7, 9, 5, 1, 8, 3, 2, 4] after 5 swaps; after deleting 10: [9, 7, 8, 5, 1, 4, 3, 2].</p></div></div></div>
<div class="box exam"><p class="t">Q9. AVL: one sequence, all four rotations (6 marks) <span class="tag">BITS CS F211 style</span></p><p>Insert 10, 20, 30, 25, 28, 27, 5 into an empty AVL tree. Name every rotation (LL, RR, LR, RL) and the node where it happens. Give the final preorder.</p><p><small>Learn it first: <a href="#m4-10">4.10 AVL trees: balance factor, rotations and insertion</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li>10, 20, 30: node 10 has balance −2 and the new key went right-right. RR rotation at 10. Tree: 20(10, 30).</li><li>25 goes under 30 on the left. Balanced. 28 goes 30 → 25 → right. Node 30 has balance +2, path left-right: LR rotation at 30. Tree: 20(10, 28(25, 30)).</li><li>27 goes 20 → 28 → 25 → right. Node 20 has balance −2, path right-left: RL rotation at 20. Tree: 25(20(10), 28(27, 30)).</li><li>5 goes 25 → 20 → 10 → left. Node 20 has balance +2, path left-left: LL rotation at 20. Tree: 25(10(5, 20), 28(27, 30)).</li></ol><p class="ans">Answer: RR at 10, LR at 30, RL at 20, LL at 20. Final preorder: 25 10 5 20 28 27 30.</p></div></div></div>
<div class="box exam"><p class="t">Q10. Dijkstra and Kruskal on the same graph (8 marks) <span class="tag">IIT quiz style</span></p><p>Undirected weighted graph: A–B 4, A–C 1, B–C 2, B–D 5, C–D 8, C–E 10, D–E 2, D–F 6, E–F 3. (a) Run Dijkstra from A: give the order vertices are finalised and their distances. (b) Find a minimum spanning tree with Kruskal's algorithm and its weight.</p><p><small>Learn it first: <a href="#m4-19">4.19 Single-source shortest paths: Dijkstra's algorithm</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li>(a) Start: A = 0. Finalise A, update C = 1, B = 4.</li><li>Finalise C (1). Update B to 1 + 2 = 3, D = 9, E = 11.</li><li>Finalise B (3). Update D to 3 + 5 = 8.</li><li>Finalise D (8). Update E to 8 + 2 = 10, F = 14.</li><li>Finalise E (10). Update F to 10 + 3 = 13. Finalise F (13).</li><li>(b) Sort edges: A–C 1, B–C 2, D–E 2, E–F 3, A–B 4, B–D 5, D–F 6, C–D 8, C–E 10.</li><li>Take A–C, B–C, D–E, E–F. Skip A–B (A and B already joined). Take B–D, which joins the two groups. Five edges for six vertices: done.</li><li>Weight: 1 + 2 + 2 + 3 + 5 = 13.</li></ol><p class="ans">Answer: (a) A 0, C 1, B 3, D 8, E 10, F 13. (b) MST {A–C, B–C, D–E, E–F, B–D}, weight 13. The shortest-path tree and the MST are different trees.</p></div></div></div>
<h2>Module 5: Algorithm design techniques</h2>
<div class="box exam"><p class="t">Q11. LCS by dynamic programming (6 marks) <span class="tag">BITS CS F211 style</span></p><p>Find the length of a longest common subsequence of PRESIDENT and PROVIDENCE, and one such subsequence. State the recurrence you use.</p><p><small>Learn it first: <a href="#m5-2">5.2 Dynamic programming: principles, memoization vs tabulation, Fibonacci and LCS</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li>Let $L[i][j]$ be the LCS length of the first i letters of X and the first j letters of Y.</li><li>If $X_i = Y_j$: $L[i][j] = L[i-1][j-1] + 1$. Otherwise $L[i][j] = \max(L[i-1][j], L[i][j-1])$. $L[0][j] = L[i][0] = 0$.</li><li>Fill the 9 × 10 table row by row. The bottom-right cell is 6.</li><li>Trace back from the bottom-right: when the letters match, take the letter and go diagonally; otherwise go toward the larger neighbour.</li><li>One LCS: P R I D E N.</li></ol><p class="ans">Answer: Length 6, for example PRIDEN. Time and space O(mn).</p></div></div></div>
<div class="box exam"><p class="t">Q12. KMP failure function (4 marks) <span class="tag">BITS CS F211 style</span></p><p>Compute the KMP failure (prefix) function for the pattern <code>ababaca</code>. π[i] is the length of the longest proper prefix of the pattern that is also a suffix of its first i + 1 letters.</p><p><small>Learn it first: <a href="#m5-2">5.2 Dynamic programming: principles, memoization vs tabulation, Fibonacci and LCS</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li>a: no proper prefix, π = 0.</li><li>ab: 0. aba: "a" is both prefix and suffix, π = 1. abab: "ab", π = 2. ababa: "aba", π = 3.</li><li>ababac: c matches nothing, π = 0.</li><li>ababaca: "a", π = 1.</li><li>KMP uses π so that after a mismatch it never moves backwards in the text, giving O(n + m) matching.</li></ol><p class="ans">Answer: π = 0 0 1 2 3 0 1</p></div></div></div>
<h2>Code lab challenges</h2><p>Lab problems in the style of IIT Kanpur's ESC101 and BITS labs: your program is run against several hidden test cases, including edge cases like a single element or all-equal values. Press <b>Submit</b> in the Code lab to check.</p><div class="tw"><table><tr><th class="l">Problem</th><th class="l">Style</th><th class="l">Open</th></tr>
<tr><td class="l"><b>Valid stack permutation</b><br>The numbers 1 to n are pushed onto a stack in order, and you may pop at any time. Read <code>n</code> and an output sequence; print <code>YES</code> if the stack can produce it, else <code>NO</code>.</td><td class="l">BITS CS F211</td><td class="l"><a class="btn" href="../code.html#prob=ib-stackperm">✎ Solve</a></td></tr>
<tr><td class="l"><b>Next greater element</b><br>Read <code>n</code> and <code>n</code> integers. For each, print the first bigger number to its right, or <code>-1</code>. Aim for O(n) with a stack.</td><td class="l">BITS CS F211</td><td class="l"><a class="btn" href="../code.html#prob=ib-nge">✎ Solve</a></td></tr>
<tr><td class="l"><b>Count inversions</b><br>Read <code>n</code> and <code>n</code> integers. Print the number of pairs i &lt; j with a[i] &gt; a[j]. Aim for O(n log n) by changing merge sort.</td><td class="l">BITS CS F211</td><td class="l"><a class="btn" href="../code.html#prob=ib-inv">✎ Solve</a></td></tr>
</table></div>
<div class="box note"><p class="t">Next step</p><p>Do the quiz below, then try the exam questions with a timer: about 1.5 minutes per mark, as in your CATs. They also appear in the Practice centre under the lessons they test.</p></div>
`,
  quiz: [
 {
  "q": "A doubling array starts at capacity 1. How many element copies are made during 17 pushes?",
  "o": [
   "31",
   "32",
   "17",
   "16"
  ],
  "a": 0,
  "w": "Resizes at sizes 1, 2, 4, 8, 16 copy 1 + 2 + 4 + 8 + 16 = 31 elements."
 },
 {
  "q": "Push 1, 2, 3, 4, 5 in order, popping whenever you like. Which output is impossible?",
  "o": [
   "5 4 3 2 1",
   "4 3 5 1 2",
   "1 2 3 4 5",
   "3 2 5 4 1"
  ],
  "a": 1,
  "w": "After 4 3 5, the stack holds 1 under 2, so 2 must come out before 1."
 },
 {
  "q": "$T(n) = 2T(n/2) + n\\log n$ is",
  "o": [
   "$\\Theta(n)$",
   "$\\Theta(n^2)$",
   "$\\Theta(n\\log n)$",
   "$\\Theta(n\\log^2 n)$"
  ],
  "a": 3,
  "w": "Each of the log n levels of the recursion tree costs about n log n minus a bit, adding to n log² n."
 },
 {
  "q": "<code>for (i = n; i &gt; 0; i /= 2) for (j = 0; j &lt; i; j++) x++;</code> runs in",
  "o": [
   "$\\Theta(n)$",
   "$\\Theta(n^2)$",
   "$\\Theta(n\\log n)$",
   "$\\Theta(\\log n)$"
  ],
  "a": 0,
  "w": "n + n/2 + n/4 + … is less than 2n."
 },
 {
  "q": "Table size 11, $h(k) = k \\bmod 11$, linear probing. After inserting 22, 1, 13, where does 11 go?",
  "o": [
   "Slot 1",
   "Slot 0",
   "Slot 4",
   "Slot 3"
  ],
  "a": 3,
  "w": "Slots 0, 1 and 2 are taken, so 11 probes to 3."
 },
 {
  "q": "The best lower bound on worst-case comparisons to sort 5 items is",
  "o": [
   "6",
   "7",
   "10",
   "5"
  ],
  "a": 1,
  "w": "5! = 120 leaves need a tree of height at least ⌈log₂120⌉ = 7."
 },
 {
  "q": "Inserting 1, 2, 3, 4, 5, 6, 7 into an empty AVL tree causes how many rotations?",
  "o": [
   "0",
   "3",
   "6",
   "4"
  ],
  "a": 3,
  "w": "RR rotations happen after inserting 3, 5, 6 and 7, ending with a perfect tree rooted at 4."
 },
 {
  "q": "Building a max heap bottom-up from n items takes",
  "o": [
   "O(n)",
   "O(n²)",
   "O(log n)",
   "O(n log n)"
  ],
  "a": 0,
  "w": "Most nodes are near the bottom and sift down only a little. The total work adds to less than 2n."
 },
 {
  "q": "The KMP failure function of <code>aabaaab</code> is",
  "o": [
   "0 0 1 2 2 3 4",
   "0 1 0 1 2 3 3",
   "0 1 0 1 2 2 3",
   "0 1 0 0 1 2 3"
  ],
  "a": 2,
  "w": "After aabaa the border is \"aa\" (2); aabaaa still has border \"aa\" (2); aabaaab has \"aab\" (3)."
 },
 {
  "q": "In Kruskal's algorithm an edge is skipped when",
  "o": [
   "It touches a finished vertex",
   "It is heavier than the previous edge",
   "It was used by Dijkstra",
   "Its two ends are already in the same component"
  ],
  "a": 3,
  "w": "Taking it would form a cycle. Union-find checks this quickly."
 }
],
  exam: [
 {
  "q": "A stack uses a growable array that doubles when full, starting at capacity 1. Show that n pushes cost O(n) in total, so each push is O(1) amortised. (5 marks)",
  "m": 5,
  "ans": "<p>Resizes happen at sizes 1, 2, 4, …, up to the largest power of 2 below n, and each copies that many elements.</p><p>Copies ≤ 1 + 2 + 4 + … + n &lt; 2n. Writes for the pushes themselves = n.</p><p>Total &lt; 3n = O(n), so the average per push is below 3, which is O(1) amortised, even though a single push can cost O(n).</p>"
 },
 {
  "q": "Insert 22, 1, 13, 11, 24, 33, 18, 42, 31 into a hash table of size 11 using $h(k) = k \\bmod 11$ with (a) linear probing and (b) quadratic probing $h(k) + i^2$. Show both final tables. (8 marks)",
  "m": 8,
  "ans": "<p>(a) Linear: [22, 1, 13, 11, 24, 33, –, 18, –, 42, 31], with 20 probes in total.</p><p>(b) Quadratic: 22 → 0, 1 → 1, 13 → 2, 11 → 0, 1, then 0 + 4 = 4. 24 → 2, then 3. 33 → 0, 1, 4, then 0 + 9 = 9. 18 → 7. 42 → 9 taken, then 10. 31 → 9, 10, 9 + 4 = 13 mod 11 = 2, 9 + 9 = 18 mod 11 = 7, 9 + 16 = 25 mod 11 = 3, 9 + 25 = 34 mod 11 = 1, … every slot it tries is full.</p><p>Final quadratic table: [22, 1, 13, 24, 11, –, –, 18, –, 33, 42]; 31 cannot be placed even though slots 5, 6 and 8 are empty. Quadratic probing only guarantees a free slot when the table is less than half full.</p>"
 },
 {
  "q": "Insert 10, 20, 30, 25, 28, 27, 5 into an AVL tree. Draw the tree after each rotation and name the rotation. (8 marks)",
  "m": 8,
  "ans": "<p>RR at 10 → 20(10, 30). LR at 30 (after 28) → 20(10, 28(25, 30)). RL at 20 (after 27) → 25(20(10), 28(27, 30)). LL at 20 (after 5) → 25(10(5, 20), 28(27, 30)).</p><p>Final preorder 25 10 5 20 28 27 30; height 2.</p>"
 },
 {
  "q": "Prove that every comparison-based sorting algorithm needs $\\Omega(n\\log n)$ comparisons in the worst case. (6 marks)",
  "m": 6,
  "ans": "<p>Model the algorithm as a binary decision tree. Each internal node is a comparison and each leaf is one output order.</p><p>All n! orders must appear as different leaves, and a tree of height h has at most $2^h$ leaves, so $h \\ge \\log_2(n!)$.</p><p>$n! \\ge (n/2)^{n/2}$, so $\\log_2(n!) \\ge \\frac{n}{2}\\log_2\\frac{n}{2} = \\Omega(n\\log n)$.</p>"
 },
 {
  "q": "Write the dynamic programming recurrence for the longest common subsequence of X (length m) and Y (length n), give its time complexity, and find the LCS length of PRESIDENT and PROVIDENCE. (6 marks)",
  "m": 6,
  "ans": "<p>$L[i][j] = 0$ if i = 0 or j = 0; $L[i-1][j-1] + 1$ if $X_i = Y_j$; otherwise $\\max(L[i-1][j], L[i][j-1])$.</p><p>The table has (m + 1)(n + 1) cells, each filled in O(1): O(mn) time and space.</p><p>For PRESIDENT and PROVIDENCE the answer is 6, for example P R I D E N.</p>"
 }
]
});
