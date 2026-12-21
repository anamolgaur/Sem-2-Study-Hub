// BAMAT207 Probability and Statistics - Module 6: past papers and mock papers
COURSE.lessons.push({
  id: 'm6-1',
  mod: 6,
  title: 'How the CAT-1, CAT-2 and FAT papers are set',
  min: 25,
  hy: true,
  html: String.raw`<p class="lead">Before you solve any paper, learn how the BAMAT207 papers are built: what each test covers, which question types come back every time, and how marks are split. Everything here is read off the five real 2026-27 papers you uploaded.</p>
<h2>1. The three papers at a glance</h2>
<div class="cards"><div class="card2 blue"><b>CAT-1 (50 marks, 90 min)</b> Five 10-mark questions, all compulsory. Covers Module 1 (probability, Bayes, random variables, joint distributions) and the discrete half of Module 2 (binomial, Poisson, geometric). Course outcomes CO1 and CO2.</div><div class="card2 green"><b>CAT-2 (50 marks, 90 min)</b> Five 10-mark questions. In 2026-27 both slots set 2 questions on continuous distributions (normal, exponential, Weibull) and 3 on hypothesis testing (Module 3). CO2 and CO3. Slot F2 also allowed textbooks and handwritten notes.</div><div class="card2 purple"><b>FAT (100 marks, 3 hours)</b> Ten 10-mark questions, two of them with an internal (OR) choice. Every module appears: 2 questions each from Modules 1 to 5. CO1 to CO5.</div><div class="card2 teal"><b>Statistical tables</b> Permitted in every paper. Some questions still print the critical value (CAT-2 F1 Q4 gave a t value), so read the question before opening the table.</div></div>
<div class="tw"><table><tr><th class="l">Paper</th><th>Date</th><th>Questions</th><th>Modules seen</th><th>Notes</th></tr><tr><td class="l">CAT-1 F1+TF1</td><td>14 Aug 2026</td><td>5 x 10</td><td>M1, M2 (discrete)</td><td>official answer key uploaded</td></tr><tr><td class="l">CAT-1 G1+TG1</td><td>16 Aug 2026</td><td>5 x 10</td><td>M1, M2 (discrete)</td><td>Q5 split 5 + 5</td></tr><tr><td class="l">CAT-2 F1+TF1</td><td>3 Oct 2026</td><td>5 x 10</td><td>M2 (continuous), M3</td><td>gives $t_{0.025,18}$ in the question</td></tr><tr><td class="l">CAT-2 F2+TF2</td><td>3 Oct 2026</td><td>5 x 10</td><td>M2 (continuous), M3</td><td>official key uploaded; open book</td></tr><tr><td class="l">FAT F1+TF1</td><td>Nov 2026</td><td>10 x 10, 2 OR</td><td>M1 to M5</td><td>two questions per module</td></tr></table></div>
<h2>2. Topic-frequency table (built from the five real papers)</h2>
<p>Each green cell shows where the topic was asked and its marks. The last column counts papers: <span class="tag red">3 papers</span> <span class="tag amber">2 papers</span> <span class="tag blue">1 paper</span>. Highlighted rows came up in three of the five papers.</p>
<div class="tw"><table><tr><th class="l">Topic</th><th>Mod</th><th>CAT-1 F1</th><th>CAT-1 G1</th><th>CAT-2 F1</th><th>CAT-2 F2</th><th>FAT F1</th><th>Papers</th></tr><tr class="hl"><td class="l">Total probability and Bayes theorem</td><td>M1</td><td class="g">Q1 (10)</td><td class="g">Q1 (10)</td><td>-</td><td>-</td><td class="g">Q1 (10)</td><td class="r">3</td></tr><tr><td class="l">Discrete RV: pmf with a constant, CDF, conditional probability</td><td>M1</td><td class="g">Q2 (10)</td><td class="g">Q2 (10)</td><td>-</td><td>-</td><td>-</td><td class="y">2</td></tr><tr><td class="l">Joint continuous pdf: marginals, independence, covariance</td><td>M1</td><td class="g">Q3 (10)</td><td class="g">Q3 (10)</td><td>-</td><td>-</td><td>-</td><td class="y">2</td></tr><tr><td class="l">Joint discrete table: marginal and conditional probability</td><td>M1</td><td>-</td><td>-</td><td>-</td><td>-</td><td class="g">Q2 (10)</td><td class="b">1</td></tr><tr><td class="l">Binomial</td><td>M2</td><td class="g">Q4 (10)</td><td class="g">Q4 (10)</td><td>-</td><td>-</td><td>-</td><td class="y">2</td></tr><tr><td class="l">Poisson (rate rescaled to the interval)</td><td>M2</td><td class="g">Q5a (6)</td><td class="g">Q5a (5)</td><td>-</td><td>-</td><td>-</td><td class="y">2</td></tr><tr class="hl"><td class="l">Geometric</td><td>M2</td><td class="g">Q5b (4)</td><td class="g">Q5b (5)</td><td>-</td><td>-</td><td class="g">Q3 part</td><td class="r">3</td></tr><tr><td class="l">Negative binomial</td><td>M2</td><td>-</td><td>-</td><td>-</td><td>-</td><td class="g">Q3 (10)</td><td class="b">1</td></tr><tr><td class="l">Normal (forward and backward)</td><td>M2</td><td>-</td><td>-</td><td class="g">Q1 (10)</td><td class="g">Q1 (10)</td><td>-</td><td class="y">2</td></tr><tr><td class="l">Exponential</td><td>M2</td><td>-</td><td>-</td><td class="g">Q2 (10)</td><td>-</td><td>-</td><td class="b">1</td></tr><tr><td class="l">Weibull</td><td>M2</td><td>-</td><td>-</td><td>-</td><td class="g">Q2 (10)</td><td class="g">Q4 (10)</td><td class="y">2</td></tr><tr class="hl"><td class="l">z-test for two proportions</td><td>M3</td><td>-</td><td>-</td><td class="g">Q3 (10)</td><td class="g">Q3 (10)</td><td class="g">Q5 (10)</td><td class="r">3</td></tr><tr><td class="l">Confidence interval</td><td>M3</td><td>-</td><td>-</td><td>-</td><td class="g">Q3 part</td><td>-</td><td class="b">1</td></tr><tr><td class="l">t-test, two independent samples</td><td>M3</td><td>-</td><td>-</td><td class="g">Q4 (10)</td><td>-</td><td>-</td><td class="b">1</td></tr><tr><td class="l">Paired t-test</td><td>M3</td><td>-</td><td>-</td><td>-</td><td class="g">Q4 (10)</td><td>-</td><td class="b">1</td></tr><tr><td class="l">F-test for two variances</td><td>M3</td><td>-</td><td>-</td><td>-</td><td>-</td><td class="g">Q6a (OR)</td><td class="b">1</td></tr><tr class="hl"><td class="l">Chi-square test of independence</td><td>M3</td><td>-</td><td>-</td><td class="g">Q5 (10)</td><td class="g">Q5 (10)</td><td class="g">Q6b (OR)</td><td class="r">3</td></tr><tr><td class="l">Spearman rank correlation</td><td>M4</td><td>-</td><td>-</td><td>-</td><td>-</td><td class="g">Q7 (10)</td><td class="b">1</td></tr><tr><td class="l">Regression lines and Pearson r</td><td>M4</td><td>-</td><td>-</td><td>-</td><td>-</td><td class="g">Q8 (10)</td><td class="b">1</td></tr><tr><td class="l">One-way ANOVA, CRD</td><td>M5</td><td>-</td><td>-</td><td>-</td><td>-</td><td class="g">Q9 (10)</td><td class="b">1</td></tr><tr><td class="l">Two-way ANOVA, RBD</td><td>M5</td><td>-</td><td>-</td><td>-</td><td>-</td><td class="g">Q10 (10)</td><td class="b">1</td></tr></table></div>
<svg class="fig" viewBox="0 0 480 210" role="img" aria-label="Marks per module across the five supplied papers (300 marks in all): Module 1 80, Module 2 100, Module 3 80, Module 4 20, Module 5 20.">
<text x="240" y="16" text-anchor="middle" font-size="12" class="t-mute">Marks per module across the 5 supplied papers (300 marks)</text>
<text x="168" y="47" text-anchor="end" font-size="12" fill="currentColor">M1 Probability, RVs</text>
<rect x="176" y="31" width="200" height="24" rx="4" class="s-blue f-blue" stroke-width="1.5"/>
<text x="382" y="48" font-size="12" class="t-blue">80 (27%)</text>
<text x="168" y="81" text-anchor="end" font-size="12" fill="currentColor">M2 Distributions</text>
<rect x="176" y="65" width="250" height="24" rx="4" class="s-green f-green" stroke-width="1.5"/>
<text x="432" y="82" font-size="12" class="t-green">100 (33%)</text>
<text x="168" y="115" text-anchor="end" font-size="12" fill="currentColor">M3 Hypothesis tests</text>
<rect x="176" y="99" width="200" height="24" rx="4" class="s-purple f-purple" stroke-width="1.5"/>
<text x="382" y="116" font-size="12" class="t-purple">80 (27%)</text>
<text x="168" y="149" text-anchor="end" font-size="12" fill="currentColor">M4 Correlation, regression</text>
<rect x="176" y="133" width="50" height="24" rx="4" class="s-amber f-amber" stroke-width="1.5"/>
<text x="232" y="150" font-size="12" class="t-amber">20 (7%)</text>
<text x="168" y="183" text-anchor="end" font-size="12" fill="currentColor">M5 ANOVA</text>
<rect x="176" y="167" width="50" height="24" rx="4" class="s-red f-red" stroke-width="1.5"/>
<text x="232" y="184" font-size="12" class="t-red">20 (7%)</text>
</svg>
<div class="box tip"><p class="t">Reading the table</p><ul><li>Module 2 is the single biggest block (100 of 300 marks): it is in <b>every</b> paper, discrete in CAT-1 and continuous in CAT-2 and FAT.</li><li>Three templates appeared in three papers each: <b>Bayes</b>, <b>two-proportion z-test</b> and <b>chi-square independence</b>. Expect at least one of them in any paper.</li><li>Modules 4 and 5 have so far been asked only in the FAT, two 10-mark questions each: Spearman, regression lines, CRD and RBD. Each of those is a sure 10 marks if you practise the layout.</li><li>Never asked yet in these papers but in the syllabus: gamma, uniform, CLT, single-mean t and z tests, chi-square goodness of fit, Type I/II errors, multiple and partial correlation, multiple regression, Latin square. The mock papers in this module cover them.</li></ul>
</div>
<div class="box note"><p class="t">Course outcome map</p><div class="tw"><table><tr><th class="l">CO</th><th>What it covers</th><th>Where it is tested</th></tr><tr><td class="l">CO1</td><td>axioms, conditional probability, Bayes</td><td>CAT-1, FAT Q1-Q2</td></tr><tr><td class="l">CO2</td><td>random variables and distributions</td><td>CAT-1, CAT-2, FAT Q3-Q4</td></tr><tr><td class="l">CO3</td><td>hypothesis tests, CIs</td><td>CAT-2, FAT Q5-Q6</td></tr><tr><td class="l">CO4</td><td>correlation and regression</td><td>FAT Q7-Q8</td></tr><tr><td class="l">CO5</td><td>ANOVA and design of experiments</td><td>FAT Q9-Q10</td></tr></table></div>
</div>
<h2>3. Pick the test in ten seconds</h2>
<p>Half of CAT-2 and a third of the FAT is hypothesis testing. The first mark is lost when the wrong test is picked, so decide from <i>what is being compared</i>:</p>
<svg class="fig" viewBox="0 0 520 300" role="img" aria-label="Flowchart: choose the test from what is compared. Two proportions: z-test. Two means: z for large samples, t for small, paired t for before-after. Two variances: F-test. Contingency table: chi-square independence. Observed versus expected: chi-square goodness of fit. Three or more means: ANOVA.">
<rect x="6" y="128" width="112" height="44" rx="8" class="s-acc f-acc" stroke-width="2"/>
<text x="62" y="146" text-anchor="middle" font-size="12" class="t-acc">What is being</text>
<text x="62" y="162" text-anchor="middle" font-size="12" class="t-acc">compared?</text>
<line x1="118" y1="150" x2="148" y2="28" stroke="currentColor" stroke-width="1.2"/>
<rect x="148" y="10" width="140" height="36" rx="6" class="s-blue f-blue" stroke-width="1.6"/>
<text x="218" y="32" text-anchor="middle" font-size="12" class="t-blue">Two proportions</text>
<line x1="288" y1="28" x2="306" y2="28" stroke="currentColor" stroke-width="1.2"/>
<rect x="306" y="10" width="208" height="36" rx="6" class="s-blue" fill="none" stroke-width="1.6"/>
<text x="410" y="25" text-anchor="middle" font-size="11" fill="currentColor">z-test for p1 - p2</text>
<text x="410" y="39" text-anchor="middle" font-size="11" class="t-mute">(add a CI if asked)</text>
<line x1="118" y1="150" x2="148" y2="76" stroke="currentColor" stroke-width="1.2"/>
<rect x="148" y="58" width="140" height="36" rx="6" class="s-green f-green" stroke-width="1.6"/>
<text x="218" y="80" text-anchor="middle" font-size="12" class="t-green">Two means</text>
<line x1="288" y1="76" x2="306" y2="76" stroke="currentColor" stroke-width="1.2"/>
<rect x="306" y="58" width="208" height="36" rx="6" class="s-green" fill="none" stroke-width="1.6"/>
<text x="410" y="73" text-anchor="middle" font-size="11" fill="currentColor">large n or sigma known: z</text>
<text x="410" y="87" text-anchor="middle" font-size="11" class="t-mute">small n: t; before/after: paired t</text>
<line x1="118" y1="150" x2="148" y2="124" stroke="currentColor" stroke-width="1.2"/>
<rect x="148" y="106" width="140" height="36" rx="6" class="s-purple f-purple" stroke-width="1.6"/>
<text x="218" y="128" text-anchor="middle" font-size="12" class="t-purple">Two variances</text>
<line x1="288" y1="124" x2="306" y2="124" stroke="currentColor" stroke-width="1.2"/>
<rect x="306" y="106" width="208" height="36" rx="6" class="s-purple" fill="none" stroke-width="1.6"/>
<text x="410" y="121" text-anchor="middle" font-size="11" fill="currentColor">F = larger s^2 / smaller s^2</text>
<text x="410" y="135" text-anchor="middle" font-size="11" class="t-mute">df (n1 - 1, n2 - 1)</text>
<line x1="118" y1="150" x2="148" y2="172" stroke="currentColor" stroke-width="1.2"/>
<rect x="148" y="154" width="140" height="36" rx="6" class="s-amber f-amber" stroke-width="1.6"/>
<text x="218" y="176" text-anchor="middle" font-size="12" class="t-amber">Counts in a 2-way table</text>
<line x1="288" y1="172" x2="306" y2="172" stroke="currentColor" stroke-width="1.2"/>
<rect x="306" y="154" width="208" height="36" rx="6" class="s-amber" fill="none" stroke-width="1.6"/>
<text x="410" y="169" text-anchor="middle" font-size="11" fill="currentColor">chi-square independence</text>
<text x="410" y="183" text-anchor="middle" font-size="11" class="t-mute">df = (r - 1)(c - 1)</text>
<line x1="118" y1="150" x2="148" y2="220" stroke="currentColor" stroke-width="1.2"/>
<rect x="148" y="202" width="140" height="36" rx="6" class="s-teal f-teal" stroke-width="1.6"/>
<text x="218" y="224" text-anchor="middle" font-size="12" class="t-teal">Counts vs a model</text>
<line x1="288" y1="220" x2="306" y2="220" stroke="currentColor" stroke-width="1.2"/>
<rect x="306" y="202" width="208" height="36" rx="6" class="s-teal" fill="none" stroke-width="1.6"/>
<text x="410" y="217" text-anchor="middle" font-size="11" fill="currentColor">chi-square goodness of fit</text>
<text x="410" y="231" text-anchor="middle" font-size="11" class="t-mute">df = k - 1 - (parameters)</text>
<line x1="118" y1="150" x2="148" y2="268" stroke="currentColor" stroke-width="1.2"/>
<rect x="148" y="250" width="140" height="36" rx="6" class="s-red f-red" stroke-width="1.6"/>
<text x="218" y="272" text-anchor="middle" font-size="12" class="t-red">3 or more means</text>
<line x1="288" y1="268" x2="306" y2="268" stroke="currentColor" stroke-width="1.2"/>
<rect x="306" y="250" width="208" height="36" rx="6" class="s-red" fill="none" stroke-width="1.6"/>
<text x="410" y="265" text-anchor="middle" font-size="11" fill="currentColor">ANOVA: CRD / RBD / LSD</text>
<text x="410" y="279" text-anchor="middle" font-size="11" class="t-mute">F = MS(factor) / MSE</text>
</svg>
<div class="box formula"><p class="t">The 5-step layout every test answer uses</p><ol><li>$H_0$ and $H_1$ in symbols, and whether the test is one-tailed or two-tailed (decided by $H_1$).</li><li>Level of significance $\alpha$ and the test statistic formula.</li><li>Compute the statistic (show every intermediate number).</li><li>Degrees of freedom, table value, and the decision: reject $H_0$ if the statistic falls in the critical region.</li><li>Conclusion in words that answer the question ("the optimisation reduced the mean time").</li></ol>
</div>
<h2>4. How marks are split (from the official keys)</h2>
<p>Two official answer keys were uploaded (CAT-1 F1 and CAT-2 F2). Their splits show what the examiner rewards:</p>
<div class="tw"><table><tr><th class="l">Question type</th><th>Typical split (10 marks)</th><th>What earns the marks</th></tr><tr><td class="l">Bayes (CAT-1 F1 Q1)</td><td>2 + 3 + 5</td><td>list the given probabilities (2), total probability (3), Bayes ratio (5)</td></tr><tr><td class="l">pmf with unknown $m$ (CAT-1 F1 Q2)</td><td>2 + 3 + 3 + 2</td><td>sum to 1 and reject the negative root, a probability, the full CDF, one more probability</td></tr><tr><td class="l">Joint pdf (CAT-1 F1 Q3)</td><td>4 + 1 + 2 + 3</td><td>both marginals (4), independence check (1), conditional mean (2), covariance (3)</td></tr><tr><td class="l">Binomial (CAT-1 F1 Q4)</td><td>2 + 2 + 3 + 1 + 2</td><td>naming $X\sim B(n,p)$ with the pmf earns 2 before any arithmetic</td></tr><tr><td class="l">Normal (CAT-2 F2 Q1)</td><td>2 + 2 + 3 + 3</td><td>z-scores and table values; the "comment" part is worth 3</td></tr><tr><td class="l">Any hypothesis test (CAT-2 F2 Q3 to Q5)</td><td>1-2 + 2-3 + 2-3 + 1 + 2</td><td>hypotheses, working, statistic, decision, conclusion in words</td></tr></table></div>
<div class="box warn"><p class="t">Common mistake</p><p>Stopping at "reject $H_0$". In the CAT-2 F2 key the sentence of conclusion is a separate 2 marks. Always end with a sentence in the language of the question.</p></div>
<div class="box danger"><p class="t">Paper and key slips found while solving</p><ul><li>CAT-1 F1 Q4(ii) prints "Almost 3"; the key reads it as <b>at most</b> 3.</li><li>CAT-1 F1 key, Q5(b): the geometric pmf is written as $(5/11)^x(6/11)$, but with $X$ = call number it must be $(5/11)^{x-1}(6/11)$. The final answer $750/14641$ is still right because the key substitutes the exponent 3.</li><li>CAT-2 F1 Q4 gives $t_{0.025,18}=2.16$. The table value for 18 df is <b>2.101</b> (2.16 is the 13-df value). The decision does not change here.</li><li>CAT-2 F1 Q3: as printed, the first factory has 3% defectives and the second 20%, so the first is clearly <i>not</i> inferior. Solve exactly what is printed and say so.</li></ul>
</div>
<h2>5. Time plan</h2>
<div class="cards"><div class="card2 blue"><b>CAT (90 min)</b> 5 questions, about 16 min each, leaving 10 min to check. Do the question you are surest of first.</div><div class="card2 purple"><b>FAT (180 min)</b> 10 questions, about 16 min each, 20 min spare. Choose each (OR) in under a minute: pick the one whose formula you can write immediately.</div><div class="card2 amber"><b>Long tables</b> Chi-square, ANOVA and regression questions take longest. Lay out the working table first; half the marks are in it.</div></div>
<h2>6. Critical values you will use again and again</h2>
<p>These match the printed statistical tables. They were recomputed numerically from the t, chi-square and F distribution functions, so you can trust the third decimal.</p>
<div class="tw"><table><tr><th class="l">Distribution</th><th>Value</th><th>Used in</th></tr><tr><td class="l">$z$, 5% two-tailed</td><td>1.96</td><td>two-proportion tests, CIs</td></tr><tr><td class="l">$z$, 5% one-tailed</td><td>1.645</td><td>"significant decrease / increase"</td></tr><tr><td class="l">$z$, 1% two-tailed / one-tailed</td><td>2.576 / 2.326</td><td></td></tr><tr><td class="l">$t$, 9 df, 5% one / two-tailed</td><td>1.833 / 2.262</td><td>paired t with 10 pairs</td></tr><tr><td class="l">$t$, 18 df, 5% two-tailed</td><td>2.101</td><td>two groups of 10</td></tr><tr><td class="l">$\chi^2$, 5%: 1, 2, 4 df</td><td>3.841, 5.991, 9.488</td><td>2x2, 2x3, 3x3 tables</td></tr><tr><td class="l">$\chi^2$, 1%: 4 df</td><td>13.277</td><td>CAT-2 F2 Q5</td></tr><tr><td class="l">$F_{0.05}(7,6)$</td><td>4.21</td><td>FAT Q6a</td></tr><tr><td class="l">$F_{0.05}(2,7)$ / $F_{0.05}(7,2)$</td><td>4.74 / 19.35</td><td>FAT Q9 (CRD)</td></tr><tr><td class="l">$F_{0.05}(2,6)$ / $F_{0.05}(3,6)$</td><td>5.14 / 4.76</td><td>FAT Q10 (RBD)</td></tr></table></div>
<div class="tool"><p class="tt">Critical value and p-value finder <span>z, t, chi-square, F: works like the printed tables</span></p>
<div class="row"><label>Distribution <select data-x="d"><option value="z">z (normal)</option><option value="t">t</option><option value="chi">chi-square</option><option value="F">F</option></select></label>
<label>alpha <input data-x="a" type="number" step="0.005" value="0.05" style="width:5em"></label>
<label>tails <select data-x="tl"><option value="1">one (right)</option><option value="2">two</option></select></label></div>
<div class="row"><label>df1 <input data-x="v1" type="number" value="9" style="width:4.5em"></label><label>df2 (F only) <input data-x="v2" type="number" value="6" style="width:4.5em"></label>
<label>your statistic <input data-x="s" type="number" step="any" value="12.83" style="width:6em"></label>
<button class="btn p" data-x="go">Find</button></div>
<div class="out" data-x="o">Press Find.</div></div>
<div class="box tip"><p class="t">Exam tip</p><p>For chi-square and F tests the critical region is always the right tail, even when $H_1$ says "differ". For F, put the larger variance on top and use $\alpha$ (most VIT keys) rather than $\alpha/2$.</p></div>
<h2>Quick revision</h2>
<div class="flips"><div class="flip"><div class="fr">CAT-1 covers</div><div class="bk">Module 1 and discrete distributions (binomial, Poisson, geometric)</div></div><div class="flip"><div class="fr">CAT-2 covers (2026-27)</div><div class="bk">continuous distributions (normal, exponential, Weibull) and hypothesis tests</div></div><div class="flip"><div class="fr">FAT pattern</div><div class="bk">10 x 10 marks, two per module, two (OR) choices</div></div><div class="flip"><div class="fr">Most repeated templates</div><div class="bk">Bayes, two-proportion z-test, chi-square independence (3 papers each)</div></div><div class="flip"><div class="fr">$z$ for 5% two-tailed / one-tailed</div><div class="bk">1.96 / 1.645</div></div><div class="flip"><div class="fr">$\chi^2_{0.05}$ for 1, 2, 4 df</div><div class="bk">3.841, 5.991, 9.488</div></div><div class="flip"><div class="fr">$t_{0.05}$ one-tailed, 9 df</div><div class="bk">1.833</div></div><div class="flip"><div class="fr">df for an r x c table</div><div class="bk">$(r-1)(c-1)$</div></div><div class="flip"><div class="fr">Last 2 marks of any test</div><div class="bk">a conclusion in words</div></div><div class="flip"><div class="fr">Paired or independent?</div><div class="bk">same units measured twice = paired</div></div></div>
`,
  quiz: [
    {q: String.raw`How many marks and how much time does a BAMAT207 CAT carry?`, o: [String.raw`50 marks, 60 minutes`, String.raw`100 marks, 90 minutes`, String.raw`60 marks, 2 hours`, String.raw`50 marks, 90 minutes`], a: 3, w: String.raw`Both CAT-1 and CAT-2 papers state Maximum Marks 50 and 90 minutes.`},
    {q: String.raw`How is the 2026-27 FAT F1 paper structured?`, o: [String.raw`5 questions of 20 marks`, String.raw`15 short and 5 long questions`, String.raw`10 questions of 10 marks, two with an (OR) choice`, String.raw`8 questions of 12.5 marks`], a: 2, w: String.raw`Part A has ten 10-mark questions; Q1 and Q6 each offer (a) OR (b).`},
    {q: String.raw`Which topic did NOT appear in either 2026-27 CAT-2 paper?`, o: [String.raw`Normal distribution`, String.raw`Correlation and regression`, String.raw`Chi-square independence`, String.raw`Two-proportion z-test`], a: 1, w: String.raw`Both CAT-2 slots stopped at Module 3; correlation and regression appeared only in the FAT (Q7, Q8).`},
    {q: String.raw`Which three templates appeared in three of the five papers?`, o: [String.raw`Bayes, two-proportion z-test, chi-square independence`, String.raw`Binomial, Poisson, normal`, String.raw`Weibull, F-test, RBD`, String.raw`Spearman, regression, CRD`], a: 0, w: String.raw`Bayes: CAT-1 F1, G1, FAT. Two proportions: CAT-2 F1, F2, FAT. Chi-square independence: CAT-2 F1, F2, FAT.`},
    {q: String.raw`In the CAT-2 F2 official key, how many marks does the final sentence of conclusion carry in Q4 and Q5?`, o: [String.raw`0`, String.raw`1`, String.raw`5`, String.raw`2`], a: 3, w: String.raw`Part (e) of Q4 and Q5 is a separate 2 marks for the conclusion in words.`},
    {q: String.raw`The two-tailed 5% critical value of $z$ is`, o: [String.raw`1.645`, String.raw`2.326`, String.raw`1.96`, String.raw`2.576`], a: 2, w: String.raw`$P(|Z|>1.96)=0.05$. 1.645 is the one-tailed 5% value.`},
    {q: String.raw`CAT-2 F1 Q4 prints $t_{0.025,18}=2.16$. The correct table value is`, o: [String.raw`2.160`, String.raw`2.101`, String.raw`1.734`, String.raw`2.262`], a: 1, w: String.raw`For 18 df, $t_{0.025}=2.101$; 2.160 belongs to 13 df. The conclusion of that question is the same either way.`},
    {q: String.raw`Degrees of freedom for a chi-square test of independence on a $3\times 3$ table:`, o: [String.raw`4`, String.raw`9`, String.raw`8`, String.raw`6`], a: 0, w: String.raw`$(r-1)(c-1)=2\times2=4$.`},
    {q: String.raw`A question says "test whether the optimisation has significantly reduced the mean time". The test is`, o: [String.raw`two-tailed`, String.raw`not a hypothesis test`, String.raw`always a chi-square test`, String.raw`one-tailed`], a: 3, w: String.raw`"Reduced" fixes a direction, so $H_1:\mu_d>0$ (one-tailed).`},
    {q: String.raw`Ten programs are timed before and after an optimisation. The right test is`, o: [String.raw`two-sample t-test with pooled variance`, String.raw`F-test`, String.raw`paired t-test`, String.raw`chi-square test`], a: 2, w: String.raw`The same units are measured twice, so the differences are analysed: paired t.`},
    {q: String.raw`Which module carried the most marks across the five papers?`, o: [String.raw`Module 1`, String.raw`Module 2 (distributions)`, String.raw`Module 3`, String.raw`Module 5`], a: 1, w: String.raw`Module 2: 20 marks in each of the five papers, 100 of 300.`},
    {q: String.raw`For an F-test of two variances, the usual VIT practice is`, o: [String.raw`larger sample variance in the numerator, right tail`, String.raw`smaller variance on top, left tail`, String.raw`always use alpha/2 in both tails`, String.raw`use the z table`], a: 0, w: String.raw`Putting the larger variance on top makes F at least 1, so only the right-tail table value is needed.`},
    {q: String.raw`$\chi^2_{0.05}$ with 2 degrees of freedom is`, o: [String.raw`3.841`, String.raw`9.210`, String.raw`7.815`, String.raw`5.991`], a: 3, w: String.raw`5.991 (2 df, 5%). 9.210 is the 1% value; 7.815 is 3 df.`},
    {q: String.raw`Which of these has not yet been asked in the supplied papers?`, o: [String.raw`Randomized block design`, String.raw`Weibull distribution`, String.raw`Latin square design (LSD)`, String.raw`Spearman rank correlation`], a: 2, w: String.raw`RBD (FAT Q10), Weibull (CAT-2 F2, FAT Q4) and Spearman (FAT Q7) were asked; LSD was not. It is in the syllabus, so the mock FAT includes it.`},
  ],
  exam: [
    {q: String.raw`Explain, with one example each, how you decide between (i) a paired t-test and a two-sample t-test, and (ii) a one-tailed and a two-tailed test. (4 marks)`, m: 4, ans: String.raw`<p><b>(i) Paired vs two-sample (2 marks).</b> If the same units are measured twice (before and after, two methods on the same machines), the two readings are dependent: take differences $d_i$ and use the paired test $t=\bar d/(s_d/\sqrt n)$ with $n-1$ df (CAT-2 F2 Q4, 10 test runs before and after optimisation). If the two samples are separate units (two groups of children, CAT-2 F1 Q4), use the pooled two-sample test with $n_1+n_2-2$ df.</p><p><b>(ii) Tails (2 marks).</b> The alternative hypothesis decides. "Is there a difference?" gives $H_1:\mu_1\ne\mu_2$, two-tailed (critical $z=1.96$ at 5%). "Has it reduced / is it inferior?" gives a direction, $H_1:\mu_1&gt;\mu_2$, one-tailed (critical $z=1.645$).</p>`},
    {q: String.raw`State the five steps of a test of significance and indicate which carry marks in a typical 10-mark CAT-2 question. (5 marks)`, m: 5, ans: String.raw`<ol><li>Null and alternative hypotheses in symbols (1-2 marks).</li><li>Level of significance and the statistic to be used (part of the working marks).</li><li>Computation of the statistic with intermediate values (2-3 marks, plus 2-3 for supporting quantities such as pooled proportion, expected frequencies or $\bar d$, $s_d$).</li><li>Degrees of freedom, table value and decision: reject or do not reject $H_0$ (1 mark).</li><li>Conclusion in the words of the problem (2 marks in the CAT-2 F2 key).</li></ol>
`},
    {q: String.raw`For each situation name the test and the degrees of freedom (if any): (a) 800 of 1000 consumers before a tax and 800 of 1200 after; (b) two machines, defective / non-defective counts; (c) variances of samples of size 8 and 7; (d) yields of 3 treatments on 10 plots placed at random. (8 marks)`, m: 8, ans: String.raw`<div class="tw"><table><tr><th class="l">Case</th><th>Test</th><th>df / critical value at 5%</th></tr><tr><td class="l">(a)</td><td>z-test for two proportions (one-tailed: decrease)</td><td>no df; $z_{0.05}=1.645$</td></tr><tr><td class="l">(b)</td><td>chi-square independence on a 2x2 table</td><td>1 df; 3.841</td></tr><tr><td class="l">(c)</td><td>F-test, larger variance on top</td><td>(7, 6) df; 4.21 if sample 1 has the larger variance</td></tr><tr><td class="l">(d)</td><td>one-way ANOVA, CRD</td><td>treatments 2, error 7; $F_{0.05}(2,7)=4.74$</td></tr></table></div>
<p>2 marks each: test (1), df and table value (1). These are FAT Q5, CAT-2 F1 Q5, FAT Q6a and FAT Q9.</p>`},
    {q: String.raw`Using the five 2026-27 papers, list the topics that appeared in at least three papers and explain why they are high-yield. (4 marks)`, m: 4, ans: String.raw`<p>Bayes theorem with total probability (CAT-1 F1 Q1, CAT-1 G1 Q1, FAT Q1), the z-test for two proportions (CAT-2 F1 Q3, CAT-2 F2 Q3, FAT Q5) and the chi-square test of independence (CAT-2 F1 Q5, CAT-2 F2 Q5, FAT Q6b). (2 marks)</p><p>They are high-yield because they follow a fixed layout with no calculus, so every step earns method marks, and they map directly onto the course outcomes CO1 and CO3 that every paper must test. (2 marks)</p>`},
    {q: String.raw`Give the 5% critical values you would use for: (a) $\chi^2$ with 4 df, (b) two-tailed $t$ with 18 df, (c) one-tailed $t$ with 9 df, (d) $F$ with (2, 6) df. (4 marks)`, m: 4, ans: String.raw`<p>(a) 9.488 &nbsp; (b) 2.101 &nbsp; (c) 1.833 &nbsp; (d) 5.14. One mark each. All four were recomputed numerically and agree with the printed tables.</p>`},
  ],
  init: function (root) {
  var S=(function(){function lg(x){var c=[76.18009172947146,-86.50532032941677,24.01409824083091,-1.231739572450155,0.1208650973866179e-2,-0.5395239384953e-5],y=x,t=x+5.5;t-=(x+0.5)*Math.log(t);var s=1.000000000190015;for(var j=0;j<6;j++){y+=1;s+=c[j]/y;}return -t+Math.log(2.5066282746310005*s/x);}
function erf(x){var t=1/(1+0.5*Math.abs(x)),y=1-t*Math.exp(-x*x-1.26551223+t*(1.00002368+t*(0.37409196+t*(0.09678418+t*(-0.18628806+t*(0.27886807+t*(-1.13520398+t*(1.48851587+t*(-0.82215223+t*0.17087277)))))))));return x>=0?y:-y;}
function nc(z){return 0.5*(1+erf(z/Math.SQRT2));}
function cf(a,b,x){var c=1,d=1-(a+b)*x/(a+1);if(Math.abs(d)<1e-300)d=1e-300;d=1/d;var h=d;for(var m=1;m<300;m++){var m2=2*m,aa=m*(b-m)*x/((a-1+m2)*(a+m2));d=1+aa*d;if(Math.abs(d)<1e-300)d=1e-300;c=1+aa/c;if(Math.abs(c)<1e-300)c=1e-300;d=1/d;h*=d*c;aa=-(a+m)*(a+b+m)*x/((a+m2)*(a+1+m2));d=1+aa*d;if(Math.abs(d)<1e-300)d=1e-300;c=1+aa/c;if(Math.abs(c)<1e-300)c=1e-300;d=1/d;var de=d*c;h*=de;if(Math.abs(de-1)<3e-14)break;}return h;}
function ib(a,b,x){if(x<=0)return 0;if(x>=1)return 1;var bt=Math.exp(lg(a+b)-lg(a)-lg(b)+a*Math.log(x)+b*Math.log(1-x));return x<(a+1)/(a+b+2)?bt*cf(a,b,x)/a:1-bt*cf(b,a,1-x)/b;}
function gp(a,x){if(x<=0)return 0;var i,s,d,ap;if(x<a+1){s=1/a;d=s;ap=a;for(i=0;i<1000;i++){ap+=1;d*=x/ap;s+=d;if(Math.abs(d)<Math.abs(s)*1e-15)break;}return s*Math.exp(-x+a*Math.log(x)-lg(a));}var b=x+1-a,c=1e300,dd=1/b,h=dd;for(i=1;i<1000;i++){var an=-i*(i-a);b+=2;dd=an*dd+b;if(Math.abs(dd)<1e-300)dd=1e-300;c=b+an/c;if(Math.abs(c)<1e-300)c=1e-300;dd=1/dd;var de=dd*c;h*=de;if(Math.abs(de-1)<1e-15)break;}return 1-Math.exp(-x+a*Math.log(x)-lg(a))*h;}
function cdf(k,x,v1,v2){if(k==='z')return nc(x);if(k==='t'){var p=0.5*ib(v1/2,0.5,v1/(v1+x*x));return x>0?1-p:p;}if(k==='chi')return gp(v1/2,x/2);return x<=0?0:ib(v1/2,v2/2,v1*x/(v1*x+v2));}
function inv(k,p,v1,v2){var lo=k==='z'||k==='t'?-60:0,hi=k==='z'?10:(k==='t'?60:2000);for(var i=0;i<200;i++){var m=(lo+hi)/2;if(cdf(k,m,v1,v2)<p)lo=m;else hi=m;}return (lo+hi)/2;}
return {cdf:cdf,inv:inv,nc:nc};})();
  var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
  q('go').addEventListener('click', function () {
    var d = q('d').value, a = parseFloat(q('a').value), tl = parseInt(q('tl').value, 10);
    var v1 = parseInt(q('v1').value, 10), v2 = parseInt(q('v2').value, 10), s = parseFloat(q('s').value), o = q('o');
    if (!(a > 0 && a < 0.5)) { o.textContent = 'alpha must be between 0 and 0.5'; return; }
    if ((d === 't' || d === 'chi' || d === 'F') && !(v1 >= 1)) { o.textContent = 'df1 must be at least 1'; return; }
    if (d === 'F' && !(v2 >= 1)) { o.textContent = 'df2 must be at least 1'; return; }
    var twoOK = (d === 'z' || d === 't');
    var p2 = (tl === 2 && twoOK) ? a / 2 : a;
    var c = S.inv(d, 1 - p2, v1, v2);
    var txt = 'Critical value: ' + (tl === 2 && twoOK ? '+/- ' : '') + c.toFixed(4);
    if (tl === 2 && !twoOK) txt += ' (chi-square and F tests use the right tail only)';
    if (!isNaN(s)) {
      var up = 1 - S.cdf(d, (twoOK && tl === 2) ? Math.abs(s) : s, v1, v2);
      var pv = (twoOK && tl === 2) ? 2 * up : up;
      txt += ' | p-value for ' + s + ': ' + (pv < 1e-10 ? '(pv < 1e-4 ? pv.toExponential(2) : pv.toFixed(4))lt; 1e-10' : (pv < 1e-4 ? pv.toExponential(2) : pv.toFixed(4))) + (pv < a ? ' -> reject H0' : ' -> do not reject H0');
    }
    o.textContent = txt;
  });
}
});
COURSE.lessons.push({
  id: 'm6-2',
  mod: 6,
  title: 'Real CAT-1 questions solved (F1 and G1, 2026-27)',
  min: 45,
  hy: true,
  html: String.raw`<p class="lead">All ten real CAT-1 questions of 2026-27 (slots F1 and G1), solved in full and checked numerically. Together they cover every CAT-1 template: Bayes, a pmf with an unknown constant, a joint pdf, binomial, Poisson and geometric.</p>
<div class="tw"><table><tr><th class="l">Template</th><th>CAT-1 F1</th><th>CAT-1 G1</th><th>Key formula</th></tr><tr><td class="l">Total probability + Bayes</td><td>Q1 doctor late</td><td>Q1 defective lots</td><td>$P(A_i\mid B)=\dfrac{P(A_i)P(B\mid A_i)}{\sum_j P(A_j)P(B\mid A_j)}$</td></tr><tr><td class="l">pmf with a constant</td><td>Q2 ($m$, quadratic)</td><td>Q2 ($a$, linear)</td><td>$\sum p(x)=1$, $F(x)=P(X\le x)$</td></tr><tr><td class="l">Joint continuous pdf</td><td>Q3 exponential product</td><td>Q3 $\frac23(x+2y)$</td><td>$f_X=\int f\,dy$, $\text{Cov}=E(XY)-E(X)E(Y)$</td></tr><tr><td class="l">Binomial</td><td>Q4 bulbs</td><td>Q4 pipework</td><td>$\binom nx p^x q^{n-x}$, mean $np$</td></tr><tr><td class="l">Poisson</td><td>Q5a items in 3 h</td><td>Q5a field mice</td><td>$e^{-\lambda}\lambda^x/x!$, $\lambda$ scaled to the interval</td></tr><tr><td class="l">Geometric</td><td>Q5b Gabriel</td><td>Q5b pilot test</td><td>$q^{x-1}p$, $P(X\le k)=1-q^k$</td></tr></table></div>
<h2>Part A: CAT-1 slot F1 (14 Aug 2026)</h2>
<div class="box exam"><p class="t">CAT-1 F1, Q1 (10 marks)</p><p>A doctor visits a patient. From past experience the probabilities that he comes by train, bus, scooter or other means are $\frac{3}{10},\frac15,\frac1{10},\frac25$. The probabilities that he is late are $\frac14,\frac13,\frac1{12}$ if he comes by train, bus or scooter; by other means he is never late. (a) Find the probability that he is late on a given day. (b) Given that he is late, find the probability that he came by train or bus.</p></div>
<div class="wex"><p class="lab">Model answer: CAT-1 F1 Q1</p>
<p class="sol">Solution</p>
<ol><li>Events: $T,B,S,O$ (mode of transport) partition the sample space; $L$ = late. Given $P(T)=\frac3{10},P(B)=\frac15,P(S)=\frac1{10},P(O)=\frac25$ and $P(L|T)=\frac14,P(L|B)=\frac13,P(L|S)=\frac1{12},P(L|O)=0$.</li><li>(a) Total probability: $P(L)=\frac3{10}\cdot\frac14+\frac15\cdot\frac13+\frac1{10}\cdot\frac1{12}+\frac25\cdot0=\frac{9}{120}+\frac{8}{120}+\frac{1}{120}=\frac{18}{120}=\frac{3}{20}=0.15$.</li><li>(b) $T$ and $B$ are mutually exclusive, so $P(T\cup B\mid L)=P(T|L)+P(B|L)=\dfrac{\frac{9}{120}+\frac{8}{120}}{\frac{18}{120}}=\dfrac{17}{18}$.</li></ol>
<p class="ans">Answer: (a) $P(L)=3/20=0.15$; (b) $P(T\cup B\mid L)=17/18\approx0.9444$.</p><p class="ans">Marking: 2 (given probabilities) + 3 (total probability) + 5 (Bayes), as in the official key.</p></div>
<svg class="fig" viewBox="0 0 470 248" role="img" aria-label="Probability tree: train 3/10 then late 1/4 gives 9/120; bus 1/5 then late 1/3 gives 8/120; scooter 1/10 then late 1/12 gives 1/120; other 2/5 never late. Total 18/120.">
<text x="235" y="15" text-anchor="middle" font-size="12" class="t-mute">Tree for CAT-1 F1 Q1: multiply along each branch, add the leaves</text>
<circle cx="22" cy="130" r="7" class="d-acc"/>
<text x="22" y="118" text-anchor="middle" font-size="11" class="t-acc">start</text>
<line x1="29" y1="130" x2="150" y2="44" class="s-blue" stroke-width="1.6"/>
<text x="85" y="82" text-anchor="middle" font-size="11" class="t-blue">3/10</text>
<rect x="150" y="31" width="86" height="26" rx="6" class="s-blue f-blue" stroke-width="1.5"/>
<text x="193" y="48" text-anchor="middle" font-size="11" class="t-blue">Train</text>
<line x1="236" y1="44" x2="300" y2="44" stroke="currentColor" stroke-width="1.2"/>
<text x="268" y="39" text-anchor="middle" font-size="11" fill="currentColor">1/4</text>
<text x="304" y="48" font-size="11" fill="currentColor">Late</text>
<text x="464" y="48" text-anchor="end" font-size="11" class="t-blue">3/40 = 9/120</text>
<line x1="29" y1="130" x2="150" y2="96" class="s-green" stroke-width="1.6"/>
<text x="85" y="108" text-anchor="middle" font-size="11" class="t-green">1/5</text>
<rect x="150" y="83" width="86" height="26" rx="6" class="s-green f-green" stroke-width="1.5"/>
<text x="193" y="100" text-anchor="middle" font-size="11" class="t-green">Bus</text>
<line x1="236" y1="96" x2="300" y2="96" stroke="currentColor" stroke-width="1.2"/>
<text x="268" y="91" text-anchor="middle" font-size="11" fill="currentColor">1/3</text>
<text x="304" y="100" font-size="11" fill="currentColor">Late</text>
<text x="464" y="100" text-anchor="end" font-size="11" class="t-green">1/15 = 8/120</text>
<line x1="29" y1="130" x2="150" y2="148" class="s-purple" stroke-width="1.6"/>
<text x="85" y="134" text-anchor="middle" font-size="11" class="t-purple">1/10</text>
<rect x="150" y="135" width="86" height="26" rx="6" class="s-purple f-purple" stroke-width="1.5"/>
<text x="193" y="152" text-anchor="middle" font-size="11" class="t-purple">Scooter</text>
<line x1="236" y1="148" x2="300" y2="148" stroke="currentColor" stroke-width="1.2"/>
<text x="268" y="143" text-anchor="middle" font-size="11" fill="currentColor">1/12</text>
<text x="304" y="152" font-size="11" fill="currentColor">Late</text>
<text x="464" y="152" text-anchor="end" font-size="11" class="t-purple">1/120</text>
<line x1="29" y1="130" x2="150" y2="200" class="s-gray" stroke-width="1.6"/>
<text x="85" y="160" text-anchor="middle" font-size="11" class="t-gray">2/5</text>
<rect x="150" y="187" width="86" height="26" rx="6" class="s-gray f-gray" stroke-width="1.5"/>
<text x="193" y="204" text-anchor="middle" font-size="11" class="t-gray">Other</text>
<line x1="236" y1="200" x2="300" y2="200" stroke="currentColor" stroke-width="1.2"/>
<text x="268" y="195" text-anchor="middle" font-size="11" fill="currentColor">0</text>
<text x="304" y="204" font-size="11" fill="currentColor">Late</text>
<text x="464" y="204" text-anchor="end" font-size="11" class="t-gray">0</text>
</svg>
<div class="box exam"><p class="t">CAT-1 F1, Q2 (10 marks)</p><p>A random variable $X$ has the pmf</p><div class="tw"><table><tr><th class="l">$x$</th><th>1</th><th>2</th><th>$-3$</th><th>4.3</th><th>$-5$</th><th>$\pi$</th><th>$\frac{21}4$</th></tr><tr><td class="l">$P(X=x)$</td><td>$m$</td><td>$2m$</td><td>$2m$</td><td>$3m$</td><td>$m^2$</td><td>$2m^2$</td><td>$7m^2+m$</td></tr></table></div>
<p>and $P(X=x)=0$ elsewhere. (i) Find $m$. (ii) Find $P(X\le 3.14)$. (iii) Find the cumulative distribution function. (iv) Find $P(X \text{ is even})$.</p></div>
<div class="wex"><p class="lab">Model answer: CAT-1 F1 Q2</p>
<p class="sol">Solution</p>
<ol><li>(i) $\sum P=1$: $(m+2m+2m+3m+m)+(m^2+2m^2+7m^2)=9m+10m^2=1$, so $10m^2+9m-1=0$, $(10m-1)(m+1)=0$, $m=\frac1{10}$ (reject $m=-1$, probabilities cannot be negative).</li><li>Probabilities: $P(1)=0.1, P(2)=0.2, P(-3)=0.2, P(4.3)=0.3, P(-5)=0.01, P(\pi)=0.02, P(\frac{21}4)=0.17$ (sum 1).</li><li>(ii) Values $\le 3.14$: $-5,-3,1,2$ (note $\pi=3.14159\ldots&gt;3.14$, so $\pi$ is excluded). $P(X\le3.14)=m^2+2m+m+2m=5m+m^2=0.51$.</li><li>(iii) Sort the values: $-5&lt;-3&lt;1&lt;2&lt;\pi&lt;4.3&lt;5.25$ and accumulate:<div class="tw"><table><tr><th class="l">Interval</th><th>$x<-5$</th><th>$-5\le x<-3$</th><th>$-3\le x<1$</th><th>$1\le x<2$</th><th>$2\le x<\pi$</th><th>$\pi\le x<4.3$</th><th>$4.3\le x<\frac{21}4$</th><th>$x\ge\frac{21}4$</th></tr><tr><td class="l">$F(x)$</td><td>0</td><td>0.01</td><td>0.21</td><td>0.31</td><td>0.51</td><td>0.53</td><td>0.83</td><td>1</td></tr></table></div>
</li><li>(iv) Among the support only $x=2$ is an even integer ($-3,-5$ are odd; $4.3,\pi,5.25$ are not integers). $P(X \text{ even})=P(X=2)=2m=0.2$.</li></ol>
<p class="ans">Answer: $m=0.1$; $P(X\le3.14)=0.51$; CDF as tabulated; $P(\text{even})=0.2$.</p><p class="ans">Marking: 2 + 3 + 3 + 2 (official key).</p></div>
<div class="box warn"><p class="t">Common mistake</p><p>Writing the CDF in the order the table lists the values. $F$ must be built on the values <b>sorted</b> from smallest to largest, and it is a step function defined for <i>every</i> real $x$, including $x&lt;-5$ and $x\ge 21/4$.</p></div>
<div class="box exam"><p class="t">CAT-1 F1, Q3 (10 marks)</p><p>The joint pdf of $(X,Y)$ is $f(x,y)=25e^{-5(x+y)}$ for $x,y\ge0$ and $0$ otherwise. (a) Are $X$ and $Y$ independent? (b) Is $E(X\mid Y=5)=E(X)$? Justify. (c) Find $E[(X-\bar X)(Y-\bar Y)]$.</p></div>
<div class="wex"><p class="lab">Model answer: CAT-1 F1 Q3</p>
<p class="sol">Solution</p>
<ol><li>(a) $f_X(x)=\int_0^\infty 25e^{-5x}e^{-5y}dy=25e^{-5x}\cdot\frac15=5e^{-5x},\ x\ge0$. By symmetry $f_Y(y)=5e^{-5y},\ y\ge0$.</li><li>$f_X(x)f_Y(y)=25e^{-5(x+y)}=f(x,y)$ for all $x,y$, so $X$ and $Y$ are <b>independent</b> (each is exponential with rate 5).</li><li>(b) Yes. $f(x\mid y)=f(x,y)/f_Y(y)=5e^{-5x}=f_X(x)$, so $E(X\mid Y=5)=\int_0^\infty 5xe^{-5x}dx=\frac15=E(X)$. Independence means knowing $Y$ does not change the distribution of $X$.</li><li>(c) $E[(X-\bar X)(Y-\bar Y)]=\text{Cov}(X,Y)$. Check: $E(XY)=E(X)E(Y)=\frac15\cdot\frac15=\frac1{25}$, so $\text{Cov}=\frac1{25}-\frac1{25}=0$.</li></ol>
<p class="ans">Answer: independent; $E(X|Y=5)=E(X)=0.2$; covariance $=0$.</p><p class="ans">Marking: 4 (marginals) + 1 (independence) + 2 (conditional mean) + 3 (covariance).</p></div>
<div class="box exam"><p class="t">CAT-1 F1, Q4 (10 marks)</p><p>A large consignment of electrical bulbs contains 25% defective bulbs. A random sample of 10 bulbs is inspected. Find the probability that (i) exactly 3 are defective, (ii) at most 3 are defective, (iii) all are good. Also find the expected number of good bulbs in a sample of 120.</p></div>
<div class="wex"><p class="lab">Model answer: CAT-1 F1 Q4</p>
<p class="sol">Solution</p>
<ol><li>$X$ = number of defectives in 10; $X\sim B(10,0.25)$, $P(X=x)=\binom{10}{x}(0.25)^x(0.75)^{10-x}$.</li><li>(i) $P(X=3)=120(0.25)^3(0.75)^7=0.2503$.</li><li>(ii) $P(X\le3)=0.0563+0.1877+0.2816+0.2503=0.7759$.</li><li>(iii) $P(X=0)=(0.75)^{10}=0.0563$.</li><li>Good bulbs in 120: $Y\sim B(120,0.75)$, $E(Y)=np=120\times0.75=90$.</li></ol>
<p class="ans">Answer: 0.2503, 0.7759, 0.0563; 90 good bulbs expected.</p><p class="ans">Marking: 2 (model) + 2 + 3 + 1 + 2.</p></div>
<svg class="fig" viewBox="0 0 460 190" role="img" aria-label="Bar chart of Binomial(10, 0.25). Bars 0 to 3 highlighted; together they total 0.7759.">
<text x="230" y="15" text-anchor="middle" font-size="12" class="t-mute">B(10, 0.25): highlighted bars give P(X at most 3) = 0.7759</text>
<line x1="20" y1="160" x2="450" y2="160" stroke="currentColor"/>
<rect x="25.9" y="137.3" width="27.4" height="22.7" rx="2" class="s-amber d-amber" stroke-width="1.2"/>
<text x="39.5" y="174" text-anchor="middle" font-size="11" fill="currentColor">0</text>
<text x="39.5" y="133.3" text-anchor="middle" font-size="10" class="t-mute">.056</text>
<rect x="65" y="84.3" width="27.4" height="75.7" rx="2" class="s-amber d-amber" stroke-width="1.2"/>
<text x="78.6" y="174" text-anchor="middle" font-size="11" fill="currentColor">1</text>
<text x="78.6" y="80.3" text-anchor="middle" font-size="10" class="t-mute">.188</text>
<rect x="104" y="46.4" width="27.4" height="113.6" rx="2" class="s-amber d-amber" stroke-width="1.2"/>
<text x="117.7" y="174" text-anchor="middle" font-size="11" fill="currentColor">2</text>
<text x="117.7" y="42.4" text-anchor="middle" font-size="10" class="t-mute">.282</text>
<rect x="143.1" y="59.1" width="27.4" height="100.9" rx="2" class="s-amber d-amber" stroke-width="1.2"/>
<text x="156.8" y="174" text-anchor="middle" font-size="11" fill="currentColor">3</text>
<text x="156.8" y="55.1" text-anchor="middle" font-size="10" class="t-mute">.250</text>
<rect x="182.2" y="101.1" width="27.4" height="58.9" rx="2" class="s-blue f-blue" stroke-width="1.2"/>
<text x="195.9" y="174" text-anchor="middle" font-size="11" fill="currentColor">4</text>
<text x="195.9" y="97.1" text-anchor="middle" font-size="10" class="t-mute">.146</text>
<rect x="221.3" y="136.4" width="27.4" height="23.6" rx="2" class="s-blue f-blue" stroke-width="1.2"/>
<text x="235" y="174" text-anchor="middle" font-size="11" fill="currentColor">5</text>
<text x="235" y="132.4" text-anchor="middle" font-size="10" class="t-mute">.058</text>
<rect x="260.4" y="153.5" width="27.4" height="6.5" rx="2" class="s-blue f-blue" stroke-width="1.2"/>
<text x="274.1" y="174" text-anchor="middle" font-size="11" fill="currentColor">6</text>
<text x="274.1" y="149.5" text-anchor="middle" font-size="10" class="t-mute">.016</text>
<rect x="299.5" y="158.8" width="27.4" height="1.2" rx="2" class="s-blue f-blue" stroke-width="1.2"/>
<text x="313.2" y="174" text-anchor="middle" font-size="11" fill="currentColor">7</text>
<text x="313.2" y="154.8" text-anchor="middle" font-size="10" class="t-mute">.003</text>
<rect x="338.6" y="159.8" width="27.4" height="0.2" rx="2" class="s-blue f-blue" stroke-width="1.2"/>
<text x="352.3" y="174" text-anchor="middle" font-size="11" fill="currentColor">8</text>
<text x="352.3" y="155.8" text-anchor="middle" font-size="10" class="t-mute">.000</text>
<rect x="377.7" y="160" width="27.4" height="0" rx="2" class="s-blue f-blue" stroke-width="1.2"/>
<text x="391.4" y="174" text-anchor="middle" font-size="11" fill="currentColor">9</text>
<text x="391.4" y="156" text-anchor="middle" font-size="10" class="t-mute">.000</text>
<rect x="416.8" y="160" width="27.4" height="0" rx="2" class="s-blue f-blue" stroke-width="1.2"/>
<text x="430.5" y="174" text-anchor="middle" font-size="11" fill="currentColor">10</text>
<text x="430.5" y="156" text-anchor="middle" font-size="10" class="t-mute">.000</text>
</svg>
<div class="box exam"><p class="t">CAT-1 F1, Q5 (10 marks)</p><p>(a) On average a machine produces 2 items per hour; the number produced follows a Poisson distribution. Find the probability that it produces at least 3 items in 3 hours. (6 marks)</p><p>(b) A dance class has 11 students, five named Gabriel. The master calls names at random (each call independent, equally likely to be any student) until he identifies a non-Gabriel. Find the probability that this happens on the 4th call. (4 marks)</p></div>
<div class="wex"><p class="lab">Model answer: CAT-1 F1 Q5</p>
<p class="sol">Solution</p>
<ol><li>(a) Rate 2 per hour, so in 3 hours $\lambda=2\times3=6$. $P(X\ge3)=1-[P(0)+P(1)+P(2)]=1-e^{-6}(1+6+18)=1-25e^{-6}=1-0.0620=0.9380$.</li><li>(b) Each call is a Bernoulli trial with success "non-Gabriel", $p=\frac6{11}$, $q=\frac5{11}$. $X$ = call on which the first success occurs is geometric: $P(X=x)=q^{x-1}p$.</li><li>$P(X=4)=\left(\frac5{11}\right)^3\frac6{11}=\frac{750}{14641}=0.0512$.</li></ol>
<p class="ans">Answer: (a) $1-25e^{-6}=0.9380$; (b) $750/14641\approx0.0512$.</p><p class="ans">Marking: (a) 2 + 4; (b) 2 + 2.</p></div>
<div class="box danger"><p class="t">Answer-key check</p><p>The official F1 key writes the geometric pmf as $(5/11)^x(6/11)$, which would be "failures before the first success". With $X$ = the call number, the pmf is $(5/11)^{x-1}(6/11)$. The key still gets $750/14641$ because it uses exponent 3. Write the $x-1$ form.</p></div>
<h2>Part B: CAT-1 slot G1 (16 Aug 2026)</h2>
<div class="box exam"><p class="t">CAT-1 G1, Q1 (10 marks)</p><p>A producer ships electronic components in lots of twenty. 60% of lots contain no defective component, 30% contain one and 10% contain two. A lot is picked, two components are selected at random and tested, and neither is defective. Find the probability that the lot contains (a) zero, (b) one, (c) two defective components.</p></div>
<div class="wex"><p class="lab">Model answer: CAT-1 G1 Q1</p>
<p class="sol">Solution</p>
<ol><li>Let $A_0,A_1,A_2$ = lot has 0, 1, 2 defectives; $N$ = both tested items good. Sampling without replacement from 20:</li><li>$P(N|A_0)=1$, $P(N|A_1)=\binom{19}{2}/\binom{20}{2}=\frac{171}{190}=0.9$, $P(N|A_2)=\binom{18}{2}/\binom{20}{2}=\frac{153}{190}=0.8053$.</li><li>$P(N)=0.6(1)+0.3(0.9)+0.1(0.8053)=0.6+0.27+0.0805=0.9505$ $(=903/950)$.</li><li>(a) $P(A_0|N)=0.6/0.9505=0.6312$; (b) $P(A_1|N)=0.27/0.9505=0.2841$; (c) $P(A_2|N)=0.0805/0.9505=0.0847$. Check: $0.6312+0.2841+0.0847=1$.</li></ol>
<p class="ans">Answer: 0.6312, 0.2841, 0.0847 (exactly $190/301$, $171/602$, $51/602$).</p><p class="ans">Marking: 3 (likelihoods) + 2 (total probability) + 5 (three posteriors).</p></div>
<svg class="fig" viewBox="0 0 470 196" role="img" aria-label="Tree: lot with 0 defectives (0.6) then both good with probability 1; 1 defective (0.3) then 171/190; 2 defectives (0.1) then 153/190. Total 0.9505.">
<text x="235" y="15" text-anchor="middle" font-size="12" class="t-mute">CAT-1 G1 Q1: P(both tested good) = 0.9505</text>
<circle cx="22" cy="104" r="7" class="d-acc"/>
<text x="22" y="92" text-anchor="middle" font-size="11" class="t-acc">lot</text>
<line x1="29" y1="104" x2="150" y2="44" class="s-green" stroke-width="1.6"/>
<text x="85" y="69" text-anchor="middle" font-size="11" class="t-green">0.6</text>
<rect x="150" y="31" width="86" height="26" rx="6" class="s-green f-green" stroke-width="1.5"/>
<text x="193" y="48" text-anchor="middle" font-size="11" class="t-green">0 defective</text>
<line x1="236" y1="44" x2="300" y2="44" stroke="currentColor" stroke-width="1.2"/>
<text x="268" y="39" text-anchor="middle" font-size="11" fill="currentColor">1</text>
<text x="304" y="48" font-size="11" fill="currentColor">both good</text>
<text x="464" y="48" text-anchor="end" font-size="11" class="t-green">0.6000</text>
<line x1="29" y1="104" x2="150" y2="96" class="s-amber" stroke-width="1.6"/>
<text x="85" y="95" text-anchor="middle" font-size="11" class="t-amber">0.3</text>
<rect x="150" y="83" width="86" height="26" rx="6" class="s-amber f-amber" stroke-width="1.5"/>
<text x="193" y="100" text-anchor="middle" font-size="11" class="t-amber">1 defective</text>
<line x1="236" y1="96" x2="300" y2="96" stroke="currentColor" stroke-width="1.2"/>
<text x="268" y="91" text-anchor="middle" font-size="11" fill="currentColor">171/190</text>
<text x="304" y="100" font-size="11" fill="currentColor">both good</text>
<text x="464" y="100" text-anchor="end" font-size="11" class="t-amber">0.2700</text>
<line x1="29" y1="104" x2="150" y2="148" class="s-red" stroke-width="1.6"/>
<text x="85" y="121" text-anchor="middle" font-size="11" class="t-red">0.1</text>
<rect x="150" y="135" width="86" height="26" rx="6" class="s-red f-red" stroke-width="1.5"/>
<text x="193" y="152" text-anchor="middle" font-size="11" class="t-red">2 defective</text>
<line x1="236" y1="148" x2="300" y2="148" stroke="currentColor" stroke-width="1.2"/>
<text x="268" y="143" text-anchor="middle" font-size="11" fill="currentColor">153/190</text>
<text x="304" y="152" font-size="11" fill="currentColor">both good</text>
<text x="464" y="152" text-anchor="end" font-size="11" class="t-red">0.0805</text>
</svg>
<div class="box warn"><p class="t">Common mistake</p><p>Using $P(N|A_1)=0.95\times0.95$ (with replacement). The two components come from the same lot of 20 without replacement, so use combinations: $\frac{19}{20}\cdot\frac{18}{19}=0.9$.</p></div>
<div class="box exam"><p class="t">CAT-1 G1, Q2 (10 marks)</p><p>A discrete random variable $X$ has $f(x)=a,3a,5a,7a,9a,11a,13a,15a,17a$ for $x=0,1,\ldots,8$. (a) Find $a$. (b) Find $P(0.5&lt;X&lt;5.75\mid X&gt;2.5)$. (c) Find the CDF of $X$. (d) Find the least $\lambda$ with $P(X\le\lambda)&gt;\frac12$.</p></div>
<div class="wex"><p class="lab">Model answer: CAT-1 G1 Q2</p>
<p class="sol">Solution</p>
<ol><li>(a) $a(1+3+\cdots+17)=81a=1$, so $a=\frac1{81}$ (sum of the first 9 odd numbers is $9^2$).</li><li>(b) $X&gt;2.5$ means $X\in\{3,\ldots,8\}$; $0.5&lt;X&lt;5.75$ means $X\in\{1,\ldots,5\}$. Intersection $\{3,4,5\}$. $P=\dfrac{(7+9+11)a}{(7+9+11+13+15+17)a}=\dfrac{27}{72}=\dfrac38=0.375$.</li><li>(c) $F(x)=\sum_{k\le x}(2k+1)a=\frac{(x+1)^2}{81}$ at $x=0,\ldots,8$ (constant between integers, 0 for $x&lt;0$):<div class="tw"><table><tr><th class="l">$x$</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th></tr><tr><td class="l">$F(x)$</td><td>$\frac{1}{81}$</td><td>$\frac{4}{81}$</td><td>$\frac{9}{81}$</td><td>$\frac{16}{81}$</td><td>$\frac{25}{81}$</td><td>$\frac{36}{81}$</td><td>$\frac{49}{81}$</td><td>$\frac{64}{81}$</td><td>1</td></tr></table></div>
</li><li>(d) $F(5)=\frac{36}{81}=0.444&lt;0.5$, $F(6)=\frac{49}{81}=0.605&gt;0.5$, so the least $\lambda$ is $6$.</li></ol>
<p class="ans">Answer: $a=1/81$; $3/8$; $F(x)=(x+1)^2/81$; $\lambda=6$.</p><p class="ans">Marking: 2 + 3 + 3 + 2.</p></div>
<svg class="fig" viewBox="0 0 460 190" role="img" aria-label="Bar chart of the pmf (2x+1)/81 for x = 0 to 8, with bars 3, 4, 5 highlighted.">
<text x="230" y="15" text-anchor="middle" font-size="12" class="t-mute">G1 Q2: highlighted bars are the numerator {3,4,5}; denominator is bars 3 to 8</text>
<line x1="20" y1="160" x2="450" y2="160" stroke="currentColor"/>
<rect x="27.2" y="153.3" width="33.4" height="6.7" rx="2" class="s-blue f-blue" stroke-width="1.2"/>
<text x="43.9" y="174" text-anchor="middle" font-size="11" fill="currentColor">0</text>
<text x="43.9" y="149.3" text-anchor="middle" font-size="10" class="t-mute">.012</text>
<rect x="74.9" y="140" width="33.4" height="20" rx="2" class="s-blue f-blue" stroke-width="1.2"/>
<text x="91.7" y="174" text-anchor="middle" font-size="11" fill="currentColor">1</text>
<text x="91.7" y="136" text-anchor="middle" font-size="10" class="t-mute">.037</text>
<rect x="122.7" y="126.6" width="33.4" height="33.4" rx="2" class="s-blue f-blue" stroke-width="1.2"/>
<text x="139.4" y="174" text-anchor="middle" font-size="11" fill="currentColor">2</text>
<text x="139.4" y="122.6" text-anchor="middle" font-size="10" class="t-mute">.062</text>
<rect x="170.5" y="113.2" width="33.4" height="46.8" rx="2" class="s-amber d-amber" stroke-width="1.2"/>
<text x="187.2" y="174" text-anchor="middle" font-size="11" fill="currentColor">3</text>
<text x="187.2" y="109.2" text-anchor="middle" font-size="10" class="t-mute">.086</text>
<rect x="218.3" y="99.9" width="33.4" height="60.1" rx="2" class="s-amber d-amber" stroke-width="1.2"/>
<text x="235" y="174" text-anchor="middle" font-size="11" fill="currentColor">4</text>
<text x="235" y="95.9" text-anchor="middle" font-size="10" class="t-mute">.111</text>
<rect x="266.1" y="86.5" width="33.4" height="73.5" rx="2" class="s-amber d-amber" stroke-width="1.2"/>
<text x="282.8" y="174" text-anchor="middle" font-size="11" fill="currentColor">5</text>
<text x="282.8" y="82.5" text-anchor="middle" font-size="10" class="t-mute">.136</text>
<rect x="313.8" y="73.2" width="33.4" height="86.8" rx="2" class="s-blue f-blue" stroke-width="1.2"/>
<text x="330.6" y="174" text-anchor="middle" font-size="11" fill="currentColor">6</text>
<text x="330.6" y="69.2" text-anchor="middle" font-size="10" class="t-mute">.160</text>
<rect x="361.6" y="59.8" width="33.4" height="100.2" rx="2" class="s-blue f-blue" stroke-width="1.2"/>
<text x="378.3" y="174" text-anchor="middle" font-size="11" fill="currentColor">7</text>
<text x="378.3" y="55.8" text-anchor="middle" font-size="10" class="t-mute">.185</text>
<rect x="409.4" y="46.4" width="33.4" height="113.6" rx="2" class="s-blue f-blue" stroke-width="1.2"/>
<text x="426.1" y="174" text-anchor="middle" font-size="11" fill="currentColor">8</text>
<text x="426.1" y="42.4" text-anchor="middle" font-size="10" class="t-mute">.210</text>
</svg>
<div class="box exam"><p class="t">CAT-1 G1, Q3 (10 marks)</p><p>A fast-food restaurant has a drive-through and a walk-in facility. On a random day let $X,Y$ be the proportions of time they are in use, with joint density $f(x,y)=\frac23(x+2y)$ for $0\le x\le1,\ 0\le y\le1$, and $0$ elsewhere. Find (a) the marginal density of $X$, (b) the marginal density of $Y$, (c) the covariance.</p></div>
<div class="wex"><p class="lab">Model answer: CAT-1 G1 Q3</p>
<p class="sol">Solution</p>
<ol><li>(a) $g(x)=\int_0^1\frac23(x+2y)\,dy=\frac23(x+1)$, $0\le x\le1$.</li><li>(b) $h(y)=\int_0^1\frac23(x+2y)\,dx=\frac23\left(\frac12+2y\right)=\frac{1+4y}{3}$, $0\le y\le1$.</li><li>$E(X)=\int_0^1 x\cdot\frac23(x+1)dx=\frac23\left(\frac13+\frac12\right)=\frac59$; $E(Y)=\int_0^1 y\cdot\frac{1+4y}3dy=\frac13\left(\frac12+\frac43\right)=\frac{11}{18}$.</li><li>$E(XY)=\frac23\int_0^1\!\!\int_0^1(x^2y+2xy^2)\,dx\,dy=\frac23\left(\frac13\cdot\frac12+2\cdot\frac12\cdot\frac13\right)=\frac23\cdot\frac12=\frac13$.</li><li>(c) $\text{Cov}(X,Y)=\frac13-\frac59\cdot\frac{11}{18}=\frac{54}{162}-\frac{55}{162}=-\frac1{162}\approx-0.00617$.</li></ol>
<p class="ans">Answer: $g(x)=\frac23(x+1)$, $h(y)=\frac{1+4y}3$, $\text{Cov}=-1/162$.</p><p class="ans">Marking: 3 + 3 + 4 (means 2, E(XY) 1, covariance 1).</p></div>
<div class="box tip"><p class="t">Exam tip</p><p>A tiny negative covariance is a correct answer, not a mistake. Here $\rho=-1/162\big/\sqrt{\frac{13}{162}\cdot\frac{23}{324}}\approx-0.082$: almost uncorrelated, but $X$ and $Y$ are <b>not</b> independent since $g(x)h(y)\ne f(x,y)$.</p></div>
<div class="box exam"><p class="t">CAT-1 G1, Q4 (10 marks)</p><p>About 30% of all pipework failures in chemical plants are caused by operator error. (a) Find the probability that of the next 20 failures at least 10 are due to operator error. (b) Find the probability that no more than 4 of 20 are due to operator error. (c) For a particular plant, exactly 5 of 20 failures were due to operator error. Does the 30% figure apply to this plant? Comment.</p></div>
<div class="wex"><p class="lab">Model answer: CAT-1 G1 Q4</p>
<p class="sol">Solution</p>
<ol><li>$X\sim B(20,0.3)$, $\mu=np=6$, $\sigma=\sqrt{npq}=\sqrt{4.2}=2.05$.</li><li>(a) $P(X\ge10)=1-P(X\le9)=1-0.9520=0.0480$.</li><li>(b) $P(X\le4)=0.0008+0.0068+0.0278+0.0716+0.1304=0.2375$.</li><li>(c) $P(X=5)=\binom{20}5(0.3)^5(0.7)^{15}=0.1789$ and $P(X\le5)=0.4164$. Five is within one standard deviation of the mean 6, so 5 out of 20 is a very ordinary outcome when $p=0.3$.</li><li>Conclusion: the data give no reason to doubt the 30% figure for this plant.</li></ol>
<p class="ans">Answer: (a) 0.0480; (b) 0.2375; (c) yes, 5 of 20 is consistent with 30% ($P(X\le5)=0.416$).</p><p class="ans">Marking: 4 + 3 + 3.</p></div>
<svg class="fig" viewBox="0 0 460 190" role="img" aria-label="Bar chart of Binomial(20, 0.3) for 0 to 15; bars 0 to 4 highlighted (0.2375). The peak is at 6.">
<text x="230" y="15" text-anchor="middle" font-size="12" class="t-mute">B(20, 0.3): bars 0-4 (amber) sum to 0.2375; the observed 5 sits next to the peak at 6</text>
<line x1="20" y1="160" x2="450" y2="160" stroke="currentColor"/>
<rect x="24" y="159.5" width="18.8" height="0.5" rx="2" class="s-amber d-amber" stroke-width="1.2"/>
<text x="33.4" y="174" text-anchor="middle" font-size="11" fill="currentColor">0</text>
<rect x="50.9" y="155.9" width="18.8" height="4.1" rx="2" class="s-amber d-amber" stroke-width="1.2"/>
<text x="60.3" y="174" text-anchor="middle" font-size="11" fill="currentColor">1</text>
<rect x="77.8" y="143.5" width="18.8" height="16.5" rx="2" class="s-amber d-amber" stroke-width="1.2"/>
<text x="87.2" y="174" text-anchor="middle" font-size="11" fill="currentColor">2</text>
<rect x="104.7" y="117.6" width="18.8" height="42.4" rx="2" class="s-amber d-amber" stroke-width="1.2"/>
<text x="114.1" y="174" text-anchor="middle" font-size="11" fill="currentColor">3</text>
<rect x="131.5" y="82.7" width="18.8" height="77.3" rx="2" class="s-amber d-amber" stroke-width="1.2"/>
<text x="140.9" y="174" text-anchor="middle" font-size="11" fill="currentColor">4</text>
<rect x="158.4" y="54" width="18.8" height="106" rx="2" class="s-blue f-blue" stroke-width="1.2"/>
<text x="167.8" y="174" text-anchor="middle" font-size="11" fill="currentColor">5</text>
<rect x="185.3" y="46.4" width="18.8" height="113.6" rx="2" class="s-blue f-blue" stroke-width="1.2"/>
<text x="194.7" y="174" text-anchor="middle" font-size="11" fill="currentColor">6</text>
<rect x="212.2" y="62.7" width="18.8" height="97.3" rx="2" class="s-blue f-blue" stroke-width="1.2"/>
<text x="221.6" y="174" text-anchor="middle" font-size="11" fill="currentColor">7</text>
<rect x="239" y="92.2" width="18.8" height="67.8" rx="2" class="s-blue f-blue" stroke-width="1.2"/>
<text x="248.4" y="174" text-anchor="middle" font-size="11" fill="currentColor">8</text>
<rect x="265.9" y="121.3" width="18.8" height="38.7" rx="2" class="s-blue f-blue" stroke-width="1.2"/>
<text x="275.3" y="174" text-anchor="middle" font-size="11" fill="currentColor">9</text>
<rect x="292.8" y="141.7" width="18.8" height="18.3" rx="2" class="s-blue f-blue" stroke-width="1.2"/>
<text x="302.2" y="174" text-anchor="middle" font-size="11" fill="currentColor">10</text>
<rect x="319.7" y="152.9" width="18.8" height="7.1" rx="2" class="s-blue f-blue" stroke-width="1.2"/>
<text x="329.1" y="174" text-anchor="middle" font-size="11" fill="currentColor">11</text>
<rect x="346.5" y="157.7" width="18.8" height="2.3" rx="2" class="s-blue f-blue" stroke-width="1.2"/>
<text x="355.9" y="174" text-anchor="middle" font-size="11" fill="currentColor">12</text>
<rect x="373.4" y="159.4" width="18.8" height="0.6" rx="2" class="s-blue f-blue" stroke-width="1.2"/>
<text x="382.8" y="174" text-anchor="middle" font-size="11" fill="currentColor">13</text>
<rect x="400.3" y="159.9" width="18.8" height="0.1" rx="2" class="s-blue f-blue" stroke-width="1.2"/>
<text x="409.7" y="174" text-anchor="middle" font-size="11" fill="currentColor">14</text>
<rect x="427.2" y="160" width="18.8" height="0" rx="2" class="s-blue f-blue" stroke-width="1.2"/>
<text x="436.6" y="174" text-anchor="middle" font-size="11" fill="currentColor">15</text>
</svg>
<div class="box exam"><p class="t">CAT-1 G1, Q5 (10 marks)</p><p>(a) The average number of field mice per acre in a 5-acre wheat field is estimated to be 12. Find the probability that fewer than 7 field mice are found (i) on a given acre; (ii) on 2 of the next 3 acres inspected. (5 marks)</p><p>(b) The probability that a student pilot passes the written test is 0.7. Find the probability that a given student passes (i) on the third try; (ii) before the fourth try. (5 marks)</p></div>
<div class="wex"><p class="lab">Model answer: CAT-1 G1 Q5</p>
<p class="sol">Solution</p>
<ol><li>(a)(i) Mice on one acre: $X\sim\text{Poisson}(\lambda=12)$. $P(X&lt;7)=\sum_{x=0}^{6}e^{-12}\frac{12^x}{x!}=e^{-12}(1+12+72+288+864+2073.6+4147.2)=0.0458$.</li><li>(a)(ii) Each acre independently has $p=0.0458$. Number of such acres out of 3 is $B(3,0.0458)$: $\binom32(0.0458)^2(0.9542)=0.0060$.</li><li>(b) Tries until the first pass: geometric with $p=0.7$, $q=0.3$. (i) $P(X=3)=q^2p=0.09\times0.7=0.063$.</li><li>(ii) Before the fourth try means on try 1, 2 or 3: $P(X\le3)=1-q^3=1-0.027=0.973$.</li></ol>
<p class="ans">Answer: (a) 0.0458, 0.0060; (b) 0.063, 0.973.</p><p class="ans">Marking: (a) 3 + 2; (b) 2 + 3.</p></div>
<div class="box warn"><p class="t">Common mistake</p><p>"Fewer than 7" is $X\le 6$, not $X\le7$. And in (a)(ii) the answer is not $0.0458^2$: "2 of the next 3" needs the binomial factor $\binom32=3$ and the third acre failing.</p></div>
<div class="steps"><div class="st"><b>Recognise the template.</b> "Given that ... what is the probability it came from ..." means Bayes; draw the tree first.</div><div class="st"><b>pmf with a constant.</b> Sum to 1, solve, reject any root that makes a probability negative or above 1.</div><div class="st"><b>Joint pdf.</b> Integrate out the other variable over its full range. Independence needs $f(x,y)=g(x)h(y)$ everywhere <i>and</i> a rectangular support.</div><div class="st"><b>Binomial.</b> Fixed $n$, success probability $p$. "At least" uses the complement; "expected number" is $np$.</div><div class="st"><b>Poisson.</b> Scale $\lambda$ to the interval in the question (2 per hour gives 6 in 3 hours).</div><div class="st"><b>Geometric.</b> "On the $k$-th try" is $q^{k-1}p$; "before the $k$-th try" is $1-q^{k-1}$.</div></div>
<div class="tool"><p class="tt">Discrete distribution calculator <span>check your CAT-1 arithmetic</span></p>
<div class="row"><label>Model <select data-x="m"><option value="b">Binomial(n, p)</option><option value="p">Poisson(lambda)</option><option value="g">Geometric(p): trial of 1st success</option><option value="nb">Negative binomial(r, p): trial of r-th success</option></select></label></div>
<div class="row"><label>n or r <input data-x="n" type="number" value="20" style="width:5em"></label><label>p or lambda <input data-x="p" type="number" step="any" value="0.3" style="width:6em"></label><label>k <input data-x="k" type="number" value="4" style="width:5em"></label><button class="btn p" data-x="go">Compute</button></div>
<div class="out" data-x="o">Press Compute.</div></div>
<h2>Quick revision</h2>
<div class="flips"><div class="flip"><div class="fr">Total probability</div><div class="bk">$P(B)=\sum P(A_i)P(B|A_i)$ over a partition</div></div><div class="flip"><div class="fr">Bayes</div><div class="bk">$P(A_i|B)=P(A_i)P(B|A_i)/P(B)$</div></div><div class="flip"><div class="fr">Sum of first $n$ odd numbers</div><div class="bk">$n^2$ (used in G1 Q2)</div></div><div class="flip"><div class="fr">Independence of $X,Y$ (continuous)</div><div class="bk">$f(x,y)=f_X(x)f_Y(y)$ for all $x,y$</div></div><div class="flip"><div class="fr">Covariance</div><div class="bk">$E(XY)-E(X)E(Y)$</div></div><div class="flip"><div class="fr">Binomial mean and variance</div><div class="bk">$np$, $npq$</div></div><div class="flip"><div class="fr">Poisson over $t$ units</div><div class="bk">$\lambda t$</div></div><div class="flip"><div class="fr">Geometric $P(X=k)$</div><div class="bk">$q^{k-1}p$</div></div><div class="flip"><div class="fr">Geometric $P(X\le k)$</div><div class="bk">$1-q^k$</div></div><div class="flip"><div class="fr">Sampling 2 from a lot of 20 with 1 defective: P(both good)</div><div class="bk">$\binom{19}2/\binom{20}2=0.9$</div></div></div>
`,
  quiz: [
    {q: String.raw`In CAT-1 F1 Q1, $P(L)=0.15$. What is $P(\text{train}\mid L)$?`, o: [String.raw`0.075`, String.raw`0.5`, String.raw`0.25`, String.raw`0.1`], a: 1, w: String.raw`$P(T)P(L|T)/P(L)=0.075/0.15=0.5$.`},
    {q: String.raw`In CAT-1 F1 Q2, why is $m=-1$ rejected?`, o: [String.raw`It makes probabilities negative`, String.raw`It makes the sum 2`, String.raw`It is not an integer`, String.raw`Both roots are valid`], a: 0, w: String.raw`$P(X=1)=m=-1$ is impossible.`},
    {q: String.raw`CAT-1 F1 Q2: why is $\pi$ not included in $P(X\le3.14)$?`, o: [String.raw`$\pi$ is irrational so its probability is 0`, String.raw`$P(X=\pi)$ is negative`, String.raw`It is included`, String.raw`$\pi=3.14159\ldots$ exceeds 3.14`], a: 3, w: String.raw`$3.14159&gt;3.14$, so $X=\pi$ does not satisfy $X\le3.14$.`},
    {q: String.raw`For $f(x,y)=25e^{-5(x+y)}$, $x,y\ge0$, the marginal of $X$ is`, o: [String.raw`$25e^{-5x}$`, String.raw`$e^{-5x}$`, String.raw`$5e^{-5x}$`, String.raw`$5xe^{-5x}$`], a: 2, w: String.raw`$\int_0^\infty25e^{-5x}e^{-5y}dy=25e^{-5x}/5$.`},
    {q: String.raw`If X and Y are independent, Cov(X, Y) is`, o: [String.raw`1`, String.raw`0`, String.raw`E(X)E(Y)`, String.raw`cannot be found`], a: 1, w: String.raw`Independence gives E(XY) = E(X)E(Y).`},
    {q: String.raw`25% of bulbs are defective. Expected number of good bulbs in 120:`, o: [String.raw`90`, String.raw`30`, String.raw`120`, String.raw`75`], a: 0, w: String.raw`Good with probability 0.75: $120\times0.75=90$.`},
    {q: String.raw`Machine averages 2 items per hour (Poisson). The parameter for a 3-hour period is`, o: [String.raw`2`, String.raw`2/3`, String.raw`8`, String.raw`6`], a: 3, w: String.raw`Poisson rates scale with time: 2 x 3 = 6.`},
    {q: String.raw`In CAT-1 G1 Q1, $P(\text{both good}\mid\text{lot has 1 defective})$ equals`, o: [String.raw`0.95`, String.raw`0.9025`, String.raw`0.9`, String.raw`0.1`], a: 2, w: String.raw`$\binom{19}2/\binom{20}2=171/190=0.9$.`},
    {q: String.raw`In CAT-1 G1 Q2, the value of $a$ is`, o: [String.raw`1/9`, String.raw`1/81`, String.raw`1/45`, String.raw`1/64`], a: 1, w: String.raw`1 + 3 + ... + 17 = 81.`},
    {q: String.raw`G1 Q2: $P(X\le5)$ equals`, o: [String.raw`36/81`, String.raw`25/81`, String.raw`49/81`, String.raw`1/2`], a: 0, w: String.raw`$F(x)=(x+1)^2/81$, so $F(5)=36/81$.`},
    {q: String.raw`For $B(20,0.3)$, the mean and variance are`, o: [String.raw`6 and 2.05`, String.raw`14 and 4.2`, String.raw`6 and 6`, String.raw`6 and 4.2`], a: 3, w: String.raw`$np=6$, $npq=4.2$ (sd 2.05).`},
    {q: String.raw`"Fewer than 7 mice" with $X\sim$ Poisson(12) means`, o: [String.raw`$P(X\le7)$`, String.raw`$P(X&lt;6)$`, String.raw`$P(X\le6)$`, String.raw`$1-P(X\le7)$`], a: 2, w: String.raw`Fewer than 7 = 0, 1, ..., 6.`},
    {q: String.raw`A pilot passes with probability 0.7. Probability of passing before the fourth try:`, o: [String.raw`0.063`, String.raw`0.973`, String.raw`0.7`, String.raw`0.343`], a: 1, w: String.raw`$1-0.3^3=0.973$.`},
    {q: String.raw`For $f(x,y)=\frac23(x+2y)$ on the unit square, $E(X)$ is`, o: [String.raw`5/9`, String.raw`11/18`, String.raw`1/2`, String.raw`2/3`], a: 0, w: String.raw`$\frac23\int_0^1(x^2+x)dx=\frac23\cdot\frac56$.`},
    {q: String.raw`Gabriel question: P(first non-Gabriel on 4th call) uses which distribution?`, o: [String.raw`Binomial`, String.raw`Poisson`, String.raw`Hypergeometric`, String.raw`Geometric`], a: 3, w: String.raw`Independent identical calls until the first success: geometric.`},
  ],
  exam: [
    {q: String.raw`<b>CAT-1 F1, Q1.</b> <p>A doctor visits a patient. From past experience the probabilities that he comes by train, bus, scooter or other means are $\frac{3}{10},\frac15,\frac1{10},\frac25$. The probabilities that he is late are $\frac14,\frac13,\frac1{12}$ if he comes by train, bus or scooter; by other means he is never late. (a) Find the probability that he is late on a given day. (b) Given that he is late, find the probability that he came by train or bus.</p>`, m: 10, ans: String.raw`<ol><li>Events: $T,B,S,O$ (mode of transport) partition the sample space; $L$ = late. Given $P(T)=\frac3{10},P(B)=\frac15,P(S)=\frac1{10},P(O)=\frac25$ and $P(L|T)=\frac14,P(L|B)=\frac13,P(L|S)=\frac1{12},P(L|O)=0$.</li><li>(a) Total probability: $P(L)=\frac3{10}\cdot\frac14+\frac15\cdot\frac13+\frac1{10}\cdot\frac1{12}+\frac25\cdot0=\frac{9}{120}+\frac{8}{120}+\frac{1}{120}=\frac{18}{120}=\frac{3}{20}=0.15$.</li><li>(b) $T$ and $B$ are mutually exclusive, so $P(T\cup B\mid L)=P(T|L)+P(B|L)=\dfrac{\frac{9}{120}+\frac{8}{120}}{\frac{18}{120}}=\dfrac{17}{18}$.</li></ol><p><b>Answer: (a) $P(L)=3/20=0.15$; (b) $P(T\cup B\mid L)=17/18\approx0.9444$.</b></p><p><i>Marking: 2 (given probabilities) + 3 (total probability) + 5 (Bayes), as in the official key.</i></p>`},
    {q: String.raw`<b>CAT-1 F1, Q2.</b> <p>A random variable $X$ has the pmf</p><div class="tw"><table><tr><th class="l">$x$</th><th>1</th><th>2</th><th>$-3$</th><th>4.3</th><th>$-5$</th><th>$\pi$</th><th>$\frac{21}4$</th></tr><tr><td class="l">$P(X=x)$</td><td>$m$</td><td>$2m$</td><td>$2m$</td><td>$3m$</td><td>$m^2$</td><td>$2m^2$</td><td>$7m^2+m$</td></tr></table></div>
<p>and $P(X=x)=0$ elsewhere. (i) Find $m$. (ii) Find $P(X\le 3.14)$. (iii) Find the cumulative distribution function. (iv) Find $P(X \text{ is even})$.</p>`, m: 10, ans: String.raw`<ol><li>(i) $\sum P=1$: $(m+2m+2m+3m+m)+(m^2+2m^2+7m^2)=9m+10m^2=1$, so $10m^2+9m-1=0$, $(10m-1)(m+1)=0$, $m=\frac1{10}$ (reject $m=-1$, probabilities cannot be negative).</li><li>Probabilities: $P(1)=0.1, P(2)=0.2, P(-3)=0.2, P(4.3)=0.3, P(-5)=0.01, P(\pi)=0.02, P(\frac{21}4)=0.17$ (sum 1).</li><li>(ii) Values $\le 3.14$: $-5,-3,1,2$ (note $\pi=3.14159\ldots&gt;3.14$, so $\pi$ is excluded). $P(X\le3.14)=m^2+2m+m+2m=5m+m^2=0.51$.</li><li>(iii) Sort the values: $-5&lt;-3&lt;1&lt;2&lt;\pi&lt;4.3&lt;5.25$ and accumulate:<div class="tw"><table><tr><th class="l">Interval</th><th>$x<-5$</th><th>$-5\le x<-3$</th><th>$-3\le x<1$</th><th>$1\le x<2$</th><th>$2\le x<\pi$</th><th>$\pi\le x<4.3$</th><th>$4.3\le x<\frac{21}4$</th><th>$x\ge\frac{21}4$</th></tr><tr><td class="l">$F(x)$</td><td>0</td><td>0.01</td><td>0.21</td><td>0.31</td><td>0.51</td><td>0.53</td><td>0.83</td><td>1</td></tr></table></div>
</li><li>(iv) Among the support only $x=2$ is an even integer ($-3,-5$ are odd; $4.3,\pi,5.25$ are not integers). $P(X \text{ even})=P(X=2)=2m=0.2$.</li></ol><p><b>Answer: $m=0.1$; $P(X\le3.14)=0.51$; CDF as tabulated; $P(\text{even})=0.2$.</b></p><p><i>Marking: 2 + 3 + 3 + 2 (official key).</i></p>`},
    {q: String.raw`<b>CAT-1 F1, Q3.</b> <p>The joint pdf of $(X,Y)$ is $f(x,y)=25e^{-5(x+y)}$ for $x,y\ge0$ and $0$ otherwise. (a) Are $X$ and $Y$ independent? (b) Is $E(X\mid Y=5)=E(X)$? Justify. (c) Find $E[(X-\bar X)(Y-\bar Y)]$.</p>`, m: 10, ans: String.raw`<ol><li>(a) $f_X(x)=\int_0^\infty 25e^{-5x}e^{-5y}dy=25e^{-5x}\cdot\frac15=5e^{-5x},\ x\ge0$. By symmetry $f_Y(y)=5e^{-5y},\ y\ge0$.</li><li>$f_X(x)f_Y(y)=25e^{-5(x+y)}=f(x,y)$ for all $x,y$, so $X$ and $Y$ are <b>independent</b> (each is exponential with rate 5).</li><li>(b) Yes. $f(x\mid y)=f(x,y)/f_Y(y)=5e^{-5x}=f_X(x)$, so $E(X\mid Y=5)=\int_0^\infty 5xe^{-5x}dx=\frac15=E(X)$. Independence means knowing $Y$ does not change the distribution of $X$.</li><li>(c) $E[(X-\bar X)(Y-\bar Y)]=\text{Cov}(X,Y)$. Check: $E(XY)=E(X)E(Y)=\frac15\cdot\frac15=\frac1{25}$, so $\text{Cov}=\frac1{25}-\frac1{25}=0$.</li></ol><p><b>Answer: independent; $E(X|Y=5)=E(X)=0.2$; covariance $=0$.</b></p><p><i>Marking: 4 (marginals) + 1 (independence) + 2 (conditional mean) + 3 (covariance).</i></p>`},
    {q: String.raw`<b>CAT-1 F1, Q4.</b> <p>A large consignment of electrical bulbs contains 25% defective bulbs. A random sample of 10 bulbs is inspected. Find the probability that (i) exactly 3 are defective, (ii) at most 3 are defective, (iii) all are good. Also find the expected number of good bulbs in a sample of 120.</p>`, m: 10, ans: String.raw`<ol><li>$X$ = number of defectives in 10; $X\sim B(10,0.25)$, $P(X=x)=\binom{10}{x}(0.25)^x(0.75)^{10-x}$.</li><li>(i) $P(X=3)=120(0.25)^3(0.75)^7=0.2503$.</li><li>(ii) $P(X\le3)=0.0563+0.1877+0.2816+0.2503=0.7759$.</li><li>(iii) $P(X=0)=(0.75)^{10}=0.0563$.</li><li>Good bulbs in 120: $Y\sim B(120,0.75)$, $E(Y)=np=120\times0.75=90$.</li></ol><p><b>Answer: 0.2503, 0.7759, 0.0563; 90 good bulbs expected.</b></p><p><i>Marking: 2 (model) + 2 + 3 + 1 + 2.</i></p>`},
    {q: String.raw`<b>CAT-1 F1, Q5.</b> <p>(a) On average a machine produces 2 items per hour; the number produced follows a Poisson distribution. Find the probability that it produces at least 3 items in 3 hours. (6 marks)</p><p>(b) A dance class has 11 students, five named Gabriel. The master calls names at random (each call independent, equally likely to be any student) until he identifies a non-Gabriel. Find the probability that this happens on the 4th call. (4 marks)</p>`, m: 10, ans: String.raw`<ol><li>(a) Rate 2 per hour, so in 3 hours $\lambda=2\times3=6$. $P(X\ge3)=1-[P(0)+P(1)+P(2)]=1-e^{-6}(1+6+18)=1-25e^{-6}=1-0.0620=0.9380$.</li><li>(b) Each call is a Bernoulli trial with success "non-Gabriel", $p=\frac6{11}$, $q=\frac5{11}$. $X$ = call on which the first success occurs is geometric: $P(X=x)=q^{x-1}p$.</li><li>$P(X=4)=\left(\frac5{11}\right)^3\frac6{11}=\frac{750}{14641}=0.0512$.</li></ol><p><b>Answer: (a) $1-25e^{-6}=0.9380$; (b) $750/14641\approx0.0512$.</b></p><p><i>Marking: (a) 2 + 4; (b) 2 + 2.</i></p>`},
    {q: String.raw`<b>CAT-1 G1, Q1.</b> <p>A producer ships electronic components in lots of twenty. 60% of lots contain no defective component, 30% contain one and 10% contain two. A lot is picked, two components are selected at random and tested, and neither is defective. Find the probability that the lot contains (a) zero, (b) one, (c) two defective components.</p>`, m: 10, ans: String.raw`<ol><li>Let $A_0,A_1,A_2$ = lot has 0, 1, 2 defectives; $N$ = both tested items good. Sampling without replacement from 20:</li><li>$P(N|A_0)=1$, $P(N|A_1)=\binom{19}{2}/\binom{20}{2}=\frac{171}{190}=0.9$, $P(N|A_2)=\binom{18}{2}/\binom{20}{2}=\frac{153}{190}=0.8053$.</li><li>$P(N)=0.6(1)+0.3(0.9)+0.1(0.8053)=0.6+0.27+0.0805=0.9505$ $(=903/950)$.</li><li>(a) $P(A_0|N)=0.6/0.9505=0.6312$; (b) $P(A_1|N)=0.27/0.9505=0.2841$; (c) $P(A_2|N)=0.0805/0.9505=0.0847$. Check: $0.6312+0.2841+0.0847=1$.</li></ol><p><b>Answer: 0.6312, 0.2841, 0.0847 (exactly $190/301$, $171/602$, $51/602$).</b></p><p><i>Marking: 3 (likelihoods) + 2 (total probability) + 5 (three posteriors).</i></p>`},
    {q: String.raw`<b>CAT-1 G1, Q2.</b> <p>A discrete random variable $X$ has $f(x)=a,3a,5a,7a,9a,11a,13a,15a,17a$ for $x=0,1,\ldots,8$. (a) Find $a$. (b) Find $P(0.5&lt;X&lt;5.75\mid X&gt;2.5)$. (c) Find the CDF of $X$. (d) Find the least $\lambda$ with $P(X\le\lambda)&gt;\frac12$.</p>`, m: 10, ans: String.raw`<ol><li>(a) $a(1+3+\cdots+17)=81a=1$, so $a=\frac1{81}$ (sum of the first 9 odd numbers is $9^2$).</li><li>(b) $X&gt;2.5$ means $X\in\{3,\ldots,8\}$; $0.5&lt;X&lt;5.75$ means $X\in\{1,\ldots,5\}$. Intersection $\{3,4,5\}$. $P=\dfrac{(7+9+11)a}{(7+9+11+13+15+17)a}=\dfrac{27}{72}=\dfrac38=0.375$.</li><li>(c) $F(x)=\sum_{k\le x}(2k+1)a=\frac{(x+1)^2}{81}$ at $x=0,\ldots,8$ (constant between integers, 0 for $x&lt;0$):<div class="tw"><table><tr><th class="l">$x$</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th></tr><tr><td class="l">$F(x)$</td><td>$\frac{1}{81}$</td><td>$\frac{4}{81}$</td><td>$\frac{9}{81}$</td><td>$\frac{16}{81}$</td><td>$\frac{25}{81}$</td><td>$\frac{36}{81}$</td><td>$\frac{49}{81}$</td><td>$\frac{64}{81}$</td><td>1</td></tr></table></div>
</li><li>(d) $F(5)=\frac{36}{81}=0.444&lt;0.5$, $F(6)=\frac{49}{81}=0.605&gt;0.5$, so the least $\lambda$ is $6$.</li></ol><p><b>Answer: $a=1/81$; $3/8$; $F(x)=(x+1)^2/81$; $\lambda=6$.</b></p><p><i>Marking: 2 + 3 + 3 + 2.</i></p>`},
    {q: String.raw`<b>CAT-1 G1, Q3.</b> <p>A fast-food restaurant has a drive-through and a walk-in facility. On a random day let $X,Y$ be the proportions of time they are in use, with joint density $f(x,y)=\frac23(x+2y)$ for $0\le x\le1,\ 0\le y\le1$, and $0$ elsewhere. Find (a) the marginal density of $X$, (b) the marginal density of $Y$, (c) the covariance.</p>`, m: 10, ans: String.raw`<ol><li>(a) $g(x)=\int_0^1\frac23(x+2y)\,dy=\frac23(x+1)$, $0\le x\le1$.</li><li>(b) $h(y)=\int_0^1\frac23(x+2y)\,dx=\frac23\left(\frac12+2y\right)=\frac{1+4y}{3}$, $0\le y\le1$.</li><li>$E(X)=\int_0^1 x\cdot\frac23(x+1)dx=\frac23\left(\frac13+\frac12\right)=\frac59$; $E(Y)=\int_0^1 y\cdot\frac{1+4y}3dy=\frac13\left(\frac12+\frac43\right)=\frac{11}{18}$.</li><li>$E(XY)=\frac23\int_0^1\!\!\int_0^1(x^2y+2xy^2)\,dx\,dy=\frac23\left(\frac13\cdot\frac12+2\cdot\frac12\cdot\frac13\right)=\frac23\cdot\frac12=\frac13$.</li><li>(c) $\text{Cov}(X,Y)=\frac13-\frac59\cdot\frac{11}{18}=\frac{54}{162}-\frac{55}{162}=-\frac1{162}\approx-0.00617$.</li></ol><p><b>Answer: $g(x)=\frac23(x+1)$, $h(y)=\frac{1+4y}3$, $\text{Cov}=-1/162$.</b></p><p><i>Marking: 3 + 3 + 4 (means 2, E(XY) 1, covariance 1).</i></p>`},
    {q: String.raw`<b>CAT-1 G1, Q4.</b> <p>About 30% of all pipework failures in chemical plants are caused by operator error. (a) Find the probability that of the next 20 failures at least 10 are due to operator error. (b) Find the probability that no more than 4 of 20 are due to operator error. (c) For a particular plant, exactly 5 of 20 failures were due to operator error. Does the 30% figure apply to this plant? Comment.</p>`, m: 10, ans: String.raw`<ol><li>$X\sim B(20,0.3)$, $\mu=np=6$, $\sigma=\sqrt{npq}=\sqrt{4.2}=2.05$.</li><li>(a) $P(X\ge10)=1-P(X\le9)=1-0.9520=0.0480$.</li><li>(b) $P(X\le4)=0.0008+0.0068+0.0278+0.0716+0.1304=0.2375$.</li><li>(c) $P(X=5)=\binom{20}5(0.3)^5(0.7)^{15}=0.1789$ and $P(X\le5)=0.4164$. Five is within one standard deviation of the mean 6, so 5 out of 20 is a very ordinary outcome when $p=0.3$.</li><li>Conclusion: the data give no reason to doubt the 30% figure for this plant.</li></ol><p><b>Answer: (a) 0.0480; (b) 0.2375; (c) yes, 5 of 20 is consistent with 30% ($P(X\le5)=0.416$).</b></p><p><i>Marking: 4 + 3 + 3.</i></p>`},
    {q: String.raw`<b>CAT-1 G1, Q5.</b> <p>(a) The average number of field mice per acre in a 5-acre wheat field is estimated to be 12. Find the probability that fewer than 7 field mice are found (i) on a given acre; (ii) on 2 of the next 3 acres inspected. (5 marks)</p><p>(b) The probability that a student pilot passes the written test is 0.7. Find the probability that a given student passes (i) on the third try; (ii) before the fourth try. (5 marks)</p>`, m: 10, ans: String.raw`<ol><li>(a)(i) Mice on one acre: $X\sim\text{Poisson}(\lambda=12)$. $P(X&lt;7)=\sum_{x=0}^{6}e^{-12}\frac{12^x}{x!}=e^{-12}(1+12+72+288+864+2073.6+4147.2)=0.0458$.</li><li>(a)(ii) Each acre independently has $p=0.0458$. Number of such acres out of 3 is $B(3,0.0458)$: $\binom32(0.0458)^2(0.9542)=0.0060$.</li><li>(b) Tries until the first pass: geometric with $p=0.7$, $q=0.3$. (i) $P(X=3)=q^2p=0.09\times0.7=0.063$.</li><li>(ii) Before the fourth try means on try 1, 2 or 3: $P(X\le3)=1-q^3=1-0.027=0.973$.</li></ol><p><b>Answer: (a) 0.0458, 0.0060; (b) 0.063, 0.973.</b></p><p><i>Marking: (a) 3 + 2; (b) 2 + 3.</i></p>`},
  ],
  init: function (root) {
  var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
  function lf(n) { var s = 0; for (var i = 2; i <= n; i++) s += Math.log(i); return s; }
  function lc(n, k) { return lf(n) - lf(k) - lf(n - k); }
  q('go').addEventListener('click', function () {
    var m = q('m').value, n = parseInt(q('n').value, 10), p = parseFloat(q('p').value), k = parseInt(q('k').value, 10), o = q('o');
    var pmf, lo, mean, vr, hi;
    if (m === 'p') { if (!(p > 0)) { o.textContent = 'lambda must be positive'; return; } pmf = function (x) { return Math.exp(-p + x * Math.log(p) - lf(x)); }; lo = 0; hi = Math.max(k + 200, Math.ceil(p * 4 + 200)); mean = p; vr = p; }
    else {
      if (!(p > 0 && p < 1)) { o.textContent = 'p must be between 0 and 1'; return; }
      if (m === 'b') { if (!(n >= 1 && n <= 5000)) { o.textContent = 'n must be 1 to 5000'; return; } pmf = function (x) { return x > n ? 0 : Math.exp(lc(n, x) + x * Math.log(p) + (n - x) * Math.log(1 - p)); }; lo = 0; hi = n; mean = n * p; vr = n * p * (1 - p); }
      else if (m === 'g') { pmf = function (x) { return Math.pow(1 - p, x - 1) * p; }; lo = 1; hi = k + 5000; mean = 1 / p; vr = (1 - p) / (p * p); }
      else { if (!(n >= 1 && n <= 1000)) { o.textContent = 'r must be 1 to 1000'; return; } pmf = function (x) { return x < n ? 0 : Math.exp(lc(x - 1, n - 1) + n * Math.log(p) + (x - n) * Math.log(1 - p)); }; lo = n; hi = k + 20000; mean = n / p; vr = n * (1 - p) / (p * p); }
    }
    if (!(k >= 0) || isNaN(k)) { o.textContent = 'k must be a whole number'; return; }
    var eq = k < lo ? 0 : pmf(k), le = 0;
    for (var x = lo; x <= k; x++) le += pmf(x);
    if (le > 1) le = 1;
    var ge = 1 - le + eq;
    o.textContent = 'P(X = ' + k + ') = ' + eq.toFixed(6) + ' | P(X <= ' + k + ') = ' + le.toFixed(6) + ' | P(X >= ' + k + ') = ' + Math.max(0, ge).toFixed(6) + ' | mean = ' + mean.toFixed(4) + ', variance = ' + vr.toFixed(4);
  });
}
});
COURSE.lessons.push({
  id: 'm6-3',
  mod: 6,
  title: 'Real CAT-2 questions solved (F1 and F2, 2026-27)',
  min: 50,
  hy: true,
  html: String.raw`<p class="lead">Both 2026-27 CAT-2 papers (slots F1 and F2, 3 Oct 2026) solved: two questions on continuous distributions (normal, exponential, Weibull) and three hypothesis tests in each. Every statistic and table value was recomputed.</p>
<div class="box note"><p class="t">Where are correlation and regression?</p><p>Neither 2026-27 CAT-2 slot asked Module 4: both stopped at Module 3 (course outcomes CO2 and CO3 only). Real correlation and regression questions appear in the FAT (Q7 Spearman, Q8 regression lines), solved in the next lesson. The mock FAT has more.</p></div>
<div class="tw"><table><tr><th class="l">Template</th><th>CAT-2 F1</th><th>CAT-2 F2</th><th>Statistic</th></tr><tr><td class="l">Normal</td><td>Q1 find $\mu,\sigma$ from percentages</td><td>Q1 forward and backward</td><td>$z=(x-\mu)/\sigma$</td></tr><tr><td class="l">Exponential / Weibull</td><td>Q2 exponential, mean 120 days</td><td>Q2 Weibull, $\alpha=2\times10^{-8},\beta=2$</td><td>$F(x)=1-e^{-x/\theta}$, $1-e^{-\alpha x^\beta}$</td></tr><tr><td class="l">Two proportions</td><td>Q3 factories</td><td>Q3 networks (+ 95% CI)</td><td>$z=\dfrac{\hat p_1-\hat p_2}{\sqrt{\hat P\hat Q(\frac1{n_1}+\frac1{n_2})}}$</td></tr><tr><td class="l">Two means (small)</td><td>Q4 independent groups</td><td>Q4 paired (before/after)</td><td>pooled $t$, $n_1+n_2-2$ df / $t=\bar d/(s_d/\sqrt n)$</td></tr><tr><td class="l">Chi-square independence</td><td>Q5 $2\times2$</td><td>Q5 $3\times3$ at 1%</td><td>$\sum(O-E)^2/E$, $(r-1)(c-1)$ df</td></tr></table></div>
<h2>Part A: CAT-2 slot F1</h2>
<div class="box exam"><p class="t">CAT-2 F1, Q1 (10 marks)</p><p>In a normal distribution, 7% of the items are under 45 and 89% are under 73. What are the mean and standard deviation? What percentage of items are under 59?</p></div>
<div class="wex"><p class="lab">Model answer: CAT-2 F1 Q1</p>
<p class="sol">Solution</p>
<ol><li>$P(X&lt;45)=0.07\Rightarrow \frac{45-\mu}{\sigma}=z_{0.07}=-1.476$ (table: $-1.48$).</li><li>$P(X&lt;73)=0.89\Rightarrow \frac{73-\mu}{\sigma}=z_{0.89}=1.227$ (table: $1.23$).</li><li>Subtract: $73-45=28=(1.227+1.476)\sigma=2.703\sigma$, so $\sigma=10.36$. Then $\mu=45+1.476(10.36)=60.29$.</li><li>$P(X&lt;59)=P\!\left(Z&lt;\frac{59-60.29}{10.36}\right)=P(Z&lt;-0.125)=0.4503$.</li><li>With the rounded table values ($-1.48$, $1.23$) you get $\sigma=10.33$, $\mu=60.29$, the same 45%.</li></ol>
<p class="ans">Answer: $\mu\approx60.3$, $\sigma\approx10.4$; about 45% of items are under 59.</p><p class="ans">Marking: 3 (two equations) + 3 (solve) + 4 (percentage).</p></div>
<svg class="fig" viewBox="0 0 460 200" role="img" aria-label="Normal curve with mean 60.29 and sd 10.36. Red tail below 45 holds 7 percent; blue area below 59 holds 45 percent; green tail above 73 holds 11 percent.">
<text x="230" y="15" text-anchor="middle" font-size="12" class="t-mute">CAT-2 F1 Q1: N(60.29, 10.36^2)</text>
<path d="M30,166 L30,165.6 L36.2,165.4 L42.3,165.2 L48.5,164.9 L54.6,164.5 L60.8,164 L66.9,163.4 L73.1,162.5 L79.2,161.4 L85.4,160.1 L91.5,158.4 L97.7,156.4 L103.8,154 L110,151.1 L116.1,147.6 L122.3,143.6 L128.4,139.1 L134.6,133.9 L140.7,128.1 L146.9,121.7 L146.9,166 Z" class="f-red" stroke="none"/>
<path d="M30,166 L30,165.6 L36,165.4 L42,165.2 L48.1,164.9 L54.1,164.6 L60.1,164.1 L66.1,163.5 L72.2,162.7 L78.2,161.6 L84.2,160.4 L90.2,158.8 L96.2,156.9 L102.3,154.6 L108.3,151.9 L114.3,148.7 L120.3,145 L126.4,140.7 L132.4,135.8 L138.4,130.4 L144.4,124.4 L150.4,117.8 L156.5,110.8 L162.5,103.4 L168.5,95.7 L174.5,87.8 L180.6,79.9 L186.6,72.1 L192.6,64.6 L198.6,57.6 L204.6,51.3 L210.7,45.7 L216.7,41.2 L222.7,37.7 L228.7,35.5 L228.7,166 Z" class="f-blue" stroke="none"/>
<path d="M310.6,166 L310.6,104 L316.7,111.5 L322.8,118.6 L328.9,125.2 L335,131.2 L341.1,136.6 L347.2,141.5 L353.3,145.7 L359.4,149.4 L365.6,152.5 L371.7,155.2 L377.8,157.4 L383.9,159.3 L390,160.8 L396.1,162 L402.2,162.9 L408.3,163.7 L414.4,164.3 L420.6,164.7 L426.7,165.1 L432.8,165.3 L438.9,165.5 L445,165.7 L445,166 Z" class="f-green" stroke="none"/>
<line x1="30" y1="166" x2="445" y2="166" stroke="currentColor" stroke-width="1"/>
<path d="M30,165.6 L35.9,165.4 L41.9,165.2 L47.8,165 L53.7,164.6 L59.6,164.1 L65.6,163.5 L71.5,162.8 L77.4,161.8 L83.4,160.6 L89.3,159.1 L95.2,157.3 L101.1,155.1 L107.1,152.5 L113,149.4 L118.9,145.9 L124.9,141.8 L130.8,137.2 L136.7,132 L142.6,126.2 L148.6,119.9 L154.5,113.2 L160.4,106 L166.4,98.5 L172.3,90.8 L178.2,82.9 L184.1,75.2 L190.1,67.7 L196,60.6 L201.9,54 L207.9,48.2 L213.8,43.3 L219.7,39.3 L225.6,36.5 L231.6,34.9 L237.5,34.5 L243.4,35.4 L249.4,37.5 L255.3,40.8 L261.2,45.2 L267.1,50.5 L273.1,56.7 L279,63.5 L284.9,70.8 L290.9,78.4 L296.8,86.2 L302.7,94 L308.6,101.6 L314.6,109 L320.5,116 L326.4,122.6 L332.4,128.7 L338.3,134.2 L344.2,139.1 L350.1,143.6 L356.1,147.4 L362,150.8 L367.9,153.6 L373.9,156 L379.8,158.1 L385.7,159.7 L391.6,161.1 L397.6,162.2 L403.5,163.1 L409.4,163.8 L415.4,164.3 L421.3,164.8 L427.2,165.1 L433.1,165.3 L439.1,165.5 L445,165.7" fill="none" class="s-acc" stroke-width="2.2"/>
<line x1="59.2" y1="166" x2="59.2" y2="170" stroke="currentColor"/>
<text x="59.2" y="182" text-anchor="middle" font-size="11" fill="currentColor">30</text>
<line x1="236.3" y1="166" x2="236.3" y2="170" stroke="currentColor"/>
<text x="236.3" y="182" text-anchor="middle" font-size="11" fill="currentColor">mu=60.3</text>
<line x1="409.9" y1="166" x2="409.9" y2="170" stroke="currentColor"/>
<text x="409.9" y="182" text-anchor="middle" font-size="11" fill="currentColor">90</text>
<line x1="146.9" y1="166" x2="146.9" y2="28" class="s-red" stroke-width="1.6" stroke-dasharray="4 3"/>
<text x="146.9" y="26" text-anchor="middle" font-size="11" class="t-red">45 (7%)</text>
<line x1="228.7" y1="166" x2="228.7" y2="28" class="s-blue" stroke-width="1.6" stroke-dasharray="4 3"/>
<text x="228.7" y="26" text-anchor="middle" font-size="11" class="t-blue">59</text>
<line x1="310.6" y1="166" x2="310.6" y2="28" class="s-green" stroke-width="1.6" stroke-dasharray="4 3"/>
<text x="310.6" y="26" text-anchor="middle" font-size="11" class="t-green">73 (89% below)</text>

</svg>
<div class="box exam"><p class="t">CAT-2 F1, Q2 (10 marks)</p><p>The time a watch runs without having to be reset is exponential with mean 120 days. Find the probability that such a watch will (a) have to be reset in less than 24 days, (b) not have to be reset in at least 180 days.</p></div>
<div class="wex"><p class="lab">Model answer: CAT-2 F1 Q2</p>
<p class="sol">Solution</p>
<ol><li>$f(x)=\frac1{120}e^{-x/120}$, $x&gt;0$; $F(x)=1-e^{-x/120}$ (rate $\lambda=1/120$ per day).</li><li>(a) $P(X&lt;24)=1-e^{-24/120}=1-e^{-0.2}=1-0.8187=0.1813$.</li><li>(b) $P(X\ge180)=e^{-180/120}=e^{-1.5}=0.2231$.</li></ol>
<p class="ans">Answer: (a) 0.1813; (b) 0.2231.</p><p class="ans">Marking: 2 (pdf, parameter) + 4 + 4.</p></div>
<svg class="fig" viewBox="0 0 460 200" role="img" aria-label="Exponential density with mean 120 days. Amber area below 24 days is 0.1813; green area above 180 days is 0.2231.">
<text x="230" y="15" text-anchor="middle" font-size="12" class="t-mute">CAT-2 F1 Q2: exponential, mean 120 days</text>
<path d="M30,166 L30,34.5 L35.9,40.9 L41.9,47 L47.8,52.8 L53.7,58.4 L53.7,166 Z" class="f-amber" stroke="none"/>
<path d="M207.9,166 L207.9,136.7 L213.8,138.1 L219.7,139.5 L225.6,140.7 L231.6,142 L237.5,143.2 L243.4,144.3 L249.4,145.3 L255.3,146.3 L261.2,147.3 L267.1,148.2 L273.1,149.1 L279,149.9 L284.9,150.7 L290.9,151.4 L296.8,152.1 L302.7,152.8 L308.6,153.5 L314.6,154.1 L320.5,154.7 L326.4,155.2 L332.4,155.7 L338.3,156.2 L344.2,156.7 L350.1,157.2 L356.1,157.6 L362,158 L367.9,158.4 L373.9,158.8 L379.8,159.1 L385.7,159.5 L391.6,159.8 L397.6,160.1 L403.5,160.4 L409.4,160.6 L415.4,160.9 L421.3,161.2 L427.2,161.4 L433.1,161.6 L439.1,161.8 L445,162 L445,166 Z" class="f-green" stroke="none"/>
<line x1="30" y1="166" x2="445" y2="166" stroke="currentColor" stroke-width="1"/>
<path d="M30,34.5 L35.9,40.9 L41.9,47 L47.8,52.8 L53.7,58.4 L59.6,63.6 L65.6,68.6 L71.5,73.3 L77.4,77.9 L83.4,82.2 L89.3,86.3 L95.2,90.1 L101.1,93.8 L107.1,97.4 L113,100.7 L118.9,103.9 L124.9,106.9 L130.8,109.8 L136.7,112.5 L142.6,115.2 L148.6,117.6 L154.5,120 L160.4,122.2 L166.4,124.4 L172.3,126.4 L178.2,128.3 L184.1,130.2 L190.1,131.9 L196,133.6 L201.9,135.2 L207.9,136.7 L213.8,138.1 L219.7,139.5 L225.6,140.7 L231.6,142 L237.5,143.2 L243.4,144.3 L249.4,145.3 L255.3,146.3 L261.2,147.3 L267.1,148.2 L273.1,149.1 L279,149.9 L284.9,150.7 L290.9,151.4 L296.8,152.1 L302.7,152.8 L308.6,153.5 L314.6,154.1 L320.5,154.7 L326.4,155.2 L332.4,155.7 L338.3,156.2 L344.2,156.7 L350.1,157.2 L356.1,157.6 L362,158 L367.9,158.4 L373.9,158.8 L379.8,159.1 L385.7,159.5 L391.6,159.8 L397.6,160.1 L403.5,160.4 L409.4,160.6 L415.4,160.9 L421.3,161.2 L427.2,161.4 L433.1,161.6 L439.1,161.8 L445,162" fill="none" class="s-acc" stroke-width="2.2"/>
<line x1="30" y1="166" x2="30" y2="170" stroke="currentColor"/>
<text x="30" y="182" text-anchor="middle" font-size="11" fill="currentColor">0</text>
<line x1="148.6" y1="166" x2="148.6" y2="170" stroke="currentColor"/>
<text x="148.6" y="182" text-anchor="middle" font-size="11" fill="currentColor">mean 120</text>
<line x1="267.1" y1="166" x2="267.1" y2="170" stroke="currentColor"/>
<text x="267.1" y="182" text-anchor="middle" font-size="11" fill="currentColor">240</text>
<line x1="385.7" y1="166" x2="385.7" y2="170" stroke="currentColor"/>
<text x="385.7" y="182" text-anchor="middle" font-size="11" fill="currentColor">360</text>
<line x1="53.7" y1="166" x2="53.7" y2="28" class="s-amber" stroke-width="1.6" stroke-dasharray="4 3"/>
<text x="53.7" y="26" text-anchor="middle" font-size="11" class="t-amber">24 d</text>
<line x1="207.9" y1="166" x2="207.9" y2="28" class="s-green" stroke-width="1.6" stroke-dasharray="4 3"/>
<text x="207.9" y="26" text-anchor="middle" font-size="11" class="t-green">180 d</text>

</svg>
<div class="box exam"><p class="t">CAT-2 F1, Q3 (10 marks)</p><p>One thousand articles from a factory were examined and 30 were defective. 1500 similar articles from a second factory were examined and 300 were defective. Can it be concluded that the products of the first factory are inferior to the second? Use 5% level of significance.</p></div>
<div class="wex"><p class="lab">Model answer: CAT-2 F1 Q3</p>
<p class="sol">Solution</p>
<ol><li>$\hat p_1=30/1000=0.03$, $\hat p_2=300/1500=0.20$ (proportions defective).</li><li>$H_0:p_1=p_2$; $H_1:p_1&gt;p_2$ (first factory inferior means a higher defective rate). One-tailed, $\alpha=0.05$, $z_\alpha=1.645$.</li><li>Pooled $\hat P=\frac{30+300}{1000+1500}=0.132$, $\hat Q=0.868$. $SE=\sqrt{0.132(0.868)\left(\frac1{1000}+\frac1{1500}\right)}=\sqrt{0.114576\times0.0016667}=0.01382$.</li><li>$z=\dfrac{0.03-0.20}{0.01382}=-12.30$.</li><li>$z=-12.30&lt;1.645$, so $H_0$ is not rejected in favour of "first is inferior". In fact $|z|$ is huge in the other direction: the first factory has a significantly <b>lower</b> defective rate.</li></ol>
<p class="ans">Answer: $z=-12.30$; the first factory is not inferior (it is significantly better).</p><p class="ans">Marking: 2 (hypotheses) + 2 (pooled P) + 3 (z) + 1 (decision) + 2 (conclusion).</p></div>
<svg class="fig" viewBox="0 0 460 200" role="img" aria-label="Standard normal curve with right-tail rejection region beyond 1.645. The computed z of -12.3 lies far off the left end.">
<text x="230" y="15" text-anchor="middle" font-size="12" class="t-mute">One-tailed test, H1: p1 > p2. Computed z = -12.3 is far to the left (off the chart)</text>
<path d="M332.3,166 L332.3,132 L338.2,137.5 L344.2,142.3 L350.1,146.5 L356,150.1 L362,153.2 L367.9,155.8 L373.8,158 L379.8,159.7 L385.7,161.2 L391.6,162.3 L397.6,163.2 L403.5,163.9 L409.4,164.5 L415.3,164.9 L421.3,165.2 L427.2,165.4 L433.1,165.6 L439.1,165.7 L445,165.8 L445,166 Z" class="f-red" stroke="none"/>
<line x1="30" y1="166" x2="445" y2="166" stroke="currentColor" stroke-width="1"/>
<path d="M30,165.8 L35.9,165.7 L41.9,165.6 L47.8,165.4 L53.7,165.2 L59.6,164.9 L65.6,164.5 L71.5,163.9 L77.4,163.2 L83.4,162.3 L89.3,161.2 L95.2,159.8 L101.1,158 L107.1,155.8 L113,153.2 L118.9,150.2 L124.9,146.5 L130.8,142.3 L136.7,137.5 L142.6,132.1 L148.6,126 L154.5,119.4 L160.4,112.2 L166.4,104.6 L172.3,96.7 L178.2,88.5 L184.1,80.3 L190.1,72.3 L196,64.5 L201.9,57.3 L207.9,50.8 L213.8,45.2 L219.7,40.6 L225.6,37.3 L231.6,35.2 L237.5,34.5 L243.4,35.2 L249.4,37.3 L255.3,40.6 L261.2,45.2 L267.1,50.8 L273.1,57.3 L279,64.5 L284.9,72.3 L290.9,80.3 L296.8,88.5 L302.7,96.7 L308.6,104.6 L314.6,112.2 L320.5,119.4 L326.4,126 L332.4,132.1 L338.3,137.5 L344.2,142.3 L350.1,146.5 L356.1,150.2 L362,153.2 L367.9,155.8 L373.9,158 L379.8,159.8 L385.7,161.2 L391.6,162.3 L397.6,163.2 L403.5,163.9 L409.4,164.5 L415.4,164.9 L421.3,165.2 L427.2,165.4 L433.1,165.6 L439.1,165.7 L445,165.8" fill="none" class="s-acc" stroke-width="2.2"/>
<line x1="64.6" y1="166" x2="64.6" y2="170" stroke="currentColor"/>
<text x="64.6" y="182" text-anchor="middle" font-size="11" fill="currentColor">-3</text>
<line x1="237.5" y1="166" x2="237.5" y2="170" stroke="currentColor"/>
<text x="237.5" y="182" text-anchor="middle" font-size="11" fill="currentColor">0</text>
<line x1="410.4" y1="166" x2="410.4" y2="170" stroke="currentColor"/>
<text x="410.4" y="182" text-anchor="middle" font-size="11" fill="currentColor">3</text>
<line x1="332.3" y1="166" x2="332.3" y2="28" class="s-red" stroke-width="1.6" stroke-dasharray="4 3"/>
<text x="332.3" y="26" text-anchor="middle" font-size="11" class="t-red">1.645</text>

</svg>
<div class="box danger"><p class="t">Paper check</p><p>As printed, factory 1 has 3% defectives and factory 2 has 20%. Many textbook versions of this question have numbers where factory 1 is worse. Solve exactly what is printed, state $H_1$ clearly, and say in words what the sign of $z$ means. That earns full marks whichever way the data point.</p></div>
<div class="box exam"><p class="t">CAT-2 F1, Q4 (10 marks)</p><p>Two independent groups of 10 children were tested to find how many digits they could repeat from memory after hearing them.</p><div class="tw"><table><tr><th class="l">Group A</th><th>8</th><th>6</th><th>5</th><th>7</th><th>6</th><th>8</th><th>7</th><th>4</th><th>5</th><th>6</th></tr><tr><td class="l">Group B</td><td>10</td><td>6</td><td>7</td><td>8</td><td>6</td><td>9</td><td>7</td><td>6</td><td>7</td><td>7</td></tr></table></div>
<p>Is the difference between the mean scores of the two groups significant? (The paper gives $t_{0.025,18}=2.16$.)</p></div>
<div class="wex"><p class="lab">Model answer: CAT-2 F1 Q4</p>
<p class="sol">Solution</p>
<ol><li>$H_0:\mu_A=\mu_B$, $H_1:\mu_A\ne\mu_B$ (two-tailed), $\alpha=0.05$.</li><li>$\sum x_A=62$, $\bar x_A=6.2$, $\sum x_A^2=400$; $\sum x_B=73$, $\bar x_B=7.3$, $\sum x_B^2=549$.</li><li>$S_{AA}=400-\frac{62^2}{10}=15.6$, $S_{BB}=549-\frac{73^2}{10}=16.1$. Pooled $s_p^2=\frac{15.6+16.1}{18}=1.7611$, $s_p=1.3271$.</li><li>$t=\dfrac{6.2-7.3}{1.3271\sqrt{\frac1{10}+\frac1{10}}}=\dfrac{-1.1}{0.5935}=-1.853$, with $\nu=10+10-2=18$.</li><li>$|t|=1.853&lt;2.101$ (also $&lt;2.16$ as printed): do not reject $H_0$.</li></ol>
<p class="ans">Answer: $t=-1.85$; the difference between the group means is not significant at 5%.</p><p class="ans">Marking: 2 + 2 (means) + 3 (pooled s, t) + 1 + 2.</p></div>
<svg class="fig" viewBox="0 0 460 200" role="img" aria-label="t distribution with 18 df; two red rejection tails beyond plus and minus 2.101. The computed t of -1.85 falls inside the acceptance region.">
<text x="230" y="15" text-anchor="middle" font-size="12" class="t-mute">CAT-2 F1 Q4: t with 18 df, two-tailed 5%</text>
<path d="M30,166 L30,165.7 L36.2,165.6 L42.3,165.5 L48.5,165.3 L54.6,165.1 L60.8,164.8 L66.9,164.5 L73.1,164.1 L79.3,163.5 L85.4,162.8 L91.6,161.9 L97.7,160.7 L103.9,159.3 L110,157.6 L116.2,155.4 L122.4,152.8 L128.5,149.6 L128.5,166 Z" class="f-red" stroke="none"/>
<path d="M346.5,166 L346.5,149.6 L352.6,152.8 L358.8,155.4 L365,157.6 L371.1,159.3 L377.3,160.7 L383.4,161.9 L389.6,162.8 L395.7,163.5 L401.9,164.1 L408.1,164.5 L414.2,164.8 L420.4,165.1 L426.5,165.3 L432.7,165.5 L438.8,165.6 L445,165.7 L445,166 Z" class="f-red" stroke="none"/>
<line x1="30" y1="166" x2="445" y2="166" stroke="currentColor" stroke-width="1"/>
<path d="M30,165.7 L35.9,165.6 L41.9,165.5 L47.8,165.3 L53.7,165.1 L59.6,164.9 L65.6,164.6 L71.5,164.2 L77.4,163.7 L83.4,163 L89.3,162.2 L95.2,161.2 L101.1,160 L107.1,158.5 L113,156.6 L118.9,154.3 L124.9,151.6 L130.8,148.3 L136.7,144.5 L142.6,139.9 L148.6,134.7 L154.5,128.8 L160.4,122.2 L166.4,114.9 L172.3,106.9 L178.2,98.4 L184.1,89.6 L190.1,80.6 L196,71.7 L201.9,63.1 L207.9,55.2 L213.8,48.2 L219.7,42.4 L225.6,38.1 L231.6,35.4 L237.5,34.5 L243.4,35.4 L249.4,38.1 L255.3,42.4 L261.2,48.2 L267.1,55.2 L273.1,63.1 L279,71.7 L284.9,80.6 L290.9,89.6 L296.8,98.4 L302.7,106.9 L308.6,114.9 L314.6,122.2 L320.5,128.8 L326.4,134.7 L332.4,139.9 L338.3,144.5 L344.2,148.3 L350.1,151.6 L356.1,154.3 L362,156.6 L367.9,158.5 L373.9,160 L379.8,161.2 L385.7,162.2 L391.6,163 L397.6,163.7 L403.5,164.2 L409.4,164.6 L415.4,164.9 L421.3,165.1 L427.2,165.3 L433.1,165.5 L439.1,165.6 L445,165.7" fill="none" class="s-acc" stroke-width="2.2"/>
<line x1="81.9" y1="166" x2="81.9" y2="170" stroke="currentColor"/>
<text x="81.9" y="182" text-anchor="middle" font-size="11" fill="currentColor">-3</text>
<line x1="237.5" y1="166" x2="237.5" y2="170" stroke="currentColor"/>
<text x="237.5" y="182" text-anchor="middle" font-size="11" fill="currentColor">0</text>
<line x1="393.1" y1="166" x2="393.1" y2="170" stroke="currentColor"/>
<text x="393.1" y="182" text-anchor="middle" font-size="11" fill="currentColor">3</text>
<line x1="128.5" y1="166" x2="128.5" y2="28" class="s-red" stroke-width="1.6" stroke-dasharray="4 3"/>
<text x="128.5" y="26" text-anchor="middle" font-size="11" class="t-red">-2.101</text>
<line x1="346.5" y1="166" x2="346.5" y2="28" class="s-red" stroke-width="1.6" stroke-dasharray="4 3"/>
<text x="346.5" y="26" text-anchor="middle" font-size="11" class="t-red">2.101</text>
<line x1="141.4" y1="166" x2="141.4" y2="28" class="s-blue" stroke-width="1.6" stroke-dasharray="4 3"/>
<text x="141.4" y="60" text-anchor="middle" font-size="11" class="t-blue">t = -1.85</text>

</svg>
<div class="box exam"><p class="t">CAT-2 F1, Q5 (10 marks)</p><p>In an investigation of machine performance the following results were obtained:</p><div class="tw"><table><tr><th class="l"></th><th>Non-defective</th><th>Defective</th></tr><tr><td class="l">Machine A</td><td>375</td><td>17</td></tr><tr><td class="l">Machine B</td><td>450</td><td>22</td></tr></table></div>
<p>Using the chi-square test, test whether there is any significant difference in the performance of the two machines at 5% level.</p></div>
<div class="wex"><p class="lab">Model answer: CAT-2 F1 Q5</p>
<p class="sol">Solution</p>
<ol><li>$H_0$: performance (defective or not) is independent of the machine. $H_1$: it depends on the machine.</li><li>Totals: rows 392, 472; columns 825, 39; $N=864$. $E_{ij}=\frac{R_iC_j}{N}$:<div class="tw"><table><tr><th class="l"></th><th>Non-def. O / E</th><th>Def. O / E</th></tr><tr><td class="l">A</td><td>375 / 374.31</td><td>17 / 17.69</td></tr><tr><td class="l">B</td><td>450 / 450.69</td><td>22 / 21.31</td></tr></table></div>
</li><li>$\chi^2=\frac{0.694^2}{374.31}+\frac{0.694^2}{17.69}+\frac{0.694^2}{450.69}+\frac{0.694^2}{21.31}=0.0013+0.0272+0.0011+0.0226=0.0522$.</li><li>Shortcut for $2\times2$: $\chi^2=\dfrac{N(ad-bc)^2}{R_1R_2C_1C_2}=\dfrac{864(375\cdot22-17\cdot450)^2}{392\cdot472\cdot825\cdot39}=0.0522$.</li><li>$\nu=(2-1)(2-1)=1$, $\chi^2_{0.05,1}=3.841$. $0.0522&lt;3.841$: do not reject $H_0$.</li></ol>
<p class="ans">Answer: $\chi^2=0.052$; no significant difference in the performance of the two machines.</p><p class="ans">Marking: 2 + 3 (expected) + 2 ($\chi^2$) + 1 + 2.</p></div>
<div class="box tip"><p class="t">Exam tip</p><p>In a $2\times2$ table every $|O-E|$ is the same (here 0.694). If yours are not equal, an expected frequency is wrong. Some books apply Yates correction for $2\times2$ tables; it would give 0.004, the same conclusion. Use it only if your faculty asks.</p></div>
<h2>Part B: CAT-2 slot F2 (official key uploaded)</h2>
<div class="box exam"><p class="t">CAT-2 F2, Q1 (10 marks)</p><p>The time a software system needs to complete a transaction is normal with mean 18 s and sd 4 s. (a) What proportion of transactions take between 15 and 22 s? (b) The company wants to identify the fastest 10% of transactions: find the maximum time for a transaction to be in this group. (c) If 1000 transactions are processed independently, estimate how many take more than 25 s. (d) A manager claims a transaction taking 25 s is "extremely unusual". Comment using your result.</p></div>
<div class="wex"><p class="lab">Model answer: CAT-2 F2 Q1</p>
<p class="sol">Solution</p>
<ol><li>(a) $z_1=\frac{15-18}4=-0.75$, $z_2=\frac{22-18}4=1$. $P=\Phi(1)-\Phi(-0.75)=0.8413-0.2266=0.6147$.</li><li>(b) $P(X&lt;x)=0.10\Rightarrow z=-1.2816$; $x=18+4(-1.2816)=12.87$ s.</li><li>(c) $z=\frac{25-18}4=1.75$, $P(X&gt;25)=1-0.9599=0.0401$; expected count $1000\times0.0401\approx40$.</li><li>(d) Only about 4% of transactions take longer than 25 s, so 25 s is uncommon. But $z=1.75$ is less than 2 standard deviations from the mean and about 40 in every 1000 transactions are this slow, so "extremely unusual" overstates it; "unusually slow" is fair.</li></ol>
<p class="ans">Answer: 0.6147; 12.87 s; about 40 transactions; uncommon (4%) but not extreme.</p><p class="ans">Marking: 2 + 2 + 3 + 3 (official key).</p></div>
<svg class="fig" viewBox="0 0 460 200" role="img" aria-label="Normal curve mean 18 sd 4. Green: fastest 10 percent below 12.87 s. Blue: 15 to 22 s, 0.6147. Red: above 25 s, 0.0401.">
<text x="230" y="15" text-anchor="middle" font-size="12" class="t-mute">CAT-2 F2 Q1: N(18, 4^2) seconds</text>
<path d="M193,166 L193,66.8 L199.1,59.4 L205.2,52.6 L211.3,46.7 L217.4,41.8 L223.6,38.1 L229.7,35.7 L235.8,34.6 L241.9,34.9 L248,36.5 L254.1,39.6 L260.2,43.8 L266.3,49.1 L272.4,55.4 L278.5,62.5 L284.6,70.1 L290.7,78.1 L296.8,86.3 L296.8,166 Z" class="f-blue" stroke="none"/>
<path d="M341.2,166 L341.2,137.6 L347.4,142.4 L353.5,146.6 L359.6,150.2 L365.7,153.3 L371.8,155.9 L377.9,158 L384,159.8 L390.1,161.2 L396.2,162.3 L402.3,163.2 L408.4,163.9 L414.5,164.5 L420.6,164.9 L426.7,165.2 L432.8,165.4 L438.9,165.6 L445,165.7 L445,166 Z" class="f-red" stroke="none"/>
<path d="M30,166 L30,165.7 L36,165.6 L42,165.4 L47.9,165.2 L53.9,164.9 L59.9,164.5 L65.9,164 L71.8,163.4 L77.8,162.5 L83.8,161.4 L89.8,160.1 L95.7,158.5 L101.7,156.5 L107.7,154 L113.7,151.2 L119.6,147.8 L125.6,143.8 L131.6,139.3 L137.6,134.2 L143.5,128.6 L149.5,122.3 L155.5,115.5 L161.5,108.2 L161.5,166 Z" class="f-green" stroke="none"/>
<line x1="30" y1="166" x2="445" y2="166" stroke="currentColor" stroke-width="1"/>
<path d="M30,165.7 L35.9,165.6 L41.9,165.4 L47.8,165.2 L53.7,164.9 L59.6,164.5 L65.6,164 L71.5,163.4 L77.4,162.6 L83.4,161.5 L89.3,160.2 L95.2,158.6 L101.1,156.7 L107.1,154.3 L113,151.5 L118.9,148.2 L124.9,144.4 L130.8,140 L136.7,135 L142.6,129.4 L148.6,123.3 L154.5,116.7 L160.4,109.5 L166.4,102 L172.3,94.2 L178.2,86.3 L184.1,78.3 L190.1,70.5 L196,63.1 L201.9,56.2 L207.9,50 L213.8,44.6 L219.7,40.3 L225.6,37.1 L231.6,35.2 L237.5,34.5 L243.4,35.2 L249.4,37.1 L255.3,40.3 L261.2,44.6 L267.1,50 L273.1,56.2 L279,63.1 L284.9,70.5 L290.9,78.3 L296.8,86.3 L302.7,94.2 L308.6,102 L314.6,109.5 L320.5,116.7 L326.4,123.3 L332.4,129.4 L338.3,135 L344.2,140 L350.1,144.4 L356.1,148.2 L362,151.5 L367.9,154.3 L373.9,156.7 L379.8,158.6 L385.7,160.2 L391.6,161.5 L397.6,162.6 L403.5,163.4 L409.4,164 L415.4,164.5 L421.3,164.9 L427.2,165.2 L433.1,165.4 L439.1,165.6 L445,165.7" fill="none" class="s-acc" stroke-width="2.2"/>
<line x1="59.6" y1="166" x2="59.6" y2="170" stroke="currentColor"/>
<text x="59.6" y="182" text-anchor="middle" font-size="11" fill="currentColor">6</text>
<line x1="237.5" y1="166" x2="237.5" y2="170" stroke="currentColor"/>
<text x="237.5" y="182" text-anchor="middle" font-size="11" fill="currentColor">18</text>
<line x1="415.4" y1="166" x2="415.4" y2="170" stroke="currentColor"/>
<text x="415.4" y="182" text-anchor="middle" font-size="11" fill="currentColor">30</text>
<line x1="161.5" y1="166" x2="161.5" y2="28" class="s-green" stroke-width="1.6" stroke-dasharray="4 3"/>
<text x="161.5" y="26" text-anchor="middle" font-size="11" class="t-green">12.87</text>
<line x1="193" y1="166" x2="193" y2="28" class="s-blue" stroke-width="1.6" stroke-dasharray="4 3"/>
<text x="193" y="26" text-anchor="middle" font-size="11" class="t-blue">15</text>
<line x1="296.8" y1="166" x2="296.8" y2="28" class="s-blue" stroke-width="1.6" stroke-dasharray="4 3"/>
<text x="296.8" y="26" text-anchor="middle" font-size="11" class="t-blue">22</text>
<line x1="341.2" y1="166" x2="341.2" y2="28" class="s-red" stroke-width="1.6" stroke-dasharray="4 3"/>
<text x="341.2" y="26" text-anchor="middle" font-size="11" class="t-red">25</text>

</svg>
<div class="box note"><p class="t">About part (d)</p><p>The official key simply says 4.01% is "relatively uncommon", so the statement is consistent with the model. Quoting the probability and the z-score, as above, is what earns the 3 marks.</p></div>
<div class="box exam"><p class="t">CAT-2 F2, Q2 (10 marks)</p><p>The time in hours between critical software failures is Weibull with pdf $f(x)=\alpha\beta x^{\beta-1}e^{-\alpha x^\beta}$, $x&gt;0$, where $\alpha=2\times10^{-8}$ and $\beta=2$. (a) Find the probability that a failure occurs within 3000 hours. (b) Find the probability it occurs between 3000 and 5000 hours. (c) Estimate the mean time between critical failures.</p></div>
<div class="wex"><p class="lab">Model answer: CAT-2 F2 Q2</p>
<p class="sol">Solution</p>
<ol><li>CDF: $F(x)=1-e^{-\alpha x^\beta}$.</li><li>(a) $\alpha(3000)^2=2\times10^{-8}\times9\times10^6=0.18$; $F(3000)=1-e^{-0.18}=1-0.8353=0.1647$.</li><li>(b) $\alpha(5000)^2=0.5$; $P=F(5000)-F(3000)=e^{-0.18}-e^{-0.5}=0.8353-0.6065=0.2288$.</li><li>(c) $E(X)=\alpha^{-1/\beta}\,\Gamma\!\left(1+\frac1\beta\right)=(2\times10^{-8})^{-1/2}\,\Gamma(1.5)=7071.07\times\frac{\sqrt\pi}2=7071.07\times0.8862=6266.6$ h.</li></ol>
<p class="ans">Answer: 0.1647; 0.2288; mean $\approx6267$ hours.</p><p class="ans">Marking: 3 + 3 + 4 (official key).</p></div>
<svg class="fig" viewBox="0 0 460 200" role="img" aria-label="Weibull density with alpha 2e-8 and beta 2. Amber area below 3000 hours is 0.1647; blue area from 3000 to 5000 is 0.2288; the mean is 6267 hours.">
<text x="230" y="15" text-anchor="middle" font-size="12" class="t-mute">CAT-2 F2 Q2: Weibull, alpha = 2e-8, beta = 2</text>
<path d="M30,166 L30,166 L36,156 L42,146.1 L48,136.3 L53.9,126.7 L59.9,117.3 L65.9,108.2 L71.9,99.5 L77.9,91.2 L83.9,83.4 L89.9,76.1 L95.8,69.2 L101.8,63 L107.8,57.4 L107.8,166 Z" class="f-amber" stroke="none"/>
<path d="M107.8,166 L107.8,57.4 L114.3,51.9 L120.8,47.2 L127.3,43.3 L133.8,40.1 L140.2,37.6 L146.7,35.9 L153.2,34.8 L159.7,34.5 L159.7,166 Z" class="f-blue" stroke="none"/>
<line x1="30" y1="166" x2="445" y2="166" stroke="currentColor" stroke-width="1"/>
<path d="M30,166 L35.9,156.1 L41.9,146.3 L47.8,136.5 L53.7,127 L59.6,117.7 L65.6,108.7 L71.5,100.1 L77.4,91.8 L83.4,84 L89.3,76.7 L95.2,69.9 L101.1,63.7 L107.1,58 L113,53 L118.9,48.5 L124.9,44.7 L130.8,41.4 L136.7,38.8 L142.6,36.9 L148.6,35.5 L154.5,34.7 L160.4,34.5 L166.4,34.9 L172.3,35.7 L178.2,37.1 L184.1,38.9 L190.1,41.1 L196,43.7 L201.9,46.6 L207.9,49.9 L213.8,53.5 L219.7,57.2 L225.6,61.2 L231.6,65.3 L237.5,69.6 L243.4,73.9 L249.4,78.3 L255.3,82.7 L261.2,87.1 L267.1,91.5 L273.1,95.8 L279,100.1 L284.9,104.3 L290.9,108.3 L296.8,112.3 L302.7,116 L308.6,119.7 L314.6,123.2 L320.5,126.5 L326.4,129.6 L332.4,132.6 L338.3,135.4 L344.2,138.1 L350.1,140.6 L356.1,142.9 L362,145.1 L367.9,147.1 L373.9,148.9 L379.8,150.6 L385.7,152.2 L391.6,153.6 L397.6,154.9 L403.5,156.1 L409.4,157.2 L415.4,158.2 L421.3,159.1 L427.2,159.9 L433.1,160.6 L439.1,161.3 L445,161.9" fill="none" class="s-acc" stroke-width="2.2"/>
<line x1="30" y1="166" x2="30" y2="170" stroke="currentColor"/>
<text x="30" y="182" text-anchor="middle" font-size="11" fill="currentColor">0</text>
<line x1="237.5" y1="166" x2="237.5" y2="170" stroke="currentColor"/>
<text x="237.5" y="182" text-anchor="middle" font-size="11" fill="currentColor">8000</text>
<line x1="445" y1="166" x2="445" y2="170" stroke="currentColor"/>
<text x="445" y="182" text-anchor="middle" font-size="11" fill="currentColor">16000 h</text>
<line x1="107.8" y1="166" x2="107.8" y2="28" class="s-amber" stroke-width="1.6" stroke-dasharray="4 3"/>
<text x="107.8" y="26" text-anchor="middle" font-size="11" class="t-amber">3000</text>
<line x1="159.7" y1="166" x2="159.7" y2="28" class="s-blue" stroke-width="1.6" stroke-dasharray="4 3"/>
<text x="159.7" y="26" text-anchor="middle" font-size="11" class="t-blue">5000</text>
<line x1="192.5" y1="166" x2="192.5" y2="28" class="s-purple" stroke-width="1.6" stroke-dasharray="4 3"/>
<text x="192.5" y="52" text-anchor="middle" font-size="11" class="t-purple">mean 6267</text>

</svg>
<div class="box warn"><p class="t">Common mistake</p><p>Mixing the two Weibull forms. This paper uses $f=\alpha\beta x^{\beta-1}e^{-\alpha x^\beta}$ (Walpole/Miller form), so the mean is $\alpha^{-1/\beta}\Gamma(1+1/\beta)$. In the scale form $f=\frac\beta\eta(\frac x\eta)^{\beta-1}e^{-(x/\eta)^\beta}$ the mean is $\eta\Gamma(1+1/\beta)$, with $\eta=\alpha^{-1/\beta}$. Always copy the pdf the question gives.</p></div>
<div class="box exam"><p class="t">CAT-2 F2, Q3 (10 marks)</p><p>A software company claims the proportion of successful downloads is the same for two network environments. Network A: 800 downloads, 664 successful. Network B: 700 downloads, 546 successful. At 5% level test whether the proportions differ significantly, and find the 95% confidence interval for the difference of the two population proportions.</p></div>
<div class="wex"><p class="lab">Model answer: CAT-2 F2 Q3</p>
<p class="sol">Solution</p>
<ol><li>$\hat p_1=664/800=0.83$, $\hat p_2=546/700=0.78$. $H_0:p_1=p_2$, $H_1:p_1\ne p_2$.</li><li>Pooled $\hat P=\frac{664+546}{1500}=\frac{1210}{1500}=0.8067$, $\hat Q=0.1933$.</li><li>$z=\dfrac{0.83-0.78}{\sqrt{0.8067(0.1933)\left(\frac1{800}+\frac1{700}\right)}}=\dfrac{0.05}{0.02044}=2.45$.</li><li>$|z|=2.45&gt;1.96$: reject $H_0$. The success proportions differ significantly.</li><li>95% CI (unpooled SE): $SE=\sqrt{\frac{0.83(0.17)}{800}+\frac{0.78(0.22)}{700}}=0.02053$; $0.05\pm1.96(0.02053)=0.05\pm0.0402=(0.0098,\ 0.0902)$.</li></ol>
<p class="ans">Answer: $z=2.45$, significant; $0.0098&lt;p_1-p_2&lt;0.0902$ (the interval excludes 0, agreeing with the test).</p><p class="ans">Marking: 1 + 2 + 3 + 1 + 3 (official key).</p></div>
<svg class="fig" viewBox="0 0 460 200" role="img" aria-label="Standard normal with two red rejection tails beyond plus and minus 1.96; the computed z of 2.45 lies in the right rejection tail.">
<text x="230" y="15" text-anchor="middle" font-size="12" class="t-mute">CAT-2 F2 Q3: two-tailed 5% test, z = 2.45 falls in the rejection region</text>
<path d="M30,166 L30,165.8 L36.3,165.7 L42.6,165.6 L48.9,165.4 L55.2,165.1 L61.5,164.8 L67.8,164.3 L74.1,163.6 L80.4,162.8 L86.7,161.7 L93,160.3 L99.3,158.6 L105.6,156.4 L111.9,153.7 L118.2,150.5 L124.5,146.7 L124.5,166 Z" class="f-red" stroke="none"/>
<path d="M350.5,166 L350.5,146.7 L356.8,150.5 L363.1,153.7 L369.4,156.4 L375.7,158.6 L382,160.3 L388.3,161.7 L394.6,162.8 L400.9,163.6 L407.2,164.3 L413.5,164.8 L419.8,165.1 L426.1,165.4 L432.4,165.6 L438.7,165.7 L445,165.8 L445,166 Z" class="f-red" stroke="none"/>
<line x1="30" y1="166" x2="445" y2="166" stroke="currentColor" stroke-width="1"/>
<path d="M30,165.8 L35.9,165.7 L41.9,165.6 L47.8,165.4 L53.7,165.2 L59.6,164.9 L65.6,164.5 L71.5,163.9 L77.4,163.2 L83.4,162.3 L89.3,161.2 L95.2,159.8 L101.1,158 L107.1,155.8 L113,153.2 L118.9,150.2 L124.9,146.5 L130.8,142.3 L136.7,137.5 L142.6,132.1 L148.6,126 L154.5,119.4 L160.4,112.2 L166.4,104.6 L172.3,96.7 L178.2,88.5 L184.1,80.3 L190.1,72.3 L196,64.5 L201.9,57.3 L207.9,50.8 L213.8,45.2 L219.7,40.6 L225.6,37.3 L231.6,35.2 L237.5,34.5 L243.4,35.2 L249.4,37.3 L255.3,40.6 L261.2,45.2 L267.1,50.8 L273.1,57.3 L279,64.5 L284.9,72.3 L290.9,80.3 L296.8,88.5 L302.7,96.7 L308.6,104.6 L314.6,112.2 L320.5,119.4 L326.4,126 L332.4,132.1 L338.3,137.5 L344.2,142.3 L350.1,146.5 L356.1,150.2 L362,153.2 L367.9,155.8 L373.9,158 L379.8,159.8 L385.7,161.2 L391.6,162.3 L397.6,163.2 L403.5,163.9 L409.4,164.5 L415.4,164.9 L421.3,165.2 L427.2,165.4 L433.1,165.6 L439.1,165.7 L445,165.8" fill="none" class="s-acc" stroke-width="2.2"/>
<line x1="64.6" y1="166" x2="64.6" y2="170" stroke="currentColor"/>
<text x="64.6" y="182" text-anchor="middle" font-size="11" fill="currentColor">-3</text>
<line x1="237.5" y1="166" x2="237.5" y2="170" stroke="currentColor"/>
<text x="237.5" y="182" text-anchor="middle" font-size="11" fill="currentColor">0</text>
<line x1="410.4" y1="166" x2="410.4" y2="170" stroke="currentColor"/>
<text x="410.4" y="182" text-anchor="middle" font-size="11" fill="currentColor">3</text>
<line x1="124.5" y1="166" x2="124.5" y2="28" class="s-red" stroke-width="1.6" stroke-dasharray="4 3"/>
<text x="124.5" y="26" text-anchor="middle" font-size="11" class="t-red">-1.96</text>
<line x1="350.5" y1="166" x2="350.5" y2="28" class="s-red" stroke-width="1.6" stroke-dasharray="4 3"/>
<text x="350.5" y="26" text-anchor="middle" font-size="11" class="t-red">1.96</text>
<line x1="378.7" y1="166" x2="378.7" y2="28" class="s-blue" stroke-width="1.6" stroke-dasharray="4 3"/>
<text x="378.7" y="60" text-anchor="middle" font-size="11" class="t-blue">z=2.45</text>

</svg>
<div class="box exam"><p class="t">CAT-2 F2, Q4 (10 marks)</p><p>The processing time (ms) of a program is measured before and after an optimisation for 10 test runs:</p><div class="tw"><table><tr><th class="l">Run</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th></tr><tr><td class="l">Before</td><td>52</td><td>48</td><td>55</td><td>50</td><td>47</td><td>53</td><td>51</td><td>49</td><td>54</td><td>50</td></tr><tr><td class="l">After</td><td>48</td><td>46</td><td>51</td><td>47</td><td>45</td><td>49</td><td>48</td><td>46</td><td>50</td><td>47</td></tr></table></div>
<p>At 5% level, test whether the optimisation has significantly reduced the mean processing time.</p></div>
<div class="wex"><p class="lab">Model answer: CAT-2 F2 Q4</p>
<p class="sol">Solution</p>
<ol><li>Same runs measured twice: paired test. $d=\text{Before}-\text{After}$: $4,2,4,3,2,4,3,3,4,3$.</li><li>$H_0:\mu_d=0$, $H_1:\mu_d&gt;0$ (reduced), one-tailed.</li><li>$\sum d=32$, $\bar d=3.2$; $\sum d^2=108$, $s_d^2=\frac{108-32^2/10}{9}=\frac{5.6}9=0.6222$, $s_d=0.7888$.</li><li>$t=\dfrac{\bar d}{s_d/\sqrt n}=\dfrac{3.2}{0.7888/\sqrt{10}}=\dfrac{3.2}{0.2494}=12.83$, $\nu=9$.</li><li>$t_{0.05,9}=1.833$. $12.83&gt;1.833$: reject $H_0$.</li></ol>
<p class="ans">Answer: $t=12.83$; the optimisation significantly reduced the mean processing time.</p><p class="ans">Marking: 2 + 2 + 3 + 1 + 2 (official key).</p></div>
<div class="box warn"><p class="t">Common mistake</p><p>Treating before/after data as two independent samples. That gives $t\approx3.15$ here and throws away the pairing; the examiner awards the method marks only for the paired test.</p></div>
<div class="box exam"><p class="t">CAT-2 F2, Q5 (10 marks)</p><p>A company investigates whether the programming language is associated with the performance level of an application (200 projects):</p><div class="tw"><table><tr><th class="l">Language</th><th>High</th><th>Medium</th><th>Low</th><th>Total</th></tr><tr><td class="l">Python</td><td>30</td><td>35</td><td>15</td><td>80</td></tr><tr><td class="l">JavaScript</td><td>35</td><td>25</td><td>10</td><td>70</td></tr><tr><td class="l">Rust</td><td>25</td><td>15</td><td>10</td><td>50</td></tr><tr><td class="l">Total</td><td>90</td><td>75</td><td>35</td><td>200</td></tr></table></div>
<p>At 1% level, test whether language and performance level are independent.</p></div>
<div class="wex"><p class="lab">Model answer: CAT-2 F2 Q5</p>
<p class="sol">Solution</p>
<ol><li>$H_0$: language and performance are independent; $H_1$: they are associated.</li><li>Expected $E=\frac{RC}{N}$:<div class="tw"><table><tr><th class="l"></th><th>High</th><th>Medium</th><th>Low</th></tr><tr><td class="l">Python</td><td>36</td><td>30</td><td>14</td></tr><tr><td class="l">JavaScript</td><td>31.5</td><td>26.25</td><td>12.25</td></tr><tr><td class="l">Rust</td><td>22.5</td><td>18.75</td><td>8.75</td></tr></table></div>
</li><li>$\chi^2=1.0000+0.8333+0.0714+0.3889+0.0595+0.4133+0.2778+0.7500+0.1786=3.973$.</li><li>$\nu=(3-1)(3-1)=4$, $\chi^2_{0.01,4}=13.277$. $3.973&lt;13.277$: do not reject $H_0$.</li></ol>
<p class="ans">Answer: $\chi^2=3.97$; no evidence of association at 1%.</p><p class="ans">Marking: 2 + 3 + 2 + 1 + 2 (official key).</p></div>
<svg class="fig" viewBox="0 0 460 200" role="img" aria-label="Chi-square density with 4 df; red rejection region beyond 13.277 at the 1 percent level. The computed 3.97 lies well inside the acceptance region.">
<text x="230" y="15" text-anchor="middle" font-size="12" class="t-mute">CAT-2 F2 Q5: chi-square, 4 df, 1% level</text>
<path d="M336.1,166 L336.1,162.9 L342.2,163.2 L348.2,163.5 L354.3,163.8 L360.3,164 L366.4,164.2 L372.4,164.4 L378.5,164.6 L384.5,164.7 L390.6,164.9 L396.6,165 L402.7,165.1 L408.7,165.2 L414.8,165.3 L420.8,165.4 L426.9,165.4 L432.9,165.5 L439,165.6 L445,165.6 L445,166 Z" class="f-red" stroke="none"/>
<line x1="30" y1="166" x2="445" y2="166" stroke="currentColor" stroke-width="1"/>
<path d="M30,166 L35.9,125.6 L41.9,94.9 L47.8,72.2 L53.7,56.1 L59.6,45.1 L65.6,38.5 L71.5,35.2 L77.4,34.5 L83.4,35.9 L89.3,38.9 L95.2,43.1 L101.1,48.1 L107.1,53.7 L113,59.6 L118.9,65.8 L124.9,72 L130.8,78.2 L136.7,84.2 L142.6,90.1 L148.6,95.7 L154.5,101.1 L160.4,106.2 L166.4,111.1 L172.3,115.6 L178.2,119.8 L184.1,123.8 L190.1,127.4 L196,130.8 L201.9,134 L207.9,136.9 L213.8,139.5 L219.7,142 L225.6,144.2 L231.6,146.3 L237.5,148.1 L243.4,149.8 L249.4,151.4 L255.3,152.8 L261.2,154.1 L267.1,155.3 L273.1,156.3 L279,157.3 L284.9,158.1 L290.9,158.9 L296.8,159.6 L302.7,160.3 L308.6,160.9 L314.6,161.4 L320.5,161.9 L326.4,162.3 L332.4,162.7 L338.3,163 L344.2,163.3 L350.1,163.6 L356.1,163.9 L362,164.1 L367.9,164.3 L373.9,164.5 L379.8,164.6 L385.7,164.8 L391.6,164.9 L397.6,165 L403.5,165.1 L409.4,165.2 L415.4,165.3 L421.3,165.4 L427.2,165.4 L433.1,165.5 L439.1,165.6 L445,165.6" fill="none" class="s-acc" stroke-width="2.2"/>
<line x1="30" y1="166" x2="30" y2="170" stroke="currentColor"/>
<text x="30" y="182" text-anchor="middle" font-size="11" fill="currentColor">0</text>
<line x1="145.3" y1="166" x2="145.3" y2="170" stroke="currentColor"/>
<text x="145.3" y="182" text-anchor="middle" font-size="11" fill="currentColor">5</text>
<line x1="260.6" y1="166" x2="260.6" y2="170" stroke="currentColor"/>
<text x="260.6" y="182" text-anchor="middle" font-size="11" fill="currentColor">10</text>
<line x1="375.8" y1="166" x2="375.8" y2="170" stroke="currentColor"/>
<text x="375.8" y="182" text-anchor="middle" font-size="11" fill="currentColor">15</text>
<line x1="336.1" y1="166" x2="336.1" y2="28" class="s-red" stroke-width="1.6" stroke-dasharray="4 3"/>
<text x="336.1" y="26" text-anchor="middle" font-size="11" class="t-red">13.277</text>
<line x1="121.6" y1="166" x2="121.6" y2="28" class="s-blue" stroke-width="1.6" stroke-dasharray="4 3"/>
<text x="121.6" y="26" text-anchor="middle" font-size="11" class="t-blue">chi2 = 3.97</text>

</svg>
<div class="box formula"><p class="t">All CAT-2 formulas on one card</p><div class="tw"><table><tr><th class="l">Test</th><th>Statistic</th><th>df</th></tr><tr><td class="l">Two proportions</td><td>$z=\dfrac{\hat p_1-\hat p_2}{\sqrt{\hat P\hat Q(1/n_1+1/n_2)}}$, $\hat P=\frac{x_1+x_2}{n_1+n_2}$</td><td>-</td></tr><tr><td class="l">CI for $p_1-p_2$</td><td>$(\hat p_1-\hat p_2)\pm z_{\alpha/2}\sqrt{\frac{\hat p_1\hat q_1}{n_1}+\frac{\hat p_2\hat q_2}{n_2}}$</td><td>-</td></tr><tr><td class="l">Two means, small samples</td><td>$t=\dfrac{\bar x_1-\bar x_2}{s_p\sqrt{1/n_1+1/n_2}}$, $s_p^2=\dfrac{\sum(x_1-\bar x_1)^2+\sum(x_2-\bar x_2)^2}{n_1+n_2-2}$</td><td>$n_1+n_2-2$</td></tr><tr><td class="l">Paired</td><td>$t=\bar d/(s_d/\sqrt n)$</td><td>$n-1$</td></tr><tr><td class="l">Chi-square</td><td>$\sum(O-E)^2/E$, $E=RC/N$</td><td>$(r-1)(c-1)$</td></tr></table></div>
</div>
<div class="tool"><p class="tt">Two-sample tester <span>paste two samples: pooled t, paired t, F ratio</span></p>
<div class="row"><label>Sample 1 <input data-x="a" value="52 48 55 50 47 53 51 49 54 50" style="width:20em"></label></div>
<div class="row"><label>Sample 2 <input data-x="b" value="48 46 51 47 45 49 48 46 50 47" style="width:20em"></label><button class="btn p" data-x="go">Analyse</button></div>
<div class="out" data-x="o">Press Analyse.</div></div>
<h2>Quick revision</h2>
<div class="flips"><div class="flip"><div class="fr">Pooled proportion</div><div class="bk">$\hat P=(x_1+x_2)/(n_1+n_2)$</div></div><div class="flip"><div class="fr">Exponential with mean $	heta$</div><div class="bk">$P(X&gt;x)=e^{-x/\theta}$</div></div><div class="flip"><div class="fr">Weibull CDF (paper form)</div><div class="bk">$1-e^{-\alpha x^\beta}$</div></div><div class="flip"><div class="fr">Weibull mean (paper form)</div><div class="bk">$\alpha^{-1/\beta}\Gamma(1+1/\beta)$</div></div><div class="flip"><div class="fr">$\Gamma(3/2)$</div><div class="bk">$\sqrt\pi/2\approx0.8862$</div></div><div class="flip"><div class="fr">Two unknowns $\mu,\sigma$ from two percentages</div><div class="bk">write two z-equations and subtract</div></div><div class="flip"><div class="fr">Paired t df</div><div class="bk">$n-1$</div></div><div class="flip"><div class="fr">$2\times2$ chi-square shortcut</div><div class="bk">$N(ad-bc)^2/(R_1R_2C_1C_2)$</div></div><div class="flip"><div class="fr">$t_{0.05,9}$ one-tailed</div><div class="bk">1.833</div></div><div class="flip"><div class="fr">$\chi^2_{0.01,4}$</div><div class="bk">13.277</div></div></div>
`,
  quiz: [
    {q: String.raw`In CAT-2 F1 Q1, the z-value for "7% below 45" is about`, o: [String.raw`-1.23`, String.raw`-0.07`, String.raw`1.48`, String.raw`-1.48`], a: 3, w: String.raw`$\Phi(-1.476)=0.07$.`},
    {q: String.raw`Exponential with mean 120 days: P(no reset within 180 days) =`, o: [String.raw`$1-e^{-1.5}$`, String.raw`$e^{-0.2}$`, String.raw`$e^{-1.5}=0.2231$`, String.raw`$180/120$`], a: 2, w: String.raw`$P(X&gt;x)=e^{-x/\theta}$.`},
    {q: String.raw`Factory 1: 30 defective of 1000; factory 2: 300 of 1500. The pooled proportion is`, o: [String.raw`0.115`, String.raw`0.132`, String.raw`0.2`, String.raw`0.03`], a: 1, w: String.raw`330/2500 = 0.132.`},
    {q: String.raw`In CAT-2 F1 Q3 the computed z is -12.3 with H1: p1 > p2. The decision is`, o: [String.raw`Do not reject H0 (factory 1 is not inferior)`, String.raw`Reject H0: factory 1 inferior`, String.raw`Cannot decide`, String.raw`Use a t-test instead`], a: 0, w: String.raw`The right-tail critical region starts at 1.645; -12.3 is nowhere near it.`},
    {q: String.raw`For two independent groups of 10, the pooled t-test has`, o: [String.raw`9 df`, String.raw`20 df`, String.raw`19 df`, String.raw`18 df`], a: 3, w: String.raw`$n_1+n_2-2=18$.`},
    {q: String.raw`The $2\times2$ machine table gave $\chi^2=0.052$. With 1 df at 5% the conclusion is`, o: [String.raw`significant difference`, String.raw`reject independence`, String.raw`no significant difference`, String.raw`need 4 df`], a: 2, w: String.raw`0.052 < 3.841.`},
    {q: String.raw`For $N(18,4^2)$, the fastest 10% are below`, o: [String.raw`23.13 s`, String.raw`12.87 s`, String.raw`14 s`, String.raw`16.7 s`], a: 1, w: String.raw`$18-1.2816\times4=12.87$.`},
    {q: String.raw`Weibull with $\alpha=2\times10^{-8}$, $\beta=2$: $P(X\le3000)$ =`, o: [String.raw`$1-e^{-0.18}$`, String.raw`$e^{-0.18}$`, String.raw`$1-e^{-0.06}$`, String.raw`$1-e^{-0.5}$`], a: 0, w: String.raw`$\alpha x^\beta=2\times10^{-8}\times9\times10^6=0.18$.`},
    {q: String.raw`The mean of that Weibull is about`, o: [String.raw`7071 h`, String.raw`5000 h`, String.raw`3000 h`, String.raw`6267 h`], a: 3, w: String.raw`$7071\times\Gamma(1.5)=7071\times0.8862$.`},
    {q: String.raw`A 95% CI for p1 - p2 of (0.0098, 0.0902) means`, o: [String.raw`the test does not reject H0`, String.raw`p1 - p2 is exactly 0.05`, String.raw`the two-tailed 5% test rejects H0: p1 = p2`, String.raw`the CI is wrong because it is not symmetric`], a: 2, w: String.raw`The interval excludes 0, which matches rejection at 5%.`},
    {q: String.raw`Paired data with $\bar d=3.2$, $s_d=0.7888$, $n=10$ give $t=$`, o: [String.raw`4.06`, String.raw`12.83`, String.raw`1.28`, String.raw`40.6`], a: 1, w: String.raw`$3.2/(0.7888/\sqrt{10})$.`},
    {q: String.raw`In a $3\times3$ contingency table, the expected count for Python-High with row total 80 and column total 90 out of 200 is`, o: [String.raw`36`, String.raw`30`, String.raw`40`, String.raw`45`], a: 0, w: String.raw`$80\times90/200=36$.`},
    {q: String.raw`Which CAT-2 question in 2026-27 was tested at the 1% level?`, o: [String.raw`F2 Q3 proportions`, String.raw`F1 Q5 chi-square`, String.raw`F1 Q4 t-test`, String.raw`F2 Q5 chi-square`], a: 3, w: String.raw`F2 Q5 asked for 1% significance; critical value 13.277.`},
    {q: String.raw`Weibull mean in the paper form $\alpha\beta x^{\beta-1}e^{-\alpha x^\beta}$ is`, o: [String.raw`$\alpha\Gamma(1+1/\beta)$`, String.raw`$\beta\Gamma(1+1/\alpha)$`, String.raw`$\alpha^{-1/\beta}\Gamma(1+1/\beta)$`, String.raw`$1/\alpha$`], a: 2, w: String.raw`Substitute $u=\alpha x^\beta$ in $\int x f(x)dx$.`},
  ],
  exam: [
    {q: String.raw`<b>CAT-2 F1, Q1.</b> <p>In a normal distribution, 7% of the items are under 45 and 89% are under 73. What are the mean and standard deviation? What percentage of items are under 59?</p>`, m: 10, ans: String.raw`<ol><li>$P(X&lt;45)=0.07\Rightarrow \frac{45-\mu}{\sigma}=z_{0.07}=-1.476$ (table: $-1.48$).</li><li>$P(X&lt;73)=0.89\Rightarrow \frac{73-\mu}{\sigma}=z_{0.89}=1.227$ (table: $1.23$).</li><li>Subtract: $73-45=28=(1.227+1.476)\sigma=2.703\sigma$, so $\sigma=10.36$. Then $\mu=45+1.476(10.36)=60.29$.</li><li>$P(X&lt;59)=P\!\left(Z&lt;\frac{59-60.29}{10.36}\right)=P(Z&lt;-0.125)=0.4503$.</li><li>With the rounded table values ($-1.48$, $1.23$) you get $\sigma=10.33$, $\mu=60.29$, the same 45%.</li></ol><p><b>Answer: $\mu\approx60.3$, $\sigma\approx10.4$; about 45% of items are under 59.</b></p><p><i>Marking: 3 (two equations) + 3 (solve) + 4 (percentage).</i></p>`},
    {q: String.raw`<b>CAT-2 F1, Q2.</b> <p>The time a watch runs without having to be reset is exponential with mean 120 days. Find the probability that such a watch will (a) have to be reset in less than 24 days, (b) not have to be reset in at least 180 days.</p>`, m: 10, ans: String.raw`<ol><li>$f(x)=\frac1{120}e^{-x/120}$, $x&gt;0$; $F(x)=1-e^{-x/120}$ (rate $\lambda=1/120$ per day).</li><li>(a) $P(X&lt;24)=1-e^{-24/120}=1-e^{-0.2}=1-0.8187=0.1813$.</li><li>(b) $P(X\ge180)=e^{-180/120}=e^{-1.5}=0.2231$.</li></ol><p><b>Answer: (a) 0.1813; (b) 0.2231.</b></p><p><i>Marking: 2 (pdf, parameter) + 4 + 4.</i></p>`},
    {q: String.raw`<b>CAT-2 F1, Q3.</b> <p>One thousand articles from a factory were examined and 30 were defective. 1500 similar articles from a second factory were examined and 300 were defective. Can it be concluded that the products of the first factory are inferior to the second? Use 5% level of significance.</p>`, m: 10, ans: String.raw`<ol><li>$\hat p_1=30/1000=0.03$, $\hat p_2=300/1500=0.20$ (proportions defective).</li><li>$H_0:p_1=p_2$; $H_1:p_1&gt;p_2$ (first factory inferior means a higher defective rate). One-tailed, $\alpha=0.05$, $z_\alpha=1.645$.</li><li>Pooled $\hat P=\frac{30+300}{1000+1500}=0.132$, $\hat Q=0.868$. $SE=\sqrt{0.132(0.868)\left(\frac1{1000}+\frac1{1500}\right)}=\sqrt{0.114576\times0.0016667}=0.01382$.</li><li>$z=\dfrac{0.03-0.20}{0.01382}=-12.30$.</li><li>$z=-12.30&lt;1.645$, so $H_0$ is not rejected in favour of "first is inferior". In fact $|z|$ is huge in the other direction: the first factory has a significantly <b>lower</b> defective rate.</li></ol><p><b>Answer: $z=-12.30$; the first factory is not inferior (it is significantly better).</b></p><p><i>Marking: 2 (hypotheses) + 2 (pooled P) + 3 (z) + 1 (decision) + 2 (conclusion).</i></p>`},
    {q: String.raw`<b>CAT-2 F1, Q4.</b> <p>Two independent groups of 10 children were tested to find how many digits they could repeat from memory after hearing them.</p><div class="tw"><table><tr><th class="l">Group A</th><th>8</th><th>6</th><th>5</th><th>7</th><th>6</th><th>8</th><th>7</th><th>4</th><th>5</th><th>6</th></tr><tr><td class="l">Group B</td><td>10</td><td>6</td><td>7</td><td>8</td><td>6</td><td>9</td><td>7</td><td>6</td><td>7</td><td>7</td></tr></table></div>
<p>Is the difference between the mean scores of the two groups significant? (The paper gives $t_{0.025,18}=2.16$.)</p>`, m: 10, ans: String.raw`<ol><li>$H_0:\mu_A=\mu_B$, $H_1:\mu_A\ne\mu_B$ (two-tailed), $\alpha=0.05$.</li><li>$\sum x_A=62$, $\bar x_A=6.2$, $\sum x_A^2=400$; $\sum x_B=73$, $\bar x_B=7.3$, $\sum x_B^2=549$.</li><li>$S_{AA}=400-\frac{62^2}{10}=15.6$, $S_{BB}=549-\frac{73^2}{10}=16.1$. Pooled $s_p^2=\frac{15.6+16.1}{18}=1.7611$, $s_p=1.3271$.</li><li>$t=\dfrac{6.2-7.3}{1.3271\sqrt{\frac1{10}+\frac1{10}}}=\dfrac{-1.1}{0.5935}=-1.853$, with $\nu=10+10-2=18$.</li><li>$|t|=1.853&lt;2.101$ (also $&lt;2.16$ as printed): do not reject $H_0$.</li></ol><p><b>Answer: $t=-1.85$; the difference between the group means is not significant at 5%.</b></p><p><i>Marking: 2 + 2 (means) + 3 (pooled s, t) + 1 + 2.</i></p>`},
    {q: String.raw`<b>CAT-2 F1, Q5.</b> <p>In an investigation of machine performance the following results were obtained:</p><div class="tw"><table><tr><th class="l"></th><th>Non-defective</th><th>Defective</th></tr><tr><td class="l">Machine A</td><td>375</td><td>17</td></tr><tr><td class="l">Machine B</td><td>450</td><td>22</td></tr></table></div>
<p>Using the chi-square test, test whether there is any significant difference in the performance of the two machines at 5% level.</p>`, m: 10, ans: String.raw`<ol><li>$H_0$: performance (defective or not) is independent of the machine. $H_1$: it depends on the machine.</li><li>Totals: rows 392, 472; columns 825, 39; $N=864$. $E_{ij}=\frac{R_iC_j}{N}$:<div class="tw"><table><tr><th class="l"></th><th>Non-def. O / E</th><th>Def. O / E</th></tr><tr><td class="l">A</td><td>375 / 374.31</td><td>17 / 17.69</td></tr><tr><td class="l">B</td><td>450 / 450.69</td><td>22 / 21.31</td></tr></table></div>
</li><li>$\chi^2=\frac{0.694^2}{374.31}+\frac{0.694^2}{17.69}+\frac{0.694^2}{450.69}+\frac{0.694^2}{21.31}=0.0013+0.0272+0.0011+0.0226=0.0522$.</li><li>Shortcut for $2\times2$: $\chi^2=\dfrac{N(ad-bc)^2}{R_1R_2C_1C_2}=\dfrac{864(375\cdot22-17\cdot450)^2}{392\cdot472\cdot825\cdot39}=0.0522$.</li><li>$\nu=(2-1)(2-1)=1$, $\chi^2_{0.05,1}=3.841$. $0.0522&lt;3.841$: do not reject $H_0$.</li></ol><p><b>Answer: $\chi^2=0.052$; no significant difference in the performance of the two machines.</b></p><p><i>Marking: 2 + 3 (expected) + 2 ($\chi^2$) + 1 + 2.</i></p>`},
    {q: String.raw`<b>CAT-2 F2, Q1.</b> <p>The time a software system needs to complete a transaction is normal with mean 18 s and sd 4 s. (a) What proportion of transactions take between 15 and 22 s? (b) The company wants to identify the fastest 10% of transactions: find the maximum time for a transaction to be in this group. (c) If 1000 transactions are processed independently, estimate how many take more than 25 s. (d) A manager claims a transaction taking 25 s is "extremely unusual". Comment using your result.</p>`, m: 10, ans: String.raw`<ol><li>(a) $z_1=\frac{15-18}4=-0.75$, $z_2=\frac{22-18}4=1$. $P=\Phi(1)-\Phi(-0.75)=0.8413-0.2266=0.6147$.</li><li>(b) $P(X&lt;x)=0.10\Rightarrow z=-1.2816$; $x=18+4(-1.2816)=12.87$ s.</li><li>(c) $z=\frac{25-18}4=1.75$, $P(X&gt;25)=1-0.9599=0.0401$; expected count $1000\times0.0401\approx40$.</li><li>(d) Only about 4% of transactions take longer than 25 s, so 25 s is uncommon. But $z=1.75$ is less than 2 standard deviations from the mean and about 40 in every 1000 transactions are this slow, so "extremely unusual" overstates it; "unusually slow" is fair.</li></ol><p><b>Answer: 0.6147; 12.87 s; about 40 transactions; uncommon (4%) but not extreme.</b></p><p><i>Marking: 2 + 2 + 3 + 3 (official key).</i></p>`},
    {q: String.raw`<b>CAT-2 F2, Q2.</b> <p>The time in hours between critical software failures is Weibull with pdf $f(x)=\alpha\beta x^{\beta-1}e^{-\alpha x^\beta}$, $x&gt;0$, where $\alpha=2\times10^{-8}$ and $\beta=2$. (a) Find the probability that a failure occurs within 3000 hours. (b) Find the probability it occurs between 3000 and 5000 hours. (c) Estimate the mean time between critical failures.</p>`, m: 10, ans: String.raw`<ol><li>CDF: $F(x)=1-e^{-\alpha x^\beta}$.</li><li>(a) $\alpha(3000)^2=2\times10^{-8}\times9\times10^6=0.18$; $F(3000)=1-e^{-0.18}=1-0.8353=0.1647$.</li><li>(b) $\alpha(5000)^2=0.5$; $P=F(5000)-F(3000)=e^{-0.18}-e^{-0.5}=0.8353-0.6065=0.2288$.</li><li>(c) $E(X)=\alpha^{-1/\beta}\,\Gamma\!\left(1+\frac1\beta\right)=(2\times10^{-8})^{-1/2}\,\Gamma(1.5)=7071.07\times\frac{\sqrt\pi}2=7071.07\times0.8862=6266.6$ h.</li></ol><p><b>Answer: 0.1647; 0.2288; mean $\approx6267$ hours.</b></p><p><i>Marking: 3 + 3 + 4 (official key).</i></p>`},
    {q: String.raw`<b>CAT-2 F2, Q3.</b> <p>A software company claims the proportion of successful downloads is the same for two network environments. Network A: 800 downloads, 664 successful. Network B: 700 downloads, 546 successful. At 5% level test whether the proportions differ significantly, and find the 95% confidence interval for the difference of the two population proportions.</p>`, m: 10, ans: String.raw`<ol><li>$\hat p_1=664/800=0.83$, $\hat p_2=546/700=0.78$. $H_0:p_1=p_2$, $H_1:p_1\ne p_2$.</li><li>Pooled $\hat P=\frac{664+546}{1500}=\frac{1210}{1500}=0.8067$, $\hat Q=0.1933$.</li><li>$z=\dfrac{0.83-0.78}{\sqrt{0.8067(0.1933)\left(\frac1{800}+\frac1{700}\right)}}=\dfrac{0.05}{0.02044}=2.45$.</li><li>$|z|=2.45&gt;1.96$: reject $H_0$. The success proportions differ significantly.</li><li>95% CI (unpooled SE): $SE=\sqrt{\frac{0.83(0.17)}{800}+\frac{0.78(0.22)}{700}}=0.02053$; $0.05\pm1.96(0.02053)=0.05\pm0.0402=(0.0098,\ 0.0902)$.</li></ol><p><b>Answer: $z=2.45$, significant; $0.0098&lt;p_1-p_2&lt;0.0902$ (the interval excludes 0, agreeing with the test).</b></p><p><i>Marking: 1 + 2 + 3 + 1 + 3 (official key).</i></p>`},
    {q: String.raw`<b>CAT-2 F2, Q4.</b> <p>The processing time (ms) of a program is measured before and after an optimisation for 10 test runs:</p><div class="tw"><table><tr><th class="l">Run</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th></tr><tr><td class="l">Before</td><td>52</td><td>48</td><td>55</td><td>50</td><td>47</td><td>53</td><td>51</td><td>49</td><td>54</td><td>50</td></tr><tr><td class="l">After</td><td>48</td><td>46</td><td>51</td><td>47</td><td>45</td><td>49</td><td>48</td><td>46</td><td>50</td><td>47</td></tr></table></div>
<p>At 5% level, test whether the optimisation has significantly reduced the mean processing time.</p>`, m: 10, ans: String.raw`<ol><li>Same runs measured twice: paired test. $d=\text{Before}-\text{After}$: $4,2,4,3,2,4,3,3,4,3$.</li><li>$H_0:\mu_d=0$, $H_1:\mu_d&gt;0$ (reduced), one-tailed.</li><li>$\sum d=32$, $\bar d=3.2$; $\sum d^2=108$, $s_d^2=\frac{108-32^2/10}{9}=\frac{5.6}9=0.6222$, $s_d=0.7888$.</li><li>$t=\dfrac{\bar d}{s_d/\sqrt n}=\dfrac{3.2}{0.7888/\sqrt{10}}=\dfrac{3.2}{0.2494}=12.83$, $\nu=9$.</li><li>$t_{0.05,9}=1.833$. $12.83&gt;1.833$: reject $H_0$.</li></ol><p><b>Answer: $t=12.83$; the optimisation significantly reduced the mean processing time.</b></p><p><i>Marking: 2 + 2 + 3 + 1 + 2 (official key).</i></p>`},
    {q: String.raw`<b>CAT-2 F2, Q5.</b> <p>A company investigates whether the programming language is associated with the performance level of an application (200 projects):</p><div class="tw"><table><tr><th class="l">Language</th><th>High</th><th>Medium</th><th>Low</th><th>Total</th></tr><tr><td class="l">Python</td><td>30</td><td>35</td><td>15</td><td>80</td></tr><tr><td class="l">JavaScript</td><td>35</td><td>25</td><td>10</td><td>70</td></tr><tr><td class="l">Rust</td><td>25</td><td>15</td><td>10</td><td>50</td></tr><tr><td class="l">Total</td><td>90</td><td>75</td><td>35</td><td>200</td></tr></table></div>
<p>At 1% level, test whether language and performance level are independent.</p>`, m: 10, ans: String.raw`<ol><li>$H_0$: language and performance are independent; $H_1$: they are associated.</li><li>Expected $E=\frac{RC}{N}$:<div class="tw"><table><tr><th class="l"></th><th>High</th><th>Medium</th><th>Low</th></tr><tr><td class="l">Python</td><td>36</td><td>30</td><td>14</td></tr><tr><td class="l">JavaScript</td><td>31.5</td><td>26.25</td><td>12.25</td></tr><tr><td class="l">Rust</td><td>22.5</td><td>18.75</td><td>8.75</td></tr></table></div>
</li><li>$\chi^2=1.0000+0.8333+0.0714+0.3889+0.0595+0.4133+0.2778+0.7500+0.1786=3.973$.</li><li>$\nu=(3-1)(3-1)=4$, $\chi^2_{0.01,4}=13.277$. $3.973&lt;13.277$: do not reject $H_0$.</li></ol><p><b>Answer: $\chi^2=3.97$; no evidence of association at 1%.</b></p><p><i>Marking: 2 + 3 + 2 + 1 + 2 (official key).</i></p>`},
  ],
  init: function (root) {
  var S=(function(){function lg(x){var c=[76.18009172947146,-86.50532032941677,24.01409824083091,-1.231739572450155,0.1208650973866179e-2,-0.5395239384953e-5],y=x,t=x+5.5;t-=(x+0.5)*Math.log(t);var s=1.000000000190015;for(var j=0;j<6;j++){y+=1;s+=c[j]/y;}return -t+Math.log(2.5066282746310005*s/x);}
function erf(x){var t=1/(1+0.5*Math.abs(x)),y=1-t*Math.exp(-x*x-1.26551223+t*(1.00002368+t*(0.37409196+t*(0.09678418+t*(-0.18628806+t*(0.27886807+t*(-1.13520398+t*(1.48851587+t*(-0.82215223+t*0.17087277)))))))));return x>=0?y:-y;}
function nc(z){return 0.5*(1+erf(z/Math.SQRT2));}
function cf(a,b,x){var c=1,d=1-(a+b)*x/(a+1);if(Math.abs(d)<1e-300)d=1e-300;d=1/d;var h=d;for(var m=1;m<300;m++){var m2=2*m,aa=m*(b-m)*x/((a-1+m2)*(a+m2));d=1+aa*d;if(Math.abs(d)<1e-300)d=1e-300;c=1+aa/c;if(Math.abs(c)<1e-300)c=1e-300;d=1/d;h*=d*c;aa=-(a+m)*(a+b+m)*x/((a+m2)*(a+1+m2));d=1+aa*d;if(Math.abs(d)<1e-300)d=1e-300;c=1+aa/c;if(Math.abs(c)<1e-300)c=1e-300;d=1/d;var de=d*c;h*=de;if(Math.abs(de-1)<3e-14)break;}return h;}
function ib(a,b,x){if(x<=0)return 0;if(x>=1)return 1;var bt=Math.exp(lg(a+b)-lg(a)-lg(b)+a*Math.log(x)+b*Math.log(1-x));return x<(a+1)/(a+b+2)?bt*cf(a,b,x)/a:1-bt*cf(b,a,1-x)/b;}
function gp(a,x){if(x<=0)return 0;var i,s,d,ap;if(x<a+1){s=1/a;d=s;ap=a;for(i=0;i<1000;i++){ap+=1;d*=x/ap;s+=d;if(Math.abs(d)<Math.abs(s)*1e-15)break;}return s*Math.exp(-x+a*Math.log(x)-lg(a));}var b=x+1-a,c=1e300,dd=1/b,h=dd;for(i=1;i<1000;i++){var an=-i*(i-a);b+=2;dd=an*dd+b;if(Math.abs(dd)<1e-300)dd=1e-300;c=b+an/c;if(Math.abs(c)<1e-300)c=1e-300;dd=1/dd;var de=dd*c;h*=de;if(Math.abs(de-1)<1e-15)break;}return 1-Math.exp(-x+a*Math.log(x)-lg(a))*h;}
function cdf(k,x,v1,v2){if(k==='z')return nc(x);if(k==='t'){var p=0.5*ib(v1/2,0.5,v1/(v1+x*x));return x>0?1-p:p;}if(k==='chi')return gp(v1/2,x/2);return x<=0?0:ib(v1/2,v2/2,v1*x/(v1*x+v2));}
function inv(k,p,v1,v2){var lo=k==='z'||k==='t'?-60:0,hi=k==='z'?10:(k==='t'?60:2000);for(var i=0;i<200;i++){var m=(lo+hi)/2;if(cdf(k,m,v1,v2)<p)lo=m;else hi=m;}return (lo+hi)/2;}
return {cdf:cdf,inv:inv,nc:nc};})();
  var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
  function nums(s) { return s.split(/[\s,;]+/).filter(function (t) { return t !== ''; }).map(Number).filter(function (v) { return !isNaN(v); }); }
  function st(a) { var n = a.length, m = 0, s = 0, i; for (i = 0; i < n; i++) m += a[i]; m /= n; for (i = 0; i < n; i++) s += (a[i] - m) * (a[i] - m); return { n: n, m: m, ss: s, v: n > 1 ? s / (n - 1) : NaN }; }
  q('go').addEventListener('click', function () {
    var A = nums(q('a').value), B = nums(q('b').value), o = q('o');
    if (A.length < 2 || B.length < 2) { o.textContent = 'Enter at least two numbers in each sample.'; return; }
    var a = st(A), b = st(B), L = [];
    L.push('Sample 1: n=' + a.n + ', mean=' + a.m.toFixed(4) + ', s^2=' + a.v.toFixed(4) + ' | Sample 2: n=' + b.n + ', mean=' + b.m.toFixed(4) + ', s^2=' + b.v.toFixed(4));
    var df = a.n + b.n - 2, sp2 = (a.ss + b.ss) / df, t = (a.m - b.m) / Math.sqrt(sp2 * (1 / a.n + 1 / b.n));
    L.push('Pooled t = ' + t.toFixed(4) + ' (df ' + df + '); two-tailed 5% critical = ' + S.inv('t', 0.975, df).toFixed(3) + '; two-tailed p = ' + (2 * (1 - S.cdf('t', Math.abs(t), df))).toFixed(4));
    var big = a.v >= b.v, F = big ? a.v / b.v : b.v / a.v, d1 = big ? a.n - 1 : b.n - 1, d2 = big ? b.n - 1 : a.n - 1;
    L.push('F = larger/smaller = ' + F.toFixed(4) + ' with (' + d1 + ', ' + d2 + ') df; F 5% critical = ' + S.inv('F', 0.95, d1, d2).toFixed(3));
    if (a.n === b.n) {
      var D = A.map(function (x, i) { return x - B[i]; }), d = st(D), tp = d.m / Math.sqrt(d.v / d.n);
      L.push('Paired (1 - 2): mean d=' + d.m.toFixed(4) + ', s_d=' + Math.sqrt(d.v).toFixed(4) + ', t = ' + tp.toFixed(4) + ' (df ' + (d.n - 1) + '); one-tailed 5% critical = ' + S.inv('t', 0.95, d.n - 1).toFixed(3));
    }
    o.innerHTML = L.join('<br>');
  });
}
});
COURSE.lessons.push({
  id: 'm6-4',
  mod: 6,
  title: 'Real FAT questions solved (F1, November 2026), incl. ANOVA',
  min: 60,
  hy: true,
  html: String.raw`<p class="lead">The full FAT F1+TF1 paper of November 2026 (100 marks, 3 hours) solved question by question, including both sides of each (OR). This is the only real paper that reaches Modules 4 and 5, so it is your model for Spearman, regression lines, CRD and RBD.</p>
<div class="tw"><table><tr><th class="l">Q</th><th>Topic</th><th>Module</th><th>Key idea</th></tr><tr><td class="l">1(a) / 1(b)</td><td>Bayes theorem</td><td>M1</td><td>posterior = prior x likelihood / total</td></tr><tr><td class="l">2</td><td>bivariate discrete table</td><td>M1</td><td>marginals and conditional probabilities</td></tr><tr><td class="l">3</td><td>negative binomial, geometric</td><td>M2</td><td>$\binom{x-1}{r-1}p^rq^{x-r}$, mean $r/p$</td></tr><tr><td class="l">4</td><td>Weibull</td><td>M2</td><td>$P(X&gt;x)=e^{-\alpha x^\beta}$</td></tr><tr><td class="l">5</td><td>two proportions</td><td>M3</td><td>one-tailed z</td></tr><tr><td class="l">6(a) / 6(b)</td><td>F-test / chi-square independence</td><td>M3</td><td>variance ratio / $2	imes3$ table</td></tr><tr><td class="l">7</td><td>Spearman rank correlation</td><td>M4</td><td>$1-\frac{6\sum d^2}{n(n^2-1)}$</td></tr><tr><td class="l">8</td><td>regression lines, r</td><td>M4</td><td>$b_{yx}=S_{xy}/S_{xx}$</td></tr><tr><td class="l">9</td><td>CRD (one-way ANOVA)</td><td>M5</td><td>unequal replications</td></tr><tr><td class="l">10</td><td>RBD (two-way ANOVA)</td><td>M5</td><td>blocks are the columns of the layout</td></tr></table></div>
<div class="box exam"><p class="t">FAT F1, Q1(a) (10 marks)</p><p>In a bolt factory machines A, B and C manufacture 25%, 35% and 40% of the total output. Of their outputs 5%, 4% and 2% are defective. A bolt drawn at random is defective. Find the probability that it was made by A, by B and by C.</p></div>
<div class="wex"><p class="lab">Model answer: FAT F1 Q1(a)</p>
<p class="sol">Solution</p>
<ol><li>Priors $P(A)=0.25,P(B)=0.35,P(C)=0.40$; likelihoods $P(D|A)=0.05,P(D|B)=0.04,P(D|C)=0.02$.</li><li>$P(D)=0.25(0.05)+0.35(0.04)+0.40(0.02)=0.0125+0.0140+0.0080=0.0345$.</li><li>$P(A|D)=\frac{0.0125}{0.0345}=\frac{25}{69}=0.3623$; $P(B|D)=\frac{0.0140}{0.0345}=\frac{28}{69}=0.4058$; $P(C|D)=\frac{0.0080}{0.0345}=\frac{16}{69}=0.2319$.</li><li>Check: $25+28+16=69$, so the three posteriors add to 1.</li></ol>
<p class="ans">Answer: A 0.3623, B 0.4058, C 0.2319: the defective bolt most likely came from B.</p><p class="ans">Marking: 2 (data) + 3 (total probability) + 5 (three posteriors).</p></div>
<svg class="fig" viewBox="0 0 470 196" role="img" aria-label="Tree: A 0.25 then defective 0.05 gives 0.0125; B 0.35 then 0.04 gives 0.014; C 0.40 then 0.02 gives 0.008. Total 0.0345.">
<text x="235" y="15" text-anchor="middle" font-size="12" class="t-mute">FAT Q1(a): P(D) = 0.0125 + 0.0140 + 0.0080 = 0.0345</text>
<circle cx="22" cy="104" r="7" class="d-acc"/>
<text x="22" y="92" text-anchor="middle" font-size="11" class="t-acc">bolt</text>
<line x1="29" y1="104" x2="150" y2="44" class="s-blue" stroke-width="1.6"/>
<text x="85" y="69" text-anchor="middle" font-size="11" class="t-blue">0.25</text>
<rect x="150" y="31" width="86" height="26" rx="6" class="s-blue f-blue" stroke-width="1.5"/>
<text x="193" y="48" text-anchor="middle" font-size="11" class="t-blue">A</text>
<line x1="236" y1="44" x2="300" y2="44" stroke="currentColor" stroke-width="1.2"/>
<text x="268" y="39" text-anchor="middle" font-size="11" fill="currentColor">0.05</text>
<text x="304" y="48" font-size="11" fill="currentColor">defective</text>
<text x="464" y="48" text-anchor="end" font-size="11" class="t-blue">0.0125</text>
<line x1="29" y1="104" x2="150" y2="96" class="s-green" stroke-width="1.6"/>
<text x="85" y="95" text-anchor="middle" font-size="11" class="t-green">0.35</text>
<rect x="150" y="83" width="86" height="26" rx="6" class="s-green f-green" stroke-width="1.5"/>
<text x="193" y="100" text-anchor="middle" font-size="11" class="t-green">B</text>
<line x1="236" y1="96" x2="300" y2="96" stroke="currentColor" stroke-width="1.2"/>
<text x="268" y="91" text-anchor="middle" font-size="11" fill="currentColor">0.04</text>
<text x="304" y="100" font-size="11" fill="currentColor">defective</text>
<text x="464" y="100" text-anchor="end" font-size="11" class="t-green">0.0140</text>
<line x1="29" y1="104" x2="150" y2="148" class="s-purple" stroke-width="1.6"/>
<text x="85" y="121" text-anchor="middle" font-size="11" class="t-purple">0.40</text>
<rect x="150" y="135" width="86" height="26" rx="6" class="s-purple f-purple" stroke-width="1.5"/>
<text x="193" y="152" text-anchor="middle" font-size="11" class="t-purple">C</text>
<line x1="236" y1="148" x2="300" y2="148" stroke="currentColor" stroke-width="1.2"/>
<text x="268" y="143" text-anchor="middle" font-size="11" fill="currentColor">0.02</text>
<text x="304" y="152" font-size="11" fill="currentColor">defective</text>
<text x="464" y="152" text-anchor="end" font-size="11" class="t-purple">0.0080</text>
</svg>
<div class="box exam"><p class="t">FAT F1, Q1(b) (10 marks)</p><p>(OR) 30% of the women in a class received an A on a test and 25% of the men received an A. The class is 60% women. Given that a person chosen at random received an A, what is the probability that the person is a woman?</p></div>
<div class="wex"><p class="lab">Model answer: FAT F1 Q1(b)</p>
<p class="sol">Solution</p>
<ol><li>$P(W)=0.6$, $P(M)=0.4$, $P(A|W)=0.30$, $P(A|M)=0.25$.</li><li>$P(A)=0.6(0.30)+0.4(0.25)=0.18+0.10=0.28$.</li><li>$P(W|A)=\frac{0.18}{0.28}=\frac9{14}=0.6429$.</li></ol>
<p class="ans">Answer: $P(\text{woman}\mid A)=9/14\approx0.643$.</p><p class="ans">Marking: 3 + 3 + 4.</p></div>
<div class="box exam"><p class="t">FAT F1, Q2 (10 marks)</p><p>For the bivariate probability distribution of $(X,Y)$ below, find $P(X\le1)$, $P(Y\le3)$, $P(X\le1,Y\le3)$, $P(X\le1\mid Y\le3)$ and $P(Y\le3\mid X\le1)$.</p><div class="tw"><table><tr><th class="l">$X\backslash Y$</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr><tr><td class="l">0</td><td>0</td><td>0</td><td>1/32</td><td>2/32</td><td>2/32</td><td>3/32</td></tr><tr><td class="l">1</td><td>1/16</td><td>1/16</td><td>1/8</td><td>1/8</td><td>1/8</td><td>1/8</td></tr><tr><td class="l">2</td><td>1/32</td><td>1/32</td><td>1/64</td><td>1/64</td><td>0</td><td>2/64</td></tr></table></div>
</div>
<div class="wex"><p class="lab">Model answer: FAT F1 Q2</p>
<p class="sol">Solution</p>
<ol><li>Add the margins (blue cells are the event $X\le1,Y\le3$):<div class="tw"><table><tr><th class="l">$X\backslash Y$</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>$P(X=x)$</th></tr><tr><td class="l">0</td><td>0</td><td>0</td><td class="b">1/32</td><td>2/32</td><td>2/32</td><td>3/32</td><td>8/32</td></tr><tr><td class="l">1</td><td class="b">1/16</td><td class="b">1/16</td><td class="b">1/8</td><td>1/8</td><td>1/8</td><td>1/8</td><td>5/8</td></tr><tr><td class="l">2</td><td>1/32</td><td>1/32</td><td>1/64</td><td>1/64</td><td>0</td><td>2/64</td><td>1/8</td></tr><tr><td class="l">$P(Y=y)$</td><td>3/32</td><td>3/32</td><td>11/64</td><td>13/64</td><td>3/16</td><td>1/4</td><td>1</td></tr></table></div>
</li><li>$P(X\le1)=P(X=0)+P(X=1)=\frac14+\frac58=\frac78$.</li><li>$P(Y\le3)=\frac3{32}+\frac3{32}+\frac{11}{64}=\frac{23}{64}$.</li><li>$P(X\le1,Y\le3)=\left(0+0+\frac1{32}\right)+\left(\frac1{16}+\frac1{16}+\frac18\right)=\frac1{32}+\frac14=\frac9{32}$.</li><li>$P(X\le1\mid Y\le3)=\frac{9/32}{23/64}=\frac{18}{23}=0.7826$; $P(Y\le3\mid X\le1)=\frac{9/32}{7/8}=\frac9{28}=0.3214$.</li></ol>
<p class="ans">Answer: $7/8$, $23/64$, $9/32$, $18/23$, $9/28$.</p><p class="ans">Marking: 2 marks for each of the five probabilities.</p></div>
<div class="box warn"><p class="t">Common mistake</p><p>Read $P(X\le1/Y\le3)$ as a <b>conditional</b> probability $P(X\le1\mid Y\le3)$, not a ratio of random variables. Always check that the whole table adds to 1 before you start (here $\frac14+\frac58+\frac18=1$).</p></div>
<div class="box exam"><p class="t">FAT F1, Q3 (10 marks)</p><p>A market research agency finds a 0.40 probability that a telephone call made between 2.30 PM and 5.30 PM will be answered. Assuming a Bernoulli process, (i) calculate the probability that an interviewer's 10th answer comes on his 20th call, and that he receives the first answer on his 3rd call; (ii) what is the expected number of calls needed to obtain seven answers?</p></div>
<div class="wex"><p class="lab">Model answer: FAT F1 Q3</p>
<p class="sol">Solution</p>
<ol><li>Each call is a Bernoulli trial, $p=0.4$, $q=0.6$.</li><li>(i) 10th answer on the 20th call: negative binomial, $P(X=20)=\binom{19}{9}p^{10}q^{10}=92378(0.4)^{10}(0.6)^{10}=0.0586$.</li><li>First answer on the 3rd call: geometric, $q^2p=0.36\times0.4=0.144$.</li><li>(ii) Calls for $r=7$ answers: $E(X)=\frac rp=\frac7{0.4}=17.5$ calls.</li></ol>
<p class="ans">Answer: 0.0586; 0.144; 17.5 calls.</p><p class="ans">Marking: 4 + 3 + 3.</p></div>
<svg class="fig" viewBox="0 0 460 190" role="img" aria-label="Negative binomial pmf for the 10th success with p 0.4, shown at even x from 10 to 40; x = 20 highlighted.">
<text x="230" y="15" text-anchor="middle" font-size="12" class="t-mute">Calls needed for the 10th answer (p = 0.4), even x shown; x = 20 highlighted</text>
<line x1="20" y1="160" x2="450" y2="160" stroke="currentColor"/>
<rect x="24" y="159.8" width="18.8" height="0.2" rx="2" class="s-blue f-blue" stroke-width="1.2"/>
<text x="33.4" y="174" text-anchor="middle" font-size="11" fill="currentColor">10</text>
<rect x="50.9" y="156.5" width="18.8" height="3.5" rx="2" class="s-blue f-blue" stroke-width="1.2"/>
<text x="60.3" y="174" text-anchor="middle" font-size="11" fill="currentColor">12</text>
<rect x="77.8" y="143.6" width="18.8" height="16.4" rx="2" class="s-blue f-blue" stroke-width="1.2"/>
<text x="87.2" y="174" text-anchor="middle" font-size="11" fill="currentColor">14</text>
<rect x="104.7" y="118.6" width="18.8" height="41.4" rx="2" class="s-blue f-blue" stroke-width="1.2"/>
<text x="114.1" y="174" text-anchor="middle" font-size="11" fill="currentColor">16</text>
<rect x="131.5" y="87.6" width="18.8" height="72.4" rx="2" class="s-blue f-blue" stroke-width="1.2"/>
<text x="140.9" y="174" text-anchor="middle" font-size="11" fill="currentColor">18</text>
<rect x="158.4" y="60.9" width="18.8" height="99.1" rx="2" class="s-amber d-amber" stroke-width="1.2"/>
<text x="167.8" y="174" text-anchor="middle" font-size="11" fill="currentColor">20</text>
<rect x="185.3" y="46.5" width="18.8" height="113.5" rx="2" class="s-blue f-blue" stroke-width="1.2"/>
<text x="194.7" y="174" text-anchor="middle" font-size="11" fill="currentColor">22</text>
<rect x="212.2" y="46.4" width="18.8" height="113.6" rx="2" class="s-blue f-blue" stroke-width="1.2"/>
<text x="221.6" y="174" text-anchor="middle" font-size="11" fill="currentColor">24</text>
<rect x="239" y="57.8" width="18.8" height="102.2" rx="2" class="s-blue f-blue" stroke-width="1.2"/>
<text x="248.4" y="174" text-anchor="middle" font-size="11" fill="currentColor">26</text>
<rect x="265.9" y="75.6" width="18.8" height="84.4" rx="2" class="s-blue f-blue" stroke-width="1.2"/>
<text x="275.3" y="174" text-anchor="middle" font-size="11" fill="currentColor">28</text>
<rect x="292.8" y="95.1" width="18.8" height="64.9" rx="2" class="s-blue f-blue" stroke-width="1.2"/>
<text x="302.2" y="174" text-anchor="middle" font-size="11" fill="currentColor">30</text>
<rect x="319.7" y="112.9" width="18.8" height="47.1" rx="2" class="s-blue f-blue" stroke-width="1.2"/>
<text x="329.1" y="174" text-anchor="middle" font-size="11" fill="currentColor">32</text>
<rect x="346.5" y="127.6" width="18.8" height="32.4" rx="2" class="s-blue f-blue" stroke-width="1.2"/>
<text x="355.9" y="174" text-anchor="middle" font-size="11" fill="currentColor">34</text>
<rect x="373.4" y="138.6" width="18.8" height="21.4" rx="2" class="s-blue f-blue" stroke-width="1.2"/>
<text x="382.8" y="174" text-anchor="middle" font-size="11" fill="currentColor">36</text>
<rect x="400.3" y="146.5" width="18.8" height="13.5" rx="2" class="s-blue f-blue" stroke-width="1.2"/>
<text x="409.7" y="174" text-anchor="middle" font-size="11" fill="currentColor">38</text>
<rect x="427.2" y="151.7" width="18.8" height="8.3" rx="2" class="s-blue f-blue" stroke-width="1.2"/>
<text x="436.6" y="174" text-anchor="middle" font-size="11" fill="currentColor">40</text>
</svg>
<div class="box exam"><p class="t">FAT F1, Q4 (10 marks)</p><p>The life $X$ (years) of a type of car has a Weibull distribution with $\beta=2$. Find $\alpha$, given that the probability that the life exceeds 5 years is $e^{-0.25}$. For these values find the mean and variance of $X$.</p></div>
<div class="wex"><p class="lab">Model answer: FAT F1 Q4</p>
<p class="sol">Solution</p>
<ol><li>Weibull (same form as CAT-2 F2): $f(x)=\alpha\beta x^{\beta-1}e^{-\alpha x^\beta}$, so $P(X&gt;x)=e^{-\alpha x^\beta}$.</li><li>$P(X&gt;5)=e^{-\alpha\cdot25}=e^{-0.25}\Rightarrow\alpha=0.01$.</li><li>Mean $=\alpha^{-1/\beta}\Gamma(1+\frac1\beta)=(0.01)^{-1/2}\Gamma(1.5)=10\times\frac{\sqrt\pi}2=8.862$ years.</li><li>Variance $=\alpha^{-2/\beta}\left[\Gamma(1+\frac2\beta)-\Gamma^2(1+\frac1\beta)\right]=100\left[1-\frac\pi4\right]=21.46$ (sd 4.63 years).</li></ol>
<p class="ans">Answer: $\alpha=0.01$; mean 8.86 years; variance 21.46.</p><p class="ans">Marking: 3 + 3 + 4.</p></div>
<svg class="fig" viewBox="0 0 460 200" role="img" aria-label="Weibull density with alpha 0.01 and beta 2; green area beyond 5 years equals e to the minus 0.25; mean 8.86 years.">
<text x="230" y="15" text-anchor="middle" font-size="12" class="t-mute">FAT Q4: Weibull, alpha = 0.01, beta = 2</text>
<path d="M113,166 L113,46.6 L118.9,42.7 L124.9,39.6 L130.8,37.2 L136.7,35.6 L142.6,34.7 L148.6,34.5 L154.5,35 L160.4,36.1 L166.4,37.7 L172.3,39.9 L178.2,42.7 L184.1,45.8 L190.1,49.3 L196,53.2 L201.9,57.4 L207.9,61.8 L213.8,66.4 L219.7,71.1 L225.6,75.9 L231.6,80.8 L237.5,85.7 L243.4,90.5 L249.4,95.3 L255.3,100 L261.2,104.6 L267.1,109.1 L273.1,113.4 L279,117.5 L284.9,121.5 L290.9,125.2 L296.8,128.8 L302.7,132.1 L308.6,135.3 L314.6,138.2 L320.5,140.9 L326.4,143.4 L332.4,145.8 L338.3,147.9 L344.2,149.9 L350.1,151.7 L356.1,153.3 L362,154.8 L367.9,156.1 L373.9,157.3 L379.8,158.4 L385.7,159.3 L391.6,160.2 L397.6,161 L403.5,161.6 L409.4,162.2 L415.4,162.7 L421.3,163.2 L427.2,163.6 L433.1,164 L439.1,164.3 L445,164.5 L445,166 Z" class="f-green" stroke="none"/>
<line x1="30" y1="166" x2="445" y2="166" stroke="currentColor" stroke-width="1"/>
<path d="M30,166 L35.9,155.1 L41.9,144.2 L47.8,133.5 L53.7,123.1 L59.6,113 L65.6,103.2 L71.5,94 L77.4,85.3 L83.4,77.1 L89.3,69.6 L95.2,62.8 L101.1,56.6 L107.1,51.3 L113,46.6 L118.9,42.7 L124.9,39.6 L130.8,37.2 L136.7,35.6 L142.6,34.7 L148.6,34.5 L154.5,35 L160.4,36.1 L166.4,37.7 L172.3,39.9 L178.2,42.7 L184.1,45.8 L190.1,49.3 L196,53.2 L201.9,57.4 L207.9,61.8 L213.8,66.4 L219.7,71.1 L225.6,75.9 L231.6,80.8 L237.5,85.7 L243.4,90.5 L249.4,95.3 L255.3,100 L261.2,104.6 L267.1,109.1 L273.1,113.4 L279,117.5 L284.9,121.5 L290.9,125.2 L296.8,128.8 L302.7,132.1 L308.6,135.3 L314.6,138.2 L320.5,140.9 L326.4,143.4 L332.4,145.8 L338.3,147.9 L344.2,149.9 L350.1,151.7 L356.1,153.3 L362,154.8 L367.9,156.1 L373.9,157.3 L379.8,158.4 L385.7,159.3 L391.6,160.2 L397.6,161 L403.5,161.6 L409.4,162.2 L415.4,162.7 L421.3,163.2 L427.2,163.6 L433.1,164 L439.1,164.3 L445,164.5" fill="none" class="s-acc" stroke-width="2.2"/>
<line x1="30" y1="166" x2="30" y2="170" stroke="currentColor"/>
<text x="30" y="182" text-anchor="middle" font-size="11" fill="currentColor">0</text>
<line x1="196" y1="166" x2="196" y2="170" stroke="currentColor"/>
<text x="196" y="182" text-anchor="middle" font-size="11" fill="currentColor">10</text>
<line x1="362" y1="166" x2="362" y2="170" stroke="currentColor"/>
<text x="362" y="182" text-anchor="middle" font-size="11" fill="currentColor">20 yr</text>
<line x1="113" y1="166" x2="113" y2="28" class="s-green" stroke-width="1.6" stroke-dasharray="4 3"/>
<text x="113" y="26" text-anchor="middle" font-size="11" class="t-green">5 yr</text>
<line x1="177.1" y1="166" x2="177.1" y2="28" class="s-purple" stroke-width="1.6" stroke-dasharray="4 3"/>
<text x="177.1" y="26" text-anchor="middle" font-size="11" class="t-purple">mean 8.86</text>

</svg>
<div class="box exam"><p class="t">FAT F1, Q5 (10 marks)</p><p>Before an increase in excise duty on tea, 800 out of a sample of 1000 people were tea consumers. After the increase, 800 of a sample of 1200 were consumers. Is there a significant decrease in the consumption of tea after the increase in duty?</p></div>
<div class="wex"><p class="lab">Model answer: FAT F1 Q5</p>
<p class="sol">Solution</p>
<ol><li>$\hat p_1=800/1000=0.8$ (before), $\hat p_2=800/1200=0.6667$ (after).</li><li>$H_0:p_1=p_2$; $H_1:p_1&gt;p_2$ (decrease), one-tailed, $\alpha=0.05$, $z_\alpha=1.645$.</li><li>$\hat P=\frac{1600}{2200}=0.7273$, $\hat Q=0.2727$; $SE=\sqrt{0.7273(0.2727)\left(\frac1{1000}+\frac1{1200}\right)}=0.01907$.</li><li>$z=\frac{0.8-0.6667}{0.01907}=6.99$.</li><li>$6.99&gt;1.645$ (even $&gt;2.326$ at 1%): reject $H_0$.</li></ol>
<p class="ans">Answer: $z=6.99$; tea consumption decreased significantly after the duty increase.</p><p class="ans">Marking: 2 + 2 + 3 + 1 + 2.</p></div>
<div class="box exam"><p class="t">FAT F1, Q6(a) (10 marks)</p><p>Two independent samples of eight and seven items had the values: Sample 1: 9, 11, 13, 11, 15, 9, 12, 14; Sample 2: 10, 12, 10, 14, 9, 8, 10. Do the two estimates of population variance differ significantly at 5% level?</p></div>
<div class="wex"><p class="lab">Model answer: FAT F1 Q6(a)</p>
<p class="sol">Solution</p>
<ol><li>$H_0:\sigma_1^2=\sigma_2^2$, $H_1:\sigma_1^2\ne\sigma_2^2$.</li><li>Sample 1: $n_1=8$, $\sum x=94$, $\bar x_1=11.75$, $\sum x^2=1138$, $S_{11}=1138-\frac{94^2}8=33.5$, $s_1^2=\frac{33.5}7=4.786$.</li><li>Sample 2: $n_2=7$, $\sum y=73$, $\bar y=10.43$, $\sum y^2=785$, $S_{22}=785-\frac{73^2}7=23.714$, $s_2^2=\frac{23.714}6=3.952$.</li><li>$F=\frac{s_1^2}{s_2^2}=\frac{4.786}{3.952}=1.211$ with $(7,6)$ df (larger variance on top).</li><li>$F_{0.05}(7,6)=4.21$. $1.211&lt;4.21$: do not reject $H_0$.</li></ol>
<p class="ans">Answer: $F=1.21$; the two variance estimates do not differ significantly.</p><p class="ans">Marking: 1 + 3 + 3 + 1 + 2.</p></div>
<svg class="fig" viewBox="0 0 460 200" role="img" aria-label="F density with 7 and 6 df; red rejection region beyond 4.21; computed F of 1.21 lies in the acceptance region.">
<text x="230" y="15" text-anchor="middle" font-size="12" class="t-mute">FAT Q6(a): F(7, 6), 5% critical 4.21</text>
<path d="M320.8,166 L320.8,160.9 L327,161.2 L333.2,161.4 L339.4,161.7 L345.6,161.9 L351.8,162.2 L358,162.4 L364.3,162.6 L370.5,162.8 L376.7,162.9 L382.9,163.1 L389.1,163.3 L395.3,163.4 L401.5,163.5 L407.7,163.7 L413.9,163.8 L420.2,163.9 L426.4,164 L432.6,164.1 L438.8,164.2 L445,164.3 L445,166 Z" class="f-red" stroke="none"/>
<line x1="30" y1="166" x2="445" y2="166" stroke="currentColor" stroke-width="1"/>
<path d="M30,165.3 L35.9,141.1 L41.9,102.7 L47.8,70.1 L53.7,48.7 L59.6,37.7 L65.6,34.5 L71.5,36.6 L77.4,41.9 L83.4,49.1 L89.3,57.2 L95.2,65.6 L101.1,73.8 L107.1,81.7 L113,89.1 L118.9,95.9 L124.9,102.1 L130.8,107.8 L136.7,113 L142.6,117.7 L148.6,121.9 L154.5,125.7 L160.4,129.2 L166.4,132.3 L172.3,135.1 L178.2,137.6 L184.1,139.9 L190.1,142 L196,143.9 L201.9,145.6 L207.9,147.2 L213.8,148.6 L219.7,149.9 L225.6,151.1 L231.6,152.1 L237.5,153.1 L243.4,154 L249.4,154.8 L255.3,155.6 L261.2,156.3 L267.1,156.9 L273.1,157.5 L279,158 L284.9,158.5 L290.9,159 L296.8,159.4 L302.7,159.8 L308.6,160.2 L314.6,160.5 L320.5,160.8 L326.4,161.1 L332.4,161.4 L338.3,161.7 L344.2,161.9 L350.1,162.1 L356.1,162.3 L362,162.5 L367.9,162.7 L373.9,162.9 L379.8,163 L385.7,163.2 L391.6,163.3 L397.6,163.4 L403.5,163.6 L409.4,163.7 L415.4,163.8 L421.3,163.9 L427.2,164 L433.1,164.1 L439.1,164.2 L445,164.3" fill="none" class="s-acc" stroke-width="2.2"/>
<line x1="98" y1="166" x2="98" y2="170" stroke="currentColor"/>
<text x="98" y="182" text-anchor="middle" font-size="11" fill="currentColor">1</text>
<line x1="236.8" y1="166" x2="236.8" y2="170" stroke="currentColor"/>
<text x="236.8" y="182" text-anchor="middle" font-size="11" fill="currentColor">3</text>
<line x1="375.6" y1="166" x2="375.6" y2="170" stroke="currentColor"/>
<text x="375.6" y="182" text-anchor="middle" font-size="11" fill="currentColor">5</text>
<line x1="320.8" y1="166" x2="320.8" y2="28" class="s-red" stroke-width="1.6" stroke-dasharray="4 3"/>
<text x="320.8" y="26" text-anchor="middle" font-size="11" class="t-red">4.21</text>
<line x1="112.7" y1="166" x2="112.7" y2="28" class="s-blue" stroke-width="1.6" stroke-dasharray="4 3"/>
<text x="112.7" y="26" text-anchor="middle" font-size="11" class="t-blue">F = 1.21</text>

</svg>
<div class="box exam"><p class="t">FAT F1, Q6(b) (10 marks)</p><p>(OR) 3759 individuals were interviewed on a political proposal; 1872 were men and the rest women. 2257 were in favour and 917 opposed. 243 men were undecided and 442 women were opposed. Do you justify or contradict the hypothesis that there is no association between sex and attitude?</p></div>
<div class="wex"><p class="lab">Model answer: FAT F1 Q6(b)</p>
<p class="sol">Solution</p>
<ol><li>Complete the table first. Women $=3759-1872=1887$; undecided $=3759-2257-917=585$; men opposed $=917-442=475$; women undecided $=585-243=342$; men in favour $=1872-475-243=1154$; women in favour $=2257-1154=1103$.<div class="tw"><table><tr><th class="l"></th><th>Favour</th><th>Opposed</th><th>Undecided</th><th>Total</th></tr><tr><td class="l">Men</td><td>1154</td><td>475</td><td>243</td><td>1872</td></tr><tr><td class="l">Women</td><td>1103</td><td>442</td><td>342</td><td>1887</td></tr><tr><td class="l">Total</td><td>2257</td><td>917</td><td>585</td><td>3759</td></tr></table></div>
</li><li>$H_0$: sex and attitude are independent. Expected $E=RC/N$: men 1124.00, 456.67, 291.33; women 1133.00, 460.33, 293.67.</li><li>$\chi^2=0.801+0.736+8.019+0.795+0.730+7.955=19.03$.</li><li>$\nu=(2-1)(3-1)=2$, $\chi^2_{0.05,2}=5.991$. $19.03&gt;5.991$: reject $H_0$.</li></ol>
<p class="ans">Answer: $\chi^2=19.03$; the data contradict the hypothesis: attitude is associated with sex (mostly through the undecided group).</p><p class="ans">Marking: 3 (complete table) + 2 (expected) + 2 ($\chi^2$) + 1 + 2.</p></div>
<div class="box tip"><p class="t">Exam tip</p><p>When a question gives scattered totals, build the full contingency table <i>before</i> anything else and check every row and column total. That table alone usually earns 3 marks.</p></div>
<div class="box exam"><p class="t">FAT F1, Q7 (10 marks)</p><p>Twelve recruits were given a selection test and, after training, a proficiency test:</p><div class="tw"><table><tr><th class="l">Recruit</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th><th>11</th><th>12</th></tr><tr><td class="l">Selection</td><td>44</td><td>49</td><td>52</td><td>54</td><td>47</td><td>76</td><td>65</td><td>60</td><td>63</td><td>58</td><td>50</td><td>67</td></tr><tr><td class="l">Proficiency</td><td>48</td><td>55</td><td>45</td><td>60</td><td>43</td><td>80</td><td>58</td><td>50</td><td>77</td><td>46</td><td>47</td><td>65</td></tr></table></div>
<p>Calculate the rank correlation coefficient and comment.</p></div>
<div class="wex"><p class="lab">Model answer: FAT F1 Q7</p>
<p class="sol">Solution</p>
<ol><li>Rank each test from the highest (rank 1); there are no ties.<div class="tw"><table><tr><th class="l">Recruit</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th><th>11</th><th>12</th></tr><tr><td class="l">$R_1$</td><td>12</td><td>10</td><td>8</td><td>7</td><td>11</td><td>1</td><td>3</td><td>5</td><td>4</td><td>6</td><td>9</td><td>2</td></tr><tr><td class="l">$R_2$</td><td>8</td><td>6</td><td>11</td><td>4</td><td>12</td><td>1</td><td>5</td><td>7</td><td>2</td><td>10</td><td>9</td><td>3</td></tr><tr><td class="l">$d$</td><td>4</td><td>4</td><td>-3</td><td>3</td><td>-1</td><td>0</td><td>-2</td><td>-2</td><td>2</td><td>-4</td><td>0</td><td>-1</td></tr><tr><td class="l">$d^2$</td><td>16</td><td>16</td><td>9</td><td>9</td><td>1</td><td>0</td><td>4</td><td>4</td><td>4</td><td>16</td><td>0</td><td>1</td></tr></table></div>
</li><li>$\sum d=0$ (check) and $\sum d^2=80$.</li><li>$\rho=1-\frac{6\sum d^2}{n(n^2-1)}=1-\frac{6(80)}{12(143)}=1-\frac{480}{1716}=0.7203$.</li><li>Comment: a fairly strong positive association. Recruits who did well in the selection test generally did well in proficiency, so the selection test is a useful screen. (Optional check: $t=\rho\sqrt{n-2}/\sqrt{1-\rho^2}=3.28&gt;t_{0.025,10}=2.228$, so it is significant.)</li></ol>
<p class="ans">Answer: $\rho=0.72$, a high positive rank correlation.</p><p class="ans">Marking: 4 (ranks) + 2 ($\sum d^2$) + 2 ($ho$) + 2 (comment).</p></div>
<svg class="fig" viewBox="0 0 420 250" role="img" aria-label="Scatter of selection-test rank against proficiency rank for 12 recruits; points cluster around the 45 degree line, rho 0.72.">
<text x="210" y="15" text-anchor="middle" font-size="12" class="t-mute">FAT Q7: rank vs rank (closer to the line = closer agreement)</text>
<line x1="40" y1="214" x2="405" y2="214" stroke="currentColor"/>
<line x1="40" y1="214" x2="40" y2="24" stroke="currentColor"/>
<text x="40" y="227" text-anchor="middle" font-size="10" class="t-mute">0</text>
<text x="96.2" y="227" text-anchor="middle" font-size="10" class="t-mute">2</text>
<text x="152.3" y="227" text-anchor="middle" font-size="10" class="t-mute">4</text>
<text x="208.5" y="227" text-anchor="middle" font-size="10" class="t-mute">6</text>
<text x="264.6" y="227" text-anchor="middle" font-size="10" class="t-mute">8</text>
<text x="320.8" y="227" text-anchor="middle" font-size="10" class="t-mute">10</text>
<text x="376.9" y="227" text-anchor="middle" font-size="10" class="t-mute">12</text>
<text x="36" y="217" text-anchor="end" font-size="10" class="t-mute">0</text>
<text x="36" y="187.8" text-anchor="end" font-size="10" class="t-mute">2</text>
<text x="36" y="158.5" text-anchor="end" font-size="10" class="t-mute">4</text>
<text x="36" y="129.3" text-anchor="end" font-size="10" class="t-mute">6</text>
<text x="36" y="100.1" text-anchor="end" font-size="10" class="t-mute">8</text>
<text x="36" y="70.8" text-anchor="end" font-size="10" class="t-mute">10</text>
<text x="36" y="41.6" text-anchor="end" font-size="10" class="t-mute">12</text>
<text x="222" y="244" text-anchor="middle" font-size="11" fill="currentColor">rank in selection test</text>
<text x="12" y="119" font-size="11" fill="currentColor" transform="rotate(-90 12 119)" text-anchor="middle">rank in proficiency</text>
<line x1="40" y1="214" x2="405" y2="24" class="s-gray" stroke-width="2"/>
<text x="403" y="38" text-anchor="end" font-size="11" class="t-gray">perfect agreement</text>
<circle cx="376.9" cy="97.1" r="4" class="d-blue"/>
<circle cx="320.8" cy="126.3" r="4" class="d-blue"/>
<circle cx="264.6" cy="53.2" r="4" class="d-blue"/>
<circle cx="236.5" cy="155.5" r="4" class="d-blue"/>
<circle cx="348.8" cy="38.6" r="4" class="d-blue"/>
<circle cx="68.1" cy="199.4" r="4" class="d-blue"/>
<circle cx="124.2" cy="140.9" r="4" class="d-blue"/>
<circle cx="180.4" cy="111.7" r="4" class="d-blue"/>
<circle cx="152.3" cy="184.8" r="4" class="d-blue"/>
<circle cx="208.5" cy="67.8" r="4" class="d-blue"/>
<circle cx="292.7" cy="82.5" r="4" class="d-blue"/>
<circle cx="96.2" cy="170.2" r="4" class="d-blue"/>
</svg>
<div class="box exam"><p class="t">FAT F1, Q8 (10 marks)</p><p>From the data below find (i) the two regression equations, (ii) the coefficient of correlation, (iii) $Y$ when $X=30$.</p><div class="tw"><table><tr><th class="l">X</th><th>25</th><th>28</th><th>35</th><th>32</th><th>31</th><th>36</th><th>29</th><th>38</th><th>34</th><th>32</th></tr><tr><td class="l">Y</td><td>43</td><td>46</td><td>49</td><td>41</td><td>36</td><td>32</td><td>31</td><td>30</td><td>33</td><td>39</td></tr></table></div>
</div>
<div class="wex"><p class="lab">Model answer: FAT F1 Q8</p>
<p class="sol">Solution</p>
<ol><li>$\bar X=320/10=32$, $\bar Y=380/10=38$. Deviations $dx=X-32$, $dy=Y-38$:<div class="tw"><table><tr><th class="l">$dx$</th><th>-7</th><th>-4</th><th>3</th><th>0</th><th>-1</th><th>4</th><th>-3</th><th>6</th><th>2</th><th>0</th></tr><tr><td class="l">$dy$</td><td>5</td><td>8</td><td>11</td><td>3</td><td>-2</td><td>-6</td><td>-7</td><td>-8</td><td>-5</td><td>1</td></tr><tr><td class="l">$dx\,dy$</td><td>-35</td><td>-32</td><td>33</td><td>0</td><td>2</td><td>-24</td><td>21</td><td>-48</td><td>-10</td><td>0</td></tr></table></div>
</li><li>$\sum dx^2=140$, $\sum dy^2=398$, $\sum dx\,dy=-93$.</li><li>$b_{yx}=\frac{-93}{140}=-0.6643$, $b_{xy}=\frac{-93}{398}=-0.2337$.</li><li>Y on X: $Y-38=-0.6643(X-32)\Rightarrow Y=59.26-0.6643X$. X on Y: $X-32=-0.2337(Y-38)\Rightarrow X=40.88-0.2337Y$.</li><li>$r=\frac{-93}{\sqrt{140\times398}}=-0.394$; check $r^2=b_{yx}b_{xy}=0.1552$, $r=-\sqrt{0.1552}$ (same sign as the $b$s).</li><li>(iii) Use Y on X: $Y=59.26-0.6643(30)=39.33$.</li></ol>
<p class="ans">Answer: $Y=59.26-0.664X$; $X=40.88-0.234Y$; $r=-0.394$; $Y(30)=39.33$.</p><p class="ans">Marking: 2 (means, sums) + 4 (two lines) + 2 ($r$) + 2 (estimate).</p></div>
<svg class="fig" viewBox="0 0 460 260" role="img" aria-label="Scatter of 10 points with the regression line of Y on X (blue) and X on Y (red) crossing at the means (32, 38). The estimate at X = 30 is 39.33.">
<text x="230" y="15" text-anchor="middle" font-size="12" class="t-mute">FAT Q8: both regression lines meet at the means</text>
<line x1="40" y1="224" x2="445" y2="224" stroke="currentColor"/>
<line x1="40" y1="224" x2="40" y2="24" stroke="currentColor"/>
<text x="87.6" y="237" text-anchor="middle" font-size="10" class="t-mute">25</text>
<text x="206.8" y="237" text-anchor="middle" font-size="10" class="t-mute">30</text>
<text x="325.9" y="237" text-anchor="middle" font-size="10" class="t-mute">35</text>
<text x="445" y="237" text-anchor="middle" font-size="10" class="t-mute">40</text>
<text x="36" y="209.6" text-anchor="end" font-size="10" class="t-mute">30</text>
<text x="36" y="166.1" text-anchor="end" font-size="10" class="t-mute">35</text>
<text x="36" y="122.7" text-anchor="end" font-size="10" class="t-mute">40</text>
<text x="36" y="79.2" text-anchor="end" font-size="10" class="t-mute">45</text>
<text x="36" y="35.7" text-anchor="end" font-size="10" class="t-mute">50</text>
<text x="242" y="254" text-anchor="middle" font-size="11" fill="currentColor">X</text>
<text x="12" y="124" font-size="11" fill="currentColor" transform="rotate(-90 12 124)" text-anchor="middle">Y</text>
<line x1="40" y1="85.1" x2="445" y2="183.3" class="s-blue" stroke-width="2"/>
<text x="443" y="197.3" text-anchor="end" font-size="11" class="t-blue">Y on X</text>
<line x1="310" y1="224" x2="182" y2="24" class="s-red" stroke-width="2"/>
<text x="180" y="18" text-anchor="end" font-size="11" class="t-red">X on Y</text>
<circle cx="87.6" cy="93.6" r="4" class="d-blue"/>
<circle cx="159.1" cy="67.5" r="4" class="d-blue"/>
<circle cx="325.9" cy="41.4" r="4" class="d-blue"/>
<circle cx="254.4" cy="111" r="4" class="d-blue"/>
<circle cx="230.6" cy="154.4" r="4" class="d-blue"/>
<circle cx="349.7" cy="189.2" r="4" class="d-blue"/>
<circle cx="182.9" cy="197.9" r="4" class="d-blue"/>
<circle cx="397.4" cy="206.6" r="4" class="d-blue"/>
<circle cx="302.1" cy="180.5" r="4" class="d-blue"/>
<circle cx="254.4" cy="128.3" r="4" class="d-blue"/>
<circle cx="254.4" cy="137" r="5.5" class="d-amber"/>
<text x="262.4" y="131" font-size="11" class="t-amber">means (32, 38)</text>
<circle cx="206.8" cy="125.5" r="5.5" class="d-green"/>
<text x="214.8" y="119.5" font-size="11" class="t-green">X = 30: Y = 39.33</text>
</svg>
<div class="box warn"><p class="t">Common mistake</p><p>Using the X-on-Y line to estimate $Y$. To predict $Y$ from a given $X$, always use the regression of $Y$ on $X$. And the sign of $r$ is the common sign of $b_{yx}$ and $b_{xy}$; here both are negative so $r=-0.394$, not $+0.394$.</p></div>
<div class="box exam"><p class="t">FAT F1, Q9 (10 marks)</p><p>A completely randomized design with 10 plots and 3 treatments gave:</p><div class="tw"><table><tr><th class="l">Plot</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th></tr><tr><td class="l">Treatment</td><td>A</td><td>B</td><td>C</td><td>A</td><td>C</td><td>C</td><td>A</td><td>B</td><td>A</td><td>B</td></tr><tr><td class="l">Yield</td><td>5</td><td>4</td><td>3</td><td>7</td><td>5</td><td>1</td><td>3</td><td>4</td><td>1</td><td>7</td></tr></table></div>
<p>Analyse the results for treatment effects.</p></div>
<div class="wex"><p class="lab">Model answer: FAT F1 Q9</p>
<p class="sol">Solution</p>
<ol><li>Group the yields: A: 5, 7, 3, 1 (total 16, $n=4$); B: 4, 4, 7 (15, $n=3$); C: 3, 5, 1 (9, $n=3$). $H_0$: the three treatment means are equal.</li><li>$T=40$, $N=10$, $CF=\frac{40^2}{10}=160$. $\sum x^2=200$, $TSS=200-160=40$.</li><li>$SST=\frac{16^2}4+\frac{15^2}3+\frac{9^2}3-160=64+75+27-160=6$; $SSE=40-6=34$.</li><li>ANOVA table:<div class="tw"><table><tr><th class="l">Source</th><th>SS</th><th>df</th><th>MS</th><th>F</th></tr><tr><td class="l">Treatments</td><td>6</td><td>2</td><td>3.000</td><td></td></tr><tr><td class="l">Error</td><td>34</td><td>7</td><td>4.857</td><td>$\frac{4.857}{3}=1.62$</td></tr><tr><td class="l">Total</td><td>40</td><td>9</td><td></td><td></td></tr></table></div>
</li><li>Since MSE &gt; MST, take $F=\frac{MSE}{MST}=1.62$ with $(7,2)$ df; $F_{0.05}(7,2)=19.35$. (Equivalently $F=0.618&lt;1$ with $(2,7)$ df.) Not significant.</li></ol>
<p class="ans">Answer: $F=1.62&lt;19.35$; no significant difference between the treatments.</p><p class="ans">Marking: 2 (grouping, CF) + 3 (SS) + 3 (table) + 2 (decision).</p></div>
<div class="box tip"><p class="t">Exam tip</p><p>When the treatment mean square is smaller than the error mean square, VIT keys invert the ratio so that $F&gt;1$ and swap the df. Writing "$F&lt;1$, hence not significant" is also accepted.</p></div>
<div class="box exam"><p class="t">FAT F1, Q10 (10 marks)</p><p>Three varieties of a crop are tested in a randomized block design with four replications. The layout and yields (kg) are:</p><div class="tw"><table><tr><th></th><th></th><th></th><th></th></tr><tr><td>C48</td><td>A51</td><td>B52</td><td>A49</td></tr><tr><td>A47</td><td>B49</td><td>C52</td><td>C51</td></tr><tr><td>B49</td><td>C53</td><td>A49</td><td>B50</td></tr></table></div>
<p>Analyse for significance.</p></div>
<div class="wex"><p class="lab">Model answer: FAT F1 Q10</p>
<p class="sol">Solution</p>
<ol><li>Each <b>column</b> holds A, B, C once, so the columns are the 4 blocks (a row contains A twice, so rows cannot be blocks).</li><li>Variety totals: A $47+51+49+49=196$, B $49+49+52+50=200$, C $48+53+52+51=204$. Block totals: 144, 153, 153, 150. $T=600$, $N=12$.</li><li>Code $x-50$ to simplify: coded values sum to 0 and $\sum(\text{coded})^2=36$, so $CF=0$ and $TSS=36$.</li><li>$SS_V=\frac{(-4)^2+0^2+4^2}{4}=8$ (coded variety totals $-4,0,4$); $SS_B=\frac{(-6)^2+3^2+3^2+0^2}{3}=18$; $SSE=36-8-18=10$.</li><li>ANOVA table:<div class="tw"><table><tr><th class="l">Source</th><th>SS</th><th>df</th><th>MS</th><th>F</th><th>$F_{0.05}$</th></tr><tr><td class="l">Varieties</td><td>8</td><td>2</td><td>4.00</td><td>2.40</td><td>5.14</td></tr><tr><td class="l">Blocks</td><td>18</td><td>3</td><td>6.00</td><td>3.60</td><td>4.76</td></tr><tr><td class="l">Error</td><td>10</td><td>6</td><td>1.667</td><td></td><td></td></tr><tr><td class="l">Total</td><td>36</td><td>11</td><td></td><td></td><td></td></tr></table></div>
</li><li>Varieties: $2.40&lt;5.14$, not significant. Blocks: $3.60&lt;4.76$, not significant.</li></ol>
<p class="ans">Answer: neither the varieties nor the blocks differ significantly at 5%.</p><p class="ans">Marking: 2 (identify blocks, totals) + 4 (SS) + 2 (table) + 2 (decisions).</p></div>
<svg class="fig" viewBox="0 0 420 170" role="img" aria-label="RBD layout: 4 blocks shown as columns, each containing varieties A, B, C once. Column 1: C48 A47 B49; column 2: A51 B49 C53; column 3: B52 C52 A49; column 4: A49 C51 B50.">
<text x="210" y="15" text-anchor="middle" font-size="12" class="t-mute">FAT Q10 layout: each COLUMN is a block containing A, B, C once</text>
<rect x="60" y="30" width="70" height="30" rx="5" class="s-purple f-purple" stroke-width="1.5"/>
<text x="95" y="50" text-anchor="middle" font-size="13" class="t-purple">C48</text>
<rect x="140" y="30" width="70" height="30" rx="5" class="s-blue f-blue" stroke-width="1.5"/>
<text x="175" y="50" text-anchor="middle" font-size="13" class="t-blue">A51</text>
<rect x="220" y="30" width="70" height="30" rx="5" class="s-green f-green" stroke-width="1.5"/>
<text x="255" y="50" text-anchor="middle" font-size="13" class="t-green">B52</text>
<rect x="300" y="30" width="70" height="30" rx="5" class="s-blue f-blue" stroke-width="1.5"/>
<text x="335" y="50" text-anchor="middle" font-size="13" class="t-blue">A49</text>
<rect x="60" y="66" width="70" height="30" rx="5" class="s-blue f-blue" stroke-width="1.5"/>
<text x="95" y="86" text-anchor="middle" font-size="13" class="t-blue">A47</text>
<rect x="140" y="66" width="70" height="30" rx="5" class="s-green f-green" stroke-width="1.5"/>
<text x="175" y="86" text-anchor="middle" font-size="13" class="t-green">B49</text>
<rect x="220" y="66" width="70" height="30" rx="5" class="s-purple f-purple" stroke-width="1.5"/>
<text x="255" y="86" text-anchor="middle" font-size="13" class="t-purple">C52</text>
<rect x="300" y="66" width="70" height="30" rx="5" class="s-purple f-purple" stroke-width="1.5"/>
<text x="335" y="86" text-anchor="middle" font-size="13" class="t-purple">C51</text>
<rect x="60" y="102" width="70" height="30" rx="5" class="s-green f-green" stroke-width="1.5"/>
<text x="95" y="122" text-anchor="middle" font-size="13" class="t-green">B49</text>
<rect x="140" y="102" width="70" height="30" rx="5" class="s-purple f-purple" stroke-width="1.5"/>
<text x="175" y="122" text-anchor="middle" font-size="13" class="t-purple">C53</text>
<rect x="220" y="102" width="70" height="30" rx="5" class="s-blue f-blue" stroke-width="1.5"/>
<text x="255" y="122" text-anchor="middle" font-size="13" class="t-blue">A49</text>
<rect x="300" y="102" width="70" height="30" rx="5" class="s-green f-green" stroke-width="1.5"/>
<text x="335" y="122" text-anchor="middle" font-size="13" class="t-green">B50</text>
<text x="95" y="155" text-anchor="middle" font-size="11" fill="currentColor">Block 1: 144</text>
<text x="175" y="155" text-anchor="middle" font-size="11" fill="currentColor">Block 2: 153</text>
<text x="255" y="155" text-anchor="middle" font-size="11" fill="currentColor">Block 3: 153</text>
<text x="335" y="155" text-anchor="middle" font-size="11" fill="currentColor">Block 4: 150</text>
</svg>
<div class="box danger"><p class="t">Trap in this layout</p><p>Reading the rows as blocks gives a wrong analysis: row 1 contains A twice and no third variety pattern, which is impossible in an RBD. Check that every block contains each treatment exactly once before you compute anything.</p></div>
<div class="steps"><div class="st"><b>Q1 and Q2 (Module 1, 20 marks):</b> a tree and a table. Fast marks, aim for 25 minutes in total.</div><div class="st"><b>Q3 and Q4 (Module 2):</b> identify the model by its wording: "$k$-th success on the $n$-th trial" is negative binomial; Weibull uses the given $\alpha,\beta$ form.</div><div class="st"><b>Q5 and Q6 (Module 3):</b> five-step layout; pick the (OR) whose arithmetic you trust more (the F-test is shorter than the chi-square).</div><div class="st"><b>Q7 and Q8 (Module 4):</b> rank table, deviation table. Keep columns tidy: each column total is a checkpoint.</div><div class="st"><b>Q9 and Q10 (Module 5):</b> totals, CF, SS, ANOVA table, decision. Coding (subtract a constant) saves time and changes no SS.</div></div>
<div class="tool"><p class="tt">ANOVA calculator <span>CRD (unequal groups) or RBD (rows = treatments, columns = blocks)</span></p>
<div class="row"><label>Design <select data-x="d"><option value="crd">CRD: one line per treatment</option><option value="rbd">RBD: one line per treatment, same blocks in each column</option></select></label></div>
<div class="row"><textarea data-x="t" rows="4" cols="34">5 7 3 1
4 4 7
3 5 1</textarea><button class="btn p" data-x="go">Analyse</button></div>
<div class="out" data-x="o">Each line is one treatment. Press Analyse.</div></div>
<h2>Quick revision</h2>
<div class="flips"><div class="flip"><div class="fr">Negative binomial pmf</div><div class="bk">$\binom{x-1}{r-1}p^rq^{x-r}$, mean $r/p$</div></div><div class="flip"><div class="fr">Weibull variance (paper form)</div><div class="bk">$\alpha^{-2/\beta}[\Gamma(1+2/\beta)-\Gamma^2(1+1/\beta)]$</div></div><div class="flip"><div class="fr">F-test numerator</div><div class="bk">the larger sample variance</div></div><div class="flip"><div class="fr">Spearman (no ties)</div><div class="bk">$1-\frac{6\sum d^2}{n(n^2-1)}$</div></div><div class="flip"><div class="fr">Regression of Y on X</div><div class="bk">$Y-\bar Y=b_{yx}(X-\bar X)$</div></div><div class="flip"><div class="fr">$r$ from the two slopes</div><div class="bk">$r=\pm\sqrt{b_{yx}b_{xy}}$, sign of the slopes</div></div><div class="flip"><div class="fr">CRD: SS treatments</div><div class="bk">$\sum T_i^2/n_i-CF$</div></div><div class="flip"><div class="fr">RBD error df</div><div class="bk">$(t-1)(b-1)$</div></div><div class="flip"><div class="fr">Coding in ANOVA</div><div class="bk">subtracting a constant changes no SS</div></div><div class="flip"><div class="fr">How to spot the blocks in an RBD layout</div><div class="bk">the lines that contain every treatment once</div></div></div>
`,
  quiz: [
    {q: String.raw`FAT Q1(a): P(defective) for the bolt factory is`, o: [String.raw`0.11`, String.raw`0.0345`, String.raw`0.0367`, String.raw`0.033`], a: 1, w: String.raw`0.0125 + 0.014 + 0.008.`},
    {q: String.raw`FAT Q1(a): which machine most likely produced the defective bolt?`, o: [String.raw`B (0.406)`, String.raw`A (0.362)`, String.raw`C (0.232)`, String.raw`all equally likely`], a: 0, w: String.raw`B has the largest product prior x likelihood, 0.014.`},
    {q: String.raw`FAT Q1(b): $P(\text{woman}\mid A)$ =`, o: [String.raw`3/5`, String.raw`0.28`, String.raw`5/14`, String.raw`9/14`], a: 3, w: String.raw`0.18 / 0.28.`},
    {q: String.raw`In FAT Q2, $P(X\le1)$ =`, o: [String.raw`5/8`, String.raw`1/4`, String.raw`7/8`, String.raw`23/64`], a: 2, w: String.raw`$1/4+5/8$.`},
    {q: String.raw`In FAT Q2, $P(X\le1\mid Y\le3)$ =`, o: [String.raw`9/28`, String.raw`18/23`, String.raw`9/32`, String.raw`23/64`], a: 1, w: String.raw`$\frac{9/32}{23/64}$.`},
    {q: String.raw`Probability the 10th answer comes on the 20th call (p = 0.4) uses`, o: [String.raw`negative binomial`, String.raw`binomial`, String.raw`geometric`, String.raw`Poisson`], a: 0, w: String.raw`The r-th success on the x-th trial is negative binomial.`},
    {q: String.raw`Expected calls to get 7 answers when p = 0.4:`, o: [String.raw`2.8`, String.raw`7`, String.raw`10.5`, String.raw`17.5`], a: 3, w: String.raw`r/p = 7/0.4.`},
    {q: String.raw`Weibull with $\beta=2$ and $P(X&gt;5)=e^{-0.25}$ gives $\alpha=$`, o: [String.raw`0.05`, String.raw`0.25`, String.raw`0.01`, String.raw`0.1`], a: 2, w: String.raw`$25\alpha=0.25$.`},
    {q: String.raw`In FAT Q5 (tea, before vs after duty), the alternative hypothesis is`, o: [String.raw`p1 not equal to p2`, String.raw`p1 > p2 (one-tailed)`, String.raw`p1 < p2`, String.raw`p1 = p2`], a: 1, w: String.raw`A "decrease" after the duty means the before proportion is larger.`},
    {q: String.raw`FAT Q6(a): F = 1.21 with (7, 6) df. Decision at 5%:`, o: [String.raw`do not reject equal variances`, String.raw`reject equal variances`, String.raw`need a t-test`, String.raw`F must be below 1`], a: 0, w: String.raw`1.21 < 4.21.`},
    {q: String.raw`FAT Q6(b): the chi-square statistic is 19.03 with 2 df. Conclusion:`, o: [String.raw`no association`, String.raw`the test is invalid`, String.raw`use 5 df`, String.raw`sex and attitude are associated`], a: 3, w: String.raw`19.03 > 5.991.`},
    {q: String.raw`FAT Q7: $\sum d^2=80$, $n=12$. Spearman $\rho$ =`, o: [String.raw`0.280`, String.raw`0.533`, String.raw`0.720`, String.raw`0.946`], a: 2, w: String.raw`$1-480/1716$.`},
    {q: String.raw`FAT Q8: $b_{yx}=-0.6643$, $b_{xy}=-0.2337$. Then $r$ =`, o: [String.raw`0.394`, String.raw`-0.394`, String.raw`-0.155`, String.raw`-0.898`], a: 1, w: String.raw`$-\sqrt{0.1552}$; the sign follows the slopes.`},
    {q: String.raw`FAT Q9 (CRD) has error degrees of freedom`, o: [String.raw`7`, String.raw`9`, String.raw`2`, String.raw`8`], a: 0, w: String.raw`N - t = 10 - 3.`},
    {q: String.raw`In FAT Q10, the blocks are`, o: [String.raw`the three rows`, String.raw`the varieties`, String.raw`there are no blocks`, String.raw`the four columns`], a: 3, w: String.raw`Each column contains A, B, C once.`},
    {q: String.raw`FAT Q10: SS varieties = 8, SS blocks = 18, TSS = 36. SSE =`, o: [String.raw`26`, String.raw`18`, String.raw`10`, String.raw`28`], a: 2, w: String.raw`36 - 8 - 18.`},
  ],
  exam: [
    {q: String.raw`<b>FAT F1, Q1(a).</b> <p>In a bolt factory machines A, B and C manufacture 25%, 35% and 40% of the total output. Of their outputs 5%, 4% and 2% are defective. A bolt drawn at random is defective. Find the probability that it was made by A, by B and by C.</p>`, m: 10, ans: String.raw`<ol><li>Priors $P(A)=0.25,P(B)=0.35,P(C)=0.40$; likelihoods $P(D|A)=0.05,P(D|B)=0.04,P(D|C)=0.02$.</li><li>$P(D)=0.25(0.05)+0.35(0.04)+0.40(0.02)=0.0125+0.0140+0.0080=0.0345$.</li><li>$P(A|D)=\frac{0.0125}{0.0345}=\frac{25}{69}=0.3623$; $P(B|D)=\frac{0.0140}{0.0345}=\frac{28}{69}=0.4058$; $P(C|D)=\frac{0.0080}{0.0345}=\frac{16}{69}=0.2319$.</li><li>Check: $25+28+16=69$, so the three posteriors add to 1.</li></ol><p><b>Answer: A 0.3623, B 0.4058, C 0.2319: the defective bolt most likely came from B.</b></p><p><i>Marking: 2 (data) + 3 (total probability) + 5 (three posteriors).</i></p>`},
    {q: String.raw`<b>FAT F1, Q1(b).</b> <p>(OR) 30% of the women in a class received an A on a test and 25% of the men received an A. The class is 60% women. Given that a person chosen at random received an A, what is the probability that the person is a woman?</p>`, m: 10, ans: String.raw`<ol><li>$P(W)=0.6$, $P(M)=0.4$, $P(A|W)=0.30$, $P(A|M)=0.25$.</li><li>$P(A)=0.6(0.30)+0.4(0.25)=0.18+0.10=0.28$.</li><li>$P(W|A)=\frac{0.18}{0.28}=\frac9{14}=0.6429$.</li></ol><p><b>Answer: $P(\text{woman}\mid A)=9/14\approx0.643$.</b></p><p><i>Marking: 3 + 3 + 4.</i></p>`},
    {q: String.raw`<b>FAT F1, Q2.</b> <p>For the bivariate probability distribution of $(X,Y)$ below, find $P(X\le1)$, $P(Y\le3)$, $P(X\le1,Y\le3)$, $P(X\le1\mid Y\le3)$ and $P(Y\le3\mid X\le1)$.</p><div class="tw"><table><tr><th class="l">$X\backslash Y$</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr><tr><td class="l">0</td><td>0</td><td>0</td><td>1/32</td><td>2/32</td><td>2/32</td><td>3/32</td></tr><tr><td class="l">1</td><td>1/16</td><td>1/16</td><td>1/8</td><td>1/8</td><td>1/8</td><td>1/8</td></tr><tr><td class="l">2</td><td>1/32</td><td>1/32</td><td>1/64</td><td>1/64</td><td>0</td><td>2/64</td></tr></table></div>
`, m: 10, ans: String.raw`<ol><li>Add the margins (blue cells are the event $X\le1,Y\le3$):<div class="tw"><table><tr><th class="l">$X\backslash Y$</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>$P(X=x)$</th></tr><tr><td class="l">0</td><td>0</td><td>0</td><td class="b">1/32</td><td>2/32</td><td>2/32</td><td>3/32</td><td>8/32</td></tr><tr><td class="l">1</td><td class="b">1/16</td><td class="b">1/16</td><td class="b">1/8</td><td>1/8</td><td>1/8</td><td>1/8</td><td>5/8</td></tr><tr><td class="l">2</td><td>1/32</td><td>1/32</td><td>1/64</td><td>1/64</td><td>0</td><td>2/64</td><td>1/8</td></tr><tr><td class="l">$P(Y=y)$</td><td>3/32</td><td>3/32</td><td>11/64</td><td>13/64</td><td>3/16</td><td>1/4</td><td>1</td></tr></table></div>
</li><li>$P(X\le1)=P(X=0)+P(X=1)=\frac14+\frac58=\frac78$.</li><li>$P(Y\le3)=\frac3{32}+\frac3{32}+\frac{11}{64}=\frac{23}{64}$.</li><li>$P(X\le1,Y\le3)=\left(0+0+\frac1{32}\right)+\left(\frac1{16}+\frac1{16}+\frac18\right)=\frac1{32}+\frac14=\frac9{32}$.</li><li>$P(X\le1\mid Y\le3)=\frac{9/32}{23/64}=\frac{18}{23}=0.7826$; $P(Y\le3\mid X\le1)=\frac{9/32}{7/8}=\frac9{28}=0.3214$.</li></ol><p><b>Answer: $7/8$, $23/64$, $9/32$, $18/23$, $9/28$.</b></p><p><i>Marking: 2 marks for each of the five probabilities.</i></p>`},
    {q: String.raw`<b>FAT F1, Q3.</b> <p>A market research agency finds a 0.40 probability that a telephone call made between 2.30 PM and 5.30 PM will be answered. Assuming a Bernoulli process, (i) calculate the probability that an interviewer's 10th answer comes on his 20th call, and that he receives the first answer on his 3rd call; (ii) what is the expected number of calls needed to obtain seven answers?</p>`, m: 10, ans: String.raw`<ol><li>Each call is a Bernoulli trial, $p=0.4$, $q=0.6$.</li><li>(i) 10th answer on the 20th call: negative binomial, $P(X=20)=\binom{19}{9}p^{10}q^{10}=92378(0.4)^{10}(0.6)^{10}=0.0586$.</li><li>First answer on the 3rd call: geometric, $q^2p=0.36\times0.4=0.144$.</li><li>(ii) Calls for $r=7$ answers: $E(X)=\frac rp=\frac7{0.4}=17.5$ calls.</li></ol><p><b>Answer: 0.0586; 0.144; 17.5 calls.</b></p><p><i>Marking: 4 + 3 + 3.</i></p>`},
    {q: String.raw`<b>FAT F1, Q4.</b> <p>The life $X$ (years) of a type of car has a Weibull distribution with $\beta=2$. Find $\alpha$, given that the probability that the life exceeds 5 years is $e^{-0.25}$. For these values find the mean and variance of $X$.</p>`, m: 10, ans: String.raw`<ol><li>Weibull (same form as CAT-2 F2): $f(x)=\alpha\beta x^{\beta-1}e^{-\alpha x^\beta}$, so $P(X&gt;x)=e^{-\alpha x^\beta}$.</li><li>$P(X&gt;5)=e^{-\alpha\cdot25}=e^{-0.25}\Rightarrow\alpha=0.01$.</li><li>Mean $=\alpha^{-1/\beta}\Gamma(1+\frac1\beta)=(0.01)^{-1/2}\Gamma(1.5)=10\times\frac{\sqrt\pi}2=8.862$ years.</li><li>Variance $=\alpha^{-2/\beta}\left[\Gamma(1+\frac2\beta)-\Gamma^2(1+\frac1\beta)\right]=100\left[1-\frac\pi4\right]=21.46$ (sd 4.63 years).</li></ol><p><b>Answer: $\alpha=0.01$; mean 8.86 years; variance 21.46.</b></p><p><i>Marking: 3 + 3 + 4.</i></p>`},
    {q: String.raw`<b>FAT F1, Q5.</b> <p>Before an increase in excise duty on tea, 800 out of a sample of 1000 people were tea consumers. After the increase, 800 of a sample of 1200 were consumers. Is there a significant decrease in the consumption of tea after the increase in duty?</p>`, m: 10, ans: String.raw`<ol><li>$\hat p_1=800/1000=0.8$ (before), $\hat p_2=800/1200=0.6667$ (after).</li><li>$H_0:p_1=p_2$; $H_1:p_1&gt;p_2$ (decrease), one-tailed, $\alpha=0.05$, $z_\alpha=1.645$.</li><li>$\hat P=\frac{1600}{2200}=0.7273$, $\hat Q=0.2727$; $SE=\sqrt{0.7273(0.2727)\left(\frac1{1000}+\frac1{1200}\right)}=0.01907$.</li><li>$z=\frac{0.8-0.6667}{0.01907}=6.99$.</li><li>$6.99&gt;1.645$ (even $&gt;2.326$ at 1%): reject $H_0$.</li></ol><p><b>Answer: $z=6.99$; tea consumption decreased significantly after the duty increase.</b></p><p><i>Marking: 2 + 2 + 3 + 1 + 2.</i></p>`},
    {q: String.raw`<b>FAT F1, Q6(a).</b> <p>Two independent samples of eight and seven items had the values: Sample 1: 9, 11, 13, 11, 15, 9, 12, 14; Sample 2: 10, 12, 10, 14, 9, 8, 10. Do the two estimates of population variance differ significantly at 5% level?</p>`, m: 10, ans: String.raw`<ol><li>$H_0:\sigma_1^2=\sigma_2^2$, $H_1:\sigma_1^2\ne\sigma_2^2$.</li><li>Sample 1: $n_1=8$, $\sum x=94$, $\bar x_1=11.75$, $\sum x^2=1138$, $S_{11}=1138-\frac{94^2}8=33.5$, $s_1^2=\frac{33.5}7=4.786$.</li><li>Sample 2: $n_2=7$, $\sum y=73$, $\bar y=10.43$, $\sum y^2=785$, $S_{22}=785-\frac{73^2}7=23.714$, $s_2^2=\frac{23.714}6=3.952$.</li><li>$F=\frac{s_1^2}{s_2^2}=\frac{4.786}{3.952}=1.211$ with $(7,6)$ df (larger variance on top).</li><li>$F_{0.05}(7,6)=4.21$. $1.211&lt;4.21$: do not reject $H_0$.</li></ol><p><b>Answer: $F=1.21$; the two variance estimates do not differ significantly.</b></p><p><i>Marking: 1 + 3 + 3 + 1 + 2.</i></p>`},
    {q: String.raw`<b>FAT F1, Q6(b).</b> <p>(OR) 3759 individuals were interviewed on a political proposal; 1872 were men and the rest women. 2257 were in favour and 917 opposed. 243 men were undecided and 442 women were opposed. Do you justify or contradict the hypothesis that there is no association between sex and attitude?</p>`, m: 10, ans: String.raw`<ol><li>Complete the table first. Women $=3759-1872=1887$; undecided $=3759-2257-917=585$; men opposed $=917-442=475$; women undecided $=585-243=342$; men in favour $=1872-475-243=1154$; women in favour $=2257-1154=1103$.<div class="tw"><table><tr><th class="l"></th><th>Favour</th><th>Opposed</th><th>Undecided</th><th>Total</th></tr><tr><td class="l">Men</td><td>1154</td><td>475</td><td>243</td><td>1872</td></tr><tr><td class="l">Women</td><td>1103</td><td>442</td><td>342</td><td>1887</td></tr><tr><td class="l">Total</td><td>2257</td><td>917</td><td>585</td><td>3759</td></tr></table></div>
</li><li>$H_0$: sex and attitude are independent. Expected $E=RC/N$: men 1124.00, 456.67, 291.33; women 1133.00, 460.33, 293.67.</li><li>$\chi^2=0.801+0.736+8.019+0.795+0.730+7.955=19.03$.</li><li>$\nu=(2-1)(3-1)=2$, $\chi^2_{0.05,2}=5.991$. $19.03&gt;5.991$: reject $H_0$.</li></ol><p><b>Answer: $\chi^2=19.03$; the data contradict the hypothesis: attitude is associated with sex (mostly through the undecided group).</b></p><p><i>Marking: 3 (complete table) + 2 (expected) + 2 ($\chi^2$) + 1 + 2.</i></p>`},
    {q: String.raw`<b>FAT F1, Q7.</b> <p>Twelve recruits were given a selection test and, after training, a proficiency test:</p><div class="tw"><table><tr><th class="l">Recruit</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th><th>11</th><th>12</th></tr><tr><td class="l">Selection</td><td>44</td><td>49</td><td>52</td><td>54</td><td>47</td><td>76</td><td>65</td><td>60</td><td>63</td><td>58</td><td>50</td><td>67</td></tr><tr><td class="l">Proficiency</td><td>48</td><td>55</td><td>45</td><td>60</td><td>43</td><td>80</td><td>58</td><td>50</td><td>77</td><td>46</td><td>47</td><td>65</td></tr></table></div>
<p>Calculate the rank correlation coefficient and comment.</p>`, m: 10, ans: String.raw`<ol><li>Rank each test from the highest (rank 1); there are no ties.<div class="tw"><table><tr><th class="l">Recruit</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th><th>11</th><th>12</th></tr><tr><td class="l">$R_1$</td><td>12</td><td>10</td><td>8</td><td>7</td><td>11</td><td>1</td><td>3</td><td>5</td><td>4</td><td>6</td><td>9</td><td>2</td></tr><tr><td class="l">$R_2$</td><td>8</td><td>6</td><td>11</td><td>4</td><td>12</td><td>1</td><td>5</td><td>7</td><td>2</td><td>10</td><td>9</td><td>3</td></tr><tr><td class="l">$d$</td><td>4</td><td>4</td><td>-3</td><td>3</td><td>-1</td><td>0</td><td>-2</td><td>-2</td><td>2</td><td>-4</td><td>0</td><td>-1</td></tr><tr><td class="l">$d^2$</td><td>16</td><td>16</td><td>9</td><td>9</td><td>1</td><td>0</td><td>4</td><td>4</td><td>4</td><td>16</td><td>0</td><td>1</td></tr></table></div>
</li><li>$\sum d=0$ (check) and $\sum d^2=80$.</li><li>$\rho=1-\frac{6\sum d^2}{n(n^2-1)}=1-\frac{6(80)}{12(143)}=1-\frac{480}{1716}=0.7203$.</li><li>Comment: a fairly strong positive association. Recruits who did well in the selection test generally did well in proficiency, so the selection test is a useful screen. (Optional check: $t=\rho\sqrt{n-2}/\sqrt{1-\rho^2}=3.28&gt;t_{0.025,10}=2.228$, so it is significant.)</li></ol><p><b>Answer: $\rho=0.72$, a high positive rank correlation.</b></p><p><i>Marking: 4 (ranks) + 2 ($\sum d^2$) + 2 ($ho$) + 2 (comment).</i></p>`},
    {q: String.raw`<b>FAT F1, Q8.</b> <p>From the data below find (i) the two regression equations, (ii) the coefficient of correlation, (iii) $Y$ when $X=30$.</p><div class="tw"><table><tr><th class="l">X</th><th>25</th><th>28</th><th>35</th><th>32</th><th>31</th><th>36</th><th>29</th><th>38</th><th>34</th><th>32</th></tr><tr><td class="l">Y</td><td>43</td><td>46</td><td>49</td><td>41</td><td>36</td><td>32</td><td>31</td><td>30</td><td>33</td><td>39</td></tr></table></div>
`, m: 10, ans: String.raw`<ol><li>$\bar X=320/10=32$, $\bar Y=380/10=38$. Deviations $dx=X-32$, $dy=Y-38$:<div class="tw"><table><tr><th class="l">$dx$</th><th>-7</th><th>-4</th><th>3</th><th>0</th><th>-1</th><th>4</th><th>-3</th><th>6</th><th>2</th><th>0</th></tr><tr><td class="l">$dy$</td><td>5</td><td>8</td><td>11</td><td>3</td><td>-2</td><td>-6</td><td>-7</td><td>-8</td><td>-5</td><td>1</td></tr><tr><td class="l">$dx\,dy$</td><td>-35</td><td>-32</td><td>33</td><td>0</td><td>2</td><td>-24</td><td>21</td><td>-48</td><td>-10</td><td>0</td></tr></table></div>
</li><li>$\sum dx^2=140$, $\sum dy^2=398$, $\sum dx\,dy=-93$.</li><li>$b_{yx}=\frac{-93}{140}=-0.6643$, $b_{xy}=\frac{-93}{398}=-0.2337$.</li><li>Y on X: $Y-38=-0.6643(X-32)\Rightarrow Y=59.26-0.6643X$. X on Y: $X-32=-0.2337(Y-38)\Rightarrow X=40.88-0.2337Y$.</li><li>$r=\frac{-93}{\sqrt{140\times398}}=-0.394$; check $r^2=b_{yx}b_{xy}=0.1552$, $r=-\sqrt{0.1552}$ (same sign as the $b$s).</li><li>(iii) Use Y on X: $Y=59.26-0.6643(30)=39.33$.</li></ol><p><b>Answer: $Y=59.26-0.664X$; $X=40.88-0.234Y$; $r=-0.394$; $Y(30)=39.33$.</b></p><p><i>Marking: 2 (means, sums) + 4 (two lines) + 2 ($r$) + 2 (estimate).</i></p>`},
    {q: String.raw`<b>FAT F1, Q9.</b> <p>A completely randomized design with 10 plots and 3 treatments gave:</p><div class="tw"><table><tr><th class="l">Plot</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th></tr><tr><td class="l">Treatment</td><td>A</td><td>B</td><td>C</td><td>A</td><td>C</td><td>C</td><td>A</td><td>B</td><td>A</td><td>B</td></tr><tr><td class="l">Yield</td><td>5</td><td>4</td><td>3</td><td>7</td><td>5</td><td>1</td><td>3</td><td>4</td><td>1</td><td>7</td></tr></table></div>
<p>Analyse the results for treatment effects.</p>`, m: 10, ans: String.raw`<ol><li>Group the yields: A: 5, 7, 3, 1 (total 16, $n=4$); B: 4, 4, 7 (15, $n=3$); C: 3, 5, 1 (9, $n=3$). $H_0$: the three treatment means are equal.</li><li>$T=40$, $N=10$, $CF=\frac{40^2}{10}=160$. $\sum x^2=200$, $TSS=200-160=40$.</li><li>$SST=\frac{16^2}4+\frac{15^2}3+\frac{9^2}3-160=64+75+27-160=6$; $SSE=40-6=34$.</li><li>ANOVA table:<div class="tw"><table><tr><th class="l">Source</th><th>SS</th><th>df</th><th>MS</th><th>F</th></tr><tr><td class="l">Treatments</td><td>6</td><td>2</td><td>3.000</td><td></td></tr><tr><td class="l">Error</td><td>34</td><td>7</td><td>4.857</td><td>$\frac{4.857}{3}=1.62$</td></tr><tr><td class="l">Total</td><td>40</td><td>9</td><td></td><td></td></tr></table></div>
</li><li>Since MSE &gt; MST, take $F=\frac{MSE}{MST}=1.62$ with $(7,2)$ df; $F_{0.05}(7,2)=19.35$. (Equivalently $F=0.618&lt;1$ with $(2,7)$ df.) Not significant.</li></ol><p><b>Answer: $F=1.62&lt;19.35$; no significant difference between the treatments.</b></p><p><i>Marking: 2 (grouping, CF) + 3 (SS) + 3 (table) + 2 (decision).</i></p>`},
    {q: String.raw`<b>FAT F1, Q10.</b> <p>Three varieties of a crop are tested in a randomized block design with four replications. The layout and yields (kg) are:</p><div class="tw"><table><tr><th></th><th></th><th></th><th></th></tr><tr><td>C48</td><td>A51</td><td>B52</td><td>A49</td></tr><tr><td>A47</td><td>B49</td><td>C52</td><td>C51</td></tr><tr><td>B49</td><td>C53</td><td>A49</td><td>B50</td></tr></table></div>
<p>Analyse for significance.</p>`, m: 10, ans: String.raw`<ol><li>Each <b>column</b> holds A, B, C once, so the columns are the 4 blocks (a row contains A twice, so rows cannot be blocks).</li><li>Variety totals: A $47+51+49+49=196$, B $49+49+52+50=200$, C $48+53+52+51=204$. Block totals: 144, 153, 153, 150. $T=600$, $N=12$.</li><li>Code $x-50$ to simplify: coded values sum to 0 and $\sum(\text{coded})^2=36$, so $CF=0$ and $TSS=36$.</li><li>$SS_V=\frac{(-4)^2+0^2+4^2}{4}=8$ (coded variety totals $-4,0,4$); $SS_B=\frac{(-6)^2+3^2+3^2+0^2}{3}=18$; $SSE=36-8-18=10$.</li><li>ANOVA table:<div class="tw"><table><tr><th class="l">Source</th><th>SS</th><th>df</th><th>MS</th><th>F</th><th>$F_{0.05}$</th></tr><tr><td class="l">Varieties</td><td>8</td><td>2</td><td>4.00</td><td>2.40</td><td>5.14</td></tr><tr><td class="l">Blocks</td><td>18</td><td>3</td><td>6.00</td><td>3.60</td><td>4.76</td></tr><tr><td class="l">Error</td><td>10</td><td>6</td><td>1.667</td><td></td><td></td></tr><tr><td class="l">Total</td><td>36</td><td>11</td><td></td><td></td><td></td></tr></table></div>
</li><li>Varieties: $2.40&lt;5.14$, not significant. Blocks: $3.60&lt;4.76$, not significant.</li></ol><p><b>Answer: neither the varieties nor the blocks differ significantly at 5%.</b></p><p><i>Marking: 2 (identify blocks, totals) + 4 (SS) + 2 (table) + 2 (decisions).</i></p>`},
  ],
  init: function (root) {
  var S=(function(){function lg(x){var c=[76.18009172947146,-86.50532032941677,24.01409824083091,-1.231739572450155,0.1208650973866179e-2,-0.5395239384953e-5],y=x,t=x+5.5;t-=(x+0.5)*Math.log(t);var s=1.000000000190015;for(var j=0;j<6;j++){y+=1;s+=c[j]/y;}return -t+Math.log(2.5066282746310005*s/x);}
function erf(x){var t=1/(1+0.5*Math.abs(x)),y=1-t*Math.exp(-x*x-1.26551223+t*(1.00002368+t*(0.37409196+t*(0.09678418+t*(-0.18628806+t*(0.27886807+t*(-1.13520398+t*(1.48851587+t*(-0.82215223+t*0.17087277)))))))));return x>=0?y:-y;}
function nc(z){return 0.5*(1+erf(z/Math.SQRT2));}
function cf(a,b,x){var c=1,d=1-(a+b)*x/(a+1);if(Math.abs(d)<1e-300)d=1e-300;d=1/d;var h=d;for(var m=1;m<300;m++){var m2=2*m,aa=m*(b-m)*x/((a-1+m2)*(a+m2));d=1+aa*d;if(Math.abs(d)<1e-300)d=1e-300;c=1+aa/c;if(Math.abs(c)<1e-300)c=1e-300;d=1/d;h*=d*c;aa=-(a+m)*(a+b+m)*x/((a+m2)*(a+1+m2));d=1+aa*d;if(Math.abs(d)<1e-300)d=1e-300;c=1+aa/c;if(Math.abs(c)<1e-300)c=1e-300;d=1/d;var de=d*c;h*=de;if(Math.abs(de-1)<3e-14)break;}return h;}
function ib(a,b,x){if(x<=0)return 0;if(x>=1)return 1;var bt=Math.exp(lg(a+b)-lg(a)-lg(b)+a*Math.log(x)+b*Math.log(1-x));return x<(a+1)/(a+b+2)?bt*cf(a,b,x)/a:1-bt*cf(b,a,1-x)/b;}
function gp(a,x){if(x<=0)return 0;var i,s,d,ap;if(x<a+1){s=1/a;d=s;ap=a;for(i=0;i<1000;i++){ap+=1;d*=x/ap;s+=d;if(Math.abs(d)<Math.abs(s)*1e-15)break;}return s*Math.exp(-x+a*Math.log(x)-lg(a));}var b=x+1-a,c=1e300,dd=1/b,h=dd;for(i=1;i<1000;i++){var an=-i*(i-a);b+=2;dd=an*dd+b;if(Math.abs(dd)<1e-300)dd=1e-300;c=b+an/c;if(Math.abs(c)<1e-300)c=1e-300;dd=1/dd;var de=dd*c;h*=de;if(Math.abs(de-1)<1e-15)break;}return 1-Math.exp(-x+a*Math.log(x)-lg(a))*h;}
function cdf(k,x,v1,v2){if(k==='z')return nc(x);if(k==='t'){var p=0.5*ib(v1/2,0.5,v1/(v1+x*x));return x>0?1-p:p;}if(k==='chi')return gp(v1/2,x/2);return x<=0?0:ib(v1/2,v2/2,v1*x/(v1*x+v2));}
function inv(k,p,v1,v2){var lo=k==='z'||k==='t'?-60:0,hi=k==='z'?10:(k==='t'?60:2000);for(var i=0;i<200;i++){var m=(lo+hi)/2;if(cdf(k,m,v1,v2)<p)lo=m;else hi=m;}return (lo+hi)/2;}
return {cdf:cdf,inv:inv,nc:nc};})();
  var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
  function f(x, d) { return (Math.round(x * Math.pow(10, d)) / Math.pow(10, d)).toString(); }
  q('go').addEventListener('click', function () {
    var o = q('o'), rows = q('t').value.split(/\n+/).map(function (l) { return l.split(/[\s,;]+/).filter(function (t) { return t !== ''; }).map(Number).filter(function (v) { return !isNaN(v); }); }).filter(function (r) { return r.length > 0; });
    var k = rows.length, d = q('d').value;
    if (k < 2) { o.textContent = 'Enter at least two treatment lines.'; return; }
    var N = 0, T = 0, sq = 0, ssT = 0, i, j;
    rows.forEach(function (r) { var s = 0; r.forEach(function (v) { s += v; sq += v * v; }); N += r.length; T += s; ssT += s * s / r.length; });
    var CF = T * T / N, TSS = sq - CF, SST = ssT - CF, h = '<table><tr><th>Source</th><th>SS</th><th>df</th><th>MS</th><th>F</th><th>F 5%</th></tr>';
    if (d === 'crd') {
      var dfe = N - k, SSE = TSS - SST, MST = SST / (k - 1), MSE = SSE / dfe;
      if (dfe < 1) { o.textContent = 'Need more observations than treatments.'; return; }
      var F = MST / MSE;
      h += '<tr><td>Treatments</td><td>' + f(SST, 4) + '</td><td>' + (k - 1) + '</td><td>' + f(MST, 4) + '</td><td>' + f(F, 3) + '</td><td>' + f(S.inv('F', 0.95, k - 1, dfe), 2) + '</td></tr>';
      h += '<tr><td>Error</td><td>' + f(SSE, 4) + '</td><td>' + dfe + '</td><td>' + f(MSE, 4) + '</td><td></td><td></td></tr>';
      h += '<tr><td>Total</td><td>' + f(TSS, 4) + '</td><td>' + (N - 1) + '</td><td></td><td></td><td></td></tr></table>';
      h += (F < 1 ? 'F &lt; 1: inverted ratio MSE/MST = ' + f(1 / F, 3) + ' with (' + dfe + ', ' + (k - 1) + ') df, critical ' + f(S.inv('F', 0.95, dfe, k - 1), 2) + '. ' : '') + 'CF = ' + f(CF, 4);
    } else {
      var b = rows[0].length;
      for (i = 0; i < k; i++) if (rows[i].length !== b) { o.textContent = 'RBD needs the same number of values (blocks) in every line.'; return; }
      if (b < 2) { o.textContent = 'Need at least 2 blocks.'; return; }
      var bs = 0; for (j = 0; j < b; j++) { var s2 = 0; for (i = 0; i < k; i++) s2 += rows[i][j]; bs += s2 * s2 / k; }
      var SSB = bs - CF, SSE2 = TSS - SST - SSB, dfe2 = (k - 1) * (b - 1), MSE2 = SSE2 / dfe2, Ft = (SST / (k - 1)) / MSE2, Fb = (SSB / (b - 1)) / MSE2;
      h += '<tr><td>Treatments</td><td>' + f(SST, 4) + '</td><td>' + (k - 1) + '</td><td>' + f(SST / (k - 1), 4) + '</td><td>' + f(Ft, 3) + '</td><td>' + f(S.inv('F', 0.95, k - 1, dfe2), 2) + '</td></tr>';
      h += '<tr><td>Blocks</td><td>' + f(SSB, 4) + '</td><td>' + (b - 1) + '</td><td>' + f(SSB / (b - 1), 4) + '</td><td>' + f(Fb, 3) + '</td><td>' + f(S.inv('F', 0.95, b - 1, dfe2), 2) + '</td></tr>';
      h += '<tr><td>Error</td><td>' + f(SSE2, 4) + '</td><td>' + dfe2 + '</td><td>' + f(MSE2, 4) + '</td><td></td><td></td></tr>';
      h += '<tr><td>Total</td><td>' + f(TSS, 4) + '</td><td>' + (N - 1) + '</td><td></td><td></td><td></td></tr></table>CF = ' + f(CF, 4);
    }
    o.innerHTML = h;
  });
}
});
COURSE.lessons.push({
  id: 'm6-5',
  mod: 6,
  title: 'Mock CAT-1 paper (50 marks) with model answers',
  min: 90,
  hy: true,
  html: String.raw`<p class="lead">A full-length mock CAT-1 built to the exact pattern of the 2026-27 F1 and G1 papers: Bayes, a pmf with an unknown constant, a joint pdf, binomial, and a Poisson + negative binomial pair. Sit it on the clock, then mark yourself with the scheme.</p>
<div class="cards"><div class="card2 blue"><b>Duration</b> 90 minutes</div><div class="card2 green"><b>Maximum marks</b> 50 (5 x 10, answer all)</div><div class="card2 amber"><b>Allowed</b> statistical tables</div><div class="card2 purple"><b>Course outcomes</b> CO1, CO2</div></div>
<div class="tool"><p class="tt">Exam timer and self-marking sheet <span>sit the paper on the clock, then mark yourself with the scheme</span></p>
<div class="row"><output class="out" data-x="clk">90:00</output><button class="btn p" data-x="start">Start</button><button class="btn" data-x="pause">Pause</button><button class="btn" data-x="reset">Reset</button></div>
<div class="row"><label>Q1 <input data-x="m0" type="number" min="0" max="10" step="0.5" style="width:3.6em"> /10</label><label>Q2 <input data-x="m1" type="number" min="0" max="10" step="0.5" style="width:3.6em"> /10</label><label>Q3 <input data-x="m2" type="number" min="0" max="10" step="0.5" style="width:3.6em"> /10</label><label>Q4 <input data-x="m3" type="number" min="0" max="10" step="0.5" style="width:3.6em"> /10</label><label>Q5 <input data-x="m4" type="number" min="0" max="10" step="0.5" style="width:3.6em"> /10</label></div>
<div class="row"><button class="btn" data-x="tot">Total my marks</button><output class="out" data-x="o">Enter your marks per question after checking the model answers.</output></div></div>
<h2>Question paper</h2>
<div class="box"><p class="t">Q1 &nbsp; [10 marks, CO1]</p><p>A cloud provider routes incoming requests to three data centres $D_1,D_2,D_3$ in the ratio $5:3:2$. The probabilities that a request routed to them times out are 0.01, 0.02 and 0.05.</p><p>(a) Find the probability that a random request times out. (3)<br>(b) A request timed out. Find the probability that it was routed to $D_3$, and to $D_1$. (3)<br>(c) A request did <i>not</i> time out. Find the probability that it went to $D_1$. (2)<br>(d) Are the events "times out" and "routed to $D_1$" independent? Justify. (2)</p></div>
<div class="box"><p class="t">Q2 &nbsp; [10 marks, CO2]</p><p>A random variable $X$ has the probability distribution</p><div class="tw"><table><tr><th class="l">$x$</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr><tr><td class="l">$P(X=x)$</td><td>$k$</td><td>$2k$</td><td>$2k$</td><td>$3k$</td><td>$k^2$</td><td>$9k^2$</td><td>$10k^2$</td></tr></table></div>
<p>(a) Find $k$. (2)<br>(b) Find $P(X&lt;4)$, $P(X\ge5)$ and $P(1&lt;X\le5)$. (3)<br>(c) Write the distribution function $F(x)$ and find the smallest $a$ with $P(X\le a)&gt;0.5$. (2)<br>(d) Find $E(X)$ and $\text{Var}(X)$. (3)</p></div>
<div class="box"><p class="t">Q3 &nbsp; [10 marks, CO1]</p><p>The joint pdf of $(X,Y)$ is $f(x,y)=kxy$ for $0&lt;x&lt;y&lt;1$ and $0$ elsewhere.</p><p>(a) Find $k$. (2)<br>(b) Find the marginal densities of $X$ and $Y$. (3)<br>(c) Are $X$ and $Y$ independent? Find the conditional density of $X$ given $Y=y$ and $E(X\mid Y=y)$. (2)<br>(d) Find $\text{Cov}(X,Y)$. (3)</p></div>
<div class="box"><p class="t">Q4 &nbsp; [10 marks, CO2]</p><p>In a network, 10% of packets arrive corrupted, independently. A batch contains 12 packets.</p><p>(a) Find the probability that exactly 2 packets are corrupted. (2)<br>(b) Find the probability that at most 2 are corrupted, and that at least 3 are corrupted. (4)<br>(c) Find the mean and variance of the number of corrupted packets. (2)<br>(d) Out of 400 such batches, how many would you expect to have no corrupted packet? (2)</p></div>
<div class="box"><p class="t">Q5 &nbsp; [10 marks, CO2]</p><p>(a) A help desk receives on average 4 tickets per hour (Poisson). Find the probability of (i) at most 2 tickets in a half-hour, (ii) at least one ticket in 15 minutes. (6)</p><p>(b) A pull request passes code review with probability 0.6, independently on each submission. Find (i) the probability that the 3rd pass happens on the 5th submission, (ii) the expected number of submissions needed for 3 passes. (4)</p></div>
<div class="box tip"><p class="t">Before you open the answers</p><p>Write every answer fully on paper. For each question, check three things against the scheme: did you state the model, did you show the formula with numbers substituted, and did you finish with a clear final value?</p></div>
<h2>Model answers and marking scheme</h2>
<details class="ans"><summary>Show model answer: Q1</summary><div class="wex"><p class="lab">Model answer Q1</p><p class="sol">Solution</p><ol><li>Priors from the ratio $5:3:2$: $P(D_1)=0.5,P(D_2)=0.3,P(D_3)=0.2$. Let $T$ = timeout.</li><li>(a) $P(T)=0.5(0.01)+0.3(0.02)+0.2(0.05)=0.005+0.006+0.010=0.021$.</li><li>(b) $P(D_3|T)=\frac{0.010}{0.021}=\frac{10}{21}=0.4762$; $P(D_1|T)=\frac{0.005}{0.021}=\frac5{21}=0.2381$.</li><li>(c) $P(T^c)=0.979$; $P(D_1|T^c)=\frac{0.5(0.99)}{0.979}=\frac{0.495}{0.979}=0.5056$.</li><li>(d) $P(T|D_1)=0.01\ne P(T)=0.021$ (equivalently $P(D_1|T)=0.238\ne0.5$), so the events are <b>not</b> independent.</li></ol><p class="ans">Answer: 0.021; 0.4762 and 0.2381; 0.5056; not independent.</p></div><svg class="fig" viewBox="0 0 470 196" role="img" aria-label="Tree: D1 0.5 then timeout 0.01 gives 0.005; D2 0.3 then 0.02 gives 0.006; D3 0.2 then 0.05 gives 0.010; total 0.021.">
<text x="235" y="15" text-anchor="middle" font-size="12" class="t-mute">P(timeout) = 0.005 + 0.006 + 0.010 = 0.021</text>
<circle cx="22" cy="104" r="7" class="d-acc"/>
<text x="22" y="92" text-anchor="middle" font-size="11" class="t-acc">request</text>
<line x1="29" y1="104" x2="150" y2="44" class="s-blue" stroke-width="1.6"/>
<text x="85" y="69" text-anchor="middle" font-size="11" class="t-blue">0.5</text>
<rect x="150" y="31" width="86" height="26" rx="6" class="s-blue f-blue" stroke-width="1.5"/>
<text x="193" y="48" text-anchor="middle" font-size="11" class="t-blue">D1</text>
<line x1="236" y1="44" x2="300" y2="44" stroke="currentColor" stroke-width="1.2"/>
<text x="268" y="39" text-anchor="middle" font-size="11" fill="currentColor">0.01</text>
<text x="304" y="48" font-size="11" fill="currentColor">timeout</text>
<text x="464" y="48" text-anchor="end" font-size="11" class="t-blue">0.005</text>
<line x1="29" y1="104" x2="150" y2="96" class="s-green" stroke-width="1.6"/>
<text x="85" y="95" text-anchor="middle" font-size="11" class="t-green">0.3</text>
<rect x="150" y="83" width="86" height="26" rx="6" class="s-green f-green" stroke-width="1.5"/>
<text x="193" y="100" text-anchor="middle" font-size="11" class="t-green">D2</text>
<line x1="236" y1="96" x2="300" y2="96" stroke="currentColor" stroke-width="1.2"/>
<text x="268" y="91" text-anchor="middle" font-size="11" fill="currentColor">0.02</text>
<text x="304" y="100" font-size="11" fill="currentColor">timeout</text>
<text x="464" y="100" text-anchor="end" font-size="11" class="t-green">0.006</text>
<line x1="29" y1="104" x2="150" y2="148" class="s-red" stroke-width="1.6"/>
<text x="85" y="121" text-anchor="middle" font-size="11" class="t-red">0.2</text>
<rect x="150" y="135" width="86" height="26" rx="6" class="s-red f-red" stroke-width="1.5"/>
<text x="193" y="152" text-anchor="middle" font-size="11" class="t-red">D3</text>
<line x1="236" y1="148" x2="300" y2="148" stroke="currentColor" stroke-width="1.2"/>
<text x="268" y="143" text-anchor="middle" font-size="11" fill="currentColor">0.05</text>
<text x="304" y="152" font-size="11" fill="currentColor">timeout</text>
<text x="464" y="152" text-anchor="end" font-size="11" class="t-red">0.010</text>
</svg>
<p><b>Marking scheme</b></p><div class="tw"><table><tr><th class="l">Step</th><th>Marks</th></tr><tr><td class="l">priors from the ratio, events defined</td><td>1</td></tr><tr><td class="l">total probability</td><td>2</td></tr><tr><td class="l">two posteriors</td><td>3</td></tr><tr><td class="l">P(D1 | no timeout)</td><td>2</td></tr><tr><td class="l">independence argument</td><td>2</td></tr></table></div>
</details>
<details class="ans"><summary>Show model answer: Q2</summary><div class="wex"><p class="lab">Model answer Q2</p><p class="sol">Solution</p><ol><li>(a) $k+2k+2k+3k+k^2+9k^2+10k^2=8k+20k^2=1\Rightarrow20k^2+8k-1=0\Rightarrow(10k-1)(2k+1)=0$, so $k=0.1$ (reject $k=-0.5$).</li><li>Probabilities: $0.1,0.2,0.2,0.3,0.01,0.09,0.10$ (sum 1).</li><li>(b) $P(X&lt;4)=0.1+0.2+0.2+0.3=0.8$; $P(X\ge5)=0.09+0.10=0.19$; $P(1&lt;X\le5)=P(2)+P(3)+P(4)+P(5)=0.6$.</li><li>(c) $F$: $0$ for $x&lt;0$; $0.1$ on $[0,1)$; $0.3$ on $[1,2)$; $0.5$ on $[2,3)$; $0.8$ on $[3,4)$; $0.81$ on $[4,5)$; $0.9$ on $[5,6)$; $1$ for $x\ge6$. Since $F(2)=0.5$ is not greater than 0.5, the smallest $a$ is $3$.</li><li>(d) $E(X)=0+0.2+0.4+0.9+0.04+0.45+0.6=2.59$; $E(X^2)=0+0.2+0.8+2.7+0.16+2.25+3.6=9.71$; $\text{Var}=9.71-2.59^2=9.71-6.7081=3.0019$.</li></ol><p class="ans">Answer: $k=0.1$; 0.8, 0.19, 0.6; $a=3$; $E(X)=2.59$, $\text{Var}(X)=3.0019$.</p></div><svg class="fig" viewBox="0 0 460 190" role="img" aria-label="pmf bars for x = 0 to 6 with probabilities 0.1, 0.2, 0.2, 0.3, 0.01, 0.09, 0.10; bars 2 to 5 highlighted for P(1 < X at most 5) = 0.6.">
<text x="230" y="15" text-anchor="middle" font-size="12" class="t-mute">Highlighted: P(1 < X <= 5) = 0.6</text>
<line x1="20" y1="160" x2="450" y2="160" stroke="currentColor"/>
<rect x="29.2" y="122.1" width="43" height="37.9" rx="2" class="s-blue f-blue" stroke-width="1.2"/>
<text x="50.7" y="174" text-anchor="middle" font-size="11" fill="currentColor">0</text>
<text x="50.7" y="118.1" text-anchor="middle" font-size="10" class="t-mute">.100</text>
<rect x="90.6" y="84.3" width="43" height="75.7" rx="2" class="s-blue f-blue" stroke-width="1.2"/>
<text x="112.1" y="174" text-anchor="middle" font-size="11" fill="currentColor">1</text>
<text x="112.1" y="80.3" text-anchor="middle" font-size="10" class="t-mute">.200</text>
<rect x="152.1" y="84.3" width="43" height="75.7" rx="2" class="s-amber d-amber" stroke-width="1.2"/>
<text x="173.6" y="174" text-anchor="middle" font-size="11" fill="currentColor">2</text>
<text x="173.6" y="80.3" text-anchor="middle" font-size="10" class="t-mute">.200</text>
<rect x="213.5" y="46.4" width="43" height="113.6" rx="2" class="s-amber d-amber" stroke-width="1.2"/>
<text x="235" y="174" text-anchor="middle" font-size="11" fill="currentColor">3</text>
<text x="235" y="42.4" text-anchor="middle" font-size="10" class="t-mute">.300</text>
<rect x="274.9" y="156.2" width="43" height="3.8" rx="2" class="s-amber d-amber" stroke-width="1.2"/>
<text x="296.4" y="174" text-anchor="middle" font-size="11" fill="currentColor">4</text>
<text x="296.4" y="152.2" text-anchor="middle" font-size="10" class="t-mute">.010</text>
<rect x="336.4" y="125.9" width="43" height="34.1" rx="2" class="s-amber d-amber" stroke-width="1.2"/>
<text x="357.9" y="174" text-anchor="middle" font-size="11" fill="currentColor">5</text>
<text x="357.9" y="121.9" text-anchor="middle" font-size="10" class="t-mute">.090</text>
<rect x="397.8" y="122.1" width="43" height="37.9" rx="2" class="s-blue f-blue" stroke-width="1.2"/>
<text x="419.3" y="174" text-anchor="middle" font-size="11" fill="currentColor">6</text>
<text x="419.3" y="118.1" text-anchor="middle" font-size="10" class="t-mute">.100</text>
</svg>
<p><b>Marking scheme</b></p><div class="tw"><table><tr><th class="l">Step</th><th>Marks</th></tr><tr><td class="l">equation and valid root</td><td>2</td></tr><tr><td class="l">three probabilities</td><td>3</td></tr><tr><td class="l">CDF and a</td><td>2</td></tr><tr><td class="l">E(X), E(X^2), Var</td><td>3</td></tr></table></div>
</details>
<details class="ans"><summary>Show model answer: Q3</summary><div class="wex"><p class="lab">Model answer Q3</p><p class="sol">Solution</p><ol><li>(a) $\int_0^1\!\int_0^y kxy\,dx\,dy=k\int_0^1 y\cdot\frac{y^2}2dy=\frac k8=1\Rightarrow k=8$.</li><li>(b) $f_X(x)=\int_x^1 8xy\,dy=4x(1-x^2)$, $0&lt;x&lt;1$; $f_Y(y)=\int_0^y 8xy\,dx=4y^3$, $0&lt;y&lt;1$.</li><li>(c) $f_X(x)f_Y(y)=16x(1-x^2)y^3\ne8xy$: <b>not independent</b> (also obvious because the support is a triangle, not a rectangle). $f(x|y)=\frac{8xy}{4y^3}=\frac{2x}{y^2}$, $0&lt;x&lt;y$, and $E(X|Y=y)=\int_0^y x\frac{2x}{y^2}dx=\frac{2y}3$.</li><li>(d) $E(X)=\int_0^1 4x^2(1-x^2)dx=4\left(\frac13-\frac15\right)=\frac8{15}$; $E(Y)=\int_0^1 4y^4dy=\frac45$; $E(XY)=\int_0^1\!\int_0^y 8x^2y^2dx\,dy=\int_0^1\frac83y^5dy=\frac49$.</li><li>$\text{Cov}(X,Y)=\frac49-\frac8{15}\cdot\frac45=\frac49-\frac{32}{75}=\frac{100-96}{225}=\frac4{225}\approx0.0178$. (With $\text{Var}X=\frac{11}{225}$, $\text{Var}Y=\frac2{75}$: $\rho\approx0.492$.)</li></ol><p class="ans">Answer: $k=8$; $f_X=4x(1-x^2)$, $f_Y=4y^3$; dependent, $E(X|y)=2y/3$; $\text{Cov}=4/225$.</p></div><svg class="fig" viewBox="0 0 340 220" role="img" aria-label="Support of the joint density: the triangle above the line y = x inside the unit square, shaded. A vertical strip at x shows y running from x to 1; a horizontal strip at y shows x running from 0 to y.">
<text x="170" y="14" text-anchor="middle" font-size="12" class="t-mute">Support 0 &lt; x &lt; y &lt; 1</text>
<path d="M50,190 L230,10 L50,10 Z" class="f-teal s-teal" stroke-width="1.5"/>
<line x1="50" y1="190" x2="240" y2="190" stroke="currentColor"/><line x1="50" y1="190" x2="50" y2="5" stroke="currentColor"/>
<line x1="50" y1="190" x2="230" y2="10" stroke="currentColor" stroke-dasharray="4 3"/>
<line x1="110" y1="130" x2="110" y2="10" class="s-red" stroke-width="3"/><text x="116" y="152" font-size="11" class="t-red">x fixed: y from x to 1</text>
<line x1="50" y1="40" x2="200" y2="40" class="s-blue" stroke-width="3"/><text x="206" y="44" font-size="11" class="t-blue">y fixed: x 0 to y</text>
<text x="236" y="205" font-size="12" fill="currentColor">x</text><text x="36" y="12" font-size="12" fill="currentColor">y</text>
<text x="230" y="205" text-anchor="end" font-size="11" fill="currentColor">1</text><text x="44" y="14" text-anchor="end" font-size="11" fill="currentColor">1</text>
<text x="196" y="80" font-size="11" fill="currentColor">y = x</text>
</svg>
<p><b>Marking scheme</b></p><div class="tw"><table><tr><th class="l">Step</th><th>Marks</th></tr><tr><td class="l">k</td><td>2</td></tr><tr><td class="l">two marginals with correct limits</td><td>3</td></tr><tr><td class="l">independence + conditional</td><td>2</td></tr><tr><td class="l">E(X), E(Y), E(XY), Cov</td><td>3</td></tr></table></div>
</details>
<details class="ans"><summary>Show model answer: Q4</summary><div class="wex"><p class="lab">Model answer Q4</p><p class="sol">Solution</p><ol><li>$X\sim B(12,0.1)$: $P(X=x)=\binom{12}x(0.1)^x(0.9)^{12-x}$.</li><li>(a) $P(X=2)=66(0.01)(0.9)^{10}=0.2301$.</li><li>(b) $P(0)=0.9^{12}=0.2824$, $P(1)=12(0.1)(0.9)^{11}=0.3766$; $P(X\le2)=0.2824+0.3766+0.2301=0.8891$; $P(X\ge3)=1-0.8891=0.1109$.</li><li>(c) mean $np=1.2$; variance $npq=1.08$.</li><li>(d) $400\times P(X=0)=400\times0.2824=112.97\approx113$ batches.</li></ol><p class="ans">Answer: 0.2301; 0.8891 and 0.1109; 1.2 and 1.08; about 113 batches.</p></div><svg class="fig" viewBox="0 0 460 190" role="img" aria-label="Binomial(12, 0.1) bars for 0 to 6; bars 0, 1, 2 highlighted summing to 0.8891.">
<text x="230" y="15" text-anchor="middle" font-size="12" class="t-mute">B(12, 0.1): highlighted bars sum to 0.8891</text>
<line x1="20" y1="160" x2="450" y2="160" stroke="currentColor"/>
<rect x="29.2" y="74.8" width="43" height="85.2" rx="2" class="s-amber d-amber" stroke-width="1.2"/>
<text x="50.7" y="174" text-anchor="middle" font-size="11" fill="currentColor">0</text>
<text x="50.7" y="70.8" text-anchor="middle" font-size="10" class="t-mute">.282</text>
<rect x="90.6" y="46.4" width="43" height="113.6" rx="2" class="s-amber d-amber" stroke-width="1.2"/>
<text x="112.1" y="174" text-anchor="middle" font-size="11" fill="currentColor">1</text>
<text x="112.1" y="42.4" text-anchor="middle" font-size="10" class="t-mute">.377</text>
<rect x="152.1" y="90.6" width="43" height="69.4" rx="2" class="s-amber d-amber" stroke-width="1.2"/>
<text x="173.6" y="174" text-anchor="middle" font-size="11" fill="currentColor">2</text>
<text x="173.6" y="86.6" text-anchor="middle" font-size="10" class="t-mute">.230</text>
<rect x="213.5" y="134.3" width="43" height="25.7" rx="2" class="s-blue f-blue" stroke-width="1.2"/>
<text x="235" y="174" text-anchor="middle" font-size="11" fill="currentColor">3</text>
<text x="235" y="130.3" text-anchor="middle" font-size="10" class="t-mute">.085</text>
<rect x="274.9" y="153.6" width="43" height="6.4" rx="2" class="s-blue f-blue" stroke-width="1.2"/>
<text x="296.4" y="174" text-anchor="middle" font-size="11" fill="currentColor">4</text>
<text x="296.4" y="149.6" text-anchor="middle" font-size="10" class="t-mute">.021</text>
<rect x="336.4" y="158.9" width="43" height="1.1" rx="2" class="s-blue f-blue" stroke-width="1.2"/>
<text x="357.9" y="174" text-anchor="middle" font-size="11" fill="currentColor">5</text>
<text x="357.9" y="154.9" text-anchor="middle" font-size="10" class="t-mute">.004</text>
<rect x="397.8" y="159.9" width="43" height="0.1" rx="2" class="s-blue f-blue" stroke-width="1.2"/>
<text x="419.3" y="174" text-anchor="middle" font-size="11" fill="currentColor">6</text>
<text x="419.3" y="155.9" text-anchor="middle" font-size="10" class="t-mute">.000</text>
</svg>
<p><b>Marking scheme</b></p><div class="tw"><table><tr><th class="l">Step</th><th>Marks</th></tr><tr><td class="l">model stated with pmf</td><td>1</td></tr><tr><td class="l">P(X=2)</td><td>1</td></tr><tr><td class="l">at most 2 (three terms)</td><td>3</td></tr><tr><td class="l">at least 3 by complement</td><td>1</td></tr><tr><td class="l">mean, variance</td><td>2</td></tr><tr><td class="l">expected count</td><td>2</td></tr></table></div>
</details>
<details class="ans"><summary>Show model answer: Q5</summary><div class="wex"><p class="lab">Model answer Q5</p><p class="sol">Solution</p><ol><li>(a)(i) Half an hour: $\lambda=4\times\frac12=2$. $P(X\le2)=e^{-2}\left(1+2+\frac{4}{2}\right)=5e^{-2}=0.6767$.</li><li>(a)(ii) 15 minutes: $\lambda=1$. $P(X\ge1)=1-e^{-1}=0.6321$.</li><li>(b)(i) Negative binomial, $r=3$, $p=0.6$: $P(X=5)=\binom{4}{2}(0.6)^3(0.4)^2=6(0.216)(0.16)=0.2074$.</li><li>(b)(ii) $E(X)=\frac rp=\frac3{0.6}=5$ submissions.</li></ol><p class="ans">Answer: 0.6767; 0.6321; 0.2074; 5 submissions.</p></div><p><b>Marking scheme</b></p><div class="tw"><table><tr><th class="l">Step</th><th>Marks</th></tr><tr><td class="l">rescaled lambda (each part)</td><td>2</td></tr><tr><td class="l">(a)(i) value</td><td>2</td></tr><tr><td class="l">(a)(ii) value</td><td>2</td></tr><tr><td class="l">negative binomial pmf and value</td><td>3</td></tr><tr><td class="l">mean r/p</td><td>1</td></tr></table></div>
</details>
<div class="box warn"><p class="t">Where students lose marks in this paper</p><ul><li>Q2: taking $a=2$ because $F(2)=0.5$. The question asks for $P(X\le a)&gt;0.5$, strictly greater.</li><li>Q3: integrating $y$ from 0 to 1 for $f_X$. On the triangle, for fixed $x$, $y$ runs from $x$ to 1.</li><li>Q4: computing "at least 3" by adding ten terms instead of using the complement.</li><li>Q5: forgetting to rescale $\lambda$ to the half-hour and the 15-minute window.</li></ul>
</div>
<h2>Quick revision</h2>
<div class="flips"><div class="flip"><div class="fr">Ratio 5:3:2 as probabilities</div><div class="bk">0.5, 0.3, 0.2</div></div><div class="flip"><div class="fr">Independence test for events</div><div class="bk">$P(A|B)=P(A)$</div></div><div class="flip"><div class="fr">Support is a triangle</div><div class="bk">X and Y cannot be independent</div></div><div class="flip"><div class="fr">$f(x|y)$</div><div class="bk">$f(x,y)/f_Y(y)$</div></div><div class="flip"><div class="fr">Variance shortcut</div><div class="bk">$E(X^2)-[E(X)]^2$</div></div><div class="flip"><div class="fr">Binomial $P(X\ge3)$</div><div class="bk">$1-P(X\le2)$</div></div><div class="flip"><div class="fr">Poisson over half an hour at 4 per hour</div><div class="bk">$\lambda=2$</div></div><div class="flip"><div class="fr">Negative binomial mean</div><div class="bk">$r/p$</div></div></div>
`,
  quiz: [
    {q: String.raw`Requests split 5:3:2 with timeout rates 0.01, 0.02, 0.05. P(timeout) =`, o: [String.raw`0.08`, String.raw`0.027`, String.raw`0.0267`, String.raw`0.021`], a: 3, w: String.raw`0.005 + 0.006 + 0.010.`},
    {q: String.raw`In mock Q1, $P(D_3\mid T)$ =`, o: [String.raw`0.2`, String.raw`0.05`, String.raw`10/21`, String.raw`5/21`], a: 2, w: String.raw`0.010 / 0.021.`},
    {q: String.raw`If $P(A\mid B)=P(A)$, then $A$ and $B$ are`, o: [String.raw`mutually exclusive`, String.raw`independent`, String.raw`complementary`, String.raw`exhaustive`], a: 1, w: String.raw`Equivalent to $P(A\cap B)=P(A)P(B)$.`},
    {q: String.raw`$8k+20k^2=1$ gives`, o: [String.raw`$k=0.1$`, String.raw`$k=0.5$`, String.raw`$k=0.05$`, String.raw`$k=0.2$`], a: 0, w: String.raw`$(10k-1)(2k+1)=0$; reject $-0.5$.`},
    {q: String.raw`With $F(2)=0.5$ and $F(3)=0.8$, the smallest $a$ with $P(X\le a)&gt;0.5$ is`, o: [String.raw`2`, String.raw`2.5`, String.raw`4`, String.raw`3`], a: 3, w: String.raw`0.5 is not greater than 0.5.`},
    {q: String.raw`$E(X)=2.59$, $E(X^2)=9.71$. Var(X) =`, o: [String.raw`7.12`, String.raw`6.7081`, String.raw`3.0019`, String.raw`9.71`], a: 2, w: String.raw`$9.71-2.59^2$.`},
    {q: String.raw`For $f=kxy$ on $0&lt;x&lt;y&lt;1$, $k$ =`, o: [String.raw`4`, String.raw`8`, String.raw`2`, String.raw`1`], a: 1, w: String.raw`The integral is $k/8$.`},
    {q: String.raw`For the same pdf, $f_Y(y)$ =`, o: [String.raw`$4y^3$`, String.raw`$4y(1-y^2)$`, String.raw`$2y$`, String.raw`$8y$`], a: 0, w: String.raw`$\int_0^y 8xy\,dx=4y^3$.`},
    {q: String.raw`$E(X\mid Y=y)$ for $f(x|y)=2x/y^2$, $0&lt;x&lt;y$, is`, o: [String.raw`$y/2$`, String.raw`$y$`, String.raw`$2/3$`, String.raw`$2y/3$`], a: 3, w: String.raw`$\int_0^y 2x^2/y^2\,dx$.`},
    {q: String.raw`B(12, 0.1): variance =`, o: [String.raw`1.2`, String.raw`0.9`, String.raw`1.08`, String.raw`10.8`], a: 2, w: String.raw`npq = 12(0.1)(0.9).`},
    {q: String.raw`4 tickets per hour: P(at least one in 15 minutes) =`, o: [String.raw`$e^{-1}$`, String.raw`$1-e^{-1}$`, String.raw`$1-e^{-4}$`, String.raw`$1-e^{-0.25}$`], a: 1, w: String.raw`$\lambda=1$ for 15 minutes.`},
    {q: String.raw`P(3rd success on 5th trial), p = 0.6:`, o: [String.raw`$\binom42(0.6)^3(0.4)^2$`, String.raw`$\binom53(0.6)^3(0.4)^2$`, String.raw`$(0.4)^4(0.6)$`, String.raw`$\binom52(0.6)^2(0.4)^3$`], a: 0, w: String.raw`The last trial must be the 3rd success: $\binom{x-1}{r-1}$.`},
    {q: String.raw`Expected submissions for 3 passes when p = 0.6:`, o: [String.raw`1.8`, String.raw`3`, String.raw`7.5`, String.raw`5`], a: 3, w: String.raw`r/p = 3/0.6.`},
    {q: String.raw`Which condition is NOT needed for a binomial model?`, o: [String.raw`fixed number of trials`, String.raw`independent trials`, String.raw`the trials stop at the first success`, String.raw`constant success probability`], a: 2, w: String.raw`Stopping at a success describes geometric or negative binomial, not binomial.`},
  ],
  exam: [
    {q: String.raw`<b>Mock paper Q1.</b> <p>A cloud provider routes incoming requests to three data centres $D_1,D_2,D_3$ in the ratio $5:3:2$. The probabilities that a request routed to them times out are 0.01, 0.02 and 0.05.</p><p>(a) Find the probability that a random request times out. (3)<br>(b) A request timed out. Find the probability that it was routed to $D_3$, and to $D_1$. (3)<br>(c) A request did <i>not</i> time out. Find the probability that it went to $D_1$. (2)<br>(d) Are the events "times out" and "routed to $D_1$" independent? Justify. (2)</p>`, m: 10, ans: String.raw`<ol><li>Priors from the ratio $5:3:2$: $P(D_1)=0.5,P(D_2)=0.3,P(D_3)=0.2$. Let $T$ = timeout.</li><li>(a) $P(T)=0.5(0.01)+0.3(0.02)+0.2(0.05)=0.005+0.006+0.010=0.021$.</li><li>(b) $P(D_3|T)=\frac{0.010}{0.021}=\frac{10}{21}=0.4762$; $P(D_1|T)=\frac{0.005}{0.021}=\frac5{21}=0.2381$.</li><li>(c) $P(T^c)=0.979$; $P(D_1|T^c)=\frac{0.5(0.99)}{0.979}=\frac{0.495}{0.979}=0.5056$.</li><li>(d) $P(T|D_1)=0.01\ne P(T)=0.021$ (equivalently $P(D_1|T)=0.238\ne0.5$), so the events are <b>not</b> independent.</li></ol><p><b>Answer: 0.021; 0.4762 and 0.2381; 0.5056; not independent.</b></p><p><b>Marking scheme</b></p><div class="tw"><table><tr><th class="l">Step</th><th>Marks</th></tr><tr><td class="l">priors from the ratio, events defined</td><td>1</td></tr><tr><td class="l">total probability</td><td>2</td></tr><tr><td class="l">two posteriors</td><td>3</td></tr><tr><td class="l">P(D1 | no timeout)</td><td>2</td></tr><tr><td class="l">independence argument</td><td>2</td></tr></table></div>
`},
    {q: String.raw`<b>Mock paper Q2.</b> <p>A random variable $X$ has the probability distribution</p><div class="tw"><table><tr><th class="l">$x$</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr><tr><td class="l">$P(X=x)$</td><td>$k$</td><td>$2k$</td><td>$2k$</td><td>$3k$</td><td>$k^2$</td><td>$9k^2$</td><td>$10k^2$</td></tr></table></div>
<p>(a) Find $k$. (2)<br>(b) Find $P(X&lt;4)$, $P(X\ge5)$ and $P(1&lt;X\le5)$. (3)<br>(c) Write the distribution function $F(x)$ and find the smallest $a$ with $P(X\le a)&gt;0.5$. (2)<br>(d) Find $E(X)$ and $\text{Var}(X)$. (3)</p>`, m: 10, ans: String.raw`<ol><li>(a) $k+2k+2k+3k+k^2+9k^2+10k^2=8k+20k^2=1\Rightarrow20k^2+8k-1=0\Rightarrow(10k-1)(2k+1)=0$, so $k=0.1$ (reject $k=-0.5$).</li><li>Probabilities: $0.1,0.2,0.2,0.3,0.01,0.09,0.10$ (sum 1).</li><li>(b) $P(X&lt;4)=0.1+0.2+0.2+0.3=0.8$; $P(X\ge5)=0.09+0.10=0.19$; $P(1&lt;X\le5)=P(2)+P(3)+P(4)+P(5)=0.6$.</li><li>(c) $F$: $0$ for $x&lt;0$; $0.1$ on $[0,1)$; $0.3$ on $[1,2)$; $0.5$ on $[2,3)$; $0.8$ on $[3,4)$; $0.81$ on $[4,5)$; $0.9$ on $[5,6)$; $1$ for $x\ge6$. Since $F(2)=0.5$ is not greater than 0.5, the smallest $a$ is $3$.</li><li>(d) $E(X)=0+0.2+0.4+0.9+0.04+0.45+0.6=2.59$; $E(X^2)=0+0.2+0.8+2.7+0.16+2.25+3.6=9.71$; $\text{Var}=9.71-2.59^2=9.71-6.7081=3.0019$.</li></ol><p><b>Answer: $k=0.1$; 0.8, 0.19, 0.6; $a=3$; $E(X)=2.59$, $\text{Var}(X)=3.0019$.</b></p><p><b>Marking scheme</b></p><div class="tw"><table><tr><th class="l">Step</th><th>Marks</th></tr><tr><td class="l">equation and valid root</td><td>2</td></tr><tr><td class="l">three probabilities</td><td>3</td></tr><tr><td class="l">CDF and a</td><td>2</td></tr><tr><td class="l">E(X), E(X^2), Var</td><td>3</td></tr></table></div>
`},
    {q: String.raw`<b>Mock paper Q3.</b> <p>The joint pdf of $(X,Y)$ is $f(x,y)=kxy$ for $0&lt;x&lt;y&lt;1$ and $0$ elsewhere.</p><p>(a) Find $k$. (2)<br>(b) Find the marginal densities of $X$ and $Y$. (3)<br>(c) Are $X$ and $Y$ independent? Find the conditional density of $X$ given $Y=y$ and $E(X\mid Y=y)$. (2)<br>(d) Find $\text{Cov}(X,Y)$. (3)</p>`, m: 10, ans: String.raw`<ol><li>(a) $\int_0^1\!\int_0^y kxy\,dx\,dy=k\int_0^1 y\cdot\frac{y^2}2dy=\frac k8=1\Rightarrow k=8$.</li><li>(b) $f_X(x)=\int_x^1 8xy\,dy=4x(1-x^2)$, $0&lt;x&lt;1$; $f_Y(y)=\int_0^y 8xy\,dx=4y^3$, $0&lt;y&lt;1$.</li><li>(c) $f_X(x)f_Y(y)=16x(1-x^2)y^3\ne8xy$: <b>not independent</b> (also obvious because the support is a triangle, not a rectangle). $f(x|y)=\frac{8xy}{4y^3}=\frac{2x}{y^2}$, $0&lt;x&lt;y$, and $E(X|Y=y)=\int_0^y x\frac{2x}{y^2}dx=\frac{2y}3$.</li><li>(d) $E(X)=\int_0^1 4x^2(1-x^2)dx=4\left(\frac13-\frac15\right)=\frac8{15}$; $E(Y)=\int_0^1 4y^4dy=\frac45$; $E(XY)=\int_0^1\!\int_0^y 8x^2y^2dx\,dy=\int_0^1\frac83y^5dy=\frac49$.</li><li>$\text{Cov}(X,Y)=\frac49-\frac8{15}\cdot\frac45=\frac49-\frac{32}{75}=\frac{100-96}{225}=\frac4{225}\approx0.0178$. (With $\text{Var}X=\frac{11}{225}$, $\text{Var}Y=\frac2{75}$: $\rho\approx0.492$.)</li></ol><p><b>Answer: $k=8$; $f_X=4x(1-x^2)$, $f_Y=4y^3$; dependent, $E(X|y)=2y/3$; $\text{Cov}=4/225$.</b></p><p><b>Marking scheme</b></p><div class="tw"><table><tr><th class="l">Step</th><th>Marks</th></tr><tr><td class="l">k</td><td>2</td></tr><tr><td class="l">two marginals with correct limits</td><td>3</td></tr><tr><td class="l">independence + conditional</td><td>2</td></tr><tr><td class="l">E(X), E(Y), E(XY), Cov</td><td>3</td></tr></table></div>
`},
    {q: String.raw`<b>Mock paper Q4.</b> <p>In a network, 10% of packets arrive corrupted, independently. A batch contains 12 packets.</p><p>(a) Find the probability that exactly 2 packets are corrupted. (2)<br>(b) Find the probability that at most 2 are corrupted, and that at least 3 are corrupted. (4)<br>(c) Find the mean and variance of the number of corrupted packets. (2)<br>(d) Out of 400 such batches, how many would you expect to have no corrupted packet? (2)</p>`, m: 10, ans: String.raw`<ol><li>$X\sim B(12,0.1)$: $P(X=x)=\binom{12}x(0.1)^x(0.9)^{12-x}$.</li><li>(a) $P(X=2)=66(0.01)(0.9)^{10}=0.2301$.</li><li>(b) $P(0)=0.9^{12}=0.2824$, $P(1)=12(0.1)(0.9)^{11}=0.3766$; $P(X\le2)=0.2824+0.3766+0.2301=0.8891$; $P(X\ge3)=1-0.8891=0.1109$.</li><li>(c) mean $np=1.2$; variance $npq=1.08$.</li><li>(d) $400\times P(X=0)=400\times0.2824=112.97\approx113$ batches.</li></ol><p><b>Answer: 0.2301; 0.8891 and 0.1109; 1.2 and 1.08; about 113 batches.</b></p><p><b>Marking scheme</b></p><div class="tw"><table><tr><th class="l">Step</th><th>Marks</th></tr><tr><td class="l">model stated with pmf</td><td>1</td></tr><tr><td class="l">P(X=2)</td><td>1</td></tr><tr><td class="l">at most 2 (three terms)</td><td>3</td></tr><tr><td class="l">at least 3 by complement</td><td>1</td></tr><tr><td class="l">mean, variance</td><td>2</td></tr><tr><td class="l">expected count</td><td>2</td></tr></table></div>
`},
    {q: String.raw`<b>Mock paper Q5.</b> <p>(a) A help desk receives on average 4 tickets per hour (Poisson). Find the probability of (i) at most 2 tickets in a half-hour, (ii) at least one ticket in 15 minutes. (6)</p><p>(b) A pull request passes code review with probability 0.6, independently on each submission. Find (i) the probability that the 3rd pass happens on the 5th submission, (ii) the expected number of submissions needed for 3 passes. (4)</p>`, m: 10, ans: String.raw`<ol><li>(a)(i) Half an hour: $\lambda=4\times\frac12=2$. $P(X\le2)=e^{-2}\left(1+2+\frac{4}{2}\right)=5e^{-2}=0.6767$.</li><li>(a)(ii) 15 minutes: $\lambda=1$. $P(X\ge1)=1-e^{-1}=0.6321$.</li><li>(b)(i) Negative binomial, $r=3$, $p=0.6$: $P(X=5)=\binom{4}{2}(0.6)^3(0.4)^2=6(0.216)(0.16)=0.2074$.</li><li>(b)(ii) $E(X)=\frac rp=\frac3{0.6}=5$ submissions.</li></ol><p><b>Answer: 0.6767; 0.6321; 0.2074; 5 submissions.</b></p><p><b>Marking scheme</b></p><div class="tw"><table><tr><th class="l">Step</th><th>Marks</th></tr><tr><td class="l">rescaled lambda (each part)</td><td>2</td></tr><tr><td class="l">(a)(i) value</td><td>2</td></tr><tr><td class="l">(a)(ii) value</td><td>2</td></tr><tr><td class="l">negative binomial pmf and value</td><td>3</td></tr><tr><td class="l">mean r/p</td><td>1</td></tr></table></div>
`},
  ],
  init: function (root) {
  var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
  var total = 90 * 60, left = total, iv = null, clk = q('clk');
  function show() { var m = Math.floor(left / 60), s = left % 60; clk.textContent = m + ':' + (s < 10 ? '0' : '') + s + (left === 0 ? '  time is up' : ''); }
  function stop() { if (iv !== null) { clearInterval(iv); iv = null; } }
  q('start').addEventListener('click', function () { if (iv !== null || left <= 0) return; iv = setInterval(function () { if (!root.isConnected && root.isConnected !== undefined) { stop(); return; } left = Math.max(0, left - 1); show(); if (left === 0) stop(); }, 1000); });
  q('pause').addEventListener('click', stop);
  q('reset').addEventListener('click', function () { stop(); left = total; show(); });
  var mx = [10,10,10,10,10];
  q('tot').addEventListener('click', function () {
    var s = 0, full = 0, bad = false;
    for (var i = 0; i < mx.length; i++) { var v = parseFloat(q('m' + i).value); full += mx[i]; if (isNaN(v)) continue; if (v < 0 || v > mx[i]) bad = true; s += Math.min(Math.max(v, 0), mx[i]); }
    var pc = 100 * s / full;
    q('o').textContent = 'Total ' + s + ' / ' + full + ' (' + pc.toFixed(0) + '%). ' + (bad ? 'Some entries were outside the allowed range and were clipped. ' : '') + (pc >= 80 ? 'Exam-ready.' : pc >= 60 ? 'Good; redo the questions where you lost layout marks.' : 'Revise the lessons for the weakest questions, then retry this paper in a week.');
  });
  show();
}
});
