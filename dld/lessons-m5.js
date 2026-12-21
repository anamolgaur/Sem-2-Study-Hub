/* BAITE101 Module 5: Memory and pipelining (Hamacher, Vranesic, Zaky, 5th ed., chapters 5, 8 and 12) */

COURSE.lessons.push({
  id: 'm5-1',
  mod: 5,
  title: 'Memory hierarchy, semiconductor RAM, chip organisation and ROM',
  min: 50,
  hy: true,
  html: String.raw`
<p class="lead">No single memory is fast, big and cheap at once, so computers use a hierarchy. This lesson covers the hierarchy, how RAM chips are organised inside, SRAM versus DRAM, how to build a big memory from small chips (a standard numerical), and the kinds of ROM.</p>

<h2>Memory hierarchy</h2>
<div class="box def"><p class="t">Definition (from your slides)</p>
<p>The <b>memory hierarchy</b> arranges storage in levels: registers, cache, main memory, magnetic disk and magnetic tape. Its purpose is <b>to obtain the highest possible access speed while minimising the total cost of the memory system</b>.</p></div>
<svg viewBox="0 0 460 230" class="fig" role="img" aria-label="Memory hierarchy pyramid from your slides: registers at the top, then cache, main memory, magnetic disk, magnetic tape at the bottom. Speed and cost per bit rise upwards, capacity rises downwards.">
<polygon points="180,12 150,50 210,50" class="s-red f-red" stroke-width="2"/>
<polygon points="150,50 210,50 240,90 120,90" class="s-amber f-amber" stroke-width="2"/>
<polygon points="120,90 240,90 270,130 90,130" class="s-green f-green" stroke-width="2"/>
<polygon points="90,130 270,130 300,170 60,170" class="s-blue f-blue" stroke-width="2"/>
<polygon points="60,170 300,170 330,210 30,210" class="s-purple f-purple" stroke-width="2"/>
<text x="180" y="45" font-size="10" text-anchor="middle" class="t-red">Reg</text>
<text x="180" y="75" font-size="12" text-anchor="middle" class="t-amber">Cache (SRAM)</text>
<text x="180" y="115" font-size="12" text-anchor="middle" class="t-green">Main memory (DRAM)</text>
<text x="180" y="155" font-size="12" text-anchor="middle" class="t-blue">Magnetic disk</text>
<text x="180" y="195" font-size="12" text-anchor="middle" class="t-purple">Magnetic tape</text>
<line x1="365" y1="205" x2="365" y2="22" class="s-red" stroke-width="2"/><polygon points="365,12 359,26 371,26" class="d-red"/>
<text x="375" y="40" font-size="11" class="t-red">faster</text><text x="375" y="54" font-size="11" class="t-red">costlier/bit</text>
<line x1="430" y1="20" x2="430" y2="200" class="s-blue" stroke-width="2"/><polygon points="430,212 424,198 436,198" class="d-blue"/>
<text x="378" y="180" font-size="11" class="t-blue">bigger</text>
<text x="20" y="226" font-size="10" class="t-mute">primary (top three) ......... auxiliary / secondary (bottom two)</text>
</svg>
<p>Moving down: size increases, speed decreases, cost per bit decreases. The hierarchy works because of <b>locality of reference</b>: programs reuse recent data (<b>temporal</b> locality) and use nearby addresses (<b>spatial</b> locality), so a small fast memory near the processor holds most of what is needed.</p>
<svg viewBox="0 0 460 150" class="fig" role="img" aria-label="Block diagram from your slides: CPU connects to cache and main memory; main memory connects through an I/O processor to magnetic disks and tapes, which form auxiliary memory.">
<defs><marker id="m51a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="currentColor"/></marker></defs>
<rect x="10" y="20" width="70" height="40" rx="6" class="s-red f-red" stroke-width="2"/><text x="45" y="45" font-size="12" text-anchor="middle" class="t-red">CPU</text>
<rect x="110" y="20" width="80" height="40" rx="6" class="s-amber f-amber" stroke-width="2"/><text x="150" y="45" font-size="12" text-anchor="middle" class="t-amber">Cache</text>
<rect x="110" y="90" width="80" height="40" rx="6" class="s-green f-green" stroke-width="2"/><text x="150" y="108" font-size="12" text-anchor="middle" class="t-green">Main</text><text x="150" y="122" font-size="11" text-anchor="middle" class="t-green">memory</text>
<rect x="220" y="90" width="90" height="40" rx="6" class="s-gray f-gray" stroke-width="2"/><text x="265" y="108" font-size="11" text-anchor="middle" fill="currentColor">I/O</text><text x="265" y="122" font-size="11" text-anchor="middle" fill="currentColor">processor</text>
<rect x="340" y="70" width="110" height="30" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="395" y="90" font-size="11" text-anchor="middle" class="t-blue">Magnetic disks</text>
<rect x="340" y="110" width="110" height="30" rx="6" class="s-purple f-purple" stroke-width="2"/><text x="395" y="130" font-size="11" text-anchor="middle" class="t-purple">Magnetic tapes</text>
<line x1="80" y1="40" x2="108" y2="40" stroke="currentColor" stroke-width="1.5" marker-end="url(#m51a)"/>
<line x1="150" y1="60" x2="150" y2="88" stroke="currentColor" stroke-width="1.5" marker-end="url(#m51a)"/>
<line x1="190" y1="110" x2="218" y2="110" stroke="currentColor" stroke-width="1.5" marker-end="url(#m51a)"/>
<line x1="310" y1="105" x2="338" y2="88" stroke="currentColor" stroke-width="1.5" marker-end="url(#m51a)"/>
<line x1="310" y1="115" x2="338" y2="125" stroke="currentColor" stroke-width="1.5" marker-end="url(#m51a)"/>
<text x="395" y="60" font-size="10" text-anchor="middle" class="t-mute">auxiliary memory</text>
</svg>
<div class="box def"><p class="t">Basic terms</p>
<ul><li>A $k$-bit address reaches $2^k$ locations; with $n$-bit data, memory transfers $n$ bits per access. A memory is described as <b>words x bits</b>, e.g. $64\text{K}\times16$.</li>
<li><b>Memory access time</b>: from the start of a read to the data being available.</li>
<li><b>Memory cycle time</b>: minimum time between two successive operations (usually longer than access time).</li>
<li><b>RAM</b> (random-access memory): any location accessible in the same time, independent of its address. Tape is the opposite: <b>sequential access</b>.</li>
<li><b>Volatile</b>: loses contents without power (SRAM, DRAM). <b>Non-volatile</b>: keeps them (ROM family, flash, disk).</li></ul></div>
<div class="tw"><table><tr><th class="l">Level</th><th>Typical size</th><th>Typical access</th><th class="l">Managed by</th></tr>
<tr><td class="l r">Registers</td><td>tens of words</td><td>under 1 ns</td><td class="l">compiler</td></tr>
<tr><td class="l y">Cache (SRAM)</td><td>KB to a few MB</td><td>1 to 10 ns</td><td class="l">hardware</td></tr>
<tr><td class="l g">Main memory (DRAM)</td><td>GB</td><td>50 to 100 ns</td><td class="l">operating system</td></tr>
<tr><td class="l b">Magnetic disk / SSD</td><td>hundreds of GB to TB</td><td>about 5 ms (disk)</td><td class="l">OS (virtual memory, files)</td></tr>
<tr><td class="l p">Magnetic tape</td><td>TB, archival</td><td>seconds (sequential)</td><td class="l">backup software</td></tr></table></div>

<h2>Internal organisation of a memory chip</h2>
<p>Cells are arranged in an array. Each row is a <b>word line</b> selected by an address decoder; each column connects through <b>bit lines</b> to a <b>sense/write circuit</b>. Two control inputs: <b>R/W</b> (read or write) and <b>CS</b> (chip select, used when many chips form a memory).</p>
<svg viewBox="0 0 460 215" class="fig" role="img" aria-label="16 x 8 memory chip: 4 address bits enter a 4-to-16 decoder that drives 16 word lines of the cell array; 8 columns of cells go through sense/write circuits to data lines b7 to b0; R/W and CS control the sense/write circuits.">
<rect x="10" y="40" width="70" height="120" rx="6" class="s-blue f-blue" stroke-width="2"/>
<text x="45" y="95" font-size="11" text-anchor="middle" class="t-blue">4-to-16</text><text x="45" y="110" font-size="11" text-anchor="middle" class="t-blue">decoder</text>
<text x="45" y="30" font-size="11" text-anchor="middle" class="t-blue">A3..A0</text>
<line x1="45" y1="33" x2="45" y2="40" class="s-blue" stroke-width="2"/>
<rect x="110" y="40" width="240" height="120" rx="4" class="s-green f-green" stroke-width="2"/>
<line x1="80" y1="55" x2="350" y2="55" class="s-amber" stroke-width="1.5"/><line x1="80" y1="75" x2="350" y2="75" class="s-amber" stroke-width="1.5"/>
<line x1="80" y1="95" x2="350" y2="95" class="s-amber" stroke-width="1.5"/><line x1="80" y1="145" x2="350" y2="145" class="s-amber" stroke-width="1.5"/>
<text x="230" y="122" font-size="11" text-anchor="middle" class="t-mute">... 16 word lines W0..W15 ...</text>
<line x1="140" y1="40" x2="140" y2="175" class="s-purple" stroke-width="1.5"/><line x1="170" y1="40" x2="170" y2="175" class="s-purple" stroke-width="1.5"/>
<line x1="290" y1="40" x2="290" y2="175" class="s-purple" stroke-width="1.5"/><line x1="320" y1="40" x2="320" y2="175" class="s-purple" stroke-width="1.5"/>
<circle cx="140" cy="55" r="4" class="d-green"/><circle cx="170" cy="55" r="4" class="d-green"/><circle cx="290" cy="55" r="4" class="d-green"/><circle cx="320" cy="55" r="4" class="d-green"/>
<circle cx="140" cy="75" r="4" class="d-green"/><circle cx="170" cy="75" r="4" class="d-green"/><circle cx="290" cy="75" r="4" class="d-green"/><circle cx="320" cy="75" r="4" class="d-green"/>
<text x="230" y="35" font-size="11" text-anchor="middle" class="t-green">cell array 16 x 8</text>
<rect x="110" y="175" width="240" height="22" rx="4" class="s-purple f-purple" stroke-width="2"/>
<text x="230" y="191" font-size="11" text-anchor="middle" class="t-purple">sense / write circuits</text>
<text x="400" y="180" font-size="11" class="t-red">R/W</text><text x="400" y="196" font-size="11" class="t-red">CS</text>
<line x1="352" y1="186" x2="395" y2="186" class="s-red" stroke-width="1.5"/>
<text x="230" y="211" font-size="10" text-anchor="middle" class="t-mute">data lines b7 ... b0 (in/out)</text>
<text x="360" y="58" font-size="10" class="t-amber">W0</text><text x="360" y="78" font-size="10" class="t-amber">W1</text><text x="360" y="148" font-size="10" class="t-amber">W15</text>
</svg>
<div class="tw"><table><tr><th class="l">Organisation</th><th class="l">Structure</th><th class="l">External connections</th></tr>
<tr><td class="l">16 x 8 (128 bits)</td><td class="l">16 words of 8 bits; 4-to-16 decoder picks a word line</td><td class="l">4 address + 8 data + 2 control + 2 power = 16</td></tr>
<tr><td class="l">1K x 1 (1024 bits)</td><td class="l">32 x 32 array; 5-bit row decoder; 32-to-1 multiplexer and 1-to-32 demultiplexer on the columns (5 bits)</td><td class="l">10 address + 1 data + 2 control + 2 power = 15</td></tr></table></div>
<div class="box tip"><p class="t">Exam tip: counting pins</p>
<p>External connections $= \log_2(\text{words})$ address $+$ word width data $+$ 2 control (R/W, CS) $+$ 2 power (Vcc, GND). Write each term separately: examiners give step marks.</p></div>

<h2>Static and dynamic RAM</h2>
<div class="cards"><div class="card2 amber"><b>SRAM</b>Cell = two cross-coupled inverters (a latch) + 2 access transistors; a CMOS cell uses 6 transistors. Holds data while powered, no refresh. Fast, costly, low density: used for <b>cache</b>.</div>
<div class="card2 green"><b>DRAM</b>Cell = 1 transistor + 1 capacitor. Charge leaks, so rows must be <b>refreshed</b> (e.g. every 64 ms). Read is destructive and is followed by a restore. Slower, cheap, dense: used for <b>main memory</b>.</div></div>
<svg viewBox="0 0 460 150" class="fig" role="img" aria-label="Left: SRAM cell, two cross-coupled inverters between bit lines b and b-bar with access transistors T1 and T2 on the word line. Right: DRAM cell, one transistor T and one capacitor C on the bit line, gate on the word line.">
<rect x="10" y="10" width="210" height="130" rx="8" class="s-amber f-amber" stroke-width="1.5"/>
<text x="115" y="28" font-size="12" text-anchor="middle" class="t-amber">SRAM cell (latch)</text>
<line x1="30" y1="35" x2="30" y2="130" class="s-blue" stroke-width="2"/><line x1="200" y1="35" x2="200" y2="130" class="s-blue" stroke-width="2"/>
<text x="30" y="138" font-size="10" text-anchor="middle" class="t-blue">b</text><text x="200" y="138" font-size="10" text-anchor="middle" class="t-blue">b'</text>
<polygon points="95,60 95,84 120,72" class="s-amber" fill="none" stroke-width="1.5"/><polygon points="135,90 135,114 110,102" class="s-amber" fill="none" stroke-width="1.5"/>
<line x1="60" y1="72" x2="95" y2="72" stroke="currentColor"/><line x1="120" y1="72" x2="170" y2="72" stroke="currentColor"/>
<line x1="60" y1="102" x2="110" y2="102" stroke="currentColor"/><line x1="135" y1="102" x2="170" y2="102" stroke="currentColor"/>
<line x1="60" y1="72" x2="60" y2="102" stroke="currentColor"/><line x1="170" y1="72" x2="170" y2="102" stroke="currentColor"/>
<rect x="34" y="80" width="20" height="14" class="s-red f-red"/><rect x="176" y="80" width="20" height="14" class="s-red f-red"/>
<text x="44" y="122" font-size="10" text-anchor="middle" class="t-red">T1</text><text x="186" y="122" font-size="10" text-anchor="middle" class="t-red">T2</text>
<line x1="20" y1="48" x2="210" y2="48" class="s-red" stroke-width="1.5"/><text x="115" y="44" font-size="10" text-anchor="middle" class="t-red">word line</text>
<rect x="240" y="10" width="210" height="130" rx="8" class="s-green f-green" stroke-width="1.5"/>
<text x="345" y="28" font-size="12" text-anchor="middle" class="t-green">DRAM cell (1T + 1C)</text>
<line x1="270" y1="35" x2="270" y2="130" class="s-blue" stroke-width="2"/><text x="270" y="138" font-size="10" text-anchor="middle" class="t-blue">bit line</text>
<line x1="250" y1="55" x2="440" y2="55" class="s-red" stroke-width="1.5"/><text x="400" y="50" font-size="10" class="t-red">word line</text>
<rect x="300" y="72" width="30" height="18" class="s-red f-red"/><text x="315" y="85" font-size="10" text-anchor="middle" class="t-red">T</text>
<line x1="270" y1="81" x2="300" y2="81" stroke="currentColor"/><line x1="315" y1="55" x2="315" y2="72" class="s-red"/>
<line x1="330" y1="81" x2="370" y2="81" stroke="currentColor"/><line x1="360" y1="95" x2="380" y2="95" stroke="currentColor" stroke-width="2"/><line x1="360" y1="102" x2="380" y2="102" stroke="currentColor" stroke-width="2"/>
<line x1="370" y1="81" x2="370" y2="95" stroke="currentColor"/><line x1="370" y1="102" x2="370" y2="118" stroke="currentColor"/>
<text x="392" y="102" font-size="10" class="t-green">C (leaks)</text>
</svg>
<div class="tw"><table><tr><th class="l">Property</th><th class="l">SRAM</th><th class="l">DRAM</th></tr>
<tr><td class="l">Transistors per bit</td><td class="l y">6 (CMOS)</td><td class="l g">1 + capacitor</td></tr>
<tr><td class="l">Refresh</td><td class="l g">not needed</td><td class="l r">needed periodically</td></tr>
<tr><td class="l">Speed</td><td class="l g">fast (a few ns)</td><td class="l y">slower</td></tr>
<tr><td class="l">Density, cost per bit</td><td class="l r">low density, expensive</td><td class="l g">high density, cheap</td></tr>
<tr><td class="l">Read</td><td class="l">non-destructive</td><td class="l">destructive, then restored</td></tr>
<tr><td class="l">Use</td><td class="l">cache</td><td class="l">main memory</td></tr></table></div>
<p>Both are <b>volatile</b>: contents are lost when power is removed.</p>
<h3>DRAM addressing</h3>
<p>To save pins, a DRAM receives the address in two halves on the same pins: the <b>row</b> address, latched by <b>RAS</b> (row address strobe), then the <b>column</b> address, latched by <b>CAS</b>. Reading a row reads (and so refreshes) every cell in it. <b>Fast page mode</b> transfers several bytes from the same row by changing only the column address. <b>Synchronous DRAM (SDRAM)</b> works with a clock and supports burst transfers; <b>DDR SDRAM</b> transfers data on both clock edges.</p>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">A 32M x 8 DRAM chip has its cells arranged as 16K rows of 16K cells; each row holds 2048 bytes. How many row and column address bits are needed, and how many address pins if they are multiplexed?</p>
<p class="sol">Solution</p>
<ol><li>Rows $= 16\text{K} = 2^{14}$: 14 row address bits.</li>
<li>Bytes per row $= 16\text{K bits}/8 = 2048 = 2^{11}$: 11 column address bits.</li>
<li>Total $14 + 11 = 25$ bits ($2^{25} = 32$M bytes, correct).</li>
<li>Multiplexed pins = the larger half = 14.</li></ol>
<p class="ans">Answer: 14 row bits, 11 column bits, 14 multiplexed address pins.</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">A DRAM has 8192 rows. All rows must be refreshed every 64 ms, and refreshing one row takes 50 ns. What fraction of time is spent refreshing?</p>
<p class="sol">Solution</p>
<ol><li>Time per full refresh $= 8192\times50$ ns $= 409.6\,\mu s$.</li>
<li>Fraction $= 409.6\,\mu s / 64$ ms $= 0.0064$.</li></ol>
<p class="ans">Answer: 0.64% of the time; refresh overhead is small.</p></div>

<div class="reveal"><button type="button" class="btn">Try it first: refresh spacing</button><div hidden>
<p>The same 8192-row DRAM spreads its refreshes evenly. How often must a row refresh be started?</p>
<p>$64\text{ ms}/8192 = 7.8125\,\mu s$. So one row is refreshed every $7.8\,\mu s$ (distributed refresh) instead of all rows at once (burst refresh).</p></div></div>

<h2>Building a memory from chips</h2>
<div class="box formula"><p class="t">Chip count and address lines</p>
$$\text{chips} = \frac{\text{words needed}}{\text{words per chip}} \times \frac{\text{bits per word needed}}{\text{bits per chip word}}$$
<ul><li>Chips side by side (same address, different data bits) <b>widen</b> the word.</li>
<li>Rows of chips <b>deepen</b> the memory; a decoder driven by the <b>high-order</b> address bits selects one row through the CS inputs.</li>
<li>Low-order address bits go to every chip. Number of decoder inputs $= \log_2(\text{rows})$.</li></ul></div>
<svg viewBox="0 0 460 220" class="fig" role="img" aria-label="2M x 32 memory from sixteen 512K x 8 chips: four rows of four chips; A20 and A19 drive a 2-to-4 decoder whose outputs are the CS lines of the rows; A18 to A0 go to all chips; each column of chips supplies 8 data bits.">
<rect x="10" y="80" width="70" height="60" rx="6" class="s-red f-red" stroke-width="2"/>
<text x="45" y="105" font-size="11" text-anchor="middle" class="t-red">2-to-4</text><text x="45" y="120" font-size="11" text-anchor="middle" class="t-red">decoder</text>
<text x="45" y="160" font-size="11" text-anchor="middle" class="t-red">A20 A19</text><line x1="45" y1="140" x2="45" y2="150" class="s-red" stroke-width="2"/>
<g font-size="10" text-anchor="middle">
<rect x="130" y="15" width="70" height="34" rx="4" class="s-blue f-blue"/><rect x="210" y="15" width="70" height="34" rx="4" class="s-blue f-blue"/><rect x="290" y="15" width="70" height="34" rx="4" class="s-blue f-blue"/><rect x="370" y="15" width="70" height="34" rx="4" class="s-blue f-blue"/>
<rect x="130" y="60" width="70" height="34" rx="4" class="s-green f-green"/><rect x="210" y="60" width="70" height="34" rx="4" class="s-green f-green"/><rect x="290" y="60" width="70" height="34" rx="4" class="s-green f-green"/><rect x="370" y="60" width="70" height="34" rx="4" class="s-green f-green"/>
<rect x="130" y="105" width="70" height="34" rx="4" class="s-amber f-amber"/><rect x="210" y="105" width="70" height="34" rx="4" class="s-amber f-amber"/><rect x="290" y="105" width="70" height="34" rx="4" class="s-amber f-amber"/><rect x="370" y="105" width="70" height="34" rx="4" class="s-amber f-amber"/>
<rect x="130" y="150" width="70" height="34" rx="4" class="s-purple f-purple"/><rect x="210" y="150" width="70" height="34" rx="4" class="s-purple f-purple"/><rect x="290" y="150" width="70" height="34" rx="4" class="s-purple f-purple"/><rect x="370" y="150" width="70" height="34" rx="4" class="s-purple f-purple"/>
<text x="165" y="36" class="t-blue">512K x 8</text><text x="165" y="81" class="t-green">512K x 8</text><text x="165" y="126" class="t-amber">512K x 8</text><text x="165" y="171" class="t-purple">512K x 8</text>
<text x="165" y="207" class="t-mute">D31-24</text><text x="245" y="207" class="t-mute">D23-16</text><text x="325" y="207" class="t-mute">D15-8</text><text x="405" y="207" class="t-mute">D7-0</text>
</g>
<line x1="80" y1="88" x2="105" y2="88" class="s-blue"/><line x1="105" y1="32" x2="105" y2="88" class="s-blue"/><line x1="105" y1="32" x2="128" y2="32" class="s-blue" stroke-width="1.5"/>
<line x1="80" y1="102" x2="115" y2="102" class="s-green"/><line x1="115" y1="77" x2="115" y2="102" class="s-green"/><line x1="115" y1="77" x2="128" y2="77" class="s-green" stroke-width="1.5"/>
<line x1="80" y1="116" x2="128" y2="122" class="s-amber" stroke-width="1.5"/>
<line x1="80" y1="130" x2="115" y2="130" class="s-purple"/><line x1="115" y1="130" x2="115" y2="167" class="s-purple"/><line x1="115" y1="167" x2="128" y2="167" class="s-purple" stroke-width="1.5"/>
<text x="20" y="40" font-size="10" class="t-mute">CS0..CS3</text>
<text x="20" y="200" font-size="10" class="t-mute">A18..A0 to every chip</text>
</svg>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Design a 2M x 32 memory using 512K x 8 static RAM chips. How many chips? How are the address lines used?</p>
<p class="sol">Solution</p>
<ol><li>Width: $32/8 = 4$ chips per row. Depth: $2\text{M}/512\text{K} = 4$ rows. Chips $= 4\times4 = 16$.</li>
<li>Total address bits: $2\text{M} = 2^{21}$, so 21 bits.</li>
<li>Each chip has $512\text{K} = 2^{19}$ words: the low 19 bits ($A_{18}..A_0$) go to every chip.</li>
<li>The high 2 bits ($A_{20}A_{19}$) drive a 2-to-4 decoder whose outputs are the chip-select lines of the four rows.</li>
<li>The four chips in a row supply data bits 31-24, 23-16, 15-8, 7-0.</li></ol>
<p class="ans">Answer: 16 chips; 19 address lines to the chips, 2 to a 2-to-4 decoder.</p></div>

<h3>Step through: which chip answers address 1A0000 (hex)?</h3>
<div class="steps">
<div class="st">Step 1. The memory above has 21 address bits. Write 1A0000 hex in 21 bits: $1\,1010\,0000\,0000\,0000\,0000$.</div>
<div class="st">Step 2. Split it: the top 2 bits $A_{20}A_{19} = 11$ go to the decoder; the low 19 bits $A_{18}..A_0 = 010\,0000\,0000\,0000\,0000$ go to every chip.</div>
<div class="st">Step 3. Decoder input 11 activates output 3, so <b>CS3</b> is asserted: the bottom (fourth) row of chips is enabled.</div>
<div class="st">Step 4. Inside each chip of row 3 the word address is $20000_{16} = 131072$. All four chips of the row respond together, giving the 32-bit word.</div>
<div class="st">Check: row 3 covers addresses $180000_{16}$ to $1\text{FFFFF}_{16}$, and $1\text{A}0000 - 180000 = 20000_{16}$. Consistent.</div>
</div>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">A 64K x 16 memory is to be built from 16K x 4 chips. Find the number of chips, the decoder, and the address range of each row of chips (hex).</p>
<p class="sol">Solution</p>
<ol><li>Width: $16/4 = 4$ chips per row. Depth: $64\text{K}/16\text{K} = 4$ rows. Chips $= 16$.</li>
<li>Address bits: $64\text{K} = 2^{16}$, so $A_{15}..A_0$. Chip address: $16\text{K} = 2^{14}$, so $A_{13}..A_0$ to every chip.</li>
<li>$A_{15}A_{14}$ drive a 2-to-4 decoder.</li>
<li>Ranges: row 0: 0000-3FFF, row 1: 4000-7FFF, row 2: 8000-BFFF, row 3: C000-FFFF.</li></ol>
<p class="ans">Answer: 16 chips in 4 rows of 4; 2-to-4 decoder on $A_{15}A_{14}$; ranges as listed.</p></div>

<div class="reveal"><button type="button" class="btn">Try it first: pin count</button><div hidden>
<p>How many external connections does a 512K x 8 SRAM chip need (no address multiplexing)?</p>
<p>$512\text{K} = 2^{19}$: 19 address + 8 data + 2 control (R/W, CS) + 2 power = <b>31</b>.</p></div></div>

<h2>Read-only memories</h2>
<div class="tw"><table><tr><th class="l">Type</th><th class="l">How written</th><th class="l">Erasable?</th></tr>
<tr><td class="l">ROM (mask)</td><td class="l">Data built in at manufacture</td><td class="l r">No</td></tr>
<tr><td class="l">PROM</td><td class="l">User blows fuses once with a programmer</td><td class="l r">No (one-time)</td></tr>
<tr><td class="l">EPROM</td><td class="l">Charge trapped by programming</td><td class="l y">Yes: whole chip, by ultraviolet light, out of circuit</td></tr>
<tr><td class="l">EEPROM</td><td class="l">Electrically</td><td class="l g">Yes: electrically, individual bytes, in circuit</td></tr>
<tr><td class="l">Flash</td><td class="l">Electrically</td><td class="l g">Yes: in blocks; high density; used in flash cards, flash drives, SSDs</td></tr></table></div>
<p>ROMs are <b>non-volatile</b>: they keep data without power, so they hold boot programs and firmware. A ROM with $k$ address inputs and $n$ outputs is a $2^k\times n$ ROM and can implement <b>any</b> combinational function of $k$ inputs and $n$ outputs (each address is a row of the truth table).</p>
<div class="wex"><p class="lab">Worked example 5</p>
<p class="q">What ROM size is needed to implement a 4-bit by 4-bit unsigned multiplier as a look-up table?</p>
<p class="sol">Solution</p>
<ol><li>Inputs: two 4-bit numbers = 8 address lines, so $2^8 = 256$ words.</li>
<li>Largest product $15\times15 = 225 &lt; 256$, so 8 output bits.</li>
<li>Size $= 256\times8 = 2048$ bits.</li></ol>
<p class="ans">Answer: a 256 x 8 ROM (2048 bits).</p></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Counting chips by total bits only. Check both the width and the depth.</li>
<li>Sending the high-order address bits to the chips and the low bits to the decoder. The decoder uses the high bits.</li>
<li>Saying SRAM needs refresh. Only DRAM does.</li>
<li>Calling flash "byte-erasable". Flash erases in blocks; EEPROM can erase single bytes.</li>
<li>Using K = 1000. In memory sizes K = $2^{10}$ = 1024 and M = $2^{20}$.</li>
<li>Counting multiplexed DRAM pins as row + column bits; with multiplexing it is the larger of the two.</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Purpose of the memory hierarchy (slide definition)?</div><div class="bk">Highest possible access speed while minimising total cost.</div></div>
<div class="flip"><div class="fr">Two kinds of locality</div><div class="bk">Temporal (reuse soon) and spatial (nearby addresses).</div></div>
<div class="flip"><div class="fr">SRAM cell</div><div class="bk">Cross-coupled inverter latch + 2 access transistors (6T). No refresh. Cache.</div></div>
<div class="flip"><div class="fr">DRAM cell</div><div class="bk">1 transistor + 1 capacitor. Needs refresh. Main memory.</div></div>
<div class="flip"><div class="fr">RAS and CAS</div><div class="bk">Strobes that latch the row and then the column half of a multiplexed DRAM address.</div></div>
<div class="flip"><div class="fr">Chips for M x N from m x n chips</div><div class="bk">$(M/m)\times(N/n)$; high address bits to a decoder for CS.</div></div>
<div class="flip"><div class="fr">EPROM vs EEPROM vs flash</div><div class="bk">UV, whole chip / electrical, byte / electrical, block.</div></div>
<div class="flip"><div class="fr">Pins of a 1K x 1 chip</div><div class="bk">10 + 1 + 2 + 2 = 15.</div></div>
</div>
`,
  quiz: [
    {q: 'Which memory needs periodic refresh?', o: ['SRAM', 'DRAM', 'EPROM', 'Flash'], a: 1, w: 'DRAM stores bits as charge on capacitors that leak. SRAM is a latch that holds while powered; EPROM and flash trap charge on floating gates for years and need no refresh.'},
    {q: 'A 1M x 32 memory from 256K x 8 chips needs', o: ['4 chips', '8 chips', '16 chips', '32 chips'], a: 2, w: String.raw`$(1M/256K)\times(32/8) = 4\times4 = 16$. 4 counts only the depth (or only the width); 8 and 32 come from mixing up the ratios.`},
    {q: 'In a DRAM, the row address is latched by', o: ['CAS', 'RAS', 'CS', 'R/W'], a: 1, w: 'RAS = row address strobe. CAS latches the column; CS enables the chip; R/W chooses read or write.'},
    {q: 'A 1K x 1 chip organised as 32 x 32 needs how many row address bits?', o: ['5', '10', '32', '1'], a: 0, w: String.raw`$\log_2 32 = 5$ for rows (and 5 for columns). 10 is the total address width; 32 is the number of rows, not bits.`},
    {q: 'Which ROM is erased with ultraviolet light?', o: ['PROM', 'EPROM', 'EEPROM', 'Flash'], a: 1, w: 'EPROM has a quartz window for UV erasure of the whole chip. PROM cannot be erased; EEPROM and flash are erased electrically.'},
    {q: 'Going down the memory hierarchy, cost per bit', o: ['Increases', 'Decreases', 'Stays the same', 'Is unrelated'], a: 1, w: 'Lower levels (disk, tape) are cheaper per bit, larger and slower. Cost per bit rises towards the registers.'},
    {q: 'In a memory built from rows of chips, the chip-select lines are driven by', o: ['The low-order address bits', 'A decoder on the high-order address bits', 'The data bus', 'The R/W line'], a: 1, w: 'High-order bits pick the row of chips. The low-order bits go to every chip to choose the word inside it; data and R/W lines do not select chips.'},
    {q: 'According to your slides, the main aim of the memory hierarchy is', o: ['To make all memory volatile', 'The highest access speed at the least total cost', 'To remove the need for cache', 'To increase the number of address lines'], a: 1, w: 'The slide definition: highest possible access speed while minimising total cost. The others are not goals of the hierarchy.'},
    {q: 'How many transistors does a CMOS SRAM cell use?', o: ['1', '2', '4', '6'], a: 3, w: 'Two cross-coupled CMOS inverters (4 transistors) plus 2 access transistors = 6. One transistor plus a capacitor is a DRAM cell.'},
    {q: 'A 512K x 8 SRAM chip without address multiplexing needs how many external connections?', o: ['27', '29', '31', '35'], a: 2, w: '19 address + 8 data + 2 control + 2 power = 31. 27 forgets control and power; 29 forgets one pair.'},
    {q: 'Which statement about locality is correct?', o: ['Temporal locality: nearby addresses are used soon', 'Spatial locality: the same item is reused soon', 'Spatial locality: items near a used address are likely to be used soon', 'Locality only applies to data, not instructions'], a: 2, w: 'Spatial = nearby addresses; temporal = the same item again. The first two options swap them. Loops and sequential code give strong locality for instructions too.'},
    {q: 'A ROM implementing a function of 10 inputs and 4 outputs has size', o: ['10 x 4', '1024 x 4', '4096 x 10', '1024 x 10'], a: 1, w: String.raw`$2^{10} = 1024$ words, one per input combination, each 4 bits wide. The others confuse inputs with words or use the wrong width.`},
    {q: 'A 64K x 16 memory from 16K x 4 chips: which address bits drive the row decoder?', o: ['A1 A0', 'A13 A12', 'A15 A14', 'A15 to A12'], a: 2, w: 'The chips use A13..A0 (16K); the remaining high bits A15 A14 select one of 4 rows. Low bits would interleave rows; four bits would be a 4-to-16 decoder.'},
    {q: 'Which memory is non-volatile and erasable a byte at a time in circuit?', o: ['DRAM', 'EPROM', 'EEPROM', 'Mask ROM'], a: 2, w: 'EEPROM erases electrically, individual bytes, in circuit. DRAM is volatile; EPROM needs UV and erases the whole chip; mask ROM cannot be erased.'}
  ],
  exam: [
    {q: 'Explain the memory hierarchy with a diagram. Compare SRAM and DRAM cells and explain DRAM refresh and RAS/CAS addressing.', m: 10, ans: String.raw`<p><b>Hierarchy (3 marks)</b>: pyramid of registers, cache, main memory, magnetic disk, magnetic tape (draw it); moving down, size increases, speed and cost per bit decrease. Aim: highest possible speed at minimum total cost. It works because of locality of reference.</p>
<p><b>SRAM vs DRAM (4 marks)</b>: SRAM: latch of two cross-coupled inverters plus two access transistors (6T CMOS); stable while powered; fast; used for caches. DRAM: one transistor + capacitor; destructive read with restore; leakage requires refresh of every row within a refresh period; dense and cheap; main memory.</p>
<p><b>RAS/CAS (3 marks)</b>: address split into row and column halves sent on the same pins; RAS latches the row (whole row read into sense amplifiers, which also refreshes it); CAS latches the column to select the byte(s). Fast page mode and SDRAM bursts reuse the open row.</p>`},
    {q: 'Design a 128K x 16 memory using 32K x 8 chips. Find the number of chips, draw the organisation and show how the address lines are connected.', m: 8, ans: String.raw`<p>Chips $= (128\text{K}/32\text{K})\times(16/8) = 4\times2 = 8$: 4 rows of 2 chips.</p>
<p>Address: $128\text{K} = 2^{17}$: 17 lines $A_{16}..A_0$. Each chip: $32\text{K} = 2^{15}$, so $A_{14}..A_0$ go to all chips. $A_{16}A_{15}$ feed a 2-to-4 decoder whose outputs drive CS of rows 0-3. In each row, one chip gives data bits 15-8 and the other 7-0. R/W goes to all chips.</p>
<p>Address map: row 0: 00000-07FFF, row 1: 08000-0FFFF, row 2: 10000-17FFF, row 3: 18000-1FFFF.</p>`},
    {q: 'A memory chip is organised as 1K x 1 with a 32 x 32 cell array. Draw its organisation and find the number of external connections.', m: 5, ans: String.raw`<p>10-bit address split: 5 bits to a 5-to-32 row decoder (word lines), 5 bits to a 32-to-1 output multiplexer and 1-to-32 input demultiplexer on the 32 sense/write circuits. One data line, R/W, CS.</p>
<p>Connections: 10 address + 1 data + 2 control (R/W, CS) + 2 power (supply, ground) = 15.</p>`},
    {q: 'Design a 256K x 16 memory using 64K x 8 chips. Give the number of chips, the decoder, which address lines go where, and the hex address range of each row.', m: 10, ans: String.raw`<p><b>Chips (2 marks)</b>: $(256\text{K}/64\text{K})\times(16/8) = 4\times2 = 8$ chips: 4 rows, 2 chips per row.</p>
<p><b>Address lines (3 marks)</b>: $256\text{K} = 2^{18}$: $A_{17}..A_0$. Each chip $64\text{K} = 2^{16}$: $A_{15}..A_0$ to all 8 chips. $A_{17}A_{16}$ to a 2-to-4 decoder; output $i$ drives CS of row $i$.</p>
<p><b>Data (2 marks)</b>: in each row, chip L gives $D_{15}..D_8$, chip R gives $D_7..D_0$; R/W common to all.</p>
<p><b>Map (3 marks)</b>: row 0: 00000-0FFFF; row 1: 10000-1FFFF; row 2: 20000-2FFFF; row 3: 30000-3FFFF.</p>`},
    {q: 'Compare ROM, PROM, EPROM, EEPROM and flash memory. Give one use of each.', m: 5, ans: String.raw`<div class="tw"><table><tr><th class="l">Type</th><th class="l">Programmed</th><th class="l">Erase</th><th class="l">Use</th></tr>
<tr><td class="l">Mask ROM</td><td class="l">at manufacture</td><td class="l">never</td><td class="l">mass-produced firmware</td></tr>
<tr><td class="l">PROM</td><td class="l">once by user (fuses)</td><td class="l">never</td><td class="l">small-volume fixed tables</td></tr>
<tr><td class="l">EPROM</td><td class="l">by user, electrically</td><td class="l">UV light, whole chip, out of circuit</td><td class="l">prototypes</td></tr>
<tr><td class="l">EEPROM</td><td class="l">electrically, in circuit</td><td class="l">electrically, byte at a time</td><td class="l">settings, calibration data</td></tr>
<tr><td class="l">Flash</td><td class="l">electrically</td><td class="l">electrically, in blocks</td><td class="l">pen drives, SSDs, BIOS</td></tr></table></div>
<p>All are non-volatile (1 mark for saying so).</p>`},
    {q: 'A DRAM has 4096 rows that must all be refreshed every 64 ms. Refreshing one row takes 60 ns. Find (a) the fraction of time spent refreshing and (b) the interval between row refreshes if refresh is distributed evenly.', m: 5, ans: String.raw`<p>(a) Time for all rows $= 4096\times60\text{ ns} = 245.76\,\mu s$. Fraction $= 245.76\,\mu s/64\text{ ms} = 0.00384 = 0.384\%$.</p>
<p>(b) Interval $= 64\text{ ms}/4096 = 15.625\,\mu s$ between successive row refreshes.</p>`},
    {q: 'Define memory access time, memory cycle time, volatile memory and locality of reference.', m: 4, ans: String.raw`<p><b>Access time</b>: time from the start of a read until the data is available. <b>Cycle time</b>: minimum time between the starts of two successive memory operations (at least the access time). <b>Volatile</b>: loses stored data when power is removed (SRAM, DRAM). <b>Locality</b>: programs tend to reuse recently used items (temporal) and items near recently used addresses (spatial). 1 mark each.</p>`}
  ]
});
COURSE.lessons.push({
  id: 'm5-2',
  mod: 5,
  title: 'Cache memory: hits, misses, access time and replacement',
  min: 45,
  hy: true,
  html: String.raw`
<p class="lead">A cache is a small, fast memory that holds copies of recently used blocks of main memory. This lesson covers how reads and writes work, the average access time formula (in both exam conventions), and which block to throw out when the cache is full.</p>

<h2>Locality and blocks</h2>
<div class="box def"><p class="t">Definitions</p>
<p><b>Cache</b>: small fast SRAM between the processor and main memory holding copies of recently used blocks. <b>Block</b> (line): a group of consecutive words moved as one unit. <b>Hit</b>: the word is in the cache. <b>Miss</b>: it is not. <b>Hit ratio</b> $h$ = hits / total references.</p></div>
<p><b>Temporal locality</b>: an item used now is likely to be used again soon (loop instructions, counters). <b>Spatial locality</b>: items near it are likely to be used soon (next instruction, next array element). So the cache loads whole <b>blocks</b> (also called lines) of consecutive words.</p>
<svg viewBox="0 0 460 170" class="fig" role="img" aria-label="Processor sends an address to the cache. On a hit the word returns from the cache in time C. On a miss the whole block is copied from main memory into the cache and the word is forwarded, taking the miss penalty M.">
<defs><marker id="m52a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="currentColor"/></marker></defs>
<rect x="10" y="55" width="90" height="50" rx="8" class="s-red f-red" stroke-width="2"/><text x="55" y="85" font-size="13" text-anchor="middle" class="t-red">Processor</text>
<rect x="175" y="45" width="110" height="70" rx="8" class="s-amber f-amber" stroke-width="2"/><text x="230" y="75" font-size="13" text-anchor="middle" class="t-amber">Cache</text><text x="230" y="93" font-size="10" text-anchor="middle" class="t-mute">fast SRAM, small</text>
<rect x="355" y="35" width="95" height="90" rx="8" class="s-green f-green" stroke-width="2"/><text x="402" y="75" font-size="13" text-anchor="middle" class="t-green">Main</text><text x="402" y="92" font-size="13" text-anchor="middle" class="t-green">memory</text>
<line x1="100" y1="68" x2="172" y2="68" stroke="currentColor" stroke-width="1.5" marker-end="url(#m52a)"/><text x="136" y="62" font-size="10" text-anchor="middle" class="t-mute">address</text>
<line x1="172" y1="95" x2="102" y2="95" class="s-green" stroke-width="2" marker-end="url(#m52a)"/><text x="136" y="112" font-size="10" text-anchor="middle" class="t-green">hit: word (C)</text>
<line x1="352" y1="80" x2="288" y2="80" class="s-blue" stroke-width="3" marker-end="url(#m52a)"/><text x="320" y="72" font-size="10" text-anchor="middle" class="t-blue">block</text>
<text x="230" y="150" font-size="11" text-anchor="middle" class="t-red">miss: copy whole block, then deliver word (penalty M)</text>
</svg>

<h2>Reads and writes</h2>
<ul><li><b>Read hit</b>: data comes from the cache.</li>
<li><b>Read miss</b>: the block containing the word is copied into the cache. With <b>load-through</b> (early restart), the requested word is sent to the processor as soon as it arrives, without waiting for the whole block.</li>
<li><b>Write-through</b>: on a write hit, update the cache and main memory together. Simple; memory always up to date; more memory traffic.</li>
<li><b>Write-back</b> (copy-back): update only the cache and set the block's <b>dirty</b> (modified) bit; write the block to memory when it is replaced. Less traffic.</li>
<li><b>Write miss</b>: with write-through, the word is usually written straight to memory (no-write-allocate); with write-back, the block is first brought into the cache (write-allocate) and then updated.</li></ul>
<p>A <b>valid bit</b> per block says whether the block holds real data (all are 0 at power-up). DMA transfers that change memory must also update or invalidate cached copies.</p>
<svg viewBox="0 0 460 170" class="fig" role="img" aria-label="Write-through: each of three writes to a word goes to both cache and memory, three memory writes. Write-back: the three writes go only to the cache and set the dirty bit; one block write to memory happens at eviction.">
<rect x="10" y="10" width="215" height="150" rx="8" class="s-blue f-blue" stroke-width="1.5"/>
<text x="117" y="30" font-size="12" text-anchor="middle" class="t-blue">Write-through</text>
<rect x="30" y="45" width="70" height="30" rx="4" class="s-amber f-amber"/><text x="65" y="65" font-size="11" text-anchor="middle" class="t-amber">cache</text>
<rect x="140" y="45" width="70" height="30" rx="4" class="s-green f-green"/><text x="175" y="65" font-size="11" text-anchor="middle" class="t-green">memory</text>
<line x1="65" y1="90" x2="65" y2="78" class="s-red" stroke-width="2"/><line x1="65" y1="90" x2="175" y2="90" class="s-red" stroke-width="2"/><line x1="175" y1="90" x2="175" y2="78" class="s-red" stroke-width="2"/>
<text x="117" y="108" font-size="11" text-anchor="middle" class="t-red">every write goes to both</text>
<text x="117" y="128" font-size="11" text-anchor="middle" fill="currentColor">3 writes = 3 memory writes</text>
<text x="117" y="146" font-size="10" text-anchor="middle" class="t-mute">no dirty bit needed</text>
<rect x="235" y="10" width="215" height="150" rx="8" class="s-purple f-purple" stroke-width="1.5"/>
<text x="342" y="30" font-size="12" text-anchor="middle" class="t-purple">Write-back</text>
<rect x="255" y="45" width="70" height="30" rx="4" class="s-amber f-amber"/><text x="290" y="65" font-size="11" text-anchor="middle" class="t-amber">cache D=1</text>
<rect x="365" y="45" width="70" height="30" rx="4" class="s-green f-green"/><text x="400" y="65" font-size="11" text-anchor="middle" class="t-green">memory</text>
<line x1="290" y1="90" x2="290" y2="78" class="s-red" stroke-width="2"/><line x1="325" y1="60" x2="363" y2="60" class="s-gray" stroke-width="1.5" stroke-dasharray="4 3"/>
<text x="342" y="108" font-size="11" text-anchor="middle" class="t-red">writes stay in cache</text>
<text x="342" y="128" font-size="11" text-anchor="middle" fill="currentColor">1 block write at eviction</text>
<text x="342" y="146" font-size="10" text-anchor="middle" class="t-mute">dirty bit says "write me back"</text>
</svg>
<div class="tw"><table><tr><th class="l">Feature</th><th class="l">Write-through</th><th class="l">Write-back</th></tr>
<tr><td class="l">Memory up to date?</td><td class="l g">always</td><td class="l r">no, until eviction</td></tr>
<tr><td class="l">Memory traffic</td><td class="l r">high (every write)</td><td class="l g">low</td></tr>
<tr><td class="l">Extra bit</td><td class="l">none</td><td class="l">dirty bit per block</td></tr>
<tr><td class="l">Write miss (usual)</td><td class="l">no-write-allocate</td><td class="l">write-allocate</td></tr>
<tr><td class="l">Eviction</td><td class="l g">just overwrite</td><td class="l y">write block first if dirty</td></tr></table></div>

<h2>Performance</h2>
<div class="box formula"><p class="t">Average access time (Hamacher)</p>
$$t_{ave} = hC + (1-h)M$$
<p>$h$ = hit rate, $1-h$ = miss rate, $C$ = time to access the cache, $M$ = miss penalty (time to get the data when it is not in the cache).</p>
<p>Two-level cache ($h_1, h_2$ hit rates of L1 and L2, $h_2$ measured on the accesses that miss in L1):</p>
$$t_{ave} = h_1C_1 + (1-h_1)h_2C_2 + (1-h_1)(1-h_2)M$$</div>
<div class="box note"><p class="t">Two conventions you will meet</p>
<p><b>Simultaneous (parallel) access</b>: cache and memory are searched together, a miss costs only the memory time: $t = hC + (1-h)M$. <b>Hierarchical (look-aside then memory)</b>: the cache is checked first, a miss costs $C + M$: $t = hC + (1-h)(C+M) = C + (1-h)M$. Mano's textbook example uses the hierarchical form. Read the question: if it says "miss penalty" or gives the total miss time, use the first; if it says "the cache is checked first", use the second, and state which one you used.</p></div>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Hit rate 0.95, cache access 2 ns, miss penalty 50 ns. Find the average access time.</p>
<p class="sol">Solution</p>
<ol><li>$t_{ave} = 0.95\times2 + 0.05\times50 = 1.9 + 2.5 = 4.4$ ns.</li></ol>
<p class="ans">Answer: 4.4 ns, close to the cache speed even though memory is 25 times slower.</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Without a cache, every memory access takes 10 clock cycles. With a cache, $h = 0.95$, a hit takes 1 cycle and a miss costs 17 cycles. How much faster is memory access with the cache?</p>
<p class="sol">Solution</p>
<ol><li>$t_{ave} = 0.95\times1 + 0.05\times17 = 0.95 + 0.85 = 1.8$ cycles.</li>
<li>Improvement $= 10/1.8 \approx 5.56$.</li></ol>
<p class="ans">Answer: about 5.56 times faster.</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">L1: $h_1 = 0.9$, $C_1 = 1$ cycle. L2: $h_2 = 0.8$ (of L1 misses), $C_2 = 10$ cycles. Memory: $M = 100$ cycles. Find $t_{ave}$.</p>
<p class="sol">Solution</p>
<ol><li>$h_1C_1 = 0.9$.</li>
<li>$(1-h_1)h_2C_2 = 0.1\times0.8\times10 = 0.8$.</li>
<li>$(1-h_1)(1-h_2)M = 0.1\times0.2\times100 = 2.0$.</li>
<li>Sum $= 3.7$ cycles.</li></ol>
<p class="ans">Answer: 3.7 cycles. Without L2 it would be $0.9 + 0.1\times100 = 10.9$ cycles.</p></div>

<div class="wex"><p class="lab">Worked example 4 (Mano style, hierarchical)</p>
<p class="q">Cache access 100 ns, main memory access 1000 ns, hit ratio 0.9. On a miss the cache is checked first and then memory is read. Find the average access time.</p>
<p class="sol">Solution</p>
<ol><li>Hit: 100 ns. Miss: $100 + 1000 = 1100$ ns.</li>
<li>$t = 0.9\times100 + 0.1\times1100 = 90 + 110 = 200$ ns.</li></ol>
<p class="ans">Answer: 200 ns, a fivefold improvement over 1000 ns without a cache.</p></div>

<div class="wex"><p class="lab">Worked example 5 (working backwards)</p>
<p class="q">$C = 2$ ns and $M = 52$ ns. What hit rate is needed for $t_{ave} = 3$ ns?</p>
<p class="sol">Solution</p>
<ol><li>$3 = 2h + 52(1-h) = 52 - 50h$.</li>
<li>$50h = 49$, so $h = 0.98$.</li></ol>
<p class="ans">Answer: a 98% hit rate. Each 1% of misses here adds 0.5 ns, which is why hit rates must be so high.</p></div>

<div class="reveal"><button type="button" class="btn">Try it first: from counts</button><div hidden>
<p>A program makes 1000 memory references; 940 hit in the cache. $C = 2$ ns, $M = 40$ ns. Find $h$ and $t_{ave}$.</p>
<p>$h = 940/1000 = 0.94$. $t_{ave} = 0.94\times2 + 0.06\times40 = 1.88 + 2.4 = 4.28$ ns.</p></div></div>

<div class="tool"><p class="tt">Access time calculator <span>both conventions</span></p>
<div class="row">h <input data-x="h" value="0.95" size="6"> C (ns) <input data-x="c" value="2" size="5"> M (ns) <input data-x="m" value="50" size="5"> <button class="btn p" data-x="go">Compute</button></div>
<div class="out" data-x="out"></div></div>

<h2>Replacement algorithms</h2>
<p>In a direct-mapped cache each block has only one possible place, so there is no choice. In associative and set-associative caches, when the set is full one block must be evicted:</p>
<ul><li><b>LRU</b> (least recently used): evict the block not referenced for the longest time. Works well because of locality.</li>
<li><b>FIFO</b>: evict the block that has been in the cache longest, regardless of use.</li>
<li><b>Random</b>: pick any block; surprisingly effective and cheap.</li></ul>
<div class="box formula"><p class="t">Hamacher's LRU counters (4-block set, 2-bit counter per block)</p>
<ul><li><b>Hit</b>: the referenced block's counter becomes 0; counters <b>lower</b> than its old value go up by 1; the rest stay.</li>
<li><b>Miss, set not full</b>: new block gets 0, all others go up by 1.</li>
<li><b>Miss, set full</b>: remove the block whose counter is 3; new block gets 0; the other three go up by 1.</li></ul></div>
<h3>Step through: LRU counters for A, B, C, D, B, E, C</h3>
<div class="steps">
<div class="st">A (miss, empty set): A=0.</div>
<div class="st">B (miss): new B=0, others +1: A=1, B=0.</div>
<div class="st">C (miss): A=2, B=1, C=0.</div>
<div class="st">D (miss, set now full): A=3, B=2, C=1, D=0.</div>
<div class="st">B (hit, old value 2): counters below 2 (C=1, D=0) go up; B becomes 0; A stays 3. Result: A=3, B=0, C=2, D=1.</div>
<div class="st">E (miss, full): evict the block with 3, which is <b>A</b>. E=0, others +1: B=1, C=3, D=2, E=0.</div>
<div class="st">C (hit, old value 3): B, D, E (all below 3) go up; C=0. Result: B=2, C=0, D=3, E=1. Next victim would be D. The counters always stay a permutation of 0..3.</div>
</div>

<div class="wex"><p class="lab">Worked example 6</p>
<p class="q">One 4-way set receives block references 1, 2, 3, 4, 1, 5, 1, 2 (starting empty). Count hits with LRU and with FIFO.</p>
<p class="sol">Solution</p>
<ol><li>1, 2, 3, 4: four misses fill the set (both policies).</li>
<li>1: hit. LRU order (least to most recent) becomes 2, 3, 4, 1. FIFO order is unchanged: 1, 2, 3, 4.</li>
<li>5: miss. LRU evicts 2: 3, 4, 1, 5. FIFO evicts 1 (oldest): 2, 3, 4, 5.</li>
<li>1: LRU hit: 3, 4, 5, 1. FIFO miss, evicts 2: 3, 4, 5, 1.</li>
<li>2: miss in both. LRU evicts 3; FIFO evicts 3.</li></ol>
<p class="ans">Answer: LRU 2 hits, FIFO 1 hit. LRU kept the heavily used block 1.</p></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Using $t = hC + (1-h)(C+M)$ when the question defines $M$ as the full miss time. Use the definition given; Hamacher's $M$ is the total time for a miss.</li>
<li>Confusing the write policies: write-back needs a dirty bit, write-through does not.</li>
<li>Applying replacement algorithms to a direct-mapped cache: there is nothing to choose.</li>
<li>Using the global L2 hit rate in the two-level formula where it expects the local rate.</li>
<li>Writing hit ratio as a percentage inside the formula (95 instead of 0.95).</li>
<li>In LRU, a hit changes the order; in FIFO, a hit changes nothing.</li>
</ul></div>
<div class="box tip"><p class="t">Exam tip</p><p>For a 10-mark cache theory question, cover: locality, block, hit/miss, read (load-through), write-through vs write-back (dirty bit), valid bit, $t_{ave}$ with a small numerical, and one replacement policy. A labelled diagram earns marks on its own.</p></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">$t_{ave}$ (Hamacher)</div><div class="bk">$hC + (1-h)M$</div></div>
<div class="flip"><div class="fr">Hierarchical form</div><div class="bk">$hC + (1-h)(C+M) = C + (1-h)M$</div></div>
<div class="flip"><div class="fr">Two-level $t_{ave}$</div><div class="bk">$h_1C_1 + (1-h_1)h_2C_2 + (1-h_1)(1-h_2)M$</div></div>
<div class="flip"><div class="fr">Dirty bit</div><div class="bk">Write-back only: block was modified, write it back on eviction.</div></div>
<div class="flip"><div class="fr">Valid bit</div><div class="bk">Block holds real data; all 0 at power-up; cleared when DMA changes memory.</div></div>
<div class="flip"><div class="fr">Load-through</div><div class="bk">Send the missed word to the CPU as soon as it arrives.</div></div>
<div class="flip"><div class="fr">LRU vs FIFO on a hit</div><div class="bk">LRU updates the order; FIFO does nothing.</div></div>
<div class="flip"><div class="fr">Which cache needs no replacement policy?</div><div class="bk">Direct-mapped.</div></div>
</div>
`,
  quiz: [
    {q: 'Looping over the same instructions shows', o: ['Spatial locality', 'Temporal locality', 'No locality', 'Write-back'], a: 1, w: 'The same items are reused over time: temporal. Spatial locality is about neighbouring addresses; write-back is a write policy, not locality.'},
    {q: String.raw`$h = 0.9$, $C = 1$ ns, $M = 20$ ns. $t_{ave}$ =`, o: ['2.9 ns', '2.0 ns', '1.9 ns', '3.0 ns'], a: 0, w: String.raw`$0.9 + 0.1\times20 = 2.9$. 3.0 uses the hierarchical form $C + (1-h)M$, which the question did not ask for; 2.0 and 1.9 drop a term.`},
    {q: 'The dirty bit is needed in', o: ['Write-through caches', 'Write-back caches', 'ROMs', 'Direct mapping only'], a: 1, w: 'It records which blocks must be written back on eviction. Write-through memory is always current, so it needs no dirty bit; ROMs are never written; it is not tied to a mapping.'},
    {q: 'Load-through means', o: ['The whole block is loaded before use', 'The requested word is forwarded to the processor as soon as it arrives', 'Writes bypass the cache', 'The cache is disabled'], a: 1, w: 'It reduces the miss penalty seen by the processor. Waiting for the whole block is the opposite; the other two are unrelated.'},
    {q: 'Which replacement policy evicts the block unused for the longest time?', o: ['FIFO', 'Random', 'LRU', 'Optimal'], a: 2, w: 'Least recently used. FIFO looks at arrival time, not use; optimal looks into the future; random ignores history.'},
    {q: 'Write-through compared with write-back', o: ['Generates less memory traffic', 'Keeps main memory always up to date', 'Needs a dirty bit', 'Is used only in direct mapping'], a: 1, w: 'Every write goes to memory too, so memory is always current. That causes more traffic, not less; the dirty bit belongs to write-back.'},
    {q: 'Hierarchical access: C = 10 ns, M = 100 ns, h = 0.9. Average time =', o: ['19 ns', '20 ns', '10 ns', '110 ns'], a: 1, w: String.raw`$C + (1-h)M = 10 + 0.1\times100 = 20$ ns. 19 ns is the simultaneous form; 10 and 110 are the hit and miss times only.`},
    {q: 'C = 2 ns, M = 52 ns. Hit rate needed for an average of 3 ns?', o: ['0.90', '0.95', '0.98', '0.99'], a: 2, w: String.raw`$3 = 52 - 50h$, $h = 0.98$. 0.95 gives $4.5$ ns; 0.99 gives 2.5 ns; 0.90 gives 7 ns.`},
    {q: 'At power-up, every cache block must have', o: ['Dirty bit = 1', 'Valid bit = 0', 'LRU counter = 3', 'Tag = all ones'], a: 1, w: 'Valid = 0 says the block holds no real data yet. A dirty bit of 1 would cause garbage write-backs; counters and tags are irrelevant until a block is valid.'},
    {q: 'With Hamacher LRU counters A=3, B=0, C=2, D=1, a miss occurs. Which block is replaced?', o: ['A', 'B', 'C', 'D'], a: 0, w: 'The block with counter 3 is the least recently used: A. B (0) is the most recent.'},
    {q: 'Same counters (A=3, B=0, C=2, D=1); C is hit. New counters?', o: ['A=3, B=1, C=0, D=2', 'A=0, B=1, C=3, D=2', 'A=3, B=0, C=0, D=1', 'A=2, B=1, C=0, D=3'], a: 0, w: 'Counters below C\'s old value 2 (B=0, D=1) go up by 1; C becomes 0; A (3) is unchanged. The other options change A or leave a duplicate 0.'},
    {q: 'Which statement about FIFO replacement is true?', o: ['A hit moves the block to the back of the queue', 'It needs a record of each block\'s last use', 'It evicts the block that has been in the cache longest', 'It never evicts a frequently used block'], a: 2, w: 'FIFO only records arrival order. A hit changes nothing (that is LRU behaviour), and it can evict a heavily used block.'},
    {q: 'L1: h1 = 0.9, C1 = 1; L2: h2 = 0.8, C2 = 10; M = 100. tave =', o: ['3.7', '10.9', '2.9', '4.5'], a: 0, w: String.raw`$0.9 + 0.1(0.8)(10) + 0.1(0.2)(100) = 0.9 + 0.8 + 2.0 = 3.7$. 10.9 is the time without L2.`},
    {q: 'A write miss in a write-back cache is normally handled by', o: ['Writing the word only to memory', 'Bringing the block into the cache and then writing it', 'Ignoring the write', 'Invalidating the whole cache'], a: 1, w: 'Write-allocate: load the block, then update it in the cache (and mark it dirty). Writing only to memory is the usual write-through (no-write-allocate) choice.'}
  ],
  exam: [
    {q: 'Explain locality of reference and how a cache exploits it. Explain read and write operations (write-through, write-back, load-through) and derive the expression for average access time. Calculate tave for h = 0.92, C = 5 ns, M = 60 ns.', m: 10, ans: String.raw`<p><b>Locality (2 marks)</b>: temporal (reuse soon) and spatial (nearby soon). Cache stores recently used blocks; block transfer exploits spatial locality; keeping blocks exploits temporal locality.</p>
<p><b>Operations (4 marks)</b>: read hit/miss, load-through; write-through vs write-back with dirty bit; write miss handling; valid bit.</p>
<p><b>Formula (2 marks)</b>: fraction $h$ of accesses take $C$; fraction $1-h$ take $M$; so $t_{ave} = hC + (1-h)M$.</p>
<p><b>Numerical (2 marks)</b>: $t_{ave} = 0.92\times5 + 0.08\times60 = 4.6 + 4.8 = 9.4$ ns.</p>`},
    {q: 'A system has L1 (hit rate 0.95, 1 cycle) and L2 (local hit rate 0.9, 8 cycles); main memory takes 80 cycles. Find the average access time. What would it be without L2?', m: 5, ans: String.raw`<p>With L2: $0.95(1) + 0.05(0.9)(8) + 0.05(0.1)(80) = 0.95 + 0.36 + 0.40 = 1.71$ cycles.</p>
<p>Without L2: $0.95 + 0.05\times80 = 4.95$ cycles. L2 nearly triples effective speed.</p>`},
    {q: 'Explain LRU, FIFO and random replacement. For a 4-block fully associative cache with references 1, 2, 3, 4, 2, 5, 1, 2, 3, find the hits under LRU and FIFO.', m: 6, ans: String.raw`<p>Definitions as in the lesson (with Hamacher's counter method for LRU).</p>
<p>LRU (least to most recent): 1,2,3,4 misses: [1,2,3,4]; 2 hit: [1,3,4,2]; 5 miss, evict 1: [3,4,2,5]; 1 miss, evict 3: [4,2,5,1]; 2 hit: [4,5,1,2]; 3 miss, evict 4: [5,1,2,3]. Hits = 2.</p>
<p>FIFO (oldest first): [1,2,3,4]; 2 hit; 5 miss evict 1: [2,3,4,5]; 1 miss evict 2: [3,4,5,1]; 2 miss evict 3: [4,5,1,2]; 3 miss evict 4: [5,1,2,3]. Hits = 1.</p>`},
    {q: 'Compare write-through and write-back cache policies under the headings: memory consistency, memory traffic, extra hardware, write-miss handling and eviction. Which suits a system with DMA devices reading memory, and why?', m: 6, ans: String.raw`<div class="tw"><table><tr><th class="l">Heading</th><th class="l">Write-through</th><th class="l">Write-back</th></tr>
<tr><td class="l">Consistency</td><td class="l">memory always current</td><td class="l">memory stale until eviction</td></tr>
<tr><td class="l">Traffic</td><td class="l">every write goes to memory</td><td class="l">one block write per dirty eviction</td></tr>
<tr><td class="l">Hardware</td><td class="l">write buffer helpful</td><td class="l">dirty bit per block</td></tr>
<tr><td class="l">Write miss</td><td class="l">no-write-allocate</td><td class="l">write-allocate</td></tr>
<tr><td class="l">Eviction</td><td class="l">overwrite</td><td class="l">write back first if dirty</td></tr></table></div>
<p>With DMA devices reading memory, write-through is simpler: memory is never stale, so a DMA read gets current data. With write-back, dirty blocks must be flushed before the DMA transfer (5 marks table, 1 mark reasoning).</p>`},
    {q: 'A cache has access time 100 ns and main memory 1000 ns. The hit ratio is 0.9. Find the average access time (a) if cache and memory are accessed simultaneously, (b) if memory is accessed only after a cache miss. What is the speedup over no cache in case (b)?', m: 5, ans: String.raw`<p>(a) $0.9\times100 + 0.1\times1000 = 90 + 100 = 190$ ns.</p>
<p>(b) $0.9\times100 + 0.1\times(100+1000) = 90 + 110 = 200$ ns.</p>
<p>Speedup (b) $= 1000/200 = 5$.</p>`},
    {q: 'Explain Hamacher\'s counter-based implementation of LRU for a 4-block set. Trace the counters for the references A, B, C, D, B, E, C and state which block would be replaced next.', m: 8, ans: String.raw`<p><b>Rules (3 marks)</b>: 2-bit counter per block. Hit: referenced block set to 0, counters lower than its old value incremented, others unchanged. Miss with free space: new block 0, others incremented. Miss with set full: block with counter 3 removed, new block 0, others incremented.</p>
<p><b>Trace (4 marks)</b>: A: A0. B: A1 B0. C: A2 B1 C0. D: A3 B2 C1 D0. B hit: A3 B0 C2 D1. E miss: evict A; B1 C3 D2 E0. C hit: B2 C0 D3 E1.</p>
<p><b>Next victim (1 mark)</b>: D (counter 3).</p>`},
    {q: 'A program makes 2000 memory references, of which 1880 hit in the cache. Cache access is 4 ns and the miss penalty is 64 ns. Find the hit ratio and average access time. By how much would tave fall if the hit ratio rose to 0.98?', m: 5, ans: String.raw`<p>$h = 1880/2000 = 0.94$. $t_{ave} = 0.94\times4 + 0.06\times64 = 3.76 + 3.84 = 7.6$ ns.</p>
<p>At $h = 0.98$: $0.98\times4 + 0.02\times64 = 3.92 + 1.28 = 5.2$ ns, a drop of 2.4 ns (about 32%).</p>`}
  ],
  init: function (root) {
    var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
    function f(x) { return Number(x.toPrecision(5)).toString(); }
    function run() {
      var h = parseFloat(q('h').value), c = parseFloat(q('c').value), m = parseFloat(q('m').value), out = q('out');
      if (h > 1 && h <= 100) h = h / 100;
      if (!(h >= 0 && h <= 1) || !(c >= 0) || !(m >= 0)) { out.textContent = 'Enter 0 <= h <= 1 and non-negative times.'; return; }
      var t1 = h * c + (1 - h) * m, t2 = c + (1 - h) * m;
      out.textContent = 'Simultaneous / Hamacher: h*C + (1-h)*M = ' + f(t1) + ' ns   |   Hierarchical: C + (1-h)*M = ' + f(t2) + ' ns   |   speedup over memory alone (first form): ' + (t1 > 0 ? f(m / t1) : '-');
    }
    q('go').addEventListener('click', run);
    run();
  }
});
COURSE.lessons.push({
  id: 'm5-3',
  mod: 5,
  title: 'Cache mapping: direct, associative and set-associative',
  min: 55,
  hy: true,
  html: String.raw`
<p class="lead">The mapping function decides where a main-memory block may sit in the cache, and therefore how the address is split into tag, block/set and word fields. Field-splitting numericals are among the most common CAT-2 and FAT questions on this module.</p>

<h2>The running example (Hamacher)</h2>
<div class="box def"><p class="t">Set-up</p>
<p>Main memory: 64K words, so a 16-bit address; 4096 blocks of 16 words. Cache: 2K words = 128 blocks of 16 words. In every scheme the low 4 bits select the <b>word</b> within a block ($16 = 2^4$). The <b>tag</b> stored with each cache block says which memory block is there.</p></div>
<svg viewBox="0 0 460 190" class="fig" role="img" aria-label="Address field bars for the 16-bit running example. Direct: tag 5, block 7, word 4. Associative: tag 12, word 4. Two-way set-associative: tag 6, set 6, word 4.">
<text x="10" y="32" font-size="12" class="t-acc">Direct</text>
<rect x="110" y="15" width="100" height="28" class="s-red f-red" stroke-width="2"/><text x="160" y="34" font-size="12" text-anchor="middle" class="t-red">Tag 5</text>
<rect x="210" y="15" width="140" height="28" class="s-blue f-blue" stroke-width="2"/><text x="280" y="34" font-size="12" text-anchor="middle" class="t-blue">Block 7</text>
<rect x="350" y="15" width="80" height="28" class="s-green f-green" stroke-width="2"/><text x="390" y="34" font-size="12" text-anchor="middle" class="t-green">Word 4</text>
<text x="10" y="92" font-size="12" class="t-acc">Associative</text>
<rect x="110" y="75" width="240" height="28" class="s-red f-red" stroke-width="2"/><text x="230" y="94" font-size="12" text-anchor="middle" class="t-red">Tag 12</text>
<rect x="350" y="75" width="80" height="28" class="s-green f-green" stroke-width="2"/><text x="390" y="94" font-size="12" text-anchor="middle" class="t-green">Word 4</text>
<text x="10" y="152" font-size="12" class="t-acc">2-way set</text>
<rect x="110" y="135" width="120" height="28" class="s-red f-red" stroke-width="2"/><text x="170" y="154" font-size="12" text-anchor="middle" class="t-red">Tag 6</text>
<rect x="230" y="135" width="120" height="28" class="s-purple f-purple" stroke-width="2"/><text x="290" y="154" font-size="12" text-anchor="middle" class="t-purple">Set 6</text>
<rect x="350" y="135" width="80" height="28" class="s-green f-green" stroke-width="2"/><text x="390" y="154" font-size="12" text-anchor="middle" class="t-green">Word 4</text>
<text x="270" y="183" font-size="10" text-anchor="middle" class="t-mute">all three add up to 16 bits; only the split changes</text>
</svg>

<h2>Direct mapping</h2>
<p>Block $j$ of main memory can go only into cache block $j \bmod 128$.</p>
<div class="tw"><table><tr><th>Tag (5)</th><th>Block (7)</th><th>Word (4)</th></tr></table></div>
<p>The 7-bit block field picks the cache block; the 5-bit tag stored with it says which of the $4096/128 = 32$ memory blocks that map there is present. Simple and cheap; but two frequently used blocks with the same block field keep evicting each other (contention), even if the rest of the cache is empty.</p>
<svg viewBox="0 0 460 200" class="fig" role="img" aria-label="Direct mapping: memory blocks 0, 128, 256 and 3968 all map to cache block 0; memory blocks 1, 129 map to cache block 1; memory block 127 and 4095 map to cache block 127.">
<defs><marker id="m53a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="currentColor"/></marker></defs>
<text x="80" y="16" font-size="12" text-anchor="middle" class="t-amber">Cache (128 blocks)</text>
<rect x="30" y="25" width="100" height="26" class="s-amber f-amber" stroke-width="1.5"/><text x="80" y="43" font-size="11" text-anchor="middle" class="t-amber">tag | block 0</text>
<rect x="30" y="51" width="100" height="26" class="s-amber f-amber" stroke-width="1.5"/><text x="80" y="69" font-size="11" text-anchor="middle" class="t-amber">tag | block 1</text>
<text x="80" y="98" font-size="12" text-anchor="middle" class="t-mute">...</text>
<rect x="30" y="110" width="100" height="26" class="s-amber f-amber" stroke-width="1.5"/><text x="80" y="128" font-size="11" text-anchor="middle" class="t-amber">tag | block 127</text>
<text x="370" y="16" font-size="12" text-anchor="middle" class="t-green">Main memory (4096 blocks)</text>
<rect x="320" y="25" width="100" height="22" class="s-blue f-blue"/><text x="370" y="41" font-size="11" text-anchor="middle" class="t-blue">block 0</text>
<rect x="320" y="47" width="100" height="22" class="s-green f-green"/><text x="370" y="63" font-size="11" text-anchor="middle" class="t-green">block 1</text>
<rect x="320" y="69" width="100" height="22" class="s-gray f-gray"/><text x="370" y="85" font-size="11" text-anchor="middle" fill="currentColor">block 127</text>
<rect x="320" y="91" width="100" height="22" class="s-blue f-blue"/><text x="370" y="107" font-size="11" text-anchor="middle" class="t-blue">block 128</text>
<rect x="320" y="113" width="100" height="22" class="s-green f-green"/><text x="370" y="129" font-size="11" text-anchor="middle" class="t-green">block 129</text>
<rect x="320" y="135" width="100" height="22" class="s-blue f-blue"/><text x="370" y="151" font-size="11" text-anchor="middle" class="t-blue">block 256</text>
<text x="370" y="175" font-size="12" text-anchor="middle" class="t-mute">... block 4095</text>
<line x1="318" y1="36" x2="133" y2="38" class="s-blue" stroke-width="1.5" marker-end="url(#m53a)"/>
<line x1="318" y1="102" x2="133" y2="40" class="s-blue" stroke-width="1.5" marker-end="url(#m53a)"/>
<line x1="318" y1="146" x2="133" y2="42" class="s-blue" stroke-width="1.5" marker-end="url(#m53a)"/>
<line x1="318" y1="58" x2="133" y2="64" class="s-green" stroke-width="1.5" marker-end="url(#m53a)"/>
<line x1="318" y1="124" x2="133" y2="66" class="s-green" stroke-width="1.5" marker-end="url(#m53a)"/>
<line x1="318" y1="80" x2="133" y2="122" class="s-gray" stroke-width="1.5" marker-end="url(#m53a)"/>
<text x="80" y="160" font-size="11" text-anchor="middle" class="t-red">32 memory blocks compete</text><text x="80" y="174" font-size="11" text-anchor="middle" class="t-red">for each cache block</text>
</svg>

<h2>Associative mapping</h2>
<p>A block may go anywhere in the cache.</p>
<div class="tw"><table><tr><th>Tag (12)</th><th>Word (4)</th></tr></table></div>
<p>All 128 tags must be compared with the address tag at once (an associative search). Most flexible, best hit rate, but expensive. It needs a replacement algorithm when the cache is full.</p>

<h2>Set-associative mapping</h2>
<p>Cache blocks are grouped into <b>sets</b>; a memory block maps to one set but may go into any block of that set. With 2 blocks per set (2-way), there are 64 sets:</p>
<div class="tw"><table><tr><th>Tag (6)</th><th>Set (6)</th><th>Word (4)</th></tr></table></div>
<p>Only the 2 tags in the selected set are compared. Direct mapping is 1-way set-associative; fully associative is one set holding all blocks.</p>
<svg viewBox="0 0 460 170" class="fig" role="img" aria-label="Two-way set-associative lookup: the set field selects one set holding two blocks; both stored tags are compared in parallel with the address tag; if either comparator matches and the block is valid, it is a hit and the word field selects the word.">
<rect x="10" y="10" width="90" height="26" class="s-red f-red"/><text x="55" y="28" font-size="11" text-anchor="middle" class="t-red">Tag</text>
<rect x="100" y="10" width="90" height="26" class="s-purple f-purple"/><text x="145" y="28" font-size="11" text-anchor="middle" class="t-purple">Set</text>
<rect x="190" y="10" width="60" height="26" class="s-green f-green"/><text x="220" y="28" font-size="11" text-anchor="middle" class="t-green">Word</text>
<rect x="130" y="60" width="140" height="26" class="s-gray f-gray"/><text x="200" y="78" font-size="10" text-anchor="middle" fill="currentColor">set 0</text>
<rect x="130" y="86" width="70" height="26" class="s-purple f-purple" stroke-width="2"/><text x="165" y="104" font-size="10" text-anchor="middle" class="t-purple">tag | way 0</text>
<rect x="200" y="86" width="70" height="26" class="s-purple f-purple" stroke-width="2"/><text x="235" y="104" font-size="10" text-anchor="middle" class="t-purple">tag | way 1</text>
<rect x="130" y="112" width="140" height="26" class="s-gray f-gray"/><text x="200" y="130" font-size="10" text-anchor="middle" fill="currentColor">... set 63</text>
<line x1="145" y1="36" x2="145" y2="86" class="s-purple" stroke-width="1.5"/>
<circle cx="340" cy="75" r="16" class="s-amber f-amber" stroke-width="2"/><text x="340" y="79" font-size="12" text-anchor="middle" class="t-amber">=</text>
<circle cx="340" cy="125" r="16" class="s-amber f-amber" stroke-width="2"/><text x="340" y="129" font-size="12" text-anchor="middle" class="t-amber">=</text>
<line x1="270" y1="95" x2="324" y2="78" stroke="currentColor"/><line x1="270" y1="103" x2="324" y2="122" stroke="currentColor"/>
<path d="M55 36 L55 50 L300 50 L300 70 L324 72" fill="none" class="s-red" stroke-width="1.5"/><path d="M300 70 L300 128 L324 128" fill="none" class="s-red" stroke-width="1.5"/>
<rect x="385" y="88" width="65" height="34" rx="6" class="s-green f-green" stroke-width="2"/><text x="417" y="102" font-size="10" text-anchor="middle" class="t-green">OR = hit</text><text x="417" y="115" font-size="10" text-anchor="middle" class="t-green">(and valid)</text>
<line x1="356" y1="75" x2="385" y2="100" stroke="currentColor"/><line x1="356" y1="125" x2="385" y2="110" stroke="currentColor"/>
<text x="230" y="162" font-size="10" text-anchor="middle" class="t-mute">k-way needs k comparators; fully associative needs one per line</text>
</svg>

<div class="box formula"><p class="t">General field formulas</p>
<p>Let address = $A$ bits, block = $B$ addressable units, cache = $S$ units, associativity = $k$.</p>
$$\text{word/offset} = \log_2 B \qquad \text{lines} = S/B \qquad \text{sets} = \frac{\text{lines}}{k}$$
$$\text{set (or block) bits} = \log_2(\text{sets}) \qquad \text{tag} = A - \text{set bits} - \text{offset bits}$$
<p>Fully associative: set bits = 0. Doubling associativity halves the sets: one bit moves from the set field to the tag. Memory block number $= \lfloor \text{address}/B \rfloor$; set $=$ block number mod sets.</p></div>

<div class="tw"><table><tr><th class="l">Property</th><th class="l">Direct</th><th class="l">k-way set-associative</th><th class="l">Fully associative</th></tr>
<tr><td class="l">Where a block may go</td><td class="l">one line</td><td class="l">any of k lines in one set</td><td class="l">any line</td></tr>
<tr><td class="l">Comparators</td><td class="l g">1</td><td class="l y">k</td><td class="l r">one per line</td></tr>
<tr><td class="l">Tag width</td><td class="l g">smallest</td><td class="l y">medium</td><td class="l r">largest</td></tr>
<tr><td class="l">Conflict misses</td><td class="l r">most</td><td class="l y">fewer</td><td class="l g">none</td></tr>
<tr><td class="l">Replacement policy</td><td class="l">not needed</td><td class="l">needed within a set</td><td class="l">needed</td></tr>
<tr><td class="l">Cost / speed of hit</td><td class="l g">cheapest, fastest</td><td class="l y">medium</td><td class="l r">costliest</td></tr></table></div>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">In the running example, split the address A3C7 (hex) for direct, associative and 2-way set-associative mapping.</p>
<p class="sol">Solution</p>
<ol><li>Binary: 1010 0011 1100 0111.</li>
<li>Direct: tag = 10100 (20), block = 0111100 (60), word = 0111 (7). So it goes in cache block 60 with tag 20.</li>
<li>Associative: tag = 1010 0011 1100 (A3C hex = 2620), word = 7.</li>
<li>2-way: tag = 101000 (40), set = 111100 (60), word = 7.</li>
<li>Check: memory block number = A3C hex = 2620; $2620 \bmod 128 = 60$ and $2620 \bmod 64 = 60$.</li></ol>
<p class="ans">Answer: direct (20, 60, 7); associative (2620, 7); 2-way (40, 60, 7).</p></div>

<div class="reveal"><button type="button" class="btn">Try it first: address 5F2B</button><div hidden>
<p>Split 5F2B hex (running example). Binary 0101 1111 0010 1011.</p>
<p>Direct: tag 01011 = 11, block 1110010 = 114, word 1011 = 11. Associative: tag 5F2 hex = 1522, word 11. 2-way: tag 010111 = 23, set 110010 = 50, word 11. Check: $1522 \bmod 128 = 114$, $1522 \bmod 64 = 50$.</p></div></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">A byte-addressable machine has 32-bit addresses, a 32 KB cache and 64-byte blocks. Find the fields for direct mapped, 4-way set-associative and fully associative caches. Then split the address 12345678 (hex) for the 4-way cache.</p>
<p class="sol">Solution</p>
<ol><li>Offset $= \log_2 64 = 6$ bits. Lines $= 32768/64 = 512$.</li>
<li>Direct: index $= \log_2 512 = 9$; tag $= 32-9-6 = 17$.</li>
<li>4-way: sets $= 512/4 = 128$; set bits $= 7$; tag $= 32-7-6 = 19$.</li>
<li>Fully associative: tag $= 32-6 = 26$.</li>
<li>Splitting 12345678 hex for 4-way: offset = low 6 bits = 56; set = next 7 bits = 89; tag = top 19 bits = 91A2 hex.</li></ol>
<p class="ans">Answer: direct 17/9/6; 4-way 19/7/6; fully associative 26/6. Address 12345678 hex: tag 91A2 hex, set 89, offset 56.</p></div>

<h3>Step through: splitting 12345678 (hex) for the 4-way cache</h3>
<div class="steps">
<div class="st">Step 1. Write 32 bits: 0001 0010 0011 0100 0101 0110 0111 1000.</div>
<div class="st">Step 2. Offset = lowest 6 bits = <b>111000</b> = 56 (byte 56 inside the 64-byte block).</div>
<div class="st">Step 3. Set = next 7 bits = <b>1011001</b> = 89. The block may only go into one of the 4 lines of set 89.</div>
<div class="st">Step 4. Tag = top 19 bits = 0001 0010 0011 0100 010 = 91A2 hex. These 19 bits are compared with the 4 tags stored in set 89.</div>
<div class="st">Check with arithmetic: block number $= \lfloor 305419896/64 \rfloor = 4772185$; $4772185 \bmod 128 = 89$; $\lfloor 4772185/128 \rfloor = 37282 = 91\text{A}2_{16}$.</div>
</div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">A cache has 4 blocks. Blocks 0, 8, 0, 6, 8 are referenced in that order. Count misses for direct mapped, 2-way set-associative (LRU) and fully associative (LRU) caches.</p>
<p class="sol">Solution</p>
<ol><li>Direct (block mod 4): 0 to line 0, 8 to line 0, 6 to line 2. Sequence: 0 miss, 8 miss (evicts 0), 0 miss (evicts 8), 6 miss, 8 miss (evicts 0). 5 misses.</li>
<li>2-way (2 sets, block mod 2): 0, 8, 6 all go to set 0. 0 miss, 8 miss (set full: 0, 8), 0 hit, 6 miss (evicts LRU 8), 8 miss (evicts LRU 0). 4 misses.</li>
<li>Fully associative: 0 miss, 8 miss, 0 hit, 6 miss, 8 hit. 3 misses.</li></ol>
<p class="ans">Answer: 5, 4 and 3 misses: more associativity, fewer conflict misses.</p></div>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">For the direct-mapped cache of Worked example 2, how many bits of tag storage are needed (tag + valid bit per line)?</p>
<p class="sol">Solution</p>
<ol><li>Per line: 17 tag bits + 1 valid bit = 18 bits.</li><li>Total: $512\times18 = 9216$ bits.</li></ol>
<p class="ans">Answer: 9216 bits (1152 bytes). A write-back cache adds a dirty bit per line.</p></div>

<div class="wex"><p class="lab">Worked example 5</p>
<p class="q">Main memory has 32K words of 12 bits and the cache holds 512 words (block size 1 word, word-addressable). (a) Give the address fields for direct, 2-way set-associative and fully associative mapping. (b) With direct mapping, the processor reads the octal addresses 00000, 02000, 00777, 01777, 00000. Which are hits?</p>
<p class="sol">Solution</p>
<ol><li>Address: $32\text{K} = 2^{15}$, so 15 bits (5 octal digits). Cache: $512 = 2^9$ lines.</li>
<li>Direct: index 9 bits, tag $15 - 9 = 6$ bits. In octal, the low 3 digits are the index and the high 2 digits the tag.</li>
<li>2-way: $512/2 = 256 = 2^8$ sets: set 8 bits, tag 7 bits. Fully associative: the whole 15-bit address is the tag.</li>
<li>(b) 00000: index 000, tag 00, miss (load). 02000: index 000, tag 02, miss, replaces tag 00. 00777: index 777, tag 00, miss. 01777: index 777, tag 01, miss, replaces. 00000: index 000 now holds tag 02, so miss again.</li></ol>
<p class="ans">Answer: (a) direct 6/9, 2-way 7/8, associative 15; (b) all five are misses: the pairs collide on the same index (conflict misses). A 2-way cache would make the last access a hit.</p></div>

<div class="wex"><p class="lab">Worked example 6 (hardware cost)</p>
<p class="q">For the 32 KB cache with 64-byte blocks and 32-bit addresses, how many tag comparators, of what width, does each organisation need?</p>
<p class="sol">Solution</p>
<ol><li>Direct: 1 comparator of 17 bits.</li>
<li>4-way: 4 comparators of 19 bits (one per way), plus a 4-to-1 multiplexer to pick the data.</li>
<li>Fully associative: 512 comparators of 26 bits.</li></ol>
<p class="ans">Answer: 1 x 17, 4 x 19, 512 x 26: this is why fully associative caches are kept small.</p></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Using the number of lines instead of the number of sets for the set field in a set-associative cache.</li>
<li>Mixing words and bytes: if memory is word-addressable, measure block and cache sizes in words.</li>
<li>Forgetting that in direct mapping the "block" field indexes the cache block, not the memory block.</li>
<li>Thinking a fully associative cache has an index field. It has only tag and offset.</li>
<li>Taking the set as the <i>high</i> bits. The set/index field sits just above the offset; the tag is the highest part.</li>
<li>Splitting a hex address without first writing all $A$ bits: leading zeros matter.</li>
</ul></div>
<div class="box tip"><p class="t">Exam tip</p><p>Always show: offset $=\log_2 B$, lines, sets, set bits, tag $= A -$ set $-$ offset, then draw the field bar with widths. Then check the sum equals the address width. That sequence earns full method marks even if an arithmetic slip creeps in.</p></div>

<div class="tool"><p class="tt">Cache address-field splitter <span>sizes in addressable units (bytes on a byte-addressable machine)</span></p>
<div class="row"><label>Address bits <input data-x="ab" type="number" value="16" min="4" max="48"></label>
<label>Cache size <input data-x="cs" type="number" value="2048" min="1"></label>
<label>Block size <input data-x="bs" type="number" value="16" min="1"></label></div>
<div class="row"><label>Associativity <select data-x="k"><option value="1">Direct (1-way)</option><option value="2" selected>2-way</option><option value="4">4-way</option><option value="8">8-way</option><option value="16">16-way</option><option value="0">Fully associative</option></select></label>
<label>Address (hex, optional) <input data-x="ad" type="text" value="A3C7" size="10"></label>
<button class="btn" data-x="go" type="button">Split</button></div>
<div class="out" data-x="out"></div></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Direct mapping rule</div><div class="bk">Memory block $j$ goes to cache block $j \bmod$ (number of cache blocks).</div></div>
<div class="flip"><div class="fr">Running example fields: direct / assoc / 2-way</div><div class="bk">5-7-4 / 12-4 / 6-6-4.</div></div>
<div class="flip"><div class="fr">Sets in a k-way cache</div><div class="bk">lines / k.</div></div>
<div class="flip"><div class="fr">Tag width</div><div class="bk">address bits $-$ set bits $-$ offset bits.</div></div>
<div class="flip"><div class="fr">Effect of doubling associativity</div><div class="bk">Sets halve: set field $-1$, tag $+1$.</div></div>
<div class="flip"><div class="fr">Main problem with direct mapping</div><div class="bk">Contention (conflict misses) between blocks with the same index.</div></div>
<div class="flip"><div class="fr">Comparators in fully associative</div><div class="bk">One per cache line, all in parallel.</div></div>
<div class="flip"><div class="fr">Tag storage</div><div class="bk">lines x (tag + valid [+ dirty]) bits.</div></div>
</div>
`,
  quiz: [
    {q: 'Cache 64 KB, block 16 B, 32-bit byte addresses, direct mapped. Index bits =', o: ['10', '12', '14', '16'], a: 1, w: String.raw`Lines $= 65536/16 = 4096 = 2^{12}$. 16 is the bits of the cache size; 14 and 10 come from wrong line counts.`},
    {q: 'Same cache, 4-way. Tag bits =', o: ['16', '18', '20', '28'], a: 1, w: String.raw`Sets $= 1024$ (10 bits); offset 4; tag $= 32-10-4 = 18$. 16 is the direct-mapped tag; 28 is the fully associative tag.`},
    {q: 'Which mapping needs a comparator for every cache block?', o: ['Direct', '2-way', 'Fully associative', 'None'], a: 2, w: 'All tags are searched in parallel. Direct needs one comparator; 2-way needs two.'},
    {q: 'In direct mapping with 128 cache blocks, memory block 300 goes to cache block', o: ['44', '300', '172', '2'], a: 0, w: String.raw`$300 \bmod 128 = 44$. 300 does not exist in the cache; 172 is $300-128$ (still too big); 2 is the quotient (the tag).`},
    {q: 'Going from 2-way to 4-way with the same cache size, the tag field', o: ['Shrinks by 1 bit', 'Grows by 1 bit', 'Is unchanged', 'Doubles'], a: 1, w: 'Sets halve, so one bit moves from the set field to the tag. The offset is unchanged.'},
    {q: 'The main drawback of direct mapping is', o: ['Expensive comparison', 'Contention between blocks mapping to the same line', 'No tag needed', 'Slow hits'], a: 1, w: 'Conflict misses even when other lines are free. Its comparison is the cheapest and hits are fast; it does need a tag.'},
    {q: 'A 2-way set-associative cache with 256 lines has how many sets?', o: ['64', '128', '256', '512'], a: 1, w: '256 / 2 = 128. 256 is the line count; 64 would be 4-way.'},
    {q: 'Running example (16-bit, 128 blocks of 16 words), direct mapped: the block field of address 5F2B hex is', o: ['11', '50', '114', '1522'], a: 2, w: 'Block number 5F2 hex = 1522; 1522 mod 128 = 114. 11 is the tag (and the word); 50 is the 2-way set; 1522 is the memory block number.'},
    {q: 'In a fully associative cache the address is split into', o: ['Tag, set, word', 'Tag, block, word', 'Tag and word only', 'Set and word only'], a: 2, w: 'There is no index: any block can go anywhere, so the whole block number is the tag.'},
    {q: 'A direct-mapped cache is the same as', o: ['A fully associative cache', 'A 1-way set-associative cache', 'A 2-way set-associative cache', 'A cache with no tags'], a: 1, w: 'Each set holds one line. Fully associative is one set with all lines; 2-way has two lines per set; tags are always needed.'},
    {q: '32-bit byte addresses, 8 KB 2-way cache, 32-byte blocks. Set bits =', o: ['6', '7', '8', '5'], a: 1, w: String.raw`Lines $= 8192/32 = 256$; sets $= 128 = 2^7$. 8 bits would be direct mapped; 5 is the offset.`},
    {q: 'Tag storage (tag + valid) for the running example, direct mapped:', o: ['640 bits', '768 bits', '896 bits', '1664 bits'], a: 1, w: String.raw`$128\times(5+1) = 768$. 896 is 2-way ($128\times7$); 1664 is fully associative ($128\times13$).`},
    {q: 'References 0, 8, 0, 6, 8 on a 4-block fully associative LRU cache give how many misses?', o: ['3', '4', '5', '2'], a: 0, w: '0 m, 8 m, 0 h, 6 m, 8 h: 3 misses. 4 is the 2-way result and 5 the direct-mapped result.'},
    {q: 'Which field of the address is compared with the stored tags?', o: ['Offset', 'Set', 'Tag', 'All of the address'], a: 2, w: 'The set (or index) only selects where to look and the offset selects the word; only the tag is compared (except in fully associative, where the tag is all but the offset).'}
  ],
  exam: [
    {q: 'Explain direct, associative and set-associative mapping functions with diagrams, using a 64K-word main memory and a 2K-word cache with 16-word blocks. Give the address fields in each case and compare them.', m: 10, ans: String.raw`<p><b>Direct (3 marks)</b>: block $j$ goes to cache block $j \bmod 128$; fields tag 5, block 7, word 4; diagram showing memory blocks 0, 128, 256, ... sharing cache block 0. Simple, cheap, contention.</p>
<p><b>Associative (2 marks)</b>: fields tag 12, word 4; any block anywhere; parallel tag search; flexible, costly; needs replacement algorithm.</p>
<p><b>Set-associative, 2-way (3 marks)</b>: 64 sets; fields tag 6, set 6, word 4; block $j$ goes to set $j \bmod 64$, either block of the set. Compromise: few comparators, less contention. k-way general case; extremes are direct and associative.</p>
<p><b>Comparison (2 marks)</b>: hardware cost, hit rate, search time, replacement need (table as in the lesson).</p>`},
    {q: 'A computer has 32-bit byte addresses and a 16 KB, 4-way set-associative cache with 32-byte blocks. (a) Find the number of lines and sets. (b) Give the tag, set and offset widths. (c) To which set does address 0x0001F3A4 map, and what is its tag? (d) Total tag storage if each line also has valid and dirty bits.', m: 10, ans: String.raw`<p>(a) Lines $= 16384/32 = 512$; sets $= 512/4 = 128$.</p>
<p>(b) Offset $= 5$; set $= 7$; tag $= 32-7-5 = 20$.</p>
<p>(c) 0x0001F3A4 = ...0001 1111 0011 1010 0100. Offset = low 5 bits = 00100 = 4. Set = next 7 bits = 0011101 = 29. Tag = remaining 20 bits = 0x0001F3A4 &gt;&gt; 12 = 0x0001F = 31.</p>
<p>(d) Per line $20+1+1 = 22$ bits; total $512\times22 = 11{,}264$ bits.</p>`},
    {q: 'A direct-mapped cache has 8 blocks. The processor references memory blocks 3, 11, 3, 19, 11, 4, 12, 4. Show the cache contents and count hits. Repeat for a 2-way set-associative cache with LRU.', m: 8, ans: String.raw`<p>Direct (block mod 8): 3 to line 3 (miss); 11 to line 3 (miss, evicts 3); 3 (miss, evicts 11); 19 to line 3 (miss); 11 (miss); 4 to line 4 (miss); 12 to line 4 (miss); 4 (miss). Hits = 0.</p>
<p>2-way, 4 sets (block mod 4): 3, 11, 19 go to set 3; 4, 12 go to set 0. 3 miss [3]; 11 miss [3, 11]; 3 hit; 19 miss, evicts LRU 11: [3, 19]; 11 miss, evicts LRU 3: [19, 11]; 4 miss [4]; 12 miss [4, 12]; 4 hit. Hits = 2.</p>`},
    {q: 'A byte-addressable computer has 32-bit addresses, a 32 KB cache and 64-byte blocks. Give the address fields for direct, 4-way set-associative and fully associative organisations, and split the address 12345678 hex for each.', m: 10, ans: String.raw`<p><b>Fields (4 marks)</b>: offset 6; lines 512. Direct: index 9, tag 17. 4-way: 128 sets, set 7, tag 19. Fully associative: tag 26.</p>
<p><b>Split (6 marks)</b>: 12345678 hex = 0001 0010 0011 0100 0101 0110 0111 1000; offset = 111000 = 56 in all cases.</p>
<p>Direct: index = bits 14..6 = 101011001 = 345; tag = top 17 bits = 2468 hex.</p>
<p>4-way: set = bits 12..6 = 1011001 = 89; tag = top 19 bits = 91A2 hex.</p>
<p>Fully associative: tag = top 26 bits = block number = 4772185 = 48D159 hex.</p>`},
    {q: 'Main memory has 32K words of 12 bits; the cache has 512 words, one word per block. Give the address formats for direct, 2-way set-associative and associative mapping. For direct mapping, trace the octal references 00000, 02000, 00777, 01777, 00000 and state hits and misses. Would a 2-way cache help?', m: 8, ans: String.raw`<p><b>Formats (3 marks)</b>: 15-bit address. Direct: tag 6, index 9. 2-way: 256 sets, tag 7, set 8. Associative: tag 15 (address plus 12-bit data stored).</p>
<p><b>Trace (3 marks)</b>: index = low 3 octal digits, tag = high 2. 00000 miss (index 000, tag 00); 02000 miss (index 000, tag 02 replaces 00); 00777 miss; 01777 miss (replaces 00 at index 777); 00000 miss. 0 hits.</p>
<p><b>2-way (2 marks)</b>: set = low 8 bits. 00000 and 02000 (=1024) both go to set 0 but now fit together; so the final 00000 is a hit. 1 hit, 4 misses.</p>`},
    {q: 'Why does increasing associativity reduce the miss rate but increase hit time and cost? Explain with the address fields of a 64 KB cache with 16-byte blocks on a 32-bit machine for 1-way, 2-way, 4-way and fully associative.', m: 6, ans: String.raw`<p>More ways per set means fewer blocks compete for a place, so conflict misses fall. But each lookup compares more tags in parallel (more comparators, wider multiplexer), and each tag is longer, so hit time and cost rise.</p>
<div class="tw"><table><tr><th>Organisation</th><th>Sets</th><th>Tag</th><th>Set</th><th>Offset</th><th>Comparators</th></tr>
<tr><td>1-way</td><td>4096</td><td>16</td><td>12</td><td>4</td><td>1</td></tr>
<tr><td>2-way</td><td>2048</td><td>17</td><td>11</td><td>4</td><td>2</td></tr>
<tr><td>4-way</td><td>1024</td><td>18</td><td>10</td><td>4</td><td>4</td></tr>
<tr><td>Fully</td><td>1</td><td>28</td><td>0</td><td>4</td><td>4096</td></tr></table></div>`},
    {q: 'Define tag, valid bit and conflict miss. Why does a fully associative cache have no conflict misses?', m: 4, ans: String.raw`<p><b>Tag</b>: high-order address bits stored with a cache line that identify which memory block occupies it. <b>Valid bit</b>: says the line holds real data. <b>Conflict miss</b>: a miss caused because the block's only allowed place(s) were occupied, although the cache had free space elsewhere.</p>
<p>In a fully associative cache a block can be placed in any line, so it is evicted only when the whole cache is full (capacity miss), never because of a forced placement.</p>`}
  ],
  init: function (root) {
    var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
    function lg(x) { var l = Math.round(Math.log(x) / Math.LN2); return (x >= 1 && Math.pow(2, l) === x) ? l : -1; }
    function pad(s, n) { while (s.length < n) s = '0' + s; return s; }
    function run() {
      var out = q('out');
      var A = parseInt(q('ab').value, 10), S = Number(q('cs').value), B = Number(q('bs').value), k = parseInt(q('k').value, 10);
      if (!(A >= 4 && A <= 48)) { out.textContent = 'Address bits must be 4 to 48.'; return; }
      var ls = lg(S), lb = lg(B);
      if (ls < 0 || lb < 0) { out.textContent = 'Cache size and block size must be powers of 2.'; return; }
      if (B > S) { out.textContent = 'Block size cannot exceed cache size.'; return; }
      if (ls > A) { out.textContent = 'Cache is larger than the address space.'; return; }
      var lines = S / B, kk = (k === 0) ? lines : k;
      if (kk > lines) { out.textContent = 'Associativity exceeds the number of lines (' + lines + ').'; return; }
      var sets = lines / kk, sb = lg(sets), tag = A - sb - lb;
      var h = '<div class="tw"><table><tr><th>Tag</th>' + (sb > 0 ? '<th>' + (kk === 1 ? 'Block (index)' : 'Set') + '</th>' : '') + '<th>Offset (word)</th></tr><tr><td>' + tag + ' bits</td>' + (sb > 0 ? '<td>' + sb + ' bits</td>' : '') + '<td>' + lb + ' bits</td></tr></table></div>';
      h += '<p>Lines = ' + lines + ', ways = ' + kk + ', sets = ' + sets + ' | tag storage = ' + lines + ' x (' + tag + ' + 1 valid) = ' + (lines * (tag + 1)) + ' bits</p>';
      var t = q('ad').value.trim().replace(/^0x/i, '');
      if (t !== '') {
        if (!/^[0-9a-fA-F]+$/.test(t)) { h += '<p>Address must be hex digits.</p>'; }
        else {
          var a = parseInt(t, 16);
          if (a >= Math.pow(2, A)) { h += '<p>Address does not fit in ' + A + ' bits.</p>'; }
          else {
            var off = a % B, blk = Math.floor(a / B), set = blk % sets, tg = Math.floor(blk / sets);
            h += '<p>Address 0x' + t.toUpperCase() + ' = ' + pad(a.toString(2), A) + '</p>';
            h += '<p>Tag = ' + (tag > 0 ? pad(tg.toString(2), tag) : '-') + ' (0x' + tg.toString(16).toUpperCase() + ' = ' + tg + ')' + (sb > 0 ? ' | ' + (kk === 1 ? 'block' : 'set') + ' = ' + pad(set.toString(2), sb) + ' (' + set + ')' : '') + ' | offset = ' + (lb > 0 ? pad(off.toString(2), lb) : '-') + ' (' + off + ') | memory block number = ' + blk + '</p>';
          }
        }
      }
      out.innerHTML = h;
    }
    q('go').addEventListener('click', run);
    run();
  }
});

