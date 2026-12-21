/* BAITE102 DSA Module 3: m3-8, m3-9, m3-10 */
COURSE.lessons.push({
  id: "m3-8",
  mod: 3,
  title: "Quick sort: partitioning, dry run and analysis",
  min: 55,
  hy: true,
  html: String.raw`
<p class="lead">Quick sort (C. A. R. Hoare, 1962) is a divide-and-conquer sort: pick a pivot, partition the array so that smaller elements are on its left and larger ones on its right, then sort the two sides recursively. It is in-place and usually the fastest sort in practice, but its worst case is quadratic.</p>

<h2>1. The idea</h2>
<ol>
<li><b>Divide:</b> choose a pivot (here the first element, a[low]) and <b>partition</b> a[low..high] so that the pivot lands at its final index p, with every element of a[low..p-1] $\le$ pivot and every element of a[p+1..high] $&gt;$ pivot.</li>
<li><b>Conquer:</b> quick sort a[low..p-1] and a[p+1..high] recursively.</li>
<li><b>Combine:</b> nothing to do: once both sides are sorted, the whole range is sorted.</li>
</ol>
<svg viewBox="0 0 460 70" class="fig" role="img" aria-label="After partition: elements less than or equal to pivot on the left, pivot at index p, elements greater than pivot on the right" style="max-width:460px"><rect x="10" y="12" width="190" height="32" class="s-blue f-blue" stroke-width="2"/><text x="105" y="33" class="t-blue" font-size="12" text-anchor="middle">elements &lt;= pivot</text><rect x="200" y="12" width="60" height="32" class="s-amber f-amber" stroke-width="2"/><text x="230" y="33" class="t-amber" font-size="12" text-anchor="middle">pivot</text><rect x="260" y="12" width="190" height="32" class="s-purple f-purple" stroke-width="2"/><text x="355" y="33" class="t-purple" font-size="12" text-anchor="middle">elements &gt; pivot</text><text x="10" y="62" fill="currentColor" font-size="11">low</text><text x="230" y="62" fill="currentColor" font-size="11" text-anchor="middle">p (final place)</text><text x="450" y="62" fill="currentColor" font-size="11" text-anchor="end">high</text></svg>

<h2>2. Partition with the first element as pivot</h2>
<p>Two pointers move towards each other: <b>i</b> from the left skips elements $\le$ pivot and stops at one that is too big; <b>j</b> from the right skips elements $&gt;$ pivot and stops at one that is small enough. If they have not crossed, the two stopped elements are on the wrong sides, so swap them and continue. When they cross, j marks the last "small" element: swap the pivot with a[j].</p>
<div class="box def"><p class="t">Key idea: PARTITION(A, LOW, HIGH)</p>
<pre><code>1. PIVOT := A[LOW], I := LOW + 1, J := HIGH.
2. Repeat while I &lt;= J:
     (a) Repeat while I &lt;= HIGH and A[I] &lt;= PIVOT: I := I + 1.
     (b) Repeat while A[J] &gt; PIVOT: J := J - 1.
     (c) If I &lt; J, then: Interchange A[I] and A[J].
3. Interchange A[LOW] and A[J].       [pivot to its final place]
4. Return J.</code></pre>
<p>QUICKSORT(A, LOW, HIGH): if LOW &lt; HIGH then P := PARTITION(A, LOW, HIGH); QUICKSORT(A, LOW, P - 1); QUICKSORT(A, P + 1, HIGH).</p></div>
<pre><code>#include &lt;stdio.h&gt;

void swap(int *x, int *y) { int t = *x; *x = *y; *y = t; }

int partition(int a[], int low, int high) {
    int pivot = a[low];              /* first element is the pivot     */
    int i = low + 1, j = high;
    while (i &lt;= j) {
        while (i &lt;= high &amp;&amp; a[i] &lt;= pivot)   /* i stops at an element &gt; pivot  */
            i++;
        while (a[j] &gt; pivot)                 /* j stops at an element &lt;= pivot */
            j--;
        if (i &lt; j)                           /* both stopped, not crossed      */
            swap(&amp;a[i], &amp;a[j]);
    }
    swap(&amp;a[low], &amp;a[j]);            /* pivot into its final position  */
    return j;
}

void quick_sort(int a[], int low, int high) {
    int p;
    if (low &lt; high) {                /* 2 or more elements             */
        p = partition(a, low, high);
        quick_sort(a, low, p - 1);   /* sort left part                 */
        quick_sort(a, p + 1, high);  /* sort right part                */
    }
}

int main(void) {
    int a[50], n, i;
    printf("Enter n: ");
    scanf("%d", &amp;n);
    printf("Enter %d elements: ", n);
    for (i = 0; i &lt; n; i++)
        scanf("%d", &amp;a[i]);
    quick_sort(a, 0, n - 1);
    printf("Sorted: ");
    for (i = 0; i &lt; n; i++)
        printf("%d ", a[i]);
    printf("\n");
    return 0;
}</code></pre>
<p>Sample runs: input <code>8 35 50 15 25 80 20 90 45</code> printed <code>Sorted: 15 20 25 35 45 50 80 90</code>; input <code>6 7 7 3 9 3 1</code> printed <code>Sorted: 1 3 3 7 7 9</code>.</p>
<p>Why j never runs off the left end: a[low] is the pivot itself, and pivot $&gt;$ pivot is false, so the j-loop always stops at low at the latest. The i-loop needs the explicit <code>i &lt;= high</code> test because nothing stops it on the right.</p>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Trace the first partition of 35, 50, 15, 25, 80, 20, 90, 45 (indices 0 to 7).</p>
<p class="sol">Solution</p>
<div class="tw"><table><tr><th class="l">Step</th><th>i</th><th>j</th><th class="l">Action</th><th class="l">Array</th></tr>
<tr><td class="l">start</td><td>1</td><td>7</td><td class="l">pivot = 35</td><td class="l">35 50 15 25 80 20 90 45</td></tr>
<tr><td class="l">scan</td><td>1</td><td>5</td><td class="l">i stops at 50 (&gt; 35); j skips 45, 90, stops at 20</td><td class="l"></td></tr>
<tr><td class="l">swap</td><td>1</td><td>5</td><td class="l">i &lt; j: swap 50 and 20</td><td class="l">35 20 15 25 80 50 90 45</td></tr>
<tr><td class="l">scan</td><td>4</td><td>3</td><td class="l">i skips 20, 15, 25, stops at 80; j skips 50, 80, stops at 25</td><td class="l"></td></tr>
<tr><td class="l">cross</td><td>4</td><td>3</td><td class="l">i &gt; j: stop; swap pivot a[0] with a[3]</td><td class="l">25 20 15 <b>35</b> 80 50 90 45</td></tr></table></div>
<p class="ans">Answer: pivot 35 is now fixed at index 3; left part 25 20 15 (all $\le$ 35), right part 80 50 90 45 (all $&gt;$ 35).</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Complete the quick sort of the same array, showing each partition call.</p>
<p class="sol">Solution</p>
<div class="tw"><table><tr><th class="l">Call</th><th>Pivot</th><th class="l">Array after the call</th><th>Pivot index</th></tr>
<tr><td class="l">partition(0..7)</td><td>35</td><td class="l">25 20 15 <b>35</b> 80 50 90 45</td><td>3</td></tr>
<tr><td class="l">partition(0..2)</td><td>25</td><td class="l">15 20 <b>25 35</b> 80 50 90 45</td><td>2</td></tr>
<tr><td class="l">partition(0..1)</td><td>15</td><td class="l"><b>15</b> 20 <b>25 35</b> 80 50 90 45</td><td>0</td></tr>
<tr><td class="l">partition(4..7)</td><td>80</td><td class="l">15 20 25 35 45 50 <b>80</b> 90</td><td>6</td></tr>
<tr><td class="l">partition(4..5)</td><td>45</td><td class="l">15 20 25 35 <b>45</b> 50 80 90</td><td>4</td></tr></table></div>
<ol><li>partition(0..2) on 25 20 15: i runs past 20 and 15 to index 3 (beyond high), j stops at 15 (index 2): crossed, swap 25 with 15.</li>
<li>partition(4..7) on 80 50 90 45: i stops at 90, j at 45: swap, giving 80 50 45 90; next i stops at 90 (index 7), j at 45 (index 6): crossed, swap 80 with 45.</li>
<li>One-element ranges (index 1, 5, 7) and empty ranges need no call.</li></ol>
<p class="ans">Answer: 15 20 25 35 45 50 80 90 after 5 partition calls (these are exactly the lines printed by the instrumented C program).</p></div>

<h3>Picture it: the calls of Worked example 2 as a tree</h3>
<svg class="fig" viewBox="0 0 680 300" role="img" aria-label="Recursion tree of quick sort on 35 50 15 25 80 20 90 45: each call partitions around its first element; single elements are leaves">
<line x1="340" y1="52" x2="170" y2="92" stroke="currentColor" stroke-width="1.2" opacity="0.5"/>
<line x1="170" y1="132" x2="110" y2="172" stroke="currentColor" stroke-width="1.2" opacity="0.5"/>
<line x1="110" y1="212" x2="140" y2="252" stroke="currentColor" stroke-width="1.2" opacity="0.5"/>
<line x1="340" y1="52" x2="510" y2="92" stroke="currentColor" stroke-width="1.2" opacity="0.5"/>
<line x1="510" y1="132" x2="450" y2="172" stroke="currentColor" stroke-width="1.2" opacity="0.5"/>
<line x1="450" y1="212" x2="480" y2="252" stroke="currentColor" stroke-width="1.2" opacity="0.5"/>
<line x1="510" y1="132" x2="610" y2="172" stroke="currentColor" stroke-width="1.2" opacity="0.5"/>
<rect x="220" y="12" width="28" height="24" rx="3" class="s-amber f-amber" stroke-width="1.4"/><text x="234" y="28" text-anchor="middle" font-size="12" class="t-amber">35</text>
<rect x="250" y="12" width="28" height="24" rx="3" class="s-blue f-blue" stroke-width="1.4"/><text x="264" y="28" text-anchor="middle" font-size="12" class="t-blue">50</text>
<rect x="280" y="12" width="28" height="24" rx="3" class="s-blue f-blue" stroke-width="1.4"/><text x="294" y="28" text-anchor="middle" font-size="12" class="t-blue">15</text>
<rect x="310" y="12" width="28" height="24" rx="3" class="s-blue f-blue" stroke-width="1.4"/><text x="324" y="28" text-anchor="middle" font-size="12" class="t-blue">25</text>
<rect x="340" y="12" width="28" height="24" rx="3" class="s-blue f-blue" stroke-width="1.4"/><text x="354" y="28" text-anchor="middle" font-size="12" class="t-blue">80</text>
<rect x="370" y="12" width="28" height="24" rx="3" class="s-blue f-blue" stroke-width="1.4"/><text x="384" y="28" text-anchor="middle" font-size="12" class="t-blue">20</text>
<rect x="400" y="12" width="28" height="24" rx="3" class="s-blue f-blue" stroke-width="1.4"/><text x="414" y="28" text-anchor="middle" font-size="12" class="t-blue">90</text>
<rect x="430" y="12" width="28" height="24" rx="3" class="s-blue f-blue" stroke-width="1.4"/><text x="444" y="28" text-anchor="middle" font-size="12" class="t-blue">45</text>
<text x="340" y="50" text-anchor="middle" font-size="11" class="t-amber">pivot 35 → index 3</text>
<rect x="125" y="92" width="28" height="24" rx="3" class="s-amber f-amber" stroke-width="1.4"/><text x="139" y="108" text-anchor="middle" font-size="12" class="t-amber">25</text>
<rect x="155" y="92" width="28" height="24" rx="3" class="s-blue f-blue" stroke-width="1.4"/><text x="169" y="108" text-anchor="middle" font-size="12" class="t-blue">20</text>
<rect x="185" y="92" width="28" height="24" rx="3" class="s-blue f-blue" stroke-width="1.4"/><text x="199" y="108" text-anchor="middle" font-size="12" class="t-blue">15</text>
<text x="170" y="130" text-anchor="middle" font-size="11" class="t-amber">pivot 25 → index 2</text>
<rect x="80" y="172" width="28" height="24" rx="3" class="s-amber f-amber" stroke-width="1.4"/><text x="94" y="188" text-anchor="middle" font-size="12" class="t-amber">15</text>
<rect x="110" y="172" width="28" height="24" rx="3" class="s-blue f-blue" stroke-width="1.4"/><text x="124" y="188" text-anchor="middle" font-size="12" class="t-blue">20</text>
<text x="110" y="210" text-anchor="middle" font-size="11" class="t-amber">pivot 15 → index 0</text>
<rect x="125" y="252" width="28" height="24" rx="3" class="s-green f-green" stroke-width="1.4"/><text x="139" y="268" text-anchor="middle" font-size="12" class="t-green">20</text>
<rect x="450" y="92" width="28" height="24" rx="3" class="s-amber f-amber" stroke-width="1.4"/><text x="464" y="108" text-anchor="middle" font-size="12" class="t-amber">80</text>
<rect x="480" y="92" width="28" height="24" rx="3" class="s-blue f-blue" stroke-width="1.4"/><text x="494" y="108" text-anchor="middle" font-size="12" class="t-blue">50</text>
<rect x="510" y="92" width="28" height="24" rx="3" class="s-blue f-blue" stroke-width="1.4"/><text x="524" y="108" text-anchor="middle" font-size="12" class="t-blue">90</text>
<rect x="540" y="92" width="28" height="24" rx="3" class="s-blue f-blue" stroke-width="1.4"/><text x="554" y="108" text-anchor="middle" font-size="12" class="t-blue">45</text>
<text x="510" y="130" text-anchor="middle" font-size="11" class="t-amber">pivot 80 → index 6</text>
<rect x="420" y="172" width="28" height="24" rx="3" class="s-amber f-amber" stroke-width="1.4"/><text x="434" y="188" text-anchor="middle" font-size="12" class="t-amber">45</text>
<rect x="450" y="172" width="28" height="24" rx="3" class="s-blue f-blue" stroke-width="1.4"/><text x="464" y="188" text-anchor="middle" font-size="12" class="t-blue">50</text>
<text x="450" y="210" text-anchor="middle" font-size="11" class="t-amber">pivot 45 → index 4</text>
<rect x="465" y="252" width="28" height="24" rx="3" class="s-green f-green" stroke-width="1.4"/><text x="479" y="268" text-anchor="middle" font-size="12" class="t-green">50</text>
<rect x="595" y="172" width="28" height="24" rx="3" class="s-green f-green" stroke-width="1.4"/><text x="609" y="188" text-anchor="middle" font-size="12" class="t-green">90</text>
<text x="676" y="292" text-anchor="end" font-size="11" class="t-mute">amber = pivot (first element), green = one element, already in place</text>
</svg>
<p>Each box row is the subarray one call receives, before partitioning. Five partition calls, recursion depth 4 (root plus three levels), and the pivots land at indices 3, 2, 0, 6, 4.</p>

<div class="wex"><p class="lab">Worked example 2b: step through a 12-element partition</p>
<p class="q">First partition of 44, 33, 11, 55, 77, 90, 40, 60, 99, 22, 88, 66 (pivot 44).</p>
<div class="steps">
<div class="st">pivot = 44, i = 1, j = 11. i passes 33, 11 and stops at 55 (index 3). j passes 66, 88 and stops at 22 (index 9).</div>
<div class="st">i &lt; j: swap 55 and 22: 44 33 11 <b>22</b> 77 90 40 60 99 <b>55</b> 88 66</div>
<div class="st">i moves on and stops at 77 (index 4). j moves down past 55, 99, 60 and stops at 40 (index 6). Swap: 44 33 11 22 <b>40</b> 90 <b>77</b> 60 99 55 88 66</div>
<div class="st">i stops at 90 (index 5); j moves down past 90 and stops at 40 (index 4). Now i = 5 &gt; j = 4: the pointers have crossed.</div>
<div class="st">Swap the pivot a[0] with a[j] = a[4]: <b>40 33 11 22 [44] 90 77 60 99 55 88 66</b>. Pivot 44 is final at index 4; recurse on 0..3 and 5..11.</div>
<div class="st">The remaining calls (program output): (0..3) pivot 40 → 22 33 11 40; (0..2) pivot 22 → 11 22 33; (5..11) pivot 90 → 88 77 60 66 55 90 99; (5..9) pivot 88; (5..8) pivot 55; (6..8) pivot 77; (6..7) pivot 66. Final 11 22 33 40 44 55 60 66 77 88 90 99 after 8 partitions.</div>
</div></div>
<h2>3. Lomuto partition (last element as pivot)</h2>
<p>CLRS and many websites use a simpler one-pointer scheme. It is worth knowing because some questions say "take the last element as pivot".</p>
<pre><code>int lomuto(int a[], int low, int high) {
    int pivot = a[high], i = low - 1, j, temp;
    for (j = low; j &lt; high; j++)
        if (a[j] &lt;= pivot) {             /* grow the "&lt;= pivot" region */
            i++;
            temp = a[i]; a[i] = a[j]; a[j] = temp;
        }
    temp = a[i + 1]; a[i + 1] = a[high]; a[high] = temp;
    return i + 1;
}</code></pre>
<p>On 35 50 15 25 80 20 90 45 (pivot 45) the compiled program printed: lomuto(0..7): <code>35 15 25 20 45 50 90 80</code>, then lomuto(0..3): <code>15 20 25 35 ...</code>, lomuto(2..3), lomuto(5..7): <code>... 50 80 90</code>. Different intermediate arrays, same result: always state which partition scheme you are using.</p>

<h2>4. Analysis</h2>
<div class="box formula"><p class="t">Key idea: quick sort complexity</p>
<ul>
<li>Partitioning $m$ elements takes $\Theta(m)$ comparisons (each element is compared with the pivot about once).</li>
<li><b>Best case</b> (pivot always splits evenly): $T(n) = 2T(n/2) + n \Rightarrow \Theta(n \log n)$.</li>
<li><b>Worst case</b> (pivot always the smallest or largest, e.g. already sorted or reverse sorted input with the first-element pivot): $T(n) = T(n-1) + n \Rightarrow \frac{n(n+1)}{2} - 1 = \Theta(n^2)$.</li>
<li><b>Average case</b> (all orders equally likely): $T(n) = \frac{1}{n}\sum_{k=0}^{n-1}\left[T(k) + T(n-1-k)\right] + (n - 1) \Rightarrow \approx 2n \ln n \approx 1.39\, n \log_2 n = \Theta(n \log n)$.</li>
<li>Space: in-place, but the recursion stack is $O(\log n)$ on average and $O(n)$ in the worst case.</li>
<li><b>Not stable</b> (long-distance swaps), not adaptive (sorted input is its worst case with this pivot).</li>
</ul></div>
<p>Even a lopsided split is fine as long as it is a fixed proportion: a 1 : 9 split every time gives $T(n) = T(n/10) + T(9n/10) + n = \Theta(n \log n)$ (recursion tree of depth $\log_{10/9} n$). Only splits like $0 : n-1$ again and again are disastrous.</p>
<p>Measured with an instrumented program (n = 1000, key comparisons counted inside both scanning loops): random input 16,114; already sorted input 501,498; reverse-sorted input 500,998. Compare $n \log_2 n \approx 9{,}966$ and $n^2/2 = 500{,}000$.</p>

<h3>Picture it: why the split decides everything</h3>
<svg class="fig" viewBox="0 0 680 250" role="img" aria-label="Best case: balanced splits give about log2 n levels each costing n; worst case: 0 to n-1 splits give n levels">
<text x="170" y="16" text-anchor="middle" font-size="13" class="t-green">Best: pivot splits in half</text>
<text x="510" y="16" text-anchor="middle" font-size="13" class="t-red">Worst: pivot is the min or max</text>
<rect x="32" y="30" width="276" height="26" rx="4" class="s-green f-green" stroke-width="1.4"/>
<text x="170" y="48" text-anchor="middle" font-size="11" class="t-green">n</text>
<rect x="32" y="74" width="136" height="26" rx="4" class="s-green f-green" stroke-width="1.4"/>
<rect x="172" y="74" width="136" height="26" rx="4" class="s-green f-green" stroke-width="1.4"/>
<text x="170" y="92" text-anchor="middle" font-size="11" class="t-green">2 × n/2</text>
<rect x="32" y="118" width="66" height="26" rx="4" class="s-green f-green" stroke-width="1.4"/>
<rect x="102" y="118" width="66" height="26" rx="4" class="s-green f-green" stroke-width="1.4"/>
<rect x="172" y="118" width="66" height="26" rx="4" class="s-green f-green" stroke-width="1.4"/>
<rect x="242" y="118" width="66" height="26" rx="4" class="s-green f-green" stroke-width="1.4"/>
<text x="170" y="136" text-anchor="middle" font-size="11" class="t-green">4 × n/4</text>
<rect x="32" y="162" width="31" height="26" rx="4" class="s-green f-green" stroke-width="1.4"/>
<rect x="67" y="162" width="31" height="26" rx="4" class="s-green f-green" stroke-width="1.4"/>
<rect x="102" y="162" width="31" height="26" rx="4" class="s-green f-green" stroke-width="1.4"/>
<rect x="137" y="162" width="31" height="26" rx="4" class="s-green f-green" stroke-width="1.4"/>
<rect x="172" y="162" width="31" height="26" rx="4" class="s-green f-green" stroke-width="1.4"/>
<rect x="207" y="162" width="31" height="26" rx="4" class="s-green f-green" stroke-width="1.4"/>
<rect x="242" y="162" width="31" height="26" rx="4" class="s-green f-green" stroke-width="1.4"/>
<rect x="277" y="162" width="31" height="26" rx="4" class="s-green f-green" stroke-width="1.4"/>
<text x="170" y="180" text-anchor="middle" font-size="11" class="t-green">8 × n/8</text>
<text x="170" y="222" text-anchor="middle" font-size="12" class="t-green">log2 n levels × n = Θ(n log n)</text>
<rect x="370" y="30" width="280" height="26" rx="4" class="s-red f-red" stroke-width="1.4"/>
<text x="510" y="48" text-anchor="middle" font-size="11" class="t-red">n</text>
<rect x="370" y="66" width="224" height="26" rx="4" class="s-red f-red" stroke-width="1.4"/>
<text x="482" y="84" text-anchor="middle" font-size="11" class="t-red">n - 1</text>
<rect x="370" y="102" width="168" height="26" rx="4" class="s-red f-red" stroke-width="1.4"/>
<text x="454" y="120" text-anchor="middle" font-size="11" class="t-red">n - 2</text>
<rect x="370" y="138" width="112" height="26" rx="4" class="s-red f-red" stroke-width="1.4"/>
<text x="426" y="156" text-anchor="middle" font-size="11" class="t-red">n - 3</text>
<rect x="370" y="174" width="56" height="26" rx="4" class="s-red f-red" stroke-width="1.4"/>
<text x="398" y="192" text-anchor="middle" font-size="11" class="t-red">...</text>
<text x="510" y="222" text-anchor="middle" font-size="12" class="t-red">n levels: n + (n-1) + ... = Θ(n²)</text>
<text x="340" y="244" text-anchor="middle" font-size="11" class="t-mute">stack depth: Θ(log n) best, Θ(n) worst</text>
</svg>
<h3>Choosing a better pivot</h3>
<ul>
<li><b>Random pivot</b> (randomized quick sort): swap a random element into a[low] first. No fixed input is bad any more; the expected time is $\Theta(n \log n)$ for every input.</li>
<li><b>Median-of-three:</b> use the median of a[low], a[mid], a[high]. Sorted and reverse-sorted inputs become best cases.</li>
<li>Switch to insertion sort for tiny subarrays (say fewer than 10 elements): fewer calls, faster in practice. (C++'s std::sort, an introsort, is such a hybrid of quick, heap and insertion sort.)</li>
</ul>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Show what happens when quick sort (first-element pivot) is applied to 10, 20, 30, 40, 50. How many comparisons are needed in the worst case for n elements?</p>
<p class="sol">Solution</p>
<ol><li>partition(0..4), pivot 10: i stops at 20 immediately, j moves all the way down to 10: pivot stays at index 0. Left part empty, right part 20 30 40 50 (size 4).</li>
<li>partition(1..4), pivot 20: same thing, right part size 3. Then partition(2..4), partition(3..4). (The program printed four partition lines, the array never changing.)</li>
<li>Each partition of $m$ elements compares the pivot with the other $m - 1$ elements: $(n-1) + (n-2) + \dots + 1 = \frac{n(n-1)}{2}$, i.e. $T(n) = T(n-1) + \Theta(n) = \Theta(n^2)$.</li></ol>
<p class="ans">Answer: every split is 0 : (n - 1), so sorted input is the worst case: $\Theta(n^2)$ comparisons and recursion depth $n - 1$.</p></div>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">Quick sort 24, 9, 29, 14, 19, 27 (first-element pivot). Show the array after each partition.</p>
<p class="sol">Solution</p>
<ol><li>partition(0..5), pivot 24: i stops at 29 (index 2), j stops at 19 (index 4): swap: 24 9 19 14 29 27. Next i stops at 29 (index 4), j at 14 (index 3): crossed. Swap 24 with 14: <b>14 9 19 24 29 27</b>, pivot at 3.</li>
<li>partition(0..2) on 14 9 19, pivot 14: i stops at 19 (index 2), j stops at 9 (index 1): crossed. Swap 14 with 9: 9 14 19 24 29 27, pivot at 1.</li>
<li>partition(4..5) on 29 27, pivot 29: i runs to 6, j stops at 27 (index 5): swap 29 with 27: 9 14 19 24 27 29.</li></ol>
<p class="ans">Answer: 9 14 19 24 27 29 after 3 partitions (matches the program output).</p></div>

<div class="tool"><p class="tt">Sorting step-through tracer <span>type up to 12 integers, choose an algorithm, then press Next step; bold = in its final place, shaded = cells moved or worked on in that step</span></p>
<div class="row"><label>Array <input data-x="arr" value="35 50 15 25 80 20 90 45" style="width:230px"></label> <label>Algorithm <select data-x="alg"><option value="bubble">Bubble sort</option><option value="selection">Selection sort</option><option value="insertion">Insertion sort</option><option value="counting">Counting sort</option><option value="quick">Quick sort (first-element pivot)</option><option value="merge">Merge sort</option></select></label> <button class="btn" data-x="go">Load</button></div>
<div class="row"><button class="btn" data-x="nx">Next step</button><button class="btn" data-x="all">Show all steps</button><button class="btn" data-x="rnd">Random array</button> <span data-x="cnt"></span></div>
<div class="out" data-x="log"></div>
<div class="out" data-x="sum"></div>
</div>

<div class="wex"><p class="lab">Worked example 5</p>
<p class="q">Apply median-of-three pivot selection to the sorted array 10, 20, 30, 40, 50, 60, 70 and show the first partition.</p>
<p class="sol">Solution</p>
<ol><li>Candidates a[0] = 10, a[3] = 40, a[6] = 70; their median is 40.</li>
<li>Swap 40 into a[0]: 40 20 30 10 50 60 70, then partition with pivot 40 as usual.</li>
<li>i passes 20, 30, 10 and stops at 50 (index 4); j stops at 10 (index 3); crossed. Swap a[0] and a[3]: 10 20 30 <b>40</b> 50 60 70.</li>
<li>Both sides have 3 elements; each again splits evenly. The program printed only 5 partition calls with maximum depth 4, against 6 calls and depth 7 with the plain first-element pivot.</li></ol>
<p class="ans">Answer: pivot 40 lands in the middle (index 3): the worst case of the plain method becomes a best case.</p></div>

<div class="wex"><p class="lab">Worked example 6 (edge case)</p>
<p class="q">What does this partition do on 8 equal keys 7 7 7 7 7 7 7 7?</p>
<p class="sol">Solution</p>
<ol><li>The i-loop uses a[i] &lt;= pivot, which is true for every element, so i runs to high + 1. The j-loop test a[j] &gt; pivot is false at once, so j stays at high.</li>
<li>Crossed; the pivot is swapped with a[high]: pivot index = high. The left part has $n - 1$ elements, the right part none.</li>
<li>The same happens at every level: the program printed partitions (0..7), (0..6), ..., (0..1) and depth 8.</li></ol>
<p class="ans">Answer: all-equal keys are a worst case, $\Theta(n^2)$, for this scheme. Hoare's original scheme stops both pointers on keys equal to the pivot, which splits equal keys evenly; three-way partitioning (&lt;, =, &gt;) handles them in one pass.</p></div>

<div class="reveal"><button type="button" class="btn">Try it first: is quick sort stable? Test on (3, a), (3, b), (1, c)</button><div hidden>
<p>Pivot (3, a). i passes (3, b) and (1, c) (both $\le$ 3) and runs off the end; j stops at (1, c) at index 2. Swap the pivot with a[2]: (1, c), (3, b), (3, a). The two 3s have swapped order, so quick sort is <b>not stable</b>.</p></div></div>

<div class="tw"><table>
<tr><th class="l">Input (first-element pivot)</th><th>Split each time</th><th>Time</th><th>Stack depth</th></tr>
<tr><td class="l">random order</td><td>roughly even</td><td class="g">$\Theta(n\log n)$, about $1.39\,n\log_2 n$</td><td class="g">$O(\log n)$</td></tr>
<tr><td class="l">sorted or reverse sorted</td><td>0 : n - 1</td><td class="r">$\Theta(n^2)$</td><td class="r">$n$</td></tr>
<tr><td class="l">all keys equal</td><td>n - 1 : 0</td><td class="r">$\Theta(n^2)$</td><td class="r">$n$</td></tr>
<tr><td class="l">any input, random or median-of-three pivot</td><td>even on average</td><td class="g">expected $\Theta(n\log n)$</td><td class="g">$O(\log n)$ expected</td></tr>
</table></div>
<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Swapping the pivot with a[i] instead of a[j] at the end. When the pointers cross, j is the last position of the "small" part; i is the first of the "big" part.</li>
<li>Leaving out <code>i &lt;= high</code> in the i-loop: if the pivot is the largest element, i runs off the end of the array.</li>
<li>Recursing on (low, p) and (p, high): the pivot is already in place; recurse on (low, p - 1) and (p + 1, high), otherwise it may never terminate.</li>
<li>Saying quick sort's worst case is $O(n \log n)$; that is merge sort. Quick sort's worst case is $\Theta(n^2)$; its average is $\Theta(n \log n)$.</li>
<li>Saying quick sort needs no extra memory at all: the recursion stack is $O(\log n)$ on average, $O(n)$ in the worst case.</li>
</ul></div>
<div class="box tip"><p class="t">Exam tip: quick sort traces</p>
<p>Say which partition scheme and which pivot you use before tracing. For each partition call write the range, the pivot, every swap, the crossing point and the pivot's final index; then list the recursive calls. Examiners award most marks for a correct first partition.</p></div>
<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">What does one partition guarantee?</div><div class="bk">The pivot is in its final place; smaller keys left, larger keys right</div></div>
<div class="flip"><div class="fr">At the end of partition, swap the pivot with</div><div class="bk">a[j] (the last element of the small part), not a[i]</div></div>
<div class="flip"><div class="fr">Best and average case</div><div class="bk">$T(n) = 2T(n/2) + n$: $\Theta(n\log n)$; average about $1.39\,n\log_2 n$ comparisons</div></div>
<div class="flip"><div class="fr">Worst case and its inputs</div><div class="bk">$T(n) = T(n-1) + n$: $\Theta(n^2)$; sorted, reverse sorted, all equal (first-element pivot)</div></div>
<div class="flip"><div class="fr">How to avoid the worst case</div><div class="bk">Random pivot or median-of-three</div></div>
<div class="flip"><div class="fr">Stable? In-place?</div><div class="bk">Not stable; in-place with an $O(\log n)$ (average) stack</div></div>
<div class="flip"><div class="fr">Hoare vs Lomuto</div><div class="bk">Hoare: two pointers from both ends, fewer swaps. Lomuto: one pointer, last element as pivot</div></div>
<div class="flip"><div class="fr">Divide / conquer / combine in quick sort</div><div class="bk">partition / sort both sides / nothing (work is done before the calls)</div></div>
</div>`,
  quiz: [
    {q: "In quick sort, after one partition the pivot is:", o: ["at index 0", "at its final sorted position", "at the middle index", "at the end"], a: 1, w: "All smaller-or-equal elements are to its left and all larger ones to its right, so it never moves again."},
    {q: "The worst case of quick sort with the first element as pivot occurs when the input is:", o: ["random", "of even length", "all distinct", "already sorted (or reverse sorted)"], a: 3, w: "Each pivot is then the minimum (or maximum), giving 0 : n - 1 splits and Theta(n^2) time."},
    {q: "The recurrence for the best case of quick sort is:", o: ["T(n) = T(n - 1) + n", "T(n) = 2T(n/2) + n", "T(n) = T(n/2) + 1", "T(n) = 2T(n - 1) + 1"], a: 1, w: "An even split gives two halves plus linear partitioning: Theta(n log n)."},
    {q: "First partition of 35 50 15 25 80 20 90 45 (first-element pivot) gives:", o: ["20 15 25 35 50 80 90 45", "15 20 25 35 45 50 80 90", "25 20 15 35 80 50 90 45", "35 20 15 25 80 50 90 45"], a: 2, w: "Swap 50 with 20, the pointers cross at i = 4, j = 3, then the pivot 35 is swapped with a[3] = 25."},
    {q: "Quick sort is:", o: ["stable and in-place", "not stable, and in-place apart from the recursion stack", "stable but needs O(n) extra array", "neither in-place nor comparison based"], a: 1, w: "Partition swaps elements over long distances (unstable) but uses no extra array."},
    {q: "The average-case number of comparisons of quick sort is about:", o: [String.raw`$1.39\, n \log_2 n$`, "$n^2/2$", "$n$", String.raw`$n \log_2 n / 2$`], a: 0, w: String.raw`Solving the average recurrence gives about $2n \ln n \approx 1.39 n \log_2 n$.`},
    {q: "Which change makes quick sort run in expected O(n log n) time on every input?", o: ["Choosing the pivot at random", "Using the last element as pivot", "Using a larger array", "Sorting the input first"], a: 0, w: "With a random pivot no particular input forces bad splits; the expectation is over the random choices."},
    {q: "First partition of 44 33 11 55 77 90 40 60 99 22 88 66 (first-element pivot) gives:", o: ["40 33 11 22 44 90 77 60 99 55 88 66", "22 33 11 40 44 90 77 60 99 55 88 66", "33 11 40 22 44 55 77 90 60 99 88 66", "44 33 11 22 40 90 77 60 99 55 88 66"], a: 0, w: "Swaps 55↔22 and 77↔40, then the pointers cross at j = 4 and the pivot 44 goes to index 4 by swapping with 40. The second option is after the next call (0..3); the last forgets the final pivot swap."},
    {q: "With the first-element pivot, how does this partition behave on 7 7 7 7 7 7 7 7?", o: ["The pivot ends at the last index every time: Θ(n^2)", "It splits evenly: Θ(n log n)", "It loops forever", "It finishes in one pass: Θ(n)"], a: 0, w: "a[i] &lt;= pivot is always true, so i runs to the end, j stays at high, and the pivot is swapped to high: split n - 1 : 0 at every level."},
    {q: "Median-of-three on 10 20 30 40 50 60 70 chooses the pivot:", o: ["40", "10", "70", "30"], a: 0, w: "The median of a[low] = 10, a[mid] = 40 and a[high] = 70 is 40, which splits the sorted array evenly. 10 is the plain first-element pivot."},
    {q: "Quick sort of (3, a), (3, b), (1, c) gives (1, c), (3, b), (3, a). This shows that quick sort is:", o: ["not stable", "not in-place", "not correct", "adaptive"], a: 0, w: "The keys are sorted, but the two records with key 3 changed their relative order: unstable. It is still in-place and correct."},
    {q: "The maximum recursion depth of quick sort (first-element pivot) on an already sorted array of n elements is about:", o: ["n", "log2 n", "n/2", "1"], a: 0, w: "Every call peels off only the pivot and recurses on n - 1 elements, so n frames pile up. log n is the balanced case."},
    {q: "Which recurrence describes quick sort when every partition splits 1 : 9?", o: ["T(n) = T(n/10) + T(9n/10) + n, Θ(n log n)", "T(n) = T(n - 1) + n, Θ(n^2)", "T(n) = 2T(n/2) + 1, Θ(n)", "T(n) = T(9n/10) + 1, Θ(log n)"], a: 0, w: "Each level still costs at most n and the depth is log base 10/9 of n, so Θ(n log n). Only 0 : n - 1 splits give n^2."},
    {q: "In merge sort the main work happens after the recursive calls (merging). In quick sort it happens:", o: ["before the calls (partitioning)", "after the calls (combining)", "only in the base case", "in a separate merge array"], a: 0, w: "Quick sort does its Θ(n) work in partition, then makes the calls; there is nothing to combine. That is why it needs no extra array."},
    {q: "Lomuto partition (last element pivot) of 24 9 29 14 19 27 puts the pivot 27 at index:", o: ["4", "5", "3", "0"], a: 0, w: "Elements ≤ 27 are 24, 9, 14, 19 (four of them), so the pivot goes just after them, at index 4: 24 9 14 19 27 29."}
  ],
  exam: [
    {q: "Write the partition algorithm of quick sort taking the first element as pivot. Sort 44, 33, 11, 55, 77, 90, 40, 60, 99, 22, 88, 66, showing the first partition in detail and the array after every partition. (10 marks)", m: 10, ans: "<p><b>Partition:</b> pivot = a[low]; i = low + 1; j = high; while i &lt;= j { advance i while a[i] &lt;= pivot (and i &lt;= high); move j left while a[j] &gt; pivot; if i &lt; j swap a[i], a[j] }; swap a[low], a[j]; return j. (C code as in this lesson.)</p>\n<p><b>First partition</b> (pivot 44, i = 1, j = 11):</p>\n<ol><li>i skips 33, 11 and stops at 55 (i = 3); j skips 66, 88 and stops at 22 (j = 9). Swap: 44 33 11 22 77 90 40 60 99 55 88 66.</li>\n<li>i stops at 77 (i = 4); j skips 55, 99, 60 and stops at 40 (j = 6). Swap: 44 33 11 22 40 90 77 60 99 55 88 66.</li>\n<li>i stops at 90 (i = 5); j skips 77, 90 and stops at 40 (j = 4). Crossed. Swap pivot with a[4]: <b>40 33 11 22 44 90 77 60 99 55 88 66</b>.</li></ol>\n<div class=\"tw\"><table><tr><th class=\"l\">Call</th><th class=\"l\">Array after the call</th></tr>\n<tr><td class=\"l\">partition(0..11), pivot 44</td><td class=\"l\">40 33 11 22 <b>44</b> 90 77 60 99 55 88 66</td></tr>\n<tr><td class=\"l\">partition(0..3), pivot 40</td><td class=\"l\">22 33 11 <b>40 44</b> 90 77 60 99 55 88 66</td></tr>\n<tr><td class=\"l\">partition(0..2), pivot 22</td><td class=\"l\">11 <b>22</b> 33 40 44 90 77 60 99 55 88 66</td></tr>\n<tr><td class=\"l\">partition(5..11), pivot 90</td><td class=\"l\">11 22 33 40 44 88 77 60 66 55 <b>90</b> 99</td></tr>\n<tr><td class=\"l\">partition(5..9), pivot 88</td><td class=\"l\">11 22 33 40 44 55 77 60 66 <b>88</b> 90 99</td></tr>\n<tr><td class=\"l\">partition(5..8), pivot 55</td><td class=\"l\">11 22 33 40 44 <b>55</b> 77 60 66 88 90 99</td></tr>\n<tr><td class=\"l\">partition(6..8), pivot 77</td><td class=\"l\">11 22 33 40 44 55 66 60 <b>77</b> 88 90 99</td></tr>\n<tr><td class=\"l\">partition(6..7), pivot 66</td><td class=\"l\">11 22 33 40 44 55 60 <b>66</b> 77 88 90 99</td></tr></table></div>\n<p>Sorted: 11 22 33 40 44 55 60 66 77 88 90 99 (every line agrees with the compiled trace program).</p>"},
    {q: "Derive the best-case and worst-case time complexity of quick sort using recurrence relations. What input causes the worst case, and how can it be avoided? (10 marks)", m: 10, ans: String.raw`<p>Partitioning a range of $n$ elements costs $cn$ (each element is compared with the pivot).</p>
<p><b>Best case:</b> the pivot always lands in the middle: $T(n) = 2T(n/2) + cn$, $T(1) = c$. Unrolling: $T(n) = 2^k T(n/2^k) + kcn$; with $k = \log_2 n$, $T(n) = cn + cn\log_2 n = \Theta(n \log n)$ (master theorem case 2).</p>
<p><b>Worst case:</b> the pivot is always the smallest or largest element, so one side is empty: $T(n) = T(n-1) + cn$, $T(1) = c$. Unrolling: $T(n) = c(n + (n-1) + \dots + 2) + c = c\frac{n(n+1)}{2} = \Theta(n^2)$.</p>
<p><b>Cause:</b> with the first (or last) element as pivot, an input that is already sorted or reverse sorted (or has all keys equal, for some schemes). Example: 10 20 30 40 50 gives four partitions each fixing only the pivot.</p>
<p><b>Remedies:</b> random pivot (expected $\Theta(n \log n)$ for every input), median-of-three pivot, or switching to heap sort when the recursion gets too deep (introsort). Average case: $\approx 1.39 n\log_2 n$. Space: $O(\log n)$ stack on average, $O(n)$ in the worst case (recursing on the smaller side first limits it to $O(\log n)$).</p>`},
    {q: "Sort 24, 9, 29, 14, 19, 27 using quick sort with the LAST element as pivot (Lomuto partition). Show the array after each partition. (6 marks)", m: 6, ans: "<p>Lomuto: pivot = a[high], i = low - 1; for j = low..high-1, if a[j] &lt;= pivot then i++ and swap a[i], a[j]; finally swap a[i+1], a[high].</p>\n<p><b>partition(0..5)</b>, pivot 27: j=0: 24 &lt;= 27, i = 0 (swap with itself); j=1: 9, i = 1; j=2: 29 no; j=3: 14, i = 2, swap a[2]=29 and a[3]=14: 24 9 14 29 19 27; j=4: 19, i = 3, swap 29 and 19: 24 9 14 19 29 27. Finally swap a[4]=29 with a[5]=27: <b>24 9 14 19 27 29</b>, pivot at 4.</p>\n<p><b>partition(0..3)</b>, pivot 19: 24 no; 9: i = 0, swap 24 and 9: 9 24 14 19; 14: i = 1, swap 24 and 14: 9 14 24 19. Swap a[2] with a[3]: <b>9 14 19 24</b> 27 29, pivot at 2.</p>\n<p><b>partition(0..1)</b>, pivot 14: 9 &lt;= 14, i = 0; swap a[1] with a[1]: unchanged, pivot at 1. Range 3..3 and 5..5 are single elements.</p>\n<p>Sorted: 9 14 19 24 27 29.</p>"},
    {q: "Trace quick sort (first element as pivot) on 44, 33, 11, 55, 77, 90, 40, 60, 99, 22, 88, 66. Show the swaps of the first partition in detail and the array after every partition call. Draw the recursion tree. (10 marks)", m: 10, ans: "<p><b>First partition (4 marks).</b> pivot 44. i stops at 55 (3), j at 22 (9): swap → 44 33 11 22 77 90 40 60 99 55 88 66. i stops at 77 (4), j at 40 (6): swap → 44 33 11 22 40 90 77 60 99 55 88 66. i stops at 90 (5), j at 40 (4): crossed. Swap a[0], a[4] → 40 33 11 22 <b>44</b> 90 77 60 99 55 88 66.</p>\n<div class=\"tw\"><table><tr><th class=\"l\">Call</th><th>Pivot</th><th class=\"l\">Array after the call</th></tr>\n<tr><td class=\"l\">(0..3)</td><td>40</td><td class=\"l\">22 33 11 <b>40</b> 44 ...</td></tr>\n<tr><td class=\"l\">(0..2)</td><td>22</td><td class=\"l\">11 <b>22</b> 33 40 44 ...</td></tr>\n<tr><td class=\"l\">(5..11)</td><td>90</td><td class=\"l\">... 44 88 77 60 66 55 <b>90</b> 99</td></tr>\n<tr><td class=\"l\">(5..9)</td><td>88</td><td class=\"l\">... 44 55 77 60 66 <b>88</b> 90 99</td></tr>\n<tr><td class=\"l\">(5..8)</td><td>55</td><td class=\"l\">... 44 <b>55</b> 77 60 66 88 90 99</td></tr>\n<tr><td class=\"l\">(6..8)</td><td>77</td><td class=\"l\">... 55 66 60 <b>77</b> 88 90 99</td></tr>\n<tr><td class=\"l\">(6..7)</td><td>66</td><td class=\"l\">11 22 33 40 44 55 60 <b>66</b> 77 88 90 99</td></tr></table></div>\n<p><b>Calls (4 marks).</b> <b>Tree (2 marks):</b> root (0..11, pivot 44) → left (0..3, 40) → (0..2, 22); right (5..11, 90) → (5..9, 88) → (5..8, 55) → (6..8, 77) → (6..7, 66). The right side is a lopsided chain because 90 and 88 are near-maximum pivots. Output checked with the compiled program.</p>"},
    {q: "What are the worst-case inputs of quick sort with the first element as pivot? Show the behaviour on 10, 20, 30, 40, 50 and on eight equal keys. Explain median-of-three and randomized pivot selection and show median-of-three on 10, 20, 30, 40, 50, 60, 70. (10 marks)", m: 10, ans: String.raw`<p><b>Sorted input (3 marks).</b> On 10 20 30 40 50 every pivot is the minimum: i stops at once, j runs down to the pivot, the pivot stays put and the right part has $n - 1$ elements. Comparisons $(n-1) + (n-2) + \dots + 1 = \frac{n(n-1)}{2}$: $\Theta(n^2)$, depth $n$. Reverse-sorted input behaves the same way (pivot is the maximum).</p>
<p><b>Equal keys (2 marks).</b> a[i] &lt;= pivot is always true, so i runs off the right end and the pivot is swapped to a[high]: split $(n-1) : 0$ every time, again $\Theta(n^2)$.</p>
<p><b>Median-of-three (3 marks).</b> Take the median of a[low], a[mid], a[high] and swap it into a[low]. For 10..70: median(10, 40, 70) = 40; partition gives 10 20 30 <b>40</b> 50 60 70, an even split; sorted input becomes a best case.</p>
<p><b>Random pivot (2 marks).</b> Swap a randomly chosen element into a[low]. No particular input is bad; the expected number of comparisons is about $1.39 n\log_2 n$ for every input, so expected time $\Theta(n\log n)$.</p>`},
    {q: "Is quick sort stable? Is it in-place? Justify with an example and discuss its space complexity in the best and worst case. How can the worst-case stack depth be reduced to O(log n)? (6 marks)", m: 6, ans: String.raw`<p><b>Stability (2 marks).</b> No. (3,a), (3,b), (1,c): pivot (3,a); i runs past both, j stops at (1,c); the final swap gives (1,c), (3,b), (3,a): equal keys reversed.</p>
<p><b>In-place (1 mark).</b> Yes: elements are swapped inside the array; only a few variables per call.</p>
<p><b>Space (2 marks).</b> The recursion stack holds one frame per active call: $O(\log n)$ when splits are balanced, $O(n)$ in the worst case (sorted input with the first-element pivot).</p>
<p><b>Reduction (1 mark).</b> Recurse on the <b>smaller</b> part and handle the larger part with a loop (tail-call elimination). Each recursive call then has at most half the elements, so the stack depth is at most $\log_2 n$.</p>`},
    {q: "Compare Hoare (first-element, two-pointer) and Lomuto (last-element, one-pointer) partition schemes. Partition 24, 9, 29, 14, 19, 27 once with each and state the pivot index. (6 marks)", m: 6, ans: String.raw`<p><b>Hoare, pivot 24 (2 marks).</b> i stops at 29 (2), j at 19 (4): swap → 24 9 19 14 29 27. i stops at 29 (4), j at 14 (3): crossed; swap a[0], a[3] → 14 9 19 <b>24</b> 29 27, pivot index 3.</p>
<p><b>Lomuto, pivot 27 (2 marks).</b> Scan j = 0..4 moving every element $\le$ 27 (24, 9, 14, 19) to the front: 24 9 14 19 29 27; then swap a[4] and a[5] → 24 9 14 19 <b>27</b> 29, pivot index 4.</p>
<p><b>Comparison (2 marks).</b> Hoare scans from both ends and swaps only pairs that are both misplaced (fewer swaps, about three times fewer on random data); Lomuto is simpler to code and prove but does a swap for every small element and degrades badly on many equal keys. Both are $\Theta(n)$ per partition, in-place and unstable.</p>`}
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
})(root, 'quick'); }
});

