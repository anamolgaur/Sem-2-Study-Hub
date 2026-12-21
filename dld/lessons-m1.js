/* BAITE101 Module 1: Combinational circuits. Lessons m1-1 onward (engine format, colour v2). */

COURSE.lessons.push({
  id: 'm1-1',
  mod: 1,
  title: 'Digital logic and number systems',
  min: 40,
  hy: true,
  html: String.raw`
<p class="lead">Digital circuits store and process everything as 0s and 1s. Before you can design a single gate you need to move between decimal, binary, octal and hexadecimal quickly and without slips: it is the first question of almost every CAT-1.</p>

<h2>Introduction to digital logic</h2>
<p>An <b>analog</b> signal can take any value in a range (a microphone voltage, a temperature). A <b>digital</b> signal is allowed only a few discrete values. Almost all digital hardware uses just <b>two</b> values, called 0 and 1, because a transistor switch is easy to build in two reliable states: OFF and ON.</p>
<svg viewBox="0 0 520 190" class="fig" role="img" aria-label="Analog signal versus digital signal with logic levels"><text x="130" y="18" class="t-blue" font-size="13" text-anchor="middle" font-weight="600">Analog: any value</text><text x="390" y="18" class="t-green" font-size="13" text-anchor="middle" font-weight="600">Digital: two levels</text><path d="M20,160 L240,160" stroke="currentColor" fill="none" stroke-width="1.6"/><path d="M20,160 L20,35" stroke="currentColor" fill="none" stroke-width="1.6"/><text x="242" y="174" class="t-mute" font-size="11" text-anchor="end">t</text><path d="M280,160 L500,160" stroke="currentColor" fill="none" stroke-width="1.6"/><path d="M280,160 L280,35" stroke="currentColor" fill="none" stroke-width="1.6"/><text x="502" y="174" class="t-mute" font-size="11" text-anchor="end">t</text><path d="M20,100 L22.2,95.3 L24.4,90.6 L26.6,86.1 L28.8,81.6 L31,77.3 L33.2,73.2 L35.4,69.4 L37.6,65.8 L39.8,62.5 L42,59.5 L44.2,57 L46.4,54.8 L48.6,53 L50.8,51.6 L53,50.6 L55.2,50.1 L57.4,50 L59.6,50.4 L61.8,51.2 L64,52.4 L66.2,54.1 L68.4,56.2 L70.6,58.6 L72.8,61.5 L75,64.6 L77.2,68.1 L79.4,71.9 L81.6,75.9 L83.8,80.1 L86,84.5 L88.2,89.1 L90.4,93.7 L92.6,98.4 L94.8,103.1 L97,107.8 L99.2,112.4 L101.4,116.9 L103.6,121.3 L105.8,125.5 L108,129.4 L110.2,133.1 L112.4,136.4 L114.6,139.5 L116.8,142.2 L119,144.6 L121.2,146.5 L123.4,148 L125.6,149.1 L127.8,149.8 L130,150 L132.2,149.8 L134.4,149.1 L136.6,148 L138.8,146.5 L141,144.6 L143.2,142.2 L145.4,139.5 L147.6,136.4 L149.8,133.1 L152,129.4 L154.2,125.5 L156.4,121.3 L158.6,116.9 L160.8,112.4 L163,107.8 L165.2,103.1 L167.4,98.4 L169.6,93.7 L171.8,89.1 L174,84.5 L176.2,80.1 L178.4,75.9 L180.6,71.9 L182.8,68.1 L185,64.6 L187.2,61.5 L189.4,58.6 L191.6,56.2 L193.8,54.1 L196,52.4 L198.2,51.2 L200.4,50.4 L202.6,50 L204.8,50.1 L207,50.6 L209.2,51.6 L211.4,53 L213.6,54.8 L215.8,57 L218,59.5 L220.2,62.5 L222.4,65.8 L224.6,69.4 L226.8,73.2 L229,77.3 L231.2,81.6 L233.4,86.1 L235.6,90.6 L237.8,95.3 L240,100" class="s-blue" fill="none" stroke-width="2.2"/><path d="M280,140 L300,140 L300,60 L340,60 L340,140 L360,140 L360,60 L420,60 L420,140 L450,140 L450,60 L462,60" class="s-green" fill="none" stroke-width="2.4"/><rect x="472" y="52" width="40" height="16" rx="3" class="s-green f-green" stroke-width="1"/><text x="492" y="64" class="t-green" font-size="9" text-anchor="middle">1 HIGH</text><rect x="472" y="132" width="40" height="16" rx="3" class="s-red f-red" stroke-width="1"/><text x="492" y="144" class="t-red" font-size="9" text-anchor="middle">0 LOW</text><text x="390" y="184" class="t-mute" font-size="10" text-anchor="middle">small noise cannot turn a 0 into a 1</text></svg>
<div class="cards">
<div class="card2 green"><b>Why two levels?</b>A voltage band (for example 0 to 0.8 V) means 0 and another band (2 to 5 V) means 1. A little noise does not move a signal out of its band, so digital data can be copied and stored without errors.</div>
<div class="card2 blue"><b>Bit, nibble, byte, word</b>One binary digit is a <b>bit</b>. 4 bits make a <b>nibble</b> (one hex digit), 8 bits a <b>byte</b>. A <b>word</b> is what the processor handles at once (16, 32 or 64 bits).</div>
<div class="card2 purple"><b>Positive logic</b>HIGH voltage = 1, LOW = 0. This is the convention used everywhere in your course unless a question says otherwise.</div>
</div>
<div class="box def"><p class="t">Definition</p><p>A <b>digital system</b> processes discrete information. A <b>logic circuit</b> is built from gates whose inputs and outputs are binary. A circuit is <b>combinational</b> (this module) if its outputs depend only on the present inputs, and <b>sequential</b> (Module 2) if it also remembers past inputs.</p></div>

<h2>Positional number systems</h2>
<p>A number is a string of digits. The <b>base</b> or <b>radix</b> $r$ says how many different digits exist, and each position has a <b>weight</b> that is a power of $r$. Positions to the left of the radix point have weights $r^0, r^1, r^2,\dots$; positions to the right have $r^{-1}, r^{-2},\dots$</p>
<div class="box formula"><p class="t">Formula: value of a number in base r</p>
$$(d_{n-1}\dots d_1 d_0\,.\,d_{-1}d_{-2}\dots d_{-m})_r=\sum_{i=-m}^{n-1} d_i\,r^{\,i}$$
<p>Each digit must satisfy $0\le d_i\le r-1$. So base 8 has no digit 8, and base 2 has only 0 and 1.</p></div>
<svg viewBox="0 0 520 150" class="fig" role="img" aria-label="Place values of the binary number 1011.01"><rect x="20" y="30" width="62" height="46" rx="6" class="s-purple f-purple" stroke-width="1.6"/><text x="51" y="62" class="t-purple" font-size="22" text-anchor="middle" font-weight="600">1</text><text x="51" y="96" class="t-purple" font-size="11" text-anchor="middle">2^3=8</text><rect x="90" y="30" width="62" height="46" rx="6" class="s-purple f-purple" stroke-width="1.6"/><text x="121" y="62" class="t-purple" font-size="22" text-anchor="middle" font-weight="600">0</text><text x="121" y="96" class="t-purple" font-size="11" text-anchor="middle">2^2=4</text><rect x="160" y="30" width="62" height="46" rx="6" class="s-purple f-purple" stroke-width="1.6"/><text x="191" y="62" class="t-purple" font-size="22" text-anchor="middle" font-weight="600">1</text><text x="191" y="96" class="t-purple" font-size="11" text-anchor="middle">2^1=2</text><rect x="230" y="30" width="62" height="46" rx="6" class="s-purple f-purple" stroke-width="1.6"/><text x="261" y="62" class="t-purple" font-size="22" text-anchor="middle" font-weight="600">1</text><text x="261" y="96" class="t-purple" font-size="11" text-anchor="middle">2^0=1</text><text x="308" y="62" class="t-red" font-size="30" text-anchor="middle" font-weight="600">.</text><rect x="320" y="30" width="62" height="46" rx="6" class="s-teal f-teal" stroke-width="1.6"/><text x="351" y="62" class="t-teal" font-size="22" text-anchor="middle" font-weight="600">0</text><text x="351" y="96" class="t-teal" font-size="11" text-anchor="middle">2^-1=0.5</text><rect x="390" y="30" width="62" height="46" rx="6" class="s-teal f-teal" stroke-width="1.6"/><text x="421" y="62" class="t-teal" font-size="22" text-anchor="middle" font-weight="600">1</text><text x="421" y="96" class="t-teal" font-size="11" text-anchor="middle">2^-2=0.25</text><text x="260" y="130" class="t-acc" font-size="14" text-anchor="middle" font-weight="600">Value = 8 + 0 + 2 + 1 + 0 + 0.25 = 11.25</text></svg>
<div class="tw"><table><tr><th>System</th><th>Base</th><th>Digits</th><th class="l">Bits per digit</th><th class="l">Used for</th></tr>
<tr><td class="b">Decimal</td><td>10</td><td>0 to 9</td><td class="l">not a whole number of bits</td><td class="l">people</td></tr>
<tr><td class="g">Binary</td><td>2</td><td>0, 1</td><td class="l">1</td><td class="l">hardware</td></tr>
<tr><td class="p">Octal</td><td>8</td><td>0 to 7</td><td class="l">3</td><td class="l">short way to write binary</td></tr>
<tr><td class="y">Hexadecimal</td><td>16</td><td>0 to 9, A to F</td><td class="l">4</td><td class="l">memory addresses, machine code</td></tr></table></div>
<p>In hex, $\mathrm{A}=10$, $\mathrm{B}=11$, $\mathrm{C}=12$, $\mathrm{D}=13$, $\mathrm{E}=14$, $\mathrm{F}=15$. Learn the counting table from your slides once; you will use it in every conversion.</p>
<div class="tw"><table><tr><th>Decimal</th><th>Binary</th><th>Octal</th><th>Hex</th><th></th><th>Decimal</th><th>Binary</th><th>Octal</th><th>Hex</th></tr>
<tr><td>0</td><td>0000</td><td>0</td><td>0</td><td></td><td>8</td><td>1000</td><td>10</td><td>8</td></tr>
<tr><td>1</td><td>0001</td><td>1</td><td>1</td><td></td><td>9</td><td>1001</td><td>11</td><td>9</td></tr>
<tr><td>2</td><td>0010</td><td>2</td><td>2</td><td></td><td>10</td><td>1010</td><td>12</td><td>A</td></tr>
<tr><td>3</td><td>0011</td><td>3</td><td>3</td><td></td><td>11</td><td>1011</td><td>13</td><td>B</td></tr>
<tr><td>4</td><td>0100</td><td>4</td><td>4</td><td></td><td>12</td><td>1100</td><td>14</td><td>C</td></tr>
<tr><td>5</td><td>0101</td><td>5</td><td>5</td><td></td><td>13</td><td>1101</td><td>15</td><td>D</td></tr>
<tr><td>6</td><td>0110</td><td>6</td><td>6</td><td></td><td>14</td><td>1110</td><td>16</td><td>E</td></tr>
<tr><td>7</td><td>0111</td><td>7</td><td>7</td><td></td><td>15</td><td>1111</td><td>17</td><td>F</td></tr></table></div>
<p>A quick check from your slides: $25_{10}=11001_2=31_8=19_{16}$.</p>
<div class="box formula"><p class="t">Range of n digits</p>
<p>With $n$ digits in base $r$ you can write $r^n$ different values, from $0$ to $r^n-1$. So $n$ bits give $0$ to $2^n-1$ (8 bits: 0 to 255). To store a decimal value $N$ you need $n=\lceil\log_2(N+1)\rceil$ bits. In computing, $2^{10}=1024$ is called kilo, $2^{20}$ mega and $2^{30}$ giga.</p></div>

<h2>The conversion map</h2>
<svg viewBox="0 0 520 250" class="fig" role="img" aria-label="Map of conversion methods between decimal, binary, octal and hexadecimal"><rect x="200" y="14" width="120" height="40" rx="6" class="s-blue f-blue" stroke-width="1.6"/><text x="260" y="38" class="t-blue" font-size="12" text-anchor="middle" font-weight="600">Decimal (10)</text><rect x="200" y="190" width="120" height="40" rx="6" class="s-green f-green" stroke-width="1.6"/><text x="260" y="214" class="t-green" font-size="12" text-anchor="middle" font-weight="600">Binary (2)</text><rect x="20" y="102" width="120" height="40" rx="6" class="s-purple f-purple" stroke-width="1.6"/><text x="80" y="126" class="t-purple" font-size="12" text-anchor="middle" font-weight="600">Octal (8)</text><rect x="380" y="102" width="120" height="40" rx="6" class="s-teal f-teal" stroke-width="1.6"/><text x="440" y="126" class="t-teal" font-size="12" text-anchor="middle" font-weight="600">Hex (16)</text><path d="M230,54 L230,190" class="s-amber" fill="none" stroke-width="2"/><path d="M290,54 L290,190" class="s-blue" fill="none" stroke-width="2"/><text x="225" y="84" class="t-amber" font-size="10" text-anchor="end">integer: divide by 2</text><text x="225" y="98" class="t-amber" font-size="10" text-anchor="end">fraction: multiply by 2</text><text x="296" y="84" class="t-blue" font-size="10" text-anchor="start">add digit × 2ⁱ</text><text x="296" y="98" class="t-blue" font-size="10" text-anchor="start">(place values)</text><path d="M80,142 L80,210 L200,210" class="s-purple" fill="none" stroke-width="2"/><text x="84" y="176" class="t-purple" font-size="10" text-anchor="start">3 bits per digit</text><path d="M440,142 L440,210 L320,210" class="s-teal" fill="none" stroke-width="2"/><text x="436" y="176" class="t-teal" font-size="10" text-anchor="end">4 bits per digit</text><path d="M140,102 L200,46" class="s-gray" fill="none" stroke-width="1.4" stroke-dasharray="4 3"/><path d="M380,102 L320,46" class="s-gray" fill="none" stroke-width="1.4" stroke-dasharray="4 3"/><text x="110" y="64" class="t-mute" font-size="10" text-anchor="start">÷8 or × 8ⁱ</text><text x="410" y="64" class="t-mute" font-size="10" text-anchor="end">÷16 or × 16ⁱ</text><path d="M140,132 L380,132" class="s-gray" fill="none" stroke-width="1.4" stroke-dasharray="4 3"/><text x="260" y="150" class="t-mute" font-size="10" text-anchor="middle">octal ↔ hex: go through binary</text></svg>
<p>There are only three methods. Everything else is a combination of them.</p>
<div class="cards">
<div class="card2 blue"><b>1. Any base to decimal</b>Multiply each digit by its weight and add (the formula above).</div>
<div class="card2 amber"><b>2. Decimal to any base</b>Integer part: repeated <b>division</b> by $r$, remainders read <b>bottom to top</b>. Fraction part: repeated <b>multiplication</b> by $r$, integer parts read <b>top to bottom</b>.</div>
<div class="card2 green"><b>3. Binary to octal / hex</b>Group bits from the radix point: 3 bits per octal digit, 4 per hex digit. Pad with zeros on the outside only.</div>
</div>

<h3>Method 1: any base to decimal</h3>
<p>From your slides: $101011_2=1\cdot2^5+0\cdot2^4+1\cdot2^3+0\cdot2^2+1\cdot2^1+1\cdot2^0=32+8+2+1=43_{10}$.</p>
<p>Fractions work the same way with negative powers: $10.1011_2=2+0.5+0.125+0.0625=2.6875_{10}$.</p>

<h3>Method 2: decimal to any base</h3>
<p>Why division works: if $N=d_k r^k+\dots+d_1 r+d_0$, then dividing by $r$ leaves remainder $d_0$ (the least significant digit). Divide the quotient again to get $d_1$, and so on. That is why the <b>first</b> remainder is the <b>LSB</b> and you read upward. For a fraction $F=d_{-1}r^{-1}+d_{-2}r^{-2}+\dots$, multiplying by $r$ moves $d_{-1}$ to the left of the point, so the <b>first</b> integer part is the digit nearest the point.</p>
<div class="steps">
<div class="st"><b>Step 1 (integer part of 125.47 to binary).</b> $125\div2=62$ r $1$; $62\div2=31$ r $0$; $31\div2=15$ r $1$; $15\div2=7$ r $1$; $7\div2=3$ r $1$; $3\div2=1$ r $1$; $1\div2=0$ r $1$.</div>
<div class="st"><b>Step 2.</b> Read the remainders from the last one up: $125_{10}=1111101_2$. Check: $64+32+16+8+4+1=125$.</div>
<div class="st"><b>Step 3 (fraction 0.47).</b> $0.47\times2=0.94$ (0); $0.94\times2=1.88$ (1); $0.88\times2=1.76$ (1); $0.76\times2=1.52$ (1); $0.52\times2=1.04$ (1).</div>
<div class="st"><b>Step 4.</b> Read the integer parts from the top down: $0.01111\dots$ The fraction never reaches 0, so stop after the places you need (here 5).</div>
<div class="st"><b>Step 5.</b> Combine: $125.47_{10}\approx1111101.01111_2$.</div>
</div>
<div class="box danger"><p class="t">Slide check</p><p>Your Number system slides write $0.52\times2=1.14$. The correct product is $1.04$. The bit (1) and the final answer $1111101.01111_2$ on the slide are still right.</p></div>

<h3>Method 3: binary, octal and hex shortcuts</h3>
<p>Because $8=2^3$ and $16=2^4$, one octal digit is exactly 3 bits and one hex digit exactly 4 bits. Group from the radix point outward.</p>
<svg viewBox="0 0 560 210" class="fig" role="img" aria-label="Grouping bits in threes for octal and fours for hex, starting at the binary point"><text x="14" y="24" class="t-purple" font-size="12" text-anchor="start" font-weight="600">Binary 1011010111.1101101 grouped in 3s (octal)</text><rect x="14" y="40" width="25" height="30" rx="5" class="s-purple f-purple" stroke-width="1.6"/><text x="26.5" y="60" class="t-purple" font-size="13" text-anchor="middle" font-weight="600">1</text><text x="26.5" y="88" class="t-acc" font-size="14" text-anchor="middle" font-weight="600">1</text><rect x="45" y="40" width="47" height="30" rx="5" class="s-purple f-purple" stroke-width="1.6"/><text x="68.5" y="60" class="t-purple" font-size="13" text-anchor="middle" font-weight="600">011</text><text x="68.5" y="88" class="t-acc" font-size="14" text-anchor="middle" font-weight="600">3</text><rect x="98" y="40" width="47" height="30" rx="5" class="s-purple f-purple" stroke-width="1.6"/><text x="121.5" y="60" class="t-purple" font-size="13" text-anchor="middle" font-weight="600">010</text><text x="121.5" y="88" class="t-acc" font-size="14" text-anchor="middle" font-weight="600">2</text><rect x="151" y="40" width="47" height="30" rx="5" class="s-purple f-purple" stroke-width="1.6"/><text x="174.5" y="60" class="t-purple" font-size="13" text-anchor="middle" font-weight="600">111</text><text x="174.5" y="88" class="t-acc" font-size="14" text-anchor="middle" font-weight="600">7</text><text x="210" y="62" class="t-red" font-size="24" text-anchor="middle" font-weight="600">.</text><rect x="220" y="40" width="47" height="30" rx="5" class="s-purple f-purple" stroke-width="1.6"/><text x="243.5" y="60" class="t-purple" font-size="13" text-anchor="middle" font-weight="600">110</text><text x="243.5" y="88" class="t-acc" font-size="14" text-anchor="middle" font-weight="600">6</text><rect x="273" y="40" width="47" height="30" rx="5" class="s-purple f-purple" stroke-width="1.6"/><text x="296.5" y="60" class="t-purple" font-size="13" text-anchor="middle" font-weight="600">110</text><text x="296.5" y="88" class="t-acc" font-size="14" text-anchor="middle" font-weight="600">6</text><rect x="326" y="40" width="47" height="30" rx="5" class="s-purple f-purple" stroke-width="1.6"/><text x="349.5" y="60" class="t-purple" font-size="13" text-anchor="middle" font-weight="600">100</text><text x="349.5" y="88" class="t-acc" font-size="14" text-anchor="middle" font-weight="600">4</text><text x="399" y="88" class="t-acc" font-size="13" text-anchor="start" font-weight="600">= 1327.664 (base 8)</text><text x="14" y="122" class="t-teal" font-size="12" text-anchor="start" font-weight="600">Same number grouped in 4s (hex): pad with 0s on the OUTSIDE</text><rect x="14" y="138" width="58" height="30" rx="5" class="s-teal f-teal" stroke-width="1.6"/><text x="43" y="158" class="t-teal" font-size="13" text-anchor="middle" font-weight="600">0010</text><text x="43" y="186" class="t-acc" font-size="14" text-anchor="middle" font-weight="600">2</text><rect x="78" y="138" width="58" height="30" rx="5" class="s-teal f-teal" stroke-width="1.6"/><text x="107" y="158" class="t-teal" font-size="13" text-anchor="middle" font-weight="600">1101</text><text x="107" y="186" class="t-acc" font-size="14" text-anchor="middle" font-weight="600">D</text><rect x="142" y="138" width="58" height="30" rx="5" class="s-teal f-teal" stroke-width="1.6"/><text x="171" y="158" class="t-teal" font-size="13" text-anchor="middle" font-weight="600">0111</text><text x="171" y="186" class="t-acc" font-size="14" text-anchor="middle" font-weight="600">7</text><text x="212" y="160" class="t-red" font-size="24" text-anchor="middle" font-weight="600">.</text><rect x="222" y="138" width="58" height="30" rx="5" class="s-teal f-teal" stroke-width="1.6"/><text x="251" y="158" class="t-teal" font-size="13" text-anchor="middle" font-weight="600">1101</text><text x="251" y="186" class="t-acc" font-size="14" text-anchor="middle" font-weight="600">D</text><rect x="286" y="138" width="58" height="30" rx="5" class="s-teal f-teal" stroke-width="1.6"/><text x="315" y="158" class="t-teal" font-size="13" text-anchor="middle" font-weight="600">1010</text><text x="315" y="186" class="t-acc" font-size="14" text-anchor="middle" font-weight="600">A</text><text x="370" y="186" class="t-acc" font-size="13" text-anchor="start" font-weight="600">= 2D7.DA (base 16)</text><text x="550" y="204" class="t-red" font-size="10" text-anchor="end">added 0s: 00 on the left, 0 on the right</text></svg>
<p>Octal to hex (or hex to octal) goes through binary: expand each digit to bits, then regroup.</p>

<div class="wex"><p class="lab">Worked example 1 (from your class slides)</p>
<p class="q">Convert $1234.16_{10}$ to octal and $1234.12_{10}$ to hexadecimal (5 and 4 fraction places).</p>
<p class="sol">Solution</p>
<ol><li>$1234\div8=154$ r $2$; $154\div8=19$ r $2$; $19\div8=2$ r $3$; $2\div8=0$ r $2$. Bottom to top: $2322_8$.</li>
<li>$0.16\times8=1.28$ (1); $0.28\times8=2.24$ (2); $0.24\times8=1.92$ (1); $0.92\times8=7.36$ (7); $0.36\times8=2.88$ (2). Top to bottom: $.12172$.</li>
<li>$1234\div16=77$ r $2$; $77\div16=4$ r $13=\mathrm{D}$; $4\div16=0$ r $4$. So $4\mathrm{D}2_{16}$.</li>
<li>$0.12\times16=1.92$ (1); $0.92\times16=14.72$ (E); $0.72\times16=11.52$ (B); $0.52\times16=8.32$ (8).</li></ol>
<p class="ans">Answer: $1234.16_{10}\approx2322.12172_8$ and $1234.12_{10}\approx4\mathrm{D}2.1\mathrm{EB}8_{16}$.</p></div>

<div class="wex"><p class="lab">Worked example 2 (CAT-1 B1 2025-26, Q1a, 4 marks)</p>
<p class="q">Convert $132478.235_{10}$ to octal and hexadecimal number systems.</p>
<p class="sol">Solution</p>
<ol><li>Octal, integer: $132478\div8=16559$ r $6$; $16559\div8=2069$ r $7$; $2069\div8=258$ r $5$; $258\div8=32$ r $2$; $32\div8=4$ r $0$; $4\div8=0$ r $4$. Read upward: $402576_8$.</li>
<li>Octal, fraction: $0.235\times8=1.88$ (1); $0.88\times8=7.04$ (7); $0.04\times8=0.32$ (0); $0.32\times8=2.56$ (2); $0.56\times8=4.48$ (4); $0.48\times8=3.84$ (3). Read downward: $.170243$.</li>
<li>Hex, integer: $132478\div16=8279$ r $14$ (E); $8279\div16=517$ r $7$; $517\div16=32$ r $5$; $32\div16=2$ r $0$; $2\div16=0$ r $2$. Read upward: $2057\mathrm{E}_{16}$.</li>
<li>Hex, fraction: $0.235\times16=3.76$ (3); $0.76\times16=12.16$ (C); $0.16\times16=2.56$ (2); $0.56\times16=8.96$ (8); $0.96\times16=15.36$ (F); $0.36\times16=5.76$ (5).</li>
<li>Cross-check: $2057\mathrm{E}_{16}=0010\,0000\,0101\,0111\,1110_2$, regrouped in threes $100\,000\,101\,011\,111\,110=402576_8$. Both agree.</li></ol>
<p class="ans">Answer: $132478.235_{10}\approx402576.170243_8\approx2057\mathrm{E}.3\mathrm{C}28\mathrm{F}5_{16}$ (6 places; the fraction does not terminate, so say how many places you kept).</p></div>

<div class="wex"><p class="lab">Worked example 3 (from your class slides)</p>
<p class="q">Convert $1010111011.110001111_2$ to hexadecimal, $1076_8$ to hexadecimal and $1\mathrm{F}0\mathrm{C}_{16}$ to octal.</p>
<p class="sol">Solution</p>
<ol><li>Groups of four from the point: $0010\;1011\;1011\,.\,1100\;0111\;1000$ gives $2\,\mathrm{B}\,\mathrm{B}\,.\,\mathrm{C}\,7\,8$. So $2\mathrm{BB.C}78_{16}$ (two 0s added on the left, three on the right).</li>
<li>$1076_8$: $001\,000\,111\,110$, regrouped in fours $0010\,0011\,1110=23\mathrm{E}_{16}$.</li>
<li>$1\mathrm{F}0\mathrm{C}_{16}$: $0001\,1111\,0000\,1100$, regrouped in threes $001\,111\,100\,001\,100=17414_8$.</li></ol>
<p class="ans">Answer: $2\mathrm{BB.C}78_{16}$, $23\mathrm{E}_{16}$, $17414_8$.</p></div>

<div class="wex"><p class="lab">Worked example 4 (from your class slides)</p>
<p class="q">Convert $724.123_8$ and $\mathrm{ABC.1A}_{16}$ to decimal.</p>
<p class="sol">Solution</p>
<ol><li>$724_8=7\cdot64+2\cdot8+4=448+16+4=468$.</li>
<li>$.123_8=1\cdot8^{-1}+2\cdot8^{-2}+3\cdot8^{-3}=0.125+0.03125+0.005859375=0.162109375$.</li>
<li>$\mathrm{ABC}_{16}=10\cdot256+11\cdot16+12=2560+176+12=2748$.</li>
<li>$.1\mathrm{A}_{16}=1\cdot16^{-1}+10\cdot16^{-2}=0.0625+0.0390625=0.1015625$.</li></ol>
<p class="ans">Answer: $724.123_8=468.162109375_{10}$ and $\mathrm{ABC.1A}_{16}=2748.1015625_{10}$ (both exact, because every octal or hex fraction terminates in decimal).</p></div>

<div class="wex"><p class="lab">Worked example 5 (slide exercise, harder)</p>
<p class="q">Fill in: $29.8_{10}$ in binary, octal and hex; $101.1101_2$, $3.07_8$ and $\mathrm{C}.82_{16}$ in the other three bases.</p>
<p class="sol">Solution</p>
<ol><li>$29=11101_2$. $0.8\times2$ gives $1.6,1.2,0.4,0.8,1.6,\dots$, so $0.8=0.110011\dots_2$ (repeats $1100$). $29.8\approx11101.110011_2$.</li>
<li>Group: $011\,101.110\,011=35.63\dots_8$ and $0001\,1101.1100\,1100=1\mathrm{D.CC}\dots_{16}$.</li>
<li>$101.1101_2=5+0.5+0.25+0.0625=5.8125_{10}$; groups give $5.64_8$ and $5.\mathrm{D}_{16}$.</li>
<li>$3.07_8=3+7/64=3.109375_{10}$; binary $11.000111_2$; hex $3.1\mathrm{C}_{16}$.</li>
<li>$\mathrm{C}.82_{16}=12+8/16+2/256=12.5078125_{10}$; binary $1100.10000010_2$; octal $14.404_8$.</li></ol>
<p class="ans">Answer: matches the slide table: $29.8\to11101.110011\dots,\;35.63\dots,\;1\mathrm{D.CC}\dots$; $5.8125,\,5.64,\,5.\mathrm{D}$; $3.109375,\,11.000111,\,3.1\mathrm{C}$; $12.5078125,\,1100.1000001,\,14.404$.</p></div>

<div class="tool" data-tool="conv"><p class="tt">Base converter <span>type a number, see every base and the working</span></p>
<div class="row"><input data-x="in" value="132478.235" size="16" aria-label="number"><label>from base <select data-x="from"><option>10</option><option>2</option><option>8</option><option>16</option></select></label><label>show working to base <select data-x="to"><option>8</option><option>2</option><option>16</option><option>10</option></select></label></div>
<div class="row"><button type="button" class="btn" data-p="132478.235|10|8">CAT-1 B1 Q1a</button><button type="button" class="btn" data-p="125.47|10|2">125.47 to binary</button><button type="button" class="btn" data-p="ABC.1A|16|10">ABC.1A to decimal</button><button type="button" class="btn" data-p="1F0C|16|8">1F0C to octal</button></div>
<div class="out" data-x="all"></div><div data-x="steps"></div></div>

<div class="box warn"><p class="t">Common mistakes</p><ul>
<li>Reading the division remainders top to bottom. The first remainder is the <b>LSB</b>.</li>
<li>Reading the fraction digits bottom to top. The first integer part is the digit <b>nearest the point</b>.</li>
<li>Padding with zeros on the wrong side: $1.1_2$ in octal is $001.100=1.4_8$, not $1.1_8$.</li>
<li>Writing 10 to 15 as two digits in hex ($\mathrm{E}$, not 14) and forgetting that octal has no digit 8 or 9.</li>
<li>Giving a non-terminating fraction without saying how many places you kept.</li></ul></div>
<div class="box tip"><p class="t">Exam tip</p><p>For octal and hex of a big decimal number, do one by division and get the other through binary as a cross-check (as in worked example 2). It costs one line and catches slips. Show every division line: CAT marking gives most of the marks to the working.</p></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Value of $(d\dots)_r$</div><div class="bk">$\sum d_i r^i$ with negative $i$ after the point</div></div>
<div class="flip"><div class="fr">Decimal integer to base $r$</div><div class="bk">Divide by $r$ repeatedly; remainders read bottom to top</div></div>
<div class="flip"><div class="fr">Decimal fraction to base $r$</div><div class="bk">Multiply by $r$ repeatedly; integer parts read top to bottom</div></div>
<div class="flip"><div class="fr">Bits per octal / hex digit</div><div class="bk">3 and 4</div></div>
<div class="flip"><div class="fr">$\mathrm{D}_{16}$ in binary</div><div class="bk">1101 (13)</div></div>
<div class="flip"><div class="fr">Largest 8-bit unsigned value</div><div class="bk">$2^8-1=255$</div></div>
<div class="flip"><div class="fr">$132478_{10}$ in octal</div><div class="bk">$402576_8$</div></div>
<div class="flip"><div class="fr">$1076_8$ in hex</div><div class="bk">$23\mathrm{E}_{16}$</div></div>
</div>
`,
  quiz: [
    {q: String.raw`What is $101011_2$ in decimal?`, o: ['41', '43', '45', '53'], a: 1, w: String.raw`$32+8+2+1=43$.`},
    {q: String.raw`When converting a decimal integer to binary by repeated division, the first remainder is`, o: ['the MSB', 'the LSB', 'always 1', 'discarded'], a: 1, w: 'Dividing by 2 leaves the units bit as the remainder, so the first remainder is the least significant bit.'},
    {q: String.raw`$0.625_{10}$ in binary is`, o: ['0.011', '0.101', '0.110', '0.1001'], a: 1, w: String.raw`$0.625\times2=1.25$ (1), $0.25\times2=0.5$ (0), $0.5\times2=1.0$ (1): $0.101$.`},
    {q: String.raw`$1076_8$ in hexadecimal is`, o: ['23E', '43E', '23C', '1F6'], a: 0, w: String.raw`$001\,000\,111\,110$ regrouped in fours is $0010\,0011\,1110=23\mathrm{E}$.`},
    {q: String.raw`Which is NOT a valid octal number?`, o: ['7770', '1001', '1280', '0'], a: 2, w: 'Octal digits are 0 to 7, so 8 cannot appear.'},
    {q: String.raw`$\mathrm{2F}_{16}$ in decimal is`, o: ['37', '45', '47', '215'], a: 2, w: String.raw`$2\times16+15=47$.`},
    {q: String.raw`How many bits are needed to represent decimal 1000 in unsigned binary?`, o: ['9', '10', '11', '12'], a: 1, w: String.raw`$2^9=512\le1000<1024=2^{10}$, so 10 bits.`},
    {q: String.raw`$110.01_2$ to octal is`, o: ['6.1', '6.2', '3.01', '6.01'], a: 1, w: String.raw`$110=6$; the fraction $.01$ padded on the right is $.010=2$. So $6.2_8$.`},
    {q: String.raw`The decimal fraction $0.1$ in binary is`, o: ['exactly 0.1', 'exactly 0.0001', 'a repeating fraction 0.000110011...', 'exactly 0.00011'], a: 2, w: String.raw`$0.1\times2=0.2,0.4,0.8,1.6,1.2,0.4,\dots$ gives $0.0\overline{0011}$, which never ends.`},
    {q: String.raw`Which fraction always terminates when converted to decimal?`, o: ['any binary fraction', 'any decimal fraction converted to binary', 'any decimal fraction converted to octal', 'none of these'], a: 0, w: String.raw`$2^{-k}=5^k/10^k$ is a finite decimal, so every binary (and octal and hex) fraction terminates in decimal. The reverse is not true.`},
    {q: String.raw`$132478_{10}$ in hexadecimal (CAT-1 B1 Q1a) is`, o: ['2057E', '205E7', 'E7502', '20F7E'], a: 0, w: String.raw`Remainders on division by 16 are 14, 7, 5, 0, 2; read upward: $2057\mathrm{E}$.`},
    {q: String.raw`Spot the error: "$0.52\times2=1.14$, so the bit is 1".`, o: ['the bit should be 0', 'the product is 1.04; the bit 1 is right', 'the product is 0.104', 'nothing is wrong'], a: 1, w: 'This is the slip in the slide. The product is 1.04 and the next fraction is 0.04, but the bit written down (1) is still correct.'},
    {q: String.raw`With 4 hex digits, how many different values can be written?`, o: ['64', '4096', '65536', '16'], a: 2, w: String.raw`$16^4=2^{16}=65536$.`},
    {q: String.raw`$11111111_2+1$ equals`, o: ['$100000000_2=256$', '$11111112_2$', '0 (always)', '$10000000_2$'], a: 0, w: 'All ones plus one ripples a carry through every bit: 256 needs 9 bits.'}
  ],
  exam: [
    {q: String.raw`Convert $132478.235_{10}$ to octal and hexadecimal number systems.`, m: 4, from: 'CAT-1 B1 2025-26 Q1a', ans: String.raw`<p><b>Octal.</b> Integer: $132478\div8=16559$ r 6; $16559\div8=2069$ r 7; $2069\div8=258$ r 5; $258\div8=32$ r 2; $32\div8=4$ r 0; $4\div8=0$ r 4. Read upward: $402576$.</p><p>Fraction: $0.235\times8=1.88\to1$; $0.88\times8=7.04\to7$; $0.04\times8=0.32\to0$; $0.32\times8=2.56\to2$; $0.56\times8=4.48\to4$; $0.48\times8=3.84\to3$. So $132478.235_{10}\approx402576.170243_8$.</p><p><b>Hex.</b> Integer: remainders on division by 16: 14 (E), 7, 5, 0, 2, read upward $2057\mathrm{E}$. Fraction: $3.76\to3$, $12.16\to\mathrm{C}$, $2.56\to2$, $8.96\to8$, $15.36\to\mathrm{F}$, $5.76\to5$. So $\approx2057\mathrm{E}.3\mathrm{C}28\mathrm{F}5_{16}$.</p><p>Marks: 1 + 1 for each integer part, 1 + 1 for each fraction part with the number of places stated.</p>`},
    {q: String.raw`Convert $82_{10}$ to base 8, $236_{16}$ to base 10 and $674_{10}$ to base 2.`, m: 4, ans: String.raw`<p>$82\div8=10$ r 2; $10\div8=1$ r 2; $1\div8=0$ r 1, so $82_{10}=122_8$.</p><p>$236_{16}=2\cdot256+3\cdot16+6=512+48+6=566_{10}$.</p><p>$674=512+128+32+2$, so bits 9, 7, 5 and 1 are set: $674_{10}=1010100010_2$. (Check by repeated division: remainders 0,1,0,0,0,1,0,1,0,1 read upward.)</p>`},
    {q: String.raw`(a) Convert $215.625_{10}$ to binary, octal and hexadecimal. (b) Convert $1\mathrm{A}3.8_{16}$ to decimal and octal.`, m: 10, ans: String.raw`<p>(a) $215\div2$: remainders 1,1,1,0,1,0,1,1 (first to last), read upward $11010111_2$. Fraction: $0.625\times2=1.25\to1$, $0.25\times2=0.5\to0$, $0.5\times2=1.0\to1$; so $0.101_2$ (terminates). Binary $11010111.101_2$.</p><p>Groups of three: $011\,010\,111\,.\,101=327.5_8$. Groups of four: $1101\,0111\,.\,1010=\mathrm{D}7.\mathrm{A}_{16}$.</p><p>(b) $1\mathrm{A}3.8_{16}=1\cdot256+10\cdot16+3+8/16=256+160+3+0.5=419.5_{10}$. Binary $0001\,1010\,0011.1000$, regrouped $110\,100\,011.100=643.4_8$.</p><p>Marks: (a) 6, (b) 4.</p>`},
    {q: String.raw`State the rule for converting a decimal fraction to base $r$ and explain why the digits are read from the top down. Illustrate with $0.47_{10}$ to binary (5 places).`, m: 5, ans: String.raw`<p>Rule: multiply the fraction by $r$; the integer part is the next digit; keep only the fractional part and repeat until it is 0 or enough digits are produced.</p><p>Reason: if $F=d_{-1}r^{-1}+d_{-2}r^{-2}+\dots$ then $rF=d_{-1}+(d_{-2}r^{-1}+\dots)$, so the integer part of $rF$ is $d_{-1}$, the digit nearest the point. The next multiplication gives $d_{-2}$, and so on, which is why they are read in the order produced.</p><p>$0.47\times2=0.94\to0$; $0.94\times2=1.88\to1$; $0.88\times2=1.76\to1$; $0.76\times2=1.52\to1$; $0.52\times2=1.04\to1$. So $0.47_{10}\approx0.01111_2$ (does not terminate).</p>`},
    {q: String.raw`Convert $7\mathrm{F.C}_{16}$ to binary, octal and decimal, and $657.24_8$ to decimal and hexadecimal.`, m: 6, ans: String.raw`<p>$7\mathrm{F.C}_{16}=0111\,1111.1100_2$. Octal: $001\,111\,111.110=177.6_8$. Decimal: $7\cdot16+15+12/16=127.75$.</p><p>$657.24_8=6\cdot64+5\cdot8+7+2/8+4/64=384+40+7+0.25+0.0625=431.3125_{10}$. Binary $110\,101\,111.010\,100$, regrouped in fours $0001\,1010\,1111.0101=1\mathrm{AF}.5_{16}$.</p>`},
    {q: String.raw`Why do engineers write binary data in octal or hexadecimal? How many bits does one hex digit represent, and how many hex digits does a 32-bit address need? What is the largest unsigned value that fits in 12 bits?`, m: 5, ans: String.raw`<p>Long binary strings are hard to read and copy. Since $8=2^3$ and $16=2^4$, each octal digit stands for exactly 3 bits and each hex digit for exactly 4 bits, so conversion is a simple regrouping with no arithmetic and no rounding.</p><p>One hex digit = 4 bits, so a 32-bit address needs $32/4=8$ hex digits.</p><p>12 bits: largest value $2^{12}-1=4095$ ($\mathrm{FFF}_{16}=7777_8$).</p>`},
    {q: String.raw`Convert $2026_{10}$ to binary, octal and hexadecimal, and verify the octal and hex answers through the binary form.`, m: 5, ans: String.raw`<p>$2026=1024+512+256+128+64+32+8+2$, so $2026_{10}=11111101010_2$ (11 bits).</p><p>Octal by division: $2026\div8=253$ r 2; $253\div8=31$ r 5; $31\div8=3$ r 7; $3\div8=0$ r 3, so $3752_8$. Check: $011\,111\,101\,010=3\,7\,5\,2$.</p><p>Hex: $2026\div16=126$ r 10 (A); $126\div16=7$ r 14 (E); $7\div16=0$ r 7, so $7\mathrm{EA}_{16}$. Check: $0111\,1110\,1010=7\,\mathrm{E}\,\mathrm{A}$.</p>`}
  ],
  init: function (root) {
    var box = root.querySelector('[data-tool="conv"]'); if (!box) return;
    var D = '0123456789ABCDEF';
    var inp = box.querySelector('[data-x="in"]'), fr = box.querySelector('[data-x="from"]'), to = box.querySelector('[data-x="to"]');
    var all = box.querySelector('[data-x="all"]'), st = box.querySelector('[data-x="steps"]');
    function parse(s, b) {
      s = s.trim().toUpperCase(); if (!s || !/^[0-9A-F]*\.?[0-9A-F]*$/.test(s)) return null;
      var p = s.split('.'), ip = p[0] || '0', fp = (p[1] || '').slice(0, 8), n = 0, num = 0, den = 1, i, d;
      for (i = 0; i < ip.length; i++) { d = D.indexOf(ip[i]); if (d >= b) return null; n = n * b + d; }
      for (i = 0; i < fp.length; i++) { d = D.indexOf(fp[i]); if (d >= b) return null; num = num * b + d; den *= b; }
      if (n > 9007199254740991) return null;
      return {n: n, num: num, den: den};
    }
    function intStr(n, b) { return n.toString(b).toUpperCase(); }
    function frac(v, b, k) {
      var num = v.num, s = '', rows = [];
      for (var i = 0; i < k && num !== 0; i++) { var before = num / v.den; num *= b; var dg = Math.floor(num / v.den); rows.push([before, num / v.den, D[dg]]); num -= dg * v.den; s += D[dg]; }
      return {s: s, rows: rows, exact: num === 0};
    }
    function fmt(x) { return String(+x.toFixed(6)); }
    function show(v, b) { var f = frac(v, b, 8); return intStr(v.n, b) + (f.s ? '.' + f.s : '') + (f.exact ? '' : '...'); }
    function run() {
      var b = +fr.value, t = +to.value, v = parse(inp.value, b);
      if (!v) { all.textContent = 'Enter a valid base-' + b + ' number (at most 8 fraction digits).'; st.innerHTML = ''; return; }
      all.innerHTML = 'Binary: <b>' + show(v, 2) + '</b><br>Octal: <b>' + show(v, 8) + '</b><br>Decimal: <b>' + show(v, 10) + '</b><br>Hex: <b>' + show(v, 16) + '</b>';
      var h = '<p>Working from the decimal value to base ' + t + ':</p><div class="tw"><table><tr><th>Divide</th><th>Quotient</th><th>Remainder</th></tr>';
      var q = v.n; if (q === 0) h += '<tr><td>0</td><td>0</td><td>0</td></tr>';
      while (q > 0) { h += '<tr><td>' + q + ' &divide; ' + t + '</td><td>' + Math.floor(q / t) + '</td><td class="g">' + D[q % t] + '</td></tr>'; q = Math.floor(q / t); }
      h += '</table></div><p>Remainders read from the last row up: <b>' + intStr(v.n, t) + '</b></p>';
      var f = frac(v, t, 8);
      if (f.rows.length) {
        h += '<div class="tw"><table><tr><th>Fraction &times; ' + t + '</th><th>Digit</th></tr>';
        f.rows.forEach(function (r) { h += '<tr><td>' + fmt(r[0]) + ' &times; ' + t + ' = ' + fmt(r[1]) + '</td><td class="b">' + r[2] + '</td></tr>'; });
        h += '</table></div><p>Digits read from the top down: <b>.' + f.s + '</b>' + (f.exact ? ' (terminates)' : ' (does not terminate; 8 places shown)') + '</p>';
      }
      st.innerHTML = h;
    }
    [inp, fr, to].forEach(function (e) { e.addEventListener('input', run); e.addEventListener('change', run); });
    box.querySelectorAll('[data-p]').forEach(function (b) { b.addEventListener('click', function () { var p = b.getAttribute('data-p').split('|'); inp.value = p[0]; fr.value = p[1]; to.value = p[2]; run(); }); });
    run();
  }
});