COURSE.lessons.push({
  id: 'm5-4',
  mod: 5,
  title: 'Virtual memory: address translation, page tables and the TLB',
  min: 50,
  hy: true,
  html: String.raw`
<p class="lead">Virtual memory lets a program use a large address space while only the parts it needs are in main memory; the rest stay on disk. Hardware translates every virtual address into a physical one using a page table, sped up by a TLB.</p>

<h2>The idea</h2>
<div class="box def"><p class="t">Definition (from your slides)</p>
<p>Virtual memory <b>gives the programmer the illusion that the system has a very large memory, even though the computer actually has a relatively small main memory</b>. It provides a mechanism for translating virtual addresses to physical addresses; the mapping is done automatically by hardware using a mapping table.</p></div>
<p>Programs generate <b>virtual (logical) addresses</b>. The <b>memory management unit (MMU)</b> translates them to <b>physical addresses</b>. Memory and the program's address space are divided into fixed-size <b>pages</b> (typically 2K to 16K bytes); a page of main memory is a <b>page frame</b> (your slides call it a <b>block</b>). If a referenced page is not in memory, it is brought in from disk (demand paging). Virtual memory plays the same role between main memory and disk that the cache plays between the processor and main memory, but a miss (a page fault) costs millions of cycles, so it is handled in software by the OS.</p>
<div class="tw"><table><tr><th class="l">Feature</th><th class="l">Cache</th><th class="l">Virtual memory</th></tr>
<tr><td class="l">Between</td><td class="l">CPU and main memory</td><td class="l">main memory and disk</td></tr>
<tr><td class="l">Unit</td><td class="l">block (line), tens of bytes</td><td class="l">page, KB</td></tr>
<tr><td class="l">Miss called</td><td class="l">cache miss</td><td class="l">page fault</td></tr>
<tr><td class="l">Miss cost</td><td class="l y">tens of cycles</td><td class="l r">millions of cycles</td></tr>
<tr><td class="l">Handled by</td><td class="l g">hardware</td><td class="l b">OS software (with MMU support)</td></tr>
<tr><td class="l">Placement</td><td class="l">direct / set / fully associative</td><td class="l">fully associative (any frame)</td></tr>
<tr><td class="l">Write policy</td><td class="l">through or back</td><td class="l">always write-back</td></tr></table></div>

<h2>Address translation</h2>
<svg viewBox="0 0 460 190" class="fig" role="img" aria-label="Virtual address split into virtual page number and offset; page table base register plus page number indexes the page table; the frame number from the entry is concatenated with the unchanged offset to form the physical address.">
<defs><marker id="m54a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="currentColor"/></marker></defs>
<text x="20" y="12" font-size="11" class="t-mute">Virtual address</text>
<rect x="20" y="18" width="130" height="28" class="s-blue f-blue" stroke-width="2"/><rect x="150" y="18" width="80" height="28" class="s-green f-green" stroke-width="2"/>
<text x="85" y="37" font-size="11" text-anchor="middle" class="t-blue">Virtual page no.</text><text x="190" y="37" font-size="11" text-anchor="middle" class="t-green">Offset</text>
<rect x="290" y="18" width="80" height="28" rx="4" class="s-purple f-purple" stroke-width="2"/><text x="330" y="37" font-size="11" text-anchor="middle" class="t-purple">PTBR</text>
<line x1="85" y1="46" x2="85" y2="72" class="s-blue" stroke-width="1.5"/><line x1="330" y1="46" x2="330" y2="72" class="s-purple" stroke-width="1.5"/>
<line x1="85" y1="72" x2="330" y2="72" stroke="currentColor"/><text x="210" y="67" font-size="10" text-anchor="middle" class="t-mute">PTBR + VPN = address of the PTE</text>
<rect x="270" y="85" width="180" height="60" rx="4" class="s-amber f-amber" stroke-width="2"/>
<text x="360" y="100" font-size="11" text-anchor="middle" class="t-amber">Page table (in memory)</text>
<rect x="280" y="108" width="70" height="22" class="s-red f-red"/><text x="315" y="123" font-size="10" text-anchor="middle" class="t-red">V D access</text>
<rect x="350" y="108" width="90" height="22" class="s-blue f-blue"/><text x="395" y="123" font-size="10" text-anchor="middle" class="t-blue">frame no.</text>
<line x1="300" y1="72" x2="300" y2="106" stroke="currentColor" marker-end="url(#m54a)"/>
<text x="20" y="160" font-size="11" class="t-mute">Physical address</text>
<rect x="20" y="165" width="130" height="24" class="s-blue f-blue" stroke-width="2"/><rect x="150" y="165" width="80" height="24" class="s-green f-green" stroke-width="2"/>
<text x="85" y="182" font-size="11" text-anchor="middle" class="t-blue">Frame no.</text><text x="190" y="182" font-size="11" text-anchor="middle" class="t-green">Offset</text>
<path d="M395 130 L395 155 L85 155 L85 163" fill="none" class="s-blue" stroke-width="1.5" marker-end="url(#m54a)"/>
<line x1="190" y1="46" x2="190" y2="163" class="s-green" stroke-width="1.5" stroke-dasharray="4 3" marker-end="url(#m54a)"/>
<text x="200" y="110" font-size="10" class="t-green">copied</text>
</svg>
<div class="box formula"><p class="t">Translation steps</p>
<ol><li>Split the virtual address: high bits = <b>virtual page number (VPN)</b>, low bits = <b>offset</b> ($\log_2$ page size bits).</li>
<li>The <b>page table base register (PTBR)</b> holds the start of the current process's page table; PTBR + VPN gives the page table entry (PTE).</li>
<li>The PTE holds <b>control bits</b> (valid: page is in memory; modified/dirty: page was written; access rights: read/write/execute) and the <b>page frame number</b>.</li>
<li>Physical address = frame number concatenated with the unchanged offset.</li></ol></div>

<h2>Your slides' view (Mano): address space and memory space</h2>
<p>Your memory slides describe virtual memory with Mano's words. The set of virtual addresses is the <b>address space</b> and its groups of words are <b>pages</b>; the physical memory is the <b>memory space</b> and its equal-size groups are <b>blocks</b> (frames). The line (offset) part of the address is the same in both; only the page number is mapped to a block number. Slide example: a page of 1024 words needs 10 bits for the line number, and 8 pages need 3 bits for the page number.</p>
<div class="box def"><p class="t">Two kinds of page table (slides)</p>
<ul><li><b>Memory page table</b>: one entry per page ($n$ entries for $n$ pages), giving the block number and a <b>presence bit</b> (1 = page is in main memory). Simple, but $n - m$ entries are always empty when memory holds only $m$ blocks: poor use of table space.</li>
<li><b>Associative memory page table</b>: one word per <b>block</b> ($m$ words), each holding a page number and its block number. The page number of the virtual address is compared with all words at once. No match = <b>page fault</b>.</li></ul>
<p>If the table is kept in main memory, every reference needs an extra memory access (two accesses per reference, so the program runs at half speed); a separate memory unit for the table costs extra hardware. Associative memory (the TLB idea) avoids both.</p></div>
<svg viewBox="0 0 460 215" class="fig" role="img" aria-label="Slide example. Left: memory page table with 8 entries; pages 1, 2, 5, 6 have presence bit 1 and blocks 11, 00, 01, 10; the other four entries have presence 0. Right: associative page table with 4 words, one per block: page 001 block 11, page 010 block 00, page 101 block 01, page 110 block 10.">
<text x="110" y="14" font-size="12" text-anchor="middle" class="t-acc">Memory page table (8 entries)</text>
<g font-size="11" text-anchor="middle">
<rect x="30" y="22" width="40" height="22" class="s-gray f-gray"/><rect x="70" y="22" width="70" height="22" class="s-gray f-gray"/><rect x="140" y="22" width="50" height="22" class="s-gray f-gray"/>
<text x="50" y="37" class="t-mute">page</text><text x="105" y="37" class="t-mute">block</text><text x="165" y="37" class="t-mute">P</text>
<text x="50" y="61" fill="currentColor">000</text><text x="165" y="61" class="t-red">0</text>
<rect x="30" y="66" width="160" height="22" class="s-green f-green"/><text x="50" y="81" class="t-green">001</text><text x="105" y="81" class="t-green">11</text><text x="165" y="81" class="t-green">1</text>
<rect x="30" y="88" width="160" height="22" class="s-green f-green"/><text x="50" y="103" class="t-green">010</text><text x="105" y="103" class="t-green">00</text><text x="165" y="103" class="t-green">1</text>
<text x="50" y="125" fill="currentColor">011</text><text x="165" y="125" class="t-red">0</text>
<text x="50" y="147" fill="currentColor">100</text><text x="165" y="147" class="t-red">0</text>
<rect x="30" y="154" width="160" height="22" class="s-green f-green"/><text x="50" y="169" class="t-green">101</text><text x="105" y="169" class="t-green">01</text><text x="165" y="169" class="t-green">1</text>
<rect x="30" y="176" width="160" height="22" class="s-green f-green"/><text x="50" y="191" class="t-green">110</text><text x="105" y="191" class="t-green">10</text><text x="165" y="191" class="t-green">1</text>
<text x="50" y="212" fill="currentColor">111</text><text x="165" y="212" class="t-red">0</text>
</g>
<text x="350" y="14" font-size="12" text-anchor="middle" class="t-acc">Associative page table (4 words)</text>
<g font-size="11" text-anchor="middle">
<rect x="290" y="22" width="60" height="22" class="s-gray f-gray"/><rect x="350" y="22" width="60" height="22" class="s-gray f-gray"/><text x="320" y="37" class="t-mute">page</text><text x="380" y="37" class="t-mute">block</text>
<rect x="290" y="50" width="120" height="22" class="s-purple f-purple"/><text x="320" y="65" class="t-purple">001</text><text x="380" y="65" class="t-purple">11</text>
<rect x="290" y="74" width="120" height="22" class="s-purple f-purple"/><text x="320" y="89" class="t-purple">010</text><text x="380" y="89" class="t-purple">00</text>
<rect x="290" y="98" width="120" height="22" class="s-purple f-purple"/><text x="320" y="113" class="t-purple">101</text><text x="380" y="113" class="t-purple">01</text>
<rect x="290" y="122" width="120" height="22" class="s-purple f-purple"/><text x="320" y="137" class="t-purple">110</text><text x="380" y="137" class="t-purple">10</text>
<text x="350" y="168" class="t-mute">page 101 matches word 3:</text><text x="350" y="184" class="t-mute">block 01, no wasted entries</text>
</g>
</svg>

<div class="wex"><p class="lab">Worked example 1 (from your class slides)</p>
<p class="q">The address space is 8K words and the memory space is 4K words; pages and blocks are 1K words. Pages 1, 2, 5 and 6 are in blocks 3, 0, 1 and 2. (a) Give the address formats and the page table. (b) Translate the virtual address 101 0101010011. (c) What happens for a reference to page 3?</p>
<p class="sol">Solution</p>
<ol><li>Virtual address: $8\text{K} = 2^{13}$, so 13 bits = 3-bit page number (8 pages) + 10-bit line number (1K words per page). Physical address: $4\text{K} = 2^{12}$, so 12 bits = 2-bit block number (4 blocks) + 10-bit line.</li>
<li>Memory page table (8 entries): page 1 to block 11, presence 1; page 2 to 00, 1; page 5 to 01, 1; page 6 to 10, 1; pages 0, 3, 4, 7: presence 0.</li>
<li>(b) Page = 101 = 5, line = 0101010011. Page 5 is in block 01, so the physical address is 01 0101010011.</li>
<li>(c) Page 3 has presence bit 0: page fault. The CPU suspends the program, the page is brought in from secondary memory (an I/O operation; another program runs meanwhile), possibly replacing a page chosen by FIFO, LRU or OPT, and the table is updated.</li></ol>
<p class="ans">Answer: 13-bit virtual (3 + 10), 12-bit physical (2 + 10); 101 0101010011 becomes 01 0101010011; page 3 causes a page fault. An associative page table here needs only 4 words, one per block.</p></div>

<h2>Page faults</h2>
<p>If the valid (presence) bit is 0, the MMU raises a <b>page fault</b> exception. Your slides stress that virtual memory is a combination of hardware (the mapping mechanism) and <b>memory management software</b>, which decides <b>which page to remove</b>, <b>when to bring a new page</b> from secondary memory, and <b>where to place it</b> in main memory.</p>
<h3>Step through: servicing a page fault</h3>
<div class="steps">
<div class="st">1. The MMU finds valid = 0 in the PTE and raises a page-fault exception; the faulting instruction is stopped.</div>
<div class="st">2. The OS saves the state of the process and looks for a free frame.</div>
<div class="st">3. If there is none, a replacement algorithm (FIFO, LRU, ...) picks a victim page. If its dirty bit is 1, the victim is written back to disk first.</div>
<div class="st">4. The OS starts the disk transfer of the wanted page (an I/O operation, usually by DMA). Since this takes milliseconds, the CPU switches to another ready program.</div>
<div class="st">5. When the transfer-complete interrupt arrives, the OS updates the PTE (frame number, valid = 1, dirty = 0) and invalidates any stale TLB entry.</div>
<div class="st">6. The process is made ready again and the faulting instruction is <b>restarted</b> from the beginning; this time translation succeeds.</div>
</div>
<p>Pages are always written back, never written through, because disk writes are so slow.</p>

<h2>Translation lookaside buffer (TLB)</h2>
<p>The page table is in main memory, so every access would need an extra memory access. The <b>TLB</b> is a small associative cache inside the MMU holding recently used PTEs. On a TLB hit, translation takes almost no time; on a TLB miss, the PTE is read from the page table and loaded into the TLB. When the OS changes a page table entry, the matching TLB entry must be invalidated.</p>
<svg viewBox="0 0 460 170" class="fig" role="img" aria-label="Lookup flow: the virtual page number is first searched in the TLB. TLB hit gives the frame number at once. TLB miss reads the page table in memory; if the entry is valid the TLB is loaded and the access proceeds; if not valid, a page fault is handled by the OS.">
<defs><marker id="m54b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="currentColor"/></marker></defs>
<rect x="10" y="60" width="70" height="40" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="45" y="84" font-size="11" text-anchor="middle" class="t-blue">VPN</text>
<rect x="110" y="60" width="80" height="40" rx="6" class="s-purple f-purple" stroke-width="2"/><text x="150" y="84" font-size="11" text-anchor="middle" class="t-purple">TLB</text>
<rect x="240" y="10" width="100" height="36" rx="6" class="s-green f-green" stroke-width="2"/><text x="290" y="32" font-size="11" text-anchor="middle" class="t-green">frame no.</text>
<rect x="240" y="110" width="100" height="40" rx="6" class="s-amber f-amber" stroke-width="2"/><text x="290" y="128" font-size="11" text-anchor="middle" class="t-amber">page table</text><text x="290" y="142" font-size="10" text-anchor="middle" class="t-amber">(memory)</text>
<rect x="370" y="110" width="80" height="40" rx="6" class="s-red f-red" stroke-width="2"/><text x="410" y="128" font-size="11" text-anchor="middle" class="t-red">page</text><text x="410" y="142" font-size="11" text-anchor="middle" class="t-red">fault (OS)</text>
<line x1="80" y1="80" x2="108" y2="80" stroke="currentColor" stroke-width="1.5" marker-end="url(#m54b)"/>
<line x1="190" y1="70" x2="238" y2="32" class="s-green" stroke-width="1.5" marker-end="url(#m54b)"/><text x="200" y="40" font-size="10" class="t-green">hit</text>
<line x1="190" y1="92" x2="238" y2="128" class="s-amber" stroke-width="1.5" marker-end="url(#m54b)"/><text x="196" y="124" font-size="10" class="t-amber">miss</text>
<line x1="290" y1="108" x2="290" y2="48" class="s-green" stroke-width="1.5" marker-end="url(#m54b)"/><text x="296" y="80" font-size="10" class="t-green">valid: load TLB</text>
<line x1="340" y1="130" x2="368" y2="130" class="s-red" stroke-width="1.5" marker-end="url(#m54b)"/><text x="354" y="164" font-size="10" text-anchor="middle" class="t-red">invalid</text>
</svg>
<div class="box formula"><p class="t">Formulas</p>
<p>Page table entries $= 2^{\text{VPN bits}}$; page table size = entries x PTE size.</p>
<p>With a TLB (hit ratio $h$, TLB time $t$, memory time $m$, one-level page table):</p>
$$EAT = h(t + m) + (1-h)(t + 2m)$$
<p>With page faults (fault rate $p$, fault service time $s$): $EAT = (1-p)\,m + p\,s$.</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">A system has 32-bit virtual addresses, 4 KB pages and 4-byte page table entries. Physical memory is 1 GB. Find the field sizes and the page table size per process.</p>
<p class="sol">Solution</p>
<ol><li>Offset $= \log_2 4096 = 12$ bits; VPN $= 32 - 12 = 20$ bits.</li>
<li>Entries $= 2^{20}$; size $= 2^{20}\times4 = 4$ MB per process.</li>
<li>Physical address: 1 GB $= 2^{30}$, so 30 bits; frame number $= 30 - 12 = 18$ bits ($2^{18}$ frames).</li></ol>
<p class="ans">Answer: VPN 20, offset 12, frame number 18 bits; page table 4 MB. This size is why real systems use multi-level page tables, which keep only the parts in use.</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">16-bit virtual addresses, 1 KB pages, 64 KB physical memory. The page table maps virtual page 7 to frame 2D (hex). Translate the virtual address 1E7A (hex).</p>
<p class="sol">Solution</p>
<ol><li>Offset $= \log_2 1024 = 10$ bits; VPN = 6 bits; frame number = $16 - 10 = 6$ bits.</li>
<li>1E7A = 000111 1001111010: VPN = 000111 = 7, offset = 1001111010 = 27A hex (634).</li>
<li>Page 7 maps to frame 2D hex = 101101.</li>
<li>Physical address = 101101 1001111010 = 1011 0110 0111 1010 = B67A hex.</li></ol>
<p class="ans">Answer: B67A (hex); check: $45\times1024 + 634 = 46714$ = B67A hex.</p></div>

<div class="reveal"><button type="button" class="btn">Try it first: decimal translation</button><div hidden>
<p>Page size 1 KB; page 3 is in frame 7. Translate virtual address 3100.</p>
<p>Page $= \lfloor 3100/1024 \rfloor = 3$, offset $= 3100 - 3072 = 28$. Physical $= 7\times1024 + 28 = 7196$.</p></div></div>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">TLB lookup takes 10 ns, a memory access 100 ns, and the TLB hit ratio is 0.98. Find the effective access time.</p>
<p class="sol">Solution</p>
<ol><li>Hit: $10 + 100 = 110$ ns. Miss: $10 + 100$ (PTE) $+ 100$ (data) $= 210$ ns.</li>
<li>$EAT = 0.98\times110 + 0.02\times210 = 107.8 + 4.2 = 112$ ns.</li></ol>
<p class="ans">Answer: 112 ns, only 12% slower than a raw memory access (without a TLB it would be 200 ns).</p></div>

<div class="wex"><p class="lab">Worked example 5</p>
<p class="q">Memory access 100 ns; page fault service time 8 ms. (a) Find the EAT if one access in 10,000 faults. (b) What fault rate keeps the slowdown under 10%?</p>
<p class="sol">Solution</p>
<ol><li>(a) $EAT = (1-10^{-4})(100) + 10^{-4}(8\times10^6) = 99.99 + 800 = 899.99 \approx 900$ ns.</li>
<li>(b) Need $(1-p)100 + p(8\times10^6) &lt; 110$: $p(8\times10^6 - 100) &lt; 10$, so $p &lt; 1.25\times10^{-6}$.</li></ol>
<p class="ans">Answer: (a) about 900 ns, 9 times slower; (b) fewer than about one fault in 800,000 accesses.</p></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Translating the offset. The offset is copied unchanged; only the page number is translated.</li>
<li>Sizing the page table from physical memory. The number of entries depends on the <b>virtual</b> page count (memory page table); only the associative table has one word per block.</li>
<li>Forgetting the TLB lookup time in the miss case of the EAT formula.</li>
<li>Thinking the TLB is the same as the data cache. The TLB caches translations (PTEs), not data.</li>
<li>Mixing ms and ns in the page-fault formula: 8 ms = $8\times10^6$ ns.</li>
</ul></div>
<div class="box tip"><p class="t">Exam tip</p><p>For "explain address mapping using pages" write the slide terms: address space / memory space, pages / blocks, line number unchanged, memory page table with presence bit, its $n - m$ empty entries, and the associative page table with one word per block. Draw both tables for the 8-page / 4-block example.</p></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Virtual memory (slide definition)</div><div class="bk">Illusion of a very large memory although main memory is small; hardware maps virtual to physical via a table.</div></div>
<div class="flip"><div class="fr">Pages vs blocks (slides)</div><div class="bk">Pages: groups of words in the address space. Blocks: equal groups in memory space.</div></div>
<div class="flip"><div class="fr">Presence bit</div><div class="bk">1 if the page is in main memory; 0 means page fault.</div></div>
<div class="flip"><div class="fr">Drawback of the memory page table</div><div class="bk">$n$ entries for $n$ pages but only $m$ blocks: $n - m$ entries always empty.</div></div>
<div class="flip"><div class="fr">Associative page table size</div><div class="bk">One word per block of main memory.</div></div>
<div class="flip"><div class="fr">TLB</div><div class="bk">Small associative cache of recent page table entries in the MMU.</div></div>
<div class="flip"><div class="fr">EAT with TLB</div><div class="bk">$h(t+m) + (1-h)(t+2m)$</div></div>
<div class="flip"><div class="fr">EAT with faults</div><div class="bk">$(1-p)m + ps$</div></div>
</div>
`,
  quiz: [
    {q: '32-bit virtual address, 8 KB pages. Number of virtual pages?', o: [String.raw`$2^{13}$`, String.raw`$2^{19}$`, String.raw`$2^{20}$`, String.raw`$2^{32}$`], a: 1, w: String.raw`Offset 13 bits, VPN $32-13 = 19$ bits. $2^{13}$ is the page size; $2^{20}$ would be for 4 KB pages; $2^{32}$ is the number of addresses.`},
    {q: 'What does the TLB cache?', o: ['Data words', 'Instructions', 'Recently used page table entries', 'Disk blocks'], a: 2, w: 'It stores virtual-to-physical translations. Data and instructions live in the ordinary caches; disk blocks are handled by the OS.'},
    {q: 'In address translation, the offset', o: ['Is translated by the page table', 'Is copied unchanged', 'Is added to the PTBR', 'Selects the TLB entry'], a: 1, w: 'Pages and frames are the same size, so the offset is copied. The VPN (not the offset) is added to the PTBR and used to search the TLB.'},
    {q: 'A page fault occurs when', o: ['The TLB misses', 'The valid bit of the PTE is 0', 'The cache misses', 'The dirty bit is 1'], a: 1, w: 'The page is not in main memory. A TLB miss only means the PTE must be read from memory; a cache miss is unrelated; dirty = 1 just means write back on eviction.'},
    {q: 'TLB 5 ns, memory 50 ns, hit ratio 0.9. EAT?', o: ['55 ns', '60 ns', '105 ns', '100 ns'], a: 1, w: String.raw`$0.9(55)+0.1(105) = 49.5+10.5 = 60$ ns. 55 and 105 are the hit and miss times alone; 100 forgets the TLB.`},
    {q: 'Why is write-back always used for pages?', o: ['Disk access is far too slow to write through on every store', 'Pages are read-only', 'The TLB requires it', 'It saves page table space'], a: 0, w: 'Writing every store to disk would be impossibly slow. Pages can be written; the TLB and table size have nothing to do with it.'},
    {q: 'Slide example: pages of 1024 words, 8 pages. Bits for the page number and line number?', o: ['3 and 10', '10 and 3', '8 and 10', '3 and 8'], a: 0, w: String.raw`$8 = 2^3$ pages, $1024 = 2^{10}$ words per page. Option 2 swaps them; 8 is the page count, not bits.`},
    {q: 'The presence bit in a memory page table indicates', o: ['The page has been modified', 'The page is in main memory', 'The page is read-only', 'The page is in the TLB'], a: 1, w: 'Presence (valid) = 1 means the page is in a main-memory block. Modified is the dirty bit; read-only is an access-right bit; TLB presence is not recorded in the table.'},
    {q: 'With n pages and m blocks (n > m), the memory page table wastes', o: ['m entries', 'n entries', 'n - m entries', 'no entries'], a: 2, w: 'It has n entries but at most m pages can be present, so n - m entries are always empty (your slides\' stated disadvantage).'},
    {q: 'An associative memory page table has how many words?', o: ['One per page of the address space', 'One per block of main memory', 'One per byte', 'Always 64'], a: 1, w: 'Each word holds a page number and the block it occupies, one per block. One per page is the memory page table.'},
    {q: 'If the page table is in main memory and there is no TLB, a program runs at about', o: ['The same speed', 'Half speed', 'One-quarter speed', 'Double speed'], a: 1, w: 'Every reference needs two memory accesses (PTE, then data), as your slides say: half speed.'},
    {q: 'A 24-bit virtual address with 2 KB pages and 4-byte PTEs needs a page table of', o: ['8 KB', '16 KB', '32 KB', '64 KB'], a: 2, w: String.raw`VPN $= 24 - 11 = 13$ bits: $2^{13}\times4 = 32$ KB. 8 and 16 KB use too few entries; 64 KB uses 8-byte entries.`},
    {q: 'Which part of virtual memory decides which page to remove?', o: ['The TLB', 'The MMU comparator', 'Memory management software (OS)', 'The cache controller'], a: 2, w: 'Your slides: memory management software decides which page to remove, when to load a new page and where to place it. The MMU and TLB only translate.'},
    {q: 'After a page fault has been serviced, the processor', o: ['Skips the faulting instruction', 'Restarts the faulting instruction', 'Restarts the whole program', 'Halts'], a: 1, w: 'The instruction did not complete, so it is restarted once the page is present. Skipping would lose it; restarting the program is unnecessary.'}
  ],
  exam: [
    {q: 'Explain virtual memory and the address translation mechanism with a neat diagram. What is the role of the TLB? Explain how a page fault is handled.', m: 10, ans: String.raw`<p><b>Concept (2 marks)</b>: virtual addresses, MMU, pages and frames, demand paging, disk as backing store; benefits (large address space, protection, multiprogramming).</p>
<p><b>Diagram (3 marks)</b>: VA = VPN + offset; PTBR + VPN gives the PTE (valid, dirty, access, frame); PA = frame + offset.</p>
<p><b>TLB (2 marks)</b>: associative cache of recent PTEs in the MMU; on hit, PA formed immediately; on miss, PTE read from memory and placed in TLB; invalidation on page-table changes.</p>
<p><b>Page fault (3 marks)</b>: valid = 0 gives an exception; OS suspends process; selects frame (replacement, write back if dirty); starts disk transfer (DMA), runs other process; on completion updates PTE, restarts the faulting instruction.</p>`},
    {q: 'A machine has 36-bit virtual addresses, 32-bit physical addresses, 16 KB pages and 4-byte PTEs. (a) Fields of VA and PA. (b) Page table size. (c) EAT if TLB = 2 ns, memory = 80 ns, TLB hit ratio 0.95.', m: 8, ans: String.raw`<p>(a) Offset $= 14$ bits. VPN $= 36-14 = 22$ bits. Frame number $= 32-14 = 18$ bits.</p>
<p>(b) $2^{22}$ entries x 4 B = 16 MB.</p>
<p>(c) $EAT = 0.95(2+80) + 0.05(2+160) = 77.9 + 8.1 = 86$ ns.</p>`},
    {q: 'A process has the page table: page 0 to frame 5, page 1 to frame 2, page 2 not in memory, page 3 to frame 7. Page size is 1 KB. Translate virtual addresses 1500, 3100 and 2500 (decimal).', m: 5, ans: String.raw`<p>1500: page $= \lfloor 1500/1024 \rfloor = 1$, offset 476; frame 2: $2\times1024 + 476 = 2524$.</p>
<p>3100: page 3, offset $3100 - 3072 = 28$; frame 7: $7168 + 28 = 7196$.</p>
<p>2500: page 2, offset 452; page not in memory: page fault.</p>`},
    {q: 'An address space has 64K words and the memory space 16K words; the page size is 2K words. (a) Give the virtual and physical address formats. (b) How many entries are in a memory page table and how many are always empty? (c) How many words does an associative page table need, and how wide is each word? Explain address mapping using both tables.', m: 10, ans: String.raw`<p><b>(a) (3 marks)</b> Virtual: $64\text{K} = 2^{16}$, 16 bits = 5-bit page number (32 pages) + 11-bit line. Physical: $16\text{K} = 2^{14}$, 14 bits = 3-bit block number (8 blocks) + 11-bit line.</p>
<p><b>(b) (2 marks)</b> 32 entries (one per page), each with a 3-bit block number and a presence bit; at most 8 pages are present, so $32 - 8 = 24$ entries are always empty.</p>
<p><b>(c) (2 marks)</b> 8 words (one per block), each holding a 5-bit page number and a 3-bit block number = 8 bits (block number may be implied by the word position).</p>
<p><b>Mapping (3 marks)</b>: the 5-bit page number either indexes the memory page table (check presence bit, read block) or is compared in parallel with all 8 associative words (match gives the block, no match is a page fault). The 11-bit line number is copied unchanged.</p>`},
    {q: 'Compare cache memory and virtual memory.', m: 5, ans: String.raw`<div class="tw"><table><tr><th class="l">Point</th><th class="l">Cache</th><th class="l">Virtual memory</th></tr>
<tr><td class="l">Levels</td><td class="l">CPU and main memory</td><td class="l">main memory and disk</td></tr>
<tr><td class="l">Unit</td><td class="l">block of tens of bytes</td><td class="l">page of KB</td></tr>
<tr><td class="l">Miss</td><td class="l">cache miss, tens of cycles</td><td class="l">page fault, millions of cycles</td></tr>
<tr><td class="l">Handled by</td><td class="l">hardware</td><td class="l">OS with MMU</td></tr>
<tr><td class="l">Mapping</td><td class="l">direct / set / associative</td><td class="l">any frame (page table)</td></tr>
<tr><td class="l">Write policy</td><td class="l">through or back</td><td class="l">back only</td></tr>
<tr><td class="l">Goal</td><td class="l">speed</td><td class="l">large address space, protection</td></tr></table></div>`},
    {q: 'Memory access time is 120 ns and a page fault takes 6 ms to service. Find the effective access time when the fault rate is 2 in a million. What percentage slowdown is this?', m: 5, ans: String.raw`<p>$p = 2\times10^{-6}$, $s = 6\text{ ms} = 6\times10^6$ ns.</p>
<p>$EAT = (1-p)(120) + p(6\times10^6) = 119.99976 + 12 = 132.0$ ns (approx.).</p>
<p>Slowdown $= (132 - 120)/120 = 10\%$.</p>`},
    {q: 'With reference to your slides, explain why a virtual memory system is a combination of hardware and software. List the three decisions made by memory management software, and explain what the CPU does while a page is being loaded.', m: 6, ans: String.raw`<p><b>Hardware (2 marks)</b>: the mapping mechanism (page table / associative memory, MMU, presence bit) translates every address automatically.</p>
<p><b>Software (3 marks)</b>: decides (1) which page to remove to make room, (2) when a new page is transferred from secondary memory to main memory, (3) where the page is placed in main memory.</p>
<p><b>CPU during load (1 mark)</b>: loading a page is an I/O operation, so on a page fault the CPU suspends the current program and is given to another program waiting for the CPU; the faulting program resumes when the page has arrived.</p>`}
  ]
});
COURSE.lessons.push({
  id: 'm5-5',
  mod: 5,
  title: 'Page replacement: FIFO, LRU and optimal',
  min: 50,
  hy: true,
  html: String.raw`
<p class="lead">When a page fault occurs and memory is full, one page must be thrown out. Simulating FIFO, LRU and optimal replacement on a reference string and counting faults is a standard 10-mark numerical.</p>

<h2>The three algorithms</h2>
<div class="box formula"><p class="t">Rules</p>
<ul><li><b>FIFO</b>: replace the page that was <b>loaded earliest</b>. A hit does not change anything.</li>
<li><b>LRU</b> (least recently used): replace the page whose <b>last use</b> is furthest in the past. A hit refreshes that page.</li>
<li><b>Optimal</b> (OPT, Belady's MIN): replace the page whose <b>next use</b> is furthest in the future (or never). Gives the fewest faults possible, but needs knowledge of the future, so it is used only as a benchmark.</li></ul>
<p>Count every reference that misses, including the first loads into empty frames (unless the question says otherwise). Hit ratio = hits / references.</p></div>
<p>Method for the exam: draw a table with one column per reference, one row per frame, and a fault row. Write the frame contents after each reference. When replacing, scan <b>backwards</b> (LRU) or <b>forwards</b> (OPT) along the string to find the victim.</p>
<svg viewBox="0 0 460 190" class="fig" role="img" aria-label="How each algorithm picks a victim among frames holding pages A, B, C. FIFO looks at load order and evicts the oldest load. LRU looks backwards at last use and evicts the least recently used. OPT looks forward at next use and evicts the page needed furthest in the future or never.">
<defs><marker id="m55a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="currentColor"/></marker></defs>
<rect x="10" y="10" width="140" height="170" rx="8" class="s-blue f-blue" stroke-width="1.5"/>
<text x="80" y="30" font-size="13" text-anchor="middle" class="t-blue">FIFO</text>
<text x="80" y="48" font-size="10" text-anchor="middle" class="t-mute">queue of load times</text>
<rect x="30" y="60" width="100" height="24" class="s-red f-red"/><text x="80" y="77" font-size="11" text-anchor="middle" class="t-red">oldest: evict</text>
<rect x="30" y="86" width="100" height="24" class="s-gray f-gray"/><text x="80" y="103" font-size="11" text-anchor="middle" fill="currentColor">middle</text>
<rect x="30" y="112" width="100" height="24" class="s-green f-green"/><text x="80" y="129" font-size="11" text-anchor="middle" class="t-green">newest load</text>
<text x="80" y="160" font-size="10" text-anchor="middle" class="t-mute">hits change nothing</text>
<rect x="160" y="10" width="140" height="170" rx="8" class="s-amber f-amber" stroke-width="1.5"/>
<text x="230" y="30" font-size="13" text-anchor="middle" class="t-amber">LRU</text>
<text x="230" y="48" font-size="10" text-anchor="middle" class="t-mute">look BACK at last use</text>
<line x1="290" y1="100" x2="175" y2="100" class="s-amber" stroke-width="2" marker-end="url(#m55a)"/>
<text x="230" y="92" font-size="10" text-anchor="middle" class="t-amber">past ... now</text>
<text x="230" y="125" font-size="11" text-anchor="middle" class="t-red">evict: longest unused</text>
<text x="230" y="160" font-size="10" text-anchor="middle" class="t-mute">a hit makes a page newest</text>
<rect x="310" y="10" width="140" height="170" rx="8" class="s-green f-green" stroke-width="1.5"/>
<text x="380" y="30" font-size="13" text-anchor="middle" class="t-green">OPT</text>
<text x="380" y="48" font-size="10" text-anchor="middle" class="t-mute">look AHEAD at next use</text>
<line x1="325" y1="100" x2="440" y2="100" class="s-green" stroke-width="2" marker-end="url(#m55a)"/>
<text x="380" y="92" font-size="10" text-anchor="middle" class="t-green">now ... future</text>
<text x="380" y="125" font-size="11" text-anchor="middle" class="t-red">evict: needed last/never</text>
<text x="380" y="160" font-size="10" text-anchor="middle" class="t-mute">needs the future: benchmark</text>
</svg>
<div class="tw"><table><tr><th class="l">Algorithm</th><th class="l">Victim</th><th class="l">On a hit</th><th class="l">Practical?</th><th class="l">Belady's anomaly?</th></tr>
<tr><td class="l">FIFO</td><td class="l">earliest loaded</td><td class="l">nothing changes</td><td class="l g">easy: a queue</td><td class="l r">possible</td></tr>
<tr><td class="l">LRU</td><td class="l">least recently used</td><td class="l">page becomes most recent</td><td class="l y">needs hardware help (counters or a stack)</td><td class="l g">never</td></tr>
<tr><td class="l">OPT</td><td class="l">next use furthest away</td><td class="l">nothing to update</td><td class="l r">no: needs future knowledge</td><td class="l g">never</td></tr></table></div>

<div class="wex"><p class="lab">Worked example 1: FIFO</p>
<p class="q">Reference string 2, 3, 2, 1, 5, 2, 4, 5, 3, 2, 5, 2 with 3 frames. Count page faults using FIFO.</p>
<p class="sol">Solution</p>
<div class="tw"><table class="mini"><tr><th class="l">Ref</th><th>2</th><th>3</th><th>2</th><th>1</th><th>5</th><th>2</th><th>4</th><th>5</th><th>3</th><th>2</th><th>5</th><th>2</th></tr>
<tr><td class="l">Frame 1</td><td>2</td><td>2</td><td>2</td><td>2</td><td>5</td><td>5</td><td>5</td><td>5</td><td>3</td><td>3</td><td>3</td><td>3</td></tr>
<tr><td class="l">Frame 2</td><td></td><td>3</td><td>3</td><td>3</td><td>3</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>5</td><td>5</td></tr>
<tr><td class="l">Frame 3</td><td></td><td></td><td></td><td>1</td><td>1</td><td>1</td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td>2</td></tr>
<tr><td class="l">Fault?</td><td>F</td><td>F</td><td></td><td>F</td><td>F</td><td>F</td><td>F</td><td></td><td>F</td><td></td><td>F</td><td>F</td></tr></table></div>
<ol><li>2, 3, 1 fill the frames (3 faults; the second 2 is a hit).</li>
<li>5: oldest is 2 → replaced. 2: oldest now 3 → replaced. 4: oldest 1 → replaced.</li>
<li>5 hit. 3: oldest 5 → replaced. 2 hit. 5: oldest 2 → replaced. 2: oldest 4 → replaced.</li></ol>
<p class="ans">Answer: 9 faults, 3 hits.</p></div>

<div class="wex"><p class="lab">Worked example 2: LRU</p>
<p class="q">Same string and 3 frames, using LRU.</p>
<p class="sol">Solution</p>
<div class="tw"><table class="mini"><tr><th class="l">Ref</th><th>2</th><th>3</th><th>2</th><th>1</th><th>5</th><th>2</th><th>4</th><th>5</th><th>3</th><th>2</th><th>5</th><th>2</th></tr>
<tr><td class="l">Frame 1</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>3</td><td>3</td><td>3</td><td>3</td></tr>
<tr><td class="l">Frame 2</td><td></td><td>3</td><td>3</td><td>3</td><td>5</td><td>5</td><td>5</td><td>5</td><td>5</td><td>5</td><td>5</td><td>5</td></tr>
<tr><td class="l">Frame 3</td><td></td><td></td><td></td><td>1</td><td>1</td><td>1</td><td>4</td><td>4</td><td>4</td><td>2</td><td>2</td><td>2</td></tr>
<tr><td class="l">Fault?</td><td>F</td><td>F</td><td></td><td>F</td><td>F</td><td></td><td>F</td><td></td><td>F</td><td>F</td><td></td><td></td></tr></table></div>
<ol><li>5 arrives with frames {2, 3, 1}: last uses 2 (ref 3), 3 (ref 2), 1 (ref 4); least recent is 3 → replaced.</li>
<li>4 arrives with {2, 5, 1}: least recent is 1 → replaced.</li>
<li>3 arrives with {2, 5, 4}: last uses 2 (ref 6), 5 (ref 8), 4 (ref 7); replace 2.</li>
<li>2 arrives with {3, 5, 4}: least recent is 4 → replaced. Then 5 and 2 hit.</li></ol>
<p class="ans">Answer: 7 faults, 5 hits.</p></div>

<h3>Step through: LRU on 2 3 2 1 5 2 4 5 3 2 5 2 (3 frames)</h3>
<p>The list is kept in order of last use, least recent on the <b>left</b>; the left page is the victim.</p>
<div class="steps">
<div class="st">2: fault. [2]</div>
<div class="st">3: fault. [2, 3]</div>
<div class="st">2: hit, 2 moves to the right. [3, 2]</div>
<div class="st">1: fault (frame free). [3, 2, 1]</div>
<div class="st">5: fault, evict leftmost <b>3</b>. [2, 1, 5]</div>
<div class="st">2: hit. [1, 5, 2]</div>
<div class="st">4: fault, evict <b>1</b>. [5, 2, 4]</div>
<div class="st">5: hit. [2, 4, 5]</div>
<div class="st">3: fault, evict <b>2</b>. [4, 5, 3]</div>
<div class="st">2: fault, evict <b>4</b>. [5, 3, 2]</div>
<div class="st">5: hit. [3, 2, 5]</div>
<div class="st">2: hit. [3, 5, 2]. Total: 7 faults, 5 hits, hit ratio 5/12 = 0.417.</div>
</div>
<div class="wex"><p class="lab">Worked example 3: Optimal</p>
<p class="q">Same string and 3 frames, using optimal replacement.</p>
<p class="sol">Solution</p>
<div class="tw"><table class="mini"><tr><th class="l">Ref</th><th>2</th><th>3</th><th>2</th><th>1</th><th>5</th><th>2</th><th>4</th><th>5</th><th>3</th><th>2</th><th>5</th><th>2</th></tr>
<tr><td class="l">Frame 1</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>4</td><td>4</td><td>4</td><td>2</td><td>2</td><td>2</td></tr>
<tr><td class="l">Frame 2</td><td></td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td></tr>
<tr><td class="l">Frame 3</td><td></td><td></td><td></td><td>1</td><td>5</td><td>5</td><td>5</td><td>5</td><td>5</td><td>5</td><td>5</td><td>5</td></tr>
<tr><td class="l">Fault?</td><td>F</td><td>F</td><td></td><td>F</td><td>F</td><td></td><td>F</td><td></td><td></td><td>F</td><td></td><td></td></tr></table></div>
<ol><li>5 arrives with {2, 3, 1}: next uses are 2 (ref 6), 3 (ref 9), 1 (never) → replace 1.</li>
<li>4 arrives with {2, 3, 5}: next uses 2 (ref 10), 3 (ref 9), 5 (ref 8) → replace 2 (furthest).</li>
<li>2 arrives with {4, 3, 5}: 4 and 3 are never used again → replace either (here 4). Then 5 and 2 hit.</li></ol>
<p class="ans">Answer: 6 faults. Summary: FIFO 9, LRU 7, OPT 6.</p></div>

<div class="wex"><p class="lab">Worked example 3A (from your class slides)</p>
<p class="q">Reference string 7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 1, 2, 0, 1, 7, 0, 1 with 3 page frames. Find the number of page faults for FIFO, OPT and LRU.</p>
<p class="sol">Solution</p>
<ol><li>FIFO (frame contents after each reference; F = fault):</li></ol>
<div class="tw"><table class="mini"><tr><th class="l">Ref</th><th>7</th><th>0</th><th>1</th><th>2</th><th>0</th><th>3</th><th>0</th><th>4</th><th>2</th><th>3</th><th>0</th><th>3</th><th>2</th><th>1</th><th>2</th><th>0</th><th>1</th><th>7</th><th>0</th><th>1</th></tr>
<tr><td class="l">Fr 1</td><td>7</td><td>7</td><td>7</td><td>2</td><td>2</td><td>2</td><td>2</td><td>4</td><td>4</td><td>4</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>7</td><td>7</td><td>7</td></tr>
<tr><td class="l">Fr 2</td><td></td><td>0</td><td>0</td><td>0</td><td>0</td><td>3</td><td>3</td><td>3</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td></tr>
<tr><td class="l">Fr 3</td><td></td><td></td><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td><td>0</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>1</td></tr>
<tr><td class="l">Fault</td><td>F</td><td>F</td><td>F</td><td>F</td><td></td><td>F</td><td>F</td><td>F</td><td>F</td><td>F</td><td>F</td><td></td><td></td><td>F</td><td>F</td><td></td><td></td><td>F</td><td>F</td><td>F</td></tr></table></div>
<ol start="2"><li>OPT:</li></ol>
<div class="tw"><table class="mini"><tr><th class="l">Ref</th><th>7</th><th>0</th><th>1</th><th>2</th><th>0</th><th>3</th><th>0</th><th>4</th><th>2</th><th>3</th><th>0</th><th>3</th><th>2</th><th>1</th><th>2</th><th>0</th><th>1</th><th>7</th><th>0</th><th>1</th></tr>
<tr><td class="l">Fr 1</td><td>7</td><td>7</td><td>7</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>7</td><td>7</td><td>7</td></tr>
<tr><td class="l">Fr 2</td><td></td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>4</td><td>4</td><td>4</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr>
<tr><td class="l">Fr 3</td><td></td><td></td><td>1</td><td>1</td><td>1</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td></tr>
<tr><td class="l">Fault</td><td>F</td><td>F</td><td>F</td><td>F</td><td></td><td>F</td><td></td><td>F</td><td></td><td></td><td>F</td><td></td><td></td><td>F</td><td></td><td></td><td></td><td>F</td><td></td><td></td></tr></table></div>
<ol start="3"><li>LRU:</li></ol>
<div class="tw"><table class="mini"><tr><th class="l">Ref</th><th>7</th><th>0</th><th>1</th><th>2</th><th>0</th><th>3</th><th>0</th><th>4</th><th>2</th><th>3</th><th>0</th><th>3</th><th>2</th><th>1</th><th>2</th><th>0</th><th>1</th><th>7</th><th>0</th><th>1</th></tr>
<tr><td class="l">Fr 1</td><td>7</td><td>7</td><td>7</td><td>2</td><td>2</td><td>2</td><td>2</td><td>4</td><td>4</td><td>4</td><td>0</td><td>0</td><td>0</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td></tr>
<tr><td class="l">Fr 2</td><td></td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr>
<tr><td class="l">Fr 3</td><td></td><td></td><td>1</td><td>1</td><td>1</td><td>3</td><td>3</td><td>3</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>7</td><td>7</td><td>7</td></tr>
<tr><td class="l">Fault</td><td>F</td><td>F</td><td>F</td><td>F</td><td></td><td>F</td><td></td><td>F</td><td>F</td><td>F</td><td>F</td><td></td><td></td><td>F</td><td></td><td>F</td><td></td><td>F</td><td></td><td></td></tr></table></div>
<p class="ans">Answer: FIFO 15 faults, OPT 9 faults, LRU 12 faults (hit ratios 5/20, 11/20, 8/20). OPT is the lower bound; LRU sits between.</p></div>

<svg viewBox="0 0 460 200" class="fig" role="img" aria-label="Bar chart of page faults for the slide string of 20 references. With 3 frames: FIFO 15, LRU 12, OPT 9. With 4 frames: FIFO 10, LRU 8, OPT 8.">
<line x1="50" y1="170" x2="450" y2="170" stroke="currentColor"/><line x1="50" y1="20" x2="50" y2="170" stroke="currentColor"/>
<text x="44" y="174" font-size="10" text-anchor="end" class="t-mute">0</text><text x="44" y="124" font-size="10" text-anchor="end" class="t-mute">5</text><text x="44" y="74" font-size="10" text-anchor="end" class="t-mute">10</text><text x="44" y="24" font-size="10" text-anchor="end" class="t-mute">15</text>
<line x1="50" y1="120" x2="450" y2="120" class="s-gray" stroke-dasharray="3 3"/><line x1="50" y1="70" x2="450" y2="70" class="s-gray" stroke-dasharray="3 3"/><line x1="50" y1="20" x2="450" y2="20" class="s-gray" stroke-dasharray="3 3"/>
<rect x="80" y="20" width="36" height="150" class="d-blue"/><text x="98" y="15" font-size="11" text-anchor="middle" class="t-blue">15</text>
<rect x="120" y="50" width="36" height="120" class="d-amber"/><text x="138" y="45" font-size="11" text-anchor="middle" class="t-amber">12</text>
<rect x="160" y="80" width="36" height="90" class="d-green"/><text x="178" y="75" font-size="11" text-anchor="middle" class="t-green">9</text>
<rect x="270" y="70" width="36" height="100" class="d-blue"/><text x="288" y="65" font-size="11" text-anchor="middle" class="t-blue">10</text>
<rect x="310" y="90" width="36" height="80" class="d-amber"/><text x="328" y="85" font-size="11" text-anchor="middle" class="t-amber">8</text>
<rect x="350" y="90" width="36" height="80" class="d-green"/><text x="368" y="85" font-size="11" text-anchor="middle" class="t-green">8</text>
<text x="138" y="188" font-size="11" text-anchor="middle" fill="currentColor">3 frames</text><text x="328" y="188" font-size="11" text-anchor="middle" fill="currentColor">4 frames</text>
<rect x="400" y="30" width="10" height="10" class="d-blue"/><text x="414" y="39" font-size="10" class="t-blue">FIFO</text>
<rect x="400" y="46" width="10" height="10" class="d-amber"/><text x="414" y="55" font-size="10" class="t-amber">LRU</text>
<rect x="400" y="62" width="10" height="10" class="d-green"/><text x="414" y="71" font-size="10" class="t-green">OPT</text>
</svg>

<div class="wex"><p class="lab">Worked example 5: LRU is not always better than FIFO</p>
<p class="q">Reference string 1, 2, 3, 2, 4, 1, 3, 2, 4, 1 with 3 frames. Count faults for FIFO, LRU and OPT.</p>
<p class="sol">Solution</p>
<ol><li>FIFO: 1, 2, 3 fault; 2 hit; 4 fault (evict 1): {2, 3, 4}; 1 fault (evict 2): {3, 4, 1}; 3 hit; 2 fault (evict 3): {4, 1, 2}; 4 hit; 1 hit. <b>6 faults</b>.</li>
<li>LRU: 1, 2, 3 fault; 2 hit (order 1, 3, 2); 4 evicts 1; 1 evicts 3; 3 evicts 2; 2 evicts 4; 4 evicts 1; 1 evicts 3. Every reference after the hit is a fault: <b>9 faults</b>.</li>
<li>OPT: 1, 2, 3 fault; 2 hit; 4: next uses 1 (ref 6), 3 (ref 7), 2 (ref 8), so evict 2: {1, 4, 3}; 1 hit; 3 hit; 2: 1 used at ref 10, 4 at ref 9, 3 never, evict 3: {1, 4, 2}; 4 hit; 1 hit. <b>5 faults</b>.</li></ol>
<p class="ans">Answer: FIFO 6, LRU 9, OPT 5. LRU is usually good because of locality, but a cyclic pattern longer than the number of frames defeats it. OPT is always the minimum.</p></div>

<div class="reveal"><button type="button" class="btn">Try it first: short string</button><div hidden>
<p>String 4, 7, 6, 1, 7, 6, 1, 2, 7, 2 with 3 frames. FIFO and LRU faults?</p>
<p>FIFO: 4, 7, 6, 1 (evict 4) fault; 7, 6, 1 hit; 2 fault (evict 7); 7 fault (evict 6); 2 hit: <b>6</b>. LRU: same first 4 faults; 7, 6, 1 hit; 2 evicts 7 (least recent); 7 evicts 6; 2 hit: <b>6</b>. OPT gives 5 (when 2 arrives it evicts 1, which is never used again, so 7 later hits).</p></div></div>
<h2>Belady's anomaly</h2>
<p>With FIFO, <b>adding frames can increase faults</b>. LRU and OPT never show this (they are <b>stack algorithms</b>: the pages held with $n$ frames are always a subset of those held with $n+1$).</p>
<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">Show Belady's anomaly for FIFO with the string 1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5 using 3 and 4 frames.</p>
<p class="sol">Solution</p>
<p>3 frames:</p>
<div class="tw"><table class="mini"><tr><th class="l">Ref</th><th>1</th><th>2</th><th>3</th><th>4</th><th>1</th><th>2</th><th>5</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th></tr>
<tr><td class="l">Frame 1</td><td>1</td><td>1</td><td>1</td><td>4</td><td>4</td><td>4</td><td>5</td><td>5</td><td>5</td><td>5</td><td>5</td><td>5</td></tr>
<tr><td class="l">Frame 2</td><td></td><td>2</td><td>2</td><td>2</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>3</td><td>3</td><td>3</td></tr>
<tr><td class="l">Frame 3</td><td></td><td></td><td>3</td><td>3</td><td>3</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>4</td><td>4</td></tr>
<tr><td class="l">Fault?</td><td>F</td><td>F</td><td>F</td><td>F</td><td>F</td><td>F</td><td>F</td><td></td><td></td><td>F</td><td>F</td><td></td></tr></table></div>
<p>4 frames:</p>
<div class="tw"><table class="mini"><tr><th class="l">Ref</th><th>1</th><th>2</th><th>3</th><th>4</th><th>1</th><th>2</th><th>5</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th></tr>
<tr><td class="l">Frame 1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>5</td><td>5</td><td>5</td><td>5</td><td>4</td><td>4</td></tr>
<tr><td class="l">Frame 2</td><td></td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>1</td><td>1</td><td>1</td><td>1</td><td>5</td></tr>
<tr><td class="l">Frame 3</td><td></td><td></td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>2</td><td>2</td><td>2</td><td>2</td></tr>
<tr><td class="l">Frame 4</td><td></td><td></td><td></td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td>3</td><td>3</td><td>3</td></tr>
<tr><td class="l">Fault?</td><td>F</td><td>F</td><td>F</td><td>F</td><td></td><td></td><td>F</td><td>F</td><td>F</td><td>F</td><td>F</td><td>F</td></tr></table></div>
<ol><li>3 frames: 9 faults. 4 frames: 10 faults.</li></ol>
<p class="ans">Answer: more frames gave more faults (9 to 10): Belady's anomaly.</p></div>

<svg viewBox="0 0 460 200" class="fig" role="img" aria-label="Page faults versus number of frames for the string 1 2 3 4 1 2 5 1 2 3 4 5. FIFO: 12, 12, 9, 10, 5 for 1 to 5 frames, rising from 3 to 4 frames. LRU: 12, 12, 10, 8, 5, never rising.">
<line x1="60" y1="170" x2="440" y2="170" stroke="currentColor"/><line x1="60" y1="20" x2="60" y2="170" stroke="currentColor"/>
<text x="54" y="174" font-size="10" text-anchor="end" class="t-mute">0</text><text x="54" y="114" font-size="10" text-anchor="end" class="t-mute">5</text><text x="54" y="54" font-size="10" text-anchor="end" class="t-mute">10</text>
<line x1="60" y1="110" x2="440" y2="110" class="s-gray" stroke-dasharray="3 3"/><line x1="60" y1="50" x2="440" y2="50" class="s-gray" stroke-dasharray="3 3"/>
<text x="100" y="186" font-size="10" text-anchor="middle" fill="currentColor">1</text><text x="180" y="186" font-size="10" text-anchor="middle" fill="currentColor">2</text><text x="260" y="186" font-size="10" text-anchor="middle" fill="currentColor">3</text><text x="340" y="186" font-size="10" text-anchor="middle" fill="currentColor">4</text><text x="420" y="186" font-size="10" text-anchor="middle" fill="currentColor">5</text>
<text x="250" y="199" font-size="10" text-anchor="middle" class="t-mute">number of frames</text>
<polyline points="100,26 180,26 260,62 340,50 420,110" fill="none" class="s-blue" stroke-width="2.5"/>
<polyline points="100,30 180,30 260,50 340,74 420,114" fill="none" class="s-amber" stroke-width="2.5" stroke-dasharray="6 3"/>
<circle cx="260" cy="62" r="5" class="d-blue"/><circle cx="340" cy="50" r="6" class="d-red"/>
<text x="350" y="42" font-size="11" class="t-red">FIFO: 9 to 10 (anomaly)</text>
<text x="110" y="20" font-size="11" class="t-blue">FIFO</text><text x="200" y="44" font-size="11" class="t-amber">LRU</text>
</svg>
<div class="tool"><p class="tt">Page replacement simulator <span>numbers separated by spaces or commas, up to 40 references</span></p>
<div class="row"><label>Reference string <input data-x="rs" type="text" value="7 0 1 2 0 3 0 4 2 3 0 3 2 1 2 0 1 7 0 1" size="40"></label></div>
<div class="row"><label>Frames <input data-x="f" type="number" value="3" min="1" max="10"></label>
<select data-x="alg"><option value="FIFO">FIFO</option><option value="LRU">LRU</option><option value="OPT">Optimal</option></select>
<button class="btn" data-x="go" type="button">Simulate</button></div>
<div class="out" data-x="out"></div></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>In FIFO, letting a hit reset the page's age. Only loading time matters.</li>
<li>In LRU, looking forward instead of backward.</li>
<li>In OPT, choosing the page used soonest. Choose the one used <b>latest</b> or never.</li>
<li>Forgetting to count the initial faults that fill empty frames.</li>
</ul></div>
<div class="box def"><p class="t">Implementing LRU (from your slides and Hamacher)</p>
<p>Your slides note that <b>LRU may require substantial hardware assistance</b>: the problem is to keep an order of the frames by <b>time of last use</b>. Two classic methods: (1) a <b>counter / time-stamp</b> per frame, copied from a clock on every reference, the smallest is the victim; (2) a <b>stack</b> of page numbers, a referenced page moves to the top, the bottom is the victim. Real systems approximate LRU with a <b>reference (use) bit</b> set by hardware and cleared periodically by the OS.</p></div>
<div class="box tip"><p class="t">Exam tip</p><p>Draw one table per algorithm with a Fault row, then write the count and the hit ratio in a final line ("FIFO 15/20 faults, hit ratio 0.25"). If two pages tie in OPT (both never used again), say "either may be replaced; the count is the same".</p></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">FIFO victim</div><div class="bk">The page loaded earliest; a queue.</div></div>
<div class="flip"><div class="fr">LRU victim</div><div class="bk">The page whose last use is furthest in the past.</div></div>
<div class="flip"><div class="fr">OPT victim</div><div class="bk">The page whose next use is furthest in the future (or never).</div></div>
<div class="flip"><div class="fr">Slide string, 3 frames</div><div class="bk">FIFO 15, LRU 12, OPT 9.</div></div>
<div class="flip"><div class="fr">Belady's anomaly</div><div class="bk">FIFO with more frames can give more faults: 1 2 3 4 1 2 5 1 2 3 4 5 gives 9 (3 frames) vs 10 (4 frames).</div></div>
<div class="flip"><div class="fr">Stack algorithms</div><div class="bk">LRU and OPT: no Belady's anomaly.</div></div>
<div class="flip"><div class="fr">Why OPT is not used</div><div class="bk">Needs future references; used as a benchmark (lowest fault rate).</div></div>
<div class="flip"><div class="fr">Hit ratio</div><div class="bk">(references $-$ faults) / references.</div></div>
</div>
`,
  quiz: [
    {q: 'For the slide string 7 0 1 2 0 3 0 4 2 3 0 3 2 1 2 0 1 7 0 1 with 3 frames, the fault counts for FIFO, LRU and OPT are', o: ['15, 12, 9', '12, 15, 9', '15, 9, 12', '9, 12, 15'], a: 0, w: 'FIFO 15, LRU 12, OPT 9. OPT is always the smallest, so options with OPT not lowest are wrong; option 2 swaps FIFO and LRU.'},
    {q: 'Which algorithm can suffer from Belady\'s anomaly?', o: ['LRU', 'Optimal', 'FIFO', 'None'], a: 2, w: 'FIFO is not a stack algorithm. LRU and OPT are stack algorithms, so adding frames never adds faults.'},
    {q: 'Optimal replacement evicts the page', o: ['Loaded earliest', 'Used least recently', 'Whose next use is furthest in the future', 'Used most often'], a: 2, w: 'Belady\'s MIN looks ahead. Loaded earliest is FIFO; least recently used is LRU; most often used is not a standard rule.'},
    {q: 'String 1 2 3 1 4 with 3 frames, FIFO: faults =', o: ['3', '4', '5', '2'], a: 1, w: '1, 2, 3 fault; 1 hits; 4 faults (evicts 1). Total 4. 5 would count the hit as a fault; 3 forgets the last fault.'},
    {q: 'String 1 2 3 1 4 with 3 frames, LRU: which page is evicted when 4 arrives?', o: ['1', '2', '3', '4'], a: 1, w: 'Last uses: 1 at ref 4, 2 at ref 2, 3 at ref 3; 2 is least recent. FIFO would evict 1.'},
    {q: 'Why is optimal replacement not used in practice?', o: ['It is too slow', 'It needs future knowledge of references', 'It causes Belady\'s anomaly', 'It needs a dirty bit'], a: 1, w: 'The OS cannot know future references; OPT is a benchmark. It does not cause Belady\'s anomaly, and the dirty bit is unrelated.'},
    {q: 'In FIFO, a hit on a page', o: ['Moves it to the back of the queue', 'Does not change the queue', 'Removes it', 'Resets all pages'], a: 1, w: 'FIFO only cares about load time. Moving a page on a hit is LRU behaviour.'},
    {q: 'The slide string with 4 frames gives FIFO, LRU, OPT faults of', o: ['10, 8, 8', '15, 12, 9', '9, 8, 8', '10, 9, 8'], a: 0, w: 'Simulation gives 10, 8, 8. 15, 12, 9 is the 3-frame result.'},
    {q: 'String 1 2 3 4 1 2 5 1 2 3 4 5, FIFO, 3 and 4 frames: faults are', o: ['9 and 10', '10 and 9', '9 and 8', '10 and 10'], a: 0, w: 'The classic Belady example: 9 faults with 3 frames, 10 with 4.'},
    {q: 'String 1 2 3 2 4 1 3 2 4 1 with 3 frames. Which algorithm gives the most faults?', o: ['FIFO', 'LRU', 'OPT', 'All equal'], a: 1, w: 'FIFO 6, LRU 9, OPT 5. The cyclic pattern of 4 pages defeats LRU.'},
    {q: '20 references cause 12 page faults. The hit ratio is', o: ['0.6', '0.4', '0.12', '1.67'], a: 1, w: '(20 - 12)/20 = 0.4. 0.6 is the fault rate.'},
    {q: 'According to your slides, the difficulty in implementing LRU is', o: ['Knowing the future', 'Keeping an order of frames by time of last use', 'Finding free frames', 'Writing dirty pages'], a: 1, w: 'LRU needs hardware help to order frames by last use. Knowing the future is OPT\'s problem.'},
    {q: 'With 3 frames holding 2, 5, 4 and future string 3 2 5 2, OPT replaces which page when 3 arrives?', o: ['2', '5', '4', 'Any'], a: 2, w: '4 is never used again; 2 and 5 are needed soon.'},
    {q: 'Which statement is true for every reference string?', o: ['LRU faults <= FIFO faults', 'OPT faults <= LRU faults', 'FIFO faults decrease as frames increase', 'LRU faults = OPT faults'], a: 1, w: 'OPT is the minimum possible. LRU can be worse than FIFO (example above); FIFO can increase (Belady); LRU equals OPT only sometimes.'}
  ],
  exam: [
    {q: 'For the reference string 7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 1, 2, 0, 1, 7, 0, 1 with 3 frames, find the number of page faults using FIFO, LRU and optimal replacement. Show the frame contents.', m: 10, ans: String.raw`<p>FIFO:</p><div class="tw"><table class="mini"><tr><th class="l">Ref</th><th>7</th><th>0</th><th>1</th><th>2</th><th>0</th><th>3</th><th>0</th><th>4</th><th>2</th><th>3</th><th>0</th><th>3</th><th>2</th><th>1</th><th>2</th><th>0</th><th>1</th><th>7</th><th>0</th><th>1</th></tr>
<tr><td class="l">Frame 1</td><td>7</td><td>7</td><td>7</td><td>2</td><td>2</td><td>2</td><td>2</td><td>4</td><td>4</td><td>4</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>7</td><td>7</td><td>7</td></tr>
<tr><td class="l">Frame 2</td><td></td><td>0</td><td>0</td><td>0</td><td>0</td><td>3</td><td>3</td><td>3</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td></tr>
<tr><td class="l">Frame 3</td><td></td><td></td><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td><td>0</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>1</td></tr>
<tr><td class="l">Fault?</td><td>F</td><td>F</td><td>F</td><td>F</td><td></td><td>F</td><td>F</td><td>F</td><td>F</td><td>F</td><td>F</td><td></td><td></td><td>F</td><td>F</td><td></td><td></td><td>F</td><td>F</td><td>F</td></tr></table></div><p>LRU:</p><div class="tw"><table class="mini"><tr><th class="l">Ref</th><th>7</th><th>0</th><th>1</th><th>2</th><th>0</th><th>3</th><th>0</th><th>4</th><th>2</th><th>3</th><th>0</th><th>3</th><th>2</th><th>1</th><th>2</th><th>0</th><th>1</th><th>7</th><th>0</th><th>1</th></tr>
<tr><td class="l">Frame 1</td><td>7</td><td>7</td><td>7</td><td>2</td><td>2</td><td>2</td><td>2</td><td>4</td><td>4</td><td>4</td><td>0</td><td>0</td><td>0</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td></tr>
<tr><td class="l">Frame 2</td><td></td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr>
<tr><td class="l">Frame 3</td><td></td><td></td><td>1</td><td>1</td><td>1</td><td>3</td><td>3</td><td>3</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>7</td><td>7</td><td>7</td></tr>
<tr><td class="l">Fault?</td><td>F</td><td>F</td><td>F</td><td>F</td><td></td><td>F</td><td></td><td>F</td><td>F</td><td>F</td><td>F</td><td></td><td></td><td>F</td><td></td><td>F</td><td></td><td>F</td><td></td><td></td></tr></table></div><p>Optimal:</p><div class="tw"><table class="mini"><tr><th class="l">Ref</th><th>7</th><th>0</th><th>1</th><th>2</th><th>0</th><th>3</th><th>0</th><th>4</th><th>2</th><th>3</th><th>0</th><th>3</th><th>2</th><th>1</th><th>2</th><th>0</th><th>1</th><th>7</th><th>0</th><th>1</th></tr>
<tr><td class="l">Frame 1</td><td>7</td><td>7</td><td>7</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>7</td><td>7</td><td>7</td></tr>
<tr><td class="l">Frame 2</td><td></td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>4</td><td>4</td><td>4</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr>
<tr><td class="l">Frame 3</td><td></td><td></td><td>1</td><td>1</td><td>1</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td></tr>
<tr><td class="l">Fault?</td><td>F</td><td>F</td><td>F</td><td>F</td><td></td><td>F</td><td></td><td>F</td><td></td><td></td><td>F</td><td></td><td></td><td>F</td><td></td><td></td><td></td><td>F</td><td></td><td></td></tr></table></div><p>Faults: FIFO 15, LRU 12, OPT 9 (out of 20 references). With 4 frames the counts become 10, 8 and 8.</p>`},
    {q: 'Explain Belady\'s anomaly with an example. Why do LRU and optimal not suffer from it?', m: 6, ans: String.raw`<p>Definition: for FIFO, increasing frames can increase page faults. Example: 1,2,3,4,1,2,5,1,2,3,4,5 gives 9 faults with 3 frames and 10 with 4 (show both tables).</p>
<p>LRU and OPT are stack algorithms: the set of pages in memory with $n$ frames is always a subset of the set with $n+1$ frames (the $n$ most recently used, or the $n$ needed soonest), so more frames can never cause an extra fault.</p>`},
    {q: 'For the string 1, 2, 3, 4, 2, 1, 5, 6, 2, 1, 2, 3, 7, 6, 3, 2, 1, 2, 3, 6, find the faults with 4 frames for FIFO, LRU and optimal.', m: 8, ans: String.raw`<p>Notation: F = fault (page evicted in brackets), h = hit.</p>
<p><b>FIFO</b>: 1F 2F 3F 4F 2h 1h 5F(-1) 6F(-2) 2F(-3) 1F(-4) 2h 3F(-5) 7F(-6) 6F(-2) 3h 2F(-1) 1F(-3) 2h 3F(-7) 6h: <b>14 faults</b>.</p>
<p><b>LRU</b>: 1F 2F 3F 4F 2h 1h 5F(-3) 6F(-4) 2h 1h 2h 3F(-5) 7F(-6) 6F(-1) 3h 2h 1F(-7) 2h 3h 6h: <b>10 faults</b>.</p>
<p><b>OPT</b>: 1F 2F 3F 4F 2h 1h 5F(-4) 6F(-5) 2h 1h 2h 3h 7F(-1) 6h 3h 2h 1F(-7) 2h 3h 6h: <b>8 faults</b>.</p>
<p>In the exam, draw the full frame table for each. With 3 frames the counts are 16, 15 and 11.</p>`},
    {q: 'For the reference string 1, 2, 3, 2, 4, 1, 3, 2, 4, 1 with 3 frames, find the page faults using FIFO, LRU and optimal. Comment on the result.', m: 10, ans: String.raw`<p><b>FIFO (3 marks)</b>: 1F [1]; 2F [1,2]; 3F [1,2,3]; 2 hit; 4F evict 1 [2,3,4]; 1F evict 2 [3,4,1]; 3 hit; 2F evict 3 [4,1,2]; 4 hit; 1 hit. 6 faults.</p>
<p><b>LRU (3 marks)</b>: 1, 2, 3 F; 2 hit (order 1,3,2); 4F evict 1; 1F evict 3; 3F evict 2; 2F evict 4; 4F evict 1; 1F evict 3. 9 faults.</p>
<p><b>OPT (3 marks)</b>: 1, 2, 3 F; 2 hit; 4F evict 2 (next used furthest, at ref 8): [1,4,3]; 1 hit; 3 hit; 2F evict 3 (never used again): [1,4,2]; 4 hit; 1 hit. 5 faults.</p>
<p><b>Comment (1 mark)</b>: OPT is the lower bound. Here LRU is worse than FIFO because the program cycles through 4 pages with only 3 frames, so the least recently used page is always the next one needed.</p>`},
    {q: 'Explain FIFO, LRU and optimal page replacement algorithms with their advantages and disadvantages, as given in your slides.', m: 6, ans: String.raw`<p><b>FIFO</b>: replaces the page that has been in memory longest; implemented with a queue (page number inserted when loaded). Easy to implement; may cause frequent faults and Belady's anomaly.</p>
<p><b>OPT</b>: replaces the page not used for the longest period in the future; lowest fault rate of all algorithms; impossible to implement because it needs future knowledge; used as a benchmark.</p>
<p><b>LRU</b>: replaces the page not used for the longest time in the past; uses the recent past as an approximation of the near future; good performance; needs substantial hardware assistance (counters or a stack) to order frames by last use. 2 marks each.</p>`},
    {q: 'A process references pages 4, 7, 6, 1, 7, 6, 1, 2, 7, 2. Find the faults and hit ratio with 3 frames for FIFO, LRU and optimal.', m: 6, ans: String.raw`<p>FIFO: 4F, 7F, 6F, 1F (evict 4), 7 H, 6 H, 1 H, 2F (evict 7), 7F (evict 6), 2 H. 6 faults, hit ratio 0.4.</p>
<p>LRU: 4F, 7F, 6F, 1F (evict 4), 7 H, 6 H, 1 H, 2F (evict 7, least recent), 7F (evict 6), 2 H. 6 faults, hit ratio 0.4.</p>
<p>OPT: 4F, 7F, 6F, 1F (evict 4, never used again), 7 H, 6 H, 1 H, 2F (evict 1 or 6, both never used again; evict 1), 7 H, 2 H. 5 faults, hit ratio 0.5.</p>`},
    {q: 'Define page fault, hit ratio, Belady\'s anomaly and stack algorithm.', m: 4, ans: String.raw`<p><b>Page fault</b>: reference to a page not in main memory (presence bit 0), requiring it to be loaded from disk. <b>Hit ratio</b>: fraction of references that find the page in memory = (references $-$ faults)/references. <b>Belady's anomaly</b>: with FIFO, increasing the number of frames can increase faults. <b>Stack algorithm</b>: one where the pages in memory with $n$ frames are always a subset of those with $n+1$ frames (LRU, OPT); such algorithms never show the anomaly. 1 mark each.</p>`}
  ],
  init: function (root) {
    var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
    function sim(refs, F, alg) {
      var slots = [], loaded = {}, last = {}, cols = [], faults = 0, i, t, j;
      for (i = 0; i < F; i++) slots.push(null);
      for (t = 0; t < refs.length; t++) {
        var r = refs[t], hit = slots.indexOf(r) >= 0;
        if (!hit) {
          faults++;
          var v = slots.indexOf(null);
          if (v < 0) {
            v = 0;
            for (j = 1; j < F; j++) {
              if (alg === 'FIFO' && loaded[slots[j]] < loaded[slots[v]]) v = j;
              if (alg === 'LRU' && last[slots[j]] < last[slots[v]]) v = j;
            }
            if (alg === 'OPT') {
              var best = -1;
              for (j = 0; j < F; j++) {
                var nx = refs.indexOf(slots[j], t + 1);
                if (nx < 0) nx = Infinity;
                if (nx > best) { best = nx; v = j; }
              }
            }
          }
          slots[v] = r; loaded[r] = t;
        }
        last[r] = t;
        cols.push({r: r, s: slots.slice(), hit: hit});
      }
      return {faults: faults, cols: cols};
    }
    function run() {
      var out = q('out');
      var refs = (q('rs').value.match(/\d+/g) || []).map(function (x) { return parseInt(x, 10); });
      var F = parseInt(q('f').value, 10), alg = q('alg').value;
      if (refs.length < 1 || refs.length > 40) { out.textContent = 'Enter 1 to 40 page numbers.'; return; }
      if (!(F >= 1 && F <= 10)) { out.textContent = 'Frames must be 1 to 10.'; return; }
      var res = sim(refs, F, alg), h = '<div class="tw"><table class="mini"><tr><th class="l">Ref</th>', k;
      res.cols.forEach(function (c) { h += '<th>' + c.r + '</th>'; });
      h += '</tr>';
      for (k = 0; k < F; k++) {
        h += '<tr><td class="l">Frame ' + (k + 1) + '</td>';
        res.cols.forEach(function (c) { h += '<td>' + (c.s[k] === null ? '' : c.s[k]) + '</td>'; });
        h += '</tr>';
      }
      h += '<tr><td class="l">Fault?</td>';
      res.cols.forEach(function (c) { h += '<td>' + (c.hit ? '' : 'F') + '</td>'; });
      h += '</tr></table></div>';
      var all = ['FIFO', 'LRU', 'OPT'].map(function (a) { return a + ' ' + sim(refs, F, a).faults; }).join(', ');
      h += '<p>' + alg + ': ' + res.faults + ' faults, ' + (refs.length - res.faults) + ' hits, hit ratio ' + ((refs.length - res.faults) / refs.length).toFixed(3) + '. All three with ' + F + ' frames: ' + all + '.</p>';
      out.innerHTML = h;
    }
    q('go').addEventListener('click', run);
    run();
  }
});

