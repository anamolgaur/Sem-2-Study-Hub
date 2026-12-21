COURSE.lessons.push({
  id: 'm5-1',
  mod: 5,
  title: 'ANOVA: the idea, design of experiments and the F distribution',
  min: 40,
  hy: true,
  html: String.raw`
<p class="lead">Analysis of variance (ANOVA) tests whether several treatment means are equal with ONE test, by splitting the total variation in the data into a part explained by the treatments and a part due to chance, and comparing the two with an F ratio. Module 5 is worth two full FAT questions (Q9 CRD and Q10 RBD in FAT F1, November 2026), so this lesson builds the vocabulary and the F distribution that every later lesson uses.</p>

<div class="cards">
<div class="card2 blue"><b>CRD</b>one-way ANOVA: only treatments vary (lesson 2, 3)</div>
<div class="card2 green"><b>RBD</b>two-way ANOVA: treatments + blocks (lesson 4)</div>
<div class="card2 purple"><b>LSD</b>three-way split: rows + columns + treatments (lesson 5)</div>
<div class="card2 amber"><b>Same recipe</b>CF, TSS, SS for each factor, SSE by subtraction, MS = SS/df, F = MS/MSE</div>
</div>

<h2>1. Design of experiments: the words your slides use</h2>
<p>Your class notes open with an agricultural story: to check the claim that a fertilizer increases the yield of wheat, the <b>fertilizer</b> and the <b>yield</b> are the two variables we study directly. Seed quality, climate, soil and everything else that also affects yield are nuisance variables. The whole point of a designed experiment is to stop those nuisance variables from spoiling the comparison.</p>
<div class="box def"><p class="t">Definitions (from your class slides)</p>
<ul>
<li><b>Experimental variables</b>: the variables involved directly (fertilizer and yield of wheat).</li>
<li><b>Extraneous variables</b>: all other associated variables (quality of seed, climate, nature of soil...).</li>
<li><b>Aim of design of experiments</b>: (i) to control the extraneous variables and (ii) to minimise the experimental error.</li>
<li><b>Experiment</b>: a device or means of getting an answer to the problem under consideration. <i>Absolute</i> experiments determine the absolute value of a characteristic (average IQ of a group); <i>comparative</i> experiments compare the effect of two or more objects on a population characteristic (different varieties of a crop).</li>
<li><b>Treatment</b>: the various objects of comparison in a comparative experiment (different fertilizers, varieties, methods of cultivation; in CS: algorithms, compilers, cache policies).</li>
<li><b>Experimental unit</b>: the smallest division of the experimental material to which a treatment is applied and on which an observation is made (a plot of land, a chick, a test machine, a test run).</li>
<li><b>Yield</b>: the measurement of the variable under study on the different experimental units.</li>
<li><b>Experimental error</b>: all extraneous variation, due to (i) the inherent variability of the experimental material and (ii) lack of uniformity in conducting the experiment (failure to standardise the technique).</li>
<li><b>Grouping</b>: combining sets of homogeneous units; groups need not be the same size. <b>Blocking</b>: putting the same number of units in each block, each block being relatively homogeneous.</li>
</ul></div>

<h2>2. The three principles of experimental design</h2>
<div class="tw"><table>
<tr><th class="l">Principle</th><th class="l">What it means</th><th class="l">Why it matters</th><th class="l">Design that uses it</th></tr>
<tr><td class="l g">Randomisation</td><td class="l">allot treatments to units by a chance mechanism</td><td class="l">removes systematic bias; makes the errors independent so the F-test is valid</td><td class="l">CRD, RBD, LSD</td></tr>
<tr><td class="l b">Replication</td><td class="l">apply each treatment to more than one unit</td><td class="l">gives an estimate of experimental error (error df); more replicates = more precise means ($\sigma/\sqrt r$)</td><td class="l">CRD, RBD, LSD</td></tr>
<tr><td class="l p">Local control</td><td class="l">group similar units into blocks (or rows and columns) and compare treatments inside them</td><td class="l">removes known nuisance variation from the error, so the error MS is smaller and the test more sensitive</td><td class="l">RBD (one direction), LSD (two directions)</td></tr>
</table></div>
<div class="box tip"><p class="t">Exam tip</p><p>A 5-mark "principles of design" answer: name all three, one line of meaning, one line of purpose each, and say which design uses which. "CRD uses only randomisation and replication; RBD adds local control in one direction; LSD in two directions" earns the comparison mark.</p></div>

<h2>3. Why not just do many t-tests?</h2>
<p>With $v$ treatments there are $\binom v2$ pairs. If each t-test is run at 5%, the chance of at least one false alarm (if all means are really equal, and tests are treated as independent) is $1-0.95^m$ for $m$ tests:</p>
<div class="tw"><table>
<tr><th>Treatments $v$</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr>
<tr><td>Pairs $m=\binom v2$</td><td>1</td><td>3</td><td>6</td><td>10</td><td>15</td></tr>
<tr class="hl"><td>$P(\text{at least one false alarm})$</td><td>0.05</td><td>0.143</td><td>0.265</td><td>0.401</td><td>0.537</td></tr>
</table></div>
<p>ANOVA tests $H_0:\mu_1=\mu_2=\cdots=\mu_v$ once, at exactly $\alpha$. With only 2 treatments, one-way ANOVA and the pooled two-sample t-test are the same test: $F=t^2$ (e.g. $t_{0.025,10}^2=2.228^2=4.96=F_{0.05}(1,10)$).</p>

<h2>4. The idea: two estimates of the same variance</h2>
<p>Look at the two data sets below. Both have group means 5, 7 and 9, so the spread <b>between</b> the groups is identical. In set 1 the observations hug their own mean; in set 2 they are widely scattered, so the groups overlap and the differences in means could easily be chance.</p>
<svg class="fig" viewBox="0 0 520 290" role="img" aria-label="Two data sets with the same group means 5, 7 and 9. Top: each group is tight (spread 4 to 6, 6 to 8, 8 to 10), F = 12. Bottom: each group is wide (1 to 9, 3 to 11, 5 to 13), the groups overlap heavily, F = 0.75."><text x="20" y="30" font-size="12" class="t-acc">Set 1: means 5, 7, 9 with tight groups (F = 12, significant)</text><line x1="40" y1="105" x2="500" y2="105" stroke="currentColor"/><line x1="40" y1="105" x2="40" y2="109" stroke="currentColor"/><text x="40" y="120" text-anchor="middle" font-size="10" fill="currentColor">0</text><line x1="104" y1="105" x2="104" y2="109" stroke="currentColor"/><text x="104" y="120" text-anchor="middle" font-size="10" fill="currentColor">2</text><line x1="168" y1="105" x2="168" y2="109" stroke="currentColor"/><text x="168" y="120" text-anchor="middle" font-size="10" fill="currentColor">4</text><line x1="232" y1="105" x2="232" y2="109" stroke="currentColor"/><text x="232" y="120" text-anchor="middle" font-size="10" fill="currentColor">6</text><line x1="296" y1="105" x2="296" y2="109" stroke="currentColor"/><text x="296" y="120" text-anchor="middle" font-size="10" fill="currentColor">8</text><line x1="360" y1="105" x2="360" y2="109" stroke="currentColor"/><text x="360" y="120" text-anchor="middle" font-size="10" fill="currentColor">10</text><line x1="424" y1="105" x2="424" y2="109" stroke="currentColor"/><text x="424" y="120" text-anchor="middle" font-size="10" fill="currentColor">12</text><line x1="488" y1="105" x2="488" y2="109" stroke="currentColor"/><text x="488" y="120" text-anchor="middle" font-size="10" fill="currentColor">14</text><text x="22" y="54" font-size="11" class="t-blue">A</text><circle cx="168" cy="50" r="5" class="d-blue"/><circle cx="200" cy="50" r="5" class="d-blue"/><circle cx="232" cy="50" r="5" class="d-blue"/><line x1="200" y1="41" x2="200" y2="59" class="s-blue" stroke-width="3"/><text x="22" y="72" font-size="11" class="t-green">B</text><circle cx="232" cy="68" r="5" class="d-green"/><circle cx="264" cy="68" r="5" class="d-green"/><circle cx="296" cy="68" r="5" class="d-green"/><line x1="264" y1="59" x2="264" y2="77" class="s-green" stroke-width="3"/><text x="22" y="90" font-size="11" class="t-purple">C</text><circle cx="296" cy="86" r="5" class="d-purple"/><circle cx="328" cy="86" r="5" class="d-purple"/><circle cx="360" cy="86" r="5" class="d-purple"/><line x1="328" y1="77" x2="328" y2="95" class="s-purple" stroke-width="3"/><text x="20" y="170" font-size="12" class="t-acc">Set 2: same means, wide groups (F = 0.75, not significant)</text><line x1="40" y1="245" x2="500" y2="245" stroke="currentColor"/><line x1="40" y1="245" x2="40" y2="249" stroke="currentColor"/><text x="40" y="260" text-anchor="middle" font-size="10" fill="currentColor">0</text><line x1="104" y1="245" x2="104" y2="249" stroke="currentColor"/><text x="104" y="260" text-anchor="middle" font-size="10" fill="currentColor">2</text><line x1="168" y1="245" x2="168" y2="249" stroke="currentColor"/><text x="168" y="260" text-anchor="middle" font-size="10" fill="currentColor">4</text><line x1="232" y1="245" x2="232" y2="249" stroke="currentColor"/><text x="232" y="260" text-anchor="middle" font-size="10" fill="currentColor">6</text><line x1="296" y1="245" x2="296" y2="249" stroke="currentColor"/><text x="296" y="260" text-anchor="middle" font-size="10" fill="currentColor">8</text><line x1="360" y1="245" x2="360" y2="249" stroke="currentColor"/><text x="360" y="260" text-anchor="middle" font-size="10" fill="currentColor">10</text><line x1="424" y1="245" x2="424" y2="249" stroke="currentColor"/><text x="424" y="260" text-anchor="middle" font-size="10" fill="currentColor">12</text><line x1="488" y1="245" x2="488" y2="249" stroke="currentColor"/><text x="488" y="260" text-anchor="middle" font-size="10" fill="currentColor">14</text><text x="22" y="194" font-size="11" class="t-blue">A</text><circle cx="72" cy="190" r="5" class="d-blue"/><circle cx="200" cy="190" r="5" class="d-blue"/><circle cx="328" cy="190" r="5" class="d-blue"/><line x1="200" y1="181" x2="200" y2="199" class="s-blue" stroke-width="3"/><text x="22" y="212" font-size="11" class="t-green">B</text><circle cx="136" cy="208" r="5" class="d-green"/><circle cx="264" cy="208" r="5" class="d-green"/><circle cx="392" cy="208" r="5" class="d-green"/><line x1="264" y1="199" x2="264" y2="217" class="s-green" stroke-width="3"/><text x="22" y="230" font-size="11" class="t-purple">C</text><circle cx="200" cy="226" r="5" class="d-purple"/><circle cx="328" cy="226" r="5" class="d-purple"/><circle cx="456" cy="226" r="5" class="d-purple"/><line x1="328" y1="217" x2="328" y2="235" class="s-purple" stroke-width="3"/><text x="260" y="285" text-anchor="middle" font-size="11" class="t-mute">thick bar = group mean; same between-group spread, different within-group spread</text></svg>
<ul>
<li><b>Within-group (error) variation</b>: how far observations lie from their own group mean. It is caused only by chance (experimental error).</li>
<li><b>Between-group (treatment) variation</b>: how far the group means lie from the grand mean. It reflects chance <i>plus</i> any real treatment differences.</li>
<li>Dividing each by its degrees of freedom gives two <b>mean squares</b>. If $H_0$ is true both estimate the same $\sigma^2$, so their ratio $F=\text{MST}/\text{MSE}$ should be near 1. A large $F$ means the treatment means differ by more than chance can explain.</li>
</ul>
<svg class="fig" viewBox="0 0 520 170" role="img" aria-label="Total sum of squares drawn as a bar of length 30 split into treatment sum of squares 24 (blue, explained by treatments) and error sum of squares 6 (amber, chance). Arrows show MST equals SST over v minus 1 and MSE equals SSE over n minus v, and F is their ratio."><text x="260" y="18" text-anchor="middle" font-size="13" class="t-acc">TSS = SST + SSE (data set 1: 30 = 24 + 6)</text><rect x="40" y="35" width="440" height="34" rx="5" class="s-gray f-gray" stroke-width="1.5"/><text x="260" y="57" text-anchor="middle" font-size="13" fill="currentColor">TSS = 30, df = n - 1 = 8</text><rect x="40" y="85" width="352" height="34" rx="5" class="s-blue f-blue" stroke-width="1.5"/><text x="216" y="107" text-anchor="middle" font-size="13" class="t-blue">SST = 24 (between treatments), df = v - 1 = 2</text><rect x="396" y="85" width="84" height="34" rx="5" class="s-amber f-amber" stroke-width="1.5"/><text x="438" y="107" text-anchor="middle" font-size="12" class="t-amber">SSE = 6</text><text x="216" y="140" text-anchor="middle" font-size="12" class="t-blue">MST = 24/2 = 12</text><text x="438" y="140" text-anchor="middle" font-size="12" class="t-amber">MSE = 6/6 = 1</text><text x="260" y="162" text-anchor="middle" font-size="13" class="t-acc">F = MST / MSE = 12 with (2, 6) df; F crit = 5.14</text></svg>
<div class="box formula"><p class="t">The computing recipe (used in every design, your slides' notation)</p>
<p>$G$ = grand total of all $n$ observations, $T_i$ = total of treatment $i$, $r_i$ = number of observations on treatment $i$.</p>
$$\text{C.F.}=\frac{G^2}{n},\qquad \text{TSS}=\sum_i\sum_j y_{ij}^2-\text{C.F.},\qquad \text{SST}=\sum_i\frac{T_i^2}{r_i}-\text{C.F.},\qquad \text{SSE}=\text{TSS}-\text{SST}$$
$$\text{MST}=\frac{\text{SST}}{v-1},\qquad \text{MSE}=\frac{\text{SSE}}{n-v},\qquad F=\frac{\text{MST}}{\text{MSE}}\ \text{ with }(v-1,\ n-v)\text{ df}$$
<p>Your slides also write $Q_1=\text{SST}$, $Q_2=\text{SSE}$, $Q=\text{TSS}=Q_1+Q_2$ (and $Q_1,Q_2,Q_3$ in two-way designs). Both notations are accepted.</p></div>

<div class="wex"><p class="lab">Worked example 1 (the definition and the shortcut give the same SS)</p>
<p class="q">Three treatments give A: 4, 5, 6; B: 6, 7, 8; C: 8, 9, 10 (data set 1 above). Find TSS, SST and SSE (a) from deviations, (b) by the C.F. shortcut, and test $H_0$ at 5%.</p>
<p class="sol">Solution</p>
<ol><li>Group means 5, 7, 9; grand mean $\bar y=63/9=7$.</li>
<li>(a) Between: $\text{SST}=\sum r_i(\bar y_i-\bar y)^2=3(5-7)^2+3(0)^2+3(9-7)^2=12+0+12=24$. Within: A: $1+0+1=2$, B: $2$, C: $2$, so $\text{SSE}=6$. Total: $\sum(y-7)^2=9+4+1+1+0+1+1+4+9=30=24+6$.</li>
<li>(b) $G=63$, $n=9$, C.F. $=63^2/9=441$. $\sum y^2=16+25+36+36+49+64+64+81+100=471$, TSS $=471-441=30$. Totals $15,21,27$: SST $=\frac{225+441+729}{3}-441=465-441=24$. SSE $=30-24=6$.</li>
<li>MST $=24/2=12$, MSE $=6/6=1$, $F=12$ with $(2,6)$ df. $F_{0.05}(2,6)=5.14$.</li>
<li>$12&gt;5.14$: reject $H_0$; the treatment means differ.</li></ol>
<p class="ans">Answer: TSS = 30, SST = 24, SSE = 6, F = 12 &gt; 5.14, significant. (Set 2 has the same SST = 24 but SSE = 96, F = 12/16 = 0.75: not significant.)</p></div>

<h3>Why the shortcut works: TSS = SST + SSE</h3>
<div class="steps">
<div class="st"><b>Step 1.</b> Write each deviation from the grand mean as two pieces: $y_{ij}-\bar y=(\bar y_i-\bar y)+(y_{ij}-\bar y_i)$.</div>
<div class="st"><b>Step 2.</b> Square and add over all $i,j$: $\sum\sum(y_{ij}-\bar y)^2=\sum_i r_i(\bar y_i-\bar y)^2+\sum\sum(y_{ij}-\bar y_i)^2+2\sum_i(\bar y_i-\bar y)\sum_j(y_{ij}-\bar y_i)$.</div>
<div class="st"><b>Step 3.</b> For each $i$, $\sum_j(y_{ij}-\bar y_i)=0$ (deviations from a mean add to zero), so the cross-product term vanishes.</div>
<div class="st"><b>Step 4.</b> Hence TSS = SST + SSE. Expanding the squares gives the computing forms: $\sum\sum(y_{ij}-\bar y)^2=\sum\sum y_{ij}^2-G^2/n$ and $\sum r_i(\bar y_i-\bar y)^2=\sum T_i^2/r_i-G^2/n$.</div>
<div class="st"><b>Step 5.</b> Degrees of freedom split the same way: $(n-1)=(v-1)+(n-v)$.</div>
</div>

<h2>5. Model, hypotheses and assumptions</h2>
<div class="box def"><p class="t">One-way model (your slides)</p>
<p>$$y_{ij}=\mu+\alpha_i+\varepsilon_{ij},\qquad i=1,\dots,v,\ \ j=1,\dots,r_i$$
$y_{ij}$ = yield of the $j$-th unit receiving treatment $i$; $\mu$ = grand (general) mean; $\alpha_i$ = effect of the $i$-th treatment ($\sum r_i\alpha_i=0$); $\varepsilon_{ij}$ = error effect, independent $N(0,\sigma^2)$.</p>
<p>$H_0$: the $v$ population means are equal, i.e. $\alpha_1=\alpha_2=\cdots=\alpha_v=0$. $H_1$: at least two of the population means are unequal ($\alpha_i\ne0$ for some $i$).</p></div>
<div class="cards">
<div class="card2 blue"><b>1. Independence</b>observations (errors) are independent: guaranteed by randomisation</div>
<div class="card2 green"><b>2. Normality</b>each treatment population is normal (errors $\sim N(0,\sigma^2)$)</div>
<div class="card2 amber"><b>3. Equal variance</b>all populations have the same $\sigma^2$ (homoscedasticity)</div>
<div class="card2 purple"><b>4. Additivity</b>effects add: $\mu+\alpha_i(+\beta_j)+\varepsilon$, no interaction in RBD/LSD</div>
</div>
<div class="box note"><p class="t">Beyond the syllabus</p><p>If the normality assumption fails badly, the rank-based Kruskal-Wallis test replaces one-way ANOVA; if variances are very unequal, Welch's ANOVA is used. ANOVA is fairly robust to mild non-normality when groups have similar sizes.</p></div>

<h3>Why $F\approx1$ under $H_0$</h3>
<p>It can be shown that $E(\text{MSE})=\sigma^2$ always, while $E(\text{MST})=\sigma^2+\frac{\sum r_i\alpha_i^2}{v-1}$. Under $H_0$ every $\alpha_i=0$ and both mean squares estimate $\sigma^2$; any real treatment effect only <b>inflates</b> MST. That is why the critical region of the ANOVA F-test is always the <b>right tail</b>.</p>

<h2>6. The F distribution</h2>
<div class="box def"><p class="t">Definition</p>
<p>If $U\sim\chi^2_{\nu_1}$ and $V\sim\chi^2_{\nu_2}$ are independent, then $F=\dfrac{U/\nu_1}{V/\nu_2}$ has the F distribution with $(\nu_1,\nu_2)$ degrees of freedom. In ANOVA, $\text{SST}/\sigma^2\sim\chi^2_{v-1}$ (under $H_0$) and $\text{SSE}/\sigma^2\sim\chi^2_{n-v}$ independently, so $\text{MST}/\text{MSE}\sim F(v-1,n-v)$.</p></div>
<svg class="fig" viewBox="0 0 540 250" role="img" aria-label="F distribution with 3 and 16 degrees of freedom. The curve rises steeply, peaks near 0.4 and has a long right tail. The right tail beyond 3.24 is shaded red: the 5 percent critical region. A calculated F of 12.1 lies far inside it."><text x="270" y="18" text-anchor="middle" font-size="13" class="t-acc">F(3, 16): acceptance region and 5% critical region</text><path d="M293,200 L293,190 300,191 307,192 314,192 321,193 327,194 334,194 341,195 348,195 355,195 362,196 369,196 376,196 383,197 390,197 396,197 403,197 410,198 417,198 424,198 431,198 438,198 445,198 452,198 459,199 465,199 472,199 479,199 486,199 493,199 500,199 L500,200 Z" class="s-red f-red" stroke-width="1"/><path d="M50,200 L50,184 56,78 62,51 68,41 74,40 80,44 87,50 93,58 99,67 105,76 111,85 117,93 123,101 129,109 135,116 141,123 147,129 153,135 159,140 165,145 171,150 178,154 184,158 190,161 196,164 202,167 208,170 214,172 220,174 226,176 232,178 238,180 244,182 250,183 256,184 263,186 269,187 275,188 281,189 287,189 293,190 L293,200 Z" class="f-green" stroke="none"/><path d="M52,133 L59,62 66,43 74,40 81,45 89,53 96,64 104,75 111,85 119,96 126,106 134,115 141,123 149,131 156,138 164,144 171,149 179,154 186,159 194,163 201,167 208,170 216,173 223,176 231,178 238,180 246,182 253,184 261,185 268,187 276,188 283,189 291,190 298,191 306,192 313,192 321,193 328,194 336,194 343,195 350,195 358,196 365,196 373,196 380,197 388,197 395,197 403,197 410,198 418,198 425,198 433,198 440,198 448,198 455,199 463,199 470,199 478,199 485,199 493,199 500,199" fill="none" class="s-blue" stroke-width="2.5"/><line x1="50" y1="200" x2="510" y2="200" stroke="currentColor"/><line x1="50" y1="200" x2="50" y2="30" stroke="currentColor"/><line x1="50" y1="200" x2="50" y2="205" stroke="currentColor"/><text x="50" y="218" text-anchor="middle" font-size="11" fill="currentColor">0</text><line x1="125" y1="200" x2="125" y2="205" stroke="currentColor"/><text x="125" y="218" text-anchor="middle" font-size="11" fill="currentColor">1</text><line x1="200" y1="200" x2="200" y2="205" stroke="currentColor"/><text x="200" y="218" text-anchor="middle" font-size="11" fill="currentColor">2</text><line x1="275" y1="200" x2="275" y2="205" stroke="currentColor"/><text x="275" y="218" text-anchor="middle" font-size="11" fill="currentColor">3</text><line x1="350" y1="200" x2="350" y2="205" stroke="currentColor"/><text x="350" y="218" text-anchor="middle" font-size="11" fill="currentColor">4</text><line x1="425" y1="200" x2="425" y2="205" stroke="currentColor"/><text x="425" y="218" text-anchor="middle" font-size="11" fill="currentColor">5</text><line x1="500" y1="200" x2="500" y2="205" stroke="currentColor"/><text x="500" y="218" text-anchor="middle" font-size="11" fill="currentColor">6</text><line x1="293" y1="60" x2="293" y2="200" class="s-red" stroke-width="2" stroke-dasharray="5 3"/><text x="293" y="55" text-anchor="middle" font-size="12" class="t-red">F crit = 3.24</text><text x="150" y="185" text-anchor="middle" font-size="12" class="t-green">accept H0 (95%)</text><text x="400" y="170" text-anchor="middle" font-size="12" class="t-red">reject H0 (area 0.05)</text><path d="M470,110 L505,110" class="s-amber" stroke-width="2.5"/><path d="M505,110 l-8,-5 l0,10 z" class="d-amber"/><text x="425" y="100" text-anchor="middle" font-size="12" class="t-amber">F cal = 12.1 (off the chart)</text><text x="275" y="240" text-anchor="middle" font-size="11" class="t-mute">slide example: 4 feeds, 20 chicks, F = MST/MSE = 12.105 &gt; 3.24, reject H0</text></svg>
<div class="box formula"><p class="t">Properties to remember</p>
<ul>
<li>$F\ge0$, unimodal and skewed to the right; it is never negative because it is a ratio of sums of squares.</li>
<li>Order of df matters: $\nu_1$ = numerator df (columns of the F table), $\nu_2$ = denominator df (rows).</li>
<li>Mean $=\dfrac{\nu_2}{\nu_2-2}$ for $\nu_2&gt;2$ (close to 1).</li>
<li>Reciprocal rule: $F_{1-\alpha}(\nu_1,\nu_2)=\dfrac1{F_\alpha(\nu_2,\nu_1)}$; if $X\sim F(\nu_1,\nu_2)$ then $1/X\sim F(\nu_2,\nu_1)$.</li>
<li>$t_\nu^2\sim F(1,\nu)$.</li>
<li>Decision: reject $H_0$ if $F_{\text{cal}}&gt;F_\alpha(\nu_1,\nu_2)$.</li>
</ul></div>
<svg class="fig" viewBox="0 0 540 250" role="img" aria-label="Three F curves: F(2,6) decreasing from the axis, F(5,15) peaked near 0.6, F(10,30) peaked near 0.8 and narrower. With more degrees of freedom the curve concentrates near 1."><text x="270" y="18" text-anchor="middle" font-size="13" class="t-acc">Shape of F depends on (v1, v2); larger df pull it towards 1</text><path d="M52,39 L59,56 67,70 74,83 82,94 89,104 97,113 104,121 112,127 119,134 127,139 134,144 141,149 149,153 156,156 164,160 171,163 179,165 186,168 194,170 201,172 209,174 216,176 224,177 231,179 239,180 246,181 253,183 261,184 268,185 276,186 283,186 291,187 298,188 306,189 313,189 321,190 328,190 336,191 343,191 351,192 358,192 366,193 373,193 380,193 388,194 395,194 403,194 410,194 418,195 425,195 433,195 440,195 448,196 455,196 463,196 470,196 478,196 485,196 493,197 500,197" fill="none" class="s-red" stroke-width="2.5"/><path d="M52,196 L59,164 67,132 74,109 82,94 89,86 97,83 104,84 112,88 119,94 127,100 134,107 141,114 149,122 156,128 164,135 171,141 179,147 186,152 194,156 201,161 209,164 216,168 224,171 231,174 239,177 246,179 253,181 261,183 268,184 276,186 283,187 291,189 298,190 306,191 313,191 321,192 328,193 336,194 343,194 351,195 358,195 366,196 373,196 380,196 388,197 395,197 403,197 410,197 418,198 425,198 433,198 440,198 448,198 455,198 463,199 470,199 478,199 485,199 493,199 500,199" fill="none" class="s-purple" stroke-width="2.5"/><path d="M52,200 L59,198 67,186 74,163 82,134 89,106 97,82 104,66 112,58 119,56 127,60 134,67 141,77 149,88 156,100 164,111 171,122 179,132 186,141 194,150 201,157 209,163 216,169 224,173 231,177 239,181 246,184 253,186 261,188 268,190 276,192 283,193 291,194 298,195 306,196 313,196 321,197 328,197 336,198 343,198 351,198 358,199 366,199 373,199 380,199 388,199 395,199 403,199 410,200 418,200 425,200 433,200 440,200 448,200 455,200 463,200 470,200 478,200 485,200 493,200 500,200" fill="none" class="s-teal" stroke-width="2.5"/><line x1="50" y1="200" x2="510" y2="200" stroke="currentColor"/><line x1="50" y1="200" x2="50" y2="35" stroke="currentColor"/><line x1="50" y1="200" x2="50" y2="205" stroke="currentColor"/><text x="50" y="218" text-anchor="middle" font-size="11" fill="currentColor">0</text><line x1="140" y1="200" x2="140" y2="205" stroke="currentColor"/><text x="140" y="218" text-anchor="middle" font-size="11" fill="currentColor">1</text><line x1="230" y1="200" x2="230" y2="205" stroke="currentColor"/><text x="230" y="218" text-anchor="middle" font-size="11" fill="currentColor">2</text><line x1="320" y1="200" x2="320" y2="205" stroke="currentColor"/><text x="320" y="218" text-anchor="middle" font-size="11" fill="currentColor">3</text><line x1="410" y1="200" x2="410" y2="205" stroke="currentColor"/><text x="410" y="218" text-anchor="middle" font-size="11" fill="currentColor">4</text><line x1="500" y1="200" x2="500" y2="205" stroke="currentColor"/><text x="500" y="218" text-anchor="middle" font-size="11" fill="currentColor">5</text><rect x="330" y="45" width="14" height="4" class="d-red"/><text x="350" y="51" font-size="12" class="t-red">F(2, 6): crit 5.14</text><rect x="330" y="65" width="14" height="4" class="d-purple"/><text x="350" y="71" font-size="12" class="t-purple">F(5, 15): crit 2.90</text><rect x="330" y="85" width="14" height="4" class="d-teal"/><text x="350" y="91" font-size="12" class="t-teal">F(10, 30): crit 2.16</text><text x="275" y="240" text-anchor="middle" font-size="11" class="t-mute">all are right-skewed and start at 0; the critical value falls as df grow</text></svg>
<div class="tw"><table>
<tr><th class="l">Where it appears in your material</th><th>df</th><th>$F_{0.05}$</th><th>$F_{0.01}$</th></tr>
<tr><td class="l">CRD, 3 treatments x 4 plots (slides, wheat)</td><td>(2, 9)</td><td>4.26</td><td>8.02</td></tr>
<tr><td class="l">CRD, 3 machines x 5 hours (slides); worksheet Q1</td><td>(2, 12)</td><td>3.89</td><td>6.93</td></tr>
<tr><td class="l">CRD, 4 feeds x 5 chicks (slides)</td><td>(3, 16)</td><td>3.24</td><td>5.29</td></tr>
<tr><td class="l">FAT Q9 (inverted ratio)</td><td>(7, 2)</td><td>19.35</td><td>99.36</td></tr>
<tr><td class="l">RBD 3 x 4, FAT Q10 (varieties / blocks)</td><td>(2, 6) / (3, 6)</td><td>5.14 / 4.76</td><td>10.92 / 9.78</td></tr>
<tr><td class="l">RBD 6 treatments x 4 blocks (slides)</td><td>(5, 15) / (3, 15)</td><td>2.90 / 3.29</td><td>4.56 / 5.42</td></tr>
<tr><td class="l">LSD 4 x 4 (slides)</td><td>(3, 6)</td><td>4.76</td><td>9.78</td></tr>
<tr><td class="l">LSD 3 x 3 (slides)</td><td>(2, 2)</td><td>19.00</td><td>99.00</td></tr>
</table></div>
<p><small>All critical values on this site were computed numerically from the F distribution (regularised incomplete beta function) and agree with the printed tables to 2 decimals.</small></p>

<div class="box warn"><p class="t">When $F&lt;1$</p><p>If MST is smaller than MSE, $F&lt;1$ can never exceed a right-tail critical value, so $H_0$ is accepted at once. Many textbooks and VIT answer keys (and your slides, for FAT Q9 and the tea-salesmen problem) instead write $F=\text{MSE}/\text{MST}$ so that $F&gt;1$, <b>and swap the df</b>: compare with $F_\alpha(n-v,\,v-1)$. Both give the same decision. This site follows that convention in the solved FAT answers (lesson m6-4).</p></div>

<div class="tool"><p class="tt">F distribution explorer <span>critical value, p-value and the picture</span></p>
<div class="row"><label>$\nu_1$ (numerator df) <input data-x="d1" type="number" value="3" min="1" max="200"></label><label>$\nu_2$ (denominator df) <input data-x="d2" type="number" value="16" min="1" max="500"></label><label>$\alpha$ <select data-x="al"><option value="0.05">0.05</option><option value="0.01">0.01</option><option value="0.10">0.10</option><option value="0.025">0.025</option></select></label><label>F calculated (optional) <input data-x="fc" type="number" value="12.105" step="any"></label><button class="btn p" data-x="go">Compute</button></div>
<div class="out" data-x="o">Press Compute.</div>
<div data-x="pic"></div></div>

<div class="wex"><p class="lab">Worked example 2 (reading F tables and the reciprocal rule)</p>
<p class="q">(a) Find $F_{0.05}(3,16)$ and $F_{0.05}(2,12)$. (b) Given $F_{0.05}(10,5)=4.74$, find the lower 5% point $F_{0.95}(5,10)$. (c) An ANOVA gives $F=1.62$ with (7, 2) df. Is it significant at 5%?</p>
<p class="sol">Solution</p>
<ol><li>(a) Column $\nu_1=3$, row $\nu_2=16$: 3.24. Column 2, row 12: 3.89.</li>
<li>(b) $F_{0.95}(5,10)=\dfrac1{F_{0.05}(10,5)}=\dfrac1{4.74}=0.211$.</li>
<li>(c) $F_{0.05}(7,2)=19.35$ (look at row $\nu_2=2$: every 5% value there is about 19). $1.62&lt;19.35$, not significant.</li></ol>
<p class="ans">Answer: 3.24, 3.89; 0.211; not significant.</p></div>

<div class="wex"><p class="lab">Worked example 3 (complete a partly filled ANOVA table)</p>
<p class="q">A CRD has 4 treatments with 6 units each. Part of the table: SS(treatments) = 180, MS(error) = 12, TSS = 420. Complete the table and test at 5%.</p>
<p class="sol">Solution</p>
<ol><li>$n=24$, $v=4$: df(treatments) $=3$, df(error) $=24-4=20$, df(total) $=23$.</li>
<li>SSE $=$ MSE $\times$ df $=12\times20=240$; check $180+240=420$ = TSS.</li>
<li>MST $=180/3=60$; $F=60/12=5.0$.</li>
<li>$F_{0.05}(3,20)=3.10$; $5.0&gt;3.10$, reject $H_0$.</li></ol>
<div class="tw"><table><tr><th class="l">Source</th><th>df</th><th>SS</th><th>MS</th><th>F</th></tr><tr><td class="l">Treatments</td><td>3</td><td>180</td><td>60</td><td>5.00</td></tr><tr><td class="l">Error</td><td>20</td><td>240</td><td>12</td><td></td></tr><tr><td class="l">Total</td><td>23</td><td>420</td><td></td><td></td></tr></table></div>
<p class="ans">Answer: F = 5.00 &gt; 3.10: the treatment means differ significantly.</p></div>

<div class="wex"><p class="lab">Worked example 4 (familywise error)</p>
<p class="q">A student compares 5 sorting algorithms by running all pairwise t-tests at 5%. What is the chance of at least one false "significant" result if all 5 really have the same mean time? What should be done instead?</p>
<p class="sol">Solution</p>
<ol><li>Number of pairs $\binom52=10$.</li>
<li>$P(\text{at least one false alarm})\approx1-0.95^{10}=1-0.5987=0.401$.</li>
<li>Instead run one one-way ANOVA (CRD if runs are randomised over machines) at $\alpha=0.05$; only if it is significant go on to compare pairs.</li></ol>
<p class="ans">Answer: about 40%, eight times the intended 5%. Use one ANOVA F-test.</p></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Swapping the df: $F(\nu_1,\nu_2)$ is (numerator, denominator). $F_{0.05}(2,7)=4.74$ but $F_{0.05}(7,2)=19.35$.</li>
<li>Using a two-tailed $\alpha/2$ in ANOVA. The ANOVA F-test is always right-tailed at $\alpha$.</li>
<li>Saying "ANOVA tests variances". It compares <i>means</i>, using variance estimates as the tool.</li>
<li>Forgetting that SSE is found by subtraction; if it comes out negative, an arithmetic slip happened earlier.</li>
<li>Writing $H_1:\alpha_1\ne\alpha_2\ne\cdots\ne\alpha_v$ and reading it as "all different". $H_1$ only says <i>at least one pair</i> differs.</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Experimental unit</div><div class="bk">smallest division of material to which a treatment is applied and on which an observation is made</div></div>
<div class="flip"><div class="fr">Experimental error comes from...</div><div class="bk">(i) inherent variability of the material, (ii) lack of uniformity in conducting the experiment</div></div>
<div class="flip"><div class="fr">Three principles</div><div class="bk">randomisation, replication, local control</div></div>
<div class="flip"><div class="fr">C.F.</div><div class="bk">$G^2/n$ (grand total squared over number of observations)</div></div>
<div class="flip"><div class="fr">SST (CRD)</div><div class="bk">$\sum T_i^2/r_i-\text{C.F.}$</div></div>
<div class="flip"><div class="fr">df split (CRD)</div><div class="bk">$n-1=(v-1)+(n-v)$</div></div>
<div class="flip"><div class="fr">$E(\text{MST})$</div><div class="bk">$\sigma^2+\sum r_i\alpha_i^2/(v-1)$, equals $\sigma^2$ under $H_0$</div></div>
<div class="flip"><div class="fr">Reciprocal rule</div><div class="bk">$F_{1-\alpha}(\nu_1,\nu_2)=1/F_\alpha(\nu_2,\nu_1)$</div></div>
<div class="flip"><div class="fr">ANOVA assumptions</div><div class="bk">independence, normality, equal variances, additivity</div></div>
<div class="flip"><div class="fr">$F_{0.05}(3,16)$, $F_{0.05}(2,12)$</div><div class="bk">3.24, 3.89</div></div>
</div>
`,
  quiz: [
    {q: String.raw`In your slides, the smallest division of the experimental material to which a treatment is applied and on which an observation is made is called`, o: [String.raw`a block`, String.raw`an experimental unit`, String.raw`a yield`, String.raw`a replicate`], a: 1, w: String.raw`That is the slide definition of an experimental unit (a plot, a chick, a machine). The yield is the measurement taken on it.`},
    {q: String.raw`Quality of seed, climate and soil in a fertilizer trial are`, o: [String.raw`experimental variables`, String.raw`treatments`, String.raw`extraneous variables`, String.raw`yields`], a: 2, w: String.raw`Fertilizer and yield are the experimental variables; everything else that affects yield is extraneous, and the design must control it.`},
    {q: String.raw`Which principle of design gives an estimate of experimental error?`, o: [String.raw`Randomisation`, String.raw`Replication`, String.raw`Local control`, String.raw`Blocking`], a: 1, w: String.raw`Without repeating a treatment on several units there is no within-treatment variation, hence no error SS and no error df.`},
    {q: String.raw`Local control (blocking) is used in`, o: [String.raw`CRD only`, String.raw`RBD and LSD`, String.raw`CRD and RBD`, String.raw`none of the standard designs`], a: 1, w: String.raw`CRD uses only randomisation and replication. RBD controls one nuisance direction (blocks), LSD two (rows and columns).`},
    {q: String.raw`Comparing 4 means by all pairwise 5% t-tests gives an overall chance of at least one false rejection of about`, o: [String.raw`0.05`, String.raw`0.14`, String.raw`0.26`, String.raw`0.20`], a: 2, w: String.raw`$\binom42=6$ tests; $1-0.95^6=0.265$.`},
    {q: String.raw`For data A: 4, 5, 6; B: 6, 7, 8; C: 8, 9, 10, the treatment sum of squares is`, o: [String.raw`6`, String.raw`24`, String.raw`30`, String.raw`12`], a: 1, w: String.raw`Means 5, 7, 9, grand mean 7: $3(4)+3(0)+3(4)=24$. 30 is TSS and 6 is SSE.`},
    {q: String.raw`In a CRD with $v$ treatments and $n$ observations, the error df is`, o: [String.raw`$n-1$`, String.raw`$v-1$`, String.raw`$n-v$`, String.raw`$(v-1)(n-1)$`], a: 2, w: String.raw`Total df $n-1$ minus treatment df $v-1$ leaves $n-v$.`},
    {q: String.raw`Under $H_0$, $E(\text{MST})$ equals`, o: [String.raw`0`, String.raw`$\sigma^2$`, String.raw`$\sigma^2/(v-1)$`, String.raw`$\sum r_i\alpha_i^2$`], a: 1, w: String.raw`$E(\text{MST})=\sigma^2+\sum r_i\alpha_i^2/(v-1)$ and all $\alpha_i=0$ under $H_0$.`},
    {q: String.raw`The ANOVA F-test rejects $H_0$ when`, o: [String.raw`$F$ is close to 1`, String.raw`$F$ is in either tail`, String.raw`$F$ exceeds the upper $\alpha$ point`, String.raw`$F&lt;1$`], a: 2, w: String.raw`Real treatment effects only inflate MST, so only large F values are evidence against $H_0$: right tail.`},
    {q: String.raw`$F_{0.05}(7,2)$ is about`, o: [String.raw`4.74`, String.raw`19.35`, String.raw`3.79`, String.raw`8.89`], a: 1, w: String.raw`With only 2 denominator df the 5% point is about 19; 4.74 is $F_{0.05}(2,7)$ (df swapped).`},
    {q: String.raw`Given $F_{0.05}(10,5)=4.74$, the lower 5% point $F_{0.95}(5,10)$ is`, o: [String.raw`4.74`, String.raw`0.211`, String.raw`3.33`, String.raw`0.95`], a: 1, w: String.raw`Reciprocal rule: $1/4.74=0.211$.`},
    {q: String.raw`Which statement about the F distribution is FALSE?`, o: [String.raw`It is skewed to the right`, String.raw`It takes only non-negative values`, String.raw`$F(\nu_1,\nu_2)$ and $F(\nu_2,\nu_1)$ have the same critical values`, String.raw`$t_\nu^2$ follows $F(1,\nu)$`], a: 2, w: String.raw`The order of df matters; the two are related only through the reciprocal rule.`},
    {q: String.raw`A CRD gives MST = 3 and MSE = 4.857 with (2, 7) df. Following the VIT key convention you would write`, o: [String.raw`$F=0.618$, compare with $F_{0.05}(2,7)$ and reject`, String.raw`$F=1.62$ with (7, 2) df, compare with 19.35, accept $H_0$`, String.raw`$F=1.62$ with (2, 7) df, compare with 4.74, accept`, String.raw`ANOVA cannot be done`], a: 1, w: String.raw`Invert so $F&gt;1$ AND swap the df: $4.857/3=1.62$ against $F_{0.05}(7,2)=19.35$. This is FAT F1 Q9.`},
    {q: String.raw`Spot the error: "Since $H_1$ is two-sided ($\mu$'s are not all equal), use $F_{0.025}$."`, o: [String.raw`Correct as written`, String.raw`Wrong: the ANOVA F-test uses the upper $\alpha$ point, not $\alpha/2$`, String.raw`Wrong: it should be $F_{0.10}$`, String.raw`Wrong: ANOVA uses a z table`], a: 1, w: String.raw`Any departure from $H_0$ makes F large, so the whole $\alpha$ goes in the right tail.`},
    {q: String.raw`Which assumption is made sure of by randomisation?`, o: [String.raw`Normality`, String.raw`Equal variances`, String.raw`Independence of errors`, String.raw`Additivity`], a: 2, w: String.raw`Random allocation breaks any systematic link between units and treatments, making errors independent.`}
  ],
  exam: [
    {q: String.raw`Define the following terms used in design of experiments: (i) experimental unit, (ii) treatment, (iii) yield, (iv) experimental error, (v) extraneous variables. What are the two main aims of design of experiments? (6 marks)`, m: 6, ans: String.raw`<ol><li><b>Experimental unit</b>: the smallest division of the experimental material to which a treatment is applied and on which observations are made (e.g. a plot of land).</li><li><b>Treatment</b>: the objects of comparison in a comparative experiment (fertilizers, varieties, methods of cultivation, algorithms).</li><li><b>Yield</b>: the measurement of the variable under study on the different experimental units.</li><li><b>Experimental error</b>: extraneous variation due to (a) the inherent variability of the experimental material and (b) lack of uniformity in conducting the experiment.</li><li><b>Extraneous variables</b>: variables other than the experimental ones that affect the response (seed quality, climate, soil).</li><li><b>Aims</b>: to control the extraneous variables and to minimise the experimental error, so that treatment comparisons are valid and precise.</li></ol><p><i>Marking: 1 mark per definition, 1 mark for the aims.</i></p>`},
    {q: String.raw`Explain the three basic principles of experimental design. State which of them are used in CRD, RBD and LSD. (6 marks)`, m: 6, ans: String.raw`<ol><li><b>Randomisation</b>: treatments are allotted to units by a chance mechanism. It removes bias from the experimenter or from systematic patterns in the material and makes the errors independent, which validates the F-test.</li><li><b>Replication</b>: each treatment is applied to several units. It provides an estimate of experimental error (the error SS and df) and increases precision, since the SE of a treatment mean is $\sigma/\sqrt r$.</li><li><b>Local control</b>: grouping similar units into homogeneous blocks (or rows and columns) and comparing treatments within them. Variation between blocks is taken out of the error, so MSE falls and the test becomes more sensitive.</li><li>CRD: randomisation + replication. RBD: all three (local control in one direction, blocks). LSD: all three (local control in two directions, rows and columns).</li></ol><p><i>Marking: 1.5 marks per principle, 1.5 marks for the design comparison.</i></p>`},
    {q: String.raw`What is analysis of variance? Explain why it is preferred to several two-sample t-tests when comparing $k$ means, write the one-way model with its assumptions, and state the hypotheses. (10 marks)`, m: 10, ans: String.raw`<p><b>Definition (2).</b> ANOVA is a technique to test the equality of more than two population means. It splits the total variation of the data into parts associated with different sources (treatments, blocks, error) and compares the variation between groups with the variation within groups through an F ratio.</p><p><b>Why not t-tests (2).</b> $k$ means need $\binom k2$ t-tests. With $k=5$ there are 10 tests, and the chance of at least one false rejection at 5% each is about $1-0.95^{10}=0.40$. ANOVA tests all means in one test at exactly $\alpha$.</p><p><b>Model (2).</b> $y_{ij}=\mu+\alpha_i+\varepsilon_{ij}$, $i=1..k$, $j=1..r_i$; $\mu$ grand mean, $\alpha_i$ effect of treatment $i$, $\varepsilon_{ij}$ error.</p><p><b>Assumptions (2).</b> Errors independent, normally distributed with mean 0 and common variance $\sigma^2$; effects additive.</p><p><b>Hypotheses and test (2).</b> $H_0:\alpha_1=\cdots=\alpha_k=0$ (all means equal); $H_1$: at least one $\alpha_i\ne0$. $F=\text{MST}/\text{MSE}\sim F(k-1,n-k)$ under $H_0$; reject if $F&gt;F_\alpha(k-1,n-k)$.</p>`},
    {q: String.raw`Prove that in one-way classification the total sum of squares splits as TSS = SST + SSE, and obtain the computing formulas using the correction factor. (8 marks)`, m: 8, ans: String.raw`<ol><li>$y_{ij}-\bar y=(\bar y_i-\bar y)+(y_{ij}-\bar y_i)$. (1)</li><li>Square and sum: $\sum_i\sum_j(y_{ij}-\bar y)^2=\sum_i r_i(\bar y_i-\bar y)^2+\sum_i\sum_j(y_{ij}-\bar y_i)^2+2\sum_i(\bar y_i-\bar y)\sum_j(y_{ij}-\bar y_i)$. (2)</li><li>$\sum_j(y_{ij}-\bar y_i)=r_i\bar y_i-r_i\bar y_i=0$, so the cross term is 0, giving TSS = SST + SSE. (2)</li><li>Computing forms: $\sum\sum(y_{ij}-\bar y)^2=\sum\sum y_{ij}^2-n\bar y^2=\sum\sum y_{ij}^2-G^2/n$; $\sum r_i(\bar y_i-\bar y)^2=\sum r_i\bar y_i^2-n\bar y^2=\sum T_i^2/r_i-G^2/n$; C.F. $=G^2/n$. (2)</li><li>df: $n-1=(v-1)+(n-v)$. (1)</li></ol>`},
    {q: String.raw`Complete the ANOVA table and draw the conclusion at 5%: a CRD with 4 treatments, 6 replicates each; SS(treatments) = 180, MS(error) = 12, total SS = 420. (5 marks)`, m: 5, ans: String.raw`<p>df: treatments 3, error 20, total 23. SSE $=12\times20=240$ (check $180+240=420$). MST $=60$, $F=60/12=5.00$. $F_{0.05}(3,20)=3.10$. Since $5.00&gt;3.10$, reject $H_0$: the treatments differ significantly.</p><div class="tw"><table><tr><th class="l">Source</th><th>df</th><th>SS</th><th>MS</th><th>F</th></tr><tr><td class="l">Treatments</td><td>3</td><td>180</td><td>60</td><td>5.00</td></tr><tr><td class="l">Error</td><td>20</td><td>240</td><td>12</td><td></td></tr><tr><td class="l">Total</td><td>23</td><td>420</td><td></td><td></td></tr></table></div><p><i>Marking: 2 (df) + 1 (SSE) + 1 (MS, F) + 1 (decision).</i></p>`},
    {q: String.raw`Define the F distribution. State four of its properties and use them to find (a) $F_{0.95}(5,10)$ given $F_{0.05}(10,5)=4.74$, (b) the mean of $F(3,16)$. (6 marks)`, m: 6, ans: String.raw`<p><b>Definition (2).</b> If $U\sim\chi^2_{\nu_1}$ and $V\sim\chi^2_{\nu_2}$ independently, $F=\frac{U/\nu_1}{V/\nu_2}\sim F(\nu_1,\nu_2)$.</p><p><b>Properties (2).</b> Non-negative; right-skewed and unimodal; mean $\nu_2/(\nu_2-2)$ for $\nu_2&gt;2$; $F_{1-\alpha}(\nu_1,\nu_2)=1/F_\alpha(\nu_2,\nu_1)$; $t_\nu^2\sim F(1,\nu)$.</p><p><b>(a) (1)</b> $F_{0.95}(5,10)=1/4.74=0.211$. <b>(b) (1)</b> mean $=16/14=1.143$.</p>`},
    {q: String.raw`Explain, using expected mean squares, why the critical region of the ANOVA F-test lies only in the right tail, and what a value of $F&lt;1$ means. (4 marks)`, m: 4, ans: String.raw`<p>$E(\text{MSE})=\sigma^2$ whether or not $H_0$ is true, while $E(\text{MST})=\sigma^2+\frac{\sum r_i\alpha_i^2}{v-1}\ge\sigma^2$. Under $H_0$ the ratio is near 1; any treatment effect increases MST, so evidence against $H_0$ shows up only as LARGE F: right tail (2). $F&lt;1$ means the between-treatment variation is even smaller than chance variation, so $H_0$ is accepted; textbooks often report MSE/MST with swapped df instead, with the same conclusion (2).</p>`}
  ],
  init: function (root) {
    var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
    function lgam(x) { var g = [76.18009172947146, -86.50532032941677, 24.01409824083091, -1.231739572450155, 0.1208650973866179e-2, -0.5395239384953e-5]; var y = x, t = x + 5.5; t -= (x + 0.5) * Math.log(t); var s = 1.000000000190015; for (var j = 0; j < 6; j++) { y += 1; s += g[j] / y; } return -t + Math.log(2.5066282746310005 * s / x); }
    function bcf(a, b, x) { var qab = a + b, qap = a + 1, qam = a - 1, c = 1, d = 1 - qab * x / qap, h, m, m2, aa, de; if (Math.abs(d) < 1e-300) d = 1e-300; d = 1 / d; h = d; for (m = 1; m <= 300; m++) { m2 = 2 * m; aa = m * (b - m) * x / ((qam + m2) * (a + m2)); d = 1 + aa * d; if (Math.abs(d) < 1e-300) d = 1e-300; c = 1 + aa / c; if (Math.abs(c) < 1e-300) c = 1e-300; d = 1 / d; h *= d * c; aa = -(a + m) * (qab + m) * x / ((a + m2) * (qap + m2)); d = 1 + aa * d; if (Math.abs(d) < 1e-300) d = 1e-300; c = 1 + aa / c; if (Math.abs(c) < 1e-300) c = 1e-300; d = 1 / d; de = d * c; h *= de; if (Math.abs(de - 1) < 1e-14) break; } return h; }
    function ibeta(a, b, x) { if (x <= 0) return 0; if (x >= 1) return 1; var bt = Math.exp(lgam(a + b) - lgam(a) - lgam(b) + a * Math.log(x) + b * Math.log(1 - x)); return x < (a + 1) / (a + b + 2) ? bt * bcf(a, b, x) / a : 1 - bt * bcf(b, a, 1 - x) / b; }
    function Fcdf(f, d1, d2) { return f <= 0 ? 0 : ibeta(d1 / 2, d2 / 2, d1 * f / (d1 * f + d2)); }
    function Fcrit(al, d1, d2) { var lo = 0, hi = 1, i, mid; while (1 - Fcdf(hi, d1, d2) > al && hi < 1e7) hi *= 2; for (i = 0; i < 100; i++) { mid = (lo + hi) / 2; if (1 - Fcdf(mid, d1, d2) > al) lo = mid; else hi = mid; } return (lo + hi) / 2; }
    function Fpdf(x, d1, d2) { if (x <= 0) return 0; return Math.exp(lgam((d1 + d2) / 2) - lgam(d1 / 2) - lgam(d2 / 2) + (d1 / 2) * Math.log(d1 / d2) + (d1 / 2 - 1) * Math.log(x) - ((d1 + d2) / 2) * Math.log(1 + d1 * x / d2)); }
    function fx(v, n) { if (!isFinite(v)) return '-'; var s = (Math.abs(v - Math.round(v)) < 1e-9) ? String(Math.round(v)) : v.toFixed(n); return s; }
    function nums(s) { var a = String(s).split(/[\s,;]+/), r = [], i, v; for (i = 0; i < a.length; i++) { if (a[i] === '') continue; v = Number(a[i]); if (!isFinite(v)) return null; r.push(v); } return r; }

    function draw(d1, d2, crit, fcal) {
      var xm = Math.max(crit * 1.8, 4), W = 500, H = 200, X0 = 40, X1 = 490, Y0 = 170, Y1 = 20, n = 80, i, x, ym = 0, pts = [], sh = [];
      for (i = 1; i <= n; i++) { x = xm * i / n; ym = Math.max(ym, Fpdf(x, d1, d2)); }
      ym = Math.min(ym, 2.5);
      function px(x) { return X0 + (X1 - X0) * x / xm; }
      function py(y) { return Y0 - (Y0 - Y1) * Math.min(y, ym) / ym; }
      for (i = 0; i <= n; i++) { x = Math.max(xm * i / n, 0.002); pts.push(px(x).toFixed(1) + ',' + py(Fpdf(x, d1, d2)).toFixed(1)); if (x >= crit) sh.push(px(x).toFixed(1) + ',' + py(Fpdf(x, d1, d2)).toFixed(1)); }
      var s = '<svg class="fig" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="F curve with critical region">';
      if (sh.length) s += '<path d="M' + px(crit).toFixed(1) + ',' + Y0 + ' L' + px(crit).toFixed(1) + ',' + py(Fpdf(crit, d1, d2)).toFixed(1) + ' L' + sh.join(' L') + ' L' + px(xm).toFixed(1) + ',' + Y0 + ' Z" class="s-red f-red"/>';
      s += '<path d="M' + pts.join(' L') + '" fill="none" class="s-blue" stroke-width="2.5"/>';
      s += '<line x1="' + X0 + '" y1="' + Y0 + '" x2="' + X1 + '" y2="' + Y0 + '" stroke="currentColor"/>';
      for (i = 0; i <= 5; i++) { x = xm * i / 5; s += '<text x="' + px(x).toFixed(0) + '" y="' + (Y0 + 15) + '" text-anchor="middle" font-size="11" fill="currentColor">' + x.toFixed(1) + '</text>'; }
      s += '<line x1="' + px(crit).toFixed(1) + '" y1="' + (Y1 + 15) + '" x2="' + px(crit).toFixed(1) + '" y2="' + Y0 + '" class="s-red" stroke-dasharray="5 3" stroke-width="2"/><text x="' + px(crit).toFixed(0) + '" y="' + (Y1 + 10) + '" text-anchor="middle" font-size="12" class="t-red">crit ' + crit.toFixed(3) + '</text>';
      if (isFinite(fcal) && fcal > 0) { var fxp = Math.min(fcal, xm); s += '<line x1="' + px(fxp).toFixed(1) + '" y1="' + (Y1 + 40) + '" x2="' + px(fxp).toFixed(1) + '" y2="' + Y0 + '" class="s-amber" stroke-width="3"/><text x="' + Math.min(px(fxp), 440).toFixed(0) + '" y="' + (Y1 + 35) + '" text-anchor="middle" font-size="12" class="t-amber">F = ' + fcal + (fcal > xm ? ' (off scale)' : '') + '</text>'; }
      s += '<text x="250" y="196" text-anchor="middle" font-size="11" class="t-mute">F(' + d1 + ', ' + d2 + '); shaded = rejection region</text></svg>';
      return s;
    }
    function run() {
      var d1 = Math.round(Number(q('d1').value)), d2 = Math.round(Number(q('d2').value)), al = Number(q('al').value), fc = q('fc').value === '' ? NaN : Number(q('fc').value), o = q('o');
      if (!(d1 >= 1 && d1 <= 200 && d2 >= 1 && d2 <= 500)) { o.textContent = 'Degrees of freedom must be whole numbers: v1 from 1 to 200, v2 from 1 to 500.'; return; }
      var c = Fcrit(al, d1, d2), h = 'Upper ' + al + ' point F(' + d1 + ', ' + d2 + ') = ' + c.toFixed(4) + '. Lower point = 1/F(' + d2 + ', ' + d1 + ') = ' + (1 / Fcrit(al, d2, d1)).toFixed(4) + '.';
      if (d2 > 2) h += ' Mean of F = ' + (d2 / (d2 - 2)).toFixed(4) + '.';
      if (isFinite(fc)) { if (fc < 0) { o.textContent = 'An F value cannot be negative.'; return; } var p = 1 - Fcdf(fc, d1, d2); h += ' For F = ' + fc + ': p-value = ' + p.toFixed(5) + (fc > c ? ' -> reject H0 at ' + al + '.' : ' -> do not reject H0 at ' + al + '.'); }
      o.textContent = h; q('pic').innerHTML = draw(d1, d2, c, fc);
    }
    q('go').addEventListener('click', run); run();
  }
});

