/* BAITE102 DSA Module 3: m3-11 (radix sort) */
COURSE.lessons.push({
  id: 'm3-11',
  mod: 3,
  title: 'Radix sort',
  min: 50,
  html: String.raw`
<p class="lead">Radix sort never compares two keys. It sorts by one digit at a time, least significant digit first, dropping keys into buckets 0 to 9 and collecting them again. With $d$ digits it needs $d$ passes of $O(n + b)$ work, so for fixed-length keys it runs in linear time and beats the $n \log n$ bound of comparison sorts. Your syllabus lists it in Module 3 and lab exercise 12 asks you to implement it.</p>

<h2>1. The idea: sort by digits, last digit first</h2>
<div class="box def"><p class="t">Definitions</p>
<ul>
<li><b>Radix</b> (base) $b$: the number of possible digit values: 10 for decimal digits, 2 for bits, 256 for bytes, 26 for letters.</li>
<li><b>Radix sort</b>: a non-comparison sort that orders keys digit by digit using $b$ buckets (or counting) per pass.</li>
<li><b>LSD radix sort</b> (least significant digit first): pass 1 uses the units digit, pass 2 the tens digit, ..., pass $d$ the most significant digit. This is the method taught here.</li>
<li><b>MSD radix sort</b>: starts at the most significant digit and recursively sorts each bucket on its own (like a trie); used for variable-length strings.</li>
<li><b>Pass</b>: one <i>distribute</i> (put every key in the bucket of its current digit) and one <i>collect</i> (empty buckets 0, 1, ..., $b - 1$ in order, first-in first-out).</li>
</ul></div>
<h3>Picture it: pass 1 on 170, 45, 75, 90, 802, 24, 2, 66</h3>
<svg class="fig" viewBox="0 0 680 300" role="img" aria-label="Pass 1 of LSD radix sort on 170, 45, 75, 90, 802, 24, 2, 66: keys are dropped into buckets 0 to 9 by their last digit, then collected from bucket 0 to 9 giving 170, 90, 802, 2, 24, 45, 75, 66">
<text x="10" y="20" font-size="12" class="t-blue">input</text>
<rect x="70" y="6" width="52" height="24" rx="3" class="s-blue f-blue" stroke-width="1.4"/><text x="96" y="23" text-anchor="middle" font-size="12" class="t-blue">17<tspan class="t-red">0</tspan></text>
<rect x="134" y="6" width="52" height="24" rx="3" class="s-blue f-blue" stroke-width="1.4"/><text x="160" y="23" text-anchor="middle" font-size="12" class="t-blue">4<tspan class="t-red">5</tspan></text>
<rect x="198" y="6" width="52" height="24" rx="3" class="s-blue f-blue" stroke-width="1.4"/><text x="224" y="23" text-anchor="middle" font-size="12" class="t-blue">7<tspan class="t-red">5</tspan></text>
<rect x="262" y="6" width="52" height="24" rx="3" class="s-blue f-blue" stroke-width="1.4"/><text x="288" y="23" text-anchor="middle" font-size="12" class="t-blue">9<tspan class="t-red">0</tspan></text>
<rect x="326" y="6" width="52" height="24" rx="3" class="s-blue f-blue" stroke-width="1.4"/><text x="352" y="23" text-anchor="middle" font-size="12" class="t-blue">80<tspan class="t-red">2</tspan></text>
<rect x="390" y="6" width="52" height="24" rx="3" class="s-blue f-blue" stroke-width="1.4"/><text x="416" y="23" text-anchor="middle" font-size="12" class="t-blue">2<tspan class="t-red">4</tspan></text>
<rect x="454" y="6" width="52" height="24" rx="3" class="s-blue f-blue" stroke-width="1.4"/><text x="480" y="23" text-anchor="middle" font-size="12" class="t-blue"><tspan class="t-red">2</tspan></text>
<rect x="518" y="6" width="52" height="24" rx="3" class="s-blue f-blue" stroke-width="1.4"/><text x="544" y="23" text-anchor="middle" font-size="12" class="t-blue">6<tspan class="t-red">6</tspan></text>
<rect x="20" y="70" width="56" height="150" rx="4" class="s-amber f-bg" stroke-width="1.5"/>
<text x="48.0" y="236" text-anchor="middle" font-size="12" class="t-amber">bucket 0</text>
<rect x="22" y="80" width="52" height="24" rx="3" class="s-amber f-amber" stroke-width="1.4"/><text x="48" y="97" text-anchor="middle" font-size="12" class="t-amber">17<tspan class="t-red">0</tspan></text>
<rect x="22" y="110" width="52" height="24" rx="3" class="s-amber f-amber" stroke-width="1.4"/><text x="48" y="127" text-anchor="middle" font-size="12" class="t-amber">9<tspan class="t-red">0</tspan></text>
<rect x="82" y="70" width="56" height="150" rx="4" class="s-gray f-bg" stroke-width="1.5"/>
<text x="110.0" y="236" text-anchor="middle" font-size="12" class="t-gray">bucket 1</text>
<rect x="144" y="70" width="56" height="150" rx="4" class="s-amber f-bg" stroke-width="1.5"/>
<text x="172.0" y="236" text-anchor="middle" font-size="12" class="t-amber">bucket 2</text>
<rect x="146" y="80" width="52" height="24" rx="3" class="s-amber f-amber" stroke-width="1.4"/><text x="172" y="97" text-anchor="middle" font-size="12" class="t-amber">80<tspan class="t-red">2</tspan></text>
<rect x="146" y="110" width="52" height="24" rx="3" class="s-amber f-amber" stroke-width="1.4"/><text x="172" y="127" text-anchor="middle" font-size="12" class="t-amber"><tspan class="t-red">2</tspan></text>
<rect x="206" y="70" width="56" height="150" rx="4" class="s-gray f-bg" stroke-width="1.5"/>
<text x="234.0" y="236" text-anchor="middle" font-size="12" class="t-gray">bucket 3</text>
<rect x="268" y="70" width="56" height="150" rx="4" class="s-amber f-bg" stroke-width="1.5"/>
<text x="296.0" y="236" text-anchor="middle" font-size="12" class="t-amber">bucket 4</text>
<rect x="270" y="80" width="52" height="24" rx="3" class="s-amber f-amber" stroke-width="1.4"/><text x="296" y="97" text-anchor="middle" font-size="12" class="t-amber">2<tspan class="t-red">4</tspan></text>
<rect x="330" y="70" width="56" height="150" rx="4" class="s-amber f-bg" stroke-width="1.5"/>
<text x="358.0" y="236" text-anchor="middle" font-size="12" class="t-amber">bucket 5</text>
<rect x="332" y="80" width="52" height="24" rx="3" class="s-amber f-amber" stroke-width="1.4"/><text x="358" y="97" text-anchor="middle" font-size="12" class="t-amber">4<tspan class="t-red">5</tspan></text>
<rect x="332" y="110" width="52" height="24" rx="3" class="s-amber f-amber" stroke-width="1.4"/><text x="358" y="127" text-anchor="middle" font-size="12" class="t-amber">7<tspan class="t-red">5</tspan></text>
<rect x="392" y="70" width="56" height="150" rx="4" class="s-amber f-bg" stroke-width="1.5"/>
<text x="420.0" y="236" text-anchor="middle" font-size="12" class="t-amber">bucket 6</text>
<rect x="394" y="80" width="52" height="24" rx="3" class="s-amber f-amber" stroke-width="1.4"/><text x="420" y="97" text-anchor="middle" font-size="12" class="t-amber">6<tspan class="t-red">6</tspan></text>
<rect x="454" y="70" width="56" height="150" rx="4" class="s-gray f-bg" stroke-width="1.5"/>
<text x="482.0" y="236" text-anchor="middle" font-size="12" class="t-gray">bucket 7</text>
<rect x="516" y="70" width="56" height="150" rx="4" class="s-gray f-bg" stroke-width="1.5"/>
<text x="544.0" y="236" text-anchor="middle" font-size="12" class="t-gray">bucket 8</text>
<rect x="578" y="70" width="56" height="150" rx="4" class="s-gray f-bg" stroke-width="1.5"/>
<text x="606.0" y="236" text-anchor="middle" font-size="12" class="t-gray">bucket 9</text>
<text x="10" y="258" font-size="11" class="t-mute">collect buckets 0 → 9, each in first-in first-out order:</text>
<rect x="70" y="266" width="52" height="24" rx="3" class="s-green f-green" stroke-width="1.4"/><text x="96" y="283" text-anchor="middle" font-size="12" class="t-green">170</text>
<rect x="134" y="266" width="52" height="24" rx="3" class="s-green f-green" stroke-width="1.4"/><text x="160" y="283" text-anchor="middle" font-size="12" class="t-green">90</text>
<rect x="198" y="266" width="52" height="24" rx="3" class="s-green f-green" stroke-width="1.4"/><text x="224" y="283" text-anchor="middle" font-size="12" class="t-green">802</text>
<rect x="262" y="266" width="52" height="24" rx="3" class="s-green f-green" stroke-width="1.4"/><text x="288" y="283" text-anchor="middle" font-size="12" class="t-green">2</text>
<rect x="326" y="266" width="52" height="24" rx="3" class="s-green f-green" stroke-width="1.4"/><text x="352" y="283" text-anchor="middle" font-size="12" class="t-green">24</text>
<rect x="390" y="266" width="52" height="24" rx="3" class="s-green f-green" stroke-width="1.4"/><text x="416" y="283" text-anchor="middle" font-size="12" class="t-green">45</text>
<rect x="454" y="266" width="52" height="24" rx="3" class="s-green f-green" stroke-width="1.4"/><text x="480" y="283" text-anchor="middle" font-size="12" class="t-green">75</text>
<rect x="518" y="266" width="52" height="24" rx="3" class="s-green f-green" stroke-width="1.4"/><text x="544" y="283" text-anchor="middle" font-size="12" class="t-green">66</text>
<text x="10" y="283" font-size="12" class="t-green">pass 1</text>
</svg>
<p>The red digit decides the bucket. Inside a bucket keys keep their arrival order (170 before 90, 802 before 2), because each bucket is a <b>queue</b>. After the collect step the list is sorted by the last digit only; passes 2 and 3 fix the tens and hundreds.</p>

<h2>2. From your textbook: sorting the first ten cubes</h2>
<p>Weiss (Section 7.11, Figure 7.24) sorts the cubes $0^3, 1^3, \dots, 9^3$ given in the order 64, 8, 216, 512, 27, 729, 0, 1, 343, 125, using 10 buckets and three passes (written with leading zeros so every key has 3 digits).</p>
<svg class="fig" viewBox="0 0 680 330" role="img" aria-label="Radix sort of the cubes 064, 008, 216, 512, 027, 729, 000, 001, 343, 125 in three passes; the digit used in each pass is highlighted and the final column is sorted">
<text x="80" y="18" text-anchor="middle" font-size="12" class="t-gray">initial</text>
<rect x="30" y="28" width="100" height="24" rx="3" class="s-gray f-gray" stroke-width="1.3"/><text x="80" y="45" text-anchor="middle" font-size="13" class="t-gray">064</text>
<rect x="30" y="57" width="100" height="24" rx="3" class="s-gray f-gray" stroke-width="1.3"/><text x="80" y="74" text-anchor="middle" font-size="13" class="t-gray">008</text>
<rect x="30" y="86" width="100" height="24" rx="3" class="s-gray f-gray" stroke-width="1.3"/><text x="80" y="103" text-anchor="middle" font-size="13" class="t-gray">216</text>
<rect x="30" y="115" width="100" height="24" rx="3" class="s-gray f-gray" stroke-width="1.3"/><text x="80" y="132" text-anchor="middle" font-size="13" class="t-gray">512</text>
<rect x="30" y="144" width="100" height="24" rx="3" class="s-gray f-gray" stroke-width="1.3"/><text x="80" y="161" text-anchor="middle" font-size="13" class="t-gray">027</text>
<rect x="30" y="173" width="100" height="24" rx="3" class="s-gray f-gray" stroke-width="1.3"/><text x="80" y="190" text-anchor="middle" font-size="13" class="t-gray">729</text>
<rect x="30" y="202" width="100" height="24" rx="3" class="s-gray f-gray" stroke-width="1.3"/><text x="80" y="219" text-anchor="middle" font-size="13" class="t-gray">000</text>
<rect x="30" y="231" width="100" height="24" rx="3" class="s-gray f-gray" stroke-width="1.3"/><text x="80" y="248" text-anchor="middle" font-size="13" class="t-gray">001</text>
<rect x="30" y="260" width="100" height="24" rx="3" class="s-gray f-gray" stroke-width="1.3"/><text x="80" y="277" text-anchor="middle" font-size="13" class="t-gray">343</text>
<rect x="30" y="289" width="100" height="24" rx="3" class="s-gray f-gray" stroke-width="1.3"/><text x="80" y="306" text-anchor="middle" font-size="13" class="t-gray">125</text>
<line x1="136" y1="170" x2="186" y2="170" class="s-gray" stroke-width="1.5"/><polygon points="192,170 184,166 184,174" class="d-gray"/>
<text x="245" y="18" text-anchor="middle" font-size="12" class="t-blue">by 1's digit</text>
<rect x="195" y="28" width="100" height="24" rx="3" class="s-blue f-blue" stroke-width="1.3"/><text x="245" y="45" text-anchor="middle" font-size="13" class="t-blue">00<tspan class="t-red">0</tspan></text>
<rect x="195" y="57" width="100" height="24" rx="3" class="s-blue f-blue" stroke-width="1.3"/><text x="245" y="74" text-anchor="middle" font-size="13" class="t-blue">00<tspan class="t-red">1</tspan></text>
<rect x="195" y="86" width="100" height="24" rx="3" class="s-blue f-blue" stroke-width="1.3"/><text x="245" y="103" text-anchor="middle" font-size="13" class="t-blue">51<tspan class="t-red">2</tspan></text>
<rect x="195" y="115" width="100" height="24" rx="3" class="s-blue f-blue" stroke-width="1.3"/><text x="245" y="132" text-anchor="middle" font-size="13" class="t-blue">34<tspan class="t-red">3</tspan></text>
<rect x="195" y="144" width="100" height="24" rx="3" class="s-blue f-blue" stroke-width="1.3"/><text x="245" y="161" text-anchor="middle" font-size="13" class="t-blue">06<tspan class="t-red">4</tspan></text>
<rect x="195" y="173" width="100" height="24" rx="3" class="s-blue f-blue" stroke-width="1.3"/><text x="245" y="190" text-anchor="middle" font-size="13" class="t-blue">12<tspan class="t-red">5</tspan></text>
<rect x="195" y="202" width="100" height="24" rx="3" class="s-blue f-blue" stroke-width="1.3"/><text x="245" y="219" text-anchor="middle" font-size="13" class="t-blue">21<tspan class="t-red">6</tspan></text>
<rect x="195" y="231" width="100" height="24" rx="3" class="s-blue f-blue" stroke-width="1.3"/><text x="245" y="248" text-anchor="middle" font-size="13" class="t-blue">02<tspan class="t-red">7</tspan></text>
<rect x="195" y="260" width="100" height="24" rx="3" class="s-blue f-blue" stroke-width="1.3"/><text x="245" y="277" text-anchor="middle" font-size="13" class="t-blue">00<tspan class="t-red">8</tspan></text>
<rect x="195" y="289" width="100" height="24" rx="3" class="s-blue f-blue" stroke-width="1.3"/><text x="245" y="306" text-anchor="middle" font-size="13" class="t-blue">72<tspan class="t-red">9</tspan></text>
<line x1="301" y1="170" x2="351" y2="170" class="s-gray" stroke-width="1.5"/><polygon points="357,170 349,166 349,174" class="d-gray"/>
<text x="410" y="18" text-anchor="middle" font-size="12" class="t-purple">by 10's digit</text>
<rect x="360" y="28" width="100" height="24" rx="3" class="s-purple f-purple" stroke-width="1.3"/><text x="410" y="45" text-anchor="middle" font-size="13" class="t-purple">0<tspan class="t-red">0</tspan>0</text>
<rect x="360" y="57" width="100" height="24" rx="3" class="s-purple f-purple" stroke-width="1.3"/><text x="410" y="74" text-anchor="middle" font-size="13" class="t-purple">0<tspan class="t-red">0</tspan>1</text>
<rect x="360" y="86" width="100" height="24" rx="3" class="s-purple f-purple" stroke-width="1.3"/><text x="410" y="103" text-anchor="middle" font-size="13" class="t-purple">0<tspan class="t-red">0</tspan>8</text>
<rect x="360" y="115" width="100" height="24" rx="3" class="s-purple f-purple" stroke-width="1.3"/><text x="410" y="132" text-anchor="middle" font-size="13" class="t-purple">5<tspan class="t-red">1</tspan>2</text>
<rect x="360" y="144" width="100" height="24" rx="3" class="s-purple f-purple" stroke-width="1.3"/><text x="410" y="161" text-anchor="middle" font-size="13" class="t-purple">2<tspan class="t-red">1</tspan>6</text>
<rect x="360" y="173" width="100" height="24" rx="3" class="s-purple f-purple" stroke-width="1.3"/><text x="410" y="190" text-anchor="middle" font-size="13" class="t-purple">1<tspan class="t-red">2</tspan>5</text>
<rect x="360" y="202" width="100" height="24" rx="3" class="s-purple f-purple" stroke-width="1.3"/><text x="410" y="219" text-anchor="middle" font-size="13" class="t-purple">0<tspan class="t-red">2</tspan>7</text>
<rect x="360" y="231" width="100" height="24" rx="3" class="s-purple f-purple" stroke-width="1.3"/><text x="410" y="248" text-anchor="middle" font-size="13" class="t-purple">7<tspan class="t-red">2</tspan>9</text>
<rect x="360" y="260" width="100" height="24" rx="3" class="s-purple f-purple" stroke-width="1.3"/><text x="410" y="277" text-anchor="middle" font-size="13" class="t-purple">3<tspan class="t-red">4</tspan>3</text>
<rect x="360" y="289" width="100" height="24" rx="3" class="s-purple f-purple" stroke-width="1.3"/><text x="410" y="306" text-anchor="middle" font-size="13" class="t-purple">0<tspan class="t-red">6</tspan>4</text>
<line x1="466" y1="170" x2="516" y2="170" class="s-gray" stroke-width="1.5"/><polygon points="522,170 514,166 514,174" class="d-gray"/>
<text x="575" y="18" text-anchor="middle" font-size="12" class="t-green">by 100's digit</text>
<rect x="525" y="28" width="100" height="24" rx="3" class="s-green f-green" stroke-width="1.3"/><text x="575" y="45" text-anchor="middle" font-size="13" class="t-green"><tspan class="t-red">0</tspan>00</text>
<rect x="525" y="57" width="100" height="24" rx="3" class="s-green f-green" stroke-width="1.3"/><text x="575" y="74" text-anchor="middle" font-size="13" class="t-green"><tspan class="t-red">0</tspan>01</text>
<rect x="525" y="86" width="100" height="24" rx="3" class="s-green f-green" stroke-width="1.3"/><text x="575" y="103" text-anchor="middle" font-size="13" class="t-green"><tspan class="t-red">0</tspan>08</text>
<rect x="525" y="115" width="100" height="24" rx="3" class="s-green f-green" stroke-width="1.3"/><text x="575" y="132" text-anchor="middle" font-size="13" class="t-green"><tspan class="t-red">0</tspan>27</text>
<rect x="525" y="144" width="100" height="24" rx="3" class="s-green f-green" stroke-width="1.3"/><text x="575" y="161" text-anchor="middle" font-size="13" class="t-green"><tspan class="t-red">0</tspan>64</text>
<rect x="525" y="173" width="100" height="24" rx="3" class="s-green f-green" stroke-width="1.3"/><text x="575" y="190" text-anchor="middle" font-size="13" class="t-green"><tspan class="t-red">1</tspan>25</text>
<rect x="525" y="202" width="100" height="24" rx="3" class="s-green f-green" stroke-width="1.3"/><text x="575" y="219" text-anchor="middle" font-size="13" class="t-green"><tspan class="t-red">2</tspan>16</text>
<rect x="525" y="231" width="100" height="24" rx="3" class="s-green f-green" stroke-width="1.3"/><text x="575" y="248" text-anchor="middle" font-size="13" class="t-green"><tspan class="t-red">3</tspan>43</text>
<rect x="525" y="260" width="100" height="24" rx="3" class="s-green f-green" stroke-width="1.3"/><text x="575" y="277" text-anchor="middle" font-size="13" class="t-green"><tspan class="t-red">5</tspan>12</text>
<rect x="525" y="289" width="100" height="24" rx="3" class="s-green f-green" stroke-width="1.3"/><text x="575" y="306" text-anchor="middle" font-size="13" class="t-green"><tspan class="t-red">7</tspan>29</text>
<text x="660" y="324" text-anchor="end" font-size="11" class="t-mute">red digit: the one the pass sorts on (Weiss, Figure 7.24)</text>
</svg>
<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Sort 064, 008, 216, 512, 027, 729, 000, 001, 343, 125 by LSD radix sort. Show the buckets and the list after every pass.</p>
<p class="sol">Solution</p>
<ol><li>Pass 1 (units). Each key has a different last digit, so each bucket gets one key: 0: 000, 1: 001, 2: 512, 3: 343, 4: 064, 5: 125, 6: 216, 7: 027, 8: 008, 9: 729. Collect: 000 001 512 343 064 125 216 027 008 729.</li>
<li>Pass 2 (tens). 0: 000, 001, 008. 1: 512, 216. 2: 125, 027, 729. 4: 343. 6: 064. Collect: 000 001 008 512 216 125 027 729 343 064.</li>
<li>Pass 3 (hundreds). 0: 000, 001, 008, 027, 064. 1: 125. 2: 216. 3: 343. 5: 512. 7: 729. Collect: 000 001 008 027 064 125 216 343 512 729.</li></ol>
<div class="tw"><table><tr><th>Pass</th><th class="l">List after the pass</th></tr>
<tr><td>start</td><td class="l">64 8 216 512 27 729 0 1 343 125</td></tr>
<tr><td>1</td><td class="l">0 1 512 343 64 125 216 27 8 729</td></tr>
<tr><td>2</td><td class="l">0 1 8 512 216 125 27 729 343 64</td></tr>
<tr class="hl"><td>3</td><td class="l">0 1 8 27 64 125 216 343 512 729</td></tr></table></div>
<p class="ans">Answer: sorted after 3 passes, exactly the three columns of Figure 7.24 and the first block of output of the C program below. Note that in pass 2 the keys 000, 001, 008 stay in the order pass 1 gave them: that is what makes the method work.</p></div>

<h2>3. The algorithm and a C program with buckets</h2>
<div class="box formula"><p class="t">Algorithm: LSD radix sort (base b)</p>
<ol>
<li>Find the largest key; $d$ = number of its digits in base $b$.</li>
<li>For $exp = 1, b, b^2, \dots, b^{d-1}$: <b>distribute</b> each key, from left to right, to the end of bucket $\lfloor key / exp \rfloor \bmod b$; then <b>collect</b> buckets $0, 1, \dots, b - 1$, each from front to back, back into the array.</li>
</ol>
<p>Digit of $k$ in pass $p$: $\lfloor k / b^{p-1} \rfloor \bmod b$. For 802 in pass 2: $\lfloor 802/10 \rfloor \bmod 10 = 80 \bmod 10 = 0$.</p></div>
<pre><code>#include &lt;stdio.h&gt;
#define MAXN 100
#define BASE 10

/* LSD radix sort with 10 queues (buckets). Keys are non-negative ints. */
void radix_sort(int a[], int n) {
    int bucket[BASE][MAXN], count[BASE];
    int max = a[0], exp, i, b, k, pass = 1;
    for (i = 1; i &lt; n; i++) if (a[i] &gt; max) max = a[i];
    for (exp = 1; max / exp &gt; 0; exp *= BASE, pass++) {
        for (b = 0; b &lt; BASE; b++) count[b] = 0;
        for (i = 0; i &lt; n; i++) {                  /* distribute: enqueue */
            b = (a[i] / exp) % BASE;
            bucket[b][count[b]++] = a[i];
        }
        k = 0;
        for (b = 0; b &lt; BASE; b++)                 /* collect: dequeue 0..9 */
            for (i = 0; i &lt; count[b]; i++) a[k++] = bucket[b][i];
        printf("pass %d (digit %d):", pass, exp);
        for (i = 0; i &lt; n; i++) printf(" %d", a[i]);
        printf("\n");
    }
}

int main(void) {
    int a[] = {64, 8, 216, 512, 27, 729, 0, 1, 343, 125};
    int b[] = {170, 45, 75, 90, 802, 24, 2, 66};
    int n = sizeof a / sizeof a[0], m = sizeof b / sizeof b[0];
    radix_sort(a, n);
    printf("\n");
    radix_sort(b, m);
    return 0;
}</code></pre>
<pre><code>Output (gcc -Wall):
pass 1 (digit 1): 0 1 512 343 64 125 216 27 8 729
pass 2 (digit 10): 0 1 8 512 216 125 27 729 343 64
pass 3 (digit 100): 0 1 8 27 64 125 216 343 512 729

pass 1 (digit 1): 170 90 802 2 24 45 75 66
pass 2 (digit 10): 802 2 24 45 66 170 75 90
pass 3 (digit 100): 2 24 45 66 75 90 170 802</code></pre>
<p>The 2-D array <code>bucket[10][MAXN]</code> is simple but wastes space ($10n$ slots). Linked-list queues (Weiss uses an array of lists) or the counting method of the next section need only $O(n + b)$ extra space.</p>

<h3>Step through: sort 348, 143, 361, 423, 538, 128, 321, 543, 366</h3>
<div class="steps">
<div class="st"><b>Passes needed:</b> the largest key 543 has 3 digits, so $d = 3$ passes with 10 buckets.</div>
<div class="st"><b>Pass 1, distribute by units:</b> 1: 361, 321. 3: 143, 423, 543. 6: 366. 8: 348, 538, 128. (Other buckets empty.)</div>
<div class="st"><b>Pass 1, collect:</b> 361 321 143 423 543 366 348 538 128.</div>
<div class="st"><b>Pass 2, distribute by tens:</b> 2: 321, 423, 128. 3: 538. 4: 143, 543, 348. 6: 361, 366.</div>
<div class="st"><b>Pass 2, collect:</b> 321 423 128 538 143 543 348 361 366. Keys are now sorted on their last two digits.</div>
<div class="st"><b>Pass 3, distribute by hundreds:</b> 1: 128, 143. 3: 321, 348, 361, 366. 4: 423. 5: 538, 543.</div>
<div class="st"><b>Pass 3, collect:</b> 128 143 321 348 361 366 423 538 543. Sorted. Inside bucket 3, the order 321, 348, 361, 366 was inherited from pass 2.</div>
</div>

<h2>4. Counting radix sort: one stable counting sort per digit</h2>
<p>Weiss also describes <b>counting radix sort</b>: instead of real buckets, each pass is a counting sort on one digit (lesson m3-7). Count how many keys have each digit, turn the counts into prefix sums (end positions), then place the keys into an output array scanning from <b>right to left</b>, which keeps equal digits in their old order.</p>
<pre><code>#include &lt;stdio.h&gt;
#include &lt;string.h&gt;
#define MAXN 100

/* one stable counting-sort pass on the digit (a[i] / exp) % 10 */
void count_pass(int a[], int n, int exp, int show) {
    int out[MAXN], cnt[10] = {0}, i, d;
    for (i = 0; i &lt; n; i++) cnt[(a[i] / exp) % 10]++;
    if (show) { printf("  count :"); for (d = 0; d &lt; 10; d++) printf(" %d", cnt[d]); printf("\n"); }
    for (d = 1; d &lt; 10; d++) cnt[d] += cnt[d - 1];          /* prefix sums = end positions */
    if (show) { printf("  prefix:"); for (d = 0; d &lt; 10; d++) printf(" %d", cnt[d]); printf("\n"); }
    for (i = n - 1; i &gt;= 0; i--) {                          /* right to left keeps it stable */
        d = (a[i] / exp) % 10;
        out[--cnt[d]] = a[i];
    }
    memcpy(a, out, n * sizeof(int));
}

void radix_sort(int a[], int n) {
    int max = a[0], exp, i;
    for (i = 1; i &lt; n; i++) if (a[i] &gt; max) max = a[i];
    for (exp = 1; max / exp &gt; 0; exp *= 10) {
        count_pass(a, n, exp, exp == 1);
        printf("exp %3d:", exp);
        for (i = 0; i &lt; n; i++) printf(" %d", a[i]);
        printf("\n");
    }
}

int main(void) {
    int a[] = {170, 45, 75, 90, 802, 24, 2, 66};
    int n = sizeof a / sizeof a[0];
    radix_sort(a, n);
    return 0;
}</code></pre>
<pre><code>Output (gcc -Wall):
  count : 2 0 2 0 1 2 1 0 0 0
  prefix: 2 2 4 4 5 7 8 8 8 8
exp   1: 170 90 802 2 24 45 75 66
exp  10: 802 2 24 45 66 170 75 90
exp 100: 2 24 45 66 75 90 170 802</code></pre>
<svg class="fig" viewBox="0 0 680 220" role="img" aria-label="Counting-sort pass on the last digit: count array 2 0 2 0 1 2 1 0 0 0, prefix sums 2 2 4 4 5 7 8 8 8 8, and the output array 170 90 802 2 24 45 75 66 filled from right to left">
<text x="134" y="16" text-anchor="middle" font-size="11" class="t-mute">digit 0</text>
<text x="186" y="16" text-anchor="middle" font-size="11" class="t-mute">digit 1</text>
<text x="238" y="16" text-anchor="middle" font-size="11" class="t-mute">digit 2</text>
<text x="290" y="16" text-anchor="middle" font-size="11" class="t-mute">digit 3</text>
<text x="342" y="16" text-anchor="middle" font-size="11" class="t-mute">digit 4</text>
<text x="394" y="16" text-anchor="middle" font-size="11" class="t-mute">digit 5</text>
<text x="446" y="16" text-anchor="middle" font-size="11" class="t-mute">digit 6</text>
<text x="498" y="16" text-anchor="middle" font-size="11" class="t-mute">digit 7</text>
<text x="550" y="16" text-anchor="middle" font-size="11" class="t-mute">digit 8</text>
<text x="602" y="16" text-anchor="middle" font-size="11" class="t-mute">digit 9</text>
<text x="100" y="41" text-anchor="end" font-size="12" class="t-blue">count</text>
<rect x="110" y="24" width="48" height="24" rx="3" class="s-blue f-blue" stroke-width="1.3"/><text x="134.0" y="41" text-anchor="middle" font-size="12" class="t-blue">2</text>
<rect x="162" y="24" width="48" height="24" rx="3" class="s-blue f-blue" stroke-width="1.3"/><text x="186.0" y="41" text-anchor="middle" font-size="12" class="t-blue">0</text>
<rect x="214" y="24" width="48" height="24" rx="3" class="s-blue f-blue" stroke-width="1.3"/><text x="238.0" y="41" text-anchor="middle" font-size="12" class="t-blue">2</text>
<rect x="266" y="24" width="48" height="24" rx="3" class="s-blue f-blue" stroke-width="1.3"/><text x="290.0" y="41" text-anchor="middle" font-size="12" class="t-blue">0</text>
<rect x="318" y="24" width="48" height="24" rx="3" class="s-blue f-blue" stroke-width="1.3"/><text x="342.0" y="41" text-anchor="middle" font-size="12" class="t-blue">1</text>
<rect x="370" y="24" width="48" height="24" rx="3" class="s-blue f-blue" stroke-width="1.3"/><text x="394.0" y="41" text-anchor="middle" font-size="12" class="t-blue">2</text>
<rect x="422" y="24" width="48" height="24" rx="3" class="s-blue f-blue" stroke-width="1.3"/><text x="446.0" y="41" text-anchor="middle" font-size="12" class="t-blue">1</text>
<rect x="474" y="24" width="48" height="24" rx="3" class="s-blue f-blue" stroke-width="1.3"/><text x="498.0" y="41" text-anchor="middle" font-size="12" class="t-blue">0</text>
<rect x="526" y="24" width="48" height="24" rx="3" class="s-blue f-blue" stroke-width="1.3"/><text x="550.0" y="41" text-anchor="middle" font-size="12" class="t-blue">0</text>
<rect x="578" y="24" width="48" height="24" rx="3" class="s-blue f-blue" stroke-width="1.3"/><text x="602.0" y="41" text-anchor="middle" font-size="12" class="t-blue">0</text>
<text x="100" y="79" text-anchor="end" font-size="12" class="t-purple">prefix</text>
<rect x="110" y="62" width="48" height="24" rx="3" class="s-purple f-purple" stroke-width="1.3"/><text x="134.0" y="79" text-anchor="middle" font-size="12" class="t-purple">2</text>
<rect x="162" y="62" width="48" height="24" rx="3" class="s-purple f-purple" stroke-width="1.3"/><text x="186.0" y="79" text-anchor="middle" font-size="12" class="t-purple">2</text>
<rect x="214" y="62" width="48" height="24" rx="3" class="s-purple f-purple" stroke-width="1.3"/><text x="238.0" y="79" text-anchor="middle" font-size="12" class="t-purple">4</text>
<rect x="266" y="62" width="48" height="24" rx="3" class="s-purple f-purple" stroke-width="1.3"/><text x="290.0" y="79" text-anchor="middle" font-size="12" class="t-purple">4</text>
<rect x="318" y="62" width="48" height="24" rx="3" class="s-purple f-purple" stroke-width="1.3"/><text x="342.0" y="79" text-anchor="middle" font-size="12" class="t-purple">5</text>
<rect x="370" y="62" width="48" height="24" rx="3" class="s-purple f-purple" stroke-width="1.3"/><text x="394.0" y="79" text-anchor="middle" font-size="12" class="t-purple">7</text>
<rect x="422" y="62" width="48" height="24" rx="3" class="s-purple f-purple" stroke-width="1.3"/><text x="446.0" y="79" text-anchor="middle" font-size="12" class="t-purple">8</text>
<rect x="474" y="62" width="48" height="24" rx="3" class="s-purple f-purple" stroke-width="1.3"/><text x="498.0" y="79" text-anchor="middle" font-size="12" class="t-purple">8</text>
<rect x="526" y="62" width="48" height="24" rx="3" class="s-purple f-purple" stroke-width="1.3"/><text x="550.0" y="79" text-anchor="middle" font-size="12" class="t-purple">8</text>
<rect x="578" y="62" width="48" height="24" rx="3" class="s-purple f-purple" stroke-width="1.3"/><text x="602.0" y="79" text-anchor="middle" font-size="12" class="t-purple">8</text>
<text x="110" y="108" font-size="11" class="t-mute">scan the input right to left: a key with digit d goes to out[--prefix[d]]</text>
<text x="140" y="134" text-anchor="middle" font-size="11" class="t-mute">out[0]</text>
<text x="204" y="134" text-anchor="middle" font-size="11" class="t-mute">out[1]</text>
<text x="268" y="134" text-anchor="middle" font-size="11" class="t-mute">out[2]</text>
<text x="332" y="134" text-anchor="middle" font-size="11" class="t-mute">out[3]</text>
<text x="396" y="134" text-anchor="middle" font-size="11" class="t-mute">out[4]</text>
<text x="460" y="134" text-anchor="middle" font-size="11" class="t-mute">out[5]</text>
<text x="524" y="134" text-anchor="middle" font-size="11" class="t-mute">out[6]</text>
<text x="588" y="134" text-anchor="middle" font-size="11" class="t-mute">out[7]</text>
<text x="100" y="159" text-anchor="end" font-size="12" class="t-green">output</text>
<rect x="110" y="142" width="60" height="24" rx="3" class="s-green f-green" stroke-width="1.3"/><text x="140.0" y="159" text-anchor="middle" font-size="12" class="t-green">170</text>
<rect x="174" y="142" width="60" height="24" rx="3" class="s-green f-green" stroke-width="1.3"/><text x="204.0" y="159" text-anchor="middle" font-size="12" class="t-green">90</text>
<rect x="238" y="142" width="60" height="24" rx="3" class="s-green f-green" stroke-width="1.3"/><text x="268.0" y="159" text-anchor="middle" font-size="12" class="t-green">802</text>
<rect x="302" y="142" width="60" height="24" rx="3" class="s-green f-green" stroke-width="1.3"/><text x="332.0" y="159" text-anchor="middle" font-size="12" class="t-green">2</text>
<rect x="366" y="142" width="60" height="24" rx="3" class="s-green f-green" stroke-width="1.3"/><text x="396.0" y="159" text-anchor="middle" font-size="12" class="t-green">24</text>
<rect x="430" y="142" width="60" height="24" rx="3" class="s-green f-green" stroke-width="1.3"/><text x="460.0" y="159" text-anchor="middle" font-size="12" class="t-green">45</text>
<rect x="494" y="142" width="60" height="24" rx="3" class="s-green f-green" stroke-width="1.3"/><text x="524.0" y="159" text-anchor="middle" font-size="12" class="t-green">75</text>
<rect x="558" y="142" width="60" height="24" rx="3" class="s-green f-green" stroke-width="1.3"/><text x="588.0" y="159" text-anchor="middle" font-size="12" class="t-green">66</text>
<text x="110" y="196" font-size="11" class="t-green">66: prefix[6] = 8 → out[7]; 2: prefix[2] = 4 → out[3]; 802 → out[2]</text>
</svg>
<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">For the first pass of the counting version on 170, 45, 75, 90, 802, 24, 2, 66, find the count and prefix arrays and the position of each key in the output.</p>
<p class="sol">Solution</p>
<ol><li>Last digits: 0, 5, 5, 0, 2, 4, 2, 6. Count: digit 0 → 2, 2 → 2, 4 → 1, 5 → 2, 6 → 1, others 0.</li>
<li>Prefix sums: 2 2 4 4 5 7 8 8 8 8 (prefix[d] = number of keys with digit $\le d$).</li>
<li>Scan right to left: 66 → --prefix[6] = 7; 2 → 3; 24 → 4; 802 → 2; 90 → 1; 75 → 6; 45 → 5; 170 → 0.</li></ol>
<p class="ans">Answer: output 170 90 802 2 24 45 75 66, the same as the bucket version, using one output array of size $n$ and one count array of size 10.</p></div>

<h2>5. Why it works: every pass must be stable</h2>
<p><b>Claim:</b> after pass $p$, the keys are sorted on their last $p$ digits. <b>Proof by induction:</b> pass $p$ orders keys by digit $p$. Two keys with different digit $p$ come out in the right order. Two keys with the <b>same</b> digit $p$ come out in the order they had before the pass (stability), and by induction that order was already correct on the last $p - 1$ digits. After pass $d$ the keys are sorted on all their digits.</p>
<div class="reveal"><button type="button" class="btn">Try it first: what goes wrong if pass 2 is not stable? Use 21, 13, 11, 23.</button><div hidden>
<p>Pass 1 (units) gives 21 11 13 23. In pass 2 all four keys have tens digit 1 or 2. A stable pass gives 11 13 21 23 (correct). A pass that reverses equal digits gives 13 11 23 21: the units order from pass 1 is destroyed. In the counting version this is exactly what happens if the placement loop runs left to right with <code>out[--cnt[d]]</code>; on 170, 45, 75, 90, 802, 24, 2, 66 that bug outputs 90 75 66 45 24 2 170 802 (checked in python3).</p>
</div></div>
<div class="box tip"><p class="t">Exam tip: name the property</p>
<p>When asked "why does radix sort work?", write the induction in two lines and use the word <b>stable</b>. When asked why LSD and not MSD, say that LSD needs no recursion: one array, $d$ simple passes, while MSD must sort every bucket separately.</p></div>

<h2>6. Complexity and the choice of base</h2>
<div class="box formula"><p class="t">Formula: running time and space</p>
<p>$d$ passes, each $O(n)$ to distribute and $O(b)$ to scan the buckets: $$T(n) = O\big(d\,(n + b)\big), \qquad \text{extra space } O(n + b).$$ The number of passes is $d = \lfloor \log_b(\max) \rfloor + 1$. Best, average and worst case are the same: radix sort does not look at the order of the input. If $d$ is a constant and $b = O(n)$, $T(n) = O(n)$.</p></div>
<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">$n = 1000$ keys in the range 0 to 999 999. Compare the work (distribute plus bucket scans) of radix sort with base 10, base 100 and base 1000, a direct counting sort, and a comparison sort.</p>
<p class="sol">Solution</p>
<ol><li>Base 10: $d = 6$ passes, $6 (1000 + 10) = 6060$.</li>
<li>Base 100: $d = 3$, $3 (1000 + 100) = 3300$.</li>
<li>Base 1000: $d = 2$, $2 (1000 + 1000) = 4000$.</li>
<li>Counting sort on the whole key: $n + k = 1000 + 10^6 = 1\,001\,000$ (the count array alone has a million entries).</li>
<li>Merge sort: about $n \log_2 n = 9966$ comparisons.</li></ol>
<div class="tw"><table><tr><th class="l">Method</th><th>Work</th></tr>
<tr><td class="l">Radix, base 10</td><td class="y">6060</td></tr>
<tr><td class="l">Radix, base 100</td><td class="g">3300</td></tr>
<tr><td class="l">Radix, base 1000</td><td class="y">4000</td></tr>
<tr><td class="l">Counting sort, k = 10^6</td><td class="r">1 001 000</td></tr>
<tr><td class="l">Merge sort (comparisons)</td><td class="y">9966</td></tr></table></div>
<p class="ans">Answer: a base near $n$ (here 100 to 1000) minimises the work; counting sort alone is hopeless when the range $k$ is much larger than $n$. Similarly, $10^6$ 32-bit keys need 10 decimal passes but only 4 byte passes with $b = 256$: $4(10^6 + 256) \approx 4.0 \times 10^6$ against $n \log_2 n \approx 2.0 \times 10^7$.</p></div>

<h2>7. Radix sort versus counting sort (and the comparison sorts)</h2>
<div class="tw"><table>
<tr><th class="l"></th><th class="l">Counting sort</th><th class="l">Radix sort (LSD)</th><th class="l">Merge / quick sort</th></tr>
<tr><td class="l">Idea</td><td class="l">count each key value, prefix sums</td><td class="l">one stable sort per digit</td><td class="l">compare pairs of keys</td></tr>
<tr><td class="l">Time</td><td class="y">$O(n + k)$, $k$ = range</td><td class="g">$O(d(n + b))$</td><td class="y">$O(n \log n)$</td></tr>
<tr><td class="l">Extra space</td><td class="y">$O(n + k)$</td><td class="y">$O(n + b)$</td><td class="g">merge $O(n)$, quick $O(\log n)$</td></tr>
<tr><td class="l">Stable</td><td class="g">yes (right-to-left placement)</td><td class="g">yes (needs stable passes)</td><td class="y">merge yes, quick no</td></tr>
<tr><td class="l">Good when</td><td class="g">small range, e.g. marks 0 to 100</td><td class="g">large range but few digits: roll numbers, phone numbers, fixed-length strings</td><td class="b">any keys with a comparison, e.g. reals or records</td></tr>
<tr><td class="l">Weak when</td><td class="r">range $k \gg n$</td><td class="r">long or variable-length keys, floating point, small $n$</td><td class="y">huge $n$ of short integer keys</td></tr>
</table></div>
<p>Radix sort does not contradict the $\Omega(n \log n)$ lower bound of lesson m3-10: that bound counts <b>comparisons</b>, and radix sort makes none. It pays instead with assumptions about the keys (integers or strings with a bounded number of digits).</p>

<h2>8. More worked examples</h2>
<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">Sort 5, 3, 7, 1, 6, 2, 4 by binary radix sort (base 2, two buckets).</p>
<p class="sol">Solution</p>
<ol><li>Binary: 101, 011, 111, 001, 110, 010, 100. Largest is 7 = 111, so 3 passes.</li>
<li>Bit 0: bucket 0: 6, 2, 4; bucket 1: 5, 3, 7, 1. List: 6 2 4 5 3 7 1.</li>
<li>Bit 1: bucket 0: 4, 5, 1; bucket 1: 6, 2, 3, 7. List: 4 5 1 6 2 3 7.</li>
<li>Bit 2: bucket 0: 1, 2, 3; bucket 1: 4, 5, 6, 7. List: 1 2 3 4 5 6 7.</li></ol>
<p class="ans">Answer: sorted after 3 passes of 2 buckets each. With $b = 2$ the digit is <code>(k &gt;&gt; p) &amp; 1</code>, a cheap shift and mask.</p></div>

<div class="wex"><p class="lab">Worked example 5</p>
<p class="q">Sort the words COW, DOG, SEA, RUG, ROW, MOB, BOX, TAB by LSD radix sort on letters (b = 26).</p>
<p class="sol">Solution</p>
<ol><li>Pass 1 on the 3rd letter: SEA, MOB, TAB, DOG, RUG, COW, ROW, BOX (A, B, B, G, G, W, W, X; ties keep input order).</li>
<li>Pass 2 on the 2nd letter: TAB, SEA, MOB, DOG, COW, ROW, BOX, RUG (A, E, O, O, O, O, O, U).</li>
<li>Pass 3 on the 1st letter: BOX, COW, DOG, MOB, ROW, RUG, SEA, TAB.</li></ol>
<p class="ans">Answer: BOX COW DOG MOB ROW RUG SEA TAB, in 3 passes of 26 buckets (checked in python3). For strings of length $L$ the time is $O(L(n + 26))$, Weiss's $O(NL)$ for fixed-length strings.</p></div>

<div class="wex"><p class="lab">Worked example 6</p>
<p class="q">The digit formula only works for non-negative keys. Sort $-5, 3, -12, 7, 0, -1, 12$.</p>
<p class="sol">Solution</p>
<ol><li>Add the offset $|\min| = 12$ to every key: 7, 15, 0, 19, 12, 11, 24.</li>
<li>Pass 1 (units): 0 11 12 24 15 7 19. Pass 2 (tens): 0 7 11 12 15 19 24.</li>
<li>Subtract 12: $-12, -5, -1, 0, 3, 7, 12$.</li></ol>
<p class="ans">Answer: $-12, -5, -1, 0, 3, 7, 12$. (Another way: sort negatives and non-negatives separately and reverse the negative part; for bytes, flip the sign bit.)</p></div>

<div class="tool"><p class="tt">Radix sort stepper <span>type non-negative integers, pick a base, then step through the passes</span></p>
<div class="row"><label>Keys <input data-x="keys" type="text" value="170, 45, 75, 90, 802, 24, 2, 66" style="width:300px"></label> <label>Base <select data-x="base"><option value="10">10 (decimal)</option><option value="2">2 (binary)</option><option value="8">8 (octal)</option><option value="16">16 (hex)</option></select></label></div>
<div class="row"><button class="btn p" data-x="next">Next pass</button><button class="btn" data-x="all">Run all</button><button class="btn" data-x="rs">Reset</button></div>
<div class="out" data-x="info"></div>
<div class="out" data-x="bk"></div>
<div class="out" data-x="log"></div>
</div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Starting with the most significant digit and then simply re-sorting the whole list by the next digit. That destroys the first pass; LSD order (units first) is what lets each pass be a plain stable sort.</li>
<li>Collecting a bucket in reverse (stack order) or scanning the counting pass left to right with <code>--count[d]</code>: the pass becomes unstable and the result is wrong.</li>
<li>Stopping too early: the number of passes is the number of digits of the <b>largest</b> key (802 needs 3), not of the first or smallest key.</li>
<li>Writing the complexity as $O(n)$ without conditions. It is $O(d(n + b))$; linear only when $d$ is a constant and $b = O(n)$.</li>
<li>Applying the digit formula to negative numbers ($-12 \bmod 10$ is negative in C). Shift by an offset first.</li>
<li>Saying radix sort "breaks" the $n \log n$ lower bound. That bound is for comparison sorts only.</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">LSD radix sort in one line</div><div class="bk">Stable sort on the units digit, then tens, then hundreds, ..., up to the most significant digit</div></div>
<div class="flip"><div class="fr">Digit used in pass p (base b)</div><div class="bk">$\lfloor k / b^{p-1} \rfloor \bmod b$</div></div>
<div class="flip"><div class="fr">Number of passes</div><div class="bk">$d$ = digits of the largest key, $\lfloor \log_b \max \rfloor + 1$</div></div>
<div class="flip"><div class="fr">Time and space</div><div class="bk">$O(d(n + b))$ time, $O(n + b)$ extra space; same in every case</div></div>
<div class="flip"><div class="fr">Why must each pass be stable?</div><div class="bk">Ties on the current digit must keep the order fixed by the lower digits</div></div>
<div class="flip"><div class="fr">Radix vs counting sort</div><div class="bk">Counting: $O(n + k)$, needs small range $k$. Radix: counting sort per digit, range can be huge</div></div>
<div class="flip"><div class="fr">Cubes example after pass 1</div><div class="bk">0 1 512 343 64 125 216 27 8 729</div></div>
<div class="flip"><div class="fr">Is radix sort a comparison sort?</div><div class="bk">No; the $\Omega(n \log n)$ comparison bound does not apply to it</div></div>
</div>
`,
  quiz: [
    {q: 'How many passes does LSD radix sort (base 10) need for 170, 45, 75, 90, 802, 24, 2, 66?', o: ['3', '8', '2', '10'], a: 0, w: 'The largest key 802 has 3 digits. 8 is the number of keys and 10 the number of buckets; after only 2 passes the list is 802 2 24 45 66 170 75 90, still unsorted.'},
    {q: 'After pass 1 of Weiss\'s cubes example (64, 8, 216, 512, 27, 729, 0, 1, 343, 125), the list starts:', o: ['0 1 512 343', '0 1 8 27', '64 8 216 512', '0 1 8 512'], a: 0, w: 'Pass 1 sorts on the units digit: 0, 1, 2 (512), 3 (343), ... 0 1 8 27 is the final sorted list; 0 1 8 512 is the list after pass 2.'},
    {q: 'In pass 2 (tens digit) of 170, 45, 75, 90, 802, 24, 2, 66, key 802 goes to bucket:', o: ['0', '8', '2', '80'], a: 0, w: 'floor(802 / 10) mod 10 = 80 mod 10 = 0. 2 is its units digit and 8 its hundreds digit.'},
    {q: 'Each pass of LSD radix sort must use a sorting method that is:', o: ['stable', 'in-place', 'comparison-based', 'recursive'], a: 0, w: 'Keys with equal current digits must keep the order produced by the earlier passes. In-place is not needed (buckets use extra space) and no comparisons are made.'},
    {q: 'The time complexity of LSD radix sort on n keys with d digits in base b is:', o: ['O(d(n + b))', 'O(n log n)', 'O(n + k) with k the largest key', 'O(n^2) in the worst case'], a: 0, w: 'Each of the d passes distributes n keys and scans b buckets. O(n + k) is plain counting sort; radix sort has no worse quadratic case.'},
    {q: 'Radix sort can beat the Omega(n log n) lower bound because:', o: ['it makes no key comparisons', 'it is stable', 'it uses recursion', 'the bound only holds for arrays'], a: 0, w: 'The lower bound is proved with a decision tree of comparisons. Stability is needed for correctness, not speed.'},
    {q: 'To sort a million 32-bit unsigned integers byte by byte (b = 256), radix sort needs:', o: ['4 passes', '32 passes', '10 passes', '256 passes'], a: 0, w: '32 bits = 4 bytes, one pass per byte. 32 passes is base 2 and 10 passes is base 10 (2^32 - 1 has 10 decimal digits).'},
    {q: 'n = 1000 keys between 0 and 999 999. Plain counting sort needs about how many steps?', o: ['about 1 000 000', 'about 6000', 'about 10 000', 'about 3300'], a: 0, w: 'Counting sort costs n + k = 1000 + 10^6. Radix base 10 needs 6(1000 + 10) = 6060 and base 100 needs 3300.'},
    {q: 'After the bucket distribution, the buckets are collected:', o: ['from bucket 0 to b - 1, each first-in first-out', 'from bucket b - 1 to 0', 'from bucket 0 to b - 1, each last-in first-out', 'in the order they were filled'], a: 0, w: 'Ascending bucket order gives ascending digits, and FIFO keeps ties stable. LIFO collection would reverse ties and break the sort.'},
    {q: 'Binary radix sort of 5, 3, 7, 1, 6, 2, 4: the list after the first pass (bit 0) is:', o: ['6 2 4 5 3 7 1', '1 2 3 4 5 6 7', '5 3 7 1 6 2 4', '4 5 1 6 2 3 7'], a: 0, w: 'Even numbers (bit 0 = 0) in input order: 6, 2, 4; then odd ones: 5, 3, 7, 1. 4 5 1 6 2 3 7 is the list after pass 2.'},
    {q: 'LSD radix sort of COW, DOG, SEA, RUG, ROW, MOB, BOX, TAB: the first word after pass 1 is:', o: ['SEA', 'BOX', 'TAB', 'COW'], a: 0, w: 'Pass 1 uses the last letter; SEA ends in A, the smallest. BOX is first only at the end; TAB is first after pass 2.'},
    {q: 'Spot the error: a counting pass places keys with out[--cnt[d]] = a[i] but loops i = 0 to n - 1. On 170, 45, 75, 90, 802, 24, 2, 66 the final output is:', o: ['90 75 66 45 24 2 170 802 (wrong)', '2 24 45 66 75 90 170 802', 'a run-time error', '802 170 90 75 66 45 24 2'], a: 0, w: 'Filling each digit block from its end while scanning left to right reverses ties, so every pass is unstable and the earlier passes are undone (checked in python3). The loop must run from n - 1 down to 0.'},
    {q: 'To sort -5, 3, -12, 7, 0, -1, 12 with the digit formula, first:', o: ['add 12 to every key', 'take absolute values', 'sort by the sign digit last', 'nothing; the formula works'], a: 0, w: 'Adding |min| = 12 makes all keys non-negative without changing their order; subtract it at the end. Absolute values would put -12 after 7. In C, -12 % 10 is -2, an invalid bucket.'},
    {q: 'Extra space used by LSD radix sort with counting passes is:', o: ['O(n + b)', 'O(1)', 'O(log n)', 'O(n log n)'], a: 0, w: 'An output array of n keys and a count array of b entries. The 2-D bucket array bucket[b][n] would even need O(bn).'}
  ],
  exam: [
    {q: 'Explain LSD radix sort. Sort 348, 143, 361, 423, 538, 128, 321, 543, 366 showing the contents of the buckets and the list after every pass. (10 marks)', m: 10, ans: String.raw`<p><b>Explanation (3 marks).</b> Use $b = 10$ queues. For each digit position from the units upwards: distribute every key to the bucket of that digit, then collect buckets 0 to 9 in order, each first-in first-out. The number of passes equals the number of digits of the largest key; each pass is stable.</p>
<p><b>Pass 1, units (2 marks).</b> 1: 361, 321. 3: 143, 423, 543. 6: 366. 8: 348, 538, 128. List: 361 321 143 423 543 366 348 538 128.</p>
<p><b>Pass 2, tens (2 marks).</b> 2: 321, 423, 128. 3: 538. 4: 143, 543, 348. 6: 361, 366. List: 321 423 128 538 143 543 348 361 366.</p>
<p><b>Pass 3, hundreds (2 marks).</b> 1: 128, 143. 3: 321, 348, 361, 366. 4: 423. 5: 538, 543. List: 128 143 321 348 361 366 423 538 543.</p>
<p><b>Complexity (1 mark).</b> $d = 3$ passes of $O(n + 10)$: $O(d(n + b))$.</p>`},
    {q: 'Write a C function for radix sort that uses a counting sort on each decimal digit. Show the count and prefix-sum arrays of the first pass for 170, 45, 75, 90, 802, 24, 2, 66 and the list after each pass. (10 marks)', m: 10, ans: String.raw`<p><b>Code (5 marks).</b> As in section 4: <code>count_pass</code> counts digits, converts counts to prefix sums, and places keys from <b>right to left</b> with <code>out[--cnt[d]] = a[i]</code>; <code>radix_sort</code> calls it for <code>exp</code> = 1, 10, 100, ... while <code>max / exp &gt; 0</code>.</p>
<p><b>First pass (3 marks).</b> Digits 0 5 5 0 2 4 2 6. Count (digits 0 to 9): 2 0 2 0 1 2 1 0 0 0. Prefix: 2 2 4 4 5 7 8 8 8 8. Placement right to left: 66 → 7, 2 → 3, 24 → 4, 802 → 2, 90 → 1, 75 → 6, 45 → 5, 170 → 0.</p>
<p><b>Lists (2 marks).</b> After units: 170 90 802 2 24 45 75 66. After tens: 802 2 24 45 66 170 75 90. After hundreds: 2 24 45 66 75 90 170 802 (the program's output).</p>`},
    {q: 'Derive the time and space complexity of LSD radix sort for n keys of d digits in base b. Under what condition is it linear? How should the base be chosen? (6 marks)', m: 6, ans: String.raw`<p><b>Time (2 marks).</b> One pass: distribute $n$ keys $O(n)$, initialise and scan $b$ buckets $O(b)$, collect $n$ keys $O(n)$: $O(n + b)$. With $d$ passes: $T = O(d(n + b))$, the same for best, average and worst case.</p>
<p><b>Space (1 mark).</b> $O(n + b)$: the queues (or output array) and $b$ counters.</p>
<p><b>Linear (1 mark).</b> If $d$ is a constant (fixed-length keys) and $b = O(n)$, $T = O(n)$.</p>
<p><b>Base (2 marks).</b> $d = \lfloor \log_b \max \rfloor + 1$ falls as $b$ grows, but each pass costs $n + b$; choose $b$ close to $n$ or a power of 2 such as 256. Example: 1000 keys below $10^6$: base 10 costs $6 \times 1010 = 6060$, base 100 costs $3 \times 1100 = 3300$.</p>`},
    {q: 'Compare counting sort and radix sort. For n = 1000 keys in the range 0 to 999 999, estimate the work of counting sort, radix sort with base 10 and base 100, and merge sort, and recommend a method. (8 marks)', m: 8, ans: String.raw`<p><b>Comparison (4 marks).</b> Counting sort: counts every key value, $O(n + k)$ time and space where $k$ is the range; stable; good for small ranges (marks 0 to 100). Radix sort: one stable counting sort per digit, $O(d(n + b))$, $O(n + b)$ space; works for large ranges with few digits. Neither compares keys; both need integer (or fixed-alphabet) keys.</p>
<p><b>Numbers (3 marks).</b> Counting: $1000 + 10^6 = 1\,001\,000$. Radix base 10: $6 \times 1010 = 6060$. Radix base 100: $3 \times 1100 = 3300$. Merge sort: $n \log_2 n \approx 9966$ comparisons.</p>
<p><b>Recommendation (1 mark).</b> Radix sort with base 100 (or 1000): the range is far too large for counting sort, and radix does fewer basic steps than merge sort.</p>`},
    {q: 'Prove that LSD radix sort sorts correctly, and show with the keys 21, 13, 11, 23 what happens if the second pass is not stable. Why is LSD preferred to MSD for this simple method? (6 marks)', m: 6, ans: String.raw`<p><b>Proof (3 marks).</b> Invariant: after pass $p$ the keys are sorted on their last $p$ digits. True for $p = 1$. In pass $p + 1$, keys with different digit $p + 1$ are ordered by that digit; keys with the same digit keep their previous order (stability), which by the invariant is correct on the last $p$ digits. After $d$ passes the keys are sorted on all digits.</p>
<p><b>Counter-example (2 marks).</b> Pass 1: 21 11 13 23. A stable pass 2 gives 11 13 21 23. A pass that reverses ties gives 13 11 23 21: wrong.</p>
<p><b>LSD vs MSD (1 mark).</b> MSD must sort each bucket separately (recursion, many small buckets); LSD sorts the whole array with the same simple pass $d$ times.</p>`},
    {q: 'Sort the words COW, DOG, SEA, RUG, ROW, MOB, BOX, TAB using LSD radix sort. Show the list after each pass and state the complexity for n strings of length L. (6 marks)', m: 6, ans: String.raw`<p><b>Pass 1, 3rd letter (2 marks).</b> SEA, MOB, TAB, DOG, RUG, COW, ROW, BOX.</p>
<p><b>Pass 2, 2nd letter (1.5 marks).</b> TAB, SEA, MOB, DOG, COW, ROW, BOX, RUG.</p>
<p><b>Pass 3, 1st letter (1.5 marks).</b> BOX, COW, DOG, MOB, ROW, RUG, SEA, TAB.</p>
<p><b>Complexity (1 mark).</b> $L$ passes with 26 buckets: $O(L(n + 26)) = O(nL)$.</p>`},
    {q: 'Radix sort as written works only for non-negative integers. Describe how to extend it to negative integers and sort -5, 3, -12, 7, 0, -1, 12. (5 marks)', m: 5, ans: String.raw`<p><b>Method (2 marks).</b> Add $|\min|$ to every key so the smallest becomes 0, radix sort, then subtract it again. (Alternatives: split into negatives and non-negatives, sort the absolute values of the negatives and reverse them; for binary keys flip the sign bit.)</p>
<p><b>Trace (3 marks).</b> Offset 12: 7, 15, 0, 19, 12, 11, 24. Units pass: 0 11 12 24 15 7 19. Tens pass: 0 7 11 12 15 19 24. Subtract 12: $-12, -5, -1, 0, 3, 7, 12$.</p>`}
  ],
  init: function (root) { (function (root) {
    var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
    var a, base, exp, pass, maxv, width, logs, done;
    function fmt(v, hiPos) {
      var s = v.toString(base); while (s.length < width) s = '0' + s;
      if (hiPos < 0) return s;
      var i = s.length - 1 - hiPos;
      return s.slice(0, i) + '<span class="hl-y">' + s.charAt(i) + '</span>' + s.slice(i + 1);
    }
    function reset() {
      base = parseInt(q('base').value, 10);
      var bad = [];
      a = q('keys').value.split(/[\s,;]+/).filter(function (x) { return x !== ''; }).map(function (x) {
        var v = parseInt(x, 10); if (isNaN(v) || v < 0) bad.push(x); return v; })
        .filter(function (v) { return !isNaN(v) && v >= 0; }).slice(0, 30);
      logs = []; pass = 0; exp = 1; done = false;
      if (bad.length) logs.push('Ignored (not a non-negative integer): ' + bad.join(', ') + '. For negative keys add an offset first (worked example 6).');
      if (!a.length) { a = [0]; }
      maxv = Math.max.apply(null, a);
      width = Math.max(1, maxv.toString(base).length);
      q('info').innerHTML = '<p>' + a.length + ' keys, base ' + base + ', largest key ' + maxv + ' = ' + fmt(maxv, -1) + ' in base ' + base + ': ' + width + ' pass' + (width > 1 ? 'es' : '') + ' needed.</p><p>Current list: ' + a.map(function (v) { return fmt(v, -1); }).join(' ') + '</p>';
      q('bk').innerHTML = '';
      showLog();
    }
    function step() {
      if (done) return false;
      var B = [], i, d;
      for (i = 0; i < base; i++) B.push([]);
      for (i = 0; i < a.length; i++) { d = Math.floor(a[i] / exp) % base; B[d].push(a[i]); }
      var pos = pass;
      var h = '<div class="tw"><table><tr><th>Bucket</th><th class="l">Keys (first in, first out)</th></tr>';
      for (i = 0; i < base; i++) if (B[i].length) h += '<tr><td>' + i.toString(base) + '</td><td class="l">' + B[i].map(function (v) { return fmt(v, pos); }).join(', ') + '</td></tr>';
      h += '</table></div>';
      a = []; for (i = 0; i < base; i++) a = a.concat(B[i]);
      pass++; exp *= base;
      logs.push('Pass ' + pass + ' (digit worth ' + (exp / base) + '): ' + a.map(function (v) { return fmt(v, -1); }).join(' '));
      if (pass >= width) { done = true; logs.push('Done after ' + pass + ' pass' + (pass > 1 ? 'es' : '') + ': ' + a.join(' ') + ' (decimal).'); }
      q('bk').innerHTML = '<p>Buckets of pass ' + pass + ' (highlighted digit):</p>' + h;
      return true;
    }
    function showLog() {
      q('log').innerHTML = logs.length ? '<ol>' + logs.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ol>' : '<p>Press Next pass.</p>';
    }
    q('next').addEventListener('click', function () { step(); showLog(); });
    q('all').addEventListener('click', function () { while (step()) {} showLog(); });
    q('rs').addEventListener('click', reset);
    q('base').addEventListener('change', reset);
    q('keys').addEventListener('change', reset);
    reset();
  })(root); }
});
