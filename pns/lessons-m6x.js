/* PNS Module 6: IIT and BITS-style challenge set (original questions in their style, linked to the hub lessons) */
COURSE.lessons.push({
  id: 'm6-10',
  mod: 6,
  title: "IIT and BITS-style challenge set: probability models, transformations and inference",
  min: 75,
  hy: true,
  html: String.raw`
<p class="lead">Questions written in the style of BITS Pilani's MATH F113 (Probability and Statistics, taught from Milton and Arnold) and IIT probability courses. Your syllabus has the same tools; these questions mix them, so you have to choose the right model before you calculate. Every number here was checked in Python.</p>
<div class="box tip"><p class="t">Where these questions come from</p><ul><li><b>BITS Pilani, MATH F113 Probability and Statistics</b>: Milton and Arnold: Bayes, discrete and continuous models with MGFs, Chebyshev, simulation, joint distributions, transformations, the CLT, estimation, tests and regression.</li><li><b>IIT first and second-year probability courses</b>: Short derivations (memoryless property, transformations) mixed with numerical problems.</li></ul><p>The questions are written fresh in the style of those courses, not copied from their papers. Each one is tied to the lesson in this hub that teaches it, and the answers use the same methods and notation as your own course.</p></div>
<h2>How this fits your course</h2><p>Each question below starts with a link to the lesson it builds on. If a question feels hard, open that lesson first, then come back.</p><div class="tw"><table><tr><th class="l">Your module</th><th class="l">Lessons these questions use</th></tr><tr><td class="l">1. Probability and random variables</td><td class="l"><a href="#m1-3">1.3 Bayes' theorem: spam filters and disease tests</a>, <a href="#m1-4">1.4 Discrete random variables: pmf, CDF, mean and variance</a>, <a href="#m1-6">1.6 Expectation, variance and moments (with the MGF)</a>, <a href="#m1-7">1.7 Joint distributions: the essentials (joint, marginal, conditional, covariance)</a>, <a href="#m1-10">1.8 Functions of a one-dimensional random variable</a></td></tr><tr><td class="l">2. Probability distributions</td><td class="l"><a href="#m2-2">2.2 Poisson distribution and the Poisson approximation to the binomial</a>, <a href="#m2-5">2.5 Uniform and Exponential distributions (response and waiting times)</a>, <a href="#m2-7">2.7 Gamma and Weibull distributions (waiting times and reliability)</a>, <a href="#m2-9">2.9 Central limit theorem and normal approximations</a></td></tr><tr><td class="l">3. Testing of hypothesis</td><td class="l"><a href="#m3-4">3.4 t-test: one mean and two independent means (small samples)</a></td></tr><tr><td class="l">4. Correlation and regression</td><td class="l"><a href="#m4-3">4.3 Simple linear regression: the two regression lines</a></td></tr></table></div>
<div class="box warn"><p class="t">What IIT and BITS ask that your course touches only lightly</p><ul><li><b>Memoryless property.</b> For the exponential, $P(X &gt; s + t \mid X &gt; s) = P(X &gt; t)$. IIT and BITS ask you to prove it and to use it.</li><li><b>Chebyshev's inequality.</b> A bound that works for any distribution: $P(|X - \mu| &lt; k\sigma) \ge 1 - 1/k^2$. BITS lectures 13 to 20 cover it.</li><li><b>Simulation by inverse transform.</b> Turning a uniform random number into a value of any distribution. BITS gives it two lectures; it is how computers sample.</li><li><b>Sum of exponentials is gamma.</b> The waiting time for the k-th Poisson event is Gamma(k, λ). It links your Modules 2.2, 2.5 and 2.7.</li></ul></div>
<h2>Module 1: Probability and random variables</h2>
<div class="box exam"><p class="t">Q1. Bayes with three suppliers (5 marks) <span class="tag">BITS MATH F113 style</span></p><p>A college buys laptops from suppliers A, B and C in the ratio 50 : 30 : 20. The fault rates are 1%, 2% and 3%. A laptop is found faulty. What is the probability it came from C?</p><p><small>Learn it first: <a href="#m1-3">1.3 Bayes' theorem: spam filters and disease tests</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li>Total probability: $P(F) = 0.5(0.01) + 0.3(0.02) + 0.2(0.03)$.</li><li>$P(F) = 0.005 + 0.006 + 0.006 = 0.017$.</li><li>Bayes: $P(C \mid F) = \dfrac{0.2 \times 0.03}{0.017} = \dfrac{0.006}{0.017}$.</li><li>$P(C \mid F) \approx 0.353$.</li></ol><p class="ans">Answer: $6/17 \approx 0.353$. C supplies only 20% of laptops but about 35% of the faulty ones.</p></div></div></div>
<div class="box exam"><p class="t">Q2. Recognise a distribution from its MGF (4 marks) <span class="tag">BITS MATH F113 style</span></p><p>A random variable has MGF $M(t) = (0.3 + 0.7e^t)^{10}$. Name the distribution and find its mean and variance.</p><p><small>Learn it first: <a href="#m1-6">1.6 Expectation, variance and moments (with the MGF)</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li>The binomial MGF is $(q + pe^t)^n$.</li><li>Matching: $n = 10$, $p = 0.7$, $q = 0.3$.</li><li>Mean $= np = 7$. Variance $= npq = 10(0.7)(0.3) = 2.1$.</li><li>Check by differentiating: $M'(t) = 10(0.3 + 0.7e^t)^9(0.7e^t)$, and $M'(0) = 10(1)(0.7) = 7$.</li></ol><p class="ans">Answer: Binomial(10, 0.7): mean 7, variance 2.1.</p></div></div></div>
<div class="box exam"><p class="t">Q3. Chebyshev versus the normal (4 marks) <span class="tag">BITS MATH F113 style</span></p><p>Exam scores have mean 50 and standard deviation 5. (a) What does Chebyshev's inequality say about P(40 &lt; X &lt; 60)? (b) What is the exact value if the scores are normal?</p><p><small>Learn it first: <a href="#m1-6">1.6 Expectation, variance and moments (with the MGF)</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li>40 and 60 are $k = 2$ standard deviations from the mean.</li><li>(a) Chebyshev: $P(|X - 50| &lt; 2 \times 5) \ge 1 - \frac{1}{2^2} = 0.75$.</li><li>(b) Normal: $P(-2 &lt; Z &lt; 2) = 0.9545$.</li><li>Chebyshev is weaker because it must hold for every distribution, not just the normal.</li></ol><p class="ans">Answer: (a) at least 0.75 (b) 0.9545</p></div></div></div>
<div class="box exam"><p class="t">Q4. Joint pmf: marginals, covariance, independence (6 marks) <span class="tag">BITS MATH F113 style</span></p><p>X and Y have this joint pmf. Find the marginals, E(X), E(Y), Cov(X, Y), and decide whether X and Y are independent.</p><div class="tw"><table><tr><th></th><th>Y = 0</th><th>Y = 1</th><th>Y = 2</th></tr><tr><th>X = 0</th><td>0.1</td><td>0.2</td><td>0.1</td></tr><tr><th>X = 1</th><td>0.2</td><td>0.1</td><td>0.3</td></tr></table></div><p><small>Learn it first: <a href="#m1-7">1.7 Joint distributions: the essentials (joint, marginal, conditional, covariance)</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li>Row sums: $P(X = 0) = 0.4$, $P(X = 1) = 0.6$.</li><li>Column sums: $P(Y = 0) = 0.3$, $P(Y = 1) = 0.3$, $P(Y = 2) = 0.4$.</li><li>$E(X) = 0.6$. $E(Y) = 0(0.3) + 1(0.3) + 2(0.4) = 1.1$.</li><li>$E(XY)$: only X = 1 terms count: $1(1)(0.1) + 1(2)(0.3) = 0.7$.</li><li>$\text{Cov}(X, Y) = 0.7 - 0.6 \times 1.1 = 0.04$.</li><li>Independence needs every cell to equal the product of its margins. $P(0, 0) = 0.1$ but $0.4 \times 0.3 = 0.12$. Not independent.</li></ol><p class="ans">Answer: Marginals (0.4, 0.6) and (0.3, 0.3, 0.4); E(X) = 0.6, E(Y) = 1.1, Cov = 0.04; not independent.</p></div></div></div>
<div class="box exam"><p class="t">Q5. Transformation: from uniform to exponential (5 marks) <span class="tag">BITS MATH F113 style</span></p><p>X is uniform on (0, 1) and $Y = -2\ln X$. Find the pdf of Y and name its distribution.</p><p><small>Learn it first: <a href="#m1-10">1.8 Functions of a one-dimensional random variable</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li>Use the CDF. As X goes from 0 to 1, Y goes from ∞ down to 0, so Y &gt; 0.</li><li>$F_Y(y) = P(-2\ln X \le y) = P(\ln X \ge -y/2) = P(X \ge e^{-y/2})$.</li><li>$= 1 - e^{-y/2}$, because X is uniform.</li><li>Differentiate: $f_Y(y) = \frac{1}{2}e^{-y/2}$ for $y &gt; 0$.</li><li>This is the exponential with mean 2 (also chi-square with 2 degrees of freedom).</li></ol><p class="ans">Answer: $f_Y(y) = \frac12 e^{-y/2}$, $y &gt; 0$: exponential with mean 2. This is how a computer makes exponential random numbers.</p></div></div></div>
<div class="box exam"><p class="t">Q6. Simulation by inverse transform (3 marks) <span class="tag">BITS MATH F113 style</span></p><p>X takes the values 1, 2, 3 with probabilities 0.2, 0.5, 0.3. A random number generator gives u = 0.73. Using the inverse-transform method, which value of X is simulated?</p><p><small>Learn it first: <a href="#m1-4">1.4 Discrete random variables: pmf, CDF, mean and variance</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li>Cumulative probabilities: F(1) = 0.2, F(2) = 0.7, F(3) = 1.0.</li><li>Rule: choose the smallest x with $F(x) \ge u$.</li><li>0.73 is bigger than 0.7 = F(2), so it falls in (0.7, 1.0].</li></ol><p class="ans">Answer: X = 3. The common slip is to pick 2 because 0.73 "looks close" to 0.7.</p></div></div></div>
<h2>Module 2: Probability distributions</h2>
<div class="box exam"><p class="t">Q7. Poisson arrivals over two time spans (5 marks) <span class="tag">BITS MATH F113 style</span></p><p>A web server receives on average 3 requests per minute, as a Poisson process. Find (a) P(at least 2 requests in a minute) (b) P(no request in a 30-second interval).</p><p><small>Learn it first: <a href="#m2-2">2.2 Poisson distribution and the Poisson approximation to the binomial</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li>(a) $\lambda = 3$ per minute. $P(X \ge 2) = 1 - P(0) - P(1)$.</li><li>$P(0) + P(1) = e^{-3}(1 + 3) = 4e^{-3}$.</li><li>$P(X \ge 2) = 1 - 4e^{-3} \approx 1 - 0.1991 = 0.8009$.</li><li>(b) The rate scales with time: 30 seconds gives $\lambda = 1.5$.</li><li>$P(0) = e^{-1.5} \approx 0.2231$.</li></ol><p class="ans">Answer: (a) 0.8009 (b) 0.2231</p></div></div></div>
<div class="box exam"><p class="t">Q8. The memoryless property (5 marks) <span class="tag">IIT style derivation</span></p><p>A component's lifetime is exponential with mean 1000 hours. (a) Prove that $P(X &gt; s + t \mid X &gt; s) = P(X &gt; t)$. (b) It has already run 500 hours. Find the probability it lasts another 1000 hours.</p><p><small>Learn it first: <a href="#m2-5">2.5 Uniform and Exponential distributions (response and waiting times)</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li>For the exponential with rate $\lambda$: $P(X &gt; x) = e^{-\lambda x}$.</li><li>$P(X &gt; s + t \mid X &gt; s) = \dfrac{P(X &gt; s + t)}{P(X &gt; s)}$ (the event X &gt; s + t is inside X &gt; s).</li><li>$= \dfrac{e^{-\lambda(s + t)}}{e^{-\lambda s}} = e^{-\lambda t} = P(X &gt; t)$.</li><li>(b) $\lambda = 1/1000$. The 500 hours already run do not matter.</li><li>$P = e^{-1000/1000} = e^{-1} \approx 0.3679$.</li></ol><p class="ans">Answer: (b) 0.3679, the same as for a new component.</p></div></div></div>
<div class="box exam"><p class="t">Q9. Waiting for the third event (5 marks) <span class="tag">IIT style</span></p><p>Jobs arrive at a printer as a Poisson process at 2 per minute. T is the time until the third job arrives. Name the distribution of T, give its mean and variance, and find P(T ≤ 1).</p><p><small>Learn it first: <a href="#m2-7">2.7 Gamma and Weibull distributions (waiting times and reliability)</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li>Gaps between Poisson arrivals are exponential with rate 2. T is the sum of three of them.</li><li>So T is Gamma with shape 3 and rate 2. Mean $= 3/2 = 1.5$ min, variance $= 3/2^2 = 0.75$.</li><li>T ≤ 1 means at least 3 jobs arrive in 1 minute. The count N in 1 minute is Poisson(2).</li><li>$P(T \le 1) = P(N \ge 3) = 1 - e^{-2}(1 + 2 + 2) = 1 - 5e^{-2}$.</li><li>$\approx 1 - 0.6767 = 0.3233$.</li></ol><p class="ans">Answer: Gamma(3, rate 2); mean 1.5, variance 0.75; P(T ≤ 1) ≈ 0.3233.</p></div></div></div>
<div class="box exam"><p class="t">Q10. CLT for a sample mean (4 marks) <span class="tag">BITS MATH F113 style</span></p><p>File sizes on a server have mean 2 MB and standard deviation 0.6 MB (not normal). For a random sample of 36 files, find P(sample mean &gt; 2.2 MB).</p><p><small>Learn it first: <a href="#m2-9">2.9 Central limit theorem and normal approximations</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li>By the CLT, $\bar X$ is approximately normal with mean 2 and standard error $0.6/\sqrt{36} = 0.1$.</li><li>$z = (2.2 - 2)/0.1 = 2$.</li><li>$P(Z &gt; 2) = 0.0228$.</li></ol><p class="ans">Answer: About 0.0228. The CLT works here because n = 36 is large, even though single file sizes are not normal.</p></div></div></div>
<h2>Module 3: Testing of hypothesis</h2>
<div class="box exam"><p class="t">Q11. A t-test that z would get wrong (5 marks) <span class="tag">BITS MATH F113 style</span></p><p>A process should give a mean of 50. A sample of 10 gives mean 52.3 and s = 4. Test $H_0: \mu = 50$ against $H_1: \mu \ne 50$ at the 5% level.</p><p><small>Learn it first: <a href="#m3-4">3.4 t-test: one mean and two independent means (small samples)</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li>n = 10 is small and σ is unknown, so use t with 9 degrees of freedom.</li><li>$t = \dfrac{52.3 - 50}{4/\sqrt{10}} = \dfrac{2.3}{1.265} = 1.818$.</li><li>Two-tailed 5% critical value: $t_{0.025, 9} = 2.262$.</li><li>$|t| = 1.818 &lt; 2.262$, so do not reject $H_0$.</li><li>If you wrongly used z (critical 1.96) you would still not reject here, but with t = 2.1 the two methods would disagree.</li></ol><p class="ans">Answer: t = 1.818 &lt; 2.262: not significant at 5%.</p></div></div></div>
<h2>Module 4: Correlation and regression</h2>
<div class="box exam"><p class="t">Q12. Regression line and correlation from raw data (6 marks) <span class="tag">BITS MATH F113 style</span></p><p>For x = 1, 2, 3, 4, 5 and y = 2, 4, 5, 4, 5, find the least-squares line of y on x and Pearson's r. Predict y at x = 6.</p><p><small>Learn it first: <a href="#m4-3">4.3 Simple linear regression: the two regression lines</a></small></p></div>
<div class="reveal"><button type="button" class="btn">Show the worked answer</button><div hidden><div class="wex"><p class="sol">Solution</p><ol><li>$\bar x = 3$, $\bar y = 4$.</li><li>$S_{xy} = \sum(x - \bar x)(y - \bar y) = (-2)(-2) + (-1)(0) + 0 + (1)(0) + (2)(1) = 6$.</li><li>$S_{xx} = 4 + 1 + 0 + 1 + 4 = 10$. $S_{yy} = 4 + 0 + 1 + 0 + 1 = 6$.</li><li>Slope $b = 6/10 = 0.6$. Intercept $a = 4 - 0.6(3) = 2.2$. Line: $\hat y = 2.2 + 0.6x$.</li><li>$r = \dfrac{6}{\sqrt{10 \times 6}} = 0.775$.</li><li>At x = 6: $\hat y = 5.8$, but x = 6 is outside the data, so treat it with care (extrapolation).</li></ol><p class="ans">Answer: $\hat y = 2.2 + 0.6x$, r ≈ 0.775, prediction 5.8.</p></div></div></div>
<div class="box note"><p class="t">Next step</p><p>Do the quiz below, then try the exam questions with a timer: about 1.5 minutes per mark, as in your CATs. They also appear in the Practice centre under the lessons they test.</p></div>
`,
  quiz: [
 {
  "q": "Suppliers A, B, C supply 50%, 30%, 20% with fault rates 1%, 2%, 3%. P(C | faulty) is about",
  "o": [
   "0.353",
   "0.030",
   "0.600",
   "0.200"
  ],
  "a": 0,
  "w": "0.006 / 0.017 ≈ 0.353."
 },
 {
  "q": "Requests arrive at 3 per minute (Poisson). P(no request in 30 seconds) is",
  "o": [
   "$0.5e^{-3}$",
   "$e^{-3}$",
   "$e^{-1.5}$",
   "$1 - e^{-1.5}$"
  ],
  "a": 2,
  "w": "Scale the rate: 30 s gives λ = 1.5, and P(0) = e^{-1.5} ≈ 0.223."
 },
 {
  "q": "A lifetime is exponential with mean 1000 h and has already lasted 500 h. P(it lasts 1000 h more) is",
  "o": [
   "$1 - e^{-1}$",
   "$e^{-0.5}$",
   "$e^{-1}$",
   "$e^{-1.5}$"
  ],
  "a": 2,
  "w": "The exponential is memoryless, so the 500 hours do not matter."
 },
 {
  "q": "$M(t) = (0.3 + 0.7e^t)^{10}$. The variance is",
  "o": [
   "2.1",
   "0.21",
   "7",
   "3"
  ],
  "a": 0,
  "w": "Binomial(10, 0.7): npq = 2.1."
 },
 {
  "q": "Chebyshev: if μ = 50 and σ = 5, then P(40 &lt; X &lt; 60) is at least",
  "o": [
   "0.75",
   "0.95",
   "0.89",
   "0.5"
  ],
  "a": 0,
  "w": "k = 2 gives 1 − 1/4 = 0.75."
 },
 {
  "q": "X is uniform on (0, 1). $Y = -2\\ln X$ has",
  "o": [
   "a normal distribution",
   "a uniform distribution on (0, 2)",
   "an exponential distribution with mean 2",
   "an exponential distribution with mean 1/2"
  ],
  "a": 2,
  "w": "F(y) = 1 − e^{−y/2}, so the pdf is (1/2)e^{−y/2}."
 },
 {
  "q": "X takes 1, 2, 3 with probabilities 0.2, 0.5, 0.3. Inverse transform with u = 0.73 gives",
  "o": [
   "It cannot be decided",
   "2",
   "3",
   "1"
  ],
  "a": 2,
  "w": "F(2) = 0.7 &lt; 0.73 ≤ F(3) = 1, so X = 3."
 },
 {
  "q": "The time until the 3rd arrival of a Poisson process with rate 2 has mean",
  "o": [
   "3",
   "6",
   "1.5",
   "0.67"
  ],
  "a": 2,
  "w": "It is Gamma(3, rate 2): mean k/λ = 3/2."
 },
 {
  "q": "n = 10, mean 52.3, s = 4, testing μ = 50 two-tailed at 5%. The decision is",
  "o": [
   "Reject: z = 2.3 &gt; 1.96",
   "Do not reject: t = 1.82 &lt; 2.262",
   "Do not reject: t = 0.58",
   "Reject: t = 1.82 &gt; 1.645"
  ],
  "a": 1,
  "w": "Small sample and unknown σ: t with 9 df, critical value 2.262."
 },
 {
  "q": "Cov(X, Y) = 0 always means X and Y are independent.",
  "o": [
   "False: zero covariance only rules out a linear relationship",
   "True",
   "True only if the means are 0",
   "True only for discrete variables"
  ],
  "a": 0,
  "w": "Independence implies zero covariance, not the other way round. Y = X² with X symmetric about 0 has zero covariance but depends on X."
 }
],
  exam: [
 {
  "q": "State and prove the memoryless property of the exponential distribution. A bulb's life is exponential with mean 800 h; it has burned for 300 h. Find the probability it burns at least 400 h more. (6 marks)",
  "m": 6,
  "ans": "<p>Property: $P(X &gt; s + t \\mid X &gt; s) = P(X &gt; t)$ for all $s, t \\ge 0$.</p><p>Proof: $\\dfrac{P(X &gt; s + t)}{P(X &gt; s)} = \\dfrac{e^{-\\lambda(s+t)}}{e^{-\\lambda s}} = e^{-\\lambda t}$.</p><p>Here $\\lambda = 1/800$: $P = e^{-400/800} = e^{-0.5} \\approx 0.6065$.</p>"
 },
 {
  "q": "X ~ U(0, 1). Find the pdf of $Y = -2\\ln X$ and identify it. Explain how this lets a computer simulate exponential waiting times. (6 marks)",
  "m": 6,
  "ans": "<p>$F_Y(y) = P(X \\ge e^{-y/2}) = 1 - e^{-y/2}$ for $y &gt; 0$, so $f_Y(y) = \\frac12e^{-y/2}$: exponential with mean 2.</p><p>In general $Y = -\\frac{1}{\\lambda}\\ln U$ is exponential with rate λ. A computer makes uniform numbers U and applies this formula: the inverse-transform method.</p>"
 },
 {
  "q": "For the joint pmf p(0,0) = 0.1, p(0,1) = 0.2, p(0,2) = 0.1, p(1,0) = 0.2, p(1,1) = 0.1, p(1,2) = 0.3, find Cov(X, Y) and the correlation coefficient. (6 marks)",
  "m": 6,
  "ans": "<p>E(X) = 0.6, E(Y) = 1.1, E(XY) = 0.7, so Cov = 0.7 − 0.66 = 0.04.</p><p>Var(X) = 0.6 − 0.36 = 0.24. E(Y²) = 0.3 + 1.6 = 1.9, so Var(Y) = 1.9 − 1.21 = 0.69.</p><p>$\\rho = \\dfrac{0.04}{\\sqrt{0.24 \\times 0.69}} = \\dfrac{0.04}{0.407} \\approx 0.098$: a very weak positive relationship.</p>"
 },
 {
  "q": "Jobs arrive as a Poisson process at 2 per minute. Find the distribution, mean and variance of the waiting time T until the 3rd job, and P(T ≤ 1). (6 marks)",
  "m": 6,
  "ans": "<p>T is the sum of 3 independent exponential(rate 2) gaps, so T ~ Gamma(3, rate 2): mean 1.5 min, variance 0.75.</p><p>$P(T \\le 1) = P(\\text{at least 3 arrivals in 1 min}) = 1 - e^{-2}(1 + 2 + 2) = 1 - 5e^{-2} \\approx 0.3233$.</p>"
 },
 {
  "q": "For x = 1, 2, 3, 4, 5 and y = 2, 4, 5, 4, 5, fit the regression line of y on x, find r, and test whether the correlation is significant at 5% using $t = r\\sqrt{n-2}/\\sqrt{1-r^2}$. (8 marks)",
  "m": 8,
  "ans": "<p>$\\hat y = 2.2 + 0.6x$; $r = 6/\\sqrt{60} = 0.775$.</p><p>$t = \\dfrac{0.775\\sqrt3}{\\sqrt{1 - 0.6}} = \\dfrac{1.342}{0.632} = 2.12$ with 3 df.</p><p>Critical $t_{0.025,3} = 3.182$. Since 2.12 &lt; 3.182, the correlation is not significant: five points are too few to be sure.</p>"
 }
]
});