COURSE.lessons.push({
  id: 'm5-2',
  mod: 5,
  title: 'One-way ANOVA: Completely Randomised Design (CRD)',
  min: 45,
  hy: true,
  html: String.raw`
<p class="lead">The completely randomised design (CRD) is the simplest design: treatments are given to the experimental units completely at random, and the data are analysed by one-way ANOVA. FAT F1 Q9 (November 2026) was a CRD, and the method below (C.F., TSS, SST, SSE, ANOVA table, F decision) is the core of every Module 5 answer.</p>

<h2>1. What a CRD is (from your class slides)</h2>
<div class="box def"><p class="t">Completely randomised design</p>
<p>CRD is the simplest of all designs, based only on the principles of <b>randomisation</b> and <b>replication</b>. Suppose there are $v$ treatments and the $i$-th treatment is replicated $r_i$ times ($i=1,\dots,v$). The whole experimental material is divided into $n=\sum r_i$ units and the treatments are distributed <b>completely at random</b> over the units, subject only to treatment $i$ occurring $r_i$ times. Randomisation assures that extraneous factors do not continuously favour one treatment.</p></div>
<svg class="fig" viewBox="0 0 520 230" role="img" aria-label="Completely randomised design layout: 12 plots in a field, 3 varieties A1, A2, A3 each given to 4 plots chosen completely at random, so the colours are scattered with no pattern."><text x="260" y="18" text-anchor="middle" font-size="13" class="t-acc">CRD layout: 3 varieties x 4 plots, allotted completely at random</text><rect x="60" y="35" width="90" height="45" rx="6" class="s-green f-green" stroke-width="2"/><text x="105" y="55" text-anchor="middle" font-size="13" class="t-green">A2</text><text x="105" y="71" text-anchor="middle" font-size="10" class="t-mute">plot 1</text><rect x="160" y="35" width="90" height="45" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="205" y="55" text-anchor="middle" font-size="13" class="t-blue">A1</text><text x="205" y="71" text-anchor="middle" font-size="10" class="t-mute">plot 2</text><rect x="260" y="35" width="90" height="45" rx="6" class="s-purple f-purple" stroke-width="2"/><text x="305" y="55" text-anchor="middle" font-size="13" class="t-purple">A3</text><text x="305" y="71" text-anchor="middle" font-size="10" class="t-mute">plot 3</text><rect x="360" y="35" width="90" height="45" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="405" y="55" text-anchor="middle" font-size="13" class="t-blue">A1</text><text x="405" y="71" text-anchor="middle" font-size="10" class="t-mute">plot 4</text><rect x="60" y="90" width="90" height="45" rx="6" class="s-purple f-purple" stroke-width="2"/><text x="105" y="110" text-anchor="middle" font-size="13" class="t-purple">A3</text><text x="105" y="126" text-anchor="middle" font-size="10" class="t-mute">plot 5</text><rect x="160" y="90" width="90" height="45" rx="6" class="s-green f-green" stroke-width="2"/><text x="205" y="110" text-anchor="middle" font-size="13" class="t-green">A2</text><text x="205" y="126" text-anchor="middle" font-size="10" class="t-mute">plot 6</text><rect x="260" y="90" width="90" height="45" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="305" y="110" text-anchor="middle" font-size="13" class="t-blue">A1</text><text x="305" y="126" text-anchor="middle" font-size="10" class="t-mute">plot 7</text><rect x="360" y="90" width="90" height="45" rx="6" class="s-purple f-purple" stroke-width="2"/><text x="405" y="110" text-anchor="middle" font-size="13" class="t-purple">A3</text><text x="405" y="126" text-anchor="middle" font-size="10" class="t-mute">plot 8</text><rect x="60" y="145" width="90" height="45" rx="6" class="s-green f-green" stroke-width="2"/><text x="105" y="165" text-anchor="middle" font-size="13" class="t-green">A2</text><text x="105" y="181" text-anchor="middle" font-size="10" class="t-mute">plot 9</text><rect x="160" y="145" width="90" height="45" rx="6" class="s-purple f-purple" stroke-width="2"/><text x="205" y="165" text-anchor="middle" font-size="13" class="t-purple">A3</text><text x="205" y="181" text-anchor="middle" font-size="10" class="t-mute">plot 10</text><rect x="260" y="145" width="90" height="45" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="305" y="165" text-anchor="middle" font-size="13" class="t-blue">A1</text><text x="305" y="181" text-anchor="middle" font-size="10" class="t-mute">plot 11</text><rect x="360" y="145" width="90" height="45" rx="6" class="s-green f-green" stroke-width="2"/><text x="405" y="165" text-anchor="middle" font-size="13" class="t-green">A2</text><text x="405" y="181" text-anchor="middle" font-size="10" class="t-mute">plot 12</text><text x="480" y="62" font-size="11" class="t-mute" text-anchor="middle">whole</text><text x="480" y="76" font-size="11" class="t-mute" text-anchor="middle">field is</text><text x="480" y="90" font-size="11" class="t-mute" text-anchor="middle">one</text><text x="480" y="104" font-size="11" class="t-mute" text-anchor="middle">group</text><text x="260" y="222" text-anchor="middle" font-size="11" class="t-mute">no blocks: any plot may get any variety (use lots or random numbers)</text></svg>
<div class="steps">
<div class="st"><b>How to randomise (12 plots, 3 varieties x 4).</b> Number the plots 1 to 12.</div>
<div class="st">Write A1 on 4 slips, A2 on 4, A3 on 4 (or use a random number table / a computer shuffle).</div>
<div class="st">Shuffle and draw slips one at a time: the $k$-th slip goes to plot $k$. Every arrangement of the 12 labels is equally likely.</div>
<div class="st">Result: a layout like the one above. There are no blocks, so CRD only suits material that is already <b>homogeneous</b> (lab samples, identical test machines, a uniform greenhouse).</div>
</div>
<div class="cards">
<div class="card2 green"><b>Advantages (slides)</b>Complete flexibility: the number of replications need not be equal. Analysis is possible even if some observations are missing. Maximum use of experimental units, so the error df is the largest of all designs.</div>
<div class="card2 red"><b>Disadvantage (slides)</b>The experimental error is large compared with other designs, because the heterogeneity of units is ignored (all of it goes into error). Not suitable when the material varies, e.g. a field with a fertility gradient.</div>
</div>

<h2>2. Model and hypotheses</h2>
<div class="box formula"><p class="t">Model (slides)</p>
$$y_{ij}=\mu+\alpha_i+\varepsilon_{ij},\qquad 1\le i\le v,\ 1\le j\le r_i$$
<p>$y_{ij}$ = yield from the $j$-th unit receiving the $i$-th treatment, $\mu$ = grand mean, $\alpha_i$ = effect due to the $i$-th treatment, $\varepsilon_{ij}$ = error effect, independent normally distributed with mean 0 and common variance $\sigma^2$.</p>
<p>$H_0$: the $v$ population means are equal, i.e. $\alpha_1=\alpha_2=\cdots=\alpha_v=0$. &nbsp; $H_1$: at least two population means are unequal ($\alpha_i\ne0$ for some $i$).</p></div>

<h2>3. The full computational layout</h2>
<div class="box formula"><p class="t">Formulas (slides' notation, $Q_1$ = SST, $Q_2$ = SSE)</p>
$$G=\sum_i T_i,\qquad \text{C.F.}=\frac{G^2}{n},\qquad \text{TSS}=Q=\sum_i\sum_j y_{ij}^2-\text{C.F.}$$
$$\text{SST}=Q_1=\sum_{i=1}^{v}\frac{T_i^2}{r_i}-\text{C.F.},\qquad \text{SSE}=Q_2=\text{TSS}-\text{SST}$$
<div class="tw"><table>
<tr><th class="l">Source of variation</th><th>df</th><th>SS</th><th>MS</th><th>F</th></tr>
<tr><td class="l">Treatments (between)</td><td>$v-1$</td><td>SST</td><td>$\text{MST}=\frac{\text{SST}}{v-1}$</td><td>$F=\frac{\text{MST}}{\text{MSE}}$</td></tr>
<tr><td class="l">Error (within)</td><td>$n-v$</td><td>SSE</td><td>$\text{MSE}=\frac{\text{SSE}}{n-v}$</td><td></td></tr>
<tr class="hl"><td class="l">Total</td><td>$n-1$</td><td>TSS</td><td></td><td></td></tr>
</table></div>
<p>Table value: $F_\alpha(v-1,\,n-v)$. If $F_{\text{cal}}&lt;F_\alpha$ accept $H_0$; otherwise reject.</p></div>

<p>Lay the working out as one table so that every intermediate number earns a mark:</p>
<div class="tw"><table>
<tr><th class="l">Treatment</th><th>Observations $y_{ij}$</th><th>$T_i$</th><th>$r_i$</th><th>$T_i^2/r_i$</th><th>$\sum_j y_{ij}^2$</th></tr>
<tr><td class="l">1</td><td>...</td><td>$T_1$</td><td>$r_1$</td><td>$T_1^2/r_1$</td><td>row sum of squares</td></tr>
<tr><td class="l">...</td><td>...</td><td>...</td><td>...</td><td>...</td><td>...</td></tr>
<tr class="hl"><td class="l">Total</td><td></td><td>$G$</td><td>$n$</td><td>$\sum T_i^2/r_i$</td><td>$\sum\sum y_{ij}^2$</td></tr>
</table></div>
<div class="steps">
<div class="st"><b>1. Hypotheses.</b> $H_0$: treatment effects are equal; $H_1$: not all equal. State $\alpha$.</div>
<div class="st"><b>2. Totals.</b> Row totals $T_i$, replications $r_i$, grand total $G$, $n$.</div>
<div class="st"><b>3. Correction factor.</b> C.F. $=G^2/n$ (code the data first if the numbers are large, lesson 3).</div>
<div class="st"><b>4. Raw sum of squares.</b> $\sum\sum y_{ij}^2$; TSS = raw SS - C.F.</div>
<div class="st"><b>5. SST</b> $=\sum T_i^2/r_i-\text{C.F.}$; <b>SSE</b> = TSS - SST.</div>
<div class="st"><b>6. ANOVA table.</b> df, MS = SS/df, $F$ = MST/MSE (if MSE &gt; MST, write MSE/MST and swap df).</div>
<div class="st"><b>7. Table value</b> $F_\alpha(v-1,n-v)$ and <b>decision</b>.</div>
<div class="st"><b>8. Conclusion in words</b> ("the four feeds differ significantly in mean weight gain").</div>
</div>

<div class="wex"><p class="lab">Worked example 1 (from your class slides: three varieties of wheat)</p>
<p class="q">Set up the ANOVA table for the following per-hectare yields of three varieties of wheat, each grown in 4 plots, and test whether there is a significant difference among the yields of the three varieties.</p>
<div class="tw"><table><tr><th>Plot</th><th>$A_1$</th><th>$A_2$</th><th>$A_3$</th></tr><tr><td>1</td><td>6</td><td>5</td><td>5</td></tr><tr><td>2</td><td>7</td><td>5</td><td>4</td></tr><tr><td>3</td><td>3</td><td>3</td><td>3</td></tr><tr><td>4</td><td>8</td><td>7</td><td>4</td></tr><tr class="hl"><td>Total</td><td>24</td><td>20</td><td>16</td></tr></table></div>
<p class="sol">Solution</p>
<ol><li>$H_0:\alpha_{A_1}=\alpha_{A_2}=\alpha_{A_3}$. $G=60$, $v=3$, $r_i=4$, $n=12$.</li>
<li>C.F. $=60^2/12=300$.</li>
<li>$\sum y^2$: $A_1$: $36+49+9+64=158$; $A_2$: $25+25+9+49=108$; $A_3$: $25+16+9+16=66$; total 332. TSS $=332-300=32$.</li>
<li>SST $=\frac{24^2+20^2+16^2}{4}-300=\frac{576+400+256}{4}-300=308-300=8$. SSE $=32-8=24$.</li>
<li>MST $=8/2=4$, MSE $=24/9=2.667$, $F=4/2.667=1.50$.</li>
<li>$F_{0.05}(2,9)=4.26$; $1.50&lt;4.26$: accept $H_0$.</li></ol>
<div class="tw"><table><tr><th class="l">Source</th><th>df</th><th>SS</th><th>MS</th><th>F</th></tr><tr><td class="l">Treatments</td><td>2</td><td>8</td><td>4</td><td>1.50</td></tr><tr><td class="l">Error</td><td>9</td><td>24</td><td>2.667</td><td></td></tr><tr><td class="l">Total</td><td>11</td><td>32</td><td></td><td></td></tr></table></div>
<p class="ans">Answer: F = 1.50 &lt; 4.26; the three varieties do not differ significantly in yield. (Your slides write F = 1.5003 because MSE was rounded to 2.666; the exact value is 1.5.)</p></div>

<div class="wex"><p class="lab">Worked example 2 (from your class slides: three machines)</p>
<p class="q">A company bought 3 new machines of different makes and wants to know whether one is faster than the others. Five hours' production figures, observed at random from each machine, are: $A_1$: 25, 30, 36, 38, 31; $A_2$: 31, 39, 38, 42, 35; $A_3$: 24, 30, 28, 25, 28. Use ANOVA to decide whether the machines differ in mean speed.</p>
<p class="sol">Solution</p>
<ol><li>$H_0$: the machines do not differ; $H_1$: they differ. $n=15$, $v=3$, $r_i=5$.</li>
<li>Totals: $T_1=160$, $T_2=185$, $T_3=135$, $G=480$. C.F. $=480^2/15=15360$.</li>
<li>$\sum\sum y^2=15810$ (5226 + 6915 + 3669). TSS $=Q=15810-15360=450$.</li>
<li>$\sum T_i^2/r_i=\frac{25600+34225+18225}{5}=5120+6845+3645=15610$. SST $=Q_1=15610-15360=250$.</li>
<li>SSE $=Q_2=450-250=200$.</li>
<li>MST $=250/2=125$, MSE $=200/12=16.667$, $F=125/16.667=7.50$.</li>
<li>$F_{0.05}(2,12)=3.89$; $7.50&gt;3.89$: reject $H_0$.</li></ol>
<div class="tw"><table><tr><th class="l">Source</th><th>df</th><th>SS</th><th>MS</th><th>F</th></tr><tr><td class="l">Between machines</td><td>2</td><td>250</td><td>125</td><td>7.50</td></tr><tr><td class="l">Within machines</td><td>12</td><td>200</td><td>16.667</td><td></td></tr><tr><td class="l">Total</td><td>14</td><td>450</td><td></td><td></td></tr></table></div>
<p class="ans">Answer: F = 7.50 &gt; 3.89; there is a significant difference among the three machines.</p></div>

<div class="wex"><p class="lab">Worked example 3 (from your class slides: four tropical feeds on 20 chicks)</p>
<p class="q">Four tropical feeds A, B, C, D were tried on 20 chicks, 5 per feed; all chicks were treated alike except for the feed. Weight gains: A: 55, 49, 42, 21, 52; B: 61, 112, 30, 89, 63; C: 42, 97, 81, 95, 92; D: 169, 137, 169, 85, 154. Analyse the data.</p>
<p class="sol">Solution</p>
<ol><li>$H_0:\alpha_A=\alpha_B=\alpha_C=\alpha_D$. Totals 219, 355, 407, 714; $G=1695$, $n=20$, $v=4$, $r_i=5$.</li>
<li>C.F. $=1695^2/20=143651.25$.</li>
<li>$\sum\sum y^2=181445$, so TSS $=181445-143651.25=37793.75$.</li>
<li>$\sum T_i^2/5=\frac{47961+126025+165649+509796}{5}=\frac{849431}{5}=169886.2$; SST $=169886.2-143651.25=26234.95$.</li>
<li>SSE $=37793.75-26234.95=11558.80$.</li>
<li>MST $=26234.95/3=8744.98$, MSE $=11558.80/16=722.43$, $F=12.105$.</li>
<li>$F_{0.05}(3,16)=3.24$; $12.105&gt;3.24$: reject $H_0$ (the p-value is about 0.0002).</li></ol>
<p class="ans">Answer: F = 12.11 &gt; 3.24; the four feeds differ significantly in mean weight gain (feed D gives by far the largest mean, 142.8).</p></div>
<div class="box danger"><p class="t">Slide check</p><p>In the chick-feed ANOVA table on your slide the total SS is written as 37793.95, but the working just above it (and SST + SSE = 26234.95 + 11558.8) gives <b>37793.75</b>. It is a copying slip; nothing else changes.</p></div>

<div class="wex"><p class="lab">Worked example 4 (a CS experiment: four compilers)</p>
<p class="q">The same program was compiled 4 times on each of four compilers on identical machines, in random order. Compile times (s): C1: 12, 14, 13, 15; C2: 16, 18, 17, 17; C3: 11, 12, 13, 12; C4: 15, 14, 16, 17. Do the compilers differ at the 5% level?</p>
<p class="sol">Solution</p>
<ol><li>Totals 54, 68, 48, 62; $G=232$, $n=16$. C.F. $=232^2/16=3364$.</li>
<li>$\sum y^2=3436$; TSS $=72$.</li>
<li>SST $=\frac{54^2+68^2+48^2+62^2}{4}-3364=\frac{2916+4624+2304+3844}{4}-3364=3422-3364=58$. SSE $=72-58=14$.</li>
<li>MST $=58/3=19.333$, MSE $=14/12=1.1667$, $F=16.57$.</li>
<li>$F_{0.05}(3,12)=3.49$; reject $H_0$.</li></ol>
<p class="ans">Answer: F = 16.57 &gt; 3.49; the compilers differ significantly in mean compile time.</p></div>
<svg class="fig" viewBox="0 0 520 250" role="img" aria-label="Bar chart of mean compile times: C1 13.5, C2 17, C3 12, C4 15.5 seconds, with the grand mean 14.5 drawn as a dashed line. Between-treatment SS measures how far the bars stand from the dashed line."><text x="260" y="18" text-anchor="middle" font-size="13" class="t-acc">Treatment means vs grand mean (compiler example)</text><line x1="60" y1="200" x2="480" y2="200" stroke="currentColor"/><line x1="60" y1="40" x2="60" y2="200" stroke="currentColor"/><line x1="55" y1="200" x2="60" y2="200" stroke="currentColor"/><text x="50" y="204" text-anchor="end" font-size="11" fill="currentColor">10</text><line x1="55" y1="160" x2="60" y2="160" stroke="currentColor"/><text x="50" y="164" text-anchor="end" font-size="11" fill="currentColor">12</text><line x1="55" y1="120" x2="60" y2="120" stroke="currentColor"/><text x="50" y="124" text-anchor="end" font-size="11" fill="currentColor">14</text><line x1="55" y1="80" x2="60" y2="80" stroke="currentColor"/><text x="50" y="84" text-anchor="end" font-size="11" fill="currentColor">16</text><line x1="55" y1="40" x2="60" y2="40" stroke="currentColor"/><text x="50" y="44" text-anchor="end" font-size="11" fill="currentColor">18</text><rect x="90" y="130" width="60" height="70" class="s-blue f-blue" stroke-width="2"/><text x="120" y="124" text-anchor="middle" font-size="12" class="t-blue">13.5</text><text x="120" y="218" text-anchor="middle" font-size="12" fill="currentColor">C1</text><rect x="190" y="60" width="60" height="140" class="s-red f-red" stroke-width="2"/><text x="220" y="54" text-anchor="middle" font-size="12" class="t-red">17.0</text><text x="220" y="218" text-anchor="middle" font-size="12" fill="currentColor">C2</text><rect x="290" y="160" width="60" height="40" class="s-green f-green" stroke-width="2"/><text x="320" y="154" text-anchor="middle" font-size="12" class="t-green">12.0</text><text x="320" y="218" text-anchor="middle" font-size="12" fill="currentColor">C3</text><rect x="390" y="90" width="60" height="110" class="s-amber f-amber" stroke-width="2"/><text x="420" y="84" text-anchor="middle" font-size="12" class="t-amber">15.5</text><text x="420" y="218" text-anchor="middle" font-size="12" fill="currentColor">C4</text><line x1="60" y1="110" x2="480" y2="110" class="s-purple" stroke-width="2" stroke-dasharray="6 4"/><text x="64" y="104" font-size="12" class="t-purple">grand mean 14.5</text><text x="260" y="242" text-anchor="middle" font-size="11" class="t-mute">SST = 4[(-1)^2 + 2.5^2 + (-2.5)^2 + 1^2] = 4(14.5) = 58</text></svg>

<h3>After a significant F: which treatments differ?</h3>
<div class="box note"><p class="t">Beyond the syllabus: critical difference (least significant difference)</p>
<p>Two treatment means (equal $r$) differ significantly if $|\bar y_i-\bar y_k|&gt;\text{CD}=t_{\alpha/2,\,n-v}\sqrt{2\,\text{MSE}/r}$. For the compilers: $t_{0.025,12}=2.179$, CD $=2.179\sqrt{2(1.1667)/4}=1.66$. Means 13.5, 17, 12, 15.5: C2 vs C1 (3.5), C2 vs C3 (5), C4 vs C1 (2), C4 vs C3 (3.5) differ; C2 vs C4 (1.5) and C1 vs C3 (1.5) do not. For the slide machines, CD $=2.179\sqrt{2(16.667)/5}=5.63$: only $A_2$ vs $A_3$ (37 vs 27) differs.</p></div>

<div class="tool"><p class="tt">ANOVA calculator <span>CRD: one line per treatment (lines may have different lengths); RBD / LSD also work</span></p>
<div class="row"><label>Design <select data-x="ad"><option value="crd">CRD (one-way)</option><option value="rbd">RBD (rows = treatments, columns = blocks)</option><option value="lsd">LSD (cells like A12)</option></select></label><label>$\alpha$ <select data-x="aa"><option value="0.05">5%</option><option value="0.01">1%</option></select></label><label>Code: subtract <input data-x="ac" type="number" value="0" step="any"></label></div>
<textarea data-x="at" rows="5">25 30 36 38 31
31 39 38 42 35
24 30 28 25 28</textarea>
<div class="row"><button class="btn p" data-x="ago">Analyse</button><button class="btn" data-x="ex1">Wheat (slides)</button><button class="btn" data-x="ex2">Chick feeds (slides)</button><button class="btn" data-x="ex3">FAT Q9</button></div>
<div class="out" data-x="aout">Each line is one treatment. Press Analyse.</div></div>

<div class="tool"><p class="tt">CRD practice generator <span>new random data each time; type your answers and check</span></p>
<div class="row"><button class="btn p" data-x="pn">New problem</button></div>
<div class="out" data-x="pq">Press New problem.</div>
<div class="row"><label>C.F. <input data-x="p1" type="number" step="any"></label><label>SST <input data-x="p2" type="number" step="any"></label><label>SSE <input data-x="p3" type="number" step="any"></label><label>F <input data-x="p4" type="number" step="any"></label><button class="btn" data-x="pc">Check</button><button class="btn" data-x="ps">Show solution</button></div>
<div class="out" data-x="po"></div></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Dividing $T_i^2$ by $n$ (all observations) instead of $r_i$ (observations in that treatment).</li>
<li>Squaring the grand total but forgetting to divide by $n$, or subtracting C.F. twice from SSE.</li>
<li>Error df written as $n-1$ or $v(r-1)$ for unequal groups. It is always $n-v$.</li>
<li>Reporting "F = 7.5, so reject" without the table value and its df. The comparison $F_{\text{cal}}$ vs $F_\alpha(v-1,n-v)$ carries a mark.</li>
<li>Notation clash: some books call the treatment SS "SSTr" and use SST for the TOTAL. Your slides use SST = treatments, TSS = total. Define your symbols in the answer.</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Principles used by CRD</div><div class="bk">randomisation and replication only (no local control)</div></div>
<div class="flip"><div class="fr">When is CRD suitable?</div><div class="bk">homogeneous material: lab samples, identical machines, uniform greenhouse</div></div>
<div class="flip"><div class="fr">CRD advantages</div><div class="bk">flexible replication, works with missing data, maximum error df</div></div>
<div class="flip"><div class="fr">CRD disadvantage</div><div class="bk">large experimental error: unit heterogeneity is ignored</div></div>
<div class="flip"><div class="fr">SST in CRD</div><div class="bk">$\sum T_i^2/r_i-G^2/n$</div></div>
<div class="flip"><div class="fr">df: treatments, error, total</div><div class="bk">$v-1$, $n-v$, $n-1$</div></div>
<div class="flip"><div class="fr">Machines (slides): F</div><div class="bk">7.50 vs $F_{0.05}(2,12)=3.89$, reject</div></div>
<div class="flip"><div class="fr">Wheat (slides): F</div><div class="bk">1.50 vs $F_{0.05}(2,9)=4.26$, accept</div></div>
<div class="flip"><div class="fr">Chick feeds (slides): F</div><div class="bk">12.105 vs $F_{0.05}(3,16)=3.24$, reject</div></div>
</div>
`,
  quiz: [
    {q: String.raw`CRD is based on which principles?`, o: [String.raw`Randomisation, replication and local control`, String.raw`Randomisation and replication only`, String.raw`Local control only`, String.raw`Replication and local control`], a: 1, w: String.raw`CRD has no blocks, so no local control. RBD and LSD add it.`},
    {q: String.raw`A CRD has 4 treatments replicated 5, 6, 4 and 5 times. The error df is`, o: [String.raw`16`, String.raw`19`, String.raw`3`, String.raw`15`], a: 0, w: String.raw`$n=20$, $v=4$: $n-v=16$.`},
    {q: String.raw`Which is listed on your slides as a disadvantage of CRD?`, o: [String.raw`It cannot handle missing values`, String.raw`It needs equal replication`, String.raw`Experimental error is large because unit homogeneity is ignored`, String.raw`It uses too few experimental units`], a: 2, w: String.raw`All heterogeneity among units goes into error. The other options are actually advantages of CRD, stated the wrong way round.`},
    {q: String.raw`Treatment totals 24, 20, 16 with 4 plots each and C.F. = 300. SST is`, o: [String.raw`8`, String.raw`32`, String.raw`308`, String.raw`24`], a: 0, w: String.raw`$(576+400+256)/4-300=308-300=8$.`},
    {q: String.raw`If $\sum\sum y^2=15810$, $G=480$, $n=15$, then TSS is`, o: [String.raw`15360`, String.raw`450`, String.raw`250`, String.raw`200`], a: 1, w: String.raw`C.F. $=480^2/15=15360$; $15810-15360=450$.`},
    {q: String.raw`In the machines example, SST = 250 and SSE = 200 with 3 machines, 15 observations. F is`, o: [String.raw`1.25`, String.raw`7.50`, String.raw`15.0`, String.raw`3.89`], a: 1, w: String.raw`MST = 125, MSE = 200/12 = 16.67, F = 7.5. 3.89 is the table value.`},
    {q: String.raw`For 4 treatments and 16 units (equal replication), the 5% table value used is`, o: [String.raw`$F_{0.05}(3,12)=3.49$`, String.raw`$F_{0.05}(4,16)=3.01$`, String.raw`$F_{0.05}(3,15)=3.29$`, String.raw`$F_{0.05}(12,3)=8.74$`], a: 0, w: String.raw`df = $(v-1,n-v)=(3,12)$.`},
    {q: String.raw`Spot the error: "SST $=\sum T_i^2/n-\text{C.F.}$"`, o: [String.raw`No error`, String.raw`Should divide each $T_i^2$ by $r_i$`, String.raw`Should add C.F.`, String.raw`Should use $\sum y^2$`], a: 1, w: String.raw`Each treatment total is divided by the number of observations that make it up.`},
    {q: String.raw`Which of these must hold exactly in any correct CRD ANOVA table?`, o: [String.raw`MST + MSE = total MS`, String.raw`SST + SSE = TSS and the df add up`, String.raw`F &gt; 1`, String.raw`MSE &lt; MST`], a: 1, w: String.raw`Sums of squares and df are additive; mean squares are not.`},
    {q: String.raw`In the slides' notation $Q_1$ and $Q_2$ stand for`, o: [String.raw`TSS and SST`, String.raw`SST and SSE`, String.raw`SSE and TSS`, String.raw`C.F. and TSS`], a: 1, w: String.raw`$Q_1=$ SST (between), $Q_2=$ SSE (within), $Q=Q_1+Q_2=$ TSS.`},
    {q: String.raw`Feeds A-D on 20 chicks give F = 12.105 with (3, 16) df. Conclusion at 5% ($F_{0.05}=3.24$):`, o: [String.raw`accept $H_0$`, String.raw`reject $H_0$: feeds differ`, String.raw`inconclusive`, String.raw`reject only at 1%`], a: 1, w: String.raw`12.105 &gt; 3.24 (it also exceeds the 1% value 5.29).`},
    {q: String.raw`A CRD is most appropriate for`, o: [String.raw`a field with a fertility gradient from north to south`, String.raw`identical servers in one air-conditioned rack`, String.raw`patients of very different ages`, String.raw`plots spread over three villages`], a: 1, w: String.raw`CRD assumes homogeneous units; heterogeneous material calls for blocking.`},
    {q: String.raw`If TSS = 40 and SST = 6 in a CRD with 10 units and 3 treatments, MSE is`, o: [String.raw`4.857`, String.raw`3.4`, String.raw`3.0`, String.raw`34`], a: 0, w: String.raw`SSE = 34 on 7 df: 34/7 = 4.857. (FAT F1 Q9.)`},
    {q: String.raw`With 2 treatments, one-way ANOVA is equivalent to`, o: [String.raw`the paired t-test`, String.raw`the pooled two-sample t-test, with $F=t^2$`, String.raw`the chi-square test`, String.raw`the z-test for proportions`], a: 1, w: String.raw`For two groups MST/MSE equals the square of the pooled t statistic.`}
  ],
  exam: [
    {q: String.raw`Explain the completely randomised design: its layout, how randomisation is done, its advantages and disadvantages, and write its ANOVA table with df and expressions for the sums of squares. (10 marks)`, m: 10, ans: String.raw`<p><b>Definition and layout (2).</b> $v$ treatments, treatment $i$ replicated $r_i$ times, $n=\sum r_i$ units; treatments allotted to units completely at random (lots or random numbers), subject only to the $r_i$. Based on randomisation and replication.</p><p><b>Advantages (2).</b> Complete flexibility (unequal $r_i$), analysis possible with missing observations, maximum use of units so maximum error df, simple analysis.</p><p><b>Disadvantage (1).</b> Large experimental error when units are heterogeneous, since heterogeneity is ignored; suitable only for homogeneous material.</p><p><b>Model (1).</b> $y_{ij}=\mu+\alpha_i+\varepsilon_{ij}$, $\varepsilon_{ij}\sim N(0,\sigma^2)$ independent.</p><p><b>ANOVA (4).</b> C.F. $=G^2/n$; TSS $=\sum\sum y_{ij}^2-$ C.F.; SST $=\sum T_i^2/r_i-$ C.F.; SSE = TSS - SST.</p><div class="tw"><table><tr><th class="l">Source</th><th>df</th><th>SS</th><th>MS</th><th>F</th></tr><tr><td class="l">Treatments</td><td>$v-1$</td><td>SST</td><td>SST/$(v-1)$</td><td>MST/MSE</td></tr><tr><td class="l">Error</td><td>$n-v$</td><td>SSE</td><td>SSE/$(n-v)$</td><td></td></tr><tr><td class="l">Total</td><td>$n-1$</td><td>TSS</td><td></td><td></td></tr></table></div><p>Reject $H_0$ if $F&gt;F_\alpha(v-1,n-v)$.</p>`},
    {q: String.raw`A manufacturing company purchased three new machines of different makes and wishes to determine whether one of them is faster than the others. Five hours' production figures observed at random: $A_1$: 25, 30, 36, 38, 31; $A_2$: 31, 39, 38, 42, 35; $A_3$: 24, 30, 28, 25, 28. Carry out the analysis of variance at 5%. (10 marks) [from your class slides]`, m: 10, ans: String.raw`<ol><li>$H_0$: machines do not differ; $H_1$: they differ. (1)</li><li>$T_i$: 160, 185, 135; $G=480$; $n=15$; C.F. $=15360$. (2)</li><li>$\sum\sum y^2=15810$; TSS $=450$. (1)</li><li>SST $=\frac{160^2+185^2+135^2}{5}-15360=15610-15360=250$; SSE $=200$. (2)</li><li>Table: Between 2 df, SS 250, MS 125; Within 12 df, SS 200, MS 16.667; Total 14, 450. $F=7.50$. (2)</li><li>$F_{0.05}(2,12)=3.89&lt;7.50$: reject $H_0$; the machines differ significantly in mean output. (2)</li></ol>`},
    {q: String.raw`A set of data involving four tropical feeds A, B, C, D tried on 20 chicks is given below. All chicks were treated alike except for the feeding treatment; each feed was given to 5 chicks. Analyse the data. A: 55, 49, 42, 21, 52; B: 61, 112, 30, 89, 63; C: 42, 97, 81, 95, 92; D: 169, 137, 169, 85, 154. (10 marks) [from your class slides]`, m: 10, ans: String.raw`<ol><li>$H_0:\alpha_A=\alpha_B=\alpha_C=\alpha_D$; $H_1$: not all equal.</li><li>$T_i$ = 219, 355, 407, 714; $G=1695$; $n=20$; C.F. $=143651.25$.</li><li>$\sum\sum y^2=181445$; TSS $=37793.75$.</li><li>SST $=\frac{219^2+355^2+407^2+714^2}{5}-$ C.F. $=169886.2-143651.25=26234.95$.</li><li>SSE $=11558.80$.</li><li>MST $=8744.98$ (3 df), MSE $=722.43$ (16 df), $F=12.105$.</li><li>$F_{0.05}(3,16)=3.24$: reject $H_0$. The feeds differ significantly; feed D gives the largest mean gain (142.8).</li></ol><p><i>Marking: 1 + 2 + 2 + 2 + 1 + 2.</i></p>`},
    {q: String.raw`Set up the ANOVA table for the per-hectare yields of three varieties of wheat, each grown on 4 plots: $A_1$: 6, 7, 3, 8; $A_2$: 5, 5, 3, 7; $A_3$: 5, 4, 3, 4. Test at 5% whether the varieties differ. (6 marks) [from your class slides]`, m: 6, ans: String.raw`<p>$G=60$, C.F. $=300$, $\sum y^2=332$, TSS $=32$; SST $=\frac{24^2+20^2+16^2}{4}-300=8$; SSE $=24$. MST $=4$ (2 df), MSE $=2.667$ (9 df), $F=1.50$. $F_{0.05}(2,9)=4.26$: accept $H_0$; no significant difference between the varieties.</p>`},
    {q: String.raw`Three teaching methods were tried on 15 comparable students placed at random, 5 per method. Scores: Method I: 70, 74, 68, 72, 76; Method II: 80, 78, 84, 82, 76; Method III: 65, 70, 68, 72, 75. Test at 5% whether the methods differ. (10 marks) [CAT/FAT-style]`, m: 10, ans: String.raw`<ol><li>$H_0$: the three methods have equal mean score.</li><li>Totals 360, 400, 350; $G=1110$; $n=15$; C.F. $=1110^2/15=82140$.</li><li>$\sum y^2=82558$; TSS $=418$.</li><li>SST $=\frac{360^2+400^2+350^2}{5}-82140=82420-82140=280$; SSE $=138$.</li><li>MST $=140$, MSE $=138/12=11.5$, $F=12.17$.</li><li>$F_{0.05}(2,12)=3.89$: reject $H_0$. The methods differ; Method II (mean 80) is best.</li></ol>`},
    {q: String.raw`Four compilers were each used 4 times on identical machines in random order. Compile times (s): C1: 12, 14, 13, 15; C2: 16, 18, 17, 17; C3: 11, 12, 13, 12; C4: 15, 14, 16, 17. (a) Test at 5% whether the compilers differ. (b) Using the critical difference $t_{0.025,12}\sqrt{2\,\text{MSE}/r}$, say which pairs differ. (10 marks)`, m: 10, ans: String.raw`<p><b>(a) (6)</b> $G=232$, C.F. $=3364$, $\sum y^2=3436$, TSS $=72$; SST $=3422-3364=58$; SSE $=14$. MST $=19.333$ (3 df), MSE $=1.1667$ (12 df), $F=16.57&gt;F_{0.05}(3,12)=3.49$: the compilers differ.</p><p><b>(b) (4)</b> CD $=2.179\sqrt{2(1.1667)/4}=1.66$. Means: C1 13.5, C2 17, C3 12, C4 15.5. Significant: C2-C1 (3.5), C2-C3 (5.0), C4-C1 (2.0), C4-C3 (3.5). Not significant: C2-C4 (1.5), C1-C3 (1.5). C3 and C1 are the fastest group.</p>`},
    {q: String.raw`Distinguish between "between-treatment" and "within-treatment" variation. In a CRD, the MSE was 16.667 on 12 df and the MST was 125 on 2 df. Compute F, give the 5% and 1% table values and conclude. (4 marks)`, m: 4, ans: String.raw`<p>Between: variation of treatment means about the grand mean (chance + treatment effects). Within: variation of observations about their own treatment mean (chance only). (2)</p><p>$F=125/16.667=7.50$ with (2, 12) df; $F_{0.05}=3.89$, $F_{0.01}=6.93$. $7.50$ exceeds both, so the treatments differ even at the 1% level. (2)</p>`}
  ],
  init: function (root) {
    var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
    function lgam(x) { var g = [76.18009172947146, -86.50532032941677, 24.01409824083091, -1.231739572450155, 0.1208650973866179e-2, -0.5395239384953e-5]; var y = x, t = x + 5.5; t -= (x + 0.5) * Math.log(t); var s = 1.000000000190015; for (var j = 0; j < 6; j++) { y += 1; s += g[j] / y; } return -t + Math.log(2.5066282746310005 * s / x); }
    function bcf(a, b, x) { var qab = a + b, qap = a + 1, qam = a - 1, c = 1, d = 1 - qab * x / qap, h, m, m2, aa, de; if (Math.abs(d) < 1e-300) d = 1e-300; d = 1 / d; h = d; for (m = 1; m <= 300; m++) { m2 = 2 * m; aa = m * (b - m) * x / ((qam + m2) * (a + m2)); d = 1 + aa * d; if (Math.abs(d) < 1e-300) d = 1e-300; c = 1 + aa / c; if (Math.abs(c) < 1e-300) c = 1e-300; d = 1 / d; h *= d * c; aa = -(a + m) * (qab + m) * x / ((a + m2) * (qap + m2)); d = 1 + aa * d; if (Math.abs(d) < 1e-300) d = 1e-300; c = 1 + aa / c; if (Math.abs(c) < 1e-300) c = 1e-300; d = 1 / d; de = d * c; h *= de; if (Math.abs(de - 1) < 1e-14) break; } return h; }
    function ibeta(a, b, x) { if (x <= 0) return 0; if (x >= 1) return 1; var bt = Math.exp(lgam(a + b) - lgam(a) - lgam(b) + a * Math.log(x) + b * Math.log(1 - x)); return x < (a + 1) / (a + b + 2) ? bt * bcf(a, b, x) / a : 1 - bt * bcf(b, a, 1 - x) / b; }
    function Fcdf(f, d1, d2) { return f <= 0 ? 0 : ibeta(d1 / 2, d2 / 2, d1 * f / (d1 * f + d2)); }
    function Fcrit(al, d1, d2) { var lo = 0, hi = 1, i, mid; while (1 - Fcdf(hi, d1, d2) > al && hi < 1e7) hi *= 2; for (i = 0; i < 100; i++) { mid = (lo + hi) / 2; if (1 - Fcdf(mid, d1, d2) > al) lo = mid; else hi = mid; } return (lo + hi) / 2; }
    function Fpdf(x, d1, d2) { if (x <= 0) return 0; return Math.exp(lgam((d1 + d2) / 2) - lgam(d1 / 2) - lgam(d2 / 2) + (d1 / 2) * Math.log(d1 / d2) + (d1 / 2 - 1) * Math.log(x) - ((d1 + d2) / 2) * Math.log(1 + d1 * x / d2)); }
    function fx(v, n) { if (!isFinite(v)) return '-'; var s = (Math.abs(v - Math.round(v)) < 1e-9) ? String(Math.round(v)) : v.toFixed(n); return s; }
    function nums(s) { var a = String(s).split(/[\s,;]+/), r = [], i, v; for (i = 0; i < a.length; i++) { if (a[i] === '') continue; v = Number(a[i]); if (!isFinite(v)) return null; r.push(v); } return r; }

    function anovaRun(design, text, alpha, shift) {
      var lines = String(text).split(/\n/).map(function (s) { return s.trim(); }).filter(function (s) { return s.length > 0; });
      var rows = [], i, j, k, letters = [];
      if (!lines.length) return '<p>Type some data first.</p>';
      for (i = 0; i < lines.length; i++) {
        if (design === 'lsd') {
          var cells = lines[i].split(/[\s,;]+/).filter(function (s) { return s.length > 0; }), lr = [], vr = [];
          for (j = 0; j < cells.length; j++) { var mm = /^([A-Za-z])\s*:?\s*(-?[0-9.]+)$/.exec(cells[j]); if (!mm) return '<p>LSD cells must look like A12 or B:7 (letter then number). Problem in line ' + (i + 1) + '.</p>'; lr.push(mm[1].toUpperCase()); vr.push(Number(mm[2]) - shift); }
          letters.push(lr); rows.push(vr);
        } else { var r = nums(lines[i]); if (!r || !r.length) return '<p>Line ' + (i + 1) + ' has something that is not a number.</p>'; rows.push(r.map(function (v) { return v - shift; })); }
      }
      var all = [], G = 0, raw = 0;
      rows.forEach(function (r) { r.forEach(function (v) { all.push(v); G += v; raw += v * v; }); });
      var N = all.length, CF = G * G / N, TSS = raw - CF, src = [], h = '', dfe, SSE;
      function tot(a) { var s = 0; a.forEach(function (v) { s += v; }); return s; }
      if (design === 'crd') {
        if (rows.length < 2) return '<p>Need at least 2 treatments (lines).</p>';
        var SST = 0; rows.forEach(function (r) { SST += tot(r) * tot(r) / r.length; }); SST -= CF;
        dfe = N - rows.length; if (dfe < 1) return '<p>Need more observations than treatments.</p>';
        SSE = TSS - SST; src.push(['Treatments', SST, rows.length - 1]);
        h += '<p>Treatment totals $T_i$: ' + rows.map(function (r) { return fx(tot(r), 2) + ' (r=' + r.length + ')'; }).join(', ') + '</p>';
      } else {
        var a = rows.length, b = rows[0].length;
        for (i = 0; i < a; i++) if (rows[i].length !== b) return '<p>Every line must have the same number of values (' + b + ').</p>';
        if (a < 2 || b < 2) return '<p>Need at least a 2 x 2 table.</p>';
        var Ri = rows.map(tot), Cj = [];
        for (j = 0; j < b; j++) { var s = 0; for (i = 0; i < a; i++) s += rows[i][j]; Cj.push(s); }
        var SSR = 0, SSC = 0; Ri.forEach(function (v) { SSR += v * v / b; }); Cj.forEach(function (v) { SSC += v * v / a; }); SSR -= CF; SSC -= CF;
        if (design === 'rbd') {
          dfe = (a - 1) * (b - 1); SSE = TSS - SSR - SSC;
          src.push(['Treatments (rows)', SSR, a - 1]); src.push(['Blocks (columns)', SSC, b - 1]);
          h += '<p>Row (treatment) totals: ' + Ri.map(function (v) { return fx(v, 2); }).join(', ') + '. Column (block) totals: ' + Cj.map(function (v) { return fx(v, 2); }).join(', ') + '</p>';
        } else {
          if (a !== b) return '<p>A Latin square needs m lines of m cells.</p>';
          if (a < 3) return '<p>Use at least a 3 x 3 square (a 2 x 2 square leaves 0 error df).</p>';
          var Tk = {}, keys;
          for (i = 0; i < a; i++) for (j = 0; j < a; j++) { Tk[letters[i][j]] = (Tk[letters[i][j]] || 0) + rows[i][j]; }
          keys = Object.keys(Tk).sort();
          if (keys.length !== a) return '<p>Found ' + keys.length + ' different letters; a ' + a + ' x ' + a + ' square needs exactly ' + a + '.</p>';
          for (k = 0; k < keys.length; k++) { var cr = 0, cc = 0; for (i = 0; i < a; i++) for (j = 0; j < a; j++) { if (letters[i][j] === keys[k]) cr++; } if (cr !== a) return '<p>Letter ' + keys[k] + ' appears ' + cr + ' times; each must appear once per row and column.</p>'; }
          for (i = 0; i < a; i++) { var seenR = {}, seenC = {}; for (j = 0; j < a; j++) { if (seenR[letters[i][j]]) return '<p>Row ' + (i + 1) + ' repeats a letter, so this is not a Latin square.</p>'; seenR[letters[i][j]] = 1; if (seenC[letters[j][i]]) return '<p>Column ' + (i + 1) + ' repeats a letter, so this is not a Latin square.</p>'; seenC[letters[j][i]] = 1; } }
          var SSK = 0; keys.forEach(function (q) { SSK += Tk[q] * Tk[q] / a; }); SSK -= CF;
          dfe = (a - 1) * (a - 2); SSE = TSS - SSR - SSC - SSK;
          src.push(['Rows', SSR, a - 1]); src.push(['Columns', SSC, a - 1]); src.push(['Treatments (letters)', SSK, a - 1]);
          h += '<p>Row totals: ' + Ri.map(function (v) { return fx(v, 2); }).join(', ') + '. Column totals: ' + Cj.map(function (v) { return fx(v, 2); }).join(', ') + '. Letter totals: ' + keys.map(function (q) { return q + ' ' + fx(Tk[q], 2); }).join(', ') + '</p>';
        }
      }
      if (Math.abs(SSE) < 1e-9) SSE = 0;
      var MSE = SSE / dfe;
      h = (shift ? '<p>Coded data: ' + shift + ' subtracted from every value (no SS changes).</p>' : '') + h;
      h += '<p>$G=' + fx(G, 2) + '$, $N=' + N + '$, $CF=G^2/N=' + fx(CF, 4) + '$, $\\sum x^2=' + fx(raw, 4) + '$, $TSS=' + fx(TSS, 4) + '$</p>';
      h += '<div class="tw"><table><tr><th class="l">Source</th><th>SS</th><th>df</th><th>MS</th><th>F</th><th>F crit (' + (alpha * 100) + '%)</th><th>Decision</th></tr>';
      src.forEach(function (s) {
        var ms = s[1] / s[2], F = MSE > 0 ? ms / MSE : Infinity, d1 = s[2], d2 = dfe, txt, crit, cls;
        if (MSE <= 0) { h += '<tr><td class="l">' + s[0] + '</td><td>' + fx(s[1], 4) + '</td><td>' + d1 + '</td><td>' + fx(ms, 4) + '</td><td>-</td><td>-</td><td>error SS is 0</td></tr>'; return; }
        if (F >= 1) { crit = Fcrit(alpha, d1, d2); txt = 'F(' + d1 + ',' + d2 + ')'; }
        else { crit = Fcrit(alpha, d2, d1); txt = 'MSE/MS = ' + fx(1 / F, 3) + ' vs F(' + d2 + ',' + d1 + ')'; }
        var sig = F >= 1 && F > crit; cls = sig ? 'g' : 'r';
        h += '<tr><td class="l">' + s[0] + '</td><td>' + fx(s[1], 4) + '</td><td>' + d1 + '</td><td>' + fx(ms, 4) + '</td><td>' + fx(F, 4) + '</td><td>' + fx(crit, 3) + ' <small>' + txt + '</small></td><td class="' + cls + '">' + (sig ? 'significant: reject H0' : 'not significant') + '</td></tr>';
      });
      h += '<tr><td class="l">Error</td><td>' + fx(SSE, 4) + '</td><td>' + dfe + '</td><td>' + fx(MSE, 4) + '</td><td></td><td></td><td></td></tr>';
      h += '<tr><td class="l">Total</td><td>' + fx(TSS, 4) + '</td><td>' + (N - 1) + '</td><td></td><td></td><td></td><td></td></tr></table></div>';
      src.forEach(function (s) { if (MSE > 0) { var F = s[1] / s[2] / MSE; if (F >= 1) h += '<p>' + s[0] + ': p-value = ' + (1 - Fcdf(F, s[2], dfe)).toFixed(4) + '</p>'; } });
      return h;
    }

    function go() { var o = q('aout'); o.innerHTML = anovaRun(q('ad').value, q('at').value, Number(q('aa').value), Number(q('ac').value) || 0); if (window.renderMath) window.renderMath(o); }
    q('ago').addEventListener('click', go);
    q('ex1').addEventListener('click', function () { q('ad').value = 'crd'; q('ac').value = 0; q('at').value = '6 7 3 8\n5 5 3 7\n5 4 3 4'; go(); });
    q('ex2').addEventListener('click', function () { q('ad').value = 'crd'; q('ac').value = 0; q('at').value = '55 49 42 21 52\n61 112 30 89 63\n42 97 81 95 92\n169 137 169 85 154'; go(); });
    q('ex3').addEventListener('click', function () { q('ad').value = 'crd'; q('ac').value = 0; q('at').value = '5 7 3 1\n4 4 7\n3 5 1'; go(); });
    var P = null;
    function newP() {
      var v = 3 + Math.floor(Math.random() * 2), r = 4, g = [], i, j, base;
      for (i = 0; i < v; i++) { base = 4 + Math.floor(Math.random() * 6); g.push([]); for (j = 0; j < r; j++) g[i].push(base + Math.floor(Math.random() * 5)); }
      var G = 0, raw = 0, n = v * r, sT = 0; g.forEach(function (a) { var t = 0; a.forEach(function (x) { t += x; raw += x * x; }); G += t; sT += t * t / r; });
      var CF = G * G / n, TSS = raw - CF, SST = sT - CF, SSE = TSS - SST, F = (SST / (v - 1)) / (SSE / (n - v));
      P = { g: g, v: v, r: r, n: n, G: G, raw: raw, CF: CF, TSS: TSS, SST: SST, SSE: SSE, F: F, crit: Fcrit(0.05, v - 1, n - v) };
      q('pq').innerHTML = 'Treatments (one line each, ' + r + ' units):<br>' + g.map(function (a, k) { return String.fromCharCode(65 + k) + ': ' + a.join(', '); }).join('<br>') + '<br>Find C.F., SST, SSE and F (2 decimals are enough).';
      ['p1', 'p2', 'p3', 'p4'].forEach(function (k) { q(k).value = ''; }); q('po').textContent = '';
    }
    function near(a, b) { return isFinite(a) && Math.abs(a - b) <= 0.01 * Math.max(1, Math.abs(b)) + 0.005; }
    q('pn').addEventListener('click', newP);
    q('pc').addEventListener('click', function () {
      if (!P) { q('po').textContent = 'Press New problem first.'; return; }
      var names = ['C.F.', 'SST', 'SSE', 'F'], vals = [P.CF, P.SST, P.SSE, P.F], ks = ['p1', 'p2', 'p3', 'p4'], msg = [];
      for (var i = 0; i < 4; i++) { var u = q(ks[i]).value === '' ? NaN : Number(q(ks[i]).value); msg.push(names[i] + (near(u, vals[i]) ? ': correct' : ': not yet')); }
      q('po').textContent = msg.join(' | ');
    });
    q('ps').addEventListener('click', function () {
      if (!P) { q('po').textContent = 'Press New problem first.'; return; }
      q('po').textContent = 'G = ' + P.G + ', n = ' + P.n + ', C.F. = ' + P.CF.toFixed(4) + '; sum of squares = ' + P.raw + ', TSS = ' + P.TSS.toFixed(4) + '; SST = ' + P.SST.toFixed(4) + '; SSE = ' + P.SSE.toFixed(4) + '; MST = ' + (P.SST / (P.v - 1)).toFixed(4) + ', MSE = ' + (P.SSE / (P.n - P.v)).toFixed(4) + '; F = ' + P.F.toFixed(4) + ' vs F0.05(' + (P.v - 1) + ', ' + (P.n - P.v) + ') = ' + P.crit.toFixed(3) + ' -> ' + (P.F > P.crit ? 'reject H0' : 'accept H0') + '.';
    });
    go();
  }
});

