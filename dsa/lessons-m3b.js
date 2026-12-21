/* BAITE102 DSA Module 3: m3-12, m3-13, m3-14 */
COURSE.lessons.push({
  id: "m3-12",
  mod: 3,
  title: "Hashing: hash tables and hash functions",
  min: 45,
  hy: true,
  html: String.raw`
<p class="lead">Hashing stores each key at an address computed from the key itself, so a search needs no comparisons along a list or tree: compute the address and look there. When it works well, insert and search take $O(1)$ time on average.</p>

<h2>1. Why hashing?</h2>
<div class="tw"><table>
<tr><th class="l">Structure</th><th>Search time</th></tr>
<tr><td class="l">Unsorted array / linked list (linear search)</td><td>$O(n)$</td></tr>
<tr><td class="l">Sorted array (binary search), balanced BST</td><td>$O(\log n)$</td></tr>
<tr><td class="l">Hash table</td><td>$O(1)$ on average</td></tr>
</table></div>
<p>If keys were small integers, say roll numbers 0 to 99, we could use the key itself as the array index (a <b>direct-address table</b>). Real keys (10-digit phone numbers, 9-character registration numbers) come from a huge universe but only a few are actually used. A hash function squeezes the huge key space onto a small table.</p>

<div class="box def"><p class="t">Key idea: terms</p>
<ul>
<li><b>Hash table:</b> an array <code>T[0..m-1]</code> of $m$ <b>slots</b> (also called buckets or home addresses).</li>
<li><b>Hash function:</b> $h : K \to \{0, 1, \dots, m-1\}$. The key $k$ is stored at (or starts its search at) $T[h(k)]$, its <b>home address</b>.</li>
<li><b>Collision:</b> two different keys with the same hash value, $h(k_1) = h(k_2)$. Such keys are <b>synonyms</b>. Collisions cannot be avoided when the universe of keys is larger than $m$ (pigeonhole principle), so every hash table needs a collision-resolution method (next lesson, m3-13).</li>
<li><b>Load factor:</b> $$\lambda = \frac{n}{m} = \frac{\text{number of keys stored}}{\text{number of slots}}$$ It measures how full the table is; performance depends on $\lambda$, not on $n$ alone.</li>
<li><b>Perfect hash function:</b> one that gives no collisions for a known, fixed set of keys (e.g. the reserved words of a compiler).</li>
</ul></div>

<h3>Picture it: from key to slot</h3>
<svg class="fig" viewBox="0 0 680 250" role="img" aria-label="Keys 25, 47, 30, 62 pass through h(k) = k mod 11 into an 11-slot table; 25 and 47 both map to slot 3, a collision">
<ellipse cx="95" cy="125" rx="85" ry="105" class="s-blue f-blue" stroke-width="2"/>
<text x="95" y="52" text-anchor="middle" font-size="12" class="t-blue">universe of keys</text>
<circle cx="95" cy="80" r="15" class="s-blue f-bg" stroke-width="1.5"/><text x="95" y="84" text-anchor="middle" font-size="12" class="t-blue">25</text>
<circle cx="95" cy="120" r="15" class="s-blue f-bg" stroke-width="1.5"/><text x="95" y="124" text-anchor="middle" font-size="12" class="t-blue">47</text>
<circle cx="95" cy="160" r="15" class="s-blue f-bg" stroke-width="1.5"/><text x="95" y="164" text-anchor="middle" font-size="12" class="t-blue">30</text>
<circle cx="95" cy="200" r="15" class="s-blue f-bg" stroke-width="1.5"/><text x="95" y="204" text-anchor="middle" font-size="12" class="t-blue">62</text>
<rect x="235" y="100" width="130" height="50" rx="10" class="s-purple f-purple" stroke-width="2"/>
<text x="300" y="122" text-anchor="middle" font-size="13" class="t-purple">h(k) = k mod 11</text><text x="300" y="140" text-anchor="middle" font-size="11" class="t-mute">hash function</text>
<rect x="480" y="12" width="60" height="18" rx="2" class="s-gray f-gray" stroke-width="1.2"/><text x="472" y="25" text-anchor="end" font-size="11" class="t-mute">0</text>
<rect x="480" y="32" width="60" height="18" rx="2" class="s-gray f-gray" stroke-width="1.2"/><text x="472" y="45" text-anchor="end" font-size="11" class="t-mute">1</text>
<rect x="480" y="52" width="60" height="18" rx="2" class="s-gray f-gray" stroke-width="1.2"/><text x="472" y="65" text-anchor="end" font-size="11" class="t-mute">2</text>
<rect x="480" y="72" width="60" height="18" rx="2" class="s-red f-red" stroke-width="1.2"/><text x="472" y="85" text-anchor="end" font-size="11" class="t-mute">3</text>
<rect x="480" y="92" width="60" height="18" rx="2" class="s-gray f-gray" stroke-width="1.2"/><text x="472" y="105" text-anchor="end" font-size="11" class="t-mute">4</text>
<rect x="480" y="112" width="60" height="18" rx="2" class="s-gray f-gray" stroke-width="1.2"/><text x="472" y="125" text-anchor="end" font-size="11" class="t-mute">5</text>
<rect x="480" y="132" width="60" height="18" rx="2" class="s-gray f-gray" stroke-width="1.2"/><text x="472" y="145" text-anchor="end" font-size="11" class="t-mute">6</text>
<rect x="480" y="152" width="60" height="18" rx="2" class="s-green f-green" stroke-width="1.2"/><text x="472" y="165" text-anchor="end" font-size="11" class="t-mute">7</text>
<rect x="480" y="172" width="60" height="18" rx="2" class="s-green f-green" stroke-width="1.2"/><text x="472" y="185" text-anchor="end" font-size="11" class="t-mute">8</text>
<rect x="480" y="192" width="60" height="18" rx="2" class="s-gray f-gray" stroke-width="1.2"/><text x="472" y="205" text-anchor="end" font-size="11" class="t-mute">9</text>
<rect x="480" y="212" width="60" height="18" rx="2" class="s-gray f-gray" stroke-width="1.2"/><text x="472" y="225" text-anchor="end" font-size="11" class="t-mute">10</text>
<path d="M110,80 C200,80 220,125 235,125" fill="none" class="s-red" stroke-width="1.3" opacity="0.7"/>
<path d="M365,125 C420,125 430,81 480,81" fill="none" class="s-red" stroke-width="1.3" opacity="0.7"/>
<path d="M110,120 C200,120 220,125 235,125" fill="none" class="s-red" stroke-width="1.3" opacity="0.7"/>
<path d="M365,125 C420,125 430,81 480,81" fill="none" class="s-red" stroke-width="1.3" opacity="0.7"/>
<path d="M110,160 C200,160 220,125 235,125" fill="none" class="s-green" stroke-width="1.3" opacity="0.7"/>
<path d="M365,125 C420,125 430,181 480,181" fill="none" class="s-green" stroke-width="1.3" opacity="0.7"/>
<path d="M110,200 C200,200 220,125 235,125" fill="none" class="s-green" stroke-width="1.3" opacity="0.7"/>
<path d="M365,125 C420,125 430,161 480,161" fill="none" class="s-green" stroke-width="1.3" opacity="0.7"/>
<text x="510" y="85" text-anchor="middle" font-size="11" class="t-red">25, 47</text>
<text x="510" y="165" text-anchor="middle" font-size="11" class="t-green">62</text>
<text x="510" y="185" text-anchor="middle" font-size="11" class="t-green">30</text>
<text x="550" y="85" font-size="11" class="t-red">collision</text>
<text x="510" y="244" text-anchor="middle" font-size="11" class="t-mute">table T[0..10], λ = 4/11</text>
</svg>
<p>The hash function maps a huge universe onto a few slots. 25 and 47 are synonyms for $m = 11$ (both leave remainder 3): a collision that the next lesson resolves.</p>
<div class="box tip"><p class="t">A good hash function</p>
<ul><li>is quick to compute;</li>
<li>spreads keys <b>uniformly</b> over all $m$ slots (each slot equally likely);</li>
<li>uses <b>every part</b> of the key, so keys that differ only slightly get different addresses;</li>
<li>is deterministic: the same key always gives the same address.</li></ul></div>

<h2>2. Hash function methods</h2>
<h3>(a) Division method</h3>
<div class="box formula"><p class="t">Key formula</p>
$$h(k) = k \bmod m$$
<p>Choose $m$ to be a <b>prime</b> not close to a power of 2 (or 10). If $m = 2^p$, $k \bmod m$ is just the last $p$ bits of $k$, so keys that share their last bits always collide; similarly $m = 100$ only looks at the last two decimal digits. Lipschutz uses a prime such as 97 for a 100-slot table.</p></div>

<h3>(b) Mid-square method</h3>
<p>Square the key and take $r$ digits from the <b>middle</b> of $k^2$ (the same positions for every key). The middle digits depend on all digits of $k$, so they are well mixed. For a 100-slot table take 2 digits: Lipschutz takes the 4th and 5th digits from the right.</p>

<h3>(c) Folding method</h3>
<p>Split the key into parts $k_1, k_2, \dots$ each with as many digits as the address (the last part may be shorter), add them, and drop the final carry.</p>
<ul><li><b>Shift folding:</b> add the parts as they are.</li>
<li><b>Boundary folding (fold-reverse):</b> reverse alternate parts before adding, as if the paper were folded at the part boundaries. With three parts, the two outer parts are reversed.</li></ul>

<svg class="fig" viewBox="0 0 680 190" role="img" aria-label="Folding 123456789 into 3 digits: shift folding adds 123 + 456 + 789 = 1368, keep 368; boundary folding reverses the outer parts: 321 + 456 + 987 = 1764, keep 764">
<text x="170" y="18" text-anchor="middle" font-size="13" class="t-blue">Shift folding</text><text x="510" y="18" text-anchor="middle" font-size="13" class="t-purple">Boundary folding</text>
<rect x="40" y="32" width="64" height="30" rx="4" class="s-blue f-blue" stroke-width="1.6"/><text x="72" y="52" text-anchor="middle" font-size="14" class="t-blue">123</text>
<rect x="130" y="32" width="64" height="30" rx="4" class="s-blue f-blue" stroke-width="1.6"/><text x="162" y="52" text-anchor="middle" font-size="14" class="t-blue">456</text>
<rect x="220" y="32" width="64" height="30" rx="4" class="s-blue f-blue" stroke-width="1.6"/><text x="252" y="52" text-anchor="middle" font-size="14" class="t-blue">789</text>
<rect x="380" y="32" width="64" height="30" rx="4" class="s-amber f-amber" stroke-width="1.6"/><text x="412" y="52" text-anchor="middle" font-size="14" class="t-amber">321</text>
<rect x="470" y="32" width="64" height="30" rx="4" class="s-purple f-purple" stroke-width="1.6"/><text x="502" y="52" text-anchor="middle" font-size="14" class="t-purple">456</text>
<rect x="560" y="32" width="64" height="30" rx="4" class="s-amber f-amber" stroke-width="1.6"/><text x="592" y="52" text-anchor="middle" font-size="14" class="t-amber">987</text>
<text x="170" y="92" text-anchor="middle" font-size="13" class="t-blue">123 + 456 + 789 = 1368</text>
<text x="510" y="92" text-anchor="middle" font-size="13" class="t-purple">321 + 456 + 987 = 1764</text>
<text x="170" y="120" text-anchor="middle" font-size="12" class="t-mute">drop the carry 1</text><text x="510" y="120" text-anchor="middle" font-size="12" class="t-mute">drop the carry 1</text>
<rect x="130" y="132" width="80" height="34" rx="6" class="s-green f-green" stroke-width="2"/><text x="170" y="155" text-anchor="middle" font-size="15" class="t-green">368</text>
<rect x="470" y="132" width="80" height="34" rx="6" class="s-green f-green" stroke-width="2"/><text x="510" y="155" text-anchor="middle" font-size="15" class="t-green">764</text>
<text x="340" y="184" text-anchor="middle" font-size="11" class="t-mute">amber = reversed outer parts</text>
</svg>
<h3>(d) Multiplication method</h3>
<div class="box formula"><p class="t">Key formula</p>
$$h(k) = \lfloor m \cdot \operatorname{frac}(kA) \rfloor, \qquad 0 &lt; A &lt; 1$$
<p>$\operatorname{frac}(x) = x - \lfloor x \rfloor$ is the fractional part. Knuth suggests $A = \frac{\sqrt5 - 1}{2} \approx 0.6180339887$. Here the value of $m$ is not critical; a power of 2 is fine.</p></div>

<h3>Step through: multiplication method for k = 3205, m = 100</h3>
<div class="steps">
<div class="st"><b>Constant:</b> $A = \frac{\sqrt5 - 1}{2} = 0.6180339887\ldots$ (Knuth's choice).</div>
<div class="st"><b>Multiply:</b> $kA = 3205 \times 0.6180339887 = 1980.79893\ldots$</div>
<div class="st"><b>Fractional part:</b> $\operatorname{frac}(kA) = 0.79893\ldots$ (throw away the integer part 1980).</div>
<div class="st"><b>Scale:</b> $m \cdot \operatorname{frac}(kA) = 100 \times 0.79893 = 79.893$.</div>
<div class="st"><b>Floor:</b> $h(3205) = 79$. (Same value as the C program in the table below; 7148 gives 70 and 2345 gives 28.)</div>
</div>
<h3>(e) Others</h3>
<ul><li><b>Digit extraction (truncation):</b> use selected digits of the key, e.g. digits 2, 5, 7. Fast but ignores the rest of the key.</li>
<li><b>Strings:</b> treat the characters as digits of a number in base 31 (or 37): $h = (\dots((c_0 \cdot 31 + c_1) \cdot 31 + c_2)\dots) \bmod m$ (Horner's rule). Simply adding the character codes is poor: anagrams such as "CAT" and "ACT" always collide.</li></ul>

<h2>3. The four methods in C</h2>
<pre><code>#include &lt;stdio.h&gt;
#include &lt;math.h&gt;

int h_div(int k, int m) { return k % m; }

int h_midsq(int k) {                 /* 4th and 5th digits from the right of k*k */
    long sq = (long) k * k;
    return (int) ((sq / 1000) % 100);
}

int h_fold(int k) {                  /* 4-digit key: split into 2+2, add, keep 2 digits */
    return (k / 100 + k % 100) % 100;
}

int h_mult(int k, int m) {           /* floor(m * frac(k*A)), A = (sqrt5 - 1)/2 */
    double A = (sqrt(5.0) - 1) / 2;
    double x = k * A;
    return (int) (m * (x - floor(x)));
}

int main(void) {
    int keys[] = {3205, 7148, 2345}, i;
    printf("key   k%%97  k*k        mid  fold  mult(m=100)\n");
    for (i = 0; i &lt; 3; i++)
        printf("%d  %3d   %-9ld  %3d  %3d   %3d\n", keys[i], h_div(keys[i], 97),
               (long) keys[i] * keys[i], h_midsq(keys[i]), h_fold(keys[i]), h_mult(keys[i], 100));
    return 0;
}</code></pre>
<p>Output:</p>
<pre><code>key   k%97  k*k        mid  fold  mult(m=100)
3205    4   10272025    72   37    79
7148   67   51093904    93   19    70
2345   17   5499025     99   68    28</code></pre>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">(Lipschutz) Employee keys 3205, 7148, 2345 are to be stored in a table with 100 addresses (00 to 99). Find the hash address of each by (a) the division method with $m = 97$ (b) the mid-square method (c) the folding method (d) the multiplication method with $A = 0.6180339887$.</p>
<p class="sol">Solution</p>
<ol><li>(a) $3205 = 33 \times 97 + 4$, so $h = 4$. $7148 = 73 \times 97 + 67$, so 67. $2345 = 24 \times 97 + 17$, so 17.</li>
<li>(b) $3205^2 = 10\,272\,025$; the 4th and 5th digits from the right are 2 and 7, giving 72. $7148^2 = 51\,093\,904$, giving 93. $2345^2 = 5\,499\,025$, giving 99.</li>
<li>(c) $32 + 05 = 37$. $71 + 48 = 119$; drop the carry: 19. $23 + 45 = 68$.</li>
<li>(d) $3205 \times A = 1980.7989\ldots$, fraction $0.7989$, $\lfloor 100 \times 0.7989 \rfloor = 79$. $7148 \times A = 4417.7070\ldots$, gives 70. $2345 \times A = 1449.2897\ldots$, gives 28.</li></ol>
<div class="tw"><table><tr><th>Key</th><th>Division (97)</th><th>Mid-square</th><th>Folding</th><th>Multiplication</th></tr>
<tr><td>3205</td><td>4</td><td>72</td><td>37</td><td>79</td></tr>
<tr><td>7148</td><td>67</td><td>93</td><td>19</td><td>70</td></tr>
<tr><td>2345</td><td>17</td><td>99</td><td>68</td><td>28</td></tr></table></div>
<p class="ans">Answer: as in the table (the same values the C program printed).</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Hash the key 123456789 into a 3-digit address (000 to 999) by shift folding and by boundary folding.</p>
<p class="sol">Solution</p>
<ol><li>Parts of 3 digits: 123 | 456 | 789.</li>
<li>Shift folding: $123 + 456 + 789 = 1368$; drop the carry 1: <b>368</b>.</li>
<li>Boundary folding: reverse the 1st and 3rd parts (the outer folds): $321 + 456 + 987 = 1764$; drop the carry: <b>764</b>.</li></ol>
<p class="ans">Answer: shift folding 368, boundary folding 764.</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Keys 10, 20, 30, ..., 100 are hashed by division. Compare $m = 10$ with $m = 11$.</p>
<p class="sol">Solution</p>
<ol><li>$m = 10$: every key ends in 0, so $k \bmod 10 = 0$ for all ten keys: ten-way collision at slot 0, nine slots unused.</li>
<li>$m = 11$: 10 → 10, 20 → 9, 30 → 8, 40 → 7, 50 → 6, 60 → 5, 70 → 4, 80 → 3, 90 → 2, 100 → 1. All different.</li></ol>
<p class="ans">Answer: with $m = 10$ everything collides; with the prime $m = 11$ there are no collisions. This is why the divisor should be prime and not a power of the number base.</p></div>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">Hash the strings "CAT" and "ACT" into a table of size 11 using (a) sum of ASCII codes mod 11 (b) the polynomial hash $h = (h \times 31 + c)$, then mod 11. (A = 65, C = 67, T = 84.)</p>
<p class="sol">Solution</p>
<ol><li>(a) Both sum to $67 + 65 + 84 = 216$; $216 \bmod 11 = 7$. Collision.</li>
<li>(b) CAT: $67 \to 67 \times 31 + 65 = 2142 \to 2142 \times 31 + 84 = 66\,486$; $66\,486 \bmod 11 = 2$.</li>
<li>ACT: $65 \to 65 \times 31 + 67 = 2082 \to 2082 \times 31 + 84 = 64\,626$; $64\,626 \bmod 11 = 1$.</li></ol>
<p class="ans">Answer: (a) both 7 (collision); (b) CAT → 2, ACT → 1. The polynomial hash depends on the order of the characters.</p></div>

<div class="wex"><p class="lab">Worked example 5</p>
<p class="q">Find the 2-digit hash address of the keys 9614 and 5882 by (a) division with $m = 97$ (b) mid-square (4th and 5th digits from the right) (c) shift folding (d) multiplication with $m = 100$.</p>
<p class="sol">Solution</p>
<ol><li>(a) $9614 = 97 \times 99 + 11 \Rightarrow 11$; $5882 = 97 \times 60 + 62 \Rightarrow 62$.</li>
<li>(b) $9614^2 = 92\,428\,996$: 5th and 4th digits from the right are 2 and 8: <b>28</b>. $5882^2 = 34\,597\,924$: <b>97</b>.</li>
<li>(c) $96 + 14 = 110 \to 10$ (drop the carry); $58 + 82 = 140 \to 40$.</li>
<li>(d) $9614A = 5941.7788$: $\lfloor 77.88 \rfloor = 77$. $5882A = 3635.2759$: $27$.</li></ol>
<p class="ans">Answer: 9614 → 11, 28, 10, 77; 5882 → 62, 97, 40, 27 (all recomputed with python3).</p></div>

<div class="wex"><p class="lab">Worked example 6</p>
<p class="q">About 700 records are to be stored and the load factor should stay at most 0.7. Choose the table size for the division method.</p>
<p class="sol">Solution</p>
<ol><li>$\lambda = n/m \le 0.7 \Rightarrow m \ge 700/0.7 = 1000$.</li>
<li>Avoid $m = 1000$ (a power of 10: only the last three digits would matter). The smallest prime above 1000 is 1009.</li>
<li>Then $\lambda = 700/1009 = 0.694$.</li></ol>
<p class="ans">Answer: $m = 1009$, $h(k) = k \bmod 1009$, $\lambda \approx 0.69$.</p></div>

<div class="reveal"><button type="button" class="btn">Try it first: hash 16, 32, 48, 64, 80 with m = 16 and with m = 17</button><div hidden>
<p>$m = 16$: every key is a multiple of 16, so all five hash to 0: five-way collision (only the last 4 bits are used, and they are all 0). $m = 17$: 16, 15, 14, 13, 12: all different. A prime divisor uses every bit of the key.</p></div></div>

<div class="tw"><table>
<tr><th class="l">Method</th><th class="l">Formula</th><th class="l">Strength</th><th class="l">Weakness</th></tr>
<tr><td class="l">Division</td><td class="l">$k \bmod m$</td><td class="l g">fastest, simple</td><td class="l r">bad if $m$ is a power of 2 or 10</td></tr>
<tr><td class="l">Mid-square</td><td class="l">middle digits of $k^2$</td><td class="l g">middle digits depend on every digit</td><td class="l y">squaring large keys can overflow</td></tr>
<tr><td class="l">Folding</td><td class="l">add the parts, drop the carry</td><td class="l g">uses all digits; good for long keys</td><td class="l y">anagram-like keys can collide</td></tr>
<tr><td class="l">Multiplication</td><td class="l">$\lfloor m\,\operatorname{frac}(kA)\rfloor$</td><td class="l g">$m$ not critical (powers of 2 fine)</td><td class="l y">needs floating point or fixed-point tricks</td></tr>
<tr><td class="l">Digit extraction</td><td class="l">chosen digits</td><td class="l g">very fast</td><td class="l r">ignores the other digits</td></tr>
</table></div>
<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Choosing $m$ = 100 or 1024 for the division method. Use a prime such as 97 or 1021.</li>
<li>Taking different middle digits for different keys in mid-square. Fix the positions once (e.g. 4th and 5th from the right) and use them for every key.</li>
<li>Forgetting to drop the carry in folding (119 → 19 for a 2-digit address).</li>
<li>Thinking a good hash function avoids all collisions. With more possible keys than slots, collisions are unavoidable; a good function only makes them rare and evenly spread.</li>
<li>Writing $\lambda = m / n$. It is $n / m$ (keys per slot).</li>
</ul></div>
<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Load factor</div><div class="bk">$\lambda = n/m$ (keys stored / slots)</div></div>
<div class="flip"><div class="fr">Collision; synonyms</div><div class="bk">Two different keys with the same hash value; such keys are synonyms</div></div>
<div class="flip"><div class="fr">Division method and the choice of m</div><div class="bk">$k \bmod m$, m a prime not near a power of 2 or 10 (e.g. 97, 1009)</div></div>
<div class="flip"><div class="fr">Mid-square of 3205 (100 slots)</div><div class="bk">$3205^2 = 10272025$, 4th and 5th digits from the right: 72</div></div>
<div class="flip"><div class="fr">Shift vs boundary folding of 123456789 (3 digits)</div><div class="bk">368 vs 764</div></div>
<div class="flip"><div class="fr">Multiplication method</div><div class="bk">$\lfloor m \cdot \operatorname{frac}(kA)\rfloor$, $A \approx 0.618$; 3205 → 79 for m = 100</div></div>
<div class="flip"><div class="fr">Perfect hash function</div><div class="bk">No collisions for a fixed, known key set (e.g. compiler keywords)</div></div>
<div class="flip"><div class="fr">Why can collisions never be ruled out in general?</div><div class="bk">More possible keys than slots: pigeonhole principle</div></div>
</div>`,
  quiz: [
    {q: "A hash table has 13 slots and holds 9 keys. Its load factor is:", o: ["13/9", "9/13 ≈ 0.69", "4", "9"], a: 1, w: "λ = n / m = keys stored / number of slots."},
    {q: "For the division method h(k) = k mod m, the best choice of m is:", o: ["a power of 2", "a power of 10", "a prime not close to a power of 2", "any even number"], a: 2, w: "A power of 2 or 10 uses only the last bits/digits of the key; a prime uses the whole key."},
    {q: "Two different keys that hash to the same address are called:", o: ["clusters", "synonyms", "buckets", "probes"], a: 1, w: "Keys with equal hash values are synonyms; the event is a collision."},
    {q: "Mid-square hash of 3205 for a 100-slot table (4th and 5th digits from the right of 10272025):", o: ["27", "72", "20", "02"], a: 1, w: "Digits from the right: 5, 2, 0, 2, 7. The 5th and 4th, read left to right, are 7 and 2: 72."},
    {q: "Shift folding of 7148 into a 2-digit address gives:", o: ["119", "19", "84", "55"], a: 1, w: "71 + 48 = 119; dropping the carry leaves 19."},
    {q: "In the multiplication method, the value of m:", o: ["must be prime", "is not critical; a power of 2 is fine", "must equal the number of keys", "must be odd"], a: 1, w: "The mixing is done by multiplying by the irrational-looking constant A; m only scales the fraction."},
    {q: "Summing ASCII codes is a poor string hash because:", o: ["it is too slow", "anagrams (same letters, different order) always collide", "it needs floating point", "it gives negative values"], a: 1, w: "Addition ignores order: CAT and ACT both sum to 216."},
    {q: "Division method with m = 97: the address of 9614 is", o: ["11", "14", "96", "62"], a: 0, w: "97 × 99 = 9603 and 9614 - 9603 = 11. 14 is the last two digits (m = 100); 62 is the address of 5882."},
    {q: "Mid-square (4th and 5th digits from the right) for 9614, where 9614² = 92428996:", o: ["28", "89", "42", "99"], a: 0, w: "From the right the digits are 6, 9, 9, 8, 2, ...; the 5th and 4th give 28. 89 reads them in the wrong order; 42 and 99 use the wrong positions."},
    {q: "Multiplication method with A = 0.6180339887 and m = 100 for k = 3205 (kA = 1980.7989) gives:", o: ["79", "80", "19", "1980"], a: 0, w: "frac(kA) = 0.7989, times 100 = 79.89, floor 79. Rounding gives 80; 19 and 1980 use the integer part."},
    {q: "Keys 16, 32, 48, 64, 80 with h(k) = k mod 16 all go to slot:", o: ["0", "1", "16", "different slots"], a: 0, w: "Each key is a multiple of 16. With m = 2^4 only the last 4 bits matter and they are all zero. Use a prime such as 17."},
    {q: "700 keys, load factor at most 0.7, division method. The best table size is:", o: ["1009", "1000", "700", "490"], a: 0, w: "m ≥ 700/0.7 = 1000, and the divisor should be prime and not a power of 10: 1009. 1000 has the right size but uses only the last three digits."},
    {q: "Shift folding of 5882 into a 2-digit address gives:", o: ["40", "140", "27", "85"], a: 0, w: "58 + 82 = 140; dropping the carry leaves 40. 140 keeps the carry; 27 is the multiplication-method value."},
    {q: "Which statement about a perfect hash function is true?", o: ["It gives no collisions for one fixed, known set of keys", "It gives no collisions for any set of keys", "It always uses a table of size n^2", "It is the division method with a prime"], a: 0, w: "Perfect hashing is possible only when the key set is known in advance (e.g. reserved words). For an arbitrary set, collisions are unavoidable once keys outnumber slots."}
  ],
  exam: [
    {q: "What is hashing? Define hash table, hash function, collision and load factor. Explain any four hash functions with an example of each. (10 marks)", m: 10, ans: String.raw`<p><b>Hashing</b> is a technique that computes the storage address of a record directly from its key using a hash function, giving $O(1)$ average search and insertion.</p>
<ul><li><b>Hash table:</b> array T[0..m−1] of m slots.</li>
<li><b>Hash function</b> $h(k) \in \{0, \dots, m-1\}$: maps a key to a slot (its home address).</li>
<li><b>Collision:</b> $h(k_1) = h(k_2)$ for $k_1 \ne k_2$ (synonyms).</li>
<li><b>Load factor</b> $\lambda = n/m$.</li></ul>
<p><b>Methods</b> (table of 100 slots, key 3205):</p>
<ol><li><b>Division:</b> $h(k) = k \bmod m$, m prime. $3205 \bmod 97 = 4$.</li>
<li><b>Mid-square:</b> square and take the middle digits: $3205^2 = 10272025$, 4th and 5th digits from the right: 72.</li>
<li><b>Folding:</b> split into 2-digit parts and add, ignoring the carry: $32 + 05 = 37$.</li>
<li><b>Multiplication:</b> $h(k) = \lfloor m \cdot \operatorname{frac}(kA) \rfloor$, $A = 0.618\ldots$: $3205A = 1980.7989$, $\lfloor 100 \times 0.7989 \rfloor = 79$.</li></ol>
<p>A good hash function is fast, uniform, uses the whole key and minimises collisions.</p>`},
    {q: "Compute the hash addresses of the keys 4567, 8910, 1234 for a table of size 100 by (a) division with m = 97 (b) mid-square (4th and 5th digits from the right) (c) shift folding. (6 marks)", m: 6, ans: String.raw`<p>(a) $4567 = 47 \times 97 + 8$ → 8. $8910 = 91 \times 97 + 83$ → 83. $1234 = 12 \times 97 + 70$ → 70.</p>
<p>(b) $4567^2 = 20\,857\,489$; digits from the right 9, 8, 4, 7, 5: 4th and 5th give <b>57</b>. $8910^2 = 79\,388\,100$; from the right 0, 0, 1, 8, 8: gives <b>88</b>. $1234^2 = 1\,522\,756$; from the right 6, 5, 7, 2, 2: gives <b>22</b>.</p>
<p>(c) $45 + 67 = 112$ → 12. $89 + 10 = 99$ → 99. $12 + 34 = 46$ → 46.</p>`},
    {q: "Find the hash addresses of the keys 3205, 7148, 2345, 9614 and 5882 for a 100-slot table using (a) division with m = 97 (b) mid-square (4th and 5th digits from the right) (c) shift folding (d) the multiplication method with A = 0.6180339887. Present the answer as a table and comment on which method spreads these keys best. (10 marks)", m: 10, ans: String.raw`<div class="tw"><table><tr><th>Key</th><th>Division 97</th><th>Mid-square</th><th>Folding</th><th>Multiplication</th></tr>
<tr><td>3205</td><td>4</td><td>72</td><td>37</td><td>79</td></tr>
<tr><td>7148</td><td>67</td><td>93</td><td>19</td><td>70</td></tr>
<tr><td>2345</td><td>17</td><td>99</td><td>68</td><td>28</td></tr>
<tr><td>9614</td><td>11</td><td>28</td><td>10</td><td>77</td></tr>
<tr><td>5882</td><td>62</td><td>97</td><td>40</td><td>27</td></tr></table></div>
<p><b>Working (8 marks, about 2 per method).</b> Division: e.g. $7148 = 97 \times 73 + 67$. Mid-square: $7148^2 = 51\,093\,904$, digits 5 and 4 from the right: 93. Folding: $71 + 48 = 119 \to 19$. Multiplication: $7148 A = 4417.707$, $\lfloor 70.7 \rfloor = 70$.</p>
<p><b>Comment (2 marks).</b> All four methods give five different addresses for these keys; none collides. In general division with a prime is simplest; mid-square and multiplication mix all digits; folding is convenient for long keys.</p>`},
    {q: "Explain why the divisor in the division method should be a prime that is not close to a power of 2 or 10. Illustrate with the keys 10, 20, ..., 100 for m = 10 and m = 11, and with 16, 32, 48, 64, 80 for m = 16 and m = 17. (6 marks)", m: 6, ans: String.raw`<p><b>Reason (2 marks).</b> $k \bmod 10^p$ keeps only the last $p$ decimal digits, and $k \bmod 2^p$ only the last $p$ bits; keys that share those digits or bits collide whatever the rest of the key is. A prime has no common factor with typical patterns in keys (multiples, common endings), so all of the key affects the result.</p>
<p><b>Example 1 (2 marks).</b> $m = 10$: all ten keys go to slot 0. $m = 11$: 10, 9, 8, ..., 1: no collisions.</p>
<p><b>Example 2 (2 marks).</b> $m = 16$: all five go to 0. $m = 17$: 16, 15, 14, 13, 12: no collisions.</p>`},
    {q: "Write a C function for a string hash using Horner's rule with base 31 and table size m. Compute h(\"CAT\") and h(\"ACT\") for m = 11 and explain why adding the character codes is a poor hash. (6 marks)", m: 6, ans: String.raw`<pre><code>unsigned int hash_str(const char *s, unsigned int m) {
    unsigned long h = 0;
    while (*s)
        h = (h * 31 + (unsigned char)*s++) % m;   /* Horner, reduced each step */
    return (unsigned int)h;
}</code></pre>
<p><b>Code (2 marks).</b> Reducing mod m at each step keeps the numbers small and gives the same result as reducing at the end.</p>
<p><b>Values (2 marks).</b> CAT: $(67 \cdot 31 + 65) \cdot 31 + 84 = 66\,486 \equiv 2 \pmod{11}$. ACT: $64\,626 \equiv 1$. Different slots.</p>
<p><b>Sum of codes (2 marks).</b> Both sum to 216 → slot 7: the sum ignores the order of characters, so every anagram collides, and short strings only reach a small range of sums.</p>`},
    {q: "Define hash table, hash function, home address, collision, synonyms, load factor and perfect hash function. A table must hold about 700 keys with λ ≤ 0.7: choose m and justify. (6 marks)", m: 6, ans: String.raw`<p><b>Definitions (4 marks).</b> Hash table: array $T[0..m-1]$ of slots. Hash function: $h$ mapping each key to $0..m-1$. Home address: $h(k)$, the slot where key $k$ belongs. Collision: $h(k_1) = h(k_2)$ with $k_1 \ne k_2$; such keys are synonyms. Load factor $\lambda = n/m$. Perfect hash function: no collisions for a fixed, known set of keys.</p>
<p><b>Choice (2 marks).</b> $m \ge 700/0.7 = 1000$; take the prime 1009 (not 1000, a power of 10). $\lambda = 700/1009 \approx 0.69$.</p>`}
  ]
});