COURSE.lessons.push({
  id: 'm5-6',
  mod: 5,
  title: 'Pipelining: basic concepts and performance',
  min: 50,
  hy: true,
  html: String.raw`
<p class="lead">Pipelining overlaps the execution of successive instructions, like an assembly line. It does not make one instruction faster, but it makes many instructions finish sooner. Speedup and timing numericals are very common.</p>

<h2>The idea</h2>
<p>Hamacher's 4-stage pipeline: <b>F</b> (fetch the instruction), <b>D</b> (decode and fetch source operands), <b>E</b> (execute), <b>W</b> (write the result). <b>Interstage buffers</b> (latches) between stages hold the information passed along, so each stage can work on a different instruction in the same clock cycle. (Many textbooks use 5 stages: IF, ID, EX, MEM, WB; the ideas are the same.)</p>
<svg viewBox="0 0 460 210" class="fig" role="img" aria-label="From your slides. (a) Sequential execution: F1 E1 F2 E2 F3 E3 one after another, 6 cycles. (b) Hardware: instruction fetch unit, interstage buffer B1, execution unit. (c) Pipelined: F2 overlaps E1, F3 overlaps E2; 3 instructions finish in 4 cycles.">
<text x="10" y="16" font-size="11" class="t-mute">(a) sequential</text>
<g font-size="11" text-anchor="middle">
<rect x="10" y="22" width="40" height="22" class="s-blue f-blue"/><text x="30" y="37" class="t-blue">F1</text>
<rect x="50" y="22" width="40" height="22" class="s-green f-green"/><text x="70" y="37" class="t-green">E1</text>
<rect x="90" y="22" width="40" height="22" class="s-blue f-blue"/><text x="110" y="37" class="t-blue">F2</text>
<rect x="130" y="22" width="40" height="22" class="s-green f-green"/><text x="150" y="37" class="t-green">E2</text>
<rect x="170" y="22" width="40" height="22" class="s-blue f-blue"/><text x="190" y="37" class="t-blue">F3</text>
<rect x="210" y="22" width="40" height="22" class="s-green f-green"/><text x="230" y="37" class="t-green">E3</text>
</g>
<text x="270" y="37" font-size="11" class="t-red">6 cycles</text>
<text x="10" y="70" font-size="11" class="t-mute">(b) hardware</text>
<rect x="10" y="78" width="110" height="34" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="65" y="99" font-size="11" text-anchor="middle" class="t-blue">Fetch unit</text>
<rect x="150" y="78" width="70" height="34" rx="4" class="s-amber f-amber" stroke-width="2"/><text x="185" y="99" font-size="11" text-anchor="middle" class="t-amber">B1</text>
<rect x="250" y="78" width="120" height="34" rx="6" class="s-green f-green" stroke-width="2"/><text x="310" y="99" font-size="11" text-anchor="middle" class="t-green">Execution unit</text>
<line x1="120" y1="95" x2="150" y2="95" stroke="currentColor" stroke-width="1.5"/><line x1="220" y1="95" x2="250" y2="95" stroke="currentColor" stroke-width="1.5"/>
<text x="185" y="126" font-size="10" text-anchor="middle" class="t-mute">interstage buffer</text>
<text x="10" y="150" font-size="11" class="t-mute">(c) pipelined</text>
<g font-size="11" text-anchor="middle">
<text x="30" y="166" class="t-mute">1</text><text x="70" y="166" class="t-mute">2</text><text x="110" y="166" class="t-mute">3</text><text x="150" y="166" class="t-mute">4</text>
<rect x="10" y="170" width="40" height="18" class="s-blue f-blue"/><text x="30" y="183" class="t-blue">F1</text>
<rect x="50" y="170" width="40" height="18" class="s-green f-green"/><text x="70" y="183" class="t-green">E1</text>
<rect x="50" y="188" width="40" height="18" class="s-blue f-blue"/><text x="70" y="201" class="t-blue">F2</text>
<rect x="90" y="188" width="40" height="18" class="s-green f-green"/><text x="110" y="201" class="t-green">E2</text>
<rect x="90" y="170" width="40" height="18" class="s-blue f-blue" stroke-dasharray="3 2"/><text x="110" y="183" class="t-blue">F3</text>
<rect x="130" y="170" width="40" height="18" class="s-green f-green" stroke-dasharray="3 2"/><text x="150" y="183" class="t-green">E3</text>
</g>
<text x="200" y="190" font-size="11" class="t-green">4 cycles: fetch of the next instruction overlaps execution</text>
</svg>
<div class="tw"><table class="mini"><tr><th class="l">Cycle</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th></tr>
<tr><td class="l">I1</td><td>F</td><td>D</td><td>E</td><td>W</td><td></td><td></td><td></td></tr>
<tr><td class="l">I2</td><td></td><td>F</td><td>D</td><td>E</td><td>W</td><td></td><td></td></tr>
<tr><td class="l">I3</td><td></td><td></td><td>F</td><td>D</td><td>E</td><td>W</td><td></td></tr>
<tr><td class="l">I4</td><td></td><td></td><td></td><td>F</td><td>D</td><td>E</td><td>W</td></tr></table></div>
<p>After the pipeline fills (3 cycles here), one instruction completes every cycle. Four instructions take 7 cycles instead of 16.</p>
<svg viewBox="0 0 460 200" class="fig" role="img" aria-label="Space-time chart of a 4-stage pipeline: instructions I1 to I4 on rows, clock cycles 1 to 7 on columns; each instruction moves diagonally through F (blue), D (purple), E (green), W (amber). The fill phase is cycles 1 to 3; from cycle 4 one instruction completes per cycle.">
<g font-size="11" text-anchor="middle">
<text x="60" y="18" class="t-mute">cycle</text>
<text x="110" y="18" fill="currentColor">1</text><text x="160" y="18" fill="currentColor">2</text><text x="210" y="18" fill="currentColor">3</text><text x="260" y="18" fill="currentColor">4</text><text x="310" y="18" fill="currentColor">5</text><text x="360" y="18" fill="currentColor">6</text><text x="410" y="18" fill="currentColor">7</text>
<text x="60" y="47" fill="currentColor">I1</text><text x="60" y="81" fill="currentColor">I2</text><text x="60" y="115" fill="currentColor">I3</text><text x="60" y="149" fill="currentColor">I4</text>
<rect x="88" y="28" width="44" height="28" rx="4" class="s-blue f-blue"/><text x="110" y="47" class="t-blue">F</text>
<rect x="138" y="28" width="44" height="28" rx="4" class="s-purple f-purple"/><text x="160" y="47" class="t-purple">D</text>
<rect x="188" y="28" width="44" height="28" rx="4" class="s-green f-green"/><text x="210" y="47" class="t-green">E</text>
<rect x="238" y="28" width="44" height="28" rx="4" class="s-amber f-amber"/><text x="260" y="47" class="t-amber">W</text>
<rect x="138" y="62" width="44" height="28" rx="4" class="s-blue f-blue"/><text x="160" y="81" class="t-blue">F</text>
<rect x="188" y="62" width="44" height="28" rx="4" class="s-purple f-purple"/><text x="210" y="81" class="t-purple">D</text>
<rect x="238" y="62" width="44" height="28" rx="4" class="s-green f-green"/><text x="260" y="81" class="t-green">E</text>
<rect x="288" y="62" width="44" height="28" rx="4" class="s-amber f-amber"/><text x="310" y="81" class="t-amber">W</text>
<rect x="188" y="96" width="44" height="28" rx="4" class="s-blue f-blue"/><text x="210" y="115" class="t-blue">F</text>
<rect x="238" y="96" width="44" height="28" rx="4" class="s-purple f-purple"/><text x="260" y="115" class="t-purple">D</text>
<rect x="288" y="96" width="44" height="28" rx="4" class="s-green f-green"/><text x="310" y="115" class="t-green">E</text>
<rect x="338" y="96" width="44" height="28" rx="4" class="s-amber f-amber"/><text x="360" y="115" class="t-amber">W</text>
<rect x="238" y="130" width="44" height="28" rx="4" class="s-blue f-blue"/><text x="260" y="149" class="t-blue">F</text>
<rect x="288" y="130" width="44" height="28" rx="4" class="s-purple f-purple"/><text x="310" y="149" class="t-purple">D</text>
<rect x="338" y="130" width="44" height="28" rx="4" class="s-green f-green"/><text x="360" y="149" class="t-green">E</text>
<rect x="388" y="130" width="44" height="28" rx="4" class="s-amber f-amber"/><text x="410" y="149" class="t-amber">W</text>
</g>
<line x1="85" y1="172" x2="235" y2="172" class="s-red" stroke-width="2"/><text x="160" y="190" font-size="11" text-anchor="middle" class="t-red">fill: k - 1 = 3 cycles</text>
<line x1="238" y1="172" x2="432" y2="172" class="s-green" stroke-width="2"/><text x="335" y="190" font-size="11" text-anchor="middle" class="t-green">one completion per cycle</text>
</svg>
<svg viewBox="0 0 460 120" class="fig" role="img" aria-label="Hardware organisation of the 4-stage pipeline: four units F (fetch), D (decode and read operands), E (execute), W (write) separated by interstage buffers B1, B2, B3.">
<g font-size="11" text-anchor="middle">
<rect x="10" y="30" width="70" height="44" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="45" y="50" class="t-blue">F</text><text x="45" y="65" class="t-blue">fetch</text>
<rect x="88" y="30" width="30" height="44" class="s-gray f-gray"/><text x="103" y="56" fill="currentColor">B1</text>
<rect x="126" y="30" width="80" height="44" rx="6" class="s-purple f-purple" stroke-width="2"/><text x="166" y="50" class="t-purple">D</text><text x="166" y="65" class="t-purple">decode, regs</text>
<rect x="214" y="30" width="30" height="44" class="s-gray f-gray"/><text x="229" y="56" fill="currentColor">B2</text>
<rect x="252" y="30" width="70" height="44" rx="6" class="s-green f-green" stroke-width="2"/><text x="287" y="50" class="t-green">E</text><text x="287" y="65" class="t-green">ALU</text>
<rect x="330" y="30" width="30" height="44" class="s-gray f-gray"/><text x="345" y="56" fill="currentColor">B3</text>
<rect x="368" y="30" width="80" height="44" rx="6" class="s-amber f-amber" stroke-width="2"/><text x="408" y="50" class="t-amber">W</text><text x="408" y="65" class="t-amber">write result</text>
<text x="230" y="100" class="t-mute">4 distinct hardware units; information passes through storage buffers</text>
</g>
</svg>

<div class="box def"><p class="t">Pipeline depths on your slides</p>
<ul><li>2-stage: Fetch, Execute. 3-stage: Fetch, Decode, Execute.</li>
<li>4-stage: Fetch, Decode, Execute, Write back (Hamacher). 5-stage: Fetch, Decode, Execute, Memory access, Write back.</li>
<li>6-stage: Fetch (IF), Decode (ID), Calculate operands / effective address (CO), Execute (EX), Memory access (MEM), Write (W).</li></ul>
<p>4- and 5-stage pipelines are the most widely used. In the 2-stage case the <b>interstage buffer B1</b> holds the fetched instruction while the execution unit executes it and the fetch unit fetches the next one.</p></div>

<div class="wex"><p class="lab">Worked example A (from your class slides)</p>
<p class="q">Instructions (destination last): I1 <code>Add #20, R0, R1</code>; I2 <code>Mul #3, R2, R3</code>; I3 <code>And #3A(hex), R2, R4</code>; I4 <code>Add R0, R2, R5</code>. Initially R0 = 2000 and R2 = 50. A 4-stage pipeline (F, D, E, W) fetches I1 in cycle 1; fetch takes one cycle. (a) Describe what each stage does in cycles 1 to 4. (b) Give the contents of the interstage buffers B1, B2 and B3 during cycles 2 to 5.</p>
<p class="sol">Solution</p>
<div class="tw"><table class="mini"><tr><th class="l">Cycle</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th></tr>
<tr><td class="l">I1</td><td>F</td><td>D</td><td>E</td><td>W</td><td></td><td></td><td></td></tr>
<tr><td class="l">I2</td><td></td><td>F</td><td>D</td><td>E</td><td>W</td><td></td><td></td></tr>
<tr><td class="l">I3</td><td></td><td></td><td>F</td><td>D</td><td>E</td><td>W</td><td></td></tr>
<tr><td class="l">I4</td><td></td><td></td><td></td><td>F</td><td>D</td><td>E</td><td>W</td></tr></table></div>
<ol><li>No instruction uses R1, R3 or R4 as a source, so there are no data hazards.</li>
<li>Cycle 1: F fetches I1.</li>
<li>Cycle 2: F fetches I2; D decodes I1 and reads R0 = 2000.</li>
<li>Cycle 3: F fetches I3; D decodes I2 and reads R2 = 50; E computes $20 + 2000 = 2020$.</li>
<li>Cycle 4: F fetches I4; D decodes I3 and reads R2 = 50; E computes $3\times50 = 150$; W writes 2020 into R1.</li>
<li>(b) B1 holds the instruction fetched in the previous cycle; B2 holds the decoded operation, its source operands and destination; B3 holds the result and its destination.</li></ol>
<div class="tw"><table><tr><th class="l">Cycle</th><th class="l">B1</th><th class="l">B2</th><th class="l">B3</th></tr>
<tr><td class="l">2</td><td class="l">Add #20, R0, R1</td><td class="l">-</td><td class="l">-</td></tr>
<tr><td class="l">3</td><td class="l">Mul #3, R2, R3</td><td class="l">Add: 20, 2000; dest R1</td><td class="l">-</td></tr>
<tr><td class="l">4</td><td class="l">And #3A, R2, R4</td><td class="l">Mul: 3, 50; dest R3</td><td class="l">2020; dest R1</td></tr>
<tr><td class="l">5</td><td class="l">Add R0, R2, R5</td><td class="l">And: 3A hex, 50; dest R4</td><td class="l">150; dest R3</td></tr></table></div>
<p class="ans">Answer: as in the tables. (In cycle 5, E computes 50 AND 3A hex = 0011 0010 AND 0011 1010 = 0011 0010 = 50, written to R4 in cycle 6; I4 gives R5 = 2050 in cycle 7.)</p></div>

<h3>Step through: interstage buffers for the slide problem</h3>
<div class="steps">
<div class="st">Cycle 1: F fetches I1 (Add #20, R0, R1). All buffers empty.</div>
<div class="st">Cycle 2: B1 = I1. F fetches I2; D decodes I1 and reads R0 = 2000.</div>
<div class="st">Cycle 3: B1 = I2 (Mul #3, R2, R3); B2 = Add, operands 20 and 2000, dest R1. E adds: 2020. D reads R2 = 50 for I2.</div>
<div class="st">Cycle 4: B1 = I3 (And #3A, R2, R4); B2 = Mul, 3 and 50, dest R3; B3 = 2020 for R1. W writes R1 = 2020; E computes 150.</div>
<div class="st">Cycle 5: B1 = I4 (Add R0, R2, R5); B2 = And, 3A hex and 50, dest R4; B3 = 150 for R3. W writes R3 = 150; E computes 50 AND 3A hex = 50.</div>
<div class="st">Cycles 6 and 7: R4 = 50 written in cycle 6; I4 computes 2000 + 50 = 2050 in cycle 6 and writes R5 in cycle 7.</div>
</div>
<h2>Performance formulas</h2>
<div class="box formula"><p class="t">k-stage pipeline, n instructions</p>
<p>Clock period: $\tau = \max(\text{stage delays}) + \text{latch delay}$</p>
$$T_{pipe} = (k + n - 1)\,\tau \qquad T_{non} = n \times t_{instr}$$
<p>$t_{instr}$ = time for one instruction without pipelining (sum of the stage delays, or $k\tau$ if stages are equal and latch delay is ignored).</p>
$$\text{Speedup} = \frac{T_{non}}{T_{pipe}} \;\xrightarrow{\;equal\ stages\;}\; \frac{nk}{k + n - 1} \to k \text{ as } n \to \infty$$
<p>Efficiency $= \dfrac{n}{k+n-1}$ (fraction of stage-slots doing useful work); throughput $= n / T_{pipe}$.</p>
<p>With stalls: $\text{CPI}_{pipe} = 1 + \text{stall cycles per instruction}$, and speedup $= \dfrac{\text{CPI}_{non}\times\tau_{non}}{\text{CPI}_{pipe}\times\tau}$.</p></div>
<p>Ideal speedup is never reached: unequal stages (the slowest sets the clock), latch overhead, the fill time, and hazards (next lesson) all reduce it.</p>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">A 5-stage pipeline has equal stages of 20 ns. How long do 100 instructions take, and what is the speedup over a non-pipelined machine that takes 100 ns per instruction?</p>
<p class="sol">Solution</p>
<ol><li>$T_{pipe} = (5 + 100 - 1)\times20 = 104\times20 = 2080$ ns.</li>
<li>$T_{non} = 100\times100 = 10{,}000$ ns.</li>
<li>Speedup $= 10000/2080 \approx 4.81$ (the formula $nk/(k+n-1) = 500/104$ gives the same).</li></ol>
<p class="ans">Answer: 2080 ns; speedup 4.81 (close to the ideal 5).</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">A 4-stage pipeline has stage delays 60, 50, 90 and 80 ns, and each interstage latch adds 10 ns. Find the clock period, the time for 1000 instructions, the speedup over a non-pipelined design (280 ns per instruction), and the maximum possible speedup.</p>
<p class="sol">Solution</p>
<ol><li>$\tau = 90 + 10 = 100$ ns.</li>
<li>$T_{pipe} = (4 + 1000 - 1)\times100 = 100{,}300$ ns.</li>
<li>$T_{non} = 1000\times(60+50+90+80) = 280{,}000$ ns.</li>
<li>Speedup $= 280000/100300 \approx 2.79$.</li>
<li>As $n\to\infty$: speedup $\to 280/100 = 2.8$.</li></ol>
<p class="ans">Answer: $\tau = 100$ ns; 100.3 microseconds; speedup 2.79; limit 2.8 (not 4, because the stages are unbalanced and latches add delay).</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">How does the speedup of an ideal 5-stage pipeline (equal stages, no latch delay) change for $n = 10$, $100$ and $10^6$ instructions?</p>
<p class="sol">Solution</p>
<ol><li>$n = 10$: $50/14 \approx 3.57$.</li>
<li>$n = 100$: $500/104 \approx 4.81$.</li>
<li>$n = 10^6$: $5\times10^6/(10^6+4) \approx 4.99998$.</li></ol>
<p class="ans">Answer: 3.57, 4.81, about 5. Fill time matters only for short runs.</p></div>

<div class="wex"><p class="lab">Worked example 4 (stalls)</p>
<p class="q">An ideal 5-stage pipeline with equal stages would have CPI = 1, but hazards add on average 0.4 stall cycles per instruction. The non-pipelined version takes 5 of the same cycles per instruction. Find the effective CPI and speedup.</p>
<p class="sol">Solution</p>
<ol><li>$\text{CPI}_{pipe} = 1 + 0.4 = 1.4$.</li>
<li>Speedup $= 5/1.4 \approx 3.57$ (same clock, so only CPI matters).</li></ol>
<p class="ans">Answer: CPI 1.4; speedup 3.57 instead of 5.</p></div>

<div class="wex"><p class="lab">Worked example 5 (how long is "long enough"?)</p>
<p class="q">For an ideal 5-stage pipeline, how many instructions are needed to reach at least 90% of the ideal speedup?</p>
<p class="sol">Solution</p>
<ol><li>Need $\dfrac{5n}{n+4} \ge 0.9\times5$, i.e. $\dfrac{n}{n+4} \ge 0.9$.</li>
<li>$n \ge 0.9n + 3.6$, so $0.1n \ge 3.6$, $n \ge 36$.</li></ol>
<p class="ans">Answer: 36 instructions (efficiency = 36/40 = 0.9).</p></div>

<div class="reveal"><button type="button" class="btn">Try it first: quick timing</button><div hidden>
<p>A 6-stage pipeline with a 4 ns clock runs 50 instructions. Total time and efficiency?</p>
<p>$(6 + 50 - 1)\times4 = 55\times4 = 220$ ns. Efficiency $= 50/55 \approx 0.909$.</p></div></div>
<div class="tool"><p class="tt">Pipeline timing calculator <span>stage delays in ns, separated by commas</span></p>
<div class="row"><label>Stage delays <input data-x="d" type="text" value="60, 50, 90, 80" size="20"></label>
<label>Latch delay <input data-x="l" type="number" value="10" min="0" step="any"></label>
<label>Instructions n <input data-x="n" type="number" value="1000" min="1"></label>
<button class="btn" data-x="go" type="button">Calculate</button></div>
<div class="out" data-x="out"></div></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Using the average stage delay as the clock period. The slowest stage (plus latch) sets it.</li>
<li>Writing $T_{pipe} = nk\tau$. That is the non-pipelined time; pipelined is $(k+n-1)\tau$.</li>
<li>Adding latch delays to the non-pipelined time when the question gives a separate non-pipelined figure. Read what is given.</li>
<li>Claiming pipelining reduces the latency of a single instruction. It usually increases it slightly; it improves throughput.</li>
</ul></div>
<div class="box tip"><p class="t">Exam tip</p><p>Every pipeline numerical follows the same lines: (1) $\tau$ = slowest stage + latch; (2) $T_{pipe} = (k+n-1)\tau$; (3) $T_{non}$ as given (or sum of stage delays x n); (4) speedup = ratio; (5) limit as $n\to\infty$. Write each line with units.</p></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Hamacher's 4 stages</div><div class="bk">F fetch, D decode + read operands, E execute, W write.</div></div>
<div class="flip"><div class="fr">Slide 6-stage pipeline</div><div class="bk">IF, ID, CO (calculate operands), EX, MEM, W.</div></div>
<div class="flip"><div class="fr">Interstage buffer</div><div class="bk">Latch between stages holding the information passed on (B1 holds the fetched instruction).</div></div>
<div class="flip"><div class="fr">$T_{pipe}$</div><div class="bk">$(k + n - 1)\tau$</div></div>
<div class="flip"><div class="fr">Clock period</div><div class="bk">slowest stage + latch delay</div></div>
<div class="flip"><div class="fr">Ideal speedup limit</div><div class="bk">$k$ (number of stages)</div></div>
<div class="flip"><div class="fr">Efficiency</div><div class="bk">$n/(k+n-1)$</div></div>
<div class="flip"><div class="fr">Pipelining improves...</div><div class="bk">Throughput, not the latency of one instruction.</div></div>
</div>
`,
  quiz: [
    {q: 'A 4-stage pipeline with 10 ns per stage runs 20 instructions in', o: ['200 ns', '230 ns', '800 ns', '240 ns'], a: 1, w: String.raw`$(4+20-1)\times10 = 230$ ns. 800 ns is the non-pipelined time ($nk\tau$); 200 forgets the fill time.`},
    {q: 'The clock period of a pipeline is set by', o: ['The average stage delay', 'The slowest stage plus latch delay', 'The fastest stage', 'The number of instructions'], a: 1, w: 'Every stage must finish within one cycle, so the slowest stage (plus the latch) decides. The average or fastest would leave the slow stage unfinished.'},
    {q: 'Ideal speedup of a k-stage pipeline as n grows large', o: ['1', 'k', 'n', 'k + n'], a: 1, w: String.raw`$nk/(k+n-1) \to k$. It cannot exceed the number of stages.`},
    {q: 'Pipelining improves', o: ['Latency of each instruction', 'Throughput', 'Memory size', 'Clock skew'], a: 1, w: 'More instructions finish per unit time. One instruction still passes through all stages (latency is the same or slightly worse).'},
    {q: 'Stage delays 30, 40, 50 ns, latch 5 ns. Clock period?', o: ['40 ns', '50 ns', '55 ns', '125 ns'], a: 2, w: '50 + 5 = 55 ns. 50 forgets the latch; 40 is the average; 125 is the sum (non-pipelined).'},
    {q: 'Efficiency of a 5-stage pipeline running 16 instructions', o: ['0.8', '0.5', '0.32', '0.2'], a: 0, w: String.raw`$n/(k+n-1) = 16/20 = 0.8$.`},
    {q: 'In the 2-stage pipeline on your slides, interstage buffer B1 holds', o: ['The result of execution', 'The fetched instruction', 'The program counter', 'The memory address'], a: 1, w: 'The fetch unit deposits the fetched instruction in B1 so the execution unit can execute it while the next one is fetched.'},
    {q: 'Which 6-stage pipeline stage calculates the effective address of operands?', o: ['IF', 'ID', 'CO', 'MEM'], a: 2, w: 'CO = calculate operands (effective address). IF fetches, ID decodes, MEM accesses memory operands.'},
    {q: 'In the slide problem (R0 = 2000, R2 = 50), what does B3 hold in cycle 5?', o: ['2020 for R1', '150 for R3', '50 for R4', 'Nothing'], a: 1, w: 'I2 (Mul #3,R2,R3) executed in cycle 4, so its result 150 is in B3 during cycle 5. 2020 was there in cycle 4; I3\'s result arrives in cycle 6.'},
    {q: 'An ideal 5-stage pipeline gets 0.25 stall cycles per instruction. Speedup over the 5-cycle non-pipelined machine (same clock)?', o: ['5', '4', '3.75', '1.25'], a: 1, w: 'CPI = 1.25, speedup = 5/1.25 = 4.'},
    {q: 'A 6-stage pipeline with a 4 ns clock runs 50 instructions in', o: ['200 ns', '220 ns', '1200 ns', '224 ns'], a: 1, w: String.raw`$(6+50-1)\times4 = 220$ ns. 1200 ns is non-pipelined; 200 ignores the fill.`},
    {q: 'Which of these does NOT limit the speedup of a real pipeline?', o: ['Unequal stage delays', 'Latch overhead', 'Hazards', 'A large number of instructions'], a: 3, w: 'Many instructions bring the speedup closer to k. The other three all reduce it.'},
    {q: 'Stage delays 60, 50, 90, 80 ns, latch 10 ns. Maximum possible speedup over 280 ns per instruction?', o: ['4', '2.8', '3.11', '2.79'], a: 1, w: '280/100 = 2.8 as n grows. 2.79 is for n = 1000; 3.11 = 280/90 ignores the latch; 4 assumes balanced stages.'},
    {q: 'Throughput of a pipeline with a 2 ns clock and no stalls (long run) is about', o: ['500 MIPS', '2000 MIPS', '250 MIPS', '100 MIPS'], a: 0, w: 'One instruction per 2 ns = 0.5 per ns = 500 million per second.'}
  ],
  exam: [
    {q: 'Instructions Add #20,R0,R1; Mul #3,R2,R3; And #3A,R2,R4; Add R0,R2,R5 (destination last) run on a 4-stage pipeline. R0 = 2000, R2 = 50. (a) Draw the timing diagram and describe each stage in cycles 1 to 4. (b) Give the contents of interstage buffers B1, B2, B3 in cycles 2 to 5. (Problem from your pipelining slides.)', m: 10, ans: String.raw`<p>Timing: I1 F1 D2 E3 W4; I2 F2 D3 E4 W5; I3 F3 D4 E5 W6; I4 F4 D5 E6 W7; no dependencies, no stalls.</p>
<p>Cycle 1: fetch I1. Cycle 2: fetch I2; decode I1, read R0 = 2000. Cycle 3: fetch I3; decode I2, read R2 = 50; execute I1: 2020. Cycle 4: fetch I4; decode I3, read R2; execute I2: 150; write R1 = 2020.</p>
<p>B1: c2 Add #20,R0,R1; c3 Mul #3,R2,R3; c4 And #3A,R2,R4; c5 Add R0,R2,R5.</p>
<p>B2: c2 empty; c3 Add, 20, 2000, R1; c4 Mul, 3, 50, R3; c5 And, 3A, 50, R4.</p>
<p>B3: c2, c3 empty; c4 2020 for R1; c5 150 for R3.</p>
<p>Marks: diagram 3, stage descriptions 3, buffers 4.</p>`},
    {q: 'Explain the basic concept of pipelining with a 4-stage instruction pipeline and its space-time diagram. Derive the expression for speedup and explain why ideal speedup is not achieved.', m: 10, ans: String.raw`<p>Stages F, D, E, W with interstage buffers; each stage works on a different instruction each cycle. Space-time diagram for I1-I4 over 7 cycles.</p>
<p>Derivation: first instruction needs $k$ cycles; each of the remaining $n-1$ completes one cycle later: $T_{pipe} = (k+n-1)\tau$. Non-pipelined: $nk\tau$. Speedup $= nk/(k+n-1) \to k$.</p>
<p>Limits: unequal stage delays (clock set by slowest), latch overhead, pipeline fill/drain, data hazards, control hazards (branches), structural hazards (resource conflicts), cache misses stalling fetch or memory stages.</p>`},
    {q: 'A non-pipelined processor takes 50 ns per instruction. It is converted into a 5-stage pipeline with stage delays 10, 8, 10, 12, 10 ns and 1 ns latch delay. (a) Clock period? (b) Time for 200 instructions? (c) Speedup? (d) Throughput?', m: 6, ans: String.raw`<p>(a) $\tau = 12 + 1 = 13$ ns.</p>
<p>(b) $(5 + 200 - 1)\times13 = 204\times13 = 2652$ ns.</p>
<p>(c) $200\times50/2652 = 10000/2652 \approx 3.77$.</p>
<p>(d) $200/2652$ ns $\approx 0.0754$ instructions/ns $\approx 75.4$ million instructions per second.</p>`},
    {q: 'Compare the time to execute 50 instructions on (a) a non-pipelined processor with 4 cycles per instruction at 2 ns per cycle and (b) a 4-stage pipeline with a 2.2 ns clock (latch overhead included).', m: 4, ans: String.raw`<p>(a) $50\times4\times2 = 400$ ns.</p><p>(b) $(4+50-1)\times2.2 = 53\times2.2 = 116.6$ ns.</p><p>Speedup $= 400/116.6 \approx 3.43$.</p>`},
    {q: 'A 5-stage pipeline has a 2 ns clock. A non-pipelined design takes 10 ns per instruction. In a program, 30% of instructions cause one stall cycle and 10% cause three stall cycles. Find the effective CPI, the average time per instruction and the speedup.', m: 6, ans: String.raw`<p>Stall cycles per instruction $= 0.3\times1 + 0.1\times3 = 0.6$ (2 marks).</p>
<p>$\text{CPI} = 1 + 0.6 = 1.6$; average time $= 1.6\times2 = 3.2$ ns (2 marks).</p>
<p>Speedup $= 10/3.2 = 3.125$ (2 marks), well below the ideal 5.</p>`},
    {q: 'List the pipeline organisations with 2 to 6 stages given in your slides, and explain the function of each stage of the 6-stage pipeline.', m: 5, ans: String.raw`<p>2-stage: fetch, execute. 3-stage: fetch, decode, execute. 4-stage: fetch, decode, execute, write back. 5-stage: fetch, decode, execute, memory access, write back. 6-stage: IF, ID, CO, EX, MEM, W. (4- and 5-stage are most widely used.)</p>
<p><b>IF</b>: CPU reads the instruction from memory. <b>ID</b>: decode and fetch the source operands. <b>CO</b>: calculate the effective address of each source operand. <b>EX</b>: perform the ALU operation. <b>MEM</b>: read/write memory operands. <b>W</b>: store the result in the destination.</p>`},
    {q: 'Define latency, throughput, efficiency and interstage buffer for a pipeline. For a 4-stage pipeline with a 5 ns clock running 100 instructions, compute each numerical quantity.', m: 5, ans: String.raw`<p><b>Latency</b>: time for one instruction to pass through all stages $= k\tau = 20$ ns. <b>Throughput</b>: instructions completed per unit time $= n/((k+n-1)\tau) = 100/515$ ns $\approx 0.194$ per ns (194 MIPS). <b>Efficiency</b>: $n/(k+n-1) = 100/103 \approx 0.971$. <b>Interstage buffer</b>: latch between stages that holds the data and control information passed from one stage to the next, so each stage can work on a different instruction.</p>`}
  ],
  init: function (root) {
    var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
    function f(x) { return Number(x.toPrecision(5)).toString(); }
    function run() {
      var out = q('out');
      var d = (q('d').value.split(',')).map(function (x) { return parseFloat(x); });
      var L = parseFloat(q('l').value), n = parseInt(q('n').value, 10);
      if (d.length < 1 || d.length > 12 || d.some(function (x) { return !(x > 0); })) { out.textContent = 'Enter 1 to 12 positive stage delays, e.g. 60, 50, 90, 80.'; return; }
      if (!(L >= 0) || !(n >= 1)) { out.textContent = 'Latch delay must be 0 or more and n at least 1.'; return; }
      var k = d.length, sum = d.reduce(function (a, b) { return a + b; }, 0), tau = Math.max.apply(null, d) + L;
      var tp = (k + n - 1) * tau, tn = n * sum;
      var h = '<p>k = ' + k + ' stages | clock period = ' + f(tau) + ' ns | pipelined time (k + n - 1) x clock = ' + f(tp) + ' ns | non-pipelined time n x ' + f(sum) + ' = ' + f(tn) + ' ns</p>';
      h += '<p>Speedup = ' + f(tn / tp) + ' (limit as n grows: ' + f(sum / tau) + ') | efficiency n/(k + n - 1) = ' + f(n / (k + n - 1)) + ' | throughput = ' + f(n / tp * 1000) + ' instructions per microsecond</p>';
      var m = Math.min(n, 6), cyc = k + m - 1, i, c;
      h += '<div class="tw"><table class="mini"><tr><th class="l">Cycle</th>';
      for (c = 1; c <= cyc; c++) h += '<th>' + c + '</th>';
      h += '</tr>';
      for (i = 1; i <= m; i++) {
        h += '<tr><td class="l">I' + i + '</td>';
        for (c = 1; c <= cyc; c++) { var s = c - i + 1; h += '<td>' + (s >= 1 && s <= k ? 'S' + s : '') + '</td>'; }
        h += '</tr>';
      }
      h += '</table></div><p>Space-time diagram for the first ' + m + ' instructions (S1 to S' + k + ' are the stages).</p>';
      out.innerHTML = h;
    }
    q('go').addEventListener('click', run);
    run();
  }
});