COURSE.lessons.push({
  id: 'm5-3',
  mod: 5,
  title: 'CRD with unequal replication, and coding (shift of origin and scale)',
  min: 40,
  hy: true,
  html: String.raw`
<p class="lead">Real CRD questions rarely give a tidy rectangle of numbers. FAT F1 Q9 listed 10 plots in field order with 4, 3 and 3 replicates; the tutorial worksheet and the lamp-life exercise use numbers in the 70s-90s and 1500s-1800s. This lesson shows how to regroup unequal data, and how coding (shift of origin, change of scale) turns ugly numbers into small integers without changing F.</p>

<h2>1. Unequal replication: nothing new, just be careful</h2>
<div class="box formula"><p class="t">Unequal $r_i$</p>
$$\text{SST}=\frac{T_1^2}{r_1}+\frac{T_2^2}{r_2}+\cdots+\frac{T_v^2}{r_v}-\frac{G^2}{n},\qquad n=r_1+r_2+\cdots+r_v,\qquad \text{error df}=n-v$$
<p>Each treatment total is divided by <b>its own</b> number of observations. Unequal replication is one of the advantages of CRD on your slides: if a plot is destroyed or a run crashes, the analysis still goes ahead with the remaining $n-1$ observations.</p></div>
<svg class="fig" viewBox="0 0 540 260" role="img" aria-label="FAT Q9 rearrangement: 10 plots in field order with treatments A B C A C C A B A B and yields 5 4 3 7 5 1 3 4 1 7 are regrouped into rows: A 5 7 3 1 total 16; B 4 4 7 total 15; C 3 5 1 total 9."><text x="270" y="18" text-anchor="middle" font-size="13" class="t-acc">Step 1 of an unequal CRD: regroup the plots by treatment</text><rect x="20" y="32" width="46" height="46" rx="5" class="s-blue f-blue" stroke-width="2"/><text x="43" y="50" text-anchor="middle" font-size="12" class="t-blue">A</text><text x="43" y="70" text-anchor="middle" font-size="13" fill="currentColor">5</text><text x="43" y="92" text-anchor="middle" font-size="10" class="t-mute">plot 1</text><rect x="71" y="32" width="46" height="46" rx="5" class="s-green f-green" stroke-width="2"/><text x="94" y="50" text-anchor="middle" font-size="12" class="t-green">B</text><text x="94" y="70" text-anchor="middle" font-size="13" fill="currentColor">4</text><text x="94" y="92" text-anchor="middle" font-size="10" class="t-mute">plot 2</text><rect x="122" y="32" width="46" height="46" rx="5" class="s-purple f-purple" stroke-width="2"/><text x="145" y="50" text-anchor="middle" font-size="12" class="t-purple">C</text><text x="145" y="70" text-anchor="middle" font-size="13" fill="currentColor">3</text><text x="145" y="92" text-anchor="middle" font-size="10" class="t-mute">plot 3</text><rect x="173" y="32" width="46" height="46" rx="5" class="s-blue f-blue" stroke-width="2"/><text x="196" y="50" text-anchor="middle" font-size="12" class="t-blue">A</text><text x="196" y="70" text-anchor="middle" font-size="13" fill="currentColor">7</text><text x="196" y="92" text-anchor="middle" font-size="10" class="t-mute">plot 4</text><rect x="224" y="32" width="46" height="46" rx="5" class="s-purple f-purple" stroke-width="2"/><text x="247" y="50" text-anchor="middle" font-size="12" class="t-purple">C</text><text x="247" y="70" text-anchor="middle" font-size="13" fill="currentColor">5</text><text x="247" y="92" text-anchor="middle" font-size="10" class="t-mute">plot 5</text><rect x="275" y="32" width="46" height="46" rx="5" class="s-purple f-purple" stroke-width="2"/><text x="298" y="50" text-anchor="middle" font-size="12" class="t-purple">C</text><text x="298" y="70" text-anchor="middle" font-size="13" fill="currentColor">1</text><text x="298" y="92" text-anchor="middle" font-size="10" class="t-mute">plot 6</text><rect x="326" y="32" width="46" height="46" rx="5" class="s-blue f-blue" stroke-width="2"/><text x="349" y="50" text-anchor="middle" font-size="12" class="t-blue">A</text><text x="349" y="70" text-anchor="middle" font-size="13" fill="currentColor">3</text><text x="349" y="92" text-anchor="middle" font-size="10" class="t-mute">plot 7</text><rect x="377" y="32" width="46" height="46" rx="5" class="s-green f-green" stroke-width="2"/><text x="400" y="50" text-anchor="middle" font-size="12" class="t-green">B</text><text x="400" y="70" text-anchor="middle" font-size="13" fill="currentColor">4</text><text x="400" y="92" text-anchor="middle" font-size="10" class="t-mute">plot 8</text><rect x="428" y="32" width="46" height="46" rx="5" class="s-blue f-blue" stroke-width="2"/><text x="451" y="50" text-anchor="middle" font-size="12" class="t-blue">A</text><text x="451" y="70" text-anchor="middle" font-size="13" fill="currentColor">1</text><text x="451" y="92" text-anchor="middle" font-size="10" class="t-mute">plot 9</text><rect x="479" y="32" width="46" height="46" rx="5" class="s-green f-green" stroke-width="2"/><text x="502" y="50" text-anchor="middle" font-size="12" class="t-green">B</text><text x="502" y="70" text-anchor="middle" font-size="13" fill="currentColor">7</text><text x="502" y="92" text-anchor="middle" font-size="10" class="t-mute">plot 10</text><path d="M270,98 L270,118" class="s-gray" stroke-width="2"/><path d="M270,124 l-6,-9 l12,0 z" class="d-gray"/><text x="70" y="154" text-anchor="end" font-size="13" class="t-blue">A</text><rect x="80" y="132" width="40" height="32" rx="5" class="s-blue f-blue" stroke-width="1.5"/><text x="100" y="153" text-anchor="middle" font-size="13" fill="currentColor">5</text><rect x="126" y="132" width="40" height="32" rx="5" class="s-blue f-blue" stroke-width="1.5"/><text x="146" y="153" text-anchor="middle" font-size="13" fill="currentColor">7</text><rect x="172" y="132" width="40" height="32" rx="5" class="s-blue f-blue" stroke-width="1.5"/><text x="192" y="153" text-anchor="middle" font-size="13" fill="currentColor">3</text><rect x="218" y="132" width="40" height="32" rx="5" class="s-blue f-blue" stroke-width="1.5"/><text x="238" y="153" text-anchor="middle" font-size="13" fill="currentColor">1</text><text x="280" y="153" font-size="13" class="t-blue">T = 16, r = 4, T^2/r = 64</text><text x="70" y="194" text-anchor="end" font-size="13" class="t-green">B</text><rect x="80" y="172" width="40" height="32" rx="5" class="s-green f-green" stroke-width="1.5"/><text x="100" y="193" text-anchor="middle" font-size="13" fill="currentColor">4</text><rect x="126" y="172" width="40" height="32" rx="5" class="s-green f-green" stroke-width="1.5"/><text x="146" y="193" text-anchor="middle" font-size="13" fill="currentColor">4</text><rect x="172" y="172" width="40" height="32" rx="5" class="s-green f-green" stroke-width="1.5"/><text x="192" y="193" text-anchor="middle" font-size="13" fill="currentColor">7</text><text x="280" y="193" font-size="13" class="t-green">T = 15, r = 3, T^2/r = 75</text><text x="70" y="234" text-anchor="end" font-size="13" class="t-purple">C</text><rect x="80" y="212" width="40" height="32" rx="5" class="s-purple f-purple" stroke-width="1.5"/><text x="100" y="233" text-anchor="middle" font-size="13" fill="currentColor">3</text><rect x="126" y="212" width="40" height="32" rx="5" class="s-purple f-purple" stroke-width="1.5"/><text x="146" y="233" text-anchor="middle" font-size="13" fill="currentColor">5</text><rect x="172" y="212" width="40" height="32" rx="5" class="s-purple f-purple" stroke-width="1.5"/><text x="192" y="233" text-anchor="middle" font-size="13" fill="currentColor">1</text><text x="280" y="233" font-size="13" class="t-purple">T = 9, r = 3, T^2/r = 27</text><text x="270" y="254" text-anchor="middle" font-size="11" class="t-mute">sum T^2/r = 64 + 75 + 27 = 166; C.F. = 40^2/10 = 160; SST = 6</text></svg>

<div class="wex"><p class="lab">Worked example 1 (FAT F1 Q9, November 2026; also in your class slides)</p>
<p class="q">A completely randomised design experiment with 10 plots and 3 treatments gave:</p>
<div class="tw"><table><tr><th class="l">Plot</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th></tr><tr><td class="l">Treatment</td><td>A</td><td>B</td><td>C</td><td>A</td><td>C</td><td>C</td><td>A</td><td>B</td><td>A</td><td>B</td></tr><tr><td class="l">Yield</td><td>5</td><td>4</td><td>3</td><td>7</td><td>5</td><td>1</td><td>3</td><td>4</td><td>1</td><td>7</td></tr></table></div>
<p class="q">Analyse the results for treatment effects.</p>
<p class="sol">Solution</p>
<ol><li>Rearrange by treatment:
<div class="tw"><table><tr><th class="l">Treatment</th><th>Yields</th><th>$T_i$</th><th>$T_i^2$</th><th>$r_i$</th><th>$T_i^2/r_i$</th><th>$\sum y^2$</th></tr><tr><td class="l">A</td><td>5, 7, 3, 1</td><td>16</td><td>256</td><td>4</td><td>64</td><td>84</td></tr><tr><td class="l">B</td><td>4, 4, 7</td><td>15</td><td>225</td><td>3</td><td>75</td><td>81</td></tr><tr><td class="l">C</td><td>3, 5, 1</td><td>9</td><td>81</td><td>3</td><td>27</td><td>35</td></tr><tr class="hl"><td class="l">Total</td><td></td><td>$G=40$</td><td></td><td>$n=10$</td><td>166</td><td>200</td></tr></table></div></li>
<li>$H_0$: the treatments do not differ. C.F. $=40^2/10=160$.</li>
<li>TSS $=Q=200-160=40$; SST $=Q_1=166-160=6$; SSE $=Q_2=40-6=34$.</li>
<li>MST $=6/2=3.0$; MSE $=34/7=4.857$. Here MSE &gt; MST, so (slides and VIT key) $F=\frac{4.857}{3.0}=1.62$ with $(\nu_1,\nu_2)=(7,2)$.</li>
<li>$F_{0.05}(7,2)=19.35$; $1.62&lt;19.35$: accept $H_0$. (Equivalently $F=3/4.857=0.618&lt;1$ with (2, 7) df: not significant.)</li></ol>
<div class="tw"><table><tr><th class="l">Source</th><th>SS</th><th>df</th><th>MS</th><th>F</th></tr><tr><td class="l">Between treatments</td><td>6</td><td>2</td><td>3.000</td><td rowspan="2">$\frac{4.857}{3}=1.62$</td></tr><tr><td class="l">Within (error)</td><td>34</td><td>7</td><td>4.857</td></tr><tr><td class="l">Total</td><td>40</td><td>9</td><td></td><td></td></tr></table></div>
<p class="ans">Answer: the treatments are not significantly different (F = 1.62 &lt; 19.35).</p></div>
<div class="box exam"><p class="t">Asked in FAT F1, November 2026 (Q9, 10 marks)</p><p>Exactly this question. Marks go for regrouping (2), C.F. and the three SS (3), the table (3) and the decision with the correct df (2). The full solution also appears in lesson m6-4.</p></div>

<h2>2. Coding: shift of origin and change of scale</h2>
<p>Every SS is built from <b>deviations</b> ($y-\bar y$). Subtracting the same constant $a$ from every observation moves all the points and all the means by $a$, so every deviation, and hence every SS, is unchanged. Dividing by $h$ divides every deviation by $h$, so every SS is divided by $h^2$; but MST and MSE are both divided by $h^2$, so $F$ is unchanged.</p>
<svg class="fig" viewBox="0 0 540 230" role="img" aria-label="Coding. Top: original values 82 to 93. Middle: after subtracting 85 the same pattern sits around 0 with identical spacing, so every sum of squares is unchanged. Bottom: dividing by h shrinks every gap by h, so every sum of squares shrinks by h squared but F is unchanged."><text x="270" y="18" text-anchor="middle" font-size="13" class="t-acc">Shift of origin keeps the gaps; change of scale shrinks them</text><text x="20" y="42" font-size="12" class="t-acc">original y (worksheet Q1 yields)</text><line x1="40" y1="58" x2="500" y2="58" stroke="currentColor"/><line x1="40" y1="58" x2="40" y2="62" stroke="currentColor"/><text x="40" y="73" text-anchor="middle" font-size="10" fill="currentColor">70</text><line x1="132" y1="58" x2="132" y2="62" stroke="currentColor"/><text x="132" y="73" text-anchor="middle" font-size="10" fill="currentColor">75</text><line x1="224" y1="58" x2="224" y2="62" stroke="currentColor"/><text x="224" y="73" text-anchor="middle" font-size="10" fill="currentColor">80</text><line x1="316" y1="58" x2="316" y2="62" stroke="currentColor"/><text x="316" y="73" text-anchor="middle" font-size="10" fill="currentColor">85</text><line x1="408" y1="58" x2="408" y2="62" stroke="currentColor"/><text x="408" y="73" text-anchor="middle" font-size="10" fill="currentColor">90</text><line x1="500" y1="58" x2="500" y2="62" stroke="currentColor"/><text x="500" y="73" text-anchor="middle" font-size="10" fill="currentColor">95</text><circle cx="261" cy="52" r="4.5" class="d-blue"/><circle cx="316" cy="52" r="4.5" class="d-blue"/><circle cx="371" cy="52" r="4.5" class="d-blue"/><circle cx="224" cy="52" r="4.5" class="d-blue"/><circle cx="316" cy="52" r="4.5" class="d-blue"/><circle cx="132" cy="52" r="4.5" class="d-green"/><circle cx="187" cy="52" r="4.5" class="d-green"/><circle cx="77" cy="52" r="4.5" class="d-green"/><circle cx="169" cy="52" r="4.5" class="d-green"/><circle cx="95" cy="52" r="4.5" class="d-green"/><circle cx="408" cy="52" r="4.5" class="d-purple"/><circle cx="463" cy="52" r="4.5" class="d-purple"/><circle cx="390" cy="52" r="4.5" class="d-purple"/><circle cx="426" cy="52" r="4.5" class="d-purple"/><circle cx="445" cy="52" r="4.5" class="d-purple"/><text x="20" y="112" font-size="12" class="t-acc">u = y - 85: same gaps, SS unchanged</text><line x1="40" y1="128" x2="500" y2="128" stroke="currentColor"/><line x1="40" y1="128" x2="40" y2="132" stroke="currentColor"/><text x="40" y="143" text-anchor="middle" font-size="10" fill="currentColor">-15</text><line x1="132" y1="128" x2="132" y2="132" stroke="currentColor"/><text x="132" y="143" text-anchor="middle" font-size="10" fill="currentColor">-10</text><line x1="224" y1="128" x2="224" y2="132" stroke="currentColor"/><text x="224" y="143" text-anchor="middle" font-size="10" fill="currentColor">-5</text><line x1="316" y1="128" x2="316" y2="132" stroke="currentColor"/><text x="316" y="143" text-anchor="middle" font-size="10" fill="currentColor">0</text><line x1="408" y1="128" x2="408" y2="132" stroke="currentColor"/><text x="408" y="143" text-anchor="middle" font-size="10" fill="currentColor">5</text><line x1="500" y1="128" x2="500" y2="132" stroke="currentColor"/><text x="500" y="143" text-anchor="middle" font-size="10" fill="currentColor">10</text><circle cx="261" cy="122" r="4.5" class="d-blue"/><circle cx="316" cy="122" r="4.5" class="d-blue"/><circle cx="371" cy="122" r="4.5" class="d-blue"/><circle cx="224" cy="122" r="4.5" class="d-blue"/><circle cx="316" cy="122" r="4.5" class="d-blue"/><circle cx="132" cy="122" r="4.5" class="d-green"/><circle cx="187" cy="122" r="4.5" class="d-green"/><circle cx="77" cy="122" r="4.5" class="d-green"/><circle cx="169" cy="122" r="4.5" class="d-green"/><circle cx="95" cy="122" r="4.5" class="d-green"/><circle cx="408" cy="122" r="4.5" class="d-purple"/><circle cx="463" cy="122" r="4.5" class="d-purple"/><circle cx="390" cy="122" r="4.5" class="d-purple"/><circle cx="426" cy="122" r="4.5" class="d-purple"/><circle cx="445" cy="122" r="4.5" class="d-purple"/><text x="20" y="182" font-size="12" class="t-acc">u = (y - 85)/5: gaps / 5, SS / 25, F unchanged</text><line x1="40" y1="198" x2="500" y2="198" stroke="currentColor"/><line x1="40" y1="198" x2="40" y2="202" stroke="currentColor"/><text x="40" y="213" text-anchor="middle" font-size="10" fill="currentColor">-15</text><line x1="132" y1="198" x2="132" y2="202" stroke="currentColor"/><text x="132" y="213" text-anchor="middle" font-size="10" fill="currentColor">-10</text><line x1="224" y1="198" x2="224" y2="202" stroke="currentColor"/><text x="224" y="213" text-anchor="middle" font-size="10" fill="currentColor">-5</text><line x1="316" y1="198" x2="316" y2="202" stroke="currentColor"/><text x="316" y="213" text-anchor="middle" font-size="10" fill="currentColor">0</text><line x1="408" y1="198" x2="408" y2="202" stroke="currentColor"/><text x="408" y="213" text-anchor="middle" font-size="10" fill="currentColor">5</text><line x1="500" y1="198" x2="500" y2="202" stroke="currentColor"/><text x="500" y="213" text-anchor="middle" font-size="10" fill="currentColor">10</text><circle cx="305" cy="192" r="4.5" class="d-blue"/><circle cx="316" cy="192" r="4.5" class="d-blue"/><circle cx="327" cy="192" r="4.5" class="d-blue"/><circle cx="298" cy="192" r="4.5" class="d-blue"/><circle cx="316" cy="192" r="4.5" class="d-blue"/><circle cx="279" cy="192" r="4.5" class="d-green"/><circle cx="290" cy="192" r="4.5" class="d-green"/><circle cx="268" cy="192" r="4.5" class="d-green"/><circle cx="287" cy="192" r="4.5" class="d-green"/><circle cx="272" cy="192" r="4.5" class="d-green"/><circle cx="334" cy="192" r="4.5" class="d-purple"/><circle cx="345" cy="192" r="4.5" class="d-purple"/><circle cx="331" cy="192" r="4.5" class="d-purple"/><circle cx="338" cy="192" r="4.5" class="d-purple"/><circle cx="342" cy="192" r="4.5" class="d-purple"/></svg>
<div class="box formula"><p class="t">Coding rule</p>
<p>If $u_{ij}=\dfrac{y_{ij}-a}{h}$, then $\text{SS}(y)=h^2\,\text{SS}(u)$ for TSS, SST and SSE, and $F(y)=F(u)$.</p>
<p>Proof in one line: $y_{ij}-\bar y=h(u_{ij}-\bar u)$ and $\bar y_i-\bar y=h(\bar u_i-\bar u)$, so every squared deviation picks up $h^2$; the ratio of two mean squares cancels $h^2$.</p>
<p>The <b>C.F.</b> and the raw $\sum y^2$ DO change under coding; only the SS (their differences) do not.</p></div>
<div class="cards">
<div class="card2 blue"><b>Choosing $a$</b>a value near the middle of the data (the grand mean, or a round number like 50, 85, 1600). Your slides shift the origin to 50 (crop varieties) and 30 (tea salesmen).</div>
<div class="card2 green"><b>Choosing $h$</b>a common factor of all the deviations (10 for lamp lives ending in 0) or a power of 10 to remove decimals.</div>
<div class="card2 amber"><b>Report</b>always say "subtracting $a$ (and dividing by $h$) from each observation" and multiply the coded SS back by $h^2$ if the question asks for SS in original units.</div>
</div>

<div class="wex"><p class="lab">Worked example 2 (your tutorial worksheet Q1, with coding)</p>
<p class="q">Three independent chemical processes A, B, C were tested for product yield (%) over several runs: A: 82, 85, 88, 80, 85; B: 75, 78, 72, 77, 73; C: 90, 93, 89, 91, 92. Set up the one-way ANOVA table and test at 5% whether the mean yields differ.</p>
<p class="sol">Solution</p>
<ol><li>Code $u=y-85$: A: $-3,0,3,-5,0$ (total $-5$); B: $-10,-7,-13,-8,-12$ (total $-50$); C: $5,8,4,6,7$ (total 30). $G=-25$, $n=15$.</li>
<li>C.F. $=(-25)^2/15=41.667$.</li>
<li>$\sum u^2=43+526+190=759$; TSS $=759-41.667=717.333$.</li>
<li>SST $=\frac{25+2500+900}{5}-41.667=685-41.667=643.333$; SSE $=717.333-643.333=74$.</li>
<li>MST $=643.333/2=321.667$; MSE $=74/12=6.167$; $F=52.16$.</li>
<li>$F_{0.05}(2,12)=3.89$; $52.16\gg3.89$: reject $H_0$.</li></ol>
<div class="tw"><table><tr><th class="l">Source</th><th>df</th><th>SS</th><th>MS</th><th>F</th></tr><tr><td class="l">Processes</td><td>2</td><td>643.333</td><td>321.667</td><td>52.16</td></tr><tr><td class="l">Error</td><td>12</td><td>74.000</td><td>6.167</td><td></td></tr><tr><td class="l">Total</td><td>14</td><td>717.333</td><td></td><td></td></tr></table></div>
<p class="ans">Answer: the processes differ very significantly (means 84, 75, 91). Without coding the same SS come from C.F. $=1250^2/15=104166.667$ and $\sum y^2=104884$, a lot more arithmetic.</p></div>

<div class="wex"><p class="lab">Worked example 3 (exercise from your class slides: lives of electric lamps)</p>
<p class="q">Lives (hours) of four brands of lamps: A: 1610, 1610, 1650, 1680, 1700, 1720, 1800; B: 1580, 1640, 1640, 1700, 1750; C: 1460, 1550, 1600, 1620, 1640, 1660, 1740, 1820; D: 1510, 1520, 1530, 1570, 1600, 1680. Perform an analysis of variance and test the homogeneity of the mean lives of the four brands.</p>
<p class="sol">Solution</p>
<ol><li>Code $u=(y-1600)/10$: A: 1, 1, 5, 8, 10, 12, 20 ($T=57$, $r=7$); B: $-2$, 4, 4, 10, 15 ($T=31$, $r=5$); C: $-14,-5,0,2,4,6,14,22$ ($T=29$, $r=8$); D: $-9,-8,-7,-3,0,8$ ($T=-19$, $r=6$). $G=98$, $n=26$.</li>
<li>C.F. $=98^2/26=369.385$. $\sum u^2=735+361+957+267=2320$; TSS$_u=1950.615$.</li>
<li>SST$_u=\frac{57^2}{7}+\frac{31^2}{5}+\frac{29^2}{8}+\frac{19^2}{6}-369.385=464.143+192.2+105.125+60.167-369.385=452.250$.</li>
<li>SSE$_u=1950.615-452.250=1498.366$.</li>
<li>MST$_u=150.750$ (3 df), MSE$_u=68.108$ (22 df), $F=2.213$.</li>
<li>In hours$^2$ (multiply by $h^2=100$): SST = 45225.0, SSE = 149836.5, TSS = 195061.5; F is the same 2.21.</li>
<li>$F_{0.05}(3,22)=3.05$; $2.21&lt;3.05$: accept $H_0$.</li></ol>
<p class="ans">Answer: F = 2.21 &lt; 3.05; the mean lives of the four brands are homogeneous (no significant difference).</p></div>

<div class="wex"><p class="lab">Worked example 4 (decimals: scale by 10)</p>
<p class="q">Page-load times (s) from three CDNs, unequal samples: X: 2.3, 2.5, 2.1, 2.4; Y: 2.8, 3.0, 2.7; Z: 2.2, 2.0, 2.4, 2.1, 2.3. Test at 5% whether mean load times differ.</p>
<p class="sol">Solution</p>
<ol><li>Code $u=10(y-2.5)$, i.e. $a=2.5$, $h=0.1$: X: $-2,0,-4,-1$ ($T=-7$); Y: 3, 5, 2 ($T=10$); Z: $-3,-5,-1,-4,-2$ ($T=-15$). $G=-12$, $n=12$.</li>
<li>C.F. $=144/12=12$; $\sum u^2=21+38+55=114$; TSS$_u=102$.</li>
<li>SST$_u=\frac{49}{4}+\frac{100}{3}+\frac{225}{5}-12=12.25+33.333+45-12=78.583$; SSE$_u=23.417$.</li>
<li>MST$_u=39.292$ (2 df), MSE$_u=2.602$ (9 df), $F=15.10$.</li>
<li>Original units: SST $=0.01\times78.583=0.786$, SSE $=0.234$; F unchanged.</li>
<li>$F_{0.05}(2,9)=4.26$: reject $H_0$; CDN Y is slower (mean 2.83 s vs 2.33 and 2.20).</li></ol>
<p class="ans">Answer: F = 15.10 &gt; 4.26, significant.</p></div>

<div class="tool"><p class="tt">Coding checker <span>see that SS scale by h squared and F does not move</span></p>
<textarea data-x="ct" rows="4">1610 1610 1650 1680 1700 1720 1800
1580 1640 1640 1700 1750
1460 1550 1600 1620 1640 1660 1740 1820
1510 1520 1530 1570 1600 1680</textarea>
<div class="row"><label>subtract $a$ <input data-x="ca" type="number" value="1600" step="any"></label><label>divide by $h$ <input data-x="ch" type="number" value="10" step="any"></label><button class="btn p" data-x="cgo">Compare</button></div>
<div class="out" data-x="co">One line per treatment (CRD). Press Compare.</div></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Forgetting to multiply coded SS by $h^2$ when the question wants SS in original units (F is fine either way).</li>
<li>Coding some observations and not others, or using different $a$ for different treatments: that changes SST.</li>
<li>Writing C.F. of the original data next to $\sum u^2$ of the coded data. Both must come from the same (coded or uncoded) numbers.</li>
<li>With unequal $r_i$, dividing every $T_i^2$ by the same number.</li>
<li>Error df as $v(r-1)$ when $r_i$ differ; use $n-v$ (FAT Q9: $10-3=7$).</li>
<li>When MSE &gt; MST, inverting F but keeping the df as (2, 7). Inverting swaps them to (7, 2).</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">SST with unequal $r_i$</div><div class="bk">$\sum T_i^2/r_i-G^2/n$, each total over its own $r_i$</div></div>
<div class="flip"><div class="fr">Effect of subtracting $a$</div><div class="bk">C.F. and $\sum y^2$ change; TSS, SST, SSE and F do not</div></div>
<div class="flip"><div class="fr">Effect of dividing by $h$</div><div class="bk">every SS divided by $h^2$; F unchanged</div></div>
<div class="flip"><div class="fr">FAT Q9 answer</div><div class="bk">SST 6, SSE 34, $F=4.857/3=1.62$ vs $F_{0.05}(7,2)=19.35$: not significant</div></div>
<div class="flip"><div class="fr">Worksheet Q1 answer</div><div class="bk">SST 643.33, SSE 74, F = 52.16 vs 3.89: significant</div></div>
<div class="flip"><div class="fr">Lamp lives answer</div><div class="bk">F = 2.21 vs $F_{0.05}(3,22)=3.05$: homogeneous</div></div>
<div class="flip"><div class="fr">Error df, unequal CRD</div><div class="bk">$n-v$</div></div>
</div>
`,
  quiz: [
    {q: String.raw`In FAT F1 Q9 the replications of A, B, C are`, o: [String.raw`4, 3, 3`, String.raw`3, 3, 4`, String.raw`3, 4, 3`, String.raw`4, 4, 2`], a: 0, w: String.raw`A is on plots 1, 4, 7, 9; B on 2, 8, 10; C on 3, 5, 6.`},
    {q: String.raw`Treatment totals 16, 15, 9 with $r_i$ = 4, 3, 3. $\sum T_i^2/r_i$ is`, o: [String.raw`166`, String.raw`140.67`, String.raw`200`, String.raw`160`], a: 0, w: String.raw`$64+75+27=166$.`},
    {q: String.raw`FAT Q9: MST = 3, MSE = 4.857. The VIT-key F and its df are`, o: [String.raw`0.618, (2, 7)`, String.raw`1.62, (7, 2)`, String.raw`1.62, (2, 7)`, String.raw`0.618, (7, 2)`], a: 1, w: String.raw`Put the larger MS on top and swap the df with it.`},
    {q: String.raw`Subtracting 50 from every observation in an ANOVA changes`, o: [String.raw`TSS`, String.raw`SST`, String.raw`the correction factor`, String.raw`F`], a: 2, w: String.raw`C.F. $=G^2/n$ depends on the level of the data; all SS are differences of deviations and do not change.`},
    {q: String.raw`If all observations are divided by 10, the error SS`, o: [String.raw`is unchanged`, String.raw`is divided by 10`, String.raw`is divided by 100`, String.raw`is multiplied by 100`], a: 2, w: String.raw`Each deviation is divided by 10, each squared deviation by 100.`},
    {q: String.raw`...and the F ratio`, o: [String.raw`is divided by 100`, String.raw`is unchanged`, String.raw`is divided by 10`, String.raw`becomes 1`], a: 1, w: String.raw`MST and MSE are both divided by 100; the ratio is unchanged.`},
    {q: String.raw`Worksheet Q1 coded by $u=y-85$ has coded totals $-5,-50,30$ (5 each). C.F. is`, o: [String.raw`41.667`, String.raw`625`, String.raw`104166.67`, String.raw`0`], a: 0, w: String.raw`$G=-25$, C.F. $=625/15=41.667$.`},
    {q: String.raw`Worksheet Q1: SST = 643.33, SSE = 74 (3 processes, 15 runs). F is`, o: [String.raw`8.69`, String.raw`52.16`, String.raw`104.3`, String.raw`26.08`], a: 1, w: String.raw`MST = 321.67, MSE = 74/12 = 6.167, ratio 52.16.`},
    {q: String.raw`The lamp-life exercise has 7 + 5 + 8 + 6 lamps in 4 brands. The df pair for F is`, o: [String.raw`(3, 22)`, String.raw`(4, 26)`, String.raw`(3, 25)`, String.raw`(3, 23)`], a: 0, w: String.raw`$n=26$, $v=4$: $(v-1,n-v)=(3,22)$.`},
    {q: String.raw`Coded lamp data give SST$_u$ = 452.25 with $h=10$. SST in hours$^2$ is`, o: [String.raw`4522.5`, String.raw`45225`, String.raw`452.25`, String.raw`45.225`], a: 1, w: String.raw`Multiply by $h^2=100$.`},
    {q: String.raw`Which is a sensible coding for yields 2.3, 2.5, 2.1, 2.8, ...?`, o: [String.raw`$u=y-2.5$ only`, String.raw`$u=10(y-2.5)$`, String.raw`$u=y/2.5$`, String.raw`$u=\log y$`], a: 1, w: String.raw`Shift to the middle and multiply by 10 to get small integers. A log changes the analysis (it is not a linear coding).`},
    {q: String.raw`Spot the error: "C.F. $=G^2/n$ computed from original data, $\sum u^2$ from coded data, TSS = $\sum u^2-$ C.F."`, o: [String.raw`No error`, String.raw`Mixing coded and uncoded quantities`, String.raw`C.F. should be $G/n$`, String.raw`TSS should be added`], a: 1, w: String.raw`Both C.F. and the raw sum of squares must come from the same (coded) numbers.`},
    {q: String.raw`One of 20 plots in a CRD (4 treatments x 5) is destroyed. The analysis`, o: [String.raw`cannot be done`, String.raw`proceeds with $n=19$, error df 15`, String.raw`needs the missing value estimated first`, String.raw`must drop the whole treatment`], a: 1, w: String.raw`CRD handles unequal replication directly: $n-v=19-4=15$. (RBD and LSD need missing-value estimation.)`},
    {q: String.raw`For the CDN example, F = 15.10 with (2, 9) df. Decision at 5% ($F_{0.05}=4.26$):`, o: [String.raw`accept $H_0$`, String.raw`reject $H_0$`, String.raw`need the 1% table`, String.raw`invert F first`], a: 1, w: String.raw`15.10 &gt; 4.26.`}
  ],
  exam: [
    {q: String.raw`A completely randomised design experiment with 10 plots and 3 treatments gave: plot 1-10 treatments A, B, C, A, C, C, A, B, A, B with yields 5, 4, 3, 7, 5, 1, 3, 4, 1, 7. Analyse the results for treatment effects. (10 marks) [Asked in FAT F1, November 2026, Q9]`, m: 10, ans: String.raw`<ol><li>Regroup: A: 5, 7, 3, 1 ($T=16$, $r=4$); B: 4, 4, 7 ($T=15$, $r=3$); C: 3, 5, 1 ($T=9$, $r=3$). $G=40$, $n=10$. (2)</li><li>C.F. $=160$; $\sum y^2=200$; TSS $=40$. (1)</li><li>SST $=64+75+27-160=6$; SSE $=34$. (2)</li><li>MST $=3$ (2 df); MSE $=4.857$ (7 df). (1)</li><li>Since MSE &gt; MST: $F=4.857/3=1.62$ with (7, 2) df. (2)</li><li>$F_{0.05}(7,2)=19.35&gt;1.62$: accept $H_0$; the treatments do not differ significantly. (2)</li></ol>`},
    {q: String.raw`Three chemical processes gave yields (%): A: 82, 85, 88, 80, 85; B: 75, 78, 72, 77, 73; C: 90, 93, 89, 91, 92. Set up the one-way ANOVA table and test at 5% whether the mean yields differ. Use a suitable coding. (10 marks) [your tutorial worksheet, Q1]`, m: 10, ans: String.raw`<ol><li>$H_0:\mu_A=\mu_B=\mu_C$. Code $u=y-85$: totals $-5,-50,30$; $G=-25$; $n=15$.</li><li>C.F. $=41.667$; $\sum u^2=759$; TSS $=717.333$.</li><li>SST $=\frac{25+2500+900}{5}-41.667=643.333$; SSE $=74$.</li><li>Table: Processes 2 df, 643.333, MS 321.667; Error 12 df, 74, MS 6.167; Total 14, 717.333. $F=52.16$.</li><li>$F_{0.05}(2,12)=3.89$: reject $H_0$. The processes differ; C has the highest mean (91).</li></ol><p><i>Marking: 1 + 2 + 3 + 2 + 2.</i></p>`},
    {q: String.raw`The following table shows the lives in hours of four brands of electric lamps. A: 1610, 1610, 1650, 1680, 1700, 1720, 1800; B: 1580, 1640, 1640, 1700, 1750; C: 1460, 1550, 1600, 1620, 1640, 1660, 1740, 1820; D: 1510, 1520, 1530, 1570, 1600, 1680. Perform an analysis of variance and test the homogeneity of the mean lives. (10 marks) [exercise in your class slides]`, m: 10, ans: String.raw`<ol><li>Code $u=(y-1600)/10$. Totals A 57 ($r=7$), B 31 (5), C 29 (8), D $-19$ (6); $G=98$, $n=26$.</li><li>C.F. $=369.385$; $\sum u^2=2320$; TSS$_u=1950.615$.</li><li>SST$_u=464.143+192.2+105.125+60.167-369.385=452.250$; SSE$_u=1498.366$.</li><li>MST$_u=150.75$ (3 df); MSE$_u=68.108$ (22 df); $F=2.21$. (In hours$^2$: SST = 45225, SSE = 149836.5.)</li><li>$F_{0.05}(3,22)=3.05$: accept $H_0$. The mean lives are homogeneous.</li></ol>`},
    {q: String.raw`Show that the F ratio of a one-way ANOVA is unchanged if every observation $y$ is replaced by $u=(y-a)/h$, $h&gt;0$, and state what happens to the correction factor and to each sum of squares. (5 marks)`, m: 5, ans: String.raw`<p>$y=a+hu$, so $\bar y_i=a+h\bar u_i$ and $\bar y=a+h\bar u$. Hence $y_{ij}-\bar y=h(u_{ij}-\bar u)$, $\bar y_i-\bar y=h(\bar u_i-\bar u)$, $y_{ij}-\bar y_i=h(u_{ij}-\bar u_i)$ (2). Squaring and summing: TSS$_y=h^2$TSS$_u$, SST$_y=h^2$SST$_u$, SSE$_y=h^2$SSE$_u$ (1). Degrees of freedom are unchanged, so MST$_y$/MSE$_y=h^2$MST$_u/(h^2$MSE$_u)=F_u$ (1). The C.F. $G^2/n$ and $\sum y^2$ change (they depend on $a$), but their difference does not (1).</p>`},
    {q: String.raw`Page-load times (s) of three CDNs: X: 2.3, 2.5, 2.1, 2.4; Y: 2.8, 3.0, 2.7; Z: 2.2, 2.0, 2.4, 2.1, 2.3. Test at 5% whether the mean times differ, using the coding $u=10(y-2.5)$. Give the SS in original units. (8 marks)`, m: 8, ans: String.raw`<p>Coded: X $-2,0,-4,-1$ ($T=-7$); Y $3,5,2$ ($T=10$); Z $-3,-5,-1,-4,-2$ ($T=-15$); $G=-12$, $n=12$. C.F. $=12$, $\sum u^2=114$, TSS$_u=102$; SST$_u=12.25+33.333+45-12=78.583$; SSE$_u=23.417$. MST$_u=39.29$ (2 df), MSE$_u=2.602$ (9 df), $F=15.10&gt;F_{0.05}(2,9)=4.26$: significant. Original units ($\times0.01$): SST 0.786, SSE 0.234, TSS 1.020.</p>`},
    {q: String.raw`Four fertilizers were tried on 19 plots (one plot of fertilizer 2 was lost): F1: 20, 22, 19, 21, 23; F2: 25, 24, 27, 26; F3: 22, 23, 21, 24, 20; F4: 30, 28, 29, 31, 27. Analyse at 5%. (10 marks)`, m: 10, ans: String.raw`<ol><li>Totals F1 105 ($r=5$), F2 102 (4), F3 110 (5), F4 145 (5); $G=462$, $n=19$.</li><li>C.F. $=462^2/19=11233.895$; $\sum y^2=2215+2606+2430+4215=11466$; TSS $=232.105$.</li><li>SST $=\frac{105^2}5+\frac{102^2}4+\frac{110^2}5+\frac{145^2}5-11233.895=2205+2601+2420+4205-11233.895=197.105$.</li><li>SSE $=232.105-197.105=35.0$.</li><li>MST $=65.702$ (3 df); MSE $=35/15=2.333$ (15 df); $F=28.16$.</li><li>$F_{0.05}(3,15)=3.29$: reject $H_0$; the fertilizers differ (F4 best, mean 29).</li></ol>`}
  ],
  init: function (root) {
    var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
    function lgam(x) { var g = [76.18009172947146, -86.50532032941677, 24.01409824083091, -1.231739572450155, 0.1208650973866179e-2, -0.5395239384953e-5]; var y = x, t = x + 5.5; t -= (x + 0.5) * Math.log(t); var s = 1.000000000190015; for (var j = 0; j < 6; j++) { y += 1; s += g[j] / y; } return -t + Math.log(2.5066282746310005 * s / x); }
    function bcf(a, b, x) { var qab = a + b, qap = a + 1, qam = a - 1, c = 1, d = 1 - qab * x / qap, h, m, m2, aa, de; if (Math.abs(d) < 1e-300) d = 1e-300; d = 1 / d; h = d; for (m = 1; m <= 300; m++) { m2 = 2 * m; aa = m * (b - m) * x / ((qam + m2) * (a + m2)); d = 1 + aa * d; if (Math.abs(d) < 1e-300) d = 1e-300; c = 1 + aa / c; if (Math.abs(c) < 1e-300) c = 1e-300; d = 1 / d; h *= d * c; aa = -(a + m) * (qab + m) * x / ((a + m2) * (qap + m2)); d = 1 + aa * d; if (Math.abs(d) < 1e-300) d = 1e-300; c = 1 + aa / c; if (Math.abs(c) < 1e-300) c = 1e-300; d = 1 / d; de = d * c; h *= de; if (Math.abs(de - 1) < 1e-14) break; } return h; }
    function ibeta(a, b, x) { if (x <= 0) return 0; if (x >= 1) return 1; var bt = Math.exp(lgam(a + b) - lgam(a) - lgam(b) + a * Math.log(x) + b * Math.log(1 - x)); return x < (a + 1) / (a + b + 2) ? bt * bcf(a, b, x) / a : 1 - bt * bcf(b, a, 1 - x) / b; }
    function Fcdf(f, d1, d2) { return f <= 0 ? 0 : ibeta(d1 / 2, d2 / 2, d1 * f / (d1 * f + d2)); }
    function Fcrit(al, d1, d2) { var lo = 0, hi = 1, i, mid; while (1 - Fcdf(hi, d1, d2) > al && hi < 1e7) hi *= 2; for (i = 0; i < 100; i++) { mid = (lo + hi) / 2; if (1 - Fcdf(mid, d1, d2) > al) lo = mid; else hi = mid; } return (lo + hi) / 2; }
    function Fpdf(x, d1, d2) { if (x <= 0) return 0; return Math.exp(lgam((d1 + d2) / 2) - lgam(d1 / 2) - lgam(d2 / 2) + (d1 / 2) * Math.log(d1 / d2) + (d1 / 2 - 1) * Math.log(x) - ((d1 + d2) / 2) * Math.log(1 + d1 * x / d2)); }
    function fx(v, n) { if (!isFinite(v)) return '-'; var s = (Math.abs(v - Math.round(v)) < 1e-9) ? String(Math.round(v)) : v.toFixed(n); return s; }
    function nums(s) { var a = String(s).split(/[\s,;]+/), r = [], i, v; for (i = 0; i < a.length; i++) { if (a[i] === '') continue; v = Number(a[i]); if (!isFinite(v)) return null; r.push(v); } return r; }

    function ss(g) { var G = 0, raw = 0, n = 0, sT = 0; g.forEach(function (a) { var t = 0; a.forEach(function (x) { t += x; raw += x * x; n++; }); G += t; sT += t * t / a.length; }); var CF = G * G / n, TSS = raw - CF, SST = sT - CF; return { G: G, n: n, CF: CF, raw: raw, TSS: TSS, SST: SST, SSE: TSS - SST, F: (SST / (g.length - 1)) / ((TSS - SST) / (n - g.length)) }; }
    q('cgo').addEventListener('click', function () {
      var o = q('co'), a = Number(q('ca').value) || 0, h = Number(q('ch').value);
      if (!(h > 0)) { o.textContent = 'h must be a positive number.'; return; }
      var lines = q('ct').value.split(/\n/).map(function (s) { return s.trim(); }).filter(function (s) { return s; }), g = [], i, r;
      for (i = 0; i < lines.length; i++) { r = nums(lines[i]); if (!r || !r.length) { o.textContent = 'Line ' + (i + 1) + ' is not a list of numbers.'; return; } g.push(r); }
      if (g.length < 2) { o.textContent = 'Need at least two treatments.'; return; }
      var n = 0; g.forEach(function (x) { n += x.length; }); if (n <= g.length) { o.textContent = 'Need more observations than treatments.'; return; }
      var Y = ss(g), U = ss(g.map(function (x) { return x.map(function (y) { return (y - a) / h; }); }));
      function row(nm, k) { return '<tr><td class="l">' + nm + '</td><td>' + fx(Y[k], 4) + '</td><td>' + fx(U[k], 4) + '</td><td>' + (Math.abs(U[k]) > 1e-12 ? fx(Y[k] / U[k], 4) : '-') + '</td></tr>'; }
      o.innerHTML = '<div class="tw"><table><tr><th class="l">Quantity</th><th>original y</th><th>coded u</th><th>ratio y/u</th></tr>' + row('C.F.', 'CF') + row('sum of squares', 'raw') + row('TSS', 'TSS') + row('SST', 'SST') + row('SSE', 'SSE') + row('F', 'F') + '</table></div><p>h squared = ' + fx(h * h, 4) + '. The three SS ratios equal h squared; F has ratio 1; C.F. and the raw sum of squares do not follow any simple rule.</p>';
    });
  }
});