COURSE.lessons.push({
  id: "m3-13",
  mod: 3,
  title: "Collision resolution: chaining and open addressing",
  min: 55,
  hy: true,
  html: String.raw`
<p class="lead">Collisions will happen, so every hash table needs a rule for where the second key goes. Either hang all synonyms on a linked list at their slot (separate chaining), or find another empty slot in the table itself by a fixed probe sequence (open addressing: linear probing, quadratic probing, double hashing). This is the most-asked numerical in the hashing part.</p>

<h2>1. Separate chaining (open hashing)</h2>
<div class="box def"><p class="t">Key idea</p>
<p>Each slot <code>T[i]</code> is the head pointer of a linked list holding every key with $h(k) = i$.</p>
<ul><li><b>Insert:</b> compute $h(k)$ and insert in that list (at the front: $O(1)$).</li>
<li><b>Search / delete:</b> compute $h(k)$ and search only that list.</li>
<li>Average list length is $\lambda = n/m$, and $\lambda$ may exceed 1. Expected nodes examined: about $1 + \lambda/2$ for a successful search and $\lambda$ for an unsuccessful one.</li>
<li>Deletion is easy (ordinary linked-list delete). Extra memory for pointers.</li></ul></div>
<pre><code>#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;
#define M 7

struct node {
    int key;
    struct node *next;
};

struct node *table[M];              /* table[i] = head of chain i */

void insert(int key) {              /* insert at the front of its chain: O(1) */
    int i = key % M;
    struct node *newp = (struct node *) malloc(sizeof(struct node));
    newp-&gt;key = key;
    newp-&gt;next = table[i];
    table[i] = newp;
}

int search(int key) {               /* returns number of nodes compared, 0 if absent */
    struct node *p;
    int c = 0;
    for (p = table[key % M]; p != NULL; p = p-&gt;next) {
        c++;
        if (p-&gt;key == key) return c;
    }
    return 0;
}

int main(void) {
    int keys[] = {50, 700, 76, 85, 92, 73, 101}, i;
    struct node *p;
    for (i = 0; i &lt; 7; i++) insert(keys[i]);
    for (i = 0; i &lt; M; i++) {
        printf("%d:", i);
        for (p = table[i]; p != NULL; p = p-&gt;next) printf(" -&gt; %d", p-&gt;key);
        printf(" -&gt; NULL\n");
    }
    printf("search 85: found after %d comparisons\n", search(85));
    printf("search 64: %s\n", search(64) ? "found" : "not found");
    return 0;
}</code></pre>
<p>Output (front insertion, so each chain lists the newest key first):</p>
<pre><code>0: -&gt; 700 -&gt; NULL
1: -&gt; 92 -&gt; 85 -&gt; 50 -&gt; NULL
2: -&gt; NULL
3: -&gt; 101 -&gt; 73 -&gt; NULL
4: -&gt; NULL
5: -&gt; NULL
6: -&gt; 76 -&gt; NULL
search 85: found after 2 comparisons
search 64: not found</code></pre>

<h3>Picture it: the chains of worked example 2</h3>
<svg class="fig" viewBox="0 0 680 245" role="img" aria-label="Separate chaining for 50, 700, 76, 85, 92, 73, 101 with h(k) = k mod 7: slot 1 holds the chain 92, 85, 50; slot 3 holds 101, 73; slots 0 and 6 hold one key">
<text x="22" y="29" text-anchor="end" font-size="12" class="t-mute">0</text>
<rect x="30" y="10" width="50" height="26" rx="3" class="s-purple f-purple" stroke-width="1.5"/>
<circle cx="55" cy="23" r="3" class="d-purple"/>
<line x1="58" y1="23" x2="116" y2="23" class="s-purple" stroke-width="1.5"/><polygon points="120,23 112,19 112,27" class="d-purple"/>
<rect x="120" y="10" width="56" height="26" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="140" y="28" text-anchor="middle" font-size="12" class="t-blue">700</text><line x1="160" y1="10" x2="160" y2="36" class="s-blue" stroke-width="1"/>
<text x="182" y="28" font-size="11" class="t-mute">NULL</text>
<text x="22" y="62" text-anchor="end" font-size="12" class="t-mute">1</text>
<rect x="30" y="43" width="50" height="26" rx="3" class="s-purple f-purple" stroke-width="1.5"/>
<circle cx="55" cy="56" r="3" class="d-purple"/>
<line x1="58" y1="56" x2="116" y2="56" class="s-purple" stroke-width="1.5"/><polygon points="120,56 112,52 112,60" class="d-purple"/>
<rect x="120" y="43" width="56" height="26" rx="3" class="s-amber f-amber" stroke-width="1.5"/><text x="140" y="61" text-anchor="middle" font-size="12" class="t-amber">92</text><line x1="160" y1="43" x2="160" y2="69" class="s-amber" stroke-width="1"/>
<line x1="168" y1="56" x2="236" y2="56" class="s-purple" stroke-width="1.5"/><polygon points="240,56 232,52 232,60" class="d-purple"/>
<rect x="240" y="43" width="56" height="26" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="260" y="61" text-anchor="middle" font-size="12" class="t-blue">85</text><line x1="280" y1="43" x2="280" y2="69" class="s-blue" stroke-width="1"/>
<line x1="288" y1="56" x2="356" y2="56" class="s-purple" stroke-width="1.5"/><polygon points="360,56 352,52 352,60" class="d-purple"/>
<rect x="360" y="43" width="56" height="26" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="380" y="61" text-anchor="middle" font-size="12" class="t-blue">50</text><line x1="400" y1="43" x2="400" y2="69" class="s-blue" stroke-width="1"/>
<text x="422" y="61" font-size="11" class="t-mute">NULL</text>
<text x="22" y="95" text-anchor="end" font-size="12" class="t-mute">2</text>
<rect x="30" y="76" width="50" height="26" rx="3" class="s-gray f-gray" stroke-width="1.5"/>
<text x="55" y="94" text-anchor="middle" font-size="11" class="t-mute">NULL</text>
<text x="22" y="128" text-anchor="end" font-size="12" class="t-mute">3</text>
<rect x="30" y="109" width="50" height="26" rx="3" class="s-purple f-purple" stroke-width="1.5"/>
<circle cx="55" cy="122" r="3" class="d-purple"/>
<line x1="58" y1="122" x2="116" y2="122" class="s-purple" stroke-width="1.5"/><polygon points="120,122 112,118 112,126" class="d-purple"/>
<rect x="120" y="109" width="56" height="26" rx="3" class="s-amber f-amber" stroke-width="1.5"/><text x="140" y="127" text-anchor="middle" font-size="12" class="t-amber">101</text><line x1="160" y1="109" x2="160" y2="135" class="s-amber" stroke-width="1"/>
<line x1="168" y1="122" x2="236" y2="122" class="s-purple" stroke-width="1.5"/><polygon points="240,122 232,118 232,126" class="d-purple"/>
<rect x="240" y="109" width="56" height="26" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="260" y="127" text-anchor="middle" font-size="12" class="t-blue">73</text><line x1="280" y1="109" x2="280" y2="135" class="s-blue" stroke-width="1"/>
<text x="302" y="127" font-size="11" class="t-mute">NULL</text>
<text x="22" y="161" text-anchor="end" font-size="12" class="t-mute">4</text>
<rect x="30" y="142" width="50" height="26" rx="3" class="s-gray f-gray" stroke-width="1.5"/>
<text x="55" y="160" text-anchor="middle" font-size="11" class="t-mute">NULL</text>
<text x="22" y="194" text-anchor="end" font-size="12" class="t-mute">5</text>
<rect x="30" y="175" width="50" height="26" rx="3" class="s-gray f-gray" stroke-width="1.5"/>
<text x="55" y="193" text-anchor="middle" font-size="11" class="t-mute">NULL</text>
<text x="22" y="227" text-anchor="end" font-size="12" class="t-mute">6</text>
<rect x="30" y="208" width="50" height="26" rx="3" class="s-purple f-purple" stroke-width="1.5"/>
<circle cx="55" cy="221" r="3" class="d-purple"/>
<line x1="58" y1="221" x2="116" y2="221" class="s-purple" stroke-width="1.5"/><polygon points="120,221 112,217 112,225" class="d-purple"/>
<rect x="120" y="208" width="56" height="26" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="140" y="226" text-anchor="middle" font-size="12" class="t-blue">76</text><line x1="160" y1="208" x2="160" y2="234" class="s-blue" stroke-width="1"/>
<text x="182" y="226" font-size="11" class="t-mute">NULL</text>
<text x="660" y="238" text-anchor="end" font-size="11" class="t-mute">amber = most recent key (inserted at the front); λ = 7/7 = 1</text>
</svg>
<p>Each slot holds only a pointer to the head of its list. A search hashes once and then walks one short list; it never looks at other slots.</p>

<h2>2. Open addressing (closed hashing)</h2>
<p>All keys live inside the array itself ($\lambda \le 1$). To insert $k$, examine the slots of its <b>probe sequence</b> $h(k, 0), h(k, 1), h(k, 2), \dots$ and store $k$ in the first empty one. To search, follow the same sequence until $k$ is found (success) or an empty slot is met (failure).</p>
<div class="box formula"><p class="t">Key formulas: probe sequences ($i = 0, 1, 2, \dots$)</p>
<ul>
<li><b>Linear probing:</b> $$h(k, i) = (h(k) + i) \bmod m$$ try the next slot, then the next...</li>
<li><b>Quadratic probing:</b> $$h(k, i) = (h(k) + i^2) \bmod m$$ offsets 0, 1, 4, 9, 16, ...</li>
<li><b>Double hashing:</b> $$h(k, i) = (h_1(k) + i \cdot h_2(k)) \bmod m$$ a second hash function sets the step size. $h_2(k)$ must never be 0 and should be coprime to $m$ (take $m$ prime). A common choice: $h_2(k) = R - (k \bmod R)$ with $R$ a prime smaller than $m$.</li>
</ul></div>

<h3>Picture it: where does key 58 go?</h3>
<svg class="fig" viewBox="0 0 680 260" role="img" aria-label="Probe sequences of key 58 in a size-10 table holding 89, 18, 49: linear 8, 9, 0, 1; quadratic 8, 9, 2; double hashing 8, 3">
<text x="8" y="47" font-size="12" class="t-red">linear</text>
<rect x="90" y="28" width="50" height="28" rx="3" class="s-blue f-blue" stroke-width="1.4"/><text x="115.0" y="47" text-anchor="middle" font-size="12" class="t-blue">49</text>
<text x="115.0" y="22" text-anchor="middle" font-size="10" class="t-mute">0</text>
<rect x="144" y="28" width="50" height="28" rx="3" class="s-red f-red" stroke-width="1.4"/><text x="169.0" y="47" text-anchor="middle" font-size="12" class="t-red">58</text>
<text x="169.0" y="22" text-anchor="middle" font-size="10" class="t-mute">1</text>
<rect x="198" y="28" width="50" height="28" rx="3" class="s-gray f-gray" stroke-width="1.4"/><text x="223.0" y="47" text-anchor="middle" font-size="12" class="t-gray"></text>
<text x="223.0" y="22" text-anchor="middle" font-size="10" class="t-mute">2</text>
<rect x="252" y="28" width="50" height="28" rx="3" class="s-gray f-gray" stroke-width="1.4"/><text x="277.0" y="47" text-anchor="middle" font-size="12" class="t-gray"></text>
<text x="277.0" y="22" text-anchor="middle" font-size="10" class="t-mute">3</text>
<rect x="306" y="28" width="50" height="28" rx="3" class="s-gray f-gray" stroke-width="1.4"/><text x="331.0" y="47" text-anchor="middle" font-size="12" class="t-gray"></text>
<text x="331.0" y="22" text-anchor="middle" font-size="10" class="t-mute">4</text>
<rect x="360" y="28" width="50" height="28" rx="3" class="s-gray f-gray" stroke-width="1.4"/><text x="385.0" y="47" text-anchor="middle" font-size="12" class="t-gray"></text>
<text x="385.0" y="22" text-anchor="middle" font-size="10" class="t-mute">5</text>
<rect x="414" y="28" width="50" height="28" rx="3" class="s-gray f-gray" stroke-width="1.4"/><text x="439.0" y="47" text-anchor="middle" font-size="12" class="t-gray"></text>
<text x="439.0" y="22" text-anchor="middle" font-size="10" class="t-mute">6</text>
<rect x="468" y="28" width="50" height="28" rx="3" class="s-gray f-gray" stroke-width="1.4"/><text x="493.0" y="47" text-anchor="middle" font-size="12" class="t-gray"></text>
<text x="493.0" y="22" text-anchor="middle" font-size="10" class="t-mute">7</text>
<rect x="522" y="28" width="50" height="28" rx="3" class="s-blue f-blue" stroke-width="1.4"/><text x="547.0" y="47" text-anchor="middle" font-size="12" class="t-blue">18</text>
<text x="547.0" y="22" text-anchor="middle" font-size="10" class="t-mute">8</text>
<rect x="576" y="28" width="50" height="28" rx="3" class="s-blue f-blue" stroke-width="1.4"/><text x="601.0" y="47" text-anchor="middle" font-size="12" class="t-blue">89</text>
<text x="601.0" y="22" text-anchor="middle" font-size="10" class="t-mute">9</text>
<path d="M547.0,58 Q574.0,90 601.0,58" fill="none" class="s-red" stroke-width="1.6"/>
<path d="M601.0,58 Q358.0,90 115.0,58" fill="none" class="s-red" stroke-width="1.6"/>
<path d="M115.0,58 Q142.0,90 169.0,58" fill="none" class="s-red" stroke-width="1.6"/>
<text x="670" y="47" text-anchor="end" font-size="11" class="t-red">4 probes</text>
<text x="8" y="125" font-size="12" class="t-amber">quadratic</text>
<rect x="90" y="106" width="50" height="28" rx="3" class="s-blue f-blue" stroke-width="1.4"/><text x="115.0" y="125" text-anchor="middle" font-size="12" class="t-blue">49</text>
<rect x="144" y="106" width="50" height="28" rx="3" class="s-gray f-gray" stroke-width="1.4"/><text x="169.0" y="125" text-anchor="middle" font-size="12" class="t-gray"></text>
<rect x="198" y="106" width="50" height="28" rx="3" class="s-amber f-amber" stroke-width="1.4"/><text x="223.0" y="125" text-anchor="middle" font-size="12" class="t-amber">58</text>
<rect x="252" y="106" width="50" height="28" rx="3" class="s-gray f-gray" stroke-width="1.4"/><text x="277.0" y="125" text-anchor="middle" font-size="12" class="t-gray"></text>
<rect x="306" y="106" width="50" height="28" rx="3" class="s-gray f-gray" stroke-width="1.4"/><text x="331.0" y="125" text-anchor="middle" font-size="12" class="t-gray"></text>
<rect x="360" y="106" width="50" height="28" rx="3" class="s-gray f-gray" stroke-width="1.4"/><text x="385.0" y="125" text-anchor="middle" font-size="12" class="t-gray"></text>
<rect x="414" y="106" width="50" height="28" rx="3" class="s-gray f-gray" stroke-width="1.4"/><text x="439.0" y="125" text-anchor="middle" font-size="12" class="t-gray"></text>
<rect x="468" y="106" width="50" height="28" rx="3" class="s-gray f-gray" stroke-width="1.4"/><text x="493.0" y="125" text-anchor="middle" font-size="12" class="t-gray"></text>
<rect x="522" y="106" width="50" height="28" rx="3" class="s-blue f-blue" stroke-width="1.4"/><text x="547.0" y="125" text-anchor="middle" font-size="12" class="t-blue">18</text>
<rect x="576" y="106" width="50" height="28" rx="3" class="s-blue f-blue" stroke-width="1.4"/><text x="601.0" y="125" text-anchor="middle" font-size="12" class="t-blue">89</text>
<path d="M547.0,136 Q574.0,168 601.0,136" fill="none" class="s-amber" stroke-width="1.6"/>
<path d="M601.0,136 Q412.0,168 223.0,136" fill="none" class="s-amber" stroke-width="1.6"/>
<text x="670" y="125" text-anchor="end" font-size="11" class="t-amber">3 probes</text>
<text x="8" y="203" font-size="12" class="t-green">double</text>
<rect x="90" y="184" width="50" height="28" rx="3" class="s-gray f-gray" stroke-width="1.4"/><text x="115.0" y="203" text-anchor="middle" font-size="12" class="t-gray"></text>
<rect x="144" y="184" width="50" height="28" rx="3" class="s-gray f-gray" stroke-width="1.4"/><text x="169.0" y="203" text-anchor="middle" font-size="12" class="t-gray"></text>
<rect x="198" y="184" width="50" height="28" rx="3" class="s-gray f-gray" stroke-width="1.4"/><text x="223.0" y="203" text-anchor="middle" font-size="12" class="t-gray"></text>
<rect x="252" y="184" width="50" height="28" rx="3" class="s-green f-green" stroke-width="1.4"/><text x="277.0" y="203" text-anchor="middle" font-size="12" class="t-green">58</text>
<rect x="306" y="184" width="50" height="28" rx="3" class="s-gray f-gray" stroke-width="1.4"/><text x="331.0" y="203" text-anchor="middle" font-size="12" class="t-gray"></text>
<rect x="360" y="184" width="50" height="28" rx="3" class="s-gray f-gray" stroke-width="1.4"/><text x="385.0" y="203" text-anchor="middle" font-size="12" class="t-gray"></text>
<rect x="414" y="184" width="50" height="28" rx="3" class="s-blue f-blue" stroke-width="1.4"/><text x="439.0" y="203" text-anchor="middle" font-size="12" class="t-blue">49</text>
<rect x="468" y="184" width="50" height="28" rx="3" class="s-gray f-gray" stroke-width="1.4"/><text x="493.0" y="203" text-anchor="middle" font-size="12" class="t-gray"></text>
<rect x="522" y="184" width="50" height="28" rx="3" class="s-blue f-blue" stroke-width="1.4"/><text x="547.0" y="203" text-anchor="middle" font-size="12" class="t-blue">18</text>
<rect x="576" y="184" width="50" height="28" rx="3" class="s-blue f-blue" stroke-width="1.4"/><text x="601.0" y="203" text-anchor="middle" font-size="12" class="t-blue">89</text>
<path d="M547.0,214 Q412.0,246 277.0,214" fill="none" class="s-green" stroke-width="1.6"/>
<text x="670" y="203" text-anchor="end" font-size="11" class="t-green">2 probes</text>
</svg>
<p>The table already holds 89 (slot 9), 18 (slot 8) and 49 (slot 0 for linear and quadratic, slot 6 for double hashing, as in worked example 1). Linear probing walks through the whole run 8, 9, 0; quadratic probing jumps over it; double hashing uses its own step 5 and lands at once.</p>

<h3>Clustering</h3>
<ul>
<li><b>Primary clustering</b> (linear probing): occupied slots form long runs. Any key that hashes anywhere into a run must walk to its end and then makes the run longer, so runs grow faster and faster.</li>
<li><b>Secondary clustering</b> (quadratic probing): keys with the <b>same home address</b> follow exactly the same probe sequence, so they compete with each other. Keys with different home addresses separate quickly, so the long runs of linear probing disappear.</li>
<li><b>Double hashing</b> avoids both: two keys with the same $h_1$ usually have different $h_2$, so different sequences.</li>
</ul>
<div class="box tip"><p class="t">Key fact: when does quadratic probing find a slot?</p>
<p>If $m$ is <b>prime</b> and the table is <b>at most half full</b> ($\lambda \le 0.5$), quadratic probing always finds an empty slot (the first $\lceil m/2 \rceil$ probes are all different). Beyond half full it can fail even though empty slots exist (worked example 4).</p></div>

<h2>3. Linear, quadratic and double hashing in C</h2>
<pre><code>#include &lt;stdio.h&gt;
#define M 10
#define EMPTY -1

int table[M];

int h1(int k) { return k % M; }
int h2(int k) { return 7 - k % 7; }          /* second hash: never 0 */

/* method: 1 = linear, 2 = quadratic, 3 = double hashing */
int insert(int key, int method) {
    int i, pos;
    for (i = 0; i &lt; M; i++) {
        if (method == 1)      pos = (h1(key) + i) % M;
        else if (method == 2) pos = (h1(key) + i * i) % M;
        else                  pos = (h1(key) + i * h2(key)) % M;
        if (table[pos] == EMPTY) {
            table[pos] = key;
            return i + 1;                    /* number of probes */
        }
    }
    return -1;                               /* no free slot found */
}

int main(void) {
    int keys[] = {89, 18, 49, 58, 69}, method, i, p;
    char *name[] = {"", "linear probing", "quadratic probing", "double hashing"};
    for (method = 1; method &lt;= 3; method++) {
        for (i = 0; i &lt; M; i++) table[i] = EMPTY;
        printf("%s\n", name[method]);
        for (i = 0; i &lt; 5; i++) {
            p = insert(keys[i], method);
            printf("  insert %d: %d probe(s)\n", keys[i], p);
        }
        printf("  table:");
        for (i = 0; i &lt; M; i++)
            if (table[i] == EMPTY) printf(" -"); else printf(" %d", table[i]);
        printf("\n");
    }
    return 0;
}</code></pre>
<p>Output:</p>
<pre><code>linear probing
  insert 89: 1 probe(s)
  insert 18: 1 probe(s)
  insert 49: 2 probe(s)
  insert 58: 4 probe(s)
  insert 69: 4 probe(s)
  table: 49 58 69 - - - - - 18 89
quadratic probing
  insert 89: 1 probe(s)
  insert 18: 1 probe(s)
  insert 49: 2 probe(s)
  insert 58: 3 probe(s)
  insert 69: 3 probe(s)
  table: 49 - 58 69 - - - - 18 89
double hashing
  insert 89: 1 probe(s)
  insert 18: 1 probe(s)
  insert 49: 2 probe(s)
  insert 58: 2 probe(s)
  insert 69: 2 probe(s)
  table: 69 - - 58 - - 49 - 18 89</code></pre>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Insert 89, 18, 49, 58, 69 into a table of size 10 with $h(k) = k \bmod 10$ using (a) linear probing (b) quadratic probing (c) double hashing with $h_2(k) = 7 - (k \bmod 7)$. Show the probe sequence of every key.</p>
<p class="sol">Solution</p>
<ol><li>89 → 9 and 18 → 8 have no collision in every method.</li>
<li>(a) Linear. 49: home 9 (full), 0: stored at 0. 58: home 8, then 9, 0 (full), 1: stored at 1. 69: home 9, then 0, 1, 2: stored at 2.</li>
<li>(b) Quadratic. 49: 9, then 9 + 1 = 10 → 0: stored at 0. 58: 8, 8 + 1 = 9, 8 + 4 = 12 → 2: stored at 2. 69: 9, 9 + 1 → 0, 9 + 4 = 13 → 3: stored at 3.</li>
<li>(c) Double. 49: $h_2 = 7 - (49 \bmod 7) = 7 - 0 = 7$. Probes 9, then $9 + 7 = 16 \to 6$: stored at 6. 58: $h_2 = 7 - 2 = 5$. Probes 8, $8 + 5 = 13 \to 3$: stored at 3. 69: $h_2 = 7 - 6 = 1$. Probes 9, $9 + 1 \to 0$: stored at 0.</li></ol>
<div class="tw"><table><tr><th>Slot</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th></tr>
<tr><th>Linear</th><td>49</td><td>58</td><td>69</td><td></td><td></td><td></td><td></td><td></td><td>18</td><td>89</td></tr>
<tr><th>Quadratic</th><td>49</td><td></td><td>58</td><td>69</td><td></td><td></td><td></td><td></td><td>18</td><td>89</td></tr>
<tr><th>Double</th><td>69</td><td></td><td></td><td>58</td><td></td><td></td><td>49</td><td></td><td>18</td><td>89</td></tr></table></div>
<p class="ans">Answer: as in the table. Total probes: linear 1+1+2+4+4 = 12, quadratic 1+1+2+3+3 = 10, double 1+1+2+2+2 = 8 (the same counts the program printed).</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Insert 50, 700, 76, 85, 92, 73, 101 into a table of size 7 with $h(k) = k \bmod 7$ using separate chaining. Find the load factor and the number of comparisons to search for 85 and for 64.</p>
<p class="sol">Solution</p>
<ol><li>Hash values: 50 → 1, 700 → 0, 76 → 6, 85 → 1, 92 → 1, 73 → 3, 101 → 3.</li>
<li>Chains in arrival order (insert at end): 0: 700. 1: 50 → 85 → 92. 3: 73 → 101. 6: 76. Others empty. (Inserting at the front, as the program does, gives 92 → 85 → 50 and 101 → 73; both are accepted.)</li>
<li>$\lambda = 7/7 = 1$.</li>
<li>Search 85: go to chain 1 (front insertion: 92, 85): 2 comparisons. With end insertion: 50, 85: also 2.</li>
<li>Search 64: $64 \bmod 7 = 1$; compare with all 3 keys of chain 1 and reach NULL: not found after 3 comparisons.</li></ol>
<p class="ans">Answer: chains as above; $\lambda = 1$; 85 found in 2 comparisons; 64 not found after 3.</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Insert 72, 27, 36, 24, 63, 81, 92, 101 into a table of size 10, $h(k) = k \bmod 10$, with linear probing. Count the probes for each key and comment on clustering.</p>
<p class="sol">Solution</p>
<ol><li>72 → 2, 27 → 7, 36 → 6, 24 → 4, 63 → 3, 81 → 1: each 1 probe. Slots 1, 2, 3, 4 and 6, 7 are now full.</li>
<li>92: home 2, then 3, 4 (full), 5: stored at 5 after 4 probes. This joins the two runs into one long run 1 to 7.</li>
<li>101: home 1, then 2, 3, 4, 5, 6, 7 (all full), 8: stored at 8 after <b>8 probes</b>.</li></ol>
<div class="tw"><table><tr><th>Slot</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th></tr>
<tr><th>Key</th><td></td><td>81</td><td>72</td><td>63</td><td>24</td><td>92</td><td>36</td><td>27</td><td>101</td><td></td></tr></table></div>
<p class="ans">Answer: 101 needs 8 probes in a table that is only 80% full: primary clustering. With quadratic probing 101 would go 1, 2, 5 (3 probes) and with double hashing ($h_2 = 7 - k \bmod 7 = 4$) 1, 5 (2 probes); try it in the simulator below.</p></div>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">Table size 11, $h(k) = k \bmod 11$, quadratic probing. Insert 31, 19, 42, 53, 64, 25, 75, then 86. What happens to 86?</p>
<p class="sol">Solution</p>
<ol><li>31 → 9. 19 → 8. 42: 9 full, 9 + 1 = 10: stored at 10. 53: 9, 10, 9 + 4 = 13 → 2: stored at 2. 64: 9, 10, 2, 9 + 9 = 18 → 7: stored at 7. 25 → 3. 75: 9, 10, 2, 7, 9 + 16 = 25 → 3 (full), 9 + 25 = 34 → 1: stored at 1.</li>
<li>Now 7 of 11 slots are full ($\lambda = 0.64 &gt; 0.5$); slots 0, 4, 5, 6 are empty.</li>
<li>86 → 9. Offsets $i^2 \bmod 11$ for $i = 0, 1, \dots, 10$ are 0, 1, 4, 9, 5, 3, 3, 5, 9, 4, 1, so the probes are 9, 10, 2, 7, 3, 1, 1, 3, 7, 2, 10: only 6 different slots, all full.</li></ol>
<p class="ans">Answer: 86 cannot be inserted although 4 slots are empty. Quadratic probing reaches only $(m + 1)/2 = 6$ distinct slots, which is why the table must be kept at most half full (or rehashed, lesson m3-14).</p></div>

<div class="wex"><p class="lab">Worked example 5</p>
<p class="q">Insert 14, 17, 25, 37, 34, 16, 26 into a table of size 11, $h(k) = k \bmod 11$, using (a) linear probing (b) quadratic probing (c) double hashing with $h_2(k) = 7 - (k \bmod 7)$. Give the final tables and the total number of probes.</p>
<p class="sol">Solution</p>
<ol><li>Home addresses: 14 → 3, 17 → 6, 25 → 3, 37 → 4, 34 → 1, 16 → 5, 26 → 4.</li>
<li>(a) Linear. 25: 3, 4: stored at 4. 37: 4, 5: stored at 5. 16: 5, 6, 7: stored at 7. 26: 4, 5, 6, 7, 8: stored at 8 (5 probes).</li>
<li>(b) Quadratic. 25: 3, 3 + 1 = 4. 37: 4, 5. 16: 5, 6, 5 + 4 = 9: stored at 9. 26: 4, 5, 4 + 4 = 8: stored at 8.</li>
<li>(c) Double. 25: $h_2 = 7 - 4 = 3$; probes 3, 6, 9: stored at 9. 37 → 4 and 16 → 5 at once. 26: $h_2 = 7 - 5 = 2$; probes 4, 6, 8: stored at 8.</li></ol>
<div class="tw"><table><tr><th>Slot</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th><th>Probes</th></tr>
<tr><th>Linear</th><td></td><td>34</td><td></td><td>14</td><td>25</td><td>37</td><td>17</td><td>16</td><td>26</td><td></td><td></td><td class="r">15</td></tr>
<tr><th>Quadratic</th><td></td><td>34</td><td></td><td>14</td><td>25</td><td>37</td><td>17</td><td></td><td>26</td><td>16</td><td></td><td class="y">13</td></tr>
<tr><th>Double</th><td></td><td>34</td><td></td><td>14</td><td>37</td><td>16</td><td>17</td><td></td><td>26</td><td>25</td><td></td><td class="g">11</td></tr></table></div>
<p class="ans">Answer: totals 1+1+2+2+1+3+5 = 15 (linear), 1+1+2+2+1+3+3 = 13 (quadratic), 1+1+3+1+1+1+3 = 11 (double). Checked by running the three schemes in python3; the simulator below gives the same tables with m = 11.</p></div>

<div class="wex"><p class="lab">Worked example 6</p>
<p class="q">A table is 80% full ($\lambda = 0.8$). Estimate the expected probes for a successful and an unsuccessful search with linear probing, double hashing and separate chaining.</p>
<p class="sol">Solution</p>
<ol><li>Linear: successful $\frac12\left(1 + \frac{1}{0.2}\right) = 3$; unsuccessful $\frac12\left(1 + \frac{1}{0.04}\right) = 13$.</li>
<li>Double hashing: successful $\frac{1}{0.8}\ln 5 = 1.25 \times 1.609 = 2.01$; unsuccessful $\frac{1}{0.2} = 5$.</li>
<li>Chaining: successful $1 + 0.4 = 1.4$ nodes; unsuccessful $\lambda = 0.8$ nodes.</li></ol>
<p class="ans">Answer: 3 / 13 (linear), 2.01 / 5 (double), 1.4 / 0.8 (chaining). Going from 50% to 80% full multiplies the cost of a failed linear search by more than 5 (2.5 → 13).</p></div>

<div class="reveal"><button type="button" class="btn">Try it first: why must h2(k) never be 0?</button><div hidden>
<p>The probe sequence is $h_1(k), h_1(k) + h_2(k), h_1(k) + 2h_2(k), \dots$. If $h_2(k) = 0$ every probe is the home slot: when it is full, the insertion loops forever (or fails after $m$ tries) although the table may be almost empty. With $h_2(k) = k \bmod 7$, the key 49 would have step 0. The form $R - (k \bmod R)$ is always between 1 and $R$, and with $m$ prime every step $1 \le h_2 \lt m$ is coprime to $m$, so all $m$ slots are visited.</p>
</div></div>

<div class="tool"><p class="tt">Hash table simulator <span>h(k) = k mod m; choose a method, type keys separated by commas, then Insert next or Insert all</span></p>
<div class="row"><label>m <input data-x="m" type="number" value="10" min="2" max="40" style="width:70px"></label> <label>Method <select data-x="md"><option value="lin">Linear probing</option><option value="quad">Quadratic probing</option><option value="dbl">Double hashing</option><option value="ch">Separate chaining</option></select></label> <label>R for h2 = R − (k mod R) <input data-x="r" type="number" value="7" min="2" style="width:60px"></label></div>
<div class="row"><label>Keys <input data-x="keys" type="text" value="89, 18, 49, 58, 69" style="width:260px"></label></div>
<div class="row"><button class="btn" data-x="one">Insert next</button><button class="btn" data-x="all">Insert all</button><button class="btn" data-x="rs">Reset</button></div>
<div class="out" data-x="tab"></div>
<div class="out" data-x="log"></div>
</div>

<h2>4. Searching and deleting with open addressing</h2>
<p><b>Search:</b> follow the probe sequence of $k$; stop with success at $k$, with failure at an empty slot (or after $m$ probes).</p>
<p><b>Deletion problem:</b> in worked example 1 (linear), delete 89 from slot 9 by emptying it. A search for 49 starts at 9, finds it empty and wrongly reports "not found", although 49 is in slot 0. So use <b>lazy deletion</b>: mark the slot DELETED (a tombstone). Searches skip over DELETED slots; insertions may reuse them. Too many tombstones slow searches down; rehashing removes them.</p>

<h3>Step through: lazy deletion on the linear table of worked example 1</h3>
<div class="steps">
<div class="st"><b>Start:</b> slots 0 to 9 hold 49 58 69 _ _ _ _ _ 18 89 (linear probing, $m = 10$).</div>
<div class="st"><b>Delete 89:</b> its search ends at slot 9; mark it D (DELETED) instead of emptying it: 49 58 69 _ _ _ _ _ 18 D.</div>
<div class="st"><b>Search 49:</b> home 9 is D, so <i>keep going</i>; slot 0 holds 49. Found after 2 probes. (Had slot 9 been emptied, the search would have stopped there and missed 49.)</div>
<div class="st"><b>Search 39:</b> home 9 (D), 0 (49), 1 (58), 2 (69), 3 (empty): stop. Not found after 5 probes. Only a truly empty slot ends a search.</div>
<div class="st"><b>Insert 39:</b> after the failed search, reuse the <i>first</i> D slot met on the way, slot 9: 49 58 69 _ _ _ _ _ 18 39. The program below prints exactly these lines.</div>
</div>
<pre><code>#include &lt;stdio.h&gt;
#define M 10
#define EMPTY  -1
#define DELETED -2
int T[M];

/* linear probing search: returns slot or -1; *p = probes used */
int search(int k, int *p) {
    int h = k % M;
    for (int i = 0; i &lt; M; i++) {
        int s = (h + i) % M;
        *p = i + 1;
        if (T[s] == EMPTY) return -1;      /* a real hole ends the search */
        if (T[s] == k) return s;           /* DELETED is skipped */
    }
    return -1;
}
int insert(int k) {
    int p, first = -1, h = k % M;
    if (search(k, &amp;p) &gt;= 0) return -1;     /* already present */
    for (int i = 0; i &lt; M; i++) {
        int s = (h + i) % M;
        if (T[s] == DELETED &amp;&amp; first &lt; 0) first = s;
        if (T[s] == EMPTY) { if (first &lt; 0) first = s; break; }
    }
    if (first &gt;= 0) T[first] = k;
    return first;
}
void del(int k) { int p, s = search(k, &amp;p); if (s &gt;= 0) T[s] = DELETED; }
void show(void) {
    for (int i = 0; i &lt; M; i++)
        if (T[i] == EMPTY) printf(" _"); else if (T[i] == DELETED) printf(" D");
        else printf(" %d", T[i]);
    printf("\n");
}
int main(void) {
    int a[] = {89, 18, 49, 58, 69}, p, s;
    for (int i = 0; i &lt; M; i++) T[i] = EMPTY;
    for (int i = 0; i &lt; 5; i++) insert(a[i]);
    show();
    del(89); show();
    s = search(49, &amp;p); printf("search 49: slot %d, %d probes\n", s, p);
    s = search(39, &amp;p); printf("search 39: slot %d, %d probes\n", s, p);
    printf("insert 39 -&gt; slot %d\n", insert(39)); show();
    return 0;
}</code></pre>
<pre><code>Output:
 49 58 69 _ _ _ _ _ 18 89
 49 58 69 _ _ _ _ _ 18 D
search 49: slot 0, 2 probes
search 39: slot -1, 5 probes
insert 39 -&gt; slot 9
 49 58 69 _ _ _ _ _ 18 39</code></pre>
<div class="box tip"><p class="t">Exam tip: say which slots a search must pass</p>
<p>In a probing answer, list every slot examined with its content (e.g. "9 (D), 0 (49)"). The examiner marks the probe sequence, not just the final slot. Count the home slot as probe 1.</p></div>

<h2>5. How full can the table get?</h2>
<p>Expected number of probes (Knuth), for a uniform hash function:</p>
<div class="tw"><table>
<tr><th class="l">Method</th><th class="l">Successful search</th><th class="l">Unsuccessful search / insert</th><th>$\lambda = 0.5$</th><th>$\lambda = 0.75$</th><th>$\lambda = 0.9$</th></tr>
<tr><td class="l">Linear probing</td><td class="l">$\frac12\left(1 + \frac{1}{1-\lambda}\right)$</td><td class="l">$\frac12\left(1 + \frac{1}{(1-\lambda)^2}\right)$</td><td>1.5 / 2.5</td><td>2.5 / 8.5</td><td>5.5 / 50.5</td></tr>
<tr><td class="l">Double hashing (≈ uniform)</td><td class="l">$\frac{1}{\lambda}\ln\frac{1}{1-\lambda}$</td><td class="l">$\frac{1}{1-\lambda}$</td><td>1.39 / 2</td><td>1.85 / 4</td><td>2.56 / 10</td></tr>
<tr><td class="l">Separate chaining (nodes examined)</td><td class="l">$1 + \frac{\lambda}{2}$</td><td class="l">$\lambda$</td><td>1.25 / 0.5</td><td>1.38 / 0.75</td><td>1.45 / 0.9</td></tr>
</table></div>
<p>Rule of thumb: keep $\lambda \le 0.5$ for quadratic probing, below about 0.7 for linear probing and double hashing; chaining tolerates $\lambda$ around 1 or more.</p>

<div class="tw"><table>
<tr><th class="l"></th><th class="l">Separate chaining</th><th class="l">Open addressing</th></tr>
<tr><td class="l">Where keys live</td><td class="l">linked lists outside the table</td><td class="l">inside the table</td></tr>
<tr><td class="l">Load factor</td><td class="l">can exceed 1</td><td class="l">at most 1 (keep well below)</td></tr>
<tr><td class="l">Deletion</td><td class="l">simple</td><td class="l">needs tombstones</td></tr>
<tr><td class="l">Extra memory</td><td class="l">a pointer per key</td><td class="l">none, but empty slots must be kept</td></tr>
<tr><td class="l">Clustering</td><td class="l">none</td><td class="l">primary (linear), secondary (quadratic)</td></tr>
<tr><td class="l">Cache behaviour</td><td class="l">poor (pointer chasing)</td><td class="l">good, especially linear probing</td></tr>
</table></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Quadratic probing from the previous probe ($+1, +4, +9$ added cumulatively). The offsets $i^2$ are always added to the <b>home address</b>: 9, 9+1, 9+4, 9+9, ...</li>
<li>Forgetting the mod $m$ wrap-around: from slot 9 in a 10-slot table the next linear probe is 0, not 10.</li>
<li>Using an $h_2$ that can be 0 (e.g. $h_2(k) = k \bmod 7$): the probe never moves. Use $R - (k \bmod R)$.</li>
<li>Double hashing with $m$ not prime: if $h_2(k)$ shares a factor with $m$, only some slots are visited (see exam question 1, key 1989).</li>
<li>Emptying a slot on deletion in open addressing. Mark it DELETED.</li>
<li>Counting probes wrongly: the first look at the home slot is probe 1.</li>
</ul></div>
<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Separate chaining</div><div class="bk">Each slot points to a linked list of its synonyms; $\lambda$ may exceed 1</div></div>
<div class="flip"><div class="fr">Linear, quadratic, double probe formulas</div><div class="bk">$(h + i)$, $(h + i^2)$, $(h_1 + i\,h_2)$, all mod $m$</div></div>
<div class="flip"><div class="fr">Primary vs secondary clustering</div><div class="bk">Primary: long runs (linear). Secondary: same home → same sequence (quadratic)</div></div>
<div class="flip"><div class="fr">Quadratic probing guarantee</div><div class="bk">$m$ prime and $\lambda \le 0.5$ → an empty slot is always found</div></div>
<div class="flip"><div class="fr">Safe second hash</div><div class="bk">$h_2(k) = R - (k \bmod R)$, $R$ prime $\lt m$; never 0</div></div>
<div class="flip"><div class="fr">Why lazy deletion?</div><div class="bk">An emptied slot would end searches early; a DELETED marker is skipped by search and reused by insert</div></div>
<div class="flip"><div class="fr">Linear probing at λ = 0.8</div><div class="bk">3 probes successful, 13 unsuccessful</div></div>
<div class="flip"><div class="fr">Double hashing unsuccessful search</div><div class="bk">$\frac{1}{1-\lambda}$: 2 at λ = 0.5, 10 at λ = 0.9</div></div>
</div>`,
  quiz: [
    {q: "Table size 10, h(k) = k mod 10, linear probing; slots 3, 4, 5 are full. Key 43 goes to slot:", o: ["3", "6", "7", "4"], a: 1, w: "Home 3 is full, then 4, 5 full, 6 is empty."},
    {q: "With quadratic probing, the probe sequence for a key with home address 5 in a table of size 11 is:", o: ["5, 6, 7, 8", "5, 6, 9, 3, 10", "5, 6, 8, 11", "5, 4, 1, 7"], a: 1, w: "5 + 0, 5 + 1, 5 + 4, 5 + 9 = 14 → 3, 5 + 16 = 21 → 10."},
    {q: "Primary clustering is a problem of:", o: ["separate chaining", "linear probing", "double hashing", "extendible hashing"], a: 1, w: "Linear probing builds long runs of occupied slots that keep growing."},
    {q: "In double hashing, h2(k) must:", o: ["be 0 for some keys", "never be 0 (and should be coprime with m)", "equal h1(k)", "be larger than m"], a: 1, w: "A step of 0 would probe the same slot forever; a step sharing a factor with m skips slots."},
    {q: "Why is lazy deletion (a DELETED marker) needed in open addressing?", o: ["to save memory", "an emptied slot could cut a probe sequence, so later searches would stop early", "to speed up insertion", "because keys cannot be overwritten"], a: 1, w: "A search stops at an empty slot; a key placed after the deleted one would be reported missing."},
    {q: "Quadratic probing is guaranteed to find an empty slot if:", o: ["m is even", "m is prime and λ ≤ 0.5", "λ < 1", "keys are distinct"], a: 1, w: "With m prime the first ceil(m/2) probe positions are distinct, so a half-empty table always has one of them free."},
    {q: "Which scheme can have a load factor greater than 1?", o: ["Linear probing", "Quadratic probing", "Double hashing", "Separate chaining"], a: 3, w: "Chains can hold any number of keys; open addressing stores at most m keys."},
    {q: "Keys 49 and 58 in a size-10 table with double hashing h2(k) = 7 - (k mod 7): their step sizes are:", o: ["7 and 5", "0 and 2", "7 and 2", "6 and 5"], a: 0, w: "49 mod 7 = 0 so h2 = 7; 58 mod 7 = 2 so h2 = 5."},
    {q: "m = 11, h(k) = k mod 11, linear probing. After 14, 17, 25, 37, 34, 16 are inserted, key 26 is stored in slot:", o: ["8", "4", "7", "9"], a: 0, w: "Slots 4, 5, 6, 7 are full (25, 37, 17, 16), so 26 probes 4, 5, 6, 7, 8. Slot 4 is only its home; 7 holds 16; 9 is where quadratic probing puts 16."},
    {q: "Same keys with double hashing, h2(k) = 7 - (k mod 7). Key 25 (home 3, slot 3 full, slot 6 full) goes to slot:", o: ["9", "4", "6", "10"], a: 0, w: "h2(25) = 7 - 4 = 3, so the probes are 3, 6, 9. Slot 4 is the linear-probing answer; 6 is already full."},
    {q: "Linear table 49 58 69 _ _ _ _ _ 18 89; 89 is deleted with a DELETED marker. A search for 49 takes:", o: ["2 probes and succeeds", "1 probe and fails", "5 probes and fails", "10 probes"], a: 0, w: "Slot 9 is DELETED, so the search continues to slot 0 and finds 49. If the slot had simply been emptied, the search would stop after 1 probe and wrongly fail."},
    {q: "In the same table (89 deleted), a search for 39 stops at:", o: ["slot 3, after 5 probes", "slot 9, after 1 probe", "slot 0, after 2 probes", "never; it loops"], a: 0, w: "Probes 9 (D), 0, 1, 2 (full), 3 (empty). Only a truly empty slot ends a failed search."},
    {q: "Expected probes for an unsuccessful search with linear probing at λ = 0.8:", o: ["13", "3", "5", "2.5"], a: 0, w: "½(1 + 1/(1 - 0.8)²) = ½(1 + 25) = 13. 3 is the successful-search value; 5 is double hashing."},
    {q: "Separate chaining stores 7 keys in a table of 7 slots: 3 keys in slot 1, 2 in slot 3, 1 in slots 0 and 6. A failed search for a key hashing to slot 1 examines:", o: ["3 nodes", "1 node", "7 nodes", "0 nodes"], a: 0, w: "Only chain 1 is searched, and all 3 of its nodes are compared before NULL. Other chains are never touched."},
    {q: "Why is h2(k) = k mod 7 a bad second hash function for double hashing?", o: ["It is 0 for multiples of 7, so the probe never moves", "It is too slow to compute", "It is always larger than m", "It causes primary clustering only"], a: 0, w: "For k = 49, 56, ... the step size is 0 and every probe returns to the home slot. 7 - (k mod 7) lies in 1..7 instead."},
    {q: "Which open-addressing method suffers from secondary clustering but not primary clustering?", o: ["Quadratic probing", "Linear probing", "Double hashing", "Separate chaining"], a: 0, w: "Quadratic probing breaks up long runs but keys with the same home address still share one probe sequence. Linear has both problems; double hashing has neither; chaining is not open addressing."}
  ],
  exam: [
    {q: "Given the keys 4371, 1323, 6173, 4199, 4344, 9679, 1989 and h(x) = x mod 10, show the resulting table of size 10 using (a) separate chaining (b) linear probing (c) quadratic probing (d) double hashing with h2(x) = 7 − (x mod 7). (10 marks)", m: 10, ans: String.raw`<p>Home addresses: 4371 → 1, 1323 → 3, 6173 → 3, 4199 → 9, 4344 → 4, 9679 → 9, 1989 → 9.</p>
<p><b>(a) Chaining:</b> 1: 4371. 3: 1323 → 6173. 4: 4344. 9: 4199 → 9679 → 1989. Others empty.</p>
<p><b>(b) Linear:</b> 6173: 3 → 4 (placed at 4). 4344: 4 full → 5. 9679: 9 → 0. 1989: 9, 0, 1 full → 2.</p>
<p><b>(c) Quadratic:</b> 6173: 3, 3+1 = 4. 4344: 4, 4+1 = 5. 9679: 9, 9+1 → 0. 1989: 9, 0, 9+4 = 13 → 3 (full), 9+9 = 18 → 8.</p>
<p><b>(d) Double:</b> 6173: $h_2 = 7 - 6173 \bmod 7 = 7 - 6 = 1$: 3, 4. 4344: $h_2 = 7 - 4 = 3$: 4 (full), 7. 9679: $h_2 = 7 - 5 = 2$: 9, 1, 3 (full), 5. 1989: $h_2 = 7 - 1 = 6$: probes 9, 5, 1, 7, 3, 9, 5, ... all full and repeating, so <b>1989 cannot be inserted</b>: since $\gcd(6, 10) = 2$ only 5 of the 10 slots are ever probed (the table size should be prime).</p>
<div class="tw"><table><tr><th>Slot</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th></tr>
<tr><th>(b)</th><td>9679</td><td>4371</td><td>1989</td><td>1323</td><td>6173</td><td>4344</td><td></td><td></td><td></td><td>4199</td></tr>
<tr><th>(c)</th><td>9679</td><td>4371</td><td></td><td>1323</td><td>6173</td><td>4344</td><td></td><td></td><td>1989</td><td>4199</td></tr>
<tr><th>(d)</th><td></td><td>4371</td><td></td><td>1323</td><td>6173</td><td>9679</td><td></td><td>4344</td><td></td><td>4199</td></tr></table></div>`},
    {q: "Insert the keys 10, 22, 31, 4, 15, 28, 17, 88, 59 into a hash table of length 11 using open addressing with h(k) = k mod 11. Show the final table for (a) linear probing (b) quadratic probing (c) double hashing with h2(k) = 1 + (k mod 10). Give the number of probes for 59 in each case. (10 marks)", m: 10, ans: "<p>Home addresses: 10 → 10, 22 → 0, 31 → 9, 4 → 4, 15 → 4, 28 → 6, 17 → 6, 88 → 0, 59 → 4.</p>\n<p><b>(a) Linear:</b> 15: 4, 5. 17: 6, 7. 88: 0, 1. 59: 4, 5, 6, 7, 8 (5 probes).</p>\n<p><b>(b) Quadratic:</b> 15: 4, 5. 17: 6, 7. 88: 0, 1. 59: 4, 5, 4 + 4 = 8 (3 probes).</p>\n<p><b>(c) Double:</b> 15: $h_2 = 6$: 4, 10 (full), 16 mod 11 = 5. 17: $h_2 = 8$: 6, 14 mod 11 = 3. 88: $h_2 = 9$: 0, 9 (full), 18 mod 11 = 7. 59: $h_2 = 10$: 4, 14 → 3 (full), 24 → 2 (3 probes).</p>\n<div class=\"tw\"><table><tr><th>Slot</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th></tr>\n<tr><th>(a)</th><td>22</td><td>88</td><td></td><td></td><td>4</td><td>15</td><td>28</td><td>17</td><td>59</td><td>31</td><td>10</td></tr>\n<tr><th>(b)</th><td>22</td><td>88</td><td></td><td></td><td>4</td><td>15</td><td>28</td><td>17</td><td>59</td><td>31</td><td>10</td></tr>\n<tr><th>(c)</th><td>22</td><td></td><td>59</td><td>17</td><td>4</td><td>15</td><td>28</td><td>88</td><td></td><td>31</td><td>10</td></tr></table></div>\n<p>(Linear and quadratic happen to give the same final table here, but 59 needs 5 probes with linear and only 3 with quadratic.)</p>"},
    {q: "Compare separate chaining and open addressing. Explain primary and secondary clustering and how double hashing reduces them. Why is deletion difficult in open addressing and how is it handled? (8 marks)", m: 8, ans: String.raw`<p><b>Chaining</b> keeps a linked list per slot: unlimited load factor, simple deletion, pointer overhead, average search $1 + \lambda/2$. <b>Open addressing</b> stores keys in the table and probes for a free slot: no pointers, $\lambda \le 1$, performance drops sharply as $\lambda \to 1$, deletion needs care.</p>
<p><b>Primary clustering</b> (linear probing): occupied slots form contiguous runs; any key hashing into a run lengthens it, so runs merge and grow, and probe counts rise steeply. <b>Secondary clustering</b> (quadratic probing): keys with the same home address follow the same probe sequence $h, h+1, h+4, \ldots$, so they collide with each other repeatedly.</p>
<p><b>Double hashing</b> uses a key-dependent step $h_2(k)$, so keys with the same home address usually follow different sequences, removing both kinds of clustering.</p>
<p><b>Deletion:</b> setting a slot back to EMPTY breaks the probe chain of keys inserted after a collision there; a later search would stop at the hole and miss them. Solution: <b>lazy deletion</b>, mark the slot DELETED: searches continue past it, insertions may reuse it. Periodic rehashing removes the markers.</p>`},
    {q: "Insert the keys 14, 17, 25, 37, 34, 16, 26 into a hash table of size 11 with h(k) = k mod 11 using (a) linear probing (b) quadratic probing (c) double hashing with h2(k) = 7 - (k mod 7). Show the probe sequence of each colliding key, the final tables and the total number of probes. (10 marks)", m: 10, ans: "<p><b>Home addresses (1 mark).</b> 14 → 3, 17 → 6, 25 → 3, 37 → 4, 34 → 1, 16 → 5, 26 → 4.</p>\n<p><b>(a) Linear (3 marks).</b> 25: 3, 4. 37: 4, 5. 16: 5, 6, 7. 26: 4, 5, 6, 7, 8. Table: 1: 34, 3: 14, 4: 25, 5: 37, 6: 17, 7: 16, 8: 26. Probes 15.</p>\n<p><b>(b) Quadratic (3 marks).</b> 25: 3, 4. 37: 4, 5. 16: 5, 6, 9. 26: 4, 5, 8. Table: 1: 34, 3: 14, 4: 25, 5: 37, 6: 17, 8: 26, 9: 16. Probes 13.</p>\n<p><b>(c) Double (3 marks).</b> $h_2(25) = 3$: 3, 6, 9. 37 → 4, 16 → 5 directly. $h_2(26) = 2$: 4, 6, 8. Table: 1: 34, 3: 14, 4: 37, 5: 16, 6: 17, 8: 26, 9: 25. Probes 11.</p>\n<p>Conclusion: double hashing needs the fewest probes because colliding keys use different step sizes.</p>"},
    {q: "Explain why a slot cannot simply be emptied when a key is deleted from an open-addressing hash table. Describe lazy deletion and write C functions for search, insert and delete with linear probing that use a DELETED marker. Trace: table 49 58 69 _ _ _ _ _ 18 89 (m = 10), delete 89, search 49, search 39, insert 39. (8 marks)", m: 8, ans: "<p><b>Problem (2 marks).</b> A search stops at the first empty slot. Emptying slot 9 (89) would make a search for 49 (home 9, stored at 0) stop at slot 9 and wrongly report \"not found\".</p>\n<p><b>Lazy deletion (1 mark).</b> Mark the slot DELETED. Search skips DELETED slots; insert may reuse the first DELETED slot on its path, after checking the key is not already present.</p>\n<p><b>Code (3 marks).</b> As in section 4: <code>search</code> stops only at EMPTY, <code>insert</code> remembers the first DELETED slot, <code>del</code> writes DELETED.</p>\n<p><b>Trace (2 marks).</b> After delete: 49 58 69 _ _ _ _ _ 18 D. Search 49: 9 (D), 0: found, 2 probes. Search 39: 9, 0, 1, 2, 3 (empty): not found, 5 probes. Insert 39 reuses slot 9: 49 58 69 _ _ _ _ _ 18 39.</p>"},
    {q: "About 600 keys are to be stored. Using the expected-probe formulas, find the smallest load factor and a suitable prime table size so that an unsuccessful search needs at most 2.5 probes on average with (a) linear probing (b) double hashing. Also give the expected probes for both methods at λ = 0.8. (6 marks)", m: 6, ans: String.raw`<p><b>(a) Linear (2 marks).</b> $\frac12\left(1 + \frac{1}{(1-\lambda)^2}\right) \le 2.5 \Rightarrow (1-\lambda)^2 \ge \frac14 \Rightarrow \lambda \le 0.5$. So $m \ge 1200$; take the prime 1201.</p>
<p><b>(b) Double hashing (2 marks).</b> $\frac{1}{1-\lambda} \le 2.5 \Rightarrow \lambda \le 0.6$. So $m \ge 1000$; take the prime 1009 ($\lambda = 0.595$).</p>
<p><b>λ = 0.8 (2 marks).</b> Linear: successful 3, unsuccessful 13. Double: successful $\frac{1}{0.8}\ln 5 = 2.01$, unsuccessful 5.</p>`},
    {q: "Insert 12, 44, 13, 88, 23, 94, 11, 39, 20, 16, 5 into a hash table of size 11 with h(k) = (2k + 5) mod 11 using (a) separate chaining (b) linear probing (c) quadratic probing. Comment on what happens to the last key in (c). (10 marks)", m: 10, ans: String.raw`<p><b>Home addresses (1 mark).</b> 12 → 7, 44 → 5, 13 → 9, 88 → 5, 23 → 7, 94 → 6, 11 → 5, 39 → 6, 20 → 1, 16 → 4, 5 → 4.</p>
<p><b>(a) Chaining (2 marks).</b> 1: 20. 4: 16, 5. 5: 44, 88, 11. 6: 94, 39. 7: 12, 23. 9: 13 (end insertion).</p>
<p><b>(b) Linear (3 marks).</b> 88: 5, 6. 23: 7, 8. 94: 6 to 10. 11: 5 to 10, 0. 39: 6 to 10, 0, 1. 20: 1, 2. 16: 4. 5: 4 to 10, 0, 1, 2, 3 (11 probes). Table 0 to 10: 11, 39, 20, 5, 16, 44, 88, 12, 23, 13, 94. Total probes 40.</p>
<p><b>(c) Quadratic (3 marks).</b> 88: 5, 6. 23: 7, 8. 94: 6, 7, 10. 11: 5, 6, 9, 3. 39: 6, 7, 10, 4. 20: 1. 16: 4, 5, 8, 2. Table: 1: 20, 2: 16, 3: 11, 4: 39, 5: 44, 6: 88, 7: 12, 8: 23, 9: 13, 10: 94.</p>
<p><b>Comment (1 mark).</b> Key 5 (home 4) only reaches slots 4, 5, 8, 2, 9, 7 (offsets $i^2 \bmod 11$), all full, so it cannot be inserted although slot 0 is empty: the table is over half full. Rehash into a larger prime table. (All values checked with python3.)</p>`}
  ],
  init: function (root) { (function (root) {
  var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
  var T, m, md, R, keys, ki, logs;
  function isPrime(x) { if (x < 2) return false; for (var d = 2; d * d <= x; d++) if (x % d === 0) return false; return true; }
  function mod(a, b) { return ((a % b) + b) % b; }
  function reset() {
    m = parseInt(q('m').value, 10); if (!(m >= 2)) m = 10; if (m > 40) m = 40;
    md = q('md').value; R = parseInt(q('r').value, 10); if (!(R >= 2)) R = 7;
    keys = q('keys').value.split(/[\s,;]+/).filter(function (x) { return x !== ''; }).map(function (x) { return parseInt(x, 10); }).filter(function (x) { return !isNaN(x); });
    T = []; for (var i = 0; i < m; i++) T.push(md === 'ch' ? [] : null);
    ki = 0; logs = [];
    if ((md === 'quad' || md === 'dbl') && !isPrime(m)) logs.push('Note: m = ' + m + ' is not prime, so some probe sequences cannot reach every slot.');
    if (md === 'dbl' && R >= m) logs.push('Note: R should be a prime smaller than m.');
    show();
  }
  function count() { var c = 0; T.forEach(function (s) { if (md === 'ch') c += s.length; else if (s !== null) c++; }); return c; }
  function insertOne() {
    if (ki >= keys.length) return false;
    var k = keys[ki++], h = mod(k, m), seq = [], placed = -1, i, p, st = 1;
    if (md === 'ch') {
      T[h].push(k);
      logs.push('h(' + k + ') = ' + k + ' mod ' + m + ' = ' + h + ': append to chain ' + h + ' (chain length now ' + T[h].length + ').');
      return true;
    }
    for (i = 0; i < m; i++) if (T[i] === k) { logs.push(k + ' is already in slot ' + i + ': not inserted again.'); return true; }
    if (md === 'dbl') st = R - mod(k, R);
    for (i = 0; i < m; i++) {
      if (md === 'lin') p = mod(h + i, m); else if (md === 'quad') p = mod(h + i * i, m); else p = mod(h + i * st, m);
      seq.push(p);
      if (T[p] === null) { T[p] = k; placed = p; break; }
    }
    var head = 'h(' + k + ') = ' + h + (md === 'dbl' ? ', h2(' + k + ') = ' + R + ' − (' + k + ' mod ' + R + ') = ' + st : '') + '. Probes: ' + seq.join(', ');
    if (placed >= 0) logs.push(head + ' → stored in slot ' + placed + ' (' + seq.length + ' probe' + (seq.length > 1 ? 's' : '') + ').');
    else logs.push(head + ' → no empty slot reached after ' + m + ' probes: insertion FAILS.');
    return true;
  }
  function show() {
    var h = '<div class="tw"><table>', i;
    if (md === 'ch') {
      h += '<tr><th>Slot</th><th class="l">Chain</th></tr>';
      for (i = 0; i < m; i++) h += '<tr><td>' + i + '</td><td class="l">' + (T[i].length ? T[i].join(' → ') + ' → NULL' : 'NULL') + '</td></tr>';
    } else {
      h += '<tr><th>Slot</th>'; for (i = 0; i < m; i++) h += '<th>' + i + '</th>';
      h += '</tr><tr><th>Key</th>'; for (i = 0; i < m; i++) h += '<td>' + (T[i] === null ? '' : T[i]) + '</td>';
      h += '</tr>';
    }
    h += '</table></div>';
    var n = count();
    h += '<p>Keys stored: ' + n + ', load factor λ = ' + n + '/' + m + ' = ' + (n / m).toFixed(2) + (md === 'quad' && n / m > 0.5 ? ' (above 0.5: quadratic probing may fail)' : '') + '. Next key: ' + (ki < keys.length ? keys[ki] : 'none') + '.</p>';
    q('tab').innerHTML = h;
    q('log').innerHTML = logs.length ? '<ol>' + logs.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ol>' : '<p>Press Insert next.</p>';
  }
  q('one').addEventListener('click', function () { insertOne(); show(); });
  q('all').addEventListener('click', function () { while (insertOne()) {} show(); });
  q('rs').addEventListener('click', reset);
  q('md').addEventListener('change', reset);
  q('m').addEventListener('change', reset);
  q('r').addEventListener('change', reset);
  q('keys').addEventListener('change', reset);
  reset();
  })(root); }
});