COURSE.lessons.push({
  id: "m3-9",
  mod: 3,
  title: "Merge sort: merging, dry run and analysis",
  min: 50,
  hy: true,
  html: String.raw`
<p class="lead">Merge sort (John von Neumann, 1945) splits the array into two halves, sorts each half recursively and merges the two sorted halves. It always takes $\Theta(n \log n)$ time and is stable, at the price of an extra array of size $n$.</p>

<h2>1. Merging two sorted lists</h2>
<p>The heart of the algorithm. Given sorted A (m elements) and B (n elements), repeatedly compare the front elements, copy the smaller one to C and advance in that list; when one list runs out, copy the rest of the other.</p>
<div class="box formula"><p class="t">Key idea: merging costs</p>
<ul>
<li>Every element is copied once: $m + n$ moves.</li>
<li>Comparisons: at least $\min(m, n)$ (one list runs out early) and at most $m + n - 1$ (the lists interleave until the last element).</li>
<li>So merging is $\Theta(m + n)$: linear.</li>
<li>Taking from the left list when keys are equal (<code>a[i] &lt;= a[j]</code>) keeps merge sort <b>stable</b>.</li>
</ul></div>
<pre><code>/* merge sorted a[low..mid] and a[mid+1..high] into a[low..high] */
void merge(int a[], int low, int mid, int high) {
    int i = low, j = mid + 1, k = 0;
    int *b = (int *) malloc((high - low + 1) * sizeof(int));
    while (i &lt;= mid &amp;&amp; j &lt;= high) {
        if (a[i] &lt;= a[j])          /* &lt;= keeps equal keys in order: stable */
            b[k++] = a[i++];
        else
            b[k++] = a[j++];
    }
    while (i &lt;= mid)  b[k++] = a[i++];     /* copy leftovers of left half  */
    while (j &lt;= high) b[k++] = a[j++];     /* copy leftovers of right half */
    for (k = 0; k &lt; high - low + 1; k++)   /* copy back                    */
        a[low + k] = b[k];
    free(b);
}

void merge_sort(int a[], int low, int high) {
    int mid;
    if (low &lt; high) {                      /* 2 or more elements */
        mid = (low + high) / 2;
        merge_sort(a, low, mid);           /* sort left half     */
        merge_sort(a, mid + 1, high);      /* sort right half    */
        merge(a, low, mid, high);          /* merge them         */
    }
}</code></pre>
<p>(Needs <code>#include &lt;stdlib.h&gt;</code>. A lab version can use a global array <code>int b[MAX]</code> instead of malloc.)</p>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Merge A = 3, 27, 38, 43 and B = 9, 10, 82. Count the comparisons.</p>
<p class="sol">Solution</p>
<ol><li>3 vs 9: take 3. C = 3.</li>
<li>27 vs 9: take 9. 27 vs 10: take 10. C = 3 9 10.</li>
<li>27 vs 82: take 27. 38 vs 82: take 38. 43 vs 82: take 43. C = 3 9 10 27 38 43.</li>
<li>A is exhausted; copy the rest of B: 82.</li></ol>
<p class="ans">Answer: C = 3 9 10 27 38 43 82 after 6 comparisons ($= m + n - 1 = 4 + 3 - 1$, the maximum).</p></div>

<div class="box def"><p class="t">Definitions</p>
<ul><li><b>Run:</b> a sorted block of consecutive elements.</li><li><b>Merge:</b> combine two sorted runs into one sorted run in linear time.</li><li><b>Divide and conquer:</b> split the problem into smaller copies of itself, solve them recursively, combine the answers.</li><li><b>Stable sort:</b> equal keys keep their original relative order.</li></ul></div>
<h3>Picture it: the merge of Worked example 1</h3>
<svg class="fig" viewBox="0 0 680 215" role="img" aria-label="Merging 3 27 38 43 with 9 10 82: each output cell is taken from the list whose front is smaller; 6 comparisons">
<text x="40" y="16" font-size="12" class="t-blue">A (sorted left half)</text><text x="400" y="16" font-size="12" class="t-purple">B (sorted right half)</text>
<rect x="40" y="24" width="50" height="32" rx="4" class="s-blue f-blue" stroke-width="1.6"/><text x="65.0" y="45" text-anchor="middle" font-size="13" class="t-blue">3</text>
<rect x="96" y="24" width="50" height="32" rx="4" class="s-blue f-blue" stroke-width="1.6"/><text x="121.0" y="45" text-anchor="middle" font-size="13" class="t-blue">27</text>
<rect x="152" y="24" width="50" height="32" rx="4" class="s-blue f-blue" stroke-width="1.6"/><text x="177.0" y="45" text-anchor="middle" font-size="13" class="t-blue">38</text>
<rect x="208" y="24" width="50" height="32" rx="4" class="s-blue f-blue" stroke-width="1.6"/><text x="233.0" y="45" text-anchor="middle" font-size="13" class="t-blue">43</text>
<rect x="400" y="24" width="50" height="32" rx="4" class="s-purple f-purple" stroke-width="1.6"/><text x="425.0" y="45" text-anchor="middle" font-size="13" class="t-purple">9</text>
<rect x="456" y="24" width="50" height="32" rx="4" class="s-purple f-purple" stroke-width="1.6"/><text x="481.0" y="45" text-anchor="middle" font-size="13" class="t-purple">10</text>
<rect x="512" y="24" width="50" height="32" rx="4" class="s-purple f-purple" stroke-width="1.6"/><text x="537.0" y="45" text-anchor="middle" font-size="13" class="t-purple">82</text>
<line x1="65.0" y1="56" x2="175.0" y2="138" class="s-blue" stroke-width="1.2" opacity="0.6"/>
<line x1="425.0" y1="56" x2="231.0" y2="138" class="s-purple" stroke-width="1.2" opacity="0.6"/>
<line x1="481.0" y1="56" x2="287.0" y2="138" class="s-purple" stroke-width="1.2" opacity="0.6"/>
<line x1="121.0" y1="56" x2="343.0" y2="138" class="s-blue" stroke-width="1.2" opacity="0.6"/>
<line x1="177.0" y1="56" x2="399.0" y2="138" class="s-blue" stroke-width="1.2" opacity="0.6"/>
<line x1="233.0" y1="56" x2="455.0" y2="138" class="s-blue" stroke-width="1.2" opacity="0.6"/>
<line x1="537.0" y1="56" x2="511.0" y2="138" class="s-purple" stroke-width="1.2" opacity="0.6"/>
<rect x="150" y="140" width="50" height="32" rx="4" class="s-blue f-blue" stroke-width="1.6"/><text x="175.0" y="161" text-anchor="middle" font-size="13" class="t-blue">3</text>
<text x="175.0" y="188" text-anchor="middle" font-size="10" class="t-mute">cmp 1</text>
<rect x="206" y="140" width="50" height="32" rx="4" class="s-purple f-purple" stroke-width="1.6"/><text x="231.0" y="161" text-anchor="middle" font-size="13" class="t-purple">9</text>
<text x="231.0" y="188" text-anchor="middle" font-size="10" class="t-mute">cmp 2</text>
<rect x="262" y="140" width="50" height="32" rx="4" class="s-purple f-purple" stroke-width="1.6"/><text x="287.0" y="161" text-anchor="middle" font-size="13" class="t-purple">10</text>
<text x="287.0" y="188" text-anchor="middle" font-size="10" class="t-mute">cmp 3</text>
<rect x="318" y="140" width="50" height="32" rx="4" class="s-blue f-blue" stroke-width="1.6"/><text x="343.0" y="161" text-anchor="middle" font-size="13" class="t-blue">27</text>
<text x="343.0" y="188" text-anchor="middle" font-size="10" class="t-mute">cmp 4</text>
<rect x="374" y="140" width="50" height="32" rx="4" class="s-blue f-blue" stroke-width="1.6"/><text x="399.0" y="161" text-anchor="middle" font-size="13" class="t-blue">38</text>
<text x="399.0" y="188" text-anchor="middle" font-size="10" class="t-mute">cmp 5</text>
<rect x="430" y="140" width="50" height="32" rx="4" class="s-blue f-blue" stroke-width="1.6"/><text x="455.0" y="161" text-anchor="middle" font-size="13" class="t-blue">43</text>
<text x="455.0" y="188" text-anchor="middle" font-size="10" class="t-mute">cmp 6</text>
<rect x="486" y="140" width="50" height="32" rx="4" class="s-purple f-purple" stroke-width="1.6"/><text x="511.0" y="161" text-anchor="middle" font-size="13" class="t-purple">82</text>
<text x="511.0" y="188" text-anchor="middle" font-size="10" class="t-mute">copy</text>
<text x="60" y="161" font-size="12" class="t-green">output C</text>
<text x="340" y="208" text-anchor="middle" font-size="11" class="t-mute">6 comparisons (= 4 + 3 - 1, the maximum); when A runs out, 82 is copied without comparing</text>
</svg>
<p>The two fronts are compared; the smaller one is copied to C and that list's pointer moves on. Blue cells came from A, purple from B. Using <code>&lt;=</code> takes from A on a tie, which is what makes merge sort stable.</p>
<h2>2. Merge sort: divide, conquer, combine</h2>
<ol>
<li><b>Divide:</b> mid = (low + high)/2 splits a[low..high] into a[low..mid] and a[mid+1..high].</li>
<li><b>Conquer:</b> sort both halves recursively (a single element is already sorted: the base case).</li>
<li><b>Combine:</b> merge the two sorted halves.</li>
</ol>
<svg viewBox="0 0 384 318" class="fig" role="img" aria-label="Merge sort of 38 27 43 3 9 82 10: the array is split in halves down to single elements, then merged back: 27 38, 3 43, 9 82, 10; then 3 27 38 43 and 9 10 82; finally 3 9 10 27 38 43 82" style="max-width:384px"><rect x="70" y="10" width="210" height="22" class="s-blue f-blue" stroke-width="1.5"/><text x="85.0" y="25" fill="currentColor" font-size="11" text-anchor="middle">38</text><line x1="100" y1="10" x2="100" y2="32" stroke="currentColor" stroke-dasharray="2 2"/><text x="115.0" y="25" fill="currentColor" font-size="11" text-anchor="middle">27</text><line x1="130" y1="10" x2="130" y2="32" stroke="currentColor" stroke-dasharray="2 2"/><text x="145.0" y="25" fill="currentColor" font-size="11" text-anchor="middle">43</text><line x1="160" y1="10" x2="160" y2="32" stroke="currentColor" stroke-dasharray="2 2"/><text x="175.0" y="25" fill="currentColor" font-size="11" text-anchor="middle">3</text><line x1="190" y1="10" x2="190" y2="32" stroke="currentColor" stroke-dasharray="2 2"/><text x="205.0" y="25" fill="currentColor" font-size="11" text-anchor="middle">9</text><line x1="220" y1="10" x2="220" y2="32" stroke="currentColor" stroke-dasharray="2 2"/><text x="235.0" y="25" fill="currentColor" font-size="11" text-anchor="middle">82</text><line x1="250" y1="10" x2="250" y2="32" stroke="currentColor" stroke-dasharray="2 2"/><text x="265.0" y="25" fill="currentColor" font-size="11" text-anchor="middle">10</text><text x="4" y="25" class="t-blue" font-size="11">divide</text><rect x="70" y="54" width="120" height="22" class="s-blue f-blue" stroke-width="1.5"/><text x="85.0" y="69" fill="currentColor" font-size="11" text-anchor="middle">38</text><line x1="100" y1="54" x2="100" y2="76" stroke="currentColor" stroke-dasharray="2 2"/><text x="115.0" y="69" fill="currentColor" font-size="11" text-anchor="middle">27</text><line x1="130" y1="54" x2="130" y2="76" stroke="currentColor" stroke-dasharray="2 2"/><text x="145.0" y="69" fill="currentColor" font-size="11" text-anchor="middle">43</text><line x1="160" y1="54" x2="160" y2="76" stroke="currentColor" stroke-dasharray="2 2"/><text x="175.0" y="69" fill="currentColor" font-size="11" text-anchor="middle">3</text><rect x="204" y="54" width="90" height="22" class="s-blue f-blue" stroke-width="1.5"/><text x="219.0" y="69" fill="currentColor" font-size="11" text-anchor="middle">9</text><line x1="234" y1="54" x2="234" y2="76" stroke="currentColor" stroke-dasharray="2 2"/><text x="249.0" y="69" fill="currentColor" font-size="11" text-anchor="middle">82</text><line x1="264" y1="54" x2="264" y2="76" stroke="currentColor" stroke-dasharray="2 2"/><text x="279.0" y="69" fill="currentColor" font-size="11" text-anchor="middle">10</text><text x="4" y="69" class="t-blue" font-size="11">divide</text><rect x="70" y="98" width="60" height="22" class="s-blue f-blue" stroke-width="1.5"/><text x="85.0" y="113" fill="currentColor" font-size="11" text-anchor="middle">38</text><line x1="100" y1="98" x2="100" y2="120" stroke="currentColor" stroke-dasharray="2 2"/><text x="115.0" y="113" fill="currentColor" font-size="11" text-anchor="middle">27</text><rect x="144" y="98" width="60" height="22" class="s-blue f-blue" stroke-width="1.5"/><text x="159.0" y="113" fill="currentColor" font-size="11" text-anchor="middle">43</text><line x1="174" y1="98" x2="174" y2="120" stroke="currentColor" stroke-dasharray="2 2"/><text x="189.0" y="113" fill="currentColor" font-size="11" text-anchor="middle">3</text><rect x="218" y="98" width="60" height="22" class="s-blue f-blue" stroke-width="1.5"/><text x="233.0" y="113" fill="currentColor" font-size="11" text-anchor="middle">9</text><line x1="248" y1="98" x2="248" y2="120" stroke="currentColor" stroke-dasharray="2 2"/><text x="263.0" y="113" fill="currentColor" font-size="11" text-anchor="middle">82</text><rect x="292" y="98" width="30" height="22" class="s-blue f-blue" stroke-width="1.5"/><text x="307.0" y="113" fill="currentColor" font-size="11" text-anchor="middle">10</text><text x="4" y="113" class="t-blue" font-size="11">divide</text><rect x="70" y="142" width="30" height="22" class="s-amber f-amber" stroke-width="1.5"/><text x="85.0" y="157" fill="currentColor" font-size="11" text-anchor="middle">38</text><rect x="114" y="142" width="30" height="22" class="s-amber f-amber" stroke-width="1.5"/><text x="129.0" y="157" fill="currentColor" font-size="11" text-anchor="middle">27</text><rect x="158" y="142" width="30" height="22" class="s-amber f-amber" stroke-width="1.5"/><text x="173.0" y="157" fill="currentColor" font-size="11" text-anchor="middle">43</text><rect x="202" y="142" width="30" height="22" class="s-amber f-amber" stroke-width="1.5"/><text x="217.0" y="157" fill="currentColor" font-size="11" text-anchor="middle">3</text><rect x="246" y="142" width="30" height="22" class="s-amber f-amber" stroke-width="1.5"/><text x="261.0" y="157" fill="currentColor" font-size="11" text-anchor="middle">9</text><rect x="290" y="142" width="30" height="22" class="s-amber f-amber" stroke-width="1.5"/><text x="305.0" y="157" fill="currentColor" font-size="11" text-anchor="middle">82</text><rect x="334" y="142" width="30" height="22" class="s-amber f-amber" stroke-width="1.5"/><text x="349.0" y="157" fill="currentColor" font-size="11" text-anchor="middle">10</text><rect x="70" y="186" width="60" height="22" class="s-green f-green" stroke-width="1.5"/><text x="85.0" y="201" fill="currentColor" font-size="11" text-anchor="middle">27</text><line x1="100" y1="186" x2="100" y2="208" stroke="currentColor" stroke-dasharray="2 2"/><text x="115.0" y="201" fill="currentColor" font-size="11" text-anchor="middle">38</text><rect x="144" y="186" width="60" height="22" class="s-green f-green" stroke-width="1.5"/><text x="159.0" y="201" fill="currentColor" font-size="11" text-anchor="middle">3</text><line x1="174" y1="186" x2="174" y2="208" stroke="currentColor" stroke-dasharray="2 2"/><text x="189.0" y="201" fill="currentColor" font-size="11" text-anchor="middle">43</text><rect x="218" y="186" width="60" height="22" class="s-green f-green" stroke-width="1.5"/><text x="233.0" y="201" fill="currentColor" font-size="11" text-anchor="middle">9</text><line x1="248" y1="186" x2="248" y2="208" stroke="currentColor" stroke-dasharray="2 2"/><text x="263.0" y="201" fill="currentColor" font-size="11" text-anchor="middle">82</text><rect x="292" y="186" width="30" height="22" class="s-green f-green" stroke-width="1.5"/><text x="307.0" y="201" fill="currentColor" font-size="11" text-anchor="middle">10</text><text x="4" y="201" class="t-green" font-size="11">merge</text><rect x="70" y="230" width="120" height="22" class="s-green f-green" stroke-width="1.5"/><text x="85.0" y="245" fill="currentColor" font-size="11" text-anchor="middle">3</text><line x1="100" y1="230" x2="100" y2="252" stroke="currentColor" stroke-dasharray="2 2"/><text x="115.0" y="245" fill="currentColor" font-size="11" text-anchor="middle">27</text><line x1="130" y1="230" x2="130" y2="252" stroke="currentColor" stroke-dasharray="2 2"/><text x="145.0" y="245" fill="currentColor" font-size="11" text-anchor="middle">38</text><line x1="160" y1="230" x2="160" y2="252" stroke="currentColor" stroke-dasharray="2 2"/><text x="175.0" y="245" fill="currentColor" font-size="11" text-anchor="middle">43</text><rect x="204" y="230" width="90" height="22" class="s-green f-green" stroke-width="1.5"/><text x="219.0" y="245" fill="currentColor" font-size="11" text-anchor="middle">9</text><line x1="234" y1="230" x2="234" y2="252" stroke="currentColor" stroke-dasharray="2 2"/><text x="249.0" y="245" fill="currentColor" font-size="11" text-anchor="middle">10</text><line x1="264" y1="230" x2="264" y2="252" stroke="currentColor" stroke-dasharray="2 2"/><text x="279.0" y="245" fill="currentColor" font-size="11" text-anchor="middle">82</text><text x="4" y="245" class="t-green" font-size="11">merge</text><rect x="70" y="274" width="210" height="22" class="s-teal f-teal" stroke-width="1.5"/><text x="85.0" y="289" fill="currentColor" font-size="11" text-anchor="middle">3</text><line x1="100" y1="274" x2="100" y2="296" stroke="currentColor" stroke-dasharray="2 2"/><text x="115.0" y="289" fill="currentColor" font-size="11" text-anchor="middle">9</text><line x1="130" y1="274" x2="130" y2="296" stroke="currentColor" stroke-dasharray="2 2"/><text x="145.0" y="289" fill="currentColor" font-size="11" text-anchor="middle">10</text><line x1="160" y1="274" x2="160" y2="296" stroke="currentColor" stroke-dasharray="2 2"/><text x="175.0" y="289" fill="currentColor" font-size="11" text-anchor="middle">27</text><line x1="190" y1="274" x2="190" y2="296" stroke="currentColor" stroke-dasharray="2 2"/><text x="205.0" y="289" fill="currentColor" font-size="11" text-anchor="middle">38</text><line x1="220" y1="274" x2="220" y2="296" stroke="currentColor" stroke-dasharray="2 2"/><text x="235.0" y="289" fill="currentColor" font-size="11" text-anchor="middle">43</text><line x1="250" y1="274" x2="250" y2="296" stroke="currentColor" stroke-dasharray="2 2"/><text x="265.0" y="289" fill="currentColor" font-size="11" text-anchor="middle">82</text><text x="4" y="289" class="t-green" font-size="11">merge</text><line x1="175.0" y1="32" x2="130.0" y2="54" stroke="currentColor"/><line x1="175.0" y1="32" x2="249.0" y2="54" stroke="currentColor"/><line x1="130.0" y1="76" x2="100.0" y2="98" stroke="currentColor"/><line x1="130.0" y1="76" x2="174.0" y2="98" stroke="currentColor"/><line x1="249.0" y1="76" x2="248.0" y2="98" stroke="currentColor"/><line x1="249.0" y1="76" x2="307.0" y2="98" stroke="currentColor"/><line x1="100.0" y1="120" x2="85.0" y2="142" stroke="currentColor"/><line x1="100.0" y1="120" x2="129.0" y2="142" stroke="currentColor"/><line x1="174.0" y1="120" x2="173.0" y2="142" stroke="currentColor"/><line x1="174.0" y1="120" x2="217.0" y2="142" stroke="currentColor"/><line x1="248.0" y1="120" x2="261.0" y2="142" stroke="currentColor"/><line x1="248.0" y1="120" x2="305.0" y2="142" stroke="currentColor"/><line x1="307.0" y1="120" x2="349.0" y2="142" stroke="currentColor"/><line x1="85.0" y1="164" x2="100.0" y2="186" stroke="currentColor"/><line x1="129.0" y1="164" x2="100.0" y2="186" stroke="currentColor"/><line x1="173.0" y1="164" x2="174.0" y2="186" stroke="currentColor"/><line x1="217.0" y1="164" x2="174.0" y2="186" stroke="currentColor"/><line x1="261.0" y1="164" x2="248.0" y2="186" stroke="currentColor"/><line x1="305.0" y1="164" x2="248.0" y2="186" stroke="currentColor"/><line x1="349.0" y1="164" x2="307.0" y2="186" stroke="currentColor"/><line x1="100.0" y1="208" x2="130.0" y2="230" stroke="currentColor"/><line x1="174.0" y1="208" x2="130.0" y2="230" stroke="currentColor"/><line x1="248.0" y1="208" x2="249.0" y2="230" stroke="currentColor"/><line x1="307.0" y1="208" x2="249.0" y2="230" stroke="currentColor"/><line x1="130.0" y1="252" x2="175.0" y2="274" stroke="currentColor"/><line x1="249.0" y1="252" x2="175.0" y2="274" stroke="currentColor"/></svg>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Sort 38, 27, 43, 3, 9, 82, 10 by merge sort. List the merges in the order the recursive program performs them.</p>
<p class="sol">Solution</p>
<div class="tw"><table><tr><th class="l">Merge (in order of execution)</th><th class="l">Result</th><th>Comparisons</th></tr>
<tr><td class="l">[38] + [27]</td><td class="l">[27 38]</td><td>1</td></tr>
<tr><td class="l">[43] + [3]</td><td class="l">[3 43]</td><td>1</td></tr>
<tr><td class="l">[27 38] + [3 43]</td><td class="l">[3 27 38 43]</td><td>3</td></tr>
<tr><td class="l">[9] + [82]</td><td class="l">[9 82]</td><td>1</td></tr>
<tr><td class="l">[9 82] + [10]</td><td class="l">[9 10 82]</td><td>2</td></tr>
<tr><td class="l">[3 27 38 43] + [9 10 82]</td><td class="l">[3 9 10 27 38 43 82]</td><td>6</td></tr></table></div>
<ol><li>With 7 elements, mid = 3 splits into 4 + 3; then 2 + 2 and 2 + 1. The left half is completely sorted before the right half is touched (depth-first order).</li></ol>
<p class="ans">Answer: 3 9 10 27 38 43 82 with 14 comparisons in total. The instrumented program printed these six merges in exactly this order.</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Sort 70, 20, 50, 10, 90, 30, 60, 40 with merge sort and show the array after each merge.</p>
<p class="sol">Solution</p>
<div class="tw"><table><tr><th class="l">Merge</th><th class="l">Array after it</th></tr>
<tr><td class="l">merge(0..1)</td><td class="l"><b>20 70</b> 50 10 90 30 60 40</td></tr>
<tr><td class="l">merge(2..3)</td><td class="l">20 70 <b>10 50</b> 90 30 60 40</td></tr>
<tr><td class="l">merge(0..3)</td><td class="l"><b>10 20 50 70</b> 90 30 60 40</td></tr>
<tr><td class="l">merge(4..5)</td><td class="l">10 20 50 70 <b>30 90</b> 60 40</td></tr>
<tr><td class="l">merge(6..7)</td><td class="l">10 20 50 70 30 90 <b>40 60</b></td></tr>
<tr><td class="l">merge(4..7)</td><td class="l">10 20 50 70 <b>30 40 60 90</b></td></tr>
<tr><td class="l">merge(0..7)</td><td class="l"><b>10 20 30 40 50 60 70 90</b></td></tr></table></div>
<p class="ans">Answer: 7 merges ($n - 1$ for $n$ elements), 3 levels of merging ($\log_2 8$), 17 comparisons in total (the last merge alone takes $4 + 4 - 1 = 7$).</p></div>

<h3>Bottom-up (iterative) merge sort</h3>
<p>The recursion only decides <i>which</i> runs to merge. You can do the same merges without recursion: merge runs of width 1 into runs of width 2, then 2 into 4, and so on. Same $\Theta(n\log n)$ time, no recursion stack.</p>
<pre><code>void merge_sort_bu(int a[], int tmp[], int n) {     /* bottom-up, no recursion */
    int width, low, mid, high;
    for (width = 1; width &lt; n; width *= 2)
        for (low = 0; low + width &lt; n; low += 2 * width) {
            mid = low + width - 1;
            high = low + 2 * width - 1;
            if (high &gt; n - 1) high = n - 1;     /* last run may be short */
            merge(a, tmp, low, mid, high);
        }
}</code></pre>
<div class="steps">
<div class="st"><b>Start:</b> 70 20 50 10 90 30 60 40, eight runs of width 1.</div>
<div class="st"><b>width = 1:</b> merge (70)(20), (50)(10), (90)(30), (60)(40): 20 70 | 10 50 | 30 90 | 40 60. 4 merges, 4 comparisons.</div>
<div class="st"><b>width = 2:</b> merge (20 70)(10 50) and (30 90)(40 60): 10 20 50 70 | 30 40 60 90. 2 merges, 3 + 3 = 6 comparisons.</div>
<div class="st"><b>width = 4:</b> merge (10 20 50 70)(30 40 60 90): 10 20 30 40 50 60 70 90 with 7 comparisons. Total 17 comparisons, 7 merges, 3 passes: identical to the recursive version. (Compiled program output: the same three lines.)</div>
<div class="st"><b>Odd n:</b> for 38 27 43 3 9 82 10 the lone 10 waits: width 1 gives 27 38 | 3 43 | 9 82 | 10, width 2 gives 3 27 38 43 | 9 10 82, width 4 gives the sorted array (14 comparisons).</div>
</div>
<h2>3. Analysis</h2>
<div class="box formula"><p class="t">Key idea: merge sort complexity</p>
<ul>
<li>Recurrence: $T(n) = 2T(n/2) + cn$, $T(1) = c$ $\Rightarrow$ $T(n) = cn\log_2 n + cn = \Theta(n \log n)$ (back substitution, recursion tree, or master theorem case 2).</li>
<li>Recursion tree: $\log_2 n$ levels of merging, each level merges a total of $n$ elements, so $n \log_2 n$ work.</li>
<li><b>Best = average = worst = $\Theta(n \log n)$</b>: the splitting does not depend on the data. Comparisons range from about $\frac{n}{2}\log_2 n$ (12 for 8 sorted elements) to about $n \log_2 n$ (17 for the example above).</li>
<li>Space: $\Theta(n)$ for the temporary array plus $O(\log n)$ stack. Not in-place.</li>
<li><b>Stable</b> (with <code>&lt;=</code> in merge). Not adaptive.</li>
</ul></div>
<div class="tw"><table>
<tr><th class="l">Point</th><th class="l">Merge sort</th><th class="l">Quick sort</th></tr>
<tr><td class="l">Approach</td><td class="l">easy divide (middle), hard combine (merge)</td><td class="l">hard divide (partition), no combine</td></tr>
<tr><td class="l">Worst case</td><td class="l g">$\Theta(n \log n)$</td><td class="l r">$\Theta(n^2)$</td></tr>
<tr><td class="l">Average case</td><td class="l">$\Theta(n \log n)$</td><td class="l">$\Theta(n \log n)$, smaller constant in practice</td></tr>
<tr><td class="l">Extra space</td><td class="l r">$\Theta(n)$</td><td class="l g">$O(\log n)$ stack</td></tr>
<tr><td class="l">Stable</td><td class="l g">yes</td><td class="l r">no</td></tr>
<tr><td class="l">Best suited for</td><td class="l">linked lists, external (disk) sorting, when stability or a guaranteed bound is needed</td><td class="l">arrays in main memory</td></tr>
</table></div>
<h3>Applications</h3>
<ul>
<li><b>External sorting:</b> sort chunks that fit in memory, write them as sorted runs, then merge the runs (k-way merge). Used for files too large for RAM.</li>
<li><b>Sorting linked lists:</b> merging needs only sequential access and no extra array (just relink nodes), so merge sort is the natural $O(n \log n)$ list sort.</li>
<li><b>Counting inversions</b> in $O(n \log n)$: when an element of the right half is taken before remaining left elements, it forms inversions with all of them.</li>
<li>Library sorts that must be stable (Python's and Java's object sort, TimSort, are merge-based).</li>
</ul>

<div class="tool"><p class="tt">Sorting step-through tracer <span>type up to 12 integers, choose an algorithm, then press Next step; bold = in its final place, shaded = cells moved or worked on in that step</span></p>
<div class="row"><label>Array <input data-x="arr" value="38 27 43 3 9 82 10" style="width:230px"></label> <label>Algorithm <select data-x="alg"><option value="bubble">Bubble sort</option><option value="selection">Selection sort</option><option value="insertion">Insertion sort</option><option value="counting">Counting sort</option><option value="quick">Quick sort (first-element pivot)</option><option value="merge">Merge sort</option></select></label> <button class="btn" data-x="go">Load</button></div>
<div class="row"><button class="btn" data-x="nx">Next step</button><button class="btn" data-x="all">Show all steps</button><button class="btn" data-x="rnd">Random array</button> <span data-x="cnt"></span></div>
<div class="out" data-x="log"></div>
<div class="out" data-x="sum"></div>
</div>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">How many comparisons does merge sort make on 8 elements that are already sorted, and on the "worst" order 1 5 3 7 2 6 4 8?</p>
<p class="sol">Solution</p>
<ol><li>Sorted: each merge of two runs of length $m$ stops after $m$ comparisons (the left run empties first): $4 \times 1 + 2 \times 2 + 1 \times 4 = 12 = \frac n2 \log_2 n$.</li>
<li>Worst: every merge interleaves fully and needs $m + m - 1$ comparisons: $4 \times 1 + 2 \times 3 + 1 \times 7 = 17 = n\log_2 n - n + 1$.</li>
<li>The compiled program printed 12 and 17.</li></ol>
<p class="ans">Answer: 12 and 17. The number of comparisons varies a little, but the merge pattern (and the $\Theta(n\log n)$ order) never changes: merge sort is not adaptive.</p></div>

<div class="wex"><p class="lab">Worked example 5</p>
<p class="q">Use merging to count the inversions of 2, 4, 1, 3, 5.</p>
<p class="sol">Solution</p>
<ol><li>When merge takes a[j] from the right run while a[i..mid] are still waiting in the left run, a[j] is smaller than all $mid - i + 1$ of them: add that many inversions.</li>
<li>Merge (2)(4): 0. Merge (2 4)(1): 1 is taken while 2 and 4 wait: +2. Merge (3)(5): 0. Merge (1 2 4)(3 5): 3 is taken while 4 waits: +1.</li></ol>
<p class="ans">Answer: 3 inversions, (2,1), (4,1), (4,3), found in $O(n\log n)$ instead of checking all $\binom{n}{2}$ pairs. (For 38 27 43 3 9 82 10 the same program found 11.)</p></div>

<div class="reveal"><button type="button" class="btn">Try it first: n = 1000. How many merges, how many levels?</button><div hidden>
<p>Every merge joins two runs into one, starting from 1000 runs of one element and ending with one run: $1000 - 1 = 999$ merges. Levels: $\lceil\log_2 1000\rceil = 10$ (since $2^9 = 512 &lt; 1000 \le 1024 = 2^{10}$). Each level merges at most 1000 elements, so fewer than $10 \times 1000$ comparisons.</p></div></div>
<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Forgetting the two "copy the leftovers" loops after the main merge loop; the last elements are then lost.</li>
<li>Writing <code>if (low &lt;= high)</code> as the base-case test: a one-element range would recurse forever. Use <code>low &lt; high</code>.</li>
<li>Splitting as (low, mid - 1) and (mid, high) with mid = (low + high)/2: for two elements this gives an empty and a two-element range, which never shrinks.</li>
<li>Showing merges level by level when asked for the order of the recursive program (the left subtree is fully merged first). Either picture is fine for "sort using merge sort", but say which you are showing.</li>
<li>Claiming merge sort is in-place. The standard array version needs $\Theta(n)$ extra space.</li>
</ul></div>
<div class="box tip"><p class="t">Exam tip: drawing merge sort</p>
<p>Draw the split tree going down (blue in the figure) and the merge tree coming back up (green), with the merged list written at every node. Then write the recurrence $T(n) = 2T(n/2) + n$ and its solution: that is a complete 10-mark answer.</p></div>
<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Comparisons to merge runs of sizes m and n</div><div class="bk">between $\min(m, n)$ and $m + n - 1$</div></div>
<div class="flip"><div class="fr">Merge sort recurrence</div><div class="bk">$T(n) = 2T(n/2) + n$: $\Theta(n\log n)$ in every case</div></div>
<div class="flip"><div class="fr">Number of merges for n elements</div><div class="bk">$n - 1$</div></div>
<div class="flip"><div class="fr">Extra space</div><div class="bk">$\Theta(n)$ temporary array + $O(\log n)$ stack (not in-place)</div></div>
<div class="flip"><div class="fr">What makes it stable?</div><div class="bk">On a tie, take from the left run (&lt;= in merge)</div></div>
<div class="flip"><div class="fr">Divide / conquer / combine</div><div class="bk">split at mid (O(1)) / sort halves / merge (O(n))</div></div>
<div class="flip"><div class="fr">Bottom-up merge sort</div><div class="bk">merge widths 1, 2, 4, ... in loops; no recursion</div></div>
<div class="flip"><div class="fr">Best uses</div><div class="bk">linked lists, external (disk) sorting, when stability or a guaranteed $n\log n$ is needed</div></div>
</div>`,
  quiz: [
    {q: "The time complexity of merge sort in the worst case is:", o: [String.raw`$\Theta(n \log n)$`, String.raw`$\Theta(n)$`, String.raw`$\Theta(n^2)$`, String.raw`$\Theta(\log n)$`], a: 0, w: String.raw`T(n) = 2T(n/2) + n in every case: $\Theta(n \log n)$.`},
    {q: "Merging two sorted lists of sizes m and n needs at most how many comparisons?", o: ["m + n - 1", "m + n", "mn", "min(m, n)"], a: 0, w: "Each comparison outputs one element, and the last element needs no comparison."},
    {q: "The extra space needed by array merge sort is:", o: ["$O(n)$", String.raw`$O(\log n)$ only`, "$O(1)$", "$O(n^2)$"], a: 0, w: "The merge step copies into a temporary array of up to n elements."},
    {q: "Which property makes merge sort stable?", o: ["It takes the left element when keys are equal (a[i] <= a[j])", "It splits at the middle", "It is recursive", "It uses an extra array"], a: 0, w: "Taking from the left half on ties keeps equal keys in their original order."},
    {q: "In merge sort of 38 27 43 3 9 82 10 (recursive, top-down), the third merge performed is:", o: ["[27 38] + [3 43]", "[9] + [82]", "[43] + [3]", "[9 82] + [10]"], a: 0, w: "Merges: [38]+[27], [43]+[3], then [27 38]+[3 43] before the right half is touched."},
    {q: "Merge sort is preferred over quick sort when:", o: ["memory is very limited", "the array is tiny", "a guaranteed O(n log n) bound or stability is required, or data is in a linked list or on disk", "the data is already sorted and we want O(n)"], a: 2, w: "Merge sort never degrades to n^2, is stable and works with sequential access."},
    {q: "How many merge operations does merge sort perform on n elements?", o: ["log n", "n", "n - 1", "n log n"], a: 2, w: "Every merge combines two parts into one; starting from n single elements, n - 1 merges leave one sorted list."},
    {q: "Merging 3 27 38 43 with 9 10 82 takes how many comparisons?", o: ["6", "7", "4", "3"], a: 0, w: "Comparisons: 3/9, 27/9, 27/10, 27/82, 38/82, 43/82; then A is empty and 82 is copied. 6 = 4 + 3 - 1. 7 counts the final copy as a comparison."},
    {q: "Merge sort on 8 already sorted elements makes how many comparisons?", o: ["12", "17", "7", "28"], a: 0, w: "Each merge stops when the left run empties: 4·1 + 2·2 + 1·4 = 12. 17 is the worst case; 28 is bubble sort."},
    {q: "Bottom-up merge sort of 70 20 50 10 90 30 60 40: the array after the width-2 pass is", o: ["10 20 50 70 30 40 60 90", "20 70 10 50 30 90 40 60", "10 20 30 40 50 60 70 90", "20 70 10 50 90 30 60 40"], a: 0, w: "Width 1 gives 20 70 | 10 50 | 30 90 | 40 60; width 2 merges these pairs into 10 20 50 70 | 30 40 60 90. The second option is after width 1, the third after width 4."},
    {q: "During a merge, a[j] from the right run is copied while a[i..mid] (3 elements) are still in the left run. How many inversions involve a[j] and these elements?", o: ["3", "1", "0", "mid - j"], a: 0, w: "Each of the 3 waiting left elements is larger than a[j] and came before it, so each pair is an inversion: add mid - i + 1 = 3."},
    {q: "Merge sort of n = 1000 elements performs how many merge operations?", o: ["999", "1000", "10", "500"], a: 0, w: "Each merge reduces the number of runs by one, from 1000 to 1. 10 is the number of levels; 500 is only the first level."},
    {q: "Which change makes merge sort unstable?", o: ["Using &lt; instead of &lt;= when comparing a[i] with a[j]", "Splitting at (low + high)/2", "Using a bottom-up loop", "Copying the remaining elements at the end"], a: 0, w: "With &lt;, on a tie the element from the right run is taken first, so equal keys swap their order. The split point and the loop form do not affect stability."},
    {q: "Why is merge sort the usual choice for sorting a linked list?", o: ["Merging needs only sequential access and can relink nodes without an extra array", "Linked lists are always sorted", "Quick sort cannot be written for lists at all", "Merge sort uses binary search"], a: 0, w: "Merge walks both lists from the front and relinks nodes: O(1) extra space and no random access. Quick sort can be written for lists but its pivot choice and partition are awkward."},
    {q: "The worst-case number of comparisons of merge sort for n = 8 is:", o: ["17 = n log2 n - n + 1", "24 = n log2 n", "28 = n(n-1)/2", "12 = (n/2) log2 n"], a: 0, w: "Full interleaving at every merge: 4·1 + 2·3 + 1·7 = 17. 24 is the usual upper estimate; 12 is the best case."}
  ],
  exam: [
    {q: "Write C functions for merge sort and the merge procedure. Sort 12, 31, 25, 8, 32, 17, 40, 42 showing the split and merge steps. (10 marks)", m: 10, ans: String.raw`<pre><code>void merge(int a[], int low, int mid, int high) {
    int b[MAX], i = low, j = mid + 1, k = low;
    while (i &lt;= mid &amp;&amp; j &lt;= high)
        b[k++] = (a[i] &lt;= a[j]) ? a[i++] : a[j++];
    while (i &lt;= mid)  b[k++] = a[i++];
    while (j &lt;= high) b[k++] = a[j++];
    for (k = low; k &lt;= high; k++) a[k] = b[k];
}

void merge_sort(int a[], int low, int high) {
    if (low &lt; high) {
        int mid = (low + high) / 2;
        merge_sort(a, low, mid);
        merge_sort(a, mid + 1, high);
        merge(a, low, mid, high);
    }
}</code></pre>
<p><b>Divide:</b> [12 31 25 8 32 17 40 42] $\rightarrow$ [12 31 25 8] [32 17 40 42] $\rightarrow$ [12 31] [25 8] [32 17] [40 42] $\rightarrow$ single elements.</p>
<p><b>Merge</b> (order of execution):</p>
<div class="tw"><table><tr><th class="l">Merge</th><th class="l">Result</th></tr>
<tr><td class="l">[12] + [31]</td><td class="l">[12 31]</td></tr>
<tr><td class="l">[25] + [8]</td><td class="l">[8 25]</td></tr>
<tr><td class="l">[12 31] + [8 25]</td><td class="l">[8 12 25 31]</td></tr>
<tr><td class="l">[32] + [17]</td><td class="l">[17 32]</td></tr>
<tr><td class="l">[40] + [42]</td><td class="l">[40 42]</td></tr>
<tr><td class="l">[17 32] + [40 42]</td><td class="l">[17 32 40 42]</td></tr>
<tr><td class="l">[8 12 25 31] + [17 32 40 42]</td><td class="l">[8 12 17 25 31 32 40 42]</td></tr></table></div>
<p>Final: 8 12 17 25 31 32 40 42 (14 comparisons; agrees with the compiled trace).</p>`},
    {q: "Derive the time complexity of merge sort using (a) the recurrence relation solved by substitution and (b) the master theorem. Also state its space complexity and stability. (8 marks)", m: 8, ans: String.raw`<p>Splitting takes $O(1)$, the two recursive calls take $2T(n/2)$, merging $n$ elements takes $cn$: $T(n) = 2T(n/2) + cn$, $T(1) = c$.</p>
<p><b>(a) Substitution</b> ($n = 2^k$): $T(n) = 2T(n/2) + cn = 4T(n/4) + 2cn = 8T(n/8) + 3cn = \dots = 2^k T(n/2^k) + kcn$. With $k = \log_2 n$: $T(n) = nT(1) + cn\log_2 n = cn + cn\log_2 n = \Theta(n \log n)$.</p>
<p><b>(b) Master theorem:</b> $a = 2$, $b = 2$, $f(n) = cn$; $n^{\log_b a} = n$; $f(n) = \Theta(n)$: case 2, $T(n) = \Theta(n \log n)$.</p>
<p>This holds for the best, average and worst cases because the split is always in the middle.</p>
<p><b>Space:</b> temporary array of $n$ elements plus a recursion stack of depth $\lceil\log_2 n\rceil$: $\Theta(n)$ auxiliary; not in-place. <b>Stable:</b> yes, provided merge takes from the left half when keys are equal.</p>`},
    {q: "Compare merge sort and quick sort on approach, best/average/worst time, space, stability and suitable applications. (6 marks)", m: 6, ans: String.raw`<div class="tw"><table><tr><th class="l">Point</th><th class="l">Merge sort</th><th class="l">Quick sort</th></tr>
<tr><td class="l">Divide and conquer</td><td class="l">trivial split at middle; work in the merge</td><td class="l">work in the partition; no combine step</td></tr>
<tr><td class="l">Best</td><td class="l">$\Theta(n\log n)$</td><td class="l">$\Theta(n\log n)$</td></tr>
<tr><td class="l">Average</td><td class="l">$\Theta(n\log n)$</td><td class="l">$\Theta(n\log n)$ ($\approx 1.39 n\log_2 n$)</td></tr>
<tr><td class="l">Worst</td><td class="l">$\Theta(n\log n)$</td><td class="l">$\Theta(n^2)$ (sorted input, first-element pivot)</td></tr>
<tr><td class="l">Extra space</td><td class="l">$\Theta(n)$</td><td class="l">$O(\log n)$ average stack</td></tr>
<tr><td class="l">Stable</td><td class="l">yes</td><td class="l">no</td></tr>
<tr><td class="l">Use</td><td class="l">linked lists, external sorting, guaranteed time, stable sorting</td><td class="l">in-memory arrays where average speed matters</td></tr></table></div>`},
    {q: "Write the merge procedure in C and use it to merge A = 3, 27, 38, 43 and B = 9, 10, 82. Show the pointer positions and the output after each comparison, and state the minimum and maximum number of comparisons for merging lists of sizes m and n. (8 marks)", m: 8, ans: String.raw`<pre><code>void merge(int a[], int tmp[], int low, int mid, int high) {
    int i = low, j = mid + 1, k = low;
    while (i &lt;= mid &amp;&amp; j &lt;= high)
        if (a[i] &lt;= a[j]) tmp[k++] = a[i++];
        else              tmp[k++] = a[j++];
    while (i &lt;= mid)  tmp[k++] = a[i++];
    while (j &lt;= high) tmp[k++] = a[j++];
    for (k = low; k &lt;= high; k++) a[k] = tmp[k];
}</code></pre>
<p><b>Code (3 marks).</b> <b>Trace (3 marks):</b></p>
<div class="tw"><table><tr><th>Compare</th><th>Take</th><th class="l">Output so far</th></tr>
<tr><td>3 vs 9</td><td>3</td><td class="l">3</td></tr>
<tr><td>27 vs 9</td><td>9</td><td class="l">3 9</td></tr>
<tr><td>27 vs 10</td><td>10</td><td class="l">3 9 10</td></tr>
<tr><td>27 vs 82</td><td>27</td><td class="l">3 9 10 27</td></tr>
<tr><td>38 vs 82</td><td>38</td><td class="l">3 9 10 27 38</td></tr>
<tr><td>43 vs 82</td><td>43</td><td class="l">3 9 10 27 38 43</td></tr>
<tr><td>A empty</td><td>82</td><td class="l">3 9 10 27 38 43 82</td></tr></table></div>
<p><b>Bounds (2 marks).</b> Minimum $\min(m, n)$ (all of the shorter list is smaller), maximum $m + n - 1$ (full interleaving). Here 6 = 4 + 3 - 1.</p>`},
    {q: "Write a non-recursive (bottom-up) merge sort in C. Trace it on 70, 20, 50, 10, 90, 30, 60, 40 and on 38, 27, 43, 3, 9, 82, 10, showing the array after each pass. Compare it with the recursive version. (10 marks)", m: 10, ans: String.raw`<pre><code>void merge_sort_bu(int a[], int tmp[], int n) {
    int width, low, mid, high;
    for (width = 1; width &lt; n; width *= 2)
        for (low = 0; low + width &lt; n; low += 2 * width) {
            mid = low + width - 1;
            high = low + 2 * width - 1;
            if (high &gt; n - 1) high = n - 1;
            merge(a, tmp, low, mid, high);
        }
}</code></pre>
<p><b>Code (4 marks).</b></p>
<p><b>Trace 1 (2 marks).</b> width 1: 20 70 10 50 30 90 40 60; width 2: 10 20 50 70 30 40 60 90; width 4: 10 20 30 40 50 60 70 90.</p>
<p><b>Trace 2 (2 marks).</b> width 1: 27 38 3 43 9 82 10 (the lone 10 is not merged); width 2: 3 27 38 43 9 10 82; width 4: 3 9 10 27 38 43 82.</p>
<p><b>Comparison (2 marks).</b> Same merges in a different order (level by level instead of depth first), same $\Theta(n\log n)$ time and $\Theta(n)$ temporary array, but no $O(\log n)$ recursion stack and no call overhead. Output verified by compiling the code.</p>`},
    {q: "Show how merge sort can count the number of inversions of an array in O(n log n) time. Count the inversions of 2, 4, 1, 3, 5 by this method and explain why the count is correct. (6 marks)", m: 6, ans: String.raw`<p><b>Idea (2 marks).</b> Inversions = (inside left half) + (inside right half) + (pairs across the halves). The first two are counted recursively. In the merge, when a[j] from the right run is output while a[i..mid] remain, a[j] is smaller than each of them and came after them: add $mid - i + 1$.</p>
<p><b>Trace (3 marks).</b> (2)(4): 0. (2 4)(1): 1 is output first while 2, 4 remain: +2. (3)(5): 0. (1 2 4)(3 5): output 1, 2, then 3 while 4 remains: +1; then 4, 5. Total 3: (2,1), (4,1), (4,3).</p>
<p><b>Correctness and cost (1 mark).</b> Every cross pair is counted exactly once, at the moment its smaller (right) element is output. The extra work per merge is $O(1)$ per element, so the total stays $\Theta(n\log n)$.</p>`},
    {q: "Using recursion trees, explain why merge sort is Θ(n log n) in every case while quick sort ranges from Θ(n log n) to Θ(n²). Give the best and worst comparison counts of merge sort for n = 8. (6 marks)", m: 6, ans: String.raw`<p><b>Merge sort (2 marks).</b> The split is always at the middle, independent of the data, so the tree always has $\log_2 n$ levels and each level merges $n$ elements: $\Theta(n\log n)$ always.</p>
<p><b>Quick sort (2 marks).</b> The split depends on the pivot's rank. Even splits give $\log_2 n$ levels ($\Theta(n\log n)$); splits of 0 : n - 1 give $n$ levels of costs $n, n-1, \dots$: $\Theta(n^2)$.</p>
<p><b>Counts for n = 8 (2 marks).</b> Best (sorted): $4 \cdot 1 + 2 \cdot 2 + 1 \cdot 4 = 12$. Worst (e.g. 1 5 3 7 2 6 4 8): $4 \cdot 1 + 2 \cdot 3 + 1 \cdot 7 = 17$. Both verified with an instrumented program.</p>`}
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
})(root, 'merge'); }
});

