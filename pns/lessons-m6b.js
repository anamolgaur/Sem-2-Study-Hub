(function () {
var Q = [
 {q: 'Q1 (Module 1). Machines A, B and C make 50 %, 30 % and 20 % of a factory\'s bolts; 3 %, 4 % and 5 % of their output is defective. (a) Find the probability that a bolt chosen at random is defective. (b) A bolt is found defective. Find the probability that it came from each machine. (10)', m: 10, ans: String.raw`
<p><b>(a) Total probability:</b> $P(D) = 0.5(0.03) + 0.3(0.04) + 0.2(0.05) = 0.015 + 0.012 + 0.010 = \mathbf{0.037}$.</p>
<p><b>(b) Bayes:</b> $P(A \mid D) = \dfrac{0.015}{0.037} = \mathbf{0.4054}$, $P(B \mid D) = \dfrac{0.012}{0.037} = \mathbf{0.3243}$, $P(C \mid D) = \dfrac{0.010}{0.037} = \mathbf{0.2703}$. The three add to 1 ✓.</p>
<div class="tw"><table><tr><th>Machine</th><th>Prior</th><th>P(D | machine)</th><th>Joint</th><th>Posterior</th></tr>
<tr><td>A</td><td>0.5</td><td>0.03</td><td>0.015</td><td>0.4054</td></tr><tr><td>B</td><td>0.3</td><td>0.04</td><td>0.012</td><td>0.3243</td></tr><tr><td>C</td><td>0.2</td><td>0.05</td><td>0.010</td><td>0.2703</td></tr></table></div>`},
 {q: 'Q2 (Module 1). X has pdf f(x) = kx(2 − x) for 0 ≤ x ≤ 2 and 0 elsewhere. Find k, E(X), Var(X) and P(X ≤ 1/2). (10)', m: 10, ans: String.raw`
<p>$\int_0^2 kx(2-x)\,dx = k\left[x^2 - \tfrac{x^3}{3}\right]_0^2 = k\cdot\tfrac{4}{3} = 1 \Rightarrow k = \mathbf{3/4}$.</p>
<p>$E(X) = \tfrac34\int_0^2 x^2(2-x)\,dx = \tfrac34\left[\tfrac{2x^3}{3} - \tfrac{x^4}{4}\right]_0^2 = \tfrac34\cdot\tfrac43 = \mathbf{1}$ (the pdf is symmetric about 1).</p>
<p>$E(X^2) = \tfrac34\int_0^2 x^3(2-x)\,dx = \tfrac34\left[\tfrac{x^4}{2} - \tfrac{x^5}{5}\right]_0^2 = \tfrac34\cdot\tfrac{8}{5} = \tfrac65$, so $\text{Var}(X) = \tfrac65 - 1 = \mathbf{1/5}$.</p>
<p>$P(X \le \tfrac12) = \tfrac34\left[x^2 - \tfrac{x^3}{3}\right]_0^{1/2} = \tfrac34\left(\tfrac14 - \tfrac1{24}\right) = \mathbf{5/32} \approx 0.156$.</p>`},
 {q: 'Q3 (Module 2). (a) 20 % of items from a process are defective. In a sample of 10, find P(no defective) and P(at least 2 defective). (5) (b) Calls arrive at a rate of 2 per minute (Poisson). Find P(at most 2 calls in a minute). (5)', m: 10, ans: String.raw`
<p><b>(a)</b> $X \sim B(10, 0.2)$. $P(X = 0) = 0.8^{10} = \mathbf{0.1074}$. $P(X = 1) = 10(0.2)(0.8)^9 = 0.2684$. $P(X \ge 2) = 1 - 0.1074 - 0.2684 = \mathbf{0.6242}$.</p>
<p><b>(b)</b> $P(X \le 2) = e^{-2}\left(1 + 2 + \tfrac{4}{2}\right) = 5e^{-2} = \mathbf{0.6767}$.</p>`},
 {q: 'Q4 (Module 2). Heights of students are normal with mean 68 in and standard deviation 3 in. Find (a) P(65 < X < 74) (b) P(X > 72) (c) the number of students out of 1000 taller than 72 in. (10)', m: 10, ans: String.raw`
<p>$z = (x - 68)/3$.</p>
<p><b>(a)</b> $z_1 = -1$, $z_2 = 2$: $P = 0.3413 + 0.4772 = \mathbf{0.8185}$.</p>
<p><b>(b)</b> $z = 4/3 = 1.33$: $P = 0.5 - 0.4088 = \mathbf{0.0912}$.</p>
<p><b>(c)</b> $1000 \times 0.0912 \approx \mathbf{91}$ students.</p>`},
 {q: 'Q5 (Module 2). Waiting time at a counter is exponential with mean 5 minutes. Find (a) P(wait > 10 min) (b) P(wait > 15 min | already waited 10 min), and explain the memoryless property. (10)', m: 10, ans: String.raw`
<p>$\lambda = 1/5$, $P(X > x) = e^{-x/5}$.</p>
<p><b>(a)</b> $e^{-2} = \mathbf{0.1353}$. <b>(b)</b> $\dfrac{P(X > 15)}{P(X > 10)} = \dfrac{e^{-3}}{e^{-2}} = e^{-1} = \mathbf{0.3679} = P(X > 5)$.</p>
<p><b>Memoryless:</b> $P(X > s + t \mid X > s) = P(X > t)$: the time already waited tells you nothing about the remaining wait. The exponential is the only continuous distribution with this property.</p>`},
 {q: 'Q6 (Module 3). A manufacturer claims the mean life of a bulb is 500 hours. A sample of 64 bulbs gives mean 490 hours and SD 40 hours. Test the claim at 5 % significance. (10)', m: 10, ans: String.raw`
<p>$H_0: \mu = 500$, $H_1: \mu \ne 500$ (two-tailed), large sample so use $z$.</p>
<p>$z = \dfrac{490 - 500}{40/\sqrt{64}} = \dfrac{-10}{5} = \mathbf{-2.0}$.</p>
<p>Critical value $z_{0.025} = 1.96$. $|z| = 2.0 > 1.96$: <b>reject $H_0$</b>. The sample does not support a mean life of 500 hours. (At 1 %, 2.0 < 2.576 and we would accept.) 95 % CI: $490 \pm 1.96(5) = (480.2, 499.8)$, which excludes 500 ✓.</p>`},
 {q: 'Q7 (Module 3). Two diets give weight gains (kg): Diet A: 24, 27, 26, 21, 25; Diet B: 27, 30, 28, 31, 22, 36. Test at 5 % whether the mean gains differ (assume equal variances). (10)', m: 10, ans: String.raw`
<p>$\bar x_A = 24.6$, $s_A^2 = 5.3$ ($n_1 = 5$); $\bar x_B = 29.0$, $s_B^2 = 21.6$ ($n_2 = 6$).</p>
<p>Pooled $s_p^2 = \dfrac{4(5.3) + 5(21.6)}{9} = 14.356$, $s_p = 3.789$.</p>
<p>$t = \dfrac{24.6 - 29.0}{3.789\sqrt{1/5 + 1/6}} = \dfrac{-4.4}{2.294} = \mathbf{-1.918}$, df = 9.</p>
<p>$t_{0.025,9} = 2.262$. $|t| < 2.262$: <b>accept $H_0$</b>; no significant difference at 5 % (p ≈ 0.087, computed by program).</p>`},
 {q: 'Q8 (Module 3). In a survey of 100 people, 30 of 50 men and 20 of 50 women prefer online shopping. Test at 5 % whether preference is independent of gender (χ² test). (10)', m: 10, ans: String.raw`
<div class="tw"><table><tr><th></th><th>Online</th><th>Store</th><th>Total</th></tr><tr><td>Men</td><td>30 (25)</td><td>20 (25)</td><td>50</td></tr><tr><td>Women</td><td>20 (25)</td><td>30 (25)</td><td>50</td></tr><tr><td>Total</td><td>50</td><td>50</td><td>100</td></tr></table></div>
<p>Expected = row total × column total / 100 = 25 each. $\chi^2 = \sum \dfrac{(O-E)^2}{E} = 4 \times \dfrac{25}{25} = \mathbf{4.0}$, df = (2−1)(2−1) = 1.</p>
<p>$\chi^2_{0.05,1} = 3.841$. $4.0 > 3.841$: <b>reject independence</b>; preference depends on gender (p ≈ 0.046).</p>`},
 {q: 'Q9 (Module 4). For X: 1, 2, 3, 4, 5, 6, 7 and Y: 9, 8, 10, 12, 11, 13, 14, find Karl Pearson\'s r, both regression lines, and estimate Y when X = 8. (10)', m: 10, ans: String.raw`
<p>$\bar x = 4$, $\bar y = 11$; $\sum(x-\bar x)(y-\bar y) = 26$, $\sum(x-\bar x)^2 = 28$, $\sum(y-\bar y)^2 = 28$.</p>
<p>$r = \dfrac{26}{\sqrt{28 \cdot 28}} = \mathbf{0.9286}$ (strong positive).</p>
<p>$b_{yx} = 26/28 = 0.9286$: <b>Y on X:</b> $y - 11 = 0.9286(x - 4)$, i.e. $y = 7.286 + 0.9286x$.</p>
<p>$b_{xy} = 26/28 = 0.9286$: <b>X on Y:</b> $x - 4 = 0.9286(y - 11)$.</p>
<p>Check: $r^2 = b_{yx}b_{xy} = 0.862$ ✓. At $x = 8$: $y = 7.286 + 7.429 = \mathbf{14.71}$.</p>`},
 {q: 'Q10 (Module 5). Three fertilisers give the yields: F1: 8, 10, 12, 10; F2: 12, 14, 13, 13; F3: 9, 7, 8, 8. Carry out a one-way ANOVA (CRD) at 5 %. (10)', m: 10, ans: String.raw`
<p>Grand total $G = 124$, $N = 12$, correction factor $CF = 124^2/12 = 1281.33$.</p>
<p>Raw sum of squares $= 1344$, so $TSS = 1344 - 1281.33 = 62.67$. Treatment totals 40, 52, 32: $SST = \tfrac{40^2 + 52^2 + 32^2}{4} - CF = 1332 - 1281.33 = 50.67$. $SSE = 62.67 - 50.67 = 12.00$.</p>
<div class="tw"><table><tr><th>Source</th><th>SS</th><th>df</th><th>MS</th><th>F</th></tr>
<tr><td>Fertilisers</td><td>50.67</td><td>2</td><td>25.33</td><td rowspan="2"><b>19.0</b></td></tr><tr><td>Error</td><td>12.00</td><td>9</td><td>1.333</td></tr><tr><td>Total</td><td>62.67</td><td>11</td><td></td><td></td></tr></table></div>
<p>$F_{0.05}(2, 9) = 4.26$. $19.0 > 4.26$: <b>reject $H_0$</b>; the fertilisers differ (means 10, 13, 8; p ≈ 0.0006, computed by program).</p>`}
];
COURSE.lessons.push({
  id: 'm6-6',
  mod: 6,
  title: 'Mock FAT (100 marks): all five modules with model answers',
  min: 180,
  hy: true,
  html: String.raw`
<p class="lead">A full 100-mark, 3-hour paper with ten 10-mark questions in the style of your real FAT (F1): Bayes, a pdf, three distributions, three tests, correlation and regression, and ANOVA. Every number in the model answers was computed with Python (scipy) before it was written here.</p>
<div class="tool" data-mock><p class="tt">Exam timer and self-marking sheet <span>180 minutes, 100 marks</span></p>
<div class="row"><output class="out" data-x="clock">180:00</output><button class="btn p" data-x="start">Start</button><button class="btn" data-x="pause">Pause</button><button class="btn" data-x="reset">Reset</button></div>
<div class="row" data-x="marks"></div><div class="out" data-x="tot">Mark each answer against the model answer and the total updates.</div></div>
<h2>Question paper</h2>
<div class="box"><p class="t">Mock FAT: BAMAT207 Probability and Statistics</p><p><b>Duration:</b> 3 hours &nbsp; <b>Maximum marks:</b> 100 &nbsp; Answer ALL questions. Statistical tables may be used.</p></div>
<ol class="paper">` + Q.map(function (x) { return '<li>' + x.q.replace(/^Q\d+ /, '') + '</li>'; }).join('') + `</ol>
<h2>Critical values used</h2>
<div class="tw"><table><tr><th>Test</th><th>Value</th></tr><tr><td>$z$, 5 % two-tailed</td><td>1.96</td></tr><tr><td>$t_{0.025}$, 9 df</td><td>2.262</td></tr><tr><td>$\chi^2_{0.05}$, 1 df</td><td>3.841</td></tr><tr><td>$F_{0.05}(2, 9)$</td><td>4.26</td></tr></table></div>
`,
  quiz: [
    {q: 'In Q1, P(machine A | defective) is about', o: ['0.50', '0.41', '0.32', '0.27'], a: 1, w: '0.015 / 0.037.'},
    {q: 'For f(x) = kx(2 − x) on [0, 2], k equals', o: ['1/2', '3/4', '1', '3/2'], a: 1, w: 'k × 4/3 = 1.'},
    {q: 'P(X > 15 | X > 10) for an exponential with mean 5 equals', o: ['e^-3', 'e^-1', 'e^-2', '1/3'], a: 1, w: 'Memoryless: same as P(X > 5).'},
    {q: 'In the 2×2 survey, χ² equals', o: ['2.0', '4.0', '3.84', '1.0'], a: 1, w: 'Four cells, each (5)²/25 = 1.'},
    {q: 'In the fertiliser ANOVA, F equals', o: ['4.26', '12', '19', '25.3'], a: 2, w: '25.33 / 1.333.'}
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
