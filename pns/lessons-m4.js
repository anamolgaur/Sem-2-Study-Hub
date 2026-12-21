COURSE.lessons.push({
  id: 'm4-1',
  mod: 4,
  title: "Karl Pearson's correlation coefficient",
  min: 45,
  hy: true,
  html: String.raw`
<p class="lead">Correlation measures how strongly two quantitative variables move together in a straight-line pattern. Pearson's $r$ answers questions like "does throughput rise with the number of worker threads, and how tightly?"</p>

<h2>1. Scatter diagram and the idea of covariance</h2>
<p>Plot the $n$ pairs $(x_i,y_i)$ as points. If high $x$ goes with high $y$, the points rise: positive correlation. If high $x$ goes with low $y$, they fall: negative correlation. No pattern: no (linear) correlation.</p>
<svg viewBox="0 0 360 136" class="fig" role="img" aria-label="Three scatter plots: points rising (r near plus 1), points falling (r near minus 1), points scattered with no pattern (r near 0).">
<rect x="10" y="20" width="100" height="85" rx="4" class="s-green f-green"/>
<rect x="130" y="20" width="100" height="85" rx="4" class="s-red f-red"/>
<rect x="250" y="20" width="100" height="85" rx="4" class="s-gray f-gray"/>
<g class="d-green"><circle cx="20" cy="95" r="3"/><circle cx="30" cy="88" r="3"/><circle cx="40" cy="84" r="3"/><circle cx="50" cy="72" r="3"/><circle cx="60" cy="66" r="3"/><circle cx="70" cy="56" r="3"/><circle cx="80" cy="52" r="3"/><circle cx="90" cy="40" r="3"/><circle cx="100" cy="33" r="3"/></g>
<g class="d-red"><circle cx="140" cy="33" r="3"/><circle cx="150" cy="42" r="3"/><circle cx="160" cy="48" r="3"/><circle cx="170" cy="57" r="3"/><circle cx="180" cy="62" r="3"/><circle cx="190" cy="72" r="3"/><circle cx="200" cy="76" r="3"/><circle cx="210" cy="86" r="3"/><circle cx="220" cy="94" r="3"/></g>
<g class="d-gray"><circle cx="260" cy="40" r="3"/><circle cx="270" cy="82" r="3"/><circle cx="280" cy="55" r="3"/><circle cx="290" cy="30" r="3"/><circle cx="300" cy="92" r="3"/><circle cx="310" cy="60" r="3"/><circle cx="320" cy="45" r="3"/><circle cx="330" cy="76" r="3"/><circle cx="340" cy="50" r="3"/></g>
<text x="60" y="12" text-anchor="middle" font-size="12" class="t-green">positive</text>
<text x="180" y="12" text-anchor="middle" font-size="12" class="t-red">negative</text>
<text x="300" y="12" text-anchor="middle" font-size="12" class="t-mute">none</text>
<text x="60" y="124" text-anchor="middle" font-size="12" class="t-green">r near +1</text>
<text x="180" y="124" text-anchor="middle" font-size="12" class="t-red">r near -1</text>
<text x="300" y="124" text-anchor="middle" font-size="12" class="t-mute">r near 0</text>
</svg>
<div class="box def"><p class="t">Definition: covariance</p>
<p>$\operatorname{cov}(x,y)=\dfrac1n\sum(x-\bar{x})(y-\bar{y})$, the average product of deviations from the means. It has units (minutes times errors, say), so its size is hard to judge. Dividing by $\sigma_x\sigma_y$ removes the units and gives Pearson's $r$.</p></div>
<p>Why does the product of deviations measure direction? Draw cross-hairs at $(\bar{x},\bar{y})$. A point in quadrant I or III has deviations of the same sign, so its product is positive; a point in quadrant II or IV gives a negative product. In the compilation-time data from your problem set, four of the five points sit in the red quadrants, so $\sum(x-\bar{x})(y-\bar{y})=-105$ and $r$ is negative.</p>
<svg class="fig" viewBox="0 0 420 260" role="img" aria-label="Compilation data with quadrants around the means; four of five points lie in the negative quadrants II and IV"><text x="50" y="16" font-size="12" class="t-acc">Where do the points sit relative to the means (20, 14)?</text><line x1="50" y1="218.0" x2="404" y2="218.0" stroke="currentColor"/><line x1="50" y1="218.0" x2="50" y2="28.0" stroke="currentColor"/><line x1="50.0" y1="218" x2="50.0" y2="222" stroke="currentColor"/><text x="50.0" y="234" text-anchor="middle" font-size="11" fill="currentColor">0</text><line x1="151.1" y1="218" x2="151.1" y2="222" stroke="currentColor"/><text x="151.1" y="234" text-anchor="middle" font-size="11" fill="currentColor">10</text><line x1="252.3" y1="218" x2="252.3" y2="222" stroke="currentColor"/><text x="252.3" y="234" text-anchor="middle" font-size="11" fill="currentColor">20</text><line x1="353.4" y1="218" x2="353.4" y2="222" stroke="currentColor"/><text x="353.4" y="234" text-anchor="middle" font-size="11" fill="currentColor">30</text><line x1="46" y1="218.0" x2="50" y2="218.0" stroke="currentColor"/><text x="44" y="222.0" text-anchor="end" font-size="11" fill="currentColor">7.5</text><line x1="46" y1="180.0" x2="50" y2="180.0" stroke="currentColor"/><text x="44" y="184.0" text-anchor="end" font-size="11" fill="currentColor">10</text><line x1="46" y1="142.0" x2="50" y2="142.0" stroke="currentColor"/><text x="44" y="146.0" text-anchor="end" font-size="11" fill="currentColor">12.5</text><line x1="46" y1="104.0" x2="50" y2="104.0" stroke="currentColor"/><text x="44" y="108.0" text-anchor="end" font-size="11" fill="currentColor">15</text><line x1="46" y1="66.0" x2="50" y2="66.0" stroke="currentColor"/><text x="44" y="70.0" text-anchor="end" font-size="11" fill="currentColor">17.5</text><line x1="46" y1="28.0" x2="50" y2="28.0" stroke="currentColor"/><text x="44" y="32.0" text-anchor="end" font-size="11" fill="currentColor">20</text><text x="227.0" y="254" text-anchor="middle" font-size="11" class="t-mute">X: compilation time (min)</text><text x="12" y="123.0" text-anchor="middle" font-size="11" class="t-mute" transform="rotate(-90 12 123.0)">Y: errors</text><rect x="252.3" y="28.0" width="151.7" height="91.2" class="f-green" stroke="none"/><rect x="50.0" y="119.2" width="202.3" height="98.8" class="f-green" stroke="none"/><rect x="50.0" y="28.0" width="202.3" height="91.2" class="f-red" stroke="none"/><rect x="252.3" y="119.2" width="151.7" height="98.8" class="f-red" stroke="none"/><text x="400.0" y="42.0" font-size="11" class="t-green" text-anchor="end">I: (+)(+) &gt; 0</text><text x="54.0" y="42.0" font-size="11" class="t-red">II: (&#8722;)(+) &lt; 0</text><text x="54.0" y="212.0" font-size="11" class="t-green">III: (&#8722;)(&#8722;) &gt; 0</text><text x="400.0" y="212.0" font-size="11" class="t-red" text-anchor="end">IV: (+)(&#8722;) &lt; 0</text><line x1="252.3" y1="28" x2="252.3" y2="218.0" class="s-gray" stroke-dasharray="4 3"/><line x1="50" y1="119.2" x2="404" y2="119.2" class="s-gray" stroke-dasharray="4 3"/><circle cx="151.1" cy="58.4" r="4" class="d-blue"/><circle cx="201.7" cy="88.8" r="4" class="d-blue"/><circle cx="252.3" cy="104.0" r="4" class="d-blue"/><circle cx="302.9" cy="164.8" r="4" class="d-blue"/><circle cx="353.4" cy="180.0" r="4" class="d-blue"/><circle cx="252.3" cy="119.2" r="5" class="d-amber"/></svg>

<div class="box formula"><p class="t">Formula: Pearson's r</p>
$$r=\frac{\operatorname{cov}(x,y)}{\sigma_x\sigma_y}=\frac{\sum(x-\bar{x})(y-\bar{y})}{\sqrt{\sum(x-\bar{x})^2\,\sum(y-\bar{y})^2}}=\frac{S_{xy}}{\sqrt{S_{xx}S_{yy}}}$$
<p>Computing form (raw sums):</p>
$$r=\frac{n\sum xy-\sum x\sum y}{\sqrt{\left[n\sum x^2-(\sum x)^2\right]\left[n\sum y^2-(\sum y)^2\right]}}$$
<p>From variances of sums and differences: $\sigma_{x\pm y}^2=\sigma_x^2+\sigma_y^2\pm2r\sigma_x\sigma_y$, so $r=\dfrac{\sigma_x^2+\sigma_y^2-\sigma_{x-y}^2}{2\sigma_x\sigma_y}=\dfrac{\sigma_{x+y}^2-\sigma_x^2-\sigma_y^2}{2\sigma_x\sigma_y}$.</p>
<p>Shortcut sums: $S_{xx}=\sum x^2-\dfrac{(\sum x)^2}{n}$, $S_{xy}=\sum xy-\dfrac{\sum x\sum y}{n}$.</p></div>

<h2>2. Properties (often asked as theory)</h2>
<ul>
<li>$-1\le r\le1$. $r=\pm1$: all points on a straight line. $r=0$: no <b>linear</b> relation.</li>
<li>$r$ is a pure number, independent of <b>change of origin and scale</b>: if $u=\frac{x-a}{h}$, $v=\frac{y-b}{k}$ with $h,k&gt;0$, then $r_{uv}=r_{xy}$. (If $h$ and $k$ have opposite signs, the sign flips.)</li>
<li>$r_{xy}=r_{yx}$ (symmetric).</li>
<li>Independent variables have $r=0$, but $r=0$ does not imply independence (see the parabola below).</li>
<li>Correlation is not causation: CPU temperature and page faults may both rise because of load.</li>
</ul>
<div class="tw"><table>
<tr><th class="l">$|r|$</th><th class="l">Usual description</th><th class="l">Example reading</th></tr>
<tr><td class="l g">0.9 to 1</td><td class="l">very strong</td><td class="l">points hug a line</td></tr>
<tr><td class="l b">0.7 to 0.9</td><td class="l">strong</td><td class="l">clear band</td></tr>
<tr><td class="l y">0.4 to 0.7</td><td class="l">moderate</td><td class="l">visible trend, much scatter</td></tr>
<tr><td class="l r">below 0.4</td><td class="l">weak</td><td class="l">hard to see by eye</td></tr>
</table></div>
<div class="cards">
<div class="card2 purple"><b>Zero r, full dependence</b>For $x=-3,\dots,3$ and $y=x^2$, the left half cancels the right half: $\sum(x-\bar{x})(y-\bar{y})=0$, so $r=0$, yet $y$ is completely determined by $x$.</div>
<div class="card2 red"><b>Outliers</b>One wild point can drag $r$ a long way, even reverse its sign. Always look at the scatter plot first.</div>
<div class="card2 amber"><b>Restricted range</b>Correlation computed over a narrow slice of $x$ values is usually weaker than over the full range.</div>
<div class="card2 teal"><b>Lurking variable</b>Ice-cream sales and drownings are correlated because both rise in summer. A third variable can create correlation.</div>
</div>
<svg class="fig" viewBox="0 0 420 230" role="img" aria-label="Points on the parabola y = x squared from x = -3 to 3; Pearson r is exactly zero"><text x="50" y="16" font-size="12" class="t-acc">Perfect dependence, yet r = 0</text><line x1="50" y1="188.0" x2="404" y2="188.0" stroke="currentColor"/><line x1="50" y1="188.0" x2="50" y2="28.0" stroke="currentColor"/><line x1="50.0" y1="188" x2="50.0" y2="192" stroke="currentColor"/><text x="50.0" y="204" text-anchor="middle" font-size="11" fill="currentColor">-4</text><line x1="144.7" y1="188" x2="144.7" y2="192" stroke="currentColor"/><text x="144.7" y="204" text-anchor="middle" font-size="11" fill="currentColor">-2</text><line x1="239.3" y1="188" x2="239.3" y2="192" stroke="currentColor"/><text x="239.3" y="204" text-anchor="middle" font-size="11" fill="currentColor">0</text><line x1="334.0" y1="188" x2="334.0" y2="192" stroke="currentColor"/><text x="334.0" y="204" text-anchor="middle" font-size="11" fill="currentColor">2</text><line x1="46" y1="188.0" x2="50" y2="188.0" stroke="currentColor"/><text x="44" y="192.0" text-anchor="end" font-size="11" fill="currentColor">-2.5</text><line x1="46" y1="155.7" x2="50" y2="155.7" stroke="currentColor"/><text x="44" y="159.7" text-anchor="end" font-size="11" fill="currentColor">0</text><line x1="46" y1="123.5" x2="50" y2="123.5" stroke="currentColor"/><text x="44" y="127.5" text-anchor="end" font-size="11" fill="currentColor">2.5</text><line x1="46" y1="91.2" x2="50" y2="91.2" stroke="currentColor"/><text x="44" y="95.2" text-anchor="end" font-size="11" fill="currentColor">5</text><line x1="46" y1="59.0" x2="50" y2="59.0" stroke="currentColor"/><text x="44" y="63.0" text-anchor="end" font-size="11" fill="currentColor">7.5</text><text x="227.0" y="224" text-anchor="middle" font-size="11" class="t-mute">x</text><text x="12" y="108.0" text-anchor="middle" font-size="11" class="t-mute" transform="rotate(-90 12 108.0)">y = x squared</text><polyline points="97.3,39.6 102.1,47.2 106.8,54.6 111.5,61.7 116.3,68.5 121.0,75.1 125.7,81.4 130.5,87.5 135.2,93.3 139.9,98.8 144.7,104.1 149.4,109.2 154.1,113.9 158.9,118.5 163.6,122.7 168.3,126.7 173.0,130.5 177.8,133.9 182.5,137.2 187.2,140.1 192.0,142.8 196.7,145.3 201.4,147.5 206.2,149.4 210.9,151.1 215.6,152.5 220.4,153.7 225.1,154.6 229.8,155.2 234.6,155.6 239.3,155.7 244.0,155.6 248.8,155.2 253.5,154.6 258.2,153.7 263.0,152.5 267.7,151.1 272.4,149.4 277.2,147.5 281.9,145.3 286.6,142.8 291.4,140.1 296.1,137.2 300.8,133.9 305.6,130.5 310.3,126.7 315.0,122.7 319.8,118.5 324.5,113.9 329.2,109.2 334.0,104.1 338.7,98.8 343.4,93.3 348.2,87.5 352.9,81.4 357.6,75.1 362.4,68.5 367.1,61.7 371.8,54.6 376.6,47.2 381.3,39.6" fill="none" class="s-purple" stroke-width="2"/><circle cx="97.3" cy="39.6" r="4" class="d-purple"/><circle cx="144.7" cy="104.1" r="4" class="d-purple"/><circle cx="192.0" cy="142.8" r="4" class="d-purple"/><circle cx="239.3" cy="155.7" r="4" class="d-purple"/><circle cx="286.6" cy="142.8" r="4" class="d-purple"/><circle cx="334.0" cy="104.1" r="4" class="d-purple"/><circle cx="381.3" cy="39.6" r="4" class="d-purple"/></svg>

<h2>3. Worked examples</h2>
<p>Click through the problem-set example first, then try the rest.</p>
<div class="steps">
<div class="st"><b>Step 1: means.</b> Compilation time $X$: 10, 15, 20, 25, 30; errors $Y$: 18, 16, 15, 11, 10. $\bar{X}=100/5=20$, $\bar{Y}=70/5=14$.</div>
<div class="st"><b>Step 2: deviations.</b> $X-\bar{X}$: $-10,-5,0,5,10$. $Y-\bar{Y}$: $4,2,1,-3,-4$. Both columns add to 0 (a free check).</div>
<div class="st"><b>Step 3: products and squares.</b> Products: $-40,-10,0,-15,-40$, total $-105$. $\sum(X-\bar{X})^2=250$, $\sum(Y-\bar{Y})^2=16+4+1+9+16=46$.</div>
<div class="st"><b>Step 4: divide.</b> $r=\dfrac{-105}{\sqrt{250\times46}}=\dfrac{-105}{107.24}=-0.979$.</div>
<div class="st"><b>Step 5: interpret.</b> Very strong negative linear association: longer compilation times go with fewer errors in this data. This does not prove that one causes the other.</div>
</div>

<div class="wex"><p class="lab">Worked example 1 (deviations from the mean)</p>
<p class="q">Worker threads $x$ and throughput $y$ (requests/s): (2, 30), (4, 52), (6, 70), (8, 85), (10, 96), (12, 104), (14, 109). Find $r$.</p>
<p class="sol">Solution</p>
<ol><li>$\bar{x}=56/7=8$, $\bar{y}=546/7=78$.</li>
<li>$X=x-8$: $-6,-4,-2,0,2,4,6$. $Y=y-78$: $-48,-26,-8,7,18,26,31$.</li>
<li>$\sum X^2=112$, $\sum Y^2=2304+676+64+49+324+676+961=5054$.</li>
<li>$\sum XY=288+104+16+0+36+104+186=734$.</li>
<li>$r=\frac{734}{\sqrt{112\times5054}}=\frac{734}{752.36}=0.9756$.</li></ol>
<p class="ans">Answer: $r=0.976$, a very strong positive correlation (though the curve is flattening, a hint that the relation is not exactly linear).</p></div>

<div class="wex"><p class="lab">Worked example 2 (change of origin and scale)</p>
<p class="q">Request rate $x$ (per min) and CPU temperature $y$ (deg C): (1200, 52), (1400, 58), (1600, 61), (1800, 67), (2000, 70), (2200, 76). Find $r$ using $u=(x-1600)/200$, $v=y-64$.</p>
<p class="sol">Solution</p>
<ol><li>$u$: $-2,-1,0,1,2,3$; $v$: $-12,-6,-3,3,6,12$.</li>
<li>$\sum u=3$, $\sum v=0$, $\sum u^2=19$, $\sum v^2=378$, $\sum uv=24+6+0+3+12+36=81$, $n=6$.</li>
<li>$r=\frac{6(81)-3(0)}{\sqrt{[6(19)-9][6(378)-0]}}=\frac{486}{\sqrt{105\times2268}}=\frac{486}{488.0}=0.9959$.</li></ol>
<p class="ans">Answer: $r=0.996$. Because $r$ ignores change of origin and scale, this equals $r_{xy}$.</p></div>

<div class="wex"><p class="lab">Worked example 3 (from variances)</p>
<p class="q">$\sigma_x=5$, $\sigma_y=4$ and the s.d. of $x-y$ is 3. Find $r$.</p>
<p class="sol">Solution</p>
<ol><li>$\sigma_{x-y}^2=\sigma_x^2+\sigma_y^2-2r\sigma_x\sigma_y$.</li>
<li>$9=25+16-2r(20)\Rightarrow 40r=32$.</li></ol>
<p class="ans">Answer: $r=0.8$.</p></div>

<div class="wex"><p class="lab">Worked example 4 (from your problem set: compilation time and errors)</p>
<p class="q">A software team records compilation time $X$ (minutes) and number of errors found $Y$: (10, 18), (15, 16), (20, 15), (25, 11), (30, 10). Calculate Pearson's correlation coefficient and interpret it.</p>
<p class="sol">Solution</p>
<ol><li>$\bar{X}=100/5=20$, $\bar{Y}=70/5=14$.</li>
<li>Deviation table:
<div class="tw"><table><tr><th>$X$</th><th>$Y$</th><th>$X-\bar{X}$</th><th>$Y-\bar{Y}$</th><th>product</th><th>$(X-\bar{X})^2$</th><th>$(Y-\bar{Y})^2$</th></tr>
<tr><td>10</td><td>18</td><td>$-10$</td><td>4</td><td class="r">$-40$</td><td>100</td><td>16</td></tr>
<tr><td>15</td><td>16</td><td>$-5$</td><td>2</td><td class="r">$-10$</td><td>25</td><td>4</td></tr>
<tr><td>20</td><td>15</td><td>0</td><td>1</td><td>0</td><td>0</td><td>1</td></tr>
<tr><td>25</td><td>11</td><td>5</td><td>$-3$</td><td class="r">$-15$</td><td>25</td><td>9</td></tr>
<tr><td>30</td><td>10</td><td>10</td><td>$-4$</td><td class="r">$-40$</td><td>100</td><td>16</td></tr>
<tr class="hl"><th>Total</th><th></th><th>0</th><th>0</th><th>$-105$</th><th>250</th><th>46</th></tr></table></div></li>
<li>$r=\dfrac{-105}{\sqrt{250\times46}}=\dfrac{-105}{\sqrt{11500}}=\dfrac{-105}{107.24}=-0.979$.</li></ol>
<p class="ans">Answer: $r\approx-0.979$, a very strong negative linear association: longer compilation times go with fewer errors in this data. Correlation alone does not show that one causes the other.</p></div>

<div class="wex"><p class="lab">Worked example 5 (raw-sum computing form)</p>
<p class="q">Hours of practice $x$ and test score $y$ of six students: (2, 40), (4, 50), (5, 55), (6, 62), (8, 70), (10, 85). Find $r$ using raw sums.</p>
<p class="sol">Solution</p>
<ol><li>$n=6$, $\sum x=35$, $\sum y=362$, $\sum x^2=245$, $\sum y^2=23094$, $\sum xy=2337$.</li>
<li>Numerator: $6(2337)-35(362)=14022-12670=1352$.</li>
<li>$6(245)-35^2=1470-1225=245$; $6(23094)-362^2=138564-131044=7520$.</li>
<li>$r=\dfrac{1352}{\sqrt{245\times7520}}=\dfrac{1352}{1357.35}=0.996$.</li></ol>
<p class="ans">Answer: $r=0.996$, very strong positive correlation. The raw form avoids messy decimal means; it is the fastest choice when $\bar{x}$ or $\bar{y}$ is not a whole number.</p></div>

<div class="wex"><p class="lab">Worked example 6 (variance of a sum)</p>
<p class="q">$\sigma_x=3$, $\sigma_y=4$ and $\sigma_{x+y}=6$. Find $r$ and $\operatorname{cov}(x,y)$.</p>
<p class="sol">Solution</p>
<ol><li>$\sigma_{x+y}^2=\sigma_x^2+\sigma_y^2+2\operatorname{cov}(x,y)$: $36=9+16+2\operatorname{cov}$, so $\operatorname{cov}=5.5$.</li>
<li>$r=\dfrac{5.5}{3\times4}=0.458$.</li></ol>
<p class="ans">Answer: $\operatorname{cov}=5.5$, $r=0.458$ (moderate positive).</p></div>

<div class="wex"><p class="lab">Worked example 7 (an outlier changes everything)</p>
<p class="q">Add the point (60, 30), a mistyped record, to the compilation data of example 4. Recompute $r$.</p>
<p class="sol">Solution</p>
<ol><li>Now $n=6$, $\bar{X}=160/6=26.667$, $\bar{Y}=100/6=16.667$.</li>
<li>$S_{xx}=1583.33$, $S_{yy}=259.33$, $S_{xy}=428.33$ (using $S_{xy}=\sum xy-\sum x\sum y/n$).</li>
<li>$r=\dfrac{428.33}{\sqrt{1583.33\times259.33}}=\dfrac{428.33}{640.79}=+0.668$.</li></ol>
<p class="ans">Answer: one bad point turns $r=-0.979$ into $r=+0.668$. Always plot the data and check suspicious records before trusting $r$.</p></div>
<svg class="fig" viewBox="0 0 420 260" role="img" aria-label="Five points with a falling line; adding an outlier at (60,30) makes the fitted relation rise"><text x="50" y="16" font-size="12" class="t-acc">One outlier flips the sign of r</text><line x1="50" y1="218.0" x2="404" y2="218.0" stroke="currentColor"/><line x1="50" y1="218.0" x2="50" y2="28.0" stroke="currentColor"/><line x1="50.0" y1="218" x2="50.0" y2="222" stroke="currentColor"/><text x="50.0" y="234" text-anchor="middle" font-size="11" fill="currentColor">0</text><line x1="158.9" y1="218" x2="158.9" y2="222" stroke="currentColor"/><text x="158.9" y="234" text-anchor="middle" font-size="11" fill="currentColor">20</text><line x1="267.8" y1="218" x2="267.8" y2="222" stroke="currentColor"/><text x="267.8" y="234" text-anchor="middle" font-size="11" fill="currentColor">40</text><line x1="376.8" y1="218" x2="376.8" y2="222" stroke="currentColor"/><text x="376.8" y="234" text-anchor="middle" font-size="11" fill="currentColor">60</text><line x1="46" y1="218.0" x2="50" y2="218.0" stroke="currentColor"/><text x="44" y="222.0" text-anchor="end" font-size="11" fill="currentColor">0</text><line x1="46" y1="163.7" x2="50" y2="163.7" stroke="currentColor"/><text x="44" y="167.7" text-anchor="end" font-size="11" fill="currentColor">10</text><line x1="46" y1="109.4" x2="50" y2="109.4" stroke="currentColor"/><text x="44" y="113.4" text-anchor="end" font-size="11" fill="currentColor">20</text><line x1="46" y1="55.1" x2="50" y2="55.1" stroke="currentColor"/><text x="44" y="59.1" text-anchor="end" font-size="11" fill="currentColor">30</text><text x="227.0" y="254" text-anchor="middle" font-size="11" class="t-mute">X</text><text x="12" y="123.0" text-anchor="middle" font-size="11" class="t-mute" transform="rotate(-90 12 123.0)">Y</text><line x1="50.0" y1="96.4" x2="340.5" y2="218.0" class="s-acc" stroke-width="2.2"/><line x1="50.0" y1="166.7" x2="404.0" y2="71.2" class="s-amber" stroke-width="2.2" stroke-dasharray="7 4"/><circle cx="104.5" cy="120.3" r="4" class="d-blue"/><circle cx="131.7" cy="131.1" r="4" class="d-blue"/><circle cx="158.9" cy="136.6" r="4" class="d-blue"/><circle cx="186.2" cy="158.3" r="4" class="d-blue"/><circle cx="213.4" cy="163.7" r="4" class="d-blue"/><circle cx="376.8" cy="55.1" r="5" class="d-red"/><text x="368.8" y="59.1" font-size="11" class="t-red" text-anchor="end">outlier (60, 30)</text><line x1="64" y1="42" x2="82" y2="42" class="s-acc" stroke-width="3"/><text x="88" y="46" font-size="11" class="t-acc">fit to 5 points: r = -0.979</text><line x1="64" y1="58" x2="82" y2="58" class="s-amber" stroke-width="3" stroke-dasharray="7 4"/><text x="88" y="62" font-size="11" class="t-amber">fit to 6 points: r = +0.668</text></svg>

<div class="reveal"><button type="button" class="btn">Try it first: is this table possible?</button><div hidden>
<p>A student reports $\sum(x-\bar{x})^2=40$, $\sum(y-\bar{y})^2=10$, $\sum(x-\bar{x})(y-\bar{y})=25$. Is that possible?</p>
<p>No: $r=25/\sqrt{400}=25/20=1.25&gt;1$. By Cauchy-Schwarz, $S_{xy}^2\le S_{xx}S_{yy}$ always, so at least one sum is wrong.</p></div></div>

<div class="tool"><p class="tt">Guess the correlation <span>new random scatter each round</span></p>
<div class="row"><button class="btn p" data-x="gnew">New scatter</button> your guess $r$ = <input data-x="gin" size="6" value="0"> <button class="btn" data-x="gchk">Check</button></div>
<div data-x="gsvg"></div>
<div class="out" data-x="gout">Press "New scatter", estimate r from the picture, then check.</div></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Mixing formulas: using $\sum xy$ (raw) with deviations from the mean in the denominator. Use one form throughout.</li>
<li>Arithmetic sign errors in $\sum XY$: products of two negative deviations are positive.</li>
<li>Getting $|r|&gt;1$ and not noticing. That always means an arithmetic error.</li>
<li>Concluding "no relation" from $r\approx0$ when the scatter shows a curve.</li>
<li>Using $n-1$ in the covariance but $n$ in the standard deviations. Either is fine if used consistently; mixed, they give a wrong $r$.</li>
</ul></div>
<div class="box exam"><p class="t">Asked in FAT F1 Nov 2026 (Q8 part ii)</p><p>The coefficient of correlation from ten $(X,Y)$ pairs, inside a 10-mark regression question. Solved in lesson m4-3 ($r=-0.394$).</p></div>
<div class="box tip"><p class="t">Exam tip</p><p>Draw the full deviation table (as in example 4) with a Total row. Examiners give step marks for $\bar{x}$, $\bar{y}$, the three sums, the formula, and the interpretation sentence ("strong negative linear relation; correlation is not causation").</p></div>
<p>The calculator in lesson m4-3 computes $r$, Spearman's $\rho$ and both regression lines from pasted data.</p>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Pearson r in terms of S's</div><div class="bk">$r=S_{xy}/\sqrt{S_{xx}S_{yy}}$</div></div>
<div class="flip"><div class="fr">Range of r</div><div class="bk">$-1\le r\le1$; $\pm1$ only for points exactly on a line</div></div>
<div class="flip"><div class="fr">Effect of $u=(x-a)/h$, $v=(y-b)/k$</div><div class="bk">$r_{uv}=r_{xy}$ if $h,k$ have the same sign; sign flips otherwise</div></div>
<div class="flip"><div class="fr">Does $r=0$ mean independent?</div><div class="bk">No. Only no linear relation (e.g. $y=x^2$ on symmetric $x$)</div></div>
<div class="flip"><div class="fr">$r$ from $\sigma_x,\sigma_y,\sigma_{x-y}$</div><div class="bk">$r=(\sigma_x^2+\sigma_y^2-\sigma_{x-y}^2)/(2\sigma_x\sigma_y)$</div></div>
<div class="flip"><div class="fr">Quadrants I and III around the means</div><div class="bk">positive products: push r up</div></div>
<div class="flip"><div class="fr">Units of r</div><div class="bk">none: a pure number</div></div>
<div class="flip"><div class="fr">Correlation vs causation</div><div class="bk">a lurking third variable can produce correlation without cause</div></div>
</div>
`,
  quiz: [
    {q: 'Pearson\'s $r$ always lies between', o: ['0 and 1', '$-1$ and 1', '$-\\infty$ and $\\infty$', '0 and $\\infty$'], a: 1, w: 'By the Cauchy-Schwarz inequality $|r|\\le1$. It can be negative, so "0 and 1" is wrong; it is bounded, so the infinite ranges are wrong.'},
    {q: 'If $u=(x-10)/2$ and $v=(y-5)/3$, then $r_{uv}$ equals', o: ['$r_{xy}$', '$-r_{xy}$', '$6r_{xy}$', '$r_{xy}/6$'], a: 0, w: 'Correlation is unchanged by change of origin and positive scale; the scale factors cancel between numerator and denominator, so no factor 6 appears and the sign stays.'},
    {q: '$r=0$ between $x$ and $y$ means', o: ['$x$ and $y$ are independent', 'no linear relationship', '$y$ is constant', 'perfect relationship'], a: 1, w: '$r$ measures only linear association; a curved relation (like $y=x^2$) can give $r=0$, so independence does not follow. $y$ constant makes $r$ undefined, not 0.'},
    {q: String.raw`$S_{xx}=40$, $S_{yy}=90$, $S_{xy}=-48$. Then $r$ is`, o: ['0.8', '$-0.8$', '$-0.013$', '$-1.2$'], a: 1, w: String.raw`$r=-48/\sqrt{3600}=-48/60=-0.8$. The sign follows $S_{xy}$; $-1.2$ forgets the square root; $-0.013$ divides by the product instead of its root.`},
    {q: String.raw`$\sigma_x=3$, $\sigma_y=4$, $\operatorname{cov}(x,y)=6$. Then $r$ is`, o: ['0.5', '2', '0.25', '0.75'], a: 0, w: String.raw`$r=6/(3\times4)=0.5$. Values above 1 (like 2) are impossible; 0.25 and 0.75 come from dividing by the wrong product.`},
    {q: String.raw`$r_{xy}=0.6$. If $u=(x-5)/2$ and $v=(8-y)/3$, then $r_{uv}$ is`, o: ['0.6', '$-0.6$', '0.1', '$-0.1$'], a: 1, w: String.raw`$v=(8-y)/3=-(y-8)/3$ has a negative scale factor, so the sign flips: $r_{uv}=-0.6$. The size never changes, so 0.1 is wrong.`},
    {q: String.raw`$n=5$, $\sum x=15$, $\sum y=40$, $\sum xy=130$, $\sum x^2=55$, $\sum y^2=340$. Then $r$ is about`, o: ['0.50', '0.71', '0.87', '1.00'], a: 1, w: String.raw`Numerator $5(130)-15(40)=50$; $5(55)-225=50$; $5(340)-1600=100$; $r=50/\sqrt{5000}=0.707$.`},
    {q: 'A student gets $r=1.12$. The most likely explanation is', o: ['very strong correlation', 'an arithmetic error', 'the data are ranks', 'the sample is small'], a: 1, w: '$|r|$ can never exceed 1 for any data set, of any size or type, so the calculation must be wrong.'},
    {q: 'Which value shows the strongest linear relationship?', o: ['0.85', '$-0.92$', '0.30', '0'], a: 1, w: 'Strength is judged by $|r|$; $|-0.92|=0.92$ is the largest. The sign only gives the direction.'},
    {q: 'If every point satisfies $y=3-2x$ exactly, then $r$ is', o: ['$-2$', '$-1$', '1', '0'], a: 1, w: 'All points lie on a falling straight line, so $r=-1$. The slope $-2$ is not the correlation.'},
    {q: String.raw`$\sigma_x=3$, $\sigma_y=4$, $\sigma_{x+y}=6$. Then $r$ is about`, o: ['0.46', '0.92', '$-0.46$', '0.25'], a: 0, w: String.raw`$36=9+16+2r(12)$ gives $r=11/24=0.458$. A negative answer would need $\sigma_{x+y}^2<25$.`},
    {q: 'Adding a single extreme outlier to a small data set can', o: ['never change r', 'only make r closer to 0', 'change r a lot, even its sign', 'only make r closer to 1'], a: 2, w: 'r uses squared deviations, so one far point dominates all three sums. In the compilation data it changed r from $-0.979$ to $+0.668$.'},
    {q: 'The units of the correlation coefficient are', o: ['units of x times units of y', 'units of y per unit of x', 'none', 'squared units of y'], a: 2, w: 'Covariance has units of x times y; dividing by $\\sigma_x\\sigma_y$ cancels them. "Units of y per unit of x" describes a regression slope.'},
    {q: 'For points around the means, products $(x-\\bar x)(y-\\bar y)$ are negative in', o: ['quadrants I and III', 'quadrants II and IV', 'all quadrants', 'no quadrant'], a: 1, w: 'In II and IV one deviation is positive and the other negative, so the product is negative; I and III give positive products.'}
  ],
  exam: [
    {q: 'Daily active users $y$ (hundreds) of an app in its first 10 weeks $x$: (1, 10), (2, 12), (3, 16), (4, 28), (5, 25), (6, 36), (7, 41), (8, 49), (9, 40), (10, 50). Compute Karl Pearson\'s coefficient of correlation and interpret it.', m: 8, ans: String.raw`<ol>
<li>$n=10$, $\sum x=55$, $\sum y=307$, $\sum x^2=385$, $\sum y^2=11387$, $\sum xy=2074$.</li>
<li>Numerator: $n\sum xy-\sum x\sum y=20740-16885=3855$.</li>
<li>$n\sum x^2-(\sum x)^2=3850-3025=825$; $n\sum y^2-(\sum y)^2=113870-94249=19621$.</li>
<li>$r=\frac{3855}{\sqrt{825\times19621}}=\frac{3855}{4023.4}=0.958$.</li>
<li>Very strong positive correlation: users grow almost linearly with time.</li></ol>`},
    {q: 'Calculate the correlation coefficient for the following data: x: 65, 66, 67, 67, 68, 69, 70, 72; y: 67, 68, 65, 68, 72, 72, 69, 71.', m: 8, ans: String.raw`<ol>
<li>$\bar{x}=544/8=68$, $\bar{y}=552/8=69$.</li>
<li>$X=x-68$: $-3,-2,-1,-1,0,1,2,4$; $Y=y-69$: $-2,-1,-4,-1,3,3,0,2$.</li>
<li>$\sum X^2=9+4+1+1+0+1+4+16=36$; $\sum Y^2=4+1+16+1+9+9+0+4=44$.</li>
<li>$\sum XY=6+2+4+1+0+3+0+8=24$.</li>
<li>$r=\frac{24}{\sqrt{36\times44}}=\frac{24}{39.80}=0.603$. Moderate positive correlation.</li></ol>`},
    {q: 'Prove that the correlation coefficient lies between $-1$ and $+1$, and that it is independent of change of origin and scale.', m: 8, ans: String.raw`<ol>
<li>Let $X=\frac{x-\bar{x}}{\sigma_x}$, $Y=\frac{y-\bar{y}}{\sigma_y}$. Then $\frac1n\sum X^2=\frac1n\sum Y^2=1$ and $\frac1n\sum XY=r$.</li>
<li>$\frac1n\sum(X\pm Y)^2\ge0\Rightarrow 1+1\pm2r\ge0\Rightarrow 1\pm r\ge0$. So $r\ge-1$ and $r\le1$.</li>
<li>Equality holds only when $X\pm Y=0$ for every point, i.e. all points lie on a line.</li>
<li>Let $u=\frac{x-a}{h}$, $v=\frac{y-b}{k}$ ($h,k&gt;0$). Then $x-\bar{x}=h(u-\bar{u})$, $y-\bar{y}=k(v-\bar{v})$.</li>
<li>$r_{xy}=\frac{hk\sum(u-\bar{u})(v-\bar{v})}{\sqrt{h^2\sum(u-\bar{u})^2\,k^2\sum(v-\bar{v})^2}}=r_{uv}$. Hence $r$ is unaffected by change of origin and scale.</li></ol>
<p>Marking: 4 marks for the bound (with the equality case), 4 marks for the invariance.</p>`},
    {q: 'Memory allocated $x$ (GB) and page faults per second $y$ were recorded for six runs: (2, 95), (4, 80), (6, 70), (8, 52), (10, 41), (12, 28). Calculate Karl Pearson\'s correlation coefficient and interpret it. (CAT-style)', m: 10, ans: String.raw`<ol>
<li>$\bar{x}=42/6=7$, $\bar{y}=366/6=61$.</li>
<li>$X=x-7$: $-5,-3,-1,1,3,5$. $Y=y-61$: $34,19,9,-9,-20,-33$.</li>
<li>$XY$: $-170,-57,-9,-9,-60,-165$; $\sum XY=-470$.</li>
<li>$\sum X^2=25+9+1+1+9+25=70$; $\sum Y^2=1156+361+81+81+400+1089=3168$.</li>
<li>$r=\dfrac{-470}{\sqrt{70\times3168}}=\dfrac{-470}{470.91}=-0.998$.</li>
<li>Interpretation: an almost perfect negative linear relation; more memory goes with fewer page faults over this range.</li></ol>
<p>Marking: 2 means, 4 table, 2 formula and value, 2 interpretation.</p>`},
    {q: 'For 10 pairs of observations: $\sum x=140$, $\sum y=150$, $\sum(x-10)^2=180$, $\sum(y-15)^2=215$, $\sum(x-10)(y-15)=60$. Find the coefficient of correlation. (CAT-style)', m: 6, ans: String.raw`<ol>
<li>Let $u=x-10$, $v=y-15$. Then $\sum u=140-100=40$, $\sum v=150-150=0$.</li>
<li>$S_{uu}=\sum u^2-\frac{(\sum u)^2}{n}=180-\frac{1600}{10}=20$; $S_{vv}=215-0=215$; $S_{uv}=\sum uv-\frac{\sum u\sum v}{n}=60-0=60$.</li>
<li>Since $r$ is unaffected by change of origin, $r_{xy}=r_{uv}=\dfrac{60}{\sqrt{20\times215}}=\dfrac{60}{65.57}=0.915$.</li></ol>
<p>Note: forgetting the $(\sum u)^2/n$ correction gives $60/\sqrt{180\times215}=0.305$, a common wrong answer.</p>`},
    {q: 'Show by an example that $r=0$ does not imply independence. Also explain, with a computing example, why correlation does not imply causation.', m: 5, ans: String.raw`<ul>
<li>Take $x=-3,-2,-1,0,1,2,3$ and $y=x^2$: $9,4,1,0,1,4,9$. $\bar{x}=0$, so $S_{xy}=\sum x(y-\bar{y})=\sum x^3-\bar{y}\sum x=0-0=0$. Hence $r=0$, though $y$ is a function of $x$: they are fully dependent. $r$ detects only linear relations.</li>
<li>Causation: in a data centre, fan speed and disk error rate may be strongly correlated because both rise with server load (a lurking variable). Raising fan speed does not create disk errors. Only a controlled experiment can establish cause.</li></ul>`},
    {q: 'Given $\operatorname{var}(x+y)=40$, $\operatorname{var}(x-y)=16$ and $\sigma_x=4$, find $\sigma_y$, $\operatorname{cov}(x,y)$ and $r$.', m: 6, ans: String.raw`<ol>
<li>$\operatorname{var}(x\pm y)=\sigma_x^2+\sigma_y^2\pm2\operatorname{cov}$.</li>
<li>Adding: $2(\sigma_x^2+\sigma_y^2)=56$, so $\sigma_x^2+\sigma_y^2=28$ and $\sigma_y^2=12$, $\sigma_y=3.464$.</li>
<li>Subtracting: $4\operatorname{cov}=40-16=24$, $\operatorname{cov}=6$.</li>
<li>$r=\dfrac{6}{4\times3.464}=0.433$.</li></ol>
<p>General result: $r=\dfrac{\sigma_{x+y}^2-\sigma_{x-y}^2}{4\sigma_x\sigma_y}$.</p>`}
  ],
  init: function (root) {
    function q(k) { return root.querySelector('[data-x="' + k + '"]'); }
    var cur = null;
    function gauss() { var u = 1 - Math.random(), v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
    function make() {
      var target = Math.round((Math.random() * 1.9 - 0.95) * 100) / 100, n = 30, x = [], y = [], i;
      for (i = 0; i < n; i++) { var a = gauss(), b = gauss(); x.push(a); y.push(target * a + Math.sqrt(1 - target * target) * b); }
      var mx = 0, my = 0, sxx = 0, syy = 0, sxy = 0;
      for (i = 0; i < n; i++) { mx += x[i] / n; my += y[i] / n; }
      for (i = 0; i < n; i++) { sxx += (x[i] - mx) * (x[i] - mx); syy += (y[i] - my) * (y[i] - my); sxy += (x[i] - mx) * (y[i] - my); }
      cur = sxy / Math.sqrt(sxx * syy);
      var x0 = Math.min.apply(null, x), x1 = Math.max.apply(null, x), y0 = Math.min.apply(null, y), y1 = Math.max.apply(null, y);
      var s = '<svg viewBox="0 0 300 200" class="fig" role="img" aria-label="Random scatter plot for guessing r"><rect x="10" y="10" width="280" height="180" rx="6" class="s-gray f-bg"/>';
      for (i = 0; i < n; i++) s += '<circle cx="' + (20 + (x[i] - x0) / (x1 - x0) * 260).toFixed(1) + '" cy="' + (180 - (y[i] - y0) / (y1 - y0) * 160).toFixed(1) + '" r="4" class="d-blue"/>';
      q('gsvg').innerHTML = s + '</svg>';
      q('gout').textContent = 'Estimate r, type it and press Check.';
    }
    q('gnew').addEventListener('click', make);
    q('gchk').addEventListener('click', function () {
      if (cur === null) { make(); return; }
      var g = parseFloat(q('gin').value), o = q('gout');
      if (!isFinite(g) || g < -1 || g > 1) { o.textContent = 'Enter a number between -1 and 1.'; return; }
      var e = Math.abs(g - cur);
      o.textContent = 'Actual r = ' + cur.toFixed(3) + '. You were off by ' + e.toFixed(3) + (e <= 0.1 ? ': excellent.' : e <= 0.2 ? ': close.' : ': look at how tightly the points hug a line.');
    });
    make();
  }
});

COURSE.lessons.push({
  id: 'm4-2',
  mod: 4,
  title: "Spearman's rank correlation coefficient",
  min: 40,
  hy: true,
  html: String.raw`
<p class="lead">When data are ranks (judges ranking models, users ranking features) or when only the order matters, use Spearman's rank correlation $\rho$. It is Pearson's $r$ computed on the ranks, with a quick formula.</p>

<h2>1. The formula</h2>
<div class="box def"><p class="t">Definition</p>
<p>Replace each $x$ value by its rank $R_x$ among the $x$'s and each $y$ by its rank $R_y$ among the $y$'s. Spearman's $\rho$ (also written $r_s$ or $R$) is the Pearson correlation of the two rank columns. It measures <b>monotonic</b> association: does $y$ tend to go up (or down) whenever $x$ goes up, whatever the shape?</p></div>
<div class="box formula"><p class="t">Formula: Spearman's $\rho$</p>
$$\rho=1-\frac{6\sum d^2}{n(n^2-1)}\qquad d=R_x-R_y$$
<p><b>With ties</b>: give tied values the average of the ranks they would occupy, and add a correction factor (CF) for each tie group of $m$ equal values, in either variable:</p>
$$\rho=1-\frac{6\left[\sum d^2+\sum\dfrac{m(m^2-1)}{12}\right]}{n(n^2-1)}$$
<p>Checks: $\sum d=0$ always. $-1\le\rho\le1$. The largest possible $\sum d^2$ (complete reversal) is $\dfrac{n(n^2-1)}{3}$, which gives $\rho=-1$.</p></div>
<ul>
<li>Rank 1 can go to the largest or the smallest value, but use the same direction for both variables. Either way gives the same $\rho$.</li>
<li>$\rho=1$: identical rankings; $\rho=-1$: exactly reversed.</li>
<li>Useful when data are qualitative (beauty, code readability), when there are outliers, or when the relation is monotonic but not linear.</li>
</ul>
<p>A ladder diagram shows agreement at a glance: join each model's rank from one reviewer to its rank from the other. Level lines mean agreement; steep, crossing lines mean disagreement.</p>
<svg class="fig" viewBox="0 0 420 300" role="img" aria-label="Ladder diagram: each model joins its rank from reviewer 1 (left) to its rank from reviewer 2 (right); short level lines mean agreement, steep crossing lines mean disagreement"><text x="110" y="18" text-anchor="middle" font-size="12" class="t-blue">Reviewer 1 rank</text><text x="310" y="18" text-anchor="middle" font-size="12" class="t-purple">Reviewer 2 rank</text><line x1="128" y1="50" x2="292" y2="80" class="s-blue" stroke-width="2.5"/><line x1="128" y1="80" x2="292" y2="50" class="s-blue" stroke-width="2.5"/><line x1="128" y1="110" x2="292" y2="170" class="s-amber" stroke-width="2.5"/><line x1="128" y1="140" x2="292" y2="110" class="s-blue" stroke-width="2.5"/><line x1="128" y1="170" x2="292" y2="140" class="s-blue" stroke-width="2.5"/><line x1="128" y1="200" x2="292" y2="260" class="s-amber" stroke-width="2.5"/><line x1="128" y1="230" x2="292" y2="200" class="s-blue" stroke-width="2.5"/><line x1="128" y1="260" x2="292" y2="230" class="s-blue" stroke-width="2.5"/><rect x="70" y="39" width="56" height="22" rx="5" class="s-blue f-blue"/><text x="98" y="54" text-anchor="middle" font-size="12" fill="currentColor">1: A</text><rect x="294" y="39" width="56" height="22" rx="5" class="s-purple f-purple"/><text x="322" y="54" text-anchor="middle" font-size="12" fill="currentColor">1: B</text><rect x="70" y="69" width="56" height="22" rx="5" class="s-blue f-blue"/><text x="98" y="84" text-anchor="middle" font-size="12" fill="currentColor">2: B</text><rect x="294" y="69" width="56" height="22" rx="5" class="s-purple f-purple"/><text x="322" y="84" text-anchor="middle" font-size="12" fill="currentColor">2: A</text><rect x="70" y="99" width="56" height="22" rx="5" class="s-blue f-blue"/><text x="98" y="114" text-anchor="middle" font-size="12" fill="currentColor">3: C</text><rect x="294" y="99" width="56" height="22" rx="5" class="s-purple f-purple"/><text x="322" y="114" text-anchor="middle" font-size="12" fill="currentColor">3: D</text><rect x="70" y="129" width="56" height="22" rx="5" class="s-blue f-blue"/><text x="98" y="144" text-anchor="middle" font-size="12" fill="currentColor">4: D</text><rect x="294" y="129" width="56" height="22" rx="5" class="s-purple f-purple"/><text x="322" y="144" text-anchor="middle" font-size="12" fill="currentColor">4: E</text><rect x="70" y="159" width="56" height="22" rx="5" class="s-blue f-blue"/><text x="98" y="174" text-anchor="middle" font-size="12" fill="currentColor">5: E</text><rect x="294" y="159" width="56" height="22" rx="5" class="s-purple f-purple"/><text x="322" y="174" text-anchor="middle" font-size="12" fill="currentColor">5: C</text><rect x="70" y="189" width="56" height="22" rx="5" class="s-blue f-blue"/><text x="98" y="204" text-anchor="middle" font-size="12" fill="currentColor">6: F</text><rect x="294" y="189" width="56" height="22" rx="5" class="s-purple f-purple"/><text x="322" y="204" text-anchor="middle" font-size="12" fill="currentColor">6: G</text><rect x="70" y="219" width="56" height="22" rx="5" class="s-blue f-blue"/><text x="98" y="234" text-anchor="middle" font-size="12" fill="currentColor">7: G</text><rect x="294" y="219" width="56" height="22" rx="5" class="s-purple f-purple"/><text x="322" y="234" text-anchor="middle" font-size="12" fill="currentColor">7: H</text><rect x="70" y="249" width="56" height="22" rx="5" class="s-blue f-blue"/><text x="98" y="264" text-anchor="middle" font-size="12" fill="currentColor">8: H</text><rect x="294" y="249" width="56" height="22" rx="5" class="s-purple f-purple"/><text x="322" y="264" text-anchor="middle" font-size="12" fill="currentColor">8: F</text><line x1="40" y1="285" x2="58" y2="285" class="s-blue" stroke-width="3"/><text x="62" y="289" font-size="11" class="t-blue">|d| = 1</text><line x1="130" y1="285" x2="148" y2="285" class="s-amber" stroke-width="3"/><text x="152" y="289" font-size="11" class="t-amber">|d| = 2</text><text x="230" y="289" font-size="11" class="t-mute">sum d^2 = 14, rho = 0.833</text></svg>

<div class="tw"><table>
<tr><th class="l">Feature</th><th class="l">Pearson $r$</th><th class="l">Spearman $\rho$</th></tr>
<tr><td class="l">Uses</td><td class="l b">actual values</td><td class="l p">ranks only</td></tr>
<tr><td class="l">Measures</td><td class="l b">linear association</td><td class="l p">monotonic association</td></tr>
<tr><td class="l">Data type</td><td class="l">interval / ratio</td><td class="l">ordinal is enough</td></tr>
<tr><td class="l">Outliers</td><td class="l r">sensitive</td><td class="l g">resistant</td></tr>
<tr><td class="l">Curved but increasing data</td><td class="l y">$r&lt;1$</td><td class="l g">$\rho=1$</td></tr>
<tr><td class="l">Range</td><td class="l">$-1$ to 1</td><td class="l">$-1$ to 1</td></tr>
</table></div>
<svg class="fig" viewBox="0 0 420 260" role="img" aria-label="Points of y = 2 to the power x rise steadily but curve upward; the straight line misses them, so r is below 1 while Spearman rho is exactly 1"><text x="50" y="16" font-size="12" class="t-acc">Monotone but curved: rho = 1, r = 0.906</text><line x1="50" y1="218.0" x2="404" y2="218.0" stroke="currentColor"/><line x1="50" y1="218.0" x2="50" y2="28.0" stroke="currentColor"/><line x1="50.0" y1="218" x2="50.0" y2="222" stroke="currentColor"/><text x="50.0" y="234" text-anchor="middle" font-size="11" fill="currentColor">0</text><line x1="151.1" y1="218" x2="151.1" y2="222" stroke="currentColor"/><text x="151.1" y="234" text-anchor="middle" font-size="11" fill="currentColor">2</text><line x1="252.3" y1="218" x2="252.3" y2="222" stroke="currentColor"/><text x="252.3" y="234" text-anchor="middle" font-size="11" fill="currentColor">4</text><line x1="353.4" y1="218" x2="353.4" y2="222" stroke="currentColor"/><text x="353.4" y="234" text-anchor="middle" font-size="11" fill="currentColor">6</text><line x1="46" y1="218.0" x2="50" y2="218.0" stroke="currentColor"/><text x="44" y="222.0" text-anchor="end" font-size="11" fill="currentColor">-20</text><line x1="46" y1="175.8" x2="50" y2="175.8" stroke="currentColor"/><text x="44" y="179.8" text-anchor="end" font-size="11" fill="currentColor">0</text><line x1="46" y1="133.6" x2="50" y2="133.6" stroke="currentColor"/><text x="44" y="137.6" text-anchor="end" font-size="11" fill="currentColor">20</text><line x1="46" y1="91.3" x2="50" y2="91.3" stroke="currentColor"/><text x="44" y="95.3" text-anchor="end" font-size="11" fill="currentColor">40</text><line x1="46" y1="49.1" x2="50" y2="49.1" stroke="currentColor"/><text x="44" y="53.1" text-anchor="end" font-size="11" fill="currentColor">60</text><text x="227.0" y="254" text-anchor="middle" font-size="11" class="t-mute">x</text><text x="12" y="123.0" text-anchor="middle" font-size="11" class="t-mute" transform="rotate(-90 12 123.0)">y = 2^x</text><polyline points="75.3,172.8 77.8,172.7 80.3,172.6 82.9,172.5 85.4,172.3 87.9,172.2 90.5,172.1 93.0,172.0 95.5,171.8 98.0,171.7 100.6,171.6 103.1,171.4 105.6,171.3 108.2,171.1 110.7,170.9 113.2,170.8 115.7,170.6 118.3,170.4 120.8,170.2 123.3,170.0 125.9,169.8 128.4,169.6 130.9,169.4 133.4,169.2 136.0,168.9 138.5,168.7 141.0,168.4 143.6,168.2 146.1,167.9 148.6,167.6 151.1,167.3 153.7,167.0 156.2,166.7 158.7,166.4 161.3,166.1 163.8,165.7 166.3,165.4 168.8,165.0 171.4,164.6 173.9,164.2 176.4,163.8 179.0,163.4 181.5,163.0 184.0,162.5 186.5,162.1 189.1,161.6 191.6,161.1 194.1,160.6 196.7,160.0 199.2,159.5 201.7,158.9 204.2,158.3 206.8,157.7 209.3,157.0 211.8,156.4 214.4,155.7 216.9,155.0 219.4,154.3 221.9,153.5 224.5,152.7 227.0,151.9 229.5,151.1 232.1,150.2 234.6,149.3 237.1,148.3 239.6,147.4 242.2,146.4 244.7,145.3 247.2,144.3 249.8,143.2 252.3,142.0 254.8,140.8 257.3,139.6 259.9,138.3 262.4,137.0 264.9,135.6 267.5,134.2 270.0,132.7 272.5,131.2 275.0,129.6 277.6,128.0 280.1,126.3 282.6,124.6 285.2,122.8 287.7,120.9 290.2,119.0 292.7,117.0 295.3,114.9 297.8,112.7 300.3,110.5 302.9,108.2 305.4,105.8 307.9,103.4 310.4,100.8 313.0,98.2 315.5,95.4 318.0,92.6 320.6,89.7 323.1,86.6 325.6,83.5 328.1,80.2 330.7,76.9 333.2,73.4 335.7,69.8 338.3,66.0 340.8,62.2 343.3,58.2 345.8,54.0 348.4,49.7 350.9,45.3 353.4,40.7 356.0,35.9" fill="none" class="s-purple" stroke-width="2"/><line x1="50.0" y1="216.3" x2="404.0" y2="46.6" class="s-acc" stroke-width="2.2"/><circle cx="100.6" cy="171.6" r="4" class="d-purple"/><circle cx="151.1" cy="167.3" r="4" class="d-purple"/><circle cx="201.7" cy="158.9" r="4" class="d-purple"/><circle cx="252.3" cy="142.0" r="4" class="d-purple"/><circle cx="302.9" cy="108.2" r="4" class="d-purple"/><circle cx="353.4" cy="40.7" r="4" class="d-purple"/><line x1="64" y1="42" x2="82" y2="42" class="s-acc" stroke-width="3"/><text x="88" y="46" font-size="11" class="t-acc">least-squares line</text></svg>

<h2>2. Ranking with ties, step by step</h2>
<p>Click through the ranking of the DSA marks used in worked example 2: 68, 64, 75, 50, 64, 80, 75, 40, 55, 64 (rank 1 = largest).</p>
<div class="steps">
<div class="st"><b>Step 1: sort.</b> 80, 75, 75, 68, 64, 64, 64, 55, 50, 40.</div>
<div class="st"><b>Step 2: positions.</b> Write positions 1 to 10 under the sorted list: 80 at 1; 75 at 2 and 3; 68 at 4; 64 at 5, 6, 7; 55 at 8; 50 at 9; 40 at 10.</div>
<div class="st"><b>Step 3: average tied positions.</b> The 75s get $(2+3)/2=2.5$ each; the 64s get $(5+6+7)/3=6$ each. The next value (55) still takes position 8: ranks skip, they do not restart.</div>
<div class="st"><b>Step 4: write ranks in the original order.</b> 68 → 4, 64 → 6, 75 → 2.5, 50 → 9, 64 → 6, 80 → 1, 75 → 2.5, 40 → 10, 55 → 8, 64 → 6. Check: the ranks add to $n(n+1)/2=55$.</div>
<div class="st"><b>Step 5: correction factors.</b> Group of 2 (the 75s): $2(4-1)/12=0.5$. Group of 3 (the 64s): $3(9-1)/12=2$. Do the same for the other variable and add everything to $\sum d^2$.</div>
</div>

<h2>3. Worked examples</h2>
<div class="wex"><p class="lab">Worked example 1 (ranks given)</p>
<p class="q">Two reviewers rank 8 ML models (A to H). Reviewer 1: 1, 2, 3, 4, 5, 6, 7, 8. Reviewer 2: 2, 1, 5, 3, 4, 8, 6, 7. Find the rank correlation.</p>
<p class="sol">Solution</p>
<ol><li>$d$: $-1,1,-2,1,1,-2,1,1$ (sum 0, as it must be).</li>
<li>$\sum d^2=1+1+4+1+1+4+1+1=14$.</li>
<li>$\rho=1-\frac{6\times14}{8(64-1)}=1-\frac{84}{504}=0.833$.</li></ol>
<p class="ans">Answer: $\rho=0.833$; the reviewers largely agree.</p></div>

<div class="wex"><p class="lab">Worked example 2 (tied values)</p>
<p class="q">Marks of 10 students in DSA ($x$) and Maths ($y$): x: 68, 64, 75, 50, 64, 80, 75, 40, 55, 64; y: 62, 58, 68, 45, 81, 60, 68, 48, 50, 70. Find $\rho$.</p>
<p class="sol">Solution</p>
<ol><li>Rank $x$ (largest = 1), as in the steps above: $R_x$: 4, 6, 2.5, 9, 6, 1, 2.5, 10, 8, 6.</li>
<li>Rank $y$: 81 is 1; 70 is 2; the two 68s share 3, 4, so 3.5; 62 is 5; 60 is 6; 58 is 7; 50 is 8; 48 is 9; 45 is 10. So $R_y$: 5, 7, 3.5, 10, 1, 6, 3.5, 9, 8, 2.</li>
<li>$d$: $-1,-1,-1,-1,5,-5,-1,1,0,4$; $\sum d^2=72$.</li>
<li>Tie groups: in $x$, $m=2$ (75s) and $m=3$ (64s); in $y$, $m=2$ (68s). Correction $=\frac{2\cdot3}{12}+\frac{3\cdot8}{12}+\frac{2\cdot3}{12}=0.5+2+0.5=3$.</li>
<li>$\rho=1-\frac{6(72+3)}{10(99)}=1-\frac{450}{990}=0.545$.</li></ol>
<p class="ans">Answer: $\rho=0.545$, moderate positive rank correlation.</p></div>

<div class="wex"><p class="lab">Worked example 3 (correcting a wrong difference)</p>
<p class="q">The rank correlation of 10 students in two subjects was found to be 0.5. Later it was discovered that one difference was taken as 3 instead of 7. Find the correct coefficient.</p>
<p class="sol">Solution</p>
<ol><li>$0.5=1-\frac{6\sum d^2}{990}\Rightarrow\sum d^2=\frac{0.5\times990}{6}=82.5$.</li>
<li>Corrected $\sum d^2=82.5-3^2+7^2=122.5$.</li>
<li>$\rho=1-\frac{6\times122.5}{990}=1-0.7424=0.258$.</li></ol>
<p class="ans">Answer: corrected $\rho=0.258$.</p></div>

<div class="wex"><p class="lab">Worked example 4 (from your problem set: review time and bugs found)</p>
<p class="q">Review time $X$ (hours) and bugs found $Y$ for six modules A to F: (1, 12), (2, 5), (3, 15), (4, 8), (5, 20), (6, 17). Calculate Spearman's rank correlation coefficient and interpret it.</p>
<p class="sol">Solution</p>
<ol><li>Rank both from smallest (rank 1). No ties. Ranks of $X$: 1, 2, 3, 4, 5, 6. Ranks of $Y$ (5, 8, 12, 15, 17, 20 get 1 to 6): 3, 1, 4, 2, 6, 5.</li>
<li>$d=R_X-R_Y$: $-2,\ 1,\ -1,\ 2,\ -1,\ 1$ (sum 0, as it must be). $d^2$: 4, 1, 1, 4, 1, 1; $\sum d^2=12$.</li>
<li>$\rho=1-\dfrac{6\times12}{6(36-1)}=1-\dfrac{72}{210}=0.657$.</li></ol>
<p class="ans">Answer: $\rho\approx+0.657$, a moderate positive monotonic association: modules reviewed longer tend to show more bugs found, but not consistently. (Pearson's $r$ on the raw values is 0.597; Spearman uses only the order.)</p></div>

<div class="wex"><p class="lab">Worked example 5 (monotone but curved)</p>
<p class="q">Cache size $x$ (levels 1 to 6) and speed-up $y$: 2, 4, 8, 16, 32, 64. Find $\rho$ and compare with Pearson's $r$.</p>
<p class="sol">Solution</p>
<ol><li>Both lists increase together, so $R_x=R_y=1,2,\dots,6$ and every $d=0$.</li>
<li>$\rho=1-0=1$.</li>
<li>Pearson on the raw values: $r=0.906$, because the points curve upward away from any straight line (see the figure above).</li></ol>
<p class="ans">Answer: $\rho=1$, $r=0.906$. Spearman says "perfectly monotonic"; Pearson says "strongly but not perfectly linear".</p></div>

<div class="wex"><p class="lab">Worked example 6 (finding n)</p>
<p class="q">For a group of students, $\rho=0.4$ and $\sum d^2=99$. How many students are there?</p>
<p class="sol">Solution</p>
<ol><li>$0.4=1-\dfrac{6(99)}{n(n^2-1)}\Rightarrow n(n^2-1)=\dfrac{594}{0.6}=990$.</li>
<li>Try $n=10$: $10\times99=990$. Correct.</li></ol>
<p class="ans">Answer: $n=10$.</p></div>

<div class="wex"><p class="lab">Worked example 7 (an outlier: Pearson vs Spearman)</p>
<p class="q">Load step $x$: 1 to 7; response time $y$ (ms): 2, 3, 5, 6, 8, 9, 40 (the last run hit a garbage-collection pause). Compare $r$ and $\rho$.</p>
<p class="sol">Solution</p>
<ol><li>$y$ still increases with $x$ at every step, so the ranks agree exactly: $\rho=1$.</li>
<li>Pearson: the value 40 dominates the squared deviations; $r=0.750$.</li></ol>
<p class="ans">Answer: $\rho=1$ but $r=0.75$. One extreme value pulls $r$ down; the ranks ignore how extreme it is.</p></div>

<div class="reveal"><button type="button" class="btn">Try it first: three tied values</button><div hidden>
<p>Scores 90, 85, 85, 85, 70 (rank 1 = largest). What ranks and what correction factor?</p>
<p>90 → 1; the three 85s share positions 2, 3, 4, so each gets 3; 70 → 5. CF $=3(9-1)/12=2$.</p></div></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Giving tied values different ranks, or forgetting that later ranks skip (after two values sharing 2 and 3, the next rank is 4).</li>
<li>Forgetting the correction factor for ties, or adding it only for one variable.</li>
<li>Ranking one variable ascending and the other descending.</li>
<li>Using $n(n-1)$ instead of $n(n^2-1)$ in the denominator.</li>
<li>Forgetting to square $d$ before adding: $\sum d$ is always 0 and tells you nothing.</li>
</ul></div>
<div class="box exam"><p class="t">Asked in FAT F1 Nov 2026 (Q7, 10 marks)</p><p>Rank correlation between selection-test and proficiency-test marks of twelve recruits, with a comment. It is solved in full in the exam questions below.</p></div>
<div class="box tip"><p class="t">Exam tip</p><p>Write a table with columns $x$, $y$, $R_x$, $R_y$, $d$, $d^2$, show $\sum d=0$ as a check, state the rank direction ("rank 1 = smallest"), and end with a one-line comment on the strength and direction.</p></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Spearman formula (no ties)</div><div class="bk">$\rho=1-\dfrac{6\sum d^2}{n(n^2-1)}$</div></div>
<div class="flip"><div class="fr">Correction for a tie group of m</div><div class="bk">$m(m^2-1)/12$ added to $\sum d^2$</div></div>
<div class="flip"><div class="fr">Ranks for values tied at positions 4, 5, 6</div><div class="bk">5 each; the next value gets 7</div></div>
<div class="flip"><div class="fr">$\sum d$ in any ranking table</div><div class="bk">0 (a check)</div></div>
<div class="flip"><div class="fr">Spearman measures</div><div class="bk">monotonic association (Pearson: linear)</div></div>
<div class="flip"><div class="fr">Maximum $\sum d^2$</div><div class="bk">$n(n^2-1)/3$, giving $\rho=-1$</div></div>
<div class="flip"><div class="fr">Why prefer $\rho$ with outliers?</div><div class="bk">ranks ignore how extreme a value is</div></div>
</div>
`,
  quiz: [
    {q: String.raw`$n=5$, $\sum d^2=10$. Spearman's $\rho$ is`, o: ['0.5', '0', '$-0.5$', '0.9'], a: 0, w: String.raw`$1-60/(5\times24)=1-0.5=0.5$. Using $n(n-1)=20$ in the denominator would give $-2$, which is impossible.`},
    {q: 'Three values tie for ranks 4, 5 and 6. Each gets rank', o: ['4', '5', '6', '15'], a: 1, w: 'Tied values share the average of the positions they occupy: $(4+5+6)/3=5$. 15 is the sum, not the average.'},
    {q: 'The correction factor for a group of 3 tied values is', o: ['0.5', '2', '3', '27'], a: 1, w: String.raw`$m(m^2-1)/12=3\times8/12=2$. 0.5 is the factor for a pair.`},
    {q: 'If two rankings are exactly reversed, $\\rho$ equals', o: ['0', '1', '$-1$', '0.5'], a: 2, w: 'Perfect disagreement gives $\\rho=-1$; 0 would mean no monotonic relation at all.'},
    {q: 'In any correct ranking table, $\\sum d$ equals', o: ['0', '$n$', '$n(n+1)/2$', '1'], a: 0, w: 'Both rank columns add to $n(n+1)/2$, so their differences sum to 0. That is why we square $d$.'},
    {q: String.raw`$n=10$, $\sum d^2=33$, no ties. Then $\rho$ is`, o: ['0.8', '0.67', '0.2', '0.967'], a: 0, w: String.raw`$1-198/990=1-0.2=0.8$. 0.2 forgets to subtract from 1.`},
    {q: 'For $n=6$ with rankings exactly reversed, $\\sum d^2$ is', o: ['35', '70', '210', '36'], a: 1, w: 'The maximum is $n(n^2-1)/3=6\\times35/3=70$; then $\\rho=1-420/210=-1$.'},
    {q: 'Values 40, 55, 55, 70 ranked from smallest. The value 70 gets rank', o: ['3', '3.5', '4', '2'], a: 2, w: 'The 55s share positions 2 and 3 (rank 2.5 each); 70 is still in position 4. Ranks skip, they do not restart.'},
    {q: 'For $y=e^x$ measured at $x=1,\\dots,8$, Spearman\'s $\\rho$ is', o: ['about 0.8', 'exactly 1', '0', 'cannot be found'], a: 1, w: 'Every increase in $x$ gives an increase in $y$, so the ranks are identical and $\\rho=1$, even though Pearson $r<1$ for the curve.'},
    {q: 'Spearman\'s $\\rho$ is preferred to Pearson\'s $r$ when', o: ['the data have a few extreme outliers', 'both variables are exactly normal', 'you need the regression slope', 'the relation is exactly linear'], a: 0, w: 'Ranks limit the influence of extreme values. For exactly linear normal data, Pearson is the better (more efficient) choice; neither gives a slope.'},
    {q: String.raw`$\rho=0.4$ and $\sum d^2=99$. The number of pairs is`, o: ['8', '9', '10', '11'], a: 2, w: String.raw`$n(n^2-1)=6(99)/0.6=990=10\times99$, so $n=10$.`},
    {q: 'A student reports $\\rho=-1.3$. This shows', o: ['very strong negative agreement', 'an error in the working', 'tied ranks', 'a small sample'], a: 1, w: 'Like Pearson\'s $r$, $\\rho$ always lies in $[-1,1]$, whatever the ties or sample size.'},
    {q: 'In the formula with ties, the correction factors are added for', o: ['only the $x$ variable', 'only the $y$ variable', 'every tie group in both variables', 'only groups of 3 or more'], a: 2, w: 'Each tie group, in either variable and of any size $m\\ge2$, adds $m(m^2-1)/12$.'},
    {q: 'Ranking both variables with rank 1 = largest instead of rank 1 = smallest', o: ['changes the sign of $\\rho$', 'leaves $\\rho$ unchanged', 'doubles $\\rho$', 'makes ties impossible'], a: 1, w: 'Reversing both rank columns changes every $d$ to $-d$, so $d^2$ and $\\rho$ stay the same. Reversing only one would flip the sign.'}
  ],
  exam: [
    {q: 'Three judges rank 10 project demos:<br>J1: 1, 6, 5, 10, 3, 2, 4, 9, 7, 8<br>J2: 3, 5, 8, 4, 7, 10, 2, 1, 6, 9<br>J3: 6, 4, 9, 8, 1, 2, 3, 10, 5, 7<br>Use rank correlation to decide which pair of judges has the nearest approach to common taste.', m: 10, ans: String.raw`<ol>
<li>$n=10$, $n(n^2-1)=990$.</li>
<li>J1, J2: $d$: $-2,1,-3,6,-4,-8,2,8,1,-1$; $\sum d^2=200$; $\rho_{12}=1-\frac{1200}{990}=-0.212$.</li>
<li>J1, J3: $d$: $-5,2,-4,2,2,0,1,-1,2,1$; $\sum d^2=60$; $\rho_{13}=1-\frac{360}{990}=0.636$.</li>
<li>J2, J3: $d$: $-3,1,-1,-4,6,8,-1,-9,1,2$; $\sum d^2=214$; $\rho_{23}=1-\frac{1284}{990}=-0.297$.</li>
<li>$\rho_{13}$ is largest: judges 1 and 3 have the nearest approach to common taste.</li></ol>`},
    {q: 'Find the rank correlation coefficient: x: 48, 33, 40, 9, 16, 16, 65, 24, 16, 57; y: 13, 13, 24, 6, 15, 4, 20, 9, 6, 19.', m: 8, ans: String.raw`<ol>
<li>Ranks of $x$ (largest = 1): 65 is 1, 57 is 2, 48 is 3, 40 is 4, 33 is 5, 24 is 6, the three 16s share 7, 8, 9 (rank 8), 9 is 10. $R_x$: 3, 5, 4, 10, 8, 8, 1, 6, 8, 2.</li>
<li>Ranks of $y$: 24 is 1, 20 is 2, 19 is 3, 15 is 4, the two 13s share 5, 6 (5.5), 9 is 7, the two 6s share 8, 9 (8.5), 4 is 10. $R_y$: 5.5, 5.5, 1, 8.5, 4, 10, 2, 7, 8.5, 3.</li>
<li>$d$: $-2.5,-0.5,3,1.5,4,-2,-1,-1,-0.5,-1$; $\sum d^2=6.25+0.25+9+2.25+16+4+1+1+0.25+1=41$.</li>
<li>Correction: $x$: $m=3$ gives 2; $y$: two groups with $m=2$ give $0.5+0.5$. Total 3.</li>
<li>$\rho=1-\frac{6(41+3)}{990}=1-\frac{264}{990}=0.733$.</li></ol>`},
    {q: 'Twelve recruits were given a selection test and, after training, a proficiency test. Selection: 44, 49, 52, 54, 47, 76, 65, 60, 63, 58, 50, 67. Proficiency: 48, 55, 45, 60, 43, 80, 58, 50, 77, 46, 47, 65. Calculate the rank correlation coefficient and comment on your result. (Asked in FAT F1 Nov 2026, Q7, 10 marks.)', m: 10, ans: String.raw`<ol>
<li>Rank each test from the smallest (rank 1). There are no ties.</li>
<li>Selection ranks $R_1$: 1, 3, 5, 6, 2, 12, 10, 8, 9, 7, 4, 11.</li>
<li>Proficiency ranks $R_2$: 5, 7, 2, 9, 1, 12, 8, 6, 11, 3, 4, 10.</li>
<li>$d=R_1-R_2$: $-4,-4,3,-3,1,0,2,2,-2,4,0,1$ (sum 0). $d^2$: 16, 16, 9, 9, 1, 0, 4, 4, 4, 16, 0, 1; $\sum d^2=80$.</li>
<li>$\rho=1-\frac{6\times80}{12(144-1)}=1-\frac{480}{1716}=1-0.2797=0.720$.</li>
<li>Comment: $\rho=0.72$ is a fairly strong positive rank correlation. Recruits who did well in the selection test generally did well in the proficiency test, so the selection test is a reasonably good predictor of success in training.</li></ol>`},
    {q: 'Compare Pearson\'s and Spearman\'s correlation coefficients. When is Spearman\'s coefficient preferred? Give one software application of each.', m: 6, ans: String.raw`<ul>
<li>Pearson's $r$ uses the actual values and measures <b>linear</b> association; it assumes quantitative data and is sensitive to outliers.</li>
<li>Spearman's $\rho$ uses ranks and measures <b>monotonic</b> association; it works for ordinal data, resists outliers, and needs no normality.</li>
<li>Both lie in $[-1,1]$; without ties, $\rho$ equals Pearson's $r$ computed on the ranks.</li>
<li>Prefer Spearman when data are ranks or grades, when there are extreme values, or when the relation is curved but always increasing.</li>
<li>Applications: Pearson for CPU utilisation vs request rate; Spearman for agreement between two reviewers ranking pull requests by quality.</li></ul>`},
    {q: 'Two reviewers scored ten pull requests for code quality. Reviewer A: 82, 75, 75, 90, 68, 60, 75, 88, 70, 64. Reviewer B: 78, 70, 74, 92, 66, 62, 70, 85, 72, 60. Compute Spearman\'s rank correlation coefficient, allowing for ties. (FAT-style)', m: 10, ans: String.raw`<ol>
<li>Rank from the largest (rank 1). A: 90 → 1, 88 → 2, 82 → 3, the three 75s share 4, 5, 6 → 5 each, 70 → 7, 68 → 8, 64 → 9, 60 → 10. $R_A$: 3, 5, 5, 1, 8, 10, 5, 2, 7, 9.</li>
<li>B: 92 → 1, 85 → 2, 78 → 3, 74 → 4, 72 → 5, the two 70s share 6, 7 → 6.5, 66 → 8, 62 → 9, 60 → 10. $R_B$: 3, 6.5, 4, 1, 8, 9, 6.5, 2, 5, 10.</li>
<li>$d$: $0,-1.5,1,0,0,1,-1.5,0,2,-1$ (sum 0). $\sum d^2=0+2.25+1+0+0+1+2.25+0+4+1=11.5$.</li>
<li>CF: A has $m=3$: $3(8)/12=2$; B has $m=2$: $2(3)/12=0.5$. Total 2.5.</li>
<li>$\rho=1-\dfrac{6(11.5+2.5)}{10(99)}=1-\dfrac{84}{990}=0.915$.</li>
<li>Comment: very strong agreement between the reviewers.</li></ol>
<p>Marking: 3 ranks with ties, 2 $d^2$ table, 2 correction factor, 2 formula and value, 1 comment.</p>`},
    {q: String.raw`The coefficient of rank correlation between marks in two subjects is 0.5 and $\sum d^2=42$. Find the number of students. If one $d$ was wrongly taken as 2 instead of 4, find the corrected $\rho$.`, m: 5, ans: String.raw`<ol>
<li>$0.5=1-\dfrac{6(42)}{n(n^2-1)}\Rightarrow n(n^2-1)=\dfrac{252}{0.5}=504=8\times63$, so $n=8$.</li>
<li>Corrected $\sum d^2=42-4+16=54$.</li>
<li>$\rho=1-\dfrac{6(54)}{504}=1-0.643=0.357$.</li></ol>`},
    {q: String.raw`Load step $x$: 1, 2, 3, 4, 5, 6, 7 and response time $y$ (ms): 2, 3, 5, 6, 8, 9, 40. Compute both Pearson's $r$ and Spearman's $\rho$ and explain the difference.`, m: 8, ans: String.raw`<ol>
<li>Spearman: $y$ increases at every step, so $R_x=R_y$, all $d=0$, $\rho=1$.</li>
<li>Pearson: $\bar{x}=4$, $\bar{y}=73/7=10.43$. $S_{xx}=28$, $S_{yy}=\sum y^2-73^2/7=1819-761.29=1057.71$, $S_{xy}=\sum xy-28\times73/7=421-292=129$.</li>
<li>$r=\dfrac{129}{\sqrt{28\times1057.71}}=\dfrac{129}{172.09}=0.750$.</li>
<li>Explanation: the single extreme value 40 inflates $S_{yy}$ and breaks the straight-line pattern, so $r$ falls; ranks keep only the order, which is perfectly increasing, so $\rho=1$. For data with outliers or curved monotone trends, Spearman describes the association better.</li></ol>`}
  ]
});

COURSE.lessons.push({
  id: 'm4-3',
  mod: 4,
  title: 'Simple linear regression: the two regression lines',
  min: 50,
  hy: true,
  html: String.raw`
<p class="lead">Correlation says how tightly two variables move together; regression gives the equation to predict one from the other, for example CPU load from request rate. There are two lines: $y$ on $x$ (predict $y$) and $x$ on $y$ (predict $x$).</p>

<h2>1. Least squares</h2>
<div class="box def"><p class="t">Definition: regression and residual</p><p><b>Regression</b> is the estimation of the average value of one variable (the dependent variable, $y$) for given values of another (the independent variable, $x$). For a fitted line $\hat{y}=a+bx$, the <b>residual</b> of a point is $e=y-\hat{y}$: positive if the point is above the line, negative if below.</p></div>
<p>The line of $y$ on $x$, $\hat{y}=a+bx$, is chosen to minimise the sum of squared vertical errors $\sum(y-a-bx)^2$. Setting the partial derivatives to zero gives the <b>normal equations</b>:</p>
$$\sum y=na+b\sum x,\qquad \sum xy=a\sum x+b\sum x^2$$
<svg class="fig" viewBox="0 0 420 260" role="img" aria-label="Execution time against input size with the fitted line; green segments are positive residuals above the line, red segments negative residuals below it; the amber point is the mean (45, 71.25)"><text x="50" y="16" font-size="12" class="t-acc">Least squares: minimise the squared vertical gaps</text><line x1="50" y1="218.0" x2="404" y2="218.0" stroke="currentColor"/><line x1="50" y1="218.0" x2="50" y2="28.0" stroke="currentColor"/><line x1="50.0" y1="218" x2="50.0" y2="222" stroke="currentColor"/><text x="50.0" y="234" text-anchor="middle" font-size="11" fill="currentColor">0</text><line x1="128.7" y1="218" x2="128.7" y2="222" stroke="currentColor"/><text x="128.7" y="234" text-anchor="middle" font-size="11" fill="currentColor">20</text><line x1="207.3" y1="218" x2="207.3" y2="222" stroke="currentColor"/><text x="207.3" y="234" text-anchor="middle" font-size="11" fill="currentColor">40</text><line x1="286.0" y1="218" x2="286.0" y2="222" stroke="currentColor"/><text x="286.0" y="234" text-anchor="middle" font-size="11" fill="currentColor">60</text><line x1="364.7" y1="218" x2="364.7" y2="222" stroke="currentColor"/><text x="364.7" y="234" text-anchor="middle" font-size="11" fill="currentColor">80</text><line x1="46" y1="218.0" x2="50" y2="218.0" stroke="currentColor"/><text x="44" y="222.0" text-anchor="end" font-size="11" fill="currentColor">20</text><line x1="46" y1="180.0" x2="50" y2="180.0" stroke="currentColor"/><text x="44" y="184.0" text-anchor="end" font-size="11" fill="currentColor">40</text><line x1="46" y1="142.0" x2="50" y2="142.0" stroke="currentColor"/><text x="44" y="146.0" text-anchor="end" font-size="11" fill="currentColor">60</text><line x1="46" y1="104.0" x2="50" y2="104.0" stroke="currentColor"/><text x="44" y="108.0" text-anchor="end" font-size="11" fill="currentColor">80</text><line x1="46" y1="66.0" x2="50" y2="66.0" stroke="currentColor"/><text x="44" y="70.0" text-anchor="end" font-size="11" fill="currentColor">100</text><line x1="46" y1="28.0" x2="50" y2="28.0" stroke="currentColor"/><text x="44" y="32.0" text-anchor="end" font-size="11" fill="currentColor">120</text><text x="227.0" y="254" text-anchor="middle" font-size="11" class="t-mute">X: input size (MB)</text><text x="12" y="123.0" text-anchor="middle" font-size="11" class="t-mute" transform="rotate(-90 12 123.0)">Y: execution time (ms)</text><line x1="227.0" y1="28" x2="227.0" y2="218.0" class="s-gray" stroke-dasharray="4 3"/><line x1="50" y1="120.6" x2="404" y2="120.6" class="s-gray" stroke-dasharray="4 3"/><line x1="89.3" y1="199.0" x2="89.3" y2="196.6" class="s-red" stroke-width="2"/><line x1="128.7" y1="170.5" x2="128.7" y2="174.9" class="s-green" stroke-width="2"/><line x1="168.0" y1="161.0" x2="168.0" y2="153.2" class="s-red" stroke-width="2"/><line x1="207.3" y1="123.0" x2="207.3" y2="131.5" class="s-green" stroke-width="2"/><line x1="246.7" y1="113.5" x2="246.7" y2="109.8" class="s-red" stroke-width="2"/><line x1="286.0" y1="85.0" x2="286.0" y2="88.1" class="s-green" stroke-width="2"/><line x1="325.3" y1="66.0" x2="325.3" y2="66.3" class="s-green" stroke-width="2"/><line x1="364.7" y1="47.0" x2="364.7" y2="44.6" class="s-red" stroke-width="2"/><line x1="50.6" y1="218.0" x2="394.8" y2="28.0" class="s-acc" stroke-width="2.2"/><circle cx="89.3" cy="199.0" r="4" class="d-blue"/><circle cx="128.7" cy="170.5" r="4" class="d-blue"/><circle cx="168.0" cy="161.0" r="4" class="d-blue"/><circle cx="207.3" cy="123.0" r="4" class="d-blue"/><circle cx="246.7" cy="113.5" r="4" class="d-blue"/><circle cx="286.0" cy="85.0" r="4" class="d-blue"/><circle cx="325.3" cy="66.0" r="4" class="d-blue"/><circle cx="364.7" cy="47.0" r="4" class="d-blue"/><circle cx="227.0" cy="120.6" r="5" class="d-amber"/><line x1="64" y1="42" x2="82" y2="42" class="s-acc" stroke-width="3"/><text x="88" y="46" font-size="11" class="t-acc">Y-hat = 19.82 + 1.143X</text><text x="64" y="62" font-size="11" class="t-mute">green: e &gt; 0 (above), red: e &lt; 0</text></svg>
<p>Click through the derivation (a 5-mark theory question).</p>
<div class="steps">
<div class="st"><b>Step 1.</b> Define the error sum $E(a,b)=\sum(y_i-a-bx_i)^2$. We want the $a$, $b$ that make $E$ smallest.</div>
<div class="st"><b>Step 2.</b> $\dfrac{\partial E}{\partial a}=-2\sum(y-a-bx)=0\Rightarrow\sum y=na+b\sum x$. Dividing by $n$: $\bar{y}=a+b\bar{x}$, so the line passes through $(\bar{x},\bar{y})$ and $\sum e_i=0$.</div>
<div class="st"><b>Step 3.</b> $\dfrac{\partial E}{\partial b}=-2\sum x(y-a-bx)=0\Rightarrow\sum xy=a\sum x+b\sum x^2$.</div>
<div class="st"><b>Step 4.</b> Substitute $a=\bar{y}-b\bar{x}$ into step 3: $\sum xy-n\bar{x}\bar{y}=b\left(\sum x^2-n\bar{x}^2\right)$, i.e. $S_{xy}=bS_{xx}$.</div>
<div class="st"><b>Step 5.</b> So $b_{yx}=\dfrac{S_{xy}}{S_{xx}}=r\dfrac{\sigma_y}{\sigma_x}$ and $y-\bar{y}=b_{yx}(x-\bar{x})$. Swapping the roles of $x$ and $y$ (minimising horizontal errors) gives $b_{xy}=S_{xy}/S_{yy}$.</div>
</div>
<div class="box formula"><p class="t">Formula: regression lines</p>
<p><b>$y$ on $x$</b> (use to estimate $y$ for given $x$):</p>
$$y-\bar{y}=b_{yx}(x-\bar{x}),\qquad b_{yx}=\frac{S_{xy}}{S_{xx}}=r\frac{\sigma_y}{\sigma_x}=\frac{n\sum xy-\sum x\sum y}{n\sum x^2-(\sum x)^2}$$
<p><b>$x$ on $y$</b> (use to estimate $x$ for given $y$):</p>
$$x-\bar{x}=b_{xy}(y-\bar{y}),\qquad b_{xy}=\frac{S_{xy}}{S_{yy}}=r\frac{\sigma_x}{\sigma_y}$$
</div>

<h2>2. Properties of regression coefficients</h2>
<ul>
<li>$r=\pm\sqrt{b_{yx}\,b_{xy}}$, taking the common sign of the two coefficients. Both coefficients and $r$ always have the same sign.</li>
<li>$b_{yx}\,b_{xy}=r^2\le1$: if one coefficient exceeds 1 in size, the other must be below 1.</li>
<li>Both lines pass through $(\bar{x},\bar{y})$: solving the two line equations simultaneously gives the means.</li>
<li>$r=\pm1$: the lines coincide. $r=0$: the lines are $y=\bar{y}$ and $x=\bar{x}$ (perpendicular).</li>
<li>Angle between the lines: $\tan\theta=\dfrac{1-r^2}{|r|}\cdot\dfrac{\sigma_x\sigma_y}{\sigma_x^2+\sigma_y^2}$.</li>
<li>Regression coefficients are independent of change of origin but <b>not</b> of scale: with $u=(x-a)/h$, $v=(y-b)/k$, $b_{yx}=\frac{k}{h}b_{vu}$.</li>
</ul>
<svg class="fig" viewBox="0 0 420 260" role="img" aria-label="CPU load against request rate with the line of y on x (solid) and the line of x on y (dashed); they cross at the amber point of means"><text x="50" y="16" font-size="12" class="t-acc">Two regression lines meet at the means (35, 65)</text><line x1="50" y1="218.0" x2="404" y2="218.0" stroke="currentColor"/><line x1="50" y1="218.0" x2="50" y2="28.0" stroke="currentColor"/><line x1="50.0" y1="218" x2="50.0" y2="222" stroke="currentColor"/><text x="50.0" y="234" text-anchor="middle" font-size="11" fill="currentColor">0</text><line x1="151.1" y1="218" x2="151.1" y2="222" stroke="currentColor"/><text x="151.1" y="234" text-anchor="middle" font-size="11" fill="currentColor">20</text><line x1="252.3" y1="218" x2="252.3" y2="222" stroke="currentColor"/><text x="252.3" y="234" text-anchor="middle" font-size="11" fill="currentColor">40</text><line x1="353.4" y1="218" x2="353.4" y2="222" stroke="currentColor"/><text x="353.4" y="234" text-anchor="middle" font-size="11" fill="currentColor">60</text><line x1="46" y1="218.0" x2="50" y2="218.0" stroke="currentColor"/><text x="44" y="222.0" text-anchor="end" font-size="11" fill="currentColor">20</text><line x1="46" y1="170.5" x2="50" y2="170.5" stroke="currentColor"/><text x="44" y="174.5" text-anchor="end" font-size="11" fill="currentColor">40</text><line x1="46" y1="123.0" x2="50" y2="123.0" stroke="currentColor"/><text x="44" y="127.0" text-anchor="end" font-size="11" fill="currentColor">60</text><line x1="46" y1="75.5" x2="50" y2="75.5" stroke="currentColor"/><text x="44" y="79.5" text-anchor="end" font-size="11" fill="currentColor">80</text><line x1="46" y1="28.0" x2="50" y2="28.0" stroke="currentColor"/><text x="44" y="32.0" text-anchor="end" font-size="11" fill="currentColor">100</text><text x="227.0" y="254" text-anchor="middle" font-size="11" class="t-mute">x: request rate (hundreds per s)</text><text x="12" y="123.0" text-anchor="middle" font-size="11" class="t-mute" transform="rotate(-90 12 123.0)">y: CPU load (%)</text><line x1="227.0" y1="28" x2="227.0" y2="218.0" class="s-gray" stroke-dasharray="4 3"/><line x1="50" y1="111.1" x2="404" y2="111.1" class="s-gray" stroke-dasharray="4 3"/><line x1="50.0" y1="206.1" x2="381.9" y2="28.0" class="s-acc" stroke-width="2.2"/><line x1="50.0" y1="206.7" x2="380.9" y2="28.0" class="s-amber" stroke-width="2.2" stroke-dasharray="7 4"/><circle cx="100.6" cy="175.2" r="4" class="d-blue"/><circle cx="151.1" cy="158.6" r="4" class="d-blue"/><circle cx="201.7" cy="120.6" r="4" class="d-blue"/><circle cx="252.3" cy="99.2" r="4" class="d-blue"/><circle cx="302.9" cy="70.8" r="4" class="d-blue"/><circle cx="353.4" cy="42.2" r="4" class="d-blue"/><circle cx="227.0" cy="111.1" r="5" class="d-amber"/><line x1="64" y1="42" x2="82" y2="42" class="s-acc" stroke-width="3"/><text x="88" y="46" font-size="11" class="t-acc">y on x: y = 25 + 1.143x</text><line x1="64" y1="58" x2="82" y2="58" class="s-amber" stroke-width="3" stroke-dasharray="7 4"/><text x="88" y="62" font-size="11" class="t-amber">x on y: x = 0.870y - 21.52</text></svg>
<p>Why two lines? The line of $y$ on $x$ minimises vertical errors; the line of $x$ on $y$ minimises horizontal errors. They agree only when every point is on one line. The weaker the correlation, the wider the angle between them:</p>
<svg class="fig" viewBox="0 0 420 170" role="img" aria-label="Lines of y on x and x on y for r = 0.9, 0.5 and 0: the angle between them opens up as r falls, becoming a right angle at r = 0"><rect x="20" y="20" width="120" height="120" rx="6" class="s-gray f-bg"/><line x1="39.1" y1="121.8" x2="120.9" y2="48.2" class="s-acc" stroke-width="2.2"/><line x1="43.2" y1="125.9" x2="116.8" y2="44.1" class="s-amber" stroke-width="2.2" stroke-dasharray="7 4"/><circle cx="80" cy="85" r="4" class="d-amber"/><text x="80" y="158" text-anchor="middle" font-size="12" class="t-green">r = 0.9</text><rect x="155" y="20" width="120" height="120" rx="6" class="s-gray f-bg"/><line x1="165.8" y1="109.6" x2="264.2" y2="60.4" class="s-acc" stroke-width="2.2"/><line x1="190.4" y1="134.2" x2="239.6" y2="35.8" class="s-amber" stroke-width="2.2" stroke-dasharray="7 4"/><circle cx="215" cy="85" r="4" class="d-amber"/><text x="215" y="158" text-anchor="middle" font-size="12" class="t-amber">r = 0.5</text><rect x="290" y="20" width="120" height="120" rx="6" class="s-gray f-bg"/><line x1="295.0" y1="85.0" x2="405.0" y2="85.0" class="s-acc" stroke-width="2.2"/><line x1="350" y1="30" x2="350" y2="140" class="s-amber" stroke-width="2.2" stroke-dasharray="7 4"/><circle cx="350" cy="85" r="4" class="d-amber"/><text x="350" y="158" text-anchor="middle" font-size="12" class="t-red">r = 0</text><text x="20" y="13" font-size="11" class="t-mute">standardised axes; solid: y on x, dashed: x on y</text></svg>
<div class="tw"><table>
<tr><th class="l">Quantity</th><th class="l">Correlation $r$</th><th class="l">Regression coefficient $b_{yx}$</th></tr>
<tr><td class="l">Symmetric in $x$, $y$?</td><td class="l g">yes</td><td class="l r">no ($b_{yx}\ne b_{xy}$ in general)</td></tr>
<tr><td class="l">Units</td><td class="l">none</td><td class="l">units of $y$ per unit of $x$</td></tr>
<tr><td class="l">Range</td><td class="l">$-1$ to 1</td><td class="l">any real number</td></tr>
<tr><td class="l">Change of origin</td><td class="l g">unchanged</td><td class="l g">unchanged</td></tr>
<tr><td class="l">Change of scale</td><td class="l g">unchanged</td><td class="l y">multiplied by $k/h$</td></tr>
<tr><td class="l">Answers</td><td class="l">how tight is the linear relation?</td><td class="l">how much does $y$ change per unit of $x$?</td></tr>
</table></div>
<div class="box note"><p class="t">Notation in your problem set</p>
<p>Your problem set writes the line of $y$ on $x$ as $\hat{Y}=b_0+b_1X$ with</p>
$$b_1=\frac{\sum(X_i-\bar{X})(Y_i-\bar{Y})}{\sum(X_i-\bar{X})^2}\;(=b_{yx}),\qquad b_0=\bar{Y}-b_1\bar{X}\;(=a).$$
<p>$b_1$ (slope) is the predicted change in $Y$ for a one-unit increase in $X$; $b_0$ (intercept) is the predicted $Y$ at $X=0$, which may have no practical meaning if $X=0$ is outside the data.</p></div>
<div class="box tip"><p class="t">Which given line is which?</p>
<p>Write the first as $y=\ldots$ and the second as $x=\ldots$, read off $b_{yx}$ and $b_{xy}$. If their product is at most 1, the guess is right; if it exceeds 1, swap the roles.</p></div>

<h2>3. Worked examples</h2>
<div class="wex"><p class="lab">Worked example 1 (estimating CPU load)</p>
<p class="q">Request rate $x$ (hundreds per s) and CPU load $y$ (%): (10, 38), (20, 45), (30, 61), (40, 70), (50, 82), (60, 94). Find both regression lines, $r$, the CPU load at $x=45$, and the rate when the load is 90%.</p>
<p class="sol">Solution</p>
<ol><li>$\bar{x}=210/6=35$, $\bar{y}=390/6=65$.</li>
<li>$X=x-35$: $-25,-15,-5,5,15,25$; $Y=y-65$: $-27,-20,-4,5,17,29$.</li>
<li>$S_{xx}=\sum X^2=1750$, $S_{yy}=\sum Y^2=2300$, $S_{xy}=\sum XY=675+300+20+25+255+725=2000$.</li>
<li>$b_{yx}=2000/1750=1.1429$: $y-65=1.1429(x-35)\Rightarrow y=25+1.1429x$.</li>
<li>$b_{xy}=2000/2300=0.8696$: $x-35=0.8696(y-65)\Rightarrow x=0.8696y-21.52$.</li>
<li>$r=\sqrt{1.1429\times0.8696}=\sqrt{0.99379}=0.9969$.</li>
<li>At $x=45$: $y=25+1.1429(45)=76.4\%$. At $y=90$: $x=0.8696(90)-21.52=56.7$ (hundred requests/s).</li></ol>
<p class="ans">Answer: $y=25+1.143x$, $x=0.870y-21.52$, $r=0.997$; load about 76.4% at $x=45$; rate about 5670 requests/s at 90% load.</p></div>

<div class="wex"><p class="lab">Worked example 2 (from the two lines)</p>
<p class="q">The regression lines are $8x-10y+66=0$ and $40x-18y=214$, and $\operatorname{var}(x)=9$. Find $\bar{x}$, $\bar{y}$, $r$ and $\sigma_y$.</p>
<p class="sol">Solution</p>
<ol><li>Means: solve $8x-10y=-66$ and $40x-18y=214$. Multiply the first by 5: $40x-50y=-330$; subtract from the second: $32y=544$, $y=17$; then $8x=170-66=104$, $x=13$.</li>
<li>Guess: first is $y$ on $x$: $y=0.8x+6.6$, so $b_{yx}=0.8$. Second is $x$ on $y$: $x=0.45y+5.35$, so $b_{xy}=0.45$. Product $0.36\le1$: valid.</li>
<li>$r=\sqrt{0.36}=0.6$ (positive, like both coefficients).</li>
<li>$b_{yx}=r\sigma_y/\sigma_x\Rightarrow0.8=0.6\,\sigma_y/3\Rightarrow\sigma_y=4$.</li></ol>
<p class="ans">Answer: $\bar{x}=13$, $\bar{y}=17$, $r=0.6$, $\sigma_y=4$.</p></div>

<div class="wex"><p class="lab">Worked example 3 (forecasting traffic from summary data)</p>
<p class="q">$x$ = promotional posts per week, $y$ = daily visitors (thousands). $\bar{x}=12$, $\bar{y}=48$, $\sigma_x=3$, $\sigma_y=8$, $r=0.75$. Find both lines, the visitors expected with 15 posts, and the angle between the lines.</p>
<p class="sol">Solution</p>
<ol><li>$b_{yx}=0.75\times8/3=2$: $y-48=2(x-12)\Rightarrow y=2x+24$.</li>
<li>$b_{xy}=0.75\times3/8=0.28125$: $x-12=0.28125(y-48)\Rightarrow x=0.28125y-1.5$.</li>
<li>At $x=15$: $y=54$ thousand visitors.</li>
<li>$\tan\theta=\frac{1-0.5625}{0.75}\cdot\frac{3\times8}{9+64}=0.5833\times0.3288=0.1918$, $\theta=10.86^\circ$.</li></ol>
<p class="ans">Answer: $y=2x+24$, $x=0.281y-1.5$, about 54 thousand visitors, angle $10.9^\circ$.</p></div>

<div class="wex"><p class="lab">Worked example 4 (from your problem set: input size and execution time)</p>
<p class="q">Input size $X$ (MB) and execution time $Y$ (ms): (10, 30), (20, 45), (30, 50), (40, 70), (50, 75), (60, 90), (70, 100), (80, 110). Find the slope and intercept, write the fitted line and predict the execution time for 45 MB.</p>
<p class="sol">Solution</p>
<ol><li>$\sum X=360$, $\bar{X}=45$; $\sum Y=570$, $\bar{Y}=71.25$.</li>
<li>Deviations $X-\bar{X}$: $-35,-25,-15,-5,5,15,25,35$; $Y-\bar{Y}$: $-41.25,-26.25,-21.25,-1.25,3.75,18.75,28.75,38.75$.</li>
<li>Products: 1443.75, 656.25, 318.75, 6.25, 18.75, 281.25, 718.75, 1356.25; $\sum(X-\bar{X})(Y-\bar{Y})=4800$. $\sum(X-\bar{X})^2=1225+625+225+25+25+225+625+1225=4200$.</li>
<li>$b_1=4800/4200=1.14286$; $b_0=71.25-1.14286(45)=19.8214$.</li>
<li>$\hat{Y}=19.82+1.143X$. At $X=45$: $\hat{Y}=19.8214+51.4286=71.25$ ms.</li></ol>
<p class="ans">Answer: $\hat{Y}=19.82+1.143X$; each extra MB adds about 1.14 ms; at 45 MB the prediction is 71.25 ms. Since 45 is $\bar{X}$, the prediction equals $\bar{Y}$: the least-squares line always passes through $(\bar{X},\bar{Y})$.</p></div>

<div class="wex"><p class="lab">Worked example 5 (solving the normal equations directly)</p>
<p class="q">Fit $y=a+bx$ by least squares to $x$: 1, 2, 3, 4, 5 and $y$: 3, 7, 5, 11, 14, and estimate $y$ at $x=6$.</p>
<p class="sol">Solution</p>
<ol><li>$n=5$, $\sum x=15$, $\sum y=40$, $\sum x^2=55$, $\sum xy=3+14+15+44+70=146$.</li>
<li>Normal equations: $40=5a+15b$ and $146=15a+55b$.</li>
<li>Multiply the first by 3: $120=15a+45b$. Subtract from the second: $26=10b$, so $b=2.6$.</li>
<li>$a=(40-15\times2.6)/5=(40-39)/5=0.2$.</li>
<li>$\hat{y}=0.2+2.6x$; at $x=6$: $\hat{y}=15.8$.</li></ol>
<p class="ans">Answer: $\hat{y}=0.2+2.6x$, estimate 15.8 (a mild extrapolation just past the data).</p></div>

<div class="wex"><p class="lab">Worked example 6 (change of scale)</p>
<p class="q">With $u=\dfrac{x-100}{10}$ and $v=\dfrac{y-50}{5}$, the regression coefficient of $v$ on $u$ is $b_{vu}=0.6$, and $\bar{x}=120$, $\bar{y}=56$. Find the regression line of $y$ on $x$.</p>
<p class="sol">Solution</p>
<ol><li>$y=50+5v$, $x=100+10u$, so $b_{yx}=\dfrac{5}{10}b_{vu}=0.5\times0.6=0.3$.</li>
<li>$y-56=0.3(x-120)\Rightarrow y=20+0.3x$.</li></ol>
<p class="ans">Answer: $y=20+0.3x$. Unlike $r$, a regression coefficient changes with scale.</p></div>

<div class="reveal"><button type="button" class="btn">Try it first: means from two lines</button><div hidden>
<p>The regression lines are $x+2y=5$ and $2x+3y=8$. Find $\bar{x}$ and $\bar{y}$.</p>
<p>Both lines pass through the means, so solve them together: from the first $x=5-2y$; then $10-4y+3y=8$, $y=2$, $x=1$. So $\bar{x}=1$, $\bar{y}=2$.</p></div></div>

<div class="tool"><p class="tt">Correlation and regression calculator <span>paste x and y</span></p>
<div class="row"><label>x <input data-x="x" size="44" value="10 20 30 40 50 60"></label></div>
<div class="row"><label>y <input data-x="y" size="44" value="38 45 61 70 82 94"></label></div>
<div class="row">estimate y at x = <input data-x="ex" size="6" value="45"> estimate x at y = <input data-x="ey" size="6" value="90"> <button class="btn" data-x="go">Compute</button></div>
<div class="out" data-x="out"></div>
<div data-x="svg"></div></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Using the $y$-on-$x$ line to estimate $x$ (or vice versa). Estimate $y$ from $y$ on $x$; estimate $x$ from $x$ on $y$.</li>
<li>Taking $r=\sqrt{b_{yx}b_{xy}}$ always positive. Give it the sign of the coefficients.</li>
<li>Assigning the given lines without checking $b_{yx}b_{xy}\le1$.</li>
<li>Extrapolating far outside the observed $x$ range.</li>
<li>Forgetting that the intercept may have no practical meaning when $x=0$ lies outside the data.</li>
</ul></div>
<div class="box exam"><p class="t">Asked in FAT F1 Nov 2026 (Q8, 10 marks)</p><p>Two regression equations, the correlation coefficient, and $Y$ when $X=30$ from ten pairs of values. It is solved in full in the exam questions below.</p></div>
<div class="box tip"><p class="t">Exam tip</p><p>Always check: (1) both coefficients have the same sign as $r$; (2) $b_{yx}b_{xy}=r^2\le1$; (3) each line passes through $(\bar{x},\bar{y})$. Any failure means an arithmetic slip.</p></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">$b_{yx}$ in three forms</div><div class="bk">$S_{xy}/S_{xx}=r\sigma_y/\sigma_x=\dfrac{n\sum xy-\sum x\sum y}{n\sum x^2-(\sum x)^2}$</div></div>
<div class="flip"><div class="fr">$r$ from the two coefficients</div><div class="bk">$r=\pm\sqrt{b_{yx}b_{xy}}$, sign of the coefficients</div></div>
<div class="flip"><div class="fr">Where do the two lines meet?</div><div class="bk">at $(\bar{x},\bar{y})$</div></div>
<div class="flip"><div class="fr">Lines when $r=0$; when $r=\pm1$</div><div class="bk">perpendicular ($y=\bar{y}$, $x=\bar{x}$); coincident</div></div>
<div class="flip"><div class="fr">Normal equations for $y=a+bx$</div><div class="bk">$\sum y=na+b\sum x$; $\sum xy=a\sum x+b\sum x^2$</div></div>
<div class="flip"><div class="fr">Effect of scale $u=(x-a)/h$, $v=(y-b)/k$</div><div class="bk">$b_{yx}=(k/h)\,b_{vu}$</div></div>
<div class="flip"><div class="fr">To estimate $x$ for a given $y$</div><div class="bk">use the line of $x$ on $y$</div></div>
<div class="flip"><div class="fr">Sum of residuals</div><div class="bk">always 0 for a least-squares line with intercept</div></div>
</div>
`,
  quiz: [
    {q: String.raw`$b_{yx}=0.9$ and $b_{xy}=0.4$. Then $r$ is`, o: ['0.36', '0.6', '0.65', '1.3'], a: 1, w: String.raw`$r=\sqrt{0.9\times0.4}=\sqrt{0.36}=0.6$.`},
    {q: 'The two regression lines intersect at', o: ['the origin', '$(\\bar{x},\\bar{y})$', '$(\\sigma_x,\\sigma_y)$', 'they never meet'], a: 1, w: 'Both lines pass through the point of means.'},
    {q: String.raw`Can $b_{yx}=1.6$ and $b_{xy}=0.8$ be regression coefficients of the same data?`, o: ['Yes', 'No, the product exceeds 1', 'No, both must be below 1', 'Yes, if r is negative'], a: 1, w: String.raw`$b_{yx}b_{xy}=r^2=1.28>1$ is impossible.`},
    {q: String.raw`$r=0.5$, $\sigma_x=2$, $\sigma_y=6$. Then $b_{yx}$ is`, o: ['1.5', '0.167', '6', '0.5'], a: 0, w: String.raw`$b_{yx}=r\sigma_y/\sigma_x=0.5\times3=1.5$.`},
    {q: 'If $r=0$, the two regression lines are', o: ['parallel', 'coincident', 'perpendicular', 'undefined'], a: 2, w: 'They become $y=\\bar{y}$ and $x=\\bar{x}$, which are perpendicular.'},
    {q: 'To estimate $x$ when $y$ is known, use', o: ['the line of $y$ on $x$', 'the line of $x$ on $y$', 'either line', 'the mean of $x$ only'], a: 1, w: 'The $x$-on-$y$ line minimises errors in $x$; the $y$-on-$x$ line is built to predict $y$, and the two differ unless $r=\\pm1$.'},
    {q: String.raw`$b_{yx}=-0.6$ and $b_{xy}=-0.9$. Then $r$ is`, o: ['0.735', '$-0.735$', '0.54', '$-0.54$'], a: 1, w: String.raw`$r^2=0.54$, $r=-\sqrt{0.54}=-0.735$: $r$ takes the common (negative) sign. 0.54 is $r^2$, not $r$.`},
    {q: String.raw`With $u=(x-100)/10$, $v=(y-50)/5$ and $b_{vu}=0.6$, the coefficient $b_{yx}$ is`, o: ['0.6', '1.2', '0.3', '0.12'], a: 2, w: String.raw`$b_{yx}=(k/h)b_{vu}=(5/10)(0.6)=0.3$. 1.2 inverts the ratio; 0.6 wrongly treats $b$ like $r$.`},
    {q: 'The regression lines are $x+2y=5$ and $2x+3y=8$. The means are', o: ['$\\bar x=1$, $\\bar y=2$', '$\\bar x=2$, $\\bar y=1$', '$\\bar x=5$, $\\bar y=8$', '$\\bar x=3$, $\\bar y=1$'], a: 0, w: 'Solve the pair: $x=5-2y$, so $10-4y+3y=8$, $y=2$, $x=1$. Check: $1+4=5$ and $2+6=8$.'},
    {q: 'The least-squares line of $y$ on $x$ minimises', o: ['the sum of vertical deviations', 'the sum of squared vertical deviations', 'the sum of squared perpendicular distances', 'the sum of squared horizontal deviations'], a: 1, w: 'Plain deviations cancel to 0; perpendicular distances give a different (orthogonal) fit; horizontal deviations give the line of $x$ on $y$.'},
    {q: 'In $\\hat y=19.82+1.143x$ (time in ms, size in MB), the 1.143 means', o: ['time at 0 MB', 'extra ms per extra MB', 'the correlation', 'the error variance'], a: 1, w: 'The slope is the predicted change in $y$ per unit increase in $x$. The intercept (19.82) is the value at $x=0$; slope is not $r$.'},
    {q: 'If $r=\\pm1$, the two regression lines', o: ['are perpendicular', 'coincide', 'are parallel and distinct', 'do not exist'], a: 1, w: 'All points lie on one line, so both fits are that line. Perpendicular lines happen at $r=0$.'},
    {q: 'Using $\\hat y=19.82+1.143x$, the predicted value at $x=50$ is about', o: ['57.2', '71.3', '77.0', '69.8'], a: 2, w: '$19.82+1.143\\times50=19.82+57.15=76.97$. 57.2 omits the intercept; 71.25 is the prediction at the mean $x=45$.'}
  ],
  exam: [
    {q: 'Week number $x$ and daily active users $y$ (hundreds): (1, 10), (2, 12), (3, 16), (4, 28), (5, 25), (6, 36), (7, 41), (8, 49), (9, 40), (10, 50). Fit the regression lines of $y$ on $x$ and $x$ on $y$. Estimate the users in week 12 and verify $r$ from the coefficients.', m: 10, ans: String.raw`<ol>
<li>$n=10$, $\bar{x}=5.5$, $\bar{y}=30.7$; $S_{xx}=385-10(5.5)^2=82.5$; $S_{yy}=11387-10(30.7)^2=1962.1$; $S_{xy}=2074-10(5.5)(30.7)=385.5$.</li>
<li>$b_{yx}=385.5/82.5=4.6727$: $y-30.7=4.6727(x-5.5)\Rightarrow y=5.0+4.6727x$.</li>
<li>$b_{xy}=385.5/1962.1=0.19647$: $x-5.5=0.19647(y-30.7)\Rightarrow x=0.1965y-0.532$.</li>
<li>Week 12: $y=5+4.6727(12)=61.07$, about 6100 users.</li>
<li>$r=\sqrt{4.6727\times0.19647}=\sqrt{0.9181}=0.958$, matching the direct calculation of lesson m4-1.</li></ol>`},
    {q: 'From the following data find (i) the two regression equations, (ii) the coefficient of correlation, (iii) $Y$ when $X=30$. X: 25, 28, 35, 32, 31, 36, 29, 38, 34, 32. Y: 43, 46, 49, 41, 36, 32, 31, 30, 33, 39. (Asked in FAT F1 Nov 2026, Q8, 10 marks.)', m: 10, ans: String.raw`<ol>
<li>$\sum X=320$, $\bar{X}=32$; $\sum Y=380$, $\bar{Y}=38$.</li>
<li>$u=X-32$: $-7,-4,3,0,-1,4,-3,6,2,0$. $v=Y-38$: $5,8,11,3,-2,-6,-7,-8,-5,1$.</li>
<li>$\sum u^2=140$, $\sum v^2=398$, $\sum uv=-35-32+33+0+2-24+21-48-10+0=-93$.</li>
<li>$b_{yx}=\frac{-93}{140}=-0.6643$; $Y-38=-0.6643(X-32)\Rightarrow Y=59.26-0.6643X$.</li>
<li>$b_{xy}=\frac{-93}{398}=-0.2337$; $X-32=-0.2337(Y-38)\Rightarrow X=40.88-0.2337Y$.</li>
<li>$r=\frac{-93}{\sqrt{140\times398}}=\frac{-93}{236.05}=-0.394$ (check: $-\sqrt{0.6643\times0.2337}=-0.394$).</li>
<li>At $X=30$ use $Y$ on $X$: $Y=38-0.6643(30-32)=38+1.329=39.33$.</li>
<li>Comment: a weak negative correlation, so the prediction 39.3 is not very reliable.</li></ol>`},
    {q: String.raw`The two regression lines are $3x+2y=26$ and $6x+y=31$. Find (i) the means of $x$ and $y$, (ii) the correlation coefficient, (iii) $\sigma_y$ if $\operatorname{var}(x)=25$.`, m: 8, ans: String.raw`<ol>
<li>(i) From $6x+y=31$: $y=31-6x$. Substitute: $3x+62-12x=26\Rightarrow x=4$, $y=7$. So $\bar{x}=4$, $\bar{y}=7$.</li>
<li>(ii) Try $3x+2y=26$ as $y$ on $x$: $y=13-1.5x$, $b_{yx}=-1.5$. Then $6x+y=31$ as $x$ on $y$: $x=\frac{31}{6}-\frac{y}{6}$, $b_{xy}=-\frac16$. Product $0.25\le1$: valid. (The other assignment gives $b_{yx}=-6$, $b_{xy}=-\frac23$, product 4: impossible.)</li>
<li>$r=-\sqrt{0.25}=-0.5$ (negative, like the coefficients).</li>
<li>(iii) $b_{yx}=r\sigma_y/\sigma_x\Rightarrow-1.5=-0.5\,\sigma_y/5\Rightarrow\sigma_y=15$.</li></ol>`},
    {q: String.raw`For a server, $x$ = concurrent users (hundreds) and $y$ = memory used (MB): $\bar{x}=18.1$, $\bar{y}=985.8$, $\sigma_x=2$, $\sigma_y=36.4$, $r=0.58$. Find the most likely memory use when there are 2400 concurrent users, and the most likely number of users when memory use is 1000 MB.`, m: 6, ans: String.raw`<ol>
<li>$b_{yx}=0.58\times36.4/2=10.556$; $y-985.8=10.556(x-18.1)$.</li>
<li>$x=24$: $y=985.8+10.556(5.9)=1048.1$ MB.</li>
<li>$b_{xy}=0.58\times2/36.4=0.03187$; $x-18.1=0.03187(y-985.8)$.</li>
<li>$y=1000$: $x=18.1+0.03187(14.2)=18.55$, about 1855 users.</li></ol>`},
    {q: 'Number of users $x$ (hundreds) and server response time $y$ (ms): (1, 118), (2, 132), (3, 146), (4, 160), (5, 174), (6, 186), (7, 204). Fit the regression line of $y$ on $x$, interpret the slope, find the residual at $x=6$ and predict $y$ for 800 users. (CAT-style)', m: 10, ans: String.raw`<ol>
<li>$\bar{x}=28/7=4$, $\bar{y}=1120/7=160$.</li>
<li>$x-\bar{x}$: $-3,-2,-1,0,1,2,3$; $y-\bar{y}$: $-42,-28,-14,0,14,26,44$.</li>
<li>Products: 126, 56, 14, 0, 14, 52, 132; $S_{xy}=394$. $S_{xx}=9+4+1+0+1+4+9=28$.</li>
<li>$b_{yx}=394/28=14.071$; $a=160-14.071(4)=103.71$. Line: $\hat{y}=103.71+14.07x$.</li>
<li>Slope: each extra 100 users adds about 14.07 ms of response time.</li>
<li>At $x=6$: $\hat{y}=103.71+84.43=188.14$; residual $e=186-188.14=-2.14$ ms (point below the line).</li>
<li>800 users means $x=8$: $\hat{y}=103.71+112.57=216.3$ ms. This is a small extrapolation beyond $x=7$, so treat it with care.</li></ol>
<p>Marking: 2 means, 3 $S_{xx}$ and $S_{xy}$, 2 line, 1 interpretation, 1 residual, 1 prediction.</p>`},
    {q: String.raw`Derive the normal equations for fitting $y=a+bx$ by least squares. Hence show that the fitted line passes through $(\bar{x},\bar{y})$ and that $b=S_{xy}/S_{xx}$.`, m: 6, ans: String.raw`<ol>
<li>Minimise $E=\sum(y-a-bx)^2$.</li>
<li>$\partial E/\partial a=-2\sum(y-a-bx)=0\Rightarrow\sum y=na+b\sum x$ (normal equation 1).</li>
<li>$\partial E/\partial b=-2\sum x(y-a-bx)=0\Rightarrow\sum xy=a\sum x+b\sum x^2$ (normal equation 2).</li>
<li>Dividing equation 1 by $n$: $\bar{y}=a+b\bar{x}$, so $(\bar{x},\bar{y})$ lies on the line.</li>
<li>Put $a=\bar{y}-b\bar{x}$ in equation 2: $\sum xy-n\bar{x}\bar{y}=b(\sum x^2-n\bar{x}^2)$, i.e. $S_{xy}=bS_{xx}$, so $b=S_{xy}/S_{xx}=r\sigma_y/\sigma_x$.</li>
<li>The second derivatives ($2n&gt;0$ and $2\sum x^2$, with a positive Hessian determinant $4nS_{xx}$) confirm a minimum.</li></ol>`},
    {q: String.raw`Show that the angle $\theta$ between the two regression lines satisfies $\tan\theta=\dfrac{1-r^2}{|r|}\cdot\dfrac{\sigma_x\sigma_y}{\sigma_x^2+\sigma_y^2}$. Find $\theta$ when $\sigma_x=\sigma_y$ and $r=0.5$, and state what happens when $r=0$ and $r=\pm1$.`, m: 6, ans: String.raw`<ol>
<li>In the $xy$-plane the slopes are $m_1=b_{yx}=r\sigma_y/\sigma_x$ (line of $y$ on $x$) and $m_2=1/b_{xy}=\sigma_y/(r\sigma_x)$ (line of $x$ on $y$).</li>
<li>$\tan\theta=\left|\dfrac{m_2-m_1}{1+m_1m_2}\right|=\dfrac{\frac{\sigma_y}{\sigma_x}\left(\frac1{|r|}-|r|\right)}{1+\frac{\sigma_y^2}{\sigma_x^2}}=\dfrac{1-r^2}{|r|}\cdot\dfrac{\sigma_x\sigma_y}{\sigma_x^2+\sigma_y^2}$.</li>
<li>With $\sigma_x=\sigma_y$, $r=0.5$: $\tan\theta=\dfrac{0.75}{0.5}\times\dfrac12=0.75$, $\theta=36.87^\circ$.</li>
<li>$r=0$: $\tan\theta\to\infty$, $\theta=90^\circ$ (lines $y=\bar{y}$ and $x=\bar{x}$). $r=\pm1$: $\tan\theta=0$, the lines coincide.</li></ol>`}
  ],
  init: function (root) {
    function q(k) { return root.querySelector('[data-x="' + k + '"]'); }
    function nums(s) { return s.split(/[\s,;]+/).filter(function (t) { return t !== ''; }).map(Number); }
    function f(x, k) { return Number(x).toFixed(k === undefined ? 4 : k); }
    function rank(v) {
      return v.map(function (a) {
        var g = 0, e = 0;
        v.forEach(function (b) { if (b > a) g++; else if (b === a) e++; });
        return g + (e + 1) / 2;
      });
    }
    function tieCF(v) {
      var seen = {}, s = 0;
      v.forEach(function (a) { seen[a] = (seen[a] || 0) + 1; });
      Object.keys(seen).forEach(function (k) { var m = seen[k]; if (m > 1) s += m * (m * m - 1) / 12; });
      return s;
    }
    function run() {
      var x = nums(q('x').value), y = nums(q('y').value), o = q('out'), sv = q('svg'), n = x.length, i;
      sv.innerHTML = '';
      if (x.some(isNaN) || y.some(isNaN) || n !== y.length || n < 3) { o.textContent = 'Enter two lists of numbers of the same length (at least 3 pairs).'; return; }
      var mx = 0, my = 0, sxx = 0, syy = 0, sxy = 0;
      for (i = 0; i < n; i++) { mx += x[i]; my += y[i]; }
      mx /= n; my /= n;
      for (i = 0; i < n; i++) { sxx += (x[i] - mx) * (x[i] - mx); syy += (y[i] - my) * (y[i] - my); sxy += (x[i] - mx) * (y[i] - my); }
      if (!(sxx > 0) || !(syy > 0)) { o.textContent = 'x and y must each have at least two different values.'; return; }
      var r = sxy / Math.sqrt(sxx * syy), byx = sxy / sxx, ayx = my - byx * mx, bxy = sxy / syy, axy = mx - bxy * my;
      var rx = rank(x), ry = rank(y), d2 = 0;
      for (i = 0; i < n; i++) d2 += (rx[i] - ry[i]) * (rx[i] - ry[i]);
      var cf = tieCF(x) + tieCF(y), rho = 1 - 6 * (d2 + cf) / (n * (n * n - 1));
      var L = [];
      L.push('n = ' + n + ', mean x = ' + f(mx) + ', mean y = ' + f(my));
      L.push('Sxx = ' + f(sxx) + ', Syy = ' + f(syy) + ', Sxy = ' + f(sxy));
      L.push('<b>Pearson r = ' + f(r) + '</b>');
      L.push('Spearman: sum d^2 = ' + f(d2, 2) + (cf ? ', tie correction = ' + f(cf, 2) : '') + ', <b>rho = ' + f(rho) + '</b>');
      L.push('<b>y on x:</b> y = ' + f(ayx) + (byx < 0 ? ' - ' : ' + ') + f(Math.abs(byx)) + ' x   (b_yx = ' + f(byx) + ')');
      L.push('<b>x on y:</b> x = ' + f(axy) + (bxy < 0 ? ' - ' : ' + ') + f(Math.abs(bxy)) + ' y   (b_xy = ' + f(bxy) + ')');
      L.push('check: b_yx * b_xy = ' + f(byx * bxy) + ' = r^2');
      var sse = Math.max(0, syy - byx * sxy), sres = n > 2 ? Math.sqrt(sse / (n - 2)) : NaN;
      L.push('diagnostics: R^2 = ' + f(r * r) + ', SSE = ' + f(sse) + ', s_e = ' + f(sres) + (sres > 0 ? ', t for slope = ' + f(byx / (sres / Math.sqrt(sxx)), 3) + ' with ' + (n - 2) + ' df' : ''));
      var ex = parseFloat(q('ex').value), ey = parseFloat(q('ey').value);
      if (isFinite(ex)) L.push('estimate of y at x = ' + ex + ': ' + f(ayx + byx * ex, 3));
      if (isFinite(ey)) L.push('estimate of x at y = ' + ey + ': ' + f(axy + bxy * ey, 3));
      o.innerHTML = L.join('<br>');
      var x0 = Math.min.apply(null, x), x1 = Math.max.apply(null, x), y0 = Math.min.apply(null, y), y1 = Math.max.apply(null, y);
      var W = 320, H = 220, p = 36;
      function X(v) { return p + (v - x0) / (x1 - x0) * (W - 2 * p); }
      function Y(v) { return H - p - (v - y0) / (y1 - y0) * (H - 2 * p); }
      var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" class="fig" role="img" aria-label="Scatter plot with the two regression lines">';
      s += '<line x1="' + (p - 6) + '" y1="' + (H - p + 6) + '" x2="' + (W - p + 10) + '" y2="' + (H - p + 6) + '" stroke="currentColor"/>';
      s += '<line x1="' + (p - 6) + '" y1="' + (H - p + 6) + '" x2="' + (p - 6) + '" y2="' + (p - 10) + '" stroke="currentColor"/>';
      for (i = 0; i < n; i++) { var fy = ayx + byx * x[i]; s += '<line x1="' + X(x[i]).toFixed(1) + '" y1="' + Y(y[i]).toFixed(1) + '" x2="' + X(x[i]).toFixed(1) + '" y2="' + Y(fy).toFixed(1) + '" class="' + (y[i] >= fy ? 's-green' : 's-red') + '" stroke-width="2"/>'; }
      s += '<line x1="' + X(x0).toFixed(1) + '" y1="' + Y(ayx + byx * x0).toFixed(1) + '" x2="' + X(x1).toFixed(1) + '" y2="' + Y(ayx + byx * x1).toFixed(1) + '" class="s-acc" stroke-width="2.2"/>';
      s += '<line x1="' + X(axy + bxy * y0).toFixed(1) + '" y1="' + Y(y0).toFixed(1) + '" x2="' + X(axy + bxy * y1).toFixed(1) + '" y2="' + Y(y1).toFixed(1) + '" class="s-amber" stroke-width="2" stroke-dasharray="6 4"/>';
      for (i = 0; i < n; i++) s += '<circle cx="' + X(x[i]).toFixed(1) + '" cy="' + Y(y[i]).toFixed(1) + '" r="4" class="d-blue"/>';
      s += '<circle cx="' + X(mx).toFixed(1) + '" cy="' + Y(my).toFixed(1) + '" r="5" class="d-amber"/>';
      s += '<text x="' + p + '" y="' + (H - 8) + '" fill="currentColor" font-size="11">x: ' + x0 + ' to ' + x1 + '</text>';
      s += '<text x="' + (W - 150) + '" y="' + (H - 8) + '" class="t-mute" font-size="11">solid: y on x; dashed: x on y</text>';
      s += '<text x="4" y="' + (p - 16) + '" fill="currentColor" font-size="11">y: ' + y0 + ' to ' + y1 + '</text></svg>';
      sv.innerHTML = s;
    }
    q('go').addEventListener('click', run);
    run();
  }
});

COURSE.lessons.push({
  id: 'm4-4',
  mod: 4,
  title: 'Multiple and partial correlation',
  min: 45,
  hy: true,
  html: String.raw`
<p class="lead">With three variables, say CPU load ($X_1$), active processes ($X_2$) and memory in use ($X_3$), two new questions arise: how well do $X_2$ and $X_3$ together explain $X_1$ (multiple correlation), and how are $X_1$ and $X_2$ related once $X_3$ is held fixed (partial correlation)?</p>

<h2>1. Definitions</h2>
<div class="box def"><p class="t">Definitions</p><ul>
<li><b>Partial correlation</b> $r_{12.3}$: the correlation between $X_1$ and $X_2$ after removing the linear effect of $X_3$ from both. It can be smaller, larger, or of the opposite sign to $r_{12}$.</li>
<li><b>Multiple correlation</b> $R_{1.23}$: the correlation between $X_1$ and its best linear estimate from $X_2$ and $X_3$. It measures the joint influence and is never negative.</li>
</ul></div>
<svg class="fig" viewBox="0 0 440 250" role="img" aria-label="Venn diagram of the variation in X1, X2 and X3; the part of the X1 circle covered by X2 and X3 together corresponds to R squared 1.23; the part shared by X1 and X2 outside X3 is what the partial correlation r12.3 measures"><circle cx="150" cy="100" r="70" class="s-blue f-blue" stroke-width="2"/><circle cx="230" cy="100" r="70" class="s-green f-green" stroke-width="2"/><circle cx="190" cy="165" r="70" class="s-amber f-amber" stroke-width="2"/><text x="110" y="70" font-size="13" class="t-blue">X1</text><text x="262" y="70" font-size="13" class="t-green">X2</text><text x="182" y="222" font-size="13" class="t-amber">X3</text><text x="190" y="80" text-anchor="middle" font-size="12" fill="currentColor">a</text><text x="190" y="135" text-anchor="middle" font-size="12" fill="currentColor">c</text><text x="150" y="150" text-anchor="middle" font-size="12" fill="currentColor">b</text><text x="128" y="105" text-anchor="middle" font-size="12" fill="currentColor">e</text><text x="300" y="150" font-size="11" class="t-acc">a, b, c: parts of X1</text><text x="300" y="166" font-size="11" class="t-acc">explained by X2, X3</text><text x="300" y="190" font-size="11" class="t-blue">R&#178; 1.23 = (a+b+c)/X1</text><text x="300" y="206" font-size="11" class="t-green">r&#178; 12.3 = a/(a+e)</text><text x="300" y="222" font-size="11" class="t-mute">e: unexplained part</text><text x="10" y="18" font-size="12" class="t-acc">Variation in X1 shared with X2 and X3</text></svg>
<div class="box note"><p class="t">Partial correlation as a correlation of residuals</p><p>Regress $X_1$ on $X_3$ and keep the residuals $e_{1.3}$; regress $X_2$ on $X_3$ and keep $e_{2.3}$. Then $r_{12.3}$ is exactly the ordinary correlation of $e_{1.3}$ and $e_{2.3}$: what is left of each variable after $X_3$'s straight-line effect is removed. The formula below is a shortcut for this.</p></div>
<div class="box formula"><p class="t">Formulas (from the three simple correlations)</p>
$$r_{12.3}=\frac{r_{12}-r_{13}r_{23}}{\sqrt{(1-r_{13}^2)(1-r_{23}^2)}},\qquad r_{13.2}=\frac{r_{13}-r_{12}r_{23}}{\sqrt{(1-r_{12}^2)(1-r_{23}^2)}},\qquad r_{23.1}=\frac{r_{23}-r_{12}r_{13}}{\sqrt{(1-r_{12}^2)(1-r_{13}^2)}}$$
$$R_{1.23}^2=\frac{r_{12}^2+r_{13}^2-2r_{12}r_{13}r_{23}}{1-r_{23}^2}$$
<p>Similarly $R_{2.13}^2=\dfrac{r_{12}^2+r_{23}^2-2r_{12}r_{13}r_{23}}{1-r_{13}^2}$, $R_{3.12}^2=\dfrac{r_{13}^2+r_{23}^2-2r_{12}r_{13}r_{23}}{1-r_{12}^2}$.</p>
<p>Useful identity: $1-R_{1.23}^2=(1-r_{12}^2)(1-r_{13.2}^2)$.</p></div>
<h3>Properties</h3>
<ul>
<li>$0\le R_{1.23}\le1$, and $R_{1.23}\ge|r_{12}|$, $R_{1.23}\ge|r_{13}|$: adding a variable never reduces explanatory power.</li>
<li>$R_{1.23}=1$: $X_1$ is an exact linear function of $X_2$, $X_3$. $R_{1.23}=0$: $X_1$ is uncorrelated with both.</li>
<li>$-1\le r_{12.3}\le1$. If a formula gives a value outside this range, the given $r$'s are inconsistent (the correlation matrix is impossible).</li>
<li>$R_{1.23}^2$ is the coefficient of determination of the multiple regression of $X_1$ on $X_2$, $X_3$ (lesson m4-5).</li>
<li>Consistency: three correlations can come from real data only if $1-r_{12}^2-r_{13}^2-r_{23}^2+2r_{12}r_{13}r_{23}\ge0$ (the determinant of the correlation matrix). Equivalently, every partial correlation lies in $[-1,1]$.</li>
</ul>
<div class="tw"><table>
<tr><th class="l">Coefficient</th><th class="l">Question it answers</th><th class="l">Range</th><th class="l">Example</th></tr>
<tr><td class="l b">$r_{12}$ (simple)</td><td class="l">How do $X_1$, $X_2$ move together, ignoring $X_3$?</td><td class="l">$-1$ to 1</td><td class="l">CPU load vs processes</td></tr>
<tr><td class="l p">$r_{12.3}$ (partial)</td><td class="l">Same, with $X_3$ held fixed</td><td class="l">$-1$ to 1</td><td class="l">CPU load vs processes at fixed memory</td></tr>
<tr><td class="l g">$R_{1.23}$ (multiple)</td><td class="l">How well do $X_2$, $X_3$ together predict $X_1$?</td><td class="l">0 to 1</td><td class="l">CPU load from processes and memory</td></tr>
</table></div>
<h3>Why partial correlation matters</h3>
<p>A third variable can create a correlation that is not "real". Across servers, disk errors ($X_1$) and RAM size ($X_2$) are mildly positively correlated ($r_{12}=0.3$), but both grow with server age ($X_3$). Holding age fixed reverses the sign (worked example 4).</p>
<svg class="fig" viewBox="0 0 440 210" role="img" aria-label="Two triangles: left, X3 (server age) drives both X1 (disk errors) and X2 (RAM size), creating a positive simple correlation r12; right, after holding X3 fixed the remaining link between X1 and X2 is negative"><text x="10" y="16" font-size="12" class="t-acc">A lurking variable can create (or hide) a correlation</text><rect x="80" y="30" width="90" height="30" rx="6" class="s-amber f-amber"/><text x="125" y="50" text-anchor="middle" font-size="12" fill="currentColor">X3: age</text><rect x="10" y="140" width="100" height="30" rx="6" class="s-blue f-blue"/><text x="60" y="160" text-anchor="middle" font-size="12" fill="currentColor">X1: disk errors</text><rect x="140" y="140" width="90" height="30" rx="6" class="s-green f-green"/><text x="185" y="160" text-anchor="middle" font-size="12" fill="currentColor">X2: RAM</text><line x1="110" y1="60" x2="65" y2="138" class="s-amber" stroke-width="2.5"/><line x1="140" y1="60" x2="180" y2="138" class="s-amber" stroke-width="2.5"/><line x1="110" y1="155" x2="140" y2="155" class="s-gray" stroke-width="2" stroke-dasharray="5 4"/><text x="125" y="192" text-anchor="middle" font-size="11" class="t-mute">r12 = +0.30 (simple)</text><text x="60" y="100" text-anchor="end" font-size="11" class="t-amber">r13 = 0.7</text><text x="168" y="100" font-size="11" class="t-amber">r23 = 0.6</text><rect x="250" y="80" width="80" height="30" rx="6" class="s-blue f-blue"/><text x="290" y="100" text-anchor="middle" font-size="12" fill="currentColor">X1</text><rect x="350" y="80" width="80" height="30" rx="6" class="s-green f-green"/><text x="390" y="100" text-anchor="middle" font-size="12" fill="currentColor">X2</text><line x1="330" y1="95" x2="350" y2="95" class="s-red" stroke-width="3"/><text x="340" y="135" text-anchor="middle" font-size="12" class="t-red">r12.3 = -0.21</text><text x="340" y="152" text-anchor="middle" font-size="11" class="t-mute">age held fixed</text></svg>

<h2>2. Worked examples</h2>
<p>Click through worked example 1 before reading the full solution.</p>
<div class="steps">
<div class="st"><b>Given.</b> $r_{12}=0.8$, $r_{13}=0.6$, $r_{23}=0.5$. Squares: $r_{12}^2=0.64$, $r_{13}^2=0.36$, $r_{23}^2=0.25$.</div>
<div class="st"><b>$r_{12.3}$.</b> Numerator $r_{12}-r_{13}r_{23}=0.8-0.3=0.5$. Denominator $\sqrt{(1-0.36)(1-0.25)}=\sqrt{0.48}=0.6928$. So $r_{12.3}=0.7217$.</div>
<div class="st"><b>$r_{13.2}$.</b> $\dfrac{0.6-0.4}{\sqrt{0.36\times0.75}}=\dfrac{0.2}{0.5196}=0.3849$.</div>
<div class="st"><b>$R_{1.23}^2$.</b> $\dfrac{0.64+0.36-2(0.8)(0.6)(0.5)}{1-0.25}=\dfrac{0.52}{0.75}=0.6933$, so $R_{1.23}=0.8327$.</div>
<div class="st"><b>Check.</b> $R_{1.23}=0.833\ge|r_{12}|=0.8$ and $\ge|r_{13}|=0.6$, as it must be; and $(1-0.64)(1-0.3849^2)=0.3067=1-0.6933$.</div>
</div>
<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">$r_{12}=0.8$, $r_{13}=0.6$, $r_{23}=0.5$. Find $r_{12.3}$, $r_{13.2}$, $r_{23.1}$ and $R_{1.23}$.</p>
<p class="sol">Solution</p>
<ol><li>$r_{12.3}=\frac{0.8-0.6(0.5)}{\sqrt{(1-0.36)(1-0.25)}}=\frac{0.5}{\sqrt{0.48}}=\frac{0.5}{0.6928}=0.7217$.</li>
<li>$r_{13.2}=\frac{0.6-0.8(0.5)}{\sqrt{(1-0.64)(0.75)}}=\frac{0.2}{0.5196}=0.3849$.</li>
<li>$r_{23.1}=\frac{0.5-0.8(0.6)}{\sqrt{0.36\times0.64}}=\frac{0.02}{0.48}=0.0417$.</li>
<li>$R_{1.23}^2=\frac{0.64+0.36-2(0.8)(0.6)(0.5)}{1-0.25}=\frac{0.52}{0.75}=0.6933$, $R_{1.23}=0.8327$.</li>
<li>Check: $(1-0.64)(1-0.3849^2)=0.36\times0.8519=0.3067=1-0.6933$.</li></ol>
<p class="ans">Answer: $r_{12.3}=0.722$, $r_{13.2}=0.385$, $r_{23.1}=0.042$, $R_{1.23}=0.833$. Note $r_{23.1}\approx0$: $X_2$ and $X_3$ are related only through $X_1$.</p></div>

<div class="wex"><p class="lab">Worked example 2 (from raw data)</p>
<p class="q">$X_1$ = CPU load (%), $X_2$ = active processes (tens), $X_3$ = memory in use (GB):<br>$X_1$: 30, 39, 47, 58, 61, 77; $X_2$: 2, 3, 5, 6, 8, 9; $X_3$: 4, 6, 5, 8, 7, 10.<br>Find $r_{12}$, $r_{13}$, $r_{23}$, $r_{12.3}$ and $R_{1.23}$.</p>
<p class="sol">Solution</p>
<ol><li>Means: $\bar{X}_1=52$, $\bar{X}_2=5.5$, $\bar{X}_3=6.667$.</li>
<li>Deviation sums: $S_{11}=1420$, $S_{22}=37.5$, $S_{33}=23.333$, $S_{12}=225$, $S_{13}=170$, $S_{23}=25$.</li>
<li>$r_{12}=\frac{225}{\sqrt{1420\times37.5}}=0.9750$, $r_{13}=\frac{170}{\sqrt{1420\times23.333}}=0.9339$, $r_{23}=\frac{25}{\sqrt{37.5\times23.333}}=0.8452$.</li>
<li>$r_{12.3}=\frac{0.9750-0.9339(0.8452)}{\sqrt{(1-0.8722)(1-0.7143)}}=\frac{0.1857}{0.1911}=0.972$.</li>
<li>$R_{1.23}^2=\frac{0.9507+0.8722-2(0.9750)(0.9339)(0.8452)}{1-0.7143}=\frac{0.28367}{0.28571}\approx0.993$, $R_{1.23}\approx0.9965$ (unrounded, $R^2=0.99296$, which equals $1-\text{SSE}/\text{SST}=1-10/1420$ from the regression in lesson m4-5).</li></ol>
<p class="ans">Answer: $r_{12.3}=0.972$, $R_{1.23}=0.996$: processes and memory together explain 99.3% of the variation in CPU load.</p></div>

<div class="wex"><p class="lab">Worked example 3 (consistency check)</p>
<p class="q">Can $r_{12}=0.6$, $r_{13}=-0.4$, $r_{23}=0.7$ come from the same data?</p>
<p class="sol">Solution</p>
<ol><li>$r_{12.3}=\frac{0.6-(-0.4)(0.7)}{\sqrt{(1-0.16)(1-0.49)}}=\frac{0.88}{\sqrt{0.4284}}=\frac{0.88}{0.6545}=1.345$.</li>
<li>A correlation cannot exceed 1.</li></ol>
<p class="ans">Answer: no, the three values are inconsistent. (Check by the determinant: $1-0.36-0.16-0.49+2(0.6)(-0.4)(0.7)=-0.346&lt;0$.)</p></div>

<div class="wex"><p class="lab">Worked example 4 (a sign reversal)</p>
<p class="q">Across servers, $X_1$ = disk errors, $X_2$ = RAM size, $X_3$ = server age: $r_{12}=0.3$, $r_{13}=0.7$, $r_{23}=0.6$. Find $r_{12.3}$ and $R_{1.23}$ and interpret.</p>
<p class="sol">Solution</p>
<ol><li>$r_{12.3}=\dfrac{0.3-0.7(0.6)}{\sqrt{(1-0.49)(1-0.36)}}=\dfrac{-0.12}{\sqrt{0.3264}}=\dfrac{-0.12}{0.5713}=-0.210$.</li>
<li>$R_{1.23}^2=\dfrac{0.09+0.49-2(0.3)(0.7)(0.6)}{1-0.36}=\dfrac{0.328}{0.64}=0.5125$, $R_{1.23}=0.716$.</li></ol>
<p class="ans">Answer: $r_{12.3}=-0.21$. The positive simple correlation came from age; among servers of the same age, more RAM goes with slightly fewer disk errors. $R_{1.23}=0.716$: RAM and age together explain about 51% of the variation in disk errors.</p></div>

<div class="wex"><p class="lab">Worked example 5 (all three multiple correlations)</p>
<p class="q">$r_{12}=0.6$, $r_{13}=0.5$, $r_{23}=0.4$. Find $R_{1.23}$, $R_{2.13}$, $R_{3.12}$. Which variable is best explained by the other two?</p>
<p class="sol">Solution</p>
<ol><li>Common term $2r_{12}r_{13}r_{23}=2(0.6)(0.5)(0.4)=0.24$.</li>
<li>$R_{1.23}^2=\dfrac{0.36+0.25-0.24}{1-0.16}=\dfrac{0.37}{0.84}=0.4405$, $R_{1.23}=0.664$.</li>
<li>$R_{2.13}^2=\dfrac{0.36+0.16-0.24}{1-0.25}=\dfrac{0.28}{0.75}=0.3733$, $R_{2.13}=0.611$.</li>
<li>$R_{3.12}^2=\dfrac{0.25+0.16-0.24}{1-0.36}=\dfrac{0.17}{0.64}=0.2656$, $R_{3.12}=0.515$.</li></ol>
<p class="ans">Answer: $0.664$, $0.611$, $0.515$. $X_1$ is best explained by the other two (44% of its variance).</p></div>

<div class="reveal"><button type="button" class="btn">Try it first: when does the partial equal the simple correlation?</button><div hidden>
<p>If $X_3$ is uncorrelated with both ($r_{13}=r_{23}=0$), then $r_{12.3}=\dfrac{r_{12}-0}{\sqrt{1\cdot1}}=r_{12}$. Holding fixed a variable that is unrelated to both changes nothing.</p></div></div>

<div class="tool"><p class="tt">Partial and multiple correlation calculator <span>enter the three simple correlations</span></p>
<div class="row"><label>$r_{12}$ <input data-x="a" size="6" value="0.8"></label> <label>$r_{13}$ <input data-x="b" size="6" value="0.6"></label> <label>$r_{23}$ <input data-x="c" size="6" value="0.5"></label> <button class="btn p" data-x="go">Compute</button></div>
<div class="out" data-x="out"></div></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Mixing up subscripts: in $r_{12.3}$ the variable after the dot (3) is the one held constant.</li>
<li>Forgetting the factor 2 in $2r_{12}r_{13}r_{23}$.</li>
<li>Writing $1-r_{12}^2$ in the denominator of $R_{1.23}^2$. It is $1-r_{23}^2$ (the two predictors).</li>
<li>Reporting a negative multiple correlation. $R$ is the positive square root.</li>
<li>Calling a partial correlation "the effect of $X_2$ on $X_1$". It is still a correlation: it says nothing about cause.</li>
</ul></div>
<div class="box exam"><p class="t">Past papers</p><p>In the supplied papers, Module 4 appears in FAT F1 Nov 2026 as Q7 (rank correlation) and Q8 (regression lines and $r$), 10 marks each; the supplied CAT-2 papers cover Modules 2 and 3 only. Multiple and partial correlation is in the syllabus but not in these papers, so expect it as a FAT or CAT-2 question in the styles shown below.</p></div>
<div class="box tip"><p class="t">Exam tip</p><p>Square the three correlations and compute the common term $2r_{12}r_{13}r_{23}$ once at the start; every formula reuses them. After finding $R_{1.23}$, check that it is at least $\max(|r_{12}|,|r_{13}|)$.</p></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">$r_{12.3}$ formula</div><div class="bk">$\dfrac{r_{12}-r_{13}r_{23}}{\sqrt{(1-r_{13}^2)(1-r_{23}^2)}}$</div></div>
<div class="flip"><div class="fr">$R_{1.23}^2$ formula</div><div class="bk">$\dfrac{r_{12}^2+r_{13}^2-2r_{12}r_{13}r_{23}}{1-r_{23}^2}$</div></div>
<div class="flip"><div class="fr">Range of $R_{1.23}$</div><div class="bk">0 to 1, and at least $|r_{12}|$ and $|r_{13}|$</div></div>
<div class="flip"><div class="fr">In $r_{13.2}$, which variable is fixed?</div><div class="bk">$X_2$ (after the dot)</div></div>
<div class="flip"><div class="fr">Identity linking $R$ and a partial</div><div class="bk">$1-R_{1.23}^2=(1-r_{12}^2)(1-r_{13.2}^2)$</div></div>
<div class="flip"><div class="fr">Consistency test</div><div class="bk">every partial in $[-1,1]$; determinant $\ge0$</div></div>
<div class="flip"><div class="fr">$R_{1.23}^2$ in regression terms</div><div class="bk">the $R^2$ of the regression of $X_1$ on $X_2$, $X_3$</div></div>
</div>
`,
  quiz: [
    {q: 'In $r_{13.2}$, the variable held constant is', o: ['$X_1$', '$X_2$', '$X_3$', 'none'], a: 1, w: 'The subscript after the dot is eliminated (held fixed).'},
    {q: String.raw`If $r_{12}=0.6$ and $r_{13}=0.7$, then $R_{1.23}$ is`, o: ['less than 0.6', 'at least 0.7', 'exactly 0.65', 'negative'], a: 1, w: 'A multiple correlation is at least as large as each simple correlation with the dependent variable.'},
    {q: String.raw`$r_{12}=0.5$, $r_{13}=0.5$, $r_{23}=0$. Then $R_{1.23}^2$ is`, o: ['0.25', '0.5', '0.75', '1'], a: 1, w: String.raw`$(0.25+0.25-0)/(1-0)=0.5$.`},
    {q: 'The range of a multiple correlation coefficient is', o: ['$-1$ to 1', '0 to 1', '0 to $\\infty$', '$-1$ to 0'], a: 1, w: '$R$ is the correlation between $X_1$ and its fitted value, taken as the positive root.'},
    {q: String.raw`If $r_{23}=0$, then $r_{12.3}$ equals`, o: [String.raw`$r_{12}$`, String.raw`$r_{12}/\sqrt{1-r_{13}^2}$`, String.raw`$r_{12}r_{13}$`, '0'], a: 1, w: String.raw`With $r_{23}=0$: $r_{12.3}=r_{12}/\sqrt{(1-r_{13}^2)\cdot1}$. It equals $r_{12}$ only if $r_{13}=0$ as well.`},
    {q: String.raw`$r_{12}=0.3$, $r_{13}=0.7$, $r_{23}=0.6$. The sign of $r_{12.3}$ is`, o: ['positive', 'negative', 'zero', 'undefined'], a: 1, w: String.raw`Numerator $0.3-0.42=-0.12<0$; the denominator is always positive. A positive simple correlation can turn negative once $X_3$ is held fixed.`},
    {q: String.raw`If $r_{13}=r_{23}=0$, then $r_{12.3}$ is`, o: [String.raw`$r_{12}$`, '0', '1', String.raw`$r_{12}^2$`], a: 0, w: String.raw`The formula reduces to $r_{12}/\sqrt{1\cdot1}$: fixing a variable unrelated to both changes nothing.`},
    {q: String.raw`$r_{12}=0.8$. Which value of $R_{1.23}$ is impossible?`, o: ['0.80', '0.85', '0.75', '0.95'], a: 2, w: String.raw`$R_{1.23}\ge|r_{12}|=0.8$, because adding a predictor cannot reduce explained variation. 0.75 is below 0.8.`},
    {q: 'In $R_{2.13}$, the dependent (explained) variable is', o: ['$X_1$', '$X_2$', '$X_3$', 'all three'], a: 1, w: 'In a multiple correlation the subscript before the dot is the variable being explained; those after the dot are the predictors.'},
    {q: String.raw`The denominator of $R_{1.23}^2$ is`, o: [String.raw`$1-r_{12}^2$`, String.raw`$1-r_{13}^2$`, String.raw`$1-r_{23}^2$`, String.raw`$1-R^2$`], a: 2, w: String.raw`It uses the correlation between the two predictors $X_2$, $X_3$. With $X_1$ as the response, $r_{12}$ and $r_{13}$ appear only in the numerator.`},
    {q: String.raw`$R_{1.23}=1$ means`, o: [String.raw`$X_1$ is an exact linear function of $X_2$, $X_3$`, String.raw`$X_2$ and $X_3$ are uncorrelated`, String.raw`$r_{12}=1$ necessarily`, 'the data are inconsistent'], a: 0, w: 'All the variation of $X_1$ is explained by the plane in $X_2$, $X_3$. Neither simple correlation needs to be 1.'},
    {q: String.raw`$r_{12}=0.6$, $r_{13}=-0.4$, $r_{23}=0.7$ gives $r_{12.3}=1.345$. Conclusion:`, o: ['very strong partial correlation', 'the three correlations are inconsistent', 'round to 1', 'swap the subscripts'], a: 1, w: 'No genuine correlation exceeds 1, so no data set can have these three simple correlations together.'},
    {q: String.raw`Partial correlation $r_{12.3}$ equals the ordinary correlation between`, o: [String.raw`$X_1$ and $X_2$`, String.raw`residuals of $X_1$ on $X_3$ and of $X_2$ on $X_3$`, String.raw`$X_1$ and $\hat X_1$`, String.raw`$X_3$ and its residuals`], a: 1, w: String.raw`Removing $X_3$'s linear effect from both and correlating what remains is the definition. The correlation of $X_1$ with $\hat X_1$ is the multiple correlation.`}
  ],
  exam: [
    {q: 'In a trivariate distribution $r_{12}=0.7$, $r_{13}=0.61$, $r_{23}=0.4$. Find all three partial correlation coefficients and the multiple correlation coefficient $R_{1.23}$.', m: 10, ans: String.raw`<ol>
<li>$r_{12.3}=\frac{0.7-0.61(0.4)}{\sqrt{(1-0.3721)(1-0.16)}}=\frac{0.456}{\sqrt{0.52744}}=\frac{0.456}{0.7263}=0.628$.</li>
<li>$r_{13.2}=\frac{0.61-0.7(0.4)}{\sqrt{(1-0.49)(0.84)}}=\frac{0.33}{\sqrt{0.4284}}=\frac{0.33}{0.6545}=0.504$.</li>
<li>$r_{23.1}=\frac{0.4-0.7(0.61)}{\sqrt{0.51\times0.6279}}=\frac{-0.027}{0.5659}=-0.048$.</li>
<li>$R_{1.23}^2=\frac{0.49+0.3721-2(0.7)(0.61)(0.4)}{0.84}=\frac{0.8621-0.3416}{0.84}=\frac{0.5205}{0.84}=0.6196$, $R_{1.23}=0.787$.</li>
<li>Interpretation: $X_2$ and $X_3$ jointly explain about 62% of the variation in $X_1$; once $X_1$ is fixed, $X_2$ and $X_3$ are almost unrelated.</li></ol>`},
    {q: 'Define partial and multiple correlation. State their properties and explain, with an example from system performance, why a partial correlation can differ in sign from the simple correlation.', m: 6, ans: String.raw`<ul>
<li>Partial correlation $r_{12.3}$: correlation of $X_1$ and $X_2$ after removing the linear influence of $X_3$ from both; range $[-1,1]$.</li>
<li>Multiple correlation $R_{1.23}$: correlation between $X_1$ and $\hat{X}_1=a+b_2X_2+b_3X_3$; range $[0,1]$; $R_{1.23}\ge|r_{12}|,|r_{13}|$; $R^2$ = proportion of variance of $X_1$ explained.</li>
<li>Example: across servers, disk errors ($X_1$) and RAM size ($X_2$) may be positively correlated simply because both grow with server age ($X_3$). Holding age fixed, more RAM may mean fewer swaps and fewer disk errors, so $r_{12.3}&lt;0$ while $r_{12}&gt;0$. The third variable creates a spurious simple correlation.</li></ul>`},
    {q: 'Test the consistency of $r_{12}=0.8$, $r_{13}=-0.5$, $r_{23}=0.6$.', m: 4, ans: String.raw`<ol>
<li>$r_{12.3}=\frac{0.8-(-0.5)(0.6)}{\sqrt{(1-0.25)(1-0.36)}}=\frac{1.1}{\sqrt{0.48}}=\frac{1.1}{0.6928}=1.588$.</li>
<li>Since $|r_{12.3}|&gt;1$, the given correlations are inconsistent.</li></ol>`},
    {q: String.raw`In a study of $X_1$ = page load time, $X_2$ = image size and $X_3$ = number of scripts, $r_{12}=0.77$, $r_{13}=0.72$, $r_{23}=0.52$. Find $r_{12.3}$, $r_{13.2}$ and $R_{1.23}$, and interpret. (FAT-style)`, m: 10, ans: String.raw`<ol>
<li>Squares: $r_{12}^2=0.5929$, $r_{13}^2=0.5184$, $r_{23}^2=0.2704$.</li>
<li>$r_{12.3}=\dfrac{0.77-0.72(0.52)}{\sqrt{(1-0.5184)(1-0.2704)}}=\dfrac{0.3956}{\sqrt{0.35137}}=\dfrac{0.3956}{0.5928}=0.667$.</li>
<li>$r_{13.2}=\dfrac{0.72-0.77(0.52)}{\sqrt{(1-0.5929)(1-0.2704)}}=\dfrac{0.3196}{\sqrt{0.29702}}=\dfrac{0.3196}{0.5450}=0.586$.</li>
<li>$R_{1.23}^2=\dfrac{0.5929+0.5184-2(0.77)(0.72)(0.52)}{1-0.2704}=\dfrac{1.1113-0.5766}{0.7296}=\dfrac{0.5347}{0.7296}=0.733$; $R_{1.23}=0.856$.</li>
<li>Interpretation: image size and script count together explain about 73% of the variation in load time. Each keeps a clear positive link with load time even when the other is held fixed.</li></ol>
<p>Marking: 3 + 3 for the partials, 3 for $R$, 1 interpretation.</p>`},
    {q: String.raw`Prove that $1-R_{1.23}^2=(1-r_{12}^2)(1-r_{13.2}^2)$ and deduce that $R_{1.23}\ge|r_{12}|$.`, m: 6, ans: String.raw`<ol>
<li>$1-r_{13.2}^2=1-\dfrac{(r_{13}-r_{12}r_{23})^2}{(1-r_{12}^2)(1-r_{23}^2)}$.</li>
<li>So $(1-r_{12}^2)(1-r_{13.2}^2)=\dfrac{(1-r_{12}^2)(1-r_{23}^2)-(r_{13}-r_{12}r_{23})^2}{1-r_{23}^2}$.</li>
<li>Numerator: $1-r_{12}^2-r_{23}^2+r_{12}^2r_{23}^2-r_{13}^2+2r_{12}r_{13}r_{23}-r_{12}^2r_{23}^2=1-r_{12}^2-r_{13}^2-r_{23}^2+2r_{12}r_{13}r_{23}$.</li>
<li>Also $1-R_{1.23}^2=\dfrac{(1-r_{23}^2)-r_{12}^2-r_{13}^2+2r_{12}r_{13}r_{23}}{1-r_{23}^2}$, the same expression. Proved.</li>
<li>Since $0\le1-r_{13.2}^2\le1$: $1-R_{1.23}^2\le1-r_{12}^2$, so $R_{1.23}^2\ge r_{12}^2$ and $R_{1.23}\ge|r_{12}|$.</li></ol>`},
    {q: String.raw`Given $r_{12}=0.6$, $r_{13}=0.5$, $r_{23}=0.4$, find all three multiple correlation coefficients $R_{1.23}$, $R_{2.13}$, $R_{3.12}$.`, m: 6, ans: String.raw`<ol>
<li>$2r_{12}r_{13}r_{23}=0.24$.</li>
<li>$R_{1.23}^2=\dfrac{0.36+0.25-0.24}{0.84}=0.4405$, $R_{1.23}=0.664$.</li>
<li>$R_{2.13}^2=\dfrac{0.36+0.16-0.24}{0.75}=0.3733$, $R_{2.13}=0.611$.</li>
<li>$R_{3.12}^2=\dfrac{0.25+0.16-0.24}{0.64}=0.2656$, $R_{3.12}=0.515$.</li></ol>`},
    {q: String.raw`Across servers, disk errors ($X_1$) and RAM size ($X_2$) have $r_{12}=0.3$; each is correlated with server age $X_3$: $r_{13}=0.7$, $r_{23}=0.6$. Compute $r_{12.3}$ and explain the result. Does more RAM cause more disk errors?`, m: 5, ans: String.raw`<ol>
<li>$r_{12.3}=\dfrac{0.3-0.42}{\sqrt{0.51\times0.64}}=\dfrac{-0.12}{0.5713}=-0.21$.</li>
<li>The positive simple correlation arises because older servers have both more RAM (upgrades) and more disk errors (wear). Holding age fixed, the link is weak and negative.</li>
<li>So no: the data give no evidence that RAM causes disk errors; the simple correlation is spurious, produced by the common factor age.</li></ol>`}
  ],
  init: function (root) {
    function q(k) { return root.querySelector('[data-x="' + k + '"]'); }
    function f(v) { return isFinite(v) ? v.toFixed(4) : 'undefined'; }
    function run() {
      var a = parseFloat(q('a').value), b = parseFloat(q('b').value), c = parseFloat(q('c').value), o = q('out');
      if (![a, b, c].every(function (v) { return isFinite(v) && v >= -1 && v <= 1; })) { o.textContent = 'Each correlation must be a number between -1 and 1.'; return; }
      var det = 1 - a * a - b * b - c * c + 2 * a * b * c, L = [];
      function p(x, y, z) { return (x - y * z) / Math.sqrt((1 - y * y) * (1 - z * z)); }
      function R2(x, y, z) { return (x * x + y * y - 2 * x * y * z) / (1 - z * z); }
      L.push('determinant 1 - r12^2 - r13^2 - r23^2 + 2 r12 r13 r23 = ' + f(det) + (det < 0 ? ' : <b>inconsistent correlations</b>' : ' : consistent'));
      L.push('r12.3 = ' + f(p(a, b, c)) + ', r13.2 = ' + f(p(b, a, c)) + ', r23.1 = ' + f(p(c, a, b)));
      var R1 = R2(a, b, c), Rb = R2(a, c, b), Rc = R2(b, c, a);
      L.push('R1.23 = ' + f(Math.sqrt(R1)) + ' (R^2 = ' + f(R1) + '), R2.13 = ' + f(Math.sqrt(Rb)) + ', R3.12 = ' + f(Math.sqrt(Rc)));
      o.innerHTML = L.join('<br>');
    }
    q('go').addEventListener('click', run);
    run();
  }
});

COURSE.lessons.push({
  id: 'm4-5',
  mod: 4,
  title: 'Multiple linear regression: model, assumptions, estimation, interpretation',
  min: 50,
  hy: true,
  html: String.raw`
<p class="lead">Real outcomes depend on several inputs: CPU load depends on the number of processes and the memory in use; defect counts depend on code size, churn and test coverage. Multiple linear regression fits one equation using all the predictors together.</p>

<h2>1. The model</h2>
<div class="box def"><p class="t">Definition: the multiple linear regression model</p>
$$y=\beta_0+\beta_1x_1+\beta_2x_2+\cdots+\beta_kx_k+\varepsilon$$
<p>$\beta_0$ = intercept; $\beta_j$ = <b>partial regression coefficient</b>: the expected change in $y$ for a one-unit increase in $x_j$ <b>with all other predictors held fixed</b>; $\varepsilon$ = random error. The fitted equation is $\hat{y}=b_0+b_1x_1+\cdots+b_kx_k$.</p></div>
<p>With two predictors the fitted equation is a <b>plane</b> above the $(x_1,x_2)$ floor; each residual is the vertical gap between a data point and the plane.</p>
<svg class="fig" viewBox="0 0 440 260" role="img" aria-label="Regression plane y-hat = 5 + 2 x1 + 3 x2 drawn in perspective; data points sit slightly above (green) or below (red) the plane, joined to it by residual segments"><text x="10" y="16" font-size="12" class="t-acc">Fitted plane: y-hat = 5 + 2x1 + 3x2</text><line x1="70.0" y1="230.0" x2="305.6" y2="230.0" stroke="currentColor" stroke-width="1.2"/><text x="309.6" y="234.0" font-size="12" class="t-mute">x1</text><line x1="70.0" y1="230.0" x2="187.0" y2="139.0" stroke="currentColor" stroke-width="1.2"/><text x="191.0" y="143.0" font-size="12" class="t-mute">x2</text><line x1="70.0" y1="230.0" x2="70.0" y2="110.0" stroke="currentColor" stroke-width="1.2"/><text x="74.0" y="114.0" font-size="12" class="t-mute">y</text><polygon points="116.0,177.5 306.0,147.5 396.0,32.5 206.0,62.5" class="s-acc f-acc" stroke-width="1.5" fill-opacity="0.6"/><line x1="162.0" y1="137.0" x2="162.0" y2="140.0" class="s-green" stroke-width="2.5"/><circle cx="162.0" cy="137.0" r="4.5" class="d-blue"/><line x1="182.0" y1="160.0" x2="182.0" y2="157.0" class="s-red" stroke-width="2.5"/><circle cx="182.0" cy="160.0" r="4.5" class="d-blue"/><line x1="274.0" y1="85.0" x2="274.0" y2="82.0" class="s-red" stroke-width="2.5"/><circle cx="274.0" cy="85.0" r="4.5" class="d-blue"/><line x1="294.0" y1="96.0" x2="294.0" y2="99.0" class="s-green" stroke-width="2.5"/><circle cx="294.0" cy="96.0" r="4.5" class="d-blue"/><circle cx="368.0" cy="47.0" r="4.5" class="d-blue"/><text x="318" y="196" font-size="11" class="t-green">green: above plane</text><text x="318" y="212" font-size="11" class="t-red">red: below plane</text><text x="318" y="250" font-size="11" class="t-mute">e = 1, -1, -1, 1, 0</text></svg>
<h3>Assumptions (write these in theory answers)</h3>
<ol>
<li><b>Linearity</b>: the mean of $y$ is a linear function of the $x$'s.</li>
<li><b>Independence</b>: errors are independent of each other (no autocorrelation, e.g. in time-ordered traffic data).</li>
<li><b>Homoscedasticity</b>: errors have constant variance $\sigma^2$ for all values of the predictors.</li>
<li><b>Normality</b>: errors are normally distributed with mean 0 (needed for t and F tests).</li>
<li><b>No perfect multicollinearity</b>: no predictor is an exact linear combination of the others.</li>
</ol>
<div class="cards">
<div class="card2 blue"><b>Linearity broken</b>Residuals show a curve; predictions are biased. Add $x^2$ or transform.</div>
<div class="card2 amber"><b>Constant variance broken</b>Coefficients still unbiased, but standard errors and t-tests are wrong.</div>
<div class="card2 red"><b>Independence broken</b>Common in time-ordered data (daily traffic); standard errors are too small.</div>
<div class="card2 purple"><b>Normality broken</b>Small samples: t and F tests unreliable. Large samples: CLT helps.</div>
<div class="card2 teal"><b>Multicollinearity</b>Exact: no unique solution. Near-exact: huge, unstable standard errors.</div>
</div>

<h2>2. Estimation by least squares (two predictors)</h2>
<p>Minimise $\sum(y-b_0-b_1x_1-b_2x_2)^2$. The three normal equations are</p>
$$\begin{aligned}\sum y&amp;=nb_0+b_1\sum x_1+b_2\sum x_2\\ \sum x_1y&amp;=b_0\sum x_1+b_1\sum x_1^2+b_2\sum x_1x_2\\ \sum x_2y&amp;=b_0\sum x_2+b_1\sum x_1x_2+b_2\sum x_2^2\end{aligned}$$
<div class="box formula"><p class="t">Formula: shortcut with deviations from the means</p>
<p>With $S_{11}=\sum(x_1-\bar{x}_1)^2$, $S_{12}=\sum(x_1-\bar{x}_1)(x_2-\bar{x}_2)$, $S_{1y}=\sum(x_1-\bar{x}_1)(y-\bar{y})$ and so on:</p>
$$S_{11}b_1+S_{12}b_2=S_{1y},\qquad S_{12}b_1+S_{22}b_2=S_{2y},\qquad b_0=\bar{y}-b_1\bar{x}_1-b_2\bar{x}_2$$
<p>Solving the pair: $b_1=\dfrac{S_{1y}S_{22}-S_{2y}S_{12}}{S_{11}S_{22}-S_{12}^2}$, $b_2=\dfrac{S_{2y}S_{11}-S_{1y}S_{12}}{S_{11}S_{22}-S_{12}^2}$.</p>
<p>In matrix form, for any $k$: $\mathbf{b}=(X^TX)^{-1}X^Ty$, where $X$ has a first column of 1s and one column per predictor.</p></div>
<div class="box formula"><p class="t">Formula: regression plane from correlations (three variables)</p>
<p>Regression of $X_1$ on $X_2$ and $X_3$:</p>
$$X_1-\bar{X}_1=b_{12.3}(X_2-\bar{X}_2)+b_{13.2}(X_3-\bar{X}_3)$$
$$b_{12.3}=\frac{\sigma_1}{\sigma_2}\cdot\frac{r_{12}-r_{13}r_{23}}{1-r_{23}^2},\qquad b_{13.2}=\frac{\sigma_1}{\sigma_3}\cdot\frac{r_{13}-r_{12}r_{23}}{1-r_{23}^2}$$</div>

<h2>3. Worked examples</h2>
<div class="wex"><p class="lab">Worked example 1 (fitting a plane)</p>
<p class="q">$y$ = CPU load (%), $x_1$ = active processes (tens), $x_2$ = memory in use (GB):<br>$x_1$: 1, 2, 3, 4, 5; $x_2$: 3, 2, 5, 4, 6; $y$: 17, 14, 25, 26, 33.<br>Fit $y=b_0+b_1x_1+b_2x_2$ and predict the load for $x_1=6$, $x_2=7$.</p>
<p class="sol">Solution</p>
<ol><li>Means: $\bar{x}_1=3$, $\bar{x}_2=4$, $\bar{y}=23$.</li>
<li>Deviations: $x_1$: $-2,-1,0,1,2$; $x_2$: $-1,-2,1,0,2$; $y$: $-6,-9,2,3,10$.</li>
<li>$S_{11}=10$, $S_{22}=10$, $S_{12}=2+2+0+0+4=8$, $S_{1y}=12+9+0+3+20=44$, $S_{2y}=6+18+2+0+20=46$.</li>
<li>Solve $10b_1+8b_2=44$ and $8b_1+10b_2=46$: multiply the first by 10 and the second by 8 and subtract: $36b_1=72$, $b_1=2$; then $b_2=(44-20)/8=3$.</li>
<li>$b_0=23-2(3)-3(4)=5$. Fitted plane: $\hat{y}=5+2x_1+3x_2$.</li>
<li>Check with the raw normal equation $\sum y=nb_0+b_1\sum x_1+b_2\sum x_2$: $115=25+30+60$. Correct.</li>
<li>Prediction: $\hat{y}=5+2(6)+3(7)=38\%$.</li></ol>
<p class="ans">Answer: $\hat{y}=5+2x_1+3x_2$; predicted load 38%. Each extra ten processes adds 2 percentage points with memory fixed; each extra GB adds 3 points with processes fixed.</p></div>
<svg class="fig" viewBox="0 0 420 240" role="img" aria-label="Predicted y against x1 at three fixed values of x2: three parallel lines with slope 2, spaced 3 units apart for each extra unit of x2"><text x="50" y="16" font-size="12" class="t-acc">Holding x2 fixed: parallel lines, slope b1 = 2</text><line x1="50" y1="200" x2="400" y2="200" stroke="currentColor"/><line x1="50" y1="200" x2="50" y2="28" stroke="currentColor"/><text x="50.0" y="215" text-anchor="middle" font-size="11" fill="currentColor">0</text><text x="108.3" y="215" text-anchor="middle" font-size="11" fill="currentColor">1</text><text x="166.7" y="215" text-anchor="middle" font-size="11" fill="currentColor">2</text><text x="225.0" y="215" text-anchor="middle" font-size="11" fill="currentColor">3</text><text x="283.3" y="215" text-anchor="middle" font-size="11" fill="currentColor">4</text><text x="341.7" y="215" text-anchor="middle" font-size="11" fill="currentColor">5</text><text x="400.0" y="215" text-anchor="middle" font-size="11" fill="currentColor">6</text><text x="44" y="204.0" text-anchor="end" font-size="11" fill="currentColor">0</text><text x="44" y="161.0" text-anchor="end" font-size="11" fill="currentColor">10</text><text x="44" y="118.0" text-anchor="end" font-size="11" fill="currentColor">20</text><text x="44" y="75.0" text-anchor="end" font-size="11" fill="currentColor">30</text><text x="44" y="32.0" text-anchor="end" font-size="11" fill="currentColor">40</text><line x1="50.0" y1="152.7" x2="400.0" y2="101.1" class="s-blue" stroke-width="2.4"/><text x="56.0" y="146.7" font-size="11" class="t-blue">x2 = 2</text><line x1="50.0" y1="126.9" x2="400.0" y2="75.3" class="s-green" stroke-width="2.4"/><text x="56.0" y="120.9" font-size="11" class="t-green">x2 = 4</text><line x1="50.0" y1="101.1" x2="400.0" y2="49.5" class="s-purple" stroke-width="2.4"/><text x="56.0" y="95.1" font-size="11" class="t-purple">x2 = 6</text><text x="225.0" y="234" text-anchor="middle" font-size="11" class="t-mute">x1</text><text x="200" y="185" font-size="11" class="t-mute">each +1 in x2 lifts the line by 3</text></svg>
<p>The same fit by the matrix route (what software does). Click through:</p>
<div class="steps">
<div class="st"><b>Design matrix.</b> $X$ has rows $(1,x_1,x_2)$: (1, 1, 3), (1, 2, 2), (1, 3, 5), (1, 4, 4), (1, 5, 6); $y=(17,14,25,26,33)^T$.</div>
<div class="st"><b>$X^TX$.</b> $\begin{pmatrix}n&amp;\sum x_1&amp;\sum x_2\\ \sum x_1&amp;\sum x_1^2&amp;\sum x_1x_2\\ \sum x_2&amp;\sum x_1x_2&amp;\sum x_2^2\end{pmatrix}=\begin{pmatrix}5&amp;15&amp;20\\15&amp;55&amp;68\\20&amp;68&amp;90\end{pmatrix}$.</div>
<div class="st"><b>$X^Ty$.</b> $(\sum y,\ \sum x_1y,\ \sum x_2y)^T=(115,\ 389,\ 506)^T$.</div>
<div class="st"><b>Solve $X^TX\,\mathbf{b}=X^Ty$.</b> These are exactly the three normal equations. The solution is $\mathbf{b}=(5,2,3)^T$.</div>
<div class="st"><b>Check.</b> Row 2: $15(5)+55(2)+68(3)=75+110+204=389$. Row 3: $20(5)+68(2)+90(3)=506$. Residuals $y-\hat{y}$: $1,-1,-1,1,0$, sum 0.</div>
</div>

<div class="wex"><p class="lab">Worked example 2 (plane from correlations)</p>
<p class="q">$\bar{X}_1=60$, $\bar{X}_2=20$, $\bar{X}_3=30$; $\sigma_1=10$, $\sigma_2=4$, $\sigma_3=5$; $r_{12}=0.8$, $r_{13}=0.6$, $r_{23}=0.5$. Find the regression equation of $X_1$ on $X_2$, $X_3$ and estimate $X_1$ when $X_2=22$, $X_3=33$.</p>
<p class="sol">Solution</p>
<ol><li>$b_{12.3}=\frac{10}{4}\cdot\frac{0.8-0.6(0.5)}{1-0.25}=2.5\times\frac{0.5}{0.75}=1.6667$.</li>
<li>$b_{13.2}=\frac{10}{5}\cdot\frac{0.6-0.8(0.5)}{0.75}=2\times\frac{0.2}{0.75}=0.5333$.</li>
<li>$X_1-60=1.6667(X_2-20)+0.5333(X_3-30)\Rightarrow X_1=10.667+1.6667X_2+0.5333X_3$.</li>
<li>Estimate: $60+1.6667(2)+0.5333(3)=64.93$.</li></ol>
<p class="ans">Answer: $X_1=10.67+1.667X_2+0.533X_3$; estimate 64.93.</p></div>

<div class="wex"><p class="lab">Worked example 3 (interpreting a fitted model)</p>
<p class="q">A team fits $\widehat{\text{defects}}=1.5+0.9\,x_1+0.4\,x_2-0.06\,x_3$, where $x_1$ = size (KLOC), $x_2$ = number of commits in the release, $x_3$ = test coverage (%). Interpret each coefficient and predict the defects for $x_1=20$, $x_2=15$, $x_3=70$.</p>
<p class="sol">Solution</p>
<ol><li>$b_1=0.9$: each extra KLOC adds about 0.9 expected defects, commits and coverage held fixed.</li>
<li>$b_2=0.4$: each extra commit adds about 0.4 defects, other factors fixed.</li>
<li>$b_3=-0.06$: each extra percentage point of coverage removes about 0.06 defects (10 points removes 0.6).</li>
<li>$b_0=1.5$ is the value at all predictors 0, outside the data range, so it has no practical meaning.</li>
<li>Prediction: $1.5+18+6-4.2=21.3$ defects.</li></ol>
<p class="ans">Answer: about 21 defects. The coefficients are "other things equal" effects, not simple correlations.</p></div>

<div class="wex"><p class="lab">Worked example 4 (a realistic fit with decimal coefficients)</p>
<p class="q">Six releases: test coverage $x_1$ (%): 60, 70, 80, 50, 90, 70; code churn $x_2$ (hundred lines): 2, 4, 3, 5, 1, 3; defects $y$: 14, 15, 10, 22, 4, 13. Fit $y=b_0+b_1x_1+b_2x_2$ and predict defects for 75% coverage and churn 3.</p>
<p class="sol">Solution</p>
<ol><li>Means: $\bar{x}_1=420/6=70$, $\bar{x}_2=18/6=3$, $\bar{y}=78/6=13$.</li>
<li>Deviations: $x_1$: $-10,0,10,-20,20,0$; $x_2$: $-1,1,0,2,-2,0$; $y$: $1,2,-3,9,-9,0$.</li>
<li>$S_{11}=1000$, $S_{22}=10$, $S_{12}=10-40-40=-70$, $S_{1y}=-10-30-180-180=-400$, $S_{2y}=-1+2+18+18=37$.</li>
<li>Equations: $1000b_1-70b_2=-400$ and $-70b_1+10b_2=37$. From the second, $b_2=3.7+7b_1$. Substituting: $1000b_1-259-490b_1=-400$, so $510b_1=-141$, $b_1=-0.2765$; $b_2=3.7-1.9353=1.7647$.</li>
<li>$b_0=13-(-0.2765)(70)-1.7647(3)=13+19.353-5.294=27.06$.</li>
<li>Prediction: $27.06-0.2765(75)+1.7647(3)=27.06-20.74+5.29=11.62$.</li></ol>
<p class="ans">Answer: $\hat{y}=27.06-0.276x_1+1.765x_2$; about 11.6 defects. Each extra percentage point of coverage removes about 0.28 defects (churn fixed); each extra hundred lines of churn adds about 1.76 defects (coverage fixed).</p></div>

<div class="wex"><p class="lab">Worked example 5 (perfect multicollinearity)</p>
<p class="q">An analyst uses $x_1$ = memory in GB and $x_2$ = memory in MB (so $x_2=1024x_1$) as two predictors. What goes wrong?</p>
<p class="sol">Solution</p>
<ol><li>$S_{22}=1024^2S_{11}$ and $S_{12}=1024S_{11}$, so $S_{11}S_{22}-S_{12}^2=1024^2S_{11}^2-1024^2S_{11}^2=0$.</li>
<li>The determinant of the normal equations is 0 ($X^TX$ is singular): infinitely many $(b_1,b_2)$ give the same fit.</li></ol>
<p class="ans">Answer: the coefficients cannot be estimated uniquely. Drop one of the two predictors. Near-exact relations (very high correlation between predictors) cause the milder problem of unstable, high-variance coefficients.</p></div>

<div class="reveal"><button type="button" class="btn">Try it first: interpret a negative coefficient</button><div hidden>
<p>In $\widehat{\text{latency}}=40+0.8(\text{requests})-5(\text{cache GB})$, what does $-5$ mean?</p>
<p>With the request rate held fixed, each extra GB of cache is associated with 5 ms less average latency. It is a partial ("other things equal") effect, valid within the range of the data.</p></div></div>

<div class="tool"><p class="tt">Two-predictor regression calculator <span>paste x1, x2 and y</span></p>
<div class="row"><label>x1 <input data-x="a" size="40" value="1 2 3 4 5"></label></div>
<div class="row"><label>x2 <input data-x="b" size="40" value="3 2 5 4 6"></label></div>
<div class="row"><label>y <input data-x="y" size="40" value="17 14 25 26 33"></label></div>
<div class="row">predict at x1 = <input data-x="p1" size="5" value="6"> x2 = <input data-x="p2" size="5" value="7"> <button class="btn p" data-x="go">Fit plane</button></div>
<div class="out" data-x="out"></div></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Interpreting $b_1$ without "holding the other predictors fixed".</li>
<li>Arithmetic slips when solving the normal equations. Always substitute back into one equation to check.</li>
<li>Using $1-r_{12}^2$ instead of $1-r_{23}^2$ in the denominator of $b_{12.3}$.</li>
<li>Comparing coefficients measured in different units to decide which predictor "matters most".</li>
<li>Predicting far outside the range of the data (extrapolation).</li>
<li>Expecting the multiple-regression coefficient $b_1$ to equal the simple slope of $y$ on $x_1$. They agree only when $x_1$ and $x_2$ are uncorrelated ($S_{12}=0$).</li>
</ul></div>
<div class="box exam"><p class="t">Past papers</p><p>In the supplied papers, Module 4 appears in FAT F1 Nov 2026 as Q7 (rank correlation) and Q8 (regression lines and $r$), 10 marks each; the supplied CAT-2 papers cover Modules 2 and 3 only. Multiple linear regression is in the syllabus but not in these papers, so expect it as a FAT or CAT-2 question in the styles shown below.</p></div>
<div class="box tip"><p class="t">Exam tip</p><p>Use the deviation form: it turns three normal equations into two. Write $S_{11}$, $S_{22}$, $S_{12}$, $S_{1y}$, $S_{2y}$ in a neat table, solve, then back-substitute into the raw first normal equation $\sum y=nb_0+b_1\sum x_1+b_2\sum x_2$ as a check.</p></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Meaning of $b_j$</div><div class="bk">change in $\hat y$ per unit of $x_j$, other predictors held fixed</div></div>
<div class="flip"><div class="fr">Number of normal equations with $k$ predictors</div><div class="bk">$k+1$</div></div>
<div class="flip"><div class="fr">Matrix solution</div><div class="bk">$\mathbf{b}=(X^TX)^{-1}X^Ty$</div></div>
<div class="flip"><div class="fr">Intercept from the slopes</div><div class="bk">$b_0=\bar y-b_1\bar x_1-b_2\bar x_2$</div></div>
<div class="flip"><div class="fr">Five assumptions</div><div class="bk">linearity, independence, constant variance, normal errors, no perfect multicollinearity</div></div>
<div class="flip"><div class="fr">$b_{12.3}$ from correlations</div><div class="bk">$\dfrac{\sigma_1}{\sigma_2}\cdot\dfrac{r_{12}-r_{13}r_{23}}{1-r_{23}^2}$</div></div>
<div class="flip"><div class="fr">Perfect multicollinearity</div><div class="bk">$X^TX$ singular: no unique coefficients</div></div>
</div>
`,
  quiz: [
    {q: 'In $\\hat{y}=4+2x_1-3x_2$, the coefficient $-3$ means', o: ['$y$ falls by 3 when $x_2$ rises by 1, with $x_1$ fixed', '$y$ and $x_2$ have correlation $-3$', '$x_2$ falls by 3 when $y$ rises by 1', 'the model is invalid'], a: 0, w: 'A partial regression coefficient is the change in $y$ per unit change in that predictor, others fixed.'},
    {q: 'Homoscedasticity means the errors have', o: ['mean zero', 'constant variance', 'normal distribution', 'no correlation with time'], a: 1, w: 'Homo-scedastic = same spread at every level of the predictors.'},
    {q: 'With 2 predictors, least squares gives how many normal equations?', o: ['2', '3', '4', '1'], a: 1, w: 'One for each unknown: $b_0$, $b_1$, $b_2$.'},
    {q: String.raw`$\hat{y}=5+2x_1+3x_2$. The prediction at $x_1=4$, $x_2=2$ is`, o: ['19', '17', '15', '21'], a: 0, w: '$5+8+6=19$.'},
    {q: 'Perfect multicollinearity means', o: ['errors are correlated', 'one predictor is an exact linear function of others', 'the response is categorical', '$R^2=0$'], a: 1, w: 'Then $X^TX$ is singular and the coefficients cannot be estimated uniquely. Correlated errors are an independence problem, not collinearity.'},
    {q: 'With $k=4$ predictors, $X^TX$ is a matrix of size', o: ['4 by 4', '5 by 5', '4 by 5', 'n by n'], a: 1, w: 'One row and column for the intercept plus one per predictor: $k+1=5$. $n$ by $n$ would be $XX^T$.'},
    {q: String.raw`$\bar y=52$, $\bar x_1=5.5$, $\bar x_2=6$, $b_1=4$, $b_2=3$. Then $b_0$ is`, o: ['12', '52', '8', '30'], a: 0, w: String.raw`$b_0=52-4(5.5)-3(6)=52-22-18=12$. 52 forgets to subtract; the fitted plane must pass through the point of means.`},
    {q: 'In multiple regression, the sum of residuals (model with intercept) is', o: ['always 0', 'always positive', 'equal to SSE', 'equal to $n$'], a: 0, w: 'The first normal equation forces $\\sum(y-\\hat y)=0$. SSE is the sum of squared residuals.'},
    {q: 'Which assumption is most likely broken by daily web-traffic data in time order?', o: ['linearity', 'independence of errors', 'no multicollinearity', 'normality of x'], a: 1, w: 'Consecutive days are related (autocorrelation), so errors are not independent. Regression makes no assumption that $x$ is normal.'},
    {q: 'A residual funnel that widens with fitted values violates', o: ['homoscedasticity', 'independence', 'linearity of parameters', 'no multicollinearity'], a: 0, w: 'Constant variance (homoscedasticity) means the same spread everywhere; a funnel shows growing spread.'},
    {q: String.raw`$S_{11}=10$, $S_{22}=10$, $S_{12}=8$, $S_{1y}=44$, $S_{2y}=46$. Then $b_1$ is`, o: ['2', '3', '4.4', '4.6'], a: 0, w: String.raw`$b_1=(44\cdot10-46\cdot8)/(100-64)=(440-368)/36=2$. 4.4 is $S_{1y}/S_{11}$, the simple slope, which ignores $x_2$.`},
    {q: 'If $x_1$ and $x_2$ are uncorrelated ($S_{12}=0$), the multiple-regression $b_1$ equals', o: ['0', 'the simple slope of $y$ on $x_1$', '$b_2$', '$r_{12}$'], a: 1, w: 'With $S_{12}=0$ the equations separate: $b_1=S_{1y}/S_{11}$, the simple slope. Otherwise they differ.'},
    {q: 'Comparing $b_1=0.9$ (per KLOC) with $b_3=-0.06$ (per % coverage) shows', o: ['size matters 15 times more', 'nothing about importance, units differ', 'coverage has no effect', 'the model is invalid'], a: 1, w: 'Coefficients carry the units of their predictors; to compare importance use standardised coefficients or t statistics.'}
  ],
  exam: [
    {q: 'CPU load $y$ (%), active processes $x_1$ (tens) and memory in use $x_2$ (GB) were recorded: $x_1$: 2, 3, 5, 6, 8, 9; $x_2$: 4, 6, 5, 8, 7, 10; $y$: 30, 39, 47, 58, 61, 77. Fit a multiple linear regression of $y$ on $x_1$ and $x_2$ using the normal equations, interpret the coefficients, and estimate $y$ for $x_1=7$, $x_2=9$.', m: 10, ans: String.raw`<ol>
<li>Sums: $n=6$, $\sum x_1=33$, $\sum x_2=40$, $\sum y=312$, $\sum x_1^2=219$, $\sum x_2^2=290$, $\sum x_1x_2=245$, $\sum x_1y=1941$, $\sum x_2y=2250$.</li>
<li>Normal equations: $312=6b_0+33b_1+40b_2$; $1941=33b_0+219b_1+245b_2$; $2250=40b_0+245b_1+290b_2$.</li>
<li>Deviation form: $S_{11}=219-33^2/6=37.5$; $S_{22}=290-40^2/6=23.333$; $S_{12}=245-33(40)/6=25$; $S_{1y}=1941-33(312)/6=225$; $S_{2y}=2250-40(312)/6=170$.</li>
<li>$37.5b_1+25b_2=225$ and $25b_1+23.333b_2=170$. Multiply the first by $2/3$: $25b_1+16.667b_2=150$. Subtract: $6.667b_2=20$, $b_2=3$; then $b_1=(225-75)/37.5=4$.</li>
<li>$b_0=\bar{y}-b_1\bar{x}_1-b_2\bar{x}_2=52-4(5.5)-3(6.667)=10$. So $\hat{y}=10+4x_1+3x_2$.</li>
<li>Check in equation 2: $33(10)+219(4)+245(3)=330+876+735=1941$. Correct.</li>
<li>Interpretation: 10 more processes raise load by 4 points (memory fixed); 1 GB more memory raises it by 3 points (processes fixed).</li>
<li>Estimate: $10+28+27=65\%$.</li></ol>`},
    {q: String.raw`Given $\bar{X}_1=50$, $\bar{X}_2=20$, $\bar{X}_3=30$, $\sigma_1=8$, $\sigma_2=4$, $\sigma_3=5$, $r_{12}=0.7$, $r_{13}=0.61$, $r_{23}=0.4$. Obtain the regression equation of $X_1$ on $X_2$ and $X_3$ and estimate $X_1$ when $X_2=25$ and $X_3=28$.`, m: 8, ans: String.raw`<ol>
<li>$1-r_{23}^2=0.84$.</li>
<li>$b_{12.3}=\frac{8}{4}\cdot\frac{0.7-0.61(0.4)}{0.84}=2\times\frac{0.456}{0.84}=1.0857$.</li>
<li>$b_{13.2}=\frac{8}{5}\cdot\frac{0.61-0.7(0.4)}{0.84}=1.6\times\frac{0.33}{0.84}=0.6286$.</li>
<li>$X_1-50=1.0857(X_2-20)+0.6286(X_3-30)\Rightarrow X_1=9.43+1.0857X_2+0.6286X_3$.</li>
<li>Estimate: $50+1.0857(5)+0.6286(-2)=50+5.429-1.257=54.17$.</li></ol>`},
    {q: 'State the multiple linear regression model and its assumptions. Explain the meaning of the partial regression coefficients and how they are estimated.', m: 6, ans: String.raw`<ul>
<li>Model: $y=\beta_0+\beta_1x_1+\cdots+\beta_kx_k+\varepsilon$.</li>
<li>Assumptions: linear mean function; independent errors; constant error variance (homoscedasticity); normally distributed errors with mean 0; no exact linear relation among predictors; predictors measured without error.</li>
<li>$\beta_j$ is the expected change in $y$ for a unit increase in $x_j$ when the other predictors are held constant.</li>
<li>Estimated by least squares: minimise $\sum(y-\hat{y})^2$, giving $k+1$ normal equations, or $\mathbf{b}=(X^TX)^{-1}X^Ty$. For two predictors, solve $S_{11}b_1+S_{12}b_2=S_{1y}$, $S_{12}b_1+S_{22}b_2=S_{2y}$, then $b_0=\bar{y}-b_1\bar{x}_1-b_2\bar{x}_2$.</li></ul>`},
    {q: String.raw`Test coverage $x_1$ (%): 60, 70, 80, 50, 90, 70; code churn $x_2$ (hundred lines): 2, 4, 3, 5, 1, 3; defects $y$: 14, 15, 10, 22, 4, 13. Fit the regression of $y$ on $x_1$ and $x_2$, interpret the coefficients and predict the defects at 75% coverage and churn 3. (FAT-style)`, m: 10, ans: String.raw`<ol>
<li>$\bar{x}_1=70$, $\bar{x}_2=3$, $\bar{y}=13$.</li>
<li>$S_{11}=1000$, $S_{22}=10$, $S_{12}=-70$, $S_{1y}=-400$, $S_{2y}=37$.</li>
<li>$1000b_1-70b_2=-400$, $-70b_1+10b_2=37$. Determinant $1000(10)-70^2=5100$.</li>
<li>$b_1=\dfrac{-400(10)-37(-70)}{5100}=\dfrac{-4000+2590}{5100}=-0.2765$; $b_2=\dfrac{37(1000)-(-400)(-70)}{5100}=\dfrac{37000-28000}{5100}=1.7647$.</li>
<li>$b_0=13+0.2765(70)-1.7647(3)=27.06$. Plane: $\hat{y}=27.06-0.2765x_1+1.7647x_2$.</li>
<li>Interpretation: +1% coverage, churn fixed: about 0.28 fewer defects. +100 lines churn, coverage fixed: about 1.76 more defects.</li>
<li>Prediction at (75, 3): $27.06-20.74+5.29=11.62$ defects.</li></ol>
<p>Marking: 2 means, 3 sums, 3 solving, 1 interpretation, 1 prediction.</p>`},
    {q: String.raw`Software output for a regression of response time on request rate ($x_1$) and cache size ($x_2$), $n=20$: intercept 12.4 (SE 3.1); $b_1=0.85$ (SE 0.20); $b_2=-0.30$ (SE 0.25). Test each slope at 5% ($t_{0.025,17}=2.110$) and interpret.`, m: 6, ans: String.raw`<ol>
<li>df $=n-k-1=20-2-1=17$.</li>
<li>$x_1$: $t=0.85/0.20=4.25$; $|t|&gt;2.110$: significant. Each extra unit of request rate adds about 0.85 to response time, cache fixed.</li>
<li>$x_2$: $t=-0.30/0.25=-1.20$; $|t|&lt;2.110$: not significant. The data do not show a clear cache effect once request rate is allowed for.</li>
<li>Intercept: $t=4.0$, but it is the response time at zero load and zero cache, outside the data, so not of practical interest.</li></ol>`},
    {q: String.raw`Given $\bar{X}_1=70$, $\bar{X}_2=20$, $\bar{X}_3=15$, $\sigma_1=10$, $\sigma_2=5$, $\sigma_3=4$, $r_{12}=0.77$, $r_{13}=0.72$, $r_{23}=0.52$. Find the regression equation of $X_1$ on $X_2$ and $X_3$ and estimate $X_1$ when $X_2=24$, $X_3=18$.`, m: 8, ans: String.raw`<ol>
<li>$1-r_{23}^2=1-0.2704=0.7296$.</li>
<li>$b_{12.3}=\dfrac{10}{5}\cdot\dfrac{0.77-0.72(0.52)}{0.7296}=2\times\dfrac{0.3956}{0.7296}=1.0844$.</li>
<li>$b_{13.2}=\dfrac{10}{4}\cdot\dfrac{0.72-0.77(0.52)}{0.7296}=2.5\times\dfrac{0.3196}{0.7296}=1.0951$.</li>
<li>$X_1-70=1.0844(X_2-20)+1.0951(X_3-15)\Rightarrow X_1=31.88+1.0844X_2+1.0951X_3$.</li>
<li>Estimate: $70+1.0844(4)+1.0951(3)=70+4.338+3.285=77.62$.</li></ol>`},
    {q: 'Explain multicollinearity: its cause, its effect on the least-squares estimates, how it is detected and how it is remedied. Why can the model not be fitted at all if $x_2=2x_1$ exactly?', m: 6, ans: String.raw`<ul>
<li>Cause: two or more predictors carry nearly the same information (memory in GB and in MB; lines of code and number of functions).</li>
<li>Effect: $X^TX$ is nearly singular; coefficient standard errors become large, signs can flip and individual t-tests become unreliable, even though the overall fit ($R^2$, predictions) may be fine.</li>
<li>Detection: high correlations between predictors; variance inflation factor $\text{VIF}_j=1/(1-R_j^2)$ above about 10.</li>
<li>Remedies: drop or combine predictors, collect more varied data, or use ridge regression (beyond the syllabus).</li>
<li>Exact case $x_2=2x_1$: $S_{22}=4S_{11}$, $S_{12}=2S_{11}$, so $S_{11}S_{22}-S_{12}^2=0$; the normal equations have no unique solution.</li></ul>`}
  ],
  init: function (root) {
    function q(k) { return root.querySelector('[data-x="' + k + '"]'); }
    function nums(s) { return s.split(/[\s,;]+/).filter(function (t) { return t !== ''; }).map(Number); }
    function f(v, k) { return Number(v).toFixed(k === undefined ? 4 : k); }
    function run() {
      var a = nums(q('a').value), b = nums(q('b').value), y = nums(q('y').value), o = q('out'), n = y.length, i;
      if (a.some(isNaN) || b.some(isNaN) || y.some(isNaN) || a.length !== n || b.length !== n || n < 4) { o.textContent = 'Enter three lists of numbers of the same length (at least 4 values).'; return; }
      var m1 = 0, m2 = 0, my = 0;
      for (i = 0; i < n; i++) { m1 += a[i] / n; m2 += b[i] / n; my += y[i] / n; }
      var s11 = 0, s22 = 0, s12 = 0, s1y = 0, s2y = 0, syy = 0;
      for (i = 0; i < n; i++) { var u = a[i] - m1, v = b[i] - m2, w = y[i] - my; s11 += u * u; s22 += v * v; s12 += u * v; s1y += u * w; s2y += v * w; syy += w * w; }
      var D = s11 * s22 - s12 * s12;
      if (Math.abs(D) < 1e-9 * (s11 * s22 + 1)) { o.textContent = 'x1 and x2 are perfectly collinear (or constant): no unique plane.'; return; }
      var b1 = (s1y * s22 - s2y * s12) / D, b2 = (s2y * s11 - s1y * s12) / D, b0 = my - b1 * m1 - b2 * m2, sse = 0, res = [];
      for (i = 0; i < n; i++) { var e = y[i] - (b0 + b1 * a[i] + b2 * b[i]); sse += e * e; res.push(f(e, 3)); }
      var R2 = syy > 0 ? 1 - sse / syy : NaN, adj = 1 - (1 - R2) * (n - 1) / (n - 3);
      var L = ['means: ' + f(m1) + ', ' + f(m2) + ', ' + f(my), 'S11 = ' + f(s11) + ', S22 = ' + f(s22) + ', S12 = ' + f(s12) + ', S1y = ' + f(s1y) + ', S2y = ' + f(s2y),
        '<b>y-hat = ' + f(b0) + (b1 < 0 ? ' - ' : ' + ') + f(Math.abs(b1)) + ' x1' + (b2 < 0 ? ' - ' : ' + ') + f(Math.abs(b2)) + ' x2</b>',
        'residuals: ' + res.join(', '), 'SSE = ' + f(sse) + ', R^2 = ' + f(R2) + ', adjusted R^2 = ' + f(adj)];
      var p1 = parseFloat(q('p1').value), p2 = parseFloat(q('p2').value);
      if (isFinite(p1) && isFinite(p2)) L.push('prediction at (' + p1 + ', ' + p2 + '): ' + f(b0 + b1 * p1 + b2 * p2, 3));
      o.innerHTML = L.join('<br>');
    }
    q('go').addEventListener('click', run);
    run();
  }
});

COURSE.lessons.push({
  id: 'm4-6',
  mod: 4,
  title: 'Model diagnostics and validation',
  min: 50,
  hy: true,
  html: String.raw`
<p class="lead">Fitting a line is easy; trusting it is the hard part. Diagnostics check whether the assumptions hold and how much the model explains; validation checks whether it predicts new data, such as next week's web traffic.</p>

<h2>1. Residuals and the sums of squares</h2>
<div class="box def"><p class="t">Definitions</p><p><b>Residual</b> $e_i=y_i-\hat{y}_i$, the part of $y_i$ the model does not explain. Least squares makes $\sum e_i=0$. <b>Diagnostics</b> = checking the model's assumptions and fit using residuals; <b>validation</b> = checking how well it predicts data it was not fitted on.</p></div>
<svg class="fig" viewBox="0 0 420 250" role="img" aria-label="For one data point, the total deviation from the mean (y minus y-bar) splits into the explained part (fitted value minus y-bar) and the residual (y minus fitted value)"><text x="10" y="16" font-size="12" class="t-acc">Total = explained + residual, for every point</text><line x1="40" y1="220" x2="400" y2="220" stroke="currentColor"/><line x1="40" y1="220" x2="40" y2="30" stroke="currentColor"/><line x1="40" y1="160" x2="400" y2="160" class="s-gray" stroke-width="1.5" stroke-dasharray="5 4"/><text x="396" y="176" text-anchor="end" font-size="11" class="t-mute">mean line y = y-bar</text><line x1="50" y1="205" x2="390" y2="45" class="s-acc" stroke-width="2.2"/><text x="300" y="72" font-size="11" class="t-acc">fitted line</text><line x1="226" y1="160" x2="226" y2="60.0" class="s-blue" stroke-width="4"/><line x1="240" y1="160" x2="240" y2="115.6" class="s-purple" stroke-width="4"/><line x1="240" y1="115.6" x2="240" y2="60" class="s-red" stroke-width="4"/><circle cx="240" cy="60" r="5" class="d-blue"/><circle cx="240" cy="115.6" r="4" class="d-acc"/><text x="220" y="115" text-anchor="end" font-size="11" class="t-blue">y - y-bar (total)</text><text x="248" y="145" font-size="11" class="t-purple">y-hat - y-bar (explained)</text><text x="220" y="75" text-anchor="end" font-size="11" class="t-red">y - y-hat (residual)</text><text x="60" y="242" font-size="11" class="t-mute">Square and add over all points: SST = SSR + SSE</text></svg>
<div class="box formula"><p class="t">Formulas</p>
$$\text{SST}=\sum(y-\bar{y})^2,\quad \text{SSE}=\sum(y-\hat{y})^2,\quad \text{SSR}=\sum(\hat{y}-\bar{y})^2,\quad \text{SST}=\text{SSR}+\text{SSE}$$
$$R^2=\frac{\text{SSR}}{\text{SST}}=1-\frac{\text{SSE}}{\text{SST}},\qquad R^2_{\text{adj}}=1-(1-R^2)\frac{n-1}{n-k-1}$$
<p>Simple regression: $R^2=r^2$ and $\text{SSE}=S_{yy}-b_{yx}S_{xy}$.</p>
<p>Standard error of estimate: $s_e=\sqrt{\dfrac{\text{SSE}}{n-k-1}}$ ($k$ = number of predictors).</p>
<p><b>Is the slope significant?</b> $H_0:\beta_1=0$: $t=\dfrac{b}{s_e/\sqrt{S_{xx}}}$, df $n-2$. Equivalent test on $r$: $t=\dfrac{r\sqrt{n-2}}{\sqrt{1-r^2}}$.</p>
<p><b>Overall F-test</b> ($H_0$: all $\beta_j=0$): $F=\dfrac{\text{SSR}/k}{\text{SSE}/(n-k-1)}=\dfrac{R^2/k}{(1-R^2)/(n-k-1)}$, df $(k,\ n-k-1)$. Reject if $F&gt;F_{0.05}$.</p></div>
<p>$R^2$ never decreases when a predictor is added, even a useless one; adjusted $R^2$ penalises extra predictors, so use it to compare models with different $k$.</p>
<h3>The regression ANOVA table</h3>
<div class="tw"><table>
<tr><th class="l">Source</th><th>SS</th><th>df</th><th>MS</th><th>F</th></tr>
<tr><td class="l b">Regression</td><td>SSR</td><td>$k$</td><td>MSR = SSR/$k$</td><td rowspan="2">MSR/MSE</td></tr>
<tr><td class="l r">Residual (error)</td><td>SSE</td><td>$n-k-1$</td><td>MSE = SSE/$(n-k-1)$</td></tr>
<tr class="hl"><td class="l">Total</td><td>SST</td><td>$n-1$</td><td></td><td></td></tr>
</table></div>
<p>$s_e=\sqrt{\text{MSE}}$. In simple regression ($k=1$), $F=t^2$ for the slope test.</p>

<h2>2. Checking the assumptions with residual plots</h2>
<svg viewBox="0 0 360 130" class="fig" role="img" aria-label="Three residual plots: random band around zero (good), funnel widening to the right (non-constant variance), and a U-shaped curve (non-linearity).">
<rect x="10" y="15" width="100" height="90" rx="4" class="s-green f-green"/>
<rect x="130" y="15" width="100" height="90" rx="4" class="s-amber f-amber"/>
<rect x="250" y="15" width="100" height="90" rx="4" class="s-red f-red"/>
<line x1="10" y1="60" x2="110" y2="60" stroke="currentColor" stroke-dasharray="4 3"/>
<line x1="130" y1="60" x2="230" y2="60" stroke="currentColor" stroke-dasharray="4 3"/>
<line x1="250" y1="60" x2="350" y2="60" stroke="currentColor" stroke-dasharray="4 3"/>
<g class="d-blue">
<circle cx="20" cy="52" r="2.5"/><circle cx="30" cy="68" r="2.5"/><circle cx="40" cy="57" r="2.5"/><circle cx="50" cy="66" r="2.5"/><circle cx="60" cy="50" r="2.5"/><circle cx="70" cy="63" r="2.5"/><circle cx="80" cy="55" r="2.5"/><circle cx="90" cy="69" r="2.5"/><circle cx="100" cy="54" r="2.5"/>
<circle cx="140" cy="58" r="2.5"/><circle cx="150" cy="63" r="2.5"/><circle cx="160" cy="54" r="2.5"/><circle cx="170" cy="68" r="2.5"/><circle cx="180" cy="47" r="2.5"/><circle cx="190" cy="76" r="2.5"/><circle cx="200" cy="38" r="2.5"/><circle cx="210" cy="86" r="2.5"/><circle cx="220" cy="30" r="2.5"/>
<circle cx="260" cy="30" r="2.5"/><circle cx="270" cy="45" r="2.5"/><circle cx="280" cy="60" r="2.5"/><circle cx="290" cy="72" r="2.5"/><circle cx="300" cy="78" r="2.5"/><circle cx="310" cy="73" r="2.5"/><circle cx="320" cy="62" r="2.5"/><circle cx="330" cy="46" r="2.5"/><circle cx="340" cy="28" r="2.5"/></g>
<text x="60" y="122" text-anchor="middle" class="t-green" font-size="11">random: good</text>
<text x="180" y="122" text-anchor="middle" class="t-amber" font-size="11">funnel: unequal var</text>
<text x="300" y="122" text-anchor="middle" class="t-red" font-size="11">curve: non-linear</text>
</svg>
<div class="tw"><table>
<tr><th class="l">Assumption</th><th class="l">How to check</th><th class="l">If violated</th></tr>
<tr><td class="l" colspan="3"><b>Durbin-Watson</b>: $d=\dfrac{\sum_{t=2}^n(e_t-e_{t-1})^2}{\sum e_t^2}$, range 0 to 4. Near 2: no autocorrelation; near 0: positive autocorrelation (runs of same sign); near 4: negative (alternating signs).</td></tr>
<tr><td class="l">Linearity</td><td class="l">residuals vs fitted show no curve</td><td class="l">add $x^2$ or transform ($\log x$)</td></tr>
<tr><td class="l">Constant variance</td><td class="l">no funnel shape in residual plot</td><td class="l">transform $y$ (log), weighted least squares</td></tr>
<tr><td class="l">Independence</td><td class="l">residuals vs time order show no runs; Durbin-Watson statistic near 2</td><td class="l">time-series models</td></tr>
<tr><td class="l">Normality</td><td class="l">histogram or normal Q-Q plot of residuals is straight</td><td class="l">transform, larger sample</td></tr>
<tr><td class="l">No multicollinearity</td><td class="l">$\text{VIF}_j=\dfrac{1}{1-R_j^2}$; above 10 is serious</td><td class="l">drop or combine predictors</td></tr>
<tr><td class="l">Outliers / influence</td><td class="l">standardised residual $|e/s_e|&gt;2$ or 3; high leverage points</td><td class="l">check the data, refit without, report both</td></tr>
</table></div>

<svg class="fig" viewBox="0 0 420 220" role="img" aria-label="Six residuals of the CPU-load regression plotted against fitted values, scattered on both sides of zero with no curve or funnel"><text x="50" y="16" font-size="12" class="t-acc">Residuals vs fitted (CPU-load line): no pattern</text><line x1="50" y1="178.0" x2="404" y2="178.0" stroke="currentColor"/><line x1="50" y1="178.0" x2="50" y2="28.0" stroke="currentColor"/><line x1="50.0" y1="178" x2="50.0" y2="182" stroke="currentColor"/><text x="50.0" y="194" text-anchor="middle" font-size="11" fill="currentColor">20</text><line x1="138.5" y1="178" x2="138.5" y2="182" stroke="currentColor"/><text x="138.5" y="194" text-anchor="middle" font-size="11" fill="currentColor">40</text><line x1="227.0" y1="178" x2="227.0" y2="182" stroke="currentColor"/><text x="227.0" y="194" text-anchor="middle" font-size="11" fill="currentColor">60</text><line x1="315.5" y1="178" x2="315.5" y2="182" stroke="currentColor"/><text x="315.5" y="194" text-anchor="middle" font-size="11" fill="currentColor">80</text><line x1="404.0" y1="178" x2="404.0" y2="182" stroke="currentColor"/><text x="404.0" y="194" text-anchor="middle" font-size="11" fill="currentColor">100</text><line x1="46" y1="178.0" x2="50" y2="178.0" stroke="currentColor"/><text x="44" y="182.0" text-anchor="end" font-size="11" fill="currentColor">-4</text><line x1="46" y1="135.1" x2="50" y2="135.1" stroke="currentColor"/><text x="44" y="139.1" text-anchor="end" font-size="11" fill="currentColor">-2</text><line x1="46" y1="92.3" x2="50" y2="92.3" stroke="currentColor"/><text x="44" y="96.3" text-anchor="end" font-size="11" fill="currentColor">0</text><line x1="46" y1="49.4" x2="50" y2="49.4" stroke="currentColor"/><text x="44" y="53.4" text-anchor="end" font-size="11" fill="currentColor">2</text><text x="227.0" y="214" text-anchor="middle" font-size="11" class="t-mute">fitted value y-hat</text><text x="12" y="103.0" text-anchor="middle" font-size="11" class="t-mute" transform="rotate(-90 12 103.0)">residual e</text><line x1="122.7" y1="58.6" x2="122.7" y2="92.3" class="s-green" stroke-width="2"/><line x1="173.3" y1="153.5" x2="173.3" y2="92.3" class="s-red" stroke-width="2"/><line x1="223.8" y1="55.6" x2="223.8" y2="92.3" class="s-green" stroke-width="2"/><line x1="274.4" y1="107.6" x2="274.4" y2="92.3" class="s-red" stroke-width="2"/><line x1="325.0" y1="95.3" x2="325.0" y2="92.3" class="s-red" stroke-width="2"/><line x1="375.6" y1="83.1" x2="375.6" y2="92.3" class="s-green" stroke-width="2"/><line x1="50.0" y1="92.3" x2="404.0" y2="92.3" class="s-acc" stroke-width="2.2"/><circle cx="122.7" cy="58.6" r="4" class="d-blue"/><circle cx="173.3" cy="153.5" r="4" class="d-blue"/><circle cx="223.8" cy="55.6" r="4" class="d-blue"/><circle cx="274.4" cy="107.6" r="4" class="d-blue"/><circle cx="325.0" cy="95.3" r="4" class="d-blue"/><circle cx="375.6" cy="83.1" r="4" class="d-blue"/></svg>
<h2>3. Validation</h2>
<ul>
<li><b>Hold-out</b>: fit on a training set (say 70 to 80% of data), predict the rest.</li>
<li><b>k-fold cross-validation</b>: split into $k$ parts; each part is the test set once; average the errors.</li>
<li>Error measures on test data: $\text{MAE}=\frac1m\sum|y-\hat{y}|$, $\text{RMSE}=\sqrt{\frac1m\sum(y-\hat{y})^2}$.</li>
<li>Test error much larger than training error signals <b>overfitting</b> (too many predictors for the data).</li>
</ul>
<svg class="fig" viewBox="0 0 420 190" role="img" aria-label="Five-fold cross-validation: in each of five rounds a different fifth of the data (amber) is the test set and the other four fifths (blue) train the model"><text x="10" y="16" font-size="12" class="t-acc">5-fold cross-validation</text><text x="10" y="43" font-size="11" class="t-mute">round 1</text><rect x="70" y="28" width="56" height="22" rx="4" class="s-amber f-amber"/><text x="98" y="43" text-anchor="middle" font-size="11" fill="currentColor">test</text><rect x="130" y="28" width="56" height="22" rx="4" class="s-blue f-blue"/><text x="158" y="43" text-anchor="middle" font-size="11" fill="currentColor">train</text><rect x="190" y="28" width="56" height="22" rx="4" class="s-blue f-blue"/><text x="218" y="43" text-anchor="middle" font-size="11" fill="currentColor">train</text><rect x="250" y="28" width="56" height="22" rx="4" class="s-blue f-blue"/><text x="278" y="43" text-anchor="middle" font-size="11" fill="currentColor">train</text><rect x="310" y="28" width="56" height="22" rx="4" class="s-blue f-blue"/><text x="338" y="43" text-anchor="middle" font-size="11" fill="currentColor">train</text><text x="372" y="43" font-size="11" class="t-amber">e1</text><text x="10" y="73" font-size="11" class="t-mute">round 2</text><rect x="70" y="58" width="56" height="22" rx="4" class="s-blue f-blue"/><text x="98" y="73" text-anchor="middle" font-size="11" fill="currentColor">train</text><rect x="130" y="58" width="56" height="22" rx="4" class="s-amber f-amber"/><text x="158" y="73" text-anchor="middle" font-size="11" fill="currentColor">test</text><rect x="190" y="58" width="56" height="22" rx="4" class="s-blue f-blue"/><text x="218" y="73" text-anchor="middle" font-size="11" fill="currentColor">train</text><rect x="250" y="58" width="56" height="22" rx="4" class="s-blue f-blue"/><text x="278" y="73" text-anchor="middle" font-size="11" fill="currentColor">train</text><rect x="310" y="58" width="56" height="22" rx="4" class="s-blue f-blue"/><text x="338" y="73" text-anchor="middle" font-size="11" fill="currentColor">train</text><text x="372" y="73" font-size="11" class="t-amber">e2</text><text x="10" y="103" font-size="11" class="t-mute">round 3</text><rect x="70" y="88" width="56" height="22" rx="4" class="s-blue f-blue"/><text x="98" y="103" text-anchor="middle" font-size="11" fill="currentColor">train</text><rect x="130" y="88" width="56" height="22" rx="4" class="s-blue f-blue"/><text x="158" y="103" text-anchor="middle" font-size="11" fill="currentColor">train</text><rect x="190" y="88" width="56" height="22" rx="4" class="s-amber f-amber"/><text x="218" y="103" text-anchor="middle" font-size="11" fill="currentColor">test</text><rect x="250" y="88" width="56" height="22" rx="4" class="s-blue f-blue"/><text x="278" y="103" text-anchor="middle" font-size="11" fill="currentColor">train</text><rect x="310" y="88" width="56" height="22" rx="4" class="s-blue f-blue"/><text x="338" y="103" text-anchor="middle" font-size="11" fill="currentColor">train</text><text x="372" y="103" font-size="11" class="t-amber">e3</text><text x="10" y="133" font-size="11" class="t-mute">round 4</text><rect x="70" y="118" width="56" height="22" rx="4" class="s-blue f-blue"/><text x="98" y="133" text-anchor="middle" font-size="11" fill="currentColor">train</text><rect x="130" y="118" width="56" height="22" rx="4" class="s-blue f-blue"/><text x="158" y="133" text-anchor="middle" font-size="11" fill="currentColor">train</text><rect x="190" y="118" width="56" height="22" rx="4" class="s-blue f-blue"/><text x="218" y="133" text-anchor="middle" font-size="11" fill="currentColor">train</text><rect x="250" y="118" width="56" height="22" rx="4" class="s-amber f-amber"/><text x="278" y="133" text-anchor="middle" font-size="11" fill="currentColor">test</text><rect x="310" y="118" width="56" height="22" rx="4" class="s-blue f-blue"/><text x="338" y="133" text-anchor="middle" font-size="11" fill="currentColor">train</text><text x="372" y="133" font-size="11" class="t-amber">e4</text><text x="10" y="163" font-size="11" class="t-mute">round 5</text><rect x="70" y="148" width="56" height="22" rx="4" class="s-blue f-blue"/><text x="98" y="163" text-anchor="middle" font-size="11" fill="currentColor">train</text><rect x="130" y="148" width="56" height="22" rx="4" class="s-blue f-blue"/><text x="158" y="163" text-anchor="middle" font-size="11" fill="currentColor">train</text><rect x="190" y="148" width="56" height="22" rx="4" class="s-blue f-blue"/><text x="218" y="163" text-anchor="middle" font-size="11" fill="currentColor">train</text><rect x="250" y="148" width="56" height="22" rx="4" class="s-blue f-blue"/><text x="278" y="163" text-anchor="middle" font-size="11" fill="currentColor">train</text><rect x="310" y="148" width="56" height="22" rx="4" class="s-amber f-amber"/><text x="338" y="163" text-anchor="middle" font-size="11" fill="currentColor">test</text><text x="372" y="163" font-size="11" class="t-amber">e5</text><text x="70" y="186" font-size="11" class="t-mute">CV error = mean of e1 to e5; each point tested once</text></svg>
<div class="cards">
<div class="card2 blue"><b>$R^2$</b>share of variation explained, on the fitting data. Never falls when predictors are added.</div>
<div class="card2 green"><b>Adjusted $R^2$</b>penalises extra predictors; use to compare models of different size.</div>
<div class="card2 amber"><b>$s_e$</b>typical size of a residual, in the units of $y$.</div>
<div class="card2 purple"><b>Test MAE / RMSE</b>honest measure of prediction error on new data. RMSE $\ge$ MAE always.</div>
</div>

<h2>4. Worked examples</h2>
<p>Click through the regression ANOVA for the CPU-load line ($n=6$, $S_{yy}=2300$, $S_{xy}=2000$, $b=8/7$) before reading worked example 1.</p>
<div class="steps">
<div class="st"><b>SST.</b> $\text{SST}=S_{yy}=2300$, df $n-1=5$.</div>
<div class="st"><b>SSR.</b> $\text{SSR}=bS_{xy}=\frac87(2000)=2285.71$, df $k=1$.</div>
<div class="st"><b>SSE.</b> $\text{SSE}=2300-2285.71=14.29$, df $n-k-1=4$; $\text{MSE}=3.571$, $s_e=1.890$.</div>
<div class="st"><b>F.</b> $F=\dfrac{2285.71/1}{14.29/4}=640.0$. Table $F_{0.05}(1,4)=7.71$: reject $H_0:\beta_1=0$.</div>
<div class="st"><b>Link.</b> $\sqrt{640}=25.30$, the slope's $t$ statistic in worked example 1. $R^2=2285.71/2300=0.9938$.</div>
</div>
<div class="wex"><p class="lab">Worked example 1 (full diagnostics for the CPU-load line)</p>
<p class="q">For the data of lesson m4-3 ($x$: 10 to 60, $y$: 38, 45, 61, 70, 82, 94) the fitted line is $\hat{y}=25+\frac{8}{7}x$. Find the residuals, SSE, $R^2$, $s_e$, and test the slope at 5%.</p>
<p class="sol">Solution</p>
<ol><li>Fitted values: 36.43, 47.86, 59.29, 70.71, 82.14, 93.57.</li>
<li>Residuals: $1.57,\ -2.86,\ 1.71,\ -0.71,\ -0.14,\ 0.43$ (sum 0). No pattern in sign.</li>
<li>$\text{SSE}=S_{yy}-bS_{xy}=2300-\frac87(2000)=14.29$; $\text{SST}=2300$; $R^2=1-\frac{14.29}{2300}=0.9938$ ($=r^2=0.9969^2$).</li>
<li>$s_e=\sqrt{14.29/4}=1.890$; $SE(b)=\frac{1.890}{\sqrt{1750}}=0.04518$.</li>
<li>$t=\frac{1.1429}{0.04518}=25.30$, df 4, $t_{0.025,4}=2.776$: reject $H_0:\beta_1=0$.</li></ol>
<p class="ans">Answer: the model explains 99.4% of the variation in CPU load, and the slope is highly significant.</p></div>

<div class="wex"><p class="lab">Worked example 2 (is a correlation significant?)</p>
<p class="q">(a) $r=0.6$ from $n=18$ pairs. (b) $r=0.45$ from $n=12$ pairs. Test $H_0:\rho=0$ at 5%.</p>
<p class="sol">Solution</p>
<ol><li>(a) $t=\frac{0.6\sqrt{16}}{\sqrt{1-0.36}}=\frac{2.4}{0.8}=3.0$; $t_{0.025,16}=2.120$: significant.</li>
<li>(b) $t=\frac{0.45\sqrt{10}}{\sqrt{1-0.2025}}=\frac{1.4230}{0.8930}=1.593$; $t_{0.025,10}=2.228$: not significant.</li></ol>
<p class="ans">Answer: a moderate $r$ from a small sample may not be significant.</p></div>

<div class="wex"><p class="lab">Worked example 3 (adjusted $R^2$ for model choice)</p>
<p class="q">With $n=25$, model A (2 predictors) has $R^2=0.82$; model B (5 predictors) has $R^2=0.84$. Which is better?</p>
<p class="sol">Solution</p>
<ol><li>A: $R^2_{\text{adj}}=1-0.18\times\frac{24}{22}=0.8036$.</li>
<li>B: $R^2_{\text{adj}}=1-0.16\times\frac{24}{19}=0.7979$.</li></ol>
<p class="ans">Answer: model A. The three extra predictors do not earn their keep.</p></div>

<div class="wex"><p class="lab">Worked example 4 (hold-out validation)</p>
<p class="q">A traffic model predicts 118, 139, 146, 163 (thousand visits) for four test days whose actual values were 120, 135, 150, 160. Find the MAE and RMSE.</p>
<p class="sol">Solution</p>
<ol><li>Errors $y-\hat{y}$: $2,\ -4,\ 4,\ -3$.</li>
<li>$\text{MAE}=\frac{2+4+4+3}{4}=3.25$.</li>
<li>$\text{RMSE}=\sqrt{\frac{4+16+16+9}{4}}=\sqrt{11.25}=3.354$.</li></ol>
<p class="ans">Answer: MAE 3.25, RMSE 3.35 thousand visits.</p></div>

<div class="wex"><p class="lab">Worked example 5 (ANOVA for your problem-set regression)</p>
<p class="q">For the input-size data of your problem set ($n=8$, $S_{xx}=4200$, $S_{xy}=4800$, $S_{yy}=5537.5$, $\hat{Y}=19.82+1.143X$), build the ANOVA table, find $R^2$ and $s_e$, and test the regression at 5%.</p>
<p class="sol">Solution</p>
<ol><li>$\text{SSR}=b_1S_{xy}=\frac{4800}{4200}(4800)=5485.71$; $\text{SST}=5537.5$; $\text{SSE}=51.79$.</li>
<li>df: 1, 6, 7. $\text{MSE}=51.79/6=8.631$, $s_e=2.938$ ms.</li>
<li>$F=5485.71/8.631=635.6$; $F_{0.05}(1,6)=5.99$: highly significant.</li>
<li>$R^2=5485.71/5537.5=0.9906$.</li></ol>
<p class="ans">Answer: input size explains 99.1% of the variation in execution time; typical prediction error about 2.9 ms.</p></div>

<div class="wex"><p class="lab">Worked example 6 (Durbin-Watson and standardised residuals)</p>
<p class="q">The CPU-load residuals in time order are 1.571, $-2.857$, 1.714, $-0.714$, $-0.143$, 0.429 with $s_e=1.890$. Compute the Durbin-Watson statistic and the standardised residuals. Any concern?</p>
<p class="sol">Solution</p>
<ol><li>Successive differences: $-4.428, 4.571, -2.428, 0.571, 0.572$; squares add to $19.61+20.90+5.90+0.33+0.33=47.06$.</li>
<li>$\sum e^2=\text{SSE}=14.29$; $d=47.06/14.29=3.29$.</li>
<li>Standardised residuals $e/s_e$: 0.83, $-1.51$, 0.91, $-0.38$, $-0.08$, 0.23: all within $\pm2$.</li></ol>
<p class="ans">Answer: $d=3.29$ is above 2, a hint of alternating signs (negative autocorrelation), but with only 6 points this is weak evidence. No outliers.</p></div>

<div class="reveal"><button type="button" class="btn">Try it first: which model would you pick?</button><div hidden>
<p>$n=30$, SST $=800$. Model A: 2 predictors, SSE $=200$. Model B: 5 predictors, SSE $=180$.</p>
<p>A: $R^2=0.75$, adjusted $=1-0.25(29/27)=0.731$. B: $R^2=0.775$, adjusted $=1-0.225(29/24)=0.728$. Pick A: the three extra predictors reduce SSE by only 20.</p></div></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Judging a model by $R^2$ alone. A high $R^2$ with a curved residual plot is still the wrong model.</li>
<li>Comparing models with different numbers of predictors by $R^2$. Use adjusted $R^2$ or test error.</li>
<li>Using df $n-1$ for $s_e$. It is $n-k-1$ ($n-2$ in simple regression).</li>
<li>Evaluating the model only on the data used to fit it.</li>
<li>Treating a large F (or tiny p-value) as proof that the assumptions hold. Significance says nothing about residual patterns.</li>
</ul></div>
<div class="box exam"><p class="t">Past papers</p><p>In the supplied papers, Module 4 appears in FAT F1 Nov 2026 as Q7 (rank correlation) and Q8 (regression lines and $r$), 10 marks each; the supplied CAT-2 papers cover Modules 2 and 3 only. Diagnostics and validation is in the syllabus but not in these papers, so expect it as a FAT or CAT-2 question in the styles shown below.</p></div>
<div class="box tip"><p class="t">Exam tip</p><p>A 10-mark diagnostics answer has three parts: (1) numbers: residuals, SSE, $R^2$, $s_e$, a t or F test; (2) assumptions: one line each on linearity, constant variance, independence, normality, with the plot used; (3) validation: hold-out or k-fold with MAE/RMSE.</p></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">SST decomposition</div><div class="bk">SST = SSR + SSE</div></div>
<div class="flip"><div class="fr">$R^2$ and adjusted $R^2$</div><div class="bk">$1-\text{SSE}/\text{SST}$; $1-(1-R^2)\frac{n-1}{n-k-1}$</div></div>
<div class="flip"><div class="fr">Standard error of estimate</div><div class="bk">$s_e=\sqrt{\text{SSE}/(n-k-1)}$</div></div>
<div class="flip"><div class="fr">Overall F statistic</div><div class="bk">$\dfrac{\text{SSR}/k}{\text{SSE}/(n-k-1)}$, df $(k,n-k-1)$</div></div>
<div class="flip"><div class="fr">Funnel-shaped residual plot</div><div class="bk">non-constant variance (heteroscedasticity)</div></div>
<div class="flip"><div class="fr">Durbin-Watson near 2</div><div class="bk">no autocorrelation</div></div>
<div class="flip"><div class="fr">VIF formula and danger level</div><div class="bk">$1/(1-R_j^2)$; above 10</div></div>
<div class="flip"><div class="fr">Overfitting sign</div><div class="bk">test error much larger than training error</div></div>
</div>
`,
  quiz: [
    {q: 'For a simple linear regression with $r=-0.9$, the coefficient of determination is', o: ['$-0.81$', '0.81', '0.9', '0.19'], a: 1, w: '$R^2=r^2=0.81$; 81% of the variation in $y$ is explained.'},
    {q: 'A residual plot that widens like a funnel indicates', o: ['non-linearity', 'non-constant variance', 'perfect fit', 'multicollinearity'], a: 1, w: 'The spread of the errors grows with the fitted value: heteroscedasticity.'},
    {q: String.raw`$\text{SST}=500$, $\text{SSE}=50$. Then $R^2$ is`, o: ['0.1', '0.9', '0.45', '10'], a: 1, w: String.raw`$R^2=1-50/500=0.9$.`},
    {q: 'The variance inflation factor for a predictor with $R_j^2=0.9$ is', o: ['0.1', '1.9', '10', '9'], a: 2, w: String.raw`$\text{VIF}=1/(1-0.9)=10$: serious multicollinearity.`},
    {q: 'Adding a useless predictor to a regression will', o: ['decrease $R^2$', 'never decrease $R^2$', 'always increase adjusted $R^2$', 'make SSE larger'], a: 1, w: 'SSE cannot increase when a variable is added, so $R^2$ cannot fall; adjusted $R^2$ may fall.'},
    {q: 'Test errors far larger than training errors suggest', o: ['underfitting', 'overfitting', 'perfect validation', 'normal errors'], a: 1, w: 'The model has learnt noise in the training data that does not generalise. Underfitting gives large errors on both sets.'},
    {q: String.raw`Simple regression with $n=12$: SSR $=180$, SSE $=20$. The F statistic is`, o: ['9', '90', '81', '10'], a: 1, w: String.raw`$F=(180/1)/(20/10)=90$, with df $(1,10)$. 9 uses SSR/SSE; df for error is $n-2=10$.`},
    {q: String.raw`$r=0.8$ from $n=27$ pairs. The t statistic for $H_0:\rho=0$ is about`, o: ['4.0', '5.33', '6.67', '8.0'], a: 2, w: String.raw`$t=r\sqrt{n-2}/\sqrt{1-r^2}=0.8(5)/0.6=6.67$ with 25 df.`},
    {q: String.raw`$n=21$, $k=4$, $R^2=0.80$. Adjusted $R^2$ is`, o: ['0.80', '0.75', '0.84', '0.70'], a: 1, w: String.raw`$1-0.2\times20/16=1-0.25=0.75$. Adjusted $R^2$ is never above $R^2$, so 0.84 is impossible.`},
    {q: String.raw`SSE $=50$, $n=12$, $k=2$. The standard error of estimate is about`, o: ['2.04', '2.36', '2.13', '4.17'], a: 1, w: String.raw`$s_e=\sqrt{50/(12-2-1)}=\sqrt{5.556}=2.357$. 2.04 divides by 12; 2.13 by 11.`},
    {q: 'A Durbin-Watson statistic close to 0 indicates', o: ['no autocorrelation', 'positive autocorrelation', 'negative autocorrelation', 'non-normal errors'], a: 1, w: 'Small $d$ means successive residuals are close together: long runs of the same sign. Near 2 is none; near 4 is negative.'},
    {q: 'A standardised residual of 3.2 suggests', o: ['a well-fitted point', 'a possible outlier', 'multicollinearity', 'high R squared'], a: 1, w: 'Beyond about $\\pm2$ to $\\pm3$ standard errors is unusual for normal errors; check that record.'},
    {q: 'Which plot checks the normality of the errors?', o: ['residuals vs time', 'normal Q-Q plot of residuals', 'y vs x scatter', 'VIF bar chart'], a: 1, w: 'A Q-Q plot compares residual quantiles with normal quantiles; a straight line means normality. Residuals vs time checks independence.'},
    {q: 'For the same test errors, RMSE compared with MAE is', o: ['always smaller', 'always at least as large', 'always equal', 'unrelated'], a: 1, w: 'The root-mean-square is at least the mean absolute value; they are equal only when all errors have the same size. RMSE punishes big errors more.'}
  ],
  exam: [
    {q: String.raw`For the data $x$: 1 to 10 and $y$: 10, 12, 16, 28, 25, 36, 41, 49, 40, 50 the regression line is $\hat{y}=5+4.6727x$ (lesson m4-3). Compute the residuals, SSE, $R^2$ and the standard error of estimate, and test the significance of the slope at 5%. Comment on the residuals.`, m: 10, ans: String.raw`<ol>
<li>Fitted values $5+4.6727x$: 9.67, 14.35, 19.02, 23.69, 28.36, 33.04, 37.71, 42.38, 47.05, 51.73.</li>
<li>Residuals: 0.33, $-2.35$, $-3.02$, 4.31, $-3.36$, 2.96, 3.29, 6.62, $-7.05$, $-1.73$ (sum 0).</li>
<li>$\text{SSE}=S_{yy}-bS_{xy}=1962.1-4.6727(385.5)=160.76$. $R^2=1-\frac{160.76}{1962.1}=0.918$ ($=0.958^2$).</li>
<li>$s_e=\sqrt{160.76/8}=4.483$; $SE(b)=4.483/\sqrt{82.5}=0.4935$.</li>
<li>$t=4.6727/0.4935=9.47$; $t_{0.025,8}=2.306$: reject $H_0:\beta_1=0$. Weekly growth is significant.</li>
<li>Residuals alternate in sign without a clear curve or funnel, but the large swing at weeks 8 and 9 (6.62, then $-7.05$) deserves a check: it may be an unusual event such as a release or an outage.</li></ol>`},
    {q: 'Explain how the assumptions of a linear regression model are checked using residuals. Describe hold-out and k-fold cross-validation and the MAE and RMSE measures.', m: 8, ans: String.raw`<ul>
<li>Residuals $e=y-\hat{y}$ estimate the errors, so plots of residuals test the assumptions.</li>
<li>Linearity: residuals vs fitted values should be a patternless band; a curve means a missing non-linear term.</li>
<li>Constant variance: a funnel shape means heteroscedasticity; fix with a log transform or weighted fitting.</li>
<li>Independence: residuals in time order should not show runs; Durbin-Watson near 2.</li>
<li>Normality: histogram or normal Q-Q plot of residuals approximately straight.</li>
<li>Outliers: standardised residuals beyond about $\pm2$ or $\pm3$; influential points change the fit when removed.</li>
<li>Multicollinearity (multiple regression): VIF $=1/(1-R_j^2)$ above 10.</li>
<li>Hold-out: fit on a training part, measure error on the unseen part. k-fold: split into $k$ folds, test on each in turn, average.</li>
<li>$\text{MAE}=\frac1m\sum|e|$ (average size of error); $\text{RMSE}=\sqrt{\frac1m\sum e^2}$ (penalises large errors more).</li></ul>`},
    {q: 'A regression of CPU load on 3 system parameters from $n=20$ observations has $R^2=0.75$. (a) Find the adjusted $R^2$. (b) Test the overall significance of the regression at 5%. (c) One predictor has $R_j^2=0.9$ when regressed on the other two. Comment.', m: 6, ans: String.raw`<ol>
<li>(a) $R^2_{\text{adj}}=1-0.25\times\frac{19}{16}=0.703$.</li>
<li>(b) $F=\frac{0.75/3}{0.25/16}=\frac{0.25}{0.015625}=16.0$ with $(3,16)$ df; $F_{0.05}(3,16)=3.24$. $16&gt;3.24$: the regression is significant.</li>
<li>(c) $\text{VIF}=\frac{1}{1-0.9}=10$: serious multicollinearity; that coefficient's standard error is inflated, so its individual effect is unreliable. Consider dropping or combining it.</li></ol>`},
    {q: String.raw`For your problem-set data (input size $X$: 10 to 80 MB in steps of 10; execution time $Y$: 30, 45, 50, 70, 75, 90, 100, 110 ms), $\hat{Y}=19.82+1.143X$. Compute the residuals, construct the ANOVA table, and find $R^2$, $s_e$ and the F statistic. Comment. (CAT-style)`, m: 10, ans: String.raw`<ol>
<li>Fitted values: 31.25, 42.68, 54.11, 65.54, 76.96, 88.39, 99.82, 111.25.</li>
<li>Residuals: $-1.25$, 2.32, $-4.11$, 4.46, $-1.96$, 1.61, 0.18, $-1.25$ (sum 0).</li>
<li>$\text{SST}=S_{yy}=5537.5$; $\text{SSR}=b_1S_{xy}=1.142857(4800)=5485.71$; $\text{SSE}=51.79$.</li>
<li>ANOVA: regression SS 5485.71, df 1, MS 5485.71; error SS 51.79, df 6, MS 8.631; total 5537.5, df 7.</li>
<li>$F=5485.71/8.631=635.6&gt;F_{0.05}(1,6)=5.99$: significant. $R^2=0.9906$; $s_e=\sqrt{8.631}=2.94$ ms.</li>
<li>Comment: excellent linear fit; residuals change sign irregularly with no curve; the largest ($\pm4$ ms, at 30 and 40 MB) are under 1.6 $s_e$, so no outliers.</li></ol>`},
    {q: String.raw`Residuals of a monthly traffic model in time order: 2.1, 1.8, 1.2, 0.4, $-0.6$, $-1.5$, $-2.0$, $-1.4$. Compute the Durbin-Watson statistic and comment on the independence assumption.`, m: 5, ans: String.raw`<ol>
<li>Differences: $-0.3,-0.6,-0.8,-1.0,-0.9,-0.5,0.6$; squares: 0.09, 0.36, 0.64, 1.00, 0.81, 0.25, 0.36; sum 3.51.</li>
<li>$\sum e^2=4.41+3.24+1.44+0.16+0.36+2.25+4.00+1.96=17.82$.</li>
<li>$d=3.51/17.82=0.197$.</li>
<li>Comment: $d$ is far below 2: strong positive autocorrelation (a long run of positive then negative residuals). The independence assumption fails; standard errors are understated. A time-series term (trend or lag) is needed.</li></ol>`},
    {q: String.raw`With $n=30$ and SST $=800$, model A uses 2 predictors (SSE $=200$) and model B adds 3 more (SSE $=180$). Compute $R^2$, adjusted $R^2$ and the overall F for each. Test whether the 3 extra predictors are worthwhile using $F=\dfrac{(\text{SSE}_A-\text{SSE}_B)/3}{\text{SSE}_B/24}$ ($F_{0.05}(3,24)=3.01$). Which model do you choose?`, m: 10, ans: String.raw`<ol>
<li>A: $R^2=1-200/800=0.75$; adjusted $=1-0.25(29/27)=0.7315$; $F=\dfrac{0.75/2}{0.25/27}=40.5$ (df 2, 27).</li>
<li>B: $R^2=1-180/800=0.775$; adjusted $=1-0.225(29/24)=0.7281$; $F=\dfrac{0.775/5}{0.225/24}=16.53$ (df 5, 24).</li>
<li>Both overall F values are significant ($F_{0.05}(2,27)=3.35$, $F_{0.05}(5,24)=2.62$).</li>
<li>Extra-predictor test: $F=\dfrac{20/3}{180/24}=\dfrac{6.667}{7.5}=0.889&lt;3.01$: the 3 extra predictors are not significant.</li>
<li>Choose model A: simpler, higher adjusted $R^2$, and B's gain in $R^2$ is what chance alone would give.</li></ol>`},
    {q: 'Explain k-fold cross-validation with a diagram. A model is validated by 3-fold CV; the test errors are fold 1: 2, $-3$, 1; fold 2: $-4$, 2, 0; fold 3: 3, $-1$, $-2$. Find the RMSE and MAE of each fold and the CV estimate.', m: 6, ans: String.raw`<ul>
<li>Split the data into $k$ equal folds. For each fold in turn, fit on the other $k-1$ folds and compute the error on the held-out fold. Average the $k$ errors. Every observation is used for testing exactly once and for training $k-1$ times (see the 5-fold diagram in the lesson).</li>
<li>Fold 1: RMSE $=\sqrt{(4+9+1)/3}=2.160$, MAE $=2$.</li>
<li>Fold 2: RMSE $=\sqrt{(16+4+0)/3}=2.582$, MAE $=2$.</li>
<li>Fold 3: RMSE $=\sqrt{(9+1+4)/3}=2.160$, MAE $=2$.</li>
<li>CV estimate: mean RMSE $=(2.160+2.582+2.160)/3=2.301$ (pooling all nine errors gives $\sqrt{48/9}=2.309$); MAE $=2$.</li></ul>`}
  ]
});