COURSE.lessons.push({
  id: 'm5-7',
  mod: 5,
  title: 'Pipeline hazards: data, instruction (control) and structural',
  min: 50,
  hy: true,
  html: String.raw`
<p class="lead">Anything that stops the pipeline from completing one instruction per cycle is a hazard. This lesson covers the three kinds, as named on your slides (data, instruction/branch and structural/resource hazards), and their fixes. Multiprocessors follow in the next two lessons.</p>

<h2>Three kinds of hazard</h2>
<div class="box def"><p class="t">Definitions (from your slides)</p>
<p>Any condition that causes a pipeline to <b>stall</b> is called a <b>hazard</b>.</p>
<ul><li><b>Data hazard</b>: either the source or the destination operands of an instruction are not available at the time expected in the pipeline, so some operation has to be delayed and the pipeline stalls.</li>
<li><b>Instruction (control / branch) hazard</b>: a delay in the availability of an instruction causes the pipeline to stall (a bubble).</li>
<li><b>Structural (resource) hazard</b>: two instructions require the use of a given hardware resource at the same time.</li></ul></div>
<div class="cards"><div class="card2 red"><b>Data</b>operand not ready: RAW dependency between instructions. Fix: forwarding, interlock stall, compiler reordering.</div>
<div class="card2 amber"><b>Instruction / control</b>next instruction not available: branches, I-cache misses. Fix: prediction, delayed branch, instruction queue.</div>
<div class="card2 purple"><b>Structural</b>same hardware wanted twice in one cycle. Fix: duplicate resources (split caches, more ports, more units).</div></div>
<div class="tw"><table><tr><th class="l">Hazard</th><th class="l">Cause</th><th class="l">Remedies</th></tr>
<tr><td class="l">Structural</td><td class="l">Two instructions need the same hardware resource in the same cycle (e.g. one memory port for an instruction fetch and a data load)</td><td class="l">Duplicate resources: separate instruction and data caches, multi-port register file, more functional units</td></tr>
<tr><td class="l">Data</td><td class="l">An instruction needs a result that an earlier instruction has not yet written</td><td class="l">Operand forwarding (bypassing), stalling (interlock), compiler reordering or NOP insertion</td></tr>
<tr><td class="l">Control (instruction)</td><td class="l">A branch changes the PC, so instructions already fetched may be wrong; also cache misses on fetch</td><td class="l">Early branch resolution, delayed branch, branch prediction, instruction queue and branch folding</td></tr></table></div>

<h2>Data hazards</h2>
<p>Hamacher 5th ed. notation (destination last): <code>Mul R2, R3, R4</code> means $R4 \leftarrow [R2]\times[R3]$; <code>Add R5, R4, R6</code> means $R6 \leftarrow [R5]+[R4]$. The Add needs R4 from the Mul: a read-after-write (RAW) dependency.</p>
<p>Assume operands are read in D and results written in W, and a register written in a cycle can be read only in the next cycle.</p>
<div class="tw"><table class="mini"><tr><th class="l">Cycle</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th></tr>
<tr><td class="l">Mul (I1)</td><td>F</td><td>D</td><td>E</td><td>W</td><td></td><td></td><td></td></tr>
<tr><td class="l">Add (I2)</td><td></td><td>F</td><td>D</td><td>stall</td><td>D</td><td>E</td><td>W</td></tr></table></div>
<p>I2 decodes in cycle 3 and finds R4 not ready; it can read R4 only in cycle 5, after W of I1. I2 finishes in cycle 7 instead of 5: <b>2 stall cycles</b> (bubbles).</p>
<svg viewBox="0 0 460 150" class="fig" role="img" aria-label="Data hazard: Mul R2,R3,R4 goes F D E W in cycles 1 to 4. Add R5,R4,R6 is fetched in cycle 2, decodes in cycle 3 but must wait; two bubbles in cycles 4 and 5 shown in red; it reads R4 in cycle 5 and finishes in cycle 7. A green forwarding arrow from the ALU output of Mul to the ALU input of Add would remove the stall.">
<defs><marker id="m57a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="currentColor"/></marker></defs>
<g font-size="11" text-anchor="middle">
<text x="110" y="16" fill="currentColor">1</text><text x="160" y="16" fill="currentColor">2</text><text x="210" y="16" fill="currentColor">3</text><text x="260" y="16" fill="currentColor">4</text><text x="310" y="16" fill="currentColor">5</text><text x="360" y="16" fill="currentColor">6</text><text x="410" y="16" fill="currentColor">7</text>
<text x="45" y="42" fill="currentColor">Mul</text><text x="45" y="82" fill="currentColor">Add</text>
<rect x="88" y="24" width="44" height="28" rx="4" class="s-blue f-blue"/><text x="110" y="43" class="t-blue">F</text>
<rect x="138" y="24" width="44" height="28" rx="4" class="s-purple f-purple"/><text x="160" y="43" class="t-purple">D</text>
<rect x="188" y="24" width="44" height="28" rx="4" class="s-green f-green"/><text x="210" y="43" class="t-green">E</text>
<rect x="238" y="24" width="44" height="28" rx="4" class="s-amber f-amber"/><text x="260" y="43" class="t-amber">W</text>
<rect x="138" y="64" width="44" height="28" rx="4" class="s-blue f-blue"/><text x="160" y="83" class="t-blue">F</text>
<rect x="188" y="64" width="44" height="28" rx="4" class="s-purple f-purple"/><text x="210" y="83" class="t-purple">D</text>
<rect x="238" y="64" width="44" height="28" rx="4" class="s-red f-red" stroke-dasharray="4 2"/><text x="260" y="83" class="t-red">stall</text>
<rect x="288" y="64" width="44" height="28" rx="4" class="s-purple f-purple"/><text x="310" y="83" class="t-purple">D</text>
<rect x="338" y="64" width="44" height="28" rx="4" class="s-green f-green"/><text x="360" y="83" class="t-green">E</text>
<rect x="388" y="64" width="44" height="28" rx="4" class="s-amber f-amber"/><text x="410" y="83" class="t-amber">W</text>
</g>
<line x1="260" y1="52" x2="300" y2="64" class="s-amber" stroke-width="1.5" marker-end="url(#m57a)"/><text x="300" y="58" font-size="10" class="t-amber">R4 ready to read</text>
<path d="M232 46 C 250 110, 250 110, 262 96" fill="none" class="s-green" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#m57a)"/>
<text x="110" y="118" font-size="11" class="t-green">forwarding: ALU result of Mul (end of cycle 3) feeds E of Add in cycle 4</text>
<text x="110" y="138" font-size="11" class="t-red">without it: 2 bubbles, Add finishes in cycle 7 instead of 5</text>
</svg>
<div class="box formula"><p class="t">Operand forwarding</p>
<p>The result of I1 is available at the ALU output at the end of cycle 3. A forwarding path (multiplexer at the ALU input) feeds it straight into E of I2 in cycle 4, so there is <b>no stall</b>. In a 5-stage pipeline, a value loaded from memory is ready only after MEM, so an instruction that uses it immediately still needs <b>1 stall</b> even with forwarding (load-use hazard).</p></div>
<p><b>Software handling</b>: the compiler inserts NOP instructions between dependent instructions, or better, moves independent instructions into those slots. Hardware interlocks detect the dependency and stall automatically.</p>
<p>Side effects (instructions that change registers implicitly, such as autoincrement or condition codes) create hidden dependencies, which is why RISC designs avoid them.</p>

<h3>Step through: the 4-instruction trace without forwarding (exam question 2)</h3>
<p>I1: Add R1, R2, R3 (R3 = R1 + R2); I2: Sub R3, R4, R5; I3: Or R6, R7, R8; I4: And R5, R8, R9. A register written in W can be read in D only in the next cycle.</p>
<div class="steps">
<div class="st">Cycles 1-4: I1 goes F1 D2 E3 W4. R3 is written in cycle 4.</div>
<div class="st">I2 is fetched in 2 and reaches D in 3, but R3 is not ready. It stalls in D during 3 and 4 and reads R3 in cycle 5. Then E6, W7 (R5 written in 7).</div>
<div class="st">I3 is fetched in 3 but D is occupied by I2 until cycle 5, so I3 waits in F and decodes in 6. E7, W8 (R8 written in 8).</div>
<div class="st">I4 can enter F only when I3 leaves it: F6. D7 finds R5 and R8 not ready; it can read R5 from cycle 8 and R8 from cycle 9, so D succeeds in 9. E10, W11.</div>
<div class="st">Total 11 cycles versus the ideal $4 + 4 - 1 = 7$: 4 stall cycles. With forwarding (and a register file written in the first half-cycle, read in the second) all 4 stalls disappear.</div>
</div>
<h3>Effect of an operation taking more than one cycle (from your slides)</h3>
<p>Your slides show a stall caused not by a dependency but by a <b>slow stage</b>: if the E step of I2 takes 3 cycles (e.g. a multiply or divide), I3 must wait in D and I4 must wait in F; the whole pipeline behind I2 stalls.</p>
<svg viewBox="0 0 460 185" class="fig" role="img" aria-label="I2's execute stage occupies cycles 4, 5 and 6. I3 waits in decode during cycles 5 and 6 and I4 waits in fetch, shown in red. Writes complete in cycles 4, 7, 8, 9, 10 for I1 to I5.">
<g font-size="11" text-anchor="middle">
<text x="85" y="16" fill="currentColor">1</text><text x="125" y="16" fill="currentColor">2</text><text x="165" y="16" fill="currentColor">3</text><text x="205" y="16" fill="currentColor">4</text><text x="245" y="16" fill="currentColor">5</text><text x="285" y="16" fill="currentColor">6</text><text x="325" y="16" fill="currentColor">7</text><text x="365" y="16" fill="currentColor">8</text><text x="405" y="16" fill="currentColor">9</text><text x="445" y="16" fill="currentColor">10</text>
<text x="30" y="38" fill="currentColor">I1</text><text x="30" y="68" fill="currentColor">I2</text><text x="30" y="98" fill="currentColor">I3</text><text x="30" y="128" fill="currentColor">I4</text><text x="30" y="158" fill="currentColor">I5</text>
<rect x="68" y="22" width="34" height="24" class="s-blue f-blue"/><text x="85" y="38" class="t-blue">F</text><rect x="108" y="22" width="34" height="24" class="s-purple f-purple"/><text x="125" y="38" class="t-purple">D</text><rect x="148" y="22" width="34" height="24" class="s-green f-green"/><text x="165" y="38" class="t-green">E</text><rect x="188" y="22" width="34" height="24" class="s-amber f-amber"/><text x="205" y="38" class="t-amber">W</text>
<rect x="108" y="52" width="34" height="24" class="s-blue f-blue"/><text x="125" y="68" class="t-blue">F</text><rect x="148" y="52" width="34" height="24" class="s-purple f-purple"/><text x="165" y="68" class="t-purple">D</text><rect x="188" y="52" width="114" height="24" class="s-green f-green" stroke-width="2"/><text x="245" y="68" class="t-green">E (3 cycles)</text><rect x="308" y="52" width="34" height="24" class="s-amber f-amber"/><text x="325" y="68" class="t-amber">W</text>
<rect x="148" y="82" width="34" height="24" class="s-blue f-blue"/><text x="165" y="98" class="t-blue">F</text><rect x="188" y="82" width="34" height="24" class="s-purple f-purple"/><text x="205" y="98" class="t-purple">D</text><rect x="228" y="82" width="74" height="24" class="s-red f-red"/><text x="265" y="98" class="t-red">wait in D</text><rect x="308" y="82" width="34" height="24" class="s-green f-green"/><text x="325" y="98" class="t-green">E</text><rect x="348" y="82" width="34" height="24" class="s-amber f-amber"/><text x="365" y="98" class="t-amber">W</text>
<rect x="188" y="112" width="34" height="24" class="s-blue f-blue"/><text x="205" y="128" class="t-blue">F</text><rect x="228" y="112" width="74" height="24" class="s-red f-red"/><text x="265" y="128" class="t-red">wait in F</text><rect x="308" y="112" width="34" height="24" class="s-purple f-purple"/><text x="325" y="128" class="t-purple">D</text><rect x="348" y="112" width="34" height="24" class="s-green f-green"/><text x="365" y="128" class="t-green">E</text><rect x="388" y="112" width="34" height="24" class="s-amber f-amber"/><text x="405" y="128" class="t-amber">W</text>
<rect x="308" y="142" width="34" height="24" class="s-blue f-blue"/><text x="325" y="158" class="t-blue">F</text><rect x="348" y="142" width="34" height="24" class="s-purple f-purple"/><text x="365" y="158" class="t-purple">D</text><rect x="388" y="142" width="34" height="24" class="s-green f-green"/><text x="405" y="158" class="t-green">E</text><rect x="428" y="142" width="30" height="24" class="s-amber f-amber"/><text x="443" y="158" class="t-amber">W</text>
</g>
<text x="230" y="182" font-size="10" text-anchor="middle" class="t-mute">5 instructions finish in cycle 10 instead of 8: 2 stall cycles</text>
</svg>
<h2>Control hazards</h2>
<p>A branch is resolved only after some stages. If the target is known in E (stage 3 of 4), the two instructions fetched after the branch must be discarded: a <b>branch penalty</b> of 2 cycles. Computing the target in D cuts it to 1.</p>
<svg viewBox="0 0 460 170" class="fig" role="img" aria-label="Branch penalty: the branch I2 is resolved in its E stage in cycle 4. Instructions I3 and I4 fetched in cycles 3 and 4 are discarded (red, crossed). The target Ik is fetched in cycle 5. Penalty 2 cycles.">
<g font-size="11" text-anchor="middle">
<text x="110" y="16" fill="currentColor">1</text><text x="160" y="16" fill="currentColor">2</text><text x="210" y="16" fill="currentColor">3</text><text x="260" y="16" fill="currentColor">4</text><text x="310" y="16" fill="currentColor">5</text><text x="360" y="16" fill="currentColor">6</text><text x="410" y="16" fill="currentColor">7</text>
<text x="45" y="38" fill="currentColor">I1</text><text x="45" y="68" fill="currentColor">I2 (br)</text><text x="45" y="98" fill="currentColor">I3</text><text x="45" y="128" fill="currentColor">I4</text><text x="45" y="158" fill="currentColor">Ik</text>
<rect x="88" y="22" width="44" height="24" rx="4" class="s-blue f-blue"/><text x="110" y="38" class="t-blue">F</text>
<rect x="138" y="22" width="44" height="24" rx="4" class="s-purple f-purple"/><text x="160" y="38" class="t-purple">D</text>
<rect x="188" y="22" width="44" height="24" rx="4" class="s-green f-green"/><text x="210" y="38" class="t-green">E</text>
<rect x="238" y="22" width="44" height="24" rx="4" class="s-amber f-amber"/><text x="260" y="38" class="t-amber">W</text>
<rect x="138" y="52" width="44" height="24" rx="4" class="s-blue f-blue"/><text x="160" y="68" class="t-blue">F</text>
<rect x="188" y="52" width="44" height="24" rx="4" class="s-purple f-purple"/><text x="210" y="68" class="t-purple">D</text>
<rect x="238" y="52" width="44" height="24" rx="4" class="s-green f-green" stroke-width="2"/><text x="260" y="68" class="t-green">E</text>
<rect x="188" y="82" width="44" height="24" rx="4" class="s-red f-red"/><text x="210" y="98" class="t-red">F</text>
<rect x="238" y="82" width="44" height="24" rx="4" class="s-red f-red"/><text x="260" y="98" class="t-red">X</text>
<rect x="238" y="112" width="44" height="24" rx="4" class="s-red f-red"/><text x="260" y="128" class="t-red">F X</text>
<rect x="288" y="142" width="44" height="24" rx="4" class="s-blue f-blue"/><text x="310" y="158" class="t-blue">F</text>
<rect x="338" y="142" width="44" height="24" rx="4" class="s-purple f-purple"/><text x="360" y="158" class="t-purple">D</text>
<rect x="388" y="142" width="44" height="24" rx="4" class="s-green f-green"/><text x="410" y="158" class="t-green">E</text>
</g>
<text x="330" y="100" font-size="11" class="t-red">discarded: penalty 2 cycles</text>
<text x="330" y="70" font-size="11" class="t-green">branch target known here</text>
</svg>
<div class="box"><p class="t">Remedies</p>
<ul><li><b>Instruction queue and prefetching</b>: the fetch unit runs ahead, filling a queue; <b>branch folding</b> executes a branch in the fetch unit while other instructions execute, hiding its delay.</li>
<li><b>Delayed branch</b>: the instruction slot(s) right after the branch (the <b>delay slot</b>) are always executed; the compiler fills them with useful instructions that do not depend on the branch outcome, or NOPs.</li>
<li><b>Static branch prediction</b>: assume not taken (keep fetching sequentially), or predict backward branches taken (loops) and forward branches not taken; compilers can set a prediction bit.</li>
<li><b>Dynamic branch prediction</b>: hardware records recent outcomes. A 1-bit scheme remembers the last outcome; a 2-bit scheme (strongly/likely taken, likely/strongly not taken) changes its prediction only after two wrong guesses, so a loop branch is mispredicted only once per loop. A <b>branch target buffer</b> also stores target addresses.</li></ul></div>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Rewrite this loop to fill the branch delay slot (one slot):</p>
<pre><code>LOOP    Shift_left  R1
        Decrement   R2
        Branch&gt;0    LOOP
NEXT    Add         R1, R3</code></pre>
<p class="sol">Solution</p>
<ol><li>The shift does not affect R2 or the branch decision, so it can move into the delay slot.</li></ol>
<pre><code>LOOP    Decrement   R2
        Branch&gt;0    LOOP
        Shift_left  R1        ; delay slot: always executed
NEXT    Add         R1, R3</code></pre>
<ol start="2"><li>The shift still runs once per iteration (including the last), so the result is unchanged, and no cycle is wasted.</li></ol>
<p class="ans">Answer: as above; the delay slot does useful work instead of a NOP.</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">20% of instructions are branches; 60% of branches are taken. The pipeline predicts not-taken, and a taken branch costs 2 stall cycles. Find the effective CPI (ideal CPI = 1).</p>
<p class="sol">Solution</p>
<ol><li>Stall cycles per instruction $= 0.2\times0.6\times2 = 0.24$.</li>
<li>CPI $= 1 + 0.24 = 1.24$.</li></ol>
<p class="ans">Answer: 1.24, so the pipeline runs at $1/1.24 \approx 81\%$ of its ideal rate.</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">In a 5-stage pipeline, 25% of instructions are loads, and half of them are immediately followed by a dependent instruction (1 stall each, with forwarding). 20% are branches with a 2-cycle penalty every time. Find the CPI and the speedup over a non-pipelined machine taking 5 cycles per instruction at the same clock.</p>
<p class="sol">Solution</p>
<ol><li>Load stalls: $0.25\times0.5\times1 = 0.125$.</li>
<li>Branch stalls: $0.2\times2 = 0.4$.</li>
<li>CPI $= 1 + 0.125 + 0.4 = 1.525$.</li>
<li>Speedup $= 5/1.525 \approx 3.28$.</li></ol>
<p class="ans">Answer: CPI 1.525; speedup 3.28 instead of the ideal 5.</p></div>

<div class="wex"><p class="lab">Worked example 4 (from the slide figure)</p>
<p class="q">In a 4-stage pipeline, I2's execute step takes 3 cycles; all other steps take 1. When do I1 to I5 complete, and how many stall cycles are there?</p>
<p class="sol">Solution</p>
<ol><li>I1: F1 D2 E3 W4. I2: F2 D3 E4-E6 W7.</li>
<li>I3: F3 D4, waits in D (5, 6), E7 W8. I4: F4, waits in F (5, 6), D7 E8 W9. I5: F7 D8 E9 W10.</li>
<li>Ideal: $4 + 5 - 1 = 8$ cycles. Actual: 10.</li></ol>
<p class="ans">Answer: completions in cycles 4, 7, 8, 9, 10; 2 stall cycles caused by one slow stage.</p></div>

<div class="wex"><p class="lab">Worked example 5 (NOPs in software)</p>
<p class="q">With no forwarding or interlock hardware in the 4-stage pipeline (register written in W can be read in D only in the next cycle), how many NOPs must the compiler insert between <code>Mul R2, R3, R4</code> and <code>Add R5, R4, R6</code>? How many if the register file is written in the first half and read in the second half of a cycle?</p>
<p class="sol">Solution</p>
<ol><li>Mul writes R4 in W = cycle 4. Add must decode in cycle 5 or later; normally it would decode in 3. So 2 NOPs.</li>
<li>With split-cycle register access, Add may decode in cycle 4: 1 NOP.</li></ol>
<p class="ans">Answer: 2 NOPs (1 with split-cycle access). Better still, move independent instructions into those slots.</p></div>

<div class="reveal"><button type="button" class="btn">Try it first: classify</button><div hidden>
<p>Classify: (a) instruction fetch and a data load both need the single memory in the same cycle; (b) a branch is taken; (c) <code>Load R1</code> followed by <code>Add R1, R2, R3</code>; (d) an instruction-cache miss.</p>
<p>(a) structural; (b) control (instruction); (c) data (load-use, 1 stall even with forwarding in a 5-stage pipeline); (d) instruction hazard: the next instruction is not available, so the pipeline stalls.</p></div></div>
<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Calling a branch problem a data hazard. Branches cause control (instruction) hazards.</li>
<li>Saying forwarding removes all data stalls. A load followed immediately by its use still stalls in a 5-stage pipeline.</li>
<li>Filling a delay slot with an instruction the branch depends on (e.g. the Decrement that sets the condition).</li>
</ul></div>
<div class="tw"><table><tr><th class="l">Remedy</th><th class="l">Hazard</th><th class="l">Hardware or software</th><th class="l">Removes stall?</th></tr>
<tr><td class="l">Operand forwarding</td><td class="l">data</td><td class="l">hardware (paths + muxes)</td><td class="l g">yes for ALU results; not load-use</td></tr>
<tr><td class="l">Interlock (stall)</td><td class="l">data</td><td class="l">hardware</td><td class="l r">no, it inserts the stall safely</td></tr>
<tr><td class="l">NOPs / reordering</td><td class="l">data, control</td><td class="l">compiler</td><td class="l y">reordering yes; NOPs just waste slots</td></tr>
<tr><td class="l">Delayed branch</td><td class="l">control</td><td class="l">compiler fills delay slot</td><td class="l y">if a useful instruction is found</td></tr>
<tr><td class="l">Branch prediction</td><td class="l">control</td><td class="l">hardware (or compiler hint)</td><td class="l y">when the prediction is right</td></tr>
<tr><td class="l">Split I and D caches</td><td class="l">structural</td><td class="l">hardware</td><td class="l g">yes</td></tr></table></div>
<div class="box tip"><p class="t">Exam tip</p><p>In timing diagrams, label each stall with the reason ("waiting for R4"). For CPI questions write: stall cycles per instruction $=\sum(\text{fraction} \times \text{probability} \times \text{penalty})$, then CPI $= 1 +$ stalls.</p></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Hazard (slide definition)</div><div class="bk">Any condition that causes the pipeline to stall.</div></div>
<div class="flip"><div class="fr">Data hazard</div><div class="bk">Source or destination operand not available when expected (RAW dependency).</div></div>
<div class="flip"><div class="fr">Instruction hazard</div><div class="bk">Delay in the availability of an instruction (branch, I-cache miss).</div></div>
<div class="flip"><div class="fr">Structural hazard</div><div class="bk">Two instructions need the same hardware resource at the same time.</div></div>
<div class="flip"><div class="fr">Operand forwarding</div><div class="bk">ALU result fed directly to the next instruction's ALU input, skipping the register file.</div></div>
<div class="flip"><div class="fr">Delay slot</div><div class="bk">Instruction after a delayed branch, always executed.</div></div>
<div class="flip"><div class="fr">2-bit predictor</div><div class="bk">Changes prediction only after two wrong guesses; one miss per loop.</div></div>
<div class="flip"><div class="fr">Branch penalty, resolved in E of F-D-E-W</div><div class="bk">2 cycles (1 if resolved in D).</div></div>
</div>
`,
  quiz: [
    {q: 'A single memory used for both instruction fetch and data access causes a', o: ['Data hazard', 'Structural hazard', 'Control hazard', 'Page fault'], a: 1, w: 'Two stages need the same resource in the same cycle. A data hazard is about operand values; a control hazard is about branches; page faults are virtual memory.'},
    {q: 'Operand forwarding mainly fixes', o: ['Structural hazards', 'Data hazards', 'Control hazards', 'Cache misses'], a: 1, w: 'It passes ALU results directly to the next instruction. It adds no extra resources (structural) and does not help with branches or misses.'},
    {q: 'The instruction in a branch delay slot is', o: ['Executed only if the branch is taken', 'Always executed', 'Never executed', 'Executed twice'], a: 1, w: 'That is the definition of a delayed branch: the slot runs whatever the outcome, so the compiler must put an outcome-independent instruction there.'},
    {q: '30% branches, all taken, penalty 3 cycles. CPI (ideal 1)?', o: ['1.3', '1.9', '1.6', '2.0'], a: 1, w: String.raw`$1 + 0.3\times3 = 1.9$. 1.3 forgets the penalty size; 1.6 uses a penalty of 2.`},
    {q: 'A 2-bit branch predictor on a loop branch mispredicts', o: ['Every iteration', 'About once per loop execution', 'Never', 'Twice per iteration'], a: 1, w: 'It needs two wrong guesses to change, so only the loop exit is mispredicted. A 1-bit predictor mispredicts twice per loop run (exit and re-entry).'},
    {q: 'Your slides define a hazard as', o: ['Any condition that causes the pipeline to stall', 'A wrong branch prediction only', 'A cache miss only', 'A page fault'], a: 0, w: 'The general slide definition covers all three kinds. The others are particular causes.'},
    {q: 'An operation whose E step takes 3 cycles in a 4-stage pipeline causes', o: ['No stall', 'Stalls of the instructions behind it', 'A page fault', 'The branch penalty'], a: 1, w: 'The following instructions wait in D and F (the slide figure). It is not a branch or memory event.'},
    {q: 'In a 5-stage pipeline with forwarding, which still needs one stall?', o: ['Add followed by a dependent Sub', 'Load followed immediately by an instruction using the loaded value', 'Two independent Adds', 'A branch that is not taken under predict-not-taken'], a: 1, w: 'The loaded value is ready only after MEM, too late for the next EX. ALU-to-ALU dependencies are covered by forwarding; independent instructions and correctly predicted branches do not stall.'},
    {q: 'Without forwarding (read in D only in the cycle after W), how many NOPs between Mul R2,R3,R4 and Add R5,R4,R6 in F-D-E-W?', o: ['0', '1', '2', '3'], a: 2, w: 'Mul writes R4 in cycle 4, Add must decode in 5 or later instead of 3: 2 slots. With split-cycle access it would be 1.'},
    {q: 'Which hazard is removed by having separate instruction and data caches?', o: ['Data', 'Control', 'Structural', 'None'], a: 2, w: 'Fetch and data access no longer compete for one memory port.'},
    {q: 'If a branch is resolved in D instead of E in the 4-stage pipeline, the penalty becomes', o: ['0 cycles', '1 cycle', '2 cycles', '3 cycles'], a: 1, w: 'Only the one instruction fetched after the branch is discarded.'},
    {q: '20% branches, 60% taken, predict not-taken, 2-cycle penalty on taken branches. CPI?', o: ['1.12', '1.24', '1.4', '1.6'], a: 1, w: String.raw`$1 + 0.2\times0.6\times2 = 1.24$. 1.4 charges every branch; 1.12 uses a 1-cycle penalty.`},
    {q: 'Which instruction can NOT be moved into the delay slot of "Decrement R2; Branch>0 LOOP"?', o: ['Shift_left R1 (independent)', 'Decrement R2', 'An unrelated Load to R7', 'A NOP'], a: 1, w: 'The branch depends on the Decrement\'s result; moving it after the branch would change the decision. Independent instructions or a NOP are allowed.'},
    {q: 'A RAW dependency means', o: ['An instruction reads a register before an earlier one writes it', 'Two instructions write the same register', 'An instruction writes a register an earlier one reads', 'A branch reads the PC'], a: 0, w: 'Read-after-write: the later instruction needs the earlier result. The other two are WAW and WAR (not a problem in this simple in-order pipeline).'}
  ],
  exam: [
    {q: 'What are pipeline hazards? Explain structural, data and control hazards with examples and timing diagrams, and the techniques used to overcome each.', m: 10, ans: String.raw`<p>Definition: conditions that prevent the next instruction from executing in its designated cycle, causing stalls (bubbles).</p>
<p>Structural: resource conflict (single memory port; one adder). Remedy: separate I and D caches, duplicated units, multi-port register files.</p>
<p>Data: RAW dependency, e.g. Mul R2,R3,R4 followed by Add R5,R4,R6; timing diagram with 2 stall cycles. Remedies: hardware interlock (stall), operand forwarding (no stall for ALU results), compiler reordering/NOPs; mention load-use stall.</p>
<p>Control: branch penalty (2 cycles if resolved in E of a 4-stage pipeline); instruction-cache misses. Remedies: early branch resolution in D, instruction queue and branch folding, delayed branch with delay-slot filling, static and dynamic (2-bit) prediction, branch target buffer.</p>`},
    {q: 'A 4-stage pipeline (F, D, E, W) without forwarding executes: I1: Add R1, R2, R3 (R3 ← R1 + R2); I2: Sub R3, R4, R5 (R5 ← R3 − R4); I3: Or R6, R7, R8; I4: And R5, R8, R9 (R9 ← R5 AND R8). A register written in W can be read in D only in the next cycle. Draw the timing diagram and find the total cycles. How many cycles with full forwarding?', m: 10, ans: String.raw`<p>Without forwarding:</p>
<p>I1: F1 D2 E3 W4.</p>
<p>I2 needs R3 (written in cycle 4), so its D succeeds only in cycle 5: F2, D3 (stall), 4 (stall), D5, E6, W7.</p>
<p>I3 is fetched in cycle 3 but is held in F while I2 occupies D: D6, E7, W8.</p>
<p>I4 can be fetched only when F is free: F6. It needs R5 (written in cycle 7) and R8 (written in cycle 8), so its D succeeds only in cycle 9: D7 (stall), 8 (stall), D9, E10, W11.</p>
<p>Total: 11 cycles (ideal: $4 + 4 - 1 = 7$), i.e. 4 stall cycles.</p>
<p>With forwarding from the ALU output to the next E, and a register file written in the first half of a cycle and read in the second half: I2's E4 takes R3 forwarded from I1's E3; I4 reads R5 in D5 while I2 writes it in W5; I4's E6 takes R8 forwarded from I3's E5. No stalls: 7 cycles.</p>`},
    {q: 'With a timing diagram, explain the effect of an execution operation that takes more than one clock cycle in a 4-stage pipeline (I2\'s execute takes 3 cycles). How many cycles do 5 instructions take?', m: 5, ans: String.raw`<p>Diagram (3 marks): I1 F1 D2 E3 W4; I2 F2 D3 E4-6 W7; I3 F3 D4, waits in D during 5-6, E7 W8; I4 F4, waits in F during 5-6, D7 E8 W9; I5 F7 D8 E9 W10.</p>
<p>Explanation (2 marks): the E unit is busy, so I3 cannot leave D and I4 cannot leave F; the pipeline stalls for 2 cycles. 5 instructions take 10 cycles instead of $4 + 5 - 1 = 8$.</p>`},
    {q: '25% of instructions are branches and 70% of them are taken. A taken branch costs 2 cycles. Compare the CPI of (a) stalling on every branch until it is resolved (2 cycles each) and (b) predict not-taken. What speedup does (b) give over (a)?', m: 6, ans: String.raw`<p>(a) Stalls $= 0.25\times2 = 0.5$; CPI $= 1.5$ (2 marks).</p>
<p>(b) Stalls $= 0.25\times0.7\times2 = 0.35$; CPI $= 1.35$ (2 marks).</p>
<p>Speedup $= 1.5/1.35 \approx 1.11$ (2 marks): about 11% faster.</p>`},
    {q: 'Explain the delayed branch technique. Rewrite the loop "LOOP: Shift_left R1; Decrement R2; Branch>0 LOOP; NEXT: Add R1, R3" using one delay slot, and state the condition an instruction must satisfy to be placed in a delay slot.', m: 6, ans: String.raw`<p><b>Idea (2 marks)</b>: the instruction(s) immediately after a branch are always executed, whether or not the branch is taken; the compiler fills these delay slots with useful work so the branch penalty is hidden.</p>
<p><b>Rewrite (2 marks)</b>: LOOP: Decrement R2; Branch&gt;0 LOOP; Shift_left R1 (delay slot); NEXT: Add R1, R3.</p>
<p><b>Condition (2 marks)</b>: the moved instruction must not affect the branch condition and must be correct to execute on both paths (here the shift runs once per iteration anyway). If none exists, a NOP is placed.</p>`},
    {q: 'Explain static and dynamic branch prediction. Draw the 2-bit predictor state diagram and explain why a loop branch is mispredicted only once per loop execution, compared with twice for a 1-bit predictor.', m: 8, ans: String.raw`<p><b>Static (2 marks)</b>: fixed rule decided at design or compile time: predict not taken; or backward branches taken and forward not taken; compiler-set prediction bit.</p>
<p><b>Dynamic (2 marks)</b>: hardware records recent outcomes of each branch (in a table / branch target buffer, which also holds the target address).</p>
<p><b>2-bit diagram (2 marks)</b>: four states: strongly taken (ST), likely taken (LT), likely not taken (LNT), strongly not taken (SNT). Taken moves towards ST, not taken towards SNT; prediction is taken in ST/LT, not taken in LNT/SNT.</p>
<p><b>Loop (2 marks)</b>: in a loop the branch is taken every iteration except the last. At exit the 2-bit predictor moves from ST to LT only, so on re-entry it still predicts taken: 1 misprediction per loop run. A 1-bit predictor flips to not-taken at exit and mispredicts again at the first iteration of the next run: 2 mispredictions.</p>`},
    {q: 'Define data hazard, instruction hazard and structural hazard as in your slides, giving one example and one remedy for each.', m: 6, ans: String.raw`<div class="tw"><table><tr><th class="l">Hazard</th><th class="l">Definition</th><th class="l">Example</th><th class="l">Remedy</th></tr>
<tr><td class="l">Data</td><td class="l">source/destination operand not available when expected; pipeline stalls</td><td class="l">Mul R2,R3,R4 then Add R5,R4,R6</td><td class="l">operand forwarding</td></tr>
<tr><td class="l">Instruction (control)</td><td class="l">delay in availability of an instruction causes a stall</td><td class="l">taken branch; I-cache miss</td><td class="l">branch prediction / delayed branch</td></tr>
<tr><td class="l">Structural</td><td class="l">two instructions need the same resource at the same time</td><td class="l">single memory for fetch and load</td><td class="l">separate I and D caches</td></tr></table></div>`}
  ]
});