COURSE.lessons.push({
  id: 'm5-4',
  mod: 5,
  title: 'Two-way ANOVA without replication: Randomised Block Design (RBD)',
  min: 50,
  hy: true,
  html: String.raw`
<p class="lead">When the experimental units are not homogeneous, group them into blocks of similar units and give every treatment once in every block. The randomised block design (RBD) is analysed by two-way ANOVA with one observation per cell: the total variation splits into treatments, blocks and error. FAT F1 Q10 (November 2026) and your tutorial worksheet Q2 are RBDs.</p>

<h2>1. Layout (from your class slides)</h2>
<div class="box def"><p class="t">Randomised block design (two-way classification)</p>
<p>If the whole experimental area is not homogeneous, a simple way to control its variability is to group the area into relatively homogeneous subgroups (<b>blocks</b>). The treatments are applied at random to the units within each block and are replicated over all the blocks. With $a$ treatments and $b$ blocks, each block has $a$ units and there are $n=ab$ observations.</p></div>
<svg class="fig" viewBox="0 0 540 250" role="img" aria-label="RBD layout from the slides: 5 treatments A to E in 4 blocks. Block I: A E B D C; block II: E D C B A; block III: C B A E D; block IV: A D E C B. Each block contains every treatment exactly once, in random order. An arrow on the left shows the fertility gradient running across blocks."><text x="270" y="18" text-anchor="middle" font-size="13" class="t-acc">RBD: every block holds every treatment once, randomised inside the block</text><rect x="70" y="35" width="400" height="42" rx="6" class="s-gray f-bg" stroke-width="1.5"/><text x="58" y="61" text-anchor="end" font-size="13" class="t-acc">I</text><rect x="80" y="40" width="68" height="32" rx="5" class="s-blue f-blue" stroke-width="2"/><text x="114" y="61" text-anchor="middle" font-size="14" class="t-blue">A</text><rect x="158" y="40" width="68" height="32" rx="5" class="s-red f-red" stroke-width="2"/><text x="192" y="61" text-anchor="middle" font-size="14" class="t-red">E</text><rect x="236" y="40" width="68" height="32" rx="5" class="s-green f-green" stroke-width="2"/><text x="270" y="61" text-anchor="middle" font-size="14" class="t-green">B</text><rect x="314" y="40" width="68" height="32" rx="5" class="s-amber f-amber" stroke-width="2"/><text x="348" y="61" text-anchor="middle" font-size="14" class="t-amber">D</text><rect x="392" y="40" width="68" height="32" rx="5" class="s-purple f-purple" stroke-width="2"/><text x="426" y="61" text-anchor="middle" font-size="14" class="t-purple">C</text><rect x="70" y="83" width="400" height="42" rx="6" class="s-gray f-bg" stroke-width="1.5"/><text x="58" y="109" text-anchor="end" font-size="13" class="t-acc">II</text><rect x="80" y="88" width="68" height="32" rx="5" class="s-red f-red" stroke-width="2"/><text x="114" y="109" text-anchor="middle" font-size="14" class="t-red">E</text><rect x="158" y="88" width="68" height="32" rx="5" class="s-amber f-amber" stroke-width="2"/><text x="192" y="109" text-anchor="middle" font-size="14" class="t-amber">D</text><rect x="236" y="88" width="68" height="32" rx="5" class="s-purple f-purple" stroke-width="2"/><text x="270" y="109" text-anchor="middle" font-size="14" class="t-purple">C</text><rect x="314" y="88" width="68" height="32" rx="5" class="s-green f-green" stroke-width="2"/><text x="348" y="109" text-anchor="middle" font-size="14" class="t-green">B</text><rect x="392" y="88" width="68" height="32" rx="5" class="s-blue f-blue" stroke-width="2"/><text x="426" y="109" text-anchor="middle" font-size="14" class="t-blue">A</text><rect x="70" y="131" width="400" height="42" rx="6" class="s-gray f-bg" stroke-width="1.5"/><text x="58" y="157" text-anchor="end" font-size="13" class="t-acc">III</text><rect x="80" y="136" width="68" height="32" rx="5" class="s-purple f-purple" stroke-width="2"/><text x="114" y="157" text-anchor="middle" font-size="14" class="t-purple">C</text><rect x="158" y="136" width="68" height="32" rx="5" class="s-green f-green" stroke-width="2"/><text x="192" y="157" text-anchor="middle" font-size="14" class="t-green">B</text><rect x="236" y="136" width="68" height="32" rx="5" class="s-blue f-blue" stroke-width="2"/><text x="270" y="157" text-anchor="middle" font-size="14" class="t-blue">A</text><rect x="314" y="136" width="68" height="32" rx="5" class="s-red f-red" stroke-width="2"/><text x="348" y="157" text-anchor="middle" font-size="14" class="t-red">E</text><rect x="392" y="136" width="68" height="32" rx="5" class="s-amber f-amber" stroke-width="2"/><text x="426" y="157" text-anchor="middle" font-size="14" class="t-amber">D</text><rect x="70" y="179" width="400" height="42" rx="6" class="s-gray f-bg" stroke-width="1.5"/><text x="58" y="205" text-anchor="end" font-size="13" class="t-acc">IV</text><rect x="80" y="184" width="68" height="32" rx="5" class="s-blue f-blue" stroke-width="2"/><text x="114" y="205" text-anchor="middle" font-size="14" class="t-blue">A</text><rect x="158" y="184" width="68" height="32" rx="5" class="s-amber f-amber" stroke-width="2"/><text x="192" y="205" text-anchor="middle" font-size="14" class="t-amber">D</text><rect x="236" y="184" width="68" height="32" rx="5" class="s-red f-red" stroke-width="2"/><text x="270" y="205" text-anchor="middle" font-size="14" class="t-red">E</text><rect x="314" y="184" width="68" height="32" rx="5" class="s-purple f-purple" stroke-width="2"/><text x="348" y="205" text-anchor="middle" font-size="14" class="t-purple">C</text><rect x="392" y="184" width="68" height="32" rx="5" class="s-green f-green" stroke-width="2"/><text x="426" y="205" text-anchor="middle" font-size="14" class="t-green">B</text><path d="M495,40 L495,215" class="s-teal" stroke-width="3"/><path d="M495,225 l-7,-12 l14,0 z" class="d-teal"/><text x="490" y="36" text-anchor="end" font-size="11" class="t-teal">fertile</text><text x="12" y="244" font-size="11" class="t-mute">units inside a block are alike; block differences leave the error SS</text></svg>
<div class="cards">
<div class="card2 green"><b>Advantages (slides)</b>Simple layout. Controls the variability of the experimental units and gives every treatment an equal chance (each meets every block once). More precise than CRD when blocks really differ. Analysis is simple.</div>
<div class="card2 red"><b>Disadvantages</b>Not suitable for a large number of treatments (slides): big blocks stop being homogeneous. Missing observations need special estimation. Assumes no treatment x block interaction.</div>
</div>
<div class="box tip"><p class="t">How to spot the blocks in a printed layout (FAT Q10 trap)</p><p>A block is the line (row or column) that contains <b>every treatment exactly once</b>. In FAT F1 Q10 the rows were C A B A / A B C C / B C A B, which repeat letters, so the four <b>columns</b> (C A B, A B C, B C A, A C B) are the blocks. Rewrite the data as a treatments x blocks table before doing anything else.</p></div>

<h2>2. Model, hypotheses and the ANOVA table</h2>
<div class="box formula"><p class="t">Model (slides)</p>
$$y_{ij}=\mu+\alpha_i+\beta_j+\varepsilon_{ij},\qquad 1\le i\le a,\ 1\le j\le b$$
<p>$a$ = number of treatments, $b$ = number of blocks, $\mu$ = grand mean, $\alpha_i$ = effect of the $i$-th treatment, $\beta_j$ = effect of the $j$-th block, $\varepsilon_{ij}$ independent $N(0,\sigma^2)$.</p>
<p>$H_\alpha:\alpha_1=\cdots=\alpha_a=0$ (treatments equal) and $H_\beta:\beta_1=\cdots=\beta_b=0$ (blocks homogeneous).</p></div>
<div class="box formula"><p class="t">Computing formulas</p>
$$\text{C.F.}=\frac{G^2}{ab},\quad \text{TSS}=\sum_i\sum_j y_{ij}^2-\text{C.F.},\quad \text{SST}=\frac{\sum_i T_i^2}{b}-\text{C.F.},\quad \text{SSB}=\frac{\sum_j B_j^2}{a}-\text{C.F.}$$
$$\text{SSE}=\text{TSS}-(\text{SST}+\text{SSB})$$
<div class="tw"><table>
<tr><th class="l">Source</th><th>df</th><th>SS</th><th>MS</th><th>F</th><th>Table value</th></tr>
<tr><td class="l">Treatments</td><td>$a-1$</td><td>SST</td><td>$\text{MST}=\frac{\text{SST}}{a-1}$</td><td>$F_T=\frac{\text{MST}}{\text{MSE}}$</td><td>$F_\alpha(a-1,(a-1)(b-1))$</td></tr>
<tr><td class="l">Blocks</td><td>$b-1$</td><td>SSB</td><td>$\text{MSB}=\frac{\text{SSB}}{b-1}$</td><td>$F_B=\frac{\text{MSB}}{\text{MSE}}$</td><td>$F_\alpha(b-1,(a-1)(b-1))$</td></tr>
<tr><td class="l">Error (residual)</td><td>$(a-1)(b-1)$</td><td>SSE</td><td>$\text{MSE}=\frac{\text{SSE}}{(a-1)(b-1)}$</td><td></td><td></td></tr>
<tr class="hl"><td class="l">Total</td><td>$ab-1$</td><td>TSS</td><td></td><td></td><td></td></tr>
</table></div>
<p>If $F_T&lt;F_\alpha$ accept $H_\alpha$; if $F_B&lt;F_\alpha$ accept $H_\beta$. Your slides write $Q_1$ = SST, $Q_2$ = SSB, $Q_3$ = SSE, TSS $=Q_1+Q_2+Q_3$ (the textbook pages in your slides call the row factor $Q_1$; always label which is which).</p></div>
<div class="box tip"><p class="t">Divisor rule</p><p>"Square each total and divide by the number of observations that make it up." A treatment total adds $b$ observations (one per block), so divide by $b$; a block total adds $a$ observations, so divide by $a$. This one rule covers CRD, RBD and LSD.</p></div>

<div class="steps">
<div class="st"><b>1.</b> Identify treatments and blocks; rewrite as an $a\times b$ table (treatments in rows, blocks in columns, or vice versa, but label it).</div>
<div class="st"><b>2.</b> Code if the numbers are large (subtract a central value). Row totals, column totals, $G$.</div>
<div class="st"><b>3.</b> C.F., $\sum\sum y^2$, TSS.</div>
<div class="st"><b>4.</b> SST from row totals, SSB from column totals, SSE by subtraction.</div>
<div class="st"><b>5.</b> Table with df $a-1$, $b-1$, $(a-1)(b-1)$; two F ratios against the SAME MSE (invert with swapped df if an F is below 1).</div>
<div class="st"><b>6.</b> Two table values, two decisions, two conclusions in words.</div>
</div>

<div class="wex"><p class="lab">Worked example 1 (FAT F1 Q10, November 2026; in your class slides)</p>
<p class="q">Three varieties of a crop are tested in a randomised block design with four replications. The layout and yields (kg) are given below. Analyse for significance.</p>
<div class="tw"><table><tr><td>C48</td><td>A51</td><td>B52</td><td>A49</td></tr><tr><td>A47</td><td>B49</td><td>C52</td><td>C51</td></tr><tr><td>B49</td><td>C53</td><td>A49</td><td>B50</td></tr></table></div>
<p class="sol">Solution</p>
<ol><li>Each column contains A, B, C once, so the columns are the 4 blocks. Rewrite and code $u=y-50$:
<div class="tw"><table><tr><th>Block</th><th>A</th><th>B</th><th>C</th><th>$B_j$</th><th>$\sum u^2$</th></tr><tr><td>1</td><td>$-3$</td><td>$-1$</td><td>$-2$</td><td>$-6$</td><td>14</td></tr><tr><td>2</td><td>1</td><td>$-1$</td><td>3</td><td>3</td><td>11</td></tr><tr><td>3</td><td>$-1$</td><td>2</td><td>2</td><td>3</td><td>9</td></tr><tr><td>4</td><td>$-1$</td><td>0</td><td>1</td><td>0</td><td>2</td></tr><tr class="hl"><td>$T_i$</td><td>$-4$</td><td>0</td><td>4</td><td>$G=0$</td><td>36</td></tr></table></div></li>
<li>C.F. $=0^2/12=0$; TSS $=36-0=36$.</li>
<li>SS(varieties) $=\frac{16+0+16}{4}-0=8$; SS(blocks) $=\frac{36+9+9+0}{3}-0=18$; SSE $=36-8-18=10$.</li>
<li>MS: varieties $8/2=4$; blocks $18/3=6$; error $10/6=1.667$. $F_V=4/1.667=2.40$; $F_B=6/1.667=3.60$.</li>
<li>$F_{0.05}(2,6)=5.14$ and $F_{0.05}(3,6)=4.76$. Both calculated values are smaller.</li></ol>
<div class="tw"><table><tr><th class="l">Source</th><th>SS</th><th>df</th><th>MS</th><th>F</th><th>$F_{0.05}$</th></tr><tr><td class="l">Blocks</td><td>18</td><td>3</td><td>6</td><td>3.60</td><td>4.76</td></tr><tr><td class="l">Varieties</td><td>8</td><td>2</td><td>4</td><td>2.40</td><td>5.14</td></tr><tr><td class="l">Residual</td><td>10</td><td>6</td><td>1.667</td><td></td><td></td></tr><tr><td class="l">Total</td><td>36</td><td>11</td><td></td><td></td><td></td></tr></table></div>
<p class="ans">Answer: neither the blocks nor the varieties differ significantly at 5%.</p></div>
<svg class="fig" viewBox="0 0 540 190" role="img" aria-label="FAT Q10 data: analysed as an RBD, total SS 36 splits into varieties 8, blocks 18 and error 10 with 6 df, MSE 1.67. Analysed wrongly as a CRD the block SS stays in error: error 28 on 9 df, MSE 3.11."><text x="270" y="18" text-anchor="middle" font-size="13" class="t-acc">What blocking buys you (FAT Q10 data, TSS = 36)</text><text x="12" y="39" font-size="12" class="t-acc">RBD: blocks removed, MSE = 10/6 = 1.67</text><rect x="40" y="45" width="96" height="34" class="s-blue f-blue" stroke-width="1.5"/><text x="88" y="67" text-anchor="middle" font-size="12" class="t-blue">SST 8</text><rect x="136" y="45" width="216" height="34" class="s-green f-green" stroke-width="1.5"/><text x="244" y="67" text-anchor="middle" font-size="12" class="t-green">SSB 18</text><rect x="352" y="45" width="120" height="34" class="s-amber f-amber" stroke-width="1.5"/><text x="412" y="67" text-anchor="middle" font-size="12" class="t-amber">SSE 10</text><text x="12" y="114" font-size="12" class="t-acc">same data as CRD: MSE = 28/9 = 3.11</text><rect x="40" y="120" width="96" height="34" class="s-blue f-blue" stroke-width="1.5"/><text x="88" y="142" text-anchor="middle" font-size="12" class="t-blue">SST 8</text><rect x="136" y="120" width="336" height="34" class="s-amber f-amber" stroke-width="1.5"/><text x="304" y="142" text-anchor="middle" font-size="12" class="t-amber">SSE 28 (blocks + error)</text></svg>

<div class="wex"><p class="lab">Worked example 2 (your tutorial worksheet Q2: algorithms under three loads)</p>
<p class="q">Four algorithms A1-A4 were run under three system-load conditions (blocks I low, II medium, III high). Execution times (ms): Block I: 45, 40, 50, 42; Block II: 48, 44, 53, 46; Block III: 52, 47, 56, 50 (for A1, A2, A3, A4). Using the coding $u=y-50$, test at 5% whether (1) the algorithms differ, (2) the load conditions differ.</p>
<p class="sol">Solution</p>
<ol><li>Coded table (rows = algorithms, columns = blocks I, II, III): A1: $-5,-2,2$ ($T=-5$); A2: $-10,-6,-3$ ($T=-19$); A3: $0,3,6$ ($T=9$); A4: $-8,-4,0$ ($T=-12$). Block totals: $-23,-9,5$. $G=-27$, $a=4$, $b=3$.</li>
<li>C.F. $=729/12=60.75$. $\sum u^2=33+145+45+80=303$; TSS $=242.25$.</li>
<li>SST $=\frac{25+361+81+144}{3}-60.75=203.667-60.75=142.917$.</li>
<li>SSB $=\frac{529+81+25}{4}-60.75=158.75-60.75=98.0$.</li>
<li>SSE $=242.25-142.917-98=1.333$ on $3\times2=6$ df; MSE $=0.2222$.</li>
<li>$F_T=\frac{142.917/3}{0.2222}=\frac{47.639}{0.2222}=214.4$ vs $F_{0.05}(3,6)=4.76$; $F_B=\frac{98/2}{0.2222}=220.5$ vs $F_{0.05}(2,6)=5.14$.</li></ol>
<p class="ans">Answer: both are highly significant: the algorithms differ in execution time (A2 fastest, A3 slowest) and so do the load conditions. The tiny MSE shows the effects are almost perfectly additive (each load adds roughly the same time to every algorithm).</p></div>

<div class="wex"><p class="lab">Worked example 3 (from your class slides: tea company salesmen)</p>
<p class="q">A tea company appoints four salesmen A, B, C, D and observes their sales (lakhs) in three seasons. Summer: 36, 36, 21, 35; Winter: 28, 29, 31, 32; Monsoon: 26, 28, 29, 29. (a) Do the salesmen differ significantly in performance? (b) Is there a significant difference between the seasons?</p>
<p class="sol">Solution</p>
<ol><li>Shift the origin to 30: Summer 6, 6, $-9$, 5 (total 8); Winter $-2,-1,1,2$ (0); Monsoon $-4,-2,-1,-1$ ($-8$). Salesmen totals 0, 3, $-9$, 6. $G=0$, $n=12$, C.F. $=0$.</li>
<li>$\sum u^2=56+41+83+30=210$ (by salesmen columns); TSS $=210$.</li>
<li>Seasons (rows, $b=3$ lines of 4): $\frac{64+0+64}{4}=32$. Salesmen (columns of 3): $\frac{0+9+81+36}{3}=42$. SSE $=210-32-42=136$ on 6 df; MSE $=22.667$.</li>
<li>MS seasons $=16$, MS salesmen $=14$, both smaller than MSE, so invert: seasons $F=22.667/16=1.417$ with (6, 2) df; salesmen $F=22.667/14=1.619$ with (6, 3) df.</li>
<li>$F_{0.05}(6,2)=19.33$, $F_{0.05}(6,3)=8.94$: both not significant.</li></ol>
<p class="ans">Answer: no significant difference between the salesmen or between the seasons.</p></div>
<div class="box danger"><p class="t">Slide check</p><p>The slide reports the two F values as 1.4125 and 1.6142. With MSE $=136/6=22.667$ they are $22.667/16=$ <b>1.4167</b> and $22.667/14=$ <b>1.6190</b> (the slide's rounding of MSE drifted). The conclusions are unchanged.</p></div>

<div class="wex"><p class="lab">Worked example 4 (from your class slides: 6 treatments in 4 randomised blocks)</p>
<p class="q">Yields for 6 treatments (numbers in brackets on the slide) in 4 blocks, rearranged by treatment: (1): 24.7, 27.3, 38.5, 28.5; (2): 27.7, 28.8, 39.5, 31.0; (3): 20.6, 22.9, 36.8, 34.9; (4): 16.2, 15.0, 19.6, 14.1; (5): 16.2, 17.0, 15.4, 17.7; (6): 24.9, 22.5, 26.3, 22.6 (blocks 1-4 in that order). Analyse whether the treatments differ and whether the blocks are homogeneous.</p>
<p class="sol">Solution</p>
<ol><li>Treatment totals 119.0, 127.0, 115.2, 64.9, 66.3, 96.3; block totals 130.3, 133.5, 176.1, 148.8; $G=588.7$, $a=6$, $b=4$.</li>
<li>C.F. $=588.7^2/24=14440.32$. $\sum y^2=15789.89$; TSS $=1349.57$.</li>
<li>SST $=\frac{\sum T_i^2}{4}-\text{C.F.}=15360.61-14440.32=920.29$.</li>
<li>SSB $=\frac{\sum B_j^2}{6}-\text{C.F.}=14658.83-14440.32=218.51$.</li>
<li>SSE $=1349.57-920.29-218.51=210.77$ on $5\times3=15$ df; MSE $=14.05$.</li>
<li>$F_T=\frac{184.06}{14.05}=13.10$ vs $F_{0.05}(5,15)=2.90$; $F_B=\frac{72.84}{14.05}=5.18$ vs $F_{0.05}(3,15)=3.29$.</li></ol>
<p class="ans">Answer: reject both hypotheses: the treatments differ significantly and the blocks are not homogeneous (so blocking was worthwhile).</p></div>

<div class="wex"><p class="lab">Worked example 5 (from your class slides: detergents, at the 1% level)</p>
<p class="q">Four detergents were tested for cleaning fuel injectors on 12 tanks of gas spread over 3 engine models. Cleanness readings: A: 45, 43, 51; B: 47, 46, 52; C: 48, 50, 55; D: 42, 37, 49 (engines 1, 2, 3). Treating detergents as treatments and engines as blocks, test at the 1% level whether there are differences in the detergents or in the engines.</p>
<p class="sol">Solution</p>
<ol><li>Detergent totals 139, 145, 153, 128; engine totals 182, 176, 207; $G=565$; C.F. $=565^2/12=26602.083$.</li>
<li>$\sum y^2=26867$; TSS $=264.917$.</li>
<li>SST $=\frac{139^2+145^2+153^2+128^2}{3}-\text{C.F.}=26713-26602.083=110.917$.</li>
<li>SSB $=\frac{182^2+176^2+207^2}{4}-\text{C.F.}=26737.25-26602.083=135.167$.</li>
<li>SSE $=18.833$ on 6 df; MSE $=3.139$.</li>
<li>$F_T=36.972/3.139=11.78$ vs $F_{0.01}(3,6)=9.78$: significant. $F_B=67.583/3.139=21.53$ vs $F_{0.01}(2,6)=10.92$: significant.</li></ol>
<p class="ans">Answer: at the 1% level both the detergents and the engines differ significantly.</p></div>

<div class="tool"><p class="tt">ANOVA calculator <span>RBD: one line per treatment, one column per block (switch design for CRD/LSD)</span></p>
<div class="row"><label>Design <select data-x="ad"><option value="rbd">RBD (rows = treatments, columns = blocks)</option><option value="crd">CRD (one-way)</option><option value="lsd">LSD (cells like A12)</option></select></label><label>$\alpha$ <select data-x="aa"><option value="0.05">5%</option><option value="0.01">1%</option></select></label><label>Code: subtract <input data-x="ac" type="number" value="50" step="any"></label></div>
<textarea data-x="at" rows="5">47 51 49 49
49 49 52 50
48 53 52 51</textarea>
<div class="row"><button class="btn p" data-x="ago">Analyse</button><button class="btn" data-x="ex1">Worksheet Q2</button><button class="btn" data-x="ex2">Tea salesmen</button><button class="btn" data-x="ex3">Detergents (1%)</button></div>
<div class="out" data-x="aout">Each line is one treatment; columns are blocks. Press Analyse.</div></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Taking the printed rows as blocks without checking: a block must contain every treatment once (FAT Q10).</li>
<li>Dividing treatment totals by $a$ instead of $b$ (or block totals by $b$). Use the divisor rule.</li>
<li>Error df written as $ab-a$ or $n-a$ (the CRD value). In RBD it is $(a-1)(b-1)$.</li>
<li>Testing blocks against the treatment MS, or treatments against the total MS. Both F ratios use MSE.</li>
<li>Forgetting the second hypothesis: a 10-mark RBD answer has TWO conclusions.</li>
<li>Using CRD when blocks are obvious (different machines, days, operators, loads): the block variation inflates MSE and can hide real treatment differences.</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">RBD model</div><div class="bk">$y_{ij}=\mu+\alpha_i+\beta_j+\varepsilon_{ij}$</div></div>
<div class="flip"><div class="fr">RBD error df</div><div class="bk">$(a-1)(b-1)$</div></div>
<div class="flip"><div class="fr">SST in RBD</div><div class="bk">$\sum T_i^2/b-\text{C.F.}$ (each treatment total has $b$ values)</div></div>
<div class="flip"><div class="fr">SSB in RBD</div><div class="bk">$\sum B_j^2/a-\text{C.F.}$</div></div>
<div class="flip"><div class="fr">How to spot blocks</div><div class="bk">the lines holding every treatment exactly once</div></div>
<div class="flip"><div class="fr">FAT Q10 result</div><div class="bk">$F_V=2.40&lt;5.14$, $F_B=3.60&lt;4.76$: neither significant</div></div>
<div class="flip"><div class="fr">Worksheet Q2 result</div><div class="bk">$F_T=214.4$, $F_B=220.5$: both significant</div></div>
<div class="flip"><div class="fr">Main RBD disadvantage (slides)</div><div class="bk">not suitable for a large number of treatments</div></div>
<div class="flip"><div class="fr">RBD vs CRD</div><div class="bk">RBD removes block SS from error: smaller MSE, more sensitive test, but fewer error df</div></div>
</div>
`,
  quiz: [
    {q: String.raw`In an RBD with 5 treatments and 4 blocks, the error df is`, o: [String.raw`15`, String.raw`12`, String.raw`19`, String.raw`16`], a: 1, w: String.raw`$(a-1)(b-1)=4\times3=12$.`},
    {q: String.raw`Treatment totals in an RBD with $b$ blocks are divided by`, o: [String.raw`$a$`, String.raw`$b$`, String.raw`$ab$`, String.raw`$a-1$`], a: 1, w: String.raw`Each treatment total adds one observation from each of the $b$ blocks.`},
    {q: String.raw`In the FAT Q10 layout (rows C A B A / A B C C / B C A B), the blocks are`, o: [String.raw`the 3 rows`, String.raw`the 4 columns`, String.raw`the letters`, String.raw`the diagonals`], a: 1, w: String.raw`Rows repeat letters; each column holds A, B, C once.`},
    {q: String.raw`FAT Q10 coded data give TSS = 36, SS(varieties) = 8, SS(blocks) = 18. MSE is`, o: [String.raw`10`, String.raw`1.667`, String.raw`1.111`, String.raw`3.11`], a: 1, w: String.raw`SSE = 10 on 6 df.`},
    {q: String.raw`The varieties F in FAT Q10 is 2.40 with (2, 6) df. Conclusion at 5%:`, o: [String.raw`significant, since 2.40 &gt; 1`, String.raw`not significant, since 2.40 &lt; 5.14`, String.raw`significant, since 2.40 &gt; 2`, String.raw`cannot be decided`], a: 1, w: String.raw`$F_{0.05}(2,6)=5.14$.`},
    {q: String.raw`Which is a disadvantage of RBD listed in your slides?`, o: [String.raw`Complicated layout`, String.raw`Not suitable for a large number of treatments`, String.raw`Cannot test treatments`, String.raw`Needs as many blocks as treatments`], a: 1, w: String.raw`With many treatments the blocks become large and lose homogeneity. Equal numbers of rows, columns and treatments is the LSD requirement.`},
    {q: String.raw`If the blocks in an RBD are in fact all alike, compared with a CRD on the same units the RBD`, o: [String.raw`gains a lot of precision`, String.raw`loses a few error df for nothing`, String.raw`gives a different SST`, String.raw`cannot be analysed`], a: 1, w: String.raw`SSB is then small, and the $b-1$ df spent on blocks are taken from error.`},
    {q: String.raw`Worksheet Q2 coded by $-50$: block totals $-23,-9,5$ with $a=4$ and C.F. = 60.75. SSB is`, o: [String.raw`98`, String.raw`158.75`, String.raw`211.67`, String.raw`49`], a: 0, w: String.raw`$(529+81+25)/4-60.75=158.75-60.75=98$.`},
    {q: String.raw`In the slides' tea-salesmen problem MS(salesmen) = 14 and MSE = 22.667 with 3 and 6 df. Using the inverted ratio:`, o: [String.raw`$F=1.619$ vs $F_{0.05}(6,3)=8.94$, not significant`, String.raw`$F=0.618$ vs $F_{0.05}(3,6)=4.76$, significant`, String.raw`$F=1.619$ vs $F_{0.05}(3,6)$, significant`, String.raw`$F=1.619$ vs 19.33`], a: 0, w: String.raw`Invert and swap df: (6, 3), critical 8.94.`},
    {q: String.raw`Spot the error: "In RBD, $F_B=\text{MSB}/\text{MST}$."`, o: [String.raw`Correct`, String.raw`It should be MSB/MSE`, String.raw`It should be MST/MSB`, String.raw`It should be SSB/SSE`], a: 1, w: String.raw`Every factor is tested against the error mean square.`},
    {q: String.raw`Total df in an RBD with 6 treatments and 4 blocks is`, o: [String.raw`23`, String.raw`24`, String.raw`15`, String.raw`9`], a: 0, w: String.raw`$ab-1=23=5+3+15$.`},
    {q: String.raw`The detergents example is tested at 1%. $F_{0.01}(3,6)$ is`, o: [String.raw`4.76`, String.raw`9.78`, String.raw`10.92`, String.raw`27.91`], a: 1, w: String.raw`4.76 is the 5% value; 10.92 is $F_{0.01}(2,6)$.`},
    {q: String.raw`RBD assumes`, o: [String.raw`interaction between treatments and blocks`, String.raw`additivity: no treatment x block interaction`, String.raw`equal numbers of treatments and blocks`, String.raw`at least two observations per cell`], a: 1, w: String.raw`With one observation per cell the interaction cannot be separated from error, so it must be assumed absent.`},
    {q: String.raw`In an RBD, which statement is TRUE?`, o: [String.raw`Each block contains every treatment exactly once`, String.raw`Treatments are randomised over the whole field`, String.raw`Each treatment appears once in each row and each column`, String.raw`Blocks may have different sizes`], a: 0, w: String.raw`Randomisation is done separately inside each block. Option C describes a Latin square.`},
    {q: String.raw`Machines A-D used by workers 1-5 (one reading each). Machines are treatments, workers blocks. The df pair for machines is`, o: [String.raw`(3, 12)`, String.raw`(4, 12)`, String.raw`(3, 16)`, String.raw`(3, 15)`], a: 0, w: String.raw`$a-1=3$, error $(3)(4)=12$.`}
  ],
  exam: [
    {q: String.raw`Explain the randomised block design: layout, model, advantages and disadvantages, and give its ANOVA table with expressions for all sums of squares. (10 marks)`, m: 10, ans: String.raw`<p><b>Layout (2).</b> The heterogeneous area is divided into $b$ relatively homogeneous blocks of $a$ units; the $a$ treatments are allotted at random within each block, so each block holds every treatment once (draw the slide layout: 5 treatments x 4 blocks).</p><p><b>Model (2).</b> $y_{ij}=\mu+\alpha_i+\beta_j+\varepsilon_{ij}$, errors independent $N(0,\sigma^2)$; additivity assumed.</p><p><b>Advantages / disadvantages (2).</b> Simple layout; controls variability among units, so more precise than CRD; easy analysis. Not suitable for a large number of treatments; missing values need estimation; no interaction allowed.</p><p><b>ANOVA (4).</b> C.F. $=G^2/ab$; TSS $=\sum\sum y^2-$ C.F.; SST $=\sum T_i^2/b-$ C.F.; SSB $=\sum B_j^2/a-$ C.F.; SSE = TSS - SST - SSB. df: $a-1$, $b-1$, $(a-1)(b-1)$, total $ab-1$. $F_T=$ MST/MSE vs $F_\alpha(a-1,(a-1)(b-1))$; $F_B=$ MSB/MSE vs $F_\alpha(b-1,(a-1)(b-1))$.</p>`},
    {q: String.raw`Three varieties of a crop are tested in a randomised block design with four replications. Layout (rows as printed): C48 A51 B52 A49 / A47 B49 C52 C51 / B49 C53 A49 B50. Analyse for significance. (10 marks) [Asked in FAT F1, November 2026, Q10]`, m: 10, ans: String.raw`<ol><li>Columns are the blocks (each has A, B, C once). Variety totals A 196, B 200, C 204; block totals 144, 153, 153, 150; $G=600$. (2)</li><li>Code $u=y-50$: $G=0$, C.F. $=0$, $\sum u^2=36$, TSS $=36$. (2)</li><li>SS varieties $=\frac{16+0+16}{4}=8$; SS blocks $=\frac{36+9+9+0}{3}=18$; SSE $=10$. (2)</li><li>Table: varieties 2 df, MS 4, $F=2.40$; blocks 3 df, MS 6, $F=3.60$; error 6 df, MS 1.667; total 11. (2)</li><li>$F_{0.05}(2,6)=5.14$, $F_{0.05}(3,6)=4.76$: neither significant. The varieties do not differ and the blocks are homogeneous. (2)</li></ol>`},
    {q: String.raw`Four algorithms A1-A4 were run under three load conditions (blocks). Times (ms): Low: 45, 40, 50, 42; Medium: 48, 44, 53, 46; High: 52, 47, 56, 50. Using the coding $u=y-50$, test at 5% whether the algorithms differ and whether the load conditions differ. (10 marks) [your tutorial worksheet, Q2]`, m: 10, ans: String.raw`<ol><li>Coded algorithm totals $-5,-19,9,-12$; load totals $-23,-9,5$; $G=-27$; C.F. $=60.75$.</li><li>$\sum u^2=303$; TSS $=242.25$.</li><li>SST $=611/3-60.75=142.917$; SSB $=635/4-60.75=98$; SSE $=1.333$.</li><li>MST $=47.639$ (3 df); MSB $=49$ (2 df); MSE $=0.2222$ (6 df).</li><li>$F_T=214.4&gt;F_{0.05}(3,6)=4.76$: algorithms differ. $F_B=220.5&gt;F_{0.05}(2,6)=5.14$: loads differ.</li></ol><p><i>Marking: 2 (coding, totals) + 3 (SS) + 2 (table) + 3 (two decisions).</i></p>`},
    {q: String.raw`A tea company appoints four salesmen A, B, C, D and observes their sales (lakhs) in three seasons: Summer 36, 36, 21, 35; Winter 28, 29, 31, 32; Monsoon 26, 28, 29, 29. (a) Do the salesmen differ significantly in performance? (b) Is there a significant difference between the seasons? (10 marks) [from your class slides]`, m: 10, ans: String.raw`<ol><li>Code $u=y-30$; season totals 8, 0, $-8$; salesmen totals 0, 3, $-9$, 6; $G=0$; C.F. $=0$; $\sum u^2=210$.</li><li>SS seasons $=128/4=32$ (2 df, MS 16); SS salesmen $=126/3=42$ (3 df, MS 14); SSE $=136$ (6 df, MS 22.667).</li><li>Both MS are below MSE: seasons $F=22.667/16=1.417$ vs $F_{0.05}(6,2)=19.33$; salesmen $F=22.667/14=1.619$ vs $F_{0.05}(6,3)=8.94$.</li><li>(a) Salesmen do not differ significantly. (b) Seasons do not differ significantly.</li></ol>`},
    {q: String.raw`The following data are the units of production per day of 5 workers on 4 types of machine. Worker 1: 44, 38, 47, 36; 2: 46, 40, 52, 43; 3: 34, 36, 44, 32; 4: 43, 38, 46, 33; 5: 38, 42, 49, 39 (machines A, B, C, D). Test at 5% whether (a) the five workers differ in mean productivity, (b) the mean productivity is the same for the four machines. (10 marks) [exercise in your class slides]`, m: 10, ans: String.raw`<ol><li>Machine totals A 205, B 194, C 238, D 183; worker totals 165, 181, 146, 160, 168; $G=820$; $n=20$; C.F. $=33620$.</li><li>$\sum y^2=34194$; TSS $=574$.</li><li>SS machines $=\frac{205^2+194^2+238^2+183^2}{5}-33620=33958.8-33620=338.8$.</li><li>SS workers $=\frac{165^2+181^2+146^2+160^2+168^2}{4}-33620=33781.5-33620=161.5$.</li><li>SSE $=574-338.8-161.5=73.7$ on 12 df; MSE $=6.142$.</li><li>(a) Workers: MS $=40.375$, $F=6.57&gt;F_{0.05}(4,12)=3.26$: workers differ. (b) Machines: MS $=112.93$, $F=18.39&gt;F_{0.05}(3,12)=3.49$: machines differ.</li></ol>`},
    {q: String.raw`Five doctors each test five treatments for a disease and record the number of days each patient takes to recover. Doctor 1: 10, 14, 23, 18, 20; 2: 11, 15, 24, 17, 21; 3: 9, 12, 20, 16, 19; 4: 8, 13, 17, 17, 20; 5: 12, 15, 19, 15, 22 (treatments 1-5). Discuss the difference between (i) the doctors, (ii) the treatments, at 5%. (10 marks) [from your class slides]`, m: 10, ans: String.raw`<ol><li>Treatment totals 50, 69, 103, 83, 102; doctor totals 85, 88, 76, 75, 83; $G=407$; $n=25$; C.F. $=6625.96$.</li><li>$\sum y^2=7093$; TSS $=467.04$.</li><li>SS treatments $=\frac{50^2+69^2+103^2+83^2+102^2}{5}-6625.96=7032.6-6625.96=406.64$; SS doctors $=\frac{85^2+88^2+76^2+75^2+83^2}{5}-6625.96=6651.8-6625.96=25.84$; SSE $=34.56$ (16 df), MSE $=2.16$.</li><li>Treatments: MS 101.66, $F=47.06&gt;F_{0.05}(4,16)=3.01$: the treatments differ.</li><li>Doctors: MS 6.46, $F=2.99&lt;3.01$: the doctors do not differ significantly (only just; the p-value is about 0.051).</li></ol>`},
    {q: String.raw`Four detergents A-D were tested on 12 tanks of gas over 3 engine models: A 45, 43, 51; B 47, 46, 52; C 48, 50, 55; D 42, 37, 49. Treating detergents as treatments and engines as blocks, obtain the two-way ANOVA table and test at the 1% level. (10 marks) [from your class slides]`, m: 10, ans: String.raw`<p>C.F. $=26602.083$; TSS $=264.917$; SST $=110.917$ (3 df, MS 36.972); SSB $=135.167$ (2 df, MS 67.583); SSE $=18.833$ (6 df, MS 3.139). $F_T=11.78&gt;F_{0.01}(3,6)=9.78$: detergents differ. $F_B=21.53&gt;F_{0.01}(2,6)=10.92$: engines differ.</p>`}
  ],
  init: function (root) {
    var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
    function lgam(x) { var g = [76.18009172947146, -86.50532032941677, 24.01409824083091, -1.231739572450155, 0.1208650973866179e-2, -0.5395239384953e-5]; var y = x, t = x + 5.5; t -= (x + 0.5) * Math.log(t); var s = 1.000000000190015; for (var j = 0; j < 6; j++) { y += 1; s += g[j] / y; } return -t + Math.log(2.5066282746310005 * s / x); }
    function bcf(a, b, x) { var qab = a + b, qap = a + 1, qam = a - 1, c = 1, d = 1 - qab * x / qap, h, m, m2, aa, de; if (Math.abs(d) < 1e-300) d = 1e-300; d = 1 / d; h = d; for (m = 1; m <= 300; m++) { m2 = 2 * m; aa = m * (b - m) * x / ((qam + m2) * (a + m2)); d = 1 + aa * d; if (Math.abs(d) < 1e-300) d = 1e-300; c = 1 + aa / c; if (Math.abs(c) < 1e-300) c = 1e-300; d = 1 / d; h *= d * c; aa = -(a + m) * (qab + m) * x / ((a + m2) * (qap + m2)); d = 1 + aa * d; if (Math.abs(d) < 1e-300) d = 1e-300; c = 1 + aa / c; if (Math.abs(c) < 1e-300) c = 1e-300; d = 1 / d; de = d * c; h *= de; if (Math.abs(de - 1) < 1e-14) break; } return h; }
    function ibeta(a, b, x) { if (x <= 0) return 0; if (x >= 1) return 1; var bt = Math.exp(lgam(a + b) - lgam(a) - lgam(b) + a * Math.log(x) + b * Math.log(1 - x)); return x < (a + 1) / (a + b + 2) ? bt * bcf(a, b, x) / a : 1 - bt * bcf(b, a, 1 - x) / b; }
    function Fcdf(f, d1, d2) { return f <= 0 ? 0 : ibeta(d1 / 2, d2 / 2, d1 * f / (d1 * f + d2)); }
    function Fcrit(al, d1, d2) { var lo = 0, hi = 1, i, mid; while (1 - Fcdf(hi, d1, d2) > al && hi < 1e7) hi *= 2; for (i = 0; i < 100; i++) { mid = (lo + hi) / 2; if (1 - Fcdf(mid, d1, d2) > al) lo = mid; else hi = mid; } return (lo + hi) / 2; }
    function Fpdf(x, d1, d2) { if (x <= 0) return 0; return Math.exp(lgam((d1 + d2) / 2) - lgam(d1 / 2) - lgam(d2 / 2) + (d1 / 2) * Math.log(d1 / d2) + (d1 / 2 - 1) * Math.log(x) - ((d1 + d2) / 2) * Math.log(1 + d1 * x / d2)); }
    function fx(v, n) { if (!isFinite(v)) return '-'; var s = (Math.abs(v - Math.round(v)) < 1e-9) ? String(Math.round(v)) : v.toFixed(n); return s; }
    function nums(s) { var a = String(s).split(/[\s,;]+/), r = [], i, v; for (i = 0; i < a.length; i++) { if (a[i] === '') continue; v = Number(a[i]); if (!isFinite(v)) return null; r.push(v); } return r; }

    function anovaRun(design, text, alpha, shift) {
      var lines = String(text).split(/\n/).map(function (s) { return s.trim(); }).filter(function (s) { return s.length > 0; });
      var rows = [], i, j, k, letters = [];
      if (!lines.length) return '<p>Type some data first.</p>';
      for (i = 0; i < lines.length; i++) {
        if (design === 'lsd') {
          var cells = lines[i].split(/[\s,;]+/).filter(function (s) { return s.length > 0; }), lr = [], vr = [];
          for (j = 0; j < cells.length; j++) { var mm = /^([A-Za-z])\s*:?\s*(-?[0-9.]+)$/.exec(cells[j]); if (!mm) return '<p>LSD cells must look like A12 or B:7 (letter then number). Problem in line ' + (i + 1) + '.</p>'; lr.push(mm[1].toUpperCase()); vr.push(Number(mm[2]) - shift); }
          letters.push(lr); rows.push(vr);
        } else { var r = nums(lines[i]); if (!r || !r.length) return '<p>Line ' + (i + 1) + ' has something that is not a number.</p>'; rows.push(r.map(function (v) { return v - shift; })); }
      }
      var all = [], G = 0, raw = 0;
      rows.forEach(function (r) { r.forEach(function (v) { all.push(v); G += v; raw += v * v; }); });
      var N = all.length, CF = G * G / N, TSS = raw - CF, src = [], h = '', dfe, SSE;
      function tot(a) { var s = 0; a.forEach(function (v) { s += v; }); return s; }
      if (design === 'crd') {
        if (rows.length < 2) return '<p>Need at least 2 treatments (lines).</p>';
        var SST = 0; rows.forEach(function (r) { SST += tot(r) * tot(r) / r.length; }); SST -= CF;
        dfe = N - rows.length; if (dfe < 1) return '<p>Need more observations than treatments.</p>';
        SSE = TSS - SST; src.push(['Treatments', SST, rows.length - 1]);
        h += '<p>Treatment totals $T_i$: ' + rows.map(function (r) { return fx(tot(r), 2) + ' (r=' + r.length + ')'; }).join(', ') + '</p>';
      } else {
        var a = rows.length, b = rows[0].length;
        for (i = 0; i < a; i++) if (rows[i].length !== b) return '<p>Every line must have the same number of values (' + b + ').</p>';
        if (a < 2 || b < 2) return '<p>Need at least a 2 x 2 table.</p>';
        var Ri = rows.map(tot), Cj = [];
        for (j = 0; j < b; j++) { var s = 0; for (i = 0; i < a; i++) s += rows[i][j]; Cj.push(s); }
        var SSR = 0, SSC = 0; Ri.forEach(function (v) { SSR += v * v / b; }); Cj.forEach(function (v) { SSC += v * v / a; }); SSR -= CF; SSC -= CF;
        if (design === 'rbd') {
          dfe = (a - 1) * (b - 1); SSE = TSS - SSR - SSC;
          src.push(['Treatments (rows)', SSR, a - 1]); src.push(['Blocks (columns)', SSC, b - 1]);
          h += '<p>Row (treatment) totals: ' + Ri.map(function (v) { return fx(v, 2); }).join(', ') + '. Column (block) totals: ' + Cj.map(function (v) { return fx(v, 2); }).join(', ') + '</p>';
        } else {
          if (a !== b) return '<p>A Latin square needs m lines of m cells.</p>';
          if (a < 3) return '<p>Use at least a 3 x 3 square (a 2 x 2 square leaves 0 error df).</p>';
          var Tk = {}, keys;
          for (i = 0; i < a; i++) for (j = 0; j < a; j++) { Tk[letters[i][j]] = (Tk[letters[i][j]] || 0) + rows[i][j]; }
          keys = Object.keys(Tk).sort();
          if (keys.length !== a) return '<p>Found ' + keys.length + ' different letters; a ' + a + ' x ' + a + ' square needs exactly ' + a + '.</p>';
          for (k = 0; k < keys.length; k++) { var cr = 0, cc = 0; for (i = 0; i < a; i++) for (j = 0; j < a; j++) { if (letters[i][j] === keys[k]) cr++; } if (cr !== a) return '<p>Letter ' + keys[k] + ' appears ' + cr + ' times; each must appear once per row and column.</p>'; }
          for (i = 0; i < a; i++) { var seenR = {}, seenC = {}; for (j = 0; j < a; j++) { if (seenR[letters[i][j]]) return '<p>Row ' + (i + 1) + ' repeats a letter, so this is not a Latin square.</p>'; seenR[letters[i][j]] = 1; if (seenC[letters[j][i]]) return '<p>Column ' + (i + 1) + ' repeats a letter, so this is not a Latin square.</p>'; seenC[letters[j][i]] = 1; } }
          var SSK = 0; keys.forEach(function (q) { SSK += Tk[q] * Tk[q] / a; }); SSK -= CF;
          dfe = (a - 1) * (a - 2); SSE = TSS - SSR - SSC - SSK;
          src.push(['Rows', SSR, a - 1]); src.push(['Columns', SSC, a - 1]); src.push(['Treatments (letters)', SSK, a - 1]);
          h += '<p>Row totals: ' + Ri.map(function (v) { return fx(v, 2); }).join(', ') + '. Column totals: ' + Cj.map(function (v) { return fx(v, 2); }).join(', ') + '. Letter totals: ' + keys.map(function (q) { return q + ' ' + fx(Tk[q], 2); }).join(', ') + '</p>';
        }
      }
      if (Math.abs(SSE) < 1e-9) SSE = 0;
      var MSE = SSE / dfe;
      h = (shift ? '<p>Coded data: ' + shift + ' subtracted from every value (no SS changes).</p>' : '') + h;
      h += '<p>$G=' + fx(G, 2) + '$, $N=' + N + '$, $CF=G^2/N=' + fx(CF, 4) + '$, $\\sum x^2=' + fx(raw, 4) + '$, $TSS=' + fx(TSS, 4) + '$</p>';
      h += '<div class="tw"><table><tr><th class="l">Source</th><th>SS</th><th>df</th><th>MS</th><th>F</th><th>F crit (' + (alpha * 100) + '%)</th><th>Decision</th></tr>';
      src.forEach(function (s) {
        var ms = s[1] / s[2], F = MSE > 0 ? ms / MSE : Infinity, d1 = s[2], d2 = dfe, txt, crit, cls;
        if (MSE <= 0) { h += '<tr><td class="l">' + s[0] + '</td><td>' + fx(s[1], 4) + '</td><td>' + d1 + '</td><td>' + fx(ms, 4) + '</td><td>-</td><td>-</td><td>error SS is 0</td></tr>'; return; }
        if (F >= 1) { crit = Fcrit(alpha, d1, d2); txt = 'F(' + d1 + ',' + d2 + ')'; }
        else { crit = Fcrit(alpha, d2, d1); txt = 'MSE/MS = ' + fx(1 / F, 3) + ' vs F(' + d2 + ',' + d1 + ')'; }
        var sig = F >= 1 && F > crit; cls = sig ? 'g' : 'r';
        h += '<tr><td class="l">' + s[0] + '</td><td>' + fx(s[1], 4) + '</td><td>' + d1 + '</td><td>' + fx(ms, 4) + '</td><td>' + fx(F, 4) + '</td><td>' + fx(crit, 3) + ' <small>' + txt + '</small></td><td class="' + cls + '">' + (sig ? 'significant: reject H0' : 'not significant') + '</td></tr>';
      });
      h += '<tr><td class="l">Error</td><td>' + fx(SSE, 4) + '</td><td>' + dfe + '</td><td>' + fx(MSE, 4) + '</td><td></td><td></td><td></td></tr>';
      h += '<tr><td class="l">Total</td><td>' + fx(TSS, 4) + '</td><td>' + (N - 1) + '</td><td></td><td></td><td></td><td></td></tr></table></div>';
      src.forEach(function (s) { if (MSE > 0) { var F = s[1] / s[2] / MSE; if (F >= 1) h += '<p>' + s[0] + ': p-value = ' + (1 - Fcdf(F, s[2], dfe)).toFixed(4) + '</p>'; } });
      return h;
    }

    function go() { var o = q('aout'); o.innerHTML = anovaRun(q('ad').value, q('at').value, Number(q('aa').value), Number(q('ac').value) || 0); if (window.renderMath) window.renderMath(o); }
    function load(d, txt, c, al) { q('ad').value = d; q('at').value = txt; q('ac').value = c; q('aa').value = al; go(); }
    q('ago').addEventListener('click', go);
    q('ex1').addEventListener('click', function () { load('rbd', '45 48 52\n40 44 47\n50 53 56\n42 46 50', 50, '0.05'); });
    q('ex2').addEventListener('click', function () { load('rbd', '36 28 26\n36 29 28\n21 31 29\n35 32 29', 30, '0.05'); });
    q('ex3').addEventListener('click', function () { load('rbd', '45 43 51\n47 46 52\n48 50 55\n42 37 49', 0, '0.01'); });
    go();
  }
});

