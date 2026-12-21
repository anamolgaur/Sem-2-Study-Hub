/* BAITE101 Module 4: Arithmetic and I/O (Hamacher, Vranesic, Zaky, 5th ed., chapters 6 and 4) */

COURSE.lessons.push({
  id: 'm4-1',
  mod: 4,
  title: 'Signed numbers, addition, subtraction and overflow',
  min: 40,
  hy: true,
  html: String.raw`
<p class="lead">Computers store negative numbers in 2's complement because then one adder circuit does both addition and subtraction. This lesson covers the three representations, the add/subtract rules (2's complement and your slides' signed-magnitude algorithm) and how to detect overflow.</p>

<div class="box exam"><p class="t">Where this sits in your exams</p>
<p>Module 4 is examined in <b>CAT-2</b> (Modules 3 and 4, 50 marks in 90 minutes) and again in the <b>FAT</b>. No CAT-2 paper was supplied, so the exam items below are <b>CAT-style</b>: short 2-to-5-mark representation and overflow numericals, and 10-mark "explain the hardware and trace" questions.</p></div>

<h2>Three ways to represent signed numbers</h2>
<div class="box def"><p class="t">Definitions</p>
<p>In all three, the leftmost bit is the <b>sign</b>: 0 for positive, 1 for negative. Positive numbers look the same in all three.</p>
<ul><li><b>Sign-magnitude</b>: sign bit, then the magnitude. $-5 = 1101$ (4 bits).</li>
<li><b>1's complement</b>: invert every bit of the positive number. $-5 = \overline{0101} = 1010$.</li>
<li><b>2's complement</b>: 1's complement plus 1. $-5 = 1010 + 1 = 1011$.</li></ul></div>
<div class="tw"><table><tr><th>$b_3b_2b_1b_0$</th><th>Sign-magnitude</th><th>1's complement</th><th>2's complement</th></tr>
<tr><td>0111</td><td class="g">+7</td><td class="g">+7</td><td class="g">+7</td></tr>
<tr><td>0101</td><td class="g">+5</td><td class="g">+5</td><td class="g">+5</td></tr>
<tr><td>0000</td><td class="g">+0</td><td class="g">+0</td><td class="g">0</td></tr>
<tr><td>1000</td><td class="r">$-0$</td><td class="r">$-7$</td><td class="r">$-8$</td></tr>
<tr><td>1010</td><td class="r">$-2$</td><td class="r">$-5$</td><td class="r">$-6$</td></tr>
<tr><td>1011</td><td class="r">$-3$</td><td class="r">$-4$</td><td class="r">$-5$</td></tr>
<tr><td>1111</td><td class="r">$-7$</td><td class="r">$-0$</td><td class="r">$-1$</td></tr></table></div>
<div class="box formula"><p class="t">Ranges and value for n bits</p>
<p>Sign-magnitude and 1's complement: $-(2^{n-1}-1)$ to $+(2^{n-1}-1)$, with two zeros.</p>
<p>2's complement: $-2^{n-1}$ to $+(2^{n-1}-1)$, one zero. 8 bits: $-128$ to $+127$.</p>
<p>Value of a 2's complement number (the sign bit has a <b>negative</b> weight):</p>
$$V = -b_{n-1}2^{n-1} + \sum_{i=0}^{n-2} b_i 2^i$$</div>

<svg viewBox="0 0 440 92" class="fig" role="img" aria-label="Bit weights of an 8-bit two's complement number: the sign bit weighs -128, the others +64 down to +1; 10111101 = -128+32+16+8+4+1 = -67">
<text x="10" y="20" font-size="12" class="t-mute">weight</text>
<rect x="70" y="28" width="44" height="30" rx="4" class="s-red f-red" stroke-width="2"/><text x="92" y="48" font-size="13" text-anchor="middle" class="t-red">1</text><text x="92" y="20" font-size="11" text-anchor="middle" class="t-red">&#8722;128</text>
<rect x="114" y="28" width="44" height="30" rx="4" class="s-blue f-blue" stroke-width="1.5"/><text x="136" y="48" font-size="13" text-anchor="middle" class="t-blue">0</text><text x="136" y="20" font-size="11" text-anchor="middle" class="t-blue">64</text>
<rect x="158" y="28" width="44" height="30" rx="4" class="s-blue f-blue" stroke-width="1.5"/><text x="180" y="48" font-size="13" text-anchor="middle" class="t-blue">1</text><text x="180" y="20" font-size="11" text-anchor="middle" class="t-blue">32</text>
<rect x="202" y="28" width="44" height="30" rx="4" class="s-blue f-blue" stroke-width="1.5"/><text x="224" y="48" font-size="13" text-anchor="middle" class="t-blue">1</text><text x="224" y="20" font-size="11" text-anchor="middle" class="t-blue">16</text>
<rect x="246" y="28" width="44" height="30" rx="4" class="s-blue f-blue" stroke-width="1.5"/><text x="268" y="48" font-size="13" text-anchor="middle" class="t-blue">1</text><text x="268" y="20" font-size="11" text-anchor="middle" class="t-blue">8</text>
<rect x="290" y="28" width="44" height="30" rx="4" class="s-blue f-blue" stroke-width="1.5"/><text x="312" y="48" font-size="13" text-anchor="middle" class="t-blue">1</text><text x="312" y="20" font-size="11" text-anchor="middle" class="t-blue">4</text>
<rect x="334" y="28" width="44" height="30" rx="4" class="s-blue f-blue" stroke-width="1.5"/><text x="356" y="48" font-size="13" text-anchor="middle" class="t-blue">0</text><text x="356" y="20" font-size="11" text-anchor="middle" class="t-blue">2</text>
<rect x="378" y="28" width="44" height="30" rx="4" class="s-blue f-blue" stroke-width="1.5"/><text x="400" y="48" font-size="13" text-anchor="middle" class="t-blue">1</text><text x="400" y="20" font-size="11" text-anchor="middle" class="t-blue">1</text>
<text x="246" y="82" font-size="12" text-anchor="middle" class="t-acc">&#8722;128 + 32 + 16 + 8 + 4 + 1 = &#8722;67</text>
</svg>

<p><b>Sign extension</b>: to widen a 2's complement number, copy the sign bit to the left. $-5$ in 4 bits is 1011; in 8 bits it is 1111 1011. This works because $-2^{n} + 2^{n-1} = -2^{n-1}$: the new 1 bits add exactly what the old sign bit loses.</p>

<div class="cards"><div class="card2 blue"><b>Sign-magnitude</b>Easy for people to read; two zeros; adding needs sign comparison and magnitude compare. Used for the mantissa in floating point.</div>
<div class="card2 amber"><b>1's complement</b>Negate by inverting; two zeros; addition needs an <b>end-around carry</b> (add the carry out back in).</div>
<div class="card2 green"><b>2's complement</b>One zero; one extra negative number; plain binary addition with the carry out ignored. Used for integers in every modern CPU.</div></div>

<div class="reveal"><button type="button" class="btn">Try it first: what is the 2's complement of 1000 in 4 bits?</button><div hidden><p>Invert: 0111; add 1: <b>1000</b> again. $-8$ has no positive partner in 4 bits ($+8$ needs 5 bits), so negating the most negative number overflows and gives itself back. The same happens with 1000 0000 ($-128$) in 8 bits.</p></div></div>

<h2>Addition and subtraction in 2's complement</h2>
<div class="box formula"><p class="t">Rules</p>
<ol><li>To add, add the $n$-bit numbers and <b>ignore the carry out</b> of the sign position.</li>
<li>To subtract $X - Y$, add $X$ and the 2's complement of $Y$: $X - Y = X + \overline{Y} + 1$.</li>
<li>The result is correct if it lies within the range; otherwise <b>overflow</b> has occurred.</li></ol></div>
<p>Hardware: an $n$-bit adder with an XOR gate on each $y_i$ input. A control line Add/Sub drives the XORs and $c_0$. When it is 1, each $y_i$ is inverted and $c_0 = 1$ adds the 1, giving $X + \overline{Y} + 1 = X - Y$.</p>
<svg viewBox="0 0 460 200" class="fig" role="img" aria-label="Adder-subtractor: each y input passes through an XOR gate controlled by the Add/Sub line, which also drives the carry-in c0 of the n-bit adder; overflow V is c_n XOR c_(n-1)">
<defs><marker id="m41a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="currentColor"/></marker></defs>
<text x="300" y="16" font-size="12" text-anchor="middle" class="t-blue">Y = y(n-1) ... y0</text>
<line x1="300" y1="22" x2="300" y2="44" stroke="currentColor" stroke-width="1.5" marker-end="url(#m41a)"/>
<rect x="240" y="46" width="120" height="34" rx="6" class="s-purple f-purple" stroke-width="2"/><text x="300" y="68" font-size="12" text-anchor="middle" class="t-purple">n XOR gates</text>
<line x1="300" y1="80" x2="300" y2="110" stroke="currentColor" stroke-width="1.5" marker-end="url(#m41a)"/><text x="308" y="100" font-size="11" class="t-purple">Y or Y'</text>
<text x="150" y="40" font-size="12" text-anchor="middle" class="t-blue">X</text>
<line x1="150" y1="46" x2="150" y2="110" stroke="currentColor" stroke-width="1.5" marker-end="url(#m41a)"/>
<rect x="100" y="112" width="270" height="40" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="235" y="137" font-size="13" text-anchor="middle" class="t-blue">n-bit adder</text>
<line x1="440" y1="63" x2="362" y2="63" class="s-amber" stroke-width="2" marker-end="url(#m41a)"/>
<line x1="440" y1="30" x2="440" y2="132" class="s-amber" stroke-width="2"/>
<line x1="440" y1="132" x2="372" y2="132" class="s-amber" stroke-width="2" marker-end="url(#m41a)"/>
<text x="436" y="24" font-size="11" text-anchor="end" class="t-amber">Add/Sub</text><text x="396" y="126" font-size="11" class="t-amber">c0</text>
<line x1="235" y1="152" x2="235" y2="180" stroke="currentColor" stroke-width="1.5" marker-end="url(#m41a)"/><text x="245" y="178" font-size="12" class="t-green">S = X &#177; Y</text>
<line x1="100" y1="132" x2="60" y2="132" stroke="currentColor" stroke-width="1.5" marker-end="url(#m41a)"/><text x="58" y="126" font-size="11" text-anchor="end" fill="currentColor">c_n</text>
<rect x="8" y="160" width="100" height="30" rx="6" class="s-red f-red" stroke-width="2"/><text x="58" y="180" font-size="11" text-anchor="middle" class="t-red">V = c_n &#8853; c_(n-1)</text>
<line x1="58" y1="138" x2="58" y2="158" class="s-red" stroke-width="1.5" marker-end="url(#m41a)"/>
</svg>

<p>Watch the adder/subtractor work, one stage at a time:</p>
<div class="steps">
<div class="st"><b>Problem.</b> Compute $5 - 7$ with a 4-bit adder/subtractor. X = 0101, Y = 0111, Add/Sub = 1. <span class="tag blue">X 0101</span> <span class="tag green">Y 0111</span> <span class="tag amber">Add/Sub 1</span></div>
<div class="st"><b>XOR row.</b> Each $y_i \oplus 1 = \overline{y_i}$, so the adder sees $\overline{Y}$ = 1000. Add/Sub also sets $c_0 = 1$. <span class="tag purple">Y' 1000</span> <span class="tag amber">c0 = 1</span></div>
<div class="st"><b>Bit 0.</b> $1 + 0 + c_0(1) = 10_2$: $s_0 = 0$, $c_1 = 1$.</div>
<div class="st"><b>Bit 1.</b> $0 + 0 + 1 = 1$: $s_1 = 1$, $c_2 = 0$.</div>
<div class="st"><b>Bit 2.</b> $1 + 0 + 0 = 1$: $s_2 = 1$, $c_3 = 0$.</div>
<div class="st"><b>Bit 3 (sign).</b> $0 + 1 + 0 = 1$: $s_3 = 1$, $c_4 = 0$.</div>
<div class="st"><b>Result.</b> S = 1110 = $-2$. Overflow $V = c_4 \oplus c_3 = 0 \oplus 0 = 0$, so the answer is valid: $5 - 7 = -2$. <span class="tag green">S 1110 = &#8722;2</span> <span class="tag green">V 0</span></div>
</div>

<h2>Overflow</h2>
<svg viewBox="0 0 440 250" class="fig" role="img" aria-label="4-bit two's complement number wheel: 0000 to 0111 are 0 to +7, 1000 to 1111 are -8 to -1; overflow happens when an addition crosses the boundary between 0111 and 1000">
<circle cx="170" cy="125" r="56" class="s-gray f-bg" stroke-width="1.5"/>
<circle cx="170.0" cy="47.0" r="4" class="d-green"/>
<text x="170.0" y="24.0" font-size="10" text-anchor="middle" class="t-green">0000</text>
<text x="170.0" y="64.0" font-size="10" text-anchor="middle" class="t-mute">0</text>
<circle cx="199.8" cy="52.9" r="4" class="d-green"/>
<text x="209.8" y="31.9" font-size="10" text-anchor="middle" class="t-green">0001</text>
<text x="194.5" y="68.9" font-size="10" text-anchor="middle" class="t-mute">+1</text>
<circle cx="225.2" cy="69.8" r="4" class="d-green"/>
<text x="243.5" y="54.5" font-size="10" text-anchor="middle" class="t-green">0010</text>
<text x="215.3" y="82.7" font-size="10" text-anchor="middle" class="t-mute">+2</text>
<circle cx="242.1" cy="95.2" r="4" class="d-green"/>
<text x="266.1" y="88.2" font-size="10" text-anchor="middle" class="t-green">0011</text>
<text x="229.1" y="103.5" font-size="10" text-anchor="middle" class="t-mute">+3</text>
<circle cx="248.0" cy="125.0" r="4" class="d-green"/>
<text x="274.0" y="128.0" font-size="10" text-anchor="middle" class="t-green">0100</text>
<text x="234.0" y="128.0" font-size="10" text-anchor="middle" class="t-mute">+4</text>
<circle cx="242.1" cy="154.8" r="4" class="d-green"/>
<text x="266.1" y="167.8" font-size="10" text-anchor="middle" class="t-green">0101</text>
<text x="229.1" y="152.5" font-size="10" text-anchor="middle" class="t-mute">+5</text>
<circle cx="225.2" cy="180.2" r="4" class="d-green"/>
<text x="243.5" y="201.5" font-size="10" text-anchor="middle" class="t-green">0110</text>
<text x="215.3" y="173.3" font-size="10" text-anchor="middle" class="t-mute">+6</text>
<circle cx="199.8" cy="197.1" r="4" class="d-green"/>
<text x="209.8" y="224.1" font-size="10" text-anchor="middle" class="t-green">0111</text>
<text x="194.5" y="187.1" font-size="10" text-anchor="middle" class="t-mute">+7</text>
<circle cx="170.0" cy="203.0" r="4" class="d-red"/>
<text x="170.0" y="232.0" font-size="10" text-anchor="middle" class="t-red">1000</text>
<text x="170.0" y="192.0" font-size="10" text-anchor="middle" class="t-mute">-8</text>
<circle cx="140.2" cy="197.1" r="4" class="d-red"/>
<text x="130.2" y="224.1" font-size="10" text-anchor="middle" class="t-red">1001</text>
<text x="145.5" y="187.1" font-size="10" text-anchor="middle" class="t-mute">-7</text>
<circle cx="114.8" cy="180.2" r="4" class="d-red"/>
<text x="96.5" y="201.5" font-size="10" text-anchor="middle" class="t-red">1010</text>
<text x="124.7" y="173.3" font-size="10" text-anchor="middle" class="t-mute">-6</text>
<circle cx="97.9" cy="154.8" r="4" class="d-red"/>
<text x="73.9" y="167.8" font-size="10" text-anchor="middle" class="t-red">1011</text>
<text x="110.9" y="152.5" font-size="10" text-anchor="middle" class="t-mute">-5</text>
<circle cx="92.0" cy="125.0" r="4" class="d-red"/>
<text x="66.0" y="128.0" font-size="10" text-anchor="middle" class="t-red">1100</text>
<text x="106.0" y="128.0" font-size="10" text-anchor="middle" class="t-mute">-4</text>
<circle cx="97.9" cy="95.2" r="4" class="d-red"/>
<text x="73.9" y="88.2" font-size="10" text-anchor="middle" class="t-red">1101</text>
<text x="110.9" y="103.5" font-size="10" text-anchor="middle" class="t-mute">-3</text>
<circle cx="114.8" cy="69.8" r="4" class="d-red"/>
<text x="96.5" y="54.5" font-size="10" text-anchor="middle" class="t-red">1110</text>
<text x="124.7" y="82.7" font-size="10" text-anchor="middle" class="t-mute">-2</text>
<circle cx="140.2" cy="52.9" r="4" class="d-red"/>
<text x="130.2" y="31.9" font-size="10" text-anchor="middle" class="t-red">1111</text>
<text x="145.5" y="68.9" font-size="10" text-anchor="middle" class="t-mute">-1</text>
<line x1="180.5" y1="178.0" x2="192.6" y2="238.8" class="s-amber" stroke-width="3"/>
<line x1="159.5" y1="72.0" x2="147.4" y2="11.2" class="s-gray" stroke-width="2" stroke-dasharray="4 3"/>
<text x="170" y="121" font-size="11" text-anchor="middle" class="t-acc">add = move clockwise</text>
<text x="170" y="137" font-size="11" text-anchor="middle" class="t-acc">subtract = anticlockwise</text>
<rect x="294" y="30" width="130" height="190" rx="8" class="s-gray f-bg" stroke-width="1"/>
<circle cx="306" cy="52" r="5" class="d-green"/><text x="316" y="56" font-size="11" class="t-green">0000-0111: 0 to +7</text>
<circle cx="306" cy="76" r="5" class="d-red"/><text x="316" y="80" font-size="11" class="t-red">1000-1111: -8 to -1</text>
<line x1="300" y1="100" x2="312" y2="100" class="s-amber" stroke-width="3"/><text x="316" y="104" font-size="11" class="t-amber">overflow edge</text>
<line x1="300" y1="124" x2="312" y2="124" class="s-gray" stroke-width="2" stroke-dasharray="4 3"/><text x="316" y="128" font-size="11" class="t-mute">carry-out edge</text>
<text x="300" y="152" font-size="11" fill="currentColor">Crossing the amber</text>
<text x="300" y="167" font-size="11" fill="currentColor">line = overflow (V=1).</text>
<text x="300" y="182" font-size="11" fill="currentColor">Crossing the dashed</text>
<text x="300" y="197" font-size="11" fill="currentColor">line only makes a</text>
<text x="300" y="212" font-size="11" fill="currentColor">carry out: harmless.</text>
</svg>
<div class="box formula"><p class="t">Detecting overflow</p>
<ul><li>Overflow can only happen when two numbers of the <b>same sign</b> are added; it shows up as a result with the <b>opposite sign</b>.</li>
<li>In hardware: $V = c_n \oplus c_{n-1}$ (carry into the sign bit differs from carry out of it).</li>
<li>Equivalently $V = x_{n-1}y_{n-1}\overline{s_{n-1}} + \overline{x_{n-1}}\,\overline{y_{n-1}}s_{n-1}$.</li></ul>
<p>The carry-out $c_n$ alone does <b>not</b> indicate overflow in signed arithmetic. (For <b>unsigned</b> numbers, $c_n = 1$ after an addition does mean the result is too big.)</p></div>
<div class="box def"><p class="t">Why $c_n \oplus c_{n-1}$ works</p>
<p>Two positives ($x_{n-1} = y_{n-1} = 0$): $c_n$ is always 0, and the result goes wrong exactly when a carry $c_{n-1} = 1$ enters the sign bit and makes it 1. Two negatives ($x_{n-1} = y_{n-1} = 1$): $c_n$ is always 1, and the result is wrong exactly when $c_{n-1} = 0$ leaves the sign bit 0. Opposite signs: $c_n = c_{n-1}$ always, so $V = 0$. In every case overflow $\iff c_n \ne c_{n-1}$.</p></div>

<div class="tw"><table><tr><th class="l">Case (4 bits)</th><th>Sum bits</th><th>$c_4$</th><th>$c_3$</th><th>V</th><th class="l">Verdict</th></tr>
<tr><td class="l">$(+7)+(-3)$</td><td>0100</td><td>1</td><td>1</td><td class="g">0</td><td class="l g">+4, correct (carry out ignored)</td></tr>
<tr><td class="l">$(+7)+(+1)$</td><td>1000</td><td>0</td><td>1</td><td class="r">1</td><td class="l r">reads $-8$: overflow</td></tr>
<tr><td class="l">$(-3)+(-6)$</td><td>0111</td><td>1</td><td>0</td><td class="r">1</td><td class="l r">reads $+7$: overflow</td></tr>
<tr><td class="l">$(-1)+(-1)$</td><td>1110</td><td>1</td><td>1</td><td class="g">0</td><td class="l g">$-2$, correct</td></tr>
<tr><td class="l">$(+5)+(-7)$</td><td>1110</td><td>0</td><td>0</td><td class="g">0</td><td class="l g">$-2$, correct</td></tr></table></div>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Using 4-bit 2's complement, compute (a) $(+7)+(-3)$, (b) $(+2)-(+5)$, (c) $(-5)+(-4)$. Check each for overflow.</p>
<p class="sol">Solution</p>
<ol><li>(a) $0111 + 1101 = 1\,0100$. Ignore the carry: $0100 = +4$. $c_4 = 1$, $c_3 = 1$, so $V = 0$. Correct.</li>
<li>(b) $+5 = 0101$, its 2's complement is 1011. $0010 + 1011 = 1101 = -3$. $c_4 = 0, c_3 = 0$, no overflow.</li>
<li>(c) $1011 + 1100 = 1\,0111$. Result $0111 = +7$: two negatives gave a positive. $c_4 = 1$, $c_3 = 0$, so $V = 1$: overflow ($-9$ is outside $-8..+7$).</li></ol>
<p class="ans">Answer: +4, $-3$, overflow.</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Add $106$ and $59$ as 8-bit 2's complement numbers and comment.</p>
<p class="sol">Solution</p>
<ol><li>$106 = 0110\,1010$, $59 = 0011\,1011$.</li>
<li>Sum $= 1010\,0101$, carry out $c_8 = 0$; carry into the sign bit $c_7 = 1$.</li>
<li>$V = c_8 \oplus c_7 = 1$. The result reads as $-91$, but the true sum 165 exceeds $+127$.</li></ol>
<p class="ans">Answer: overflow. Note there is no carry out, yet the signed result is wrong.</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Represent $-6$ in 8-bit sign-magnitude, 1's complement and 2's complement.</p>
<p class="sol">Solution</p>
<ol><li>$+6 = 0000\,0110$.</li><li>Sign-magnitude: $1000\,0110$.</li><li>1's complement: $1111\,1001$.</li><li>2's complement: $1111\,1010$.</li></ol>
<p class="ans">Answer: 10000110, 11111001, 11111010.</p></div>

<div class="wex"><p class="lab">Worked example 4 (from your class slides: problem list)</p>
<p class="q">Represent $-67$ in sign-magnitude, 1's complement and 2's complement form (8 bits).</p>
<p class="sol">Solution</p>
<ol><li>$67 = 64 + 2 + 1 = 0100\,0011_2$.</li>
<li>Sign-magnitude: set the sign bit: $1100\,0011$.</li>
<li>1's complement: invert every bit of $+67$: $1011\,1100$.</li>
<li>2's complement: 1's complement + 1: $1011\,1101$. Check: $-128 + 32 + 16 + 8 + 4 + 1 = -67$.</li></ol>
<p class="ans">Answer: 11000011, 10111100, 10111101.</p></div>

<div class="wex"><p class="lab">Worked example 5 (1's complement and the end-around carry)</p>
<p class="q">Add in 4-bit 1's complement: (a) $(+6)+(-3)$, (b) $(-2)+(-5)$.</p>
<p class="sol">Solution</p>
<ol><li>(a) $+6 = 0110$, $-3 = \overline{0011} = 1100$. $0110 + 1100 = 1\,0010$. There is a carry out, so add it back in (end-around carry): $0010 + 1 = 0011 = +3$.</li>
<li>(b) $-2 = 1101$, $-5 = 1010$. $1101 + 1010 = 1\,0111$; end-around carry: $0111 + 1 = 1000$, which is $-7$ in 1's complement (invert: 0111 = 7).</li>
<li>The extra add makes 1's complement addition slower: in the worst case the end-around carry ripples through the whole adder a second time.</li></ol>
<p class="ans">Answer: (a) 0011 = +3, (b) 1000 = $-7$.</p></div>

<div class="wex"><p class="lab">Worked example 6 (overflow with no carry out, and carry out with no overflow)</p>
<p class="q">In 8-bit 2's complement compute (a) $(+100)+(+50)$ and (b) $(-16)+(-16)$. Give $c_8$, $c_7$ and V.</p>
<p class="sol">Solution</p>
<ol><li>(a) $0110\,0100 + 0011\,0010 = 1001\,0110$. $c_8 = 0$, $c_7 = 1$, $V = 1$. The pattern reads $-106$; the true answer 150 does not fit.</li>
<li>(b) $1111\,0000 + 1111\,0000 = 1\,1110\,0000$. $c_8 = 1$, $c_7 = 1$, $V = 0$. Drop the carry: $1110\,0000 = -32$, correct.</li></ol>
<p class="ans">Answer: (a) overflow although $c_8 = 0$; (b) no overflow although $c_8 = 1$. Only $c_8 \oplus c_7$ tells the truth.</p></div>

<div class="tool"><p class="tt">Signed adder and overflow checker <span>n-bit 2's complement, shows every carry</span></p>
<div class="row"><label>Bits n <input data-x="n" type="number" value="8" min="2" max="16"></label>
<label>X <input data-x="x" type="number" value="100"></label>
<select data-x="op"><option value="+">X + Y</option><option value="-">X &#8722; Y</option></select>
<label>Y <input data-x="y" type="number" value="50"></label>
<button class="btn p" data-x="go" type="button">Compute</button></div>
<div class="out" data-x="out"></div></div>

<h2>Signed-magnitude addition and subtraction (your slides, Mano)</h2>
<p>Your arithmetic slides follow Mano's <i>Computer System Architecture</i>. With signed-magnitude numbers the sign and the magnitude are handled separately, exactly as you do on paper.</p>
<div class="box formula"><p class="t">Algorithm</p>
<ul><li>Add: if the signs of A and B are the <b>same</b>, add the magnitudes and give the result the sign of A. If the signs <b>differ</b>, subtract the smaller magnitude from the larger.</li>
<li>Subtract: change the sign of B, then use the add rule. So subtraction with <b>different</b> signs adds magnitudes, and with the <b>same</b> signs subtracts them.</li>
<li>When magnitudes are subtracted: result sign = sign of A if $A &gt; B$, the complement of A's sign if $A &lt; B$; if $A = B$ the result is $+0$ (sign made positive).</li></ul></div>
<div class="tw"><table><tr><th class="l">Operation</th><th>Add magnitudes</th><th>Subtract: $A&gt;B$</th><th>Subtract: $A&lt;B$</th><th>Subtract: $A=B$</th></tr>
<tr><td class="l">$(+A)+(+B)$</td><td class="g">$+(A+B)$</td><td></td><td></td><td></td></tr>
<tr><td class="l">$(+A)+(-B)$</td><td></td><td class="b">$+(A-B)$</td><td class="y">$-(B-A)$</td><td class="p">$+(A-B)$</td></tr>
<tr><td class="l">$(-A)+(+B)$</td><td></td><td class="b">$-(A-B)$</td><td class="y">$+(B-A)$</td><td class="p">$+(A-B)$</td></tr>
<tr><td class="l">$(-A)+(-B)$</td><td class="g">$-(A+B)$</td><td></td><td></td><td></td></tr>
<tr><td class="l">$(+A)-(+B)$</td><td></td><td class="b">$+(A-B)$</td><td class="y">$-(B-A)$</td><td class="p">$+(A-B)$</td></tr>
<tr><td class="l">$(+A)-(-B)$</td><td class="g">$+(A+B)$</td><td></td><td></td><td></td></tr>
<tr><td class="l">$(-A)-(+B)$</td><td class="g">$-(A+B)$</td><td></td><td></td><td></td></tr>
<tr><td class="l">$(-A)-(-B)$</td><td></td><td class="b">$-(A-B)$</td><td class="y">$+(B-A)$</td><td class="p">$+(A-B)$</td></tr></table></div>
<div class="box def"><p class="t">Hardware and flowchart (Mano)</p>
<p>Registers: A and B hold the magnitudes, $A_s$ and $B_s$ the signs; E holds the adder's output carry; AVF is the add-overflow flag. A complementer and parallel adder, controlled by mode M, compute $A + B$ (M = 0) or $A + \overline{B} + 1$ (M = 1).</p>
<ol><li>Compare signs with $A_s \oplus B_s$ (for subtract, the test is inverted). If magnitudes are to be <b>added</b>: $EA \leftarrow A + B$, $AVF \leftarrow E$.</li>
<li>If magnitudes are to be <b>subtracted</b>: $EA \leftarrow A + \overline{B} + 1$, $AVF \leftarrow 0$.</li>
<li>If $E = 1$ then $A \ge B$: the result in A is correct; if also $A = 0$, set $A_s \leftarrow 0$ (no $-0$).</li>
<li>If $E = 0$ then $A &lt; B$: A holds the 2's complement of the answer, so $A \leftarrow \overline{A} + 1$ and $A_s \leftarrow \overline{A_s}$.</li></ol>
<p>With 2's complement numbers the hardware is simpler: <b>AC</b> and <b>BR</b> registers, a complementer and parallel adder, and overflow flip-flop <b>V</b>. Add: $AC \leftarrow AC + BR$; subtract: $AC \leftarrow AC + \overline{BR} + 1$; in both, $V \leftarrow$ overflow.</p></div>

<svg viewBox="0 0 460 250" class="fig" role="img" aria-label="Flowchart of Mano's signed-magnitude add and subtract: compare signs, then either add magnitudes and set AVF from E, or subtract magnitudes and use E to decide whether to complement A and flip its sign">
<defs><marker id="m41b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="currentColor"/></marker></defs>
<rect x="150" y="6" width="160" height="30" rx="14" class="s-acc f-acc" stroke-width="2"/><text x="230" y="26" font-size="12" text-anchor="middle" class="t-acc">Add or Subtract?</text>
<line x1="230" y1="36" x2="230" y2="52" stroke="currentColor" stroke-width="1.5" marker-end="url(#m41b)"/>
<polygon points="230,54 330,80 230,106 130,80" class="s-amber f-amber" stroke-width="2"/><text x="230" y="78" font-size="11" text-anchor="middle" class="t-amber">signs make it</text><text x="230" y="92" font-size="11" text-anchor="middle" class="t-amber">add or subtract?</text>
<line x1="130" y1="80" x2="80" y2="80" stroke="currentColor" stroke-width="1.5"/><line x1="80" y1="80" x2="80" y2="124" stroke="currentColor" stroke-width="1.5" marker-end="url(#m41b)"/><text x="104" y="74" font-size="11" text-anchor="middle" class="t-green">add mags</text>
<line x1="330" y1="80" x2="370" y2="80" stroke="currentColor" stroke-width="1.5"/><line x1="370" y1="80" x2="370" y2="124" stroke="currentColor" stroke-width="1.5" marker-end="url(#m41b)"/><text x="356" y="74" font-size="11" text-anchor="middle" class="t-blue">sub mags</text>
<rect x="10" y="126" width="140" height="44" rx="6" class="s-green f-green" stroke-width="2"/><text x="80" y="145" font-size="11" text-anchor="middle" class="t-green">EA &#8592; A + B</text><text x="80" y="161" font-size="11" text-anchor="middle" class="t-green">AVF &#8592; E</text>
<rect x="300" y="126" width="140" height="44" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="370" y="145" font-size="11" text-anchor="middle" class="t-blue">EA &#8592; A + B' + 1</text><text x="370" y="161" font-size="11" text-anchor="middle" class="t-blue">AVF &#8592; 0</text>
<line x1="370" y1="170" x2="370" y2="184" stroke="currentColor" stroke-width="1.5" marker-end="url(#m41b)"/>
<polygon points="370,186 420,206 370,226 320,206" class="s-amber f-amber" stroke-width="2"/><text x="370" y="210" font-size="11" text-anchor="middle" class="t-amber">E = 1?</text>
<line x1="320" y1="206" x2="200" y2="206" stroke="currentColor" stroke-width="1.5" marker-end="url(#m41b)"/><text x="300" y="200" font-size="10" text-anchor="end" class="t-red">E = 0 (A &lt; B)</text>
<rect x="60" y="190" width="138" height="34" rx="6" class="s-red f-red" stroke-width="2"/><text x="129" y="205" font-size="11" text-anchor="middle" class="t-red">A &#8592; A' + 1</text><text x="129" y="219" font-size="11" text-anchor="middle" class="t-red">As &#8592; As'</text>
<line x1="370" y1="226" x2="370" y2="236" stroke="currentColor" stroke-width="1.5"/><text x="230" y="246" font-size="10" class="t-green">E = 1: A is correct (if A = 0, As &#8592; 0)</text>
</svg>

<div class="wex"><p class="lab">Worked example 7 (slide algorithm)</p>
<p class="q">Using the signed-magnitude algorithm with 4-bit magnitudes, compute (a) $(+9) - (+13)$ and (b) $(-6) + (+11)$. Show E, A and $A_s$.</p>
<p class="sol">Solution</p>
<ol><li>(a) $A_s = 0$, A = 1001; $B_s = 0$, B = 1101. Subtract with equal signs: subtract magnitudes.</li>
<li>$EA \leftarrow A + \overline{B} + 1 = 1001 + 0010 + 1 = 0\,1100$, so E = 0, meaning $A &lt; B$.</li>
<li>Correct the result: $A \leftarrow \overline{1100} + 1 = 0011 + 1 = 0100$; $A_s \leftarrow \overline{0} = 1$. Result $-4$.</li>
<li>(b) $A_s = 1$, A = 0110; $B_s = 0$, B = 1011. Add with different signs: subtract magnitudes.</li>
<li>$EA \leftarrow 0110 + 0100 + 1 = 0\,1011$, so E = 0 ($A &lt; B$).</li>
<li>$A \leftarrow \overline{1011} + 1 = 0101$; $A_s \leftarrow \overline{1} = 0$. Result $+5$.</li></ol>
<p class="ans">Answer: (a) $A_s$ = 1, A = 0100, i.e. $-4$; (b) $A_s$ = 0, A = 0101, i.e. $+5$.</p></div>

<div class="wex"><p class="lab">Worked example 8 (slide algorithm, E = 1 case and AVF)</p>
<p class="q">With 4-bit magnitudes compute (a) $(-12) - (-7)$ and (b) $(+5) - (-9)$ by the signed-magnitude algorithm.</p>
<p class="sol">Solution</p>
<ol><li>(a) $A_s = 1$, A = 1100; $B_s = 1$, B = 0111. Subtract with equal signs: subtract magnitudes. $EA \leftarrow 1100 + 1000 + 1 = 1\,0101$.</li>
<li>E = 1, so $A \ge B$ and A = 0101 is already correct; $A_s$ stays 1. Result $-5$.</li>
<li>(b) $A_s = 0$, A = 0101; $B_s = 1$, B = 1001. Subtract with different signs: add magnitudes. $EA \leftarrow 0101 + 1001 = 0\,1110$; $AVF \leftarrow E = 0$.</li>
<li>No magnitude overflow; result $A_s = 0$, A = 1110 = $+14$.</li></ol>
<p class="ans">Answer: (a) $-5$ (E = 1, no correction); (b) $+14$ (AVF = 0).</p></div>

<div class="box tip"><p class="t">Exam tip: how to lay out a representation or overflow answer</p>
<ul><li>Write the positive value in binary first, then each form underneath, lined up by bit position.</li>
<li>For every addition, write the carries above the sum and circle $c_n$ and $c_{n-1}$. State V and the decimal check in one line ("$-45 + (-90) = -135 &lt; -128$, overflow").</li>
<li>For the Mano algorithm, show a small table of E, A, $A_s$ and AVF; examiners award marks for the flag values.</li></ul></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Treating the carry out as overflow. For signed numbers use $c_n \oplus c_{n-1}$ or the sign rule.</li>
<li>Forgetting the +1 when forming the 2's complement.</li>
<li>Sign-extending with zeros. Copy the sign bit.</li>
<li>Saying the 4-bit 2's complement range is $-7$ to $+7$. It is $-8$ to $+7$.</li>
<li>Forgetting the end-around carry in 1's complement addition.</li>
<li>In the signed-magnitude algorithm, reading E = 1 as overflow after a <b>subtraction</b> of magnitudes. There E = 1 just means $A \ge B$; AVF is set only when magnitudes are added.</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Range of n-bit 2's complement</div><div class="bk">$-2^{n-1}$ to $2^{n-1}-1$; 8 bits: $-128$ to $+127$.</div></div>
<div class="flip"><div class="fr">How to form the 2's complement</div><div class="bk">Invert every bit, then add 1 (or: copy bits up to and including the first 1 from the right, invert the rest).</div></div>
<div class="flip"><div class="fr">Overflow test in hardware</div><div class="bk">$V = c_n \oplus c_{n-1}$: carry into the sign bit differs from the carry out.</div></div>
<div class="flip"><div class="fr">When can overflow never happen?</div><div class="bk">When the two numbers being added have opposite signs.</div></div>
<div class="flip"><div class="fr">How does one adder also subtract?</div><div class="bk">XOR each $y_i$ with Add/Sub and feed Add/Sub into $c_0$: $X + \overline{Y} + 1$.</div></div>
<div class="flip"><div class="fr">End-around carry</div><div class="bk">In 1's complement addition, a carry out of the sign bit is added back into the LSB.</div></div>
<div class="flip"><div class="fr">Mano: E after $A + \overline{B} + 1$</div><div class="bk">E = 1: $A \ge B$, result correct. E = 0: $A &lt; B$, so $A \leftarrow \overline{A}+1$ and flip $A_s$.</div></div>
<div class="flip"><div class="fr">Sign extension of 1011 to 8 bits</div><div class="bk">1111 1011 (copy the sign bit); still $-5$.</div></div>
</div>
`,
  quiz: [
    {q: '-67 in 8-bit 1\'s complement is', o: ['11000011', '10111100', '10111101', '01000011'], a: 1, w: 'Invert every bit of 01000011 to get 10111100. 11000011 is sign-magnitude, 10111101 is 2\'s complement, 01000011 is +67.'},
    {q: '8-bit 2\'s complement of -20 is', o: ['10010100', '11101011', '11101100', '00010100'], a: 2, w: '20 = 00010100; invert 11101011; add 1: 11101100. 10010100 is sign-magnitude, 11101011 is only the 1\'s complement, 00010100 is +20.'},
    {q: 'Range of 6-bit 2\'s complement numbers', o: ['-31 to +31', '-32 to +31', '-31 to +32', '-64 to +63'], a: 1, w: String.raw`$-2^5$ to $2^5-1$. $-31$ to $+31$ is the 1's complement or sign-magnitude range; $-64$ to $+63$ needs 7 bits.`},
    {q: 'In 4 bits, 0110 + 0011 gives', o: ['+9, no overflow', '1001, overflow', '1001, no overflow', '0001, overflow'], a: 1, w: '6 + 3 = 9 > 7; the pattern 1001 reads as -7, so two positives gave a negative: overflow. +9 cannot be held in 4 bits at all.'},
    {q: 'Overflow is detected by', o: [String.raw`$c_n$ alone`, String.raw`$c_n \oplus c_{n-1}$`, String.raw`$c_0$`, 'The parity of the result'], a: 1, w: String.raw`Carry into and out of the sign bit differ. $c_n$ alone is the unsigned overflow test; $c_0$ is the carry-in; parity has nothing to do with range.`},
    {q: 'In Mano\'s signed-magnitude subtract, after EA = A + B\' + 1 the flag E = 0 means', o: ['Overflow', 'A < B, so A must be complemented and the sign flipped', 'A = B', 'A > B, the result is correct'], a: 1, w: 'No end carry means the magnitude of B was larger; A holds the 2\'s complement of the answer. E = 1 would mean A >= B; AVF is only set when magnitudes are added.'},
    {q: 'Which representation has a single zero?', o: ['Sign-magnitude', '1\'s complement', '2\'s complement', 'All three'], a: 2, w: 'Only 2\'s complement has one zero pattern. Sign-magnitude has 1000 (-0) and 1\'s complement has 1111 (-0).'},
    {q: 'Sign-extending 1010 (4-bit) to 8 bits gives', o: ['00001010', '11111010', '10001010', '10100000'], a: 1, w: 'Copy the sign bit 1 into the new positions. 00001010 changes the value to +10; 10001010 is sign-magnitude style; 10100000 is a left shift.'},
    {q: 'In 4-bit 1\'s complement, (-2) + (-5) gives', o: ['1000 (-7)', '0111 (+7)', '1001 (-6)', 'Overflow'], a: 0, w: '1101 + 1010 = 1 0111; add the end-around carry: 1000 = -7. 0111 is what you get if you forget the end-around carry; -7 is in range so there is no overflow.'},
    {q: 'The 8-bit 2\'s complement pattern 10000001 has the value', o: ['-1', '-127', '+129', '-126'], a: 1, w: '-128 + 1 = -127. -1 would be 11111111; +129 is the unsigned reading; -126 is 10000010.'},
    {q: 'Negating -8 (1000) in 4-bit 2\'s complement gives', o: ['0111', '1000', '0000', '1001'], a: 1, w: 'Invert to 0111, add 1: 1000 again. +8 is out of range, so the negation overflows. 0111 is just the 1\'s complement step.'},
    {q: 'Spot the error: "0111 + 0001 = 1000 in 4-bit 2\'s complement. There is no carry out, so the result -8 is correct."', o: ['The statement is right', 'Wrong: c3 = 1 and c4 = 0, so V = 1 and the true +8 overflowed', 'Wrong: the sum is 0000', 'Wrong: the sum is +8 in range'], a: 1, w: 'Carry into the sign bit is 1 and carry out is 0: they differ, so V = 1. The absence of carry out proves nothing for signed numbers; +8 is out of range.'},
    {q: 'With Add/Sub = 1 and Y = 0101, the adder receives', o: ['0101 with c0 = 0', '1010 with c0 = 1', '1011 with c0 = 0', '1010 with c0 = 0'], a: 1, w: 'The XOR gates invert Y to 1010 and the same control sets c0 = 1, giving X + Y\' + 1. Feeding 1011 directly would need a separate incrementer.'},
    {q: '8-bit: 11110000 + 11110000 gives', o: ['11100000, no overflow', '11100000, overflow', '01100000, overflow', '111100000, no overflow'], a: 0, w: '-16 + -16 = -32 = 11100000. c8 = 1 and c7 = 1, so V = 0. The 9-bit answer keeps the carry, which must be dropped.'},
    {q: 'Which addition can never overflow?', o: ['Two positive numbers', 'Two negative numbers', 'A positive and a negative number', 'Any number plus zero minus one'], a: 2, w: 'The sum of numbers with opposite signs lies between them, so it is always in range. Same-sign additions can overflow.'}
  ],
  exam: [
    {q: 'Explain sign-magnitude, 1\'s complement and 2\'s complement representations with a 4-bit table. Why is 2\'s complement preferred? Design an n-bit adder/subtractor with overflow detection.', m: 10, ans: String.raw`<p><b>Representations (3 marks).</b> Definitions as in the lesson, with the 4-bit table (0111 = +7 in all; 1000 = $-0$, $-7$, $-8$; 1111 = $-7$, $-0$, $-1$). Ranges: $\pm(2^{n-1}-1)$ with two zeros, versus $-2^{n-1}$ to $2^{n-1}-1$ with one zero.</p>
<p><b>Why 2's complement (2 marks).</b> One zero; addition and subtraction use one plain binary adder with the carry out ignored (1's complement needs an end-around carry, sign-magnitude needs comparison and a separate subtractor); sign extension is easy.</p>
<p><b>Adder/subtractor (3 marks).</b> n full adders in ripple (or a CLA); each $y_i$ passes through an XOR gate with the Add/Sub control; the same control goes to $c_0$. Add/Sub = 0 gives $X+Y$; = 1 gives $X+\overline{Y}+1 = X-Y$.</p>
<p><b>Overflow (2 marks).</b> $V = c_n \oplus c_{n-1}$; example: $0111 + 0001 = 1000$ with $c_4 = 0$, $c_3 = 1$, V = 1; and $0111 + 1101 = 0100$ with $c_4 = c_3 = 1$, V = 0.</p>`},
    {q: 'Perform using 8-bit 2\'s complement and state whether overflow occurs: (a) $(-45) + (-90)$, (b) $(+75) - (-20)$, (c) $(-100) - (+30)$.', m: 6, ans: String.raw`<p>(a) $-45 = 11010011$, $-90 = 10100110$; sum $= 1\,01111001$ → $01111001 = +121$: two negatives gave a positive → overflow (true $-135 < -128$). $c_8 = 1$, $c_7 = 0$.</p>
<p>(b) $+75 = 01001011$; subtracting $-20$ means adding $+20 = 00010100$; sum $= 01011111 = +95$; no carries out of bits 6 and 7, no overflow.</p>
<p>(c) $-100 = 10011100$; $-30 = 11100010$; sum $= 1\,01111110$ → $01111110 = +126$ → overflow (true $-130$). $c_8 = 1$, $c_7 = 0$.</p>`},
    {q: 'Represent $+45$ and $-67$ in 8-bit sign-magnitude, 1\'s complement and 2\'s complement. Then compute $45 - 67$ in 2\'s complement and check the result.', m: 5, ans: String.raw`<p>$+45 = 0010\,1101$ in all three forms.</p>
<p>$-67$: sign-magnitude $1100\,0011$; 1's complement $1011\,1100$; 2's complement $1011\,1101$.</p>
<p>$45 - 67 = 45 + (-67)$: $0010\,1101 + 1011\,1101 = 1110\,1010$, no carry out, $c_8 = c_7 = 0$ so V = 0.</p>
<p>Check: $1110\,1010$ → invert $0001\,0101$, add 1 → $0001\,0110 = 22$, so the result is $-22$. Correct.</p>`},
    {q: 'Prove that overflow in 2\'s complement addition occurs if and only if $c_n \ne c_{n-1}$. Give the equivalent expression in terms of the sign bits.', m: 5, ans: String.raw`<p>Let the sign bits be $x = x_{n-1}$, $y = y_{n-1}$ and the carry into the sign position $c = c_{n-1}$. Then $s_{n-1} = x \oplus y \oplus c$ and $c_n = xy + xc + yc$.</p>
<ul><li>$x = y = 0$: $c_n = 0$, $s_{n-1} = c$. Two positives overflow exactly when the result looks negative, i.e. $c = 1$; then $c_n = 0 \ne c_{n-1} = 1$.</li>
<li>$x = y = 1$: $c_n = 1$, $s_{n-1} = c$. Two negatives overflow exactly when the result looks positive, i.e. $c = 0$; then $c_n = 1 \ne c_{n-1} = 0$.</li>
<li>$x \ne y$: $c_n = c$, so $c_n = c_{n-1}$ always, and opposite signs never overflow.</li></ul>
<p>Hence $V = c_n \oplus c_{n-1}$. In terms of signs: $V = x_{n-1}y_{n-1}\overline{s_{n-1}} + \overline{x_{n-1}}\,\overline{y_{n-1}}s_{n-1}$.</p>`},
    {q: 'Draw the flowchart of the signed-magnitude addition and subtraction algorithm (Mano) and use it, with 4-bit magnitudes, to compute (a) $(-12) - (-7)$, (b) $(+5) - (-9)$, (c) $(+9) - (+13)$.', m: 10, ans: String.raw`<p><b>Flowchart (4 marks).</b> Start with operation add or subtract. For subtract, compare signs with $A_s \oplus B_s$ inverted; for add, with $A_s \oplus B_s$. Equal effective signs: $EA \leftarrow A + B$, $AVF \leftarrow E$. Different: $EA \leftarrow A + \overline{B} + 1$, $AVF \leftarrow 0$; if E = 1 the result is correct (and if A = 0 set $A_s \leftarrow 0$); if E = 0, $A \leftarrow \overline{A} + 1$, $A_s \leftarrow \overline{A_s}$. (See the flowchart in the lesson.)</p>
<p><b>(a) 2 marks.</b> A = 1100, B = 0111, both negative, subtract → subtract magnitudes: $1100 + 1000 + 1 = 1\,0101$, E = 1, result $A_s = 1$, A = 0101 = $-5$.</p>
<p><b>(b) 2 marks.</b> A = 0101 (+), B = 1001 (−), subtract with different signs → add magnitudes: $0101 + 1001 = 0\,1110$, AVF = 0, result $+14$.</p>
<p><b>(c) 2 marks.</b> A = 1001, B = 1101, both positive, subtract → $1001 + 0010 + 1 = 0\,1100$, E = 0, so $A \leftarrow 0011 + 1 = 0100$ and $A_s \leftarrow 1$: result $-4$.</p>`},
    {q: 'Add in 5-bit 1\'s complement: (a) $(+9) + (-4)$, (b) $(-9) + (-4)$. Explain the end-around carry and why 2\'s complement adders avoid it.', m: 5, ans: String.raw`<p>(a) $+9 = 01001$, $-4 = \overline{00100} = 11011$. $01001 + 11011 = 1\,00100$; add the carry back: $00100 + 1 = 00101 = +5$.</p>
<p>(b) $-9 = 10110$, $-4 = 11011$. $10110 + 11011 = 1\,10001$; end-around carry: $10001 + 1 = 10010$; invert to read: $01101 = 13$, so $-13$. In range ($\pm15$), no overflow.</p>
<p>End-around carry: in 1's complement, $-x$ is $2^n - 1 - x$, so adding a negative number adds an extra $2^n - 1$; discarding the carry removes $2^n$, and adding 1 back restores the missing 1. In 2's complement, $-x = 2^n - x$, so discarding the carry is all that is needed: one pass through the adder.</p>`}
  ],
  init: function (root) {
    var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
    function bin(v, n) { var s = ''; for (var i = n - 1; i >= 0; i--) s += Math.floor(v / Math.pow(2, i)) % 2; return s; }
    function run() {
      var out = q('out'), n = parseInt(q('n').value, 10), x = parseInt(q('x').value, 10), y = parseInt(q('y').value, 10), sub = q('op').value === '-';
      if (!(n >= 2 && n <= 16)) { out.textContent = 'Choose n from 2 to 16.'; return; }
      var lo = -Math.pow(2, n - 1), hi = Math.pow(2, n - 1) - 1, mod = Math.pow(2, n);
      if (isNaN(x) || isNaN(y) || x < lo || x > hi || y < lo || y > hi) { out.textContent = 'With n = ' + n + ', X and Y must be from ' + lo + ' to ' + hi + '.'; return; }
      var X = (x + mod) % mod, Y = (y + mod) % mod, Yin = sub ? (mod - 1 - Y) : Y, c = sub ? 1 : 0, carries = [c], S = 0;
      for (var i = 0; i < n; i++) {
        var t = (Math.floor(X / Math.pow(2, i)) % 2) + (Math.floor(Yin / Math.pow(2, i)) % 2) + c;
        S += (t % 2) * Math.pow(2, i); c = t >= 2 ? 1 : 0; carries.push(c);
      }
      var cs = ''; for (var j = n; j >= 1; j--) cs += carries[j];
      var V = carries[n] ^ carries[n - 1], val = S > hi ? S - mod : S, tru = sub ? x - y : x + y;
      var h = '<div class="tw"><table><tr><th class="l">Row</th><th>Bits</th><th class="l">Meaning</th></tr>';
      h += '<tr><td class="l">carries c' + n + '..c1</td><td>' + cs + '</td><td class="l">c0 = ' + carries[0] + '</td></tr>';
      h += '<tr><td class="l">X</td><td>' + bin(X, n) + '</td><td class="l">' + x + '</td></tr>';
      h += '<tr><td class="l">' + (sub ? 'Y inverted (XOR row)' : 'Y') + '</td><td>' + bin(Yin, n) + '</td><td class="l">' + (sub ? 'Y = ' + bin(Y, n) + ' = ' + y + ', c0 = 1 adds the 1' : String(y)) + '</td></tr>';
      h += '<tr class="hl"><td class="l">Sum S</td><td>' + bin(S, n) + '</td><td class="l">reads as ' + val + '</td></tr></table></div>';
      h += '<p>c' + n + ' = ' + carries[n] + ', c' + (n - 1) + ' = ' + carries[n - 1] + ', so V = ' + V + '. ' + (V ? '<b>Overflow</b>: the true answer ' + tru + ' is outside ' + lo + '..' + hi + '.' : 'No overflow: ' + (sub ? x + ' - ' + y : x + ' + ' + y) + ' = ' + val + '.') + '</p>';
      out.innerHTML = h;
    }
    q('go').addEventListener('click', run);
    run();
  }
});

COURSE.lessons.push({
  id: 'm4-2',
  mod: 4,
  title: 'Fast adders: carry-lookahead',
  min: 35,
  hy: true,
  html: String.raw`
<p class="lead">A ripple-carry adder is slow because each carry waits for the one before it. Carry-lookahead computes all carries at once from two signals per bit, G and P. Expect "derive the lookahead equations and find the delay" questions.</p>

<h2>Why ripple carry is slow</h2>
<div class="box def"><p class="t">Full adder</p>
<p>$s_i = x_i \oplus y_i \oplus c_i$ and $c_{i+1} = x_iy_i + x_ic_i + y_ic_i$. The carry passes through two gate levels (AND then OR) per stage, so in an $n$-bit ripple-carry adder the carry crawls from bit 0 to bit $n-1$.</p></div>
<div class="box formula"><p class="t">Ripple-carry delay (Hamacher)</p>
<p>$c_n$ is valid after $2n$ gate delays; $s_{n-1}$ after $2n-1$ gate delays. A 16-bit adder needs 32 delays for $c_{16}$, a 64-bit adder 128.</p></div>
<div class="reveal"><button type="button" class="btn">Try it first: which 16-bit addition makes the carry travel the farthest?</button><div hidden><p>Any pair where bit 0 generates a carry and every higher bit only propagates it, for example $0111\,1111\,1111\,1111 + 0000\,0000\,0000\,0001$. The carry born in bit 0 must pass through all 15 higher stages. Worked example 3 below shows 5A3F + 25C1 = 8000 (hex), which does the same across three blocks.</p></div></div>

<h2>Generate and propagate</h2>
<p>Rewrite the carry as $c_{i+1} = x_iy_i + (x_i + y_i)c_i$ and define</p>
<div class="box formula"><p class="t">Key formulas</p>
$$G_i = x_i y_i \qquad P_i = x_i + y_i \qquad c_{i+1} = G_i + P_i c_i$$
<p>$G_i = 1$: stage $i$ <b>generates</b> a carry regardless of $c_i$. $P_i = 1$: stage $i$ <b>propagates</b> an incoming carry. ($P_i = x_i \oplus y_i$ also works, and then $s_i = P_i \oplus c_i$ reuses the same gate.)</p>
<p>Expanding the recursion for a 4-bit adder:</p>
$$c_1 = G_0 + P_0c_0$$
$$c_2 = G_1 + P_1G_0 + P_1P_0c_0$$
$$c_3 = G_2 + P_2G_1 + P_2P_1G_0 + P_2P_1P_0c_0$$
$$c_4 = G_3 + P_3G_2 + P_3P_2G_1 + P_3P_2P_1G_0 + P_3P_2P_1P_0c_0$$</div>
<p>Each carry is now a two-level AND-OR expression of $G$, $P$ and $c_0$: no rippling. Read $c_4$ aloud: "a carry leaves bit 3 if bit 3 makes one, or bit 2 makes one and bit 3 passes it, or ... or $c_0$ comes in and every bit passes it."</p>

<div class="tw"><table><tr><th>$x_i$</th><th>$y_i$</th><th>$G_i$</th><th>$P_i$ (OR)</th><th class="l">Effect on the carry</th></tr>
<tr><td>0</td><td>0</td><td>0</td><td>0</td><td class="l r">kills it: $c_{i+1} = 0$</td></tr>
<tr><td>0</td><td>1</td><td>0</td><td>1</td><td class="l b">passes it: $c_{i+1} = c_i$</td></tr>
<tr><td>1</td><td>0</td><td>0</td><td>1</td><td class="l b">passes it: $c_{i+1} = c_i$</td></tr>
<tr><td>1</td><td>1</td><td>1</td><td>1</td><td class="l g">makes one: $c_{i+1} = 1$</td></tr></table></div>

<svg viewBox="0 0 460 236" class="fig" role="img" aria-label="4-bit carry-lookahead adder: four B cells take x_i and y_i, produce s_i, and send G_i and P_i down to a carry-lookahead logic block, which returns c1 to c3 to the cells and produces c4 from c0">
<defs><marker id="m42a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="currentColor"/></marker></defs>
<text x="50" y="14" font-size="11" text-anchor="middle" class="t-blue">x3 y3</text>
<line x1="50" y1="18" x2="50" y2="44" stroke="currentColor" stroke-width="1.5" marker-end="url(#m42a)"/>
<line x1="94" y1="44" x2="94" y2="20" class="s-green" stroke-width="1.5" marker-end="url(#m42a)"/>
<text x="94" y="14" font-size="11" text-anchor="middle" class="t-green">s3</text>
<rect x="30" y="46" width="85" height="44" rx="6" class="s-blue f-blue" stroke-width="2"/>
<text x="72" y="66" font-size="11" text-anchor="middle" class="t-blue">B cell</text>
<text x="72" y="81" font-size="11" text-anchor="middle" class="t-blue">3</text>
<line x1="42" y1="90" x2="42" y2="148" class="s-purple" stroke-width="1.5" marker-end="url(#m42a)"/>
<line x1="60" y1="90" x2="60" y2="148" class="s-teal" stroke-width="1.5" marker-end="url(#m42a)"/>
<line x1="94" y1="148" x2="94" y2="92" class="s-amber" stroke-width="2" marker-end="url(#m42a)"/>
<text x="40" y="124" font-size="10" text-anchor="end" class="t-purple">G3</text>
<text x="63" y="138" font-size="10" text-anchor="start" class="t-teal">P3</text>
<text x="98" y="122" font-size="10" class="t-amber">c3</text>
<text x="155" y="14" font-size="11" text-anchor="middle" class="t-blue">x2 y2</text>
<line x1="155" y1="18" x2="155" y2="44" stroke="currentColor" stroke-width="1.5" marker-end="url(#m42a)"/>
<line x1="199" y1="44" x2="199" y2="20" class="s-green" stroke-width="1.5" marker-end="url(#m42a)"/>
<text x="199" y="14" font-size="11" text-anchor="middle" class="t-green">s2</text>
<rect x="135" y="46" width="85" height="44" rx="6" class="s-blue f-blue" stroke-width="2"/>
<text x="177" y="66" font-size="11" text-anchor="middle" class="t-blue">B cell</text>
<text x="177" y="81" font-size="11" text-anchor="middle" class="t-blue">2</text>
<line x1="147" y1="90" x2="147" y2="148" class="s-purple" stroke-width="1.5" marker-end="url(#m42a)"/>
<line x1="165" y1="90" x2="165" y2="148" class="s-teal" stroke-width="1.5" marker-end="url(#m42a)"/>
<line x1="199" y1="148" x2="199" y2="92" class="s-amber" stroke-width="2" marker-end="url(#m42a)"/>
<text x="145" y="124" font-size="10" text-anchor="end" class="t-purple">G2</text>
<text x="168" y="138" font-size="10" text-anchor="start" class="t-teal">P2</text>
<text x="203" y="122" font-size="10" class="t-amber">c2</text>
<text x="260" y="14" font-size="11" text-anchor="middle" class="t-blue">x1 y1</text>
<line x1="260" y1="18" x2="260" y2="44" stroke="currentColor" stroke-width="1.5" marker-end="url(#m42a)"/>
<line x1="304" y1="44" x2="304" y2="20" class="s-green" stroke-width="1.5" marker-end="url(#m42a)"/>
<text x="304" y="14" font-size="11" text-anchor="middle" class="t-green">s1</text>
<rect x="240" y="46" width="85" height="44" rx="6" class="s-blue f-blue" stroke-width="2"/>
<text x="282" y="66" font-size="11" text-anchor="middle" class="t-blue">B cell</text>
<text x="282" y="81" font-size="11" text-anchor="middle" class="t-blue">1</text>
<line x1="252" y1="90" x2="252" y2="148" class="s-purple" stroke-width="1.5" marker-end="url(#m42a)"/>
<line x1="270" y1="90" x2="270" y2="148" class="s-teal" stroke-width="1.5" marker-end="url(#m42a)"/>
<line x1="304" y1="148" x2="304" y2="92" class="s-amber" stroke-width="2" marker-end="url(#m42a)"/>
<text x="250" y="124" font-size="10" text-anchor="end" class="t-purple">G1</text>
<text x="273" y="138" font-size="10" text-anchor="start" class="t-teal">P1</text>
<text x="308" y="122" font-size="10" class="t-amber">c1</text>
<text x="365" y="14" font-size="11" text-anchor="middle" class="t-blue">x0 y0</text>
<line x1="365" y1="18" x2="365" y2="44" stroke="currentColor" stroke-width="1.5" marker-end="url(#m42a)"/>
<line x1="409" y1="44" x2="409" y2="20" class="s-green" stroke-width="1.5" marker-end="url(#m42a)"/>
<text x="409" y="14" font-size="11" text-anchor="middle" class="t-green">s0</text>
<rect x="345" y="46" width="85" height="44" rx="6" class="s-blue f-blue" stroke-width="2"/>
<text x="387" y="66" font-size="11" text-anchor="middle" class="t-blue">B cell</text>
<text x="387" y="81" font-size="11" text-anchor="middle" class="t-blue">0</text>
<line x1="357" y1="90" x2="357" y2="148" class="s-purple" stroke-width="1.5" marker-end="url(#m42a)"/>
<line x1="375" y1="90" x2="375" y2="148" class="s-teal" stroke-width="1.5" marker-end="url(#m42a)"/>
<line x1="409" y1="148" x2="409" y2="92" class="s-amber" stroke-width="2" marker-end="url(#m42a)"/>
<text x="355" y="124" font-size="10" text-anchor="end" class="t-purple">G0</text>
<text x="378" y="138" font-size="10" text-anchor="start" class="t-teal">P0</text>
<text x="413" y="122" font-size="10" class="t-amber">c0</text>
<rect x="20" y="150" width="420" height="44" rx="6" class="s-purple f-purple" stroke-width="2"/>
<text x="230" y="170" font-size="12" text-anchor="middle" class="t-purple">Carry-lookahead logic</text>
<text x="230" y="186" font-size="11" text-anchor="middle" class="t-purple">c(i+1) = G(i) + P(i)c(i), expanded: 2 gate levels</text>
<line x1="456" y1="172" x2="442" y2="172" class="s-amber" stroke-width="2" marker-end="url(#m42a)"/>
<text x="452" y="210" font-size="11" text-anchor="end" class="t-amber">c0 in</text>
<line x1="20" y1="200" x2="20" y2="222" class="s-red" stroke-width="2" marker-end="url(#m42a)"/>
<text x="28" y="226" font-size="11" class="t-red">c4 out</text>
<text x="230" y="226" font-size="11" text-anchor="middle" class="t-mute">G, P down (1 delay); carries up (2 more)</text>
</svg>

<h2>Delays</h2>
<div class="tw"><table><tr><th class="l">Adder</th><th>All carries ready</th><th>All sums ready</th></tr>
<tr><td class="l">4-bit ripple</td><td class="r">8</td><td class="r">7</td></tr>
<tr><td class="l">4-bit carry-lookahead</td><td class="g">3</td><td class="g">4</td></tr>
<tr><td class="l">16-bit: four 4-bit CLA blocks, carries rippling between blocks</td><td class="y">$c_{16}$: 9</td><td class="y">10</td></tr>
<tr><td class="l">16-bit: two-level lookahead (block G and P)</td><td class="g">$c_{16}$: 5</td><td class="g">8</td></tr>
<tr><td class="l">16-bit ripple</td><td class="r">32</td><td class="r">31</td></tr></table></div>
<p>4-bit CLA: $G_i,P_i$ take 1 gate delay; carries need 2 more (AND then OR) = 3; sums need one XOR more = 4.</p>
<svg viewBox="0 0 460 182" class="fig" role="img" aria-label="Gate delays for a 16-bit adder: ripple carry needs 32 for c16 and 31 for s15; four 4-bit CLA blocks connected in ripple need 9 and 10; two-level lookahead needs 5 and 8">
<text x="10" y="16" font-size="12" class="t-acc">Gate delays for a 16-bit adder (Hamacher counting)</text>
<text x="10" y="42" font-size="11" class="t-red">16-bit ripple</text>
<rect x="150" y="32" width="256" height="14" rx="3" class="s-red f-red" stroke-width="1.5"/>
<text x="412" y="43" font-size="11" class="t-red">c16: 32</text>
<rect x="150" y="50" width="248" height="10" rx="3" class="s-gray f-gray" stroke-width="1"/>
<text x="404" y="59" font-size="10" class="t-mute">s15: 31</text>
<text x="10" y="86" font-size="11" class="t-amber">4 CLA blocks in ripple</text>
<rect x="150" y="76" width="72" height="14" rx="3" class="s-amber f-amber" stroke-width="1.5"/>
<text x="228" y="87" font-size="11" class="t-amber">c16: 9</text>
<rect x="150" y="94" width="80" height="10" rx="3" class="s-gray f-gray" stroke-width="1"/>
<text x="236" y="103" font-size="10" class="t-mute">s15: 10</text>
<text x="10" y="130" font-size="11" class="t-green">2-level lookahead</text>
<rect x="150" y="120" width="40" height="14" rx="3" class="s-green f-green" stroke-width="1.5"/>
<text x="196" y="131" font-size="11" class="t-green">c16: 5</text>
<rect x="150" y="138" width="64" height="10" rx="3" class="s-gray f-gray" stroke-width="1"/>
<text x="220" y="147" font-size="10" class="t-mute">s15: 8</text>
<line x1="150" y1="164" x2="406" y2="164" stroke="currentColor" stroke-width="1"/>
<line x1="150" y1="161" x2="150" y2="167" stroke="currentColor"/><text x="150" y="178" font-size="9" text-anchor="middle" class="t-mute">0</text>
<line x1="214" y1="161" x2="214" y2="167" stroke="currentColor"/><text x="214" y="178" font-size="9" text-anchor="middle" class="t-mute">8</text>
<line x1="278" y1="161" x2="278" y2="167" stroke="currentColor"/><text x="278" y="178" font-size="9" text-anchor="middle" class="t-mute">16</text>
<line x1="342" y1="161" x2="342" y2="167" stroke="currentColor"/><text x="342" y="178" font-size="9" text-anchor="middle" class="t-mute">24</text>
<line x1="406" y1="161" x2="406" y2="167" stroke="currentColor"/><text x="406" y="178" font-size="9" text-anchor="middle" class="t-mute">32</text>
</svg>

<div class="box note"><p class="t">How the textbooks count delays (checked against Hamacher, Roth and Mano)</p>
<ul><li><b>Hamacher</b> (your text book) counts from the moment the inputs $x_i, y_i$ are applied, so $G_i, P_i$ cost 1 delay: 4-bit CLA carries at 3, sums at 4; four 4-bit blocks in ripple give $c_{16}$ at 9 and $s_{15}$ at 10.</li>
<li><b>Roth</b> (Fundamentals of Logic Design, Chapter 4) counts only the carry path once $G_i, P_i$ are stable: a change in $C_0$ reaches any $C_i$ of a 4-bit lookahead block in <b>2 gate delays</b>, and through four cascaded blocks $C_0 \to C_{16}$ takes <b>8</b> gate delays. This is Hamacher's 9 minus the 1 delay for G and P.</li>
<li><b>Mano</b> (Digital Design): ripple-carry has <b>$2n$ gate levels</b> from $C_0$ to $C_n$ (8 for 4 bits), and in a CLA all carries appear after <b>two levels</b> once $P_i, G_i$ have settled.</li></ul>
<p>So the books agree; they only start the clock at different points. In an exam, state your convention ("G and P take one gate delay") and stay consistent.</p></div>

<h3>Higher-level lookahead</h3>
<p>For 16 bits, treat each 4-bit block as one big stage with</p>
<div class="box formula"><p class="t">Block generate and propagate</p>
$$P^I_0 = P_3P_2P_1P_0 \qquad G^I_0 = G_3 + P_3G_2 + P_3P_2G_1 + P_3P_2P_1G_0$$
<p>Then $c_4 = G^I_0 + P^I_0c_0$, $c_8 = G^I_1 + P^I_1G^I_0 + P^I_1P^I_0c_0$, and so on to $c_{16}$: the same form one level up.</p></div>
<p>$P^I$ is ready after 2 delays (one AND of the $P_i$) and $G^I$ after 3, so $c_4, c_8, c_{12}, c_{16}$ are ready after 5. Inside the last block the carries need 2 more (7) and $s_{15}$ one more: 8 gate delays.</p>
<svg viewBox="0 0 460 236" class="fig" role="img" aria-label="16-bit adder with two-level carry lookahead: four 4-bit CLA blocks send block generate G_k^I and propagate P_k^I to a second-level lookahead unit, which returns c4, c8, c12 and produces c16">
<defs><marker id="m42b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="currentColor"/></marker></defs>
<text x="50" y="14" font-size="11" text-anchor="middle" class="t-blue">x, y</text>
<line x1="50" y1="18" x2="50" y2="44" stroke="currentColor" stroke-width="1.5" marker-end="url(#m42b)"/>
<line x1="94" y1="44" x2="94" y2="20" class="s-green" stroke-width="1.5" marker-end="url(#m42b)"/>
<text x="94" y="14" font-size="11" text-anchor="middle" class="t-green">s15-12</text>
<rect x="30" y="46" width="85" height="44" rx="6" class="s-blue f-blue" stroke-width="2"/>
<text x="72" y="66" font-size="11" text-anchor="middle" class="t-blue">4-bit CLA</text>
<text x="72" y="81" font-size="11" text-anchor="middle" class="t-blue">3</text>
<line x1="42" y1="90" x2="42" y2="148" class="s-purple" stroke-width="1.5" marker-end="url(#m42b)"/>
<line x1="60" y1="90" x2="60" y2="148" class="s-teal" stroke-width="1.5" marker-end="url(#m42b)"/>
<line x1="94" y1="148" x2="94" y2="92" class="s-amber" stroke-width="2" marker-end="url(#m42b)"/>
<text x="40" y="124" font-size="10" text-anchor="end" class="t-purple">G3I</text>
<text x="63" y="138" font-size="10" text-anchor="start" class="t-teal">P3I</text>
<text x="98" y="122" font-size="10" class="t-amber">c12</text>
<text x="155" y="14" font-size="11" text-anchor="middle" class="t-blue">x, y</text>
<line x1="155" y1="18" x2="155" y2="44" stroke="currentColor" stroke-width="1.5" marker-end="url(#m42b)"/>
<line x1="199" y1="44" x2="199" y2="20" class="s-green" stroke-width="1.5" marker-end="url(#m42b)"/>
<text x="199" y="14" font-size="11" text-anchor="middle" class="t-green">s11-8</text>
<rect x="135" y="46" width="85" height="44" rx="6" class="s-blue f-blue" stroke-width="2"/>
<text x="177" y="66" font-size="11" text-anchor="middle" class="t-blue">4-bit CLA</text>
<text x="177" y="81" font-size="11" text-anchor="middle" class="t-blue">2</text>
<line x1="147" y1="90" x2="147" y2="148" class="s-purple" stroke-width="1.5" marker-end="url(#m42b)"/>
<line x1="165" y1="90" x2="165" y2="148" class="s-teal" stroke-width="1.5" marker-end="url(#m42b)"/>
<line x1="199" y1="148" x2="199" y2="92" class="s-amber" stroke-width="2" marker-end="url(#m42b)"/>
<text x="145" y="124" font-size="10" text-anchor="end" class="t-purple">G2I</text>
<text x="168" y="138" font-size="10" text-anchor="start" class="t-teal">P2I</text>
<text x="203" y="122" font-size="10" class="t-amber">c8</text>
<text x="260" y="14" font-size="11" text-anchor="middle" class="t-blue">x, y</text>
<line x1="260" y1="18" x2="260" y2="44" stroke="currentColor" stroke-width="1.5" marker-end="url(#m42b)"/>
<line x1="304" y1="44" x2="304" y2="20" class="s-green" stroke-width="1.5" marker-end="url(#m42b)"/>
<text x="304" y="14" font-size="11" text-anchor="middle" class="t-green">s7-4</text>
<rect x="240" y="46" width="85" height="44" rx="6" class="s-blue f-blue" stroke-width="2"/>
<text x="282" y="66" font-size="11" text-anchor="middle" class="t-blue">4-bit CLA</text>
<text x="282" y="81" font-size="11" text-anchor="middle" class="t-blue">1</text>
<line x1="252" y1="90" x2="252" y2="148" class="s-purple" stroke-width="1.5" marker-end="url(#m42b)"/>
<line x1="270" y1="90" x2="270" y2="148" class="s-teal" stroke-width="1.5" marker-end="url(#m42b)"/>
<line x1="304" y1="148" x2="304" y2="92" class="s-amber" stroke-width="2" marker-end="url(#m42b)"/>
<text x="250" y="124" font-size="10" text-anchor="end" class="t-purple">G1I</text>
<text x="273" y="138" font-size="10" text-anchor="start" class="t-teal">P1I</text>
<text x="308" y="122" font-size="10" class="t-amber">c4</text>
<text x="365" y="14" font-size="11" text-anchor="middle" class="t-blue">x, y</text>
<line x1="365" y1="18" x2="365" y2="44" stroke="currentColor" stroke-width="1.5" marker-end="url(#m42b)"/>
<line x1="409" y1="44" x2="409" y2="20" class="s-green" stroke-width="1.5" marker-end="url(#m42b)"/>
<text x="409" y="14" font-size="11" text-anchor="middle" class="t-green">s3-0</text>
<rect x="345" y="46" width="85" height="44" rx="6" class="s-blue f-blue" stroke-width="2"/>
<text x="387" y="66" font-size="11" text-anchor="middle" class="t-blue">4-bit CLA</text>
<text x="387" y="81" font-size="11" text-anchor="middle" class="t-blue">0</text>
<line x1="357" y1="90" x2="357" y2="148" class="s-purple" stroke-width="1.5" marker-end="url(#m42b)"/>
<line x1="375" y1="90" x2="375" y2="148" class="s-teal" stroke-width="1.5" marker-end="url(#m42b)"/>
<line x1="409" y1="148" x2="409" y2="92" class="s-amber" stroke-width="2" marker-end="url(#m42b)"/>
<text x="355" y="124" font-size="10" text-anchor="end" class="t-purple">G0I</text>
<text x="378" y="138" font-size="10" text-anchor="start" class="t-teal">P0I</text>
<text x="413" y="122" font-size="10" class="t-amber">c0</text>
<rect x="20" y="150" width="420" height="44" rx="6" class="s-purple f-purple" stroke-width="2"/>
<text x="230" y="170" font-size="12" text-anchor="middle" class="t-purple">Second-level lookahead logic</text>
<text x="230" y="186" font-size="11" text-anchor="middle" class="t-purple">c4, c8, c12, c16 from block G and P and c0</text>
<line x1="456" y1="172" x2="442" y2="172" class="s-amber" stroke-width="2" marker-end="url(#m42b)"/>
<text x="452" y="210" font-size="11" text-anchor="end" class="t-amber">c0 in</text>
<line x1="20" y1="200" x2="20" y2="222" class="s-red" stroke-width="2" marker-end="url(#m42b)"/>
<text x="28" y="226" font-size="11" class="t-red">c16 out</text>
<text x="230" y="226" font-size="11" text-anchor="middle" class="t-mute">block G, P ready at 3 and 2; block carries at 5</text>
</svg>

<p>Follow the two-level timing clock tick by tick:</p>
<div class="steps">
<div class="st"><b>t = 0.</b> All 16 pairs $x_i, y_i$ and $c_0$ are applied. <span class="tag blue">inputs stable</span></div>
<div class="st"><b>t = 1.</b> Every bit forms $G_i = x_iy_i$ and $P_i = x_i + y_i$ (one AND or OR). <span class="tag purple">G, P ready</span></div>
<div class="st"><b>t = 2.</b> Each block forms $P^I_k = P_3P_2P_1P_0$ (one AND). <span class="tag purple">block P ready</span></div>
<div class="st"><b>t = 3.</b> Each block forms $G^I_k$ (AND-OR, two levels after t = 1). <span class="tag purple">block G ready</span></div>
<div class="st"><b>t = 5.</b> The second-level unit forms $c_4, c_8, c_{12}, c_{16}$ (AND-OR, two levels after t = 3). <span class="tag amber">block carries ready</span></div>
<div class="st"><b>t = 7.</b> Inside each block, $c_{4k+1}..c_{4k+3}$ are formed from the block's carry-in (two more levels). <span class="tag amber">all carries ready</span></div>
<div class="st"><b>t = 8.</b> Each sum $s_i = x_i \oplus y_i \oplus c_i$ needs one XOR. $s_{15}$ is ready. <span class="tag green">sum ready at 8</span> Compare 31 for 16-bit ripple.</div>
</div>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">For $X = 1011$, $Y = 0110$, $c_0 = 0$, find each $G_i$, $P_i$, the carries $c_1..c_4$ using the lookahead equations, and the sum.</p>
<p class="sol">Solution</p>
<ol><li>Bit by bit ($i = 0$ to 3): $x = 1,1,0,1$; $y = 0,1,1,0$.</li>
<li>$G_i = x_iy_i$: $G_0 = 0, G_1 = 1, G_2 = 0, G_3 = 0$. $P_i = x_i+y_i$: all four are 1.</li>
<li>$c_1 = G_0 + P_0c_0 = 0$.</li>
<li>$c_2 = G_1 + P_1G_0 + P_1P_0c_0 = 1$.</li>
<li>$c_3 = G_2 + P_2G_1 + \dots = 0 + 1 = 1$.</li>
<li>$c_4 = G_3 + P_3G_2 + P_3P_2G_1 + \dots = 0 + 0 + 1 = 1$.</li>
<li>Sums $s_i = x_i\oplus y_i\oplus c_i$: $s_0 = 1, s_1 = 0, s_2 = 0, s_3 = 0$.</li></ol>
<p class="ans">Answer: carries $c_4c_3c_2c_1 = 1110$, sum $= 0001$ with $c_4 = 1$, i.e. 10001 = 17 = 11 + 6.</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Compare the time to get $s_{31}$ in a 32-bit ripple-carry adder and in a 32-bit adder made of eight 4-bit CLA blocks connected in ripple fashion. Count gate delays.</p>
<p class="sol">Solution</p>
<ol><li>Ripple: $s_{31}$ after $2(32)-1 = 63$ delays.</li>
<li>Blocks in ripple: $c_4$ at 3, then 2 delays per block: $c_8$ at 5, ..., $c_{28}$ at $3 + 2\times6 = 15$.</li>
<li>Inside the last block, internal carries need 2 more (17) and the sum 1 more: $s_{31}$ at 18. (Equivalently $c_{32}$ at 17.)</li></ol>
<p class="ans">Answer: 63 versus 18 gate delays. In general, $n/4$ blocks in ripple give $c_n$ at $2(n/4)+1$ and $s_{n-1}$ at $2(n/4)+2$.</p></div>

<div class="wex"><p class="lab">Worked example 3 (two-level lookahead with numbers)</p>
<p class="q">Add $X$ = 5A3F and $Y$ = 25C1 (hex, 16 bits, $c_0 = 0$) with a two-level CLA. Find each block's $G^I$ and $P^I$ and the block carries $c_4, c_8, c_{12}, c_{16}$.</p>
<p class="sol">Solution</p>
<ol><li>Split into 4-bit blocks (block 0 = bits 3..0): block 0: x = 1111, y = 0001; block 1: 0011, 1100; block 2: 1010, 0101; block 3: 0101, 0010.</li>
<li>Block 0: $G = 0001$ (only bit 0), $P = 1111$. $P^I_0 = 1$, $G^I_0 = G_3 + P_3G_2 + P_3P_2G_1 + P_3P_2P_1G_0 = 1$.</li>
<li>Block 1: $G = 0000$, $P = 1111$: $G^I_1 = 0$, $P^I_1 = 1$. Block 2: same, $G^I_2 = 0$, $P^I_2 = 1$.</li>
<li>Block 3: $G = 0000$, $P = 0111$ (bit 15 has $x = y = 0$): $G^I_3 = 0$, $P^I_3 = 0$.</li>
<li>$c_4 = G^I_0 + P^I_0c_0 = 1$. $c_8 = G^I_1 + P^I_1G^I_0 + \dots = 0 + 1 = 1$. $c_{12} = G^I_2 + P^I_2G^I_1 + P^I_2P^I_1G^I_0 + \dots = 1$. $c_{16} = G^I_3 + P^I_3(\dots) = 0$.</li>
<li>Sum = 8000 (hex): the carry born in bit 0 propagates through bits 1 to 14 and stops at bit 15, which becomes 1.</li></ol>
<p class="ans">Answer: $(G^I, P^I)$ = (1,1), (0,1), (0,1), (0,0) for blocks 0 to 3; $c_4 = c_8 = c_{12} = 1$, $c_{16} = 0$; sum 8000. A ripple adder would have waited 30 gate delays for $c_{15}$; the CLA has every carry by delay 7.</p></div>

<div class="wex"><p class="lab">Worked example 4 (three levels for 64 bits)</p>
<p class="q">A 64-bit adder uses 4-bit CLA blocks, a second level over groups of four blocks (16 bits), and a third level over the four 16-bit groups. With Hamacher's counting, when are $c_{64}$ and $s_{63}$ ready?</p>
<p class="sol">Solution</p>
<ol><li>$G_i, P_i$ at 1. $P^I$ at 2, $G^I$ at 3 (as before).</li>
<li>Second-level group signals: $P^{II}$ = AND of four $P^I$: at 3; $G^{II}$ = AND-OR of $G^I, P^I$: at 5.</li>
<li>Third level: $c_{16}, c_{32}, c_{48}, c_{64}$ from $G^{II}, P^{II}, c_0$: two levels after 5, so at <b>7</b>.</li>
<li>Second level inside a 16-bit group: $c_{16k+4}, c_{16k+8}, c_{16k+12}$ from $G^I, P^I$ (ready at 3) and the group carry-in (ready at 7): at 9.</li>
<li>First level inside a 4-bit block: carries at 11; sum XOR at <b>12</b>.</li></ol>
<p class="ans">Answer: $c_{64}$ at 7 and $s_{63}$ at 12 gate delays, against 128 and 127 for ripple carry. Each extra level of lookahead adds only about 4 delays (2 on the way up, 2 on the way down) while multiplying the width by 4.</p></div>

<div class="wex"><p class="lab">Worked example 5 (fan-in, the price of lookahead)</p>
<p class="q">How many inputs does the largest AND gate and the OR gate in the $c_4$ circuit need? What would $c_{16}$ need with single-level lookahead?</p>
<p class="sol">Solution</p>
<ol><li>$c_4$ has 5 product terms; the largest, $P_3P_2P_1P_0c_0$, has 5 inputs; the OR gate has 5 inputs.</li>
<li>For $c_{16}$ in one level: 17 product terms, the largest $P_{15}\dots P_0c_0$ with 17 inputs, and a 17-input OR.</li>
<li>Gates with that many inputs are slow and impractical, so designers stop at 4-bit blocks and add levels instead.</li></ol>
<p class="ans">Answer: fan-in 5 for $c_4$; 17 for single-level $c_{16}$, which is why multi-level lookahead is used.</p></div>

<div class="tool"><p class="tt">Carry-lookahead calculator <span>binary X and Y (up to 16 bits), shows G, P, carries and delays</span></p>
<div class="row"><label>X <input data-x="x" type="text" value="1011" size="18"></label>
<label>Y <input data-x="y" type="text" value="0110" size="18"></label>
<label>c0 <select data-x="c0"><option value="0">0</option><option value="1">1</option></select></label>
<button class="btn p" data-x="go" type="button">Compute</button></div>
<div class="out" data-x="out"></div></div>

<div class="box tip"><p class="t">Exam tip</p>
<ul><li>Write $c_{i+1} = G_i + P_ic_i$ first, then expand. Examiners give a mark for the recursion and a mark for each expanded carry.</li>
<li>Always state the delay convention, then tabulate ripple versus CLA for the size asked.</li>
<li>For a numerical, lay out a table with rows $x_i$, $y_i$, $G_i$, $P_i$, $c_i$, $s_i$ and columns bit 3 to bit 0.</li></ul></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Writing $G_i = x_i + y_i$. Generate is AND, propagate is OR (or XOR).</li>
<li>Writing $P^I_0 = P_3 + P_2 + P_1 + P_0$. A block propagates only if <b>every</b> bit propagates: it is an AND.</li>
<li>Thinking lookahead removes all delay growth. Gate fan-in grows with block size, so practical designs use 4-bit blocks and multiple levels.</li>
<li>Counting the XOR for the sum as zero delay; it is one gate delay in Hamacher's counting.</li>
<li>Mixing conventions: quoting Roth's 8 delays and Hamacher's 9 in the same answer without explaining the difference.</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">$G_i$ and $P_i$</div><div class="bk">$G_i = x_iy_i$ (generate), $P_i = x_i + y_i$ or $x_i \oplus y_i$ (propagate); $c_{i+1} = G_i + P_ic_i$.</div></div>
<div class="flip"><div class="fr">$c_2$ in lookahead form</div><div class="bk">$G_1 + P_1G_0 + P_1P_0c_0$.</div></div>
<div class="flip"><div class="fr">n-bit ripple delay</div><div class="bk">$c_n$ at $2n$, $s_{n-1}$ at $2n-1$ gate delays.</div></div>
<div class="flip"><div class="fr">4-bit CLA delay</div><div class="bk">Carries at 3 (1 for G/P + 2), sums at 4.</div></div>
<div class="flip"><div class="fr">Block signals</div><div class="bk">$P^I = P_3P_2P_1P_0$; $G^I = G_3 + P_3G_2 + P_3P_2G_1 + P_3P_2P_1G_0$.</div></div>
<div class="flip"><div class="fr">16-bit two-level CLA</div><div class="bk">$c_{16}$ at 5, $s_{15}$ at 8 (versus 9 and 10 for blocks in ripple, 32 and 31 for ripple).</div></div>
<div class="flip"><div class="fr">64-bit three-level CLA</div><div class="bk">$c_{64}$ at 7, $s_{63}$ at 12.</div></div>
<div class="flip"><div class="fr">Why not one huge lookahead level?</div><div class="bk">Fan-in: $c_{16}$ would need 17-input gates.</div></div>
</div>
`,
  quiz: [
    {q: String.raw`$G_i$ in a carry-lookahead adder is`, o: [String.raw`$x_i + y_i$`, String.raw`$x_i y_i$`, String.raw`$x_i \oplus y_i \oplus c_i$`, String.raw`$\overline{x_i}y_i$`], a: 1, w: String.raw`A carry is generated when both bits are 1. $x_i + y_i$ is propagate; $x_i \oplus y_i \oplus c_i$ is the sum bit.`},
    {q: String.raw`$c_2$ in lookahead form is`, o: [String.raw`$G_1 + P_1G_0 + P_1P_0c_0$`, String.raw`$G_1G_0 + c_0$`, String.raw`$P_1 + G_0c_0$`, String.raw`$G_0 + P_0c_0$`], a: 0, w: String.raw`Expand $c_2 = G_1 + P_1c_1$ with $c_1 = G_0 + P_0c_0$. $G_0 + P_0c_0$ is $c_1$, not $c_2$.`},
    {q: 'In a 4-bit CLA, all carries are ready after', o: ['1 gate delay', '3 gate delays', '8 gate delays', '4 gate delays'], a: 1, w: 'One for G/P, two for the AND-OR. 4 is when the sums are ready; 8 is the 4-bit ripple carry.'},
    {q: 'A 16-bit ripple-carry adder produces c16 after', o: ['16', '31', '32', '9'], a: 2, w: '2n = 32 gate delays. 31 is when s15 is ready; 9 is four CLA blocks in ripple.'},
    {q: 'Roth says four cascaded 4-bit CLA blocks take 8 gate delays from C0 to C16, while Hamacher gives 9 for c16. Why?', o: ['One of them is wrong', 'Hamacher also counts 1 delay to form G and P from the inputs', 'Roth uses 8-bit blocks', 'Hamacher counts the sum XOR'], a: 1, w: 'Roth measures from a change in C0 with G, P already stable; Hamacher measures from the operand inputs. Both use 4-bit blocks and neither counts the sum XOR for c16.'},
    {q: 'With two-level lookahead, a 16-bit adder produces s15 after', o: ['5', '8', '10', '31'], a: 1, w: 'Block carries at 5, internal carries at 7, sum at 8. 5 is c16; 10 is the blocks-in-ripple sum; 31 is ripple.'},
    {q: String.raw`The block propagate $P^I_0$ of bits 3..0 is`, o: [String.raw`$P_3 + P_2 + P_1 + P_0$`, String.raw`$P_3P_2P_1P_0$`, String.raw`$G_3 + P_3G_2$`, String.raw`$P_3 \oplus P_0$`], a: 1, w: 'A carry passes through the whole block only if every bit propagates, so it is an AND. The OR form would say any one bit is enough, which is false.'},
    {q: String.raw`For $x_i = 1$, $y_i = 1$:`, o: ['G = 0, P = 1', 'G = 1, P = 1', 'G = 1, P = 0', 'G = 0, P = 0'], a: 1, w: String.raw`$G = 1\cdot1 = 1$ and $P = 1 + 1 = 1$ (with OR). With the XOR definition P would be 0, but G already forces the carry, so either works.`},
    {q: String.raw`X = 0110, Y = 0011, $c_0 = 0$. The carries $c_4c_3c_2c_1$ are`, o: ['0110', '1110', '0011', '0100'], a: 0, w: String.raw`G = 0010 (bit 1), P = 0111. $c_1 = 0$, $c_2 = G_1 = 1$, $c_3 = G_2 + P_2c_2 = 1$, $c_4 = G_3 + P_3c_3 = 0$ (bit 3 has $x = y = 0$). Sum 1001 = 9.`},
    {q: 'An 8-bit adder built from two 4-bit CLA blocks with ripple between them gives c8 after', o: ['3', '5', '6', '16'], a: 1, w: 'c4 at 3, then 2 more through the second block: 5. 6 is when s7 is ready; 16 is 8-bit ripple.'},
    {q: 'With three levels of 4-way lookahead, a 64-bit adder produces s63 after', o: ['7', '12', '18', '127'], a: 1, w: 'c64 at 7; group carries at 9; block-internal carries at 11; sum at 12. 127 is ripple.'},
    {q: 'The largest AND gate in a single-level 4-bit lookahead circuit for c4 has how many inputs?', o: ['2', '4', '5', '8'], a: 2, w: String.raw`$P_3P_2P_1P_0c_0$ has 5 inputs. This fan-in growth limits the block size.`},
    {q: String.raw`Spot the error: "$G^I_0 = G_3G_2G_1G_0$, because the block generates a carry when every bit generates one."`, o: ['It is correct', String.raw`Wrong: $G^I_0 = G_3 + P_3G_2 + P_3P_2G_1 + P_3P_2P_1G_0$`, String.raw`Wrong: $G^I_0 = P_3P_2P_1P_0$`, String.raw`Wrong: $G^I_0 = G_0$`], a: 1, w: 'A block generates a carry if any bit generates one and all the bits above it propagate it. Requiring every bit to generate is far too strict; P3P2P1P0 is the block propagate.'},
    {q: String.raw`If $P_i$ is defined as $x_i \oplus y_i$, the sum bit can be formed as`, o: [String.raw`$G_i \oplus c_i$`, String.raw`$P_i \oplus c_i$`, String.raw`$P_i c_i$`, String.raw`$G_i + c_i$`], a: 1, w: String.raw`$s_i = x_i \oplus y_i \oplus c_i = P_i \oplus c_i$, so the propagate XOR is reused. With the OR definition this shortcut does not hold.`}
  ],
  exam: [
    {q: 'Derive the carry-lookahead equations for a 4-bit adder. Draw the block diagram and compare its delay with a ripple-carry adder. Show how 4-bit CLA blocks are combined into a 16-bit adder with a second level of lookahead and find its delay.', m: 10, ans: String.raw`<p><b>Derivation (3 marks).</b> From $c_{i+1} = x_iy_i + (x_i+y_i)c_i$, define $G_i = x_iy_i$, $P_i = x_i+y_i$; then $c_{i+1} = G_i + P_ic_i$. Expand $c_1..c_4$ as in the lesson.</p>
<p><b>Block diagram (2 marks).</b> B cells compute $G_i, P_i, s_i$; a lookahead logic block computes $c_1..c_4$ from $G, P, c_0$ (see the 4-bit CLA figure).</p>
<p><b>Delay (2 marks).</b> Ripple 4-bit: $c_4$ in 8, $s_3$ in 7. CLA: carries in 3, sums in 4.</p>
<p><b>16-bit (3 marks).</b> Each block also outputs $P^I = P_3P_2P_1P_0$ and $G^I = G_3 + P_3G_2 + P_3P_2G_1 + P_3P_2P_1G_0$. A second-level lookahead unit computes $c_4, c_8, c_{12}, c_{16}$ with the same equations using $G^I, P^I$. Timing: $P^I$ at 2, $G^I$ at 3, block carries at 5, internal carries at 7, $s_{15}$ at 8. Compare: 16-bit ripple needs 32 (carry) and 31 (sum); blocks in ripple need 9 and 10.</p>`},
    {q: 'For X = 1101 and Y = 0111 with c0 = 1, compute G, P, all carries using lookahead equations and the sum.', m: 5, ans: String.raw`<p>Bits $i = 0..3$: $x = 1,0,1,1$; $y = 1,1,1,0$.</p>
<p>$G = 1,0,1,0$ ($G_0..G_3$); $P = 1,1,1,1$.</p>
<p>$c_1 = G_0 + P_0c_0 = 1$; $c_2 = G_1 + P_1G_0 + P_1P_0c_0 = 1$; $c_3 = G_2 + \dots = 1$; $c_4 = G_3 + P_3G_2 + \dots = 1$.</p>
<p>Sums: $s_0 = 1\oplus1\oplus1 = 1$, $s_1 = 0\oplus1\oplus1 = 0$, $s_2 = 1\oplus1\oplus1 = 1$, $s_3 = 1\oplus0\oplus1 = 0$. Sum = 0101 with $c_4 = 1$: $13 + 7 + 1 = 21 = 10101$. Correct.</p>`},
    {q: 'A 16-bit two-level CLA adds 5A3F and 25C1 (hex) with $c_0 = 0$. Compute $G^I_k$ and $P^I_k$ for each 4-bit block and the carries $c_4, c_8, c_{12}, c_{16}$. State when each signal becomes valid.', m: 8, ans: String.raw`<p>Blocks (bits 3..0 first): (1111, 0001), (0011, 1100), (1010, 0101), (0101, 0010).</p>
<p>Block 0: $G = 0001$, $P = 1111$ → $G^I_0 = 1$, $P^I_0 = 1$. Blocks 1, 2: $G = 0000$, $P = 1111$ → $G^I = 0$, $P^I = 1$. Block 3: $G = 0000$, $P = 0111$ → $G^I_3 = 0$, $P^I_3 = 0$.</p>
<p>$c_4 = G^I_0 + P^I_0c_0 = 1$; $c_8 = G^I_1 + P^I_1G^I_0 + P^I_1P^I_0c_0 = 1$; $c_{12} = G^I_2 + P^I_2G^I_1 + P^I_2P^I_1G^I_0 + \dots = 1$; $c_{16} = G^I_3 + P^I_3(\dots) = 0$.</p>
<p>Sum = 8000 (hex), no carry out. Timing: $G_i, P_i$ at 1, $P^I$ at 2, $G^I$ at 3, $c_4..c_{16}$ at 5, internal carries at 7, sums at 8.</p>`},
    {q: 'Explain why a ripple-carry adder is slow. Write the full-adder equations, and find the delays of $c_n$ and $s_{n-1}$ for an n-bit ripple-carry adder. Evaluate for n = 32.', m: 5, ans: String.raw`<p>Full adder: $s_i = x_i \oplus y_i \oplus c_i$, $c_{i+1} = x_iy_i + x_ic_i + y_ic_i$ (two-level AND-OR).</p>
<p>Each stage must wait for $c_i$ from the stage below; the carry passes through 2 gate levels per stage, so $c_n$ is valid after $2n$ delays. The last sum needs $c_{n-1}$ (at $2(n-1)$) plus one XOR level (the $x \oplus y$ part is ready early): $s_{n-1}$ at $2n - 1$.</p>
<p>For n = 32: $c_{32}$ at 64, $s_{31}$ at 63 gate delays, against 17 and 18 for eight 4-bit CLA blocks in ripple.</p>`},
    {q: 'A 64-bit adder is built with three levels of carry lookahead over 4-bit blocks. Write the group generate and propagate for the second level, and derive the delay of $c_{64}$ and $s_{63}$.', m: 6, ans: String.raw`<p>Second level, for blocks 3..0 of a 16-bit group: $P^{II} = P^I_3P^I_2P^I_1P^I_0$; $G^{II} = G^I_3 + P^I_3G^I_2 + P^I_3P^I_2G^I_1 + P^I_3P^I_2P^I_1G^I_0$.</p>
<p>Timing: $G_i, P_i$ at 1; $P^I$ at 2; $G^I$ at 3; $P^{II}$ at 3; $G^{II}$ at 5; third-level carries $c_{16}, c_{32}, c_{48}, c_{64}$ at 7; second-level carries inside groups at 9; first-level carries inside blocks at 11; sums at 12.</p>
<p>So $c_{64}$ at 7 and $s_{63}$ at 12, versus 128 and 127 with ripple carry.</p>`},
    {q: 'Define carry generate and carry propagate. Show with a truth table how each input pair affects the carry, and explain why $P_i$ may be taken as either $x_i + y_i$ or $x_i \oplus y_i$.', m: 4, ans: String.raw`<p>$G_i = x_iy_i$: stage $i$ produces a carry by itself. $P_i$: stage $i$ passes an incoming carry to the next stage.</p>
<p>Truth table: 00 kills the carry; 01 and 10 pass it; 11 generates it (see the lesson table).</p>
<p>The OR and XOR definitions differ only for $x_i = y_i = 1$. In that row $G_i = 1$ already makes $c_{i+1} = G_i + P_ic_i = 1$, so the value of $P_i$ does not matter. The XOR form has the bonus that $s_i = P_i \oplus c_i$ reuses the gate.</p>`}
  ],
  init: function (root) {
    var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
    function run() {
      var out = q('out'), xs = q('x').value.replace(/\s/g, ''), ys = q('y').value.replace(/\s/g, ''), c0 = parseInt(q('c0').value, 10);
      if (!/^[01]{1,16}$/.test(xs) || !/^[01]{1,16}$/.test(ys)) { out.textContent = 'Type X and Y in binary, up to 16 bits each.'; return; }
      var n = Math.max(xs.length, ys.length);
      while (xs.length < n) xs = '0' + xs;
      while (ys.length < n) ys = '0' + ys;
      var x = [], y = [], G = [], P = [], c = [c0], s = [], i;
      for (i = 0; i < n; i++) { x[i] = +xs.charAt(n - 1 - i); y[i] = +ys.charAt(n - 1 - i); G[i] = x[i] & y[i]; P[i] = x[i] | y[i]; }
      for (i = 0; i < n; i++) { c[i + 1] = G[i] | (P[i] & c[i]); s[i] = x[i] ^ y[i] ^ c[i]; }
      var h = '<div class="tw"><table><tr><th class="l">bit</th>';
      for (i = n - 1; i >= 0; i--) h += '<th>' + i + '</th>';
      h += '</tr>';
      function row(lab, a, cls) { var r = '<tr><td class="l">' + lab + '</td>'; for (var j = n - 1; j >= 0; j--) r += '<td' + (cls && a[j] ? ' class="' + cls + '"' : '') + '>' + a[j] + '</td>'; return r + '</tr>'; }
      h += row('x', x) + row('y', y) + row('G = xy', G, 'g') + row('P = x+y', P, 'b') + row('carry in c(i)', c, 'y') + row('sum s', s);
      h += '</table></div>';
      var blocks = Math.ceil(n / 4), sum = 0;
      for (i = 0; i < n; i++) sum += s[i] * Math.pow(2, i);
      h += '<p>Carry out c' + n + ' = ' + c[n] + '. Result = ' + (c[n] ? '1 ' : '') + s.slice().reverse().join('') + ' (' + (sum + c[n] * Math.pow(2, n)) + ' = ' + parseInt(xs, 2) + ' + ' + parseInt(ys, 2) + ' + ' + c0 + ').</p>';
      h += '<p>Gate delays for ' + n + ' bits: ripple c' + n + ' at ' + (2 * n) + ', s' + (n - 1) + ' at ' + (2 * n - 1) + '; ' + blocks + ' four-bit CLA block' + (blocks > 1 ? 's' : '') + ' in ripple: carry out at ' + (2 * blocks + 1) + ', last sum at ' + (2 * blocks + 2) + '.</p>';
      out.innerHTML = h;
    }
    q('go').addEventListener('click', run);
    run();
  }
});

COURSE.lessons.push({
  id: 'm4-3',
  mod: 4,
  title: 'Multiplication: array, sequential, Booth and bit-pair recoding',
  min: 55,
  hy: true,
  html: String.raw`
<p class="lead">Multiplying two n-bit numbers gives a 2n-bit product. Hardware does it either all at once (array) or one bit per cycle (sequential). Booth's algorithm handles signed numbers directly, and bit-pair recoding halves the number of steps. Booth traces are one of the most common 10-mark questions.</p>

<h2>Unsigned multiplication</h2>
<p>Paper method: for each multiplier bit $q_i$, the partial product is the multiplicand (if $q_i = 1$) or 0, shifted left $i$ places; add them all.</p>
<svg viewBox="0 0 440 190" class="fig" role="img" aria-label="Partial products of 1101 times 1011: rows 1101, 1101 shifted one place, 0000 shifted two places and 1101 shifted three places add to 10001111 = 143">
<text x="10" y="18" font-size="12" class="t-acc">1101 (13) &#215; 1011 (11): one row per multiplier bit</text>
<g font-family="monospace" font-size="15">
<text x="300" y="44" text-anchor="end" class="t-blue">1 1 0 1</text><text x="320" y="44" class="t-mute">M</text>
<text x="300" y="64" text-anchor="end" class="t-blue">&#215; 1 0 1 1</text><text x="320" y="64" class="t-mute">Q</text>
<line x1="120" y1="72" x2="304" y2="72" stroke="currentColor"/>
<text x="300" y="92" text-anchor="end" class="t-green">1 1 0 1</text><text x="320" y="92" class="t-green">q0 = 1</text>
<text x="282" y="112" text-anchor="end" class="t-green">1 1 0 1</text><text x="320" y="112" class="t-green">q1 = 1, shift 1</text>
<text x="264" y="132" text-anchor="end" class="t-mute">0 0 0 0</text><text x="320" y="132" class="t-mute">q2 = 0, shift 2</text>
<text x="246" y="152" text-anchor="end" class="t-green">1 1 0 1</text><text x="320" y="152" class="t-green">q3 = 1, shift 3</text>
<line x1="120" y1="160" x2="304" y2="160" stroke="currentColor"/>
<text x="300" y="180" text-anchor="end" class="t-amber">1 0 0 0 1 1 1 1</text><text x="320" y="180" class="t-amber">= 143</text>
</g>
</svg>

<h3>Array multiplier</h3>
<div class="box def"><p class="t">Array multiplier</p>
<p>A combinational array: $n^2$ AND gates form the partial-product bits $m_jq_i$, and rows of full adders add the shifted rows. Fast, but uses a lot of hardware; the worst-case path runs from the top right of the array to the bottom left, so the delay grows in proportion to $n$.</p></div>
<h3>Sequential (shift-and-add) multiplier</h3>
<div class="box formula"><p class="t">Registers and algorithm</p>
<p>M = multiplicand, Q = multiplier, A = accumulator (starts at 0), C = carry flip-flop. Repeat $n$ times:</p>
<ol><li>If $q_0 = 1$, add M to A (carry into C). Otherwise add nothing.</li>
<li>Shift C, A, Q right one place (C enters A's MSB; A's LSB enters Q's MSB; $q_0$ is discarded).</li></ol>
<p>The 2n-bit product ends up in A:Q. The multiplier bits are used up from the right as the product bits fill Q from the left.</p></div>
<svg viewBox="0 0 460 230" class="fig" role="img" aria-label="Sequential shift-and-add multiplier: registers C, A and Q shift right together; a multiplexer controlled by q0 feeds M or 0 to an n-bit adder whose other input is A; the sum and carry go back into A and C; a control sequencer counts n cycles">
<defs><marker id="m43a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="currentColor"/></marker></defs>
<rect x="40" y="20" width="30" height="30" rx="4" class="s-amber f-amber" stroke-width="2"/><text x="55" y="40" font-size="12" text-anchor="middle" class="t-amber">C</text>
<rect x="70" y="20" width="150" height="30" rx="4" class="s-blue f-blue" stroke-width="2"/><text x="145" y="40" font-size="12" text-anchor="middle" class="t-blue">A (n bits)</text>
<rect x="220" y="20" width="150" height="30" rx="4" class="s-green f-green" stroke-width="2"/><text x="295" y="40" font-size="12" text-anchor="middle" class="t-green">Q: multiplier</text>
<text x="205" y="12" font-size="11" text-anchor="middle" class="t-acc">shift right C, A, Q together &#8594;</text>
<line x1="370" y1="35" x2="395" y2="35" class="s-green" stroke-width="1.5" marker-end="url(#m43a)"/><text x="398" y="39" font-size="11" class="t-green">q0</text>
<line x1="408" y1="44" x2="408" y2="120" class="s-green" stroke-width="1.5"/><line x1="408" y1="120" x2="332" y2="120" class="s-green" stroke-width="1.5" marker-end="url(#m43a)"/>
<rect x="210" y="96" width="120" height="44" rx="6" class="s-purple f-purple" stroke-width="2"/><text x="270" y="114" font-size="11" text-anchor="middle" class="t-purple">MUX</text><text x="270" y="130" font-size="11" text-anchor="middle" class="t-purple">M if q0=1, else 0</text>
<rect x="250" y="180" width="160" height="30" rx="4" class="s-teal f-teal" stroke-width="2"/><text x="330" y="200" font-size="12" text-anchor="middle" class="t-teal">M: multiplicand</text>
<line x1="290" y1="180" x2="290" y2="142" stroke="currentColor" stroke-width="1.5" marker-end="url(#m43a)"/>
<rect x="60" y="150" width="140" height="40" rx="6" class="s-red f-red" stroke-width="2"/><text x="130" y="175" font-size="12" text-anchor="middle" class="t-red">n-bit adder</text>
<line x1="230" y1="140" x2="230" y2="170" stroke="currentColor" stroke-width="1.5"/><line x1="230" y1="170" x2="202" y2="170" stroke="currentColor" stroke-width="1.5" marker-end="url(#m43a)"/>
<line x1="145" y1="50" x2="145" y2="148" class="s-blue" stroke-width="1.5" marker-end="url(#m43a)"/><text x="150" y="100" font-size="10" class="t-blue">A</text>
<line x1="100" y1="150" x2="100" y2="52" class="s-red" stroke-width="1.5" marker-end="url(#m43a)"/><text x="96" y="100" font-size="10" text-anchor="end" class="t-red">sum</text>
<line x1="60" y1="170" x2="30" y2="170" class="s-amber" stroke-width="1.5"/><line x1="30" y1="170" x2="30" y2="60" class="s-amber" stroke-width="1.5"/><line x1="30" y1="60" x2="50" y2="52" class="s-amber" stroke-width="1.5" marker-end="url(#m43a)"/><text x="24" y="120" font-size="10" text-anchor="end" class="t-amber">carry</text>
<rect x="10" y="200" width="200" height="26" rx="12" class="s-gray f-gray" stroke-width="1.5"/><text x="110" y="217" font-size="11" text-anchor="middle" class="t-mute">control sequencer: n add/shift cycles</text>
</svg>


<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Multiply $13 \times 11$ (M = 1101, Q = 1011) using the sequential circuit. Show C, A, Q after each step.</p>
<p class="sol">Solution</p>
<div class="tw"><table><tr><th class="l">Step</th><th>C</th><th>A</th><th>Q</th></tr><tr class="hl"><td class="l">Initial</td><td>0</td><td>0000</td><td>1011</td></tr><tr><td class="l g">1: $q_0=1$, add M</td><td>0</td><td class="g">1101</td><td>1011</td></tr><tr><td class="l b">1: shift right C, A, Q</td><td>0</td><td>0110</td><td>1101</td></tr><tr><td class="l g">2: $q_0=1$, add M</td><td>1</td><td class="g">0011</td><td>1101</td></tr><tr><td class="l b">2: shift right C, A, Q</td><td>0</td><td>1001</td><td>1110</td></tr><tr><td class="l b">3: $q_0=0$, no add; shift</td><td>0</td><td>0100</td><td>1111</td></tr><tr><td class="l g">4: $q_0=1$, add M</td><td>1</td><td class="g">0001</td><td>1111</td></tr><tr><td class="l b">4: shift right C, A, Q</td><td>0</td><td>1000</td><td>1111</td></tr></table></div>
<p class="ans">Answer: A:Q = 1000 1111 = 143 = 13 × 11.</p></div>

<div class="cards"><div class="card2 blue"><b>Array multiplier</b>All partial products at once; delay grows with n; hardware grows with $n^2$.</div>
<div class="card2 green"><b>Sequential multiplier</b>One adder reused n times; n clock cycles; very little hardware.</div>
<div class="card2 purple"><b>Booth / bit-pair</b>Sequential, but signed operands and fewer add/subtract operations; bit-pair halves the cycles.</div></div>

<h2>Signed multiplication and Booth's algorithm</h2>
<p>With a negative multiplicand, partial products must be sign-extended to 2n bits. A negative multiplier is harder; Booth's algorithm treats both signs uniformly.</p>
<div class="box formula"><p class="t">Booth recoding</p>
<p>Look at each multiplier bit $q_i$ and the bit to its right $q_{i-1}$ (take $q_{-1} = 0$):</p>
<div class="tw"><table><tr><th>$q_i$</th><th>$q_{i-1}$</th><th>Recoded digit</th><th class="l">Action</th></tr>
<tr><td>0</td><td>0</td><td>0</td><td class="l b">shift only</td></tr>
<tr><td>0</td><td>1</td><td class="g">+1</td><td class="l g">add M</td></tr>
<tr><td>1</td><td>0</td><td class="r">$-1$</td><td class="l r">subtract M</td></tr>
<tr><td>1</td><td>1</td><td>0</td><td class="l b">shift only</td></tr></table></div>
<p>Idea: a run of 1s from bit $j$ to bit $k$ equals $2^{k+1} - 2^j$: one subtraction at the start of the run and one addition just after its end. Example: $0011110 = +32 - 2 = 30$, recoded as $0\,{+1}\,0\,0\,0\,{-1}\,0$.</p></div>
<div class="box def"><p class="t">Booth's algorithm (registers A, Q, $Q_{-1}$, M; n steps)</p>
<ol><li>A = 0, $Q_{-1}$ = 0, Q = multiplier, M = multiplicand.</li>
<li>Examine $Q_0Q_{-1}$: 10 → $A = A - M$; 01 → $A = A + M$; 00 or 11 → nothing.</li>
<li><b>Arithmetic</b> shift right A, Q, $Q_{-1}$ (A's sign bit is copied).</li>
<li>Repeat $n$ times. Product (2n bits, 2's complement) is in A:Q.</li></ol></div>
<svg viewBox="0 0 460 300" class="fig" role="img" aria-label="Booth's algorithm flowchart: initialise A, Q-1 and count; test Q0 Q-1; 10 subtracts M from A, 01 adds M, 00 or 11 does nothing; then arithmetic shift right A, Q, Q-1; decrement count; repeat until count is 0; product in A:Q">
<defs><marker id="m43b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="currentColor"/></marker></defs>
<rect x="130" y="6" width="200" height="28" rx="14" class="s-acc f-acc" stroke-width="2"/><text x="230" y="25" font-size="11" text-anchor="middle" class="t-acc">A &#8592; 0, Q-1 &#8592; 0, M, Q, count &#8592; n</text>
<line x1="230" y1="34" x2="230" y2="46" stroke="currentColor" stroke-width="1.5" marker-end="url(#m43b)"/>
<polygon points="230,48 300,72 230,96 160,72" class="s-amber f-amber" stroke-width="2"/><text x="230" y="76" font-size="12" text-anchor="middle" class="t-amber">Q0 Q-1 = ?</text>
<line x1="160" y1="72" x2="80" y2="72" stroke="currentColor" stroke-width="1.5"/><line x1="80" y1="72" x2="80" y2="106" stroke="currentColor" stroke-width="1.5" marker-end="url(#m43b)"/><text x="120" y="66" font-size="11" text-anchor="middle" class="t-red">10</text>
<line x1="300" y1="72" x2="380" y2="72" stroke="currentColor" stroke-width="1.5"/><line x1="380" y1="72" x2="380" y2="106" stroke="currentColor" stroke-width="1.5" marker-end="url(#m43b)"/><text x="340" y="66" font-size="11" text-anchor="middle" class="t-green">01</text>
<rect x="20" y="108" width="120" height="30" rx="6" class="s-red f-red" stroke-width="2"/><text x="80" y="128" font-size="12" text-anchor="middle" class="t-red">A &#8592; A &#8722; M</text>
<rect x="320" y="108" width="120" height="30" rx="6" class="s-green f-green" stroke-width="2"/><text x="380" y="128" font-size="12" text-anchor="middle" class="t-green">A &#8592; A + M</text>
<line x1="230" y1="96" x2="230" y2="158" stroke="currentColor" stroke-width="1.5" marker-end="url(#m43b)"/><text x="236" y="132" font-size="11" class="t-mute">00 or 11</text>
<line x1="80" y1="138" x2="80" y2="175" stroke="currentColor" stroke-width="1.5"/><line x1="80" y1="175" x2="158" y2="175" stroke="currentColor" stroke-width="1.5" marker-end="url(#m43b)"/>
<line x1="380" y1="138" x2="380" y2="175" stroke="currentColor" stroke-width="1.5"/><line x1="380" y1="175" x2="302" y2="175" stroke="currentColor" stroke-width="1.5" marker-end="url(#m43b)"/>
<rect x="160" y="160" width="140" height="30" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="230" y="180" font-size="12" text-anchor="middle" class="t-blue">ASR A, Q, Q-1</text>
<line x1="230" y1="190" x2="230" y2="204" stroke="currentColor" stroke-width="1.5" marker-end="url(#m43b)"/>
<rect x="160" y="206" width="140" height="26" rx="6" class="s-purple f-purple" stroke-width="2"/><text x="230" y="223" font-size="12" text-anchor="middle" class="t-purple">count &#8592; count &#8722; 1</text>
<line x1="230" y1="232" x2="230" y2="242" stroke="currentColor" stroke-width="1.5" marker-end="url(#m43b)"/>
<polygon points="230,244 290,266 230,288 170,266" class="s-amber f-amber" stroke-width="2"/><text x="230" y="270" font-size="11" text-anchor="middle" class="t-amber">count = 0?</text>
<line x1="170" y1="266" x2="10" y2="266" stroke="currentColor" stroke-width="1.5"/><line x1="10" y1="266" x2="10" y2="42" stroke="currentColor" stroke-width="1.5"/><line x1="10" y1="42" x2="226" y2="42" stroke="currentColor" stroke-width="1.5" marker-end="url(#m43b)"/><text x="40" y="260" font-size="11" class="t-red">No</text>
<line x1="290" y1="266" x2="318" y2="266" stroke="currentColor" stroke-width="1.5" marker-end="url(#m43b)"/><text x="300" y="260" font-size="11" class="t-green">Yes</text>
<rect x="320" y="252" width="132" height="28" rx="14" class="s-teal f-teal" stroke-width="2"/><text x="386" y="270" font-size="11" text-anchor="middle" class="t-teal">Product in A:Q</text>
</svg>


<div class="reveal"><button type="button" class="btn">Try it first: Booth-recode the multiplier 11010 ($-6$)</button><div hidden><p>Pairs $q_iq_{i-1}$ from the right with $q_{-1} = 0$: bit 0: 00 → 0; bit 1: 10 → $-1$; bit 2: 01 → +1; bit 3: 10 → $-1$; bit 4: 11 → 0. Recoded: $0\,{-1}\,{+1}\,{-1}\,0 = -8 + 4 - 2 = -6$. Three add/subtract operations will appear in the trace.</p></div></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Use Booth's algorithm to multiply $(+13) \times (-6)$ with 5-bit registers.</p>
<p class="sol">Solution</p>
<ol><li>M = 01101, $-M$ = 10011, Q = $-6$ = 11010. Click through the steps, then compare with the full table.</li></ol>
<div class="steps">
<div class="st"><b>Set up.</b> M = 01101 (13), $-$M = 10011, Q = 11010 (-6), A = 00000, $Q_{-1}$ = 0, count = 5. <span class="tag blue">A 00000</span> <span class="tag green">Q 11010</span> <span class="tag amber">$Q_{-1}$ 0</span></div>
<div class="st"><b>Step 1.</b> $Q_0Q_{-1}$ = 00: no add or subtract. Arithmetic shift right A, Q, $Q_{-1}$ (copy the sign of A). <span class="tag blue">A 00000</span> <span class="tag green">Q 01101</span> <span class="tag amber">$Q_{-1}$ 0</span></div>
<div class="st"><b>Step 2.</b> $Q_0Q_{-1}$ = 10, so A = A &minus; M (add 10011): A becomes 10011. Arithmetic shift right A, Q, $Q_{-1}$ (copy the sign of A). <span class="tag blue">A 11001</span> <span class="tag green">Q 10110</span> <span class="tag amber">$Q_{-1}$ 1</span></div>
<div class="st"><b>Step 3.</b> $Q_0Q_{-1}$ = 01, so A = A + M (add 01101): A becomes 00110. Arithmetic shift right A, Q, $Q_{-1}$ (copy the sign of A). <span class="tag blue">A 00011</span> <span class="tag green">Q 01011</span> <span class="tag amber">$Q_{-1}$ 0</span></div>
<div class="st"><b>Step 4.</b> $Q_0Q_{-1}$ = 10, so A = A &minus; M (add 10011): A becomes 10110. Arithmetic shift right A, Q, $Q_{-1}$ (copy the sign of A). <span class="tag blue">A 11011</span> <span class="tag green">Q 00101</span> <span class="tag amber">$Q_{-1}$ 1</span></div>
<div class="st"><b>Step 5.</b> $Q_0Q_{-1}$ = 11: no add or subtract. Arithmetic shift right A, Q, $Q_{-1}$ (copy the sign of A). <span class="tag blue">A 11101</span> <span class="tag green">Q 10010</span> <span class="tag amber">$Q_{-1}$ 1</span></div>
<div class="st"><b>Result.</b> A:Q = 11101 10010 = -78. Check: $13 \times (-6) = -78$.</div>
</div>
<div class="tw"><table><tr><th>Step</th><th class="l">Action</th><th>A</th><th>Q</th><th>$Q_{-1}$</th></tr><tr class="hl"><td>0</td><td class="l">Initialise</td><td>00000</td><td>11010</td><td>0</td></tr><tr><td>1</td><td class="l b">00: arithmetic shift right</td><td>00000</td><td>01101</td><td>0</td></tr><tr><td>2</td><td class="l r">10: A = A &minus; M</td><td class="r">10011</td><td>01101</td><td>0</td></tr><tr><td>2</td><td class="l b">arithmetic shift right</td><td>11001</td><td>10110</td><td>1</td></tr><tr><td>3</td><td class="l g">01: A = A + M</td><td class="g">00110</td><td>10110</td><td>1</td></tr><tr><td>3</td><td class="l b">arithmetic shift right</td><td>00011</td><td>01011</td><td>0</td></tr><tr><td>4</td><td class="l r">10: A = A &minus; M</td><td class="r">10110</td><td>01011</td><td>0</td></tr><tr><td>4</td><td class="l b">arithmetic shift right</td><td>11011</td><td>00101</td><td>1</td></tr><tr><td>5</td><td class="l b">11: arithmetic shift right</td><td>11101</td><td>10010</td><td>1</td></tr></table></div>
<ol start="2"><li>A:Q = 11101 10010. It is negative; 2's complement is 00010 01110 = 78.</li></ol>
<p class="ans">Answer: $-78$. Booth recoding of the multiplier 11010 is $0\,{-1}\,{+1}\,{-1}\,0$ $= -8+4-2 = -6$.</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Multiply $7 \times (-3)$ using Booth's algorithm with 4-bit registers.</p>
<p class="sol">Solution</p>
<ol><li>M = 0111, $-M$ = 1001, Q = 1101.</li></ol>
<div class="tw"><table><tr><th>Step</th><th class="l">Action</th><th>A</th><th>Q</th><th>$Q_{-1}$</th></tr><tr class="hl"><td>0</td><td class="l">Initialise</td><td>0000</td><td>1101</td><td>0</td></tr><tr><td>1</td><td class="l r">10: A = A &minus; M</td><td class="r">1001</td><td>1101</td><td>0</td></tr><tr><td>1</td><td class="l b">arithmetic shift right</td><td>1100</td><td>1110</td><td>1</td></tr><tr><td>2</td><td class="l g">01: A = A + M</td><td class="g">0011</td><td>1110</td><td>1</td></tr><tr><td>2</td><td class="l b">arithmetic shift right</td><td>0001</td><td>1111</td><td>0</td></tr><tr><td>3</td><td class="l r">10: A = A &minus; M</td><td class="r">1010</td><td>1111</td><td>0</td></tr><tr><td>3</td><td class="l b">arithmetic shift right</td><td>1101</td><td>0111</td><td>1</td></tr><tr><td>4</td><td class="l b">11: arithmetic shift right</td><td>1110</td><td>1011</td><td>1</td></tr></table></div>
<p class="ans">Answer: A:Q = 1110 1011 = $-21$.</p></div>

<div class="box def"><p class="t">Your slides use Mano's register names</p>
<div class="tw"><table><tr><th class="l">This lesson (Hamacher)</th><th class="l">Your slides (Mano)</th></tr>
<tr><td class="l">M (multiplicand)</td><td class="l">BR</td></tr><tr><td class="l">A (accumulator)</td><td class="l">AC</td></tr>
<tr><td class="l">Q (multiplier)</td><td class="l">QR</td></tr><tr><td class="l">$Q_0$ (LSB of Q)</td><td class="l">$Q_n$</td></tr>
<tr><td class="l">$Q_{-1}$ (extra bit)</td><td class="l">$Q_{n+1}$</td></tr><tr><td class="l">step count n</td><td class="l">SC, counted down to 0</td></tr></table></div>
<p>Slide rule: $Q_nQ_{n+1} = 10$: $AC \leftarrow AC + \overline{BR} + 1$; $= 01$: $AC \leftarrow AC + BR$; then <b>ashr</b> (AC &amp; QR) and $SC \leftarrow SC - 1$. Same algorithm, different names. Use the slide names in your CAT answer.</p></div>

<div class="wex"><p class="lab">Worked example 4 (from your class slides)</p>
<p class="q">Multiply $(-9)\times(-13)$ by Booth's algorithm with 5-bit registers. Use the slide notation BR, AC, QR, $Q_{n+1}$, SC.</p>
<p class="sol">Solution</p>
<ol><li>BR = $-9$ = 10111, so $\overline{BR} + 1$ = 01001 (= +9). QR = $-13$ = 10011. AC = 00000, $Q_{n+1}$ = 0, SC = 5.</li></ol>
<div class="tw"><table><tr><th>$Q_nQ_{n+1}$</th><th class="l">Comment</th><th>AC</th><th>QR</th><th>$Q_{n+1}$</th><th>SC</th></tr><tr class="hl"><td></td><td class="l">Initial</td><td>00000</td><td>10011</td><td>0</td><td>5</td></tr><tr><td class="r">10</td><td class="l r">Subtract BR (add $\overline{BR}+1$)</td><td class="r">01001</td><td>10011</td><td>0</td><td></td></tr><tr><td></td><td class="l b">ashr</td><td>00100</td><td>11001</td><td>1</td><td>4</td></tr><tr><td>11</td><td class="l b">ashr</td><td>00010</td><td>01100</td><td>1</td><td>3</td></tr><tr><td class="g">01</td><td class="l g">Add BR</td><td class="g">11001</td><td>01100</td><td>1</td><td></td></tr><tr><td></td><td class="l b">ashr</td><td>11100</td><td>10110</td><td>0</td><td>2</td></tr><tr><td>00</td><td class="l b">ashr</td><td>11110</td><td>01011</td><td>0</td><td>1</td></tr><tr><td class="r">10</td><td class="l r">Subtract BR (add $\overline{BR}+1$)</td><td class="r">00111</td><td>01011</td><td>0</td><td></td></tr><tr><td></td><td class="l b">ashr</td><td>00011</td><td>10101</td><td>1</td><td>0</td></tr></table></div>
<ol start="2"><li>Product AC:QR = 00011 10101 = $64+32+16+4+1 = 117$.</li></ol>
<p class="ans">Answer: $+117$, matching the slide trace. Two negative numbers give a positive product with no correction step.</p></div>

<div class="wex"><p class="lab">Worked example 5 (from your class slides)</p>
<p class="q">Multiply $23\times19$ with the signed-magnitude shift-and-add hardware: B = 10111 (23), Q = 10011 (19). Show E, A, Q and SC.</p>
<p class="sol">Solution</p>
<ol><li>Rule (Mano): if $Q_n = 1$, $EA \leftarrow A + B$; then shift EAQ right; $SC \leftarrow SC - 1$. Signs are handled separately: $A_s \leftarrow Q_s \oplus B_s$.</li></ol>
<div class="tw"><table><tr><th class="l">Step</th><th>E</th><th>A</th><th>Q</th><th>SC</th></tr>
<tr class="hl"><td class="l">Initial</td><td>0</td><td>00000</td><td>10011</td><td>101</td></tr>
<tr><td class="l g">$Q_n=1$: add B</td><td>0</td><td class="g">10111</td><td>10011</td><td></td></tr>
<tr><td class="l b">shift EAQ</td><td>0</td><td>01011</td><td>11001</td><td>100</td></tr>
<tr><td class="l g">$Q_n=1$: add B</td><td>1</td><td class="g">00010</td><td>11001</td><td></td></tr>
<tr><td class="l b">shift EAQ</td><td>0</td><td>10001</td><td>01100</td><td>011</td></tr>
<tr><td class="l b">$Q_n=0$: shift</td><td>0</td><td>01000</td><td>10110</td><td>010</td></tr>
<tr><td class="l b">$Q_n=0$: shift</td><td>0</td><td>00100</td><td>01011</td><td>001</td></tr>
<tr><td class="l g">$Q_n=1$: add B</td><td>0</td><td class="g">11011</td><td>01011</td><td></td></tr>
<tr><td class="l b">shift EAQ</td><td>0</td><td>01101</td><td>10101</td><td>000</td></tr></table></div>
<ol start="2"><li>Product in AQ = 01101 10101 = 0110110101 = 437.</li></ol>
<p class="ans">Answer: $23\times19 = 437$ (both signs positive, so $A_s = 0$).</p></div>

<div class="wex"><p class="lab">Worked example 6 (negative multiplicand, positive multiplier)</p>
<p class="q">Multiply $(-13)\times(+11)$ by Booth's algorithm with 5-bit registers.</p>
<p class="sol">Solution</p>
<ol><li>M = $-13$ = 10011, $-M$ = 01101, Q = $+11$ = 01011. Booth recoding of 01011: $+1\,{-1}\,{+1}\,0\,{-1}$ $= 16 - 8 + 4 - 1 = 11$, so four add/subtract operations.</li></ol>
<div class="tw"><table><tr><th>Step</th><th class="l">Action</th><th>A</th><th>Q</th><th>$Q_{-1}$</th></tr><tr class="hl"><td>0</td><td class="l">Initialise</td><td>00000</td><td>01011</td><td>0</td></tr><tr><td>1</td><td class="l r">10: A = A &minus; M</td><td class="r">01101</td><td>01011</td><td>0</td></tr><tr><td>1</td><td class="l b">arithmetic shift right</td><td>00110</td><td>10101</td><td>1</td></tr><tr><td>2</td><td class="l b">11: arithmetic shift right</td><td>00011</td><td>01010</td><td>1</td></tr><tr><td>3</td><td class="l g">01: A = A + M</td><td class="g">10110</td><td>01010</td><td>1</td></tr><tr><td>3</td><td class="l b">arithmetic shift right</td><td>11011</td><td>00101</td><td>0</td></tr><tr><td>4</td><td class="l r">10: A = A &minus; M</td><td class="r">01000</td><td>00101</td><td>0</td></tr><tr><td>4</td><td class="l b">arithmetic shift right</td><td>00100</td><td>00010</td><td>1</td></tr><tr><td>5</td><td class="l g">01: A = A + M</td><td class="g">10111</td><td>00010</td><td>1</td></tr><tr><td>5</td><td class="l b">arithmetic shift right</td><td>11011</td><td>10001</td><td>0</td></tr></table></div>
<p class="ans">Answer: A:Q = 11011 10001 = $-143$ (2's complement 00100 01111 = 143). Check: $-13\times11 = -143$.</p></div>

<div class="box tip"><p class="t">Booth: good and bad cases</p>
<p>Best: long runs of 1s (few add/subtract operations). Worst: alternating bits 0101...01, where every pair gives an add or subtract. On average it is no worse than shift-and-add, and it multiplies signed numbers with no correction step.</p>
<div class="tw"><table><tr><th class="l">Multiplier (10 bits)</th><th class="l">Booth recoding</th><th>Add/sub operations</th></tr>
<tr><td class="l">0011110000</td><td class="l">0 +1 0 0 0 $-1$ 0 0 0 0</td><td class="g">2</td></tr>
<tr><td class="l">0101010101</td><td class="l">+1 $-1$ +1 $-1$ +1 $-1$ +1 $-1$ +1 $-1$</td><td class="r">10</td></tr></table></div></div>

<div class="box danger"><p class="t">Edge case: the most negative multiplicand</p>
<p>With n-bit A, Booth's algorithm needs $-M$ to fit in n bits. If $M = -2^{n-1}$ (for example $-8$ in 4 bits), $-M = +8$ does not fit, and $(-8)\times(-8)$ gives a wrong product. Use one extra bit for A and M (or forbid that value). The tracer below refuses it for this reason.</p></div>

<h2>Bit-pair recoding</h2>
<p>Group the multiplier into pairs and use the triple $(q_{i+1}, q_i, q_{i-1})$ for $i = 0, 2, 4, \dots$ (with $q_{-1} = 0$ and the multiplier sign-extended if needed). Each pair becomes one digit in $\{-2, -1, 0, +1, +2\}$ with weight $4^{i/2}$, so only $n/2$ summands are needed.</p>
<div class="tw"><table><tr><th>$q_{i+1}\,q_i\,q_{i-1}$</th><th>Digit</th><th>$q_{i+1}\,q_i\,q_{i-1}$</th><th>Digit</th></tr>
<tr><td>000</td><td>0</td><td>100</td><td class="r">$-2$</td></tr>
<tr><td>001</td><td class="g">+1</td><td>101</td><td class="r">$-1$</td></tr>
<tr><td>010</td><td class="g">+1</td><td>110</td><td class="r">$-1$</td></tr>
<tr><td>011</td><td class="g">+2</td><td>111</td><td>0</td></tr></table></div>
<div class="box formula"><p class="t">Where the table comes from</p>
<p>Digit $= -2q_{i+1} + q_i + q_{i-1}$. It is the pair of Booth digits $(q_i - q_{i+1})\times2 + (q_{i-1} - q_i)$ combined into one. A digit of $\pm2$ means "add or subtract M shifted left one place", which is still a simple operation.</p></div>

<div class="wex"><p class="lab">Worked example 7</p>
<p class="q">Multiply $(+13)\times(-6)$ using bit-pair recoding of the multiplier.</p>
<p class="sol">Solution</p>
<ol><li>Multiplier $-6$ = 11010; sign-extend to 6 bits: 111010; append $q_{-1} = 0$.</li>
<li>Triples from the right: $(q_1q_0q_{-1}) = 100 \to -2$; $(q_3q_2q_1) = 101 \to -1$; $(q_5q_4q_3) = 111 \to 0$.</li>
<li>Recoded multiplier $= 0, -1, -2$ (weights 16, 4, 1): $0 - 4 - 2 = -6$. Correct.</li>
<li>Summands (10 bits): $-2\times13 = -26 = 11111\,00110$; $-1\times13\times4 = -52 = 11110\,01100$; third is 0.</li>
<li>Sum: $11111\,00110 + 11110\,01100 = 11101\,10010$ (carry out ignored).</li></ol>
<p class="ans">Answer: 1110110010 = $-78$, with only 2 non-zero summands instead of 5 rows.</p></div>

<div class="wex"><p class="lab">Worked example 8 (bit-pair with a $+2$ digit)</p>
<p class="q">Multiply $(+13)\times(+27)$ with bit-pair recoding (6-bit multiplier, 12-bit summands).</p>
<p class="sol">Solution</p>
<ol><li>$27 = 011011$; append $q_{-1} = 0$.</li>
<li>Triples: $(q_1q_0q_{-1}) = 110 \to -1$; $(q_3q_2q_1) = 101 \to -1$; $(q_5q_4q_3) = 011 \to +2$. Check: $2\times16 - 4 - 1 = 27$.</li>
<li>Summands: $-13 = 1111\,1111\,0011$; $-13\times4 = -52 = 1111\,1100\,1100$; $+2\times13\times16 = 416 = 0001\,1010\,0000$.</li>
<li>Add: $1111\,1111\,0011 + 1111\,1100\,1100 + 0001\,1010\,0000 = 0001\,0101\,1111$ (carries out dropped).</li></ol>
<p class="ans">Answer: $0001\,0101\,1111 = 351 = 13\times27$, using 3 summands instead of 6.</p></div>

<div class="tool"><p class="tt">Booth's multiplication tracer <span>signed integers, n from 2 to 16; also shows Booth and bit-pair recoding</span></p>
<div class="row"><label>Bits n <input data-x="n" type="number" value="5" min="2" max="16"></label>
<label>Multiplicand M <input data-x="m" type="number" value="13"></label>
<label>Multiplier Q <input data-x="q" type="number" value="-6"></label>
<button class="btn p" data-x="go" type="button">Trace</button></div>
<div class="out" data-x="out"></div></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Using a logical shift in Booth's algorithm. It must be an <b>arithmetic</b> shift: copy A's sign bit.</li>
<li>Looking at $Q_{-1}Q_0$ in the wrong order: 10 (current 1, previous 0) means subtract.</li>
<li>Shifting before the add/subtract. In each step the test and the add/subtract come first, then the shift.</li>
<li>Forgetting to sign-extend the multiplier before bit-pair grouping when $n$ is odd.</li>
<li>Reading the result from A alone. The product is the full 2n-bit A:Q.</li>
<li>Applying the unsigned shift-and-add method to a negative multiplier. It needs Booth (or sign-magnitude handling of the signs).</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Booth actions for $Q_0Q_{-1}$</div><div class="bk">10: A − M; 01: A + M; 00 and 11: nothing; then arithmetic shift right.</div></div>
<div class="flip"><div class="fr">Why Booth works</div><div class="bk">A run of 1s from bit j to bit k equals $2^{k+1} - 2^j$: subtract at the run's start, add after its end.</div></div>
<div class="flip"><div class="fr">Booth best and worst case</div><div class="bk">Best: long runs of 1s. Worst: 0101...01, an operation every step.</div></div>
<div class="flip"><div class="fr">Mano names</div><div class="bk">BR = M, AC = A, QR = Q, $Q_n$ = $Q_0$, $Q_{n+1}$ = $Q_{-1}$, SC = count.</div></div>
<div class="flip"><div class="fr">Bit-pair digit formula</div><div class="bk">$-2q_{i+1} + q_i + q_{i-1}$; 011 → +2, 100 → −2, 000 and 111 → 0.</div></div>
<div class="flip"><div class="fr">Summands with bit-pair</div><div class="bk">n/2 instead of n.</div></div>
<div class="flip"><div class="fr">Sequential multiplier registers</div><div class="bk">C, A, Q (shift right together), M; add M to A when $q_0 = 1$.</div></div>
<div class="flip"><div class="fr">Booth edge case</div><div class="bk">$M = -2^{n-1}$: $-M$ does not fit in n bits; give A and M an extra bit.</div></div>
</div>
`,
  quiz: [
    {q: 'In Booth\'s algorithm, Q0 Q-1 = 10 means', o: ['A = A + M', 'A = A - M', 'Shift only', 'Stop'], a: 1, w: 'The start of a run of 1s: subtract M. 01 (end of a run) adds M; 00 and 11 only shift; the algorithm stops on the count, not on a bit pattern.'},
    {q: 'Booth recoding of multiplier 0111 (with q-1 = 0) is', o: ['+1 0 0 -1', '0 +1 +1 +1', '+1 -1 0 0', '-1 0 0 +1'], a: 0, w: String.raw`$8 - 1 = 7$: +1 at bit 3, $-1$ at bit 0. 0 +1 +1 +1 is just the original bits; the other two evaluate to 4 and $-7$.`},
    {q: 'The worst case for Booth\'s algorithm is a multiplier like', o: ['00000000', '11111111', '01010101', '00001111'], a: 2, w: 'Alternating bits give an add or subtract at every step. All 0s or all 1s need none (11111111 = -1 needs one subtract), and 00001111 needs only two.'},
    {q: 'Bit-pair triple 011 recodes to', o: ['+1', '+2', '-1', '-2'], a: 1, w: String.raw`$-2(0) + 1 + 1 = +2$. 100 gives $-2$; 001 and 010 give +1; 101 and 110 give $-1$.`},
    {q: 'Multiplying two 8-bit numbers produces a product of', o: ['8 bits', '9 bits', '16 bits', '64 bits'], a: 2, w: 'n x n bits gives 2n bits: 255 x 255 = 65025 needs 16 bits.'},
    {q: 'In the sequential multiplier, after each add the registers C, A, Q are', o: ['Shifted left', 'Shifted right', 'Cleared', 'Complemented'], a: 1, w: 'Shift right so the next multiplier bit reaches q0 and the finished product bit moves into Q.'},
    {q: 'Bit-pair recoding of an n-bit multiplier needs at most how many summands?', o: ['n', 'n/2', '2n', String.raw`$\log_2 n$`], a: 1, w: 'Each pair of bits gives one summand, so n/2. n is plain shift-and-add.'},
    {q: 'Arithmetic shift right of A:Q:Q-1 = 10110 : 01011 : 0 gives', o: ['01011 : 00101 : 1', '11011 : 00101 : 1', '11011 : 10101 : 1', '01011 : 10101 : 1'], a: 1, w: 'A keeps its sign bit 1 (11011); A\'s old LSB 0 enters Q\'s MSB, so Q = 00101; Q\'s old LSB 1 goes to Q-1. 01011 is a logical shift of A; 10101 would need a 1 to enter Q.'},
    {q: 'How many add/subtract operations does Booth\'s algorithm perform for the multiplier 0011110000?', o: ['4', '2', '10', '5'], a: 1, w: 'Recoding: 0 +1 0 0 0 -1 0 0 0 0: one subtract at the start of the run of 1s and one add after its end. 4 counts the 1s, which is what shift-and-add would need.'},
    {q: 'In your slides\' notation, Qn Qn+1 = 01 means', o: ['AC = AC + BR', String.raw`AC = AC + $\overline{BR}$ + 1`, 'ashr only', 'SC = SC + 1'], a: 0, w: String.raw`01 adds the multiplicand BR. 10 subtracts it ($AC + \overline{BR} + 1$). SC is decremented, never incremented.`},
    {q: '4-bit Booth trace ends with A = 1110 and Q = 1011. The product is', o: ['+235', '-21', '-5', '+21'], a: 1, w: 'A:Q = 11101011 is a negative 8-bit number; its 2\'s complement is 00010101 = 21, so -21. 235 is the unsigned reading.'},
    {q: 'Why can Booth\'s algorithm with 4-bit A not compute (-8) x (-8) correctly?', o: ['The product needs 9 bits', 'A - M = A + 8, and +8 does not fit in a 4-bit register', 'Booth cannot multiply two negatives', 'Q-1 overflows'], a: 1, w: 'The product 64 fits in 8 bits, and Booth handles two negatives fine (see -9 x -13). The problem is forming -M = +8 in 4 bits.'},
    {q: 'The array multiplier for n x n bits needs about how many AND gates?', o: ['n', '2n', String.raw`$n^2$`, String.raw`$2^n$`], a: 2, w: String.raw`One AND gate per partial-product bit $m_jq_i$: $n \times n$. Its adders also grow as $n^2$, which is why it is fast but large.`},
    {q: 'Spot the error: "In Booth\'s algorithm we first shift A, Q, Q-1 right and then look at Q0 Q-1 to add or subtract."', o: ['It is correct', 'Wrong: test and add/subtract first, then shift', 'Wrong: the shift must be logical', 'Wrong: Q-1 is never shifted'], a: 1, w: 'Each step tests the current pair, adds or subtracts, and only then shifts. Shifting first would test the wrong pair. The shift is arithmetic, and Q0 moves into Q-1 on every shift.'}
  ],
  exam: [
    {q: 'Explain Booth\'s multiplication algorithm with a flowchart. Multiply (-9) x (+5) using Booth\'s algorithm with 5-bit registers, showing A, Q, Q-1 and M at each step.', m: 10, ans: String.raw`<p><b>Flowchart (3 marks).</b> Initialise A = 0, $Q_{-1}$ = 0, count = n; test $Q_0Q_{-1}$ (10: A−M, 01: A+M); arithmetic shift right A, Q, $Q_{-1}$; decrement count; repeat until 0 (see the flowchart in the lesson).</p>
<p><b>Trace (6 marks).</b> M = $-9$ = 10111, $-M$ = 01001, Q = $+5$ = 00101.</p>
<div class="tw"><table><tr><th>Step</th><th class="l">Action</th><th>A</th><th>Q</th><th>$Q_{-1}$</th></tr><tr class="hl"><td>0</td><td class="l">Initialise</td><td>00000</td><td>00101</td><td>0</td></tr><tr><td>1</td><td class="l r">10: A = A &minus; M</td><td class="r">01001</td><td>00101</td><td>0</td></tr><tr><td>1</td><td class="l b">arithmetic shift right</td><td>00100</td><td>10010</td><td>1</td></tr><tr><td>2</td><td class="l g">01: A = A + M</td><td class="g">11011</td><td>10010</td><td>1</td></tr><tr><td>2</td><td class="l b">arithmetic shift right</td><td>11101</td><td>11001</td><td>0</td></tr><tr><td>3</td><td class="l r">10: A = A &minus; M</td><td class="r">00110</td><td>11001</td><td>0</td></tr><tr><td>3</td><td class="l b">arithmetic shift right</td><td>00011</td><td>01100</td><td>1</td></tr><tr><td>4</td><td class="l g">01: A = A + M</td><td class="g">11010</td><td>01100</td><td>1</td></tr><tr><td>4</td><td class="l b">arithmetic shift right</td><td>11101</td><td>00110</td><td>0</td></tr><tr><td>5</td><td class="l b">00: arithmetic shift right</td><td>11110</td><td>10011</td><td>0</td></tr></table></div>
<p><b>Result (1 mark).</b> Product A:Q = 11110 10011 = $-45$. (Check: 2's complement 00001 01101 = 45.)</p>`},
    {q: 'Show the sequential (shift-and-add) multiplication of 1010 x 1101 with C, A, Q registers and draw the hardware.', m: 8, ans: String.raw`<p><b>Hardware (3 marks).</b> n-bit adder; registers M (multiplicand), A, Q (multiplier), C; a control sequencer; a multiplexer selects M or 0 according to $q_0$; C, A, Q shift right together (see the figure in the lesson).</p>
<p><b>Trace (5 marks).</b> M = 1010 (10), Q = 1101 (13).</p>
<div class="tw"><table><tr><th class="l">Step</th><th>C</th><th>A</th><th>Q</th></tr><tr class="hl"><td class="l">Initial</td><td>0</td><td>0000</td><td>1101</td></tr><tr><td class="l g">1: $q_0=1$, add M</td><td>0</td><td class="g">1010</td><td>1101</td></tr><tr><td class="l b">1: shift right C, A, Q</td><td>0</td><td>0101</td><td>0110</td></tr><tr><td class="l b">2: $q_0=0$, no add; shift</td><td>0</td><td>0010</td><td>1011</td></tr><tr><td class="l g">3: $q_0=1$, add M</td><td>0</td><td class="g">1100</td><td>1011</td></tr><tr><td class="l b">3: shift right C, A, Q</td><td>0</td><td>0110</td><td>0101</td></tr><tr><td class="l g">4: $q_0=1$, add M</td><td>1</td><td class="g">0000</td><td>0101</td></tr><tr><td class="l b">4: shift right C, A, Q</td><td>0</td><td>1000</td><td>0010</td></tr></table></div>
<p>Product = 1000 0010 = 130 = 10 × 13.</p>`},
    {q: 'Explain bit-pair recoding. Recode the multiplier $-11$ (6-bit) and multiply $(+9)\times(-11)$ using it.', m: 8, ans: String.raw`<p><b>Theory (3 marks).</b> Table of the eight triples and digits; digit $= -2q_{i+1} + q_i + q_{i-1}$. Each pair contributes one summand with weight $4^k$, halving the summands.</p>
<p><b>Recoding (2 marks).</b> $-11$ in 6 bits = 110101; append $q_{-1} = 0$. Triples: $(q_1q_0q_{-1}) = 010 \to +1$; $(q_3q_2q_1) = 010 \to +1$; $(q_5q_4q_3) = 110 \to -1$. Digits (weights 16, 4, 1): $-1, +1, +1$: $-16+4+1 = -11$. Correct.</p>
<p><b>Multiplication (3 marks).</b> Summands (12 bits): $+9 = 000000001001$; $+9\times4 = 36 = 000000100100$; $-9\times16 = -144 = 111101110000$. Sum $= 9 + 36 - 144 = -99 = 111110011101$.</p>`},
    {q: 'Using the notation of your slides (BR, AC, QR, $Q_{n+1}$, SC), multiply $(-7)\times(+6)$ by Booth\'s algorithm with 4-bit registers.', m: 6, ans: String.raw`<p>BR = $-7$ = 1001, $\overline{BR}+1$ = 0111, QR = $+6$ = 0110, AC = 0000, $Q_{n+1}$ = 0, SC = 4.</p>
<div class="tw"><table><tr><th>$Q_nQ_{n+1}$</th><th class="l">Comment</th><th>AC</th><th>QR</th><th>$Q_{n+1}$</th><th>SC</th></tr><tr class="hl"><td></td><td class="l">Initial</td><td>0000</td><td>0110</td><td>0</td><td>4</td></tr><tr><td>00</td><td class="l b">ashr</td><td>0000</td><td>0011</td><td>0</td><td>3</td></tr><tr><td class="r">10</td><td class="l r">Subtract BR (add $\overline{BR}+1$)</td><td class="r">0111</td><td>0011</td><td>0</td><td></td></tr><tr><td></td><td class="l b">ashr</td><td>0011</td><td>1001</td><td>1</td><td>2</td></tr><tr><td>11</td><td class="l b">ashr</td><td>0001</td><td>1100</td><td>1</td><td>1</td></tr><tr><td class="g">01</td><td class="l g">Add BR</td><td class="g">1010</td><td>1100</td><td>1</td><td></td></tr><tr><td></td><td class="l b">ashr</td><td>1101</td><td>0110</td><td>0</td><td>0</td></tr></table></div>
<p>Product AC:QR = 1101 0110 = $-42$ (2's complement 0010 1010 = 42). Check: $-7\times6 = -42$.</p>`},
    {q: 'Compare the array multiplier, the sequential shift-and-add multiplier and Booth\'s algorithm in terms of hardware, speed and handling of signed operands. For the multipliers 0011110000 and 0101010101, find the number of add/subtract operations needed by shift-and-add and by Booth.', m: 8, ans: String.raw`<div class="tw"><table><tr><th class="l">Feature</th><th class="l">Array</th><th class="l">Shift-and-add</th><th class="l">Booth</th></tr>
<tr><td class="l">Hardware</td><td class="l">$n^2$ AND gates and about $n^2$ full adders</td><td class="l">one n-bit adder, registers, sequencer</td><td class="l">one adder/subtractor, registers, $Q_{-1}$ flip-flop</td></tr>
<tr><td class="l">Speed</td><td class="l">one pass, delay grows as n</td><td class="l">n cycles</td><td class="l">n cycles, fewer operations on runs of 1s</td></tr>
<tr><td class="l">Signed operands</td><td class="l">needs extra correction</td><td class="l">unsigned (signs handled separately)</td><td class="l">2's complement directly</td></tr></table></div>
<p>0011110000: shift-and-add adds once per 1 bit: 4 additions. Booth recoding 0 +1 0 0 0 $-1$ 0 0 0 0: 2 operations.</p>
<p>0101010101: shift-and-add: 5 additions. Booth: +1 $-1$ +1 $-1$ ... : 10 operations (worst case). Bit-pair recoding of the same multiplier gives five +1 digits: 5 summands.</p>`},
    {q: 'Prove that Booth recoding gives the correct value of a 2\'s complement multiplier, and recode 011011 (+27) and 10011 ($-13$).', m: 6, ans: String.raw`<p>Booth digit $d_i = q_{i-1} - q_i$ (with $q_{-1} = 0$). Then $\sum_{i=0}^{n-1} d_i2^i = \sum q_{i-1}2^i - \sum q_i2^i = \sum_{i=0}^{n-2} q_i2^{i+1} - \sum_{i=0}^{n-1} q_i2^i = \sum_{i=0}^{n-2} q_i2^i - q_{n-1}2^{n-1}$, which is exactly the 2's complement value. So no correction is needed for a negative multiplier.</p>
<p>011011: pairs from the right give $d_0..d_5 = -1, 0, +1, -1, 0, +1$: recoded $+1\,0\,{-1}\,{+1}\,0\,{-1}$ $= 32 - 8 + 4 - 1 = 27$.</p>
<p>10011: $d_0..d_4 = -1, 0, +1, 0, -1$: recoded ${-1}\,0\,{+1}\,0\,{-1}$ $= -16 + 4 - 1 = -13$.</p>`},
    {q: 'Multiply $(+13)\times(+27)$ using bit-pair recoding. Show the recoded digits and the summands.', m: 5, ans: String.raw`<p>27 = 011011, $q_{-1} = 0$. Triples: 110 → $-1$ (weight 1), 101 → $-1$ (weight 4), 011 → +2 (weight 16). Check $32 - 4 - 1 = 27$.</p>
<p>Summands (12 bits): $-13 = 111111110011$; $-52 = 111111001100$; $+416 = 000110100000$.</p>
<p>Sum $= 000101011111 = 351 = 13\times27$.</p>`}
  ],
  init: function (root) {
    var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
    function bin(v, n) { var s = ''; for (var i = n - 1; i >= 0; i--) s += (v >> i) & 1; return s; }
    function run() {
      var out = q('out');
      var n = parseInt(q('n').value, 10), m = parseInt(q('m').value, 10), r = parseInt(q('q').value, 10);
      if (!(n >= 2 && n <= 16)) { out.textContent = 'Choose n from 2 to 16.'; return; }
      var lo = -Math.pow(2, n - 1), hi = Math.pow(2, n - 1) - 1;
      if (isNaN(m) || isNaN(r) || m <= lo || m > hi || r < lo || r > hi) {
        out.textContent = 'With n = ' + n + ', M must be from ' + (lo + 1) + ' to ' + hi + ' (so that -M fits) and Q from ' + lo + ' to ' + hi + '.';
        return;
      }
      var mask = (1 << n) - 1, A = 0, Q = r & mask, q1 = 0, M = m & mask, negM = (-m) & mask, sign = 1 << (n - 1);
      var rows = [['0', 'Initialise (M = ' + bin(M, n) + ', -M = ' + bin(negM, n) + ')', bin(A, n), bin(Q, n), '0', '']];
      for (var i = 1; i <= n; i++) {
        var pair = String(Q & 1) + String(q1);
        if (pair === '10') { A = (A + negM) & mask; rows.push([String(i), '10: A = A - M', bin(A, n), bin(Q, n), String(q1), 'r']); }
        else if (pair === '01') { A = (A + M) & mask; rows.push([String(i), '01: A = A + M', bin(A, n), bin(Q, n), String(q1), 'g']); }
        q1 = Q & 1;
        Q = (Q >> 1) | ((A & 1) << (n - 1));
        A = (A >> 1) | (A & sign);
        rows.push([String(i), (pair === '00' || pair === '11' ? pair + ': ' : '') + 'arithmetic shift right', bin(A, n), bin(Q, n), String(q1), 'b']);
      }
      var prod = A * Math.pow(2, n) + Q;
      if (A & sign) prod -= Math.pow(2, 2 * n);
      var h = '<div class="tw"><table><tr><th>Step</th><th class="l">Action</th><th>A</th><th>Q</th><th>Q-1</th></tr>';
      rows.forEach(function (x) { h += '<tr><td>' + x[0] + '</td><td class="l' + (x[5] ? ' ' + x[5] : '') + '">' + x[1] + '</td><td>' + x[2] + '</td><td>' + x[3] + '</td><td>' + x[4] + '</td></tr>'; });
      h += '</table></div><p>Product A:Q = ' + bin(A, n) + ' ' + bin(Q, n) + ' = ' + prod + ' (check: ' + m + ' x ' + r + ' = ' + (m * r) + ')</p>';
      var qb = r & mask, prev = 0, dig = [], ops = 0, k;
      for (k = 0; k < n; k++) { var bk = (qb >> k) & 1, d = prev - bk; if (d) ops++; dig.unshift(d > 0 ? '+1' : (d < 0 ? '-1' : '0')); prev = bk; }
      var nn = n % 2 ? n + 1 : n, qe = r & ((1 << nn) - 1), pd = [], pp = 0, pv;
      for (k = 0; k < nn; k += 2) { pv = -2 * ((qe >> (k + 1)) & 1) + ((qe >> k) & 1) + pp; pd.unshift(pv > 0 ? '+' + pv : String(pv)); pp = (qe >> (k + 1)) & 1; }
      h += '<p>Booth recoding of Q = ' + bin(r & mask, n) + ': ' + dig.join(' ') + ' (' + ops + ' add/subtract operations). Bit-pair recoding' + (n % 2 ? ' (after sign-extending to ' + nn + ' bits)' : '') + ': ' + pd.join(' ') + ' (weights 4^k, ' + (nn / 2) + ' summands).</p>';
      out.innerHTML = h;
    }
    q('go').addEventListener('click', run);
    run();
  }
});

COURSE.lessons.push({
  id: 'm4-4',
  mod: 4,
  title: 'Division: restoring and non-restoring',
  min: 50,
  hy: true,
  html: String.raw`
<p class="lead">Binary division is repeated shift and subtract. The restoring method undoes a subtraction that went negative; the non-restoring method skips the undo and fixes it in the next step. Expect a full register trace in CAT-2 or FAT.</p>

<h2>Registers</h2>
<div class="box def"><p class="t">Division registers (n-bit unsigned)</p>
<p><b>Q</b> holds the dividend at the start and the quotient at the end. <b>M</b> holds the divisor (with a leading 0, $n+1$ bits). <b>A</b> ($n+1$ bits, so it can hold a sign) starts at 0 and ends with the remainder. At the end: dividend $=$ M $\times$ Q $+$ A, with $0 \le A &lt; M$.</p></div>
<svg viewBox="0 0 460 220" class="fig" role="img" aria-label="Division hardware: A of n+1 bits and Q of n bits shift left together; an (n+1)-bit adder/subtractor adds or subtracts the divisor M from A; the sign bit of A sets q0; a control sequencer runs n cycles">
<defs><marker id="m44a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="currentColor"/></marker></defs>
<text x="215" y="13" font-size="11" text-anchor="middle" class="t-acc">&#8592; shift A, Q left together</text>
<rect x="40" y="20" width="30" height="30" rx="4" class="s-red f-red" stroke-width="2"/><text x="55" y="40" font-size="11" text-anchor="middle" class="t-red">a_n</text>
<rect x="70" y="20" width="150" height="30" rx="4" class="s-blue f-blue" stroke-width="2"/><text x="145" y="40" font-size="12" text-anchor="middle" class="t-blue">A (remainder)</text>
<rect x="220" y="20" width="150" height="30" rx="4" class="s-green f-green" stroke-width="2"/><text x="295" y="40" font-size="12" text-anchor="middle" class="t-green">Q: dividend &#8594; quotient</text>
<rect x="370" y="20" width="30" height="30" rx="4" class="s-green f-green" stroke-width="2"/><text x="385" y="40" font-size="11" text-anchor="middle" class="t-green">q0</text>
<text x="55" y="64" font-size="10" text-anchor="middle" class="t-red">sign</text>
<line x1="55" y1="68" x2="55" y2="200" class="s-red" stroke-width="1.5"/><line x1="55" y1="200" x2="420" y2="200" class="s-red" stroke-width="1.5"/><line x1="420" y1="200" x2="420" y2="60" class="s-red" stroke-width="1.5"/><line x1="420" y1="60" x2="392" y2="52" class="s-red" stroke-width="1.5" marker-end="url(#m44a)"/>
<text x="414" y="193" font-size="10" text-anchor="end" class="t-red">q0 = NOT sign of A</text>
<rect x="90" y="110" width="170" height="40" rx="6" class="s-purple f-purple" stroke-width="2"/><text x="175" y="128" font-size="11" text-anchor="middle" class="t-purple">(n+1)-bit adder/subtractor</text><text x="175" y="143" font-size="10" text-anchor="middle" class="t-purple">A + M or A &#8722; M</text>
<line x1="120" y1="50" x2="120" y2="108" class="s-blue" stroke-width="1.5" marker-end="url(#m44a)"/><text x="114" y="84" font-size="10" text-anchor="end" class="t-blue">A</text>
<line x1="200" y1="110" x2="200" y2="52" class="s-purple" stroke-width="1.5" marker-end="url(#m44a)"/><text x="206" y="84" font-size="10" class="t-purple">result</text>
<rect x="280" y="150" width="120" height="30" rx="4" class="s-teal f-teal" stroke-width="2"/><text x="340" y="170" font-size="11" text-anchor="middle" class="t-teal">M: 0, divisor</text>
<line x1="280" y1="165" x2="262" y2="140" class="s-teal" stroke-width="1.5" marker-end="url(#m44a)"/>
<rect x="280" y="96" width="120" height="30" rx="12" class="s-gray f-gray" stroke-width="1.5"/><text x="340" y="115" font-size="10" text-anchor="middle" class="t-mute">control: n cycles</text>
<line x1="280" y1="111" x2="262" y2="120" class="s-gray" stroke-width="1.5" marker-end="url(#m44a)"/>
</svg>

<p>It is long division in base 2: each cycle brings down the next dividend bit (the left shift), tries to subtract the divisor, and writes 1 in the quotient if it fits, 0 if not.</p>

<h2>Restoring division</h2>
<div class="box formula"><p class="t">Algorithm (repeat n times)</p>
<ol><li>Shift A and Q left one place (Q's MSB moves into A's LSB).</li>
<li>Subtract: $A = A - M$.</li>
<li>If A's sign bit is 1 (negative): set $q_0 = 0$ and <b>restore</b> $A = A + M$. Otherwise set $q_0 = 1$.</li></ol>
<p>At the end Q = quotient, A = remainder.</p></div>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Divide 8 by 3 (Q = 1000, M = 00011) using restoring division.</p>
<p class="sol">Solution</p>
<div class="tw"><table><tr><th class="l">Cycle</th><th class="l">Operation</th><th>A</th><th>Q</th></tr><tr class="hl"><td class="l">Initial</td><td class="l">M = 00011, $-$M = 11101</td><td>00000</td><td>1000</td></tr><tr><td class="l">1</td><td class="l b">Shift left A, Q</td><td>00001</td><td>000_</td></tr><tr><td class="l"></td><td class="l">A &minus; M</td><td class="r">11110</td><td></td></tr><tr><td class="l"></td><td class="l r">Negative: $q_0 = 0$, restore A = A + M</td><td>00001</td><td>0000</td></tr><tr><td class="l">2</td><td class="l b">Shift left A, Q</td><td>00010</td><td>000_</td></tr><tr><td class="l"></td><td class="l">A &minus; M</td><td class="r">11111</td><td></td></tr><tr><td class="l"></td><td class="l r">Negative: $q_0 = 0$, restore A = A + M</td><td>00010</td><td>0000</td></tr><tr><td class="l">3</td><td class="l b">Shift left A, Q</td><td>00100</td><td>000_</td></tr><tr><td class="l"></td><td class="l">A &minus; M</td><td class="g">00001</td><td></td></tr><tr><td class="l"></td><td class="l g">Positive: $q_0 = 1$</td><td>00001</td><td>0001</td></tr><tr><td class="l">4</td><td class="l b">Shift left A, Q</td><td>00010</td><td>001_</td></tr><tr><td class="l"></td><td class="l">A &minus; M</td><td class="r">11111</td><td></td></tr><tr><td class="l"></td><td class="l r">Negative: $q_0 = 0$, restore A = A + M</td><td>00010</td><td>0010</td></tr></table></div>
<p class="ans">Answer: quotient Q = 0010 = 2, remainder A = 00010 = 2. Check: $3\times2+2 = 8$.</p></div>

<div class="wex"><p class="lab">Worked example 2 (from your class slides)</p>
<p class="q">Divide 11 by 3 with the restoring algorithm, n = 4: Q = 1011 (dividend), M = 00011 (divisor), $-M$ = 11101. Use the slide flowchart: shift left AQ; $A \leftarrow A - M$; if the MSB of A (written A[n]) is 1, set $Q[0] \leftarrow 0$ and restore A, else $Q[0] \leftarrow 1$; $n \leftarrow n - 1$.</p>
<p class="sol">Solution</p>
<p>Click through the cycles first, then check the slide-style table.</p>
<div class="steps">
<div class="st"><b>Set up.</b> Q = 1011 (dividend 11), M = 00011 (divisor 3), $-$M = 11101, A = 00000 (n + 1 = 5 bits). <span class="tag blue">A 00000</span> <span class="tag green">Q 1011</span></div>
<div class="st"><b>Cycle 1.</b> Shift A, Q left: A = 00001, Q = 011_. A &minus; M = 11110 (sign 1, negative), so $q_0 = 0$ and restore A = 00001. <span class="tag blue">A 00001</span> <span class="tag green">Q 0110</span></div>
<div class="st"><b>Cycle 2.</b> Shift A, Q left: A = 00010, Q = 110_. A &minus; M = 11111 (sign 1, negative), so $q_0 = 0$ and restore A = 00010. <span class="tag blue">A 00010</span> <span class="tag green">Q 1100</span></div>
<div class="st"><b>Cycle 3.</b> Shift A, Q left: A = 00101, Q = 100_. A &minus; M = 00010 (sign 0, positive), so $q_0 = 1$ and keep A. <span class="tag blue">A 00010</span> <span class="tag green">Q 1001</span></div>
<div class="st"><b>Cycle 4.</b> Shift A, Q left: A = 00101, Q = 001_. A &minus; M = 00010 (sign 0, positive), so $q_0 = 1$ and keep A. <span class="tag blue">A 00010</span> <span class="tag green">Q 0011</span></div>
<div class="st"><b>Result.</b> Quotient Q = 0011 = 3, remainder A = 00010 = 2. Check: $3 \times 3 + 2 = 11$.</div>
</div>
<div class="tw"><table><tr><th class="l">n</th><th class="l">Action</th><th>A</th><th>Q</th></tr>
<tr class="hl"><td class="l">4</td><td class="l">Initial</td><td>00000</td><td>1011</td></tr>
<tr><td class="l"></td><td class="l b">Shift left AQ</td><td>00001</td><td>011_</td></tr>
<tr><td class="l"></td><td class="l">$A \leftarrow A - M$ (add 11101)</td><td class="r">11110</td><td>011_</td></tr>
<tr><td class="l">3</td><td class="l r">MSB 1: $Q[0] \leftarrow 0$, restore A</td><td>00001</td><td>0110</td></tr>
<tr><td class="l"></td><td class="l b">Shift left AQ</td><td>00010</td><td>110_</td></tr>
<tr><td class="l"></td><td class="l">$A \leftarrow A - M$</td><td class="r">11111</td><td>110_</td></tr>
<tr><td class="l">2</td><td class="l r">MSB 1: $Q[0] \leftarrow 0$, restore A</td><td>00010</td><td>1100</td></tr>
<tr><td class="l"></td><td class="l b">Shift left AQ</td><td>00101</td><td>100_</td></tr>
<tr><td class="l"></td><td class="l">$A \leftarrow A - M$</td><td class="g">00010</td><td>100_</td></tr>
<tr><td class="l">1</td><td class="l g">MSB 0: $Q[0] \leftarrow 1$</td><td>00010</td><td>1001</td></tr>
<tr><td class="l"></td><td class="l b">Shift left AQ</td><td>00101</td><td>001_</td></tr>
<tr><td class="l"></td><td class="l">$A \leftarrow A - M$</td><td class="g">00010</td><td>001_</td></tr>
<tr><td class="l">0</td><td class="l g">MSB 0: $Q[0] \leftarrow 1$; stop</td><td>00010</td><td>0011</td></tr></table></div>
<p class="ans">Answer: quotient Q = 0011 = 3, remainder A = 00010 = 2. Check: $3\times3 + 2 = 11$.</p></div>

<div class="wex"><p class="lab">Worked example 3 (5-bit restoring)</p>
<p class="q">Divide 23 by 6 with restoring division, n = 5 (Q = 10111, M = 000110).</p>
<p class="sol">Solution</p>
<div class="tw"><table><tr><th class="l">Cycle</th><th class="l">Operation</th><th>A</th><th>Q</th></tr><tr class="hl"><td class="l">Initial</td><td class="l">M = 000110, $-$M = 111010</td><td>000000</td><td>10111</td></tr><tr><td class="l">1</td><td class="l b">Shift left A, Q</td><td>000001</td><td>0111_</td></tr><tr><td class="l"></td><td class="l">A &minus; M</td><td class="r">111011</td><td></td></tr><tr><td class="l"></td><td class="l r">Negative: $q_0 = 0$, restore A = A + M</td><td>000001</td><td>01110</td></tr><tr><td class="l">2</td><td class="l b">Shift left A, Q</td><td>000010</td><td>1110_</td></tr><tr><td class="l"></td><td class="l">A &minus; M</td><td class="r">111100</td><td></td></tr><tr><td class="l"></td><td class="l r">Negative: $q_0 = 0$, restore A = A + M</td><td>000010</td><td>11100</td></tr><tr><td class="l">3</td><td class="l b">Shift left A, Q</td><td>000101</td><td>1100_</td></tr><tr><td class="l"></td><td class="l">A &minus; M</td><td class="r">111111</td><td></td></tr><tr><td class="l"></td><td class="l r">Negative: $q_0 = 0$, restore A = A + M</td><td>000101</td><td>11000</td></tr><tr><td class="l">4</td><td class="l b">Shift left A, Q</td><td>001011</td><td>1000_</td></tr><tr><td class="l"></td><td class="l">A &minus; M</td><td class="g">000101</td><td></td></tr><tr><td class="l"></td><td class="l g">Positive: $q_0 = 1$</td><td>000101</td><td>10001</td></tr><tr><td class="l">5</td><td class="l b">Shift left A, Q</td><td>001011</td><td>0001_</td></tr><tr><td class="l"></td><td class="l">A &minus; M</td><td class="g">000101</td><td></td></tr><tr><td class="l"></td><td class="l g">Positive: $q_0 = 1$</td><td>000101</td><td>00011</td></tr></table></div>
<p class="ans">Answer: quotient 00011 = 3, remainder 000101 = 5. Check: $6\times3 + 5 = 23$. Three of the five cycles needed a restore.</p></div>

<div class="reveal"><button type="button" class="btn">Try it first: what happens when the divisor is larger than the dividend, e.g. 3 / 7?</button><div hidden><p>Every trial subtraction goes negative, so every quotient bit is 0 and A is restored each time. After n cycles Q = 0000 and A = 00011: quotient 0, remainder 3. The algorithm needs no special case. Division by <b>zero</b> is different: A − 0 never goes negative, so Q would fill with 1s; real hardware checks for M = 0 first and raises an exception.</p></div></div>

<h2>Non-restoring division</h2>
<div class="box formula"><p class="t">Why the restore can be skipped</p>
<p>Suppose $A - M$ went negative in a cycle. Restoring gives $A$, and the next cycle shifts and subtracts: $2A - M$. Not restoring leaves $A - M$, and if the next cycle shifts and <b>adds</b>: $2(A - M) + M = 2A - M$. Same result, one operation fewer.</p></div>
<div class="box def"><p class="t">Algorithm</p>
<p><b>Step 1</b> (repeat n times):</p>
<ul><li>If A's sign is 0: shift A, Q left and $A = A - M$.</li>
<li>If A's sign is 1: shift A, Q left and $A = A + M$.</li>
<li>Then if A's sign is 0, $q_0 = 1$; else $q_0 = 0$.</li></ul>
<p><b>Step 2</b>: if A's sign is 1 at the end, $A = A + M$ (final remainder correction). The quotient needs no correction.</p></div>
<svg viewBox="0 0 460 300" class="fig" role="img" aria-label="Non-restoring division flowchart: in each of n cycles, if A is non-negative shift A,Q left and subtract M, otherwise shift and add M; set q0 to 1 if the new A is non-negative, else 0; after n cycles, if A is negative add M once to correct the remainder">
<defs><marker id="m44b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="currentColor"/></marker></defs>
<rect x="120" y="6" width="200" height="26" rx="13" class="s-acc f-acc" stroke-width="2"/><text x="220" y="24" font-size="11" text-anchor="middle" class="t-acc">A &#8592; 0, Q &#8592; dividend, count &#8592; n</text>
<line x1="220" y1="32" x2="220" y2="44" stroke="currentColor" stroke-width="1.5" marker-end="url(#m44b)"/>
<polygon points="220,46 280,66 220,86 160,66" class="s-amber f-amber" stroke-width="2"/><text x="220" y="70" font-size="11" text-anchor="middle" class="t-amber">sign of A?</text>
<line x1="160" y1="66" x2="90" y2="66" stroke="currentColor" stroke-width="1.5"/><line x1="90" y1="66" x2="90" y2="94" stroke="currentColor" stroke-width="1.5" marker-end="url(#m44b)"/><text x="126" y="60" font-size="11" text-anchor="middle" class="t-green">0</text>
<line x1="280" y1="66" x2="350" y2="66" stroke="currentColor" stroke-width="1.5"/><line x1="350" y1="66" x2="350" y2="94" stroke="currentColor" stroke-width="1.5" marker-end="url(#m44b)"/><text x="314" y="60" font-size="11" text-anchor="middle" class="t-red">1</text>
<rect x="20" y="96" width="140" height="34" rx="6" class="s-red f-red" stroke-width="2"/><text x="90" y="111" font-size="11" text-anchor="middle" class="t-red">shift A,Q left</text><text x="90" y="125" font-size="11" text-anchor="middle" class="t-red">A &#8592; A &#8722; M</text>
<rect x="280" y="96" width="140" height="34" rx="6" class="s-green f-green" stroke-width="2"/><text x="350" y="111" font-size="11" text-anchor="middle" class="t-green">shift A,Q left</text><text x="350" y="125" font-size="11" text-anchor="middle" class="t-green">A &#8592; A + M</text>
<line x1="90" y1="130" x2="90" y2="148" stroke="currentColor" stroke-width="1.5"/><line x1="90" y1="148" x2="214" y2="148" stroke="currentColor" stroke-width="1.5"/>
<line x1="350" y1="130" x2="350" y2="148" stroke="currentColor" stroke-width="1.5"/><line x1="350" y1="148" x2="226" y2="148" stroke="currentColor" stroke-width="1.5"/>
<line x1="220" y1="148" x2="220" y2="158" stroke="currentColor" stroke-width="1.5" marker-end="url(#m44b)"/>
<rect x="130" y="160" width="180" height="28" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="220" y="178" font-size="11" text-anchor="middle" class="t-blue">q0 &#8592; 1 if A &#8805; 0, else 0</text>
<line x1="220" y1="188" x2="220" y2="198" stroke="currentColor" stroke-width="1.5" marker-end="url(#m44b)"/>
<rect x="150" y="200" width="140" height="24" rx="6" class="s-purple f-purple" stroke-width="2"/><text x="220" y="216" font-size="11" text-anchor="middle" class="t-purple">count &#8592; count &#8722; 1</text>
<line x1="220" y1="224" x2="220" y2="234" stroke="currentColor" stroke-width="1.5" marker-end="url(#m44b)"/>
<polygon points="220,236 270,254 220,272 170,254" class="s-amber f-amber" stroke-width="2"/><text x="220" y="258" font-size="11" text-anchor="middle" class="t-amber">count = 0?</text>
<line x1="170" y1="254" x2="8" y2="254" stroke="currentColor" stroke-width="1.5"/><line x1="8" y1="254" x2="8" y2="40" stroke="currentColor" stroke-width="1.5"/><line x1="8" y1="40" x2="216" y2="40" stroke="currentColor" stroke-width="1.5" marker-end="url(#m44b)"/><text x="30" y="248" font-size="11" class="t-red">No</text>
<line x1="270" y1="254" x2="300" y2="254" stroke="currentColor" stroke-width="1.5" marker-end="url(#m44b)"/><text x="276" y="248" font-size="10" class="t-green">Yes</text>
<rect x="302" y="238" width="152" height="34" rx="6" class="s-teal f-teal" stroke-width="2"/><text x="378" y="253" font-size="11" text-anchor="middle" class="t-teal">if A &lt; 0: A &#8592; A + M</text><text x="378" y="267" font-size="10" text-anchor="middle" class="t-teal">(final correction)</text>
<text x="378" y="292" font-size="11" text-anchor="middle" class="t-acc">Q = quotient, A = remainder</text>
</svg>


<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">Divide 8 by 3 using non-restoring division.</p>
<p class="sol">Solution</p>
<div class="tw"><table><tr><th class="l">Cycle</th><th class="l">Sign of A before</th><th class="l">Operation</th><th>A</th><th>Q</th></tr><tr class="hl"><td class="l">Initial</td><td class="l"></td><td class="l">M = 00011, $-$M = 11101</td><td>00000</td><td>1000</td></tr><tr><td class="l">1</td><td class="l g">0 (positive)</td><td class="l">shift (A = 00001), A &minus; M; $q_0$ = 0</td><td class="r">11110</td><td>0000</td></tr><tr><td class="l">2</td><td class="l r">1 (negative)</td><td class="l">shift (A = 11100), A + M; $q_0$ = 0</td><td class="r">11111</td><td>0000</td></tr><tr><td class="l">3</td><td class="l r">1 (negative)</td><td class="l">shift (A = 11110), A + M; $q_0$ = 1</td><td class="g">00001</td><td>0001</td></tr><tr><td class="l">4</td><td class="l g">0 (positive)</td><td class="l">shift (A = 00010), A &minus; M; $q_0$ = 0</td><td class="r">11111</td><td>0010</td></tr><tr><td class="l">Final</td><td class="l r">1 (negative)</td><td class="l">Correction: A = A + M</td><td class="g">00010</td><td>0010</td></tr></table></div>
<p class="ans">Answer: quotient 2, remainder 2, with one add or subtract per cycle and no restore operations (restoring needed 3 extra additions for the same division).</p></div>

<div class="wex"><p class="lab">Worked example 5 (non-restoring, step by step)</p>
<p class="q">Divide 13 by 5 using non-restoring division with n = 4 (Q = 1101, M = 00101).</p>
<p class="sol">Solution</p>
<div class="steps">
<div class="st"><b>Set up.</b> Q = 1101 (dividend 13), M = 00101 (divisor 5), $-$M = 11011, A = 00000. <span class="tag blue">A 00000</span> <span class="tag green">Q 1101</span></div>
<div class="st"><b>Cycle 1.</b> A is positive (or zero), so shift A, Q left (A = 00001) and subtract M: A = 11100. Sign of A is now 1, so $q_0$ = 0. <span class="tag blue">A 11100</span> <span class="tag green">Q 1010</span></div>
<div class="st"><b>Cycle 2.</b> A is negative, so shift A, Q left (A = 11001) and add M: A = 11110. Sign of A is now 1, so $q_0$ = 0. <span class="tag blue">A 11110</span> <span class="tag green">Q 0100</span></div>
<div class="st"><b>Cycle 3.</b> A is negative, so shift A, Q left (A = 11100) and add M: A = 00001. Sign of A is now 0, so $q_0$ = 1. <span class="tag blue">A 00001</span> <span class="tag green">Q 1001</span></div>
<div class="st"><b>Cycle 4.</b> A is positive (or zero), so shift A, Q left (A = 00011) and subtract M: A = 11110. Sign of A is now 1, so $q_0$ = 0. <span class="tag blue">A 11110</span> <span class="tag green">Q 0010</span></div>
<div class="st"><b>Correction.</b> A ends negative, so add M once more: A = 00011. <span class="tag blue">A 00011</span> <span class="tag green">Q 0010</span></div>
<div class="st"><b>Result.</b> Quotient Q = 0010 = 2, remainder A = 00011 = 3. Check: $5 \times 2 + 3 = 13$.</div>
</div>
<p class="ans">Answer: quotient 0010 = 2, remainder 00011 = 3. The final correction was needed because A ended negative.</p></div>

<div class="wex"><p class="lab">Worked example 6</p>
<p class="q">Divide 11 by 3 by non-restoring division (compare with the slide's restoring trace in worked example 2).</p>
<p class="sol">Solution</p>
<div class="tw"><table><tr><th class="l">Cycle</th><th class="l">Sign of A before</th><th class="l">Operation</th><th>A</th><th>Q</th></tr><tr class="hl"><td class="l">Initial</td><td class="l"></td><td class="l">M = 00011, $-$M = 11101</td><td>00000</td><td>1011</td></tr><tr><td class="l">1</td><td class="l g">0 (positive)</td><td class="l">shift (A = 00001), A &minus; M; $q_0$ = 0</td><td class="r">11110</td><td>0110</td></tr><tr><td class="l">2</td><td class="l r">1 (negative)</td><td class="l">shift (A = 11100), A + M; $q_0$ = 0</td><td class="r">11111</td><td>1100</td></tr><tr><td class="l">3</td><td class="l r">1 (negative)</td><td class="l">shift (A = 11111), A + M; $q_0$ = 1</td><td class="g">00010</td><td>1001</td></tr><tr><td class="l">4</td><td class="l g">0 (positive)</td><td class="l">shift (A = 00101), A &minus; M; $q_0$ = 1</td><td class="g">00010</td><td>0011</td></tr></table></div>
<p class="ans">Answer: quotient 0011 = 3, remainder 00010 = 2, the same as restoring; 4 operations instead of 6, and no correction because A ended positive.</p></div>

<div class="tw"><table><tr><th class="l">Feature</th><th class="l">Restoring</th><th class="l">Non-restoring</th></tr>
<tr><td class="l">Operations per cycle</td><td class="l y">1 or 2 (subtract, maybe add back)</td><td class="l g">exactly 1 (add or subtract)</td></tr>
<tr><td class="l">Decision made from</td><td class="l">sign after $A - M$</td><td class="l">sign of A before the shift</td></tr>
<tr><td class="l">Final correction</td><td class="l g">never</td><td class="l y">$A + M$ if A ends negative</td></tr>
<tr><td class="l">Worst case for n cycles</td><td class="l r">2n add/subtract</td><td class="l g">n + 1</td></tr>
<tr><td class="l">Ease of understanding</td><td class="l g">simpler</td><td class="l">needs the $2A - M$ argument</td></tr></table></div>

<div class="tool"><p class="tt">Division tracer <span>unsigned dividend and divisor, n from 2 to 12</span></p>
<div class="row"><label>Bits n <input data-x="n" type="number" value="4" min="2" max="12"></label>
<label>Dividend <input data-x="q" type="number" value="8" min="0"></label>
<label>Divisor <input data-x="m" type="number" value="3" min="1"></label>
<select data-x="alg"><option value="r">Restoring</option><option value="n">Non-restoring</option></select>
<button class="btn p" data-x="go" type="button">Trace</button></div>
<div class="out" data-x="out"></div></div>

<div class="box note"><p class="t">Beyond the syllabus: signed division</p>
<p>Hardware usually divides the magnitudes and then fixes the signs: quotient sign = sign of dividend XOR sign of divisor; remainder takes the sign of the dividend. For example $-23 / 6$ gives quotient $-3$ and remainder $-5$, because $6\times(-3) + (-5) = -23$.</p></div>

<div class="box tip"><p class="t">Exam tip</p>
<ul><li>Draw four columns (cycle, operation, A, Q) and write the shifted Q with a blank "_" for the bit about to be decided; it makes your trace easy to mark.</li>
<li>Write $-M$ in binary once at the top; every subtraction is then just an addition.</li>
<li>Finish with the check "divisor × quotient + remainder = dividend" in decimal.</li></ul></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Making A only $n$ bits. It needs $n+1$ bits so its sign shows whether $A - M$ went negative.</li>
<li>Setting $q_0$ before the subtraction; $q_0$ depends on the sign <b>after</b> it.</li>
<li>In non-restoring division, deciding add or subtract from the new sign instead of the sign <b>before</b> the shift.</li>
<li>Forgetting the final correction step in non-restoring division (or applying it to the quotient).</li>
<li>Shifting only A. A and Q shift together as one $2n+1$-bit register.</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Restoring: one cycle</div><div class="bk">Shift A,Q left; A − M; negative → $q_0 = 0$ and A + M (restore); else $q_0 = 1$.</div></div>
<div class="flip"><div class="fr">Non-restoring: one cycle</div><div class="bk">A ≥ 0: shift, A − M. A &lt; 0: shift, A + M. Then $q_0$ = 1 if A ≥ 0.</div></div>
<div class="flip"><div class="fr">Non-restoring final step</div><div class="bk">If A is negative at the end, A ← A + M.</div></div>
<div class="flip"><div class="fr">Why skipping the restore works</div><div class="bk">$2(A - M) + M = 2A - M$, the same as restore then shift and subtract.</div></div>
<div class="flip"><div class="fr">Width of A</div><div class="bk">n + 1 bits, so the sign of A − M is visible.</div></div>
<div class="flip"><div class="fr">Where are quotient and remainder?</div><div class="bk">Quotient in Q, remainder in A.</div></div>
<div class="flip"><div class="fr">Divisor bigger than dividend</div><div class="bk">Quotient 0, remainder = dividend; no special case needed.</div></div>
</div>
`,
  quiz: [
    {q: 'Restoring division of 11 by 3 (n = 4) ends with', o: ['Q = 0011, A = 00010', 'Q = 0010, A = 00011', 'Q = 0011, A = 00001', 'Q = 0100, A = 00000'], a: 0, w: 'Quotient 3, remainder 2, as in the slide trace. The others fail the check 3Q + A = 11 or swap the registers.'},
    {q: 'In restoring division, if A becomes negative after A - M, then', o: ['q0 = 1', 'q0 = 0 and A = A + M', 'q0 = 0 and A = A - M', 'Stop'], a: 1, w: 'Restore A and record a 0 quotient bit. q0 = 1 is for a non-negative result; subtracting again makes it worse; the algorithm runs all n cycles.'},
    {q: 'After division, the remainder is in', o: ['Q', 'M', 'A', 'MDR'], a: 2, w: 'A holds the remainder; Q holds the quotient; M still holds the divisor.'},
    {q: 'In non-restoring division, if A is negative at the start of a cycle, the cycle does', o: ['Shift then A - M', 'Shift then A + M', 'Restore then shift', 'Nothing'], a: 1, w: 'A negative A means the previous subtraction overshot: shift and add. There is never a restore step in this method.'},
    {q: 'Why is A given n+1 bits?', o: ['To hold the quotient', 'To hold the sign of A - M', 'For the carry of the multiplier', 'For alignment'], a: 1, w: 'The extra bit shows whether the partial remainder is negative. The quotient lives in Q.'},
    {q: '13 / 4 by any method gives', o: ['Q = 3, R = 1', 'Q = 4, R = 1', 'Q = 3, R = 0', 'Q = 2, R = 5'], a: 0, w: '4 x 3 + 1 = 13. A remainder of 5 is not allowed because it exceeds the divisor.'},
    {q: 'Non-restoring division can skip the restore because', o: [String.raw`$2(A-M) + M = 2A - M$`, String.raw`$2(A+M) - M = 2A$`, 'The sign bit is ignored', 'The quotient is corrected at the end'], a: 0, w: 'Not restoring and then adding in the next cycle gives the same value as restoring and then subtracting. The quotient is never corrected, only the remainder.'},
    {q: 'In non-restoring division, the final correction is needed when', o: ['A is positive at the end', 'A is negative at the end', 'Q is odd', 'Always'], a: 1, w: 'A negative final A is not a valid remainder, so M is added once. If A ends non-negative, nothing is done.'},
    {q: 'Divide 3 by 7 with n = 4 (restoring). The result is', o: ['Q = 0000, A = 00011', 'Q = 0001, A = 00100', 'Q = 0011, A = 00000', 'Overflow'], a: 0, w: 'Every trial subtraction is negative, so all quotient bits are 0 and A keeps the dividend 3. No special case is needed.'},
    {q: 'The maximum number of add/subtract operations in restoring division of n bits is', o: ['n', 'n + 1', '2n', String.raw`$n^2$`], a: 2, w: 'Each cycle can need a subtract and a restore. Non-restoring needs at most n + 1 (n cycles plus a possible correction).'},
    {q: 'Restoring 7 / 2, n = 4: after cycle 3 the registers are', o: ['A = 00001, Q = 1001', 'A = 00011, Q = 1001', 'A = 00001, Q = 1100', 'A = 00000, Q = 1110'], a: 0, w: 'Cycle 3: shift gives A = 00011, A - M = 00001 (positive) so q0 = 1: Q = 1001. 1100 is the state after cycle 2; 1110 after cycle 1.'},
    {q: 'At the start of restoring division, Q holds', o: ['0', 'The divisor', 'The dividend', 'The remainder'], a: 2, w: 'Q starts with the dividend and its bits are shifted out into A one by one while quotient bits fill Q from the right.'},
    {q: 'Spot the error: "In non-restoring division, after A + M the new A is negative, so we restore it before the next cycle."', o: ['It is correct', 'Wrong: there is no restore; the next cycle shifts and adds M', 'Wrong: A is set to zero', 'Wrong: q0 is set to 1'], a: 1, w: 'Non-restoring never restores inside the loop; a negative A just makes the next cycle add. q0 = 0 here, not 1.'},
    {q: 'Signed division of -23 by 6 (sign-magnitude method) gives', o: ['Q = -3, R = -5', 'Q = -4, R = 1', 'Q = 3, R = 5', 'Q = -3, R = 5'], a: 0, w: 'Quotient sign = XOR of the signs (negative); remainder takes the dividend\'s sign: 6(-3) + (-5) = -23. Q = -4, R = 1 is the floor-division convention, not what this hardware does.'}
  ],
  exam: [
    {q: 'Explain the restoring division algorithm with a flowchart and hardware diagram. Perform 7 / 2 with 4-bit registers showing A, Q and M in every step.', m: 10, ans: String.raw`<p><b>Hardware (3 marks).</b> (n+1)-bit adder/subtractor, registers A (n+1 bits), Q (n bits), M (n+1 bits), control sequencer; A and Q shift left together; $q_0$ set from A's sign (see the figure in the lesson).</p>
<p><b>Flowchart (2 marks).</b> A = 0; repeat n times: shift A,Q left; A = A − M; if sign(A) = 1 then $q_0$ = 0, A = A + M else $q_0$ = 1.</p>
<p><b>Trace (5 marks).</b> Q = 0111, M = 00010, $-M$ = 11110, A = 00000.</p>
<div class="tw"><table><tr><th class="l">Cycle</th><th class="l">Operation</th><th>A</th><th>Q</th></tr><tr class="hl"><td class="l">Initial</td><td class="l">M = 00010, $-$M = 11110</td><td>00000</td><td>0111</td></tr><tr><td class="l">1</td><td class="l b">Shift left A, Q</td><td>00000</td><td>111_</td></tr><tr><td class="l"></td><td class="l">A &minus; M</td><td class="r">11110</td><td></td></tr><tr><td class="l"></td><td class="l r">Negative: $q_0 = 0$, restore A = A + M</td><td>00000</td><td>1110</td></tr><tr><td class="l">2</td><td class="l b">Shift left A, Q</td><td>00001</td><td>110_</td></tr><tr><td class="l"></td><td class="l">A &minus; M</td><td class="r">11111</td><td></td></tr><tr><td class="l"></td><td class="l r">Negative: $q_0 = 0$, restore A = A + M</td><td>00001</td><td>1100</td></tr><tr><td class="l">3</td><td class="l b">Shift left A, Q</td><td>00011</td><td>100_</td></tr><tr><td class="l"></td><td class="l">A &minus; M</td><td class="g">00001</td><td></td></tr><tr><td class="l"></td><td class="l g">Positive: $q_0 = 1$</td><td>00001</td><td>1001</td></tr><tr><td class="l">4</td><td class="l b">Shift left A, Q</td><td>00011</td><td>001_</td></tr><tr><td class="l"></td><td class="l">A &minus; M</td><td class="g">00001</td><td></td></tr><tr><td class="l"></td><td class="l g">Positive: $q_0 = 1$</td><td>00001</td><td>0011</td></tr></table></div>
<p>Quotient 0011 = 3, remainder 00001 = 1. Check $2\times3 + 1 = 7$.</p>`},
    {q: 'Explain non-restoring division and why it is faster than restoring division. Perform 11 / 3 using non-restoring division with 4-bit registers.', m: 10, ans: String.raw`<p><b>Reason (3 marks).</b> In restoring division a negative result costs an add (restore) followed by the next cycle's shift and subtract: $2A - M$. Non-restoring leaves $A - M$, then shifts and adds: $2(A - M) + M = 2A - M$, the same value. So each cycle has exactly one add/subtract.</p>
<p><b>Algorithm (2 marks).</b> Sign test before the shift, then $q_0$ from the new sign; final correction if A ends negative.</p>
<p><b>Trace (5 marks).</b> Q = 1011, M = 00011.</p>
<div class="tw"><table><tr><th class="l">Cycle</th><th class="l">Sign of A before</th><th class="l">Operation</th><th>A</th><th>Q</th></tr><tr class="hl"><td class="l">Initial</td><td class="l"></td><td class="l">M = 00011, $-$M = 11101</td><td>00000</td><td>1011</td></tr><tr><td class="l">1</td><td class="l g">0 (positive)</td><td class="l">shift (A = 00001), A &minus; M; $q_0$ = 0</td><td class="r">11110</td><td>0110</td></tr><tr><td class="l">2</td><td class="l r">1 (negative)</td><td class="l">shift (A = 11100), A + M; $q_0$ = 0</td><td class="r">11111</td><td>1100</td></tr><tr><td class="l">3</td><td class="l r">1 (negative)</td><td class="l">shift (A = 11111), A + M; $q_0$ = 1</td><td class="g">00010</td><td>1001</td></tr><tr><td class="l">4</td><td class="l g">0 (positive)</td><td class="l">shift (A = 00101), A &minus; M; $q_0$ = 1</td><td class="g">00010</td><td>0011</td></tr></table></div>
<p>A is positive, so no correction. Quotient = 3, remainder = 2.</p>`},
    {q: 'Divide 14 by 3 using non-restoring division with n = 4. Show the final correction.', m: 6, ans: String.raw`<p>Q = 1110, M = 00011, $-M$ = 11101.</p>
<div class="tw"><table><tr><th class="l">Cycle</th><th class="l">Sign of A before</th><th class="l">Operation</th><th>A</th><th>Q</th></tr><tr class="hl"><td class="l">Initial</td><td class="l"></td><td class="l">M = 00011, $-$M = 11101</td><td>00000</td><td>1110</td></tr><tr><td class="l">1</td><td class="l g">0 (positive)</td><td class="l">shift (A = 00001), A &minus; M; $q_0$ = 0</td><td class="r">11110</td><td>1100</td></tr><tr><td class="l">2</td><td class="l r">1 (negative)</td><td class="l">shift (A = 11101), A + M; $q_0$ = 1</td><td class="g">00000</td><td>1001</td></tr><tr><td class="l">3</td><td class="l g">0 (positive)</td><td class="l">shift (A = 00001), A &minus; M; $q_0$ = 0</td><td class="r">11110</td><td>0010</td></tr><tr><td class="l">4</td><td class="l r">1 (negative)</td><td class="l">shift (A = 11100), A + M; $q_0$ = 0</td><td class="r">11111</td><td>0100</td></tr><tr><td class="l">Final</td><td class="l r">1 (negative)</td><td class="l">Correction: A = A + M</td><td class="g">00010</td><td>0100</td></tr></table></div>
<p>Quotient 0100 = 4, remainder 00010 = 2. Check: $3\times4 + 2 = 14$. The correction was needed because A ended negative (11111) after cycle 4.</p>`},
    {q: 'Divide 21 by 5 using restoring division with 5-bit registers. How many restore operations were needed?', m: 6, ans: String.raw`<p>Q = 10101, M = 000101, $-M$ = 111011.</p>
<div class="tw"><table><tr><th class="l">Cycle</th><th class="l">Operation</th><th>A</th><th>Q</th></tr><tr class="hl"><td class="l">Initial</td><td class="l">M = 000101, $-$M = 111011</td><td>000000</td><td>10101</td></tr><tr><td class="l">1</td><td class="l b">Shift left A, Q</td><td>000001</td><td>0101_</td></tr><tr><td class="l"></td><td class="l">A &minus; M</td><td class="r">111100</td><td></td></tr><tr><td class="l"></td><td class="l r">Negative: $q_0 = 0$, restore A = A + M</td><td>000001</td><td>01010</td></tr><tr><td class="l">2</td><td class="l b">Shift left A, Q</td><td>000010</td><td>1010_</td></tr><tr><td class="l"></td><td class="l">A &minus; M</td><td class="r">111101</td><td></td></tr><tr><td class="l"></td><td class="l r">Negative: $q_0 = 0$, restore A = A + M</td><td>000010</td><td>10100</td></tr><tr><td class="l">3</td><td class="l b">Shift left A, Q</td><td>000101</td><td>0100_</td></tr><tr><td class="l"></td><td class="l">A &minus; M</td><td class="g">000000</td><td></td></tr><tr><td class="l"></td><td class="l g">Positive: $q_0 = 1$</td><td>000000</td><td>01001</td></tr><tr><td class="l">4</td><td class="l b">Shift left A, Q</td><td>000000</td><td>1001_</td></tr><tr><td class="l"></td><td class="l">A &minus; M</td><td class="r">111011</td><td></td></tr><tr><td class="l"></td><td class="l r">Negative: $q_0 = 0$, restore A = A + M</td><td>000000</td><td>10010</td></tr><tr><td class="l">5</td><td class="l b">Shift left A, Q</td><td>000001</td><td>0010_</td></tr><tr><td class="l"></td><td class="l">A &minus; M</td><td class="r">111100</td><td></td></tr><tr><td class="l"></td><td class="l r">Negative: $q_0 = 0$, restore A = A + M</td><td>000001</td><td>00100</td></tr></table></div>
<p>Quotient 00100 = 4, remainder 000001 = 1 ($5\times4 + 1 = 21$). Four of the five cycles needed a restore, so restoring used 9 add/subtract operations; non-restoring would use at most 6.</p>`},
    {q: 'Compare restoring and non-restoring division (at least five points). Show algebraically why the non-restoring method gives the correct partial remainder.', m: 6, ans: String.raw`<div class="tw"><table><tr><th class="l">Point</th><th class="l">Restoring</th><th class="l">Non-restoring</th></tr>
<tr><td class="l">Operations per cycle</td><td class="l">1 or 2</td><td class="l">exactly 1</td></tr>
<tr><td class="l">Decision</td><td class="l">sign after A − M</td><td class="l">sign of A before shifting</td></tr>
<tr><td class="l">Restore step</td><td class="l">yes, A + M when negative</td><td class="l">none</td></tr>
<tr><td class="l">Final correction</td><td class="l">none</td><td class="l">A + M if A ends negative</td></tr>
<tr><td class="l">Worst-case operations</td><td class="l">2n</td><td class="l">n + 1</td></tr>
<tr><td class="l">Speed</td><td class="l">slower</td><td class="l">faster</td></tr></table></div>
<p>Algebra: if $A - M &lt; 0$, restoring then shifting and subtracting gives $2A - M$; not restoring, shifting and adding gives $2(A - M) + M = 2A - M$. Identical, so the quotient bits are unaffected.</p>`},
    {q: 'Divide 3 by 7 (n = 4) with restoring division and comment. What happens if the divisor is 0, and how does hardware deal with it?', m: 4, ans: String.raw`<p>Every trial subtraction is negative, so every cycle restores and writes $q_0 = 0$:</p>
<div class="tw"><table><tr><th class="l">Cycle</th><th class="l">Operation</th><th>A</th><th>Q</th></tr><tr class="hl"><td class="l">Initial</td><td class="l">M = 00111, $-$M = 11001</td><td>00000</td><td>0011</td></tr><tr><td class="l">1</td><td class="l b">Shift left A, Q</td><td>00000</td><td>011_</td></tr><tr><td class="l"></td><td class="l">A &minus; M</td><td class="r">11001</td><td></td></tr><tr><td class="l"></td><td class="l r">Negative: $q_0 = 0$, restore A = A + M</td><td>00000</td><td>0110</td></tr><tr><td class="l">2</td><td class="l b">Shift left A, Q</td><td>00000</td><td>110_</td></tr><tr><td class="l"></td><td class="l">A &minus; M</td><td class="r">11001</td><td></td></tr><tr><td class="l"></td><td class="l r">Negative: $q_0 = 0$, restore A = A + M</td><td>00000</td><td>1100</td></tr><tr><td class="l">3</td><td class="l b">Shift left A, Q</td><td>00001</td><td>100_</td></tr><tr><td class="l"></td><td class="l">A &minus; M</td><td class="r">11010</td><td></td></tr><tr><td class="l"></td><td class="l r">Negative: $q_0 = 0$, restore A = A + M</td><td>00001</td><td>1000</td></tr><tr><td class="l">4</td><td class="l b">Shift left A, Q</td><td>00011</td><td>000_</td></tr><tr><td class="l"></td><td class="l">A &minus; M</td><td class="r">11100</td><td></td></tr><tr><td class="l"></td><td class="l r">Negative: $q_0 = 0$, restore A = A + M</td><td>00011</td><td>0000</td></tr></table></div>
<p>Quotient 0, remainder 3: correct with no special case.</p>
<p>Divisor 0: $A - 0$ is never negative, so every quotient bit would be 1 and the remainder meaningless. Processors test for a zero divisor before dividing and raise a divide-by-zero exception (an interrupt to the operating system, see the next lessons).</p>`}
  ],
  init: function (root) {
    var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
    function bin(v, n) { var s = ''; for (var i = n - 1; i >= 0; i--) s += (v >> i) & 1; return s; }
    function run() {
      var out = q('out');
      var n = parseInt(q('n').value, 10), D = parseInt(q('q').value, 10), M = parseInt(q('m').value, 10), alg = q('alg').value;
      if (!(n >= 2 && n <= 12)) { out.textContent = 'Choose n from 2 to 12.'; return; }
      var top = Math.pow(2, n) - 1;
      if (isNaN(D) || isNaN(M) || D < 0 || D > top || M < 1 || M > top) { out.textContent = 'Dividend must be 0 to ' + top + ' and divisor 1 to ' + top + '.'; return; }
      var A = 0, Q = D, w = n + 1, qmask = (1 << n) - 1, rows = [], ops = 0;
      rows.push(['Initial', 'M = ' + bin(M, w) + ', -M = ' + bin(-M, w), bin(A, w), bin(Q, n), '']);
      for (var i = 1; i <= n; i++) {
        var wasNeg = A < 0;
        A = A * 2 + ((Q >> (n - 1)) & 1);
        Q = (Q << 1) & qmask;
        if (alg === 'r') {
          rows.push([String(i), 'Shift left A, Q', bin(A, w), bin(Q, n).slice(0, n - 1) + '_', 'b']);
          A = A - M; ops++;
          rows.push(['', 'A = A - M', bin(A, w), '', A < 0 ? 'r' : 'g']);
          if (A < 0) { A = A + M; ops++; rows.push(['', 'Negative: q0 = 0, restore A = A + M', bin(A, w), bin(Q, n), 'r']); }
          else { Q = Q | 1; rows.push(['', 'Positive: q0 = 1', bin(A, w), bin(Q, n), 'g']); }
        } else {
          var sh = bin(A, w);
          if (wasNeg) A = A + M; else A = A - M;
          ops++;
          if (A >= 0) Q = Q | 1;
          rows.push([String(i), (wasNeg ? 'A was negative: shift (A = ' + sh + '), A = A + M' : 'A was positive: shift (A = ' + sh + '), A = A - M') + ', q0 = ' + (A >= 0 ? 1 : 0), bin(A, w), bin(Q, n), A >= 0 ? 'g' : 'r']);
        }
      }
      if (alg === 'n' && A < 0) { A = A + M; ops++; rows.push(['Final', 'A negative: A = A + M', bin(A, w), bin(Q, n), 'y']); }
      var h = '<div class="tw"><table><tr><th class="l">Cycle</th><th class="l">Operation</th><th>A</th><th>Q</th></tr>';
      rows.forEach(function (x) { h += '<tr><td class="l">' + x[0] + '</td><td class="l' + (x[4] ? ' ' + x[4] : '') + '">' + x[1] + '</td><td>' + x[2] + '</td><td>' + x[3] + '</td></tr>'; });
      h += '</table></div><p>Quotient = ' + Q + ', remainder = ' + A + ' (check: ' + M + ' x ' + Q + ' + ' + A + ' = ' + (M * Q + A) + '). Add/subtract operations used: ' + ops + '.</p>';
      out.innerHTML = h;
    }
    q('go').addEventListener('click', run);
    run();
  }
});

COURSE.lessons.push({
  id: 'm4-5',
  mod: 4,
  title: 'IEEE-754 floating point and floating-point addition',
  min: 55,
  hy: true,
  html: String.raw`
<p class="lead">Floating point stores a number as sign, exponent and fraction, like scientific notation in binary. You must be able to encode a decimal number into 32-bit IEEE-754 hex, decode hex back, and add (and multiply) two floating-point numbers step by step.</p>

<h2>From your floating-point slides: the general idea</h2>
<div class="box def"><p class="t">Floating-point number</p>
<p>A number is $F = M \times R^{E}$ with a signed <b>mantissa</b> M and an <b>exponent</b> E; only M and E are stored, the radix R and the position of the radix point are implied. Example: $+.1234567\times10^{+04}$ stores mantissa 0.1234567 and exponent 04. A number is <b>normalised</b> when the most significant digit of the mantissa is non-zero, which gives each number one standard form. Floating point trades exact spacing for a huge <b>range</b>.</p></div>

<div class="wex"><p class="lab">Worked example 1 (from your class slides)</p>
<p class="q">Represent $+1001.11_2$ in a 16-bit floating-point format with a 6-bit signed exponent and a 10-bit signed fractional mantissa (sign bit first in each field).</p>
<p class="sol">Solution</p>
<ol><li>Write it as a fraction times a power of 2: $1001.11 = .100111\times2^{4}$.</li>
<li>Exponent field (6 bits, sign first): $+4 = 0\,00100$.</li>
<li>Mantissa field (10 bits, sign first): $0\,100111000$ (sign 0, then the fraction 100111 padded with zeros to 9 bits).</li>
<li>An unnormalised alternative is $.0100111\times2^{5}$: exponent $0\,00101$, mantissa $0\,010011100$. Both represent the same value, which is why a normal form is needed.</li></ol>
<p class="ans">Answer (normalised): exponent 000100, mantissa 0100111000.</p></div>

<h2>The IEEE-754 formats</h2>
<div class="box formula"><p class="t">IEEE-754</p>
<p>Value of a normalised number: $(-1)^S \times 1.F \times 2^{E - \text{bias}}$</p>
<div class="tw"><table><tr><th>Format</th><th class="r">Sign</th><th class="b">Exponent E</th><th class="g">Fraction F</th><th>Bias</th><th>Total</th></tr>
<tr><td>Single</td><td class="r">1</td><td class="b">8</td><td class="g">23</td><td>127</td><td>32</td></tr>
<tr><td>Double</td><td class="r">1</td><td class="b">11</td><td class="g">52</td><td>1023</td><td>64</td></tr></table></div>
<p>The leading 1 of a normalised mantissa is not stored (<b>hidden bit</b>), giving 24 (single) or 53 (double) bits of precision.</p></div>
<svg viewBox="0 0 460 200" class="fig" role="img" aria-label="IEEE-754 bit fields. Single precision: sign bit 31, exponent bits 30 to 23 (8 bits, bias 127), fraction bits 22 to 0 (23 bits). Double precision: sign bit 63, exponent bits 62 to 52 (11 bits, bias 1023), fraction bits 51 to 0 (52 bits). Example -12.375 = 1 10000010 10001100000000000000000 = C1460000">
<text x="10" y="18" font-size="12" class="t-acc">Single precision (32 bits), bias 127</text>
<rect x="10" y="26" width="40" height="30" rx="4" class="s-red f-red" stroke-width="2"/><text x="30" y="46" font-size="12" text-anchor="middle" class="t-red">S</text>
<rect x="50" y="26" width="120" height="30" rx="4" class="s-blue f-blue" stroke-width="2"/><text x="110" y="46" font-size="12" text-anchor="middle" class="t-blue">E: 8 bits</text>
<rect x="170" y="26" width="280" height="30" rx="4" class="s-green f-green" stroke-width="2"/><text x="310" y="46" font-size="12" text-anchor="middle" class="t-green">F: 23 bits (hidden 1 not stored)</text>
<text x="30" y="68" font-size="10" text-anchor="middle" class="t-mute">31</text><text x="56" y="68" font-size="10" class="t-mute">30</text><text x="164" y="68" font-size="10" text-anchor="end" class="t-mute">23</text><text x="176" y="68" font-size="10" class="t-mute">22</text><text x="444" y="68" font-size="10" text-anchor="end" class="t-mute">0</text>
<text x="10" y="92" font-size="12" class="t-acc">Double precision (64 bits), bias 1023</text>
<rect x="10" y="100" width="40" height="30" rx="4" class="s-red f-red" stroke-width="2"/><text x="30" y="120" font-size="12" text-anchor="middle" class="t-red">S</text>
<rect x="50" y="100" width="140" height="30" rx="4" class="s-blue f-blue" stroke-width="2"/><text x="120" y="120" font-size="12" text-anchor="middle" class="t-blue">E: 11 bits</text>
<rect x="190" y="100" width="260" height="30" rx="4" class="s-green f-green" stroke-width="2"/><text x="320" y="120" font-size="12" text-anchor="middle" class="t-green">F: 52 bits</text>
<text x="30" y="142" font-size="10" text-anchor="middle" class="t-mute">63</text><text x="56" y="142" font-size="10" class="t-mute">62</text><text x="184" y="142" font-size="10" text-anchor="end" class="t-mute">52</text><text x="196" y="142" font-size="10" class="t-mute">51</text><text x="444" y="142" font-size="10" text-anchor="end" class="t-mute">0</text>
<text x="10" y="168" font-size="12" fill="currentColor">Example: &#8722;12.375 = &#8722;1.100011 &#215; 2^3</text>
<g font-family="monospace" font-size="13"><text x="10" y="190" class="t-red">1</text><text x="26" y="190" class="t-blue">10000010</text><text x="104" y="190" class="t-green">10001100000000000000000</text><text x="330" y="190" class="t-acc">= C1460000</text></g>
</svg>

<p>Why a biased exponent? The stored exponent is always unsigned, so two floating-point numbers can be compared like integers, and $E = 0$ and $E = $ all ones can be reserved for special values. Your slides stress: excess-127, <b>not</b> excess-128.</p>

<h2>Encoding: decimal to IEEE-754</h2>
<div class="box formula"><p class="t">Five steps</p>
<ol><li>Write the sign: $S = 1$ if negative.</li>
<li>Convert the magnitude to binary (integer part by division, fraction part by repeated multiplication by 2).</li>
<li>Normalise to $1.xxx \times 2^e$.</li>
<li>Store $E = e + 127$ (8 bits) and $F$ = bits after the binary point, padded to 23 bits.</li>
<li>Group the 32 bits into hex.</li></ol></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Encode $-12.375$ in IEEE-754 single precision. Give the hex.</p>
<p class="sol">Solution</p>
<div class="steps">
<div class="st"><b>Sign.</b> The number is negative, so $S = 1$. <span class="tag red">S = 1</span></div>
<div class="st"><b>Integer part.</b> $12 = 1100_2$.</div>
<div class="st"><b>Fraction part.</b> $0.375\times2 = 0.75 \to 0$; $0.75\times2 = 1.5 \to 1$; $0.5\times2 = 1.0 \to 1$. So $0.375 = 0.011_2$ and $12.375 = 1100.011_2$.</div>
<div class="st"><b>Normalise.</b> Move the point 3 places left: $1.100011 \times 2^3$. <span class="tag purple">e = 3</span></div>
<div class="st"><b>Exponent.</b> $E = 3 + 127 = 130 = 1000\,0010$. <span class="tag blue">E = 10000010</span></div>
<div class="st"><b>Fraction.</b> Drop the hidden 1: $F = 100011$ followed by 17 zeros. <span class="tag green">F = 10001100000000000000000</span></div>
<div class="st"><b>Hex.</b> 1100 0001 0100 0110 0000 0000 0000 0000 = <b>C1460000</b>.</div>
</div>
<div class="tw"><table><tr><th class="r">Sign (1)</th><th class="b">Exponent E (8)</th><th class="g">Fraction F (23)</th><th>Hex</th></tr><tr><td class="r">1</td><td class="b">10000010</td><td class="g">10001100000000000000000</td><td>C1460000</td></tr></table></div>
<p class="ans">Answer: 0xC1460000. In double precision: $E = 3 + 1023 = 1026$, giving 0xC028C00000000000.</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Encode $0.15625$ in single precision.</p>
<p class="sol">Solution</p>
<ol><li>$0.15625 = 0.00101_2$ (it is $5/32$).</li>
<li>Normalise: $1.01 \times 2^{-3}$.</li>
<li>$E = -3 + 127 = 124 = 0111\,1100$; $F = 0100\dots0$; $S = 0$.</li>
<li>Bits: 0 01111100 01000000000000000000000 = 0011 1110 0010 0000 ... = 3E200000.</li></ol>
<div class="tw"><table><tr><th class="r">Sign (1)</th><th class="b">Exponent E (8)</th><th class="g">Fraction F (23)</th><th>Hex</th></tr><tr><td class="r">0</td><td class="b">01111100</td><td class="g">01000000000000000000000</td><td>3E200000</td></tr></table></div>
<p class="ans">Answer: 0x3E200000.</p></div>

<div class="wex"><p class="lab">Worked example 4 (from your class slides)</p>
<p class="q">Represent $-12.625_{10}$ in IEEE-754 single precision.</p>
<p class="sol">Solution</p>
<ol><li>$12 = 1100_2$; $0.625 = 0.101_2$; so $-12.625 = -1100.101_2$.</li>
<li>Normalise: $-1.100101\times2^{3}$.</li>
<li>Sign = 1. Exponent is excess-127 (not excess-128): $3 + 127 = 130 = 1000\,0010$.</li>
<li>Hidden leading 1 is dropped: fraction $= 1001\,0100\,0000\dots0$ (23 bits).</li>
<li>Bits: 1 10000010 10010100000000000000000 = 1100 0001 0100 1010 0000 ... = C14A0000.</li></ol>
<p class="ans">Answer: 1 10000010 10010100000000000000000 (0xC14A0000), as on the slide.</p></div>

<div class="wex"><p class="lab">Worked example 5 (from your class slides: problem list)</p>
<p class="q">Represent 178.1875 and 0.0625 in single and double precision, and 2345.125 in single precision.</p>
<p class="sol">Solution</p>
<ol><li>$178 = 1011\,0010_2$; $0.1875 = 0.0011_2$ ($0.1875\times2 = 0.375 \to 0$, $0.75 \to 0$, $1.5 \to 1$, $1.0 \to 1$). So $178.1875 = 10110010.0011_2 = 1.01100100011\times2^{7}$.</li>
<li>Single: $E = 7 + 127 = 134 = 1000\,0110$; F = 01100100011 then zeros. Bits 0 10000110 01100100011000000000000 = 0x43323000.</li>
<li>Double: $E = 7 + 1023 = 1030 = 100\,0000\,0110$; same fraction padded to 52 bits: 0x4066460000000000.</li>
<li>$0.0625 = 2^{-4} = 1.0\times2^{-4}$. Single: $E = 123 = 0111\,1011$, F = 0: 0x3D800000. Double: $E = 1019 = 011\,1111\,1011$: 0x3FB0000000000000.</li>
<li>$2345 = 1001\,0010\,1001_2$; $0.125 = 0.001_2$. So $2345.125 = 100100101001.001_2 = 1.00100101001001\times2^{11}$.</li>
<li>Single: $E = 11 + 127 = 138 = 1000\,1010$; F = 00100101001001 then zeros. Bits 0 10001010 00100101001001000000000 = 0x45129200.</li></ol>
<div class="tw"><table><tr><th class="r">Sign (1)</th><th class="b">Exponent E (8)</th><th class="g">Fraction F (23)</th><th>Hex</th></tr><tr><td class="r">0</td><td class="b">10001010</td><td class="g">00100101001001000000000</td><td>45129200</td></tr></table></div>
<p class="ans">Answer: 178.1875 → 0x43323000 (single), 0x4066460000000000 (double); 0.0625 → 0x3D800000, 0x3FB0000000000000; 2345.125 → 0x45129200.</p></div>

<div class="reveal"><button type="button" class="btn">Try it first: encode $+1.0$ and $-0.75$</button><div hidden><p>$1.0 = 1.0\times2^0$: S = 0, E = 127 = 0111 1111, F = 0 → 0011 1111 1000 0000 ... = <b>3F800000</b>.</p><p>$-0.75 = -0.11_2 = -1.1\times2^{-1}$: S = 1, E = 126 = 0111 1110, F = 1000... → 1011 1111 0100 0000 ... = <b>BF400000</b>.</p></div></div>

<h2>Decoding: hex to decimal</h2>
<div class="wex"><p class="lab">Worked example 6</p>
<p class="q">Find the decimal value of the single-precision numbers 0xC0B00000 and 0x42F64000.</p>
<p class="sol">Solution</p>
<ol><li>C0B00000 = 1100 0000 1011 0000 0000 ... 0.</li>
<li>$S = 1$; $E = 1000\,0001 = 129$, so $e = 129 - 127 = 2$; $F = 0110\,0\dots$</li>
<li>Value $= -1.011_2 \times 2^2 = -101.1_2 = -5.5$.</li>
<li>42F64000 = 0100 0010 1111 0110 0100 0000 ... : $S = 0$, $E = 1000\,0101 = 133$, $e = 6$, $F = 111\,0110\,01\dots$</li>
<li>Value $= 1.11101100 1_2\times2^6 = 1111011.001_2 = 123.125$.</li></ol>
<p class="ans">Answer: $-5.5$ and $+123.125$.</p></div>

<h2>Special values</h2>
<div class="tw"><table><tr><th>Exponent E</th><th>Fraction F</th><th class="l">Meaning</th></tr>
<tr><td>0</td><td>0</td><td class="l">$\pm0$ (two zeros, by sign bit)</td></tr>
<tr><td class="y">0</td><td class="y">not 0</td><td class="l y">Denormal (subnormal): $\pm0.F\times2^{-126}$; gradual underflow</td></tr>
<tr><td class="g">1 to 254</td><td class="g">any</td><td class="l g">Normalised: $\pm1.F\times2^{E-127}$</td></tr>
<tr><td class="r">255</td><td class="r">0</td><td class="l r">$\pm\infty$ (e.g. $1/0$)</td></tr>
<tr><td class="r">255</td><td class="r">not 0</td><td class="l r">NaN, not a number (e.g. $0/0$, $\sqrt{-1}$)</td></tr></table></div>
<svg viewBox="0 0 460 120" class="fig" role="img" aria-label="Positive single-precision number line: zero (E=0, F=0), denormals from 2^-149 to just below 2^-126 (E=0), normalised numbers from 2^-126 to about 3.4 x 10^38 (E=1 to 254), then infinity (E=255, F=0); NaN uses E=255 with F not zero">
<line x1="10" y1="50" x2="450" y2="50" stroke="currentColor" stroke-width="1.5"/>
<circle cx="20" cy="50" r="6" class="d-gray"/><text x="20" y="80" font-size="11" text-anchor="middle" class="t-mute">0</text><text x="20" y="94" font-size="9" text-anchor="middle" class="t-mute">E=0,F=0</text>
<rect x="32" y="38" width="70" height="24" rx="4" class="s-amber f-amber" stroke-width="2"/><text x="67" y="30" font-size="11" text-anchor="middle" class="t-amber">denormal</text><text x="67" y="80" font-size="10" text-anchor="middle" class="t-amber">2^-149 ...</text><text x="67" y="94" font-size="9" text-anchor="middle" class="t-amber">E=0, F&#8800;0</text>
<rect x="106" y="38" width="270" height="24" rx="4" class="s-green f-green" stroke-width="2"/><text x="241" y="30" font-size="11" text-anchor="middle" class="t-green">normalised: 1.F &#215; 2^(E&#8722;127)</text><text x="110" y="80" font-size="10" class="t-green">2^-126</text><text x="372" y="80" font-size="10" text-anchor="end" class="t-green">&#8776; 3.4 &#215; 10^38</text><text x="241" y="94" font-size="9" text-anchor="middle" class="t-green">E = 1 to 254</text>
<rect x="382" y="38" width="66" height="24" rx="4" class="s-red f-red" stroke-width="2"/><text x="415" y="30" font-size="11" text-anchor="middle" class="t-red">&#8734;, NaN</text><text x="415" y="80" font-size="10" text-anchor="middle" class="t-red">overflow</text><text x="415" y="94" font-size="9" text-anchor="middle" class="t-red">E = 255</text>
<text x="230" y="114" font-size="10" text-anchor="middle" class="t-mute">(negative numbers mirror this with S = 1; the scale is not linear)</text>
</svg>

<div class="box formula"><p class="t">Single-precision limits</p>
<p>Largest: $(2 - 2^{-23})\times2^{127} \approx 3.40\times10^{38}$ (0x7F7FFFFF). Smallest normalised: $2^{-126} \approx 1.18\times10^{-38}$ (0x00800000). Smallest denormal: $2^{-149} \approx 1.4\times10^{-45}$ (0x00000001). $+\infty$ = 0x7F800000. A quiet NaN is 0x7FC00000.</p>
<p>Double precision covers roughly $2.2\times10^{-308}$ to $1.8\times10^{308}$.</p></div>
<p>Some decimals cannot be stored exactly: $0.1$ becomes 0x3DCCCCCD, which is $13421773/2^{27} = 0.100000001490116\dots$</p>

<div class="tool"><p class="tt">IEEE-754 single precision <span>encode a decimal, or decode 8 hex digits</span></p>
<div class="row"><label>Decimal <input data-x="dec" type="text" value="-12.375" size="14"></label><button class="btn p" data-x="enc" type="button">Encode</button></div>
<div class="row"><label>Hex <input data-x="hex" type="text" value="C0B00000" size="10"></label><button class="btn" data-x="decb" type="button">Decode</button></div>
<div class="out" data-x="out"></div></div>

<h2>Floating-point addition and subtraction</h2>
<div class="box formula"><p class="t">Add/Subtract rule (Hamacher)</p>
<ol><li>Choose the number with the smaller exponent and shift its mantissa right by the difference of the exponents.</li>
<li>Set the exponent of the result equal to the larger exponent.</li>
<li>Add or subtract the mantissas and determine the sign of the result.</li>
<li>Normalise the result if necessary (shift and adjust the exponent; check for overflow or underflow), then round.</li></ol></div>
<svg viewBox="0 0 460 298" class="fig" role="img" aria-label="Floating-point adder: an exponent subtractor finds the difference and picks the larger exponent; swap logic sends the mantissa with the smaller exponent to a right shifter; a mantissa adder/subtractor combines the mantissas; a leading-zero detector and normalising shifter normalise the result and adjust the exponent; then the result is rounded">
<defs><marker id="m45a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="currentColor"/></marker></defs>
<text x="120" y="14" font-size="11" text-anchor="middle" class="t-blue">EA, EB</text><text x="330" y="14" font-size="11" text-anchor="middle" class="t-green">MA, MB (with hidden 1)</text>
<line x1="120" y1="18" x2="120" y2="30" stroke="currentColor" stroke-width="1.5" marker-end="url(#m45a)"/>
<rect x="40" y="32" width="160" height="34" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="120" y="47" font-size="11" text-anchor="middle" class="t-blue">exponent subtractor</text><text x="120" y="60" font-size="10" text-anchor="middle" class="t-blue">d = |EA &#8722; EB|, sign picks larger</text>
<line x1="330" y1="18" x2="330" y2="30" stroke="currentColor" stroke-width="1.5" marker-end="url(#m45a)"/>
<rect x="250" y="32" width="160" height="34" rx="6" class="s-purple f-purple" stroke-width="2"/><text x="330" y="47" font-size="11" text-anchor="middle" class="t-purple">swap (MUXes)</text><text x="330" y="60" font-size="10" text-anchor="middle" class="t-purple">smaller-exponent mantissa &#8594; shifter</text>
<line x1="200" y1="49" x2="248" y2="49" class="s-blue" stroke-width="1.5" marker-end="url(#m45a)"/>
<line x1="330" y1="66" x2="330" y2="84" stroke="currentColor" stroke-width="1.5" marker-end="url(#m45a)"/>
<rect x="250" y="86" width="160" height="30" rx="6" class="s-amber f-amber" stroke-width="2"/><text x="330" y="105" font-size="11" text-anchor="middle" class="t-amber">right shifter by d (+ guard bits)</text>
<line x1="160" y1="66" x2="160" y2="96" class="s-blue" stroke-width="1.5"/><line x1="160" y1="96" x2="248" y2="100" class="s-blue" stroke-width="1.5" marker-end="url(#m45a)"/><text x="166" y="88" font-size="10" class="t-blue">d</text>
<line x1="330" y1="116" x2="330" y2="134" stroke="currentColor" stroke-width="1.5" marker-end="url(#m45a)"/>
<rect x="250" y="136" width="160" height="30" rx="6" class="s-red f-red" stroke-width="2"/><text x="330" y="155" font-size="11" text-anchor="middle" class="t-red">mantissa adder/subtractor</text>
<rect x="40" y="136" width="160" height="30" rx="6" class="s-pink f-pink" stroke-width="2"/><text x="120" y="155" font-size="11" text-anchor="middle" class="t-pink">sign logic (SA, SB, op)</text>
<line x1="200" y1="151" x2="248" y2="151" class="s-pink" stroke-width="1.5" marker-end="url(#m45a)"/>
<line x1="330" y1="166" x2="330" y2="184" stroke="currentColor" stroke-width="1.5" marker-end="url(#m45a)"/>
<rect x="250" y="186" width="160" height="34" rx="6" class="s-teal f-teal" stroke-width="2"/><text x="330" y="201" font-size="11" text-anchor="middle" class="t-teal">leading-zero detect,</text><text x="330" y="214" font-size="10" text-anchor="middle" class="t-teal">normalising shift</text>
<line x1="80" y1="66" x2="80" y2="194" class="s-blue" stroke-width="1.5" marker-end="url(#m45a)"/><text x="74" y="120" font-size="10" text-anchor="end" class="t-blue">larger E</text>
<rect x="40" y="196" width="160" height="30" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="120" y="215" font-size="11" text-anchor="middle" class="t-blue">exponent adjust (&#177; shift)</text>
<line x1="250" y1="210" x2="202" y2="210" class="s-teal" stroke-width="1.5" marker-end="url(#m45a)"/><text x="226" y="204" font-size="9" text-anchor="middle" class="t-teal">count</text>
<line x1="330" y1="220" x2="330" y2="238" stroke="currentColor" stroke-width="1.5" marker-end="url(#m45a)"/>
<rect x="250" y="240" width="160" height="26" rx="6" class="s-green f-green" stroke-width="2"/><text x="330" y="257" font-size="11" text-anchor="middle" class="t-green">round, check over/underflow</text>
<line x1="120" y1="226" x2="120" y2="278" stroke="currentColor" stroke-width="1.5"/><line x1="120" y1="278" x2="230" y2="278" stroke="currentColor" stroke-width="1.5" marker-end="url(#m45a)"/>
<line x1="330" y1="266" x2="330" y2="278" stroke="currentColor" stroke-width="1.5"/><line x1="330" y1="278" x2="240" y2="278" stroke="currentColor" stroke-width="1.5" marker-end="url(#m45a)"/>
<text x="235" y="290" font-size="10" text-anchor="middle" class="t-acc">result S, E, F</text>
</svg>

<p>Extra <b>guard bits</b> are kept while shifting so that rounding is accurate.</p>

<div class="wex"><p class="lab">Worked example 7</p>
<p class="q">Add $9.75$ and $0.5625$ using floating-point steps and give the result in IEEE single precision.</p>
<p class="sol">Solution</p>
<div class="steps">
<div class="st"><b>Operands.</b> $9.75 = 1001.11_2 = 1.00111\times2^3$ (0x411C0000). $0.5625 = 0.1001_2 = 1.001\times2^{-1}$ (0x3F100000). <span class="tag blue">e = 3</span> <span class="tag blue">e = &#8722;1</span></div>
<div class="st"><b>Compare exponents.</b> Difference $= 3 - (-1) = 4$. The second number has the smaller exponent. <span class="tag amber">d = 4</span></div>
<div class="st"><b>Align.</b> Shift its mantissa right 4 places: $1.001\times2^{-1} = 0.0001001\times2^3$. Result exponent $= 3$.</div>
<div class="st"><b>Add mantissas.</b> $1.0011100 + 0.0001001 = 1.0100101$. <span class="tag red">same signs: add</span></div>
<div class="st"><b>Normalise.</b> The sum is already of the form 1.xxx, so no shift: $1.0100101\times2^3 = 1010.0101_2 = 10.3125$.</div>
<div class="st"><b>Encode.</b> $S = 0$, $E = 130$, $F = 0100101\,0\dots$: <b>0x41250000</b>. <span class="tag green">10.3125</span></div>
</div>
<p class="ans">Answer: $10.3125$ = 0x41250000.</p></div>

<div class="wex"><p class="lab">Worked example 8</p>
<p class="q">Compute $1.000\times2^1 - 1.110\times2^0$ (binary mantissas) and normalise.</p>
<p class="sol">Solution</p>
<ol><li>Align: $1.110\times2^0 = 0.111\times2^1$.</li>
<li>Subtract: $1.000 - 0.111 = 0.001$, exponent 1.</li>
<li>Normalise: shift left 3 places, exponent $1 - 3 = -2$: $1.000\times2^{-2}$.</li></ol>
<p class="ans">Answer: $1.0\times2^{-2} = 0.25$ (that is, $2 - 1.75$). Subtraction of close numbers can need a large left shift.</p></div>

<div class="wex"><p class="lab">Worked example 9 (subtraction with a normalising shift)</p>
<p class="q">Compute $0.5 - 0.4375$ in single precision using the four steps.</p>
<p class="sol">Solution</p>
<ol><li>$0.5 = 1.000\times2^{-1}$ (0x3F000000); $0.4375 = 0.0111_2 = 1.110\times2^{-2}$ (0x3EE00000).</li>
<li>Align the smaller: $1.110\times2^{-2} = 0.111\times2^{-1}$.</li>
<li>Subtract mantissas: $1.000 - 0.111 = 0.001$; exponent $-1$.</li>
<li>Normalise: shift left 3, exponent $-1 - 3 = -4$: $1.000\times2^{-4}$. $E = 123$, check: no underflow.</li></ol>
<div class="tw"><table><tr><th class="r">Sign (1)</th><th class="b">Exponent E (8)</th><th class="g">Fraction F (23)</th><th>Hex</th></tr><tr><td class="r">0</td><td class="b">01111011</td><td class="g">00000000000000000000000</td><td>3D800000</td></tr></table></div>
<p class="ans">Answer: $0.0625$ = 0x3D800000.</p></div>

<h3>Rounding</h3>
<div class="box def"><p class="t">Three rounding methods (keep the guard bits until the end)</p>
<ul><li><b>Chopping</b> (truncation): drop the extra bits. Simple, biased towards zero.</li>
<li><b>Von Neumann rounding</b>: if any discarded bit is 1, set the last kept bit to 1. Unbiased on average, easy.</li>
<li><b>Round to nearest, ties to even</b> (IEEE default): add 1 to the last kept bit if the discarded part is more than half; if it is exactly half (100...), round so the last kept bit becomes 0.</li></ul></div>
<div class="tw"><table><tr><th class="l">Value (4 fraction bits kept | guard bits)</th><th>Chop</th><th>Von Neumann</th><th>Nearest-even</th></tr>
<tr><td class="l">1.0110 | 101</td><td>1.0110</td><td class="b">1.0111</td><td class="g">1.0111 (above half)</td></tr>
<tr><td class="l">1.0101 | 100</td><td>1.0101</td><td class="b">1.0101</td><td class="g">1.0110 (tie, round to even)</td></tr>
<tr><td class="l">1.0100 | 100</td><td>1.0100</td><td class="b">1.0101</td><td class="g">1.0100 (tie, already even)</td></tr>
<tr><td class="l">1.0100 | 011</td><td>1.0100</td><td class="b">1.0101</td><td class="g">1.0100 (below half)</td></tr></table></div>

<h2>Floating-point multiplication and division</h2>
<div class="box formula"><p class="t">Multiply / divide rule (Hamacher)</p>
<p><b>Multiply</b>: add the exponents and subtract the bias ($E = E_A + E_B - 127$); multiply the mantissas; sign $= S_A \oplus S_B$; normalise and round.</p>
<p><b>Divide</b>: subtract the exponents and add the bias ($E = E_A - E_B + 127$); divide the mantissas; sign $= S_A \oplus S_B$; normalise and round.</p></div>

<div class="wex"><p class="lab">Worked example 10</p>
<p class="q">Multiply $3.0$ by $0.3125$, and $-2.75$ by $6.5$, in single precision.</p>
<p class="sol">Solution</p>
<ol><li>$3.0 = 1.1\times2^1$ ($E = 128$); $0.3125 = 0.0101_2 = 1.01\times2^{-2}$ ($E = 125$).</li>
<li>Exponent: $128 + 125 - 127 = 126$. Mantissas: $1.1\times1.01 = 1.111$. Sign 0. Result $1.111\times2^{-1} = 0.9375$ = 0x3F700000.</li>
<li>$-2.75 = -1.011\times2^1$; $6.5 = 1.101\times2^2$. Sign $= 1 \oplus 0 = 1$.</li>
<li>Mantissas: $1.011\times1.101 = 10.001111_2$ (that is $1.375\times1.625 = 2.234375$). Exponent so far $1 + 2 = 3$.</li>
<li>Normalise: $10.001111 = 1.0001111\times2^1$, so the exponent becomes 4: $-1.0001111\times2^4 = -10001.111_2 = -17.875$ = 0xC18F0000.</li></ol>
<p class="ans">Answer: 0.9375 (0x3F700000) and $-17.875$ (0xC18F0000). The product of two mantissas in [1, 2) lies in [1, 4), so at most one right shift is needed.</p></div>

<div class="tool"><p class="tt">Floating-point adder, step by step <span>two decimal numbers, single precision</span></p>
<div class="row"><label>A <input data-x="fa" type="text" value="9.75" size="10"></label><label>B <input data-x="fb" type="text" value="0.5625" size="10"></label><button class="btn p" data-x="add" type="button">Add A + B</button></div>
<div class="out" data-x="fout"></div></div>

<div class="box tip"><p class="t">Exam tip</p>
<ul><li>Show the three fields separately (S | E | F) before writing the hex; most marks are for the fields.</li>
<li>Always state "bias 127" (or 1023) and show $E = e + \text{bias}$ as arithmetic.</li>
<li>For FP addition, label the four steps: align, set exponent, add mantissas, normalise and round.</li></ul></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Storing the leading 1 in the fraction. It is hidden.</li>
<li>Forgetting the bias, or using 128 instead of 127 (single) or 1024 instead of 1023 (double).</li>
<li>Shifting the larger number when aligning. Always shift the one with the smaller exponent right.</li>
<li>Adding the biased exponents in multiplication without subtracting one bias.</li>
<li>Writing the exponent of a denormal as $0 - 127$. It is $-126$, and the hidden bit is 0.</li>
<li>Grouping the 32 bits into hex from the wrong end or splitting S and E into separate nibbles. Write all 32 bits in a row first, then cut into groups of four.</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Single-precision fields</div><div class="bk">S 1 bit, E 8 bits (bias 127), F 23 bits; value $(-1)^S 1.F \times 2^{E-127}$.</div></div>
<div class="flip"><div class="fr">Double-precision fields</div><div class="bk">S 1, E 11 (bias 1023), F 52.</div></div>
<div class="flip"><div class="fr">Hidden bit</div><div class="bk">The leading 1 of a normalised mantissa is not stored: 24 bits of precision from 23 stored.</div></div>
<div class="flip"><div class="fr">1.0 in single precision</div><div class="bk">0x3F800000.</div></div>
<div class="flip"><div class="fr">E = 255</div><div class="bk">F = 0: infinity. F ≠ 0: NaN.</div></div>
<div class="flip"><div class="fr">E = 0, F ≠ 0</div><div class="bk">Denormal: $0.F\times2^{-126}$.</div></div>
<div class="flip"><div class="fr">FP addition steps</div><div class="bk">Align (shift smaller right), take larger exponent, add/subtract mantissas, normalise and round.</div></div>
<div class="flip"><div class="fr">FP multiplication exponent</div><div class="bk">$E_A + E_B - 127$; mantissas multiply; sign XOR.</div></div>
<div class="flip"><div class="fr">Round to nearest even</div><div class="bk">Above half: up. Below: down. Exactly half: make the last bit 0.</div></div>
</div>
`,
  quiz: [
    {q: 'In IEEE single precision, the stored exponent of $-12.625 = -1.100101\\times2^3$ is', o: ['00000011', '10000010', '10000011', '01111111'], a: 1, w: '3 + 127 = 130 = 10000010 (excess-127, not excess-128). 10000011 = 131 uses bias 128; 00000011 forgets the bias.'},
    {q: 'The bias for IEEE-754 single-precision exponent is', o: ['126', '127', '128', '1023'], a: 1, w: 'Single precision uses bias 127. 1023 is the double-precision bias; 126 is the exponent of denormals.'},
    {q: '1.0 in single precision is', o: ['0x3F800000', '0x40000000', '0x00000001', '0x3F000000'], a: 0, w: 'S = 0, E = 127 = 0111 1111, F = 0: 0011 1111 1000 0... = 3F800000. 40000000 is 2.0, 3F000000 is 0.5, 00000001 is the smallest denormal.'},
    {q: 'E = 255 and F = 0 represents', o: ['Zero', 'NaN', 'Infinity', 'Denormal'], a: 2, w: 'All-ones exponent with zero fraction is infinity. NaN has F not zero; zero and denormals have E = 0.'},
    {q: '0x41C80000 is', o: ['12.5', '25.0', '50.0', '-25.0'], a: 1, w: String.raw`E = 131 → e = 4; F = 1001 → $1.1001\times2^4 = 11001_2 = 25$. The sign bit is 0, so not $-25$.`},
    {q: 'In FP addition, the first step is', o: ['Normalise both', 'Shift the mantissa of the number with the smaller exponent right', 'Add exponents', 'Round'], a: 1, w: 'Align the binary points first. Adding exponents belongs to multiplication; rounding comes last.'},
    {q: 'Number of fraction bits in double precision', o: ['23', '32', '52', '64'], a: 2, w: '1 + 11 + 52 = 64. 23 is single precision.'},
    {q: 'Why does IEEE-754 use a hidden bit?', o: ['To store the sign', 'A normalised mantissa always starts with 1, so it need not be stored, gaining one bit of precision', 'For NaN', 'For rounding'], a: 1, w: 'The leading 1 is implied for normalised numbers. The sign has its own bit; NaN and rounding are unrelated.'},
    {q: '0x3F000000 is', o: ['0.5', '1.0', '0.25', '-0.5'], a: 0, w: 'E = 0111 1110 = 126, e = -1, F = 0: 1.0 x 2^-1 = 0.5.'},
    {q: 'Multiplying two single-precision numbers with stored exponents 130 and 125 gives a stored exponent (before normalisation) of', o: ['255', '128', '5', '127'], a: 1, w: '130 + 125 - 127 = 128. Adding without removing one bias gives 255, which would mean infinity.'},
    {q: 'Rounding 1.0101|100 (4 fraction bits kept) to nearest, ties to even, gives', o: ['1.0101', '1.0110', '1.0100', '1.1000'], a: 1, w: 'The discarded part is exactly half and the last kept bit is 1 (odd), so round up to 1.0110. Chopping would give 1.0101.'},
    {q: 'The smallest positive normalised single-precision number is', o: [String.raw`$2^{-127}$`, String.raw`$2^{-126}$`, String.raw`$2^{-149}$`, String.raw`$2^{-128}$`], a: 1, w: String.raw`E = 1 gives $1.0\times2^{1-127} = 2^{-126}$. $2^{-149}$ is the smallest denormal; E = 0 is reserved.`},
    {q: 'Spot the error: "+0.75 = 1.1 x 2^-1, so F = 11000... and E = 126."', o: ['Correct', 'Wrong: F = 1000... because the leading 1 is hidden', 'Wrong: E = 127', 'Wrong: E = -1'], a: 1, w: 'Only the bits after the point are stored: F = 1000..., giving 0x3F400000. E = 126 is right; -1 is the unbiased exponent.'},
    {q: 'Why is 0.1 stored as 0x3DCCCCCD and not exactly?', o: ['0.1 is a repeating fraction in binary, so it must be rounded', 'The exponent overflows', 'It is a denormal', 'Single precision cannot store numbers below 1'], a: 0, w: '0.1 = 0.000110011001100..._2 repeats forever; rounding the 24-bit mantissa gives ...CCCD. It is a normal number well inside the range.'},
    {q: 'Guard bits are kept during FP addition in order to', o: ['Store the sign', 'Round the result accurately after alignment shifts', 'Detect NaN', 'Speed up the exponent subtractor'], a: 1, w: 'Bits shifted out during alignment can affect the rounded result; guard bits keep them until rounding.'}
  ],
  exam: [
    {q: 'Represent 178.1875 and 0.0625 in IEEE-754 single and double precision formats. (Problem from your floating-point slides.)', m: 10, ans: String.raw`<p>178.1875 = 10110010.0011 = $1.01100100011\times2^7$; S = 0.</p>
<p>Single: E = 134 = 10000110; F = 01100100011000000000000 → 0 10000110 01100100011000000000000 = 0x43323000.</p>
<p>Double: E = 1030 = 10000000110; F = 0110010001100...0 (52 bits) → 0x4066460000000000.</p>
<p>0.0625 = $1.0\times2^{-4}$; S = 0, F = 0.</p>
<p>Single: E = 123 = 01111011 → 0x3D800000. Double: E = 1019 = 01111111011 → 0x3FB0000000000000.</p>
<p>Marks: binary conversion 2, normalisation 2, each of the four encodings 1.5.</p>`},
    {q: 'Explain the IEEE-754 single and double precision formats with diagrams. Represent -0.75 and 85.125 in single precision and -12.375 in double precision (hex).', m: 10, ans: String.raw`<p><b>Formats (4 marks).</b> S(1) E(8) F(23), bias 127; S(1) E(11) F(52), bias 1023 (see the field diagram). Value $(-1)^S 1.F \times 2^{E-bias}$; special values table.</p>
<p>$-0.75 = -0.11_2 = -1.1\times2^{-1}$: $E = 126 = 01111110$, $F = 1000\dots$: 1 01111110 100...0 = 0xBF400000.</p>
<p>$85.125 = 1010101.001_2 = 1.010101001\times2^6$: $E = 133 = 10000101$, $F = 010101001\,0\dots$: 0 10000101 01010100100000000000000 = 0x42AA4000.</p>
<p>$-12.375 = -1.100011\times2^3$ in double: $E = 1026 = 100\,0000\,0010$, $F = 100011\,0\dots$: 1 10000000010 1000110... = 0xC028C00000000000.</p>`},
    {q: 'Write the steps of floating-point addition/subtraction and draw the block diagram of the hardware. Add $(+25.0)$ and $(-0.75)$ in single precision showing alignment, mantissa operation and normalisation.', m: 10, ans: String.raw`<p><b>Steps (3 marks).</b> Compare exponents (subtract), shift the mantissa of the smaller-exponent number right by the difference, set result exponent to the larger, add/subtract mantissas (sign from signs and comparison), normalise (leading-zero detect, shift, adjust exponent), round, check overflow/underflow.</p>
<p><b>Hardware (3 marks).</b> 8-bit exponent subtractor, swap logic/multiplexers, right shifter (SHIFTER), mantissa adder/subtractor, sign logic, leading-zeros detector, normalising left shifter, exponent adjust (see the FP adder figure).</p>
<p><b>Numerical (4 marks).</b> $25.0 = 1.1001\times2^4$; $0.75 = 1.1\times2^{-1}$. Difference 5: $0.75 = 0.000011\times2^4$.</p>
<p>Signs differ, so subtract: $1.100100 - 0.000011 = 1.100001$. Result $= +1.100001\times2^4 = 11000.01_2 = 24.25$. Normalised already. Encoding: $E = 131$, $F = 100001\,0\dots$: 0x41C20000.</p>`},
    {q: 'Decode the single-precision numbers 0x40490FDB, 0x00000001 and 0x7FC00000.', m: 5, ans: String.raw`<p>0x40490FDB: S = 0, E = 10000000 = 128 → e = 1; F = 100 1001 0000 1111 1101 1011; value $1.5707963\ldots\times2 = 3.1415927$ (single-precision $\pi$).</p>
<p>0x00000001: E = 0, F ≠ 0 → denormal $2^{-23}\times2^{-126} = 2^{-149} \approx 1.4\times10^{-45}$, the smallest positive number.</p>
<p>0x7FC00000: E = 255, F ≠ 0 → NaN.</p>`},
    {q: 'Represent 2345.125 in IEEE-754 single precision, and decode 0x42F64000 and 0xC2F00000.', m: 6, ans: String.raw`<p>$2345.125 = 100100101001.001_2 = 1.00100101001001\times2^{11}$; $E = 138 = 10001010$; 0 10001010 00100101001001000000000 = <b>0x45129200</b>.</p>
<p>0x42F64000: S = 0, E = 133 (e = 6), F = 1110110 01...: $1.111011001\times2^6 = 1111011.001_2 = 123.125$.</p>
<p>0xC2F00000: S = 1, E = 133 (e = 6), F = 111 0000...: $-1.111\times2^6 = -1111000_2 = -120$.</p>`},
    {q: 'State the rules for floating-point multiplication and division. Multiply $-2.75$ by $6.5$ in single precision, showing exponent, mantissa and normalisation, and give the hex result.', m: 6, ans: String.raw`<p><b>Rules (2 marks).</b> Multiply: $E = E_A + E_B - 127$, multiply mantissas, sign XOR, normalise, round. Divide: $E = E_A - E_B + 127$, divide mantissas, sign XOR, normalise, round.</p>
<p><b>Numerical (4 marks).</b> $-2.75 = -1.011\times2^1$ ($E = 128$); $6.5 = 1.101\times2^2$ ($E = 129$). Sign = 1.</p>
<p>Exponent: $128 + 129 - 127 = 130$ (e = 3). Mantissas: $1.011\times1.101 = 10.001111_2$.</p>
<p>Normalise: $1.0001111\times2^1$, so E becomes 131 (e = 4). Result $-1.0001111\times2^4 = -17.875$. Fields: 1 10000011 00011110000000000000000 = 0xC18F0000.</p>`},
    {q: 'Explain the need for guard bits and compare chopping, von Neumann rounding and round-to-nearest-even. Round 1.0110|101, 1.0101|100 and 1.0100|100 to four fraction bits by each method.', m: 6, ans: String.raw`<p>During alignment the smaller mantissa is shifted right and low bits fall off. Keeping a few extra (guard) bits until the end lets the final rounding take them into account, so the error is at most half a unit in the last place with round-to-nearest.</p>
<p>Chopping: drop the bits (biased towards zero). Von Neumann: if any dropped bit is 1, force the last kept bit to 1 (unbiased, cheap). Round to nearest, ties to even: the IEEE default, smallest error, unbiased.</p>
<div class="tw"><table><tr><th class="l">Value</th><th>Chop</th><th>Von Neumann</th><th>Nearest-even</th></tr>
<tr><td class="l">1.0110|101</td><td>1.0110</td><td>1.0111</td><td>1.0111</td></tr>
<tr><td class="l">1.0101|100</td><td>1.0101</td><td>1.0101</td><td>1.0110</td></tr>
<tr><td class="l">1.0100|100</td><td>1.0100</td><td>1.0101</td><td>1.0100</td></tr></table></div>`}
  ],
  init: function (root) {
    var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
    var dv = new DataView(new ArrayBuffer(4));
    function pad(s, n) { while (s.length < n) s = '0' + s; return s; }
    function show(bits, note) {
      dv.setUint32(0, bits >>> 0);
      var v = dv.getFloat32(0), s = bits >>> 31, e = (bits >>> 23) & 255, f = bits & 0x7FFFFF;
      var cls;
      if (e === 255) cls = f ? 'NaN' : (s ? '-infinity' : '+infinity');
      else if (e === 0) cls = f ? 'denormal: value = (-1)^S x 0.F x 2^-126' : 'zero';
      else cls = 'normalised: value = (-1)^S x 1.F x 2^' + (e - 127);
      var hex = pad((bits >>> 0).toString(16).toUpperCase(), 8);
      var h = '<div class="tw"><table><tr><th class="r">Sign</th><th class="b">Exponent (8)</th><th class="g">Fraction (23)</th></tr><tr><td class="r">' + s + '</td><td class="b">' + pad(e.toString(2), 8) + '</td><td class="g">' + pad(f.toString(2), 23) + '</td></tr></table></div>';
      h += '<p>Hex = 0x' + hex + ' | biased exponent E = ' + e + (e > 0 && e < 255 ? ' (actual ' + (e - 127) + ')' : '') + ' | ' + cls + '</p>';
      h += '<p>Stored value = ' + (isNaN(v) ? 'NaN' : (v === 0 && 1 / v < 0 ? '-0' : String(v))) + (note || '') + '</p>';
      q('out').innerHTML = h;
    }
    q('enc').addEventListener('click', function () {
      var t = q('dec').value.trim().toLowerCase(), x;
      if (t === 'inf' || t === '+inf' || t === 'infinity') x = Infinity; else if (t === '-inf' || t === '-infinity') x = -Infinity; else if (t === 'nan') x = NaN; else x = Number(t);
      if (t === '' || (isNaN(x) && t !== 'nan')) { q('out').textContent = 'Type a decimal number such as -12.375, 0.1 or 1e-40.'; return; }
      dv.setFloat32(0, x);
      var back = dv.getFloat32(0), note = '';
      if (isFinite(x) && !isFinite(back)) note = ' (too large for single precision: overflow to infinity)';
      else if (!isNaN(x) && back !== x) note = ' (not exact: the input was rounded to the nearest single-precision value)';
      show(dv.getUint32(0), note);
    });
    q('decb').addEventListener('click', function () {
      var t = q('hex').value.trim().replace(/^0x/i, '');
      if (!/^[0-9a-fA-F]{1,8}$/.test(t)) { q('out').textContent = 'Type up to 8 hex digits, e.g. C0B00000.'; return; }
      show(parseInt(t, 16), '');
    });
    q('enc').click();
    function parts(x) {
      dv.setFloat32(0, x); var u = dv.getUint32(0);
      return { s: u >>> 31, e: (u >>> 23) & 255, f: pad((u & 0x7FFFFF).toString(2), 23), hex: pad(u.toString(16).toUpperCase(), 8), v: dv.getFloat32(0) };
    }
    function addDigits(a, b, sub) {
      var r = [], c = 0, i;
      for (i = a.length - 1; i >= 0; i--) {
        var t = sub ? a[i] - b[i] - c : a[i] + b[i] + c;
        if (sub) { c = t < 0 ? 1 : 0; r[i] = t < 0 ? t + 2 : t; } else { c = t > 1 ? 1 : 0; r[i] = t % 2; }
      }
      return { d: r, c: c };
    }
    q('add').addEventListener('click', function () {
      var out = q('fout'), xa = Number(q('fa').value), xb = Number(q('fb').value);
      if (q('fa').value.trim() === '' || q('fb').value.trim() === '' || !isFinite(xa) || !isFinite(xb)) { out.textContent = 'Type two ordinary decimal numbers, e.g. 9.75 and 0.5625.'; return; }
      var A = parts(xa), B = parts(xb);
      if (A.e === 0 || B.e === 0 || A.e === 255 || B.e === 255) { out.textContent = 'This stepper handles normalised, non-zero numbers. Use the encoder above for zero, denormals and infinities.'; return; }
      var big = A, small = B;
      if (B.e > A.e || (B.e === A.e && B.f > A.f)) { big = B; small = A; }
      var d = big.e - small.e;
      var h = '<p>A = ' + A.v + ' = ' + (A.s ? '-' : '+') + '1.' + A.f + ' x 2^' + (A.e - 127) + ' (0x' + A.hex + ')<br>B = ' + B.v + ' = ' + (B.s ? '-' : '+') + '1.' + B.f + ' x 2^' + (B.e - 127) + ' (0x' + B.hex + ')</p>';
      h += '<p><b>1. Compare exponents.</b> Difference d = ' + d + '; the number with the smaller exponent is shifted right ' + d + ' place' + (d === 1 ? '' : 's') + '.</p>';
      if (d > 40) { h += '<p>The smaller number is shifted out completely; the result is the larger number (after rounding): ' + Math.fround(xa + xb) + '.</p>'; out.innerHTML = h; return; }
      var L = 24 + d, ga = [], gb = [], i;
      var bs = '1' + big.f, ss = '1' + small.f;
      for (i = 0; i < L; i++) { ga[i] = i < 24 ? +bs.charAt(i) : 0; gb[i] = i < d ? 0 : +ss.charAt(i - d); }
      var sub = big.s !== small.s, res = addDigits(ga, gb, sub);
      var dig = res.d.slice(), e = big.e - 127, shift = 0;
      if (!sub && res.c) { dig.unshift(1); e += 1; shift = -1; }
      var lead = dig.indexOf(1);
      var str = function (arr, p) { return arr.slice(0, p).join('') + '.' + arr.slice(p).join(''); };
      h += '<p><b>2. Align.</b> Larger: ' + str(ga, 1) + ' x 2^' + (big.e - 127) + '<br>Smaller shifted: ' + str(gb, 1) + ' x 2^' + (big.e - 127) + '</p>';
      h += '<p><b>3. ' + (sub ? 'Subtract' : 'Add') + ' mantissas</b> (signs ' + (sub ? 'differ' : 'agree') + '; result sign ' + (big.s ? '-' : '+') + '): ' + (shift === -1 ? str(dig, 2) : str(dig, 1)) + '</p>';
      if (lead < 0) { h += '<p>The mantissas cancel exactly: the result is 0.</p>'; out.innerHTML = h; return; }
      var norm;
      if (shift === -1) norm = 'Carry out: shift right 1, exponent + 1 = ' + e + '.';
      else if (lead > 0) { e -= lead; norm = 'Leading 1 is ' + lead + ' place' + (lead === 1 ? '' : 's') + ' right of the point: shift left ' + lead + ', exponent - ' + lead + ' = ' + e + '.'; }
      else norm = 'Already normalised (1.xxx), exponent stays ' + e + '.';
      var frac = dig.slice(lead + 1).join('');
      h += '<p><b>4. Normalise.</b> ' + norm + ' Unrounded: 1.' + (frac.length > 30 ? frac.slice(0, 30) + '...' : frac) + ' x 2^' + e + '</p>';
      var R = parts(xa + xb);
      h += '<p><b>5. Round</b> to 23 fraction bits (nearest-even): result ' + R.v + ' = ' + (R.s ? '-' : '+') + '1.' + R.f + ' x 2^' + (R.e - 127) + ' = <b>0x' + R.hex + '</b>' + (R.v !== xa + xb ? ' (rounded; exact sum ' + (xa + xb) + ')' : '') + '</p>';
      out.innerHTML = h;
    });
    q('add').click();
  }
});

COURSE.lessons.push({
  id: 'm4-6',
  mod: 4,
  title: 'Accessing I/O devices, programmed I/O and interrupts',
  min: 50,
  hy: true,
  html: String.raw`
<p class="lead">The processor talks to devices through registers in device interfaces. It can keep asking whether a device is ready (programmed I/O with polling) or let the device interrupt it. Interrupt handling, priority and vectoring are favourite theory questions; overhead calculations are the usual numericals.</p>

<div class="box exam"><p class="t">How this is examined</p>
<p>CAT-style questions here are mostly 10-mark theory: "explain the sequence of events in interrupt handling", "explain daisy chain and priority groups with a diagram", "compare memory-mapped and isolated I/O". Short numericals ask for the fraction of processor time spent polling or servicing interrupts.</p></div>

<h2>Accessing I/O devices</h2>
<div class="box def"><p class="t">I/O interface</p>
<p>Devices sit on the bus. Each device is connected through an <b>interface</b> made of an <b>address decoder</b> (recognises the device's addresses), <b>data</b> and <b>status registers</b> (hold the data and the ready flags), and <b>control circuits</b> (co-ordinate the transfer). The registers seen by the program are often called <b>ports</b>.</p></div>
<svg viewBox="0 0 460 230" class="fig" role="img" aria-label="Single-bus structure: processor, memory and I/O device interfaces share address, data and control lines; each interface has an address decoder, data and status registers and control circuits">
<defs><marker id="m46a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="currentColor"/></marker></defs>
<rect x="10" y="10" width="100" height="40" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="60" y="35" font-size="12" text-anchor="middle" class="t-blue">Processor</text>
<rect x="180" y="10" width="100" height="40" rx="6" class="s-green f-green" stroke-width="2"/><text x="230" y="35" font-size="12" text-anchor="middle" class="t-green">Memory</text>
<line x1="10" y1="72" x2="450" y2="72" class="s-purple" stroke-width="3"/><text x="450" y="66" font-size="10" text-anchor="end" class="t-purple">address lines</text>
<line x1="10" y1="84" x2="450" y2="84" class="s-teal" stroke-width="3"/><text x="450" y="98" font-size="10" text-anchor="end" class="t-teal">data lines</text>
<line x1="10" y1="96" x2="450" y2="96" class="s-amber" stroke-width="3"/><text x="300" y="108" font-size="10" text-anchor="end" class="t-amber">control lines</text>
<line x1="60" y1="50" x2="60" y2="72" class="s-blue" stroke-width="2"/><line x1="230" y1="50" x2="230" y2="72" class="s-green" stroke-width="2"/>
<rect x="40" y="128" width="380" height="64" rx="6" class="s-gray f-bg" stroke-width="1.5" stroke-dasharray="5 3"/><text x="230" y="124" font-size="10" text-anchor="middle" class="t-mute">I/O interface circuit</text>
<rect x="50" y="138" width="100" height="44" rx="4" class="s-purple f-purple" stroke-width="2"/><text x="100" y="157" font-size="11" text-anchor="middle" class="t-purple">Address</text><text x="100" y="172" font-size="11" text-anchor="middle" class="t-purple">decoder</text>
<rect x="160" y="138" width="130" height="44" rx="4" class="s-teal f-teal" stroke-width="2"/><text x="225" y="157" font-size="11" text-anchor="middle" class="t-teal">Data and status</text><text x="225" y="172" font-size="11" text-anchor="middle" class="t-teal">registers</text>
<rect x="300" y="138" width="110" height="44" rx="4" class="s-amber f-amber" stroke-width="2"/><text x="355" y="157" font-size="11" text-anchor="middle" class="t-amber">Control</text><text x="355" y="172" font-size="11" text-anchor="middle" class="t-amber">circuits</text>
<line x1="100" y1="72" x2="100" y2="136" class="s-purple" stroke-width="1.5" marker-end="url(#m46a)"/>
<line x1="225" y1="86" x2="225" y2="136" class="s-teal" stroke-width="1.5" marker-start="url(#m46a)" marker-end="url(#m46a)"/>
<line x1="355" y1="98" x2="355" y2="136" class="s-amber" stroke-width="1.5" marker-start="url(#m46a)" marker-end="url(#m46a)"/>
<rect x="170" y="200" width="120" height="26" rx="4" class="s-red f-red" stroke-width="2"/><text x="230" y="217" font-size="11" text-anchor="middle" class="t-red">Input device</text>
<line x1="230" y1="182" x2="230" y2="198" class="s-red" stroke-width="1.5"/>
</svg>


<h3>Memory-mapped versus isolated I/O</h3>
<svg viewBox="0 0 460 200" class="fig" role="img" aria-label="Memory-mapped I/O uses one address space with a block reserved for device registers; isolated I/O has a separate I/O address space reached by In and Out instructions">
<text x="110" y="16" font-size="12" text-anchor="middle" class="t-blue">Memory-mapped I/O</text>
<rect x="60" y="24" width="100" height="120" rx="4" class="s-green f-green" stroke-width="2"/><text x="110" y="80" font-size="11" text-anchor="middle" class="t-green">memory</text>
<rect x="60" y="144" width="100" height="30" rx="4" class="s-red f-red" stroke-width="2"/><text x="110" y="163" font-size="11" text-anchor="middle" class="t-red">device registers</text>
<text x="55" y="30" font-size="10" text-anchor="end" class="t-mute">0</text><text x="55" y="178" font-size="10" text-anchor="end" class="t-mute">max</text>
<text x="110" y="193" font-size="10" text-anchor="middle" class="t-mute">one space, Move/Load/Store</text>
<line x1="230" y1="10" x2="230" y2="190" class="s-gray" stroke-width="1" stroke-dasharray="4 3"/>
<text x="345" y="16" font-size="12" text-anchor="middle" class="t-purple">Isolated (I/O-mapped) I/O</text>
<rect x="260" y="24" width="90" height="150" rx="4" class="s-green f-green" stroke-width="2"/><text x="305" y="95" font-size="11" text-anchor="middle" class="t-green">memory</text><text x="305" y="110" font-size="10" text-anchor="middle" class="t-green">(full space)</text>
<rect x="365" y="24" width="80" height="60" rx="4" class="s-red f-red" stroke-width="2"/><text x="405" y="50" font-size="11" text-anchor="middle" class="t-red">I/O space</text><text x="405" y="66" font-size="10" text-anchor="middle" class="t-red">ports</text>
<text x="405" y="102" font-size="10" text-anchor="middle" class="t-mute">In / Out only</text>
<text x="345" y="193" font-size="10" text-anchor="middle" class="t-mute">two spaces, M/IO control line</text>
</svg>

<div class="tw"><table><tr><th class="l">Point</th><th class="l b">Memory-mapped I/O</th><th class="l p">Isolated (I/O-mapped) I/O</th></tr>
<tr><td class="l">Address space</td><td class="l b">Device registers share the memory address space</td><td class="l p">Separate I/O address space</td></tr>
<tr><td class="l">Instructions</td><td class="l b">Ordinary instructions: <code>Move DATAIN, R0</code></td><td class="l p">Special instructions: In, Out</td></tr>
<tr><td class="l">Addressing modes</td><td class="l g">All usable on device registers</td><td class="l y">Usually only a few (port number)</td></tr>
<tr><td class="l">Memory available</td><td class="l y">Reduced by the block given to devices</td><td class="l g">Full memory space kept</td></tr>
<tr><td class="l">Decoding</td><td class="l y">Full address must be decoded</td><td class="l g">Fewer address lines decoded for I/O</td></tr>
<tr><td class="l">Example</td><td class="l b">ARM, 68000</td><td class="l p">x86 (IN, OUT)</td></tr></table></div>

<div class="reveal"><button type="button" class="btn">Try it first: why must a memory-mapped device register never be cached?</button><div hidden><p>A status register changes by itself when the device becomes ready. If the processor read a cached copy it would see the old value for ever and a polling loop would never end. Device addresses are marked non-cacheable.</p></div></div>

<h2>Programmed I/O (polling)</h2>
<div class="tw"><table><tr><th class="l">Register</th><th class="l">Bits used</th><th class="l">Meaning</th></tr>
<tr><td class="l b">DATAIN</td><td class="l">8-bit character</td><td class="l">Keyboard character; reading it clears SIN</td></tr>
<tr><td class="l b">DATAOUT</td><td class="l">8-bit character</td><td class="l">Character for the display; writing it clears SOUT</td></tr>
<tr><td class="l g">STATUS</td><td class="l">bit 0 SIN, bit 1 SOUT, plus KIRQ, DIRQ</td><td class="l">SIN = 1: a character is waiting. SOUT = 1: display can accept a character</td></tr>
<tr><td class="l y">CONTROL</td><td class="l">KEN, DEN</td><td class="l">Interrupt-enable bits for keyboard and display</td></tr></table></div>
<p>In programmed I/O the processor repeatedly reads a status flag until the device is ready, then moves the data.</p>
<pre><code>WAITK   TestBit   #0, STATUS     ; SIN is bit 0
        Branch=0  WAITK          ; wait until a key is pressed
        Move      DATAIN, R1     ; read the character
WAITD   TestBit   #1, STATUS     ; SOUT is bit 1
        Branch=0  WAITD          ; wait until the display is ready
        Move      R1, DATAOUT    ; echo the character</code></pre>

<div class="wex"><p class="lab">Worked example 1 (read a line and echo it)</p>
<p class="q">Write a polling program that reads a line from the keyboard into memory starting at LINE, echoes each character, and stops at a carriage return (CR).</p>
<p class="sol">Solution</p>
<pre><code>        Move      #LINE, R0      ; R0 points to the buffer
WAITK   TestBit   #0, STATUS     ; character ready?
        Branch=0  WAITK
        Move      DATAIN, R1     ; read it (clears SIN)
WAITD   TestBit   #1, STATUS     ; display ready?
        Branch=0  WAITD
        Move      R1, DATAOUT    ; echo it (clears SOUT)
        Move      R1, (R0)+      ; store and advance pointer
        Compare   #CR, R1        ; CR = carriage return code
        Branch&#8800;0  WAITK          ; not end of line: next character
        Move      #LF, DATAOUT   ; line feed
        Call      PROCESS        ; use the line</code></pre>
<div class="steps">
<div class="st"><b>Initialise.</b> R0 holds the address LINE. <span class="tag blue">R0 = LINE</span></div>
<div class="st"><b>Wait for the keyboard.</b> The loop at WAITK spins while SIN = 0. Every pass costs two instructions and does no useful work. <span class="tag amber">busy-wait</span></div>
<div class="st"><b>Read.</b> Move DATAIN, R1 copies the character; the interface clears SIN automatically.</div>
<div class="st"><b>Wait for the display, then echo.</b> Same pattern with SOUT; writing DATAOUT clears SOUT.</div>
<div class="st"><b>Store.</b> Move R1, (R0)+ stores the character and advances the pointer (autoincrement). <span class="tag green">buffer grows</span></div>
<div class="st"><b>End test.</b> If the character is not CR, go back for the next one; otherwise send a line feed and call PROCESS. <span class="tag purple">done</span></div>
</div>
<p class="ans">The processor is tied up for the whole line: a typist at 10 characters per second leaves it waiting about 100 ms per character.</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">A 500 MHz processor polls a disk that delivers 4 MB/s in 16-byte chunks. Each poll takes 400 cycles, and the disk must be polled once per chunk. What fraction of processor time goes on polling?</p>
<p class="sol">Solution</p>
<ol><li>Chunks per second $= 4\times10^6/16 = 2.5\times10^5$.</li>
<li>Cycles per second spent polling $= 2.5\times10^5\times400 = 10^8$.</li>
<li>Fraction $= 10^8/(500\times10^6) = 0.2$.</li></ol>
<p class="ans">Answer: 20% of the processor's time, and this cost is paid even when the disk is idle, because polling cannot stop. Fast devices use interrupts or DMA.</p></div>

<div class="wex"><p class="lab">Worked example 3 (a slow device)</p>
<p class="q">A 1 GHz processor polls a mouse 30 times a second; each poll costs 400 cycles. What fraction of time is spent?</p>
<p class="sol">Solution</p>
<ol><li>Cycles per second $= 30\times400 = 12\,000$.</li>
<li>Fraction $= 12\,000/10^9 = 1.2\times10^{-5}$.</li></ol>
<p class="ans">Answer: 0.0012%. Polling is perfectly acceptable for slow devices that must be checked only a few times a second.</p></div>

<h2>Interrupts</h2>
<div class="box def"><p class="t">Interrupt</p>
<p>A hardware signal, the <b>interrupt request (INTR)</b>, from a device asking for service. The processor finishes its current instruction, saves the PC (and status) and jumps to an <b>interrupt-service routine (ISR)</b>. A <b>Return-from-interrupt</b> instruction restores the PC and status. The delay between the request and the start of the ISR is the <b>interrupt latency</b>.</p></div>
<svg viewBox="0 0 460 210" class="fig" role="img" aria-label="Transfer of control: Program 1 runs instructions 1 to i; the interrupt arrives during instruction i; after i completes, control goes to the interrupt-service routine Program 2; Return-from-interrupt resumes Program 1 at instruction i+1">
<defs><marker id="m46b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="currentColor"/></marker></defs>
<text x="90" y="16" font-size="12" text-anchor="middle" class="t-blue">Program 1 (e.g. COMPUTE)</text>
<rect x="40" y="24" width="100" height="70" rx="4" class="s-blue f-blue" stroke-width="2"/><text x="90" y="50" font-size="11" text-anchor="middle" class="t-blue">1</text><text x="90" y="64" font-size="11" text-anchor="middle" class="t-blue">2</text><text x="90" y="80" font-size="11" text-anchor="middle" class="t-blue">...</text>
<rect x="40" y="94" width="100" height="24" rx="4" class="s-red f-red" stroke-width="2"/><text x="90" y="111" font-size="11" text-anchor="middle" class="t-red">i (completes)</text>
<rect x="40" y="118" width="100" height="24" rx="4" class="s-green f-green" stroke-width="2"/><text x="90" y="135" font-size="11" text-anchor="middle" class="t-green">i + 1</text>
<rect x="40" y="142" width="100" height="44" rx="4" class="s-blue f-blue" stroke-width="2"/><text x="90" y="160" font-size="11" text-anchor="middle" class="t-blue">...</text><text x="90" y="176" font-size="11" text-anchor="middle" class="t-blue">M</text>
<text x="20" y="100" font-size="10" text-anchor="middle" class="t-red">INTR</text><text x="20" y="114" font-size="12" text-anchor="middle" class="t-red">&#8594;</text>
<text x="345" y="16" font-size="12" text-anchor="middle" class="t-purple">Program 2 (ISR, e.g. PRINT)</text>
<rect x="290" y="40" width="110" height="110" rx="4" class="s-purple f-purple" stroke-width="2"/><text x="345" y="62" font-size="10" text-anchor="middle" class="t-purple">save registers</text><text x="345" y="82" font-size="10" text-anchor="middle" class="t-purple">service device</text><text x="345" y="102" font-size="10" text-anchor="middle" class="t-purple">restore registers</text><text x="345" y="135" font-size="10" text-anchor="middle" class="t-purple">Return-from-int.</text>
<path d="M140 106 C200 106 220 50 288 50" fill="none" class="s-amber" stroke-width="2" marker-end="url(#m46b)"/>
<text x="215" y="66" font-size="10" text-anchor="middle" class="t-amber">save PC = i+1, PS</text>
<path d="M290 140 C220 140 200 130 142 130" fill="none" class="s-green" stroke-width="2" marker-end="url(#m46b)"/>
<text x="215" y="156" font-size="10" text-anchor="middle" class="t-green">restore PC, PS</text>
<text x="345" y="176" font-size="10" text-anchor="middle" class="t-mute">latency = INTR to first ISR instruction</text>
</svg>

<div class="tw"><table><tr><th class="l">Point</th><th class="l b">Subroutine</th><th class="l p">Interrupt-service routine</th></tr>
<tr><td class="l">Started by</td><td class="l b">A Call instruction in the program</td><td class="l p">A hardware request at an unpredictable time</td></tr>
<tr><td class="l">Relation to caller</td><td class="l b">Does work for the calling program</td><td class="l p">May have nothing to do with the interrupted program</td></tr>
<tr><td class="l">State saved</td><td class="l b">Return address; caller saves what it needs</td><td class="l r">PC, PS and every register the ISR uses (the program cannot prepare)</td></tr>
<tr><td class="l">Return</td><td class="l b">Return</td><td class="l p">Return-from-interrupt (also restores PS)</td></tr></table></div>
<p>Several devices can share one INTR line: each pulls the line low through an open-drain (open-collector) switch, so INTR is the logical OR of all requests (the line is active low, written $\overline{INTR}$).</p>

<div class="box formula"><p class="t">Sequence of events (single device)</p>
<div class="steps">
<div class="st"><b>1. Request.</b> The device raises an interrupt request (INTR = 1). <span class="tag red">INTR</span></div>
<div class="st"><b>2. Interrupt the program.</b> The processor completes the current instruction, then saves PC and PS (on the stack or in special registers). <span class="tag amber">save PC, PS</span></div>
<div class="st"><b>3. Disable interrupts.</b> The interrupt-enable bit in the processor status register (PS) is cleared, so the still-active request is not accepted again. <span class="tag purple">IE = 0</span></div>
<div class="st"><b>4. Acknowledge.</b> The device is informed that its request has been recognised (interrupt-acknowledge, INTA), and it deactivates the request. <span class="tag blue">INTA</span></div>
<div class="st"><b>5. Service.</b> The ISR performs the requested action (reads DATAIN, for example). <span class="tag green">ISR</span></div>
<div class="st"><b>6. Return.</b> Return-from-interrupt restores PS (interrupts enabled again) and PC; the program resumes at instruction i + 1. <span class="tag green">resume</span></div>
</div></div>

<h3>Enabling and disabling interrupts</h3>
<p>The request must not be taken again before the device removes it (that would loop for ever). Three options:</p>
<div class="tw"><table><tr><th class="l">Method</th><th class="l">How</th><th class="l">Note</th></tr>
<tr><td class="l b">1. Software disable</td><td class="l">The processor ignores INTR until the ISR's first instruction (Interrupt-disable) has run; the ISR re-enables just before returning</td><td class="l y">Relies on the ISR being written correctly</td></tr>
<tr><td class="l g">2. Automatic disable</td><td class="l">The processor clears the IE bit in PS (after saving PS) when it accepts an interrupt; Return-from-interrupt restores the old PS</td><td class="l g">Most common</td></tr>
<tr><td class="l p">3. Edge-triggered INTR</td><td class="l">The processor responds only to the leading edge of the request, so one request gives one interrupt</td><td class="l g">No disable needed</td></tr></table></div>
<p>Devices also have interrupt-enable bits (for example <b>KEN</b>, <b>DEN</b>) in their control registers, so the program decides which devices may interrupt at all.</p>

<div class="wex"><p class="lab">Worked example 4 (interrupt-driven keyboard input)</p>
<p class="q">Outline how the line-reading program of worked example 1 is written with interrupts instead of polling.</p>
<p class="sol">Solution</p>
<pre><code>; main program (initialisation)
        Move      #LINE, PNTR    ; buffer pointer in memory
        Clear     EOL            ; end-of-line flag
        BitSet    #2, CONTROL    ; KEN = 1: keyboard may interrupt
        BitSet    #9, PS         ; IE = 1: processor accepts interrupts
        ...                      ; carry on with other work

; interrupt-service routine
READ    MoveMultiple R0-R1, -(SP) ; save registers used
        Move      PNTR, R0
        MoveByte  DATAIN, R1     ; read character (clears SIN, KIRQ)
        MoveByte  R1, (R0)+      ; store it
        Move      R0, PNTR       ; update pointer
ECHO    TestBit   #1, STATUS     ; echo (display assumed fast)
        Branch=0  ECHO
        MoveByte  R1, DATAOUT
        CompareByte #CR, R1
        Branch&#8800;0  RTRN
        Move      #1, EOL        ; whole line read
        BitClear  #2, CONTROL    ; KEN = 0: no more keyboard interrupts
RTRN    MoveMultiple (SP)+, R0-R1 ; restore registers
        Return-from-interrupt</code></pre>
<p class="ans">The main program does useful work between key presses; the ISR runs once per character and sets EOL at the end of the line.</p></div>

<div class="wex"><p class="lab">Worked example 5</p>
<p class="q">A device produces 10,000 characters per second. Servicing each interrupt (including saving and restoring state) takes 10 microseconds. What fraction of processor time is used?</p>
<p class="sol">Solution</p>
<ol><li>Interrupts per second $= 10^4$.</li>
<li>Time per second $= 10^4\times10\,\mu s = 0.1$ s.</li></ol>
<p class="ans">Answer: 10% of processor time. For faster devices this grows, which motivates DMA.</p></div>

<div class="wex"><p class="lab">Worked example 6 (polling versus interrupts for the same disk)</p>
<p class="q">The disk of worked example 2 (500 MHz, 4 MB/s, 16-byte chunks) is now interrupt-driven. Each interrupt costs 500 cycles, and the disk is transferring only 5% of the time. Find the processor time used.</p>
<p class="sol">Solution</p>
<ol><li>While transferring: $2.5\times10^5\times500 = 1.25\times10^8$ cycles/s, that is $1.25\times10^8/5\times10^8 = 25\%$.</li>
<li>The disk is active only 5% of the time, and an idle device raises no interrupts: average $= 0.05\times25\% = 1.25\%$.</li></ol>
<p class="ans">Answer: 1.25% on average (25% while transferring). Polling cost 20% all the time. A busy fast device is still expensive with interrupts, so it uses DMA.</p></div>

<div class="tool"><p class="tt">Polling versus interrupt overhead <span>fraction of processor time</span></p>
<div class="row"><label>Clock (MHz) <input data-x="f" type="number" value="500" min="1"></label><label>Data rate (bytes/s) <input data-x="r" type="number" value="4000000" min="0"></label><label>Bytes per transfer <input data-x="c" type="number" value="16" min="1"></label></div>
<div class="row"><label>Cycles per poll <input data-x="p" type="number" value="400" min="0"></label><label>Cycles per interrupt <input data-x="i" type="number" value="500" min="0"></label><label>Device active (%) <input data-x="a" type="number" value="5" min="0" max="100"></label><button class="btn p" data-x="go" type="button">Compare</button></div>
<div class="out" data-x="out"></div></div>

<h2>Handling multiple devices</h2>
<h3>Which device interrupted?</h3>
<div class="tw"><table><tr><th class="l">Method</th><th class="l">How it works</th><th class="l">Speed</th></tr>
<tr><td class="l y">Polling the status registers</td><td class="l">The ISR reads each device's status register and checks its IRQ bit (KIRQ, DIRQ...); the first device found with IRQ = 1 is serviced</td><td class="l r">Slow: time wasted checking devices that did not interrupt</td></tr>
<tr><td class="l g">Vectored interrupts</td><td class="l">The device sends a code (interrupt vector) on the bus, usually after INTA; the code identifies the device and gives (or points to) the starting address of its ISR</td><td class="l g">Fast: no searching</td></tr></table></div>

<div class="wex"><p class="lab">Worked example 7 (vector table)</p>
<p class="q">Interrupt vectors are 4-byte ISR addresses stored in a table starting at address 0. A device answers INTA with vector number 6. Where does the processor find the ISR address?</p>
<p class="sol">Solution</p>
<ol><li>Each entry is 4 bytes, so entry $k$ is at address $4k$.</li>
<li>Entry 6 is at $4\times6 = 24 = $ 0x18.</li></ol>
<p class="ans">Answer: the processor loads the PC from the word at address 0x18. Changing an ISR only needs the table entry to change, not the device.</p></div>

<h3>Interrupt nesting and priority</h3>
<p>Devices get priority levels. The processor's current priority is held in PS. A request is accepted only if its priority is <b>higher</b> than the processor's current priority; while servicing a device, the processor runs at that device's priority, so only higher-priority devices can interrupt the ISR (nesting). Priority can be changed only by privileged instructions in supervisor mode.</p>

<div class="wex"><p class="lab">Worked example 8 (nested interrupt timeline)</p>
<p class="q">A user program runs at priority 0. Device B (priority 2) requests at t = 0, its ISR needs 10 time units. Device A (priority 4) requests at t = 3, ISR 5 units. Device C (priority 1) requests at t = 5, ISR 4 units. Ignoring latency, when does each ISR run and when does the user program resume?</p>
<p class="sol">Solution</p>
<div class="steps">
<div class="st"><b>t = 0.</b> B (2) &gt; processor (0): accepted. Processor priority becomes 2. <span class="tag amber">B runs</span></div>
<div class="st"><b>t = 3.</b> A (4) &gt; 2: B is interrupted after 3 units, A runs. Processor priority 4. <span class="tag red">A runs</span></div>
<div class="st"><b>t = 5.</b> C (1) is not higher than 4: C waits. <span class="tag pink">C pending</span></div>
<div class="st"><b>t = 8.</b> A finishes; priority goes back to 2. C (1) is still not higher than 2, so B resumes for its remaining 7 units. <span class="tag amber">B resumes</span></div>
<div class="st"><b>t = 15.</b> B finishes; priority 0. C (1) &gt; 0: accepted. <span class="tag green">C runs</span></div>
<div class="st"><b>t = 19.</b> C finishes; the user program resumes. <span class="tag blue">user</span></div>
</div>
<div class="tw"><table><tr><th class="l">Interval</th><th>0-3</th><th>3-8</th><th>8-15</th><th>15-19</th><th>19-</th></tr>
<tr><td class="l">Running</td><td class="y">B</td><td class="r">A</td><td class="y">B</td><td class="g">C</td><td class="b">user</td></tr>
<tr><td class="l">Processor priority</td><td>2</td><td>4</td><td>2</td><td>1</td><td>0</td></tr></table></div>
<p class="ans">Answer: B 0-3 and 8-15, A 3-8, C 15-19, user program from t = 19. C waited 10 units because it has the lowest priority.</p></div>

<h3>Simultaneous requests</h3>
<svg viewBox="0 0 460 150" class="fig" role="img" aria-label="Daisy chain: all devices share one open-drain INTR line; INTA from the processor passes serially through device 1, device 2 up to device n; the closest device has the highest priority">
<defs><marker id="m46c" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="currentColor"/></marker></defs>
<rect x="10" y="50" width="80" height="44" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="50" y="76" font-size="12" text-anchor="middle" class="t-blue">Processor</text>
<rect x="140" y="50" width="76" height="44" rx="6" class="s-green f-green" stroke-width="2"/><text x="178" y="76" font-size="12" text-anchor="middle" class="t-green">Device 1</text>
<rect x="260" y="50" width="76" height="44" rx="6" class="s-amber f-amber" stroke-width="2"/><text x="298" y="76" font-size="12" text-anchor="middle" class="t-amber">Device 2</text>
<rect x="374" y="50" width="76" height="44" rx="6" class="s-gray f-bg" stroke-width="2"/><text x="412" y="76" font-size="12" text-anchor="middle" class="t-mute">Device n</text>
<line x1="90" y1="82" x2="138" y2="82" class="s-purple" stroke-width="2" marker-end="url(#m46c)"/>
<line x1="216" y1="82" x2="258" y2="82" class="s-purple" stroke-width="2" marker-end="url(#m46c)"/>
<line x1="336" y1="82" x2="372" y2="82" class="s-purple" stroke-width="2" stroke-dasharray="4 3" marker-end="url(#m46c)"/>
<text x="114" y="108" font-size="10" text-anchor="middle" class="t-purple">INTA</text>
<line x1="90" y1="24" x2="412" y2="24" class="s-red" stroke-width="2"/>
<line x1="178" y1="24" x2="178" y2="50" class="s-red" stroke-width="1.5"/><line x1="298" y1="24" x2="298" y2="50" class="s-red" stroke-width="1.5"/><line x1="412" y1="24" x2="412" y2="50" class="s-red" stroke-width="1.5"/>
<line x1="90" y1="62" x2="100" y2="62" class="s-red" stroke-width="1.5"/><line x1="100" y1="62" x2="100" y2="24" class="s-red" stroke-width="1.5"/>
<text x="250" y="16" font-size="10" text-anchor="middle" class="t-red">INTR (shared, open-drain: wired OR)</text>
<text x="178" y="130" font-size="10" text-anchor="middle" class="t-green">highest priority</text><text x="412" y="130" font-size="10" text-anchor="middle" class="t-mute">lowest</text>
<text x="298" y="130" font-size="10" text-anchor="middle" class="t-amber">passes INTA if no request</text>
</svg>

<svg viewBox="0 0 460 190" class="fig" role="img" aria-label="Priority arbitration: each device has its own INTR and INTA line into a priority arbitration circuit in the processor; priority groups combine this with a daisy chain inside each group">
<rect x="10" y="20" width="110" height="150" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="65" y="40" font-size="12" text-anchor="middle" class="t-blue">Processor</text>
<rect x="24" y="56" width="82" height="100" rx="4" class="s-purple f-purple" stroke-width="2"/><text x="65" y="98" font-size="10" text-anchor="middle" class="t-purple">priority</text><text x="65" y="112" font-size="10" text-anchor="middle" class="t-purple">arbitration</text><text x="65" y="126" font-size="10" text-anchor="middle" class="t-purple">circuit</text>
<rect x="210" y="40" width="70" height="34" rx="5" class="s-green f-green" stroke-width="2"/><text x="245" y="61" font-size="11" text-anchor="middle" class="t-green">Device 1</text>
<rect x="210" y="120" width="70" height="34" rx="5" class="s-amber f-amber" stroke-width="2"/><text x="245" y="141" font-size="11" text-anchor="middle" class="t-amber">Device p</text>
<text x="245" y="102" font-size="14" text-anchor="middle" class="t-mute">&#8942;</text>
<line x1="106" y1="50" x2="210" y2="50" class="s-red" stroke-width="1.5"/><text x="158" y="46" font-size="10" text-anchor="middle" class="t-red">INTR1</text>
<line x1="106" y1="66" x2="210" y2="66" class="s-purple" stroke-width="1.5"/><text x="158" y="80" font-size="10" text-anchor="middle" class="t-purple">INTA1</text>
<line x1="106" y1="130" x2="210" y2="130" class="s-red" stroke-width="1.5"/><text x="158" y="126" font-size="10" text-anchor="middle" class="t-red">INTRp</text>
<line x1="106" y1="146" x2="210" y2="146" class="s-purple" stroke-width="1.5"/><text x="158" y="160" font-size="10" text-anchor="middle" class="t-purple">INTAp</text>
<line x1="280" y1="57" x2="320" y2="57" class="s-green" stroke-width="1.5" stroke-dasharray="4 3"/><rect x="320" y="40" width="60" height="34" rx="5" class="s-green f-green" stroke-width="1.5"/><text x="350" y="61" font-size="10" text-anchor="middle" class="t-green">Device</text>
<line x1="380" y1="57" x2="400" y2="57" class="s-green" stroke-width="1.5" stroke-dasharray="4 3"/><text x="420" y="61" font-size="11" text-anchor="middle" class="t-green">...</text>
<text x="350" y="92" font-size="10" text-anchor="middle" class="t-mute">priority groups:</text><text x="350" y="106" font-size="10" text-anchor="middle" class="t-mute">daisy chain inside</text><text x="350" y="120" font-size="10" text-anchor="middle" class="t-mute">each INTR/INTA pair</text>
<text x="245" y="184" font-size="10" text-anchor="middle" class="t-mute">INTR1 highest, INTRp lowest</text>
</svg>

<div class="tw"><table><tr><th class="l">Scheme</th><th class="l">Lines</th><th class="l">Priority set by</th><th class="l">Good / bad</th></tr>
<tr><td class="l p">Priority arbitration circuit</td><td class="l">Separate INTRk / INTAk pair per device or level</td><td class="l">The arbitration circuit in the processor</td><td class="l">Flexible; many lines</td></tr>
<tr><td class="l g">Daisy chain</td><td class="l">One INTR, INTA passed serially</td><td class="l">Position: closest device highest</td><td class="l">Few wires; fixed priority, far devices can starve, INTA delay grows with length</td></tr>
<tr><td class="l b">Priority groups</td><td class="l">Several INTR/INTA pairs, daisy chain within each</td><td class="l">Group level, then position</td><td class="l">Compromise between the two</td></tr></table></div>

<div class="reveal"><button type="button" class="btn">Try it first: devices 2 and 4 of a 4-device daisy chain request together. Who is serviced first?</button><div hidden><p>INTA passes device 1 (no request), reaches device 2, which keeps it and places its vector on the bus. Device 4 still holds INTR active, so it is serviced after device 2's ISR returns.</p></div></div>

<div class="tool"><p class="tt">Daisy-chain resolver <span>tick the devices that request</span></p>
<div class="row"><label><input data-x="d1" type="checkbox"> Device 1</label><label><input data-x="d2" type="checkbox" checked> Device 2</label><label><input data-x="d3" type="checkbox"> Device 3</label><label><input data-x="d4" type="checkbox" checked> Device 4</label><button class="btn p" data-x="inta" type="button">Send INTA</button></div>
<div class="out" data-x="dout"></div></div>

<h2>Exceptions</h2>
<div class="tw"><table><tr><th class="l">Kind of exception</th><th class="l">Example</th></tr>
<tr><td class="l b">I/O interrupt</td><td class="l">Keyboard ready, disk transfer complete</td></tr>
<tr><td class="l r">Error recovery</td><td class="l">Illegal opcode, divide by zero, overflow, memory parity error</td></tr>
<tr><td class="l g">Debugging</td><td class="l">Trace mode (an exception after every instruction), breakpoints (a Trap instruction replaces the instruction at the breakpoint)</td></tr>
<tr><td class="l p">Privilege exception</td><td class="l">A user-mode program tries a privileged instruction such as changing the priority</td></tr>
<tr><td class="l y">Operating system</td><td class="l">Timer interrupts for time slicing between processes</td></tr></table></div>

<div class="box tip"><p class="t">Exam tip</p>
<ul><li>For "sequence of events" questions, number the six steps and name INTR, INTA, PS and the IE bit.</li>
<li>For multiple devices, cover all three questions in order: which device (polling or vector), may it interrupt the ISR (priority), and which first if simultaneous (arbitration, daisy chain, groups). Draw the daisy chain.</li>
<li>For overhead numericals, write "events per second x cycles per event / clock rate".</li></ul></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Saying the processor stops mid-instruction to take an interrupt. It completes the current instruction first.</li>
<li>Confusing polling (as a way of doing I/O) with polling to identify the interrupting device. Both read status bits, but in different situations.</li>
<li>In a daisy chain, giving the highest priority to the farthest device. The closest device gets INTA first.</li>
<li>Forgetting to save the processor status (PS) as well as the PC.</li>
<li>Accepting a request of <b>equal</b> priority during nesting. It must be strictly higher.</li>
<li>Multiplying interrupt overhead by the full data rate when the device is idle most of the time. An idle device raises no interrupts; polling costs even when idle.</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Memory-mapped I/O</div><div class="bk">Device registers in the memory address space; ordinary Move/Load/Store instructions.</div></div>
<div class="flip"><div class="fr">SIN, SOUT</div><div class="bk">Status flags: character waiting in DATAIN; DATAOUT free. Cleared by reading DATAIN / writing DATAOUT.</div></div>
<div class="flip"><div class="fr">Interrupt latency</div><div class="bk">Time from the request to the first instruction of the ISR.</div></div>
<div class="flip"><div class="fr">Three ways to stop re-entry</div><div class="bk">Software disable in the ISR, automatic disable on acceptance (PS restored on return), edge-triggered INTR.</div></div>
<div class="flip"><div class="fr">Vectored interrupt</div><div class="bk">Device sends a code after INTA that identifies it and leads to its ISR address.</div></div>
<div class="flip"><div class="fr">Nesting rule</div><div class="bk">Accept only requests with priority strictly higher than the processor's current priority (in PS).</div></div>
<div class="flip"><div class="fr">Daisy chain priority</div><div class="bk">Electrically closest device to the processor is highest.</div></div>
<div class="flip"><div class="fr">Trace mode</div><div class="bk">Debugging exception after every instruction.</div></div>
</div>
`,
  quiz: [
    {q: 'In memory-mapped I/O, device registers are accessed with', o: ['Special In/Out instructions', 'Ordinary memory-reference instructions', 'DMA only', 'Interrupts only'], a: 1, w: 'Devices occupy part of the memory address space, so Move/Load/Store work. In/Out belong to isolated I/O; DMA and interrupts are about when transfers happen, not how registers are addressed.'},
    {q: 'In a daisy chain, the highest priority belongs to', o: ['The device farthest from the processor', 'The device closest to the processor', 'The device with the largest vector', 'All are equal'], a: 1, w: 'INTA reaches the closest device first and it keeps INTA if it has a request. The vector value plays no part in priority.'},
    {q: 'Vectored interrupts let the processor', o: ['Ignore interrupts', 'Identify the device and its ISR address directly', 'Transfer data without the CPU', 'Disable nesting'], a: 1, w: 'The device supplies a code pointing to its ISR, so no polling of status registers is needed. Transfer without the CPU is DMA.'},
    {q: 'Why are interrupts disabled at the start of servicing?', o: ['To speed up the ISR', 'So that the same request is not accepted again before the device removes it', 'To save memory', 'To start DMA'], a: 1, w: 'The request is still active until the device sees INTA or its data is read; accepting it again would cause an endless loop.'},
    {q: 'Trace mode raises an exception', o: ['Only on errors', 'After every instruction, for debugging', 'Only on I/O', 'At power-on'], a: 1, w: 'Trace mode is a debugging exception that lets a debugger show registers after each instruction.'},
    {q: 'Programmed I/O wastes processor time because', o: ['It uses DMA', 'The processor busy-waits in a loop testing status flags', 'It needs interrupts', 'It needs extra memory'], a: 1, w: 'The processor can do nothing else while polling. Programmed I/O uses neither DMA nor interrupts.'},
    {q: 'Reading DATAIN in the keyboard interface', o: ['Sets SIN', 'Clears SIN', 'Clears SOUT', 'Has no effect on the status'], a: 1, w: 'Reading the character clears SIN so the program does not read it twice. SOUT belongs to the display and is cleared by writing DATAOUT.'},
    {q: 'A 1 GHz processor services 50,000 interrupts per second at 2,000 cycles each. Fraction of time used:', o: ['1%', '5%', '10%', '20%'], a: 2, w: String.raw`$5\times10^4\times2000 = 10^8$ cycles/s; $10^8/10^9 = 10\%$.`},
    {q: 'The processor is at priority 3. Which request is accepted?', o: ['Priority 1', 'Priority 2', 'Priority 3', 'Priority 5'], a: 3, w: 'Only strictly higher priority interrupts an ISR. An equal priority request waits.'},
    {q: 'An ISR differs from a subroutine because', o: ['It cannot use registers', 'It may be unrelated to the interrupted program, so it must save all state it changes', 'It is called with a Call instruction', 'It never returns'], a: 1, w: 'The interrupted program cannot prepare for the interruption, so the ISR saves PC, PS and the registers it uses. It is entered by hardware, not a Call, and returns with Return-from-interrupt.'},
    {q: 'Several devices share one INTR line by using', o: ['Tri-state buffers driven high', 'Open-drain (open-collector) switches forming a wired OR', 'A multiplexer in each device', 'Separate clocks'], a: 1, w: 'Any device can pull the common line low; INTR is the OR of all requests. Driving the line high from several devices would short them.'},
    {q: 'Which scheme can let a far device starve?', o: ['Separate INTR/INTA per device with rotating priority', 'Daisy chain', 'Polling all devices in turn', 'DMA'], a: 1, w: 'In a daisy chain a busy near device keeps taking INTA; the far device waits. Rotating priority avoids starvation.'},
    {q: 'Isolated I/O needs', o: ['No address decoding', 'Special In and Out instructions and a control signal telling memory from I/O', 'Device registers in the memory space', 'A cache for devices'], a: 1, w: 'The separate I/O space is selected by special instructions; a control line tells memory and devices which space is meant.'},
    {q: 'Interrupt vectors are 4 bytes each in a table at address 0. Vector 9 is found at', o: ['9', '0x24', '0x09', '0x90'], a: 1, w: String.raw`$4\times9 = 36 = $ 0x24. 9 forgets the entry size.`}
  ],
  exam: [
    {q: 'What is an interrupt? Explain the sequence of events in handling an interrupt, and the ways of enabling and disabling interrupts.', m: 10, ans: String.raw`<p><b>Definition (2).</b> A hardware signal (INTR) from a device asking for service, causing the processor to suspend the current program after the current instruction and run an ISR.</p>
<p><b>Sequence (4).</b> (1) device raises request, (2) processor completes current instruction and interrupts the program, saving PC and PS, (3) interrupts disabled (IE bit in PS cleared), (4) INTA sent; device deactivates its request, (5) ISR runs (identifies the device, transfers data), (6) Return-from-interrupt restores PS and PC, re-enabling interrupts.</p>
<p><b>Enabling/disabling (4).</b> (a) Interrupt-disable as the first ISR instruction, enable before return; (b) processor disables automatically on acceptance and return restores PS; (c) edge-triggered INTR. Plus device-level enable bits (KEN, DEN) in control registers. Mention latency and that the ISR must save registers it uses.</p>`},
    {q: 'Explain how multiple interrupting devices are handled: device identification (polling and vectored), interrupt nesting with priority, and simultaneous requests (daisy chain and priority groups) with diagrams.', m: 10, ans: String.raw`<p><b>Identification (3).</b> Polling reads IRQ bits of each device (simple, slow); vectored interrupts have the device place a vector on the bus after INTA, giving the ISR address directly.</p>
<p><b>Nesting/priority (3).</b> Each device has a priority level; processor priority in PS; requests accepted only if higher priority than current; an ISR runs at its device's priority so only higher-priority devices can interrupt it; priority changed by privileged instructions. Draw the priority-arbitration circuit with INTR1..INTRp and INTA1..INTAp.</p>
<p><b>Simultaneous requests (4).</b> Daisy chain (single INTR, INTA passes through devices, closest highest priority); priority groups (several INTR/INTA pairs, daisy chain within each). Draw both.</p>`},
    {q: 'Compare memory-mapped I/O and isolated I/O. Write a program that reads characters from a keyboard and echoes them to a display using polling (programmed I/O).', m: 6, ans: String.raw`<p><b>Comparison (3).</b> Shared vs separate address space; ordinary vs special (In/Out) instructions; all addressing modes vs few; memory space reduced vs not; full vs partial address decoding.</p>
<p><b>Program (3).</b> WAITK: TestBit #0, STATUS; Branch=0 WAITK; Move DATAIN, R1. WAITD: TestBit #1, STATUS; Branch=0 WAITD; Move R1, DATAOUT. Wrap it in a loop that stores the character with Move R1, (R0)+ and stops when Compare #CR, R1 finds a carriage return.</p>`},
    {q: 'A 500 MHz processor uses a disk that transfers 4 MB/s in 16-byte units. (a) With polling at 400 cycles per poll, what fraction of time is spent? (b) With interrupts at 500 cycles per interrupt and the disk active 5% of the time, what is the average fraction? Comment.', m: 5, ans: String.raw`<p>(a) $4\times10^6/16 = 2.5\times10^5$ polls/s; $\times400 = 10^8$ cycles/s; $/5\times10^8 = 20\%$, paid all the time.</p>
<p>(b) $2.5\times10^5\times500 = 1.25\times10^8$ cycles/s = 25% while active; average $0.05\times25\% = 1.25\%$.</p>
<p>Comment: interrupts cost nothing while the device is idle, but a busy fast device still consumes a quarter of the processor, so block transfers should use DMA.</p>`},
    {q: 'A program runs at priority 0. Device B (priority 2) requests at t = 0 (ISR 10 units), device A (priority 4) at t = 3 (ISR 5 units) and device C (priority 1) at t = 5 (ISR 4 units). Draw the timeline and state when each ISR runs.', m: 5, ans: String.raw`<p>B accepted at 0 (priority 2). A (4 &gt; 2) interrupts B at 3 and runs 3 to 8. C (1) arrives at 5 but is not higher than 4. At 8 the processor returns to priority 2 and B resumes 8 to 15. At 15 priority drops to 0 and C runs 15 to 19. The user program resumes at 19.</p>
<p>Timeline: 0-3 B, 3-8 A, 8-15 B, 15-19 C, 19 onwards user. Marks: correct acceptance rule 2, timeline 3.</p>`},
    {q: 'With a program outline, explain interrupt-driven input of a line of characters from a keyboard. Show how KEN and the IE bit are used.', m: 6, ans: String.raw`<p><b>Main program (2).</b> Initialise the pointer PNTR to LINE and clear EOL; set KEN in the keyboard CONTROL register so the keyboard may interrupt; set the IE bit in PS so the processor accepts interrupts; continue with other work, testing EOL when the line is needed.</p>
<p><b>ISR (3).</b> Save registers; read DATAIN (clears SIN and the request); store the character at (PNTR) and increment PNTR; echo to DATAOUT; if the character is CR, set EOL = 1 and clear KEN to stop further keyboard interrupts; restore registers; Return-from-interrupt.</p>
<p><b>Point (1).</b> The processor is free between characters, unlike the polling version.</p>`},
    {q: 'What are exceptions? Explain their use in error recovery, debugging and privilege protection.', m: 5, ans: String.raw`<p>An exception is any event that interrupts normal execution; I/O interrupts are one kind.</p>
<p>Error recovery: illegal opcode, divide by zero, arithmetic overflow, memory error; the exception routine reports or corrects the error. Debugging: trace mode causes an exception after every instruction so a debugger can display registers; breakpoints replace an instruction with a Trap so execution stops there. Privilege: a user-mode program trying a privileged instruction (such as changing the processor priority) causes a privilege exception, protecting the operating system. Operating systems also use timer interrupts for time slicing.</p>`}
  ],
  init: function (root) {
    var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
    function pct(x) { return x >= 1 ? (x * 100).toFixed(1) + '%' : x >= 0.0001 ? (x * 100).toPrecision(3) + '%' : (x * 100).toExponential(2) + '%'; }
    q('go').addEventListener('click', function () {
      var f = Number(q('f').value), r = Number(q('r').value), c = Number(q('c').value), p = Number(q('p').value), i = Number(q('i').value), a = Number(q('a').value);
      if (!(f > 0) || !(c > 0) || !(r >= 0) || !(p >= 0) || !(i >= 0) || !(a >= 0 && a <= 100)) { q('out').textContent = 'Enter positive numbers (active % between 0 and 100).'; return; }
      var ev = r / c, cyc = f * 1e6, fp = ev * p / cyc, fiA = ev * i / cyc, fi = fiA * a / 100;
      var cls = function (x) { return x > 1 ? 'r' : x > 0.1 ? 'y' : 'g'; };
      var h = '<p>Transfers per second = ' + r + ' / ' + c + ' = ' + ev.toLocaleString() + '</p>';
      h += '<div class="tw"><table><tr><th class="l">Method</th><th class="l">Working</th><th>Fraction of time</th></tr>';
      h += '<tr><td class="l">Polling (always)</td><td class="l">' + ev.toLocaleString() + ' x ' + p + ' / ' + cyc.toLocaleString() + '</td><td class="' + cls(fp) + '">' + pct(fp) + '</td></tr>';
      h += '<tr><td class="l">Interrupts (while active)</td><td class="l">' + ev.toLocaleString() + ' x ' + i + ' / ' + cyc.toLocaleString() + '</td><td class="' + cls(fiA) + '">' + pct(fiA) + '</td></tr>';
      h += '<tr><td class="l">Interrupts (average)</td><td class="l">x ' + a + '% active</td><td class="' + cls(fi) + '">' + pct(fi) + '</td></tr></table></div>';
      if (fp > 1 || fiA > 1) h += '<p>More than 100%: the processor cannot keep up by this method. Use DMA.</p>';
      q('out').innerHTML = h;
    });
    q('go').click();
    q('inta').addEventListener('click', function () {
      var req = [1, 2, 3, 4].map(function (k) { return q('d' + k).checked; });
      var any = req.some(function (x) { return x; });
      if (!any) { q('dout').innerHTML = '<p>No device requests: INTR stays inactive, so the processor never sends INTA.</p>'; return; }
      var h = '<p>INTR = ' + req.map(function (x, k) { return 'R' + (k + 1) + '=' + (x ? 1 : 0); }).join(' OR ') + ' = 1, so the processor sends INTA.</p><ol>';
      for (var k = 0; k < 4; k++) {
        if (req[k]) { h += '<li>Device ' + (k + 1) + ' has a request: it <b>keeps INTA</b> and puts its vector on the bus.</li>'; break; }
        h += '<li>Device ' + (k + 1) + ' has no request: passes INTA on.</li>';
      }
      h += '</ol>';
      var rest = [];
      for (var j = k + 1; j < 4; j++) if (req[j]) rest.push(j + 1);
      if (rest.length) h += '<p>Still waiting (INTR stays active): device' + (rest.length > 1 ? 's ' : ' ') + rest.join(', ') + ', serviced in that order after the ISR returns.</p>';
      q('dout').innerHTML = h;
    });
    q('inta').click();
  }
});

COURSE.lessons.push({
  id: 'm4-7',
  mod: 4,
  title: 'Direct memory access (DMA) and bus arbitration',
  min: 45,
  hy: true,
  html: String.raw`
<p class="lead">For large blocks of data, even interrupts cost too much: one interrupt per word. A DMA controller moves whole blocks between a device and memory itself and interrupts the processor only once at the end. When several masters want the bus, arbitration decides who gets it.</p>

<div class="box exam"><p class="t">How this is examined</p>
<p>CAT-style 10-mark questions: "explain DMA with a block diagram, BR and BG", "compare cycle stealing and burst mode", "explain centralised and distributed bus arbitration". Short numericals: fraction of bus or processor time with DMA versus interrupts, and register contents part-way through a transfer.</p></div>

<h2>How DMA works</h2>
<div class="box def"><p class="t">Direct memory access</p>
<p>Transfer of a block of data directly between an I/O device and main memory, without the processor handling each word. A <b>DMA controller</b> (part of the device interface) generates the memory addresses and bus signals. The processor only sets up the transfer and handles one interrupt at the end.</p></div>
<div class="box formula"><p class="t">DMA controller registers (Hamacher)</p>
<ul><li><b>Starting address</b> of the block in memory (incremented after each word).</li>
<li><b>Word count</b>: number of words to transfer (decremented after each word).</li>
<li><b>Status and control</b>: R/W (direction: 1 = read from memory to device), Done (block finished), IE (interrupt enable), IRQ (the controller has requested an interrupt).</li></ul></div>
<ol><li>The OS (in response to a program's I/O request) writes the starting address, word count and direction, and starts the transfer. The requesting program may be suspended; another program runs.</li>
<li>The DMA controller transfers each word directly between the device and memory, generating memory addresses and incrementing them.</li>
<li>When the count reaches 0 it sets Done, and if IE = 1 it raises an interrupt.</li>
<li>The OS's ISR marks the waiting program as ready to run.</li></ol>

<h2>DMA as your slides present it (Mano)</h2>
<div class="box def"><p class="t">Bus request and bus grant</p>
<ul><li><b>BR (bus request)</b>: from the DMA controller to the CPU, asking it to give up the buses. The CPU finishes its current bus cycle and puts its address, data, read and write lines into the <b>high-impedance</b> state.</li>
<li><b>BG (bus grant)</b>: from the CPU to the DMA controller, saying the buses are free. The DMA controller now drives the buses and transfers directly with memory, with no CPU involvement.</li>
<li>At the end, the DMA controller removes BR, the CPU removes BG, and the CPU resumes normal operation.</li></ul></div>
<svg viewBox="0 0 460 250" class="fig" role="img" aria-label="DMA controller block diagram: data bus buffers and control logic connect to the CPU through DS, RS, RD, WR, BR, BG and interrupt; inside are the address register, word count register and control register; DMA request and DMA acknowledge go to the I/O device">
<defs><marker id="m47a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="currentColor"/></marker></defs>
<rect x="110" y="10" width="230" height="230" rx="8" class="s-gray f-bg" stroke-width="2"/><text x="225" y="28" font-size="12" text-anchor="middle" class="t-mute">DMA controller</text>
<rect x="125" y="40" width="200" height="28" rx="4" class="s-teal f-teal" stroke-width="2"/><text x="225" y="59" font-size="11" text-anchor="middle" class="t-teal">Data bus buffers</text>
<rect x="125" y="80" width="200" height="30" rx="4" class="s-blue f-blue" stroke-width="2"/><text x="225" y="100" font-size="11" text-anchor="middle" class="t-blue">Address register (+1 per word)</text>
<rect x="125" y="118" width="200" height="30" rx="4" class="s-green f-green" stroke-width="2"/><text x="225" y="138" font-size="11" text-anchor="middle" class="t-green">Word count register (&#8722;1, test 0)</text>
<rect x="125" y="156" width="200" height="30" rx="4" class="s-purple f-purple" stroke-width="2"/><text x="225" y="176" font-size="11" text-anchor="middle" class="t-purple">Control register (R/W, start)</text>
<rect x="125" y="196" width="200" height="34" rx="4" class="s-amber f-amber" stroke-width="2"/><text x="225" y="217" font-size="11" text-anchor="middle" class="t-amber">Control logic</text>
<line x1="20" y1="54" x2="123" y2="54" class="s-teal" stroke-width="3" marker-start="url(#m47a)" marker-end="url(#m47a)"/><text x="20" y="48" font-size="10" class="t-teal">data bus</text>
<line x1="123" y1="95" x2="22" y2="95" class="s-blue" stroke-width="3" marker-end="url(#m47a)"/><text x="20" y="89" font-size="10" class="t-blue">address bus</text>
<text x="100" y="152" font-size="10" text-anchor="end" class="t-amber">DS (DMA select)</text>
<text x="100" y="166" font-size="10" text-anchor="end" class="t-amber">RS (reg. select)</text>
<text x="100" y="180" font-size="10" text-anchor="end" class="t-amber">RD, WR</text>
<text x="100" y="196" font-size="10" text-anchor="end" class="t-red">BR &#8594; CPU</text>
<text x="100" y="210" font-size="10" text-anchor="end" class="t-green">BG &#8592; CPU</text>
<text x="100" y="224" font-size="10" text-anchor="end" class="t-red">Interrupt &#8594; CPU</text>
<line x1="102" y1="190" x2="123" y2="210" class="s-amber" stroke-width="1.5"/>
<line x1="327" y1="205" x2="440" y2="205" class="s-red" stroke-width="1.5" marker-start="url(#m47a)"/><text x="440" y="198" font-size="10" text-anchor="end" class="t-red">DMA request</text>
<line x1="327" y1="222" x2="440" y2="222" class="s-green" stroke-width="1.5" marker-end="url(#m47a)"/><text x="440" y="238" font-size="10" text-anchor="end" class="t-green">DMA acknowledge</text>
<text x="395" y="110" font-size="11" text-anchor="middle" class="t-mute">to I/O</text><text x="395" y="124" font-size="11" text-anchor="middle" class="t-mute">device</text>
</svg>

<p>The controller is connected to the CPU through the data bus and control lines (DS = DMA select, RS = register select, RD, WR, BR, BG, interrupt) and to the device through <b>DMA request</b> and <b>DMA acknowledge</b>. When BG = 0 the CPU can read or write the controller's registers over the data bus (selected by DS and RS). When BG = 1 the DMA controller uses the buses itself.</p>
<div class="tw"><table><tr><th class="l">Register</th><th class="l">Holds</th><th class="l">After each word</th></tr>
<tr><td class="l b">Address register</td><td class="l">Memory address of the next word</td><td class="l">+1</td></tr>
<tr><td class="l g">Word count register</td><td class="l">Words still to transfer</td><td class="l">&#8722;1, tested for zero</td></tr>
<tr><td class="l p">Control register</td><td class="l">Mode (read or write) and start</td><td class="l">unchanged</td></tr></table></div>

<h3>Initialisation and transfer sequence</h3>
<div class="steps">
<div class="st"><b>1. Initialise.</b> The CPU writes, with I/O instructions: the starting address of the memory block, the word count, the read/write control bits, and a start command. <span class="tag blue">BG = 0: CPU uses DS, RS</span></div>
<div class="st"><b>2. Request.</b> The device raises <b>DMA request</b>; the controller raises <b>BR</b> to the CPU. <span class="tag red">BR = 1</span></div>
<div class="st"><b>3. Grant.</b> The CPU finishes its bus cycle, floats its buses (high impedance) and answers with <b>BG</b>. <span class="tag green">BG = 1</span></div>
<div class="st"><b>4. Transfer one word.</b> The controller puts the address register on the address bus and raises <b>DMA acknowledge</b>; the device places a word on the data bus (memory write) or takes one from it (memory read). <span class="tag purple">no CPU involvement</span></div>
<div class="st"><b>5. Update.</b> Address register + 1, word count &#8722; 1. If the count is not zero the controller checks the request line again; a slow device lets BR drop between words so the CPU continues (cycle stealing). <span class="tag amber">count &#8800; 0: repeat</span></div>
<div class="st"><b>6. Finish.</b> When the count reaches zero, the controller removes BR, the CPU removes BG and regains the buses, and the controller informs the CPU by an interrupt. <span class="tag green">one interrupt per block</span></div>
</div>
<p>A controller may have several <b>channels</b>, each with its own request/acknowledge pair, address register and word count, serviced by priority. Applications: fast transfers between magnetic disk and memory, and updating the display of an interactive terminal.</p>

<div class="wex"><p class="lab">Worked example 1 (slide procedure)</p>
<p class="q">A DMA controller is initialised to move 256 words from a disk into memory starting at address 4000. Give the contents of the address and word count registers after 100 words have been transferred, and say what happens after the last word.</p>
<p class="sol">Solution</p>
<ol><li>Each word increments the address register and decrements the word count.</li>
<li>After 100 words: address register = 4000 + 100 = 4100; word count = 256 &#8722; 100 = 156.</li>
<li>After word 256: word count = 0, so the controller stops, removes BR (CPU removes BG and regains the buses) and interrupts the CPU to signal completion.</li></ol>
<p class="ans">Answer: address 4100, count 156; at zero the transfer ends with an interrupt.</p></div>

<div class="reveal"><button type="button" class="btn">Try it first: with a byte-addressed memory and 4-byte words starting at 0x2000, what is in the address register after 10 words?</button><div hidden><p>Each word advances the address by 4 bytes: $0\text{x}2000 + 10\times4 = 0\text{x}2000 + 40 = $ 0x2028. "+1 per word" in the slides assumes word addressing.</p></div></div>

<h2>Cycle stealing and burst mode</h2>
<svg viewBox="0 0 460 150" class="fig" role="img" aria-label="Bus cycles over time: with cycle stealing the DMA controller takes single cycles between processor cycles; in burst mode it holds the bus for the whole block">
<text x="10" y="20" font-size="11" class="t-mute">Cycle stealing</text>
<g font-size="10" text-anchor="middle">
<rect x="10" y="28" width="29" height="24" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="24" y="44" class="t-blue">CPU</text>
<rect x="41" y="28" width="29" height="24" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="55" y="44" class="t-blue">CPU</text>
<rect x="72" y="28" width="29" height="24" rx="3" class="s-red f-red" stroke-width="1.5"/><text x="86" y="44" class="t-red">DMA</text>
<rect x="103" y="28" width="29" height="24" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="117" y="44" class="t-blue">CPU</text>
<rect x="134" y="28" width="29" height="24" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="148" y="44" class="t-blue">CPU</text>
<rect x="165" y="28" width="29" height="24" rx="3" class="s-red f-red" stroke-width="1.5"/><text x="179" y="44" class="t-red">DMA</text>
<rect x="196" y="28" width="29" height="24" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="210" y="44" class="t-blue">CPU</text>
<rect x="227" y="28" width="29" height="24" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="241" y="44" class="t-blue">CPU</text>
<rect x="258" y="28" width="29" height="24" rx="3" class="s-red f-red" stroke-width="1.5"/><text x="272" y="44" class="t-red">DMA</text>
<rect x="289" y="28" width="29" height="24" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="303" y="44" class="t-blue">CPU</text>
<rect x="320" y="28" width="29" height="24" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="334" y="44" class="t-blue">CPU</text>
<rect x="351" y="28" width="29" height="24" rx="3" class="s-red f-red" stroke-width="1.5"/><text x="365" y="44" class="t-red">DMA</text>
<rect x="382" y="28" width="29" height="24" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="396" y="44" class="t-blue">CPU</text>
<rect x="413" y="28" width="29" height="24" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="427" y="44" class="t-blue">CPU</text>
<rect x="10" y="88" width="29" height="24" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="24" y="104" class="t-blue">CPU</text>
<rect x="41" y="88" width="29" height="24" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="55" y="104" class="t-blue">CPU</text>
<rect x="72" y="88" width="29" height="24" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="86" y="104" class="t-blue">CPU</text>
<rect x="103" y="88" width="29" height="24" rx="3" class="s-red f-red" stroke-width="1.5"/><text x="117" y="104" class="t-red">DMA</text>
<rect x="134" y="88" width="29" height="24" rx="3" class="s-red f-red" stroke-width="1.5"/><text x="148" y="104" class="t-red">DMA</text>
<rect x="165" y="88" width="29" height="24" rx="3" class="s-red f-red" stroke-width="1.5"/><text x="179" y="104" class="t-red">DMA</text>
<rect x="196" y="88" width="29" height="24" rx="3" class="s-red f-red" stroke-width="1.5"/><text x="210" y="104" class="t-red">DMA</text>
<rect x="227" y="88" width="29" height="24" rx="3" class="s-red f-red" stroke-width="1.5"/><text x="241" y="104" class="t-red">DMA</text>
<rect x="258" y="88" width="29" height="24" rx="3" class="s-red f-red" stroke-width="1.5"/><text x="272" y="104" class="t-red">DMA</text>
<rect x="289" y="88" width="29" height="24" rx="3" class="s-red f-red" stroke-width="1.5"/><text x="303" y="104" class="t-red">DMA</text>
<rect x="320" y="88" width="29" height="24" rx="3" class="s-red f-red" stroke-width="1.5"/><text x="334" y="104" class="t-red">DMA</text>
<rect x="351" y="88" width="29" height="24" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="365" y="104" class="t-blue">CPU</text>
<rect x="382" y="88" width="29" height="24" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="396" y="104" class="t-blue">CPU</text>
<rect x="413" y="88" width="29" height="24" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="427" y="104" class="t-blue">CPU</text>
</g>
<text x="10" y="80" font-size="11" class="t-mute">Burst (block) mode</text>
<line x1="10" y1="128" x2="440" y2="128" class="s-gray" stroke-width="1.5" marker-end="url(#m47a)"/><text x="440" y="143" font-size="10" text-anchor="end" class="t-mute">time (bus cycles)</text>
<text x="10" y="143" font-size="10" class="t-red">8 DMA words in both cases</text>
</svg>

<div class="tw"><table><tr><th class="l">Point</th><th class="l b">Cycle stealing</th><th class="l r">Block (burst) mode</th></tr>
<tr><td class="l">Bus use</td><td class="l b">The DMA controller takes one bus cycle at a time, interleaving with the processor</td><td class="l r">The DMA controller keeps the bus and transfers a whole block without interruption</td></tr>
<tr><td class="l">Effect on processor</td><td class="l g">Slowed only slightly (one cycle per word)</td><td class="l y">Locked out of memory for the whole burst</td></tr>
<tr><td class="l">Suits</td><td class="l b">Slower devices</td><td class="l r">Fast devices with buffers, such as disks</td></tr></table></div>
<p>DMA controllers usually have higher priority than the processor for the bus, because devices cannot wait (data would be lost), while the processor can.</p>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">A device transfers 2 MB/s to memory in 4-byte words by cycle stealing. Each stolen bus cycle is 20 ns. What fraction of bus time does the DMA use?</p>
<p class="sol">Solution</p>
<ol><li>Words per second $= 2\times10^6/4 = 5\times10^5$.</li>
<li>Bus time per second $= 5\times10^5\times20\times10^{-9} = 0.01$ s.</li></ol>
<p class="ans">Answer: 1% of the bus cycles.</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">In burst mode, a DMA controller transfers a block of 512 words, one word per 50 ns bus cycle. For how long is the processor kept off the bus? How does cycle stealing change this?</p>
<p class="sol">Solution</p>
<ol><li>$512\times50$ ns $= 25\,600$ ns.</li>
<li>With cycle stealing the same 512 cycles are taken, but one at a time, spread over the time the device needs to produce the data.</li></ol>
<p class="ans">Answer: 25.6 microseconds in one stretch in burst mode; the same total bus time, but in single 50 ns gaps, with cycle stealing.</p></div>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">The device of the previous lesson produces 10,000 bytes per second. With interrupt-driven I/O (one interrupt per byte, 10 microseconds each) it costs 10% of the processor. With DMA, one interrupt (plus set-up) of 20 microseconds is needed per 4096-byte block. Find the processor overhead with DMA.</p>
<p class="sol">Solution</p>
<ol><li>Blocks per second $= 10^4/4096 \approx 2.44$.</li>
<li>Overhead $= 2.44\times20\,\mu s \approx 48.8\,\mu s$ per second $\approx 0.005\%$.</li></ol>
<p class="ans">Answer: about 0.005%, versus 10% with interrupts (ignoring the few stolen bus cycles).</p></div>

<div class="wex"><p class="lab">Worked example 5 (interrupts versus DMA for a disk)</p>
<p class="q">A 500 MHz processor reads a disk at 2 MB/s. (a) Interrupt-driven, one interrupt per 4-byte word at 400 cycles. (b) DMA with 8 KB blocks: 1000 cycles to set up plus 500 cycles for the completion interrupt per block. Find the processor time used in each case.</p>
<p class="sol">Solution</p>
<div class="steps">
<div class="st"><b>(a) Interrupts per second.</b> $2\times10^6/4 = 5\times10^5$. <span class="tag amber">per word</span></div>
<div class="st"><b>(a) Cycles.</b> $5\times10^5\times400 = 2\times10^8$ cycles/s; $2\times10^8/5\times10^8 = 40\%$. <span class="tag red">40%</span></div>
<div class="st"><b>(b) Blocks per second.</b> $2\times10^6/8192 \approx 244.1$. <span class="tag amber">per block</span></div>
<div class="st"><b>(b) Cycles.</b> $244.1\times(1000 + 500) \approx 3.66\times10^5$ cycles/s; $/5\times10^8 \approx 0.073\%$. <span class="tag green">0.073%</span></div>
</div>
<p class="ans">Answer: 40% with interrupts, about 0.073% with DMA (plus some memory cycles stolen from the processor).</p></div>

<div class="tw"><table><tr><th class="l">Method</th><th class="l">Processor involvement</th><th class="l">Best for</th></tr>
<tr><td class="l r">Programmed I/O</td><td class="l">Busy-waits and moves every word</td><td class="l">Slow, simple devices; nothing else to do</td></tr>
<tr><td class="l y">Interrupt-driven I/O</td><td class="l">Moves every word in an ISR, free between words</td><td class="l">Moderate-rate character devices</td></tr>
<tr><td class="l g">DMA</td><td class="l">Sets up the block, one interrupt at the end</td><td class="l">Fast block devices (disk, network)</td></tr></table></div>

<h2>Bus arbitration</h2>
<p>The device allowed to start transfers on the bus is the <b>bus master</b>. When several (processor, DMA controllers) want the bus, <b>arbitration</b> decides who gets it next.</p>
<h3>Centralised arbitration</h3>
<svg viewBox="0 0 460 170" class="fig" role="img" aria-label="Centralised arbitration: the processor contains the arbiter; BR is a shared wired-OR line from all DMA controllers; BG1 goes to DMA controller 1, which passes BG2 to controller 2; BBSY shows the bus is busy">
<defs><marker id="m47b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="currentColor"/></marker></defs>
<rect x="10" y="60" width="100" height="70" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="60" y="90" font-size="12" text-anchor="middle" class="t-blue">Processor</text><text x="60" y="106" font-size="10" text-anchor="middle" class="t-blue">(arbiter)</text>
<rect x="190" y="80" width="90" height="44" rx="6" class="s-green f-green" stroke-width="2"/><text x="235" y="100" font-size="11" text-anchor="middle" class="t-green">DMA</text><text x="235" y="114" font-size="11" text-anchor="middle" class="t-green">controller 1</text>
<rect x="350" y="80" width="90" height="44" rx="6" class="s-amber f-amber" stroke-width="2"/><text x="395" y="100" font-size="11" text-anchor="middle" class="t-amber">DMA</text><text x="395" y="114" font-size="11" text-anchor="middle" class="t-amber">controller 2</text>
<line x1="110" y1="20" x2="395" y2="20" class="s-red" stroke-width="2"/><text x="300" y="14" font-size="10" text-anchor="middle" class="t-red">BR (bus request, wired-OR)</text>
<line x1="235" y1="20" x2="235" y2="80" class="s-red" stroke-width="1.5"/><line x1="395" y1="20" x2="395" y2="80" class="s-red" stroke-width="1.5"/><line x1="110" y1="20" x2="110" y2="60" class="s-red" stroke-width="1.5"/>
<line x1="110" y1="50" x2="440" y2="50" class="s-teal" stroke-width="2"/><text x="300" y="44" font-size="10" text-anchor="middle" class="t-teal">BBSY (bus busy)</text>
<line x1="260" y1="50" x2="260" y2="80" class="s-teal" stroke-width="1.5"/><line x1="420" y1="50" x2="420" y2="80" class="s-teal" stroke-width="1.5"/>
<line x1="110" y1="110" x2="188" y2="110" class="s-purple" stroke-width="2" marker-end="url(#m47b)"/><text x="150" y="124" font-size="10" text-anchor="middle" class="t-purple">BG1</text>
<line x1="280" y1="110" x2="348" y2="110" class="s-purple" stroke-width="2" marker-end="url(#m47b)"/><text x="314" y="124" font-size="10" text-anchor="middle" class="t-purple">BG2</text>
<text x="235" y="155" font-size="10" text-anchor="middle" class="t-mute">BG is daisy-chained: the first requesting controller keeps it</text>
</svg>

<p>A single arbiter (often in the processor). Lines: <b>BR</b> (bus request, shared, wired-OR), <b>BG</b> (bus grant, daisy-chained through the devices), <b>BBSY</b> (bus busy).</p>
<svg viewBox="0 0 460 200" class="fig" role="img" aria-label="Centralised arbitration timing: BR goes active, the processor raises BG1, controller 1 has no request and passes BG2, controller 2 takes the bus when BBSY goes inactive, then asserts BBSY; bus master changes from processor to DMA controller 2 and back">
<g font-size="11">
<text x="10" y="34" class="t-red">BR</text><text x="10" y="69" class="t-purple">BG1</text><text x="10" y="104" class="t-purple">BG2</text><text x="10" y="139" class="t-teal">BBSY</text><text x="10" y="178" class="t-mute">master</text>
</g>
<polyline points="60,40 100,40 100,24 300,24 300,40 440,40" fill="none" class="s-red" stroke-width="2"/>
<polyline points="60,75 130,75 130,59 310,59 310,75 440,75" fill="none" class="s-purple" stroke-width="2"/>
<polyline points="60,110 160,110 160,94 320,94 320,110 440,110" fill="none" class="s-purple" stroke-width="2"/>
<polyline points="60,129 190,129 190,145 210,145 210,129 360,129 360,145 380,145 380,129 440,129" fill="none" class="s-teal" stroke-width="2"/>
<text x="200" y="158" font-size="9" text-anchor="middle" class="t-mute">released</text>
<rect x="60" y="165" width="130" height="20" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="125" y="179" font-size="10" text-anchor="middle" class="t-blue">Processor</text>
<rect x="210" y="165" width="150" height="20" rx="3" class="s-amber f-amber" stroke-width="1.5"/><text x="285" y="179" font-size="10" text-anchor="middle" class="t-amber">DMA controller 2</text>
<rect x="380" y="165" width="60" height="20" rx="3" class="s-blue f-blue" stroke-width="1.5"/><text x="410" y="179" font-size="10" text-anchor="middle" class="t-blue">Proc.</text>
<g font-size="9" class="t-mute" text-anchor="middle"><text x="100" y="16">&#9312;</text><text x="130" y="52">&#9313;</text><text x="160" y="88">&#9314;</text><text x="210" y="124">&#9315;</text></g>
</svg>

<div class="steps">
<div class="st"><b>1.</b> DMA controller 2 activates BR. <span class="tag red">BR</span></div>
<div class="st"><b>2.</b> The processor activates BG1 when it is ready to release the bus. <span class="tag purple">BG1</span></div>
<div class="st"><b>3.</b> Controller 1 has no request, so it passes the grant on as BG2. The first requesting device stops the grant. <span class="tag purple">BG2</span></div>
<div class="st"><b>4.</b> Controller 2 waits for BBSY to become inactive (the processor finishes its bus cycle), then activates BBSY and becomes bus master; it drops BR, and the grants are removed. <span class="tag amber">master = DMA 2</span></div>
<div class="st"><b>5.</b> When its transfer is done it releases BBSY and the processor takes the bus back. <span class="tag blue">master = processor</span></div>
</div>
<p>Like the interrupt daisy chain, the device closest to the arbiter has priority. Arbiters can also use several BR/BG pairs, or rotating priority to give every device a fair turn.</p>

<h3>Distributed arbitration</h3>
<div class="box def"><p class="t">Distributed arbitration</p>
<p>All devices take part equally; no central arbiter. Each device has a unique 4-bit ID. Requesting devices assert <b>Start-Arbitration</b> and place their IDs on open-collector lines ARB3 to ARB0 (so the lines carry the OR of the IDs). Each device compares, from the MSB down: if it sees a 1 on a line where its own bit is 0, it disables its drivers for that bit and all lower bits. The highest ID wins.</p></div>
<svg viewBox="0 0 460 190" class="fig" role="img" aria-label="Distributed arbitration: four open-collector lines ARB3 to ARB0 carry the OR of the IDs driven by competing devices; device A with ID 0101 and device B with ID 0110; A sees a 1 on ARB1 where its bit is 0 and drops bits 1 and 0; the lines settle to 0110 and B wins">
<g font-size="11">
<text x="10" y="40" class="t-purple">ARB3</text><text x="10" y="70" class="t-purple">ARB2</text><text x="10" y="100" class="t-purple">ARB1</text><text x="10" y="130" class="t-purple">ARB0</text>
</g>
<line x1="50" y1="36" x2="440" y2="36" class="s-purple" stroke-width="2"/><line x1="50" y1="66" x2="440" y2="66" class="s-purple" stroke-width="2"/><line x1="50" y1="96" x2="440" y2="96" class="s-purple" stroke-width="2"/><line x1="50" y1="126" x2="440" y2="126" class="s-purple" stroke-width="2"/>
<rect x="80" y="145" width="120" height="36" rx="5" class="s-red f-red" stroke-width="2"/><text x="140" y="160" font-size="11" text-anchor="middle" class="t-red">Device A, ID 0101</text><text x="140" y="174" font-size="10" text-anchor="middle" class="t-red">drops bits 1, 0</text>
<rect x="250" y="145" width="120" height="36" rx="5" class="s-green f-green" stroke-width="2"/><text x="310" y="160" font-size="11" text-anchor="middle" class="t-green">Device B, ID 0110</text><text x="310" y="174" font-size="10" text-anchor="middle" class="t-green">wins</text>
<g font-size="11" text-anchor="middle">
<text x="140" y="31" class="t-mute">0</text><text x="140" y="61" class="t-red">1</text><text x="140" y="91" class="t-mute">0</text><text x="140" y="121" class="t-red">1 &#8594; 0</text>
<text x="310" y="31" class="t-mute">0</text><text x="310" y="61" class="t-green">1</text><text x="310" y="91" class="t-green">1</text><text x="310" y="121" class="t-mute">0</text>
<text x="410" y="22" class="t-mute">lines</text><text x="410" y="31" class="t-purple">0</text><text x="410" y="61" class="t-purple">1</text><text x="410" y="91" class="t-purple">1</text><text x="410" y="121" class="t-purple">1 &#8594; 0</text>
</g>
<line x1="140" y1="126" x2="140" y2="143" class="s-red" stroke-width="1.5"/><line x1="310" y1="126" x2="310" y2="143" class="s-green" stroke-width="1.5"/>
</svg>


<div class="wex"><p class="lab">Worked example 6</p>
<p class="q">Devices A (ID 5 = 0101) and B (ID 6 = 0110) request the bus at the same time with distributed arbitration. Who wins?</p>
<p class="sol">Solution</p>
<div class="steps">
<div class="st"><b>Drive.</b> Lines carry $0101 \lor 0110 = 0111$ (bitwise OR). <span class="tag purple">lines 0111</span></div>
<div class="st"><b>Bit 3, bit 2.</b> Bit 3: both 0. Bit 2: both 1. No difference.</div>
<div class="st"><b>Bit 1.</b> The line is 1 but A's bit is 0, so A disables its drivers for bits 1 and 0. <span class="tag red">A drops out</span></div>
<div class="st"><b>Settle.</b> Only B drives now: lines become 0110, which equals B's ID. <span class="tag green">B wins</span></div>
</div>
<p class="ans">Answer: B (ID 6) wins: the highest ID always wins.</p></div>

<div class="wex"><p class="lab">Worked example 7 (three devices; a driver switches back on)</p>
<p class="q">Devices with IDs 3 (0011), 10 (1010) and 7 (0111) compete. Show the line values until they settle.</p>
<p class="sol">Solution</p>
<ol><li>All drive: lines $= 0011 \lor 1010 \lor 0111 = 1111$.</li>
<li>Device 3 and device 7 see a 1 on ARB3 where their bit is 0: both disable all four drivers. Device 10 sees a 1 on ARB2 where its bit is 0: it disables bits 2, 1, 0 and drives only 1000. Lines $= 1000$.</li>
<li>Now device 10 sees no line that is 1 where its own bit is 0 (ARB2 is 0), so it enables bit 1 again: lines $= 1010$. Devices 3 and 7 still see ARB3 = 1 and stay off.</li>
<li>Lines are stable at 1010 = device 10's ID.</li></ol>
<p class="ans">Answer: lines 1111 → 1000 → 1010; device 10 wins. The comparison logic is combinational, so it settles by itself.</p></div>

<div class="tool"><p class="tt">Distributed arbitration simulator <span>4-bit IDs, open-collector ARB lines</span></p>
<div class="row"><label>Competing IDs (0 to 15, comma-separated) <input data-x="ids" type="text" value="3, 10, 7" size="16"></label><button class="btn p" data-x="run" type="button">Arbitrate</button></div>
<div class="out" data-x="out"></div></div>

<div class="tw"><table><tr><th class="l">Point</th><th class="l b">Centralised</th><th class="l g">Distributed</th></tr>
<tr><td class="l">Decision made by</td><td class="l b">One arbiter (processor or separate unit)</td><td class="l g">All requesting devices together</td></tr>
<tr><td class="l">Lines</td><td class="l b">BR, BG (daisy chain), BBSY</td><td class="l g">Start-Arbitration, ARB3 to ARB0, BBSY</td></tr>
<tr><td class="l">Priority</td><td class="l b">Position on the BG chain</td><td class="l g">Highest ID</td></tr>
<tr><td class="l">Reliability</td><td class="l y">Arbiter is a single point of failure</td><td class="l g">No single point of failure; easy to add devices</td></tr></table></div>

<div class="box tip"><p class="t">Exam tip</p>
<ul><li>Draw the DMA controller with all seven CPU-side signals (DS, RS, RD, WR, BR, BG, interrupt) and the two device-side signals; most of the marks are for the diagram and the order of BR then BG.</li>
<li>For distributed arbitration, write the line values in binary after every change, as in worked example 7.</li>
<li>State that DMA still needs the processor at the start and end of each block.</li></ul></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Saying DMA needs no processor at all. The processor initiates every block transfer and handles the final interrupt.</li>
<li>Mixing up the two modes: cycle stealing interleaves single cycles; burst holds the bus for the whole block.</li>
<li>Saying BG comes before BR. The controller requests (BR) and the CPU grants (BG).</li>
<li>In distributed arbitration, comparing IDs as numbers in your head without showing the line-by-line process. Show the wired-OR lines.</li>
<li>Thinking the lowest ID wins because "closest" wins in a daisy chain. In distributed arbitration the highest ID wins.</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">DMA controller registers</div><div class="bk">Address (+1), word count (&#8722;1, test zero), control/status (R/W, start, Done, IE, IRQ).</div></div>
<div class="flip"><div class="fr">BR and BG</div><div class="bk">BR: controller asks for the buses. BG: CPU grants them after floating its buses (high impedance).</div></div>
<div class="flip"><div class="fr">BG = 0 versus BG = 1</div><div class="bk">0: CPU reads/writes the controller's registers via DS, RS. 1: controller drives the buses.</div></div>
<div class="flip"><div class="fr">Cycle stealing</div><div class="bk">One bus cycle per word, interleaved with the processor.</div></div>
<div class="flip"><div class="fr">Burst mode</div><div class="bk">Whole block while the controller holds the bus; processor locked out.</div></div>
<div class="flip"><div class="fr">Centralised arbitration lines</div><div class="bk">BR (wired-OR), BG (daisy chain), BBSY.</div></div>
<div class="flip"><div class="fr">Distributed arbitration winner</div><div class="bk">Highest ID: devices drop lower bits on seeing a 1 where they have a 0.</div></div>
<div class="flip"><div class="fr">Interrupts per block with DMA</div><div class="bk">One, at the end (if IE = 1).</div></div>
</div>
`,
  quiz: [
    {q: 'Which register is NOT part of a typical DMA controller?', o: ['Starting address', 'Word count', 'Status and control', 'Program counter of the user program'], a: 3, w: 'The DMA controller holds address, count and status/control. The PC belongs to the processor.'},
    {q: 'In cycle stealing, the DMA controller', o: ['Holds the bus for the whole block', 'Takes occasional single bus cycles from the processor', 'Interrupts after every word', 'Uses no bus cycles'], a: 1, w: 'It steals one memory cycle at a time. Holding the bus for the block is burst mode; DMA interrupts once per block.'},
    {q: 'The DMA controller interrupts the processor', o: ['For every word', 'When the whole block is done (if enabled)', 'Never', 'Before every bus cycle'], a: 1, w: 'One interrupt per block, when Done is set and IE = 1. One per word is interrupt-driven I/O.'},
    {q: 'In distributed arbitration, devices with IDs 9 (1001) and 12 (1100) compete. Winner?', o: ['9', '12', 'Both', 'Neither'], a: 1, w: 'Lines show 1101; device 9 sees ARB2 = 1 where its bit is 0 and drops bits 2 to 0; lines become 1100: the highest ID wins.'},
    {q: 'BG in centralised arbitration is', o: ['A shared wired-OR line', 'Daisy-chained through the devices', 'Driven by the DMA device', 'Only for interrupts'], a: 1, w: 'Bus grant passes from device to device. BR is the wired-OR line; the arbiter drives BG1.'},
    {q: 'Why do DMA devices usually get higher bus priority than the processor?', o: ['They are faster', 'Their data would be lost if they had to wait', 'They hold the PC', 'They run the OS'], a: 1, w: 'Devices have real-time constraints (a disk keeps spinning); the processor can simply wait a cycle.'},
    {q: 'When the CPU grants the bus, its address and data lines are', o: ['Driven to 0', 'Driven to 1', 'Put in the high-impedance state', 'Connected to the device'], a: 2, w: 'High impedance lets the DMA controller drive the lines without a conflict.'},
    {q: 'With BG = 0, the DS and RS inputs of the DMA controller are used to', o: ['Request the bus', 'Let the CPU read or write the controller registers', 'Acknowledge the device', 'Signal the end of the block'], a: 1, w: 'DS selects the controller and RS selects one of its registers while the CPU owns the bus. BR requests the bus; DMA acknowledge goes to the device.'},
    {q: 'A DMA transfer of 200 words starts at address 1000. After 150 words, the address and count registers hold', o: ['1150 and 50', '1150 and 150', '1149 and 50', '1200 and 0'], a: 0, w: 'Address 1000 + 150 = 1150; count 200 - 150 = 50.'},
    {q: 'A device moves 8 MB/s in 4-byte words by cycle stealing, 25 ns per stolen cycle. Fraction of bus time:', o: ['2%', '5%', '10%', '20%'], a: 1, w: String.raw`$2\times10^6$ words/s $\times 25$ ns $= 0.05$ s per second = 5%.`},
    {q: 'In centralised arbitration, a granted device must wait for which line before taking the bus?', o: ['BR to go active', 'BBSY to become inactive', 'BG to go inactive', 'Start-Arbitration'], a: 1, w: 'BBSY inactive means the current master has finished its cycle. Start-Arbitration belongs to distributed arbitration.'},
    {q: 'Lines ARB3..ARB0 in distributed arbitration are', o: ['Driven by tri-state buffers from the processor', 'Open-collector, so each carries the OR of what the devices drive', 'Daisy-chained', 'One per device'], a: 1, w: 'Open-collector drivers give a wired OR, which is what lets devices see each other\'s IDs.'},
    {q: 'Which advantage belongs to distributed arbitration?', o: ['Fewest lines', 'No single point of failure', 'Lowest ID always wins', 'No need for unique IDs'], a: 1, w: 'There is no central arbiter to fail. It needs unique IDs and the highest wins.'},
    {q: 'Burst mode is preferred for', o: ['A keyboard', 'A fast disk with a sector buffer', 'A mouse', 'A slow printer'], a: 1, w: 'A buffered fast device can deliver a whole block at bus speed. Slow devices use cycle stealing or interrupts.'}
  ],
  exam: [
    {q: 'With a neat block diagram, explain the DMA controller and the sequence of a DMA transfer, including the BR and BG signals. Compare burst transfer and cycle stealing.', m: 10, ans: String.raw`<p>Diagram: CPU and memory on address/data/control buses; DMA controller with address register, word count register and control register; lines DS, RS, RD, WR, BR, BG, interrupt to the CPU; DMA request and DMA acknowledge to the I/O device.</p>
<p>BR: controller asks the CPU for the buses; CPU puts its bus lines in high impedance and raises BG. BG = 0: CPU reads/writes the controller's registers; BG = 1: controller drives the buses.</p>
<p>Sequence: CPU initialises (start address, word count, read/write, start); device raises DMA request; controller raises BR; CPU grants BG; controller places address on the bus and raises DMA acknowledge; device transfers a word; address + 1, count &#8722; 1; repeat until count = 0; controller drops BR and interrupts the CPU.</p>
<p>Burst: a whole block in one continuous burst while the controller is bus master (fast disks). Cycle stealing: one word at a time, returning the bus to the CPU after each; the CPU is delayed one memory cycle per word.</p>
<p>Marks: diagram 3, registers 2, sequence 3, modes 2.</p>`},
    {q: 'What is DMA? Explain the registers of a DMA controller, the sequence of a DMA transfer, and the difference between cycle stealing and burst mode. Draw a system using DMA controllers.', m: 10, ans: String.raw`<p><b>Definition (1).</b> Transfer of blocks between an I/O device and main memory without continuous processor involvement.</p>
<p><b>Registers (2).</b> Starting address, word count, status/control (R/W, Done, IE, IRQ).</p>
<p><b>Sequence (3).</b> OS sets up registers and starts; program may be suspended; controller transfers words, incrementing the address and decrementing the count; on count = 0 sets Done and raises an interrupt if IE; ISR resumes the program.</p>
<p><b>Modes (2).</b> Cycle stealing interleaves single cycles with the processor; burst mode holds the bus for the whole block.</p>
<p><b>Diagram (2).</b> Processor and main memory on the system bus; a disk/DMA controller with two disks; a network interface with DMA; a bridge to printer/keyboard.</p>`},
    {q: 'Explain centralised and distributed bus arbitration with diagrams. In distributed arbitration, show how devices with IDs 5 and 6 resolve the contention.', m: 10, ans: String.raw`<p><b>Centralised (4).</b> Arbiter in processor; BR (wired-OR), BG daisy-chained (BG1, BG2, ...), BBSY; sequence: BR, BG, wait for BBSY inactive, assert BBSY, transfer, release. Priority by position. Draw the timing of BR, BG1, BG2, BBSY.</p>
<p><b>Distributed (4).</b> Start-Arbitration line; 4 open-collector ARB lines; each device drives its ID; compare from MSB; drop lower bits on mismatch; winner has highest ID. Advantages: no single point of failure, easy to add devices.</p>
<p><b>Example (2).</b> Lines 0111; device 5 sees ARB1 = 1 where its bit is 0 and drops bits 1 and 0; lines 0110; device 6 wins.</p>`},
    {q: 'A disk transfers data at 4 MB/s in 4-byte words. (a) With cycle stealing, each bus cycle is 25 ns. What fraction of bus cycles does the disk use? (b) If instead every word caused an interrupt costing 1 microsecond, what fraction of processor time would be used?', m: 5, ans: String.raw`<p>Words/s $= 4\times10^6/4 = 10^6$.</p>
<p>(a) $10^6\times25$ ns $= 0.025$ s per second = 2.5% of bus time.</p>
<p>(b) $10^6\times1\,\mu s = 1$ s per second = 100%: the processor could do nothing else (in practice it could not keep up). DMA is essential for such devices.</p>`},
    {q: 'A DMA controller is set to transfer 512 words into memory starting at address 2000 (word-addressed). (a) Give the address and word count registers after 300 words. (b) In burst mode at 40 ns per word, how long is the processor off the bus? (c) What ends the transfer?', m: 5, ans: String.raw`<p>(a) Address $= 2000 + 300 = 2300$; count $= 512 - 300 = 212$.</p>
<p>(b) $512\times40$ ns $= 20\,480$ ns $= 20.48\,\mu s$.</p>
<p>(c) The word count reaching zero: the controller removes BR, the CPU removes BG and takes the buses back, and the controller interrupts the CPU (Done set, IRQ if IE = 1).</p>`},
    {q: 'Devices with IDs 3, 10 and 7 request the bus with distributed arbitration. Show the values on ARB3 to ARB0 at each stage and find the winner. Why must IDs be unique?', m: 5, ans: String.raw`<p>All drive: $0011 \lor 1010 \lor 0111 = 1111$.</p>
<p>Devices 3 and 7 see ARB3 = 1 with their bit 0: they disable all their drivers. Device 10 sees ARB2 = 1 with its bit 0: it disables bits 2 to 0. Lines $= 1000$.</p>
<p>Now ARB2 = 0, so device 10 has no mismatch and re-enables bit 1: lines $= 1010$, stable. Device 10 wins.</p>
<p>IDs must be unique so that exactly one device sees its own ID on the lines; two equal IDs would both believe they had won.</p>`},
    {q: 'A 500 MHz processor reads a disk at 2 MB/s. Compare the processor time used by (a) interrupt-driven I/O with one interrupt per 4-byte word at 400 cycles, and (b) DMA with 8 KB blocks costing 1000 set-up cycles and a 500-cycle completion interrupt per block.', m: 5, ans: String.raw`<p>(a) $5\times10^5$ interrupts/s $\times400 = 2\times10^8$ cycles/s $= 40\%$.</p>
<p>(b) $2\times10^6/8192 \approx 244.1$ blocks/s $\times1500 \approx 3.66\times10^5$ cycles/s $\approx 0.073\%$.</p>
<p>DMA reduces the processor overhead by a factor of about 550, at the cost of a DMA controller and some stolen memory cycles.</p>`},
    {q: 'Compare programmed I/O, interrupt-driven I/O and DMA.', m: 5, ans: String.raw`<div class="tw"><table><tr><th class="l">Point</th><th class="l">Programmed I/O</th><th class="l">Interrupt-driven</th><th class="l">DMA</th></tr>
<tr><td class="l">Who moves each word</td><td class="l">Processor</td><td class="l">Processor (in ISR)</td><td class="l">DMA controller</td></tr>
<tr><td class="l">Processor waits?</td><td class="l">Busy-waits</td><td class="l">No, free between words</td><td class="l">No, free during the block</td></tr>
<tr><td class="l">Interrupts</td><td class="l">None</td><td class="l">One per word</td><td class="l">One per block</td></tr>
<tr><td class="l">Hardware</td><td class="l">Least</td><td class="l">Interrupt logic</td><td class="l">DMA controller</td></tr>
<tr><td class="l">Suits</td><td class="l">Slow, simple</td><td class="l">Character devices</td><td class="l">Disks, networks</td></tr></table></div>`}
  ],
  init: function (root) {
    var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
    function b4(x) { var s = x.toString(2); while (s.length < 4) s = '0' + s; return s; }
    function drives(id, lines) {
      var v = 0;
      for (var k = 0; k < 4; k++) {
        if (!((id >> k) & 1)) continue;
        var off = false;
        for (var j = k + 1; j < 4; j++) if (((lines >> j) & 1) && !((id >> j) & 1)) off = true;
        if (!off) v |= 1 << k;
      }
      return v;
    }
    q('run').addEventListener('click', function () {
      var parts = q('ids').value.split(',').map(function (s) { return s.trim(); }).filter(function (s) { return s !== ''; });
      var ids = [], bad = false;
      parts.forEach(function (s) { var n = Number(s); if (!/^\d+$/.test(s) || n < 1 || n > 15) bad = true; else ids.push(n); });
      if (bad || ids.length < 1 || ids.length > 8) { q('out').textContent = 'Type 1 to 8 IDs between 1 and 15, separated by commas.'; return; }
      var seen = {};
      for (var u = 0; u < ids.length; u++) { if (seen[ids[u]]) { q('out').textContent = 'IDs must be unique: ' + ids[u] + ' appears twice, so two devices would both think they had won.'; return; } seen[ids[u]] = 1; }
      var drv = ids.slice(), h = '<div class="tw"><table><tr><th class="l">Round</th>' + ids.map(function (x) { return '<th>ID ' + x + ' (' + b4(x) + ') drives</th>'; }).join('') + '<th>ARB3..ARB0</th></tr>';
      var lines = 0;
      for (var r = 0; r < 10; r++) {
        lines = 0; drv.forEach(function (d) { lines |= d; });
        h += '<tr><td class="l">' + (r + 1) + '</td>' + drv.map(function (d, i) { return '<td class="' + (d === ids[i] ? 'g' : d === 0 ? 'r' : 'y') + '">' + b4(d) + '</td>'; }).join('') + '<td class="p">' + b4(lines) + '</td></tr>';
        var nd = ids.map(function (x) { return drives(x, lines); });
        if (nd.every(function (v, i) { return v === drv[i]; })) break;
        drv = nd;
      }
      h += '</table></div>';
      var win = ids.indexOf(lines);
      h += '<p>Lines settle at ' + b4(lines) + (win >= 0 ? ': device with ID ' + ids[win] + ' sees its own ID and becomes bus master.' : '.') + ' Green = drives all its 1 bits, amber = some drivers off, red = all off.</p>';
      q('out').innerHTML = h;
    });
    q('run').click();
  }
});