COURSE.lessons.push({
  id: 'm5-8',
  mod: 5,
  title: 'Classification of models (Flynn) and memory organization in multiprocessors',
  min: 55,
  hy: true,
  html: String.raw`
<p class="lead">One processor can only go so fast, so large systems use many. Flynn's classification names the four ways instruction and data streams can be combined; the rest of this lesson is how many processors share memory: the bus, multiport memory, crossbar, multistage networks and hypercubes on your slides, plus the cache-coherence problem.</p>

<h2>Flynn's classification of parallel models</h2>
<p>Flynn classifies computers by the number of <b>instruction streams</b> (sequences of instructions being executed) and <b>data streams</b> (sequences of operands being processed).</p>
<div class="tw"><table><tr><th>Class</th><th class="l">Meaning</th><th class="l">Organisation</th><th class="l">Examples</th></tr>
<tr><td>SISD</td><td class="l">Single instruction, single data</td><td class="l">One control unit, one processing unit, one memory</td><td class="l">Classic uniprocessor (may still be pipelined)</td></tr>
<tr><td>SIMD</td><td class="l">Single instruction, multiple data</td><td class="l">One control unit broadcasts each instruction to many processing elements (PEs), each with its own data</td><td class="l">Array processors, vector units, GPU-style hardware</td></tr>
<tr><td>MISD</td><td class="l">Multiple instruction, single data</td><td class="l">Several units apply different operations to the same data stream</td><td class="l">Rare; fault-tolerant voting systems are sometimes cited</td></tr>
<tr><td>MIMD</td><td class="l">Multiple instruction, multiple data</td><td class="l">Many complete processors, each running its own program on its own data</td><td class="l">Multicore chips, multiprocessors, clusters</td></tr></table></div>
<svg viewBox="0 0 460 160" class="fig" role="img" aria-label="SIMD: one control unit broadcasting the same instruction to four processing elements, each with its own data. MIMD: four complete processors P1 to P4, each with its own instruction stream, connected through an interconnection network to memory modules.">
<text x="105" y="14" font-size="12" text-anchor="middle" class="t-blue">SIMD</text>
<rect x="55" y="22" width="100" height="26" rx="5" class="s-blue f-blue" stroke-width="2"/><text x="105" y="39" font-size="11" text-anchor="middle" class="t-blue">Control unit</text>
<line x1="105" y1="48" x2="105" y2="60" class="s-blue" stroke-width="1.5"/><line x1="27" y1="60" x2="162" y2="60" class="s-blue" stroke-width="1.5"/>
<g font-size="10" text-anchor="middle">
<rect x="10" y="70" width="34" height="22" class="s-green f-green"/><text x="27" y="85" class="t-green">PE</text>
<rect x="55" y="70" width="34" height="22" class="s-green f-green"/><text x="72" y="85" class="t-green">PE</text>
<rect x="100" y="70" width="34" height="22" class="s-green f-green"/><text x="117" y="85" class="t-green">PE</text>
<rect x="145" y="70" width="34" height="22" class="s-green f-green"/><text x="162" y="85" class="t-green">PE</text>
<rect x="10" y="100" width="34" height="18" class="s-amber f-amber"/><text x="27" y="113" class="t-amber">M</text>
<rect x="55" y="100" width="34" height="18" class="s-amber f-amber"/><text x="72" y="113" class="t-amber">M</text>
<rect x="100" y="100" width="34" height="18" class="s-amber f-amber"/><text x="117" y="113" class="t-amber">M</text>
<rect x="145" y="100" width="34" height="18" class="s-amber f-amber"/><text x="162" y="113" class="t-amber">M</text>
</g>
<line x1="27" y1="60" x2="27" y2="70" class="s-blue"/><line x1="72" y1="60" x2="72" y2="70" class="s-blue"/><line x1="117" y1="60" x2="117" y2="70" class="s-blue"/><line x1="162" y1="60" x2="162" y2="70" class="s-blue"/>
<text x="95" y="140" font-size="10" text-anchor="middle" class="t-mute">one instruction, many data items</text>
<text x="335" y="14" font-size="12" text-anchor="middle" class="t-purple">MIMD</text>
<g font-size="10" text-anchor="middle">
<rect x="240" y="25" width="40" height="30" rx="4" class="s-purple f-purple"/><text x="260" y="44" class="t-purple">P1</text>
<rect x="290" y="25" width="40" height="30" rx="4" class="s-purple f-purple"/><text x="310" y="44" class="t-purple">P2</text>
<rect x="340" y="25" width="40" height="30" rx="4" class="s-purple f-purple"/><text x="360" y="44" class="t-purple">P3</text>
<rect x="390" y="25" width="40" height="30" rx="4" class="s-purple f-purple"/><text x="410" y="44" class="t-purple">P4</text>
<rect x="240" y="75" width="190" height="24" rx="4" class="s-gray f-gray"/><text x="335" y="91" fill="currentColor">Interconnection network</text>
<rect x="280" y="115" width="110" height="24" rx="4" class="s-amber f-amber"/><text x="335" y="131" class="t-amber">Memory modules</text>
</g>
<line x1="260" y1="55" x2="260" y2="75" stroke="currentColor"/><line x1="310" y1="55" x2="310" y2="75" stroke="currentColor"/><line x1="360" y1="55" x2="360" y2="75" stroke="currentColor"/><line x1="410" y1="55" x2="410" y2="75" stroke="currentColor"/>
<line x1="335" y1="99" x2="335" y2="115" stroke="currentColor"/>
<text x="335" y="155" font-size="10" text-anchor="middle" class="t-mute">each processor: own program, own data</text>
</svg>

<h2>Structure of general-purpose multiprocessors</h2>
<div class="tw"><table><tr><th class="l">Organisation</th><th class="l">How memory is reached</th><th class="l">Notes</th></tr>
<tr><td class="l">UMA (uniform memory access)</td><td class="l">All processors reach all memory modules through one network with the same delay</td><td class="l">Simple to program; network delay is paid on every access</td></tr>
<tr><td class="l">NUMA (non-uniform memory access)</td><td class="l">Each processor has a local memory module; others' memory is reachable through the network but slower</td><td class="l">Fast local access; one shared address space</td></tr>
<tr><td class="l">Distributed memory (multicomputer)</td><td class="l">Each processor can use only its own memory; data is exchanged by messages</td><td class="l">No shared address space; see next lesson</td></tr></table></div>

<h2>Interconnection structures on your slides</h2>
<div class="box def"><p class="t">Time-shared common bus</p>
<p>All processors share one bus to the memory unit; only one can use it at a time. If two want it at once (a <b>bus conflict</b>), a bus controller decides by priority. A processor checks whether the bus is free, uses it for the transfer, and the destination recognises its address and completes it. <b>+</b> simple, low cost for small systems. <b>&minus;</b> one transfer at a time, so it is slow for many processors; adding more buses adds cost and complexity.</p></div>
<div class="box def"><p class="t">Multiport memory</p>
<p>Each memory module has one port per CPU, and each CPU has its own bus to every module; control logic inside each module resolves simultaneous requests (by fixed port priority). Example: 4 CPUs and 4 modules, each module with 4 ports. <b>+</b> high transfer rate, several CPUs reach different modules at once. <b>&minus;</b> expensive: many buses, complex memory control logic.</p></div>
<div class="box def"><p class="t">Crossbar switch</p>
<p>A grid of <b>crosspoints</b>: CPUs on one side, memory modules on the other. A crosspoint switch closes to connect one CPU to one module; its control logic examines the address and resolves conflicts for the same module by priority. <b>+</b> all CPUs can reach different modules simultaneously (non-blocking). <b>&minus;</b> needs $n\times m$ switches; costly for large systems.</p></div>
<svg viewBox="0 0 460 220" class="fig" role="img" aria-label="Left: crossbar switch with CPUs 1 to 4 on rows and memory modules MM1 to MM4 on columns; a crosspoint switch at each intersection; closed crosspoints shown in green connect CPU1 to MM3 and CPU2 to MM1 at the same time. Right: common bus with four CPUs and memory sharing one line.">
<g font-size="10" text-anchor="middle">
<text x="40" y="58" class="t-blue">CPU1</text><text x="40" y="98" class="t-blue">CPU2</text><text x="40" y="138" class="t-blue">CPU3</text><text x="40" y="178" class="t-blue">CPU4</text>
<line x1="60" y1="55" x2="250" y2="55" class="s-blue"/><line x1="60" y1="95" x2="250" y2="95" class="s-blue"/><line x1="60" y1="135" x2="250" y2="135" class="s-blue"/><line x1="60" y1="175" x2="250" y2="175" class="s-blue"/>
<rect x="72" y="10" width="36" height="20" class="s-amber f-amber"/><text x="90" y="24" class="t-amber">MM1</text>
<rect x="117" y="10" width="36" height="20" class="s-amber f-amber"/><text x="135" y="24" class="t-amber">MM2</text>
<rect x="162" y="10" width="36" height="20" class="s-amber f-amber"/><text x="180" y="24" class="t-amber">MM3</text>
<rect x="207" y="10" width="36" height="20" class="s-amber f-amber"/><text x="225" y="24" class="t-amber">MM4</text>
<line x1="90" y1="30" x2="90" y2="190" class="s-amber"/><line x1="135" y1="30" x2="135" y2="190" class="s-amber"/><line x1="180" y1="30" x2="180" y2="190" class="s-amber"/><line x1="225" y1="30" x2="225" y2="190" class="s-amber"/>
</g>
<g class="s-gray f-gray">
<rect x="84" y="49" width="12" height="12"/><rect x="129" y="49" width="12" height="12"/><rect x="219" y="49" width="12" height="12"/>
<rect x="129" y="89" width="12" height="12"/><rect x="174" y="89" width="12" height="12"/><rect x="219" y="89" width="12" height="12"/>
<rect x="84" y="129" width="12" height="12"/><rect x="129" y="129" width="12" height="12"/><rect x="174" y="129" width="12" height="12"/><rect x="219" y="129" width="12" height="12"/>
<rect x="84" y="169" width="12" height="12"/><rect x="129" y="169" width="12" height="12"/><rect x="174" y="169" width="12" height="12"/><rect x="219" y="169" width="12" height="12"/>
</g>
<rect x="174" y="49" width="12" height="12" class="d-green"/><rect x="84" y="89" width="12" height="12" class="d-green"/>
<text x="150" y="210" font-size="10" text-anchor="middle" class="t-green">green = closed crosspoints: two transfers at once</text>
<text x="370" y="20" font-size="12" text-anchor="middle" class="t-acc">Common bus</text>
<line x1="290" y1="110" x2="450" y2="110" class="s-red" stroke-width="4"/>
<g font-size="10" text-anchor="middle">
<rect x="290" y="45" width="34" height="24" class="s-blue f-blue"/><text x="307" y="61" class="t-blue">P1</text>
<rect x="332" y="45" width="34" height="24" class="s-blue f-blue"/><text x="349" y="61" class="t-blue">P2</text>
<rect x="374" y="45" width="34" height="24" class="s-blue f-blue"/><text x="391" y="61" class="t-blue">P3</text>
<rect x="416" y="45" width="34" height="24" class="s-blue f-blue"/><text x="433" y="61" class="t-blue">P4</text>
<rect x="330" y="140" width="80" height="26" class="s-amber f-amber"/><text x="370" y="157" class="t-amber">Memory</text>
</g>
<line x1="307" y1="69" x2="307" y2="110" stroke="currentColor"/><line x1="349" y1="69" x2="349" y2="110" stroke="currentColor"/><line x1="391" y1="69" x2="391" y2="110" stroke="currentColor"/><line x1="433" y1="69" x2="433" y2="110" stroke="currentColor"/><line x1="370" y1="110" x2="370" y2="140" stroke="currentColor"/>
<text x="370" y="188" font-size="10" text-anchor="middle" class="t-red">one transfer at a time</text>
</svg>
<div class="box def"><p class="t">Multistage switching network</p>
<p>Built from <b>2&times;2 switches</b> (inputs A, B; outputs 0, 1) set to straight (A&rarr;0, B&rarr;1) or cross (A&rarr;1, B&rarr;0) by a control signal. Stages of these switches give a path from any input to any output with far fewer switches than a crossbar. In an <b>omega</b> network with $n$ inputs there are $\log_2 n$ stages of $n/2$ switches; routing uses the destination address one bit per stage (0 = upper output, 1 = lower output). Two paths that need the same link at the same time <b>block</b>.</p></div>
<div class="box def"><p class="t">Hypercube</p>
<p>$N = 2^n$ processors at the corners of an $n$-dimensional cube; each node has an $n$-bit address and links to the $n$ nodes whose addresses differ in exactly <b>one</b> bit. 1-cube: 2 nodes; 2-cube: 4 nodes (square); 3-cube: 8 nodes (cube). Routing: XOR the source and destination addresses; each 1 bit is one hop, so the path length is the number of 1s (at most $n$). Many alternative paths improve reliability, and the size doubles with each added dimension.</p></div>

<svg viewBox="0 0 460 210" class="fig" role="img" aria-label="Left: 2x2 switch in straight state (A to 0, B to 1) and cross state (A to 1, B to 0). Right: 3-cube hypercube with nodes 000 to 111; links join nodes differing in one bit; a route from 010 to 101 is highlighted in red: 010, 011, 001, 101.">
<g font-size="11" text-anchor="middle">
<text x="70" y="16" class="t-acc">2x2 switch</text>
<rect x="40" y="30" width="60" height="50" rx="4" class="s-blue f-blue" stroke-width="2"/>
<text x="25" y="47" fill="currentColor">A</text><text x="25" y="71" fill="currentColor">B</text><text x="115" y="47" fill="currentColor">0</text><text x="115" y="71" fill="currentColor">1</text>
<line x1="40" y1="43" x2="100" y2="43" class="s-green" stroke-width="2"/><line x1="40" y1="67" x2="100" y2="67" class="s-green" stroke-width="2"/>
<text x="70" y="96" class="t-green">straight</text>
<rect x="40" y="110" width="60" height="50" rx="4" class="s-blue f-blue" stroke-width="2"/>
<text x="25" y="127" fill="currentColor">A</text><text x="25" y="151" fill="currentColor">B</text><text x="115" y="127" fill="currentColor">0</text><text x="115" y="151" fill="currentColor">1</text>
<line x1="40" y1="123" x2="100" y2="147" class="s-amber" stroke-width="2"/><line x1="40" y1="147" x2="100" y2="123" class="s-amber" stroke-width="2"/>
<text x="70" y="176" class="t-amber">cross</text>
</g>
<g stroke-width="1.5">
<line x1="200" y1="160" x2="320" y2="160" class="s-gray"/><line x1="200" y1="60" x2="320" y2="60" class="s-gray"/><line x1="200" y1="60" x2="200" y2="160" class="s-gray"/><line x1="320" y1="60" x2="320" y2="160" class="s-gray"/>
<line x1="250" y1="120" x2="370" y2="120" class="s-gray"/><line x1="250" y1="20" x2="370" y2="20" class="s-gray"/><line x1="250" y1="20" x2="250" y2="120" class="s-gray"/><line x1="370" y1="20" x2="370" y2="120" class="s-gray"/>
<line x1="200" y1="160" x2="250" y2="120" class="s-gray"/><line x1="320" y1="160" x2="370" y2="120" class="s-gray"/><line x1="200" y1="60" x2="250" y2="20" class="s-gray"/><line x1="320" y1="60" x2="370" y2="20" class="s-gray"/>
</g>
<line x1="200" y1="60" x2="320" y2="60" class="s-red" stroke-width="3"/><line x1="320" y1="60" x2="320" y2="160" class="s-red" stroke-width="3"/><line x1="320" y1="160" x2="370" y2="120" class="s-red" stroke-width="3"/>
<g font-size="11" text-anchor="middle">
<circle cx="200" cy="160" r="5" class="d-blue"/><text x="200" y="180" class="t-blue">000</text>
<circle cx="320" cy="160" r="5" class="d-blue"/><text x="320" y="180" class="t-blue">001</text>
<circle cx="200" cy="60" r="5" class="d-red"/><text x="180" y="56" class="t-red">010</text>
<circle cx="320" cy="60" r="5" class="d-blue"/><text x="342" y="74" class="t-blue">011</text>
<circle cx="250" cy="120" r="5" class="d-blue"/><text x="240" y="138" class="t-blue">100</text>
<circle cx="370" cy="120" r="5" class="d-red"/><text x="395" y="124" class="t-red">101</text>
<circle cx="250" cy="20" r="5" class="d-blue"/><text x="230" y="16" class="t-blue">110</text>
<circle cx="370" cy="20" r="5" class="d-blue"/><text x="395" y="24" class="t-blue">111</text>
</g>
<text x="290" y="203" font-size="10" text-anchor="middle" class="t-mute">route 010 to 101: XOR = 111, 3 hops (one bit per hop)</text>
</svg>
<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">In a 4-dimensional hypercube, list the neighbours of node 0101 and find a shortest route from 0101 to 1110.</p>
<p class="sol">Solution</p>
<ol><li>Neighbours differ in one bit: 0100, 0111, 0001, 1101.</li>
<li>$0101 \oplus 1110 = 1011$: three 1 bits, so the shortest path is 3 hops.</li>
<li>Flip the differing bits from the right: 0101 &rarr; 0100 (bit 0) &rarr; 0110 (bit 1) &rarr; 1110 (bit 3).</li></ol>
<p class="ans">Answer: neighbours 0100, 0111, 0001, 1101; route 0101 &rarr; 0100 &rarr; 0110 &rarr; 1110 (3 hops).</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">In an 8&times;8 omega network, how many 2&times;2 switches are there, and how is a message routed from input 2 to output 5?</p>
<p class="sol">Solution</p>
<ol><li>Stages $= \log_2 8 = 3$; switches per stage $= 8/2 = 4$; total 12.</li>
<li>Destination 5 = 101. Stage 1 uses the MSB 1: take the lower output. Stage 2 uses 0: upper output. Stage 3 uses 1: lower output.</li>
<li>The source address does not matter for destination-tag routing; it only determines which switch the message enters first.</li></ol>
<p class="ans">Answer: 12 switches; settings lower, upper, lower (bits 1, 0, 1 of the destination).</p></div>

<h3>Step through: routing input 2 to output 5 in an 8x8 omega network</h3>
<p>Before every stage the lines pass through a <b>perfect shuffle</b> (rotate the 3-bit line number left by one). Switches are numbered 0 to 3 from the top; switch $s$ joins lines $2s$ and $2s+1$. The destination 5 = 101 is used one bit per stage, MSB first (0 = upper output, 1 = lower output).</p>
<div class="steps">
<div class="st">Start at input line 2 = 010.</div>
<div class="st">Stage 1: shuffle 010 to 100 = line 4: switch 2, upper input. Destination bit 1: lower output, line 101 = 5. Switch 2 is set to <b>cross</b>.</div>
<div class="st">Stage 2: shuffle 101 to 011 = line 3: switch 1, lower input. Destination bit 0: upper output, line 010 = 2. Switch 1 is set to <b>cross</b>.</div>
<div class="st">Stage 3: shuffle 010 to 100 = line 4: switch 2, upper input. Destination bit 1: lower output, line 101 = <b>output 5</b>. Switch 2 is set to <b>cross</b>.</div>
<div class="st">Done: 3 stages, one switch per stage. Blocking example: at the same time, input 0 to output 0 and input 4 to output 1 both arrive at stage-1 switch 0 and both need its upper output (destination MSB 0): one of them must wait.</div>
</div>
<h2>Comparing interconnection networks</h2>
<div class="tw"><table><tr><th class="l">Network</th><th class="l">Structure</th><th class="l">Notes</th></tr>
<tr><td class="l">Single bus</td><td class="l">All processors and memories share one bus</td><td class="l">Cheap, simple; bandwidth limits it to a small number of processors</td></tr>
<tr><td class="l">Crossbar</td><td class="l">A switch at every crossing of $n$ processor lines and $k$ memory lines ($n\times k$ switches)</td><td class="l">Non-blocking (any processor to any free memory at once); cost grows as $n^2$</td></tr>
<tr><td class="l">Multistage (e.g. omega / shuffle)</td><td class="l">$\log_2 n$ stages of $n/2$ two-by-two switches</td><td class="l">Much cheaper than crossbar; can block when two paths need the same link</td></tr>
<tr><td class="l">Hypercube</td><td class="l">$2^d$ nodes, each linked to $d$ neighbours whose binary labels differ in one bit</td><td class="l">Diameter $d$; $d\,2^{d-1}$ links</td></tr>
<tr><td class="l">Mesh / torus</td><td class="l">2-D grid; torus adds wrap-around links</td><td class="l">$\sqrt{N}\times\sqrt{N}$ mesh diameter $2(\sqrt{N}-1)$</td></tr>
<tr><td class="l">Ring, tree</td><td class="l">Nodes in a loop, or a hierarchy of switches</td><td class="l">Simple; ring diameter $N/2$</td></tr></table></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">Compare networks for 16 processors: switches in a $16\times16$ crossbar and in an omega network, and diameter and link count of a hypercube and a $4\times4$ mesh.</p>
<p class="sol">Solution</p>
<ol><li>Crossbar: $16\times16 = 256$ crosspoint switches.</li>
<li>Omega: $\log_2 16 = 4$ stages × $16/2 = 8$ switches = 32 two-by-two switches.</li>
<li>Hypercube: $d = 4$; diameter 4; links $= 4\times2^3 = 32$.</li>
<li>$4\times4$ mesh: diameter $2(4-1) = 6$; links $= 2\times4\times3 = 24$.</li></ol>
<p class="ans">Answer: 256 vs 32 switches; hypercube diameter 4 with 32 links; mesh diameter 6 with 24 links.</p></div>

<div class="wex"><p class="lab">Worked example 5 (cost comparison)</p>
<p class="q">A system has 8 CPUs and 4 memory modules. How many crosspoints does a crossbar need? How many ports must each module have in a multiport memory? How many bus connections does a common bus need?</p>
<p class="sol">Solution</p>
<ol><li>Crossbar: $8\times4 = 32$ crosspoint switches, each with its own control logic.</li>
<li>Multiport memory: each module needs 8 ports (one per CPU); $4\times8 = 32$ ports in all, and 8 separate buses.</li>
<li>Common bus: one bus, 12 connections (8 CPUs + 4 modules), but only one transfer at a time.</li></ol>
<p class="ans">Answer: 32 crosspoints; 8 ports per module; 1 shared bus. Cost and parallelism both rise from bus to multiport/crossbar.</p></div>

<div class="reveal"><button type="button" class="btn">Try it first: 5-cube</button><div hidden>
<p>A hypercube has 32 processors. Find the dimension, the links per node, the total links and the maximum hops between two nodes.</p>
<p>$32 = 2^5$, so $n = 5$; 5 links per node; total $5\times2^4 = 80$ links; maximum distance 5 hops (e.g. 00000 to 11111).</p></div></div>
<h2>Memory organization in multiprocessors</h2>
<ul><li><b>Interleaved memory modules</b>: consecutive addresses are spread over several modules (low-order address bits select the module), so several processors, or several words of one cache block, can be accessed in parallel.</li>
<li><b>Local and global memory</b>: in NUMA systems each processor's local module is part of one global address space; placing a task's data in its local module cuts network traffic.</li>
<li><b>Caches in each processor</b>: they reduce traffic on the shared network, but create the <b>cache-coherence problem</b>: several caches may hold copies of the same block, and a write by one processor makes the others stale.</li></ul>
<div class="box"><p class="t">Keeping caches coherent</p>
<ul><li><b>Write-through with invalidation</b>: every write goes to memory and is seen on the bus; other caches holding the block invalidate their copy.</li>
<li><b>Write-through with update</b>: other caches update their copy with the new value instead.</li>
<li><b>Write-back with snooping</b>: each cache controller "snoops" on the bus. A processor that wants to write first broadcasts an invalidation, becoming the only (dirty) owner; when another processor later asks for the block, the owner supplies it (or writes it back first).</li>
<li><b>Directory-based</b> schemes (for networks without a shared bus) keep, for each memory block, a record of which caches hold copies, and send invalidations only to them.</li></ul></div>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">Processors P1 and P2 both have variable X = 5 in their caches. P1 executes X = X + 3. Explain what P2 reads next (a) with no coherence mechanism, (b) with write-through and invalidation, (c) with write-back and snooping.</p>
<p class="sol">Solution</p>
<ol><li>(a) P1's cache (and perhaps memory) holds 8, but P2's cache still holds 5: P2 reads the stale value 5. This is the coherence problem.</li>
<li>(b) P1 writes 8 to its cache and to memory; P2's cache sees the write on the bus and invalidates X. P2's next read misses and fetches 8 from memory.</li>
<li>(c) P1 broadcasts an invalidation before writing, keeps the only (dirty) copy 8. P2's read misses; P1's controller snoops the request and supplies 8 (memory is updated as well).</li></ol>
<p class="ans">Answer: 5 (wrong) without coherence; 8 with either coherence scheme.</p></div>

<div class="tool"><p class="tt">Hypercube router <span>dimension 1 to 8, node numbers in binary</span></p>
<div class="row"><label>Dimension n <input data-x="d" type="number" value="4" min="1" max="8"></label>
<label>Source <input data-x="s" type="text" value="0101" size="9"></label>
<label>Destination <input data-x="t" type="text" value="1110" size="9"></label>
<button class="btn" data-x="go" type="button">Route</button></div>
<div class="out" data-x="out"></div></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Calling a pipelined uniprocessor SIMD. Pipelining overlaps one instruction stream: it is still SISD.</li>
<li>Confusing UMA and NUMA: in NUMA, access time depends on where the memory is.</li>
<li>Saying a crossbar can serve two CPUs that want the <b>same</b> module at once. It is non-blocking only for different modules.</li>
<li>Counting hypercube links as $n\,2^n$. Each link joins two nodes, so there are $n\,2^{n-1}$.</li>
</ul></div>
<div class="tw"><table><tr><th class="l">Structure (slides)</th><th class="l">Simultaneous transfers</th><th class="l">Cost</th><th class="l">Conflict handling</th></tr>
<tr><td class="l">Time-shared bus</td><td class="l r">one</td><td class="l g">lowest</td><td class="l">bus controller priority</td></tr>
<tr><td class="l">Multiport memory</td><td class="l g">many (different modules)</td><td class="l r">high: buses + ports</td><td class="l">port priority inside module</td></tr>
<tr><td class="l">Crossbar</td><td class="l g">many (different modules)</td><td class="l r">high: n x m crosspoints</td><td class="l">crosspoint control logic</td></tr>
<tr><td class="l">Multistage (omega)</td><td class="l y">many, may block</td><td class="l y">medium: (n/2) log2 n switches</td><td class="l">one path waits</td></tr>
<tr><td class="l">Hypercube</td><td class="l g">many, multiple paths</td><td class="l y">n links per node</td><td class="l">alternative routes</td></tr></table></div>
<div class="box tip"><p class="t">Exam tip</p><p>For the "interconnection structures" 10-marker, draw each structure (bus, multiport 4x4, crossbar 4x4, 2x2 switch + 8x8 omega, 3-cube) and give two advantages and two disadvantages each. The diagrams carry half the marks.</p></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">SIMD</div><div class="bk">One control unit, many PEs, same instruction on different data (array/vector processors).</div></div>
<div class="flip"><div class="fr">MIMD</div><div class="bk">Many complete processors, each with its own program and data (multicore, clusters).</div></div>
<div class="flip"><div class="fr">Bus conflict</div><div class="bk">Two processors want the shared bus at once; the bus controller decides by priority.</div></div>
<div class="flip"><div class="fr">Crossbar crosspoints</div><div class="bk">$n\times m$ for $n$ CPUs and $m$ modules.</div></div>
<div class="flip"><div class="fr">2x2 switch states</div><div class="bk">Straight (A to 0, B to 1) and cross (A to 1, B to 0).</div></div>
<div class="flip"><div class="fr">Omega network size</div><div class="bk">$\log_2 n$ stages of $n/2$ switches.</div></div>
<div class="flip"><div class="fr">Hypercube neighbours</div><div class="bk">Addresses differing in exactly one bit; $n$ per node; $n2^{n-1}$ links.</div></div>
<div class="flip"><div class="fr">Cache coherence</div><div class="bk">Copies of a block in several caches go stale after one processor writes; fixed by invalidate/update snooping or directories.</div></div>
</div>
`,
  quiz: [
    {q: 'An array processor in which one control unit broadcasts each instruction to 64 processing elements is', o: ['SISD', 'SIMD', 'MISD', 'MIMD'], a: 1, w: 'Single instruction stream, multiple data streams. MIMD would need 64 independent instruction streams; SISD has one data stream.'},
    {q: 'Multicore processors running different threads are', o: ['SISD', 'SIMD', 'MISD', 'MIMD'], a: 3, w: 'Multiple instruction streams on multiple data streams. SIMD has only one instruction stream.'},
    {q: 'Number of 2x2 switches in an omega network for 8 processors', o: ['8', '12', '24', '64'], a: 1, w: String.raw`$\log_2 8 = 3$ stages x 4 = 12. 64 is the crossbar count; 24 counts switch ports.`},
    {q: 'In a hypercube, two nodes are directly linked when their addresses', o: ['Are consecutive numbers', 'Differ in exactly one bit', 'Have the same parity', 'Differ in the MSB only'], a: 1, w: 'Each link changes one address bit. 011 and 100 are consecutive but differ in 3 bits.'},
    {q: 'Which structure gives each memory module one port per CPU?', o: ['Time-shared bus', 'Multiport memory', 'Hypercube', 'Token ring'], a: 1, w: 'Multiport memory: separate bus from every CPU to every module. The bus is shared; hypercube and token ring are processor networks.'},
    {q: 'In NUMA multiprocessors,', o: ['All memory has equal access time', 'Local memory is faster than remote memory', 'There is no shared address space', 'Only one processor can access memory'], a: 1, w: 'Non-uniform: access time depends on location. Equal time is UMA; no shared address space is a multicomputer.'},
    {q: 'With write-through and invalidation, when P1 writes block X, other caches holding X', o: ['Update X', 'Invalidate X', 'Write X back', 'Ignore the write'], a: 1, w: 'Their copies are marked invalid, so the next read misses and fetches the new value. Updating is the alternative "update" protocol.'},
    {q: 'According to your slides, a bus conflict is resolved by', o: ['The memory module', 'A bus controller that sets priority', 'The crosspoint switch', 'The operating system scheduler'], a: 1, w: 'The bus controller decides which processor gets the bus first. Crosspoints belong to a crossbar.'},
    {q: 'A crossbar connecting 16 CPUs to 16 memory modules needs', o: ['32 switches', '64 switches', '256 switches', '16 switches'], a: 2, w: String.raw`$16\times16 = 256$ crosspoints. 32 is the omega count.`},
    {q: 'A 2x2 switch in the cross state connects', o: ['A to 0, B to 1', 'A to 1, B to 0', 'A to both outputs', 'Nothing'], a: 1, w: 'Cross: A to 1, B to 0. Straight is A to 0, B to 1.'},
    {q: 'Number of links in a 4-dimensional hypercube', o: ['16', '32', '64', '8'], a: 1, w: String.raw`$n2^{n-1} = 4\times8 = 32$. 64 double counts each link; 16 is the node count.`},
    {q: 'Shortest path from 0110 to 1011 in a 4-cube', o: ['2 hops', '3 hops', '4 hops', '1 hop'], a: 1, w: '0110 XOR 1011 = 1101: three 1 bits, so 3 hops.'},
    {q: 'The main disadvantage of multiport memory is', o: ['Only one transfer at a time', 'Expensive buses and complex control logic', 'It cannot resolve conflicts', 'It needs a hypercube'], a: 1, w: 'Your slides: expensive, many wires, complex logic. One-transfer-at-a-time is the bus\'s problem.'},
    {q: 'A pipelined uniprocessor is classified (Flynn) as', o: ['SISD', 'SIMD', 'MISD', 'MIMD'], a: 0, w: 'Still one instruction stream and one data stream; pipelining only overlaps the steps.'}
  ],
  exam: [
    {q: 'Explain Flynn\'s classification of computer organisations with neat diagrams and examples. Distinguish UMA, NUMA and distributed-memory multiprocessors.', m: 10, ans: String.raw`<p>Flynn classifies by instruction and data streams.</p>
<ul><li>SISD: one CU, one PU, one memory; uniprocessor (pipelined or not).</li>
<li>SIMD: one CU broadcasting to many PEs, each with local data; array/vector processors; suits matrix and image work.</li>
<li>MISD: several instruction streams on one data stream; rare (fault-tolerant voting).</li>
<li>MIMD: many independent processors, each with its own program and data; multicores, multiprocessors, clusters.</li></ul>
<p>Diagrams: SIMD broadcast; MIMD processors joined by an interconnection network to memory modules.</p>
<p>UMA: all memory modules equally distant through one network. NUMA: memory attached to each processor, remote access slower, single address space. Distributed memory: private memory per node, message passing (multicomputer).</p>
<p>Marks: four classes with diagrams 6, UMA/NUMA/distributed 4.</p>`},
    {q: 'Describe the time-shared common bus, multiport memory, crossbar switch and multistage switching network used to connect processors and memory. Give the advantages and disadvantages of each.', m: 10, ans: String.raw`<p><b>Time-shared common bus</b>: one bus, one transfer at a time, bus controller resolves conflicts by priority. Simple and cheap; slow for many processors.</p>
<p><b>Multiport memory</b>: each module has a port per CPU and a bus from every CPU; internal logic resolves conflicts by port priority. High transfer rate; expensive wiring and control logic.</p>
<p><b>Crossbar</b>: $n\times m$ crosspoints, each a switch with control logic; any CPU to any free module simultaneously. Fast, non-blocking for distinct modules; cost grows as $n\times m$.</p>
<p><b>Multistage</b>: 2&times;2 switches (straight/cross) in $\log_2 n$ stages (omega); destination-bit routing. Far fewer switches than crossbar; may block when two paths need the same link.</p>
<p>Optionally hypercube: $2^n$ nodes, links between addresses differing in one bit, path length = number of differing bits.</p>`},
    {q: 'What is the cache-coherence problem in shared-memory multiprocessors? Explain write-through (invalidate and update), write-back snooping and directory-based solutions with an example.', m: 8, ans: String.raw`<p>Problem: several caches hold copies of a block; when one processor writes, other copies become stale, so processors may read different values of the same variable.</p>
<p>Example: X = 5 cached by P1 and P2; P1 writes 8; without coherence P2 reads 5.</p>
<p>Write-through + invalidate: writes go to memory on the bus; snooping caches invalidate their copies. Write-through + update: they update their copies. Write-back + snooping: writer broadcasts invalidation and becomes sole dirty owner; it supplies the block on a later request. Directory: per-block record of sharers; invalidations sent point-to-point (scales to networks without a bus).</p>`},
    {q: 'Draw a 3-dimensional hypercube and label the nodes. List the neighbours of node 010, give a shortest route from 010 to 101, and state the number of nodes, links per node, total links and diameter for an n-cube. Evaluate them for n = 5.', m: 8, ans: String.raw`<p><b>Diagram (2 marks)</b>: cube with corners 000 to 111; edges join labels differing in one bit.</p>
<p><b>Neighbours (1 mark)</b>: 011, 000, 110.</p>
<p><b>Route (2 marks)</b>: $010 \oplus 101 = 111$, 3 hops: 010, 011, 001, 101 (flip bit 0, bit 1, bit 2).</p>
<p><b>Formulas (2 marks)</b>: $2^n$ nodes, $n$ links per node, $n2^{n-1}$ links, diameter $n$.</p>
<p><b>n = 5 (1 mark)</b>: 32 nodes, 5 links each, 80 links, diameter 5.</p>`},
    {q: 'Explain the 2x2 switch and the multistage (omega) switching network. For an 8x8 omega network, find the number of switches, trace the route from input 2 to output 5, and show a pair of requests that block.', m: 10, ans: String.raw`<p><b>2x2 switch (2 marks)</b>: inputs A, B, outputs 0, 1; straight (A to 0, B to 1) or cross (A to 1, B to 0) set by a control signal.</p>
<p><b>Network (2 marks)</b>: $\log_2 8 = 3$ stages of 4 switches = 12 switches, perfect shuffle before each stage; far fewer than the 64 crosspoints of a crossbar.</p>
<p><b>Route (4 marks)</b>: destination 101, one bit per stage (0 upper, 1 lower). Stage 1: line 2 shuffles to 4, switch 2 upper input, bit 1, lower output (cross), line 5. Stage 2: shuffle to 3, switch 1 lower input, bit 0, upper output (cross), line 2. Stage 3: shuffle to 4, switch 2 upper input, bit 1, lower output (cross), output 5.</p>
<p><b>Blocking (2 marks)</b>: input 0 to output 0 and input 4 to output 1 both enter stage-1 switch 0 and both need its upper output; one must wait.</p>`},
    {q: 'Compare the time-shared common bus, multiport memory and crossbar switch on cost, number of simultaneous transfers, conflict resolution and suitability for large systems.', m: 6, ans: String.raw`<div class="tw"><table><tr><th class="l">Point</th><th class="l">Common bus</th><th class="l">Multiport memory</th><th class="l">Crossbar</th></tr>
<tr><td class="l">Cost</td><td class="l">lowest</td><td class="l">high (buses, ports)</td><td class="l">high ($n\times m$ crosspoints)</td></tr>
<tr><td class="l">Transfers at once</td><td class="l">one</td><td class="l">one per module</td><td class="l">one per module</td></tr>
<tr><td class="l">Conflicts</td><td class="l">bus controller priority</td><td class="l">fixed port priority in module</td><td class="l">crosspoint control logic</td></tr>
<tr><td class="l">Large systems</td><td class="l">poor (bottleneck)</td><td class="l">limited by ports</td><td class="l">costly as $n^2$</td></tr></table></div>`},
    {q: 'Classify each by Flynn\'s taxonomy with a reason: (a) a single-core pipelined CPU; (b) a GPU executing one instruction on 32 data items; (c) a 16-core server running different programs; (d) three units computing on the same sensor reading and voting.', m: 4, ans: String.raw`<p>(a) SISD: one instruction stream, one data stream (pipelining only overlaps steps). (b) SIMD: one instruction, many data. (c) MIMD: independent instruction and data streams. (d) MISD: several instruction streams on a single data stream (fault-tolerant voting). 1 mark each.</p>`}
  ],
  init: function (root) {
    var btn = root.querySelector('[data-x="go"]');
    var out = root.querySelector('[data-x="out"]');
    if (!btn || !out) return;
    btn.addEventListener('click', function () {
      var n = parseInt(root.querySelector('[data-x="d"]').value, 10);
      var a = root.querySelector('[data-x="s"]').value.trim();
      var b = root.querySelector('[data-x="t"]').value.trim();
      if (!(n >= 1 && n <= 8) || !/^[01]+$/.test(a) || !/^[01]+$/.test(b) || a.length > n || b.length > n) {
        out.textContent = 'Enter n from 1 to 8 and binary node numbers with at most n bits.';
        return;
      }
      var s = parseInt(a, 2), t = parseInt(b, 2), cur = s, path = [], i;
      function bin(v) { var x = v.toString(2); while (x.length < n) x = '0' + x; return x; }
      var nb = [];
      for (i = 0; i < n; i++) nb.push(bin(s ^ (1 << i)));
      path.push(bin(cur));
      for (i = 0; i < n; i++) { if (((s ^ t) >> i) & 1) { cur = cur ^ (1 << i); path.push(bin(cur)); } }
      out.textContent = 'XOR = ' + bin(s ^ t) + ', hops = ' + (path.length - 1) + '. Route: ' + path.join(' -> ') + '. Neighbours of ' + bin(s) + ': ' + nb.join(', ') + '. Nodes in the cube: ' + Math.pow(2, n) + ', links: ' + (n * Math.pow(2, n - 1)) + '.';
    });
  }
});