COURSE.lessons.push({
  id: 'm1-2',
  mod: 1,
  title: 'Binary arithmetic, complements, signed numbers and codes',
  min: 40,
  html: String.raw`
<p class="lead">Computers subtract by adding a complement, store negative numbers in 2's complement, and use special codes (BCD, excess-3, Gray) for decimal digits and position sensors. These ideas come back in the subtractor and adder-subtractor circuits of this module and in Module 4 arithmetic.</p>
<div class="box note"><p class="t">Where this sits in your syllabus</p><p>Module 1 lists "number system conversions"; complements and signed numbers are the textbook (Mano, Chapter 1) background for subtractors and the adder-subtractor, and Module 4 starts from "addition and subtraction of signed numbers". Codes (BCD, excess-3, Gray) are not named in the syllabus but appear in code-converter design questions, so they are covered here briefly.</p></div>

<h2>Binary arithmetic</h2>
<div class="cards">
<div class="card2 blue"><b>Addition</b>$0+0=0$, $0+1=1$, $1+1=10$ (sum 0, carry 1), $1+1+1=11$ (sum 1, carry 1).</div>
<div class="card2 amber"><b>Subtraction</b>$0-0=0$, $1-0=1$, $1-1=0$, $0-1=1$ with a <b>borrow</b> of 1 from the next column.</div>
<div class="card2 green"><b>Multiplication</b>$0\cdot0=0\cdot1=1\cdot0=0$, $1\cdot1=1$. Shift and add the partial products, as in decimal.</div>
</div>
<div class="wex"><p class="lab">Worked example 1 (from your class slides)</p>
<p class="q">Compute $10101_2+11001_2$ and $1110_2\times1011_2$.</p>
<p class="sol">Solution</p>
<ol><li>Add column by column from the right: $1+1=10$ (0, carry 1); $0+0+1=1$; $1+0=1$; $0+1=1$; $1+1=10$ (0, carry 1); final carry 1. Sum $101110_2$. Check: $21+25=46$.</li>
<li>Partial products of $1110$ by the bits of $1011$ (from the right): $1110$, $11100$, $000000$, $1110000$.</li>
<li>Add them: $1110+11100+1110000=10011010_2$. Check: $14\times11=154$.</li></ol>
<p class="ans">Answer: $101110_2$ (46) and $10011010_2$ (154).</p></div>

<h2>Complements</h2>
<p>For a number $N$ with $n$ integer digits in base $r$ there are two complements.</p>
<div class="box formula"><p class="t">Formula</p>
$$\text{(r-1)'s complement (diminished radix)} = (r^n-1)-N\qquad\text{r's complement (radix)} = r^n-N$$
<p>So the r's complement is the (r-1)'s complement plus 1 (for $N\ne0$). In decimal: 9's and 10's complement. In binary: 1's and 2's complement.</p></div>
<div class="cards">
<div class="card2 purple"><b>1's complement</b>Invert every bit. $1011000\to0100111$.</div>
<div class="card2 teal"><b>2's complement</b>Invert every bit and add 1. Shortcut: copy bits from the right up to and including the first 1, then invert the rest. $1011000\to0101000$.</div>
<div class="card2 blue"><b>9's / 10's complement</b>9's: subtract each digit from 9 ($546700\to453299$). 10's: 9's plus 1 ($012398\to987602$).</div>
</div>
<p>Why bother? Subtracting needs borrow logic. Adding a complement needs only an adder, so one circuit does both jobs.</p>
<svg viewBox="0 0 520 250" class="fig" role="img" aria-label="Flow of subtraction M minus N using the r's complement"><rect x="170" y="10" width="180" height="36" rx="6" class="s-blue f-blue" stroke-width="1.6"/><text x="260" y="32" class="t-blue" font-size="12" text-anchor="middle" font-weight="600">M - N wanted</text><rect x="150" y="66" width="220" height="36" rx="6" class="s-purple f-purple" stroke-width="1.6"/><text x="260" y="88" class="t-purple" font-size="11" text-anchor="middle" font-weight="600">Sum = M + (r's complement of N)</text><path d="M260,46 L260,66" class="s-gray" fill="none" stroke-width="1.6"/><path d="M260,102 L260,122" class="s-gray" fill="none" stroke-width="1.6"/><path d="M260,122 L340,150 L260,178 L180,150 Z" class="s-amber f-amber" stroke-width="1.6"/><text x="260" y="148" class="t-amber" font-size="11" text-anchor="middle" font-weight="600">end carry</text><text x="260" y="162" class="t-amber" font-size="11" text-anchor="middle" font-weight="600">out?</text><path d="M180,150 L110,150 L110,190" class="s-green" fill="none" stroke-width="1.6"/><text x="150" y="142" class="t-green" font-size="11" text-anchor="middle">yes</text><path d="M340,150 L410,150 L410,190" class="s-red" fill="none" stroke-width="1.6"/><text x="370" y="142" class="t-red" font-size="11" text-anchor="middle">no</text><rect x="20" y="190" width="180" height="48" rx="6" class="s-green f-green" stroke-width="1.6"/><text x="110" y="211" class="t-green" font-size="12" text-anchor="middle" font-weight="600">M ≥ N: discard carry</text><text x="110" y="226" class="t-green" font-size="11" text-anchor="middle">answer = rest of sum</text><rect x="320" y="190" width="190" height="48" rx="6" class="s-red f-red" stroke-width="1.6"/><text x="415" y="211" class="t-red" font-size="12" text-anchor="middle" font-weight="600">M &lt; N: negative</text><text x="415" y="226" class="t-red" font-size="11" text-anchor="middle">answer = -(r's comp of sum)</text></svg>
<div class="box formula"><p class="t">Rule: M - N with the r's complement (unsigned, n digits)</p>
<p>1. Add $M$ and the r's complement of $N$: $M+(r^n-N)=M-N+r^n$.<br>2. If $M\ge N$ the sum has an end carry worth $r^n$: discard it, and what is left is $M-N$.<br>3. If $M&lt;N$ there is no end carry: the answer is negative, equal to $-$(r's complement of the sum).</p>
<p>With the (r-1)'s complement the end carry is not discarded but added to the least significant digit (<b>end-around carry</b>).</p></div>

<div class="wex"><p class="lab">Worked example 2 (textbook, Mano)</p>
<p class="q">Using 10's complement, compute $72532-3250$ and $3250-72532$.</p>
<p class="sol">Solution</p>
<ol><li>Make both 5 digits: $N=03250$. 10's complement of $03250$ is $100000-3250=96750$.</li>
<li>$72532+96750=169282$. There is an end carry, so discard it: $72532-3250=69282$.</li>
<li>For $3250-72532$: 10's complement of $72532$ is $27468$. $03250+27468=30718$, no end carry.</li>
<li>So the answer is negative: $-(100000-30718)=-69282$.</li></ol>
<p class="ans">Answer: $69282$ and $-69282$.</p></div>

<div class="wex"><p class="lab">Worked example 3 (textbook, Mano)</p>
<p class="q">With $X=1010100$ and $Y=1000011$, compute $X-Y$ and $Y-X$ using 2's complement, then $X-Y$ using 1's complement.</p>
<p class="sol">Solution</p>
<ol><li>2's complement of $Y$: invert $0111100$, add 1: $0111101$. $X+0111101=1\,0010001$. End carry: discard. $X-Y=0010001$ (84 - 67 = 17).</li>
<li>2's complement of $X$: $0101100$. $Y+0101100=1101111$, no end carry, so negative: $-(\text{2's comp of }1101111)=-0010001$.</li>
<li>1's complement of $Y$ is $0111100$. $X+0111100=1\,0010000$. End-around carry: $0010000+1=0010001$.</li></ol>
<p class="ans">Answer: $X-Y=0010001$ (17) and $Y-X=-0010001$ (-17).</p></div>

<h2>Signed binary numbers</h2>
<p>To store a sign, the leftmost bit (MSB) is used as the <b>sign bit</b>: 0 for positive, 1 for negative. Three ways exist to write the magnitude of a negative number.</p>
<div class="tw"><table><tr><th>Decimal</th><th>Signed magnitude</th><th>Signed 1's complement</th><th>Signed 2's complement</th></tr>
<tr><td>+3</td><td>0011</td><td>0011</td><td>0011</td></tr>
<tr><td>+0</td><td>0000</td><td>0000</td><td class="g">0000</td></tr>
<tr><td>-0</td><td>1000</td><td>1111</td><td class="g">(none)</td></tr>
<tr><td>-3</td><td>1011</td><td>1100</td><td>1101</td></tr>
<tr><td>-7</td><td>1111</td><td>1000</td><td>1001</td></tr>
<tr><td>-8</td><td class="r">(not possible)</td><td class="r">(not possible)</td><td class="g">1000</td></tr></table></div>
<svg viewBox="0 0 560 300" class="fig" role="img" aria-label="Four-bit two's complement number wheel"><circle cx="168" cy="150" r="112" class="s-gray" fill="none" stroke-width="1.4"/><circle cx="168.0" cy="38.0" r="5" class="d-green"/><text x="168" y="18" class="t-green" font-size="10" text-anchor="middle">0000</text><text x="168" y="64" class="t-green" font-size="11" text-anchor="middle" font-weight="600">0</text><circle cx="210.9" cy="46.5" r="5" class="d-green"/><text x="220" y="28.4" class="t-green" font-size="10" text-anchor="middle">0001</text><text x="202.4" y="70.9" class="t-green" font-size="11" text-anchor="middle" font-weight="600">+1</text><circle cx="247.2" cy="70.8" r="5" class="d-green"/><text x="264.2" y="57.8" class="t-green" font-size="10" text-anchor="middle">0010</text><text x="231.6" y="90.4" class="t-green" font-size="11" text-anchor="middle" font-weight="600">+2</text><circle cx="271.5" cy="107.1" r="5" class="d-green"/><text x="293.6" y="102" class="t-green" font-size="10" text-anchor="middle">0011</text><text x="251.1" y="119.6" class="t-green" font-size="11" text-anchor="middle" font-weight="600">+3</text><circle cx="280.0" cy="150.0" r="5" class="d-green"/><text x="304" y="154" class="t-green" font-size="10" text-anchor="middle">0100</text><text x="258" y="154" class="t-green" font-size="11" text-anchor="middle" font-weight="600">+4</text><circle cx="271.5" cy="192.9" r="5" class="d-green"/><text x="293.6" y="206" class="t-green" font-size="10" text-anchor="middle">0101</text><text x="251.1" y="188.4" class="t-green" font-size="11" text-anchor="middle" font-weight="600">+5</text><circle cx="247.2" cy="229.2" r="5" class="d-green"/><text x="264.2" y="250.2" class="t-green" font-size="10" text-anchor="middle">0110</text><text x="231.6" y="217.6" class="t-green" font-size="11" text-anchor="middle" font-weight="600">+6</text><circle cx="210.9" cy="253.5" r="5" class="d-green"/><text x="220" y="279.6" class="t-green" font-size="10" text-anchor="middle">0111</text><text x="202.4" y="237.1" class="t-green" font-size="11" text-anchor="middle" font-weight="600">+7</text><circle cx="168.0" cy="262.0" r="5" class="d-red"/><text x="168" y="290" class="t-red" font-size="10" text-anchor="middle">1000</text><text x="168" y="244" class="t-red" font-size="11" text-anchor="middle" font-weight="600">-8</text><circle cx="125.1" cy="253.5" r="5" class="d-red"/><text x="116" y="279.6" class="t-red" font-size="10" text-anchor="middle">1001</text><text x="133.6" y="237.1" class="t-red" font-size="11" text-anchor="middle" font-weight="600">-7</text><circle cx="88.8" cy="229.2" r="5" class="d-red"/><text x="71.8" y="250.2" class="t-red" font-size="10" text-anchor="middle">1010</text><text x="104.4" y="217.6" class="t-red" font-size="11" text-anchor="middle" font-weight="600">-6</text><circle cx="64.5" cy="192.9" r="5" class="d-red"/><text x="42.4" y="206" class="t-red" font-size="10" text-anchor="middle">1011</text><text x="84.9" y="188.4" class="t-red" font-size="11" text-anchor="middle" font-weight="600">-5</text><circle cx="56.0" cy="150.0" r="5" class="d-red"/><text x="32" y="154" class="t-red" font-size="10" text-anchor="middle">1100</text><text x="78" y="154" class="t-red" font-size="11" text-anchor="middle" font-weight="600">-4</text><circle cx="64.5" cy="107.1" r="5" class="d-red"/><text x="42.4" y="102" class="t-red" font-size="10" text-anchor="middle">1101</text><text x="84.9" y="119.6" class="t-red" font-size="11" text-anchor="middle" font-weight="600">-3</text><circle cx="88.8" cy="70.8" r="5" class="d-red"/><text x="71.8" y="57.8" class="t-red" font-size="10" text-anchor="middle">1110</text><text x="104.4" y="90.4" class="t-red" font-size="11" text-anchor="middle" font-weight="600">-2</text><circle cx="125.1" cy="46.5" r="5" class="d-red"/><text x="116" y="28.4" class="t-red" font-size="10" text-anchor="middle">1111</text><text x="133.6" y="70.9" class="t-red" font-size="11" text-anchor="middle" font-weight="600">-1</text><text x="168" y="146" class="t-acc" font-size="12" text-anchor="middle" font-weight="600">4-bit</text><text x="168" y="162" class="t-acc" font-size="11" text-anchor="middle">2's complement</text><path d="M191.0,265.7 L187.9,250.0" class="s-amber" stroke-width="4"/><text x="338" y="40" class="t-acc" font-size="13" text-anchor="start" font-weight="600">Reading the wheel</text><text x="338" y="64" class="t-green" font-size="12" text-anchor="start">MSB 0: positive (green)</text><text x="338" y="84" class="t-red" font-size="12" text-anchor="start">MSB 1: negative (red)</text><text x="338" y="108" class="t-blue" font-size="12" text-anchor="start">Adding 1 = one step clockwise</text><text x="338" y="128" class="t-amber" font-size="12" text-anchor="start">Crossing the amber line</text><text x="338" y="146" class="t-amber" font-size="12" text-anchor="start" font-weight="600">(+7 to -8) = OVERFLOW</text><text x="338" y="172" class="t-purple" font-size="12" text-anchor="start">Range: -8 to +7</text><text x="338" y="190" class="t-purple" font-size="12" text-anchor="start">n bits: -2^(n-1) to 2^(n-1)-1</text><text x="338" y="216" class="t-mute" font-size="12" text-anchor="start">-x is found by</text><text x="338" y="232" class="t-mute" font-size="12" text-anchor="start">invert all bits, add 1</text></svg>
<div class="box formula"><p class="t">Formula: range of n-bit signed numbers</p>
<p>Signed magnitude and 1's complement: $-(2^{n-1}-1)$ to $+(2^{n-1}-1)$, with two zeros.<br>2's complement: $-2^{n-1}$ to $+(2^{n-1}-1)$, with one zero. For 8 bits: $-128$ to $+127$.</p>
<p>Value of a 2's complement word: $-b_{n-1}2^{n-1}+\sum_{i=0}^{n-2} b_i 2^i$ (the sign bit has a negative weight).</p></div>
<p>In 2's complement, add the numbers including the sign bits and throw away any carry out of the sign position. The result is correct whenever it fits in the range. If it does not fit, <b>overflow</b> has occurred.</p>
<div class="box def"><p class="t">Definition: overflow</p><p>Overflow happens only when two numbers of the <b>same sign</b> are added and the result has the <b>opposite sign</b>. Equivalently, the carry <b>into</b> the sign bit differs from the carry <b>out of</b> it: $V=C_{n}\oplus C_{n-1}$.</p></div>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">Using 8-bit 2's complement compute (a) $45-68$, (b) $100-37$, (c) $70+80$ and say whether each result is valid.</p>
<p class="sol">Solution</p>
<ol><li>(a) $45=00101101$, $68=01000100$, so $-68=10111100$. Sum $00101101+10111100=11101001$. Sign bit 1: negative; magnitude = 2's complement $00010111=23$. Result $-23$, valid.</li>
<li>(b) $100=01100100$, $-37=11011011$. Sum $1\,00111111$; discard the carry: $00111111=+63$, valid.</li>
<li>(c) $70=01000110$, $80=01010000$. Sum $10010110$, sign bit 1 although both inputs are positive. Carry into the sign bit is 1, carry out is 0: <b>overflow</b>. ($150&gt;127$; the bits read as $-106$.)</li></ol>
<p class="ans">Answer: $-23$, $+63$, and overflow for $70+80$ in 8 bits.</p></div>

<div class="tool" data-tool="sub"><p class="tt">2's complement calculator <span>A + B or A - B in n bits, with overflow check</span></p>
<div class="row"><label>A <input data-x="a" value="45" size="6"></label><select data-x="op"><option value="-">minus</option><option value="+">plus</option></select><label>B <input data-x="b" value="68" size="6"></label><label>bits <select data-x="n"><option>8</option><option>4</option><option>6</option><option>16</option></select></label><button type="button" class="btn p" data-x="go">Work it</button><button type="button" class="btn" data-x="rnd">Random question</button></div>
<div class="out" data-x="out"></div></div>

<h2>Binary codes</h2>
<p>A <b>code</b> is a rule that assigns a bit pattern to each item. With $n$ bits you can code at most $2^n$ items, so 10 decimal digits need at least 4 bits (6 of the 16 patterns are unused).</p>
<div class="tw"><table><tr><th>Decimal</th><th>BCD (8421)</th><th>Excess-3</th><th>Binary</th><th>Gray</th></tr>
<tr><td>0</td><td>0000</td><td>0011</td><td>0000</td><td>0000</td></tr>
<tr><td>1</td><td>0001</td><td>0100</td><td>0001</td><td>0001</td></tr>
<tr><td>2</td><td>0010</td><td>0101</td><td>0010</td><td>0011</td></tr>
<tr><td>3</td><td>0011</td><td>0110</td><td>0011</td><td>0010</td></tr>
<tr><td>4</td><td>0100</td><td>0111</td><td>0100</td><td>0110</td></tr>
<tr><td>5</td><td>0101</td><td>1000</td><td>0101</td><td>0111</td></tr>
<tr><td>6</td><td>0110</td><td>1001</td><td>0110</td><td>0101</td></tr>
<tr><td>7</td><td>0111</td><td>1010</td><td>0111</td><td>0100</td></tr>
<tr><td>8</td><td>1000</td><td>1011</td><td>1000</td><td>1100</td></tr>
<tr><td>9</td><td>1001</td><td>1100</td><td>1001</td><td>1101</td></tr></table></div>
<div class="cards">
<div class="card2 blue"><b>BCD</b>Each decimal digit in 4 bits: $957=1001\,0101\,0111$. Patterns 1010 to 1111 are invalid. BCD is not the same as binary: $957_{10}=1110111101_2$.</div>
<div class="card2 purple"><b>Excess-3</b>BCD plus 3 on each digit. It is <b>self-complementing</b>: inverting the bits gives the 9's complement digit (2 = 0101, 7 = 1010).</div>
<div class="card2 green"><b>Gray code</b>Consecutive values differ in exactly <b>one</b> bit, so a rotating shaft encoder never shows a wrong in-between code. Also the order used on K-map edges.</div>
</div>
<svg viewBox="0 0 470 215" class="fig" role="img" aria-label="Binary to Gray converter with three XOR gates"><text x="22" y="44" class="t-blue" font-size="13" text-anchor="end" font-weight="600">b3</text><text x="22" y="94" class="t-blue" font-size="13" text-anchor="end" font-weight="600">b2</text><text x="22" y="144" class="t-blue" font-size="13" text-anchor="end" font-weight="600">b1</text><text x="22" y="194" class="t-blue" font-size="13" text-anchor="end" font-weight="600">b0</text><path d="M30,40 L380,40" class="s-blue" fill="none" stroke-width="1.6"/><text x="388" y="44" class="t-green" font-size="13" text-anchor="start" font-weight="600">g3 = b3</text><path d="M30,90 L200,90" class="s-blue" fill="none" stroke-width="1.6"/><path d="M30,140 L200,140" class="s-blue" fill="none" stroke-width="1.6"/><path d="M30,190 L160,190" class="s-blue" fill="none" stroke-width="1.6"/><path d="M246,47 Q272,47 288,65 Q272,83 246,83 Q255,65 246,47 Z" class="s-green f-green" stroke-width="1.6"/><path d="M240,47 Q249,65 240,83" class="s-green" fill="none" stroke-width="1.6"/><path d="M288,65 L380,65" class="s-green" fill="none" stroke-width="1.6"/><text x="388" y="69" class="t-green" font-size="13" text-anchor="start" font-weight="600">g2</text><circle cx="140" cy="40" r="2.8" fill="currentColor"/><path d="M140,40 L140,59 L245,59" class="s-blue" fill="none" stroke-width="1.6"/><circle cx="160" cy="90" r="2.8" fill="currentColor"/><path d="M160,90 L160,71 L245,71" class="s-blue" fill="none" stroke-width="1.6"/><path d="M246,97 Q272,97 288,115 Q272,133 246,133 Q255,115 246,97 Z" class="s-green f-green" stroke-width="1.6"/><path d="M240,97 Q249,115 240,133" class="s-green" fill="none" stroke-width="1.6"/><path d="M288,115 L380,115" class="s-green" fill="none" stroke-width="1.6"/><text x="388" y="119" class="t-green" font-size="13" text-anchor="start" font-weight="600">g1</text><circle cx="200" cy="90" r="2.8" fill="currentColor"/><path d="M200,90 L200,109 L245,109" class="s-blue" fill="none" stroke-width="1.6"/><circle cx="160" cy="140" r="2.8" fill="currentColor"/><path d="M160,140 L160,121 L245,121" class="s-blue" fill="none" stroke-width="1.6"/><path d="M246,147 Q272,147 288,165 Q272,183 246,183 Q255,165 246,147 Z" class="s-green f-green" stroke-width="1.6"/><path d="M240,147 Q249,165 240,183" class="s-green" fill="none" stroke-width="1.6"/><path d="M288,165 L380,165" class="s-green" fill="none" stroke-width="1.6"/><text x="388" y="169" class="t-green" font-size="13" text-anchor="start" font-weight="600">g0</text><circle cx="200" cy="140" r="2.8" fill="currentColor"/><path d="M200,140 L200,159 L245,159" class="s-blue" fill="none" stroke-width="1.6"/><path d="M160,190 L160,171 L245,171" class="s-blue" fill="none" stroke-width="1.6"/><text x="300" y="208" class="t-mute" font-size="11" text-anchor="middle">g(i) = b(i+1) XOR b(i)</text></svg>
<div class="box formula"><p class="t">Formula: Gray conversions</p>
<p>Binary to Gray: $g_{n-1}=b_{n-1}$, $g_i=b_{i+1}\oplus b_i$.<br>Gray to binary: $b_{n-1}=g_{n-1}$, $b_i=b_{i+1}\oplus g_i$ (uses the binary bit just found, so it is a chain).</p></div>
<div class="wex"><p class="lab">Worked example 5</p>
<p class="q">(a) Convert binary 1011 to Gray and Gray 1010 to binary. (b) Write 957 in BCD and excess-3. (c) Add 184 and 576 in BCD.</p>
<p class="sol">Solution</p>
<ol><li>(a) $g_3=1$, $g_2=1\oplus0=1$, $g_1=0\oplus1=1$, $g_0=1\oplus1=0$: Gray $1110$. Gray $1010$: $b_3=1$, $b_2=1\oplus0=1$, $b_1=1\oplus1=0$, $b_0=0\oplus0=0$: binary $1100$.</li>
<li>(b) BCD $1001\,0101\,0111$. Excess-3: digits $12,8,10$: $1100\,1000\,1010$.</li>
<li>(c) Units: $0100+0110=1010$, more than 9, so add $0110$: $1\,0000$ (digit 0, carry 1). Tens: $1000+0111+1=1\,0000$; the binary carry means the digit sum 16 exceeds 9, so add $0110$: $0110$ with carry 1. Hundreds: $0001+0101+1=0111$.</li></ol>
<p class="ans">Answer: Gray $1110$; binary $1100$; BCD $1001\,0101\,0111$; excess-3 $1100\,1000\,1010$; $184+576=0111\,0110\,0000=760$.</p></div>
<div class="box tip"><p class="t">Exam tip</p><p>BCD addition rule: add the 4-bit digits in binary; if the result is greater than 9 <b>or</b> produces a carry, add 6 ($0110$) and pass a carry to the next digit. Parity: an extra bit makes the number of 1s even (even parity) or odd (odd parity) so a single-bit error can be detected. ASCII uses 7 bits per character ('A' = $1000001$).</p></div>

<div class="box warn"><p class="t">Common mistakes</p><ul>
<li>Taking the complement without fixing the word length first. The 2's complement of $68$ in 8 bits is $10111100$; in 7 bits it is $0111100$.</li>
<li>Forgetting to discard the end carry (r's complement) or to add it back (r-1's complement).</li>
<li>Reporting a negative answer without converting back: $11101001$ in 2's complement is $-23$, not 233 and not $-105$.</li>
<li>Declaring overflow just because there was a carry out. In 2's complement only a sign mismatch (or $C_n\ne C_{n-1}$) is overflow.</li>
<li>Gray to binary: XOR with the <b>previous binary</b> bit, not the previous Gray bit.</li></ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">2's complement of 01101000</div><div class="bk">10011000 (copy up to the first 1, invert the rest)</div></div>
<div class="flip"><div class="fr">r's complement of N (n digits)</div><div class="bk">$r^n-N$</div></div>
<div class="flip"><div class="fr">Range of 8-bit 2's complement</div><div class="bk">$-128$ to $+127$</div></div>
<div class="flip"><div class="fr">Overflow condition</div><div class="bk">Carry into sign bit differs from carry out; same-sign inputs give an opposite-sign sum</div></div>
<div class="flip"><div class="fr">End-around carry is used with</div><div class="bk">the (r-1)'s complement (1's or 9's)</div></div>
<div class="flip"><div class="fr">Excess-3 of 6</div><div class="bk">1001</div></div>
<div class="flip"><div class="fr">Gray of binary 0111</div><div class="bk">0100</div></div>
<div class="flip"><div class="fr">BCD correction</div><div class="bk">If digit sum &gt; 9 or carry, add 0110</div></div>
</div>
`,
  quiz: [
    {q: String.raw`The 2's complement of $01101000$ is`, o: ['10010111', '10011000', '10010110', '01101001'], a: 1, w: 'Invert to 10010111 and add 1: 10011000. Shortcut: keep "1000" from the right, invert "0110" to "1001".'},
    {q: String.raw`The 9's complement of $546700$ is`, o: ['453300', '453299', '564799', '546699'], a: 1, w: 'Subtract each digit from 9.'},
    {q: String.raw`In 8-bit 2's complement, $11111111$ represents`, o: ['255', '-1', '-127', '-0'], a: 1, w: 'Its 2\'s complement is 00000001, so it is -1.'},
    {q: String.raw`Range of a 6-bit 2's complement number`, o: ['-32 to +31', '-31 to +31', '-64 to +63', '0 to 63'], a: 0, w: String.raw`$-2^{5}$ to $2^5-1$.`},
    {q: String.raw`Which representation has two codes for zero?`, o: ['2\'s complement only', 'unsigned binary', 'signed magnitude and 1\'s complement', 'excess-3'], a: 2, w: 'Signed magnitude has 0000 and 1000; 1\'s complement has 0000 and 1111.'},
    {q: String.raw`When subtracting $M-N$ with the r's complement, an end carry means`, o: ['the result is negative', 'overflow', 'M is at least N; discard the carry', 'add the carry to the LSB'], a: 2, w: String.raw`The sum is $M-N+r^n$; a carry worth $r^n$ appears exactly when $M-N\ge0$.`},
    {q: String.raw`Adding $01000110$ (+70) and $01010000$ (+80) in 8-bit 2's complement gives`, o: ['+150, valid', 'overflow', '-150', 'carry out, discard it, +22'], a: 1, w: 'The sum 10010110 has sign bit 1 from two positive inputs: overflow (150 > 127).'},
    {q: String.raw`Overflow in 2's complement addition is detected by`, o: ['carry out of the MSB', 'carry into MSB XOR carry out of MSB', 'sum bit MSB = 1', 'any carry at all'], a: 1, w: String.raw`$V=C_n\oplus C_{n-1}$.`},
    {q: String.raw`The BCD code for $59$ is`, o: ['00111011', '0101 1001', '0101 1010', '1000 1100'], a: 1, w: 'Each digit separately: 5 = 0101, 9 = 1001. (00111011 is the plain binary of 59; 1000 1100 is excess-3.)'},
    {q: String.raw`Which code is self-complementing?`, o: ['BCD 8421', 'Gray', 'Excess-3', 'ASCII'], a: 2, w: 'Inverting an excess-3 digit gives the excess-3 code of its 9\'s complement.'},
    {q: String.raw`Binary $1101$ in Gray code is`, o: ['1011', '1001', '1110', '0111'], a: 0, w: String.raw`$g_3=1$, $g_2=1\oplus1=0$, $g_1=1\oplus0=1$, $g_0=0\oplus1=1$: 1011.`},
    {q: String.raw`Gray $1101$ in binary is`, o: ['1001', '1011', '1110', '0110'], a: 0, w: String.raw`$b_3=1$, $b_2=1\oplus1=0$, $b_1=0\oplus0=0$, $b_0=0\oplus1=1$: 1001.`},
    {q: String.raw`In BCD addition, $0111+0101=1100$. The corrected digit and carry are`, o: ['1100, carry 0', '0010, carry 1', '0110, carry 1', '1010, carry 0'], a: 1, w: '1100 is more than 9, so add 0110: 1 0010, i.e. digit 2 with carry 1 (7 + 5 = 12).'},
    {q: String.raw`Spot the error: "1's complement subtraction: $X+\overline{Y}=1\,0010000$, discard the carry, answer $0010000$."`, o: ['nothing wrong', 'the end carry must be added back: 0010001', 'answer is negative', 'should use 9\'s complement'], a: 1, w: 'With the (r-1)\'s complement the end carry is added to the LSB (end-around carry).'},
    {q: String.raw`How many bits are needed to code the 26 letters A to Z?`, o: ['4', '5', '6', '26'], a: 1, w: String.raw`$2^4=16<26\le32=2^5$.`}
  ],
  exam: [
    {q: String.raw`Using 8-bit 2's complement arithmetic, compute $45-68$ and $100-37$. Show all steps and interpret each result.`, m: 6, ans: String.raw`<p>$45=00101101$, $68=01000100$. 2's complement of 68: invert $10111011$, add 1: $10111100$.</p><p>$00101101+10111100=11101001$, no end carry, sign bit 1: negative. Magnitude = 2's complement of $11101001=00010111=23$. Result $-23$.</p><p>$100=01100100$, $37=00100101$, $-37=11011011$. $01100100+11011011=1\,00111111$. Discard the carry out of the sign bit: $00111111=+63$.</p><p>Neither case overflows: in the first the inputs have opposite signs; in the second the carry into and out of the sign bit are both 1.</p>`},
    {q: String.raw`Define the r's and (r-1)'s complement. Subtract $1000011_2$ from $1010100_2$ and $1010100_2$ from $1000011_2$ using (i) 2's complement and (ii) 1's complement.`, m: 10, ans: String.raw`<p>For $n$-digit $N$ in base $r$: r's complement $=r^n-N$; (r-1)'s complement $=(r^n-1)-N$.</p><p>(i) $X=1010100$, $Y=1000011$. 2's comp of $Y=0111101$. $X+0111101=1\,0010001$: carry, discard, $X-Y=0010001$ (17). 2's comp of $X=0101100$; $Y+0101100=1101111$: no carry, so $Y-X=-(0010001)$.</p><p>(ii) 1's comp of $Y=0111100$. $X+0111100=1\,0010000$; end-around carry: $0010000+1=0010001$. 1's comp of $X=0101011$; $Y+0101011=1101110$: no carry, so $Y-X=-(\text{1's comp of }1101110)=-0010001$.</p><p>Marks: definitions 2, (i) 4, (ii) 4.</p>`},
    {q: String.raw`Explain overflow in 2's complement addition. Give one example in 4 bits where it occurs and one where a carry out occurs without overflow.`, m: 5, ans: String.raw`<p>The 4-bit range is $-8$ to $+7$. Overflow occurs when the true sum is outside the range; this can only happen when both operands have the same sign, and shows as a sum with the opposite sign. Test: $V=C_4\oplus C_3$.</p><p>Overflow: $+5+4$: $0101+0100=1001$ (reads $-7$). $C_3=1$, $C_4=0$, so $V=1$.</p><p>Carry without overflow: $-3+5$: $1101+0101=1\,0010$. Discard the carry: $0010=+2$, correct. $C_3=1$, $C_4=1$, $V=0$.</p>`},
    {q: String.raw`Using 10's complement, compute $72532-3250$ and $3250-72532$.`, m: 4, ans: String.raw`<p>10's complement of $03250$ is $96750$; $72532+96750=169282$; discard the end carry: $69282$.</p><p>10's complement of $72532$ is $27468$; $03250+27468=30718$; no end carry, so the result is $-(10\text{'s comp of }30718)=-69282$.</p>`},
    {q: String.raw`Write the decimal digits 0 to 9 in BCD, excess-3 and Gray code. State one property of each code that makes it useful.`, m: 6, ans: String.raw`<p>See the code table in this lesson (BCD 0000 to 1001; excess-3 0011 to 1100; Gray 0000, 0001, 0011, 0010, 0110, 0111, 0101, 0100, 1100, 1101).</p><p>BCD: each decimal digit is coded separately, so decimal input/output (displays, keypads) is simple. Excess-3: self-complementing, which simplifies 9's complement subtraction in decimal arithmetic. Gray: adjacent values differ in one bit, which avoids false intermediate codes in position encoders and is the order used for K-map labels.</p>`},
    {q: String.raw`Draw a 4-bit binary-to-Gray converter and a Gray-to-binary converter using XOR gates. Convert binary $1010$ to Gray and Gray $1010$ to binary.`, m: 8, ans: String.raw`<p>Binary to Gray: $g_3=b_3$, $g_2=b_3\oplus b_2$, $g_1=b_2\oplus b_1$, $g_0=b_1\oplus b_0$: three XOR gates working in parallel (figure above).</p><p>Gray to binary: $b_3=g_3$, $b_2=g_3\oplus g_2$, $b_1=b_2\oplus g_1$, $b_0=b_1\oplus g_0$: three XOR gates in a chain, each using the binary bit just produced.</p><p>Binary $1010$: $g_3=1$, $g_2=1\oplus0=1$, $g_1=0\oplus1=1$, $g_0=1\oplus0=1$: Gray $1111$.</p><p>Gray $1010$: $b_3=1$, $b_2=1\oplus0=1$, $b_1=1\oplus1=0$, $b_0=0\oplus0=0$: binary $1100$.</p><p>Marks: each converter 3, each conversion 1.</p>`}
  ],
  init: function (root) {
    var box = root.querySelector('[data-tool="sub"]'); if (!box) return;
    var a = box.querySelector('[data-x="a"]'), b = box.querySelector('[data-x="b"]'), op = box.querySelector('[data-x="op"]'), nn = box.querySelector('[data-x="n"]'), out = box.querySelector('[data-x="out"]');
    function bits(v, n) { var m = Math.pow(2, n); v = ((v % m) + m) % m; var s = v.toString(2); while (s.length < n) s = '0' + s; return s; }
    function sval(s) { var v = parseInt(s, 2); return s[0] === '1' ? v - Math.pow(2, s.length) : v; }
    function run() {
      var n = +nn.value, A = parseInt(a.value, 10), B = parseInt(b.value, 10), lo = -Math.pow(2, n - 1), hi = Math.pow(2, n - 1) - 1;
      if (isNaN(A) || isNaN(B)) { out.textContent = 'Enter two whole numbers.'; return; }
      if (A < lo || A > hi || B < lo || B > hi) { out.textContent = 'Each number must be between ' + lo + ' and ' + hi + ' for ' + n + ' bits.'; return; }
      var sa = bits(A, n), sb = bits(B, n), h = 'A = ' + A + ' = <b>' + sa + '</b><br>B = ' + B + ' = <b>' + sb + '</b><br>';
      var addend = sb, Bv = B, inv = '';
      if (op.value === '-') { inv = sb.replace(/./g, function (c) { return c === '0' ? '1' : '0'; }); addend = bits(-B, n); Bv = -B; h += "1's complement of B = " + inv + ', add 1: 2\'s complement = <b>' + addend + '</b><br>'; }
      var c0 = 0, addv = parseInt(addend, 2);
      if (op.value === '-') { addv = parseInt(inv, 2); c0 = 1; }
      var raw = parseInt(sa, 2) + addv + c0, m = Math.pow(2, n), cout = raw >= m ? 1 : 0, sum = bits(raw, n);
      var cin = ((parseInt(sa.slice(1) || '0', 2) + parseInt(bits(addv, n).slice(1) || '0', 2) + c0) >= m / 2) ? 1 : 0;
      h += 'Sum = ' + sa + ' + ' + addend + ' = ' + (cout ? '1 ' : '') + '<b>' + sum + '</b>' + (cout ? ' (discard the carry out)' : '') + '<br>';
      h += 'Carry into sign bit = ' + cin + ', carry out = ' + cout + ', V = ' + (cin ^ cout) + '<br>';
      var trueV = A + Bv;
      if (cin ^ cout) h += '<b>Overflow</b>: the true answer ' + trueV + ' is outside ' + lo + ' to ' + hi + '; the bits read as ' + sval(sum) + '.';
      else h += 'Result ' + sum + ' = <b>' + sval(sum) + '</b>' + (sum[0] === '1' ? ' (sign bit 1: magnitude is the 2\'s complement, ' + bits(-sval(sum), n) + ')' : '') + '.';
      out.innerHTML = h;
    }
    box.querySelector('[data-x="go"]').addEventListener('click', run);
    box.querySelector('[data-x="rnd"]').addEventListener('click', function () { var n = +nn.value, r = Math.pow(2, n - 1); a.value = Math.floor(Math.random() * 2 * r) - r; b.value = Math.floor(Math.random() * 2 * r) - r; op.value = Math.random() < 0.6 ? '-' : '+'; out.innerHTML = 'Work out A ' + (op.value === '-' ? '-' : '+') + ' B in ' + n + '-bit 2\'s complement on paper, then press Work it.'; });
    [a, b, op, nn].forEach(function (e) { e.addEventListener('change', run); });
    run();
  }
});