COURSE.lessons.push({
  id: "m3-10",
  mod: 3,
  title: "Comparing sorting algorithms: complexity table, stability, lower bound and lab program",
  min: 50,
  hy: true,
  html: String.raw`
<p class="lead">This lesson puts the six sorts side by side: one table of complexities and properties to memorise, measured comparison counts, why no comparison sort can beat $n \log n$, how to pick a sort for a situation, and how to recognise an algorithm from its intermediate passes.</p>

<h2>1. The comparison table (memorise this)</h2>
<div class="tw"><table>
<tr><th class="l">Algorithm</th><th>Best</th><th>Average</th><th>Worst</th><th>Extra space</th><th>Stable</th><th>In-place</th><th>Adaptive</th><th class="l">Method</th></tr>
<tr><td class="l">Bubble (with flag)</td><td>$n$</td><td class="r">$n^2$</td><td class="r">$n^2$</td><td>$O(1)$</td><td class="g">yes</td><td class="g">yes</td><td class="g">yes</td><td class="l">exchange</td></tr>
<tr><td class="l">Selection</td><td class="r">$n^2$</td><td class="r">$n^2$</td><td class="r">$n^2$</td><td>$O(1)$</td><td class="r">no</td><td class="g">yes</td><td class="r">no</td><td class="l">selection</td></tr>
<tr><td class="l">Insertion</td><td>$n$</td><td class="r">$n^2$</td><td class="r">$n^2$</td><td>$O(1)$</td><td class="g">yes</td><td class="g">yes</td><td class="g">yes</td><td class="l">insertion</td></tr>
<tr><td class="l">Counting (keys 0..k)</td><td>$n + k$</td><td>$n + k$</td><td>$n + k$</td><td>$O(n + k)$</td><td class="g">yes</td><td class="r">no</td><td class="r">no</td><td class="l">non-comparison (counting)</td></tr>
<tr><td class="l">Quick</td><td class="g">$n \log n$</td><td class="g">$n \log n$</td><td class="r">$n^2$</td><td>$O(\log n)$ stack</td><td class="r">no</td><td class="g">yes</td><td class="r">no</td><td class="l">divide and conquer (partition)</td></tr>
<tr><td class="l">Merge</td><td class="g">$n \log n$</td><td class="g">$n \log n$</td><td class="g">$n \log n$</td><td>$O(n)$</td><td class="g">yes</td><td class="r">no</td><td class="r">no</td><td class="l">divide and conquer (merge)</td></tr>
<tr><td class="l">Radix (d digits, base b; lesson m3-11)</td><td class="g">$d(n + b)$</td><td class="g">$d(n + b)$</td><td class="g">$d(n + b)$</td><td>$O(n + b)$</td><td class="g">yes</td><td class="r">no</td><td class="r">no</td><td class="l">non-comparison (stable sort per digit)</td></tr></table></div>
<p>All entries are $\Theta(\cdot)$. Two more columns that examiners like: <b>number of swaps/moves</b> (selection at most $n - 1$ swaps; bubble and insertion move each inversion once, up to $n(n-1)/2$) and <b>what is fixed after a pass</b> (bubble: largest at the end; selection: smallest at the front; insertion: a sorted prefix, not final; quick: the pivot).</p>

<div class="box def"><p class="t">Definitions for the table columns</p>
<ul><li><b>Stable:</b> records with equal keys keep their input order.</li><li><b>In-place:</b> only $O(1)$ extra memory besides the array (a recursion stack of $O(\log n)$ is usually allowed).</li><li><b>Adaptive:</b> runs faster when the input is already nearly sorted.</li><li><b>Comparison sort:</b> learns about the order only by comparing pairs of keys; subject to the $\Omega(n\log n)$ bound.</li></ul></div>
<h2>2. Measured comparison counts</h2>
<p>A C program sorted 1000 integers with each algorithm (same code as in the previous lessons, with a counter on every key comparison) for three kinds of input. Output (random data from <code>srand(1)</code>, glibc):</p>
<pre><code>Key comparisons for n = 1000
               random     sorted    reverse
bubble         498372        999     499500
selection      499500     499500     499500
insertion      257362        999     499500
quick           16114     501498     500998
merge            8697       5044       4932</code></pre>
<ul>
<li>Selection sort is identical in all three columns: not adaptive.</li>
<li>Bubble (flag) and insertion sort finish sorted input in $n - 1 = 999$ comparisons; insertion does about half the work of bubble on random input ($\approx n^2/4$ against $\approx n^2/2$).</li>
<li>Quick sort is fastest on random input but collapses to $\approx n^2/2$ on sorted and reverse-sorted input with the first-element pivot.</li>
<li>Merge sort stays near $n \log_2 n \approx 9966$ or below on every input. Counting sort makes no comparisons at all.</li>
</ul>

<svg class="fig" viewBox="0 0 680 250" role="img" aria-label="Bar chart of key comparisons for 1000 random integers: bubble 498372, selection 499500, insertion 257362, quick 16114, merge 8697, counting 0">
<text x="340" y="16" text-anchor="middle" font-size="13" class="t-acc">Key comparisons, n = 1000 random integers</text>
<text x="100" y="49" text-anchor="end" font-size="12" class="t-red">bubble</text>
<rect x="110" y="32" width="438.6" height="24" rx="3" class="d-red" opacity="0.8"/>
<text x="557" y="49" font-size="12" class="t-red">498,372</text>
<text x="100" y="83" text-anchor="end" font-size="12" class="t-red">selection</text>
<rect x="110" y="66" width="439.6" height="24" rx="3" class="d-red" opacity="0.8"/>
<text x="558" y="83" font-size="12" class="t-red">499,500</text>
<text x="100" y="117" text-anchor="end" font-size="12" class="t-amber">insertion</text>
<rect x="110" y="100" width="226.5" height="24" rx="3" class="d-amber" opacity="0.8"/>
<text x="344" y="117" font-size="12" class="t-amber">257,362</text>
<text x="100" y="151" text-anchor="end" font-size="12" class="t-green">quick</text>
<rect x="110" y="134" width="14.2" height="24" rx="3" class="d-green" opacity="0.8"/>
<text x="132" y="151" font-size="12" class="t-green">16,114</text>
<text x="100" y="185" text-anchor="end" font-size="12" class="t-green">merge</text>
<rect x="110" y="168" width="7.7" height="24" rx="3" class="d-green" opacity="0.8"/>
<text x="126" y="185" font-size="12" class="t-green">8,697</text>
<text x="100" y="219" text-anchor="end" font-size="12" class="t-teal">counting</text>
<rect x="110" y="202" width="2.0" height="24" rx="3" class="d-teal" opacity="0.8"/>
<text x="120" y="219" font-size="12" class="t-teal">0 (no comparisons)</text>
<line x1="110" y1="28" x2="110" y2="236" stroke="currentColor" stroke-width="1"/>
<text x="340" y="244" text-anchor="middle" font-size="11" class="t-mute">red/amber: Θ(n²) sorts (about n²/2 and n²/4); green: Θ(n log n), n log2 n ≈ 9,966</text>
</svg>
<div class="tool"><p class="tt">Sorting race <span>runs all six algorithms on the same input and counts their work</span></p>
<div class="row"><label>Array <input data-x="arr" value="29 10 14 37 13 25 8 31" style="width:260px"></label> <button class="btn" data-x="go">Run</button></div>
<div class="row"><label>or generate n = <input data-x="n" type="number" value="100" min="2" max="400" style="width:80px"></label> <select data-x="kind"><option value="random">random</option><option value="sorted">sorted</option><option value="reverse">reverse sorted</option><option value="few">few distinct keys</option></select> <button class="btn" data-x="gen">Generate and run</button></div>
<div class="out" data-x="out"></div>
</div>

<h2>3. Why comparison sorts need $\Omega(n \log n)$</h2>
<p>Model any comparison sort as a <b>decision tree</b>: each internal node is a comparison $a_i : a_j$, each branch an outcome, and each leaf one possible output order. For 3 elements:</p>
<svg viewBox="0 0 620 220" class="fig" role="img" aria-label="Decision tree for sorting three elements a1, a2, a3: internal nodes are comparisons, the six leaves are the six possible orders, and the height is 3" style="max-width:620px"><line x1="300" y1="31" x2="160" y2="69" stroke="currentColor"/><text x="214.0" y="52.0" class="t-teal" font-size="10">&lt;=</text><line x1="300" y1="31" x2="440" y2="69" stroke="currentColor"/><text x="374.0" y="52.0" class="t-red" font-size="10">&gt;</text><line x1="160" y1="91" x2="80" y2="129" stroke="currentColor"/><text x="104.0" y="112.0" class="t-teal" font-size="10">&lt;=</text><line x1="160" y1="91" x2="240" y2="129" stroke="currentColor"/><text x="204.0" y="112.0" class="t-red" font-size="10">&gt;</text><line x1="440" y1="91" x2="360" y2="129" stroke="currentColor"/><text x="384.0" y="112.0" class="t-teal" font-size="10">&lt;=</text><line x1="440" y1="91" x2="520" y2="129" stroke="currentColor"/><text x="484.0" y="112.0" class="t-red" font-size="10">&gt;</text><line x1="240" y1="151" x2="190" y2="189" stroke="currentColor"/><text x="199.0" y="172.0" class="t-teal" font-size="10">&lt;=</text><line x1="240" y1="151" x2="290" y2="189" stroke="currentColor"/><text x="269.0" y="172.0" class="t-red" font-size="10">&gt;</text><line x1="520" y1="151" x2="470" y2="189" stroke="currentColor"/><text x="479.0" y="172.0" class="t-teal" font-size="10">&lt;=</text><line x1="520" y1="151" x2="570" y2="189" stroke="currentColor"/><text x="549.0" y="172.0" class="t-red" font-size="10">&gt;</text><ellipse cx="300" cy="20" rx="34" ry="12" class="s-blue f-blue" stroke-width="1.5"/><text x="300" y="24" class="t-blue" font-size="11" text-anchor="middle">a1 : a2</text><ellipse cx="160" cy="80" rx="34" ry="12" class="s-blue f-blue" stroke-width="1.5"/><text x="160" y="84" class="t-blue" font-size="11" text-anchor="middle">a2 : a3</text><ellipse cx="440" cy="80" rx="34" ry="12" class="s-blue f-blue" stroke-width="1.5"/><text x="440" y="84" class="t-blue" font-size="11" text-anchor="middle">a1 : a3</text><rect x="50" y="129" width="60" height="22" class="s-green f-green" stroke-width="1.5"/><text x="80" y="144" class="t-green" font-size="11" text-anchor="middle">&lt;1,2,3&gt;</text><ellipse cx="240" cy="140" rx="34" ry="12" class="s-blue f-blue" stroke-width="1.5"/><text x="240" y="144" class="t-blue" font-size="11" text-anchor="middle">a1 : a3</text><rect x="330" y="129" width="60" height="22" class="s-green f-green" stroke-width="1.5"/><text x="360" y="144" class="t-green" font-size="11" text-anchor="middle">&lt;2,1,3&gt;</text><ellipse cx="520" cy="140" rx="34" ry="12" class="s-blue f-blue" stroke-width="1.5"/><text x="520" y="144" class="t-blue" font-size="11" text-anchor="middle">a2 : a3</text><rect x="160" y="189" width="60" height="22" class="s-green f-green" stroke-width="1.5"/><text x="190" y="204" class="t-green" font-size="11" text-anchor="middle">&lt;1,3,2&gt;</text><rect x="260" y="189" width="60" height="22" class="s-green f-green" stroke-width="1.5"/><text x="290" y="204" class="t-green" font-size="11" text-anchor="middle">&lt;3,1,2&gt;</text><rect x="440" y="189" width="60" height="22" class="s-green f-green" stroke-width="1.5"/><text x="470" y="204" class="t-green" font-size="11" text-anchor="middle">&lt;2,3,1&gt;</text><rect x="540" y="189" width="60" height="22" class="s-green f-green" stroke-width="1.5"/><text x="570" y="204" class="t-green" font-size="11" text-anchor="middle">&lt;3,2,1&gt;</text></svg>
<div class="box formula"><p class="t">Key idea: the lower bound</p>
<ul>
<li>The tree must have a leaf for every one of the $n!$ orderings of $n$ distinct keys.</li>
<li>A binary tree of height $h$ has at most $2^h$ leaves, so $2^h \ge n!$, i.e. $h \ge \log_2(n!)$.</li>
<li>$\log_2(n!) = \sum_{i=1}^{n}\log_2 i \ge \frac n2 \log_2 \frac n2$, so $h = \Omega(n \log n)$.</li>
<li>The height is the worst-case number of comparisons. Hence <b>every comparison sort takes $\Omega(n \log n)$ comparisons in the worst case</b>, and merge sort is asymptotically optimal.</li>
</ul>
<p>Counting sort escapes the bound because it never compares keys; it uses them as array indices instead.</p></div>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">What is the minimum worst-case number of comparisons needed to sort (a) 3 elements (b) 5 elements (c) 10 elements by any comparison sort?</p>
<p class="sol">Solution</p>
<ol><li>(a) $3! = 6$ leaves: $2^h \ge 6 \Rightarrow h \ge 3$ (since $2^2 = 4 &lt; 6 \le 8$). The tree above achieves 3.</li>
<li>(b) $5! = 120$: $2^6 = 64 &lt; 120 \le 128 = 2^7$, so at least 7. ($\log_2 120 = 6.91$.)</li>
<li>(c) $10! = 3628800$: $\log_2 10! \approx 21.79$, so at least 22.</li></ol>
<p class="ans">Answer: 3, 7 and 22 comparisons: $\lceil \log_2 n! \rceil$.</p></div>

<h3>Step through: the lower bound for n = 4</h3>
<div class="steps">
<div class="st"><b>Count the outcomes.</b> 4 distinct keys can be in $4! = 24$ orders, and a correct sort must be able to output each one, so its decision tree needs at least 24 leaves.</div>
<div class="st"><b>Limit of h comparisons.</b> Each comparison has 2 outcomes, so a tree of height $h$ has at most $2^h$ leaves: $2^4 = 16$, $2^5 = 32$.</div>
<div class="st"><b>Solve.</b> $2^h \ge 24 \Rightarrow h \ge \log_2 24 = 4.58$, so $h \ge 5$: no comparison sort can always sort 4 keys with 4 comparisons.</div>
<div class="st"><b>Achievable?</b> Yes: merge sort on 4 keys uses at most $1 + 1 + 3 = 5$ comparisons. For 16 keys the bound is $\lceil\log_2 16!\rceil = \lceil 44.25 \rceil = 45$.</div>
<div class="st"><b>General.</b> $\log_2 n! \ge \frac n2\log_2\frac n2 = \Omega(n\log n)$. Merge sort and heap sort meet it, so they are asymptotically optimal comparison sorts.</div>
</div>
<h2>4. Recognising an algorithm from its passes</h2>
<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">The array 29, 10, 14, 37, 13 is being sorted. After two passes it is 10, 14, 13, 29, 37 in one run, 10, 13, 14, 37, 29 in another and 10, 14, 29, 37, 13 in a third. Which algorithm produced each?</p>
<p class="sol">Solution</p>
<ol><li>10 14 13 29 37: the two largest (29, 37) are at the end in final order: <b>bubble sort</b> (pass 1: 10 14 29 13 37, pass 2: 10 14 13 29 37).</li>
<li>10 13 14 37 29: the two smallest (10, 13) are at the front in final order, the rest disturbed by long swaps: <b>selection sort</b> (pass 1: 10 29 14 37 13, pass 2: 10 13 14 37 29).</li>
<li>10 14 29 37 13: the first three elements are sorted among themselves but 13 has not been inserted yet: <b>insertion sort</b> (pass 1: 10 29 14 37 13, pass 2: 10 14 29 37 13).</li>
<li>(Quick sort's first partition would give 13 10 14 29 37: pivot 29 in its final place with smaller elements on its left.)</li></ol>
<p class="ans">Answer: bubble, selection, insertion respectively (all passes taken from the compiled trace program). Note that selection and insertion give the same array after pass 1 here; pass 2 tells them apart.</p></div>

<h2>5. Choosing a sorting algorithm</h2>
<div class="tw"><table>
<tr><th class="l">Situation</th><th class="l">Good choice</th><th class="l">Reason</th></tr>
<tr><td class="l">Small $n$ (say under 20) or nearly sorted data</td><td class="l">insertion sort</td><td class="l">tiny overhead; $\Theta(n + \text{inversions})$</td></tr>
<tr><td class="l">Large array in memory, average speed matters</td><td class="l">quick sort (random or median-of-three pivot)</td><td class="l">fastest in practice, in-place</td></tr>
<tr><td class="l">Guaranteed $n \log n$, or stability needed</td><td class="l">merge sort</td><td class="l">$\Theta(n \log n)$ always, stable</td></tr>
<tr><td class="l">Linked list, or data on disk</td><td class="l">merge sort</td><td class="l">sequential access only; external merging</td></tr>
<tr><td class="l">Integers in a small range (marks, ages)</td><td class="l">counting sort</td><td class="l">$\Theta(n + k)$, no comparisons</td></tr>
<tr><td class="l">Writes are very expensive</td><td class="l">selection sort</td><td class="l">at most $n - 1$ swaps</td></tr>
<tr><td class="l">Teaching, or checking if data is already sorted</td><td class="l">bubble sort with flag</td><td class="l">one pass detects sorted input</td></tr>
</table></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Merge sort and insertion sort each take 10 ms for $n = 1000$ on some machine. Estimate each for $n = 10^6$.</p>
<p class="sol">Solution</p>
<ol><li>Merge sort: $\frac{T(10^6)}{T(10^3)} = \frac{10^6 \log_2 10^6}{10^3 \log_2 10^3} = 1000 \times \frac{19.93}{9.97} = 2000$, so about $2000 \times 10$ ms $= 20$ s.</li>
<li>Insertion sort (average $\Theta(n^2)$): ratio $(10^6/10^3)^2 = 10^6$, so $10^6 \times 10$ ms $= 10^4$ s $\approx 2.8$ hours.</li></ol>
<p class="ans">Answer: about 20 s against about 2.8 h: for large $n$ the order of growth decides, not the constant.</p></div>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">Choose a sorting algorithm and justify: (a) 10 lakh records already sorted by roll number, a few new students appended at the end; (b) a 2 GB log file on a machine with 512 MB RAM; (c) sorting employee records by department when they are already sorted by name, and the name order must be kept within each department.</p>
<p class="sol">Solution</p>
<ol><li>(a) Nearly sorted: <b>insertion sort</b>, time $\Theta(n + I)$ with few inversions (only the new records move).</li>
<li>(b) Data larger than memory: <b>external merge sort</b>: sort 512 MB chunks in memory, write sorted runs, then merge the runs sequentially.</li>
<li>(c) Needs <b>stability</b>: merge sort (or insertion sort for small $n$, or counting sort if departments are numbered 0..k). Quick and selection sort could mix up the name order.</li></ol>
<p class="ans">Answer: insertion; external merge; a stable sort such as merge sort.</p></div>

<div class="reveal"><button type="button" class="btn">Try it first: does stability matter when sorting plain integers?</button><div hidden>
<p>No. Two equal integers are indistinguishable, so nobody can tell whether they were swapped. Stability matters for <b>records</b> sorted by one field (a key) that carry other data, for example sorting students by marks after sorting by name, and for multi-pass methods such as radix sort.</p></div></div>
<h2>6. Complete menu-driven lab program</h2>
<pre><code>#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;
#define MAX 100

void swap(int *x, int *y) { int t = *x; *x = *y; *y = t; }

void display(int a[], int n) {
    int i;
    for (i = 0; i &lt; n; i++)
        printf("%d ", a[i]);
    printf("\n");
}

void bubble_sort(int a[], int n) {
    int i, j, swapped;
    for (i = 0; i &lt; n - 1; i++) {
        swapped = 0;
        for (j = 0; j &lt; n - 1 - i; j++)
            if (a[j] &gt; a[j + 1]) { swap(&amp;a[j], &amp;a[j + 1]); swapped = 1; }
        if (!swapped) break;
    }
}

void selection_sort(int a[], int n) {
    int i, j, min;
    for (i = 0; i &lt; n - 1; i++) {
        min = i;
        for (j = i + 1; j &lt; n; j++)
            if (a[j] &lt; a[min]) min = j;
        if (min != i) swap(&amp;a[i], &amp;a[min]);
    }
}

void insertion_sort(int a[], int n) {
    int i, j, key;
    for (i = 1; i &lt; n; i++) {
        key = a[i];
        for (j = i - 1; j &gt;= 0 &amp;&amp; a[j] &gt; key; j--)
            a[j + 1] = a[j];
        a[j + 1] = key;
    }
}

int partition(int a[], int low, int high) {
    int pivot = a[low], i = low + 1, j = high;
    while (i &lt;= j) {
        while (i &lt;= high &amp;&amp; a[i] &lt;= pivot) i++;
        while (a[j] &gt; pivot) j--;
        if (i &lt; j) swap(&amp;a[i], &amp;a[j]);
    }
    swap(&amp;a[low], &amp;a[j]);
    return j;
}

void quick_sort(int a[], int low, int high) {
    if (low &lt; high) {
        int p = partition(a, low, high);
        quick_sort(a, low, p - 1);
        quick_sort(a, p + 1, high);
    }
}

void merge(int a[], int low, int mid, int high) {
    int b[MAX], i = low, j = mid + 1, k = low;
    while (i &lt;= mid &amp;&amp; j &lt;= high)
        b[k++] = (a[i] &lt;= a[j]) ? a[i++] : a[j++];
    while (i &lt;= mid)  b[k++] = a[i++];
    while (j &lt;= high) b[k++] = a[j++];
    for (k = low; k &lt;= high; k++) a[k] = b[k];
}

void merge_sort(int a[], int low, int high) {
    if (low &lt; high) {
        int mid = (low + high) / 2;
        merge_sort(a, low, mid);
        merge_sort(a, mid + 1, high);
        merge(a, low, mid, high);
    }
}

void counting_sort(int a[], int n) {
    int i, k = 0, count[MAX * 10] = {0}, out[MAX];
    for (i = 0; i &lt; n; i++) if (a[i] &gt; k) k = a[i];     /* keys 0..k, k &lt; 1000 */
    for (i = 0; i &lt; n; i++) count[a[i]]++;
    for (i = 1; i &lt;= k; i++) count[i] += count[i - 1];
    for (i = n - 1; i &gt;= 0; i--) out[--count[a[i]]] = a[i];
    for (i = 0; i &lt; n; i++) a[i] = out[i];
}

int main(void) {
    int a[MAX], n, i, ch;
    printf("Enter number of elements: ");
    scanf("%d", &amp;n);
    printf("Enter %d elements: ", n);
    for (i = 0; i &lt; n; i++) scanf("%d", &amp;a[i]);
    printf("\n1.Bubble 2.Selection 3.Insertion 4.Quick 5.Merge 6.Counting\nEnter choice: ");
    scanf("%d", &amp;ch);
    switch (ch) {
        case 1: bubble_sort(a, n); break;
        case 2: selection_sort(a, n); break;
        case 3: insertion_sort(a, n); break;
        case 4: quick_sort(a, 0, n - 1); break;
        case 5: merge_sort(a, 0, n - 1); break;
        case 6: counting_sort(a, n); break;
        default: printf("Invalid choice\n"); return 1;
    }
    printf("Sorted array: ");
    display(a, n);
    return 0;
}</code></pre>
<p>Sample run (input <code>7</code>, then <code>29 4 81 15 4 63 0</code>, choice <code>4</code>):</p>
<pre><code>Enter number of elements: Enter 7 elements: 
1.Bubble 2.Selection 3.Insertion 4.Quick 5.Merge 6.Counting
Enter choice: Sorted array: 0 4 4 15 29 63 81 </code></pre>
<p>Every one of the six choices printed the same sorted line for this input (the counting sort branch assumes non-negative keys below 1000).</p>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Quoting quick sort as $O(n \log n)$ worst case, or merge sort as in-place. Learn the table row by row.</li>
<li>Saying "counting sort beats the $n \log n$ lower bound, so the bound is wrong". The bound applies only to comparison sorts.</li>
<li>Calling a sort "stable" because it sorts correctly. Stability is about the order of <i>equal</i> keys.</li>
<li>Answering "which sort is best?" with one name. The answer depends on $n$, the input order, memory, stability and data type; justify with the table.</li>
</ul></div>
<div class="box tip"><p class="t">Exam tip: the 10-mark comparison question</p>
<p>Draw the table with columns best, average, worst, space, stable, in-place and method for all the sorts in the syllabus, then add two lines: the $\Omega(n\log n)$ lower bound for comparison sorts, and one sentence on when you would use each algorithm. Tables score faster than paragraphs.</p></div>
<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Stable sorts in the syllabus</div><div class="bk">bubble, insertion, merge, counting, radix</div></div>
<div class="flip"><div class="fr">Unstable sorts</div><div class="bk">selection, quick (and heap sort, Module 4)</div></div>
<div class="flip"><div class="fr">Always $\Theta(n\log n)$</div><div class="bk">merge sort (and heap sort)</div></div>
<div class="flip"><div class="fr">Best case $\Theta(n)$</div><div class="bk">bubble with flag and insertion, on sorted input</div></div>
<div class="flip"><div class="fr">Lower bound for comparison sorts</div><div class="bk">$\lceil\log_2 n!\rceil = \Omega(n\log n)$ comparisons in the worst case</div></div>
<div class="flip"><div class="fr">Minimum worst-case comparisons for 4 and 5 keys</div><div class="bk">5 and 7</div></div>
<div class="flip"><div class="fr">How counting and radix sort beat n log n</div><div class="bk">they never compare keys; they index arrays by key or digit values</div></div>
<div class="flip"><div class="fr">Fewest swaps</div><div class="bk">selection sort, at most $n - 1$</div></div>
</div>`,
  quiz: [
    {q: "Which algorithm has the same time complexity in the best, average and worst case and is stable?", o: ["Quick sort", "Selection sort", "Merge sort", "Insertion sort"], a: 2, w: "Merge sort is Theta(n log n) in every case and stable. Selection sort is Theta(n^2) in every case but not stable."},
    {q: "Which of these sorts is NOT stable?", o: ["Quick sort", "Insertion sort", "Merge sort", "Bubble sort"], a: 0, w: "Partition swaps elements across long distances and can reorder equal keys."},
    {q: "The lower bound on worst-case comparisons for any comparison sort of n elements is:", o: [String.raw`$\Omega(n)$`, String.raw`$\Omega(\log n)$`, String.raw`$\Omega(n^2)$`, String.raw`$\Omega(n \log n)$`], a: 3, w: String.raw`A decision tree needs n! leaves, so its height is at least $\log_2 n! = \Omega(n \log n)$.`},
    {q: "Which sort makes the fewest swaps in the worst case?", o: ["Bubble", "Insertion", "Selection", "Quick"], a: 2, w: "Selection sort performs at most n - 1 swaps."},
    {q: "Best algorithm for 50,000 student marks (integers 0 to 100)?", o: ["Bubble sort", "Counting sort", "Selection sort", "Quick sort with first-element pivot"], a: 1, w: "k = 100 is tiny compared with n, so counting sort runs in Theta(n + k) and is stable."},
    {q: "After 2 passes, 29 10 14 37 13 became 10 14 29 37 13. The algorithm is:", o: ["bubble sort", "insertion sort", "selection sort", "quick sort"], a: 1, w: "The first three elements are sorted among themselves and the rest untouched: insertion sort."},
    {q: "At least how many comparisons does any comparison sort need in the worst case for 5 elements?", o: ["5", "7", "6", "10"], a: 1, w: String.raw`$\lceil \log_2 120 \rceil = 7$.`},
    {q: "Which pair are both adaptive (faster on nearly sorted input)?", o: ["Bubble (with flag) and insertion", "Selection and merge", "Quick and merge", "Selection and quick"], a: 0, w: "Both finish sorted input with n - 1 comparisons."},
    {q: "At least how many comparisons does any comparison sort need in the worst case for 4 keys?", o: ["5", "4", "6", "24"], a: 0, w: "4! = 24 leaves; 2^4 = 16 &lt; 24 ≤ 32 = 2^5, so height ≥ 5. 6 = 4·3/2 is what bubble sort uses; 24 is the number of leaves."},
    {q: "In the measured counts for 1000 random integers, which algorithm made the fewest key comparisons?", o: ["Counting sort (none)", "Merge sort (8,697)", "Quick sort (16,114)", "Insertion sort (257,362)"], a: 0, w: "Counting sort never compares two keys. Among comparison sorts merge sort was lowest, about n log2 n."},
    {q: "Merge sort takes 10 ms for n = 1000. For n = 10^6 it takes about:", o: ["20 s", "10 s", "2.8 hours", "10 ms × 1000 = 10 s exactly"], a: 0, w: "Ratio (10^6 · 19.93)/(10^3 · 9.97) = 2000, so 20 s. 2.8 hours is the n^2 estimate (insertion sort)."},
    {q: "You must sort records by department while keeping the existing name order inside each department. Which property is needed?", o: ["Stability", "In-place", "Adaptivity", "Online"], a: 0, w: "A stable sort keeps equal keys (same department) in their input (name) order. In-place and adaptive affect memory and speed, not order of equal keys."},
    {q: "Which statement about the Ω(n log n) lower bound is correct?", o: ["It applies only to algorithms that sort by comparing keys", "It applies to every sorting algorithm", "It is about the best case", "It is about extra space"], a: 0, w: "The decision-tree argument models comparisons only, and bounds the worst case. Counting and radix sort are not comparison sorts and can run in linear time."},
    {q: "A 2 GB file must be sorted with 512 MB of RAM. The usual method is:", o: ["External merge sort", "Quick sort in memory", "Selection sort", "Counting sort on whole lines"], a: 0, w: "Sort memory-sized chunks into runs on disk, then merge the runs with sequential reads and writes. The other methods need all the data in memory."},
    {q: "Which row of the comparison table is WRONG?", o: ["Selection sort: best case Θ(n)", "Merge sort: worst case Θ(n log n)", "Insertion sort: stable", "Quick sort: worst case Θ(n^2)"], a: 0, w: "Selection sort scans the whole unsorted part every pass, so even its best case is Θ(n^2). The other three rows are correct."}
  ],
  exam: [
    {q: "Compare bubble, selection, insertion, quick, merge and counting sort with respect to best, average and worst case time complexity, space complexity, stability and in-place property. Which would you use for (i) a nearly sorted list of 30 elements (ii) one million records that must keep equal keys in order? Justify. (10 marks)", m: 10, ans: String.raw`<div class="tw"><table><tr><th class="l">Algorithm</th><th>Best</th><th>Average</th><th>Worst</th><th>Space</th><th>Stable</th><th>In-place</th></tr>
<tr><td class="l">Bubble (flag)</td><td>$n$</td><td>$n^2$</td><td>$n^2$</td><td>$O(1)$</td><td>yes</td><td>yes</td></tr>
<tr><td class="l">Selection</td><td>$n^2$</td><td>$n^2$</td><td>$n^2$</td><td>$O(1)$</td><td>no</td><td>yes</td></tr>
<tr><td class="l">Insertion</td><td>$n$</td><td>$n^2$</td><td>$n^2$</td><td>$O(1)$</td><td>yes</td><td>yes</td></tr>
<tr><td class="l">Quick</td><td>$n\log n$</td><td>$n\log n$</td><td>$n^2$</td><td>$O(\log n)$</td><td>no</td><td>yes</td></tr>
<tr><td class="l">Merge</td><td>$n\log n$</td><td>$n\log n$</td><td>$n\log n$</td><td>$O(n)$</td><td>yes</td><td>no</td></tr>
<tr><td class="l">Counting</td><td>$n+k$</td><td>$n+k$</td><td>$n+k$</td><td>$O(n+k)$</td><td>yes</td><td>no</td></tr></table></div>
<p>(i) <b>Insertion sort</b>: for nearly sorted data its time is $\Theta(n + I)$ with few inversions $I$, close to linear; for $n = 30$ its low overhead beats recursive sorts; it is in-place and stable. (Bubble sort with a flag is also acceptable but does more work.)</p>
<p>(ii) <b>Merge sort</b>: guaranteed $\Theta(n\log n)$ (about $2 \times 10^7$ comparisons for $n = 10^6$, against $5 \times 10^{11}$ for an $n^2$ sort) and stable. Quick sort is not stable and can degrade to $n^2$; counting sort only works for small-range integer keys.</p>`},
    {q: "Explain the decision tree model for comparison sorting. Draw the decision tree for sorting three elements and prove that any comparison sort requires Omega(n log n) comparisons in the worst case. (8 marks)", m: 8, ans: String.raw`<p>A comparison sort is modelled by a binary decision tree: each internal node is a comparison $a_i : a_j$ with a left branch for $a_i \le a_j$ and a right branch for $a_i &gt; a_j$; each leaf is a permutation giving the sorted order. One run of the algorithm on an input follows one root-to-leaf path; its length is the number of comparisons made.</p>
<p><b>Tree for 3 elements:</b> root a1:a2; if $\le$, compare a2:a3 (leaf &lt;1,2,3&gt; if $\le$, otherwise compare a1:a3 giving &lt;1,3,2&gt; or &lt;3,1,2&gt;); if $&gt;$, compare a1:a3 (leaf &lt;2,1,3&gt; if $\le$, otherwise compare a2:a3 giving &lt;2,3,1&gt; or &lt;3,2,1&gt;). It has $3! = 6$ leaves and height 3 (drawn in this lesson).</p>
<p><b>Proof:</b> each of the $n!$ permutations of distinct keys needs its own leaf, so the tree has $L \ge n!$ leaves. A binary tree of height $h$ has $L \le 2^h$. Hence $2^h \ge n!$, $h \ge \log_2 n!$. Since $n! \ge (n/2)^{n/2}$, $\log_2 n! \ge \frac n2 \log_2 \frac n2 = \Omega(n \log n)$. The worst-case number of comparisons equals $h$, so it is $\Omega(n\log n)$. Merge sort ($O(n\log n)$ worst case) is therefore asymptotically optimal; counting sort is not bound by this because it does not compare keys.</p>`},
    {q: "An array 29, 10, 14, 37, 13 is sorted in ascending order. Show the array after pass 1 and pass 2 of (a) bubble sort (b) selection sort (c) insertion sort, and the array after the first partition of quick sort (first-element pivot). (8 marks)", m: 8, ans: "<div class=\"tw\"><table><tr><th class=\"l\">Algorithm</th><th class=\"l\">After pass 1</th><th class=\"l\">After pass 2</th><th class=\"l\">Reason</th></tr>\n<tr><td class=\"l\">Bubble</td><td class=\"l\">10 14 29 13 <b>37</b></td><td class=\"l\">10 14 13 <b>29 37</b></td><td class=\"l\">largest values bubble to the end</td></tr>\n<tr><td class=\"l\">Selection</td><td class=\"l\"><b>10</b> 29 14 37 13</td><td class=\"l\"><b>10 13</b> 14 37 29</td><td class=\"l\">minimum swapped to the front each pass</td></tr>\n<tr><td class=\"l\">Insertion</td><td class=\"l\">10 29 14 37 13</td><td class=\"l\">10 14 29 37 13</td><td class=\"l\">a[0..i] sorted among itself</td></tr></table></div>\n<p><b>Quick sort</b>, pivot 29: i stops at 37 (index 3), j stops at 13 (index 4): swap: 29 10 14 13 37. Next i stops at 37 (index 4), j at 13 (index 3): crossed; swap pivot with a[3]: <b>13 10 14 29 37</b>. Pivot 29 is at its final index 3.</p>\n<p>All arrays agree with the compiled trace program.</p>"},
    {q: "Using the decision-tree model, prove that any comparison-based sorting algorithm needs Ω(n log n) comparisons in the worst case. Find the exact lower bound for n = 4 and n = 5, and explain why counting sort is not subject to this bound. (10 marks)", m: 10, ans: String.raw`<p><b>Model (3 marks).</b> Fix $n$. Any comparison sort can be drawn as a binary tree: internal node = comparison $a_i : a_j$, two branches for the outcomes, leaf = the output permutation. Each input order follows one root-to-leaf path; the number of comparisons on that input is the path length, so the worst case equals the height $h$.</p>
<p><b>Counting leaves (3 marks).</b> All $n!$ orders of distinct keys must be distinguishable, so there are at least $n!$ leaves. A binary tree of height $h$ has at most $2^h$ leaves: $2^h \ge n! \Rightarrow h \ge \log_2 n!$. Since $n! \ge (n/2)^{n/2}$, $\log_2 n! \ge \frac n2\log_2\frac n2 = \Omega(n\log n)$.</p>
<p><b>Numbers (2 marks).</b> $n = 4$: $\log_2 24 = 4.58 \Rightarrow 5$ comparisons. $n = 5$: $\log_2 120 = 6.91 \Rightarrow 7$.</p>
<p><b>Counting sort (2 marks).</b> It never compares two keys; it uses each key as an array index ($k$-way branching in $O(1)$), so the binary decision-tree model does not apply. Its time $\Theta(n + k)$ is linear when $k = O(n)$.</p>`},
    {q: "For each situation choose a suitable sorting algorithm and justify in two lines: (a) a nearly sorted array of 10^6 integers (b) marks out of 100 of 60,000 students (c) records that must keep their earlier order for equal keys (d) a singly linked list (e) memory writes are very costly (f) a large random array in RAM where average speed matters. (6 marks)", m: 6, ans: String.raw`<ol><li>(a) Insertion sort: $\Theta(n + I)$, nearly linear when inversions $I$ are few.</li>
<li>(b) Counting sort: keys 0..100, $\Theta(n + k) = \Theta(n)$.</li>
<li>(c) A stable sort: merge sort ($\Theta(n\log n)$ guaranteed) or insertion sort for small $n$.</li>
<li>(d) Merge sort: needs only sequential access; merging relinks nodes with $O(1)$ extra space.</li>
<li>(e) Selection sort: at most $n - 1$ swaps.</li>
<li>(f) Quick sort with a random or median-of-three pivot: in-place and fastest on average.</li></ol><p><i>1 mark each.</i></p>`},
    {q: "An algorithm sorts 1000 elements in 10 ms. Estimate the time for 10^6 elements if it is (a) Θ(n log n) (b) Θ(n²). What does this show about choosing algorithms for large inputs? (5 marks)", m: 5, ans: String.raw`<p><b>(a) (2 marks).</b> $\frac{10^6\log_2 10^6}{10^3\log_2 10^3} = 1000 \times \frac{19.93}{9.97} = 2000$: about $20$ s.</p>
<p><b>(b) (2 marks).</b> $(10^6/10^3)^2 = 10^6$: $10^4$ s $\approx 2.8$ hours.</p>
<p><b>Conclusion (1 mark).</b> A factor of 1000 in input size costs about 2000 times more for $n\log n$ but a million times more for $n^2$: for large inputs the order of growth matters far more than constant factors or machine speed.</p>`},
    {q: "Measured key comparisons for n = 1000 were: bubble 498372 / 999 / 499500, selection 499500 in all cases, insertion 257362 / 999 / 499500, quick 16114 / 501498 / 500998, merge 8697 / 5044 / 4932 (random / sorted / reverse). Interpret these numbers using the theory of each algorithm. (8 marks)", m: 8, ans: String.raw`<ol><li><b>Selection (1 mark):</b> always $\frac{n(n-1)}{2} = 499500$: not adaptive.</li>
<li><b>Bubble with flag (2 marks):</b> sorted input stops after one pass, $n - 1 = 999$; reverse is the full $499500$; random is close to the maximum because some pass near the end still swaps.</li>
<li><b>Insertion (2 marks):</b> random $\approx n^2/4 = 250000$ (each key moves halfway back on average), sorted $n - 1$, reverse $\frac{n(n-1)}{2}$.</li>
<li><b>Quick, first-element pivot (2 marks):</b> random $\approx 1.39\, n\log_2 n \approx 13800$ plus the extra pointer comparisons; sorted and reverse inputs give 0 : n - 1 splits, so $\approx n^2/2$.</li>
<li><b>Merge (1 mark):</b> always below $n\log_2 n \approx 9966$; sorted and reverse inputs need fewer comparisons because one run empties early in each merge.</li></ol>`}
  ],
  init: function (root) { (function (root) {
  var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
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

  var A = [['bubble', 'Bubble (flag)', 'yes', 'yes'], ['selection', 'Selection', 'no', 'yes'], ['insertion', 'Insertion', 'yes', 'yes'], ['counting', 'Counting', 'yes', 'no'], ['quick', 'Quick (first pivot)', 'no', 'yes'], ['merge', 'Merge', 'yes', 'no']];
  function run(a, label) {
    var h = '<p>' + label + '</p><div class="tw"><table><tr><th class="l">Algorithm</th><th>Key comparisons</th><th class="l">Data moves</th><th>Stable</th><th>In-place</th></tr>', neg = false, big = false, i;
    for (i = 0; i < a.length; i++) { if (a[i] < 0) neg = true; if (a[i] > 1000) big = true; }
    A.forEach(function (x) {
      if (x[0] === 'counting' && (neg || big)) { h += '<tr><td class="l">' + x[1] + '</td><td>-</td><td class="l">needs keys 0..1000</td><td>' + x[2] + '</td><td>' + x[3] + '</td></tr>'; return; }
      var r = trace(x[0], a), s = r.stats, mv;
      if (x[0] === 'insertion') mv = s.m + ' shifts';
      else if (x[0] === 'merge') mv = s.m + ' copies';
      else if (x[0] === 'counting') mv = s.m + ' writes (k = ' + Math.max.apply(null, a) + ')';
      else mv = s.s + ' swaps';
      h += '<tr><td class="l">' + x[1] + '</td><td>' + s.c + '</td><td class="l">' + mv + '</td><td>' + x[2] + '</td><td>' + x[3] + '</td></tr>';
    });
    var n = a.length;
    h += '</table></div><p>For n = ' + n + ': n(n-1)/2 = ' + (n * (n - 1) / 2) + ', n log2 n = ' + Math.round(n * Math.log(n) / Math.LN2) + ', lower bound ceil(log2 n!) = ' + lb(n) + '.</p>';
    q('out').innerHTML = h;
  }
  function lb(n) { var s = 0, i; for (i = 2; i <= n; i++) s += Math.log(i) / Math.LN2; return Math.ceil(s - 1e-9); }
  function go() {
    var raw = q('arr').value.split(/[\s,;]+/).filter(function (x) { return x !== ''; }), a = [], i;
    for (i = 0; i < raw.length; i++) { if (!/^-?\d+$/.test(raw[i])) { a = null; break; } a.push(parseInt(raw[i], 10)); }
    if (!a || a.length < 2 || a.length > 400) { q('out').textContent = 'Type 2 to 400 whole numbers separated by spaces or commas.'; return; }
    run(a, 'Input of ' + a.length + ' numbers as typed.');
  }
  function gen() {
    var n = Math.floor(Number(q('n').value)), k = q('kind').value, a = [], i;
    if (!(n >= 2 && n <= 400)) { q('out').textContent = 'Choose n from 2 to 400.'; return; }
    for (i = 0; i < n; i++) a.push(k === 'sorted' ? i : k === 'reverse' ? n - i : k === 'few' ? Math.floor(Math.random() * 5) : Math.floor(Math.random() * 1000));
    run(a, n + ' ' + (k === 'few' ? 'random keys from 0..4' : k === 'random' ? 'random keys from 0..999' : k + ' keys') + '.');
  }
  q('go').addEventListener('click', go);
  q('gen').addEventListener('click', gen);
  go();
})(root); }
});

