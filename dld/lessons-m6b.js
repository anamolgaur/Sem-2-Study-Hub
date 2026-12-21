(function () {
var Q = [
 {q: 'Q1 (Module 1). (a) Convert (27.625)₁₀ to binary, octal and hexadecimal. (4) (b) Find the 2\'s complement of 10011100 and state the signed decimal value of 10011100. (2) (c) Convert the binary number 1011 to Gray code and the Gray code 1110 to binary. (4)', m: 10, ans: String.raw`
<p><b>(a)</b> 27 = 11011; 0.625 × 2 = 1.25 → 1, 0.25 × 2 = 0.5 → 0, 0.5 × 2 = 1.0 → 1. So $(27.625)_{10} = (11011.101)_2 = (33.5)_8 = (1B.A)_{16}$ (group 011 011 . 101 and 0001 1011 . 1010).</p>
<p><b>(b)</b> 1's complement 01100011, add 1: <b>01100100</b> (= 100). So 10011100 is <b>−100</b> as an 8-bit signed number (unsigned it is 156).</p>
<p><b>(c)</b> Binary → Gray: keep the MSB, then XOR neighbours: 1, 1⊕0 = 1, 0⊕1 = 1, 1⊕1 = 0 → <b>1110</b>. Gray → binary: keep MSB, then XOR with the previous binary bit: 1, 1⊕1 = 0, 0⊕1 = 1, 1⊕0 = 1 → <b>1011</b> ✓ (round trip).</p>`},
 {q: 'Q2 (Module 1). Simplify F(A, B, C, D) = Σm(0, 1, 2, 5, 8, 9, 10) with a K-map. Give the minimal SOP and implement it using NAND gates only. (10)', m: 10, ans: String.raw`
<div class="tw"><table><tr><th>AB \ CD</th><th>00</th><th>01</th><th>11</th><th>10</th></tr>
<tr><th>00</th><td>1</td><td>1</td><td>0</td><td>1</td></tr><tr><th>01</th><td>0</td><td>1</td><td>0</td><td>0</td></tr>
<tr><th>11</th><td>0</td><td>0</td><td>0</td><td>0</td></tr><tr><th>10</th><td>1</td><td>1</td><td>0</td><td>1</td></tr></table></div>
<ul><li>Quad (0, 1, 8, 9): $\bar B\bar C$</li><li>Quad of the four corners (0, 2, 8, 10): $\bar B\bar D$</li><li>Pair (1, 5): $\bar A\bar C D$</li></ul>
<p><b>$F = \bar B\bar C + \bar B\bar D + \bar A\bar C D$</b> (checked by a minimiser program). All three are essential prime implicants.</p>
<p><b>NAND only:</b> $F = \overline{\overline{\bar B\bar C}\cdot\overline{\bar B\bar D}\cdot\overline{\bar A\bar C D}}$: three first-level NANDs (2-, 2- and 3-input) feeding one 3-input NAND; plus NAND inverters for $\bar A, \bar B, \bar C, \bar D$ if complements are not available.</p>`},
 {q: 'Q3 (Module 1). Design a full adder: truth table, K-maps for S and Cout, and the circuit. Then show how to build a 4-bit adder-subtractor from full adders and XOR gates. (10)', m: 10, ans: String.raw`
<div class="tw"><table><tr><th>A</th><th>B</th><th>Cin</th><th>S</th><th>Cout</th></tr>
<tr><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr><tr><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td></tr><tr><td>0</td><td>1</td><td>0</td><td>1</td><td>0</td></tr><tr><td>0</td><td>1</td><td>1</td><td>0</td><td>1</td></tr>
<tr><td>1</td><td>0</td><td>0</td><td>1</td><td>0</td></tr><tr><td>1</td><td>0</td><td>1</td><td>0</td><td>1</td></tr><tr><td>1</td><td>1</td><td>0</td><td>0</td><td>1</td></tr><tr><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td></tr></table></div>
<p>$S = A \oplus B \oplus C_{in}$ (checkerboard K-map, no grouping). $C_{out} = AB + AC_{in} + BC_{in}$ (three pairs).</p>
<p><b>Adder-subtractor:</b> chain four full adders; feed each $B_i$ through an XOR with control M; connect M to $C_0$. M = 0: $A + B$. M = 1: $A + \bar B + 1 = A - B$. Overflow $V = C_4 \oplus C_3$.</p>`},
 {q: 'Q4 (Module 2). (a) Give the characteristic and excitation tables of the JK flip-flop and explain the race-around condition. (5) (b) Design a 3-bit synchronous up counter using T flip-flops. (5)', m: 10, ans: String.raw`
<p><b>(a)</b> $Q^+ = J\bar Q + \bar K Q$. JK = 00 hold, 01 reset, 10 set, 11 toggle. Excitation: 0→0: 0X, 0→1: 1X, 1→0: X1, 1→1: X0. <b>Race-around:</b> with J = K = 1 and a level-triggered clock held high longer than the propagation delay, the output toggles repeatedly; fix with a master-slave or edge-triggered flip-flop.</p>
<p><b>(b)</b> A bit toggles when every lower bit is 1: <b>$T_0 = 1$, $T_1 = Q_0$, $T_2 = Q_1Q_0$</b>. Counts 000 → 001 → … → 111 → 000. Draw three T flip-flops on a common clock with an AND gate for $T_2$.</p>`},
 {q: 'Q5 (Module 2). Design a Mealy sequence detector for 101 (overlapping): state diagram, state table and circuit with D flip-flops. (10)', m: 10, ans: String.raw`
<p>States: S0 (nothing), S1 (seen 1), S2 (seen 10).</p>
<div class="tw"><table><tr><th>Present</th><th>x = 0: next / z</th><th>x = 1: next / z</th></tr>
<tr><td>S0 (00)</td><td>S0 / 0</td><td>S1 / 0</td></tr><tr><td>S1 (01)</td><td>S2 / 0</td><td>S1 / 0</td></tr><tr><td>S2 (10)</td><td>S0 / 0</td><td>S1 / <b>1</b></td></tr></table></div>
<p>Overlap: after 101 the last 1 starts a new match, so S2 on 1 goes to S1. With $Q_1Q_0$ coding (11 unused, don't care): <b>$D_1 = Q_0\bar x$</b>, <b>$D_0 = x$</b>, <b>$z = Q_1 x$</b>. Input 0101101 gives z = 0001001.</p>`},
 {q: 'Q6 (Module 3). (a) A program has 500 million instructions, average CPI 2, on a 2 GHz clock. Find the execution time and MIPS. (4) (b) Explain any four addressing modes with an example instruction each. (6)', m: 10, ans: String.raw`
<p><b>(a)</b> $T = \dfrac{N \times S}{R} = \dfrac{5 \times 10^8 \times 2}{2 \times 10^9} = \mathbf{0.5\ s}$. MIPS $= \dfrac{R}{CPI \times 10^6} = \dfrac{2 \times 10^9}{2 \times 10^6} = \mathbf{1000}$.</p>
<p><b>(b)</b> Immediate: <code>Add R1, #5</code> (operand in instruction). Register: <code>Add R1, R2</code>. Absolute (direct): <code>Load R1, LOC</code>. Indirect: <code>Load R1, (R2)</code>, EA = [R2]. Index: <code>Load R1, 20(R2)</code>, EA = 20 + [R2]. Autoincrement: <code>(R2)+</code>, use then add the operand size.</p>`},
 {q: 'Q7 (Module 4). Multiply (+5) × (−3) with Booth\'s algorithm using 4-bit registers. Show A, Q, Q₋₁ after every step. (10)', m: 10, ans: String.raw`
<p>M = 0101, −M = 1011, Q = 1101 (−3). Start A = 0000, Q₋₁ = 0.</p>
<div class="tw"><table><tr><th>Step</th><th>Q₀Q₋₁</th><th class="l">Operation</th><th>A</th><th>Q</th><th>Q₋₁</th></tr>
<tr><td>0</td><td></td><td class="l">initial</td><td>0000</td><td>1101</td><td>0</td></tr>
<tr><td>1</td><td>10</td><td class="l">A = A − M = 1011; shift</td><td>1101</td><td>1110</td><td>1</td></tr>
<tr><td>2</td><td>01</td><td class="l">A = A + M = 0010; shift</td><td>0001</td><td>0111</td><td>0</td></tr>
<tr><td>3</td><td>10</td><td class="l">A = A − M = 1100; shift</td><td>1110</td><td>0011</td><td>1</td></tr>
<tr><td>4</td><td>11</td><td class="l">no operation; shift</td><td>1111</td><td>0001</td><td>1</td></tr></table></div>
<p>Result AQ = <b>1111 0001 = −15</b> ✓ (simulated by program). Shifts are arithmetic: A's sign bit is copied.</p>`},
 {q: 'Q8 (Module 4). Represent −12.375 in IEEE-754 single precision and give the hexadecimal word. Explain how DMA transfers a block, and compare it with interrupt-driven I/O. (10)', m: 10, ans: String.raw`
<p>12.375 = 1100.011₂ = 1.100011 × 2³. Sign 1, exponent 3 + 127 = 130 = 10000010, mantissa 1000 1100 0000 …</p>
<p><b>1 10000010 10001100000000000000000 = C1460000₁₆</b> (checked by program).</p>
<p><b>DMA:</b> the CPU loads the DMA controller with the start address, word count and direction, then continues; the controller takes the bus (cycle stealing or burst mode), moves each word between device and memory, and interrupts the CPU once at the end. Interrupt-driven I/O interrupts the CPU for every word, so DMA suits fast block devices (disks, network).</p>`},
 {q: 'Q9 (Module 5). A 64 KB cache with 16-byte blocks serves 32-bit addresses. Give the tag, index and offset fields for (a) direct mapping (b) 4-way set-associative (c) fully associative. Find the average memory access time if hit time is 2 ns, miss rate 5 % and miss penalty 100 ns. (10)', m: 10, ans: String.raw`
<p>Offset: 16 B → 4 bits. Lines: 64 KB / 16 B = 4096.</p>
<div class="tw"><table><tr><th>Mapping</th><th>Tag</th><th>Index (set)</th><th>Offset</th></tr>
<tr><td>Direct (4096 lines)</td><td>16</td><td>12</td><td>4</td></tr><tr><td>4-way (1024 sets)</td><td>18</td><td>10</td><td>4</td></tr><tr><td>Fully associative</td><td>28</td><td>0</td><td>4</td></tr></table></div>
<p>AMAT = hit time + miss rate × miss penalty = 2 + 0.05 × 100 = <b>7 ns</b>.</p>`},
 {q: 'Q10 (Module 5). A 5-stage pipeline has 20 ns stages. Find the time for 100 instructions with and without pipelining and the speedup. Explain data, control and structural hazards with one remedy each. (10)', m: 10, ans: String.raw`
<p>Pipelined: $(k + n - 1)\tau = (5 + 100 - 1) \times 20 = 104 \times 20 = \mathbf{2080\ ns}$. Non-pipelined: $n k \tau = 100 \times 5 \times 20 = \mathbf{10000\ ns}$. Speedup $= 10000 / 2080 = \mathbf{4.81}$ (tends to 5 as n grows).</p>
<p><b>Data hazard</b> (an operand is not ready, e.g. Add after Load): forwarding or a stall. <b>Control hazard</b> (branch target unknown): branch prediction or delayed branch. <b>Structural hazard</b> (two stages need one unit, e.g. one memory port): separate instruction and data caches.</p>`}
];
COURSE.lessons.push({
  id: 'm6-5',
  mod: 6,
  title: 'Mock FAT (100 marks): all five modules with model answers',
  min: 180,
  hy: true,
  html: String.raw`
<p class="lead">A full 100-mark, 3-hour paper with two questions per module, modelled on your CAT-1 B1 paper's style (design, trace and numerical). No DLD FAT paper was in your uploads, so this is a prediction. Every number was checked by program (K-map minimiser, Booth simulator, IEEE-754 packing).</p>
<div class="tool" data-mock><p class="tt">Exam timer and self-marking sheet <span>180 minutes, 100 marks</span></p>
<div class="row"><output class="out" data-x="clock">180:00</output><button class="btn p" data-x="start">Start</button><button class="btn" data-x="pause">Pause</button><button class="btn" data-x="reset">Reset</button></div>
<div class="row" data-x="marks"></div><div class="out" data-x="tot">Mark each answer against the model answer and the total updates.</div></div>
<h2>Question paper</h2>
<div class="box"><p class="t">Mock FAT: BAITE101 Digital Logic Design and Computer Organization</p><p><b>Duration:</b> 3 hours &nbsp; <b>Maximum marks:</b> 100 &nbsp; Answer ALL questions.</p></div>
<ol class="paper">` + Q.map(function (x) { return '<li>' + x.q.replace(/^Q\d+ /, '') + '</li>'; }).join('') + `</ol>
`,
  quiz: [
    {q: '(27.625)₁₀ in hexadecimal is', o: ['1B.A', '1B.5', '33.5', '1A.B'], a: 0, w: '11011.101 → 0001 1011 . 1010.'},
    {q: 'Booth: the pair Q₀Q₋₁ = 10 means', o: ['A = A + M', 'A = A − M', 'No operation', 'Shift left'], a: 1, w: 'Start of a run of 1s: subtract.'},
    {q: 'IEEE-754 single precision hex for −12.375', o: ['C1460000', '41460000', 'C1C60000', 'C1450000'], a: 0, w: 'Sign 1, exponent 130, mantissa 100011.'},
    {q: 'Average memory access time with 2 ns hit, 5 % misses, 100 ns penalty', o: ['5 ns', '7 ns', '102 ns', '2.5 ns'], a: 1, w: '2 + 0.05 × 100.'},
    {q: '5-stage pipeline, 100 instructions: number of cycles', o: ['500', '105', '104', '100'], a: 2, w: 'k + n − 1.'}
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
    q('marks').addEventListener('input', function () { var s = 0; q('marks').querySelectorAll('input').forEach(function (x) { s += Math.min(10, +x.value || 0); }); q('tot').innerHTML = 'Total: <b>' + s + ' / 100</b>'; });
    show();
  }
});
})();
