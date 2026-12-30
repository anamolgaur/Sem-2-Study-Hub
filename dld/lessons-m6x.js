/* DLD Module 6: IIT and BITS-style challenge set (original questions in their style, linked to the hub lessons) */
COURSE.lessons.push({
  id: 'm6-10',
  mod: 6,
  title: "IIT and BITS-style challenge set: minimisation, state machines, caches and pipelines",
  min: 75,
  hy: true,
  html: String.raw`
<p class="lead">Questions written in the style of IIT Bombay's CS230 (Digital Logic Design and Computer Architecture) and IIT Madras's CS2300 (Foundations of Computer Systems Design). These courses join digital logic and computer organisation the same way your course does, and they like questions where a small detail changes the answer: overflow, lock-out states, cache conflicts. Every answer was checked by running code.</p>
<div class="box tip"><p class="t">Where these questions come from</p><ul><li><b>IIT Bombay, CS230 Digital Logic Design and Computer Architecture</b>: Number systems, switching algebra, logic minimisation, combinational and sequential circuits, instruction sets, datapath, caches, DRAM and virtual memory, with quizzes, a mid-semester and an end-semester exam.</li><li><b>IIT Madras, CS2300 Foundations of Computer Systems Design</b>: Number representation, Boolean algebra, Karnaugh maps and the Quine-McCluskey tabular method, then processor and memory design.</li></ul><p>The questions are written fresh in the style of those courses, not copied from their papers. Each one is tied to the lesson in this hub that teaches it, and the answers use the same methods and notation as your own course.</p></div>
<h2>How this fits your course</h2><p>Each question below starts with a link to the lesson it builds on. If a question feels hard, open that lesson first, then come back.</p><div class="tw"><table><tr><th class="l">Your module</th><th class="l">Lessons these questions use</th></tr><tr><td class="l">1. Combinational circuits</td><td class="l"><a href="#m1-2">1.2 Binary arithmetic, complements, signed numbers and codes</a>, <a href="#m1-6">1.6 Karnaugh maps: 2, 3 and 4 variables, prime and essential prime implicants</a>, <a href="#m1-7">1.7 K-maps for POS, don't-care conditions and word problems</a>, <a href="#m1-11">1.11 Multiplexers and demultiplexers, and implementing functions with a MUX</a></td></tr><tr><td class="l">2. Sequential circuits</td><td class="l"><a href="#m2-6">2.6 Analysis of clocked sequential circuits; Mealy and Moore</a>, <a href="#m2-7">2.7 Design procedure with D, JK and T flip-flops</a></td></tr><tr><td class="l">3. Computer organization</td><td class="l"><a href="#m3-2">3.2 Performance: T = N x S / R, CPI, MIPS and SPEC</a></td></tr><tr><td class="l">4. Arithmetic and I/O</td><td class="l"><a href="#m4-1">4.1 Signed numbers, addition, subtraction and overflow</a>, <a href="#m4-5">4.5 IEEE-754 floating point and floating-point addition</a></td></tr><tr><td class="l">5. Memory and pipelining</td><td class="l"><a href="#m5-2">5.2 Cache memory: hits, misses, access time and replacement</a>, <a href="#m5-3">5.3 Cache mapping: direct, associative and set-associative</a>, <a href="#m5-6">5.6 Pipelining: basic concepts and performance</a></td></tr></table></div>
<div class="box warn"><p class="t">What IIT and BITS ask that your course touches only lightly</p><ul><li><b>Quine-McCluskey and cyclic functions.</b> IIT Madras teaches the tabular method. Some functions (cyclic ones) have no essential prime implicants at all, so you must choose a cover by trying options.</li><li><b>Lock-out states.</b> A counter that skips some states may get stuck if it starts in an unused one. IIT papers ask you to check every unused state.</li><li><b>Amdahl's law.</b> Speeding up one part of a program only helps in proportion to how much time that part takes. It is behind most "which upgrade is better?" questions.</li><li><b>Pipelines with unequal stages.</b> The clock is set by the slowest stage plus the latch delay, so the real speedup is less than the number of stages.</li></ul></div>
<h2>Module 1: Combinational circuits</h2>
<div class="box exam"><p class="t">Q1. A K-map with a neat answer (4 marks) <span class="tag">IIT quiz style</span></p><p>Minimise $F(A, B, C, D) = \sum m(0, 2, 5, 7, 8, 10, 13, 15)$ and implement it with the fewest gates.</p><p><small>Learn it first: <a href="#m1-6">1.6 Karnaugh maps: 2, 3 and 4 variables, prime and essential prime implicants</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li>Minterms 0, 2, 8, 10 are the four corners of the 4-variable K-map: B = 0 and D = 0. One group of four: $B'D'$.</li><li>Minterms 5, 7, 13, 15 are the middle square: B = 1 and D = 1. One group: $BD$.</li><li>$F = B'D' + BD$.</li><li>That is the XNOR of B and D: $F = \overline{B \oplus D}$, one gate. A and C do not matter at all.</li></ol><p class="ans">Answer: $F = B'D' + BD = B \odot D$ (one XNOR gate).</p></div></div></div>
<div class="box exam"><p class="t">Q2. A cyclic function: no essential prime implicants (6 marks) <span class="tag">IIT Madras CS2300 style</span></p><p>For $F(A, B, C) = \sum m(0, 1, 2, 5, 6, 7)$, list all prime implicants, find the essential ones, and give every minimal sum of products.</p><p><small>Learn it first: <a href="#m1-6">1.6 Karnaugh maps: 2, 3 and 4 variables, prime and essential prime implicants</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li>Pairs of adjacent minterms (each pair is a prime implicant; no group of four exists):</li><li>(0, 1) = $A'B'$, (0, 2) = $A'C'$, (1, 5) = $B'C$, (2, 6) = $BC'$, (5, 7) = $AC$, (6, 7) = $AB$.</li><li>Every minterm is covered by exactly two prime implicants, so none is essential.</li><li>Six minterms need at least three pairs. Try $A'B'$ (0, 1): then 2 needs $BC'$ (2, 6), and 5, 7 need $AC$. This covers all six.</li><li>The other choice, starting with $A'C'$ (0, 2), forces $B'C$ (1, 5) and $AB$ (6, 7).</li></ol><p class="ans">Answer: Six prime implicants, none essential. Two minimal covers: $A'B' + BC' + AC$ and $A'C' + B'C + AB$.</p></div></div></div>
<div class="box exam"><p class="t">Q3. Don't-cares: SOP and POS can differ (5 marks) <span class="tag">IIT quiz style</span></p><p>$F(A, B, C, D) = \sum m(1, 3, 7, 11, 15) + d(0, 2, 5)$. Find the minimal SOP and the minimal POS.</p><p><small>Learn it first: <a href="#m1-7">1.7 K-maps for POS, don't-care conditions and word problems</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li>SOP: 3, 7, 11, 15 form a group of four with C = 1 and D = 1: $CD$.</li><li>Minterm 1 is left. Group it with 0, 2, 3 (using the don't-cares 0 and 2) into $A'B'$.</li><li>Minimal SOP: $F = CD + A'B'$.</li><li>POS: group the zeros. They are 4, 6, 8, 9, 10, 12, 13, 14.</li><li>Taking the don't-cares 0 and 2 as 0s, the whole D = 0 half of the map is one group of eight: the factor $(D)$.</li><li>Zeros 9 and 13 are left. With 8 and 12 they form the group A = 1, C = 0: the factor $(A' + C)$.</li><li>Minimal POS: $F = D(A' + C) = A'D + CD$. It treats don't-care 5 as a 1 and 0, 2 as 0s, the opposite of the SOP, so the two expressions differ only on don't-cares.</li></ol><p class="ans">Answer: SOP: $CD + A'B'$. POS: $D(A' + C)$. The two treat the don't-cares differently, and both are correct.</p></div></div></div>
<div class="box exam"><p class="t">Q4. A function from a 4-to-1 multiplexer (4 marks) <span class="tag">IIT quiz style</span></p><p>Implement $F(A, B, C) = \sum m(1, 2, 6, 7)$ with one 4-to-1 MUX, using A and B as the select lines.</p><p><small>Learn it first: <a href="#m1-11">1.11 Multiplexers and demultiplexers, and implementing functions with a MUX</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li>Split the truth table by AB. For each pair, write F as a function of C.</li><li>AB = 00: minterms 0, 1 → F is 0 then 1, so F = C. Input $I_0 = C$.</li><li>AB = 01: minterms 2, 3 → F is 1 then 0, so $I_1 = C'$.</li><li>AB = 10: minterms 4, 5 → both 0, so $I_2 = 0$.</li><li>AB = 11: minterms 6, 7 → both 1, so $I_3 = 1$.</li></ol><p class="ans">Answer: $I_0 = C$, $I_1 = C'$, $I_2 = 0$, $I_3 = 1$.</p></div></div></div>
<h2>Module 2: Sequential circuits</h2>
<div class="box exam"><p class="t">Q5. Analyse a counter and find a lock-out state (6 marks) <span class="tag">IIT Bombay CS230 quiz</span></p><p>Two D flip-flops A and B have $D_A = A \oplus B$ and $D_B = A'$. Starting from AB = 00, find the state sequence. What happens if the circuit powers up in AB = 10?</p><p><small>Learn it first: <a href="#m2-6">2.6 Analysis of clocked sequential circuits; Mealy and Moore</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li>Next state = (A ⊕ B, A').</li><li>00 → (0, 1) = 01.</li><li>01 → (1, 1) = 11.</li><li>11 → (0, 0) = 00. So the counter cycles 00 → 01 → 11 → 00: a MOD-3 counter.</li><li>10 → (1 ⊕ 0, 1') = (1, 0) = 10. It goes to itself.</li><li>If the circuit starts in 10 it stays there forever: a lock-out state. The design is not self-correcting.</li></ol><p class="ans">Answer: 00 → 01 → 11 → 00; state 10 locks up. Fix it by choosing the next state of 10 to be one of the used states.</p></div></div></div>
<h2>Module 3: Computer organization</h2>
<div class="box exam"><p class="t">Q6. CPI, execution time and Amdahl's law (6 marks) <span class="tag">IIT Bombay CS230 style</span></p><p>A program runs $10^9$ instructions on a 2 GHz processor: 50% ALU (1 cycle), 30% loads (3 cycles), 20% branches (2 cycles). (a) Find the average CPI, the run time and the MIPS rating. (b) A new cache makes loads take 1 cycle. Find the speedup.</p><p><small>Learn it first: <a href="#m3-2">3.2 Performance: T = N x S / R, CPI, MIPS and SPEC</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li>(a) CPI $= 0.5(1) + 0.3(3) + 0.2(2) = 0.5 + 0.9 + 0.4 = 1.8$.</li><li>Time $= \dfrac{N \times CPI}{R} = \dfrac{10^9 \times 1.8}{2 \times 10^9} = 0.9$ s.</li><li>MIPS $= \dfrac{R}{CPI \times 10^6} = \dfrac{2000}{1.8} \approx 1111$.</li><li>(b) New CPI $= 0.5 + 0.3(1) + 0.4 = 1.2$.</li><li>Speedup $= 1.8 / 1.2 = 1.5$.</li><li>Amdahl view: loads used $0.9/1.8 = 50\%$ of the time and got 3× faster, so speedup $= \dfrac{1}{0.5 + 0.5/3} = 1.5$. Even infinitely fast loads would only give 2×.</li></ol><p class="ans">Answer: (a) CPI 1.8, 0.9 s, about 1111 MIPS. (b) Speedup 1.5.</p></div></div></div>
<h2>Module 4: Arithmetic and I/O</h2>
<div class="box exam"><p class="t">Q7. Two's complement and overflow (4 marks) <span class="tag">IIT Bombay CS230 quiz</span></p><p>(a) Write −37 as an 8-bit two's complement number. (b) Add the 8-bit signed numbers 0x5A and 0x3C. What does the 8-bit result mean, and did overflow happen?</p><p><small>Learn it first: <a href="#m4-1">4.1 Signed numbers, addition, subtraction and overflow</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li>(a) +37 = 0010 0101. Invert: 1101 1010. Add 1: 1101 1011.</li><li>(b) 0x5A = 90 and 0x3C = 60, both positive.</li><li>0101 1010 + 0011 1100 = 1001 0110 (0x96), with no carry out of bit 7.</li><li>The sign bit is 1, so as a signed number this is 150 − 256 = −106.</li><li>Two positives gave a negative: overflow. (The carry into bit 7 is 1 and the carry out is 0; they differ.) The true sum 150 does not fit in −128 to 127.</li></ol><p class="ans">Answer: (a) 1101 1011 (b) 1001 0110 = −106 as a signed number: overflow.</p></div></div></div>
<div class="box exam"><p class="t">Q8. IEEE 754 single precision (5 marks) <span class="tag">IIT Madras CS2300 style</span></p><p>Write −13.625 in IEEE 754 single precision. Give the bit fields and the hex word.</p><p><small>Learn it first: <a href="#m4-5">4.5 IEEE-754 floating point and floating-point addition</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li>13 = 1101 and 0.625 = 0.101 (0.5 + 0.125), so 13.625 = 1101.101.</li><li>Normalise: $1.101101 \times 2^3$.</li><li>Sign = 1. Exponent = 3 + 127 = 130 = 1000 0010.</li><li>Fraction (after the leading 1) = 101101 followed by zeros to make 23 bits.</li><li>1 10000010 10110100000000000000000 → group in fours: 1100 0001 0101 1010 0000 … = C15A0000.</li></ol><p class="ans">Answer: Sign 1, exponent 10000010, fraction 1011010…0; hex C15A0000.</p></div></div></div>
<h2>Module 5: Memory and pipelining</h2>
<div class="box exam"><p class="t">Q9. Address split for two cache designs (5 marks) <span class="tag">IIT Bombay CS230 style</span></p><p>A 32 KB cache with 64-byte blocks is used with 32-bit byte addresses. Find the tag, index and offset bits for (a) direct mapping (b) 4-way set-associative mapping (c) fully associative mapping.</p><p><small>Learn it first: <a href="#m5-3">5.3 Cache mapping: direct, associative and set-associative</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li>Offset: 64 = $2^6$ bytes per block, so 6 bits in every case.</li><li>Number of blocks: $32\text{ KB} / 64 = 2^{15}/2^6 = 2^9 = 512$.</li><li>(a) Direct: 512 lines, so index = 9 bits. Tag = 32 − 9 − 6 = 17.</li><li>(b) 4-way: 512 / 4 = 128 sets, so index = 7 bits. Tag = 32 − 7 − 6 = 19.</li><li>(c) Fully associative: no index. Tag = 32 − 6 = 26.</li></ol><p class="ans">Answer: (a) 17 / 9 / 6 (b) 19 / 7 / 6 (c) 26 / 0 / 6</p></div></div></div>
<div class="box exam"><p class="t">Q10. The same accesses, three mappings (6 marks) <span class="tag">IIT Bombay CS230 style</span></p><p>A cache holds 4 blocks. The block addresses 0, 4, 0, 8, 4, 1, 0, 12, 8 are accessed in order. Mark each access hit (H) or miss (M) for (a) direct mapping (b) 2-way set-associative with LRU (c) fully associative with LRU.</p><p><small>Learn it first: <a href="#m5-3">5.3 Cache mapping: direct, associative and set-associative</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li>(a) Direct: line = block mod 4. 0, 4, 8, 12 all map to line 0 and keep throwing each other out. 1 goes to line 1. Every access misses: M M M M M M M M M.</li><li>(b) 2-way: 2 sets, set = block mod 2. 0, 4, 8, 12 all go to set 0, which holds two blocks.</li><li>0 M, 4 M, 0 H, 8 M (evict 4, the LRU), 4 M (evict 0), 1 M (set 1), 0 M (evict 8), 12 M (evict 4), 8 M (evict 0). One hit.</li><li>(c) Fully associative, 4 blocks, LRU: 0 M, 4 M, 0 H, 8 M, 4 H, 1 M, 0 H, 12 M (evict 8, the LRU), 8 M. Three hits.</li></ol><p class="ans">Answer: (a) 0 hits (b) 1 hit: M M H M M M M M M (c) 3 hits: M M H M H M H M M. More associativity removes conflict misses.</p></div></div></div>
<div class="box exam"><p class="t">Q11. Average memory access time, two conventions (5 marks) <span class="tag">IIT quiz style</span></p><p>A cache has a 1 ns hit time and a 95% hit rate. Main memory takes 100 ns. Find the average access time if (a) memory is accessed only after the cache misses (b) cache and memory are accessed at the same time. (c) An L2 cache (10 ns, 80% local hit rate) is added between them, accessed after L1 misses. Find the new time using (a)'s convention.</p><p><small>Learn it first: <a href="#m5-2">5.2 Cache memory: hits, misses, access time and replacement</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li>(a) After a miss you pay both: $t = 0.95(1) + 0.05(1 + 100) = 0.95 + 5.05 = 6$ ns. (Same as $1 + 0.05 \times 100$.)</li><li>(b) Simultaneous: a miss costs only the memory time: $t = 0.95(1) + 0.05(100) = 5.95$ ns.</li><li>(c) $t = 1 + 0.05\,(10 + 0.2 \times 100) = 1 + 0.05 \times 30 = 2.5$ ns.</li><li>Your course uses both conventions; read the question for "simultaneously" or "only after a miss".</li></ol><p class="ans">Answer: (a) 6 ns (b) 5.95 ns (c) 2.5 ns</p></div></div></div>
<div class="box exam"><p class="t">Q12. Pipeline with unequal stages (6 marks) <span class="tag">IIT Bombay CS230 style</span></p><p>A 5-stage pipeline has stage delays 200, 150, 250, 200 and 150 ps, and each pipeline register adds 20 ps. Find (a) the clock period (b) the time for 1000 instructions with no stalls (c) the speedup over a non-pipelined design that takes the sum of the stage delays per instruction.</p><p><small>Learn it first: <a href="#m5-6">5.6 Pipelining: basic concepts and performance</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li>(a) Slowest stage + latch: $250 + 20 = 270$ ps.</li><li>(b) The first instruction takes 5 cycles, then one finishes every cycle: $(5 + 999) \times 270 = 271\,080$ ps.</li><li>Non-pipelined: $200 + 150 + 250 + 200 + 150 = 950$ ps per instruction, so $950\,000$ ps for 1000.</li><li>(c) Speedup $= 950\,000 / 271\,080 \approx 3.50$.</li><li>Not 5, because the stages are unequal and the latches add time. With equal stages and no latch delay it would be $5000/1004 \approx 4.98$.</li></ol><p class="ans">Answer: (a) 270 ps (b) 271 080 ps ≈ 271 ns (c) about 3.5</p></div></div></div>
<div class="box note"><p class="t">Next step</p><p>Do the quiz below, then try the exam questions with a timer: about 1.5 minutes per mark, as in your CATs. They also appear in the Practice centre under the lessons they test.</p></div>
`,
  quiz: [
 {
  "q": "8-bit two's complement of −37 is",
  "o": [
   "11011010",
   "00100101",
   "11011011",
   "10100101"
  ],
  "a": 2,
  "w": "37 = 00100101; invert to 11011010 and add 1."
 },
 {
  "q": "0x5A + 0x3C as 8-bit signed numbers gives",
  "o": [
   "−22",
   "Overflow (result reads as −106)",
   "150, no overflow",
   "A carry out, so the result is fine"
  ],
  "a": 1,
  "w": "Two positives gave a number with sign bit 1."
 },
 {
  "q": "$\\sum m(0, 2, 5, 7, 8, 10, 13, 15)$ simplifies to",
  "o": [
   "$B \\odot D$ (XNOR)",
   "$BD + AC$",
   "$B'D'$",
   "$A \\oplus C$"
  ],
  "a": 0,
  "w": "Corners give B'D', the middle square gives BD."
 },
 {
  "q": "How many essential prime implicants does $\\sum m(0, 1, 2, 5, 6, 7)$ of three variables have?",
  "o": [
   "0",
   "2",
   "6",
   "3"
  ],
  "a": 0,
  "w": "It is cyclic: each minterm is covered by two of the six prime implicants."
 },
 {
  "q": "$D_A = A \\oplus B$, $D_B = A'$. The state AB = 10 goes to",
  "o": [
   "01",
   "10 (it locks up)",
   "11",
   "00"
  ],
  "a": 1,
  "w": "(1 ⊕ 0, 0′) = (1, 0)."
 },
 {
  "q": "32 KB, 4-way set-associative, 64 B blocks, 32-bit address. The tag has",
  "o": [
   "17 bits",
   "21 bits",
   "26 bits",
   "19 bits"
  ],
  "a": 3,
  "w": "512 blocks / 4 = 128 sets: index 7, offset 6, tag 19."
 },
 {
  "q": "Loads take 50% of run time and become 3× faster. By Amdahl's law the speedup is",
  "o": [
   "1.5",
   "3",
   "1.33",
   "2"
  ],
  "a": 0,
  "w": "1 / (0.5 + 0.5/3) = 1.5."
 },
 {
  "q": "Stages of 200, 150, 250, 200, 150 ps with 20 ps latches give a clock period of",
  "o": [
   "250 ps",
   "190 ps",
   "950 ps",
   "270 ps"
  ],
  "a": 3,
  "w": "The slowest stage plus the latch delay."
 },
 {
  "q": "L1: 1 ns, 5% miss. L2: 10 ns, 20% local miss. Memory 100 ns. The average access time is",
  "o": [
   "6 ns",
   "2.5 ns",
   "3.5 ns",
   "1.5 ns"
  ],
  "a": 1,
  "w": "1 + 0.05 (10 + 0.2 × 100) = 2.5."
 },
 {
  "q": "−13.625 in IEEE 754 single precision is",
  "o": [
   "415A0000",
   "C1DA0000",
   "C15A0000",
   "C15B0000"
  ],
  "a": 2,
  "w": "1.101101 × 2³: sign 1, exponent 130, fraction 101101…."
 }
],
  exam: [
 {
  "q": "Find all prime implicants of $F(A, B, C) = \\sum m(0, 1, 2, 5, 6, 7)$ using the tabular (Quine-McCluskey) method, and give every minimal SOP. (8 marks)",
  "m": 8,
  "ans": "<p>Group by number of 1s: {0}, {1, 2}, {5, 6}, {7}. Combine neighbours that differ in one bit: 00- (0, 1), 0-0 (0, 2), -01 (1, 5), -10 (2, 6), 1-1 (5, 7), 11- (6, 7). No pair combines further, so these six are the prime implicants.</p><p>Each minterm is covered twice, so there are no essential prime implicants. Minimal covers (3 terms each): $A'B' + BC' + AC$ and $A'C' + B'C + AB$.</p>"
 },
 {
  "q": "Design a counter with D flip-flops that goes 00 → 01 → 11 → 00, making sure the unused state 10 goes to 00. Give the next-state table and the flip-flop equations. (8 marks)",
  "m": 8,
  "ans": "<p>Next-state table: 00 → 01, 01 → 11, 11 → 00, 10 → 00.</p><p>$D_A$ is 1 only for present state 01: $D_A = A'B$. $D_B$ is 1 for 00 and 01: $D_B = A'$.</p><p>Check 10: $D_A = 0$, $D_B = 0$, so it goes to 00: self-correcting. (The design $D_A = A \\oplus B$ gives the same cycle but locks in 10.)</p>"
 },
 {
  "q": "A 2 GHz processor runs 10⁹ instructions: 50% ALU (CPI 1), 30% load (CPI 3), 20% branch (CPI 2). Find CPI, time and MIPS. If loads drop to 1 cycle, find the speedup and explain it with Amdahl's law. (6 marks)",
  "m": 6,
  "ans": "<p>CPI 1.8, time 0.9 s, MIPS ≈ 1111. New CPI 1.2, speedup 1.5.</p><p>Loads took 0.9 of the 1.8 cycles per instruction (50% of the time). Making that part 3× faster: $1/(0.5 + 0.5/3) = 1.5$. The upper limit, with free loads, is 2.</p>"
 },
 {
  "q": "A 4-block cache sees block addresses 0, 4, 0, 8, 4, 1, 0, 12, 8. Find the hits for direct, 2-way LRU and fully associative LRU mapping, and name the kind of miss that associativity removes. (8 marks)",
  "m": 8,
  "ans": "<p>Direct: 0 hits. 2-way: 1 hit (third access). Fully associative: 3 hits (accesses 3, 5 and 7).</p><p>Direct and 2-way lose because many blocks share the same line or set even though the cache has room: conflict misses. The first access to each block is a compulsory miss in every design.</p>"
 },
 {
  "q": "Stage delays 200, 150, 250, 200, 150 ps with 20 ps latches. Find the clock period, the time for 1000 instructions and the speedup over the non-pipelined design. Why is the speedup below 5? (6 marks)",
  "m": 6,
  "ans": "<p>Clock 270 ps. Time $(5 + 999) \\times 270 = 271\\,080$ ps. Non-pipelined 950 000 ps. Speedup ≈ 3.5.</p><p>Below 5 because the clock must fit the slowest stage (250 ps, while the average is 190) and every stage pays the 20 ps latch delay; the 4-cycle fill time matters little for 1000 instructions.</p>"
 }
]
});