COURSE.lessons.push({
  id: "m3-14",
  mod: 3,
  title: "Rehashing and extendible hashing",
  min: 50,
  hy: true,
  html: String.raw`
<p class="lead">A hash table that fills up gets slow, and an open-addressing table can even refuse keys. Rehashing builds a bigger table and moves every key; extendible hashing grows a table one bucket at a time using a directory of pointers, so it never has to move everything at once.</p>

<h2>1. Rehashing</h2>
<div class="box def"><p class="t">Key idea</p>
<p>When the table becomes too full, create a new table about <b>twice</b> as large (the first prime after $2m$), and insert every key again using the new hash function $h'(k) = k \bmod m'$.</p>
<ul><li><b>When:</b> the load factor passes a threshold (0.5 for quadratic probing, about 0.7 for linear probing or double hashing, about 1 for chaining), or an insertion fails, or there are too many DELETED markers.</li>
<li><b>Keys move:</b> since the modulus changes, keys go to new positions; you cannot just copy the old array.</li>
<li><b>Cost:</b> one rehash is $O(n)$, but it happens only after about $n/2$ cheap insertions since the last one, so the <b>amortised</b> cost per insertion stays $O(1)$.</li>
<li>Tombstones are discarded during the rehash.</li></ul></div>
<pre><code>#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;
#define EMPTY -1

int *table, m, count;

int is_prime(int x) {
    int d;
    if (x &lt; 2) return 0;
    for (d = 2; d * d &lt;= x; d++) if (x % d == 0) return 0;
    return 1;
}

void place(int *t, int size, int key) {       /* linear probing */
    int pos = key % size;
    while (t[pos] != EMPTY) pos = (pos + 1) % size;
    t[pos] = key;
}

void show(void) {
    int i;
    printf("  m = %2d:", m);
    for (i = 0; i &lt; m; i++)
        if (table[i] == EMPTY) printf(" -"); else printf(" %d", table[i]);
    printf("\n");
}

void rehash(void) {
    int oldm = m, *old = table, i;
    m = 2 * oldm + 1;
    while (!is_prime(m)) m++;                 /* next prime &gt;= 2*oldm */
    table = (int *) malloc(m * sizeof(int));
    for (i = 0; i &lt; m; i++) table[i] = EMPTY;
    for (i = 0; i &lt; oldm; i++)                /* re-insert every old key */
        if (old[i] != EMPTY) place(table, m, old[i]);
    free(old);
}

void insert(int key) {
    place(table, m, key);
    count++;
    printf("insert %d: load factor %d/%d = %.2f\n", key, count, m, (double) count / m);
    if (2 * count &gt; m) {                      /* load factor &gt; 0.5 */
        printf("  load factor &gt; 0.5: rehash\n");
        rehash();
    }
    show();
}

int main(void) {
    int keys[] = {13, 15, 6, 24, 23}, i;
    m = 7;
    table = (int *) malloc(m * sizeof(int));
    for (i = 0; i &lt; m; i++) table[i] = EMPTY;
    for (i = 0; i &lt; 5; i++) insert(keys[i]);
    return 0;
}</code></pre>
<p>Output:</p>
<pre><code>insert 13: load factor 1/7 = 0.14
  m =  7: - - - - - - 13
insert 15: load factor 2/7 = 0.29
  m =  7: - 15 - - - - 13
insert 6: load factor 3/7 = 0.43
  m =  7: 6 15 - - - - 13
insert 24: load factor 4/7 = 0.57
  load factor &gt; 0.5: rehash
  m = 17: - - - - - - 6 24 - - - - - 13 - 15 -
insert 23: load factor 5/17 = 0.29
  m = 17: - - - - - - 6 24 23 - - - - 13 - 15 -</code></pre>

<div class="box formula"><p class="t">Formula: total cost of n insertions with rehashing</p>
<p>If the table is rebuilt at about twice its size whenever $\lambda \gt \frac12$, each rehash moves about twice as many keys as the one before. Reading backwards from the last rehash (which moves at most $n$ keys), the moves are at most $n + \frac n2 + \frac n4 + \dots \lt 2n$. So $$\text{total work} \le n + 2n = O(n), \qquad \text{amortised cost per insert} = O(1).$$</p></div>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">(Weiss) Insert 13, 15, 6, 24 into a table of size 7, $h(k) = k \bmod 7$, linear probing. Rehash when $\lambda &gt; 0.5$ into a table of size 17, then insert 23.</p>
<p class="sol">Solution</p>
<ol><li>13 → 6. 15 → 1. 6 → 6 (full) → 0. Table: [6, 15, -, -, -, -, 13], $\lambda = 3/7 = 0.43$.</li>
<li>24 → 3. Now $\lambda = 4/7 = 0.57 &gt; 0.5$: rehash. New size: first prime after $2 \times 7 = 14$ is 17.</li>
<li>Re-insert in old slot order 6, 15, 24, 13 with $k \bmod 17$: 6 → 6; 15 → 15; 24 → 7; 13 → 13.</li>
<li>Insert 23: $23 \bmod 17 = 6$ (full), 7 (full), 8: stored at 8. $\lambda = 5/17 = 0.29$.</li></ol>
<p class="ans">Answer: final table of size 17 with 6 at 6, 24 at 7, 23 at 8, 13 at 13, 15 at 15 (matches the program).</p></div>

<h3>Picture it: the rehash of worked example 1</h3>
<svg class="fig" viewBox="0 0 680 210" role="img" aria-label="Rehashing: the size-7 table [6, 15, 24 at slot 3, 13 at slot 6] at load factor 0.57 is rebuilt as a size-17 table where 6, 24, 13, 15 move to slots 6, 7, 13, 15">
<text x="20" y="22" font-size="12" class="t-red">before: m = 7, λ = 4/7 = 0.57 &gt; 0.5</text>
<rect x="20" y="32" width="32" height="28" rx="3" class="s-red f-red" stroke-width="1.4"/><text x="36.0" y="51" text-anchor="middle" font-size="12" class="t-red">6</text><text x="36.0" y="74" text-anchor="middle" font-size="10" class="t-mute">0</text>
<rect x="56" y="32" width="32" height="28" rx="3" class="s-red f-red" stroke-width="1.4"/><text x="72.0" y="51" text-anchor="middle" font-size="12" class="t-red">15</text><text x="72.0" y="74" text-anchor="middle" font-size="10" class="t-mute">1</text>
<rect x="92" y="32" width="32" height="28" rx="3" class="s-gray f-gray" stroke-width="1.4"/><text x="108.0" y="51" text-anchor="middle" font-size="12" class="t-gray"></text><text x="108.0" y="74" text-anchor="middle" font-size="10" class="t-mute">2</text>
<rect x="128" y="32" width="32" height="28" rx="3" class="s-red f-red" stroke-width="1.4"/><text x="144.0" y="51" text-anchor="middle" font-size="12" class="t-red">24</text><text x="144.0" y="74" text-anchor="middle" font-size="10" class="t-mute">3</text>
<rect x="164" y="32" width="32" height="28" rx="3" class="s-gray f-gray" stroke-width="1.4"/><text x="180.0" y="51" text-anchor="middle" font-size="12" class="t-gray"></text><text x="180.0" y="74" text-anchor="middle" font-size="10" class="t-mute">4</text>
<rect x="200" y="32" width="32" height="28" rx="3" class="s-gray f-gray" stroke-width="1.4"/><text x="216.0" y="51" text-anchor="middle" font-size="12" class="t-gray"></text><text x="216.0" y="74" text-anchor="middle" font-size="10" class="t-mute">5</text>
<rect x="236" y="32" width="32" height="28" rx="3" class="s-red f-red" stroke-width="1.4"/><text x="252.0" y="51" text-anchor="middle" font-size="12" class="t-red">13</text><text x="252.0" y="74" text-anchor="middle" font-size="10" class="t-mute">6</text>
<text x="20" y="128" font-size="12" class="t-green">after: m = 17 (first prime after 14), λ = 4/17 = 0.24</text>
<rect x="20" y="138" width="32" height="28" rx="3" class="s-gray f-gray" stroke-width="1.4"/><text x="36.0" y="157" text-anchor="middle" font-size="12" class="t-gray"></text><text x="36.0" y="180" text-anchor="middle" font-size="10" class="t-mute">0</text>
<rect x="56" y="138" width="32" height="28" rx="3" class="s-gray f-gray" stroke-width="1.4"/><text x="72.0" y="157" text-anchor="middle" font-size="12" class="t-gray"></text><text x="72.0" y="180" text-anchor="middle" font-size="10" class="t-mute">1</text>
<rect x="92" y="138" width="32" height="28" rx="3" class="s-gray f-gray" stroke-width="1.4"/><text x="108.0" y="157" text-anchor="middle" font-size="12" class="t-gray"></text><text x="108.0" y="180" text-anchor="middle" font-size="10" class="t-mute">2</text>
<rect x="128" y="138" width="32" height="28" rx="3" class="s-gray f-gray" stroke-width="1.4"/><text x="144.0" y="157" text-anchor="middle" font-size="12" class="t-gray"></text><text x="144.0" y="180" text-anchor="middle" font-size="10" class="t-mute">3</text>
<rect x="164" y="138" width="32" height="28" rx="3" class="s-gray f-gray" stroke-width="1.4"/><text x="180.0" y="157" text-anchor="middle" font-size="12" class="t-gray"></text><text x="180.0" y="180" text-anchor="middle" font-size="10" class="t-mute">4</text>
<rect x="200" y="138" width="32" height="28" rx="3" class="s-gray f-gray" stroke-width="1.4"/><text x="216.0" y="157" text-anchor="middle" font-size="12" class="t-gray"></text><text x="216.0" y="180" text-anchor="middle" font-size="10" class="t-mute">5</text>
<rect x="236" y="138" width="32" height="28" rx="3" class="s-green f-green" stroke-width="1.4"/><text x="252.0" y="157" text-anchor="middle" font-size="12" class="t-green">6</text><text x="252.0" y="180" text-anchor="middle" font-size="10" class="t-mute">6</text>
<rect x="272" y="138" width="32" height="28" rx="3" class="s-green f-green" stroke-width="1.4"/><text x="288.0" y="157" text-anchor="middle" font-size="12" class="t-green">24</text><text x="288.0" y="180" text-anchor="middle" font-size="10" class="t-mute">7</text>
<rect x="308" y="138" width="32" height="28" rx="3" class="s-gray f-gray" stroke-width="1.4"/><text x="324.0" y="157" text-anchor="middle" font-size="12" class="t-gray"></text><text x="324.0" y="180" text-anchor="middle" font-size="10" class="t-mute">8</text>
<rect x="344" y="138" width="32" height="28" rx="3" class="s-gray f-gray" stroke-width="1.4"/><text x="360.0" y="157" text-anchor="middle" font-size="12" class="t-gray"></text><text x="360.0" y="180" text-anchor="middle" font-size="10" class="t-mute">9</text>
<rect x="380" y="138" width="32" height="28" rx="3" class="s-gray f-gray" stroke-width="1.4"/><text x="396.0" y="157" text-anchor="middle" font-size="12" class="t-gray"></text><text x="396.0" y="180" text-anchor="middle" font-size="10" class="t-mute">10</text>
<rect x="416" y="138" width="32" height="28" rx="3" class="s-gray f-gray" stroke-width="1.4"/><text x="432.0" y="157" text-anchor="middle" font-size="12" class="t-gray"></text><text x="432.0" y="180" text-anchor="middle" font-size="10" class="t-mute">11</text>
<rect x="452" y="138" width="32" height="28" rx="3" class="s-gray f-gray" stroke-width="1.4"/><text x="468.0" y="157" text-anchor="middle" font-size="12" class="t-gray"></text><text x="468.0" y="180" text-anchor="middle" font-size="10" class="t-mute">12</text>
<rect x="488" y="138" width="32" height="28" rx="3" class="s-green f-green" stroke-width="1.4"/><text x="504.0" y="157" text-anchor="middle" font-size="12" class="t-green">13</text><text x="504.0" y="180" text-anchor="middle" font-size="10" class="t-mute">13</text>
<rect x="524" y="138" width="32" height="28" rx="3" class="s-gray f-gray" stroke-width="1.4"/><text x="540.0" y="157" text-anchor="middle" font-size="12" class="t-gray"></text><text x="540.0" y="180" text-anchor="middle" font-size="10" class="t-mute">14</text>
<rect x="560" y="138" width="32" height="28" rx="3" class="s-green f-green" stroke-width="1.4"/><text x="576.0" y="157" text-anchor="middle" font-size="12" class="t-green">15</text><text x="576.0" y="180" text-anchor="middle" font-size="10" class="t-mute">15</text>
<rect x="596" y="138" width="32" height="28" rx="3" class="s-gray f-gray" stroke-width="1.4"/><text x="612.0" y="157" text-anchor="middle" font-size="12" class="t-gray"></text><text x="612.0" y="180" text-anchor="middle" font-size="10" class="t-mute">16</text>
<path d="M36.0,62 C36.0,100 252.0,100 252.0,134" fill="none" class="s-purple" stroke-width="1.4"/>
<path d="M72.0,62 C72.0,100 576.0,100 576.0,134" fill="none" class="s-purple" stroke-width="1.4"/>
<path d="M144.0,62 C144.0,100 288.0,100 288.0,134" fill="none" class="s-purple" stroke-width="1.4"/>
<path d="M252.0,62 C252.0,100 504.0,100 504.0,134" fill="none" class="s-purple" stroke-width="1.4"/>
<text x="300" y="52" font-size="11" class="t-purple">every key is hashed again with k mod 17:</text>
<text x="300" y="68" font-size="11" class="t-purple">6 → 6, 15 → 15, 24 → 7, 13 → 13</text>
<text x="660" y="202" text-anchor="end" font-size="11" class="t-mute">cost O(n) once, then many cheap inserts: O(1) amortised</text>
</svg>
<p>Note that 24 was in slot 3 and lands in slot 7: positions are recomputed, never copied.</p>

<h3>Step through: 100 insertions with rehashing</h3>
<p>The program below is the one above with the printing removed and a counter added: it inserts 100 keys ($37k + 11$ for $k = 1, \dots, 100$), starting at $m = 7$, and rehashes whenever $\lambda \gt 0.5$.</p>
<div class="steps">
<div class="st"><b>Rehash 1:</b> after 4 keys ($4/7 \gt 0.5$): 7 → 17, 4 keys moved.</div>
<div class="st"><b>Rehash 2:</b> after 9 keys ($9/17 \gt 0.5$): 17 → 37, 9 keys moved.</div>
<div class="st"><b>Rehash 3:</b> after 19 keys: 37 → 79, 19 moved.</div>
<div class="st"><b>Rehash 4:</b> after 40 keys: 79 → 163, 40 moved.</div>
<div class="st"><b>Rehash 5:</b> after 82 keys: 163 → 331, 82 moved.</div>
<div class="st"><b>Total:</b> 100 first placements + $4 + 9 + 19 + 40 + 82 = 154$ moves = 254 placements, 2.54 per insertion, below the bound of 3. Each rehash costs about twice the previous one, but it comes twice as late.</div>
</div>
<pre><code>Output (gcc, amort.c):
  rehash 1: 7 -&gt; 17 after 4 keys
  rehash 2: 17 -&gt; 37 after 9 keys
  rehash 3: 37 -&gt; 79 after 19 keys
  rehash 4: 79 -&gt; 163 after 40 keys
  rehash 5: 163 -&gt; 331 after 82 keys
n = 100 inserts, 5 rehashes, 154 keys moved, total placements 254 = 2.54 per insert, final m = 331</code></pre>

<h2>2. Static versus dynamic hashing</h2>
<p>Everything so far is <b>static hashing</b>: the number of slots $m$ is fixed until a full rehash. For huge files stored on disk, a full rehash means reading and writing the whole file. <b>Dynamic hashing</b> lets the table grow gradually. The method in most syllabi is <b>extendible hashing</b>.</p>

<h2>3. Extendible hashing</h2>
<div class="box def"><p class="t">Key idea: structure</p>
<ul>
<li>Keys are stored in <b>buckets</b> (disk blocks) that hold up to $b$ keys each.</li>
<li>A <b>directory</b> (an array of bucket pointers) has $2^G$ entries, where $G$ is the <b>global depth</b>. A key goes to directory entry given by $G$ bits of its hash value (here the <b>last</b> $G$ bits of $h(k)$ in binary; some books use the first $G$ bits, which works the same way).</li>
<li>Each bucket has a <b>local depth</b> $d \le G$: all keys in it agree in their last $d$ bits. Exactly $2^{G-d}$ directory entries point to that bucket.</li>
<li><b>Search:</b> take $G$ bits, follow the directory pointer, look in one bucket: at most 2 disk accesses.</li>
</ul></div>
<div class="box tip"><p class="t">Key idea: insertion rules</p>
<ol>
<li>Find the bucket using the last $G$ bits. If it has room, insert. Done.</li>
<li>If it is full and its local depth $d &lt; G$: <b>split</b> the bucket into two buckets of depth $d + 1$, redistribute its keys by bit number $d$ (counting the last bit as bit 0), and re-point the directory entries that pointed to it (half to each). The directory does not change size.</li>
<li>If it is full and $d = G$: first <b>double the directory</b> ($G \to G + 1$; entry $x$ and entry $x + 2^G$ both get the old pointer), then split as in step 2.</li>
<li>If after splitting all keys still land in the same bucket, repeat.</li>
</ol></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Bucket capacity $b = 2$, $h(k) = k$, the directory uses the last $G$ bits, and we start with $G = 1$ and two empty buckets P (last bit 0) and Q (last bit 1), both of local depth 1. Insert 4, 7, 10, 13, 6, 21, 14, 3 and show the structure after each split.</p>
<p class="sol">Solution</p>
<ol><li>Binary: 4 = 00100, 7 = 00111, 10 = 01010, 13 = 01101, 6 = 00110, 21 = 10101, 14 = 01110, 3 = 00011.</li>
<li>4 (last bit 0) → P. 7 (1) → Q. 10 (0) → P. 13 (1) → Q. Now P = {4, 10}, Q = {7, 13}, both full.</li>
<li><b>Insert 6</b> (last bit 0) → P is full and $d = 1 = G$: double the directory to $G = 2$ (entries 00, 01, 10, 11; 00 and 10 → P, 01 and 11 → Q). Split P using bit 1: 4 = ...00 stays in P (entry 00); 10 = ...10 and 6 = ...10 go to new bucket R (entry 10). P and R have depth 2; Q keeps depth 1.</li>
<li><b>Insert 21</b> (last two bits 01) → Q = {7, 13} is full, $d = 1 &lt; G = 2$: split without doubling. Using bit 1: 13 = ...01 and 21 = ...01 stay in Q (entry 01); 7 = ...11 moves to new bucket S (entry 11). Q and S get depth 2.</li>
<li><b>Insert 14</b> (last two bits 10) → R = {10, 6} is full and $d = 2 = G$: double to $G = 3$ (entry $x$ and $x + 4$ share pointers). Split R using bit 2: 10 = ...010 stays in R (entry 010); 6 = ...110 and 14 = ...110 go to new bucket T (entry 110). R and T have depth 3.</li>
<li><b>Insert 3</b> (last three bits 011) → entry 011 points to S = {7}: room, insert. S = {7, 3}.</li></ol>
<div class="tw"><table>
<tr><th>Directory entry (G = 3)</th><th>Bucket</th><th>Local depth</th><th>Keys</th></tr>
<tr><td>000</td><td>P</td><td>2</td><td>4</td></tr>
<tr><td>001</td><td>Q</td><td>2</td><td>13, 21</td></tr>
<tr><td>010</td><td>R</td><td>3</td><td>10</td></tr>
<tr><td>011</td><td>S</td><td>2</td><td>7, 3</td></tr>
<tr><td>100</td><td>P</td><td>2</td><td>(same bucket as 000)</td></tr>
<tr><td>101</td><td>Q</td><td>2</td><td>(same bucket as 001)</td></tr>
<tr><td>110</td><td>T</td><td>3</td><td>6, 14</td></tr>
<tr><td>111</td><td>S</td><td>2</td><td>(same bucket as 011)</td></tr>
</table></div>
<p class="ans">Answer: global depth 3, 8 directory entries, 5 buckets: P {4}, Q {13, 21}, R {10}, S {7, 3}, T {6, 14}. The directory doubled twice (at 6 and 14); inserting 21 split a bucket without doubling.</p></div>
<svg viewBox="0 0 400 220" class="fig" role="img" aria-label="Final extendible hashing structure: directory 000 to 111 pointing to buckets P, Q, R, S, T" style="max-width:460px"><text x="20" y="14" class="t-purple" font-size="12">directory (G = 3)</text><rect x="20" y="22" width="56" height="24" class="s-purple f-purple" stroke-width="1.3"/><text x="48" y="38" class="t-purple" font-size="12" text-anchor="middle">000</text><rect x="20" y="46" width="56" height="24" class="s-purple f-purple" stroke-width="1.3"/><text x="48" y="62" class="t-purple" font-size="12" text-anchor="middle">001</text><rect x="20" y="70" width="56" height="24" class="s-purple f-purple" stroke-width="1.3"/><text x="48" y="86" class="t-purple" font-size="12" text-anchor="middle">010</text><rect x="20" y="94" width="56" height="24" class="s-purple f-purple" stroke-width="1.3"/><text x="48" y="110" class="t-purple" font-size="12" text-anchor="middle">011</text><rect x="20" y="118" width="56" height="24" class="s-purple f-purple" stroke-width="1.3"/><text x="48" y="134" class="t-purple" font-size="12" text-anchor="middle">100</text><rect x="20" y="142" width="56" height="24" class="s-purple f-purple" stroke-width="1.3"/><text x="48" y="158" class="t-purple" font-size="12" text-anchor="middle">101</text><rect x="20" y="166" width="56" height="24" class="s-purple f-purple" stroke-width="1.3"/><text x="48" y="182" class="t-purple" font-size="12" text-anchor="middle">110</text><rect x="20" y="190" width="56" height="24" class="s-purple f-purple" stroke-width="1.3"/><text x="48" y="206" class="t-purple" font-size="12" text-anchor="middle">111</text><rect x="230" y="22" width="150" height="28" class="s-blue f-blue" stroke-width="1.5"/><text x="240" y="40" class="t-blue" font-size="12">P (d=2): 4</text><rect x="230" y="60" width="150" height="28" class="s-blue f-blue" stroke-width="1.5"/><text x="240" y="78" class="t-blue" font-size="12">Q (d=2): 13, 21</text><rect x="230" y="98" width="150" height="28" class="s-blue f-blue" stroke-width="1.5"/><text x="240" y="116" class="t-blue" font-size="12">R (d=3): 10</text><rect x="230" y="136" width="150" height="28" class="s-blue f-blue" stroke-width="1.5"/><text x="240" y="154" class="t-blue" font-size="12">S (d=2): 7, 3</text><rect x="230" y="174" width="150" height="28" class="s-blue f-blue" stroke-width="1.5"/><text x="240" y="192" class="t-blue" font-size="12">T (d=3): 6, 14</text><line x1="80" y1="34" x2="222" y2="36" class="s-gray" stroke-width="1.2"/><polygon class="d-gray" points="229,36 221,32.5 221,39.5"/><line x1="80" y1="58" x2="222" y2="74" class="s-gray" stroke-width="1.2"/><polygon class="d-gray" points="229,74 221,70.5 221,77.5"/><line x1="80" y1="82" x2="222" y2="112" class="s-gray" stroke-width="1.2"/><polygon class="d-gray" points="229,112 221,108.5 221,115.5"/><line x1="80" y1="106" x2="222" y2="150" class="s-gray" stroke-width="1.2"/><polygon class="d-gray" points="229,150 221,146.5 221,153.5"/><line x1="80" y1="130" x2="222" y2="36" class="s-gray" stroke-width="1.2"/><polygon class="d-gray" points="229,36 221,32.5 221,39.5"/><line x1="80" y1="154" x2="222" y2="74" class="s-gray" stroke-width="1.2"/><polygon class="d-gray" points="229,74 221,70.5 221,77.5"/><line x1="80" y1="178" x2="222" y2="188" class="s-gray" stroke-width="1.2"/><polygon class="d-gray" points="229,188 221,184.5 221,191.5"/><line x1="80" y1="202" x2="222" y2="150" class="s-gray" stroke-width="1.2"/><polygon class="d-gray" points="229,150 221,146.5 221,153.5"/></svg>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">In the final structure, (a) search for 21 and for 9; (b) check that each bucket is pointed to by $2^{G-d}$ entries.</p>
<p class="sol">Solution</p>
<ol><li>(a) 21 = 10101, last 3 bits 101 → entry 101 → bucket Q {13, 21}: found (1 directory access + 1 bucket access).</li>
<li>9 = 01001, last 3 bits 001 → entry 001 → bucket Q {13, 21}: not there, so 9 is not in the file. No other bucket needs to be searched.</li>
<li>(b) P: $d = 2$, $2^{3-2} = 2$ entries (000, 100). Q: 2 (001, 101). S: 2 (011, 111). R: $d = 3$, $2^0 = 1$ (010). T: 1 (110). Total $2 + 2 + 2 + 1 + 1 = 8 = 2^3$.</li></ol>
<p class="ans">Answer: 21 found in Q; 9 absent; pointer counts 2, 2, 1, 2, 1 as the formula predicts.</p></div>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">Continue: insert 5 (00101) into the final structure. What happens?</p>
<p class="sol">Solution</p>
<ol><li>Last 3 bits 101 → entry 101 → bucket Q {13, 21}, full; $d = 2 &lt; G = 3$, so split Q without doubling.</li>
<li>Split on bit 2: 13 = 01<b>1</b>01, 21 = 10<b>1</b>01, 5 = 00<b>1</b>01: all three have bit 2 = 1 and go to the new bucket for entry 101; the bucket for 001 is empty. One bucket would hold 3 keys: still overflowing.</li>
<li>Now that bucket has $d = 3 = G$: double the directory to $G = 4$ and split on bit 3: 13 = 0<b>1</b>101 → entry 1101; 21 = 1<b>0</b>101 and 5 = 0<b>0</b>101 → entry 0101. Each bucket now holds at most 2 keys.</li></ol>
<p class="ans">Answer: one insertion caused two splits and a directory doubling to $G = 4$ (16 entries). Keys that agree in many low-order bits make the directory grow quickly: the main weakness of extendible hashing.</p></div>

<div class="reveal"><button type="button" class="btn">Try it first: b = 2, G = 1, insert 16, 4, 6. Which key forces the first directory doubling?</button><div hidden>
<p>16 = 10000 and 4 = 00100 both end in 0, so they fill bucket "0". 6 = 00110 also ends in 0: the bucket is full and its local depth 1 equals $G = 1$, so the directory doubles to $G = 2$. Splitting on bit 1 leaves 16 and 4 (bit 1 = 0) in entry 00, and 6 (bit 1 = 1) goes to the new bucket of entry 10. <b>Key 6</b> forces it.</p>
</div></div>

<div class="wex"><p class="lab">Worked example 5</p>
<p class="q">Bucket capacity $b = 2$, last-bits convention, start with $G = 1$ and two empty buckets of depth 1. Insert 16, 4, 6, 22, 24, 10, 31, 7, 9, 20, 26. Show every split and the final structure.</p>
<p class="sol">Solution</p>
<ol><li>Binary: 16 = 10000, 4 = 00100, 6 = 00110, 22 = 10110, 24 = 11000, 10 = 01010, 31 = 11111, 7 = 00111, 9 = 01001, 20 = 10100, 26 = 11010.</li>
<li>16, 4 → bucket 0. <b>6</b> → bucket 0 full, $d = G = 1$: double to $G = 2$, split on bit 1: 16, 4 stay (entry 00), 6 goes to the new bucket (entry 10). 22 (…10) joins 6.</li>
<li><b>24</b> (…00) → {16, 4} full, $d = 2 = G$: double to $G = 3$, split on bit 2: 16 (…000) stays, 4 (…100) moves to entry 100; 24 (…000) joins 16.</li>
<li><b>10</b> (…010) → {6, 22} full, $d = 2 \lt G = 3$: split without doubling on bit 2: 6 and 22 (…110) move to entry 110; 10 takes entry 010.</li>
<li>31 (…111) and 7 (…111) go to the depth-1 bucket of all odd entries. <b>9</b> (…001) → full, $d = 1 \lt 3$: split on bit 1: 31, 7 (…11) move to entries 011, 111; 9 stays (entries 001, 101).</li>
<li>20 (…100) joins 4; 26 (…010) joins 10. No more splits.</li></ol>
<svg class="fig" viewBox="0 0 680 284" role="img" aria-label="Extendible hashing after inserting 16, 4, 6, 22, 24, 10, 31, 7, 9, 20, 26: global depth 3, eight directory entries, six buckets; buckets B and F have local depth 2 and two pointers each">
<text x="40" y="18" font-size="12" class="t-purple">directory, G = 3</text>
<rect x="400" y="26" width="200" height="30" rx="4" class="s-blue f-blue" stroke-width="1.5"/><text x="412" y="46" font-size="12" class="t-blue">A (d = 3): 16, 24</text>
<rect x="400" y="66" width="200" height="30" rx="4" class="s-amber f-amber" stroke-width="1.5"/><text x="412" y="86" font-size="12" class="t-amber">B (d = 2): 9</text>
<rect x="400" y="106" width="200" height="30" rx="4" class="s-blue f-blue" stroke-width="1.5"/><text x="412" y="126" font-size="12" class="t-blue">C (d = 3): 10, 26</text>
<rect x="400" y="146" width="200" height="30" rx="4" class="s-blue f-blue" stroke-width="1.5"/><text x="412" y="166" font-size="12" class="t-blue">D (d = 3): 4, 20</text>
<rect x="400" y="186" width="200" height="30" rx="4" class="s-blue f-blue" stroke-width="1.5"/><text x="412" y="206" font-size="12" class="t-blue">E (d = 3): 6, 22</text>
<rect x="400" y="226" width="200" height="30" rx="4" class="s-amber f-amber" stroke-width="1.5"/><text x="412" y="246" font-size="12" class="t-amber">F (d = 2): 31, 7</text>
<rect x="40" y="26" width="60" height="26" rx="2" class="s-purple f-purple" stroke-width="1.3"/><text x="70" y="44" text-anchor="middle" font-size="12" class="t-purple">000</text>
<line x1="102" y1="39" x2="392" y2="41" class="s-gray" stroke-width="1.2"/><polygon points="398,41 390,37 390,45" class="d-gray"/>
<rect x="40" y="54" width="60" height="26" rx="2" class="s-purple f-purple" stroke-width="1.3"/><text x="70" y="72" text-anchor="middle" font-size="12" class="t-purple">001</text>
<line x1="102" y1="67" x2="392" y2="81" class="s-gray" stroke-width="1.2"/><polygon points="398,81 390,77 390,85" class="d-gray"/>
<rect x="40" y="82" width="60" height="26" rx="2" class="s-purple f-purple" stroke-width="1.3"/><text x="70" y="100" text-anchor="middle" font-size="12" class="t-purple">010</text>
<line x1="102" y1="95" x2="392" y2="121" class="s-gray" stroke-width="1.2"/><polygon points="398,121 390,117 390,125" class="d-gray"/>
<rect x="40" y="110" width="60" height="26" rx="2" class="s-purple f-purple" stroke-width="1.3"/><text x="70" y="128" text-anchor="middle" font-size="12" class="t-purple">011</text>
<line x1="102" y1="123" x2="392" y2="241" class="s-gray" stroke-width="1.2"/><polygon points="398,241 390,237 390,245" class="d-gray"/>
<rect x="40" y="138" width="60" height="26" rx="2" class="s-purple f-purple" stroke-width="1.3"/><text x="70" y="156" text-anchor="middle" font-size="12" class="t-purple">100</text>
<line x1="102" y1="151" x2="392" y2="161" class="s-gray" stroke-width="1.2"/><polygon points="398,161 390,157 390,165" class="d-gray"/>
<rect x="40" y="166" width="60" height="26" rx="2" class="s-purple f-purple" stroke-width="1.3"/><text x="70" y="184" text-anchor="middle" font-size="12" class="t-purple">101</text>
<line x1="102" y1="179" x2="392" y2="81" class="s-gray" stroke-width="1.2"/><polygon points="398,81 390,77 390,85" class="d-gray"/>
<rect x="40" y="194" width="60" height="26" rx="2" class="s-purple f-purple" stroke-width="1.3"/><text x="70" y="212" text-anchor="middle" font-size="12" class="t-purple">110</text>
<line x1="102" y1="207" x2="392" y2="201" class="s-gray" stroke-width="1.2"/><polygon points="398,201 390,197 390,205" class="d-gray"/>
<rect x="40" y="222" width="60" height="26" rx="2" class="s-purple f-purple" stroke-width="1.3"/><text x="70" y="240" text-anchor="middle" font-size="12" class="t-purple">111</text>
<line x1="102" y1="235" x2="392" y2="241" class="s-gray" stroke-width="1.2"/><polygon points="398,241 390,237 390,245" class="d-gray"/>
<text x="400" y="272" font-size="11" class="t-amber">amber: d = 2 &lt; G, two entries each</text>
</svg>
<p class="ans">Answer: $G = 3$, six buckets: 000 {16, 24}, 001 and 101 {9} ($d = 2$), 010 {10, 26}, 011 and 111 {31, 7} ($d = 2$), 100 {4, 20}, 110 {6, 22}. Two directory doublings (at 6 and 24) and two splits without doubling (at 10 and 9). Checked with a python3 simulation of the rules above.</p></div>

<div class="tw"><table>
<tr><th class="l"></th><th class="l">Static hashing + full rehash</th><th class="l">Extendible hashing</th></tr>
<tr><td class="l">Growth</td><td class="r">whole table rebuilt, $O(n)$ at once</td><td class="g">one bucket split at a time</td></tr>
<tr><td class="l">Search cost</td><td class="y">O(1) expected, depends on λ</td><td class="g">at most 2 accesses (directory + bucket)</td></tr>
<tr><td class="l">Extra memory</td><td class="g">none beyond the table</td><td class="y">directory of $2^G$ pointers</td></tr>
<tr><td class="l">Bad case</td><td class="y">pause during a rehash</td><td class="r">keys sharing many low bits double the directory again and again</td></tr>
<tr><td class="l">Typical use</td><td class="b">in-memory tables (C, Java, Python dicts)</td><td class="b">large files and databases on disk</td></tr>
</table></div>

<div class="tw"><table>
<tr><th class="l"></th><th class="l">Advantages</th><th class="l">Disadvantages</th></tr>
<tr><td class="l">Extendible hashing</td><td class="l">grows one bucket at a time; no full rehash; search in at most 2 disk accesses; little wasted space</td><td class="l">extra directory; directory doubles (can get large if keys share many bits); more than $b$ keys with identical hash values cannot be separated (need overflow buckets)</td></tr>
</table></div>
<p><b>Deletion</b> (brief): remove the key; if a bucket and its "buddy" (the bucket differing only in bit $d - 1$, with the same local depth) together fit in one bucket, merge them; if every bucket's local depth is now less than $G$, the directory can be halved.</p>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Doubling the directory on every overflow. Double only when the full bucket's local depth equals the global depth.</li>
<li>Copying the old table positions when rehashing. Every key must be hashed again with the new size.</li>
<li>Choosing a new size like $2m = 14$. Take the next prime after $2m$ (17).</li>
<li>Mixing up last-bits and first-bits conventions halfway. State the convention once and keep to it.</li>
<li>Forgetting to raise the local depth of both halves after a split.</li>
</ul></div>
<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">When to rehash</div><div class="bk">λ above the threshold (0.5 quadratic, about 0.7 linear or double, about 1 chaining), a failed insert, or too many DELETED markers</div></div>
<div class="flip"><div class="fr">New size after rehashing m = 7</div><div class="bk">First prime after 2m = 14: 17</div></div>
<div class="flip"><div class="fr">Amortised cost of insertion with rehashing</div><div class="bk">O(1): 100 inserts cost 254 placements in the program</div></div>
<div class="flip"><div class="fr">Global depth G vs local depth d</div><div class="bk">G: bits used by the directory ($2^G$ entries). d: bits shared by all keys of one bucket; $2^{G-d}$ entries point to it</div></div>
<div class="flip"><div class="fr">Full bucket with d &lt; G</div><div class="bk">Split the bucket only; the directory keeps its size</div></div>
<div class="flip"><div class="fr">Full bucket with d = G</div><div class="bk">Double the directory first (G + 1), then split</div></div>
<div class="flip"><div class="fr">Search cost in extendible hashing</div><div class="bk">At most 2 disk accesses: directory entry, then one bucket</div></div>
</div>`,
  quiz: [
    {q: "Rehashing a table of size 11 usually creates a new table of size:", o: ["12", "22", "23", "121"], a: 2, w: "Roughly double the size and round up to a prime: the first prime after 22 is 23."},
    {q: "After rehashing, the keys:", o: ["stay in the same slots", "are re-inserted with the new hash function and usually move", "are sorted", "are stored in chains"], a: 1, w: "h(k) = k mod m changes when m changes, so positions change."},
    {q: "The amortised cost of an insertion with rehashing (table doubling) is:", o: ["O(n)", "O(log n)", "O(1)", "O(n^2)"], a: 2, w: "An O(n) rehash happens only after about n/2 O(1) insertions, so averaged it is O(1)."},
    {q: "In extendible hashing with global depth G, the directory has:", o: ["G entries", "2G entries", "2^G entries", "G^2 entries"], a: 2, w: "The directory is indexed by G bits of the hash value."},
    {q: "A full bucket with local depth 2 overflows when the global depth is 3. Then:", o: ["the directory doubles", "the bucket splits and the directory stays the same size", "the key is rejected", "all keys are rehashed"], a: 1, w: "Since d < G, two directory entries already point to it; split it and give each half one of them."},
    {q: "The number of directory entries pointing to a bucket of local depth d is:", o: ["d", "2^d", "2^(G - d)", "G - d"], a: 2, w: "The bucket fixes d bits; the remaining G - d bits can be anything."},
    {q: "A search in extendible hashing needs at most:", o: ["1 disk access", "2 disk accesses (directory + bucket)", "log n accesses", "n accesses"], a: 1, w: "Read the directory entry, then the one bucket it points to."},
    {q: "A table of size 7 using quadratic probing holds 4 keys. Rehashing doubles the size to the next prime. The new size is:", o: ["17", "14", "15", "13"], a: 0, w: "2 × 7 = 14; 15 = 3 × 5 and 16 are not prime; 17 is. 14 is not prime; 13 is smaller than 2m."},
    {q: "During a rehash from m = 7 to m = 17, key 24 (in slot 3) moves to slot:", o: ["7", "3", "10", "24"], a: 0, w: "24 mod 17 = 7. Copying slot 3 to slot 3 is the classic mistake: the modulus has changed."},
    {q: "Inserting n keys with rehashing (double the size when λ > 0.5) costs in total:", o: ["O(n)", "O(n log n)", "O(n^2)", "O(1)"], a: 0, w: "The rehashes move about n/2 + n/4 + ... &lt; n keys after the last threshold and at most 2n overall, so the total is O(n) and each insert is O(1) amortised."},
    {q: "In extendible hashing with G = 3, a bucket of local depth 1 is pointed to by how many directory entries?", o: ["4", "1", "2", "8"], a: 0, w: "2^(G - d) = 2^(3 - 1) = 4. 2 would be the answer for d = 2; 8 is the whole directory."},
    {q: "A key arrives at a full bucket whose local depth equals the global depth. The first action is:", o: ["Double the directory, then split the bucket", "Split the bucket only", "Rehash the whole file", "Put the key in an overflow chain at once"], a: 0, w: "With d = G there is no spare directory bit to tell the halves apart, so G must grow first. If d &lt; G, splitting alone is enough."},
    {q: "b = 2, last-bits convention, G = 1. After inserting 16 and 4, which key forces the first directory doubling?", o: ["6", "22", "24", "31"], a: 0, w: "6 = 00110 ends in 0, so it goes to the full bucket {16, 4} of depth 1 = G. 31 ends in 1 and goes to the empty bucket."},
    {q: "In worked example 5, inserting 10 splits the bucket {6, 22} without doubling because:", o: ["its local depth 2 is less than G = 3", "the directory is already full", "10 is even", "b = 2"], a: 0, w: "After 24 doubled the directory to G = 3, the bucket {6, 22} still had d = 2, so a split is possible on bit 2 with the existing directory."},
    {q: "Which is a disadvantage of extendible hashing?", o: ["The directory can double repeatedly when keys share many low-order bits", "A search needs a full scan of the file", "Every insertion rehashes the whole file", "It cannot be used on disk"], a: 0, w: "Keys like 5, 13, 21 agree in their last bits and can force several doublings (worked example 4). Search is at most 2 accesses and growth is one bucket at a time."}
  ],
  exam: [
    {q: "What is rehashing? When is it needed? Insert the keys 17, 32, 9, 45, 23 into a table of size 7 with h(k) = k mod 7 and linear probing, rehashing to the next prime above twice the size when the load factor exceeds 0.5. Show the tables before and after rehashing. (8 marks)", m: 8, ans: String.raw`<p><b>Rehashing</b> creates a larger table (first prime after $2m$) and re-inserts every key with the new hash function. Needed when $\lambda$ crosses a threshold (0.5 for quadratic probing, about 0.7 otherwise), when an insertion fails, or when there are many deleted markers. Cost $O(n)$ per rehash, $O(1)$ amortised.</p>
<ol><li>17 → 3. 32 → 4. 9 → 2. Table: [-, -, 9, 17, 32, -, -], $\lambda = 3/7 = 0.43$.</li>
<li>45 → 3 (full), 4 (full), 5: stored at 5. $\lambda = 4/7 = 0.57 &gt; 0.5$: rehash to size 17 (first prime after 14).</li>
<li>Re-insert in old slot order 9, 17, 32, 45 with $k \bmod 17$: 9 → 9; 17 → 0; 32 → 15; 45 → 11.</li>
<li>Insert 23: $23 \bmod 17 = 6$: empty, stored at 6. $\lambda = 5/17 = 0.29$.</li></ol>
<p class="ans">Before: size 7 with 9 at 2, 17 at 3, 32 at 4, 45 at 5. After: size 17 with 17 at 0, 23 at 6, 9 at 9, 45 at 11, 32 at 15.</p>`},
    {q: "Explain extendible hashing with the terms directory, global depth, local depth and bucket split. Using bucket capacity 2, h(k) = k and the last bits of the binary value, starting from global depth 1 with two empty buckets, insert 8, 3, 12, 5, 16, 7 and show the directory after each split. (10 marks)", m: 10, ans: "<p><b>Theory:</b> keys are kept in buckets of capacity b. A directory of $2^G$ pointers (G = global depth) is indexed by the last G bits of h(k). Each bucket has a local depth d ≤ G and is shared by $2^{G-d}$ entries. On overflow: if d &lt; G split the bucket into two of depth d + 1 and redistribute by bit d; if d = G first double the directory (G + 1), then split. Search = 1 directory lookup + 1 bucket.</p>\n<p>Binary: 8 = 01000, 3 = 00011, 12 = 01100, 5 = 00101, 16 = 10000, 7 = 00111.</p>\n<ol><li>G = 1: bucket A (bit 0), bucket B (bit 1). 8 → A. 3 → B. 12 → A. 5 → B. A = {8, 12}, B = {3, 5}.</li>\n<li><b>16</b> (last bit 0) → A full, d = 1 = G: double to G = 2. Split A by bit 1: 8 = ...00, 12 = ...00, 16 = ...00: all three go to entry 00 and entry 10's new bucket is empty, so A still overflows. A now has d = 2 = G: double again to G = 3 and split by bit 2: 8 = ...000, 16 = ...000 → entry 000; 12 = ...100 → entry 100.</li>\n<li>Directory (G = 3): 000 → {8, 16} (d = 3); 100 → {12} (d = 3); 010 and 110 → the empty bucket from step 2 (d = 2); 001, 011, 101, 111 → B {3, 5} (d = 1).</li>\n<li><b>7</b> = ...111 → B full, d = 1 &lt; 3: split by bit 1: 5 = ...01 stays (entries 001, 101); 3 = ...11 and 7 = ...11 go to a new bucket (entries 011, 111); both have d = 2.</li></ol>\n<div class=\"tw\"><table><tr><th>Entry</th><th>Bucket (d)</th></tr>\n<tr><td>000</td><td>{8, 16} (3)</td></tr><tr><td>001</td><td>{5} (2)</td></tr><tr><td>010</td><td>{ } (2)</td></tr><tr><td>011</td><td>{3, 7} (2)</td></tr>\n<tr><td>100</td><td>{12} (3)</td></tr><tr><td>101</td><td>{5} (2), same bucket as 001</td></tr><tr><td>110</td><td>{ } (2), same bucket as 010</td></tr><tr><td>111</td><td>{3, 7} (2), same bucket as 011</td></tr></table></div>\n<p class=\"ans\">Final global depth 3 with 5 buckets: {8, 16}, {12}, { }, {5}, {3, 7}.</p>"},
    {q: "Compare static hashing and extendible (dynamic) hashing. Why is extendible hashing preferred for large files stored on disk? (5 marks)", m: 5, ans: "<ul><li><b>Static hashing:</b> fixed number of slots m; when the file grows, chains/probe sequences lengthen and performance degrades; fixing it needs a full rehash of every record, which for a disk file means reading and rewriting the whole file.</li>\n<li><b>Extendible hashing:</b> the address space grows gradually; only the overflowing bucket is split and only its keys move; the directory (small, often kept in memory) doubles occasionally by copying pointers, not records.</li>\n<li>Search cost stays at 1 directory access + 1 bucket access regardless of file size.</li>\n<li>Space utilisation stays reasonable; no long overflow chains.</li>\n<li>Drawbacks: directory overhead; directory can double often if many keys share low-order bits; identical hash values beyond bucket capacity still need overflow handling.</li></ul>\n<p>Since disk accesses dominate cost, extendible hashing's guaranteed 2 accesses and local, incremental reorganisation make it suitable for large disk-resident files.</p>"},
    {q: "What is rehashing? When is it needed? Insert 13, 15, 6, 24 into a table of size 7 with h(k) = k mod 7 and linear probing, rehash when the load factor exceeds 0.5, then insert 23. Show both tables and explain why the amortised cost of insertion stays O(1). (8 marks)", m: 8, ans: String.raw`<p><b>Definition and when (2 marks).</b> Build a larger table (first prime after $2m$) and insert every key again with the new hash function. Needed when $\lambda$ passes the threshold, an insertion fails, or DELETED markers pile up.</p>
<p><b>Trace (4 marks).</b> 13 → 6, 15 → 1, 6 → 6 (full) → 0, 24 → 3: [6, 15, -, 24, -, -, 13], $\lambda = 4/7 = 0.57$. Rehash to 17: 6 → 6, 15 → 15, 24 → 7, 13 → 13. 23 → 6, 7 (full) → 8. $\lambda = 5/17 = 0.29$.</p>
<p><b>Amortised cost (2 marks).</b> A rehash at size $m$ costs $O(m)$ but follows about $m/4$ cheap insertions since the previous one; the moves form a geometric series below $2n$, so $n$ inserts cost $O(n)$. The program gives 254 placements for 100 keys.</p>`},
    {q: "Using extendible hashing with bucket capacity 2 and the last bits of the key, starting with global depth 1, insert 16, 4, 6, 22, 24, 10, 31, 7, 9, 20, 26. Show the directory and buckets after every directory doubling and give the final structure with local depths. (10 marks)", m: 10, ans: "<p><b>Doubling 1, at 6 (3 marks).</b> {16, 4} full with $d = G = 1$: $G = 2$; entry 00 → {16, 4}, entry 10 → {6}, entries 01, 11 → the empty odd bucket ($d = 1$). 22 joins 6.</p>\n<p><b>Doubling 2, at 24 (3 marks).</b> {16, 4} full with $d = G = 2$: $G = 3$; split on bit 2: 000 → {16, 24}, 100 → {4}. Other buckets keep their pointers (010 and 110 → {6, 22}).</p>\n<p><b>Splits without doubling (2 marks).</b> 10: {6, 22} ($d = 2$) splits on bit 2: 110 → {6, 22}, 010 → {10}. 9: odd bucket {31, 7} ($d = 1$) splits on bit 1: 011, 111 → {31, 7}; 001, 101 → {9}.</p>\n<p><b>Final (2 marks).</b> $G = 3$: 000 {16, 24} d3; 001, 101 {9} d2; 010 {10, 26} d3; 011, 111 {31, 7} d2; 100 {4, 20} d3; 110 {6, 22} d3.</p>"},
    {q: "Distinguish global depth and local depth in extendible hashing. State the insertion rules for the two cases of a full bucket, and show why the number of directory entries pointing to a bucket is 2^(G - d). (6 marks)", m: 6, ans: String.raw`<p><b>Definitions (2 marks).</b> Global depth $G$: number of hash bits used to index the directory ($2^G$ entries). Local depth $d$: number of low bits common to all keys of a bucket, $d \le G$.</p>
<p><b>Rules (2 marks).</b> Full and $d \lt G$: split the bucket into two of depth $d + 1$ using bit $d$ and re-point half its entries. Full and $d = G$: double the directory ($G + 1$), then split.</p>
<p><b>Pointer count (2 marks).</b> Entries whose last $d$ bits equal the bucket's pattern all lead to it; the remaining $G - d$ bits are free, giving $2^{G-d}$ entries. Example: in the final structure of worked example 5, {9} has $d = 2$ and 2 entries (001, 101).</p>`},
    {q: "Compare static hashing with rehashing and extendible (dynamic) hashing with respect to growth, search cost, memory and typical use. Give one situation where each is preferred. (6 marks)", m: 6, ans: String.raw`<p><b>Static with rehashing (2 marks).</b> Grows by rebuilding the whole table in $O(n)$; expected $O(1)$ search that depends on $\lambda$; no directory. Preferred for in-memory tables such as a symbol table or a dictionary, where a rare $O(n)$ pause is acceptable.</p>
<p><b>Extendible (2 marks).</b> Grows one bucket at a time; search in at most 2 disk accesses; needs a directory of $2^G$ pointers, which can double repeatedly for badly distributed keys. Preferred for large disk files and database indexes, where rewriting the whole file is too expensive.</p>
<p><b>Summary table or points (2 marks)</b> as in the comparison table of this lesson.</p>`}
  ]
});