COURSE.lessons.push({
  id: 'm5-9',
  mod: 5,
  title: 'Multicomputers and performance considerations',
  min: 50,
  hy: true,
  html: String.raw`
<p class="lead">A multicomputer is many complete computers that share nothing and cooperate by sending messages. The syllabus ends with performance considerations: how much faster many processors (and a well-organised memory) really make a program.</p>

<h2>What is a multicomputer?</h2>
<div class="box def"><p class="t">Definition (your slides)</p>
<p>A system of many independent computers, called <b>processing elements (PEs)</b> or nodes, each with its own processor, memory and I/O. Memory is not shared, so it is a <b>distributed-memory</b> system, also called <b>NORMA</b> (no remote memory access). The nodes are loosely coupled and communicate by <b>message passing</b> over an interconnection network.</p></div>
<svg viewBox="0 0 460 190" class="fig" role="img" aria-label="Multicomputer structure: four nodes, each a complete computer with processor P, private memory M and I/O, connected only through a message-passing interconnection network.">
<g font-size="11" text-anchor="middle">
<rect x="10" y="10" width="100" height="80" rx="8" class="s-blue f-blue" stroke-width="2"/><text x="60" y="26" class="t-blue">Node 1 (PE)</text>
<rect x="20" y="34" width="36" height="22" class="s-red f-red"/><text x="38" y="49" class="t-red">P</text><rect x="64" y="34" width="36" height="22" class="s-amber f-amber"/><text x="82" y="49" class="t-amber">M</text><rect x="38" y="62" width="44" height="20" class="s-gray f-gray"/><text x="60" y="76" fill="currentColor">I/O</text>
<rect x="125" y="10" width="100" height="80" rx="8" class="s-blue f-blue" stroke-width="2"/><text x="175" y="26" class="t-blue">Node 2</text>
<rect x="135" y="34" width="36" height="22" class="s-red f-red"/><text x="153" y="49" class="t-red">P</text><rect x="179" y="34" width="36" height="22" class="s-amber f-amber"/><text x="197" y="49" class="t-amber">M</text><rect x="153" y="62" width="44" height="20" class="s-gray f-gray"/><text x="175" y="76" fill="currentColor">I/O</text>
<rect x="240" y="10" width="100" height="80" rx="8" class="s-blue f-blue" stroke-width="2"/><text x="290" y="26" class="t-blue">Node 3</text>
<rect x="250" y="34" width="36" height="22" class="s-red f-red"/><text x="268" y="49" class="t-red">P</text><rect x="294" y="34" width="36" height="22" class="s-amber f-amber"/><text x="312" y="49" class="t-amber">M</text><rect x="268" y="62" width="44" height="20" class="s-gray f-gray"/><text x="290" y="76" fill="currentColor">I/O</text>
<rect x="355" y="10" width="100" height="80" rx="8" class="s-blue f-blue" stroke-width="2"/><text x="405" y="26" class="t-blue">Node N</text>
<rect x="365" y="34" width="36" height="22" class="s-red f-red"/><text x="383" y="49" class="t-red">P</text><rect x="409" y="34" width="36" height="22" class="s-amber f-amber"/><text x="427" y="49" class="t-amber">M</text><rect x="383" y="62" width="44" height="20" class="s-gray f-gray"/><text x="405" y="76" fill="currentColor">I/O</text>
<rect x="40" y="125" width="380" height="34" rx="8" class="s-green f-green" stroke-width="2"/><text x="230" y="146" class="t-green">Message-passing interconnection network (mesh, ring, torus, hypercube)</text>
<text x="230" y="182" class="t-mute">no shared memory (NORMA): data moves only as messages</text>
</g>
<line x1="60" y1="90" x2="60" y2="125" class="s-green" stroke-width="2"/><line x1="175" y1="90" x2="175" y2="125" class="s-green" stroke-width="2"/><line x1="290" y1="90" x2="290" y2="125" class="s-green" stroke-width="2"/><line x1="405" y1="90" x2="405" y2="125" class="s-green" stroke-width="2"/>
</svg>
<ul><li><b>Topologies</b>: mesh, ring, torus, hypercube and others, giving point-to-point links between nodes.</li>
<li><b>Advantages</b>: scalable and flexible (add more nodes easily); reliable (one failed node does not stop the others).</li>
<li><b>Disadvantage</b>: harder to program, because data must be moved explicitly with send and receive operations instead of shared variables.</li>
<li>Messages are sent much less often than shared-memory accesses, so a simpler, cheaper network (even a LAN) is enough.</li></ul>
<div class="tw"><table><tr><th class="l">Feature</th><th class="l">Shared-memory multiprocessor</th><th class="l">Multicomputer</th></tr>
<tr><td class="l">Memory</td><td class="l">One shared address space (UMA or NUMA)</td><td class="l">Private memory per node (NORMA)</td></tr>
<tr><td class="l">Communication</td><td class="l">Loads and stores to shared variables</td><td class="l">Explicit messages</td></tr>
<tr><td class="l">Coupling</td><td class="l">Tightly coupled</td><td class="l">Loosely coupled</td></tr>
<tr><td class="l">Main problem</td><td class="l">Cache coherence, memory contention</td><td class="l">Message latency, programming effort</td></tr>
<tr><td class="l">Scalability</td><td class="l">Tens of processors (bus) to hundreds (NUMA)</td><td class="l">Hundreds to thousands of nodes</td></tr></table></div>

<h2>Networks for multicomputers</h2>
<ul><li><b>LAN</b>: small area, distances up to a few kilometres; usually bus or ring topology over twisted pair, coaxial cable or optical fibre, at tens to hundreds of megabits per second; only one packet at a time on the shared path.</li>
<li><b>WAN</b> (long-haul): distances up to thousands of kilometres.</li>
<li><b>Ethernet bus, CSMA/CD</b> (carrier sense multiple access with collision detection): a node listens and transmits only when the bus is idle; if two transmit together, both detect the collision, stop, and retry after a random delay. Modern switched full-duplex Ethernet (star or point-to-point) no longer needs CSMA/CD, though it is still supported.</li>
<li><b>Token ring</b>: a short message, the <b>token</b>, circulates round the ring; holding the token is permission to transmit. A node with nothing to send passes it on at once; a node with data keeps the token and sends its packet, which travels round the ring, is copied by the destination as it passes, and is removed when it returns to the source.</li>
<li><b>Network of workstations (NOW)</b>: ordinary workstations joined by a fast network into a cluster that acts as a distributed supercomputer.</li></ul>
<svg viewBox="0 0 460 190" class="fig" role="img" aria-label="Token ring: six nodes on a ring; the token circulates clockwise. Node A holds the token and sends a packet to node D; D copies the packet as it passes; the packet returns to A, which removes it and releases the token.">
<defs><marker id="m59a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="currentColor"/></marker></defs>
<circle cx="130" cy="95" r="70" fill="none" class="s-purple" stroke-width="3"/>
<g font-size="11" text-anchor="middle">
<circle cx="130" cy="25" r="13" class="s-red f-red" stroke-width="2"/><text x="130" y="29" class="t-red">A</text>
<circle cx="191" cy="60" r="13" class="s-blue f-blue"/><text x="191" y="64" class="t-blue">B</text>
<circle cx="191" cy="130" r="13" class="s-blue f-blue"/><text x="191" y="134" class="t-blue">C</text>
<circle cx="130" cy="165" r="13" class="s-green f-green" stroke-width="2"/><text x="130" y="169" class="t-green">D</text>
<circle cx="69" cy="130" r="13" class="s-blue f-blue"/><text x="69" y="134" class="t-blue">E</text>
<circle cx="69" cy="60" r="13" class="s-blue f-blue"/><text x="69" y="64" class="t-blue">F</text>
</g>
<path d="M150 22 Q 175 28 182 44" fill="none" class="s-red" stroke-width="2" marker-end="url(#m59a)"/>
<text x="250" y="40" font-size="11" class="t-red">1. A holds the token: may transmit</text>
<text x="250" y="65" font-size="11" class="t-blue">2. packet travels round: B, C pass it on</text>
<text x="250" y="90" font-size="11" class="t-green">3. D (destination) copies it as it passes</text>
<text x="250" y="115" font-size="11" class="t-red">4. back at A: removed (discarded)</text>
<text x="250" y="140" font-size="11" class="t-purple">5. A releases the token downstream</text>
<text x="250" y="168" font-size="10" class="t-mute">no collisions: only the token holder sends</text>
</svg>
<h3>Step through: one CSMA/CD transmission on a shared Ethernet bus</h3>
<div class="steps">
<div class="st">1. Carrier sense: the node listens; if the bus is busy it waits until it is idle.</div>
<div class="st">2. Multiple access: when idle, it starts sending. Another node may have sensed the same idle bus and also started.</div>
<div class="st">3. Collision detection: while sending, each node compares what is on the bus with what it sent. A mismatch means a collision.</div>
<div class="st">4. Both nodes stop (sending a short jam signal) and each waits a <b>random</b> back-off time, so they are unlikely to collide again.</div>
<div class="st">5. They retry from step 1. Modern switched, full-duplex Ethernet has no shared bus, so collisions (and CSMA/CD) no longer arise.</div>
</div>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">A node sends a 1 KB (8192-bit) message to another node over a 100 Mb/s link. The fixed start-up latency (software and network) is 20 microseconds. How long does the message take, and what fraction of that is latency?</p>
<p class="sol">Solution</p>
<ol><li>Transmission time $= 8192 / (100\times10^6) = 81.92\,\mu s$.</li>
<li>Total $= 20 + 81.92 = 101.92\,\mu s$.</li>
<li>Latency fraction $= 20/101.92 \approx 19.6\%$.</li></ol>
<p class="ans">Answer: about 102 microseconds, of which about 20% is start-up latency; this is why multicomputer programs send few, large messages.</p></div>

<h2>Performance considerations</h2>
<div class="box formula"><p class="t">Speedup, efficiency and Amdahl's law</p>
<p>With $T_1$ the time on one processor and $T_p$ the time on $p$ processors:</p>
$$S(p) = \frac{T_1}{T_p} \qquad E(p) = \frac{S(p)}{p}$$
<p>If a fraction $f$ of the work is inherently serial and the rest divides perfectly:</p>
$$S(p) = \frac{1}{f + \dfrac{1-f}{p}} \quad\le\quad \frac{1}{f}$$
<p>Communication and synchronisation add overhead time to $T_p$, lowering the speedup further.</p></div>
<svg viewBox="0 0 460 210" class="fig" role="img" aria-label="Amdahl's law: speedup versus number of processors from 1 to 64 on a doubling scale. Ideal speedup rises as p. With serial fraction 5 percent speedup reaches 15.4 at 64 processors, approaching 20; with 10 percent it reaches 8.8, approaching 10; with 20 percent it reaches 4.7, approaching 5.">
<line x1="60" y1="180" x2="440" y2="180" stroke="currentColor"/><line x1="60" y1="15" x2="60" y2="180" stroke="currentColor"/>
<g font-size="10" class="t-mute" text-anchor="end"><text x="54" y="183">0</text><text x="54" y="143">5</text><text x="54" y="103">10</text><text x="54" y="63">15</text><text x="54" y="23">20</text></g>
<g font-size="10" text-anchor="middle" fill="currentColor"><text x="60" y="195">1</text><text x="120" y="195">2</text><text x="180" y="195">4</text><text x="240" y="195">8</text><text x="300" y="195">16</text><text x="360" y="195">32</text><text x="420" y="195">64</text></g>
<text x="250" y="208" font-size="10" text-anchor="middle" class="t-mute">processors p</text>
<line x1="60" y1="20" x2="440" y2="20" class="s-green" stroke-dasharray="3 4"/><line x1="60" y1="100" x2="440" y2="100" class="s-amber" stroke-dasharray="3 4"/><line x1="60" y1="140" x2="440" y2="140" class="s-red" stroke-dasharray="3 4"/>
<polyline points="60,172 120,164 180,148 240,116 300,52 319,20" fill="none" class="s-gray" stroke-width="2" stroke-dasharray="6 3"/>
<polyline points="60,172 120,164.8 180,152.2 240,132.6 300,106.9 360,79.6 420,56.6" fill="none" class="s-green" stroke-width="2.5"/>
<polyline points="60,172 120,165.5 180,155.4 240,142.4 300,128.8 360,117.6 420,109.9" fill="none" class="s-amber" stroke-width="2.5"/>
<polyline points="60,172 120,166.7 180,160 240,153.3 300,148 360,144.4 420,142.4" fill="none" class="s-red" stroke-width="2.5"/>
<text x="325" y="35" font-size="10" class="t-mute">ideal S = p</text>
<text x="380" y="50" font-size="11" class="t-green">f = 0.05</text><text x="380" y="122" font-size="11" class="t-amber">f = 0.10</text><text x="380" y="160" font-size="11" class="t-red">f = 0.20</text>
<text x="70" y="15" font-size="10" class="t-green">limits 1/f = 20, 10, 5 (dashed)</text>
</svg>
<ul><li><b>Load balance</b>: the slowest processor sets the finishing time; work must be divided evenly.</li>
<li><b>Communication overhead</b>: shared-memory contention and coherence traffic, or message latency in multicomputers.</li>
<li><b>Granularity</b>: large independent tasks (coarse grain) suit multicomputers; fine-grain sharing needs tightly coupled shared memory.</li>
<li><b>Memory side</b>: hit rate and miss penalty dominate average access time; interleaving reduces the miss penalty; write buffers, prefetching and lockup-free caches hide memory delays.</li></ul>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">10% of a program is serial. Find the speedup and efficiency on 8 processors, and the maximum speedup with unlimited processors.</p>
<p class="sol">Solution</p>
<ol><li>$S(8) = \dfrac{1}{0.1 + 0.9/8} = \dfrac{1}{0.2125} \approx 4.71$.</li>
<li>$E = 4.71/8 \approx 0.59$ (59%).</li>
<li>Limit $= 1/f = 1/0.1 = 10$.</li></ol>
<p class="ans">Answer: speedup 4.71, efficiency 59%, never more than 10 however many processors are added.</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">A job takes 100 s on one processor: 5 s is serial and 95 s divides perfectly. On 16 processors each processor also spends 0.5 s on communication. Find the parallel time and speedup.</p>
<p class="sol">Solution</p>
<ol><li>$T_{16} = 5 + 95/16 + 0.5 = 5 + 5.9375 + 0.5 = 11.4375$ s.</li>
<li>$S = 100/11.4375 \approx 8.74$; efficiency $= 8.74/16 \approx 55\%$.</li></ol>
<p class="ans">Answer: 11.44 s; speedup about 8.74 (ideal would be 16).</p></div>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">(Hamacher, memory interleaving.) On a cache read miss an 8-word block is loaded. Sending the address takes 1 cycle; the memory needs 8 cycles for the first word and 4 cycles for each further word of the block; sending a word to the cache takes 1 cycle. Find the miss penalty without interleaving and with 4 interleaved modules.</p>
<p class="sol">Solution</p>
<ol><li>One module: $1 + 8 + 7\times4 + 1 = 38$ cycles.</li>
<li>Four modules: the first 4 words are accessed in parallel (8 cycles) and sent one per cycle (4 cycles) while the next 4 are accessed; those then take 4 more cycles to send: $1 + 8 + 4 + 4 = 17$ cycles.</li></ol>
<p class="ans">Answer: 38 cycles versus 17 cycles; interleaving more than halves the miss penalty.</p></div>
<div class="wex"><p class="lab">Worked example 5 (working backwards)</p>
<p class="q">With 5% serial code, how many processors are needed for a speedup of 8?</p>
<p class="sol">Solution</p>
<ol><li>$8 = \dfrac{1}{0.05 + 0.95/p}$, so $0.05 + 0.95/p = 0.125$.</li>
<li>$0.95/p = 0.075$, $p = 12.67$, so 13 processors.</li></ol>
<p class="ans">Answer: 13 processors (efficiency about 62%).</p></div>

<div class="wex"><p class="lab">Worked example 6 (interleaving address)</p>
<p class="q">Memory is built from 4 modules with low-order interleaving. Which module and which word within it hold address 13 (decimal)? Which addresses does module 2 hold?</p>
<p class="sol">Solution</p>
<ol><li>Module $= 13 \bmod 4 = 1$; word $= \lfloor 13/4 \rfloor = 3$. In binary, 13 = 1101: low 2 bits 01 select the module, the rest 11 the word.</li>
<li>Module 2 holds 2, 6, 10, 14, ... (addresses with low bits 10).</li></ol>
<p class="ans">Answer: module 1, word 3; consecutive addresses fall in different modules, so a block's words can be fetched in parallel.</p></div>

<div class="reveal"><button type="button" class="btn">Try it first: Amdahl</button><div hidden>
<p>25% of a program is serial. Speedup on 4 and on 8 processors? Limit?</p>
<p>$S(4) = 1/(0.25 + 0.1875) = 2.29$; $S(8) = 1/(0.25 + 0.09375) = 2.91$; limit $1/0.25 = 4$. Doubling processors from 4 to 8 gains only 27%.</p></div></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Expecting $p$ processors to give a speedup of $p$. The serial part and communication overhead always reduce it (Amdahl).</li>
<li>Putting the serial fraction in the wrong place: it is $f + (1-f)/p$, not $(1-f) + f/p$, when $f$ is the serial part.</li>
<li>Saying multicomputer nodes share memory. Each node has private memory; data moves only by messages.</li>
<li>Describing token ring as collision-based. Collisions belong to CSMA/CD Ethernet; token ring avoids them by passing a token.</li>
</ul></div>
<div class="box tip"><p class="t">Exam tip</p><p>For Amdahl numericals write the formula, substitute, then give speedup, efficiency and the limit $1/f$ in a small table; comment on diminishing returns. For multicomputers, use the slide words: PE, distributed memory, loosely coupled, NORMA, message passing, scalable, reliable, harder to program.</p></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Multicomputer</div><div class="bk">Many independent computers (PEs) with private memory, loosely coupled, message passing.</div></div>
<div class="flip"><div class="fr">NORMA</div><div class="bk">No remote memory access: a node uses only its own memory.</div></div>
<div class="flip"><div class="fr">Multicomputer pros / con</div><div class="bk">Scalable, reliable / harder to program (explicit messages).</div></div>
<div class="flip"><div class="fr">LAN vs WAN</div><div class="bk">A few km (bus or ring) vs thousands of km (long-haul).</div></div>
<div class="flip"><div class="fr">CSMA/CD</div><div class="bk">Listen, send, detect collision, back off randomly, retry.</div></div>
<div class="flip"><div class="fr">Token ring</div><div class="bk">Circulating token = permission to send; packet removed by the source.</div></div>
<div class="flip"><div class="fr">Amdahl's law</div><div class="bk">$S = 1/(f + (1-f)/p) \le 1/f$</div></div>
<div class="flip"><div class="fr">Efficiency</div><div class="bk">$E = S/p$</div></div>
</div>
`,
  quiz: [
    {q: 'A multicomputer is also called a NORMA system because', o: ['It has no registers', 'No node can directly access another node\'s memory', 'It uses non-uniform memory access', 'It has no network'], a: 1, w: 'No remote memory access: communication is by messages. Non-uniform access is NUMA, which does share an address space.'},
    {q: '20% of a program is serial. The maximum speedup with unlimited processors is', o: ['5', '20', '80', 'Unlimited'], a: 0, w: String.raw`$1/f = 1/0.2 = 5$. 80 and 20 misuse the percentages; the serial part forbids an unlimited speedup.`},
    {q: 'Speedup on 4 processors is 3. The efficiency is', o: ['0.25', '0.75', '1.33', '12'], a: 1, w: String.raw`$E = S/p = 3/4$. 1.33 is $p/S$; 12 is $S\times p$.`},
    {q: 'In a token ring, permission to transmit is given by', o: ['Detecting an idle bus', 'Holding the token', 'A central arbiter', 'The highest address'], a: 1, w: 'Only the node holding the circulating token may transmit. Sensing an idle bus is CSMA/CD.'},
    {q: 'CSMA/CD is used by', o: ['Token ring', 'Shared-bus Ethernet', 'Crossbar switches', 'Hypercubes'], a: 1, w: 'Carrier sense multiple access with collision detection on a shared Ethernet bus. Token ring avoids collisions altogether.'},
    {q: 'Memory interleaving mainly reduces', o: ['The hit rate', 'The cache miss penalty', 'The number of instructions', 'The page size'], a: 1, w: 'Several modules supply words of a block in parallel. It does not change the hit rate or page size.'},
    {q: 'Each node of a multicomputer contains', o: ['Only a processor', 'A processor, its own memory and I/O', 'Only memory', 'A shared cache'], a: 1, w: 'Each PE is a complete small computer (your slides).'},
    {q: 'The main disadvantage of a multicomputer according to your slides is', o: ['Poor reliability', 'Poor scalability', 'Harder to program (explicit message passing)', 'Cache coherence'], a: 2, w: 'It is reliable and scalable; coherence is a shared-memory problem. Programmers must write message passing explicitly.'},
    {q: 'In a token ring, a transmitted packet is removed by', o: ['The destination', 'The next node', 'The source, when it returns', 'A central controller'], a: 2, w: 'The destination only copies it; it travels on to the source, which discards it.'},
    {q: '10% serial code, 8 processors. Speedup?', o: ['8', '4.71', '7.2', '10'], a: 1, w: String.raw`$1/(0.1 + 0.9/8) = 1/0.2125 = 4.71$. 10 is the limit; 7.2 is $0.9\times8$.`},
    {q: 'A 8192-bit message on a 100 Mb/s link with 20 us start-up latency takes about', o: ['82 us', '102 us', '20 us', '164 us'], a: 1, w: '81.92 us transmission + 20 us latency = 101.92 us.'},
    {q: 'With 4-way low-order interleaving, address 13 is in module', o: ['0', '1', '3', '13'], a: 1, w: '13 mod 4 = 1 (low 2 bits 01). 3 is the word within the module.'},
    {q: 'A network spanning thousands of kilometres is a', o: ['LAN', 'WAN', 'Crossbar', 'Bus'], a: 1, w: 'Your slides: long-haul networks over thousands of km are WANs; LANs cover a few km.'},
    {q: 'A NOW (network of workstations) is', o: ['A shared-memory multiprocessor', 'Commodity workstations on a fast network acting as a distributed supercomputer', 'A token-ring protocol', 'A single workstation with many cores'], a: 1, w: 'NOWs are clusters of ordinary workstations used for parallel computing.'}
  ],
  exam: [
    {q: 'What is a multicomputer? Explain its structure, message passing, interconnection topologies and LAN protocols (Ethernet CSMA/CD and token ring). Compare multicomputers with shared-memory multiprocessors.', m: 10, ans: String.raw`<p>Definition: independent nodes (processor, memory, I/O), no shared memory (distributed memory, NORMA), loosely coupled, communicate by message passing.</p>
<p>Topologies: mesh, ring, torus, hypercube; point-to-point links. Advantages: scalable, reliable. Disadvantage: explicit message-passing programming.</p>
<p>LANs: bus or ring, short distances; Ethernet CSMA/CD: listen before sending, detect collisions, back off and retry. Token ring: circulating token grants permission; packet travels round, copied by destination, removed by source. NOW: workstations clustered as a distributed supercomputer.</p>
<p>Comparison table: shared address space vs private memory; loads/stores vs messages; tight vs loose coupling; coherence vs latency problems; scalability.</p>`},
    {q: 'State Amdahl\'s law. A program has 5% serial code. Find the speedup and efficiency on 4, 16 and 64 processors and comment on the result. What other factors limit the performance of parallel systems?', m: 10, ans: String.raw`<p>$S(p) = 1/(f + (1-f)/p)$, maximum $1/f$.</p>
<p>$f = 0.05$: $S(4) = 1/(0.05 + 0.2375) = 3.48$, $E = 87\%$; $S(16) = 1/(0.05 + 0.059375) = 9.14$, $E = 57\%$; $S(64) = 1/(0.05 + 0.0148) = 15.42$, $E = 24\%$. Limit 20.</p>
<p>Comment: adding processors gives diminishing returns; the serial 5% dominates.</p>
<p>Other limits: communication and synchronisation overhead, load imbalance, memory contention and cache coherence traffic, message latency; on the memory side, miss penalty (reduced by interleaving, write buffers, prefetching).</p>`},
    {q: 'Explain the token ring protocol and the CSMA/CD protocol used in LANs, with diagrams. Why is CSMA/CD not needed in modern switched Ethernet?', m: 8, ans: String.raw`<p><b>Token ring (4 marks)</b>: a short encoded message (token) circulates; arrival of the token is permission to send. A node with nothing to send forwards it at once; a node with data holds it and transmits its packet, which goes round the ring, is copied by the destination, and is discarded on returning to the source, which then releases the token. No collisions.</p>
<p><b>CSMA/CD (3 marks)</b>: carrier sense (listen until idle), multiple access (send), collision detection (compare bus with own signal); on collision stop, jam, random back-off and retry.</p>
<p><b>Modern Ethernet (1 mark)</b>: star/point-to-point links through switches, full duplex: no shared medium, so no collisions; CSMA/CD is only supported for compatibility.</p>`},
    {q: 'A job takes 200 s on one processor; 10 s is serial and the rest divides perfectly. On p processors each processor also spends 0.25p seconds on communication. Find the run time and speedup for p = 4, 8 and 16. Which p is best?', m: 8, ans: String.raw`<p>$T_p = 10 + 190/p + 0.25p$.</p>
<p>$p = 4$: $10 + 47.5 + 1 = 58.5$ s, $S = 3.42$.</p>
<p>$p = 8$: $10 + 23.75 + 2 = 35.75$ s, $S = 5.59$.</p>
<p>$p = 16$: $10 + 11.875 + 4 = 25.875$ s, $S = 7.73$.</p>
<p>Of these, 16 is fastest, but efficiency falls from 86% to 48%; communication grows with $p$, so beyond about $p = \sqrt{190/0.25} \approx 28$ the time starts rising again.</p>`},
    {q: 'With 5% serial code, how many processors are needed for a speedup of 8? What is the efficiency then?', m: 4, ans: String.raw`<p>$8 = 1/(0.05 + 0.95/p)$ gives $0.95/p = 0.075$, $p = 12.67$: 13 processors.</p>
<p>$S(13) = 1/(0.05 + 0.95/13) = 1/0.12308 = 8.13$; efficiency $= 8.13/13 \approx 62.5\%$.</p>`},
    {q: 'Explain memory interleaving. On a cache miss an 8-word block is fetched: 1 cycle to send the address, 8 cycles for the first word, 4 cycles for each subsequent word from the same module, 1 cycle per word to the cache. Find the miss penalty with 1 module and with 4 interleaved modules.', m: 6, ans: String.raw`<p><b>Interleaving (2 marks)</b>: memory is split into modules; low-order address bits select the module, so consecutive words lie in different modules and can be accessed in parallel.</p>
<p><b>One module (2 marks)</b>: $1 + 8 + 7\times4 + 1 = 38$ cycles.</p>
<p><b>Four modules (2 marks)</b>: words 0-3 accessed together (8 cycles), transferred one per cycle (4 cycles) while words 4-7 are accessed; then 4 more cycles to transfer them: $1 + 8 + 4 + 4 = 17$ cycles.</p>`},
    {q: 'Define speedup, efficiency, granularity and load balance in parallel processing.', m: 4, ans: String.raw`<p><b>Speedup</b> $S = T_1/T_p$. <b>Efficiency</b> $E = S/p$, the useful fraction of the processors' time. <b>Granularity</b>: the size of the tasks between communications (coarse grain suits multicomputers, fine grain needs shared memory). <b>Load balance</b>: dividing work evenly so no processor idles; the slowest processor sets the finishing time. 1 mark each.</p>`}
  ]
});
