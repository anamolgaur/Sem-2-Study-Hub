COURSE.lessons.push({
  id: 'm2-1',
  mod: 2,
  title: 'Bernoulli and Binomial distributions',
  min: 45,
  hy: true,
  html: String.raw`
<p class="lead">The binomial distribution counts successes in a fixed number of independent yes/no trials. It is the most-asked distribution in CAT-1 (defective bulbs, logins, pipe failures), and Poisson, geometric and negative binomial are all built from the same Bernoulli trial.</p>

<div class="cards">
<div class="card2 blue"><b>Discrete (your slides' list)</b>Binomial, Poisson, Geometric, Negative binomial (plus Bernoulli, the one-trial case)</div>
<div class="card2 green"><b>Continuous</b>Uniform (rectangular), Exponential, Gamma, Weibull, Normal</div>
<div class="card2 amber"><b>Where they come from</b>All discrete ones count something about repeated Bernoulli trials or random events</div>
</div>

<h2>1. The Bernoulli trial</h2>
<div class="box def"><p class="t">Definition</p>
<p>A <b>Bernoulli trial</b> is one experiment with exactly two outcomes, <i>success</i> (coded 1) and <i>failure</i> (coded 0), with $P(\text{success})=p$ and $P(\text{failure})=q=1-p$. The random variable $X$ (1 or 0) is a <b>Bernoulli</b> variable, $X\sim\text{Bernoulli}(p)$.</p></div>
<div class="box formula"><p class="t">Bernoulli formulas</p>
$$P(X=x)=p^x q^{1-x},\quad x=0,1$$
$$E(X)=0\cdot q+1\cdot p=p,\qquad E(X^2)=p,\qquad V(X)=p-p^2=pq,\qquad M_X(t)=q+pe^t$$</div>
<svg class="fig" viewBox="0 0 460 210" role="img" aria-label="Bernoulli(p = 0.95): one login attempt"><line x1="40" y1="170" x2="440" y2="170" stroke="currentColor"/><line x1="40" y1="20" x2="40" y2="170" stroke="currentColor"/><rect x="70.0" y="162.9" width="140.0" height="7.1" class="s-red f-red" stroke-width="1.5"/><text x="140.0" y="184" text-anchor="middle" font-size="11" fill="currentColor">0 (fail)</text><text x="140.0" y="158.9" text-anchor="middle" font-size="10" class="t-mute">0.05</text><rect x="270.0" y="34.3" width="140.0" height="135.7" class="s-green f-green" stroke-width="1.5"/><text x="340.0" y="184" text-anchor="middle" font-size="11" fill="currentColor">1 (success)</text><text x="340.0" y="30.3" text-anchor="middle" font-size="10" class="t-mute">0.95</text><text x="40" y="14" font-size="12" class="t-acc">Bernoulli(p = 0.95): one login attempt</text><text x="40" y="202" font-size="11" class="t-mute">P(X=1) = p = 0.95, P(X=0) = q = 0.05</text></svg>
<div class="wex"><p class="lab">Worked example 1 (from your Module 2 tutorial sheet)</p>
<p class="q">A web application records whether a login attempt succeeds. $P(\text{success})=0.95$. Find (a) the probability of a successful login, (b) the mean, (c) the variance, (d) interpret them.</p>
<p class="sol">Solution</p>
<ol><li>Let $X=1$ if the login succeeds and $0$ otherwise. Then $X\sim\text{Bernoulli}(0.95)$.</li>
<li>(a) $P(X=1)=p=0.95$.</li>
<li>(b) $E(X)=p=0.95$.</li>
<li>(c) $V(X)=pq=0.95\times0.05=0.0475$, so $\sigma=\sqrt{0.0475}=0.2179$.</li>
<li>(d) Interpretation: over many attempts, 95% of logins succeed (the mean of a 0/1 variable is the long-run proportion of 1s). The small variance says the outcome is very predictable: almost every attempt succeeds.</li></ol>
<p class="ans">Answer: 0.95; mean 0.95; variance 0.0475.</p></div>

<h2>2. From Bernoulli to Binomial</h2>
<p>Repeat a Bernoulli trial $n$ times and count the successes. Your slides list the conditions:</p>
<div class="box def"><p class="t">Binomial conditions (from your slides)</p>
<ol><li>A <b>fixed number</b> $n$ of trials.</li>
<li>Each trial has only two outcomes and the <b>same</b> probability of success $p$.</li>
<li>The trials are <b>independent</b>.</li></ol>
<p>$X$ = number of successes in the $n$ trials. Notation $X\sim B(n,p)$. Applications: sampling inspection and quality control (defective / non-defective).</p></div>

<svg class="fig" viewBox="0 0 460 200" role="img" aria-label="Tree of three Bernoulli trials; the three paths with exactly two successes are highlighted">
<text x="20" y="16" font-size="12" class="t-acc">Why the nCx factor? n = 3 trials, paths with exactly 2 successes</text>
<circle cx="40" cy="105" r="6" class="d-acc"/>
<line x1="40" y1="105" x2="140" y2="60" class="s-green" stroke-width="2"/><line x1="40" y1="105" x2="140" y2="150" class="s-red" stroke-width="2"/>
<text x="80" y="72" font-size="11" class="t-green">S (p)</text><text x="80" y="146" font-size="11" class="t-red">F (q)</text>
<line x1="140" y1="60" x2="240" y2="38" class="s-green" stroke-width="2"/><line x1="140" y1="60" x2="240" y2="82" class="s-red" stroke-width="2"/>
<line x1="140" y1="150" x2="240" y2="128" class="s-green" stroke-width="2"/><line x1="140" y1="150" x2="240" y2="172" class="s-red" stroke-width="2"/>
<line x1="240" y1="38" x2="320" y2="30" class="s-green"/><line x1="240" y1="38" x2="320" y2="46" class="s-red"/>
<line x1="240" y1="82" x2="320" y2="74" class="s-green"/><line x1="240" y1="82" x2="320" y2="90" class="s-red"/>
<line x1="240" y1="128" x2="320" y2="120" class="s-green"/><line x1="240" y1="128" x2="320" y2="136" class="s-red"/>
<line x1="240" y1="172" x2="320" y2="164" class="s-green"/><line x1="240" y1="172" x2="320" y2="180" class="s-red"/>
<text x="326" y="34" font-size="11" fill="currentColor">SSS</text>
<rect x="322" y="38" width="120" height="14" rx="3" class="s-amber f-amber"/><text x="326" y="49" font-size="11" class="t-amber">SSF  p²q</text>
<rect x="322" y="66" width="120" height="14" rx="3" class="s-amber f-amber"/><text x="326" y="77" font-size="11" class="t-amber">SFS  p²q</text>
<text x="326" y="94" font-size="11" fill="currentColor">SFF</text>
<rect x="322" y="112" width="120" height="14" rx="3" class="s-amber f-amber"/><text x="326" y="123" font-size="11" class="t-amber">FSS  p²q</text>
<text x="326" y="140" font-size="11" fill="currentColor">FSF</text>
<text x="326" y="168" font-size="11" fill="currentColor">FFS</text><text x="326" y="184" font-size="11" fill="currentColor">FFF</text>
<text x="20" y="196" font-size="11" class="t-mute">3 amber paths, each with probability p²q, so P(X = 2) = 3C2 p² q</text>
</svg>

<div class="box formula"><p class="t">Binomial pmf, MGF, mean, variance</p>
$$P(X=x)=\binom{n}{x}p^xq^{\,n-x},\qquad x=0,1,2,\dots,n$$
$$M_X(t)=(q+pe^t)^n,\qquad E(X)=np,\qquad V(X)=npq,\qquad \sigma=\sqrt{npq}$$
<p>Since $q&lt;1$, the variance $npq$ is always <b>less than</b> the mean $np$ (a quick check that a claimed "binomial with mean 3, variance 4" is impossible).</p></div>

<h3>Derivation from the MGF (as on your slides)</h3>
<div class="steps">
<div class="st">$M_X(t)=E(e^{tX})=\sum_{x=0}^{n}e^{tx}\binom{n}{x}p^xq^{n-x}=\sum_{x=0}^{n}\binom{n}{x}(pe^t)^xq^{n-x}=(q+pe^t)^n$ by the binomial theorem.</div>
<div class="st">$\mu_1'=M'(0)=\big[n(q+pe^t)^{n-1}pe^t\big]_{t=0}=n(p+q)^{n-1}p=np$, since $p+q=1$.</div>
<div class="st">$M''(t)=np\big[(n-1)(q+pe^t)^{n-2}pe^{2t}+(q+pe^t)^{n-1}e^t\big]$, so $\mu_2'=M''(0)=np[(n-1)p+1]=n(n-1)p^2+np$.</div>
<div class="st">$V(X)=\mu_2'-(\mu_1')^2=n(n-1)p^2+np-n^2p^2=np-np^2=np(1-p)=npq$.</div>
</div>

<h3>Shape and mode</h3>
<svg class="fig" viewBox="0 0 460 210" role="img" aria-label="B(10, 0.5) is symmetric about np = 5"><line x1="40" y1="170" x2="440" y2="170" stroke="currentColor"/><line x1="40" y1="20" x2="40" y2="170" stroke="currentColor"/><rect x="45.5" y="169.5" width="25.5" height="0.5" class="s-purple f-purple" stroke-width="1.5"/><text x="58.2" y="184" text-anchor="middle" font-size="11" fill="currentColor">0</text><rect x="81.8" y="164.6" width="25.5" height="5.4" class="s-purple f-purple" stroke-width="1.5"/><text x="94.5" y="184" text-anchor="middle" font-size="11" fill="currentColor">1</text><rect x="118.2" y="145.6" width="25.5" height="24.4" class="s-purple f-purple" stroke-width="1.5"/><text x="130.9" y="184" text-anchor="middle" font-size="11" fill="currentColor">2</text><rect x="154.5" y="105.1" width="25.5" height="64.9" class="s-purple f-purple" stroke-width="1.5"/><text x="167.3" y="184" text-anchor="middle" font-size="11" fill="currentColor">3</text><rect x="190.9" y="56.4" width="25.5" height="113.6" class="s-purple f-purple" stroke-width="1.5"/><text x="203.6" y="184" text-anchor="middle" font-size="11" fill="currentColor">4</text><rect x="227.3" y="33.6" width="25.5" height="136.4" class="s-purple f-purple" stroke-width="1.5"/><text x="240.0" y="184" text-anchor="middle" font-size="11" fill="currentColor">5</text><text x="240.0" y="29.6" text-anchor="middle" font-size="10" class="t-mute">0.2461</text><rect x="263.6" y="56.4" width="25.5" height="113.6" class="s-purple f-purple" stroke-width="1.5"/><text x="276.4" y="184" text-anchor="middle" font-size="11" fill="currentColor">6</text><rect x="300.0" y="105.1" width="25.5" height="64.9" class="s-purple f-purple" stroke-width="1.5"/><text x="312.7" y="184" text-anchor="middle" font-size="11" fill="currentColor">7</text><rect x="336.4" y="145.6" width="25.5" height="24.4" class="s-purple f-purple" stroke-width="1.5"/><text x="349.1" y="184" text-anchor="middle" font-size="11" fill="currentColor">8</text><rect x="372.7" y="164.6" width="25.5" height="5.4" class="s-purple f-purple" stroke-width="1.5"/><text x="385.5" y="184" text-anchor="middle" font-size="11" fill="currentColor">9</text><rect x="409.1" y="169.5" width="25.5" height="0.5" class="s-purple f-purple" stroke-width="1.5"/><text x="421.8" y="184" text-anchor="middle" font-size="11" fill="currentColor">10</text><text x="40" y="14" font-size="12" class="t-acc">B(10, 0.5) is symmetric about np = 5</text><text x="40" y="202" font-size="11" class="t-mute">p = 0.5: symmetric; p below 0.5: skewed right; p above 0.5: skewed left</text></svg>
<ul>
<li>$p=0.5$: symmetric. $p&lt;0.5$: tail to the right (positively skewed). $p&gt;0.5$: tail to the left.</li>
<li>The most likely value (mode) is the integer part of $(n+1)p$; if $(n+1)p$ is a whole number there are two modes, $(n+1)p$ and $(n+1)p-1$.</li>
<li>Recurrence used to build tables fast: $P(x+1)=\dfrac{n-x}{x+1}\cdot\dfrac{p}{q}\,P(x)$.</li>
</ul>

<h2>3. Worked examples</h2>
<div class="wex"><p class="lab">Worked example 2 (from your class slides)</p>
<p class="q">The mean of a binomial distribution is 5 and its standard deviation is 2. Determine the distribution.</p>
<p class="sol">Solution</p>
<ol><li>$np=5$ and $\sqrt{npq}=2$, so $npq=4$.</li>
<li>Divide: $q=\dfrac{npq}{np}=\dfrac45$, so $p=1-q=\dfrac15$.</li>
<li>$n=\dfrac{5}{p}=25$.</li>
<li>$P(X=x)=\binom{25}{x}\left(\tfrac15\right)^x\left(\tfrac45\right)^{25-x},\ x=0,1,\dots,25$.</li></ol>
<p class="ans">Answer: $X\sim B(25,\,0.2)$.</p></div>

<div class="wex"><p class="lab">Worked example 3 (from your class slides)</p>
<p class="q">The mean and variance of a binomial distribution are 4 and 4/3. Find $P(X\ge1)$.</p>
<p class="sol">Solution</p>
<ol><li>$np=4$, $npq=\tfrac43$, so $q=\dfrac{4/3}{4}=\tfrac13$ and $p=\tfrac23$.</li>
<li>$n=4/p=6$.</li>
<li>$P(X\ge1)=1-P(X=0)=1-\binom60p^0q^6=1-\left(\tfrac13\right)^6=1-\tfrac{1}{729}$.</li>
<li>$=0.99863$.</li></ol>
<p class="ans">Answer: $P(X\ge1)=728/729=0.9986$.</p></div>
<div class="box danger"><p class="t">Slide check</p><p>The slide writes the answer as 0.998. The exact value is $728/729=0.99863$, which rounds to 0.9986 (or 0.999 to three places), not 0.998. Write 0.9986 in the exam.</p></div>

<div class="wex"><p class="lab">Worked example 4 (from your class slides)</p>
<p class="q">An irregular six-faced die is such that the probability that it gives 3 even numbers in 5 throws is twice the probability that it gives 2 even numbers in 5 throws. How many sets of exactly 5 throws can be expected to give no even number out of 2500 sets?</p>
<p class="sol">Solution</p>
<ol><li>$X$ = number of even numbers in 5 throws, $X\sim B(5,p)$.</li>
<li>$P(X=3)=2P(X=2)$: $\binom53p^3q^2=2\binom52p^2q^3$. Since $\binom53=\binom52=10$, this gives $p=2q=2(1-p)$, so $3p=2$, $p=\tfrac23$, $q=\tfrac13$.</li>
<li>$P(X=0)=q^5=\left(\tfrac13\right)^5=\tfrac1{243}$.</li>
<li>Expected number of sets $=N\cdot P(X=0)=2500/243=10.29$.</li></ol>
<p class="ans">Answer: about 10 sets.</p></div>

<div class="wex"><p class="lab">Worked example 5 (from your Module 2 tutorial sheet)</p>
<p class="q">A student attempts to log in to a university portal 10 times. $P(\text{success})=0.9$ on each attempt. Find (a) $P(\text{exactly 8 successes})$, (b) the mean, (c) the variance, (d) interpret.</p>
<p class="sol">Solution</p>
<ol><li>$X\sim B(10,\,0.9)$: fixed $n$, two outcomes, constant $p$, independent attempts.</li>
<li>(a) $P(X=8)=\binom{10}{8}(0.9)^8(0.1)^2=45\times0.430467\times0.01=0.1937$.</li>
<li>(b) $E(X)=np=9$. (c) $V(X)=npq=10(0.9)(0.1)=0.9$, $\sigma=0.949$.</li>
<li>(d) On average 9 of 10 attempts succeed; the SD of about 1 means results almost always lie between 8 and 10.</li></ol>
<p class="ans">Answer: 0.1937; 9; 0.9.</p></div>
<svg class="fig" viewBox="0 0 460 210" role="img" aria-label="B(10, 0.9): successful logins out of 10"><line x1="40" y1="170" x2="440" y2="170" stroke="currentColor"/><line x1="40" y1="20" x2="40" y2="170" stroke="currentColor"/><rect x="45.5" y="170.0" width="25.5" height="0.0" class="s-blue f-blue" stroke-width="1.5"/><text x="58.2" y="184" text-anchor="middle" font-size="11" fill="currentColor">0</text><rect x="81.8" y="170.0" width="25.5" height="0.0" class="s-blue f-blue" stroke-width="1.5"/><text x="94.5" y="184" text-anchor="middle" font-size="11" fill="currentColor">1</text><rect x="118.2" y="170.0" width="25.5" height="0.0" class="s-blue f-blue" stroke-width="1.5"/><text x="130.9" y="184" text-anchor="middle" font-size="11" fill="currentColor">2</text><rect x="154.5" y="170.0" width="25.5" height="0.0" class="s-blue f-blue" stroke-width="1.5"/><text x="167.3" y="184" text-anchor="middle" font-size="11" fill="currentColor">3</text><rect x="190.9" y="170.0" width="25.5" height="0.0" class="s-blue f-blue" stroke-width="1.5"/><text x="203.6" y="184" text-anchor="middle" font-size="11" fill="currentColor">4</text><rect x="227.3" y="169.5" width="25.5" height="0.5" class="s-blue f-blue" stroke-width="1.5"/><text x="240.0" y="184" text-anchor="middle" font-size="11" fill="currentColor">5</text><rect x="263.6" y="166.1" width="25.5" height="3.9" class="s-blue f-blue" stroke-width="1.5"/><text x="276.4" y="184" text-anchor="middle" font-size="11" fill="currentColor">6</text><rect x="300.0" y="149.8" width="25.5" height="20.2" class="s-blue f-blue" stroke-width="1.5"/><text x="312.7" y="184" text-anchor="middle" font-size="11" fill="currentColor">7</text><rect x="336.4" y="101.8" width="25.5" height="68.2" class="s-amber f-amber" stroke-width="1.5"/><text x="349.1" y="184" text-anchor="middle" font-size="11" fill="currentColor">8</text><text x="349.1" y="97.8" text-anchor="middle" font-size="10" class="t-mute">0.1937</text><rect x="372.7" y="33.6" width="25.5" height="136.4" class="s-blue f-blue" stroke-width="1.5"/><text x="385.5" y="184" text-anchor="middle" font-size="11" fill="currentColor">9</text><text x="385.5" y="29.6" text-anchor="middle" font-size="10" class="t-mute">0.3874</text><rect x="409.1" y="47.3" width="25.5" height="122.7" class="s-blue f-blue" stroke-width="1.5"/><text x="421.8" y="184" text-anchor="middle" font-size="11" fill="currentColor">10</text><text x="421.8" y="43.3" text-anchor="middle" font-size="10" class="t-mute">0.3487</text><text x="40" y="14" font-size="12" class="t-acc">B(10, 0.9): successful logins out of 10</text><text x="40" y="202" font-size="11" class="t-mute">amber bar: P(X = 8) = 0.1937; mean np = 9</text></svg>

<div class="wex"><p class="lab">Worked example 6 (asked in CAT-1 F1 2026-27, Q4)</p>
<p class="q">A large consignment of bulbs contains 25% defective bulbs. A random sample of 10 is inspected. Find the probability that (i) exactly 3 are defective, (ii) at most 3 are defective, (iii) all are good. Also find the expected number of good bulbs in a sample of 120.</p>
<p class="sol">Solution</p>
<ol><li>$X$ = number of defectives, $X\sim B(10,\,0.25)$ (success = defective).</li>
<li>(i) $P(X=3)=\binom{10}{3}(0.25)^3(0.75)^7=120\times0.015625\times0.133484=0.2503$.</li>
<li>(ii) $P(X\le3)=P(0)+P(1)+P(2)+P(3)=0.0563+0.1877+0.2816+0.2503=0.7759$.</li>
<li>(iii) All good means $X=0$: $(0.75)^{10}=0.0563$.</li>
<li>Good bulbs in 120: $Y\sim B(120,\,0.75)$, $E(Y)=120\times0.75=90$.</li></ol>
<p class="ans">Answer: 0.2503, 0.7759, 0.0563; 90 good bulbs expected.</p></div>
<svg class="fig" viewBox="0 0 460 210" role="img" aria-label="B(10, 0.25): defective bulbs in a sample of 10"><line x1="40" y1="170" x2="440" y2="170" stroke="currentColor"/><line x1="40" y1="20" x2="40" y2="170" stroke="currentColor"/><rect x="45.5" y="142.7" width="25.5" height="27.3" class="s-green f-green" stroke-width="1.5"/><text x="58.2" y="184" text-anchor="middle" font-size="11" fill="currentColor">0</text><rect x="81.8" y="79.1" width="25.5" height="90.9" class="s-green f-green" stroke-width="1.5"/><text x="94.5" y="184" text-anchor="middle" font-size="11" fill="currentColor">1</text><rect x="118.2" y="33.6" width="25.5" height="136.4" class="s-green f-green" stroke-width="1.5"/><text x="130.9" y="184" text-anchor="middle" font-size="11" fill="currentColor">2</text><rect x="154.5" y="48.8" width="25.5" height="121.2" class="s-green f-green" stroke-width="1.5"/><text x="167.3" y="184" text-anchor="middle" font-size="11" fill="currentColor">3</text><text x="167.3" y="44.8" text-anchor="middle" font-size="10" class="t-mute">0.2503</text><rect x="190.9" y="99.3" width="25.5" height="70.7" class="s-gray f-gray" stroke-width="1.5"/><text x="203.6" y="184" text-anchor="middle" font-size="11" fill="currentColor">4</text><rect x="227.3" y="141.7" width="25.5" height="28.3" class="s-gray f-gray" stroke-width="1.5"/><text x="240.0" y="184" text-anchor="middle" font-size="11" fill="currentColor">5</text><rect x="263.6" y="162.1" width="25.5" height="7.9" class="s-gray f-gray" stroke-width="1.5"/><text x="276.4" y="184" text-anchor="middle" font-size="11" fill="currentColor">6</text><rect x="300.0" y="168.5" width="25.5" height="1.5" class="s-gray f-gray" stroke-width="1.5"/><text x="312.7" y="184" text-anchor="middle" font-size="11" fill="currentColor">7</text><rect x="336.4" y="169.8" width="25.5" height="0.2" class="s-gray f-gray" stroke-width="1.5"/><text x="349.1" y="184" text-anchor="middle" font-size="11" fill="currentColor">8</text><rect x="372.7" y="170.0" width="25.5" height="0.0" class="s-gray f-gray" stroke-width="1.5"/><text x="385.5" y="184" text-anchor="middle" font-size="11" fill="currentColor">9</text><rect x="409.1" y="170.0" width="25.5" height="0.0" class="s-gray f-gray" stroke-width="1.5"/><text x="421.8" y="184" text-anchor="middle" font-size="11" fill="currentColor">10</text><text x="40" y="14" font-size="12" class="t-acc">B(10, 0.25): defective bulbs in a sample of 10</text><text x="40" y="202" font-size="11" class="t-mute">green bars: X at most 3 (total 0.7759); tallest bar at x = 2</text></svg>

<div class="wex"><p class="lab">Worked example 7 (asked in CAT-1 G1 2026-27, Q4)</p>
<p class="q">About 30% of pipework failures in chemical plants are caused by operator error. (a) Find the probability that out of the next 20 failures at least 10 are due to operator error. (b) Find the probability that no more than 4 of 20 are. (c) A plant has exactly 5 of 20 failures due to operator error. Does the 30% figure apply to it?</p>
<p class="sol">Solution</p>
<ol><li>$X\sim B(20,\,0.3)$, mean $np=6$, $\sigma=\sqrt{4.2}=2.05$.</li>
<li>(a) $P(X\ge10)=1-P(X\le9)=1-0.9520=0.0480$ (binomial table or sum of terms).</li>
<li>(b) $P(X\le4)=0.2375$.</li>
<li>(c) $P(X=5)=\binom{20}{5}(0.3)^5(0.7)^{15}=0.1789$, and $P(X\le5)=0.4164$. Five is close to the mean 6 and well within one SD, so 5 out of 20 is quite consistent with $p=0.3$: no reason to doubt the figure.</li></ol>
<p class="ans">Answer: 0.0480, 0.2375, yes the 30% figure is plausible.</p></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Using the binomial when trials are not independent or $p$ changes (drawing without replacement from a small lot is hypergeometric, not binomial).</li>
<li>"At most 3" means $X\le3$ (include 3); "fewer than 3" means $X\le2$; "at least 1" is fastest as $1-P(0)$.</li>
<li>Forgetting that success is whatever you count. In the bulb question success = defective, so "all good" is $X=0$.</li>
<li>Writing variance $=np$; it is $npq$. And SD is $\sqrt{npq}$, not $npq$.</li>
</ul></div>
<div class="box tip"><p class="t">Exam tip</p><p>CAT questions give 10 marks for a binomial question with three or four parts. Write: (1) define $X$ in words, (2) state $X\sim B(n,p)$ with values, (3) write the pmf, (4) substitute for each part, (5) one line of interpretation. Steps 1 to 3 alone usually earn 2 marks.</p></div>

<h2>4. Interactive: discrete distribution calculator</h2>
<div class="tool"><p class="tt">Discrete distribution calculator <span>Bernoulli, Binomial, Poisson, Geometric, Negative binomial</span></p>
<div class="row"><select data-x="dd"><option value="bin">Binomial B(n, p)</option><option value="ber">Bernoulli(p)</option><option value="poi">Poisson(λ)</option><option value="geo">Geometric(p): trial of first success</option><option value="nb">Negative binomial: trial of r-th success</option></select></div>
<div class="row"><label data-x="ln">n <input data-x="dn" type="number" value="10" min="1" max="500"></label>
<label data-x="lp">p <input data-x="dp" type="number" value="0.25" step="0.01" min="0" max="1"></label>
<label data-x="ll">λ <input data-x="dl" type="number" value="3" step="0.1" min="0.01"></label>
<label data-x="lr">r <input data-x="dr" type="number" value="4" min="1" max="100"></label>
<label>k <input data-x="dk" type="number" value="3" min="0"></label>
<button class="btn p" data-x="dgo">Compute</button></div>
<div class="out" data-x="dout"></div></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Bernoulli mean and variance</div><div class="bk">$p$ and $pq$</div></div>
<div class="flip"><div class="fr">Binomial pmf</div><div class="bk">$\binom nx p^xq^{n-x}$, $x=0,\dots,n$</div></div>
<div class="flip"><div class="fr">Binomial MGF</div><div class="bk">$(q+pe^t)^n$</div></div>
<div class="flip"><div class="fr">Binomial mean, variance</div><div class="bk">$np$, $npq$ (variance &lt; mean)</div></div>
<div class="flip"><div class="fr">Find $n,p$ from mean and variance</div><div class="bk">$q=\text{var}/\text{mean}$, $p=1-q$, $n=\text{mean}/p$</div></div>
<div class="flip"><div class="fr">Expected frequency of $x$ in $N$ sets</div><div class="bk">$N\cdot P(X=x)$</div></div>
<div class="flip"><div class="fr">Four binomial conditions</div><div class="bk">fixed $n$; two outcomes; constant $p$; independent trials</div></div>
<div class="flip"><div class="fr">Mode of $B(n,p)$</div><div class="bk">integer part of $(n+1)p$</div></div>
</div>
`,
  quiz: [
    {q: "A Bernoulli variable has p = 0.3. Its variance is", o: ["0.3", "0.21", "0.09", "0.7"], a: 1, w: "V = pq = 0.3 × 0.7 = 0.21."},
    {q: "Which situation is NOT binomial?", o: ["Number of heads in 20 tosses", "Number of defectives in 50 items from a huge lot with 2% defective", "Number of tosses until the first head", "Number of correct guesses on 10 four-option MCQs"], a: 2, w: "The number of trials is not fixed; that is geometric."},
    {q: "For $B(n,p)$, the MGF is", o: ["$(p+qe^t)^n$", "$(q+pe^t)^n$", "$e^{np(e^t-1)}$", "$pe^t/(1-qe^t)$"], a: 1, w: "Sum of $\\binom nx (pe^t)^x q^{n-x}$ is $(q+pe^t)^n$ by the binomial theorem."},
    {q: "A binomial distribution has mean 6 and variance 2. Then n is", o: ["9", "12", "18", "8"], a: 0, w: "q = 2/6 = 1/3, p = 2/3, n = 6/(2/3) = 9."},
    {q: "Can a binomial distribution have mean 4 and variance 5?", o: ["Yes, with p = 0.8", "Yes, with n = 20", "No, because the variance npq must be less than the mean np", "Only if n is large"], a: 2, w: "q = 5/4 > 1 is impossible."},
    {q: "X ~ B(10, 0.25). P(X = 0) equals", o: ["0.0563", "0.25", "0.75", "0.1877"], a: 0, w: "(0.75)^10 = 0.0563."},
    {q: "X ~ B(5, 0.5). P(X = 2) is", o: ["0.3125", "0.25", "0.5", "0.1563"], a: 0, w: "10 × (1/32) = 0.3125."},
    {q: "In 4 tosses of a fair coin, the probability of exactly 2 heads is", o: ["0.5", "0.375", "0.25", "0.0625"], a: 1, w: "6/16 = 0.375."},
    {q: "Out of 2500 sets the expected number with X = 0 is found by", o: ["2500 × P(X = 0)", "2500 / P(X = 0)", "P(X = 0) / 2500", "2500 × E(X)"], a: 0, w: "Expected frequency = N × probability."},
    {q: "The binomial distribution is symmetric when", o: ["n is large", "p = 0.5", "p is small", "n is even"], a: 1, w: "Only p = q = 0.5 makes the pmf symmetric for every n."},
    {q: "In the bulb question (25% defective, n = 10), 'all bulbs are good' corresponds to", o: ["X = 10", "X = 0", "X ≥ 1", "X ≤ 9"], a: 1, w: "X counts defectives, so all good means zero defectives."},
    {q: "The mode of B(10, 0.25) is", o: ["2", "2.5", "3", "0"], a: 0, w: "(n+1)p = 2.75, integer part 2. The tallest bar in the chart is at 2."},
    {q: "Spot the error: 'X ~ B(20, 0.3), so the standard deviation is npq = 4.2.'", o: ["npq should be 6", "4.2 is the variance; the SD is √4.2 = 2.05", "SD = np = 6", "No error"], a: 1, w: "npq is the variance."},
    {q: "Expected number of good bulbs in a sample of 120 when 25% are defective", o: ["30", "90", "120", "22.5"], a: 1, w: "np = 120 × 0.75."},
    {q: "The ratio P(x+1)/P(x) for a binomial is", o: ["$\\frac{n-x}{x+1}\\cdot\\frac pq$", "$\\frac{x+1}{n-x}\\cdot\\frac pq$", "$\\frac{\\lambda}{x+1}$", "$q$"], a: 0, w: "Divide consecutive pmf terms; λ/(x+1) is the Poisson ratio and q is the geometric ratio."}
  ],
  exam: [
    {q: "Derive the moment generating function of the binomial distribution and hence find its mean and variance.", m: 10, ans: String.raw`<p><b>MGF (4 marks).</b> $M_X(t)=E(e^{tX})=\sum_{x=0}^n e^{tx}\binom nx p^xq^{n-x}=\sum_{x=0}^n\binom nx(pe^t)^xq^{n-x}=(q+pe^t)^n$ by the binomial theorem $(a+b)^n=\sum\binom nx a^xb^{n-x}$.</p>
<p><b>Mean (3 marks).</b> $M'(t)=n(q+pe^t)^{n-1}pe^t$, so $\mu_1'=M'(0)=n(q+p)^{n-1}p=np$.</p>
<p><b>Variance (3 marks).</b> $M''(t)=np\left[(n-1)(q+pe^t)^{n-2}pe^{2t}+(q+pe^t)^{n-1}e^t\right]$, so $\mu_2'=np[(n-1)p+1]=n(n-1)p^2+np$.</p>
<p>$V(X)=\mu_2'-(\mu_1')^2=n(n-1)p^2+np-n^2p^2=np-np^2=npq$.</p>`},
    {q: "A large consignment of electrical bulbs contains 25% defective bulbs. A random sample of 10 bulbs is selected. Find the probability that (i) exactly 3 are defective, (ii) at most 3 are defective, (iii) all are good. Also find the expected number of good bulbs in a sample of 120. (Asked in CAT-1 F1 2026-27)", m: 10, ans: String.raw`<p>$X$ = number of defective bulbs in 10, $X\sim B(10,0.25)$, $P(X=x)=\binom{10}{x}(0.25)^x(0.75)^{10-x}$. (2 marks)</p>
<div class="tw"><table><tr><th>x</th><th>0</th><th>1</th><th>2</th><th>3</th></tr><tr><td>P(x)</td><td>0.0563</td><td>0.1877</td><td>0.2816</td><td>0.2503</td></tr></table></div>
<p>(i) $P(X=3)=120(0.25)^3(0.75)^7=0.2503$. (2 marks)</p>
<p>(ii) $P(X\le3)=0.0563+0.1877+0.2816+0.2503=0.7759$. (2 marks)</p>
<p>(iii) $P(X=0)=(0.75)^{10}=0.0563$. (2 marks)</p>
<p>Good bulbs $Y\sim B(120,0.75)$: $E(Y)=np=90$. (2 marks)</p>`},
    {q: "The mean and variance of a binomial distribution are 4 and 4/3 respectively. Find P(X ≥ 1) and P(X = 2).", m: 5, ans: String.raw`<p>$q=\frac{4/3}{4}=\frac13$, $p=\frac23$, $n=4/p=6$.</p>
<p>$P(X\ge1)=1-q^6=1-\frac1{729}=0.9986$.</p>
<p>$P(X=2)=\binom62\left(\frac23\right)^2\left(\frac13\right)^4=15\cdot\frac49\cdot\frac1{81}=\frac{60}{729}=0.0823$.</p>`},
    {q: "An irregular six-faced die is such that the probability of 3 even numbers in 5 throws is twice the probability of 2 even numbers in 5 throws. How many sets of exactly 5 throws can be expected to give no even number out of 2500 sets?", m: 10, ans: String.raw`<p>$X\sim B(5,p)$, $X$ = number of even faces. Given $P(3)=2P(2)$: $10p^3q^2=2\cdot10p^2q^3\Rightarrow p=2q\Rightarrow p=\frac23,\ q=\frac13$. (5 marks)</p>
<p>$P(X=0)=q^5=\frac1{243}$. (2 marks)</p>
<p>Expected number of sets $=2500\times\frac1{243}=10.29\approx10$. (3 marks)</p>`},
    {q: "Approximately 30% of all pipework failures in chemical plants are caused by operator error. (a) Find the probability that out of the next 20 failures at least 10 are due to operator error. (b) Find the probability that no more than 4 of 20 are. (c) For a particular plant exactly 5 of 20 failures are due to operator error. Does the 30% figure apply? Comment. (Asked in CAT-1 G1 2026-27)", m: 10, ans: String.raw`<p>$X\sim B(20,0.3)$, $E(X)=6$, $V(X)=4.2$, $\sigma=2.05$. (2 marks)</p>
<p>(a) $P(X\ge10)=1-\sum_{x=0}^{9}\binom{20}{x}(0.3)^x(0.7)^{20-x}=1-0.9520=0.0480$. (3 marks)</p>
<p>(b) $P(X\le4)=\sum_{x=0}^{4}\binom{20}x(0.3)^x(0.7)^{20-x}=0.0008+0.0068+0.0278+0.0716+0.1304=0.2375$. (3 marks)</p>
<p>(c) $P(X=5)=0.1789$ and $P(X\le5)=0.4164$. Observing 5 is close to the expected 6 (within half an SD), so it is not unusual: the 30% figure is plausible for this plant. (2 marks)</p>`},
    {q: "Define a Bernoulli trial. State the conditions under which the binomial distribution applies and give two engineering applications.", m: 5, ans: String.raw`<p>A Bernoulli trial has exactly two outcomes, success with probability $p$ and failure with probability $q=1-p$; $X=1$ or $0$, $P(X=x)=p^xq^{1-x}$, mean $p$, variance $pq$. (2 marks)</p>
<p>Binomial applies when (i) the number of trials $n$ is fixed, (ii) each trial has two outcomes with the same $p$, (iii) trials are independent; $X$ = number of successes. (2 marks)</p>
<p>Applications: number of defective items in a sample (quality control); number of packets lost out of $n$ sent; number of successful logins out of $n$ attempts. (1 mark)</p>`},
    {q: "Ten coins are tossed simultaneously. Find the probability of getting at least seven heads, and the expected number of throws (of all ten coins) out of 1024 that show at least seven heads.", m: 5, ans: String.raw`<p>$X\sim B(10,\frac12)$, $P(X=x)=\binom{10}x/1024$.</p>
<p>$P(X\ge7)=\frac{\binom{10}7+\binom{10}8+\binom{10}9+\binom{10}{10}}{1024}=\frac{120+45+10+1}{1024}=\frac{176}{1024}=0.1719$.</p>
<p>Expected number in 1024 throws $=1024\times0.1719=176$.</p>`}
  ],
  init: function (root) {
    var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
    var LF = [0];
    function lf(n) { for (var i = LF.length; i <= n; i++) LF[i] = LF[i - 1] + Math.log(i); return LF[n]; }
    function lc(n, k) { return lf(n) - lf(k) - lf(n - k); }
    function f4(v) { return v.toFixed(4); }
    function vis() {
      var d = q('dd').value;
      q('ln').style.display = d === 'bin' ? '' : 'none';
      q('lr').style.display = d === 'nb' ? '' : 'none';
      q('lp').style.display = d === 'poi' ? 'none' : '';
      q('ll').style.display = d === 'poi' ? '' : 'none';
    }
    function calc() {
      var out = q('dout'), d = q('dd').value;
      var n = Math.round(Number(q('dn').value)), p = Number(q('dp').value), lam = Number(q('dl').value), r = Math.round(Number(q('dr').value)), k = Math.round(Number(q('dk').value));
      if (!(k >= 0 && k <= 5000)) { out.textContent = 'k must be a whole number from 0 to 5000.'; return; }
      if (d !== 'poi' && !(p > 0 && p < 1)) { out.textContent = 'p must be strictly between 0 and 1.'; return; }
      var Q = 1 - p, pm, lo = 0, hi, mean, vr, name;
      if (d === 'bin' || d === 'ber') {
        if (d === 'ber') n = 1;
        if (!(n >= 1 && n <= 500)) { out.textContent = 'n must be from 1 to 500.'; return; }
        pm = function (x) { return (x < 0 || x > n) ? 0 : Math.exp(lc(n, x) + x * Math.log(p) + (n - x) * Math.log(Q)); };
        hi = n; mean = n * p; vr = n * p * Q; name = d === 'ber' ? 'Bernoulli(' + p + ')' : 'B(' + n + ', ' + p + ')';
      } else if (d === 'poi') {
        if (!(lam > 0 && lam <= 200)) { out.textContent = 'λ must be between 0 and 200.'; return; }
        pm = function (x) { return x < 0 ? 0 : Math.exp(-lam + x * Math.log(lam) - lf(x)); };
        hi = Math.ceil(lam + 5 * Math.sqrt(lam) + 3); mean = lam; vr = lam; name = 'Poisson(' + lam + ')';
      } else {
        if (d === 'geo') r = 1;
        if (!(r >= 1 && r <= 100)) { out.textContent = 'r must be from 1 to 100.'; return; }
        pm = function (x) { return x < r ? 0 : Math.exp(lc(x - 1, r - 1) + r * Math.log(p) + (x - r) * Math.log(Q)); };
        lo = r; mean = r / p; vr = r * Q / (p * p);
        hi = r; var c = pm(r); while (c < 0.995 && hi < r + 400) { hi++; c += pm(hi); }
        name = d === 'geo' ? 'Geometric(' + p + '), X = trial of first success' : 'Negative binomial(r = ' + r + ', p = ' + p + '), X = trial of r-th success';
      }
      var cdf = 0, x;
      for (x = lo; x <= k; x++) cdf += pm(x);
      if (cdf > 1) cdf = 1;
      var pk = pm(k), lt = Math.max(0, cdf - pk);
      var h = '<p><b>' + name + '</b></p><div class="tw"><table>' +
        '<tr><td class="l">P(X = ' + k + ')</td><td class="y"><b>' + f4(pk) + '</b></td><td class="l">P(X ≤ ' + k + ')</td><td class="g"><b>' + f4(cdf) + '</b></td></tr>' +
        '<tr><td class="l">P(X &lt; ' + k + ')</td><td>' + f4(lt) + '</td><td class="l">P(X ≥ ' + k + ')</td><td>' + f4(1 - lt) + '</td></tr>' +
        '<tr><td class="l">P(X &gt; ' + k + ')</td><td>' + f4(Math.max(0, 1 - cdf)) + '</td><td class="l">Mean</td><td class="b">' + f4(mean) + '</td></tr>' +
        '<tr><td class="l">Variance</td><td class="b">' + f4(vr) + '</td><td class="l">SD</td><td>' + f4(Math.sqrt(vr)) + '</td></tr></table></div>';
      if (hi - lo > 60) { var mid = Math.round(mean); lo = Math.max(lo, mid - 30); hi = lo + 60; }
      var nb = hi - lo + 1, mx = 0, vals = [];
      for (x = lo; x <= hi; x++) { var v = pm(x); vals.push(v); if (v > mx) mx = v; }
      var bw = 420 / nb, step = Math.ceil(nb / 15);
      var s = '<svg viewBox="0 0 460 190" class="fig" role="img" aria-label="Bar chart of the pmf"><line x1="30" y1="160" x2="455" y2="160" stroke="currentColor"/>';
      for (var i = 0; i < nb; i++) {
        var xv = lo + i, bh = mx > 0 ? 130 * vals[i] / mx : 0, bx = 32 + i * bw;
        var cl = xv === k ? 's-amber f-amber' : (xv < k ? 's-green f-green' : 's-blue f-blue');
        s += '<rect x="' + bx.toFixed(1) + '" y="' + (160 - bh).toFixed(1) + '" width="' + Math.max(1, bw * 0.75).toFixed(1) + '" height="' + bh.toFixed(1) + '" class="' + cl + '"/>';
        if (i % step === 0) s += '<text x="' + (bx + bw * 0.37).toFixed(1) + '" y="174" text-anchor="middle" fill="currentColor" font-size="10">' + xv + '</text>';
      }
      s += '<text x="30" y="188" font-size="10" class="t-mute">green: x &lt; k, amber: x = k (green + amber = P(X ≤ k)), blue: x &gt; k</text></svg>';
      out.innerHTML = h + s;
    }
    q('dd').addEventListener('change', function () { vis(); calc(); });
    q('dgo').addEventListener('click', calc);
    vis(); calc();
  }
});

COURSE.lessons.push({
  id: 'm2-2',
  mod: 2,
  title: 'Poisson distribution and the Poisson approximation to the binomial',
  min: 45,
  hy: true,
  html: String.raw`
<p class="lead">The Poisson distribution counts random events in a fixed interval of time or space: bugs per day, breakdowns per month, defective fuses in a box. It also replaces the binomial when $n$ is large and $p$ is small, which saves a lot of arithmetic.</p>

<div class="box def"><p class="t">Definition (from your slides)</p>
<p>A discrete random variable $X$ follows a <b>Poisson distribution</b> with parameter $\lambda&gt;0$ if
$$P(X=x)=\frac{e^{-\lambda}\lambda^x}{x!},\qquad x=0,1,2,\dots$$
$\lambda$ is the average number of events in the interval. Notation $X\sim P(\lambda)$.</p></div>

<h2>1. Poisson as a limit of the binomial</h2>
<p>Your slides state the conditions: (i) $n\to\infty$, (ii) $p\to0$, (iii) $np=\lambda$ stays finite, i.e. $p=\lambda/n$, $q=1-\lambda/n$.</p>
<div class="steps">
<div class="st">Start: $P(X=x)=\binom nx\left(\frac\lambda n\right)^x\left(1-\frac\lambda n\right)^{n-x}=\frac{n(n-1)\cdots(n-x+1)}{x!\,n^x}\lambda^x\left(1-\frac\lambda n\right)^{n}\left(1-\frac\lambda n\right)^{-x}$.</div>
<div class="st">$\dfrac{n(n-1)\cdots(n-x+1)}{n^x}=1\cdot\left(1-\frac1n\right)\cdots\left(1-\frac{x-1}n\right)\to1$ as $n\to\infty$ (x is fixed).</div>
<div class="st">$\left(1-\frac\lambda n\right)^n\to e^{-\lambda}$ (standard limit) and $\left(1-\frac\lambda n\right)^{-x}\to1$.</div>
<div class="st">Therefore $P(X=x)\to\dfrac{e^{-\lambda}\lambda^x}{x!}$: the Poisson pmf. In practice use it when $n\ge20$ and $p\le0.05$ (or $n\ge100$, $np\le10$).</div>
</div>
<svg class="fig" viewBox="0 0 460 210" role="img" aria-label="Binomial(200, 0.02) and Poisson(4) side by side"><line x1="40" y1="170" x2="440" y2="170" stroke="currentColor"/><rect x="44.0" y="158.0" width="13.8" height="12.0" class="s-blue f-blue"/><rect x="58.5" y="157.5" width="13.8" height="12.5" class="s-amber f-amber"/><text x="58.2" y="184" text-anchor="middle" font-size="11" fill="currentColor">0</text><rect x="80.4" y="121.1" width="13.8" height="48.9" class="s-blue f-blue"/><rect x="94.9" y="120.0" width="13.8" height="50.0" class="s-amber f-amber"/><text x="94.5" y="184" text-anchor="middle" font-size="11" fill="currentColor">1</text><rect x="116.7" y="70.6" width="13.8" height="99.4" class="s-blue f-blue"/><rect x="131.3" y="70.1" width="13.8" height="99.9" class="s-amber f-amber"/><text x="130.9" y="184" text-anchor="middle" font-size="11" fill="currentColor">2</text><rect x="153.1" y="36.1" width="13.8" height="133.9" class="s-blue f-blue"/><rect x="167.6" y="36.8" width="13.8" height="133.2" class="s-amber f-amber"/><text x="167.3" y="184" text-anchor="middle" font-size="11" fill="currentColor">3</text><rect x="189.5" y="35.4" width="13.8" height="134.6" class="s-blue f-blue"/><rect x="204.0" y="36.8" width="13.8" height="133.2" class="s-amber f-amber"/><text x="203.6" y="184" text-anchor="middle" font-size="11" fill="currentColor">4</text><rect x="225.8" y="62.4" width="13.8" height="107.6" class="s-blue f-blue"/><rect x="240.4" y="63.4" width="13.8" height="106.6" class="s-amber f-amber"/><text x="240.0" y="184" text-anchor="middle" font-size="11" fill="currentColor">5</text><rect x="262.2" y="98.6" width="13.8" height="71.4" class="s-blue f-blue"/><rect x="276.7" y="99.0" width="13.8" height="71.0" class="s-amber f-amber"/><text x="276.4" y="184" text-anchor="middle" font-size="11" fill="currentColor">6</text><rect x="298.5" y="129.6" width="13.8" height="40.4" class="s-blue f-blue"/><rect x="313.1" y="129.4" width="13.8" height="40.6" class="s-amber f-amber"/><text x="312.7" y="184" text-anchor="middle" font-size="11" fill="currentColor">7</text><rect x="334.9" y="150.1" width="13.8" height="19.9" class="s-blue f-blue"/><rect x="349.5" y="149.7" width="13.8" height="20.3" class="s-amber f-amber"/><text x="349.1" y="184" text-anchor="middle" font-size="11" fill="currentColor">8</text><rect x="371.3" y="161.3" width="13.8" height="8.7" class="s-blue f-blue"/><rect x="385.8" y="161.0" width="13.8" height="9.0" class="s-amber f-amber"/><text x="385.5" y="184" text-anchor="middle" font-size="11" fill="currentColor">9</text><rect x="407.6" y="166.6" width="13.8" height="3.4" class="s-blue f-blue"/><rect x="422.2" y="166.4" width="13.8" height="3.6" class="s-amber f-amber"/><text x="421.8" y="184" text-anchor="middle" font-size="11" fill="currentColor">10</text><text x="40" y="14" font-size="12" class="t-acc">Fuses: exact B(200, 0.02) (blue) vs Poisson(4) (amber)</text><text x="40" y="202" font-size="11" class="t-mute">The pairs almost match: P(X=4) is 0.1973 exact vs 0.1954 Poisson</text></svg>

<h2>2. MGF, mean and variance</h2>
<div class="box formula"><p class="t">Poisson formulas</p>
$$M_X(t)=e^{\lambda(e^t-1)},\qquad E(X)=\lambda,\qquad V(X)=\lambda,\qquad \sigma=\sqrt\lambda$$
<p>Recurrence: $P(x+1)=\dfrac{\lambda}{x+1}P(x)$, starting from $P(0)=e^{-\lambda}$. Mode: integer part of $\lambda$ (two modes $\lambda$ and $\lambda-1$ if $\lambda$ is a whole number).</p></div>
<div class="steps">
<div class="st">$M_X(t)=\sum_{x=0}^\infty e^{tx}\frac{e^{-\lambda}\lambda^x}{x!}=e^{-\lambda}\sum_{x=0}^\infty\frac{(\lambda e^t)^x}{x!}=e^{-\lambda}e^{\lambda e^t}=e^{\lambda(e^t-1)}$, using $\sum a^x/x!=e^a$.</div>
<div class="st">$M'(t)=e^{-\lambda}e^{\lambda e^t}\lambda e^t$, so $\mu_1'=M'(0)=\lambda$.</div>
<div class="st">$M''(t)=\lambda e^{-\lambda}\left[e^{\lambda e^t}e^t+e^t e^{\lambda e^t}\lambda e^t\right]$, so $\mu_2'=\lambda e^{-\lambda}[e^\lambda+\lambda e^\lambda]=\lambda+\lambda^2$.</div>
<div class="st">$V(X)=\mu_2'-(\mu_1')^2=\lambda^2+\lambda-\lambda^2=\lambda$. <b>Mean = variance = λ</b>: the hallmark of the Poisson.</div>
</div>

<div class="cards">
<div class="card2 teal"><b>Additive property</b>If $X\sim P(\lambda_1)$ and $Y\sim P(\lambda_2)$ are independent, $X+Y\sim P(\lambda_1+\lambda_2)$ (MGFs multiply).</div>
<div class="card2 blue"><b>Scaling the interval</b>Rate $\lambda$ per unit means mean $\lambda t$ in an interval of length $t$: 2 items/hour gives mean 6 in 3 hours.</div>
<div class="card2 amber"><b>Slide examples</b>alpha particles per interval, calls at an exchange, defectives in a packet of 100, misprints per page, road accidents per day</div>
</div>

<h2>3. Worked examples</h2>
<div class="wex"><p class="lab">Worked example 1 (from your class slides)</p>
<p class="q">The number of monthly breakdowns of a computer is Poisson with mean 1.8. Find the probability that the computer functions for a month (a) without a breakdown, (b) with only one breakdown, (c) with at least one breakdown.</p>
<p class="sol">Solution</p>
<ol><li>$X$ = breakdowns in a month, $X\sim P(1.8)$, $P(X=x)=e^{-1.8}(1.8)^x/x!$.</li>
<li>(a) $P(X=0)=e^{-1.8}=0.1653$.</li>
<li>(b) $P(X=1)=1.8e^{-1.8}=0.2975$.</li>
<li>(c) $P(X\ge1)=1-P(X=0)=0.8347$.</li></ol>
<p class="ans">Answer: 0.1653, 0.2975, 0.8347.</p></div>
<svg class="fig" viewBox="0 0 460 210" role="img" aria-label="Poisson(1.8): computer breakdowns in a month"><line x1="40" y1="170" x2="440" y2="170" stroke="currentColor"/><line x1="40" y1="20" x2="40" y2="170" stroke="currentColor"/><rect x="47.5" y="94.2" width="35.0" height="75.8" class="s-red f-red" stroke-width="1.5"/><text x="65.0" y="184" text-anchor="middle" font-size="11" fill="currentColor">0</text><text x="65.0" y="90.2" text-anchor="middle" font-size="10" class="t-mute">0.1653</text><rect x="97.5" y="33.6" width="35.0" height="136.4" class="s-blue f-blue" stroke-width="1.5"/><text x="115.0" y="184" text-anchor="middle" font-size="11" fill="currentColor">1</text><text x="115.0" y="29.6" text-anchor="middle" font-size="10" class="t-mute">0.2975</text><rect x="147.5" y="47.3" width="35.0" height="122.7" class="s-blue f-blue" stroke-width="1.5"/><text x="165.0" y="184" text-anchor="middle" font-size="11" fill="currentColor">2</text><rect x="197.5" y="96.4" width="35.0" height="73.6" class="s-blue f-blue" stroke-width="1.5"/><text x="215.0" y="184" text-anchor="middle" font-size="11" fill="currentColor">3</text><rect x="247.5" y="136.9" width="35.0" height="33.1" class="s-blue f-blue" stroke-width="1.5"/><text x="265.0" y="184" text-anchor="middle" font-size="11" fill="currentColor">4</text><rect x="297.5" y="158.1" width="35.0" height="11.9" class="s-blue f-blue" stroke-width="1.5"/><text x="315.0" y="184" text-anchor="middle" font-size="11" fill="currentColor">5</text><rect x="347.5" y="166.4" width="35.0" height="3.6" class="s-blue f-blue" stroke-width="1.5"/><text x="365.0" y="184" text-anchor="middle" font-size="11" fill="currentColor">6</text><rect x="397.5" y="169.1" width="35.0" height="0.9" class="s-blue f-blue" stroke-width="1.5"/><text x="415.0" y="184" text-anchor="middle" font-size="11" fill="currentColor">7</text><text x="40" y="14" font-size="12" class="t-acc">Poisson(1.8): computer breakdowns in a month</text><text x="40" y="202" font-size="11" class="t-mute">red: no breakdown, e^(-1.8) = 0.1653; all blue bars together = 0.8347</text></svg>

<div class="wex"><p class="lab">Worked example 2 (from your class slides)</p>
<p class="q">The probability that a fuse is defective is 2%. In a box of 200 fuses find the probability that (a) exactly 4 are defective, (b) more than 3 are defective.</p>
<p class="sol">Solution</p>
<ol><li>$n=200$ large, $p=0.02$ small, so use Poisson with $\lambda=np=4$.</li>
<li>(a) $P(X=4)=\dfrac{e^{-4}4^4}{4!}=\dfrac{256e^{-4}}{24}=0.1954$.</li>
<li>(b) $P(X&gt;3)=1-[P(0)+P(1)+P(2)+P(3)]=1-e^{-4}\left[1+4+8+\tfrac{64}6\right]=1-e^{-4}(23.667)=1-0.4335=0.5665$.</li>
<li>Check against the exact binomial: $P(X=4)=0.1973$, $P(X&gt;3)=0.5685$. The approximation is within 0.002.</li></ol>
<p class="ans">Answer: 0.1954 and 0.5665.</p></div>
<div class="box danger"><p class="t">Slide check</p><p>The slide shows 0.1952 for (a) and 0.5669 for (b). Recomputed: $256e^{-4}/24=0.19537$ and $1-23.6667e^{-4}=0.56653$. Use 0.1954 and 0.5665.</p></div>

<div class="wex"><p class="lab">Worked example 3 (CS scenario 1, from your Module 2 application slides and tutorial sheet)</p>
<p class="q">A software company observes an average of 3 bugs reported per day. Find (a) $P(\text{exactly 2 bugs tomorrow})$, (b) the mean, (c) the variance, (d) interpret.</p>
<p class="sol">Solution</p>
<ol><li>Bugs arrive at random, independently, at a constant average rate: $X\sim P(3)$.</li>
<li>(a) $P(X=2)=\dfrac{e^{-3}3^2}{2!}=4.5e^{-3}=0.2240$.</li>
<li>(b) $E(X)=\lambda=3$ bugs per day. (c) $V(X)=\lambda=3$, $\sigma=\sqrt3=1.732$.</li>
<li>(d) Over many days the team should expect 3 bugs per day on average; the SD of 1.73 shows real day-to-day variation (days with 1 or 5 bugs are common), so staffing should allow for more than 3.</li></ol>
<p class="ans">Answer: 0.2240; mean 3; variance 3.</p></div>
<svg class="fig" viewBox="0 0 460 210" role="img" aria-label="Poisson(3): bugs reported in a day"><line x1="40" y1="170" x2="440" y2="170" stroke="currentColor"/><line x1="40" y1="20" x2="40" y2="170" stroke="currentColor"/><rect x="45.5" y="139.7" width="25.5" height="30.3" class="s-teal f-teal" stroke-width="1.5"/><text x="58.2" y="184" text-anchor="middle" font-size="11" fill="currentColor">0</text><rect x="81.8" y="79.1" width="25.5" height="90.9" class="s-teal f-teal" stroke-width="1.5"/><text x="94.5" y="184" text-anchor="middle" font-size="11" fill="currentColor">1</text><rect x="118.2" y="33.6" width="25.5" height="136.4" class="s-amber f-amber" stroke-width="1.5"/><text x="130.9" y="184" text-anchor="middle" font-size="11" fill="currentColor">2</text><text x="130.9" y="29.6" text-anchor="middle" font-size="10" class="t-mute">0.2240</text><rect x="154.5" y="33.6" width="25.5" height="136.4" class="s-teal f-teal" stroke-width="1.5"/><text x="167.3" y="184" text-anchor="middle" font-size="11" fill="currentColor">3</text><text x="167.3" y="29.6" text-anchor="middle" font-size="10" class="t-mute">0.2240</text><rect x="190.9" y="67.7" width="25.5" height="102.3" class="s-teal f-teal" stroke-width="1.5"/><text x="203.6" y="184" text-anchor="middle" font-size="11" fill="currentColor">4</text><rect x="227.3" y="108.6" width="25.5" height="61.4" class="s-teal f-teal" stroke-width="1.5"/><text x="240.0" y="184" text-anchor="middle" font-size="11" fill="currentColor">5</text><rect x="263.6" y="139.3" width="25.5" height="30.7" class="s-teal f-teal" stroke-width="1.5"/><text x="276.4" y="184" text-anchor="middle" font-size="11" fill="currentColor">6</text><rect x="300.0" y="156.9" width="25.5" height="13.1" class="s-teal f-teal" stroke-width="1.5"/><text x="312.7" y="184" text-anchor="middle" font-size="11" fill="currentColor">7</text><rect x="336.4" y="165.1" width="25.5" height="4.9" class="s-teal f-teal" stroke-width="1.5"/><text x="349.1" y="184" text-anchor="middle" font-size="11" fill="currentColor">8</text><rect x="372.7" y="168.4" width="25.5" height="1.6" class="s-teal f-teal" stroke-width="1.5"/><text x="385.5" y="184" text-anchor="middle" font-size="11" fill="currentColor">9</text><rect x="409.1" y="169.5" width="25.5" height="0.5" class="s-teal f-teal" stroke-width="1.5"/><text x="421.8" y="184" text-anchor="middle" font-size="11" fill="currentColor">10</text><text x="40" y="14" font-size="12" class="t-acc">Poisson(3): bugs reported in a day</text><text x="40" y="202" font-size="11" class="t-mute">amber: P(X = 2) = 0.2240; bars at 2 and 3 are equal (0.2240)</text></svg>

<div class="wex"><p class="lab">Worked example 4 (asked in CAT-1 F1 2026-27, Q5a)</p>
<p class="q">On average a machine produces 2 items per hour, and the number produced is Poisson. Find the probability that it produces at least 3 items in 3 hours.</p>
<p class="sol">Solution</p>
<ol><li>Rate 2 per hour, so in 3 hours $\lambda=2\times3=6$.</li>
<li>$P(X\ge3)=1-[P(0)+P(1)+P(2)]=1-e^{-6}(1+6+18)=1-25e^{-6}$.</li>
<li>$=1-0.0620=0.9380$.</li></ol>
<p class="ans">Answer: 0.9380.</p></div>

<div class="wex"><p class="lab">Worked example 5 (asked in CAT-1 G1 2026-27, Q5a)</p>
<p class="q">The average number of field mice per acre in a 5-acre field is 12. Find the probability that fewer than 7 mice are found (i) on a given acre, (ii) on 2 of the next 3 acres inspected.</p>
<p class="sol">Solution</p>
<ol><li>$X\sim P(12)$ per acre. (i) $P(X&lt;7)=P(X\le6)=e^{-12}\sum_{x=0}^{6}\frac{12^x}{x!}=0.0458$.</li>
<li>(ii) Each acre is a Bernoulli trial with "success" = fewer than 7 mice, $p=0.0458$. For 3 acres, $Y\sim B(3,0.0458)$.</li>
<li>$P(Y=2)=\binom32(0.0458)^2(0.9542)=0.0060$.</li></ol>
<p class="ans">Answer: 0.0458 and 0.0060. (Poisson inside, binomial outside: a favourite combined question.)</p></div>

<div class="wex"><p class="lab">Worked example 6 (classic)</p>
<p class="q">If $X$ is Poisson with $P(X=1)=P(X=2)$, find $P(X=4)$ and $P(X=0)$.</p>
<p class="sol">Solution</p>
<ol><li>$\lambda e^{-\lambda}=\frac{\lambda^2e^{-\lambda}}{2}\Rightarrow\lambda=2$ (as $\lambda&gt;0$).</li>
<li>$P(X=4)=\frac{e^{-2}2^4}{24}=\frac{2e^{-2}}{3}=0.0902$; $P(X=0)=e^{-2}=0.1353$.</li></ol>
<p class="ans">Answer: 0.0902, 0.1353.</p></div>

<div class="tw"><table>
<tr><th class="l">Feature</th><th>Binomial $B(n,p)$</th><th>Poisson $P(\lambda)$</th></tr>
<tr><td class="l">Values</td><td>$0,1,\dots,n$</td><td>$0,1,2,\dots$ (no upper limit)</td></tr>
<tr><td class="l">Parameters</td><td>$n,p$</td><td>$\lambda$ only</td></tr>
<tr><td class="l">Mean vs variance</td><td class="b">variance &lt; mean</td><td class="g">variance = mean</td></tr>
<tr><td class="l">Typical use</td><td>successes in fixed trials</td><td>rare events in an interval</td></tr>
</table></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Not rescaling $\lambda$ for a different interval (2 per hour is $\lambda=6$ for 3 hours).</li>
<li>Writing $e^{\lambda}$ instead of $e^{-\lambda}$, or forgetting $x!$.</li>
<li>Using Poisson when events are not independent or the rate changes during the interval.</li>
<li>"Fewer than 7" is $X\le6$, not $X\le7$.</li>
</ul></div>
<div class="box tip"><p class="t">Exam tip</p><p>For "at least k" with small k, always go through the complement and list the terms with the common factor $e^{-\lambda}$ outside the bracket. Use the calculator in lesson m2-1 (choose Poisson) to check your answers.</p></div>

<div class="reveal"><button type="button" class="btn">Try: bugs over two days</button><div hidden><p>With 3 bugs per day, the number in two days is $P(6)$ by the additive property. $P(X\ge8)=1-\sum_{x=0}^7e^{-6}6^x/x!=0.2560$.</p></div></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Poisson pmf</div><div class="bk">$e^{-\lambda}\lambda^x/x!$, $x=0,1,2,\dots$</div></div>
<div class="flip"><div class="fr">Poisson MGF</div><div class="bk">$e^{\lambda(e^t-1)}$</div></div>
<div class="flip"><div class="fr">Mean and variance</div><div class="bk">both $\lambda$</div></div>
<div class="flip"><div class="fr">Limit conditions</div><div class="bk">$n\to\infty$, $p\to0$, $np=\lambda$ finite</div></div>
<div class="flip"><div class="fr">Recurrence</div><div class="bk">$P(x+1)=\frac{\lambda}{x+1}P(x)$</div></div>
<div class="flip"><div class="fr">Sum of independent Poissons</div><div class="bk">Poisson with $\lambda_1+\lambda_2$</div></div>
<div class="flip"><div class="fr">Rate 2 per hour, 3 hours</div><div class="bk">$\lambda=6$</div></div>
</div>
`,
  quiz: [
    {q: "For a Poisson variable, which is always true?", o: ["Mean > variance", "Mean = variance", "Mean < variance", "Variance = mean²"], a: 1, w: "Both equal λ."},
    {q: "The Poisson MGF is", o: ["$e^{\\lambda(e^t-1)}$", "$(q+pe^t)^\\lambda$", "$\\lambda/(\\lambda-t)$", "$e^{\\lambda t}$"], a: 0, w: "Derived from the exponential series."},
    {q: "X ~ P(3). P(X = 0) is", o: ["0.0498", "0.1494", "0.2240", "0.9502"], a: 0, w: "e^{-3} = 0.0498."},
    {q: "Calls arrive at 4 per minute (Poisson). The mean number in 30 seconds is", o: ["4", "2", "8", "0.5"], a: 1, w: "λt = 4 × 0.5."},
    {q: "Poisson approximates the binomial when", o: ["n small, p near 0.5", "n large, p small, np moderate", "p = 0.5", "n large, p near 1 only"], a: 1, w: "Rare events among many trials."},
    {q: "If P(X = 1) = P(X = 2) for a Poisson variable, λ equals", o: ["1", "2", "0.5", "4"], a: 1, w: "λe^{-λ} = λ²e^{-λ}/2 gives λ = 2."},
    {q: "200 fuses with 2% defective: the Poisson parameter is", o: ["0.02", "2", "4", "200"], a: 2, w: "np = 4."},
    {q: "X ~ P(1.8). P(X ≥ 1) is", o: ["0.1653", "0.8347", "0.2975", "0.5372"], a: 1, w: "1 − e^{-1.8}."},
    {q: "X ~ P(2), Y ~ P(3) independent. X + Y follows", o: ["P(5)", "P(6)", "B(5, 0.5)", "not Poisson"], a: 0, w: "Additive property: MGFs multiply, exponents add."},
    {q: "Which is least suitable for a Poisson model?", o: ["Typos per page", "Accidents per day at a junction", "Heads in 10 coin tosses", "Emails per minute at a server"], a: 2, w: "Fixed n = 10 and p = 0.5: binomial."},
    {q: "The recurrence relation for Poisson probabilities is", o: ["P(x+1) = λ P(x)/(x+1)", "P(x+1) = (x+1) P(x)/λ", "P(x+1) = q P(x)", "P(x+1) = λ P(x)"], a: 0, w: "Ratio of successive terms is λ/(x+1)."},
    {q: "The modes of P(3) are", o: ["3 only", "2 and 3", "3 and 4", "0"], a: 1, w: "λ is an integer, so λ − 1 and λ are both modes (0.2240 each)."},
    {q: "Spot the error: 'Mice average 12 per acre, so P(fewer than 7) = P(X ≤ 7).'", o: ["Should be P(X ≤ 6)", "Should be P(X ≥ 7)", "λ should be 60", "No error"], a: 0, w: "Fewer than 7 excludes 7."},
    {q: "For λ = 6, P(X ≥ 3) equals", o: ["1 − 25e^{-6}", "1 − 18e^{-6}", "25e^{-6}", "1 − 7e^{-6}"], a: 0, w: "1 − e^{-6}(1 + 6 + 18)."},
    {q: "A Poisson variable has standard deviation 2. Its mean is", o: ["2", "4", "√2", "16"], a: 1, w: "Variance = 4 = mean."}
  ],
  exam: [
    {q: "Derive the MGF of the Poisson distribution and hence show that its mean and variance are both equal to λ.", m: 10, ans: String.raw`<p>$M(t)=\sum_{x=0}^\infty e^{tx}\frac{e^{-\lambda}\lambda^x}{x!}=e^{-\lambda}\sum\frac{(\lambda e^t)^x}{x!}=e^{-\lambda}e^{\lambda e^t}=e^{\lambda(e^t-1)}$. (4 marks)</p>
<p>$M'(t)=\lambda e^te^{\lambda(e^t-1)}$, $\mu_1'=M'(0)=\lambda$. (2 marks)</p>
<p>$M''(t)=\lambda e^te^{\lambda(e^t-1)}+\lambda^2e^{2t}e^{\lambda(e^t-1)}$, $\mu_2'=\lambda+\lambda^2$. (2 marks)</p>
<p>$V(X)=\lambda+\lambda^2-\lambda^2=\lambda$. (2 marks)</p>`},
    {q: "Show that the Poisson distribution is a limiting case of the binomial distribution, stating the conditions.", m: 10, ans: String.raw`<p>Conditions: $n\to\infty$, $p\to0$, $np=\lambda$ finite. (2 marks)</p>
<p>$P(x)=\binom nx p^xq^{n-x}$ with $p=\lambda/n$: $P(x)=\frac{\lambda^x}{x!}\cdot\frac{n(n-1)\cdots(n-x+1)}{n^x}\cdot\left(1-\frac\lambda n\right)^n\left(1-\frac\lambda n\right)^{-x}$. (3 marks)</p>
<p>As $n\to\infty$: the middle fraction $=\prod_{i=0}^{x-1}(1-i/n)\to1$; $(1-\lambda/n)^n\to e^{-\lambda}$; $(1-\lambda/n)^{-x}\to1$. (4 marks)</p>
<p>Hence $P(x)\to e^{-\lambda}\lambda^x/x!$, the Poisson pmf. (1 mark)</p>`},
    {q: "If the probability of a defective fuse is 2%, find in a box of 200 fuses the probability that (a) exactly 4 are defective, (b) more than 3 are defective. Compare with the exact binomial values.", m: 10, ans: String.raw`<p>$\lambda=np=4$. (2 marks)</p>
<p>(a) $P(4)=e^{-4}4^4/4!=0.1954$. (3 marks)</p>
<p>(b) $P(X&gt;3)=1-e^{-4}(1+4+8+10.667)=1-0.4335=0.5665$. (3 marks)</p>
<p>Exact $B(200,0.02)$: $P(4)=0.1973$, $P(X&gt;3)=0.5685$; the Poisson values differ by only about 0.002, confirming the approximation. (2 marks)</p>`},
    {q: "A software company observes on average 3 bugs reported per day. (a) Find the probability of exactly 2 bugs tomorrow. (b) Find the mean and variance and interpret them. (c) Find the probability of at least one bug tomorrow. (d) Find the probability of at least 8 bugs in two days.", m: 10, ans: String.raw`<p>$X\sim P(3)$. (a) $P(2)=9e^{-3}/2=0.2240$. (3 marks)</p>
<p>(b) Mean = variance = 3, SD 1.73: on average 3 bugs a day, with noticeable day-to-day variation. (3 marks)</p>
<p>(c) $1-e^{-3}=0.9502$. (2 marks)</p>
<p>(d) Two days: $Y\sim P(6)$; $P(Y\ge8)=1-\sum_0^7e^{-6}6^y/y!=1-0.7440=0.2560$. (2 marks)</p>`},
    {q: "The average number of field mice per acre in a 5-acre wheat field is estimated to be 12. Find the probability that fewer than 7 field mice are found (i) on a given acre, (ii) on 2 of the next 3 acres inspected. (Asked in CAT-1 G1 2026-27)", m: 5, ans: String.raw`<p>(i) $X\sim P(12)$: $P(X\le6)=e^{-12}\left(1+12+72+288+864+2073.6+4147.2\right)=e^{-12}(7457.8)=0.0458$. (3 marks)</p>
<p>(ii) $Y\sim B(3,0.0458)$: $P(Y=2)=3(0.0458)^2(0.9542)=0.0060$. (2 marks)</p>`},
    {q: "On average a machine produces 2 items per hour; the number produced follows a Poisson distribution. What is the probability that the machine produces at least 3 items in 3 hours? (Asked in CAT-1 F1 2026-27)", m: 5, ans: String.raw`<p>$\lambda=2\times3=6$. $P(X\ge3)=1-e^{-6}(1+6+18)=1-25e^{-6}=1-0.0620=0.9380$.</p>`},
    {q: "In a packet of 10 blades, the probability that a blade is defective is 0.002. Using the Poisson distribution, find the approximate number of packets with no defective, one defective and two defective blades in a consignment of 10 000 packets.", m: 5, ans: String.raw`<p>$\lambda=np=10\times0.002=0.02$.</p>
<p>No defective: $10000e^{-0.02}=9802$. One: $10000(0.02)e^{-0.02}=196$. Two: $10000\frac{(0.02)^2}{2}e^{-0.02}=1.96\approx2$.</p>`}
  ]
});

COURSE.lessons.push({
  id: 'm2-3',
  mod: 2,
  title: 'Fitting binomial and Poisson distributions to data',
  min: 35,
  html: String.raw`
<p class="lead">"Fitting" means: assume the data come from a binomial (or Poisson) distribution, estimate its parameter from the sample mean, and compute the expected (theoretical) frequencies $N\cdot P(X=x)$. Your slides have one example of each; this is a standard 10-mark question and the first step of the chi-square goodness-of-fit test in Module 3.</p>

<div class="box def"><p class="t">Definition (from your slides)</p><p>Fitting a binomial distribution means assuming the given distribution is approximately binomial, finding its probability mass function, and then finding the theoretical frequencies. The same idea applies to the Poisson.</p></div>

<div class="cards">
<div class="card2 blue"><b>Binomial fit</b>$n$ = largest value of $x$. $\bar x=\frac{\sum fx}{\sum f}$. Set $np=\bar x$, so $p=\bar x/n$. Expected $f(x)=N\binom nx p^xq^{n-x}$.</div>
<div class="card2 green"><b>Poisson fit</b>$\lambda=\bar x$. Expected $f(x)=N\frac{e^{-\lambda}\lambda^x}{x!}$, built fast with $f(x+1)=\frac{\lambda}{x+1}f(x)$.</div>
<div class="card2 amber"><b>Quick sanity check</b>Binomial needs sample variance &lt; mean; Poisson needs variance ≈ mean. If not, expect a poor fit.</div>
</div>

<div class="box formula"><p class="t">Recipe</p>
<ol><li>Make columns $x$, $f$, $fx$. Find $N=\sum f$ and $\bar x=\sum fx/N$.</li>
<li>Estimate the parameter: binomial $p=\bar x/n$; Poisson $\lambda=\bar x$.</li>
<li>Expected frequencies $E(x)=N\cdot P(X=x)$ for every $x$ (use the recurrence).</li>
<li>Round to whole numbers so the total is still $N$ (adjust the largest one if rounding loses 1).</li></ol></div>

<h2>1. Fitting a binomial distribution</h2>
<div class="wex"><p class="lab">Worked example 1 (from your class slides)</p>
<p class="q">Fit a binomial distribution to: $x$: 0, 1, 2, 3, 4, 5, 6 with $f$: 5, 18, 28, 12, 7, 6, 4 (total 80).</p>
<p class="sol">Solution</p>
<ol><li>$n=6$ (largest $x$). $\sum fx=0+18+56+36+28+30+24=192$, $N=80$, $\bar x=192/80=2.4$.</li>
<li>$np=2.4\Rightarrow p=0.4$, $q=0.6$.</li>
<li>$E(x)=80\binom6x(0.4)^x(0.6)^{6-x}$: $E(0)=80(0.6)^6=3.73$.</li>
<li>Recurrence $E(x+1)=\frac{6-x}{x+1}\cdot\frac{0.4}{0.6}E(x)$: $3.73\to14.93\to24.88\to22.12\to11.06\to2.95\to0.33$.</li>
<li>Rounded: 4, 15, 25, 22, 11, 3, 0 (total 80).</li></ol>
<p class="ans">Answer: theoretical frequencies 4, 15, 25, 22, 11, 3, 0.</p></div>
<svg class="fig" viewBox="0 0 460 210" role="img" aria-label="Fitting B(6, 0.4) to 80 sets"><line x1="40" y1="170" x2="440" y2="170" stroke="currentColor"/><rect x="46.9" y="145.6" width="20.6" height="24.4" class="s-blue f-blue"/><rect x="68.6" y="151.8" width="20.6" height="18.2" class="s-green f-green"/><text x="68.0" y="184" text-anchor="middle" font-size="11" fill="currentColor">0</text><rect x="104.0" y="82.3" width="20.6" height="87.7" class="s-blue f-blue"/><rect x="125.7" y="97.3" width="20.6" height="72.7" class="s-green f-green"/><text x="125.1" y="184" text-anchor="middle" font-size="11" fill="currentColor">1</text><rect x="161.1" y="33.6" width="20.6" height="136.4" class="s-blue f-blue"/><rect x="182.9" y="48.8" width="20.6" height="121.2" class="s-green f-green"/><text x="182.3" y="184" text-anchor="middle" font-size="11" fill="currentColor">2</text><rect x="218.3" y="111.6" width="20.6" height="58.4" class="s-blue f-blue"/><rect x="240.0" y="62.3" width="20.6" height="107.7" class="s-green f-green"/><text x="239.4" y="184" text-anchor="middle" font-size="11" fill="currentColor">3</text><rect x="275.4" y="135.9" width="20.6" height="34.1" class="s-blue f-blue"/><rect x="297.1" y="116.1" width="20.6" height="53.9" class="s-green f-green"/><text x="296.6" y="184" text-anchor="middle" font-size="11" fill="currentColor">4</text><rect x="332.6" y="140.8" width="20.6" height="29.2" class="s-blue f-blue"/><rect x="354.3" y="155.6" width="20.6" height="14.4" class="s-green f-green"/><text x="353.7" y="184" text-anchor="middle" font-size="11" fill="currentColor">5</text><rect x="389.7" y="150.5" width="20.6" height="19.5" class="s-blue f-blue"/><rect x="411.4" y="168.4" width="20.6" height="1.6" class="s-green f-green"/><text x="410.9" y="184" text-anchor="middle" font-size="11" fill="currentColor">6</text><text x="40" y="14" font-size="12" class="t-acc">Fitting B(6, 0.4) to 80 sets</text><rect x="300" y="26" width="12" height="10" class="s-blue f-blue"/><text x="316" y="35" font-size="11" class="t-blue">observed f</text><rect x="300" y="42" width="12" height="10" class="s-green f-green"/><text x="316" y="51" font-size="11" class="t-green">expected N P(x)</text><text x="40" y="202" font-size="11" class="t-mute">fit is rough: observed has a fatter right tail (6 and 4 vs 2.95 and 0.33)</text></svg>
<div class="box note"><p class="t">Beyond the slides: is this a good fit?</p><p>The data's variance is $\sum f(x-\bar x)^2/N=2.29$, but a binomial with $n=6,p=0.4$ has $npq=1.44$. The data are more spread out than a binomial can be, which is why the observed 6 and 4 in the right tail are far above 2.95 and 0.33. Module 3's chi-square test measures this formally.</p></div>

<div class="wex"><p class="lab">Worked example 2 (standard textbook type)</p>
<p class="q">Five coins are tossed 320 times. The numbers of heads are: $x$: 0, 1, 2, 3, 4, 5; $f$: 14, 45, 80, 112, 61, 8. Fit a binomial distribution.</p>
<p class="sol">Solution</p>
<ol><li>$N=320$, $\sum fx=0+45+160+336+244+40=825$, $\bar x=2.578$.</li>
<li>$p=\bar x/5=0.5156$, $q=0.4844$.</li>
<li>$E(x)=320\binom5xp^xq^{5-x}$: 8.53, 45.41, 96.69, 102.92, 54.78, 11.66.</li>
<li>Rounded: 9, 45, 97, 103, 55, 11 (total 320).</li></ol>
<p class="ans">Answer: 9, 45, 97, 103, 55, 11. (If the coins are assumed fair, use $p=\tfrac12$ instead: $320/32=10,\,50,\,100,\,100,\,50,\,10$. Read the question: "fit" means estimate $p$ from data.)</p></div>

<h2>2. Fitting a Poisson distribution</h2>
<div class="wex"><p class="lab">Worked example 3 (from your class slides)</p>
<p class="q">Fit a Poisson distribution to: deaths 0, 1, 2, 3, 4 with frequency 122, 60, 15, 2, 1.</p>
<p class="sol">Solution</p>
<ol><li>$N=200$, $\sum fx=0+60+30+6+4=100$, $\lambda=\bar x=0.5$.</li>
<li>$E(0)=200e^{-0.5}=121.31$.</li>
<li>$E(1)=0.5\times121.31=60.65$; $E(2)=\frac{0.5}{2}\times60.65=15.16$; $E(3)=\frac{0.5}{3}\times15.16=2.53$; $E(4)=\frac{0.5}4\times2.53=0.32$.</li>
<li>Rounded: 121, 61, 15, 3, 0 (total 200).</li></ol>
<p class="ans">Answer: 121, 61, 15, 3, 0. Variance of the data is 0.52 ≈ mean 0.5, so a Poisson model is very reasonable.</p></div>
<svg class="fig" viewBox="0 0 460 210" role="img" aria-label="Fitting Poisson(0.5) to 200 observations"><line x1="40" y1="170" x2="440" y2="170" stroke="currentColor"/><rect x="49.6" y="33.6" width="28.8" height="136.4" class="s-blue f-blue"/><rect x="80.0" y="34.4" width="28.8" height="135.6" class="s-green f-green"/><text x="79.2" y="184" text-anchor="middle" font-size="11" fill="currentColor">0</text><rect x="129.6" y="102.9" width="28.8" height="67.1" class="s-blue f-blue"/><rect x="160.0" y="102.2" width="28.8" height="67.8" class="s-green f-green"/><text x="159.2" y="184" text-anchor="middle" font-size="11" fill="currentColor">1</text><rect x="209.6" y="153.2" width="28.8" height="16.8" class="s-blue f-blue"/><rect x="240.0" y="153.1" width="28.8" height="16.9" class="s-green f-green"/><text x="239.2" y="184" text-anchor="middle" font-size="11" fill="currentColor">2</text><rect x="289.6" y="167.8" width="28.8" height="2.2" class="s-blue f-blue"/><rect x="320.0" y="167.2" width="28.8" height="2.8" class="s-green f-green"/><text x="319.2" y="184" text-anchor="middle" font-size="11" fill="currentColor">3</text><rect x="369.6" y="168.9" width="28.8" height="1.1" class="s-blue f-blue"/><rect x="400.0" y="169.6" width="28.8" height="0.4" class="s-green f-green"/><text x="399.2" y="184" text-anchor="middle" font-size="11" fill="currentColor">4</text><text x="40" y="14" font-size="12" class="t-acc">Fitting Poisson(0.5) to 200 observations</text><rect x="300" y="26" width="12" height="10" class="s-blue f-blue"/><text x="316" y="35" font-size="11" class="t-blue">observed f</text><rect x="300" y="42" width="12" height="10" class="s-green f-green"/><text x="316" y="51" font-size="11" class="t-green">expected N P(x)</text><text x="40" y="202" font-size="11" class="t-mute">an excellent fit: 122 vs 121.3, 60 vs 60.7, 15 vs 15.2</text></svg>

<div class="wex"><p class="lab">Worked example 4 (standard textbook type)</p>
<p class="q">Mistakes per page in a 325-page book: 0: 211, 1: 90, 2: 19, 3: 5, 4: 0. Fit a Poisson distribution.</p>
<p class="sol">Solution</p>
<ol><li>$\sum fx=90+38+15=143$, $\lambda=143/325=0.44$.</li>
<li>$E(0)=325e^{-0.44}=209.31$, then $\times0.44\to92.10$, $\times0.22\to20.26$, $\times0.1467\to2.97$, $\times0.11\to0.33$.</li>
<li>Rounded: 209, 92, 20, 3, 1 (adjust the last to make the total 325, or report 0 and note the rounding).</li></ol>
<p class="ans">Answer: about 209, 92, 20, 3, 0 or 1.</p></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Dividing $\sum fx$ by the number of classes instead of $N=\sum f$.</li>
<li>Taking $n$ as $N$ in the binomial fit. $n$ is the number of trials per set (the largest $x$), $N$ is the number of sets.</li>
<li>Rounding each probability to 2 decimals before multiplying by $N$ (errors are multiplied by $N$). Keep 4 decimals.</li>
<li>Forgetting to state the fitted distribution, e.g. "$X\sim B(6,0.4)$" or "$X\sim P(0.5)$", before the table.</li>
</ul></div>
<div class="box tip"><p class="t">Exam tip</p><p>Present the answer as one table with columns $x$, $f$, $fx$, $P(x)$, expected frequency. Examiners give marks for the mean, the parameter, the pmf, and the table.</p></div>

<h2>3. Interactive: fit a distribution to your data</h2>
<div class="tool"><p class="tt">Distribution fitter <span>frequencies for x = 0, 1, 2, ... separated by commas</span></p>
<div class="row"><input data-x="ff" value="5,18,28,12,7,6,4" size="28"> <select data-x="fk"><option value="b">Binomial (n = largest x)</option><option value="p">Poisson</option></select> <button class="btn p" data-x="fgo">Fit</button></div>
<div class="out" data-x="fout"></div></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Binomial fit: p</div><div class="bk">$p=\bar x/n$, $n$ = largest $x$</div></div>
<div class="flip"><div class="fr">Poisson fit: λ</div><div class="bk">$\lambda=\bar x$</div></div>
<div class="flip"><div class="fr">Expected frequency</div><div class="bk">$N\times P(X=x)$</div></div>
<div class="flip"><div class="fr">Binomial recurrence</div><div class="bk">$E(x+1)=\frac{n-x}{x+1}\frac pq E(x)$</div></div>
<div class="flip"><div class="fr">Poisson recurrence</div><div class="bk">$E(x+1)=\frac{\lambda}{x+1}E(x)$</div></div>
<div class="flip"><div class="fr">Check before fitting Poisson</div><div class="bk">sample variance ≈ sample mean</div></div>
</div>
`,
  quiz: [
    {q: "When fitting a binomial distribution to frequency data, n is taken as", o: ["the total frequency N", "the largest value of x", "the number of classes minus one", "the mean"], a: 1, w: "n is the number of trials in each set."},
    {q: "Data: x = 0..6, Σf = 80, Σfx = 192. The fitted binomial p is", o: ["0.4", "2.4", "0.6", "0.24"], a: 0, w: "x̄ = 2.4, p = 2.4/6."},
    {q: "Poisson fit: Σf = 200, Σfx = 100. λ is", o: ["2", "0.5", "100", "200"], a: 1, w: "λ = x̄ = 100/200."},
    {q: "Expected frequency of x = 0 for a Poisson fit with N = 200, λ = 0.5", o: ["121.31", "100", "60.65", "200"], a: 0, w: "200e^{-0.5}."},
    {q: "If E(1) = 60.65 in a Poisson fit with λ = 0.5, then E(2) is", o: ["30.33", "15.16", "121.3", "7.58"], a: 1, w: "E(2) = (λ/2) E(1) = 0.25 × 60.65."},
    {q: "A data set has mean 2.4 and variance 2.29 with n = 6. A binomial fit will probably be", o: ["excellent", "poor, because a binomial with p = 0.4 has variance only 1.44", "impossible to compute", "the same as Poisson"], a: 1, w: "Variance far above npq signals a poor fit."},
    {q: "Which data suggests a Poisson model?", o: ["mean 3, variance 0.5", "mean 3, variance 3.1", "mean 3, variance 9", "mean 0, variance 1"], a: 1, w: "Mean ≈ variance."},
    {q: "In a binomial fit with n = 5, p = 0.5 and N = 320, the expected frequency of x = 0 is", o: ["10", "5", "32", "1"], a: 0, w: "320/32 = 10."},
    {q: "Expected frequencies should add up to", o: ["1", "N (up to rounding)", "n", "the mean"], a: 1, w: "They are N times probabilities that sum to 1."},
    {q: "Spot the error: 'x̄ = Σfx / (number of x values)'.", o: ["Should divide by N = Σf", "Should divide by n", "Should be Σf/Σx", "No error"], a: 0, w: "The mean of frequency data uses the total frequency."},
    {q: "The binomial recurrence for expected frequencies multiplies E(x) by", o: ["(n−x)p/((x+1)q)", "λ/(x+1)", "q", "(x+1)/(n−x)"], a: 0, w: "Ratio of successive binomial terms."},
    {q: "The step after fitting that decides whether the fit is acceptable is", o: ["the t-test", "the chi-square goodness-of-fit test", "the F-test", "ANOVA"], a: 1, w: "Module 3 compares observed and expected with χ²."}
  ],
  exam: [
    {q: "Fit a binomial distribution to the following data and compute the theoretical frequencies: x: 0 1 2 3 4 5 6; f: 5 18 28 12 7 6 4.", m: 10, ans: String.raw`<p>$N=80$, $\sum fx=192$, $\bar x=2.4$; $n=6$, $p=0.4$, $q=0.6$. (3 marks)</p>
<p>Fitted distribution: $P(x)=\binom6x(0.4)^x(0.6)^{6-x}$. (2 marks)</p>
<div class="tw"><table><tr><th>x</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr>
<tr><td>P(x)</td><td>0.0467</td><td>0.1866</td><td>0.3110</td><td>0.2765</td><td>0.1382</td><td>0.0369</td><td>0.0041</td></tr>
<tr><td>80 P(x)</td><td>3.73</td><td>14.93</td><td>24.88</td><td>22.12</td><td>11.06</td><td>2.95</td><td>0.33</td></tr>
<tr><td>rounded</td><td>4</td><td>15</td><td>25</td><td>22</td><td>11</td><td>3</td><td>0</td></tr></table></div>
<p>(5 marks for the table.)</p>`},
    {q: "Fit a Poisson distribution to the following data and calculate the theoretical frequencies: deaths 0 1 2 3 4; frequency 122 60 15 2 1.", m: 10, ans: String.raw`<p>$N=200$, $\sum fx=100$, $\lambda=0.5$. (3 marks)</p>
<p>$E(x)=200e^{-0.5}(0.5)^x/x!$. (2 marks)</p>
<p>$E(0)=121.31$, $E(1)=60.65$, $E(2)=15.16$, $E(3)=2.53$, $E(4)=0.32$; rounded 121, 61, 15, 3, 0. (5 marks)</p>`},
    {q: "Five coins are tossed 320 times. The number of heads observed: x: 0 1 2 3 4 5; f: 14 45 80 112 61 8. Fit a binomial distribution (estimate p from the data) and find the expected frequencies.", m: 10, ans: String.raw`<p>$\sum fx=825$, $\bar x=825/320=2.578$, $p=\bar x/5=0.5156$, $q=0.4844$. (4 marks)</p>
<p>$E(x)=320\binom5x(0.5156)^x(0.4844)^{5-x}$: 8.53, 45.41, 96.69, 102.92, 54.78, 11.66; rounded 9, 45, 97, 103, 55, 11. (6 marks)</p>`},
    {q: "Explain what is meant by fitting a theoretical distribution to observed data. How do you decide between a binomial and a Poisson fit?", m: 5, ans: String.raw`<p>Fitting: assume a model, estimate its parameter from the data (binomial: $p=\bar x/n$; Poisson: $\lambda=\bar x$), compute expected frequencies $N\cdot P(x)$ and compare them with observed ones. (3 marks)</p>
<p>Choice: binomial if there is a fixed number of trials per observation and sample variance &lt; mean; Poisson if counts have no fixed upper limit and variance ≈ mean (rare events). (2 marks)</p>`},
    {q: "The number of mistakes per page in a 325-page book: 0: 211, 1: 90, 2: 19, 3: 5, 4: 0. Fit a Poisson distribution.", m: 5, ans: String.raw`<p>$\lambda=143/325=0.44$. $E(0)=325e^{-0.44}=209.31$, $E(1)=92.10$, $E(2)=20.26$, $E(3)=2.97$, $E(4)=0.33$. Rounded: 209, 92, 20, 3, 0 (total 324 due to rounding; report the decimals too).</p>`}
  ],
  init: function (root) {
    var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
    function lf(n) { var s = 0; for (var i = 2; i <= n; i++) s += Math.log(i); return s; }
    function go() {
      var out = q('fout');
      var f = q('ff').value.split(',').map(function (s) { return Number(s.trim()); });
      if (f.length < 2 || f.length > 30 || f.some(function (v) { return !(v >= 0) || Math.floor(v) !== v; })) { out.textContent = 'Enter 2 to 30 whole-number frequencies separated by commas.'; return; }
      var N = 0, S = 0, i;
      for (i = 0; i < f.length; i++) { N += f[i]; S += i * f[i]; }
      if (N === 0) { out.textContent = 'Total frequency is zero.'; return; }
      var m = S / N, V = 0;
      for (i = 0; i < f.length; i++) V += f[i] * (i - m) * (i - m);
      V /= N;
      var n = f.length - 1, kind = q('fk').value, P = [], head;
      if (kind === 'b') {
        var p = m / n;
        if (!(p > 0 && p < 1)) { out.textContent = 'Mean gives p outside (0, 1).'; return; }
        for (i = 0; i <= n; i++) P.push(Math.exp(lf(n) - lf(i) - lf(n - i) + i * Math.log(p) + (n - i) * Math.log(1 - p)));
        head = 'Binomial: n = ' + n + ', p = x̄/n = ' + p.toFixed(4) + ', npq = ' + (n * p * (1 - p)).toFixed(3);
      } else {
        if (!(m > 0)) { out.textContent = 'Mean must be positive.'; return; }
        for (i = 0; i <= n; i++) P.push(Math.exp(-m + i * Math.log(m) - lf(i)));
        head = 'Poisson: λ = x̄ = ' + m.toFixed(4);
      }
      var h = '<p>N = ' + N + ', Σfx = ' + S + ', x̄ = ' + m.toFixed(4) + ', sample variance = ' + V.toFixed(4) + '</p><p><b>' + head + '</b></p><div class="tw"><table><tr><th>x</th><th>observed f</th><th>P(x)</th><th>expected N P(x)</th><th>rounded</th></tr>';
      var mx = 0;
      for (i = 0; i <= n; i++) { var E = N * P[i]; mx = Math.max(mx, E, f[i]); h += '<tr><td>' + i + '</td><td class="b">' + f[i] + '</td><td>' + P[i].toFixed(4) + '</td><td class="g">' + E.toFixed(2) + '</td><td>' + Math.round(E) + '</td></tr>'; }
      h += '</table></div>';
      var bw = 400 / (n + 1), s = '<svg viewBox="0 0 460 190" class="fig" role="img" aria-label="Observed and expected frequencies"><line x1="40" y1="160" x2="440" y2="160" stroke="currentColor"/>';
      for (i = 0; i <= n; i++) {
        var x0 = 40 + i * bw + bw * 0.12, h1 = 130 * f[i] / mx, h2 = 130 * N * P[i] / mx;
        s += '<rect x="' + x0.toFixed(1) + '" y="' + (160 - h1).toFixed(1) + '" width="' + (bw * 0.36).toFixed(1) + '" height="' + h1.toFixed(1) + '" class="s-blue f-blue"/>';
        s += '<rect x="' + (x0 + bw * 0.38).toFixed(1) + '" y="' + (160 - h2).toFixed(1) + '" width="' + (bw * 0.36).toFixed(1) + '" height="' + h2.toFixed(1) + '" class="s-green f-green"/>';
        s += '<text x="' + (x0 + bw * 0.37).toFixed(1) + '" y="174" text-anchor="middle" font-size="10" fill="currentColor">' + i + '</text>';
      }
      s += '<text x="40" y="188" font-size="10" class="t-mute">blue: observed, green: expected</text></svg>';
      out.innerHTML = h + s;
    }
    q('fgo').addEventListener('click', go);
    go();
  }
});

COURSE.lessons.push({
  id: 'm2-4',
  mod: 2,
  title: 'Geometric and Negative Binomial distributions (waiting for successes)',
  min: 40,
  hy: true,
  html: String.raw`
<p class="lead">Binomial fixes the number of trials and counts successes. Geometric and negative binomial do the opposite: they fix the number of successes (1, or $r$) and count the trials needed. Both came up in CAT-1 (Gabriel names, student pilot) and in the FAT (telephone answers).</p>

<div class="tw"><table>
<tr><th class="l">Distribution</th><th>What is fixed</th><th>What is random</th></tr>
<tr><td class="l">Binomial</td><td>number of trials $n$</td><td class="b">number of successes</td></tr>
<tr><td class="l">Geometric</td><td>1 success</td><td class="p">trial on which it happens</td></tr>
<tr><td class="l">Negative binomial</td><td>$r$ successes</td><td class="p">trial on which the $r$-th happens</td></tr>
</table></div>

<h2>1. Geometric distribution</h2>
<div class="box def"><p class="t">Definition</p><p>Independent Bernoulli trials with constant $P(\text{success})=p$ are performed until the first success. $X$ = the trial number on which the first success occurs. The first $x-1$ trials fail and trial $x$ succeeds:</p>
$$P(X=x)=q^{x-1}p,\qquad x=1,2,3,\dots$$</div>
<div class="box formula"><p class="t">Geometric formulas (trial-number form)</p>
$$E(X)=\frac1p,\qquad V(X)=\frac{q}{p^2},\qquad M_X(t)=\frac{pe^t}{1-qe^t}\ (qe^t&lt;1),\qquad P(X&gt;k)=q^k,\qquad P(X\le k)=1-q^k$$</div>
<div class="box note"><p class="t">The other form you may meet</p><p>Some books let $Y$ = number of <b>failures</b> before the first success: $P(Y=y)=q^yp$, $y=0,1,2,\dots$, $E(Y)=q/p$, $V(Y)=q/p^2$, $M_Y(t)=p/(1-qe^t)$. Note $Y=X-1$, so the variance is the same. Say clearly which one you use.</p></div>

<h3>Derivation of the mean</h3>
<div class="steps">
<div class="st">$E(X)=\sum_{x=1}^\infty xq^{x-1}p=p(1+2q+3q^2+\cdots)$.</div>
<div class="st">Since $\sum_{x\ge1}xq^{x-1}=\frac{d}{dq}\left(\frac1{1-q}\right)=\frac1{(1-q)^2}$, we get $E(X)=\frac p{p^2}=\frac1p$.</div>
<div class="st">Similarly $E[X(X-1)]=pq\sum x(x-1)q^{x-2}=\frac{2pq}{p^3}=\frac{2q}{p^2}$, so $E(X^2)=\frac{2q}{p^2}+\frac1p$ and $V(X)=\frac{2q}{p^2}+\frac1p-\frac1{p^2}=\frac{2q+p-1}{p^2}=\frac{q}{p^2}$.</div>
</div>

<div class="box key"><p class="t">Memoryless (lack of memory) property</p><p>$P(X&gt;m+n\mid X&gt;m)=\dfrac{q^{m+n}}{q^m}=q^n=P(X&gt;n)$. After $m$ failures the process "starts again": past failures do not make a success more likely. The geometric is the only discrete distribution with this property (the exponential is its continuous twin, lesson m2-5).</p></div>
<svg class="fig" viewBox="0 0 460 210" role="img" aria-label="Geometric(p = 0.4): call number of the first answer"><line x1="40" y1="170" x2="440" y2="170" stroke="currentColor"/><line x1="40" y1="20" x2="40" y2="170" stroke="currentColor"/><rect x="46.0" y="33.6" width="28.0" height="136.4" class="s-pink f-pink" stroke-width="1.5"/><text x="60.0" y="184" text-anchor="middle" font-size="11" fill="currentColor">1</text><text x="60.0" y="29.6" text-anchor="middle" font-size="10" class="t-mute">0.4</text><rect x="86.0" y="88.2" width="28.0" height="81.8" class="s-pink f-pink" stroke-width="1.5"/><text x="100.0" y="184" text-anchor="middle" font-size="11" fill="currentColor">2</text><text x="100.0" y="84.2" text-anchor="middle" font-size="10" class="t-mute">0.24</text><rect x="126.0" y="120.9" width="28.0" height="49.1" class="s-amber f-amber" stroke-width="1.5"/><text x="140.0" y="184" text-anchor="middle" font-size="11" fill="currentColor">3</text><text x="140.0" y="116.9" text-anchor="middle" font-size="10" class="t-mute">0.144</text><rect x="166.0" y="140.5" width="28.0" height="29.5" class="s-pink f-pink" stroke-width="1.5"/><text x="180.0" y="184" text-anchor="middle" font-size="11" fill="currentColor">4</text><rect x="206.0" y="152.3" width="28.0" height="17.7" class="s-pink f-pink" stroke-width="1.5"/><text x="220.0" y="184" text-anchor="middle" font-size="11" fill="currentColor">5</text><rect x="246.0" y="159.4" width="28.0" height="10.6" class="s-pink f-pink" stroke-width="1.5"/><text x="260.0" y="184" text-anchor="middle" font-size="11" fill="currentColor">6</text><rect x="286.0" y="163.6" width="28.0" height="6.4" class="s-pink f-pink" stroke-width="1.5"/><text x="300.0" y="184" text-anchor="middle" font-size="11" fill="currentColor">7</text><rect x="326.0" y="166.2" width="28.0" height="3.8" class="s-pink f-pink" stroke-width="1.5"/><text x="340.0" y="184" text-anchor="middle" font-size="11" fill="currentColor">8</text><rect x="366.0" y="167.7" width="28.0" height="2.3" class="s-pink f-pink" stroke-width="1.5"/><text x="380.0" y="184" text-anchor="middle" font-size="11" fill="currentColor">9</text><rect x="406.0" y="168.6" width="28.0" height="1.4" class="s-pink f-pink" stroke-width="1.5"/><text x="420.0" y="184" text-anchor="middle" font-size="11" fill="currentColor">10</text><text x="40" y="14" font-size="12" class="t-acc">Geometric(p = 0.4): call number of the first answer</text><text x="40" y="202" font-size="11" class="t-mute">amber: first answer on call 3 = (0.6)(0.6)(0.4) = 0.144; bars shrink by q = 0.6</text></svg>

<h2>2. Negative binomial distribution</h2>
<div class="box def"><p class="t">Definition</p><p>Trials continue until the $r$-th success. $X$ = the trial on which the $r$-th success occurs. The last trial must be a success, and the first $x-1$ trials contain exactly $r-1$ successes:</p>
$$P(X=x)=\binom{x-1}{r-1}p^rq^{\,x-r},\qquad x=r,r+1,r+2,\dots$$
<p>With $r=1$ this is the geometric distribution.</p></div>
<div class="box formula"><p class="t">Negative binomial formulas</p>
$$E(X)=\frac rp,\qquad V(X)=\frac{rq}{p^2},\qquad M_X(t)=\left(\frac{pe^t}{1-qe^t}\right)^r$$
<p>Reason: $X$ is the sum of $r$ independent geometric waiting times, so the mean and variance are $r$ times the geometric ones. Failures form: $Y=X-r$, $P(Y=y)=\binom{y+r-1}{r-1}p^rq^y$, $E(Y)=rq/p$.</p></div>
<svg class="fig" viewBox="0 0 460 210" role="img" aria-label="Negative binomial: attempt on which the 4th success comes (p = 0.8)"><line x1="40" y1="170" x2="440" y2="170" stroke="currentColor"/><line x1="40" y1="20" x2="40" y2="170" stroke="currentColor"/><rect x="46.7" y="33.6" width="31.1" height="136.4" class="s-purple f-purple" stroke-width="1.5"/><text x="62.2" y="184" text-anchor="middle" font-size="11" fill="currentColor">4</text><text x="62.2" y="29.6" text-anchor="middle" font-size="10" class="t-mute">0.4096</text><rect x="91.1" y="60.9" width="31.1" height="109.1" class="s-purple f-purple" stroke-width="1.5"/><text x="106.7" y="184" text-anchor="middle" font-size="11" fill="currentColor">5</text><text x="106.7" y="56.9" text-anchor="middle" font-size="10" class="t-mute">0.3277</text><rect x="135.6" y="115.5" width="31.1" height="54.5" class="s-amber f-amber" stroke-width="1.5"/><text x="151.1" y="184" text-anchor="middle" font-size="11" fill="currentColor">6</text><text x="151.1" y="111.5" text-anchor="middle" font-size="10" class="t-mute">0.1638</text><rect x="180.0" y="148.2" width="31.1" height="21.8" class="s-purple f-purple" stroke-width="1.5"/><text x="195.6" y="184" text-anchor="middle" font-size="11" fill="currentColor">7</text><rect x="224.4" y="162.4" width="31.1" height="7.6" class="s-purple f-purple" stroke-width="1.5"/><text x="240.0" y="184" text-anchor="middle" font-size="11" fill="currentColor">8</text><rect x="268.9" y="167.6" width="31.1" height="2.4" class="s-purple f-purple" stroke-width="1.5"/><text x="284.4" y="184" text-anchor="middle" font-size="11" fill="currentColor">9</text><rect x="313.3" y="169.3" width="31.1" height="0.7" class="s-purple f-purple" stroke-width="1.5"/><text x="328.9" y="184" text-anchor="middle" font-size="11" fill="currentColor">10</text><rect x="357.8" y="169.8" width="31.1" height="0.2" class="s-purple f-purple" stroke-width="1.5"/><text x="373.3" y="184" text-anchor="middle" font-size="11" fill="currentColor">11</text><rect x="402.2" y="169.9" width="31.1" height="0.1" class="s-purple f-purple" stroke-width="1.5"/><text x="417.8" y="184" text-anchor="middle" font-size="11" fill="currentColor">12</text><text x="40" y="14" font-size="12" class="t-acc">Negative binomial: attempt on which the 4th success comes (p = 0.8)</text><text x="40" y="202" font-size="11" class="t-mute">amber: 4th success on attempt 6 = 0.1638; mean r/p = 5 attempts</text></svg>

<h2>3. Worked examples</h2>
<div class="wex"><p class="lab">Worked example 1 (from your Module 2 tutorial sheet)</p>
<p class="q">A network engineer sends packets until the first successful transmission; $P(\text{success})=0.8$ each time. Find (a) the probability that the first success is on the 3rd transmission, (b) the mean, (c) the variance, (d) interpret.</p>
<p class="sol">Solution</p>
<ol><li>$X\sim\text{Geometric}(0.8)$, $P(X=x)=(0.2)^{x-1}(0.8)$.</li>
<li>(a) $P(X=3)=(0.2)^2(0.8)=0.032$.</li>
<li>(b) $E(X)=1/p=1.25$ transmissions. (c) $V(X)=q/p^2=0.2/0.64=0.3125$.</li>
<li>(d) On average the first success needs 1.25 attempts: most packets go through first time, and the low variance shows long retry chains are rare ($P(X&gt;3)=0.2^3=0.008$).</li></ol>
<p class="ans">Answer: 0.032; 1.25; 0.3125.</p></div>

<div class="wex"><p class="lab">Worked example 2 (from your Module 2 tutorial sheet)</p>
<p class="q">A server attempts secure connections; $P(\text{success})=0.8$ per attempt. Find (a) the probability that the 4th successful connection occurs on the 6th attempt, (b) the mean, (c) the variance, (d) interpret.</p>
<p class="sol">Solution</p>
<ol><li>$X$ = attempt of the 4th success, $r=4$, $p=0.8$.</li>
<li>(a) $P(X=6)=\binom{5}{3}(0.8)^4(0.2)^2=10\times0.4096\times0.04=0.1638$.</li>
<li>(b) $E(X)=r/p=5$ attempts. (c) $V(X)=rq/p^2=4(0.2)/0.64=1.25$, SD $1.118$.</li>
<li>(d) Four successful connections need 5 attempts on average (one wasted attempt), usually between 4 and 6.</li></ol>
<p class="ans">Answer: 0.1638; 5; 1.25.</p></div>

<div class="wex"><p class="lab">Worked example 3 (asked in CAT-1 F1 2026-27, Q5b)</p>
<p class="q">A dance class has 11 students, 5 of whom are named Gabriel. The master calls out names at random (independent, equally likely) until he identifies a student who is not Gabriel. Find the probability that this happens on the 4th call.</p>
<p class="sol">Solution</p>
<ol><li>Success = non-Gabriel, $p=6/11$, $q=5/11$; $X$ = call number of the first success, geometric.</li>
<li>$P(X=4)=q^3p=\left(\frac5{11}\right)^3\frac6{11}=\frac{750}{14641}=0.0512$.</li></ol>
<p class="ans">Answer: 0.0512.</p></div>
<div class="box danger"><p class="t">Answer-key check</p><p>The CAT-1 F1 answer key writes the pmf as $(5/11)^x(6/11),\ x\ge1$ but then (correctly) uses $(5/11)^3(6/11)$ for the 4th call. The consistent pmf is $P(X=x)=(5/11)^{x-1}(6/11)$ for $x\ge1$ (or $(5/11)^x(6/11)$ for $x\ge0$ failures).</p></div>

<div class="wex"><p class="lab">Worked example 4 (asked in CAT-1 G1 2026-27, Q5b)</p>
<p class="q">The probability that a student pilot passes the written test is 0.7. Find the probability that a student passes (i) on the third try, (ii) before the fourth try.</p>
<p class="sol">Solution</p>
<ol><li>Geometric with $p=0.7$, $q=0.3$.</li>
<li>(i) $P(X=3)=(0.3)^2(0.7)=0.063$.</li>
<li>(ii) $P(X\le3)=1-q^3=1-0.027=0.973$ (check: $0.7+0.21+0.063=0.973$).</li></ol>
<p class="ans">Answer: 0.063 and 0.973.</p></div>

<div class="wex"><p class="lab">Worked example 5 (asked in FAT F1 Nov 2026, Q3)</p>
<p class="q">A telephone interviewer finds that a call made between 2.30 and 5.30 pm is answered with probability 0.40. Assuming a Bernoulli process, find (i) the probability that the 10th answer comes on the 20th call, (ii) the probability that the first answer comes on the 3rd call, (iii) the expected number of calls needed to obtain seven answers.</p>
<p class="sol">Solution</p>
<ol><li>(i) Negative binomial, $r=10$, $p=0.4$: $P(X=20)=\binom{19}{9}(0.4)^{10}(0.6)^{10}=92378\times(0.4)^{10}(0.6)^{10}=0.0586$.</li>
<li>(ii) Geometric: $P(X=3)=(0.6)^2(0.4)=0.144$.</li>
<li>(iii) $E(X)=r/p=7/0.4=17.5$ calls.</li></ol>
<p class="ans">Answer: 0.0586; 0.144; 17.5 calls.</p></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Using $\binom{x}{r}$ instead of $\binom{x-1}{r-1}$: the last trial is fixed as a success, so only the first $x-1$ trials are arranged.</li>
<li>Mixing the two forms: if $X$ counts trials, mean is $1/p$ (or $r/p$); if it counts failures, mean is $q/p$ (or $rq/p$).</li>
<li>Thinking "I failed 5 times so success is due": the memoryless property says the chance is still $p$.</li>
<li>Using binomial for "the 10th answer on the 20th call": binomial $\binom{20}{10}$ would allow the 20th call to be a failure.</li>
</ul></div>
<div class="box tip"><p class="t">Exam tip</p><p>Key phrase test: "exactly k successes in n trials" is binomial; "first success on trial x" is geometric; "k-th success on trial x" is negative binomial. Use the calculator in lesson m2-1 (geometric and negative binomial options) to check.</p></div>

<div class="reveal"><button type="button" class="btn">Try: logins</button><div hidden><p>Login succeeds with $p=0.6$. Probability the 3rd successful login is on the 5th attempt: $\binom42(0.6)^3(0.4)^2=6\times0.216\times0.16=0.2074$.</p></div></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Geometric pmf (trials)</div><div class="bk">$q^{x-1}p$, $x=1,2,\dots$</div></div>
<div class="flip"><div class="fr">Geometric mean, variance</div><div class="bk">$1/p$, $q/p^2$</div></div>
<div class="flip"><div class="fr">$P(X&gt;k)$ for geometric</div><div class="bk">$q^k$</div></div>
<div class="flip"><div class="fr">Negative binomial pmf</div><div class="bk">$\binom{x-1}{r-1}p^rq^{x-r}$, $x\ge r$</div></div>
<div class="flip"><div class="fr">NB mean, variance</div><div class="bk">$r/p$, $rq/p^2$</div></div>
<div class="flip"><div class="fr">Memoryless (discrete)</div><div class="bk">$P(X&gt;m+n\mid X&gt;m)=P(X&gt;n)$</div></div>
<div class="flip"><div class="fr">Geometric MGF</div><div class="bk">$pe^t/(1-qe^t)$</div></div>
</div>
`,
  quiz: [
    {q: "X is the trial of the first success with p = 0.25. E(X) is", o: ["0.25", "3", "4", "12"], a: 2, w: "1/p = 4."},
    {q: "For geometric X (trial form), V(X) equals", o: ["q/p", "q/p²", "1/p²", "pq"], a: 1, w: "V = q/p² in both forms."},
    {q: "P(first success on 3rd trial) with p = 0.7 is", o: ["0.063", "0.147", "0.343", "0.7"], a: 0, w: "0.3² × 0.7."},
    {q: "For geometric X, P(X > 4) equals", o: ["q⁴", "p⁴", "1 − q⁴", "q³p"], a: 0, w: "First four trials all fail."},
    {q: "The negative binomial pmf for the r-th success on trial x is", o: ["$\\binom{x}{r}p^rq^{x-r}$", "$\\binom{x-1}{r-1}p^rq^{x-r}$", "$\\binom{x-1}{r}p^rq^{x-r}$", "$\\binom{x}{r-1}p^{r}q^{x}$"], a: 1, w: "Last trial is a success; arrange r − 1 successes in the first x − 1 trials."},
    {q: "Expected number of calls to obtain 7 answers when p = 0.4", o: ["2.8", "17.5", "10.5", "7"], a: 1, w: "r/p = 7/0.4."},
    {q: "Which distribution has the memoryless property among discrete ones?", o: ["Binomial", "Poisson", "Geometric", "Negative binomial with r = 3"], a: 2, w: "P(X > m+n | X > m) = q^n = P(X > n)."},
    {q: "With p = 6/11, the probability that the first non-Gabriel is the 4th call is", o: ["(6/11)³(5/11)", "(5/11)³(6/11)", "(5/11)⁴", "4(5/11)³(6/11)"], a: 1, w: "Three failures then a success."},
    {q: "NB with r = 4, p = 0.8: P(4th success on 6th attempt) is", o: ["0.1638", "0.2458", "0.4096", "0.0819"], a: 0, w: "C(5,3)(0.8)^4(0.2)^2 = 0.1638."},
    {q: "Negative binomial with r = 1 is", o: ["binomial", "Poisson", "geometric", "Bernoulli"], a: 2, w: "Waiting for one success."},
    {q: "If Y counts failures before the first success, E(Y) is", o: ["1/p", "q/p", "p/q", "q/p²"], a: 1, w: "Y = X − 1, so E(Y) = 1/p − 1 = q/p."},
    {q: "Spot the error: 'P(10th answer on 20th call) = C(20,10)(0.4)^10(0.6)^10'.", o: ["Should be C(19,9)", "Should be C(20,9)", "Exponents wrong", "No error"], a: 0, w: "The 20th call must be the 10th answer, so only 19 calls are arranged."},
    {q: "Variance of NB with r = 5, p = 0.5 (trials form)", o: ["10", "5", "2.5", "20"], a: 0, w: "rq/p² = 5 × 0.5 / 0.25 = 10."},
    {q: "A student pilot passes with p = 0.7. P(pass before the 4th try) is", o: ["0.027", "0.973", "0.343", "0.063"], a: 1, w: "1 − 0.3³."}
  ],
  exam: [
    {q: "Define the geometric distribution. Derive its mean and variance and prove its memoryless property.", m: 10, ans: String.raw`<p>$P(X=x)=q^{x-1}p$, $x=1,2,\dots$: $X$ = trial number of the first success in independent Bernoulli($p$) trials. (2 marks)</p>
<p>Mean: $E(X)=p\sum xq^{x-1}=p/(1-q)^2=1/p$. (3 marks)</p>
<p>$E[X(X-1)]=pq\sum x(x-1)q^{x-2}=pq\cdot\frac{2}{(1-q)^3}=\frac{2q}{p^2}$; $V(X)=\frac{2q}{p^2}+\frac1p-\frac1{p^2}=\frac q{p^2}$. (3 marks)</p>
<p>$P(X&gt;k)=q^k$, so $P(X&gt;m+n\mid X&gt;m)=q^{m+n}/q^m=q^n=P(X&gt;n)$. (2 marks)</p>`},
    {q: "A market research agency finds a 0.40 probability that a call made between 2.30 pm and 5.30 pm will be answered. Assuming a Bernoulli process, (i) calculate the probability that an interviewer's 10th answer comes on his 20th call and that he will receive the first answer on his 3rd call, (ii) find the expected number of calls necessary to obtain seven answers. (Asked in FAT F1 Nov 2026)", m: 10, ans: String.raw`<p>(i) Negative binomial $r=10,p=0.4$: $P(X=20)=\binom{19}9(0.4)^{10}(0.6)^{10}=92378\times1.04858\times10^{-4}\times6.0466\times10^{-3}=0.0586$. (4 marks)</p>
<p>Geometric: $P(X=3)=(0.6)^2(0.4)=0.144$. (3 marks)</p>
<p>(ii) $E(X)=r/p=7/0.4=17.5$ calls. (3 marks)</p>`},
    {q: "A dance class has 11 students, five of whom are named Gabriel. The dance master randomly calls out the name of a student until he identifies a student whose name is not Gabriel. Assuming independent, equally likely calls, find the probability that he identifies a non-Gabriel student on the 4th call. Also find the expected number of calls. (Asked in CAT-1 F1 2026-27)", m: 6, ans: String.raw`<p>$p=6/11$, $q=5/11$, $X\sim$ Geometric, $P(X=x)=(5/11)^{x-1}(6/11)$. (2 marks)</p>
<p>$P(X=4)=(5/11)^3(6/11)=750/14641=0.0512$. (2 marks)</p>
<p>$E(X)=1/p=11/6=1.83$ calls. (2 marks)</p>`},
    {q: "A server repeatedly attempts to establish secure connections with success probability 0.8 per attempt. Find (a) the probability that the 4th successful connection occurs on the 6th attempt, (b) the mean, (c) the variance, (d) interpret.", m: 10, ans: String.raw`<p>(a) $P(X=6)=\binom53(0.8)^4(0.2)^2=0.1638$. (4 marks)</p>
<p>(b) $E(X)=4/0.8=5$. (2 marks) (c) $V(X)=4(0.2)/0.64=1.25$. (2 marks)</p>
<p>(d) Four connections take 5 attempts on average, typically within about one attempt of that (SD 1.12). (2 marks)</p>`},
    {q: "The probability that a student pilot passes the written test is 0.7. Find the probability that the student passes (i) on the third try, (ii) before the fourth try. (Asked in CAT-1 G1 2026-27)", m: 5, ans: String.raw`<p>(i) $(0.3)^2(0.7)=0.063$. (2 marks) (ii) $P(X\le3)=0.7+0.21+0.063=0.973=1-0.3^3$. (3 marks)</p>`},
    {q: "Distinguish between binomial, geometric and negative binomial distributions with one example each.", m: 5, ans: String.raw`<p>Binomial: $n$ fixed, $X$ = number of successes, e.g. defectives among 10 bulbs. Geometric: $X$ = trial of the first success, e.g. first answered call. Negative binomial: $X$ = trial of the $r$-th success, e.g. call on which the 7th answer comes. All assume independent trials with constant $p$.</p>`}
  ]
});

COURSE.lessons.push({
  id: 'm2-5',
  mod: 2,
  title: 'Uniform and Exponential distributions (response and waiting times)',
  min: 45,
  hy: true,
  html: String.raw`
<p class="lead">Continuous distributions model measurements: a time, a length, a lifetime. Probability is now an <b>area under a density curve</b>, $P(a&lt;X&lt;b)=\int_a^b f(x)\,dx$, and $P(X=a)=0$. The uniform says "every value in a range is equally likely"; the exponential models the waiting time until the next random event and is the only continuous distribution with no memory.</p>

<h2>1. Uniform (rectangular) distribution</h2>
<div class="box def"><p class="t">Definition</p><p>$X\sim U(a,b)$ if
$$f(x)=\begin{cases}\dfrac1{b-a},&amp;a\le x\le b\\0,&amp;\text{otherwise}\end{cases}\qquad F(x)=\begin{cases}0,&amp;x&lt;a\\\dfrac{x-a}{b-a},&amp;a\le x\le b\\1,&amp;x&gt;b\end{cases}$$</p></div>
<div class="box formula"><p class="t">Uniform formulas</p>
$$E(X)=\frac{a+b}2,\qquad V(X)=\frac{(b-a)^2}{12},\qquad M_X(t)=\frac{e^{bt}-e^{at}}{t(b-a)}\ (t\ne0),\qquad P(c&lt;X&lt;d)=\frac{d-c}{b-a}$$</div>
<div class="steps">
<div class="st">$E(X)=\int_a^b\frac{x}{b-a}dx=\frac{b^2-a^2}{2(b-a)}=\frac{a+b}2$.</div>
<div class="st">$E(X^2)=\int_a^b\frac{x^2}{b-a}dx=\frac{b^3-a^3}{3(b-a)}=\frac{a^2+ab+b^2}3$.</div>
<div class="st">$V(X)=\frac{a^2+ab+b^2}3-\frac{(a+b)^2}4=\frac{4a^2+4ab+4b^2-3a^2-6ab-3b^2}{12}=\frac{(b-a)^2}{12}$.</div>
</div>
<svg class="fig" viewBox="0 0 460 210" role="img" aria-label="U(2, 6): server response time in seconds"><polygon points="190.0,170 190.0,52.8 191.2,52.8 192.5,52.8 193.8,52.8 195.0,52.8 196.2,52.8 197.5,52.8 198.8,52.8 200.0,52.8 201.2,52.8 202.5,52.8 203.8,52.8 205.0,52.8 206.2,52.8 207.5,52.8 208.8,52.8 210.0,52.8 211.2,52.8 212.5,52.8 213.8,52.8 215.0,52.8 216.2,52.8 217.5,52.8 218.8,52.8 220.0,52.8 221.2,52.8 222.5,52.8 223.8,52.8 225.0,52.8 226.2,52.8 227.5,52.8 228.8,52.8 230.0,52.8 231.2,52.8 232.5,52.8 233.8,52.8 235.0,52.8 236.2,52.8 237.5,52.8 238.8,52.8 240.0,52.8 241.3,52.8 242.5,52.8 243.8,52.8 245.0,52.8 246.2,52.8 247.5,52.8 248.8,52.8 250.0,52.8 251.2,52.8 252.5,52.8 253.8,52.8 255.0,52.8 256.2,52.8 257.5,52.8 258.8,52.8 260.0,52.8 261.2,52.8 262.5,52.8 263.8,52.8 265.0,52.8 266.2,52.8 267.5,52.8 268.8,52.8 270.0,52.8 271.2,52.8 272.5,52.8 273.8,52.8 275.0,52.8 276.2,52.8 277.5,52.8 278.8,52.8 280.0,52.8 281.2,52.8 282.5,52.8 283.8,52.8 285.0,52.8 286.2,52.8 287.5,52.8 288.8,52.8 290.0,52.8 290.0,170" class="f-green"/><line x1="40" y1="170" x2="440" y2="170" stroke="currentColor"/><polyline points="40.0,170.0 42.0,170.0 44.0,170.0 46.0,170.0 48.0,170.0 50.0,170.0 52.0,170.0 54.0,170.0 56.0,170.0 58.0,170.0 60.0,170.0 62.0,170.0 64.0,170.0 66.0,170.0 68.0,170.0 70.0,170.0 72.0,170.0 74.0,170.0 76.0,170.0 78.0,170.0 80.0,170.0 82.0,170.0 84.0,170.0 86.0,170.0 88.0,170.0 90.0,170.0 92.0,170.0 94.0,170.0 96.0,170.0 98.0,170.0 100.0,170.0 102.0,170.0 104.0,170.0 106.0,170.0 108.0,170.0 110.0,170.0 112.0,170.0 114.0,170.0 116.0,170.0 118.0,170.0 120.0,170.0 122.0,170.0 124.0,170.0 126.0,170.0 128.0,170.0 130.0,170.0 132.0,170.0 134.0,170.0 136.0,170.0 138.0,170.0 140.0,52.8 142.0,52.8 144.0,52.8 146.0,52.8 148.0,52.8 150.0,52.8 152.0,52.8 154.0,52.8 156.0,52.8 158.0,52.8 160.0,52.8 162.0,52.8 164.0,52.8 166.0,52.8 168.0,52.8 170.0,52.8 172.0,52.8 174.0,52.8 176.0,52.8 178.0,52.8 180.0,52.8 182.0,52.8 184.0,52.8 186.0,52.8 188.0,52.8 190.0,52.8 192.0,52.8 194.0,52.8 196.0,52.8 198.0,52.8 200.0,52.8 202.0,52.8 204.0,52.8 206.0,52.8 208.0,52.8 210.0,52.8 212.0,52.8 214.0,52.8 216.0,52.8 218.0,52.8 220.0,52.8 222.0,52.8 224.0,52.8 226.0,52.8 228.0,52.8 230.0,52.8 232.0,52.8 234.0,52.8 236.0,52.8 238.0,52.8 240.0,52.8 242.0,52.8 244.0,52.8 246.0,52.8 248.0,52.8 250.0,52.8 252.0,52.8 254.0,52.8 256.0,52.8 258.0,52.8 260.0,52.8 262.0,52.8 264.0,52.8 266.0,52.8 268.0,52.8 270.0,52.8 272.0,52.8 274.0,52.8 276.0,52.8 278.0,52.8 280.0,52.8 282.0,52.8 284.0,52.8 286.0,52.8 288.0,52.8 290.0,52.8 292.0,52.8 294.0,52.8 296.0,52.8 298.0,52.8 300.0,52.8 302.0,52.8 304.0,52.8 306.0,52.8 308.0,52.8 310.0,52.8 312.0,52.8 314.0,52.8 316.0,52.8 318.0,52.8 320.0,52.8 322.0,52.8 324.0,52.8 326.0,52.8 328.0,52.8 330.0,52.8 332.0,52.8 334.0,52.8 336.0,52.8 338.0,52.8 340.0,52.8 342.0,170.0 344.0,170.0 346.0,170.0 348.0,170.0 350.0,170.0 352.0,170.0 354.0,170.0 356.0,170.0 358.0,170.0 360.0,170.0 362.0,170.0 364.0,170.0 366.0,170.0 368.0,170.0 370.0,170.0 372.0,170.0 374.0,170.0 376.0,170.0 378.0,170.0 380.0,170.0 382.0,170.0 384.0,170.0 386.0,170.0 388.0,170.0 390.0,170.0 392.0,170.0 394.0,170.0 396.0,170.0 398.0,170.0 400.0,170.0 402.0,170.0 404.0,170.0 406.0,170.0 408.0,170.0 410.0,170.0 412.0,170.0 414.0,170.0 416.0,170.0 418.0,170.0 420.0,170.0 422.0,170.0 424.0,170.0 426.0,170.0 428.0,170.0 430.0,170.0 432.0,170.0 434.0,170.0 436.0,170.0 438.0,170.0 440.0,170.0" fill="none" class="s-acc" stroke-width="2.2"/><line x1="240.0" y1="20" x2="240.0" y2="170" class="s-red" stroke-width="1.5" stroke-dasharray="4 3"/><text x="240.0" y="30" text-anchor="middle" font-size="11" class="t-red">mean 4</text><line x1="40.0" y1="170" x2="40.0" y2="174" stroke="currentColor"/><text x="40.0" y="186" text-anchor="middle" font-size="11" fill="currentColor">0</text><line x1="140.0" y1="170" x2="140.0" y2="174" stroke="currentColor"/><text x="140.0" y="186" text-anchor="middle" font-size="11" fill="currentColor">2</text><line x1="190.0" y1="170" x2="190.0" y2="174" stroke="currentColor"/><text x="190.0" y="186" text-anchor="middle" font-size="11" fill="currentColor">3</text><line x1="240.0" y1="170" x2="240.0" y2="174" stroke="currentColor"/><text x="240.0" y="186" text-anchor="middle" font-size="11" fill="currentColor">4</text><line x1="290.0" y1="170" x2="290.0" y2="174" stroke="currentColor"/><text x="290.0" y="186" text-anchor="middle" font-size="11" fill="currentColor">5</text><line x1="340.0" y1="170" x2="340.0" y2="174" stroke="currentColor"/><text x="340.0" y="186" text-anchor="middle" font-size="11" fill="currentColor">6</text><line x1="440.0" y1="170" x2="440.0" y2="174" stroke="currentColor"/><text x="440.0" y="186" text-anchor="middle" font-size="11" fill="currentColor">8</text><text x="40" y="14" font-size="12" class="t-acc">U(2, 6): server response time in seconds</text><text x="40" y="204" font-size="11" class="t-mute">height 1/(6-2) = 0.25; green area = (5-3)(0.25) = 0.5</text></svg>

<div class="wex"><p class="lab">Worked example 1 (CS scenario 2, from your Module 2 application slides and tutorial sheet)</p>
<p class="q">A web server responds to requests in a time equally likely between 2 and 6 seconds. Find (a) $P(3&lt;X&lt;5)$, (b) the mean, (c) the variance, (d) interpret.</p>
<p class="sol">Solution</p>
<ol><li>$X\sim U(2,6)$, $f(x)=\frac14$ on $[2,6]$.</li>
<li>(a) $P(3&lt;X&lt;5)=\int_3^5\frac14dx=\frac{5-3}{4}=0.5$.</li>
<li>(b) $E(X)=\frac{2+6}2=4$ s. (c) $V(X)=\frac{(6-2)^2}{12}=\frac{16}{12}=1.333$ s², SD $=1.155$ s.</li>
<li>(d) The average response is 4 s, in the middle of the range; the SD of 1.15 s shows responses spread evenly over the whole 2 to 6 s window, with no value more typical than another.</li></ol>
<p class="ans">Answer: 0.5; 4 s; 1.333 s².</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">For the same server, find $P(X&gt;5)$ and the time $t$ that 90% of responses beat.</p>
<p class="sol">Solution</p>
<ol><li>$P(X&gt;5)=\frac{6-5}{4}=0.25$.</li>
<li>$F(t)=\frac{t-2}{4}=0.9\Rightarrow t=5.6$ s.</li></ol>
<p class="ans">Answer: 0.25; 5.6 s.</p></div>

<h2>2. Exponential distribution</h2>
<div class="box def"><p class="t">Definition (from your slides)</p><p>$X$ has an exponential (negative exponential) distribution with parameter $\lambda&gt;0$ if
$$f(x)=\lambda e^{-\lambda x},\ x&gt;0;\qquad F(x)=1-e^{-\lambda x};\qquad P(X&gt;x)=e^{-\lambda x}.$$
$\lambda$ is the rate (events per unit time), and $1/\lambda$ is the mean waiting time.</p></div>
<div class="box formula"><p class="t">Exponential formulas (from your slides)</p>
$$E(X)=\frac1\lambda,\qquad V(X)=\frac1{\lambda^2},\qquad M_X(t)=\frac{\lambda}{\lambda-t}\ (t&lt;\lambda),\qquad \mu_r'=E(X^r)=\frac{r!}{\lambda^r}$$
<p>Median $=\frac{\ln2}{\lambda}$ (less than the mean: the distribution is skewed right). Walpole writes the same law with scale $\beta=1/\lambda$: $f(x)=\frac1\beta e^{-x/\beta}$, mean $\beta$.</p></div>
<div class="steps">
<div class="st">MGF: $M(t)=\int_0^\infty e^{tx}\lambda e^{-\lambda x}dx=\lambda\int_0^\infty e^{-(\lambda-t)x}dx=\frac{\lambda}{\lambda-t}$ for $t&lt;\lambda$.</div>
<div class="st">Expand: $\frac{\lambda}{\lambda-t}=\left(1-\frac t\lambda\right)^{-1}=\sum_{r\ge0}\frac{t^r}{\lambda^r}$. The coefficient of $\frac{t^r}{r!}$ is $\frac{r!}{\lambda^r}=\mu_r'$.</div>
<div class="st">So $\mu_1'=\frac1\lambda$, $\mu_2'=\frac2{\lambda^2}$ and $V(X)=\frac2{\lambda^2}-\frac1{\lambda^2}=\frac1{\lambda^2}$.</div>
</div>

<div class="box key"><p class="t">Memoryless property</p>
$$P(X&gt;s+t\mid X&gt;s)=\frac{P(X&gt;s+t)}{P(X&gt;s)}=\frac{e^{-\lambda(s+t)}}{e^{-\lambda s}}=e^{-\lambda t}=P(X&gt;t)$$
<p>A component that has survived $s$ hours is "as good as new". This is why the exponential suits random failures (electronics, server crashes) but not wear-out (tyres, bearings), where the Weibull is better.</p></div>
<svg class="fig" viewBox="0 0 460 210" role="img" aria-label="Memoryless: P(X > 60 | X > 30) = P(X > 30)"><polygon points="120.0,170 120.0,119.8 124.0,122.3 128.0,124.6 132.0,126.8 136.0,128.9 140.0,130.9 144.0,132.8 148.0,134.6 152.0,136.4 156.0,138.0 160.0,139.6 164.0,141.1 168.0,142.5 172.0,143.8 176.0,145.1 180.0,146.3 184.0,147.5 188.0,148.6 192.0,149.6 196.0,150.6 200.0,151.5 204.0,152.4 208.0,153.3 212.0,154.1 216.0,154.9 220.0,155.6 224.0,156.3 228.0,157.0 232.0,157.6 236.0,158.2 240.0,158.8 244.0,159.4 248.0,159.9 252.0,160.4 256.0,160.8 260.0,161.3 264.0,161.7 268.0,162.1 272.0,162.5 276.0,162.9 280.0,163.2 284.0,163.5 288.0,163.9 292.0,164.2 296.0,164.4 300.0,164.7 304.0,165.0 308.0,165.2 312.0,165.4 316.0,165.7 320.0,165.9 324.0,166.1 328.0,166.3 332.0,166.5 336.0,166.6 340.0,166.8 344.0,166.9 348.0,167.1 352.0,167.2 356.0,167.4 360.0,167.5 364.0,167.6 368.0,167.7 372.0,167.9 376.0,168.0 380.0,168.1 384.0,168.1 388.0,168.2 392.0,168.3 396.0,168.4 400.0,168.5 404.0,168.6 408.0,168.6 412.0,168.7 416.0,168.8 420.0,168.8 424.0,168.9 428.0,168.9 432.0,169.0 436.0,169.0 440.0,169.1 440.0,170" class="f-teal"/><polygon points="200.0,170 200.0,151.5 203.0,152.2 206.0,152.9 209.0,153.5 212.0,154.1 215.0,154.7 218.0,155.3 221.0,155.8 224.0,156.3 227.0,156.8 230.0,157.3 233.0,157.8 236.0,158.2 239.0,158.7 242.0,159.1 245.0,159.5 248.0,159.9 251.0,160.2 254.0,160.6 257.0,160.9 260.0,161.3 263.0,161.6 266.0,161.9 269.0,162.2 272.0,162.5 275.0,162.8 278.0,163.0 281.0,163.3 284.0,163.5 287.0,163.8 290.0,164.0 293.0,164.2 296.0,164.4 299.0,164.6 302.0,164.8 305.0,165.0 308.0,165.2 311.0,165.4 314.0,165.6 317.0,165.7 320.0,165.9 323.0,166.0 326.0,166.2 329.0,166.3 332.0,166.5 335.0,166.6 338.0,166.7 341.0,166.8 344.0,166.9 347.0,167.1 350.0,167.2 353.0,167.3 356.0,167.4 359.0,167.5 362.0,167.6 365.0,167.7 368.0,167.7 371.0,167.8 374.0,167.9 377.0,168.0 380.0,168.1 383.0,168.1 386.0,168.2 389.0,168.3 392.0,168.3 395.0,168.4 398.0,168.4 401.0,168.5 404.0,168.6 407.0,168.6 410.0,168.7 413.0,168.7 416.0,168.8 419.0,168.8 422.0,168.8 425.0,168.9 428.0,168.9 431.0,169.0 434.0,169.0 437.0,169.0 440.0,169.1 440.0,170" class="f-amber"/><line x1="40" y1="170" x2="440" y2="170" stroke="currentColor"/><polyline points="40.0,33.6 42.5,37.8 45.0,41.9 47.5,45.8 50.0,49.7 52.5,53.4 55.0,57.0 57.5,60.4 60.0,63.8 62.5,67.1 65.0,70.2 67.5,73.3 70.0,76.3 72.5,79.2 75.0,82.0 77.5,84.7 80.0,87.3 82.5,89.8 85.0,92.3 87.5,94.7 90.0,97.0 92.5,99.3 95.0,101.4 97.5,103.5 100.0,105.6 102.5,107.6 105.0,109.5 107.5,111.4 110.0,113.2 112.5,114.9 115.0,116.6 117.5,118.2 120.0,119.8 122.5,121.4 125.0,122.9 127.5,124.3 130.0,125.7 132.5,127.1 135.0,128.4 137.5,129.7 140.0,130.9 142.5,132.1 145.0,133.3 147.5,134.4 150.0,135.5 152.5,136.6 155.0,137.6 157.5,138.6 160.0,139.6 162.5,140.5 165.0,141.4 167.5,142.3 170.0,143.1 172.5,144.0 175.0,144.8 177.5,145.6 180.0,146.3 182.5,147.0 185.0,147.7 187.5,148.4 190.0,149.1 192.5,149.7 195.0,150.4 197.5,151.0 200.0,151.5 202.5,152.1 205.0,152.7 207.5,153.2 210.0,153.7 212.5,154.2 215.0,154.7 217.5,155.2 220.0,155.6 222.5,156.1 225.0,156.5 227.5,156.9 230.0,157.3 232.5,157.7 235.0,158.1 237.5,158.5 240.0,158.8 242.5,159.2 245.0,159.5 247.5,159.8 250.0,160.1 252.5,160.4 255.0,160.7 257.5,161.0 260.0,161.3 262.5,161.6 265.0,161.8 267.5,162.1 270.0,162.3 272.5,162.5 275.0,162.8 277.5,163.0 280.0,163.2 282.5,163.4 285.0,163.6 287.5,163.8 290.0,164.0 292.5,164.2 295.0,164.4 297.5,164.5 300.0,164.7 302.5,164.9 305.0,165.0 307.5,165.2 310.0,165.3 312.5,165.5 315.0,165.6 317.5,165.8 320.0,165.9 322.5,166.0 325.0,166.1 327.5,166.3 330.0,166.4 332.5,166.5 335.0,166.6 337.5,166.7 340.0,166.8 342.5,166.9 345.0,167.0 347.5,167.1 350.0,167.2 352.5,167.3 355.0,167.3 357.5,167.4 360.0,167.5 362.5,167.6 365.0,167.7 367.5,167.7 370.0,167.8 372.5,167.9 375.0,167.9 377.5,168.0 380.0,168.1 382.5,168.1 385.0,168.2 387.5,168.2 390.0,168.3 392.5,168.3 395.0,168.4 397.5,168.4 400.0,168.5 402.5,168.5 405.0,168.6 407.5,168.6 410.0,168.7 412.5,168.7 415.0,168.7 417.5,168.8 420.0,168.8 422.5,168.9 425.0,168.9 427.5,168.9 430.0,169.0 432.5,169.0 435.0,169.0 437.5,169.1 440.0,169.1" fill="none" class="s-acc" stroke-width="2.2"/><line x1="40.0" y1="170" x2="40.0" y2="174" stroke="currentColor"/><text x="40.0" y="186" text-anchor="middle" font-size="11" fill="currentColor">0</text><line x1="120.0" y1="170" x2="120.0" y2="174" stroke="currentColor"/><text x="120.0" y="186" text-anchor="middle" font-size="11" fill="currentColor">30</text><line x1="200.0" y1="170" x2="200.0" y2="174" stroke="currentColor"/><text x="200.0" y="186" text-anchor="middle" font-size="11" fill="currentColor">60</text><line x1="280.0" y1="170" x2="280.0" y2="174" stroke="currentColor"/><text x="280.0" y="186" text-anchor="middle" font-size="11" fill="currentColor">90</text><line x1="360.0" y1="170" x2="360.0" y2="174" stroke="currentColor"/><text x="360.0" y="186" text-anchor="middle" font-size="11" fill="currentColor">120</text><line x1="440.0" y1="170" x2="440.0" y2="174" stroke="currentColor"/><text x="440.0" y="186" text-anchor="middle" font-size="11" fill="currentColor">150</text><text x="40" y="14" font-size="12" class="t-acc">Memoryless: P(X > 60 | X > 30) = P(X > 30)</text><text x="40" y="204" font-size="11" class="t-mute">amber/teal area = e^(-2)/e^(-1) = e^(-1) = 0.3679 = P(X > 30)</text></svg>

<div class="cards">
<div class="card2 teal"><b>Poisson ↔ exponential</b>If events occur as a Poisson process with rate $\lambda$, then $P(\text{no event in }t)=e^{-\lambda t}$, so the waiting time to the next event is exponential with rate $\lambda$.</div>
<div class="card2 purple"><b>Geometric ↔ exponential</b>Both memoryless: geometric counts trials, exponential measures continuous time.</div>
</div>

<div class="wex"><p class="lab">Worked example 3 (CS scenario 3, from your Module 2 application slides and tutorial sheet)</p>
<p class="q">A cloud storage service has one download failure every 30 minutes on average. Find (a) the probability that the next failure occurs within 15 minutes, (b) the mean, (c) the variance, (d) interpret.</p>
<p class="sol">Solution</p>
<ol><li>Mean waiting time 30 min, so $\lambda=\frac1{30}$ per minute, $f(x)=\frac1{30}e^{-x/30}$, $x&gt;0$.</li>
<li>(a) $P(X\le15)=1-e^{-15/30}=1-e^{-0.5}=1-0.6065=0.3935$.</li>
<li>(b) $E(X)=1/\lambda=30$ min. (c) $V(X)=1/\lambda^2=900$ min², SD = 30 min.</li>
<li>(d) Failures are 30 minutes apart on average, but the SD equals the mean, so gaps vary hugely: 39% of gaps are under 15 min while some exceed an hour ($P(X&gt;60)=e^{-2}=0.1353$).</li></ol>
<p class="ans">Answer: 0.3935; 30 min; 900 min².</p></div>
<svg class="fig" viewBox="0 0 460 210" role="img" aria-label="Exponential, mean 30 min: time to next download failure"><polygon points="40.0,170 40.0,33.6 40.5,34.5 41.0,35.3 41.5,36.2 42.0,37.0 42.5,37.8 43.0,38.7 43.5,39.5 44.0,40.3 44.5,41.1 45.0,41.9 45.5,42.7 46.0,43.5 46.5,44.3 47.0,45.1 47.5,45.8 48.0,46.6 48.5,47.4 49.0,48.1 49.5,48.9 50.0,49.7 50.5,50.4 51.0,51.2 51.5,51.9 52.0,52.6 52.5,53.4 53.0,54.1 53.5,54.8 54.0,55.5 54.5,56.2 55.0,57.0 55.5,57.7 56.0,58.4 56.5,59.1 57.0,59.7 57.5,60.4 58.0,61.1 58.5,61.8 59.0,62.5 59.5,63.1 60.0,63.8 60.5,64.5 61.0,65.1 61.5,65.8 62.0,66.4 62.5,67.1 63.0,67.7 63.5,68.3 64.0,69.0 64.5,69.6 65.0,70.2 65.5,70.9 66.0,71.5 66.5,72.1 67.0,72.7 67.5,73.3 68.0,73.9 68.5,74.5 69.0,75.1 69.5,75.7 70.0,76.3 70.5,76.9 71.0,77.4 71.5,78.0 72.0,78.6 72.5,79.2 73.0,79.7 73.5,80.3 74.0,80.8 74.5,81.4 75.0,82.0 75.5,82.5 76.0,83.1 76.5,83.6 77.0,84.1 77.5,84.7 78.0,85.2 78.5,85.7 79.0,86.3 79.5,86.8 80.0,87.3 80.0,170" class="f-red"/><line x1="40" y1="170" x2="440" y2="170" stroke="currentColor"/><polyline points="40.0,33.6 42.5,37.8 45.0,41.9 47.5,45.8 50.0,49.7 52.5,53.4 55.0,57.0 57.5,60.4 60.0,63.8 62.5,67.1 65.0,70.2 67.5,73.3 70.0,76.3 72.5,79.2 75.0,82.0 77.5,84.7 80.0,87.3 82.5,89.8 85.0,92.3 87.5,94.7 90.0,97.0 92.5,99.3 95.0,101.4 97.5,103.5 100.0,105.6 102.5,107.6 105.0,109.5 107.5,111.4 110.0,113.2 112.5,114.9 115.0,116.6 117.5,118.2 120.0,119.8 122.5,121.4 125.0,122.9 127.5,124.3 130.0,125.7 132.5,127.1 135.0,128.4 137.5,129.7 140.0,130.9 142.5,132.1 145.0,133.3 147.5,134.4 150.0,135.5 152.5,136.6 155.0,137.6 157.5,138.6 160.0,139.6 162.5,140.5 165.0,141.4 167.5,142.3 170.0,143.1 172.5,144.0 175.0,144.8 177.5,145.6 180.0,146.3 182.5,147.0 185.0,147.7 187.5,148.4 190.0,149.1 192.5,149.7 195.0,150.4 197.5,151.0 200.0,151.5 202.5,152.1 205.0,152.7 207.5,153.2 210.0,153.7 212.5,154.2 215.0,154.7 217.5,155.2 220.0,155.6 222.5,156.1 225.0,156.5 227.5,156.9 230.0,157.3 232.5,157.7 235.0,158.1 237.5,158.5 240.0,158.8 242.5,159.2 245.0,159.5 247.5,159.8 250.0,160.1 252.5,160.4 255.0,160.7 257.5,161.0 260.0,161.3 262.5,161.6 265.0,161.8 267.5,162.1 270.0,162.3 272.5,162.5 275.0,162.8 277.5,163.0 280.0,163.2 282.5,163.4 285.0,163.6 287.5,163.8 290.0,164.0 292.5,164.2 295.0,164.4 297.5,164.5 300.0,164.7 302.5,164.9 305.0,165.0 307.5,165.2 310.0,165.3 312.5,165.5 315.0,165.6 317.5,165.8 320.0,165.9 322.5,166.0 325.0,166.1 327.5,166.3 330.0,166.4 332.5,166.5 335.0,166.6 337.5,166.7 340.0,166.8 342.5,166.9 345.0,167.0 347.5,167.1 350.0,167.2 352.5,167.3 355.0,167.3 357.5,167.4 360.0,167.5 362.5,167.6 365.0,167.7 367.5,167.7 370.0,167.8 372.5,167.9 375.0,167.9 377.5,168.0 380.0,168.1 382.5,168.1 385.0,168.2 387.5,168.2 390.0,168.3 392.5,168.3 395.0,168.4 397.5,168.4 400.0,168.5 402.5,168.5 405.0,168.6 407.5,168.6 410.0,168.7 412.5,168.7 415.0,168.7 417.5,168.8 420.0,168.8 422.5,168.9 425.0,168.9 427.5,168.9 430.0,169.0 432.5,169.0 435.0,169.0 437.5,169.1 440.0,169.1" fill="none" class="s-acc" stroke-width="2.2"/><line x1="120.0" y1="20" x2="120.0" y2="170" class="s-blue" stroke-width="1.5" stroke-dasharray="4 3"/><text x="120.0" y="30" text-anchor="middle" font-size="11" class="t-blue">mean 30</text><line x1="40.0" y1="170" x2="40.0" y2="174" stroke="currentColor"/><text x="40.0" y="186" text-anchor="middle" font-size="11" fill="currentColor">0</text><line x1="80.0" y1="170" x2="80.0" y2="174" stroke="currentColor"/><text x="80.0" y="186" text-anchor="middle" font-size="11" fill="currentColor">15</text><line x1="120.0" y1="170" x2="120.0" y2="174" stroke="currentColor"/><text x="120.0" y="186" text-anchor="middle" font-size="11" fill="currentColor">30</text><line x1="200.0" y1="170" x2="200.0" y2="174" stroke="currentColor"/><text x="200.0" y="186" text-anchor="middle" font-size="11" fill="currentColor">60</text><line x1="280.0" y1="170" x2="280.0" y2="174" stroke="currentColor"/><text x="280.0" y="186" text-anchor="middle" font-size="11" fill="currentColor">90</text><line x1="360.0" y1="170" x2="360.0" y2="174" stroke="currentColor"/><text x="360.0" y="186" text-anchor="middle" font-size="11" fill="currentColor">120</text><line x1="440.0" y1="170" x2="440.0" y2="174" stroke="currentColor"/><text x="440.0" y="186" text-anchor="middle" font-size="11" fill="currentColor">150</text><text x="40" y="14" font-size="12" class="t-acc">Exponential, mean 30 min: time to next download failure</text><text x="40" y="204" font-size="11" class="t-mute">red area = 1 - e^(-15/30) = 0.3935; curve starts at height 1/30 and decays</text></svg>

<div class="wex"><p class="lab">Worked example 4 (from your class slides)</p>
<p class="q">The mileage of a radial tyre is exponential with mean 40 000 km. Find the probability that a tyre lasts (i) at least 20 000 km, (ii) at most 30 000 km.</p>
<p class="sol">Solution</p>
<ol><li>$f(x)=\frac1{40000}e^{-x/40000}$, $x&gt;0$.</li>
<li>(i) $P(X\ge20000)=\int_{20000}^\infty f(x)dx=\left[-e^{-x/40000}\right]_{20000}^\infty=e^{-0.5}=0.6065$.</li>
<li>(ii) $P(X\le30000)=\left[-e^{-x/40000}\right]_0^{30000}=1-e^{-0.75}=1-0.4724=0.5276$.</li></ol>
<p class="ans">Answer: 0.6065 and 0.5276.</p></div>
<div class="box danger"><p class="t">Slide check</p><p>The slide gives 0.5270 for part (ii). $e^{-0.75}=0.47237$, so $1-e^{-0.75}=0.52763$, i.e. 0.5276.</p></div>

<div class="wex"><p class="lab">Worked example 5 (exercise on your class slides)</p>
<p class="q">Repair time (hours) is exponential with $\lambda=\frac12$. (a) Find $P(\text{repair exceeds 2 h})$. (b) Find the probability that a repair takes at least 10 h given that it exceeds 9 h.</p>
<p class="sol">Solution</p>
<ol><li>(a) $P(X&gt;2)=e^{-2/2}=e^{-1}=0.3679$.</li>
<li>(b) $P(X\ge10\mid X&gt;9)=\frac{P(X\ge10)}{P(X&gt;9)}=\frac{e^{-5}}{e^{-4.5}}=e^{-0.5}=0.6065$.</li>
<li>By memorylessness this equals $P(X&gt;1)$: the 9 hours already spent do not matter.</li></ol>
<p class="ans">Answer: 0.3679 and 0.6065.</p></div>

<div class="wex"><p class="lab">Worked example 6 (asked in CAT-2 F1 2026-27, Q2)</p>
<p class="q">The time a watch runs without being reset is exponential with mean 120 days. Find the probability that it (a) has to be reset in less than 24 days, (b) does not have to be reset for at least 180 days.</p>
<p class="sol">Solution</p>
<ol><li>$\lambda=\frac1{120}$, $F(x)=1-e^{-x/120}$.</li>
<li>(a) $P(X&lt;24)=1-e^{-0.2}=1-0.8187=0.1813$.</li>
<li>(b) $P(X\ge180)=e^{-1.5}=0.2231$.</li></ol>
<p class="ans">Answer: 0.1813 and 0.2231.</p></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Using the mean as $\lambda$: "one failure every 30 min" means $\lambda=1/30$ per minute, not 30.</li>
<li>Mixing units: if $\lambda$ is per hour, $x$ must be in hours.</li>
<li>Uniform variance is $(b-a)^2/12$, not $(b-a)/12$ or $(b-a)^2/2$.</li>
<li>For continuous variables $P(X\le x)=P(X&lt;x)$: the endpoint has zero probability, so "within", "less than", "at most" all give the same number.</li>
</ul></div>
<div class="box tip"><p class="t">Exam tip</p><p>Write the integral once, e.g. $\int_{20000}^\infty\frac1{40000}e^{-x/40000}dx$, even though you know the shortcut $e^{-\lambda x}$. The slides' model answers show the integral and examiners award a mark for it.</p></div>

<h2>3. Interactive: continuous distribution calculator</h2>
<div class="tool"><p class="tt">Continuous distribution calculator <span>Uniform, Exponential, Normal, Gamma, Weibull: P(a &lt; X &lt; b) with the area shaded</span></p>
<div class="row"><select data-x="cd"><option value="u">Uniform U(p1, p2)</option><option value="e">Exponential, rate λ = p1</option><option value="n">Normal N(μ = p1, σ = p2)</option><option value="g">Gamma, shape α = p1, scale β = p2</option><option value="w">Weibull α = p1, β = p2: F = 1 − exp(−α x^β)</option></select></div>
<div class="row"><label>p1 <input data-x="c1" type="number" value="2" step="any"></label><label>p2 <input data-x="c2" type="number" value="6" step="any"></label></div>
<div class="row"><label>a <input data-x="ca" type="number" value="3" step="any"></label><label>b <input data-x="cb" type="number" value="5" step="any"></label><button class="btn p" data-x="cgo">Compute</button></div>
<div class="out" data-x="cout"></div></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Uniform mean, variance</div><div class="bk">$\frac{a+b}2$, $\frac{(b-a)^2}{12}$</div></div>
<div class="flip"><div class="fr">Uniform $P(c&lt;X&lt;d)$</div><div class="bk">$\frac{d-c}{b-a}$</div></div>
<div class="flip"><div class="fr">Exponential pdf and cdf</div><div class="bk">$\lambda e^{-\lambda x}$, $1-e^{-\lambda x}$</div></div>
<div class="flip"><div class="fr">Exponential mean, variance</div><div class="bk">$1/\lambda$, $1/\lambda^2$</div></div>
<div class="flip"><div class="fr">Exponential MGF and r-th moment</div><div class="bk">$\frac{\lambda}{\lambda-t}$, $\frac{r!}{\lambda^r}$</div></div>
<div class="flip"><div class="fr">Memoryless</div><div class="bk">$P(X&gt;s+t\mid X&gt;s)=P(X&gt;t)$</div></div>
<div class="flip"><div class="fr">"One event every 30 min"</div><div class="bk">$\lambda=1/30$ per min</div></div>
<div class="flip"><div class="fr">Exponential median</div><div class="bk">$\ln2/\lambda$</div></div>
</div>
`,
  quiz: [
    {q: "X ~ U(2, 6). V(X) is", o: ["4/3", "16", "2", "1/4"], a: 0, w: "(6−2)²/12 = 16/12."},
    {q: "X ~ U(0, 10). P(3 < X < 7) is", o: ["0.3", "0.4", "0.7", "0.5"], a: 1, w: "(7−3)/10."},
    {q: "The height of the U(a, b) density is", o: ["b − a", "1/(b − a)", "(a+b)/2", "1"], a: 1, w: "Total area must be 1."},
    {q: "Failures occur once every 30 minutes on average. The exponential parameter λ is", o: ["30 per min", "1/30 per min", "0.5 per min", "√30"], a: 1, w: "λ is the rate; the mean is 1/λ."},
    {q: "For an exponential with mean 30 min, P(X ≤ 15) is", o: ["0.6065", "0.3935", "0.5", "0.1353"], a: 1, w: "1 − e^{-0.5}."},
    {q: "The exponential MGF is", o: ["λ/(λ − t)", "(λ − t)/λ", "e^{λ(e^t−1)}", "1/(1 − λt)"], a: 0, w: "Valid for t < λ."},
    {q: "The r-th raw moment of the exponential is", o: ["r/λ", "r!/λ^r", "λ^r/r!", "1/λ^r"], a: 1, w: "From the series of λ/(λ − t)."},
    {q: "X exponential with λ = 1/2. P(X ≥ 10 | X > 9) equals", o: ["e^{-5}", "e^{-0.5}", "e^{-4.5}", "0.5"], a: 1, w: "Memoryless: equals P(X > 1) = e^{-0.5}."},
    {q: "For an exponential distribution, mean and standard deviation are", o: ["equal", "mean larger", "SD larger", "unrelated"], a: 0, w: "Both 1/λ."},
    {q: "A watch runs a time that is exponential with mean 120 days. P(reset needed in under 24 days) is", o: ["0.2", "0.1813", "0.8187", "0.2231"], a: 1, w: "1 − e^{-24/120}."},
    {q: "The median of an exponential with mean 30 is", o: ["30", "20.79", "15", "41.6"], a: 1, w: "30 ln 2."},
    {q: "Spot the error: 'Tyre life exponential, mean 40 000 km; P(X ≤ 30 000) = 1 − e^{-0.75} = 0.5270'.", o: ["Correct value is 0.5276", "Should be e^{-0.75}", "λ should be 40 000", "No error"], a: 0, w: "e^{-0.75} = 0.4724, so 0.5276."},
    {q: "Which continuous distribution is memoryless?", o: ["Uniform", "Normal", "Exponential", "Weibull with β = 2"], a: 2, w: "Only the exponential."},
    {q: "For a continuous random variable, P(X = 4) is", o: ["f(4)", "0", "F(4)", "1/4"], a: 1, w: "A single point has zero area."},
    {q: "If calls follow a Poisson process with rate 3 per hour, the time between calls is", o: ["Poisson with mean 3", "exponential with mean 20 min", "uniform on 0 to 60 min", "normal"], a: 1, w: "Rate 3 per hour gives mean gap 1/3 hour."}
  ],
  exam: [
    {q: "A web server responds to client requests in a time equally likely between 2 and 6 seconds. Find (a) the probability that the response time is between 3 and 5 seconds, (b) the mean, (c) the variance, (d) interpret the mean and variance. (CS scenario from your Module 2 slides)", m: 10, ans: String.raw`<p>$X\sim U(2,6)$, $f(x)=1/4$ on $[2,6]$. (2 marks)</p>
<p>(a) $\int_3^5\frac14dx=0.5$. (2 marks)</p>
<p>(b) $E(X)=\int_2^6\frac x4dx=\frac{36-4}8=4$ s. (2 marks)</p>
<p>(c) $E(X^2)=\int_2^6\frac{x^2}4dx=\frac{216-8}{12}=17.333$; $V=17.333-16=1.333$ s². (2 marks)</p>
<p>(d) Typical response 4 s; spread SD 1.15 s, spread uniformly, no most-likely value. (2 marks)</p>`},
    {q: "A cloud storage service experiences one download failure every 30 minutes on average. Find (a) the probability that the next failure occurs within 15 minutes, (b) the mean, (c) the variance, (d) interpret. Also find the probability that no failure occurs for an hour. (CS scenario from your Module 2 slides)", m: 10, ans: String.raw`<p>$f(x)=\frac1{30}e^{-x/30}$, $x&gt;0$. (2 marks)</p>
<p>(a) $\int_0^{15}\frac1{30}e^{-x/30}dx=1-e^{-0.5}=0.3935$. (2 marks)</p>
<p>(b) Mean 30 min; (c) variance 900 min². (2 marks)</p>
<p>(d) SD = mean = 30 min: gaps are very irregular. (2 marks)</p>
<p>$P(X&gt;60)=e^{-2}=0.1353$. (2 marks)</p>`},
    {q: "Derive the MGF of the exponential distribution and hence find its r-th moment about the origin, mean and variance.", m: 10, ans: String.raw`<p>$M(t)=\int_0^\infty\lambda e^{-(\lambda-t)x}dx=\frac\lambda{\lambda-t}$, $t&lt;\lambda$. (4 marks)</p>
<p>$\frac{\lambda}{\lambda-t}=\sum_{r=0}^\infty\left(\frac t\lambda\right)^r=\sum\frac{r!}{\lambda^r}\cdot\frac{t^r}{r!}$, so $\mu_r'=r!/\lambda^r$. (3 marks)</p>
<p>Mean $=1/\lambda$, $\mu_2'=2/\lambda^2$, variance $=1/\lambda^2$. (3 marks)</p>`},
    {q: "State and prove the memoryless property of the exponential distribution. The time to repair a machine is exponential with λ = 1/2 per hour. Find the probability that a repair takes at least 10 h given that it exceeds 9 h.", m: 10, ans: String.raw`<p>Statement: $P(X&gt;s+t\mid X&gt;s)=P(X&gt;t)$ for all $s,t&gt;0$. (2 marks)</p>
<p>Proof: $P(X&gt;x)=\int_x^\infty\lambda e^{-\lambda u}du=e^{-\lambda x}$, so $\frac{P(X&gt;s+t)}{P(X&gt;s)}=\frac{e^{-\lambda(s+t)}}{e^{-\lambda s}}=e^{-\lambda t}$. (4 marks)</p>
<p>Application: $P(X\ge10\mid X&gt;9)=P(X&gt;1)=e^{-1/2}=0.6065$. Also $P(X&gt;2)=e^{-1}=0.3679$. (4 marks)</p>`},
    {q: "The amount of time a watch will run without being reset is exponential with mean 120 days. Find the probability that such a watch will (a) have to be reset in less than 24 days, (b) not have to be reset in at least 180 days. (Asked in CAT-2 F1 2026-27)", m: 10, ans: String.raw`<p>$f(x)=\frac1{120}e^{-x/120}$. (2 marks)</p>
<p>(a) $P(X&lt;24)=1-e^{-24/120}=1-e^{-0.2}=0.1813$. (4 marks)</p>
<p>(b) $P(X\ge180)=e^{-180/120}=e^{-1.5}=0.2231$. (4 marks)</p>`},
    {q: "The mileage of a radial tyre is exponentially distributed with mean 40 000 km. Find the probabilities that a tyre lasts (i) at least 20 000 km, (ii) at most 30 000 km.", m: 5, ans: String.raw`<p>(i) $e^{-20000/40000}=e^{-0.5}=0.6065$. (ii) $1-e^{-0.75}=0.5276$.</p>`},
    {q: "Derive the mean and variance of the uniform distribution U(a, b).", m: 5, ans: String.raw`<p>$E(X)=\frac{1}{b-a}\int_a^bx\,dx=\frac{a+b}2$; $E(X^2)=\frac{a^2+ab+b^2}{3}$; $V(X)=\frac{a^2+ab+b^2}3-\frac{(a+b)^2}4=\frac{(b-a)^2}{12}$.</p>`}
  ],
  init: function (root) {
    var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
    function erf(x) { var s = x < 0 ? -1 : 1; x = Math.abs(x); var t = 1 / (1 + 0.3275911 * x); var y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x); return s * y; }
    function lgam(z) { var c = [76.18009172947146, -86.50532032941677, 24.01409824083091, -1.231739572450155, 0.1208650973866179e-2, -0.5395239384953e-5]; var x = z, y = z, t = x + 5.5; t -= (x + 0.5) * Math.log(t); var s = 1.000000000190015; for (var j = 0; j < 6; j++) s += c[j] / ++y; return -t + Math.log(2.5066282746310005 * s / x); }
    function pgam(a, x) { if (x <= 0) return 0; var i; if (x < a + 1) { var s = 1 / a, d = s, n = a; for (i = 0; i < 500; i++) { n++; d *= x / n; s += d; if (Math.abs(d) < Math.abs(s) * 1e-12) break; } return s * Math.exp(-x + a * Math.log(x) - lgam(a)); } var b = x + 1 - a, c = 1e300, dd = 1 / b, h = dd; for (i = 1; i < 500; i++) { var an = -i * (i - a); b += 2; dd = an * dd + b; if (Math.abs(dd) < 1e-300) dd = 1e-300; c = b + an / c; if (Math.abs(c) < 1e-300) c = 1e-300; dd = 1 / dd; var de = dd * c; h *= de; if (Math.abs(de - 1) < 1e-12) break; } return 1 - Math.exp(-x + a * Math.log(x) - lgam(a)) * h; }
    function go() {
      var out = q('cout'), d = q('cd').value, p1 = Number(q('c1').value), p2 = Number(q('c2').value), a = Number(q('ca').value), b = Number(q('cb').value);
      if (!(isFinite(p1) && isFinite(p2) && isFinite(a) && isFinite(b)) || a >= b) { out.textContent = 'Enter numbers with a < b.'; return; }
      var F, f, lo, hi, mean, vr, name;
      if (d === 'u') { if (!(p2 > p1)) { out.textContent = 'Need p2 > p1.'; return; } F = function (x) { return x <= p1 ? 0 : x >= p2 ? 1 : (x - p1) / (p2 - p1); }; f = function (x) { return (x >= p1 && x <= p2) ? 1 / (p2 - p1) : 0; }; lo = p1 - (p2 - p1) * 0.25; hi = p2 + (p2 - p1) * 0.25; mean = (p1 + p2) / 2; vr = (p2 - p1) * (p2 - p1) / 12; name = 'U(' + p1 + ', ' + p2 + ')'; }
      else if (d === 'e') { if (!(p1 > 0)) { out.textContent = 'Need λ > 0.'; return; } F = function (x) { return x <= 0 ? 0 : 1 - Math.exp(-p1 * x); }; f = function (x) { return x < 0 ? 0 : p1 * Math.exp(-p1 * x); }; lo = 0; hi = 5 / p1; mean = 1 / p1; vr = 1 / (p1 * p1); name = 'Exponential(λ = ' + p1 + ')'; }
      else if (d === 'n') { if (!(p2 > 0)) { out.textContent = 'Need σ > 0.'; return; } F = function (x) { return 0.5 * (1 + erf((x - p1) / (p2 * Math.SQRT2))); }; f = function (x) { var z = (x - p1) / p2; return Math.exp(-z * z / 2) / (p2 * Math.sqrt(2 * Math.PI)); }; lo = p1 - 4 * p2; hi = p1 + 4 * p2; mean = p1; vr = p2 * p2; name = 'N(' + p1 + ', ' + p2 + '²)'; }
      else if (d === 'g') { if (!(p1 > 0 && p2 > 0)) { out.textContent = 'Need α, β > 0.'; return; } F = function (x) { return pgam(p1, x / p2); }; f = function (x) { return x <= 0 ? 0 : Math.exp((p1 - 1) * Math.log(x) - x / p2 - lgam(p1) - p1 * Math.log(p2)); }; lo = 0; mean = p1 * p2; vr = p1 * p2 * p2; hi = mean + 5 * Math.sqrt(vr); name = 'Gamma(α = ' + p1 + ', β = ' + p2 + ')'; }
      else { if (!(p1 > 0 && p2 > 0)) { out.textContent = 'Need α, β > 0.'; return; } F = function (x) { return x <= 0 ? 0 : 1 - Math.exp(-p1 * Math.pow(x, p2)); }; f = function (x) { return x <= 0 ? 0 : p1 * p2 * Math.pow(x, p2 - 1) * Math.exp(-p1 * Math.pow(x, p2)); }; var g1 = Math.exp(lgam(1 + 1 / p2)), g2 = Math.exp(lgam(1 + 2 / p2)); mean = Math.pow(p1, -1 / p2) * g1; vr = Math.pow(p1, -2 / p2) * (g2 - g1 * g1); lo = 0; hi = Math.pow(-Math.log(0.002) / p1, 1 / p2); name = 'Weibull(α = ' + p1 + ', β = ' + p2 + ')'; }
      var pr = Math.max(0, F(b) - F(a));
      var h = '<p><b>' + name + '</b></p><div class="tw"><table><tr><td class="l">P(' + a + ' &lt; X &lt; ' + b + ')</td><td class="g"><b>' + pr.toFixed(4) + '</b></td><td class="l">F(a) = P(X ≤ a)</td><td>' + F(a).toFixed(4) + '</td></tr>' +
        '<tr><td class="l">F(b)</td><td>' + F(b).toFixed(4) + '</td><td class="l">P(X &gt; b)</td><td>' + (1 - F(b)).toFixed(4) + '</td></tr>' +
        '<tr><td class="l">Mean</td><td class="b">' + mean.toFixed(4) + '</td><td class="l">Variance</td><td class="b">' + vr.toFixed(4) + '</td></tr></table></div>';
      var N = 160, ys = [], mx = 0, i, x;
      for (i = 0; i <= N; i++) { x = lo + (hi - lo) * i / N; var y = f(x); if (!isFinite(y)) y = 0; ys.push(y); if (y > mx) mx = y; }
      if (mx > 0) { var srt = ys.slice().sort(function (u, v) { return u - v; }); var cap = srt[Math.floor(N * 0.97)] * 1.3; if (cap > 0 && cap < mx) mx = cap; }
      var X = function (v) { return 30 + 410 * (v - lo) / (hi - lo); }, Y = function (v) { return 160 - 135 * Math.min(v, mx) / (mx || 1); };
      var s = '<svg viewBox="0 0 460 190" class="fig" role="img" aria-label="Density with shaded area">', pts = '', sh = '';
      var A = Math.max(a, lo), B = Math.min(b, hi);
      if (B > A) { sh = X(A).toFixed(1) + ',160 '; for (i = 0; i <= 60; i++) { x = A + (B - A) * i / 60; sh += X(x).toFixed(1) + ',' + Y(f(x)).toFixed(1) + ' '; } sh += X(B).toFixed(1) + ',160'; s += '<polygon points="' + sh + '" class="f-green"/>'; }
      for (i = 0; i <= N; i++) pts += X(lo + (hi - lo) * i / N).toFixed(1) + ',' + Y(ys[i]).toFixed(1) + ' ';
      s += '<line x1="30" y1="160" x2="445" y2="160" stroke="currentColor"/><polyline points="' + pts + '" fill="none" class="s-acc" stroke-width="2"/>';
      for (i = 0; i <= 4; i++) { x = lo + (hi - lo) * i / 4; s += '<text x="' + X(x).toFixed(1) + '" y="174" text-anchor="middle" font-size="10" fill="currentColor">' + (Math.round(x * 100) / 100) + '</text>'; }
      s += '<text x="30" y="188" font-size="10" class="t-mute">green area = P(a &lt; X &lt; b) = ' + pr.toFixed(4) + '</text></svg>';
      out.innerHTML = h + s;
    }
    var presets = { u: [2, 6, 3, 5], e: [0.0333333, 0, 0, 15], n: [18, 4, 15, 22], g: [2, 0.2, 0, 1], w: [2e-8, 2, 0, 3000] };
    q('cd').addEventListener('change', function () { var p = presets[q('cd').value]; q('c1').value = p[0]; q('c2').value = p[1]; q('ca').value = p[2]; q('cb').value = p[3]; go(); });
    q('cgo').addEventListener('click', go);
    go();
  }
});

COURSE.lessons.push({
  id: 'm2-6',
  mod: 2,
  title: 'Normal distribution, standardisation and z tables',
  min: 50,
  hy: true,
  html: String.raw`
<p class="lead">The normal (Gaussian) curve models measurements that cluster around an average: response times, CPU temperature, network latency, marks. Every normal question is solved the same way: convert to $Z=\frac{X-\mu}{\sigma}$ and read areas from the standard normal table. Normal questions appeared in both CAT-2 papers.</p>

<div class="box def"><p class="t">Definition (from your slides)</p>
<p>$X$ has a normal distribution with mean $\mu$ and standard deviation $\sigma$ if
$$f(x)=\frac{1}{\sigma\sqrt{2\pi}}\,e^{-\frac12\left(\frac{x-\mu}{\sigma}\right)^2},\qquad -\infty&lt;x&lt;\infty,\ -\infty&lt;\mu&lt;\infty,\ \sigma&gt;0.$$
Your slides write $X\sim N(\mu,\sigma)$; many books and the CAT-2 answer key write $N(\mu,\sigma^2)$. Always say which: "$N(18,4^2)$, i.e. SD 4".</p></div>

<div class="box def"><p class="t">Standard normal (from your slides)</p>
<p>$Z=\dfrac{X-\mu}{\sigma}\sim N(0,1)$ with density $\phi(z)=\frac1{\sqrt{2\pi}}e^{-z^2/2}$ (also called the Z or unit normal distribution). Its cdf is $\Phi(z)=P(Z\le z)=\int_{-\infty}^{z}\phi(t)\,dt$, which is tabulated.</p></div>

<div class="box formula"><p class="t">Rules for using the table</p>
$$\Phi(-z)=1-\Phi(z),\qquad P(a\le X\le b)=\Phi\!\left(\tfrac{b-\mu}{\sigma}\right)-\Phi\!\left(\tfrac{a-\mu}{\sigma}\right),\qquad P(Z\le a)=P(Z\ge-a)$$
$$P(X&gt;a)=1-\Phi\!\left(\tfrac{a-\mu}\sigma\right),\qquad x=\mu+z\sigma\ \text{(inverse: from a probability back to } x)$$
<p>Some tables give the area from 0 to $z$ (call it $A(z)$); then $\Phi(z)=0.5+A(z)$ for $z&gt;0$.</p></div>
<svg class="fig" viewBox="0 0 460 210" role="img" aria-label="Same area on the z scale: P(-0.75 &lt; Z &lt; 1)"><polygon points="198.3,170 198.3,67.1 199.5,65.4 200.8,63.7 202.0,62.1 203.2,60.5 204.4,58.9 205.6,57.4 206.8,55.9 208.1,54.4 209.3,53.0 210.5,51.6 211.7,50.2 212.9,48.9 214.1,47.6 215.3,46.4 216.6,45.2 217.8,44.1 219.0,43.0 220.2,42.0 221.4,41.1 222.6,40.1 223.9,39.3 225.1,38.5 226.3,37.7 227.5,37.0 228.7,36.4 229.9,35.9 231.1,35.4 232.4,34.9 233.6,34.5 234.8,34.2 236.0,34.0 237.2,33.8 238.4,33.7 239.7,33.6 240.9,33.7 242.1,33.7 243.3,33.9 244.5,34.1 245.7,34.4 246.9,34.7 248.2,35.1 249.4,35.6 250.6,36.1 251.8,36.7 253.0,37.3 254.2,38.0 255.5,38.8 256.7,39.6 257.9,40.5 259.1,41.5 260.3,42.5 261.5,43.5 262.7,44.6 264.0,45.7 265.2,46.9 266.4,48.2 267.6,49.5 268.8,50.8 270.0,52.2 271.2,53.6 272.5,55.0 273.7,56.5 274.9,58.0 276.1,59.6 277.3,61.2 278.5,62.8 279.8,64.4 281.0,66.1 282.2,67.8 283.4,69.5 284.6,71.2 285.8,73.0 287.0,74.7 288.3,76.5 289.5,78.3 290.7,80.1 291.9,81.9 293.1,83.7 294.3,85.5 295.6,87.3 295.6,170" class="f-green"/><line x1="40" y1="170" x2="440" y2="170" stroke="currentColor"/><polyline points="40.0,169.8 42.5,169.8 45.0,169.7 47.5,169.7 50.0,169.6 52.5,169.5 55.0,169.5 57.5,169.4 60.0,169.3 62.5,169.2 65.0,169.0 67.5,168.9 70.0,168.7 72.5,168.6 75.0,168.3 77.5,168.1 80.0,167.8 82.5,167.5 85.0,167.2 87.5,166.8 90.0,166.4 92.5,166.0 95.0,165.5 97.5,164.9 100.0,164.3 102.5,163.6 105.0,162.9 107.5,162.1 110.0,161.2 112.5,160.2 115.0,159.2 117.5,158.0 120.0,156.8 122.5,155.4 125.0,154.0 127.5,152.5 130.0,150.8 132.5,149.0 135.0,147.1 137.5,145.1 140.0,143.0 142.5,140.8 145.0,138.4 147.5,135.9 150.0,133.3 152.5,130.6 155.0,127.7 157.5,124.7 160.0,121.6 162.5,118.5 165.0,115.2 167.5,111.8 170.0,108.3 172.5,104.8 175.0,101.2 177.5,97.6 180.0,93.9 182.5,90.2 185.0,86.5 187.5,82.7 190.0,79.0 192.5,75.4 195.0,71.8 197.5,68.2 200.0,64.8 202.5,61.4 205.0,58.2 207.5,55.1 210.0,52.1 212.5,49.4 215.0,46.8 217.5,44.4 220.0,42.2 222.5,40.2 225.0,38.5 227.5,37.0 230.0,35.8 232.5,34.9 235.0,34.2 237.5,33.8 240.0,33.6 242.5,33.8 245.0,34.2 247.5,34.9 250.0,35.8 252.5,37.0 255.0,38.5 257.5,40.2 260.0,42.2 262.5,44.4 265.0,46.8 267.5,49.4 270.0,52.1 272.5,55.1 275.0,58.2 277.5,61.4 280.0,64.8 282.5,68.2 285.0,71.8 287.5,75.4 290.0,79.0 292.5,82.7 295.0,86.5 297.5,90.2 300.0,93.9 302.5,97.6 305.0,101.2 307.5,104.8 310.0,108.3 312.5,111.8 315.0,115.2 317.5,118.5 320.0,121.6 322.5,124.7 325.0,127.7 327.5,130.6 330.0,133.3 332.5,135.9 335.0,138.4 337.5,140.8 340.0,143.0 342.5,145.1 345.0,147.1 347.5,149.0 350.0,150.8 352.5,152.5 355.0,154.0 357.5,155.4 360.0,156.8 362.5,158.0 365.0,159.2 367.5,160.2 370.0,161.2 372.5,162.1 375.0,162.9 377.5,163.6 380.0,164.3 382.5,164.9 385.0,165.5 387.5,166.0 390.0,166.4 392.5,166.8 395.0,167.2 397.5,167.5 400.0,167.8 402.5,168.1 405.0,168.3 407.5,168.6 410.0,168.7 412.5,168.9 415.0,169.0 417.5,169.2 420.0,169.3 422.5,169.4 425.0,169.5 427.5,169.5 430.0,169.6 432.5,169.7 435.0,169.7 437.5,169.8 440.0,169.8" fill="none" class="s-acc" stroke-width="2.2"/><line x1="73.3" y1="170" x2="73.3" y2="174" stroke="currentColor"/><text x="73.3" y="186" text-anchor="middle" font-size="11" fill="currentColor">-3</text><line x1="128.9" y1="170" x2="128.9" y2="174" stroke="currentColor"/><text x="128.9" y="186" text-anchor="middle" font-size="11" fill="currentColor">-2</text><line x1="198.3" y1="170" x2="198.3" y2="174" stroke="currentColor"/><text x="198.3" y="186" text-anchor="middle" font-size="11" fill="currentColor">-0.75</text><line x1="240.0" y1="170" x2="240.0" y2="174" stroke="currentColor"/><text x="240.0" y="186" text-anchor="middle" font-size="11" fill="currentColor">0</text><line x1="295.6" y1="170" x2="295.6" y2="174" stroke="currentColor"/><text x="295.6" y="186" text-anchor="middle" font-size="11" fill="currentColor">1</text><line x1="351.1" y1="170" x2="351.1" y2="174" stroke="currentColor"/><text x="351.1" y="186" text-anchor="middle" font-size="11" fill="currentColor">2</text><line x1="406.7" y1="170" x2="406.7" y2="174" stroke="currentColor"/><text x="406.7" y="186" text-anchor="middle" font-size="11" fill="currentColor">3</text><text x="40" y="14" font-size="12" class="t-acc">Same area on the z scale: P(-0.75 &lt; Z &lt; 1)</text><text x="40" y="204" font-size="11" class="t-mute">Φ(1) - Φ(-0.75) = 0.8413 - 0.2266 = 0.6147</text></svg>

<div class="tw"><table>
<tr><th>z</th><th>0.5</th><th>1.0</th><th>1.28</th><th>1.5</th><th>1.645</th><th>1.75</th><th>1.96</th><th>2.0</th><th>2.33</th><th>2.576</th><th>3.0</th></tr>
<tr><td>Φ(z)</td><td>0.6915</td><td>0.8413</td><td>0.8997</td><td>0.9332</td><td class="g">0.9500</td><td>0.9599</td><td class="g">0.9750</td><td>0.9772</td><td>0.9901</td><td class="g">0.9950</td><td>0.9987</td></tr>
</table></div>

<h2>1. Properties of the normal curve (from your slides)</h2>
<svg class="fig" viewBox="0 0 460 210" role="img" aria-label="Empirical rule: 68.27% / 95.45% / 99.73%"><polygon points="73.3,170 73.3,168.5 77.5,168.1 81.7,167.7 85.8,167.1 90.0,166.4 94.2,165.7 98.3,164.7 102.5,163.6 106.7,162.3 110.8,160.9 115.0,159.2 119.2,157.2 123.3,155.0 127.5,152.5 131.7,149.6 135.8,146.5 140.0,143.0 144.2,139.2 148.3,135.0 152.5,130.6 156.7,125.7 160.8,120.6 165.0,115.2 169.2,109.5 173.3,103.6 177.5,97.6 181.7,91.4 185.8,85.2 190.0,79.0 194.2,73.0 198.3,67.1 202.5,61.4 206.7,56.1 210.8,51.2 215.0,46.8 219.2,42.9 223.3,39.6 227.5,37.0 231.7,35.2 235.8,34.0 240.0,33.6 244.2,34.0 248.3,35.2 252.5,37.0 256.7,39.6 260.8,42.9 265.0,46.8 269.2,51.2 273.3,56.1 277.5,61.4 281.7,67.1 285.8,73.0 290.0,79.0 294.2,85.2 298.3,91.4 302.5,97.6 306.7,103.6 310.8,109.5 315.0,115.2 319.2,120.6 323.3,125.7 327.5,130.6 331.7,135.0 335.8,139.2 340.0,143.0 344.2,146.5 348.3,149.6 352.5,152.5 356.7,155.0 360.8,157.2 365.0,159.2 369.2,160.9 373.3,162.3 377.5,163.6 381.7,164.7 385.8,165.7 390.0,166.4 394.2,167.1 398.3,167.7 402.5,168.1 406.7,168.5 406.7,170" class="f-amber"/><polygon points="128.9,170 128.9,151.5 131.7,149.6 134.4,147.6 137.2,145.4 140.0,143.0 142.8,140.5 145.6,137.9 148.3,135.0 151.1,132.1 153.9,129.0 156.7,125.7 159.4,122.3 162.2,118.8 165.0,115.2 167.8,111.4 170.6,107.6 173.3,103.6 176.1,99.6 178.9,95.5 181.7,91.4 184.4,87.3 187.2,83.2 190.0,79.0 192.8,75.0 195.6,71.0 198.3,67.1 201.1,63.3 203.9,59.6 206.7,56.1 209.4,52.8 212.2,49.7 215.0,46.8 217.8,44.1 220.6,41.7 223.3,39.6 226.1,37.8 228.9,36.3 231.7,35.2 234.4,34.3 237.2,33.8 240.0,33.6 242.8,33.8 245.6,34.3 248.3,35.2 251.1,36.3 253.9,37.8 256.7,39.6 259.4,41.7 262.2,44.1 265.0,46.8 267.8,49.7 270.6,52.8 273.3,56.1 276.1,59.6 278.9,63.3 281.7,67.1 284.4,71.0 287.2,75.0 290.0,79.0 292.8,83.2 295.6,87.3 298.3,91.4 301.1,95.5 303.9,99.6 306.7,103.6 309.4,107.6 312.2,111.4 315.0,115.2 317.8,118.8 320.6,122.3 323.3,125.7 326.1,129.0 328.9,132.1 331.7,135.0 334.4,137.9 337.2,140.5 340.0,143.0 342.8,145.4 345.6,147.6 348.3,149.6 351.1,151.5 351.1,170" class="f-green"/><polygon points="184.4,170 184.4,87.3 185.8,85.2 187.2,83.2 188.6,81.1 190.0,79.0 191.4,77.0 192.8,75.0 194.2,73.0 195.6,71.0 196.9,69.0 198.3,67.1 199.7,65.2 201.1,63.3 202.5,61.4 203.9,59.6 205.3,57.8 206.7,56.1 208.1,54.4 209.4,52.8 210.8,51.2 212.2,49.7 213.6,48.2 215.0,46.8 216.4,45.4 217.8,44.1 219.2,42.9 220.6,41.7 221.9,40.7 223.3,39.6 224.7,38.7 226.1,37.8 227.5,37.0 228.9,36.3 230.3,35.7 231.7,35.2 233.1,34.7 234.4,34.3 235.8,34.0 237.2,33.8 238.6,33.7 240.0,33.6 241.4,33.7 242.8,33.8 244.2,34.0 245.6,34.3 246.9,34.7 248.3,35.2 249.7,35.7 251.1,36.3 252.5,37.0 253.9,37.8 255.3,38.7 256.7,39.6 258.1,40.7 259.4,41.7 260.8,42.9 262.2,44.1 263.6,45.4 265.0,46.8 266.4,48.2 267.8,49.7 269.2,51.2 270.6,52.8 271.9,54.4 273.3,56.1 274.7,57.8 276.1,59.6 277.5,61.4 278.9,63.3 280.3,65.2 281.7,67.1 283.1,69.0 284.4,71.0 285.8,73.0 287.2,75.0 288.6,77.0 290.0,79.0 291.4,81.1 292.8,83.2 294.2,85.2 295.6,87.3 295.6,170" class="f-blue"/><line x1="40" y1="170" x2="440" y2="170" stroke="currentColor"/><polyline points="40.0,169.8 42.5,169.8 45.0,169.7 47.5,169.7 50.0,169.6 52.5,169.5 55.0,169.5 57.5,169.4 60.0,169.3 62.5,169.2 65.0,169.0 67.5,168.9 70.0,168.7 72.5,168.6 75.0,168.3 77.5,168.1 80.0,167.8 82.5,167.5 85.0,167.2 87.5,166.8 90.0,166.4 92.5,166.0 95.0,165.5 97.5,164.9 100.0,164.3 102.5,163.6 105.0,162.9 107.5,162.1 110.0,161.2 112.5,160.2 115.0,159.2 117.5,158.0 120.0,156.8 122.5,155.4 125.0,154.0 127.5,152.5 130.0,150.8 132.5,149.0 135.0,147.1 137.5,145.1 140.0,143.0 142.5,140.8 145.0,138.4 147.5,135.9 150.0,133.3 152.5,130.6 155.0,127.7 157.5,124.7 160.0,121.6 162.5,118.5 165.0,115.2 167.5,111.8 170.0,108.3 172.5,104.8 175.0,101.2 177.5,97.6 180.0,93.9 182.5,90.2 185.0,86.5 187.5,82.7 190.0,79.0 192.5,75.4 195.0,71.8 197.5,68.2 200.0,64.8 202.5,61.4 205.0,58.2 207.5,55.1 210.0,52.1 212.5,49.4 215.0,46.8 217.5,44.4 220.0,42.2 222.5,40.2 225.0,38.5 227.5,37.0 230.0,35.8 232.5,34.9 235.0,34.2 237.5,33.8 240.0,33.6 242.5,33.8 245.0,34.2 247.5,34.9 250.0,35.8 252.5,37.0 255.0,38.5 257.5,40.2 260.0,42.2 262.5,44.4 265.0,46.8 267.5,49.4 270.0,52.1 272.5,55.1 275.0,58.2 277.5,61.4 280.0,64.8 282.5,68.2 285.0,71.8 287.5,75.4 290.0,79.0 292.5,82.7 295.0,86.5 297.5,90.2 300.0,93.9 302.5,97.6 305.0,101.2 307.5,104.8 310.0,108.3 312.5,111.8 315.0,115.2 317.5,118.5 320.0,121.6 322.5,124.7 325.0,127.7 327.5,130.6 330.0,133.3 332.5,135.9 335.0,138.4 337.5,140.8 340.0,143.0 342.5,145.1 345.0,147.1 347.5,149.0 350.0,150.8 352.5,152.5 355.0,154.0 357.5,155.4 360.0,156.8 362.5,158.0 365.0,159.2 367.5,160.2 370.0,161.2 372.5,162.1 375.0,162.9 377.5,163.6 380.0,164.3 382.5,164.9 385.0,165.5 387.5,166.0 390.0,166.4 392.5,166.8 395.0,167.2 397.5,167.5 400.0,167.8 402.5,168.1 405.0,168.3 407.5,168.6 410.0,168.7 412.5,168.9 415.0,169.0 417.5,169.2 420.0,169.3 422.5,169.4 425.0,169.5 427.5,169.5 430.0,169.6 432.5,169.7 435.0,169.7 437.5,169.8 440.0,169.8" fill="none" class="s-acc" stroke-width="2.2"/><line x1="73.3" y1="170" x2="73.3" y2="174" stroke="currentColor"/><text x="73.3" y="186" text-anchor="middle" font-size="11" fill="currentColor">μ-3σ</text><line x1="128.9" y1="170" x2="128.9" y2="174" stroke="currentColor"/><text x="128.9" y="186" text-anchor="middle" font-size="11" fill="currentColor">μ-2σ</text><line x1="184.4" y1="170" x2="184.4" y2="174" stroke="currentColor"/><text x="184.4" y="186" text-anchor="middle" font-size="11" fill="currentColor">μ-σ</text><line x1="240.0" y1="170" x2="240.0" y2="174" stroke="currentColor"/><text x="240.0" y="186" text-anchor="middle" font-size="11" fill="currentColor">μ</text><line x1="295.6" y1="170" x2="295.6" y2="174" stroke="currentColor"/><text x="295.6" y="186" text-anchor="middle" font-size="11" fill="currentColor">μ+σ</text><line x1="351.1" y1="170" x2="351.1" y2="174" stroke="currentColor"/><text x="351.1" y="186" text-anchor="middle" font-size="11" fill="currentColor">μ+2σ</text><line x1="406.7" y1="170" x2="406.7" y2="174" stroke="currentColor"/><text x="406.7" y="186" text-anchor="middle" font-size="11" fill="currentColor">μ+3σ</text><text x="40" y="14" font-size="12" class="t-acc">Empirical rule: 68.27% / 95.45% / 99.73%</text><text x="40" y="204" font-size="11" class="t-mute">blue: within 1σ (0.6827); blue+green: 2σ (0.9545); all shaded: 3σ (0.9973)</text></svg>
<ol>
<li>Bell shaped and symmetric about $x=\mu$; mean = median = mode = $\mu$.</li>
<li>Total area under the curve is 1; the tails approach the $x$-axis but never touch it (range $-\infty$ to $\infty$).</li>
<li>Points of inflection at $x=\mu\pm\sigma$.</li>
<li>Area within $\mu\pm\sigma$: 0.6827; within $\mu\pm2\sigma$: 0.9545; within $\mu\pm3\sigma$: 0.9973.</li>
<li>Mean deviation about the mean $=\sigma\sqrt{2/\pi}\approx0.7979\sigma\approx\frac45\sigma$.</li>
<li>Quartiles $Q_1,Q_3=\mu\mp0.6745\sigma$ are equidistant from the median; quartile deviation $\approx\frac23\sigma$.</li>
<li>MGF about the origin: $M_X(t)=e^{\mu t+\frac12t^2\sigma^2}$.</li>
<li>If $X\sim N(\mu_1,\sigma_1^2)$, $Y\sim N(\mu_2,\sigma_2^2)$ independent, then $aX+bY\sim N(a\mu_1+b\mu_2,\ a^2\sigma_1^2+b^2\sigma_2^2)$.</li>
</ol>
<div class="box danger"><p class="t">Slide check</p><p>Your slides quote the 2σ area as 95.46% on the graph and 95.44% in the text, and the 3σ area as 99.73% and 99.74%. Computed: $2\Phi(2)-1=0.95450$ and $2\Phi(3)-1=0.99730$. Use 95.45% and 99.73% (the 1σ value 68.26% is 68.27% to two decimals).</p></div>

<h3>Deriving the MGF</h3>
<div class="steps">
<div class="st">$M_X(t)=E(e^{tX})=E(e^{t(\mu+\sigma Z)})=e^{\mu t}E(e^{t\sigma Z})$, so it is enough to find $M_Z(s)$ with $s=\sigma t$.</div>
<div class="st">$M_Z(s)=\frac1{\sqrt{2\pi}}\int_{-\infty}^\infty e^{sz-z^2/2}dz=e^{s^2/2}\cdot\frac1{\sqrt{2\pi}}\int_{-\infty}^\infty e^{-(z-s)^2/2}dz=e^{s^2/2}$ (complete the square; the last integral is the area of a shifted bell, 1).</div>
<div class="st">Hence $M_X(t)=e^{\mu t}e^{\sigma^2t^2/2}=e^{\mu t+\frac12\sigma^2t^2}$. Then $M'(0)=\mu$ and $M''(0)=\mu^2+\sigma^2$, so the variance is $\sigma^2$.</div>
</div>

<h2>2. Worked examples</h2>
<div class="wex"><p class="lab">Worked example 1 (from your Module 2 tutorial sheet)</p>
<p class="q">Web response times are normal with mean 200 ms and SD 20 ms. Find (a) $P(180&lt;X&lt;220)$, (b) the mean, (c) the variance, (d) interpret.</p>
<p class="sol">Solution</p>
<ol><li>$z_1=\frac{180-200}{20}=-1$, $z_2=\frac{220-200}{20}=1$.</li>
<li>(a) $P(-1&lt;Z&lt;1)=\Phi(1)-\Phi(-1)=0.8413-0.1587=0.6827$.</li>
<li>(b) Mean 200 ms; (c) variance $20^2=400$ ms².</li>
<li>(d) About 68% of requests are served within one SD (180 to 220 ms) of the 200 ms average; responses beyond 260 ms ($3\sigma$) would be very rare (0.13%).</li></ol>
<p class="ans">Answer: 0.6827; 200 ms; 400 ms².</p></div>
<svg class="fig" viewBox="0 0 460 210" role="img" aria-label="N(200, 20²): web response time in ms"><polygon points="182.9,170 182.9,87.3 184.3,85.2 185.7,83.2 187.1,81.1 188.6,79.0 190.0,77.0 191.4,75.0 192.9,73.0 194.3,71.0 195.7,69.0 197.1,67.1 198.6,65.2 200.0,63.3 201.4,61.4 202.9,59.6 204.3,57.8 205.7,56.1 207.1,54.4 208.6,52.8 210.0,51.2 211.4,49.7 212.9,48.2 214.3,46.8 215.7,45.4 217.1,44.1 218.6,42.9 220.0,41.7 221.4,40.7 222.9,39.6 224.3,38.7 225.7,37.8 227.1,37.0 228.6,36.3 230.0,35.7 231.4,35.2 232.9,34.7 234.3,34.3 235.7,34.0 237.1,33.8 238.6,33.7 240.0,33.6 241.4,33.7 242.9,33.8 244.3,34.0 245.7,34.3 247.1,34.7 248.6,35.2 250.0,35.7 251.4,36.3 252.9,37.0 254.3,37.8 255.7,38.7 257.1,39.6 258.6,40.7 260.0,41.7 261.4,42.9 262.9,44.1 264.3,45.4 265.7,46.8 267.1,48.2 268.6,49.7 270.0,51.2 271.4,52.8 272.9,54.4 274.3,56.1 275.7,57.8 277.1,59.6 278.6,61.4 280.0,63.3 281.4,65.2 282.9,67.1 284.3,69.0 285.7,71.0 287.1,73.0 288.6,75.0 290.0,77.0 291.4,79.0 292.9,81.1 294.3,83.2 295.7,85.2 297.1,87.3 297.1,170" class="f-blue"/><line x1="40" y1="170" x2="440" y2="170" stroke="currentColor"/><polyline points="40.0,169.7 42.5,169.7 45.0,169.6 47.5,169.5 50.0,169.5 52.5,169.4 55.0,169.3 57.5,169.2 60.0,169.0 62.5,168.9 65.0,168.7 67.5,168.6 70.0,168.4 72.5,168.1 75.0,167.9 77.5,167.6 80.0,167.3 82.5,166.9 85.0,166.6 87.5,166.1 90.0,165.7 92.5,165.1 95.0,164.5 97.5,163.9 100.0,163.2 102.5,162.5 105.0,161.6 107.5,160.7 110.0,159.7 112.5,158.7 115.0,157.5 117.5,156.3 120.0,155.0 122.5,153.5 125.0,152.0 127.5,150.4 130.0,148.6 132.5,146.8 135.0,144.8 137.5,142.7 140.0,140.5 142.5,138.2 145.0,135.8 147.5,133.2 150.0,130.6 152.5,127.8 155.0,124.9 157.5,121.9 160.0,118.8 162.5,115.6 165.0,112.4 167.5,109.0 170.0,105.6 172.5,102.1 175.0,98.6 177.5,95.0 180.0,91.4 182.5,87.8 185.0,84.2 187.5,80.6 190.0,77.0 192.5,73.5 195.0,70.0 197.5,66.6 200.0,63.3 202.5,60.1 205.0,57.0 207.5,54.0 210.0,51.2 212.5,48.5 215.0,46.1 217.5,43.8 220.0,41.7 222.5,39.9 225.0,38.3 227.5,36.9 230.0,35.7 232.5,34.8 235.0,34.2 237.5,33.8 240.0,33.6 242.5,33.8 245.0,34.2 247.5,34.8 250.0,35.7 252.5,36.9 255.0,38.3 257.5,39.9 260.0,41.7 262.5,43.8 265.0,46.1 267.5,48.5 270.0,51.2 272.5,54.0 275.0,57.0 277.5,60.1 280.0,63.3 282.5,66.6 285.0,70.0 287.5,73.5 290.0,77.0 292.5,80.6 295.0,84.2 297.5,87.8 300.0,91.4 302.5,95.0 305.0,98.6 307.5,102.1 310.0,105.6 312.5,109.0 315.0,112.4 317.5,115.6 320.0,118.8 322.5,121.9 325.0,124.9 327.5,127.8 330.0,130.6 332.5,133.2 335.0,135.8 337.5,138.2 340.0,140.5 342.5,142.7 345.0,144.8 347.5,146.8 350.0,148.6 352.5,150.4 355.0,152.0 357.5,153.5 360.0,155.0 362.5,156.3 365.0,157.5 367.5,158.7 370.0,159.7 372.5,160.7 375.0,161.6 377.5,162.5 380.0,163.2 382.5,163.9 385.0,164.5 387.5,165.1 390.0,165.7 392.5,166.1 395.0,166.6 397.5,166.9 400.0,167.3 402.5,167.6 405.0,167.9 407.5,168.1 410.0,168.4 412.5,168.6 415.0,168.7 417.5,168.9 420.0,169.0 422.5,169.2 425.0,169.3 427.5,169.4 430.0,169.5 432.5,169.5 435.0,169.6 437.5,169.7 440.0,169.7" fill="none" class="s-acc" stroke-width="2.2"/><line x1="68.6" y1="170" x2="68.6" y2="174" stroke="currentColor"/><text x="68.6" y="186" text-anchor="middle" font-size="11" fill="currentColor">140</text><line x1="125.7" y1="170" x2="125.7" y2="174" stroke="currentColor"/><text x="125.7" y="186" text-anchor="middle" font-size="11" fill="currentColor">160</text><line x1="182.9" y1="170" x2="182.9" y2="174" stroke="currentColor"/><text x="182.9" y="186" text-anchor="middle" font-size="11" fill="currentColor">180</text><line x1="240.0" y1="170" x2="240.0" y2="174" stroke="currentColor"/><text x="240.0" y="186" text-anchor="middle" font-size="11" fill="currentColor">200</text><line x1="297.1" y1="170" x2="297.1" y2="174" stroke="currentColor"/><text x="297.1" y="186" text-anchor="middle" font-size="11" fill="currentColor">220</text><line x1="354.3" y1="170" x2="354.3" y2="174" stroke="currentColor"/><text x="354.3" y="186" text-anchor="middle" font-size="11" fill="currentColor">240</text><line x1="411.4" y1="170" x2="411.4" y2="174" stroke="currentColor"/><text x="411.4" y="186" text-anchor="middle" font-size="11" fill="currentColor">260</text><text x="40" y="14" font-size="12" class="t-acc">N(200, 20²): web response time in ms</text><text x="40" y="204" font-size="11" class="t-mute">blue: P(180 &lt; X &lt; 220) = P(-1 &lt; Z &lt; 1) = 0.6827</text></svg>

<div class="wex"><p class="lab">Worked example 2 (asked in CAT-2 F2 2026-27, Q1)</p>
<p class="q">Transaction time is normal with mean 18 s and SD 4 s. (a) What proportion of transactions take between 15 and 22 s? (b) Find the maximum time for a transaction to be in the fastest 10%. (c) Out of 1000 independent transactions, estimate how many take more than 25 s. (d) A manager says 25 s is "extremely unusual". Comment.</p>
<p class="sol">Solution</p>
<ol><li>(a) $z_1=\frac{15-18}4=-0.75$, $z_2=\frac{22-18}{4}=1$. $P=\Phi(1)-\Phi(-0.75)=0.8413-0.2266=0.6147$.</li>
<li>(b) Need $P(X&lt;x)=0.10$: $z_{0.10}=-1.2816$, so $x=18+4(-1.2816)=12.87$ s.</li>
<li>(c) $z=\frac{25-18}4=1.75$, $P(X&gt;25)=1-0.9599=0.0401$. Expected count $=1000\times0.0401\approx40$.</li>
<li>(d) About 4% of transactions exceed 25 s, i.e. roughly 1 in 25. That is uncommon (beyond $1.75\sigma$) but not "extremely" rare; values beyond $3\sigma$ (30 s) would deserve that word. The answer key accepts "relatively uncommon, consistent with the model".</li></ol>
<p class="ans">Answer: 0.6147; 12.87 s; about 40; uncommon but not extreme.</p></div>
<svg class="fig" viewBox="0 0 460 210" role="img" aria-label="N(18, 4²): transaction time in seconds"><polygon points="197.1,170 197.1,67.1 198.4,65.4 199.6,63.7 200.9,62.1 202.1,60.5 203.4,58.9 204.6,57.4 205.9,55.9 207.1,54.4 208.4,53.0 209.6,51.6 210.9,50.2 212.1,48.9 213.4,47.6 214.6,46.4 215.9,45.2 217.1,44.1 218.4,43.0 219.6,42.0 220.9,41.1 222.1,40.1 223.4,39.3 224.6,38.5 225.9,37.7 227.1,37.0 228.4,36.4 229.6,35.9 230.9,35.4 232.1,34.9 233.4,34.5 234.6,34.2 235.9,34.0 237.1,33.8 238.4,33.7 239.6,33.6 240.9,33.7 242.1,33.7 243.4,33.9 244.6,34.1 245.9,34.4 247.1,34.7 248.4,35.1 249.6,35.6 250.9,36.1 252.1,36.7 253.4,37.3 254.6,38.0 255.9,38.8 257.1,39.6 258.4,40.5 259.6,41.5 260.9,42.5 262.1,43.5 263.4,44.6 264.6,45.7 265.9,46.9 267.1,48.2 268.4,49.5 269.6,50.8 270.9,52.2 272.1,53.6 273.4,55.0 274.6,56.5 275.9,58.0 277.1,59.6 278.4,61.2 279.6,62.8 280.9,64.4 282.1,66.1 283.4,67.8 284.6,69.5 285.9,71.2 287.1,73.0 288.4,74.7 289.6,76.5 290.9,78.3 292.1,80.1 293.4,81.9 294.6,83.7 295.9,85.5 297.1,87.3 297.1,170" class="f-green"/><polygon points="340.0,170 340.0,140.5 341.2,141.6 342.5,142.7 343.8,143.8 345.0,144.8 346.2,145.8 347.5,146.8 348.8,147.7 350.0,148.6 351.2,149.5 352.5,150.4 353.8,151.2 355.0,152.0 356.2,152.8 357.5,153.5 358.8,154.3 360.0,155.0 361.2,155.6 362.5,156.3 363.8,156.9 365.0,157.5 366.2,158.1 367.5,158.7 368.8,159.2 370.0,159.7 371.2,160.2 372.5,160.7 373.8,161.2 375.0,161.6 376.2,162.1 377.5,162.5 378.8,162.8 380.0,163.2 381.2,163.6 382.5,163.9 383.8,164.2 385.0,164.5 386.2,164.8 387.5,165.1 388.8,165.4 390.0,165.7 391.2,165.9 392.5,166.1 393.8,166.3 395.0,166.6 396.2,166.8 397.5,166.9 398.8,167.1 400.0,167.3 401.2,167.5 402.5,167.6 403.8,167.8 405.0,167.9 406.2,168.0 407.5,168.1 408.8,168.3 410.0,168.4 411.2,168.5 412.5,168.6 413.8,168.7 415.0,168.7 416.2,168.8 417.5,168.9 418.8,169.0 420.0,169.0 421.2,169.1 422.5,169.2 423.8,169.2 425.0,169.3 426.2,169.3 427.5,169.4 428.8,169.4 430.0,169.5 431.2,169.5 432.5,169.5 433.8,169.6 435.0,169.6 436.2,169.6 437.5,169.7 438.8,169.7 440.0,169.7 440.0,170" class="f-red"/><line x1="40" y1="170" x2="440" y2="170" stroke="currentColor"/><polyline points="40.0,169.7 42.5,169.7 45.0,169.6 47.5,169.5 50.0,169.5 52.5,169.4 55.0,169.3 57.5,169.2 60.0,169.0 62.5,168.9 65.0,168.7 67.5,168.6 70.0,168.4 72.5,168.1 75.0,167.9 77.5,167.6 80.0,167.3 82.5,166.9 85.0,166.6 87.5,166.1 90.0,165.7 92.5,165.1 95.0,164.5 97.5,163.9 100.0,163.2 102.5,162.5 105.0,161.6 107.5,160.7 110.0,159.7 112.5,158.7 115.0,157.5 117.5,156.3 120.0,155.0 122.5,153.5 125.0,152.0 127.5,150.4 130.0,148.6 132.5,146.8 135.0,144.8 137.5,142.7 140.0,140.5 142.5,138.2 145.0,135.8 147.5,133.2 150.0,130.6 152.5,127.8 155.0,124.9 157.5,121.9 160.0,118.8 162.5,115.6 165.0,112.4 167.5,109.0 170.0,105.6 172.5,102.1 175.0,98.6 177.5,95.0 180.0,91.4 182.5,87.8 185.0,84.2 187.5,80.6 190.0,77.0 192.5,73.5 195.0,70.0 197.5,66.6 200.0,63.3 202.5,60.1 205.0,57.0 207.5,54.0 210.0,51.2 212.5,48.5 215.0,46.1 217.5,43.8 220.0,41.7 222.5,39.9 225.0,38.3 227.5,36.9 230.0,35.7 232.5,34.8 235.0,34.2 237.5,33.8 240.0,33.6 242.5,33.8 245.0,34.2 247.5,34.8 250.0,35.7 252.5,36.9 255.0,38.3 257.5,39.9 260.0,41.7 262.5,43.8 265.0,46.1 267.5,48.5 270.0,51.2 272.5,54.0 275.0,57.0 277.5,60.1 280.0,63.3 282.5,66.6 285.0,70.0 287.5,73.5 290.0,77.0 292.5,80.6 295.0,84.2 297.5,87.8 300.0,91.4 302.5,95.0 305.0,98.6 307.5,102.1 310.0,105.6 312.5,109.0 315.0,112.4 317.5,115.6 320.0,118.8 322.5,121.9 325.0,124.9 327.5,127.8 330.0,130.6 332.5,133.2 335.0,135.8 337.5,138.2 340.0,140.5 342.5,142.7 345.0,144.8 347.5,146.8 350.0,148.6 352.5,150.4 355.0,152.0 357.5,153.5 360.0,155.0 362.5,156.3 365.0,157.5 367.5,158.7 370.0,159.7 372.5,160.7 375.0,161.6 377.5,162.5 380.0,163.2 382.5,163.9 385.0,164.5 387.5,165.1 390.0,165.7 392.5,166.1 395.0,166.6 397.5,166.9 400.0,167.3 402.5,167.6 405.0,167.9 407.5,168.1 410.0,168.4 412.5,168.6 415.0,168.7 417.5,168.9 420.0,169.0 422.5,169.2 425.0,169.3 427.5,169.4 430.0,169.5 432.5,169.5 435.0,169.6 437.5,169.7 440.0,169.7" fill="none" class="s-acc" stroke-width="2.2"/><line x1="166.7" y1="20" x2="166.7" y2="170" class="s-blue" stroke-width="1.5" stroke-dasharray="4 3"/><text x="166.7" y="30" text-anchor="middle" font-size="11" class="t-blue">fastest 10%</text><line x1="40.0" y1="170" x2="40.0" y2="174" stroke="currentColor"/><text x="40.0" y="186" text-anchor="middle" font-size="11" fill="currentColor">4</text><line x1="125.7" y1="170" x2="125.7" y2="174" stroke="currentColor"/><text x="125.7" y="186" text-anchor="middle" font-size="11" fill="currentColor">10</text><line x1="197.1" y1="170" x2="197.1" y2="174" stroke="currentColor"/><text x="197.1" y="186" text-anchor="middle" font-size="11" fill="currentColor">15</text><line x1="240.0" y1="170" x2="240.0" y2="174" stroke="currentColor"/><text x="240.0" y="186" text-anchor="middle" font-size="11" fill="currentColor">18</text><line x1="297.1" y1="170" x2="297.1" y2="174" stroke="currentColor"/><text x="297.1" y="186" text-anchor="middle" font-size="11" fill="currentColor">22</text><line x1="340.0" y1="170" x2="340.0" y2="174" stroke="currentColor"/><text x="340.0" y="186" text-anchor="middle" font-size="11" fill="currentColor">25</text><line x1="440.0" y1="170" x2="440.0" y2="174" stroke="currentColor"/><text x="440.0" y="186" text-anchor="middle" font-size="11" fill="currentColor">32</text><text x="40" y="14" font-size="12" class="t-acc">N(18, 4²): transaction time in seconds</text><text x="40" y="204" font-size="11" class="t-mute">green: P(15 &lt; X &lt; 22) = 0.6147; red: P(X &gt; 25) = 0.0401</text></svg>

<div class="wex"><p class="lab">Worked example 3 (asked in CAT-2 F1 2026-27, Q1): finding μ and σ</p>
<p class="q">In a normal distribution, 7% of the items are under 45 and 89% are under 73. Find the mean and SD. What percentage of items are under 59?</p>
<p class="sol">Solution</p>
<ol><li>$P(X&lt;45)=0.07\Rightarrow\frac{45-\mu}{\sigma}=z_{0.07}=-1.48$ (table: $\Phi(-1.48)=0.0694$).</li>
<li>$P(X&lt;73)=0.89\Rightarrow\frac{73-\mu}{\sigma}=z_{0.89}=1.23$ ($\Phi(1.23)=0.8907$).</li>
<li>Subtract: $\frac{73-45}{\sigma}=1.23+1.48=2.71\Rightarrow\sigma=10.33$.</li>
<li>$\mu=45+1.48\sigma=45+15.29=60.29$.</li>
<li>$P(X&lt;59)=\Phi\left(\frac{59-60.29}{10.33}\right)=\Phi(-0.125)=0.4502$, i.e. about 45%.</li></ol>
<p class="ans">Answer: $\mu\approx60.3$, $\sigma\approx10.3$; about 45% are under 59.</p></div>

<div class="wex"><p class="lab">Worked example 4 (CS application: CPU temperature)</p>
<p class="q">CPU temperature under load is $N(65,5^2)$ °C. Find (a) $P(T&gt;75)$, (b) $P(60&lt;T&lt;72)$, (c) the temperature exceeded only 5% of the time.</p>
<p class="sol">Solution</p>
<ol><li>(a) $z=2$: $1-0.9772=0.0228$.</li>
<li>(b) $z_1=-1$, $z_2=1.4$: $0.9192-0.1587=0.7605$.</li>
<li>(c) $z_{0.95}=1.645$: $65+1.645(5)=73.2$ °C.</li></ol>
<p class="ans">Answer: 0.0228; 0.7605; 73.2 °C.</p></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Dividing by the variance instead of the SD: for $N(18,16)$ the SD is 4.</li>
<li>Forgetting the sign: 7% below 45 means 45 is <b>below</b> the mean, so its $z$ is negative.</li>
<li>Reading an area-from-0 table as $\Phi$: add 0.5 for positive $z$.</li>
<li>For the "fastest 10%", the cut-off is the 10th percentile (lower tail), not the 90th.</li>
</ul></div>
<div class="box tip"><p class="t">Exam tip</p><p>Draw a small bell curve, shade the region, and write the $z$ values under it. It takes 20 seconds and prevents most sign errors; examiners often give a mark for the sketch.</p></div>

<h2>3. Interactive: normal area shader</h2>
<div class="tool"><p class="tt">Normal area shader <span>choose the region, see z, Φ and the shaded area</span></p>
<div class="row"><label>μ <input data-x="nm" type="number" value="18" step="any"></label><label>σ <input data-x="ns" type="number" value="4" step="any"></label>
<select data-x="nk"><option value="btw">between a and b</option><option value="lt">less than a</option><option value="gt">greater than a</option><option value="out">outside a to b</option><option value="inv">inverse: x with P(X &lt; x) = a</option></select></div>
<div class="row"><label>a <input data-x="na" type="number" value="15" step="any"></label><label>b <input data-x="nb" type="number" value="22" step="any"></label><button class="btn p" data-x="ngo">Shade</button></div>
<div class="out" data-x="nout"></div></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Standardise</div><div class="bk">$Z=(X-\mu)/\sigma$</div></div>
<div class="flip"><div class="fr">$\Phi(-z)$</div><div class="bk">$1-\Phi(z)$</div></div>
<div class="flip"><div class="fr">68-95-99.7 rule exact</div><div class="bk">0.6827, 0.9545, 0.9973</div></div>
<div class="flip"><div class="fr">Normal MGF</div><div class="bk">$e^{\mu t+\sigma^2t^2/2}$</div></div>
<div class="flip"><div class="fr">$z$ for 95% one tail / two tails</div><div class="bk">1.645 / 1.96</div></div>
<div class="flip"><div class="fr">Inflection points</div><div class="bk">$\mu\pm\sigma$</div></div>
<div class="flip"><div class="fr">Mean deviation</div><div class="bk">$\approx\frac45\sigma$ ($0.7979\sigma$)</div></div>
<div class="flip"><div class="fr">Find μ, σ from two percentages</div><div class="bk">two equations $x_i=\mu+z_i\sigma$, subtract</div></div>
</div>
`,
  quiz: [
    {q: "X ~ N(50, 10²). The z-value of x = 65 is", o: ["1.5", "0.15", "15", "6.5"], a: 0, w: "(65−50)/10."},
    {q: "Φ(−1.2) equals", o: ["Φ(1.2)", "1 − Φ(1.2)", "−Φ(1.2)", "0.5 − Φ(1.2)"], a: 1, w: "Symmetry about 0."},
    {q: "For N(200, 20²), P(180 < X < 220) is about", o: ["0.5", "0.6827", "0.9545", "0.3413"], a: 1, w: "Within one SD."},
    {q: "The points of inflection of the normal curve are at", o: ["μ ± 2σ", "μ ± σ", "μ", "μ ± 0.6745σ"], a: 1, w: "Second derivative changes sign at μ ± σ."},
    {q: "Which is NOT a property of the normal curve?", o: ["mean = median = mode", "total area 1", "it touches the x-axis at μ ± 3σ", "symmetric about μ"], a: 2, w: "The tails never touch the axis."},
    {q: "The MGF of N(μ, σ²) is", o: ["$e^{\\mu t+\\sigma^2t^2/2}$", "$e^{\\mu t+\\sigma t^2/2}$", "$e^{\\sigma t+\\mu^2t^2/2}$", "$\\mu/(\\mu-t)$"], a: 0, w: "Completing the square in the integral."},
    {q: "N(18, 4²): P(X > 25) is", o: ["0.0401", "0.9599", "0.0228", "0.1587"], a: 0, w: "z = 1.75, 1 − 0.9599."},
    {q: "The maximum time in the fastest 10% for N(18, 4²) is", o: ["23.13", "12.87", "16.72", "10"], a: 1, w: "18 − 1.2816 × 4."},
    {q: "7% of items are under 45. The z used for 45 is about", o: ["1.48", "−1.48", "0.07", "−0.07"], a: 1, w: "Lower tail of 0.07, negative z."},
    {q: "If X ~ N(10, 3²) and Y ~ N(5, 4²) independent, X − Y is", o: ["N(5, 1²)", "N(5, 5²)", "N(15, 7²)", "N(5, 7²)"], a: 1, w: "Variances add: 9 + 16 = 25."},
    {q: "Mean deviation about the mean of a normal distribution is about", o: ["σ", "0.8σ", "0.67σ", "2σ"], a: 1, w: "σ√(2/π) ≈ 0.7979σ ≈ (4/5)σ."},
    {q: "If a table gives area from 0 to z, A(1) = 0.3413. Then Φ(1) =", o: ["0.3413", "0.8413", "0.1587", "0.6826"], a: 1, w: "Add the left half, 0.5."},
    {q: "Spot the error: 'X ~ N(18, 16), so z for 22 is (22 − 18)/16 = 0.25'.", o: ["Divide by σ = 4, giving 1", "Should be (18 − 22)/16", "Should use 16²", "No error"], a: 0, w: "16 is the variance."},
    {q: "Within μ ± 2σ, the exact area is", o: ["0.9544", "0.9545", "0.9546", "0.95"], a: 1, w: "2Φ(2) − 1 = 0.95450."},
    {q: "The 95th percentile of N(65, 5²) is", o: ["73.2", "74.8", "70", "56.8"], a: 0, w: "65 + 1.645 × 5."}
  ],
  exam: [
    {q: "The time required by a software system to complete a transaction is normally distributed with mean 18 s and SD 4 s. (a) What proportion of transactions require between 15 and 22 s? (b) Find the maximum time for a transaction to belong to the fastest 10%. (c) Of 1000 independent transactions, estimate the number taking more than 25 s. (d) A manager claims a transaction taking 25 s is 'extremely unusual'. Comment. (Asked in CAT-2 F2 2026-27)", m: 10, ans: String.raw`<p>(a) $z_1=-0.75$, $z_2=1$: $0.8413-0.2266=0.6147$. (2 marks)</p>
<p>(b) $z_{0.10}=-1.2816$, $x=18-5.13=12.87$ s. (2 marks)</p>
<p>(c) $z=1.75$, $P(X&gt;25)=0.0401$; $1000\times0.0401\approx40$. (3 marks)</p>
<p>(d) About 4% exceed 25 s: uncommon, but 40 in every 1000 is not extremely rare; the model supports "unusual", not "extremely unusual" (that would be beyond about $3\sigma$). (3 marks)</p>`},
    {q: "In a normal distribution, 7% of the items are under 45 and 89% are under 73. What are the mean and standard deviation? What percentage of items are under 59? (Asked in CAT-2 F1 2026-27)", m: 10, ans: String.raw`<p>$\frac{45-\mu}{\sigma}=-1.48$ and $\frac{73-\mu}{\sigma}=1.23$ (from tables). (4 marks)</p>
<p>Subtracting: $28/\sigma=2.71$, $\sigma=10.33$; $\mu=45+1.48(10.33)=60.29$. (3 marks)</p>
<p>$P(X&lt;59)=\Phi(-0.125)\approx0.45$, i.e. about 45%. (3 marks)</p>`},
    {q: "Define the normal distribution and list its important properties. Derive its moment generating function.", m: 10, ans: String.raw`<p>pdf $f(x)=\frac1{\sigma\sqrt{2\pi}}e^{-(x-\mu)^2/(2\sigma^2)}$. (2 marks)</p>
<p>Properties: symmetric bell; mean = median = mode; area 1; asymptotic to the axis; inflection at $\mu\pm\sigma$; 68.27/95.45/99.73% rule; MD ≈ $0.8\sigma$; quartiles equidistant from median; linear combinations of independent normals are normal. (4 marks)</p>
<p>MGF: $M(t)=e^{\mu t}E(e^{\sigma tZ})$, $E(e^{sZ})=\frac1{\sqrt{2\pi}}\int e^{-(z-s)^2/2+s^2/2}dz=e^{s^2/2}$, so $M(t)=e^{\mu t+\sigma^2t^2/2}$. (4 marks)</p>`},
    {q: "A web application has response times normally distributed with mean 200 ms and SD 20 ms. (a) Find the probability that the response time lies between 180 and 220 ms. (b) Find the mean and variance and interpret them. (c) What response time is exceeded by only 1% of requests?", m: 10, ans: String.raw`<p>(a) $P(-1&lt;Z&lt;1)=0.6827$. (3 marks)</p>
<p>(b) Mean 200 ms, variance 400 ms²: typical response 200 ms; about 68% within ±20 ms. (3 marks)</p>
<p>(c) $z_{0.99}=2.326$: $200+2.326(20)=246.5$ ms. (4 marks)</p>`},
    {q: "Network latency is N(50, 8²) ms. Find (i) P(latency > 62 ms), (ii) P(40 < latency < 60), (iii) the 90th percentile of latency.", m: 5, ans: String.raw`<p>(i) $z=1.5$: $1-0.9332=0.0668$. (ii) $z=\pm1.25$: $2(0.8944)-1=0.7887$. (iii) $50+1.2816(8)=60.25$ ms.</p>`},
    {q: "Explain the standardisation of a normal variable and why it is needed. State the properties of the distribution function Φ(z).", m: 5, ans: String.raw`<p>$Z=(X-\mu)/\sigma$ maps every $N(\mu,\sigma^2)$ onto $N(0,1)$, so one table of $\Phi$ serves every normal distribution (the integral of the normal density has no closed form). Properties: $\Phi(-z)=1-\Phi(z)$; $P(a\le X\le b)=\Phi(\frac{b-\mu}\sigma)-\Phi(\frac{a-\mu}\sigma)$; $P(Z\le a)=P(Z\ge-a)$; $\Phi(0)=0.5$; $\Phi$ increases from 0 to 1.</p>`}
  ],
  init: function (root) {
    var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
    function erf(x) { var s = x < 0 ? -1 : 1; x = Math.abs(x); var t = 1 / (1 + 0.3275911 * x); var y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x); return s * y; }
    function Phi(z) { return 0.5 * (1 + erf(z / Math.SQRT2)); }
    function inv(p) { var lo = -8, hi = 8; for (var i = 0; i < 80; i++) { var m = (lo + hi) / 2; if (Phi(m) < p) lo = m; else hi = m; } return (lo + hi) / 2; }
    function go() {
      var out = q('nout'), mu = Number(q('nm').value), sd = Number(q('ns').value), k = q('nk').value, a = Number(q('na').value), b = Number(q('nb').value);
      if (!(sd > 0) || !isFinite(mu) || !isFinite(a)) { out.textContent = 'Enter μ, σ > 0 and a.'; return; }
      var regs = [], txt = '', pr;
      if (k === 'inv') {
        if (!(a > 0 && a < 1)) { out.textContent = 'For the inverse, a must be a probability between 0 and 1.'; return; }
        var z0 = inv(a), x0 = mu + z0 * sd; regs = [[-1e9, z0]];
        txt = '<p>$z$ with $\\Phi(z)=' + a + '$ is $' + z0.toFixed(4) + '$, so $x=\\mu+z\\sigma=' + mu + '+(' + z0.toFixed(4) + ')(' + sd + ')=' + x0.toFixed(4) + '$.</p>';
      } else {
        var za = (a - mu) / sd, zb = (b - mu) / sd;
        if ((k === 'btw' || k === 'out') && !(b > a)) { out.textContent = 'Need b > a.'; return; }
        var A = Phi(za), B = Phi(zb);
        if (k === 'lt') { pr = A; regs = [[-1e9, za]]; txt = '$P(X&lt;' + a + ')=\\Phi(' + za.toFixed(4) + ')=' + pr.toFixed(4) + '$'; }
        else if (k === 'gt') { pr = 1 - A; regs = [[za, 1e9]]; txt = '$P(X&gt;' + a + ')=1-\\Phi(' + za.toFixed(4) + ')=1-' + A.toFixed(4) + '=' + pr.toFixed(4) + '$'; }
        else if (k === 'btw') { pr = B - A; regs = [[za, zb]]; txt = '$P(' + a + '&lt;X&lt;' + b + ')=\\Phi(' + zb.toFixed(4) + ')-\\Phi(' + za.toFixed(4) + ')=' + B.toFixed(4) + '-' + A.toFixed(4) + '=' + pr.toFixed(4) + '$'; }
        else { pr = 1 - (B - A); regs = [[-1e9, za], [zb, 1e9]]; txt = '$P(X&lt;' + a + ')+P(X&gt;' + b + ')=' + A.toFixed(4) + '+' + (1 - B).toFixed(4) + '=' + pr.toFixed(4) + '$'; }
        txt = '<p>$z_a=\\frac{' + a + '-' + mu + '}{' + sd + '}=' + za.toFixed(4) + '$' + ((k === 'btw' || k === 'out') ? ', $z_b=\\frac{' + b + '-' + mu + '}{' + sd + '}=' + zb.toFixed(4) + '$' : '') + '</p><p><b>' + txt + '</b></p>';
      }
      var X = function (z) { return 30 + 400 * (z + 4) / 8; }, Y = function (z) { return 150 - 120 * Math.exp(-z * z / 2); };
      var s = '<svg viewBox="0 0 460 185" class="fig" role="img" aria-label="Standard normal curve with shaded region">';
      regs.forEach(function (r) { var u = Math.max(-4, r[0]), v = Math.min(4, r[1]); if (v <= u) return; var p = X(u).toFixed(1) + ',150 '; for (var i = 0; i <= 60; i++) { var z = u + (v - u) * i / 60; p += X(z).toFixed(1) + ',' + Y(z).toFixed(1) + ' '; } p += X(v).toFixed(1) + ',150'; s += '<polygon points="' + p + '" class="f-amber"/>'; });
      var c = ''; for (var i = 0; i <= 160; i++) { var z = -4 + 8 * i / 160; c += X(z).toFixed(1) + ',' + Y(z).toFixed(1) + ' '; }
      s += '<line x1="30" y1="150" x2="430" y2="150" stroke="currentColor"/><polyline points="' + c + '" fill="none" class="s-acc" stroke-width="2"/>';
      for (var t = -3; t <= 3; t++) s += '<text x="' + X(t).toFixed(1) + '" y="164" text-anchor="middle" font-size="10" fill="currentColor">' + t + '</text><text x="' + X(t).toFixed(1) + '" y="177" text-anchor="middle" font-size="9" class="t-mute">' + (Math.round((mu + t * sd) * 100) / 100) + '</text>';
      s += '</svg>';
      out.innerHTML = txt + s + '<p class="t-mute">Top row of labels: z. Bottom row: x.</p>';
      if (window.renderMath) window.renderMath(out);
    }
    q('ngo').addEventListener('click', go);
    q('nk').addEventListener('change', function () { if (q('nk').value === 'inv') { q('na').value = 0.1; } go(); });
    go();
  }
});

COURSE.lessons.push({
  id: 'm2-7',
  mod: 2,
  title: 'Gamma and Weibull distributions (waiting times and reliability)',
  min: 45,
  hy: true,
  html: String.raw`
<p class="lead">The gamma distribution generalises the exponential: it is the waiting time until the $\alpha$-th random event. The Weibull generalises it in another direction: its failure rate can fall, stay constant or rise with age, which makes it the standard model for component lifetimes (hard disks, SSDs, bearings). A Weibull question was asked in both CAT-2 F2 and the FAT.</p>

<h2>1. The gamma function</h2>
<div class="box formula"><p class="t">Gamma function</p>
$$\Gamma(\alpha)=\int_0^\infty x^{\alpha-1}e^{-x}\,dx,\ \alpha&gt;0;\qquad \Gamma(\alpha+1)=\alpha\Gamma(\alpha);\qquad \Gamma(n)=(n-1)!;\qquad \Gamma(1)=1;\qquad \Gamma\!\left(\tfrac12\right)=\sqrt\pi$$
<p>Useful: $\Gamma(\tfrac32)=\tfrac12\sqrt\pi=0.8862$, $\Gamma(\tfrac52)=\tfrac34\sqrt\pi=1.3293$, $\Gamma(\tfrac72)=\tfrac{15}8\sqrt\pi=3.3234$. Also $\int_0^\infty x^{n}e^{-ax}dx=\frac{\Gamma(n+1)}{a^{n+1}}$.</p></div>

<h2>2. Gamma distribution</h2>
<div class="box def"><p class="t">Definition (Walpole form, shape α and scale β)</p>
$$f(x)=\frac{1}{\beta^\alpha\Gamma(\alpha)}\,x^{\alpha-1}e^{-x/\beta},\qquad x&gt;0,\ \alpha&gt;0,\ \beta&gt;0$$
<p>Rate form (many slides and Ross): with $\lambda=1/\beta$, $f(x)=\dfrac{\lambda^\alpha x^{\alpha-1}e^{-\lambda x}}{\Gamma(\alpha)}$. Same distribution, different label.</p></div>
<div class="box formula"><p class="t">Gamma formulas</p>
$$E(X)=\alpha\beta=\frac\alpha\lambda,\qquad V(X)=\alpha\beta^2=\frac{\alpha}{\lambda^2},\qquad M_X(t)=(1-\beta t)^{-\alpha}=\left(\frac{\lambda}{\lambda-t}\right)^{\alpha}$$
<p>For whole-number $\alpha$ (Erlang): $P(X\le x)=1-\sum_{k=0}^{\alpha-1}e^{-x/\beta}\frac{(x/\beta)^k}{k!}$, because "the $\alpha$-th event has happened by time $x$" means "at least $\alpha$ Poisson events in $[0,x]$".</p></div>
<div class="steps">
<div class="st">Mean: $E(X)=\frac{1}{\beta^\alpha\Gamma(\alpha)}\int_0^\infty x^{\alpha}e^{-x/\beta}dx=\frac{\Gamma(\alpha+1)\beta^{\alpha+1}}{\beta^\alpha\Gamma(\alpha)}=\alpha\beta$.</div>
<div class="st">$E(X^2)=\frac{\Gamma(\alpha+2)\beta^{\alpha+2}}{\beta^\alpha\Gamma(\alpha)}=\alpha(\alpha+1)\beta^2$, so $V(X)=\alpha(\alpha+1)\beta^2-\alpha^2\beta^2=\alpha\beta^2$.</div>
<div class="st">MGF: $\frac{1}{\beta^\alpha\Gamma(\alpha)}\int_0^\infty x^{\alpha-1}e^{-x(1/\beta-t)}dx=\frac{1}{\beta^\alpha}\left(\frac{1}{1/\beta-t}\right)^\alpha=(1-\beta t)^{-\alpha}$ for $t&lt;1/\beta$.</div>
</div>
<svg class="fig" viewBox="0 0 460 210" role="img" aria-label="Gamma densities with β = 1 (shape α changes)"><line x1="40" y1="170" x2="440" y2="170" stroke="currentColor"/><polyline points="40.0,170.0 42.5,35.8 45.0,43.9 47.5,51.6 50.0,58.7 52.5,65.5 55.0,71.8 57.5,77.8 60.0,83.4 62.5,88.6 65.0,93.5 67.5,98.2 70.0,102.5 72.5,106.6 75.0,110.4 77.5,114.1 80.0,117.4 82.5,120.6 85.0,123.6 87.5,126.4 90.0,129.1 92.5,131.6 95.0,133.9 97.5,136.1 100.0,138.1 102.5,140.1 105.0,141.9 107.5,143.6 110.0,145.2 112.5,146.7 115.0,148.1 117.5,149.4 120.0,150.7 122.5,151.8 125.0,152.9 127.5,154.0 130.0,154.9 132.5,155.9 135.0,156.7 137.5,157.5 140.0,158.3 142.5,159.0 145.0,159.7 147.5,160.3 150.0,160.9 152.5,161.4 155.0,161.9 157.5,162.4 160.0,162.9 162.5,163.3 165.0,163.7 167.5,164.1 170.0,164.5 172.5,164.8 175.0,165.1 177.5,165.4 180.0,165.7 182.5,165.9 185.0,166.2 187.5,166.4 190.0,166.6 192.5,166.8 195.0,167.0 197.5,167.2 200.0,167.4 202.5,167.5 205.0,167.7 207.5,167.8 210.0,168.0 212.5,168.1 215.0,168.2 217.5,168.3 220.0,168.4 222.5,168.5 225.0,168.6 227.5,168.7 230.0,168.8 232.5,168.8 235.0,168.9 237.5,169.0 240.0,169.0 242.5,169.1 245.0,169.2 247.5,169.2 250.0,169.3 252.5,169.3 255.0,169.3 257.5,169.4 260.0,169.4 262.5,169.5 265.0,169.5 267.5,169.5 270.0,169.5 272.5,169.6 275.0,169.6 277.5,169.6 280.0,169.6 282.5,169.7 285.0,169.7 287.5,169.7 290.0,169.7 292.5,169.7 295.0,169.8 297.5,169.8 300.0,169.8 302.5,169.8 305.0,169.8 307.5,169.8 310.0,169.8 312.5,169.8 315.0,169.9 317.5,169.9 320.0,169.9 322.5,169.9 325.0,169.9 327.5,169.9 330.0,169.9 332.5,169.9 335.0,169.9 337.5,169.9 340.0,169.9 342.5,169.9 345.0,169.9 347.5,169.9 350.0,169.9 352.5,169.9 355.0,169.9 357.5,169.9 360.0,170.0 362.5,170.0 365.0,170.0 367.5,170.0 370.0,170.0 372.5,170.0 375.0,170.0 377.5,170.0 380.0,170.0 382.5,170.0 385.0,170.0 387.5,170.0 390.0,170.0 392.5,170.0 395.0,170.0 397.5,170.0 400.0,170.0 402.5,170.0 405.0,170.0 407.5,170.0 410.0,170.0 412.5,170.0 415.0,170.0 417.5,170.0 420.0,170.0 422.5,170.0 425.0,170.0 427.5,170.0 430.0,170.0 432.5,170.0 435.0,170.0 437.5,170.0 440.0,170.0" fill="none" class="s-blue" stroke-width="2.2"/><polyline points="40.0,170.0 42.5,161.6 45.0,154.2 47.5,147.8 50.0,142.2 52.5,137.3 55.0,133.2 57.5,129.6 60.0,126.7 62.5,124.2 65.0,122.2 67.5,120.6 70.0,119.4 72.5,118.5 75.0,117.9 77.5,117.6 80.0,117.4 82.5,117.5 85.0,117.8 87.5,118.3 90.0,118.8 92.5,119.5 95.0,120.3 97.5,121.2 100.0,122.2 102.5,123.2 105.0,124.3 107.5,125.4 110.0,126.6 112.5,127.7 115.0,128.9 117.5,130.1 120.0,131.3 122.5,132.5 125.0,133.7 127.5,134.9 130.0,136.1 132.5,137.3 135.0,138.4 137.5,139.6 140.0,140.7 142.5,141.8 145.0,142.8 147.5,143.9 150.0,144.9 152.5,145.9 155.0,146.8 157.5,147.8 160.0,148.7 162.5,149.5 165.0,150.4 167.5,151.2 170.0,152.0 172.5,152.8 175.0,153.5 177.5,154.2 180.0,154.9 182.5,155.6 185.0,156.2 187.5,156.8 190.0,157.4 192.5,158.0 195.0,158.5 197.5,159.0 200.0,159.5 202.5,160.0 205.0,160.5 207.5,160.9 210.0,161.3 212.5,161.7 215.0,162.1 217.5,162.5 220.0,162.9 222.5,163.2 225.0,163.5 227.5,163.8 230.0,164.1 232.5,164.4 235.0,164.7 237.5,164.9 240.0,165.2 242.5,165.4 245.0,165.6 247.5,165.9 250.0,166.1 252.5,166.3 255.0,166.4 257.5,166.6 260.0,166.8 262.5,166.9 265.0,167.1 267.5,167.2 270.0,167.4 272.5,167.5 275.0,167.6 277.5,167.8 280.0,167.9 282.5,168.0 285.0,168.1 287.5,168.2 290.0,168.3 292.5,168.4 295.0,168.4 297.5,168.5 300.0,168.6 302.5,168.7 305.0,168.7 307.5,168.8 310.0,168.9 312.5,168.9 315.0,169.0 317.5,169.0 320.0,169.1 322.5,169.1 325.0,169.2 327.5,169.2 330.0,169.3 332.5,169.3 335.0,169.3 337.5,169.4 340.0,169.4 342.5,169.4 345.0,169.5 347.5,169.5 350.0,169.5 352.5,169.5 355.0,169.6 357.5,169.6 360.0,169.6 362.5,169.6 365.0,169.7 367.5,169.7 370.0,169.7 372.5,169.7 375.0,169.7 377.5,169.7 380.0,169.8 382.5,169.8 385.0,169.8 387.5,169.8 390.0,169.8 392.5,169.8 395.0,169.8 397.5,169.8 400.0,169.8 402.5,169.8 405.0,169.9 407.5,169.9 410.0,169.9 412.5,169.9 415.0,169.9 417.5,169.9 420.0,169.9 422.5,169.9 425.0,169.9 427.5,169.9 430.0,169.9 432.5,169.9 435.0,169.9 437.5,169.9 440.0,169.9" fill="none" class="s-green" stroke-width="2.2"/><polyline points="40.0,170.0 42.5,170.0 45.0,170.0 47.5,169.9 50.0,169.7 52.5,169.5 55.0,169.1 57.5,168.7 60.0,168.2 62.5,167.6 65.0,166.9 67.5,166.1 70.0,165.3 72.5,164.3 75.0,163.4 77.5,162.3 80.0,161.2 82.5,160.1 85.0,159.0 87.5,157.8 90.0,156.7 92.5,155.5 95.0,154.4 97.5,153.2 100.0,152.1 102.5,151.0 105.0,149.9 107.5,148.8 110.0,147.8 112.5,146.9 115.0,145.9 117.5,145.1 120.0,144.2 122.5,143.4 125.0,142.7 127.5,142.0 130.0,141.4 132.5,140.8 135.0,140.3 137.5,139.9 140.0,139.5 142.5,139.1 145.0,138.8 147.5,138.5 150.0,138.3 152.5,138.2 155.0,138.1 157.5,138.0 160.0,138.0 162.5,138.0 165.0,138.1 167.5,138.2 170.0,138.3 172.5,138.5 175.0,138.7 177.5,138.9 180.0,139.2 182.5,139.5 185.0,139.8 187.5,140.1 190.0,140.5 192.5,140.9 195.0,141.2 197.5,141.7 200.0,142.1 202.5,142.5 205.0,143.0 207.5,143.5 210.0,143.9 212.5,144.4 215.0,144.9 217.5,145.4 220.0,145.9 222.5,146.4 225.0,146.9 227.5,147.4 230.0,147.9 232.5,148.4 235.0,148.9 237.5,149.4 240.0,149.9 242.5,150.4 245.0,150.9 247.5,151.4 250.0,151.9 252.5,152.4 255.0,152.9 257.5,153.3 260.0,153.8 262.5,154.3 265.0,154.7 267.5,155.2 270.0,155.6 272.5,156.0 275.0,156.4 277.5,156.8 280.0,157.3 282.5,157.6 285.0,158.0 287.5,158.4 290.0,158.8 292.5,159.1 295.0,159.5 297.5,159.8 300.0,160.2 302.5,160.5 305.0,160.8 307.5,161.1 310.0,161.4 312.5,161.7 315.0,162.0 317.5,162.3 320.0,162.6 322.5,162.8 325.0,163.1 327.5,163.3 330.0,163.6 332.5,163.8 335.0,164.0 337.5,164.2 340.0,164.4 342.5,164.6 345.0,164.8 347.5,165.0 350.0,165.2 352.5,165.4 355.0,165.6 357.5,165.7 360.0,165.9 362.5,166.1 365.0,166.2 367.5,166.4 370.0,166.5 372.5,166.6 375.0,166.8 377.5,166.9 380.0,167.0 382.5,167.1 385.0,167.3 387.5,167.4 390.0,167.5 392.5,167.6 395.0,167.7 397.5,167.8 400.0,167.9 402.5,167.9 405.0,168.0 407.5,168.1 410.0,168.2 412.5,168.3 415.0,168.3 417.5,168.4 420.0,168.5 422.5,168.5 425.0,168.6 427.5,168.7 430.0,168.7 432.5,168.8 435.0,168.8 437.5,168.9 440.0,168.9" fill="none" class="s-red" stroke-width="2.2"/><line x1="40.0" y1="170" x2="40.0" y2="174" stroke="currentColor"/><text x="40.0" y="186" text-anchor="middle" font-size="11" fill="currentColor">0</text><line x1="120.0" y1="170" x2="120.0" y2="174" stroke="currentColor"/><text x="120.0" y="186" text-anchor="middle" font-size="11" fill="currentColor">2</text><line x1="200.0" y1="170" x2="200.0" y2="174" stroke="currentColor"/><text x="200.0" y="186" text-anchor="middle" font-size="11" fill="currentColor">4</text><line x1="280.0" y1="170" x2="280.0" y2="174" stroke="currentColor"/><text x="280.0" y="186" text-anchor="middle" font-size="11" fill="currentColor">6</text><line x1="360.0" y1="170" x2="360.0" y2="174" stroke="currentColor"/><text x="360.0" y="186" text-anchor="middle" font-size="11" fill="currentColor">8</text><line x1="440.0" y1="170" x2="440.0" y2="174" stroke="currentColor"/><text x="440.0" y="186" text-anchor="middle" font-size="11" fill="currentColor">10</text><text x="40" y="14" font-size="12" class="t-acc">Gamma densities with β = 1 (shape α changes)</text><text x="40" y="204" font-size="11" class="t-mute">α = 1 is the exponential; larger α moves the hump right (mean αβ)</text><line x1="300" y1="40" x2="318" y2="40" class="s-blue" stroke-width="3"/><text x="324" y="44" font-size="11" class="t-blue">α = 1 (exponential)</text><line x1="300" y1="56" x2="318" y2="56" class="s-green" stroke-width="3"/><text x="324" y="60" font-size="11" class="t-green">α = 2</text><line x1="300" y1="72" x2="318" y2="72" class="s-red" stroke-width="3"/><text x="324" y="76" font-size="11" class="t-red">α = 4</text></svg>
<div class="cards">
<div class="card2 blue"><b>α = 1</b>exponential with mean β</div>
<div class="card2 green"><b>α = n (integer)</b>time to the n-th Poisson event (Erlang): sum of n independent exponentials</div>
<div class="card2 purple"><b>α = ν/2, β = 2</b>chi-square with ν degrees of freedom (lesson m2-10)</div>
<div class="card2 teal"><b>Additive</b>independent Gamma(α₁, β) + Gamma(α₂, β) = Gamma(α₁+α₂, β)</div>
</div>

<div class="wex"><p class="lab">Worked example 1 (Walpole type)</p>
<p class="q">Calls arrive at a switchboard as a Poisson process with an average of 5 per minute. Find the probability that up to one minute elapses by the time 2 calls have arrived.</p>
<p class="sol">Solution</p>
<ol><li>Waiting time to the 2nd call: gamma with $\alpha=2$, $\beta=1/5$ min (rate $\lambda=5$).</li>
<li>$P(X\le1)=\int_0^1 25x e^{-5x}dx$, or via the Poisson link: $1-P(\text{0 or 1 call in 1 min})=1-e^{-5}(1+5)$.</li>
<li>$=1-6e^{-5}=1-0.0404=0.9596$.</li></ol>
<p class="ans">Answer: 0.9596.</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Requests reach a server at 2 per second (Poisson). Let $X$ be the time until the 3rd request. Find the mean, variance and $P(X\le1)$.</p>
<p class="sol">Solution</p>
<ol><li>$X\sim\text{Gamma}(\alpha=3,\ \beta=\tfrac12)$.</li>
<li>$E(X)=\alpha\beta=1.5$ s, $V(X)=\alpha\beta^2=0.75$ s².</li>
<li>$P(X\le1)=1-e^{-2}\left(1+2+\frac{2^2}{2}\right)=1-5e^{-2}=1-0.6767=0.3233$.</li></ol>
<p class="ans">Answer: 1.5 s; 0.75 s²; 0.3233.</p></div>

<h2>3. Weibull distribution</h2>
<div class="box def"><p class="t">Definition (Walpole form, used in your CAT-2 answer key)</p>
$$f(x)=\alpha\beta x^{\beta-1}e^{-\alpha x^\beta},\ x&gt;0;\qquad F(x)=1-e^{-\alpha x^\beta};\qquad R(x)=P(X&gt;x)=e^{-\alpha x^\beta}$$
<p>$\beta$ is the <b>shape</b>; $\alpha$ sets the scale. With $\beta=1$ it is the exponential with rate $\alpha$. Another common form is $F(x)=1-e^{-(x/\eta)^k}$; then $\alpha=\eta^{-k}$, $\beta=k$.</p></div>
<div class="box formula"><p class="t">Weibull formulas</p>
$$E(X)=\alpha^{-1/\beta}\,\Gamma\!\left(1+\frac1\beta\right),\qquad V(X)=\alpha^{-2/\beta}\left[\Gamma\!\left(1+\frac2\beta\right)-\Gamma^2\!\left(1+\frac1\beta\right)\right]$$
<p>Failure (hazard) rate $h(x)=\dfrac{f(x)}{R(x)}=\alpha\beta x^{\beta-1}$: decreasing if $\beta&lt;1$ (early failures, "infant mortality"), constant if $\beta=1$ (random failures), increasing if $\beta&gt;1$ (wear-out).</p></div>
<div class="steps">
<div class="st">Derive $F$: $\int_0^x\alpha\beta u^{\beta-1}e^{-\alpha u^\beta}du$. Put $w=\alpha u^\beta$, $dw=\alpha\beta u^{\beta-1}du$: $\int_0^{\alpha x^\beta}e^{-w}dw=1-e^{-\alpha x^\beta}$.</div>
<div class="st">Mean: $E(X)=\int_0^\infty x\,\alpha\beta x^{\beta-1}e^{-\alpha x^\beta}dx$. Same substitution, $x=(w/\alpha)^{1/\beta}$: $E(X)=\int_0^\infty(w/\alpha)^{1/\beta}e^{-w}dw=\alpha^{-1/\beta}\Gamma(1+1/\beta)$.</div>
<div class="st">Likewise $E(X^2)=\alpha^{-2/\beta}\Gamma(1+2/\beta)$, giving the variance formula.</div>
</div>
<svg class="fig" viewBox="0 0 460 210" role="img" aria-label="Weibull densities with α = 1 (shape β changes)"><line x1="40" y1="170" x2="440" y2="170" stroke="currentColor"/><polyline points="40.0,170.0 42.5,20.0 45.0,20.0 47.5,23.2 50.0,47.0 52.5,63.2 55.0,75.1 57.5,84.3 60.0,91.6 62.5,97.7 65.0,102.7 67.5,107.1 70.0,110.9 72.5,114.2 75.0,117.1 77.5,119.8 80.0,122.1 82.5,124.3 85.0,126.2 87.5,128.0 90.0,129.6 92.5,131.1 95.0,132.5 97.5,133.8 100.0,135.1 102.5,136.2 105.0,137.3 107.5,138.3 110.0,139.2 112.5,140.1 115.0,140.9 117.5,141.7 120.0,142.5 122.5,143.2 125.0,143.9 127.5,144.5 130.0,145.1 132.5,145.7 135.0,146.3 137.5,146.8 140.0,147.4 142.5,147.8 145.0,148.3 147.5,148.8 150.0,149.2 152.5,149.6 155.0,150.1 157.5,150.4 160.0,150.8 162.5,151.2 165.0,151.5 167.5,151.9 170.0,152.2 172.5,152.5 175.0,152.8 177.5,153.1 180.0,153.4 182.5,153.7 185.0,154.0 187.5,154.3 190.0,154.5 192.5,154.8 195.0,155.0 197.5,155.2 200.0,155.5 202.5,155.7 205.0,155.9 207.5,156.1 210.0,156.3 212.5,156.5 215.0,156.7 217.5,156.9 220.0,157.1 222.5,157.3 225.0,157.5 227.5,157.6 230.0,157.8 232.5,158.0 235.0,158.1 237.5,158.3 240.0,158.5 242.5,158.6 245.0,158.8 247.5,158.9 250.0,159.0 252.5,159.2 255.0,159.3 257.5,159.4 260.0,159.6 262.5,159.7 265.0,159.8 267.5,160.0 270.0,160.1 272.5,160.2 275.0,160.3 277.5,160.4 280.0,160.5 282.5,160.6 285.0,160.7 287.5,160.8 290.0,161.0 292.5,161.1 295.0,161.2 297.5,161.2 300.0,161.3 302.5,161.4 305.0,161.5 307.5,161.6 310.0,161.7 312.5,161.8 315.0,161.9 317.5,162.0 320.0,162.1 322.5,162.1 325.0,162.2 327.5,162.3 330.0,162.4 332.5,162.4 335.0,162.5 337.5,162.6 340.0,162.7 342.5,162.7 345.0,162.8 347.5,162.9 350.0,163.0 352.5,163.0 355.0,163.1 357.5,163.1 360.0,163.2 362.5,163.3 365.0,163.3 367.5,163.4 370.0,163.5 372.5,163.5 375.0,163.6 377.5,163.6 380.0,163.7 382.5,163.8 385.0,163.8 387.5,163.9 390.0,163.9 392.5,164.0 395.0,164.0 397.5,164.1 400.0,164.1 402.5,164.2 405.0,164.2 407.5,164.3 410.0,164.3 412.5,164.4 415.0,164.4 417.5,164.5 420.0,164.5 422.5,164.6 425.0,164.6 427.5,164.6 430.0,164.7 432.5,164.7 435.0,164.8 437.5,164.8 440.0,164.9" fill="none" class="s-purple" stroke-width="2.2"/><polyline points="40.0,170.0 42.5,92.3 45.0,93.5 47.5,94.7 50.0,95.8 52.5,97.0 55.0,98.1 57.5,99.2 60.0,100.3 62.5,101.4 65.0,102.5 67.5,103.5 70.0,104.6 72.5,105.6 75.0,106.6 77.5,107.5 80.0,108.5 82.5,109.5 85.0,110.4 87.5,111.3 90.0,112.2 92.5,113.1 95.0,114.0 97.5,114.9 100.0,115.7 102.5,116.6 105.0,117.4 107.5,118.2 110.0,119.0 112.5,119.8 115.0,120.6 117.5,121.4 120.0,122.1 122.5,122.9 125.0,123.6 127.5,124.3 130.0,125.0 132.5,125.7 135.0,126.4 137.5,127.1 140.0,127.7 142.5,128.4 145.0,129.0 147.5,129.7 150.0,130.3 152.5,130.9 155.0,131.5 157.5,132.1 160.0,132.7 162.5,133.3 165.0,133.9 167.5,134.4 170.0,135.0 172.5,135.5 175.0,136.0 177.5,136.6 180.0,137.1 182.5,137.6 185.0,138.1 187.5,138.6 190.0,139.1 192.5,139.6 195.0,140.0 197.5,140.5 200.0,141.0 202.5,141.4 205.0,141.9 207.5,142.3 210.0,142.7 212.5,143.1 215.0,143.6 217.5,144.0 220.0,144.4 222.5,144.8 225.0,145.2 227.5,145.5 230.0,145.9 232.5,146.3 235.0,146.7 237.5,147.0 240.0,147.4 242.5,147.7 245.0,148.1 247.5,148.4 250.0,148.8 252.5,149.1 255.0,149.4 257.5,149.7 260.0,150.0 262.5,150.3 265.0,150.7 267.5,151.0 270.0,151.2 272.5,151.5 275.0,151.8 277.5,152.1 280.0,152.4 282.5,152.7 285.0,152.9 287.5,153.2 290.0,153.5 292.5,153.7 295.0,154.0 297.5,154.2 300.0,154.5 302.5,154.7 305.0,154.9 307.5,155.2 310.0,155.4 312.5,155.6 315.0,155.8 317.5,156.1 320.0,156.3 322.5,156.5 325.0,156.7 327.5,156.9 330.0,157.1 332.5,157.3 335.0,157.5 337.5,157.7 340.0,157.9 342.5,158.1 345.0,158.3 347.5,158.4 350.0,158.6 352.5,158.8 355.0,159.0 357.5,159.1 360.0,159.3 362.5,159.5 365.0,159.6 367.5,159.8 370.0,160.0 372.5,160.1 375.0,160.3 377.5,160.4 380.0,160.6 382.5,160.7 385.0,160.9 387.5,161.0 390.0,161.1 392.5,161.3 395.0,161.4 397.5,161.5 400.0,161.7 402.5,161.8 405.0,161.9 407.5,162.1 410.0,162.2 412.5,162.3 415.0,162.4 417.5,162.5 420.0,162.7 422.5,162.8 425.0,162.9 427.5,163.0 430.0,163.1 432.5,163.2 435.0,163.3 437.5,163.4 440.0,163.5" fill="none" class="s-blue" stroke-width="2.2"/><polyline points="40.0,170.0 42.5,167.5 45.0,165.1 47.5,162.6 50.0,160.2 52.5,157.7 55.0,155.3 57.5,152.9 60.0,150.6 62.5,148.2 65.0,145.9 67.5,143.7 70.0,141.4 72.5,139.2 75.0,137.1 77.5,135.0 80.0,132.9 82.5,130.9 85.0,129.0 87.5,127.1 90.0,125.2 92.5,123.5 95.0,121.8 97.5,120.1 100.0,118.6 102.5,117.1 105.0,115.6 107.5,114.2 110.0,113.0 112.5,111.7 115.0,110.6 117.5,109.5 120.0,108.5 122.5,107.6 125.0,106.7 127.5,106.0 130.0,105.3 132.5,104.7 135.0,104.1 137.5,103.6 140.0,103.2 142.5,102.9 145.0,102.6 147.5,102.5 150.0,102.3 152.5,102.3 155.0,102.3 157.5,102.4 160.0,102.5 162.5,102.7 165.0,103.0 167.5,103.3 170.0,103.7 172.5,104.1 175.0,104.6 177.5,105.2 180.0,105.8 182.5,106.4 185.0,107.1 187.5,107.8 190.0,108.5 192.5,109.3 195.0,110.2 197.5,111.0 200.0,111.9 202.5,112.8 205.0,113.8 207.5,114.8 210.0,115.7 212.5,116.8 215.0,117.8 217.5,118.8 220.0,119.9 222.5,121.0 225.0,122.0 227.5,123.1 230.0,124.2 232.5,125.3 235.0,126.4 237.5,127.5 240.0,128.6 242.5,129.7 245.0,130.8 247.5,131.9 250.0,133.0 252.5,134.1 255.0,135.1 257.5,136.2 260.0,137.2 262.5,138.3 265.0,139.3 267.5,140.3 270.0,141.3 272.5,142.2 275.0,143.2 277.5,144.1 280.0,145.0 282.5,145.9 285.0,146.8 287.5,147.7 290.0,148.5 292.5,149.4 295.0,150.2 297.5,150.9 300.0,151.7 302.5,152.4 305.0,153.2 307.5,153.9 310.0,154.6 312.5,155.2 315.0,155.9 317.5,156.5 320.0,157.1 322.5,157.7 325.0,158.2 327.5,158.8 330.0,159.3 332.5,159.8 335.0,160.3 337.5,160.7 340.0,161.2 342.5,161.6 345.0,162.0 347.5,162.4 350.0,162.8 352.5,163.2 355.0,163.6 357.5,163.9 360.0,164.2 362.5,164.5 365.0,164.8 367.5,165.1 370.0,165.4 372.5,165.6 375.0,165.9 377.5,166.1 380.0,166.3 382.5,166.5 385.0,166.7 387.5,166.9 390.0,167.1 392.5,167.3 395.0,167.5 397.5,167.6 400.0,167.8 402.5,167.9 405.0,168.0 407.5,168.1 410.0,168.3 412.5,168.4 415.0,168.5 417.5,168.6 420.0,168.7 422.5,168.8 425.0,168.8 427.5,168.9 430.0,169.0 432.5,169.1 435.0,169.1 437.5,169.2 440.0,169.2" fill="none" class="s-green" stroke-width="2.2"/><polyline points="40.0,170.0 42.5,170.0 45.0,170.0 47.5,169.9 50.0,169.7 52.5,169.5 55.0,169.3 57.5,168.9 60.0,168.5 62.5,168.0 65.0,167.3 67.5,166.6 70.0,165.8 72.5,164.9 75.0,163.8 77.5,162.7 80.0,161.4 82.5,160.0 85.0,158.5 87.5,156.9 90.0,155.2 92.5,153.3 95.0,151.3 97.5,149.2 100.0,147.0 102.5,144.6 105.0,142.1 107.5,139.6 110.0,136.9 112.5,134.1 115.0,131.3 117.5,128.3 120.0,125.3 122.5,122.2 125.0,119.0 127.5,115.9 130.0,112.6 132.5,109.4 135.0,106.1 137.5,102.9 140.0,99.6 142.5,96.5 145.0,93.3 147.5,90.3 150.0,87.3 152.5,84.4 155.0,81.7 157.5,79.1 160.0,76.6 162.5,74.3 165.0,72.2 167.5,70.3 170.0,68.6 172.5,67.2 175.0,65.9 177.5,65.0 180.0,64.3 182.5,63.8 185.0,63.6 187.5,63.7 190.0,64.1 192.5,64.8 195.0,65.7 197.5,66.9 200.0,68.3 202.5,70.1 205.0,72.0 207.5,74.2 210.0,76.6 212.5,79.2 215.0,82.0 217.5,85.0 220.0,88.1 222.5,91.3 225.0,94.6 227.5,98.1 230.0,101.5 232.5,105.1 235.0,108.6 237.5,112.1 240.0,115.6 242.5,119.1 245.0,122.5 247.5,125.9 250.0,129.1 252.5,132.2 255.0,135.3 257.5,138.2 260.0,140.9 262.5,143.6 265.0,146.0 267.5,148.4 270.0,150.6 272.5,152.6 275.0,154.5 277.5,156.2 280.0,157.8 282.5,159.2 285.0,160.6 287.5,161.8 290.0,162.8 292.5,163.8 295.0,164.7 297.5,165.4 300.0,166.1 302.5,166.7 305.0,167.2 307.5,167.6 310.0,168.0 312.5,168.3 315.0,168.6 317.5,168.9 320.0,169.1 322.5,169.2 325.0,169.4 327.5,169.5 330.0,169.6 332.5,169.7 335.0,169.7 337.5,169.8 340.0,169.8 342.5,169.9 345.0,169.9 347.5,169.9 350.0,169.9 352.5,170.0 355.0,170.0 357.5,170.0 360.0,170.0 362.5,170.0 365.0,170.0 367.5,170.0 370.0,170.0 372.5,170.0 375.0,170.0 377.5,170.0 380.0,170.0 382.5,170.0 385.0,170.0 387.5,170.0 390.0,170.0 392.5,170.0 395.0,170.0 397.5,170.0 400.0,170.0 402.5,170.0 405.0,170.0 407.5,170.0 410.0,170.0 412.5,170.0 415.0,170.0 417.5,170.0 420.0,170.0 422.5,170.0 425.0,170.0 427.5,170.0 430.0,170.0 432.5,170.0 435.0,170.0 437.5,170.0 440.0,170.0" fill="none" class="s-red" stroke-width="2.2"/><line x1="40.0" y1="170" x2="40.0" y2="174" stroke="currentColor"/><text x="40.0" y="186" text-anchor="middle" font-size="11" fill="currentColor">0</text><line x1="120.0" y1="170" x2="120.0" y2="174" stroke="currentColor"/><text x="120.0" y="186" text-anchor="middle" font-size="11" fill="currentColor">0.5</text><line x1="200.0" y1="170" x2="200.0" y2="174" stroke="currentColor"/><text x="200.0" y="186" text-anchor="middle" font-size="11" fill="currentColor">1</text><line x1="280.0" y1="170" x2="280.0" y2="174" stroke="currentColor"/><text x="280.0" y="186" text-anchor="middle" font-size="11" fill="currentColor">1.5</text><line x1="360.0" y1="170" x2="360.0" y2="174" stroke="currentColor"/><text x="360.0" y="186" text-anchor="middle" font-size="11" fill="currentColor">2</text><line x1="440.0" y1="170" x2="440.0" y2="174" stroke="currentColor"/><text x="440.0" y="186" text-anchor="middle" font-size="11" fill="currentColor">2.5</text><text x="40" y="14" font-size="12" class="t-acc">Weibull densities with α = 1 (shape β changes)</text><text x="40" y="204" font-size="11" class="t-mute">β &lt; 1 early failures; β = 1 exponential; β &gt; 1 wear-out</text><line x1="300" y1="40" x2="318" y2="40" class="s-purple" stroke-width="3"/><text x="324" y="44" font-size="11" class="t-purple">β = 0.5</text><line x1="300" y1="56" x2="318" y2="56" class="s-blue" stroke-width="3"/><text x="324" y="60" font-size="11" class="t-blue">β = 1</text><line x1="300" y1="72" x2="318" y2="72" class="s-green" stroke-width="3"/><text x="324" y="76" font-size="11" class="t-green">β = 2</text><line x1="300" y1="88" x2="318" y2="88" class="s-red" stroke-width="3"/><text x="324" y="92" font-size="11" class="t-red">β = 3.5</text></svg>

<div class="wex"><p class="lab">Worked example 3 (asked in CAT-2 F2 2026-27, Q2)</p>
<p class="q">The time (hours) between critical software failures is Weibull with $\alpha=2\times10^{-8}$ and $\beta=2$. Find (a) the probability that a failure occurs within 3000 h, (b) the probability that it occurs between 3000 and 5000 h, (c) the mean time between failures.</p>
<p class="sol">Solution</p>
<ol><li>$F(x)=1-e^{-\alpha x^2}$. (a) $\alpha(3000)^2=2\times10^{-8}\times9\times10^6=0.18$; $P(X\le3000)=1-e^{-0.18}=0.1647$.</li>
<li>(b) $\alpha(5000)^2=0.5$; $P=F(5000)-F(3000)=e^{-0.18}-e^{-0.5}=0.83527-0.60653=0.2287$.</li>
<li>(c) $E(X)=\alpha^{-1/2}\Gamma(\tfrac32)=\frac{1}{\sqrt{2\times10^{-8}}}\cdot\frac{\sqrt\pi}2=7071.07\times0.8862=6266.6$ h.</li></ol>
<p class="ans">Answer: 0.1647; 0.2287 (the answer key rounds first and gets 0.2288); about 6267 hours.</p></div>
<svg class="fig" viewBox="0 0 460 210" role="img" aria-label="Weibull α = 2×10⁻⁸, β = 2: hours between failures"><polygon points="40.0,170 40.0,170.0 40.9,168.3 41.9,166.6 42.8,164.9 43.8,163.3 44.7,161.6 45.6,159.9 46.6,158.2 47.5,156.5 48.4,154.9 49.4,153.2 50.3,151.5 51.2,149.8 52.2,148.2 53.1,146.5 54.1,144.9 55.0,143.2 55.9,141.6 56.9,139.9 57.8,138.3 58.8,136.7 59.7,135.0 60.6,133.4 61.6,131.8 62.5,130.2 63.4,128.6 64.4,127.0 65.3,125.4 66.2,123.8 67.2,122.2 68.1,120.7 69.1,119.1 70.0,117.6 70.9,116.0 71.9,114.5 72.8,113.0 73.8,111.5 74.7,110.0 75.6,108.5 76.6,107.0 77.5,105.5 78.4,104.1 79.4,102.6 80.3,101.2 81.2,99.7 82.2,98.3 83.1,96.9 84.1,95.5 85.0,94.1 85.9,92.8 86.9,91.4 87.8,90.1 88.8,88.7 89.7,87.4 90.6,86.1 91.6,84.8 92.5,83.5 93.4,82.3 94.4,81.0 95.3,79.8 96.2,78.6 97.2,77.4 98.1,76.2 99.1,75.0 100.0,73.8 100.9,72.7 101.9,71.5 102.8,70.4 103.8,69.3 104.7,68.2 105.6,67.2 106.6,66.1 107.5,65.1 108.4,64.0 109.4,63.0 110.3,62.0 111.2,61.1 112.2,60.1 113.1,59.2 114.1,58.2 115.0,57.3 115.0,170" class="f-red"/><polygon points="115.0,170 115.0,57.3 115.6,56.7 116.2,56.1 116.9,55.6 117.5,55.0 118.1,54.4 118.8,53.9 119.4,53.3 120.0,52.8 120.6,52.2 121.2,51.7 121.9,51.2 122.5,50.7 123.1,50.1 123.8,49.7 124.4,49.2 125.0,48.7 125.6,48.2 126.2,47.7 126.9,47.3 127.5,46.8 128.1,46.4 128.8,45.9 129.4,45.5 130.0,45.1 130.6,44.7 131.2,44.3 131.9,43.9 132.5,43.5 133.1,43.1 133.8,42.7 134.4,42.4 135.0,42.0 135.6,41.6 136.2,41.3 136.9,41.0 137.5,40.6 138.1,40.3 138.8,40.0 139.4,39.7 140.0,39.4 140.6,39.1 141.2,38.8 141.9,38.5 142.5,38.3 143.1,38.0 143.8,37.8 144.4,37.5 145.0,37.3 145.6,37.1 146.2,36.8 146.9,36.6 147.5,36.4 148.1,36.2 148.8,36.0 149.4,35.8 150.0,35.7 150.6,35.5 151.2,35.3 151.9,35.2 152.5,35.0 153.1,34.9 153.8,34.8 154.4,34.6 155.0,34.5 155.6,34.4 156.2,34.3 156.9,34.2 157.5,34.1 158.1,34.1 158.8,34.0 159.4,33.9 160.0,33.9 160.6,33.8 161.2,33.8 161.9,33.7 162.5,33.7 163.1,33.7 163.8,33.7 164.4,33.6 165.0,33.6 165.0,170" class="f-amber"/><line x1="40" y1="170" x2="440" y2="170" stroke="currentColor"/><polyline points="40.0,170.0 42.5,165.5 45.0,161.0 47.5,156.5 50.0,152.1 52.5,147.6 55.0,143.2 57.5,138.8 60.0,134.5 62.5,130.2 65.0,125.9 67.5,121.7 70.0,117.6 72.5,113.5 75.0,109.5 77.5,105.5 80.0,101.6 82.5,97.9 85.0,94.1 87.5,90.5 90.0,87.0 92.5,83.5 95.0,80.2 97.5,77.0 100.0,73.8 102.5,70.8 105.0,67.9 107.5,65.1 110.0,62.4 112.5,59.8 115.0,57.3 117.5,55.0 120.0,52.8 122.5,50.7 125.0,48.7 127.5,46.8 130.0,45.1 132.5,43.5 135.0,42.0 137.5,40.6 140.0,39.4 142.5,38.3 145.0,37.3 147.5,36.4 150.0,35.7 152.5,35.0 155.0,34.5 157.5,34.1 160.0,33.9 162.5,33.7 165.0,33.6 167.5,33.7 170.0,33.9 172.5,34.1 175.0,34.5 177.5,35.0 180.0,35.5 182.5,36.2 185.0,36.9 187.5,37.8 190.0,38.7 192.5,39.7 195.0,40.8 197.5,41.9 200.0,43.2 202.5,44.5 205.0,45.8 207.5,47.2 210.0,48.7 212.5,50.3 215.0,51.9 217.5,53.5 220.0,55.2 222.5,56.9 225.0,58.7 227.5,60.5 230.0,62.4 232.5,64.2 235.0,66.1 237.5,68.0 240.0,70.0 242.5,71.9 245.0,73.9 247.5,75.9 250.0,77.9 252.5,79.9 255.0,81.9 257.5,83.9 260.0,85.9 262.5,87.9 265.0,89.9 267.5,91.9 270.0,93.9 272.5,95.8 275.0,97.8 277.5,99.7 280.0,101.7 282.5,103.6 285.0,105.4 287.5,107.3 290.0,109.1 292.5,111.0 295.0,112.7 297.5,114.5 300.0,116.2 302.5,117.9 305.0,119.6 307.5,121.3 310.0,122.9 312.5,124.5 315.0,126.0 317.5,127.5 320.0,129.0 322.5,130.5 325.0,131.9 327.5,133.3 330.0,134.6 332.5,136.0 335.0,137.2 337.5,138.5 340.0,139.7 342.5,140.9 345.0,142.0 347.5,143.2 350.0,144.3 352.5,145.3 355.0,146.3 357.5,147.3 360.0,148.3 362.5,149.2 365.0,150.1 367.5,151.0 370.0,151.8 372.5,152.6 375.0,153.4 377.5,154.1 380.0,154.9 382.5,155.6 385.0,156.2 387.5,156.9 390.0,157.5 392.5,158.1 395.0,158.7 397.5,159.2 400.0,159.8 402.5,160.3 405.0,160.8 407.5,161.2 410.0,161.7 412.5,162.1 415.0,162.5 417.5,162.9 420.0,163.3 422.5,163.6 425.0,164.0 427.5,164.3 430.0,164.6 432.5,164.9 435.0,165.2 437.5,165.4 440.0,165.7" fill="none" class="s-acc" stroke-width="2.2"/><line x1="196.7" y1="20" x2="196.7" y2="170" class="s-blue" stroke-width="1.5" stroke-dasharray="4 3"/><text x="196.7" y="30" text-anchor="middle" font-size="11" class="t-blue">mean 6267</text><line x1="40.0" y1="170" x2="40.0" y2="174" stroke="currentColor"/><text x="40.0" y="186" text-anchor="middle" font-size="11" fill="currentColor">0</text><line x1="115.0" y1="170" x2="115.0" y2="174" stroke="currentColor"/><text x="115.0" y="186" text-anchor="middle" font-size="11" fill="currentColor">3000</text><line x1="165.0" y1="170" x2="165.0" y2="174" stroke="currentColor"/><text x="165.0" y="186" text-anchor="middle" font-size="11" fill="currentColor">5000</text><line x1="240.0" y1="170" x2="240.0" y2="174" stroke="currentColor"/><text x="240.0" y="186" text-anchor="middle" font-size="11" fill="currentColor">8000</text><line x1="340.0" y1="170" x2="340.0" y2="174" stroke="currentColor"/><text x="340.0" y="186" text-anchor="middle" font-size="11" fill="currentColor">12000</text><line x1="440.0" y1="170" x2="440.0" y2="174" stroke="currentColor"/><text x="440.0" y="186" text-anchor="middle" font-size="11" fill="currentColor">16000</text><text x="40" y="14" font-size="12" class="t-acc">Weibull α = 2×10⁻⁸, β = 2: hours between failures</text><text x="40" y="204" font-size="11" class="t-mute">red: P(X ≤ 3000) = 0.1647; amber: P(3000 &lt; X ≤ 5000) = 0.2287</text></svg>

<div class="wex"><p class="lab">Worked example 4 (asked in FAT F1 Nov 2026, Q4)</p>
<p class="q">Car life $X$ (years) is Weibull with $\beta=2$. Find $\alpha$ given that $P(X&gt;5)=e^{-0.25}$. For these values find the mean and variance.</p>
<p class="sol">Solution</p>
<ol><li>$P(X&gt;5)=e^{-\alpha5^2}=e^{-25\alpha}=e^{-0.25}\Rightarrow\alpha=0.01$.</li>
<li>Mean $=\alpha^{-1/2}\Gamma(\tfrac32)=10\times\frac{\sqrt\pi}{2}=5\sqrt\pi=8.862$ years.</li>
<li>Variance $=\alpha^{-1}\left[\Gamma(2)-\Gamma^2(\tfrac32)\right]=100\left[1-\frac\pi4\right]=21.46$ years², SD 4.63.</li></ol>
<p class="ans">Answer: $\alpha=0.01$; mean 8.86 years; variance 21.46.</p></div>

<div class="wex"><p class="lab">Worked example 5 (CS application: SSD lifetime, from the application deck's "lifetime/reliability → Weibull")</p>
<p class="q">SSD lifetime (years) is Weibull with $\alpha=0.02$, $\beta=1.5$. Find the reliability at 5 years, the hazard rate at 5 years, and the mean life.</p>
<p class="sol">Solution</p>
<ol><li>$R(5)=e^{-0.02\times5^{1.5}}=e^{-0.02\times11.180}=e^{-0.2236}=0.7996$.</li>
<li>$h(5)=\alpha\beta5^{0.5}=0.02\times1.5\times2.236=0.0671$ per year (rising, since $\beta&gt;1$: wear-out).</li>
<li>$E(X)=0.02^{-2/3}\Gamma(1+\tfrac23)=13.572\times0.9027=12.25$ years.</li></ol>
<p class="ans">Answer: 0.7996; 0.0671 per year; 12.25 years.</p></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Mixing gamma forms: with scale β the mean is αβ; with rate λ it is α/λ. Check units (a mean in hours needs β in hours).</li>
<li>Weibull mean is $\alpha^{-1/\beta}\Gamma(1+1/\beta)$, not $\Gamma(1/\beta)$ and not $1/\alpha$.</li>
<li>$\Gamma(\tfrac32)=\frac{\sqrt\pi}{2}$, not $\sqrt\pi$; $\Gamma(2)=1!=1$.</li>
<li>Forgetting to square: $\alpha x^\beta$ with $\beta=2$ and $x=3000$ is $\alpha\times9\times10^6$.</li>
</ul></div>
<div class="box tip"><p class="t">Exam tip</p><p>For Weibull questions always write $F(x)=1-e^{-\alpha x^\beta}$ first; parts (a) and (b) are then one line each. Check any answer with the continuous calculator in lesson m2-5 (Gamma and Weibull options).</p></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">$\Gamma(n)$, $\Gamma(\frac12)$</div><div class="bk">$(n-1)!$, $\sqrt\pi$</div></div>
<div class="flip"><div class="fr">Gamma mean and variance (shape α, scale β)</div><div class="bk">$\alpha\beta$, $\alpha\beta^2$</div></div>
<div class="flip"><div class="fr">Gamma MGF</div><div class="bk">$(1-\beta t)^{-\alpha}$</div></div>
<div class="flip"><div class="fr">Gamma with α = 1</div><div class="bk">exponential</div></div>
<div class="flip"><div class="fr">Weibull cdf</div><div class="bk">$1-e^{-\alpha x^\beta}$</div></div>
<div class="flip"><div class="fr">Weibull mean</div><div class="bk">$\alpha^{-1/\beta}\Gamma(1+1/\beta)$</div></div>
<div class="flip"><div class="fr">Weibull hazard</div><div class="bk">$\alpha\beta x^{\beta-1}$: β &lt; 1 falls, β = 1 constant, β &gt; 1 rises</div></div>
<div class="flip"><div class="fr">Erlang cdf</div><div class="bk">$1-\sum_{k&lt;\alpha}e^{-x/\beta}(x/\beta)^k/k!$</div></div>
</div>
`,
  quiz: [
    {q: "Γ(5) equals", o: ["120", "24", "5", "4"], a: 1, w: "Γ(n) = (n−1)! = 4!."},
    {q: "Γ(3/2) equals", o: ["√π", "√π/2", "3√π/4", "π/2"], a: 1, w: "Γ(3/2) = (1/2)Γ(1/2)."},
    {q: "A gamma distribution with shape α = 1 is", o: ["normal", "exponential", "chi-square with 1 df", "uniform"], a: 1, w: "f = e^{-x/β}/β."},
    {q: "Gamma(α = 3, β = 2) has mean and variance", o: ["6 and 12", "1.5 and 0.75", "6 and 6", "3 and 2"], a: 0, w: "αβ = 6, αβ² = 12."},
    {q: "The MGF of Gamma(α, β) (scale β) is", o: ["(1 − βt)^{-α}", "(1 − αt)^{-β}", "e^{αβt}", "β/(β − t)"], a: 0, w: "Integral of x^{α−1}e^{-x(1/β − t)}."},
    {q: "The time to the 4th event of a Poisson process with rate λ has", o: ["exponential distribution", "gamma distribution with α = 4", "Poisson distribution with mean 4λ", "Weibull with β = 4"], a: 1, w: "Sum of 4 exponential gaps."},
    {q: "Weibull cdf (Walpole form) is", o: ["1 − e^{-αx^β}", "1 − e^{-βx^α}", "αβx^{β−1}", "e^{-αx^β}"], a: 0, w: "Integrate the density with w = αx^β."},
    {q: "A Weibull with β = 1 reduces to", o: ["normal", "exponential with rate α", "gamma with α = 2", "uniform"], a: 1, w: "f = αe^{-αx}."},
    {q: "Weibull with β = 2, α = 0.01. Mean is", o: ["10", "8.862", "100", "5"], a: 1, w: "0.01^{-1/2} Γ(1.5) = 10 × 0.8862."},
    {q: "A Weibull lifetime with β = 3 has a failure rate that", o: ["decreases with age", "is constant", "increases with age (wear-out)", "is zero"], a: 2, w: "h(x) = αβx^{β−1} grows when β > 1."},
    {q: "Given β = 2 and P(X > 5) = e^{-0.25}, α is", o: ["0.05", "0.01", "0.25", "0.1"], a: 1, w: "25α = 0.25."},
    {q: "For α = 2 × 10⁻⁸ and β = 2, α(3000)^β equals", o: ["0.18", "0.00006", "1.8", "0.5"], a: 0, w: "2 × 10⁻⁸ × 9 × 10⁶."},
    {q: "Spot the error: 'Weibull mean = α^{-1/β} Γ(1/β)'.", o: ["Should be Γ(1 + 1/β)", "Should be α^{1/β}", "Should be Γ(β)", "No error"], a: 0, w: "The substitution gives Γ(1 + 1/β)."},
    {q: "The chi-square distribution with ν df is Gamma with", o: ["α = ν, β = 1", "α = ν/2, β = 2", "α = 2, β = ν/2", "α = 1, β = ν"], a: 1, w: "Mean αβ = ν, variance αβ² = 2ν."},
    {q: "Which distribution best models SSD lifetime with wear-out?", o: ["Poisson", "Exponential", "Weibull with β > 1", "Uniform"], a: 2, w: "The application deck maps lifetime/reliability to Weibull."}
  ],
  exam: [
    {q: "Suppose the time, in hours, between critical software failures is a Weibull random variable with f(x) = αβx^{β−1}e^{−αx^β}, x > 0, where α = 2 × 10⁻⁸ and β = 2. (a) Find the probability that a failure occurs within 3000 hours. (b) Find the probability that a failure occurs between 3000 and 5000 hours. (c) Estimate the mean lifetime between critical failures. (Asked in CAT-2 F2 2026-27)", m: 10, ans: String.raw`<p>$F(x)=1-e^{-\alpha x^\beta}$. (1 mark)</p>
<p>(a) $1-e^{-(2\times10^{-8})(3000)^2}=1-e^{-0.18}=0.1647$. (3 marks)</p>
<p>(b) $e^{-0.18}-e^{-0.5}=0.83527-0.60653=0.2287$. (3 marks)</p>
<p>(c) $E(X)=\alpha^{-1/\beta}\Gamma(1+1/\beta)=(2\times10^{-8})^{-1/2}\Gamma(3/2)=7071.07\times\frac{\sqrt\pi}2=6266.6$ h. (3 marks)</p>`},
    {q: "If the life X (in years) of a certain type of car has a Weibull distribution with β = 2, find α given that the probability that the life exceeds 5 years is e^{−0.25}. For these values of α and β find the mean and variance of X. (Asked in FAT F1 Nov 2026)", m: 10, ans: String.raw`<p>$P(X&gt;5)=e^{-\alpha\cdot25}=e^{-0.25}\Rightarrow\alpha=0.01$. (3 marks)</p>
<p>Mean $=\alpha^{-1/2}\Gamma(3/2)=10\cdot\frac{\sqrt\pi}2=8.862$ years. (3 marks)</p>
<p>Variance $=\alpha^{-1}[\Gamma(2)-\Gamma^2(3/2)]=100(1-\pi/4)=21.46$ years². (4 marks)</p>`},
    {q: "Define the gamma distribution. Derive its MGF, mean and variance.", m: 10, ans: String.raw`<p>$f(x)=\frac{x^{\alpha-1}e^{-x/\beta}}{\beta^\alpha\Gamma(\alpha)}$, $x&gt;0$. (2 marks)</p>
<p>$M(t)=\frac{1}{\beta^\alpha\Gamma(\alpha)}\int_0^\infty x^{\alpha-1}e^{-x(1-\beta t)/\beta}dx=\frac{1}{\beta^\alpha\Gamma(\alpha)}\cdot\Gamma(\alpha)\left(\frac{\beta}{1-\beta t}\right)^\alpha=(1-\beta t)^{-\alpha}$. (4 marks)</p>
<p>$M'(0)=\alpha\beta$; $M''(0)=\alpha(\alpha+1)\beta^2$; $V=\alpha\beta^2$. (4 marks)</p>`},
    {q: "Derive the mean and variance of the Weibull distribution f(x) = αβx^{β−1}e^{−αx^β}, x > 0, and explain how the shape parameter β affects the failure rate.", m: 10, ans: String.raw`<p>With $w=\alpha x^\beta$: $E(X^r)=\int_0^\infty(w/\alpha)^{r/\beta}e^{-w}dw=\alpha^{-r/\beta}\Gamma(1+r/\beta)$. (4 marks)</p>
<p>Mean $\alpha^{-1/\beta}\Gamma(1+1/\beta)$; variance $\alpha^{-2/\beta}[\Gamma(1+2/\beta)-\Gamma^2(1+1/\beta)]$. (3 marks)</p>
<p>Hazard $h(x)=f/R=\alpha\beta x^{\beta-1}$: $\beta&lt;1$ decreasing (early failures), $\beta=1$ constant (exponential), $\beta&gt;1$ increasing (wear-out). (3 marks)</p>`},
    {q: "Telephone calls arrive at a switchboard as a Poisson process at an average of 5 per minute. What is the probability that up to a minute will elapse by the time 2 calls have come in to the switchboard?", m: 5, ans: String.raw`<p>Gamma $\alpha=2$, $\beta=1/5$: $P(X\le1)=\int_0^125xe^{-5x}dx=1-e^{-5}(1+5)=0.9596$.</p>`},
    {q: "SSD lifetime (years) follows a Weibull distribution with α = 0.02 and β = 1.5. Find the reliability at 5 years, the hazard rate at 5 years and the mean life. Comment on the type of failure.", m: 5, ans: String.raw`<p>$R(5)=e^{-0.02(5)^{1.5}}=0.7996$; $h(5)=0.02(1.5)\sqrt5=0.0671$/year; mean $=0.02^{-2/3}\Gamma(5/3)=12.25$ years. $\beta&gt;1$: increasing hazard, wear-out failure.</p>`}
  ]
});

COURSE.lessons.push({
  id: 'm2-8',
  mod: 2,
  title: 'Choosing a distribution: CS application scenarios',
  min: 40,
  hy: true,
  html: String.raw`
<p class="lead">Your Module 2 application deck (Prof. G. Rajarajan, SCOPE) turns the whole module into one question: <i>which distribution fits this situation?</i> It gives a chooser flowchart, eight one-line CS examples and three scenarios (bugs per day, server response time, download failures), each with the same four parts: a probability, the mean, the variance, and an interpretation.</p>

<h2>1. The distribution chooser</h2>
<svg class="fig" viewBox="0 0 460 455" role="img" aria-label="Distribution chooser flowchart from the CS application slides: a chain of yes/no questions leading to Bernoulli, Binomial, Poisson, Geometric, Negative binomial, Exponential, Normal or Weibull"><defs><marker id="m2arw" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="d-gray"/></marker></defs><rect x="70" y="4" width="120" height="24" rx="12" class="s-acc f-acc" stroke-width="1.5"/><text x="130" y="21" text-anchor="middle" font-size="12" class="t-acc">START: a random X</text><line x1="130" y1="28" x2="130" y2="44" class="s-gray" stroke-width="1.5" marker-end="url(#m2arw)"/><rect x="10" y="44" width="240" height="34" rx="6" class="s-gray f-bg" stroke-width="1.5"/><text x="130" y="65" text-anchor="middle" font-size="12" fill="currentColor">One trial? (success / failure)</text><line x1="250" y1="61" x2="306" y2="61" class="s-blue" stroke-width="2" marker-end="url(#m2arw)"/><text x="266" y="56" font-size="10" class="t-blue">yes</text><rect x="310" y="46" width="140" height="30" rx="15" class="s-blue f-blue" stroke-width="2"/><text x="380" y="66" text-anchor="middle" font-size="12" class="t-blue">Bernoulli</text><line x1="130" y1="78" x2="130" y2="95" class="s-gray" stroke-width="1.5" marker-end="url(#m2arw)"/><text x="136" y="90" font-size="10" class="t-mute">no</text><rect x="10" y="95" width="240" height="34" rx="6" class="s-gray f-bg" stroke-width="1.5"/><text x="130" y="116" text-anchor="middle" font-size="12" fill="currentColor">Fixed number of independent trials?</text><line x1="250" y1="112" x2="306" y2="112" class="s-blue" stroke-width="2" marker-end="url(#m2arw)"/><text x="266" y="107" font-size="10" class="t-blue">yes</text><rect x="310" y="97" width="140" height="30" rx="15" class="s-blue f-blue" stroke-width="2"/><text x="380" y="117" text-anchor="middle" font-size="12" class="t-blue">Binomial</text><line x1="130" y1="129" x2="130" y2="146" class="s-gray" stroke-width="1.5" marker-end="url(#m2arw)"/><text x="136" y="141" font-size="10" class="t-mute">no</text><rect x="10" y="146" width="240" height="34" rx="6" class="s-gray f-bg" stroke-width="1.5"/><text x="130" y="167" text-anchor="middle" font-size="12" fill="currentColor">Counting random occurrences?</text><line x1="250" y1="163" x2="306" y2="163" class="s-teal" stroke-width="2" marker-end="url(#m2arw)"/><text x="266" y="158" font-size="10" class="t-teal">yes</text><rect x="310" y="148" width="140" height="30" rx="15" class="s-teal f-teal" stroke-width="2"/><text x="380" y="168" text-anchor="middle" font-size="12" class="t-teal">Poisson</text><line x1="130" y1="180" x2="130" y2="197" class="s-gray" stroke-width="1.5" marker-end="url(#m2arw)"/><text x="136" y="192" font-size="10" class="t-mute">no</text><rect x="10" y="197" width="240" height="34" rx="6" class="s-gray f-bg" stroke-width="1.5"/><text x="130" y="218" text-anchor="middle" font-size="12" fill="currentColor">Waiting for the first success?</text><line x1="250" y1="214" x2="306" y2="214" class="s-pink" stroke-width="2" marker-end="url(#m2arw)"/><text x="266" y="209" font-size="10" class="t-pink">yes</text><rect x="310" y="199" width="140" height="30" rx="15" class="s-pink f-pink" stroke-width="2"/><text x="380" y="219" text-anchor="middle" font-size="12" class="t-pink">Geometric</text><line x1="130" y1="231" x2="130" y2="248" class="s-gray" stroke-width="1.5" marker-end="url(#m2arw)"/><text x="136" y="243" font-size="10" class="t-mute">no</text><rect x="10" y="248" width="240" height="34" rx="6" class="s-gray f-bg" stroke-width="1.5"/><text x="130" y="269" text-anchor="middle" font-size="12" fill="currentColor">Waiting for the r-th success?</text><line x1="250" y1="265" x2="306" y2="265" class="s-purple" stroke-width="2" marker-end="url(#m2arw)"/><text x="266" y="260" font-size="10" class="t-purple">yes</text><rect x="310" y="250" width="140" height="30" rx="15" class="s-purple f-purple" stroke-width="2"/><text x="380" y="270" text-anchor="middle" font-size="12" class="t-purple">Negative binomial</text><line x1="130" y1="282" x2="130" y2="299" class="s-gray" stroke-width="1.5" marker-end="url(#m2arw)"/><text x="136" y="294" font-size="10" class="t-mute">no</text><rect x="10" y="299" width="240" height="34" rx="6" class="s-gray f-bg" stroke-width="1.5"/><text x="130" y="320" text-anchor="middle" font-size="12" fill="currentColor">Waiting time until next event?</text><line x1="250" y1="316" x2="306" y2="316" class="s-red" stroke-width="2" marker-end="url(#m2arw)"/><text x="266" y="311" font-size="10" class="t-red">yes</text><rect x="310" y="301" width="140" height="30" rx="15" class="s-red f-red" stroke-width="2"/><text x="380" y="321" text-anchor="middle" font-size="12" class="t-red">Exponential</text><line x1="130" y1="333" x2="130" y2="350" class="s-gray" stroke-width="1.5" marker-end="url(#m2arw)"/><text x="136" y="345" font-size="10" class="t-mute">no</text><rect x="10" y="350" width="240" height="34" rx="6" class="s-gray f-bg" stroke-width="1.5"/><text x="130" y="371" text-anchor="middle" font-size="12" fill="currentColor">Measurements around an average?</text><line x1="250" y1="367" x2="306" y2="367" class="s-green" stroke-width="2" marker-end="url(#m2arw)"/><text x="266" y="362" font-size="10" class="t-green">yes</text><rect x="310" y="352" width="140" height="30" rx="15" class="s-green f-green" stroke-width="2"/><text x="380" y="372" text-anchor="middle" font-size="12" class="t-green">Normal</text><line x1="130" y1="384" x2="130" y2="401" class="s-gray" stroke-width="1.5" marker-end="url(#m2arw)"/><text x="136" y="396" font-size="10" class="t-mute">no</text><rect x="10" y="401" width="240" height="34" rx="6" class="s-gray f-bg" stroke-width="1.5"/><text x="130" y="422" text-anchor="middle" font-size="12" fill="currentColor">Lifetime / reliability?</text><line x1="250" y1="418" x2="306" y2="418" class="s-amber" stroke-width="2" marker-end="url(#m2arw)"/><text x="266" y="413" font-size="10" class="t-amber">yes</text><rect x="310" y="403" width="140" height="30" rx="15" class="s-amber f-amber" stroke-width="2"/><text x="380" y="423" text-anchor="middle" font-size="12" class="t-amber">Weibull</text><line x1="130" y1="435" x2="130" y2="452" class="s-gray" stroke-width="1.5" marker-end="url(#m2arw)"/><text x="10" y="464" font-size="11" class="t-mute">no: equally likely on an interval → Uniform; time to k-th event → Gamma</text></svg>
<p>Read the flowchart top to bottom and stop at the first "yes". Discrete distributions come first (they count something); continuous ones measure something. Uniform and Gamma are not on the slide's chart but are in your syllabus, so they are added at the bottom.</p>

<div class="steps">
<div class="st"><b>Step 1: is $X$ a count or a measurement?</b> Counts (0, 1, 2, ...) → discrete family; times, temperatures, lifetimes → continuous family.</div>
<div class="st"><b>Step 2 (counts): what is fixed?</b> Number of trials fixed → Bernoulli ($n=1$) or Binomial. Number of successes fixed, trials random → Geometric ($r=1$) or Negative binomial. Neither, just events in an interval → Poisson.</div>
<div class="st"><b>Step 3 (measurements): what is the shape?</b> Flat on an interval → Uniform. Waiting time to the next random event (memoryless) → Exponential. Waiting time to the $k$-th event → Gamma. Symmetric bell around an average → Normal. Lifetime with ageing → Weibull.</div>
<div class="st"><b>Step 4: find the parameter(s)</b> from the words: "on average 3 per day" → $\lambda=3$; "one every 30 min" → $\lambda=1/30$ per min; "between 2 and 6 s" → $a=2,b=6$; "mean 200, SD 20" → $\mu=200,\sigma=20$.</div>
</div>

<h2>2. The eight CS examples (slide 3)</h2>
<div class="tw"><table>
<tr><th class="l">Situation</th><th>Distribution</th><th class="l">Why</th></tr>
<tr><td class="l">One download succeeds or fails</td><td class="b">Bernoulli</td><td class="l">a single two-outcome trial</td></tr>
<tr><td class="l">100 downloads, exactly $k$ failures</td><td class="b">Binomial</td><td class="l">fixed $n=100$, count failures</td></tr>
<tr><td class="l">Bugs reported per week</td><td class="b">Poisson</td><td class="l">random events in a time interval</td></tr>
<tr><td class="l">First successful login attempt</td><td class="p">Geometric</td><td class="l">trials until the first success</td></tr>
<tr><td class="l">Third successful login</td><td class="p">Negative binomial</td><td class="l">trials until the 3rd success</td></tr>
<tr><td class="l">Server response waiting time</td><td class="r">Exponential</td><td class="l">time until the next event</td></tr>
<tr><td class="l">CPU temperature / network latency</td><td class="g">Normal</td><td class="l">measurement around an average</td></tr>
<tr><td class="l">SSD / hard disk lifetime</td><td class="y">Weibull</td><td class="l">lifetime and reliability</td></tr>
</table></div>
<div class="box note"><p class="t">Model choice is a judgement</p><p>"Server response waiting time" is exponential on slide 3, while scenario 2 treats response time as uniform on 2 to 6 s. Both are legitimate models: the question's wording ("equally likely between 2 and 6 s") decides. Always follow the information given.</p></div>

<h2>3. Scenario 1: software bug occurrence (Poisson)</h2>
<div class="wex"><p class="lab">Worked example 1 (from your application slides, scenario 1)</p>
<p class="q">A company monitors bugs reported in an application each day. Historical data show an average of 3 bugs per day. Find (1) the probability of exactly 2 bugs tomorrow, (2) the mean, (3) the variance, (4) interpret the mean and variance.</p>
<p class="sol">Solution</p>
<ol><li>Model: bugs are counts of random, independent events in a fixed interval (a day) at a constant average rate. So $X\sim P(\lambda=3)$, $P(X=x)=\frac{e^{-3}3^x}{x!}$, $x=0,1,2,\dots$</li>
<li>(1) $P(X=2)=\frac{e^{-3}\,3^2}{2!}=\frac{9}{2}e^{-3}=4.5\times0.049787=0.2240$.</li>
<li>(2) $E(X)=\lambda=3$ bugs per day.</li>
<li>(3) $V(X)=\lambda=3$ (bugs per day)², $\sigma=\sqrt3=1.732$.</li>
<li>(4) Interpretation: in the long run the team receives 3 bugs per day. Because the variance equals the mean, day-to-day counts fluctuate noticeably: one SD is 1.7 bugs, so days with 1 or 5 bugs are ordinary, and $P(X\ge4)=0.3528$ (more than a third of days exceed the average). Triage capacity should be planned for about 5 a day, not 3.</li></ol>
<p class="ans">Answer: $P(X=2)=0.2240$; mean 3; variance 3.</p></div>
<div class="tw"><table><tr><th>x</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr>
<tr><td>P(X = x)</td><td>0.0498</td><td>0.1494</td><td class="y">0.2240</td><td>0.2240</td><td>0.1680</td><td>0.1008</td><td>0.0504</td></tr></table></div>

<h2>4. Scenario 2: server response time (Uniform)</h2>
<div class="wex"><p class="lab">Worked example 2 (from your application slides, scenario 2)</p>
<p class="q">A web server responds in a time equally likely between 2 and 6 seconds. Find (1) the probability that the response time is between 3 and 5 s, (2) the mean, (3) the variance, (4) interpret.</p>
<p class="sol">Solution</p>
<ol><li>Model: "equally likely between 2 and 6" means a flat density, $X\sim U(2,6)$, $f(x)=\frac1{6-2}=\frac14$ for $2\le x\le6$.</li>
<li>(1) $P(3&lt;X&lt;5)=\int_3^5\frac14\,dx=\frac{5-3}4=0.5$.</li>
<li>(2) $E(X)=\int_2^6\frac x4dx=\left[\frac{x^2}8\right]_2^6=\frac{36-4}8=4$ s.</li>
<li>(3) $E(X^2)=\int_2^6\frac{x^2}4dx=\left[\frac{x^3}{12}\right]_2^6=\frac{216-8}{12}=17.333$, so $V(X)=17.333-16=1.333$ s² (check: $(6-2)^2/12=16/12$). SD $=1.155$ s.</li>
<li>(4) Interpretation: the average response is 4 s, the midpoint. The SD of 1.15 s is large relative to the 4 s range: every response time in the window is equally common, so users regularly see waits near 6 s; half of all responses fall in the middle 2-second band 3 to 5 s.</li></ol>
<p class="ans">Answer: 0.5; 4 s; 1.333 s².</p></div>

<h2>5. Scenario 3: waiting time for download failure (Exponential)</h2>
<div class="wex"><p class="lab">Worked example 3 (from your application slides, scenario 3)</p>
<p class="q">A cloud storage service experiences one download failure every 30 minutes on average. Find (1) the probability that the next failure occurs within 15 minutes, (2) the mean, (3) the variance, (4) interpret.</p>
<p class="sol">Solution</p>
<ol><li>Model: failures occur at random at a constant rate, so the time to the next failure is exponential. Mean 30 min gives $\lambda=\frac1{30}$ per minute: $f(x)=\frac1{30}e^{-x/30}$, $x&gt;0$.</li>
<li>(1) $P(X\le15)=\int_0^{15}\frac1{30}e^{-x/30}dx=\left[-e^{-x/30}\right]_0^{15}=1-e^{-0.5}=1-0.6065=0.3935$.</li>
<li>(2) $E(X)=\frac1\lambda=30$ minutes.</li>
<li>(3) $V(X)=\frac1{\lambda^2}=900$ min², SD = 30 min.</li>
<li>(4) Interpretation: failures are 30 minutes apart on average, but the SD equals the mean, so gaps are very irregular: about 39% of the time the next failure comes within 15 min, yet 13.5% of gaps exceed an hour. By memorylessness, a failure-free half hour does not make the next failure "due": the chance of one in the next 15 min is still 0.3935.</li></ol>
<p class="ans">Answer: 0.3935; 30 min; 900 min².</p></div>

<h2>6. The full Module 2 tutorial sheet at a glance</h2>
<div class="tw"><table>
<tr><th class="l">Problem</th><th>Model</th><th>Probability asked</th><th>Mean</th><th>Variance</th></tr>
<tr><td class="l">Login succeeds, p = 0.95</td><td>Bernoulli(0.95)</td><td>P(success) = 0.95</td><td>0.95</td><td>0.0475</td></tr>
<tr><td class="l">10 logins, p = 0.9</td><td>B(10, 0.9)</td><td>P(X = 8) = 0.1937</td><td>9</td><td>0.9</td></tr>
<tr><td class="l">Packets until first success, p = 0.8</td><td>Geometric(0.8)</td><td>P(X = 3) = 0.032</td><td>1.25</td><td>0.3125</td></tr>
<tr><td class="l">4th connection on 6th attempt, p = 0.8</td><td>NB(r = 4, 0.8)</td><td>0.1638</td><td>5</td><td>1.25</td></tr>
<tr><td class="l">Bugs, 3 per day</td><td>P(3)</td><td>P(X = 2) = 0.2240</td><td>3</td><td>3</td></tr>
<tr><td class="l">Response 2 to 6 s</td><td>U(2, 6)</td><td>P(3 &lt; X &lt; 5) = 0.5</td><td>4</td><td>1.333</td></tr>
<tr><td class="l">Failure every 30 min</td><td>Exp(1/30)</td><td>P(X ≤ 15) = 0.3935</td><td>30</td><td>900</td></tr>
<tr><td class="l">Response N(200, 20²) ms</td><td>Normal</td><td>P(180 &lt; X &lt; 220) = 0.6827</td><td>200</td><td>400</td></tr>
</table></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Choosing Poisson for "number of failures in 100 downloads" (fixed $n$: binomial; Poisson only as an approximation when $p$ is small).</li>
<li>Choosing exponential for a count ("failures per hour" is Poisson; "time between failures" is exponential).</li>
<li>Giving only a number for "interpret": the marks are for explaining what the mean and the spread mean in the situation (average level, typical range, planning consequence).</li>
<li>Leaving out units: mean 30 <b>minutes</b>, variance 900 <b>minutes²</b>.</li>
</ul></div>
<div class="box tip"><p class="t">Exam tip: the four-part answer</p><p>(1) Name the model and justify it in one line; (2) write the pmf/pdf with numbers; (3) compute; (4) interpret in plain words with units. This mirrors the slides' "Answer 1, 2, 3, 4" format.</p></div>

<h2>Quick revision: name the distribution</h2>
<div class="flips">
<div class="flip"><div class="fr">Number of spam emails in an hour</div><div class="bk">Poisson</div></div>
<div class="flip"><div class="fr">Number of corrupted files among 50 copied (p = 0.02 each)</div><div class="bk">Binomial (Poisson approximation, λ = 1)</div></div>
<div class="flip"><div class="fr">Attempts until a captcha is first solved</div><div class="bk">Geometric</div></div>
<div class="flip"><div class="fr">Time until the next request hits a server</div><div class="bk">Exponential</div></div>
<div class="flip"><div class="fr">Time until the 5th request arrives</div><div class="bk">Gamma (α = 5)</div></div>
<div class="flip"><div class="fr">Round-trip latency of packets</div><div class="bk">Normal</div></div>
<div class="flip"><div class="fr">Hard disk lifetime</div><div class="bk">Weibull</div></div>
<div class="flip"><div class="fr">Random arrival time within a 10-minute slot</div><div class="bk">Uniform</div></div>
<div class="flip"><div class="fr">Attempts until the 3rd successful login</div><div class="bk">Negative binomial</div></div>
<div class="flip"><div class="fr">Whether one packet is delivered</div><div class="bk">Bernoulli</div></div>
</div>
`,
  quiz: [
    {q: "Number of bugs reported per week is best modelled by", o: ["Binomial", "Poisson", "Exponential", "Normal"], a: 1, w: "Count of random events in an interval (slide 3)."},
    {q: "100 downloads, exactly k failures", o: ["Bernoulli", "Binomial", "Geometric", "Poisson"], a: 1, w: "Fixed n = 100 independent trials."},
    {q: "Third successful login attempt", o: ["Geometric", "Binomial", "Negative binomial", "Gamma"], a: 2, w: "Waiting for the r-th success, r = 3."},
    {q: "SSD lifetime", o: ["Weibull", "Poisson", "Uniform", "Binomial"], a: 0, w: "Lifetime / reliability on the flowchart."},
    {q: "CPU temperature readings", o: ["Exponential", "Normal", "Geometric", "Poisson"], a: 1, w: "Measurements around an average."},
    {q: "Bugs average 3 per day. P(exactly 2 tomorrow) is", o: ["0.2240", "0.1494", "0.0498", "0.4232"], a: 0, w: "9e^{-3}/2."},
    {q: "Response time equally likely between 2 and 6 s. Variance is", o: ["4", "1.333", "16", "2"], a: 1, w: "(6 − 2)²/12."},
    {q: "One download failure every 30 min on average. P(next within 15 min) is", o: ["0.5", "0.3935", "0.6065", "0.25"], a: 1, w: "1 − e^{-15/30}."},
    {q: "In scenario 3, the variance of the waiting time is", o: ["30 min²", "900 min²", "1/900 min²", "√30"], a: 1, w: "1/λ² with λ = 1/30."},
    {q: "Which statement correctly interprets mean = variance = 3 bugs/day?", o: ["Exactly 3 bugs arrive daily", "Average 3 a day with SD about 1.7, so daily counts vary noticeably", "Variance 3 means 3 days without bugs", "Bugs are uniform between 0 and 6"], a: 1, w: "Mean is the long-run level, SD √3 the typical deviation."},
    {q: "Time between failures vs number of failures per hour", o: ["both Poisson", "exponential and Poisson respectively", "Poisson and exponential respectively", "both exponential"], a: 1, w: "Times are continuous; counts are discrete."},
    {q: "Time until the 5th request arrives (Poisson arrivals)", o: ["Exponential", "Gamma with α = 5", "Poisson with mean 5", "Negative binomial"], a: 1, w: "Sum of 5 exponential gaps."},
    {q: "Spot the error: 'Scenario 2: P(3 < X < 5) = (5 − 3)/6 = 0.333'.", o: ["Denominator should be the interval length 6 − 2 = 4", "Numerator should be 5", "Should use exponential", "No error"], a: 0, w: "Height of U(2, 6) is 1/4."},
    {q: "On the slide's flowchart, the first question asked is", o: ["Lifetime?", "One trial (success/failure)?", "Waiting time until next event?", "Measurements around an average?"], a: 1, w: "One trial leads to Bernoulli."}
  ],
  exam: [
    {q: "A software company monitors the number of bugs reported in one of its applications each day. Historical data show an average of 3 bugs per day. Find (1) the probability of exactly 2 bugs tomorrow, (2) the mean, (3) the variance, (4) interpret the mean and variance. Justify your choice of distribution.", m: 10, ans: String.raw`<p>Choice: random independent events counted in a fixed interval at a constant rate → Poisson, $\lambda=3$. (2 marks)</p>
<p>(1) $P(X=2)=e^{-3}3^2/2!=0.2240$. (3 marks)</p>
<p>(2) Mean 3 bugs/day. (3) Variance 3, SD 1.73. (2 marks)</p>
<p>(4) Long-run average 3 per day; substantial fluctuation (e.g. $P(X\ge4)=0.3528$), so plan capacity above 3. (3 marks)</p>`},
    {q: "A web server responds to client requests in a time equally likely between 2 and 6 seconds. Find (1) the probability that response time is between 3 and 5 seconds, (2) the mean, (3) the variance, (4) interpret the mean and variance.", m: 10, ans: String.raw`<p>$X\sim U(2,6)$, $f=1/4$. (2 marks) (1) $\int_3^5\frac14dx=0.5$. (2 marks)</p>
<p>(2) $\int_2^6\frac x4dx=4$ s. (2 marks) (3) $E(X^2)=17.333$, $V=1.333$ s². (2 marks)</p>
<p>(4) Average 4 s, every time in 2 to 6 s equally common, SD 1.15 s, half the responses in 3 to 5 s. (2 marks)</p>`},
    {q: "A cloud storage service experiences one download failure every 30 minutes on average. Find (1) the probability that the next failure occurs within 15 minutes, (2) the mean, (3) the variance, (4) interpret. (5) Given no failure in the last 30 minutes, what is the probability of a failure in the next 15 minutes?", m: 10, ans: String.raw`<p>$X\sim$ Exp$(\lambda=1/30)$. (1 mark) (1) $1-e^{-0.5}=0.3935$. (3 marks)</p>
<p>(2) 30 min; (3) 900 min². (2 marks)</p>
<p>(4) Irregular gaps: SD = mean = 30 min. (2 marks)</p>
<p>(5) Memoryless: $P(X\le45\mid X&gt;30)=P(X\le15)=0.3935$. (2 marks)</p>`},
    {q: "Draw the distribution-chooser flowchart for discrete and continuous random variables and give one computing example for each distribution.", m: 10, ans: String.raw`<p>Chain of questions (see the flowchart in this lesson): one trial → Bernoulli (one download succeeds/fails); fixed number of independent trials → Binomial (failures in 100 downloads); counting random occurrences → Poisson (bugs per week); waiting for first success → Geometric (first successful login); waiting for r-th success → Negative binomial (third successful login); waiting time to next event → Exponential (server waiting time); measurements around an average → Normal (CPU temperature, latency); lifetime/reliability → Weibull (SSD/hard-disk lifetime). Also Uniform (equally likely response time on an interval) and Gamma (time to k-th request). (6 marks for the chart, 4 marks for examples.)</p>`},
    {q: "For each situation, name the distribution and its parameter(s): (a) number of corrupted packets among 1000 sent when each is corrupted with probability 0.001; (b) time until the 3rd job arrives at a printer receiving 6 jobs per hour; (c) number of attempts until a password is guessed when each guess succeeds with probability 0.05; (d) latency with mean 40 ms and SD 6 ms; (e) a random start time in a 10-minute window.", m: 5, ans: String.raw`<p>(a) $B(1000,0.001)$, approximately Poisson $\lambda=1$. (b) Gamma $\alpha=3$, $\beta=1/6$ h (mean 0.5 h). (c) Geometric $p=0.05$ (mean 20 attempts). (d) $N(40,6^2)$. (e) $U(0,10)$.</p>`}
  ]
});

COURSE.lessons.push({
  id: 'm2-9',
  mod: 2,
  title: 'Central limit theorem and normal approximations',
  min: 40,
  hy: true,
  html: String.raw`
<p class="lead">The central limit theorem (CLT) explains why the normal curve appears everywhere: add up (or average) many independent random quantities, whatever their own distribution, and the result is approximately normal. It is the bridge from Module 2 (distributions) to Modules 3 and 4 (sampling and testing).</p>

<h2>1. Statement</h2>
<div class="box def"><p class="t">Central limit theorem</p>
<p>Let $X_1,X_2,\dots,X_n$ be independent and identically distributed with mean $\mu$ and finite variance $\sigma^2$. Then, for large $n$,</p>
$$\bar X=\frac{X_1+\dots+X_n}{n}\ \approx\ N\!\left(\mu,\ \frac{\sigma^2}{n}\right),\qquad S_n=X_1+\dots+X_n\ \approx\ N(n\mu,\ n\sigma^2).$$
<p>Equivalently $Z=\dfrac{\bar X-\mu}{\sigma/\sqrt n}\to N(0,1)$ in distribution as $n\to\infty$.</p></div>
<div class="cards">
<div class="card2 blue"><b>What is needed</b><br>independence, the same distribution, finite variance. The shape of $X$ does not matter.</div>
<div class="card2 green"><b>How large is "large"?</b><br>$n\ge30$ is the usual rule. Symmetric parent (uniform): even $n=5$ to 10 is fine. Very skewed parent (exponential): needs more.</div>
<div class="card2 amber"><b>Standard error</b><br>$\sigma_{\bar X}=\sigma/\sqrt n$: the spread of the mean shrinks like $1/\sqrt n$. Four times the data halves the error.</div>
<div class="card2 purple"><b>If $X$ is already normal</b><br>$\bar X\sim N(\mu,\sigma^2/n)$ exactly for every $n$; no approximation.</div>
</div>

<h2>2. Seeing it happen</h2>
<svg class="fig" viewBox="0 0 460 210" role="img" aria-label="CLT: distribution of the mean of n exponential(1) values"><line x1="40" y1="170" x2="440" y2="170" stroke="currentColor"/><polyline points="40.0,170.0 42.5,108.7 45.0,109.8 47.5,110.9 50.0,112.0 52.5,113.1 55.0,114.2 57.5,115.2 60.0,116.2 62.5,117.2 65.0,118.2 67.5,119.1 70.0,120.1 72.5,121.0 75.0,121.9 77.5,122.8 80.0,123.7 82.5,124.6 85.0,125.4 87.5,126.2 90.0,127.0 92.5,127.8 95.0,128.6 97.5,129.4 100.0,130.1 102.5,130.9 105.0,131.6 107.5,132.3 110.0,133.0 112.5,133.7 115.0,134.4 117.5,135.1 120.0,135.7 122.5,136.3 125.0,137.0 127.5,137.6 130.0,138.2 132.5,138.8 135.0,139.3 137.5,139.9 140.0,140.5 142.5,141.0 145.0,141.6 147.5,142.1 150.0,142.6 152.5,143.1 155.0,143.6 157.5,144.1 160.0,144.6 162.5,145.1 165.0,145.5 167.5,146.0 170.0,146.4 172.5,146.9 175.0,147.3 177.5,147.7 180.0,148.1 182.5,148.5 185.0,148.9 187.5,149.3 190.0,149.7 192.5,150.1 195.0,150.5 197.5,150.8 200.0,151.2 202.5,151.5 205.0,151.9 207.5,152.2 210.0,152.5 212.5,152.9 215.0,153.2 217.5,153.5 220.0,153.8 222.5,154.1 225.0,154.4 227.5,154.7 230.0,155.0 232.5,155.2 235.0,155.5 237.5,155.8 240.0,156.1 242.5,156.3 245.0,156.6 247.5,156.8 250.0,157.1 252.5,157.3 255.0,157.5 257.5,157.8 260.0,158.0 262.5,158.2 265.0,158.4 267.5,158.7 270.0,158.9 272.5,159.1 275.0,159.3 277.5,159.5 280.0,159.7 282.5,159.9 285.0,160.0 287.5,160.2 290.0,160.4 292.5,160.6 295.0,160.8 297.5,160.9 300.0,161.1 302.5,161.3 305.0,161.4 307.5,161.6 310.0,161.8 312.5,161.9 315.0,162.1 317.5,162.2 320.0,162.3 322.5,162.5 325.0,162.6 327.5,162.8 330.0,162.9 332.5,163.0 335.0,163.2 337.5,163.3 340.0,163.4 342.5,163.5 345.0,163.7 347.5,163.8 350.0,163.9 352.5,164.0 355.0,164.1 357.5,164.2 360.0,164.3 362.5,164.4 365.0,164.5 367.5,164.6 370.0,164.7 372.5,164.8 375.0,164.9 377.5,165.0 380.0,165.1 382.5,165.2 385.0,165.3 387.5,165.4 390.0,165.5 392.5,165.6 395.0,165.6 397.5,165.7 400.0,165.8 402.5,165.9 405.0,166.0 407.5,166.0 410.0,166.1 412.5,166.2 415.0,166.2 417.5,166.3 420.0,166.4 422.5,166.5 425.0,166.5 427.5,166.6 430.0,166.6 432.5,166.7 435.0,166.8 437.5,166.8 440.0,166.9" fill="none" class="s-gray" stroke-width="2.2"/><polyline points="40.0,170.0 42.5,165.5 45.0,161.3 47.5,157.4 50.0,153.9 52.5,150.6 55.0,147.5 57.5,144.8 60.0,142.2 62.5,139.9 65.0,137.8 67.5,135.9 70.0,134.1 72.5,132.6 75.0,131.2 77.5,129.9 80.0,128.8 82.5,127.9 85.0,127.0 87.5,126.3 90.0,125.7 92.5,125.2 95.0,124.8 97.5,124.5 100.0,124.3 102.5,124.1 105.0,124.0 107.5,124.0 110.0,124.1 112.5,124.2 115.0,124.3 117.5,124.6 120.0,124.8 122.5,125.1 125.0,125.5 127.5,125.8 130.0,126.3 132.5,126.7 135.0,127.2 137.5,127.7 140.0,128.2 142.5,128.7 145.0,129.2 147.5,129.8 150.0,130.4 152.5,131.0 155.0,131.6 157.5,132.2 160.0,132.8 162.5,133.4 165.0,134.1 167.5,134.7 170.0,135.3 172.5,136.0 175.0,136.6 177.5,137.2 180.0,137.9 182.5,138.5 185.0,139.1 187.5,139.7 190.0,140.4 192.5,141.0 195.0,141.6 197.5,142.2 200.0,142.8 202.5,143.4 205.0,144.0 207.5,144.5 210.0,145.1 212.5,145.7 215.0,146.2 217.5,146.8 220.0,147.3 222.5,147.8 225.0,148.4 227.5,148.9 230.0,149.4 232.5,149.9 235.0,150.4 237.5,150.9 240.0,151.3 242.5,151.8 245.0,152.2 247.5,152.7 250.0,153.1 252.5,153.6 255.0,154.0 257.5,154.4 260.0,154.8 262.5,155.2 265.0,155.6 267.5,155.9 270.0,156.3 272.5,156.7 275.0,157.0 277.5,157.4 280.0,157.7 282.5,158.0 285.0,158.4 287.5,158.7 290.0,159.0 292.5,159.3 295.0,159.6 297.5,159.9 300.0,160.1 302.5,160.4 305.0,160.7 307.5,160.9 310.0,161.2 312.5,161.4 315.0,161.7 317.5,161.9 320.0,162.1 322.5,162.3 325.0,162.6 327.5,162.8 330.0,163.0 332.5,163.2 335.0,163.4 337.5,163.6 340.0,163.8 342.5,163.9 345.0,164.1 347.5,164.3 350.0,164.4 352.5,164.6 355.0,164.8 357.5,164.9 360.0,165.1 362.5,165.2 365.0,165.3 367.5,165.5 370.0,165.6 372.5,165.7 375.0,165.9 377.5,166.0 380.0,166.1 382.5,166.2 385.0,166.3 387.5,166.5 390.0,166.6 392.5,166.7 395.0,166.8 397.5,166.9 400.0,167.0 402.5,167.0 405.0,167.1 407.5,167.2 410.0,167.3 412.5,167.4 415.0,167.5 417.5,167.5 420.0,167.6 422.5,167.7 425.0,167.8 427.5,167.8 430.0,167.9 432.5,168.0 435.0,168.0 437.5,168.1 440.0,168.1" fill="none" class="s-blue" stroke-width="2.2"/><polyline points="40.0,170.0 42.5,170.0 45.0,170.0 47.5,169.9 50.0,169.8 52.5,169.6 55.0,169.3 57.5,168.7 60.0,168.1 62.5,167.2 65.0,166.1 67.5,164.7 70.0,163.2 72.5,161.5 75.0,159.6 77.5,157.5 80.0,155.3 82.5,152.9 85.0,150.5 87.5,147.9 90.0,145.3 92.5,142.7 95.0,140.0 97.5,137.4 100.0,134.8 102.5,132.3 105.0,129.8 107.5,127.5 110.0,125.2 112.5,123.1 115.0,121.1 117.5,119.2 120.0,117.5 122.5,115.9 125.0,114.5 127.5,113.3 130.0,112.2 132.5,111.3 135.0,110.5 137.5,109.9 140.0,109.4 142.5,109.1 145.0,109.0 147.5,109.0 150.0,109.1 152.5,109.3 155.0,109.7 157.5,110.1 160.0,110.7 162.5,111.4 165.0,112.1 167.5,112.9 170.0,113.8 172.5,114.8 175.0,115.9 177.5,117.0 180.0,118.1 182.5,119.3 185.0,120.5 187.5,121.7 190.0,123.0 192.5,124.3 195.0,125.6 197.5,126.9 200.0,128.2 202.5,129.5 205.0,130.8 207.5,132.1 210.0,133.4 212.5,134.6 215.0,135.9 217.5,137.1 220.0,138.4 222.5,139.5 225.0,140.7 227.5,141.9 230.0,143.0 232.5,144.1 235.0,145.2 237.5,146.2 240.0,147.2 242.5,148.2 245.0,149.1 247.5,150.1 250.0,151.0 252.5,151.8 255.0,152.7 257.5,153.5 260.0,154.2 262.5,155.0 265.0,155.7 267.5,156.4 270.0,157.1 272.5,157.7 275.0,158.3 277.5,158.9 280.0,159.5 282.5,160.0 285.0,160.5 287.5,161.0 290.0,161.5 292.5,161.9 295.0,162.3 297.5,162.8 300.0,163.1 302.5,163.5 305.0,163.9 307.5,164.2 310.0,164.5 312.5,164.8 315.0,165.1 317.5,165.4 320.0,165.6 322.5,165.9 325.0,166.1 327.5,166.3 330.0,166.6 332.5,166.8 335.0,166.9 337.5,167.1 340.0,167.3 342.5,167.4 345.0,167.6 347.5,167.7 350.0,167.9 352.5,168.0 355.0,168.1 357.5,168.2 360.0,168.3 362.5,168.4 365.0,168.5 367.5,168.6 370.0,168.7 372.5,168.8 375.0,168.9 377.5,168.9 380.0,169.0 382.5,169.1 385.0,169.1 387.5,169.2 390.0,169.2 392.5,169.3 395.0,169.3 397.5,169.4 400.0,169.4 402.5,169.4 405.0,169.5 407.5,169.5 410.0,169.5 412.5,169.6 415.0,169.6 417.5,169.6 420.0,169.7 422.5,169.7 425.0,169.7 427.5,169.7 430.0,169.7 432.5,169.8 435.0,169.8 437.5,169.8 440.0,169.8" fill="none" class="s-green" stroke-width="2.2"/><polyline points="40.0,170.0 42.5,170.0 45.0,170.0 47.5,170.0 50.0,170.0 52.5,170.0 55.0,170.0 57.5,170.0 60.0,170.0 62.5,170.0 65.0,170.0 67.5,170.0 70.0,170.0 72.5,170.0 75.0,170.0 77.5,170.0 80.0,170.0 82.5,170.0 85.0,170.0 87.5,170.0 90.0,170.0 92.5,170.0 95.0,170.0 97.5,169.9 100.0,169.8 102.5,169.7 105.0,169.4 107.5,169.0 110.0,168.4 112.5,167.5 115.0,166.1 117.5,164.3 120.0,161.8 122.5,158.6 125.0,154.6 127.5,149.7 130.0,143.8 132.5,137.0 135.0,129.2 137.5,120.6 140.0,111.4 142.5,101.6 145.0,91.7 147.5,81.7 150.0,72.0 152.5,62.8 155.0,54.5 157.5,47.2 160.0,41.2 162.5,36.5 165.0,33.3 167.5,31.7 170.0,31.6 172.5,33.0 175.0,35.8 177.5,39.8 180.0,44.9 182.5,50.9 185.0,57.7 187.5,64.9 190.0,72.5 192.5,80.3 195.0,88.1 197.5,95.8 200.0,103.2 202.5,110.3 205.0,117.1 207.5,123.4 210.0,129.2 212.5,134.5 215.0,139.3 217.5,143.6 220.0,147.4 222.5,150.8 225.0,153.8 227.5,156.4 230.0,158.6 232.5,160.5 235.0,162.1 237.5,163.5 240.0,164.7 242.5,165.6 245.0,166.5 247.5,167.1 250.0,167.7 252.5,168.1 255.0,168.5 257.5,168.8 260.0,169.1 262.5,169.3 265.0,169.4 267.5,169.5 270.0,169.6 272.5,169.7 275.0,169.8 277.5,169.8 280.0,169.9 282.5,169.9 285.0,169.9 287.5,169.9 290.0,170.0 292.5,170.0 295.0,170.0 297.5,170.0 300.0,170.0 302.5,170.0 305.0,170.0 307.5,170.0 310.0,170.0 312.5,170.0 315.0,170.0 317.5,170.0 320.0,170.0 322.5,170.0 325.0,170.0 327.5,170.0 330.0,170.0 332.5,170.0 335.0,170.0 337.5,170.0 340.0,170.0 342.5,170.0 345.0,170.0 347.5,170.0 350.0,170.0 352.5,170.0 355.0,170.0 357.5,170.0 360.0,170.0 362.5,170.0 365.0,170.0 367.5,170.0 370.0,170.0 372.5,170.0 375.0,170.0 377.5,170.0 380.0,170.0 382.5,170.0 385.0,170.0 387.5,170.0 390.0,170.0 392.5,170.0 395.0,170.0 397.5,170.0 400.0,170.0 402.5,170.0 405.0,170.0 407.5,170.0 410.0,170.0 412.5,170.0 415.0,170.0 417.5,170.0 420.0,170.0 422.5,170.0 425.0,170.0 427.5,170.0 430.0,170.0 432.5,170.0 435.0,170.0 437.5,170.0 440.0,170.0" fill="none" class="s-red" stroke-width="2.2"/><line x1="40.0" y1="170" x2="40.0" y2="174" stroke="currentColor"/><text x="40.0" y="186" text-anchor="middle" font-size="11" fill="currentColor">0</text><line x1="106.7" y1="170" x2="106.7" y2="174" stroke="currentColor"/><text x="106.7" y="186" text-anchor="middle" font-size="11" fill="currentColor">0.5</text><line x1="173.3" y1="170" x2="173.3" y2="174" stroke="currentColor"/><text x="173.3" y="186" text-anchor="middle" font-size="11" fill="currentColor">1</text><line x1="240.0" y1="170" x2="240.0" y2="174" stroke="currentColor"/><text x="240.0" y="186" text-anchor="middle" font-size="11" fill="currentColor">1.5</text><line x1="306.7" y1="170" x2="306.7" y2="174" stroke="currentColor"/><text x="306.7" y="186" text-anchor="middle" font-size="11" fill="currentColor">2</text><line x1="373.3" y1="170" x2="373.3" y2="174" stroke="currentColor"/><text x="373.3" y="186" text-anchor="middle" font-size="11" fill="currentColor">2.5</text><line x1="440.0" y1="170" x2="440.0" y2="174" stroke="currentColor"/><text x="440.0" y="186" text-anchor="middle" font-size="11" fill="currentColor">3</text><text x="40" y="14" font-size="12" class="t-acc">CLT: distribution of the mean of n exponential(1) values</text><text x="40" y="204" font-size="11" class="t-mute">skewed parent (n = 1) becomes a narrow bell around μ = 1 as n grows</text><line x1="320" y1="40" x2="338" y2="40" class="s-gray" stroke-width="3"/><text x="344" y="44" font-size="11" class="t-gray">n = 1 (parent)</text><line x1="320" y1="56" x2="338" y2="56" class="s-blue" stroke-width="3"/><text x="344" y="60" font-size="11" class="t-blue">n = 2</text><line x1="320" y1="72" x2="338" y2="72" class="s-green" stroke-width="3"/><text x="344" y="76" font-size="11" class="t-green">n = 5</text><line x1="320" y1="88" x2="338" y2="88" class="s-red" stroke-width="3"/><text x="344" y="92" font-size="11" class="t-red">n = 30</text></svg>
<p>The figure shows the distribution of the mean of $n$ exponential waiting times. For $n=1$ it is the steep exponential curve; by $n=5$ it is already hump-shaped; by $n=30$ it is very close to a bell centred on $\mu$, with spread $\sigma/\sqrt n$.</p>

<div class="tool"><p class="tt">CLT simulator: means of n draws</p>
<div class="row"><label>Parent <select data-x="kpar"><option value="exp">Exponential (mean 30)</option><option value="uni">Uniform (2, 6)</option><option value="poi">Poisson (λ = 3)</option><option value="ber">Bernoulli (p = 0.2)</option></select></label>
<label>n <input data-x="kn" type="number" value="30" min="1" max="200"></label>
<button class="btn p" data-x="kgo">Simulate 4000 means</button></div>
<div class="out" data-x="kout"></div></div>

<h2>3. Worked examples on sample means</h2>
<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">A population has mean 50 and SD 12. A random sample of 36 is taken. Find $P(\bar X&gt;53)$.</p>
<p class="sol">Solution</p>
<ol><li>By the CLT $\bar X\approx N(50,\ 12^2/36)$, so $\sigma_{\bar X}=12/6=2$.</li>
<li>$z=\dfrac{53-50}{2}=1.5$.</li>
<li>$P(\bar X&gt;53)=P(Z&gt;1.5)=1-0.9332=0.0668$.</li></ol>
<p class="ans">Answer: 0.0668</p></div>

<div class="wex"><p class="lab">Worked example 2 (download failures, from scenario 3)</p>
<p class="q">The gap between download failures is exponential with mean 30 min. Over 40 consecutive gaps, find the probability that the average gap exceeds 35 min.</p>
<p class="sol">Solution</p>
<ol><li>For the exponential, $\mu=\sigma=30$. With $n=40$: $\sigma_{\bar X}=30/\sqrt{40}=4.743$.</li>
<li>$z=(35-30)/4.743=1.054$.</li>
<li>$P(\bar X&gt;35)\approx1-\Phi(1.054)=0.1459$.</li></ol>
<p class="ans">Answer: about 0.146. A single gap exceeds 35 min with probability $e^{-35/30}=0.311$; averaging makes large values rarer.</p></div>

<div class="wex"><p class="lab">Worked example 3 (response times, from scenario 2)</p>
<p class="q">Response times are $U(2,6)$ s. For 48 independent requests find $P(\bar X&gt;4.3)$, and for 50 requests find the probability that the total time exceeds 210 s.</p>
<p class="sol">Solution</p>
<ol><li>$\mu=4$, $\sigma^2=4/3$, $\sigma=1.1547$.</li>
<li>$n=48$: $\sigma_{\bar X}=1.1547/\sqrt{48}=0.1667$, $z=0.3/0.1667=1.80$, $P=1-0.9641=0.0359$.</li>
<li>$n=50$: $S\approx N(200,\ 50\cdot4/3=66.67)$, SD $8.165$, $z=10/8.165=1.225$, $P(S&gt;210)=0.1103$.</li></ol>
<p class="ans">Answer: 0.0359 and 0.1103</p></div>

<div class="wex"><p class="lab">Worked example 4 (sample size)</p>
<p class="q">Latency has SD 12 ms. How many measurements are needed so that the sample mean is within 2 ms of the true mean with probability 0.95?</p>
<p class="sol">Solution</p>
<ol><li>Need $P(|\bar X-\mu|&lt;2)=0.95$, i.e. $2/(12/\sqrt n)\ge1.96$.</li>
<li>$\sqrt n\ge1.96\times12/2=11.76$, $n\ge138.3$.</li></ol>
<p class="ans">Answer: $n=139$ (always round up).</p></div>

<h2>4. Normal approximation to the binomial</h2>
<div class="box formula"><p class="t">Binomial → Normal</p>
<p>If $X\sim B(n,p)$ with $np\ge5$ and $n(1-p)\ge5$ (some books use $npq&gt;9$), then $X\approx N(np,\ npq)$.</p>
<p><b>Continuity correction:</b> a discrete value $k$ occupies the interval $[k-0.5,\ k+0.5]$.</p>
$$P(X\le k)\approx\Phi\!\left(\frac{k+0.5-np}{\sqrt{npq}}\right),\quad P(X\ge k)\approx1-\Phi\!\left(\frac{k-0.5-np}{\sqrt{npq}}\right).$$</div>
<div class="tw"><table><tr><th>Discrete event</th><th>Continuous version</th></tr>
<tr><td>X = k</td><td class="g">k − 0.5 &lt; Y &lt; k + 0.5</td></tr>
<tr><td>X ≤ k</td><td class="g">Y &lt; k + 0.5</td></tr>
<tr><td>X &lt; k</td><td class="y">Y &lt; k − 0.5</td></tr>
<tr><td>X ≥ k</td><td class="g">Y &gt; k − 0.5</td></tr>
<tr><td>X &gt; k</td><td class="y">Y &gt; k + 0.5</td></tr></table></div>

<div class="wex"><p class="lab">Worked example 5</p>
<p class="q">A fair coin is tossed 100 times. Find (a) $P(X\ge60)$ heads, (b) $P(45\le X\le55)$.</p>
<p class="sol">Solution</p>
<ol><li>$np=50$, $npq=25$, $\sigma=5$. Conditions hold.</li>
<li>(a) $P(X\ge60)\approx P(Y&gt;59.5)=P(Z&gt;1.9)=0.0287$ (exact binomial 0.0284).</li>
<li>(b) $P(44.5&lt;Y&lt;55.5)=\Phi(1.1)-\Phi(-1.1)=0.7287$ (exact 0.7287).</li></ol>
<p class="ans">Answer: 0.0287; 0.7287</p></div>

<div class="wex"><p class="lab">Worked example 6</p>
<p class="q">10% of 400 downloads fail independently. Find $P(\text{at most 30 fail})$.</p>
<p class="sol">Solution</p>
<ol><li>$np=40$, $npq=36$, $\sigma=6$.</li>
<li>$P(X\le30)\approx\Phi\!\left(\frac{30.5-40}{6}\right)=\Phi(-1.583)=0.0567$.</li></ol>
<p class="ans">Answer: 0.0567 (exact 0.0524; the approximation is weaker in the tail because $p=0.1$ makes the binomial skewed).</p></div>

<h2>5. Normal approximation to the Poisson</h2>
<div class="box formula"><p class="t">Poisson → Normal</p><p>For large $\lambda$ (say $\lambda\ge10$ to 20), $X\sim P(\lambda)\approx N(\lambda,\lambda)$, with the same continuity correction.</p></div>
<div class="wex"><p class="lab">Worked example 7 (bugs over a month, from scenario 1)</p>
<p class="q">Bugs arrive at 3 per day (Poisson). Find the probability of more than 100 bugs in 30 days.</p>
<p class="sol">Solution</p>
<ol><li>The 30-day total is Poisson with $\lambda=90$ (sum of independent Poissons).</li>
<li>$\approx N(90,90)$, $\sigma=9.487$. $P(X&gt;100)=P(Y&gt;100.5)$, $z=10.5/9.487=1.107$.</li>
<li>$P=1-\Phi(1.107)=0.1342$ (exact Poisson 0.1349).</li></ol>
<p class="ans">Answer: about 0.134</p></div>
<div class="wex"><p class="lab">Worked example 8</p>
<p class="q">Requests average 25 per minute (Poisson). Find $P(X\ge30)$ in a given minute.</p>
<p class="sol">Solution</p>
<ol><li>$\approx N(25,25)$, $\sigma=5$. $P(Y&gt;29.5)$, $z=0.9$.</li>
<li>$P=1-0.8159=0.1841$ (exact 0.1821).</li></ol>
<p class="ans">Answer: 0.1841</p></div>

<div class="box warn"><p class="t">Common mistakes</p><ul>
<li>Using $\sigma$ instead of $\sigma/\sqrt n$ for a sample mean.</li>
<li>Forgetting the continuity correction, or applying it in the wrong direction ($X&lt;k$ becomes $Y&lt;k-0.5$).</li>
<li>Applying the CLT to a single observation: one exponential time is never normal.</li>
<li>Quoting $n\ge30$ as a law: it is a rule of thumb.</li></ul></div>
<div class="box tip"><p class="t">Which approximation?</p><p>Binomial with small $p$ and large $n$ ($np&lt;5$) → Poisson (lesson m2-2). Binomial with $np$ and $nq$ both at least 5 → Normal. Poisson with large $\lambda$ → Normal.</p></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">CLT in one line</div><div class="bk">Mean of n iid values ≈ N(μ, σ²/n) for large n</div></div>
<div class="flip"><div class="fr">Standard error of the mean</div><div class="bk">σ/√n</div></div>
<div class="flip"><div class="fr">Sum of n iid values</div><div class="bk">≈ N(nμ, nσ²)</div></div>
<div class="flip"><div class="fr">Binomial → normal conditions</div><div class="bk">np ≥ 5 and nq ≥ 5</div></div>
<div class="flip"><div class="fr">P(X ≥ k) with continuity correction</div><div class="bk">P(Y &gt; k − 0.5)</div></div>
<div class="flip"><div class="fr">P(X &lt; k) with continuity correction</div><div class="bk">P(Y &lt; k − 0.5)</div></div>
<div class="flip"><div class="fr">Poisson(λ) for large λ</div><div class="bk">≈ N(λ, λ)</div></div>
<div class="flip"><div class="fr">To halve the standard error</div><div class="bk">Quadruple n</div></div>
</div>
`,
  quiz: [
    {q: "By the CLT, the mean of n iid values with mean μ and variance σ² is approximately", o: ["N(μ, σ²)", "N(μ, σ²/n)", "N(nμ, σ²)", "N(μ/n, σ²/n²)"], a: 1, w: "Variance of the mean is σ²/n."},
    {q: "Population mean 50, SD 12, n = 36. Standard error of the mean is", o: ["12", "2", "0.333", "6"], a: 1, w: "12/√36."},
    {q: "Same data: P(x̄ > 53) is", o: ["0.0668", "0.4013", "0.1587", "0.0228"], a: 0, w: "z = 1.5."},
    {q: "Which condition is NOT required by the CLT?", o: ["Independence", "Finite variance", "The parent is normal", "Identical distribution"], a: 2, w: "That is the point of the theorem."},
    {q: "To halve the standard error you must", o: ["double n", "quadruple n", "halve n", "add 30 to n"], a: 1, w: "SE ∝ 1/√n."},
    {q: "Continuity correction for P(X ≥ 60), X binomial", o: ["P(Y > 60.5)", "P(Y > 59.5)", "P(Y > 60)", "P(Y < 59.5)"], a: 1, w: "60 occupies [59.5, 60.5]."},
    {q: "Continuity correction for P(X < 20)", o: ["P(Y < 19.5)", "P(Y < 20.5)", "P(Y < 20)", "P(Y > 19.5)"], a: 0, w: "X < 20 means X ≤ 19."},
    {q: "Fair coin, 100 tosses: P(X ≥ 60) is about", o: ["0.0287", "0.0228", "0.0548", "0.1587"], a: 0, w: "z = 9.5/5 = 1.9."},
    {q: "Normal approximation to B(n, p) is reasonable when", o: ["np < 5", "np ≥ 5 and nq ≥ 5", "p < 0.01", "n < 30"], a: 1, w: "Both tails need enough mass."},
    {q: "X ~ Poisson(90). Approximate distribution", o: ["N(90, 90)", "N(90, 9.49)", "N(9.49, 90)", "N(90, 8100)"], a: 0, w: "Mean = variance = λ."},
    {q: "Exponential gaps mean 30 min; mean of 40 gaps has SD", o: ["30", "4.74", "0.75", "900"], a: 1, w: "30/√40."},
    {q: "Sum of 50 iid U(2, 6) values has approximate variance", o: ["1.333", "66.67", "200", "4"], a: 1, w: "nσ² = 50 × 4/3."},
    {q: "SD 12, want the mean within 2 with probability 0.95. Minimum n is", o: ["12", "139", "138", "35"], a: 1, w: "(1.96 × 12/2)² = 138.3, round up."},
    {q: "Spot the error: 'X̄ for n = 25 from N(10, 25) has SD 5'.", o: ["SD should be 1", "SD should be 0.2", "Variance should be 5", "No error"], a: 0, w: "σ/√n = 5/5 = 1."}
  ],
  exam: [
    {q: "State the central limit theorem. A population has mean 50 and SD 12. A random sample of size 36 is drawn. Find the probability that the sample mean (a) exceeds 53, (b) lies between 47 and 53.", m: 10, ans: String.raw`<p>Statement as in section 1 (4 marks).</p><p>$\sigma_{\bar X}=2$. (a) $z=1.5$, $P=0.0668$. (b) $P(-1.5&lt;Z&lt;1.5)=0.8664$. (6 marks)</p>`},
    {q: "A fair coin is tossed 100 times. Using the normal approximation with continuity correction, find the probability of (a) at least 60 heads, (b) between 45 and 55 heads inclusive, (c) exactly 50 heads.", m: 10, ans: String.raw`<p>$\mu=50$, $\sigma=5$. (a) $P(Y&gt;59.5)=P(Z&gt;1.9)=0.0287$. (b) $P(44.5&lt;Y&lt;55.5)=2\Phi(1.1)-1=0.7287$. (c) $P(49.5&lt;Y&lt;50.5)=2\Phi(0.1)-1=0.0797$ (exact 0.0796).</p>`},
    {q: "Bugs are reported at an average of 3 per day following a Poisson law. Using a normal approximation, find the probability that more than 100 bugs are reported in a 30-day month. Also find the probability that the average daily count over 36 days exceeds 3.5.", m: 10, ans: String.raw`<p>Total $\sim P(90)\approx N(90,90)$: $P(Y&gt;100.5)=1-\Phi(1.107)=0.1342$.</p><p>Daily mean over 36 days: $\approx N(3,\ 3/36)$, SD $0.2887$, $z=0.5/0.2887=1.732$, $P=0.0416$.</p>`},
    {q: "10% of downloads fail independently. Out of 400 downloads, use the normal approximation to find the probability that at most 30 fail. Explain why the approximation is less accurate here than for a fair coin.", m: 6, ans: String.raw`<p>$\mu=40$, $\sigma=6$; $P(Y&lt;30.5)=\Phi(-1.583)=0.0567$ (exact 0.0524). With $p=0.1$ the binomial is right-skewed, so a symmetric normal curve fits its left tail less well than for $p=0.5$.</p>`},
    {q: "Network latency has SD 12 ms. Find the smallest sample size such that the sample mean lies within 2 ms of the true mean with probability at least 0.95.", m: 5, ans: String.raw`<p>$1.96\cdot12/\sqrt n\le2\Rightarrow n\ge138.3$, so $n=139$.</p>`}
  ],
  init(root) {
    const q = k => root.querySelector('[data-x="' + k + '"]');
    const out = q('kout');
    if (!out) return;
    function draw() {
      const par = q('kpar').value;
      let n = Math.max(1, Math.min(200, parseInt(q('kn').value) || 1));
      const R = 4000;
      const gen = {
        exp: () => -30 * Math.log(1 - Math.random()),
        uni: () => 2 + 4 * Math.random(),
        poi: () => { let L = Math.exp(-3), k = 0, p = 1; do { k++; p *= Math.random(); } while (p > L); return k - 1; },
        ber: () => (Math.random() < 0.2 ? 1 : 0)
      }[par];
      const mu = {exp: 30, uni: 4, poi: 3, ber: 0.2}[par];
      const sd = {exp: 30, uni: Math.sqrt(4 / 3), poi: Math.sqrt(3), ber: 0.4}[par];
      const se = sd / Math.sqrt(n);
      const ms = [];
      for (let r = 0; r < R; r++) { let s = 0; for (let i = 0; i < n; i++) s += gen(); ms.push(s / n); }
      const m = ms.reduce((a, b) => a + b, 0) / R;
      const v = ms.reduce((a, b) => a + (b - m) * (b - m), 0) / (R - 1);
      const lo = mu - 4 * se, hi = mu + 4 * se, B = 30, w = (hi - lo) / B;
      const h = new Array(B).fill(0);
      ms.forEach(x => { const k = Math.floor((x - lo) / w); if (k >= 0 && k < B) h[k]++; });
      const pd = x => Math.exp(-0.5 * ((x - mu) / se) ** 2) / (se * Math.sqrt(2 * Math.PI)) * R * w;
      const ymax = Math.max(Math.max.apply(null, h), pd(mu)) * 1.1;
      const X = x => 30 + (x - lo) / (hi - lo) * 400, Y = y => 180 - y / ymax * 160;
      let s = '<svg viewBox="0 0 460 210" role="img" aria-label="histogram of simulated means">';
      s += '<line x1="30" y1="180" x2="430" y2="180" class="s-gray"/>';
      for (let k = 0; k < B; k++) s += '<rect x="' + X(lo + k * w).toFixed(1) + '" y="' + Y(h[k]).toFixed(1) + '" width="' + (400 / B - 1).toFixed(1) + '" height="' + (180 - Y(h[k])).toFixed(1) + '" class="f-teal"/>';
      let d = '';
      for (let i = 0; i <= 120; i++) { const x = lo + (hi - lo) * i / 120; d += (i ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(pd(x)).toFixed(1); }
      s += '<path d="' + d + '" fill="none" class="s-red" stroke-width="2"/>';
      [lo, mu, hi].forEach(x => { s += '<text x="' + X(x).toFixed(1) + '" y="198" text-anchor="middle" class="t-mute" font-size="11">' + x.toFixed(2) + '</text>'; });
      s += '<text x="300" y="20" class="t-red" font-size="11">red: CLT normal curve</text></svg>';
      out.innerHTML = s + '<p>Simulated mean of means = ' + m.toFixed(3) + ' (theory ' + mu + '); simulated SD = ' + Math.sqrt(v).toFixed(4) + ' (theory σ/√n = ' + se.toFixed(4) + ').</p>';
    }
    q('kgo').addEventListener('click', draw);
    q('kpar').addEventListener('change', draw);
    draw();
  }
});

COURSE.lessons.push({
  id:'m2-10',
  mod: 2,
  title: 'Sampling distributions: chi-square, t and F (concepts)',
  min: 45,
  hy: true,
  html: String.raw`
<p class="lead">When we estimate from a sample, the estimate itself is random. Its distribution is a sampling distribution. Besides the normal, three distributions appear again and again: chi-square ($\chi^2$), Student's $t$ and Snedecor's $F$. The syllabus asks for the concepts: definitions, shapes, mean and variance, and when each is used. They are the engines behind every test in Module 3 and the F-test of Module 5.</p>

<h2>1. Population, sample, statistic</h2>
<div class="box def"><p class="t">Definitions</p>
<ul>
<li><b>Population</b>: all values of interest (every response time the server will ever produce). Its constants, like $\mu$ and $\sigma^2$, are <b>parameters</b>.</li>
<li><b>Sample</b>: $n$ observed values $X_1,\dots,X_n$. A function of the sample, like $\bar X$ or $S^2=\frac{1}{n-1}\sum(X_i-\bar X)^2$, is a <b>statistic</b>.</li>
<li>The probability distribution of a statistic over all possible samples is its <b>sampling distribution</b>; its SD is the <b>standard error</b>. For the mean, $SE=\sigma/\sqrt n$.</li>
<li><b>Degrees of freedom</b> (df): the number of independent pieces of information. $S^2$ uses $n-1$ because the deviations $X_i-\bar X$ must add to zero: once $n-1$ of them are known, the last one is fixed.</li>
</ul></div>
<p>All three distributions are built from independent standard normal variables:</p>
<svg class="fig" viewBox="0 0 440 220" role="img" aria-label="Family tree: independent standard normals Z; squaring and adding k of them gives chi-square with k df; Z divided by the square root of an independent chi-square over its df gives t; the ratio of two independent chi-squares over their df gives F; t squared is F with 1 and k df"><rect x="160" y="10" width="120" height="30" rx="8" class="s-blue f-blue" stroke-width="2"/><text x="220" y="29" text-anchor="middle" font-size="12" fill="currentColor">Z ~ N(0, 1)</text><rect x="20" y="100" width="120" height="30" rx="8" class="s-green f-green" stroke-width="2"/><text x="80" y="119" text-anchor="middle" font-size="12" fill="currentColor">chi-square(k)</text><rect x="160" y="180" width="120" height="30" rx="8" class="s-amber f-amber" stroke-width="2"/><text x="220" y="199" text-anchor="middle" font-size="12" fill="currentColor">t(k)</text><rect x="300" y="100" width="120" height="30" rx="8" class="s-purple f-purple" stroke-width="2"/><text x="360" y="119" text-anchor="middle" font-size="12" fill="currentColor">F(m, n)</text><line x1="190" y1="40" x2="90" y2="98" class="s-gray" stroke-width="1.8"/><circle cx="90" cy="98" r="3" class="d-gray"/><text x="10" y="62" text-anchor="start" font-size="11" class="t-mute">sum of k squared Zs</text><line x1="250" y1="40" x2="250" y2="178" class="s-gray" stroke-width="1.8"/><circle cx="250" cy="178" r="3" class="d-gray"/><text x="244" y="150" text-anchor="end" font-size="11" class="t-mute">Z / sqrt(V/k)</text><line x1="140" y1="115" x2="298" y2="115" class="s-gray" stroke-width="1.8"/><circle cx="298" cy="115" r="3" class="d-gray"/><text x="195" y="108" text-anchor="middle" font-size="11" class="t-mute">(U/m) / (V/n)</text><line x1="280" y1="195" x2="355" y2="132" class="s-gray" stroke-width="1.8"/><circle cx="355" cy="132" r="3" class="d-gray"/><text x="322" y="178" text-anchor="start" font-size="11" class="t-mute">t squared = F(1, k)</text></svg>

<h2>2. Chi-square distribution</h2>
<div class="box formula"><p class="t">χ² with k degrees of freedom</p>
<p>If $Z_1,\dots,Z_k$ are independent $N(0,1)$, then $\chi^2=Z_1^2+\dots+Z_k^2\sim\chi^2(k)$.</p>
<p>It is Gamma($\alpha=k/2$, $\lambda=1/2$): mean $=k$, variance $=2k$. Takes only positive values; skewed right; becomes more symmetric (approximately normal) as $k$ grows. Additive: $\chi^2(k_1)+\chi^2(k_2)=\chi^2(k_1+k_2)$ when independent.</p>
<p>For a sample from a normal population: $\dfrac{(n-1)S^2}{\sigma^2}\sim\chi^2(n-1)$.</p>
<p><b>Used for:</b> tests and confidence intervals for a variance, goodness-of-fit tests, tests of independence in contingency tables.</p></div>
<svg class="fig" viewBox="0 0 440 230" role="img" aria-label="Chi-square density curves for 2, 4 and 8 degrees of freedom; the curves move right and flatten as k grows; the upper 5 percent tail of chi-square with 8 df beyond 15.51 is shaded"><text x="40" y="16" font-size="12" class="t-acc">Chi-square densities: right-skewed, mean k, variance 2k</text><line x1="40" y1="190" x2="424" y2="190" stroke="currentColor"/><line x1="39.8" y1="190" x2="39.8" y2="194" stroke="currentColor"/><text x="39.8" y="206" text-anchor="middle" font-size="11" fill="currentColor">0</text><line x1="103.9" y1="190" x2="103.9" y2="194" stroke="currentColor"/><text x="103.9" y="206" text-anchor="middle" font-size="11" fill="currentColor">4</text><line x1="167.9" y1="190" x2="167.9" y2="194" stroke="currentColor"/><text x="167.9" y="206" text-anchor="middle" font-size="11" fill="currentColor">8</text><line x1="231.9" y1="190" x2="231.9" y2="194" stroke="currentColor"/><text x="231.9" y="206" text-anchor="middle" font-size="11" fill="currentColor">12</text><line x1="295.9" y1="190" x2="295.9" y2="194" stroke="currentColor"/><text x="295.9" y="206" text-anchor="middle" font-size="11" fill="currentColor">16</text><line x1="360.0" y1="190" x2="360.0" y2="194" stroke="currentColor"/><text x="360.0" y="206" text-anchor="middle" font-size="11" fill="currentColor">20</text><line x1="424.0" y1="190" x2="424.0" y2="194" stroke="currentColor"/><text x="424.0" y="206" text-anchor="middle" font-size="11" fill="currentColor">24</text><text x="424" y="224" text-anchor="end" font-size="11" class="t-mute">x</text><polygon points="288.1,190.0 288.1,184.6 289.8,184.8 291.5,184.9 293.2,185.1 294.9,185.3 296.6,185.4 298.3,185.6 300.0,185.7 301.7,185.9 303.4,186.0 305.1,186.1 306.8,186.3 308.5,186.4 310.2,186.5 311.8,186.6 313.5,186.7 315.2,186.8 316.9,187.0 318.6,187.1 320.3,187.2 322.0,187.3 323.7,187.3 325.4,187.4 327.1,187.5 328.8,187.6 330.5,187.7 332.2,187.8 333.9,187.9 335.6,187.9 337.3,188.0 339.0,188.1 340.7,188.1 342.4,188.2 344.1,188.3 345.8,188.3 347.5,188.4 349.2,188.5 350.9,188.5 352.6,188.6 354.3,188.6 356.0,188.7 357.7,188.7 359.4,188.8 361.1,188.8 362.8,188.8 364.5,188.9 366.2,188.9 367.9,189.0 369.6,189.0 371.3,189.0 373.0,189.1 374.7,189.1 376.4,189.1 378.1,189.2 379.8,189.2 381.5,189.2 383.2,189.3 384.9,189.3 386.6,189.3 388.3,189.3 390.0,189.4 391.7,189.4 393.4,189.4 395.1,189.4 396.8,189.5 398.5,189.5 400.2,189.5 401.9,189.5 403.6,189.5 405.3,189.6 407.0,189.6 408.7,189.6 410.4,189.6 412.1,189.6 413.8,189.6 415.5,189.7 417.2,189.7 418.9,189.7 420.6,189.7 422.3,189.7 424.0,189.7 424.0,190.0" class="f-red" stroke="none"/><line x1="288.1" y1="190" x2="288.1" y2="154.6" class="s-red" stroke-dasharray="4 3"/><text x="292.1" y="150.6" font-size="11" class="t-red">5% tail: 15.51</text><polyline points="40.0,28.8 41.6,36.7 43.2,44.1 44.8,51.3 46.4,58.0 48.0,64.5 49.6,70.6 51.2,76.4 52.8,81.9 54.4,87.2 56.0,92.2 57.6,97.0 59.2,101.5 60.8,105.8 62.4,109.9 64.0,113.8 65.6,117.5 67.2,121.1 68.8,124.4 70.4,127.6 72.0,130.7 73.6,133.6 75.2,136.3 76.8,138.9 78.4,141.4 80.0,143.8 81.6,146.0 83.2,148.2 84.8,150.2 86.4,152.2 88.0,154.0 89.6,155.8 91.2,157.4 92.8,159.0 94.4,160.5 96.0,162.0 97.6,163.3 99.2,164.6 100.8,165.9 102.4,167.0 104.0,168.2 105.6,169.2 107.2,170.2 108.8,171.2 110.4,172.1 112.0,173.0 113.6,173.8 115.2,174.6 116.8,175.4 118.4,176.1 120.0,176.8 121.6,177.4 123.2,178.0 124.8,178.6 126.4,179.2 128.0,179.7 129.6,180.2 131.2,180.7 132.8,181.1 134.4,181.6 136.0,182.0 137.6,182.4 139.2,182.7 140.8,183.1 142.4,183.4 144.0,183.7 145.6,184.0 147.2,184.3 148.8,184.6 150.4,184.9 152.0,185.1 153.6,185.4 155.2,185.6 156.8,185.8 158.4,186.0 160.0,186.2 161.6,186.4 163.2,186.6 164.8,186.7 166.4,186.9 168.0,187.0 169.6,187.2 171.2,187.3 172.8,187.5 174.4,187.6 176.0,187.7 177.6,187.8 179.2,187.9 180.8,188.0 182.4,188.1 184.0,188.2 185.6,188.3 187.2,188.4 188.8,188.5 190.4,188.5 192.0,188.6 193.6,188.7 195.2,188.7 196.8,188.8 198.4,188.9 200.0,188.9 201.6,189.0 203.2,189.0 204.8,189.1 206.4,189.1 208.0,189.2 209.6,189.2 211.2,189.2 212.8,189.3 214.4,189.3 216.0,189.3 217.6,189.4 219.2,189.4 220.8,189.4 222.4,189.5 224.0,189.5 225.6,189.5 227.2,189.5 228.8,189.6 230.4,189.6 232.0,189.6 233.6,189.6 235.2,189.6 236.8,189.7 238.4,189.7 240.0,189.7 241.6,189.7 243.2,189.7 244.8,189.7 246.4,189.7 248.0,189.8 249.6,189.8 251.2,189.8 252.8,189.8 254.4,189.8 256.0,189.8 257.6,189.8 259.2,189.8 260.8,189.8 262.4,189.8 264.0,189.9 265.6,189.9 267.2,189.9 268.8,189.9 270.4,189.9 272.0,189.9 273.6,189.9 275.2,189.9 276.8,189.9 278.4,189.9 280.0,189.9 281.6,189.9 283.2,189.9 284.8,189.9 286.4,189.9 288.0,189.9 289.6,189.9 291.2,189.9 292.8,189.9 294.4,189.9 296.0,189.9 297.6,189.9 299.2,190.0 300.8,190.0 302.4,190.0 304.0,190.0 305.6,190.0 307.2,190.0 308.8,190.0 310.4,190.0 312.0,190.0 313.6,190.0 315.2,190.0 316.8,190.0 318.4,190.0 320.0,190.0 321.6,190.0 323.2,190.0 324.8,190.0 326.4,190.0 328.0,190.0 329.6,190.0 331.2,190.0 332.8,190.0 334.4,190.0 336.0,190.0 337.6,190.0 339.2,190.0 340.8,190.0 342.4,190.0 344.0,190.0 345.6,190.0 347.2,190.0 348.8,190.0 350.4,190.0 352.0,190.0 353.6,190.0 355.2,190.0 356.8,190.0 358.4,190.0 360.0,190.0 361.6,190.0 363.2,190.0 364.8,190.0 366.4,190.0 368.0,190.0 369.6,190.0 371.2,190.0 372.8,190.0 374.4,190.0 376.0,190.0 377.6,190.0 379.2,190.0 380.8,190.0 382.4,190.0 384.0,190.0 385.6,190.0 387.2,190.0 388.8,190.0 390.4,190.0 392.0,190.0 393.6,190.0 395.2,190.0 396.8,190.0 398.4,190.0 400.0,190.0 401.6,190.0 403.2,190.0 404.8,190.0 406.4,190.0 408.0,190.0 409.6,190.0 411.2,190.0 412.8,190.0 414.4,190.0 416.0,190.0 417.6,190.0 419.2,190.0 420.8,190.0 422.4,190.0 424.0,190.0" fill="none" class="s-blue" stroke-width="2.2"/><line x1="230" y1="40" x2="248" y2="40" class="s-blue" stroke-width="3"/><text x="254" y="44" font-size="11" class="t-blue">k = 2 (exponential, mean 2)</text><polyline points="40.0,189.2 41.6,181.6 43.2,174.7 44.8,168.5 46.4,163.0 48.0,158.0 49.6,153.6 51.2,149.7 52.8,146.3 54.4,143.2 56.0,140.6 57.6,138.4 59.2,136.5 60.8,134.9 62.4,133.6 64.0,132.5 65.6,131.7 67.2,131.1 68.8,130.7 70.4,130.5 72.0,130.4 73.6,130.5 75.2,130.7 76.8,131.0 78.4,131.5 80.0,132.0 81.6,132.7 83.2,133.4 84.8,134.1 86.4,135.0 88.0,135.9 89.6,136.8 91.2,137.8 92.8,138.8 94.4,139.8 96.0,140.8 97.6,141.9 99.2,143.0 100.8,144.1 102.4,145.1 104.0,146.2 105.6,147.3 107.2,148.4 108.8,149.5 110.4,150.6 112.0,151.7 113.6,152.7 115.2,153.8 116.8,154.8 118.4,155.8 120.0,156.8 121.6,157.8 123.2,158.8 124.8,159.7 126.4,160.7 128.0,161.6 129.6,162.5 131.2,163.4 132.8,164.2 134.4,165.0 136.0,165.9 137.6,166.7 139.2,167.4 140.8,168.2 142.4,168.9 144.0,169.6 145.6,170.3 147.2,171.0 148.8,171.7 150.4,172.3 152.0,172.9 153.6,173.5 155.2,174.1 156.8,174.7 158.4,175.2 160.0,175.7 161.6,176.3 163.2,176.8 164.8,177.2 166.4,177.7 168.0,178.2 169.6,178.6 171.2,179.0 172.8,179.4 174.4,179.8 176.0,180.2 177.6,180.6 179.2,180.9 180.8,181.3 182.4,181.6 184.0,181.9 185.6,182.2 187.2,182.5 188.8,182.8 190.4,183.1 192.0,183.4 193.6,183.6 195.2,183.9 196.8,184.1 198.4,184.3 200.0,184.6 201.6,184.8 203.2,185.0 204.8,185.2 206.4,185.4 208.0,185.5 209.6,185.7 211.2,185.9 212.8,186.1 214.4,186.2 216.0,186.4 217.6,186.5 219.2,186.7 220.8,186.8 222.4,186.9 224.0,187.0 225.6,187.2 227.2,187.3 228.8,187.4 230.4,187.5 232.0,187.6 233.6,187.7 235.2,187.8 236.8,187.9 238.4,188.0 240.0,188.0 241.6,188.1 243.2,188.2 244.8,188.3 246.4,188.4 248.0,188.4 249.6,188.5 251.2,188.5 252.8,188.6 254.4,188.7 256.0,188.7 257.6,188.8 259.2,188.8 260.8,188.9 262.4,188.9 264.0,189.0 265.6,189.0 267.2,189.1 268.8,189.1 270.4,189.1 272.0,189.2 273.6,189.2 275.2,189.2 276.8,189.3 278.4,189.3 280.0,189.3 281.6,189.4 283.2,189.4 284.8,189.4 286.4,189.4 288.0,189.5 289.6,189.5 291.2,189.5 292.8,189.5 294.4,189.5 296.0,189.6 297.6,189.6 299.2,189.6 300.8,189.6 302.4,189.6 304.0,189.7 305.6,189.7 307.2,189.7 308.8,189.7 310.4,189.7 312.0,189.7 313.6,189.7 315.2,189.7 316.8,189.8 318.4,189.8 320.0,189.8 321.6,189.8 323.2,189.8 324.8,189.8 326.4,189.8 328.0,189.8 329.6,189.8 331.2,189.8 332.8,189.8 334.4,189.8 336.0,189.9 337.6,189.9 339.2,189.9 340.8,189.9 342.4,189.9 344.0,189.9 345.6,189.9 347.2,189.9 348.8,189.9 350.4,189.9 352.0,189.9 353.6,189.9 355.2,189.9 356.8,189.9 358.4,189.9 360.0,189.9 361.6,189.9 363.2,189.9 364.8,189.9 366.4,189.9 368.0,189.9 369.6,189.9 371.2,189.9 372.8,189.9 374.4,190.0 376.0,190.0 377.6,190.0 379.2,190.0 380.8,190.0 382.4,190.0 384.0,190.0 385.6,190.0 387.2,190.0 388.8,190.0 390.4,190.0 392.0,190.0 393.6,190.0 395.2,190.0 396.8,190.0 398.4,190.0 400.0,190.0 401.6,190.0 403.2,190.0 404.8,190.0 406.4,190.0 408.0,190.0 409.6,190.0 411.2,190.0 412.8,190.0 414.4,190.0 416.0,190.0 417.6,190.0 419.2,190.0 420.8,190.0 422.4,190.0 424.0,190.0" fill="none" class="s-green" stroke-width="2.2"/><line x1="230" y1="56" x2="248" y2="56" class="s-green" stroke-width="3"/><text x="254" y="60" font-size="11" class="t-green">k = 4</text><polyline points="40.0,190.0 41.6,190.0 43.2,190.0 44.8,189.9 46.4,189.8 48.0,189.7 49.6,189.4 51.2,189.2 52.8,188.8 54.4,188.4 56.0,187.9 57.6,187.4 59.2,186.7 60.8,186.1 62.4,185.3 64.0,184.5 65.6,183.7 67.2,182.8 68.8,181.9 70.4,181.0 72.0,180.0 73.6,179.0 75.2,177.9 76.8,176.9 78.4,175.9 80.0,174.8 81.6,173.7 83.2,172.7 84.8,171.6 86.4,170.6 88.0,169.6 89.6,168.6 91.2,167.6 92.8,166.6 94.4,165.7 96.0,164.8 97.6,163.9 99.2,163.0 100.8,162.2 102.4,161.5 104.0,160.7 105.6,160.0 107.2,159.3 108.8,158.7 110.4,158.1 112.0,157.5 113.6,157.0 115.2,156.5 116.8,156.1 118.4,155.7 120.0,155.3 121.6,155.0 123.2,154.7 124.8,154.5 126.4,154.3 128.0,154.1 129.6,153.9 131.2,153.8 132.8,153.8 134.4,153.7 136.0,153.7 137.6,153.7 139.2,153.8 140.8,153.8 142.4,153.9 144.0,154.1 145.6,154.2 147.2,154.4 148.8,154.6 150.4,154.8 152.0,155.1 153.6,155.3 155.2,155.6 156.8,155.9 158.4,156.2 160.0,156.5 161.6,156.9 163.2,157.2 164.8,157.6 166.4,158.0 168.0,158.4 169.6,158.8 171.2,159.2 172.8,159.6 174.4,160.0 176.0,160.5 177.6,160.9 179.2,161.3 180.8,161.8 182.4,162.2 184.0,162.7 185.6,163.2 187.2,163.6 188.8,164.1 190.4,164.5 192.0,165.0 193.6,165.5 195.2,165.9 196.8,166.4 198.4,166.8 200.0,167.3 201.6,167.7 203.2,168.2 204.8,168.6 206.4,169.1 208.0,169.5 209.6,170.0 211.2,170.4 212.8,170.8 214.4,171.2 216.0,171.7 217.6,172.1 219.2,172.5 220.8,172.9 222.4,173.3 224.0,173.7 225.6,174.1 227.2,174.5 228.8,174.8 230.4,175.2 232.0,175.6 233.6,175.9 235.2,176.3 236.8,176.6 238.4,177.0 240.0,177.3 241.6,177.6 243.2,177.9 244.8,178.3 246.4,178.6 248.0,178.9 249.6,179.2 251.2,179.5 252.8,179.7 254.4,180.0 256.0,180.3 257.6,180.6 259.2,180.8 260.8,181.1 262.4,181.3 264.0,181.6 265.6,181.8 267.2,182.0 268.8,182.3 270.4,182.5 272.0,182.7 273.6,182.9 275.2,183.1 276.8,183.3 278.4,183.5 280.0,183.7 281.6,183.9 283.2,184.1 284.8,184.3 286.4,184.4 288.0,184.6 289.6,184.8 291.2,184.9 292.8,185.1 294.4,185.2 296.0,185.4 297.6,185.5 299.2,185.6 300.8,185.8 302.4,185.9 304.0,186.0 305.6,186.2 307.2,186.3 308.8,186.4 310.4,186.5 312.0,186.6 313.6,186.7 315.2,186.8 316.8,186.9 318.4,187.0 320.0,187.1 321.6,187.2 323.2,187.3 324.8,187.4 326.4,187.5 328.0,187.6 329.6,187.7 331.2,187.7 332.8,187.8 334.4,187.9 336.0,187.9 337.6,188.0 339.2,188.1 340.8,188.1 342.4,188.2 344.0,188.3 345.6,188.3 347.2,188.4 348.8,188.4 350.4,188.5 352.0,188.5 353.6,188.6 355.2,188.6 356.8,188.7 358.4,188.7 360.0,188.8 361.6,188.8 363.2,188.9 364.8,188.9 366.4,188.9 368.0,189.0 369.6,189.0 371.2,189.0 372.8,189.1 374.4,189.1 376.0,189.1 377.6,189.2 379.2,189.2 380.8,189.2 382.4,189.3 384.0,189.3 385.6,189.3 387.2,189.3 388.8,189.4 390.4,189.4 392.0,189.4 393.6,189.4 395.2,189.4 396.8,189.5 398.4,189.5 400.0,189.5 401.6,189.5 403.2,189.5 404.8,189.6 406.4,189.6 408.0,189.6 409.6,189.6 411.2,189.6 412.8,189.6 414.4,189.6 416.0,189.7 417.6,189.7 419.2,189.7 420.8,189.7 422.4,189.7 424.0,189.7" fill="none" class="s-purple" stroke-width="2.2"/><line x1="230" y1="72" x2="248" y2="72" class="s-purple" stroke-width="3"/><text x="254" y="76" font-size="11" class="t-purple">k = 8</text></svg>
<p>Special case: $\chi^2(2)$ is the exponential distribution with mean 2, so $P(\chi^2(2)&gt;x)=e^{-x/2}$. For large $k$ (say over 30), $\chi^2(k)\approx N(k,\,2k)$.</p>

<h2>3. Student's t distribution</h2>
<div class="box formula"><p class="t">t with k degrees of freedom</p>
<p>If $Z\sim N(0,1)$ and $V\sim\chi^2(k)$ are independent, $T=\dfrac{Z}{\sqrt{V/k}}\sim t(k)$.</p>
<p>Symmetric, bell-shaped, centred at 0, with heavier tails than the normal; mean $0$ ($k\gt1$), variance $\dfrac{k}{k-2}$ ($k\gt2$); tends to $N(0,1)$ as $k\to\infty$.</p>
<p>For a normal sample with unknown $\sigma$: $t=\dfrac{\bar X-\mu}{S/\sqrt n}\sim t(n-1)$.</p>
<p><b>Used for:</b> inference about a mean when $\sigma$ is unknown and $n$ is small (roughly $n\lt30$); comparing two means; testing regression coefficients.</p></div>
<svg class="fig" viewBox="0 0 440 230" role="img" aria-label="Standard normal curve compared with t distributions on 2 and 10 degrees of freedom; t(2) is lower in the centre and higher in the tails; t(10) is almost the normal"><text x="40" y="16" font-size="12" class="t-acc">t is symmetric with heavier tails than the normal</text><line x1="40" y1="190" x2="424" y2="190" stroke="currentColor"/><line x1="61.3" y1="190" x2="61.3" y2="194" stroke="currentColor"/><text x="61.3" y="206" text-anchor="middle" font-size="11" fill="currentColor">-4</text><line x1="146.7" y1="190" x2="146.7" y2="194" stroke="currentColor"/><text x="146.7" y="206" text-anchor="middle" font-size="11" fill="currentColor">-2</text><line x1="232.0" y1="190" x2="232.0" y2="194" stroke="currentColor"/><text x="232.0" y="206" text-anchor="middle" font-size="11" fill="currentColor">0</text><line x1="317.3" y1="190" x2="317.3" y2="194" stroke="currentColor"/><text x="317.3" y="206" text-anchor="middle" font-size="11" fill="currentColor">2</text><line x1="402.7" y1="190" x2="402.7" y2="194" stroke="currentColor"/><text x="402.7" y="206" text-anchor="middle" font-size="11" fill="currentColor">4</text><polyline points="40.0,190.0 41.6,190.0 43.2,190.0 44.8,190.0 46.4,190.0 48.0,190.0 49.6,190.0 51.2,190.0 52.8,190.0 54.4,190.0 56.0,190.0 57.6,190.0 59.2,190.0 60.8,190.0 62.4,189.9 64.0,189.9 65.6,189.9 67.2,189.9 68.8,189.9 70.4,189.9 72.0,189.9 73.6,189.8 75.2,189.8 76.8,189.8 78.4,189.8 80.0,189.7 81.6,189.7 83.2,189.6 84.8,189.6 86.4,189.5 88.0,189.5 89.6,189.4 91.2,189.3 92.8,189.2 94.4,189.2 96.0,189.0 97.6,188.9 99.2,188.8 100.8,188.6 102.4,188.5 104.0,188.3 105.6,188.1 107.2,187.9 108.8,187.6 110.4,187.3 112.0,187.1 113.6,186.7 115.2,186.4 116.8,186.0 118.4,185.6 120.0,185.1 121.6,184.6 123.2,184.0 124.8,183.4 126.4,182.8 128.0,182.1 129.6,181.4 131.2,180.6 132.8,179.7 134.4,178.8 136.0,177.8 137.6,176.7 139.2,175.5 140.8,174.3 142.4,173.0 144.0,171.7 145.6,170.2 147.2,168.6 148.8,167.0 150.4,165.3 152.0,163.5 153.6,161.6 155.2,159.5 156.8,157.4 158.4,155.2 160.0,152.9 161.6,150.6 163.2,148.1 164.8,145.5 166.4,142.8 168.0,140.0 169.6,137.2 171.2,134.3 172.8,131.2 174.4,128.1 176.0,125.0 177.6,121.7 179.2,118.4 180.8,115.1 182.4,111.7 184.0,108.3 185.6,104.8 187.2,101.3 188.8,97.8 190.4,94.3 192.0,90.8 193.6,87.4 195.2,83.9 196.8,80.5 198.4,77.1 200.0,73.8 201.6,70.6 203.2,67.5 204.8,64.4 206.4,61.5 208.0,58.6 209.6,55.9 211.2,53.4 212.8,50.9 214.4,48.7 216.0,46.6 217.6,44.6 219.2,42.9 220.8,41.3 222.4,40.0 224.0,38.8 225.6,37.8 227.2,37.1 228.8,36.6 230.4,36.2 232.0,36.1 233.6,36.2 235.2,36.6 236.8,37.1 238.4,37.8 240.0,38.8 241.6,40.0 243.2,41.3 244.8,42.9 246.4,44.6 248.0,46.6 249.6,48.7 251.2,50.9 252.8,53.4 254.4,55.9 256.0,58.6 257.6,61.5 259.2,64.4 260.8,67.5 262.4,70.6 264.0,73.8 265.6,77.1 267.2,80.5 268.8,83.9 270.4,87.4 272.0,90.8 273.6,94.3 275.2,97.8 276.8,101.3 278.4,104.8 280.0,108.3 281.6,111.7 283.2,115.1 284.8,118.4 286.4,121.7 288.0,125.0 289.6,128.1 291.2,131.2 292.8,134.3 294.4,137.2 296.0,140.0 297.6,142.8 299.2,145.5 300.8,148.1 302.4,150.6 304.0,152.9 305.6,155.2 307.2,157.4 308.8,159.5 310.4,161.6 312.0,163.5 313.6,165.3 315.2,167.0 316.8,168.6 318.4,170.2 320.0,171.7 321.6,173.0 323.2,174.3 324.8,175.5 326.4,176.7 328.0,177.8 329.6,178.8 331.2,179.7 332.8,180.6 334.4,181.4 336.0,182.1 337.6,182.8 339.2,183.4 340.8,184.0 342.4,184.6 344.0,185.1 345.6,185.6 347.2,186.0 348.8,186.4 350.4,186.7 352.0,187.1 353.6,187.3 355.2,187.6 356.8,187.9 358.4,188.1 360.0,188.3 361.6,188.5 363.2,188.6 364.8,188.8 366.4,188.9 368.0,189.0 369.6,189.2 371.2,189.2 372.8,189.3 374.4,189.4 376.0,189.5 377.6,189.5 379.2,189.6 380.8,189.6 382.4,189.7 384.0,189.7 385.6,189.8 387.2,189.8 388.8,189.8 390.4,189.8 392.0,189.9 393.6,189.9 395.2,189.9 396.8,189.9 398.4,189.9 400.0,189.9 401.6,189.9 403.2,190.0 404.8,190.0 406.4,190.0 408.0,190.0 409.6,190.0 411.2,190.0 412.8,190.0 414.4,190.0 416.0,190.0 417.6,190.0 419.2,190.0 420.8,190.0 422.4,190.0 424.0,190.0" fill="none" class="s-gray" stroke-width="2.2"/><line x1="300" y1="40" x2="318" y2="40" class="s-gray" stroke-width="3"/><text x="324" y="44" font-size="11" class="t-gray">N(0, 1)</text><polyline points="40.0,189.7 41.6,189.6 43.2,189.6 44.8,189.6 46.4,189.6 48.0,189.5 49.6,189.5 51.2,189.5 52.8,189.4 54.4,189.4 56.0,189.4 57.6,189.3 59.2,189.3 60.8,189.2 62.4,189.2 64.0,189.1 65.6,189.1 67.2,189.0 68.8,188.9 70.4,188.9 72.0,188.8 73.6,188.7 75.2,188.6 76.8,188.5 78.4,188.4 80.0,188.3 81.6,188.2 83.2,188.1 84.8,188.0 86.4,187.9 88.0,187.7 89.6,187.6 91.2,187.4 92.8,187.2 94.4,187.0 96.0,186.8 97.6,186.6 99.2,186.4 100.8,186.1 102.4,185.9 104.0,185.6 105.6,185.3 107.2,185.0 108.8,184.7 110.4,184.3 112.0,183.9 113.6,183.5 115.2,183.1 116.8,182.6 118.4,182.1 120.0,181.6 121.6,181.0 123.2,180.5 124.8,179.8 126.4,179.2 128.0,178.5 129.6,177.7 131.2,176.9 132.8,176.1 134.4,175.2 136.0,174.2 137.6,173.2 139.2,172.2 140.8,171.1 142.4,169.9 144.0,168.6 145.6,167.3 147.2,165.9 148.8,164.5 150.4,163.0 152.0,161.4 153.6,159.7 155.2,157.9 156.8,156.1 158.4,154.2 160.0,152.2 161.6,150.1 163.2,147.9 164.8,145.6 166.4,143.3 168.0,140.8 169.6,138.3 171.2,135.7 172.8,133.0 174.4,130.2 176.0,127.4 177.6,124.5 179.2,121.5 180.8,118.4 182.4,115.3 184.0,112.1 185.6,108.8 187.2,105.6 188.8,102.3 190.4,98.9 192.0,95.6 193.6,92.2 195.2,88.9 196.8,85.5 198.4,82.2 200.0,78.9 201.6,75.7 203.2,72.5 204.8,69.4 206.4,66.4 208.0,63.5 209.6,60.8 211.2,58.1 212.8,55.6 214.4,53.2 216.0,51.0 217.6,49.0 219.2,47.1 220.8,45.5 222.4,44.0 224.0,42.8 225.6,41.8 227.2,41.0 228.8,40.4 230.4,40.0 232.0,39.9 233.6,40.0 235.2,40.4 236.8,41.0 238.4,41.8 240.0,42.8 241.6,44.0 243.2,45.5 244.8,47.1 246.4,49.0 248.0,51.0 249.6,53.2 251.2,55.6 252.8,58.1 254.4,60.8 256.0,63.5 257.6,66.4 259.2,69.4 260.8,72.5 262.4,75.7 264.0,78.9 265.6,82.2 267.2,85.5 268.8,88.9 270.4,92.2 272.0,95.6 273.6,98.9 275.2,102.3 276.8,105.6 278.4,108.8 280.0,112.1 281.6,115.3 283.2,118.4 284.8,121.5 286.4,124.5 288.0,127.4 289.6,130.2 291.2,133.0 292.8,135.7 294.4,138.3 296.0,140.8 297.6,143.3 299.2,145.6 300.8,147.9 302.4,150.1 304.0,152.2 305.6,154.2 307.2,156.1 308.8,157.9 310.4,159.7 312.0,161.4 313.6,163.0 315.2,164.5 316.8,165.9 318.4,167.3 320.0,168.6 321.6,169.9 323.2,171.1 324.8,172.2 326.4,173.2 328.0,174.2 329.6,175.2 331.2,176.1 332.8,176.9 334.4,177.7 336.0,178.5 337.6,179.2 339.2,179.8 340.8,180.5 342.4,181.0 344.0,181.6 345.6,182.1 347.2,182.6 348.8,183.1 350.4,183.5 352.0,183.9 353.6,184.3 355.2,184.7 356.8,185.0 358.4,185.3 360.0,185.6 361.6,185.9 363.2,186.1 364.8,186.4 366.4,186.6 368.0,186.8 369.6,187.0 371.2,187.2 372.8,187.4 374.4,187.6 376.0,187.7 377.6,187.9 379.2,188.0 380.8,188.1 382.4,188.2 384.0,188.3 385.6,188.4 387.2,188.5 388.8,188.6 390.4,188.7 392.0,188.8 393.6,188.9 395.2,188.9 396.8,189.0 398.4,189.1 400.0,189.1 401.6,189.2 403.2,189.2 404.8,189.3 406.4,189.3 408.0,189.4 409.6,189.4 411.2,189.4 412.8,189.5 414.4,189.5 416.0,189.5 417.6,189.6 419.2,189.6 420.8,189.6 422.4,189.6 424.0,189.7" fill="none" class="s-green" stroke-width="2.2"/><line x1="300" y1="56" x2="318" y2="56" class="s-green" stroke-width="3"/><text x="324" y="60" font-size="11" class="t-green">t(10)</text><polyline points="40.0,186.3 41.6,186.2 43.2,186.2 44.8,186.1 46.4,186.0 48.0,185.9 49.6,185.8 51.2,185.7 52.8,185.6 54.4,185.5 56.0,185.3 57.6,185.2 59.2,185.1 60.8,185.0 62.4,184.9 64.0,184.7 65.6,184.6 67.2,184.5 68.8,184.3 70.4,184.2 72.0,184.0 73.6,183.8 75.2,183.7 76.8,183.5 78.4,183.3 80.0,183.2 81.6,183.0 83.2,182.8 84.8,182.6 86.4,182.3 88.0,182.1 89.6,181.9 91.2,181.7 92.8,181.4 94.4,181.2 96.0,180.9 97.6,180.6 99.2,180.3 100.8,180.1 102.4,179.7 104.0,179.4 105.6,179.1 107.2,178.8 108.8,178.4 110.4,178.0 112.0,177.6 113.6,177.2 115.2,176.8 116.8,176.4 118.4,175.9 120.0,175.4 121.6,175.0 123.2,174.4 124.8,173.9 126.4,173.3 128.0,172.8 129.6,172.2 131.2,171.5 132.8,170.9 134.4,170.2 136.0,169.4 137.6,168.7 139.2,167.9 140.8,167.1 142.4,166.2 144.0,165.3 145.6,164.4 147.2,163.4 148.8,162.4 150.4,161.3 152.0,160.2 153.6,159.1 155.2,157.8 156.8,156.6 158.4,155.2 160.0,153.9 161.6,152.4 163.2,150.9 164.8,149.3 166.4,147.7 168.0,146.0 169.6,144.2 171.2,142.3 172.8,140.4 174.4,138.4 176.0,136.3 177.6,134.1 179.2,131.9 180.8,129.5 182.4,127.1 184.0,124.6 185.6,122.1 187.2,119.4 188.8,116.7 190.4,113.9 192.0,111.0 193.6,108.1 195.2,105.1 196.8,102.1 198.4,99.1 200.0,96.0 201.6,92.9 203.2,89.8 204.8,86.7 206.4,83.6 208.0,80.6 209.6,77.6 211.2,74.8 212.8,72.0 214.4,69.3 216.0,66.8 217.6,64.5 219.2,62.3 220.8,60.4 222.4,58.6 224.0,57.1 225.6,55.9 227.2,54.9 228.8,54.2 230.4,53.8 232.0,53.6 233.6,53.8 235.2,54.2 236.8,54.9 238.4,55.9 240.0,57.1 241.6,58.6 243.2,60.4 244.8,62.3 246.4,64.5 248.0,66.8 249.6,69.3 251.2,72.0 252.8,74.8 254.4,77.6 256.0,80.6 257.6,83.6 259.2,86.7 260.8,89.8 262.4,92.9 264.0,96.0 265.6,99.1 267.2,102.1 268.8,105.1 270.4,108.1 272.0,111.0 273.6,113.9 275.2,116.7 276.8,119.4 278.4,122.1 280.0,124.6 281.6,127.1 283.2,129.5 284.8,131.9 286.4,134.1 288.0,136.3 289.6,138.4 291.2,140.4 292.8,142.3 294.4,144.2 296.0,146.0 297.6,147.7 299.2,149.3 300.8,150.9 302.4,152.4 304.0,153.9 305.6,155.2 307.2,156.6 308.8,157.8 310.4,159.1 312.0,160.2 313.6,161.3 315.2,162.4 316.8,163.4 318.4,164.4 320.0,165.3 321.6,166.2 323.2,167.1 324.8,167.9 326.4,168.7 328.0,169.4 329.6,170.2 331.2,170.9 332.8,171.5 334.4,172.2 336.0,172.8 337.6,173.3 339.2,173.9 340.8,174.4 342.4,175.0 344.0,175.4 345.6,175.9 347.2,176.4 348.8,176.8 350.4,177.2 352.0,177.6 353.6,178.0 355.2,178.4 356.8,178.8 358.4,179.1 360.0,179.4 361.6,179.7 363.2,180.1 364.8,180.3 366.4,180.6 368.0,180.9 369.6,181.2 371.2,181.4 372.8,181.7 374.4,181.9 376.0,182.1 377.6,182.3 379.2,182.6 380.8,182.8 382.4,183.0 384.0,183.2 385.6,183.3 387.2,183.5 388.8,183.7 390.4,183.8 392.0,184.0 393.6,184.2 395.2,184.3 396.8,184.5 398.4,184.6 400.0,184.7 401.6,184.9 403.2,185.0 404.8,185.1 406.4,185.2 408.0,185.3 409.6,185.5 411.2,185.6 412.8,185.7 414.4,185.8 416.0,185.9 417.6,186.0 419.2,186.1 420.8,186.2 422.4,186.2 424.0,186.3" fill="none" class="s-red" stroke-width="2.2"/><line x1="300" y1="72" x2="318" y2="72" class="s-red" stroke-width="3"/><text x="324" y="76" font-size="11" class="t-red">t(2)</text></svg>
<p>Heavier tails mean bigger critical values: the two-sided 5% point is $1.96$ for the normal but $2.262$ for $t(9)$ and $2.131$ for $t(15)$, a penalty for estimating $\sigma$ from few data.</p>

<h2>4. F distribution</h2>
<div class="box formula"><p class="t">F with (m, n) degrees of freedom</p>
<p>If $U\sim\chi^2(m)$ and $V\sim\chi^2(n)$ are independent, $F=\dfrac{U/m}{V/n}\sim F(m,n)$.</p>
<p>Positive, skewed right; mean $\dfrac{n}{n-2}$ ($n\gt2$); variance $\dfrac{2n^2(m+n-2)}{m(n-2)^2(n-4)}$ ($n\gt4$).</p>
<p>Reciprocal: $\dfrac1F\sim F(n,m)$, so $F_{1-\alpha}(m,n)=\dfrac{1}{F_\alpha(n,m)}$. Link with $t$: if $T\sim t(k)$ then $T^2\sim F(1,k)$.</p>
<p>For two independent normal samples with equal variances: $F=\dfrac{S_1^2}{S_2^2}\sim F(n_1-1,\ n_2-1)$.</p>
<p><b>Used for:</b> comparing two variances (for example the variability of two servers), analysis of variance (ANOVA), the overall test of a regression.</p></div>
<svg class="fig" viewBox="0 0 440 230" role="img" aria-label="F density curves with (5,10) and (20,30) degrees of freedom; both start at zero, peak below 1 and have long right tails; the upper 5 percent tail of F(5,10) beyond 3.33 is shaded"><text x="40" y="16" font-size="12" class="t-acc">F densities: positive and right-skewed, centred near 1</text><line x1="40" y1="190" x2="424" y2="190" stroke="currentColor"/><line x1="39.6" y1="190" x2="39.6" y2="194" stroke="currentColor"/><text x="39.6" y="206" text-anchor="middle" font-size="11" fill="currentColor">0</text><line x1="116.5" y1="190" x2="116.5" y2="194" stroke="currentColor"/><text x="116.5" y="206" text-anchor="middle" font-size="11" fill="currentColor">1</text><line x1="193.4" y1="190" x2="193.4" y2="194" stroke="currentColor"/><text x="193.4" y="206" text-anchor="middle" font-size="11" fill="currentColor">2</text><line x1="270.2" y1="190" x2="270.2" y2="194" stroke="currentColor"/><text x="270.2" y="206" text-anchor="middle" font-size="11" fill="currentColor">3</text><line x1="347.1" y1="190" x2="347.1" y2="194" stroke="currentColor"/><text x="347.1" y="206" text-anchor="middle" font-size="11" fill="currentColor">4</text><line x1="424.0" y1="190" x2="424.0" y2="194" stroke="currentColor"/><text x="424.0" y="206" text-anchor="middle" font-size="11" fill="currentColor">5</text><text x="424" y="224" text-anchor="end" font-size="11" class="t-mute">F</text><polygon points="295.3,190.0 295.3,184.5 296.9,184.6 298.5,184.7 300.1,184.8 301.7,184.9 303.3,185.0 304.9,185.1 306.6,185.2 308.2,185.3 309.8,185.4 311.4,185.5 313.0,185.6 314.6,185.7 316.2,185.8 317.8,185.8 319.4,185.9 321.0,186.0 322.6,186.1 324.3,186.1 325.9,186.2 327.5,186.3 329.1,186.4 330.7,186.4 332.3,186.5 333.9,186.6 335.5,186.6 337.1,186.7 338.7,186.7 340.3,186.8 342.0,186.9 343.6,186.9 345.2,187.0 346.8,187.0 348.4,187.1 350.0,187.1 351.6,187.2 353.2,187.2 354.8,187.3 356.4,187.3 358.0,187.4 359.6,187.4 361.3,187.5 362.9,187.5 364.5,187.6 366.1,187.6 367.7,187.7 369.3,187.7 370.9,187.7 372.5,187.8 374.1,187.8 375.7,187.8 377.3,187.9 379.0,187.9 380.6,188.0 382.2,188.0 383.8,188.0 385.4,188.1 387.0,188.1 388.6,188.1 390.2,188.2 391.8,188.2 393.4,188.2 395.0,188.2 396.7,188.3 398.3,188.3 399.9,188.3 401.5,188.4 403.1,188.4 404.7,188.4 406.3,188.4 407.9,188.5 409.5,188.5 411.1,188.5 412.7,188.5 414.3,188.6 416.0,188.6 417.6,188.6 419.2,188.6 420.8,188.7 422.4,188.7 424.0,188.7 424.0,190.0" class="f-red" stroke="none"/><line x1="295.3" y1="190" x2="295.3" y2="154.5" class="s-red" stroke-dasharray="4 3"/><text x="299.3" y="150.5" font-size="11" class="t-red">5% tail: 3.33</text><polyline points="40.0,189.5 41.6,184.7 43.2,178.1 44.8,170.9 46.4,163.5 48.0,156.1 49.6,149.1 51.2,142.5 52.8,136.4 54.4,130.7 56.0,125.6 57.6,120.9 59.2,116.8 60.8,113.1 62.4,109.9 64.0,107.1 65.6,104.7 67.2,102.7 68.8,101.1 70.4,99.8 72.0,98.7 73.6,98.0 75.2,97.5 76.8,97.2 78.4,97.2 80.0,97.3 81.6,97.6 83.2,98.1 84.8,98.7 86.4,99.4 88.0,100.2 89.6,101.1 91.2,102.1 92.8,103.2 94.4,104.4 96.0,105.6 97.6,106.8 99.2,108.1 100.8,109.4 102.4,110.8 104.0,112.2 105.6,113.5 107.2,114.9 108.8,116.3 110.4,117.8 112.0,119.2 113.6,120.6 115.2,122.0 116.8,123.4 118.4,124.8 120.0,126.1 121.6,127.5 123.2,128.8 124.8,130.2 126.4,131.5 128.0,132.8 129.6,134.0 131.2,135.3 132.8,136.5 134.4,137.7 136.0,138.9 137.6,140.1 139.2,141.2 140.8,142.4 142.4,143.5 144.0,144.5 145.6,145.6 147.2,146.6 148.8,147.6 150.4,148.6 152.0,149.6 153.6,150.6 155.2,151.5 156.8,152.4 158.4,153.3 160.0,154.1 161.6,155.0 163.2,155.8 164.8,156.6 166.4,157.4 168.0,158.2 169.6,158.9 171.2,159.7 172.8,160.4 174.4,161.1 176.0,161.7 177.6,162.4 179.2,163.1 180.8,163.7 182.4,164.3 184.0,164.9 185.6,165.5 187.2,166.1 188.8,166.6 190.4,167.2 192.0,167.7 193.6,168.2 195.2,168.7 196.8,169.2 198.4,169.7 200.0,170.1 201.6,170.6 203.2,171.0 204.8,171.5 206.4,171.9 208.0,172.3 209.6,172.7 211.2,173.1 212.8,173.5 214.4,173.9 216.0,174.2 217.6,174.6 219.2,174.9 220.8,175.3 222.4,175.6 224.0,175.9 225.6,176.2 227.2,176.5 228.8,176.8 230.4,177.1 232.0,177.4 233.6,177.7 235.2,177.9 236.8,178.2 238.4,178.5 240.0,178.7 241.6,179.0 243.2,179.2 244.8,179.4 246.4,179.7 248.0,179.9 249.6,180.1 251.2,180.3 252.8,180.5 254.4,180.7 256.0,180.9 257.6,181.1 259.2,181.3 260.8,181.5 262.4,181.6 264.0,181.8 265.6,182.0 267.2,182.2 268.8,182.3 270.4,182.5 272.0,182.6 273.6,182.8 275.2,182.9 276.8,183.1 278.4,183.2 280.0,183.4 281.6,183.5 283.2,183.6 284.8,183.7 286.4,183.9 288.0,184.0 289.6,184.1 291.2,184.2 292.8,184.3 294.4,184.5 296.0,184.6 297.6,184.7 299.2,184.8 300.8,184.9 302.4,185.0 304.0,185.1 305.6,185.2 307.2,185.3 308.8,185.4 310.4,185.4 312.0,185.5 313.6,185.6 315.2,185.7 316.8,185.8 318.4,185.9 320.0,185.9 321.6,186.0 323.2,186.1 324.8,186.2 326.4,186.2 328.0,186.3 329.6,186.4 331.2,186.4 332.8,186.5 334.4,186.6 336.0,186.6 337.6,186.7 339.2,186.8 340.8,186.8 342.4,186.9 344.0,186.9 345.6,187.0 347.2,187.0 348.8,187.1 350.4,187.2 352.0,187.2 353.6,187.3 355.2,187.3 356.8,187.3 358.4,187.4 360.0,187.4 361.6,187.5 363.2,187.5 364.8,187.6 366.4,187.6 368.0,187.7 369.6,187.7 371.2,187.7 372.8,187.8 374.4,187.8 376.0,187.9 377.6,187.9 379.2,187.9 380.8,188.0 382.4,188.0 384.0,188.0 385.6,188.1 387.2,188.1 388.8,188.1 390.4,188.2 392.0,188.2 393.6,188.2 395.2,188.3 396.8,188.3 398.4,188.3 400.0,188.3 401.6,188.4 403.2,188.4 404.8,188.4 406.4,188.4 408.0,188.5 409.6,188.5 411.2,188.5 412.8,188.5 414.4,188.6 416.0,188.6 417.6,188.6 419.2,188.6 420.8,188.7 422.4,188.7 424.0,188.7" fill="none" class="s-purple" stroke-width="2.2"/><line x1="274" y1="40" x2="292" y2="40" class="s-purple" stroke-width="3"/><text x="298" y="44" font-size="11" class="t-purple">F(5, 10)</text><polyline points="40.0,190.0 41.6,190.0 43.2,190.0 44.8,190.0 46.4,190.0 48.0,190.0 49.6,189.9 51.2,189.8 52.8,189.6 54.4,189.2 56.0,188.5 57.6,187.4 59.2,185.9 60.8,183.8 62.4,181.1 64.0,177.7 65.6,173.6 67.2,168.8 68.8,163.3 70.4,157.2 72.0,150.6 73.6,143.5 75.2,136.2 76.8,128.6 78.4,120.8 80.0,113.1 81.6,105.6 83.2,98.2 84.8,91.1 86.4,84.5 88.0,78.3 89.6,72.6 91.2,67.5 92.8,62.9 94.4,59.0 96.0,55.7 97.6,53.0 99.2,50.9 100.8,49.4 102.4,48.4 104.0,48.0 105.6,48.1 107.2,48.7 108.8,49.7 110.4,51.1 112.0,52.9 113.6,55.0 115.2,57.3 116.8,60.0 118.4,62.9 120.0,65.9 121.6,69.1 123.2,72.4 124.8,75.9 126.4,79.4 128.0,82.9 129.6,86.5 131.2,90.1 132.8,93.7 134.4,97.3 136.0,100.9 137.6,104.4 139.2,107.8 140.8,111.2 142.4,114.5 144.0,117.7 145.6,120.9 147.2,123.9 148.8,126.9 150.4,129.8 152.0,132.6 153.6,135.2 155.2,137.8 156.8,140.3 158.4,142.7 160.0,145.0 161.6,147.2 163.2,149.3 164.8,151.4 166.4,153.3 168.0,155.1 169.6,156.9 171.2,158.6 172.8,160.2 174.4,161.8 176.0,163.2 177.6,164.6 179.2,165.9 180.8,167.2 182.4,168.4 184.0,169.5 185.6,170.6 187.2,171.7 188.8,172.6 190.4,173.6 192.0,174.4 193.6,175.3 195.2,176.1 196.8,176.8 198.4,177.5 200.0,178.2 201.6,178.8 203.2,179.4 204.8,180.0 206.4,180.5 208.0,181.0 209.6,181.5 211.2,182.0 212.8,182.4 214.4,182.8 216.0,183.2 217.6,183.6 219.2,183.9 220.8,184.3 222.4,184.6 224.0,184.9 225.6,185.1 227.2,185.4 228.8,185.6 230.4,185.9 232.0,186.1 233.6,186.3 235.2,186.5 236.8,186.7 238.4,186.9 240.0,187.0 241.6,187.2 243.2,187.3 244.8,187.5 246.4,187.6 248.0,187.7 249.6,187.9 251.2,188.0 252.8,188.1 254.4,188.2 256.0,188.3 257.6,188.4 259.2,188.5 260.8,188.5 262.4,188.6 264.0,188.7 265.6,188.8 267.2,188.8 268.8,188.9 270.4,188.9 272.0,189.0 273.6,189.0 275.2,189.1 276.8,189.1 278.4,189.2 280.0,189.2 281.6,189.3 283.2,189.3 284.8,189.3 286.4,189.4 288.0,189.4 289.6,189.4 291.2,189.5 292.8,189.5 294.4,189.5 296.0,189.5 297.6,189.6 299.2,189.6 300.8,189.6 302.4,189.6 304.0,189.6 305.6,189.7 307.2,189.7 308.8,189.7 310.4,189.7 312.0,189.7 313.6,189.7 315.2,189.8 316.8,189.8 318.4,189.8 320.0,189.8 321.6,189.8 323.2,189.8 324.8,189.8 326.4,189.8 328.0,189.8 329.6,189.8 331.2,189.8 332.8,189.9 334.4,189.9 336.0,189.9 337.6,189.9 339.2,189.9 340.8,189.9 342.4,189.9 344.0,189.9 345.6,189.9 347.2,189.9 348.8,189.9 350.4,189.9 352.0,189.9 353.6,189.9 355.2,189.9 356.8,189.9 358.4,189.9 360.0,189.9 361.6,189.9 363.2,189.9 364.8,189.9 366.4,189.9 368.0,189.9 369.6,190.0 371.2,190.0 372.8,190.0 374.4,190.0 376.0,190.0 377.6,190.0 379.2,190.0 380.8,190.0 382.4,190.0 384.0,190.0 385.6,190.0 387.2,190.0 388.8,190.0 390.4,190.0 392.0,190.0 393.6,190.0 395.2,190.0 396.8,190.0 398.4,190.0 400.0,190.0 401.6,190.0 403.2,190.0 404.8,190.0 406.4,190.0 408.0,190.0 409.6,190.0 411.2,190.0 412.8,190.0 414.4,190.0 416.0,190.0 417.6,190.0 419.2,190.0 420.8,190.0 422.4,190.0 424.0,190.0" fill="none" class="s-teal" stroke-width="2.2"/><line x1="274" y1="56" x2="292" y2="56" class="s-teal" stroke-width="3"/><text x="298" y="60" font-size="11" class="t-teal">F(20, 30)</text></svg>

<div class="tw"><table><tr><th class="l">Distribution</th><th class="l">Built from</th><th>Mean</th><th>Variance</th><th class="l">Shape</th><th class="l">Typical statistic</th></tr>
<tr><td class="l g">$\chi^2(k)$</td><td class="l">sum of $k$ squared $N(0,1)$</td><td>$k$</td><td>$2k$</td><td class="l">positive, right-skewed</td><td class="l">$(n-1)S^2/\sigma^2$</td></tr>
<tr><td class="l y">$t(k)$</td><td class="l">$Z/\sqrt{V/k}$</td><td>0</td><td>$k/(k-2)$</td><td class="l">symmetric, heavy tails</td><td class="l">$(\bar X-\mu)/(S/\sqrt n)$</td></tr>
<tr><td class="l p">$F(m,n)$</td><td class="l">$(U/m)/(V/n)$</td><td>$n/(n-2)$</td><td>see box</td><td class="l">positive, right-skewed</td><td class="l">$S_1^2/S_2^2$</td></tr></table></div>
<div class="cards">
<div class="card2 blue"><b>Z (normal)</b>mean with $\sigma$ known, or any large sample (CLT).</div>
<div class="card2 amber"><b>t</b>mean with $\sigma$ unknown, small sample, normal population.</div>
<div class="card2 green"><b>Chi-square</b>one variance; goodness of fit; independence in a contingency table.</div>
<div class="card2 purple"><b>F</b>ratio of two variances; ANOVA; overall regression test.</div>
</div>

<h2>5. Reading the tables</h2>
<p>Tables give upper-tail points: $\chi^2_\alpha(k)$, $t_\alpha(k)$ and $F_\alpha(m,n)$ have area $\alpha$ to their right. Click through:</p>
<div class="steps">
<div class="st"><b>Chi-square.</b> Row $k=10$, column 0.05: $\chi^2_{0.05}(10)=18.307$. So $P(\chi^2(10)&gt;18.307)=0.05$.</div>
<div class="st"><b>t, two-sided.</b> For 95% two-sided with 15 df, look up the upper 0.025 point: $t_{0.025}(15)=2.131$. By symmetry the lower point is $-2.131$.</div>
<div class="st"><b>F, upper point.</b> Numerator df first: $F_{0.05}(5,10)=3.33$ (row 10, column 5 in most tables).</div>
<div class="st"><b>F, lower point.</b> Tables give only upper points, so use the reciprocal rule: $F_{0.95}(5,10)=\dfrac{1}{F_{0.05}(10,5)}=\dfrac{1}{4.74}=0.211$.</div>
<div class="st"><b>Large df.</b> Beyond the table, $t(k)\approx N(0,1)$ and $\chi^2(k)\approx N(k,2k)$.</div>
</div>

<h2>6. Worked examples</h2>
<div class="wex"><p class="lab">Worked example 1 (which distribution?)</p>
<p class="q">Name the sampling distribution in each case: (a) 10 response times from a normal population, $\sigma$ unknown, statistic $(\bar X-\mu)/(S/\sqrt{10})$; (b) the same sample, statistic $9S^2/\sigma^2$; (c) ratio of the sample variances of two servers with 10 and 13 measurements; (d) mean of 400 download sizes, $\sigma$ known.</p>
<p class="sol">Solution</p>
<ol><li>(a) $t$ with $10-1=9$ df.</li>
<li>(b) $\chi^2$ with 9 df.</li>
<li>(c) $F(9,12)$ (assuming equal population variances).</li>
<li>(d) Normal, by the CLT: $\bar X\approx N(\mu,\sigma^2/400)$.</li></ol>
<p class="ans">Answer: t(9), χ²(9), F(9, 12), normal.</p></div>

<div class="wex"><p class="lab">Worked example 2 (computing the statistics)</p>
<p class="q">A sample of 10 response times has $\bar x=205$ ms and $s=12$ ms. A second server's 13 response times have $s^2=64$. Compute (a) the $t$ statistic for $\mu_0=200$, (b) the $\chi^2$ statistic for $\sigma_0=10$, (c) the $F$ ratio of the two sample variances.</p>
<p class="sol">Solution</p>
<ol><li>(a) $t=\dfrac{205-200}{12/\sqrt{10}}=\dfrac{5}{3.7947}\approx1.3176$ with 9 df.</li>
<li>(b) $\chi^2=\dfrac{9\times144}{100}=12.96$ with 9 df (close to its mean 9).</li>
<li>(c) $F=\dfrac{144}{64}=2.25$ with $(9,12)$ df.</li></ol>
<p class="ans">Answer: 1.3176, 12.96, 2.25. Since $|t|=1.32\lt2.262$, a difference of 5 ms is not unusual for a sample this small (hypothesis tests are studied later; here only the concept is needed).</p></div>

<div class="wex"><p class="lab">Worked example 3 (means and variances)</p>
<p class="q">Write the mean and variance of $\chi^2(10)$, $t(10)$ and $F(5,10)$.</p>
<p class="sol">Solution</p>
<ol><li>$\chi^2(10)$: mean 10, variance 20.</li>
<li>$t(10)$: mean 0, variance $10/8=1.25$.</li>
<li>$F(5,10)$: mean $10/8=1.25$; variance $\dfrac{2(100)(13)}{5(64)(6)}=\dfrac{2600}{1920}\approx1.3542$.</li></ol>
<p class="ans">Answer: (10, 20), (0, 1.25), (1.25, 1.3542).</p></div>

<div class="wex"><p class="lab">Worked example 4 (a probability about the sample variance)</p>
<p class="q">A sample of 10 is drawn from a normal population with $\sigma^2=25$. Find $P(S^2&gt;40.79)$, given $\chi^2_{0.10}(9)=14.684$.</p>
<p class="sol">Solution</p>
<ol><li>$\dfrac{(n-1)S^2}{\sigma^2}=\dfrac{9S^2}{25}\sim\chi^2(9)$.</li>
<li>$S^2&gt;40.79\iff\dfrac{9S^2}{25}&gt;\dfrac{9(40.79)}{25}=14.684$.</li>
<li>$P(\chi^2(9)&gt;14.684)=0.10$.</li></ol>
<p class="ans">Answer: 0.10. A sample variance over 1.6 times the true variance happens about 1 time in 10 with $n=10$.</p></div>

<div class="wex"><p class="lab">Worked example 5 (chi-square with 2 df is exponential)</p>
<p class="q">Show that $\chi^2_{0.05}(2)=5.991$ using the exponential distribution.</p>
<p class="sol">Solution</p>
<ol><li>$\chi^2(2)$ = Gamma($\alpha=1$, $\lambda=1/2$) = exponential with mean 2, so $P(X&gt;x)=e^{-x/2}$.</li>
<li>Set $e^{-x/2}=0.05$: $x=-2\ln0.05=2(2.9957)=5.991$.</li></ol>
<p class="ans">Answer: 5.991, matching the table. (This is also the distribution of $Z_1^2+Z_2^2$, the squared distance of a random 2-D normal point from the origin.)</p></div>

<div class="wex"><p class="lab">Worked example 6 (why t has heavier tails)</p>
<p class="q">Compare $P(|T|&gt;2)$ for $T\sim t(4)$ with $P(|Z|&gt;2)$ for $Z\sim N(0,1)$. Also give $\operatorname{var}(T)$.</p>
<p class="sol">Solution</p>
<ol><li>Normal: $P(|Z|&gt;2)=2(1-0.9772)=0.0455$.</li>
<li>$t(4)$ (from software or a detailed table): $P(|T|&gt;2)=0.1161$, about 2.5 times larger.</li>
<li>$\operatorname{var}(T)=\dfrac{k}{k-2}=\dfrac42=2$, twice the normal's variance.</li></ol>
<p class="ans">Answer: 0.116 vs 0.046; variance 2 vs 1. With few df, extreme values are much more common, so critical values must be larger.</p></div>

<div class="wex"><p class="lab">Worked example 7 (normal approximation for large df)</p>
<p class="q">Approximate $P(\chi^2(50)&gt;60)$.</p>
<p class="sol">Solution</p>
<ol><li>$\chi^2(50)\approx N(50,\,100)$, SD 10.</li>
<li>$z=(60-50)/10=1$; $P(Z&gt;1)=0.1587$.</li></ol>
<p class="ans">Answer: about 0.159 (exact value 0.157). The approximation is good because 50 df is large.</p></div>

<div class="wex"><p class="lab">Worked example 8 (range of a sample variance)</p>
<p class="q">For $n=10$ from a normal population, find limits that contain $S^2/\sigma^2$ with probability 0.95, given $\chi^2_{0.975}(9)=2.700$ and $\chi^2_{0.025}(9)=19.023$.</p>
<p class="sol">Solution</p>
<ol><li>$P(2.700&lt;9S^2/\sigma^2&lt;19.023)=0.95$.</li>
<li>Divide by 9: $0.300&lt;S^2/\sigma^2&lt;2.114$.</li></ol>
<p class="ans">Answer: with $n=10$ the sample variance can easily be anywhere from 0.3 to 2.1 times the true variance: small samples estimate variability poorly.</p></div>

<div class="reveal"><button type="button" class="btn">Try it first: F lower point</button><div hidden>
<p>Given $F_{0.05}(12,8)=3.28$, find $F_{0.95}(8,12)$.</p>
<p>$F_{0.95}(8,12)=\dfrac{1}{F_{0.05}(12,8)}=\dfrac{1}{3.28}=0.305$.</p></div></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Using $n$ instead of $n-1$ degrees of freedom for $t$ and $\chi^2$ based on $S^2$.</li>
<li>Using $t$ when $\sigma$ is known (then $Z$ is correct) or $Z$ for a small sample with unknown $\sigma$.</li>
<li>Thinking the $t$ distribution is skewed. It is symmetric; $\chi^2$ and $F$ are the skewed ones.</li>
<li>Swapping the order of $F(m,n)$: the numerator df comes first.</li>
<li>Looking up a one-tail value for a two-sided question: for 5% two-sided use the 0.025 column of the $t$ table.</li>
</ul></div>
<div class="box tip"><p class="t">Exam tip</p><p>For a "concept" question, give for each distribution: the construction (from $Z$ and $\chi^2$), mean and variance, shape, one sampling result (like $(n-1)S^2/\sigma^2\sim\chi^2(n-1)$) and two uses. A small sketch of each curve earns easy marks.</p></div>
<div class="box exam"><p class="t">Past papers</p><p>The syllabus lists t, F and chi-square as "concept only" in Module 2. In the supplied papers they are used, not defined: the CAT-2 papers and FAT F1 Nov 2026 apply t, F and chi-square tests (Module 3). Knowing which distribution, which df and how to read the table is what those questions need.</p></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Mean and variance of $\chi^2(k)$</div><div class="bk">$k$ and $2k$</div></div>
<div class="flip"><div class="fr">Definition of $t(k)$</div><div class="bk">$Z/\sqrt{V/k}$, $Z\sim N(0,1)$, $V\sim\chi^2(k)$ independent</div></div>
<div class="flip"><div class="fr">Variance of $t(k)$</div><div class="bk">$k/(k-2)$ for $k&gt;2$</div></div>
<div class="flip"><div class="fr">Mean of $F(m,n)$</div><div class="bk">$n/(n-2)$ for $n&gt;2$</div></div>
<div class="flip"><div class="fr">$F$ lower point</div><div class="bk">$F_{1-\alpha}(m,n)=1/F_\alpha(n,m)$</div></div>
<div class="flip"><div class="fr">$t^2$ with $k$ df</div><div class="bk">$F(1,k)$</div></div>
<div class="flip"><div class="fr">Sampling result for $S^2$</div><div class="bk">$(n-1)S^2/\sigma^2\sim\chi^2(n-1)$</div></div>
<div class="flip"><div class="fr">Which one is symmetric?</div><div class="bk">$t$ (about 0); $\chi^2$ and $F$ are right-skewed</div></div>
</div>
`,
  quiz: [
    {q: 'The mean and variance of χ² with 8 degrees of freedom are', o: ['8 and 8', '8 and 16', '4 and 8', '0 and 1'], a: 1, w: 'Mean k = 8, variance 2k = 16. "8 and 8" confuses it with the Poisson; 0 and 1 is the standard normal.'},
    {q: 'As the degrees of freedom grow, the t distribution approaches', o: ['χ²', 'F', 'the standard normal', 'the uniform'], a: 2, w: 'Its tails thin out and its variance k/(k − 2) tends to 1, so it tends to N(0, 1). χ² and F stay positive, so they cannot be the limit of a symmetric curve.'},
    {q: 'For a normal sample of size 15 with σ unknown, (X̄ − μ)/(S/√15) follows', o: ['N(0,1)', 't(15)', 't(14)', 'χ²(14)'], a: 2, w: 'n − 1 = 14 degrees of freedom, because S uses up one df for the mean. N(0, 1) would need σ known.'},
    {q: 'If T ~ t(k), then T² follows', o: ['χ²(k)', 'F(1, k)', 'F(k, 1)', 't(k²)'], a: 1, w: 'T² = Z²/(V/k) = (Z²/1)/(V/k), a ratio of χ²(1)/1 to χ²(k)/k, which is F(1, k). Numerator df come first.'},
    {q: 'Which distribution is used to compare the variances of two populations?', o: ['t', 'F', 'Poisson', 'Normal'], a: 1, w: 'The ratio of two independent sample variances (each scaled χ²) follows F. t compares means.'},
    {q: 'Which of these is symmetric about 0?', o: ['χ²', 'F', 't', 'Exponential'], a: 2, w: 'Only t (and the normal) are symmetric about 0; χ², F and the exponential take only positive values and are right-skewed.'},
    {q: 'For a normal sample of size n, (n − 1)S²/σ² follows', o: ['χ²(n)', 'χ²(n − 1)', 't(n − 1)', 'F(n − 1, n)'], a: 1, w: 'One df is lost estimating μ by X̄, so χ²(n − 1). Using n is the classic df error.'},
    {q: 'The variance of t(6) is', o: ['1', '1.5', '6', '3'], a: 1, w: 'k/(k − 2) = 6/4 = 1.5: larger than the normal\'s 1 because of the heavier tails.'},
    {q: 'The mean of F(4, 12) is', o: ['1', '1.2', '3', '0.33'], a: 1, w: 'Mean = n/(n − 2) with n the denominator df: 12/10 = 1.2. It does not depend on the numerator df 4.'},
    {q: 'Given F₀.₀₅(10, 5) = 4.74, the lower point F₀.₉₅(5, 10) is', o: ['4.74', '0.211', '0.474', '2.37'], a: 1, w: 'F₁₋α(m, n) = 1/Fα(n, m) = 1/4.74 = 0.211. The df swap as well as the tail.'},
    {q: 'χ² with 2 degrees of freedom is the same as', o: ['the exponential with mean 2', 'the normal N(2, 4)', 'the uniform on (0, 2)', 't(2)'], a: 0, w: 'χ²(k) is Gamma(k/2, 1/2); with k = 2 that is Gamma(1, 1/2), the exponential with mean 2 and variance 4.'},
    {q: 'For a 95% two-sided t interval with 9 df, the table value used is', o: ['t₀.₀₅(9) = 1.833', 't₀.₀₂₅(9) = 2.262', 't₀.₀₂₅(10) = 2.228', 'z = 1.96'], a: 1, w: 'Two-sided 5% puts 0.025 in each tail, with n − 1 = 9 df. 1.833 is the one-sided value; 2.228 uses the wrong df.'},
    {q: 'If U ~ χ²(5) and V ~ χ²(7) are independent, U + V follows', o: ['χ²(12)', 'χ²(35)', 'F(5, 7)', 'χ²(2)'], a: 0, w: 'Chi-square is additive in df for independent variables: 5 + 7 = 12. F(5, 7) needs the scaled ratio, not the sum.'},
    {q: 'Approximately, χ²(72) is', o: ['N(72, 144)', 'N(72, 72)', 'N(0, 1)', 't(72)'], a: 0, w: 'For large k, χ²(k) ≈ N(k, 2k) = N(72, 144). The variance is 2k, not k.'}
  ],
  exam: [
    {q: 'Define the chi-square, Student\'s t and F distributions. State their important properties (shape, mean, variance) and their main uses in statistics.', m: 10, ans: String.raw`
<p><b>Chi-square.</b> $\chi^2=\sum_{i=1}^k Z_i^2$ with $Z_i$ independent $N(0,1)$; df $k$. Positive, right-skewed, mean $k$, variance $2k$, additive, approaches normal for large $k$. $(n-1)S^2/\sigma^2\sim\chi^2(n-1)$. Uses: inference on a variance, goodness of fit, independence of attributes.</p>
<p><b>t.</b> $T=Z/\sqrt{V/k}$, $Z\sim N(0,1)$ independent of $V\sim\chi^2(k)$. Symmetric about 0, heavier tails than normal, mean 0, variance $k/(k-2)$, tends to $N(0,1)$. $(\bar X-\mu)/(S/\sqrt n)\sim t(n-1)$. Uses: small-sample inference on means with unknown $\sigma$, comparing two means, regression coefficients.</p>
<p><b>F.</b> $F=(U/m)/(V/n)$ with independent $U\sim\chi^2(m)$, $V\sim\chi^2(n)$. Positive, right-skewed, mean $n/(n-2)$, $1/F\sim F(n,m)$, $t^2(k)=F(1,k)$. $S_1^2/S_2^2\sim F(n_1-1,n_2-1)$ under equal variances. Uses: comparing two variances, ANOVA.</p>
<p>Marking: about 3 marks per distribution (definition, properties, use) and 1 for a sketch of the shapes.</p>`},
    {q: 'A sample of 10 API response times gives mean 205 ms and standard deviation 12 ms. Another server gives a sample variance of 64 ms² from 13 observations. Compute the t statistic for testing μ = 200 ms, the chi-square statistic for testing σ = 10 ms, and the F statistic comparing the two variances, stating the degrees of freedom of each.', m: 8, ans: String.raw`
<p>$t=\dfrac{205-200}{12/\sqrt{10}}=\dfrac{5}{3.7947}\approx1.3176$, df $=9$.</p>
<p>$\chi^2=\dfrac{(n-1)s^2}{\sigma_0^2}=\dfrac{9(144)}{100}=12.96$, df $=9$.</p>
<p>$F=\dfrac{s_1^2}{s_2^2}=\dfrac{144}{64}=2.25$, df $=(9,12)$ (larger variance in the numerator).</p>`},
    {q: 'A population has standard deviation 15. A random sample of 25 is drawn. (a) Find the standard error of the mean. (b) Find P(|X̄ − μ| < 5), assuming normality. (c) If σ were unknown and estimated by S, which distribution would (X̄ − μ)/(S/5) follow?', m: 6, ans: String.raw`
<p>(a) $SE=15/\sqrt{25}=3$.</p>
<p>(b) $P\left(|Z|\lt\tfrac53\right)=2\Phi(1.6667)-1\approx2(0.9522)-1=0.9044$.</p>
<p>(c) Student's $t$ with $25-1=24$ degrees of freedom.</p>`},
    {q: String.raw`Show that if $T\sim t(k)$ then $T^2\sim F(1,k)$. Hence, given $t_{0.025}(10)=2.228$, find $F_{0.05}(1,10)$.`, m: 5, ans: String.raw`<ol>
<li>$T=\dfrac{Z}{\sqrt{V/k}}$ with $Z\sim N(0,1)$, $V\sim\chi^2(k)$ independent.</li>
<li>$T^2=\dfrac{Z^2/1}{V/k}$. $Z^2\sim\chi^2(1)$ and is independent of $V$, so $T^2$ is a ratio of two independent chi-squares each divided by its df: $T^2\sim F(1,k)$.</li>
<li>$P(T^2&gt;c^2)=P(|T|&gt;c)$. With $c=t_{0.025}(10)=2.228$, $P(|T|&gt;2.228)=0.05$.</li>
<li>So $F_{0.05}(1,10)=2.228^2=4.96$ (the table value is 4.96).</li></ol>`},
    {q: String.raw`A random sample of 10 is drawn from a normal population with variance $\sigma^2=25$. (a) Name the distribution of $9S^2/25$ and give its mean and variance. (b) Find $P(S^2&gt;40.79)$ given $\chi^2_{0.10}(9)=14.684$. (c) Find limits $a$, $b$ with $P(a&lt;S^2&lt;b)=0.95$, given $\chi^2_{0.975}(9)=2.700$ and $\chi^2_{0.025}(9)=19.023$.`, m: 10, ans: String.raw`<ol>
<li>(a) $\chi^2(9)$; mean 9, variance 18. So $E(S^2)=25$ (unbiased) and $\operatorname{var}(S^2)=\dfrac{25^2}{81}\times18=138.9$.</li>
<li>(b) $P(S^2&gt;40.79)=P\left(\chi^2(9)&gt;\dfrac{9(40.79)}{25}\right)=P(\chi^2(9)&gt;14.684)=0.10$.</li>
<li>(c) $P(2.700&lt;9S^2/25&lt;19.023)=0.95\Rightarrow a=\dfrac{25(2.700)}{9}=7.50$, $b=\dfrac{25(19.023)}{9}=52.84$.</li>
<li>Comment: the 95% range for $S^2$ (7.5 to 52.8) is wide around $\sigma^2=25$: variance estimates from small samples are very uncertain.</li></ol>`},
    {q: String.raw`State with reasons which sampling distribution (with its df) you would use in each case: (a) 12 battery lifetimes, normal population, $\sigma$ unknown, testing the mean; (b) comparing the variability of two compilers from samples of 9 and 16 build times; (c) testing whether 200 bug reports are spread evenly over 5 weekdays; (d) mean download size from 500 downloads, $\sigma$ unknown; (e) testing whether a machine's variance equals a target value, $n=20$.`, m: 5, ans: String.raw`<ol>
<li>(a) $t(11)$: small sample, $\sigma$ unknown, normal population.</li>
<li>(b) $F(8,15)$ (or $F(15,8)$ with the larger variance on top): ratio of two sample variances.</li>
<li>(c) $\chi^2(4)$: goodness of fit with $5-1=4$ df.</li>
<li>(d) Normal ($Z$): large sample, so the CLT applies and $S$ is a reliable estimate of $\sigma$ (a $t(499)$ is practically identical).</li>
<li>(e) $\chi^2(19)$: $(n-1)S^2/\sigma_0^2$.</li></ol>`},
    {q: String.raw`Write the mean and variance of $\chi^2(12)$, $t(12)$ and $F(6,12)$, and use the normal approximation to estimate $P(\chi^2(50)&gt;60)$.`, m: 6, ans: String.raw`<ol>
<li>$\chi^2(12)$: mean 12, variance 24.</li>
<li>$t(12)$: mean 0, variance $12/10=1.2$.</li>
<li>$F(6,12)$: mean $12/10=1.2$; variance $\dfrac{2(144)(16)}{6(100)(8)}=\dfrac{4608}{4800}=0.96$.</li>
<li>$\chi^2(50)\approx N(50,100)$: $P(\chi^2&gt;60)\approx P(Z&gt;1)=0.1587$ (exact 0.157).</li></ol>`}
  ]
});