COURSE.lessons.push({
  id: 'm1-3',
  mod: 1,
  title: 'Logic gates and universal gates',
  min: 35,
  hy: true,
  html: String.raw`
<p class="lead">A logic gate is a circuit that computes one Boolean operation. Seven gates are standard; two of them, NAND and NOR, are <b>universal</b>, which means every digital circuit can be built from NAND gates alone (or NOR gates alone). Exam questions often end with "implement using NAND gates only".</p>

<h2>The seven gates</h2>
<svg viewBox="0 0 560 300" class="fig" role="img" aria-label="Symbols of the seven basic logic gates"><path d="M50,42 h22 a18,18 0 0 1 0,36 h-22 Z" class="s-blue f-blue" stroke-width="1.6"/><path d="M28,54 L50,54" class="s-blue" fill="none" stroke-width="1.6"/><path d="M28,66 L50,66" class="s-blue" fill="none" stroke-width="1.6"/><path d="M90,60 L106,60" class="s-blue" fill="none" stroke-width="1.6"/><text x="80" y="30" class="t-blue" font-size="13" text-anchor="middle" font-weight="600">AND</text><text x="80" y="100" class="t-blue" font-size="12" text-anchor="middle">Y = AB</text><path d="M188,42 Q214,42 230,60 Q214,78 188,78 Q197,60 188,42 Z" class="s-green f-green" stroke-width="1.6"/><path d="M166,54 L193,54" class="s-green" fill="none" stroke-width="1.6"/><path d="M166,66 L193,66" class="s-green" fill="none" stroke-width="1.6"/><path d="M230,60 L246,60" class="s-green" fill="none" stroke-width="1.6"/><text x="218" y="30" class="t-green" font-size="13" text-anchor="middle" font-weight="600">OR</text><text x="218" y="100" class="t-green" font-size="12" text-anchor="middle">Y = A + B</text><path d="M326,47 L352,60 L326,73 Z" class="s-gray f-gray" stroke-width="1.6"/><circle cx="356" cy="60" r="4" class="s-gray f-gray" stroke-width="1.6"/><path d="M304,60 L326,60" class="s-gray" fill="none" stroke-width="1.6"/><path d="M360,60 L376,60" class="s-gray" fill="none" stroke-width="1.6"/><text x="356" y="30" class="t-gray" font-size="13" text-anchor="middle" font-weight="600">NOT</text><text x="356" y="100" class="t-gray" font-size="12" text-anchor="middle">Y = A'</text><path d="M464,42 h22 a18,18 0 0 1 0,36 h-22 Z" class="s-purple f-purple" stroke-width="1.6"/><circle cx="508" cy="60" r="4" class="s-purple f-purple" stroke-width="1.6"/><path d="M442,54 L464,54" class="s-purple" fill="none" stroke-width="1.6"/><path d="M442,66 L464,66" class="s-purple" fill="none" stroke-width="1.6"/><path d="M512,60 L528,60" class="s-purple" fill="none" stroke-width="1.6"/><text x="494" y="30" class="t-purple" font-size="13" text-anchor="middle" font-weight="600">NAND</text><text x="494" y="100" class="t-purple" font-size="12" text-anchor="middle">Y = (AB)'</text><path d="M50,182 Q76,182 92,200 Q76,218 50,218 Q59,200 50,182 Z" class="s-teal f-teal" stroke-width="1.6"/><circle cx="96" cy="200" r="4" class="s-teal f-teal" stroke-width="1.6"/><path d="M28,194 L55,194" class="s-teal" fill="none" stroke-width="1.6"/><path d="M28,206 L55,206" class="s-teal" fill="none" stroke-width="1.6"/><path d="M100,200 L116,200" class="s-teal" fill="none" stroke-width="1.6"/><text x="80" y="170" class="t-teal" font-size="13" text-anchor="middle" font-weight="600">NOR</text><text x="80" y="240" class="t-teal" font-size="12" text-anchor="middle">Y = (A + B)'</text><path d="M194,182 Q220,182 236,200 Q220,218 194,218 Q203,200 194,182 Z" class="s-amber f-amber" stroke-width="1.6"/><path d="M188,182 Q197,200 188,218" class="s-amber" fill="none" stroke-width="1.6"/><path d="M166,194 L193,194" class="s-amber" fill="none" stroke-width="1.6"/><path d="M166,206 L193,206" class="s-amber" fill="none" stroke-width="1.6"/><path d="M236,200 L252,200" class="s-amber" fill="none" stroke-width="1.6"/><text x="218" y="170" class="t-amber" font-size="13" text-anchor="middle" font-weight="600">XOR</text><text x="218" y="240" class="t-amber" font-size="12" text-anchor="middle">Y = A ⊕ B</text><path d="M332,182 Q358,182 374,200 Q358,218 332,218 Q341,200 332,182 Z" class="s-pink f-pink" stroke-width="1.6"/><path d="M326,182 Q335,200 326,218" class="s-pink" fill="none" stroke-width="1.6"/><circle cx="378" cy="200" r="4" class="s-pink f-pink" stroke-width="1.6"/><path d="M304,194 L331,194" class="s-pink" fill="none" stroke-width="1.6"/><path d="M304,206 L331,206" class="s-pink" fill="none" stroke-width="1.6"/><path d="M382,200 L398,200" class="s-pink" fill="none" stroke-width="1.6"/><text x="356" y="170" class="t-pink" font-size="13" text-anchor="middle" font-weight="600">XNOR</text><text x="356" y="240" class="t-pink" font-size="12" text-anchor="middle">Y = (A ⊕ B)'</text><text x="494" y="200" class="t-mute" font-size="11" text-anchor="middle">Bubble = NOT</text><text x="494" y="218" class="t-mute" font-size="11" text-anchor="middle">on the output</text><text x="494" y="240" class="t-mute" font-size="11" text-anchor="middle">Extra curve =</text><text x="494" y="258" class="t-mute" font-size="11" text-anchor="middle">exclusive (XOR)</text></svg>
<div class="tw"><table><tr><th>A</th><th>B</th><th>AND $AB$</th><th>OR $A+B$</th><th>NAND $\overline{AB}$</th><th>NOR $\overline{A+B}$</th><th>XOR $A\oplus B$</th><th>XNOR $\overline{A\oplus B}$</th></tr>
<tr><td>0</td><td>0</td><td>0</td><td>0</td><td class="p">1</td><td class="p">1</td><td>0</td><td class="y">1</td></tr>
<tr><td>0</td><td>1</td><td>0</td><td class="g">1</td><td class="p">1</td><td>0</td><td class="y">1</td><td>0</td></tr>
<tr><td>1</td><td>0</td><td>0</td><td class="g">1</td><td class="p">1</td><td>0</td><td class="y">1</td><td>0</td></tr>
<tr><td>1</td><td>1</td><td class="g">1</td><td class="g">1</td><td>0</td><td>0</td><td>0</td><td class="y">1</td></tr></table></div>
<div class="cards">
<div class="card2 blue"><b>AND</b>Output 1 only when <b>all</b> inputs are 1. A 0 on any input forces 0.</div>
<div class="card2 green"><b>OR</b>Output 1 when <b>at least one</b> input is 1. A 1 on any input forces 1.</div>
<div class="card2 purple"><b>NAND / NOR</b>AND / OR followed by NOT. NAND is 0 only when all inputs are 1; NOR is 1 only when all inputs are 0.</div>
<div class="card2 amber"><b>XOR</b>1 when the inputs differ. With many inputs: 1 when the number of 1s is <b>odd</b> (a parity checker).</div>
<div class="card2 pink"><b>XNOR</b>1 when the inputs are equal (the equivalence or coincidence gate). It is a 1-bit comparator.</div>
<div class="card2 teal"><b>NOT (inverter)</b>One input, output is the complement. The bubble on any symbol means "invert here".</div>
</div>
<div class="box formula"><p class="t">Formula: XOR identities</p>
$$A\oplus B=\overline{A}B+A\overline{B},\qquad \overline{A\oplus B}=AB+\overline{A}\,\overline{B}$$
$$A\oplus0=A,\quad A\oplus1=\overline{A},\quad A\oplus A=0,\quad A\oplus\overline{A}=1,\quad A\oplus B\oplus C=\text{odd function}$$
<p>$A\oplus1=\overline{A}$ makes the XOR a <b>controlled inverter</b>: with control 0 the data passes, with control 1 it is inverted. You will use this in the adder-subtractor.</p></div>

<h3>Gates with more inputs</h3>
<p>AND and OR are commutative and associative, so a 3-input AND is just $ABC$, however the gates are cascaded. NAND and NOR are commutative but <b>not associative</b>: $\overline{\overline{AB}\,C}\ne\overline{ABC}$. So a 3-input NAND is defined as $\overline{ABC}$ (one gate), not as two 2-input NANDs in a chain. XOR and XNOR are associative; a multi-input XOR is built from 2-input XORs.</p>

<h3>The 16 functions of two variables (from your class slides)</h3>
<p>Two inputs give 4 rows, and each row can be 0 or 1, so there are $2^4=16$ different functions. In general $n$ variables give $2^{2^n}$ functions.</p>
<div class="tw"><table><tr><th>Function</th><th>Expression</th><th class="l">Name</th><th>Function</th><th>Expression</th><th class="l">Name</th></tr>
<tr><td>$F_0$</td><td>$0$</td><td class="l">null</td><td>$F_8$</td><td>$\overline{x+y}$</td><td class="l">NOR</td></tr>
<tr><td>$F_1$</td><td>$xy$</td><td class="l">AND</td><td>$F_9$</td><td>$xy+\overline{x}\,\overline{y}$</td><td class="l">equivalence (XNOR)</td></tr>
<tr><td>$F_2$</td><td>$x\overline{y}$</td><td class="l">inhibition (x but not y)</td><td>$F_{10}$</td><td>$\overline{y}$</td><td class="l">complement</td></tr>
<tr><td>$F_3$</td><td>$x$</td><td class="l">transfer</td><td>$F_{11}$</td><td>$x+\overline{y}$</td><td class="l">implication (if y then x)</td></tr>
<tr><td>$F_4$</td><td>$\overline{x}y$</td><td class="l">inhibition</td><td>$F_{12}$</td><td>$\overline{x}$</td><td class="l">complement</td></tr>
<tr><td>$F_5$</td><td>$y$</td><td class="l">transfer</td><td>$F_{13}$</td><td>$\overline{x}+y$</td><td class="l">implication (if x then y)</td></tr>
<tr><td>$F_6$</td><td>$x\oplus y$</td><td class="l">XOR</td><td>$F_{14}$</td><td>$\overline{xy}$</td><td class="l">NAND</td></tr>
<tr><td>$F_7$</td><td>$x+y$</td><td class="l">OR</td><td>$F_{15}$</td><td>$1$</td><td class="l">identity</td></tr></table></div>
<p>Two are constants, four are unary (transfer, complement), and ten use binary operators that define eight different operations. Inhibition and implication are not commutative or associative, so they are not made as standard gates. That leaves the standard set: AND, OR, NOT, NAND, NOR, XOR, XNOR (plus the buffer).</p>

<h2>Timing diagrams</h2>
<p>A gate reacts to its inputs at every instant, so its output waveform can be drawn interval by interval. Read the inputs in each time slot and apply the truth table.</p>
<svg viewBox="0 0 560 240" class="fig" role="img" aria-label="Timing diagram of AND, OR and XOR outputs for given input waveforms"><path d="M80,22 L80,228" class="s-gray" fill="none" stroke-width="0.8" stroke-dasharray="4 3"/><path d="M138,22 L138,228" class="s-gray" fill="none" stroke-width="0.8" stroke-dasharray="4 3"/><path d="M196,22 L196,228" class="s-gray" fill="none" stroke-width="0.8" stroke-dasharray="4 3"/><path d="M254,22 L254,228" class="s-gray" fill="none" stroke-width="0.8" stroke-dasharray="4 3"/><path d="M312,22 L312,228" class="s-gray" fill="none" stroke-width="0.8" stroke-dasharray="4 3"/><path d="M370,22 L370,228" class="s-gray" fill="none" stroke-width="0.8" stroke-dasharray="4 3"/><path d="M428,22 L428,228" class="s-gray" fill="none" stroke-width="0.8" stroke-dasharray="4 3"/><path d="M486,22 L486,228" class="s-gray" fill="none" stroke-width="0.8" stroke-dasharray="4 3"/><path d="M544,22 L544,228" class="s-gray" fill="none" stroke-width="0.8" stroke-dasharray="4 3"/><text x="109" y="16" class="t-mute" font-size="10" text-anchor="middle">t1</text><text x="167" y="16" class="t-mute" font-size="10" text-anchor="middle">t2</text><text x="225" y="16" class="t-mute" font-size="10" text-anchor="middle">t3</text><text x="283" y="16" class="t-mute" font-size="10" text-anchor="middle">t4</text><text x="341" y="16" class="t-mute" font-size="10" text-anchor="middle">t5</text><text x="399" y="16" class="t-mute" font-size="10" text-anchor="middle">t6</text><text x="457" y="16" class="t-mute" font-size="10" text-anchor="middle">t7</text><text x="515" y="16" class="t-mute" font-size="10" text-anchor="middle">t8</text><text x="68" y="52" class="t-blue" font-size="13" text-anchor="end" font-weight="600">A</text><path d="M80,60 L138,60 L138,60 L138,36 L196,36 L196,36 L196,36 L254,36 L254,36 L254,60 L312,60 L312,60 L312,36 L370,36 L370,36 L370,60 L428,60 L428,60 L428,60 L486,60 L486,60 L486,36 L544,36" class="s-blue" fill="none" stroke-width="2.2"/><text x="68" y="92" class="t-blue" font-size="13" text-anchor="end" font-weight="600">B</text><path d="M80,100 L138,100 L138,100 L138,100 L196,100 L196,100 L196,76 L254,76 L254,76 L254,76 L312,76 L312,76 L312,76 L370,76 L370,76 L370,100 L428,100 L428,100 L428,76 L486,76 L486,76 L486,100 L544,100" class="s-blue" fill="none" stroke-width="2.2"/><text x="68" y="132" class="t-green" font-size="13" text-anchor="end" font-weight="600">A·B</text><path d="M80,140 L138,140 L138,140 L138,140 L196,140 L196,140 L196,116 L254,116 L254,116 L254,140 L312,140 L312,140 L312,116 L370,116 L370,116 L370,140 L428,140 L428,140 L428,140 L486,140 L486,140 L486,140 L544,140" class="s-green" fill="none" stroke-width="2.2"/><text x="68" y="172" class="t-purple" font-size="13" text-anchor="end" font-weight="600">A+B</text><path d="M80,180 L138,180 L138,180 L138,156 L196,156 L196,156 L196,156 L254,156 L254,156 L254,156 L312,156 L312,156 L312,156 L370,156 L370,156 L370,180 L428,180 L428,180 L428,156 L486,156 L486,156 L486,156 L544,156" class="s-purple" fill="none" stroke-width="2.2"/><text x="68" y="212" class="t-amber" font-size="13" text-anchor="end" font-weight="600">A⊕B</text><path d="M80,220 L138,220 L138,220 L138,196 L196,196 L196,196 L196,220 L254,220 L254,220 L254,196 L312,196 L312,196 L312,220 L370,220 L370,220 L370,220 L428,220 L428,220 L428,196 L486,196 L486,196 L486,196 L544,196" class="s-amber" fill="none" stroke-width="2.2"/></svg>

<div class="tool" data-tool="gate"><p class="tt">Gate playground <span>pick a gate, tap the inputs</span></p>
<div class="row" data-x="gates"><button type="button" class="btn p" data-g="AND">AND</button><button type="button" class="btn" data-g="OR">OR</button><button type="button" class="btn" data-g="NOT">NOT</button><button type="button" class="btn" data-g="NAND">NAND</button><button type="button" class="btn" data-g="NOR">NOR</button><button type="button" class="btn" data-g="XOR">XOR</button><button type="button" class="btn" data-g="XNOR">XNOR</button></div>
<div class="row"><button type="button" class="btn" data-i="0">A = 1</button><button type="button" class="btn" data-i="1">B = 0</button><button type="button" class="btn" data-i="2">C = 0</button><label>inputs <select data-x="n"><option>2</option><option>3</option></select></label></div>
<div data-x="pic"></div><div class="out" data-x="info"></div><div data-x="tt"></div></div>

<h2>Universal gates</h2>
<div class="box def"><p class="t">Definition</p><p>A gate is <b>universal</b> if AND, OR and NOT (and therefore every Boolean function) can be built from it alone. NAND and NOR are universal. AND alone or OR alone is not, because neither can make a NOT.</p></div>
<svg viewBox="0 0 560 240" class="fig" role="img" aria-label="NAND gates used to make NOT, AND and OR"><text x="280" y="16" class="t-purple" font-size="13" text-anchor="middle" font-weight="600">NAND is universal: NOT = 1 gate, AND = 2, OR = 3</text><path d="M60,52 h22 a18,18 0 0 1 0,36 h-22 Z" class="s-purple f-purple" stroke-width="1.6"/><circle cx="104" cy="70" r="4" class="s-purple f-purple" stroke-width="1.6"/><circle cx="40" cy="70" r="2.8" fill="currentColor"/><path d="M20,70 L40,70 L40,64 L60,64" class="s-purple" fill="none" stroke-width="1.6"/><path d="M40,70 L40,76 L60,76" class="s-purple" fill="none" stroke-width="1.6"/><path d="M108,70 L128,70" class="s-purple" fill="none" stroke-width="1.6"/><text x="14" y="74" class="t-purple" font-size="12" text-anchor="end">A</text><text x="132" y="74" class="t-purple" font-size="12" text-anchor="start" font-weight="600">A'</text><text x="80" y="120" class="t-mute" font-size="11" text-anchor="middle">NOT: tie inputs</text><path d="M200,52 h22 a18,18 0 0 1 0,36 h-22 Z" class="s-purple f-purple" stroke-width="1.6"/><circle cx="244" cy="70" r="4" class="s-purple f-purple" stroke-width="1.6"/><path d="M180,64 L200,64" class="s-purple" fill="none" stroke-width="1.6"/><path d="M180,76 L200,76" class="s-purple" fill="none" stroke-width="1.6"/><text x="176" y="68" class="t-purple" font-size="12" text-anchor="end">A</text><text x="176" y="80" class="t-purple" font-size="12" text-anchor="end">B</text><path d="M272,52 h22 a18,18 0 0 1 0,36 h-22 Z" class="s-purple f-purple" stroke-width="1.6"/><circle cx="316" cy="70" r="4" class="s-purple f-purple" stroke-width="1.6"/><circle cx="260" cy="70" r="2.8" fill="currentColor"/><path d="M248,70 L260,70 L260,64 L272,64" class="s-purple" fill="none" stroke-width="1.6"/><path d="M260,70 L260,76 L272,76" class="s-purple" fill="none" stroke-width="1.6"/><path d="M320,70 L334,70" class="s-purple" fill="none" stroke-width="1.6"/><text x="338" y="74" class="t-purple" font-size="12" text-anchor="start" font-weight="600">AB</text><text x="260" y="120" class="t-mute" font-size="11" text-anchor="middle">AND: gate + inverter</text><path d="M360,142 h22 a18,18 0 0 1 0,36 h-22 Z" class="s-purple f-purple" stroke-width="1.6"/><circle cx="404" cy="160" r="4" class="s-purple f-purple" stroke-width="1.6"/><path d="M360,194 h22 a18,18 0 0 1 0,36 h-22 Z" class="s-purple f-purple" stroke-width="1.6"/><circle cx="404" cy="212" r="4" class="s-purple f-purple" stroke-width="1.6"/><path d="M340,154 L360,154" class="s-purple" fill="none" stroke-width="1.6"/><path d="M340,166 L360,166" class="s-purple" fill="none" stroke-width="1.6"/><path d="M340,154 L340,166" class="s-purple" fill="none" stroke-width="1.6"/><text x="334" y="164" class="t-purple" font-size="12" text-anchor="end">A</text><path d="M340,206 L360,206" class="s-purple" fill="none" stroke-width="1.6"/><path d="M340,218 L360,218" class="s-purple" fill="none" stroke-width="1.6"/><path d="M340,206 L340,218" class="s-purple" fill="none" stroke-width="1.6"/><text x="334" y="216" class="t-purple" font-size="12" text-anchor="end">B</text><path d="M440,168 h22 a18,18 0 0 1 0,36 h-22 Z" class="s-purple f-purple" stroke-width="1.6"/><circle cx="484" cy="186" r="4" class="s-purple f-purple" stroke-width="1.6"/><path d="M408,160 L428,160 L428,180 L440,180" class="s-purple" fill="none" stroke-width="1.6"/><path d="M408,212 L428,212 L428,192 L440,192" class="s-purple" fill="none" stroke-width="1.6"/><path d="M488,186 L500,186" class="s-purple" fill="none" stroke-width="1.6"/><text x="502" y="190" class="t-purple" font-size="12" text-anchor="start" font-weight="600">A+B</text><text x="300" y="180" class="t-mute" font-size="11" text-anchor="end">OR: invert each input,</text><text x="300" y="196" class="t-mute" font-size="11" text-anchor="end">then NAND them</text></svg>
<div class="steps">
<div class="st"><b>NOT from NAND.</b> Tie both inputs together: $\overline{A\cdot A}=\overline{A}$ (idempotent law). Or tie one input to 1: $\overline{A\cdot1}=\overline{A}$.</div>
<div class="st"><b>AND from NAND.</b> A NAND gives $\overline{AB}$; a second NAND used as an inverter gives $\overline{\overline{AB}}=AB$. Two gates.</div>
<div class="st"><b>OR from NAND.</b> Invert each input, then NAND: $\overline{\overline{A}\cdot\overline{B}}=\overline{\overline{A}}+\overline{\overline{B}}=A+B$ by De Morgan. Three gates.</div>
<div class="st"><b>NOR from NAND.</b> OR from NAND followed by one more inverter: four gates.</div>
</div>
<svg viewBox="0 0 560 240" class="fig" role="img" aria-label="NOR gates used to make NOT, AND and OR"><text x="280" y="16" class="t-teal" font-size="13" text-anchor="middle" font-weight="600">NOR is universal: NOT = 1 gate, OR = 2, AND = 3</text><path d="M60,52 Q86,52 102,70 Q86,88 60,88 Q69,70 60,52 Z" class="s-teal f-teal" stroke-width="1.6"/><circle cx="106" cy="70" r="4" class="s-teal f-teal" stroke-width="1.6"/><circle cx="40" cy="70" r="2.8" fill="currentColor"/><path d="M20,70 L40,70 L40,64 L65,64" class="s-teal" fill="none" stroke-width="1.6"/><path d="M40,70 L40,76 L65,76" class="s-teal" fill="none" stroke-width="1.6"/><path d="M110,70 L130,70" class="s-teal" fill="none" stroke-width="1.6"/><text x="14" y="74" class="t-teal" font-size="12" text-anchor="end">A</text><text x="134" y="74" class="t-teal" font-size="12" text-anchor="start" font-weight="600">A'</text><text x="80" y="120" class="t-mute" font-size="11" text-anchor="middle">NOT: tie inputs</text><path d="M200,52 Q226,52 242,70 Q226,88 200,88 Q209,70 200,52 Z" class="s-teal f-teal" stroke-width="1.6"/><circle cx="246" cy="70" r="4" class="s-teal f-teal" stroke-width="1.6"/><path d="M180,64 L205,64" class="s-teal" fill="none" stroke-width="1.6"/><path d="M180,76 L205,76" class="s-teal" fill="none" stroke-width="1.6"/><text x="176" y="68" class="t-teal" font-size="12" text-anchor="end">A</text><text x="176" y="80" class="t-teal" font-size="12" text-anchor="end">B</text><path d="M274,52 Q300,52 316,70 Q300,88 274,88 Q283,70 274,52 Z" class="s-teal f-teal" stroke-width="1.6"/><circle cx="320" cy="70" r="4" class="s-teal f-teal" stroke-width="1.6"/><circle cx="262" cy="70" r="2.8" fill="currentColor"/><path d="M250,70 L262,70 L262,64 L279,64" class="s-teal" fill="none" stroke-width="1.6"/><path d="M262,70 L262,76 L279,76" class="s-teal" fill="none" stroke-width="1.6"/><path d="M324,70 L338,70" class="s-teal" fill="none" stroke-width="1.6"/><text x="342" y="74" class="t-teal" font-size="12" text-anchor="start" font-weight="600">A+B</text><text x="260" y="120" class="t-mute" font-size="11" text-anchor="middle">OR: gate + inverter</text><path d="M360,142 Q386,142 402,160 Q386,178 360,178 Q369,160 360,142 Z" class="s-teal f-teal" stroke-width="1.6"/><circle cx="406" cy="160" r="4" class="s-teal f-teal" stroke-width="1.6"/><path d="M360,194 Q386,194 402,212 Q386,230 360,230 Q369,212 360,194 Z" class="s-teal f-teal" stroke-width="1.6"/><circle cx="406" cy="212" r="4" class="s-teal f-teal" stroke-width="1.6"/><path d="M340,154 L365,154" class="s-teal" fill="none" stroke-width="1.6"/><path d="M340,166 L365,166" class="s-teal" fill="none" stroke-width="1.6"/><path d="M340,154 L340,166" class="s-teal" fill="none" stroke-width="1.6"/><text x="334" y="164" class="t-teal" font-size="12" text-anchor="end">A</text><path d="M340,206 L365,206" class="s-teal" fill="none" stroke-width="1.6"/><path d="M340,218 L365,218" class="s-teal" fill="none" stroke-width="1.6"/><path d="M340,206 L340,218" class="s-teal" fill="none" stroke-width="1.6"/><text x="334" y="216" class="t-teal" font-size="12" text-anchor="end">B</text><path d="M440,168 Q466,168 482,186 Q466,204 440,204 Q449,186 440,168 Z" class="s-teal f-teal" stroke-width="1.6"/><circle cx="486" cy="186" r="4" class="s-teal f-teal" stroke-width="1.6"/><path d="M410,160 L428,160 L428,180 L445,180" class="s-teal" fill="none" stroke-width="1.6"/><path d="M410,212 L428,212 L428,192 L445,192" class="s-teal" fill="none" stroke-width="1.6"/><path d="M490,186 L502,186" class="s-teal" fill="none" stroke-width="1.6"/><text x="504" y="190" class="t-teal" font-size="12" text-anchor="start" font-weight="600">AB</text><text x="300" y="180" class="t-mute" font-size="11" text-anchor="end">AND: invert each input,</text><text x="300" y="196" class="t-mute" font-size="11" text-anchor="end">then NOR them</text></svg>
<p>By duality, NOR gives NOT with 1 gate ($\overline{A+A}=\overline{A}$), OR with 2 (NOR + inverter) and AND with 3 ($\overline{\overline{A}+\overline{B}}=AB$).</p>
<div class="box"><p class="t">Gate count summary</p>
<div class="tw"><table><tr><th>Build</th><th>With NAND only</th><th>With NOR only</th></tr>
<tr><td>NOT</td><td>1</td><td>1</td></tr><tr><td>AND</td><td class="g">2</td><td>3</td></tr><tr><td>OR</td><td>3</td><td class="g">2</td></tr><tr><td>NAND</td><td>1</td><td>4</td></tr><tr><td>NOR</td><td>4</td><td>1</td></tr><tr><td>XOR</td><td class="g">4</td><td>5</td></tr><tr><td>XNOR</td><td>5</td><td class="g">4</td></tr></table></div></div>

<h3>Alternative symbols</h3>
<p>De Morgan's theorem gives each NAND and NOR a second symbol. A NAND (AND-invert) is the same as invert-OR; a NOR (OR-invert) is the same as invert-AND. Drawing the right shape at the right place makes bubbles cancel visibly, which is the whole trick of NAND/NOR conversion in Lesson 8.</p>
<svg viewBox="0 0 520 130" class="fig" role="img" aria-label="NAND equals invert-OR and NOR equals invert-AND"><path d="M30,42 h22 a18,18 0 0 1 0,36 h-22 Z" class="s-purple f-purple" stroke-width="1.6"/><circle cx="74" cy="60" r="4" class="s-purple f-purple" stroke-width="1.6"/><path d="M10,54 L30,54" class="s-purple" fill="none" stroke-width="1.6"/><path d="M10,66 L30,66" class="s-purple" fill="none" stroke-width="1.6"/><text x="55" y="100" class="t-purple" font-size="12" text-anchor="middle">(AB)'</text><text x="120" y="64" class="t-acc" font-size="20" text-anchor="middle" font-weight="600">=</text><circle cx="146" cy="51" r="4" class="s-purple f-purple" stroke-width="1.6"/><circle cx="146" cy="69" r="4" class="s-purple f-purple" stroke-width="1.6"/><path d="M150,42 Q176,42 192,60 Q176,78 150,78 Q159,60 150,42 Z" class="s-purple f-purple" stroke-width="1.6"/><path d="M132,51 L142,51" class="s-purple" fill="none" stroke-width="1.6"/><path d="M132,69 L142,69" class="s-purple" fill="none" stroke-width="1.6"/><text x="175" y="100" class="t-purple" font-size="12" text-anchor="middle">A' + B'</text><path d="M290,42 Q316,42 332,60 Q316,78 290,78 Q299,60 290,42 Z" class="s-teal f-teal" stroke-width="1.6"/><circle cx="336" cy="60" r="4" class="s-teal f-teal" stroke-width="1.6"/><path d="M270,54 L295,54" class="s-teal" fill="none" stroke-width="1.6"/><path d="M270,66 L295,66" class="s-teal" fill="none" stroke-width="1.6"/><text x="315" y="100" class="t-teal" font-size="12" text-anchor="middle">(A + B)'</text><text x="380" y="64" class="t-acc" font-size="20" text-anchor="middle" font-weight="600">=</text><circle cx="406" cy="51" r="4" class="s-teal f-teal" stroke-width="1.6"/><circle cx="406" cy="69" r="4" class="s-teal f-teal" stroke-width="1.6"/><path d="M410,42 h22 a18,18 0 0 1 0,36 h-22 Z" class="s-teal f-teal" stroke-width="1.6"/><path d="M392,51 L402,51" class="s-teal" fill="none" stroke-width="1.6"/><path d="M392,69 L402,69" class="s-teal" fill="none" stroke-width="1.6"/><text x="435" y="100" class="t-teal" font-size="12" text-anchor="middle">A'B'</text></svg>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Build an XOR gate from four NAND gates and prove it works.</p>
<p class="sol">Solution</p>
<ol><li>$G_1=\overline{AB}$, $G_2=\overline{A\,G_1}$, $G_3=\overline{B\,G_1}$, $Y=\overline{G_2G_3}$ (figure below).</li>
<li>By De Morgan, $Y=\overline{G_2}+\overline{G_3}=A\,G_1+B\,G_1=(A+B)\overline{AB}$.</li>
<li>$(A+B)(\overline{A}+\overline{B})=A\overline{A}+A\overline{B}+\overline{A}B+B\overline{B}=A\overline{B}+\overline{A}B$.</li>
<li>Check $A=B=1$: $G_1=0$, $G_2=G_3=1$, $Y=0$. Check $A=1,B=0$: $G_1=1$, $G_2=0$, $G_3=1$, $Y=1$.</li></ol>
<p class="ans">Answer: $Y=A\oplus B$ with 4 NAND gates.</p></div>
<svg viewBox="0 0 520 200" class="fig" role="img" aria-label="Exclusive-OR built from four NAND gates"><path d="M120,82 h22 a18,18 0 0 1 0,36 h-22 Z" class="s-purple f-purple" stroke-width="1.6"/><circle cx="164" cy="100" r="4" class="s-purple f-purple" stroke-width="1.6"/><text x="140" y="140" class="t-purple" font-size="11" text-anchor="middle">G1</text><path d="M250,37 h22 a18,18 0 0 1 0,36 h-22 Z" class="s-purple f-purple" stroke-width="1.6"/><circle cx="294" cy="55" r="4" class="s-purple f-purple" stroke-width="1.6"/><text x="270" y="30" class="t-purple" font-size="11" text-anchor="middle">G2</text><path d="M250,127 h22 a18,18 0 0 1 0,36 h-22 Z" class="s-purple f-purple" stroke-width="1.6"/><circle cx="294" cy="145" r="4" class="s-purple f-purple" stroke-width="1.6"/><text x="270" y="182" class="t-purple" font-size="11" text-anchor="middle">G3</text><path d="M380,82 h22 a18,18 0 0 1 0,36 h-22 Z" class="s-purple f-purple" stroke-width="1.6"/><circle cx="424" cy="100" r="4" class="s-purple f-purple" stroke-width="1.6"/><text x="400" y="140" class="t-purple" font-size="11" text-anchor="middle">G4</text><path d="M30,46 L225,46 L250,49" class="s-blue" fill="none" stroke-width="1.6"/><text x="24" y="50" class="t-blue" font-size="13" text-anchor="end" font-weight="600">A</text><path d="M30,154 L225,154 L250,151" class="s-blue" fill="none" stroke-width="1.6"/><text x="24" y="158" class="t-blue" font-size="13" text-anchor="end" font-weight="600">B</text><circle cx="80" cy="46" r="2.8" fill="currentColor"/><path d="M80,46 L80,94 L120,94" class="s-blue" fill="none" stroke-width="1.6"/><circle cx="100" cy="154" r="2.8" fill="currentColor"/><path d="M100,154 L100,106 L120,106" class="s-blue" fill="none" stroke-width="1.6"/><circle cx="200" cy="100" r="2.8" fill="currentColor"/><path d="M168,100 L200,100 L200,61 L250,61" class="s-amber" fill="none" stroke-width="1.6"/><path d="M200,100 L200,139 L250,139" class="s-amber" fill="none" stroke-width="1.6"/><text x="186" y="92" class="t-amber" font-size="11" text-anchor="end">(AB)'</text><path d="M298,55 L350,55 L350,94 L380,94" class="s-green" fill="none" stroke-width="1.6"/><path d="M298,145 L350,145 L350,106 L380,106" class="s-green" fill="none" stroke-width="1.6"/><path d="M428,100 L500,100" class="s-red" fill="none" stroke-width="1.6"/><text x="496" y="92" class="t-red" font-size="13" text-anchor="end" font-weight="600">A ⊕ B</text><text x="330" y="48" class="t-green" font-size="10" text-anchor="end">A(AB)'</text><text x="330" y="165" class="t-green" font-size="10" text-anchor="end">B(AB)'</text></svg>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Implement $F=AB+CD$ using (a) AND-OR gates, (b) NAND gates only. Count the gates.</p>
<p class="sol">Solution</p>
<ol><li>(a) Two 2-input AND gates make $AB$ and $CD$; one 2-input OR adds them: 3 gates.</li>
<li>(b) Double-complement and apply De Morgan: $F=\overline{\overline{AB+CD}}=\overline{\overline{AB}\cdot\overline{CD}}$.</li>
<li>So NAND$(A,B)$ and NAND$(C,D)$ feed a third NAND. 3 NAND gates, same structure as AND-OR.</li></ol>
<p class="ans">Answer: $F=\overline{\overline{AB}\cdot\overline{CD}}$: 3 NAND gates (one 7400 chip has four).</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Show that $\overline{\overline{AB}\,C}\ne\overline{ABC}$, so NAND is not associative.</p>
<p class="sol">Solution</p>
<ol><li>$\overline{\overline{AB}\,C}=AB+\overline{C}$ by De Morgan.</li>
<li>$\overline{ABC}=\overline{A}+\overline{B}+\overline{C}$.</li>
<li>Try $A=B=C=0$: the first is $0+1=1$, the second is $1$. Try $A=B=0$, $C=1$: the first is $0+0=0$, the second is $1$. They differ.</li></ol>
<p class="ans">Answer: not equal, so a 3-input NAND must be a single gate $\overline{ABC}$, not two cascaded 2-input NANDs.</p></div>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">A 3-input XOR has inputs $A=1$, $B=1$, $C=1$. What is its output, and what does a 4-input XOR compute?</p>
<p class="sol">Solution</p>
<ol><li>$1\oplus1=0$, then $0\oplus1=1$.</li>
<li>In general the XOR of many bits is 1 exactly when the number of 1s is odd.</li>
<li>So a 4-input XOR is an odd-parity detector: adding its output as a fifth bit makes the total number of 1s even (an even-parity generator).</li></ol>
<p class="ans">Answer: output 1; a multi-input XOR computes odd parity.</p></div>

<div class="box warn"><p class="t">Common mistakes</p><ul>
<li>Writing $\overline{AB}=\overline{A}\,\overline{B}$. The correct De Morgan is $\overline{AB}=\overline{A}+\overline{B}$.</li>
<li>Thinking XNOR of three inputs is "all equal". $\overline{A\oplus B\oplus C}$ is 1 when the number of 1s is even (for example $A=1,B=1,C=0$).</li>
<li>Cascading two 2-input NANDs to make a 3-input NAND.</li>
<li>Forgetting that a NAND-only answer must also make the inverters from NANDs (and count them).</li></ul></div>
<div class="box tip"><p class="t">Exam tip</p><p>For "prove NAND is universal", draw all three (NOT, AND, OR) with the equation under each. Half the marks are for the De Morgan step under the OR circuit.</p></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">NAND output is 0 when</div><div class="bk">all inputs are 1</div></div>
<div class="flip"><div class="fr">NOR output is 1 when</div><div class="bk">all inputs are 0</div></div>
<div class="flip"><div class="fr">$A\oplus1$</div><div class="bk">$\overline{A}$ (controlled inverter)</div></div>
<div class="flip"><div class="fr">Functions of $n$ variables</div><div class="bk">$2^{2^n}$ (16 for two variables)</div></div>
<div class="flip"><div class="fr">OR from NAND gates</div><div class="bk">3 gates: invert A, invert B, NAND them</div></div>
<div class="flip"><div class="fr">AND from NOR gates</div><div class="bk">3 gates: invert A, invert B, NOR them</div></div>
<div class="flip"><div class="fr">XOR from NAND gates</div><div class="bk">4 gates</div></div>
<div class="flip"><div class="fr">Invert-OR symbol equals</div><div class="bk">NAND</div></div>
</div>
`,
  quiz: [
    {q: String.raw`Which gate gives output 1 only when all its inputs are 0?`, o: ['NAND', 'NOR', 'XNOR', 'AND'], a: 1, w: 'NOR = NOT(OR); OR is 0 only when all inputs are 0.'},
    {q: String.raw`Which pair are universal gates?`, o: ['AND, OR', 'XOR, XNOR', 'NAND, NOR', 'NOT, AND'], a: 2, w: 'AND, OR and NOT can each be built from NAND alone or from NOR alone.'},
    {q: String.raw`Minimum number of 2-input NAND gates to make a 2-input OR`, o: ['1', '2', '3', '4'], a: 2, w: String.raw`Two NANDs as inverters and one NAND: $\overline{\overline{A}\,\overline{B}}=A+B$.`},
    {q: String.raw`Minimum number of 2-input NOR gates to make a 2-input AND`, o: ['2', '3', '4', '5'], a: 1, w: String.raw`$\overline{\overline{A}+\overline{B}}=AB$: two inverters and one NOR.`},
    {q: String.raw`$A\oplus1$ equals`, o: ['A', String.raw`$\overline{A}$`, '1', '0'], a: 1, w: String.raw`$A\oplus1=A\cdot0+\overline{A}\cdot1=\overline{A}$.`},
    {q: String.raw`A 3-input XOR gate has inputs 1, 0, 1. Its output is`, o: ['0', '1', 'undefined', 'same as AND'], a: 0, w: 'Two 1s is an even number, so the XOR (odd function) is 0.'},
    {q: String.raw`How many different Boolean functions of 3 variables exist?`, o: ['8', '16', '64', '256'], a: 3, w: String.raw`$2^{2^3}=2^8=256$.`},
    {q: String.raw`Which of these is NOT associative?`, o: ['AND', 'OR', 'XOR', 'NAND'], a: 3, w: String.raw`$\overline{\overline{AB}C}=AB+\overline{C}$ but $\overline{A\overline{BC}}=\overline{A}+BC$.`},
    {q: String.raw`A NAND gate is equivalent to`, o: ['an OR gate with inverted inputs', 'an AND gate with inverted inputs', 'a NOR gate', 'an XOR gate'], a: 0, w: String.raw`$\overline{AB}=\overline{A}+\overline{B}$: invert-OR.`},
    {q: String.raw`The function $F_{2}=x\overline{y}$ in the 16-function table is called`, o: ['implication', 'inhibition', 'transfer', 'equivalence'], a: 1, w: 'x but not y: y inhibits x.'},
    {q: String.raw`Which gate acts as a 1-bit equality comparator?`, o: ['XOR', 'XNOR', 'NAND', 'OR'], a: 1, w: 'XNOR is 1 exactly when the two bits are equal.'},
    {q: String.raw`Spot the error: "A NOT gate can be made from a NAND by tying one input to 0."`, o: ['correct', 'it must be tied to 1 (or to the other input)', 'it must be tied to the output', 'NAND cannot make NOT'], a: 1, w: String.raw`$\overline{A\cdot0}=1$ always. Tie to 1: $\overline{A\cdot1}=\overline{A}$.`},
    {q: String.raw`In the timing diagram of this lesson, during slot t5 ($A=1$, $B=1$) the XOR output is`, o: ['0', '1', 'same as B', 'undefined'], a: 0, w: 'Equal inputs give XOR = 0.'},
    {q: String.raw`Number of 2-input NAND gates needed for $F=AB+CD$`, o: ['2', '3', '4', '5'], a: 1, w: String.raw`$F=\overline{\overline{AB}\cdot\overline{CD}}$: three NANDs, no inverters.`},
    {q: String.raw`For a NOR gate with inputs A and B, if A = 1 the output is`, o: ['B', String.raw`$\overline{B}$`, '0', '1'], a: 2, w: 'A 1 forces OR to 1, so NOR is 0 regardless of B.'}
  ],
  exam: [
    {q: String.raw`What are universal gates? Show how NOT, AND and OR gates are realised using (a) only NAND gates and (b) only NOR gates. Write the Boolean expression at each gate output.`, m: 10, ans: String.raw`<p>A universal gate can realise AND, OR and NOT, and hence any Boolean function. NAND and NOR are universal.</p><p>(a) NAND: NOT: $\overline{A\cdot A}=\overline{A}$ (1 gate). AND: $\overline{\overline{AB}}=AB$ (NAND + NAND-inverter, 2 gates). OR: $\overline{\overline{A}\cdot\overline{B}}=A+B$ (two NAND-inverters + NAND, 3 gates).</p><p>(b) NOR: NOT: $\overline{A+A}=\overline{A}$ (1). OR: $\overline{\overline{A+B}}=A+B$ (2). AND: $\overline{\overline{A}+\overline{B}}=AB$ (3).</p><p>Diagrams as in the two figures of this lesson. Marks: definition 2, each of six circuits with expression 4/3 each.</p>`},
    {q: String.raw`Draw the symbol, truth table and Boolean expression of each of the seven basic gates.`, m: 7, ans: String.raw`<p>AND $Y=AB$ (1 only for 11); OR $Y=A+B$ (0 only for 00); NOT $Y=\overline{A}$; NAND $Y=\overline{AB}$ (0 only for 11); NOR $Y=\overline{A+B}$ (1 only for 00); XOR $Y=A\oplus B=\overline{A}B+A\overline{B}$ (1 for 01, 10); XNOR $Y=\overline{A\oplus B}=AB+\overline{A}\,\overline{B}$ (1 for 00, 11). Symbols as in the gallery figure: bubble = inversion, extra input curve = exclusive.</p>`},
    {q: String.raw`Realise a 2-input XOR gate using only NAND gates and verify with a truth table.`, m: 5, ans: String.raw`<p>$G_1=\overline{AB}$, $G_2=\overline{AG_1}$, $G_3=\overline{BG_1}$, $Y=\overline{G_2G_3}=AG_1+BG_1=(A+B)(\overline{A}+\overline{B})=A\overline{B}+\overline{A}B$.</p><div class="tw"><table><tr><th>A</th><th>B</th><th>$G_1$</th><th>$G_2$</th><th>$G_3$</th><th>Y</th></tr><tr><td>0</td><td>0</td><td>1</td><td>1</td><td>1</td><td>0</td></tr><tr><td>0</td><td>1</td><td>1</td><td>1</td><td>0</td><td>1</td></tr><tr><td>1</td><td>0</td><td>1</td><td>0</td><td>1</td><td>1</td></tr><tr><td>1</td><td>1</td><td>0</td><td>1</td><td>1</td><td>0</td></tr></table></div><p>Y matches XOR. 4 NAND gates.</p>`},
    {q: String.raw`List the 16 Boolean functions of two variables with their names. Why are only some of them used as standard gates?`, m: 8, ans: String.raw`<p>Table as in the lesson: $F_0=0$ null, $F_1=xy$ AND, $F_2=x\overline{y}$ inhibition, $F_3=x$ transfer, $F_4=\overline{x}y$ inhibition, $F_5=y$ transfer, $F_6=x\oplus y$ XOR, $F_7=x+y$ OR, $F_8=\overline{x+y}$ NOR, $F_9=\overline{x\oplus y}$ equivalence, $F_{10}=\overline{y}$, $F_{12}=\overline{x}$ complement, $F_{11}=x+\overline{y}$, $F_{13}=\overline{x}+y$ implication, $F_{14}=\overline{xy}$ NAND, $F_{15}=1$ identity.</p><p>Constants and transfers need no gate. Inhibition and implication are neither commutative nor associative, so they are awkward to extend to more inputs. The useful, easily built gates are AND, OR, NOT, NAND, NOR, XOR, XNOR and buffer.</p>`},
    {q: String.raw`Inputs A and B have the waveforms of the timing figure in this lesson. Sketch the outputs of NAND and NOR gates for the 8 time slots.`, m: 5, ans: String.raw`<p>From the figure, slot by slot: $A=0,1,1,0,1,0,0,1$ and $B=0,0,1,1,1,0,1,0$.</p><p>NAND $=\overline{AB}$: $AB=0,0,1,0,1,0,0,0$, so NAND $=1,1,0,1,0,1,1,1$.</p><p>NOR $=\overline{A+B}$: $A+B=0,1,1,1,1,0,1,1$, so NOR $=1,0,0,0,0,1,0,0$.</p><p>Draw each as a waveform aligned with the slots (high for 1, low for 0).</p>`},
    {q: String.raw`Prove that NAND and NOR are not associative but XOR is.`, m: 5, ans: String.raw`<p>NAND: $\overline{\overline{AB}C}=AB+\overline{C}$, $\overline{A\overline{BC}}=\overline{A}+BC$. At $A=B=C=0$: $1$ vs $1$; at $A=0,B=0,C=1$: $0$ vs $1$. Not equal.</p><p>NOR: $\overline{\overline{A+B}+C}=(A+B)\overline{C}$, $\overline{A+\overline{B+C}}=\overline{A}(B+C)$; at $A=1,B=C=0$: $1$ vs $0$. Not equal.</p><p>XOR: both $(A\oplus B)\oplus C$ and $A\oplus(B\oplus C)$ are 1 exactly when an odd number of A, B, C are 1, so they are equal for all 8 rows.</p>`}
  ],
  init: function (root) {
    var box = root.querySelector('[data-tool="gate"]'); if (!box) return;
    var g = 'AND', v = [1, 0, 0], n = 2;
    var pic = box.querySelector('[data-x="pic"]'), info = box.querySelector('[data-x="info"]'), tt = box.querySelector('[data-x="tt"]'), ns = box.querySelector('[data-x="n"]');
    var EX = {AND: 'Y = AB...', OR: 'Y = A + B + ...', NOT: "Y = A'", NAND: "Y = (AB...)'", NOR: "Y = (A + B + ...)'", XOR: 'Y = A XOR B XOR ... (1 when an odd number of inputs are 1)', XNOR: 'Y = (A XOR B ...)\' (1 when an even number of inputs are 1)'};
    function f(x) {
      var k = g === 'NOT' ? 1 : n, s = 0, a = 1, o = 0;
      for (var i = 0; i < k; i++) { a &= x[i]; o |= x[i]; s ^= x[i]; }
      return {AND: a, OR: o, NOT: 1 - x[0], NAND: 1 - a, NOR: 1 - o, XOR: s, XNOR: 1 - s}[g];
    }
    function draw() {
      var k = g === 'NOT' ? 1 : n, y = f(v), H = 36, cy = 70;
      var col = {AND: 'blue', OR: 'green', NOT: 'gray', NAND: 'purple', NOR: 'teal', XOR: 'amber', XNOR: 'pink'}[g];
      var c = 's-' + col + ' f-' + col, s = '<svg viewBox="0 0 320 140" class="fig" role="img" aria-label="' + g + ' gate, output ' + y + '">';
      var x0 = 110, out;
      if (g === 'NOT') { s += '<path d="M110,48 L150,70 L110,92 Z" class="' + c + '" stroke-width="2"/>'; out = 150; }
      else if (g === 'AND' || g === 'NAND') { s += '<path d="M110,40 h30 a30,30 0 0 1 0,60 h-30 Z" class="' + c + '" stroke-width="2"/>'; out = 170; }
      else { var X = (g === 'XOR' || g === 'XNOR') ? 118 : 110; s += '<path d="M' + X + ',40 Q' + (X + 40) + ',40 ' + (X + 62) + ',70 Q' + (X + 40) + ',100 ' + X + ',100 Q' + (X + 14) + ',70 ' + X + ',40 Z" class="' + c + '" stroke-width="2"/>'; if (X > 110) s += '<path d="M110,40 Q124,70 110,100" fill="none" class="s-' + col + '" stroke-width="2"/>'; out = X + 62; }
      if (/^N|XNOR/.test(g)) { s += '<circle cx="' + (out + 5) + '" cy="70" r="5" class="' + c + '" stroke-width="2"/>'; out += 10; }
      for (var i = 0; i < k; i++) {
        var yy = k === 1 ? 70 : (k === 2 ? 55 + 30 * i : 50 + 20 * i);
        s += '<path d="M30,' + yy + ' L' + (x0 + 4) + ',' + yy + '" class="' + (v[i] ? 's-green' : 's-gray') + '" stroke-width="3" fill="none"/>';
        s += '<text x="22" y="' + (yy + 4) + '" font-size="13" text-anchor="end" class="' + (v[i] ? 't-green' : 't-mute') + '">' + 'ABC'[i] + '=' + v[i] + '</text>';
      }
      s += '<path d="M' + out + ',70 L280,70" class="' + (y ? 's-green' : 's-gray') + '" stroke-width="3" fill="none"/><text x="286" y="75" font-size="16" font-weight="600" class="' + (y ? 't-green' : 't-mute') + '">' + y + '</text></svg>';
      pic.innerHTML = s;
      info.textContent = g + ': ' + EX[g] + '. Current output Y = ' + y + '.';
      var h = '<div class="tw"><table><tr>', r, j;
      for (j = 0; j < k; j++) h += '<th>' + 'ABC'[j] + '</th>';
      h += '<th>Y</th></tr>';
      for (r = 0; r < (1 << k); r++) {
        var x = [], same = true;
        for (j = 0; j < k; j++) { x.push((r >> (k - 1 - j)) & 1); if (x[j] !== v[j]) same = false; }
        h += '<tr' + (same ? ' class="hl"' : '') + '>';
        for (j = 0; j < k; j++) h += '<td>' + x[j] + '</td>';
        h += '<td>' + f(x) + '</td></tr>';
      }
      tt.innerHTML = h + '</table></div>';
      box.querySelectorAll('[data-g]').forEach(function (b) { b.className = 'btn' + (b.getAttribute('data-g') === g ? ' p' : ''); });
      box.querySelectorAll('[data-i]').forEach(function (b) { var i = +b.getAttribute('data-i'); b.textContent = 'ABC'[i] + ' = ' + v[i]; b.hidden = i >= k; b.className = 'btn' + (v[i] ? ' p' : ''); });
    }
    box.querySelectorAll('[data-g]').forEach(function (b) { b.addEventListener('click', function () { g = b.getAttribute('data-g'); draw(); }); });
    box.querySelectorAll('[data-i]').forEach(function (b) { b.addEventListener('click', function () { var i = +b.getAttribute('data-i'); v[i] = 1 - v[i]; draw(); }); });
    ns.addEventListener('change', function () { n = +ns.value; draw(); });
    draw();
  }
});