COURSE.lessons.push({
  id: 'm5-5',
  mod: 5,
  title: 'Latin Square Design (LSD): layout and analysis',
  min: 45,
  hy: true,
  html: String.raw`
<p class="lead">A Latin square design controls TWO nuisance factors at once: it arranges the units in $m$ rows and $m$ columns and applies $m$ treatments so that each treatment appears once in every row and once in every column. The analysis is a three-way split of the total variation into rows, columns and treatments, plus error.</p>

<h2>1. Layout (from your class slides)</h2>
<div class="box def"><p class="t">Latin square design</p>
<p>LSD is used to eliminate the effects of <b>two</b> extraneous sources of variability. An $n\times n$ Latin square is a square array of $n$ distinct letters, each letter appearing once and only once in each row and each column. With four treatments A, B, C, D, each applied once in each row and each column, one layout is the square below.</p></div>
<svg class="fig" viewBox="0 0 540 300" role="img" aria-label="4 by 4 Latin square from the slides: rows A B C D, B C D A, C D A B, D A B C. Every letter appears once in each row and once in each column. Arrows show two nuisance gradients: one down the rows (soil fertility) and one across the columns (moisture)."><text x="270" y="18" text-anchor="middle" font-size="13" class="t-acc">4 x 4 Latin square: each letter once in every row and every column</text><rect x="150" y="60" width="58" height="48" rx="5" class="s-blue f-blue" stroke-width="2"/><text x="179" y="90" text-anchor="middle" font-size="16" class="t-blue">A</text><rect x="212" y="60" width="58" height="48" rx="5" class="s-green f-green" stroke-width="2"/><text x="241" y="90" text-anchor="middle" font-size="16" class="t-green">B</text><rect x="274" y="60" width="58" height="48" rx="5" class="s-purple f-purple" stroke-width="2"/><text x="303" y="90" text-anchor="middle" font-size="16" class="t-purple">C</text><rect x="336" y="60" width="58" height="48" rx="5" class="s-amber f-amber" stroke-width="2"/><text x="365" y="90" text-anchor="middle" font-size="16" class="t-amber">D</text><text x="140" y="89" text-anchor="end" font-size="12" class="t-mute">row 1</text><rect x="150" y="112" width="58" height="48" rx="5" class="s-green f-green" stroke-width="2"/><text x="179" y="142" text-anchor="middle" font-size="16" class="t-green">B</text><rect x="212" y="112" width="58" height="48" rx="5" class="s-purple f-purple" stroke-width="2"/><text x="241" y="142" text-anchor="middle" font-size="16" class="t-purple">C</text><rect x="274" y="112" width="58" height="48" rx="5" class="s-amber f-amber" stroke-width="2"/><text x="303" y="142" text-anchor="middle" font-size="16" class="t-amber">D</text><rect x="336" y="112" width="58" height="48" rx="5" class="s-blue f-blue" stroke-width="2"/><text x="365" y="142" text-anchor="middle" font-size="16" class="t-blue">A</text><text x="140" y="141" text-anchor="end" font-size="12" class="t-mute">row 2</text><rect x="150" y="164" width="58" height="48" rx="5" class="s-purple f-purple" stroke-width="2"/><text x="179" y="194" text-anchor="middle" font-size="16" class="t-purple">C</text><rect x="212" y="164" width="58" height="48" rx="5" class="s-amber f-amber" stroke-width="2"/><text x="241" y="194" text-anchor="middle" font-size="16" class="t-amber">D</text><rect x="274" y="164" width="58" height="48" rx="5" class="s-blue f-blue" stroke-width="2"/><text x="303" y="194" text-anchor="middle" font-size="16" class="t-blue">A</text><rect x="336" y="164" width="58" height="48" rx="5" class="s-green f-green" stroke-width="2"/><text x="365" y="194" text-anchor="middle" font-size="16" class="t-green">B</text><text x="140" y="193" text-anchor="end" font-size="12" class="t-mute">row 3</text><rect x="150" y="216" width="58" height="48" rx="5" class="s-amber f-amber" stroke-width="2"/><text x="179" y="246" text-anchor="middle" font-size="16" class="t-amber">D</text><rect x="212" y="216" width="58" height="48" rx="5" class="s-blue f-blue" stroke-width="2"/><text x="241" y="246" text-anchor="middle" font-size="16" class="t-blue">A</text><rect x="274" y="216" width="58" height="48" rx="5" class="s-green f-green" stroke-width="2"/><text x="303" y="246" text-anchor="middle" font-size="16" class="t-green">B</text><rect x="336" y="216" width="58" height="48" rx="5" class="s-purple f-purple" stroke-width="2"/><text x="365" y="246" text-anchor="middle" font-size="16" class="t-purple">C</text><text x="140" y="245" text-anchor="end" font-size="12" class="t-mute">row 4</text><text x="179" y="54" text-anchor="middle" font-size="12" class="t-mute">col 1</text><text x="241" y="54" text-anchor="middle" font-size="12" class="t-mute">col 2</text><text x="303" y="54" text-anchor="middle" font-size="12" class="t-mute">col 3</text><text x="365" y="54" text-anchor="middle" font-size="12" class="t-mute">col 4</text><path d="M60,60 L60,255" class="s-teal" stroke-width="3"/><path d="M60,265 l-7,-12 l14,0 z" class="d-teal"/><text x="60" y="285" text-anchor="middle" font-size="11" class="t-teal">fertility</text><path d="M150,275 L390,275" class="s-red" stroke-width="3"/><path d="M400,275 l-12,-7 l0,14 z" class="d-red"/><text x="410" y="279" font-size="11" class="t-red">moisture</text><text x="270" y="296" text-anchor="middle" font-size="11" class="t-mute">rows absorb one nuisance factor, columns the other, letters are the treatments</text></svg>
<div class="cards">
<div class="card2 green"><b>Advantages (slides)</b>Controls more of the variation than RBD (two directions instead of one). The analysis is simple. Even with missing data the analysis remains relatively simple.</div>
<div class="card2 red"><b>Disadvantage (slides)</b>It cannot be applied to all experiments: the numbers of rows, columns and treatments must all be equal. For $m\le3$ the error df is tiny (a 3 x 3 square has only 2), and for $m&gt;10$ or so the square becomes too large to stay homogeneous. Assumes no interactions.</div>
</div>
<div class="tw"><table>
<tr><th>$m$</th><th>3</th><th>4</th><th>5</th><th>6</th><th>8</th></tr>
<tr><td>units $m^2$</td><td>9</td><td>16</td><td>25</td><td>36</td><td>64</td></tr>
<tr class="hl"><td>error df $(m-1)(m-2)$</td><td class="r">2</td><td class="y">6</td><td>12</td><td>20</td><td>42</td></tr>
<tr><td>$F_{0.05}(m-1,\text{error df})$</td><td>19.00</td><td>4.76</td><td>3.26</td><td>2.71</td><td>2.24</td></tr>
</table></div>

<h3>How to randomise a Latin square</h3>
<div class="steps">
<div class="st"><b>1.</b> Write a standard square: first row A B C D, each later row shifted one place (A B C D / B C D A / C D A B / D A B C), exactly as on your slide.</div>
<div class="st"><b>2.</b> Shuffle the rows at random (any order of the 4 rows is still a Latin square).</div>
<div class="st"><b>3.</b> Shuffle the columns at random.</div>
<div class="st"><b>4.</b> Assign the treatments to the letters at random. The result is a randomly chosen Latin square; use the generator below to see examples.</div>
</div>

<h2>2. Model, hypotheses and ANOVA table</h2>
<div class="box formula"><p class="t">Model (slides)</p>
$$y_{ijk}=\mu+\alpha_i+\beta_j+\gamma_k+\varepsilon_{ijk},\qquad i,j,k=1,2,\dots,m$$
<p>$y_{ijk}$ = yield from the $i$-th row and $j$-th column receiving the $k$-th treatment; $\mu$ grand mean; $\alpha_i$ row effect; $\beta_j$ column effect; $\gamma_k$ treatment effect; $\varepsilon_{ijk}$ independent $N(0,\sigma^2)$. Only $m^2$ of the $m^3$ combinations $(i,j,k)$ occur.</p>
<p>$H_R:\alpha_i=0\ \forall i$; &nbsp; $H_C:\beta_j=0\ \forall j$; &nbsp; $H_T:\gamma_k=0\ \forall k$.</p></div>
<div class="box formula"><p class="t">Computing formulas ($m$ = number of rows = columns = treatments)</p>
$$\text{C.F.}=\frac{G^2}{m^2},\quad \text{SSR}=\frac{\sum R_i^2}{m}-\text{C.F.},\quad \text{SSC}=\frac{\sum C_j^2}{m}-\text{C.F.},\quad \text{SST}=\frac{\sum T_k^2}{m}-\text{C.F.}$$
$$\text{TSS}=\sum\sum y_{ij}^2-\text{C.F.},\qquad \text{SSE}=\text{TSS}-(\text{SSR}+\text{SSC}+\text{SST})$$
<div class="tw"><table>
<tr><th class="l">Source</th><th>df</th><th>SS</th><th>MS</th><th>F</th></tr>
<tr><td class="l">Rows</td><td>$m-1$</td><td>SSR</td><td>MSR = SSR/$(m-1)$</td><td>$F_R$ = MSR/MSE</td></tr>
<tr><td class="l">Columns</td><td>$m-1$</td><td>SSC</td><td>MSC = SSC/$(m-1)$</td><td>$F_C$ = MSC/MSE</td></tr>
<tr><td class="l">Treatments</td><td>$m-1$</td><td>SST</td><td>MST = SST/$(m-1)$</td><td>$F_T$ = MST/MSE</td></tr>
<tr><td class="l">Error</td><td>$(m-1)(m-2)$</td><td>SSE</td><td>MSE = SSE/$((m-1)(m-2))$</td><td></td></tr>
<tr class="hl"><td class="l">Total</td><td>$m^2-1$</td><td>TSS</td><td></td><td></td></tr>
</table></div>
<p>If $F_R&lt;F_\alpha(m-1,(m-1)(m-2))$ accept $H_R$; the same table value is used for $H_C$ and $H_T$. Check of df: $(m^2-1)=3(m-1)+(m-1)(m-2)$.</p></div>
<div class="box tip"><p class="t">Exam layout for LSD</p><p>Draw the square with row totals at the right and column totals at the bottom, then make a separate small table of the letter (treatment) totals: collect every A, every B, ... This third set of totals is the one students forget.</p></div>

<div class="wex"><p class="lab">Worked example 1 (from your class slides: set up the ANOVA for a 4 x 4 Latin square)</p>
<div class="tw"><table><tr><th></th><th>col 1</th><th>col 2</th><th>col 3</th><th>col 4</th><th>$R_i$</th></tr><tr><td>row 1</td><td>A 12</td><td>C 19</td><td>B 10</td><td>D 8</td><td>49</td></tr><tr><td>row 2</td><td>C 18</td><td>B 12</td><td>D 6</td><td>A 7</td><td>43</td></tr><tr><td>row 3</td><td>B 22</td><td>D 10</td><td>A 5</td><td>C 21</td><td>58</td></tr><tr><td>row 4</td><td>D 12</td><td>A 7</td><td>C 27</td><td>B 17</td><td>63</td></tr><tr class="hl"><td>$C_j$</td><td>64</td><td>48</td><td>48</td><td>53</td><td>$G=213$</td></tr></table></div>
<p class="sol">Solution</p>
<ol><li>Treatment totals: A $=12+7+5+7=31$; B $=10+12+22+17=61$; C $=19+18+21+27=85$; D $=8+6+10+12=36$ (sum 213, check).</li>
<li>C.F. $=213^2/16=2835.5625$. $\sum y^2=3483$; TSS $=647.4375$.</li>
<li>SSR $=\frac{49^2+43^2+58^2+63^2}{4}-\text{C.F.}=2895.75-2835.5625=60.1875$.</li>
<li>SSC $=\frac{64^2+48^2+48^2+53^2}{4}-\text{C.F.}=2878.25-2835.5625=42.6875$.</li>
<li>SST $=\frac{31^2+61^2+85^2+36^2}{4}-\text{C.F.}=3300.75-2835.5625=465.1875$.</li>
<li>SSE $=647.4375-60.1875-42.6875-465.1875=79.375$ on $3\times2=6$ df; MSE $=13.2292$.</li>
<li>$F_R=20.0625/13.2292=1.517$; $F_C=14.2292/13.2292=1.076$; $F_T=155.0625/13.2292=11.721$. Table value $F_{0.05}(3,6)=4.76$.</li></ol>
<div class="tw"><table><tr><th class="l">Source</th><th>df</th><th>SS</th><th>MS</th><th>F</th><th>$F_{0.05}(3,6)$</th><th>Decision</th></tr><tr><td class="l">Rows</td><td>3</td><td>60.1875</td><td>20.0625</td><td>1.517</td><td>4.76</td><td>accept $H_R$</td></tr><tr><td class="l">Columns</td><td>3</td><td>42.6875</td><td>14.2292</td><td>1.076</td><td>4.76</td><td>accept $H_C$</td></tr><tr><td class="l">Treatments</td><td>3</td><td>465.1875</td><td>155.0625</td><td>11.721</td><td>4.76</td><td class="g">reject $H_T$</td></tr><tr><td class="l">Error</td><td>6</td><td>79.375</td><td>13.2292</td><td></td><td></td><td></td></tr><tr><td class="l">Total</td><td>15</td><td>647.4375</td><td></td><td></td><td></td><td></td></tr></table></div>
<p class="ans">Answer: rows and columns are not significant; the treatments differ significantly (C has the highest total, 85).</p></div>
<svg class="fig" viewBox="0 0 540 135" role="img" aria-label="Slide example: total SS 647.44 split into rows 60.19, columns 42.69, treatments 465.19 and error 79.38."><text x="270" y="18" text-anchor="middle" font-size="13" class="t-acc">Slide 4 x 4 example: TSS = 647.44 split four ways</text><rect x="20" y="35" width="46" height="36" class="s-teal f-teal" stroke-width="1.5"/><text x="43" y="92" text-anchor="middle" font-size="11" class="t-teal">Rows 60.2</text><rect x="66" y="35" width="33" height="36" class="s-red f-red" stroke-width="1.5"/><text x="83" y="108" text-anchor="middle" font-size="11" class="t-red">Cols 42.7</text><rect x="99" y="35" width="359" height="36" class="s-purple f-purple" stroke-width="1.5"/><text x="279" y="58" text-anchor="middle" font-size="11" class="t-purple">Treatments 465.2</text><rect x="459" y="35" width="61" height="36" class="s-amber f-amber" stroke-width="1.5"/><text x="489" y="92" text-anchor="middle" font-size="11" class="t-amber">Error 79.4</text><text x="330" y="128" text-anchor="middle" font-size="11" class="t-mute">df: 3 + 3 + 3 + 6 = 15; MSE = 79.375 / 6 = 13.23</text></svg>

<div class="wex"><p class="lab">Worked example 2 (from your class slides: 3 x 3 square, American history scores)</p>
<p class="q">Scores of 9 students of various ethnic backgrounds (columns: Mexican, German, Polish) and professional interests (rows: Law, Medicine, Engineering), taught by three instructors A, B, C (the letters). Law: A 75, B 86, C 69; Medicine: B 95, C 79, A 86; Engineering: C 70, A 83, B 93. At 5%, test whether (i) ethnic background, (ii) professional interest has an effect on the scores (and the instructors too).</p>
<p class="sol">Solution</p>
<ol><li>Row totals (interest): Law 230, Medicine 260, Engineering 246. Column totals (ethnic): 240, 248, 248. Instructor totals: A $=75+86+83=244$, B $=86+95+93=274$, C $=69+79+70=218$. $G=736$, $m=3$.</li>
<li>C.F. $=736^2/9=60188.444$. $\sum y^2=60882$; TSS $=693.556$.</li>
<li>SSR $=\frac{230^2+260^2+246^2}{3}-\text{C.F.}=60338.667-60188.444=150.222$.</li>
<li>SSC $=\frac{240^2+248^2+248^2}{3}-\text{C.F.}=60202.667-60188.444=14.222$.</li>
<li>SST $=\frac{244^2+274^2+218^2}{3}-\text{C.F.}=60712-60188.444=523.556$.</li>
<li>SSE $=693.556-150.222-14.222-523.556=5.556$ on $2\times1=2$ df; MSE $=2.778$.</li>
<li>$F_R=75.111/2.778=27.04$; $F_C=7.111/2.778=2.56$; $F_T=261.778/2.778=94.24$. $F_{0.05}(2,2)=19.00$.</li></ol>
<p class="ans">Answer: (i) ethnic background (columns): 2.56 &lt; 19, no effect (accept $H_C$). (ii) professional interest (rows): 27.04 &gt; 19, significant effect (reject $H_R$). Instructors: 94.24 &gt; 19, significant (reject $H_T$).</p></div>
<div class="box danger"><p class="t">Slide check</p><p>The slide's table shows F = 27.11, 2.567 and 94.505 and SS(rows) = 150.23. Exact values are 27.04, 2.56, 94.24 and 150.22: the slide divided by a rounded MSE (2.77 instead of 2.778). The decisions (accept $H_C$, reject $H_R$ and $H_T$) are unchanged. Note also how weak a 3 x 3 square is: with 2 error df an F must exceed 19 to be significant.</p></div>

<div class="wex"><p class="lab">Worked example 3 (CS: cache strategies, servers and days)</p>
<p class="q">Four cache strategies A, B, C, D were tested on 4 servers (rows) over 4 days (columns) in a Latin square. Mean response times (ms): Server 1: C 54, A 49, D 56, B 50; Server 2: A 45, D 59, B 47, C 49; Server 3: B 51, C 57, A 48, D 55; Server 4: D 55, B 51, C 48, A 42. Analyse at 5% using the coding $u=y-50$.</p>
<p class="sol">Solution</p>
<ol><li>Coded square: S1: 4, $-1$, 6, 0 ($R=9$); S2: $-5$, 9, $-3$, $-1$ (0); S3: 1, 7, $-2$, 5 (11); S4: 5, 1, $-2$, $-8$ ($-4$). Column totals 5, 16, $-1$, $-4$. Strategy totals A $-16$, B $-1$, C 8, D 25. $G=16$.</li>
<li>C.F. $=16^2/16=16$; $\sum u^2=342$; TSS $=326$.</li>
<li>SSR $=\frac{81+0+121+16}{4}-16=54.5-16=38.5$; SSC $=\frac{25+256+1+16}{4}-16=74.5-16=58.5$; SST $=\frac{256+1+64+625}{4}-16=236.5-16=220.5$.</li>
<li>SSE $=326-38.5-58.5-220.5=8.5$ on 6 df; MSE $=1.4167$.</li>
<li>$F_R=12.833/1.4167=9.06$; $F_C=19.5/1.4167=13.76$; $F_T=73.5/1.4167=51.88$; all exceed $F_{0.05}(3,6)=4.76$.</li></ol>
<p class="ans">Answer: strategies, servers and days all differ significantly. Strategy A is fastest (mean 46 ms) and D slowest (56.25 ms). Because both nuisance factors were real, the LSD kept them out of the error (MSE only 1.42).</p></div>

<div class="wex"><p class="lab">Worked example 4 (is it a Latin square? what are the df?)</p>
<p class="q">A student proposes the layout A B C / B A C / C B A for 3 treatments in 3 rows and 3 columns. Is it a Latin square? If a correct 5 x 5 square is used instead, write the df column of the ANOVA table.</p>
<p class="sol">Solution</p>
<ol><li>Rows are fine (each has A, B, C), but column 3 reads C, C, A: C appears twice and B never. Not a Latin square. A correct one: A B C / B C A / C A B.</li>
<li>For $m=5$: rows 4, columns 4, treatments 4, error $(4)(3)=12$, total 24. Check: $4+4+4+12=24$.</li></ol>
<p class="ans">Answer: not a Latin square (column 3 repeats C); df for 5 x 5: 4, 4, 4, 12, 24.</p></div>

<div class="tool"><p class="tt">Latin square ANOVA <span>one line per row; each cell = treatment letter + value, e.g. A12</span></p>
<div class="row"><label>$\alpha$ <select data-x="aa"><option value="0.05">5%</option><option value="0.01">1%</option></select></label><label>Code: subtract <input data-x="ac" type="number" value="0" step="any"></label></div>
<textarea data-x="at" rows="5">A12 C19 B10 D8
C18 B12 D6 A7
B22 D10 A5 C21
D12 A7 C27 B17</textarea>
<div class="row"><button class="btn p" data-x="ago">Analyse</button><button class="btn" data-x="ex1">3 x 3 history scores</button><button class="btn" data-x="ex2">Cache strategies</button></div>
<div class="out" data-x="aout">Press Analyse.</div></div>

<div class="tool"><p class="tt">Random Latin square generator <span>standard square, then shuffle rows, columns and letters</span></p>
<div class="row"><label>size $m$ <select data-x="gm"><option>3</option><option selected>4</option><option>5</option><option>6</option></select></label><button class="btn p" data-x="gg">Generate</button><button class="btn" data-x="gk">Check it</button></div>
<div class="out" data-x="go">Press Generate.</div></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Forgetting the treatment (letter) totals, or computing them from a row instead of collecting each letter across the square.</li>
<li>Error df as $(m-1)^2$ (that is RBD's) instead of $(m-1)(m-2)$.</li>
<li>Using $m^2$ as the divisor for row/column/treatment totals: each total has $m$ observations, so divide by $m$; only C.F. uses $m^2$.</li>
<li>Calling any square table a Latin square: check every row AND every column.</li>
<li>Choosing a 3 x 3 LSD for a serious experiment: 2 error df give a critical F of 19 (very low power). Replicate the square or use a bigger one.</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">What LSD controls</div><div class="bk">two extraneous sources of variation (rows and columns)</div></div>
<div class="flip"><div class="fr">LSD model</div><div class="bk">$y_{ijk}=\mu+\alpha_i+\beta_j+\gamma_k+\varepsilon_{ijk}$</div></div>
<div class="flip"><div class="fr">LSD error df</div><div class="bk">$(m-1)(m-2)$; 6 for a 4 x 4, 2 for a 3 x 3</div></div>
<div class="flip"><div class="fr">C.F. in LSD</div><div class="bk">$G^2/m^2$</div></div>
<div class="flip"><div class="fr">SS for treatments</div><div class="bk">$\sum T_k^2/m-\text{C.F.}$ with letter totals $T_k$</div></div>
<div class="flip"><div class="fr">LSD disadvantage (slides)</div><div class="bk">cannot be applied to all experiments: rows = columns = treatments</div></div>
<div class="flip"><div class="fr">Slide 4 x 4 result</div><div class="bk">$F_T=11.72&gt;4.76$ (reject); rows 1.52, columns 1.08 (accept)</div></div>
<div class="flip"><div class="fr">$F_{0.05}(2,2)$</div><div class="bk">19.00</div></div>
</div>
`,
  quiz: [
    {q: String.raw`A Latin square design is used to eliminate`, o: [String.raw`one extraneous source of variation`, String.raw`two extraneous sources of variation`, String.raw`all interactions`, String.raw`the need for randomisation`], a: 1, w: String.raw`Rows absorb one nuisance factor and columns another (slides).`},
    {q: String.raw`Error df in a 5 x 5 Latin square is`, o: [String.raw`16`, String.raw`12`, String.raw`20`, String.raw`10`], a: 1, w: String.raw`$(m-1)(m-2)=4\times3=12$.`},
    {q: String.raw`Total df in a 4 x 4 LSD is`, o: [String.raw`15`, String.raw`16`, String.raw`12`, String.raw`9`], a: 0, w: String.raw`$m^2-1=15=3+3+3+6$.`},
    {q: String.raw`In an $m\times m$ LSD the C.F. is`, o: [String.raw`$G^2/m$`, String.raw`$G^2/m^2$`, String.raw`$G^2/m^3$`, String.raw`$G/m^2$`], a: 1, w: String.raw`There are $m^2$ observations.`},
    {q: String.raw`Which layout is a Latin square?`, o: [String.raw`A B C / A B C / A B C`, String.raw`A B C / C A B / B C A`, String.raw`A B C / B A C / C B A`, String.raw`A A B / B C C / C B A`], a: 1, w: String.raw`Only B has each letter once in every row and every column.`},
    {q: String.raw`In the slide 4 x 4 example, the treatment totals are A 31, B 61, C 85, D 36 and C.F. = 2835.5625. SST is`, o: [String.raw`465.19`, String.raw`3300.75`, String.raw`60.19`, String.raw`116.30`], a: 0, w: String.raw`$(961+3721+7225+1296)/4=3300.75$; minus C.F. gives 465.19.`},
    {q: String.raw`Slide 4 x 4: MST = 155.06, MSE = 13.23. $F_T$ and the decision at 5% ($F_{0.05}(3,6)=4.76$):`, o: [String.raw`11.72, reject $H_T$`, String.raw`11.72, accept $H_T$`, String.raw`0.085, accept`, String.raw`1.52, accept`], a: 0, w: String.raw`$155.06/13.23=11.72&gt;4.76$.`},
    {q: String.raw`A 3 x 3 Latin square has error df and 5% critical F (for rows) of`, o: [String.raw`2 and 19.00`, String.raw`4 and 6.94`, String.raw`6 and 5.14`, String.raw`1 and 199.5`], a: 0, w: String.raw`$(2)(1)=2$ error df; $F_{0.05}(2,2)=19.00$.`},
    {q: String.raw`Which is a disadvantage of LSD listed in your slides?`, o: [String.raw`Analysis is complicated`, String.raw`It cannot be applied to all experiments`, String.raw`It controls less variation than RBD`, String.raw`It cannot handle missing data at all`], a: 1, w: String.raw`It needs rows = columns = treatments. The slides say the analysis is simple and still manageable with missing data.`},
    {q: String.raw`In LSD, row totals are divided by`, o: [String.raw`$m^2$`, String.raw`$m$`, String.raw`$m-1$`, String.raw`$(m-1)(m-2)$`], a: 1, w: String.raw`Each row has $m$ observations.`},
    {q: String.raw`Compared with RBD on the same $m^2$ units with rows as blocks, an LSD`, o: [String.raw`removes column variation from error too, at the cost of $m-1$ error df`, String.raw`has more error df`, String.raw`cannot test treatments`, String.raw`needs interactions`], a: 0, w: String.raw`RBD error df $(m-1)^2$; LSD moves $m-1$ of them to columns.`},
    {q: String.raw`Spot the error: "In LSD, SSE = TSS - SSR - SSC."`, o: [String.raw`Correct`, String.raw`SST (treatments) must also be subtracted`, String.raw`SSE = TSS + SSR`, String.raw`SSE = SSR - SSC`], a: 1, w: String.raw`Three factors are removed: rows, columns and treatments.`},
    {q: String.raw`History-score 3 x 3 example: $F_R=27.04$, $F_C=2.56$, $F_T=94.24$ with critical 19.00. Which hypotheses are rejected?`, o: [String.raw`$H_R$ and $H_T$`, String.raw`only $H_T$`, String.raw`all three`, String.raw`only $H_C$`], a: 0, w: String.raw`27.04 and 94.24 exceed 19; 2.56 does not.`},
    {q: String.raw`Assumption needed for the LSD analysis:`, o: [String.raw`rows, columns and treatments do not interact (additivity)`, String.raw`at least two observations per cell`, String.raw`rows and columns are random`, String.raw`the treatments are qualitative`], a: 0, w: String.raw`With one observation per cell, interactions would be confounded with error.`}
  ],
  exam: [
    {q: String.raw`Explain the Latin square design: its layout (with a 4 x 4 example), model, advantages and disadvantages, and give its ANOVA table. (10 marks)`, m: 10, ans: String.raw`<p><b>Layout (2).</b> $m$ treatments are arranged in an $m\times m$ square so that each appears once in every row and once in every column, e.g. A B C D / B C D A / C D A B / D A B C. Rows and columns represent two nuisance factors.</p><p><b>Model (2).</b> $y_{ijk}=\mu+\alpha_i+\beta_j+\gamma_k+\varepsilon_{ijk}$ (row, column, treatment effects), errors iid $N(0,\sigma^2)$; hypotheses $H_R$, $H_C$, $H_T$.</p><p><b>Advantages / disadvantages (2).</b> Controls more variation than RBD; analysis simple; manageable with missing data. Needs rows = columns = treatments; small squares give few error df, large squares lose homogeneity; no interactions allowed.</p><p><b>ANOVA (4).</b> C.F. $=G^2/m^2$; SSR, SSC, SST $=\sum(\text{totals})^2/m-$ C.F.; TSS $=\sum y^2-$ C.F.; SSE by subtraction. df $m-1$ (each), error $(m-1)(m-2)$, total $m^2-1$; F = MS/MSE against $F_\alpha(m-1,(m-1)(m-2))$.</p>`},
    {q: String.raw`Set up the ANOVA for the following results of a Latin square design and test at 5%: row 1: A12 C19 B10 D8; row 2: C18 B12 D6 A7; row 3: B22 D10 A5 C21; row 4: D12 A7 C27 B17. (10 marks) [from your class slides]`, m: 10, ans: String.raw`<ol><li>Row totals 49, 43, 58, 63; column totals 64, 48, 48, 53; treatment totals A 31, B 61, C 85, D 36; $G=213$. (2)</li><li>C.F. $=2835.5625$; $\sum y^2=3483$; TSS $=647.4375$. (1)</li><li>SSR $=60.1875$, SSC $=42.6875$, SST $=465.1875$, SSE $=79.375$. (3)</li><li>MS: 20.0625, 14.2292, 155.0625, 13.2292; $F_R=1.517$, $F_C=1.076$, $F_T=11.721$. (2)</li><li>$F_{0.05}(3,6)=4.76$: accept $H_R$ and $H_C$, reject $H_T$; the treatments differ. (2)</li></ol>`},
    {q: String.raw`The sample data in the following Latin square are the scores of 9 college students of various ethnic backgrounds and professional interests in an American history test; A, B, C are the three instructors. Law: A 75, B 86, C 69; Medicine: B 95, C 79, A 86; Engineering: C 70, A 83, B 93 (columns Mexican, German, Polish). Use the 5% level to test whether (i) ethnic background, (ii) professional interest has an effect on the scores. (10 marks) [from your class slides]`, m: 10, ans: String.raw`<ol><li>Rows (interest) 230, 260, 246; columns (ethnic) 240, 248, 248; instructors A 244, B 274, C 218; $G=736$; C.F. $=60188.444$; TSS $=60882-60188.444=693.556$.</li><li>SSR $=150.222$; SSC $=14.222$; SST $=523.556$; SSE $=5.556$ (2 df), MSE $=2.778$.</li><li>$F_R=27.04$, $F_C=2.56$, $F_T=94.24$; $F_{0.05}(2,2)=19.00$.</li><li>(i) Ethnic background: no significant effect. (ii) Professional interest: significant effect. (Instructors also differ significantly.)</li></ol><p><i>Marking: 3 (totals, C.F.) + 3 (SS) + 2 (table) + 2 (decisions).</i></p>`},
    {q: String.raw`Four cache strategies A-D were tested on 4 servers (rows) over 4 days (columns): S1: C 54, A 49, D 56, B 50; S2: A 45, D 59, B 47, C 49; S3: B 51, C 57, A 48, D 55; S4: D 55, B 51, C 48, A 42. Analyse at 5%. (10 marks)`, m: 10, ans: String.raw`<p>Code $u=y-50$. Row totals 9, 0, 11, $-4$; column totals 5, 16, $-1$, $-4$; strategy totals A $-16$, B $-1$, C 8, D 25; $G=16$, C.F. $=16$, $\sum u^2=342$, TSS $=326$. SSR $=38.5$, SSC $=58.5$, SST $=220.5$, SSE $=8.5$ (6 df), MSE $=1.4167$. $F_R=9.06$, $F_C=13.76$, $F_T=51.88$, all $&gt;F_{0.05}(3,6)=4.76$: servers, days and strategies all differ significantly; A is fastest.</p>`},
    {q: String.raw`Five fertilizers A-E were compared in a 5 x 5 Latin square (yields in kg): row 1: A27 D26 C21 E23 B19; row 2: D26 B16 A24 C23 E17; row 3: B17 E18 D24 A24 C16; row 4: C22 A24 E20 B20 D25; row 5: E19 C16 B16 D26 A19. Analyse at 5%. (15 marks)`, m: 15, ans: String.raw`<ol><li>Code $u=y-20$. Row totals 16, 6, $-1$, 11, $-4$; column totals 11, 0, 5, 16, $-4$; fertilizer totals A 18, B $-12$, C $-2$, D 27, E $-3$; $G=28$. (4)</li><li>C.F. $=28^2/25=31.36$; $\sum u^2=358$; TSS $=326.64$. (2)</li><li>SSR $=\frac{256+36+1+121+16}{5}-31.36=86-31.36=54.64$; SSC $=\frac{121+0+25+256+16}{5}-31.36=83.6-31.36=52.24$; SST $=\frac{324+144+4+729+9}{5}-31.36=242-31.36=210.64$. (4)</li><li>SSE $=326.64-54.64-52.24-210.64=9.12$ on 12 df; MSE $=0.76$. (2)</li><li>$F_R=13.66/0.76=17.97$, $F_C=13.06/0.76=17.18$, $F_T=52.66/0.76=69.29$; $F_{0.05}(4,12)=3.26$: all significant. Fertilizer D (mean 25.4) is best. (3)</li></ol>`},
    {q: String.raw`(a) Is A B C / B A C / C B A a Latin square? Justify. (b) Write the df column of the ANOVA for a 6 x 6 Latin square and give $F_{0.05}$ for testing treatments. (4 marks)`, m: 4, ans: String.raw`<p>(a) No: column 3 is C, C, A (C twice, B missing), though every row is fine. (2)</p><p>(b) Rows 5, columns 5, treatments 5, error $5\times4=20$, total 35. $F_{0.05}(5,20)=2.71$. (2)</p>`}
  ],
  init: function (root) {
    var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
    function lgam(x) { var g = [76.18009172947146, -86.50532032941677, 24.01409824083091, -1.231739572450155, 0.1208650973866179e-2, -0.5395239384953e-5]; var y = x, t = x + 5.5; t -= (x + 0.5) * Math.log(t); var s = 1.000000000190015; for (var j = 0; j < 6; j++) { y += 1; s += g[j] / y; } return -t + Math.log(2.5066282746310005 * s / x); }
    function bcf(a, b, x) { var qab = a + b, qap = a + 1, qam = a - 1, c = 1, d = 1 - qab * x / qap, h, m, m2, aa, de; if (Math.abs(d) < 1e-300) d = 1e-300; d = 1 / d; h = d; for (m = 1; m <= 300; m++) { m2 = 2 * m; aa = m * (b - m) * x / ((qam + m2) * (a + m2)); d = 1 + aa * d; if (Math.abs(d) < 1e-300) d = 1e-300; c = 1 + aa / c; if (Math.abs(c) < 1e-300) c = 1e-300; d = 1 / d; h *= d * c; aa = -(a + m) * (qab + m) * x / ((a + m2) * (qap + m2)); d = 1 + aa * d; if (Math.abs(d) < 1e-300) d = 1e-300; c = 1 + aa / c; if (Math.abs(c) < 1e-300) c = 1e-300; d = 1 / d; de = d * c; h *= de; if (Math.abs(de - 1) < 1e-14) break; } return h; }
    function ibeta(a, b, x) { if (x <= 0) return 0; if (x >= 1) return 1; var bt = Math.exp(lgam(a + b) - lgam(a) - lgam(b) + a * Math.log(x) + b * Math.log(1 - x)); return x < (a + 1) / (a + b + 2) ? bt * bcf(a, b, x) / a : 1 - bt * bcf(b, a, 1 - x) / b; }
    function Fcdf(f, d1, d2) { return f <= 0 ? 0 : ibeta(d1 / 2, d2 / 2, d1 * f / (d1 * f + d2)); }
    function Fcrit(al, d1, d2) { var lo = 0, hi = 1, i, mid; while (1 - Fcdf(hi, d1, d2) > al && hi < 1e7) hi *= 2; for (i = 0; i < 100; i++) { mid = (lo + hi) / 2; if (1 - Fcdf(mid, d1, d2) > al) lo = mid; else hi = mid; } return (lo + hi) / 2; }
    function Fpdf(x, d1, d2) { if (x <= 0) return 0; return Math.exp(lgam((d1 + d2) / 2) - lgam(d1 / 2) - lgam(d2 / 2) + (d1 / 2) * Math.log(d1 / d2) + (d1 / 2 - 1) * Math.log(x) - ((d1 + d2) / 2) * Math.log(1 + d1 * x / d2)); }
    function fx(v, n) { if (!isFinite(v)) return '-'; var s = (Math.abs(v - Math.round(v)) < 1e-9) ? String(Math.round(v)) : v.toFixed(n); return s; }
    function nums(s) { var a = String(s).split(/[\s,;]+/), r = [], i, v; for (i = 0; i < a.length; i++) { if (a[i] === '') continue; v = Number(a[i]); if (!isFinite(v)) return null; r.push(v); } return r; }

    function anovaRun(design, text, alpha, shift) {
      var lines = String(text).split(/\n/).map(function (s) { return s.trim(); }).filter(function (s) { return s.length > 0; });
      var rows = [], i, j, k, letters = [];
      if (!lines.length) return '<p>Type some data first.</p>';
      for (i = 0; i < lines.length; i++) {
        if (design === 'lsd') {
          var cells = lines[i].split(/[\s,;]+/).filter(function (s) { return s.length > 0; }), lr = [], vr = [];
          for (j = 0; j < cells.length; j++) { var mm = /^([A-Za-z])\s*:?\s*(-?[0-9.]+)$/.exec(cells[j]); if (!mm) return '<p>LSD cells must look like A12 or B:7 (letter then number). Problem in line ' + (i + 1) + '.</p>'; lr.push(mm[1].toUpperCase()); vr.push(Number(mm[2]) - shift); }
          letters.push(lr); rows.push(vr);
        } else { var r = nums(lines[i]); if (!r || !r.length) return '<p>Line ' + (i + 1) + ' has something that is not a number.</p>'; rows.push(r.map(function (v) { return v - shift; })); }
      }
      var all = [], G = 0, raw = 0;
      rows.forEach(function (r) { r.forEach(function (v) { all.push(v); G += v; raw += v * v; }); });
      var N = all.length, CF = G * G / N, TSS = raw - CF, src = [], h = '', dfe, SSE;
      function tot(a) { var s = 0; a.forEach(function (v) { s += v; }); return s; }
      if (design === 'crd') {
        if (rows.length < 2) return '<p>Need at least 2 treatments (lines).</p>';
        var SST = 0; rows.forEach(function (r) { SST += tot(r) * tot(r) / r.length; }); SST -= CF;
        dfe = N - rows.length; if (dfe < 1) return '<p>Need more observations than treatments.</p>';
        SSE = TSS - SST; src.push(['Treatments', SST, rows.length - 1]);
        h += '<p>Treatment totals $T_i$: ' + rows.map(function (r) { return fx(tot(r), 2) + ' (r=' + r.length + ')'; }).join(', ') + '</p>';
      } else {
        var a = rows.length, b = rows[0].length;
        for (i = 0; i < a; i++) if (rows[i].length !== b) return '<p>Every line must have the same number of values (' + b + ').</p>';
        if (a < 2 || b < 2) return '<p>Need at least a 2 x 2 table.</p>';
        var Ri = rows.map(tot), Cj = [];
        for (j = 0; j < b; j++) { var s = 0; for (i = 0; i < a; i++) s += rows[i][j]; Cj.push(s); }
        var SSR = 0, SSC = 0; Ri.forEach(function (v) { SSR += v * v / b; }); Cj.forEach(function (v) { SSC += v * v / a; }); SSR -= CF; SSC -= CF;
        if (design === 'rbd') {
          dfe = (a - 1) * (b - 1); SSE = TSS - SSR - SSC;
          src.push(['Treatments (rows)', SSR, a - 1]); src.push(['Blocks (columns)', SSC, b - 1]);
          h += '<p>Row (treatment) totals: ' + Ri.map(function (v) { return fx(v, 2); }).join(', ') + '. Column (block) totals: ' + Cj.map(function (v) { return fx(v, 2); }).join(', ') + '</p>';
        } else {
          if (a !== b) return '<p>A Latin square needs m lines of m cells.</p>';
          if (a < 3) return '<p>Use at least a 3 x 3 square (a 2 x 2 square leaves 0 error df).</p>';
          var Tk = {}, keys;
          for (i = 0; i < a; i++) for (j = 0; j < a; j++) { Tk[letters[i][j]] = (Tk[letters[i][j]] || 0) + rows[i][j]; }
          keys = Object.keys(Tk).sort();
          if (keys.length !== a) return '<p>Found ' + keys.length + ' different letters; a ' + a + ' x ' + a + ' square needs exactly ' + a + '.</p>';
          for (k = 0; k < keys.length; k++) { var cr = 0, cc = 0; for (i = 0; i < a; i++) for (j = 0; j < a; j++) { if (letters[i][j] === keys[k]) cr++; } if (cr !== a) return '<p>Letter ' + keys[k] + ' appears ' + cr + ' times; each must appear once per row and column.</p>'; }
          for (i = 0; i < a; i++) { var seenR = {}, seenC = {}; for (j = 0; j < a; j++) { if (seenR[letters[i][j]]) return '<p>Row ' + (i + 1) + ' repeats a letter, so this is not a Latin square.</p>'; seenR[letters[i][j]] = 1; if (seenC[letters[j][i]]) return '<p>Column ' + (i + 1) + ' repeats a letter, so this is not a Latin square.</p>'; seenC[letters[j][i]] = 1; } }
          var SSK = 0; keys.forEach(function (q) { SSK += Tk[q] * Tk[q] / a; }); SSK -= CF;
          dfe = (a - 1) * (a - 2); SSE = TSS - SSR - SSC - SSK;
          src.push(['Rows', SSR, a - 1]); src.push(['Columns', SSC, a - 1]); src.push(['Treatments (letters)', SSK, a - 1]);
          h += '<p>Row totals: ' + Ri.map(function (v) { return fx(v, 2); }).join(', ') + '. Column totals: ' + Cj.map(function (v) { return fx(v, 2); }).join(', ') + '. Letter totals: ' + keys.map(function (q) { return q + ' ' + fx(Tk[q], 2); }).join(', ') + '</p>';
        }
      }
      if (Math.abs(SSE) < 1e-9) SSE = 0;
      var MSE = SSE / dfe;
      h = (shift ? '<p>Coded data: ' + shift + ' subtracted from every value (no SS changes).</p>' : '') + h;
      h += '<p>$G=' + fx(G, 2) + '$, $N=' + N + '$, $CF=G^2/N=' + fx(CF, 4) + '$, $\\sum x^2=' + fx(raw, 4) + '$, $TSS=' + fx(TSS, 4) + '$</p>';
      h += '<div class="tw"><table><tr><th class="l">Source</th><th>SS</th><th>df</th><th>MS</th><th>F</th><th>F crit (' + (alpha * 100) + '%)</th><th>Decision</th></tr>';
      src.forEach(function (s) {
        var ms = s[1] / s[2], F = MSE > 0 ? ms / MSE : Infinity, d1 = s[2], d2 = dfe, txt, crit, cls;
        if (MSE <= 0) { h += '<tr><td class="l">' + s[0] + '</td><td>' + fx(s[1], 4) + '</td><td>' + d1 + '</td><td>' + fx(ms, 4) + '</td><td>-</td><td>-</td><td>error SS is 0</td></tr>'; return; }
        if (F >= 1) { crit = Fcrit(alpha, d1, d2); txt = 'F(' + d1 + ',' + d2 + ')'; }
        else { crit = Fcrit(alpha, d2, d1); txt = 'MSE/MS = ' + fx(1 / F, 3) + ' vs F(' + d2 + ',' + d1 + ')'; }
        var sig = F >= 1 && F > crit; cls = sig ? 'g' : 'r';
        h += '<tr><td class="l">' + s[0] + '</td><td>' + fx(s[1], 4) + '</td><td>' + d1 + '</td><td>' + fx(ms, 4) + '</td><td>' + fx(F, 4) + '</td><td>' + fx(crit, 3) + ' <small>' + txt + '</small></td><td class="' + cls + '">' + (sig ? 'significant: reject H0' : 'not significant') + '</td></tr>';
      });
      h += '<tr><td class="l">Error</td><td>' + fx(SSE, 4) + '</td><td>' + dfe + '</td><td>' + fx(MSE, 4) + '</td><td></td><td></td><td></td></tr>';
      h += '<tr><td class="l">Total</td><td>' + fx(TSS, 4) + '</td><td>' + (N - 1) + '</td><td></td><td></td><td></td><td></td></tr></table></div>';
      src.forEach(function (s) { if (MSE > 0) { var F = s[1] / s[2] / MSE; if (F >= 1) h += '<p>' + s[0] + ': p-value = ' + (1 - Fcdf(F, s[2], dfe)).toFixed(4) + '</p>'; } });
      return h;
    }

    function go() { var o = q('aout'); o.innerHTML = anovaRun('lsd', q('at').value, Number(q('aa').value), Number(q('ac').value) || 0); if (window.renderMath) window.renderMath(o); }
    q('ago').addEventListener('click', go);
    q('ex1').addEventListener('click', function () { q('at').value = 'A75 B86 C69\nB95 C79 A86\nC70 A83 B93'; q('ac').value = 0; go(); });
    q('ex2').addEventListener('click', function () { q('at').value = 'C54 A49 D56 B50\nA45 D59 B47 C49\nB51 C57 A48 D55\nD55 B51 C48 A42'; q('ac').value = 50; go(); });
    var cur = null;
    function shuf(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
    q('gg').addEventListener('click', function () {
      var m = Number(q('gm').value), i, j, rows = [], cols = [], lets = [], sq = [];
      for (i = 0; i < m; i++) { rows.push(i); cols.push(i); lets.push(String.fromCharCode(65 + i)); }
      shuf(rows); shuf(cols); shuf(lets);
      for (i = 0; i < m; i++) { sq.push([]); for (j = 0; j < m; j++) sq[i].push(lets[(rows[i] + cols[j]) % m]); }
      cur = sq;
      q('go').innerHTML = sq.map(function (r) { return r.join(' &nbsp; '); }).join('<br>');
    });
    q('gk').addEventListener('click', function () {
      if (!cur) { q('go').textContent = 'Press Generate first.'; return; }
      var m = cur.length, ok = true, i, j, sr, sc;
      for (i = 0; i < m; i++) { sr = {}; sc = {}; for (j = 0; j < m; j++) { if (sr[cur[i][j]] || sc[cur[j][i]]) ok = false; sr[cur[i][j]] = 1; sc[cur[j][i]] = 1; } }
      q('go').innerHTML += '<br>' + (ok ? 'Checked: every letter appears once in each row and each column. Error df for this size = ' + ((m - 1) * (m - 2)) + '.' : 'Not a Latin square.');
    });
    go();
  }
});

COURSE.lessons.push({
  id: 'm5-6',
  mod: 5,
  title: 'Comparing CRD, RBD and LSD; two-way ANOVA with interaction; FAT practice',
  min: 45,
  hy: true,
  html: String.raw`
<p class="lead">The three designs use the same arithmetic but control different amounts of nuisance variation. This lesson compares them side by side, analyses one data set all three ways to show what blocking buys, gives a short look at two-way ANOVA with replication (interaction), and ends with a FAT-style drill.</p>

<h2>1. CRD vs RBD vs LSD at a glance</h2>
<div class="tw"><table>
<tr><th class="l">Feature</th><th class="l">CRD</th><th class="l">RBD</th><th class="l">LSD</th></tr>
<tr><td class="l">Principles used</td><td class="l">randomisation, replication</td><td class="l">+ local control (1 direction)</td><td class="l">+ local control (2 directions)</td></tr>
<tr><td class="l">Nuisance factors removed</td><td class="l">none</td><td class="l">one (blocks)</td><td class="l">two (rows, columns)</td></tr>
<tr><td class="l">Restriction on randomisation</td><td class="l">none</td><td class="l">each treatment once per block</td><td class="l">each treatment once per row and per column</td></tr>
<tr><td class="l">Model</td><td class="l">$\mu+\alpha_i+\varepsilon$</td><td class="l">$\mu+\alpha_i+\beta_j+\varepsilon$</td><td class="l">$\mu+\alpha_i+\beta_j+\gamma_k+\varepsilon$</td></tr>
<tr><td class="l">ANOVA sources</td><td class="l">treatments, error</td><td class="l">treatments, blocks, error</td><td class="l">rows, columns, treatments, error</td></tr>
<tr class="hl"><td class="l">Error df ($t$ treatments)</td><td class="l">$n-t$</td><td class="l">$(t-1)(b-1)$</td><td class="l">$(t-1)(t-2)$</td></tr>
<tr><td class="l">Replication</td><td class="l">any, unequal allowed</td><td class="l">= number of blocks</td><td class="l">= $t$ (fixed)</td></tr>
<tr><td class="l">Missing values</td><td class="l">no problem</td><td class="l">need estimation</td><td class="l">need estimation (slides: still fairly simple)</td></tr>
<tr><td class="l">Best when</td><td class="l">units homogeneous (lab)</td><td class="l">one known gradient</td><td class="l">two gradients, 4-8 treatments</td></tr>
<tr><td class="l">Main weakness</td><td class="l">large error if units vary</td><td class="l">many treatments make blocks heterogeneous</td><td class="l">rows = columns = treatments; few error df when small</td></tr>
</table></div>
<svg class="fig" viewBox="0 0 540 300" role="img" aria-label="Choosing a design. Start: are the experimental units homogeneous? Yes: CRD. No: how many nuisance factors? One: RBD with blocks along it. Two, and the number of treatments equals the levels of each: LSD. Two factors of real interest with repeated runs per cell: two-way ANOVA with replication."><defs><marker id="m5ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="d-gray"/></marker></defs><text x="270" y="18" text-anchor="middle" font-size="13" class="t-acc">Which design? Count the nuisance factors</text><rect x="170" y="32" width="200" height="40" rx="8" class="s-gray f-gray" stroke-width="2"/><text x="270" y="50" text-anchor="middle" font-size="12" class="t-gray">Are the units</text><text x="270" y="65" text-anchor="middle" font-size="12" class="t-gray">homogeneous?</text><line x1="170" y1="52" x2="90" y2="92" class="s-gray" stroke-width="1.8" marker-end="url(#m5ar)"/><text x="134" y="69" font-size="11" class="t-mute">yes</text><rect x="20" y="95" width="140" height="40" rx="8" class="s-blue f-blue" stroke-width="2"/><text x="90" y="113" text-anchor="middle" font-size="12" class="t-blue">CRD</text><text x="90" y="128" text-anchor="middle" font-size="12" class="t-blue">one-way ANOVA</text><line x1="370" y1="52" x2="440" y2="92" class="s-gray" stroke-width="1.8" marker-end="url(#m5ar)"/><text x="409" y="69" font-size="11" class="t-mute">no</text><rect x="370" y="95" width="150" height="40" rx="8" class="s-amber f-amber" stroke-width="2"/><text x="445" y="113" text-anchor="middle" font-size="12" class="t-amber">How many</text><text x="445" y="128" text-anchor="middle" font-size="12" class="t-amber">nuisance factors?</text><line x1="400" y1="135" x2="300" y2="175" class="s-gray" stroke-width="1.8" marker-end="url(#m5ar)"/><text x="354" y="152" font-size="11" class="t-mute">one</text><rect x="200" y="178" width="150" height="40" rx="8" class="s-green f-green" stroke-width="2"/><text x="275" y="196" text-anchor="middle" font-size="12" class="t-green">RBD</text><text x="275" y="211" text-anchor="middle" font-size="12" class="t-green">two-way, 1 per cell</text><line x1="470" y1="135" x2="470" y2="175" class="s-gray" stroke-width="1.8" marker-end="url(#m5ar)"/><text x="474" y="152" font-size="11" class="t-mute">two</text><rect x="390" y="178" width="140" height="55" rx="8" class="s-purple f-purple" stroke-width="2"/><text x="460" y="196" text-anchor="middle" font-size="12" class="t-purple">LSD</text><text x="460" y="211" text-anchor="middle" font-size="12" class="t-purple">rows = cols =</text><text x="460" y="226" text-anchor="middle" font-size="12" class="t-purple">treatments</text><rect x="20" y="240" width="300" height="45" rx="8" class="s-teal f-teal" stroke-width="2"/><text x="170" y="258" text-anchor="middle" font-size="12" class="t-teal">Two factors of interest, several runs per cell:</text><text x="170" y="273" text-anchor="middle" font-size="12" class="t-teal">two-way ANOVA with interaction (lesson end)</text></svg>
<div class="box tip"><p class="t">The trade-off in one sentence</p><p>Every nuisance factor you take out of the error costs degrees of freedom. It pays off when that factor really varies (MSE falls a lot); it costs a little power when it does not (fewer error df, larger critical F).</p></div>

<h2>2. One data set, three analyses</h2>
<div class="wex"><p class="lab">Worked example 1 (the cache-strategy Latin square of lesson 5, analysed three ways)</p>
<p class="q">The 16 response times of lesson 5 (strategies A-D, servers as rows, days as columns) are analysed (a) ignoring servers and days (CRD), (b) with servers as blocks (RBD), (c) as the Latin square it is. Compare.</p>
<p class="sol">Solution</p>
<ol><li>All three share C.F. $=41616$, TSS $=326$ and SS(strategies) $=220.5$ (the strategy totals 184, 199, 208, 225 do not change).</li>
<li>(a) CRD: SSE $=326-220.5=105.5$ on 12 df, MSE $=8.792$, $F=73.5/8.792=8.36$ vs $F_{0.05}(3,12)=3.49$.</li>
<li>(b) RBD: SS(servers) $=38.5$; SSE $=326-220.5-38.5=67.0$ on 9 df, MSE $=7.444$; $F_T=9.87$ vs $F_{0.05}(3,9)=3.86$; servers $F=12.833/7.444=1.72$, not significant (the day-to-day variation is still inside the error and hides the server effect).</li>
<li>(c) LSD: SS(days) $=58.5$ also removed: SSE $=8.5$ on 6 df, MSE $=1.417$; $F_T=51.88$, servers 9.06, days 13.76 (all significant against 4.76).</li></ol>
<div class="tw"><table><tr><th class="l">Analysis</th><th>Error SS</th><th>Error df</th><th>MSE</th><th>$F$ (strategies)</th><th>$F_{0.05}$</th></tr><tr><td class="l">CRD</td><td>105.5</td><td>12</td><td>8.792</td><td>8.36</td><td>3.49</td></tr><tr><td class="l">RBD (servers)</td><td>67.0</td><td>9</td><td>7.444</td><td>9.87</td><td>3.86</td></tr><tr class="hl"><td class="l">LSD</td><td>8.5</td><td>6</td><td>1.417</td><td>51.88</td><td>4.76</td></tr></table></div>
<p class="ans">Answer: the treatment SS never changes; only the error shrinks as nuisance factors are removed. The LSD's MSE is about one sixth of the CRD's, so it detects far smaller strategy differences. (Of course you must analyse the design that was actually used: an LSD layout is analysed as an LSD.)</p></div>

<div class="box note"><p class="t">Beyond the syllabus: relative efficiency of RBD over CRD</p>
<p>From an RBD's own ANOVA, the error a CRD would have had is estimated by $\frac{(b-1)\text{MSB}+b(t-1)\text{MSE}}{(tb-1)}$, so $\text{RE}=\dfrac{(b-1)\text{MSB}+b(t-1)\text{MSE}}{(tb-1)\,\text{MSE}}$. FAT Q10: $\frac{3(6)+4(2)(1.667)}{11(1.667)}=1.71$: the CRD would have needed about 71% more replicates for the same precision. Slides' 6 x 4 RBD: $\frac{3(72.84)+4(5)(14.05)}{23(14.05)}=1.55$.</p></div>

<div class="wex"><p class="lab">Worked example 2 (name the design and the error df)</p>
<p class="q">For each experiment, name the design and give the df of the error: (a) 4 brands of SSD, 6 drives each, drives assigned at random, one benchmark each. (b) 5 sorting algorithms, each run once on each of 8 datasets of different sizes. (c) 5 UI layouts tested by 5 users on 5 different devices, each layout once per user and once per device. (d) 3 varieties of wheat on 12 plots of a uniform field, 4 plots each, at random.</p>
<p class="sol">Solution</p>
<ol><li>(a) homogeneous units, one factor: CRD, $n-t=24-4=20$.</li>
<li>(b) datasets are blocks (every algorithm meets every dataset once): RBD, $(5-1)(8-1)=28$.</li>
<li>(c) two nuisance factors (user, device), 5 levels each, 5 treatments: LSD, $(4)(3)=12$.</li>
<li>(d) CRD (the wheat example of lesson 2): $12-3=9$.</li></ol>
<p class="ans">Answer: CRD 20; RBD 28; LSD 12; CRD 9.</p></div>
<div class="reveal"><button type="button" class="btn">Try one more: which design?</button><div hidden><p>"Three fertilizers are tested on a hillside where fertility falls with height; the hill is cut into 4 horizontal strips and each strip is split into 3 plots, the fertilizers placed at random within each strip." <b>RBD</b>: the strips are blocks across the gradient; error df $(3-1)(4-1)=6$.</p></div></div>

<h2>3. Two-way ANOVA with replication (interaction)</h2>
<p>An RBD has one observation per cell, so it must assume that treatment and block effects simply add. When both factors are of real interest and each combination is run $m&gt;1$ times, the cell-to-cell variation can be split into the two main effects and an <b>interaction</b> (the effect of one factor depends on the level of the other).</p>
<div class="box formula"><p class="t">Two-way with $m$ observations per cell ($a$ x $b$ cells)</p>
$$\text{C.F.}=\frac{G^2}{abm},\quad \text{SSA}=\frac{\sum A_i^2}{bm}-\text{C.F.},\quad \text{SSB}=\frac{\sum B_j^2}{am}-\text{C.F.},\quad \text{SS(cells)}=\frac{\sum(\text{cell totals})^2}{m}-\text{C.F.}$$
$$\text{SSAB}=\text{SS(cells)}-\text{SSA}-\text{SSB},\qquad \text{SSE}=\text{TSS}-\text{SS(cells)}$$
<p>df: A $a-1$, B $b-1$, AB $(a-1)(b-1)$, error $ab(m-1)$, total $abm-1$. Each F = MS/MSE. Test the interaction first.</p></div>
<div class="wex"><p class="lab">Worked example 3 (indexing strategy x query type, 3 runs per cell)</p>
<p class="q">Response times (ms): Hash: point 12, 14, 13; range 20, 22, 21. B-tree: point 10, 11, 12; range 12, 13, 14. No index: point 15, 16, 14; range 24, 25, 26. Test the main effects and the interaction at 5%.</p>
<p class="sol">Solution</p>
<ol><li>Cell totals: Hash 39, 63; B-tree 33, 39; No index 45, 75. Strategy totals 102, 72, 120; query totals 117, 177; $G=294$, $N=18$; C.F. $=4802$.</li>
<li>$\sum y^2=5262$; TSS $=460$.</li>
<li>SSA (strategy) $=\frac{102^2+72^2+120^2}{6}-4802=196$; SSB (query) $=\frac{117^2+177^2}{9}-4802=200$.</li>
<li>SS(cells) $=\frac{39^2+63^2+33^2+39^2+45^2+75^2}{3}-4802=448$; SSAB $=448-196-200=52$; SSE $=460-448=12$ on 12 df, MSE $=1$.</li>
<li>F: strategy $98/1=98$ vs $F_{0.05}(2,12)=3.89$; query $200$ vs $F_{0.05}(1,12)=4.75$; interaction $26$ vs 3.89.</li></ol>
<p class="ans">Answer: all three are significant. The interaction says the B-tree's advantage is much larger for range queries, so "which index is best" depends on the workload.</p></div>

<h2>4. FAT drill: the 10-mark template</h2>
<div class="steps">
<div class="st"><b>Read (1 min).</b> One factor and plots at random: CRD (Q9 style). A layout where some line contains every treatment once: RBD (Q10 style). Letters once per row and column: LSD.</div>
<div class="st"><b>Hypotheses (1 mark).</b> One $H_0$ per factor tested.</div>
<div class="st"><b>Working table (3-4 marks).</b> Rearranged data, coded if large, with all totals and $\sum y^2$.</div>
<div class="st"><b>SS (2-3 marks).</b> C.F., TSS, each factor's SS with the right divisor, SSE by subtraction.</div>
<div class="st"><b>ANOVA table (2 marks).</b> Source, df, SS, MS, F (inverted with swapped df if below 1).</div>
<div class="st"><b>Decision (2 marks).</b> Table value with its df for EACH factor, and a sentence of conclusion for each.</div>
</div>

<div class="tool"><p class="tt">ANOVA calculator (all designs) <span>check any textbook or past-paper answer</span></p>
<div class="row"><label>Design <select data-x="ad"><option value="crd">CRD (one line per treatment)</option><option value="rbd" selected>RBD (rows = treatments, columns = blocks)</option><option value="lsd">LSD (cells like A12)</option></select></label><label>$\alpha$ <select data-x="aa"><option value="0.05">5%</option><option value="0.01">1%</option></select></label><label>Code: subtract <input data-x="ac" type="number" value="0" step="any"></label></div>
<textarea data-x="at" rows="5">44 46 34 43 38
38 40 36 38 42
47 52 44 46 49
36 43 32 33 39</textarea>
<div class="row"><button class="btn p" data-x="ago">Analyse</button><button class="btn" data-x="ex1">Same data as CRD</button><button class="btn" data-x="ex2">Same data as LSD</button></div>
<div class="out" data-x="aout">Loaded: the slide exercise (4 machines x 5 workers). Press Analyse.</div></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Analysing an RBD or LSD layout as a CRD (all block variation lands in error; F for treatments drops and conclusions can change).</li>
<li>Testing an interaction in an RBD: with one observation per cell, interaction IS the error.</li>
<li>In two-way with replication, dividing squared cell totals by anything other than $m$.</li>
<li>Reading a significant main effect alone when the interaction is significant: describe the effect of one factor at each level of the other.</li>
<li>Thinking more blocking is always better: a useless block factor only wastes error df.</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Error df: CRD, RBD, LSD ($t$ treatments)</div><div class="bk">$n-t$; $(t-1)(b-1)$; $(t-1)(t-2)$</div></div>
<div class="flip"><div class="fr">Which design controls two nuisance factors?</div><div class="bk">LSD</div></div>
<div class="flip"><div class="fr">Which design allows unequal replication?</div><div class="bk">CRD</div></div>
<div class="flip"><div class="fr">What changes when you add blocks?</div><div class="bk">SSE and its df fall; SST does not change</div></div>
<div class="flip"><div class="fr">Interaction df</div><div class="bk">$(a-1)(b-1)$, needs $m&gt;1$ per cell</div></div>
<div class="flip"><div class="fr">Error df, two-way with $m$ per cell</div><div class="bk">$ab(m-1)$</div></div>
<div class="flip"><div class="fr">Relative efficiency of FAT Q10 RBD over CRD</div><div class="bk">about 1.71</div></div>
<div class="flip"><div class="fr">FAT M5 pattern (Nov 2026)</div><div class="bk">Q9 CRD with unequal replication; Q10 RBD with the blocks as columns</div></div>
</div>
`,
  quiz: [
    {q: String.raw`Which design removes two nuisance factors?`, o: [String.raw`CRD`, String.raw`RBD`, String.raw`LSD`, String.raw`two-way with replication`], a: 2, w: String.raw`Rows and columns of the Latin square.`},
    {q: String.raw`Five algorithms, each run once on each of 8 datasets. Design and error df:`, o: [String.raw`CRD, 35`, String.raw`RBD, 28`, String.raw`LSD, 12`, String.raw`RBD, 32`], a: 1, w: String.raw`Datasets are blocks: $(5-1)(8-1)=28$.`},
    {q: String.raw`Analysing the same data as CRD, then RBD, then LSD, which quantity stays the same?`, o: [String.raw`SSE`, String.raw`error df`, String.raw`treatment SS`, String.raw`MSE`], a: 2, w: String.raw`Treatment totals do not depend on the design; only the error is partitioned further.`},
    {q: String.raw`In the cache example the MSE was 8.79 (CRD), 7.44 (RBD) and 1.42 (LSD). This shows that`, o: [String.raw`the day and server effects were real and inflated the CRD error`, String.raw`LSD always gives a smaller MSE`, String.raw`CRD was correct`, String.raw`the treatments do not differ`], a: 0, w: String.raw`Removing real nuisance variation shrinks the error; a useless factor would not.`},
    {q: String.raw`Unequal replication is allowed directly in`, o: [String.raw`CRD`, String.raw`RBD`, String.raw`LSD`, String.raw`all three`], a: 0, w: String.raw`RBD and LSD have a fixed structure (one per block / row / column).`},
    {q: String.raw`A two-way layout with $a=3$, $b=2$ and $m=3$ runs per cell has error df`, o: [String.raw`12`, String.raw`2`, String.raw`17`, String.raw`6`], a: 0, w: String.raw`$ab(m-1)=6\times2=12$.`},
    {q: String.raw`...and interaction df`, o: [String.raw`2`, String.raw`6`, String.raw`1`, String.raw`5`], a: 0, w: String.raw`$(a-1)(b-1)=2\times1=2$.`},
    {q: String.raw`Why can an RBD (one observation per cell) not test interaction?`, o: [String.raw`Because blocks are random`, String.raw`Because the interaction SS and df are exactly the error SS and df`, String.raw`Because F would be negative`, String.raw`It can`], a: 1, w: String.raw`Without replicates there is no pure error separate from the interaction.`},
    {q: String.raw`5 UI layouts, 5 users, 5 devices; each layout once per user and once per device. Design:`, o: [String.raw`CRD`, String.raw`RBD with users as blocks`, String.raw`5 x 5 LSD`, String.raw`two-way with replication`], a: 2, w: String.raw`Two nuisance factors with as many levels as treatments.`},
    {q: String.raw`The strategy x query example has SS(cells) = 448, SSA = 196, SSB = 200. SSAB is`, o: [String.raw`52`, String.raw`448`, String.raw`12`, String.raw`252`], a: 0, w: String.raw`$448-196-200=52$.`},
    {q: String.raw`Blocking with a factor that has NO real effect`, o: [String.raw`increases power a lot`, String.raw`costs error df and slightly reduces power`, String.raw`changes the treatment SS`, String.raw`makes the analysis invalid`], a: 1, w: String.raw`SSB is small but $b-1$ df are moved out of error, raising the critical F.`},
    {q: String.raw`Which principle does a CRD NOT use?`, o: [String.raw`randomisation`, String.raw`replication`, String.raw`local control`, String.raw`it uses all three`], a: 2, w: String.raw`No blocks, no local control.`},
    {q: String.raw`FAT F1 (Nov 2026) Module 5 questions were`, o: [String.raw`Q9 CRD and Q10 RBD`, String.raw`Q9 LSD and Q10 RBD`, String.raw`one ANOVA question with an OR`, String.raw`Q9 two-way with interaction`], a: 0, w: String.raw`Q9: 10 plots, 3 treatments (CRD); Q10: 3 varieties in 4 blocks (RBD).`},
    {q: String.raw`Relative efficiency 1.71 of an RBD over a CRD means`, o: [String.raw`the RBD error variance is 1.71 times the CRD's`, String.raw`a CRD would need about 1.71 times as many replicates for the same precision`, String.raw`the treatments differ by 71%`, String.raw`F is 1.71`], a: 1, w: String.raw`Efficiency compares error variances per unit; the ratio converts into replicates needed.`}
  ],
  exam: [
    {q: String.raw`Compare CRD, RBD and LSD with respect to principles used, layout, error df, advantages and disadvantages. When would you choose each? (10 marks)`, m: 10, ans: String.raw`<div class="tw"><table><tr><th class="l">Point</th><th class="l">CRD</th><th class="l">RBD</th><th class="l">LSD</th></tr><tr><td class="l">Principles</td><td class="l">randomisation, replication</td><td class="l">all three (1-way local control)</td><td class="l">all three (2-way local control)</td></tr><tr><td class="l">Layout</td><td class="l">treatments at random over all units</td><td class="l">each block has every treatment once</td><td class="l">each treatment once per row and column</td></tr><tr><td class="l">Error df</td><td class="l">$n-t$</td><td class="l">$(t-1)(b-1)$</td><td class="l">$(t-1)(t-2)$</td></tr><tr><td class="l">Advantages</td><td class="l">flexible, missing data easy, max error df</td><td class="l">removes one nuisance factor, simple</td><td class="l">removes two nuisance factors</td></tr><tr><td class="l">Disadvantages</td><td class="l">large error if units vary</td><td class="l">unsuitable for many treatments</td><td class="l">rows = columns = treatments; few df if small</td></tr><tr><td class="l">Use when</td><td class="l">homogeneous units</td><td class="l">one known gradient</td><td class="l">two gradients, 4-8 treatments</td></tr></table></div><p><i>Marking: 2 marks per row of comparison (any five rows).</i></p>`},
    {q: String.raw`Sixteen response times (strategies A-D on 4 servers x 4 days, the Latin square of lesson 5) give treatment SS 220.5, server SS 38.5, day SS 58.5 and TSS 326. Construct the ANOVA table if the experiment is wrongly analysed (a) as a CRD, (b) as an RBD with servers as blocks, and (c) correctly as an LSD. Comment. (10 marks)`, m: 10, ans: String.raw`<p>(a) CRD: treatments 3 df, 220.5, MS 73.5; error 12 df, 105.5, MS 8.792; $F=8.36$ ($F_{0.05}(3,12)=3.49$). (3)</p><p>(b) RBD: treatments 73.5 (3 df); servers 38.5 (3 df, MS 12.833); error 67.0 (9 df, MS 7.444); $F_T=9.87$ vs 3.86; $F_{servers}=1.72$ vs 3.86, not significant. (3)</p><p>(c) LSD: rows 38.5, columns 58.5, treatments 220.5 (3 df each); error 8.5 (6 df, MSE 1.417); $F$ = 9.06, 13.76, 51.88, all $&gt;4.76$. (3)</p><p>Comment: SST is the same in every analysis; the error shrinks as nuisance factors are removed, and in (b) the unremoved day effect even hides the real server effect. The design actually used (LSD) must be analysed as such. (1)</p>`},
    {q: String.raw`In each case name the most suitable design and give the error df: (a) 4 brands of SSD, 6 drives each, randomly assigned; (b) 5 sorting algorithms run once on each of 8 datasets; (c) 5 UI layouts with 5 users and 5 devices, each layout once per user and per device; (d) 3 fertilizers on a hillside cut into 4 horizontal strips of 3 plots. (6 marks)`, m: 6, ans: String.raw`<p>(a) CRD, $24-4=20$. (b) RBD (datasets = blocks), $(4)(7)=28$. (c) LSD, $(4)(3)=12$. (d) RBD (strips = blocks across the fertility gradient), $(2)(3)=6$. Justification: count the nuisance factors and check whether every treatment meets every block / row / column once.</p>`},
    {q: String.raw`Response times (ms) with 3 runs per cell: Hash: point 12, 14, 13; range 20, 22, 21. B-tree: point 10, 11, 12; range 12, 13, 14. No index: point 15, 16, 14; range 24, 25, 26. Carry out a two-way ANOVA with interaction at 5%. (10 marks)`, m: 10, ans: String.raw`<ol><li>Cell totals 39, 63, 33, 39, 45, 75; strategy totals 102, 72, 120; query totals 117, 177; $G=294$, C.F. $=4802$; TSS $=5262-4802=460$. (3)</li><li>SSA $=196$ (2 df), SSB $=200$ (1 df), SS(cells) $=448$, SSAB $=52$ (2 df), SSE $=12$ (12 df), MSE $=1$. (4)</li><li>$F_A=98&gt;3.89$, $F_B=200&gt;4.75$, $F_{AB}=26&gt;3.89$: all significant; the best index depends on the query type (B-tree helps range queries most). (3)</li></ol>`},
    {q: String.raw`Using the RBD results of FAT F1 Q10 (blocks MS 6 on 3 df, error MS 1.667 on 6 df, 3 varieties, 4 blocks), estimate the relative efficiency of the RBD compared with a CRD and interpret it. (4 marks)`, m: 4, ans: String.raw`<p>RE $=\frac{(b-1)\text{MSB}+b(t-1)\text{MSE}}{(tb-1)\text{MSE}}=\frac{3(6)+4(2)(1.667)}{11(1.667)}=\frac{18+13.33}{18.33}=1.71$ (2). A CRD on the same material would have needed about 71% more replicates to estimate treatment differences as precisely, so blocking was worthwhile even though the block F (3.60) was not significant at 5% (2).</p>`},
    {q: String.raw`The units of production per day of 5 workers on 4 machine types are given (slides exercise): Worker 1: 44, 38, 47, 36; 2: 46, 40, 52, 43; 3: 34, 36, 44, 32; 4: 43, 38, 46, 33; 5: 38, 42, 49, 39. (a) Analyse as an RBD. (b) Show what would happen if the worker effect were ignored (CRD). (10 marks)`, m: 10, ans: String.raw`<p>(a) C.F. $=33620$, TSS $=574$; machines SS $=338.8$ (3 df, MS 112.93); workers SS $=161.5$ (4 df, MS 40.375); SSE $=73.7$ (12 df, MS 6.142). $F_{machines}=18.39&gt;3.49$; $F_{workers}=6.57&gt;3.26$: both significant. (6)</p><p>(b) As a CRD: SSE $=574-338.8=235.2$ on 16 df, MSE $=14.70$; $F=112.93/14.70=7.68&gt;F_{0.05}(3,16)=3.24$. Still significant, but the F falls from 18.4 to 7.7 and the worker differences cannot be tested at all. (4)</p>`}
  ],
  init: function (root) {
    var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
    function lgam(x) { var g = [76.18009172947146, -86.50532032941677, 24.01409824083091, -1.231739572450155, 0.1208650973866179e-2, -0.5395239384953e-5]; var y = x, t = x + 5.5; t -= (x + 0.5) * Math.log(t); var s = 1.000000000190015; for (var j = 0; j < 6; j++) { y += 1; s += g[j] / y; } return -t + Math.log(2.5066282746310005 * s / x); }
    function bcf(a, b, x) { var qab = a + b, qap = a + 1, qam = a - 1, c = 1, d = 1 - qab * x / qap, h, m, m2, aa, de; if (Math.abs(d) < 1e-300) d = 1e-300; d = 1 / d; h = d; for (m = 1; m <= 300; m++) { m2 = 2 * m; aa = m * (b - m) * x / ((qam + m2) * (a + m2)); d = 1 + aa * d; if (Math.abs(d) < 1e-300) d = 1e-300; c = 1 + aa / c; if (Math.abs(c) < 1e-300) c = 1e-300; d = 1 / d; h *= d * c; aa = -(a + m) * (qab + m) * x / ((a + m2) * (qap + m2)); d = 1 + aa * d; if (Math.abs(d) < 1e-300) d = 1e-300; c = 1 + aa / c; if (Math.abs(c) < 1e-300) c = 1e-300; d = 1 / d; de = d * c; h *= de; if (Math.abs(de - 1) < 1e-14) break; } return h; }
    function ibeta(a, b, x) { if (x <= 0) return 0; if (x >= 1) return 1; var bt = Math.exp(lgam(a + b) - lgam(a) - lgam(b) + a * Math.log(x) + b * Math.log(1 - x)); return x < (a + 1) / (a + b + 2) ? bt * bcf(a, b, x) / a : 1 - bt * bcf(b, a, 1 - x) / b; }
    function Fcdf(f, d1, d2) { return f <= 0 ? 0 : ibeta(d1 / 2, d2 / 2, d1 * f / (d1 * f + d2)); }
    function Fcrit(al, d1, d2) { var lo = 0, hi = 1, i, mid; while (1 - Fcdf(hi, d1, d2) > al && hi < 1e7) hi *= 2; for (i = 0; i < 100; i++) { mid = (lo + hi) / 2; if (1 - Fcdf(mid, d1, d2) > al) lo = mid; else hi = mid; } return (lo + hi) / 2; }
    function Fpdf(x, d1, d2) { if (x <= 0) return 0; return Math.exp(lgam((d1 + d2) / 2) - lgam(d1 / 2) - lgam(d2 / 2) + (d1 / 2) * Math.log(d1 / d2) + (d1 / 2 - 1) * Math.log(x) - ((d1 + d2) / 2) * Math.log(1 + d1 * x / d2)); }
    function fx(v, n) { if (!isFinite(v)) return '-'; var s = (Math.abs(v - Math.round(v)) < 1e-9) ? String(Math.round(v)) : v.toFixed(n); return s; }
    function nums(s) { var a = String(s).split(/[\s,;]+/), r = [], i, v; for (i = 0; i < a.length; i++) { if (a[i] === '') continue; v = Number(a[i]); if (!isFinite(v)) return null; r.push(v); } return r; }

    function anovaRun(design, text, alpha, shift) {
      var lines = String(text).split(/\n/).map(function (s) { return s.trim(); }).filter(function (s) { return s.length > 0; });
      var rows = [], i, j, k, letters = [];
      if (!lines.length) return '<p>Type some data first.</p>';
      for (i = 0; i < lines.length; i++) {
        if (design === 'lsd') {
          var cells = lines[i].split(/[\s,;]+/).filter(function (s) { return s.length > 0; }), lr = [], vr = [];
          for (j = 0; j < cells.length; j++) { var mm = /^([A-Za-z])\s*:?\s*(-?[0-9.]+)$/.exec(cells[j]); if (!mm) return '<p>LSD cells must look like A12 or B:7 (letter then number). Problem in line ' + (i + 1) + '.</p>'; lr.push(mm[1].toUpperCase()); vr.push(Number(mm[2]) - shift); }
          letters.push(lr); rows.push(vr);
        } else { var r = nums(lines[i]); if (!r || !r.length) return '<p>Line ' + (i + 1) + ' has something that is not a number.</p>'; rows.push(r.map(function (v) { return v - shift; })); }
      }
      var all = [], G = 0, raw = 0;
      rows.forEach(function (r) { r.forEach(function (v) { all.push(v); G += v; raw += v * v; }); });
      var N = all.length, CF = G * G / N, TSS = raw - CF, src = [], h = '', dfe, SSE;
      function tot(a) { var s = 0; a.forEach(function (v) { s += v; }); return s; }
      if (design === 'crd') {
        if (rows.length < 2) return '<p>Need at least 2 treatments (lines).</p>';
        var SST = 0; rows.forEach(function (r) { SST += tot(r) * tot(r) / r.length; }); SST -= CF;
        dfe = N - rows.length; if (dfe < 1) return '<p>Need more observations than treatments.</p>';
        SSE = TSS - SST; src.push(['Treatments', SST, rows.length - 1]);
        h += '<p>Treatment totals $T_i$: ' + rows.map(function (r) { return fx(tot(r), 2) + ' (r=' + r.length + ')'; }).join(', ') + '</p>';
      } else {
        var a = rows.length, b = rows[0].length;
        for (i = 0; i < a; i++) if (rows[i].length !== b) return '<p>Every line must have the same number of values (' + b + ').</p>';
        if (a < 2 || b < 2) return '<p>Need at least a 2 x 2 table.</p>';
        var Ri = rows.map(tot), Cj = [];
        for (j = 0; j < b; j++) { var s = 0; for (i = 0; i < a; i++) s += rows[i][j]; Cj.push(s); }
        var SSR = 0, SSC = 0; Ri.forEach(function (v) { SSR += v * v / b; }); Cj.forEach(function (v) { SSC += v * v / a; }); SSR -= CF; SSC -= CF;
        if (design === 'rbd') {
          dfe = (a - 1) * (b - 1); SSE = TSS - SSR - SSC;
          src.push(['Treatments (rows)', SSR, a - 1]); src.push(['Blocks (columns)', SSC, b - 1]);
          h += '<p>Row (treatment) totals: ' + Ri.map(function (v) { return fx(v, 2); }).join(', ') + '. Column (block) totals: ' + Cj.map(function (v) { return fx(v, 2); }).join(', ') + '</p>';
        } else {
          if (a !== b) return '<p>A Latin square needs m lines of m cells.</p>';
          if (a < 3) return '<p>Use at least a 3 x 3 square (a 2 x 2 square leaves 0 error df).</p>';
          var Tk = {}, keys;
          for (i = 0; i < a; i++) for (j = 0; j < a; j++) { Tk[letters[i][j]] = (Tk[letters[i][j]] || 0) + rows[i][j]; }
          keys = Object.keys(Tk).sort();
          if (keys.length !== a) return '<p>Found ' + keys.length + ' different letters; a ' + a + ' x ' + a + ' square needs exactly ' + a + '.</p>';
          for (k = 0; k < keys.length; k++) { var cr = 0, cc = 0; for (i = 0; i < a; i++) for (j = 0; j < a; j++) { if (letters[i][j] === keys[k]) cr++; } if (cr !== a) return '<p>Letter ' + keys[k] + ' appears ' + cr + ' times; each must appear once per row and column.</p>'; }
          for (i = 0; i < a; i++) { var seenR = {}, seenC = {}; for (j = 0; j < a; j++) { if (seenR[letters[i][j]]) return '<p>Row ' + (i + 1) + ' repeats a letter, so this is not a Latin square.</p>'; seenR[letters[i][j]] = 1; if (seenC[letters[j][i]]) return '<p>Column ' + (i + 1) + ' repeats a letter, so this is not a Latin square.</p>'; seenC[letters[j][i]] = 1; } }
          var SSK = 0; keys.forEach(function (q) { SSK += Tk[q] * Tk[q] / a; }); SSK -= CF;
          dfe = (a - 1) * (a - 2); SSE = TSS - SSR - SSC - SSK;
          src.push(['Rows', SSR, a - 1]); src.push(['Columns', SSC, a - 1]); src.push(['Treatments (letters)', SSK, a - 1]);
          h += '<p>Row totals: ' + Ri.map(function (v) { return fx(v, 2); }).join(', ') + '. Column totals: ' + Cj.map(function (v) { return fx(v, 2); }).join(', ') + '. Letter totals: ' + keys.map(function (q) { return q + ' ' + fx(Tk[q], 2); }).join(', ') + '</p>';
        }
      }
      if (Math.abs(SSE) < 1e-9) SSE = 0;
      var MSE = SSE / dfe;
      h = (shift ? '<p>Coded data: ' + shift + ' subtracted from every value (no SS changes).</p>' : '') + h;
      h += '<p>$G=' + fx(G, 2) + '$, $N=' + N + '$, $CF=G^2/N=' + fx(CF, 4) + '$, $\\sum x^2=' + fx(raw, 4) + '$, $TSS=' + fx(TSS, 4) + '$</p>';
      h += '<div class="tw"><table><tr><th class="l">Source</th><th>SS</th><th>df</th><th>MS</th><th>F</th><th>F crit (' + (alpha * 100) + '%)</th><th>Decision</th></tr>';
      src.forEach(function (s) {
        var ms = s[1] / s[2], F = MSE > 0 ? ms / MSE : Infinity, d1 = s[2], d2 = dfe, txt, crit, cls;
        if (MSE <= 0) { h += '<tr><td class="l">' + s[0] + '</td><td>' + fx(s[1], 4) + '</td><td>' + d1 + '</td><td>' + fx(ms, 4) + '</td><td>-</td><td>-</td><td>error SS is 0</td></tr>'; return; }
        if (F >= 1) { crit = Fcrit(alpha, d1, d2); txt = 'F(' + d1 + ',' + d2 + ')'; }
        else { crit = Fcrit(alpha, d2, d1); txt = 'MSE/MS = ' + fx(1 / F, 3) + ' vs F(' + d2 + ',' + d1 + ')'; }
        var sig = F >= 1 && F > crit; cls = sig ? 'g' : 'r';
        h += '<tr><td class="l">' + s[0] + '</td><td>' + fx(s[1], 4) + '</td><td>' + d1 + '</td><td>' + fx(ms, 4) + '</td><td>' + fx(F, 4) + '</td><td>' + fx(crit, 3) + ' <small>' + txt + '</small></td><td class="' + cls + '">' + (sig ? 'significant: reject H0' : 'not significant') + '</td></tr>';
      });
      h += '<tr><td class="l">Error</td><td>' + fx(SSE, 4) + '</td><td>' + dfe + '</td><td>' + fx(MSE, 4) + '</td><td></td><td></td><td></td></tr>';
      h += '<tr><td class="l">Total</td><td>' + fx(TSS, 4) + '</td><td>' + (N - 1) + '</td><td></td><td></td><td></td><td></td></tr></table></div>';
      src.forEach(function (s) { if (MSE > 0) { var F = s[1] / s[2] / MSE; if (F >= 1) h += '<p>' + s[0] + ': p-value = ' + (1 - Fcdf(F, s[2], dfe)).toFixed(4) + '</p>'; } });
      return h;
    }

    function go() { var o = q('aout'); o.innerHTML = anovaRun(q('ad').value, q('at').value, Number(q('aa').value), Number(q('ac').value) || 0); if (window.renderMath) window.renderMath(o); }
    q('ago').addEventListener('click', go);
    q('ex1').addEventListener('click', function () { q('ad').value = 'crd'; q('ac').value = 50; q('at').value = '49 45 48 42\n50 47 51 51\n54 49 57 48\n56 59 55 55'; go(); });
    q('ex2').addEventListener('click', function () { q('ad').value = 'lsd'; q('ac').value = 50; q('at').value = 'C54 A49 D56 B50\nA45 D59 B47 C49\nB51 C57 A48 D55\nD55 B51 C48 A42'; go(); });
  }
});
