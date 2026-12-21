COURSE.lessons.push({
  id: 'm3-1',
  mod: 3,
  title: 'Hypothesis testing: the framework, errors and decision rules',
  min: 35,
  hy: true,
  html: String.raw`
<p class="lead">A hypothesis test is a fixed rule that uses a sample to decide whether a claim about a population can stand. Every test in Modules 3 to 5 (z, t, F, chi-square, ANOVA) follows the same six steps you learn here.</p>

<h2>1. The language of testing</h2>
<p>A <b>statistical hypothesis</b> is a statement about a population parameter (a mean $\mu$, a proportion $P$, a variance $\sigma^2$) or about the form of a distribution. We never test a statement about the sample itself: the sample is what we use as evidence.</p>
<div class="box def"><p class="t">Definition: null and alternative</p>
<ul>
<li><b>Null hypothesis</b> $H_0$: the "no difference / no effect / claim is true" statement. It always contains equality, e.g. $H_0:\mu=50$.</li>
<li><b>Alternative hypothesis</b> $H_1$: what we accept if the data contradict $H_0$. Three forms:
$H_1:\mu\neq 50$ (two-tailed), $H_1:\mu&gt;50$ (right-tailed), $H_1:\mu&lt;50$ (left-tailed).</li>
<li>The direction of $H_1$ comes from the <b>question</b>, never from the sample. Words like "increased", "faster", "more than", "at least" signal a one-tailed test; "differs", "changed", "is it equal" signal a two-tailed test.</li>
</ul></div>

<div class="box def"><p class="t">Vocabulary from your class slides</p>
<ul>
<li><b>Population</b> (universe): the whole collection of individuals; it may be finite or infinite. <b>Sample</b>: a finite subset of the population; the number in it is the <b>sample size</b> $n$.</li>
<li><b>Parameter</b>: a measure (mean, variance, proportion) computed from population values: $\mu$, $\sigma^2$, $P$. <b>Statistic</b>: the same measure computed from the sample $x_1,\dots,x_n$: $\bar{x}$, $s^2$, $p$.</li>
<li><b>Testing of hypothesis</b>: a procedure for deciding whether to accept or reject $H_0$ (and hence reject or accept $H_1$).</li>
<li><b>Test of significance</b>: a procedure to decide whether the difference between a statistic and the parameter (or between two statistics) is significant, or only due to sampling fluctuation.</li>
<li><b>Large sample</b>: $n&gt;30$ (z-tests, lessons m3-2 and m3-3). <b>Small sample</b>: $n&lt;30$ (t-test lessons m3-4 and m3-5, F-test m3-6, chi-square m3-7).</li>
</ul></div>

<h3>Simple and composite hypotheses</h3>
<p>A hypothesis is <b>simple</b> if it specifies the population distribution completely (every parameter is fixed). Otherwise it is <b>composite</b>.</p>
<div class="tw"><table>
<tr><th class="l">Population and hypothesis</th><th>Type</th><th class="l">Why</th></tr>
<tr><td class="l">$N(\mu,\,4^2)$, $H:\mu=50$</td><td>simple</td><td class="l">$\mu$ and $\sigma$ both fixed</td></tr>
<tr><td class="l">$N(\mu,\,4^2)$, $H:\mu&gt;50$</td><td>composite</td><td class="l">$\mu$ can be any value above 50</td></tr>
<tr><td class="l">$N(\mu,\sigma^2)$, $\sigma$ unknown, $H:\mu=50$</td><td>composite</td><td class="l">$\sigma$ is left free</td></tr>
<tr><td class="l">Binomial$(10,p)$, $H:p=0.5$</td><td>simple</td><td class="l">$n$ and $p$ fixed</td></tr>
</table></div>

<h2>2. Errors, level of significance and power</h2>
<p>Because we decide from a sample, we can be wrong in two ways.</p>
<div class="tw"><table>
<tr><th class="l">Decision</th><th>$H_0$ actually true</th><th>$H_0$ actually false</th></tr>
<tr><td class="l">Reject $H_0$</td><td class="r"><b>Type I error</b> (probability $\alpha$)</td><td class="g">correct (probability $1-\beta$ = power)</td></tr>
<tr><td class="l">Accept (do not reject) $H_0$</td><td class="g">correct (probability $1-\alpha$)</td><td class="y"><b>Type II error</b> (probability $\beta$)</td></tr>
</table></div>
<div class="box formula"><p class="t">Formulas: error probabilities</p>
$$\alpha=P(\text{reject }H_0\mid H_0\text{ true}),\qquad \beta=P(\text{accept }H_0\mid H_1\text{ true}),\qquad \text{Power}=1-\beta$$
<ul>
<li>$\alpha$ is called the <b>level of significance</b> (LOS), usually 5% or 1%. It is the size of the <b>critical (rejection) region</b>.</li>
<li>Type I error = producer's risk (rejecting a good lot). Type II error = consumer's risk (accepting a bad lot).</li>
<li>For a fixed sample size, lowering $\alpha$ raises $\beta$. Only a larger $n$ lowers both.</li>
</ul></div>

<svg class="fig" viewBox="0 0 460 230" role="img" aria-label="Two normal curves: H0 centred at 50 (blue) and H1 centred at 52 (purple, dashed). Right of the critical value 51.5 under H0 is alpha (red); left of 51.5 under H1 is beta (amber); right of it under H1 is the power (green)."><polygon points="255.5,186.0 255.5,74.3 258.6,70.3 261.6,66.9 264.7,64.1 267.8,61.9 270.9,60.4 274.0,59.5 277.0,59.4 280.1,60.0 283.2,61.3 286.2,63.3 289.3,65.9 292.4,69.1 295.5,72.9 298.5,77.2 301.6,81.8 304.7,86.9 307.8,92.2 310.9,97.8 313.9,103.5 317.0,109.2 320.1,114.9 323.1,120.6 326.2,126.2 329.3,131.6 332.4,136.8 335.5,141.7 338.5,146.4 341.6,150.8 344.7,154.9 347.8,158.6 350.8,162.1 353.9,165.2 357.0,168.0 360.0,170.5 363.1,172.8 366.2,174.7 369.3,176.5 372.4,178.0 375.4,179.3 378.5,180.4 381.6,181.4 384.6,182.2 387.7,182.9 390.8,183.5 393.9,184.0 397.0,184.4 400.0,184.7 403.1,185.0 406.2,185.2 409.2,185.4 412.3,185.5 415.4,185.6 418.5,185.7 421.5,185.8 424.6,185.8 427.7,185.9 430.8,185.9 433.9,185.9 436.9,185.9 440.0,186.0 440.0,186.0" class="d-green" fill-opacity="0.18"/><polygon points="255.5,186.0 255.5,144.9 258.6,149.4 261.6,153.5 264.7,157.4 267.8,160.9 270.9,164.2 274.0,167.1 277.0,169.7 280.1,172.0 283.2,174.1 286.2,175.9 289.3,177.5 292.4,178.9 295.5,180.1 298.5,181.1 301.6,182.0 304.7,182.7 307.8,183.3 310.9,183.8 313.9,184.2 317.0,184.6 320.1,184.9 323.1,185.1 326.2,185.3 329.3,185.5 332.4,185.6 335.5,185.7 338.5,185.7 341.6,185.8 344.7,185.9 347.8,185.9 350.8,185.9 353.9,185.9 357.0,186.0 360.0,186.0 363.1,186.0 366.2,186.0 369.3,186.0 372.4,186.0 375.4,186.0 378.5,186.0 381.6,186.0 384.6,186.0 387.7,186.0 390.8,186.0 393.9,186.0 397.0,186.0 400.0,186.0 403.1,186.0 406.2,186.0 409.2,186.0 412.3,186.0 415.4,186.0 418.5,186.0 421.5,186.0 424.6,186.0 427.7,186.0 430.8,186.0 433.9,186.0 436.9,186.0 440.0,186.0 440.0,186.0" class="d-red" fill-opacity="0.55"/><polygon points="30.0,186.0 30.0,186.0 33.8,186.0 37.5,186.0 41.3,186.0 45.0,186.0 48.8,186.0 52.5,186.0 56.3,186.0 60.1,186.0 63.8,186.0 67.6,186.0 71.3,186.0 75.1,186.0 78.9,186.0 82.6,186.0 86.4,186.0 90.1,186.0 93.9,186.0 97.6,186.0 101.4,186.0 105.2,186.0 108.9,186.0 112.7,186.0 116.4,185.9 120.2,185.9 124.0,185.9 127.7,185.8 131.5,185.7 135.2,185.7 139.0,185.5 142.8,185.4 146.5,185.1 150.3,184.9 154.0,184.5 157.8,184.0 161.5,183.4 165.3,182.7 169.1,181.8 172.8,180.7 176.6,179.3 180.3,177.7 184.1,175.7 187.9,173.4 191.6,170.8 195.4,167.7 199.1,164.2 202.9,160.2 206.6,155.7 210.4,150.8 214.2,145.4 217.9,139.6 221.7,133.4 225.4,126.8 229.2,120.0 233.0,113.0 236.7,106.0 240.5,99.0 244.2,92.2 248.0,85.7 251.7,79.7 255.5,74.3 255.5,186.0" class="d-amber" fill-opacity="0.45"/><polyline points="30.0,186.0 33.4,185.9 36.8,185.9 40.2,185.9 43.7,185.8 47.1,185.8 50.5,185.7 53.9,185.6 57.3,185.5 60.8,185.4 64.2,185.2 67.6,184.9 71.0,184.6 74.4,184.2 77.8,183.7 81.2,183.1 84.7,182.4 88.1,181.5 91.5,180.4 94.9,179.2 98.3,177.7 101.8,175.9 105.2,173.9 108.6,171.5 112.0,168.9 115.4,165.8 118.8,162.4 122.2,158.6 125.7,154.4 129.1,149.8 132.5,144.9 135.9,139.6 139.3,133.9 142.8,128.0 146.2,121.9 149.6,115.6 153.0,109.2 156.4,102.8 159.8,96.5 163.2,90.4 166.7,84.6 170.1,79.2 173.5,74.3 176.9,69.9 180.3,66.2 183.8,63.3 187.2,61.1 190.6,59.8 194.0,59.4 197.4,59.8 200.8,61.1 204.2,63.3 207.7,66.2 211.1,69.9 214.5,74.3 217.9,79.2 221.3,84.6 224.8,90.4 228.2,96.5 231.6,102.8 235.0,109.2 238.4,115.6 241.8,121.9 245.2,128.0 248.7,133.9 252.1,139.6 255.5,144.9 258.9,149.8 262.3,154.4 265.8,158.6 269.2,162.4 272.6,165.8 276.0,168.9 279.4,171.5 282.8,173.9 286.2,175.9 289.7,177.7 293.1,179.2 296.5,180.4 299.9,181.5 303.3,182.4 306.8,183.1 310.2,183.7 313.6,184.2 317.0,184.6 320.4,184.9 323.8,185.2 327.2,185.4 330.7,185.5 334.1,185.6 337.5,185.7 340.9,185.8 344.3,185.8 347.8,185.9 351.2,185.9 354.6,185.9 358.0,186.0 361.4,186.0 364.8,186.0 368.2,186.0 371.7,186.0 375.1,186.0 378.5,186.0 381.9,186.0 385.3,186.0 388.8,186.0 392.2,186.0 395.6,186.0 399.0,186.0 402.4,186.0 405.8,186.0 409.2,186.0 412.7,186.0 416.1,186.0 419.5,186.0 422.9,186.0 426.3,186.0 429.8,186.0 433.2,186.0 436.6,186.0 440.0,186.0" fill="none" class="s-blue" stroke-width="2"/><polyline points="30.0,186.0 33.4,186.0 36.8,186.0 40.2,186.0 43.7,186.0 47.1,186.0 50.5,186.0 53.9,186.0 57.3,186.0 60.8,186.0 64.2,186.0 67.6,186.0 71.0,186.0 74.4,186.0 77.8,186.0 81.2,186.0 84.7,186.0 88.1,186.0 91.5,186.0 94.9,186.0 98.3,186.0 101.8,186.0 105.2,186.0 108.6,186.0 112.0,186.0 115.4,185.9 118.8,185.9 122.2,185.9 125.7,185.8 129.1,185.8 132.5,185.7 135.9,185.6 139.3,185.5 142.8,185.4 146.2,185.2 149.6,184.9 153.0,184.6 156.4,184.2 159.8,183.7 163.2,183.1 166.7,182.4 170.1,181.5 173.5,180.4 176.9,179.2 180.3,177.7 183.8,175.9 187.2,173.9 190.6,171.5 194.0,168.9 197.4,165.8 200.8,162.4 204.2,158.6 207.7,154.4 211.1,149.8 214.5,144.9 217.9,139.6 221.3,133.9 224.8,128.0 228.2,121.9 231.6,115.6 235.0,109.2 238.4,102.8 241.8,96.5 245.2,90.4 248.7,84.6 252.1,79.2 255.5,74.3 258.9,69.9 262.3,66.2 265.8,63.3 269.2,61.1 272.6,59.8 276.0,59.4 279.4,59.8 282.8,61.1 286.2,63.3 289.7,66.2 293.1,69.9 296.5,74.3 299.9,79.2 303.3,84.6 306.8,90.4 310.2,96.5 313.6,102.8 317.0,109.2 320.4,115.6 323.8,121.9 327.2,128.0 330.7,133.9 334.1,139.6 337.5,144.9 340.9,149.8 344.3,154.4 347.8,158.6 351.2,162.4 354.6,165.8 358.0,168.9 361.4,171.5 364.8,173.9 368.2,175.9 371.7,177.7 375.1,179.2 378.5,180.4 381.9,181.5 385.3,182.4 388.8,183.1 392.2,183.7 395.6,184.2 399.0,184.6 402.4,184.9 405.8,185.2 409.2,185.4 412.7,185.5 416.1,185.6 419.5,185.7 422.9,185.8 426.3,185.8 429.8,185.9 433.2,185.9 436.6,185.9 440.0,186.0" fill="none" class="s-purple" stroke-width="2" stroke-dasharray="6 4"/><line x1="20" y1="186.0" x2="450" y2="186.0" stroke="currentColor"/><line x1="255.5" y1="46.0" x2="255.5" y2="191.0" class="s-red" stroke-width="2"/><text x="255.5" y="41.0" text-anchor="middle" font-size="11" class="t-red">critical value 51.5</text><text x="194.0" y="203.0" text-anchor="middle" font-size="11" class="t-mute">50</text><text x="276.0" y="203.0" text-anchor="middle" font-size="11" class="t-mute">52</text><text x="136.6" y="71.7" text-anchor="middle" font-size="12" class="t-blue">H0: μ = 50</text><text x="366.2" y="71.7" text-anchor="middle" font-size="12" class="t-purple">H1: μ = 52 (dashed)</text><text x="374.4" y="174.9" text-anchor="middle" font-size="11" class="t-red">α = 0.0668</text><text x="165.3" y="174.9" text-anchor="middle" font-size="11" class="t-amber">β = 0.3085</text><text x="329.3" y="122.5" text-anchor="middle" font-size="11" class="t-green">power 0.6915</text><text x="95.6" y="186.0" text-anchor="middle" font-size="11" fill="currentColor"></text><text x="20" y="224" font-size="11" class="t-green">accept H0</text><text x="440" y="224" text-anchor="end" font-size="11" class="t-red">reject H0</text><text x="20" y="16" font-size="12" class="t-acc">Worked example 2: where α, β and the power live</text></svg>
<p>Moving the critical line right shrinks the red area $\alpha$ but grows the amber area $\beta$: that is the trade-off in one picture. Moving the two curves further apart (a bigger true difference) or making both curves narrower (a larger $n$, since the spread is $\sigma/\sqrt{n}$) shrinks both errors together.</p>
<div class="cards"><div class="card2 red"><b>Type I error ($\alpha$)</b>Rejecting a true $H_0$. Producer's risk: a good lot is rejected. Controlled directly: we choose $\alpha$ (5% or 1%).</div><div class="card2 amber"><b>Type II error ($\beta$)</b>Accepting a false $H_0$. Consumer's risk: a bad lot is accepted. Depends on the true parameter, $\alpha$ and $n$.</div><div class="card2 green"><b>Power ($1-\beta$)</b>The chance of catching a real effect. Rises with $n$, with $\alpha$ and with the size of the true difference.</div></div>
<div class="tw"><table>
<tr><th class="l">If you...</th><th>$\alpha$</th><th>$\beta$</th><th>Power</th></tr>
<tr><td class="l">lower $\alpha$ from 5% to 1% (same $n$)</td><td class="g">smaller</td><td class="r">larger</td><td class="r">smaller</td></tr>
<tr><td class="l">increase the sample size $n$ (same $\alpha$)</td><td class="b">unchanged</td><td class="g">smaller</td><td class="g">larger</td></tr>
<tr><td class="l">face a larger true difference $|\mu_1-\mu_0|$</td><td class="b">unchanged</td><td class="g">smaller</td><td class="g">larger</td></tr>
<tr><td class="l">switch two-tailed to the correct one-tailed test</td><td class="b">unchanged</td><td class="g">smaller</td><td class="g">larger</td></tr>
</table></div>

<h2>3. Critical region, critical value, p-value</h2>
<p>The <b>test statistic</b> (z, t, F or $\chi^2$) measures how far the sample is from $H_0$ in standard-error units. The <b>critical value</b> is the table value that separates "acceptable" from "too far". For a two-tailed test the area $\alpha$ is split as $\alpha/2$ in each tail.</p>
<svg class="fig" viewBox="0 0 460 210" role="img" aria-label="Standard normal curve; the two tails beyond minus 1.96 and plus 1.96 are shaded red (area 0.025 each) and the middle 0.95 is green."><polygon points="335.4,170.0 335.4,152.2 337.2,153.4 338.9,154.5 340.7,155.5 342.4,156.5 344.2,157.4 345.9,158.3 347.6,159.2 349.4,159.9 351.1,160.7 352.9,161.4 354.6,162.0 356.4,162.6 358.1,163.2 359.8,163.8 361.6,164.3 363.3,164.7 365.1,165.2 366.8,165.6 368.6,165.9 370.3,166.3 372.0,166.6 373.8,166.9 375.5,167.2 377.3,167.4 379.0,167.7 380.8,167.9 382.5,168.1 384.2,168.3 386.0,168.4 387.7,168.6 389.5,168.7 391.2,168.8 393.0,168.9 394.7,169.1 396.4,169.1 398.2,169.2 399.9,169.3 401.7,169.4 403.4,169.5 405.2,169.5 406.9,169.6 408.6,169.6 410.4,169.7 412.1,169.7 413.9,169.7 415.6,169.8 417.3,169.8 419.1,169.8 420.8,169.8 422.6,169.9 424.3,169.9 426.1,169.9 427.8,169.9 429.5,169.9 431.3,169.9 433.0,169.9 434.8,169.9 436.5,169.9 438.3,170.0 440.0,170.0 440.0,170.0" class="d-red" fill-opacity="0.45"/><polygon points="30.0,170.0 30.0,170.0 31.7,170.0 33.5,169.9 35.2,169.9 37.0,169.9 38.7,169.9 40.5,169.9 42.2,169.9 43.9,169.9 45.7,169.9 47.4,169.9 49.2,169.8 50.9,169.8 52.7,169.8 54.4,169.8 56.1,169.7 57.9,169.7 59.6,169.7 61.4,169.6 63.1,169.6 64.8,169.5 66.6,169.5 68.3,169.4 70.1,169.3 71.8,169.2 73.6,169.1 75.3,169.1 77.0,168.9 78.8,168.8 80.5,168.7 82.3,168.6 84.0,168.4 85.8,168.3 87.5,168.1 89.2,167.9 91.0,167.7 92.7,167.4 94.5,167.2 96.2,166.9 98.0,166.6 99.7,166.3 101.4,165.9 103.2,165.6 104.9,165.2 106.7,164.7 108.4,164.3 110.2,163.8 111.9,163.2 113.6,162.6 115.4,162.0 117.1,161.4 118.9,160.7 120.6,159.9 122.4,159.2 124.1,158.3 125.8,157.4 127.6,156.5 129.3,155.5 131.1,154.5 132.8,153.4 134.6,152.2 134.6,170.0" class="d-red" fill-opacity="0.45"/><polygon points="134.6,170.0 134.6,152.2 137.9,149.8 141.2,147.2 144.6,144.4 147.9,141.3 151.3,138.0 154.6,134.5 158.0,130.7 161.3,126.8 164.7,122.6 168.0,118.3 171.4,113.8 174.7,109.2 178.1,104.5 181.4,99.7 184.8,94.9 188.1,90.1 191.5,85.3 194.8,80.7 198.2,76.2 201.5,71.9 204.9,67.8 208.2,64.1 211.6,60.6 214.9,57.6 218.3,54.9 221.6,52.6 225.0,50.9 228.3,49.6 231.7,48.8 235.0,48.6 238.3,48.8 241.7,49.6 245.0,50.9 248.4,52.6 251.7,54.9 255.1,57.6 258.4,60.6 261.8,64.1 265.1,67.8 268.5,71.9 271.8,76.2 275.2,80.7 278.5,85.3 281.9,90.1 285.2,94.9 288.6,99.7 291.9,104.5 295.3,109.2 298.6,113.8 302.0,118.3 305.3,122.6 308.7,126.8 312.0,130.7 315.4,134.5 318.7,138.0 322.1,141.3 325.4,144.4 328.8,147.2 332.1,149.8 335.4,152.2 335.4,170.0" class="d-green" fill-opacity="0.18"/><polyline points="30.0,170.0 33.4,169.9 36.8,169.9 40.3,169.9 43.7,169.9 47.1,169.9 50.5,169.8 53.9,169.8 57.3,169.7 60.8,169.6 64.2,169.5 67.6,169.4 71.0,169.3 74.4,169.1 77.8,168.9 81.2,168.7 84.7,168.4 88.1,168.0 91.5,167.6 94.9,167.1 98.3,166.5 101.8,165.9 105.2,165.1 108.6,164.2 112.0,163.2 115.4,162.0 118.8,160.7 122.2,159.2 125.7,157.5 129.1,155.6 132.5,153.6 135.9,151.3 139.3,148.7 142.8,146.0 146.2,143.0 149.6,139.7 153.0,136.2 156.4,132.5 159.8,128.6 163.2,124.4 166.7,120.1 170.1,115.6 173.5,110.9 176.9,106.1 180.3,101.3 183.8,96.3 187.2,91.4 190.6,86.6 194.0,81.8 197.4,77.2 200.8,72.8 204.2,68.6 207.7,64.7 211.1,61.1 214.5,57.9 217.9,55.1 221.3,52.8 224.8,51.0 228.2,49.6 231.6,48.8 235.0,48.6 238.4,48.8 241.8,49.6 245.2,51.0 248.7,52.8 252.1,55.1 255.5,57.9 258.9,61.1 262.3,64.7 265.8,68.6 269.2,72.8 272.6,77.2 276.0,81.8 279.4,86.6 282.8,91.4 286.2,96.3 289.7,101.3 293.1,106.1 296.5,110.9 299.9,115.6 303.3,120.1 306.8,124.4 310.2,128.6 313.6,132.5 317.0,136.2 320.4,139.7 323.8,143.0 327.2,146.0 330.7,148.7 334.1,151.3 337.5,153.6 340.9,155.6 344.3,157.5 347.8,159.2 351.2,160.7 354.6,162.0 358.0,163.2 361.4,164.2 364.8,165.1 368.2,165.9 371.7,166.5 375.1,167.1 378.5,167.6 381.9,168.0 385.3,168.4 388.8,168.7 392.2,168.9 395.6,169.1 399.0,169.3 402.4,169.4 405.8,169.5 409.2,169.6 412.7,169.7 416.1,169.8 419.5,169.8 422.9,169.9 426.3,169.9 429.8,169.9 433.2,169.9 436.6,169.9 440.0,170.0" fill="none" class="s-acc" stroke-width="2"/><line x1="20" y1="170.0" x2="450" y2="170.0" stroke="currentColor"/><line x1="335.4" y1="134.2" x2="335.4" y2="175.0" class="s-red" stroke-width="1.5"/><text x="335.4" y="187.0" text-anchor="middle" font-size="11" class="t-red">1.96</text><line x1="134.6" y1="134.2" x2="134.6" y2="175.0" class="s-red" stroke-width="1.5"/><text x="134.6" y="187.0" text-anchor="middle" font-size="11" class="t-red">-1.96</text><text x="235.0" y="187.0" text-anchor="middle" font-size="11" class="t-mute">0</text><text x="81.2" y="148.2" text-anchor="middle" font-size="11" class="t-red">0.025</text><text x="388.8" y="148.2" text-anchor="middle" font-size="11" class="t-red">0.025</text><text x="235.0" y="108.8" text-anchor="middle" font-size="11" class="t-green">acceptance region 0.95</text><text x="20" y="16" font-size="12" class="t-acc">Two-tailed test at 5%: α/2 = 0.025 in each tail</text><text x="20" y="204" font-size="11" class="t-mute">reject H0 if |z| &gt; 1.96</text></svg>
<div class="tw"><table>
<tr><th class="l">Critical values $z_\alpha$ (as in your slides)</th><th>$\alpha=1\%$</th><th>$\alpha=2\%$</th><th>$\alpha=5\%$</th><th>$\alpha=10\%$</th></tr>
<tr><td class="l">Two-tailed ($\pm$)</td><td>2.58</td><td>2.33</td><td>1.96</td><td>1.645</td></tr>
<tr><td class="l">Right-tailed</td><td>2.33</td><td>2.054</td><td>1.645</td><td>1.28</td></tr>
<tr><td class="l">Left-tailed</td><td>$-2.33$</td><td>$-2.054$</td><td>$-1.645$</td><td>$-1.28$</td></tr>
</table></div>
<svg class="fig" viewBox="0 0 460 150" role="img" aria-label="Three normal curves: left-tailed test with the rejection region below minus 1.645, two-tailed test with both tails beyond 1.96, and right-tailed test with the region above 1.645."><g><polygon points="10.0,116.0 10.0,115.9 10.6,115.9 11.2,115.9 11.8,115.8 12.4,115.8 12.9,115.8 13.5,115.8 14.1,115.7 14.7,115.7 15.3,115.7 15.9,115.6 16.5,115.6 17.1,115.6 17.6,115.5 18.2,115.5 18.8,115.4 19.4,115.3 20.0,115.3 20.6,115.2 21.2,115.1 21.8,115.0 22.4,114.9 22.9,114.8 23.5,114.7 24.1,114.6 24.7,114.5 25.3,114.3 25.9,114.2 26.5,114.0 27.1,113.8 27.6,113.6 28.2,113.4 28.8,113.2 29.4,112.9 30.0,112.7 30.6,112.4 31.2,112.1 31.8,111.8 32.4,111.4 32.9,111.1 33.5,110.7 34.1,110.3 34.7,109.8 35.3,109.4 35.9,108.9 36.5,108.3 37.1,107.8 37.7,107.2 38.2,106.6 38.8,106.0 39.4,105.3 40.0,104.6 40.6,103.9 41.2,103.1 41.8,102.3 42.4,101.4 42.9,100.6 43.5,99.7 44.1,98.7 44.7,97.7 45.3,96.7 45.3,116.0" class="d-red" fill-opacity="0.45"/><polygon points="45.3,116.0 45.3,96.7 46.9,93.8 48.5,90.7 50.0,87.3 51.6,83.8 53.2,80.0 54.8,76.2 56.3,72.3 57.9,68.3 59.5,64.4 61.1,60.6 62.7,56.9 64.2,53.6 65.8,50.5 67.4,47.7 69.0,45.5 70.6,43.6 72.1,42.4 73.7,41.6 75.3,41.4 76.9,41.8 78.4,42.8 80.0,44.2 81.6,46.2 83.2,48.7 84.8,51.5 86.3,54.8 87.9,58.2 89.5,62.0 91.1,65.8 92.6,69.7 94.2,73.7 95.8,77.6 97.4,81.4 99.0,85.1 100.5,88.6 102.1,91.9 103.7,94.9 105.3,97.7 106.9,100.3 108.4,102.6 110.0,104.6 111.6,106.4 113.2,108.0 114.7,109.4 116.3,110.6 117.9,111.6 119.5,112.4 121.1,113.1 122.6,113.7 124.2,114.2 125.8,114.6 127.4,114.9 129.0,115.1 130.5,115.3 132.1,115.5 133.7,115.6 135.3,115.7 136.8,115.8 138.4,115.8 140.0,115.9 140.0,116.0" class="d-green" fill-opacity="0.18"/><polyline points="10.0,115.9 11.1,115.9 12.2,115.8 13.3,115.8 14.3,115.7 15.4,115.7 16.5,115.6 17.6,115.5 18.7,115.4 19.8,115.3 20.8,115.2 21.9,115.0 23.0,114.8 24.1,114.6 25.2,114.3 26.2,114.1 27.3,113.7 28.4,113.3 29.5,112.9 30.6,112.4 31.7,111.8 32.8,111.2 33.8,110.5 34.9,109.7 36.0,108.8 37.1,107.8 38.2,106.7 39.2,105.5 40.3,104.2 41.4,102.8 42.5,101.2 43.6,99.6 44.7,97.8 45.7,95.9 46.8,93.9 47.9,91.8 49.0,89.6 50.1,87.2 51.2,84.8 52.2,82.3 53.3,79.7 54.4,77.1 55.5,74.4 56.6,71.7 57.7,69.0 58.8,66.3 59.8,63.6 60.9,61.0 62.0,58.4 63.1,56.0 64.2,53.7 65.2,51.5 66.3,49.5 67.4,47.7 68.5,46.1 69.6,44.7 70.7,43.5 71.8,42.6 72.8,42.0 73.9,41.5 75.0,41.4 76.1,41.5 77.2,42.0 78.2,42.6 79.3,43.5 80.4,44.7 81.5,46.1 82.6,47.7 83.7,49.5 84.8,51.5 85.8,53.7 86.9,56.0 88.0,58.4 89.1,61.0 90.2,63.6 91.2,66.3 92.3,69.0 93.4,71.7 94.5,74.4 95.6,77.1 96.7,79.7 97.8,82.3 98.8,84.8 99.9,87.2 101.0,89.6 102.1,91.8 103.2,93.9 104.2,95.9 105.3,97.8 106.4,99.6 107.5,101.2 108.6,102.8 109.7,104.2 110.8,105.5 111.8,106.7 112.9,107.8 114.0,108.8 115.1,109.7 116.2,110.5 117.3,111.2 118.3,111.8 119.4,112.4 120.5,112.9 121.6,113.3 122.7,113.7 123.8,114.1 124.8,114.3 125.9,114.6 127.0,114.8 128.1,115.0 129.2,115.2 130.2,115.3 131.3,115.4 132.4,115.5 133.5,115.6 134.6,115.7 135.7,115.7 136.8,115.8 137.8,115.8 138.9,115.9 140.0,115.9" fill="none" class="s-acc" stroke-width="2"/><line x1="0" y1="116.0" x2="150" y2="116.0" stroke="currentColor"/><line x1="45.3" y1="84.7" x2="45.3" y2="121.0" class="s-red" stroke-width="1.5"/><text x="45.3" y="133.0" text-anchor="middle" font-size="10" class="t-red">-1.645</text><text x="75" y="14" text-anchor="middle" font-size="11" class="t-acc">Left-tailed 5%</text><text x="75" y="146" text-anchor="middle" font-size="10" class="t-mute">H1: μ &lt; μ0</text></g><g transform="translate(155,0)"><polygon points="110.4,116.0 110.4,105.1 110.9,105.6 111.4,106.2 111.9,106.7 112.4,107.2 112.9,107.7 113.4,108.2 113.8,108.6 114.3,109.1 114.8,109.5 115.3,109.8 115.8,110.2 116.3,110.6 116.8,110.9 117.3,111.2 117.8,111.5 118.3,111.8 118.8,112.1 119.3,112.3 119.8,112.5 120.3,112.8 120.8,113.0 121.2,113.2 121.7,113.4 122.2,113.6 122.7,113.7 123.2,113.9 123.7,114.0 124.2,114.2 124.7,114.3 125.2,114.4 125.7,114.6 126.2,114.7 126.7,114.8 127.2,114.9 127.7,114.9 128.2,115.0 128.6,115.1 129.1,115.2 129.6,115.2 130.1,115.3 130.6,115.4 131.1,115.4 131.6,115.5 132.1,115.5 132.6,115.5 133.1,115.6 133.6,115.6 134.1,115.6 134.6,115.7 135.1,115.7 135.6,115.7 136.1,115.8 136.5,115.8 137.0,115.8 137.5,115.8 138.0,115.8 138.5,115.8 139.0,115.9 139.5,115.9 140.0,115.9 140.0,116.0" class="d-red" fill-opacity="0.45"/><polygon points="10.0,116.0 10.0,115.9 10.5,115.9 11.0,115.9 11.5,115.8 12.0,115.8 12.5,115.8 13.0,115.8 13.5,115.8 13.9,115.8 14.4,115.7 14.9,115.7 15.4,115.7 15.9,115.6 16.4,115.6 16.9,115.6 17.4,115.5 17.9,115.5 18.4,115.5 18.9,115.4 19.4,115.4 19.9,115.3 20.4,115.2 20.9,115.2 21.4,115.1 21.8,115.0 22.3,114.9 22.8,114.9 23.3,114.8 23.8,114.7 24.3,114.6 24.8,114.4 25.3,114.3 25.8,114.2 26.3,114.0 26.8,113.9 27.3,113.7 27.8,113.6 28.3,113.4 28.8,113.2 29.2,113.0 29.7,112.8 30.2,112.5 30.7,112.3 31.2,112.1 31.7,111.8 32.2,111.5 32.7,111.2 33.2,110.9 33.7,110.6 34.2,110.2 34.7,109.8 35.2,109.5 35.7,109.1 36.2,108.6 36.6,108.2 37.1,107.7 37.6,107.2 38.1,106.7 38.6,106.2 39.1,105.6 39.6,105.1 39.6,116.0" class="d-red" fill-opacity="0.45"/><polygon points="39.6,116.0 39.6,105.1 40.8,103.6 42.0,102.0 43.1,100.3 44.3,98.4 45.5,96.4 46.7,94.2 47.9,91.9 49.0,89.5 50.2,86.9 51.4,84.2 52.6,81.5 53.8,78.6 54.9,75.7 56.1,72.8 57.3,69.9 58.5,66.9 59.7,64.0 60.8,61.1 62.0,58.4 63.2,55.7 64.4,53.3 65.6,50.9 66.7,48.8 67.9,46.9 69.1,45.3 70.3,43.9 71.5,42.8 72.6,42.0 73.8,41.6 75.0,41.4 76.2,41.6 77.4,42.0 78.5,42.8 79.7,43.9 80.9,45.3 82.1,46.9 83.3,48.8 84.4,50.9 85.6,53.3 86.8,55.7 88.0,58.4 89.2,61.1 90.3,64.0 91.5,66.9 92.7,69.9 93.9,72.8 95.1,75.7 96.2,78.6 97.4,81.5 98.6,84.2 99.8,86.9 101.0,89.5 102.1,91.9 103.3,94.2 104.5,96.4 105.7,98.4 106.8,100.3 108.0,102.0 109.2,103.6 110.4,105.1 110.4,116.0" class="d-green" fill-opacity="0.18"/><polyline points="10.0,115.9 11.1,115.9 12.2,115.8 13.3,115.8 14.3,115.7 15.4,115.7 16.5,115.6 17.6,115.5 18.7,115.4 19.8,115.3 20.8,115.2 21.9,115.0 23.0,114.8 24.1,114.6 25.2,114.3 26.2,114.1 27.3,113.7 28.4,113.3 29.5,112.9 30.6,112.4 31.7,111.8 32.8,111.2 33.8,110.5 34.9,109.7 36.0,108.8 37.1,107.8 38.2,106.7 39.2,105.5 40.3,104.2 41.4,102.8 42.5,101.2 43.6,99.6 44.7,97.8 45.7,95.9 46.8,93.9 47.9,91.8 49.0,89.6 50.1,87.2 51.2,84.8 52.2,82.3 53.3,79.7 54.4,77.1 55.5,74.4 56.6,71.7 57.7,69.0 58.8,66.3 59.8,63.6 60.9,61.0 62.0,58.4 63.1,56.0 64.2,53.7 65.2,51.5 66.3,49.5 67.4,47.7 68.5,46.1 69.6,44.7 70.7,43.5 71.8,42.6 72.8,42.0 73.9,41.5 75.0,41.4 76.1,41.5 77.2,42.0 78.2,42.6 79.3,43.5 80.4,44.7 81.5,46.1 82.6,47.7 83.7,49.5 84.8,51.5 85.8,53.7 86.9,56.0 88.0,58.4 89.1,61.0 90.2,63.6 91.2,66.3 92.3,69.0 93.4,71.7 94.5,74.4 95.6,77.1 96.7,79.7 97.8,82.3 98.8,84.8 99.9,87.2 101.0,89.6 102.1,91.8 103.2,93.9 104.2,95.9 105.3,97.8 106.4,99.6 107.5,101.2 108.6,102.8 109.7,104.2 110.8,105.5 111.8,106.7 112.9,107.8 114.0,108.8 115.1,109.7 116.2,110.5 117.3,111.2 118.3,111.8 119.4,112.4 120.5,112.9 121.6,113.3 122.7,113.7 123.8,114.1 124.8,114.3 125.9,114.6 127.0,114.8 128.1,115.0 129.2,115.2 130.2,115.3 131.3,115.4 132.4,115.5 133.5,115.6 134.6,115.7 135.7,115.7 136.8,115.8 137.8,115.8 138.9,115.9 140.0,115.9" fill="none" class="s-acc" stroke-width="2"/><line x1="0" y1="116.0" x2="150" y2="116.0" stroke="currentColor"/><line x1="110.4" y1="93.1" x2="110.4" y2="121.0" class="s-red" stroke-width="1.5"/><text x="110.4" y="133.0" text-anchor="middle" font-size="10" class="t-red">1.96</text><line x1="39.6" y1="93.1" x2="39.6" y2="121.0" class="s-red" stroke-width="1.5"/><text x="39.6" y="133.0" text-anchor="middle" font-size="10" class="t-red">-1.96</text><text x="75" y="14" text-anchor="middle" font-size="11" class="t-acc">Two-tailed 5%</text><text x="75" y="146" text-anchor="middle" font-size="10" class="t-mute">H1: μ ≠ μ0</text></g><g transform="translate(310,0)"><polygon points="104.7,116.0 104.7,96.7 105.3,97.7 105.9,98.7 106.5,99.7 107.1,100.6 107.6,101.4 108.2,102.3 108.8,103.1 109.4,103.9 110.0,104.6 110.6,105.3 111.2,106.0 111.8,106.6 112.3,107.2 112.9,107.8 113.5,108.3 114.1,108.9 114.7,109.4 115.3,109.8 115.9,110.3 116.5,110.7 117.1,111.1 117.6,111.4 118.2,111.8 118.8,112.1 119.4,112.4 120.0,112.7 120.6,112.9 121.2,113.2 121.8,113.4 122.4,113.6 122.9,113.8 123.5,114.0 124.1,114.2 124.7,114.3 125.3,114.5 125.9,114.6 126.5,114.7 127.1,114.8 127.6,114.9 128.2,115.0 128.8,115.1 129.4,115.2 130.0,115.3 130.6,115.3 131.2,115.4 131.8,115.5 132.4,115.5 132.9,115.6 133.5,115.6 134.1,115.6 134.7,115.7 135.3,115.7 135.9,115.7 136.5,115.8 137.1,115.8 137.6,115.8 138.2,115.8 138.8,115.9 139.4,115.9 140.0,115.9 140.0,116.0" class="d-red" fill-opacity="0.45"/><polygon points="10.0,116.0 10.0,115.9 11.6,115.8 13.2,115.8 14.7,115.7 16.3,115.6 17.9,115.5 19.5,115.3 21.0,115.1 22.6,114.9 24.2,114.6 25.8,114.2 27.4,113.7 28.9,113.1 30.5,112.4 32.1,111.6 33.7,110.6 35.3,109.4 36.8,108.0 38.4,106.4 40.0,104.6 41.6,102.6 43.1,100.3 44.7,97.7 46.3,94.9 47.9,91.9 49.5,88.6 51.0,85.1 52.6,81.4 54.2,77.6 55.8,73.7 57.4,69.7 58.9,65.8 60.5,62.0 62.1,58.2 63.7,54.8 65.2,51.5 66.8,48.7 68.4,46.2 70.0,44.2 71.6,42.8 73.1,41.8 74.7,41.4 76.3,41.6 77.9,42.4 79.4,43.6 81.0,45.5 82.6,47.7 84.2,50.5 85.8,53.6 87.3,56.9 88.9,60.6 90.5,64.4 92.1,68.3 93.7,72.3 95.2,76.2 96.8,80.0 98.4,83.8 100.0,87.3 101.5,90.7 103.1,93.8 104.7,96.7 104.7,116.0" class="d-green" fill-opacity="0.18"/><polyline points="10.0,115.9 11.1,115.9 12.2,115.8 13.3,115.8 14.3,115.7 15.4,115.7 16.5,115.6 17.6,115.5 18.7,115.4 19.8,115.3 20.8,115.2 21.9,115.0 23.0,114.8 24.1,114.6 25.2,114.3 26.2,114.1 27.3,113.7 28.4,113.3 29.5,112.9 30.6,112.4 31.7,111.8 32.8,111.2 33.8,110.5 34.9,109.7 36.0,108.8 37.1,107.8 38.2,106.7 39.2,105.5 40.3,104.2 41.4,102.8 42.5,101.2 43.6,99.6 44.7,97.8 45.7,95.9 46.8,93.9 47.9,91.8 49.0,89.6 50.1,87.2 51.2,84.8 52.2,82.3 53.3,79.7 54.4,77.1 55.5,74.4 56.6,71.7 57.7,69.0 58.8,66.3 59.8,63.6 60.9,61.0 62.0,58.4 63.1,56.0 64.2,53.7 65.2,51.5 66.3,49.5 67.4,47.7 68.5,46.1 69.6,44.7 70.7,43.5 71.8,42.6 72.8,42.0 73.9,41.5 75.0,41.4 76.1,41.5 77.2,42.0 78.2,42.6 79.3,43.5 80.4,44.7 81.5,46.1 82.6,47.7 83.7,49.5 84.8,51.5 85.8,53.7 86.9,56.0 88.0,58.4 89.1,61.0 90.2,63.6 91.2,66.3 92.3,69.0 93.4,71.7 94.5,74.4 95.6,77.1 96.7,79.7 97.8,82.3 98.8,84.8 99.9,87.2 101.0,89.6 102.1,91.8 103.2,93.9 104.2,95.9 105.3,97.8 106.4,99.6 107.5,101.2 108.6,102.8 109.7,104.2 110.8,105.5 111.8,106.7 112.9,107.8 114.0,108.8 115.1,109.7 116.2,110.5 117.3,111.2 118.3,111.8 119.4,112.4 120.5,112.9 121.6,113.3 122.7,113.7 123.8,114.1 124.8,114.3 125.9,114.6 127.0,114.8 128.1,115.0 129.2,115.2 130.2,115.3 131.3,115.4 132.4,115.5 133.5,115.6 134.6,115.7 135.7,115.7 136.8,115.8 137.8,115.8 138.9,115.9 140.0,115.9" fill="none" class="s-acc" stroke-width="2"/><line x1="0" y1="116.0" x2="150" y2="116.0" stroke="currentColor"/><line x1="104.7" y1="84.7" x2="104.7" y2="121.0" class="s-red" stroke-width="1.5"/><text x="104.7" y="133.0" text-anchor="middle" font-size="10" class="t-red">1.645</text><text x="75" y="14" text-anchor="middle" font-size="11" class="t-acc">Right-tailed 5%</text><text x="75" y="146" text-anchor="middle" font-size="10" class="t-mute">H1: μ &gt; μ0</text></g></svg>
<div class="box tip"><p class="t">Exam tip: choosing the tail from the wording</p>
<div class="tw"><table>
<tr><th class="l">Words in the question</th><th class="l">$H_1$</th><th>Tail</th></tr>
<tr><td class="l">"differ", "changed", "same?", "equally popular", "consistent with", "significant difference"</td><td class="l">$\neq$</td><td class="b">two</td></tr>
<tr><td class="l">"increased", "more than", "better", "successful", "exceeds", "inferior" (more defects)</td><td class="l">$&gt;$</td><td class="p">right</td></tr>
<tr><td class="l">"reduced", "decrease", "less than", "faster" (time falls), "below"</td><td class="l">$&lt;$</td><td class="p">left</td></tr>
</table></div>
<p>The sign is attached to the quantity as you define it. "Has the optimisation reduced the time?" with $d=\text{Before}-\text{After}$ is right-tailed ($\mu_d&gt;0$), but with $d=\text{After}-\text{Before}$ it is left-tailed.</p></div>
<div class="box exam"><p class="t">Asked in CAT-2 F1 2026-27 (Q3) and FAT F1 Nov 2026 (Q5)</p><p>Both papers hide the tail in the wording: "Can it be reasonably concluded that the products of the first factory are <b>inferior</b> to the second?" and "Find whether there is a significant <b>decrease</b> in the consumption of tea". Both are one-tailed tests; writing $\neq$ there costs the hypothesis marks. Solved in lesson m3-3.</p></div>
<div class="box formula"><p class="t">General large-sample statistic (class-slide form)</p>
$$Z=\frac{t-E(t)}{\text{S.E.}(t)}$$
<p>Here $t$ is the sample statistic ($\bar{x}$, $p$, $\bar{x}_1-\bar{x}_2$, $p_1-p_2$), $E(t)$ is its value when $H_0$ is true, and S.E.$(t)$ is its standard error. The calculated value (C.V.) $|Z|$ is compared with the tabulated value (T.V.) $z_\alpha$: if $|Z|&lt;z_\alpha$ accept $H_0$; if $|Z|&gt;z_\alpha$ reject $H_0$. Values of the statistic that lead to rejection form the <b>critical (rejection) region</b>; the rest form the <b>acceptance region</b>.</p></div>
<p>The <b>p-value</b> is the probability, assuming $H_0$ is true, of getting a statistic at least as extreme as the one observed. Rule: reject $H_0$ when p-value $&lt;\alpha$. This is the same decision as comparing with the critical value.</p>

<div class="box"><p class="t">The six steps (write them in every exam answer)</p>
<ol>
<li>State $H_0$ and $H_1$ (decide one- or two-tailed from the wording).</li>
<li>Choose the level of significance $\alpha$ (5% if not given).</li>
<li>Choose the test and write its statistic formula (z, t, F, $\chi^2$) and degrees of freedom.</li>
<li>Compute the statistic from the data.</li>
<li>Read the critical (table) value.</li>
<li>Decision and conclusion: if $|\text{calculated}| &gt; \text{table}$ (in the direction of $H_1$), reject $H_0$; otherwise accept $H_0$. End with one plain-English sentence about the original problem.</li>
</ol></div>

<div class="box formula"><p class="t">Formulas: p-value of a z statistic</p>
<p>Right-tailed: $p=P(Z\ge z)$. Left-tailed: $p=P(Z\le z)$. Two-tailed: $p=2P(Z\ge|z|)$. Reject $H_0$ when $p&lt;\alpha$.</p></div>
<h3>The six steps on one problem (from your class slides)</h3>
<p>An ambulance service claims that it takes on average less than 10 minutes to reach its destination in emergency calls. A sample of 36 calls has a mean of 11 minutes and a variance of 16 (minutes squared). Test the claim at 5%. Click through the steps.</p>
<div class="steps">
<div class="st"><b>Step 1: hypotheses.</b> We are checking whether the data contradict the claim "mean below 10". The null carries the equality: $H_0:\mu=10$ (claim holds at the boundary), $H_1:\mu&gt;10$ (it takes longer). Right-tailed.</div>
<div class="st"><b>Step 2: level.</b> $\alpha=0.05$.</div>
<div class="st"><b>Step 3: test.</b> $n=36$ is large, so a z-test: $Z=\dfrac{\bar{x}-\mu_0}{s/\sqrt{n}}$. Variance 16 means $s=4$ (take the square root!).</div>
<div class="st"><b>Step 4: compute.</b> $SE=4/\sqrt{36}=0.6667$; $Z=\dfrac{11-10}{0.6667}=1.5$.</div>
<div class="st"><b>Step 5: table value.</b> Right-tailed 5%: $z_{0.05}=1.645$. (p-value $=P(Z&gt;1.5)=0.0668$.)</div>
<div class="st"><b>Step 6: decide and conclude.</b> $1.5&lt;1.645$ (and $0.0668&gt;0.05$): accept $H_0$. The sample does not give significant evidence against the service's claim; your slides record "$Z=1.5$; accepted".</div>
</div>
<div class="reveal"><button type="button" class="btn">Try it first: what if the variance were 9?</button><div hidden><p>$s=3$, $SE=3/6=0.5$, $Z=(11-10)/0.5=2.0&gt;1.645$: now $H_0$ is rejected and the claim is contradicted. A smaller spread makes the same 1-minute gap significant.</p></div></div>
<h2>4. Worked examples</h2>
<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Write $H_0$ and $H_1$, and say whether each is one- or two-tailed: (a) A team claims a new caching layer has reduced the mean API response time below the old 200 ms. (b) A temperature sensor should read with zero mean bias; is it biased? (c) Is a new classifier's mean accuracy at least as good as the old 88%? (The manager fears it is worse.)</p>
<p class="sol">Solution</p>
<ol><li>(a) The claim to be proved is "reduced": $H_0:\mu=200$, $H_1:\mu&lt;200$. Left-tailed.</li>
<li>(b) "Biased" means either direction: $H_0:\mu=0$, $H_1:\mu\neq0$. Two-tailed.</li>
<li>(c) The fear is "worse": $H_0:\mu=88$, $H_1:\mu&lt;88$. Left-tailed.</li></ol>
<p class="ans">Answer: (a) left-tailed, (b) two-tailed, (c) left-tailed. $H_0$ always carries the equality.</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Response times are $N(\mu,4^2)$. From $n=16$ requests we test $H_0:\mu=50$ against $H_1:\mu=52$ and reject $H_0$ when $\bar{x}&gt;51.5$. Find $\alpha$, $\beta$ and the power.</p>
<p class="sol">Solution</p>
<ol><li>Standard error of $\bar{x}$: $\sigma/\sqrt{n}=4/\sqrt{16}=1$.</li>
<li>$\alpha=P(\bar{x}&gt;51.5\mid\mu=50)=P\!\left(Z&gt;\frac{51.5-50}{1}\right)=P(Z&gt;1.5)=1-0.9332=0.0668$.</li>
<li>$\beta=P(\bar{x}\le51.5\mid\mu=52)=P\!\left(Z\le\frac{51.5-52}{1}\right)=P(Z\le-0.5)=0.3085$.</li>
<li>Power $=1-\beta=0.6915$.</li></ol>
<p class="ans">Answer: $\alpha=0.0668$, $\beta=0.3085$, power $=0.6915$.</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">A coin is tossed 10 times to test $H_0:p=0.5$ against $H_1:p=0.7$ ($p$ = probability of head). $H_0$ is rejected if 8 or more heads appear. Find the probabilities of Type I and Type II errors.</p>
<p class="sol">Solution</p>
<ol><li>$X$ = number of heads $\sim B(10,p)$. Critical region: $X\ge8$.</li>
<li>$\alpha=P(X\ge8\mid p=0.5)=\frac{\binom{10}{8}+\binom{10}{9}+\binom{10}{10}}{2^{10}}=\frac{45+10+1}{1024}=\frac{56}{1024}=0.0547$.</li>
<li>Under $p=0.7$: $P(X\ge8)=45(0.7)^8(0.3)^2+10(0.7)^9(0.3)+(0.7)^{10}=0.2335+0.1211+0.0282=0.3828$.</li>
<li>$\beta=P(X\le7\mid p=0.7)=1-0.3828=0.6172$. Power $=0.3828$.</li></ol>
<p class="ans">Answer: $P(\text{Type I})=0.0547$, $P(\text{Type II})=0.6172$. Ten tosses are too few: the power is low.</p></div>


<div class="wex"><p class="lab">Worked example 4 (p-values)</p>
<p class="q">Find the p-value and the decision at 5% and 1%: (a) right-tailed test, $z=2.40$; (b) two-tailed test, $z=-2.00$; (c) left-tailed test, $z=-1.20$.</p>
<p class="sol">Solution</p>
<ol><li>(a) $p=P(Z\ge2.40)=1-0.9918=0.0082$: below 0.05 and below 0.01, reject at both levels.</li>
<li>(b) $p=2P(Z\ge2.00)=2(0.0228)=0.0455$: below 0.05 (reject) but above 0.01 (accept).</li>
<li>(c) $p=P(Z\le-1.20)=0.1151$: above both, accept at both levels.</li></ol>
<p class="ans">Answer: 0.0082, 0.0455, 0.1151. The p-value is the smallest $\alpha$ at which you would reject.</p></div>

<div class="wex"><p class="lab">Worked example 5 (Type II error of a two-tailed test)</p>
<p class="q">$X\sim N(\mu,10^2)$, $n=25$. Test $H_0:\mu=100$ against $H_1:\mu\neq100$ at 5%. Find $\beta$ and the power if the true mean is 104.</p>
<p class="sol">Solution</p>
<ol><li>$SE=10/5=2$. Accept $H_0$ when $100-1.96(2)\le\bar{x}\le100+1.96(2)$, i.e. $96.08\le\bar{x}\le103.92$.</li>
<li>$\beta=P(96.08\le\bar{x}\le103.92\mid\mu=104)=\Phi\!\left(\frac{103.92-104}{2}\right)-\Phi\!\left(\frac{96.08-104}{2}\right)=\Phi(-0.04)-\Phi(-3.96)$.</li>
<li>$=0.4840-0.0000=0.4840$. Power $=0.5160$.</li></ol>
<p class="ans">Answer: $\beta\approx0.484$: a true shift of 4 units (2 standard errors) is detected only about half the time.</p></div>

<div class="wex"><p class="lab">Worked example 6 (discrete critical region)</p>
<p class="q">One observation $X$ is taken from a Poisson distribution to test $H_0:\lambda=1$ against $H_1:\lambda=2$. $H_0$ is rejected if $X\ge3$. Find $\alpha$ and $\beta$.</p>
<p class="sol">Solution</p>
<ol><li>$\alpha=P(X\ge3\mid\lambda=1)=1-e^{-1}\left(1+1+\tfrac12\right)=1-2.5e^{-1}=1-0.9197=0.0803$.</li>
<li>$\beta=P(X\le2\mid\lambda=2)=e^{-2}\left(1+2+\tfrac{4}{2}\right)=5e^{-2}=0.6767$.</li></ol>
<p class="ans">Answer: $\alpha=0.0803$, $\beta=0.6767$, power $=0.3233$. With one observation, the test is weak.</p></div>

<div class="box note"><p class="t">Beyond the syllabus: sample size for a wanted power</p>
<p>For a one-tailed z-test of a mean that must have level $\alpha$ and power $1-\beta$ against a true shift $\delta$: $n=\left(\dfrac{(z_\alpha+z_\beta)\sigma}{\delta}\right)^2$. With $\sigma=10$, $\delta=5$, $\alpha=0.05$ ($1.645$), $\beta=0.10$ ($1.2816$): $n=(2.9266\times2)^2=34.26$, so 35 observations.</p></div>
<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Putting the sample value in the hypothesis ("$H_0:\bar{x}=51.5$"). Hypotheses are about $\mu$, $P$, $\sigma$.</li>
<li>Choosing one- or two-tailed after looking at the data. Decide from the question's wording only.</li>
<li>Using 1.96 for a one-tailed 5% test. One-tailed 5% uses 1.645; two-tailed 5% uses 1.96.</li>
<li>Writing "$H_0$ is proved true". We only say "accept" or "do not reject" $H_0$: the data are consistent with it.</li>
<li>Mixing up the errors: Type I = rejecting a true $H_0$; Type II = accepting a false $H_0$.</li>
</ul></div>


<div class="tool"><p class="tt">Critical value and p-value finder <span>z, t, chi-square, F</span></p>
<div class="row"><label>Distribution <select data-x="dist"><option value="z">z (normal)</option><option value="t">t</option><option value="c">chi-square</option><option value="f">F</option></select></label>
<label>df 1 <input data-x="d1" size="4" value="9"></label> <label>df 2 <input data-x="d2" size="4" value="11"></label></div>
<div class="row"><label>alpha <select data-x="al"><option>0.05</option><option>0.01</option><option>0.10</option><option>0.02</option></select></label>
<label>Tail <select data-x="tl"><option value="2">two-tailed</option><option value="r">right-tailed</option><option value="l">left-tailed</option></select></label>
<label>Your statistic <input data-x="st" size="7" value="2.00"></label> <button class="btn p" data-x="go">Find</button></div>
<div class="out" data-x="out"></div>
<p>Chi-square and F tests in this module are right-tailed; the finder still shows the other tails if you ask. df 2 is used only for F.</p></div>
<details class="ans"><summary>Try yourself: $f(x)=1/\theta$ on $0\le x\le\theta$; $H_0:\theta=1$ vs $H_1:\theta=2$; one observation; reject $H_0$ if $x\ge0.9$. Find $\alpha$ and $\beta$.</summary>
<p>$\alpha=P(X\ge0.9\mid\theta=1)=1-0.9=0.1$. $\beta=P(X&lt;0.9\mid\theta=2)=0.9/2=0.45$. Power $=0.55$.</p></details>

<div class="reveal"><button type="button" class="btn">Try it first: 5 coin tosses</button><div hidden><p>To test $H_0:p=0.5$ against $H_1:p&gt;0.5$, a coin is tossed 5 times and $H_0$ is rejected only if all 5 are heads. $\alpha=(0.5)^5=1/32=0.03125$. If really $p=0.8$: power $=0.8^5=0.3277$, so $\beta=0.6723$.</p></div></div>
<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Type I error</div><div class="bk">Reject $H_0$ when it is true. $P=\alpha$ = level of significance. Producer's risk.</div></div>
<div class="flip"><div class="fr">Type II error</div><div class="bk">Accept $H_0$ when it is false. $P=\beta$. Consumer's risk.</div></div>
<div class="flip"><div class="fr">Power</div><div class="bk">$1-\beta=P(\text{reject }H_0\mid H_1\text{ true})$</div></div>
<div class="flip"><div class="fr">Simple vs composite</div><div class="bk">Simple fixes every parameter ($\mu=50$, $\sigma$ known). Composite leaves something free ($\mu&gt;50$, or $\sigma$ unknown).</div></div>
<div class="flip"><div class="fr">z values two-tailed 5% / 1%</div><div class="bk">$\pm1.96$ / $\pm2.58$</div></div>
<div class="flip"><div class="fr">z values one-tailed 5% / 1%</div><div class="bk">1.645 / 2.33</div></div>
<div class="flip"><div class="fr">p-value rule</div><div class="bk">Reject $H_0$ when p-value $&lt;\alpha$.</div></div>
<div class="flip"><div class="fr">Large-sample statistic</div><div class="bk">$Z=\dfrac{t-E(t)}{\text{S.E.}(t)}$</div></div>
</div>
`,
  quiz: [
    {q: 'A Type I error is committed when we', o: ['accept a true $H_0$', 'reject a true $H_0$', 'accept a false $H_0$', 'reject a false $H_0$'], a: 1, w: 'Type I = rejecting $H_0$ although it is true; its probability is $\\alpha$.'},
    {q: 'The power of a test equals', o: ['$\\alpha$', '$1-\\alpha$', '$\\beta$', '$1-\\beta$'], a: 3, w: 'Power is the probability of rejecting $H_0$ when it is false, which is $1-\\beta$.'},
    {q: 'For $N(\\mu,\\sigma^2)$ with $\\sigma$ unknown, the hypothesis $\\mu=10$ is', o: ['simple', 'composite', 'alternative', 'neither'], a: 1, w: 'A hypothesis is simple only if every parameter is fixed; $\\sigma$ is left free, so it is composite.'},
    {q: 'The critical value of $z$ for a right-tailed test at 5% is', o: ['1.96', '2.58', '1.645', '2.33'], a: 2, w: 'All 5% sits in one tail: $z_{0.05}=1.645$.'},
    {q: 'A sample gives p-value $=0.03$. At $\\alpha=0.01$ you should', o: ['reject $H_0$', 'not reject $H_0$', 'reject $H_1$ and prove $H_0$', 'change to a one-tailed test'], a: 1, w: 'Reject only when p-value $<\\alpha$; $0.03>0.01$, so $H_0$ is not rejected.'},
    {q: 'With the sample size fixed, decreasing $\\alpha$ from 5% to 1% will usually', o: ['decrease $\\beta$', 'increase $\\beta$', 'leave $\\beta$ unchanged', 'make power 1'], a: 1, w: 'A smaller rejection region makes it harder to reject a false $H_0$, so $\\beta$ rises.'},
    {q: 'For a two-tailed z-test at the 2% level the table value (from your slides) is', o: ['2.054', '2.33', '2.58', '1.96'], a: 1, w: 'Two-tailed 2% puts 1% in each tail, so $z=2.33$ (the same number as the one-tailed 1% value).'},
    {q: '"Has the new build reduced the mean memory use below 512 MB?" The alternative is', o: ['$\\mu\\neq512$', '$\\mu>512$', '$\\mu<512$', '$\\mu=512$'], a: 2, w: '"Reduced below" is a left-tailed claim: $H_1:\\mu<512$.'},
    {q: 'Type I error is also called', o: ["consumer's risk", "producer's risk", 'sampling error', 'standard error'], a: 1, w: "Rejecting a true $H_0$ is like rejecting a good lot, a loss to the producer. Consumer's risk is the Type II error (accepting a bad lot)."},
    {q: String.raw`A two-tailed z-test gives $z=-2.00$. The p-value is about`, o: ['0.0228', '0.0455', '0.9772', '0.05'], a: 1, w: String.raw`Two-tailed: $p=2P(Z\ge2)=2(0.0228)=0.0455$. 0.0228 is the one-tail area only.`},
    {q: String.raw`A coin is tossed 5 times to test $H_0:p=0.5$; $H_0$ is rejected only if all 5 are heads. The size $\alpha$ is`, o: ['1/5', '1/10', '1/32', '5/32'], a: 2, w: String.raw`$\alpha=P(5\text{ heads}\mid p=0.5)=(1/2)^5=1/32$.`},
    {q: 'Spot the error: a student writes "$H_0:\\bar{x}=52$, $H_1:\\bar{x}\\neq52$".', o: ['Nothing is wrong', 'Hypotheses must be about the parameter $\\mu$, not the sample mean', '$H_1$ should be one-tailed', '$H_0$ should use $\\neq$'], a: 1, w: 'The sample mean is known exactly once the data are collected; hypotheses are statements about the unknown population mean $\\mu$.'},
    {q: 'The critical region of a test is', o: ['the set of values of the statistic for which $H_0$ is accepted', 'the set of values of the statistic for which $H_0$ is rejected', 'the area $1-\\alpha$', 'the region where $H_1$ is false'], a: 1, w: 'The critical (rejection) region has probability $\\alpha$ under $H_0$; the rest is the acceptance region.'},
    {q: 'A p-value of 0.003 means', o: ['reject $H_0$ at 5% but not at 1%', 'reject $H_0$ at both 5% and 1%', 'accept $H_0$ at both levels', '$H_0$ is true with probability 0.003'], a: 1, w: '0.003 is below both 0.05 and 0.01. A p-value is not the probability that $H_0$ is true.'},
    {q: 'For the same data, switching from a two-tailed to a correctly chosen one-tailed test at the same $\\alpha$', o: ['raises the power', 'lowers the power', 'changes $\\alpha$', 'changes the statistic'], a: 0, w: 'All of $\\alpha$ goes into one tail, so the critical value is smaller (1.645 instead of 1.96) and a real effect in that direction is easier to detect.'}
  ],
  exam: [
    {q: 'Define with examples: (i) null and alternative hypothesis, (ii) simple and composite hypothesis, (iii) Type I and Type II errors, (iv) level of significance and critical region, (v) one-tailed and two-tailed tests. Write the general procedure for testing a hypothesis.', m: 10, ans: String.raw`<ol>
<li><b>Null hypothesis</b> $H_0$: a statement of no difference, tested for possible rejection, e.g. $H_0:\mu=200$ ms (mean response time unchanged). <b>Alternative</b> $H_1$: the statement accepted when $H_0$ is rejected, e.g. $H_1:\mu\neq200$, $\mu&gt;200$ or $\mu&lt;200$.</li>
<li><b>Simple</b>: completely specifies the distribution, e.g. $N(\mu,25)$ with $\mu=10$. <b>Composite</b>: does not, e.g. $\mu&gt;10$, or $\mu=10$ with $\sigma$ unknown.</li>
<li><b>Type I error</b>: rejecting $H_0$ when it is true; $P=\alpha$. <b>Type II error</b>: accepting $H_0$ when it is false; $P=\beta$. Power $=1-\beta$.</li>
<li><b>Level of significance</b> $\alpha$: the maximum probability of Type I error we accept, usually 5% or 1%. <b>Critical region</b>: the set of values of the test statistic for which $H_0$ is rejected; its probability under $H_0$ is $\alpha$.</li>
<li><b>One-tailed</b>: $H_1$ has $&gt;$ or $&lt;$, the whole $\alpha$ in one tail (z: 1.645 at 5%). <b>Two-tailed</b>: $H_1$ has $\neq$, $\alpha/2$ in each tail (z: $\pm1.96$ at 5%).</li>
<li><b>Procedure</b>: (1) state $H_0$, $H_1$; (2) fix $\alpha$; (3) choose the test statistic and its distribution and df; (4) compute it; (5) find the table value; (6) reject $H_0$ if the calculated value lies in the critical region, otherwise accept, and state the conclusion in words.</li></ol>`},
    {q: 'Given the density $f(x,\theta)=\frac{1}{\theta}$, $0\le x\le\theta$. To test $H_0:\theta=1$ against $H_1:\theta=2$ a single observation is taken and $H_0$ is rejected if $x\ge0.9$. Find the probabilities of Type I and Type II errors and the power of the test.', m: 6, ans: String.raw`<ol>
<li>Critical region $W=\{x\ge0.9\}$.</li>
<li>$\alpha=P(x\in W\mid\theta=1)=\int_{0.9}^{1}1\,dx=0.1$.</li>
<li>$\beta=P(x\notin W\mid\theta=2)=\int_{0}^{0.9}\frac{1}{2}\,dx=0.45$.</li>
<li>Power $=1-\beta=0.55$.</li></ol>`},
    {q: 'A process produces values $X\sim N(\mu,10^2)$. A sample of 25 is used to test $H_0:\mu=100$ against $H_1:\mu&gt;100$ at the 5% level. (a) Find the critical value of $\bar{x}$. (b) If in fact $\mu=105$, find the probability of a Type II error and the power.', m: 8, ans: String.raw`<ol>
<li>$SE=\sigma/\sqrt{n}=10/5=2$. Right-tailed, 5%: reject if $z&gt;1.645$.</li>
<li>(a) $\bar{x}_c=100+1.645\times2=103.29$. Reject $H_0$ if $\bar{x}&gt;103.29$.</li>
<li>(b) $\beta=P(\bar{x}\le103.29\mid\mu=105)=P\!\left(Z\le\frac{103.29-105}{2}\right)=P(Z\le-0.855)=0.1963$.</li>
<li>Power $=1-0.1963=0.8037$. About 80% of the time a true mean of 105 will be detected.</li></ol>`},
    {q: 'A batch is accepted if a random sample of 20 items contains at most 2 defectives; otherwise it is rejected. Treat $H_0:p=0.05$ (good batch) and $H_1:p=0.15$ (bad batch). Find the producer\'s risk and the consumer\'s risk.', m: 6, ans: String.raw`<ol>
<li>$X$ = defectives $\sim B(20,p)$. Reject $H_0$ if $X\ge3$.</li>
<li>Producer's risk $\alpha=P(X\ge3\mid p=0.05)=1-[0.95^{20}+20(0.05)(0.95)^{19}+190(0.05)^2(0.95)^{18}]=1-[0.3585+0.3774+0.1887]=0.0755$.</li>
<li>Consumer's risk $\beta=P(X\le2\mid p=0.15)=0.85^{20}+20(0.15)(0.85)^{19}+190(0.15)^2(0.85)^{18}=0.0388+0.1368+0.2293=0.4049$.</li>
<li>So about 7.6% of good batches are wrongly rejected and about 40.5% of bad batches are wrongly accepted.</li></ol>`},
    {q: 'Let $X$ have density $f(x)=\\theta e^{-\\theta x}$, $x&gt;0$. To test $H_0:\\theta=2$ against $H_1:\\theta=1$, one observation is taken and $H_0$ is rejected if $x\\ge1$. Find the sizes of Type I and Type II errors and the power.', m: 6, ans: String.raw`<ol>
<li>$P(X\ge c)=e^{-\theta c}$ for an exponential variable.</li>
<li>$\alpha=P(X\ge1\mid\theta=2)=e^{-2}=0.1353$.</li>
<li>$\beta=P(X&lt;1\mid\theta=1)=1-e^{-1}=0.6321$.</li>
<li>Power $=1-\beta=e^{-1}=0.3679$.</li>
<li>Marking: 1 mark critical region, 2 marks each for $\alpha$ and $\beta$, 1 mark power.</li></ol>`},
    {q: 'A sample of 36 is taken from $N(\\mu,6^2)$ to test $H_0:\\mu=50$ against $H_1:\\mu\\neq50$ at the 5% level. (a) Write the acceptance region for $\\bar{x}$. (b) Find the probability of a Type II error and the power when the true mean is 52.5. (c) What happens to $\\beta$ if the level is changed to 1%?', m: 10, ans: String.raw`<ol>
<li>$SE=6/\sqrt{36}=1$. (a) Accept $H_0$ when $50-1.96\le\bar{x}\le50+1.96$, i.e. $48.04\le\bar{x}\le51.96$. [3 marks]</li>
<li>(b) $\beta=P(48.04\le\bar{x}\le51.96\mid\mu=52.5)=\Phi(51.96-52.5)-\Phi(48.04-52.5)=\Phi(-0.54)-\Phi(-4.46)=0.2946-0.0000=0.2946$. [4 marks]</li>
<li>Power $=1-0.2946=0.7054$. [1 mark]</li>
<li>(c) At 1% the acceptance region widens to $50\pm2.58=(47.42,\ 52.58)$, so $\beta=\Phi(0.08)-\Phi(-5.08)=0.5319$: lowering $\alpha$ raises $\beta$ (power falls to 0.468). [2 marks]</li></ol>`},
    {q: 'A z statistic of 1.80 is obtained. (a) Find the p-value if the test is right-tailed, left-tailed and two-tailed. (b) State the decision in each case at the 5% and 1% levels. (c) Explain why a p-value is not the probability that $H_0$ is true.', m: 8, ans: String.raw`<ol>
<li>(a) Right-tailed: $P(Z\ge1.80)=1-0.9641=0.0359$. Left-tailed: $P(Z\le1.80)=0.9641$. Two-tailed: $2(0.0359)=0.0719$. [3 marks]</li>
<li>(b) Right-tailed: reject at 5% ($0.0359&lt;0.05$), accept at 1%. Left-tailed: accept at both (the data point the other way). Two-tailed: accept at both ($0.0719&gt;0.05$). [3 marks]</li>
<li>(c) The p-value is computed assuming $H_0$ is true: it is $P(\text{data this extreme}\mid H_0)$, not $P(H_0\mid\text{data})$. $H_0$ is either true or false; the test only measures how surprising the data would be if it were true. [2 marks]</li></ol>`}
  ],
  init: function (root) {
    var S=(function(){function lg(x){var c=[76.18009172947146,-86.50532032941677,24.01409824083091,-1.231739572450155,0.001208650973866179,-0.000005395239384953],y=x,t=x+5.5,s=1.000000000190015,j;t-=(x+0.5)*Math.log(t);for(j=0;j<6;j++){y+=1;s+=c[j]/y;}return -t+Math.log(2.5066282746310005*s/x);}function cf(a,b,x){var c=1,d=1-(a+b)*x/(a+1),h,m,m2,aa,de,T=1e-300;if(Math.abs(d)<T)d=T;d=1/d;h=d;for(m=1;m<=300;m++){m2=2*m;aa=m*(b-m)*x/((a-1+m2)*(a+m2));d=1+aa*d;if(Math.abs(d)<T)d=T;c=1+aa/c;if(Math.abs(c)<T)c=T;d=1/d;h*=d*c;aa=-(a+m)*(a+b+m)*x/((a+m2)*(a+1+m2));d=1+aa*d;if(Math.abs(d)<T)d=T;c=1+aa/c;if(Math.abs(c)<T)c=T;d=1/d;de=d*c;h*=de;if(Math.abs(de-1)<1e-13)break;}return h;}function ib(a,b,x){if(x<=0)return 0;if(x>=1)return 1;var bt=Math.exp(lg(a+b)-lg(a)-lg(b)+a*Math.log(x)+b*Math.log(1-x));return x<(a+1)/(a+b+2)?bt*cf(a,b,x)/a:1-bt*cf(b,a,1-x)/b;}function gp(a,x){if(x<=0)return 0;var i,s,d,ap,b,c,h,an,de;if(x<a+1){ap=a;s=1/a;d=s;for(i=0;i<500;i++){ap+=1;d*=x/ap;s+=d;if(Math.abs(d)<Math.abs(s)*1e-14)break;}return s*Math.exp(-x+a*Math.log(x)-lg(a));}b=x+1-a;c=1e300;d=1/b;h=d;for(i=1;i<500;i++){an=-i*(i-a);b+=2;d=an*d+b;if(Math.abs(d)<1e-300)d=1e-300;c=b+an/c;if(Math.abs(c)<1e-300)c=1e-300;d=1/d;de=d*c;h*=de;if(Math.abs(de-1)<1e-14)break;}return 1-Math.exp(-x+a*Math.log(x)-lg(a))*h;}function nc(z){var x=Math.abs(z)/Math.SQRT2,t=1/(1+0.5*x),r=t*Math.exp(-x*x-1.26551223+t*(1.00002368+t*(0.37409196+t*(0.09678418+t*(-0.18628806+t*(0.27886807+t*(-1.13520398+t*(1.48851587+t*(-0.82215223+t*0.17087277)))))))));return z>=0?1-r/2:r/2;}function tc(t,v){var p=0.5*ib(v/2,0.5,v/(v+t*t));return t>0?1-p:p;}function fc(f,a,b){return f<=0?0:ib(a/2,b/2,a*f/(a*f+b));}function cc(x,v){return gp(v/2,x/2);}function inv(F,p,lo,hi){for(var i=0;i<200;i++){var m=(lo+hi)/2;if(F(m)<p)lo=m;else hi=m;}return (lo+hi)/2;}return {nc:nc,tc:tc,fc:fc,cc:cc,inv:inv};})();
    function q(k) { return root.querySelector('[data-x="' + k + '"]'); }
    function f(x) { return Number(x).toFixed(4); }
    function run() {
      var d = q('dist').value, a = parseFloat(q('al').value), t = q('tl').value, st = parseFloat(q('st').value);
      var v1 = parseInt(q('d1').value, 10), v2 = parseInt(q('d2').value, 10), o = q('out'), F, lo = -1e4, hi = 1e4;
      if (d === 'z') F = S.nc;
      else if (d === 't') F = function (x) { return S.tc(x, v1); };
      else if (d === 'c') { F = function (x) { return S.cc(x, v1); }; lo = 0; }
      else { F = function (x) { return S.fc(x, v1, v2); }; lo = 0; }
      if (d !== 'z' && !(v1 >= 1)) { o.textContent = 'Enter df 1 as a whole number of at least 1.'; return; }
      if (d === 'f' && !(v2 >= 1)) { o.textContent = 'Enter df 2 as a whole number of at least 1.'; return; }
      var L = [], cu, cl;
      if (t === '2') { cu = S.inv(F, 1 - a / 2, lo, hi); cl = S.inv(F, a / 2, lo, hi); L.push('Two-tailed critical values: ' + f(cl) + ' and ' + f(cu) + ' (area ' + a / 2 + ' in each tail)'); }
      else if (t === 'r') { cu = S.inv(F, 1 - a, lo, hi); L.push('Right-tailed critical value: ' + f(cu) + ' (area ' + a + ' above it)'); }
      else { cl = S.inv(F, a, lo, hi); L.push('Left-tailed critical value: ' + f(cl) + ' (area ' + a + ' below it)'); }
      if (isFinite(st)) {
        var pr = 1 - F(st), pl = F(st), pv = t === 'r' ? pr : (t === 'l' ? pl : 2 * Math.min(pr, pl));
        var rej = t === 'r' ? st > cu : (t === 'l' ? st < cl : (st > cu || st < cl));
        L.push('Statistic ' + st + ': p-value = ' + f(Math.min(pv, 1)));
        L.push('<b>Decision:</b> ' + (rej ? 'in the critical region, reject H0' : 'not in the critical region, accept H0') + ' at alpha = ' + a + '.');
      }
      o.innerHTML = L.join('<br>');
    }
    q('go').addEventListener('click', run);
    q('dist').addEventListener('change', run);
    run();
  }
});

COURSE.lessons.push({
  id: 'm3-2',
  mod: 3,
  title: 'Large-sample z-tests for means: single mean and difference of means',
  min: 35,
  hy: true,
  html: String.raw`
<p class="lead">When the sample is large ($n\ge30$) or the population s.d. $\sigma$ is known, the sample mean is approximately normal, so we standardise it and compare with the z table. This is the workhorse for testing software performance with many measurements.</p>

<h2>1. Why z works</h2>
<p>By the central limit theorem, for large $n$, $\bar{x}\sim N(\mu,\sigma^2/n)$ approximately, whatever the population shape. The quantity $\sigma/\sqrt{n}$ is the <b>standard error</b> (SE) of $\bar{x}$. If $\sigma$ is unknown and $n$ is large, the sample s.d. $s$ is used in its place.</p>
<svg class="fig" viewBox="0 0 460 220" role="img" aria-label="Three normal curves centred at mu: the sampling distribution of the sample mean for n = 1, 4 and 16, getting taller and narrower as n grows."><polygon points="30.0,180.0 30.0,179.9 36.8,179.9 43.7,179.8 50.5,179.8 57.3,179.7 64.2,179.5 71.0,179.4 77.8,179.1 84.7,178.8 91.5,178.4 98.3,177.9 105.2,177.3 112.0,176.5 118.8,175.5 125.7,174.4 132.5,173.1 139.3,171.6 146.2,169.9 153.0,168.0 159.8,166.0 166.7,163.8 173.5,161.6 180.3,159.4 187.2,157.1 194.0,155.0 200.8,153.1 207.7,151.4 214.5,150.0 221.3,148.9 228.2,148.3 235.0,148.1 241.8,148.3 248.7,148.9 255.5,150.0 262.3,151.4 269.2,153.1 276.0,155.0 282.8,157.1 289.7,159.4 296.5,161.6 303.3,163.8 310.2,166.0 317.0,168.0 323.8,169.9 330.7,171.6 337.5,173.1 344.3,174.4 351.2,175.5 358.0,176.5 364.8,177.3 371.7,177.9 378.5,178.4 385.3,178.8 392.2,179.1 399.0,179.4 405.8,179.5 412.7,179.7 419.5,179.8 426.3,179.8 433.2,179.9 440.0,179.9 440.0,180.0" class="d-gray" fill-opacity="0.1"/><polyline points="30.0,179.9 33.4,179.9 36.8,179.9 40.2,179.9 43.7,179.8 47.1,179.8 50.5,179.8 53.9,179.7 57.3,179.7 60.7,179.6 64.2,179.5 67.6,179.5 71.0,179.4 74.4,179.3 77.8,179.1 81.2,179.0 84.7,178.8 88.1,178.6 91.5,178.4 94.9,178.2 98.3,177.9 101.8,177.6 105.2,177.3 108.6,176.9 112.0,176.5 115.4,176.0 118.8,175.5 122.2,175.0 125.7,174.4 129.1,173.8 132.5,173.1 135.9,172.4 139.3,171.6 142.8,170.8 146.2,169.9 149.6,169.0 153.0,168.0 156.4,167.0 159.8,166.0 163.2,164.9 166.7,163.8 170.1,162.7 173.5,161.6 176.9,160.5 180.3,159.4 183.8,158.2 187.2,157.1 190.6,156.1 194.0,155.0 197.4,154.0 200.8,153.1 204.2,152.2 207.7,151.4 211.1,150.6 214.5,150.0 217.9,149.4 221.3,148.9 224.8,148.6 228.2,148.3 231.6,148.1 235.0,148.1 238.4,148.1 241.8,148.3 245.2,148.6 248.7,148.9 252.1,149.4 255.5,150.0 258.9,150.6 262.3,151.4 265.8,152.2 269.2,153.1 272.6,154.0 276.0,155.0 279.4,156.1 282.8,157.1 286.2,158.2 289.7,159.4 293.1,160.5 296.5,161.6 299.9,162.7 303.3,163.8 306.8,164.9 310.2,166.0 313.6,167.0 317.0,168.0 320.4,169.0 323.8,169.9 327.2,170.8 330.7,171.6 334.1,172.4 337.5,173.1 340.9,173.8 344.3,174.4 347.8,175.0 351.2,175.5 354.6,176.0 358.0,176.5 361.4,176.9 364.8,177.3 368.2,177.6 371.7,177.9 375.1,178.2 378.5,178.4 381.9,178.6 385.3,178.8 388.8,179.0 392.2,179.1 395.6,179.3 399.0,179.4 402.4,179.5 405.8,179.5 409.2,179.6 412.7,179.7 416.1,179.7 419.5,179.8 422.9,179.8 426.3,179.8 429.8,179.9 433.2,179.9 436.6,179.9 440.0,179.9" fill="none" class="s-gray" stroke-width="2"/><text x="346.3" y="151.2" text-anchor="start" font-size="11" class="t-gray">n = 1</text><polygon points="30.0,180.0 30.0,180.0 36.8,180.0 43.7,180.0 50.5,180.0 57.3,180.0 64.2,180.0 71.0,180.0 77.8,180.0 84.7,180.0 91.5,180.0 98.3,180.0 105.2,180.0 112.0,180.0 118.8,180.0 125.7,179.9 132.5,179.9 139.3,179.7 146.2,179.4 153.0,178.7 159.8,177.6 166.7,175.8 173.5,173.0 180.3,168.8 187.2,163.2 194.0,156.0 200.8,147.7 207.7,138.7 214.5,130.0 221.3,122.8 228.2,117.9 235.0,116.2 241.8,117.9 248.7,122.8 255.5,130.0 262.3,138.7 269.2,147.7 276.0,156.0 282.8,163.2 289.7,168.8 296.5,173.0 303.3,175.8 310.2,177.6 317.0,178.7 323.8,179.4 330.7,179.7 337.5,179.9 344.3,179.9 351.2,180.0 358.0,180.0 364.8,180.0 371.7,180.0 378.5,180.0 385.3,180.0 392.2,180.0 399.0,180.0 405.8,180.0 412.7,180.0 419.5,180.0 426.3,180.0 433.2,180.0 440.0,180.0 440.0,180.0" class="d-blue" fill-opacity="0.1"/><polyline points="30.0,180.0 33.4,180.0 36.8,180.0 40.2,180.0 43.7,180.0 47.1,180.0 50.5,180.0 53.9,180.0 57.3,180.0 60.7,180.0 64.2,180.0 67.6,180.0 71.0,180.0 74.4,180.0 77.8,180.0 81.2,180.0 84.7,180.0 88.1,180.0 91.5,180.0 94.9,180.0 98.3,180.0 101.8,180.0 105.2,180.0 108.6,180.0 112.0,180.0 115.4,180.0 118.8,180.0 122.2,180.0 125.7,179.9 129.1,179.9 132.5,179.9 135.9,179.8 139.3,179.7 142.8,179.6 146.2,179.4 149.6,179.1 153.0,178.7 156.4,178.3 159.8,177.6 163.2,176.8 166.7,175.8 170.1,174.5 173.5,173.0 176.9,171.1 180.3,168.8 183.8,166.2 187.2,163.2 190.6,159.8 194.0,156.0 197.4,152.0 200.8,147.7 204.2,143.2 207.7,138.7 211.1,134.3 214.5,130.0 217.9,126.2 221.3,122.8 224.8,120.0 228.2,117.9 231.6,116.6 235.0,116.2 238.4,116.6 241.8,117.9 245.2,120.0 248.7,122.8 252.1,126.2 255.5,130.0 258.9,134.3 262.3,138.7 265.8,143.2 269.2,147.7 272.6,152.0 276.0,156.0 279.4,159.8 282.8,163.2 286.2,166.2 289.7,168.8 293.1,171.1 296.5,173.0 299.9,174.5 303.3,175.8 306.8,176.8 310.2,177.6 313.6,178.3 317.0,178.7 320.4,179.1 323.8,179.4 327.2,179.6 330.7,179.7 334.1,179.8 337.5,179.9 340.9,179.9 344.3,179.9 347.8,180.0 351.2,180.0 354.6,180.0 358.0,180.0 361.4,180.0 364.8,180.0 368.2,180.0 371.7,180.0 375.1,180.0 378.5,180.0 381.9,180.0 385.3,180.0 388.8,180.0 392.2,180.0 395.6,180.0 399.0,180.0 402.4,180.0 405.8,180.0 409.2,180.0 412.7,180.0 416.1,180.0 419.5,180.0 422.9,180.0 426.3,180.0 429.8,180.0 433.2,180.0 436.6,180.0 440.0,180.0" fill="none" class="s-blue" stroke-width="2"/><text x="305.3" y="120.0" text-anchor="start" font-size="11" class="t-blue">n = 4</text><polygon points="30.0,180.0 30.0,180.0 36.8,180.0 43.7,180.0 50.5,180.0 57.3,180.0 64.2,180.0 71.0,180.0 77.8,180.0 84.7,180.0 91.5,180.0 98.3,180.0 105.2,180.0 112.0,180.0 118.8,180.0 125.7,180.0 132.5,180.0 139.3,180.0 146.2,180.0 153.0,180.0 159.8,180.0 166.7,180.0 173.5,180.0 180.3,179.9 187.2,179.4 194.0,177.5 200.8,171.6 207.7,157.6 214.5,132.1 221.3,97.4 228.2,65.5 235.0,52.3 241.8,65.5 248.7,97.4 255.5,132.1 262.3,157.6 269.2,171.6 276.0,177.5 282.8,179.4 289.7,179.9 296.5,180.0 303.3,180.0 310.2,180.0 317.0,180.0 323.8,180.0 330.7,180.0 337.5,180.0 344.3,180.0 351.2,180.0 358.0,180.0 364.8,180.0 371.7,180.0 378.5,180.0 385.3,180.0 392.2,180.0 399.0,180.0 405.8,180.0 412.7,180.0 419.5,180.0 426.3,180.0 433.2,180.0 440.0,180.0 440.0,180.0" class="d-purple" fill-opacity="0.1"/><polyline points="30.0,180.0 33.4,180.0 36.8,180.0 40.2,180.0 43.7,180.0 47.1,180.0 50.5,180.0 53.9,180.0 57.3,180.0 60.7,180.0 64.2,180.0 67.6,180.0 71.0,180.0 74.4,180.0 77.8,180.0 81.2,180.0 84.7,180.0 88.1,180.0 91.5,180.0 94.9,180.0 98.3,180.0 101.8,180.0 105.2,180.0 108.6,180.0 112.0,180.0 115.4,180.0 118.8,180.0 122.2,180.0 125.7,180.0 129.1,180.0 132.5,180.0 135.9,180.0 139.3,180.0 142.8,180.0 146.2,180.0 149.6,180.0 153.0,180.0 156.4,180.0 159.8,180.0 163.2,180.0 166.7,180.0 170.1,180.0 173.5,180.0 176.9,180.0 180.3,179.9 183.8,179.7 187.2,179.4 190.6,178.7 194.0,177.5 197.4,175.3 200.8,171.6 204.2,165.9 207.7,157.6 211.1,146.4 214.5,132.1 217.9,115.4 221.3,97.4 224.8,80.1 228.2,65.5 231.6,55.8 235.0,52.3 238.4,55.8 241.8,65.5 245.2,80.1 248.7,97.4 252.1,115.4 255.5,132.1 258.9,146.4 262.3,157.6 265.8,165.9 269.2,171.6 272.6,175.3 276.0,177.5 279.4,178.7 282.8,179.4 286.2,179.7 289.7,179.9 293.1,180.0 296.5,180.0 299.9,180.0 303.3,180.0 306.8,180.0 310.2,180.0 313.6,180.0 317.0,180.0 320.4,180.0 323.8,180.0 327.2,180.0 330.7,180.0 334.1,180.0 337.5,180.0 340.9,180.0 344.3,180.0 347.8,180.0 351.2,180.0 354.6,180.0 358.0,180.0 361.4,180.0 364.8,180.0 368.2,180.0 371.7,180.0 375.1,180.0 378.5,180.0 381.9,180.0 385.3,180.0 388.8,180.0 392.2,180.0 395.6,180.0 399.0,180.0 402.4,180.0 405.8,180.0 409.2,180.0 412.7,180.0 416.1,180.0 419.5,180.0 422.9,180.0 426.3,180.0 429.8,180.0 433.2,180.0 436.6,180.0 440.0,180.0" fill="none" class="s-purple" stroke-width="2"/><text x="278.9" y="60.0" text-anchor="start" font-size="11" class="t-purple">n = 16</text><line x1="20" y1="180.0" x2="450" y2="180.0" stroke="currentColor"/><text x="117.9" y="197.0" text-anchor="middle" font-size="11" class="t-mute">μ − 2σ</text><text x="176.4" y="197.0" text-anchor="middle" font-size="11" class="t-mute">μ − σ</text><text x="235.0" y="197.0" text-anchor="middle" font-size="11" class="t-mute">μ</text><text x="293.6" y="197.0" text-anchor="middle" font-size="11" class="t-mute">μ + σ</text><text x="352.1" y="197.0" text-anchor="middle" font-size="11" class="t-mute">μ + 2σ</text><text x="20" y="16" font-size="12" class="t-acc">Distribution of the sample mean: spread σ/√n shrinks as n grows</text><text x="20" y="214" font-size="11" class="t-mute">n = 16 gives standard error σ/4: the same gap from μ is 4 times as many SEs</text></svg>
<div class="box def"><p class="t">Definition: standard error</p>
<p>The standard error of a statistic is the standard deviation of its sampling distribution. For $\bar{x}$ it is $\sigma/\sqrt{n}$; for $\bar{x}_1-\bar{x}_2$ (independent samples) it is $\sqrt{\sigma_1^2/n_1+\sigma_2^2/n_2}$, because variances of independent quantities add even when the quantities are subtracted.</p></div>
<div class="box formula"><p class="t">Formulas: z-tests for means</p>
<p><b>Single mean</b> ($H_0:\mu=\mu_0$):</p>
$$z=\frac{\bar{x}-\mu_0}{\sigma/\sqrt{n}}$$
<p><b>Difference of two means</b> ($H_0:\mu_1=\mu_2$), independent samples:</p>
$$z=\frac{\bar{x}_1-\bar{x}_2}{\sqrt{\dfrac{\sigma_1^2}{n_1}+\dfrac{\sigma_2^2}{n_2}}}\qquad\left(\text{same population s.d. }\sigma:\ z=\frac{\bar{x}_1-\bar{x}_2}{\sigma\sqrt{\frac{1}{n_1}+\frac{1}{n_2}}}\right)$$
<p><b>Notes from your class slides</b></p>
<ul>
<li>If the population s.d. $\sigma$ is not known, use the sample s.d.: $z=\dfrac{\bar{x}-\mu}{s/\sqrt{n}}$.</li>
<li>If both samples come from the same population, $\sigma_1=\sigma_2=\sigma$. If that common $\sigma$ is unknown, estimate it by $\hat{\sigma}^2=\dfrac{n_1s_1^2+n_2s_2^2}{n_1+n_2}$.</li>
<li>Confidence limits for $\mu$: 95%: $\bar{x}\pm1.96\dfrac{\sigma}{\sqrt{n}}$; 98%: $\bar{x}\pm2.33\dfrac{\sigma}{\sqrt{n}}$; 99%: $\bar{x}\pm2.58\dfrac{\sigma}{\sqrt{n}}$.</li>
</ul>
<p>Tests for proportions (single and two proportions) are in lesson m3-3.</p>
</div>

<h2>2. Decision rules</h2>
<div class="tw"><table>
<tr><th class="l">$H_1$</th><th class="l">Reject $H_0$ at 5% if</th><th class="l">Reject $H_0$ at 1% if</th></tr>
<tr><td class="l">$\mu\neq\mu_0$ (two-tailed)</td><td class="l">$|z|&gt;1.96$</td><td class="l">$|z|&gt;2.58$</td></tr>
<tr><td class="l">$\mu&gt;\mu_0$ (right-tailed)</td><td class="l">$z&gt;1.645$</td><td class="l">$z&gt;2.33$</td></tr>
<tr><td class="l">$\mu&lt;\mu_0$ (left-tailed)</td><td class="l">$z&lt;-1.645$</td><td class="l">$z&lt;-2.33$</td></tr>
</table></div>
<div class="cards"><div class="card2 blue"><b>Single mean</b>One sample, compare $\bar{x}$ with a claimed $\mu_0$. SE $=\sigma/\sqrt{n}$ (or $s/\sqrt{n}$).</div><div class="card2 purple"><b>Two means, different populations</b>SE $=\sqrt{\sigma_1^2/n_1+\sigma_2^2/n_2}$, with $s_1,s_2$ if the $\sigma$s are unknown.</div><div class="card2 teal"><b>Two means, same population</b>Common $\sigma$: SE $=\sigma\sqrt{1/n_1+1/n_2}$; if $\sigma$ unknown use $\hat\sigma^2=\dfrac{n_1s_1^2+n_2s_2^2}{n_1+n_2}$.</div></div>
<p>Applications: is the mean latency of a service still 120 ms after a patch; do two load balancers give the same mean response time; has the fraction of failed builds changed.</p>

<h2>3. Worked examples</h2>
<div class="wex"><p class="lab">Worked example 1 (single mean, two-tailed)</p>
<p class="q">A web server's mean response time was 120 ms. After an update, 64 requests give $\bar{x}=116$ ms with $s=16$ ms. Has the mean changed? Test at 5% and at 1%.</p>
<p class="sol">Solution</p>
<ol><li>$H_0:\mu=120$, $H_1:\mu\neq120$ (two-tailed). Large sample, so z-test with $s$ for $\sigma$.</li>
<li>$SE=16/\sqrt{64}=2$, $z=\frac{116-120}{2}=-2.00$.</li>
<li>5%: $|z|=2.00&gt;1.96$, reject $H_0$. 1%: $|z|=2.00&lt;2.58$, accept $H_0$.</li></ol>
<p class="ans">Answer: the change is significant at 5% but not at 1%. Always quote the level with the conclusion.</p></div>
<svg class="fig" viewBox="0 0 460 230" role="img" aria-label="Standard normal curve. Amber bands between 1.96 and 2.58 in each tail are rejected at 5% only; red tails beyond 2.58 are rejected at 1% too. The statistic z = -2.00 sits in the left amber band."><polygon points="30.0,174.0 30.0,174.0 31.2,174.0 32.4,174.0 33.6,173.9 34.9,173.9 36.1,173.9 37.3,173.9 38.5,173.9 39.7,173.9 40.9,173.9 42.2,173.9 43.4,173.9 44.6,173.9 45.8,173.9 47.0,173.9 48.2,173.8 49.5,173.8 50.7,173.8 51.9,173.8 53.1,173.8 54.3,173.8 55.5,173.7 56.8,173.7 58.0,173.7 59.2,173.7 60.4,173.6 61.6,173.6 62.8,173.6 64.1,173.6 65.3,173.5 66.5,173.5 67.7,173.4 68.9,173.4 70.1,173.3 71.4,173.3 72.6,173.2 73.8,173.2 75.0,173.1 76.2,173.0 77.4,173.0 78.7,172.9 79.9,172.8 81.1,172.7 82.3,172.6 83.5,172.5 84.7,172.4 86.0,172.3 87.2,172.2 88.4,172.1 89.6,171.9 90.8,171.8 92.0,171.6 93.2,171.5 94.5,171.3 95.7,171.1 96.9,170.9 98.1,170.7 99.3,170.5 100.5,170.3 101.8,170.0 103.0,169.8 103.0,174.0" class="d-red" fill-opacity="0.6"/><polygon points="367.0,174.0 367.0,169.8 368.2,170.0 369.5,170.3 370.7,170.5 371.9,170.7 373.1,170.9 374.3,171.1 375.5,171.3 376.8,171.5 378.0,171.6 379.2,171.8 380.4,171.9 381.6,172.1 382.8,172.2 384.0,172.3 385.3,172.4 386.5,172.5 387.7,172.6 388.9,172.7 390.1,172.8 391.3,172.9 392.6,173.0 393.8,173.0 395.0,173.1 396.2,173.2 397.4,173.2 398.6,173.3 399.9,173.3 401.1,173.4 402.3,173.4 403.5,173.5 404.7,173.5 405.9,173.6 407.2,173.6 408.4,173.6 409.6,173.6 410.8,173.7 412.0,173.7 413.2,173.7 414.5,173.7 415.7,173.8 416.9,173.8 418.1,173.8 419.3,173.8 420.5,173.8 421.8,173.8 423.0,173.9 424.2,173.9 425.4,173.9 426.6,173.9 427.8,173.9 429.1,173.9 430.3,173.9 431.5,173.9 432.7,173.9 433.9,173.9 435.1,173.9 436.4,173.9 437.6,174.0 438.8,174.0 440.0,174.0 440.0,174.0" class="d-red" fill-opacity="0.6"/><polygon points="103.0,174.0 103.0,169.8 103.5,169.7 104.0,169.6 104.6,169.4 105.1,169.3 105.6,169.2 106.1,169.1 106.7,168.9 107.2,168.8 107.7,168.7 108.2,168.5 108.8,168.4 109.3,168.3 109.8,168.1 110.3,168.0 110.9,167.8 111.4,167.7 111.9,167.5 112.5,167.3 113.0,167.2 113.5,167.0 114.0,166.8 114.6,166.7 115.1,166.5 115.6,166.3 116.1,166.1 116.7,165.9 117.2,165.7 117.7,165.5 118.2,165.3 118.8,165.1 119.3,164.9 119.8,164.7 120.3,164.5 120.9,164.3 121.4,164.0 121.9,163.8 122.4,163.6 123.0,163.3 123.5,163.1 124.0,162.9 124.6,162.6 125.1,162.3 125.6,162.1 126.1,161.8 126.7,161.6 127.2,161.3 127.7,161.0 128.2,160.7 128.8,160.4 129.3,160.2 129.8,159.9 130.3,159.6 130.9,159.3 131.4,158.9 131.9,158.6 132.4,158.3 133.0,158.0 133.5,157.7 134.0,157.3 134.6,157.0 134.6,174.0" class="d-amber" fill-opacity="0.45"/><polygon points="335.4,174.0 335.4,157.0 336.0,157.3 336.5,157.7 337.0,158.0 337.6,158.3 338.1,158.6 338.6,158.9 339.1,159.3 339.7,159.6 340.2,159.9 340.7,160.2 341.2,160.4 341.8,160.7 342.3,161.0 342.8,161.3 343.3,161.6 343.9,161.8 344.4,162.1 344.9,162.3 345.4,162.6 346.0,162.9 346.5,163.1 347.0,163.3 347.6,163.6 348.1,163.8 348.6,164.0 349.1,164.3 349.7,164.5 350.2,164.7 350.7,164.9 351.2,165.1 351.8,165.3 352.3,165.5 352.8,165.7 353.3,165.9 353.9,166.1 354.4,166.3 354.9,166.5 355.4,166.7 356.0,166.8 356.5,167.0 357.0,167.2 357.5,167.3 358.1,167.5 358.6,167.7 359.1,167.8 359.7,168.0 360.2,168.1 360.7,168.3 361.2,168.4 361.8,168.5 362.3,168.7 362.8,168.8 363.3,168.9 363.9,169.1 364.4,169.2 364.9,169.3 365.4,169.4 366.0,169.6 366.5,169.7 367.0,169.8 367.0,174.0" class="d-amber" fill-opacity="0.45"/><polygon points="134.6,174.0 134.6,157.0 137.9,154.7 141.2,152.2 144.6,149.5 147.9,146.5 151.3,143.4 154.6,140.0 158.0,136.4 161.3,132.6 164.7,128.7 168.0,124.5 171.4,120.2 174.7,115.8 178.1,111.3 181.4,106.7 184.8,102.1 188.1,97.5 191.5,93.0 194.8,88.5 198.2,84.2 201.5,80.1 204.9,76.2 208.2,72.6 211.6,69.3 214.9,66.4 218.3,63.8 221.6,61.7 225.0,60.0 228.3,58.8 231.7,58.0 235.0,57.8 238.3,58.0 241.7,58.8 245.0,60.0 248.4,61.7 251.7,63.8 255.1,66.4 258.4,69.3 261.8,72.6 265.1,76.2 268.5,80.1 271.8,84.2 275.2,88.5 278.5,93.0 281.9,97.5 285.2,102.1 288.6,106.7 291.9,111.3 295.3,115.8 298.6,120.2 302.0,124.5 305.3,128.7 308.7,132.6 312.0,136.4 315.4,140.0 318.7,143.4 322.1,146.5 325.4,149.5 328.8,152.2 332.1,154.7 335.4,157.0 335.4,174.0" class="d-green" fill-opacity="0.16"/><polyline points="30.0,174.0 33.4,173.9 36.8,173.9 40.3,173.9 43.7,173.9 47.1,173.9 50.5,173.8 53.9,173.8 57.3,173.7 60.8,173.6 64.2,173.6 67.6,173.4 71.0,173.3 74.4,173.1 77.8,172.9 81.2,172.7 84.7,172.4 88.1,172.1 91.5,171.7 94.9,171.2 98.3,170.7 101.8,170.0 105.2,169.3 108.6,168.5 112.0,167.5 115.4,166.4 118.8,165.1 122.2,163.7 125.7,162.1 129.1,160.3 132.5,158.3 135.9,156.1 139.3,153.6 142.8,151.0 146.2,148.1 149.6,145.0 153.0,141.7 156.4,138.1 159.8,134.4 163.2,130.4 166.7,126.2 170.1,121.9 173.5,117.4 176.9,112.9 180.3,108.2 183.8,103.5 187.2,98.8 190.6,94.2 194.0,89.6 197.4,85.2 200.8,80.9 204.2,76.9 207.7,73.2 211.1,69.8 214.5,66.7 217.9,64.1 221.3,61.8 224.8,60.1 228.2,58.8 231.6,58.0 235.0,57.8 238.4,58.0 241.8,58.8 245.2,60.1 248.7,61.8 252.1,64.1 255.5,66.7 258.9,69.8 262.3,73.2 265.8,76.9 269.2,80.9 272.6,85.2 276.0,89.6 279.4,94.2 282.8,98.8 286.2,103.5 289.7,108.2 293.1,112.9 296.5,117.4 299.9,121.9 303.3,126.2 306.8,130.4 310.2,134.4 313.6,138.1 317.0,141.7 320.4,145.0 323.8,148.1 327.2,151.0 330.7,153.6 334.1,156.1 337.5,158.3 340.9,160.3 344.3,162.1 347.8,163.7 351.2,165.1 354.6,166.4 358.0,167.5 361.4,168.5 364.8,169.3 368.2,170.0 371.7,170.7 375.1,171.2 378.5,171.7 381.9,172.1 385.3,172.4 388.8,172.7 392.2,172.9 395.6,173.1 399.0,173.3 402.4,173.4 405.8,173.6 409.2,173.6 412.7,173.7 416.1,173.8 419.5,173.8 422.9,173.9 426.3,173.9 429.8,173.9 433.2,173.9 436.6,173.9 440.0,174.0" fill="none" class="s-acc" stroke-width="2"/><line x1="20" y1="174.0" x2="450" y2="174.0" stroke="currentColor"/><line x1="102.8" y1="153.8" x2="102.8" y2="179.0" class="s-red" stroke-width="1.5"/><text x="102.8" y="204.0" text-anchor="middle" font-size="11" class="t-red">-2.58</text><line x1="134.6" y1="141.0" x2="134.6" y2="179.0" class="s-amber" stroke-width="1.5"/><text x="134.6" y="190.0" text-anchor="middle" font-size="11" class="t-amber">-1.96</text><line x1="335.4" y1="141.0" x2="335.4" y2="179.0" class="s-amber" stroke-width="1.5"/><text x="335.4" y="190.0" text-anchor="middle" font-size="11" class="t-amber">1.96</text><line x1="367.2" y1="153.8" x2="367.2" y2="179.0" class="s-red" stroke-width="1.5"/><text x="367.2" y="204.0" text-anchor="middle" font-size="11" class="t-red">2.58</text><line x1="132.5" y1="50.0" x2="132.5" y2="179.0" class="s-blue" stroke-width="2.5" stroke-dasharray="5 3"/><text x="132.5" y="46" text-anchor="middle" font-size="12" class="t-blue">z = −2.00</text><text x="20" y="224" font-size="11" class="t-amber">amber: rejected at 5% only</text><text x="440" y="224" text-anchor="end" font-size="11" class="t-red">red: rejected at 5% and at 1%</text><text x="20" y="16" font-size="12" class="t-acc">Worked example 1: z = −2.00 falls in the 5% region, not the 1% region</text></svg>

<div class="wex"><p class="lab">Worked example 2 (single mean, one-tailed)</p>
<p class="q">A sensor is calibrated to read 50.0 units on a reference source. 100 readings give a mean of 50.6; the sensor's s.d. is known to be 2.5. Is the sensor reading high? Use 5%.</p>
<p class="sol">Solution</p>
<ol><li>$H_0:\mu=50$, $H_1:\mu&gt;50$ (right-tailed).</li>
<li>$SE=2.5/\sqrt{100}=0.25$, $z=\frac{50.6-50}{0.25}=2.40$.</li>
<li>Table: $z_{0.05}=1.645$. Since $2.40&gt;1.645$, reject $H_0$. (p-value $=P(Z&gt;2.4)=0.0082$.)</li></ol>
<p class="ans">Answer: the sensor reads significantly high; it needs recalibration.</p></div>

<div class="wex"><p class="lab">Worked example 3 (two means: the tail matters)</p>
<p class="q">Algorithm A is run on 50 inputs: mean time 82 ms, s.d. 10 ms. Algorithm B on 60 inputs: mean 78 ms, s.d. 12 ms. (a) Do the mean times differ? (b) Is B faster? Use 5%.</p>
<p class="sol">Solution</p>
<ol><li>$SE=\sqrt{\frac{10^2}{50}+\frac{12^2}{60}}=\sqrt{2+2.4}=\sqrt{4.4}=2.0976$.</li>
<li>$z=\frac{82-78}{2.0976}=1.907$.</li>
<li>(a) $H_1:\mu_A\neq\mu_B$: $|z|=1.907&lt;1.96$, accept $H_0$: no significant difference.</li>
<li>(b) $H_1:\mu_A&gt;\mu_B$ (B faster means A's mean is larger): $z=1.907&gt;1.645$, reject $H_0$: B is significantly faster.</li></ol>
<p class="ans">Answer: same data, different questions, different conclusions. This is why the tail must come from the wording.</p></div>
<svg class="fig" viewBox="0 0 460 165" role="img" aria-label="Left panel: two-tailed 5% test with critical values plus and minus 1.96; z = 1.907 is inside the acceptance region. Right panel: right-tailed 5% test with critical value 1.645; z = 1.907 is in the rejection region."><g><polygon points="167.2,117.0 167.2,105.9 168.0,106.5 168.7,107.1 169.5,107.6 170.3,108.1 171.0,108.6 171.8,109.1 172.6,109.5 173.3,110.0 174.1,110.4 174.8,110.8 175.6,111.1 176.4,111.5 177.1,111.8 177.9,112.1 178.7,112.5 179.4,112.7 180.2,113.0 181.0,113.3 181.7,113.5 182.5,113.7 183.2,114.0 184.0,114.2 184.8,114.4 185.5,114.5 186.3,114.7 187.1,114.9 187.8,115.0 188.6,115.2 189.3,115.3 190.1,115.4 190.9,115.5 191.6,115.6 192.4,115.7 193.2,115.8 193.9,115.9 194.7,116.0 195.4,116.1 196.2,116.2 197.0,116.2 197.7,116.3 198.5,116.3 199.3,116.4 200.0,116.4 200.8,116.5 201.6,116.5 202.3,116.6 203.1,116.6 203.8,116.6 204.6,116.7 205.4,116.7 206.1,116.7 206.9,116.8 207.7,116.8 208.4,116.8 209.2,116.8 209.9,116.8 210.7,116.8 211.5,116.9 212.2,116.9 213.0,116.9 213.0,117.0" class="d-red" fill-opacity="0.45"/><polygon points="12.0,117.0 12.0,116.9 12.8,116.9 13.5,116.9 14.3,116.8 15.1,116.8 15.8,116.8 16.6,116.8 17.3,116.8 18.1,116.8 18.9,116.7 19.6,116.7 20.4,116.7 21.2,116.6 21.9,116.6 22.7,116.6 23.4,116.5 24.2,116.5 25.0,116.4 25.7,116.4 26.5,116.3 27.3,116.3 28.0,116.2 28.8,116.2 29.6,116.1 30.3,116.0 31.1,115.9 31.8,115.8 32.6,115.7 33.4,115.6 34.1,115.5 34.9,115.4 35.7,115.3 36.4,115.2 37.2,115.0 37.9,114.9 38.7,114.7 39.5,114.5 40.2,114.4 41.0,114.2 41.8,114.0 42.5,113.7 43.3,113.5 44.0,113.3 44.8,113.0 45.6,112.7 46.3,112.5 47.1,112.1 47.9,111.8 48.6,111.5 49.4,111.1 50.2,110.8 50.9,110.4 51.7,110.0 52.4,109.5 53.2,109.1 54.0,108.6 54.7,108.1 55.5,107.6 56.3,107.1 57.0,106.5 57.8,105.9 57.8,117.0" class="d-red" fill-opacity="0.45"/><polygon points="57.8,117.0 57.8,105.9 59.6,104.5 61.4,102.8 63.3,101.1 65.1,99.2 66.9,97.1 68.7,94.9 70.6,92.6 72.4,90.1 74.2,87.6 76.0,84.9 77.8,82.1 79.7,79.2 81.5,76.3 83.3,73.3 85.1,70.3 87.0,67.3 88.8,64.4 90.6,61.5 92.4,58.7 94.3,56.0 96.1,53.5 97.9,51.2 99.7,49.0 101.6,47.1 103.4,45.5 105.2,44.1 107.0,43.0 108.9,42.2 110.7,41.7 112.5,41.5 114.3,41.7 116.1,42.2 118.0,43.0 119.8,44.1 121.6,45.5 123.4,47.1 125.3,49.0 127.1,51.2 128.9,53.5 130.7,56.0 132.6,58.7 134.4,61.5 136.2,64.4 138.0,67.3 139.9,70.3 141.7,73.3 143.5,76.3 145.3,79.2 147.2,82.1 149.0,84.9 150.8,87.6 152.6,90.1 154.4,92.6 156.3,94.9 158.1,97.1 159.9,99.2 161.7,101.1 163.6,102.8 165.4,104.5 167.2,105.9 167.2,117.0" class="d-green" fill-opacity="0.16"/><polyline points="12.0,116.9 13.7,116.9 15.4,116.8 17.0,116.8 18.7,116.7 20.4,116.7 22.0,116.6 23.7,116.5 25.4,116.4 27.1,116.3 28.8,116.2 30.4,116.0 32.1,115.8 33.8,115.6 35.4,115.3 37.1,115.0 38.8,114.7 40.5,114.3 42.1,113.8 43.8,113.3 45.5,112.8 47.2,112.1 48.8,111.4 50.5,110.6 52.2,109.7 53.9,108.7 55.6,107.6 57.2,106.4 58.9,105.1 60.6,103.6 62.2,102.1 63.9,100.4 65.6,98.6 67.3,96.7 68.9,94.7 70.6,92.5 72.3,90.2 74.0,87.9 75.7,85.4 77.3,82.9 79.0,80.3 80.7,77.6 82.4,74.9 84.0,72.2 85.7,69.4 87.4,66.7 89.0,64.0 90.7,61.3 92.4,58.8 94.1,56.3 95.7,54.0 97.4,51.8 99.1,49.8 100.8,47.9 102.5,46.3 104.1,44.9 105.8,43.7 107.5,42.8 109.2,42.1 110.8,41.7 112.5,41.5 114.2,41.7 115.9,42.1 117.5,42.8 119.2,43.7 120.9,44.9 122.5,46.3 124.2,47.9 125.9,49.8 127.6,51.8 129.2,54.0 130.9,56.3 132.6,58.8 134.3,61.3 135.9,64.0 137.6,66.7 139.3,69.4 141.0,72.2 142.7,74.9 144.3,77.6 146.0,80.3 147.7,82.9 149.3,85.4 151.0,87.9 152.7,90.2 154.4,92.5 156.1,94.7 157.7,96.7 159.4,98.6 161.1,100.4 162.8,102.1 164.4,103.6 166.1,105.1 167.8,106.4 169.5,107.6 171.1,108.7 172.8,109.7 174.5,110.6 176.2,111.4 177.8,112.1 179.5,112.8 181.2,113.3 182.8,113.8 184.5,114.3 186.2,114.7 187.9,115.0 189.5,115.3 191.2,115.6 192.9,115.8 194.6,116.0 196.2,116.2 197.9,116.3 199.6,116.4 201.3,116.5 203.0,116.6 204.6,116.7 206.3,116.7 208.0,116.8 209.6,116.8 211.3,116.9 213.0,116.9" fill="none" class="s-acc" stroke-width="2"/><line x1="2" y1="117.0" x2="223" y2="117.0" stroke="currentColor"/><line x1="167.2" y1="91.9" x2="167.2" y2="122.0" class="s-red" stroke-width="1.5"/><text x="167.2" y="134.0" text-anchor="middle" font-size="10" class="t-red">1.96</text><line x1="57.8" y1="91.9" x2="57.8" y2="122.0" class="s-red" stroke-width="1.5"/><text x="57.8" y="134.0" text-anchor="middle" font-size="10" class="t-red">-1.96</text><line x1="165.7" y1="40.0" x2="165.7" y2="122.0" class="s-blue" stroke-width="2.5" stroke-dasharray="4 3"/><text x="165.7" y="37" text-anchor="middle" font-size="10" class="t-blue">z = 1.907</text><text x="112" y="14" text-anchor="middle" font-size="11" class="t-acc">(a) Do the means differ? two-tailed</text><text x="112" y="158" text-anchor="middle" font-size="11" class="t-green">accept H0</text></g><g transform="translate(235,0)"><polygon points="158.4,117.0 158.4,97.5 159.3,98.5 160.2,99.5 161.2,100.5 162.1,101.4 163.0,102.3 163.9,103.1 164.8,103.9 165.7,104.7 166.6,105.5 167.5,106.2 168.4,106.9 169.3,107.5 170.2,108.1 171.2,108.7 172.1,109.3 173.0,109.8 173.9,110.3 174.8,110.7 175.7,111.2 176.6,111.6 177.5,112.0 178.4,112.4 179.3,112.7 180.3,113.0 181.2,113.3 182.1,113.6 183.0,113.9 183.9,114.1 184.8,114.4 185.7,114.6 186.6,114.8 187.5,115.0 188.4,115.1 189.3,115.3 190.3,115.4 191.2,115.6 192.1,115.7 193.0,115.8 193.9,115.9 194.8,116.0 195.7,116.1 196.6,116.2 197.5,116.3 198.4,116.3 199.4,116.4 200.3,116.5 201.2,116.5 202.1,116.6 203.0,116.6 203.9,116.6 204.8,116.7 205.7,116.7 206.6,116.7 207.5,116.8 208.5,116.8 209.4,116.8 210.3,116.8 211.2,116.9 212.1,116.9 213.0,116.9 213.0,117.0" class="d-red" fill-opacity="0.45"/><polygon points="12.0,117.0 12.0,116.9 14.4,116.8 16.9,116.8 19.3,116.7 21.8,116.6 24.2,116.5 26.6,116.3 29.1,116.1 31.5,115.9 34.0,115.6 36.4,115.2 38.8,114.7 41.3,114.1 43.7,113.4 46.2,112.5 48.6,111.5 51.0,110.3 53.5,108.9 55.9,107.3 58.4,105.5 60.8,103.4 63.2,101.1 65.7,98.5 68.1,95.7 70.6,92.6 73.0,89.3 75.4,85.7 77.9,82.0 80.3,78.2 82.8,74.2 85.2,70.2 87.7,66.2 90.1,62.3 92.5,58.6 95.0,55.0 97.4,51.8 99.9,48.9 102.3,46.4 104.7,44.4 107.2,42.9 109.6,41.9 112.1,41.6 114.5,41.7 116.9,42.5 119.4,43.8 121.8,45.6 124.3,48.0 126.7,50.7 129.1,53.8 131.6,57.3 134.0,60.9 136.5,64.8 138.9,68.8 141.3,72.7 143.8,76.7 146.2,80.6 148.7,84.4 151.1,88.0 153.5,91.4 156.0,94.6 158.4,97.5 158.4,117.0" class="d-green" fill-opacity="0.16"/><polyline points="12.0,116.9 13.7,116.9 15.4,116.8 17.0,116.8 18.7,116.7 20.4,116.7 22.0,116.6 23.7,116.5 25.4,116.4 27.1,116.3 28.8,116.2 30.4,116.0 32.1,115.8 33.8,115.6 35.4,115.3 37.1,115.0 38.8,114.7 40.5,114.3 42.1,113.8 43.8,113.3 45.5,112.8 47.2,112.1 48.8,111.4 50.5,110.6 52.2,109.7 53.9,108.7 55.6,107.6 57.2,106.4 58.9,105.1 60.6,103.6 62.2,102.1 63.9,100.4 65.6,98.6 67.3,96.7 68.9,94.7 70.6,92.5 72.3,90.2 74.0,87.9 75.7,85.4 77.3,82.9 79.0,80.3 80.7,77.6 82.4,74.9 84.0,72.2 85.7,69.4 87.4,66.7 89.0,64.0 90.7,61.3 92.4,58.8 94.1,56.3 95.7,54.0 97.4,51.8 99.1,49.8 100.8,47.9 102.5,46.3 104.1,44.9 105.8,43.7 107.5,42.8 109.2,42.1 110.8,41.7 112.5,41.5 114.2,41.7 115.9,42.1 117.5,42.8 119.2,43.7 120.9,44.9 122.5,46.3 124.2,47.9 125.9,49.8 127.6,51.8 129.2,54.0 130.9,56.3 132.6,58.8 134.3,61.3 135.9,64.0 137.6,66.7 139.3,69.4 141.0,72.2 142.7,74.9 144.3,77.6 146.0,80.3 147.7,82.9 149.3,85.4 151.0,87.9 152.7,90.2 154.4,92.5 156.1,94.7 157.7,96.7 159.4,98.6 161.1,100.4 162.8,102.1 164.4,103.6 166.1,105.1 167.8,106.4 169.5,107.6 171.1,108.7 172.8,109.7 174.5,110.6 176.2,111.4 177.8,112.1 179.5,112.8 181.2,113.3 182.8,113.8 184.5,114.3 186.2,114.7 187.9,115.0 189.5,115.3 191.2,115.6 192.9,115.8 194.6,116.0 196.2,116.2 197.9,116.3 199.6,116.4 201.3,116.5 203.0,116.6 204.6,116.7 206.3,116.7 208.0,116.8 209.6,116.8 211.3,116.9 213.0,116.9" fill="none" class="s-acc" stroke-width="2"/><line x1="2" y1="117.0" x2="223" y2="117.0" stroke="currentColor"/><line x1="158.4" y1="83.5" x2="158.4" y2="122.0" class="s-red" stroke-width="1.5"/><text x="158.4" y="134.0" text-anchor="middle" font-size="10" class="t-red">1.645</text><line x1="165.7" y1="40.0" x2="165.7" y2="122.0" class="s-blue" stroke-width="2.5" stroke-dasharray="4 3"/><text x="165.7" y="37" text-anchor="middle" font-size="10" class="t-blue">z = 1.907</text><text x="112" y="14" text-anchor="middle" font-size="11" class="t-acc">(b) Is B faster? right-tailed</text><text x="112" y="158" text-anchor="middle" font-size="11" class="t-red">reject H0</text></g></svg>

<div class="wex"><p class="lab">Worked example 4 (from your class slides)</p>
<p class="q">A sample of 900 members has a mean of 3.4 cm and s.d. 2.61 cm. Is the sample from a large population of mean 3.25 cm and s.d. 2.61 cm? If the population is normal and its mean is unknown, find the 95% confidence limits of the true mean.</p>
<p class="sol">Solution</p>
<ol><li>$n=900$, $\bar{x}=3.4$, $\mu=3.25$, $\sigma=2.61$. $H_0:\mu=3.25$, $H_1:\mu\neq3.25$ (two-tailed, 5%).</li>
<li>$SE=\sigma/\sqrt{n}=2.61/30=0.087$.</li>
<li>$z=\dfrac{3.4-3.25}{0.087}=1.724$.</li>
<li>T.V. $=1.96$. C.V. $1.724&lt;1.96$: accept $H_0$.</li>
<li>95% limits: $\bar{x}\pm1.96\,\sigma/\sqrt{n}=3.4\pm1.96(0.087)=3.4\pm0.1705$, i.e. $(3.2295,\ 3.5705)$.</li></ol>
<p class="ans">Answer: $z=1.724$; the sample may be regarded as drawn from the population with mean 3.25 cm. 95% limits for the true mean: 3.23 cm to 3.57 cm (3.25 lies inside, as it must when $H_0$ is accepted).</p></div>

<div class="wex"><p class="lab">Worked example 5 (from your class slides: one-tailed difference of means)</p>
<p class="q">The average marks scored by 32 boys are 72 with s.d. 8, while those of 36 girls are 70 with s.d. 6. Test at the 1% level whether the boys perform better than the girls.</p>
<p class="sol">Solution</p>
<ol><li>$H_0:\mu_1=\mu_2$, $H_1:\mu_1&gt;\mu_2$ ("better" means right-tailed).</li>
<li>$SE=\sqrt{\dfrac{8^2}{32}+\dfrac{6^2}{36}}=\sqrt{2+1}=\sqrt3=1.732$.</li>
<li>$z=\dfrac{72-70}{1.732}=1.155$.</li>
<li>Right-tailed 1%: T.V. $=2.33$. $1.155&lt;2.33$: accept $H_0$.</li></ol>
<p class="ans">Answer: $z=1.15$; there is no evidence at 1% that the boys perform better.</p></div>


<h3>Click through a full test (practice problem from your class slides)</h3>
<p>In a random sample of 60 workers, the average time taken to get to work is 33.8 minutes with s.d. 6.1 minutes. Can we reject $H_0:\mu=32.6$ minutes in favour of $H_1:\mu&gt;32.6$ minutes, using the tabulated value 2.58?</p>
<div class="steps">
<div class="st"><b>Hypotheses.</b> $H_0:\mu=32.6$, $H_1:\mu&gt;32.6$ (given in the question): right-tailed.</div>
<div class="st"><b>Test.</b> $n=60&gt;30$, $\sigma$ unknown: large-sample z-test with $s=6.1$ in place of $\sigma$.</div>
<div class="st"><b>Standard error.</b> $SE=\dfrac{6.1}{\sqrt{60}}=\dfrac{6.1}{7.746}=0.7875$.</div>
<div class="st"><b>Statistic.</b> $z=\dfrac{33.8-32.6}{0.7875}=\dfrac{1.2}{0.7875}=1.524$.</div>
<div class="st"><b>Compare.</b> Tabulated value 2.58 (given; the one-tailed 1% value would be 2.33, the 5% value 1.645). $1.524$ is below all of them.</div>
<div class="st"><b>Conclusion.</b> Accept $H_0$: the data do not show that the mean travel time exceeds 32.6 minutes (p-value $=P(Z&gt;1.524)=0.064$). Your slides: "$z=1.5238$; accepted".</div>
</div>

<div class="wex"><p class="lab">Worked example 6 (same population, $\sigma$ unknown: the slide's pooled estimate)</p>
<p class="q">Two large samples from the same population: $n_1=40$, $\bar{x}_1=210$, $s_1=15$; $n_2=60$, $\bar{x}_2=220$, $s_2=18$. Is the difference between the sample means significant at 5% and 1%?</p>
<p class="sol">Solution</p>
<ol><li>$H_0:\mu_1=\mu_2$, $H_1:\mu_1\neq\mu_2$. Same population, so one common $\sigma$, estimated by $\hat\sigma^2=\dfrac{n_1s_1^2+n_2s_2^2}{n_1+n_2}=\dfrac{40(225)+60(324)}{100}=\dfrac{9000+19440}{100}=284.4$, $\hat\sigma=16.864$.</li>
<li>$SE=\hat\sigma\sqrt{\frac{1}{40}+\frac{1}{60}}=16.864\times0.20412=3.442$.</li>
<li>$z=\dfrac{210-220}{3.442}=-2.905$, $|z|=2.905$.</li>
<li>$2.905&gt;1.96$ and $2.905&gt;2.58$: reject $H_0$ at both levels.</li></ol>
<p class="ans">Answer: $|z|=2.91$; the means differ significantly even at 1%. (With the unpooled SE $\sqrt{225/40+324/60}=3.321$ you would get $|z|=3.01$: same decision.)</p></div>

<div class="wex"><p class="lab">Worked example 7 (critical value of the sample mean)</p>
<p class="q">A server's mean response time must not exceed 200 ms. A test uses $n=64$ requests with $\sigma=24$ ms, $H_0:\mu=200$, $H_1:\mu&gt;200$, $\alpha=0.05$. Above what sample mean will the team declare the server too slow?</p>
<p class="sol">Solution</p>
<ol><li>$SE=24/8=3$ ms. Reject when $z&gt;1.645$, i.e. $\bar{x}&gt;200+1.645\times3=204.94$ ms.</li></ol>
<p class="ans">Answer: a sample mean above about 204.9 ms leads to rejection; 203 ms would still be accepted.</p></div>

<div class="reveal"><button type="button" class="btn">Try it first: 36 calls, mean 11 min, variance 16</button><div hidden><p>Careful: variance 16 means $s=4$. $z=\dfrac{11-10}{4/6}=1.5$. Against $H_1:\mu&gt;10$ at 5%: $1.5&lt;1.645$, accept $H_0$. (If you used 16 as the s.d. you would get $z=0.375$: wrong working, lucky decision.)</p></div></div>
<div class="reveal"><button type="button" class="btn">Try it first: is the college difference significant at 1%?</button><div hidden><p>College A (75, 9, 50) and B (79, 7, 60) gave $|z|=2.56$. At 1% the two-tailed value is 2.58, and $2.56&lt;2.58$: accept $H_0$ at 1% (p-value 0.0104). Significant at 5%, not at 1%.</p></div></div>

<div class="box tip"><p class="t">Exam tip: how marks are usually split (10-mark z-test)</p>
<p>Hypotheses 2, formula and standard error 2, value of $z$ 3, table value and decision 1, conclusion in words 2 (the split the official CAT-2 F2 2026-27 key uses for its paired-t and chi-square questions). A correct number with no hypotheses or no sentence loses about 4 marks.</p></div>
<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Using $\sigma/n$ instead of $\sigma/\sqrt{n}$ for the standard error.</li>
<li>Adding standard deviations in the two-sample formula. Add <b>variances divided by $n$</b>, then take the square root.</li>
<li>In a proportion test, using the sample $p$ in the SE. Under $H_0$ the SE uses $P_0$.</li>
<li>Using the z-test for a small sample with $\sigma$ unknown. That needs the t-test (next lesson).</li>
<li>Writing only "reject $H_0$" with no sentence about the actual problem.</li>
<li>Reading "variance 16" as "s.d. 16". Take the square root first.</li>
<li>Using 1.96 for "is B faster?" One-tailed 5% uses 1.645.</li>
</ul></div>
<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">SE of $\bar{x}$</div><div class="bk">$\sigma/\sqrt{n}$ (use $s$ if $\sigma$ unknown and $n$ large)</div></div>
<div class="flip"><div class="fr">z for one mean</div><div class="bk">$z=\dfrac{\bar{x}-\mu_0}{\sigma/\sqrt{n}}$</div></div>
<div class="flip"><div class="fr">z for two means</div><div class="bk">$z=\dfrac{\bar{x}_1-\bar{x}_2}{\sqrt{\sigma_1^2/n_1+\sigma_2^2/n_2}}$</div></div>
<div class="flip"><div class="fr">Same population, $\sigma$ unknown</div><div class="bk">$\hat\sigma^2=\dfrac{n_1s_1^2+n_2s_2^2}{n_1+n_2}$, SE $=\hat\sigma\sqrt{1/n_1+1/n_2}$</div></div>
<div class="flip"><div class="fr">Why z works for large $n$</div><div class="bk">Central limit theorem: $\bar{x}$ is nearly normal whatever the population.</div></div>
<div class="flip"><div class="fr">99% limits for $\mu$</div><div class="bk">$\bar{x}\pm2.58\,\sigma/\sqrt{n}$ (95%: 1.96, 98%: 2.33)</div></div>
</div>
`,
  quiz: [
    {q: String.raw`$n=100$, $\bar{x}=52$, $\sigma=10$, $H_0:\mu=50$. The value of $z$ is`, o: ['0.2', '2.0', '20', '1.2'], a: 1, w: String.raw`$z=(52-50)/(10/\sqrt{100})=2/1=2$.`},
    {q: 'A two-tailed z-test gives $z=2.2$. The decision is', o: ['reject at 5% and at 1%', 'reject at 5%, accept at 1%', 'accept at 5%, reject at 1%', 'accept at both'], a: 1, w: '$2.2>1.96$ but $2.2<2.58$.'},
    {q: String.raw`For two large samples the standard error of $\bar{x}_1-\bar{x}_2$ is`, o: [String.raw`$\frac{\sigma_1}{n_1}+\frac{\sigma_2}{n_2}$`, String.raw`$\sqrt{\frac{\sigma_1^2}{n_1}+\frac{\sigma_2^2}{n_2}}$`, String.raw`$\sqrt{\frac{\sigma_1^2}{n_1}-\frac{\sigma_2^2}{n_2}}$`, String.raw`$\frac{\sigma_1^2+\sigma_2^2}{n_1+n_2}$`], a: 1, w: 'Variances of independent quantities add; then take the square root.'},
    {q: 'A sample of 100 has mean height 160 cm. Testing $H_0:\\mu=165$ with $\\sigma=10$ gives $z=$', o: ['$-0.5$', '$-5$', '$-50$', '$-1.645$'], a: 1, w: '$SE=10/\\sqrt{100}=1$, so $z=(160-165)/1=-5$: strongly significant.'},
    {q: 'A left-tailed z-test at 1% rejects $H_0$ when', o: ['$z<-2.58$', '$z<-2.33$', '$z<-1.645$', '$|z|>2.33$'], a: 1, w: 'All 1% in the left tail: $z_{0.01}=2.33$, so reject if $z<-2.33$.'},
    {q: 'Which situation calls for a z-test rather than a t-test?', o: ['$n=12$, $\\sigma$ unknown', '$n=200$, $\\sigma$ unknown', '$n=8$, paired data', 'comparing two variances'], a: 1, w: 'For large $n$, $s$ is a good estimate of $\\sigma$ and $\\bar{x}$ is close to normal.'},
    {q: String.raw`A sample of 36 has variance 16. The standard error of the mean is`, o: ['16/36', '4/6', '16/6', '4/36'], a: 1, w: String.raw`s.d. $=\sqrt{16}=4$, so $SE=4/\sqrt{36}=4/6=0.667$. Do not use the variance as the s.d.`},
    {q: String.raw`$n_1=n_2=50$, $s_1=s_2=10$, $\bar{x}_1-\bar{x}_2=4$. The two-sample $z$ is`, o: ['0.4', '2.0', '2.83', '4.0'], a: 1, w: String.raw`$SE=\sqrt{100/50+100/50}=\sqrt4=2$, so $z=4/2=2$.`},
    {q: 'The large-sample z-test for a mean is justified for non-normal data mainly by', o: ['the law of large numbers only', 'the central limit theorem', 'the F distribution', "Chebyshev's inequality"], a: 1, w: 'The CLT makes $\\bar{x}$ approximately normal for large $n$, whatever the population shape.'},
    {q: 'A one-tailed test with $H_1:\\mu>\\mu_0$ gives $z=2.10$. Which is correct?', o: ['Reject at 5% and at 1%', 'Reject at 5%, accept at 1%', 'Accept at both', 'Reject at 1% only'], a: 1, w: 'Right-tailed critical values: 1.645 (5%) and 2.33 (1%); $1.645<2.10<2.33$.'},
    {q: String.raw`Two samples from the same population with unknown $\sigma$: the slide estimate of $\sigma^2$ is`, o: [String.raw`$\frac{s_1^2+s_2^2}{2}$`, String.raw`$\frac{n_1s_1^2+n_2s_2^2}{n_1+n_2}$`, String.raw`$\frac{s_1^2}{n_1}+\frac{s_2^2}{n_2}$`, String.raw`$\frac{n_1s_1+n_2s_2}{n_1+n_2}$`], a: 1, w: 'Weight each sample variance by its size; with large samples the $n$ versus $n-1$ difference is negligible.'},
    {q: String.raw`For $n=64$, $\sigma=24$, $H_0:\mu=200$, $H_1:\mu>200$ at 5%, $H_0$ is rejected when $\bar{x}$ exceeds about`, o: ['201.6', '203.9', '204.9', '205.9'], a: 2, w: String.raw`$200+1.645\times24/8=200+4.935=204.9$.`},
    {q: 'Spot the error: "$z=(\\bar{x}-\\mu)/(\\sigma/n)$"', o: ['$\\sigma$ should be $\\sigma^2$', 'the denominator should be $\\sigma/\\sqrt{n}$', 'the numerator should be $\\mu-\\bar{x}$', 'nothing is wrong'], a: 1, w: 'The standard error of the mean is $\\sigma/\\sqrt{n}$; dividing by $n$ makes $z$ far too large.'}
  ],
  exam: [
    {q: 'The means of two large samples of 1000 and 2000 members are 67.5 and 68.0 respectively. Can the samples be regarded as drawn from the same population of standard deviation 2.5? Test at 5% level.', m: 6, ans: String.raw`<ol>
<li>$H_0:\mu_1=\mu_2$ (same population), $H_1:\mu_1\neq\mu_2$. Two-tailed, $\alpha=0.05$.</li>
<li>Same population s.d.: $SE=\sigma\sqrt{\frac{1}{n_1}+\frac{1}{n_2}}=2.5\sqrt{\frac{1}{1000}+\frac{1}{2000}}=2.5\times0.03873=0.09682$.</li>
<li>$z=\frac{67.5-68.0}{0.09682}=-5.16$, so $|z|=5.16$.</li>
<li>Table value 1.96. $5.16&gt;1.96$: reject $H_0$.</li>
<li>The samples cannot be regarded as drawn from the same population.</li></ol>`},
    {q: 'Job completion times (minutes) on two cloud clusters: Cluster P, 80 jobs, mean 15.2, s.d. 2.1; Cluster Q, 100 jobs, mean 14.6, s.d. 1.8. Test whether the mean times differ significantly at (a) 5% and (b) 1%.', m: 8, ans: String.raw`<ol>
<li>$H_0:\mu_P=\mu_Q$, $H_1:\mu_P\neq\mu_Q$ (two-tailed). Large samples: z-test.</li>
<li>$SE=\sqrt{\frac{2.1^2}{80}+\frac{1.8^2}{100}}=\sqrt{0.055125+0.0324}=\sqrt{0.087525}=0.2958$.</li>
<li>$z=\frac{15.2-14.6}{0.2958}=2.03$.</li>
<li>(a) $2.03&gt;1.96$: reject $H_0$ at 5%; the clusters differ. (b) $2.03&lt;2.58$: accept $H_0$ at 1%; the difference is not significant at the stricter level.</li></ol>`},
    {q: 'A vendor claims the mean time between failures of a server component is 1600 hours. A sample of 100 components gives a mean of 1570 hours with s.d. 120 hours. Test the claim against the suspicion that the mean is lower, at 5% and 1%.', m: 6, ans: String.raw`<ol>
<li>$H_0:\mu=1600$, $H_1:\mu&lt;1600$ (left-tailed).</li>
<li>$SE=120/\sqrt{100}=12$, $z=\frac{1570-1600}{12}=-2.5$.</li>
<li>5%: critical $-1.645$; $-2.5&lt;-1.645$, reject. 1%: critical $-2.33$; $-2.5&lt;-2.33$, reject.</li>
<li>The claim is not supported: the mean life is significantly below 1600 hours at both levels.</li></ol>`},
    {q: 'An examination was given to students of two colleges. College A: mean 75, s.d. 9, $n_1=50$. College B: mean 79, s.d. 7, $n_2=60$. Is there a significant difference in the performance of the two colleges at 5%? (Practice problem from your class slides.)', m: 6, ans: String.raw`<ol>
<li>$H_0:\mu_1=\mu_2$, $H_1:\mu_1\neq\mu_2$ (two-tailed). Large samples: z-test.</li>
<li>$SE=\sqrt{\frac{81}{50}+\frac{49}{60}}=\sqrt{1.62+0.8167}=\sqrt{2.4367}=1.561$.</li>
<li>$z=\frac{75-79}{1.561}=-2.56$, $|z|=2.56$.</li>
<li>T.V. at 5% $=1.96$. $2.56&gt;1.96$: reject $H_0$.</li>
<li>The performance of the two colleges differs significantly (college B is better).</li></ol>`},
    {q: 'A sample of 100 students is taken from a large population. The mean height in the sample is 160 cm. Can it reasonably be regarded that in the population the mean height is 165 cm and the s.d. is 10 cm? Also find the 99% confidence limits for the population mean. (Practice problem from your class slides.)', m: 6, ans: String.raw`<ol>
<li>$H_0:\mu=165$, $H_1:\mu\neq165$.</li>
<li>$SE=10/\sqrt{100}=1$, $z=\frac{160-165}{1}=-5$, $|z|=5$.</li>
<li>$5&gt;2.58$ (and $&gt;1.96$): reject $H_0$ at 1% and 5%. The population mean cannot be 165 cm.</li>
<li>99% limits (centred on the sample): $160\pm2.58\times1=(157.42,\ 162.58)$ cm.</li></ol>`},
    {q: 'In a random sample of 60 workers, the average time taken by them to get to work is 33.8 minutes with a standard deviation of 6.1 minutes. Can we reject the null hypothesis $\\mu=32.6$ minutes in favour of the alternative $\\mu&gt;32.6$ minutes at (a) the 5% level, (b) the 1% level? Also find the p-value. (Practice problem from your class slides.)', m: 6, ans: String.raw`<ol>
<li>$H_0:\mu=32.6$, $H_1:\mu&gt;32.6$ (right-tailed). Large sample: $z=\dfrac{\bar{x}-\mu}{s/\sqrt{n}}$.</li>
<li>$SE=6.1/\sqrt{60}=0.7875$; $z=\dfrac{33.8-32.6}{0.7875}=1.524$.</li>
<li>(a) $1.524&lt;1.645$: accept $H_0$ at 5%. (b) $1.524&lt;2.33$: accept at 1%.</li>
<li>p-value $=P(Z&gt;1.524)=0.064$. The mean travel time is not shown to exceed 32.6 minutes.</li></ol>`},
    {q: 'A cloud provider claims that the mean boot time of its virtual machines is at most 40 s. A sample of 50 boots gives a mean of 41.2 s with s.d. 3.5 s. (a) Test the claim at 5% and at 1%. (b) Find the 95% confidence interval for the mean boot time and comment.', m: 10, ans: String.raw`<ol>
<li>(a) $H_0:\mu=40$ (claim at its boundary), $H_1:\mu&gt;40$: right-tailed. $n=50$ is large: z-test. [2 marks]</li>
<li>$SE=3.5/\sqrt{50}=0.4950$; $z=\dfrac{41.2-40}{0.4950}=2.424$. [3 marks]</li>
<li>5%: $2.424&gt;1.645$, reject. 1%: $2.424&gt;2.33$, reject (p-value 0.0077). [2 marks]</li>
<li>The claim is not supported: boot time is significantly more than 40 s. [1 mark]</li>
<li>(b) 95% CI: $41.2\pm1.96(0.4950)=41.2\pm0.970=(40.23,\ 42.17)$ s. The whole interval lies above 40 s, consistent with the rejection. [2 marks]</li></ol>`}
  ]
});

COURSE.lessons.push({
  id: 'm3-3',
  mod: 3,
  title: 'Large-sample tests for proportions: single proportion and two proportions',
  min: 40,
  hy: true,
  html: String.raw`
<p class="lead">Many engineering questions are about a fraction: the share of defective items, of successful downloads, of failed builds. For large samples the sample proportion $p$ is nearly normal, so we use a z-test. Proportion tests appeared in every supplied CAT-2 and FAT paper.</p>

<h2>1. The sampling distribution of a proportion</h2>
<p>If $X$ = number of "successes" in $n$ independent trials with success probability $P$, then $p=X/n$ has mean $P$ and standard error $\sqrt{PQ/n}$, $Q=1-P$. For large $n$ (roughly $nP&gt;5$ and $nQ&gt;5$), $p$ is approximately normal (the normal approximation to the binomial).</p>

<div class="box formula"><p class="t">Formulas (class-slide notation)</p>
<p><b>1. Single proportion</b>, $H_0:P=P_0$ (population proportion), $Q_0=1-P_0$:</p>
$$Z=\frac{p-P_0}{\sqrt{P_0Q_0/n}}$$
<p><b>2. Difference of two sample proportions</b>, $H_0:P_1=P_2$. Pool the samples:</p>
$$\hat{p}=\frac{n_1p_1+n_2p_2}{n_1+n_2}=\frac{x_1+x_2}{n_1+n_2},\quad \hat{q}=1-\hat{p},\qquad Z=\frac{p_1-p_2}{\sqrt{\hat{p}\hat{q}\left(\dfrac{1}{n_1}+\dfrac{1}{n_2}\right)}}$$
<p><b>3. One sample against the two samples combined</b> ($p_1$ against $\hat{p}$):</p>
$$Z=\frac{p_1-\hat{p}}{\sqrt{\hat{p}\hat{q}\,\dfrac{n_2}{n_1(n_1+n_2)}}}$$
<p><b>4. Population proportions $P_1$, $P_2$ known</b> (is the difference likely to show up in samples?):</p>
$$Z=\frac{P_1-P_2}{\sqrt{\dfrac{P_1Q_1}{n_1}+\dfrac{P_2Q_2}{n_2}}}$$
<p><b>Confidence limits.</b> For $P$: $p\pm z_{\alpha/2}\sqrt{pq/n}$ (95%: 1.96, 98%: 2.33, 99%: 2.58; your slides also quote the rough limits $p\pm3\sqrt{pq/n}$). For $P_1-P_2$:</p>
$$(p_1-p_2)\pm z_{\alpha/2}\sqrt{\frac{p_1q_1}{n_1}+\frac{p_2q_2}{n_2}}$$
</div>
<div class="box exam"><p class="t">Asked in CAT-2 F1 2026-27 Q3, CAT-2 F2 2026-27 Q3 and FAT F1 Nov 2026 Q5</p>
<p>A difference-of-proportions question carried 10 marks in each of these papers: defective articles from two factories ("inferior"), successful downloads on two networks (with a 95% CI), and tea consumption before and after a duty increase ("decrease"). All three are solved below.</p></div>
<div class="tw"><table>
<tr><th class="l">Task</th><th class="l">Proportion in the SE</th><th class="l">Why</th></tr>
<tr><td class="l">Test $H_0:P=P_0$</td><td class="l b">$P_0$ (hypothesised)</td><td class="l">we assume $H_0$ true</td></tr>
<tr><td class="l">CI for $P$</td><td class="l g">$p$ (sample)</td><td class="l">no hypothesis</td></tr>
<tr><td class="l">Test $H_0:P_1=P_2$</td><td class="l b">pooled $\hat p$</td><td class="l">under $H_0$ both share one $P$</td></tr>
<tr><td class="l">CI for $P_1-P_2$</td><td class="l g">$p_1$ and $p_2$ separately</td><td class="l">no hypothesis</td></tr>
<tr><td class="l">$P_1$, $P_2$ known</td><td class="l p">$P_1Q_1/n_1+P_2Q_2/n_2$</td><td class="l">nothing to estimate</td></tr>
</table></div>
<p>Notice the two different standard errors: the <b>test</b> of $H_0:P_1=P_2$ uses the pooled $\hat{p}$ (because under $H_0$ both samples share one proportion), while the <b>confidence interval</b> uses each sample's own $p_1$, $p_2$ (no hypothesis is assumed).</p>


<h3>Click through: single proportion, one-tailed</h3>
<p>A supplier claims that at most 5% of its chips are defective. In a sample of 400 chips, 28 are defective. Test the claim at 5%.</p>
<div class="steps">
<div class="st"><b>Data.</b> $n=400$, $x=28$, $p=28/400=0.07$. Claimed $P_0=0.05$, $Q_0=0.95$.</div>
<div class="st"><b>Hypotheses.</b> $H_0:P=0.05$, $H_1:P&gt;0.05$ (we suspect more defectives than claimed): right-tailed.</div>
<div class="st"><b>Standard error under $H_0$.</b> $\sqrt{P_0Q_0/n}=\sqrt{0.05\times0.95/400}=\sqrt{0.00011875}=0.010897$.</div>
<div class="st"><b>Statistic.</b> $Z=\dfrac{0.07-0.05}{0.010897}=1.835$.</div>
<div class="st"><b>Compare.</b> Right-tailed 5%: 1.645. $1.835&gt;1.645$ (p-value 0.033).</div>
<div class="st"><b>Conclude.</b> Reject $H_0$: the defective rate is significantly above 5%, so the claim is not justified. (At 1%, $1.835&lt;2.33$: the claim would survive. Quote the level.)</div>
</div>
<h2>2. Worked examples</h2>
<div class="wex"><p class="lab">Worked example 1 (from your class slides)</p>
<p class="q">In a city, a sample of 1000 people showed 540 vegetarians and the rest non-vegetarians. Can we say that both habits of eating are equally popular in the city at the 1% level?</p>
<p class="sol">Solution</p>
<ol><li>$p=540/1000=0.54$. "Equally popular" means $P=0.5$. $H_0:P=0.5$, $H_1:P\neq0.5$.</li>
<li>$SE=\sqrt{PQ/n}=\sqrt{0.5\times0.5/1000}=0.01581$.</li>
<li>$Z=\dfrac{0.54-0.5}{0.01581}=2.53$.</li>
<li>T.V. at 1% (two-tailed) $=2.58$. $2.53&lt;2.58$: accept $H_0$.</li></ol>
<p class="ans">Answer: $Z=2.53$; at 1% both habits may be taken as equally popular. (At 5% the same $Z$ would exceed 1.96 and be significant: always quote the level.)</p></div>

<div class="wex"><p class="lab">Worked example 2 (from your class slides)</p>
<p class="q">A die was thrown 9000 times and a 3 or a 4 came up 3220 times. Is this consistent with the hypothesis that the die is unbiased? Use 1%.</p>
<p class="sol">Solution</p>
<ol><li>For a fair die $P(3\text{ or }4)=2/6=1/3$. $H_0:P=1/3$, $H_1:P\neq1/3$.</li>
<li>$p=3220/9000=0.35778$.</li>
<li>$SE=\sqrt{\frac{1}{3}\cdot\frac{2}{3}/9000}=\sqrt{0.00002469}=0.004969$.</li>
<li>$Z=\dfrac{0.35778-0.33333}{0.004969}=4.92$.</li>
<li>$4.92&gt;2.58$: reject $H_0$.</li></ol>
<p class="ans">Answer: $Z\approx4.92$; the die is biased.</p></div>

<div class="wex"><p class="lab">Worked example 3 (from your class slides)</p>
<p class="q">Random samples of 400 men and 600 women were asked whether they would like a flyover near their residence. 200 men and 325 women were in favour. Test at 5% whether the proportions of men and women in favour are the same.</p>
<p class="sol">Solution</p>
<ol><li>$p_1=200/400=0.5$, $p_2=325/600=0.5417$. $H_0:P_1=P_2$, $H_1:P_1\neq P_2$.</li>
<li>Pooled $\hat{p}=\dfrac{200+325}{1000}=0.525$, $\hat{q}=0.475$.</li>
<li>$SE=\sqrt{0.525\times0.475\left(\frac{1}{400}+\frac{1}{600}\right)}=\sqrt{0.249375\times0.0041667}=0.03223$.</li>
<li>$Z=\dfrac{0.5-0.5417}{0.03223}=-1.29$, $|Z|=1.29$.</li>
<li>$1.29&lt;1.96$: accept $H_0$.</li></ol>
<p class="ans">Answer: $|Z|=1.29$; men and women do not differ significantly in their support.</p></div>

<div class="wex"><p class="lab">Worked example 4 (from your class slides: one sample against the combined sample)</p>
<p class="q">In a sample of 400 students of the university teaching departments, 300 failed an examination. In a sample of 500 students of the affiliated colleges, 300 failed. Is the proportion of failures in the university departments significantly greater than the proportion in the departments and colleges taken together? Use 5%.</p>
<p class="sol">Solution</p>
<ol><li>$p_1=300/400=0.75$, $p_2=300/500=0.6$. Combined $\hat{p}=\dfrac{300+300}{900}=0.6667$, $\hat{q}=0.3333$.</li>
<li>$H_0:$ no difference between $p_1$ and $\hat{p}$; $H_1:$ $p_1$ is greater (right-tailed).</li>
<li>$SE=\sqrt{\hat{p}\hat{q}\,\dfrac{n_2}{n_1(n_1+n_2)}}=\sqrt{0.2222\times\dfrac{500}{400\times900}}=\sqrt{0.0003086}=0.01757$.</li>
<li>$Z=\dfrac{0.75-0.6667}{0.01757}=4.74$.</li>
<li>Right-tailed 5%: T.V. $=1.645$ (the slide compares with 1.96; either way) $4.74$ is far larger: reject $H_0$.</li></ol>
<p class="ans">Answer: $Z=4.74$; the failure rate in the university departments is significantly greater than the overall rate.</p></div>

<div class="wex"><p class="lab">Worked example 5 (asked in CAT-2 F2 2026-27, Q3; matches the official answer key)</p>
<p class="q">A software company claims that the proportion of successful downloads is the same for two network environments. Network A: 800 downloads, 664 successful. Network B: 700 downloads, 546 successful. At 5%, test whether the proportions differ. Also find the 95% confidence interval for the difference of the two population proportions.</p>
<p class="sol">Solution</p>
<ol><li>$p_1=664/800=0.83$, $p_2=546/700=0.78$. $H_0:P_1=P_2$, $H_1:P_1\neq P_2$. [1 mark]</li>
<li>Pooled $\hat{p}=\dfrac{664+546}{1500}=\dfrac{1210}{1500}=0.8067$, $\hat{q}=0.1933$. [2 marks]</li>
<li>$SE=\sqrt{0.8067\times0.1933\left(\frac{1}{800}+\frac{1}{700}\right)}=\sqrt{0.15593\times0.0026786}=0.02044$; $Z=\dfrac{0.05}{0.02044}=2.45$. [3 marks]</li>
<li>$|Z|=2.45&gt;1.96$: reject $H_0$. [1 mark]</li>
<li>CI uses the unpooled SE: $\sqrt{\dfrac{0.83(0.17)}{800}+\dfrac{0.78(0.22)}{700}}=\sqrt{0.00017638+0.00024514}=0.02053$. 95% CI: $0.05\pm1.96(0.02053)=0.05\pm0.0402$. [3 marks]</li></ol>
<p class="ans">Answer: $Z=2.45$, reject $H_0$: the success rates differ. 95% CI for $P_1-P_2$: $(0.0098,\ 0.0902)$. It excludes 0, which agrees with the test.</p></div>
<svg class="fig" viewBox="0 0 460 202" role="img" aria-label="Horizontal bars: network A success proportion 0.83 and network B 0.78, with a dashed line at the pooled proportion 0.8067."><text x="10" y="16" font-size="12" class="t-acc">CAT-2 F2 2026-27 Q3: success rates of the two networks</text><text x="10" y="60" font-size="12" class="t-blue">Network A</text><rect x="130" y="40" width="195.0" height="28" rx="4" class="s-blue f-blue" stroke-width="1.5"/><text x="333.0" y="59" font-size="12" class="t-blue">p = 0.83  (664 / 800)</text><text x="10" y="106" font-size="12" class="t-purple">Network B</text><rect x="130" y="86" width="120.0" height="28" rx="4" class="s-purple f-purple" stroke-width="1.5"/><text x="333.0" y="105" font-size="12" class="t-purple">p = 0.78  (546 / 700)</text><line x1="290.1" y1="32" x2="290.1" y2="140" class="s-amber" stroke-width="2" stroke-dasharray="5 3"/><text x="290.1" y="154" text-anchor="middle" font-size="11" class="t-amber">pooled p̂ = 1210/1500 = 0.8067 (used in the test)</text><text x="130.0" y="172" text-anchor="middle" font-size="10" class="t-mute">0.70</text><text x="205.0" y="172" text-anchor="middle" font-size="10" class="t-mute">0.75</text><text x="280.0" y="172" text-anchor="middle" font-size="10" class="t-mute">0.80</text><text x="355.0" y="172" text-anchor="middle" font-size="10" class="t-mute">0.85</text><text x="430.0" y="172" text-anchor="middle" font-size="10" class="t-mute">0.90</text><line x1="130" y1="140" x2="430" y2="140" stroke="currentColor"/><text x="10" y="194" font-size="11" class="t-mute">gap 0.05 = 2.45 standard errors (SE 0.0204), so the gap is significant at 5%</text></svg><svg class="fig" viewBox="0 0 460 210" role="img" aria-label="Standard normal curve with both tails beyond 1.96 shaded red; the statistic Z = 2.45 lies in the right tail."><polygon points="335.4,170.0 335.4,152.2 337.2,153.4 338.9,154.5 340.7,155.5 342.4,156.5 344.2,157.4 345.9,158.3 347.6,159.2 349.4,159.9 351.1,160.7 352.9,161.4 354.6,162.0 356.4,162.6 358.1,163.2 359.8,163.8 361.6,164.3 363.3,164.7 365.1,165.2 366.8,165.6 368.6,165.9 370.3,166.3 372.0,166.6 373.8,166.9 375.5,167.2 377.3,167.4 379.0,167.7 380.8,167.9 382.5,168.1 384.2,168.3 386.0,168.4 387.7,168.6 389.5,168.7 391.2,168.8 393.0,168.9 394.7,169.1 396.4,169.1 398.2,169.2 399.9,169.3 401.7,169.4 403.4,169.5 405.2,169.5 406.9,169.6 408.6,169.6 410.4,169.7 412.1,169.7 413.9,169.7 415.6,169.8 417.3,169.8 419.1,169.8 420.8,169.8 422.6,169.9 424.3,169.9 426.1,169.9 427.8,169.9 429.5,169.9 431.3,169.9 433.0,169.9 434.8,169.9 436.5,169.9 438.3,170.0 440.0,170.0 440.0,170.0" class="d-red" fill-opacity="0.45"/><polygon points="30.0,170.0 30.0,170.0 31.7,170.0 33.5,169.9 35.2,169.9 37.0,169.9 38.7,169.9 40.5,169.9 42.2,169.9 43.9,169.9 45.7,169.9 47.4,169.9 49.2,169.8 50.9,169.8 52.7,169.8 54.4,169.8 56.1,169.7 57.9,169.7 59.6,169.7 61.4,169.6 63.1,169.6 64.8,169.5 66.6,169.5 68.3,169.4 70.1,169.3 71.8,169.2 73.6,169.1 75.3,169.1 77.0,168.9 78.8,168.8 80.5,168.7 82.3,168.6 84.0,168.4 85.8,168.3 87.5,168.1 89.2,167.9 91.0,167.7 92.7,167.4 94.5,167.2 96.2,166.9 98.0,166.6 99.7,166.3 101.4,165.9 103.2,165.6 104.9,165.2 106.7,164.7 108.4,164.3 110.2,163.8 111.9,163.2 113.6,162.6 115.4,162.0 117.1,161.4 118.9,160.7 120.6,159.9 122.4,159.2 124.1,158.3 125.8,157.4 127.6,156.5 129.3,155.5 131.1,154.5 132.8,153.4 134.6,152.2 134.6,170.0" class="d-red" fill-opacity="0.45"/><polygon points="134.6,170.0 134.6,152.2 137.9,149.8 141.2,147.2 144.6,144.4 147.9,141.3 151.3,138.0 154.6,134.5 158.0,130.7 161.3,126.8 164.7,122.6 168.0,118.3 171.4,113.8 174.7,109.2 178.1,104.5 181.4,99.7 184.8,94.9 188.1,90.1 191.5,85.3 194.8,80.7 198.2,76.2 201.5,71.9 204.9,67.8 208.2,64.1 211.6,60.6 214.9,57.6 218.3,54.9 221.6,52.6 225.0,50.9 228.3,49.6 231.7,48.8 235.0,48.6 238.3,48.8 241.7,49.6 245.0,50.9 248.4,52.6 251.7,54.9 255.1,57.6 258.4,60.6 261.8,64.1 265.1,67.8 268.5,71.9 271.8,76.2 275.2,80.7 278.5,85.3 281.9,90.1 285.2,94.9 288.6,99.7 291.9,104.5 295.3,109.2 298.6,113.8 302.0,118.3 305.3,122.6 308.7,126.8 312.0,130.7 315.4,134.5 318.7,138.0 322.1,141.3 325.4,144.4 328.8,147.2 332.1,149.8 335.4,152.2 335.4,170.0" class="d-green" fill-opacity="0.18"/><polyline points="30.0,170.0 33.4,169.9 36.8,169.9 40.3,169.9 43.7,169.9 47.1,169.9 50.5,169.8 53.9,169.8 57.3,169.7 60.8,169.6 64.2,169.5 67.6,169.4 71.0,169.3 74.4,169.1 77.8,168.9 81.2,168.7 84.7,168.4 88.1,168.0 91.5,167.6 94.9,167.1 98.3,166.5 101.8,165.9 105.2,165.1 108.6,164.2 112.0,163.2 115.4,162.0 118.8,160.7 122.2,159.2 125.7,157.5 129.1,155.6 132.5,153.6 135.9,151.3 139.3,148.7 142.8,146.0 146.2,143.0 149.6,139.7 153.0,136.2 156.4,132.5 159.8,128.6 163.2,124.4 166.7,120.1 170.1,115.6 173.5,110.9 176.9,106.1 180.3,101.3 183.8,96.3 187.2,91.4 190.6,86.6 194.0,81.8 197.4,77.2 200.8,72.8 204.2,68.6 207.7,64.7 211.1,61.1 214.5,57.9 217.9,55.1 221.3,52.8 224.8,51.0 228.2,49.6 231.6,48.8 235.0,48.6 238.4,48.8 241.8,49.6 245.2,51.0 248.7,52.8 252.1,55.1 255.5,57.9 258.9,61.1 262.3,64.7 265.8,68.6 269.2,72.8 272.6,77.2 276.0,81.8 279.4,86.6 282.8,91.4 286.2,96.3 289.7,101.3 293.1,106.1 296.5,110.9 299.9,115.6 303.3,120.1 306.8,124.4 310.2,128.6 313.6,132.5 317.0,136.2 320.4,139.7 323.8,143.0 327.2,146.0 330.7,148.7 334.1,151.3 337.5,153.6 340.9,155.6 344.3,157.5 347.8,159.2 351.2,160.7 354.6,162.0 358.0,163.2 361.4,164.2 364.8,165.1 368.2,165.9 371.7,166.5 375.1,167.1 378.5,167.6 381.9,168.0 385.3,168.4 388.8,168.7 392.2,168.9 395.6,169.1 399.0,169.3 402.4,169.4 405.8,169.5 409.2,169.6 412.7,169.7 416.1,169.8 419.5,169.8 422.9,169.9 426.3,169.9 429.8,169.9 433.2,169.9 436.6,169.9 440.0,170.0" fill="none" class="s-acc" stroke-width="2"/><line x1="20" y1="170.0" x2="450" y2="170.0" stroke="currentColor"/><line x1="335.4" y1="134.2" x2="335.4" y2="175.0" class="s-red" stroke-width="1.5"/><text x="335.4" y="187.0" text-anchor="middle" font-size="11" class="t-red">1.96</text><line x1="134.6" y1="134.2" x2="134.6" y2="175.0" class="s-red" stroke-width="1.5"/><text x="134.6" y="187.0" text-anchor="middle" font-size="11" class="t-red">-1.96</text><text x="235.0" y="187.0" text-anchor="middle" font-size="11" class="t-mute">0</text><line x1="360.6" y1="46.0" x2="360.6" y2="175.0" class="s-amber" stroke-width="2.5" stroke-dasharray="5 3"/><text x="360.6" y="42.0" text-anchor="middle" font-size="12" class="t-amber">Z = 2.45</text><text x="20" y="16" font-size="12" class="t-acc">Two-tailed 5% test of P1 = P2: Z = 2.45 is in the right rejection tail</text><text x="20" y="204" font-size="11" class="t-mute">reject H0: the success rates differ (p-value 0.014)</text></svg>


<div class="wex"><p class="lab">Worked example 6 (a fair coin?)</p>
<p class="q">A coin is tossed 400 times and shows 216 heads. Is the coin fair? Test at 5%.</p>
<p class="sol">Solution</p>
<ol><li>$H_0:P=0.5$, $H_1:P\neq0.5$. $p=216/400=0.54$.</li>
<li>$SE=\sqrt{0.5\times0.5/400}=0.025$; $Z=\dfrac{0.54-0.5}{0.025}=1.60$.</li>
<li>$1.60&lt;1.96$: accept $H_0$ (p-value 0.110).</li></ol>
<p class="ans">Answer: 216 heads in 400 is within ordinary chance variation for a fair coin. Compare the vegetarian example: the same $p=0.54$ with $n=1000$ gives $Z=2.53$. Larger samples detect smaller differences.</p></div>

<div class="wex"><p class="lab">Worked example 7 (wheat consumers, with a confidence interval)</p>
<p class="q">In a sample of 500 persons from town A, 200 consume wheat; in a sample of 400 from town B, 200 consume wheat. Do the towns differ significantly at 1%? Give the 99% CI for $P_A-P_B$.</p>
<p class="sol">Solution</p>
<ol><li>$p_1=0.40$, $p_2=0.50$; pooled $\hat p=400/900=0.4444$, $\hat q=0.5556$.</li>
<li>$SE=\sqrt{0.4444\times0.5556\left(\frac{1}{500}+\frac{1}{400}\right)}=\sqrt{0.24691\times0.0045}=0.03333$.</li>
<li>$Z=\dfrac{0.40-0.50}{0.03333}=-3.00$; $|Z|=3.00&gt;2.58$: reject $H_0$ at 1%.</li>
<li>CI (unpooled): $SE=\sqrt{\frac{0.4(0.6)}{500}+\frac{0.5(0.5)}{400}}=0.03324$; $-0.10\pm2.58(0.03324)=-0.10\pm0.0858=(-0.186,\ -0.014)$.</li></ol>
<p class="ans">Answer: $|Z|=3.00$, the proportions differ; town B's share is higher by between 1.4 and 18.6 percentage points (99% confidence). The interval excludes 0, as the test said.</p></div>
<svg class="fig" viewBox="0 0 460 210" role="img" aria-label="Standard normal curve with the right tail beyond 1.645 shaded red; the statistic Z = -12.30 is far off the left end of the scale."><polygon points="319.3,170.0 319.3,138.6 321.3,140.6 323.3,142.5 325.3,144.3 327.4,146.1 329.4,147.7 331.4,149.3 333.4,150.8 335.4,152.2 337.4,153.5 339.4,154.8 341.4,155.9 343.4,157.1 345.5,158.1 347.5,159.1 349.5,160.0 351.5,160.8 353.5,161.6 355.5,162.4 357.5,163.0 359.5,163.7 361.5,164.2 363.6,164.8 365.6,165.3 367.6,165.7 369.6,166.1 371.6,166.5 373.6,166.9 375.6,167.2 377.6,167.5 379.7,167.7 381.7,168.0 383.7,168.2 385.7,168.4 387.7,168.6 389.7,168.7 391.7,168.9 393.7,169.0 395.7,169.1 397.8,169.2 399.8,169.3 401.8,169.4 403.8,169.5 405.8,169.5 407.8,169.6 409.8,169.6 411.8,169.7 413.8,169.7 415.9,169.8 417.9,169.8 419.9,169.8 421.9,169.8 423.9,169.9 425.9,169.9 427.9,169.9 429.9,169.9 432.0,169.9 434.0,169.9 436.0,169.9 438.0,170.0 440.0,170.0 440.0,170.0" class="d-red" fill-opacity="0.45"/><polygon points="30.0,170.0 30.0,170.0 34.8,169.9 39.6,169.9 44.5,169.9 49.3,169.8 54.1,169.8 58.9,169.7 63.8,169.5 68.6,169.4 73.4,169.2 78.2,168.9 83.0,168.5 87.9,168.0 92.7,167.4 97.5,166.7 102.3,165.7 107.1,164.6 112.0,163.2 116.8,161.5 121.6,159.5 126.4,157.1 131.3,154.3 136.1,151.1 140.9,147.5 145.7,143.4 150.5,138.8 155.4,133.7 160.2,128.2 165.0,122.2 169.8,115.9 174.7,109.3 179.5,102.5 184.3,95.6 189.1,88.7 193.9,81.9 198.8,75.4 203.6,69.4 208.4,63.9 213.2,59.0 218.0,55.0 222.9,51.9 227.7,49.8 232.5,48.7 237.3,48.7 242.2,49.8 247.0,51.8 251.8,54.9 256.6,58.9 261.4,63.7 266.3,69.2 271.1,75.2 275.9,81.7 280.7,88.5 285.6,95.3 290.4,102.3 295.2,109.1 300.0,115.7 304.8,122.0 309.7,128.0 314.5,133.5 319.3,138.6 319.3,170.0" class="d-green" fill-opacity="0.18"/><polyline points="30.0,170.0 33.4,169.9 36.8,169.9 40.3,169.9 43.7,169.9 47.1,169.9 50.5,169.8 53.9,169.8 57.3,169.7 60.8,169.6 64.2,169.5 67.6,169.4 71.0,169.3 74.4,169.1 77.8,168.9 81.2,168.7 84.7,168.4 88.1,168.0 91.5,167.6 94.9,167.1 98.3,166.5 101.8,165.9 105.2,165.1 108.6,164.2 112.0,163.2 115.4,162.0 118.8,160.7 122.2,159.2 125.7,157.5 129.1,155.6 132.5,153.6 135.9,151.3 139.3,148.7 142.8,146.0 146.2,143.0 149.6,139.7 153.0,136.2 156.4,132.5 159.8,128.6 163.2,124.4 166.7,120.1 170.1,115.6 173.5,110.9 176.9,106.1 180.3,101.3 183.8,96.3 187.2,91.4 190.6,86.6 194.0,81.8 197.4,77.2 200.8,72.8 204.2,68.6 207.7,64.7 211.1,61.1 214.5,57.9 217.9,55.1 221.3,52.8 224.8,51.0 228.2,49.6 231.6,48.8 235.0,48.6 238.4,48.8 241.8,49.6 245.2,51.0 248.7,52.8 252.1,55.1 255.5,57.9 258.9,61.1 262.3,64.7 265.8,68.6 269.2,72.8 272.6,77.2 276.0,81.8 279.4,86.6 282.8,91.4 286.2,96.3 289.7,101.3 293.1,106.1 296.5,110.9 299.9,115.6 303.3,120.1 306.8,124.4 310.2,128.6 313.6,132.5 317.0,136.2 320.4,139.7 323.8,143.0 327.2,146.0 330.7,148.7 334.1,151.3 337.5,153.6 340.9,155.6 344.3,157.5 347.8,159.2 351.2,160.7 354.6,162.0 358.0,163.2 361.4,164.2 364.8,165.1 368.2,165.9 371.7,166.5 375.1,167.1 378.5,167.6 381.9,168.0 385.3,168.4 388.8,168.7 392.2,168.9 395.6,169.1 399.0,169.3 402.4,169.4 405.8,169.5 409.2,169.6 412.7,169.7 416.1,169.8 419.5,169.8 422.9,169.9 426.3,169.9 429.8,169.9 433.2,169.9 436.6,169.9 440.0,170.0" fill="none" class="s-acc" stroke-width="2"/><line x1="20" y1="170.0" x2="450" y2="170.0" stroke="currentColor"/><line x1="319.3" y1="120.6" x2="319.3" y2="175.0" class="s-red" stroke-width="1.5"/><text x="319.3" y="187.0" text-anchor="middle" font-size="11" class="t-red">1.645</text><text x="235.0" y="187.0" text-anchor="middle" font-size="11" class="t-mute">0</text><line x1="38.2" y1="46.0" x2="38.2" y2="175.0" class="s-amber" stroke-width="2.5" stroke-dasharray="5 3"/><text x="38.2" y="42.0" text-anchor="start" font-size="12" class="t-amber">&#8592; Z = −12.30 (off scale)</text><text x="20" y="16" font-size="12" class="t-acc">CAT-2 F1 Q3: right-tailed test, but Z lands far in the LEFT tail</text><text x="20" y="204" font-size="11" class="t-mute">H1: P1 &gt; P2 is not supported; the data point the other way</text></svg>
<div class="reveal"><button type="button" class="btn">Try it first: the tea question as a confidence interval</button><div hidden><p>FAT F1 Q5: $p_1=0.80$, $p_2=0.6667$. Unpooled $SE=\sqrt{\frac{0.8(0.2)}{1000}+\frac{0.6667(0.3333)}{1200}}=0.01858$. 95% CI for $P_1-P_2$: $0.1333\pm1.96(0.01858)=(0.097,\ 0.170)$. Consumption fell by roughly 10 to 17 percentage points.</p></div></div>
<div class="reveal"><button type="button" class="btn">Try it first: is 30 in 1000 versus 300 in 1500 "inferior"?</button><div hidden><p>First factory 3% defective, second 20%. $H_1:P_1&gt;P_2$ needs a large positive $Z$; we get $Z=-12.3$. Not significant in the claimed direction: the first factory is better, not inferior. See exam question 1 for the full answer.</p></div></div>
<div class="box warn"><p class="t">Common mistakes (and two slide slips)</p>
<ul>
<li>In a single-proportion test, putting the sample $p$ into the SE. Under $H_0$ the SE uses $P_0$: $\sqrt{P_0Q_0/n}$.</li>
<li>In a two-proportion test, forgetting to pool. The test uses $\hat{p}$; only the confidence interval uses $p_1$ and $p_2$ separately.</li>
<li>Choosing the tail from the data. "Inferior", "greater", "decrease" are one-tailed; "differ", "same" are two-tailed.</li>
<li>Your slides' flyover example writes $\hat{q}=0.425$ and gets $Z=1.34$; the correct $\hat{q}$ is $1-0.525=0.475$ and $|Z|=1.29$. The conclusion (accept $H_0$) does not change.</li>
<li>The die example in your slides shows $Z=4.94$ because it rounds $p$ and $P$ to 4 decimals first; unrounded, $Z=4.92$. Keep at least 4 significant figures until the last step.</li>
<li>Using the large-sample test when $nP$ or $nQ$ is small (for example 3 defectives in 100). The normal approximation is then rough; say so in your answer.</li>
</ul></div>
<div class="box tip"><p class="t">Exam tip: write the proportions first</p>
<p>Start every proportion answer with a line "$p_1=x_1/n_1=\dots$, $p_2=x_2/n_2=\dots$, $\hat p=(x_1+x_2)/(n_1+n_2)=\dots$". In the official CAT-2 F2 key this line alone is worth 2 of the 10 marks.</p></div>
<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">SE of $p$ under $H_0:P=P_0$</div><div class="bk">$\sqrt{P_0Q_0/n}$</div></div>
<div class="flip"><div class="fr">Pooled proportion</div><div class="bk">$\hat p=\dfrac{x_1+x_2}{n_1+n_2}=\dfrac{n_1p_1+n_2p_2}{n_1+n_2}$</div></div>
<div class="flip"><div class="fr">Two-proportion $Z$</div><div class="bk">$\dfrac{p_1-p_2}{\sqrt{\hat p\hat q(1/n_1+1/n_2)}}$</div></div>
<div class="flip"><div class="fr">CI for $P_1-P_2$</div><div class="bk">$(p_1-p_2)\pm z\sqrt{p_1q_1/n_1+p_2q_2/n_2}$ (unpooled)</div></div>
<div class="flip"><div class="fr">When is it "large"?</div><div class="bk">$nP&gt;5$ and $nQ&gt;5$ (normal approximation to the binomial)</div></div>
<div class="flip"><div class="fr">"Inferior" (defectives)</div><div class="bk">Higher defective rate: $H_1:P_1&gt;P_2$, right-tailed.</div></div>
<div class="flip"><div class="fr">Slide's rough limits for $P$</div><div class="bk">$p\pm3\sqrt{pq/n}$</div></div>
</div>
`,
  quiz: [
    {q: String.raw`In testing $H_0:P=0.2$ with $n=400$, the standard error used is`, o: ['0.02', '0.04', '0.0004', '0.2'], a: 0, w: String.raw`Under $H_0$: $\sqrt{0.2\times0.8/400}=\sqrt{0.0004}=0.02$.`},
    {q: String.raw`30 of 100 items from line 1 and 50 of 150 from line 2 are defective. The pooled $\hat{p}$ is`, o: ['0.30', '0.32', '0.333', '0.40'], a: 1, w: String.raw`$\hat{p}=(30+50)/(100+150)=80/250=0.32$.`},
    {q: 'A single-proportion test gives $Z=2.53$ (two-tailed). The decision is', o: ['reject at 1% and 5%', 'reject at 5%, accept at 1%', 'accept at 5%, reject at 1%', 'accept at both'], a: 1, w: '$2.53>1.96$ but $2.53<2.58$.'},
    {q: 'For a fair die, the population proportion of throws showing a 3 or a 4 is', o: ['1/6', '1/3', '1/2', '2/3'], a: 1, w: 'Two favourable faces out of six: $2/6=1/3$.'},
    {q: String.raw`When the population proportions $P_1$, $P_2$ are known, the SE of the difference is`, o: [String.raw`$\sqrt{\hat{p}\hat{q}(1/n_1+1/n_2)}$`, String.raw`$\sqrt{P_1Q_1/n_1+P_2Q_2/n_2}$`, String.raw`$P_1Q_1/n_1+P_2Q_2/n_2$`, String.raw`$\sqrt{(P_1+P_2)/(n_1+n_2)}$`], a: 1, w: 'With known proportions there is nothing to pool: add the two variances and take the square root.'},
    {q: 'The 95% confidence interval for $P_1-P_2$ uses', o: ['the pooled proportion', 'each sample proportion separately', '$P_0=0.5$', 'the t table'], a: 1, w: 'An interval assumes no hypothesis, so the unpooled SE with $p_1$, $p_2$ is used.'},
    {q: String.raw`A coin shows 216 heads in 400 tosses. The value of $Z$ for $H_0:P=0.5$ is`, o: ['0.04', '1.60', '2.53', '3.20'], a: 1, w: String.raw`$SE=\sqrt{0.25/400}=0.025$, $Z=0.04/0.025=1.6$.`},
    {q: 'In the CAT-2 F2 download question, the test statistic uses the pooled proportion 0.8067 because', o: ['it is larger', 'under $H_0$ both networks share one success rate', 'the samples are unequal', 'the CI needs it'], a: 1, w: 'If $H_0:P_1=P_2$ is true, the best estimate of the common $P$ combines both samples. The CI, which assumes nothing, uses 0.83 and 0.78 separately.'},
    {q: '"Is there a significant decrease in tea consumption after the duty rise?" With $p_1$ = before, the alternative is', o: ['$P_1\\neq P_2$', '$P_1>P_2$', '$P_1<P_2$', '$P_1=P_2$'], a: 1, w: 'A decrease means the before-proportion is larger: right-tailed in $P_1-P_2$.'},
    {q: 'A right-tailed test of $H_1:P_1>P_2$ gives $Z=-12.3$. The correct conclusion is', o: ['reject $H_0$ since $|Z|>1.645$', 'do not reject $H_0$; the data point the other way', 'reject $H_1$ and prove $H_0$', 'switch to a left-tailed test and reject'], a: 1, w: 'For a right-tailed test only large positive $Z$ supports $H_1$. Switching tails after seeing the data is not allowed.'},
    {q: String.raw`$x_1=45$, $n_1=300$, $x_2=30$, $n_2=300$. The pooled $\hat p$ is`, o: ['0.10', '0.125', '0.15', '0.25'], a: 1, w: String.raw`$(45+30)/600=0.125$.`},
    {q: 'The 95% CI for $P_1-P_2$ is $(0.0098,\\ 0.0902)$. The two-tailed 5% test of $P_1=P_2$', o: ['accepts $H_0$', 'rejects $H_0$', 'cannot be decided', 'needs the pooled SE first'], a: 1, w: 'The interval excludes 0, so the test rejects $H_0$ (as it did, with $Z=2.45$).'},
    {q: 'Spot the error: for $H_0:P=0.2$ with $p=0.25$, $n=400$, a student uses $SE=\\sqrt{0.25\\times0.75/400}$.', o: ['Nothing is wrong', 'The test SE must use $P_0=0.2$: $\\sqrt{0.2\\times0.8/400}=0.02$', 'The SE needs $n-1$', 'The SE should be $0.25/400$'], a: 1, w: 'Under $H_0$ the standard error uses the hypothesised proportion; the sample $p$ is used only for a confidence interval.'}
  ],
  exam: [
    {q: 'One thousand articles from a factory are examined and 30 are found defective. 1500 similar articles from a second factory are examined and 300 are found defective. Can it reasonably be concluded that the products of the first factory are inferior to the second? Use the 5% level. (Asked in CAT-2 F1 2026-27, Q3, 10 marks.)', m: 10, ans: String.raw`<ol>
<li>$p_1=30/1000=0.03$, $p_2=300/1500=0.20$ (defective proportions).</li>
<li>"First inferior" means a higher defective rate in the first factory: $H_0:P_1=P_2$, $H_1:P_1&gt;P_2$ (right-tailed), $\alpha=0.05$.</li>
<li>Pooled $\hat{p}=\frac{30+300}{2500}=0.132$, $\hat{q}=0.868$.</li>
<li>$SE=\sqrt{0.132\times0.868\left(\frac{1}{1000}+\frac{1}{1500}\right)}=\sqrt{0.114576\times0.0016667}=0.01382$.</li>
<li>$Z=\frac{0.03-0.20}{0.01382}=-12.30$.</li>
<li>Right-tailed critical value $1.645$. $Z=-12.30$ is not in the right tail, so $H_0$ is not rejected in favour of $H_1$.</li>
<li>Conclusion: we cannot conclude that the first factory is inferior. On the contrary, $|Z|=12.3&gt;1.96$ shows the first factory's defective rate (3%) is significantly <b>lower</b> than the second's (20%): the first factory is superior.</li></ol>`},
    {q: 'Before an increase in excise duty on tea, 800 people out of a sample of 1000 were consumers of tea. After the increase, 800 people were consumers of tea in a sample of 1200 persons. Find whether there is a significant decrease in the consumption of tea after the increase in duty. (Asked in FAT F1 Nov 2026, Q5, 10 marks; use 5%.)', m: 10, ans: String.raw`<ol>
<li>$p_1=800/1000=0.80$ (before), $p_2=800/1200=0.6667$ (after).</li>
<li>$H_0:P_1=P_2$ (no change), $H_1:P_1&gt;P_2$ (consumption decreased): right-tailed, $\alpha=0.05$.</li>
<li>Pooled $\hat{p}=\frac{800+800}{1000+1200}=\frac{1600}{2200}=0.7273$, $\hat{q}=0.2727$.</li>
<li>$SE=\sqrt{0.7273\times0.2727\left(\frac{1}{1000}+\frac{1}{1200}\right)}=\sqrt{0.19835\times0.0018333}=0.01907$.</li>
<li>$Z=\frac{0.80-0.6667}{0.01907}=6.99$.</li>
<li>Right-tailed 5%: $z=1.645$. $6.99&gt;1.645$: reject $H_0$ (it is significant even at 1%, $z=2.33$).</li>
<li>There is a significant decrease in tea consumption after the increase in excise duty.</li></ol>`},
    {q: 'In two large populations there are 30% and 25% respectively of fair-haired people. Is this difference likely to be hidden in samples of 1200 and 900 respectively from the two populations? (From your class slides.)', m: 6, ans: String.raw`<ol>
<li>Population proportions are known: $P_1=0.30$, $P_2=0.25$, $n_1=1200$, $n_2=900$.</li>
<li>$SE=\sqrt{\frac{0.3\times0.7}{1200}+\frac{0.25\times0.75}{900}}=\sqrt{0.000175+0.00020833}=0.01958$.</li>
<li>$Z=\frac{0.30-0.25}{0.01958}=2.55$.</li>
<li>$2.55&gt;1.96$: the sample proportions will (very likely) differ significantly.</li>
<li>So the difference is unlikely to be hidden in samples of these sizes.</li></ol>`},
    {q: 'In team A, 45 of 300 builds failed; in team B, 30 of 300 builds failed. Is there a significant difference between the failure rates at 5%? Also give a 95% confidence interval for the difference.', m: 8, ans: String.raw`<ol>
<li>$H_0:P_1=P_2$, $H_1:P_1\neq P_2$. $p_1=45/300=0.15$, $p_2=30/300=0.10$.</li>
<li>Pooled $\hat{P}=\frac{45+30}{600}=0.125$, $\hat{Q}=0.875$.</li>
<li>$SE=\sqrt{0.125\times0.875\left(\frac{1}{300}+\frac{1}{300}\right)}=\sqrt{0.000729}=0.0270$.</li>
<li>$z=\frac{0.15-0.10}{0.0270}=1.85&lt;1.96$: accept $H_0$. The failure rates do not differ significantly at 5%.</li>
<li>CI: unpooled $SE=\sqrt{\frac{0.15(0.85)}{300}+\frac{0.10(0.90)}{300}}=\sqrt{0.000725}=0.02693$; $0.05\pm1.96(0.02693)=0.05\pm0.0528$, i.e. $(-0.0028,\ 0.1028)$. It contains 0, agreeing with the test.</li></ol>`},
    {q: 'In a random sample of 500 persons from town A, 200 are found to be consumers of wheat. In a sample of 400 from town B, 200 are consumers of wheat. Do the data reveal a significant difference between the towns as far as the proportion of wheat consumers is concerned? Use 1%, and give the 99% confidence interval for the difference.', m: 10, ans: String.raw`<ol>
<li>$p_1=200/500=0.40$, $p_2=200/400=0.50$. $H_0:P_1=P_2$, $H_1:P_1\neq P_2$. [2 marks]</li>
<li>$\hat p=\frac{200+200}{900}=0.4444$, $\hat q=0.5556$. [1 mark]</li>
<li>$SE=\sqrt{0.4444\times0.5556\left(\frac{1}{500}+\frac{1}{400}\right)}=0.03333$; $Z=\frac{-0.10}{0.03333}=-3.00$. [3 marks]</li>
<li>$|Z|=3.00&gt;2.58$: reject $H_0$; the towns differ. [1 mark]</li>
<li>99% CI: unpooled $SE=0.03324$; $-0.10\pm2.58(0.03324)=(-0.186,\ -0.014)$. Town B's proportion is higher. [3 marks]</li></ol>`},
    {q: 'A machine produced 16 defective articles in a batch of 500. After overhauling, it produced 3 defectives in a batch of 100. Has the machine improved? Use 5%, and comment on the validity of the large-sample test.', m: 8, ans: String.raw`<ol>
<li>$p_1=16/500=0.032$ (before), $p_2=3/100=0.030$ (after). Improved means fewer defectives after: $H_0:P_1=P_2$, $H_1:P_1&gt;P_2$ (right-tailed).</li>
<li>$\hat p=\frac{19}{600}=0.03167$, $\hat q=0.96833$.</li>
<li>$SE=\sqrt{0.03167\times0.96833\left(\frac{1}{500}+\frac{1}{100}\right)}=0.01918$.</li>
<li>$Z=\frac{0.032-0.030}{0.01918}=0.104$. $0.104&lt;1.645$: accept $H_0$.</li>
<li>The machine has not improved significantly.</li>
<li>Validity: after overhaul $n_2\hat p\approx3$, below 5, so the normal approximation is rough; with such a tiny $Z$ the conclusion is still safe.</li></ol>`},
    {q: 'In a sample of 600 men from city A, 450 are smokers. In another sample of 900 men from city B, 450 are smokers. Do the data indicate that the cities differ significantly in the prevalence of smoking? Use 1%.', m: 6, ans: String.raw`<ol>
<li>$p_1=0.75$, $p_2=0.50$. $H_0:P_1=P_2$, $H_1:P_1\neq P_2$.</li>
<li>$\hat p=\frac{900}{1500}=0.60$, $\hat q=0.40$; $SE=\sqrt{0.24\left(\frac{1}{600}+\frac{1}{900}\right)}=0.02582$.</li>
<li>$Z=\frac{0.25}{0.02582}=9.68&gt;2.58$: reject $H_0$.</li>
<li>Smoking is significantly more common in city A.</li></ol>`}
  ]
});

COURSE.lessons.push({
  id: 'm3-4',
  mod: 3,
  title: 't-test: one mean and two independent means (small samples)',
  min: 40,
  hy: true,
  html: String.raw`
<p class="lead">With a small sample ($n&lt;30$) and unknown $\sigma$, replacing $\sigma$ by $s$ adds extra uncertainty, so the statistic follows Student's t distribution instead of the normal. The t-test is how you judge a benchmark run of 8 or 10 repetitions.</p>

<h2>1. Student's t distribution</h2>
<ul>
<li>Bell-shaped and symmetric about 0 like $Z$, but with heavier tails, so its critical values are larger than z's.</li>
<li>One parameter: <b>degrees of freedom</b> (df) $\nu$. As $\nu\to\infty$, $t\to Z$ (the last row of the table equals the z values).</li>
<li>Assumptions: the population is (approximately) normal, observations are independent, and for two samples the variances are equal (check with the F-test of lesson m3-6).</li>
</ul>
<svg class="fig" viewBox="0 0 460 215" role="img" aria-label="Three bell curves: the standard normal (tallest), t with 5 degrees of freedom and t with 2 degrees of freedom (lowest peak, heaviest tails)."><polyline points="30.0,175.0 33.4,175.0 36.8,175.0 40.2,175.0 43.7,175.0 47.1,175.0 50.5,175.0 53.9,175.0 57.3,174.9 60.7,174.9 64.2,174.9 67.6,174.9 71.0,174.8 74.4,174.8 77.8,174.7 81.2,174.6 84.7,174.5 88.1,174.3 91.5,174.1 94.9,173.9 98.3,173.6 101.8,173.3 105.2,172.9 108.6,172.4 112.0,171.8 115.4,171.1 118.8,170.2 122.2,169.2 125.7,168.1 129.1,166.7 132.5,165.2 135.9,163.4 139.3,161.4 142.8,159.1 146.2,156.6 149.6,153.8 153.0,150.6 156.4,147.2 159.8,143.4 163.2,139.4 166.7,135.0 170.1,130.4 173.5,125.5 176.9,120.3 180.3,115.0 183.8,109.6 187.2,104.0 190.6,98.4 194.0,92.8 197.4,87.3 200.8,82.0 204.3,76.9 207.7,72.1 211.1,67.6 214.5,63.6 217.9,60.1 221.3,57.2 224.8,54.9 228.2,53.1 231.6,52.1 235.0,51.8 238.4,52.1 241.8,53.1 245.2,54.9 248.7,57.2 252.1,60.1 255.5,63.6 258.9,67.6 262.3,72.1 265.8,76.9 269.2,82.0 272.6,87.3 276.0,92.8 279.4,98.4 282.8,104.0 286.2,109.6 289.7,115.0 293.1,120.3 296.5,125.5 299.9,130.4 303.3,135.0 306.8,139.4 310.2,143.4 313.6,147.2 317.0,150.6 320.4,153.8 323.8,156.6 327.3,159.1 330.7,161.4 334.1,163.4 337.5,165.2 340.9,166.7 344.3,168.1 347.7,169.2 351.2,170.2 354.6,171.1 358.0,171.8 361.4,172.4 364.8,172.9 368.2,173.3 371.7,173.6 375.1,173.9 378.5,174.1 381.9,174.3 385.3,174.5 388.8,174.6 392.2,174.7 395.6,174.8 399.0,174.8 402.4,174.9 405.8,174.9 409.2,174.9 412.7,174.9 416.1,175.0 419.5,175.0 422.9,175.0 426.3,175.0 429.8,175.0 433.2,175.0 436.6,175.0 440.0,175.0" fill="none" class="s-blue" stroke-width="2.5"/><polyline points="30.0,174.1 33.4,174.0 36.8,173.9 40.2,173.8 43.7,173.7 47.1,173.6 50.5,173.5 53.9,173.4 57.3,173.2 60.7,173.1 64.2,172.9 67.6,172.7 71.0,172.5 74.4,172.2 77.8,172.0 81.2,171.7 84.7,171.3 88.1,171.0 91.5,170.6 94.9,170.1 98.3,169.7 101.8,169.1 105.2,168.5 108.6,167.8 112.0,167.1 115.4,166.3 118.8,165.4 122.2,164.4 125.7,163.2 129.1,162.0 132.5,160.6 135.9,159.1 139.3,157.4 142.8,155.6 146.2,153.5 149.6,151.3 153.0,148.8 156.4,146.1 159.8,143.2 163.2,140.0 166.7,136.5 170.1,132.8 173.5,128.8 176.9,124.6 180.3,120.1 183.8,115.4 187.2,110.5 190.6,105.4 194.0,100.3 197.4,95.0 200.8,89.8 204.3,84.7 207.7,79.8 211.1,75.2 214.5,70.9 217.9,67.1 221.3,63.9 224.8,61.2 228.2,59.3 231.6,58.1 235.0,57.7 238.4,58.1 241.8,59.3 245.2,61.2 248.7,63.9 252.1,67.1 255.5,70.9 258.9,75.2 262.3,79.8 265.8,84.7 269.2,89.8 272.6,95.0 276.0,100.3 279.4,105.4 282.8,110.5 286.2,115.4 289.7,120.1 293.1,124.6 296.5,128.8 299.9,132.8 303.3,136.5 306.8,140.0 310.2,143.2 313.6,146.1 317.0,148.8 320.4,151.3 323.8,153.5 327.3,155.6 330.7,157.4 334.1,159.1 337.5,160.6 340.9,162.0 344.3,163.2 347.7,164.4 351.2,165.4 354.6,166.3 358.0,167.1 361.4,167.8 364.8,168.5 368.2,169.1 371.7,169.7 375.1,170.1 378.5,170.6 381.9,171.0 385.3,171.3 388.8,171.7 392.2,172.0 395.6,172.2 399.0,172.5 402.4,172.7 405.8,172.9 409.2,173.1 412.7,173.2 416.1,173.4 419.5,173.5 422.9,173.6 426.3,173.7 429.8,173.8 433.2,173.9 436.6,174.0 440.0,174.1" fill="none" class="s-purple" stroke-width="2" stroke-dasharray="6 3"/><polyline points="30.0,172.1 33.4,171.9 36.8,171.8 40.2,171.6 43.7,171.5 47.1,171.3 50.5,171.1 53.9,170.9 57.3,170.7 60.7,170.4 64.2,170.2 67.6,169.9 71.0,169.7 74.4,169.4 77.8,169.0 81.2,168.7 84.7,168.3 88.1,167.9 91.5,167.5 94.9,167.0 98.3,166.5 101.8,166.0 105.2,165.4 108.6,164.8 112.0,164.1 115.4,163.3 118.8,162.5 122.2,161.7 125.7,160.7 129.1,159.7 132.5,158.5 135.9,157.3 139.3,156.0 142.8,154.5 146.2,152.9 149.6,151.2 153.0,149.2 156.4,147.2 159.8,144.9 163.2,142.4 166.7,139.7 170.1,136.8 173.5,133.7 176.9,130.3 180.3,126.6 183.8,122.7 187.2,118.5 190.6,114.1 194.0,109.4 197.4,104.6 200.8,99.7 204.3,94.7 207.7,89.8 211.1,85.0 214.5,80.5 217.9,76.4 221.3,72.8 224.8,69.8 228.2,67.6 231.6,66.3 235.0,65.8 238.4,66.3 241.8,67.6 245.2,69.8 248.7,72.8 252.1,76.4 255.5,80.5 258.9,85.0 262.3,89.8 265.8,94.7 269.2,99.7 272.6,104.6 276.0,109.4 279.4,114.1 282.8,118.5 286.2,122.7 289.7,126.6 293.1,130.3 296.5,133.7 299.9,136.8 303.3,139.7 306.8,142.4 310.2,144.9 313.6,147.2 317.0,149.2 320.4,151.2 323.8,152.9 327.3,154.5 330.7,156.0 334.1,157.3 337.5,158.5 340.9,159.7 344.3,160.7 347.7,161.7 351.2,162.5 354.6,163.3 358.0,164.1 361.4,164.8 364.8,165.4 368.2,166.0 371.7,166.5 375.1,167.0 378.5,167.5 381.9,167.9 385.3,168.3 388.8,168.7 392.2,169.0 395.6,169.4 399.0,169.7 402.4,169.9 405.8,170.2 409.2,170.4 412.7,170.7 416.1,170.9 419.5,171.1 422.9,171.3 426.3,171.5 429.8,171.6 433.2,171.8 436.6,171.9 440.0,172.1" fill="none" class="s-amber" stroke-width="2" stroke-dasharray="3 3"/><line x1="20" y1="175.0" x2="450" y2="175.0" stroke="currentColor"/><text x="52.8" y="192.0" text-anchor="middle" font-size="11" class="t-mute">-4</text><text x="143.9" y="192.0" text-anchor="middle" font-size="11" class="t-mute">-2</text><text x="235.0" y="192.0" text-anchor="middle" font-size="11" class="t-mute">0</text><text x="326.1" y="192.0" text-anchor="middle" font-size="11" class="t-mute">2</text><text x="417.2" y="192.0" text-anchor="middle" font-size="11" class="t-mute">4</text><text x="34.6" y="48.4" text-anchor="start" font-size="11" class="t-blue">normal z (= t with ∞ df)</text><text x="34.6" y="60.7" text-anchor="start" font-size="11" class="t-purple">t with 5 df</text><text x="34.6" y="73.1" text-anchor="start" font-size="11" class="t-amber">t with 2 df</text><text x="378.5" y="148.7" text-anchor="middle" font-size="11" class="t-amber">heavier tails</text><text x="20" y="16" font-size="12" class="t-acc">Student t versus normal: heavier tails, larger critical values</text><text x="20" y="209" font-size="11" class="t-mute">two-tailed 5% points: t(2) = 4.303, t(5) = 2.571, t(∞) = z = 1.96</text></svg>
<div class="box def"><p class="t">Definition: degrees of freedom</p>
<p>The number of independent pieces of information left for estimating the spread. $n$ deviations $x_i-\bar x$ always add to zero, so only $n-1$ of them are free: one sample has $\nu=n-1$. Two samples lose one each: $\nu=n_1+n_2-2$.</p></div>
<div class="box formula"><p class="t">Formulas: t-tests</p>
<p>Sample variance (always the $n-1$ divisor): $s^2=\dfrac{\sum(x-\bar{x})^2}{n-1}=\dfrac{\sum x^2-(\sum x)^2/n}{n-1}$.</p>
<p><b>One sample</b>, $H_0:\mu=\mu_0$:</p>
$$t=\frac{\bar{x}-\mu_0}{s/\sqrt{n}},\qquad \nu=n-1$$
<p>If the question gives the s.d. computed with divisor $n$ (call it $\sigma_s$), use $t=\dfrac{\bar{x}-\mu_0}{\sigma_s/\sqrt{n-1}}$. It is the same number.</p>
<p><b>Two independent samples</b>, $H_0:\mu_1=\mu_2$ (equal variances):</p>
$$S^2=\frac{\sum(x-\bar{x})^2+\sum(y-\bar{y})^2}{n_1+n_2-2}=\frac{(n_1-1)s_1^2+(n_2-1)s_2^2}{n_1+n_2-2}$$
$$t=\frac{\bar{x}-\bar{y}}{S\sqrt{\dfrac{1}{n_1}+\dfrac{1}{n_2}}},\qquad \nu=n_1+n_2-2$$
</div>
<div class="box tip"><p class="t">Decision rule</p>
<p>Two-tailed: reject $H_0$ if $|t|&gt;t_{\alpha/2,\,\nu}$. Right-tailed: reject if $t&gt;t_{\alpha,\,\nu}$. Left-tailed: reject if $t&lt;-t_{\alpha,\,\nu}$. Otherwise accept $H_0$.</p></div>

<div class="box def"><p class="t">Your class-slide convention: "S.D. given directly"</p>
<p>When a question quotes a sample standard deviation $s$ without saying how it was computed, your slides treat it as the divisor-$n$ value and write</p>
$$t=\frac{\bar{x}-\mu}{s/\sqrt{n-1}}\quad(\text{one sample}),\qquad S^2=\frac{n_1s_1^2+n_2s_2^2}{n_1+n_2-2}\quad(\text{two samples}).$$
<p>When raw data or $\sum(x-\bar{x})^2$ are given, they compute $S^2=\sum(x-\bar{x})^2/(n-1)$ and use $t=(\bar{x}-\mu)/(S/\sqrt{n})$. Both are the same statistic; follow the slide form in the exam when only "S.D." is quoted.</p></div>
<div class="box"><p class="t">z or t for one mean?</p>
<div class="tw"><table>
<tr><th class="l">What is known</th><th class="l">Statistic</th><th class="l">Table</th></tr>
<tr><td class="l b">population $\sigma$ known (any $n$, normal population)</td><td class="l">$z=\dfrac{\bar{x}-\mu_0}{\sigma/\sqrt{n}}$</td><td class="l b">normal: 1.96, 2.58</td></tr>
<tr><td class="l b">$\sigma$ unknown, $n$ large ($&gt;30$)</td><td class="l">$z=\dfrac{\bar{x}-\mu_0}{s/\sqrt{n}}$</td><td class="l b">normal</td></tr>
<tr><td class="l p">$\sigma$ unknown, $n$ small</td><td class="l">$t=\dfrac{\bar{x}-\mu_0}{s/\sqrt{n}}$, $\nu=n-1$</td><td class="l p">t table (larger values)</td></tr>
</table></div>
<p>Because $t_{0.025,\nu}&gt;1.96$, a borderline result can be significant by z but not by t. The two problem-set examples below show exactly this.</p></div>

<h3>Critical values of t</h3>
<p>Columns give the upper-tail area. Two-tailed 5% uses the 0.025 column; one-tailed 5% uses the 0.05 column.</p>
<div class="tw"><table>
<tr><th>df $\nu$</th><th>$t_{0.05}$ (one-tail 5%)</th><th>$t_{0.025}$ (two-tail 5%)</th><th>$t_{0.01}$ (one-tail 1%)</th><th>$t_{0.005}$ (two-tail 1%)</th></tr>
<tr><td>1</td><td>6.314</td><td>12.706</td><td>31.821</td><td>63.657</td></tr>
<tr><td>2</td><td>2.920</td><td>4.303</td><td>6.965</td><td>9.925</td></tr>
<tr><td>3</td><td>2.353</td><td>3.182</td><td>4.541</td><td>5.841</td></tr>
<tr><td>4</td><td>2.132</td><td>2.776</td><td>3.747</td><td>4.604</td></tr>
<tr><td>5</td><td>2.015</td><td>2.571</td><td>3.365</td><td>4.032</td></tr>
<tr><td>6</td><td>1.943</td><td>2.447</td><td>3.143</td><td>3.707</td></tr>
<tr><td>7</td><td>1.895</td><td>2.365</td><td>2.998</td><td>3.499</td></tr>
<tr><td>8</td><td>1.860</td><td>2.306</td><td>2.896</td><td>3.355</td></tr>
<tr><td>9</td><td>1.833</td><td>2.262</td><td>2.821</td><td>3.250</td></tr>
<tr><td>10</td><td>1.812</td><td>2.228</td><td>2.764</td><td>3.169</td></tr>
<tr><td>11</td><td>1.796</td><td>2.201</td><td>2.718</td><td>3.106</td></tr>
<tr><td>12</td><td>1.782</td><td>2.179</td><td>2.681</td><td>3.055</td></tr>
<tr><td>13</td><td>1.771</td><td>2.160</td><td>2.650</td><td>3.012</td></tr>
<tr><td>14</td><td>1.761</td><td>2.145</td><td>2.624</td><td>2.977</td></tr>
<tr><td>15</td><td>1.753</td><td>2.131</td><td>2.602</td><td>2.947</td></tr>
<tr><td>16</td><td>1.746</td><td>2.120</td><td>2.583</td><td>2.921</td></tr>
<tr><td>17</td><td>1.740</td><td>2.110</td><td>2.567</td><td>2.898</td></tr>
<tr><td>18</td><td>1.734</td><td>2.101</td><td>2.552</td><td>2.878</td></tr>
<tr><td>19</td><td>1.729</td><td>2.093</td><td>2.539</td><td>2.861</td></tr>
<tr><td>20</td><td>1.725</td><td>2.086</td><td>2.528</td><td>2.845</td></tr>
<tr><td>21</td><td>1.721</td><td>2.080</td><td>2.518</td><td>2.831</td></tr>
<tr><td>22</td><td>1.717</td><td>2.074</td><td>2.508</td><td>2.819</td></tr>
<tr><td>23</td><td>1.714</td><td>2.069</td><td>2.500</td><td>2.807</td></tr>
<tr><td>24</td><td>1.711</td><td>2.064</td><td>2.492</td><td>2.797</td></tr>
<tr><td>25</td><td>1.708</td><td>2.060</td><td>2.485</td><td>2.787</td></tr>
<tr><td>26</td><td>1.706</td><td>2.056</td><td>2.479</td><td>2.779</td></tr>
<tr><td>27</td><td>1.703</td><td>2.052</td><td>2.473</td><td>2.771</td></tr>
<tr><td>28</td><td>1.701</td><td>2.048</td><td>2.467</td><td>2.763</td></tr>
<tr><td>29</td><td>1.699</td><td>2.045</td><td>2.462</td><td>2.756</td></tr>
<tr><td>30</td><td>1.697</td><td>2.042</td><td>2.457</td><td>2.750</td></tr>
<tr><td>40</td><td>1.684</td><td>2.021</td><td>2.423</td><td>2.704</td></tr>
<tr><td>60</td><td>1.671</td><td>2.000</td><td>2.390</td><td>2.660</td></tr>
<tr><td>120</td><td>1.658</td><td>1.980</td><td>2.358</td><td>2.617</td></tr>
<tr><td>$\infty$</td><td>1.645</td><td>1.960</td><td>2.326</td><td>2.576</td></tr>
</table></div>

<div class="box exam"><p class="t">Asked in CAT-2 F1 2026-27 Q4 (10 marks)</p>
<p>Two independent groups of 10 children, digits repeated from memory; the paper even printed the table value "$t_{0.025,18}=2.16$" (the standard value is 2.101). Solved in exam question 3 below and drawn here.</p></div>
<svg class="fig" viewBox="0 0 460 210" role="img" aria-label="t curve with 18 degrees of freedom; tails beyond plus and minus 2.101 shaded red; the statistic t = -1.85 lies inside the green acceptance region."><polygon points="330.7,170.0 330.7,154.9 332.5,155.9 334.4,156.9 336.2,157.8 338.0,158.7 339.8,159.5 341.6,160.3 343.5,161.0 345.3,161.7 347.1,162.3 348.9,162.9 350.7,163.4 352.6,163.9 354.4,164.4 356.2,164.8 358.0,165.2 359.9,165.6 361.7,165.9 363.5,166.2 365.3,166.5 367.1,166.8 369.0,167.1 370.8,167.3 372.6,167.5 374.4,167.7 376.2,167.9 378.1,168.1 379.9,168.2 381.7,168.4 383.5,168.5 385.4,168.6 387.2,168.8 389.0,168.9 390.8,169.0 392.6,169.0 394.5,169.1 396.3,169.2 398.1,169.3 399.9,169.3 401.7,169.4 403.6,169.4 405.4,169.5 407.2,169.5 409.0,169.6 410.9,169.6 412.7,169.6 414.5,169.7 416.3,169.7 418.1,169.7 420.0,169.7 421.8,169.8 423.6,169.8 425.4,169.8 427.2,169.8 429.1,169.8 430.9,169.9 432.7,169.9 434.5,169.9 436.4,169.9 438.2,169.9 440.0,169.9 440.0,170.0" class="d-red" fill-opacity="0.45"/><polygon points="30.0,170.0 30.0,169.9 31.8,169.9 33.6,169.9 35.5,169.9 37.3,169.9 39.1,169.9 40.9,169.8 42.8,169.8 44.6,169.8 46.4,169.8 48.2,169.8 50.0,169.7 51.9,169.7 53.7,169.7 55.5,169.7 57.3,169.6 59.1,169.6 61.0,169.6 62.8,169.5 64.6,169.5 66.4,169.4 68.3,169.4 70.1,169.3 71.9,169.3 73.7,169.2 75.5,169.1 77.4,169.0 79.2,169.0 81.0,168.9 82.8,168.8 84.6,168.6 86.5,168.5 88.3,168.4 90.1,168.2 91.9,168.1 93.8,167.9 95.6,167.7 97.4,167.5 99.2,167.3 101.0,167.1 102.9,166.8 104.7,166.5 106.5,166.2 108.3,165.9 110.1,165.6 112.0,165.2 113.8,164.8 115.6,164.4 117.4,163.9 119.3,163.4 121.1,162.9 122.9,162.3 124.7,161.7 126.5,161.0 128.4,160.3 130.2,159.5 132.0,158.7 133.8,157.8 135.6,156.9 137.5,155.9 139.3,154.9 139.3,170.0" class="d-red" fill-opacity="0.45"/><polygon points="139.3,170.0 139.3,154.9 142.5,152.9 145.7,150.7 148.9,148.3 152.0,145.6 155.2,142.7 158.4,139.6 161.6,136.2 164.8,132.6 168.0,128.7 171.2,124.6 174.4,120.2 177.6,115.6 180.8,110.9 184.0,106.0 187.1,101.0 190.3,95.9 193.5,90.8 196.7,85.8 199.9,80.8 203.1,75.9 206.3,71.3 209.5,67.0 212.7,62.9 215.9,59.3 219.0,56.2 222.2,53.5 225.4,51.4 228.6,49.8 231.8,48.9 235.0,48.6 238.2,48.9 241.4,49.8 244.6,51.4 247.8,53.5 251.0,56.2 254.1,59.3 257.3,62.9 260.5,67.0 263.7,71.3 266.9,75.9 270.1,80.8 273.3,85.8 276.5,90.8 279.7,95.9 282.9,101.0 286.0,106.0 289.2,110.9 292.4,115.6 295.6,120.2 298.8,124.6 302.0,128.7 305.2,132.6 308.4,136.2 311.6,139.6 314.8,142.7 318.0,145.6 321.1,148.3 324.3,150.7 327.5,152.9 330.7,154.9 330.7,170.0" class="d-green" fill-opacity="0.18"/><polyline points="30.0,169.9 33.4,169.9 36.8,169.9 40.2,169.8 43.7,169.8 47.1,169.8 50.5,169.7 53.9,169.7 57.3,169.6 60.7,169.6 64.2,169.5 67.6,169.4 71.0,169.3 74.4,169.2 77.8,169.0 81.2,168.8 84.7,168.6 88.1,168.4 91.5,168.1 94.9,167.8 98.3,167.4 101.8,167.0 105.2,166.5 108.6,165.9 112.0,165.2 115.4,164.4 118.8,163.5 122.2,162.5 125.7,161.3 129.1,160.0 132.5,158.5 135.9,156.8 139.3,154.9 142.8,152.7 146.2,150.3 149.6,147.7 153.0,144.8 156.4,141.6 159.8,138.1 163.2,134.4 166.7,130.3 170.1,126.0 173.5,121.4 176.9,116.6 180.3,111.5 183.8,106.3 187.2,101.0 190.6,95.5 194.0,90.1 197.4,84.7 200.8,79.4 204.3,74.2 207.7,69.4 211.1,64.9 214.5,60.8 217.9,57.2 221.3,54.2 224.8,51.8 228.2,50.0 231.6,48.9 235.0,48.6 238.4,48.9 241.8,50.0 245.2,51.8 248.7,54.2 252.1,57.2 255.5,60.8 258.9,64.9 262.3,69.4 265.8,74.2 269.2,79.4 272.6,84.7 276.0,90.1 279.4,95.5 282.8,101.0 286.2,106.3 289.7,111.5 293.1,116.6 296.5,121.4 299.9,126.0 303.3,130.3 306.8,134.4 310.2,138.1 313.6,141.6 317.0,144.8 320.4,147.7 323.8,150.3 327.3,152.7 330.7,154.9 334.1,156.8 337.5,158.5 340.9,160.0 344.3,161.3 347.7,162.5 351.2,163.5 354.6,164.4 358.0,165.2 361.4,165.9 364.8,166.5 368.2,167.0 371.7,167.4 375.1,167.8 378.5,168.1 381.9,168.4 385.3,168.6 388.8,168.8 392.2,169.0 395.6,169.2 399.0,169.3 402.4,169.4 405.8,169.5 409.2,169.6 412.7,169.6 416.1,169.7 419.5,169.7 422.9,169.8 426.3,169.8 429.8,169.8 433.2,169.9 436.6,169.9 440.0,169.9" fill="none" class="s-acc" stroke-width="2"/><line x1="20" y1="170.0" x2="450" y2="170.0" stroke="currentColor"/><line x1="330.7" y1="136.9" x2="330.7" y2="175.0" class="s-red" stroke-width="1.5"/><text x="330.7" y="187.0" text-anchor="middle" font-size="11" class="t-red">2.101</text><line x1="139.3" y1="136.9" x2="139.3" y2="175.0" class="s-red" stroke-width="1.5"/><text x="139.3" y="187.0" text-anchor="middle" font-size="11" class="t-red">-2.101</text><text x="235.0" y="187.0" text-anchor="middle" font-size="11" class="t-mute">0</text><line x1="150.6" y1="46.0" x2="150.6" y2="175.0" class="s-amber" stroke-width="2.5" stroke-dasharray="5 3"/><text x="150.6" y="42.0" text-anchor="middle" font-size="12" class="t-amber">t = −1.85</text><text x="20" y="16" font-size="12" class="t-acc">CAT-2 F1 Q4: t with 18 df, two-tailed 5% (critical ±2.101)</text><text x="20" y="204" font-size="11" class="t-mute">−1.85 is inside the acceptance region: accept H0 (p-value 0.080)</text></svg>
<h3>Click through a one-sample t-test (from your class slides)</h3>
<p>A machinist makes engine parts with axle diameter 0.700 inch. A random sample of 10 parts shows a mean diameter of 0.742 inch with s.d. 0.040 inch. Compute the statistic and test whether the work meets the specification at 5%.</p>
<div class="steps">
<div class="st"><b>Hypotheses.</b> $H_0:\mu=0.700$ (meets specification), $H_1:\mu\neq0.700$: two-tailed.</div>
<div class="st"><b>Which test?</b> $n=10$ is small and $\sigma$ is unknown: t-test with $\nu=n-1=9$.</div>
<div class="st"><b>S.D. given directly</b> (slide convention): $t=\dfrac{\bar x-\mu}{s/\sqrt{n-1}}=\dfrac{0.742-0.700}{0.040/\sqrt9}=\dfrac{0.042}{0.01333}$.</div>
<div class="st"><b>Value.</b> $t=3.15$.</div>
<div class="st"><b>Table.</b> $t_{0.025,9}=2.262$ (two-tailed 5%).</div>
<div class="st"><b>Conclusion.</b> $3.15&gt;2.262$: reject $H_0$. The work is not meeting the specification; the axles are too thick on average (p-value 0.012).</div>
</div>
<h2>2. Worked examples</h2>
<div class="wex"><p class="lab">Worked example 1 (one sample, raw data)</p>
<p class="q">Response times (ms) of a microservice in 10 runs: 48, 52, 50, 55, 47, 53, 51, 49, 54, 56. The design target is a mean of 50 ms. Is the mean different from 50 at 5%?</p>
<p class="sol">Solution</p>
<ol><li>$H_0:\mu=50$, $H_1:\mu\neq50$. Small sample, $\sigma$ unknown: t-test, $\nu=9$.</li>
<li>$\sum x=515$, $\bar{x}=51.5$. Deviations $x-51.5$: $-3.5,0.5,-1.5,3.5,-4.5,1.5,-0.5,-2.5,2.5,4.5$; $\sum(x-\bar{x})^2=82.5$.</li>
<li>$s^2=82.5/9=9.1667$, $s=3.0277$, $SE=3.0277/\sqrt{10}=0.9574$.</li>
<li>$t=\frac{51.5-50}{0.9574}=1.567$.</li>
<li>Table $t_{0.025,9}=2.262$. $1.567&lt;2.262$: accept $H_0$.</li></ol>
<p class="ans">Answer: $t=1.567$; the mean response time does not differ significantly from 50 ms.</p></div>

<div class="wex"><p class="lab">Worked example 2 (one sample, summary data)</p>
<p class="q">A sample of 16 sensor readings has mean 103.5 and sample s.d. ($n-1$ divisor) 6.0. Test $H_0:\mu=100$ against $H_1:\mu\neq100$ at 5% and 1%.</p>
<p class="sol">Solution</p>
<ol><li>$SE=6/\sqrt{16}=1.5$, $t=\frac{103.5-100}{1.5}=2.333$, $\nu=15$.</li>
<li>5%: $t_{0.025,15}=2.131$; $2.333&gt;2.131$, reject $H_0$.</li>
<li>1%: $t_{0.005,15}=2.947$; $2.333&lt;2.947$, accept $H_0$.</li></ol>
<p class="ans">Answer: significant at 5%, not at 1%.</p></div>

<div class="wex"><p class="lab">Worked example 3 (two independent samples)</p>
<p class="q">Accuracy (%) of model A on 8 datasets: 86, 89, 84, 91, 88, 85, 90, 87. Accuracy of model B on 10 other datasets: 82, 85, 80, 84, 83, 81, 86, 79, 84, 86. Do the mean accuracies differ at 5%? (Assume equal variances.)</p>
<p class="sol">Solution</p>
<ol><li>$H_0:\mu_A=\mu_B$, $H_1:\mu_A\neq\mu_B$, $\nu=8+10-2=16$.</li>
<li>$\sum x=700$, $\bar{x}=87.5$, $\sum(x-\bar{x})^2=42$. $\sum y=830$, $\bar{y}=83$, $\sum(y-\bar{y})^2=54$.</li>
<li>$S^2=\frac{42+54}{16}=6$, $S=2.4495$.</li>
<li>$SE=S\sqrt{\frac{1}{8}+\frac{1}{10}}=2.4495\times0.4743=1.1619$.</li>
<li>$t=\frac{87.5-83}{1.1619}=3.873$. Table $t_{0.025,16}=2.120$. $3.873&gt;2.120$: reject $H_0$.</li></ol>
<p class="ans">Answer: model A's mean accuracy is significantly higher.</p></div>

<div class="wex"><p class="lab">Worked example 4 (from your problem set: API response time, Z-test versus t-test)</p>
<p class="q">A software company claims that the average API response time of its service is 200 ms. A random sample of 25 API requests gives a sample mean of 208 ms. Historical data give a population s.d. of 20 ms, and the sample s.d. is also 20 ms. At the 5% level, test the claim using both a one-sample Z-test and a one-sample t-test.</p>
<p class="sol">Solution</p>
<ol><li>$H_0:\mu=200$ (claim true), $H_1:\mu\neq200$ (two-tailed), $\alpha=0.05$. $n=25$, $\bar{x}=208$.</li>
<li><b>Z-test</b> ($\sigma=20$ known): $SE=\sigma/\sqrt{n}=20/5=4$; $Z=\dfrac{208-200}{4}=2.00$.</li>
<li>Critical value $\pm1.96$. $|Z|=2.00&gt;1.96$: reject $H_0$ (p-value $=0.0455$).</li>
<li><b>t-test</b> ($s=20$, $\nu=24$): $SE=s/\sqrt{n}=4$; $t=\dfrac{208-200}{4}=2.00$.</li>
<li>Critical value $t_{0.025,24}=2.064$. $|t|=2.00&lt;2.064$: do not reject $H_0$ (p-value $=0.057$).</li></ol>
<p class="ans">Answer: the statistic is 2.00 in both cases, but the Z-test rejects the claim while the t-test does not. The t distribution has heavier tails, so it needs stronger evidence. If $\sigma$ really is known from long history, the Z-test is the right one; if only the sample s.d. is available, use t.</p></div>

<div class="wex"><p class="lab">Worked example 5 (from your problem set: algorithm execution time, raw data)</p>
<p class="q">A company claims that the average execution time of an algorithm is 200 ms. 16 executions give (ms): 205, 203, 205, 203, 206, 202, 205, 203, 213, 195, 205, 203, 214, 194, 205, 203. Historical benchmarking gives $\sigma=8$ ms. At 5%, perform a one-sample Z-test and a one-sample t-test (compute $\bar{x}$ and $s$ from the data for the t-test).</p>
<p class="sol">Solution</p>
<ol><li>$H_0:\mu=200$, $H_1:\mu\neq200$. $n=16$, $\sum x=3264$, $\bar{x}=3264/16=204$.</li>
<li>Deviations $x-204$: $1,-1,1,-1,2,-2,1,-1,9,-9,1,-1,10,-10,1,-1$. Squares add to $\sum(x-\bar{x})^2=10(1)+2(4)+2(81)+2(100)=380$. (Check: $\sum x^2=666236$, $666236-3264^2/16=666236-665856=380$.)</li>
<li>$s^2=380/15=25.333$, $s=5.033$ ms.</li>
<li><b>Z-test</b>: $SE=8/\sqrt{16}=2$, $Z=\dfrac{204-200}{2}=2.00&gt;1.96$: reject $H_0$ (p-value 0.0455).</li>
<li><b>t-test</b>: $SE=5.033/4=1.2583$, $t=\dfrac{4}{1.2583}=3.179$, $\nu=15$, $t_{0.025,15}=2.131$. $3.179&gt;2.131$: reject $H_0$ (p-value 0.006).</li></ol>
<p class="ans">Answer: $Z=2.00$ and $t=3.18$; both reject the claim: the mean execution time exceeds 200 ms (sample mean 204 ms). Here the t-test is stronger because this sample's spread ($s=5.03$) is smaller than the historical $\sigma=8$.</p></div>

<div class="wex"><p class="lab">Worked example 6 (from your class slides: one-tailed, "S.D. given directly")</p>
<p class="q">The mean monthly sale of an item was 133.3 units per store. After an advertising campaign, 25 stores gave mean sales of 141.5 units with s.d. 15.2 units. Was the campaign successful? Use 5%.</p>
<p class="sol">Solution</p>
<ol><li>$H_0:\mu=133.3$ (not successful), $H_1:\mu&gt;133.3$ (successful): right-tailed, $\nu=24$.</li>
<li>S.D. given directly: $t=\dfrac{\bar{x}-\mu}{s/\sqrt{n-1}}=\dfrac{141.5-133.3}{15.2/\sqrt{24}}=\dfrac{8.2}{3.103}=2.64$.</li>
<li>One-tailed 5%: $t_{0.05,24}=1.711$. $2.64&gt;1.711$: reject $H_0$.</li></ol>
<p class="ans">Answer: $t=2.64$; the campaign was successful.</p></div>

<div class="wex"><p class="lab">Worked example 7 (from your class slides: test and confidence limits)</p>
<p class="q">A random sample of 16 values from a normal population has mean 53 and sum of squares of deviations from the mean 150. Can it be regarded as taken from a population with mean 56? Obtain 95% confidence limits for the population mean.</p>
<p class="sol">Solution</p>
<ol><li>$S^2=\dfrac{\sum(x-\bar{x})^2}{n-1}=\dfrac{150}{15}=10$, $S=3.162$. $H_0:\mu=56$, $H_1:\mu\neq56$, $\nu=15$.</li>
<li>$t=\dfrac{53-56}{3.162/\sqrt{16}}=\dfrac{-3}{0.7906}=-3.79$, $|t|=3.79$.</li>
<li>$t_{0.025,15}=2.131$ (slide: 2.13). $3.79&gt;2.131$: reject $H_0$.</li>
<li>95% limits: $\bar{x}\pm t_{0.025,15}\,S/\sqrt{n}=53\pm2.131(0.7906)=53\pm1.685$.</li></ol>
<p class="ans">Answer: $|t|=3.79$, the population mean is not 56. 95% confidence limits: $(51.32,\ 54.68)$; 56 lies outside, consistent with the rejection.</p></div>

<div class="wex"><p class="lab">Worked example 8 (from your class slides: two means, s.d.s given directly)</p>
<p class="q">The average numbers of articles produced by two machines per day are 200 and 250, with standard deviations 20 and 25, on the basis of records of 25 days' production each. Can both machines be regarded as equally efficient at the 1% level?</p>
<p class="sol">Solution</p>
<ol><li>$H_0:\mu_1=\mu_2$, $H_1:\mu_1\neq\mu_2$, $\nu=25+25-2=48$.</li>
<li>$S^2=\dfrac{n_1s_1^2+n_2s_2^2}{n_1+n_2-2}=\dfrac{25(400)+25(625)}{48}=\dfrac{25625}{48}=533.85$, $S=23.105$.</li>
<li>$t=\dfrac{200-250}{23.105\sqrt{\frac{1}{25}+\frac{1}{25}}}=\dfrac{-50}{6.535}=-7.65$.</li>
<li>Two-tailed 1%: $t_{0.005,48}\approx2.68$. $7.65&gt;2.68$: reject $H_0$.</li></ol>
<p class="ans">Answer: $|t|=7.65$; the machines are not equally efficient (the second produces more).</p></div>


<div class="wex"><p class="lab">Worked example 9 (from your class slides: a claim that survives)</p>
<p class="q">The mean lifetime of a sample of 25 fluorescent bulbs is 1570 hours with s.d. 120 hours. The company claims an average life of 1600 hours. Is the claim acceptable at 5%?</p>
<p class="sol">Solution</p>
<ol><li>$H_0:\mu=1600$, $H_1:\mu\neq1600$, $\nu=24$.</li>
<li>S.D. given directly: $t=\dfrac{1570-1600}{120/\sqrt{24}}=\dfrac{-30}{24.495}=-1.22$.</li>
<li>$|t|=1.22&lt;t_{0.025,24}=2.064$ (slide: 2.06): accept $H_0$.</li></ol>
<p class="ans">Answer: $|t|=1.22$; the claim of 1600 hours is acceptable. (If you treat 120 as the $n-1$ s.d., $t=-30/24=-1.25$: same decision.)</p></div>

<div class="wex"><p class="lab">Worked example 10 (two samples, s.d.s given directly, one- versus two-tailed)</p>
<p class="q">Debugging times (minutes) for two programmers: A on 8 tasks, mean 24.5, s.d. 3.2; B on 7 tasks, mean 21.0, s.d. 2.8 (s.d.s with divisor $n$). (a) Do the mean times differ at 5%? (b) Is A slower at 5%?</p>
<p class="sol">Solution</p>
<ol><li>$S^2=\dfrac{n_1s_1^2+n_2s_2^2}{n_1+n_2-2}=\dfrac{8(10.24)+7(7.84)}{13}=\dfrac{81.92+54.88}{13}=10.523$, $S=3.244$.</li>
<li>$SE=3.244\sqrt{\frac18+\frac17}=3.244\times0.5175=1.679$; $t=\dfrac{24.5-21.0}{1.679}=2.085$, $\nu=13$.</li>
<li>(a) Two-tailed: $t_{0.025,13}=2.160$; $2.085&lt;2.160$: accept $H_0$.</li>
<li>(b) Right-tailed ($H_1:\mu_A&gt;\mu_B$): $t_{0.05,13}=1.771$; $2.085&gt;1.771$: reject $H_0$.</li></ol>
<p class="ans">Answer: not significantly different as a two-sided question, but significantly slower as a one-sided question (p-value 0.029 one-tailed).</p></div>

<div class="reveal"><button type="button" class="btn">Try it first: the API question at the 10% level</button><div hidden><p>$t=2.00$ with 24 df. Two-tailed 10% uses $t_{0.05,24}=1.711$: $2.00&gt;1.711$, so even the t-test rejects the 200 ms claim at 10% (p-value 0.057).</p></div></div>
<div class="reveal"><button type="button" class="btn">Try it first: convert a divisor-$n$ s.d.</button><div hidden><p>$n=10$, s.d. (divisor $n$) $=4$. Unbiased $s^2=\dfrac{n}{n-1}\times16=\dfrac{10}{9}\times16=17.78$, $s=4.216$. Then $s/\sqrt{n}=4.216/3.162=1.333=4/\sqrt{9}$: both routes give the same SE.</p></div></div>
<div class="box warn"><p class="t">Two table-value slips in your slides</p>
<ul>
<li>The advertising example (worked example 6) is a one-tailed question ("successful" means sales increased) but the slide compares with 2.06, the two-tailed value. The one-tailed value is $t_{0.05,24}=1.711$. The conclusion is the same here, but in a closer case it would not be.</li>
<li>The two-machine example (worked example 8) uses 2.58 for 48 df at 1%; that is the normal value. The t value is $t_{0.005,48}\approx2.68$. The decision is unchanged because $|t|=7.65$.</li>
</ul></div>

<div class="tool"><p class="tt">Hypothesis-test calculator <span>z, t, two-sample, paired</span></p>
<div class="row"><label>Test <select data-x="mode"><option value="z1">One-sample z</option><option value="t1" selected>One-sample t</option><option value="z2">Two-sample z (large samples)</option><option value="t2">Two-sample t (pooled)</option><option value="pt">Paired t</option></select></label>
<label>$H_1$ <select data-x="tail"><option value="2">two-tailed (not equal)</option><option value="r">right-tailed (greater)</option><option value="l">left-tailed (less)</option></select></label>
<label>alpha <select data-x="al"><option>0.05</option><option>0.01</option><option>0.10</option></select></label></div>
<div class="row"><label>Sample 1 data <input data-x="d1" size="44" value="48 52 50 55 47 53 51 49 54 56"></label></div>
<div class="row"><label>Sample 2 data <input data-x="d2" size="44" placeholder="for two-sample or paired tests"></label></div>
<p>Or leave a data box empty and fill its summary instead (s with $n-1$ divisor, or $\sigma$ for z):</p>
<div class="row">mean 1 <input data-x="m1" size="6"> s 1 <input data-x="s1" size="6"> n 1 <input data-x="n1" size="4"></div>
<div class="row">mean 2 <input data-x="m2" size="6"> s 2 <input data-x="s2" size="6"> n 2 <input data-x="n2" size="4"></div>
<div class="row">Hypothesised mean $\mu_0$ (or difference) <input data-x="mu" size="6" value="50"> <button class="btn" data-x="go">Run test</button></div>
<div class="out" data-x="out"></div></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Using $n$ instead of $n-1$ as the divisor for $s^2$, then also dividing by $\sqrt{n}$. Use $s$ (divisor $n-1$) with $\sqrt{n}$, or $\sigma_s$ (divisor $n$) with $\sqrt{n-1}$; never mix.</li>
<li>Wrong df: one sample $n-1$; two samples $n_1+n_2-2$.</li>
<li>Reading the 0.05 column for a two-tailed 5% test. Two-tailed 5% uses $t_{0.025}$.</li>
<li>Applying the pooled t-test when the variances are clearly unequal. Run the F-test first if asked.</li>
<li>Using the two-sample test on paired data (same datasets measured twice). Use the paired t-test (next lesson).</li>
<li>Using the z table (1.96) for 18 df. With small samples always read the t table.</li>
</ul></div>
<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">One-sample $t$</div><div class="bk">$t=\dfrac{\bar x-\mu_0}{s/\sqrt n}$, $\nu=n-1$</div></div>
<div class="flip"><div class="fr">Pooled variance</div><div class="bk">$S^2=\dfrac{\sum(x-\bar x)^2+\sum(y-\bar y)^2}{n_1+n_2-2}$</div></div>
<div class="flip"><div class="fr">Two-sample $t$</div><div class="bk">$t=\dfrac{\bar x-\bar y}{S\sqrt{1/n_1+1/n_2}}$, $\nu=n_1+n_2-2$</div></div>
<div class="flip"><div class="fr">S.D. given directly (slides)</div><div class="bk">one sample: $s/\sqrt{n-1}$; two samples: $S^2=\dfrac{n_1s_1^2+n_2s_2^2}{n_1+n_2-2}$</div></div>
<div class="flip"><div class="fr">$t_{0.025}$ for 9, 18, 24 df</div><div class="bk">2.262, 2.101, 2.064</div></div>
<div class="flip"><div class="fr">t versus z</div><div class="bk">t has heavier tails; $t\to z$ as $\nu\to\infty$</div></div>
<div class="flip"><div class="fr">Assumptions</div><div class="bk">normal populations, independent samples, equal variances (two-sample)</div></div>
<div class="flip"><div class="fr">Before pooling</div><div class="bk">check equal variances with the F-test (lesson m3-6)</div></div>
</div>
`,
  quiz: [
    {q: 'A one-sample t-test with $n=12$ has degrees of freedom', o: ['12', '11', '10', '13'], a: 1, w: '$\\nu=n-1=11$.'},
    {q: 'Two independent samples of sizes 9 and 7. The df of the pooled t-test is', o: ['16', '15', '14', '63'], a: 2, w: '$n_1+n_2-2=14$.'},
    {q: 'For a two-tailed test at 5% with 10 df, the table value is', o: ['1.812', '2.228', '2.764', '3.169'], a: 1, w: 'Two-tailed 5% uses $t_{0.025,10}=2.228$.'},
    {q: 'As the degrees of freedom increase, the t distribution', o: ['becomes skewed', 'approaches the standard normal', 'approaches chi-square', 'has heavier tails'], a: 1, w: 'For large df, $t\\to Z$; the last row of the table equals the z values.'},
    {q: String.raw`$n=9$, $\bar{x}=23$, $s=3$ ($n-1$ divisor), $H_0:\mu=20$. Then $t$ equals`, o: ['1', '3', '9', '2.83'], a: 1, w: String.raw`$t=(23-20)/(3/\sqrt9)=3/1=3$.`},
    {q: String.raw`$n=25$, $\bar{x}=208$, $\mu_0=200$, $\sigma=s=20$ (two-tailed, 5%). Which statement is true?`, o: ['Both z and t reject $H_0$', 'z rejects, t does not', 't rejects, z does not', 'Neither rejects'], a: 1, w: String.raw`Both statistics equal 2.00, but $z_{0.025}=1.96$ while $t_{0.025,24}=2.064$. This is the API example of your problem set.`},
    {q: 'Your slides give "S.D. = 15.2" for $n=25$ without saying the divisor. The t statistic they use is', o: [String.raw`$(\bar{x}-\mu)/(15.2/\sqrt{25})$`, String.raw`$(\bar{x}-\mu)/(15.2/\sqrt{24})$`, String.raw`$(\bar{x}-\mu)/15.2$`, String.raw`$(\bar{x}-\mu)/(15.2/24)$`], a: 1, w: 'An s.d. "given directly" is treated as the divisor-$n$ value, so the slides divide by $\\sqrt{n-1}$.'},
    {q: 'The pooled two-sample t-test assumes', o: ['equal sample sizes', 'equal population variances', 'paired observations', 'large samples'], a: 1, w: 'It pools the two variances into one estimate $S^2$, which is valid only if the population variances are equal.'},
    {q: String.raw`$n=10$, $\bar x=12$, $\sum(x-\bar x)^2=90$, $H_0:\mu=10$. The value of $t$ is`, o: ['0.67', '2.0', '2.11', '6.32'], a: 1, w: String.raw`$s^2=90/9=10$, $s=3.162$, $SE=3.162/\sqrt{10}=1$, so $t=2/1=2$.`},
    {q: 'In the CAT-2 F1 memory-digits question, $t=-1.85$ with 18 df. The decision at 5% (two-tailed) is', o: ['reject, because $|t|>1.734$', 'accept, because $1.85<2.101$', 'reject, because $t$ is negative', 'accept only at 1%'], a: 1, w: 'Two-tailed 5% with 18 df uses 2.101 (paper: 2.16); 1.734 is the one-tailed value.'},
    {q: 'The two-tailed 1% critical value of t for 48 df is about', o: ['2.58', '2.68', '2.01', '2.41'], a: 1, w: '$t_{0.005,48}\\approx2.68$; 2.58 is the normal value, which your slides used by mistake.'},
    {q: 'The slide machinist example ($n=10$, $\\bar x=0.742$, $\\mu=0.700$, S.D. 0.040 given directly) has $t=$', o: ['1.05', '3.15', '3.32', '9.45'], a: 1, w: String.raw`$t=0.042/(0.040/\sqrt9)=0.042/0.01333=3.15$.`},
    {q: 'Which change makes a t critical value closer to the z value?', o: ['smaller $n$', 'larger $n$', 'smaller $\\alpha$', 'a two-tailed test'], a: 1, w: 'More data means more df, and the t distribution approaches the normal.'},
    {q: 'Spot the error: two samples of sizes 8 and 7 are compared with a pooled t-test using 15 df.', o: ['Nothing is wrong', 'df should be $8+7-2=13$', 'df should be 7', 'df should be 56'], a: 1, w: 'Each sample loses one degree of freedom for its own mean: $\\nu=n_1+n_2-2=13$.'}
  ],
  exam: [
    {q: 'The latencies (ms) of 10 API calls are 63, 63, 66, 67, 68, 69, 70, 70, 71, 71. Test at 5% whether the mean latency of the API can be taken as 66 ms.', m: 8, ans: String.raw`<ol>
<li>$H_0:\mu=66$, $H_1:\mu\neq66$. Small sample, $\sigma$ unknown: t-test, $\nu=9$.</li>
<li>$\sum x=678$, $\bar{x}=67.8$.</li>
<li>Deviations from 67.8: $-4.8,-4.8,-1.8,-0.8,0.2,1.2,2.2,2.2,3.2,3.2$. Squares sum: $\sum(x-\bar{x})^2=81.6$.</li>
<li>$s^2=81.6/9=9.0667$, $s=3.0111$, $SE=3.0111/\sqrt{10}=0.9522$.</li>
<li>$t=\frac{67.8-66}{0.9522}=1.890$.</li>
<li>$t_{0.025,9}=2.262$. $1.890&lt;2.262$: accept $H_0$. The mean latency may be taken as 66 ms.</li></ol>`},
    {q: 'Page-load times (in tenths of a second) for two versions of a web page, measured on independent groups of users: Version A: 20, 16, 26, 27, 23, 22, 18, 24, 25, 19. Version B: 27, 33, 42, 35, 32, 34, 38, 28, 41, 43, 30, 37. Test whether the mean load times differ at 5%.', m: 10, ans: String.raw`<ol>
<li>$H_0:\mu_A=\mu_B$, $H_1:\mu_A\neq\mu_B$. Independent small samples: pooled t-test, $\nu=10+12-2=20$.</li>
<li>A: $\sum x=220$, $\bar{x}=22$, $\sum(x-\bar{x})^2=4+36+16+25+1+0+16+4+9+9=120$.</li>
<li>B: $\sum y=420$, $\bar{y}=35$, $\sum(y-\bar{y})^2=64+4+49+0+9+1+9+49+36+64+25+4=314$.</li>
<li>$S^2=\frac{120+314}{20}=21.7$, $S=4.6583$.</li>
<li>$SE=4.6583\sqrt{\frac{1}{10}+\frac{1}{12}}=4.6583\times0.42817=1.9945$.</li>
<li>$t=\frac{22-35}{1.9945}=-6.518$, $|t|=6.518$.</li>
<li>$t_{0.025,20}=2.086$. $6.518&gt;2.086$: reject $H_0$. Version A loads significantly faster.</li></ol>`},
    {q: 'Two independent groups of 10 children were tested to find how many digits they could repeat from memory after hearing them. Group A: 8, 6, 5, 7, 6, 8, 7, 4, 5, 6. Group B: 10, 6, 7, 8, 6, 9, 7, 6, 7, 7. Is the difference between the mean scores of the two groups significant? Given $t_{0.025,18}=2.16$. (Asked in CAT-2 F1 2026-27, Q4, 10 marks.)', m: 10, ans: String.raw`<ol>
<li>$H_0:\mu_A=\mu_B$, $H_1:\mu_A\neq\mu_B$ (two-tailed, 5%). Independent small samples: pooled t-test, $\nu=10+10-2=18$.</li>
<li>Group A: $\sum x=62$, $\bar{x}=6.2$; deviations $1.8,-0.2,-1.2,0.8,-0.2,1.8,0.8,-2.2,-1.2,-0.2$; $\sum(x-\bar{x})^2=15.6$ (check: $\sum x^2=400$, $400-62^2/10=15.6$).</li>
<li>Group B: $\sum y=73$, $\bar{y}=7.3$; $\sum y^2=549$, $\sum(y-\bar{y})^2=549-73^2/10=16.1$.</li>
<li>$S^2=\frac{15.6+16.1}{18}=\frac{31.7}{18}=1.7611$, $S=1.3271$.</li>
<li>$SE=S\sqrt{\frac{1}{10}+\frac{1}{10}}=1.3271\times0.4472=0.5935$.</li>
<li>$t=\frac{6.2-7.3}{0.5935}=-1.853$, $|t|=1.85$.</li>
<li>Table value: the paper gives 2.16; the standard table value is $t_{0.025,18}=2.101$. In either case $1.85$ is smaller: accept $H_0$.</li>
<li>Conclusion: the difference between the mean scores of the two groups is not significant at 5%.</li></ol>`},
    {q: 'A random sample of 10 boys had the following IQs: 70, 120, 110, 101, 88, 83, 95, 98, 107, 100. Do these data support the assumption of a population mean IQ of 100? Find a reasonable range in which most of the mean IQ values of samples of 10 boys lie. (From your class slides.)', m: 10, ans: String.raw`<ol>
<li>$\sum x=972$, $\bar{x}=97.2$. Deviations from 97.2: $-27.2, 22.8, 12.8, 3.8, -9.2, -14.2, -2.2, 0.8, 9.8, 2.8$; $\sum(x-\bar{x})^2=1833.6$.</li>
<li>$S^2=1833.6/9=203.73$, $S=14.27$.</li>
<li>$H_0:\mu=100$, $H_1:\mu\neq100$, $\nu=9$.</li>
<li>$t=\frac{97.2-100}{14.27/\sqrt{10}}=\frac{-2.8}{4.514}=-0.62$, $|t|=0.62$.</li>
<li>$t_{0.025,9}=2.262$. $0.62&lt;2.262$: accept $H_0$. The data support a mean IQ of 100.</li>
<li>95% limits: $97.2\pm2.262(4.514)=97.2\pm10.21$, i.e. about $(87.0,\ 107.4)$.</li></ol>`},
    {q: 'The means of two random samples of sizes 9 and 7 are 196.42 and 198.82. The sums of squares of deviations from the means are 26.94 and 18.73. Can the samples be considered drawn from the same normal population? Use 5%. (From your class slides.)', m: 8, ans: String.raw`<ol>
<li>$H_0:\mu_1=\mu_2$, $H_1:\mu_1\neq\mu_2$, $\nu=9+7-2=14$.</li>
<li>$S^2=\frac{26.94+18.73}{14}=\frac{45.67}{14}=3.262$, $S=1.806$.</li>
<li>$SE=1.806\sqrt{\frac19+\frac17}=1.806\times0.5040=0.9102$.</li>
<li>$t=\frac{196.42-198.82}{0.9102}=-2.64$, $|t|=2.64$.</li>
<li>$t_{0.025,14}=2.145$ (slide: 2.14). $2.64&gt;2.145$: reject $H_0$; the samples are not from the same normal population (their means differ).</li></ol>`},
    {q: 'A vendor claims that the mean boot time of a device is at most 30 s. Nine boots give a mean of 31.8 s with s.d. 2.4 s (divisor $n-1$). Test the claim at 5%.', m: 6, ans: String.raw`<ol>
<li>$H_0:\mu=30$, $H_1:\mu&gt;30$ (right-tailed: we suspect it is more).</li>
<li>$SE=2.4/\sqrt{9}=0.8$, $t=\frac{31.8-30}{0.8}=2.25$, $\nu=8$.</li>
<li>One-tailed 5%: $t_{0.05,8}=1.860$. $2.25&gt;1.860$: reject $H_0$.</li>
<li>The claim is not justified: the mean boot time exceeds 30 s.</li></ol>`},
    {q: 'The mean lifetime of a sample of 25 fluorescent light bulbs produced by a company is computed to be 1570 hours with a standard deviation of 120 hours. The company claims that the average life of the bulbs is 1600 hours. Using the 5% level of significance, is the claim acceptable? (From your class slides.)', m: 6, ans: String.raw`<ol>
<li>$H_0:\mu=1600$, $H_1:\mu\neq1600$. Small sample, $\sigma$ unknown: t-test, $\nu=24$.</li>
<li>S.D. given directly: $t=\dfrac{\bar x-\mu}{s/\sqrt{n-1}}=\dfrac{1570-1600}{120/\sqrt{24}}=\dfrac{-30}{24.49}=-1.22$.</li>
<li>$t_{0.025,24}=2.064$. $|t|=1.22&lt;2.064$: accept $H_0$.</li>
<li>The company's claim of a 1600-hour average life is acceptable.</li></ol>`},
    {q: 'Debugging times (minutes): programmer A on 8 tasks has mean 24.5 and s.d. 3.2; programmer B on 7 tasks has mean 21.0 and s.d. 2.8 (both s.d.s computed with divisor $n$). Assuming equal population variances, test at 5% (a) whether the mean times differ, (b) whether A is slower. Explain why the conclusions differ.', m: 10, ans: String.raw`<ol>
<li>Pooled variance: $S^2=\dfrac{8(3.2)^2+7(2.8)^2}{8+7-2}=\dfrac{136.8}{13}=10.523$, $S=3.244$. [2 marks]</li>
<li>$SE=S\sqrt{\frac18+\frac17}=1.679$; $t=\dfrac{24.5-21.0}{1.679}=2.085$, $\nu=13$. [3 marks]</li>
<li>(a) $H_1:\mu_A\neq\mu_B$: $t_{0.025,13}=2.160$; $2.085&lt;2.160$, accept $H_0$. [2 marks]</li>
<li>(b) $H_1:\mu_A&gt;\mu_B$: $t_{0.05,13}=1.771$; $2.085&gt;1.771$, reject $H_0$: A is slower. [2 marks]</li>
<li>A one-tailed test puts all 5% in one tail, so its critical value is smaller. The tail must be chosen from the question, before the data are seen. [1 mark]</li></ol>`}
  ],
  init: function (root) {
    var S=(function(){function lg(x){var c=[76.18009172947146,-86.50532032941677,24.01409824083091,-1.231739572450155,0.001208650973866179,-0.000005395239384953],y=x,t=x+5.5,s=1.000000000190015,j;t-=(x+0.5)*Math.log(t);for(j=0;j<6;j++){y+=1;s+=c[j]/y;}return -t+Math.log(2.5066282746310005*s/x);}function cf(a,b,x){var c=1,d=1-(a+b)*x/(a+1),h,m,m2,aa,de,T=1e-300;if(Math.abs(d)<T)d=T;d=1/d;h=d;for(m=1;m<=300;m++){m2=2*m;aa=m*(b-m)*x/((a-1+m2)*(a+m2));d=1+aa*d;if(Math.abs(d)<T)d=T;c=1+aa/c;if(Math.abs(c)<T)c=T;d=1/d;h*=d*c;aa=-(a+m)*(a+b+m)*x/((a+m2)*(a+1+m2));d=1+aa*d;if(Math.abs(d)<T)d=T;c=1+aa/c;if(Math.abs(c)<T)c=T;d=1/d;de=d*c;h*=de;if(Math.abs(de-1)<1e-13)break;}return h;}function ib(a,b,x){if(x<=0)return 0;if(x>=1)return 1;var bt=Math.exp(lg(a+b)-lg(a)-lg(b)+a*Math.log(x)+b*Math.log(1-x));return x<(a+1)/(a+b+2)?bt*cf(a,b,x)/a:1-bt*cf(b,a,1-x)/b;}function gp(a,x){if(x<=0)return 0;var i,s,d,ap,b,c,h,an,de;if(x<a+1){ap=a;s=1/a;d=s;for(i=0;i<500;i++){ap+=1;d*=x/ap;s+=d;if(Math.abs(d)<Math.abs(s)*1e-14)break;}return s*Math.exp(-x+a*Math.log(x)-lg(a));}b=x+1-a;c=1e300;d=1/b;h=d;for(i=1;i<500;i++){an=-i*(i-a);b+=2;d=an*d+b;if(Math.abs(d)<1e-300)d=1e-300;c=b+an/c;if(Math.abs(c)<1e-300)c=1e-300;d=1/d;de=d*c;h*=de;if(Math.abs(de-1)<1e-14)break;}return 1-Math.exp(-x+a*Math.log(x)-lg(a))*h;}function nc(z){var x=Math.abs(z)/Math.SQRT2,t=1/(1+0.5*x),r=t*Math.exp(-x*x-1.26551223+t*(1.00002368+t*(0.37409196+t*(0.09678418+t*(-0.18628806+t*(0.27886807+t*(-1.13520398+t*(1.48851587+t*(-0.82215223+t*0.17087277)))))))));return z>=0?1-r/2:r/2;}function tc(t,v){var p=0.5*ib(v/2,0.5,v/(v+t*t));return t>0?1-p:p;}function fc(f,a,b){return f<=0?0:ib(a/2,b/2,a*f/(a*f+b));}function cc(x,v){return gp(v/2,x/2);}function inv(F,p,lo,hi){for(var i=0;i<200;i++){var m=(lo+hi)/2;if(F(m)<p)lo=m;else hi=m;}return (lo+hi)/2;}return {nc:nc,tc:tc,fc:fc,cc:cc,inv:inv};})();
    function q(k) { return root.querySelector('[data-x="' + k + '"]'); }
    function nums(s) { return s.split(/[\s,;]+/).filter(function (t) { return t !== ''; }).map(Number); }
    function summ(d, mk, sk, nk) {
      if (d.length) {
        var n = d.length, m = 0, ss = 0, i;
        for (i = 0; i < n; i++) m += d[i];
        m /= n;
        for (i = 0; i < n; i++) ss += (d[i] - m) * (d[i] - m);
        return {m: m, s: Math.sqrt(ss / (n - 1)), n: n};
      }
      return {m: parseFloat(q(mk).value), s: parseFloat(q(sk).value), n: parseFloat(q(nk).value)};
    }
    function f(x, k) { return Number(x).toFixed(k === undefined ? 4 : k); }
    function run() {
      var mode = q('mode').value, tail = q('tail').value, al = parseFloat(q('al').value);
      var mu = parseFloat(q('mu').value) || 0, o = q('out');
      var d1 = nums(q('d1').value), d2 = nums(q('d2').value), a, b, stat, se, df = 0, est, L = [];
      if (d1.some(isNaN) || d2.some(isNaN)) { o.textContent = 'Data must be numbers separated by spaces or commas.'; return; }
      if (mode === 'pt') {
        if (d1.length < 2 || d1.length !== d2.length) { o.textContent = 'Paired t needs two data lists of the same length (at least 2 pairs).'; return; }
        var d = d1.map(function (v, i) { return v - d2[i]; });
        a = summ(d); se = a.s / Math.sqrt(a.n); df = a.n - 1; est = a.m;
        L.push('d = x - y: ' + d.map(function (v) { return +v.toFixed(4); }).join(', '));
        L.push('mean d = ' + f(a.m) + ', s_d = ' + f(a.s) + ', n = ' + a.n);
      } else if (mode === 'z1' || mode === 't1') {
        a = summ(d1, 'm1', 's1', 'n1'); se = a.s / Math.sqrt(a.n); df = mode === 't1' ? a.n - 1 : 0; est = a.m;
        L.push('mean = ' + f(a.m) + ', s = ' + f(a.s) + ', n = ' + a.n);
      } else {
        a = summ(d1, 'm1', 's1', 'n1'); b = summ(d2, 'm2', 's2', 'n2'); est = a.m - b.m;
        L.push('sample 1: mean ' + f(a.m) + ', s ' + f(a.s) + ', n ' + a.n + ';  sample 2: mean ' + f(b.m) + ', s ' + f(b.s) + ', n ' + b.n);
        if (mode === 'z2') { se = Math.sqrt(a.s * a.s / a.n + b.s * b.s / b.n); }
        else {
          df = a.n + b.n - 2;
          var sp = ((a.n - 1) * a.s * a.s + (b.n - 1) * b.s * b.s) / df;
          se = Math.sqrt(sp * (1 / a.n + 1 / b.n));
          L.push('pooled S^2 = ' + f(sp));
        }
      }
      stat = (est - mu) / se;
      if (!(se > 0) || !isFinite(stat) || (df !== 0 && !(df >= 1))) { o.textContent = 'Check the inputs: each sample needs n of at least 2 and a positive s.'; return; }
      var cdf = df ? function (x) { return S.tc(x, df); } : S.nc;
      var crit = S.inv(cdf, tail === '2' ? 1 - al / 2 : 1 - al, -1e4, 1e4);
      var pv = tail === '2' ? 2 * (1 - cdf(Math.abs(stat))) : (tail === 'r' ? 1 - cdf(stat) : cdf(stat));
      var rej = tail === '2' ? Math.abs(stat) > crit : (tail === 'r' ? stat > crit : stat < -crit);
      var nm = df ? 't' : 'z';
      L.push('standard error = ' + f(se));
      L.push('<b>' + nm + ' = ' + f(stat, 3) + '</b>' + (df ? ' with ' + df + ' df' : ''));
      L.push('critical value = ' + (tail === '2' ? '&plusmn;' : (tail === 'r' ? '+' : '-')) + f(crit, 3) + ' (alpha = ' + al + (tail === '2' ? ', two-tailed)' : ', one-tailed)'));
      L.push('p-value = ' + f(pv, 4));
      L.push('<b>Decision:</b> ' + (rej ? 'the statistic falls in the critical region, so reject H0 at the ' + Math.round(al * 100) + '% level.' : 'the statistic is not in the critical region, so H0 is not rejected (accepted) at the ' + Math.round(al * 100) + '% level.'));
      var c2 = S.inv(cdf, 1 - al / 2, -1e4, 1e4);
      L.push(Math.round((1 - al) * 100) + '% confidence interval for ' + (mode === 'pt' ? 'the mean difference' : (mode === 'z1' || mode === 't1' ? 'the mean' : 'mu1 - mu2')) + ': (' + f(est - c2 * se, 3) + ', ' + f(est + c2 * se, 3) + ')');
      o.innerHTML = L.join('<br>');
    }
    q('go').addEventListener('click', run);
    run();
  }
});

COURSE.lessons.push({
  id: 'm3-5',
  mod: 3,
  title: 'Paired-sample t-test',
  min: 30,
  hy: true,
  html: String.raw`
<p class="lead">When the two sets of numbers come in natural pairs (same endpoint before and after a change, two classifiers on the same datasets, two sensors on the same specimen), we test the mean of the differences. Pairing removes the variation between units and makes the test far more sensitive.</p>

<h2>1. The idea</h2>
<div class="box def"><p class="t">Definition: paired (dependent) samples</p><p>Two sets of observations are <b>paired</b> when each value in one set is naturally matched with exactly one value in the other: the same unit measured twice, or two units deliberately matched. The pairs are independent of each other, but the two values inside a pair are not.</p></div>
<p>For each pair compute $d=x-y$. If the change has no effect, the population mean difference $\mu_d$ is 0. The paired test is therefore a one-sample t-test on the $d$ values.</p>
<div class="box formula"><p class="t">Formulas: paired t</p>
$$\bar{d}=\frac{\sum d}{n},\qquad s_d^2=\frac{\sum(d-\bar{d})^2}{n-1}=\frac{\sum d^2-(\sum d)^2/n}{n-1}$$
$$t=\frac{\bar{d}-\delta_0}{s_d/\sqrt{n}},\qquad \nu=n-1\quad(n=\text{number of pairs},\ \delta_0\text{ usually }0)$$
<p><b>Decision:</b> two-tailed, reject $H_0:\mu_d=0$ if $|t|&gt;t_{\alpha/2,\,n-1}$; one-tailed, compare with $t_{\alpha,\,n-1}$ in the direction of $H_1$.</p></div>
<div class="tw"><table>
<tr><th class="l">Use paired t when</th><th class="l">Use two-sample t when</th></tr>
<tr><td class="l">the same unit is measured twice (before/after)</td><td class="l">the two groups are different units</td></tr>
<tr><td class="l">two methods run on the same datasets or inputs</td><td class="l">each method gets its own random inputs</td></tr>
<tr><td class="l">$n_1=n_2$ necessarily, and order matters</td><td class="l">$n_1$ and $n_2$ can differ</td></tr>
<tr><td class="l g">df $=n-1$</td><td class="l b">df $=n_1+n_2-2$</td></tr>
<tr><td class="l g">SE $=s_d/\sqrt n$ (small: unit-to-unit spread cancels)</td><td class="l b">SE $=S\sqrt{1/n_1+1/n_2}$ (includes the spread between units)</td></tr>
</table></div>


<div class="box exam"><p class="t">Asked in CAT-2 F2 2026-27 Q4 (10 marks)</p>
<p>Processing time of a program before and after an optimisation for 10 test runs; "test whether the optimisation has significantly reduced the mean processing time". The official key gives $\bar d=3.2$, $s_d=0.7888$, $t=12.83$, $t_{0.05,9}=1.833$. Click through it below.</p></div>
<svg class="fig" viewBox="0 0 460 240" role="img" aria-label="Slope chart: ten lines from Before (red dots, 47 to 55 ms) to After (blue dots, 45 to 51 ms); every line slopes downward by 2 to 4 ms."><text x="10" y="16" font-size="12" class="t-acc">CAT-2 F2 Q4: every one of the 10 runs got faster</text><line x1="120" y1="190.0" x2="340" y2="190.0" class="s-gray" stroke-width="0.5" stroke-dasharray="2 3"/><text x="112" y="193.0" text-anchor="end" font-size="10" class="t-mute">44</text><line x1="120" y1="165.0" x2="340" y2="165.0" class="s-gray" stroke-width="0.5" stroke-dasharray="2 3"/><text x="112" y="168.0" text-anchor="end" font-size="10" class="t-mute">46</text><line x1="120" y1="140.0" x2="340" y2="140.0" class="s-gray" stroke-width="0.5" stroke-dasharray="2 3"/><text x="112" y="143.0" text-anchor="end" font-size="10" class="t-mute">48</text><line x1="120" y1="115.0" x2="340" y2="115.0" class="s-gray" stroke-width="0.5" stroke-dasharray="2 3"/><text x="112" y="118.0" text-anchor="end" font-size="10" class="t-mute">50</text><line x1="120" y1="90.0" x2="340" y2="90.0" class="s-gray" stroke-width="0.5" stroke-dasharray="2 3"/><text x="112" y="93.0" text-anchor="end" font-size="10" class="t-mute">52</text><line x1="120" y1="65.0" x2="340" y2="65.0" class="s-gray" stroke-width="0.5" stroke-dasharray="2 3"/><text x="112" y="68.0" text-anchor="end" font-size="10" class="t-mute">54</text><line x1="120" y1="40.0" x2="340" y2="40.0" class="s-gray" stroke-width="0.5" stroke-dasharray="2 3"/><text x="112" y="43.0" text-anchor="end" font-size="10" class="t-mute">56</text><line x1="150" y1="90.0" x2="310" y2="140.0" class="s-green" stroke-width="1.6"/><line x1="150" y1="140.0" x2="310" y2="165.0" class="s-green" stroke-width="1.6"/><line x1="150" y1="52.5" x2="310" y2="102.5" class="s-green" stroke-width="1.6"/><line x1="150" y1="115.0" x2="310" y2="152.5" class="s-green" stroke-width="1.6"/><line x1="150" y1="152.5" x2="310" y2="177.5" class="s-green" stroke-width="1.6"/><line x1="150" y1="77.5" x2="310" y2="127.5" class="s-green" stroke-width="1.6"/><line x1="150" y1="102.5" x2="310" y2="140.0" class="s-green" stroke-width="1.6"/><line x1="150" y1="127.5" x2="310" y2="165.0" class="s-green" stroke-width="1.6"/><line x1="150" y1="65.0" x2="310" y2="115.0" class="s-green" stroke-width="1.6"/><line x1="150" y1="115.0" x2="310" y2="152.5" class="s-green" stroke-width="1.6"/><circle cx="150" cy="90.0" r="4" class="d-red"/><circle cx="310" cy="140.0" r="4" class="d-blue"/><circle cx="150" cy="140.0" r="4" class="d-red"/><circle cx="310" cy="165.0" r="4" class="d-blue"/><circle cx="150" cy="52.5" r="4" class="d-red"/><circle cx="310" cy="102.5" r="4" class="d-blue"/><circle cx="150" cy="115.0" r="4" class="d-red"/><circle cx="310" cy="152.5" r="4" class="d-blue"/><circle cx="150" cy="152.5" r="4" class="d-red"/><circle cx="310" cy="177.5" r="4" class="d-blue"/><circle cx="150" cy="77.5" r="4" class="d-red"/><circle cx="310" cy="127.5" r="4" class="d-blue"/><circle cx="150" cy="102.5" r="4" class="d-red"/><circle cx="310" cy="140.0" r="4" class="d-blue"/><circle cx="150" cy="127.5" r="4" class="d-red"/><circle cx="310" cy="165.0" r="4" class="d-blue"/><circle cx="150" cy="65.0" r="4" class="d-red"/><circle cx="310" cy="115.0" r="4" class="d-blue"/><circle cx="150" cy="115.0" r="4" class="d-red"/><circle cx="310" cy="152.5" r="4" class="d-blue"/><text x="150" y="212" text-anchor="middle" font-size="12" class="t-red">Before</text><text x="310" y="212" text-anchor="middle" font-size="12" class="t-blue">After</text><text x="350" y="70" font-size="11" class="t-green">one line per run;</text><text x="350" y="86" font-size="11" class="t-green">all slope down</text><text x="350" y="102" font-size="11" class="t-green">by 2 to 4 ms</text><text x="10" y="232" font-size="11" class="t-mute">time in ms; the runs differ a lot from each other, but the drop is steady</text></svg>
<div class="steps">
<div class="st"><b>Recognise pairing.</b> The same 10 test runs are timed twice, so the samples are paired. Define $d=\text{Before}-\text{After}$.</div>
<div class="st"><b>Differences.</b> $52-48=4$, $48-46=2$, $55-51=4$, $50-47=3$, $47-45=2$, $53-49=4$, $51-48=3$, $49-46=3$, $54-50=4$, $50-47=3$.</div>
<div class="st"><b>Hypotheses</b> [2 marks]. Reduced time means Before $&gt;$ After, i.e. $d&gt;0$: $H_0:\mu_d=0$, $H_1:\mu_d&gt;0$ (right-tailed).</div>
<div class="st"><b>Mean and s.d.</b> [2 marks]. $\sum d=32$, $\bar d=3.2$; $\sum d^2=108$; $\sum(d-\bar d)^2=108-\frac{32^2}{10}=5.6$; $s_d=\sqrt{5.6/9}=0.7888$.</div>
<div class="st"><b>Statistic</b> [3 marks]. $SE=0.7888/\sqrt{10}=0.2494$; $t=3.2/0.2494=12.83$.</div>
<div class="st"><b>Table and decision</b> [1 mark]. $\nu=9$, one-tailed 5%: $t_{0.05,9}=1.833$. $12.83&gt;1.833$: reject $H_0$.</div>
<div class="st"><b>Conclusion</b> [2 marks]. The optimisation has significantly reduced the mean processing time, by about 3.2 ms per run.</div>
</div>
<svg class="fig" viewBox="0 0 460 210" role="img" aria-label="t curve with 9 degrees of freedom; right tail beyond 1.833 shaded red; the statistic 12.83 is far off the right end of the scale."><polygon points="318.5,170.0 318.5,145.1 320.5,146.7 322.6,148.2 324.6,149.7 326.6,151.0 328.6,152.3 330.7,153.5 332.7,154.6 334.7,155.6 336.7,156.6 338.8,157.5 340.8,158.4 342.8,159.2 344.8,159.9 346.9,160.6 348.9,161.3 350.9,161.9 352.9,162.5 355.0,163.0 357.0,163.5 359.0,164.0 361.0,164.4 363.1,164.8 365.1,165.2 367.1,165.5 369.1,165.8 371.2,166.1 373.2,166.4 375.2,166.7 377.2,166.9 379.3,167.1 381.3,167.3 383.3,167.5 385.3,167.7 387.4,167.9 389.4,168.0 391.4,168.2 393.4,168.3 395.5,168.4 397.5,168.5 399.5,168.6 401.5,168.7 403.6,168.8 405.6,168.9 407.6,169.0 409.6,169.0 411.7,169.1 413.7,169.2 415.7,169.2 417.7,169.3 419.8,169.3 421.8,169.4 423.8,169.4 425.8,169.5 427.9,169.5 429.9,169.5 431.9,169.6 433.9,169.6 436.0,169.6 438.0,169.6 440.0,169.7 440.0,170.0" class="d-red" fill-opacity="0.45"/><polygon points="30.0,170.0 30.0,169.7 34.8,169.6 39.6,169.5 44.4,169.5 49.2,169.4 54.0,169.2 58.9,169.1 63.7,168.9 68.5,168.7 73.3,168.5 78.1,168.2 82.9,167.8 87.7,167.4 92.5,166.9 97.3,166.3 102.1,165.6 106.9,164.8 111.7,163.8 116.6,162.6 121.4,161.2 126.2,159.6 131.0,157.6 135.8,155.4 140.6,152.7 145.4,149.7 150.2,146.2 155.0,142.2 159.8,137.6 164.6,132.5 169.4,126.9 174.3,120.7 179.1,114.0 183.9,106.9 188.7,99.5 193.5,91.9 198.3,84.3 203.1,76.9 207.9,69.9 212.7,63.5 217.5,58.0 222.3,53.7 227.1,50.6 232.0,48.9 236.8,48.7 241.6,50.0 246.4,52.7 251.2,56.7 256.0,61.9 260.8,68.1 265.6,74.9 270.4,82.3 275.2,89.9 280.0,97.5 284.8,105.0 289.7,112.2 294.5,119.0 299.3,125.3 304.1,131.1 308.9,136.3 313.7,141.0 318.5,145.1 318.5,170.0" class="d-green" fill-opacity="0.18"/><polyline points="30.0,169.7 33.4,169.6 36.8,169.6 40.2,169.5 43.7,169.5 47.1,169.4 50.5,169.3 53.9,169.2 57.3,169.1 60.7,169.0 64.2,168.9 67.6,168.8 71.0,168.6 74.4,168.4 77.8,168.2 81.2,168.0 84.7,167.7 88.1,167.4 91.5,167.0 94.9,166.7 98.3,166.2 101.8,165.7 105.2,165.1 108.6,164.5 112.0,163.7 115.4,162.9 118.8,162.0 122.2,160.9 125.7,159.8 129.1,158.4 132.5,157.0 135.9,155.3 139.3,153.5 142.8,151.4 146.2,149.2 149.6,146.7 153.0,143.9 156.4,140.9 159.8,137.6 163.2,134.0 166.7,130.2 170.1,126.1 173.5,121.7 176.9,117.1 180.3,112.2 183.8,107.1 187.2,101.9 190.6,96.5 194.0,91.1 197.4,85.7 200.8,80.3 204.3,75.1 207.7,70.2 211.1,65.6 214.5,61.4 217.9,57.6 221.3,54.5 224.8,51.9 228.2,50.1 231.6,49.0 235.0,48.6 238.4,49.0 241.8,50.1 245.2,51.9 248.7,54.5 252.1,57.6 255.5,61.4 258.9,65.6 262.3,70.2 265.8,75.1 269.2,80.3 272.6,85.7 276.0,91.1 279.4,96.5 282.8,101.9 286.2,107.1 289.7,112.2 293.1,117.1 296.5,121.7 299.9,126.1 303.3,130.2 306.8,134.0 310.2,137.6 313.6,140.9 317.0,143.9 320.4,146.7 323.8,149.2 327.3,151.4 330.7,153.5 334.1,155.3 337.5,157.0 340.9,158.4 344.3,159.8 347.7,160.9 351.2,162.0 354.6,162.9 358.0,163.7 361.4,164.5 364.8,165.1 368.2,165.7 371.7,166.2 375.1,166.7 378.5,167.0 381.9,167.4 385.3,167.7 388.8,168.0 392.2,168.2 395.6,168.4 399.0,168.6 402.4,168.8 405.8,168.9 409.2,169.0 412.7,169.1 416.1,169.2 419.5,169.3 422.9,169.4 426.3,169.5 429.8,169.5 433.2,169.6 436.6,169.6 440.0,169.7" fill="none" class="s-acc" stroke-width="2"/><line x1="20" y1="170.0" x2="450" y2="170.0" stroke="currentColor"/><line x1="318.5" y1="127.1" x2="318.5" y2="175.0" class="s-red" stroke-width="1.5"/><text x="318.5" y="187.0" text-anchor="middle" font-size="11" class="t-red">1.833</text><text x="235.0" y="187.0" text-anchor="middle" font-size="11" class="t-mute">0</text><line x1="431.8" y1="46.0" x2="431.8" y2="175.0" class="s-amber" stroke-width="2.5" stroke-dasharray="5 3"/><text x="431.8" y="42.0" text-anchor="end" font-size="12" class="t-amber">t = 12.83 (off scale) &#8594;</text><text x="20" y="16" font-size="12" class="t-acc">Right-tailed 5% test with 9 df: critical value 1.833</text><text x="20" y="204" font-size="11" class="t-mute">t = 12.83 is far beyond 1.833: reject H0, the optimisation reduced the time</text></svg><h2>2. Worked examples</h2>
<div class="wex"><p class="lab">Worked example 1 (before and after caching)</p>
<p class="q">Mean response time (ms) of 8 API endpoints before and after adding a cache:<br>Before: 120, 135, 98, 150, 110, 142, 128, 117<br>After: 112, 126, 97, 138, 108, 130, 121, 114<br>Has caching reduced the response time? Use 5%.</p>
<p class="sol">Solution</p>
<ol><li>$H_0:\mu_d=0$, $H_1:\mu_d&gt;0$ where $d=$ before $-$ after (a reduction makes $d$ positive). Right-tailed, $\nu=7$.</li>
<li>$d$: 8, 9, 1, 12, 2, 12, 7, 3. $\sum d=54$, $\sum d^2=496$, $\bar{d}=6.75$.</li>
<li>$s_d^2=\frac{496-54^2/8}{7}=\frac{496-364.5}{7}=18.786$, $s_d=4.3342$.</li>
<li>$SE=4.3342/\sqrt8=1.5324$, $t=\frac{6.75}{1.5324}=4.405$.</li>
<li>$t_{0.05,7}=1.895$. $4.405&gt;1.895$: reject $H_0$.</li></ol>
<p class="ans">Answer: caching has significantly reduced the response time.</p></div>

<div class="wex"><p class="lab">Worked example 2 (comparing algorithm accuracies: why pairing matters)</p>
<p class="q">Two classifiers are evaluated on the same 10 datasets (accuracy %):<br>X: 91.2, 88.5, 84.0, 93.1, 79.4, 86.7, 90.3, 82.8, 87.5, 85.0<br>Y: 90.1, 87.9, 82.6, 92.0, 78.9, 85.2, 89.8, 81.5, 86.9, 83.6<br>Is there a significant difference at 5%? Compare with the (wrong) unpaired test.</p>
<p class="sol">Solution</p>
<ol><li>$d=X-Y$: 1.1, 0.6, 1.4, 1.1, 0.5, 1.5, 0.5, 1.3, 0.6, 1.4. $\sum d=10$, $\sum d^2=11.5$, $\bar{d}=1.0$.</li>
<li>$s_d^2=\frac{11.5-10^2/10}{9}=\frac{1.5}{9}=0.16667$, $s_d=0.4082$, $SE=0.4082/\sqrt{10}=0.1291$.</li>
<li>$t=1.0/0.1291=7.746$, $\nu=9$, $t_{0.025,9}=2.262$: reject $H_0$. X is better.</li>
<li>Unpaired (wrong): means 86.85 and 85.85 but the dataset-to-dataset spread (79 to 93) is huge, giving $t=0.533$: not significant.</li></ol>
<p class="ans">Answer: paired $t=7.746$ (significant). Ignoring the pairing hides a consistent 1-point gain inside the between-dataset variation.</p></div>

<div class="wex"><p class="lab">Worked example 3 (validating sensor data)</p>
<p class="q">Two temperature sensors measure the same 6 specimens (deg C):<br>Sensor A: 25.3, 30.1, 28.7, 22.4, 35.0, 27.6<br>Sensor B: 25.0, 30.4, 28.1, 22.6, 34.5, 27.2<br>Is there a systematic bias between the sensors at 5%?</p>
<p class="sol">Solution</p>
<ol><li>$H_0:\mu_d=0$, $H_1:\mu_d\neq0$, $\nu=5$.</li>
<li>$d=A-B$: 0.3, $-0.3$, 0.6, $-0.2$, 0.5, 0.4. $\sum d=1.3$, $\sum d^2=0.99$, $\bar{d}=0.2167$.</li>
<li>$s_d^2=\frac{0.99-1.3^2/6}{5}=\frac{0.99-0.28167}{5}=0.14167$, $s_d=0.3764$, $SE=0.1537$.</li>
<li>$t=0.2167/0.1537=1.410$. $t_{0.025,5}=2.571$. $1.410&lt;2.571$: accept $H_0$.</li></ol>
<p class="ans">Answer: no significant bias; the sensors agree.</p></div>


<div class="wex"><p class="lab">Worked example 4 (classic textbook question: tuition and test marks)</p>
<p class="q">Eleven students were given a test, then a month of tuition, then a second test. Marks: Test 1: 23, 20, 19, 21, 18, 20, 18, 17, 23, 16, 19. Test 2: 24, 19, 22, 18, 20, 22, 20, 20, 23, 20, 17. Do the marks give evidence that the students benefited from the tuition? Use 5%.</p>
<p class="sol">Solution</p>
<ol><li>Paired; $d=\text{Test 2}-\text{Test 1}$: $1,-1,3,-3,2,2,2,3,0,4,-2$. $H_0:\mu_d=0$, $H_1:\mu_d&gt;0$ (benefit), $\nu=10$.</li>
<li>$\sum d=11$, $\bar d=1$; $\sum d^2=61$; $s_d^2=\frac{61-11^2/11}{10}=\frac{50}{10}=5$, $s_d=2.236$.</li>
<li>$t=\dfrac{1}{2.236/\sqrt{11}}=\dfrac{1}{0.6742}=1.483$.</li>
<li>$t_{0.05,10}=1.812$. $1.483&lt;1.812$: accept $H_0$.</li></ol>
<p class="ans">Answer: $t=1.48$; there is no significant evidence that the tuition helped (the mean gain of 1 mark is within chance variation, p-value 0.084).</p></div>
<svg class="fig" viewBox="0 0 460 240" role="img" aria-label="Three dot strips on equal 12 ms windows: before values spread from 47 to 55, after values from 45 to 51, and the differences cluster tightly between 2 and 4, well away from zero."><text x="10" y="16" font-size="12" class="t-acc">Why pairing helps: same 12 ms window for each row</text><text x="10" y="58" font-size="11" class="t-red">Before</text><line x1="120" y1="66" x2="430" y2="66" class="s-gray" stroke-width="1"/><text x="120.0" y="78" text-anchor="middle" font-size="9" class="t-mute">44</text><text x="171.7" y="78" text-anchor="middle" font-size="9" class="t-mute">46</text><text x="223.3" y="78" text-anchor="middle" font-size="9" class="t-mute">48</text><text x="275.0" y="78" text-anchor="middle" font-size="9" class="t-mute">50</text><text x="326.7" y="78" text-anchor="middle" font-size="9" class="t-mute">52</text><text x="378.3" y="78" text-anchor="middle" font-size="9" class="t-mute">54</text><text x="430.0" y="78" text-anchor="middle" font-size="9" class="t-mute">56</text><circle cx="326.7" cy="60" r="3.5" class="d-red"/><circle cx="223.3" cy="60" r="3.5" class="d-red"/><circle cx="404.2" cy="60" r="3.5" class="d-red"/><circle cx="275.0" cy="60" r="3.5" class="d-red"/><circle cx="197.5" cy="60" r="3.5" class="d-red"/><circle cx="352.5" cy="60" r="3.5" class="d-red"/><circle cx="300.8" cy="60" r="3.5" class="d-red"/><circle cx="249.2" cy="60" r="3.5" class="d-red"/><circle cx="378.3" cy="60" r="3.5" class="d-red"/><circle cx="275.0" cy="53" r="3.5" class="d-red"/><text x="10" y="72" font-size="10" class="t-red">s = 2.601</text><text x="10" y="120" font-size="11" class="t-blue">After</text><line x1="120" y1="128" x2="430" y2="128" class="s-gray" stroke-width="1"/><text x="120.0" y="140" text-anchor="middle" font-size="9" class="t-mute">42</text><text x="171.7" y="140" text-anchor="middle" font-size="9" class="t-mute">44</text><text x="223.3" y="140" text-anchor="middle" font-size="9" class="t-mute">46</text><text x="275.0" y="140" text-anchor="middle" font-size="9" class="t-mute">48</text><text x="326.7" y="140" text-anchor="middle" font-size="9" class="t-mute">50</text><text x="378.3" y="140" text-anchor="middle" font-size="9" class="t-mute">52</text><text x="430.0" y="140" text-anchor="middle" font-size="9" class="t-mute">54</text><circle cx="275.0" cy="122" r="3.5" class="d-blue"/><circle cx="223.3" cy="122" r="3.5" class="d-blue"/><circle cx="352.5" cy="122" r="3.5" class="d-blue"/><circle cx="249.2" cy="122" r="3.5" class="d-blue"/><circle cx="197.5" cy="122" r="3.5" class="d-blue"/><circle cx="300.8" cy="122" r="3.5" class="d-blue"/><circle cx="275.0" cy="115" r="3.5" class="d-blue"/><circle cx="223.3" cy="115" r="3.5" class="d-blue"/><circle cx="326.7" cy="122" r="3.5" class="d-blue"/><circle cx="249.2" cy="115" r="3.5" class="d-blue"/><text x="10" y="134" font-size="10" class="t-blue">s = 1.889</text><text x="10" y="182" font-size="11" class="t-green">d = B − A</text><line x1="120" y1="190" x2="430" y2="190" class="s-gray" stroke-width="1"/><text x="120.0" y="202" text-anchor="middle" font-size="9" class="t-mute">-3</text><text x="171.7" y="202" text-anchor="middle" font-size="9" class="t-mute">-1</text><text x="223.3" y="202" text-anchor="middle" font-size="9" class="t-mute">1</text><text x="275.0" y="202" text-anchor="middle" font-size="9" class="t-mute">3</text><text x="326.7" y="202" text-anchor="middle" font-size="9" class="t-mute">5</text><text x="378.3" y="202" text-anchor="middle" font-size="9" class="t-mute">7</text><text x="430.0" y="202" text-anchor="middle" font-size="9" class="t-mute">9</text><circle cx="300.8" cy="184" r="3.5" class="d-green"/><circle cx="249.2" cy="184" r="3.5" class="d-green"/><circle cx="300.8" cy="177" r="3.5" class="d-green"/><circle cx="275.0" cy="184" r="3.5" class="d-green"/><circle cx="249.2" cy="177" r="3.5" class="d-green"/><circle cx="300.8" cy="170" r="3.5" class="d-green"/><circle cx="275.0" cy="177" r="3.5" class="d-green"/><circle cx="275.0" cy="170" r="3.5" class="d-green"/><circle cx="300.8" cy="163" r="3.5" class="d-green"/><circle cx="275.0" cy="163" r="3.5" class="d-green"/><line x1="197.5" y1="156" x2="197.5" y2="192" class="s-amber" stroke-width="2" stroke-dasharray="4 3"/><text x="192.5" y="174" text-anchor="end" font-size="10" class="t-amber">0 = no change</text><text x="10" y="196" font-size="10" class="t-green">s = 0.789</text><text x="10" y="232" font-size="11" class="t-mute">unpaired SE = 1.017 ms (t = 3.15); paired SE = 0.249 ms (t = 12.83)</text></svg>
<div class="wex"><p class="lab">Worked example 5 (confidence interval for the mean difference)</p>
<p class="q">For the CAT-2 F2 data ($\bar d=3.2$, $s_d=0.7888$, $n=10$), find a 95% confidence interval for the mean reduction.</p>
<p class="sol">Solution</p>
<ol><li>$SE=0.2494$, $t_{0.025,9}=2.262$, margin $=2.262\times0.2494=0.564$.</li>
<li>CI: $3.2\pm0.564=(2.64,\ 3.76)$ ms.</li></ol>
<p class="ans">Answer: the optimisation saves between about 2.6 and 3.8 ms per run (95% confidence). Zero is far outside, matching the huge $t$.</p></div>

<div class="reveal"><button type="button" class="btn">Try it first: compiler flags on 8 builds</button><div hidden><p>Memory (MB) with -O2: 212, 198, 240, 225, 205, 231, 219, 210; with -O3: 208, 199, 233, 220, 204, 226, 212, 209. $d=4,-1,7,5,1,5,7,1$; $\bar d=3.625$, $s_d=2.973$, $t=3.625/(2.973/\sqrt8)=3.449$, $\nu=7$, $t_{0.025,7}=2.365$: reject $H_0:\mu_d=0$. -O3 uses less memory.</p></div></div>
<div class="reveal"><button type="button" class="btn">Try it first: what if you ignored the pairing in CAT-2 F2?</button><div hidden><p>Means 50.9 and 47.7, s.d.s 2.601 and 1.889. Pooled $S^2=5.167$, $SE=S\sqrt{0.2}=1.017$, $t=3.2/1.017=3.15$ with 18 df. Still significant here, but the SE is four times the paired SE (0.249), so in a closer case the unpaired test would miss the effect. And it would lose the method marks.</p></div></div>
<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Using df $=2n-2$. Paired test has $n-1$ df, $n$ = number of pairs.</li>
<li>Losing the sign of $d$. Keep negatives; decide $d=x-y$ or $y-x$ once and write $H_1$ to match.</li>
<li>Computing $s_d$ with divisor $n$. Use $n-1$.</li>
<li>Applying the paired test to two unrelated groups just because the sizes are equal.</li>
</ul></div>
<div class="box tip"><p class="t">Exam tip</p><p>Write a small table with columns $x$, $y$, $d$, $d^2$ and their totals. It shows the examiner every number, and $\sum d^2$ gives $s_d$ quickly through $s_d^2=\dfrac{\sum d^2-(\sum d)^2/n}{n-1}$.</p></div>
<p>Try it in the calculator of lesson m3-4: choose "Paired t" and paste the two lists.</p>
<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Paired $t$</div><div class="bk">$t=\dfrac{\bar d}{s_d/\sqrt n}$, $\nu=n-1$ ($n$ pairs)</div></div>
<div class="flip"><div class="fr">$s_d^2$ shortcut</div><div class="bk">$\dfrac{\sum d^2-(\sum d)^2/n}{n-1}$</div></div>
<div class="flip"><div class="fr">When to pair</div><div class="bk">same unit measured twice, or two methods on the same inputs</div></div>
<div class="flip"><div class="fr">"Reduced" with $d=$ Before $-$ After</div><div class="bk">$H_1:\mu_d&gt;0$, right-tailed</div></div>
<div class="flip"><div class="fr">Why pairing is powerful</div><div class="bk">the unit-to-unit spread cancels in $d$, so the SE is small</div></div>
<div class="flip"><div class="fr">CI for $\mu_d$</div><div class="bk">$\bar d\pm t_{\alpha/2,n-1}\,s_d/\sqrt n$</div></div>
</div>
`,
  quiz: [
    {q: 'In a paired t-test with 12 pairs the degrees of freedom are', o: ['22', '11', '12', '23'], a: 1, w: 'df $=n-1=11$, where $n$ is the number of pairs.'},
    {q: 'Which situation needs a paired t-test?', o: ['Accuracy of two models, each on its own random datasets', 'Run time of one program on 10 inputs before and after an optimisation', 'Comparing the variances of two machines', 'Testing whether a die is fair'], a: 1, w: 'The same 10 inputs are measured twice, so the observations are paired.'},
    {q: String.raw`Differences: $\sum d=12$, $\sum d^2=40$, $n=6$. Then $s_d^2$ is`, o: ['3.2', '4', '6.67', '2.67'], a: 0, w: String.raw`$s_d^2=(40-144/6)/5=(40-24)/5=3.2$.`},
    {q: 'Pairing increases the power of a test because it', o: ['increases the df', 'removes the variation between units from the error', 'makes the data normal', 'doubles the sample size'], a: 1, w: 'Differences cancel the unit-to-unit spread, so the standard error shrinks.'},
    {q: String.raw`$\bar{d}=2$, $s_d=3$, $n=9$. The paired $t$ is`, o: ['0.67', '2', '6', '1.5'], a: 1, w: String.raw`$t=2/(3/\sqrt9)=2/1=2$.`},
    {q: 'In CAT-2 F2 Q4 the differences Before $-$ After are 4, 2, 4, 3, 2, 4, 3, 3, 4, 3. $\\bar d$ is', o: ['3.0', '3.2', '3.4', '32'], a: 1, w: '$\\sum d=32$ over 10 pairs gives $\\bar d=3.2$.'},
    {q: String.raw`With $\bar d=3.2$, $s_d=0.7888$, $n=10$, the paired $t$ is about`, o: ['4.06', '12.83', '1.28', '40.6'], a: 1, w: String.raw`$SE=0.7888/\sqrt{10}=0.2494$; $t=3.2/0.2494=12.83$.`},
    {q: '"Has the optimisation reduced the time?" with $d=$ After $-$ Before. The alternative is', o: ['$\\mu_d>0$', '$\\mu_d<0$', '$\\mu_d\\neq0$', '$\\mu_d=0$'], a: 1, w: 'A reduction makes After smaller, so After $-$ Before is negative: left-tailed.'},
    {q: 'For a one-tailed paired test at 5% with 10 pairs, the table value is', o: ['1.812', '1.833', '2.262', '2.228'], a: 1, w: '10 pairs give 9 df; one-tailed 5%: $t_{0.05,9}=1.833$.'},
    {q: 'Two groups of 10 different users test two app versions. The right test is', o: ['paired t, df 9', 'two-sample t, df 18', 'paired t, df 18', 'chi-square'], a: 1, w: 'Different users are independent groups, not pairs, even though the sizes are equal.'},
    {q: String.raw`$\sum d=11$, $\sum d^2=61$, $n=11$. Then $s_d$ is`, o: ['2.236', '5', '2.355', '1.0'], a: 0, w: String.raw`$s_d^2=(61-121/11)/10=50/10=5$, $s_d=\sqrt5=2.236$.`},
    {q: 'Ignoring pairing on paired data usually', o: ['raises the power', 'inflates the standard error and lowers the power', 'changes the mean difference', 'makes the test exact'], a: 1, w: 'The unpaired SE includes the spread between units, which the paired differences cancel.'},
    {q: 'Spot the error: "Paired t with 10 pairs, $s_d$ computed by dividing by 10."', o: ['Nothing is wrong', 'Divide by $n-1=9$ for $s_d^2$', 'Divide by 20', 'Use $\\sqrt{10}$ in place of 10'], a: 1, w: 'The sample variance of the differences uses the $n-1$ divisor, like any sample variance.'}
  ],
  exam: [
    {q: 'Ten students took a programming test before and after a coding bootcamp. Scores: Before: 12, 14, 11, 8, 7, 10, 3, 0, 5, 6. After: 14, 16, 10, 9, 9, 11, 4, 2, 8, 6. Test at 5% whether the bootcamp improved the scores.', m: 10, ans: String.raw`<ol>
<li>Paired data. Let $d=$ before $-$ after. $H_0:\mu_d=0$, $H_1:\mu_d&lt;0$ (scores increase). Left-tailed, $\nu=9$.</li>
<li>$d$: $-2,-2,1,-1,-2,-1,-1,-2,-3,0$. $\sum d=-13$, $\sum d^2=29$, $\bar{d}=-1.3$.</li>
<li>$s_d^2=\frac{29-(-13)^2/10}{9}=\frac{29-16.9}{9}=1.3444$, $s_d=1.1595$.</li>
<li>$SE=1.1595/\sqrt{10}=0.3667$, $t=\frac{-1.3}{0.3667}=-3.545$.</li>
<li>One-tailed 5%: $t_{0.05,9}=1.833$; $-3.545&lt;-1.833$: reject $H_0$. (Even two-tailed, $3.545&gt;2.262$.)</li>
<li>The bootcamp has significantly improved the scores.</li></ol>`},
    {q: 'Throughput (hundreds of requests/s) of 12 servers under the old kernel (x) and the new kernel (y): x: 71, 68, 75, 80, 66, 73, 77, 70, 69, 74, 72, 78; y: 75, 70, 79, 79, 70, 77, 80, 74, 70, 78, 75, 80. Is there a significant change in throughput at 5%?', m: 10, ans: String.raw`<ol>
<li>Same servers measured twice: paired t. $d=x-y$. $H_0:\mu_d=0$, $H_1:\mu_d\neq0$, $\nu=11$.</li>
<li>$d$: $-4,-2,-4,1,-4,-4,-3,-4,-1,-4,-3,-2$. $\sum d=-34$, $\sum d^2=124$, $\bar{d}=-2.833$.</li>
<li>$s_d^2=\frac{124-34^2/12}{11}=\frac{124-96.333}{11}=2.5152$, $s_d=1.5859$.</li>
<li>$SE=1.5859/\sqrt{12}=0.4578$, $t=\frac{-2.833}{0.4578}=-6.189$.</li>
<li>$t_{0.025,11}=2.201$. $6.189&gt;2.201$: reject $H_0$.</li>
<li>The new kernel changes (increases) the throughput significantly.</li></ol>`},
    {q: 'The processing time (ms) of a program is measured before and after an optimisation for 10 test runs. Before: 52, 48, 55, 50, 47, 53, 51, 49, 54, 50. After: 48, 46, 51, 47, 45, 49, 48, 46, 50, 47. At 5%, test whether the optimisation has significantly reduced the mean processing time. (Asked in CAT-2 F2 2026-27, Q4, 10 marks; matches the official answer key.)', m: 10, ans: String.raw`<ol>
<li>Same 10 runs measured twice: paired t-test. Let $d=\text{Before}-\text{After}$: $4,2,4,3,2,4,3,3,4,3$.</li>
<li>$H_0:\mu_d=0$, $H_1:\mu_d&gt;0$ (reduction means Before exceeds After): right-tailed. [2 marks]</li>
<li>$\sum d=32$, $\bar{d}=3.2$; $\sum d^2=108$, $\sum(d-\bar{d})^2=108-32^2/10=5.6$; $s_d=\sqrt{5.6/9}=0.7888$. [2 marks]</li>
<li>$t=\frac{\bar{d}}{s_d/\sqrt{n}}=\frac{3.2}{0.7888/\sqrt{10}}=\frac{3.2}{0.2494}=12.83$. [3 marks]</li>
<li>$\nu=9$, one-tailed $t_{0.05,9}=1.833$. $12.83&gt;1.833$: reject $H_0$. [1 mark]</li>
<li>Conclusion: the optimisation has significantly reduced the mean processing time (by about 3.2 ms). [2 marks]</li></ol>`},
    {q: 'Distinguish between the paired t-test and the two-sample t-test. Give two software or engineering applications of each and state the assumptions of the paired test.', m: 6, ans: String.raw`<ul>
<li><b>Paired</b>: observations come in matched pairs on the same unit; test statistic $t=\bar{d}/(s_d/\sqrt{n})$, df $n-1$. Examples: response time of the same endpoints before and after a cache; two classifiers on the same benchmark datasets; two sensors reading the same specimens.</li>
<li><b>Two-sample</b>: two independent groups; pooled $S^2$, $t=(\bar{x}-\bar{y})/(S\sqrt{1/n_1+1/n_2})$, df $n_1+n_2-2$. Examples: load times for two groups of users; run times on two separate random input sets.</li>
<li><b>Assumptions of paired t</b>: the differences are a random sample from a normal population; pairs are independent of each other; the sample is small and $\sigma_d$ unknown.</li>
<li>Pairing removes between-unit variation, so when the data really are paired, the paired test is more powerful.</li></ul>`},
    {q: 'Eleven students were given a test in statistics. They were given a month\'s further tuition and a second test of equal difficulty was held at the end of it. Marks: Test 1: 23, 20, 19, 21, 18, 20, 18, 17, 23, 16, 19. Test 2: 24, 19, 22, 18, 20, 22, 20, 20, 23, 20, 17. Do the marks give evidence that the students have benefited from the extra coaching? Use 5%.', m: 10, ans: String.raw`<ol>
<li>Same students tested twice: paired t. $d=\text{Test 2}-\text{Test 1}$: $1,-1,3,-3,2,2,2,3,0,4,-2$. [2 marks]</li>
<li>$H_0:\mu_d=0$ (no benefit), $H_1:\mu_d&gt;0$ (benefit): right-tailed. [1 mark]</li>
<li>$\sum d=11$, $\bar d=1$, $\sum d^2=61$; $s_d^2=\frac{61-11}{10}=5$, $s_d=2.236$. [3 marks]</li>
<li>$t=\frac{1}{2.236/\sqrt{11}}=1.483$, $\nu=10$. [2 marks]</li>
<li>$t_{0.05,10}=1.812$; $1.483&lt;1.812$: accept $H_0$. There is no significant evidence that the coaching helped. [2 marks]</li></ol>`},
    {q: 'Peak memory use (MB) of 8 builds compiled with flag -O2 and then -O3: -O2: 212, 198, 240, 225, 205, 231, 219, 210; -O3: 208, 199, 233, 220, 204, 226, 212, 209. (a) Is there a significant difference at 5%? (b) Give a 95% confidence interval for the mean saving.', m: 10, ans: String.raw`<ol>
<li>Same builds, two flags: paired. $d=\text{O2}-\text{O3}$: $4,-1,7,5,1,5,7,1$. $H_0:\mu_d=0$, $H_1:\mu_d\neq0$. [2 marks]</li>
<li>$\sum d=29$, $\bar d=3.625$; $\sum d^2=167$; $s_d^2=\frac{167-29^2/8}{7}=\frac{167-105.125}{7}=8.839$, $s_d=2.973$. [3 marks]</li>
<li>$SE=2.973/\sqrt8=1.051$; $t=3.625/1.051=3.449$, $\nu=7$. [2 marks]</li>
<li>(a) $t_{0.025,7}=2.365$; $3.449&gt;2.365$: reject $H_0$; -O3 uses significantly less memory. [1 mark]</li>
<li>(b) $3.625\pm2.365(1.051)=3.625\pm2.486=(1.14,\ 6.11)$ MB. [2 marks]</li></ol>`},
    {q: 'Using the CAT-2 F2 processing-time data (differences Before $-$ After: 4, 2, 4, 3, 2, 4, 3, 3, 4, 3), (a) construct a 95% confidence interval for the mean reduction, (b) show that an unpaired two-sample t-test on the same numbers gives a much larger standard error, and explain why.', m: 8, ans: String.raw`<ol>
<li>(a) $\bar d=3.2$, $s_d=0.7888$, $SE=0.2494$, $t_{0.025,9}=2.262$: CI $=3.2\pm0.564=(2.64,\ 3.76)$ ms.</li>
<li>(b) Before: mean 50.9, $s=2.601$; After: mean 47.7, $s=1.889$. Pooled $S^2=\frac{9(6.767)+9(3.567)}{18}=5.167$; $SE=\sqrt{5.167(\frac1{10}+\frac1{10})}=1.017$; $t=3.15$.</li>
<li>The unpaired SE (1.017) is about four times the paired SE (0.249) because it includes the large run-to-run variation (runs range from 47 to 55 ms). Pairing subtracts that variation away, leaving only the steady 2 to 4 ms drop.</li></ol>`}
  ]
});

COURSE.lessons.push({
  id: 'm3-6',
  mod: 3,
  title: 'F-test for equality of two population variances',
  min: 30,
  hy: true,
  html: String.raw`
<p class="lead">Means are not the whole story: a sensor or a server can be right on average yet erratic. The F-test compares two variances, and it is also the check you run before a pooled t-test.</p>

<h2>1. The F statistic</h2>
<div class="box def"><p class="t">Definition: Snedecor's F distribution</p><p>If $U\sim\chi^2_{\nu_1}$ and $V\sim\chi^2_{\nu_2}$ are independent, $F=\dfrac{U/\nu_1}{V/\nu_2}$ has the F distribution with $(\nu_1,\nu_2)$ df. Since $(n-1)S^2/\sigma^2\sim\chi^2_{n-1}$ for a normal sample, $\dfrac{S_1^2/\sigma_1^2}{S_2^2/\sigma_2^2}\sim F(n_1-1,n_2-1)$; under $H_0:\sigma_1=\sigma_2$ the $\sigma$s cancel.</p></div>
<p>If two independent samples come from normal populations with equal variances, the ratio of their unbiased sample variances follows Snedecor's F distribution with $(\nu_1,\nu_2)=(n_1-1,\,n_2-1)$ degrees of freedom. F is always positive and right-skewed.</p>
<div class="box formula"><p class="t">Formulas: F-test</p>
$$S_1^2=\frac{\sum(x-\bar{x})^2}{n_1-1},\qquad S_2^2=\frac{\sum(y-\bar{y})^2}{n_2-1}$$
$$F=\frac{\text{larger }S^2}{\text{smaller }S^2},\qquad \nu_1=(\text{size of the sample with larger }S^2)-1,\ \ \nu_2=(\text{other size})-1$$
<p>If sample s.d.s $s_1,s_2$ are given with divisor $n$, first convert: $S_i^2=\dfrac{n_i s_i^2}{n_i-1}$.</p>
<p><b>$H_0:\sigma_1^2=\sigma_2^2$.</b> <b>Decision:</b> reject $H_0$ if $F_{\text{cal}}&gt;F_{0.05}(\nu_1,\nu_2)$ from the table; otherwise accept.</p></div>
<div class="box exam"><p class="t">Asked in FAT F1 Nov 2026 Q6(a) (10 marks)</p><p>"Two independent samples of eight and seven items ... Do the two estimates of population variance differ significantly at the 5% level?" Click through it below, then see the full answer in exam question 3. Your slides also pair the F-test with the t-test for "same normal population" questions (worked example 6).</p></div>
<p>Convention used in VIT papers (and most Indian texts): put the larger variance on top and compare with the upper 5% point of F. Strictly, with the larger variance always on top this is a two-sided test at 10%; for a one-sided question ("is A more variable than B?") it is exactly 5%. Write the convention you use.</p>

<h3>Upper 5% points of F: $F_{0.05}(\nu_1,\nu_2)$</h3>
<p>$\nu_1$ = df of the numerator (larger variance), $\nu_2$ = df of the denominator.</p>
<div class="tw"><table>
<tr><th>$\nu_2$ down, $\nu_1$ across</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th><th>12</th></tr>
<tr><th>2</th><td>18.51</td><td>19.00</td><td>19.16</td><td>19.25</td><td>19.30</td><td>19.33</td><td>19.35</td><td>19.37</td><td>19.38</td><td>19.40</td><td>19.41</td></tr>
<tr><th>3</th><td>10.13</td><td>9.55</td><td>9.28</td><td>9.12</td><td>9.01</td><td>8.94</td><td>8.89</td><td>8.85</td><td>8.81</td><td>8.79</td><td>8.74</td></tr>
<tr><th>4</th><td>7.71</td><td>6.94</td><td>6.59</td><td>6.39</td><td>6.26</td><td>6.16</td><td>6.09</td><td>6.04</td><td>6.00</td><td>5.96</td><td>5.91</td></tr>
<tr><th>5</th><td>6.61</td><td>5.79</td><td>5.41</td><td>5.19</td><td>5.05</td><td>4.95</td><td>4.88</td><td>4.82</td><td>4.77</td><td>4.74</td><td>4.68</td></tr>
<tr><th>6</th><td>5.99</td><td>5.14</td><td>4.76</td><td>4.53</td><td>4.39</td><td>4.28</td><td>4.21</td><td>4.15</td><td>4.10</td><td>4.06</td><td>4.00</td></tr>
<tr><th>7</th><td>5.59</td><td>4.74</td><td>4.35</td><td>4.12</td><td>3.97</td><td>3.87</td><td>3.79</td><td>3.73</td><td>3.68</td><td>3.64</td><td>3.57</td></tr>
<tr><th>8</th><td>5.32</td><td>4.46</td><td>4.07</td><td>3.84</td><td>3.69</td><td>3.58</td><td>3.50</td><td>3.44</td><td>3.39</td><td>3.35</td><td>3.28</td></tr>
<tr><th>9</th><td>5.12</td><td>4.26</td><td>3.86</td><td>3.63</td><td>3.48</td><td>3.37</td><td>3.29</td><td>3.23</td><td>3.18</td><td>3.14</td><td>3.07</td></tr>
<tr><th>10</th><td>4.96</td><td>4.10</td><td>3.71</td><td>3.48</td><td>3.33</td><td>3.22</td><td>3.14</td><td>3.07</td><td>3.02</td><td>2.98</td><td>2.91</td></tr>
<tr><th>11</th><td>4.84</td><td>3.98</td><td>3.59</td><td>3.36</td><td>3.20</td><td>3.09</td><td>3.01</td><td>2.95</td><td>2.90</td><td>2.85</td><td>2.79</td></tr>
<tr><th>12</th><td>4.75</td><td>3.89</td><td>3.49</td><td>3.26</td><td>3.11</td><td>3.00</td><td>2.91</td><td>2.85</td><td>2.80</td><td>2.75</td><td>2.69</td></tr>
<tr><th>13</th><td>4.67</td><td>3.81</td><td>3.41</td><td>3.18</td><td>3.03</td><td>2.92</td><td>2.83</td><td>2.77</td><td>2.71</td><td>2.67</td><td>2.60</td></tr>
<tr><th>14</th><td>4.60</td><td>3.74</td><td>3.34</td><td>3.11</td><td>2.96</td><td>2.85</td><td>2.76</td><td>2.70</td><td>2.65</td><td>2.60</td><td>2.53</td></tr>
<tr><th>15</th><td>4.54</td><td>3.68</td><td>3.29</td><td>3.06</td><td>2.90</td><td>2.79</td><td>2.71</td><td>2.64</td><td>2.59</td><td>2.54</td><td>2.48</td></tr>
<tr><th>16</th><td>4.49</td><td>3.63</td><td>3.24</td><td>3.01</td><td>2.85</td><td>2.74</td><td>2.66</td><td>2.59</td><td>2.54</td><td>2.49</td><td>2.42</td></tr>
<tr><th>18</th><td>4.41</td><td>3.55</td><td>3.16</td><td>2.93</td><td>2.77</td><td>2.66</td><td>2.58</td><td>2.51</td><td>2.46</td><td>2.41</td><td>2.34</td></tr>
<tr><th>20</th><td>4.35</td><td>3.49</td><td>3.10</td><td>2.87</td><td>2.71</td><td>2.60</td><td>2.51</td><td>2.45</td><td>2.39</td><td>2.35</td><td>2.28</td></tr>
<tr><th>24</th><td>4.26</td><td>3.40</td><td>3.01</td><td>2.78</td><td>2.62</td><td>2.51</td><td>2.42</td><td>2.36</td><td>2.30</td><td>2.25</td><td>2.18</td></tr>
<tr><th>30</th><td>4.17</td><td>3.32</td><td>2.92</td><td>2.69</td><td>2.53</td><td>2.42</td><td>2.33</td><td>2.27</td><td>2.21</td><td>2.16</td><td>2.09</td></tr>
</table></div>


<h3>Click through: FAT F1 Nov 2026 Q6(a)</h3>
<p>Sample 1: 9, 11, 13, 11, 15, 9, 12, 14. Sample 2: 10, 12, 10, 14, 9, 8, 10. Do the two estimates of population variance differ significantly at 5%?</p>
<div class="steps">
<div class="st"><b>Hypotheses.</b> $H_0:\sigma_1^2=\sigma_2^2$, $H_1:\sigma_1^2\neq\sigma_2^2$. Test: F (ratio of unbiased variances).</div>
<div class="st"><b>Sample 1.</b> $n_1=8$, $\sum x=94$, $\bar x=11.75$; $\sum x^2=1138$; $\sum(x-\bar x)^2=1138-94^2/8=1138-1104.5=33.5$; $S_1^2=33.5/7=4.786$.</div>
<div class="st"><b>Sample 2.</b> $n_2=7$, $\sum y=73$, $\bar y=10.429$; $\sum y^2=785$; $\sum(y-\bar y)^2=785-73^2/7=785-761.29=23.714$; $S_2^2=23.714/6=3.952$.</div>
<div class="st"><b>Statistic.</b> Larger over smaller: $F=\dfrac{4.786}{3.952}=1.211$, numerator df $\nu_1=7$ (sample 1), denominator $\nu_2=6$.</div>
<div class="st"><b>Table.</b> $F_{0.05}(7,6)=4.21$ (column 7, row 6).</div>
<div class="st"><b>Decision.</b> $1.211&lt;4.21$: accept $H_0$. The two estimates of the population variance do not differ significantly.</div>
</div>
<svg class="fig" viewBox="0 0 460 210" role="img" aria-label="Right-skewed F density with 7 and 6 degrees of freedom; the region beyond 4.21 is shaded red; the statistic F = 1.21 lies in the green acceptance region."><polygon points="276.4,170.0 276.4,165.2 279.1,165.4 281.9,165.5 284.6,165.7 287.3,165.8 290.0,165.9 292.8,166.1 295.5,166.2 298.2,166.3 300.9,166.4 303.7,166.5 306.4,166.6 309.1,166.7 311.9,166.8 314.6,166.9 317.3,167.0 320.0,167.1 322.8,167.1 325.5,167.2 328.2,167.3 330.9,167.4 333.7,167.4 336.4,167.5 339.1,167.6 341.8,167.7 344.6,167.7 347.3,167.8 350.0,167.8 352.8,167.9 355.5,167.9 358.2,168.0 360.9,168.0 363.7,168.1 366.4,168.1 369.1,168.2 371.8,168.2 374.6,168.3 377.3,168.3 380.0,168.4 382.7,168.4 385.5,168.4 388.2,168.5 390.9,168.5 393.6,168.6 396.4,168.6 399.1,168.6 401.8,168.7 404.6,168.7 407.3,168.7 410.0,168.7 412.7,168.8 415.5,168.8 418.2,168.8 420.9,168.9 423.6,168.9 426.4,168.9 429.1,168.9 431.8,169.0 434.5,169.0 437.3,169.0 440.0,169.0 440.0,170.0" class="d-red" fill-opacity="0.45"/><polygon points="30.0,170.0 30.0,170.0 34.1,159.4 38.2,132.7 42.3,103.9 46.4,80.2 50.5,63.7 54.6,53.8 58.7,49.3 62.9,48.8 67.0,51.1 71.1,55.3 75.2,60.6 79.3,66.6 83.4,72.9 87.5,79.2 91.6,85.4 95.7,91.4 99.8,97.1 103.9,102.4 108.0,107.4 112.1,112.0 116.2,116.3 120.4,120.2 124.5,123.9 128.6,127.2 132.7,130.3 136.8,133.2 140.9,135.8 145.0,138.2 149.1,140.4 153.2,142.4 157.3,144.3 161.4,146.0 165.5,147.6 169.6,149.1 173.7,150.4 177.8,151.6 182.0,152.8 186.1,153.9 190.2,154.9 194.3,155.8 198.4,156.6 202.5,157.4 206.6,158.1 210.7,158.8 214.8,159.5 218.9,160.0 223.0,160.6 227.1,161.1 231.2,161.6 235.3,162.0 239.4,162.5 243.6,162.9 247.7,163.2 251.8,163.6 255.9,163.9 260.0,164.2 264.1,164.5 268.2,164.7 272.3,165.0 276.4,165.2 276.4,170.0" class="d-green" fill-opacity="0.18"/><polyline points="30.0,170.0 33.4,162.7 36.8,142.5 40.2,118.0 43.7,95.4 47.1,77.1 50.5,63.8 53.9,55.1 57.3,50.3 60.8,48.6 64.2,49.2 67.6,51.6 71.0,55.2 74.4,59.6 77.8,64.5 81.2,69.6 84.7,74.9 88.1,80.1 91.5,85.3 94.9,90.3 98.3,95.1 101.8,99.6 105.2,103.9 108.6,108.0 112.0,111.8 115.4,115.4 118.8,118.8 122.2,121.9 125.7,124.9 129.1,127.6 132.5,130.2 135.9,132.6 139.3,134.8 142.8,136.9 146.2,138.8 149.6,140.6 153.0,142.3 156.4,143.9 159.8,145.4 163.2,146.7 166.7,148.0 170.1,149.2 173.5,150.3 176.9,151.4 180.3,152.4 183.8,153.3 187.2,154.1 190.6,155.0 194.0,155.7 197.4,156.4 200.8,157.1 204.2,157.7 207.7,158.3 211.1,158.9 214.5,159.4 217.9,159.9 221.3,160.4 224.8,160.8 228.2,161.2 231.6,161.6 235.0,162.0 238.4,162.4 241.8,162.7 245.2,163.0 248.7,163.3 252.1,163.6 255.5,163.9 258.9,164.1 262.3,164.4 265.8,164.6 269.2,164.8 272.6,165.0 276.0,165.2 279.4,165.4 282.8,165.6 286.2,165.7 289.7,165.9 293.1,166.1 296.5,166.2 299.9,166.4 303.3,166.5 306.8,166.6 310.2,166.7 313.6,166.9 317.0,167.0 320.4,167.1 323.8,167.2 327.2,167.3 330.7,167.4 334.1,167.5 337.5,167.5 340.9,167.6 344.3,167.7 347.8,167.8 351.2,167.9 354.6,167.9 358.0,168.0 361.4,168.1 364.8,168.1 368.2,168.2 371.7,168.2 375.1,168.3 378.5,168.3 381.9,168.4 385.3,168.4 388.8,168.5 392.2,168.5 395.6,168.6 399.0,168.6 402.4,168.7 405.8,168.7 409.2,168.7 412.7,168.8 416.1,168.8 419.5,168.8 422.9,168.9 426.3,168.9 429.8,168.9 433.2,169.0 436.6,169.0 440.0,169.0" fill="none" class="s-acc" stroke-width="2"/><line x1="20" y1="170.0" x2="450" y2="170.0" stroke="currentColor"/><line x1="276.4" y1="147.2" x2="276.4" y2="175.0" class="s-red" stroke-width="1.5"/><text x="276.4" y="187.0" text-anchor="middle" font-size="11" class="t-red">4.207</text><line x1="100.9" y1="46.0" x2="100.9" y2="175.0" class="s-amber" stroke-width="2.5" stroke-dasharray="5 3"/><text x="100.9" y="42.0" text-anchor="middle" font-size="12" class="t-amber">F = 1.21</text><text x="20" y="16" font-size="12" class="t-acc">FAT F1 Q6(a): F with (7, 6) df, upper 5% point 4.21</text><text x="20" y="204" font-size="11" class="t-mute">F = 1.21 is inside the acceptance region (p = 0.42): accept H0</text></svg><h2>2. Worked examples</h2>
<div class="wex"><p class="lab">Worked example 1 (from sums of squares)</p>
<p class="q">Two samples: $n_1=9$ with $\sum(x-\bar{x})^2=96$, and $n_2=11$ with $\sum(y-\bar{y})^2=60$. Test whether the population variances are equal at 5%.</p>
<p class="sol">Solution</p>
<ol><li>$H_0:\sigma_1^2=\sigma_2^2$, $H_1:\sigma_1^2\neq\sigma_2^2$.</li>
<li>$S_1^2=96/8=12$, $S_2^2=60/10=6$.</li>
<li>$F=12/6=2.0$ with $(\nu_1,\nu_2)=(8,10)$.</li>
<li>$F_{0.05}(8,10)=3.07$. $2.0&lt;3.07$: accept $H_0$.</li></ol>
<p class="ans">Answer: the variances may be regarded as equal.</p></div>

<div class="wex"><p class="lab">Worked example 2 (sensor consistency)</p>
<p class="q">Errors (in 0.1 deg C) of two sensors against a reference. Sensor A: 3, $-2$, 4, $-5$, 1, 6, $-4$, $-3$. Sensor B: 1, 0, $-1$, 2, $-1$, 0, $-1$. Is sensor A less consistent than B? Use 5%.</p>
<p class="sol">Solution</p>
<ol><li>$H_0:\sigma_A^2=\sigma_B^2$, $H_1:\sigma_A^2&gt;\sigma_B^2$.</li>
<li>A: $n=8$, $\bar{x}=0$, $\sum(x-\bar{x})^2=9+4+16+25+1+36+16+9=116$, $S_A^2=116/7=16.571$.</li>
<li>B: $n=7$, $\bar{y}=0$, $\sum(y-\bar{y})^2=1+0+1+4+1+0+1=8$, $S_B^2=8/6=1.333$.</li>
<li>$F=16.571/1.333=12.43$, $(\nu_1,\nu_2)=(7,6)$, $F_{0.05}(7,6)=4.21$.</li>
<li>$12.43&gt;4.21$: reject $H_0$.</li></ol>
<p class="ans">Answer: sensor A's readings are significantly more variable; sensor B is the more reliable one.</p></div>
<svg class="fig" viewBox="0 0 460 202" role="img" aria-label="Two dot strips centred on zero: sensor A errors spread from -5 to 6, sensor B errors from -1 to 2."><text x="10" y="16" font-size="12" class="t-acc">Worked example 2: same mean (0), very different spread</text><text x="10" y="64" font-size="12" class="t-red">Sensor A</text><text x="10" y="80" font-size="10" class="t-red">S² = 16.57</text><rect x="155.7" y="53" width="251.4" height="22" rx="4" class="d-red" fill-opacity="0.15"/><circle cx="338.6" cy="69" r="4" class="d-red"/><circle cx="224.3" cy="69" r="4" class="d-red"/><circle cx="361.4" cy="69" r="4" class="d-red"/><circle cx="155.7" cy="69" r="4" class="d-red"/><circle cx="292.9" cy="69" r="4" class="d-red"/><circle cx="407.1" cy="69" r="4" class="d-red"/><circle cx="178.6" cy="69" r="4" class="d-red"/><circle cx="201.4" cy="69" r="4" class="d-red"/><line x1="110" y1="78" x2="430" y2="78" class="s-gray"/><text x="10" y="134" font-size="12" class="t-blue">Sensor B</text><text x="10" y="150" font-size="10" class="t-blue">S² = 1.33</text><rect x="247.1" y="123" width="68.6" height="22" rx="4" class="d-blue" fill-opacity="0.15"/><circle cx="292.9" cy="139" r="4" class="d-blue"/><circle cx="270.0" cy="139" r="4" class="d-blue"/><circle cx="247.1" cy="139" r="4" class="d-blue"/><circle cx="315.7" cy="139" r="4" class="d-blue"/><circle cx="247.1" cy="131" r="4" class="d-blue"/><circle cx="270.0" cy="131" r="4" class="d-blue"/><circle cx="247.1" cy="123" r="4" class="d-blue"/><line x1="110" y1="148" x2="430" y2="148" class="s-gray"/><text x="132.9" y="172" text-anchor="middle" font-size="10" class="t-mute">-6</text><text x="178.6" y="172" text-anchor="middle" font-size="10" class="t-mute">-4</text><text x="224.3" y="172" text-anchor="middle" font-size="10" class="t-mute">-2</text><text x="270.0" y="172" text-anchor="middle" font-size="10" class="t-mute">0</text><text x="315.7" y="172" text-anchor="middle" font-size="10" class="t-mute">2</text><text x="361.4" y="172" text-anchor="middle" font-size="10" class="t-mute">4</text><text x="407.1" y="172" text-anchor="middle" font-size="10" class="t-mute">6</text><line x1="270.0" y1="34" x2="270.0" y2="160" class="s-amber" stroke-width="1.5" stroke-dasharray="4 3"/><text x="10" y="194" font-size="11" class="t-mute">F = 16.57 / 1.33 = 12.43 with (7, 6) df, far above 4.21: A is less consistent</text></svg>

<div class="wex"><p class="lab">Worked example 3 (F first, then t)</p>
<p class="q">Run times (ms) of a job on two instance types. Type P: 15, 22, 28, 26, 18, 17, 29, 21, 22. Type Q: 8, 12, 9, 16, 15, 12. (a) Test equality of variances. (b) If justified, test equality of means. Use 5%.</p>
<p class="sol">Solution</p>
<ol><li>P: $n_1=9$, $\bar{x}=22$, $\sum(x-\bar{x})^2=192$, $S_1^2=192/8=24$. Q: $n_2=6$, $\bar{y}=12$, $\sum(y-\bar{y})^2=50$, $S_2^2=50/5=10$.</li>
<li>(a) $F=24/10=2.4$, $(8,5)$, $F_{0.05}(8,5)=4.82$. $2.4&lt;4.82$: variances equal. Pooling is justified.</li>
<li>(b) $S^2=\frac{192+50}{13}=18.615$, $S=4.3146$, $SE=4.3146\sqrt{\frac19+\frac16}=2.2740$.</li>
<li>$t=\frac{22-12}{2.2740}=4.398$, $\nu=13$, $t_{0.025,13}=2.160$. $4.398&gt;2.160$: reject $H_0:\mu_1=\mu_2$.</li></ol>
<p class="ans">Answer: equal variances, but significantly different means: type Q is faster.</p></div>


<div class="wex"><p class="lab">Worked example 7 (one-sided versus two-sided: an edge case)</p>
<p class="q">Latency (ms) of two CDNs: CDN P, 13 requests, $S_P=6.4$; CDN Q, 10 requests, $S_Q=3.5$ (unbiased s.d.s). (a) Is P more variable than Q at 5%? (b) Do the variances differ at 5%, using the exact two-sided rule?</p>
<p class="sol">Solution</p>
<ol><li>$F=\dfrac{6.4^2}{3.5^2}=\dfrac{40.96}{12.25}=3.344$ with $(12,9)$ df.</li>
<li>(a) One-sided, $H_1:\sigma_P^2&gt;\sigma_Q^2$: compare with $F_{0.05}(12,9)=3.07$. $3.344&gt;3.07$: reject $H_0$; P is more variable.</li>
<li>(b) Exactly two-sided at 5% puts 2.5% in the upper tail: $F_{0.025}(12,9)=3.87$. $3.344&lt;3.87$: accept $H_0$.</li></ol>
<p class="ans">Answer: significant as a one-sided question, not as a strict two-sided one (p-value 0.039 one-sided, 0.078 two-sided). Exams at VIT compare with the 5% table; say which convention you use.</p></div>

<div class="box note"><p class="t">Beyond the syllabus: the lower tail of F</p>
<p>Tables give only upper points. The lower point is found from $F_{1-\alpha}(\nu_1,\nu_2)=\dfrac{1}{F_{\alpha}(\nu_2,\nu_1)}$. Example: $F_{0.95}(8,10)=1/F_{0.05}(10,8)=1/3.35=0.299$. Putting the larger variance on top avoids needing it.</p></div>

<div class="tw"><table>
<tr><th class="l">Test</th><th class="l">Compares</th><th class="l">Statistic</th><th>df</th><th>Tail</th></tr>
<tr><td class="l b">two-sample t</td><td class="l">means</td><td class="l">$(\bar x-\bar y)/(S\sqrt{1/n_1+1/n_2})$</td><td>$n_1+n_2-2$</td><td>1 or 2</td></tr>
<tr><td class="l p">F</td><td class="l">variances</td><td class="l">larger $S^2$ / smaller $S^2$</td><td>$(n_1-1,n_2-1)$</td><td class="r">right</td></tr>
<tr><td class="l g">chi-square</td><td class="l">counts</td><td class="l">$\sum(O-E)^2/E$</td><td>$k-1-m$ or $(r-1)(c-1)$</td><td class="r">right</td></tr>
</table></div>

<div class="reveal"><button type="button" class="btn">Try it first: s.d.s given directly</button><div hidden><p>$n_1=11$, s.d. 4 (divisor $n$); $n_2=9$, s.d. 2 (divisor $n$). $S_1^2=11(16)/10=17.6$, $S_2^2=9(4)/8=4.5$, $F=3.911$ with $(10,8)$ df; $F_{0.05}(10,8)=3.35$: reject $H_0$.</p></div></div>
<div class="reveal"><button type="button" class="btn">Try it first: which cell of the table?</button><div hidden><p>Larger variance from a sample of 13, smaller from a sample of 5: $\nu_1=12$ (column), $\nu_2=4$ (row): $F_{0.05}(12,4)=5.91$. Reading row 12, column 4 would give 3.26: wrong.</p></div></div>
<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Putting the smaller variance on top and getting $F&lt;1$. Always larger over smaller.</li>
<li>Reading $F_{0.05}(\nu_1,\nu_2)$ from the wrong cell: columns are numerator df, rows are denominator df. $F_{0.05}(7,6)=4.21$ but $F_{0.05}(6,7)=3.87$.</li>
<li>Swapping the df: $\nu_1$ belongs to the numerator (larger variance), not to sample 1 automatically.</li>
<li>Using $\sum(x-\bar{x})^2/n$. The F-test needs the unbiased $S^2$ (divisor $n-1$).</li>
<li>Using standard deviations instead of variances in the ratio.</li>
</ul></div>

<h2>3. Examples from your class slides</h2>
<div class="wex"><p class="lab">Worked example 4 (from your class slides)</p>
<p class="q">In one sample of 10 observations from a normal population, the sum of squares of deviations from the sample mean is 102.4; in another sample of 12 observations it is 120.5. Examine whether the two populations have the same variance.</p>
<p class="sol">Solution</p>
<ol><li>$S_1^2=\frac{102.4}{9}=11.378$, $S_2^2=\frac{120.5}{11}=10.955$.</li>
<li>$H_0:\sigma_1^2=\sigma_2^2$. $F=\frac{11.378}{10.955}=1.039$ with $(9,11)$ df.</li>
<li>$F_{0.05}(9,11)=2.90$ (slide: 2.91). $1.039&lt;2.90$: accept $H_0$.</li></ol>
<p class="ans">Answer: $F=1.04$; the populations may be taken to have the same variance.</p></div>

<div class="wex"><p class="lab">Worked example 5 (from your class slides: s.d.s given directly)</p>
<p class="q">The mean diameters of rivets made by firms A and B are practically the same, but the s.d.s may differ. For 22 rivets from A the s.d. is 2.9 mm; for 16 rivets from B it is 3.8 mm. Test whether the products of A have the same variability as those of B.</p>
<p class="sol">Solution</p>
<ol><li>Convert using $n s^2=(n-1)S^2$: $S_A^2=\frac{22(2.9)^2}{21}=8.8105$, $S_B^2=\frac{16(3.8)^2}{15}=15.4027$.</li>
<li>Larger on top: $F=\frac{15.4027}{8.8105}=1.748$ with $(\nu_1,\nu_2)=(15,21)$.</li>
<li>Standard table: $F_{0.05}(15,21)=2.18$. $1.748&lt;2.18$: accept $H_0$.</li></ol>
<p class="ans">Answer: $F=1.75$; the two firms' rivets have the same variability.</p></div>

<div class="wex"><p class="lab">Worked example 6 (from your class slides: "same normal population" means test variances and means)</p>
<p class="q">Nicotine content (mg) of two samples of tobacco. A: 24, 27, 26, 21, 25. B: 27, 30, 28, 31, 22, 36. Can the two samples be said to come from the same normal population?</p>
<p class="sol">Solution</p>
<ol><li>Same normal population means equal variances <b>and</b> equal means, so do both tests.</li>
<li>A: $\bar{x}=24.6$, $\sum(x-\bar{x})^2=21.2$, $S_A^2=21.2/4=5.3$. B: $\bar{y}=29$, $\sum(y-\bar{y})^2=108$, $S_B^2=108/5=21.6$.</li>
<li>F-test: $F=21.6/5.3=4.075$ with $(5,4)$ df; $F_{0.05}(5,4)=6.26$. $4.075&lt;6.26$: variances equal.</li>
<li>t-test: $S^2=\frac{21.2+108}{9}=14.356$, $S=3.789$; $t=\frac{24.6-29}{3.789\sqrt{\frac15+\frac16}}=\frac{-4.4}{2.294}=-1.92$, $\nu=9$, $t_{0.025,9}=2.262$. $1.92&lt;2.262$: means equal.</li></ol>
<p class="ans">Answer: both hypotheses are accepted, so the two samples may be regarded as coming from the same normal population.</p></div>
<div class="box tip"><p class="t">Exam tip: "same population" or "same normal population"</p><p>Always do two tests: the F-test for the variances first, then (if the variances are equal) the pooled t-test for the means. Say so in one line at the start; it is the first mark.</p></div>
<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">F statistic</div><div class="bk">larger $S^2$ / smaller $S^2$ (unbiased, divisor $n-1$)</div></div>
<div class="flip"><div class="fr">df of F</div><div class="bk">(numerator sample size $-1$, denominator sample size $-1$)</div></div>
<div class="flip"><div class="fr">s.d. given with divisor $n$</div><div class="bk">$S^2=\dfrac{ns^2}{n-1}$ first</div></div>
<div class="flip"><div class="fr">$F_{0.05}(7,6)$ vs $F_{0.05}(6,7)$</div><div class="bk">4.21 vs 3.87: columns are numerator df</div></div>
<div class="flip"><div class="fr">Shape of F</div><div class="bk">positive, right-skewed, near 1 when $H_0$ holds</div></div>
<div class="flip"><div class="fr">Lower point</div><div class="bk">$F_{1-\alpha}(\nu_1,\nu_2)=1/F_\alpha(\nu_2,\nu_1)$</div></div>
<div class="flip"><div class="fr">Why before a t-test?</div><div class="bk">the pooled t-test assumes equal variances</div></div>
</div>
`,
  quiz: [
    {q: String.raw`$S_1^2=18$ ($n_1=7$), $S_2^2=6$ ($n_2=10$). The F statistic and its df are`, o: ['3 with (6, 9)', '3 with (9, 6)', '0.33 with (6, 9)', '3 with (7, 10)'], a: 0, w: 'Larger over smaller: $18/6=3$; numerator df $7-1=6$, denominator $10-1=9$.'},
    {q: 'The F-test is used to test', o: ['equality of two means', 'equality of two variances', 'independence of attributes', 'goodness of fit'], a: 1, w: 'F compares two variances: $H_0:\\sigma_1^2=\\sigma_2^2$.'},
    {q: 'A sample of 11 has s.d. 4 computed with divisor $n$. Its unbiased variance is', o: ['16', '17.6', '14.55', '1.6'], a: 1, w: String.raw`$S^2=ns^2/(n-1)=11\times16/10=17.6$.`},
    {q: String.raw`$F_{0.05}(4,12)$ from the table is`, o: ['3.26', '5.91', '2.91', '3.49'], a: 0, w: 'Row $\\nu_2=12$, column $\\nu_1=4$: 3.26.'},
    {q: 'Before a pooled two-sample t-test, the F-test checks that', o: ['the samples are paired', 'the population variances are equal', 'the samples are large', 'the means are equal'], a: 1, w: 'The pooled t-test assumes equal variances; the F-test verifies it.'},
    {q: 'In the FAT F1 Q6(a) data, $S_1^2=4.786$ ($n_1=8$) and $S_2^2=3.952$ ($n_2=7$). The df of $F$ are', o: ['(8, 7)', '(7, 6)', '(6, 7)', '(13, 1)'], a: 1, w: 'Numerator: the sample with the larger variance, $8-1=7$; denominator $7-1=6$.'},
    {q: String.raw`$F_{0.05}(7,6)=4.21$. The FAT value $F=1.21$ leads to`, o: ['rejecting $H_0$', 'accepting $H_0$', 'a need for the t table', 'a negative conclusion about the means'], a: 1, w: 'The calculated F is far below the table value, so the variances do not differ significantly.'},
    {q: 'The F distribution is', o: ['symmetric about 0', 'symmetric about 1', 'positive and right-skewed', 'defined for negative values'], a: 2, w: 'F is a ratio of two positive quantities (scaled chi-squares), so it is never negative and has a long right tail.'},
    {q: String.raw`Given $F_{0.05}(10,8)=3.35$, the lower 5% point $F_{0.95}(8,10)$ is`, o: ['3.35', '0.299', '0.05', '1.0'], a: 1, w: String.raw`$F_{0.95}(8,10)=1/F_{0.05}(10,8)=1/3.35=0.299$.`},
    {q: 'A question asks "can the two samples be regarded as drawn from the same normal population?" You should', o: ['do only a t-test', 'do only an F-test', 'do an F-test for variances and a t-test for means', 'do a chi-square test'], a: 2, w: 'The same normal population means equal variances and equal means, so both must be tested.'},
    {q: 'In the slide rivet example, $n=22$, s.d. 2.9 (given directly). The unbiased variance is', o: ['8.41', '8.81', '8.03', '2.9'], a: 1, w: String.raw`$S^2=22(2.9^2)/21=22(8.41)/21=8.81$.`},
    {q: String.raw`$F=3.344$ with (12, 9) df; $F_{0.05}=3.07$, $F_{0.025}=3.87$. Which is true?`, o: ['Significant one-sided at 5%, not significant strictly two-sided at 5%', 'Significant in both senses', 'Not significant in either sense', 'Significant two-sided only'], a: 0, w: 'The one-sided rule compares with 3.07 (reject); the exact two-sided rule uses the 2.5% point 3.87 (accept).'},
    {q: 'Spot the error: "$F=s_1/s_2=4/2=2$"', o: ['Nothing is wrong', 'F uses variances: $16/4=4$ (after making them unbiased)', 'F should be $s_2/s_1$', 'F needs the means'], a: 1, w: 'The F statistic is a ratio of variances, not standard deviations.'}
  ],
  exam: [
    {q: 'Two random samples of sizes 13 and 10 have standard deviations 3.0 and 2.5 respectively (computed with divisor $n$). Test at 5% whether the samples come from populations with the same variance.', m: 6, ans: String.raw`<ol>
<li>$H_0:\sigma_1^2=\sigma_2^2$, $H_1:\sigma_1^2\neq\sigma_2^2$.</li>
<li>Unbiased estimates: $S_1^2=\frac{13\times9}{12}=9.75$, $S_2^2=\frac{10\times6.25}{9}=6.944$.</li>
<li>$F=\frac{9.75}{6.944}=1.404$ with $(12,9)$ df.</li>
<li>$F_{0.05}(12,9)=3.07$. $1.404&lt;3.07$: accept $H_0$.</li>
<li>The population variances may be taken as equal.</li></ol>`},
    {q: 'Scores of two batches on a lab test. Batch 1: 66, 67, 75, 76, 82, 84, 88, 90, 92. Batch 2: 64, 66, 74, 78, 82, 85, 87, 92, 93, 95, 97. (a) Test the equality of variances at 5%. (b) Hence test whether the batch means differ at 5%.', m: 10, ans: String.raw`<ol>
<li>Batch 1: $n_1=9$, $\sum x=720$, $\bar{x}=80$, $\sum(x-\bar{x})^2=196+169+25+16+4+16+64+100+144=734$, $S_1^2=734/8=91.75$.</li>
<li>Batch 2: $n_2=11$, $\sum y=913$, $\bar{y}=83$, $\sum(y-\bar{y})^2=361+289+81+25+1+4+16+81+100+144+196=1298$, $S_2^2=1298/10=129.8$.</li>
<li>(a) $F=\frac{129.8}{91.75}=1.415$ with $(10,8)$ df; $F_{0.05}(10,8)=3.35$. $1.415&lt;3.35$: accept $H_0:\sigma_1^2=\sigma_2^2$.</li>
<li>(b) Pooling is valid. $S^2=\frac{734+1298}{18}=112.89$, $S=10.625$.</li>
<li>$SE=10.625\sqrt{\frac19+\frac1{11}}=10.625\times0.4495=4.776$; $t=\frac{80-83}{4.776}=-0.628$, $\nu=18$.</li>
<li>$t_{0.025,18}=2.101$; $0.628&lt;2.101$: accept $H_0:\mu_1=\mu_2$. The batches do not differ in mean or variance.</li></ol>`},
    {q: 'Two independent samples of eight and seven items respectively had the following values of the variable. Sample 1: 9, 11, 13, 11, 15, 9, 12, 14. Sample 2: 10, 12, 10, 14, 9, 8, 10. Do the two estimates of population variance differ significantly at the 5% level? (Asked in FAT F1 Nov 2026, Q6(a), 10 marks.)', m: 10, ans: String.raw`<ol>
<li>$H_0:\sigma_1^2=\sigma_2^2$, $H_1:\sigma_1^2\neq\sigma_2^2$. F-test.</li>
<li>Sample 1: $n_1=8$, $\sum x=94$, $\bar{x}=11.75$. Deviations: $-2.75,-0.75,1.25,-0.75,3.25,-2.75,0.25,2.25$; $\sum(x-\bar{x})^2=33.5$; $S_1^2=33.5/7=4.786$.</li>
<li>Sample 2: $n_2=7$, $\sum y=73$, $\bar{y}=10.4286$; $\sum y^2=785$, $\sum(y-\bar{y})^2=785-73^2/7=23.714$; $S_2^2=23.714/6=3.952$.</li>
<li>$F=\frac{4.786}{3.952}=1.211$ with $(\nu_1,\nu_2)=(7,6)$.</li>
<li>$F_{0.05}(7,6)=4.21$. $1.211&lt;4.21$: accept $H_0$.</li>
<li>The two estimates of the population variance do not differ significantly.</li></ol>`},
    {q: 'Explain the F distribution and the F-test for two variances: assumptions, statistic, degrees of freedom and decision rule. Why is the larger variance placed in the numerator?', m: 6, ans: String.raw`<ul>
<li>If $S_1^2$ and $S_2^2$ are unbiased variances of independent samples from normal populations with equal variances, $F=S_1^2/S_2^2\sim F(n_1-1,\,n_2-1)$: positive, right-skewed, mean near 1.</li>
<li>Assumptions: both populations normal, samples random and independent.</li>
<li>Statistic: $F=$ larger $S^2/$ smaller $S^2$; df $(\nu_1,\nu_2)$ = (numerator sample size $-1$, denominator sample size $-1$).</li>
<li>Decision: reject $H_0:\sigma_1^2=\sigma_2^2$ if $F&gt;F_{\alpha}(\nu_1,\nu_2)$.</li>
<li>Tables list only upper-tail points; placing the larger variance on top makes $F\ge1$, so only the upper table value is needed.</li></ul>`},
    {q: 'Latency of two content delivery networks: CDN P, 13 requests, unbiased s.d. 6.4 ms; CDN Q, 10 requests, unbiased s.d. 3.5 ms. (a) Test at 5% whether CDN P is more variable than CDN Q. (b) Would the conclusion change if the question asked only whether the variances differ, using an exact two-sided 5% test? Comment.', m: 8, ans: String.raw`<ol>
<li>$F=\frac{6.4^2}{3.5^2}=\frac{40.96}{12.25}=3.344$, df $(12,9)$. [3 marks]</li>
<li>(a) $H_0:\sigma_P^2=\sigma_Q^2$, $H_1:\sigma_P^2&gt;\sigma_Q^2$. $F_{0.05}(12,9)=3.07$; $3.344&gt;3.07$: reject $H_0$. CDN P is significantly more variable. [3 marks]</li>
<li>(b) Two-sided at 5% uses the upper 2.5% point $F_{0.025}(12,9)=3.87$; $3.344&lt;3.87$: accept $H_0$. The answer depends on whether the question is one- or two-sided; state the convention used. [2 marks]</li></ol>`},
    {q: 'Two random samples drawn from two normal populations are: Sample I: 20, 16, 26, 27, 23, 22, 18, 24, 25, 19. Sample II: 27, 33, 42, 35, 32, 34, 38, 28, 41, 43, 30, 37. Obtain estimates of the variances of the populations and test whether the two populations have the same variance at 5%.', m: 10, ans: String.raw`<ol>
<li>Sample I: $n_1=10$, $\bar x=22$, $\sum(x-\bar x)^2=120$, $S_1^2=120/9=13.33$. [3 marks]</li>
<li>Sample II: $n_2=12$, $\bar y=35$, $\sum(y-\bar y)^2=314$, $S_2^2=314/11=28.55$. [3 marks]</li>
<li>$H_0:\sigma_1^2=\sigma_2^2$. $F=\frac{28.55}{13.33}=2.141$ with $(\nu_1,\nu_2)=(11,9)$. [2 marks]</li>
<li>$F_{0.05}(11,9)=3.10$. $2.141&lt;3.10$: accept $H_0$. The populations may be taken to have the same variance (so the pooled t-test of lesson m3-4 on these data is justified). [2 marks]</li></ol>`},
    {q: '(a) Show that if $F\\sim F(\\nu_1,\\nu_2)$ then $1/F\\sim F(\\nu_2,\\nu_1)$. (b) Given $F_{0.05}(10,8)=3.35$, find the lower 5% point $F_{0.95}(8,10)$. (c) State the assumptions of the F-test for two variances.', m: 6, ans: String.raw`<ol>
<li>(a) $F=\dfrac{U/\nu_1}{V/\nu_2}$ with independent chi-squares $U,V$. Then $\dfrac1F=\dfrac{V/\nu_2}{U/\nu_1}$, which is the same construction with the roles swapped, so $1/F\sim F(\nu_2,\nu_1)$. [2 marks]</li>
<li>(b) $P(F\le c)=0.05$ with $F\sim F(8,10)$ means $P(1/F\ge1/c)=0.05$ with $1/F\sim F(10,8)$, so $1/c=3.35$ and $c=0.299$. [2 marks]</li>
<li>(c) Both populations normal; the two samples random and independent; the variances estimated with divisor $n-1$. [2 marks]</li></ol>`}
  ]
});

COURSE.lessons.push({
  id: 'm3-7',
  mod: 3,
  title: 'Chi-square test: goodness of fit and independence of attributes',
  min: 40,
  hy: true,
  html: String.raw`
<p class="lead">The chi-square test compares observed counts with the counts a hypothesis predicts. It answers two kinds of question: does the data follow a given distribution (goodness of fit), and are two classifications related (independence)?</p>

<h2>1. The statistic</h2>
<div class="box formula"><p class="t">Formula: the chi-square statistic</p>
$$\chi^2=\sum\frac{(O_i-E_i)^2}{E_i}$$
<p>$O_i$ = observed frequency, $E_i$ = expected frequency under $H_0$, with $\sum O_i=\sum E_i=N$. Large $\chi^2$ means poor agreement. <b>Decision:</b> reject $H_0$ if $\chi^2_{\text{cal}}&gt;\chi^2_{\alpha}(\nu)$ (always a right-tailed test).</p></div>
<div class="box def"><p class="t">Definitions</p><ul><li><b>Goodness of fit</b>: one classification; do the observed class frequencies agree with those a stated distribution (uniform, ratio, binomial, Poisson, normal) predicts?</li><li><b>Attribute</b>: a qualitative characteristic (colour, language, opinion). <b>Contingency table</b>: counts cross-classified by two attributes.</li><li><b>Independence</b>: the distribution of one attribute is the same in every class of the other, so $P(A_i\cap B_j)=P(A_i)P(B_j)$; this gives $E_{ij}=R_iC_j/N$.</li></ul></div>
<svg class="fig" viewBox="0 0 460 215" role="img" aria-label="Chi-square density curves for 1, 3 and 5 degrees of freedom; for 5 df the right tail beyond 11.07 is shaded red."><polyline points="41.5,43.0 44.9,66.0 48.2,82.6 51.5,95.4 54.8,105.6 58.1,113.9 61.5,120.8 64.8,126.7 68.1,131.7 71.4,136.1 74.7,139.9 78.1,143.3 81.4,146.3 84.7,148.9 88.0,151.2 91.3,153.3 94.7,155.2 98.0,156.9 101.3,158.5 104.6,159.8 107.9,161.1 111.3,162.2 114.6,163.3 117.9,164.2 121.2,165.1 124.5,165.9 127.9,166.6 131.2,167.3 134.5,167.9 137.8,168.4 141.1,168.9 144.5,169.4 147.8,169.8 151.1,170.2 154.4,170.6 157.8,170.9 161.1,171.2 164.4,171.5 167.7,171.7 171.0,172.0 174.4,172.2 177.7,172.4 181.0,172.6 184.3,172.8 187.6,172.9 191.0,173.1 194.3,173.2 197.6,173.4 200.9,173.5 204.2,173.6 207.6,173.7 210.9,173.8 214.2,173.9 217.5,173.9 220.8,174.0 224.2,174.1 227.5,174.2 230.8,174.2 234.1,174.3 237.4,174.3 240.8,174.4 244.1,174.4 247.4,174.5 250.7,174.5 254.0,174.5 257.4,174.6 260.7,174.6 264.0,174.6 267.3,174.6 270.7,174.7 274.0,174.7 277.3,174.7 280.6,174.7 283.9,174.8 287.3,174.8 290.6,174.8 293.9,174.8 297.2,174.8 300.5,174.8 303.9,174.8 307.2,174.8 310.5,174.9 313.8,174.9 317.1,174.9 320.5,174.9 323.8,174.9 327.1,174.9 330.4,174.9 333.7,174.9 337.1,174.9 340.4,174.9 343.7,174.9 347.0,174.9 350.3,174.9 353.7,174.9 357.0,174.9 360.3,175.0 363.6,175.0 366.9,175.0 370.3,175.0 373.6,175.0 376.9,175.0 380.2,175.0 383.6,175.0 386.9,175.0 390.2,175.0 393.5,175.0 396.8,175.0 400.2,175.0 403.5,175.0 406.8,175.0 410.1,175.0 413.4,175.0 416.8,175.0 420.1,175.0 423.4,175.0 426.7,175.0 430.0,175.0 433.4,175.0 436.7,175.0 440.0,175.0" fill="none" class="s-blue" stroke-width="2"/><text x="63.3" y="58.2" text-anchor="start" font-size="11" class="t-blue">1 df</text><polyline points="30.0,150.8 33.4,137.1 36.8,124.9 40.2,117.6 43.7,113.0 47.1,110.1 50.5,108.5 53.9,107.8 57.3,107.8 60.8,108.3 64.2,109.3 67.6,110.5 71.0,112.0 74.4,113.6 77.8,115.4 81.2,117.3 84.7,119.3 88.1,121.2 91.5,123.3 94.9,125.3 98.3,127.3 101.8,129.2 105.2,131.2 108.6,133.1 112.0,134.9 115.4,136.8 118.8,138.5 122.2,140.2 125.7,141.9 129.1,143.5 132.5,145.0 135.9,146.5 139.3,147.9 142.8,149.2 146.2,150.5 149.6,151.8 153.0,153.0 156.4,154.1 159.8,155.2 163.2,156.2 166.7,157.2 170.1,158.1 173.5,159.0 176.9,159.9 180.3,160.7 183.8,161.5 187.2,162.2 190.6,162.9 194.0,163.6 197.4,164.2 200.8,164.8 204.2,165.3 207.7,165.9 211.1,166.4 214.5,166.9 217.9,167.3 221.3,167.8 224.8,168.2 228.2,168.5 231.6,168.9 235.0,169.3 238.4,169.6 241.8,169.9 245.2,170.2 248.7,170.5 252.1,170.7 255.5,171.0 258.9,171.2 262.3,171.4 265.8,171.6 269.2,171.8 272.6,172.0 276.0,172.2 279.4,172.3 282.8,172.5 286.2,172.6 289.7,172.8 293.1,172.9 296.5,173.0 299.9,173.1 303.3,173.3 306.8,173.4 310.2,173.5 313.6,173.5 317.0,173.6 320.4,173.7 323.8,173.8 327.2,173.9 330.7,173.9 334.1,174.0 337.5,174.0 340.9,174.1 344.3,174.2 347.8,174.2 351.2,174.3 354.6,174.3 358.0,174.3 361.4,174.4 364.8,174.4 368.2,174.5 371.7,174.5 375.1,174.5 378.5,174.5 381.9,174.6 385.3,174.6 388.8,174.6 392.2,174.6 395.6,174.7 399.0,174.7 402.4,174.7 405.8,174.7 409.2,174.7 412.7,174.8 416.1,174.8 419.5,174.8 422.9,174.8 426.3,174.8 429.8,174.8 433.2,174.8 436.6,174.8 440.0,174.9" fill="none" class="s-purple" stroke-width="2"/><text x="122.2" y="119.4" text-anchor="start" font-size="11" class="t-purple">3 df</text><polyline points="30.0,174.6 33.4,173.3 36.8,170.5 40.2,167.3 43.7,164.0 47.1,160.6 50.5,157.3 53.9,154.1 57.3,151.1 60.8,148.3 64.2,145.8 67.6,143.5 71.0,141.4 74.4,139.5 77.8,137.9 81.2,136.5 84.7,135.4 88.1,134.4 91.5,133.6 94.9,133.0 98.3,132.6 101.8,132.3 105.2,132.2 108.6,132.2 112.0,132.3 115.4,132.5 118.8,132.8 122.2,133.3 125.7,133.8 129.1,134.3 132.5,135.0 135.9,135.7 139.3,136.4 142.8,137.2 146.2,138.0 149.6,138.9 153.0,139.7 156.4,140.6 159.8,141.5 163.2,142.4 166.7,143.4 170.1,144.3 173.5,145.2 176.9,146.1 180.3,147.0 183.8,147.9 187.2,148.8 190.6,149.7 194.0,150.6 197.4,151.5 200.8,152.3 204.2,153.1 207.7,153.9 211.1,154.7 214.5,155.5 217.9,156.2 221.3,157.0 224.8,157.7 228.2,158.4 231.6,159.0 235.0,159.7 238.4,160.3 241.8,160.9 245.2,161.5 248.7,162.1 252.1,162.6 255.5,163.2 258.9,163.7 262.3,164.2 265.8,164.6 269.2,165.1 272.6,165.5 276.0,166.0 279.4,166.4 282.8,166.7 286.2,167.1 289.7,167.5 293.1,167.8 296.5,168.2 299.9,168.5 303.3,168.8 306.8,169.1 310.2,169.4 313.6,169.6 317.0,169.9 320.4,170.1 323.8,170.4 327.2,170.6 330.7,170.8 334.1,171.0 337.5,171.2 340.9,171.4 344.3,171.6 347.8,171.7 351.2,171.9 354.6,172.0 358.0,172.2 361.4,172.3 364.8,172.5 368.2,172.6 371.7,172.7 375.1,172.8 378.5,172.9 381.9,173.0 385.3,173.1 388.8,173.2 392.2,173.3 395.6,173.4 399.0,173.5 402.4,173.6 405.8,173.6 409.2,173.7 412.7,173.8 416.1,173.8 419.5,173.9 422.9,174.0 426.3,174.0 429.8,174.1 433.2,174.1 436.6,174.2 440.0,174.2" fill="none" class="s-teal" stroke-width="2"/><text x="214.5" y="137.5" text-anchor="start" font-size="11" class="t-teal">5 df</text><polygon points="313.7,175.0 313.7,169.6 315.8,169.8 317.9,169.9 320.0,170.1 322.1,170.2 324.2,170.4 326.3,170.5 328.4,170.7 330.5,170.8 332.6,170.9 334.7,171.0 336.8,171.2 338.9,171.3 341.0,171.4 343.1,171.5 345.3,171.6 347.4,171.7 349.5,171.8 351.6,171.9 353.7,172.0 355.8,172.1 357.9,172.2 360.0,172.3 362.1,172.4 364.2,172.4 366.3,172.5 368.4,172.6 370.5,172.7 372.6,172.7 374.7,172.8 376.8,172.9 378.9,172.9 381.0,173.0 383.2,173.1 385.3,173.1 387.4,173.2 389.5,173.3 391.6,173.3 393.7,173.4 395.8,173.4 397.9,173.5 400.0,173.5 402.1,173.6 404.2,173.6 406.3,173.7 408.4,173.7 410.5,173.7 412.6,173.8 414.7,173.8 416.8,173.9 418.9,173.9 421.1,173.9 423.2,174.0 425.3,174.0 427.4,174.0 429.5,174.1 431.6,174.1 433.7,174.1 435.8,174.2 437.9,174.2 440.0,174.2 440.0,175.0" class="d-red" fill-opacity="0.55"/><line x1="20" y1="175.0" x2="450" y2="175.0" stroke="currentColor"/><line x1="313.7" y1="139.6" x2="313.7" y2="180.0" class="s-red" stroke-width="1.5"/><text x="313.7" y="192.0" text-anchor="middle" font-size="11" class="t-red">11.07</text><text x="30.0" y="192.0" text-anchor="middle" font-size="11" class="t-mute">0</text><text x="132.5" y="192.0" text-anchor="middle" font-size="11" class="t-mute">4</text><text x="235.0" y="192.0" text-anchor="middle" font-size="11" class="t-mute">8</text><text x="440.0" y="192.0" text-anchor="middle" font-size="11" class="t-mute">16</text><text x="370.8" y="158.3" text-anchor="middle" font-size="11" class="t-red">5% tail (5 df)</text><text x="20" y="16" font-size="12" class="t-acc">Chi-square curves: right-skewed, mean = df; test is always right-tailed</text><text x="20" y="209" font-size="11" class="t-mute">as df grows the curve moves right and spreads out</text></svg>
<p><b>Conditions:</b> observations independent; $N$ reasonably large (at least 50); every $E_i\ge5$. If some $E_i&lt;5$, <b>pool</b> that class with its neighbour before computing, and reduce the number of classes accordingly. Work with frequencies, never percentages.</p>

<h2>2. Goodness of fit</h2>
<div class="box formula"><p class="t">Degrees of freedom for goodness of fit</p>
$$\nu=k-1-m$$
<p>$k$ = number of classes after pooling, $m$ = number of parameters estimated from the data (0 if the distribution is fully given; 1 for Poisson with $\lambda=\bar{x}$; 1 for binomial with $p$ estimated; 2 for normal with $\mu,\sigma$ estimated).</p>
<p>Your slides state this as: data in $n$ classes, df $=n-1$; binomial fit $n-1$; Poisson fit $n-2$; normal fit $n-3$. These are the cases $m=0$ (binomial with $p$ given), $m=1$ (Poisson, $\lambda$ from data) and $m=2$ (normal, $\mu$ and $\sigma$ from data). If $p$ of a binomial is estimated from the data, use $n-2$.</p></div>
<h3>Critical values of chi-square</h3>
<div class="tw"><table>
<tr><th>df $\nu$</th><th>$\chi^2_{0.05}$</th><th>$\chi^2_{0.01}$</th></tr>
<tr><td>1</td><td>3.841</td><td>6.635</td></tr>
<tr><td>2</td><td>5.991</td><td>9.210</td></tr>
<tr><td>3</td><td>7.815</td><td>11.345</td></tr>
<tr><td>4</td><td>9.488</td><td>13.277</td></tr>
<tr><td>5</td><td>11.070</td><td>15.086</td></tr>
<tr><td>6</td><td>12.592</td><td>16.812</td></tr>
<tr><td>7</td><td>14.067</td><td>18.475</td></tr>
<tr><td>8</td><td>15.507</td><td>20.090</td></tr>
<tr><td>9</td><td>16.919</td><td>21.666</td></tr>
<tr><td>10</td><td>18.307</td><td>23.209</td></tr>
<tr><td>11</td><td>19.675</td><td>24.725</td></tr>
<tr><td>12</td><td>21.026</td><td>26.217</td></tr>
<tr><td>15</td><td>24.996</td><td>30.578</td></tr>
<tr><td>20</td><td>31.410</td><td>37.566</td></tr>
<tr><td>25</td><td>37.652</td><td>44.314</td></tr>
<tr><td>30</td><td>43.773</td><td>50.892</td></tr>
</table></div>

<div class="wex"><p class="lab">Worked example 1 (uniform: is a die fair?)</p>
<p class="q">A die is thrown 120 times: faces 1 to 6 appear 25, 17, 15, 23, 24, 16 times. Is the die fair at 5%?</p>
<p class="sol">Solution</p>
<ol><li>$H_0$: die is fair, $E_i=120/6=20$ each.</li>
<li>$(O-E)^2/E$: $25/20,\ 9/20,\ 25/20,\ 9/20,\ 16/20,\ 16/20$ = 1.25, 0.45, 1.25, 0.45, 0.80, 0.80.</li>
<li>$\chi^2=5.00$, $\nu=6-1=5$, $\chi^2_{0.05}(5)=11.07$.</li>
<li>$5.00&lt;11.07$: accept $H_0$.</li></ol>
<p class="ans">Answer: the die may be regarded as fair.</p></div>

<div class="wex"><p class="lab">Worked example 2 (a given ratio)</p>
<p class="q">A QA team expects bugs to fall into UI, logic, performance and security categories in the ratio 4 : 3 : 2 : 1. Of 200 bugs, the counts were 95, 68, 25, 12. Does the data support the expected ratio at 5%?</p>
<p class="sol">Solution</p>
<ol><li>$E$: $200\times\frac{4}{10}=80$, 60, 40, 20.</li>
<li>$\frac{(95-80)^2}{80}=2.8125$, $\frac{(68-60)^2}{60}=1.0667$, $\frac{(25-40)^2}{40}=5.625$, $\frac{(12-20)^2}{20}=3.2$.</li>
<li>$\chi^2=12.70$, $\nu=4-1=3$, $\chi^2_{0.05}(3)=7.815$.</li>
<li>$12.70&gt;7.815$: reject $H_0$.</li></ol>
<p class="ans">Answer: the bug distribution does not follow 4 : 3 : 2 : 1 (too many UI bugs, too few performance bugs).</p></div>

<div class="wex"><p class="lab">Worked example 3 (fitting a Poisson distribution)</p>
<p class="q">Number of defects found per module in 200 modules: 0 defects: 109, 1: 65, 2: 22, 3: 3, 4: 1. Fit a Poisson distribution and test the goodness of fit at 5%.</p>
<p class="sol">Solution</p>
<ol><li>$\bar{x}=\frac{0+65+44+9+4}{200}=\frac{122}{200}=0.61=\lambda$ (one parameter estimated).</li>
<li>$P(x)=e^{-0.61}0.61^x/x!$ with $e^{-0.61}=0.5434$. $E=200P(x)$: 108.67, 66.29, 20.22, 4.11, 0.71.</li>
<li>Last two expected values are below 5: pool $x\ge2$. Classes: O = 109, 65, 26; E = 108.67, 66.29, 25.04.</li>
<li>$\chi^2=\frac{0.33^2}{108.67}+\frac{1.29^2}{66.29}+\frac{0.96^2}{25.04}=0.001+0.025+0.037=0.063$.</li>
<li>$\nu=3-1-1=1$, $\chi^2_{0.05}(1)=3.841$. $0.063&lt;3.841$: accept $H_0$.</li></ol>
<p class="ans">Answer: the Poisson distribution with $\lambda=0.61$ fits the defect counts very well.</p></div>

<div class="wex"><p class="lab">Worked example 3A (from your class slides: uniform distribution)</p>
<p class="q">Aircraft accidents on the days of a week: Mon 14, Tue 18, Wed 12, Thu 11, Fri 15, Sat 14. Test whether accidents are uniformly distributed over the week.</p>
<p class="sol">Solution</p>
<ol><li>$H_0$: accidents are uniform. Total 84, so $E=84/6=14$ for each day.</li>
<li>$(O-E)^2/E$: $0,\ 16/14,\ 4/14,\ 9/14,\ 1/14,\ 0$ $=0,\ 1.143,\ 0.286,\ 0.643,\ 0.071,\ 0$.</li>
<li>$\chi^2=2.143$, $\nu=6-1=5$, $\chi^2_{0.05}(5)=11.07$. $2.143&lt;11.07$: accept $H_0$.</li></ol>
<p class="ans">Answer: the accidents are uniformly distributed over the week.</p></div>

<div class="wex"><p class="lab">Worked example 3B (from your class slides: a given ratio)</p>
<p class="q">Of 500 students, 220 failed, 170 got third class, 90 second class and 20 first class. Do these figures agree with the general result ratio 4 : 3 : 2 : 1?</p>
<p class="sol">Solution</p>
<ol><li>$E$: $500\times\frac{4}{10}=200$, $150$, $100$, $50$.</li>
<li>$(O-E)^2/E$: $\frac{400}{200}=2.000$, $\frac{400}{150}=2.667$, $\frac{100}{100}=1.000$, $\frac{900}{50}=18.000$.</li>
<li>$\chi^2=23.667$, $\nu=3$, $\chi^2_{0.05}(3)=7.815$. $23.667&gt;7.815$: reject $H_0$.</li></ol>
<p class="ans">Answer: the results do not agree with the 4 : 3 : 2 : 1 ratio (far too few first classes).</p></div>

<svg class="fig" viewBox="0 0 460 230" role="img" aria-label="Bar chart of exam results: observed failed 220, third 170, second 90, first 20 against expected 200, 150, 100, 50; the first-class bar shows the largest gap."><text x="10" y="16" font-size="12" class="t-acc">Worked example 3B: observed (solid) versus expected 4 : 3 : 2 : 1 (outline)</text><rect x="50" y="50.8" width="34" height="119.2" class="d-blue" fill-opacity="0.75"/><rect x="88" y="61.7" width="34" height="108.3" class="s-amber f-amber" stroke-width="2"/><text x="67" y="46.8" text-anchor="middle" font-size="10" class="t-blue">220</text><text x="105" y="57.7" text-anchor="middle" font-size="10" class="t-amber">200</text><text x="86" y="186" text-anchor="middle" font-size="11" fill="currentColor">Failed</text><text x="86" y="202" text-anchor="middle" font-size="11" class="t-mute">2</text><rect x="150" y="77.9" width="34" height="92.1" class="d-blue" fill-opacity="0.75"/><rect x="188" y="88.8" width="34" height="81.2" class="s-amber f-amber" stroke-width="2"/><text x="167" y="73.9" text-anchor="middle" font-size="10" class="t-blue">170</text><text x="205" y="84.8" text-anchor="middle" font-size="10" class="t-amber">150</text><text x="186" y="186" text-anchor="middle" font-size="11" fill="currentColor">Third</text><text x="186" y="202" text-anchor="middle" font-size="11" class="t-mute">2.667</text><rect x="250" y="121.2" width="34" height="48.8" class="d-blue" fill-opacity="0.75"/><rect x="288" y="115.8" width="34" height="54.2" class="s-amber f-amber" stroke-width="2"/><text x="267" y="117.2" text-anchor="middle" font-size="10" class="t-blue">90</text><text x="305" y="111.8" text-anchor="middle" font-size="10" class="t-amber">100</text><text x="286" y="186" text-anchor="middle" font-size="11" fill="currentColor">Second</text><text x="286" y="202" text-anchor="middle" font-size="11" class="t-mute">1</text><rect x="350" y="159.2" width="34" height="10.8" class="d-blue" fill-opacity="0.75"/><rect x="388" y="142.9" width="34" height="27.1" class="s-amber f-amber" stroke-width="2"/><text x="367" y="155.2" text-anchor="middle" font-size="10" class="t-blue">20</text><text x="405" y="138.9" text-anchor="middle" font-size="10" class="t-amber">50</text><text x="386" y="186" text-anchor="middle" font-size="11" fill="currentColor">First</text><text x="386" y="202" text-anchor="middle" font-size="11" class="t-red">18</text><line x1="40" y1="170" x2="440" y2="170" stroke="currentColor"/><text x="10" y="202" font-size="10" class="t-mute">(O−E)²/E</text><text x="10" y="222" font-size="11" class="t-mute">χ² = 23.67 with 3 df, far above 7.815; the "First" class alone gives 18</text></svg>
<div class="wex"><p class="lab">Worked example 3C (binomial fit with $p$ estimated)</p>
<p class="q">Four coins are tossed 150 times; the number of heads: 0: 28, 1: 62, 2: 46, 3: 10, 4: 4. Fit a binomial distribution (estimating $p$ from the data) and test the fit at 5%.</p>
<p class="sol">Solution</p>
<ol><li>$\bar x=\dfrac{0+62+92+30+16}{150}=\dfrac{200}{150}=1.3333=np$, so $\hat p=1.3333/4=1/3$, $\hat q=2/3$.</li>
<li>$E(x)=150\binom4x(1/3)^x(2/3)^{4-x}$: 29.63, 59.26, 44.44, 14.81, 1.85.</li>
<li>$E(4)=1.85&lt;5$: pool $x=3,4$. O: 28, 62, 46, 14; E: 29.63, 59.26, 44.44, 16.67.</li>
<li>$\chi^2=0.0896+0.1268+0.0544+0.4267=0.698$.</li>
<li>$\nu=k-1-m=4-1-1=2$ (4 classes after pooling, $p$ estimated). $\chi^2_{0.05}(2)=5.991$. $0.698&lt;5.991$: accept $H_0$.</li></ol>
<p class="ans">Answer: a binomial distribution with $p=1/3$ fits well. Had $p=1/2$ been given (fair coins), the df would be $4-1=3$.</p></div>
<h2>3. Independence of attributes (contingency tables)</h2>
<div class="box formula"><p class="t">Formulas: $r\times c$ contingency table</p>
$$E_{ij}=\frac{(\text{row } i\text{ total})\times(\text{column } j\text{ total})}{N},\qquad \nu=(r-1)(c-1)$$
<p>$H_0$: the two attributes are independent. Reject if $\chi^2&gt;\chi^2_{\alpha}(\nu)$.</p>
<p>Shortcut for a $2\times2$ table $\begin{pmatrix}a&amp;b\\c&amp;d\end{pmatrix}$: $\chi^2=\dfrac{N(ad-bc)^2}{(a+b)(c+d)(a+c)(b+d)}$, $\nu=1$. If an expected cell is below 5, use Yates's correction: replace $|ad-bc|$ by $|ad-bc|-N/2$.</p></div>


<div class="box exam"><p class="t">Asked in CAT-2 F1 2026-27 Q5, CAT-2 F2 2026-27 Q5 and FAT F1 Nov 2026 Q6(b)</p>
<p>A 10-mark independence test appeared in all three papers: two machines and defectives ($2\times2$), programming language and performance ($3\times3$, at 1%), and sex and attitude to a proposal ($2\times3$, with a table you must first complete). All three are solved in the exam questions below, and drawn as tinted grids here.</p></div>
<h3>Click through: CAT-2 F1 Q5 ($2\times2$)</h3>
<div class="steps">
<div class="st"><b>Hypotheses.</b> $H_0$: performance (defective or not) is independent of the machine, i.e. the machines perform alike. $H_1$: they differ.</div>
<div class="st"><b>Totals.</b> Rows: A $375+17=392$, B $450+22=472$. Columns: non-defective $825$, defective $39$. $N=864$.</div>
<div class="st"><b>Expected.</b> $E=\dfrac{RC}{N}$: $\dfrac{392\times825}{864}=374.31$, $\dfrac{392\times39}{864}=17.69$, $\dfrac{472\times825}{864}=450.69$, $\dfrac{472\times39}{864}=21.31$. All exceed 5.</div>
<div class="st"><b>Statistic.</b> Every $|O-E|=0.69$: $\chi^2=0.69^2\left(\frac{1}{374.31}+\frac{1}{17.69}+\frac{1}{450.69}+\frac{1}{21.31}\right)=0.052$. Shortcut check: $\dfrac{864(375\cdot22-17\cdot450)^2}{392\cdot472\cdot825\cdot39}=0.052$.</div>
<div class="st"><b>df and table.</b> $\nu=(2-1)(2-1)=1$; $\chi^2_{0.05}(1)=3.841$.</div>
<div class="st"><b>Decision.</b> $0.052&lt;3.841$: accept $H_0$. The two machines do not differ significantly in performance (defective rates 4.3% and 4.7%).</div>
</div>
<svg class="fig" viewBox="0 0 460 218" role="img" aria-label="Two by two table of machine against defective status; every observed count is within 0.7 of its expected count, so all cells are pale."><text x="10" y="16" font-size="12" class="t-acc">CAT-2 F1 Q5: observed (expected) are almost equal everywhere</text><text x="180" y="52" text-anchor="middle" font-size="11" class="t-blue">Non-defective</text><text x="300" y="52" text-anchor="middle" font-size="11" class="t-blue">Defective</text><text x="395" y="52" text-anchor="middle" font-size="11" class="t-mute">Total</text><text x="14" y="88" font-size="11" class="t-purple">Machine A</text><rect x="122" y="66" width="116" height="36" rx="4" class="d-blue" fill-opacity="0.12"/><rect x="122" y="66" width="116" height="36" rx="4" fill="none" class="s-gray" stroke-width="1"/><text x="180" y="89" text-anchor="middle" font-size="13" fill="currentColor"><tspan font-weight="bold">375</tspan><tspan font-size="10" class="t-mute"> (374.31)</tspan></text><rect x="242" y="66" width="116" height="36" rx="4" class="d-red" fill-opacity="0.12"/><rect x="242" y="66" width="116" height="36" rx="4" fill="none" class="s-gray" stroke-width="1"/><text x="300" y="89" text-anchor="middle" font-size="13" fill="currentColor"><tspan font-weight="bold">17</tspan><tspan font-size="10" class="t-mute"> (17.69)</tspan></text><text x="395" y="89" text-anchor="middle" font-size="12" class="t-mute">392</text><text x="14" y="128" font-size="11" class="t-purple">Machine B</text><rect x="122" y="106" width="116" height="36" rx="4" class="d-red" fill-opacity="0.12"/><rect x="122" y="106" width="116" height="36" rx="4" fill="none" class="s-gray" stroke-width="1"/><text x="180" y="129" text-anchor="middle" font-size="13" fill="currentColor"><tspan font-weight="bold">450</tspan><tspan font-size="10" class="t-mute"> (450.69)</tspan></text><rect x="242" y="106" width="116" height="36" rx="4" class="d-blue" fill-opacity="0.12"/><rect x="242" y="106" width="116" height="36" rx="4" fill="none" class="s-gray" stroke-width="1"/><text x="300" y="129" text-anchor="middle" font-size="13" fill="currentColor"><tspan font-weight="bold">22</tspan><tspan font-size="10" class="t-mute"> (21.31)</tspan></text><text x="395" y="129" text-anchor="middle" font-size="12" class="t-mute">472</text><text x="14" y="168" font-size="11" class="t-mute">Total</text><text x="180" y="168" text-anchor="middle" font-size="12" class="t-mute">825</text><text x="300" y="168" text-anchor="middle" font-size="12" class="t-mute">39</text><text x="395" y="168" text-anchor="middle" font-size="12" class="t-acc">N = 864</text><text x="10" y="210" font-size="11" class="t-mute">χ² = 0.052, df = 1: no difference between the machines (tint scaled to 3.841)</text></svg><svg class="fig" viewBox="0 0 470 258" role="img" aria-label="Three by three contingency table of programming language against performance level, cells tinted by their contribution to chi-square; the Python-High cell (30 against 36) is the darkest red."><text x="10" y="16" font-size="12" class="t-acc">CAT-2 F2 Q5: O (E); blue O &gt; E, red O &lt; E, darker = larger (O−E)²/E</text><text x="165" y="52" text-anchor="middle" font-size="11" class="t-blue">High</text><text x="255" y="52" text-anchor="middle" font-size="11" class="t-blue">Medium</text><text x="345" y="52" text-anchor="middle" font-size="11" class="t-blue">Low</text><text x="425" y="52" text-anchor="middle" font-size="11" class="t-mute">Total</text><text x="14" y="88" font-size="11" class="t-purple">Python</text><rect x="122" y="66" width="86" height="36" rx="4" class="d-red" fill-opacity="0.72"/><rect x="122" y="66" width="86" height="36" rx="4" fill="none" class="s-gray" stroke-width="1"/><text x="165" y="89" text-anchor="middle" font-size="13" fill="currentColor"><tspan font-weight="bold">30</tspan><tspan font-size="10" class="t-mute"> (36)</tspan></text><rect x="212" y="66" width="86" height="36" rx="4" class="d-blue" fill-opacity="0.62"/><rect x="212" y="66" width="86" height="36" rx="4" fill="none" class="s-gray" stroke-width="1"/><text x="255" y="89" text-anchor="middle" font-size="13" fill="currentColor"><tspan font-weight="bold">35</tspan><tspan font-size="10" class="t-mute"> (30)</tspan></text><rect x="302" y="66" width="86" height="36" rx="4" class="d-blue" fill-opacity="0.16"/><rect x="302" y="66" width="86" height="36" rx="4" fill="none" class="s-gray" stroke-width="1"/><text x="345" y="89" text-anchor="middle" font-size="13" fill="currentColor"><tspan font-weight="bold">15</tspan><tspan font-size="10" class="t-mute"> (14)</tspan></text><text x="425" y="89" text-anchor="middle" font-size="12" class="t-mute">80</text><text x="14" y="128" font-size="11" class="t-purple">JavaScript</text><rect x="122" y="106" width="86" height="36" rx="4" class="d-blue" fill-opacity="0.35"/><rect x="122" y="106" width="86" height="36" rx="4" fill="none" class="s-gray" stroke-width="1"/><text x="165" y="129" text-anchor="middle" font-size="13" fill="currentColor"><tspan font-weight="bold">35</tspan><tspan font-size="10" class="t-mute"> (31.5)</tspan></text><rect x="212" y="106" width="86" height="36" rx="4" class="d-red" fill-opacity="0.16"/><rect x="212" y="106" width="86" height="36" rx="4" fill="none" class="s-gray" stroke-width="1"/><text x="255" y="129" text-anchor="middle" font-size="13" fill="currentColor"><tspan font-weight="bold">25</tspan><tspan font-size="10" class="t-mute"> (26.25)</tspan></text><rect x="302" y="106" width="86" height="36" rx="4" class="d-red" fill-opacity="0.37"/><rect x="302" y="106" width="86" height="36" rx="4" fill="none" class="s-gray" stroke-width="1"/><text x="345" y="129" text-anchor="middle" font-size="13" fill="currentColor"><tspan font-weight="bold">10</tspan><tspan font-size="10" class="t-mute"> (12.25)</tspan></text><text x="425" y="129" text-anchor="middle" font-size="12" class="t-mute">70</text><text x="14" y="168" font-size="11" class="t-purple">Rust</text><rect x="122" y="146" width="86" height="36" rx="4" class="d-blue" fill-opacity="0.29"/><rect x="122" y="146" width="86" height="36" rx="4" fill="none" class="s-gray" stroke-width="1"/><text x="165" y="169" text-anchor="middle" font-size="13" fill="currentColor"><tspan font-weight="bold">25</tspan><tspan font-size="10" class="t-mute"> (22.5)</tspan></text><rect x="212" y="146" width="86" height="36" rx="4" class="d-red" fill-opacity="0.57"/><rect x="212" y="146" width="86" height="36" rx="4" fill="none" class="s-gray" stroke-width="1"/><text x="255" y="169" text-anchor="middle" font-size="13" fill="currentColor"><tspan font-weight="bold">15</tspan><tspan font-size="10" class="t-mute"> (18.75)</tspan></text><rect x="302" y="146" width="86" height="36" rx="4" class="d-blue" fill-opacity="0.23"/><rect x="302" y="146" width="86" height="36" rx="4" fill="none" class="s-gray" stroke-width="1"/><text x="345" y="169" text-anchor="middle" font-size="13" fill="currentColor"><tspan font-weight="bold">10</tspan><tspan font-size="10" class="t-mute"> (8.75)</tspan></text><text x="425" y="169" text-anchor="middle" font-size="12" class="t-mute">50</text><text x="14" y="208" font-size="11" class="t-mute">Total</text><text x="165" y="208" text-anchor="middle" font-size="12" class="t-mute">90</text><text x="255" y="208" text-anchor="middle" font-size="12" class="t-mute">75</text><text x="345" y="208" text-anchor="middle" font-size="12" class="t-mute">35</text><text x="425" y="208" text-anchor="middle" font-size="12" class="t-acc">N = 200</text><text x="10" y="250" font-size="11" class="t-mute">χ² = 3.973, df = 4, 1% point 13.277: no association</text></svg><svg class="fig" viewBox="0 0 485 218" role="img" aria-label="Two by three table of sex against attitude with observed and expected counts; the undecided cells are darkest: men 243 against 291.3 expected, women 342 against 293.7."><text x="10" y="16" font-size="12" class="t-acc">FAT F1 Q6(b): the undecided column drives χ²</text><text x="167" y="52" text-anchor="middle" font-size="11" class="t-blue">Favour</text><text x="262" y="52" text-anchor="middle" font-size="11" class="t-blue">Opposed</text><text x="357" y="52" text-anchor="middle" font-size="11" class="t-blue">Undecided</text><text x="440" y="52" text-anchor="middle" font-size="11" class="t-mute">Total</text><text x="14" y="88" font-size="11" class="t-purple">Men</text><rect x="122" y="66" width="91" height="36" rx="4" class="d-blue" fill-opacity="0.18"/><rect x="122" y="66" width="91" height="36" rx="4" fill="none" class="s-gray" stroke-width="1"/><text x="167" y="89" text-anchor="middle" font-size="13" fill="currentColor"><tspan font-weight="bold">1154</tspan><tspan font-size="10" class="t-mute"> (1124)</tspan></text><rect x="217" y="66" width="91" height="36" rx="4" class="d-blue" fill-opacity="0.18"/><rect x="217" y="66" width="91" height="36" rx="4" fill="none" class="s-gray" stroke-width="1"/><text x="262" y="89" text-anchor="middle" font-size="13" fill="currentColor"><tspan font-weight="bold">475</tspan><tspan font-size="10" class="t-mute"> (456.67)</tspan></text><rect x="312" y="66" width="91" height="36" rx="4" class="d-red" fill-opacity="0.72"/><rect x="312" y="66" width="91" height="36" rx="4" fill="none" class="s-gray" stroke-width="1"/><text x="357" y="89" text-anchor="middle" font-size="13" fill="currentColor"><tspan font-weight="bold">243</tspan><tspan font-size="10" class="t-mute"> (291.33)</tspan></text><text x="440" y="89" text-anchor="middle" font-size="12" class="t-mute">1872</text><text x="14" y="128" font-size="11" class="t-purple">Women</text><rect x="122" y="106" width="91" height="36" rx="4" class="d-red" fill-opacity="0.18"/><rect x="122" y="106" width="91" height="36" rx="4" fill="none" class="s-gray" stroke-width="1"/><text x="167" y="129" text-anchor="middle" font-size="13" fill="currentColor"><tspan font-weight="bold">1103</tspan><tspan font-size="10" class="t-mute"> (1133)</tspan></text><rect x="217" y="106" width="91" height="36" rx="4" class="d-red" fill-opacity="0.17"/><rect x="217" y="106" width="91" height="36" rx="4" fill="none" class="s-gray" stroke-width="1"/><text x="262" y="129" text-anchor="middle" font-size="13" fill="currentColor"><tspan font-weight="bold">442</tspan><tspan font-size="10" class="t-mute"> (460.33)</tspan></text><rect x="312" y="106" width="91" height="36" rx="4" class="d-blue" fill-opacity="0.72"/><rect x="312" y="106" width="91" height="36" rx="4" fill="none" class="s-gray" stroke-width="1"/><text x="357" y="129" text-anchor="middle" font-size="13" fill="currentColor"><tspan font-weight="bold">342</tspan><tspan font-size="10" class="t-mute"> (293.67)</tspan></text><text x="440" y="129" text-anchor="middle" font-size="12" class="t-mute">1887</text><text x="14" y="168" font-size="11" class="t-mute">Total</text><text x="167" y="168" text-anchor="middle" font-size="12" class="t-mute">2257</text><text x="262" y="168" text-anchor="middle" font-size="12" class="t-mute">917</text><text x="357" y="168" text-anchor="middle" font-size="12" class="t-mute">585</text><text x="440" y="168" text-anchor="middle" font-size="12" class="t-acc">N = 3759</text><text x="10" y="210" font-size="11" class="t-mute">χ² = 19.03, df = 2, 5% point 5.991: sex and attitude are associated</text></svg><div class="wex"><p class="lab">Worked example 4 ($2\times3$ table)</p>
<p class="q">Test runs on two operating systems were classified by outcome:</p>
<div class="tw"><table><tr><th class="l">OS</th><th>Pass</th><th>Minor failure</th><th>Major failure</th><th>Total</th></tr>
<tr><td class="l">Linux</td><td>40</td><td>35</td><td>25</td><td>100</td></tr>
<tr><td class="l">Windows</td><td>20</td><td>45</td><td>35</td><td>100</td></tr>
<tr><td class="l">Total</td><td>60</td><td>80</td><td>60</td><td>200</td></tr></table></div>
<p class="q">Is the outcome independent of the OS at 5%?</p>
<p class="sol">Solution</p>
<ol><li>$H_0$: outcome and OS are independent.</li>
<li>$E_{11}=100\times60/200=30$, and similarly every row has $E$ = 30, 40, 30.</li>
<li>Linux row: $\frac{10^2}{30}+\frac{5^2}{40}+\frac{5^2}{30}=3.333+0.625+0.833$. Windows row gives the same three values.</li>
<li>$\chi^2=2(4.792)=9.583$, $\nu=(2-1)(3-1)=2$, $\chi^2_{0.05}(2)=5.991$.</li>
<li>$9.583&gt;5.991$: reject $H_0$.</li></ol>
<p class="ans">Answer: the outcome depends on the OS (Windows runs fail more often).</p></div>

<div class="wex"><p class="lab">Worked example 5 (from your class slides: $2\times2$ table)</p>
<p class="q">100 plants are classified by flower colour and leaf shape: white and flat 40, white and curved 20, red and flat 10, red and curved 30. Test whether flower colour is independent of the flatness of leaf.</p>
<p class="sol">Solution</p>
<ol><li>Row totals 60, 40; column totals 50, 50; $N=100$. $H_0$: independent.</li>
<li>$E$: $\frac{60\times50}{100}=30$, 30, $\frac{40\times50}{100}=20$, 20.</li>
<li>$\chi^2=\frac{100}{30}+\frac{100}{30}+\frac{100}{20}+\frac{100}{20}=3.333+3.333+5+5=16.67$. (Shortcut: $\frac{100(40\cdot30-20\cdot10)^2}{60\cdot40\cdot50\cdot50}=16.67$.)</li>
<li>$\nu=(2-1)(2-1)=1$, $\chi^2_{0.05}(1)=3.84$. $16.67&gt;3.84$: reject $H_0$.</li></ol>
<p class="ans">Answer: flower colour and leaf shape are associated (not independent).</p></div>


<div class="wex"><p class="lab">Worked example 6 (Yates's correction for a small expected cell)</p>
<p class="q">Of 10 legacy modules, 2 passed a security audit and 8 failed; of 20 new modules, 10 passed and 10 failed. Is the audit result independent of module age at 5%?</p>
<p class="sol">Solution</p>
<ol><li>$a=2$, $b=8$, $c=10$, $d=10$; rows 10, 20; columns 12, 18; $N=30$. $E(a)=10\times12/30=4&lt;5$: use Yates's correction.</li>
<li>$\chi^2=\dfrac{N\left(|ad-bc|-N/2\right)^2}{(a+b)(c+d)(a+c)(b+d)}=\dfrac{30(|20-80|-15)^2}{10\cdot20\cdot12\cdot18}=\dfrac{30\times2025}{43200}=1.406$.</li>
<li>(Uncorrected: $\dfrac{30\times3600}{43200}=2.5$.) $\nu=1$, $\chi^2_{0.05}(1)=3.841$: accept $H_0$ either way.</li></ol>
<p class="ans">Answer: no significant association. Yates's correction makes the test more cautious when counts are small.</p></div>
<div class="reveal"><button type="button" class="btn">Try it first: degrees of freedom</button><div hidden><p>(a) A die tested for fairness: 6 classes, nothing estimated, $\nu=5$. (b) Poisson fit, 8 classes, the last three pooled into one, $\lambda$ from the data: $k=6$, $\nu=6-1-1=4$. (c) $4\times5$ contingency table: $\nu=3\times4=12$. (d) Normal fit to 10 classes with $\mu$, $\sigma$ estimated: $\nu=10-1-2=7$.</p></div></div>
<div class="reveal"><button type="button" class="btn">Try it first: which cell drives CAT-2 F2 Q5?</button><div hidden><p>The largest contribution is Python-High: $(30-36)^2/36=1.000$, then Python-Medium 0.833 and Rust-Medium 0.750. Even together they are far from 13.277, so at 1% there is no association.</p></div></div>
<div class="tool"><p class="tt">Chi-square calculator <span>contingency table or goodness of fit</span></p>
<div class="row"><select data-x="mode"><option value="ind">Independence (contingency table)</option><option value="gof">Goodness of fit</option></select> alpha <select data-x="al"><option>0.05</option><option>0.01</option></select></div>
<p>Independence: one table row per line. Goodness of fit: line 1 = observed counts; line 2 = expected counts or a ratio such as 4 3 2 1; optional line 3 = number of parameters estimated from the data.</p>
<textarea data-x="tx" rows="4" cols="42">40 35 25
20 45 35</textarea>
<div class="row"><button class="btn" data-x="go">Compute</button></div>
<div class="out" data-x="out"></div></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Forgetting to subtract estimated parameters from the df in a fitting problem (Poisson: $k-2$).</li>
<li>Counting classes before pooling. Pool first, then count $k$.</li>
<li>Using df $=rc-1$ for a contingency table. It is $(r-1)(c-1)$.</li>
<li>Applying chi-square to percentages or to measurements. It works on counts only.</li>
<li>Treating it as two-tailed. The chi-square test of fit is always right-tailed.</li>
<li>Forgetting to complete a partly given table (FAT F1 Q6(b)) before computing expected values. Check every row and column total.</li>
</ul></div>
<div class="box tip"><p class="t">Exam tip: lay out the work as a table</p><p>Columns O, E, $O-E$, $(O-E)^2$, $(O-E)^2/E$ with a total row. Marks go to the hypotheses, the expected-frequency table, the value of $\chi^2$, the df with the table value, and a conclusion in words; a bare number earns little.</p></div>
<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Chi-square statistic</div><div class="bk">$\chi^2=\sum\dfrac{(O-E)^2}{E}$, always right-tailed</div></div>
<div class="flip"><div class="fr">Expected in a contingency table</div><div class="bk">$E_{ij}=\dfrac{R_iC_j}{N}$</div></div>
<div class="flip"><div class="fr">df: $r\times c$ table</div><div class="bk">$(r-1)(c-1)$</div></div>
<div class="flip"><div class="fr">df: goodness of fit</div><div class="bk">$k-1-m$ ($m$ = parameters estimated; Poisson $k-2$, normal $k-3$)</div></div>
<div class="flip"><div class="fr">$2\times2$ shortcut</div><div class="bk">$\dfrac{N(ad-bc)^2}{(a+b)(c+d)(a+c)(b+d)}$</div></div>
<div class="flip"><div class="fr">Small expected values</div><div class="bk">pool classes with $E&lt;5$; in $2\times2$ use Yates: $|ad-bc|-N/2$</div></div>
<div class="flip"><div class="fr">$\chi^2_{0.05}$ for 1, 2, 3, 4, 5 df</div><div class="bk">3.841, 5.991, 7.815, 9.488, 11.07</div></div>
<div class="flip"><div class="fr">$\chi^2_{0.01}(4)$</div><div class="bk">13.277 (used in CAT-2 F2 Q5)</div></div>
</div>
`,
  quiz: [
    {q: 'Following your slides, a Poisson distribution fitted to data in 7 classes ($\\lambda$ from the data) is tested with df', o: ['6', '5', '4', '7'], a: 1, w: 'Poisson: $n-2=7-2=5$ (one class constraint plus one estimated parameter).'},
    {q: 'The degrees of freedom for a $4\\times3$ contingency table are', o: ['12', '11', '6', '7'], a: 2, w: '$(4-1)(3-1)=6$.'},
    {q: 'Fitting a Poisson distribution to 6 classes (no pooling) with $\\lambda$ estimated from the data gives df', o: ['5', '4', '6', '3'], a: 1, w: '$\\nu=k-1-m=6-1-1=4$.'},
    {q: 'In a contingency table, row total 50, column total 40, $N=200$. The expected frequency is', o: ['10', '20', '45', '8'], a: 0, w: '$E=50\\times40/200=10$.'},
    {q: 'If an expected frequency is less than 5, you should', o: ['drop the class', 'pool it with an adjacent class', 'double it', 'use the z-test'], a: 1, w: 'Pool small expected frequencies with a neighbouring class and reduce $k$.'},
    {q: String.raw`For the $2\times2$ table $a=60,b=40,c=30,d=70$ ($N=200$), $\chi^2$ is about`, o: ['9.1', '18.2', '3.84', '36.4'], a: 1, w: String.raw`$\chi^2=\frac{200(4200-1200)^2}{100\cdot100\cdot90\cdot110}=18.18$.`},
    {q: 'The chi-square test of goodness of fit rejects $H_0$ when', o: ['$\\chi^2$ is very small', '$\\chi^2$ exceeds the table value', '$\\chi^2$ is negative', 'the df is large'], a: 1, w: 'It is a right-tailed test: large discrepancies give large $\\chi^2$.'},
    {q: 'In CAT-2 F2 Q5 (row totals 80, 70, 50; column totals 90, 75, 35; $N=200$) the expected frequency for Python-High is', o: ['30', '36', '40', '45'], a: 1, w: '$E=80\\times90/200=36$.'},
    {q: 'The CAT-2 F2 test at 1% compares $\\chi^2=3.973$ with', o: ['9.488', '13.277', '11.345', '6.635'], a: 1, w: '$(3-1)(3-1)=4$ df at 1%: 13.277. 9.488 is the 5% value.'},
    {q: 'In FAT F1 Q6(b), the number of undecided individuals is', o: ['585', '917', '243', '342'], a: 0, w: '$3759-2257-917=585$ (243 men, 342 women).'},
    {q: 'Fitting a binomial with $p$ estimated to 5 classes, after pooling the last two, gives df', o: ['3', '2', '4', '1'], a: 1, w: 'After pooling $k=4$; $\\nu=4-1-1=2$.'},
    {q: String.raw`Yates's correction for a $2\times2$ table replaces $|ad-bc|$ by`, o: [String.raw`$|ad-bc|-N$`, String.raw`$|ad-bc|-N/2$`, String.raw`$|ad-bc|+N/2$`, String.raw`$(ad-bc)/2$`], a: 1, w: 'Subtract half the total; it is used when an expected frequency is below 5.'},
    {q: 'A large $\\chi^2$ in a test of independence means', o: ['the attributes are independent', 'observed counts are far from what independence predicts', 'the sample is too small', 'the expected values are wrong'], a: 1, w: 'Large discrepancies between O and E give a large statistic, evidence against independence.'},
    {q: 'Spot the error: "For a $3\\times4$ table, df $=3\\times4-1=11$."', o: ['Nothing is wrong', 'df $=(3-1)(4-1)=6$', 'df $=3+4-2=5$', 'df $=12$'], a: 1, w: 'With row and column totals fixed, only $(r-1)(c-1)$ cells are free.'}
  ],
  exam: [
    {q: 'Students were classified by the programming language of their first course and the result of a placement test:<br>Python: pass 20, partial 30, fail 10<br>Java: pass 25, partial 20, fail 15<br>C++: pass 15, partial 10, fail 25<br>Test at 5% whether the result is independent of the language.', m: 10, ans: String.raw`<ol>
<li>$H_0$: result and language are independent. Row totals 60, 60, 50; column totals 60, 60, 50; $N=170$.</li>
<li>Expected: rows 1 and 2: $\frac{60\times60}{170}=21.176$, 21.176, $\frac{60\times50}{170}=17.647$. Row 3: 17.647, 17.647, $\frac{50\times50}{170}=14.706$.</li>
<li>$(O-E)^2/E$: row 1: 0.065, 3.676, 3.314; row 2: 0.690, 0.065, 0.397; row 3: 0.397, 3.314, 7.206.</li>
<li>$\chi^2=19.125$, $\nu=(3-1)(3-1)=4$, $\chi^2_{0.05}(4)=9.488$.</li>
<li>$19.125&gt;9.488$: reject $H_0$. The placement result depends on the first language (C++ students fail more often).</li></ol>`},
    {q: 'In an investigation on machine performance the following results were obtained. Machine A: non-defective 375, defective 17. Machine B: non-defective 450, defective 22. Using the chi-square test, test whether there is any significant difference in the performance of the two machines at 5%. (Asked in CAT-2 F1 2026-27, Q5, 10 marks.)', m: 10, ans: String.raw`<ol>
<li>$H_0$: performance (defective or not) is independent of the machine, i.e. no difference between the machines.</li>
<li>Totals: A 392, B 472; non-defective 825, defective 39; $N=864$.</li>
<li>Expected: $E_{11}=\frac{392\times825}{864}=374.31$, $E_{12}=\frac{392\times39}{864}=17.69$, $E_{21}=\frac{472\times825}{864}=450.69$, $E_{22}=\frac{472\times39}{864}=21.31$.</li>
<li>$\chi^2=\frac{(0.69)^2}{374.31}+\frac{(0.69)^2}{17.69}+\frac{(0.69)^2}{450.69}+\frac{(0.69)^2}{21.31}=0.0013+0.0271+0.0011+0.0225=0.052$.</li>
<li>Check with the shortcut: $\chi^2=\frac{864(375\times22-17\times450)^2}{392\times472\times825\times39}=\frac{864\times600^2}{5953147200}=0.052$.</li>
<li>$\nu=1$, $\chi^2_{0.05}(1)=3.841$. $0.052&lt;3.841$: accept $H_0$.</li>
<li>There is no significant difference in the performance of the two machines (defective rates 4.3% and 4.7%).</li></ol>`},
    {q: 'A software company wants to know whether the programming language used is associated with the performance level of an application. 200 projects: Python: high 30, medium 35, low 15 (total 80); JavaScript: 35, 25, 10 (70); Rust: 25, 15, 10 (50). Column totals 90, 75, 35. At the 1% level, test whether language and performance level are independent. (Asked in CAT-2 F2 2026-27, Q5, 10 marks; matches the official answer key.)', m: 10, ans: String.raw`<ol>
<li>$H_0$: language and performance level are independent; $H_1$: they are associated. [2 marks]</li>
<li>Expected $E_{ij}=\frac{R_iC_j}{200}$. Python: 36, 30, 14. JavaScript: 31.5, 26.25, 12.25. Rust: 22.5, 18.75, 8.75. [3 marks]</li>
<li>$(O-E)^2/E$: Python 1.0000, 0.8333, 0.0714; JavaScript 0.3889, 0.0595, 0.4133; Rust 0.2778, 0.7500, 0.1786. Sum $\chi^2=3.973$. [2 marks]</li>
<li>$\nu=(3-1)(3-1)=4$; $\chi^2_{0.01}(4)=13.277$. $3.973&lt;13.277$: do not reject $H_0$. [1 mark]</li>
<li>At 1% there is insufficient evidence of an association between programming language and performance level. [2 marks]</li></ol>`},
    {q: 'A total of 3759 individuals were interviewed in a public opinion survey on a political proposal. Of them, 1872 were men and the rest women. 2257 individuals were in favour of the proposal and 917 were opposed. 243 men were undecided and 442 women were opposed. Do you justify or contradict the hypothesis that there is no association between sex and attitude? (Asked in FAT F1 Nov 2026, Q6(b), 10 marks; use 5%.)', m: 10, ans: String.raw`<ol>
<li>Complete the table. Women $=3759-1872=1887$. Undecided $=3759-2257-917=585$. Men opposed $=917-442=475$. Women undecided $=585-243=342$. Men in favour $=1872-475-243=1154$. Women in favour $=1887-442-342=1103$ (check: $1154+1103=2257$).</li>
<li>Table: Men 1154, 475, 243 (1872); Women 1103, 442, 342 (1887); columns 2257, 917, 585; $N=3759$. $H_0$: sex and attitude are independent.</li>
<li>Expected: Men $\frac{1872\times2257}{3759}=1124.00$, $\frac{1872\times917}{3759}=456.67$, $\frac{1872\times585}{3759}=291.33$; Women 1133.00, 460.33, 293.67.</li>
<li>$(O-E)^2/E$: Men 0.801, 0.736, 8.019; Women 0.795, 0.730, 7.955. $\chi^2=19.03$.</li>
<li>$\nu=(2-1)(3-1)=2$, $\chi^2_{0.05}(2)=5.991$ (and $\chi^2_{0.01}(2)=9.210$). $19.03&gt;5.991$: reject $H_0$.</li>
<li>The data contradict the hypothesis: sex and attitude are associated (men are much less often undecided than women).</li></ol>`},
    {q: 'Five coins are tossed 320 times. The numbers of heads observed: 0 heads: 14, 1: 45, 2: 80, 3: 112, 4: 61, 5: 8. Test at 5% the hypothesis that the coins are unbiased.', m: 10, ans: String.raw`<ol>
<li>$H_0$: coins unbiased, $X\sim B(5,\tfrac12)$, $p$ given (not estimated).</li>
<li>$E(x)=320\binom{5}{x}/32=10\binom{5}{x}$: 10, 50, 100, 100, 50, 10 (all $\ge5$).</li>
<li>$(O-E)^2/E$: $\frac{16}{10}=1.6$, $\frac{25}{50}=0.5$, $\frac{400}{100}=4.0$, $\frac{144}{100}=1.44$, $\frac{121}{50}=2.42$, $\frac{4}{10}=0.4$.</li>
<li>$\chi^2=10.36$, $\nu=6-1=5$, $\chi^2_{0.05}(5)=11.07$.</li>
<li>$10.36&lt;11.07$: accept $H_0$. The data are consistent with unbiased coins (only just).</li></ol>`},
    {q: 'Of 100 software modules, 50 went through code review. Of the reviewed modules 35 had no production bug and 15 had a bug; of the unreviewed modules 25 had none and 25 had a bug. Test at 5% whether code review and production bugs are associated.', m: 6, ans: String.raw`<ol>
<li>Table: $a=35$, $b=15$, $c=25$, $d=25$; row totals 50, 50; column totals 60, 40; $N=100$. All expected values (30, 20) exceed 5.</li>
<li>$\chi^2=\frac{N(ad-bc)^2}{(a+b)(c+d)(a+c)(b+d)}=\frac{100(875-375)^2}{50\cdot50\cdot60\cdot40}=\frac{25{,}000{,}000}{6{,}000{,}000}=4.167$.</li>
<li>$\nu=1$, $\chi^2_{0.05}(1)=3.841$. $4.167&gt;3.841$: reject $H_0$.</li>
<li>Code review and production bugs are associated: reviewed modules have fewer bugs.</li></ol>`},
    {q: 'A theory predicts that four types of request arrive in the ratio 9 : 3 : 3 : 1. In 556 requests the counts were 315, 108, 101, 32. Test the theory at 5%.', m: 6, ans: String.raw`<ol>
<li>$E=556\times\frac{9}{16},\ldots$: 312.75, 104.25, 104.25, 34.75.</li>
<li>$(O-E)^2/E$: $\frac{2.25^2}{312.75}=0.016$, $\frac{3.75^2}{104.25}=0.135$, $\frac{3.25^2}{104.25}=0.101$, $\frac{2.75^2}{34.75}=0.218$.</li>
<li>$\chi^2=0.470$, $\nu=3$, $\chi^2_{0.05}(3)=7.815$.</li>
<li>$0.470&lt;7.815$: accept $H_0$. The data agree very well with the 9 : 3 : 3 : 1 theory.</li></ol>`},
    {q: 'Four coins are tossed 150 times and the number of heads is recorded: 0 heads: 28, 1: 62, 2: 46, 3: 10, 4: 4. Fit a binomial distribution to the data, estimating $p$, and test the goodness of fit at 5%.', m: 10, ans: String.raw`<ol>
<li>$\bar x=\frac{200}{150}=1.3333$; $np=\bar x$ with $n=4$ gives $\hat p=1/3$, $\hat q=2/3$. [2 marks]</li>
<li>Expected $E(x)=150\binom4x(1/3)^x(2/3)^{4-x}$: 29.63, 59.26, 44.44, 14.81, 1.85. [3 marks]</li>
<li>Pool $x=3,4$ (expected 1.85 &lt; 5): O 28, 62, 46, 14; E 29.63, 59.26, 44.44, 16.67. [1 mark]</li>
<li>$\chi^2=\frac{1.63^2}{29.63}+\frac{2.74^2}{59.26}+\frac{1.56^2}{44.44}+\frac{2.67^2}{16.67}=0.090+0.127+0.054+0.427=0.698$. [2 marks]</li>
<li>$\nu=4-1-1=2$, $\chi^2_{0.05}(2)=5.991$; $0.698&lt;5.991$: accept $H_0$. The binomial fit is good. [2 marks]</li></ol>`}
  ],
  init: function (root) {
    var S=(function(){function lg(x){var c=[76.18009172947146,-86.50532032941677,24.01409824083091,-1.231739572450155,0.001208650973866179,-0.000005395239384953],y=x,t=x+5.5,s=1.000000000190015,j;t-=(x+0.5)*Math.log(t);for(j=0;j<6;j++){y+=1;s+=c[j]/y;}return -t+Math.log(2.5066282746310005*s/x);}function cf(a,b,x){var c=1,d=1-(a+b)*x/(a+1),h,m,m2,aa,de,T=1e-300;if(Math.abs(d)<T)d=T;d=1/d;h=d;for(m=1;m<=300;m++){m2=2*m;aa=m*(b-m)*x/((a-1+m2)*(a+m2));d=1+aa*d;if(Math.abs(d)<T)d=T;c=1+aa/c;if(Math.abs(c)<T)c=T;d=1/d;h*=d*c;aa=-(a+m)*(a+b+m)*x/((a+m2)*(a+1+m2));d=1+aa*d;if(Math.abs(d)<T)d=T;c=1+aa/c;if(Math.abs(c)<T)c=T;d=1/d;de=d*c;h*=de;if(Math.abs(de-1)<1e-13)break;}return h;}function ib(a,b,x){if(x<=0)return 0;if(x>=1)return 1;var bt=Math.exp(lg(a+b)-lg(a)-lg(b)+a*Math.log(x)+b*Math.log(1-x));return x<(a+1)/(a+b+2)?bt*cf(a,b,x)/a:1-bt*cf(b,a,1-x)/b;}function gp(a,x){if(x<=0)return 0;var i,s,d,ap,b,c,h,an,de;if(x<a+1){ap=a;s=1/a;d=s;for(i=0;i<500;i++){ap+=1;d*=x/ap;s+=d;if(Math.abs(d)<Math.abs(s)*1e-14)break;}return s*Math.exp(-x+a*Math.log(x)-lg(a));}b=x+1-a;c=1e300;d=1/b;h=d;for(i=1;i<500;i++){an=-i*(i-a);b+=2;d=an*d+b;if(Math.abs(d)<1e-300)d=1e-300;c=b+an/c;if(Math.abs(c)<1e-300)c=1e-300;d=1/d;de=d*c;h*=de;if(Math.abs(de-1)<1e-14)break;}return 1-Math.exp(-x+a*Math.log(x)-lg(a))*h;}function nc(z){var x=Math.abs(z)/Math.SQRT2,t=1/(1+0.5*x),r=t*Math.exp(-x*x-1.26551223+t*(1.00002368+t*(0.37409196+t*(0.09678418+t*(-0.18628806+t*(0.27886807+t*(-1.13520398+t*(1.48851587+t*(-0.82215223+t*0.17087277)))))))));return z>=0?1-r/2:r/2;}function tc(t,v){var p=0.5*ib(v/2,0.5,v/(v+t*t));return t>0?1-p:p;}function fc(f,a,b){return f<=0?0:ib(a/2,b/2,a*f/(a*f+b));}function cc(x,v){return gp(v/2,x/2);}function inv(F,p,lo,hi){for(var i=0;i<200;i++){var m=(lo+hi)/2;if(F(m)<p)lo=m;else hi=m;}return (lo+hi)/2;}return {nc:nc,tc:tc,fc:fc,cc:cc,inv:inv};})();
    function q(k) { return root.querySelector('[data-x="' + k + '"]'); }
    function f(x, k) { return Number(x).toFixed(k === undefined ? 3 : k); }
    function run() {
      var o = q('out'), al = parseFloat(q('al').value), mode = q('mode').value;
      var lines = q('tx').value.split(/\n/).map(function (s) { return s.trim(); }).filter(function (s) { return s !== ''; })
        .map(function (s) { return s.split(/[\s,;]+/).map(Number); });
      var bad = lines.some(function (r) { return r.some(function (v) { return !isFinite(v) || v < 0; }); });
      if (bad || !lines.length) { o.textContent = 'Enter non-negative numbers only, separated by spaces.'; return; }
      var chi = 0, df, h = '<table>', small = false, i, j, e;
      if (mode === 'ind') {
        var r = lines.length, c = lines[0].length;
        if (r < 2 || c < 2 || lines.some(function (row) { return row.length !== c; })) { o.textContent = 'Need at least 2 rows and 2 columns, all rows the same length.'; return; }
        var R = lines.map(function (row) { return row.reduce(function (a, b) { return a + b; }, 0); });
        var C = [], N = 0;
        for (j = 0; j < c; j++) { C[j] = 0; for (i = 0; i < r; i++) C[j] += lines[i][j]; N += C[j]; }
        if (R.some(function (v) { return v === 0; }) || C.some(function (v) { return v === 0; })) { o.textContent = 'A row or column total is zero.'; return; }
        h += '<tr><th>O (E)</th>' + C.map(function (v, k) { return '<th>col ' + (k + 1) + '</th>'; }).join('') + '<th>total</th></tr>';
        for (i = 0; i < r; i++) {
          h += '<tr><th>row ' + (i + 1) + '</th>';
          for (j = 0; j < c; j++) { e = R[i] * C[j] / N; if (e < 5) small = true; chi += (lines[i][j] - e) * (lines[i][j] - e) / e; h += '<td>' + lines[i][j] + ' (' + f(e, 2) + ')</td>'; }
          h += '<td>' + R[i] + '</td></tr>';
        }
        h += '<tr><th>total</th>' + C.map(function (v) { return '<td>' + v + '</td>'; }).join('') + '<td>' + N + '</td></tr></table>';
        df = (r - 1) * (c - 1);
      } else {
        var O = lines[0], E = lines[1] || O.map(function () { return 1; }), m = lines[2] ? lines[2][0] : 0;
        if (E.length !== O.length || O.length < 2) { o.textContent = 'Observed and expected lists must have the same length (at least 2).'; return; }
        var sO = O.reduce(function (a, b) { return a + b; }, 0), sE = E.reduce(function (a, b) { return a + b; }, 0);
        if (!(sE > 0)) { o.textContent = 'Expected values must add to a positive number.'; return; }
        E = E.map(function (v) { return v * sO / sE; });
        h += '<tr><th>class</th><th>O</th><th>E</th><th>(O-E)^2/E</th></tr>';
        for (i = 0; i < O.length; i++) { e = E[i]; if (e < 5) small = true; var t = e > 0 ? (O[i] - e) * (O[i] - e) / e : 0; chi += t; h += '<tr><td>' + (i + 1) + '</td><td>' + O[i] + '</td><td>' + f(e, 2) + '</td><td>' + f(t, 4) + '</td></tr>'; }
        h += '</table>';
        df = O.length - 1 - m;
        if (df < 1) { o.textContent = 'Degrees of freedom must be at least 1.'; return; }
      }
      var crit = S.inv(function (x) { return S.cc(x, df); }, 1 - al, 0, 1e4), pv = 1 - S.cc(chi, df);
      o.innerHTML = h + '<br>chi-square = <b>' + f(chi, 4) + '</b>, df = ' + df + ', table value = ' + f(crit, 3) + ', p-value = ' + f(pv, 4) +
        '<br><b>Decision:</b> ' + (chi > crit ? 'chi-square exceeds the table value: reject H0.' : 'chi-square is below the table value: accept H0.') +
        (small ? '<br>Warning: some expected values are below 5. Pool classes before testing.' : '');
    }
    q('go').addEventListener('click', run);
    q('mode').addEventListener('change', function () {
      q('tx').value = q('mode').value === 'ind' ? '40 35 25\n20 45 35' : '95 68 25 12\n4 3 2 1';
      run();
    });
    run();
  }
});

COURSE.lessons.push({
  id: 'm3-8',
  mod: 3,
  title: 'Confidence intervals: constructing and interpreting',
  min: 30,
  hy: true,
  html: String.raw`
<p class="lead">A test gives a yes/no answer; a confidence interval (CI) gives a range of plausible values for the parameter. Reporting "mean latency 116 ms, 95% CI 112 to 120 ms" says far more than "significant at 5%".</p>

<div class="box def"><p class="t">Definitions</p><ul><li><b>Point estimate</b>: one number computed from the sample ($\bar x$, $p$, $\bar d$, $p_1-p_2$).</li><li><b>Confidence interval</b>: a range (lower limit, upper limit) computed from the sample by a rule that captures the true parameter in $100(1-\alpha)\%$ of repeated samples. The endpoints are the <b>confidence limits</b>.</li><li><b>Confidence level</b> $1-\alpha$ (90%, 95%, 99%). <b>Margin of error</b> = critical value × SE = half the width.</li></ul></div>
<h2>1. The general recipe</h2>
<div class="box formula"><p class="t">Formula: estimate ± critical value × standard error</p>
$$\text{estimate}\ \pm\ (\text{critical value})\times(\text{standard error})$$
<div class="tw"><table>
<tr><th class="l">Parameter</th><th class="l">$100(1-\alpha)\%$ confidence interval</th></tr>
<tr><td class="l">$\mu$, $\sigma$ known or $n$ large</td><td class="l">$\bar{x}\pm z_{\alpha/2}\,\dfrac{\sigma}{\sqrt{n}}$</td></tr>
<tr><td class="l">$\mu$, small $n$, $\sigma$ unknown</td><td class="l">$\bar{x}\pm t_{\alpha/2,\,n-1}\,\dfrac{s}{\sqrt{n}}$</td></tr>
<tr><td class="l">$\mu_1-\mu_2$, large samples</td><td class="l">$(\bar{x}_1-\bar{x}_2)\pm z_{\alpha/2}\sqrt{\dfrac{s_1^2}{n_1}+\dfrac{s_2^2}{n_2}}$</td></tr>
<tr><td class="l">$\mu_1-\mu_2$, small samples</td><td class="l">$(\bar{x}-\bar{y})\pm t_{\alpha/2,\,n_1+n_2-2}\,S\sqrt{\dfrac{1}{n_1}+\dfrac{1}{n_2}}$</td></tr>
<tr><td class="l">$\mu_d$ (paired)</td><td class="l">$\bar{d}\pm t_{\alpha/2,\,n-1}\,\dfrac{s_d}{\sqrt{n}}$</td></tr>
<tr><td class="l">Proportion $P$, large $n$</td><td class="l">$p\pm z_{\alpha/2}\sqrt{\dfrac{p(1-p)}{n}}$</td></tr>
<tr><td class="l">$P_1-P_2$, large samples</td><td class="l">$(p_1-p_2)\pm z_{\alpha/2}\sqrt{\dfrac{p_1q_1}{n_1}+\dfrac{p_2q_2}{n_2}}$</td></tr>
</table></div>
<p>$z_{0.025}=1.96$ (95%), $z_{0.01}=2.33$ (98%), $z_{0.005}=2.58$ (99%), $z_{0.05}=1.645$ (90%).</p>
<p>Your slides write the small-sample limits as $\bar{x}\pm t_{0.05}\dfrac{S}{\sqrt{n}}$ (95%) and $\bar{x}\pm t_{0.01}\dfrac{S}{\sqrt{n}}$ (99%), where $t_{0.05}$ means the <b>two-tailed</b> 5% table value (the same number as $t_{0.025}$ in this course's one-tail notation, e.g. 2.262 for 9 df).</p></div>

<h3>Which interval? (match it to the test you would run)</h3>
<div class="tw"><table><tr><th class="l">Situation</th><th>Critical value</th><th>Standard error</th></tr>
<tr><td class="l">mean, $\sigma$ known or $n\ge30$</td><td class="b">$z$: 1.645, 1.96, 2.58</td><td>$\sigma/\sqrt n$ or $s/\sqrt n$</td></tr>
<tr><td class="l">mean, $n&lt;30$, $\sigma$ unknown</td><td class="p">$t_{\alpha/2,\,n-1}$</td><td>$S/\sqrt n$</td></tr>
<tr><td class="l">two means, small independent samples</td><td class="p">$t_{\alpha/2,\,n_1+n_2-2}$</td><td>$S\sqrt{1/n_1+1/n_2}$ (pooled $S$)</td></tr>
<tr><td class="l">paired data</td><td class="p">$t_{\alpha/2,\,n-1}$</td><td>$s_d/\sqrt n$</td></tr>
<tr><td class="l">two proportions</td><td class="b">$z$</td><td class="y">unpooled $\sqrt{p_1q_1/n_1+p_2q_2/n_2}$</td></tr></table></div>
<div class="box tip"><p class="t">Tip: test uses pooled, interval does not</p><p>For two proportions the <b>test</b> pools ($\hat p$ assumes $H_0$ is true), but the <b>interval</b> uses $p_1$ and $p_2$ separately, because an interval assumes nothing about $P_1-P_2$. CAT-2 F2 Q3 asks for both: SE 0.02044 for $Z$, SE 0.02053 for the interval.</p></div>
<h2>2. What "95% confidence" means</h2>
<p>If we repeated the sampling many times and built an interval each time, about 95% of those intervals would contain the true $\mu$. The parameter is fixed; the interval is what varies. A single computed interval either contains $\mu$ or not: we cannot say "$\mu$ lies in (112, 120) with probability 0.95".</p>
<svg class="fig" viewBox="0 0 460 266" role="img" aria-label="Twenty horizontal 95 percent confidence intervals from repeated samples around a dashed vertical line at the true mean 50; nineteen are green and cross the line, one red interval lies entirely to the right of it."><text x="10" y="16" font-size="12" class="t-acc">20 samples of size 25 from N(50, 5²): 95% interval x̄ ± 1.96</text><line x1="138.6" y1="34" x2="263.4" y2="34" class="s-green" stroke-width="3"/><circle cx="201.0" cy="34" r="2.2" class="f-green s-green"/><line x1="140.2" y1="43" x2="265.0" y2="43" class="s-green" stroke-width="3"/><circle cx="202.6" cy="43" r="2.2" class="f-green s-green"/><line x1="119.5" y1="52" x2="244.3" y2="52" class="s-green" stroke-width="3"/><circle cx="181.9" cy="52" r="2.2" class="f-green s-green"/><line x1="174.9" y1="61" x2="299.6" y2="61" class="s-green" stroke-width="3"/><circle cx="237.3" cy="61" r="2.2" class="f-green s-green"/><line x1="177.5" y1="70" x2="302.2" y2="70" class="s-green" stroke-width="3"/><circle cx="239.8" cy="70" r="2.2" class="f-green s-green"/><line x1="181.9" y1="79" x2="306.6" y2="79" class="s-green" stroke-width="3"/><circle cx="244.3" cy="79" r="2.2" class="f-green s-green"/><line x1="142.5" y1="88" x2="267.2" y2="88" class="s-green" stroke-width="3"/><circle cx="204.8" cy="88" r="2.2" class="f-green s-green"/><line x1="159.6" y1="97" x2="284.4" y2="97" class="s-green" stroke-width="3"/><circle cx="222.0" cy="97" r="2.2" class="f-green s-green"/><line x1="206.1" y1="106" x2="330.8" y2="106" class="s-green" stroke-width="3"/><circle cx="268.5" cy="106" r="2.2" class="f-green s-green"/><line x1="159.3" y1="115" x2="284.0" y2="115" class="s-green" stroke-width="3"/><circle cx="221.7" cy="115" r="2.2" class="f-green s-green"/><line x1="144.4" y1="124" x2="269.1" y2="124" class="s-green" stroke-width="3"/><circle cx="206.7" cy="124" r="2.2" class="f-green s-green"/><line x1="93.8" y1="133" x2="218.5" y2="133" class="s-green" stroke-width="3"/><circle cx="156.1" cy="133" r="2.2" class="f-green s-green"/><line x1="191.8" y1="142" x2="316.5" y2="142" class="s-green" stroke-width="3"/><circle cx="254.1" cy="142" r="2.2" class="f-green s-green"/><line x1="195.3" y1="151" x2="320.0" y2="151" class="s-green" stroke-width="3"/><circle cx="257.6" cy="151" r="2.2" class="f-green s-green"/><line x1="149.5" y1="160" x2="274.2" y2="160" class="s-green" stroke-width="3"/><circle cx="211.8" cy="160" r="2.2" class="f-green s-green"/><line x1="111.9" y1="169" x2="236.6" y2="169" class="s-green" stroke-width="3"/><circle cx="174.3" cy="169" r="2.2" class="f-green s-green"/><line x1="245.5" y1="178" x2="370.3" y2="178" class="s-red" stroke-width="3"/><circle cx="307.9" cy="178" r="2.2" class="f-red s-red"/><text x="376.3" y="182" font-size="11" class="t-red">misses μ</text><line x1="153.3" y1="187" x2="278.0" y2="187" class="s-green" stroke-width="3"/><circle cx="215.6" cy="187" r="2.2" class="f-green s-green"/><line x1="102.7" y1="196" x2="227.4" y2="196" class="s-green" stroke-width="3"/><circle cx="165.0" cy="196" r="2.2" class="f-green s-green"/><line x1="93.8" y1="205" x2="218.5" y2="205" class="s-green" stroke-width="3"/><circle cx="156.1" cy="205" r="2.2" class="f-green s-green"/><line x1="215.0" y1="26" x2="215.0" y2="212" class="s-blue" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="40" y1="214" x2="395" y2="214" stroke="currentColor"/><text x="55.9" y="228" text-anchor="middle" font-size="11" class="t-mute">45</text><text x="135.5" y="228" text-anchor="middle" font-size="11" class="t-mute">47.5</text><text x="215.0" y="228" text-anchor="middle" font-size="11" class="t-mute">50</text><text x="294.5" y="228" text-anchor="middle" font-size="11" class="t-mute">52.5</text><text x="374.1" y="228" text-anchor="middle" font-size="11" class="t-mute">55</text><text x="215.0" y="243" text-anchor="middle" font-size="11" class="t-blue">true μ = 50 (fixed)</text><text x="10" y="258" font-size="11" class="t-mute">19 of 20 intervals (95%) contain μ; the intervals move, μ does not</text></svg>
<ul>
<li><b>Higher confidence</b> gives a <b>wider</b> interval (99% is wider than 95%).</li>
<li><b>Larger $n$</b> gives a <b>narrower</b> interval (width falls like $1/\sqrt{n}$).</li>
<li><b>Link with testing:</b> a two-tailed test at level $\alpha$ rejects $H_0:\mu=\mu_0$ exactly when $\mu_0$ lies outside the $100(1-\alpha)\%$ CI.</li>
</ul>
<svg class="fig" viewBox="0 0 460 178" role="img" aria-label="Three nested intervals centred at 116: 90 percent from 112.71 to 119.29, 95 percent from 112.08 to 119.92 and 99 percent from 110.84 to 121.16; a dashed line at 120 falls outside the first two and inside the 99 percent interval."><text x="10" y="16" font-size="12" class="t-acc">Worked example 1: same data, three confidence levels</text><line x1="158.9" y1="44" x2="311.1" y2="44" class="s-green" stroke-width="5"/><text x="10" y="48" font-size="12" class="t-green">90%</text><text x="158.9" y="37" text-anchor="middle" font-size="10" class="t-mute">112.71</text><text x="297.1" y="37" text-anchor="middle" font-size="10" class="t-mute">119.29</text><line x1="144.3" y1="74" x2="325.7" y2="74" class="s-amber" stroke-width="5"/><text x="10" y="78" font-size="12" class="t-amber">95%</text><text x="144.3" y="67" text-anchor="middle" font-size="10" class="t-mute">112.08</text><text x="311.7" y="67" text-anchor="middle" font-size="10" class="t-mute">119.92</text><line x1="115.7" y1="104" x2="354.3" y2="104" class="s-red" stroke-width="5"/><text x="10" y="108" font-size="12" class="t-red">99%</text><text x="115.7" y="97" text-anchor="middle" font-size="10" class="t-mute">110.84</text><text x="368.3" y="97" text-anchor="middle" font-size="10" class="t-mute">121.16</text><circle cx="235.0" cy="74" r="4" class="f-blue s-blue"/><line x1="327.5" y1="30" x2="327.5" y2="134" class="s-purple" stroke-width="1.5" stroke-dasharray="4 3"/><text x="327.5" y="148" text-anchor="middle" font-size="11" class="t-purple">μ₀ = 120</text><line x1="50" y1="134" x2="420" y2="134" stroke="currentColor"/><text x="50.0" y="148" text-anchor="middle" font-size="11" class="t-mute">108</text><text x="142.5" y="148" text-anchor="middle" font-size="11" class="t-mute">112</text><text x="235.0" y="148" text-anchor="middle" font-size="11" class="t-mute">116</text><text x="420.0" y="148" text-anchor="middle" font-size="11" class="t-mute">124</text><text x="10" y="170" font-size="11" class="t-mute">x̄ = 116, SE = 2: 120 is outside the 90% and 95% intervals, inside 99%</text></svg>
<div class="box formula"><p class="t">Sample size for a desired margin of error $E$</p>
$$n=\left(\frac{z_{\alpha/2}\,\sigma}{E}\right)^2\qquad\text{(mean)},\qquad n=\frac{z_{\alpha/2}^2\,p(1-p)}{E^2}\qquad\text{(proportion; use }p=0.5\text{ if unknown)}$$
<p>Always round <b>up</b> to the next whole number.</p></div>

<h2>3. Worked examples</h2>
<div class="wex"><p class="lab">Worked example 1 (large sample, link with the test)</p>
<p class="q">64 requests give mean response time 116 ms with $s=16$ ms. Find the 95% and 99% confidence intervals for $\mu$. Is a mean of 120 ms plausible?</p>
<p class="sol">Solution</p>
<ol><li>$SE=16/\sqrt{64}=2$.</li>
<li>95%: $116\pm1.96\times2=116\pm3.92$, i.e. $(112.08,\ 119.92)$.</li>
<li>99%: $116\pm2.58\times2=116\pm5.16$, i.e. $(110.84,\ 121.16)$.</li>
<li>120 is outside the 95% CI but inside the 99% CI.</li></ol>
<p class="ans">Answer: exactly matching lesson m3-2: $H_0:\mu=120$ is rejected at 5% but accepted at 1%.</p></div>

<div class="wex"><p class="lab">Worked example 2 (small sample, t interval)</p>
<p class="q">Response times 48, 52, 50, 55, 47, 53, 51, 49, 54, 56 ms. Find a 95% CI for the mean.</p>
<p class="sol">Solution</p>
<ol><li>From lesson m3-4: $\bar{x}=51.5$, $s=3.0277$, $SE=0.9574$, $\nu=9$, $t_{0.025,9}=2.262$.</li>
<li>Margin $=2.262\times0.9574=2.166$.</li>
<li>CI: $51.5\pm2.166=(49.33,\ 53.67)$.</li></ol>
<p class="ans">Answer: $(49.33,\ 53.67)$ ms. The target 50 lies inside, so $H_0:\mu=50$ is not rejected.</p></div>

<div class="wex"><p class="lab">Worked example 3 (difference of means)</p>
<p class="q">Algorithm A: $n=50$, mean 82 ms, s.d. 10. Algorithm B: $n=60$, mean 78 ms, s.d. 12. Find a 95% CI for $\mu_A-\mu_B$.</p>
<p class="sol">Solution</p>
<ol><li>$SE=\sqrt{100/50+144/60}=\sqrt{4.4}=2.0976$.</li>
<li>$4\pm1.96\times2.0976=4\pm4.111$, i.e. $(-0.11,\ 8.11)$.</li></ol>
<p class="ans">Answer: the interval contains 0, so the two-tailed 5% test finds no significant difference.</p></div>

<div class="wex"><p class="lab">Worked example 3A (from your problem set: z and t intervals side by side)</p>
<p class="q">For the 16 algorithm execution times of lesson m3-4 ($\bar{x}=204$ ms, $s=5.033$ ms, historical $\sigma=8$ ms), find the 95% confidence interval for $\mu$ using (a) $\sigma$ and (b) $s$. Compare with the claimed 200 ms.</p>
<p class="sol">Solution</p>
<ol><li>(a) $\sigma$ known: $204\pm1.96\times\frac{8}{4}=204\pm3.92$, i.e. $(200.08,\ 207.92)$.</li>
<li>(b) $s$ from data, $\nu=15$: $204\pm2.131\times\frac{5.033}{4}=204\pm2.682$, i.e. $(201.32,\ 206.68)$.</li>
<li>Both intervals exclude 200, matching the rejection of $H_0:\mu=200$ by both tests at 5%.</li></ol>
<p class="ans">Answer: (200.08, 207.92) ms and (201.32, 206.68) ms. The z interval only just misses 200, which is why $Z=2.00$ was only just significant.</p></div>

<div class="wex"><p class="lab">Worked example 3B (from your class slides)</p>
<p class="q">(a) The mean and s.d. of a population are 11795 and 14054. If $n=50$, find the 95% confidence limits for the mean. (b) In the vegetarian survey (540 of 1000), find 98% confidence limits for the proportion of vegetarians.</p>
<p class="sol">Solution</p>
<ol><li>(a) $11795\pm1.96\times\frac{14054}{\sqrt{50}}=11795\pm1.96\times1987.5=11795\pm3895.6$, i.e. $(7899.4,\ 15690.6)$.</li>
<li>(b) $p=0.54$, $\sqrt{pq/n}=\sqrt{0.54\times0.46/1000}=0.01576$. 98% limits: $0.54\pm2.33\times0.01576=0.54\pm0.0367$, i.e. $(0.503,\ 0.577)$.</li></ol>
<p class="ans">Answer: (a) 7899.4 to 15690.6; (b) about 50.3% to 57.7% vegetarians. In (b) the value 0.5 lies just outside the 98% interval, but inside a 99% interval ($0.54\pm2.58\times0.01576=(0.499,0.581)$), which is why the 1% test accepted $P=0.5$.</p></div>

<div class="box exam"><p class="t">Asked in CAT-2 F2 2026-27 Q3</p><p>The two-proportion question on download success (Network A 664 of 800, Network B 546 of 700) ends: "Also find the 95% confidence interval for the difference of the two population proportions."</p></div>
<h3>Click through: the CAT-2 F2 Q3 interval</h3>
<div class="steps">
<div class="st"><b>Estimate.</b> $p_1=664/800=0.83$, $p_2=546/700=0.78$, so $p_1-p_2=0.05$.</div>
<div class="st"><b>Standard error (unpooled).</b> $\sqrt{\dfrac{0.83\times0.17}{800}+\dfrac{0.78\times0.22}{700}}=\sqrt{0.00017638+0.00024514}=\sqrt{0.00042152}=0.02053$.</div>
<div class="st"><b>Critical value.</b> 95% two-sided: $z_{0.025}=1.96$. Margin $=1.96\times0.02053=0.0402$.</div>
<div class="st"><b>Interval.</b> $0.05\pm0.0402=(0.0098,\ 0.0902)$.</div>
<div class="st"><b>Interpret.</b> We are 95% confident that Network A's success rate exceeds B's by between about 1 and 9 percentage points. 0 is outside, matching the rejection with $Z=2.45$.</div>
<div class="st"><b>At 99%?</b> $0.05\pm2.576\times0.02053=(-0.0029,\ 0.1029)$ contains 0, matching $Z=2.45&lt;2.58$: not significant at 1%.</div>
</div>
<svg class="fig" viewBox="0 0 460 218" role="img" aria-label="Three intervals for a difference: the 95 percent interval 0.0098 to 0.0902 lies right of zero (reject); the 99 percent interval minus 0.0029 to 0.1029 contains zero (accept); the CAT-2 F1 Q4 interval minus 2.347 to 0.147 contains zero (accept)."><text x="10" y="16" font-size="12" class="t-acc">Does the interval for a difference contain 0?</text><text x="10" y="40" font-size="11" class="t-mute">CAT-2 F2 Q3, 95%: P₁ − P₂</text><line x1="161.7" y1="58" x2="298.3" y2="58" class="s-green" stroke-width="5"/><circle cx="230.0" cy="58" r="3.5" class="f-blue s-blue"/><text x="161.7" y="76" text-anchor="middle" font-size="10" class="t-mute">0.0098</text><text x="298.3" y="76" text-anchor="middle" font-size="10" class="t-mute">0.0902</text><line x1="145.0" y1="46" x2="145.0" y2="68" class="s-red" stroke-width="1.5" stroke-dasharray="4 3"/><text x="145.0" y="45" text-anchor="middle" font-size="10" class="t-red">0</text><text x="440" y="62" text-anchor="end" font-size="11" class="t-green">reject H₀</text><text x="10" y="98" font-size="11" class="t-mute">CAT-2 F2 Q3, 99%: P₁ − P₂</text><line x1="140.1" y1="116" x2="319.9" y2="116" class="s-amber" stroke-width="5"/><circle cx="230.0" cy="116" r="3.5" class="f-blue s-blue"/><text x="140.1" y="134" text-anchor="middle" font-size="10" class="t-mute">-0.0029</text><text x="319.9" y="134" text-anchor="middle" font-size="10" class="t-mute">0.1029</text><line x1="145.0" y1="104" x2="145.0" y2="126" class="s-red" stroke-width="1.5" stroke-dasharray="4 3"/><text x="145.0" y="103" text-anchor="middle" font-size="10" class="t-red">0</text><text x="440" y="120" text-anchor="end" font-size="11" class="t-amber">accept H₀</text><text x="10" y="156" font-size="11" class="t-mute">CAT-2 F1 Q4, 95%: μA − μB</text><line x1="115.5" y1="174" x2="327.5" y2="174" class="s-amber" stroke-width="5"/><circle cx="221.5" cy="174" r="3.5" class="f-blue s-blue"/><text x="115.5" y="192" text-anchor="middle" font-size="10" class="t-mute">-2.347</text><text x="327.5" y="192" text-anchor="middle" font-size="10" class="t-mute">0.147</text><line x1="315.0" y1="162" x2="315.0" y2="184" class="s-red" stroke-width="1.5" stroke-dasharray="4 3"/><text x="315.0" y="161" text-anchor="middle" font-size="10" class="t-red">0</text><text x="440" y="178" text-anchor="end" font-size="11" class="t-amber">accept H₀</text><text x="10" y="210" font-size="11" class="t-mute">0 outside the 100(1−α)% interval ⇔ the two-tailed test at level α rejects</text></svg>
<div class="wex"><p class="lab">Worked example 5 (small samples: CAT-2 F1 Q4 data)</p>
<p class="q">Digit-span scores: Group A $\bar x=6.2$, $\sum(x-\bar x)^2=15.6$; Group B $\bar y=7.3$, $\sum(y-\bar y)^2=16.1$; $n_1=n_2=10$. Find a 95% CI for $\mu_A-\mu_B$.</p>
<p class="sol">Solution</p>
<ol><li>Pooled $S^2=\dfrac{15.6+16.1}{18}=1.7611$, $S=1.3271$; $SE=S\sqrt{\tfrac1{10}+\tfrac1{10}}=0.5935$.</li>
<li>$\nu=18$, $t_{0.025,18}=2.101$; margin $=2.101\times0.5935=1.247$.</li>
<li>CI: $-1.1\pm1.247=(-2.35,\ 0.15)$. (With the paper's printed 2.16: $(-2.38,\ 0.18)$; same conclusion.)</li></ol>
<p class="ans">Answer: $(-2.35,\ 0.15)$ digits. It contains 0, so the difference is not significant at 5%, exactly as the t-test found ($|t|=1.85$).</p></div>
<div class="wex"><p class="lab">Worked example 6 (sample size from a pilot proportion)</p>
<p class="q">A pilot of 400 builds showed a failure rate of 0.13. How many builds are needed to estimate the rate within $\pm0.02$ with 95% confidence?</p>
<p class="sol">Solution</p>
<ol><li>$n=\dfrac{1.96^2\times0.13\times0.87}{0.02^2}=\dfrac{0.43448}{0.0004}=1086.2$.</li>
<li>Round up: 1087. (Without the pilot, $p=0.5$ gives $\dfrac{0.9604}{0.0004}=2401$.)</li></ol>
<p class="ans">Answer: 1087 builds; the pilot saves more than half the work.</p></div>
<div class="reveal"><button type="button" class="btn">Try it first: 99% limits for the slide sample of 16</button><div hidden><p>Mean 53, $S^2=150/15=10$, $SE=\sqrt{10}/4=0.7906$, $t_{0.005,15}=2.947$: $53\pm2.330=(50.67,\ 55.33)$. The 95% limits were $(51.32,\ 54.68)$ (lesson m3-4); 56 lies outside both.</p></div></div>
<div class="reveal"><button type="button" class="btn">Try it first: 90% interval for worked example 1</button><div hidden><p>$116\pm1.645\times2=116\pm3.29=(112.71,\ 119.29)$. Narrower than the 95% interval, as the nested picture shows.</p></div></div>
<div class="reveal"><button type="button" class="btn">Try it first: paired interval for CAT-2 F2 Q4</button><div hidden><p>$\bar d=3.2$, $s_d=0.7888$, $SE=0.2494$, $t_{0.025,9}=2.262$: $3.2\pm0.564=(2.64,\ 3.76)$ ms (lesson m3-5). Entirely above 0: the optimisation helps.</p></div></div>
<div class="wex"><p class="lab">Worked example 4 (sample size)</p>
<p class="q">CPU load has s.d. about 15%. How many measurements are needed to estimate the mean load within $\pm3\%$ with 95% confidence?</p>
<p class="sol">Solution</p>
<ol><li>$n=\left(\frac{1.96\times15}{3}\right)^2=(9.8)^2=96.04$.</li>
<li>Round up.</li></ol>
<p class="ans">Answer: 97 measurements.</p></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Saying "there is a 95% probability that $\mu$ is in this interval". The 95% describes the method, not one interval.</li>
<li>Using $z$ for a small sample with unknown $\sigma$. Use $t$ with $n-1$ df.</li>
<li>Rounding the sample size down (96.04 becomes 97, not 96).</li>
<li>Forgetting the square root in the standard error.</li>
<li>Using the pooled proportion for the interval for $P_1-P_2$. Pool only for the test.</li>
<li>Using the one-tail value (1.645) for a 95% two-sided interval. A 95% interval needs 1.96.</li>
<li>Writing the interval as "$0.05\pm0.04$" and stopping. Give both limits and a sentence of interpretation.</li>
</ul></div>
<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">General CI</div><div class="bk">estimate ± critical value × SE</div></div>
<div class="flip"><div class="fr">$z$ for 90%, 95%, 98%, 99%</div><div class="bk">1.645, 1.96, 2.33, 2.58</div></div>
<div class="flip"><div class="fr">Small-sample mean CI</div><div class="bk">$\bar x\pm t_{\alpha/2,\,n-1}\,S/\sqrt n$</div></div>
<div class="flip"><div class="fr">CI for $P_1-P_2$</div><div class="bk">$(p_1-p_2)\pm z\sqrt{p_1q_1/n_1+p_2q_2/n_2}$ (unpooled)</div></div>
<div class="flip"><div class="fr">CI and test</div><div class="bk">two-tailed test at $\alpha$ rejects $\mu_0$ exactly when $\mu_0$ is outside the $100(1-\alpha)\%$ CI</div></div>
<div class="flip"><div class="fr">Width vs $n$</div><div class="bk">width $\propto 1/\sqrt n$: four times the data halves the width</div></div>
<div class="flip"><div class="fr">Sample size (mean)</div><div class="bk">$n=(z\sigma/E)^2$, round up</div></div>
</div>
<p>The calculator in lesson m3-4 prints the matching confidence interval for every test.</p>
`,
  quiz: [
    {q: 'Increasing the confidence level from 95% to 99% (same data) makes the interval', o: ['narrower', 'wider', 'unchanged', 'shifted right'], a: 1, w: 'The critical value grows from 1.96 to 2.58, so the margin grows.'},
    {q: 'To halve the width of a CI (same confidence) the sample size must be', o: ['doubled', 'quadrupled', 'halved', 'squared'], a: 1, w: 'Width is proportional to $1/\\sqrt{n}$; halving it needs $4n$.'},
    {q: String.raw`$\bar{x}=40$, $\sigma=5$, $n=25$. The 95% CI for $\mu$ is`, o: ['(38.04, 41.96)', '(30.2, 49.8)', '(39.02, 40.98)', '(37.42, 42.58)'], a: 0, w: String.raw`$40\pm1.96\times5/5=40\pm1.96$.`},
    {q: 'A 95% CI for $\\mu_1-\\mu_2$ is $(-1.2,\\ 3.4)$. At 5%, the two-tailed test of $H_0:\\mu_1=\\mu_2$', o: ['rejects $H_0$', 'does not reject $H_0$', 'cannot be decided', 'rejects $H_1$ and proves $H_0$'], a: 1, w: 'Zero lies inside the interval, so $H_0$ is not rejected.'},
    {q: 'The correct interpretation of a 95% CI is', o: ['95% of the data lie in it', 'the parameter lies in it with probability 0.95', '95% of intervals built this way contain the parameter', 'the sample mean lies in it with probability 0.95'], a: 2, w: 'Confidence refers to the long-run success rate of the procedure.'},
    {q: 'In CAT-2 F2 Q3 ($p_1=0.83$, $n_1=800$; $p_2=0.78$, $n_2=700$) the SE for the confidence interval is', o: ['0.02044', '0.02053', '0.0402', '0.0157'], a: 1, w: 'Unpooled: $\\sqrt{0.83(0.17)/800+0.78(0.22)/700}=0.02053$. 0.02044 is the pooled SE used for the test.'},
    {q: 'The 95% CI for $P_1-P_2$ in CAT-2 F2 Q3 is', o: ['(0.0098, 0.0902)', '(0.0099, 0.0901)', '(0.0163, 0.0837)', '(-0.0029, 0.1029)'], a: 0, w: '$0.05\\pm1.96(0.02053)=0.05\\pm0.0402$. The last option is the 99% interval.'},
    {q: 'The 99% interval for the same difference contains 0. This means that at 1%', o: ['$H_0:P_1=P_2$ is rejected', '$H_0$ is not rejected', 'the 95% result was wrong', 'the SE must be pooled'], a: 1, w: '$Z=2.45&lt;2.58$; the interval and the test always agree.'},
    {q: 'A 95% CI for a mean from $n=10$, $\\bar x=20$, $S=3$ uses the multiplier', o: ['1.96', '2.262', '2.228', '1.833'], a: 1, w: 'Small sample, $\\sigma$ unknown: $t_{0.025,9}=2.262$.'},
    {q: 'For the CAT-2 F1 Q4 digit-span data the 95% CI for $\\mu_A-\\mu_B$ is about', o: ['(-2.35, 0.15)', '(-1.69, -0.51)', '(0.15, 2.35)', '(-3.1, 0.9)'], a: 0, w: '$-1.1\\pm2.101(0.5935)=-1.1\\pm1.247$.'},
    {q: 'Which change makes a confidence interval narrower?', o: ['raising confidence from 95% to 99%', 'increasing the sample size', 'a larger standard deviation', 'switching from z to t'], a: 1, w: 'SE falls like $1/\\sqrt n$. The other three widen the interval.'},
    {q: 'A sample of 100 gives a 95% margin of error 4. Roughly what sample gives margin 2?', o: ['200', '400', '150', '1000'], a: 1, w: 'Halving the margin needs four times the sample size.'},
    {q: 'Spot the error: "The 95% CI is (112, 120), so $\\mu$ lies in it with probability 0.95."', o: ['nothing is wrong', 'the probability refers to the method, not this one interval', 'it should be 0.05', 'a CI gives the probability of $H_0$'], a: 1, w: 'Once computed, the interval either contains the fixed $\\mu$ or not.'},
    {q: 'With no prior estimate of a proportion, the sample size for margin 0.05 at 95% is', o: ['385', '384', '196', '1068'], a: 0, w: '$1.96^2(0.25)/0.0025=384.16$, rounded up to 385.'}
  ],
  exam: [
    {q: 'A sample of 25 measurements has mean 52.4 and s.d. 5 (divisor $n-1$). Construct (a) 95% and (b) 99% confidence intervals for the population mean, and interpret them.', m: 8, ans: String.raw`<ol>
<li>Small sample, $\sigma$ unknown: t interval with $\nu=24$. $SE=5/\sqrt{25}=1$.</li>
<li>(a) $t_{0.025,24}=2.064$: $52.4\pm2.064=(50.34,\ 54.46)$.</li>
<li>(b) $t_{0.005,24}=2.797$: $52.4\pm2.797=(49.60,\ 55.20)$.</li>
<li>Interpretation: if we repeated this sampling many times, about 95% (respectively 99%) of the intervals built this way would contain the true mean. The 99% interval is wider because it must be more certain.</li></ol>`},
    {q: 'For the caching data of lesson m3-5 (differences 8, 9, 1, 12, 2, 12, 7, 3 ms), construct a 95% confidence interval for the mean reduction in response time. Does it agree with the paired t-test?', m: 6, ans: String.raw`<ol>
<li>$\bar{d}=6.75$, $s_d=4.3342$, $SE=4.3342/\sqrt8=1.5324$, $\nu=7$.</li>
<li>$t_{0.025,7}=2.365$; margin $=2.365\times1.5324=3.624$.</li>
<li>95% CI: $6.75\pm3.624=(3.13,\ 10.37)$ ms.</li>
<li>The interval lies wholly above 0, so a two-tailed test at 5% would reject $H_0:\mu_d=0$; this agrees with the paired t-test ($t=4.405$).</li></ol>`},
    {q: '(a) In a sample of 400 builds, 52 failed. Find a 95% CI for the true failure rate. (b) How many builds must be sampled to estimate the failure rate within $\pm0.03$ with 95% confidence if nothing is known about it?', m: 8, ans: String.raw`<ol>
<li>(a) $p=0.13$, $SE=\sqrt{0.13\times0.87/400}=0.01682$.</li>
<li>CI: $0.13\pm1.96\times0.01682=0.13\pm0.033=(0.097,\ 0.163)$.</li>
<li>(b) Worst case $p=0.5$: $n=\frac{1.96^2\times0.25}{0.03^2}=\frac{0.9604}{0.0009}=1067.1$.</li>
<li>Round up: 1068 builds.</li></ol>`},
    {q: 'A software company compares successful downloads in two network environments. Network A: 800 downloads, 664 successful. Network B: 700 downloads, 546 successful. Find the 95% confidence interval for the difference of the two population proportions, and state what it says about the claim that the proportions are equal. (The interval part of CAT-2 F2 2026-27 Q3.)', m: 4, ans: String.raw`<ol>
<li>$p_1=0.83$, $p_2=0.78$, $p_1-p_2=0.05$. [1 mark]</li>
<li>$SE=\sqrt{\frac{0.83(0.17)}{800}+\frac{0.78(0.22)}{700}}=\sqrt{0.00042152}=0.02053$. [1 mark]</li>
<li>$0.05\pm1.96(0.02053)=0.05\pm0.0402=(0.0098,\ 0.0902)$. [1 mark]</li>
<li>0 is not in the interval, so the claim of equal proportions is rejected at 5%; A is better by about 1 to 9 percentage points. [1 mark]</li></ol>`},
    {q: 'Using the CAT-2 F1 2026-27 Q4 data (Group A: 8, 6, 5, 7, 6, 8, 7, 4, 5, 6; Group B: 10, 6, 7, 8, 6, 9, 7, 6, 7, 7), construct a 95% confidence interval for the difference of the population mean scores and relate it to the test.', m: 6, ans: String.raw`<ol>
<li>$\bar x=6.2$, $\bar y=7.3$; $\sum(x-\bar x)^2=15.6$, $\sum(y-\bar y)^2=16.1$. [2 marks]</li>
<li>$S^2=31.7/18=1.7611$, $S=1.3271$, $SE=1.3271\sqrt{0.2}=0.5935$. [1 mark]</li>
<li>$t_{0.025,18}=2.101$: $-1.1\pm1.247=(-2.35,\ 0.15)$. [2 marks]</li>
<li>The interval contains 0, so the difference is not significant at 5%, agreeing with $|t|=1.85&lt;2.101$. [1 mark]</li></ol>`},
    {q: 'A random sample of 16 values from a normal population has mean 53 and sum of squares of deviations from the mean 150. Obtain (a) 95% and (b) 99% confidence limits for the population mean. (From your class slides.)', m: 6, ans: String.raw`<ol>
<li>$S^2=150/15=10$, $S=3.162$, $SE=3.162/4=0.7906$, $\nu=15$. [2 marks]</li>
<li>(a) $t_{0.025,15}=2.131$: $53\pm1.685=(51.32,\ 54.68)$. [2 marks]</li>
<li>(b) $t_{0.005,15}=2.947$: $53\pm2.330=(50.67,\ 55.33)$. [2 marks]</li></ol>`},
    {q: 'A pilot sample of 400 builds had a failure rate of 0.13. (a) How many builds are needed to estimate the failure rate within $\pm0.02$ at 95% confidence? (b) How many if the pilot is ignored? (c) Explain the difference.', m: 5, ans: String.raw`<ol>
<li>(a) $n=\frac{1.96^2(0.13)(0.87)}{0.02^2}=1086.2$, round up to 1087. [2 marks]</li>
<li>(b) $p=0.5$: $n=\frac{1.96^2(0.25)}{0.0004}=2401$. [2 marks]</li>
<li>(c) $p(1-p)$ is largest at $p=0.5$ (0.25 against 0.1131), so ignoring the pilot gives the safe but much larger worst-case sample. [1 mark]</li></ol>`}
  ]
});