COURSE.lessons.push({
  id: 'm1-4',
  mod: 1,
  title: 'Boolean algebra: postulates, laws and theorems',
  min: 40,
  hy: true,
  html: String.raw`
<p class="lead">Boolean algebra is the arithmetic of 0 and 1, invented by George Boole in 1854. Every logic circuit is a Boolean expression, and a shorter expression is a cheaper, faster circuit. This lesson gives you the laws, how to prove them, and how to use them step by step with the law named at each step.</p>

<h2>Basic definitions (from your class slides)</h2>
<div class="box def"><p class="t">Definitions</p><ul>
<li><b>Variable</b>: a symbol that can only be 1 (true) or 0 (false).</li>
<li><b>Complement</b>: the inverse, written $\overline{A}$ or $A'$ ("A bar", "not A").</li>
<li><b>Literal</b>: a variable or its complement ($A$, $\overline{A}$, $B$, $\overline{B}$).</li>
<li><b>Sum term</b>: literals ORed together, e.g. $A+\overline{B}+C$. It is 0 only if every literal is 0.</li>
<li><b>Product term</b>: literals ANDed together, e.g. $A\overline{B}C$. It is 1 only if every literal is 1.</li>
<li><b>Boolean function</b>: an expression of binary variables, the constants 0 and 1, and the operators; it can always be written as a truth table with $2^n$ rows.</li></ul></div>
<div class="box formula"><p class="t">Operator precedence (highest first)</p><p>parentheses, NOT, AND, OR. So $A+BC$ means $A+(BC)$, and $\overline{A}B$ means $(\overline{A})B$, while $\overline{AB}$ complements the whole product.</p></div>
<p>From your slides: $F=A+BC$ is 1 if $A=1$ or $BC=1$. With 3 variables the truth table has $2^3=8$ rows, and $F=1$ in rows 3, 4, 5, 6, 7.</p>

<h2>Postulates and basic laws</h2>
<p>Huntington's postulates define the algebra: closure; identity elements 0 for + and 1 for $\cdot$; commutativity; distributivity of each operator over the other; a complement $\overline{x}$ with $x+\overline{x}=1$ and $x\overline{x}=0$; and at least two distinct elements. Everything else is a theorem proved from these.</p>
<div class="tw"><table><tr><th class="l">Law</th><th class="l">OR form</th><th class="l">AND form (dual)</th></tr>
<tr><td class="l b">Identity</td><td class="l">$A+0=A$</td><td class="l">$A\cdot1=A$</td></tr>
<tr><td class="l b">Null (dominance)</td><td class="l">$A+1=1$</td><td class="l">$A\cdot0=0$</td></tr>
<tr><td class="l b">Idempotent</td><td class="l">$A+A=A$</td><td class="l">$A\cdot A=A$</td></tr>
<tr><td class="l b">Complement</td><td class="l">$A+\overline{A}=1$</td><td class="l">$A\cdot\overline{A}=0$</td></tr>
<tr><td class="l b">Involution</td><td class="l" colspan="2">$\overline{\overline{A}}=A$</td></tr>
<tr><td class="l g">Commutative</td><td class="l">$A+B=B+A$</td><td class="l">$AB=BA$</td></tr>
<tr><td class="l g">Associative</td><td class="l">$A+(B+C)=(A+B)+C$</td><td class="l">$A(BC)=(AB)C$</td></tr>
<tr><td class="l g">Distributive</td><td class="l">$A+BC=(A+B)(A+C)$</td><td class="l">$A(B+C)=AB+AC$</td></tr>
<tr><td class="l p">Absorption</td><td class="l">$A+AB=A$</td><td class="l">$A(A+B)=A$</td></tr>
<tr><td class="l p">Redundant literal</td><td class="l">$A+\overline{A}B=A+B$</td><td class="l">$A(\overline{A}+B)=AB$</td></tr>
<tr><td class="l p">De Morgan</td><td class="l">$\overline{A+B}=\overline{A}\,\overline{B}$</td><td class="l">$\overline{AB}=\overline{A}+\overline{B}$</td></tr>
<tr><td class="l p">Consensus</td><td class="l">$AB+\overline{A}C+BC=AB+\overline{A}C$</td><td class="l">$(A+B)(\overline{A}+C)(B+C)=(A+B)(\overline{A}+C)$</td></tr>
<tr><td class="l y">Combining (adjacency)</td><td class="l">$AB+A\overline{B}=A$</td><td class="l">$(A+B)(A+\overline{B})=A$</td></tr></table></div>
<div class="box warn"><p class="t">Not like ordinary algebra</p><p>$A+BC=(A+B)(A+C)$ (OR distributes over AND) has no counterpart in school algebra. There is also no subtraction or division: $A+B=A+C$ does <b>not</b> imply $B=C$ (try $A=1$).</p></div>

<h2>Duality principle</h2>
<div class="box def"><p class="t">Definition</p><p>The <b>dual</b> of an expression is obtained by swapping $+\leftrightarrow\cdot$ and $0\leftrightarrow1$, leaving the variables and their complements unchanged. If an identity is true, its dual is also true. That is why every law above comes in a pair: prove one, get the other free.</p></div>
<p>Example: the dual of $A+\overline{A}B=A+B$ is $A(\overline{A}+B)=AB$. The dual of $x(y+0)$ is $x+(y\cdot1)$.</p>

<h2>Proving the theorems</h2>
<div class="steps">
<div class="st"><b>Absorption $A+AB=A$.</b> $A+AB=A\cdot1+AB$ (identity) $=A(1+B)$ (distributive) $=A\cdot1$ (null) $=A$.</div>
<div class="st"><b>Redundant literal $A+\overline{A}B=A+B$.</b> $A+\overline{A}B=(A+\overline{A})(A+B)$ (distributive, OR over AND) $=1\cdot(A+B)=A+B$.</div>
<div class="st"><b>$(A+B)(A+C)=A+BC$.</b> $=AA+AC+AB+BC=A+AC+AB+BC=A(1+C+B)+BC=A+BC$.</div>
<div class="st"><b>Consensus $AB+\overline{A}C+BC=AB+\overline{A}C$.</b> $BC=BC(A+\overline{A})=ABC+\overline{A}BC$. Then $AB+ABC=AB$ and $\overline{A}C+\overline{A}BC=\overline{A}C$ (absorption), so the $BC$ term adds nothing.</div>
<div class="st"><b>De Morgan by truth table.</b> For the four rows $AB=00,01,10,11$: $\overline{AB}=1,1,1,0$ and $\overline{A}+\overline{B}=1,1,1,0$. Equal in every row, so the identity holds (perfect induction). Your slides prove both theorems this way.</div>
</div>
<svg viewBox="0 0 540 200" class="fig" role="img" aria-label="Venn diagrams of De Morgan's theorems"><rect x="30" y="40" width="210" height="130" rx="4" class="s-gray f-bg" stroke-width="1.2"/><rect x="30" y="40" width="210" height="130" rx="4" class="f-purple"/><circle cx="105" cy="105" r="50" class="f-purple s-gray" stroke-width="1.4"/><circle cx="165" cy="105" r="50" class="f-purple s-gray" stroke-width="1.4"/><path d="M135,65.0 A50,50 0 0 1 135,145.0 A50,50 0 0 1 135,65.0 Z" class="f-bg s-gray" stroke-width="1.4"/><text x="80" y="109" class="t-blue" font-size="14" text-anchor="middle" font-weight="600">A</text><text x="190" y="109" class="t-blue" font-size="14" text-anchor="middle" font-weight="600">B</text><text x="135" y="26" class="t-purple" font-size="13" text-anchor="middle" font-weight="600">(A·B)' = A' + B'</text><text x="135" y="190" class="t-mute" font-size="11" text-anchor="middle">shaded = everything except A·B</text><rect x="300" y="40" width="210" height="130" rx="4" class="s-gray f-bg" stroke-width="1.2"/><rect x="300" y="40" width="210" height="130" rx="4" class="f-teal"/><circle cx="375" cy="105" r="50" class="f-bg s-gray" stroke-width="1.4"/><circle cx="435" cy="105" r="50" class="f-bg s-gray" stroke-width="1.4"/><circle cx="375" cy="105" r="50" fill="none" class="s-gray" stroke-width="1.4"/><text x="350" y="109" class="t-blue" font-size="14" text-anchor="middle" font-weight="600">A</text><text x="460" y="109" class="t-blue" font-size="14" text-anchor="middle" font-weight="600">B</text><text x="405" y="26" class="t-teal" font-size="13" text-anchor="middle" font-weight="600">(A + B)' = A' · B'</text><text x="405" y="190" class="t-mute" font-size="11" text-anchor="middle">shaded = outside both A and B</text></svg>
<div class="box formula"><p class="t">De Morgan for n variables</p>
$$\overline{A+B+C+\cdots}=\overline{A}\,\overline{B}\,\overline{C}\cdots\qquad\overline{ABC\cdots}=\overline{A}+\overline{B}+\overline{C}+\cdots$$
<p>"Break the bar, change the sign." Gate view: a NAND equals an OR with inverted inputs; a NOR equals an AND with inverted inputs.</p></div>

<h2>Complement of a function</h2>
<p>Two methods give the same answer.</p>
<div class="cards"><div class="card2 blue"><b>Method 1: De Morgan</b>Apply De Morgan repeatedly from the outside in.</div><div class="card2 purple"><b>Method 2: dual plus complemented literals</b>Take the dual of $F$, then complement every literal. Quicker and less error-prone.</div></div>
<div class="wex"><p class="lab">Worked example 1 (from your class slides, Mano)</p>
<p class="q">Find the complements of $F_1=\overline{x}y\overline{z}+\overline{x}\,\overline{y}z$ and $F_2=x(\overline{y}\,\overline{z}+yz)$.</p>
<p class="sol">Solution</p>
<ol><li>Method 1 on $F_1$: $\overline{F_1}=\overline{(\overline{x}y\overline{z})}\cdot\overline{(\overline{x}\,\overline{y}z)}=(x+\overline{y}+z)(x+y+\overline{z})$.</li>
<li>Method 2 on $F_1$: dual is $(\overline{x}+y+\overline{z})(\overline{x}+\overline{y}+z)$; complementing each literal gives $(x+\overline{y}+z)(x+y+\overline{z})$. Same.</li>
<li>$F_2$: dual of $x(\overline{y}\,\overline{z}+yz)$ is $x+(\overline{y}+\overline{z})(y+z)$; complement the literals: $\overline{F_2}=\overline{x}+(y+z)(\overline{y}+\overline{z})$.</li></ol>
<p class="ans">Answer: $\overline{F_1}=(x+\overline{y}+z)(x+y+\overline{z})$, $\overline{F_2}=\overline{x}+(y+z)(\overline{y}+\overline{z})$.</p></div>

<h2>Algebraic simplification</h2>
<p>Goal: fewest literals and terms. Each literal is a gate input, each term a gate. Useful moves: factor out a common literal, use $X+\overline{X}=1$, absorb, delete a consensus term.</p>
<svg viewBox="0 0 560 250" class="fig" role="img" aria-label="Circuit before and after Boolean simplification"><text x="140" y="18" class="t-red" font-size="12" text-anchor="middle" font-weight="600">Before: A'B'C + A'BC + AB'</text><path d="M90,42 h22 a18,18 0 0 1 0,36 h-22 Z" class="s-red f-red" stroke-width="1.6"/><path d="M40,48 L90,48" class="s-red" fill="none" stroke-width="1.6"/><path d="M40,60 L90,60" class="s-red" fill="none" stroke-width="1.6"/><path d="M40,72 L90,72" class="s-red" fill="none" stroke-width="1.6"/><text x="36" y="64" class="t-red" font-size="11" text-anchor="end">A'B'C</text><path d="M90,97 h22 a18,18 0 0 1 0,36 h-22 Z" class="s-red f-red" stroke-width="1.6"/><path d="M40,103 L90,103" class="s-red" fill="none" stroke-width="1.6"/><path d="M40,115 L90,115" class="s-red" fill="none" stroke-width="1.6"/><path d="M40,127 L90,127" class="s-red" fill="none" stroke-width="1.6"/><text x="36" y="119" class="t-red" font-size="11" text-anchor="end">A'BC</text><path d="M90,152 h22 a18,18 0 0 1 0,36 h-22 Z" class="s-red f-red" stroke-width="1.6"/><path d="M40,164 L90,164" class="s-red" fill="none" stroke-width="1.6"/><path d="M40,176 L90,176" class="s-red" fill="none" stroke-width="1.6"/><text x="36" y="174" class="t-red" font-size="11" text-anchor="end">AB'</text><path d="M190,97 Q216,97 232,115 Q216,133 190,133 Q199,115 190,97 Z" class="s-red f-red" stroke-width="1.6"/><path d="M130,60 L170,60 L170,103 L195,103" class="s-red" fill="none" stroke-width="1.6"/><path d="M130,115 L170,115 L170,115 L195,115" class="s-red" fill="none" stroke-width="1.6"/><path d="M130,170 L170,170 L170,127 L195,127" class="s-red" fill="none" stroke-width="1.6"/><path d="M232,115 L250,115" class="s-red" fill="none" stroke-width="1.6"/><text x="246" y="135" class="t-red" font-size="12" text-anchor="end" font-weight="600">F</text><text x="140" y="214" class="t-red" font-size="11" text-anchor="middle">3 AND (8 inputs) + 3-input OR</text><text x="140" y="232" class="t-red" font-size="11" text-anchor="middle">8 literals</text><text x="420" y="18" class="t-green" font-size="12" text-anchor="middle" font-weight="600">After: A'C + AB'</text><path d="M370,67 h22 a18,18 0 0 1 0,36 h-22 Z" class="s-green f-green" stroke-width="1.6"/><path d="M330,79 L370,79" class="s-green" fill="none" stroke-width="1.6"/><path d="M330,91 L370,91" class="s-green" fill="none" stroke-width="1.6"/><text x="326" y="89" class="t-green" font-size="11" text-anchor="end">A'C</text><path d="M370,127 h22 a18,18 0 0 1 0,36 h-22 Z" class="s-green f-green" stroke-width="1.6"/><path d="M330,139 L370,139" class="s-green" fill="none" stroke-width="1.6"/><path d="M330,151 L370,151" class="s-green" fill="none" stroke-width="1.6"/><text x="326" y="149" class="t-green" font-size="11" text-anchor="end">AB'</text><path d="M460,97 Q486,97 502,115 Q486,133 460,133 Q469,115 460,97 Z" class="s-green f-green" stroke-width="1.6"/><path d="M410,85 L445,85 L445,109 L465,109" class="s-green" fill="none" stroke-width="1.6"/><path d="M410,145 L445,145 L445,121 L465,121" class="s-green" fill="none" stroke-width="1.6"/><path d="M502,115 L530,115" class="s-green" fill="none" stroke-width="1.6"/><text x="526" y="135" class="t-green" font-size="12" text-anchor="end" font-weight="600">F</text><text x="430" y="214" class="t-green" font-size="11" text-anchor="middle">2 AND (4 inputs) + 2-input OR</text><text x="430" y="232" class="t-green" font-size="11" text-anchor="middle">4 literals</text><path d="M275,40 L275,240" class="s-gray" fill="none" stroke-width="1" stroke-dasharray="4 3"/></svg>
<div class="wex"><p class="lab">Worked example 2 (textbook, Mano)</p>
<p class="q">Simplify (a) $x(\overline{x}+y)$, (b) $x+\overline{x}y$, (c) $(x+y)(x+\overline{y})$, (d) $xy+\overline{x}z+yz$.</p>
<p class="sol">Solution</p>
<ol><li>(a) $x\overline{x}+xy=0+xy=xy$ (distributive, complement, identity).</li>
<li>(b) $(x+\overline{x})(x+y)=1\cdot(x+y)=x+y$ (distributive OR over AND).</li>
<li>(c) $x+y\overline{y}=x+0=x$ (distributive, complement). Note (c) is the dual of $xy+x\overline{y}=x$.</li>
<li>(d) The $yz$ term is the consensus of $xy$ and $\overline{x}z$, so $xy+\overline{x}z+yz=xy+\overline{x}z$.</li></ol>
<p class="ans">Answer: $xy$; $x+y$; $x$; $xy+\overline{x}z$.</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Simplify $F=\overline{A}\,\overline{B}C+\overline{A}BC+A\overline{B}$, naming each law.</p>
<p class="sol">Solution</p>
<ol><li>Factor the first two terms: $\overline{A}C(\overline{B}+B)$ (distributive).</li>
<li>$\overline{B}+B=1$ (complement), so they reduce to $\overline{A}C$ (identity).</li>
<li>$F=\overline{A}C+A\overline{B}$. No literal is shared, no consensus term to remove, so this is minimal.</li></ol>
<p class="ans">Answer: $F=\overline{A}C+A\overline{B}$: 8 literals down to 4 (circuit above).</p></div>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">Simplify $F=AB+A(B+C)+B(B+C)$.</p>
<p class="sol">Solution</p>
<ol><li>Distribute: $AB+AB+AC+BB+BC$.</li>
<li>Idempotent: $AB+AB=AB$ and $BB=B$, so $F=AB+AC+B+BC$.</li>
<li>Absorption: $B+AB=B$ and $B+BC=B$, so $F=B+AC$.</li>
<li>Check with $A=1,B=0,C=1$: original $0+1\cdot1+0=1$; simplified $0+1=1$. Good.</li></ol>
<p class="ans">Answer: $F=B+AC$ (one AND, one OR).</p></div>

<div class="wex"><p class="lab">Worked example 5</p>
<p class="q">Simplify $F=(\overline{A}+B)(A+B)(A+\overline{B}+C)$.</p>
<p class="sol">Solution</p>
<ol><li>$(\overline{A}+B)(A+B)=B+\overline{A}A=B+0=B$ (distributive OR over AND, complement). This is the dual of combining.</li>
<li>$F=B(A+\overline{B}+C)=AB+B\overline{B}+BC=AB+BC$.</li>
<li>Factor: $F=B(A+C)$.</li></ol>
<p class="ans">Answer: $F=B(A+C)$.</p></div>

<div class="wex"><p class="lab">Worked example 6 (proof)</p>
<p class="q">Prove $\overline{A+B}+\overline{A}B=\overline{A}$ algebraically and by truth table.</p>
<p class="sol">Solution</p>
<ol><li>De Morgan: $\overline{A+B}=\overline{A}\,\overline{B}$.</li>
<li>$\overline{A}\,\overline{B}+\overline{A}B=\overline{A}(\overline{B}+B)=\overline{A}$.</li>
<li>Truth table: rows $AB=00,01,10,11$ give left side $1,1,0,0$ and $\overline{A}=1,1,0,0$. Equal.</li></ol>
<p class="ans">Answer: proved both ways.</p></div>

<div class="tool" data-tool="eq"><p class="tt">Expression checker <span>are two expressions equal? (use ' for NOT, + for OR, ^ for XOR)</span></p>
<div class="row"><input data-x="e1" value="AB+A(B+C)+B(B+C)" size="26" aria-label="first expression"><span>=?</span><input data-x="e2" value="B+AC" size="16" aria-label="second expression"><button type="button" class="btn p" data-x="go">Compare</button></div>
<div class="row"><button type="button" class="btn" data-p="(A+B)'|A'B'">De Morgan</button><button type="button" class="btn" data-p="XY+X'Z+YZ|XY+X'Z">Consensus</button><button type="button" class="btn" data-p="A+BC|(A+B)(A+C)">Distributive</button><button type="button" class="btn" data-p="(AB)'C|(ABC)'">A wrong one</button></div>
<div class="out" data-x="out"></div><div data-x="tt"></div></div>

<div class="box warn"><p class="t">Common mistakes</p><ul>
<li>$\overline{AB}\ne\overline{A}\,\overline{B}$ and $\overline{A+B}\ne\overline{A}+\overline{B}$. Break the bar <b>and</b> change the sign.</li>
<li>Cancelling: from $A+B=A+C$ you cannot conclude $B=C$.</li>
<li>Taking the dual by also complementing variables. The dual keeps the literals; the complement flips them as well.</li>
<li>Dropping brackets when complementing: $\overline{x(y+z)}=\overline{x}+\overline{y}\,\overline{z}$, not $\overline{x}+\overline{y}+\overline{z}$.</li>
<li>Stopping before a consensus term is removed: $AB+\overline{A}C+BC$ still has a redundant term.</li></ul></div>
<div class="box tip"><p class="t">Exam tip</p><p>Write the law name at the right of each line. In a "prove" question, if algebra gets stuck, a full truth table (perfect induction) is a complete proof and earns full marks.</p></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">$A+AB$</div><div class="bk">$A$ (absorption)</div></div>
<div class="flip"><div class="fr">$A+\overline{A}B$</div><div class="bk">$A+B$</div></div>
<div class="flip"><div class="fr">$(A+B)(A+C)$</div><div class="bk">$A+BC$</div></div>
<div class="flip"><div class="fr">$AB+\overline{A}C+BC$</div><div class="bk">$AB+\overline{A}C$ (consensus)</div></div>
<div class="flip"><div class="fr">Dual of $A+1=1$</div><div class="bk">$A\cdot0=0$</div></div>
<div class="flip"><div class="fr">$\overline{A+B+C}$</div><div class="bk">$\overline{A}\,\overline{B}\,\overline{C}$</div></div>
<div class="flip"><div class="fr">Precedence</div><div class="bk">( ), NOT, AND, OR</div></div>
<div class="flip"><div class="fr">Complement via dual</div><div class="bk">Take the dual, then complement every literal</div></div>
</div>
`,
  quiz: [
    {q: String.raw`$A+AB$ simplifies to`, o: ['$AB$', '$A$', '$B$', '$A+B$'], a: 1, w: String.raw`$A(1+B)=A$: absorption.`},
    {q: String.raw`$A+\overline{A}B$ simplifies to`, o: ['$A$', '$AB$', '$A+B$', String.raw`$\overline{A}+B$`], a: 2, w: String.raw`$(A+\overline{A})(A+B)=A+B$.`},
    {q: String.raw`The dual of $A+BC=(A+B)(A+C)$ is`, o: ['$A(B+C)=AB+AC$', String.raw`$\overline{A}+\overline{B}\,\overline{C}$`, '$A+B+C=ABC$', String.raw`$A\cdot BC=AB\cdot AC$`], a: 0, w: 'Swap + and dot on both sides: A(B+C) = AB + AC.'},
    {q: String.raw`$\overline{A+B+C}$ equals`, o: [String.raw`$\overline{A}+\overline{B}+\overline{C}$`, String.raw`$\overline{A}\,\overline{B}\,\overline{C}$`, '$ABC$', String.raw`$\overline{ABC}$`], a: 1, w: 'De Morgan: break the bar, change OR to AND.'},
    {q: String.raw`Which term is redundant in $xy+\overline{x}z+yz$?`, o: ['$xy$', String.raw`$\overline{x}z$`, '$yz$', 'none'], a: 2, w: String.raw`$yz$ is the consensus of $xy$ and $\overline{x}z$.`},
    {q: String.raw`$(x+y)(x+\overline{y})$ equals`, o: ['$x$', '$y$', '$1$', '$x+y$'], a: 0, w: String.raw`$x+y\overline{y}=x$.`},
    {q: String.raw`By precedence, $A+B\cdot\overline{C}$ means`, o: [String.raw`$(A+B)\overline{C}$`, String.raw`$A+(B\overline{C})$`, String.raw`$\overline{(A+B)C}$`, 'ambiguous'], a: 1, w: 'NOT, then AND, then OR.'},
    {q: String.raw`The complement of $F=x(\overline{y}\,\overline{z}+yz)$ is`, o: [String.raw`$\overline{x}+(y+z)(\overline{y}+\overline{z})$`, String.raw`$\overline{x}(y+z)(\overline{y}+\overline{z})$`, String.raw`$\overline{x}+yz+\overline{y}\,\overline{z}$`, String.raw`$x+(\overline{y}+\overline{z})(y+z)$`], a: 0, w: 'Take the dual and complement each literal.'},
    {q: String.raw`Which law has no equivalent in ordinary algebra?`, o: ['$A(B+C)=AB+AC$', '$A+BC=(A+B)(A+C)$', '$AB=BA$', String.raw`$A\cdot1=A$`], a: 1, w: 'OR distributing over AND is special to Boolean algebra.'},
    {q: String.raw`$AB+A(B+C)+B(B+C)$ simplifies to`, o: ['$AB+C$', '$B+AC$', '$A+BC$', '$AB+BC$'], a: 1, w: 'Distribute, then idempotent and absorption laws.'},
    {q: String.raw`Spot the error: "$\overline{x(y+z)}=\overline{x}+\overline{y}+\overline{z}$"`, o: ['correct', String.raw`should be $\overline{x}+\overline{y}\,\overline{z}$`, String.raw`should be $\overline{x}\,\overline{y}+\overline{z}$`, String.raw`should be $x+\overline{y}\,\overline{z}$`], a: 1, w: String.raw`$\overline{x}+\overline{(y+z)}=\overline{x}+\overline{y}\,\overline{z}$: the inner OR becomes AND.`},
    {q: String.raw`If $A+B=A+C$, then`, o: ['$B=C$ always', '$B=C$ when $A=0$', '$B=C$ when $A=1$', '$A=B$'], a: 1, w: String.raw`When $A=1$ both sides are 1 whatever B and C are. Only when $A=0$ does the equation force $B=C$.`},
    {q: String.raw`$(\overline{A}+B)(A+B)$ equals`, o: ['$A$', '$B$', '$AB$', '$1$'], a: 1, w: String.raw`$B+\overline{A}A=B$.`},
    {q: String.raw`Proving an identity by checking every row of a truth table is called`, o: ['duality', 'perfect induction', 'consensus', 'absorption'], a: 1, w: 'Perfect induction: exhaustive check of all combinations.'},
    {q: String.raw`The dual of $x+0=x$ is`, o: [String.raw`$x\cdot1=x$`, String.raw`$x\cdot0=0$`, String.raw`$\overline{x}+1=1$`, '$x+1=1$'], a: 0, w: 'Swap + with dot and 0 with 1.'}
  ],
  exam: [
    {q: String.raw`State and prove De Morgan's theorems for two variables using truth tables. Draw the logic-gate equivalents of each.`, m: 6, ans: String.raw`<p>Theorem 1: $\overline{AB}=\overline{A}+\overline{B}$. Theorem 2: $\overline{A+B}=\overline{A}\,\overline{B}$.</p><div class="tw"><table><tr><th>A</th><th>B</th><th>$\overline{AB}$</th><th>$\overline{A}+\overline{B}$</th><th>$\overline{A+B}$</th><th>$\overline{A}\,\overline{B}$</th></tr><tr><td>0</td><td>0</td><td>1</td><td>1</td><td>1</td><td>1</td></tr><tr><td>0</td><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td></tr><tr><td>1</td><td>0</td><td>1</td><td>1</td><td>0</td><td>0</td></tr><tr><td>1</td><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td></tr></table></div><p>Columns 3 and 4 agree, and columns 5 and 6 agree, in every row: both theorems hold. Gate view: NAND = OR with inverted inputs (invert-OR); NOR = AND with inverted inputs (invert-AND).</p>`},
    {q: String.raw`Simplify using Boolean algebra, naming each law: (a) $\overline{A}\,\overline{B}C+\overline{A}BC+A\overline{B}$ (b) $(\overline{A}+B)(A+B)(A+\overline{B}+C)$ (c) $AB+\overline{A}C+BC$.`, m: 9, ans: String.raw`<p>(a) $\overline{A}C(\overline{B}+B)+A\overline{B}$ (distributive) $=\overline{A}C+A\overline{B}$ (complement, identity).</p><p>(b) $(\overline{A}+B)(A+B)=B+\overline{A}A=B$ (distributive, complement, identity); $B(A+\overline{B}+C)=AB+0+BC=B(A+C)$.</p><p>(c) $BC=BC(A+\overline{A})=ABC+\overline{A}BC$; absorb into $AB$ and $\overline{A}C$: result $AB+\overline{A}C$ (consensus theorem).</p><p>3 marks each.</p>`},
    {q: String.raw`State the duality principle. Write the dual of (i) $x\overline{y}+\overline{x}y$ (ii) $(A+1)(B+0)$ (iii) $A+\overline{A}B=A+B$.`, m: 5, ans: String.raw`<p>If a Boolean identity holds, the identity obtained by interchanging $+$ and $\cdot$ and interchanging 0 and 1 (variables unchanged) also holds.</p><p>(i) $(x+\overline{y})(\overline{x}+y)$. (ii) $A\cdot0+B\cdot1$. (iii) $A(\overline{A}+B)=AB$.</p>`},
    {q: String.raw`Find the complement of (a) $F_1=\overline{x}y\overline{z}+\overline{x}\,\overline{y}z$ and (b) $F=\overline{A}B+C(\overline{D}+E)$, and expand (b) to a sum of products.`, m: 6, ans: String.raw`<p>(a) $\overline{F_1}=(x+\overline{y}+z)(x+y+\overline{z})$.</p><p>(b) $\overline{F}=\overline{\overline{A}B}\cdot\overline{C(\overline{D}+E)}=(A+\overline{B})(\overline{C}+D\overline{E})$. Expanding: $A\overline{C}+AD\overline{E}+\overline{B}\,\overline{C}+\overline{B}D\overline{E}$.</p>`},
    {q: String.raw`Prove: (a) $(A+B)(A+C)=A+BC$ (b) the consensus theorem $AB+\overline{A}C+BC=AB+\overline{A}C$ (c) $\overline{A+B}+\overline{A}B=\overline{A}$.`, m: 9, ans: String.raw`<p>(a) $AA+AC+AB+BC=A+AC+AB+BC=A(1+C+B)+BC=A+BC$.</p><p>(b) $BC=BC\cdot1=BC(A+\overline{A})=ABC+\overline{A}BC$. Then $AB+ABC=AB(1+C)=AB$ and $\overline{A}C+\overline{A}BC=\overline{A}C(1+B)=\overline{A}C$, giving $AB+\overline{A}C$.</p><p>(c) $\overline{A}\,\overline{B}+\overline{A}B=\overline{A}(\overline{B}+B)=\overline{A}$.</p>`},
    {q: String.raw`Simplify $F=AB+A(B+C)+B(B+C)$ and draw the logic circuit before and after. How many gates are saved?`, m: 6, ans: String.raw`<p>$F=AB+AB+AC+B+BC=AB+AC+B+BC$ (idempotent) $=B+AC$ (absorption twice).</p><p>Before: AND(A,B), OR(B,C), AND(A, B+C), AND(B, B+C), 3-input OR: 5 gates. After: AND(A,C) and OR with B: 2 gates. Saved 3 gates.</p>`},
    {q: String.raw`Using Boolean algebra show that $\overline{\overline{A}\,\overline{B}+C}=(A+B)\overline{C}$, and implement the left side using only NOR gates.`, m: 5, ans: String.raw`<p>De Morgan: $\overline{\overline{A}\,\overline{B}+C}=\overline{\overline{A}\,\overline{B}}\cdot\overline{C}=(A+B)\overline{C}$.</p><p>NOR form: $\overline{A}\,\overline{B}=\overline{A+B}$, so the expression is $\overline{\overline{A+B}+C}$: NOR$(A,B)$ feeding NOR with $C$. Two NOR gates.</p>`}
  ],
  init: function (root) {
    var box = root.querySelector('[data-tool="eq"]'); if (!box) return;
    var e1 = box.querySelector('[data-x="e1"]'), e2 = box.querySelector('[data-x="e2"]'), out = box.querySelector('[data-x="out"]'), tt = box.querySelector('[data-x="tt"]');
    function parse(src) {
      var i = 0, vars = {}; src = src.toUpperCase().replace(/\s+/g, '');
      function pk() { return src[i]; }
      function orE() { var l = xorE(); while (pk() === '+') { i++; var r = xorE(); l = (function (a, b) { return function (e) { return a(e) | b(e); }; })(l, r); } return l; }
      function xorE() { var l = andE(); while (pk() === '^') { i++; var r = andE(); l = (function (a, b) { return function (e) { return a(e) ^ b(e); }; })(l, r); } return l; }
      function andE() { var l = notE(); for (;;) { var c = pk(); if (c === '*' || c === '.') { i++; } else if (!(c && /[A-Z01(!~]/.test(c))) break; var r = notE(); l = (function (a, b) { return function (e) { return a(e) & b(e); }; })(l, r); } return l; }
      function notE() { if (pk() === '!' || pk() === '~') { i++; var x = notE(); return function (e) { return 1 - x(e); }; } var a = atom(); while (pk() === "'") { i++; a = (function (x) { return function (e) { return 1 - x(e); }; })(a); } return a; }
      function atom() { var c = pk(); if (c === '(') { i++; var x = orE(); if (pk() !== ')') throw new Error('missing )'); i++; return x; } if (c === '0' || c === '1') { i++; var v = +c; return function () { return v; }; } if (c && /[A-Z]/.test(c)) { i++; vars[c] = 1; return function (e) { return e[c]; }; } throw new Error('unexpected ' + (c || 'end')); }
      var f = orE(); if (i < src.length) throw new Error('unexpected ' + src[i]);
      return {f: f, vars: vars};
    }
    function run() {
      var p, q;
      try { p = parse(e1.value); q = parse(e2.value); } catch (err) { out.textContent = 'Could not read an expression: ' + err.message + '.'; tt.innerHTML = ''; return; }
      var vs = Object.keys(p.vars).concat(Object.keys(q.vars)).filter(function (v, k, a) { return a.indexOf(v) === k; }).sort(), n = vs.length;
      if (n > 5) { out.textContent = 'Use at most 5 variables.'; tt.innerHTML = ''; return; }
      var bad = [], m1 = [], m2 = [], h = '<div class="tw"><table><tr><th>m</th>' + vs.map(function (v) { return '<th>' + v + '</th>'; }).join('') + '<th>left</th><th>right</th></tr>';
      for (var m = 0; m < (1 << n); m++) {
        var e = {}; vs.forEach(function (v, k) { e[v] = (m >> (n - 1 - k)) & 1; });
        var a = p.f(e), b = q.f(e); if (a) m1.push(m); if (b) m2.push(m); if (a !== b) bad.push(m);
        h += '<tr><td>' + m + '</td>' + vs.map(function (v) { return '<td>' + e[v] + '</td>'; }).join('') + '<td' + (a !== b ? ' class="r"' : '') + '>' + a + '</td><td' + (a !== b ? ' class="r"' : '') + '>' + b + '</td></tr>';
      }
      tt.innerHTML = h + '</table></div>';
      out.innerHTML = (bad.length ? '<b>Not equal.</b> They differ in rows ' + bad.join(', ') + ' (red).' : '<b>Equal</b> for all ' + (1 << n) + ' rows: the identity holds (perfect induction).') + '<br>Left = &Sigma;m(' + (m1.join(', ') || 'none') + '), right = &Sigma;m(' + (m2.join(', ') || 'none') + ').';
    }
    box.querySelector('[data-x="go"]').addEventListener('click', run);
    [e1, e2].forEach(function (e) { e.addEventListener('input', run); });
    box.querySelectorAll('[data-p]').forEach(function (b) { b.addEventListener('click', function () { var s = b.getAttribute('data-p').split('|'); e1.value = s[0]; e2.value = s[1]; run(); }); });
    run();
  }
});

COURSE.lessons.push({
  id: 'm1-5',
  mod: 1,
  title: 'Canonical and standard forms: minterms and maxterms',
  min: 35,
  hy: true,
  html: String.raw`
<p class="lead">A truth table defines a function completely. Canonical forms write that table as an expression in a fixed way: as a sum of the rows where the function is 1 (minterms), or as a product of the rows where it is 0 (maxterms). This is the bridge between the truth table and the K-map.</p>

<h2>Minterms and maxterms</h2>
<div class="box def"><p class="t">Definitions</p>
<p>For $n$ variables, a <b>minterm</b> $m_j$ is a product (AND) that contains <b>every</b> variable once, either true or complemented. It is 1 for exactly one row of the truth table: row $j$.</p>
<p>A <b>maxterm</b> $M_j$ is a sum (OR) containing every variable once. It is 0 for exactly one row: row $j$.</p>
<p>Rule for row $j$: in the minterm write the variable plain where the row has 1 and complemented where it has 0; in the maxterm do the opposite. Hence $M_j=\overline{m_j}$.</p></div>
<svg viewBox="0 0 560 150" class="fig" role="img" aria-label="Each minterm is 1 in exactly one row; each maxterm is 0 in exactly one row"><rect x="20" y="30" width="58" height="40" rx="6" class="s-green f-green" stroke-width="1.6"/><text x="49" y="48" class="t-green" font-size="13" text-anchor="middle" font-weight="600">m0</text><text x="49" y="64" class="t-green" font-size="10" text-anchor="middle">x'y'z'</text><text x="49" y="88" class="t-acc" font-size="12" text-anchor="middle" font-weight="600">000</text><rect x="20" y="96" width="58" height="40" rx="6" class="s-red f-red" stroke-width="1.6"/><text x="49" y="114" class="t-red" font-size="13" text-anchor="middle" font-weight="600">M0</text><text x="49" y="130" class="t-red" font-size="9" text-anchor="middle">x+y+z</text><rect x="86" y="30" width="58" height="40" rx="6" class="s-green f-green" stroke-width="1.6"/><text x="115" y="48" class="t-green" font-size="13" text-anchor="middle" font-weight="600">m1</text><text x="115" y="64" class="t-green" font-size="10" text-anchor="middle">x'y'z</text><text x="115" y="88" class="t-acc" font-size="12" text-anchor="middle" font-weight="600">001</text><rect x="86" y="96" width="58" height="40" rx="6" class="s-red f-red" stroke-width="1.6"/><text x="115" y="114" class="t-red" font-size="13" text-anchor="middle" font-weight="600">M1</text><text x="115" y="130" class="t-red" font-size="9" text-anchor="middle">x+y+z'</text><rect x="152" y="30" width="58" height="40" rx="6" class="s-green f-green" stroke-width="1.6"/><text x="181" y="48" class="t-green" font-size="13" text-anchor="middle" font-weight="600">m2</text><text x="181" y="64" class="t-green" font-size="10" text-anchor="middle">x'yz'</text><text x="181" y="88" class="t-acc" font-size="12" text-anchor="middle" font-weight="600">010</text><rect x="152" y="96" width="58" height="40" rx="6" class="s-red f-red" stroke-width="1.6"/><text x="181" y="114" class="t-red" font-size="13" text-anchor="middle" font-weight="600">M2</text><text x="181" y="130" class="t-red" font-size="9" text-anchor="middle">x+y'+z</text><rect x="218" y="30" width="58" height="40" rx="6" class="s-green f-green" stroke-width="1.6"/><text x="247" y="48" class="t-green" font-size="13" text-anchor="middle" font-weight="600">m3</text><text x="247" y="64" class="t-green" font-size="10" text-anchor="middle">x'yz</text><text x="247" y="88" class="t-acc" font-size="12" text-anchor="middle" font-weight="600">011</text><rect x="218" y="96" width="58" height="40" rx="6" class="s-red f-red" stroke-width="1.6"/><text x="247" y="114" class="t-red" font-size="13" text-anchor="middle" font-weight="600">M3</text><text x="247" y="130" class="t-red" font-size="9" text-anchor="middle">x+y'+z'</text><rect x="284" y="30" width="58" height="40" rx="6" class="s-green f-green" stroke-width="1.6"/><text x="313" y="48" class="t-green" font-size="13" text-anchor="middle" font-weight="600">m4</text><text x="313" y="64" class="t-green" font-size="10" text-anchor="middle">xy'z'</text><text x="313" y="88" class="t-acc" font-size="12" text-anchor="middle" font-weight="600">100</text><rect x="284" y="96" width="58" height="40" rx="6" class="s-red f-red" stroke-width="1.6"/><text x="313" y="114" class="t-red" font-size="13" text-anchor="middle" font-weight="600">M4</text><text x="313" y="130" class="t-red" font-size="9" text-anchor="middle">x'+y+z</text><rect x="350" y="30" width="58" height="40" rx="6" class="s-green f-green" stroke-width="1.6"/><text x="379" y="48" class="t-green" font-size="13" text-anchor="middle" font-weight="600">m5</text><text x="379" y="64" class="t-green" font-size="10" text-anchor="middle">xy'z</text><text x="379" y="88" class="t-acc" font-size="12" text-anchor="middle" font-weight="600">101</text><rect x="350" y="96" width="58" height="40" rx="6" class="s-red f-red" stroke-width="1.6"/><text x="379" y="114" class="t-red" font-size="13" text-anchor="middle" font-weight="600">M5</text><text x="379" y="130" class="t-red" font-size="9" text-anchor="middle">x'+y+z'</text><rect x="416" y="30" width="58" height="40" rx="6" class="s-green f-green" stroke-width="1.6"/><text x="445" y="48" class="t-green" font-size="13" text-anchor="middle" font-weight="600">m6</text><text x="445" y="64" class="t-green" font-size="10" text-anchor="middle">xyz'</text><text x="445" y="88" class="t-acc" font-size="12" text-anchor="middle" font-weight="600">110</text><rect x="416" y="96" width="58" height="40" rx="6" class="s-red f-red" stroke-width="1.6"/><text x="445" y="114" class="t-red" font-size="13" text-anchor="middle" font-weight="600">M6</text><text x="445" y="130" class="t-red" font-size="9" text-anchor="middle">x'+y'+z</text><rect x="482" y="30" width="58" height="40" rx="6" class="s-green f-green" stroke-width="1.6"/><text x="511" y="48" class="t-green" font-size="13" text-anchor="middle" font-weight="600">m7</text><text x="511" y="64" class="t-green" font-size="10" text-anchor="middle">xyz</text><text x="511" y="88" class="t-acc" font-size="12" text-anchor="middle" font-weight="600">111</text><rect x="482" y="96" width="58" height="40" rx="6" class="s-red f-red" stroke-width="1.6"/><text x="511" y="114" class="t-red" font-size="13" text-anchor="middle" font-weight="600">M7</text><text x="511" y="130" class="t-red" font-size="9" text-anchor="middle">x'+y'+z'</text><text x="280" y="18" class="t-mute" font-size="11" text-anchor="middle">row xyz: minterm uses x where the bit is 1, x' where 0; maxterm the opposite</text></svg>
<div class="tw"><table><tr><th>Row</th><th>$x$</th><th>$y$</th><th>$z$</th><th>Minterm</th><th>Maxterm</th></tr>
<tr><td>0</td><td>0</td><td>0</td><td>0</td><td class="g">$\overline{x}\,\overline{y}\,\overline{z}=m_0$</td><td class="r">$x+y+z=M_0$</td></tr>
<tr><td>1</td><td>0</td><td>0</td><td>1</td><td class="g">$\overline{x}\,\overline{y}z=m_1$</td><td class="r">$x+y+\overline{z}=M_1$</td></tr>
<tr><td>2</td><td>0</td><td>1</td><td>0</td><td class="g">$\overline{x}y\overline{z}=m_2$</td><td class="r">$x+\overline{y}+z=M_2$</td></tr>
<tr><td>3</td><td>0</td><td>1</td><td>1</td><td class="g">$\overline{x}yz=m_3$</td><td class="r">$x+\overline{y}+\overline{z}=M_3$</td></tr>
<tr><td>4</td><td>1</td><td>0</td><td>0</td><td class="g">$x\overline{y}\,\overline{z}=m_4$</td><td class="r">$\overline{x}+y+z=M_4$</td></tr>
<tr><td>5</td><td>1</td><td>0</td><td>1</td><td class="g">$x\overline{y}z=m_5$</td><td class="r">$\overline{x}+y+\overline{z}=M_5$</td></tr>
<tr><td>6</td><td>1</td><td>1</td><td>0</td><td class="g">$xy\overline{z}=m_6$</td><td class="r">$\overline{x}+\overline{y}+z=M_6$</td></tr>
<tr><td>7</td><td>1</td><td>1</td><td>1</td><td class="g">$xyz=m_7$</td><td class="r">$\overline{x}+\overline{y}+\overline{z}=M_7$</td></tr></table></div>
<p>The order of variables matters: $F(A,B,C)$ means $A$ is the MSB, so row $j=4A+2B+C$. Your slides stress this: "the variables listed after F specify the input order".</p>

<h2>Canonical forms</h2>
<div class="box formula"><p class="t">Formula</p>
<p><b>Sum of minterms</b> (canonical SOP): OR the minterms of the rows where $F=1$: $F=\sum m(\dots)$.</p>
<p><b>Product of maxterms</b> (canonical POS): AND the maxterms of the rows where $F=0$: $F=\prod M(\dots)$.</p>
<p>The two lists are complementary: $\sum m(S)=\prod M(\text{all}-S)$, and $\overline{F}=\sum m(\text{all}-S)=\prod M(S)$. With $n$ variables there are $2^n$ minterms and $2^{2^n}$ possible functions.</p></div>
<div class="wex"><p class="lab">Worked example 1 (from your class slides)</p>
<p class="q">A function has the truth table below. Write it as a sum of minterms and a product of maxterms, and give $\overline{F}$ in both forms.</p>
<div class="tw"><table><tr><th>A</th><th>B</th><th>C</th><th>F</th></tr><tr><td>0</td><td>0</td><td>0</td><td>0</td></tr><tr><td>0</td><td>0</td><td>1</td><td>0</td></tr><tr><td>0</td><td>1</td><td>0</td><td>0</td></tr><tr><td>0</td><td>1</td><td>1</td><td class="g">1</td></tr><tr><td>1</td><td>0</td><td>0</td><td class="g">1</td></tr><tr><td>1</td><td>0</td><td>1</td><td class="g">1</td></tr><tr><td>1</td><td>1</td><td>0</td><td class="g">1</td></tr><tr><td>1</td><td>1</td><td>1</td><td class="g">1</td></tr></table></div>
<p class="sol">Solution</p>
<ol><li>Rows with $F=1$: 3, 4, 5, 6, 7. So $F=\overline{A}BC+A\overline{B}\,\overline{C}+A\overline{B}C+AB\overline{C}+ABC=\sum m(3,4,5,6,7)$.</li>
<li>Rows with $F=0$: 0, 1, 2. So $F=(A+B+C)(A+B+\overline{C})(A+\overline{B}+C)=\prod M(0,1,2)$.</li>
<li>$\overline{F}=\sum m(0,1,2)=\prod M(3,4,5,6,7)$.</li></ol>
<p class="ans">Answer: $F=\sum m(3,4,5,6,7)=\prod M(0,1,2)$ (it simplifies to $A+BC$).</p></div>

<h2>Expanding an expression to canonical form</h2>
<p>A product term that is missing variable $x$ is multiplied by $(x+\overline{x})=1$. A sum term missing $x$ gets $+x\overline{x}=0$, then the distributive law $A+BC=(A+B)(A+C)$ splits it.</p>
<div class="wex"><p class="lab">Worked example 2 (from your class slides, Mano)</p>
<p class="q">Express $F=A+\overline{B}C$ as a sum of minterms.</p>
<p class="sol">Solution</p>
<ol><li>$A$ is missing $B$ and $C$: $A=A(B+\overline{B})=AB+A\overline{B}$, then each times $(C+\overline{C})$: $ABC+AB\overline{C}+A\overline{B}C+A\overline{B}\,\overline{C}$.</li>
<li>$\overline{B}C$ is missing $A$: $\overline{B}C(A+\overline{A})=A\overline{B}C+\overline{A}\,\overline{B}C$.</li>
<li>$A\overline{B}C$ appears twice; $x+x=x$ keeps one.</li>
<li>In ascending order: $\overline{A}\,\overline{B}C+A\overline{B}\,\overline{C}+A\overline{B}C+AB\overline{C}+ABC$.</li></ol>
<p class="ans">Answer: $F=m_1+m_4+m_5+m_6+m_7=\sum m(1,4,5,6,7)$.</p></div>
<div class="box tip"><p class="t">Shortcut: read minterms from a term</p><p>A product term with $k$ missing variables covers $2^k$ minterms: fill the missing positions with every pattern. $\overline{B}C$ is $\text{-}01$, so rows $001=1$ and $101=5$. $A$ is $1\text{-}\text{-}$, so rows 4, 5, 6, 7. This is exactly what a K-map group is.</p></div>
<div class="wex"><p class="lab">Worked example 3 (from your class slides, Mano)</p>
<p class="q">Express $F=xy+\overline{x}z$ as a product of maxterms.</p>
<p class="sol">Solution</p>
<ol><li>Turn it into OR terms with the distributive law: $xy+\overline{x}z=(xy+\overline{x})(xy+z)=(x+\overline{x})(y+\overline{x})(x+z)(y+z)=(\overline{x}+y)(x+z)(y+z)$.</li>
<li>Add the missing variable to each: $\overline{x}+y=\overline{x}+y+z\overline{z}=(\overline{x}+y+z)(\overline{x}+y+\overline{z})$.</li>
<li>$x+z=(x+y+z)(x+\overline{y}+z)$ and $y+z=(x+y+z)(\overline{x}+y+z)$.</li>
<li>Remove repeats: $(x+y+z)(x+\overline{y}+z)(\overline{x}+y+z)(\overline{x}+y+\overline{z})=M_0M_2M_4M_5$.</li></ol>
<p class="ans">Answer: $F=\prod M(0,2,4,5)$ (so $F=\sum m(1,3,6,7)$).</p></div>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">Write $F(A,B,C)=(A+\overline{B})(B+C)$ as $\sum m$ and $\prod M$, and simplify.</p>
<p class="sol">Solution</p>
<ol><li>Each sum term is a maxterm group. $A+\overline{B}$ is 0 when $A=0,B=1$: rows $010,011$ = 2, 3. $B+C$ is 0 when $B=0,C=0$: rows $000,100$ = 0, 4.</li>
<li>So $F=\prod M(0,2,3,4)$, and the remaining rows give $F=\sum m(1,5,6,7)$.</li>
<li>Simplify: $m_6+m_7=AB$, $m_1+m_5=\overline{B}C$. So $F=AB+\overline{B}C$ (the consensus term $AC$ is not needed).</li></ol>
<p class="ans">Answer: $\sum m(1,5,6,7)=\prod M(0,2,3,4)=AB+\overline{B}C$.</p></div>

<div class="wex"><p class="lab">Worked example 5 (4 variables)</p>
<p class="q">Write $F(A,B,C,D)=\overline{A}B+AC\overline{D}$ as a sum of minterms.</p>
<p class="sol">Solution</p>
<ol><li>$\overline{A}B$ is $01\text{-}\text{-}$: rows $0100,0101,0110,0111$ = 4, 5, 6, 7.</li>
<li>$AC\overline{D}$ is $1\text{-}10$: rows $1010,1110$ = 10, 14.</li></ol>
<p class="ans">Answer: $F=\sum m(4,5,6,7,10,14)$, and $F=\prod M(0,1,2,3,8,9,11,12,13,15)$.</p></div>

<div class="wex"><p class="lab">Worked example 6</p>
<p class="q">$F(x,y,z)=(\overline{x}+y)(y+\overline{z})$. Find the minterm list and the simplest SOP.</p>
<p class="sol">Solution</p>
<ol><li>$\overline{x}+y$ is 0 for $x=1,y=0$: rows 4, 5. $y+\overline{z}$ is 0 for $y=0,z=1$: rows 1, 5.</li>
<li>So $F=\prod M(1,4,5)=\sum m(0,2,3,6,7)$.</li>
<li>Algebra: $(y+\overline{x})(y+\overline{z})=y+\overline{x}\,\overline{z}$ (distributive law, OR over AND).</li></ol>
<p class="ans">Answer: $\sum m(0,2,3,6,7)$; $F=y+\overline{x}\,\overline{z}$.</p></div>

<h2>Standard forms and two-level circuits</h2>
<p>Canonical forms are long: every term has every variable. A <b>standard form</b> relaxes this: <b>SOP</b> is any OR of product terms, <b>POS</b> is any AND of sum terms, with terms of any size.</p>
<svg viewBox="0 0 560 210" class="fig" role="img" aria-label="Sum of products as AND-OR and product of sums as OR-AND two-level circuits"><text x="140" y="18" class="t-blue" font-size="12" text-anchor="middle" font-weight="600">SOP: F1 = y' + xy + x'yz'</text><path d="M80,52 h22 a18,18 0 0 1 0,36 h-22 Z" class="s-blue f-blue" stroke-width="1.6"/><path d="M80,112 h22 a18,18 0 0 1 0,36 h-22 Z" class="s-blue f-blue" stroke-width="1.6"/><path d="M40,64 L80,64" class="s-blue" fill="none" stroke-width="1.6"/><text x="36" y="68" class="t-blue" font-size="11" text-anchor="end">x</text><path d="M40,76 L80,76" class="s-blue" fill="none" stroke-width="1.6"/><text x="36" y="80" class="t-blue" font-size="11" text-anchor="end">y</text><path d="M40,118 L80,118" class="s-blue" fill="none" stroke-width="1.6"/><text x="36" y="122" class="t-blue" font-size="11" text-anchor="end">x'</text><path d="M40,130 L80,130" class="s-blue" fill="none" stroke-width="1.6"/><text x="36" y="134" class="t-blue" font-size="11" text-anchor="end">y</text><path d="M40,142 L80,142" class="s-blue" fill="none" stroke-width="1.6"/><text x="36" y="146" class="t-blue" font-size="11" text-anchor="end">z'</text><path d="M180,77 Q206,77 222,95 Q206,113 180,113 Q189,95 180,77 Z" class="s-blue f-blue" stroke-width="1.6"/><path d="M40,40 L174,40 L174,83 L185,83" class="s-blue" fill="none" stroke-width="1.6"/><text x="36" y="44" class="t-blue" font-size="11" text-anchor="end">y'</text><path d="M120,70 L158,70 L158,95 L185,95" class="s-blue" fill="none" stroke-width="1.6"/><path d="M120,130 L166,130 L166,107 L185,107" class="s-blue" fill="none" stroke-width="1.6"/><path d="M222,95 L250,95" class="s-blue" fill="none" stroke-width="1.6"/><text x="254" y="99" class="t-blue" font-size="12" text-anchor="start" font-weight="600">F1</text><text x="140" y="180" class="t-mute" font-size="11" text-anchor="middle">level 1: AND gates, level 2: OR gate</text><text x="140" y="196" class="t-mute" font-size="11" text-anchor="middle">(a single literal needs no AND)</text><text x="420" y="18" class="t-purple" font-size="12" text-anchor="middle" font-weight="600">POS: F2 = x(y' + z)(x' + y + z')</text><path d="M360,52 Q386,52 402,70 Q386,88 360,88 Q369,70 360,52 Z" class="s-purple f-purple" stroke-width="1.6"/><path d="M360,112 Q386,112 402,130 Q386,148 360,148 Q369,130 360,112 Z" class="s-purple f-purple" stroke-width="1.6"/><path d="M320,64 L365,64" class="s-purple" fill="none" stroke-width="1.6"/><text x="316" y="68" class="t-purple" font-size="11" text-anchor="end">y'</text><path d="M320,76 L365,76" class="s-purple" fill="none" stroke-width="1.6"/><text x="316" y="80" class="t-purple" font-size="11" text-anchor="end">z</text><path d="M320,118 L365,118" class="s-purple" fill="none" stroke-width="1.6"/><text x="316" y="122" class="t-purple" font-size="11" text-anchor="end">x'</text><path d="M320,130 L365,130" class="s-purple" fill="none" stroke-width="1.6"/><text x="316" y="134" class="t-purple" font-size="11" text-anchor="end">y</text><path d="M320,142 L365,142" class="s-purple" fill="none" stroke-width="1.6"/><text x="316" y="146" class="t-purple" font-size="11" text-anchor="end">z'</text><path d="M460,77 h22 a18,18 0 0 1 0,36 h-22 Z" class="s-purple f-purple" stroke-width="1.6"/><path d="M320,40 L454,40 L454,83 L460,83" class="s-purple" fill="none" stroke-width="1.6"/><text x="316" y="44" class="t-purple" font-size="11" text-anchor="end">x</text><path d="M402,70 L438,70 L438,95 L460,95" class="s-purple" fill="none" stroke-width="1.6"/><path d="M402,130 L446,130 L446,107 L460,107" class="s-purple" fill="none" stroke-width="1.6"/><path d="M500,95 L530,95" class="s-purple" fill="none" stroke-width="1.6"/><text x="534" y="99" class="t-purple" font-size="12" text-anchor="start" font-weight="600">F2</text><text x="430" y="180" class="t-mute" font-size="11" text-anchor="middle">level 1: OR gates, level 2: AND gate</text></svg>
<div class="cards">
<div class="card2 blue"><b>SOP = AND-OR</b>Two levels: AND gates then one OR. Converts directly to NAND-NAND.</div>
<div class="card2 purple"><b>POS = OR-AND</b>Two levels: OR gates then one AND. Converts directly to NOR-NOR.</div>
<div class="card2 amber"><b>Non-standard</b>$F_3=AB+C(D+E)$ is neither: it needs three levels. Expanding gives the SOP $AB+CD+CE$ (two levels, faster, but more gate inputs).</div>
</div>
<p>Two-level circuits are the fastest because every signal passes through only two gates (plus inverters, usually assumed available as complemented inputs).</p>

<div class="tool" data-tool="canon"><p class="tt">Truth table to canonical forms <span>tap F in any row to toggle it</span></p>
<div class="row"><label>variables <select data-x="n"><option>3</option><option>4</option><option>2</option></select></label><button type="button" class="btn" data-x="clr">Clear</button><button type="button" class="btn" data-x="inv">Complement F</button></div>
<div data-x="tab"></div><div class="out" data-x="out"></div></div>

<div class="box warn"><p class="t">Common mistakes</p><ul>
<li>In a maxterm, a 0 in the row gives the <b>plain</b> variable: row $010$ gives $M_2=x+\overline{y}+z$, not $\overline{x}+y+\overline{z}$.</li>
<li>Listing the same rows in $\sum m$ and $\prod M$. They must be complementary sets.</li>
<li>Getting the variable order wrong: $F(C,D,A,B)$ means $C$ is the MSB.</li>
<li>Forgetting to remove duplicate minterms after expanding.</li>
<li>Calling $AB+CD$ canonical. It is a standard SOP; canonical needs every variable in every term.</li></ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">$m_5$ of $(A,B,C)$</div><div class="bk">$A\overline{B}C$</div></div>
<div class="flip"><div class="fr">$M_5$ of $(A,B,C)$</div><div class="bk">$\overline{A}+B+\overline{C}$</div></div>
<div class="flip"><div class="fr">$\sum m(1,3,5)$ of 3 variables as $\prod M$</div><div class="bk">$\prod M(0,2,4,6,7)$</div></div>
<div class="flip"><div class="fr">Minterms covered by $\overline{B}C$ in $(A,B,C)$</div><div class="bk">$m_1,m_5$</div></div>
<div class="flip"><div class="fr">$\overline{m_j}$</div><div class="bk">$M_j$</div></div>
<div class="flip"><div class="fr">SOP is implemented as</div><div class="bk">AND-OR, or NAND-NAND</div></div>
<div class="flip"><div class="fr">POS is implemented as</div><div class="bk">OR-AND, or NOR-NOR</div></div>
<div class="flip"><div class="fr">$A+\overline{B}C$ as $\sum m$</div><div class="bk">$\sum m(1,4,5,6,7)$</div></div>
</div>
`,
  quiz: [
    {q: String.raw`The minterm $m_6$ of $F(A,B,C)$ is`, o: [String.raw`$AB\overline{C}$`, String.raw`$\overline{A}\,\overline{B}C$`, String.raw`$A+B+\overline{C}$`, String.raw`$\overline{A}+\overline{B}+C$`], a: 0, w: String.raw`$6=110$: $A$, $B$ plain, $C$ complemented.`},
    {q: String.raw`The maxterm $M_2$ of $F(x,y,z)$ is`, o: [String.raw`$\overline{x}y\overline{z}$`, String.raw`$x+\overline{y}+z$`, String.raw`$\overline{x}+y+\overline{z}$`, String.raw`$x+y+\overline{z}$`], a: 1, w: String.raw`Row $010$: a 0 gives the plain variable, a 1 the complemented one.`},
    {q: String.raw`A 3-variable function with minterms $1,5,6,7$ has maxterms`, o: ['0, 2, 3, 4', '1, 5, 6, 7', '2, 3, 4, 5', '0, 1, 2, 3'], a: 0, w: 'The maxterm list is every row not in the minterm list.'},
    {q: String.raw`$F=A+\overline{B}C$ as a sum of minterms is`, o: [String.raw`$\sum m(1,4,5,6,7)$`, String.raw`$\sum m(4,5,6,7)$`, String.raw`$\sum m(1,5)$`, String.raw`$\sum m(0,2,3)$`], a: 0, w: String.raw`$A$ gives 4 to 7; $\overline{B}C$ gives 1 and 5.`},
    {q: String.raw`$F=xy+\overline{x}z$ as a product of maxterms is`, o: [String.raw`$\prod M(0,2,4,5)$`, String.raw`$\prod M(1,3,6,7)$`, String.raw`$\prod M(0,1,2)$`, String.raw`$\prod M(3,5)$`], a: 0, w: String.raw`$F=\sum m(1,3,6,7)$, so its zeros are rows 0, 2, 4, 5.`},
    {q: String.raw`How many minterms does the product term $\overline{A}C$ cover in a 4-variable function?`, o: ['2', '4', '8', '1'], a: 1, w: String.raw`Two variables are missing, so $2^2=4$ minterms.`},
    {q: String.raw`If $F=\sum m(0,3,5)$ of 3 variables, then $\overline{F}$ is`, o: [String.raw`$\sum m(1,2,4,6,7)$`, String.raw`$\prod M(1,2,4,6,7)$`, String.raw`$\sum m(0,3,5)$`, String.raw`$\prod M(0,3,5)$ only`], a: 0, w: String.raw`$\overline{F}$ is 1 where $F$ is 0. (It also equals $\prod M(0,3,5)$, but option D says "only", and A is the direct answer.)`},
    {q: String.raw`Which is a canonical expression of $x,y$?`, o: [String.raw`$xy+\overline{x}\,\overline{y}$`, String.raw`$x+y$`, String.raw`$xy+x$`, String.raw`$x$`], a: 0, w: 'Every term contains both variables.'},
    {q: String.raw`$F_3=AB+C(D+E)$ is`, o: ['a standard SOP', 'a standard POS', 'neither (three-level)', 'canonical'], a: 2, w: 'The C(D+E) part is an AND of a sum, nested inside an OR: three levels.'},
    {q: String.raw`A sum of products is naturally implemented with`, o: ['NOR-NOR', 'NAND-NAND', 'OR-AND', 'XOR gates'], a: 1, w: 'AND-OR maps directly to NAND-NAND.'},
    {q: String.raw`In $F(C,D,A,B)$, the minterm $m_9$ is`, o: [String.raw`$C\overline{D}\,\overline{A}B$`, String.raw`$A\overline{B}\,\overline{C}D$`, String.raw`$CD\overline{A}\,\overline{B}$`, String.raw`$\overline{C}DA\overline{B}$`], a: 0, w: String.raw`$9=1001$ in the order $C,D,A,B$: $C=1$, $D=0$, $A=0$, $B=1$.`},
    {q: String.raw`The number of possible Boolean functions of 4 variables is`, o: ['16', '256', '4096', '65536'], a: 3, w: String.raw`$2^{2^4}=2^{16}=65536$.`},
    {q: String.raw`Spot the error: "Row 101 of $(x,y,z)$ gives the maxterm $x+\overline{y}+z$."`, o: ['correct', String.raw`it is $\overline{x}+y+\overline{z}$`, String.raw`it is $x\overline{y}z$`, String.raw`it is $\overline{x}\,\overline{y}+z$`], a: 1, w: String.raw`Complement the variables that are 1: $\overline{x}+y+\overline{z}=M_5$.`},
    {q: String.raw`$(\overline{x}+y)(y+\overline{z})$ simplifies to`, o: [String.raw`$y+\overline{x}\,\overline{z}$`, String.raw`$\overline{x}y\overline{z}$`, String.raw`$y$`, String.raw`$\overline{x}+\overline{z}$`], a: 0, w: String.raw`$(y+\overline{x})(y+\overline{z})=y+\overline{x}\,\overline{z}$.`}
  ],
  exam: [
    {q: String.raw`Express $F=A+\overline{B}C$ as a sum of minterms and $F=xy+\overline{x}z$ as a product of maxterms, showing each algebraic step.`, m: 8, ans: String.raw`<p>(i) $A=A(B+\overline{B})(C+\overline{C})=ABC+AB\overline{C}+A\overline{B}C+A\overline{B}\,\overline{C}$; $\overline{B}C=\overline{B}C(A+\overline{A})=A\overline{B}C+\overline{A}\,\overline{B}C$. Drop the repeated $A\overline{B}C$: $F=\sum m(1,4,5,6,7)$.</p><p>(ii) $xy+\overline{x}z=(xy+\overline{x})(xy+z)=(\overline{x}+y)(x+z)(y+z)$. Expand: $(\overline{x}+y+z)(\overline{x}+y+\overline{z})(x+y+z)(x+\overline{y}+z)(x+y+z)(\overline{x}+y+z)$; drop repeats: $M_0M_2M_4M_5=\prod M(0,2,4,5)$.</p><p>Marks: 4 + 4.</p>`},
    {q: String.raw`Define minterm and maxterm. Write all minterms and maxterms of three variables in a table and show that $M_j=\overline{m_j}$.`, m: 6, ans: String.raw`<p>A minterm is a product of all $n$ variables (each true or complemented) that is 1 for exactly one input combination; a maxterm is a sum of all $n$ variables that is 0 for exactly one combination. Table as in this lesson.</p><p>Proof for $j=3$: $\overline{m_3}=\overline{\overline{x}yz}=x+\overline{y}+\overline{z}=M_3$ by De Morgan; the same holds for every row.</p>`},
    {q: String.raw`For $F(A,B,C)=(A+\overline{B})(B+C)$: (a) write $\sum m$ and $\prod M$; (b) simplify $F$; (c) find $\overline{F}$.`, m: 10, ans: String.raw`<p>(a) $A+\overline{B}=0$ for rows 2, 3; $B+C=0$ for rows 0, 4. $F=\prod M(0,2,3,4)=\sum m(1,5,6,7)$.</p><p>(b) $F=AB+AC+\overline{B}C$ by expanding; $AC$ is the consensus of $AB$ and $\overline{B}C$, so $F=AB+\overline{B}C$.</p><p>(c) $\overline{F}=\sum m(0,2,3,4)=\overline{(A+\overline{B})}+\overline{(B+C)}=\overline{A}B+\overline{B}\,\overline{C}$.</p><p>Marks: (a) 3, (b) 4, (c) 3.</p>`},
    {q: String.raw`Convert $F(A,B,C,D)=\overline{A}B+AC\overline{D}$ to (a) canonical SOP and (b) canonical POS (shorthand form is enough).`, m: 5, ans: String.raw`<p>(a) $\overline{A}B$ covers $01\text{xx}$: 4, 5, 6, 7. $AC\overline{D}$ covers $1\text{x}10$: 10, 14. $F=\sum m(4,5,6,7,10,14)$.</p><p>(b) $F=\prod M(0,1,2,3,8,9,11,12,13,15)$.</p>`},
    {q: String.raw`Distinguish between canonical and standard forms with examples. Why is a two-level implementation preferred? Convert $F=AB+C(D+E)$ to standard SOP.`, m: 6, ans: String.raw`<p>Canonical: every term contains every variable ($\sum m$ or $\prod M$), e.g. $xy+\overline{x}\,\overline{y}$. Standard: SOP or POS with terms of any size, e.g. $\overline{y}+xy+\overline{x}y\overline{z}$ (SOP) or $x(\overline{y}+z)(\overline{x}+y+\overline{z})$ (POS).</p><p>Two-level circuits have the least delay (two gate delays) and map directly to NAND-NAND or NOR-NOR.</p><p>$AB+C(D+E)=AB+CD+CE$.</p>`},
    {q: String.raw`A function is 1 when its 3-bit input $ABC$ (A the MSB) is a prime number (2, 3, 5, 7). Write $\sum m$, $\prod M$, and the simplified SOP.`, m: 5, ans: String.raw`<p>$F=\sum m(2,3,5,7)=\prod M(0,1,4,6)$.</p><p>$m_2+m_3=\overline{A}B\overline{C}+\overline{A}BC=\overline{A}B$; $m_5+m_7=A\overline{B}C+ABC=AC$. So $F=\overline{A}B+AC$.</p>`}
  ],
  init: function (root) {
    var box = root.querySelector('[data-tool="canon"]'); if (!box) return;
    var n = 3, F = [], ns = box.querySelector('[data-x="n"]'), tab = box.querySelector('[data-x="tab"]'), out = box.querySelector('[data-x="out"]');
    var V = 'ABCD';
    function reset(keep) { F = []; for (var i = 0; i < (1 << n); i++) F.push(keep && keep.indexOf(i) >= 0 ? 1 : 0); }
    function bit(m, k) { return (m >> (n - 1 - k)) & 1; }
    function mt(m) { var s = ''; for (var k = 0; k < n; k++) s += V[k] + (bit(m, k) ? '' : "'"); return s; }
    function Mt(m) { var a = []; for (var k = 0; k < n; k++) a.push(V[k] + (bit(m, k) ? "'" : '')); return '(' + a.join('+') + ')'; }
    function draw() {
      var h = '<div class="tw"><table><tr><th>m</th>', k, m;
      for (k = 0; k < n; k++) h += '<th>' + V[k] + '</th>';
      h += '<th>F</th></tr>';
      for (m = 0; m < (1 << n); m++) {
        h += '<tr><td>' + m + '</td>';
        for (k = 0; k < n; k++) h += '<td>' + bit(m, k) + '</td>';
        h += '<td class="' + (F[m] ? 'g' : 'r') + '"><button type="button" class="btn" data-m="' + m + '" aria-label="toggle row ' + m + '">' + F[m] + '</button></td></tr>';
      }
      tab.innerHTML = h + '</table></div>';
      tab.querySelectorAll('[data-m]').forEach(function (b) { b.addEventListener('click', function () { var i = +b.getAttribute('data-m'); F[i] = 1 - F[i]; draw(); }); });
      var on = [], off = [];
      for (m = 0; m < (1 << n); m++) (F[m] ? on : off).push(m);
      var vs = V.slice(0, n).split('').join(',');
      out.innerHTML = 'F(' + vs + ') = &Sigma;m(' + (on.join(', ') || 'none') + ') = &Pi;M(' + (off.join(', ') || 'none') + ')<br>Canonical SOP: F = ' + (on.map(mt).join(' + ') || '0') + '<br>Canonical POS: F = ' + (off.map(Mt).join('') || '1') + "<br>Complement: F' = &Sigma;m(" + (off.join(', ') || 'none') + ') = &Pi;M(' + (on.join(', ') || 'none') + ')';
    }
    ns.addEventListener('change', function () { n = +ns.value; reset(); draw(); });
    box.querySelector('[data-x="clr"]').addEventListener('click', function () { reset(); draw(); });
    box.querySelector('[data-x="inv"]').addEventListener('click', function () { F = F.map(function (x) { return 1 - x; }); draw(); });
    reset([3, 4, 5, 6, 7]); draw();
  }
});
